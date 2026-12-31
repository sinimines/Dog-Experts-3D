/* What the person one plays likes to do in the house: Ashlyn walks Arni, Olya walks her black dog and pats the cat on the bottom, Sonya skates.
   In the ordinary game the computer does it; here the player does, and the others see it. The dogs, the cat and the skates of every house are its own, so each page moves
   its own ones after the player (nobody sees two Arnis). The state travels inside `p`, instead of the speed nobody reads (server/PROTOCOL.md, «Заняття персонажів»). */
import * as THREE from 'three';
import { make, mat, fabric } from '../mesh.js';
import { floorOf, inWard, freeSpot } from '../nav.js';
import { SOFA } from '../cat.js';
import { ARNI, DOG, CAT } from '../names.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), pick = a => a[Math.floor(Math.random() * a.length)];
const OWNER = { Ashlyn: 'gsd', Teresa: 'pup' }, NICK = { gsd: ARNI, pup: DOG.nom }, YX = 5000, YY = 2000;
const PAT = [SOFA.x + 19, -57, 14.8], RACK = [-117.5, -218], WHEELS = 2.6 /* how high the wheels lift her */, FREE = { skate: 0, dog: 0, coat: 0 };
/* 1000 + skates + dog·2 + overall·8; dog: 1 on the leash, 2 runs free on the playground */
export const pack = a => { const v = a.skate + a.dog * 2 + a.coat * 8; return v ? 1000 + v : 0; };
export const unpack = v => v >= 1000 && v < 2000 ? { skate: v - 1000 & 1, dog: v - 1000 >> 1 & 3, coat: v - 1000 >> 3 } : FREE;

export class Acts {
  constructor(players) { this.players = players; players.acts = this; this.who = null; this.my = { ...FREE }; this.mates = {}; this.pat = null; this.slaps = 0; this.k = 0; this.bank = 0; }
  is(n) { return this.who === n; }
  ready(G) {
    const C = this.C = G.C; this.G = G; this.me0 = { root: { position: V(0, 0, 0), visible: true }, speed: 0, reach: [null, null], setPose() { }, hold() { } };       // the player as an owner of a dog: there is no body
    C.hit({ box: [-124, -108, -227, -209, 0, 13], name: 'Твої кросівки', when: () => !!this.my.skate, e: ['зняти ролики', () => this.unskate('Ху-ух, накаталась! 😄')] });
    this.hand = make(g => { const S = mat('#eebb9a', .55, { emit: .04 }), K = fabric('#e06a92', 2.4); g.se(0, 0, -1.2, 1.25, .5, 1.5, S); for (let i = 0; i < 4; i++) g.limb([[-.9 + i * .6, 0, -2.2], [-.95 + i * .62, -.1, -3.3], [-.95 + i * .62, -.35, -4.2 + Math.abs(i - 1.5) * .25]], [.36, .33, .28], S); g.limb([[-1, 0, -.8], [-1.7, -.1, -1.7], [-1.9, -.2, -2.5]], [.42, .36, .3], S); g.limb([[0, 0, 0], [0, -.4, 1.8]], [.85, .9], S); g.limb([[0, -.35, 1.5], [.5, -1.6, 6], [1.2, -3.6, 13]], [1.25, 1.5, 1.9], K); });
    this.hand.layers.enable(6); this.hand.visible = false; C.cam.add(this.hand);
  }
  /* a new game: who am I */
  start(who) { this.stop(); this.who = who && who.name || null; const t = { Ashlyn: `Ти Ashlyn: наведи на ${ARNI} і натисни F, щоб гуляти з ним 🐕`, Teresa: `Ти Teresa: гуляй з ${DOG.nom} (F на ній) і шльопай ${CAT.shortGen} (F на ньому) 😸`, Ave: 'Ти Ave: твої ролики стоять ліворуч від входу 🛼' }[this.who]; if (t) this.C.after(7, () => this.who === who.name && this.C.playing() && this.C.toast(t)); }
  stop() { if (!this.C) return; if (this.my.skate) this.unskate(); if (this.pat && this.C.me.on === this.pat) this.C.me.on = null; this.pat = null; this.hand.visible = false; this.my = { ...FREE }; this.who = null; }

