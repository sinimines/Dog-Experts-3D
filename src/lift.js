/* The lift: one cabin, four stops (the lounge, the first floor above, the basement and −2 under it, only for the player). Each stop has the same cabin built behind its wall; while the doors are shut everybody inside is moved from one to another, so nothing is seen.
   Guests ride it too, one at a time: they wait at the side, let the others out, step in, ride, step out. Nobody is ever shut in the doors. */
import * as THREE from 'three';
import { make, mat, cutHole } from './mesh.js';
import { canvasTex, glow } from './fx.js';
import { moving } from './render.js';
import { floorOf, ANNEX } from './nav.js';
import { setPath } from './crowd.js';
import { Cellar } from './cellar.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const LX = 256, WALL = -285, STOPS = { 0: { x: LX, w: WALL }, 1: { x: LX, w: WALL + 1000 }, [-1]: { x: LX - 360, w: WALL + 1000 }, [-2]: { x: LX - 360, w: WALL + 1000 } };
/* −2 has no place of its own on the map: the player stays in the cabin of the gym, whose doors open onto the picture of the scene (cellar.js) */
const LOW = -2, at = f => f === LOW ? -1 : f;
const NAME = { 0: '1', 1: '2', [-1]: '−1', [-2]: '−2' }, GO = { 0: 'додому 🏠', 1: 'на 2 поверх: бібліотека і коворкінг 📚', [-1]: 'у підвал: спортзал 💪', [-2]: 'на −2 поверх: дискотека 🪩' }, NEXT = { 0: [1, -1], 1: [0, -1], [-1]: [0, 1] };
/* where people wait, from the middle of the door: at the sides, so that the way out stays free. At home the way to the lift is one person wide (between the poker table and the sofa),
   so those who come from the other rooms wait in the main one until the way is free; only two spots, past the lift, are in the lounge */
