/* A hatch in the floor, in the corner behind the monstera, as in the pixel town. The lid is cut out of the floor itself, with its boards and its light, so only a hair of a gap and a small ring give it away.
   It never opens: the ring rattles, the lid twitches and two eyes peek out of the gap. */
import * as THREE from 'three';
import { make, mat, cutOut } from './mesh.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;
const X0 = 113.4, X1 = 126.4, Y0 = -282.4, Y1 = -268.6, CX = (X0 + X1) / 2, CY = (Y0 + Y1) / 2, PEEK = .3, LONG = 1.9;         // the lid, how far the eyes lift it, how long they look
const TAPS = [0, .3, .5, .64, .74], HIGH = [1.3, .7, .4, .2], LOUD = [.5, .3, .19, .12];                                          // the ring falls back and knocks, each time lower and quieter
const SAY = ['👀', 'Тук-тук… Там хтось є? 👀', 'Не відчиняється 🔒', 'Хтось кліпнув! 👀', 'Краще не чіпати… 🤫'];
export class Hatch {
  constructor(C, N) {
    Object.assign(this, { C, t0: -9, n: 0, idle: false }); const { scene, hit } = C, quiet = o => { o.traverse(q => { q.noShadow = true; }); return o; }, s = .984, L = X1 - X0, w = (Y1 - Y0) / 2 - .25;
    this.shell = N.shell.material; const top = this.top = cutOut(N.shell, [X0, X1, Y0, Y1, -3, 1]);
    /* the lid turns round its edge at the wall; the boards keep their own coordinates, so their pattern stays in place */
    const lid = this.lid = new THREE.Group(); lid.position.set(X1, CY, 0); top.scale.set(s, s, 1); top.position.set(CX - X1 - CX * s, -CY * s, 0);
    const W = mat('#4a2f22', .6, { kind: 'wood', scale: 9 }), S = mat('#4d4a52', .42, { metal: .6 }); lid.add(top, quiet(make(q => { q.box(.25 - L, -.25, -w, w, -1.3, -.08, W, .1); q.box(2.75 - L, 3.35 - L, -.55, .55, 0, .14, S, .05); })));
    this.ring = quiet(make(q => q.torus(-1.05, 0, .16, 1, .15, S, 'z', 22))); this.ring.position.set(3 - L, 0, .02); lid.add(this.ring); scene.add(lid);
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(L + 5, 2 * w + 5), new THREE.MeshBasicMaterial({ color: '#0a0407' })); dark.position.set(CX, CY, -2.6); scene.add(quiet(dark));
    /* the eyes look out from under the edge that faces the room */
    this.eyes = new THREE.Group(); const Y = new THREE.MeshBasicMaterial({ color: '#ffe066' }), K = new THREE.MeshBasicMaterial({ color: '#1a0a10' }); for (const x of [-1.5, 1.5]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.62, 16, 12), Y), p = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), K); e.position.x = x; p.position.set(x + .1, .42, .2); this.eyes.add(e, p); } this.eyes.position.set(X0 + .5, CY, .9); this.eyes.rotation.z = PI / 2; scene.add(quiet(this.eyes));
    hit({ box: [X0, X1, Y0, Y1, -1, .6], name: 'Люк', reach: 75, when: () => C.T() - this.t0 > LONG, e: ['смикнути за кільце', () => this.pull()] });
  }
  pull() {
    const { C } = this, { me } = C, say = (t, d) => C.say('hatch', t, () => V(CX, CY, 14), d); if (me.x > X0 - 4 && me.y < Y1 + 4) { say('Рип… Спершу зійди з кришки 😅'); return; }
    this.t0 = C.T(); TAPS.slice(1).forEach((w, i) => { C.noise2(.05, LOUD[i], 'bandpass', 1700 + i * 120, 4, w); C.tone(420 - i * 15, .05, 'square', LOUD[i] * .12, w); }); const t = SAY[this.n++ % SAY.length]; C.after(.45, () => say(t, 1.6));
  }
  tick() {
    const u = this.C.T() - this.t0, on = u < LONG; if (!on && this.idle) return; this.idle = !on;
    this.lid.rotation.y = on ? PEEK * Math.max(0, Math.min(1, u / .25, (LONG - u) / .25)) + (u < .7 ? Math.abs(Math.sin(u * 30)) * .012 : 0) : 0; this.eyes.visible = u > .25 && u < LONG - .12; this.eyes.position.z = -1 + 2 * Math.max(0, Math.min(1, (u - .25) / .2, (LONG - .12 - u) / .15)); this.eyes.scale.z = u > 1 && u < 1.12 ? .12 : 1;
    let up = 0; for (let i = 0; i < 4; i++) if (u >= TAPS[i] && u < TAPS[i + 1]) up = Math.sin((u - TAPS[i]) / (TAPS[i + 1] - TAPS[i]) * PI) * HIGH[i]; this.ring.rotation.y = up;
    this.top.material = on ? this.shell.userData.plain : this.shell;                                                             // lying still it is polished floor again, in motion it does not mirror the room
  }
}
