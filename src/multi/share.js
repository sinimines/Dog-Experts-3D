/* The house in common: what one player does to a thing, all of them see (server/PROTOCOL.md, «Спільний будинок»).
   Three tools, used by the files in sync/, a file for each part of the house:
   state(key, get, set)      a value that everybody has the same: a lamp, a level in a bowl. It is looked at ten times a second; when it changed here, it is sent; when it came, set(v, q, first) puts it here.
                             get() gives something small for JSON (up to 400 characters), and what will be, not the middle of an animation. set may return false: not now, try again soon;
   repeat(room, names)       E, F or R on these things is simply repeated in every house (the same random numbers), as a ghost: no toasts, no sitting down, sounds from where that player stands. States then only correct;
   on(name, fn) / emit(name, v)   anything else that happens once.
   hand(id, get, show)       what I hold: get() → null or a value, show(q, v, old) in the other houses, usually with carry(q, object).
   ticks.push(dt => …)      every frame; goners.push(q => …) a player has left: take back what is on that figure;
   own(room, names, why)     nothing to share: personal, or done by a file of its own. audit() lists what nobody has thought of.
   q = the other player (players.js): q.p is the figure, q.pid the number. */
import * as THREE from 'three';
import { MP } from './hook.js';
import { SND } from '../audio.js';
import { floorOf } from '../nav.js';
import { SCALE } from '../people.js';
const POLL = 100, GAP = 220, V = (x, y, z) => new THREE.Vector3(x, y, z), val = v => typeof v === 'function' ? v() : v, J = v => JSON.stringify(v === undefined ? null : v);
/* how loud something done over there is here */
const far = (me, r) => { const a = floorOf(me.x, me.y), b = floorOf(r.x, r.y); if (a !== b) return .06; return 1 / (1 + Math.max(0, Math.hypot(me.x - r.x, me.y - r.y) - 40) / 90); };
const hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) | 0; return h; };
/* the same throw of the dice in every house */
function dice(seed, f) { const r = Math.random; let a = seed | 0; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; try { return f(); } finally { Math.random = r; } }

export class Share {
  constructor(net, players, mine) {
    Object.assign(this, { net, players, mine /* () => am I in the game together */, keys: new Map(), fns: {}, rules: new Map(), hands: {}, live: false, met: false, last: 0, ticks: [], goners: [], known: new Map() /* the last word about every key */ });
    MP.act = (h, k, a) => this.act(h, k, a); MP.keep = f => { const g = MP.ghost; return g ? () => this.ghost(g.q, f, g.mute) : f; };
    net.on('o', m => this.take(m)).on('e', m => this.heard(m)).on('state', s => { if (s !== 'in') { this.live = false; for (const e of this.keys.values()) e.pend = 0; } });
    this.on('act', (v, q) => this.again(v, q));
  }
  /* ---------- for sync/ ---------- */
  ready(G, list) {
    this.G = G; const C = this.C = G.C; this.hits = G.hits.slice(); this.count = this.hits.length; this.ix = new Map(this.hits.map((h, i) => [h, i])); this.names = this.hits.map(h => { let n = ''; try { n = h.name; } catch { } return n; });
    this.rooms = this.hits.map(h => h.who ? 'who' : C.things.where(h) || 'out'); for (const f of list) f(this, C, G); for (const e of this.keys.values()) e.zero = e.base = J(e.get());
  }
  /* things that were made later, when I first went outside: the same for everybody who has been there. add() = their states and rules */
  grow(room, add) {
    this.first = this.hits.length; for (const h of this.G.hits.slice(this.first)) { this.ix.set(h, this.hits.length); this.hits.push(h); let n = ''; try { n = h.name; } catch { } this.names.push(n); this.rooms.push(room); }
    const had = new Set(this.keys.keys()); add(); for (const e of this.keys.values()) if (!had.has(e.key)) { e.zero = e.base = J(e.get()); if (this.live && this.known.has(e.key)) this.put(e, this.known.get(e.key), null, true); }
  }
  /* an event besides what the key does here; v(text) = what to tell, null = nothing */
  also(room, name, k, ev, v = () => 1) { this.hits.forEach((h, i) => { if (this.rooms[i] !== room || this.names[i] !== name || !h[k]) return; const old = h[k]; h[k] = () => { const a = val(old); return a ? [a[0], () => { const x = MP.ghost ? null : v(a[0]); a[1](); if (x !== null) this.emit(ev, x); }] : a; }; }); }
  state(key, get, set) { if (this.keys.has(key)) throw new Error('two states ' + key); this.keys.set(key, { key, get, set, base: 'null', zero: 'null', pend: 0, at: 0, want: undefined }); }
  /* some fields of an object, each as a key of its own; did(name, now, before, q, first) = the sound of it */
  fields(pre, o, names, did) { for (const n of names) this.state(pre + '.' + n, () => o[n] ?? null, (v, q, first) => { const was = o[n]; o[n] = v; if (did) did(n, v, was, q, first); }); }
  on(name, fn) { this.fns[name] = fn; }
  emit(name, v = 1) { if (this.live && !MP.ghost) this.net.send({ t: 'e', k: name, v }); }
  rule(room, names, r) { for (const n in names) for (const k of names[n]) this.rules.set(room + ':' + n + ':' + k, r); }
  /* loose: also when that house shows another text on the key; only: just these texts, the rest is each player's own */
  repeat(room, names, o = {}) { this.rule(room, names, { again: 1, ...o }); }
  own(room, names, why) { this.rule(room, names, { why }); }
  audit() { const L = new Set(); this.hits.forEach((h, i) => { for (const k of 'efr') if (h[k] && !this.rules.has(`${this.rooms[i]}:${this.names[i]}:${k}`)) { let t = ''; try { t = (val(h[k]) || [''])[0]; } catch { } L.add(`${this.rooms[i]}:${this.names[i]}:${k} ${t}`); } }); return [...L]; }
  /* a method of the game's object that is also done in the other houses: only what my own hand did, not what people do by themselves. pack: arguments → JSON, open: back. first(…) = is it to be sent */
  mirror(name, o, m, { pack = (...a) => a, open = a => a, first = () => true, run } = {}) {
    const old = o[m], S = this; o[m] = function (...a) { if (S.live && !MP.ghost && first.apply(this, a)) { const seed = Math.random() * 2 ** 31 | 0; S.emit(name, [seed, pack.apply(this, a)]); return dice(seed, () => old.apply(this, a)); } return old.apply(this, a); };
    this.on(name, ([seed, a], q) => dice(seed, () => run ? run(open(a), q, old.bind(o)) : old.apply(o, open(a)))); return old.bind(o);
  }

