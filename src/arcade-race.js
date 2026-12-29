/* The race of the arcade cabinet (arcade.js), without a picture: the line of the road, how a car drives, laps, bones, nitro. No three.js here, so it can be checked on its own.
   A car lives on the road: s = how far from the start line (grows over all laps), w = how far to the left of the middle, h = where the nose looks and d = where it really slides, both measured from the direction of the road. */
const PI = Math.PI, cl = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const CP = [[-900, -640], [-450, -610], [100, -610], [620, -610], [980, -540], [1190, -300], [1120, -40], [860, 40], [480, -20], [60, 40], [-360, -20], [-660, 60], [-700, 300], [-860, 500], [-1110, 500], [-1290, 320], [-1300, 60], [-1250, -200], [-1330, -430], [-1180, -640]];
export const LAPS = 3, LIMIT = 90, EXTRA = 60, HW = 62, EDGE = HW - 13, FROM = -62, NITRO = 1.8, VMAX = 252, VNIT = 345;
/* the line: a closed Catmull-Rom curve cut into equal steps */
const N = 2048, X = new Float64Array(N), Y = new Float64Array(N), A = new Float64Array(N), K = new Float64Array(N);
export const LEN = (() => {
  const n = CP.length, P = [], per = 200, c = (a, b, q, d, t) => .5 * (2 * b + (q - a) * t + (2 * a - 5 * b + 4 * q - d) * t * t + (3 * b - a - 3 * q + d) * t * t * t);
  for (let i = 0; i < n; i++) for (let k = 0; k < per; k++) { const q = [0, 1, 2, 3].map(j => CP[(i - 1 + j + n) % n]), t = k / per; P.push([c(...q.map(p => p[0]), t), c(...q.map(p => p[1]), t)]); }
  const M = P.length, L = [0]; for (let i = 0; i < M; i++) { const a = P[i], b = P[(i + 1) % M]; L.push(L[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const all = L[M]; let s0 = 0, m = 1e9; P.forEach((p, i) => { const d = Math.hypot(p[0] + 330, p[1] + 610); if (d < m) { m = d; s0 = L[i]; } });
  let j = 0; for (let i = 0; i < N; i++) { const s = (s0 + i / N * all) % all; if (i && s < L[j]) j = 0; while (L[j + 1] < s) j++; const u = (s - L[j]) / (L[j + 1] - L[j]), a = P[j], b = P[(j + 1) % M]; X[i] = a[0] + (b[0] - a[0]) * u; Y[i] = a[1] + (b[1] - a[1]) * u; }
  for (let i = 0; i < N; i++) { const a = (i + 1) % N, b = (i - 1 + N) % N; A[i] = Math.atan2(X[a] - X[b], -(Y[a] - Y[b])); }
  const w = 9; for (let i = 0; i < N; i++) K[i] = wrap(A[(i + w) % N] - A[(i - w + N) % N]) / (2 * w * all / N); return all;
})();
const idx = s => ((s / LEN) % 1 + 1) % 1 * N;
/* a place on the road: s along, w to the left. yaw as the models want it: they look along -y */
export function at(s, w = 0) { const f = idx(s), i = f | 0, u = f - i, j = (i + 1) % N, yaw = A[i % N] + wrap(A[j] - A[i % N]) * u, tx = Math.sin(yaw), ty = -Math.cos(yaw); return { x: X[i] + (X[j] - X[i]) * u - ty * w, y: Y[i] + (Y[j] - Y[i]) * u + tx * w, yaw, tx, ty }; }
export const bend = s => K[idx(s) | 0];
export const near = (x, y) => { let b = 0, m = 1e9; for (let i = 0; i < N; i++) { const d = Math.hypot(X[i] - x, Y[i] - y); if (d < m) { m = d; b = i; } } return [b / N * LEN, m]; };
/* what lies on the way */
export const ICE = near(1190, -300)[0], RAMP = near(-1300, 60)[0], TREE = near(-1000, 500)[0], RISE = 34, RUN = 100;
export const iced = s => { const q = ((s % LEN) + LEN) % LEN; return q > ICE - 230 && q < ICE + 190; };
/* bones: [where, side], in rows; presents that fell off the pile */
const row = (s, w, n, dw = 0, step = 62) => Array.from({ length: n }, (_, i) => [((s + i * step) % LEN + LEN) % LEN, w + dw * i]);
export const BONES = [...row(560, 26, 5, 2), ...row(ICE + 330, -30, 4), ...row(near(480, -20)[0], 30, 5, -12), ...row(near(-360, -20)[0], -32, 4), ...row(TREE - 420, 28, 3), ...row(RAMP + 330, 0, 3), ...row(near(-1180, -640)[0] + 60, 30, 4, -4)];
export const GIFTS = [[TREE - 60, 30], [TREE + 40, -26], [TREE + 170, 14]];
export const newCar = (w = 0) => ({ s: FROM, w, h: 0, d: 0, v: 0, z: 0, vz: 0, t: 0, nitro: 0, nt: 0, stuck: 0, air: false, done: 0, got: new Set(), hit: new Set(), slip: 0, ice: false, off: 0 });
export const lap = c => cl(Math.floor(c.s / LEN) + 1, 1, LAPS);
/* one small step. k = { gas, brake, steer (+1 = left), nitro }. Tells what happened through on(name, i) */
export function drive(c, k, dt, on) {
  c.t += dt; const kap = bend(c.s), ice = c.ice = iced(c.s) && !c.air, s0 = c.s;
  if (c.stuck > 0) { c.stuck -= dt; c.v += (34 - c.v) * Math.min(1, dt * 7); c.w += (Math.sign(c.w) * (EDGE - 6) - c.w) * Math.min(1, dt * 1.6); }
  if (k.nitro && c.nitro >= 1 && c.nt <= 0 && !(c.stuck > 0) && !c.done) { c.nitro -= 1; c.nt = NITRO; on('nitro'); }
  c.nt = Math.max(0, c.nt - dt); const top = c.nt > 0 ? VNIT : VMAX;
  if (!c.air) {
    if (c.stuck > 0); else if (c.done) c.v *= Math.exp(-dt * .9); else if (k.brake && c.nt <= 0) c.v = Math.max(0, c.v - 300 * dt); else if (k.gas || c.nt > 0) { if (c.v < top) c.v += (c.nt > 0 ? 420 : 190) * (1 - (c.v / top) ** 2 * .92) * dt; else c.v += (top - c.v) * dt * 1.4; } else c.v = Math.max(0, c.v - (50 + c.v * .25) * dt);
    const turn = 1.75 * cl(c.v / 80, 0, 1) * (1 - .3 * cl(c.v / VNIT, 0, 1)) * (ice ? 1.1 : 1); c.sm = (c.sm || 0) + (k.steer - (c.sm || 0)) * Math.min(1, dt * 9); c.h += c.sm * turn * dt;
    if (!k.steer) c.h *= Math.exp(-dt * (ice ? 1.2 : 3.6));
  }
  /* the road turns under the car; a part of it the car follows by itself (all of it in the air) */
  const ds = c.v * Math.cos(c.d) / Math.max(.45, 1 - c.w * kap), own = c.air ? 1 : ice ? .5 : .66; c.h -= kap * ds * dt * (1 - own); c.d -= kap * ds * dt * (1 - own); c.h = cl(c.h, -1, 1);
  /* close to the snow the nose turns back a little by itself */
  if (!c.air && Math.abs(c.w) > 30 && c.h * c.w > 0 && !ice) c.h *= Math.exp(-dt * (Math.abs(c.w) - 30) * .16);
  if (!c.air) c.d += (c.h - c.d) * (1 - Math.exp(-dt * (ice ? 2.1 : 10))); c.d = cl(c.d, -1.2, 1.2); c.slip = c.h - c.d; if (!c.air) c.v *= Math.exp(-dt * Math.abs(c.slip) * (ice ? .25 : .9));
  if (ice && Math.abs(c.slip) > .14 && c.v > 110) { c.nitro = Math.min(3, c.nitro + .5 * dt); c.sliding = true; } else c.sliding = false;
  c.s += ds * dt; c.w += c.v * Math.sin(c.d) * dt;
  /* the bank of snow */
  c.off = 0; if (Math.abs(c.w) > EDGE) { const o = Math.sign(c.w), side = c.v * Math.sin(c.d) * o; c.w = o * EDGE; if (!(c.stuck > 0) && !c.air) { if (side > 118) { c.stuck = .8; c.nt = 0; c.v *= .3; c.h = c.d = -o * .12; on('snow'); } else { c.off = 1; c.v *= Math.exp(-dt * 1.5); } } if (c.d * o > 0) c.d *= Math.exp(-dt * 16); if (c.h * o > 0) c.h *= Math.exp(-dt * 7); }
  /* the ramp and the flight */
  const q = ((c.s % LEN) + LEN) % LEN, up = q > RAMP - RUN && q < RAMP ? (q - RAMP + RUN) / RUN * RISE : 0;
  if (!c.air) { if (up) { c.z = up; c.ramp = 1; } else if (c.ramp) { c.ramp = 0; c.vz = c.v * .32; if (c.v > 60) { c.air = true; on('jump'); } else c.z = 0; } else c.z = 0; }
  else { c.vz -= 270 * dt; c.z += c.vz * dt; if (c.z <= up) { c.z = up; c.air = false; on('land'); } }
  /* things on the road: once in a lap each */
  const L = Math.floor(c.s / LEN), mine = (list, r, rw, fn) => { if (c.z > 14 || c.done || c.s < 0) return; list.forEach(([x, w], i) => { let e = Math.abs(q - x); e = Math.min(e, LEN - e); if (e < r && Math.abs(c.w - w) < rw) fn(i, L * 100 + i); }); };
  mine(BONES, 30, 25, (i, id) => { if (!c.got.has(id)) { c.got.add(id); c.nitro = Math.min(3, c.nitro + 1 / 3); on('bone', i); } });
  mine(GIFTS, 32, 27, (i, id) => { if (!c.hit.has(id)) { c.hit.add(id); c.v *= c.nt > 0 ? .8 : .5; on('gift', i); } });
  if (s0 >= 0 && Math.floor(s0 / LEN) < L && L < LAPS) on('lap', L + 1);
  if (!c.done && c.s >= LAPS * LEN) { c.done = c.t - (c.s - LAPS * LEN) / Math.max(1, ds); on('finish'); }
}
/* two cars side by side push each other apart, softly */
export function bump(c, o) { const b = o.w - c.w; let r = ((o.s - c.s) % LEN + LEN) % LEN; if (r > LEN / 2) r -= LEN;   /* a car that is a whole lap behind stands in the way as well */ if (Math.abs(r) > 98 || Math.abs(b) > 55 || Math.abs(c.z - o.z) > 18) return false; const side = b || .01, deep = 55 - Math.abs(b); if (Math.abs(r) > 84) { if (r > 0) c.v = Math.min(c.v, Math.max(40, o.v * .96)); } else c.w = cl(c.w - Math.sign(side) * deep * .12, -EDGE, EDGE); return true; }
/* a driver for the checks: looks ahead and steers there; skill 0 … 1 */
export function robot(c, skill = 1) {
  let want = 0; const q = ((c.s % LEN) + LEN) % LEN, L = Math.floor(c.s / LEN); if (skill > .4) for (let i = 0; i < BONES.length; i++) { const e = BONES[i][0] - q; if (e > 0 && e < 260 && !c.got.has(L * 100 + i)) { want = BONES[i][1]; break; } }
  for (const [x, w] of GIFTS) { const e = x - q; if (e > -20 && e < 300 && Math.abs(w - want) < 34) want = w > 0 ? -34 : 34; }
  const kap = bend(c.s + c.v * .25), aim = cl((want - c.w) / 120, -.5, .5) + kap * 26, e = aim - c.h; return { gas: skill > .7 || c.v < VMAX * (.72 + skill * .3) - Math.abs(kap) * 9000, brake: false, steer: e > .05 ? 1 : e < -.05 ? -1 : 0, nitro: skill > .4 && Math.abs(kap) < .0022 && c.nitro >= 1 };
}
export const clock = t => { const d = Math.round(Math.max(0, t) * 10); return Math.floor(d / 600) + ':' + String(Math.floor(d % 600 / 10)).padStart(2, '0') + ',' + d % 10; };
