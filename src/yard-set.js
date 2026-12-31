/* The winter yard in front of the house: the porch with its door, the path, the street with lamps, neighbours, the wood, the moon, the dog ground with its agility pieces.
   Local coordinates: the front door is at (0, 0), the yard goes towards minus y, z is up; the caller moves `world` wherever it likes.
   Nothing is baked: light and halos work as on the roof (roof-set.js). Everything that stands still is joined into a few meshes, all words are on one picture. */
import * as THREE from 'three';
import { make, mat, LITMAT } from './mesh.js';
import { glow, canvasTex } from './fx.js';
import { streetScene, streetSolids, POND, FIRE, KIOSK, SNOWY } from './street-set.js';

const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), BUL = ['#ff4f5c', '#ffd166', '#7bdff2', '#ff8cc4', '#8fe36a'];

/* ---------- the dog ground: everything along the course ---------- */
export const F = { x0: -290, x1: 290, y0: -640, y1: -290 }, GATE = 26;
export const C = { jump1: [-160, -345], jump2: [-66, -345], tire: [30, -345], tunnel: [138, -345], frame: [52, -460], weave: [-122, -460], saw: [-195, -575], walk: [-8, -575], table: [160, -575], last: [222, -575] };
/* tunnel: a U from the first row into the second */
export const TUN = Array.from({ length: 25 }, (_, i) => { const a = PI / 2 - i / 24 * PI; return [C.tunnel[0] + 10 + Math.cos(a) * 74, (C.tunnel[1] + C.frame[1]) / 2 + Math.sin(a) * 57.5, 13.4]; }); TUN.unshift([C.tunnel[0], C.tunnel[1], 13.4]); TUN.push([C.tunnel[0], C.frame[1], 13.4]);
export const AF = { h: 38, L: 50, w: 13 };                                              // the A-frame
export const WV = Array.from({ length: 8 }, (_, i) => C.weave[0] + 58 - i * 16.6);      // weave poles, x
export const SAW = { L: 40, h: 12 };                                                    // seesaw
export const DW = { h: 27, m: 38, r: 66 };                                              // dog walk

const LAMPS = [[-560, -262], [-420, -262], [-250, -194], [-62, -194], [62, -262], [176, -194], [430, -262], [560, -262], [44, -88], [-262, -318], [262, -318], [-262, -612], [262, -612]];
const HOMES = [[-560, -40, .1, '#a8493c'], [560, -20, -.1, '#3f7a8c'], [-700, -330, 1.3, '#b9814f'], [690, -340, -1.4, '#8c5a9a'], [-860, -60, 0, '#3f7a8c'], [860, -40, 0, '#b9814f']];
const POST = [-46, -176], BOX = [38, -186], BENCH = [-119, -300], BASKET = [-85, -299], BOWL = [-153, -299], BOARD = [-57, -303], CONES = [[-236, -430], [-236, -500]];
/* number plates by the pieces: piece, dy, dx */
const NUM = [['jump1', -44, 0], ['jump2', -44, 0], ['tire', -36, 0], ['tunnel', 24, 2], ['frame', 30, 40], ['weave', 22, 62], ['saw', 24, -42], ['walk', 24, -104], ['table', 28, -18], ['last', -45, 0]];
const ARCHES = [[-222, -345, 'СТАРТ', '#d8303f'], [258, -575, 'ФІНІШ', '#22a39a']];

/* ---------- what one walks around: boxes {x0, x1, y0, y1} and posts {x, y, r} ---------- */
function makeSolids() {
  const S = [], box = (x0, x1, y0, y1) => S.push({ x0, x1, y0, y1 }), disc = (x, y, r) => S.push({ x, y, r });
  box(-198, 198, -8, 196);                                                              // the house
  for (const s of [-1, 1]) box(Math.min(s * 24.5, s * 51), Math.max(s * 24.5, s * 51), -43, -37);          // porch posts and railing
  for (const [x, y] of LAMPS) disc(x, y, 4);
  disc(...POST, 3); disc(...BOX, 7); for (const s of [-1, 1]) disc(s * 590, -194, 3);
  for (const [x, y, a] of HOMES) { const t = Math.abs(a) > 1, hx = t ? 50 : 66, hy = t ? 66 : 50; box(x - hx, x + hx, y - hy, y + hy); }
  /* the fence, the gate (open between -24 and 24), the wicket leaning along the fence */
  box(F.x0 - 2, -24, F.y1 - 2, F.y1 + 2); box(24, F.x1 + 2, F.y1 - 2, F.y1 + 2); box(F.x0 - 2, F.x1 + 2, F.y0 - 2, F.y0 + 2); box(F.x0 - 2, F.x0 + 2, F.y0, F.y1); box(F.x1 - 2, F.x1 + 2, F.y0, F.y1);
  for (const s of [-1, 1]) disc(s * 27, F.y1, 3);
  for (let i = 1; i <= 11; i++) disc(GATE + Math.cos(-.22) * i * 4, F.y1 + Math.sin(-.22) * i * 4, 2);
  box(BENCH[0] - 26, BENCH[0] + 26, BENCH[1] - 6, BENCH[1] + 8); disc(...BASKET, 6.6); disc(...BOWL, 6.5); box(BOARD[0] - 21, BOARD[0] + 21, BOARD[1] - 2, BOARD[1] + 2);
  for (const [x, y] of CONES) disc(x, y, 5);
  for (const k of ['jump1', 'jump2', 'last']) { const [x, y] = C[k]; for (const s of [-1, 1]) box(x - 4, x + 4, Math.min(y + s * 17, y + s * 32), Math.max(y + s * 17, y + s * 32)); box(x - 1.5, x + 1.5, y - 17, y + 17); }
  { const [x, y] = C.tire; for (const s of [-1, 1]) box(x - 9, x + 9, y + s * 21 - 2, y + s * 21 + 2); box(x - 3, x + 3, y - 19, y + 19); }
  { const c = new THREE.CatmullRomCurve3(TUN.map(p => V(...p))); for (let i = 0; i <= 30; i++) { const p = c.getPointAt(i / 30); disc(p.x, p.y, 13.5); } }
  { const [x, y] = C.frame; box(x - AF.L, x + AF.L, y - AF.w - 1, y + AF.w + 1); }
  for (const x of WV) disc(x, C.weave[1], 1.4);
  { const [x, y] = C.saw; box(x - SAW.L, x + SAW.L, y - 9, y + 9); }
  { const [x, y] = C.walk, e = DW.m + DW.r; box(x - e, x + e, y - 8, y + 8); for (const s of [-1, 1]) for (const t of [-1, 1]) disc(x + s * DW.m, y + t * 12, 1.5); }
  { const [x, y] = C.table; box(x - 18, x + 18, y - 18, y + 18); }
  for (const [x, y] of ARCHES) for (const s of [-1, 1]) disc(x, y + s * 30, 2.2);
  for (const [k, dy, dx] of NUM) { const x = C[k][0] + dx, y = C[k][1] + dy; box(x - 5.4, x + 5.4, y - 1.5, y + 3.5); }
  streetSolids(box, disc);
  return S;
}

