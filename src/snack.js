/* What is eaten and drunk in the kitchen, seen in the first person: a cookie from the plate, a mandarin from the bowl, the sweets from the cupboards (sweets.js), and coffee made step by step on the machine.
   Rubbish (peel, paper, stick) stays in the hand until it is thrown into the bin (it.trash, it.toss()) or put into the pocket.
   What is held hangs with a hand in the camera. One hand, one thing: everything goes through C.hand (hand.js).
   Timings (seconds): a bite .1 dip, .4 up, .18 at the mouth, .47 down; a sip .55 up, .75 drinking, .6 down; peel 1.6; segments .9; unwrap 1.3 … 1.7; a lick 1.55; crumpling .55; a throw .88 with .62 in the air; grind 2.45; cup 1.25; brew 2.6; milk 2.75. */
import * as THREE from 'three';
import { make, mat, fabric, LITMAT } from './mesh.js';
import { moving } from './render.js';
import { inHand, flight, fly, side, V } from './hand.js';
import { cookie } from './jar.js';
import { model, scrap, SWEETS } from './sweets.js';
export { SWEETS };
const PI = Math.PI, GRAV = 230 /* as in cat.js */, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)], rnd = k => (Math.random() - .5) * k;
const kitchen = me => !me.up && me.x < -134 && me.x > -334 && me.y < -42 && me.y > -226;

/* ---------- the hand: a thumb, four fingers, a palm and a sleeve, round the thing at 0,0,0 (x right, y up, z to the eyes) ---------- */
const SKIN = () => mat('#eebb9a', .55, { emit: .04 }), KNIT = () => fabric('#b9606e', 2.4);
const arm = (q, x, y, z) => { q.limb([[x - .25, y + .3, z], [x + .5, y - .7, z + .1], [x + 1.5, y - 2.1, z + .35]], [.66, .6, .66], SKIN()); q.limb([[x + 1.35, y - 1.9, z + .3], [x + 3.4, y - 4.8, z + .9], [x + 7, y - 10, z + 1.6]], [.92, 1.05, 1.45], KNIT()); q.limb([[x + 1.25, y - 1.75, z + .28], [x + 1.6, y - 2.25, z + .38]], [1.02, 1.02], KNIT()); };
const GRIPS = {
  /* a flat cookie by its lower right edge: the thumb in front, the fingers behind */
  pinch: q => { const S = SKIN(); q.se(2.05, -1.75, -.45, .8, .72, .45, S); q.limb([[2.15, -1.7, -.1], [1.6, -1.35, .55], [.95, -.82, .5]], [.42, .34, .27], S); q.limb([[2.05, -1.3, -.6], [1.55, -.7, -.78], [.8, -.42, -.55]], [.36, .3, .24], S); q.limb([[2.25, -1.8, -.75], [1.6, -1.55, -.98], [.85, -1.2, -.7]], [.35, .29, .23], S); q.limb([[2.45, -2.2, -.75], [1.85, -2.2, -.98], [1.2, -1.95, -.72]], [.33, .27, .22], S); arm(q, 2.3, -2.15, -.45); },
  /* a round fruit from below: the palm under it, the fingers up behind */
  cradle: q => { const S = SKIN(); q.se(1.15, -1.85, -.55, 1.05, .62, .85, S); q.limb([[2.05, -1.75, .1], [1.95, -1.05, .9], [1.3, -.62, 1.2]], [.45, .36, .28], S); q.limb([[1.9, -1.6, -.85], [1.85, -.7, -1.35], [1.15, -.05, -1.55]], [.42, .34, .27], S); q.limb([[1.3, -1.95, -1], [.85, -1.3, -1.65], [.05, -.75, -1.72]], [.42, .33, .26], S); q.limb([[.7, -2.15, -.8], [0, -1.8, -1.35], [-.75, -1.3, -1.35]], [.38, .3, .24], S); arm(q, 1.75, -2.2, -.45); },
  /* a cup by its handle, which is on the right */
  handle: q => { const S = SKIN(); q.se(3.15, -.8, -.25, .72, .95, .5, S); q.limb([[3.15, -.25, .2], [2.55, .7, .38], [1.85, .84, .28]], [.4, .32, .26], S); q.limb([[3, -.45, -.65], [2.35, -.2, -.6], [1.75, -.05, -.08]], [.34, .27, .22], S); q.limb([[3.1, -1, -.55], [2.45, -1.02, -.35], [1.75, -.95, -.02]], [.34, .28, .23], S); q.limb([[3.15, -1.5, -.5], [2.6, -1.55, -.4], [2, -1.45, -.15]], [.32, .26, .21], S); arm(q, 3.2, -1.25, -.25); }
};
export class Grip {
  constructor(C) { this.C = C; this.rig = new THREE.Group(); this.rig.name = 'рука'; this.R = V(0, 0, 0); this.hands = {}; for (const k in GRIPS) { const o = this.hands[k] = make(GRIPS[k]); o.visible = false; o.layers.enable(6); this.rig.add(o); } }
  /* where the thing rests: low on the right, clear of the crosshair */
  rest() { const c = this.C.cam; return this.R.set(4.2 * (c.aspect < 1.6 ? side(c) : Math.max(1, c.aspect / 1.78)), -3.45, -9.5); }   // on a wide low screen further out, clear of the hint
  open(kind) { const { C, rig } = this; C.cam.add(rig); rig.position.copy(this.rest()); rig.rotation.set(0, 0, 0); for (const k in this.hands) this.hands[k].visible = k === kind; this.hand = this.hands[kind]; this.slide(0); }
  /* the hand comes from below: u = 0 out of sight … 1 in place */
  slide(u) { const k = 1 - sm(u); this.hand.position.set(2.5 * k, -7 * k, 1.5 * k); }
  hold(o) { this.rig.add(o); }
  /* the small life of a hand that only holds: breathing and steps */
  idle() { const { C, rig } = this, T = C.T(), p = this.rest(); rig.position.set(p.x + Math.sin(T * 1.7) * .04, p.y + Math.sin(C.me.bob) * .12 + Math.sin(T * 2.1) * .035, p.z); rig.rotation.set(0, 0, 0); }
  /* from rest towards a point near the mouth, k = 0 … 1; the wrist turns on the way */
  to(x, y, z, k, rx = 0, rz = 0) { const p = this.rest(); this.rig.position.set(mix(p.x, x * side(this.C.cam), k), mix(p.y, y, k), mix(p.z, z, k)); this.rig.rotation.set(rx * k, 0, rz * k); }
  close() { this.C.cam.remove(this.rig); }
}