  /* ---------- the network ---------- */
  /* what goes in place of the speed; seated = v below 0: −1…−64 pats the cat, −1000… the rest */
  code(seat, v) { const p = pack(this.my); if (!seat) return p || v; return this.pat ? -1 - this.slaps % 64 : v || -p; }
  read(q, s) { const v = s[5]; if (s[4] !== 1) { q.act = unpack(v); q.pat = 0; } else if (v <= -1000) { q.act = unpack(-v); q.pat = 0; } else if (v < 0) { if (q.pat && q.pat !== v) this.slap(q); q.pat = v; } else { q.pat = 0; if (!q.act) q.act = FREE; } return q.act || FREE; }
  of(n) { if (this.who === n) return null; for (const q of this.players.all.values()) if (q.who.name === n) return q; return null; }

  /* ---------- skates ---------- */
  skates() { if (!this.is('Ave')) return null; return ['взути ролики', () => { const { C } = this; if (C.me.seat || this.my.skate) return; this.my.skate = 1; C.sfx.pop(); C.sfx.roll(); C.toast('Поїхали! Вжжух! 🛼 Зняти: там само, біля входу'); }]; }
  unskate(text) { if (!this.my.skate) return; this.my.skate = 0; this.C.sfx.pop(); if (text) this.C.toast(text); }
  get roll() { return !!this.my.skate && !this.C.me.seat; }
  /* the shoes stand where the skates stood */
  rack() {
    const { C } = this, q = this.of('Ave'), on = !!this.my.skate || !!(q && q.p && q.act && q.act.skate); if (on === !!this.off) return; this.off = on; C.N.skates.visible = !on; const p = C.P.Ave;
    p.skates(on); if (!p.pair) return; if (on) { C.scene.add(p.pair); p.pair.position.set(...RACK, C.floorZ(...RACK)); p.pair.rotation.z = -PI / 2; }
  }
  /* the other one on skates: called after the place and the pose have been set */
  ride(q, dt) {
    const { p, act } = q, on = !!(act && act.skate); if (!!p.onSkates !== on) { p.skates(on); if (p.pair) p.pair.visible = false; q.lift = 0; } if (!on) { p.bank = 0; return; }
    if (p.legs === 'sit') { p.bank = 0; return; } if (p.legs !== 'lift') p.setPose('rest', 'skate'); p.root.position.z += WHEELS; const w = wrap(p.yaw - (q.yaw0 ?? p.yaw)) / Math.max(dt, .001); q.yaw0 = p.yaw; p.bank = (p.bank || 0) + (cl(-w * .07, -.2, .2) * (p.speed > 6 ? 1 : 0) - (p.bank || 0)) * (1 - Math.exp(-dt * 6)); if (p.speed > 6) p.speed = 40;
    const { C } = this, T = C.T(), r = p.root.position; if (Math.hypot(r.x - C.me.x, r.y - C.me.y) < 120 && p.speed > 6 && T > (q.snd || 0)) { q.snd = T + .34; C.sfx.roll(); }
  }
  view(cam, dt) { const on = this.roll ? 1 : 0; this.k += (on - this.k) * (1 - Math.exp(-dt * 8)); if (this.k > .002) { cam.position.z += WHEELS * this.k; cam.rotation.z += this.bank * this.k; } }
  glide(dt) {
    const { C } = this, { me } = C, T = C.T(), was = this.was || [me.x, me.y], v = Math.hypot(me.x - was[0], me.y - was[1]) / Math.max(dt, .001); this.was = [me.x, me.y]; if (!this.my.skate) { this.yaw0 = me.yaw; this.bank = 0; return; }
    if (![1, 2, 3].includes(this.area())) { this.unskate('Тут без роликів: вони чекають біля входу 🛼'); return; } if (me.seat) return;
    const w = wrap(me.yaw - (this.yaw0 ?? me.yaw)) / Math.max(dt, .001); this.yaw0 = me.yaw; this.bank += (cl(w * .02, -.05, .05) * cl(v / 60) - this.bank) * (1 - Math.exp(-dt * 5));
    const want = Math.hypot(me.vx, me.vy); if (want > 20 && v < want * .5) { const k = Math.exp(-dt * 12); me.vx *= k; me.vy *= k; }                                          // into a wall: the run is over
    if (v > 25 && T > (this.snd || 0)) { this.snd = T + .34; C.sfx.roll(); }
  }

