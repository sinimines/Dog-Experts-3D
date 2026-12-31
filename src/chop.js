/* The chopping board beside the stove. Six vegetables take turns: each lies whole, is cut slice by slice with a knife held in a visible hand, the slices go into the pot and the trimmings into the bin.
   Every vegetable is made of the very pieces it will fall into (six slices and the end that is left in the fingers), so nothing appears or vanishes: what is cut off is what was there.
   Timings (seconds): one cut .5 = .2 aim, .1 strike, .2 lift; a press gives two cuts; the hands wait 1.2 and put the knife back; tipping the board 2.3; a new vegetable .9 from the cupboard, always in the left hand.
   The arms never stretch: two bones of BONE each; one who stands too far makes a step to the board first. */
import * as THREE from 'three';
import { make, mat, fabric, Limbs, LITMAT } from './mesh.js';
import { moving } from './render.js';
const PI = Math.PI, CT = 15.4, GRAV = 230 /* as in cat.js */, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)], rnd = k => (Math.random() - .5) * k;
const BX = -228, BY = -53.4, BT = CT + .8;                                            // the middle of the board and its top
const STOVE = V(-245.6, -56.1, 16.25), BOWL = V(-237.2, -52.4, CT), PANTRY = V(-231, -61, 9), REST = V(-220.7, -54.2, CT + .42);
const CUTS = 6, CUT = .5, FALL = .32, BONE = 10, FAR = 34, REACH = .3 /* the hand to the vegetable */, CARRY = .65;

/* ---------- the vegetables: x runs from the end that stays (0) to the end where the cutting starts (L) ---------- */
const round = (x, L, p) => Math.pow(Math.max(0, 1 - (2 * x / L - 1) ** 2), p);
const VEG = [
  { name: 'буряк', L: 4.6, d: .62, end: .5, R: 1.65, r: x => Math.max(.06, 1.65 * round(x, 4.6, .42)), skin: ['#6d1434', .55, '#541028'],
    face: [[0, .1, '#c63d6c'], [.1, .3, '#85183f'], [.3, .42, '#bd3764'], [.42, .6, '#85183f'], [.6, .72, '#b8325f'], [.72, .93, '#85183f'], [.93, 1, '#551028']], say: 'Буряк підкорився! 💗 Руки рожеві.' },
  { name: 'морква', L: 7.2, d: .8, end: 2.3, R: 1.1, lie: 1, r: x => mix(1.12, .5, x / 7.2) * Math.min(1, Math.sqrt((7.2 - x) / .5 + .08), Math.sqrt(x / .5 + .5)), skin: ['#ef7a18', .5, '#d9660e'],
    face: [[0, .36, '#ffcb72'], [.36, .46, '#ffa245'], [.46, .9, '#f8871c'], [.9, 1, '#e06c10']], say: 'Морквяні кружальця, як монетки 🥕' },
  { name: 'картопля', L: 4.8, d: .62, end: 0, R: 1.45, sy: 1.12, sz: .9, r: x => Math.max(.06, 1.45 * round(x, 4.8, .5)), skin: ['#b4854e', .75, '#96683a'],
    face: [[0, .84, '#f7e5a8'], [.84, .92, '#e9cf88'], [.92, 1, '#a87a46']], say: 'Картопелька готова 🥔' },
  { name: 'огірок', L: 7, d: .72, end: 2, R: 1.02, r: x => Math.max(.06, 1.02 * Math.pow(Math.max(0, 1 - Math.abs(2 * x / 7 - 1) ** 5), .5)), skin: ['#3f7d2b', .45, '#2c5c1d'],
    face: [[0, .48, '#dcecaa'], [.48, .72, '#c6e08c'], [.72, .9, '#eaf6c6'], [.9, 1, '#3b7227']], seeds: 9, say: 'Хрусь! Огірочок пахне літом 🥒' },
  { name: 'цибуля', L: 3.8, d: .5, end: -.4, R: 1.68, r: x => Math.max(.1, 1.68 * round(x, 3.8, .5)), skin: ['#d0892f', .4, '#a86a20'],
    face: [[0, .14, '#e6e29a'], [.14, .27, '#fbf7e6'], [.27, .33, '#d5c48c'], [.33, .47, '#fbf7e6'], [.47, .53, '#d5c48c'], [.53, .68, '#fbf7e6'], [.68, .74, '#d5c48c'], [.74, .92, '#fbf7e6'], [.92, 1, '#c8862e']], say: 'Цибуля! Я не плачу, це щастя 🧅' },
  { name: 'перець', L: 4.4, d: .6, end: 0, R: 1.55, lobes: 4, hollow: .78, r: x => Math.max(.1, 1.55 * Math.pow(Math.max(0, 1 - Math.abs(2 * x / 4.4 - 1) ** 4), .42)), skin: ['#f2ab10', .22, '#d98f06'],
    face: [[.78, .92, '#ffd86e'], [.92, 1, '#e59a0a']], say: 'Жовті колечка, як сонечка 🫑' }];
