/* What stands on the street besides the dogs' playground: the skating rink, the camp fire, the kiosk with cocoa, the place for a snowman (the rules are in street.js).
   Coordinates as in yard-set.js: the front door is at (0, 0), the yard goes towards minus y. */
import * as THREE from 'three';
import { make, mat, fabric } from './mesh.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
export const POND = [285, -118, 106, 64], GOAL = [369, -118], FIRE = [-205, -128], KIOSK = [-352, -188], SNOWY = [98, -104], RIM = [158, -146], BENCH2 = [147, -76];
/* the logs round the fire: the angle of each; the second one is Daimon's */
export const LOGS = [.6, 2.4, 4.05], SEAT_R = 47, seat = (i, r = SEAT_R) => [FIRE[0] + Math.cos(LOGS[i]) * r, FIRE[1] + Math.sin(LOGS[i]) * r];
const POSTS = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 2 * PI + .35; return [POND[0] + Math.cos(a) * (POND[2] + 15), POND[1] + Math.sin(a) * (POND[3] + 11)]; });
const GAP = .34;                                                                         // the way onto the ice: on the side of the house path
export const onIce = (x, y, m = 0) => Math.hypot((x - POND[0]) / (POND[2] - m), (y - POND[1]) / (POND[3] - m)) < 1;

export function streetSolids(box, disc) {
  const [px, py, rx, ry] = POND; for (let i = 0; i < 44; i++) { const a = i / 44 * 2 * PI; if (Math.abs(a - PI) > GAP) disc(px + Math.cos(a) * (rx + 7), py + Math.sin(a) * (ry + 7), 7); }
  for (const [x, y] of POSTS) disc(x, y, 2); box(GOAL[0] - 1, GOAL[0] + 11, GOAL[1] - 14, GOAL[1] + 14); box(BENCH2[0] - 6, BENCH2[0] + 6, BENCH2[1] - 25, BENCH2[1] + 25);
  disc(...FIRE, 17); for (const a of LOGS) for (const u of [-16, -8, 0, 8, 16]) disc(FIRE[0] + Math.cos(a) * SEAT_R - Math.sin(a) * u, FIRE[1] + Math.sin(a) * SEAT_R + Math.cos(a) * u, 6);
  box(KIOSK[0] - 34, KIOSK[0] + 34, KIOSK[1] - 5, KIOSK[1] + 39); disc(...SNOWY, 11);
}

