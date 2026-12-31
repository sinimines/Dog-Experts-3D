/* The cat on the curtains. F on the shut curtains teases him: they open for a moment, he jumps out on the sofa, they shut again, he crouches, wiggles and jumps up on the right one,
   hangs there on his claws and slides down. The cloth gives way under him, and the four tears are real holes, cut where the claws go. F on the torn curtain sews it up again.
   How he moves is in cat.js; here is the cloth, the rules and the words. */
import * as THREE from 'three';
import { make, mat, fabric, cutHole } from './mesh.js';
import { SOFA, toSofa, cling, slide, hangAt, letGo, innocent } from './cat.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ez = u => u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, bell = (v, w) => Math.exp(-v * v / w / w);
const PX = -36, FULL = 2.3, SOLE = 1.25, HIGH = 67, SLIDE = 22, STEP = 1.6, WAIT = 40;                        // the curtain hangs from x = PX and is FULL times wider when shut; HIGH = where the front claws catch it, SLIDE = how far he slides
const COLS = [-45.6, -56.3], FRONT = 2.68, HIND = 2.2, CLAW = 1.1;                                               // two places between two folds, so that each front paw is on a fold
const SLIPS = [[.25, 3.6], [.95, 6.6], [1.75, 5], [2.4, 6.8]], LONG = 3;                                             // when he slips and how far; in between the claws hold
export class Claws {
  constructor(C) {
    const m = C.N.curtainR; Object.assign(this, { C, m, on: false, ask: 0, col: 0, torn: null, sewing: null, k: -1, pull: 0, hem: 0, hv: 0, rub: 0, at: V(-46, 0, 60), skins: {} });
    const S = mat('#d9dde6', .25, { metal: .8 }); this.needle = make(q => { q.limb([[0, 0, 0], [1.5, -1.6, .8], [3.6, -3.4, 2]], [.05, .13, .16], S); q.torus(3.9, -3.7, 2.2, .32, .09, S, 'y', 12); }); this.needle.visible = false; this.needle.noShadow = true; C.scene.add(this.needle);
    this.wall = C.solidBox(-60, -20, -62, -20); this.wall.dyn = 1; this.wall.off = true;                                 // nobody climbs on this side of the sofa while he is at it
  }
  /* the cloth as it is when the room is ready: items.js gives it its velvet after this file is set up */
  prepare() { const { m } = this; this.whole = new THREE.Mesh(m.geometry.clone(), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); this.whole.scale.x = FULL; this.whole.position.copy(m.position); this.whole.updateMatrixWorld(true); this.ray = new THREE.Raycaster(); this.cloth = new THREE.Mesh(m.geometry.clone()); this.wear(); }
  /* what F does on the curtains */
  offer() { const { st } = this.C; if (this.on || this.ask || this.sewing || this.C.P.cat.jump) return null; if (this.torn) return ['зашити', () => this.sew()]; return st.curt ? ['подражнити Кіма', () => this.tease()] : null; }
  heard() { const { me } = this.C; return me.x < 132 && me.y > -290 && me.y < 5; }
  /* the front of the shut curtain without what presses on it */
  face(x, z) { this.ray.set(V(x, -60, z), V(0, 1, 0)); const h = this.ray.intersectObject(this.whole)[0]; return h ? h.point.y : -18; }
  /* how far the cloth is pulled out of its place at x, z: over the cat's bed on the sill, where he stirs behind it, where he hangs, and the hem that swings */
  bend(x, z) { const { at, k } = this, T = this.C.T(), w = bell(x - at.x, 6.5) * bell(z - at.z, z > at.z ? 5 : 13); return [-3 * k * cl((38 - z) / 4) * cl((13 - Math.abs(x + 66)) / 4) - this.rub * 2.4 * bell(x + 62, 7) * bell(z - 37, 8) * (1 + .5 * Math.sin(T * 17)) - 1.5 * this.pull * w - this.hem * cl((74 - z) / 50) ** 2 * bell(x - at.x, 16), -1.1 * Math.max(0, this.pull) * w]; }
  /* a point of the cloth where a paw holds on */
  spot(x, z) { const [y] = this.bend(x, z); return V(x, this.face(x, z) + y - SOLE, z); }
  /* the cloth with its holes becomes what one sees; its points are moved in tick() */
  wear() { const g = new THREE.BufferGeometry(), c = this.cloth.geometry; for (const k in c.attributes) if (k !== 'position') g.setAttribute(k, c.attributes[k]); g.setAttribute('position', new THREE.BufferAttribute(c.attributes.position.array.slice(), 3)); g.setIndex(c.index); this.m.geometry.dispose(); this.m.geometry = g; g.computeBoundingSphere(); g.boundingSphere.radius += 6; this.fresh = true; }
  cut(L) { for (const { x0, x1, z0, z1 } of L) cutHole(this.cloth, [(x0 - PX) / FULL, (x1 - PX) / FULL, -40, 0, z0, z1]); }
  mend() { this.cloth.geometry.dispose(); this.cloth.geometry = this.whole.geometry.clone(); }