/* ---------- the cookie and the mandarin ---------- */
const CROT = new THREE.Euler(-.35, .12, 2.25), MROT = new THREE.Euler(-.95, .1, 0), MR = 1.4, SQ = .87;
/* how each sweet lies in the fingers: where its middle is, how it is turned, and the grip */
const HOLD = { choco: { p: [.2, -.25, .16], r: [-.12, .38, -.72] }, bar: { p: [.15, -.2, .12], r: [-.2, .48, -.72] }, candy: { p: [.25, -.35, -.3], r: [.5, 0, -.6] }, lolly: { p: [.5, .42, -.24], r: [-.1, 0, -1.22] } };
const OPEN = { choco: 1.7, bar: 1.5, candy: 1.6, lolly: 1.3 }, LICK = 1.55, FLOWER = .57, FOLD = .46;
const GAP = .07, CRUMB = '#c98f4e', BITE = 1.15, PEEL = 1.6, EAT = .95, ORDER = [[1, 2], [3, 4], [0, 7], [5, 6]];
/* the peel of one petal: a sixth of the skin, as a strip with a light inside. It is bent in place while it opens */
const NU = 18, NV = 6, TH = .17;
function petalGeo() {
  const n = (NU + 1) * (NV + 1), total = n * 2 + (NU + 1) * 4, P = new Float32Array(total * 3), M = new Float32Array(total), I = [], out = mat('#f08a24', .55, { kind: 'noise', scale: 4, c2: '#e07a18', bump: .2 }), inn = mat('#ffc56e', .8, { emit: .03 });
  M.fill(inn); M.fill(out, 0, n);
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + 1, c = a + NV + 1, d = c + 1; I.push(a, b, c, b, d, c, n + a, n + c, n + b, n + b, n + c, n + d); }
  for (let s = 0; s < 2; s++) for (let i = 0; i < NU; i++) { const a = n * 2 + s * (NU + 1) * 2 + i * 2; s ? I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('mi', new THREE.BufferAttribute(M, 1)); g.setIndex(I); return g;
}
/* open = 0 closed … 1 a flower: the tear goes from the top down, what is torn off bends outwards */
function bend(g, open) {
  const P = g.attributes.position.array, n = (NU + 1) * (NV + 1), front = mix(1, .2, sm(open * 1.15)), k = .62 / MR * sm(open), ds = PI * MR / NU, put = (i, x, y, z) => { P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; };
  let r = 0, z = -MR, sPrev = 0;
  for (let i = 0; i <= NU; i++) {
    const u = i / NU, s = u * PI * MR, lat = -PI / 2 + u * PI, sf = front * PI * MR; let phi;
    if (u <= front) { r = MR * Math.cos(lat); z = MR * Math.sin(lat); phi = lat + PI / 2; }
    else { if (sPrev <= sf) { const l = -PI / 2 + front * PI; r = MR * Math.cos(l); z = MR * Math.sin(l); sPrev = sf; } const step = Math.min(ds, s - sPrev); phi = front * PI - k * (s - sf - step / 2); r += Math.cos(phi) * step; z += Math.sin(phi) * step; phi = front * PI - k * (s - sf); }
    sPrev = s; const w = MR * Math.cos(lat), nr = -Math.sin(phi), nz = Math.cos(phi);
    for (let j = 0; j <= NV; j++) { const dl = (j / NV - .5) * PI / 3, x = r + w * (Math.cos(dl) - 1) * (u <= front ? 1 : .5), y = w * Math.sin(dl), a = i * (NV + 1) + j; put(a, x, y, z); put(n + a, x + nr * TH, y * .93, z + nz * TH);
      if (j === 0 || j === NV) { const e = n * 2 + (j ? NU + 1 : 0) * 2 + i * 2; put(e, x, y, z); put(e + 1, x + nr * TH, y * .93, z + nz * TH); } }
  }
  g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
}
/* a segment: a plump wedge with its flat sides to the middle and a white thread on its back. Between neighbours there is a groove, at the poles a hollow */
function segment(q) {
  const R = 1.24, H = PI / 8 - .05, sec = []; for (let i = 0; i <= 8; i++) { const a = (i / 8 - .5) * 2 * H, e = (i / 4 - 1) ** 2; sec.push([a, 1 - .07 * e - .13 * e ** 3, 0]); }
  const ring = lat => { const c = Math.cos(lat), at = (a, r) => [Math.cos(a) * r * R * c, Math.sin(a) * r * R * c, R * Math.sin(lat)]; return { skin: sec.map(([a, r]) => at(a, r)), a: [at(H, .8), at(H * .7, .2)], b: [at(-H * .7, .2), at(-H, .8)], inner: [at(H * .7, .2), at(-H * .7, .2)] }; };
  const strip = (rows, m) => { const P = rows.flat(2), w = rows[0].length, I = []; for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; I.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); q.raw(P, Array.from(g.attributes.normal.array), I, m); g.dispose(); };
  const L = Array.from({ length: 13 }, (_, j) => ring((j / 12 - .5) * PI * .84)), juice = mat('#ff9212', .25, { kind: 'noise', scale: 9, c2: '#ffae32', emit: .14 }), side_ = mat('#e9700c', .35, { kind: 'noise', scale: 9, c2: '#ff9a20', emit: .1 }), pith = mat('#fff0cf', .7, { emit: .12 });
  strip(L.map(r => r.skin), juice); strip(L.map(r => r.a), side_); strip(L.map(r => r.b), side_); strip(L.map(r => r.inner), pith);
  q.tube(Array.from({ length: 7 }, (_, i) => { const lat = (i / 6 - .5) * 2.3, a = .03 * Math.sin(i * 2.1), r = R * 1.008 * Math.cos(lat); return [Math.cos(a) * r, Math.sin(a) * r, R * Math.sin(lat)]; }), [.012, .026, .036, .04, .036, .026, .012], pith, { seg: 12, ring: 4 });
  q.tube([[R * .93, .14, .55], [R * .97, .06, .15], [R * .92, -.13, -.3]], [.006, .018, .006], pith, { seg: 6, ring: 3 });
}
export class Treats {
  constructor(K) {
    const { C } = K; Object.assign(this, { K, C, G: K.grip, s: 'none', t: 0, what: null });
    /* the loose cookie: three shapes, the same as in the jar by the library coffee */
    this.shapes = [1, 2, 3].map(k => make(q => cookie(q.sub(0, 0, 0, { sc: .95 }), k)).geometry); this.cky = moving(new THREE.Mesh(this.shapes[2], LITMAT)); this.cky.visible = false; K.put(this.cky);
    /* the mandarin of the hand */
    const f = this.fruit = new THREE.Group(); this.peel = new THREE.Group(); this.segs = new THREE.Group(); this.peel.scale.z = this.segs.scale.z = SQ; f.add(this.peel, this.segs); f.visible = false; K.put(f);
    this.petals = Array.from({ length: 6 }, (_, i) => { const g = petalGeo(); bend(g, 0); const o = new THREE.Mesh(g, LITMAT); o.rotation.z = i * PI / 3 + .3; this.peel.add(o); return o; });
    this.stem = make(q => q.cyl(0, 0, MR - .06, MR + .24, .15, mat('#4a7a3a', .6), .1, 6)); this.peel.add(this.stem);
    const wedge = make(segment).geometry; this.wedges = Array.from({ length: 8 }, (_, i) => { const o = new THREE.Mesh(wedge, LITMAT); o.rotation.z = i * PI / 4 + PI / 8; this.segs.add(o); return o; });
    this.core = make(q => q.cyl(0, 0, -.72, .72, .24, mat('#fff0cf', .7, { emit: .1 }), .2, 10)); this.segs.add(this.core); moving(f);
    const self = this; this.it = { out: true, drop: () => this.drop(), get trash() { return self.s === 'trash' ? self.kind : undefined; }, toss: () => this.toss() }; this.fly = []; this.d = V(0, 0, 0); this.w = V(0, 0, 0); this.q = new THREE.Quaternion(); this.hits();
    /* the sweets from the cupboards, what flies to the bin, and what waits in the pocket */
    this.models = {}; this.air = []; this.pocket = []; this.queue = [];
  }
  get full() { return this.what === 'cookie' ? this.left === 3 : this.what === 'sweet' ? this.s === 'wrapped' || this.s === 'take' : this.s === 'whole' || this.s === 'take'; }
  /* E and F while this thing is held, wherever the hint is shown */
  e() {
    if (this.s === 'trash') return ['викинути в смітник', () => this.discard()]; if (this.s === 'throw') return ['викидаєш…', () => { }];
    if (this.what === 'sweet') { const m = this.m2; if (this.s === 'wrapped') return ['розгорнути', () => this.unwrap()]; if (this.s === 'ready') return [m.lick ? 'лизнути' : 'відкусити', () => this.bite()]; return [this.s === 'unwrap' ? 'розгортаєш…' : this.s === 'take' || this.s === 'back' ? 'смаколик' : 'смакуєш…', () => { }]; }
    const c = this.what === 'cookie'; if (this.s === 'held') return ['відкусити', () => this.bite()]; if (this.s === 'whole') return ['почистити', () => this.startPeel()]; if (this.s === 'open') return ['з’їсти часточку', () => this.eat()];
    return [this.s === 'bite' || this.s === 'eat' ? 'смакуєш…' : this.s === 'peel' ? 'чиститься…' : c ? 'печиво' : 'мандаринка', () => { }]; }
  f() { if (this.s === 'trash') return ['сховати в кишеню', () => this.stash()]; return this.what === 'cookie' && this.s === 'held' && this.left === 3 || this.what === 'mand' && this.s === 'whole' || this.s === 'wrapped' ? ['покласти назад', () => this.putBack()] : null; }
  hits() {
    const { K, C } = this, { sfx } = C, hit = o => C.hit({ ...o, kit: 1 });
    hit({ box: [-277, -268, -58, -48, 15.4, 19.4], name: 'Печиво', e: () => this.what === 'cookie' ? this.e() : K.cookies ? ['взяти печиво', () => this.s !== 'none' ? C.hand.free() : this.takeCookie()] : ['порожньо. Спекти в духовці', () => sfx.click()], f: () => this.what === 'cookie' ? this.f() : null });
    hit({ box: [-218, -209, -58, -48, 15.4, 22.4], name: 'Мандаринки', e: () => this.what === 'mand' ? this.e() : K.mands ? ['взяти мандаринку', () => this.s !== 'none' ? C.hand.free() : this.takeMand()] : ['досипати', () => this.fill()], f: () => this.what === 'mand' ? this.f() : null });
  }
  /* and wherever the player aims at nothing. The hands (hand.js) are made after the kitchen, so this waits for the first frame */
  low() { const { C } = this; this.lows = 1; C.hand.hits(() => !!this.what && !C.me.on, '', () => this.e(), () => this.f()); }
  fill() { const { K, C } = this; if (K.mands || K.filling) return; K.mands = 7; K.filling = 1; C.sfx.pop();
    K.mand.forEach((o, i) => { const z = o.userData.z, d = Math.sqrt(2 * 9 / GRAV), at = i * .09; o.scale.setScalar(1); K.run(at + d + .14, u => { const t = u * (at + d + .14) - at; o.visible = t > 0; o.position.z = z + (t < d ? 9 - .5 * GRAV * Math.max(0, t) ** 2 : Math.sin(cl((t - d) / .14) * PI) * .35); }, () => { o.position.z = z; C.tone(170 + i * 12, .06, 'sine', .05); if (i === 6) K.filling = 0; }); }); }
  /* take the thing from where it lies */
  start(what, o, from, rot, grip, s) {
    const { C, G } = this; this.what = what; this.obj = o; this.s = 'take'; this.t = 0; C.hand.set(this.it); o.position.copy(from.position); o.quaternion.copy(from.quaternion); o.scale.setScalar(1); o.visible = true; from.visible = false; inHand(C, o, true); G.open(grip); this.m = flight(o, G.rest().clone(), rot, .5, s, 1.2); C.sfx.swoosh();
  }
  takeCookie() { const { K, C } = this; if (this.s !== 'none' || !K.cookies || !C.hand.free()) return; this.left = 3; this.cky.geometry = this.shapes[2]; this.start('cookie', this.cky, this.from = K.cook[--K.cookies], CROT, 'pinch', 1); }
  takeMand() { const { K, C } = this; if (this.s !== 'none' || !K.mands || K.filling || !C.hand.free()) return; this.closed(); this.start('mand', this.fruit, this.from = K.mand[--K.mands], MROT, 'cradle', 1.12); }
  /* the mandarin of the hand whole again */
  closed() { this.petals.forEach(o => bend(o.geometry, 0)); this.fruit.visible = true; this.peel.position.set(0, 0, 0); this.peel.visible = true; this.stem.visible = true; this.wedges.forEach(o => this.home(o)); this.core.visible = true; this.n = 0; }
  home(o) { const i = this.wedges.indexOf(o); if (o.parent !== this.segs) { o.parent && o.parent.remove(o); this.segs.add(o); o.traverse(q => q.layers.disable(6)); if (this.what === 'mand') o.traverse(q => q.layers.enable(6)); } const a = i * PI / 4 + PI / 8; o.position.set(Math.cos(a) * GAP, Math.sin(a) * GAP, 0); o.rotation.set(0, 0, a); o.scale.setScalar(1); o.visible = true; }
  putBack() {
    const { K, C } = this; if (!this.f()) return; if (this.what === 'sweet') return this.sweetBack(); const c = this.what === 'cookie', L = c ? K.cook : K.mand, n = c ? K.cookies : K.mands;
    if (n >= L.length) return this.end(); this.to = L[n]; if (c) K.cookies++; else K.mands++; if (!kitchen(C.me) || Math.hypot(C.me.x - this.to.position.x, C.me.y - this.to.position.y) > 45) return this.end(true);
    inHand(C, this.obj, false, K.g); this.m = flight(this.obj, this.to.position, this.to.rotation, .55, 1, 4); this.s = 'back'; this.t = 0; C.sfx.swoosh();
  }
  /* everything out of the hand; back = it goes to where it came from */
  end(back) {
    const { C, K, G, obj: o } = this; if (!o) return; if (back && this.to) this.to.visible = true; this.fly.length = 0; inHand(C, o, false, K.g); o.visible = false; if (this.what === 'mand') this.wedges.forEach(w => this.home(w)); o.traverse(q => q.layers.disable(6)); G.close(); this.s = 'none'; this.what = this.obj = this.m = this.to = this.kind = this.look = null; C.hand.clear(this.it);
  }
  /* interrupted: an untouched one goes back, a started one is gone */
  drop() {
    if (this.s === 'none') return; const { K } = this, c = this.what === 'cookie';
    /* rubbish goes into the pocket; a treat that was begun is over, its paper is pocketed too */
    if (this.s === 'throw') { if (!this.gone) this.pocket.push({ kind: this.kind, look: this.look }); return this.what === 'sweet' ? this.endSweet() : this.end(); }
    if (this.s === 'trash' || this.what === 'mand' && !this.full && this.s !== 'back') { this.pocket.push({ kind: this.kind || 'peel', look: this.look || 'peel' }); return this.what === 'sweet' ? this.endSweet() : this.end(); }
    if (this.what === 'sweet') { if (this.s === 'back' || this.full) return this.endSweet(true); this.pocket.push({ kind: this.m2.trash, look: this.m2.look }); return this.endSweet(); }
    if (this.s === 'back') return this.end(true);
    if (this.full) { const L = c ? K.cook : K.mand, n = c ? K.cookies : K.mands; if (n < L.length) { L[n].visible = true; if (c) K.cookies++; else K.mands++; } }
    this.end();
  }
  bite() { if (this.s !== 'held' && this.s !== 'ready') return; this.s = 'bite'; this.t = 0; }
  startPeel() { if (this.s !== 'whole') return; this.s = 'peel'; this.t = 0; }
  eat() {
    if (this.s !== 'open' || this.n >= 4) return; const { C } = this; this.s = 'eat'; this.t = 0;
    this.fly = ORDER[this.n].map((i, k) => ({ o: this.wedges[i], a: i * PI / 4 + PI / 8, k, m: null })); C.noise2(.08, .05, 'bandpass', 1300, 3); if (++this.n === 4) this.core.visible = false;
  }
  spray(at, color, n, size, v) { const { C } = this; for (let i = 0; i < n; i++) C.FX.add('puff', at, { size: size * (.7 + Math.random() * .6), a: .85, color, v: V(rnd(v), rnd(v), Math.random() * v * .6), g: 30, life: .45 }); }
  juice(v = 1) { const { C } = this; C.noise2(.16, .08 * v, 'lowpass', 1400, 5, 0, 350); C.noise2(.06, .05 * v, 'bandpass', 2600, 2, .05); C.tone(260, .09, 'sine', .035 * v, .02, 520); }
  crunch(v = 1, k = 0) { const { C } = this; C.noise2(.07, .11 * v, 'bandpass', 1800 + k * 180, 1.4); C.noise2(.04, .08 * v, 'highpass', 3200, 1, .06); C.noise2(.05, .06 * v, 'bandpass', 900, 2, .03); }
  /* ---------- the sweets from the cupboards ---------- */
  takeSweet(id, obj) {
    const { K, C, G } = this; if (this.s !== 'none') { C.hand.free(); return false; } if (!C.hand.free()) return false;
    let e = this.models[id]; if (!e) { const m = model(id), w = new THREE.Group(), h = HOLD[id]; m.o.position.set(0, 0, 0); const mid = new THREE.Group(); mid.position.set(...h.p); mid.rotation.set(...h.r); m.o.position.z = -.25; mid.add(m.o); w.add(mid); w.name = 'смаколик'; moving(w); const ball = scrap(m.stick ? 'cello' : m.look); ball.visible = false; mid.add(ball); e = this.models[id] = { m, w, ball }; }
    const { m, w, ball } = e; m.reset(); ball.visible = false; m.o.visible = true; m.o.scale.setScalar(1); m.o.position.set(0, 0, -.25); K.g.add(w); w.scale.setScalar(1); w.position.set(0, 0, 0); w.quaternion.identity(); w.updateMatrixWorld(true);
    /* it starts exactly where the one in the cupboard lies */
    obj.updateWorldMatrix(true, false); const M = obj.matrixWorld.clone().multiply(m.o.matrixWorld.clone().invert()); M.decompose(w.position, w.quaternion, w.scale); obj.visible = false;
    this.what = 'sweet'; this.m2 = m; this.e2 = e; this.obj = w; this.src = obj; this.home0 = { p: w.position.clone(), r: new THREE.Euler().setFromQuaternion(w.quaternion) }; this.kind = m.trash; this.look = m.look; this.n = 0; this.s = 'take'; this.t = 0; C.hand.set(this.it); inHand(C, w, true); G.open('pinch'); this.m = flight(w, G.rest().clone(), null, .55, 1, 1.5); C.sfx.swoosh(); return true;
  }
  sweetBack() {
    const { K, C } = this, o = this.obj; if (!kitchen(C.me) || Math.hypot(C.me.x - this.home0.p.x, C.me.y - this.home0.p.y) > 60) return this.endSweet(true);
    inHand(C, o, false, K.g); this.m = flight(o, this.home0.p, this.home0.r, .55, 1, 3); this.s = 'back'; this.t = 0; C.sfx.swoosh();
  }
  /* the hand empty again; back = the thing is in its cupboard */
  endSweet(back) {
    const { C, K, G } = this, o = this.obj, src = this.src; inHand(C, o, false, K.g); o.removeFromParent(); G.close(); C.hand.clear(this.it); this.s = 'none'; this.what = this.obj = this.m = this.src = this.m2 = null; this.kind = this.look = null;
    if (back && src) { src.visible = true; if (K.cupboards.sweetBack) K.cupboards.sweetBack(src); }
  }
  unwrap() { if (this.s !== 'wrapped') return; this.s = 'unwrap'; this.t = 0; }
  rustle(v = 1) { const { C } = this; C.noise2(.1, .07 * v, 'highpass', 3200 + Math.random() * 1800, .9); C.noise2(.06, .05 * v, 'bandpass', 1500 + Math.random() * 900, 2, .05); }
  tickSweet(t, was, dt) {
    const { C, G, m2: m } = this, { w, ball } = this.e2;
    if (this.s === 'wrapped' || this.s === 'ready' || this.s === 'trash') return G.idle();
    if (this.s === 'unwrap') {
      const d = OPEN[m.id], u = cl((t - .2) / (d - .4)), k = sm(t / .3) * (1 - sm((t - d + .25) / .25)); G.to(1.9, -2.3, -8.2, k, .18, .1); m.open(u); G.rig.position.y += Math.sin(t * 23) * .05 * k * (u < 1 ? 1 : 0);
      for (const at of [.22, .4, .55, .72, .9, 1.1]) if (was(at) && at < d - .2) this.rustle(at === .22 && m.id === 'bar' ? 2 : 1);
      if (m.id === 'lolly' && was(.9)) this.pocket.push({ kind: 'wrap', look: 'cello' });
      if (t >= d) { m.open(1); this.s = 'ready'; this.t = 0; } return;
    }
    if (this.s === 'crumple') {
      /* the empty paper is squeezed into a ball in the fingers */
      G.idle(); const u = sm(t / .55), c = this.e2.ball; c.visible = true; c.position.set(.55, 0, 0); c.scale.setScalar(.35 + .65 * u); c.rotation.set(u * 2.3, u * 1.7, 0); m.o.scale.set(mix(1, .2, u), mix(1, .35, u), mix(1, .5, u)); m.o.position.set(.5 * u, 0, -.25); G.hand.position.set(Math.sin(t * 26) * .06 * (1 - u), Math.sin(t * 31) * .06 * (1 - u), 0);
      for (const at of [.03, .17, .31]) if (was(at)) this.rustle(1.3); if (t >= .55) { m.o.visible = false; this.s = 'trash'; this.t = 0; } return;
    }
    /* up to the mouth: a bite, or a long lick */
    const h = HOLD[m.id], p = this.w.copy(m.at(this.n)); p.z -= .25; p.applyEuler(w.children[0].rotation).add(w.children[0].position);
    const lick = m.lick, T = lick ? LICK : BITE, up = lick ? .45 : .4, stay = lick ? 1.05 : .68;
    const k = !lick && t < .1 ? -.07 * Math.sin(t / .1 * PI) : t < up + .1 ? sm((t - .1) / up) : t < stay ? 1 : 1 - sm((t - stay) / (T - stay));
    G.to(-p.x, -1.55 - p.y + (lick && t > .5 && t < 1.05 ? .28 * Math.sin((t - .5) * 2 * PI / .55) : 0), -6.4 - p.z, k, .12, .1);
    if (was(lick ? .66 : .52)) { this.n++; m.bite(this.n); if (lick && this.n < m.n) { C.noise2(.22, .07, 'lowpass', 900, 5, 0, 1800); C.tone(330, .08, 'sine', .04, .06, 520); } else { this.crunch(1, this.n % 3); w.getWorldPosition(this.w); for (let i = 0; i < 7; i++) C.FX.add('puff', this.w.clone().add(V(rnd(1.2), rnd(1.2), rnd(.8))), { size: .2 + Math.random() * .14, a: .95, color: m.crumb, v: V(rnd(4), rnd(4), Math.random() * 2), g: 45, life: .5 }); } }
    if (!lick && was(.84)) this.crunch(.45, 1); if (!lick && was(1.04)) this.crunch(.3, 0);
    if (t < T) return; this.t = 0; if (this.n < m.n) { this.s = 'ready'; return; }
    C.toast(pick({ choco: ['Шоколад тане в роті 🍫', 'Квадратик за квадратиком… і все!'], bar: ['Карамель і горішки! 🥜', 'Енергії тепер на три тікети ⚡'], candy: ['Цукерка щастя 🍬'], lolly: ['Малиновий язик гарантовано 🍭'] }[m.id]));
    if (m.stick) { this.s = 'trash'; return; } this.s = 'crumple';
  }
  /* ---------- the bin ---------- */
  get bin() { return this.K.cupboards && this.K.cupboards.bin || null; }
  discard() {
    const { C, bin } = this; if (this.s !== 'trash') return; if (!bin) return this.stash();
    if (!kitchen(C.me) || Math.hypot(C.me.x - bin.at.x, C.me.y - bin.at.y) > 70) return C.toast('Смітник на кухні, біля плити 🗑️'); this.toss();
  }
  toss() {
    const { C, bin } = this; if (this.s !== 'trash') return false; if (!bin) { this.stash(); return false; } if (bin.full) { C.toast('Смітник повний, винеси пакет 🗑️'); return false; }
    if (!bin.open()) return false; this.s = 'throw'; this.t = 0; this.gone = 0; return true;
  }
  stash() { if (this.s !== 'trash') return; this.s = 'throw'; this.t = 0; this.gone = 0; this.pockets = 1; this.C.sfx.swoosh(); }
  /* a piece of rubbish on its way: from where it is to the bin, under gravity */
  launch(o, kind, look) { const b = this.bin, to = b.at, T = .62, p0 = o.position.clone(); this.K.put(o); this.air.push({ o, kind, look, t: 0, T, p0, v: to.clone().sub(p0).divideScalar(T).add(V(0, 0, .5 * GRAV * T)) }); this.C.sfx.swoosh(); }
  /* everything in the pocket after it, one after another; also for the bin itself when the hands are empty */
  dumpPocket() { if (!this.bin || !this.pocket.length || this.queue.length) return false; if (!this.bin.open()) return false; this.queue = this.pocket.splice(0); this.wait = .35; return true; }
  flying(dt) {
    const { C, bin } = this;
    if (this.queue.length && (this.wait -= dt) <= 0) { const it = this.queue.shift(); this.wait = .3; if (!bin || bin.count + this.air.length >= bin.max || !kitchen(C.me)) { this.pocket.push(it, ...this.queue.splice(0)); } else { const o = this.scrapOf(it.look), y = C.me.yaw; o.position.set(C.cam.position.x + Math.cos(y) * 5 - Math.sin(y) * 4, C.cam.position.y + Math.sin(y) * 5 + Math.cos(y) * 4, C.cam.position.z - 16); this.launch(o, it.kind, it.look); } }
    for (let i = this.air.length - 1; i >= 0; i--) { const f = this.air[i]; const t = Math.min(f.t += dt, f.T); f.o.position.copy(f.p0).addScaledVector(f.v, t); f.o.position.z -= .5 * GRAV * t * t; f.o.rotation.x += dt * 9; f.o.rotation.y += dt * 5; if (f.t >= f.T) { this.air.splice(i, 1); f.o.removeFromParent(); if (!this.bin || !this.bin.add(f.kind)) this.pocket.push({ kind: f.kind, look: f.look }); C.noise2(.07, .09, 'lowpass', 700, 2); } }
  }
  /* the loose thing that is thrown; the peel is the flower itself, half folded */
  scrapOf(look) {
    if (look !== 'peel') return moving(scrap(look));
    if (!this.flower) { this.flower = new THREE.Group(); const f = new THREE.Group(); f.scale.set(1, 1, SQ); for (let i = 0; i < 6; i++) { const g = petalGeo(); bend(g, FOLD); const o = new THREE.Mesh(g, LITMAT); o.rotation.z = i * PI / 3 + .3; f.add(o); } this.flower.add(f); moving(this.flower); }
    return this.flower.clone();
  }
  tickThrow(t, was) {
    const { C, G, K, obj: o } = this;
    if (this.pockets) { G.idle(); const u = sm(t / .4); G.rig.position.x += 2.5 * u; G.rig.position.y -= 8 * u; if (t >= .42) { this.pockets = 0; this.gone = 1; this.pocket.push({ kind: this.kind, look: this.look }); this.what === 'sweet' ? this.endSweet() : this.end(); C.toast('Сміття в кишені. Біля смітника викинеш 🗑️'); } return; }
    /* back a little, a flick of the wrist forwards, the thing leaves the fingers at the top of the swing */
    const back = sm(t / .26), flick = sm((t - .26) / .18), down = sm((t - .55) / .3); G.to(mix(5.2, 1.5, flick), mix(-4.2, -1.4, flick), mix(-8.5, -12, flick), back * (1 - down), mix(.35, -.6, flick), 0); G.rig.position.y -= 8 * down;
    if (was(.4)) {
      this.gone = 1; const s = this.scrapOf(this.look), at = this.what === 'sweet' ? (this.m2.stick ? this.m2.o : this.e2.ball) : this.fruit; at.getWorldPosition(s.position); at.getWorldQuaternion(s.quaternion); at.visible = false;
      this.launch(s, this.kind, this.look); this.dumpPocket();
    }
    if (t >= .88) { this.what === 'sweet' ? this.endSweet() : this.end(); }
  }
  tick(dt) {
    if (this.air.length || this.queue.length) this.flying(dt);
    if (!this.lows && this.C.hand) this.low(); if (this.s === 'none') return; const { C, G, obj: o } = this, t0 = this.t, t = this.t += dt, was = x => t0 < x && t >= x;
    if (this.s === 'back') { if (fly(this.m, dt)) this.what === 'sweet' ? this.endSweet(true) : this.end(true); else G.slide(1 - cl(t / .4)); return; }
    if (this.s === 'take') { this.m.to.copy(G.rest()); G.slide(cl((t - .12) / .38)); if (fly(this.m, dt)) { this.m = null; G.idle(); G.hold(o); o.position.set(0, 0, 0); this.s = this.what === 'cookie' ? 'held' : this.what === 'sweet' ? 'wrapped' : 'whole'; this.t = 0; } return; }
    if (this.s === 'throw') return this.tickThrow(t, was);
    if (this.what === 'sweet') return this.tickSweet(t, was, dt);
    if (this.what === 'cookie') this.tickCookie(t, was); else this.tickMand(t, was, dt);
  }
  tickCookie(t, was) {
    const { C, G } = this; if (this.s === 'held') return G.idle();
    if (this.s === 'out') { G.idle(); G.rig.position.y -= 9 * sm(t / .35); if (t >= .35) this.end(); return; }
    /* a small dip first, up to the mouth, a moment there, down; chewing afterwards */
    const k = t < .1 ? -.07 * Math.sin(t / .1 * PI) : t < .5 ? sm((t - .1) / .4) : t < .68 ? 1 + Math.sin((t - .5) * 35) * .015 : 1 - sm((t - .68) / .47); G.to(1.15, -2.2, -6.2, k, .25, .42);
    if (was(.5)) { this.left--; this.crunch(1, 2 - this.left); if (this.left) this.cky.geometry = this.shapes[this.left - 1]; else this.cky.visible = false; this.cky.getWorldPosition(this.w); for (let i = 0; i < 7; i++) C.FX.add('puff', this.w.clone().add(V(rnd(1.2), rnd(1.2), -.2)), { size: .26 + Math.random() * .12, a: .95, color: CRUMB, v: V(rnd(4), rnd(4), Math.random() * 2), g: 45, life: .55 }); }
    if (was(.82)) this.crunch(.45, 1); if (was(1.04)) this.crunch(.3, 0);
    if (t < BITE) return; if (this.left) { this.s = 'held'; return; }
    this.s = 'out'; this.t = 0; C.toast(pick(['Хрум! Корисне для мозку 🍪', 'Ще тепле всередині 🥰', 'Шоколадні крихти — найкраще 🍫']) + (this.K.cookies ? '' : ' Тарілка порожня!'));
  }
  tickMand(t, was, dt) {
    const { C, G, fruit: f } = this;
    if (this.s === 'whole') return G.idle();
    /* the opened flower stays in the palm, under the fruit */
    if (this.s === 'open' || this.s === 'trash') { G.idle(); G.hand.position.set(.3, -.62, -.4); if (this.s === 'trash' && t < .5) { const u = sm(t / .45); this.petals.forEach(o => bend(o.geometry, mix(FLOWER, FOLD, u))); this.peel.position.z = -.2 * (1 - u); G.hand.position.y += Math.sin(cl(t / .45) * PI) * .16; } return; }
    G.idle(); if (this.s === 'eat') G.hand.position.set(.3, -.62, -.4);
    if (this.s === 'peel') {
      /* squeeze, tear from the top petal after petal; the flower stays under the fruit */
      f.scale.setScalar(1.12 * (1 + .05 * Math.sin(cl(t / .2) * PI))); if (t < 1.25) this.petals.forEach((o, i) => { const u = cl((t - .15 - i * .055) / .7); if (u > 0 && t - .15 - i * .055 < .8) bend(o.geometry, u * FLOWER); });
      /* while it opens the hand waits a little lower, not to be in the way of the petals */
      const low = sm((t - .1) / .4); G.hand.position.set(.3 * low, -.62 * low, -.4 * low);
      if (was(.18)) { this.stem.visible = false; f.getWorldPosition(this.w); this.spray(this.w.clone().add(V(0, 0, 1.6)), '#ffc04a', 9, .2, 9); }
      for (const [at, f0] of [[.18, 1500], [.36, 1100], [.55, 1300], [.74, 950]]) if (was(at)) { C.noise2(.14, .055, 'bandpass', f0, 1.6, 0, f0 * 1.7); C.noise2(.05, .04, 'highpass', 3000, 1, .08); }
      if (was(.5)) { f.getWorldPosition(this.w); this.spray(this.w.clone().add(V(0, 0, .8)), '#ffd27a', 5, .16, 7); }
      this.peel.position.z = -.2 * sm((t - .5) / .6);
      if (t >= PEEL) { this.s = 'open'; this.t = 0; f.scale.setScalar(1.12); }
      return;
    }
    /* two segments come off the ring and go to the mouth, one just behind the other */
    for (const q of this.fly) { const u = t - q.k * .08, o = q.o; if (!o.visible) continue;
      if (u < .24) { const k = sm(u / .24); const d = GAP + .75 * k; o.position.set(Math.cos(q.a) * d, Math.sin(q.a) * d, .3 * k); }
      else { if (!q.m) { C.cam.attach(o); o.traverse(m => m.layers.enable(6)); q.m = flight(o, V((q.k ? .7 : -.2) * side(C.cam), -4.6, -4.6), new THREE.Euler(-.5, q.k * .6 - .3, q.a), .4, o.scale.x * .85, 1.1); } if (fly(q.m, dt)) { o.visible = false; if (!q.k) this.juice(); } } }
    if (was(.78)) this.juice(.5);
    if (t < EAT) return; this.fly.forEach(q => { q.o.visible = false; }); this.fly.length = 0;
    if (this.n < 4) { this.s = 'open'; return; }
    this.s = 'trash'; this.t = 0; this.kind = this.look = 'peel'; this.wedges.forEach(w => this.home(w)); this.wedges.forEach(w => { w.visible = false; });
    C.toast(pick(['Солодка! 🍊', 'Пахне святом 🎄', 'Вітамінка! 🧡']) + (this.K.mands ? '' : ' Миска порожня!'));
  }
}

