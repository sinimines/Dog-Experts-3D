/* The gym: six lockers with real doors and a thing in each, and the water cooler that pours into a paper cup. The old closed lockers are cut out of the baked mesh `block` (the base and the towel stay),
   the old bottle out of `bwater`. */
import * as THREE from 'three';
import { make, mat, fabric } from './mesh.js';
import { canvasTex } from './fx.js';
import { moving } from './render.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { inHand, flight, fly, side, V } from './hand.js';
const PI = Math.PI, Y0 = 715, L0 = -226, cl = v => Math.max(0, Math.min(1, v)), sm = u => u * u * (3 - 2 * u), pick = a => a[Math.floor(Math.random() * a.length)], OPEN = 1.74, HY = 12.1;
/* the triangles for which out() holds for all three corners leave the baked mesh; world y without the offset of the floor */
function cut(o, out) { if (!o) return 0; const g = o.geometry, P = g.attributes.position.array, I = g.index.array, keep = [], at = i => [P[i * 3], P[i * 3 + 1] - Y0, P[i * 3 + 2]]; for (let v = 0; v < I.length; v += 3) if (!out([at(I[v]), at(I[v + 1]), at(I[v + 2])])) keep.push(I[v], I[v + 1], I[v + 2]); const n = (I.length - keep.length) / 3; g.setIndex(new THREE.BufferAttribute(new Uint32Array(keep), 1)); return n; }
/* a box with sharp edges: 12 triangles instead of 300 */
function slab(q, x0, x1, y0, y1, z0, z1, m) { const P = [], N = [], I = [], c = [[x0, x1], [y0, y1], [z0, z1]]; for (let a = 0; a < 3; a++) for (const s of [0, 1]) { const u = (a + 1) % 3, v = (a + 2) % 3, o = P.length / 3; for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const p = [0, 0, 0], n = [0, 0, 0]; p[a] = c[a][s]; p[u] = c[u][i]; p[v] = c[v][j]; n[a] = s ? 1 : -1; P.push(...p); N.push(...n); } I.push(...(s ? [o, o + 1, o + 2, o, o + 2, o + 3] : [o, o + 2, o + 1, o, o + 3, o + 2])); } q.raw(P, N, I, m); }
/* ---------- the things: each built round its own middle, z = 0 where it stands ---------- */
const note = () => { const g = new THREE.Group(), t = canvasTex(384, 384, x => { x.fillStyle = '#fff3b0'; x.fillRect(0, 0, 384, 384); x.fillStyle = '#3a2c40'; x.textAlign = 'center'; x.font = '700 58px Rubik,sans-serif'; x.fillText('Ти сильна!', 192, 120); x.font = '600 36px Rubik,sans-serif'; x.fillText('Навіть коли', 192, 200); x.fillText('просто прийшла.', 192, 246); x.fillText('🐾 💗', 192, 326); }), m = new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }); m.userData.free = 1; const p = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), m); p.rotation.x = PI / 2; p.rotation.y = PI; p.position.z = 2.8; g.add(p); g.pm = m; return g; };
const THINGS = [
  { name: 'Кросівки', z: 3, size: 1.1, build: q => { const U = mat('#ff5fae', .55), S = mat('#f4f0f6', .5), D = mat('#2f2a45', .6); for (const s of [-1, 1]) { const r = q.sub(s * 2.2, 0, 0, { rz: s * .12 }); r.box(-1.6, 1.6, -3.2, 3.2, 0, .9, S, .5); r.se(0, .6, 1.7, 1.5, 2.6, 1.2, U, .8, .7); r.se(0, -1.6, 2.4, 1.45, 1.4, 1.4, U, .7, .7); r.se(0, -1.7, 3.6, .9, .9, .25, D); for (let i = 0; i < 3; i++) r.box(-.8, .8, .2 + i * .8, .5 + i * .8, 2.8 - i * .2, 3.05 - i * .2, S, .05); } } },
  { name: 'Рушник', z: 31, build: q => { const A = fabric('#ffc2de', 2.4), B = fabric('#f4f0f6', 2.4); for (let i = 0; i < 3; i++) q.box(-4.2 + i * .15, 4.2 - i * .15, -3.4, 3.4, i * 1.2, i * 1.2 + 1.15, i === 1 ? B : A, .55); } },
  { name: 'Батончик', z: 31, build: q => { const W = mat('#7a4fc0', .35), G = mat('#ffd166', .35); q.box(-3.6, 3.6, -1.3, 1.3, 0, 1.4, W, .6); q.box(-1.6, 1.6, -1.34, 1.34, .1, 1.44, G, .3); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) q.box(s * 3.55 - .3, s * 3.55 + .3, -1.2 + i * .65, -.75 + i * .65, .55, .85, W, .05); } },
  { name: 'Записка', z: 31, make: note },
  { name: 'Гумова качечка', z: 31, build: q => { const Y = mat('#ffd43a', .3), O = mat('#ff8a2a', .35), K = mat('#201a24', .3); q.se(0, 0, 1.9, 2.4, 3, 1.9, Y); q.ball(0, 1.6, 4.6, 1.8, Y, 20); q.se(0, -2.6, 2.9, 1, 1.2, .7, Y); q.se(0, 3.4, 4.2, .9, .8, .35, O); for (const s of [-1, 1]) { q.ball(s * .85, 3.05, 5.2, .3, K, 8); q.se(s * 2.2, -.2, 2, .5, 1.8, 1, Y); } } },
  { name: 'Чиясь шкарпетка', z: 3, build: q => { const A = mat('#4f8a8a', .9), B = mat('#ffd166', .9); q.tube([[-.5, 0, 7.6], [-.5, 0, 3], [.4, .2, 1.6], [3, .6, 1.3]], 1.25, A, { round: true }); for (const z of [6.6, 5.4]) q.torus(-.5, 0, z, 1.27, .28, B, 'z', 20); q.ball(3.2, .6, 1.3, 1.3, B); } }];