  /* ---------- the cat ---------- */
  cat() { if (this.pat && this.C.T() - this.pat.t > .6) return true; const q = this.of('Teresa'); return !!(q && q.pat && q.p); }
  sofa() {
    const { C } = this, { me, P } = C, near = a => a && Math.hypot(a.x - PAT[0], a.y - PAT[1]) < 13; if (me.seat) return void C.toast('Спершу встань 🙂'); if (C.claws && (C.claws.on || C.claws.sewing) || C.bird.s) return void C.toast('Кім зараз зайнятий 😼'); if (C.feeder.cat.ph) return void C.toast('Кім обідає. Доїсть і прийде 🐟');
    if (C.guests.list.some(a => a.mode !== 'leave' && near(a.seat)) || this.players.sits({ x: PAT[0], y: PAT[1] })) return void C.toast('Місце біля Кіма зайняте 🛋️'); if (this.my.skate) this.unskate();
    C.sit(PAT[0], PAT[1], 31, PI / 2 + .3, [PAT[0], -74]); me.pitch = -.5; const o = this.pat = { t: C.T(), leave: () => { if (this.pat === o) this.pat = null; this.hand.visible = false; } }; me.on = o; if (P.cat.on !== 'sofa') { C.sfx.meow(); C.toast('Кім уже біжить по свою порцію 😸'); }
  }
  get there() { const c = this.C.P.cat; return c.on === 'sofa' && !c.jump; }
  /* q = another player; without it, me */
  slap(q) {
    const { C } = this, c = C.P.cat, T = C.T(); if (q) q.hitT = T; else { if (T < (this.hitT || 0) + .32) return; this.hitT = T; this.slaps++; } if (!this.there) return;
    C.after(q ? .02 : .1, () => { c.poke = 1; const r = c.root.position; if (Math.hypot(r.x - C.me.x, r.y - C.me.y) < 110 && C.me.x < 132) { C.sfx.pat(); if (Math.random() < .3) C.sfx.purr(); } if (Math.random() < .45) C.FX.add(pick(['✨', '🧡']), V(r.x + 6, r.y, r.z + 13), { size: 2.8, v: V(3, 0, 6), life: .9 }); });
  }
  paw() { const { C } = this, h = this.hand; h.visible = !!this.pat && this.there; if (!h.visible) return; const c = C.P.cat.root.position, u = cl((C.T() - (this.hitT || -9)) / .32), up = u < .32 ? 1 - (u / .32) ** 2 : u < .5 ? 0 : (u - .5) / .5, t = C.cam.worldToLocal(V(c.x + 5.5, c.y + 1, c.z + 9.6 + up * 5)); h.position.set(t.x + .9 + up * 1.5, t.y + .4, t.z + 3.4); h.rotation.set(-.25 + up * .7, .15, .1); }
  /* the other Olya on the sofa: sits sideways to the cat, her hand goes up and comes down */
  patter(q) {
    const { p } = q; if (!q.pat) { if (q.patted) { q.patted = 0; p.reach = [null, null]; } return false; } q.patted = 1; const { C } = this, c = C.P.cat.root.position; p.root.position.set(...PAT); p.yaw = p.yawTo = -.5; p.setPose('rest', 'sit');
    const u = (C.T() - (q.hitT || -9)) / .32, up = u < 0 || u > 1 ? 1 : u < .3 ? 1 - u / .3 : (u - .3) / .7; p.reach = this.there ? [V(c.x + 5, c.y - 2.6, c.z + 11.2 + up * 6.4), null] : [null, null]; return true;
  }