/* a piece of a vegetable between x0 and x1, around its own middle: skin, two cut faces with what is inside, and for the pepper the inner wall */
function piece(q, v, x0, x1) {
  const N = 28, xc = (x0 + x1) / 2, sy = v.sy || 1, sz = v.sz || 1, zc = x => v.lie ? v.r(x) : v.R * sz, z0 = zc(xc), lobe = a => v.lobes ? 1 + .075 * Math.cos(v.lobes * a + .6) : 1;
  const at = (x, a, k) => { const r = v.r(x) * k * lobe(a); return [x - xc, Math.cos(a) * r * sy, zc(x) + Math.sin(a) * r * sz - z0]; };
  const M = Math.max(4, Math.ceil((x1 - x0) * 7)), xs = Array.from({ length: M + 1 }, (_, i) => { let u = i / M; if (x0 < .01) u = u * u * .5 + u * .5; if (x1 > v.L - .01) u = 1 - ((1 - u) ** 2 * .5 + (1 - u) * .5); return mix(x0, x1, u); });
  const wall = (k, inward, m) => { const P = [], Nn = [], I = []; xs.forEach((x, i) => { const e = .03, dr = (v.r(Math.min(v.L, x + e)) - v.r(Math.max(0, x - e))) / (2 * e), dz = v.lie ? dr : 0; for (let j = 0; j <= N; j++) { const a = j / N * 2 * PI; P.push(...at(x, a, k)); const n = V(-(dr + dz * Math.sin(a)), Math.cos(a) / sy, Math.sin(a) / sz).normalize(); if (inward) n.negate(); Nn.push(n.x, n.y, n.z); }
      if (i) for (let j = 0; j < N; j++) { const a = (i - 1) * (N + 1) + j, b = a + 1, c = a + N + 1, d = c + 1; inward ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c); } }); q.raw(P, Nn, I, m); };
  const face = (x, s) => { for (const [f0, f1, c] of v.face) { const P = [], Nn = [], I = []; for (let j = 0; j <= N; j++) { const a = j / N * 2 * PI; P.push(...at(x, a, f0), ...at(x, a, f1)); Nn.push(s, 0, 0, s, 0, 0); if (j < N) { const i0 = j * 2, o0 = i0 + 1, i1 = i0 + 2, o1 = i0 + 3; s > 0 ? I.push(i0, o0, o1, i0, o1, i1) : I.push(i0, o1, o0, i0, i1, o1); } } q.raw(P, Nn, I, mat(c, .4, { emit: .07 })); }
    const r = v.r(x), y = a => Math.cos(a) * sy, z = a => Math.sin(a) * sz + 0;
    if (v.seeds && r > .5) for (let k = 0; k < v.seeds; k++) { const a = k / v.seeds * 2 * PI + .3; q.se(x - xc + s * .02, y(a) * r * .36, zc(x) - z0 + z(a) * r * .36, .04, r * .09, r * .15, mat('#fbf8dc', .4, { emit: .1 }), 1, 1, 8, 5); } };
  wall(1, false, mat(v.skin[0], v.skin[1], { kind: 'noise', scale: 3, c2: v.skin[2], bump: .2 }));
  if (v.hollow) { wall(v.hollow, true, mat('#ffe08a', .5, { emit: .08 })); for (let k = 0; k < 5; k++) { const a = k * 1.35 + x0 * 3, r = v.r(xc) * v.hollow * .9; if (r > .5) q.se((k - 2) * (x1 - x0) * .14, Math.cos(a) * r, zc(xc) + Math.sin(a) * r - z0, .13, .13, .09, mat('#fff3cc', .5, { emit: .1 }), 1, 1, 8, 5); } }
  face(x0, -1); face(x1, 1);
}
/* leaves, tails and stems: what tells one vegetable from another from afar. They belong to the end piece, or to the first slice */
function crown(q, v, left, xc, z0) {
  const G2 = mat('#5f9a4a', .55), G3 = mat('#7cb25a', .55), zl = (v.lie ? v.r(0) : v.R * (v.sz || 1)) - z0, x = (left ? 0 : v.L) - xc;
  if (left) {
    if (v.name === 'буряк') for (const [dy, dz, c] of [[.5, .5, '#a5284f'], [-.5, .7, '#8f1f45'], [0, .2, '#a5284f']]) { q.tube([[x + .1, dy * .3, zl], [x - 1, dy * 1.4, zl + dz], [x - 2.1, dy * 2.2, zl + dz * .6 - .6]], [.22, .17, .09], mat(c, .5)); q.sub(x - 2.3, dy * 2.3, zl + dz * .6 - .7, { rz: -dy * .8 }).se(0, 0, 0, .9, .55, .09, dy ? G2 : G3, 1, 1, 14, 6); }
    if (v.name === 'морква') for (let i = 0; i < 6; i++) { const a = (i - 2.5) * .34; q.tube([[x + .15, a * .3, zl], [x - .9, a * 1.3, zl + .5 - Math.abs(a) * .4], [x - 2, a * 2.4, zl - .2]], [.14, .1, .04], i % 2 ? G2 : G3); for (let k = 0; k < 3; k++) q.sub(x - 1 - k * .42, a * (1.4 + k * .42), zl + .42 - k * .2 - Math.abs(a) * .4, { rz: -a + (k % 2 ? .9 : -.9) }).se(0, 0, 0, .34, .13, .05, G3, 1, 1, 8, 5); }
    if (v.name === 'огірок') q.tube([[x, 0, zl], [x - .35, .1, zl + .1]], [.2, .13], mat('#8a9a4a', .7));
    if (v.name === 'цибуля') for (let i = 0; i < 7; i++) { const a = i * .9; q.tube([[x + .05, 0, zl], [x - .35, Math.cos(a) * .3, zl + Math.sin(a) * .3], [x - .55, Math.cos(a) * .55, zl + Math.sin(a) * .45 - .25]], [.06, .045, .02], mat('#e8d8b0', .8)); }
    if (v.name === 'перець') q.tube([[x + .15, 0, zl], [x - .5, 0, zl + .1], [x - 1, .25, zl + .55]], [.4, .24, .18], mat('#4f7d2c', .6));
  } else {
    if (v.name === 'буряк') q.tube([[x - .1, 0, zl], [x + .5, .15, zl - .35], [x + 1.1, .5, zl - 1.2]], [.16, .1, .03], mat('#7a1a3c', .6));
    if (v.name === 'цибуля') q.tube([[x - .15, 0, zl], [x + .25, 0, zl + .1], [x + .7, .15, zl + .5]], [.3, .13, .05], mat('#c99a4c', .7));
  }
}
function build(v) {
  const stub = v.L - CUTS * v.d, sz = v.sz || 1, zc = x => v.lie ? v.r(x) : v.R * sz, G = new THREE.Group(); G.name = v.name;
  const segs = Array.from({ length: CUTS + 1 }, (_, i) => { const x0 = i < CUTS ? v.L - (i + 1) * v.d : 0, x1 = i < CUTS ? v.L - i * v.d : stub, xc = (x0 + x1) / 2, z0 = zc(xc), o = moving(make(q => { piece(q, v, x0, x1); if (i === 0) crown(q, v, false, xc, z0); if (i === CUTS) crown(q, v, true, xc, z0); }));
    o.userData = { x: xc, z: z0, r: Math.max(v.r(x0), v.r(x1), v.r(xc)) * Math.max(v.sy || 1, v.lobes ? 1.07 : 1), h: x1 - x0, x0 }; return o; });
  const curl = make(q => q.tube([[-.45, 0, 0], [-.15, .2, .22], [.25, .18, .2], [.45, -.05, .02]], [.07, .14, .13, .05], mat(v.skin[0], .6))).geometry;
  return { v, G, segs, curl, stub, top: x => zc(x) + v.r(x) * sz };
}
const home = V3 => { V3.segs.forEach(o => { V3.G.add(o); o.position.set(o.userData.x, 0, o.userData.z); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.visible = true; }); };

