/* The cookie jar beside the coffee cups. The old closed jar is cut out of the baked mesh `ucoffee` and a glass one with real cookies stands there: the lid moves aside, a cookie flies to the hand,
   three bites (it gets smaller, crumbs fall), the lid comes back. An empty jar is filled again, the cookies pour in. */
import * as THREE from 'three';
import { make, mat, LITMAT } from './mesh.js';
import { moving } from './render.js';
import { inHand, flight, fly, side, V } from './hand.js';
const PI = Math.PI, Y0 = 715, X = 329.6, Y = 6, TOP = 17.8, N = 6, HAND = V(2.6, -2.1, -9.5), sm = u => u * u * (3 - 2 * u), cl = v => Math.max(0, Math.min(1, v)), pick = a => a[Math.floor(Math.random() * a.length)];
/* a cookie is a flat disc; every bite takes half circles out of its edge. left = bites still to take. It is drawn into q, so that the resting ones can share a mesh. Also on the kitchen plate (snack.js) */
const R0 = 1.75, BITE = [[[1.95, .62, .78], [1.95, -.62, .78]], [[.75, 1.05, .8], [.5, 0, .85], [.75, -1.05, .8]]];
export function cookie(q, left) {
  const bites = BITE.slice(0, 3 - left).flat(), cx = left < 2 ? -.85 : 0, inside = (x, y) => Math.hypot(x, y) <= R0 && bites.every(([a, b, r]) => Math.hypot(x - a, y - b) >= r);
  const pts = Array.from({ length: 56 }, (_, i) => { const a = i / 56 * 2 * PI, c = Math.cos(a), n = Math.sin(a); let lo = 0, hi = 0; while (hi < 4 && inside(cx + c * (hi + .08), n * (hi + .08))) hi += .08; lo = hi; hi += .08; for (let k = 0; k < 6; k++) { const m = (lo + hi) / 2; if (inside(cx + c * m, n * m)) lo = m; else hi = m; } return new THREE.Vector2(cx + c * lo, n * lo); });
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: .34, bevelEnabled: true, bevelThickness: .09, bevelSize: .06, bevelOffset: -.06, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, -.17), P = g.attributes.position.array;
  q.raw(Array.from(P), Array.from(g.attributes.normal.array), Array.from({ length: P.length / 3 }, (_, i) => i), mat('#c98f4e', .8, { kind: 'noise', scale: 3, c2: '#b3762f', bump: .25 })); g.dispose();
  const C = mat('#4a2a1c', .5); for (const [x, y] of [[-.2, .25], [-1.05, -.35], [-.75, .9], [.65, .55], [.2, -.95], [1.1, -.25]]) if (inside(x, y)) q.se(x, y, .27, .23, .23, .12, C, 1, 1, 6, 4);
}
export class Jar {
  constructor(L) {
    const { C } = L; Object.assign(this, { L, C, n: N, t: 0, s: 'shut' }); this.cut(L.z.N.ucoffee); this.g = new THREE.Group(); L.put(this.g, X, Y, TOP);
    const G = this.glass = new THREE.MeshBasicMaterial({ color: '#cfe9e6', transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide }); G.userData.free = 1;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.4, 6.6, 28, 1, true).rotateX(PI / 2), G); wall.position.z = 3.45; this.g.add(wall);
    /* everything that does not move is one mesh: the rings of the glass, the resting cookies and the lid while it is on */
    this.still = moving(new THREE.Mesh(undefined, LITMAT)); this.g.add(this.still); this.stills = {};
    this.lid = moving(make(q => this.lidShape(q))); this.lid.visible = false; this.g.add(this.lid);
    const full = make(q => cookie(q, 3)).geometry; this.bites = [1, 2].map(k => make(q => cookie(q, k)).geometry);
    /* loose ones: seen only while they pour in, or on the way to the mouth */
    this.cookies = Array.from({ length: N }, () => { const o = moving(new THREE.Mesh(full, LITMAT)); o.visible = false; this.g.add(o); return o; }); this.full = full; this.pile(this.n, true); this.hits();
  }
  lidShape(q) { q.cyl(0, 0, 0, .8, 2.75, mat('#a8703f', .45, { kind: 'wood', scale: 8, c2: '#7a4a28' }), 2.6, 24); q.ball(0, 0, 1.25, .6, mat('#d9ae5f', .28, { metal: .5 }), 10); }
  /* n resting cookies, with or without the lid */
  pile(n, lid) {
    const k = n + (lid ? 'l' : ''); this.still.geometry = this.stills[k] || (this.stills[k] = make(q => { const R = mat('#dfeae8', .08); q.cyl(0, 0, 0, .3, 2.45, R, 2.5, 24); q.torus(0, 0, 6.75, 2.55, .17, R, 'z', 28); q.torus(0, 0, .3, 2.42, .13, R, 'z', 24); for (const a of [-2.2, -.6]) q.tube([[Math.cos(a) * 2.52, Math.sin(a) * 2.52, 1], [Math.cos(a) * 2.6, Math.sin(a) * 2.6, 6]], .07, mat('#ffffff', .1));
      for (let i = 0; i < n; i++) { const p = this.place(i), [rx, ry, rz] = this.turn(i); cookie(q.sub(p.x, p.y, p.z, { rx, ry, rz }), 3); } if (lid) this.lidShape(q.sub(0, 0, 6.75)); }).geometry); this.shown = n;
  }
  /* the old jar was a closed glass solid: every triangle wholly inside its box leaves the mesh, the worktop's big triangles reach further and stay */
  cut(o) { if (!o) return; const g = o.geometry, P = g.attributes.position.array, I = g.index.array, keep = [], inn = i => { const x = P[i * 3], y = P[i * 3 + 1] - Y0, z = P[i * 3 + 2]; return x > 326.8 && x < 332.4 && y > 3.2 && y < 8.8 && z > 17.7 && z < 26.4; }; for (let v = 0; v < I.length; v += 3) if (!(inn(I[v]) && inn(I[v + 1]) && inn(I[v + 2]))) keep.push(I[v], I[v + 1], I[v + 2]); this.removed = (I.length - keep.length) / 3; g.setIndex(new THREE.BufferAttribute(new Uint32Array(keep), 1)); }
  place(i) { const a = i * 2.4; return V(Math.cos(a) * .45, Math.sin(a) * .45, .75 + i * .92); }
  turn(i) { return [(i * 7 % 5 - 2) * .05, (i * 3 % 5 - 2) * .05, i * 1.3]; }
  /* a loose one back to its place, out of sight: the resting mesh shows it */
  rest(o, i) { o.position.copy(this.place(i)); o.rotation.set(...this.turn(i)); o.scale.setScalar(1); o.geometry = this.full; o.visible = false; }
  /* u = 0 on the jar, 1 lifted and leaning against its side */
  lidAt(u) { const k = sm(cl(u)); this.lid.visible = k > 0; this.pile(this.shown, k <= 0); this.lid.position.set(0, 4.3 * k, 6.75 + Math.sin(k * PI) * 3 - 4.3 * k); this.lid.rotation.set(-1.1 * k, 0, 0); }
  say(t, d) { this.C.say('cky', t, () => V(X, Y0 + Y, TOP + 14), d); }
  hits() {
    const { C } = this; C.hit({ box: [X - 2.8, X + 2.8, Y0 + Y - 2.8, Y0 + Y + 2.8, TOP, TOP + 8], name: 'Печиво', e: () => this.s !== 'shut' ? [this.s === 'fill' ? 'сиплеться…' : 'смачного 🍪', () => { }] : this.n ? ['взяти печиво', () => this.take()] : ['досипати печива', () => this.fill()] });
  }
  take() { const { C } = this; if (this.s !== 'shut' || !this.n || !C.hand.free()) return; this.s = 'open'; this.t = 0; C.hand.set(this); C.sfx.glass(); }
  fill() { if (this.s !== 'shut' || this.n) return; this.s = 'fill'; this.t = 0; this.n = N; this.cookies.forEach(o => { o.userData.in = 0; }); this.C.sfx.glass(); }
  /* the hands are needed for something else: the cookie is gone, the lid is back */
  drop() { const o = this.cur; if (o) { this.cur = null; inHand(this.C, o, false, this.g); this.rest(o, this.n); } this.cookies.forEach((o, i) => this.rest(o, i)); this.shown = this.n; this.C.hand.clear(this); this.s = 'shut'; this.lidAt(0); this.m = null; }
  tick(dt) {
    const { C } = this; if (C.st.floor === 1) this.glass.color.set('#cfe9e6').multiplyScalar(.03 + .97 * C.st.power); if (this.s === 'shut') return; const t0 = this.t, t = this.t += dt, was = s => t0 < s && t >= s, here = C.st.floor === 1;
    if (this.s === 'fill') { this.lidAt(t < 1.5 ? t / .3 : 1 - (t - 1.5) / .35); this.cookies.forEach((o, i) => { const a = .35 + i * .16, u = cl((t - a) / .3); if (t < a) return; if (!o.userData.in) { o.visible = true; o.rotation.set(...this.turn(i)); } o.position.copy(this.place(i)); o.position.z += (1 - u * u) * 11; if (u >= 1 && !o.userData.in) { o.userData.in = 1; o.visible = false; this.pile(i + 1, false); if (here) { C.tone(1300 + i * 110, .16, 'sine', .035); C.noise2(.05, .05, 'bandpass', 2600, 2); } } }); if (t > 1.9) { this.s = 'shut'; this.lidAt(0); this.say('Повна банка печива 🍪'); } return; }
    if (this.s === 'open') { this.lidAt(t / .3); if (was(.3)) { const o = this.cur = this.cookies[--this.n]; o.visible = true; this.pile(this.n, false); inHand(C, o, true); this.m = flight(o, V(HAND.x * side(C.cam), HAND.y, HAND.z), new THREE.Euler(-.5, .15, 0), .5, .85); C.sfx.swoosh(); this.s = 'eat'; this.t = 0; } return; }
    const o = this.cur; if (!o) { if (this.s === 'close') { this.lidAt(1 - t / .4); if (t >= .4) { this.s = 'shut'; this.lidAt(0); C.hand.clear(this); } } return; }
    if (this.m) { if (fly(this.m, dt)) { this.m = null; this.t = 0; } return; }
    /* three bites, about one a second */
    const k = Math.floor(t / .95), u = t / .95 - k, up = Math.sin(cl(u / .7) * PI); o.position.set(HAND.x * side(C.cam) * (1 - .8 * up), HAND.y - .4 * up, HAND.z + 1.6 * up); o.rotation.set(-.5 - .3 * up, .15, .4 * k);
    if (was(k * .95 + .35) && k < 3) { C.noise2(.07, .09, 'bandpass', 1900 + k * 200, 1.4); C.noise2(.05, .06, 'highpass', 3200, 1, .07); const left = 2 - k; if (left) o.geometry = this.bites[left - 1]; else o.visible = false; const p = o.getWorldPosition(V()); for (let i = 0; i < 6; i++) C.FX.add('puff', p.clone().add(V((Math.random() - .5) * 1.4, (Math.random() - .5) * 1.4, -.3)), { size: .28, a: .9, color: '#c98f4e', v: V((Math.random() - .5) * 3, (Math.random() - .5) * 3, -1), g: 22, life: .5 }); }
    if (t > 2.75) { C.tally('cookies'); this.cur = null; inHand(C, o, false, this.g); this.rest(o, this.n); C.toast(pick(['Хрум! Корисне для мозку 🍪', 'Ще тепле всередині 🥰', 'Шоколадні крихти — найкраще 🍫']) + (this.n ? '' : ' Банка порожня!')); this.s = 'close'; this.t = 0; }
  }
}
