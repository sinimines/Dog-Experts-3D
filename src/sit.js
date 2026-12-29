/* Sitting down and getting up: sofas, chairs, stools, benches, cushions.
   Standing, people here have their hips lower than most seats. So: the back to the seat, a step up to it, knees bent, hands on the edge, and up onto it backwards, with the feet on the floor for as long as the legs reach it.
   Who comes from the side or from behind sits down on that edge first and then turns round on the seat with the knees up; a chair that turns, turns with them. Getting up is the same the other way round. Nobody is ever in the air with straight legs.
   Everything is worked out in the world (where the hips, the feet and the hands are) and handed to people.js as g.rig, in the measures of the body. */
import { SCALE as S, sole } from './people.js';
import { edge, HAND } from './seats.js';
const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (a, b, v) => { const u = cl((v - a) / (b - a)); return u * u * (3 - 2 * u); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
/* in the measures of the body: the hips above the floor, standing and with bent knees; how far a leg reaches before the foot leaves the floor. In the world: how far from the edge of a seat somebody stands with their back to it, how much further back the hips go when they bend;
   how much room somebody takes to each side with the arms, and in front with the knees up */
const TALL = 6, DEEP = 4.3, REACH = 9.4, BACK = 4.7, BOW = .4, WIDE = 8.6, KNEES = 8.8;
/* a seat nobody has measured: see ring() in seats.js */
const ANY = z => ({ rim: Array.from({ length: 8 }, () => [2.6, 2.6, 0, z, z + .3, z + .3]), room: [14, 14] });
/* the two feet of somebody who stands at x, y and looks along a: [x, y, z, which way] */
const stance = (x, y, a) => [-1, 1].map(s => { const u = x + (Math.cos(a) * s * 2 + Math.sin(a) * .7) * S, v = y + (Math.sin(a) * s * 2 - Math.cos(a) * .7) * S; return [u, v, sole(u, v) + 1.05 * S, a]; });
/* the feet as they are drawn right now */
const feetOf = p => { const r = p.root.position, c = Math.cos(p.yaw), n = Math.sin(p.yaw); return p.feet.map(f => [r.x + (f.position.x * c - f.position.y * n) * S, r.y + (f.position.x * n + f.position.y * c) * S, r.z + f.position.z * S, p.yaw + f.rotation.z]); };
/* the foot on the side one steps to goes first, or they would cross */
const leads = (q, A, B) => { const l = i => Math.hypot(B[i][0] - A[i][0], B[i][1] - A[i][1]), side = (B[0][0] + B[1][0] - A[0][0] - A[1][0]) / 2 * -q.ny + (B[0][1] + B[1][1] - A[0][1] - A[1][1]) / 2 * q.nx; return Math.abs(side) > .8 ? side > 0 ? 1 : 0 : l(1) > l(0) + .3 ? 1 : 0; };

/* C = the seat, somebody on it looks along yaw; O = the spot on the floor; sit = from O to C, otherwise the way back */
function begin(p, C, O, yaw, sit) {
  const seat = p.sits && p.sits.rim ? p.sits : ANY(C.z), [F, B] = seat.room, spin = seat.spin, m = spin ? spin.o.position : C, dx = O.x - m.x, dy = O.y - m.y; let a = Math.hypot(dx, dy) < 1 ? yaw : Math.atan2(dx, -dy), turn = wrap(yaw - a);         // a = which way they look while they stand with their back to the seat
  { const k = Math.abs(turn); if (k < (spin ? .05 : .6)) { a = yaw; turn = 0; } else if (!spin && k > 1.15 && k < 2.05) { turn = Math.sign(turn) * PI / 2; a = yaw - turn; } }                                               // at the side of a chair: exactly sideways
  const nx = Math.sin(a), ny = -Math.cos(a), [e, foot, inn, low, ...hand] = edge(seat.rim, spin ? 0 : a - yaw), z = turn && !spin ? low : C.z, floor = O.z, q = { sit, C, O, yaw, a, turn, nx, ny, e, z, hand, side: seat.rim[0].slice(4), floor, sx: 0, sy: 0, inn: turn && !spin ? inn : 0, spin, knees: spin ? 0 : cl(KNEES - F, 0, 3), top: F < 12 ? 8 : 4, feet: null, first: 0, wait: 0 };
  if (turn && !spin) { const k = WIDE - B > F - WIDE ? (F - B) / 2 : cl(0, WIDE - B, F - WIDE); q.sx = Math.sin(yaw) * k; q.sy = -Math.cos(yaw) * k; }                                              // sideways between a table and the back of the chair: where there is room for both arms
  { const [x, y] = q.P = spot(q, 0, 0, a), l = Math.min(Math.max((O.x - x) * nx + (O.y - y) * ny, 4.6), foot - q.inn + BACK); q.S = [x + nx * l, y + ny * l]; q.near = stance(...q.S, a); }              // P = where they sit at first, S = where they stand by the seat
  q.far = Math.hypot(O.x - q.S[0], O.y - q.S[1]); q.walk = cl(.22 + q.far * .045, .24, .62); q.turns = turn ? .36 + .17 * Math.abs(turn) : 0; const lift = .36 + (z - floor) * .011;
  if (sit) { q.t1 = q.walk; q.t2 = q.t1 + .19; q.t3 = q.t2 + lift; q.end = q.t3 + (turn ? q.turns : .28); }
  else { q.t1 = q.turns; q.t2 = q.t1 + .2; q.t3 = q.t2 + lift; q.t4 = q.t3 + .24; q.end = Math.max(q.t4, q.t3 + .06 + q.walk); q.feet = stance(O.x, O.y, a); q.first = leads(q, q.near, q.feet); }
  /* when the feet let go of the floor, or are back on it */
  q.off = sit ? .5 : .6; for (let i = 0; i <= 20; i++) { const u = sit ? i / 20 : 1 - i / 20, h = hips(q, u), f = q.near[0]; if (Math.hypot(h[0] - f[0], h[1] - f[1], h[2] + S - f[2] - 1.5) > REACH * S) { q.off = sit ? Math.min(.5, u) : cl(u, .6, .92); break; } }
  return { a: p.root.position.clone(), b: (sit ? C : O).clone(), t: 0, w: 0, d: q.end, up: sit, down: !sit, legs: sit ? 'sit' : '', turn: sit, q, rig: null };
}
/* seat = what fitSeat() says about it. A chair that turns: seat.spin = { o: its mesh, k: how far in front of its middle one sits } */
export function sitDown(p, at, yaw, seat) { p.sits = seat; const g = begin(p, at, p.root.position.clone(), yaw, true); p.yawTo = g.q.a; return g; }
export const getUp = (p, at) => begin(p, p.root.position.clone(), at, p.yaw, false);

/* on the seat, from the edge (k = 0) to the place itself (k = 1), looking along yaw; mid: the same for the way out from between a table and the back of the chair */
const spot = (q, k, mid, yaw) => q.spin ? [q.spin.o.position.x + Math.sin(yaw) * q.spin.k, q.spin.o.position.y - Math.cos(yaw) * q.spin.k, q.C.z] : [q.C.x + q.nx * q.inn * (1 - k) + q.sx * (1 - mid), q.C.y + q.ny * q.inn * (1 - k) + q.sy * (1 - mid), mix(q.z, q.C.z, k)];
/* the hips between the seat and the floor, u = 0 … 1. Up: straight up first, then back over the edge, a little too high, down onto the seat. Down: forward over the edge, then they fall */
function hips(q, u) {
  const k = q.sit ? sm(.2, .97, u) : 1 - sm(0, .84, u), low = q.floor + DEEP * S, top = q.z + .8;
  return [mix(q.S[0] - q.nx * BOW, q.P[0], k), mix(q.S[1] - q.ny * BOW, q.P[1], k), !q.sit ? mix(q.z, low, cl((u - .36) / .64) ** 1.7) : u < .74 ? low + (top - low) * Math.sin(PI / 2 * u / .74) : top - 1.05 * ((u - .74) / .26) ** 2];
}
/* one foot after the other from A to B, u = 0 … 1; k = 0 for the one that goes first */
function pace(q, k, u, A, B, o) {
  const n = Math.max(1, Math.ceil(q.far / 9)), U = 1 / (2 * n + .3); let e = 0, up = 0; for (let i = 0; i < n; i++) { const v = cl((u - (2 * i + k) * U) / (1.3 * U)); e += v * v * (3 - 2 * v) / n; up = Math.max(up, Math.sin(v * PI)); }
  o[0] = mix(A[0], B[0], e); o[1] = mix(A[1], B[1], e); o[2] = mix(A[2], B[2], e) + up * Math.min(2.2, .5 + Math.hypot(B[0] - A[0], B[1] - A[1]) * .3); o[3] = A[3] + wrap(B[3] - A[3]) * e;
}
/* hip, lean; w: 0 = the feet are where they stand, 1 = they hang from the seat, but never below low (the floor); tuck = knees up; foot, off (which way it points), heel (how far it is up); mix = how far the pose from before has gone */
const newRig = () => ({ on: false, mix: 0, from: new Float32Array(33), hip: TALL, lean: 0, w: 0, tuck: 0, low: -99, foot: [[0, 0, 0], [0, 0, 0]], off: [0, 0], heel: [0, 0], hands: [[0, 0, 0], [0, 0, 0]], F: [[0, 0, 0, 0], [0, 0, 0, 0]] });
/* one frame; everything goes by p.gl, so whoever sets that to null stops it at any moment */
export function sitTick(p, dt) {
  const g = p.gl, { q } = g, r = p.root.position; if (g.turn) { p.setPose('rest', ''); p.yawTo = q.a; if (Math.abs(wrap(q.a - p.yaw)) > .4 && (q.wait += dt) < 1.7) return; g.turn = false; }
  let R = g.rig; if (!R) { R = g.rig = newRig(); if (q.sit) { q.feet = feetOf(p); q.yaw0 = p.yaw; q.first = leads(q, q.feet, q.near); } }
  const t = g.t = Math.min(q.end, g.t + dt), low = q.floor + DEEP * S, u = cl((t - q.t2) / (q.t3 - q.t2)); let x, y, z, hip, yaw, lean, w, tuck = 0, turned, hold, swing, by, lap;
  if (q.sit) {
    const s = t / q.t1, k = sm(.08, 1, s), bow = sm(q.t1 - .1, q.t2, t), v = q.turn ? cl((t - q.t3 + .05) / (q.turns + .05)) : 0; yaw = q.yaw0 + wrap(q.a - q.yaw0) * sm(0, .7, s); turned = q.turn ? sm(.12, .9, v) : 1;
    if (!u) { x = mix(q.O.x, q.S[0], k) - q.nx * BOW * bow; y = mix(q.O.y, q.S[1], k) - q.ny * BOW * bow; z = mix(q.floor + TALL * S - Math.sin(k * PI) * .3, low, bow); hip = (z - q.floor) / S; }
    else { [x, y, z] = hips(q, u); hip = DEEP * (1 - sm(0, .9, u)); if (u === 1) { const b = t - q.t3; z = q.z - .25 * Math.exp(-b * 11) * Math.cos(b * 17); } }                               // the cushion gives in a little
    if (v) { const k = sm(.18, .84, v), h = z - q.z; yaw = q.a + q.turn * turned; [x, y, z] = spot(q, k, sm(.6, 1, v), yaw); z += h + (q.spin ? 0 : Math.sin(k * PI) * .5); if (!q.spin) tuck = sm(0, .22, v) * (1 - sm(.74, 1, v)); }
    lean = .44 * bow * (1 - sm(.2, 1, u)) - .1 * tuck; w = sm(q.off, Math.min(1, q.off + .5), u); swing = bow * (1 - sm(.3, 1, u)); by = sm(.3, 1, u); hold = sm(q.t1, q.t2 + .05, t) * (1 - sm(q.t3, q.t3 + .12, t)); lap = sm(q.end - .24, q.end - .06, t);
    p.setPose('rest', u > .5 ? 'sit' : ''); for (let i = 0; i < 2; i++) pace(q, i === q.first ? 0 : 1, s, q.feet[i], q.near[i], R.F[i]);
  } else {
    const v = q.turn ? cl(t / q.turns) : 1, s = cl((t - q.t3 - .06) / q.walk), up = sm(q.t3 - .04, q.t4, t), bow = sm(q.t1, q.t2 + .08, t) * (1 - up); yaw = q.a; turned = q.turn ? 1 - sm(.1, .88, v) : 1;
    if (v < 1) { const k = sm(.16, .82, v); yaw = q.a + q.turn * turned; [x, y, z] = spot(q, 1 - k, 1 - sm(0, .4, v), yaw); if (!q.spin) { z += Math.sin(k * PI) * .5; tuck = sm(0, .22, v) * (1 - sm(.78, 1, v)); } hip = 0; }
    else if (u < 1) { [x, y, z] = hips(q, u); hip = DEEP * sm(.3, 1, u); }
    else { const k = sm(0, 1, s), b = BOW * (1 - up); x = mix(q.S[0] - q.nx * b, q.O.x, k); y = mix(q.S[1] - q.ny * b, q.O.y, k); z = mix(low, q.floor + TALL * S, up); hip = (z - q.floor) / S; }
    lean = .4 * bow - .1 * tuck; w = 1 - sm(.04, q.off, u); swing = lap = 0; by = 1 - sm(.3, .9, u); hold = sm(q.t1 - .06, q.t1 + .14, t) * (1 - sm(.35, .7, u));
    p.setPose('rest', u < .5 ? 'sit' : ''); for (let i = 0; i < 2; i++) pace(q, i === q.first ? 0 : 1, s, q.near[i], q.feet[i], R.F[i]);
  }
  if (q.spin) { const o = q.spin.o, d = wrap(yaw - PI / 2 - o.rotation.z); o.rotation.z += q.sit && u < .4 ? d * (1 - Math.exp(-dt * 9)) : d; }
  if (tuck && q.knees) { const k = q.knees * tuck ** 3 * Math.max(0, Math.cos(q.yaw - yaw)) ** 2; x -= Math.sin(q.yaw) * k; y += Math.cos(q.yaw) * k; }                                                        // away from the table while the knees are up
  /* now the same in the measures of the body */
  r.set(x, y, z - hip * S); p.yaw = p.yawTo = yaw; p.speed = 0; const c = Math.cos(yaw), n = Math.sin(yaw), cb = Math.cos(lean), nb = Math.sin(lean); R.hip = hip; R.lean = lean; R.w = w; R.tuck = tuck; R.low = (q.floor - r.z) / S + 1.05; R.mix = sm(0, .15, t); { const d = q.e - q.inn; R.seat = [q.nx * c + q.ny * n, -q.nx * n + q.ny * c, ((x - q.P[0]) * q.nx + (y - q.P[1]) * q.ny - d) / S, (q.z - 1.1 - r.z) / S]; }                    // its edge and its top, for long hair
  for (let i = 0; i < 2; i++) {
    const s = i ? 1 : -1, F = R.F[i], f = R.foot[i]; f[0] = ((F[0] - x) * c + (F[1] - y) * n) / S; f[1] = (-(F[0] - x) * n + (F[1] - y) * c) / S; f[2] = (F[2] - r.z) / S; R.off[i] = wrap(F[3] - yaw) * (1 - w);
    const h = R.heel[i] = .8 * sm(6.2, REACH, Math.hypot(f[0] - s * 1.9, f[1] + .7, f[2] + .55 - hip - 1)) * (1 - w); f[1] += 1.6 * Math.cos(h) - 1.05 * Math.sin(h) - 1.6; f[2] += 1.6 * Math.sin(h) + 1.05 * Math.cos(h) - 1.05;                                // the heel goes up round the toes
    /* a hand: by the side, back for the swing, on the seat beside the hips; or on its edge, unless that is up at the shoulders; in the end in the lap, at a table above its edge */
    const H = R.hands[i], d = Math.max(.3, q.e - q.inn - 1.3), X = q.P[0] + q.nx * d - q.ny * s * HAND - x, Y = q.P[1] + q.ny * d + q.nx * s * HAND - y, ly = (-X * n + Y * c) / S, lz = (q.hand[i] - z) / S, on = hold * (1 - sm(5.6, 8.4, lz)), beside = cl((mix(q.hand[i], q.side[i], turned) - z) / S, -1, 3);
    H[0] = mix(mix(s * mix(5.7, HAND / S, by), (X * c + Y * n) / S, on), s * 4.4, lap); H[1] = mix(mix(mix(mix(.6, -2.6, swing), -.4, by), -(ly * cb + lz * nb), on), 5, lap); H[2] = mix(mix(mix(mix(1.6, 3, swing), beside, by), -ly * nb + lz * cb, on), q.top, lap);
  }
  if (t < q.end) return; r.copy(g.b); p.yaw = p.yawTo = q.sit ? q.yaw : q.a; p.setPose('rest', g.legs); p.gl = null;
}
