/* The jump, and walking on top of the furniture. The map of heights is made once from the real shapes in every room: each 2×2 spot of the floor keeps a column of 32 cells, 2.5 high,
   and every cell that has something in it remembers how high that thing reaches. So one can stand on whatever is flat enough, walk over it, step down, and still bump into a wall or a lampshade.
   On the floor nothing changes: there the usual walls of game.js work. This file takes over only while the player is in the air or on top of something. */
import { MAP } from './nav.js';
const { X0, Y0, S, W, H, row } = MAP, BIN = 2.5, TALL = 32, CEIL = 41;                                        // CEIL: feet never get higher than this, or the head would go through the ceiling
const SPEED = 100, FALL = 250, STEP = 3.2, LEDGE = 6, HEAD = 36, FOOT = 3, WIDE = 4.4, LATE = .1, EARLY = .14;           // 20 up in 0.4 s: enough for a table; STEP is taken without a jump; in the air the feet catch an edge that is LEDGE higher; a press a bit too late or too early still counts
const SOFT = /pouf|^Ottoman|^hc\d|sofa|^love|chair|bed$|^cush|pillow|^pch|^kch|bench|^ucr|^niche|^nook$|^uwseat/;
/* what springs like a small trampoline: BACK = how much of the speed comes back by itself, with the key held it grows by GROW up to MOST; PRESS = how long the cushion is pressed down */
const SPRING = /pouf|^Ottoman|^hc\d|sofa|^love|^cush\d|pillow|^mid_century/, BACK = .62, GROW = 1.12, MOST = 122, PRESS = .13;
const disc = r => { const o = [], n = Math.ceil(r / S); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) if (Math.hypot(i, j) * S <= r) o.push(j * W + i); return o; }, FEET = disc(FOOT), BODY = disc(WIDE);
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
/* lamps that hang low and are made in code, or cast no shadow, so the scan never sees them: x, y, radius, the lowest point. The paper lantern of the kitchen (it sways a little), the two bulbs over its table,
   the bulbs upstairs, the glass globes and the lamp of the bathroom. A lamp that hangs lower than a jumping head goes in here. DROP: a gap between the head and the lamp. The eyes (EYE in game.js) are lower than HEAD: hair needs room too */
const LAMPS = [[-264, -181, 12.5, 48.4], [-251, -116, 2.3, 47.7], [-225, -116, 2.3, 47.7], [216, 807, 2.4, 48], [248, 807, 2.4, 48], [280, 807, 2.4, 48], [90, 851, 2.2, 48.8],
  [-314, -232, 3.7, 46.5], [-278, -232, 3.7, 46.5], [-196, -232, 3.7, 48.5], [-142, -286, 3.7, 48.5], [-163, -302, 7.5, 52.7]], DROP = 1, EYE = 30;
