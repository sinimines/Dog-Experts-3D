/* The parkour on the roof: where every piece of the route stands. Own coordinates: the roof is z = 0, its middle is x = y = 0, the giant tree stands at (0, TY); in the world the whole roof is moved by (OX, OY),
   far to the right of 133, so that one light rule of the shader (mesh.js, lines()) works for all of it. z is the top of a piece, w its size along the way, a = where the way goes. */
export const OX = 2000, OY = 2000, X = 148, Y = 86, TY = 300, TOP = 640, treeR = z => Math.max(0, 178 * (TOP - z) / (TOP + 190));
/* take-off speeds: an ordinary jump (the same as in jump.js), the yellow bow, the jelly */
export const JUMP = 100, FALL = 250, LAUNCH = { bow: 175, jelly: 182 }, LIFT = { x: -118, y: -40 }, CR = 52;
export const NAMES = ['', 'Дах', 'Подарунки', 'Гірлянда', 'Кісточки', 'Тікети', 'Льодяники', 'Годинник', 'Желе й місяць'];
export const TIPS = ['', 'Пробіл: стрибок, Shift: біг', 'Жовтий бант підкидає високо 🎁', 'Стій лише на ввімкненій лампі 💡', 'Кістка крутиться: чекай, поки кінець підійде ближче 🦴', 'Тікет розсипається за секунду, не зупиняйся ✅', 'Найвужчі стовпчики. Не поспішай 🍭', 'Стань на сходинку, годинник довезе нагору 🕛', 'Желе закине аж на місяць 🌙'];
export const P = [];
const add = (zone, kind, x, y, z, w, a, o = {}) => { P.push({ i: P.length, zone, kind, x, y, z, w, a, ...o }); return P.at(-1); };
const R1 = [['start', -108, 6, .7, 40], ['wood', -60, -44, 13, 26], ['crate', 2, -46, 27, 24], ['chim', 54, -26, 42, 26], ['house', 98, 14, 50, 28], ['chim', 52, 46, 62, 26], ['check', 0, 66, 72, 40]];
R1.forEach(([k, x, y, z, w], i) => { const n = R1[Math.min(i + 1, R1.length - 1)], p = R1[Math.max(0, Math.min(i, R1.length - 2))]; add(1, k, x, y, z, w, i ? Math.atan2(n[2] - p[2], n[1] - p[1]) : 0); });
/* then round the tree: the next piece is as far along the spiral as the wished gap needs */
let an = -Math.PI / 2 - .12, z = 72, last = P.at(-1);
const next = (zone, kind, gap, dz, w, o = {}) => { z += dz; const R = treeR(z - 20) + (o.out || 52), need = gap + (last.w + w) / 2; let b = an; for (let i = 0; i < 4000; i++) { b += .001; if (Math.hypot(R * Math.cos(b) - last.x, TY + R * Math.sin(b) - last.y) >= need) break; } an = b; last = add(zone, kind, R * Math.cos(b), TY + R * Math.sin(b), z, w, b + Math.PI / 2, o); return last; };
for (const [g, d, k] of [[38, 13, 'gift'], [42, 14, 'gift'], [44, 12, 'bow'], [56, 46, 'gift'], [46, 14, 'gift']]) next(2, k, g, d, 24); next(2, 'check', 42, 10, 40);
for (let i = 0; i < 6; i++) next(3, 'bulb', 48, 13, 22, { c: i % 2 }); next(3, 'check', 46, 10, 40);
next(4, 'bone', 26, 8, 62); next(4, 'pad', 26, 9, 20); next(4, 'bone', 26, 8, 62); next(4, 'pad', 26, 9, 20); next(4, 'bone', 26, 8, 62); next(4, 'check', 24, 8, 40);
for (let i = 0; i < 6; i++) next(5, 'ticket', 46, 12, 26); next(5, 'check', 46, 10, 40, { daimon: 1 });
for (let i = 0; i < 6; i++) next(6, 'candy', 50, 14, 14); next(6, 'check', 46, 12, 40);
/* the clock: one gets on at the bottom and off at the top; the second piece only marks where the top is */
{ const c = next(7, 'cab', 24, 8, 22, { out: 60 }); z += CR * 2; last = add(7, 'cab', c.x, c.y, z, 22, c.a, { top: 1 }); next(7, 'check', 28, 6, 40, { out: 60 }); }
next(8, 'jelly', 36, 6, 26); next(8, 'jelly', 60, 50, 26); next(8, 'jelly', 60, 50, 26); { const j = last; add(8, 'moon', j.x + 8, j.y - 99, j.z + 50, 44, -Math.PI / 2); }
/* a spot near piece p: t along the way, n away from the tree, up */
export const near = (p, t, n, up = 0) => { const c = Math.cos(p.a), s = Math.sin(p.a); return [p.x + c * t + s * n, p.y + s * t - c * n, p.z + up]; };
const checks = P.filter(p => p.kind === 'check'), D = checks.find(p => p.daimon), bow = P.find(p => p.kind === 'bow'), cab = P.find(p => p.kind === 'cab');
/* aside from the way: a little pad behind the bones, the cloud of Даймон */
export const SIDE = [(() => { const [x, y, q] = near(checks[3], 0, 62, 8); return { kind: 'pad', x, y, z: q, w: 20, a: checks[3].a }; })(), (() => { const [x, y, q] = near(D, 14, 48, 7); return { kind: 'cloud', x, y, z: q, w: 40, a: D.a }; })()];
/* golden bones, hidden off the way: behind the dog house, above the bow, on the pad, behind Даймон, on the far side of the clock */
export const GOLD = [[134, -70, 12], [bow.x, bow.y, bow.z + 84], [SIDE[0].x, SIDE[0].y, SIDE[0].z + 14], near(SIDE[1], 13, 9, 14), near(cab, CR, 8, CR + 16)];
/* only in the game together: a narrow yellow bow beside the way, far to jump to, but it throws one over a few pieces */
export const FORKS = MULTI ? [[12, 62], [22, 76], [27, 44], [35, 44]].map(([i, t]) => { const p = P[i], [x, y, z] = near(p, t, -40, 14); return { kind: 'bow', fork: 1, zone: p.zone, x, y, z, w: 16, a: p.a }; }) : [];
