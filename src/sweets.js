/* The treats from the cupboards: a bar of chocolate in paper and foil, a nut bar in a flow pack, a twisted candy and a lollipop.
   Each lies flat, long side along x, its bottom at z = 0, and is made of the very parts that come apart when it is opened and eaten: the wrapper's strips bend back, the food breaks off piece by piece.
   model(id) = { o, open(u) 0 … 1, bite(n) n pieces gone, n, at(n) where the mouth goes, trash } */
import * as THREE from 'three';
import { make, mat, LITMAT } from './mesh.js';
import { canvasTex } from './fx.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
const GEO = {}, geo = (k, f) => GEO[k] || (GEO[k] = make(f).geometry), mesh = g => new THREE.Mesh(g, LITMAT);

/* the printed paper */
const TEX = {}, tex = (id, bg, fg, stripe, word) => TEX[id] || (TEX[id] = new THREE.MeshBasicMaterial({ color: '#ded5cb', side: THREE.DoubleSide, map: canvasTex(256, 128, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = stripe; x.fillRect(0, 6, w, 12); x.fillRect(0, h - 18, w, 12); for (let i = 0; i < 26; i++) { x.beginPath(); x.arc((i * 67) % w, 24 + (i * 41) % (h - 48), 2 + i % 3, 0, 7); x.fill(); } x.fillStyle = fg; x.font = '800 50px Rubik,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word, w / 2, h / 2 + 3, w - 30); }) }));
const grid = (nu, nv) => { const I = []; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1; I.push(a, c, b, b, c, d); } return I; };

/* a strip of wrapper: from the hinge at x = h it runs to its tip at x0, on the side a of the bar (0 = +y, PI/2 = the top). open curls it back over the fingers.
   It is printed outside and has another side inside */
function strip(o, { h, x0, x1, a, d, w, zc, inner, outer, zig = 0, crimp = .8 }) {
  const NU = 16, NV = 6, L = h - x0, n = (NU + 1) * (NV + 1), parts = [];
  for (const s of [0, 1]) { const g = new THREE.BufferGeometry(), P = new Float32Array(n * 3); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); const I = grid(NU, NV); if (s) for (let k = 0; k < I.length; k += 3) [I[k + 1], I[k + 2]] = [I[k + 2], I[k + 1]]; g.setIndex(I);
    let m; if (!s && outer.isMaterial) { const uv = new Float32Array(n * 2); for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) { const k = i * (NV + 1) + j; uv[k * 2] = (h - i / NU * L - x0) / (x1 - x0); uv[k * 2 + 1] = 1 - j / NV; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); m = new THREE.Mesh(g, outer); } else { g.setAttribute('mi', new THREE.BufferAttribute(new Float32Array(n).fill(s ? inner : outer), 1)); m = mesh(g); }
    m.frustumCulled = false; o.add(m); parts.push(g); }
  const ca = Math.cos(a), sa = Math.sin(a);
  return open => { let x = h, out = d; const [A, B] = parts.map(g => g.attributes.position.array);
    for (let i = 0; i <= NU; i++) { const u = i / NU, phi = open * 2.75 * Math.pow(u, .55); if (i) { x -= Math.cos(phi) * L / NU; out += Math.sin(phi) * L / NU; }
      const tip = sm((u * L - L + .34) / .34) * (1 - cl(open * 2.5)), dd = out - d * tip * crimp;
      for (let j = 0; j <= NV; j++) { const v = j / NV * 2 - 1, k = (i * (NV + 1) + j) * 3, z = i === NU && zig && j % 2 ? zig : 0, ww = v * w * (1 + .02 * Math.sin(j * 2.3 + i * 1.7) * open); A[k] = x + z; A[k + 1] = ca * dd - sa * ww; A[k + 2] = zc + sa * dd + ca * ww; /* the other side lies just under, square to the strip wherever it has turned */ const under = dd - .025 * Math.cos(phi); B[k] = x + z - .025 * Math.sin(phi); B[k + 1] = ca * under - sa * ww; B[k + 2] = zc + sa * under + ca * ww; } }
    for (const g of parts) { g.attributes.position.needsUpdate = true; if (g.attributes.mi) g.computeVertexNormals(); } };
}
/* the part of the wrapper that stays in the fingers: a sleeve from h to the closed end at x1 */
function sleeve(o, { h, x0, x1, W, H, paper, print, zig = 0 }) {
  o.add(mesh(geo(['sleeve', h, W, H, paper, zig].join(), q => { const xs = [h, x1 - .28, x1], ring = k => { const f = k === 2 ? .12 : 1, x = xs[k]; return [[x, W, H - H * f], [x, W, H + H * f], [x, -W, H + H * f], [x, -W, H - H * f]]; };
    for (let k = 0; k < 2; k++) for (const e of print ? [0, 2, 3] : [0, 1, 2, 3]) { const A = ring(k), B = ring(k + 1), a = A[e], b = A[(e + 1) % 4], c = B[(e + 1) % 4], d = B[e], P = [...a, ...b, ...c, ...d]; if (zig && k) { c[0] -= 0; } const n = V(d[0] - a[0], d[1] - a[1], d[2] - a[2]).cross(V(b[0] - a[0], b[1] - a[1], b[2] - a[2])).normalize().negate(); q.raw(P, [n, n, n, n].flatMap(v => [v.x, v.y, v.z]), [0, 2, 1, 0, 3, 2], paper); }
    q.box(x1 - .04, x1, -W, W, H - H * .14, H + H * .14, paper, .02); })));
  if (print) { const u = x => (x - x0) / (x1 - x0), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([h, -W, 2 * H, x1 - .28, -W, 2 * H, x1, -W, H * 1.12, h, W, 2 * H, x1 - .28, W, 2 * H, x1, W, H * 1.12], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([u(h), 0, u(x1 - .28), 0, 1, 0, u(h), 1, u(x1 - .28), 1, 1, 1], 2)); g.setIndex([0, 1, 4, 0, 4, 3, 1, 2, 5, 1, 5, 4]); o.add(new THREE.Mesh(g, print)); }
}
/* a column of a bar between two broken or bitten edges xl(y), xr(y); face = the layers seen where it came apart */
function slab(q, xl, xr, W, z0, z1, side, face) {
  const N = 12, ys = Array.from({ length: N + 1 }, (_, i) => -W + i / N * 2 * W), quad = (a, b, c, d, m) => { const n = V(c[0] - a[0], c[1] - a[1], c[2] - a[2]).cross(V(d[0] - b[0], d[1] - b[1], d[2] - b[2])).normalize(); q.raw([...a, ...b, ...c, ...d], [n, n, n, n].flatMap(v => [v.x, v.y, v.z]), [0, 1, 2, 0, 2, 3], m); };
  for (let i = 0; i < N; i++) { const y0 = ys[i], y1 = ys[i + 1], a = xl(y0), b = xl(y1), c = xr(y0), d = xr(y1);
    quad([a, y0, z1], [c, y0, z1], [d, y1, z1], [b, y1, z1], side); quad([a, y0, z0], [b, y1, z0], [d, y1, z0], [c, y0, z0], side);
    for (const [f0, f1, m] of face) { const p = mix(z0, z1, f0), r = mix(z0, z1, f1); quad([a, y0, p], [a, y0, r], [b, y1, r], [b, y1, p], m); quad([c, y0, p], [d, y1, p], [d, y1, r], [c, y0, r], m); } }
  for (const s of [-1, 1]) { const y = s * W, a = xl(y), c = xr(y), P = [[a, y, z0], [c, y, z0], [c, y, z1], [a, y, z1]]; s < 0 ? quad(...P, side) : quad(P[1], P[0], P[3], P[2], side); }
}

function choco() {
  const o = new THREE.Group(), C = mat('#5a2d18', .3), L = mat('#8d5634', .65), J = [[0, 0, 0, 0, 0], [.02, -.08, .07, -.04, .06], [-.06, .05, -.03, .08, -.05], [.05, -.04, .08, -.06, .02], [0, 0, 0, 0, 0]];
  const edge = k => y => { const u = cl((y + .76) / 1.52) * 4, i = Math.min(3, u | 0); return -1.5 + .75 * k + mix(J[k][i], J[k][i + 1], u - i); };
  const food = [0, 1, 2, 3].map(k => mesh(geo('choco' + k, q => { slab(q, edge(k), edge(k + 1), .76, .07, .33, C, [[0, 1, k ? L : C]]); for (const y of [-.38, .38]) q.box(-1.5 + .75 * k + .14, -1.5 + .75 * (k + 1) - .14, y - .26, y + .26, .3, .41, C, .08); })));
  o.add(...food);
  const print = tex('choco', '#245a86', '#fdf3de', '#cfe6f4', 'Зимова'), paper = mat('#245a86', .7), foil = mat('#e6ebf2', .2, { metal: .5, emit: .16 }), W = .85, H = .225, h = .6, x0 = -1.7, x1 = 1.7, base = { h, x0, x1, inner: foil, zc: H };
  sleeve(o, { h, x0, x1, W, H, paper, print });
  const strips = [strip(o, { ...base, a: PI / 2, d: H, w: W, outer: print }), strip(o, { ...base, a: -PI / 2, d: H, w: W, outer: paper }), strip(o, { ...base, a: 0, d: W, w: H, outer: paper, crimp: 0 }), strip(o, { ...base, a: PI, d: W, w: H, outer: paper, crimp: 0 })];
  return { o, n: 4, food, crumb: '#5a2d18', open: u => strips.forEach((f, i) => f(sm((u - [0, .3, .15, .22][i]) / .62) * [.66, .9, .52, .52][i])), at: n => V(-1.5 + .75 * n, 0, .22), trash: 'foil', look: 'choco' };
}
function bar() {
  const o = new THREE.Group(), C = mat('#4a2413', .28), W = .52, NUT = mat('#e3b266', .55), face = [[0, .14, C], [.14, .52, mat('#eed3a4', .75, { kind: 'noise', scale: 6, c2: '#d9b57c' })], [.52, .83, mat('#cf7d1f', .18, { emit: .1 })], [.83, 1, C]];
  const edge = k => y => -1.45 + .725 * k + (k > 0 && k < 4 ? .2 * Math.abs(Math.sin((y + W) / (2 * W) * 3 * PI)) : 0);
  const food = [0, 1, 2, 3].map(k => mesh(geo('bar' + k, q => { slab(q, edge(k), edge(k + 1), W, .06, .52, C, k ? face : [[0, 1, C]]); for (let i = 0; i < 4; i++) q.limb([[-1.4 + .725 * k + i * .14, -W * .9, .5], [-1.3 + .725 * k + i * .14, 0, .555], [-1.4 + .725 * k + i * .14, W * .9, .5]], [.02, .035, .02], C);
    if (k) for (const [y, z] of [[-.3, .2], [.08, .28], [.33, .18], [-.05, .15]]) q.se(edge(k)(y) - .02, y, z, .07, .09, .06, NUT, 1, 1, 8, 5); })));
  o.add(...food);
  const print = tex('bar', '#c22f36', '#ffe27a', '#f4a62a', 'Гав-бар'), paper = mat('#c22f36', .35), foil = mat('#eef1f6', .2, { metal: .5, emit: .18 }), H = .3, w = .62, h = .55, x0 = -1.63, x1 = 1.7, base = { h, x0, x1, inner: foil, zc: H, zig: .07, crimp: .93 };
  sleeve(o, { h, x0, x1, W: w, H, paper, print });
  const strips = [strip(o, { ...base, a: PI / 2, d: H, w, outer: print }), strip(o, { ...base, a: -PI / 2, d: H, w, outer: paper }), strip(o, { ...base, a: 0, d: w, w: H, outer: paper, crimp: 0, zig: -.08 }), strip(o, { ...base, a: PI, d: w, w: H, outer: paper, crimp: 0, zig: -.08 })];
  return { o, n: 4, food, crumb: '#c98f4e', open: u => strips.forEach((f, i) => f(sm((u - [0, .34, .14, .2][i]) / .6) * [.64, .85, .5, .5][i])), at: n => V(-1.45 + .725 * n, 0, .3), trash: 'wrap', look: 'bar' };
}
/* a candy: the two ends of the paper untwist, then the paper rolls out flat under it */
function candy() {
  const o = new THREE.Group(), C = mat('#4a2413', .22), food = [-1, 1].map(s => mesh(geo('candy' + s, q => { const r = q.sub(0, 0, .26, { ry: s * PI / 2 }); r.lathe(0, 0, [[.23, 0], [.24, .25], [.22, .55], [.15, .74], [.04, .82]], C, 20, 1.55); r.cyl(0, 0, -.004, .004, .21, mat('#f2c35e', .3, { emit: .12 }), .17, 18); })));
  o.add(...food);
  const NU = 40, NV = 24, n = (NU + 1) * (NV + 1), g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), uv = new Float32Array(n * 2), xs = i => -1.65 + i / NU * 3.3;
  for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) { const k = i * (NV + 1) + j; uv[k * 2] = i / NU; uv[k * 2 + 1] = j / NV; }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(grid(NU, NV));
  const m = new THREE.MeshBasicMaterial({ color: '#e8dfd8', side: THREE.DoubleSide, map: canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#7b3fa0'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8bf4a'; for (let i = -4; i < 20; i++) { x.save(); x.translate(i * 18, 0); x.rotate(.45); x.fillRect(0, -20, 5, h + 60); x.restore(); } x.fillStyle = '#7b3fa0'; x.fillRect(64, 8, 128, 34); x.fillRect(64, h - 42, 128, 34); x.fillStyle = '#fff3c8'; x.font = '800 30px Rubik,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Ням', w / 2, 25); x.fillText('Ням', w / 2, h - 25); }) }), wrap = new THREE.Mesh(g, m); wrap.frustumCulled = false; o.add(wrap);
  const open = u => { const tw = sm(u / .45), op = sm((u - .4) / .6);
    for (let i = 0; i <= NU; i++) { const x = xs(i), ax = Math.abs(x), tail = cl((ax - .84) / .16), flare = cl((ax - 1) / .65), R0 = ax < .84 ? .25 * Math.max(.5, Math.sqrt(1 - (x / 1.05) ** 2)) : mix(mix(.17, .06, tail), .2, flare), R = mix(R0, .28, op);
      for (let j = 0; j <= NV; j++) { const k = (i * (NV + 1) + j) * 3, th = (j / NV - .5) * 2 * PI, pleat = 1 + .28 * flare * Math.cos(9 * th) * (1 - op), al = th * (1 - op * .995), q = 1 - op * .995, spin = (1 - tw) * (ax > .84 ? (ax - .84) * 5.5 * Math.sign(x) : 0);
        const y = R * Math.sin(al) / q * pleat, z = R * (1 - Math.cos(al)) / q * pleat - R * pleat, c = Math.cos(spin), s = Math.sin(spin), lift = mix(.26, .03, op) + (op * .06 * Math.sin(i * 1.9 + j * 2.7));
        P[k] = x * mix(1, ax > 1 ? .9 : 1, op); P[k + 1] = (y * c - z * s) * mix(1.55, 1, op); P[k + 2] = lift + (y * s + z * c) + op * R; } }
    g.attributes.position.needsUpdate = true; };
  return { o, n: 2, food, crumb: '#4a2413', open, at: n => V(-.8 + .8 * n, 0, .26), trash: 'candy', look: 'candy' };
}
/* a lollipop under cellophane tied with a ribbon; five licks and only the stick is left */
function lolly() {
  const o = new THREE.Group(), X = -.76, Z = .28, disc = mesh(geo('lolly', q => { q.se(0, 0, 0, .84, .84, .19, mat('#e8436a', .16, { emit: .1 }), .85, 1, 30, 10); for (const s of [-1, 1]) q.tube(Array.from({ length: 46 }, (_, i) => { const a = i * .34, r = .05 + i / 45 * .66; return [Math.cos(a) * r, Math.sin(a) * r, s * .19 * Math.sqrt(Math.max(.1, 1 - (r / .86) ** 2))]; }), .055, mat('#fff1f5', .16, { emit: .14 }), { seg: 90, ring: 5 }); }));
  disc.position.set(X, 0, Z);
  const shine = mesh(geo('shine', q => { q.se(-.28, .34, .2, .2, .11, .02, mat('#ffffff', .05, { emit: .55 }), 1, 1, 10, 6); q.ball(.03, .46, .18, .045, mat('#ffffff', .05, { emit: .6 }), 7); })); shine.visible = false; disc.add(shine);
  const stick = mesh(geo('stick', q => q.limb([[X, 0, Z], [1.66, 0, Z]], [.085, .085], mat('#f6efe0', .6)))); o.add(stick, disc);
  const film = new THREE.MeshBasicMaterial({ color: '#dff0ff', transparent: true, opacity: .26, depthWrite: false, side: THREE.DoubleSide }), cello = new THREE.Group(), bag = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), film); bag.scale.set(.89, .89, .25);
  const neck = new THREE.Mesh(new THREE.ConeGeometry(.3, .55, 9, 1, true).rotateZ(PI / 2), film); neck.position.x = 1.14;
  const glint = mesh(geo('glint', q => { q.tube([[-.5, .5, .2], [-.12, .7, .21], [.3, .62, .2]], [.012, .035, .012], mat('#ffffff', .1, { emit: .6 })); }));
  const bow = mesh(geo('bow', q => { q.sub(.92, 0, 0, { ry: PI / 2 }).torus(0, 0, 0, .14, .045, mat('#3f9a5a', .3), 'z', 14); for (const s of [-1, 1]) q.tube([[.92, s * .12, .05], [1.12, s * .42, .03], [1.3, s * .5, -.08]], [.055, .045, .02], mat('#3f9a5a', .3)); }));
  cello.add(bag, neck, glint, bow); cello.position.set(X, 0, Z); neck.position.x = .98; bow.position.x = 0; o.add(cello);
  const S = [1, .87, .73, .58, .42, 0];
  return { o, n: 5, lick: 1, food: [disc], crumb: '#e8436a', stick: 1, at: () => V(X - .5, 0, Z), trash: 'stick', look: 'stick',
    /* the ribbon gives way, then the bag slides off over the top and goes down into the pocket */
    open: u => { bow.scale.setScalar(1 - .7 * sm(u / .3)); neck.scale.set(1, 1 + 1.4 * sm(u / .3), 1 + 1.4 * sm(u / .3)); const a = sm((u - .25) / .35), b = sm((u - .6) / .4); cello.position.set(X - 1.5 * a + .4 * b, -3.6 * b, Z + .5 * a); cello.scale.setScalar(1 - .5 * b); cello.rotation.z = 1.1 * b; cello.visible = u < .999; },
    bite: k => { disc.visible = k < 5; disc.scale.set(S[k], S[k], mix(1, S[k], .6)); shine.visible = k > 0 && k < 5; } };
}
const MAKE = { choco, bar, candy, lolly };
/* a model with everything closed; reset() makes it whole again */
export function model(id) {
  const m = MAKE[id](); m.id = id; const eat = m.bite || (k => m.food.forEach((f, i) => { f.visible = i >= k; })); m.bite = eat; m.reset = () => { m.open(0); m.bite(0); }; m.reset(); return m;
}
const PROTO = {};
export const SWEETS = [['choco', 'Шоколад «Зимова»'], ['bar', 'Батончик «Гав-бар»'], ['candy', 'Цукерка «Ням»'], ['lolly', 'Льодяник']].map(([id, name]) => ({ id, name, mesh: () => { const o = (PROTO[id] || (PROTO[id] = model(id).o)).clone(); o.name = name; return o; } }));

