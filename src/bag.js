/* The punch bag of the gym. Three things move, each at its own pace, and together they make a blow felt:
   a: the bag on its chain, a pendulum 2.6 m long (T ≈ 3.2 s), it goes where it was pushed, on both axes;
   b: the bag itself turns about the end of the chain, a short hard jerk right after the fist;
   dent: the leather gives way under the fist for a moment.
   A blow stops half of what the bag was doing before, and the further it has gone, the less it is pushed on: quick blows shake it and do not carry it away to one side. It never swings through people: it leans on them. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { moving } from './render.js';
import { glove } from './clothes.js';
import { noise, tone } from './audio.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, END = 20, MID = 47, W2 = 3.86, DAMP = .55, K2 = 130, D2 = 8.5, MAX = .3;
export class Bag {
  constructor(C, x, y, z, parent) {
    this.C = C; Object.assign(this, { x, y, z, a: [0, 0], v: [0, 0], b: [0, 0], w: [0, 0], tw: 0, tv: 0, dent: 0, dir: 0, n: 0, last: -9 });
    const S = mat('#b7bac6', .28, { metal: .6 }), L = mat('#a8386f', .42, { kind: 'leather', scale: 5 }), D = mat('#241f2c', .5), o = this.o = new THREE.Group(); o.name = 'груша'; o.position.set(x, y, z);
    o.add(moving(make(q => q.tube([[0, 0, 0], [0, 0, -END]], .45, S))));
    this.low = new THREE.Group(); this.low.position.z = -END; this.sq = new THREE.Group(); this.un = new THREE.Group(); this.sq.add(this.un); this.low.add(this.sq); o.add(this.low);
    this.un.add(moving(make(q => { const g = q.sub(0, 0, END); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .78; g.tube([[0, 0, -20], [Math.cos(a) * 4.6, Math.sin(a) * 4.6, -33]], .3, S); } g.lathe(0, 0, [[4.6, -64.4], [5.8, -63.4], [6, -60], [6, -38], [5.6, -34], [4.4, -33]], L, 32); g.cyl(0, 0, -41, -38.6, 6.12, D, 6.12, 32); g.cyl(0, 0, -61, -58.6, 6.12, D, 6.12, 32); })));
    parent.add(o);
    /* the player's own fists: they come up for a blow and go down again */
    this.fists = [-1, 1].map(s => { const f = make(g => { const q = g.sub(0, 0, 0, { rz: PI }); q.limb([[0, 0, -1], [0, .6, 4], [0, 1.6, 11]], [1.55, 1.7, 2], mat('#ff8cc4', .7)); glove(q, '#4b3fd6', -s, 1); }); f.layers.enable(6); f.noShadow = true; f.visible = false; f.s = s; f.t = -9; C.cam.add(f); return f; });
  }
  /* where the middle of the bag is now */
  mid() { return [this.x + this.a[0] * MID + this.b[0] * (MID - END), this.y + this.a[1] * MID + this.b[1] * (MID - END)]; }
  /* a blow in the direction t (radians on the floor), k = how strong */
  blow(t, k) {
    const c = Math.cos(t), s = Math.sin(t), al = this.v[0] * c + this.v[1] * s, gone = this.a[0] * c + this.a[1] * s, add = .5 * k * Math.max(0, Math.min(1, 1 - gone / .15)) + (al > 0 ? -.55 * al : -.75 * al); this.v[0] += c * add; this.v[1] += s * add; this.w[0] += c * 3.8 * k; this.w[1] += s * 3.8 * k;
    this.tv += (Math.random() - .5) * 3 * k; this.dent = Math.max(this.dent, Math.min(1, .25 + .75 * k)); this.dir = t;
    const { C } = this; if (C.st.floor !== -1) return; const q = Math.min(1, k), r = .92 + Math.random() * .16; noise(.13, .5 * q, 'lowpass', 250 * r, .9); noise(.035, .22 * q, 'bandpass', 1700 * r, .8); tone(96 * r, .15, 'sine', .34 * q, 0, 44); for (let i = 0; i < 3; i++) noise(.03, .05 * q, 'bandpass', 4300 + i * 500, 5, .07 + i * .08 + Math.random() * .03);
  }
  /* the player hits: left, right, left… the fist needs a moment to get there */
  hit() {
    const { C } = this, T = C.T(); if (T - this.last < .17) return false; this.n = T - this.last < 1.1 ? this.n + 1 : 1; this.last = T; this.fists[this.n % 2].t = T;
    const n = this.n, cross = n % 3 === 0; C.after(.07, () => { const { me } = C, [x, y] = this.mid(), t = Math.atan2(y - me.y, x - me.x), side = this.fists[n % 2].s * -.16; this.blow(t + side, cross ? 1.3 : 1); C.shake(cross ? .7 : .5); C.FX.add('💥', V(x - Math.cos(t) * 7.4, y - Math.sin(t) * 7.4, Math.max(18, Math.min(45, me.z + Math.tan(me.pitch) * (Math.hypot(x - me.x, y - me.y) - 7.4) + Math.random()))), { size: cross ? 5 : 3.8, v: V(0, 0, 4), life: .32 }); }); return n;
  }
  /* people the bag would run into: it is stopped by them */
  lean(near) {
    for (const [px, py, r] of near) { const [x, y] = this.mid(), dx = x - px, dy = y - py, d = Math.hypot(dx, dy); if (d >= r || d < .01) continue; const nx = dx / d, ny = dy / d, p = (r - d) / MID; this.a[0] += nx * p; this.a[1] += ny * p; for (const q of [this.v, this.w]) { const u = q[0] * nx + q[1] * ny; if (u < 0) { q[0] -= nx * u * 1.25; q[1] -= ny * u * 1.25; } } }
  }
  step(dt, near) {
    for (let i = 0; i < 2; i++) { this.v[i] += (-W2 * this.a[i] - DAMP * this.v[i]) * dt; this.a[i] += this.v[i] * dt; this.w[i] += (-K2 * this.b[i] - D2 * this.w[i]) * dt; this.b[i] += this.w[i] * dt; }
    const l = Math.hypot(...this.a); if (l > MAX) for (let i = 0; i < 2; i++) { this.a[i] *= MAX / l; this.v[i] *= .6; } this.tv += (-9 * this.tw - 1.3 * this.tv) * dt; this.tw += this.tv * dt; this.lean(near);
  }
  tick(dt) {
    const { C } = this, T = C.T(), { me } = C, near = [], here = C.st.floor === -1; if (here && me.y > 700) near.push([me.x, me.y, 10.6]);
    for (const k in C.P) { const p = C.P[k], r = p.root.position; if (p.root.visible && p.root.parent && Math.abs(r.x - this.x) < 34 && Math.abs(r.y - this.y) < 34) near.push([r.x, r.y, p.pose === 'box' ? 16.4 : 10.5]); }
    for (let n = Math.max(1, Math.ceil(dt * 120)), i = 0; i < n; i++) this.step(dt / n, near); this.dent *= Math.exp(-dt * 13); if (this.dent < .002) this.dent = 0;
    this.o.rotation.set(this.a[1], -this.a[0], this.tw * .5); this.low.rotation.set(this.b[1], -this.b[0], this.tw * .5); const q = this.dent * .2, z = this.dir - this.tw; this.sq.rotation.z = z; this.un.rotation.z = -z; this.sq.scale.set(1 - q, 1 + q * .55, 1);
    /* the fists */
    const age = T - this.last, up = here ? Math.min(1, Math.max(0, 1.5 - age) * 4) : 0, [x, y] = this.mid(), far = Math.max(1, Math.hypot(me.x - x, me.y - y) - 15.5), nr = Math.max(6.5, Math.min(9.5, far));
    for (const f of this.fists) { f.visible = up > 0; if (!f.visible) continue; const u = T - f.t, k = u < .07 ? u / .07 : Math.max(0, 1 - (u - .07) / .2); f.position.set(f.s * (6.4 - 4.8 * k), -6.6 + 3.9 * k + Math.sin(T * 2 + f.s) * .12 - (1 - up) * 9, -nr - Math.max(0, Math.min(9, far - nr)) * k); f.rotation.set(.35 - .35 * k, f.s * .22 * (1 - k), f.s * -.25); }
  }
}