export class Lockers {
  constructor(G) { const { C } = G; Object.assign(this, { G, C, out: null }); this.removed = cut(G.z.N.block, T => T.every(([x, y, z]) => x > L0 - .2 && x < L0 + 78.2 && y > -.2 && y < 13.6 && z > 1.55 && z < 52.02) && !T.every(p => p[2] < 1.85)); this.build(); this.hits(); }
  get here() { return this.C.st.floor === -1; }
  build() {
    const BODY = mat('#4a3f5c', .5), IN = mat('#332a44', .8), STL = mat('#b7bac6', .28, { metal: .6 }), BLK = mat('#1b1a21', .5), DOOR = [mat('#a8386f', .45), mat('#5a4c70', .45)];
    const door = (q, i) => { slab(q, 0, 11.4, -.5, .5, 2.6, 51, DOOR[i % 2]); slab(q, 9.3, 10.1, .3, 1.3, 24, 30, STL); for (let j = 0; j < 3; j++) slab(q, 2.3, 8.3, .4, .65, 44 + j * 1.6, 44.6 + j * 1.6, BLK); };
    /* the cases and the closed doors are one mesh; which doors are in it is a set of six bits */
    this.hulls = {}; this.shape = shut => this.hulls[shut] || (this.hulls[shut] = make(q => { for (let i = 0; i < 6; i++) { const x = L0 + i * 13; slab(q, x, x + 12.8, 0, .7, 1.8, 52, IN); slab(q, x, x + .7, .5, 11.9, 1.8, 52, BODY); slab(q, x + 12.1, x + 12.8, .5, 11.9, 1.8, 52, BODY); slab(q, x + .5, x + 12.3, .5, 11.9, 51, 52, BODY); slab(q, x + .5, x + 12.3, .5, 11.4, 1.8, 3, IN); slab(q, x + .6, x + 12.2, .6, 11, 30, 31, BODY); slab(q, x + 2.8, x + 3.2, .7, 2.6, 46.6, 47, STL); if (shut >> i & 1) door(q.sub(x + .7, HY, 0), i); } }));
    this.hull = moving(new THREE.Mesh(this.shape(63).geometry, this.shape(63).material)); this.shut = 63; this.G.put(this.hull);
    this.L = THINGS.map((t, i) => {
      const x = L0 + i * 13, d = moving(make(q => door(q, i))); this.G.put(d, x + .7, HY, 0); d.name = 'дверцята'; d.visible = false;
      const o = t.make ? t.make() : new THREE.Group(); if (t.build) o.add(moving(make(t.build))); o.scale.setScalar(t.size || 1); const home = V(x + 6.4, Y0 + 6, t.z); o.position.copy(home); this.G.g.add(o); o.visible = false;
      const s = this.C.solidBox(x - 1.4, x + 1.4, Y0 + 12, Y0 + 24); s.off = true; s.dyn = 1; return { ...t, i, x, door: d, o, home, s, a: 0, want: 0, t: 0 };
    });
  }
  /* would the door hit the player or somebody on its way? */
  swept(k) { const { me, P } = this.C, hit = (x, y, r) => { const dx = x - (k.x + .7), dy = y - (Y0 + HY); return dy > -1 && dx > -r - 1 && Math.hypot(dx, dy) < 11.6 + r; }; if (hit(me.x, me.y, 5)) return true; for (const n in P) { const p = P[n], r = p.root.position; if (p.root.visible && p.root.parent && hit(r.x, r.y, 5)) return true; } return false; }
  toggle(k) {
    const { C } = this; if (this.swept(k)) return C.toast('Відійди трохи, дверцята зачеплять 😅'); const s = this.out; if (s && s.k === k) { this.back(); s.close = 1; return; } k.want = k.want ? 0 : 1; k.t = 0;
    if (k.want) { C.noise2(.05, .12, 'bandpass', 2400, 2); C.tone(230, .34, 'sawtooth', .016, .05, 390); C.tone(360, .2, 'sawtooth', .012, .3, 300); } else C.tone(330, .25, 'sawtooth', .012, 0, 210);
  }
  /* the thing flies back to its shelf */
  back() { const s = this.out; if (!s || s.back) return; const { k } = s; s.back = 1; inHand(this.C, k.o, false, this.G.g); s.m = flight(k.o, k.home, new THREE.Euler(), .45, k.size || 1, 1); }
  show(k) {
    const { C } = this; if (this.out || k.a < .9 * OPEN || !C.hand.free()) return; C.hand.set(this); inHand(C, k.o, true); this.out = { k, t: 0, m: flight(k.o, V(0, k.i === 3 ? -2.6 : -3, -15), new THREE.Euler(-PI / 2 + .35, 0, PI + .5), .45, k.i === 3 ? 1 : (k.size || 1) * .9) }; if (k.i === 3) this.out.m.q1.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(-1, 0, 0), V(0, 0, 1), V(0, 1, 0))); C.sfx.swoosh(); k.t = 0;
  }
  react(k) {
    const { C } = this, say = t => C.say('lck', t, () => V(k.x + 6.4, Y0 + 15, 46), 3), p = k.o.getWorldPosition(V()).add(V(0, 0, 2.5)), side = V(1, 0, 0).applyQuaternion(C.cam.getWorldQuaternion(new THREE.Quaternion()));
    /* little signs beside the thing and going up and away, never over it */
    const heart = a => { for (let i = 0; i < 6; i++) { const d = i % 2 ? 1 : -1, n = i >> 1; C.FX.add(a, p.clone().addScaledVector(side, d * (4.8 + n * .5)).add(V(0, 0, n * 1.7 - 1)), { size: .9, v: side.clone().multiplyScalar(d * 1.4).add(V(0, 0, 3.5)), life: 1.1 }); } };
    if (k.i === 0) { C.noise2(.07, .14, 'lowpass', 300, 1); C.noise2(.07, .14, 'lowpass', 340, 1, .16); say('Мої щасливі! Ще пахнуть новим 👟'); }
    else if (k.i === 1) { C.noise2(.35, .08, 'bandpass', 700, .7); say('М’який і пахне лимоном 🍋'); heart('✨'); }
    else if (k.i === 2) { C.sfx.crunch(); say('Відкусила краєчок. З какао! 🍫'); }
    else if (k.i === 3) { C.noise2(.15, .07, 'highpass', 3000, 1); say('Як приємно 💗'); heart('💗'); }
    else if (k.i === 4) { C.tone(880, .12, 'square', .03, 0, 1500); C.tone(1500, .18, 'square', .025, .12, 700); say('Кря! 🦆'); }
    else { C.tone(300, .4, 'sine', .05, 0, 150); say('Фу! І чия вона?! 🧦'); heart('💨'); }
  }
  /* back into its locker at once */
  drop() { const s = this.out; if (!s) return; this.out = null; const { k } = s; inHand(this.C, k.o, false, this.G.g); k.o.position.copy(k.home); k.o.rotation.set(0, 0, 0); k.o.scale.setScalar(k.size || 1); this.C.hand.clear(this); }
  hits() {
    const { C } = this;
    for (const k of this.L) { C.hit({ box: [k.x, k.x + 12.8, Y0, Y0 + 13.4, 2, 51], get name() { return k.want ? k.name : 'Шафка ' + (k.i + 1); }, e: () => [k.want ? this.out && this.out.k === k ? 'покласти й зачинити' : 'зачинити' : 'відчинити', () => this.toggle(k)], f: () => k.want && !this.out ? [k.i === 3 ? 'прочитати' : 'взяти й роздивитися', () => this.show(k)] : null });
      C.hit({ box: [k.x - 1.2, k.x + 1.6, Y0 + 13.4, Y0 + 24, 2.6, 51], name: 'Дверцята', when: () => !!k.want, e: ['зачинити', () => this.toggle(k)] }); }
  }
  tick(dt) {
    const { C } = this, here = this.here; const s = this.out;
    if (s) { if (!here || !C.playing()) this.drop(); else { s.t += dt; const { k } = s; if (s.m && fly(s.m, dt)) { s.m = null; if (!s.back) this.react(k); } if (!s.m && !s.back) { const u = s.t - .45; k.o.position.y = (k.i === 3 ? -2.6 : -3) + (k.i === 4 || k.i === 0 ? Math.abs(Math.sin(u * 9)) * Math.max(0, .9 - u) : k.i === 5 ? Math.sin(u * 16) * .25 : Math.sin(u * 3) * .12); if (s.t > (k.i === 3 ? 3.4 : 2.1)) this.back(); } else if (!s.m) { this.out = null; C.hand.clear(this); if (s.close) this.toggle(k); } } }
    for (const k of this.L) {
      if (!here && !k.a && !k.want) continue; if (k.want) { if ((k.t += dt) > 12 && !(this.out && this.out.k === k) && !this.swept(k)) { k.want = 0; C.tone(330, .25, 'sawtooth', .012, 0, 210); } }
      const to = k.want * OPEN, a0 = k.a; if (k.a !== to) { k.a += Math.max(-dt * 4.5, Math.min(dt * 3.4, to - k.a)); if (!k.want && this.swept(k)) k.a = a0; k.door.rotation.z = k.a; k.s.off = k.a < .5; if (!k.a && a0 && here) { C.noise2(.08, .2, 'lowpass', 420, 1); C.noise2(.05, .07, 'bandpass', 1800, 3); } }
      if (here && k.pm) k.pm.color.setScalar(.1 + .75 * C.st.power);
    }
    let shut = 0; for (const k of this.L) { const open = k.a > 0 || k.want > 0; k.door.visible = k.o.visible = open; if (!open) shut |= 1 << k.i; } if (this.out) this.out.k.o.visible = true; if (shut !== this.shut) { this.shut = shut; this.hull.geometry = this.shape(shut).geometry; }
  }
}
/* ---------- the water cooler ---------- */
const X = -138, BY = 6.4, LEDGE = 14.4, TAPY = 12.8, HAND = V(4.4, -3.2, -9.5), SIPS = 3, POUR = 2.2;
export class Cooler {
  constructor(G) {
    const { C } = G; Object.assign(this, { G, C, warm: false, cup: null, s: 'none', t: 0, sip: -1, level: 1, puff: 0 }); this.removed = cut(G.z.N.bwater, T => T.every(([x, y, z]) => Math.abs(x - X) < 5.2 && Math.abs(y - BY) < 5.3 && z > 25.99) && !T.every(p => p[2] < 26.01)); this.build(); this.hits();
  }
  get here() { return this.C.st.floor === -1; }
  build() {
    const basic = (c, o) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }); m.userData.free = 1; return m; };
    this.gm = basic('#bfe0ff', .16); this.wm = basic('#4fa8ff', .34);
    /* the bottle, its rings and the neck are one mesh; the water is another, built anew when its level changes */
    const lathe = (L, n) => new THREE.LatheGeometry(L.map(([r, z]) => new THREE.Vector2(r, z)), n).rotateX(PI / 2), ring = (r, z) => new THREE.TorusGeometry(r, .14, 6, 28).translate(0, 0, z); this.lathe = lathe;
    const glass = [lathe([[2.4, 26], [2.4, 27], [2, 27.1], [2.4, 28], [4.8, 30], [4.9, 39], [4, 41], [1, 41.6]], 24), ring(4.82, 30.2), ring(4.92, 34.5), ring(4.92, 39)], shell = new THREE.Mesh(mergeGeometries(glass), this.gm); glass.forEach(g => g.dispose()); this.G.put(shell, X, BY, 0); shell.name = 'бутель';
    this.water = this.G.put(new THREE.Mesh(undefined, this.wm), X, BY, 0); this.fillBottle();
    this.bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 8, 6), basic('#e8f6ff', .6), 7); this.bubbles.frustumCulled = false; this.bubbles.visible = false; this.G.put(this.bubbles, X, BY, 0);
    this.jet = this.G.put(new THREE.Mesh(new THREE.CylinderGeometry(.2, .16, 1, 7).rotateX(PI / 2), basic('#bfe4ff', .75)), X - 2, TAPY, 16); this.jet.visible = false;
    this.led = this.G.put(new THREE.Mesh(new THREE.SphereGeometry(.45, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff5f6a' })), X, 12.5, 20.2); this.led.material.userData.free = 1; this.led.visible = false;
  }
  fillBottle() { const h = Math.max(.3, 9 * this.level), old = this.water.geometry; this.water.geometry = this.lathe([[0, 27], [1.9, 27], [4.4, 30], [4.6, 30.01], [4.6, 30 + h], [0, 30 + h]], 24); old.dispose(); }
  make() { const o = new THREE.Group(), P = mat('#f6f1ea', .6); o.add(moving(make(q => { q.lathe(0, 0, [[1.02, 0], [1.45, 3.1], [1.32, 3.1], [.95, .22]], P, 24); q.torus(0, 0, 3.1, 1.39, .09, P, 'z', 28); q.torus(0, 0, 1.5, 1.23, .1, mat('#ff5fae', .5), 'z', 28); }))); const f = new THREE.Mesh(new THREE.CircleGeometry(1, 24), this.fm || (this.fm = Object.assign(new THREE.MeshBasicMaterial({ color: '#7cc4f4', transparent: true, opacity: .72, depthWrite: false }), { userData: { free: 1 } }))); f.visible = false; o.add(f); o.name = 'стаканчик'; return { o, f, lvl: 0, sips: 0, hot: false }; }
  fill(k, v) { k.lvl = v; k.f.visible = v > .02; k.f.position.z = .3 + 2.5 * v; k.f.scale.setScalar(.95 + .34 * v); }
  say(t, d) { this.C.say('wtr', t, () => V(X, Y0 + 14, 46), d); }
  pour() {
    const { C } = this; if (this.s === 'pour' || this.s === 'ready') return; if (this.warm && C.st.power < .5) return C.toast('Без струму вода не гріється. Є холодна 🔦');
    if (this.cup) { if (this.cup.lvl > 0) return; this.drop(); } const k = this.cup = this.make(); k.hot = this.warm; this.G.put(k.o, X + (k.hot ? 2 : -2), TAPY, LEDGE); this.s = 'pour'; this.t = 0; this.level = this.level <= .3 ? 1 : this.level - .06; this.fillBottle(); C.noise2(.05, .09, 'bandpass', 1800, 2); C.noise2(POUR - .5, .05, 'bandpass', 900, 1.6, .25, 2200); for (let i = 0; i < 4; i++) C.tone(150 + i * 25, .12, 'sine', .05, .4 + i * .38, 320 + i * 20);
  }
  take() { const { C } = this; if (this.s !== 'ready' || !C.hand.free()) return; const k = this.cup; this.s = 'held'; C.hand.set(this); inHand(C, k.o, true); this.m = flight(k.o, V(HAND.x * side(C.cam), HAND.y, HAND.z), new THREE.Euler(-PI / 2 + .3, 0, 0), .4, .72); C.noise2(.08, .07, 'highpass', 2600, 1); }
  /* gone: thrown away, or the hands are needed for something else */
  drop() { const k = this.cup; if (!k) return; this.cup = null; this.s = 'none'; this.sip = -1; this.m = null; k.o.removeFromParent(); k.o.traverse(q => q.isMesh && q.geometry.dispose()); this.C.hand.clear(this); }
  /* crumpled, flies down and away */
  bin() { if (this.s !== 'held' || this.sip >= 0 || this.m) return; const { C } = this; this.m = flight(this.cup.o, V(9, -13, -13), new THREE.Euler(2.5, .8, 1.5), .45, .3); this.s = 'bin'; C.noise2(.14, .1, 'highpass', 2200, .9); C.noise2(.07, .1, 'lowpass', 320, 1, .4); }
  sipIt() { if (this.s !== 'held' || this.sip >= 0 || this.m || this.cup.lvl <= 0) return; this.sip = 0; this.gulp = 0; }
  hits() {
    const { C } = this;
    C.hit({ box: [X - 6, X + 6, Y0, Y0 + 14.4, 0, 42], name: 'Вода', e: () => this.s === 'pour' ? ['ллється…', () => { }] : this.s === 'ready' ? ['взяти стаканчик', () => this.take()] : this.s === 'held' && this.cup.lvl > 0 ? ['вода вже в руці', () => C.toast('Спершу допий 💧')] : [this.s === 'held' ? 'налити ще' : 'налити води', () => this.pour()], f: () => this.s === 'pour' ? null : [this.warm ? 'холодна вода' : 'тепла вода', () => { this.warm = !this.warm; C.sfx.click(); this.say(this.warm ? 'Тепла ♨️' : 'Холодна 🧊'); }] });
    C.hand.hits(() => this.s === 'held' && !C.me.on && !this.m, '', () => this.cup.lvl > 0 ? ['ковток', () => this.sipIt()] : ['викинути стаканчик', () => this.bin()]);
  }
  tick(dt) {
    const { C } = this, here = this.here, k = this.cup, T = C.T(); if (!here && this.s !== 'held' && this.s !== 'bin') return;
    if (this.m && fly(this.m, dt)) { this.m = null; if (this.s === 'bin') this.drop(); }
    if (this.s === 'pour') { const t = this.t += dt, u = cl((t - .25) / (POUR - .5)); this.fill(k, u); const z0 = LEDGE + .3 + 2.5 * u, on = u > 0 && u < 1; this.jet.visible = on; this.jet.position.set(X + (k.hot ? 2 : -2), Y0 + TAPY, (17.8 + z0) / 2); this.jet.scale.z = Math.max(.1, 17.8 - z0);
      if (t > POUR) { this.s = 'ready'; k.sips = 0; this.jet.visible = false; C.tone(1100, .1, 'sine', .04); } }
    this.bubbles.visible = this.s === 'pour' && this.t > .3; if (this.bubbles.visible) { const q = this.q || (this.q = new THREE.Object3D()); for (let i = 0; i < 7; i++) { const u = (this.t * 1.1 + i * .29) % 1; q.position.set(Math.sin(i * 2.4) * 2.4 + Math.sin(T * 7 + i) * .3, Math.cos(i * 2.4) * 2.4, 30 + u * 8.5 * this.level); q.scale.setScalar(.6 + (i % 3) * .3); q.updateMatrix(); this.bubbles.setMatrixAt(i, q.matrix); } this.bubbles.instanceMatrix.needsUpdate = true; }
    if (this.s === 'held' && k && !this.m) { if (this.sip >= 0) { const t = this.sip += dt, u = t < .4 ? sm(t / .4) : t < .9 ? 1 : 1 - sm(cl((t - .9) / .4)); k.o.position.set(HAND.x * side(C.cam) * (1 - .93 * u), HAND.y + 1.1 * u, HAND.z + 2.4 * u); k.o.rotation.set(-PI / 2 + .3 + .65 * u, 0, 0); if (!this.gulp && t > .5) { this.gulp = 1; C.noise2(.22, .045, 'bandpass', 900, 3, 0, 1800); k.sips++; this.fill(k, Math.max(0, 1 - k.sips / SIPS)); } if (t > 1.3) { this.sip = -1; if (k.lvl <= 0) C.toast(k.hot ? 'Тепло розійшлося по тілу ♨️' : 'Освіжає! 💧'); } } else { k.o.position.set(HAND.x * side(C.cam) + Math.sin(T * 1.7) * .04, HAND.y + Math.sin(C.me.bob) * .1, HAND.z); k.o.rotation.set(-PI / 2 + .3, 0, 0); } }
    if (this.s === 'held' && k && !here && k.lvl <= 0 && this.sip < 0) { this.drop(); C.toast('Порожній стаканчик у кошику 🗑️'); return; }
    if (k && k.hot && k.lvl > 0 && this.sip < 0 && !this.m && (this.puff -= dt) < 0) { this.puff = .3; const held = this.s === 'held'; C.FX.add('puff', k.o.getWorldPosition(V()).add(V(0, 0, held ? 2.4 : 4)), { size: held ? .8 : 1.1, a: .12, v: V(0, 0, held ? 1.6 : 2.6), life: 1.3, grow: 1.6 }); }
    const p = C.st.power, l = .03 + .97 * p; this.gm.color.set('#bfe0ff').multiplyScalar(l * .7); this.wm.color.set('#4fa8ff').multiplyScalar(l * .7); if (this.fm) this.fm.color.set('#7cc4f4').multiplyScalar(l * .8); this.led.visible = this.warm && p > .5; this.led.material.color.set('#ff5f6a').multiplyScalar(1.2 * p);
  }
}
