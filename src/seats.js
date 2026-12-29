/* Where exactly to sit: the hips rest on top of the real seat, and the knees, shins and heels stay clear of its front. */
const cache = {}, BOX = 4, SIDE = 14; let meshes = [], cells = [], x0 = 0, y0 = 0;
export function seatSetup(m) { meshes = m; }
/* only the triangles close to one seat, as plain numbers, laid out in squares of 4 × 4: a hundred questions about them then cost nothing */
function collect(x, y, R) { x0 = x - SIDE * BOX / 2; y0 = y - SIDE * BOX / 2; cells = Array.from({ length: SIDE * SIDE }, () => []); const sq = v => Math.max(0, Math.min(SIDE - 1, Math.floor(v / BOX))); for (const m of meshes) { const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const e = m.matrixWorld.elements, c = g.boundingSphere.center, cx = e[0] * c.x + e[4] * c.y + e[8] * c.z + e[12], cy = e[1] * c.x + e[5] * c.y + e[9] * c.z + e[13], sc = Math.hypot(e[0], e[1], e[2]); if (Math.hypot(cx - x, cy - y) > g.boundingSphere.radius * sc + R) continue;
  const P = g.attributes.position.array, I = g.index ? g.index.array : null, n = I ? I.length : P.length / 3; for (let i = 0; i < n; i += 3) { const t = []; for (let k = 0; k < 3; k++) { const j = (I ? I[i + k] : i + k) * 3, a = P[j], b = P[j + 1], d = P[j + 2]; t.push(e[0] * a + e[4] * b + e[8] * d + e[12], e[1] * a + e[5] * b + e[9] * d + e[13], e[2] * a + e[6] * b + e[10] * d + e[14]); } const ax = Math.min(t[0], t[3], t[6]), bx = Math.max(t[0], t[3], t[6]), ay = Math.min(t[1], t[4], t[7]), by = Math.max(t[1], t[4], t[7]); if (ax > x + R || bx < x - R || ay > y + R || by < y - R) continue;
    for (let q = sq(ay - y0), Q = sq(by - y0); q <= Q; q++) for (let p = sq(ax - x0), E = sq(bx - x0); p <= E; p++) cells[q * SIDE + p].push(t); } } }
/* the highest surface under a point that is not above z */
function top(x, y, z) { let h = null; const p = Math.floor((x - x0) / BOX), q = Math.floor((y - y0) / BOX); if (p < 0 || q < 0 || p >= SIDE || q >= SIDE) return h; for (const t of cells[q * SIDE + p]) { const d = (t[4] - t[7]) * (t[0] - t[6]) + (t[6] - t[3]) * (t[1] - t[7]); if (Math.abs(d) < 1e-9) continue; const u = ((t[4] - t[7]) * (x - t[6]) + (t[6] - t[3]) * (y - t[7])) / d, v = ((t[7] - t[1]) * (x - t[6]) + (t[0] - t[6]) * (y - t[7])) / d; if (u < 0 || v < 0 || u + v > 1) continue; const s = u * t[2] + v * t[5] + (1 - u - v) * t[8]; if (s <= z && (h == null || s > h)) h = s; } return h; }
/* do the legs of somebody who sits at x, y, z hang free on the side they look at (fx, fy)? */
function legs(x, y, z, fx, fy) { for (const f of [2.8, 3.6, 4.6, 6, 7.5, 9.4]) for (const l of [-4.2, -2.4, 0, 2.4, 4.2]) { const t = top(x + fx * f - fy * l, y + fy * f + fx * l, z - 1.5); if (t != null && t > z - 10.4) return false; } return true; }
/* What sit.js has to know about a seat, in eight directions (0 = where the knees point, then on round), all from the spot somebody sits on: [how far its edge is, how far it goes on below (a cushion bulges), how far the spot is where one sits down first when one comes from there,
   how high the hips are there (a round cushion is lower at the edge), how high the left and the right hand are when they lean on it]. o.room = how far it is to something tall in front (a table) and behind (the back of the chair) */
export const HAND = 6.5;                                                                      // how far to the side the hands are
function ring(o, yaw) {
  const [x, y, z] = o; o.rim = Array.from({ length: 8 }, (_, i) => {
    const a = yaw + i * Math.PI / 4, fx = Math.sin(a), fy = -Math.cos(a), up = (d, l = 0) => top(x + fx * d - fy * l, y + fy * d + fx * l, z + 1.5) ?? -99, far = low => { let d = 0; while (d < 16 && up(d + .5) > low) d += .5; return d; }, e = far(z - 4.6);
    const hip = d => Math.max(z - 3, Math.min(z, Math.max(up(d, -2), up(d), up(d, 2)) + 1.1)); let p = i ? Math.max(0, e - 3.4) : 0; if (i) while (p < e - 1 && !legs(x + fx * p, y + fy * p, hip(p), fx, fy)) p += .4;
    return [e, Math.max(e, Math.min(e + 3, far(2.6))), p, p ? hip(p) : z, ...[-1, 1].map(k => { const h = Math.max(...[5, HAND, 7.8].map(l => up(Math.max(.3, e - 1.3), k * l))); return h > z - 5 ? h + 1.6 : z + .3; })]; });
  o.room = [1, -1].map(k => { for (let d = 3; d < 14; d += .5) if ([-6, -3, 0, 3, 6].some(l => top(x + Math.sin(yaw) * d * k + Math.cos(yaw) * l, y - Math.cos(yaw) * d * k + Math.sin(yaw) * l, z + 14) > z + 3)) return d; return 14; });
}
/* the ring for any direction */
export function edge(rim, a) { const i = ((a / Math.PI * 4) % 8 + 8) % 8, k = i | 0, u = i - k; return rim[k].map((v, n) => v + (rim[(k + 1) % 8][n] - v) * u); }
const keyOf = a => a.map(v => v.toFixed(1)).join();
/* a seat measured by hand: leave it as it is */
export function keepSeat(x, y, z, yaw) { const o = cache[keyOf([x, y, z, yaw])] = [x, y, z]; collect(x, y, 26); ring(o, yaw); cells = []; }
export function fitSeat(x, y, z, yaw) {
  const key = keyOf([x, y, z, yaw]); if (cache[key]) return cache[key]; if (!meshes.length) return [x, y, z]; collect(x, y, 26);
  const fx = Math.sin(yaw), fy = -Math.cos(yaw); let h = null;
  for (const s of [-3, 0, 3]) for (const d of [-1.5, 1.5]) { const t = top(x + fx * d - fy * s, y + fy * d + fx * s, z + 6.5); if (t != null && (h == null || t > h)) h = t; }
  const nz = h != null && Math.abs(h + 1.1 - z) < 6 ? h + 1.1 : z; let go = 0;
  for (let s = 0; s <= 16; s += .5) if (legs(x + fx * s, y + fy * s, nz, fx, fy)) { go = s; break; }
  const o = [x + fx * go, y + fy * go, nz]; ring(o, yaw); cells = []; cache[keyOf([...o, yaw])] = o; return cache[key] = o;
}