/* ---------- the knife (the edge at z = 0, the tip towards +y) and the two hands, in the coordinates of the knife and of the vegetable ---------- */
const SKIN = () => mat('#eebb9a', .55, { emit: .04 }), KNIT = () => fabric('#b9606e', 2.4);
function knife(q) {
  const S = mat('#e6eaf0', .16, { metal: .4 }), E = mat('#ffffff', .1, { emit: .25 }), O = [[-1.9, 0], [1.3, 0], [2.6, .32], [3.5, 1.12], [2.3, 1.44], [-1.9, 1.5]], t = .07;
  for (const s of [-1, 1]) { const P = [], N = [], I = []; for (const [y, z] of O) { P.push(s * t, y, z); N.push(s, 0, 0); } for (let i = 1; i < O.length - 1; i++) s > 0 ? I.push(0, i, i + 1) : I.push(0, i + 1, i); q.raw(P, N, I, S); }
  for (let i = 0; i < O.length; i++) { const [y0, z0] = O[i], [y1, z1] = O[(i + 1) % O.length], l = Math.hypot(y1 - y0, z1 - z0), ny = (z1 - z0) / l, nz = -(y1 - y0) / l; q.raw([-t, y0, z0, t, y0, z0, t, y1, z1, -t, y1, z1], [0, ny, nz, 0, ny, nz, 0, ny, nz, 0, ny, nz], [0, 1, 2, 0, 2, 3], i < 3 ? E : S); }
  const W = mat('#4a2f1f', .45, { kind: 'woodx', scale: 8 }); q.limb([[0, -1.95, 1.05], [0, -3.3, 1.08], [0, -4.6, 1.0]], [.36, .42, .46], W); q.limb([[0, -1.8, 1.06], [0, -2.1, 1.06]], [.44, .44], mat('#c7ccd4', .2, { metal: .5 })); for (const y of [-2.8, -4]) for (const s of [-1, 1]) q.ball(s * .4, y, 1.07, .11, mat('#dcb468', .3, { metal: .4 }), 7);
}
/* right hand round the handle: thumb and forefinger pinch the blade's heel, three fingers under */
function rightHand(q) {
  const S = SKIN(); q.se(.62, -3.7, 1.55, .66, 1.05, .6, S);
  q.limb([[.45, -3.2, 1.95], [-.18, -2.55, 1.78], [-.34, -1.95, 1.3]], [.4, .33, .26], S); q.limb([[.75, -2.95, 1.7], [.66, -2.25, 1.4], [.27, -2, .95]], [.37, .3, .24], S);
  for (const [y, k] of [[-3.45, 1], [-4, .96], [-4.5, .86]]) q.limb([[.85, y, 1.45], [.66, y + .1, .66 * k], [-.3, y + .18, .55]], [.34 * k, .28 * k, .23 * k], S);
}
/* left hand: the fingertips stand on the vegetable like a little claw, the knuckles in front of the knife; the origin is the top of the vegetable */
function leftHand(q) {
  const S = SKIN(); q.se(-.35, -2.55, 1.05, 1.05, .85, .55, S);
  [[-1.05, .15, .88], [-.45, .35, 1], [.15, .4, 1.02], [.7, .1, .92]].forEach(([x, y, k]) => q.limb([[x * .9 - .1, -2.2, 1.25], [x, -.75 + y * .4, 1.45 * k], [x, y - .25, .28]], [.33 * k, .28 * k, .22 * k], S));
  q.limb([[.45, -2.6, .75], [1.05, -2.05, .05], [.85, -1.55, -.6]], [.4, .32, .25], S);
}
const WR = V(.75, -4.7, 1.7), WL = V(-.5, -3.3, 1.05);