  /* ---------- the dogs ---------- */
  /* where a player is: a number as in PLACE (players.js) */
  area() { return this.G.area(); }
  tick(dt) {
    const { C } = this, { me } = C; this.glide(dt); this.rack(); this.paw(); if (this.pat && !me.seat) this.pat = null;
    for (const n in OWNER) { const k = OWNER[n], q = this.of(n), a = this.is(n) ? this.my : q && q.p && q.act; if (!a || !a.dog) { this.mates[k] = null; continue; } let m = this.mates[k]; const p = q ? q.p : this.me0; if (!m || m.p !== p) m = this.mates[k] = { p, self: !q };
      m.dog = a.dog; m.coat = a.coat; m.area = q ? q.s[6] : this.area(); if (m.self) { const v = Math.hypot(me.vx, me.vy); p.root.position.set(me.x, me.y, me.z - this.G.eye); p.speed = v > 6 ? v : 0; } }
    if (this.my.dog) { const k = OWNER[this.who], y = C.floors.yard.pairs[k]; this.my.dog = y && y.mate && y.m !== 'me' && !(y.m === 'sit' && y.back === 'me') ? 2 : 1; const g = C.P[k].root.position, d = Math.hypot(g.x - me.x, g.y - me.y); this.press = d < 24 && Math.hypot(me.vx, me.vy) > 25 && !me.seat ? (this.press || 0) + dt : 0; }
  }
  /* my own dog in a narrow door must not lock me in: after half a second it lets me by */
  soft(k) { return !!this.my.dog && OWNER[this.who] === k && this.press > .5; }
  take(k, coat = 0) {
    const { C } = this, d = C.walk.dogs[k]; if (this.my.dog) { this.my.coat = coat; return; } if (C.walk.W[d.n] || d.ph && !['nap', 'go'].includes(d.ph) || k === 'pup' && C.pillow.on || k === 'gsd' && (C.boneBusy() || C.fed())) return void C.toast(`${d.nom} зараз зайнят${k === 'gsd' ? 'ий' : 'а'} 🐾`);
    if (C.walk.naps(k)) C.walk.wake(k); this.my.dog = 1; this.my.coat = coat; this.told = 0; C.sfx.glass(); C.sfx.bark(k === 'gsd' ? 1 : 1.25); d.p.happy = C.T() + 3; C.toast(`${d.nom} на повідці. Надвір: через вхідні двері 🐾`);
  }
  release(k) { const { C } = this; this.my.dog = this.my.coat = 0; C.sfx.glass(); C.P[k].happy = C.T() + 3; C.toast('Дякую за прогулянку! Гав! 🐾'); }
  /* E and F on a pet at home; null = as always */
  pet(k, key) {
    const { C } = this; if (k === 'cat') { if (!this.is('Teresa')) return null; if (this.pat) return key === 'f' ? ['встати', () => C.stand()] : this.there ? ['шльопнути по попі', () => this.slap()] : ['кликати', () => { C.sfx.meow(); C.toast('Іде, іде! 😸'); }]; return key === 'f' ? ['пошльопати по попі', () => this.sofa()] : null; }
    if (OWNER[this.who] !== k) return null; if (key === 'f') return this.my.dog ? ['відпустити з повідця', () => this.release(k)] : ['взяти на повідець', () => this.take(k)];
    return this.my.dog ? ['погладити', () => { C.P[k].happy = C.T() + 3.5; C.P[k].hop = 1; C.sfx.bark(k === 'gsd' ? 1 : 1.25); C.FX.add('❤️', C.P[k].headPos().add(V(0, 0, 7)), { size: 3.6, v: V(0, 0, 9) }); }] : null;
  }
  /* E on a leash or an overall in the wardrobe */
  gear(it, coat) { const k = it.dog ? 'pup' : 'gsd', { C } = this; if (OWNER[this.who] !== k) return null; const i = coat ? C.wardrobe.suit.indexOf(it) + 1 : 0; if (it.gone) return this.my.dog ? ['повісити на місце', () => { if (coat) { this.my.coat = 0; C.sfx.swoosh(); } else this.release(k); }] : null; if (!coat && this.my.dog) return null; return [coat ? 'вдягти й гуляти!' : 'взяти й гуляти!', () => { it.t = C.T(); C.sfx.swoosh(); this.take(k, i); }]; }
  /* E and F on a dog of a player outside (yard.js) */
  outside(q, key, E) { if (key === 'e' || !q.mate) return undefined; if (!q.mate.self) return null; return q.m === 'free' ? ['взяти на повідець', () => { E.spit(q); q.m = 'me'; q.t = 0; q.goal = null; q.g.set('run'); this.C.sfx.glass(); }] : undefined; }