const WAIT = { 0: [[50, 18], [30, 15], [-153, 71], [-172, 41], [-190, 49], [-192, 75]], 1: [[25, 30], [-26, 30], [-44, 36], [44, 34], [-66, 34]], [-1]: [[-28, 28], [-50, 48], [-34, 66], [-12, 84], [-70, 62]] };
const LANE = [138, 268, -264, -232], SP = 46, DEEP = 38, HALF = 17, FRONT = 27;
export class Lift {
  constructor(C, N, groups) {
    this.C = C; this.f = 0; this.k = 0; this.to = null; this.until = 0; this.ride = 0; this.q = []; this.job = null; this.doors = {};
    for (const n of ['shell', 'trim']) cutHole(N[n], [LX - 14, LX + 14, WALL - 12, WALL + 9, -.3, 56]); cutHole(N.porch, [LX - 19, LX + 19, WALL - 60, WALL - .4, -3, 66]);                                     // the log wall outside
    this.tex = canvasTex(96, 48, () => { }); this.show('1'); const LED = new THREE.MeshBasicMaterial({ map: this.tex }); LED.userData.dim = 1; this.lamp = new THREE.MeshBasicMaterial({ color: '#fff1da' }); this.ring = new THREE.MeshBasicMaterial({ color: '#ff8cc4' });
    for (const f of [0, 1, -1]) { const g = this.cabin(LED), s = STOPS[f]; g.position.set(s.x, s.w, 0); groups[f].add(g); this.stops(f, s); }
    this.home = groups[0]; this.cellar = new Cellar(C); this.cellar.peek.position.set(STOPS[LOW].x, STOPS[LOW].w + 1, 28); groups[-1].add(this.cellar.peek);
  }
  cabin(LED) {
    const g = new THREE.Group(), W = mat('#7d5a72', .38, { metal: .25, emit: .2 }), D = mat('#2b2230', .5, { emit: .1 }), B = mat('#d9ae5f', .3, { metal: .4, emit: .16 }), S = mat('#a98fa8', .26, { metal: .45, emit: .16 }), A = mat('#8f6a3f', .34, { metal: .45, emit: .07 }), F = mat('#4a3a48', .5, { kind: 'noise', scale: 3, emit: .16 }), put = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); o.name = 'ліфт'; g.add(o); return o; }; g.name = 'ліфт';
    put(make(q => { q.box(-HALF, HALF, -DEEP, .4, -1.4, 0, F, .1); q.box(-HALF - 1, HALF + 1, -DEEP - 1, -DEEP, -1, 64, W, .1); for (const s of [-1, 1]) { q.box(s > 0 ? HALF : -HALF - 1, s > 0 ? HALF + 1 : -HALF, -DEEP, -2.8, -1, 64, W, .1); for (let i = 0; i < 3; i++) q.box(s > 0 ? HALF - .3 : -HALF, s > 0 ? HALF : -HALF + .3, -DEEP + 2 + i * 11.4, -DEEP + 11.8 + i * 11.4, 4, 58, S, .2); q.tube([[s * (HALF - 1.8), -DEEP + 3, 19], [s * (HALF - 1.8), -8, 19]], .6, B); for (const y of [-DEEP + 4, -9]) q.tube([[s * (HALF - 1.8), y, 19], [s * HALF, y, 19]], .4, B); q.box(s > 0 ? 14 : -HALF - 1, s > 0 ? HALF + 1 : -14, -3.2, -2.4, 0, 64, W, .1); }
      for (let i = 0; i < 3; i++) q.box(-HALF + .8 + i * 10.9, -HALF + 11 + i * 10.9, -DEEP, -DEEP + .3, 4, 58, S, .2); q.box(-HALF, HALF, -DEEP, -2.4, 62.6, 64, D, .1); q.box(-14.4, 14.4, -3.2, -2.4, 55.6, 63, W, .1); q.box(HALF - 1, HALF - .2, -11.4, -4.6, 25, 41, B, .3); }));
    /* the frame on the wall and the call button */
    put(make(q => { for (const s of [-1, 1]) q.box(s > 0 ? 13.8 : -16.4, s > 0 ? 16.4 : -13.8, -3, 1.3, 0, 58.8, A, .4); q.box(-16.4, 16.4, -3, 1.3, 55.8, 58.8, A, .4); q.box(18.6, 22.4, -.2, .7, 28, 37, A, .3); q.box(-5.4, 5.4, -.2, 1.35, 58.8, 64.6, D, .3); q.box(-14, 14, -3, .5, -1.3, .12, S, .05); }));
    const box = (x, y, z, w, h, m, r) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); if (r != null) o.rotation.set(PI / 2, r, 0); put(o, x, y, z); return o; };
    box(0, -20, 62.5, 22, 22, this.lamp).rotation.set(PI, 0, 0); box(0, 1.4, 61.6, 9, 4.5, LED, PI); box(0, -3.3, 59, 9, 4.5, LED, 0);
    const btn = (x, y, z, ry) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.95, .95, .5, 20), this.ring); o.rotation.z = ry ? PI / 2 : 0; put(o, x, y, z); }; btn(20.5, .8, 32.6); for (let i = 0; i < 4; i++) btn(HALF - 1.1, -8, 27.3 + i * 3.8, 1);
    const L = [-1, 1].map(s => { const o = moving(make(q => { q.box(s > 0 ? .06 : -14.2, s > 0 ? 14.2 : -.06, -.5, .5, .1, 56, S, .2); q.box(s > 0 ? 2.2 : -12.2, s > 0 ? 12.2 : -2.2, .4, .75, 6, 50, W, .3); q.box(s > 0 ? .6 : -1.4, s > 0 ? 1.4 : -.6, .4, .8, 18, 38, B, .2); })); put(o, 0, -1.6, 0); return o; }); (this.leaves || (this.leaves = [])).push(L); return g;
  }
  stops(f, s) { const { C } = this, i = this.leaves.length - 1; this.doors[f] = this.leaves[i];
    C.hit({ box: [s.x - 14, s.x + 23, s.w - 3, s.w + 1.4, 0, 56], name: 'Ліфт', reach: 95, when: () => !this.inside() && !(this.f === f && this.k > .5), e: ['викликати', () => { C.sfx.click(); if (this.f === f || this.to === f) { this.until = C.T() + 6; return; } if (this.to == null && !(this.job && this.job.ph === 'ride')) this.to = f; else this.call = f; }] });
    C.hit({ box: [s.x - 13, s.x + 13, s.w - 30, s.w - 4, 0, 56], name: 'Ліфт', reach: 95, when: () => !this.inside() && this.f === f && this.k > .5, e: ['зайти', () => { this.pull = 2; this.until = C.T() + 6; }] });
    const b = [s.x - HALF, s.x + HALF, s.w - DEEP, s.w - 3, 0, 62], go = j => () => { const t = j < 0 ? LOW : NEXT[f][j]; return [GO[t], () => { C.sfx.click(); if (this.to == null) this.to = t; else C.toast('Уже їдемо 🛗'); }]; }; C.hit({ box: b, name: 'Ліфт', low: 1, when: () => this.inside(), e: go(0), f: go(1), r: go(-1) }); }
  show(t) { if (t === this.sk) return; this.sk = t; const x = this.tex.userData.c.getContext('2d'); x.fillStyle = '#160d18'; x.fillRect(0, 0, 96, 48); x.fillStyle = '#ffb35c'; x.font = '700 36px Rubik,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 48, 26); this.tex.needsUpdate = true; }
  /* is a spot in the cabin or in its doorway? */
  at(x, y, lim = 8.2) { const s = STOPS[floorOf(x, y)]; return y - s.w < lim && y - s.w > -DEEP - 2 && Math.abs(x - s.x) < HALF; }
  inside() { const m = this.C.me; return this.C.playing() && this.at(m.x, m.y, -4); }
  /* where the player may stand near the lift; null = the usual rules */
  clamp(x, y, R) { const m = this.C.me, f = floorOf(m.x, m.y), s = STOPS[f], d = y - s.w, was = m.y - s.w, open = this.f === f && this.k > .6; if (Math.abs(m.x - s.x) > HALF + 1) return null;
    if (was < -4) { const e = cl(d, -DEEP + R, open ? 99 : -3.4 - R); if (e > R + 3) return null; const h = e > -8.6 ? 14 - R : HALF - R; return [cl(x, s.x - h, s.x + h), s.w + e]; }
    if (open && d < R + 3 && Math.abs(x - s.x) < 14.5 - R) return [cl(x, s.x - 14 + R, s.x + 14 - R), Math.max(y, s.w - DEEP + R)]; return null; }
  /* ---------- guests ---------- */
  /* may the next one start towards the door? at home: only when nobody walks along the narrow way */
  free(q) { if (q.from) return true; const { P } = this.C; for (const k in P) { const p = P[k], r = p.root.position; if (p === q.p || !p.root.visible || !p.root.parent || p.S) continue; if (r.x > LANE[0] && r.x < LANE[1] && r.y > LANE[2] && r.y < LANE[3] && (p.speed > 1 || (p.trail && p.trail.length))) return false; } return true; }
  /* a guest at the front door waits outside while there are many in the queue already */
  full(a) { return a.mode === 'walk' && floorOf(a.seat.x, a.seat.y) !== 0 && this.C.guests.list.filter(b => b !== a && !b.arrive && b.p.root.position.y < 400 && b.mode === 'walk' && floorOf(b.seat.x, b.seat.y) !== 0).length > 3; }
  drop(a) { const L = a.lift; if (!L) return; a.lift = null; this.q = this.q.filter(q => q !== L); if (this.job === L) this.job = null; }
  take(a, p, s, dt) {
    const { C } = this, r = p.root.position, to = floorOf(s.x, s.y); let L = a.lift;
    if (!L) { if (r.y < -283 && r.x < 200) return false; const from = floorOf(r.x, r.y); if (from === to) return false; L = a.lift = { a, p, from, ph: 'wait', t: C.T() }; this.q.push(L); p.trail = p.aside = null; p.fixed = 0; a.path = null; a.near = false; }
    const o = STOPS[L.from], walk = (x, y) => { if (Math.hypot(r.x - x, r.y - y) < 2.5) { p.speed = 0; p.trail = null; return true; } if (!p.trail) C.setTrail(p, x, y); return C.follow(p, SP, dt); }, line = (st, pts) => { if (L.on !== st || !p.trail) { L.on = st; setPath(p, pts); } if (!C.follow(p, 40, dt)) return false; p.fixed = 0; p.trail = null; return true; }, stop = () => { p.speed = 0; };
    C.guests.sorry(a, p, r, dt);
    if (L.ph === 'wait') { if (to === L.from) { this.drop(a); p.trail = null; return false; } const busy = this.q.map(q => q !== L && q.from === L.from && q.ph === 'wait' ? q.spot : -1); if (L.spot == null) { const i = WAIT[L.from].findIndex((_, k) => !busy.includes(k) && (L.from || (r.x > 134) === k < 2)); if (i >= 0) { L.spot = i; p.trail = null; } } if (L.spot == null) { stop(); return true; } const [x, y] = WAIT[L.from][L.spot]; if (walk(o.x + x, o.w + y)) { stop(); p.yawTo = Math.atan2(-x, y); } return true; }
    if (L.ph === 'front') { if (L.on !== 'front') { L.on = 'front'; p.trail = null; } if (walk(o.x, o.w + FRONT)) { stop(); p.yawTo = 0; if (this.f === L.from && this.to == null && this.k > .97 && !this.inside()) L.ph = 'in'; } return true; }
    if (L.ph === 'in') { if (line('in', [[o.x, o.w + 10], [o.x, o.w - 23]])) { L.ph = 'ride'; p.yawTo = PI; } return true; }
    if (L.ph === 'ride') { stop(); p.yawTo = PI; if (this.f === LOW) return true; if (to === this.f && this.to == null) { if (this.k > .97) L.ph = 'out'; } else if (this.to == null) this.to = to; return true; }
    const e = STOPS[floorOf(r.x, r.y)]; if (line('out', [[e.x, e.w + 10], [e.x, e.w + FRONT]])) { this.drop(a); a.path = null; a.was = null; } return true;
  }
  /* ---------- every frame ---------- */
  tick(dt) {
    const { C } = this, { me, P, sfx } = C, T = C.T(), s = STOPS[this.f], power = C.st.power > .5; this.q = this.q.filter(q => C.guests.A[q.a.n] === q.a && q.a.lift === q); if (this.job && !this.q.includes(this.job)) this.job = null;
    if (!this.job && this.q.length && power) { const j = this.q.find(q => q.from === this.f && this.free(q)) || this.q.find(q => q.from !== this.f && this.free(q)); if (j) { this.job = j; j.ph = 'front'; } } this.step(dt); const j = this.job, inn = this.inside(), here = floorOf(me.x, me.y) === at(this.f);
    if (this.to == null && !inn && !(j && j.ph !== 'front')) { if (this.call != null) { this.to = this.call === this.f ? null : this.call; if (this.call === this.f) this.until = T + 6; this.call = null; } else if (j && j.from !== this.f && !(here && T < this.until)) this.to = j.from; }
    const inWay = (x, y) => Math.abs(x - s.x) < 15 && y - s.w > -8.2 && y - s.w < 5; let block = here && inWay(me.x, me.y); if (this.f !== LOW) for (const k in P) { const p = P[k], r = p.root.position; if (p.root.visible && p.root.parent && (p.S ? r.z < 9 : true) && inWay(r.x, r.y)) block = true; }
    const go = this.to != null, open = !go && (inn || (j && j.from === this.f && j.ph !== 'wait') || (j && j.ph === 'out') || T < this.until), was = this.k; if (!power && !this.ride) return this.leavesTo();
    if (go && inn && me.y - s.w > -9.4) me.y = Math.max(s.w - 9.4, me.y - dt * 26);
    if (open) this.k = Math.min(1, this.k + dt * 1.7); else if (!block) this.k = Math.max(0, this.k - dt * 1.9);
    const near = here && Math.hypot(me.x - s.x, me.y - s.w) < 130; if (near && ((was === 0 && this.k > 0) || (was === 1 && this.k < 1))) sfx.swoosh();
    if (go && this.k === 0) { if (!this.ride && inn) { C.tone(70, 1.7, 'sawtooth', .035, 0, 92); C.shake(.5); } this.ride += dt; const up = this.to > this.f; this.show((up ? '▲' : '▼') + ' ' + NAME[this.f]); if (this.ride > (inn ? 1.9 : .9)) this.arrive(); }
    this.cellar.tick(); if (this.f === LOW && !go && this.k === 1) this.cellar.open();
    this.ring.color.set(go ? '#ffd166' : '#ff8cc4').multiplyScalar(1.3); this.lamp.color.set('#fff1da').multiplyScalar(.12 + 1.05 * C.st.power); this.leavesTo();
  }
  /* «зайти»: a few steps into the cabin, then turn to the door */
  step(dt) { if (!this.pull) return; const { me } = this.C, s = STOPS[floorOf(me.x, me.y)]; this.pull -= dt; const x = Math.abs(me.x - s.x) > 7 && me.y > s.w + 7 ? [s.x, s.w + 12] : [s.x, s.w - 21], dx = x[0] - me.x, dy = x[1] - me.y, d = Math.hypot(dx, dy); if (this.pull <= 0 || this.k < .6 || me.seat) { this.pull = 0; return; } if (d > 1.5) { const k = Math.min(1, 62 * dt / d); me.x += dx * k; me.y += dy * k; } if (me.y < s.w - 10) { me.yaw += Math.atan2(Math.sin(-me.yaw), Math.cos(-me.yaw)) * (1 - Math.exp(-dt * 6)); if (d < 1.5 && Math.abs(Math.sin(me.yaw)) < .05) this.pull = 0; } }
  arrive() { const { C } = this, { me, P } = C, a = STOPS[this.f], b = STOPS[this.to], dx = b.x - a.x, dy = b.w - a.w, inn = this.inside(), mv = []; for (const k in P) { const r = P[k].root.position; if (P[k].root.parent && this.at(r.x, r.y, -4) && floorOf(r.x, r.y) === at(this.f)) mv.push(P[k]); } if (inn) { me.x += dx; me.y += dy; } for (const p of mv) { p.root.position.x += dx; p.root.position.y += dy; p.trail = null; p.fixed = 0; }
    if (inn && this.home) C.floors.came(this.to); if (this.f === LOW) this.cellar.gone(); this.f = this.to; if (this.f === LOW) this.cellar.come(); this.to = null; this.ride = 0; this.until = C.T() + 5; this.show(NAME[this.f]); if (inn || Math.hypot(me.x - b.x, me.y - b.w) < 130) { C.tone(1319, .5, 'sine', .07); C.tone(1760, .7, 'sine', .06, .16); } }
  leavesTo() { const u = this.k * this.k * (3 - 2 * this.k); for (const f in this.doors) { const k = +f === at(this.f) ? u : 0; this.doors[f][0].position.x = -13.4 * k; this.doors[f][1].position.x = 13.4 * k; } }
}
export { ANNEX, GO, glow, V };
