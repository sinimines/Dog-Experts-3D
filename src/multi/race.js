/* The race on the roof. The rules and the clock belong to the server (server/PROTOCOL.md); here the ordinary parkour (roof.js) is made to follow them:
   its methods are wrapped on the one object that exists, so the file itself stays as it is. */
import { GOLD, P, OX, OY } from '../course.js';
const LAST = P.length - 1, EASY = ['легкий', 'звичайний', 'складний'];
export class Race {
  constructor(net, ui, players) { Object.assign(this, { net, ui, players }); this.r = { ph: 'idle', on: [], steps: {}, fin: [], out: [], bones: {} }; this.roof = null; this.on = this.mat = 0; this.racing = false; this.level = null; }
  ready(C) {
    this.C = C; const R = this.roof = C.floors.roof, was = {}; for (const k of ['stepOn', 'rules', 'win', 'home', 'save', 'setLevel', 'pose', 'hud', 'talk']) was[k] = R[k].bind(R); this.was = was;
    R.stepOn = b => { if (this.racing && b.kind === 'start') return; if (this.racing && b.i > this.best) { this.best = b.i; this.net.send({ t: 'step', i: b.i }); } const fresh = b.kind === 'start' && R.run.ph !== 'ready'; was.stepOn(b); if (fresh && this.net.state === 'in' && this.r.on.some(i => i !== this.net.you)) C.toast('Стій на лапці: з друзями стартуємо на 3-2-1 🐾'); };
    R.rules = dt => {
      if (R.run.ph === 'ready' && this.waits() && this.over()) return;          // a jump on the spot is not a start
      if (R.run.ph === 'ready' && this.mine() && this.r.ph === 'count' && R.base?.kind !== 'start') { R.run.ph = 'idle'; this.early = C.T() + 2.5; }          // too early: back onto the paw
      const n = R.found.size; was.rules(dt); if (this.racing) { if (R.run.ph === 'go') R.run.t = Math.max(0, (this.net.now() - this.r.at) / 1000); if (R.found.size > n) GOLD.forEach((_, i) => { if (R.found.has(i) && !this.told.has(i)) { this.told.add(i); this.net.send({ t: 'bone', n: i }); } }); }
    };
    /* the parkour's own line says to step off; together one waits for the count */
    R.hud = () => { was.hud(); const w = R.run.ph === 'ready' && this.waits(), e = R.el.children[1]; if (w && e.textContent !== 'Чекай на старт') e.textContent = 'Чекай на старт'; if (!w && this.wrote) R.sk = ''; this.wrote = w; };
    R.talk = L => { if (!this.players.gone(L.p.name)) was.talk(L); };
    R.win = () => { if (this.racing) { this.done = 1; this.net.send({ t: 'fin' }); } was.win(); };
    R.home = () => { if (this.racing) { this.stop(); this.net.send({ t: 'roof', on: 0 }); this.net.send({ t: 'roof', on: 1 }); } was.home(); };
    /* golden bones of a race count for the race; the ones found for good stay as they were */
    R.save = () => { if (!this.racing) return was.save(); const f = R.found; R.found = this.kept; was.save(); R.found = f; };
    R.setLevel = n => { if (this.net.state !== 'in') return was.setLevel(n); if (this.busy()) return C.after(.01, () => C.toast('Під час забігу рівень не змінити 🏁')); this.net.send({ t: 'level', n }); };
    if (this.level != null) was.setLevel(this.level);
  }
  mine() { return this.r.on.includes(this.net.you) || !!this.mat; }
  waits() { return this.mine() && (this.r.ph === 'wait' || this.r.ph === 'count'); }
  /* in the air right above the paw */
  over() { const R = this.roof, { me } = this.C; return R.air && R.under(me.x - OX, me.y - OY, R.z + 1)?.kind === 'start'; }
  /* the people on the roof who are played by somebody are not there */
  cast() { const R = this.roof; for (const L of R.cast) { const on = !this.players.gone(L.p.name), o = L.p.root.position; if (L.blob.visible === on) continue; L.blob.visible = on; for (const b of R.B) if (b.r && Math.hypot(b.x - o.x, b.y - o.y) < 1) b.on = on; } }
  busy() { return this.r.ph === 'count' || this.r.ph === 'go'; }
  /* ---------- from the server ---------- */
  setLevel(n, who) { this.level = n; if (this.roof && this.roof.level !== n) { this.was.setLevel(n); if (who) this.C.toast(`${who}: ${EASY[n]} рівень`); } }
  set(r) { const old = this.r; this.r = r; if (this.racing && !(r.ph === 'go' && r.on.includes(this.net.you) && r.at === this.at && !r.out.includes(this.net.you))) this.stop(); if (r.ph === 'idle' && old.ph !== 'idle') this.ui.result(null); }
  /* back after a short break of the line: what was said meanwhile is said again */
  resume() { if (!this.racing) return; if (this.best) this.net.send({ t: 'step', i: this.best }); for (const n of this.told) this.net.send({ t: 'bone', n }); if (this.done) this.net.send({ t: 'fin' }); }
  step(pid, i) { this.r.steps[pid] = i; }
  /* ---------- start and stop ---------- */
  start() {
    const R = this.roof; this.racing = true; this.at = this.r.at; this.best = this.done = 0; this.told = new Set(); this.kept = R.found; R.found = new Set(); this.gold();
    for (const q of R.S.pieces) if (q.p.kind === 'ticket' && q.t) { q.t = q.heard = 0; q.b.on = q.o.visible = true; q.o.position.set(q.p.x, q.p.y, q.p.z); if (q.own) { q.own.visible = false; q.own = null; } }
    R.reset(); R.run.ph = 'go'; R.run.t = 0; this.C.tone(880, .5, 'square', .06);
  }
  stop() { const R = this.roof; if (!this.racing) return; this.racing = false; R.found = this.kept; this.gold(); if (R.run.ph === 'go') R.run.ph = 'idle'; }
  gold() { const R = this.roof; R.S.gold.forEach((g, i) => { g.o.visible = !R.found.has(i); g.l.on = g.o.visible ? 1 : 0; }); R.S.shine(); }
  /* ---------- every frame ---------- */
  tick() {
    const R = this.roof, { net, r } = this, now = net.now(), inn = net.state === 'in' || net.state !== 'off' && this.racing && this.gap() < 15e3, here = inn && R.on() && this.C.playing() ? 1 : 0;
    /* the moving parts follow the one clock: a small error is walked off, a big one is put right at once */
    if (inn && R.t != null) { const d = now / 1000 % 86400 - R.t; if (Math.abs(d) > .4) R.t += d; else R.t += d * .08; }
    if (here !== this.on) { this.on = here; if (!here) { this.stop(); this.mat = 0; } net.send({ t: 'roof', on: here }); }
    const mat = here && (R.air ? this.mat && this.over() : R.base?.kind === 'start') ? 1 : 0; if (R.on()) this.cast();
    /* off! by my own clock, or by the word of the server if that comes first; once for every start */
    if (here && r.at !== this.at && now >= r.at && now - r.at < 3000 && (r.ph === 'count' || r.ph === 'go') && r.on.includes(net.you) && !r.out.includes(net.you)) this.start();
    if (mat !== this.mat && !(this.racing && r.ph === 'count')) { this.mat = mat; net.send({ t: 'mat', on: mat }); }
    if (!here && r.ph !== 'go' && r.ph !== 'end') { this.ui.race(null); return; }
    this.view(now, here);
  }
  view(now, here) {
    const { r, net } = this, T = this.C.T(), who = pid => pid === net.you ? this.me : this.players.all.get(pid), sec = Math.max(0, (r.at - now) / 1000), n = Math.ceil(sec);
    if (r.ph === 'count' && here && n !== this.n && n > 0) this.C.tone(523, .16, 'square', .05); this.n = r.ph === 'count' ? n : 0;
    if (r.ph === 'end') { this.ui.race(null); this.ui.result(here || r.on.includes(net.you) ? r.res.map(q => ({ ...q, nick: who(q.pid)?.nick || q.name, color: who(q.pid)?.color, me: q.pid === net.you })) : null); return; }
    const L = r.on.map(pid => { const f = r.fin.findIndex(q => q.pid === pid), w = who(pid); return { pid, nick: w?.nick || '…', color: w?.color, me: pid === net.you, fin: f < 0 ? null : r.fin[f].ms, out: r.out.includes(pid), step: r.steps[pid] || 0, f: f < 0 ? 99 : f }; }).sort((a, b) => a.out - b.out || a.f - b.f || b.step - a.step);
    this.ui.race({ ph: r.ph, count: n, wait: r.ph === 'wait' ? Math.max(0, (r.until - now) / 1000) : null, left: r.fin.length && r.until ? Math.max(0, (r.until - now) / 1000) : null, falseStart: here && T < (this.early || 0),
      rows: here || r.on.includes(net.you) ? L.map((q, i) => ({ nick: q.nick, color: q.color, me: q.me, place: i + 1, progress: q.fin != null ? 1 : q.step / LAST, fin: q.fin, out: q.out })) : [] });
  }
}
