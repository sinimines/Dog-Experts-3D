/* A hatch in the floor, in the corner behind the monstera, as in the pixel town. The lid is cut out of the floor itself, with its boards and its light, so only a hair of a gap and a small ring give it away.
   Soft red light always leaks out round the lid and lies on the floor and on both walls, so that the way to the disco is noticed (halo). It breathes slowly and does not need power.
   F: the ring rattles, the lid twitches and two eyes peek out of the gap. E: the lid opens, red light comes from below, and the player goes down to floor −2 (cellar.js). */
import * as THREE from 'three';
import { make, mat, cutOut } from './mesh.js';
import { glow, canvasTex } from './fx.js';
import { Cellar } from './cellar.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;
const X0 = 113.4, X1 = 126.4, Y0 = -282.4, Y1 = -268.6, CX = (X0 + X1) / 2, CY = (Y0 + Y1) / 2, PEEK = .3, LONG = 1.9, WIDE = 1.5;         // the lid, how far the eyes lift it, how long they look
const TAPS = [0, .3, .5, .64, .74], HIGH = [1.3, .7, .4, .2], LOUD = [.5, .3, .19, .12];                                          // the ring falls back and knocks, each time lower and quieter
const SAY = ['👀', 'Тук-тук… Там хтось є? 👀', 'Хтось кліпнув! 👀', 'Краще не чіпати… 🤫'];
export class Hatch {
  constructor(C, N) {
    Object.assign(this, { C, t0: -9, n: 0, idle: false, k: 0, to: 0 }); const { scene, hit } = C, quiet = o => { o.traverse(q => { q.noShadow = true; }); return o; }, s = .984, L = X1 - X0, w = (Y1 - Y0) / 2 - .25;
    this.shell = N.shell.material; const top = this.top = cutOut(N.shell, [X0, X1, Y0, Y1, -3, 1]);
    /* the lid turns round its edge at the wall; the boards keep their own coordinates, so their pattern stays in place */
    const lid = this.lid = new THREE.Group(); lid.position.set(X1, CY, 0); top.scale.set(s, s, 1); top.position.set(CX - X1 - CX * s, -CY * s, 0);
    const W = mat('#4a2f22', .6, { kind: 'wood', scale: 9 }), S = mat('#4d4a52', .42, { metal: .6 }); lid.add(top, quiet(make(q => { q.box(.25 - L, -.25, -w, w, -1.3, -.08, W, .1); q.box(2.75 - L, 3.35 - L, -.55, .55, 0, .14, S, .05); })));
    this.ring = quiet(make(q => q.torus(-1.05, 0, .16, 1, .15, S, 'z', 22))); this.ring.position.set(3 - L, 0, .02); lid.add(this.ring); scene.add(lid);
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(L + 5, 2 * w + 5), new THREE.MeshBasicMaterial({ color: '#0a0407' })); dark.position.set(CX, CY, -2.6); scene.add(quiet(dark));
    /* floor −2 below: a piece of the scene and its red light */
    this.cellar = new Cellar(C, L + 4, 2 * w + 4, () => { this.to = 0; }); this.cellar.peek.position.set(CX, CY, -2.5); scene.add(this.cellar.peek); this.red = new THREE.Group(); const src = glow('#ff2a3c', 1).material, R = this.rm = new THREE.MeshBasicMaterial({ map: src.map, color: '#ff2a3c', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); for (const [w, h, x, y, z, a, b] of [[42, 42, CX, CY, .4, 0, 0], [34, 50, CX, -282.5, 2, PI / 2, 0], [34, 50, 127.2, CY, 2, PI / 2, -PI / 2]]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), R); o.position.set(x, y, z); o.rotation.set(a, b, 0); this.red.add(quiet(o)); } this.red.visible = false; scene.add(this.red); this.hole = C.solidBox(X0, X1, Y0, Y1); this.hole.off = true; this.hole.dyn = 1;
    this.halo(src.map, quiet);
    /* the eyes look out from under the edge that faces the room */
    this.eyes = new THREE.Group(); const Y = new THREE.MeshBasicMaterial({ color: '#ffe066' }), K = new THREE.MeshBasicMaterial({ color: '#1a0a10' }); for (const x of [-1.5, 1.5]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.62, 16, 12), Y), p = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), K); e.position.x = x; p.position.set(x + .1, .42, .2); this.eyes.add(e, p); } this.eyes.position.set(X0 + .5, CY, .9); this.eyes.rotation.z = PI / 2; scene.add(quiet(this.eyes));
    hit({ box: [X0, X1, Y0, Y1, -1, .6], name: 'Люк', reach: 75, when: () => C.T() - this.t0 > LONG && !this.to && !this.k, e: ['відчинити і спуститися', () => this.open()], f: ['смикнути за кільце', () => this.pull()] });
  }
  /* the light that leaks out while the lid is shut: patches cut off at the walls, so nothing shows in the next room or outside, and a brighter line along the gap */
  halo(map, quiet) {
    const g = this.soft = new THREE.Group(), M = (m, c) => new THREE.MeshBasicMaterial({ map: m, color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), A = this.hm = M(map, '#ff2f4a'), B = this.gm = M(canvasTex(256, 256, x => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.strokeStyle = x.shadowColor = '#fff'; x.lineWidth = 2; x.globalAlpha = .5; for (const b of [40, 26, 16]) { x.shadowBlur = b; x.strokeRect(48, 48, 160, 160); } }), '#ff4a5c');
    /* a patch of light a0 … a1 × b0 … b1 round its middle (0, 0), r and q are its half sizes */
    const put = (m, r, q, a0, a1, b0, b1, x, y, z, rx, ry) => { const o = new THREE.PlaneGeometry(a1 - a0, b1 - b0); o.translate((a0 + a1) / 2, (b0 + b1) / 2, 0); const P = o.attributes.position, U = o.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / r / 2 + .5, P.getY(i) / q / 2 + .5); const k = new THREE.Mesh(o, m); k.position.set(x, y, z); k.rotation.set(rx, ry, 0); g.add(quiet(k)); };
    A.userData.free = B.userData.free = 1; const R = 48, E = 127.15 - CX, F = -282.35 - CY, H = 42; put(A, R, R, -R, E, F, R, CX, CY, .34, 0, 0); put(A, R, H, -R, E, .34, H, CX, -282.35, 0, PI / 2, 0); put(A, R, H, CY + 265.7, -F, .34, H, 127.15, CY, 0, PI / 2, -PI / 2);       // on the right only up to the frame of the arch
    const p = (X1 - X0) / 160 * 128, q = (Y1 - Y0) / 160 * 128; put(B, p, q, -p, Math.min(p, E), Math.max(-q, F), q, CX, CY, .38, 0, 0); this.C.scene.add(g);
  }
  say(t, d) { this.C.say('hatch', t, () => V(CX, CY, 14), d); }
  /* somebody stands on the lid */
  heavy() { const { me } = this.C, on = me.x > X0 - 4 && me.y < Y1 + 4; if (on) this.say('Рип… Спершу зійди з кришки 😅'); return on; }
  open() { if (this.heavy()) return; this.to = 1; this.C.sfx.creak(); this.cellar.come(); }
  pull() {
    const { C } = this, say = (t, d) => this.say(t, d); if (this.heavy()) return;
    this.t0 = C.T(); TAPS.slice(1).forEach((w, i) => { C.noise2(.05, LOUD[i], 'bandpass', 1700 + i * 120, 4, w); C.tone(420 - i * 15, .05, 'square', LOUD[i] * .12, w); }); const t = SAY[this.n++ % SAY.length]; C.after(.45, () => say(t, 1.6));
  }
  tick(dt) {
    const w = .5 + .5 * Math.sin(this.C.T() * 1.5), a = 1 - this.k; this.hm.opacity = (.46 + .16 * w) * a; this.gm.opacity = (.55 + .3 * w) * a; this.soft.visible = a > 0;       // it fades while the lid opens: the strong light takes over
    if (this.to || this.k) { const was = this.k; this.k = this.to ? Math.min(1, was + dt / .9) : Math.max(0, was - dt / .7); const e = this.k * this.k * (3 - 2 * this.k); this.lid.rotation.y = WIDE * e; this.ring.rotation.y = 0; this.eyes.visible = false; this.top.material = this.k ? this.shell.userData.plain : this.shell; this.hole.off = !this.k; this.red.visible = this.k > 0; this.rm.opacity = .6 * e; if (this.to && this.k === 1) this.cellar.open(); if (!this.k) { this.cellar.gone(); this.C.sfx.thud(); } return; }
    const u = this.C.T() - this.t0, on = u < LONG; if (!on && this.idle) return; this.idle = !on;
    this.lid.rotation.y = on ? PEEK * Math.max(0, Math.min(1, u / .25, (LONG - u) / .25)) + (u < .7 ? Math.abs(Math.sin(u * 30)) * .012 : 0) : 0; this.eyes.visible = u > .25 && u < LONG - .12; this.eyes.position.z = -1 + 2 * Math.max(0, Math.min(1, (u - .25) / .2, (LONG - .12 - u) / .15)); this.eyes.scale.z = u > 1 && u < 1.12 ? .12 : 1;
    let up = 0; for (let i = 0; i < 4; i++) if (u >= TAPS[i] && u < TAPS[i + 1]) up = Math.sin((u - TAPS[i]) / (TAPS[i + 1] - TAPS[i]) * PI) * HIGH[i]; this.ring.rotation.y = up;
    this.top.material = on ? this.shell.userData.plain : this.shell;                                                             // lying still it is polished floor again, in motion it does not mirror the room
  }
}