/* k: the kit of yardScene (materials, lamps, words) */
export function streetScene(k) {
  const { add, world, rnd, SN, LOG, PL, DK, RED, WHT, INK, ICE, PATH, GREY, lampAt, halo, label, sheet, both, cable } = k, [px, py, rx, ry] = POND, STONE = mat('#6c7090', .9, { kind: 'noise', scale: 1, c2: '#4c4f6c', bump: .4 });

  /* ---------- the rink ---------- */
  add(g => {
    g.lathe(px, py, [[1, 0], [.995, .3], [0, .3]].map(([r, z]) => [r * rx, z]), ICE, 60, ry / rx);
    for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * PI; if (Math.abs(a - PI) < GAP) continue; g.se(px + Math.cos(a) * (rx + 7), py + Math.sin(a) * (ry + 7), 0, 11, 10, 4 + rnd() * 4, SN, 1, 1, 12, 6); }
    /* the lines that skates leave */
    for (let i = 0; i < 18; i++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()) * .55, R = 16 + rnd() * 26, P = []; for (let j = 0; j <= 9; j++) { const b = a * 2 + j / 9 * 1.5; P.push([px + Math.cos(a) * q * rx + Math.cos(b) * R, py + Math.sin(a) * q * ry + Math.sin(b) * R * .55, .32]); } if (P.every(p => onIce(p[0], p[1], 5))) g.tube(P, .17, WHT, { seg: 9, ring: 4 }); }
    for (const [x, y] of POSTS) { g.cyl(x, y, 0, 64, 1.3, DK, 1, 8); g.ball(x, y, 64.6, 2, SN, 8); }
    cable(g, [...POSTS, POSTS[0]].map(([x, y]) => [x, y, 62]), 1, 1.5, 13);
    /* the goal, open towards the middle of the ice */
    const q = g.sub(GOAL[0], GOAL[1], 0, { rz: -PI / 2 }); for (const s of [-1, 1]) { q.cyl(s * 13, 0, 0, 17, .9, RED, .9, 8); q.tube([[s * 13, 0, .9], [s * 11.5, 10, .9]], .7, RED, { ring: 6 }); q.tube([[s * 13, 0, 17], [s * 11.5, 10, .9]], .3, WHT, { ring: 4 }); } q.tube([[-13, 0, 17], [13, 0, 17]], .9, RED, { ring: 8 });
    for (let i = -5; i <= 5; i++) q.tube([[i * 2.4, .4, 17], [i * 2.2, 10, 1]], .16, WHT, { seg: 1, ring: 4 }); for (let i = 1; i < 7; i++) q.tube([[-12.8, i * 1.45, 17 - i * 2.35], [12.8, i * 1.45, 17 - i * 2.35]], .16, WHT, { seg: 1, ring: 4 });
    const b = g.sub(BENCH2[0], BENCH2[1], 0, { rz: PI / 2 }); b.box(-24, 24, -5, 5, 9, 11.4, PL, .5); for (const s of [-1, 1]) b.box(s * 18 - 2, s * 18 + 2, -4, 4, 0, 9, DK, .4); b.box(-24, 24, -5.2, 5.2, 11.2, 12.4, SN, .6); });
  lampAt(px - 50, py - 22, 44, '#ffd9a0', 1, 74); lampAt(px + 50, py + 18, 44, '#c8a6ff', .85, 74);
  const puck = add(g => g.cyl(0, 0, 0, 2, 2.4, INK, 2.4, 16)); puck.position.set(px, py, .3);

  /* ---------- the fire ---------- */
  const [fx, fy] = FIRE; add(g => { g.lathe(fx, fy, [[36, 0], [33, .45], [0, .45]], PATH, 30); for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * PI; g.se(fx + Math.cos(a) * 14, fy + Math.sin(a) * 14, 2, 4.4, 4, 3.6, STONE, .8, .8, 10, 6); } for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI; g.tube([[fx + Math.cos(a) * 11, fy + Math.sin(a) * 11, 2], [fx, fy, 13]], 2, LOG, { seg: 2 }); }
    for (const a of LOGS) { const q = g.sub(fx + Math.cos(a) * SEAT_R, fy + Math.sin(a) * SEAT_R, 0, { rz: a + PI / 2 }); q.tube([[-21, 0, 6], [21, 0, 6]], 6, LOG, { seg: 2 }); q.box(-20, 20, -3, 3, 10.7, 12.4, SN, .8); } });
  const flames = [[6.6, 16, '#ff6a1f', 1.5, 0], [4, 26, '#ff9a26', 1.7, 1], [4.6, 11, '#ffd75a', 2, 2]].map(([r, h, c, emit, o]) => { const m = add(g => { const M = mat(c, .5, { emit }); for (let i = 0; i < 3; i++) { const a = i * 2.1 + o, X = Math.cos(a) * r, Y = Math.sin(a) * r; g.limb([[X * .5, Y * .5, 0], [X * .8, Y * .8, h * .36], [Math.cos(a + .5) * r * .4, Math.sin(a + .5) * r * .4, h * .7], [X * .1, Y * .1, h - 4 + i * 2]], [r * .7, r * .8, r * .45, .2], M); } }); m.position.set(fx, fy, 4); return m; });
  const glowL = lampAt(fx, fy, 20, '#ff8a3a', 2.6, 66); halo(fx, fy, 15, '#ff8a3a', 60, .5, glowL);

  /* ---------- the kiosk ---------- */
  const [kx, ky] = KIOSK, GOLD = mat('#e9b23c', .2, { metal: .7, emit: .1 }), HALL = mat('#d99a5c', .7, { kind: 'woodx', scale: .8, c2: '#b0743e', emit: .4 });
  add(g => { const q = g.sub(kx, ky, 0); q.box(-30, 30, 0, 34, 0, 26, mat('#c23b52', .7, { kind: 'woodx', scale: .7 }), .8); q.box(-30, 30, 31, 34, 26, 62, HALL, .4); for (const s of [-1, 1]) q.box(s * 29 - 1.6, s * 29 + 1.6, 0, 34, 26, 62, PL, .4); q.box(-34, 34, -5, 5, 25, 27.6, PL, .5); q.box(-28, 28, 5, 31, 25, 26.4, DK, .2);
    for (let i = 0; i < 8; i++) q.sub(-31.5 + i * 9, -4, 60, { rx: .5 }).box(-4.5, 4.5, -11, 11, -.8, .8, i % 2 ? RED : WHT, .2); q.box(-36, 36, -4, 38, 63, 66, DK, .5); q.box(-37, 37, -5, 39, 66, 72, SN, 2); q.box(-19, 19, -5.6, -3, 67, 78, DK, .6); q.box(-20, 20, -6.2, -2.6, 77.6, 79.4, SN, .6);
    /* cups in a row, the urn with its tap, a jar of dog biscuits, a shelf */
    for (const x of [-25, -19, -13]) { q.lathe(x, 1, [[1.6, 27.6], [2.1, 32.2], [1.8, 32.2], [1.4, 28.4], [0, 28.4]], x === -19 ? WHT : RED, 14); }
    q.lathe(13, 13, [[7, 26.4], [7.6, 28], [7.6, 41], [6, 44], [0, 45.4]], GOLD, 24); q.ball(13, 13, 46.4, 1.2, INK, 10); q.tube([[13, 6, 34.6], [13, 1.6, 34.6], [13, 1.6, 33]], .8, INK, { ring: 8 }); q.box(12.4, 13.6, 2.6, 3.8, 35, 38, RED, .3);
    q.cyl(25, 2, 27.6, 33.4, 2.7, mat('#cfe6ff', .15), 2.7, 16); q.cyl(25, 2, 33.4, 34.8, 2.9, RED, 2.9, 16); for (let i = 0; i < 6; i++) q.box(23.6 + (i % 2) * 1.6, 25 + (i % 2) * 1.6, -.9, .4, 28 + i * .8, 28.7 + i * .8, mat('#d8a25a', .8), .2);
    q.box(-27, 27, 26, 31, 44, 45.4, PL, .3); for (let i = 0; i < 7; i++) q.cyl(-23 + i * 6, 28.4, 45.4, 50, 1.9, i % 2 ? WHT : RED, 1.9, 12); });
  both(label(0, 760, 512, 120, '#2b1830', '#ffd766', 92, ['КАКАО']), 36, 8.4, kx, ky - 4.3, 72.4, 0, 1.55); sheet(label(512, 760, 512, 120, '#c23b52', '#fff6e6', 50, ['Пригощайся ☕']), 40, 9.4, kx, ky - .3, 14);
  lampAt(kx, ky - 4, 50, '#ffcf90', 1.6, 56); halo(kx, ky + 6, 48, '#ffc070', 46, .32);
  const stream = add(g => g.cyl(0, 0, 0, 3, .4, mat('#5a3018', .3), .4, 8)); stream.position.set(kx + 13, ky + 1.6, 30); stream.visible = false;

  /* ---------- the third board of the signpost ---------- */
  { const [x, y] = k.POST; add(g => { for (const s of [-1, 1]) { g.box(x - 27, x + 27, y + s * 2.6 - 1, y + s * 2.6 + 1, 18.4, 27.6, RED, .5); } g.box(x - 27, x + 27, y - 3.8, y + 3.8, 27.4, 28.8, SN, .5); }); const a = label(512, 392, 512, 100, '#d8303f', '#fff', 46, ['← вогнище, ковзанка →']), b = label(512, 500, 512, 100, '#d8303f', '#fff', 46, ['← ковзанка, вогнище →']); sheet(a, 53, 8.6, x, y - 3.75, 23, 0); sheet(b, 53, 8.6, x, y + 3.75, 23, PI); }

  /* ---------- the snowman, part by part ---------- */
  const [sx, sy] = SNOWY, CAR = mat('#f28a2a', .5, { emit: .08 }), TIN = mat('#4a7fb0', .35, { metal: .3 }), at = (m, x, y, z, rz = 0) => { m.position.set(x, y, z); m.rotation.z = rz; return m; };
  add(g => { g.se(sx, sy, 0, 14, 13, 1.6, SN, 1, 1, 18, 6); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + .3; g.se(sx + Math.cos(a) * 17, sy + Math.sin(a) * 16, 0, 5, 4, 1.4, SN, 1, 1, 8, 5); } });
  const man = { balls: [10, 8, 6].map(() => { const m = add(g => g.ball(0, 0, 0, 10, SN, 24)); m.visible = false; return m; }) };
  man.body = at(add(g => { for (const z of [19, 23, 27]) g.ball(0, -7.6 + (z === 23 ? 0 : .3), z, .9, INK, 8); g.tube([[-7, 0, 25], [-15, -2, 31], [-18, -3, 33]], .7, DK, { ring: 6 }); g.tube([[-14, -1.8, 30], [-15, -4, 34]], .45, DK, { ring: 5 }); g.tube([[7, 0, 25], [16, -2, 23], [19, -3, 24]], .7, DK, { ring: 6 }); g.torus(0, 0, 30.4, 5, 1.6, RED); g.limb([[2, -4.6, 30], [3, -7.4, 26], [3.2, -8.4, 22]], [1.4, 1.5, 1.4], fabric('#d8303f', 2.2)); }), sx, sy, 0, .12);
  man.eyes = at(add(g => { for (const s of [-1, 1]) g.ball(s * 2.2, -5.3, 37.2, .9, INK, 10); for (let i = -2; i <= 2; i++) g.ball(i * 1.1, -5.3 + Math.abs(i) * .1, 32.8 + Math.abs(i) * .45, .4, INK, 6); }), sx, sy, 0, .12);
  /* the carrot: its thick end at zero, the tip towards minus y */
  man.carrot = add(g => g.limb([[0, 0, 0], [.2, -3, .1], [.5, -6.4, -.1]], [1.2, .8, .15], CAR));
  /* the bucket upside down, its rim at zero */
  man.bucket = add(g => { g.lathe(0, 0, [[5.8, 0], [5.5, .9], [5.2, .9], [4.1, 8.6], [0, 8.6]], TIN, 20); g.torus(0, 0, .5, 5.6, .4, GREY); });
  return { px, flames, glow: glowL, puck, stream, man, world, pour: [kx + 13, ky + 1.6, 27.6], jar: [kx + 25, ky + 2, 34] };
}