/* ---------- the coffee, step by step ---------- */
export const COFFEE = [['еспресо', '#35190c', 0], ['капучино', '#a96a38', 1], ['лате', '#c08a55', 1], ['флет-вайт', '#8f532a', 1]];   // name, colour on top, with milk
const X = -189, Y = -53, CZ = 15.4, M = (x, y, z) => V(X + x, Y + y, CZ + z);
const HOME = M(-4.6, -2.4, 13.2), TRAY = M(0, -4.7, 2.46), OUT = M(0, -9.8, 3.6), POUR = M(-1, -9.6, 5), GROUP = M(0, -3.2, 6.9), MILL = M(-12.4, -2.85, 5.2), PARK = M(10, -2.2, 0), WAND = M(6.95, -6.4, 2.4), SPOUT = CZ + 5.15;
const GRINDT = 2.45, CUPT = 1.25, BREWT = 2.6, MILKT = 2.75, SIPT = 1.9, SIPS = 4, HAND_ROT = new THREE.Euler(-PI / 2 + .42, 0, 0), OFF = V(0, 0, -1).applyEuler(HAND_ROT);
const curve = n => new THREE.CatmullRomCurve3(Array.from({ length: n }, () => V(0, 0, 0)), false, 'catmullrom', .35);
/* the pattern on milk coffee: flat shapes, drawn in the order in which they appear */
function flat(tris) { const g = new THREE.BufferGeometry(), P = []; for (const [a, b, c] of tris) P.push(a[0], a[1], 0, b[0], b[1], 0, c[0], c[1], 0); const n = P.length / 3; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => i % 3 === 2 ? 1 : 0), 3)); g.setAttribute('mi', new THREE.Float32BufferAttribute(Array(n).fill(mat('#fdf3e2', .35, { emit: .08 })), 1)); return g; }
const NH = 40, heartAt = (i, u, s, dy) => { const t = i / NH * 2 * PI, hx = Math.sin(t) ** 3 * .94, hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17 + .12; return [mix(Math.sin(t) * .72, hx, u) * s, mix(Math.cos(t) * .72, hy, u) * s + dy]; };
const heart = (u, s = .92, dy = 0) => Array.from({ length: NH }, (_, i) => [[0, dy], heartAt(i + 1, u, s, dy), heartAt(i, u, s, dy)]);
/* a leaf of a rosetta: a crescent with its middle towards the far side of the cup */
const leaf = (y, w, h, th) => { const tris = [], at = (i, k) => { const u = i / 10 * 2 - 1; return [u * w, y + h * (u * u - .5) + k * th * (1 - u * u * .8)]; }; for (let i = 0; i < 10; i++) tris.push([at(i, 0), at(i + 1, 0), at(i + 1, 1)], [at(i, 0), at(i + 1, 1), at(i, 1)]); return tris; };
const stem = (y0, y1, w) => [[[-w * .2, y0], [w * .2, y0], [w, y1]], [[-w * .2, y0], [w, y1], [-w, y1]]];
export class Espresso {
  constructor(K) {
    const { C } = K; Object.assign(this, { K, C, G: K.grip, kind: 1, s: 'idle', t: 0, lvl: 0, n: 0, milk: 0, puff: 0 });
    const CH = mat('#dfe3e8', .18, { metal: .5 }), WD = mat('#8a5c36', .45, { kind: 'woodx', scale: 8 }), GR = mat('#4a2a1a', .9, { kind: 'noise', scale: 7, c2: '#2c170c', bump: .6 });
    /* the portafilter: basket, ears, wooden handle, two spouts; locked under the group */
    const pf = this.pf = new THREE.Group(); pf.name = 'холдер'; pf.add(make(q => { q.lathe(0, 0, [[1.45, -1.3], [1.95, -.9], [2.02, 0], [1.74, 0], [1.62, -.8]], CH, 26); for (const s of [-1, 1]) { q.box(s > 0 ? 1.9 : -2.5, s > 0 ? 2.5 : -1.9, -.55, .55, -.32, -.02, CH, .12); q.tube([[s * .25, -.4, -1.15], [s * .7, -1.15, -1.35], [s * .75, -1.5, -1.75]], .23, CH); } q.limb([[1.1, -1.6, -.6], [1.55, -2.15, -.66]], [.5, .5], CH); q.limb([[1.4, -1.95, -.64], [2.7, -3.55, -.82], [4.2, -5.4, -1.2]], [.42, .55, .72], WD); }));
    this.grounds = make(q => q.lathe(0, 0, [[1.55, 0], [1.66, .75], [1.1, 1.1], [.25, 1.3]], GR, 22)); this.grounds.position.z = -.8; this.grounds.scale.z = .62; pf.add(this.grounds); moving(pf); pf.position.copy(GROUP); K.put(pf);
    /* the two needles */
    const RD = mat('#c8323f', .3), DK = mat('#26242a', .35);
    this.needle = [-4.8, 4.8].map((x, i) => { const o = make(q => { q.box(-.09, .09, -.06, .06, -.2, .98, RD, .03); q.ball(0, -.04, 0, .17, DK, 8); }); o.position.copy(M(x, -6.12, 11)); o.rotation.y = i ? -2.1 : .2; return K.put(o); });
    /* the cup that stands on top of the machine; the same as its neighbours */
    const cup = this.cup = new THREE.Group(); cup.name = 'чашка'; const W = mat('#f1e8d8', .25); cup.add(make(q => { q.lathe(0, 0, [[.8, 0], [1.2, .4], [1.35, 2], [1.18, 2], [1, .6]], W, 28); q.torus(1.6, 0, 1.1, .55, .16, W, 'y', 16); }));
    const disc = (c, r = .3) => mat(c, r, { emit: .05 });
    this.top = new THREE.Group(); this.top.visible = false; cup.add(this.top);
    this.black = make(q => { q.cyl(0, 0, -.05, 0, 1, disc('#35190c'), 1, 28); q.torus(0, 0, .005, .9, .07, disc('#9b6b32', .4), 'z', 28); }); this.tops = COFFEE.map(([, c]) => make(q => q.cyl(0, 0, -.04, 0, 1, disc(c), 1, 28)).geometry); this.white = new THREE.Mesh(this.tops[1], LITMAT); this.white.position.z = .012;
    const rosetta = []; for (let i = 0; i < 6; i++) rosetta.push(...leaf(-.58 + i * .23, .76 - i * .095, .26, .13)); rosetta.push(...heart(1, .2, .76), ...stem(-.82, .72, .045));
    const tulip = [...leaf(-.42, .7, .62, .3), ...leaf(-.02, .55, .42, .24), ...heart(1, .36, .48), ...stem(-.82, .3, .045)];
    this.arts = [null, flat(heart(0)), flat(rosetta), flat(tulip)]; this.art = new THREE.Mesh(this.arts[1], LITMAT); this.art.position.z = .03; this.top.add(this.black, this.white, this.art);
    moving(cup); cup.position.copy(HOME); K.put(cup);
    /* two threads of coffee */
    const jm = this.jm = new THREE.MeshBasicMaterial({ color: '#4a2a16' }); this.jets = [-1, 1].map(s => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.17, .12, 1, 6).rotateX(PI / 2), jm); o.position.copy(M(s * .75, -4.7, 4)); o.visible = false; return K.put(o); });
    /* the milk pitcher and the white stream from it */
    const ST = mat('#d5dae2', .2, { metal: .6 }), MW = mat('#fbf6ec', .4, { emit: .1 });
    this.jug = make(q => { q.lathe(0, 0, [[1.3, 0], [1.52, .3], [1.45, 2.3], [1.62, 3], [1.48, 3], [1.3, 2.35], [1.32, .45]], ST, 26); q.limb([[-1.42, 0, 2.7], [-1.78, 0, 3.02]], [.34, .09], ST); q.tube([[1.45, 0, 2.55], [2.35, 0, 2.35], [2.4, 0, 1.2], [1.45, 0, .65]], .17, ST); });
    this.jugMilk = make(q => q.cyl(0, 0, -.05, 0, 1.31, MW, 1.31, 22)); this.jugMilk.position.z = 1.9; this.jug.add(this.jugMilk); moving(this.jug); this.jug.position.copy(PARK); this.jug.name = 'пітчер'; K.put(this.jug);
    this.stream = make(q => q.cyl(0, 0, -.5, .5, .17, MW, .24, 8)); this.stream.visible = false; K.put(this.stream);
    this.path = curve(5); this.pfPath = curve(4); this.a = V(0, 0, 0); this.b = V(0, 0, 0); this.lip = V(0, 0, 0); this.q = new THREE.Quaternion(); this.it = { out: true, drop: () => this.drop() }; this.hits();
  }
  get name() { return COFFEE[this.kind][0]; }
  get busy() { return ['grind', 'cupping', 'brew', 'milk', 'out', 'back'].includes(this.s); }
  get held() { return this.s === 'held' || this.s === 'sip' || this.s === 'take'; }
  /* what E and F do on the machine right now; the hint always names the next step */
  e() {
    const { s } = this, wait = t => [t, () => { }];
    if (this.paused) return wait('чекаємо на світло…');
    return { idle: ['змолоти каву', () => this.grind()], grind: wait('мелеться…'), ground: ['поставити чашку', () => this.place()], cupping: wait('ставимо чашку…'), cupped: ['заварити: ' + this.name, () => this.brew()], brew: wait('вариться…'),
      brewed: ['влити молоко', () => this.pour()], milk: wait('молоко…'), ready: ['взяти каву', () => this.take()], out: wait('тепла чашка…'), take: wait('тепла чашка…'), held: this.n ? ['зробити ковток', () => this.sip()] : ['поставити чашку', () => this.giveBack()], sip: wait('смакуєш…'), away: wait('каву вже взяли ☕'), back: wait('чашка повертається…') }[s];
  }
  f() { if (['idle', 'ground', 'cupped'].includes(this.s)) return ['інша кава: ' + COFFEE[(this.kind + 1) % 4][0], () => { this.kind = (this.kind + 1) % 4; this.C.sfx.click(); }]; return this.s === 'ready' || this.s === 'held' && this.n ? ['пригостити когось', () => this.treat()] : null; }
  hits() {
    const { C } = this, self = this;
    /* the name changes while nothing electric is needed: without electricity the coffee can still be taken and drunk (game.js stops «Кавоварка») */
    C.hit({ kit: 1, box: [-197, -181, -60.5, -47, CZ, CZ + 17], get name() { return self.s === 'ready' || self.held ? 'Твоя кава' : 'Кавоварка'; }, e: () => this.e(), f: () => this.f() });
  }
  low() { const { C } = this; this.lows = 1; C.hand.hits(() => this.held && !C.me.on, '', () => this.e(), () => this.s === 'held' && this.n ? ['пригостити когось', () => this.treat()] : null); }
  dark() { return this.C.st.power < .5; }
  grind() { if (this.s !== 'idle' || this.dark()) return; this.s = 'grind'; this.t = 0; this.grounds.scale.z = .02; this.C.sfx.tap(); }
  place() { if (this.s !== 'ground') return; this.s = 'cupping'; this.t = 0; const P = this.path.points; [HOME, M(-4.6, -3, 17), M(-1.5, -10.4, 12), OUT, TRAY].forEach((p, i) => P[i].copy(p)); this.path.updateArcLengths(); this.C.sfx.glass(); }
  brew() { if (this.s !== 'cupped' || this.dark()) return; this.s = 'brew'; this.t = 0; this.lvl = 0; this.top.visible = false; this.top.scale.set(1, 1, 1); this.white.visible = this.art.visible = false; this.C.sfx.click(); }
  pour() { if (this.s !== 'brewed' || this.dark()) return; this.s = 'milk'; this.t = 0; this.lvl0 = this.lvl; const k = this.kind; this.white.geometry = this.tops[k]; this.art.geometry = this.arts[k]; this.C.sfx.tap(); }
  take() { if (this.s !== 'ready' || !this.C.hand.free()) return; this.s = 'out'; this.t = 0; this.n = SIPS; this.C.hand.set(this.it); this.C.sfx.glass(); }
  sip() { if (this.s !== 'held' || !this.n) return; this.s = 'sip'; this.t = 0; this.from = this.lvl; }
  /* straight to a step of the way, without the movement: the game together (multi/sync/kitchen.js) */
  jump(s) {
    const c = this.cup, i = ['idle', 'ground', 'cupped', 'brewed', 'ready'].indexOf(s), milk = COFFEE[this.kind][2]; this.s = s; this.t = 0; c.visible = true; c.position.copy(i > 1 ? TRAY : HOME); c.quaternion.identity(); c.traverse(q => q.layers.disable(6)); for (const j of this.jets) j.visible = false; this.stream.visible = false; this.jug.position.copy(PARK); this.jug.rotation.set(0, 0, 0); this.pf.position.copy(GROUP); this.pf.rotation.z = 0; this.grounds.scale.z = i > 0 ? .62 : 1;
    this.white.geometry = this.tops[this.kind]; this.art.geometry = this.arts[this.kind] || this.arts[1]; this.art.geometry.setDrawRange(0, Infinity); this.lvl = i === 3 ? .42 : i === 4 ? milk ? .96 : .55 : 0; this.milk = i === 4 && milk ? 1 : 0; this.white.visible = this.art.visible = !!this.milk; this.level(0);
  }
  /* the cup flies back to its place on top; from far away it is simply there */
  giveBack() {
    const { C, K, G, cup } = this; if (!['held', 'sip', 'take', 'out', 'ready'].includes(this.s)) return; const inH = cup.parent === G.rig || cup.parent === C.cam;
    if (inH) { inHand(C, cup, false, K.g); G.close(); } C.hand.clear(this.it); this.n = 0; this.lvl = 0; this.top.visible = false;
    if (!C.playing() || !kitchen(C.me) || Math.hypot(C.me.x - X, C.me.y - Y) > 60) return this.atHome();
    const P = this.path.points, p = cup.position; P[0].copy(p); P[1].copy(p); if (!inH && p.z < CZ + 8) P[1].copy(OUT); else P[1].lerp(M(-4.6, -10, 17), .5); P[2].copy(M(-4.6, -10, 17)); P[3].copy(M(-4.6, -3.6, 17)); P[4].copy(HOME); this.path.updateArcLengths(); this.q.copy(cup.quaternion); this.s = 'back'; this.t = 0; C.sfx.swoosh();
  }
  atHome() { const c = this.cup; c.position.copy(HOME); c.quaternion.identity(); c.scale.setScalar(1); c.traverse(q => q.layers.disable(6)); this.s = 'idle'; this.lvl = 0; this.top.visible = false; }
  /* the hands are needed for something else, or the player left the game */
  drop() { if (!this.held && this.s !== 'out') return; this.giveBack(); }
  treat() {
    const { C } = this; if (!(this.s === 'ready' || this.s === 'held' && this.n)) return; const latte = this.name === 'лате', D = C.P.Daimon, near = Object.entries(C.P).filter(([k, p]) => !p.S && p.root.visible && p.root.parent && k !== 'Courier' && Math.hypot(p.root.position.x - C.me.x, p.root.position.y - C.me.y) < 90 && C.doors.sees(C.me.x, C.me.y, p.root.position.x, p.root.position.y)).sort((a, b) => Math.hypot(a[1].root.position.x - C.me.x, a[1].root.position.y - C.me.y) - Math.hypot(b[1].root.position.x - C.me.x, b[1].root.position.y - C.me.y))[0]; const who = latte && D && (kitchen(C.me) || near && near[0] === 'Daimon') ? 'Daimon' : near && near[0]; if (!who) { C.toast('Тут поки нікого немає. Поклич когось 📞'); return; }
    this.treated = who; this.giveBack(); C.sfx.glass(); const p = C.P[who]; p.eng = C.T() + 3; p.wave && p.wave(1.6); if (who === 'Daimon' && latte) { C.toast('Відправила лате для Daimon ☕'); C.after(1, () => { p.angry = false; C.say('Daimon', 'Оце — лате! Нарешті! 😍', null, 4); C.FX.add('❤️', p.headPos().add(V(0, 0, 10)), { size: 5, v: V(0, 0, 7) }); }); } else C.say(who, pick(['Ммм, дякую! ☕', 'Те, що треба! 🥰', 'Ти чудо! 💛']));
  }
  /* the surface: stays level while the cup leans, as far as the walls allow; tilt = how far the top of the cup leans to the eyes */
  level(lean = 0) { const z = .62 + 1.3 * this.lvl, r = 1 + .18 * cl((z - .6) / 1.4), room = Math.atan(Math.max(.05, Math.min(z - .55, 2.06 - z)) / r), a = cl(lean, -room, room); this.top.visible = this.lvl > .015; this.top.position.z = z; this.top.rotation.x = a; this.black.scale.set(r, r / Math.cos(a), 1); this.r = r; this.white.scale.set(r * this.milk, r / Math.cos(a) * this.milk, 1); this.art.scale.set(r * .98, r * .98 / Math.cos(a), 1); }
  steam(at, v, size, a, life) { this.C.FX.add('puff', at, { size, a, v, life, grow: 1.7 }); }
  along(u, q0, q1) { this.path.getPointAt(cl(u), this.cup.position); if (q0) this.cup.quaternion.slerpQuaternions(q0, q1, sm(u)); }
  tick(dt) {
    if (!this.lows && this.C.hand) this.low(); const { C, G, cup } = this, { me, FX } = C, near = me.x < -130 && !me.up, noPower = this.dark(); if (this.s === 'idle') { this.gauge(dt, 0); return; }
    /* what runs on electricity waits for it, the rest goes on */
    const need = { grind: [.75, 1.75], brew: [.2, 2.35], milk: [.4, 1.2] }[this.s]; this.paused = noPower && !!need && this.t >= need[0] && this.t < need[1];
    const t0 = this.t, t = this.t += this.paused ? 0 : dt, was = x => t0 < x && t >= x; let pressure = 0;
    if (this.s === 'grind') this.grinding(t, was, near, dt);
    else if (this.s === 'cupping') { this.along(sm(t / CUPT)); if (t >= CUPT) { cup.position.copy(TRAY); this.s = 'cupped'; C.sfx.tap(); } }
    else if (this.s === 'brew') {
      pressure = this.paused ? 0 : sm((t - .1) / .6) * (1 - sm((t - 2.3) / .3)); const full = COFFEE[this.kind][2] ? .42 : .55, u = cl((t - .55) / 1.75); this.lvl = full * u; this.milk = 0; this.level();
      if (was(.2) && near) { C.noise2(.5, .1, 'bandpass', 1500, .7); C.tone(95, 2.1, 'sawtooth', .02); } if (was(.55) && near) C.noise2(1.75, .06, 'bandpass', 700, 2, 0, 1100);
      const on = !this.paused && t > .5 && t < 2.3, bot = CZ + 2.46 + .62 + 1.3 * this.lvl; for (const j of this.jets) { j.visible = on; j.position.z = (SPOUT + bot) / 2; j.scale.set(1 - sm((t - 2) / .3) * .6, 1 - sm((t - 2) / .3) * .6, SPOUT - bot); }
      if (on && near && Math.random() < dt * 8) this.steam(M(rnd(1.6), -5.2, 4.6), V(0, -.8, 4), 1.1, .2, 1.1);
      if (t >= BREWT) { for (const j of this.jets) j.visible = false; if (COFFEE[this.kind][2]) { this.s = 'brewed'; C.sfx.tap(); } else this.done(); }
    }
    else if (this.s === 'milk') this.milking(t, was, near, dt);
    else if (this.s === 'out') { cup.position.lerpVectors(TRAY, OUT, sm(t / .28)); if (t >= .28) { inHand(C, cup, true); G.open('handle'); this.m = flight(cup, G.rest().clone().add(OFF), HAND_ROT, .45, 1, 1); this.s = 'take'; this.t = 0; } }
    else if (this.s === 'take') { this.m.to.copy(G.rest()).add(OFF); G.slide(cl((t - .1) / .35)); this.level(-me.pitch - .42); if (fly(this.m, dt)) { this.m = null; G.idle(); G.hold(cup); cup.position.copy(OFF); this.s = 'held'; this.t = 0; } }
    else if (this.s === 'held') { G.idle(); this.level(-me.pitch - .42); }
    else if (this.s === 'sip') {
      /* up to the mouth, the cup leans so that the coffee is seen, a swallow, down */
      const k = t < .55 ? sm(t / .55) : t < 1.3 ? 1 : 1 - sm((t - 1.3) / .6), more = sm((t - .55) / .75); G.to(.25, -2.15, -6.4, k, .62 + .22 * more);
      this.lvl = mix(this.from, this.from * (this.n - 1) / this.n, sm((t - .65) / .6)); this.level(-me.pitch - .42 - G.rig.rotation.x);
      if (was(.62)) { C.noise2(.28, .05, 'highpass', 2500, .8); } if (was(.9) || was(1.18)) { C.noise2(.14, .08, 'lowpass', 500, 6, 0, 1100); C.tone(150, .1, 'sine', .09, .03, 320); }
      if (t >= SIPT) { this.n--; this.lvl = this.n ? this.lvl : 0; this.s = 'held'; this.t = 0; if (!this.n) { C.cheer(); C.toast(`Ммм, ${this.name}! ` + pick(['Бадьорості прибуло ⚡', 'Тепло аж до п’ят 🥰', 'Тепер можна й попрацювати 💻'])); } }
    }
    else if (this.s === 'back') { this.along(sm(t / .95), this.q, IDENT); cup.scale.setScalar(1); if (t >= .95) this.atHome(); }
    this.gauge(dt, pressure);
    /* an empty cup does not leave the kitchen */
    if (this.s === 'held' && !this.n && !kitchen(me)) { this.giveBack(); C.toast('Чашка повернулася на кавоварку ☕'); }
    /* steam over a full cup */
    if ((this.puff -= dt) < 0) { this.puff = .28; if (this.lvl > .1 && (this.s === 'held' || this.s === 'ready' && near)) { cup.getWorldPosition(this.a); this.a.z += 2.3; this.steam(this.a.clone(), V(0, 0, 2.4), this.s === 'held' ? .8 : 1.1, .1, 1.3); } }
    this.jm.color.set('#4a2a16').multiplyScalar(.25 + .75 * C.st.power);
  }
  gauge(dt, p) { const [a, b] = this.needle, k = 1 - Math.exp(-dt * 7); b.rotation.y += (mix(-2.1, .55, p) + (p > .9 ? Math.sin(this.C.T() * 31) * .03 : 0) - b.rotation.y) * k; a.rotation.y += ((p > 0 ? .75 : .2) - a.rotation.y) * k * .2; }
  done() { this.s = 'ready'; const { C } = this; if (kitchen(C.me)) { C.sfx.chime(); this.K.say('coffee', X, Y - 3, CZ + 20)(this.name === 'лате' ? 'Оце вже справжнє лате! ☕' : `Готово: ${this.name} ☕`); } }
  /* unlock, fly to the grinder, grind, fly back, lock */
  grinding(t, was, near, dt) {
    const { C, pf, K } = this, P = this.pfPath.points, lock = sm(t / .28) * (1 - sm((t - 2.15) / .28)), drop = 1.2 * sm((t - .12) / .2) * (1 - sm((t - 2.12) / .2));
    if (was(.32) || was(1.8)) { const there = t < 1; [M(0, -3.2, 5.7), M(-2.5, -9.6, 6.4), M(-12.4, -9, 6.2), MILL].forEach((p, i) => P[there ? i : 3 - i].copy(p)); this.pfPath.updateArcLengths(); if (near) C.sfx.swoosh(); }
    if (t < .32) { pf.position.set(GROUP.x, GROUP.y, GROUP.z - drop); pf.rotation.z = -.85 * lock; }
    else if (t < .75) { const u = sm((t - .32) / .43); this.pfPath.getPointAt(u, pf.position); pf.rotation.z = mix(-.85, -.66, u); }
    else if (t < 1.8) { pf.position.copy(MILL); pf.rotation.z = -.66; }
    else if (t < 2.12) { const u = sm((t - 1.8) / .32); this.pfPath.getPointAt(u, pf.position); pf.rotation.z = mix(-.66, -.85, u); }
    else { pf.position.set(GROUP.x, GROUP.y, GROUP.z - drop); pf.rotation.z = -.85 * lock; }
    const on = t >= .8 && t < 1.7 && !this.paused, j = on ? .07 : 0, mill = K.grinder; mill.position.set(X - 12.4 + rnd(j * 2), Y + .6 + rnd(j * 2), CZ); if (on) { pf.position.x += rnd(j); pf.position.y += rnd(j); }
    const u = cl((t - .85) / .85); this.grounds.scale.z = t < 1.85 ? Math.max(.02, u) : mix(1, .62, sm((t - 1.85) / .25));
    K.beans.scale.z = 1 - .035 * (this.used || 0) - .035 * u;
    if (was(.8) && near) { C.noise2(.9, .14, 'bandpass', 1500, .7); C.noise2(.9, .06, 'highpass', 3000, 1); C.tone(140, .9, 'sawtooth', .025, 0, 175); K.say('gr', X - 12, Y, CZ + 19)('Вжжж! ☕'); }
    if (on && near && Math.random() < dt * 34) C.FX.add('puff', M(-12.4 + rnd(.8), -1.8 + rnd(.8), 6.1), { size: .32, a: .95, color: '#4a2a1a', v: V(rnd(1), rnd(1), -3), g: 25, life: .16 });
    if (was(2.36) && near) { C.sfx.tap(); C.noise2(.05, .1, 'bandpass', 700, 3); }
    if (t >= GRINDT) { pf.position.copy(GROUP); pf.rotation.z = 0; this.s = 'ground'; this.used = ((this.used || 0) + 1) % 4; }
  }
  /* the pitcher under the wand, then the cup is lifted and the milk poured into it */
  milking(t, was, near, dt) {
    const { C, cup, jug, stream } = this;
    /* out from under the group, up in front of the machine, leaning to the eyes, and back */
    const up = sm((t - 1.33) / .24) * (1 - sm((t - 2.38) / .24)); cup.position.lerpVectors(TRAY, OUT, sm((t - 1.18) / .17) * (1 - sm((t - 2.58) / .17))).lerp(POUR, up); cup.rotation.set(.52 * up, 0, 0);
    /* where the milk goes: the middle of the surface, and the lip of the pitcher just over it */
    this.a.set(0, 0, .62 + 1.3 * this.lvl).applyQuaternion(cup.quaternion).add(cup.position);
    const pourU = cl((t - 1.55) / .85), lean = .42 + .5 * sm((t - 1.5) / .2) + .12 * pourU - .9 * sm((t - 2.38) / .2);
    this.lip.set(cup.position.x + 1.05 - .35 * pourU, cup.position.y - .9 * up, cup.position.z + 3 - .35 * sm((t - 1.9) / .3));
    if (t < .42) { const u = sm(t / .42); jug.position.lerpVectors(PARK, WAND, u); jug.position.z += Math.sin(u * PI) * 2.2; jug.rotation.set(0, 0, 0); }
    else if (t < 1.2) { jug.position.copy(WAND); if (!this.paused) { jug.position.z += Math.sin(t * 34) * .05 + .35 * sm((t - .5) / .6); jug.rotation.y = Math.sin(t * 27) * .02; if (near && Math.random() < dt * 14) this.steam(M(6.4 + rnd(1.6), -6.3 + rnd(1.6), 5.6), V(rnd(2), -1, 5), 1.3, .28, .8); } this.jugMilk.position.z = 1.9 + .6 * sm((t - .5) / .7); }
    else { const d = jug.position; this.b.set(this.lip.x + 1.8 * Math.cos(lean) + 3 * Math.sin(lean), this.lip.y, this.lip.z + 1.8 * Math.sin(lean) - 3 * Math.cos(lean)); if (t < 1.55) { const u = sm((t - 1.2) / .35); d.lerpVectors(WAND, this.b, u); d.y -= Math.sin(u * PI) * 2.2; d.z += Math.sin(u * PI) * 2; } else if (t < 2.45) d.copy(this.b); else { const u = sm((t - 2.45) / .3); d.lerpVectors(this.b, PARK, u); d.y -= Math.sin(u * PI) * 3; d.z += Math.sin(u * PI) * 3; } jug.rotation.y = -lean * sm((t - 1.2) / .35) * (1 - sm((t - 2.45) / .25)); this.jugMilk.position.z = mix(2.5, 1.9, pourU); }
    if (was(.45) && near) { C.noise2(.75, .15, 'highpass', 3800, .7, 0, 2600); C.noise2(.75, .05, 'bandpass', 600, 3, 0, 900); } if (was(1.6) && near) C.noise2(.8, .07, 'bandpass', 900, 2, 0, 1500);
    this.lvl = mix(this.lvl0, .96, sm(pourU)); this.milk = sm((t - 1.62) / .4); this.white.visible = this.milk > 0; const art = sm((t - 1.95) / .42); this.art.visible = art > 0;
    if (this.art.visible) { const g = this.art.geometry; if (this.kind === 1) { const P = g.attributes.position.array, s = .4 + .6 * cl(art * 1.6), h = cl(art * 2.2 - 1.2); for (let i = 0; i < NH; i++) for (let k = 0; k < 3; k++) { const [x, y] = k ? heartAt(k === 1 ? i + 1 : i, h, .92 * s, 0) : [0, 0]; P[(i * 3 + k) * 3] = x; P[(i * 3 + k) * 3 + 1] = y; } g.attributes.position.needsUpdate = true; g.setDrawRange(0, Infinity); } else g.setDrawRange(0, 3 * Math.ceil(g.attributes.position.count / 3 * art)); }
    this.level(0);
    stream.visible = t > 1.6 && t < 2.38; if (stream.visible) { this.lip.set(jug.position.x - 1.8 * Math.cos(lean) - 3 * Math.sin(lean), jug.position.y, jug.position.z - 1.8 * Math.sin(lean) + 3 * Math.cos(lean)); this.b.subVectors(this.lip, this.a); const l = this.b.length(); stream.position.addVectors(this.lip, this.a).multiplyScalar(.5); stream.quaternion.setFromUnitVectors(UP, this.b.divideScalar(l || 1)); const w = .85 + .15 * Math.sin(t * 40); stream.scale.set(w, w, l); }
    if (t >= MILKT) { stream.visible = false; cup.position.copy(TRAY); cup.quaternion.identity(); jug.position.copy(PARK); jug.rotation.set(0, 0, 0); this.jugMilk.position.z = 1.9; this.milk = 1; this.level(0); this.done(); }
  }
}
const UP = V(0, 0, 1), IDENT = new THREE.Quaternion();