  tease() { const { C } = this; this.ask = C.T(); this.stir = C.T(); if (this.heard()) { C.noise2(.5, .12, 'bandpass', 900, .8, 0, 1500); C.noise2(.4, .09, 'bandpass', 1300, .8, .35, 700); } if (!this.ready()) C.say('curt', P_(C.P.cat), () => V(-56, -20, 62), 2.4); }
  /* he comes when nobody needs him: not from under Olya's hand, not when the bird is out, and not on somebody's head */
  ready() { const { C } = this, { P, me } = C, c = P.cat, o = P.Teresa; if (c.jump || c.on === 'floor' || C.feeder.cat.ph || C.pillow.on || C.bird.s || C.st.dark > .5 || C.T() - this.ask < .9) return false; if (c.on === 'sofa' && c.want) return false; if (me.x < -14 && me.x > -66 && me.y > -68) return false;
    return !Object.values(P).some(p => p !== c && p !== o && p.root.visible && p.root.parent && Math.hypot(p.root.position.x + 38, p.root.position.y + 48) < 17); }
  start() {
    const { C } = this, { P, st, sfx } = C, c = P.cat, g = c.rig, say = (w, t, d) => { if (this.heard()) C.say(w, t, null, d); }, thump = () => this.heard() && sfx.land(); this.ask = 0; this.on = true; this.wall.off = false; this.col ^= 1; const X = this.X = COLS[this.col]; if (this.skins[this.col]) { this.m.remove(this.skins[this.col].g); delete this.skins[this.col]; }
    if (P.Teresa.s === 'sit') P.Teresa.t = Math.max(P.Teresa.t, 24); g.eyes = 1; g.calm = 0; g.wy = 0; const fromSill = c.on === 'sill', curtain = v => { if (st.curt !== v) { st.curt = v; if (this.heard()) sfx.swoosh(); } this.want = v; }; this.want = st.curt;
    const paw = i => this.spot(X + (i % 2 ? -1 : 1) * (i > 1 ? 1 : -1) * (i > 1 ? FRONT : HIND), this.at.z - (i > 1 ? 0 : 13.6 + (this.kick ? 1.5 * Math.sin(this.kick * 13 + i * PI) : 0))), body = hangAt(X, this.face(X + FRONT, 55), HIGH); this.at.set(X, 0, HIGH); this.kick = 0; let slid = 0, n = 0;
    const list = [...(fromSill ? [{ d: .9, on() { if (st.curt) curtain(0); else this.d0 = 1; } }, ...toSofa(c, thump)] : [{ d: .01, on() { c.set('act'); } }]),
      { d: .01, on: () => { c.on = 'sofa'; curtain(1); say('cat', 'Мр-р-р?! 👀', 1.6); g.rate = 9; } }, { d: () => Math.max(.05, Math.log(Math.max(1e-6, 1 - st.curtK) / .006) / 4) },
      ...cling(c, body, paw, () => { st.curtK = 1; this.hang = true; this.pull = -.8; this.pv = 9; this.hv += 9; if (this.heard()) { C.noise2(.18, .3, 'lowpass', 500, .8); C.noise2(.3, .2, 'bandpass', 1500, 1.5, .03, 600); } say('cat', 'Мяу-у-у! 🙀', 1.5); this.open(X); }),
      slide(c, LONG, body, paw, t => { let s = 0; SLIPS.forEach(([a, d], i) => { const u = cl((t - a) / .42); s += d * ez(u); if (u > 0 && n === i) { n++; this.hv -= 3; if (this.heard()) this.rip(d / 5); if (i === 1) this.scold(); } }); slid = s; this.kick = t; this.at.z = HIGH - s; this.pull = Math.max(this.pull, .85); this.tear(HIGH - s); return s; }),
      { d: .01, on: () => { this.kick = 0; c.jump.list.push(...letGo(c, c.root.position, thump), { d: .01, on: () => { this.wall.off = true; say('cat', 'Мяу? Це не я 😇', 3); } }, ...innocent(c, 4, Math.atan2(C.me.y - SOFA.y, C.me.x - SOFA.x)), { d: .01, on: () => { this.on = false; this.back = C.T(); g.rate = 9; } }); this.hang = false; this.hv += 7; if (this.heard()) C.noise2(.2, .16, 'bandpass', 1900, 1.2, 0, 700); } }];
    c.jump = { list, i: 0, t: null };
  }
  rip(k) { const { C } = this; C.noise2(.42, .3 * k, 'bandpass', 2300, 1.4, 0, 800); for (let i = 0; i < 9; i++) C.noise2(.03, .22 * k, 'highpass', 2600 + Math.random() * 1500, 1.2, i * .042 + Math.random() * .02); }
  /* whoever is near has something to say about it */
  scold() { const { C } = this, { P } = C, L = [['Teresa', ['Ей! Тільки не штори! 😱', 'Кім Кіцунагі, а ну злазь! 🙈', 'Це ж були нові штори! 😭']], ['Ave', ['Кіме, ні-ні-ні! 😹', 'Я нічого не бачила, я читаю 📖', 'О, тепер у нас штори з вентиляцією 😅']]].filter(([n]) => P[n] && P[n].root.visible && !C.guests.free(n)), [n, T] = L[this.said = ((this.said ?? -1) + 1) % (L.length || 1)] || []; if (n && this.heard()) { C.say(n, C.pick(T)); P[n].lookAt = [this.at, C.T() + 3]; } }

