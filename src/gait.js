/* How a standing or moving dog is animated. Real dogs put their feet down one after another:
   walk   — hind left, front left, hind right, front right, a quarter of the step apart, two or three feet always on the floor;
   trot   — a hind foot together with the front one across, then the other two, with a short moment in the air;
   gallop — hind, hind, front, front, each at its own time, the back bends and stretches.
   A foot that stands does not slide: the step gets longer and quicker with the real speed of the dog. The body is bent here vertex by vertex (as the cat's is in cat.js),
   the legs are solved from the hip to the foot, so knees and hocks bend by themselves. Units are the dog's own: x forward, y left, z up. */
const PI = Math.PI, TAU = PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), fr = v => v - Math.floor(v);
/* legs: hind right, hind left, front right, front left. off = when the foot comes down, on = part of the step it stands, reach = how far the body passes over it, lift */
const GAITS = [
  { off: [.5, 0, .75, .25], on: .63, reach: 10, lift: 1.7, bob: .2, neck: .1 },
  { off: [.5, 0, 1, .5], on: .44, reach: 11, lift: 2.7, bob: .5, neck: .02 },
  { off: [.2, 0, .52, .72], on: .3, reach: 13, lift: 3.4, bob: .8, neck: .34 }];
const WALK = 38, TROT = 64;                                                                 // units a second (a person walks at 34–46)
const JUMP = [-3, 1.5, .7, 3, 1.5, .2];                                                        // in the air: x, z and turn of the hind feet, of the front feet; b.J gives others (agility.js)
const R = [0, 0, 0, 0];                                                                      // the answer of bend(): x, y, z and how much the nose went down there
export class Gait {
  constructor(b, s) { this.b = b; this.s = s; this.ph = 0; this.v = 0; this.w = 0; this.amp = 0; this.k = [1, 0, 0]; this.gear = 0; this.q = { z: 0, pitch: 0, roll: 0, side: 0, turn: 0, flex: 0, neck: 0, sit: 0, bow: 0, shake: 0, st: 0 }; this.sniff = 0; this.nextSniff = 4 + Math.random() * 6; this.down = []; this.on = [1, 1, 1, 1]; this.foot = []; this.tz = [0, 0, 0, 0]; this.skins = []; this.skin(s.body.children[0].geometry); for (const m of s.body.children) m.frustumCulled = false; }
  /* a geometry that bends with the body: the fur, an overall */
  skin(g) { const P = g.attributes.position, N = g.attributes.normal; this.skins.push({ g, P, N, p: P.array.slice(), n: N.array.slice() }); }
  unskin(g) { const i = this.skins.findIndex(s => s.g === g); if (i > 0) this.skins.splice(i, 1); }
  bend(x, y, z) { const q = this.q, nk = this.s.d.neck, px = nk[0] - 2.6, pz = nk[2] - 1.6; let a = 0, w = sm(px - 1.5, px + 4, x + (z - pz) * .35) * sm(pz - 7, pz - 1, z + (x - px) * .6);
    if (w > 0 && q.neck) { const e = q.neck * w, c = Math.cos(e), s = Math.sin(e), u = x - px, v = z - pz; x = px + u * c + v * s; z = pz - u * s + v * c; a += e; }
    if (q.flex) { const e = -q.flex * sm(1, -9, x), c = Math.cos(e), s = Math.sin(e), u = x + 1, v = z - 12; x = -1 + u * c + v * s; z = 12 - u * s + v * c + q.flex * 2.6 * cl(1 - x * x / 110); a += e; }
    y += q.side * (x * x / 100 - .4) + q.turn * x * x / 100 * (x > 0 ? 1.1 : .8); z += y * q.roll * cl(-x / 7, -1, 1);
    if (q.shake) { const e = q.shake * Math.sin(q.st - x * .13), c = Math.cos(e), s = Math.sin(e), v = z - 12; const y0 = y; y = y0 * c - v * s; z = 12 + y0 * s + v * c; }
    for (const [ax, az, e] of [[9, 11, -.4 * q.sit], [-9, 12, .36 * q.bow], [0, 11, q.pitch]]) if (e) { const c = Math.cos(e), s = Math.sin(e), u = x - ax, v = z - az; x = ax + u * c + v * s; z = az - u * s + v * c; a += e; }
    R[0] = x; R[1] = y; R[2] = z + q.z; R[3] = a; return R; }
  /* two bones from a to c with the lengths l1, l2; side = which way the joint points */
  joint(a, c, l1, l2, side) { let dx = c[0] - a[0], dz = c[2] - a[2], d = Math.hypot(dx, dz) || 1; const m = Math.min(d, (l1 + l2) * .995); dx /= d; dz /= d; const u = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - u * u)) * side; const f = u / m; return [a[0] + dx * u - dz * h, a[1] + (c[1] - a[1]) * f, a[2] + dz * u + dx * h]; }
  /* floor(x, y, i) = height of the floor under a foot, in the dog's own units */
  update(dt, t, floor) { const { b, s, q } = this, r = b.root.position, d = s.d, K = b.o.sc || 1; this.down.length = 0; if (dt <= 0) return;
    let v = this.at ? Math.hypot(r.x - this.at[0], r.y - this.at[1]) / dt : 0, w = this.at ? wrap(b.yaw - this.at[2]) / dt : 0; if (v > 190) v = 0; if (Math.abs(w) > 12) w = 0; this.at = [r.x, r.y, b.yaw]; const e8 = 1 - Math.exp(-dt * 10); this.v += (v - this.v) * e8; this.w += (w - this.w) * e8;
    const air = !!b.air, ve = Math.max(this.v, Math.abs(this.w) * 7), going = ve > 4 && !air; if (this.gear === 0 && ve > WALK + 2) this.gear = 1; else if (this.gear === 1) { if (ve < WALK - 3) this.gear = 0; else if (ve > TROT + 3) this.gear = 2; } else if (this.gear === 2 && ve < TROT - 4) this.gear = 1;
    const e5 = 1 - Math.exp(-dt * 6), G = { on: 0, reach: 0, lift: 0, bob: 0, neck: 0 }, off = [0, 0, 0, 0]; let sum = 0; for (let i = 0; i < 3; i++) { this.k[i] += ((i === this.gear ? 1 : 0) - this.k[i]) * e5; sum += this.k[i]; } for (let i = 0; i < 3; i++) { const k = this.k[i] / sum; for (const n in G) G[n] += GAITS[i][n] * k; for (let j = 0; j < 4; j++) off[j] += GAITS[i].off[j] * k; }
    G.reach = Math.min(G.reach, 4 + ve / K * .2); this.amp += ((going ? 1 : 0) - this.amp) * (1 - Math.exp(-dt * (going ? 12 : 9))); const A = this.amp, ph = this.ph = fr(this.ph + (going ? dt * ve / K * G.on / G.reach : 0)), [kw, kt, kg] = this.k, C = (n, o) => Math.cos(TAU * n * (ph - o));
    /* what a dog does while it only stands: sniffs the floor, shifts its weight */
    const calm = !going && !air && !b.perch && !(b.happy > t) && !b.suit && !b.mouth && !(b.bowT > t) && !(b.shakeT > t); this.nextSniff -= dt; if (this.nextSniff < 0) { this.nextSniff = 7 + Math.random() * 9; if (calm) this.until = t + 2.2 + Math.random() * 1.6; } const sn = b.eat && !going ? b.eat : calm && t < (this.until || 0) ? 1 : 0; this.sniff += (sn - this.sniff) * (1 - Math.exp(-dt * 4));
    const go = (k, to, sp) => { q[k] += (to - q[k]) * (1 - Math.exp(-dt * sp)); }; go('sit', b.squat || 0, 14); go('bow', b.bowT > t && !going ? 1 : 0, 6); go('shake', b.shakeT > t ? .3 : 0, 9); if (q.shake < .004) q.shake = 0; q.st = t * 29; const stiff = b.suit ? .45 : 1;
    q.z = -A * (G.bob * (kg > .5 ? C(1, .4) : C(2, .22))) - this.sniff * .7; q.pitch = A * kg * -.09 * C(1, .25) + this.sniff * .1; q.roll = A * (kw * .07 + kt * .035) * C(1, .31); q.side = A * (kw * .75 + kt * .3) * C(1, 0) * stiff; go('turn', cl(this.w * .55, -1.8, 1.8) * stiff, 8); q.flex = A * kg * .26 * C(1, -.04) * stiff;
    q.neck = A * (G.neck + kw * .06 * C(2, .12) + kg * .1 * C(1, .62)) + this.sniff * ((s.d.neck[2] > 16 ? 1.18 : 1) + Math.sin(t * 9) * .04) - q.bow * .3; if (b.suit) q.neck = Math.min(q.neck, .3); if (air && b.J && b.J[6]) q.neck = b.J[6];
    /* ---------- legs ---------- */
    const L = this.L || (this.L = d.legs.map(([p]) => { const l = (a, c) => Math.hypot(a[0] - c[0], a[2] - c[2]); return { p, l1: l(p[0], p[1]), l2: l(p[1], p[2]), m: [p[2][0] - p[3][0], p[2][2] - p[3][2]] }; })), out = this.out || (this.out = [[], [], [], []]);
    const cy = Math.cos(b.yaw), sy = Math.sin(b.yaw); for (let i = 0; i < 4; i++) { const { p, l1, l2, m } = L[i], hind = i < 2, f = fr(ph - off[i]), n = p[3]; let x = 0, z = 0, turn = 0, stand = f < G.on; const D = G.on;
      if (stand) { const u = f / D; x = G.reach * (.5 - u); turn = -.12 + (hind ? .62 : .55) * sm(.45, 1, u); } else { const u = (f - D) / (1 - D), e = u * u * (3 - 2 * u); x = G.reach * (e - .5); z = Math.sin(PI * Math.pow(u, .8)) * G.lift * (hind ? .85 : 1); turn = u < .35 ? (hind ? .5 : .43) + (hind ? .35 : .75) * sm(0, .35, u) : -.12 + (hind ? .97 : 1.3) * (1 - sm(.35, .95, u)); }
      /* the foot that came down keeps its place on the floor also when the dog turns: it is remembered in the room, not in the dog */
      const o = this.foot[i] || (this.foot[i] = { x: 0, y: 0, x0: 0, y0: 0, at: null }); let y = 0;
      if (going && stand) { const dx = r.x, dy = r.y, w = (u, v) => [dx + (u * cy - v * sy) * K, dy + (u * sy + v * cy) * K]; if (o.at) { const u = (o.at[0] - dx) / K, v = (o.at[1] - dy) / K, lx = u * cy + v * sy - n[0], ly = v * cy - u * sy - n[1]; if (Math.abs(lx) < G.reach * .5 + 3.5 && Math.abs(ly) < 4.6) { x = lx; y = ly; } else o.at = null; } if (!o.at) { x *= A; o.at = w(n[0] + x, n[1]); } o.x0 = x; o.y0 = y; }
      else if (going) { o.at = null; const u = (f - D) / (1 - D), e = u * u * (3 - 2 * u); x = o.x0 + (G.reach * .5 * A - o.x0) * e; y = o.y0 * (1 - e); }
      else { o.at = null; const e = Math.exp(-dt * 9); x = o.x * e; y = o.y * e; z = Math.min(1.6, Math.hypot(x, y) * .45); turn *= A; o.x0 = x; o.y0 = y; } o.x = x; o.y = y;
      if (A > .5 && going) { if (stand && !this.on[i]) this.down.push(i); this.on[i] = stand ? 1 : 0; } else this.on[i] = 1;
      if (going) { z *= A; turn *= A; } if (air) { const J = b.J || JUMP; x = hind ? J[0] : J[3]; z = hind ? J[1] : J[4]; turn = hind ? J[2] : J[5]; } if (q.bow && !hind) x += q.bow * 3.6;
      const fx = n[0] + x - (hind ? 0 : q.sit * .3), fy = n[1] + y, g = floor(fx, fy, i); this.tz[i] += (g - this.tz[i]) * (1 - Math.exp(-dt * 30)); const toes = air ? .5 : cl(turn, 0, 1.2) * (stand ? .25 : .75) * A, foot = [fx, fy, n[2] + z + this.tz[i] + (stand ? Math.sin(toes) * 2.6 : 0)], c = Math.cos(turn), s2 = Math.sin(turn), hk = [fx + m[0] * c + m[1] * s2, n[1] * (hind ? 1.04 : 1) + y * .7, foot[2] - m[0] * s2 + m[1] * c];
      const T = this.bend(p[0][0] + x * (hind ? .1 : .2), p[0][1], p[0][2]).slice(0, 3); if (hind && q.sit) hk[2] = Math.max(1.6, hk[2] - q.sit * 2.4); const kn = this.joint(T, hk, l1, l2, hind ? 1 : -1); kn[1] = p[1][1] * (1 + .12 * q.sit); if (hind) { const lim = Math.hypot(hk[0] - T[0], hk[2] - T[2]), mx = (l1 + l2) * .995; if (lim > mx) { hk[0] = T[0] + (hk[0] - T[0]) * mx / lim; hk[2] = T[2] + (hk[2] - T[2]) * mx / lim; } }
      out[i] = [T, kn, hk, foot]; s.L.set(i, out[i], d.legs[i][1]); const e = s.feet[i]; e.position.set(...foot); e.rotation.y = toes; if (b.suit) b.suit.sleeve(i, out[i]); }
    /* ---------- body, tail, collar, head ---------- */
    for (const S of this.skins) { const { p, n } = S, P = S.P.array, N = S.N.array; for (let i = 0; i < p.length; i += 3) { this.bend(p[i], p[i + 1], p[i + 2]); P[i] = R[0]; P[i + 1] = R[1]; P[i + 2] = R[2]; const c = Math.cos(R[3]), a = Math.sin(R[3]); N[i] = n[i] * c + n[i + 2] * a; N[i + 1] = n[i + 1]; N[i + 2] = -n[i] * a + n[i + 2] * c; } S.P.needsUpdate = S.N.needsUpdate = true; } if (b.suit) b.suit.done();
    const happy = b.happy > t, [tp, tr] = d.tail, up = (happy ? .5 : A * (kw + kt) * .25) - A * kg * .1 - this.sniff * .15, wag = happy ? 1.9 : (1 - A * .75) * (b.o.wagA ?? 1) * .8, fq = happy ? 15 : b.o.wag || 5, base = this.bend(...tp[0]).slice(0, 3), an = R[3], T3 = tp.map((o, j) => { const u = o[0] - tp[0][0], h = o[2] - tp[0][2] + up * j * j * 1.3, c = Math.cos(an), a = Math.sin(an); return [base[0] + u * c + h * a, base[1] + (Math.sin(t * fq + b.ph - j * .8) * wag + A * kw * .7 * C(1, .1) - q.turn * .5) * j, base[2] - u * a + h * c + A * kg * j * .6 * C(1, .3)]; }); s.L.set(4, T3, tr);
    const N3 = d.neck, c0 = this.bend(N3[0], N3[1], N3[2]).slice(); this.place(s.collar, N3, c0, 0); if (b.band) { b.band.position.set(c0[0], c0[1], c0[2]); b.band.rotation.y = N3[3] + c0[3]; }
    const H = d.head, h = this.bend(H[0], H[1], H[2]).slice(); s.h.position.set(h[0], h[1], h[2]); this.dx = (h[0] - H[0]) * K; this.dz = (h[2] - H[2]) * K; this.nod = h[3] * (this.sniff > .02 || q.bow > .02 ? .62 : .45); this.tilt = q.shake ? q.shake * 1.5 * Math.sin(q.st - 2) : 0; }
  /* a mesh built around the point n in the dog's own units goes to c and turns with it */
  place(o, n, c) { const e = c[3], k = Math.cos(e), a = Math.sin(e); o.rotation.y = e; o.position.set(c[0] - (n[0] * k + n[2] * a), c[1] - n[1], c[2] - (-n[0] * a + n[2] * k)); }
}
