/* The cupboards and drawers of the kitchen: they open, and there is something in every one.
   The fronts are the baked ones: they are cut out of the room's meshes (cutOut) and move with their own baked light, so a shut kitchen looks exactly as before.
   Behind them everything is made here and lit live. Every section has its own frame: x = to the right as one stands before it, y = into the cupboard, origin at the middle of its front.
   Behind a door the things stand on a tray that glides out once the door is open: the worktop's edge would hide them otherwise. */
import * as THREE from 'three';
import { make, mat, fabric, cutOut, LITMAT, KLIGHT } from './mesh.js';
import { canvasTex } from './fx.js';
import { inHand, flight, fly, side } from './hand.js';
import * as S from './snack.js';
import { CAN, H as CANH } from './can.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)];
const KY = -59, FAR = 90, DOOR = PI * 100 / 180;

/* ---------- light inside: the room keeps none in a cupboard, so it is taken from just in front of it; the deeper, the darker ---------- */
const patch = (src, from, to) => { if (!src.includes(from)) console.warn(`Шафки (src/cupboards.js): у шейдері з src/mesh.js немає рядка «${from}».`); return src.replace(from, to); };
const inner = (key, at, near) => { const m = LITMAT.clone(); m.onBeforeCompile = s => { LITMAT.onBeforeCompile(s); s.fragmentShader = patch(patch(s.fragmentShader, 'probe(vW+wn*4.,', `probe(${at}+wn*4.,`), 'diffuseColor.rgb*=baseC;', `baseC*=mix(.52,1.,${near});diffuseColor.rgb*=baseC;`); }; m.customProgramCacheKey = () => key; return m; };
const LIT = {
  cab: inner('dxcab', 'vec3(vW.x,min(vW.y,-72.),max(vW.z,22.))', '(1.-smoothstep(-66.,-48.,vW.y))'),
  chest: inner('dxchest', 'vec3(vW.x,max(vW.y,-196.),max(vW.z,22.))', 'smoothstep(-221.,-206.,vW.y)'),
  bench: inner('dxbench', 'vec3(max(vW.x,-305.),vW.y,max(vW.z,20.))', 'smoothstep(-330.,-314.,vW.x)')
};
/* the drawer by the sink is as wide as its front, and the bowl hangs over its right half: what is still under the worktop there is not drawn, or it would show in the bowl on the way out */
LIT.sink = LIT.cab.clone(); LIT.sink.onBeforeCompile = s => { LIT.cab.onBeforeCompile(s); s.fragmentShader = patch(s.fragmentShader, 'diffuseColor.rgb*=baseC;', 'if(vW.x>-298.3&&vW.y>-56.8)discard;diffuseColor.rgb*=baseC;'); }; LIT.sink.customProgramCacheKey = () => 'dxsinkdrawer';