/* world: the group everything goes into. sky0: the sky of the game. px: uniform, how many pixels a unit is at distance 1 (for the points) */
export function yardScene(world, sky0, px) {
  const SN = mat('#eef3ff', .8, { kind: 'noise', scale: 1.4, c2: '#cfdcf6', bump: .3 }), SN2 = mat('#dfe8fb', .85, { kind: 'noise', scale: .5, c2: '#bccbee', bump: .2 }), LOG = mat('#8a5a38', .75, { kind: 'woodx', scale: .5, c2: '#5c371f' }), LOGY = mat('#8a5a38', .75, { kind: 'wood', scale: .5, c2: '#5c371f' }), PL = mat('#b9814f', .7, { kind: 'woodx', scale: .8, c2: '#8a5730' }), DK = mat('#4a2c1c', .8, { kind: 'woodx', scale: .7 }), BR = mat('#a8493c', .85, { kind: 'noise', scale: 1, c2: '#7d2f28' }), RED = mat('#d8303f', .3, { emit: .1 }), WHT = mat('#fff8f0', .35, { emit: .1 }), WARM = mat('#ffc46a', .5, { emit: 1.5 }), INK = mat('#2a2230', .6);
  const YEL = mat('#ffd034', .45, { emit: .22 }), BLUE = mat('#2f7fd6', .45, { emit: .12 }), PINK = mat('#ff5f9e', .4, { emit: .15 }), TEAL = mat('#22a39a', .45, { emit: .12 }), ICE = mat('#a9d4f2', .08, { metal: .1, kind: 'noise', scale: .12, c2: '#86b9e4' }), PATH = mat('#cbd5ee', .9, { kind: 'noise', scale: .9, c2: '#aab8dc', bump: .5 }), GREY = mat('#565d78', .5), FIELD = mat('#d3dcf4', .9, { kind: 'noise', scale: .7, c2: '#b3c2e6', bump: .5 });
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const add = fn => { const m = make(fn); world.add(m); return m; };
  /* lamps: x, y, z, colour, strength, reach. Halos: place, colour, size, opacity; a halo of a lamp goes out with it */
  const lamps = [], halos = [], lampAt = (x, y, z, c, k = 1, r = 40) => { const l = { x, y, z, c: new THREE.Color(c).multiplyScalar(k), r, on: 1 }; lamps.push(l); return l; }, halo = (x, y, z, c, r, a = .5, l = null) => { halos.push({ x, y, z, c: new THREE.Color(c), r, a, l, on: 1 }); };
  const drift = (g, x, y, rx, ry, rz, m = SN, z = -1) => g.se(x, y, z, rx, ry, rz, m, 1, 1, 12, 6);
  const paw = (g, x, y, z, s, m, t = .25) => { g.se(x, y - 1.6 * s, z, 3.4 * s, 2.7 * s, t, m, 1, 1, 12, 6); for (const [a, b] of [[-3.9, 1.6], [-1.4, 3.6], [1.4, 3.6], [3.9, 1.6]]) g.se(x + a * s, y + b * s, z, 1.2 * s, 1.6 * s, t, m, 1, 1, 8, 6); };
  /* a string of fairy lights with a little sag between the points */
  const cable = (g, pts, sag = 1, r = 1.5, step = 11) => { for (let k = 0; k < pts.length - 1; k++) { const a = pts[k], b = pts[k + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(3, Math.round(L / step)), Q = []; for (let i = 0; i <= n; i++) { const u = i / n; Q.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u - Math.sin(u * PI) * L * .07 * sag]); if (i) g.ball(Q[i][0], Q[i][1], Q[i][2] - 1.6, r, mat((i + k * 3) % 2 ? '#ffd28a' : BUL[(i + k * 3) % 5], .4, { emit: 2.3 }), 6); } g.tube(Q, .35, INK, { seg: n, ring: 4 }); } };

  /* ---------- words: one picture and one mesh for all of them (the board has its own) ---------- */
  const atlas = canvasTex(1024, 1024, () => { }), ax = atlas.userData.c.getContext('2d'), P = [], U = [], I = [];
  const label = (X, Y, w, h, bg, fg, px0, lines) => { if (bg) { ax.fillStyle = bg; ax.fillRect(X, Y, w, h); } ax.fillStyle = fg; ax.textAlign = 'center'; ax.textBaseline = 'middle'; ax.font = `700 ${px0}px Rubik,sans-serif`; lines.forEach((t, i) => ax.fillText(t, X + w / 2, Y + h * (i + .5) / lines.length + h * .03, w - 16)); return [X / 1024, 1 - (Y + h) / 1024, (X + w) / 1024, 1 - Y / 1024]; };
  /* a = which way it faces: 0 to -y, PI to +y, PI/2 to +x */
  const sheet = (uv, w, h, x, y, z, a = 0, tilt = 0) => { const o = P.length / 3, c = Math.cos(a), s = Math.sin(a), ct = Math.cos(tilt), st = Math.sin(tilt); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lx = u * w / 2 * ct - v * h / 2 * st, lz = u * w / 2 * st + v * h / 2 * ct; P.push(x + lx * c, y + lx * s, z + lz); U.push(u < 0 ? uv[0] : uv[2], v < 0 ? uv[1] : uv[3]); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  /* both faces of a board at (x, y), `d` away from its middle */
  const both = (uv, w, h, x, y, z, a = 0, d = 1.2, tilt = 0) => { for (const e of [0, PI]) { const q = a + e; sheet(uv, w, h, x + Math.sin(q) * d, y - Math.cos(q) * d, z, q, e ? -tilt : tilt); } };

  /* ---------- the sky, the moon, the haze over the horizon ---------- */
  const sky = new THREE.Group(); world.add(sky);
  { const s = new THREE.Mesh(sky0.geometry, sky0.material); s.scale.setScalar(1.76); s.renderOrder = -2; s.frustumCulled = false; sky.add(s); const m = new THREE.Mesh(new THREE.SphereGeometry(64, 24, 16), new THREE.MeshBasicMaterial({ color: '#fff3cf' })); m.position.set(-620, -1500, 640); sky.add(m); const g = glow('#ffe9b0', 240, .45); g.position.copy(m.position); sky.add(g); }
  { const far = new THREE.Mesh(new THREE.CircleGeometry(2050, 48), new THREE.MeshBasicMaterial({ color: '#9aa3dc' })); far.position.set(0, -200, -12); world.add(far);
    const hz = new THREE.Mesh(new THREE.CylinderGeometry(1900, 1900, 640, 48, 1, true).rotateX(PI / 2), new THREE.MeshBasicMaterial({ map: canvasTex(4, 256, x => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(112,92,176,0)'); g.addColorStop(.42, 'rgba(120,100,186,.92)'); g.addColorStop(.7, 'rgba(126,108,192,.9)'); g.addColorStop(1, 'rgba(140,126,206,0)'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); }), transparent: true, depthWrite: false, side: THREE.BackSide })); hz.position.set(0, -200, -6); hz.renderOrder = -1; world.add(hz); }

  /* ---------- ground, hills, drifts ---------- */
  const inField = (x, y, m = 0) => x > F.x0 - m && x < F.x1 + m && y > F.y0 - m && y < F.y1 + m;
  add(g => { g.lathe(0, 0, [[1900, 0], [0, 0]], SN2, 48);
    for (let i = 0; i < 34; i++) { const a = rnd() * 6.28, d = 1000 + rnd() * 700; g.se(Math.cos(a) * d, -250 + Math.sin(a) * d, -10, 160 + rnd() * 200, 140 + rnd() * 160, 40 + rnd() * 90, SN2, 1, 1, 14, 7); }
    for (let i = 0; i < 90; i++) { const x = -560 + rnd() * 1120, y = -760 + rnd() * 760; if (inField(x, y, 30) || Math.abs(y + 228) < 48 || Math.abs(x) < 80 && y > -300 || Math.abs(x) < 210 && y > -30 || Math.hypot((x - POND[0]) / 150, (y - POND[1]) / 105) < 1 || Math.hypot(x - FIRE[0], y - FIRE[1]) < 84 || Math.hypot(x - KIOSK[0], y - KIOSK[1]) < 70 || Math.hypot(x - SNOWY[0], y - SNOWY[1]) < 44) continue; drift(g, x, y, 12 + rnd() * 22, 9 + rnd() * 15, 2 + rnd() * 2.5); } });

  /* ---------- the wood ---------- */
  { const PINE = mat('#28564f', .85, { kind: 'noise', scale: .8, c2: '#1a3f44' });
    const tree = (n, tiers) => make(g => { for (let k = 0; k < tiers; k++) { const r = 15 - k * 3.4 * 4 / tiers, z = 8 + k * 11 * 4 / tiers, h = 21 * (tiers < 4 ? 1.2 : 1); g.lathe(0, 0, [[r, z], [r * .55, z + h * .43], [0, z + h]], PINE, n); g.lathe(0, 0, [[r * .62, z + h * .4], [r * .36, z + h * .67], [0, z + h + .6]], SN, n); } g.cyl(0, 0, 0, 9, 2.4, DK, 2.4, 6); });
    const near = tree(9, 4), far = tree(6, 3), sets = Array.from({ length: 6 }, () => []), Mx = new THREE.Matrix4(), Q = new THREE.Quaternion();
    for (let n = 0, tries = 0; n < 420 && tries < 20000; tries++) {
      const x = -1100 + rnd() * 2200, y = -1500 + rnd() * 1900, d = Math.hypot(x, y + 320);
      if (inField(x, y, 45) || (y > -300 && y < 200 && Math.abs(x) < 470) || Math.abs(y + 228) < 95 || d > 1200 || rnd() > 1.25 - d / 1300 || HOMES.some(h => Math.hypot(x - h[0], y - h[1]) < 100)) continue;
      const s = 1.5 + rnd() * 1.5; Mx.compose(V(x, y, -1), Q.setFromAxisAngle(V(0, 0, 1), rnd() * 6), V(s, s, s)); const side = y > -200 ? 0 : x < 0 ? 1 : 2; sets[(d < 540 ? 0 : 3) + side].push(Mx.clone()); n++; }
    sets.forEach((L, i) => { if (!L.length) return; const m = new THREE.InstancedMesh((i < 3 ? near : far).geometry, LITMAT, L.length); L.forEach((q, k) => m.setMatrixAt(k, q)); m.computeBoundingSphere(); world.add(m); }); }

  /* ---------- the house with its porch ---------- */
  const gable = (g, X, Y, H, R) => { for (const s of [-1, 1]) { const L = Math.hypot(Y + 16, R), a = Math.atan2(R, Y + 16), q = g.sub(0, s * (Y + 16) / 2, H + R / 2, { rx: -s * a }); q.box(-X - 16, X + 16, -L / 2 - 3, L / 2 + 3, -3, 1, DK, .6); q.box(-X - 18, X + 18, -L / 2 - 4, L / 2 + 4, 1, 8, SN, 2.4); } };
  const win = (g, x, y, z, w, h) => { g.box(x - w - 3, x + w + 3, y - 2.4, y, z - 3, z + h + 3, DK, .6); g.box(x - w, x - 1, y - 3.2, y - 1.8, z, z + h, WARM, .2); g.box(x + 1, x + w, y - 3.2, y - 1.8, z, z + h, WARM, .2); g.box(x - w, x + w, y - 3.6, y - 2, z + h * .55, z + h * .55 + 1.4, DK, .2); g.se(x, y - 3, z - 3, w + 5, 4, 3, SN, .8, .8); };
  const FRD = mat('#5d3821', .45, { kind: 'woodz', scale: .9, c2: '#432514', bump: .25 });
  add(g => { const X = 190, Y = 90;
    for (let i = 0; i < 13; i++) { const z = 6 + i * 11.6; if (z < 68) { g.tube([[-X - 6, 0, z], [-26, 0, z]], 6.2, LOG); g.tube([[26, 0, z], [X + 6, 0, z]], 6.2, LOG); } else g.tube([[-X - 6, 0, z], [X + 6, 0, z]], 6.2, LOG); for (const s of [-1, 1]) g.tube([[s * X, -7, z + 3], [s * X, 2 * Y + 7, z + 3]], 6.2, LOGY); }
    /* the body of the house leaves a little hall behind the door, where the leaf can swing */
    for (const s of [-1, 1]) g.box(Math.min(s * 20, s * X), Math.max(s * 20, s * X), 4, 2 * Y, 0, 156, DK, 1); g.box(-21, 21, 4, 2 * Y, 64, 156, DK, 1); g.box(-21, 21, 42, 2 * Y, 0, 64, DK, 1);
    for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const u = i / 10; g.box(s * (X + 2) - 4, s * (X + 2) + 4, Y - (Y + 6) * (1 - u), Y + (Y + 6) * (1 - u), 152 + u * 88, 162 + u * 88, LOGY, 1); }
    gable(g.sub(0, Y, 0), X, Y, 152, 92); for (const x of [-140, -72, 72, 140]) win(g, x, -6, 30, 17, 32); for (const x of [-140, -72, 0, 72, 140]) win(g, x, -6, 102, 17, 28);
    /* the hall: warm light */
    const HALL = mat('#d99a5c', .7, { kind: 'woodz', scale: .8, c2: '#b0743e', emit: .45 }), BACK = mat('#ffbd68', .5, { emit: .75 });
    g.box(-20, 20, -4, 42, -1, .46, PL, .2); g.box(-20, -19, 3, 42, 0, 62, HALL, .2); g.box(19, 20, 3, 42, 0, 62, HALL, .2); g.box(-20, 20, 40.6, 42, 0, 62, BACK, .2); g.box(-20, 20, 3, 42, 61, 64, HALL, .2);
   
    /* door frame */
    for (const s of [-1, 1]) g.box(Math.min(s * 18.4, s * 22), Math.max(s * 18.4, s * 22), -8.5, 4, 0, 61, FRD, .6); g.box(-23, 23, -9, 4, 59, 64, FRD, .6); g.se(0, -6, 64.4, 24, 4, 2, SN, .8, .8);
    /* porch: flush with the ground, nobody climbs */
    g.box(-52, 52, -44, -2, -1, .5, PL, .2); for (let x = -40; x <= 40; x += 16) g.box(x - .25, x + .25, -44, -8, .4, .52, DK, .05);
    for (const s of [-1, 1]) { g.cyl(s * 48, -40, 0, 72, 3, DK, 3, 10); drift(g, s * 50, -40, 7, 7, 3, SN, 0); g.tube([[s * 48, -40, 19.5], [s * 26, -40, 19.5]], 1.8, LOG); g.tube([[s * 48, -40, 21.1], [s * 26, -40, 21.1]], 1.5, SN); g.cyl(s * 26, -40, 0, 22.5, 1.8, DK, 1.8, 10); for (const u of [33, 41]) g.cyl(s * u, -40, 0, 19, .9, DK, .9, 6); }
    { const q = g.sub(0, -25, 77.5, { rx: .32 }); q.box(-60, 60, -26, 26, -2, 1.5, DK, .6); q.box(-61, 61, -27, 27, 1.5, 7, SN, 2); }
    /* the mat and the paw on it */
    g.box(-15, 15, -24, -12, .3, .65, mat('#c23b52', .9, { kind: 'fabric', scale: 1 }), .15); paw(g, 0, -18.4, .68, .8, WHT, .12);
    g.box(120, 146, 60, 86, 190, 266, BR, .6); g.box(117, 149, 57, 89, 262, 272, SN, 2);
    cable(g, [[-60, -52, 69.5], [-20, -52, 69.5], [20, -52, 69.5], [60, -52, 69.5]]); cable(g, [[-206, -20, 150], [-103, -20, 150], [0, -20, 150], [103, -20, 150], [206, -20, 150]], .8);
    /* drifts along the wall */
    for (const s of [-1, 1]) for (let x = 66; x < 196; x += 26) drift(g, s * (x + rnd() * 6), -7, 17, 6 + rnd() * 2, 4 + rnd() * 3, SN, 0); });
  lampAt(0, -30, 54, '#ffc983', 1.5, 60); halo(0, -34, 56, '#ffbe73', 50, .4); for (const x of [-106, 106]) { lampAt(x, -40, 40, '#ffb45a', 1.1, 60); halo(x, -10, 46, '#ffb45a', 74, .22); }
  lampAt(0, 20, 46, '#ffc070', 1.2, 30);
  /* the leaf of the front door, the same as inside: planks, two battens, a knob, a wreath. Axis at its left edge; turn z: plus opens into the house */
  const door = new THREE.Group(); door.position.set(-17, 0, 0); world.add(door);
  door.add(make(g => { const WD = mat('#7a4a2b', .45, { kind: 'woodz', scale: .8, c2: '#5c3419', bump: .3 }), BAT = mat('#64391f', .45, { kind: 'woodx', scale: .8, c2: '#4a2813' }), KNOB = mat('#e9c15c', .2, { metal: .8, emit: .12 }), L = 34;
    for (let i = 0; i < 5; i++) g.box(L * i / 5 + .12, L * (i + 1) / 5 - .12, -1.2, 1.2, .8, 58, WD, .4); g.box(.6, L - .6, -.7, .7, 1.1, 57.6, DK, .1);
    for (const s of [-1, 1]) { for (const z of [12, 45]) g.box(1, L - 1, Math.min(s, s * 2.2), Math.max(s, s * 2.2), z - 3, z + 3, BAT, .5); g.ball(L * .87, s * 2.8, 27, 1.4, KNOB, 10);
      const w = g.sub(L / 2, s * 2.4, 37, { rz: s < 0 ? 0 : PI });
      for (let i = 0; i < 34; i++) { const a = i / 34 * 6.283, r = 6.3 + (rnd() - .5) * 1.6; w.se(r * Math.cos(a), -rnd(), r * Math.sin(a), 1.6, .9, 1.4, mat(['#256b45', '#2f8053', '#1d5637'][i % 3], .8), 1, 1, 7, 6); }
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; w.ball(6.4 * Math.cos(a), -1.5, 6.4 * Math.sin(a), .75, i % 2 ? KNOB : RED, 8); }
      for (const t of [-1, 1]) w.se(t * 1.7, -1.8, -6, 1.9, .7, 1.2, RED, 1, 1, 8, 6); w.ball(0, -2.1, -6, .8, RED, 8); } }));

  /* ---------- path and street, in two halves ---------- */
  for (const h of [-1, 1]) add(g => { const X = (a, b) => [Math.min(h * a, h * b), Math.max(h * a, h * b)];
    g.box(...X(0, 24), -200, -43, -1, .5, PATH, .3); g.box(...X(0, 1000), -254, -202, -1, .6, PATH, .3); g.box(...X(0, 24), F.y1 - 6, -253, -1, .5, PATH, .3);
    for (let x = 15; x < 990; x += 30) for (const y of [-256, -200]) if (x > 36 && !(h < 0 && y === -200 && Math.abs(x - 352) < 44)) g.se(h * x, y, 0, 19 + rnd() * 5, 6 + rnd() * 2.5, 4 + rnd() * 3, SN, 1, 1, x < 620 ? 12 : 8, 6);
    for (let y = -184; y < -64; y += 26) g.se(h * 30, y, 0, 6, 14, 3 + rnd() * 2, SN, 1, 1, 10, 6);
    /* the last sign at the end of the street */
    const x = h * 590; g.cyl(x, -194, 0, 31, 1.8, DK, 1.6, 8); g.box(x - 1, x + 1, -214, -174, 30, 48, PL, .6); g.box(x - 1.5, x + 1.5, -215, -173, 47.4, 50, SN, .8);
    if (h < 0) {                                                                        /* signpost and letter box by the path */
      g.cyl(POST[0], POST[1], 0, 56, 2, DK, 1.7, 10); g.ball(POST[0], POST[1], 57, 3.4, SN, 10); for (const [w, z, t, m] of [[21, 47, -.08, YEL], [25, 35, .06, BLUE]]) { const q = g.sub(POST[0], POST[1] - 2.6, z, { ry: -t }); q.box(-w, w, -1, 1, -4.6, 4.6, m, .5); q.box(-w, w, -1.4, 1.4, 4.4, 6, SN, .5); g.sub(POST[0], POST[1] + 2.6, z, { ry: -t }).box(-w, w, -1, 1, -4.6, 4.6, m, .5); }
    } else { const [bx, by] = BOX; g.cyl(bx, by, 0, 22, 1.6, DK, 1.6, 10); g.box(bx - 7, bx + 7, by - 5, by + 5, 22, 34, RED, 2); g.se(bx, by, 35, 8, 6, 2.6, SN, 1, 1, 12, 7); for (const s of [-1, 1]) g.box(bx - 4, bx + 4, by + s * 5.1 - .5, by + s * 5.1 + .5, 29, 30.4, INK, .2); } });
  { const to = label(0, 272, 512, 112, '#ffd034', '#2a1838', 66, ['майданчик ↓']), end = label(512, 272, 512, 112, '#2f7fd6', '#fff', 52, ['← кінець вулиці →']), bye = label(0, 392, 512, 230, '#8a5730', '#fff6e6', 70, ['Кінець вулиці', 'До зустрічі!']);
    for (const [uv, w, z, t] of [[to, 40, 47, -.08], [end, 48, 35, .06]]) for (const [a, dy] of [[0, -3.75], [PI, 3.75]]) sheet(uv, w, 8.6, POST[0], POST[1] + dy, z, a, a ? -t : t);
    for (const h of [-1, 1]) both(bye, 38, 17, h * 590, -194, 39, PI / 2, 1.15); }

  /* ---------- street lamps ---------- */
  { const L = make(g => { g.cyl(0, 0, 0, 6, 3.4, INK, 2.4, 10); g.cyl(0, 0, 4, 56, 1.3, INK, 1, 8); g.box(-4.6, 4.6, -4.6, 4.6, 55, 57, INK, .4); g.box(-3.8, 3.8, -3.8, 3.8, 57, 67, mat('#ffcf80', .4, { emit: 1.9 }), .8); g.lathe(0, 0, [[7, 67], [2, 72], [0, 74]], INK, 4); g.lathe(0, 0, [[6.4, 69], [2, 74], [0, 75]], SN, 8); g.cyl(0, 0, 0, 3, 7, SN, 4, 10); });
    const m = new THREE.InstancedMesh(L.geometry, LITMAT, LAMPS.length), M = new THREE.Matrix4(); LAMPS.forEach(([x, y], i) => { m.setMatrixAt(i, M.makeTranslation(x, y, 0)); const l = lampAt(x, y, 52, '#ffc070', 1.35, 62); halo(x, y, 62, '#ffc070', 44, .55, l); }); m.computeBoundingSphere(); world.add(m); }

  /* ---------- neighbours ---------- */
  for (const h of [-1, 1]) add(g => { for (const [x, y, a, c] of HOMES) { if (Math.sign(x) !== h) continue; const q = g.sub(x, y, 0, { rz: a }), W = mat(c, .8, { kind: 'woodx', scale: .5 }); q.box(-62, 62, -44, 44, 0, 74, W, 1); gable(q, 62, 44, 74, 50); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) q.box(s * 60 - 2, s * 60 + 2, -44 * (1 - i / 6), 44 * (1 - i / 6), 72 + i * 8, 82 + i * 8, W, .4); for (const u of [-38, 38]) win(q, u, -44, 26, 11, 22); q.box(-11, 11, -47, -42, 0, 42, DK, .5); q.box(28, 44, 4, 20, 90, 138, BR, .6); q.box(26, 46, 2, 22, 136, 142, SN, 1.6); halo(x, y - 62, 36, '#ffb45a', 70, .25); } });

  /* ---------- the dog ground: the left half and the right half ---------- */
  const post = (g, x, y) => { g.cyl(x, y, 0, 25, 2, DK, 1.8, 8); g.ball(x, y, 25.6, 2.8, SN, 8); }, rail = (g, x0, y0, x1, y1) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 42); for (let i = 0; i <= n; i++) post(g, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); for (const z of [9, 19]) g.tube([[x0, y0, z], [x1, y1, z]], 1.3, LOG); g.tube([[x0, y0, 20.4], [x1, y1, 20.4]], 1.15, SN); };
  const hurdle = (g, [x, y], m) => { const q = g.sub(x, y, 0); for (const s of [-1, 1]) { q.cyl(0, s * 18, 0, 24, 1, WHT, 1, 8); q.box(-4, 4, s * 18 - 1, s * 18 + 1, 0, 1.6, WHT, .3); q.cyl(0, s * 31, 0, 17, 1, WHT, 1, 8); for (const [a, b] of [[6, 6], [13, 10], [20, 14]]) q.tube([[0, s * 18, a], [0, s * 31, b]], 1.1, m, { ring: 6 }); } };
  const arch = (g, x, y, c) => { const q = g.sub(x, y, 0, { rz: PI / 2 }); for (const s of [-1, 1]) q.cyl(s * 30, 0, 0, 56, 1.8, DK, 1.6, 10); q.box(-32, 32, -1.4, 1.4, 46, 60, c, 1); q.box(-33, 33, -2, 2, 59.4, 62.6, SN, 1.2); };
  const cone = (g, x, y) => { const O = mat('#f0702a', .5, { emit: .15 }); g.box(x - 5, x + 5, y - 5, y + 5, 0, 1, O, .3); g.lathe(x, y, [[3.8, 1], [2.6, 6]], O, 12); g.lathe(x, y, [[2.6, 6], [1.9, 9.4]], WHT, 12); g.lathe(x, y, [[1.9, 9.4], [.6, 14], [0, 14.2]], O, 12); };
  const plates = (g, left) => { for (const [k, dy, dx] of NUM) { const x = C[k][0] + dx, y = C[k][1] + dy; if ((x < 0) !== left) continue; g.box(x - 5.4, x + 5.4, y - 1, y + 1, 1, 11.4, YEL, .8); g.sub(x, y + 3, 0, { rx: .4 }).box(-4.4, 4.4, -.6, .6, 0, 8, YEL, .4); } };
  const ground = (g, x0, x1) => g.box(x0, x1, F.y0, F.y1, -1, .35, FIELD, .2);
  const corner = (g, s) => { const e = s < 0 ? F.x0 : F.x1; cable(g, [[s * 27, F.y1, 72], [s * 160, F.y1, 52], [e, F.y1, 52]], .6); for (const x of [s * 160, e]) g.cyl(x, F.y1, 0, 53, 1.5, DK, 1.2, 8); g.cyl(s * 27, F.y1, 0, 74, 3, DK, 2.8, 10); };
  add(g => { ground(g, F.x0, 0); rail(g, F.x0, F.y1, -GATE, F.y1); rail(g, F.x0, F.y0, 0, F.y0); rail(g, F.x0, F.y0, F.x0, F.y1); corner(g, -1); plates(g, true);
    /* the beam with the name over the gate */
    g.box(-34, 34, F.y1 - 2.4, F.y1 + 2.4, 56, 74, PL, 1); g.box(-36, 36, F.y1 - 3.4, F.y1 + 3.4, 73.4, 78, SN, 1.6);
    hurdle(g, C.jump1, RED); hurdle(g, C.jump2, BLUE); arch(g, ARCHES[0][0], ARCHES[0][1], RED);
    /* weave poles */
    g.box(WV[7] - 4, WV[0] + 4, C.weave[1] - 1.2, C.weave[1] + 1.2, .3, 1.2, GREY, .3); WV.forEach((x, i) => { for (let k = 0; k < 5; k++) g.cyl(x, C.weave[1], .6 + k * 6, 6.6 + k * 6, .95, (k + i) % 2 ? WHT : i % 2 ? RED : BLUE, .95, 8); g.ball(x, C.weave[1], 30.6, 1.1, YEL, 8); });
    /* seesaw, its left end down */
    { const [x, y] = C.saw; for (const s of [-1, 1]) g.tube([[x - 8, y + s * 9, 0], [x, y + s * 8, SAW.h], [x + 8, y + s * 9, 0]], 1.1, INK); g.tube([[x, y - 9, SAW.h], [x, y + 9, SAW.h]], 1.2, INK); }
    /* the board by the gate: two posts, a frame, snow on top (the picture itself is a mesh of its own) */
    { const [x, y] = BOARD; g.box(x - 21, x + 21, y - .8, y + .8, 18.5, 43.5, DK, .6); for (const s of [-1, 1]) g.box(x + s * 17 - 1.3, x + s * 17 + 1.3, y - 1.2, y + 1.2, 0, 20, DK, .4); g.se(x, y, 44, 22, 2.6, 2.2, SN, .8, .8); }
    /* bench for the ones who wait, the basket with tennis balls, a water bowl, cones */
    { const [x, y] = BENCH; g.box(x - 26, x + 26, y - 6, y + 6, 10, 12.4, PL, .5); g.box(x - 26, x + 26, y + 5, y + 7, 15, 25, PL, .5); for (const s of [-1, 1]) { g.box(x + s * 21 - 2, x + s * 21 + 2, y - 5, y + 6, 0, 10, DK, .4); g.box(x + s * 21 - 1.4, x + s * 21 + 1.4, y + 6, y + 8, 0, 25, DK, .3); } g.box(x - 26, x + 26, y + 4.4, y + 7.6, 24.6, 26.6, SN, .8); }
    { const [x, y] = BASKET, WK = mat('#c08a4c', .85, { kind: 'noise', scale: 2.4, c2: '#8a5a2c', bump: .8 }), BALL = mat('#cfe23a', .9, { kind: 'fabric', scale: 2, c2: '#aebe2a', emit: .22 }); g.lathe(x, y, [[5, 0], [6.3, 9], [5.5, 9], [4.8, 5.6], [0, 5.6]], WK, 18); for (const z of [2.6, 5.6]) g.torus(x, y, z, 5.1 + z * .14, .5, DK, 'z', 18); g.torus(x, y, 9, 6, .8, WK, 'z', 18); for (const [a, b, c] of [[-2.6, -1.4, 7.4], [.8, -2.7, 7.3], [2.8, .4, 7.5], [.2, 2.6, 7.3], [-2.4, 1.9, 7.4], [.1, -.1, 9.2]]) { g.ball(x + a, y + b, c, 1.7, BALL, 12); g.torus(x + a, y + b, c, 1.6, .18, WHT, 'y', 10); } }
    { const [x, y] = BOWL; g.lathe(x, y, [[6.5, 0], [6, 4], [5, 4], [4.6, 1.4], [0, 1.4]], TEAL, 16); g.cyl(x, y, 1.4, 3, 5, ICE, 5, 14); }
    for (const [x, y] of CONES) cone(g, x, y); });
  add(g => { ground(g, 0, F.x1); rail(g, GATE, F.y1, F.x1, F.y1); rail(g, 0, F.y0, F.x1, F.y0); rail(g, F.x1, F.y0, F.x1, F.y1); corner(g, 1); plates(g, false);
    g.sub(GATE, F.y1, 0, { rz: -.22 }).box(0, 46, -1, 1, 3, 22, LOG, .5);               // the open wicket
    hurdle(g, C.last, PINK); arch(g, ARCHES[1][0], ARCHES[1][1], TEAL);
    /* tire */
    { const q = g.sub(C.tire[0], C.tire[1], 0); for (const s of [-1, 1]) { q.cyl(0, s * 21, 0, 44, 1.4, WHT, 1.4, 8); q.box(-9, 9, s * 21 - 1.4, s * 21 + 1.4, 0, 2, WHT, .4); } q.tube([[0, -21, 43], [0, 21, 43]], 1.4, WHT); q.torus(0, 0, 24, 13.6, 2.6, YEL, 'x', 36); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, p = []; for (let j = 0; j <= 4; j++) p.push([0, Math.cos(a + j * .09) * 13.6, 24 + Math.sin(a + j * .09) * 13.6]); q.tube(p, 2.75, RED, { seg: 5, ring: 10 }); } q.tube([[0, 0, 40], [0, 0, 43]], .7, INK); for (const s of [-1, 1]) q.tube([[0, s * 21, 24], [0, s * 16, 24]], .6, INK); }
    /* A-frame */
    { const { h, L, w } = AF, len = Math.hypot(h, L), a = Math.atan2(h, L), f = g.sub(C.frame[0], C.frame[1], 0); for (const s of [-1, 1]) { const q = f.sub(s * L / 2, 0, h / 2, { ry: s * a }); q.box(-len / 2, len / 2, -w, w, -1.6, 0, BLUE, .4); const e = s * len / 2; q.box(s > 0 ? e - 24 : e, s > 0 ? e : e + 24, -w - .2, w + .2, -1.8, .25, YEL, .3); for (let i = -4; i <= 4; i++) q.box(i * 6.6 - .5, i * 6.6 + .5, -w, w, 0, .9, WHT, .2); } f.tube([[0, -w - 1, h], [0, w + 1, h]], 1.6, WHT); for (const s of [-1, 1]) f.tube([[-L * .5, s * w, h * .46], [L * .5, s * w, h * .46]], .7, INK); }
    /* dog walk */
    { const { h, m, r } = DW, a = Math.atan2(h, r), len = Math.hypot(h, r), f = g.sub(C.walk[0], C.walk[1], 0); f.box(-m, m, -7, 7, h - 1.8, h, TEAL, .4); for (const s of [-1, 1]) { const q = f.sub(s * (m + r / 2), 0, h / 2, { ry: s * a }); q.box(-len / 2, len / 2, -7, 7, -1.8, 0, TEAL, .4); q.box(s > 0 ? len / 2 - 20 : -len / 2, s > 0 ? len / 2 : -len / 2 + 20, -7.2, 7.2, -2, .2, YEL, .3); for (let i = -2; i <= 4; i++) { const u = -s * i * 7; q.box(u - .5, u + .5, -7, 7, 0, .8, WHT, .2); } for (const e of [-1, 1]) f.tube([[s * m, e * 6, h - 1], [s * m, e * 12, 0]], 1.1, INK); f.tube([[s * m, -11, 4], [s * m, 11, 4]], .8, INK); } }
    /* table: a pause */
    { const q = g.sub(C.table[0], C.table[1], 0); q.box(-18, 18, -18, 18, 9, 11.4, mat('#7a5cd0', .5, { emit: .1 }), .6); for (const a of [-1, 1]) for (const b of [-1, 1]) q.cyl(a * 14, b * 14, 0, 9, 1.3, INK, 1.3, 8); paw(q, 0, 0, 11.4, 1.7, WHT, .4); }
    /* ribs, rims and sandbags of the tunnel */
    { const c = new THREE.CatmullRomCurve3(TUN.map(p => V(...p))); for (let i = 1; i < 34; i++) { const p = c.getPointAt(i / 34), t = c.getTangentAt(i / 34), Q = []; for (let j = 0; j <= 16; j++) { const a = j / 16 * PI * 1.1 - PI * .05; Q.push([p.x - t.y * Math.cos(a) * 13.7, p.y + t.x * Math.cos(a) * 13.7, p.z + Math.sin(a) * 13.7]); } g.tube(Q, .42, INK, { ring: 4 }); }
      for (const e of [0, 1]) { const p = c.getPointAt(e), Q = []; for (let j = 0; j <= 24; j++) { const a = j / 24 * 6.283; Q.push([p.x, p.y + Math.cos(a) * 13.7, p.z + Math.sin(a) * 13.7]); } g.tube(Q, 1, RED, { ring: 8 }); }
      for (const i of [8, 17, 26]) { const p = c.getPointAt(i / 34), t = c.getTangentAt(i / 34); for (const s of [-1, 1]) g.se(p.x - t.y * s * 15, p.y + t.x * s * 15, 2, 5, 5, 3.4, mat('#d8a24a', .9), .7, .7, 8, 6); } } });
  /* what moves (agility.js): the bars, the lowest first, and the board of the seesaw */
  const bars = {}; for (const [k, m, list] of [['jump1', RED, [[5.5, 0], [11, 0]]], ['jump2', BLUE, [[8, -4], [12, 4]]], ['last', PINK, [[5.5, 0], [11, 0]]]]) bars[k] = list.map(([z, bx]) => { const b = add(g => { for (let i = 0; i < 7; i++) g.tube([[0, -17 + i * 34 / 7, 0], [0, -17 + (i + 1) * 34 / 7, 0]], 1.05, i % 2 ? WHT : m, { seg: 2, ring: 8 }); }); b.position.set(C[k][0] + bx, C[k][1], z); b.userData.at = b.position.clone(); return b; });
  const saw = add(g => { g.box(-SAW.L, SAW.L, -7, 7, 0, 1.6, RED, .4); for (const s of [-1, 1]) g.box(s > 0 ? SAW.L - 17 : -SAW.L - .1, s > 0 ? SAW.L + .1 : -SAW.L + 17, -7.2, 7.2, -.1, 1.8, YEL, .4); }); saw.position.set(C.saw[0], C.saw[1], SAW.h + .6); saw.rotation.y = -Math.asin(SAW.h / SAW.L);
  /* the tunnel itself: stripes in the colour of each point, no light needed; dark inside */
  { const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(TUN.map(p => V(...p))), 90, 13.4, 20, false), nr = geo.attributes.normal, col = new Float32Array(geo.attributes.position.count * 3), k1 = new THREE.Color('#1c8fd0'), k2 = new THREE.Color('#ffd034');
    for (let r = 0; r <= 90; r++) for (let j = 0; j <= 20; j++) { const i = r * 21 + j, k = Math.floor(r / 7.5) % 2 ? k1 : k2, nz = nr.getZ(i), q = .34 + .3 * (nz * .5 + .5) + (nz > .5 ? .12 : 0); col.set([k.r * q, k.g * q, k.b * q * 1.1], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); world.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true })), new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#141a3a', side: THREE.BackSide }))); }
  for (const x of [-262, 262]) for (const y of [-470]) lampAt(x * .5, y, 58, '#c9d4ff', .7, 90);                     // soft light over the middle of the ground

  /* names: over the gate, on the two arches, the numbers 1–10 */
  { const name = label(0, 104, 768, 160, '#7a4a28', '#fff6e6', 72, ['Собачий майданчик']); both(name, 50, 10.4, 0, F.y1, 65, 0, 2.55);
    ARCHES.forEach(([x, y, t, c], i) => both(label(i * 512, 632, 512, 108, c, '#fff', 74, [t]), 60, 12.6, x, y, 53, PI / 2, 1.55));
    NUM.forEach(([k, dy, dx], i) => both(label(i * 100, 0, 96, 96, '#ffd034', '#2a1838', 72, [String(i + 1)]), 9.4, 9.4, C[k][0] + dx, C[k][1] + dy, 6.2, 0, 1.15)); }
  const fun = streetScene({ add, world, rnd, SN, LOG, PL, DK, RED, WHT, INK, ICE, PATH, GREY, lampAt, halo, label, sheet, both, cable, POST });
  atlas.needsUpdate = true;
  const SIGN = new THREE.MeshBasicMaterial({ map: atlas, color: '#d8d4e8' });
  { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); geo.setIndex(I); world.add(new THREE.Mesh(geo, SIGN)); }
  /* the board: the caller may paint it anew (board.userData.c, then needsUpdate). It can be read from both sides */
  const board = canvasTex(512, 288, x => { x.fillStyle = '#2b1830'; x.fillRect(0, 0, 512, 288); x.strokeStyle = '#d29a3c'; x.lineWidth = 8; x.strokeRect(8, 8, 496, 272); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#ffd766'; x.font = '700 46px Rubik,sans-serif'; x.fillText('Собачий майданчик', 256, 64, 470); x.fillStyle = '#fff6e6'; x.font = '700 30px Rubik,sans-serif'; x.fillText((matchMedia('(pointer:coarse)').matches ? '🐾' : 'E') + ' на Ashlyn або Teresa: взяти повідець', 256, 158, 470); x.fillText('Мʼячик у кошику біля лавки', 256, 214, 470); });
  { const geo = new THREE.BufferGeometry(), p = [], u = [], ix = []; for (const [a, dy] of [[PI, 1], [0, -1]]) { const o = p.length / 3, c = Math.cos(a); for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(BOARD[0] + s * 20 * c, BOARD[1] + dy * .9, 31 + t * 11.25); u.push((s + 1) / 2, (t + 1) / 2); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); geo.setIndex(ix); world.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: board, color: '#d8d4e8' }))); }

  /* ---------- halos and snow: points ---------- */
  const n = halos.length, hg = new THREE.BufferGeometry(), hc = new Float32Array(n * 4); hg.setAttribute('position', new THREE.Float32BufferAttribute(halos.flatMap(h => [h.x, h.y, h.z]), 3)); hg.setAttribute('size', new THREE.Float32BufferAttribute(halos.map(h => h.r), 1)); hg.setAttribute('c', new THREE.BufferAttribute(hc, 4));
  const shine = () => { halos.forEach((h, i) => { hc.set([h.c.r, h.c.g, h.c.b, h.a * h.on * (h.l ? h.l.on : 1)], i * 4); }); hg.attributes.c.needsUpdate = true; }; shine();
  const hp = new THREE.Points(hg, new THREE.ShaderMaterial({ uniforms: { px }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute float size;attribute vec4 c;uniform float px;varying vec4 k;void main(){k=c;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(2.*size*px/max(1.,-v.z),500.);}', fragmentShader: 'varying vec4 k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(k.rgb,k.a*a*a);}' })); hp.frustumCulled = false; world.add(hp);
  const S = 1600, sp = new Float32Array(S * 3).map(rnd), sg = new THREE.BufferGeometry(), su = { px, t: { value: 0 }, eye: { value: V(0, 0, 0) } }; sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  /* a box of snow that goes with the eye: every flake stays where it is in the world and comes back on the other side; none inside the house */
  const snow = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: su, transparent: true, depthWrite: false, vertexShader: `uniform float px,t;uniform vec3 eye;varying float a;void main(){vec3 B=vec3(360.,360.,240.),q=position*B+vec3(sin(t*.6+position.y*40.)*5.,cos(t*.5+position.x*40.)*5.,-t*(9.+6.*position.x));vec3 p=mod(q-eye+B*.5,B)-B*.5;a=smoothstep(14.,40.,length(p))*smoothstep(180.,120.,length(p.xy))*.75;vec3 w=p+eye;if(abs(w.x)<196.&&w.y>-7.&&w.y<190.&&w.z<170.)a=0.;vec4 v=modelViewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(px*1.5/max(1.,-v.z),1.,18.);}`, fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.95,.97,1.),a*smoothstep(1.,.2,d));}' })); snow.frustumCulled = false; world.add(snow);
  return { fun, bars, saw, lamps, shine, sky, snow: su, solids: makeSolids(), door, board, basket: [BASKET[0], BASKET[1], 9], ends: [[-590, -194], [590, -194]] };
}