export class Jump {
  constructor(C, meshes) {
    this.C = C; this.top = new Uint8Array(W * H * TALL); this.soft = new Uint8Array(W * H); this.roof = new Float32Array(W * H).fill(999); this.scan(meshes); this.hang(); this.calm = matchMedia('(prefers-reduced-motion:reduce)').matches; this.want = -9; this.dip = this.dv = 0; this.reset();
    for (const s of C.solids) s.at = [s.x, s.y, s.x0, s.y0].join();
  }
  /* 1 … 255 inside a cell = how high in it the thing reaches */
  scan(meshes) {
    const { top, soft } = this;
    for (const m of meshes) { const P = m.geometry.attributes.position, I = m.geometry.index, e = m.matrixWorld.elements, n = I ? I.count : P.count, t = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], pad = SPRING.test(m.name) ? 2 : SOFT.test(m.name) ? 1 : 0;
      for (let i = 0; i < n; i += 3) {
        for (let k = 0; k < 3; k++) { const j = I ? I.getX(i + k) : i + k, x = P.getX(j), y = P.getY(j), z = P.getZ(j); t[k][0] = e[0] * x + e[4] * y + e[8] * z + e[12]; t[k][1] = e[1] * x + e[5] * y + e[9] * z + e[13]; t[k][2] = e[2] * x + e[6] * y + e[10] * z + e[14]; }
        const [a, b, c] = t; if ((a[1] > 3 && a[1] < 400) || Math.max(a[2], b[2], c[2]) < .3 || Math.min(a[2], b[2], c[2]) >= BIN * TALL) continue;
        const L = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]), Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2])), Q = Math.min(240, Math.ceil(L / 1.6));
        for (let u = 0; u <= Q; u++) for (let v = 0; v <= Q - u; v++) { const p = u / Q, q = v / Q, r = 1 - p - q, z = a[2] * r + b[2] * p + c[2] * q; if (z < .3 || z >= BIN * TALL) continue; const x = Math.floor((a[0] * r + b[0] * p + c[0] * q - X0) / S), y = Math.floor((row(a[1] * r + b[1] * p + c[1] * q) - Y0) / S); if (x < 0 || y < 0 || x >= W || y >= H) continue; const h = Math.floor(z / BIN), k = (y * W + x) * TALL + h, w = 1 + Math.floor((z - h * BIN) / BIN * 254); if (w > top[k]) top[k] = w; if (pad > soft[y * W + x]) soft[y * W + x] = pad; } } }
  }
  /* under a lamp the feet have a highest point of their own: a jump stops there, nothing higher counts as a top, and no step leads in from above. On the floor one walks under it as before */
  hang() { for (const [x, y, r, low] of LAMPS) { const c = this.cell(x, y); for (const o of disc(r + WIDE)) this.roof[c + o] = Math.min(this.roof[c + o], low - DROP - HEAD); } }
  most(x, y) { return this.roof[this.cell(x, y)]; }
  cell(x, y) { return cl(Math.floor((row(y) - Y0) / S), 3, H - 4) * W + cl(Math.floor((x - X0) / S), 3, W - 4); }
  /* the highest thing under the feet that is not above z; 0 = nothing but the floor */
  under(x, y, z) { const { top } = this, c = this.cell(x, y); z = Math.min(z, this.roof[c]); const hi = Math.min(TALL - 1, Math.floor(z / BIN)); let best = 0; for (const o of FEET) if (!this.wallAt(c + o, z)) for (let h = hi; h >= 0 && (h + 1) * BIN > best; h--) { const v = top[(c + o) * TALL + h]; if (!v) continue; const q = (h + (v - 1) / 254) * BIN; if (q <= z) { if (q > best) best = q; break; } } return best; }
  /* does the thing in this spot go on upwards from z? then it is a side of something, not a top, and nobody climbs it like a ladder */
  wallAt(c, z) { const { top } = this, h0 = Math.floor(z / BIN); if (z > CEIL + LEDGE) return true; for (let h = h0; h <= h0 + 2 && h < TALL; h++) { const v = top[c * TALL + h]; if (v && (h + (v - 1) / 254) * BIN > z) return true; } return false; }
  /* how much of the body, from a to b above the floor, is inside of something */
  inside(x, y, a, b) { const { top } = this, c = this.cell(x, y), lo = Math.max(0, Math.floor(a / BIN)), hi = Math.min(TALL - 1, Math.floor(b / BIN)); let n = 0; for (const o of BODY) for (let h = lo; h <= hi; h++) { const v = top[(c + o) * TALL + h]; if (v && (h + (v - 1) / 254) * BIN > a) n++; } return n; }
  /* a wall from the usual list counts here only if there is no shape behind it (a shut door), or if it moves (a dog); low = how high a thing that moves is, when one may jump over it (a dog's bed) */
  wall(s) { if (s.low && this.z > s.low) return false; if (s.dyn || s.at !== [s.x, s.y, s.x0, s.y0].join()) return true; if (s.shape == null) { const r = s.r || 0; s.shape = 0; for (let x = s.r ? s.x - r : s.x0; x <= (s.r ? s.x + r : s.x1) && !s.shape; x += S) for (let y = s.r ? s.y - r : s.y0; y <= (s.r ? s.y + r : s.y1); y += S) if ((!s.r || Math.hypot(x - s.x, y - s.y) <= r) && this.tall(x, y)) { s.shape = 1; break; } } return !s.shape; }
  tall(x, y) { const k = this.cell(x, y) * TALL; for (let h = 1; h < TALL; h++) if (this.top[k + h]) return true; return false; }
  reset() { if (this.sink) this.squash(0); this.sink = null; this.air = this.on = false; this.z = this.v = 0; this.edge = -9; this.slip = false; }
  get high() { return this.air || this.on; }
  press() { this.want = this.C.T(); }
  /* one frame: the height of the feet. base = the floor here, flat = there is furniture around (not the stairs) */
  tick(dt, x, y, base, flat) {
    const T = this.C.T(), under = z => Math.max(base, flat ? this.under(x, y, z) : 0); if (!this.high) this.z = base;
    if (this.sink) return this.press_(dt);
    if (this.on) { const s = under(this.z + STEP); if (s < this.z - STEP) { this.on = false; this.air = true; this.v = 0; this.edge = T; } else { this.z = s; if (s <= base + .6) this.on = false; } }
    if (T - this.want < EARLY && (!this.air || T - this.edge < LATE)) { this.want = this.edge = -9; this.air = true; this.on = false; this.v = flat ? SPEED : SPEED * .7; this.used = true; this.C.noise2(.11, .1, 'bandpass', 480, .8, 0, 900); }
    if (this.air) {
      const from = this.z; this.v -= FALL * dt; let z = this.z + this.v * dt; if (this.v > 0 && flat) { if (z > CEIL || z > this.most(x, y) || this.inside(x, y, from + HEAD, z + HEAD) > this.inside(x, y, from + HEAD, from + HEAD)) { z = Math.min(from, CEIL); this.v = 0; } }
      const s = under(from + (this.v > 0 ? 0 : LEDGE)); if (this.v <= 0 && z <= s && !(s > from && s > base && this.inside(x, y, s + STEP, s + HEAD) > this.inside(x, y, from + LEDGE, from + HEAD))) this.land(x, y, s, s > base + .6); else this.z = z;
    }
    this.dv += (-this.dip * 260 - this.dv * 21) * dt; this.dip += this.dv * dt; return this.z;
  }
  land(x, y, z, on) {
    const k = cl(-this.v / SPEED, 0, 1.3), pad = on ? Math.max(...FEET.map(o => this.soft[this.cell(x, y) + o])) : 0, { noise2, sfx } = this.C; this.air = false; this.on = on; this.z = z; this.v = 0; this.slip = !on; if (pad === 2 && this.spring(x, y, k)) return; if (!this.calm) this.dv -= (pad ? 62 : 40) * k;
    if (pad) { noise2(.22, .2 * k, 'lowpass', 340, .8); noise2(.3, .05 * k, 'highpass', 2400, .7, .03); } else if (on) { noise2(.08, .3 * k, 'lowpass', 420); noise2(.05, .12 * k, 'bandpass', 900, 1.2); } else if (k > .3) sfx.land();
  }
  /* down on something springy: it gives in, then throws back up. true = it does so now */
  spring(x, y, k) {
    const hold = this.C.held() || this.C.T() - this.want < EARLY, v = hold ? cl(k * SPEED * GROW, SPEED, MOST) : this.calm ? 0 : k * SPEED * BACK; if (v < 20) return false;
    this.want = -9; this.dip = this.dv = 0; this.sink = { t: 0, v, x, y, deep: this.calm ? 0 : 1.6 + 2.6 * k, o: this.C.puff(x, y).map(o => [o, o.scale.z]) }; this.C.noise2(.2, .16 * k, 'lowpass', 340, .8); this.C.tone(95 + 45 * k, .2, 'sine', .11 * k, .03, 190 + 110 * k); return true;
  }
  press_(dt) {
    const q = this.sink, u = Math.min(1, (q.t += dt) / PRESS), s = Math.sin(u * Math.PI); this.dip = -q.deep * s; q.k = s * q.deep / 4.2; if (this.C.T() - this.want < EARLY) { this.want = -9; q.v = Math.max(q.v, SPEED); }
    if (u === 1) { this.squash(0); this.sink = null; this.dip = this.dv = 0; this.on = false; this.air = true; this.v = Math.min(q.v, Math.sqrt(2 * FALL * Math.max(1, CEIL - 1 - this.z))); this.edge = -9; } return this.z;
  }
  /* called late in the frame: the round pouf sets its own size before that */
  paint() {
    if (this.sink) this.squash(this.sink.k || 0); const { me, cam } = this.C;                          // the hop out of a gap (down() in game.js) goes in an arc of its own: keep the eyes under a lamp there too
    if (me.ride) { const top = this.most(me.x, me.y) + EYE + 1; if (me.z > top) { me.z = cam.position.z = top; cam.updateMatrixWorld(); } }
  }
  squash(k) { for (const [o, z] of this.sink.o) o.scale.z = z * (1 - .16 * k); }
  /* a step in the air or on the furniture: along the thing when it cannot go through */
  step(ox, oy, x, y) { const a = this.z + (this.air ? LEDGE : STEP), b = this.z + HEAD, was = this.inside(ox, oy, a, b), ok = (u, v) => this.inside(u, v, a, b) <= was && (this.z <= this.most(u, v) || this.most(u, v) >= this.most(ox, oy)); return ok(x, y) ? [x, y] : ok(x, oy) ? [x, oy] : ok(ox, y) ? [ox, y] : [ox, oy]; }
  /* landed between things (taps, vases, lamps) with no way out on any side, even with a jump? */
  trapped(x, y) { if (!this.on) return false; for (const up of [0, 12]) { const a = this.z + up + STEP, b = this.z + up + HEAD, was = this.inside(x, y, a, b); for (let i = 0; i < 8; i++) if ([3, 6].every(d => this.inside(x + Math.cos(i * Math.PI / 4) * d, y + Math.sin(i * Math.PI / 4) * d, a, b) <= was)) return false; } return true; }
  /* is there something ahead that one could jump on? */
  ahead(x, y, vx, vy) { const l = Math.hypot(vx, vy); if (l < .1) return false; const u = x + vx / l * 9, v = y + vy / l * 9, h = this.under(u, v, SPEED * SPEED / 2 / FALL - 1); return h > 4 && !this.inside(u, v, h + STEP, h + HEAD); }
}