  /* the tears: four lines, each a row of narrow boxes; at both ends they are thin */
  open(X) { const top = HIGH + .6, n = Math.round((SLIDE + .6) / STEP); this.torn = { col: this.col, X, n: 0 }; this.lines = [-1, 1].flatMap(s => [-1, 1].map(q => { const x = X + s * FRONT + q * CLAW, ph = x * 3.1, a = q * s > 0 ? 0 : 1, b = q > 0 ? 0 : 1; return Array.from({ length: n }, (_, i) => { const z1 = top - i * STEP, u = (i + .5) / n, w = i < a || i >= n - b ? 0 : .12 + .62 * Math.sin(PI * cl(u * .9 + .06)) ** .7 * (.8 + .2 * Math.sin(i * 2.3 + ph)), cx = x + .32 * Math.sin(i * .8 + ph); return { x0: cx - w, x1: cx + w, z0: z1 - STEP, z1, cx, w, z: z1 - STEP / 2 }; }); })); this.fringe(); }
  /* the claws are at the height z: everything above is open */
  tear(z) { const t = this.torn; let more = false; while (t.n < this.lines[0].length && this.lines[0][t.n].z0 > z - .4) { this.cut(this.lines.map(l => l[t.n]).filter(q => q.w)); t.n++; more = true; } if (more) this.wear(); this.threads.geometry.setDrawRange(0, this.count[t.n]); }
  /* what is sewn to the cloth lies in a group that is as wide as the shut curtain */
  group() { const g = new THREE.Group(); g.scale.x = 1 / FULL; this.m.add(g); return g; }
  add(g, o) { o.noShadow = true; o.userData.at = o.geometry.attributes.position.array.slice(); g.add(o); this.fresh = true; return o; }
  /* loose threads along the edges, from the top down, so that they can come out one after another */
  fringe() { const A = mat('#f0a9bd', .95), B = mat('#a94765', .95), n = this.lines[0].length, g = this.skin = this.group(); this.count = [0]; let k = 5; const rnd = () => (k = k * 16807 % 2147483647) / 2147483647, o = make(q => { for (let i = 0; i < n; i++) { for (const l of this.lines) { const c = l[i]; if (!c.w) continue; for (const s of [-1, 1]) for (let j = 0; j < 2; j++) { const x = c.cx + s * c.w, z = c.z0 + STEP * (j + rnd()) / 2, y = this.face(x + s * .15, z) - .12, len = .5 + rnd() * .9; q.tube([[x + s * .15 - PX, y, z], [x - s * len * .35 - PX, y - .22, z - len * .3], [x - s * len * .45 - PX, y - .15, z - len]], [.09, .07, .04], rnd() < .6 ? A : B, { seg: 3, ring: 4 }); } } this.count.push(q.a.I.length); } }); this.threads = this.add(g, o); o.geometry.setDrawRange(0, 0); }