/* ---------- what is left: a crumpled ball of each paper, the stick ---------- */
const BALL = { choco: ['#245a86', '#dfe3ea'], bar: ['#c22f36', '#f4a62a', '#e8eaf0'], candy: ['#7b3fa0', '#e8bf4a'], cello: ['#cfe4f4', '#eef6fc', '#3f9a5a'] };
export function scrap(look) {
  const g = geo('scrap ' + look, q => { if (look === 'stick') return q.limb([[-.9, 0, 0], [.9, 0, 0]], [.085, .085], mat('#f6efe0', .6));
    const col = BALL[look].map((c, i) => mat(c, i ? .25 : .5, { metal: i ? .4 : 0, emit: .05 })), ico = new THREE.IcosahedronGeometry(1, 1).toNonIndexed(), p = ico.attributes.position, pt = i => { const v = V(p.getX(i), p.getY(i), p.getZ(i)), k = .52 * (1 + .34 * Math.sin(v.x * 11.3 + v.y * 7.1) * Math.cos(v.z * 9.7 + v.x * 3.3)); return v.multiplyScalar(k); };
    for (let i = 0; i < p.count; i += 3) { const a = pt(i), b = pt(i + 1), c = pt(i + 2), n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(); q.raw([a, b, c].flatMap(v => [v.x, v.y, v.z]), [n, n, n].flatMap(v => [v.x, v.y, v.z]), [0, 1, 2], col[(i / 3 * 5) % col.length | 0]); } ico.dispose(); });
  return mesh(g);
}
