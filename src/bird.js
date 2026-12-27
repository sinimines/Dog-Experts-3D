/* The bullfinch who lives in the little pot on the window sill: rustles, peeks out, hops down beside it, sings, flies up to the garland
   and comes back. The cat on the window follows him with his eyes. Lit live, nothing here is baked. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { moving } from './render.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), S2 = [-1, 1], cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ez = u => u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2;
const POT = V(-98, -6, 29.4), DEEP = V(-96.7, -7.1, 29.8), PEEK = V(-96.7, -7.1, 31.4), LEDGE = V(-89.6, -8.4, 29.5), PERCH = V(-84, -9, 77);   // he comes out between two leaves, hops down on the sill and sits between two bulbs, left of the bow
const OUT = Math.atan2(LEDGE.y - POT.y, LEDGE.x - POT.x), STAY = 7, LONGEST = 25;
export class Bird {
  constructor(C) {
    this.C = C; this.s = ''; this.t = 0; this.wave = -9; this.flap = 0; this.open = 0; this.head = { yaw: 0, to: 0, next: 0 }; const { scene, hit, pivot } = C;
    const GREY = mat('#8b8fa6', .75), RED = mat('#f0503c', .7, { emit: .12 }), INK = mat('#17131c', .4), WH = mat('#f6f3ee', .6), EYE = mat('#050407', .12), LEG = mat('#5b4038', .6);
    this.pot = pivot('vase', POT.x, POT.y, POT.z);
    const g = this.g = new THREE.Group(), b = this.b = new THREE.Group(); g.visible = false; g.add(b); scene.add(g);                                    // g: where he is and where he looks; b: tilt and squash. Beak along +x, feet at z = 0
    b.add(moving(make(q => { const k = q.sub(0, 0, 2.35, { ry: -.32 }); k.se(-.15, 0, .05, 2.05, 1.42, 1.42, GREY); k.se(.42, 0, -.2, 1.68, 1.4, 1.3, RED); k.se(-1.75, 0, .22, .6, .72, .5, WH); k.sub(-2.7, 0, .2, { ry: .12 }).se(0, 0, 0, 1.45, .62, .2, INK, 1, .7); })));
    const h = this.h = new THREE.Group(); h.position.set(1.05, 0, 3.75); b.add(h);
    h.add(moving(make(q => { q.se(0, 0, 0, 1.16, 1.12, 1.08, RED); q.se(.1, 0, .3, 1.13, 1.06, .94, INK); q.se(.86, 0, -.08, .42, .55, .5, INK); q.limb([[1.05, 0, .06], [1.6, 0, -.06], [1.88, 0, -.26]], [.34, .22, .06], INK); for (const s of S2) { q.ball(.72, s * .78, .3, .27, WH, 10); q.ball(.79, s * .83, .3, .23, EYE, 10); q.ball(.93, s * .98, .4, .075, mat('#ffffff', .3, { emit: .7 }), 6); } })));
    this.jaw = moving(make(q => q.limb([[0, 0, 0], [.55, 0, -.06]], [.22, .07], INK))); this.jaw.position.set(1.05, 0, -.2); h.add(this.jaw);
    /* a wing is made folded (along the body); spread = turned out to the side and flat; then it flaps round the shoulder */
    this.wings = S2.map(s => { const f = new THREE.Group(), w = new THREE.Group(); f.position.set(.55, s * 1.28, 3); w.add(moving(make(q => { const k = q.sub(0, 0, 0, { ry: -.25 }); k.se(-1.25, s * .06, -.2, 1.65, .24, .88, INK); k.se(-.75, s * .17, -.15, .3, .2, .68, WH); k.se(-2.6, s * -.02, -.15, 1.1, .16, .42, INK); }))); f.add(w); b.add(f); return { s, f, w, out: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, -s, 0), V(0, 0, -s), V(1, 0, 0))) }; });
    const L = this.legs = new THREE.Group(); L.position.set(0, 0, 1.3); b.add(L); L.add(moving(make(q => { for (const s of S2) { q.limb([[0, s * .55, 0], [.1, s * .6, -1.15]], [.13, .11], LEG); for (const a of [-.4, .4, PI]) q.limb([[.1, s * .6, -1.17], [.1 + Math.cos(a) * .6, s * .6 + Math.sin(a) * .5, -1.2]], [.1, .06], LEG); } })));
    hit({ when: () => this.s === 'perch', box: [PERCH.x - 3.5, PERCH.x + 3.5, PERCH.y - 3, PERCH.y + 3, PERCH.z - .5, PERCH.z + 6], name: 'Снігур', reach: 110, e: ['посвистіти', () => { this.sing(true); this.stay = Math.min(LONGEST, this.stay + 3); }] });
  }
  /* what the pot's second action does; while he is out it only calls him */
  call() { if (this.C.claws.on || this.C.claws.sewing) return this.C.toast(this.C.claws.on ? 'Тихо! Кіт полює на штору 🙀' : 'Спершу дошиємо штору 🪡'); if (this.s) { if (this.s === 'perch') this.sing(true); return; } this.curtain(); this.set('rustle'); this.rustle(); }
  /* he never flies through a closed curtain: it opens first (the cat does the same) */
  curtain() { const { st, sfx } = this.C; if (st.curt) { st.curt = 0; sfx.swoosh(); } return st.curtK < .08; }
  set(s) { this.s = s; this.t = 0; this.n = 0; }
  near() { return this.C.me.x < 132 && this.C.me.y > -290; }
  rustle() { this.wave = this.C.T(); if (this.near()) for (const w of [0, .13, .27]) this.C.noise2(.1, .07, 'highpass', 2300, .8, w); }
  sing(text) { const { tone, FX, say } = this.C; this.song = this.C.T(); if (this.near()) { const k = 1 + Math.random() * .08; for (let i = 0; i < 3; i++) { tone((3300 + i * 250) * k, .06, 'sine', .07, i * .13); tone(4300 * k, .04, 'sine', .05, i * .13 + .05); } } const p = this.at(5); for (const s of S2) FX.add('♪', p, { size: 2.8, color: s > 0 ? '#ffe2a8' : '#ffd1e6', v: V(s * 3, -2, 6), life: 1.5, sway: 4 }); if (text) say('bird', 'Цвірінь! 🐦', () => this.at(7), 1.8); }
  at(up = 3) { const p = this.g.position; return V(p.x, p.y, p.z + up); }
  /* a small hop from a to b */
  hop(a, b, u, up) { this.g.position.lerpVectors(a, b, ez(u)); this.g.position.z += Math.sin(u * PI) * up; }
  /* the way through the air bows out into the room */
  path(a, b, u) { const low = a.z < b.z ? a : b, high = low === a ? b : a, k = low === a ? u : 1 - u, c1 = [low.x + 9, low.y - 9, low.z + 14], c2 = [high.x + 1, high.y - 9, high.z + 5], B = (p, q, r, s) => (1 - k) ** 3 * p + 3 * (1 - k) ** 2 * k * q + 3 * (1 - k) * k * k * r + k ** 3 * s; return V(B(low.x, c1[0], c2[0], high.x), B(low.y, c1[1], c2[1], high.y), B(low.z, c1[2], c2[2], high.z)); }
  fly(a, b, d, dt) { const u = cl(this.t / d), k = mix(u, ez(u), .7), p = this.path(a, b, k), q = this.path(a, b, Math.min(1, k + .03)), o = this.path(a, b, Math.max(0, k - .03)); this.g.position.copy(p); this.turn(Math.atan2(q.y - o.y, q.x - o.x), dt, 9); this.air = Math.min(cl(u / .1), cl((1 - u) / .1)); this.tilt = mix(.35, .75, cl((u - .6) / .2)) * cl((1 - u) / .14); const rest = u > .2 && u < .72 && this.t % .45 > .3; if (rest) this.air = .12; this.g.position.z += u > .2 && u < .72 ? Math.sin(((this.t % .45) / .3 < 1 ? (this.t % .45) / .3 * .5 : .5 + ((this.t % .45) - .3) / .15 * .5) * 2 * PI) * -.6 : 0;     // small birds fly in bursts: a few beats, then the wings folded
    const beat = Math.floor(this.t * 12); if (!rest && beat !== this.n) { this.n = beat; if (this.near()) this.C.noise2(.05, .045, 'bandpass', 900, 1, 0, 500); } return u >= 1; }
  turn(yaw, dt, k = 8) { this.g.rotation.z += Math.atan2(Math.sin(yaw - this.g.rotation.z), Math.cos(yaw - this.g.rotation.z)) * (1 - Math.exp(-dt * k)); }
  tick(dt) {
    const { C, g } = this, T = C.T(), cat = C.P.cat, w = T - this.wave; this.pot.rotation.y = w < .7 ? Math.sin(w * 30) * .07 * (1 - w / .7) : 0; cat.gaze = null; if (!this.s) return; this.t += dt; const t = this.t; let squash = 0; this.air = 0; this.tilt = 0;
    if (this.s === 'rustle') { if (t > .75 && this.curtain()) { this.set('peek'); g.visible = true; g.rotation.z = OUT; this.head.to = 0; } }
    else if (this.s === 'peek') { const u = cl(t / .22); g.position.lerpVectors(DEEP, PEEK, 1 - (1 - u) ** 3); this.b.scale.setScalar(mix(.45, 1, u)); this.tilt = .45; if (t > 1.35) { const k = cl((t - 1.35) / .4); this.hop(PEEK, LEDGE, k, 6); this.tilt = .45 * (1 - k); this.air = Math.sin(k * PI) * .7; if (k >= 1) this.set('ledge'); } }
    else if (this.s === 'ledge') { g.position.copy(LEDGE); squash = Math.max(0, 1 - t / .22) * .16 + (t > 1.35 ? cl((t - 1.35) / .12) * .2 : 0); if (!this.n && t > .3) { this.n = 1; this.sing(true); } if (t > 1.5 && this.curtain()) this.set('up'); }
    else if (this.s === 'up') { if (this.fly(LEDGE, PERCH, 1.35, dt)) { this.set('perch'); this.stay = STAY; } }
    else if (this.s === 'perch') { g.position.copy(PERCH); squash = Math.max(0, 1 - t / .25) * .2 + (t > this.stay - .12 && t < this.stay ? .2 : 0); this.turn(-PI / 2 + (Math.floor(t / 2.3) % 2 ? .55 : -.45), dt, 10); if (Math.floor(t / 2.6) > this.n) { this.n = Math.floor(t / 2.6); this.sing(false); } if (t > this.stay && this.curtain()) this.set('down'); }
    else if (this.s === 'down') { if (this.fly(PERCH, LEDGE, 1.45, dt)) this.set('duck'); }
    else if (this.s === 'duck') { this.turn(t > .25 ? OUT + PI : OUT, dt, 14); squash = Math.max(0, 1 - t / .2) * .18; g.position.copy(LEDGE); if (t > .5) { const u = cl((t - .5) / .42); this.hop(LEDGE, DEEP, u, 7); this.tilt = .45 * u; this.air = Math.sin(u * PI) * .7; this.b.scale.setScalar(mix(1, .45, cl(u * 2 - 1))); if (u >= 1) { g.visible = false; this.rustle(); this.set(''); return; } } }
    /* wings, legs, squash */
    this.open += (this.air - this.open) * (1 - Math.exp(-dt * 22)); const beat = Math.sin(T * 12 * 2 * PI); for (const o of this.wings) { o.w.quaternion.identity().slerp(o.out, this.open); o.f.rotation.x = o.s * this.open * (.2 + beat * .85); } this.legs.scale.z = 1 - this.open * .6; this.b.rotation.y = -this.tilt; if (this.s !== 'peek' && !(this.s === 'duck' && t > .5)) this.b.scale.set(1 + squash * .5, 1 + squash * .5, 1 - squash); this.b.position.z = this.open * beat * -.25;
    /* birds turn the head in quick jerks; the beak opens while he sings */
    const H = this.head; if ((H.next -= dt) < 0) { H.next = .35 + Math.random() * .8; H.to = this.open > .3 ? 0 : (Math.random() - .5) * 1.7; } H.yaw += (H.to - H.yaw) * (1 - Math.exp(-dt * 24)); const v = T - (this.song ?? -9), on = v >= 0 && v < .42; this.h.rotation.set(0, (on ? -.3 : 0) + this.tilt * .6, H.yaw); this.jaw.rotation.y = on ? Math.max(0, Math.sin(v * 24)) * .7 : 0;
    /* the cat wakes up and watches */
    if (cat.on === 'sill' && !cat.jump && g.visible) { cat.wake = Math.max(cat.wake || 0, T + .6); cat.gaze = this.at(3); }
  }
}