  dress(d, m) { const w = this.C.wardrobe, W = this.C.walk, it = m.coat ? w.suit[m.coat - 1] : null, coat = it && (!it.gone || it === d.coat) ? it : null; if (d.coat !== coat || !d.dressed) { if (d.coat) { W.wear(d, false); W.hook(d.coat, true); } d.coat = coat; if (coat) { W.hook(coat, false); W.wear(d, true); this.C.sfx.scratch(); } } if (!d.dressed) { W.buckle(d, true); d.dressed = 1; } d.asked = m.coat; }
  begin(d, m) { const { C } = this, w = C.wardrobe, i = d.k === 'gsd' ? 0 : 1, p = d.p; d.ph = 'mate'; d.bed = null; d.dressed = 0; d.hs = 'come'; d.coat = null; d.outd = 0; d.wait3 = 0; d.leash = w.leash.find(q => q.dog === i && !q.gone); d.band = w.collar.find(q => q.dog === i && !q.gone); for (const o of [d.leash, d.band]) C.walk.hook(o, false); p.way = p.trail = p.aside = null; p.fixed = 0; p.gaze = null; p.home = false; }
  end(d) {
    const { C } = this, W = C.walk, y = C.floors.yard, p = d.p; if (y.pairs[d.k]) y.let(d.k); if (d.dressed) { W.wear(d, false); W.buckle(d, false); } for (const o of [d.leash, d.band, d.coat]) if (o) W.hook(o, true); d.coat = null; d.dressed = d.on = 0; d.mate = null; p.fixed = 0; p.way = p.trail = p.aside = null; p.set('run'); p.mouth = false;
    if (!p.root.visible || p.root.position.y > 400) { p.place(...freeSpot(26, -236), 0, PI / 2); p.root.visible = true; } d.ph = 'go';
  }
  /* from walk.js, every frame; true = the dog is mine */
  dog(d, dt) {
    const { C } = this, m = this.mates[d.k], p = d.p, r = p.root.position; if (!m) { if (d.ph === 'mate') { this.end(d); return true; } return false; }
    if (d.ph !== 'mate') { if (d.ph === 'nap') { C.walk.wake(d.k); return false; } if (d.ph && d.ph !== 'go' || C.walk.W[d.n] || C.pillow.on && d.k === 'pup' || d.k === 'gsd' && (C.boneBusy() || C.fed())) return false; this.begin(d, m); }
    d.mate = m; const o = m.p.root.position, f = floorOf(o.x, o.y); if (d.dressed && d.asked !== m.coat) this.dress(d, m);
    if (f === 3) { if (!d.outd) { d.outd = 1; if (!d.dressed) this.dress(d, m); } d.on = 0; if (!C.floors.yard.pairs[d.k]) { p.root.visible = false; p.speed = 0; } return true; }
    const far = Math.hypot(o.x - r.x, o.y - r.y), ok = f === 0 && (m.area >= 1 && m.area <= 3 || m.area === 6) && (o.y > -286 || inWard(o.x, o.y));
    if (d.outd) { if (!ok) return true; d.outd = 0; const s = C.walk.free([o.x + 30, o.y - 4], d) || freeSpot(o.x + 30, o.y); p.set('run'); p.place(s[0], s[1], C.floorZ(...s), PI / 2); p.root.visible = true; d.hs = 'heel'; d.crumbs = [s, [o.x, o.y]]; }
    if (!ok) { p.speed = 0; d.on = 0; p.way = p.trail = null; d.hs = 'come'; if ((d.wait3 += dt) > 1.2 && p.state === 'run') p.set('sit'); if (m.self && !this.told && C.playing()) { this.told = 1; C.toast(`${d.nom} почекає тут 🐾`); } return true; }
    d.wait3 = 0; const c = d.crumbs;
    if (d.hs === 'come') { p.set('run'); if (far > 34) { const g = d.goal3; if (!g || Math.hypot(g[0] - o.x, g[1] - o.y) > 16) { d.goal3 = [o.x, o.y]; p.way = null; } if (far > 46 || !d.dressed) { C.trek(p, ...freeSpot(...d.goal3, 6), 96, dt); if (far > 46) return true; } } p.speed = 0; p.way = p.trail = p.aside = null; if (!d.dressed) { this.dress(d, m); C.sfx.glass(); } d.hs = 'heel'; d.crumbs = [[r.x, r.y], [o.x, o.y]]; d.on = 1; return true; }
    /* on the leash: in the steps of the owner, D behind */
    d.on = 1; const l = c[c.length - 1]; if (Math.hypot(o.x - l[0], o.y - l[1]) > 2) c.push([o.x, o.y]); if (c.length > 400) c.splice(0, 200); if (far > 110) { d.hs = 'come'; d.on = 0; return true; }
    if (far < 19 && m.p.speed > 6) { const a = Math.atan2(r.y - o.y, r.x - o.x), s = [r.x + Math.cos(a) * 12, r.y + Math.sin(a) * 12]; p.set('run'); C.go(p, ...s, 44, dt); return true; }                                                       // the owner turned back: step away
    let left = d.D, x = o.x, y = o.y, i = c.length - 1; for (; i >= 0; i--) { const e = Math.hypot(c[i][0] - x, c[i][1] - y); if (e >= left) { x += (c[i][0] - x) * left / e; y += (c[i][1] - y) * left / e; break; } left -= e; [x, y] = c[i]; }
    const n = Math.hypot(x - r.x, y - r.y); if (i < 0 && far < d.D + 8 || n < 2.5 || m.p.speed < 1 && far < d.D + 5) { p.speed = 0; if (m.p.speed < 1) { p.yawTo = Math.atan2(o.y - r.y, o.x - r.x); if ((d.rest3 = (d.rest3 || 0) + dt) > 3.2 && p.state === 'run' && !(p.happy > C.T())) p.set('sit'); } return true; }
    d.rest3 = 0; p.set('run'); if (p.stuck > .6 || d.lost3 > 1.5) { d.lost3 = 0; d.hs = 'come'; d.goal3 = null; return true; } const v = Math.max(m.p.speed * 1.12, n > 12 ? 62 : 36), x0 = r.x, y0 = r.y; C.go(p, x, y, Math.min(126, n > 26 ? v * 1.2 : v), dt); d.lost3 = Math.hypot(r.x - x0, r.y - y0) < 4 * dt ? (d.lost3 || 0) + dt : 0; return true;
  }
  /* from yard.js, every frame while I am outside; true = this dog belongs to a player */
  yard(k, y) {
    const { C } = this, d = C.walk.dogs[k], m = this.mates[k]; let q = y.pairs[k]; if (d.ph !== 'mate' || !m) { if (q && q.mate) y.let(k); return !!m; } const o = m.p.root.position; if (floorOf(o.x, o.y) !== 3) { if (q) y.let(k); return true; }
    if (q && q.mate !== m) { y.let(k); q = null; }
    if (!q) { if (!d.dressed) this.dress(d, m); q = y.pairs[k] = { k, w: null, mate: m, d, p: m.p, g: d.p, m: m.self ? 'me' : 'heel', om: 'stand', stay: 1e9, t: 0, wait: 0, spot: -1 }; const g = d.p, s = y.map.spot(y.map.near(o.x - YX + 24, o.y - YY - 6, 9)); g.set('run', true); g.place(YX + s[0], YY + s[1], 0, -PI / 2); g.root.visible = true; g.yw = g.trail = g.way = g.gaze = null; g.stuck = 0; g.mouth = false; d.on = 0; }
    if (!m.self) { if (m.dog === 1 && q.m !== 'heel') { y.spit(q); q.g.set('run'); q.m = 'heel'; q.goal = null; } else if (m.dog === 2 && q.m === 'heel') { q.m = 'free'; q.goal = null; q.wait = 0; } }
    { const g = d.p.root.position; if (q.m === 'heel' && Math.hypot(g.x - o.x, g.y - o.y) > 260) { const s = y.map.spot(y.map.near(o.x - YX + 24, o.y - YY - 6, 9)); d.p.place(YX + s[0], YY + s[1], 0, -PI / 2); } }
    return true;
  }
  /* the end of the leash in my hand */
  hold() { const { me } = this.C, a = me.yaw; return V(me.x - Math.cos(a) * -7 - Math.sin(a) * 13, me.y + Math.sin(a) * 7 + Math.cos(a) * 13, me.z - 11); }
}
