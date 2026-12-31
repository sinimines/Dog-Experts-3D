/* All the plants in pots can be taken, carried through the house and put down somewhere else. F: take it; then E: put it down here, F: carry it back to its place.
   At its own place a plant is what it always was: a part of the room with baked light. Once it is taken, a copy lit live (LITMAT, or the light of the room it is in) goes with the player, and the old one is hidden.
   Big ones stand on the floor only; the small ones (small: 1) also on an empty flat place on furniture. Nobody walks through them: solids for the player, block() for people and animals, spot() keeps doors, seats and the ways of the residents free. */
import * as THREE from 'three';
import { LITMAT } from './mesh.js';
import { moving } from './render.js';
import { relight } from './zone.js';
import { room, inWard, bathSpace, floorOf } from './nav.js';
import { WAIT, STOPS } from './lift.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, pick = a => a[Math.floor(Math.random() * a.length)];
export const DOORS = new Set(['Ліфт', 'Двері на кухню', 'Двері на сходи', 'Двері на 2 поверх', 'Ванна', 'Гардеробна']);            // all that hands full of leaves can still do
const NOT_ON = /sofa|cush|chair|kch|pch|pouf|love|bench|seat|bed|stool|ptable|ktable|stove|hood|rug|mat|pillow|Ottoman|desk|pc|monitor|slot|слот|валіза|bowl|aqua|tree|gift|train|одяг/i;   // furniture that people sit at, sleep or work on
/* the island of triangles that lie wholly inside the box [x0, x1, y0, y1, z0, z1] leave the mesh and come back as one of their own */
function pickOut(mesh, b, not = () => false) {
  const g = mesh.geometry, P = g.attributes.position, I = g.index.array, n = P.count, up = new Int32Array(n), at = new Map(), root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let i = 0; i < n; i++) { const k = Math.round(P.getX(i) * 50) + ',' + Math.round(P.getY(i) * 50) + ',' + Math.round(P.getZ(i) * 50), q = at.get(k); if (q === undefined) { at.set(k, i); up[i] = i; } else up[i] = q; }
  for (let i = 0; i < I.length; i += 3) { const a = root(I[i]); up[root(I[i + 1])] = a; up[root(I[i + 2])] = a; }
  const box = new Map(); for (let i = 0; i < n; i++) { const r = root(i), x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = box.get(r); if (!q) box.set(r, [x, x, y, y, z, z]); else { if (x < q[0]) q[0] = x; if (x > q[1]) q[1] = x; if (y < q[2]) q[2] = y; if (y > q[3]) q[3] = y; if (z < q[4]) q[4] = z; if (z > q[5]) q[5] = z; } }
  const mine = new Set(); for (const [r, q] of box) if (q[0] > b[0] && q[1] < b[1] && q[2] > b[2] && q[3] < b[3] && q[4] > b[4] && q[5] < b[5] && !not(q)) mine.add(r);
  const out = [], stay = []; for (let i = 0; i < I.length; i += 3) (mine.has(root(I[i])) ? out : stay).push(I[i], I[i + 1], I[i + 2]); g.setIndex(new THREE.BufferAttribute(new Uint32Array(stay), 1));
  const map = new Map(), ids = []; for (const i of out) if (!map.has(i)) { map.set(i, ids.length); ids.push(i); } const h = new THREE.BufferGeometry(); for (const k in g.attributes) { const a = g.attributes[k], s = a.itemSize, d = new a.array.constructor(ids.length * s); ids.forEach((i, j) => { for (let c = 0; c < s; c++) d[j * s + c] = a.array[i * s + c]; }); h.setAttribute(k, new THREE.BufferAttribute(d, s, a.normalized)); } h.setIndex(out.map(i => map.get(i)));
  const o = new THREE.Mesh(h, mesh.material); o.name = mesh.name; o.layers.mask = mesh.layers.mask; o.noShadow = mesh.noShadow; mesh.parent.add(o); return o;
}
/* the ivy hangs from its shelf; on a table or on the floor its vines lie round the pot */
function lay(g) { const h = g.clone(), P = h.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (z > .5) continue; const l = Math.hypot(x, y); if (l < 3) continue; const k = 1 + Math.max(0, .5 - z) * .3 / l; P.setXYZ(i, x * k, y * k, .35 + (z * 7 % 1 + 1) % 1 * .5); } h.computeVertexNormals(); h.computeBoundingSphere(); return h; }
/* the baked light of the floor has a dark spot where the pot stood: it is painted over with the light round it, in the three pictures of that floor. Done once, when the pot is taken for the first time */
export function clean(shell, x, y, r, wall) {   // wall = y of a wall: then the spot is at x, z = y on it
  const g = shell.geometry, P = g.attributes.position, U = g.attributes.lmuv, I = g.index.array, m = shell.material.userData, S0 = wall == null ? 0 : wall, off = v => Math.abs((wall == null ? P.getZ(v) : P.getY(v)) - S0), PY = v => wall == null ? P.getY(v) : P.getZ(v); if (!U || !m.lm0) return;
  for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]]; if (Math.max(off(a), off(b), off(c)) > .4) continue; const ax = P.getX(a), ay = PY(a), ux = P.getX(b) - ax, uy = PY(b) - ay, vx = P.getX(c) - ax, vy = PY(c) - ay, D = ux * vy - uy * vx; if (Math.abs(D) < 1e-3) continue; const s = ((x - ax) * vy - (y - ay) * vx) / D, t = (ux * (y - ay) - uy * (x - ax)) / D; if (s < 0 || t < 0 || s + t > 1) continue;
    for (const k of ['lm0', 'lm1', 'lm2']) { const T = m[k].value, W = T.image.width, H = T.image.height, q = v => [U.getX(v) * W, (1 - U.getY(v)) * H], A = q(a), B = q(b), C = q(c), e1 = [B[0] - A[0], B[1] - A[1]], e2 = [C[0] - A[0], C[1] - A[1]], to = (X, Y) => { const S = ((X - ax) * vy - (Y - ay) * vx) / D, R = (ux * (Y - ay) - uy * (X - ax)) / D; return [A[0] + e1[0] * S + e2[0] * R, A[1] + e1[1] * S + e2[1] * R]; };
      const o = to(x, y), dx = to(x + 1, y), dy = to(x, y + 1), jx = [dx[0] - o[0], dx[1] - o[1]], jy = [dy[0] - o[0], dy[1] - o[1]], J = jx[0] * jy[1] - jx[1] * jy[0]; if (Math.abs(J) < 1e-6) return; const ex = Math.ceil((r + 3) * Math.hypot(jx[0], jy[0])) + 2, ey = Math.ceil((r + 3) * Math.hypot(jx[1], jy[1])) + 2, x0 = Math.max(0, Math.floor(o[0] - ex)), y0 = Math.max(0, Math.floor(o[1] - ey)), w = Math.min(W - x0, ex * 2), h = Math.min(H - y0, ey * 2);
      if (!T.image.getContext) { const n = document.createElement('canvas'); n.width = W; n.height = H; n.getContext('2d', { willReadFrequently: true }).drawImage(T.image, 0, 0); T.image = n; } const ctx = T.image.getContext('2d'), pic = ctx.getImageData(x0, y0, w, h), d = pic.data, ring = []; for (let n = 0; n < 28; n++) { const f = n / 28 * 2 * PI * (wall == null ? 1 : .5), X = Math.cos(f) * r, Y = Math.sin(f) * r, px = Math.round(o[0] + jx[0] * X + jy[0] * Y - x0 - .5), py = Math.round(o[1] + jx[1] * X + jy[1] * Y - y0 - .5); if (px < 0 || py < 0 || px >= w || py >= h) continue; const j = (py * w + px) * 4; ring.push([X, Y, d[j], d[j + 1], d[j + 2]]); }
      for (let j = 0; j < h; j++) for (let n = 0; n < w; n++) { const px = n + x0 + .5 - o[0], py = j + y0 + .5 - o[1], X = (px * jy[1] - py * jy[0]) / J, Y = (jx[0] * py - jx[1] * px) / J, l = Math.hypot(X, Y); if (l >= r) continue; let ws = 0; const c3 = [0, 0, 0]; for (const R of ring) { const v = 1 / ((R[0] - X) ** 2 + (R[1] - Y) ** 2 + .3); ws += v; for (let z = 0; z < 3; z++) c3[z] += R[z + 2] * v; } const z0 = (j * w + n) * 4; for (let z = 0; z < 3; z++) d[z0 + z] = c3[z] / ws; }
      ctx.putImageData(pic, x0, y0); T.needsUpdate = true; } return; }
}
export class Plants {
  constructor(C, { stairs, bath, ward, bird, show }) {
    Object.assign(this, { C, ward, bath, held: null, L: [] }); const { N, scene, st, sfx, FX, after } = C, lib = C.floors.up.z.N, water = (p, t) => { sfx.pour(); p.say(typeof t === 'string' ? t : pick(t)); };
    const drops = p => { for (let i = 0; i < 9; i++) after(i * .07, () => { const q = p.top(-4); FX.add('💧', q.add(V(Math.random() * 6 - 3, -1, 0)), { v: V(0, 0, -5), g: 40, size: 2.2, life: .7 }); }); };
    const beside = (x, y, z) => q => q[4] < z + 7 && Math.hypot((q[0] + q[1]) / 2 - x, (q[2] + q[3]) / 2 - y) > 2.5;   // stands on the floor, but is not the pot: a piece of the furniture next to it
    const by1 = beside(-147, -304, 0), ivy = pickOut(N.kshelf, [-285, -269, -57, -44, 12, 48]), bm = pickOut(bath.z.N.bstatic, [-277, -235, -263, -226.5, -1, 46], q => (q[0] + q[1]) / 2 < -257 && (q[2] + q[3]) / 2 < -243), bp = pickOut(bath.z.N.bstatic, [-163, -136, -319, -287, -1, 47], q => by1(q) || Math.hypot((q[0] + q[1]) / 2 + 160, (q[2] + q[3]) / 2 + 301) < 1.8 && q[5] > 14 && q[5] < 26), sp = pickOut(stairs.z.N.sstatic, [211, 238, -14, 14, 47.8, 92], beside(224, 1, 48)), suc = scene.children.find(o => o.name === 'potted_plant_04');
    /* m: the meshes at home, at: where the pot stands, r: the pot, R: the leaves, h: how high */
    this.add({ name: 'Вазонок', m: [N.vase], at: [-98, -6, 29.4], r: 3.2, R: 4, h: 9, small: 1, box: [-103, -93, -11, -3, 28, 40], e: p => ['понюхати', () => { sfx.pop(); p.say('Пахне мʼятою 🌿'); }], extra: p => p.home ? ['хто там шурхотить?', () => bird.call()] : null, busy: () => bird.s ? 'Зачекай, снігур ще гуляє 🐦' : '' });
    this.add({ name: 'Рослина', m: [0, 1, 2, 3, 4, 5].map(i => N['plant-g' + i]), at: [113, -24, 0], r: 6, R: 12, h: 21, reach: 100, box: [103, 123, -34, -14, 0, 34], tall: () => 21 + (st.plant > 4 ? 24 : st.plant), e: p => ['полити', () => { sfx.pour(); drops(p); after(.8, () => { if (st.plant < 5) { st.plant++; show('plant', 'g' + st.plant); this.same(p); } p.say(st.plant >= 5 ? 'Розквітла! 🌸' : 'Росте… 🌱 ' + st.plant + '/5'); }); }] });
    this.add({ name: 'Сукулент', m: [suc], at: [122, -76, suc.position.z], r: 5, R: 6, h: 18, small: 1, e: p => ['полити', () => water(p, ['💧 Дякую!', '🌵 Не перелий'])] });
    this.add({ name: 'Монстера', m: [N.monst], at: [102, -258, 0], r: 7.2, R: 16, h: 26, box: [92, 112, -268, -248, 0, 34], e: p => ['полити', () => { if (p.home) C.lounge.shake('monst', 1.6); water(p, 'Випустила новий листочок! 🌿'); }] });
    this.add({ name: 'Плющ', m: [ivy], wall: [-277, 36, 16, -46], at: [-277, -50, 34.5], r: 3, R: 7, h: 9, small: 1, flat: 1, box: [-283, -271, -56, -46, 18, 42], e: p => ['полити', () => water(p, p.home ? 'Росте просто в борщ 🌿' : 'Тут теж непогано плестися 🌿')] });
    this.add({ name: 'Оливка', m: [N.kplant], at: [-151, -207, 0], r: 7, R: 11, h: 57, e: p => ['полити', () => water(p, 'Обіцяє оливки у 2031 році 🫒')] });
    [[322, 867, 'uplant0', 16], [168, 871, 'uplant1', 14]].forEach(([x, y, n, R]) => this.add({ name: 'Монстера', m: [lib[n]], at: [x, y, 0], r: 8, R, h: 44, box: [x - 9, x + 9, y - 9, y + 9, 0, 44], e: p => ['полити', () => water(p, ['Дякую! Новий листок скоро 🌿', 'Буль-буль 💧'])] }));
    this.add({ name: 'Монстера', m: [bm], at: [-252, -238, 0], r: 6, R: 11, h: 32, zone: bath.z, e: p => ['протерти листя', () => { sfx.swoosh(); p.say(pick(['Блищить! 🌿', 'Любить пару. Росте, як на дріжджах'])); }] });
    this.add({ name: 'Пальма', m: [bp], at: [-147, -304, 0], r: 6, R: 11, h: 24, zone: bath.z, e: p => ['полити', () => water(p, 'Майже Балі 🌴')] });
    this.add({ name: 'Пальмочка', m: [sp], at: [224, 1, 48], r: 6, R: 9, h: 20, zone: stairs.z, reach: 90, box: [216, 232, -8, 10, 48, 78], e: p => ['полити', () => water(p, 'Росте до другого поверху 🌱')] });
    /* while one is carried: it can be put down, and doors and the lift work; nothing else */
    const { me } = C; C.hit({ zone: '*', low: 1, carry: 1, reach: 1e4, when: () => !!this.held, box: () => [me.x - 9, me.x + 9, me.y - 9, me.y + 9, me.z - 60, me.z + 60], name: '', e: () => [this.spot().ok ? 'поставити тут' : 'тут не стане', () => { const p = this.held, s = this.spot(true); if (!s.ok) { sfx.creak(); return C.toast(s.why || 'Тут замало місця для рослини 🪴'); } this.put(p, s.x, s.y, s.z); }], f: ['віднести на місце', () => { const p = this.held; this.back(p); C.toast(p.name + ' знову на своєму місці 🪴'); }] });
  }
  add(p) {
    const { C } = this, { scene, me } = C, N_ = C.N, [x, y, z] = p.at; Object.assign(p, { home: true, x, y, z, a: 0, id: 'plant' + this.L.length });
    /* the old one goes into a group of its own, so that it can be hidden whatever its meshes do */
    const par = p.m[0].parent, G = p.base = new THREE.Group(); par.add(G); p.m.forEach(m => { m.userData.plant = 1; G.add(m); m.updateMatrixWorld(true); });
    const o = p.o = new THREE.Group(); o.name = 'рослина'; o.visible = false; p.c = p.m.map(m => { const g = m.geometry.clone().applyMatrix4(m.matrixWorld).translate(-x, -y, -z), q = new THREE.Mesh(g, LITMAT); q.userData.full = g; if (p.flat) q.userData.laid = lay(g); g.computeBoundingSphere(); o.add(q); return q; }); moving(o); scene.add(o); this.same(p);
    if (!p.zone) { let s = C.solids.find(s => s.r && !s.dyn && Math.hypot(s.x - x, s.y - y) < 1.5); if (!s) { s = C.solidDisc(x, y, p.r); s.off = z > 10; } p.s = s; } else if (z < 1) p.s = C.solids.find(s => s.r && Math.hypot(s.x - x, s.y - y) < 1.5); if (!p.s) { p.s = C.solidDisc(x, y, p.r); p.s.off = true; } p.s.dyn = 1; p.solid = !p.s.off;
    p.sh = C.blob(p.r * 1.7); p.sh.visible = false; p.top = (k = 3) => V(p.x, p.y, p.z + (p.tall ? p.tall() : p.h) + k); p.say = t => C.say(p.id, t, () => p.top(6));
    p.floor = z > 3 ? null : p.zone ? p.zone.shell : y > 400 ? C.floors.up.z.shell : x < -138 ? N_.kshell : N_.shell; const B = p.box || (b => [b.min.x + 1, b.max.x - 1, b.min.y + 1, b.max.y - 1, b.min.z, b.max.z])(new THREE.Box3().setFromObject(G)), plants = this;
    C.hit({ get zone() { return plants.where(p); }, when: () => this.held !== p && !p.mate && (p.home || floorOf(p.x, p.y) === floorOf(me.x, me.y)), box: () => { if (p.home) return B; const r = Math.min(10, p.R * .8); return [p.x - r, p.x + r, p.y - r, p.y + r, p.z, p.z + (p.tall ? p.tall() : p.h)]; }, name: p.name, reach: p.reach, e: () => p.e(p), f: ['взяти й понести', () => this.take(p)], r: () => p.extra ? p.extra(p) : null }); this.L.push(p);
  }
  /* the copy shows the same stage of growth */
  same(p) { p.c.forEach((q, i) => { q.visible = p.m.length < 2 || i === this.C.st.plant; }); }
  /* which room is it in, in the words of game.js, place() */
  where(p) { if (p.home) return p.zone ? p.zone.id : ''; return inWard(p.x, p.y) ? 'w' : p.x < -138 && p.y < -227 && p.y > -316 ? 'b' : ''; }
  zoneOf(w) { return w === 'w' ? this.ward.z : w === 'b' ? this.bath.z : null; }
  light(p, w) { const z = w === 's' ? this.C.stairs.z : this.zoneOf(w); if (p.lit === w) return; p.lit = w; p.c.forEach(q => { q.material = LITMAT; }); relight(p.o, z); }
  take(p) {
    const { C } = this; if (this.held) return; const b = p.busy && p.busy(); if (b) return C.toast(b); if (C.kitchen.meal.carry || C.wardrobe.hold || C.wardrobe.boxer || C.floors.up.coffee.held || C.hand.it) return C.toast('Спершу звільни руки 🙌');
    this.lift(p); this.held = p; if (p.flat) p.c[0].geometry = p.c[0].userData.full; C.cam.add(p.o); p.o.visible = true; p.lit = null; this.t = 0; C.sfx.swoosh();
  }
  /* out of its place: into my hands, or into the hands of another player (p.mate, multi/sync/room.js) */
  lift(p) { const { C } = this; if (!p.clean) { p.clean = 1; if (p.floor) clean(p.floor, p.x, p.y, p.r + 5); if (p.wall) clean(C.N.kshell, ...p.wall); } p.home = false; p.base.visible = false; p.s.off = true; p.sh.visible = false; }
  put(p, x, y, z) { this.held = null; this.place(p, x, y, z, this.C.me.yaw); this.C.sfx.thud(); p.say(pick(['Ідеальне місце 🪴', 'О, тут світліше! 🌿', 'Новий краєвид, дякую! 🌱'])); }
  place(p, x, y, z, a) {
    const { C } = this; p.mate = null; Object.assign(p, { x, y, z, a }); if (p.flat) p.c[0].geometry = p.c[0].userData.laid; C.scene.add(p.o); p.o.scale.setScalar(1); p.o.rotation.set(0, 0, p.a); p.o.position.set(x, y, z); p.lit = null; this.light(p, this.where(p)); p.o.traverse(q => q.layers.disable(6));
    const floor = z < 3; Object.assign(p.s, { x, y, off: !floor }); p.sh.position.set(x, y, z + .3); p.sh.visible = true; relight(p.sh, this.zoneOf(this.where(p))); this.up(p, .001);
  }
  back(p) { const { C } = this; if (this.held === p) this.held = null; p.mate = null; [p.x, p.y, p.z] = p.at; p.home = true; C.scene.add(p.o); p.o.visible = false; p.base.visible = true; p.sh.visible = !!p.floor; p.sh.position.set(p.x, p.y, C.floorZ(p.x, p.y) + .3); relight(p.sh, p.zone || null); Object.assign(p.s, { x: p.x, y: p.y, off: !p.solid }); C.sfx.thud(); }
  /* where it would stand now: the place that the player looks at, or the nearest one with room */
  spot(now) { const { C } = this, p = this.held, { me } = C, k = [me.x, me.y, me.yaw, me.pitch].map(v => v.toFixed(1)).join(); if (!now && this.sp && this.sid === p.id && (this.sk === k ? C.T() - this.sT < .5 : C.T() - this.sT < .15)) return this.sp; this.sk = k; this.sid = p.id; this.sT = C.T(); return this.sp = this.find(p); }
  find(p) {
    const { C } = this, { me } = C, no = why => ({ ok: false, why }), w = C.place(); if (me.up || w === 's') return no('На сходах її хтось перечепить 🪴'); if (me.seat || me.ride) return no('Спершу встань 🪴');
    const dir = V(0, 0, -1).transformDirection(C.cam.matrixWorld), near = p.r + 8, h = Math.hypot(dir.x, dir.y) || .01; if (p.small) { const s = this.shelf(p, dir); if (s) return s; }
    let d = dir.z < -.12 ? me.z / -dir.z * h : 30; d = Math.max(near, Math.min(56, d)); const X = me.x + dir.x / h * d, Y = me.y + dir.y / h * d;
    for (let r = 0; r <= 20; r += 2) for (let i = 0, n = r ? Math.ceil(r * 1.6) : 1; i < n; i++) { const a = i / n * 2 * PI, x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r; if (Math.hypot(x - me.x, y - me.y) >= near && this.fits(p, x, y, w)) return { x, y, z: w ? 0 : C.floorZ(x, y), ok: true }; } return no();
  }
  fits(p, x, y, w) {
    const { C } = this, { me } = C, { r } = p, far = (a, b, m) => Math.hypot(a - x, b - y) >= m; if (x > 1000 /* the roof is for jumping */ || (inWard(x, y) ? 'w' : x < -138 && y < -227 && y > -316 ? 'b' : '') !== w || floorOf(x, y) !== floorOf(me.x, me.y)) return false;
    if ((w === 'b' ? bathSpace(x, y) : room(x, y)) < Math.max(r + 1, p.R * .9)) return false; if (!w && y < 400 && !C.doors.sees(me.x, me.y, x, y)) return false;
    /* doors, the lift, the arch, the stairs, the lid of the hatch */
    const inn = (a, b, c, d) => x > a - r && x < b + r && y > c - r && y < d + r; if (w === 'w' ? inn(-98, -60, -318, -285) : w === 'b' ? inn(-170, -134, -256, -224) || inn(-202, -189, -316, -275) /* the stool */ : y > 400 ? Object.values(STOPS).some(s => inn(s.x - 22, s.x + 22, 700, 762)) || inn(205, 240, 842, 890) : inn(-96, 24, -300, -245) || inn(-170, -98, -140, -84) || inn(-131, -100, -262, -222) || inn(112, 154, -272, -196) || inn(136, 282, -290, -228) || inn(164, 214, -132, -90) || inn(110, 130, -285, -264)) return false;
    if (!w && y < 400) { if (((x) / (62 + r)) ** 2 + ((y + 114) / (36 + r)) ** 2 < 1) return false; for (let a = 0; a < 6.3; a += .16) if (!far(...C.skate(a), r + 9)) return false; for (const [a, b] of [[-284, -148], [-251.5, -156], [84, -188.4], [62, -252], [-103.5, -214.5], [-98, -219], [-58, -214], [68, -172], [18, -126]]) if (!far(a, b, r + 12)) return false; for (const f in STOPS) for (const [a, b] of WAIT[f] || []) if (!far(STOPS[f].x + a, STOPS[f].w + b, r + 7.5)) return false; }
    if (y > 400) for (const f in STOPS) for (const [a, b] of WAIT[f] || []) if (!far(STOPS[f].x + a, STOPS[f].w + b, r + 7.5)) return false;
    for (const s of this.seats()) if (!far(s[0], s[1], r + 9)) return false;
    for (const s of C.solids) { if (s.off || s === p.s) continue; if (s.r ? Math.hypot(x - s.x, y - s.y) < s.r + r : Math.hypot(Math.max(s.x0 - x, 0, x - s.x1), Math.max(s.y0 - y, 0, y - s.y1)) < r) return false; } for (const q of this.L) if (q !== p && q !== this.held && !q.mate && q.z < 30 && !far(q.x, q.y, (q.R + p.R) * .8)) return false; return this.alone(x, y, r);
  }
  /* nobody stands there, and nobody is on the way there */
  alone(x, y, r) { const { P } = this.C; for (const k in P) { const p = P[k], q = p.root.position; if (!p.root.visible || !p.root.parent) continue; if (Math.hypot(q.x - x, q.y - y) < r + 9) return false; let a = q.x, b = q.y; for (const [c, d] of p.trail || []) { const u = c - a, v = d - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1))); if (Math.hypot(a + u * t - x, b + v * t - y) < r + 8) return false; a = c; b = d; } } return true; }
  /* where people sit, stand and work, and where they get up */
  seats() { if (this.S) return this.S; const S = this.S = [], put = s => { if (s && s.x != null) S.push([s.x, s.y]); for (const k of ['from', 'way']) if (s && Array.isArray(s[k]) && typeof s[k][0] === 'number') S.push(s[k]); }; for (const L of Object.values(this.C.guests.places)) L.forEach(put); Object.values(this.C.HOME).forEach(put); return S; }
  /* a small pot on furniture: flat, empty, and nothing above it */
  shelf(p, dir) {
    const { C } = this, ray = this.ray || (this.ray = new THREE.Raycaster()), { me } = C; if (C.place()) return null; const spot = [me.x < -134, me.x > 134, floorOf(me.x, me.y), p.id].join(); if (!this.M || this.mk !== spot || C.T() - this.mT > 3) { this.mT = C.T(); this.mk = spot; this.M = []; const who = new Set(Object.values(C.P).map(q => q.root)), go = o => { if (!o.visible || who.has(o) || o === C.cam || o === p.o) return; if (o.isMesh && !o.isInstancedMesh && o.geometry.attributes.mi) this.M.push(o); o.children.forEach(go); }; go(C.scene); }
    const cast = (from, d, far) => { ray.set(from, d); ray.far = far; ray.layers.enableAll(); return ray.intersectObjects(this.M, false)[0]; }, flat = q => q && q.point.z > 5 && q.point.z < 48 && q.face && q.face.normal.clone().transformDirection(q.object.matrixWorld).z > .9; let h = cast(V(me.x, me.y, me.z), dir, 62); if (!h) return null; if (!flat(h)) h = cast(h.point.clone().addScaledVector(dir, -p.r - 1).add(V(0, 0, 2)), V(0, 0, -1), 22); if (!flat(h)) return null;   // looks at the wall behind the top, or at what stands on it: what is just below?
   
    const no = { ok: false, why: 'Сюди не поставити 🪴' }, { x, y, z } = h.point; for (let o = h.object; o; o = o.parent) if (NOT_ON.test(o.name)) return no; if (y < 0 && y > -17 && x < 130 && x > -130) return no;   /* the cat walks on the sill */
    const top = this.tops(x, y, z, p.h * .8);
    /* the spot itself, or the nearest one on the same top */
    for (let r = 0; r <= 9; r += 1.5) for (let i = 0, n = r ? Math.ceil(r * 2.5) : 1; i < n; i++) { const a = i / n * 2 * PI, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; if (this.stands(p, X, Y, z, top)) return { x: X, y: Y, z, ok: true }; } return no;
  }
  /* how high the things round the spot reach, a square of 1 × 1 cells, 20 to each side; only what is between the top itself and the leaves counts */
  tops(x, y, z, h) {
    const k = [Math.round(x / 3), Math.round(y / 3), Math.round(z * 2), h].join(); if (this.tk === k && this.tM === this.M) return this.tg; this.tk = k; this.tM = this.M; const R = 20, W = 2 * R, g = this.tg = { x: Math.floor(x) - R, y: Math.floor(y) - R, W, H: new Float32Array(W * W).fill(-99) }, b = new THREE.Box3(V(g.x, g.y, z - 3), V(g.x + W, g.y + W, z + h)), c = new THREE.Box3(), t = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
    for (const m of this.M) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); if (!c.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld).intersectsBox(b)) continue; const P = m.geometry.attributes.position, I = m.geometry.index, n = I ? I.count : P.count;
      for (let i = 0; i < n; i += 3) { for (let j = 0; j < 3; j++) t[j].fromBufferAttribute(P, I ? I.getX(i + j) : i + j).applyMatrix4(m.matrixWorld); const [A, B, C] = t; if (Math.max(A.x, B.x, C.x) < b.min.x || Math.min(A.x, B.x, C.x) > b.max.x || Math.max(A.y, B.y, C.y) < b.min.y || Math.min(A.y, B.y, C.y) > b.max.y || Math.max(A.z, B.z, C.z) < b.min.z || Math.min(A.z, B.z, C.z) > b.max.z) continue;
        const Q = Math.min(300, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / .7) + 1); for (let u = 0; u <= Q; u++) for (let v = 0; v <= Q - u; v++) { const e = u / Q, f = v / Q, r = 1 - e - f, q = A.z * r + B.z * e + C.z * f, X = Math.floor(A.x * r + B.x * e + C.x * f) - g.x, Y = Math.floor(A.y * r + B.y * e + C.y * f) - g.y; if (X < 0 || Y < 0 || X >= W || Y >= W || q > z + h || q < z - 3) continue; if (q > g.H[Y * W + X]) g.H[Y * W + X] = q; } } }
    return g;
  }
  stands(p, x, y, z, g) {
    if (this.seats().some(s => Math.hypot(s[0] - x, s[1] - y) < p.R + 7)) return false; for (const q of this.L) if (q !== p && !q.mate && Math.abs(q.z - z) < 20 && Math.hypot(q.x - x, q.y - y) < (q.r + p.r) * 1.1) return false;
    const R = Math.max(p.r, p.R * .9), n = Math.ceil(R); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const l = Math.hypot(i, j); if (l > R) continue; const X = Math.floor(x + i) - g.x, Y = Math.floor(y + j) - g.y, H = X < 0 || Y < 0 || X >= g.W || Y >= g.W ? 99 : g.H[Y * g.W + X]; if (H > z + .7 || l <= p.r && H < z - .6) return false; }
    return this.alone(x, y, 2);
  }
  /* people and animals go round it (crowd.js) */
  block(extra) { for (const p of this.L) if (p !== this.held && !p.mate && p.z < 3) extra.push([p.x, p.y, Math.max(p.r, p.R * .75), '']); }
  /* it lands softly: a small squash */
  up(p, t) { p.pop = t; }
  tick(dt) {
    const { C } = this, { me } = C, p = this.held; const J = C.jump; for (const q of this.L) { /* a pot on furniture stands in the way only of somebody who has jumped up there */ if (q !== p && q.z > 3) q.s.off = !(J && J.high && J.z > q.z - 3 && J.z < q.z + q.h); if (q !== p) { const here = floorOf(q.x, q.y) === floorOf(me.x, me.y); if (!q.home) q.o.visible = here && !q.mate; q.sh.visible = here && !q.mate && (!q.home || !!(q.floor && q.clean)); } if (q.pop) { q.pop += dt; const u = Math.min(1, q.pop / .4), k = Math.sin(u * PI * 2) * .06 * (1 - u); q.o.scale.set(1 + k, 1 + k, 1 - k); if (u >= 1) { q.pop = 0; q.o.scale.setScalar(1); } } }
    if (!p) return; if (!C.playing()) return this.back(p);
    /* in the hands, a little to the right; made smaller and nearer by the same factor, so that it looks its size and does not go into walls */
    this.t = Math.min(1, this.t + dt * 4); const h = p.tall ? p.tall() : p.h, big = Math.min(1, 24 / h), k = .3, e = this.t * (2 - this.t), sway = Math.sin(me.bob) * .5; p.o.scale.setScalar(k * big); p.o.position.set((p.small ? 7 : 13) * k, ((p.small ? -11 : -23) - (1 - e) * 14 + sway) * k, (p.small ? -22 : -34) * k); p.o.rotation.set(-PI / 2 + .1, 0, 0); this.light(p, C.place()); p.o.traverse(q => q.layers.enable(6));
  }
}