/* ---------- labels: one picture for all of them ---------- */
const WORDS = [], COLS = 6, ROWS = 8;
const ATLAS = canvasTex(1008, 512, () => { });
const LABEL = new THREE.MeshBasicMaterial({ map: ATLAS, transparent: true, alphaTest: .4 }); LABEL.userData.free = 1;
function word(t) { let i = WORDS.indexOf(t); if (i < 0) i = WORDS.push(t) - 1; return i; }
function paint() { const c = ATLAS.userData.c, x = c.getContext('2d'), w = c.width / COLS, h = c.height / ROWS; x.clearRect(0, 0, c.width, c.height); WORDS.forEach((t, i) => { const X = i % COLS * w, Y = Math.floor(i / COLS) * h; x.fillStyle = '#fbf4e4'; x.beginPath(); x.roundRect(X + 3, Y + 6, w - 6, h - 12, 14); x.fill(); x.strokeStyle = '#a5825c'; x.lineWidth = 3; x.stroke(); x.fillStyle = '#4a3226'; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = 32; do x.font = `700 ${s--}px Rubik,sans-serif`; while (x.measureText(t).width > w - 18 && s > 12); x.fillText(t, X + w / 2, Y + h / 2 + 1); }); ATLAS.needsUpdate = true; }
/* L: [word, x, y, z, width, lie] — a small card facing the front; lie = flat on a lid, readable from above */
function cards(L) {
  const P = [], U = [], I = []; for (let [t, x, y, z, w, lie] of L) { const i = word(t), h = (w *= 1.12) * .52, o = P.length / 3, u0 = (i % COLS) / COLS, u1 = u0 + 1 / COLS, v1 = 1 - Math.floor(i / COLS) / ROWS, v0 = v1 - 1 / ROWS;
    /* standing cards lean back, towards the eyes of one who looks down */ const up = lie ? 0 : .72 * h / 2, on = lie ? h / 2 : .7 * h / 2; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push(x + a * w / 2, y + b * on - (lie ? 0 : on * .8), z + b * up); U.push(u0, v0, u1, v0, u1, v1, u0, v1); I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return new THREE.Mesh(g, LABEL);
}

/* ---------- things ---------- */
const WOOD = () => mat('#b98a55', .55, { kind: 'woodx', scale: 8 }), PALE = () => mat('#e6d6bc', .65), STEEL = () => mat('#c9ced6', .25, { metal: .4 }), GOLD = () => mat('#dcb468', .3, { metal: .4 });
const grain = (c, c2, s = 6) => mat(c, .85, { kind: 'noise', scale: s, c2, bump: .7 });
/* a jar: what is in it, a rim, a lid and two streaks of glass */
function jar(q, x, y, z, r, h, fill, lid) { q.lathe(x, y, [[r * .86, z], [r, z + .4], [r, z + h * .76], [r * .8, z + h * .84]], fill, 18); q.torus(x, y, z + h * .84, r * .8, .14, mat('#dfeae8', .08), 'z', 18); q.cyl(x, y, z + h * .85, z + h, r * .86, lid, r * .82, 18); for (const a of [-2.2, -.9]) q.tube([[x + Math.cos(a) * r * 1.02, y + Math.sin(a) * r * 1.02, z + .8], [x + Math.cos(a) * r * 1.02, y + Math.sin(a) * r * 1.02, z + h * .7]], .1, mat('#ffffff', .1)); }
/* a paper bag with a folded top; a cardboard box */
function sack(q, x, y, z, w, d, h, m) { q.box(x - w / 2, x + w / 2, y - d / 2, y + d / 2, z, z + h * .8, m, .7); q.box(x - w * .42, x + w * .42, y - d * .25, y + d * .25, z + h * .72, z + h, m, .25); q.box(x - w * .44, x + w * .44, y - d * .3, y + d * .3, z + h * .9, z + h * .98, mat('#a5825c', .7), .1); }
const carton = (q, x, y, z, w, d, h, c) => { q.box(x - w / 2, x + w / 2, y - d / 2, y + d / 2, z, z + h, mat(c, .6), .25); q.box(x - w / 2 - .02, x + w / 2 + .02, y - d / 2 - .03, y + d / 2 + .02, z + h * .74, z + h * .84, mat('#fbf4e4', .7), .05); };
function pot(q, x, y, z, r, h, c) { const m = mat(c, .25), inn = mat('#3a302c', .5); q.lathe(x, y, [[r * .85, z], [r, z + .6], [r, z + h], [r - .35, z + h], [r - .4, z + .7]], m, 24); q.cyl(x, y, z + .5, z + .7, r - .45, inn, r - .45, 20); for (const s of [-1, 1]) q.torus(x + s * r, y, z + h * .75, .7, .22, STEEL(), 'z', 12); }
const stack = (q, x, y, z, w, d, n, cs, t = .9) => { for (let i = 0; i < n; i++) q.box(x - w / 2 + (i % 2) * .2, x + w / 2 - (i % 3) * .2, y - d / 2, y + d / 2, z + i * t, z + i * t + t - .06, fabric(cs[i % cs.length], 1.6), .4); };

/* ---------- the trash ---------- */
const JUNK = {
  peel: q => { const O = grain('#f08a24', '#e07a18', 4), W = mat('#ffe3ae', .8); for (let i = 0; i < 4; i++) { const a = i * 1.7, s = q.sub(Math.cos(a) * .9, Math.sin(a) * .9, .6 + i * .2, { rz: a, ry: .7 - i * .4 }); s.se(0, 0, 0, 1.5, .85, .28, O, 1, 1, 12, 6); s.se(0, 0, .2, 1.25, .65, .16, W, 1, 1, 10, 6); } },
  wrap: q => { const P = mat('#8e3b63', .35, { kind: 'noise', scale: 3, c2: '#c4698e', bump: 1 }), F = mat('#dfe4ea', .2, { metal: .5, kind: 'noise', scale: 3, c2: '#9aa0aa', bump: 1 }); q.sub(0, 0, .7, { rz: .5, ry: .25 }).se(0, 0, 0, 2.2, 1.3, .65, P, .5, .7, 9, 6); q.sub(1.6, .5, 1, { rz: -.4, rx: .4 }).se(0, 0, 0, 1.2, .9, .4, F, .4, .6, 7, 4); },
  foil: q => { const F = mat('#e4e8ee', .18, { metal: .55, kind: 'noise', scale: 3, c2: '#8f96a2', bump: 1 }); q.se(0, 0, 1.2, 1.7, 1.5, 1.3, F, 1.2, 1.3, 9, 6); q.sub(.9, -.5, 1.9, { rz: 1, ry: .6 }).se(0, 0, 0, 1, .7, .5, F, .6, .6, 7, 4); },
  candy: q => { const F = mat('#4fa7c9', .25, { metal: .2 }); q.se(0, 0, .9, 1.1, .9, .8, F, 1, 1, 9, 6); for (const s of [-1, 1]) q.sub(s * 1.5, 0, .9, { ry: s * PI / 2 }).cyl(0, 0, -.5, .6, .15, mat('#8fd0e4', .3), .95, 9); },
  stick: q => { q.sub(0, 0, .8, { rz: .6, ry: PI / 2 - .25 }).cyl(0, 0, -2.6, 2.6, .24, mat('#f4ecd8', .7), .24, 8); q.se(.2, .3, .6, 1.3, 1, .55, mat('#d84a6a', .3, { kind: 'noise', scale: 3, c2: '#f08aa4', bump: .8 }), .8, 1, 9, 5); },
  veg: q => { const c = ['#f08a2a', '#b3762f', '#8a1f45', '#e8d9a0']; for (let i = 0; i < 6; i++) { const a = i * 2.1; q.sub(Math.cos(a) * 1.1, Math.sin(a) * .9, .35 + i * .22, { rz: a * 1.3, rx: .5 - (i % 3) * .5 }).se(0, 0, 0, 1.3, .5, .16, mat(c[i % 4], .65), .5, 1, 8, 4); } }
};
class Bin {
  constructor(box) { this.box = box; this.max = 12; this.list = []; this.at = V(box.o[0], box.o[1] - box.ext + 4, 14); this.pile = new THREE.Mesh(new THREE.BufferGeometry(), LIT.cab); this.pile.visible = false; box.g.add(this.pile); }
  get count() { return this.list.length; }
  get full() { return this.list.length >= this.max; }
  get isOpen() { return this.box.want > 0; }
  /* opened by a throw it shuts by itself; opened by hand it stays */
  open() { const b = this.box; if (!b.want || b.until) { b.set(1); b.until = b.P.C.T() + 3; } return this.isOpen; }
  add(kind) {
    const P = this.box.P, C = P.C; if (this.full) { P.say('Повний! Винеси пакет 🗑️'); return false; }
    this.list.push([JUNK[kind] ? kind : 'foil', Math.random(), Math.random()]); this.draw(); if (P.near()) { C.noise2(.14, .09, 'highpass', 2200, .8); C.noise2(.08, .12, 'lowpass', 320, 1, .05); }
    if (this.full) P.say('Повний! Винеси пакет 🗑️'); return true;
  }
  draw() {
    const was = this.pile.geometry; this.pile.geometry = make(q => this.list.forEach(([k, a, b], i) => { const col = [0, 2, 1][i % 3], lay = Math.floor(i / 3); JUNK[k](q.sub((col - 1) * 3.4 + (a - .5) * 1.4, 5.2 + [-2, .4, 2.1][(i * 2 + lay) % 3] + (b - .5), 3.3 + lay * 2 + a * .7, { rz: a * 6.3, rx: (b - .5) * .5, sc: 1.15 })); })).geometry; was.dispose(); this.pile.visible = this.list.length > 0;
  }
  empty() { this.list.length = 0; this.draw(); }
}
/* a tied bag: a plump bottom, a gathered neck, two ears of the knot. Its middle is at 0 */
export const bagMesh = () => make(q => { const B = mat('#4f6f62', .32, { kind: 'noise', scale: 3, c2: '#3f5a50', bump: 1 }); q.lathe(0, 0, [[2.6, -5], [4.8, -4], [5.4, -1.4], [4.6, 1.4], [2.2, 3.2], [.8, 4], [1.3, 4.8]], B, 18); q.ball(0, 0, 4.4, 1.1, B, 10); for (const s of [-1, 1]) q.limb([[0, 0, 4.6], [s * 1.5, 0, 5.8], [s * 2.8, 0, 5.2]], [.7, .5, .2], B); q.torus(0, 0, 3.9, 1.1, .28, mat('#e8b45a', .5), 'z', 14); });

/* the hand that carries it by the neck; the arm goes down to the right, past the bag (frame of the bag: x right, z up, y away from the eyes) */
const bagHand = () => make(q => { const S = mat('#eebb9a', .55, { emit: .04 }), W = fabric('#b9606e', 2.4); q.se(.5, -1.5, 4, 1.25, 1.05, 1.05, S); for (let i = 0; i < 4; i++) q.limb([[1.3, -.9 + i * .1, 4.7 - i * .55], [.5, 1.25, 4.6 - i * .55], [-.9, .9, 4.5 - i * .5], [-1.2, -.1, 4.5 - i * .5]], [.46, .44, .38, .3], S); q.limb([[-.2, -1.9, 4.5], [-1, -1.5, 4.9], [-1.2, -.6, 5]], [.48, .42, .32], S); q.limb([[.9, -2, 3.8], [1.9, -4.2, 3.3]], [.85, .95], S); q.limb([[1.6, -3.6, 3.4], [3.4, -7.6, 2.4], [6, -13, 0]], [1.25, 1.45, 1.9], W); });

/* ---------- one front: a door, a drawer or the pull-out bin ---------- */
class Box {
  constructor(P, o) {
    Object.assign(this, { P, k: 0, v: 0, want: 0, until: 0, things: [] }, o); this.g = new THREE.Group(); this.g.position.set(this.o[0], this.o[1], 0); this.g.rotation.z = this.rz || 0; this.g.visible = false; P.root.add(this.g);
    this.co = Math.cos(this.rz || 0); this.si = Math.sin(this.rz || 0); this.out = 0;
    const s = () => { const q = P.C.solidBox(0, 0, 0, 0); q.dyn = 1; q.off = true; q.low = 15; return q; };
    this.solid = s(); this.discs = this.type === 'door' ? [3, 6.5, 10, 13.4].map(d => { const q = P.C.solidDisc(0, 0, .7); q.dyn = 1; q.off = true; q.low = 15; q.d = d; return q; }) : [];
  }
  /* a point of the section in the room, at the place where it is when shut */
  at(x, y, z = 0) { return V(this.o[0] + x * this.co - y * this.si, this.o[1] + x * this.si + y * this.co, z); }
  rect(x0, x1, y0, y1, z0, z1) { const a = this.at(x0, y0), b = this.at(x1, y1); return [Math.min(a.x, b.x), Math.max(a.x, b.x), Math.min(a.y, b.y), Math.max(a.y, b.y), z0, z1]; }
  get isOpen() { return this.want > 0; }
  set(v, quiet) {
    const { C } = this.P; if (!!v === !!this.want) return; if (v && this.P.someone(this, 8)) { if (!quiet) this.P.say(pick(['Тут стоять люди, зачекай трішки 🙂', 'Ой, зачеплю когось! Хай пройдуть 🙂']), V(this.o[0], this.o[1] - 6, 22)); return; } this.want = v ? 1 : 0; this.until = 0;
    if (v) { if (this.pair && this.pair.want) this.pair.set(0, true); for (const b of this.against || []) b.set(0, true); if (this.onOpen) this.onOpen(); }
    if (!quiet) { if (v) { C.noise2(.3, .07, 'bandpass', 620, 2, 0, 900); C.tone(150, .18, 'triangle', .04, 0, 210); } else C.noise2(.22, .06, 'bandpass', 700, 2, 0, 420); }
  }
  tick(dt) {
    const { P } = this, { C } = P, { me } = C;
    if (this.want && (Math.hypot(me.x - this.o[0], me.y - this.o[1]) > FAR && !(this.until > C.T()) || me.up) && !(P.keep && P.keep(this))) this.set(0, me.up);
    if (this.until && C.T() > this.until) this.set(0);
    if (this.want && P.someone(this)) this.set(0);   // people shut what stands open in their way
    if (!this.want && !this.k && !this.v) return;
    /* a light spring; it knocks softly when it comes home */
    const n = Math.ceil(dt / .016); for (let i = 0; i < n; i++) { const h = dt / n; this.v += ((this.want - this.k) * 130 - this.v * 17) * h; this.k += this.v * h; }
    if (this.k <= 0 && !this.want) { this.k = 0; this.v = 0; if (P.near()) { C.noise2(.07, .16, 'lowpass', 260, 1); C.tone(120, .08, 'sine', .08, 0, 70); } }
    const k = this.k, door = this.type === 'door';
    this.g.visible = k > 0 || !!this.want;
    let out = 0;
    if (door) {
      const a = DOOR * Math.min(1.02, k); this.door.rotation.z = -a; out = this.ext * sm((k - .55) / .45); this.tray.position.y = -out;
      for (const q of this.discs) { q.off = k < .05; q.x = this.hx + Math.cos(a) * q.d; q.y = this.hy - Math.sin(a) * q.d; }
      this.front.visible = k > 0; this.tray.visible = k > 0;
    } else { out = this.ext * cl(k, 0, 1.04); this.g.position.set(this.o[0] + out * this.si, this.o[1] - out * this.co, 0); this.front.position.set(out * this.si, -out * this.co, 0); this.front.visible = k > 0; }
    this.out = out;
    const s = this.solid; s.off = out < .4; if (!s.off) { const w = this.w / 2 - (door ? 1 : 0), r = this.rect(-w, w, -out - 1.6, -.4, 0, 0); [s.x0, s.x1, s.y0, s.y1] = r; }
    if (this.was !== (k > 0)) { this.was = k > 0; P.merge(this.src); }
  }
}

export class Cupboards {
  constructor(K) {
    this.K = K; const C = this.C = K.C, { N } = C; this.root = K.put(new THREE.Group()); this.root.name = 'шафки'; this.list = []; this.srcs = []; this.jobs = [];
    this.left(); this.right(); this.chest(); this.bench(); paint(); if (document.fonts) document.fonts.load('700 30px Rubik').then(paint, () => { });
    for (const s of this.srcs) this.merge(s);
    /* an open door leans over the front on its left: only one of the two is open at a time */
    { const by = n => this.list.find(b => b.name === n), pair = (a, ...L) => { for (const b of L) { (a.against ||= []).push(b); (b.against ||= []).push(a); } }; pair(by('Під мийкою'), by('Шухляда з дрібницями'), by('Шухляда пекаря')); pair(by('Шафка з крупами'), by('Шухляда зі смаколиками'), by('Шухляда з приборами')); pair(by('Шафка з пластівцями й чаєм'), by('Шафка з крупами')); }
    this.bin = new Bin(this.binBox); this.bagIt = null;
  }
  say(t, p) { const at = p || this.spot || V(-250, -60, 24); this.K.say('cup', at.x, at.y, at.z)(t); }
  near() { const m = this.C.me; return !m.up && m.x < -125 && m.x > -340 && m.y < -40 && m.y > -240; }

  /* ---------- the fronts, cut out of the baked meshes ---------- */
  src(o) { const s = { o, parts: [] }; this.srcs.push(s); return s; }
  /* the baked front inside box; while it is shut it is drawn together with the others, in one mesh */
  cut(src, box) { const m = cutOut(src.o, box); m.visible = false; this.root.add(m); return m; }
  merge(s) {
    if (!s.parts.every(b => b.front)) return;
    if (!s.all) { const L = s.parts.map(b => b.front.userData.mesh || b.front), g = new THREE.BufferGeometry(); let n = 0; s.ix = L.map(m => { const a = Array.from(m.geometry.index.array, i => i + n); n += m.geometry.attributes.position.count; return a; });
      for (const k in L[0].geometry.attributes) { const A = L[0].geometry.attributes[k], D = new A.array.constructor(n * A.itemSize); let at = 0; for (const m of L) { const a = m.geometry.attributes[k].array; D.set(a, at); at += a.length; } g.setAttribute(k, new THREE.BufferAttribute(D, A.itemSize, A.normalized)); }
      const total = s.ix.reduce((a, q) => a + q.length, 0); g.setIndex(new THREE.BufferAttribute(new Uint32Array(total), 1)); s.all = new THREE.Mesh(g, L[0].material); s.all.noShadow = true; this.root.add(s.all); g.computeBoundingSphere(); }
    const I = s.all.geometry.index; let at = 0; s.parts.forEach((b, i) => { if (b.k > 0) return; I.array.set(s.ix[i], at); at += s.ix[i].length; }); s.all.geometry.setDrawRange(0, at); I.needsUpdate = true; s.all.visible = at > 0;
  }
  add(o) {
    const b = new Box(this, o); this.list.push(b); b.src.parts.push(b); const { C } = this;
    const front = this.cut(b.src, b.cut);
    if (b.type === 'door') { /* it turns round its left edge; a plain panel covers its back */
      b.hx = b.cut[0] + .02; b.hy = -59.6; const hinge = new THREE.Group(); hinge.position.set(b.hx, b.hy, 0); const body = new THREE.Group(); body.position.set(-b.hx, -b.hy, 0); front.visible = true; const back = make(q => { q.box(b.cut[0] + .5, b.cut[1] - .5, -59.14, -58.8, b.cut[4] + .5, b.cut[5] - .5, mat('#d9ccb6', .6), .12); for (const z of [b.cut[4] + 2, b.cut[5] - 2]) q.box(b.cut[0] + .2, b.cut[0] + 1.4, -58.85, -58.5, z - .5, z + .5, STEEL(), .1); }); back.material = LIT.cab; body.add(front, back); hinge.add(body); this.root.add(hinge); body.visible = false; body.userData.mesh = front; b.front = body; b.door = hinge;
    } else b.front = front;
    const mit = LIT[b.lit || 'cab'], w = b.w / 2;
    /* the walls of the hole: they stay when the drawer goes out. No ceiling: nobody can look up in here. lo = [left, right] heights where the bowl of the sink is above */
    if (b.liner) { const hole = make(q => { const c = mat(b.lit === 'bench' ? '#8a6a4c' : b.lit === 'chest' ? '#7a5438' : '#cdbb9d', .7), [z0, z1, depth] = b.liner, lo = b.low || []; q.box(-w, w, .1, depth, z0, z0 + .15, c, .04); q.box(-w, w, depth - .3, depth, z0, z1, c, .04); q.box(-w, -w + .2, .1, depth, z0, lo[0] || z1, c, .04); q.box(w - .2, w, .1, depth, z0, lo[1] || z1, c, .04); if (b.extra) b.extra(q); }); hole.material = mit; const h = new THREE.Group(); h.position.copy(b.g.position); h.rotation.z = b.g.rotation.z; h.add(hole); h.visible = false; this.root.add(h); b.hole = h; }
    if (b.type === 'door') { b.tray = new THREE.Group(); b.g.add(b.tray); }
    const hold = b.tray || b.g;
    if (b.build) { const labels = [], o = make(q => b.build(q, (...a) => labels.push(a), hold)); o.material = mit; hold.add(o); if (labels.length) hold.add(cards(labels)); }
    this.hits(b); return b;
  }
  hits(b) {
    const { C } = this, shut = () => b.type === 'bin' ? b.rect(-b.w / 2 + .2, b.w / 2 - .2, -1.6, .2, b.cut[4], b.cut[5]) : b.rect(...b.face), toggle = () => b.set(!b.want);
    const verb = () => [b.want ? 'зачинити' : 'відчинити', toggle];
    if (b.type === 'bin') return C.hit({ kit: 1, box: () => b.out > 1 ? b.rect(-b.w / 2 + .6, b.w / 2 - .6, -b.out - 1, -1, 2.2, 14) : shut(), name: 'Смітник', e: () => { const it = C.hand.it; if (it && it.trash) return ['викинути', () => this.toss()]; const T = this.K.treats; if (!it && T && T.pocket.length && !this.bin.full) return ['викинути з кишені', () => T.dumpPocket()]; return verb(); }, f: () => this.bin.count && !C.hand.it ? ['зав’язати пакет', () => this.tie()] : null });
    const moved = () => { const f = b.face; if (b.type === 'drawer') return b.rect(f[0], f[1], f[2] - b.out, f[3] - b.out, f[4], f[5]); return b.k > .6 ? [b.hx - 3, b.hx + .8, b.hy - 15, b.hy - 1, b.cut[4], b.cut[5]] : b.rect(...f); };
    this.hit({ kit: 1, box: () => b.k > .5 ? moved() : shut(), name: b.name, e: verb });
    /* looking past the things into the depth: shut it from there */
    if (b.liner) { const [z0, z1, depth] = b.liner; this.hit({ kit: 1, box: () => b.rect(-b.w / 2, b.w / 2, depth - .8, depth, z0, b.type === 'drawer' ? b.cut[5] : z1), name: b.name, when: () => b.k > .5 && !(b.pair && b.pair.want), e: ['зачинити', toggle] }); }
  }
  /* a named thing inside: box in the frame of the section, what E (and F) do */
  thing(b, name, box, verb, react, f) {
    const at = () => b.rect(box[0], box[1], box[2] - b.out, box[3] - b.out, box[4], box[5]), mid = () => { const q = at(); return V((q[0] + q[1]) / 2, (q[2] + q[3]) / 2, q[5] + 5); };
    const go = fn => () => { this.spot = mid(); fn(this.spot); };
    this.hit({ kit: 1, box: at, name, when: () => b.k > .9, e: [verb, go(react)], f: f ? [f[0], go(f[1])] : null });
  }
  rustle(t) { const C = this.C; return () => { C.noise2(.25, .09, 'highpass', 2600, .8); C.noise2(.2, .07, 'bandpass', 1500, 1.5, .16); this.say(pick(t)); }; }
  clink(t) { const C = this.C; return () => { for (let i = 0; i < 3; i++) C.after(i * .09, () => C.sfx.glass()); this.say(pick(t)); }; }
  soft(t) { const C = this.C; return () => { C.sfx.swoosh(); this.say(pick(t)); }; }

  /* ---------- left of the stove ---------- */
  left() {
    const { C } = this, src = this.cab = this.src(C.N.kcab), self = this;
    const sec = (u, v, o) => this.add({ src, o: [(u + v) / 2, KY], w: v - u - .1, cut: [u + .14, v - .14, -61, -59.05, 2.3, 13.82], face: [-(v - u) / 2 + .2, (v - u) / 2 - .2, -1.6, .2, 2.4, 13.7], type: 'door', ext: 8, liner: [2.25, 13.9, 12.7], ...o });
    const tray = (q, w) => { const c = WOOD(); q.box(-w, w, .5, 11.5, 2.55, 3, c, .15); for (const s of [-1, 1]) q.box(s * w - .2, s * w + .2, .5, 11.5, 2.9, 3.9, c, .15); q.box(-w, w, .4, .8, 2.9, 3.6, c, .15); q.box(-w, w, 11.1, 11.5, 2.9, 4.2, c, .15); };
    /* pots and a pan */
    const pots = sec(-322, -307, { name: 'Шафка з каструлями', build: (q, L) => { tray(q, 6.4); pot(q, -2.6, 7.4, 3, 3.3, 4.6, '#c8323f'); q.lathe(-2.6, 7.4, [[3.35, 7.6], [2.6, 8.4], [.4, 8.9]], mat('#c8323f', .25), 24); q.ball(-2.6, 7.4, 9.3, .6, GOLD(), 10); pot(q, 3.1, 8, 3, 2.7, 3.4, '#8fa88c'); pot(q, 3.1, 8, 3.8, 2.3, 3.2, '#e9dfcd'); const D = mat('#2b2a2e', .35, { metal: .3 }); q.lathe(1.2, 3.3, [[2.5, 3.05], [3, 4.3], [2.75, 4.3], [2.4, 3.4]], D, 26); q.cyl(1.2, 3.3, 3.1, 3.45, 2.4, D, 2.4, 24); q.limb([[-1.4, 3.1, 4], [-3.6, 2.4, 4.2], [-5.6, 1.8, 4.2]], [.45, .6, .65], mat('#6a4228', .55)); } });
    this.thing(pots, 'Каструлі', [-5.6, .2, 4.6, 10.6, 3, 9.8], 'дзенькнути кришкою', this.clink(['Бом! Борщова на місці 🍲', 'Ця — тільки для борщу. Не обговорюється']));
    this.thing(pots, 'Сковорідка', [-5.6, 4.2, .6, 5, 3, 4.6], 'зважити в руці', this.clink(['Млинці самі себе не спечуть 🥞', 'Важка! Антипригарна й антидедлайнова']));
    /* under the sink */
    const sink = sec(-292, -277, { name: 'Під мийкою', low: [7.6, 0], extra: q => { const P = mat('#dfe2e6', .3, { metal: .3 }); q.tube([[1 - 6.5, 6, 7.9], [-5.5, 6, 6], [-5.5, 6, 4.4], [-5.5, 7.6, 4.4], [-5.5, 8.6, 5.8], [-5.5, 12.6, 5.8]], .55, P, { seg: 20 }); q.torus(-5.5, 6, 6.6, .65, .2, STEEL(), 'z', 14); }, build: (q, L) => { tray(q, 5.6);
      for (const [x, c, h, t] of [[-3, '#3f9e8f', 3.6, 'ДЛЯ ПОСУДУ'], [.3, '#e0a23a', 4, 'ДЛЯ ПЛИТИ'], [3.5, '#7a6fc0', 3.2, 'ДЛЯ СКЛА']]) { q.lathe(x, 6.4, [[1.3, 3], [1.5, 3.5], [1.5, 3 + h * .7], [.6, 3 + h]], mat(c, .25), 18); q.cyl(x, 6.4, 3 + h, 3.9 + h, .6, mat('#f4f1ea', .4), .5, 12); L(t, x, 4.82, 4.9, 2.9); }
      for (let i = 0; i < 3; i++) { q.box(-4.4, -.8, 1, 3.4, 3 + i * .95, 3.6 + i * .95, grain(['#f2cf5a', '#f08fa8', '#f2cf5a'][i], '#d9a840', 8), .3); q.box(-4.4, -.8, 1, 3.4, 3.6 + i * .95, 3.92 + i * .95, mat('#4f8f66', .9), .1); }
      for (let i = 0; i < 4; i++) q.tube([[1.2, 1.4 + i * .5, 3.5 + i * .2], [2.8, 2.2 + i * .2, 3.8 + i * .2], [4.6, 1.3 + i * .5, 3.4 + i * .25]], [.45, .7, .4], fabric('#8fb8d8', 2)); } });
    this.thing(sink, 'Миючі засоби', [-4.6, 5, 4.8, 8, 3, 8], 'понюхати', this.soft(['Пахне лимоном і чистою совістю 🍋', 'Не нюхай надто завзято 🫧']));
    this.thing(sink, 'Губки', [-4.6, -.6, .9, 3.6, 3, 6], 'стиснути', () => { C.tone(500, .1, 'sine', .05, 0, 300); this.say(pick(['Пшш… суха. Ніхто не мив посуд 🧽', 'Жовта, рожева, жовта. Порядок!'])); });
    /* the pull-out bin, beside the stove */
    this.binBox = this.add({ src, o: [-269.5, KY], w: 14.9, cut: [-276.86, -262.14, -61, -59.05, 2.3, 13.82], face: [-7.3, 7.3, -1.6, .2, 2.4, 13.7], type: 'bin', name: 'Смітник', ext: 10.5, liner: [2.25, 13.9, 12.7], build: q => { const B = mat('#6f8668', .4), G = mat('#e6e2d6', .35, { kind: 'noise', scale: 3, c2: '#cfcabc', bump: .9 }), w = 5.8;
      q.box(-w, w, .3, 10.4, 2.6, 3.1, B, .15); for (const s of [-1, 1]) q.box(s * w - .3, s * w + .3, .3, 10.4, 2.8, 10.6, B, .25); q.box(-w, w, .3, .9, 2.8, 10.6, B, .25); q.box(-w, w, 9.8, 10.4, 2.8, 10.6, B, .25);
      /* the bag: its inner sides and the turned over edge */
      for (const s of [-1, 1]) q.box(s * (w - .38) - .08, s * (w - .38) + .08, .95, 9.75, 3.1, 10.7, G, .03); for (const y of [.98, 9.72]) q.box(-w + .4, w - .4, y - .08, y + .08, 3.1, 10.7, G, .03); q.box(-w + .4, w - .4, 1, 9.7, 3.1, 3.2, G, .02);
      q.tube([[-w, .6, 10.8], [w, .6, 10.8], [w, 10.1, 10.8], [-w, 10.1, 10.8]], .34, G, { closed: true, seg: 40, ring: 7 });
      for (const s of [-1, 1]) q.box(s * 6.6 - .15, s * 6.6 + .15, .1, 10.4, 3, 3.8, STEEL(), .05); } });
  }

  /* ---------- right of the stove ---------- */
  right() {
    const { C } = this, src = this.cab;
    const sec = (u, v, o) => this.add({ src, o: [(u + v) / 2, KY], w: v - u - .1, cut: [u + .14, v - .14, -61, -59.05, 2.3, 13.82], face: [-(v - u) / 2 + .2, (v - u) / 2 - .2, -1.6, .2, 2.4, 13.7], type: 'door', ext: 8, liner: [2.25, 13.9, 12.7], ...o });
    const tray = (q, w, c = WOOD()) => { q.box(-w, w, .5, 11.5, 2.55, 3, c, .15); for (const s of [-1, 1]) q.box(s * w - .2, s * w + .2, .5, 11.5, 2.9, 3.9, c, .15); q.box(-w, w, .4, .8, 2.9, 3.6, c, .15); q.box(-w, w, 11.1, 11.5, 2.9, 4.2, c, .15); };
    /* the vegetable crate, under the chopping board */
    const veg = this.vegBox = sec(-240, -223.5, { name: 'Ящик з овочами', build: (q, L) => { const W = WOOD(); tray(q, 7); for (const z of [4.6, 6]) { for (const s of [-1, 1]) q.box(s * 7 - .2, s * 7 + .2, .5, 11.5, z - .4, z + .4, W, .12); q.box(-7, 7, .45, .85, z - .4, z + .4, W, .12); } for (const x of [-7, -2.4, 2.4, 7]) q.box(x - .25, x + .25, .4, .9, 2.8, 6.4, W, .1); for (const x of [-2.4, 2.4]) q.box(x - .15, x + .15, .9, 11, 3, 5.6, W, .1);
      const P = grain('#c9a06a', '#a87f4c', 5), R = grain('#f08a2a', '#e07418', 5), B = grain('#8a1f45', '#6a1434', 4), O = grain('#d9973f', '#b97a2a', 3), G = mat('#5f9a4a', .55), RED = mat('#d2303f', .22), YEL = mat('#f2b632', .22), CU = grain('#4f8a3a', '#3a6e2c', 6);
      for (const [x, y, z, a] of [[-5.3, 2.6, 4.5, 0], [-3.9, 4.3, 4.4, 1], [-5.4, 5.6, 4.6, 2], [-4.1, 2.2, 5.9, .5]]) q.sub(x, y, z, { rz: a, rx: a * .3 }).se(0, 0, 0, 1.5, 1.15, 1.1, P, 1, 1, 14, 9);
      for (let i = 0; i < 4; i++) { const x = -1.4 + i * .95, z = 3.9 + (i % 2) * 1.1; q.sub(x, 4, z, { rx: PI / 2, rz: (i - 1.5) * .08 }).lathe(0, 0, [[.08, -3], [.55, .6], [.66, 2.4], [.35, 2.8]], R, 12); for (const s of [-1, 1]) q.limb([[x, 1.3, z], [x + s * .5, .9, z + 1.1], [x + s * 1, 1, z + 1.7]], [.2, .15, .06], G); }
      for (const [x, y, z] of [[3.9, 2.4, 4.5], [5.5, 4.2, 4.4], [4, 5.4, 5.3]]) { q.se(x, y, z, 1.3, 1.3, 1.15, B, 1, 1, 16, 10); q.limb([[x, y, z + 1], [x + .2, y - .3, z + 2.3]], [.22, .08], G); q.limb([[x, y, z - 1], [x - .4, y - .6, z - 1.3]], [.14, .04], B); }
      for (const [x, y] of [[-5.2, 9], [-3.7, 8.4], [-4.4, 10]]) { q.se(x, y, 4.6, 1.25, 1.25, 1.2, O, 1, 1, 14, 9); q.cyl(x, y, 5.7, 6.5, .28, mat('#e9d9a8', .8), .08, 7); }
      for (const [x, y, c] of [[-.9, 9.2, RED], [1.2, 9.6, YEL]]) { for (const [a, b] of [[-.4, 0], [.4, .1], [0, -.4]]) q.se(x + a, y + b, 4.8, .9, .9, 1.45, c, .8, 1, 12, 9); q.limb([[x, y, 6], [x + .3, y - .1, 7]], [.25, .16], G); }
      for (let i = 0; i < 3; i++) q.limb([[3.2 + i * 1.5, 7, 4 + (i % 2) * .8], [3.5 + i * 1.5, 9, 4.3 + (i % 2) * .8], [3.3 + i * 1.5, 10.6, 4.1 + (i % 2) * .8]], [.55, .75, .5], CU);
      L('ОВОЧІ', 0, .38, 4.6, 5.4); } });
    for (const [n, x0, x1, t] of [['Картопля', -6.6, -2.6, ['Бабусина, з городу 🥔', 'Картопля мріє про деруни']], ['Морква', -2.3, 2.3, ['Хрум! Зайчик схвалює 🥕', 'Морква росте вниз, а настрій угору']], ['Буряк', 2.6, 6.6, ['Без буряка борщу не буде ❤️', 'Буряк фарбує все. Особливо фартух']]]) this.thing(veg, n, [x0, x1, .8, 6.6, 3, 7], 'помацати', this.soft(t));
    this.thing(veg, 'Цибуля', [-6.6, -2.6, 7.2, 11, 3, 7], 'понюхати', this.soft(['Ой, очі! 🧅', 'Плачемо всією командою']));
    this.thing(veg, 'Перець і огірки', [-2.2, 6.8, 6.8, 11, 3, 7.4], 'вибрати', this.soft(['Огірочок хрусткий 🥒', 'Червоний чи жовтий? Обидва!']));
    /* pantry: jars and packets */
    const names = (b, L, list, verb, how) => list.forEach(([n, x, y, t]) => this.thing(b, n, [x - 2.2, x + 2.2, y - 2.2, y + 2.2, 3, 11], verb, how(t)));
    const dry = sec(-207, -190.5, { name: 'Шафка з крупами', build: (q, L) => { tray(q, 7);
      jar(q, -4.6, 3.2, 3, 2.1, 5.4, grain('#9a6232', '#6e421e', 14), mat('#c8323f', .3)); L('ГРЕЧКА', -4.6, 1.06, 5.4, 3.9);
      jar(q, 0, 3.2, 3, 2.1, 5.4, grain('#f6f0dc', '#d8d0b6', 14), mat('#8fa88c', .3)); L('РИС', 0, 1.06, 5.4, 3.9);
      jar(q, 4.6, 3.2, 3, 2.1, 5.4, grain('#ffffff', '#dfe6ee', 18), GOLD()); L('ЦУКОР', 4.6, 1.06, 5.4, 3.9);
      sack(q, -4.6, 8.4, 3, 4.2, 3, 8.6, mat('#efe3c6', .8)); L('БОРОШНО', -4.6, 6.86, 7.4, 4);
      carton(q, 0, 8.4, 3, 3.8, 2.6, 7.6, '#5b86c0'); L('СІЛЬ', 0, 7.04, 7.4, 3.6);
      jar(q, 4.6, 8.4, 3, 2, 8.6, mat('#e9c46a', .5), WOOD()); for (let i = 0; i < 11; i++) { const a = PI * (1 + i / 10); q.tube([[4.6 + Math.cos(a) * 2.04, 8.4 + Math.sin(a) * 2.04, 3.5], [4.6 + Math.cos(a) * 2.04, 8.4 + Math.sin(a) * 2.04, 9.3]], .16, mat('#f6d98a', .5)); } L('МАКАРОНИ', 4.6, 6.24, 7.2, 4); } });
    names(dry, 0, [['Гречка', -4.6, 3.2, ['Шшурх. Гречка — королева 👑', 'Гречка. Стратегічний запас']], ['Рис', 0, 3.2, ['Шурх-шурх. На плов вистачить 🍚']], ['Цукор', 4.6, 3.2, ['Солоденько шурхоче 🍬', 'Ложечку в чай. Ну дві']], ['Борошно', -4.6, 8.4, ['Пуф! Весь ніс білий ☁️', 'На пампушки! 🧄']], ['Сіль', 0, 8.4, ['Не розсип, бо посваримось 🧂']], ['Макарони', 4.6, 8.4, ['Торохтять. Вечеря на 10 хвилин 🍝']]], 'струсити', t => this.rustle(t));
    const sweet = sec(-190.5, -174, { name: 'Шафка з пластівцями й чаєм', build: (q, L) => { tray(q, 7);
      jar(q, -4.6, 3.2, 3, 2.1, 5, mat('#e99a12', .12, { emit: .12 }), grain('#f6e3b0', '#d9bc78', 3)); L('МЕД', -4.6, 1.06, 5.2, 3.8);
      jar(q, 0, 3.2, 3, 2.1, 5, grain('#a01c3c', '#701028', 6), fabric('#d2574a', 3)); q.torus(0, 3.2, 7.6, 1.9, .14, mat('#c9a06a', .7), 'z', 20); L('ВАРЕННЯ', 0, 1.06, 5.2, 4);
      carton(q, 4.6, 3.2, 3, 4.2, 3.2, 4.6, '#5f8a62'); L('ЧАЙ', 4.6, 1.56, 5.2, 3.6); for (let i = 0; i < 3; i++) q.box(3.2 + i * 1, 4 + i * 1, 2.4, 4, 7.3, 8.2 + (i % 2) * .4, mat(['#f4ecd8', '#e8b45a', '#f4ecd8'][i], .8), .08);
      carton(q, -3.3, 8.6, 3, 6, 2.8, 8.8, '#e0a23a'); L('ПЛАСТІВЦІ', -3.3, 7.1, 8.4, 5.6); for (const [x, z] of [[-4.6, 5.4], [-3, 4.6], [-1.8, 5.6], [-3.6, 6.2]]) q.torus(x, 7.15, z, .55, .26, mat('#c9822e', .6), 'y', 12);
      carton(q, 3.6, 8.6, 3, 5.6, 2.8, 8, '#7a6fc0'); L('МЮСЛІ', 3.6, 7.1, 8, 5); for (let i = 0; i < 9; i++) q.ball(2 + (i * 1.3) % 3.4, 7.15, 4.4 + (i * .7) % 2, .42, mat(['#c98f4e', '#d2303f', '#f2cf5a'][i % 3], .6), 8); } });
    names(sweet, 0, [['Мед', -4.6, 3.2, ['Липне до пальців і до серця 🍯']], ['Варення', 0, 3.2, ['Вишневе. Бабусине, не чіпати… хіба ложечку 🍒']], ['Чай', 4.6, 3.2, ['Ромашка, мʼята й «для нервів перед релізом» 🍵']], ['Пластівці', -3.3, 8.6, ['Торох-торох! Сніданок чемпіонів 🥣', 'Пластівці на вечерю теж рахуються']], ['Мюслі', 3.6, 8.6, ['Корисні. Бо фіолетові 💜']]], 'струсити', t => this.rustle(t));

    /* ---------- drawers ---------- */
    const drawers = (u, v, top, bot) => {
      const w = v - u, cx = (u + v) / 2, box = (q, a, b, z, h) => { const c = PALE(); q.box(a, b, .1, 9.4, z, z + .35, c, .08); for (const x of [a, b - .35]) q.box(x, x + .35, .1, 9.4, z + .2, z + h, c, .1); q.box(a, b, 9, 9.4, z + .2, z + h, c, .1); };
      const one = (o, z0, z1) => this.add({ src, o: [cx, KY], w: w - .1, type: 'drawer', ext: 10, cut: [u + .14, v - .14, -61, -59.05, z0, z1], face: [-w / 2 + .2, w / 2 - .2, -.4, .4, z0 + (z0 > 5 ? 1 : .1), z1 - (z0 > 5 ? .1 : 1)], name: o.name, build: (q, L, g) => { const a = -w / 2 + .7, b = w / 2 - .7; box(q, a, b, z0 + .3, z1 > 9 ? 3 : 2.8); o.build(q, L, g, z0 + .65, a, b); }, ...o.more });
      const lo = one(bot, 2.3, 7.98), hi = one(top, 7.98, 13.82); lo.pair = hi; hi.pair = lo; lo.liner = null;
      return [hi, lo];
    };
    const wall = (lo) => ({ liner: [2.25, 13.9, 12.7], low: lo });
    /* by the sink: towels and odds, then what one bakes with */
    const [odd, bake] = drawers(-307, -292,
      { name: 'Шухляда з дрібницями', more: { lit: 'sink' }, build: (q, L, g, z, a, b) => { stack(q, a + 1.6, 5.4, z, 2.8, 6, 3, ['#d2574a', '#f4ecd8', '#8fa88c'], .7); q.box(a + 3.4, a + 6, 2.8, 8, z, z + .8, fabric('#e0a23a', 2.6), .35); q.torus(a + 4.7, 8.25, z + .4, .55, .14, fabric('#8a3a2a', 2), 'z', 12); q.torus(b - 1.4, 7, z + .55, .85, .45, mat('#e8d8b0', .3), 'z', 18); } },
      { name: 'Шухляда пекаря', build: (q, L, g, z, a, b) => { const W = mat('#d9a86a', .5, { kind: 'woodx', scale: 8 }); q.sub(0, 6.8, z + 1, { ry: PI / 2 }).cyl(0, 0, -3.8, 3.8, 1, W, 1, 18); for (const s of [-1, 1]) q.sub(s * 4.9, 6.8, z + 1, { ry: PI / 2 }).cyl(0, 0, -1.1, 1.1, .45, mat('#8a5c36', .5), .45, 10); const M = STEEL(); const star = (x, y, r) => q.tube(Array.from({ length: 10 }, (_, i) => { const t = i / 10 * 2 * PI + PI / 2, k = i % 2 ? r * .48 : r; return [x + Math.cos(t) * k, y + Math.sin(t) * k, z + .5]; }), .22, M, { closed: true, seg: 40 }); star(-4.2, 2.4, 1.7); q.torus(0, 2.4, z + .5, 1.4, .22, mat('#d98a5a', .25, { metal: .4 }), 'z', 20); q.tube([[4.2, 1, z + .5], [5.6, 2.6, z + .5], [5.2, 3.8, z + .5], [4.2, 3, z + .5], [3.2, 3.8, z + .5], [2.8, 2.6, z + .5]], .22, GOLD(), { closed: true, seg: 30 }); } });
    /* a casing round the bowl: its raw underside is not for looking at */
    Object.assign(odd, wall([0, 7.6]), { extra: (q, c, w, d) => { q.box(1.2, w + .25, 2.25, 2.4, 7.5, 13.9, c, .04); q.box(w - .2, w + .25, .1, 2.4, 7.5, 13.9, c, .04); q.box(1.2, 1.35, 2.25, d, 7.5, 13.9, c, .04); q.box(1.2, w + .25, 2.25, d, 7.5, 7.65, c, .04); } }); this.hole(odd);
    this.thing(odd, 'Рушники', [-6.8, -3.6, 2.4, 8.4, 8.6, 11.2], 'погладити', this.soft(['Мʼякенькі, щойно з прання 🧺']));
    this.thing(odd, 'Прихватка', [-3.4, -.8, 2.8, 8.8, 8.6, 9.8], 'приміряти', this.soft(['Тепер гаряче не страшне 🧤']));
    this.thing(odd, 'Скотч', [4.1, 6.7, 5.8, 8.4, 8.6, 10], 'клац', () => { C.noise2(.35, .12, 'highpass', 3000, 2); this.say(pick(['Трррр! Скотч лагодить усе 📦'])); });
    /* the rubber duck: it squeaks and squashes */
    const duck = this.duck = make(q => { const Y = mat('#ffd23a', .2), O = mat('#f07a2a', .35); q.se(0, 0, .9, 1.5, 1.15, .95, Y, 1, 1, 18, 12); q.limb([[1, 0, 1.1], [1.8, 0, 1.9]], [.6, .15], Y); q.ball(-.5, 0, 2.3, .95, Y, 16); q.se(-1.4, 0, 2.15, .55, .42, .2, O, 1, 1, 10, 6); for (const s of [-1, 1]) { q.ball(-1.15, s * .5, 2.6, .17, mat('#1a1418', .2), 8); q.se(.2, s * 1.08, 1.1, .85, .2, .5, Y, 1, 1, 10, 6); } }); duck.material = LIT.sink; duck.position.set(2.7, 3.9, 8.63); duck.rotation.z = .5; odd.g.add(duck);
    const squeak = () => { C.tone(1500, .13, 'square', .05, 0, 2100); C.tone(1900, .18, 'triangle', .09, .14, 1100); this.wob = C.T(); this.say(pick(['Пі-і-і! 🦆', 'Пік! Качка проти спільної мийки', 'Кря. Тобто пі! 🦆'])); };
    this.thing(odd, 'Гумова качка', [.8, 4.6, 2.3, 5.7, 8.6, 11.8], 'пискнути', squeak, ['пискнути', squeak]);
    this.thing(bake, 'Качалка', [-6, 6, 5.6, 8, 2.9, 5.2], 'покатати', this.soft(['Тісто тремтить від страху 🥖', 'Інструмент переговорів']));
    this.thing(bake, 'Формочки для печива', [-6, 6, .7, 4.4, 2.9, 4], 'передзвонити', this.clink(['Зірочка, кружечок і… щось квіткове ⭐', 'На Новий рік — тільки зірочки!']));
    /* by the board: the sweets, and the cutlery under them */
    const [candy, cut] = drawers(-223.5, -207,
      { name: 'Шухляда зі смаколиками', build: (q, L, g, z, a, b) => { const c = PALE(); for (let i = 1; i < 4; i++) q.box(a + (b - a) * i / 4 - .1, a + (b - a) * i / 4 + .1, .4, 9, z - .1, z + .7, c, .05); /* two steps, as in a sweet shop: the first rows would hide behind the front */ q.box(a + .4, b - .4, .4, 4.4, z - .1, z + 2.66, c, .12); q.box(a + .4, b - .4, 4.3, 6.65, z - .1, z + 1.31, c, .12); } },
      { name: 'Шухляда з приборами', build: (q, L, g, z, a, b) => { const M = STEEL(), H = mat('#8a5c36', .45, { kind: 'wood', scale: 8 }), w = (b - a) / 3; for (let i = 1; i < 3; i++) q.box(a + w * i - .15, a + w * i + .15, .4, 9, z - .1, z + 1, PALE(), .05);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = a + w * (i + .5) + (j - 1) * 1.25, h = z + .3 + j * .03; q.box(x - .22, x + .22, .9, 5, h - .2, h + .2, i === 2 ? H : M, .18); if (i === 0) { q.se(x, 6.9, h, .55, 1.15, .22, M, 1, 1, 12, 6); q.box(x - .13, x + .13, 4.8, 6.1, h - .1, h + .1, M, .05); } else if (i === 1) { q.box(x - .5, x + .5, 5.6, 6.4, h - .12, h + .12, M, .08); q.box(x - .13, x + .13, 4.8, 5.8, h - .1, h + .1, M, .05); for (let t = -1; t < 2; t++) q.box(x + t * .36 - .1, x + t * .36 + .1, 6.2, 8.2, h - .08, h + .08, M, .05); } else q.sub(x, 6.6, h, { rz: (j - 1) * .02 }).se(0, 0, 0, .4, 1.9, .09, M, .6, 1.6, 12, 4); } } });
    Object.assign(candy, wall()); this.hole(candy); this.sweets(candy);
    this.thing(cut, 'Ложки', [-7.4, -2.8, .6, 9, 2.9, 4.4], 'дзенькнути', this.clink(['Ложок більше, ніж людей. Дивно 🥄']));
    this.thing(cut, 'Виделки', [-2.4, 2.4, .6, 9, 2.9, 4.4], 'порахувати', this.clink(['Раз, два, три… хтось забрав виделку в кімнату 🍴']));
    this.thing(cut, 'Ножі', [2.8, 7.4, .6, 9, 2.9, 4.4], 'не чіпати гострим боком', this.clink(['Обережно, наточені 🔪']));
  }
  /* the liner of a pair of drawers is made after the fact: the second of them owns it */
  hole(b) {
    const w = b.w / 2, lo = b.low || [], hole = make(q => { const c = mat('#cdbb9d', .7), [z0, z1, depth] = b.liner; q.box(-w, w, .1, depth, z0, z0 + .15, c, .04); q.box(-w, w, depth - .3, depth, z0, z1, c, .04); q.box(-w - .25, -w + .2, .1, depth, z0, lo[0] || z1, c, .04); q.box(w - .2, w + .25, .1, depth, z0, lo[1] || z1, c, .04); if (b.extra) b.extra(q, c, w, depth); }); hole.material = LIT.cab; hole.position.set(b.o[0], b.o[1], 0); hole.visible = false; this.root.add(hole); b.hole = hole; const [z0, z1, depth] = b.liner;
    this.hit({ kit: 1, box: () => b.rect(-w, w, depth - .8, depth, z0, z1), name: b.name, when: () => b.k > .5 || b.pair.k > .5, e: ['зачинити', () => { b.set(0); b.pair.set(0, true); }] });
  }
  /* ---------- the sweets ---------- */
  sweets(b) {
    const { C } = this, stub = [['choc', 'Шоколадка', '#6a3a22', 3.4, 1.8, .5], ['bar', 'Батончик', '#d8a23a', 3.2, 1.2, .6], ['candy', 'Цукерка', '#4fa7c9', 2.2, 1.2, .6], ['jelly', 'Мармелад', '#d84a6a', 2, 1.8, .6]].map(([id, name, c, w, d, h]) => ({ id, name, mesh: () => make(q => q.box(-w / 2, w / 2, -d / 2, d / 2, 0, h, mat(c, .35), .25)) }));
    const SW = (S.SWEETS && S.SWEETS.length ? S.SWEETS : stub).slice(0, 4), step = (b.w - 1.4) / SW.length, Z = 8.63; this.candy = b; this.all = [];
    SW.forEach((s, i) => { for (let j = 0; j < 3; j++) { const o = s.mesh(), x = -(b.w - 1.4) / 2 + step * (i + .5) + (j - 1) * .12, y = 3.3 + j * 2.25, z = Z + [2.7, 1.35, 0][j]; o.position.set(x, y, z); o.rotation.z = (j - 1) * .08; o.scale.setScalar(Math.min(1, (step - .3) / 3.4)); b.g.add(o); this.all.push(o);
        const take = () => { const T = this.K.treats; if (!T || !T.takeSweet) return; if (!C.hand.free()) return; if (T.takeSweet(s.id, o)) { o.visible = false; const left = this.all.filter(q => q.visible).length; if (left <= 4) this.emptied = C.T(); if (!left) { this.say('Усе зʼїли! Поповнимо трохи згодом 🍫'); } } };
        const at = () => b.rect(x - step / 2 + .5, x + step / 2 - .5, y - 1 - b.out, y + 1 - b.out, z, z + 1);
        this.hit({ kit: 1, box: at, name: s.name, when: () => b.k > .9 && o.visible, e: () => ['взяти', () => { this.spot = V(b.o[0] + x, KY + y - b.out, z + 7); take(); }] }); } });
    b.onOpen = () => { if (this.emptied != null && C.T() - this.emptied > 40) { this.emptied = null; for (const o of this.all) o.visible = true; C.after(.3, () => this.say('Хтось підклав смаколиків 🍬', V(b.o[0], -64, 20))); } };
  }
  sweetBack(obj) { obj.visible = true; if (this.all.includes(obj)) this.emptied = null; }

  /* ---------- the low chest ---------- */
  chest() {
    const src = this.src(this.C.N.kcred), A = -212, F = -209.4;
    const sec = (x0, x1, o) => this.add({ src, o: [(x0 + x1) / 2, F], rz: PI, w: x1 - x0, lit: 'chest', type: 'drawer', ext: 9, cut: [x0 + .02, x1 - .02, -210.3, -208.5, 4.2, 14.2], face: [-(x1 - x0) / 2 + .2, (x1 - x0) / 2 - .2, -1.6, .2, 4.3, 14.1], liner: [3.6, 14.6, 12], name: o.name, build: (q, L) => { const c = mat('#c89a6a', .55, { kind: 'woodx', scale: 8 }), w = (x1 - x0) / 2 - .7; q.box(-w, w, .1, 10.4, 4.4, 4.8, c, .08); for (const s of [-1, 1]) q.box(s * w - .2, s * w + .2, .1, 10.4, 4.6, 9, c, .1); q.box(-w, w, 10, 10.4, 4.6, 9, c, .1); o.build(q, L, w); } });
    const cloth = sec(A + .8, A + 16.35, { name: 'Комод: скатертини', build: (q, L, w) => { stack(q, -2.9, 5, 4.8, 5.8, 8, 5, ['#f4ecd8', '#d2574a', '#f4ecd8', '#8fa88c', '#e8d9bc'], 1); stack(q, 3.3, 5, 4.8, 5, 8, 4, ['#8fa0b8', '#f4ecd8', '#c98a62', '#f4ecd8'], 1); } });
    const lights = sec(A + 16.35, A + 31.87, { name: 'Комод: гірлянди', build: (q, L, w) => { const G = mat('#2f4a34', .6); for (let t = 0; t < 2; t++) { const cx = t ? 3.2 : -3, cy = t ? 6 : 4.2, P = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283 * 3, r = 2.9 - i * .025; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5.1 + i * .06]); } q.tube(P, .16, G, { seg: 90 }); for (let i = 1; i < 40; i += 3) { const [x, y, z] = P[i]; q.se(x, y, z + .45, .42, .42, .6, mat(['#ff5a5a', '#ffc83a', '#5ac87a', '#5a9aff'][(i + t) % 4], .25, { emit: .5 }), 1, 1, 8, 6); } } q.box(-3.6, 3.6, 7.6, 10, 4.8, 6.6, PALE(), .2); L('ГІРЛЯНДИ', 0, 8.6, 6.63, 6, 1); } });
    const games = sec(A + 31.87, A + 49.3, { name: 'Комод: настільні ігри', build: (q, L, w) => { let z = 4.8; [['ЛОТО', '#c8323f', 0], ['ДОМІНО', '#3f7a9e', .5], ['ШАХИ', '#5f8a55', -.4]].forEach(([t, c, a], i) => { q.box(-6 + a, 6 + a, 1, 9, z, z + 1.9, mat(c, .5), .2); q.box(-6 + a, 6 + a, .95, 9.05, z + 1.2, z + 1.4, mat('#f4ecd8', .7), .03); z += 1.95; if (i === 2) { L(t, a, 5, z + .02, 8, 1); } }); } });
    this.thing(cloth, 'Скатертини', [-6.6, 6.6, 1, 9, 4.8, 10], 'розгорнути краєчок', this.soft(['Святкова, з вишивкою. Тільки на Новий рік 🎄', 'Пахне шафою й святом']));
    this.thing(lights, 'Гірлянди', [-6.6, 6.6, 1, 9, 4.8, 9], 'розплутати', this.soft(['Заплуталась ще минулого січня 🎄', 'Одна лампочка точно перегоріла. Яка?']));
    this.thing(games, 'Настільні ігри', [-6.6, 6.6, .8, 9, 4.8, 11], 'потрусити', this.rustle(['Торох! Кубики на місці 🎲', 'Увечері граємо. Daimon знову махлюватиме?']));
  }
  /* ---------- the bench by the window ---------- */
  bench() {
    const src = this.src(this.C.N.kwbench), F = -317;
    const sec = (i, o) => { const a = -160 + i * 20; return this.add({ src, o: [F, a + 10], rz: PI / 2, w: 19.6, lit: 'bench', type: 'drawer', ext: 9, cut: [-317.35, -315.6, a + .2, a + 19.8, .75, 5.85], face: [-9.6, 9.6, -5.2, .2, .7, 5.9], liner: [.7, 5.95, 14], name: o.name, build: (q, L) => { const c = WOOD(); q.box(-9, 9, .1, 12, .95, 1.35, c, .08); for (const s of [-1, 1]) q.box(s * 9 - .2, s * 9 + .2, .1, 12, 1.1, 4.4, c, .1); q.box(-9, 9, 11.6, 12, 1.1, 4.4, c, .1); o.build(q, L); } }); };
    const plaids = sec(0, { name: 'Ящик: пледи', build: q => { [['#c96a4a', -5.6], ['#e0a23a', 0], ['#8fa88c', 5.6]].forEach(([c, x]) => { q.sub(x, 6.2, 3.1, { rx: PI / 2 }).cyl(0, 0, -5, 5, 1.8, fabric(c, 2.4), 1.8, 20); for (const y of [2.6, 9.8]) q.torus(x, y, 3.1, 1.85, .18, fabric('#f4ecd8', 2), 'y', 20); }); } });
    const slippers = sec(1, { name: 'Ящик: капці', build: q => { [['#d2574a', -6], ['#5b86c0', 0], ['#e89ab0', 6]].forEach(([c, x]) => { for (const s of [-1.45, 1.45]) { q.se(x + s, 6, 1.8, 1.25, 3.6, .5, mat('#b98a55', .8), .7, .8, 16, 6); q.se(x + s, 4.4, 2.6, 1.3, 1.9, 1.05, fabric(c, 2.6), .8, .9, 16, 9); q.torus(x + s, 6.1, 2.6, .85, .35, fabric('#fbf4e4', 2), 'z', 14); q.ball(x + s, 2.8, 3.1, .55, fabric('#fbf4e4', 2), 10); } }); } });
    const balls = sec(2, { name: 'Ящик: ялинкові кулі', build: (q, L) => { const C = ['#d2303f', '#dcb468', '#3f7a9e', '#5f9a6a', '#e9e4f0']; for (let i = 0; i < 4; i++) q.box(-9 + i * 4.5 + 4.3, -9 + i * 4.5 + 4.5, .4, 11.4, 1.3, 2.6, mat('#d8cdb8', .8), .05); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -6.75 + i * 4.5, y = 2.2 + j * 3.6, c = mat(C[(i * 2 + j) % 5], .1, { metal: .35 }); q.ball(x, y, 3, 1.6, c, 16); q.cyl(x, y, 4.4, 4.9, .45, GOLD(), .45, 8); q.torus(x, y, 5.05, .24, .06, GOLD(), 'y', 10); } } });
    this.thing(plaids, 'Пледи', [-8, 8, 1, 11, 1.2, 5], 'помʼяти', this.soft(['Теплий… можна й подрімати 😴', 'Один точно в котячій шерсті 🐈']));
    this.thing(slippers, 'Капці', [-8, 8, 1, 10, 1.2, 4], 'порахувати пари', this.soft(['Три пари для гостей. І жодного лівого капця в зубах 🐶', 'Капці з помпонами! Мʼяко']));
    this.thing(balls, 'Ялинкові кулі', [-8.4, 8.4, .6, 11, 1.2, 5.2], 'дзенькнути', this.clink(['Обережно! Бабусині, скляні 🎄', 'Дзінь! Свято близько ✨']));
  }

  /* while something is being eaten, E and F go on with it and do not open or shut what happens to be behind it */
  hit(o) {
    const { C, K } = this, on = () => K.treats && K.treats.what ? K.treats : null, val = q => typeof q === 'function' ? q() : q, n = o.name;
    delete o.name; C.hit(Object.assign(Object.defineProperty(o, 'name', { get: () => on() ? '' : n, enumerable: true }), { e: (e => () => on() ? on().e() : val(e))(o.e), f: (f => () => on() ? on().f() : val(f))(o.f) }));
  }

  /* ---------- the vegetables ---------- */
  veg() { const b = this.vegBox, was = b.want, { me } = this.C; if (!was && this.someone(b)) return V(me.x, me.y, me.z - 22); /* somebody stands before the crate: the vegetable comes from the player's side */ if (!was) { b.set(1); b.until = this.C.T() + 2.2; } else if (b.until) b.until = this.C.T() + 2.2; return V(b.o[0], KY + 3 - b.ext, 7); }

  /* ---------- the bin: throwing into it, tying the bag, taking it out ---------- */
  toss() { const { C } = this, it = C.hand.it; if (!it || !it.trash) return; if (this.bin.full) return this.say('Повний! Спершу винеси пакет 🗑️', V(-269, -66, 20)); if (this.bin.open()) it.toss(); }
  tie() {
    const { C } = this, bin = this.bin; if (!bin.count || this.bagIt || !C.hand.free()) return;
    const o = bagMesh(); o.material = LITMAT; o.position.set(bin.at.x, bin.at.y, 7); o.scale.set(1, .9, .4); this.root.add(o); bin.open(); bin.empty();
    const it = this.bagIt = { o, t: 0, out: true, m: { up: true }, drop: () => this.lose() }; C.hand.set(it); C.noise2(.5, .12, 'highpass', 1800, .8); C.noise2(.3, .09, 'bandpass', 800, 2, .25);
  }
  lose() { const it = this.bagIt; if (!it) return; this.bagIt = null; it.o.removeFromParent(); it.o.traverse(q => q.layers.disable(6)); it.o.geometry.dispose(); this.C.hand.clear(it); }
  /* outside: into the dustbin by the porch, when one stands near enough */
  throwBag() {
    const { C } = this, it = this.bagIt, Y = C.floors.yard; if (!it || it.m) return; const to = V(CAN[0], CAN[1], CANH - 6).add(Y.world.position), o = it.o; if (Math.hypot(C.me.x - to.x, C.me.y - to.y) > 80) return C.toast('Контейнер біля ґанку, ліворуч від дверей 🗑️');
    if (it.hand) it.hand.removeFromParent(); inHand(C, o, false, C.scene); this.bagIt = null; C.hand.clear(it); C.sfx.swoosh(); Y.can.want = 1; const T = .85, p0 = o.position.clone(); this.flying = { o, p0, T, t: 0, s: o.scale.x, v: to.sub(p0).divideScalar(T).add(V(0, 0, 55 * T)) };
  }

  tick(dt) {
    const { C } = this, T = C.T();
    /* the hands are made after the kitchen (hand.js) */
    if (!this.handed && C.hand) { this.handed = true; C.hand.hits(() => !!this.bagIt && !this.bagIt.m && C.floors.yard.on(), 'Пакет зі сміттям', ['викинути пакет', () => this.throwBag()]); }
    for (const b of this.list) { b.tick(dt); if (b.hole) b.hole.visible = b.k > 0 || !!b.pair && b.pair.k > 0; }
    /* paper does not glow: the cards take the light of the room */
    { const c = LABEL.color.setRGB(0, 0, 0), q = this.q || (this.q = new THREE.Color()); for (const [n, k] of [['base', .75], ['pend', .5], ['lamp', .12], ['neon', .08], ['tree', .04]]) c.add(q.copy(KLIGHT[n].value).multiplyScalar(k)); const m = Math.max(c.r, c.g, c.b); if (m > .92) c.multiplyScalar(.92 / m); c.multiplyScalar(.1 + .9 * (C.st.power ?? 1)); }
    { const u = T - (this.wob || -9), s = u < .5 ? Math.sin(u * 28) * (.5 - u) * .7 : 0; if (this.duck) this.duck.scale.set(1 + s * .5, 1 + s * .5, 1 - s); }
    const it = this.bagIt;
    if (it) { const o = it.o;
      if (it.m && it.m.up) { it.t += dt; const u = it.t; o.scale.set(1, .9 + .1 * sm(u / .35), .4 + .6 * sm(u / .35)); o.position.z = 7 + 11 * sm((u - .35) / .45); o.position.y = this.bin.at.y - 4 * sm((u - .35) / .45);
        if (u > .8) { it.hand = bagHand(); o.add(it.hand); inHand(C, o, true); it.m = flight(o, V(4.6 * side(C.cam), -3.6, -12), new THREE.Euler(-PI / 2 + .25, 0, 0), .45, .42, 0); this.binBox.set(0); C.toast(C.floors.yard.on() ? 'Пакет у руці 🗑️' : 'Пакет зав’язано. Винеси його надвір 🗑️'); } }
      else if (it.m) { if (fly(it.m, dt)) it.m = null; }
      else o.position.set(4.6 * side(C.cam), -3.6 + Math.sin(C.me.bob) * .14, -12);
    }
    const can = C.floors.yard.can; if (can) can.tick(dt);
    const f = this.flying; if (f) { const t = f.t = Math.min(f.T, f.t + dt); f.o.position.copy(f.p0).addScaledVector(f.v, t); f.o.position.z -= 55 * t * t; f.o.rotation.x += dt * 3; f.o.scale.setScalar(f.s + (1 - f.s) * t / f.T);
      if (t >= f.T) { this.flying = null; f.o.removeFromParent(); f.o.geometry.dispose(); C.noise2(.18, .3, 'lowpass', 220, 1); C.noise2(.2, .09, 'highpass', 2000, .7, .03); C.toast('Пакет у контейнері. Чисто! 🌿'); C.after(.35, () => { can.want = 0; C.after(.3, () => C.sfx.thud()); }); } }
  }
  /* is anybody (not the player) where front b opens to? Those who walk are seen from further off, so that it is shut before they come */
  someone(b, still = 8) {
    const { C } = this, d = b.type === 'door' ? 15 : b.ext + 1.6, [x0, x1, y0, y1] = b.rect(-b.w / 2, b.w / 2, -d, 0, 0, 0); for (const n in C.P) { const p = C.P[n], r = p.root.position; if (!p.root.visible || r.y > 400 || r.x > -125 || r.z > 6) continue; if (Math.hypot(Math.max(x0 - r.x, 0, r.x - x1), Math.max(y0 - r.y, 0, r.y - y1)) < (p.speed > 2 ? 17 : still)) return true; } return false;
  }
}
