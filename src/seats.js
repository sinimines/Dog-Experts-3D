/* Where exactly to sit: the hips rest on top of the real seat, and the knees, shins and heels stay clear of its front. */
const cache = {}; let meshes = [], near = [];
export function seatSetup(m) { meshes = m; }
/* only the triangles close to one seat, as plain numbers: a hundred questions about them then cost nothing */
function collect(x, y, R) { near = []; for (const m of meshes) { const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const e = m.matrixWorld.elements, c = g.boundingSphere.center, cx = e[0] * c.x + e[4] * c.y + e[8] * c.z + e[12], cy = e[1] * c.x + e[5] * c.y + e[9] * c.z + e[13], sc = Math.hypot(e[0], e[1], e[2]); if (Math.hypot(cx - x, cy - y) > g.boundingSphere.radius * sc + R) continue;
  const P = g.attributes.position.array, I = g.index ? g.index.array : null, n = I ? I.length : P.length / 3; for (let i = 0; i < n; i += 3) { const t = []; for (let k = 0; k < 3; k++) { const j = (I ? I[i + k] : i + k) * 3, a = P[j], b = P[j + 1], d = P[j + 2]; t.push(e[0] * a + e[4] * b + e[8] * d + e[12], e[1] * a + e[5] * b + e[9] * d + e[13], e[2] * a + e[6] * b + e[10] * d + e[14]); } if (Math.min(t[0], t[3], t[6]) > x + R || Math.max(t[0], t[3], t[6]) < x - R || Math.min(t[1], t[4], t[7]) > y + R || Math.max(t[1], t[4], t[7]) < y - R) continue; near.push(t); } } }
/* the highest surface under a point that is not above z */
function top(x, y, z) { let h = null; for (const t of near) { const d = (t[4] - t[7]) * (t[0] - t[6]) + (t[6] - t[3]) * (t[1] - t[7]); if (Math.abs(d) < 1e-9) continue; const u = ((t[4] - t[7]) * (x - t[6]) + (t[6] - t[3]) * (y - t[7])) / d, v = ((t[7] - t[1]) * (x - t[6]) + (t[0] - t[6]) * (y - t[7])) / d; if (u < 0 || v < 0 || u + v > 1) continue; const q = u * t[2] + v * t[5] + (1 - u - v) * t[8]; if (q <= z && (h == null || q > h)) h = q; } return h; }
const keyOf = a => a.map(v => v.toFixed(1)).join();
/* a seat measured by hand: leave it as it is */
export function keepSeat(x, y, z, yaw) { cache[keyOf([x, y, z, yaw])] = [x, y, z]; }
export function fitSeat(x, y, z, yaw) {
  const key = keyOf([x, y, z, yaw]); if (cache[key]) return cache[key]; if (!meshes.length) return [x, y, z]; collect(x, y, 26);
  const fx = Math.sin(yaw), fy = -Math.cos(yaw), at = (f, l, q) => top(x + fx * f - fy * l, y + fy * f + fx * l, q); let h = null;
  for (const s of [-3, 0, 3]) for (const d of [-1.5, 1.5]) { const t = at(d, s, z + 6.5); if (t != null && (h == null || t > h)) h = t; }
  const nz = h != null && Math.abs(h + 1.1 - z) < 6 ? h + 1.1 : z; let go = 0;
  for (let s = 0; s <= 16; s += .5) { let bad = false; for (const f of [2.8, 3.6, 4.6, 6, 7.5, 9.4]) for (const l of [-4.2, -2.4, 0, 2.4, 4.2]) { const t = bad ? null : at(s + f, l, nz - 1.5); if (t != null && t > nz - 10.4) bad = true; } if (!bad) { go = s; break; } }
  near = []; const o = [x + fx * go, y + fy * go, nz]; cache[keyOf([...o, yaw])] = o; return cache[key] = o;
}