export class Chop {
  constructor(K) {
    const { C } = K, hit = o => C.hit({ ...o, kit: 1 }); Object.assign(this, { K, C, i: 0, n: 0, s: 'whole', t: 0, h: 0, hl: 0, fill: 0 }); this.lpos = V(0, 0, 0); this.pole = V(0, 0, 0); this.dir = V(0, 0, 0);
    K.make(q => { q.box(-6.4, 6.4, -4, 4, 0, .8, mat('#b98a55', .5, { kind: 'woodx', scale: 8 }), .3); q.torus(-5.55, 3.15, .8, .42, .09, mat('#8a6238', .6)); }, BX, BY, CT);
    /* a little bowl stands ready for when the pot is not on the stove */
    K.make(q => { q.lathe(0, 0, [[1.1, 0], [1.3, .25], [2.25, 1.3], [2.42, 2.2], [2.18, 2.2], [1.95, 1.35], [.9, .45]], mat('#e9e0cf', .25), 30); q.torus(0, 0, 2.15, 2.34, .09, mat('#7f957c', .3)); }, BOWL.x, BOWL.y, BOWL.z);
    this.veg = VEG.map(v => build(v)); this.veg.forEach((w, i) => { home(w); w.G.position.set(BX + w.v.end - w.v.L, BY, BT); w.G.visible = !i; K.put(w.G); });
    this.knife = K.put(moving(make(knife))); this.flat(this.knife);
    this.rh = K.put(make(rightHand)); this.lh = K.put(make(leftHand)); this.arms = new Limbs([SKIN(), KNIT(), KNIT(), SKIN(), KNIT(), KNIT()], 9, 9); K.put(this.arms.mesh); this.rh.visible = this.lh.visible = this.arms.mesh.visible = false; this.rh.frustumCulled = this.lh.frustumCulled = false;
    this.pts = [0, 1].map(() => Array.from({ length: 8 }, () => V(0, 0, 0))); this.radii = [[.6, .6], [.88, 1.12, 1.55], [1, 1]];
    /* the points of the arms, kept as the plain triples the tubes want */
    this.tubes = this.pts.map(([W, W1, E, S, A, B2, m0]) => [[W, W1], [m0, E, S], [A, B2]].map(from => [from.map(() => [0, 0, 0]), from]));
    this.curls = Array.from({ length: CUTS }, () => { const o = moving(new THREE.Mesh(this.veg[0].curl, LITMAT)); o.visible = false; return K.put(o); });
    this.inBowl = Array.from({ length: 24 }, () => { const o = moving(new THREE.Mesh(this.veg[0].curl, LITMAT)); o.visible = false; return K.put(o); });
    this.fly = []; this.falls = []; this.from = { p: V(0, 0, 0), q: new THREE.Quaternion() }; this.lfrom = V(0, 0, 0); this.lto = V(0, 0, 0); this.a = V(0, 0, 0); this.b = V(0, 0, 0); this.c = V(0, 0, 0); this.p0 = V(0, 0, 0); this.p1 = V(0, 0, 0); this.p2 = V(0, 0, 0); this.p3 = V(0, 0, 0);
    this.q = new THREE.Quaternion(); this.qc = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -.4, .34)); this.qs = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 1.36, .1)); this.qr = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, PI / 2, 0)); this.it = { out: true, drop: () => this.drop() };
    hit({ box: [-239.6, -218.8, -58.5, -49, CT, CT + 6], name: 'Дошка', e: () => this.e(), f: () => this.f() });
  }
  get cur() { return this.veg[this.i]; }
  /* the board anew: vegetable i, whole on it or not yet taken (the game together) */
  reset(i, empty) { this.falls.length = 0; this.fly.length = 0; for (const o of [...this.curls, ...this.inBowl]) o.visible = false; this.veg.forEach((w, j) => { home(w); w.G.position.set(BX + w.v.end - w.v.L, BY, BT); w.G.scale.setScalar(1); w.G.visible = j === i && !empty; }); Object.assign(this, { i, n: 0, s: empty ? 'empty' : 'whole', t: 1, h: 0, hl: 0 }); this.flat(this.knife); this.rh.visible = this.lh.visible = this.arms.mesh.visible = false; }
  get pot() { const P = this.K.meal && this.K.meal.pot; return P && P.parent === this.K.g && Math.abs(P.position.x - STOVE.x) < 1.5 && Math.abs(P.position.y - STOVE.y) < 1.5 ? P : null; }
  /* one cuts standing in front of the worktop: not from a seat and not over the bench (its edge is at y -86.8) */
  get here() { const { me } = this.C; return !me.seat && me.y > -86 && me.y < -58; }
  e() {
    const w = this.cur, wait = t => [t, () => { }];
    if (this.s === 'cut') return wait('ріжемо…'); if (this.s === 'pour') return wait('зсипаємо…'); if (this.s === 'come' || this.s === 'go' || this.s === 'after') return wait('несемо овоч…');
    if (!this.here) return ['підійди до дошки', () => this.C.toast(this.C.me.seat ? 'Спершу встань і підійди до дошки 🔪' : 'Підійди ближче до дошки 🔪')];
    if (this.s === 'empty') return ['взяти: ' + w.v.name, () => { if (this.busy()) this.come(this.i); }];
    if (this.s === 'done') return [this.pot ? 'зсипати в каструлю' : 'зсипати в миску', () => this.pour()];
    return ['нарізати: ' + w.v.name, () => this.cut()];
  }
  f() { return this.here && this.n === 0 && (this.s === 'whole' || this.s === 'hold' || this.s === 'rest' || this.s === 'empty') ? ['інший овоч: ' + VEG[(this.i + 1) % VEG.length].name, () => this.swap()] : null; }
  /* both hands are needed: nothing else may be in them */
  busy() { const H = this.C.hand; if (H.it !== this.it) { if (!H.free()) return false; H.set(this.it); } return true; }
  keep() { this.from.p.copy(this.knife.position); this.from.q.copy(this.knife.quaternion); this.lfrom.copy(this.lpos); }
  flat(o) { o.position.copy(REST); o.quaternion.setFromEuler(new THREE.Euler(0, PI / 2, 0)); }
  cutX(k) { const w = this.cur; return w.G.position.x + w.v.L - (k + 1) * w.v.d; }
  cut() { if (!(this.s === 'whole' || this.s === 'hold' || this.s === 'rest') || this.n >= CUTS || !this.busy() || !this.near()) return; this.keep(); this.s = 'cut'; this.t = 0; this.k = 0; this.two = Math.min(2, CUTS - this.n); this.lead = this.h > .9 ? 0 : .3; if (this.h <= 0) this.C.sfx.tap(); }
  pour() {
    if (this.s !== 'done' || !this.busy() || !this.near()) return; this.keep(); this.s = 'pour'; this.t = 0; this.into = this.pot; this.lid = this.into && this.K.meal.cap.visible ? this.K.meal.cap : null; this.went = 0; this.binned = 0;
    const b = this.K.cupboards.bin; this.bin = b && !b.full ? b : null;
  }
  swap() {
    if (!this.f()) return; if (this.s === 'empty') { this.i = (this.i + 1) % VEG.length; return; } if (!this.busy() || !this.near()) return;
    this.keep(); this.door(); this.s = 'go'; this.t = 0;
  }
  /* a step to the board, so that the arms are long enough */
  near() {
    const { me, P } = this.C, x = cl(me.x, -233, -222), y = cl(me.y, -77, me.x < -241 ? -77 : -74) /* round the open door of the crate */, d = Math.hypot(x - me.x, y - me.y); this.walk = null; if (d < .5) return true;
    for (const n in P) { const r = P[n].root; if (!r.visible || Math.hypot(r.position.x - x, r.position.y - y) > 40) continue; const u = cl(((r.position.x - me.x) * (x - me.x) + (r.position.y - me.y) * (y - me.y)) / (d * d)); if (Math.hypot(me.x + (x - me.x) * u - r.position.x, me.y + (y - me.y) * u - r.position.y) < 11) { if (Math.hypot(me.x - BX, me.y - BY) < FAR - 1) return true; this.C.hand.clear(this.it); this.C.toast('Тут хтось стоїть, зачекай трішки 🙂'); return false; } }   // somebody is in the way
    for (const b of this.K.cupboards.list) if (b !== this.K.cupboards.vegBox && b.want) b.set(0, true); this.walk = { t: 0, d: Math.max(.32, d / 40), x0: me.x, y0: me.y, x, y }; return true;
  }
  door() { const c = this.K.cupboards, p = c.veg ? c.veg() : null; (this.pan || (this.pan = V(0, 0, 0))).copy(p || PANTRY); const { me } = this.C; if (p && Math.hypot(p.x - me.x, p.y - me.y) < 4) this.pan.set(cl(me.x, -233, -222) - 3, -66.5, 7); /* the crate cannot open now */ }
  /* between the cupboard under the board and the board: up in front of the worktop, then over its edge */
  path(u, o) { const w = this.cur, P = this.pan, k = sm(u), j = 1 - k, x = BX + w.v.end - w.v.L; this.p1.set(P.x, P.y - 1.5, P.z + 10); this.p2.set(x, BY - 8.6, BT + 5); o.position.set(x, BY, BT).multiplyScalar(k * k * k); o.position.addScaledVector(P, j * j * j).addScaledVector(this.p1, 3 * j * j * k).addScaledVector(this.p2, 3 * j * k * k); }
  come(i) { if (!this.near()) return; this.i = i; this.n = 0; const w = this.cur; home(w); w.G.visible = false; this.door(); this.keep(); this.path(0, w.G); w.G.scale.setScalar(1); this.s = 'come'; this.t = 0; }
  drop() {
    if (this.C.hand.it === this.it) this.C.hand.clear(this.it); this.walk = null; const go = this.s === 'go'; if (go || this.s === 'come') { const w = this.cur; if (go) this.i = (this.i + 1) % VEG.length; w.G.visible = false; w.G.scale.setScalar(1); this.s = 'empty'; this.t = 1; return; }
    if (this.s === 'cut' || this.s === 'hold' || this.s === 'pour') { const left = this.s === 'pour' && !this.went; if (this.s === 'pour' && !left && !this.binned) { this.bin && this.bin.open(); this.waste(); } this.keep(); this.s = this.s === 'pour' && !left ? 'after' : 'rest'; this.t = 0; } }
  /* a throw: from where the thing is now to p1 in T seconds, under the same gravity as the cat */
  toss(o, p1, T, delay, end, s1 = o.scale.x, spin = 6) { this.K.g.attach(o); this.fly.push({ o, p0: o.position.clone(), v: p1.clone().sub(o.position).divideScalar(T).add(V(0, 0, .5 * GRAV * T)), t: -delay, T, end, s0: o.scale.x, s1, spin }); }
  thunk(soft) { const { C } = this; C.noise2(.05, .15, 'lowpass', 900, 1); C.tone(150, .07, 'triangle', .07, 0, 85); C.noise2(.07, .08, 'bandpass', soft ? 1500 : 2700 + rnd(600), 1.3); }
  slice() {
    const w = this.cur, k = this.n, o = w.segs[k], u = o.userData, cut = this.cutX(k), r = u.r, h = u.h; this.K.g.attach(o);
    const E = w.v.end, S = [[2, -.5], [4.1, -1.5], [2.1, 2], [4.5, .9], [3.1, .3], [3.6, 2.3]][k], x = BX + Math.max(Math.min(E + S[0], 6.3 - r), cut - BX + r + .1), y = BY + cl(S[1], -3.9 + r, 3.9 - r);
    let z = BT + h / 2 + .02; for (let j = 0; j < k; j++) { const p = this.falls[j]; if (p && Math.hypot(p.x - x, p.y - y) < (p.r + r) * .88) z = Math.max(z, p.z + p.h / 2 + h / 2 + .01); }
    this.falls[k] = { o, t: 0, x, y, z, r, h, cut, x0: o.position.x, y0: o.position.y, z0: o.position.z, turn: rnd(.5) };
    const c = this.curls[k], side = k % 2 ? 1 : -1; c.geometry = w.curl; c.visible = true; c.position.set(cut + .1, BY - r * .8, BT + 1.2); c.scale.setScalar(1); c.rotation.set(0, 0, k); this.toss(c, this.c.set(BX - 5 + (k % 3) * .7 + rnd(.3), BY - 3.1 + rnd(.6) + side * .2, BT + .1), .26, 0, () => this.C.noise2(.02, .02, 'highpass', 3000, 1), 1, 5);
    this.n++; this.thunk(w.v.name === 'огірок' || w.v.name === 'перець');
    if (w.v.name === 'огірок' || w.v.name === 'цибуля') for (let i = 0; i < 4; i++) this.C.FX.add('puff', V(cut, BY + rnd(2), BT + 1.5), { size: .22, a: .8, color: '#eef8c8', v: V(rnd(9), rnd(9), 3 + Math.random() * 5), g: 40, life: .3 });
  }
  falling(dt) {
    for (const f of this.falls) { if (!f || f.done) continue; const u = cl((f.t += dt) / FALL), k = sm(u), a = k * PI / 2, o = f.o, s = Math.sin(a), c = Math.cos(a);
      /* tips away from the blade and never back into what is left, never into the board */
      o.position.set(Math.max(mix(f.x0, f.x, k), f.cut + .08 + f.r * s + f.h / 2 * c), mix(f.y0, f.y, k), Math.max(mix(f.z0, f.z, u * u), BT + f.r * c + f.h / 2 * s)); o.rotation.set(0, a, f.turn * sm((u - .4) / .6), 'ZYX'); if (u >= 1) { o.position.set(f.x, f.y, f.z); f.done = 1; this.C.noise2(.03, .04, 'lowpass', 700, 1); } }
  }
  /* the right hand with the knife: aim over the next place, strike, lift */
  cutting(t) {
    const w = this.cur, v = w.v; t -= this.lead; if (t < 0) return;
    const k = Math.floor(t / CUT), u = t - k * CUT; if (k > this.k) { this.k = k; this.keep(); }
    if (k >= this.two) { this.s = this.n >= CUTS ? 'done' : 'hold'; this.t = 0; if (this.s === 'done') { this.ldone = this.lh.position.x; this.K.say('bo', BX, BY, 25)(v.name[0].toUpperCase() + v.name.slice(1) + ': нарізано! Тепер зсипати 🔪'); } return; }
    const x = this.cutX(k < this.n ? this.n - 1 : this.n), top = BT + w.top(Math.min(v.L - .3, x - w.G.position.x)) , hi = top + 1.3;
    this.knife.quaternion.slerpQuaternions(this.from.q, this.qc, sm(u / .16));
    if (u < .2) { const a = sm(u / .2); this.knife.position.set(mix(this.from.p.x, x, a), mix(this.from.p.y, BY - .25, a), mix(this.from.p.z, hi, a) + Math.sin(a * PI) * (k ? .2 : .9)); }
    else if (u < .3) { const a = ((u - .2) / .1) ** 2; this.knife.position.set(x, BY - .25 + .55 * a, mix(hi, BT, a)); if (a > .5 && this.n === this.fell()) this.slice(); }
    else { if (this.n === this.fell()) this.slice(); const a = sm((u - .3) / .2); this.knife.position.set(x + .08 * Math.sin(a * PI), BY + .3 - .3 * a, BT + a * 1.1); }
  }
  fell() { return this.base + this.k; }
  /* the pieces fly to the pot (or the bowl), the trimmings to the bin */
  pouring(t, was) {
    const w = this.cur, P = this.into, { C } = this, cap = this.lid;
    if (cap) { const up = sm((t - .28) / .22) * (1 - sm((t - 1.6) / .25)), over = sm((t - .42) / .25) * (1 - sm((t - 1.45) / .25)); cap.position.x = -8 * over; if (this.K.meal.s !== 'cook') cap.position.z = 5.5 + 4.2 * up; if (was(.3)) C.sfx.glass(); if (was(1.84)) { C.noise2(.08, .08, 'bandpass', 2400, 3); C.sfx.glass(); } }
    /* the flat of the blade goes under the pile and flicks it off the board */
    const a = sm((t - .2) / .35), b = sm((t - .62) / .35), back = sm((t - 1.05) / .3); this.knife.quaternion.slerpQuaternions(this.from.q, this.qs, a);
    this.knife.position.set(mix(mix(this.from.p.x, BX + 5.2, a), BX + 1.6, b), mix(this.from.p.y, BY - .4, a), mix(this.from.p.z, BT + .25, a) + Math.sin(a * PI) * 1.2 + Math.sin(b * PI) * .8 + 2.2 * sm((t - .9) / .15)); if (back > 0) { this.knife.position.lerp(REST, back); this.knife.position.z += Math.sin(back * PI) * 2; this.knife.quaternion.slerp(this.qr, back); }
    if (was(.62)) {
      this.went = 1; C.sfx.swoosh();
      this.falls.forEach((f, i) => { const o = f.o; if (P) { const to = V(P.position.x + rnd(3), P.position.y + rnd(3), P.position.z + 4.9); this.toss(o, to, .55, i * .07, () => this.plop(o), 1, 9); } else { const j = this.fill % 24, p = this.inBowl[j], to = V(BOWL.x + rnd(.9), BOWL.y + rnd(.9), BOWL.z + .75 + Math.min(this.fill++, 14) * .1); this.toss(o, to, .45, i * .07, () => { p.geometry = o.geometry; p.position.copy(to); p.rotation.copy(o.rotation); p.scale.setScalar(.78); p.visible = true; o.visible = false; C.noise2(.03, .06, 'bandpass', 600, 2); }, .78, 7); } });
    }
    if (was(.75) && this.bin && !this.bin.open()) this.bin = null;
    if (was(1.02)) this.waste();
    if (t >= 2.05) { this.s = 'after'; this.t = 0; this.keep(); this.K.say('bo', BX, BY, 25)(w.v.say); }
  }
  /* the end that was held and the curls of skin */
  waste() {
    this.binned = 1; const w = this.cur, { C } = this, waste = [w.segs[CUTS], ...this.curls]; let left = waste.length; const b = this.bin, to = b ? b.at : this.c.set(BOWL.x, BOWL.y, BOWL.z + 1.4);
      waste.forEach((o, i) => { this.K.g.attach(o); const end = () => { o.visible = false; if (!--left && b) { b.add('veg'); C.noise2(.1, .09, 'lowpass', 500, 1); } };
        if (b) this.toss(o, to, .62, i ? .05 + i * .035 : 0, end, i ? 1 : .8, i ? 11 : 3); else { const p = this.inBowl[this.fill % 24], q = V(BOWL.x + rnd(1), BOWL.y + rnd(1), BOWL.z + .9 + Math.min(this.fill++, 14) * .1); this.toss(o, q, .4, i * .04, () => { p.geometry = o.geometry; p.position.copy(q); p.rotation.copy(o.rotation); p.scale.setScalar(.7); p.visible = true; o.visible = false; }, .7, 6); } });
  }
  plop(o) { const { C } = this, P = this.into; o.visible = false; C.tone(300 + Math.random() * 90, .09, 'sine', .06, 0, 130); C.noise2(.08, .05, 'lowpass', 900, 3); for (let i = 0; i < 3; i++) C.FX.add('puff', V(o.position.x + rnd(1), o.position.y + rnd(1), P.position.z + 5), { size: .35, a: .85, color: '#c4303c', v: V(rnd(6), rnd(6), 7 + Math.random() * 6), g: 45, life: .3 }); }
  /* where the left hand holds the vegetable: its middle between the end and the next cut */
  gripAt(t) { const w = this.cur, G = w.G.position, x = Math.min(w.v.L * .3, (this.n < CUTS ? w.v.L - (this.n + 1) * w.v.d : w.stub + .2) - 1.15); return t.set(G.x + x, G.y + .1, G.z + Math.max(1.1, w.top(cl(x, .5, w.v.L - .5)))); }
  /* the hands come from below the eyes together with their arms and go back there */
  hands(dt) {
    const s = this.s, both = s === 'cut' || s === 'hold' || s === 'pour' || s === 'done' && this.t < .5, left = both || s === 'come' || s === 'go' || s === 'whole' && this.t < .15 || s === 'after' && this.C.hand.it === this.it; if (!left && !this.h && !this.hl) return;
    if (!this.hl) this.lpos.set(0, 0, 0); this.h = cl(this.h + (both ? dt / .3 : -dt / .32)); this.hl = cl(this.hl + (left ? dt / REACH : -dt / .32)); this.rh.visible = this.h > 0; this.lh.visible = this.hl > 0; this.arms.mesh.visible = this.h > 0 || this.hl > 0;
    const { C } = this, cam = C.cam.position, yaw = C.me.yaw, rx = Math.cos(yaw), ry = Math.sin(yaw), fx = -ry, fy = rx, kn = this.knife;
    this.rh.quaternion.copy(kn.quaternion); if (s !== 'pour') this.rh.quaternion.slerp(this.qc, kn.position.z < CT + 1 && Math.abs(kn.position.x - REST.x) < 1 ? 1 : 0);
    this.a.set(cam.x + rx * 5 + fx * 4, cam.y + ry * 5 + fy * 4, cam.z - 19); this.b.copy(kn.position); if (Math.abs(kn.position.x - REST.x) < 1.2) this.b.z += .55; this.rh.position.lerpVectors(this.a, this.b, sm(this.h));
    /* the left one: on the vegetable (also while it carries it), on the knob of the lid, or out of the way */
    const t = this.gripAt(this.lto); let stiff = false;
    if (s === 'pour') { const cap = this.lid; if (cap && this.t < 1.9) { const P = this.into.position; this.c.set(P.x + cap.position.x + .2, P.y + cap.position.y, P.z + cap.position.z + 2.3); t.lerpVectors(this.lfrom, this.c, sm(this.t / .28)); t.z += Math.sin(cl(this.t / .28) * PI) * 2; stiff = true; } else if (!this.into) t.set(BOWL.x - .2, BOWL.y - 2.1, CT + 2.3); /* it steadies the bowl */ else t.set(BX - 6, BY - 9, BT + 3); }
    else if (s === 'after') t.set(BX - 4, BY - 10, BT + 2);
    else if (s === 'come' || s === 'go') { stiff = true; if (this.lfrom.x && this.t < REACH) { this.c.copy(t); const u = this.t / REACH; t.lerpVectors(this.lfrom, this.c, sm(u)); if (s === 'come') t.y -= Math.sin(u * PI) * 3; /* round the edge of the worktop */ } }
    if (!this.lpos.x || stiff) this.lpos.copy(t); else this.lpos.lerp(t, 1 - Math.exp(-dt * 14));
    this.a.set(cam.x - rx * 5 + fx * 4, cam.y - ry * 5 + fy * 4, cam.z - 19); this.lh.position.lerpVectors(this.a, this.lpos, sm(this.hl));
    for (let i = 0; i < 2; i++) this.arm(i, i ? -1 : 1, i ? this.lh : this.rh, cam, rx, ry, fx, fy);
    this.arms.done();
  }
  /* wrist, elbow, shoulder: both bones keep their length. When the shoulder is too far it follows the hand, as one leans forward */
  arm(i, s, hand, cam, rx, ry, fx, fy) {
    const P = this.pts[i], [W, W1, E, S, A, B2, m0] = P, D = this.dir, U = this.pole; W.copy(i ? WL : WR).applyQuaternion(hand.quaternion).add(hand.position);
    if (!hand.visible) W.set(cam.x, cam.y, cam.z - 60);
    S.set(cam.x + rx * 7 * s - fx * 2, cam.y + ry * 7 * s - fy * 2, cam.z - 11); D.subVectors(S, W); let d = D.length(); D.divideScalar(d || 1); if (d > 2 * BONE - .3) { d = 2 * BONE - .3; S.copy(W).addScaledVector(D, d); }
    U.set(rx * .75 * s, ry * .75 * s, -1); U.addScaledVector(D, -U.dot(D)).normalize(); E.copy(W).addScaledVector(D, d / 2).addScaledVector(U, Math.sqrt(BONE * BONE - d * d / 4));
    W1.lerpVectors(W, E, .34); m0.lerpVectors(W, E, .3); A.lerpVectors(W, E, .27); B2.lerpVectors(W, E, .37);
    const T = this.tubes[i]; for (const [L, from] of T) for (let j = 0; j < from.length; j++) from[j].toArray(L[j]); for (let j = 0; j < 3; j++) this.arms.set(i * 3 + j, T[j][0], this.radii[j]);
  }
  tick(dt) {
    for (let i = this.fly.length - 1; i >= 0; i--) { const f = this.fly[i]; f.t += dt; if (f.t <= 0) continue; const t = Math.min(f.t, f.T); f.o.position.copy(f.p0).addScaledVector(f.v, t); f.o.position.z -= .5 * GRAV * t * t; f.o.rotation.x += dt * f.spin; f.o.scale.setScalar(mix(f.s0, f.s1, t / f.T)); if (f.t >= f.T) { this.fly.splice(i, 1); f.end && f.end(); } }
    if ((this.s === 'whole' || this.s === 'empty') && !this.h && !this.hl) return;
    const { C, K } = this, t0 = this.t, t = this.t += dt, was = x => t0 < x && t >= x, w = this.cur;
    { const m = this.walk; if (m) { m.t += dt; const u = sm(m.t / m.d); C.me.x = mix(m.x0, m.x, u); C.me.y = mix(m.y0, m.y, u); if (u >= 1) this.walk = null; } }
    if (C.hand.it === this.it && (!C.playing() || C.me.up || !this.walk && Math.hypot(C.me.x - BX, C.me.y - BY) > FAR)) return this.drop();
    this.falling(dt);
    if (this.s === 'cut') { if (t0 === 0) this.base = this.n; this.cutting(t); }
    else if (this.s === 'hold') { const top = BT + w.top(Math.min(w.v.L - .3, this.cutX(this.n) - w.G.position.x)) + 1.1; this.knife.position.z += (top - this.knife.position.z) * (1 - Math.exp(-dt * 9)); this.knife.position.x += (this.cutX(this.n) - this.knife.position.x) * (1 - Math.exp(-dt * 9)); if (t > 1.2) { this.keep(); this.s = 'rest'; this.t = 0; C.hand.clear(this.it); } }
    else if (this.s === 'rest' || this.s === 'done' || this.s === 'after') { if (this.s !== 'done' || t > .15) { if (t0 <= (this.s === 'done' ? .15 : 0)) { this.from.p.copy(this.knife.position); this.from.q.copy(this.knife.quaternion); if (this.s === 'done') C.hand.clear(this.it); }
          const d = this.s === 'done' ? t - .15 : t, a = sm(d / .34); if (d < .5) { this.knife.position.lerpVectors(this.from.p, REST, a); this.knife.position.z += Math.sin(a * PI) * 2.2; this.knife.quaternion.slerpQuaternions(this.from.q, this.qr, a); if (was(this.s === 'done' ? .45 : .32)) C.noise2(.04, .06, 'bandpass', 1900, 4); } else this.flat(this.knife); }
      if (this.lid && this.lid.position.x) { this.lid.position.x *= Math.exp(-dt * 12); if (Math.abs(this.lid.position.x) < .05) { this.lid.position.x = 0; if (K.meal.s !== 'cook') this.lid.position.z = 5.5; this.lid = null; } else if (K.meal.s !== 'cook') this.lid.position.z = 5.5 + Math.min(4, Math.abs(this.lid.position.x)); }
      if (this.s === 'rest' && t > .7 && !this.h && !this.hl) this.s = this.n >= CUTS ? 'done' : 'whole', this.t = 1;
      if (this.s === 'after' && t > .8 && !this.h && !this.fly.length) { this.falls.length = 0; if (C.hand.it === this.it) this.come((this.i + 1) % VEG.length); else { w.G.visible = false; this.i = (this.i + 1) % VEG.length; this.n = 0; home(this.cur); this.cur.G.visible = false; this.s = 'empty'; } } }
    else if (this.s === 'pour') this.pouring(t, was);
    else if (this.s === 'go') { const u = cl((t - REACH) / .55); this.path(1 - u, w.G); if (was(REACH)) C.sfx.swoosh(); if (u >= 1) { w.G.visible = false; C.sfx.thud(); this.come((this.i + 1) % VEG.length); } }
    else if (this.s === 'come') { const u = cl((t - REACH) / CARRY); w.G.visible = t > REACH; this.path(u, w.G); if (was(REACH)) C.sfx.swoosh(); if (u >= 1) { this.s = 'whole'; this.t = 0; C.hand.clear(this.it); C.noise2(.07, .1, 'lowpass', 600, 1); C.tone(120, .08, 'sine', .06); } }
    this.hands(dt);
  }
}