  /* a needle goes up every tear and closes it; a patch with a paw covers the middle */
  sew() { const { C } = this; if (!C.st.curt) { C.st.curt = 1; C.sfx.swoosh(); } this.sewing = { t: -1.1, i: -1 }; const g = this.group(), T = mat('#ffe6c9', .8), n = this.lines[0].length; this.seam = []; const all = this.lines.flatMap((l, j) => (j % 2 ? l : [...l].reverse()).filter(q => q.w)); this.order = all;
    this.stitch = this.add(g, make(q => { for (const c of all) { for (const s of [-1, 1]) { const w = .75, h = .42, P = (a, b) => [c.cx + a - PX, this.face(c.cx + a, c.z + b) - .16, c.z + b]; q.tube([P(-w, -h * s), P(0, 0), P(w, h * s)], .11, T, { seg: 4, ring: 5 }); } this.seam.push(q.a.I.length); } })); this.stitch.geometry.setDrawRange(0, 0); this.new = g; }
  patch() { const { X } = this.torn, y = Math.min(this.face(X - FRONT, 55), this.face(X + FRONT, 55)) - .25, R = fabric('#f3cf6b', 1.3), K = fabric('#7b4a86', 1.6), T = mat('#fff4e2', .8); return make(q => { const k = q.sub(X - PX, y, 55.5, { ry: .12 }); k.se(0, 0, 0, 4.3, .2, 4.3, R, .25, .25, 30, 10); k.se(0, -.18, -.9, 1.45, .2, 1.15, K); for (const [a, b] of [[-1.75, .55], [-.65, 1.55], [.65, 1.55], [1.75, .55]]) k.se(a, -.18, b, .52, .18, .68, K); for (let i = 0; i < 4; i++) for (let j = -3; j <= 3; j++) { const e = k.sub(0, 0, 0, { ry: i * PI / 2 }); e.limb([[j * 1.15 - .28, -.2, 3.65], [j * 1.15 + .28, -.2, 3.65]], .1, T); } }); }
  sewTick(dt) { const { C } = this, s = this.sewing, all = this.order, each = .055, old = s.i; s.t += dt; if (s.t < 0) return; s.i = Math.min(all.length, Math.floor(s.t / each)); const c = all[Math.min(all.length - 1, s.i)], w = s.t / each % 1 * 2 * PI; this.needle.visible = s.i < all.length; const x = c.cx + Math.cos(w) * .8; this.needle.position.set(x, this.face(x, c.z) - .3 - Math.max(0, Math.sin(w)) * 1.4, c.z);
    if (s.i !== old && s.i <= all.length) { this.stitch.geometry.setDrawRange(0, s.i ? this.seam[s.i - 1] : 0); if (s.i % 3 === 0 && s.i || s.i === all.length) { this.mend(); this.cut(all.slice(s.i)); this.wear(); } if (this.heard() && s.i % 3 === 1) C.noise2(.05, .07, 'highpass', 3200, 1.5); }
    if (s.i < all.length) return; if (!s.p) { this.m.remove(this.skin); this.threads.geometry.dispose(); s.p = this.add(this.new, this.patch()); s.p.geometry.computeBoundingBox(); s.c = s.p.geometry.boundingBox.getCenter(V()); s.p0 = s.t; if (this.heard()) { C.sfx.pop(); C.sfx.chime(); } const { X } = this.torn; C.say('curt', 'Як нова! 🪡🐾', () => V(X, -22, 68), 2.6); }
    const u = cl((s.t - s.p0) / .35), k = u < 1 ? 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2 : 1; s.p.scale.setScalar(Math.max(.01, k)); s.p.position.copy(s.c).multiplyScalar(1 - k); if (u === 1) { this.skins[this.torn.col] = { g: this.new }; this.torn = this.sewing = null; } }