  /* ---------- as somebody else ---------- */
  ghost(q, f, mute = false) {
    const was = MP.ghost, m = SND.master, C = SND.ctx, r = q && q.p && q.p.root.position; MP.ghost = { q, mute };
    if (C && m) { const b = C.createGain(); b.gain.value = mute || !r ? 0 : far(this.C.me, r); b.connect(m); SND.master = b; }
    try { return f(); } catch (e) { console.error(e); } finally { SND.master = m; MP.ghost = was; }
  }
  who(pid) { return this.players.all.get(pid) || null; }
  heard(m) { const q = this.who(m.pid), f = this.fns[m.k]; if (!f || !q || !this.live || !this.C) return; this.ghost(q, () => f(m.v, q)); }

  /* ---------- E, F, R ---------- */
  act(h, k, a) {
    const i = this.ix && this.ix.get(h), r = i === undefined ? null : this.rules.get(`${this.rooms[i]}:${this.names[i]}:${k}`); if (h.who && h.who.root) h.who.asked = null; if (!this.live || !r || !r.again || r.only && !r.only.includes(a[0])) return a[1]();
    const seed = Math.random() * 2 ** 31 | 0; this.emit('act', [i, k, seed, hash(a[0]), i < this.count ? this.count : 0]); return dice(seed, a[1]);
  }
  again([i, k, seed, text, n], q) {
    const h = this.hits[i]; if (!h || n && n !== this.count) return; const w = h.who && h.who.root ? h.who : null, o = w && w.root.position;
    if (w && (!w.root.visible || !w.root.parent || !q.p || floorOf(o.x, o.y) !== floorOf(q.p.root.position.x, q.p.root.position.y))) return;                                  // here that one is somewhere else
    const r = this.rules.get(`${this.rooms[i]}:${this.names[i]}:${k}`); if (!r || !r.again) return;
    try { const b = val(h.box); this.reach(q, [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2]); } catch { }
    const a = val(h[k]); if (!a || !r.loose && hash(a[0]) !== text || r.only && !r.only.includes(a[0])) return; if (w) w.asked = q.p.root.position; dice(seed, a[1]);
  }

  /* ---------- states ---------- */
  welcome(m) {
    if (!m.objs) { this.live = false; return; }                                  // an old server: everybody has a house of their own
    this.live = true; const L = this.known = new Map(m.objs); if (!this.C) return;
    for (const e of this.keys.values()) {
      const has = L.has(e.key), now = J(e.get()); e.pend = 0; e.want = undefined;
      if (this.met && now !== e.base && e.key[0] !== '~') { this.say(e, now); continue; }                  // changed while the line was cut
      const v = has ? L.get(e.key) : JSON.parse(e.zero); if (J(v) !== now) this.put(e, v, null, true); else e.base = now;
    }
    this.met = true; for (const id in this.hands) this.hands[id].base = J(L.get(`~${m.you}.${id}`)); for (const [k, v] of L) if (k[0] === '~') this.held(k, v);
  }
  /* out of the room: the next one begins anew */
  reset() { if (this.C) for (const id in this.hands) { const h = this.hands[id]; if (h.off && h.get() !== null) this.ghost(null, h.off, true); } this.live = this.met = false; }
  say(e, now) { if (this.net.send({ t: 'o', k: e.key, v: JSON.parse(now) })) { e.base = now; e.pend++; e.at = performance.now(); } }
  put(e, v, q, first = false) {
    let ok; this.ghost(q, () => { ok = e.set(v, q, first); }, first || !q); if (ok === false) { e.want = { v, q, first }; return; } e.want = undefined; e.base = J(e.get());
  }
  take(m) {
    if (!this.live || !this.C) return; if (m.v === null) this.known.delete(m.k); else this.known.set(m.k, m.v); if (m.k[0] === '~') { if (m.pid !== this.net.you) this.held(m.k, m.v); return; } const e = this.keys.get(m.k); if (!e) return; const my = m.pid === this.net.you;
    if (my) { if (e.pend) e.pend--; } else { const now = J(e.get()); if (now !== e.base && !e.want) this.say(e, now); }
    if (e.pend || J(m.v) === J(e.get()) && !e.want) return; if (my && J(m.v) === e.base) return; this.put(e, m.v, this.who(m.pid));
  }
  tick(dt) {
    for (const f of this.ticks) f(dt); this.pose(dt); const t = performance.now(); if (!this.live || !this.C || t - this.last < POLL) return; this.last = t;
    for (const e of this.keys.values()) {
      if (e.want) { const { v, q, first } = e.want; this.put(e, v, q, first); continue; }
      if (e.pend && t - e.at > 3000) e.pend = 0; if (t - e.at < GAP) continue; const now = J(e.get()); if (now !== e.base) this.say(e, now);
    }
    for (const id in this.hands) { const h = this.hands[id], now = this.mine() ? J(h.get()) : 'null'; if (now !== h.base && this.net.send({ t: 'o', k: `~${this.net.you}.${id}`, v: JSON.parse(now) })) h.base = now; }
  }

  /* ---------- what is in the hands ---------- */
  hand(id, get, show) { this.hands[id] = { get, show, base: 'null' }; }
  /* there is only one of it: of two who took it in the same moment the lower number keeps it, the other one puts it down by off(). Also put down when I leave the game */
  one(id, off, same = () => true) { Object.assign(this.hands[id], { off, same }); }
  held(k, v) {
    const [, pid, id] = /^~(\d+)\.(.+)$/.exec(k) || [], h = this.hands[id], q = this.who(+pid); if (!h || !q || +pid === this.net.you) return; const L = q.has ||= {}, old = L[id] ?? null; if (J(old) === J(v)) return;
    if (h.off && v !== null) { const my = h.get(); if (my !== null && h.same(my, v)) { if (+pid > this.net.you) return; this.ghost(null, h.off, true); this.C.toast(`${q.nick} вже це тримає 🙂`); } }
    if (v === null) delete L[id]; else L[id] = v; this.ghost(q, () => h.show(q, v, old)); if (v === null && !Object.keys(L).length) this.carry(q, null);
  }
  /* before a figure goes: everything it held is put down */
  gone(q) { for (const id in q.has || {}) { const v = q.has[id]; delete q.has[id]; this.ghost(q, () => this.hands[id].show(q, null, v), true); } for (const f of this.goners) this.ghost(q, () => f(q), true); this.carry(q, null); q.up = null; }
  /* an object into the right hand of another player: at = where from the palm (x right of the figure, y back, z up), in units of the room; pose from people.js */
  carry(q, o, { pose = 'cup', at = [-2.3, -.5, .3], scale = 1, turn = [0, 0, 0] } = {}) {
    if (q.load) { q.load.o.removeFromParent(); q.load = null; } if (!o) return; o.traverse(m => { m.layers.set(0); m.noShadow = true; m.frustumCulled = false; }); o.scale.setScalar(scale / SCALE); o.position.set(...at).divideScalar(SCALE); o.rotation.set(...turn); q.p.hands[1].add(o); q.load = { o, pose };
  }
  /* a movement for a while: 'drink', 'cup' … */
  gesture(q, pose, d = 2.2) { q.gest = { pose, t: d }; if (q.p) q.p.poseT = 0; }
  /* the right hand goes to a point of the room and back */
  reach(q, [x, y, z], d = .9) { const r = q.p && q.p.root.position; if (!r || Math.hypot(x - r.x, y - r.y) > 40 || Math.abs(z - r.z) > 60) return; q.up = { v: V(x, y, z), t: d }; }
  pose(dt) { for (const q of this.players.all.values()) { if (q.gest && (q.gest.t -= dt) <= 0) q.gest = null; const u = q.up; if (!u || !q.p) continue; u.t -= dt; const r = q.p.root.position, dx = u.v.x - r.x, dy = u.v.y - r.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, 15 / d); q.p.reach = u.t > .15 ? [null, V(r.x + dx * k, r.y + dy * k, r.z + Math.max(6, Math.min(34, u.v.z - r.z)))] : [null, null]; if (u.t <= 0) q.up = null; } }
}