  /* the curtain as it is in another house (multi/sync/room.js): torn = which tear is open (-1 none), mask = which tears are patched */
  marks() { const mask = Object.keys(this.skins).reduce((a, k) => a | 1 << k, 0); return this.on ? [this.col, mask & ~(1 << this.col)] : this.sewing ? [-1, mask | 1 << this.torn.col] : [this.torn ? this.torn.col : -1, mask]; }
  restore(torn, mask) {
    if (!this.cloth) this.prepare(); const { st } = this.C, curt = st.curt, hang = c => { this.col = c; this.X = COLS[c]; this.open(this.X); this.tear(HIGH - SLIDE); }; this.ask = 0;
    if (this.torn) { this.m.remove(this.skin); this.torn = null; } for (const k in this.skins) { this.m.remove(this.skins[k].g); delete this.skins[k]; } this.mend(); this.wear();
    for (const c of [0, 1]) if (mask & 1 << c) { hang(c); this.sew(); this.sewing.t = 99; this.sewTick(0); this.sewTick(1); this.needle.visible = false; } st.curt = curt;
    if (torn >= 0) hang(torn);
  }
  tick(dt) {
    const { C, m } = this, { st, P } = C, T = C.T(), c = P.cat; if (!this.cloth) this.prepare();
    if (this.ask) { if (c.on === 'sofa' && P.Teresa.s === 'sit' && P.Teresa.t < 23.4 && T - this.ask > .8) P.Teresa.t = 23.4; if (this.ready()) this.start(); else if (T - this.ask > WAIT) this.ask = 0; }
    if (this.on) st.curt = this.want;                                                                                       // nobody moves the curtain while he is at it
    /* he went home through the open curtains: they shut behind him again, unless somebody touched them */
    if (this.back != null) { if (this.sewing) this.back = T; if (T - this.back > WAIT) this.back = null; else if (c.on === 'sill' && !c.jump) { if (!st.curt && !C.bird.s) { st.curt = 1; if (this.heard()) C.sfx.swoosh(); } this.back = null; } }
    if (this.sewing) this.sewTick(dt);
    const stir = T - (this.stir ?? -9), rub = stir < 1 ? Math.sin(stir * PI) : 0; this.rub = c.on === 'sill' ? rub : 0;
    this.pull += (( this.hang ? 1 : 0) - this.pull) * (1 - Math.exp(-dt * (this.hang ? 9 : 7))); this.hv += (-this.hem * 60 - this.hv * 3.2) * dt; this.hem += this.hv * dt;
    const busy = this.rub || Math.abs(this.pull) > .002 || Math.abs(this.hem) > .003 || Math.abs(this.hv) > .02, k = st.curtK; if (!busy && !this.fresh && !this.busy && Math.abs(k - this.k) < .002) return; this.busy = busy; this.k = k; this.fresh = false;
    const sx = m.scale.x || 1, move = (P, A, s) => { for (let i = 0; i < A.length; i += 3) { const [y, z] = this.bend(PX + A[i] * s, A[i + 2]); P.array[i + 1] = A[i + 1] + y; P.array[i + 2] = A[i + 2] + z; } P.needsUpdate = true; };
    move(m.geometry.attributes.position, this.cloth.geometry.attributes.position.array, sx); for (const g of m.children) for (const o of g.children) if (o.userData.at) move(o.geometry.attributes.position, o.userData.at, sx / FULL);
  }
}
const P_ = c => c.on === 'sofa' ? 'Кім зайнятий на дивані, зараз прийде 🐈' : 'Шурх-шурх…';
