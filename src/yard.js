/* The way out of the house: the yard, the street and the dogs' playground. What one sees is in yard-set.js, here are the rules: how the player and the others walk there,
   the walk of the two owners with their dogs, the leash, the ball, the visitors who come and go along the street, the way home and the end of the game.
   It is a scene of its own (as the roof), built when the player goes out for the first time. Coordinates here: the front door is at (0, 0), the yard lies at y < 0; the world is moved by (YX, YY).
   Indoors the same doorstep is at y = -285: whoever is on it there is drawn here too (map / unmap), so nobody appears out of nowhere. */
import * as THREE from 'three';
import { yardScene, F, GATE } from './yard-set.js';
import { nightLight, nightEnv, lampsNear } from './roof-set.js';
import { make, mat, fabric, Limbs } from './mesh.js';
import { inHand, flight, fly, side } from './hand.js';
import { YARD } from './doors.js';
import { ARNI, DOG } from './names.js';
import { floorOf } from './nav.js';
import { loop } from './audio.js';
import { Agility } from './agility.js';
import { Street } from './street.js';
import { streetCan } from './can.js';
import { MP } from './multi/hook.js';                                                       // a dog walked by a player: only in razom.js
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, pick = a => a[Math.floor(Math.random() * a.length)], wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), $fade = on => document.getElementById('fade').classList.toggle('on', on);
export const YX = 5000, YY = 2000;
const DY = 285, EYE = 30, RAD = 5, BODY = 7.3, PAW = 7, DOOR = [YARD[0], YARD[1] + DY], TOW = 25, FAR = 560, LONG = 12.5 /* the way of a dog: it is longer than wide */;
/* where one can be: the street, the snow in front of the house, the gate, the playground */
const ZONES = [[-608, 608, -262, -196], [-300, 300, -288, -9], [160, 398, -206, -44] /* the rink */, [-GATE, GATE, -330, -262], [F.x0, F.x1, F.y0, F.y1]];
/* where the owners like to stand on the playground */
const SPOTS = [[-60, -400], [-245, -405], [70, -400], [-40, -520], [240, -520], [-100, -620], [90, -625], [-250, -520]];
const inField = (x, y, m = 0) => x > F.x0 + m && x < F.x1 - m && y > F.y0 + m && y < F.y1 - m;
const WHO = { gsd: { n: 'Ashlyn', name: 'Ashlyn', nom: ARNI, big: 1, c: '#3f8f4a' }, pup: { n: 'Teresa', name: 'Teresa', nom: DOG.nom, big: 0, c: '#5a8fd6' } }, KEY = { Ashlyn: 'gsd', Teresa: 'pup' };
const TALK = {
  Ashlyn: ['Свіжий сніг, а Арні вже весь у ньому 🐾', 'Кидай мʼячик, він приносить його просто в руки!', 'Морозно, зате як гарно світять ліхтарі ✨', 'Ще колечко, і додому, мити лапи 😄'],
  Teresa: [`${DOG.nick} тут знає кожен кущик 😄`, 'Обережно, вона любить тікати з мʼячиком!', 'Подивись, як вона радіє снігу! ❄️', 'Скоро навчимо їх проходити всю трасу 🏆'] };

/* ---------- the map of the yard: how far every spot is from the nearest thing ---------- */
const S = 5, X0 = -615, Y0 = -645, W = 246, H = 129;
const seg = (a, b, o) => { const ux = b[0] - a[0], uy = b[1] - a[1], u = cl(((o[0] - a[0]) * ux + (o[1] - a[1]) * uy) / (ux * ux + uy * uy || 1), 0, 1); return Math.hypot(o[0] - a[0] - ux * u, o[1] - a[1] - uy * u); };
class Map2 {
  constructor(solids) { this.S = solids; this.D = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) this.D[j * W + i] = this.dist(X0 + i * S, Y0 + j * S); }
  dist(x, y) { let z = -99; for (const [a, b, c, d] of ZONES) z = Math.max(z, Math.min(x - a, b - x, y - c, d - y)); if (z <= 0) return z; for (const s of this.S) { const d = s.r ? Math.hypot(x - s.x, y - s.y) - s.r : Math.hypot(Math.max(s.x0 - x, 0, x - s.x1), Math.max(s.y0 - y, 0, y - s.y1)); if (d < z) z = d; } return z; }
  line(a, b, r) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3); for (let k = 1; k <= n; k++) if (this.dist(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) < r) return false; return true; }
  /* the nearest spot on the grid with room for r */
  near(x, y, r) { let b = -1, bd = 1e9; const I = Math.round((x - X0) / S), J = Math.round((y - Y0) / S); for (let k = 0; k < 14; k++) { for (let j = Math.max(0, J - k); j <= Math.min(H - 1, J + k); j++) for (let i = Math.max(0, I - k); i <= Math.min(W - 1, I + k); i++) { if (Math.max(Math.abs(i - I), Math.abs(j - J)) !== k || this.D[j * W + i] < r) continue; const d = Math.hypot(X0 + i * S - x, Y0 + j * S - y); if (d < bd) { bd = d; b = j * W + i; } } if (b >= 0 && k * S > bd) break; } return b; }
  /* the way as a list of points */
  spot(i) { return [X0 + i % W * S, Y0 + (i / W | 0) * S]; }
  way(a, b, r, B0 = []) {
    /* B0 = those who stand in the way: [x, y, r] */ const D = this.D, free = B0.length ? i => { if (D[i] < r) return false; const x = X0 + i % W * S, y = Y0 + (i / W | 0) * S; return !B0.some(o => Math.hypot(o[0] - x, o[1] - y) < o[2]); } : i => D[i] >= r; if (!B0.length && this.dist(...b) >= r && this.line(a, b, r)) return [b]; const s = this.near(...a, r), e = this.near(...b, r); if (s < 0 || e < 0) return [b]; const g = new Float32Array(W * H).fill(1e9), from = new Int32Array(W * H).fill(-1), ex = e % W, ey = e / W | 0, B = [[s]], done = new Uint8Array(W * H); g[s] = 0; const h = i => Math.hypot(i % W - ex, (i / W | 0) - ey), h0 = h(s);
    /* buckets instead of a heap: the estimate only grows */
    for (let q = 0; q < B.length && !done[e]; q++) { const L = B[q]; if (!L) continue; for (let n = 0; n < L.length; n++) { const c = L[n]; if (done[c]) continue; done[c] = 1; if (c === e) break; const x = c % W, y = c / W | 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { if (!u && !v || x + u < 0 || x + u >= W || y + v < 0 || y + v >= H) continue; const m = (y + v) * W + x + u; if (done[m] || !free(m)) continue; const d = g[c] + (u && v ? 1.414 : 1) * (1 + Math.max(0, r + 5 - this.D[m]) * .1); if (d < g[m]) { g[m] = d; from[m] = c; const k = Math.max(q, Math.floor((d + h(m) - h0) * 2)); (B[k] || (B[k] = [])).push(m); } } } }
    if (e !== s && from[e] < 0) return [b]; const P = []; for (let c = e; c >= 0; c = from[c]) P.unshift([X0 + (c % W) * S, Y0 + (c / W | 0) * S]); P[0] = a; if (this.dist(...b) >= r) P.push(b); const O = []; let i = 0; while (i < P.length - 1) { let j = Math.min(P.length - 1, i + 50); while (j > i + 1 && !(this.line(P[i], P[j], r - .3) && B0.every(o => seg(P[i], P[j], o) >= o[2]))) j--; O.push(P[j]); i = j; } return O;
  }
}

export class Yard {
  constructor(C) { this.C = C; this.root = new THREE.Group(); this.root.name = 'двір'; C.scene.add(this.root); this.root.visible = false; this.probes = nightLight(); this.pairs = {}; this.walkers = []; this.v = 0; this.z = 0; this.VIS = []; this.want = -9; }
  on() { const { me } = this.C; return floorOf(me.x, me.y) === 3; }
  /* ---------- made for the first walk ---------- */
  build() {
    if (this.S) return; const { C } = this, { hit } = C, w = this.world = new THREE.Group(); w.position.set(YX, YY, 0); this.root.add(w); this.S = yardScene(w, C.sky, C.px); this.can = streetCan(w); this.S.solids.push(this.can.solid); this.env = nightEnv(C.R); this.map = new Map2(this.S.solids); this.wind = loop('bandpass', 420, .6);
    const box = (x0, x1, y0, y1, z0, z1) => [YX + x0, YX + x1, YY + y0, YY + y1, z0, z1], on = () => this.on();
    hit({ box: box(-18, 18, -5, 2, 0, 60), name: 'Додому', reach: 100, when: on, e: ['зайти в будиночок', () => this.home()] });
    for (const [x, y] of this.S.ends) hit({ box: box(x - 22, x + 22, y - 5, y + 5, 10, 60), name: 'Кінець вулиці', reach: 120, when: on, e: ['завершити гру', () => this.end()] });
    { const [x, y, z] = this.S.basket; hit({ box: box(x - 8, x + 8, y - 8, y + 8, 0, z + 5), name: 'Кошик із мʼячиками', reach: 90, when: on, e: () => this.ball.s === 'held' ? ['покласти назад', () => this.drop()] : this.ball.s === 'rest' ? ['взяти мʼячик', () => this.take()] : this.ball.s === 'lie' ? ['взяти новий мʼячик', () => this.take(true)] : null }); }
    /* the ball */
    const b = this.ball = { s: 'rest', p: V(0, 0, 0), v: V(0, 0, 0), t: 0 }; b.o = make(g => { g.ball(0, 0, 0, 1.75, mat('#d6ec3f', .9, { kind: 'noise', scale: 3, c2: '#b9d02c', bump: .4, emit: .12 }), 16); g.torus(0, 0, 0, 1.66, .13, mat('#f4f8e6', .8), 'x', 24); }); w.add(b.o); b.o.visible = false; this.it = { drop: () => this.drop() }; this.ag = new Agility(this); this.ag.build(); this.st = new Street(this); this.st.build();
    hit({ get who() { return b.o; }, box: () => [YX + b.p.x - 5, YX + b.p.x + 5, YY + b.p.y - 5, YY + b.p.y + 5, 0, 9], name: 'Мʼячик', reach: 100, when: () => on() && b.s === 'lie', e: ['підняти', () => this.take()] });
    C.hand.hits(() => b.s === 'held' && on(), 'Мʼячик', ['кинути', () => this.toss()], ['сховати', () => this.drop()]);
    for (const k in WHO) { const L = new Limbs([fabric(WHO[k].c, 2.4), fabric(WHO[k].c, 2.4)], 14, 8); L.mesh.frustumCulled = false; L.mesh.visible = false; w.add(L.mesh); WHO[k].L = L; }
    this.blobs = Array.from({ length: 10 }, () => { const o = C.blob(9); o.visible = false; return o; });
  }
  /* ---------- through the door ---------- */
  fade(then) { const { C } = this, { me } = C; if (me.hop) return; me.hop = 1; me.vx = me.vy = 0; C.sfx.creak(); $fade(true); C.after(.45, () => { me.hop = 0; if (C.playing()) { me.seat = me.ride = null; then(); C.sfx.thud(); } $fade(false); }); }
  out() { const { C } = this; if (C.me.hop || !(C.hand.it && C.hand.it.out) && !C.hand.free()) return; this.fade(() => { this.build(); this.z = this.v = 0; this.air = false; C.to({ x: YX, y: YY - 62, yaw: PI, pitch: -.04 }); this.t0 = C.T(); this.fresh = true; this.sent = 0; if (!this.told) { this.told = 1; C.after(1.2, () => this.on() && C.toast('Майданчик просто через вулицю 🐾')); } }); }
  home() { const { C } = this; this.fade(() => { this.gone(true, true); C.to({ x: 0, y: -240, yaw: 0, pitch: -.05 }); }); }
  end() { this.C.leave(() => this.gone(true)); }
  /* the player goes: everybody who was here is again just "out for a walk"; those with dogs come home soon */
  gone(soon, home) { const { C } = this; if (this.ag) this.ag.gone(); if (this.st) this.st.gone(home); for (const k in this.pairs) this.let(k, soon); for (const q of [...this.walkers]) this.stop(q, true); if (this.ball && this.ball.s !== 'rest') this.drop(); this.wind && this.wind.vol(0); }
  let(k, soon) { const q = this.pairs[k]; if (!q) return; delete this.pairs[k]; if (MULTI && q.mate) { if (q.m === 'agi') this.ag.level(q.g); if (this.st && this.st.nose && this.st.nose.q === q) this.st.noseBack(); WHO[k].L.mesh.visible = false; q.g.speed = 0; q.g.look = q.g.gaze = null; q.g.mouth = false; q.g.set('run'); q.g.root.visible = false; return; } const { w, d, p, g } = q; if (q.m === 'agi') this.ag.level(g); if (this.st && this.st.nose && this.st.nose.q === q) this.st.noseBack(); WHO[k].L.mesh.visible = false; for (const o of [p, g]) { o.speed = 0; o.look = o.gaze = null; o.root.visible = false; } p.reach = [null, null]; p.setPose('rest', ''); p.place(...YARD, 0, -PI / 2); g.set('run'); g.mouth = false; g.place(...YARD, 0, PI); if (soon) w.away = Math.max(w.away, w.for - (k === 'gsd' ? 4 : 9)); if (d.k) d.on = 0; }
  has(w) { for (const k in this.pairs) if (this.pairs[k].w === w) return true; return false; }
  /* ---------- bodies: nobody walks through anybody ---------- */
  at(p) { const r = p.root.position; return [r.x - YX, r.y - YY]; }
  discs(p) { const [x, y] = this.at(p); if (!p.S) return [[x, y, BODY]]; const c = Math.cos(p.yaw), s = Math.sin(p.yaw); return [[x + c * 18, y + s * 18, 3.4], [x + c * 12, y + s * 12, 5.6], [x + c * 2, y + s * 2, 6], [x - c * 8, y - s * 8, 6]]; }
  scan() { const L = this.L = []; const add = p => { for (const d of this.discs(p)) L.push([...d, p]); }; for (const k in this.pairs) { if (!(MULTI && this.pairs[k].mate?.self)) add(this.pairs[k].p); add(this.pairs[k].g); } for (const q of this.walkers) if (q.t <= 0) add(q.p); for (const p of this.porch()) { const r = p.root.position; L.push([r.x, r.y + DY, p.S ? 6 : BODY, p]); } this.st.scan(L); }
  gap(p, x, y, a) { let g = 99; const A = p.S ? [[x, y, p.tight > 1 ? 9 : 17 /* room to turn round */], [x + Math.cos(a) * 12, y + Math.sin(a) * 12, 5.6], [x + Math.cos(a) * 18, y + Math.sin(a) * 18, 3.4], [x - Math.cos(a) * 8, y - Math.sin(a) * 8, 6]] : [[x, y, BODY]]; const { me } = this.C, m = [me.x - YX, me.y - YY, 5.5, null]; for (const o of [...this.L, m]) { if (o[3] === p || Math.abs(o[0] - x) > 40 || Math.abs(o[1] - y) > 40) continue; for (const q of A) g = Math.min(g, Math.hypot(q[0] - o[0], q[1] - o[1]) - q[2] - o[2]); } return g; }
  /* one step towards a spot; true = there. sp = units a second */
  step(p, x, y, sp, dt, near = 2) {
    const [px, py] = this.at(p), dx = x - px, dy = y - py, d = Math.hypot(dx, dy), beast = !!p.S, R = beast ? PAW : BODY; if (d < near) { p.speed = 0; return true; }
    if (!beast) { const off = Math.abs(wrap(Math.atan2(dx, -dy) - p.yaw)); p.pace = Math.min(sp * (off > 1.5 ? .3 : off > .8 ? .65 : 1), (p.speed > 1 ? p.pace || 8 : 8) + 90 * dt); sp = p.pace; } else { p.pace = mix(p.speed > 1 ? p.pace || 20 : 20, sp, 1 - Math.exp(-dt * 4)); sp = p.pace; }
    const want = Math.atan2(dy, dx), h0 = this.map.dist(px, py), g0 = this.gap(p, px, py, p.yaw); let best = null, bc = 1e9;
    for (const o of [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.6, -1.6, 2.2, -2.2]) { const a = want + o, k = Math.min(d, sp * dt), nx = px + Math.cos(a) * k, ny = py + Math.sin(a) * k, h = this.map.dist(nx, ny); if (h < R - .6 && h <= h0) continue; const f = beast ? a : 0, g = this.gap(p, nx, ny, f); if (g < .4 && g <= g0) continue; const nose = beast ? this.map.dist(nx + Math.cos(a) * 19, ny + Math.sin(a) * 19) : 9;
      const t = Math.min(d, 16), g2 = this.gap(p, px + Math.cos(a) * t, py + Math.sin(a) * t, f), h2 = this.map.dist(px + Math.cos(a) * t, py + Math.sin(a) * t), c = Math.abs(o) + (g2 < 2 ? Math.min(2.4, (2 - g2) * .25) : 0) + (h2 < R - .6 ? 1.2 : 0) + (p.lean2 && o * p.lean2 < 0 ? .25 : 0) + (nose < 4 ? (4 - nose) * .3 : 0) + (beast ? Math.abs(wrap(a - p.yawTo)) * .4 : 0); if (c < bc) { bc = c; best = [nx, ny, a, o]; } }
    if (!best) { p.speed = 0; p.stuck = (p.stuck || 0) + dt; return false; } p.root.position.x = YX + best[0]; p.root.position.y = YY + best[1]; p.root.position.z = 0; p.speed = sp; p.lean2 = Math.abs(best[3]) > .2 ? Math.sign(best[3]) : 0; p.yawTo = beast ? best[2] : best[2] + PI / 2; const won = d - Math.hypot(x - best[0], y - best[1]); p.stuck = Math.max(0, (p.stuck || 0) + (won < sp * dt * .3 ? dt : -dt * 2)); return false;
  }
  /* the nose and the tail stay out of things too: the dog gives way by a small step, also when it turns on the spot */
  clear(g, dt) {
    if (!g.root.visible) return; const run = (g.shown || g.state) === 'run', D = (x, y) => this.map.dist(x, y), c = Math.cos(g.yaw), s = Math.sin(g.yaw), [x, y] = this.at(g); let ux = 0, uy = 0;
    for (const [a, r] of run ? [[20, 3.4], [13, 5.6], [-13, 3.6]] : [[12, 4], [-10, 4]]) { const u = x + c * a, v = y + s * a, d = D(u, v); if (d >= r) continue; const gx = D(u + 1.5, v) - D(u - 1.5, v), gy = D(u, v + 1.5) - D(u, v - 1.5), l = Math.hypot(gx, gy); if (l < .05) { ux -= c * Math.sign(a) * (r - d); uy -= s * Math.sign(a) * (r - d); } else { ux += gx / l * (r - d); uy += gy / l * (r - d); } }
    const l = Math.hypot(ux, uy); if (l < .02) { g.held = Math.max(0, (g.held || 0) - dt); return; } if (g.speed > 1) g.held = (g.held || 0) + dt; const k = Math.min(l, 70 * dt) / l, h0 = D(x, y), g0 = this.gap(g, x, y, g.yaw);
    for (const [i, j] of [[1, 1], [1, 0], [0, 1]]) { const nx = x + ux * k * i, ny = y + uy * k * j, h = D(nx, ny), q = this.gap(g, nx, ny, g.yaw); if ((h < PAW - .6 && h < h0) || (q < -.5 && q < g0)) continue; g.root.position.x = YX + nx; g.root.position.y = YY + ny; return; }
  }
  /* a longer way, round everything; true = there */
  go(p, x, y, sp, dt, near = 2.5) { const w = p.yw, r = p.S ? LONG : BODY, me = this.at(p); if (!w || Math.hypot(w.x - x, w.y - y) > 6 || p.stuck > 1.2) { const B = []; if (p.stuck > 1.2) { for (const o of [...this.L, [this.C.me.x - YX, this.C.me.y - YY, 5.5]]) if (o[3] !== p && !(o[3] && o[3].speed > 1)) { const R = Math.min(o[2] + (p.S ? 18 : BODY + 1), Math.hypot(o[0] - me[0], o[1] - me[1]) - 1, Math.hypot(o[0] - x, o[1] - y) - 1); if (R > 0) B.push([o[0], o[1], R]); } p.tight = (p.tight || 0) + 1; } else p.tight = 0; p.stuck = 0; p.yw = { x, y, L: this.map.way(me, [x, y], r + .4, B) }; } const L = p.yw.L; if (!L.length) { p.speed = 0; return true; } const last = L.length === 1; if (this.step(p, ...L[0], sp, dt, last ? near : 4)) { L.shift(); if (last) { p.yw = null; return true; } } return false; }
  /* ---------- the player ---------- */
  press() { if (this.st && this.st.up()) return; this.want = this.C.T(); }
  /* E held or let go, a key pressed: true = it was for the course or for something on the street */
  hold(on) { if (!this.S) return false; const a = this.ag.press(on), b = this.st.press(on); return a || b; }
  key(k) { return !!this.S && (this.ag.key(k) || this.st.key(k)); }
  walk(dt, wx, wy) {
    if (this.st.sits(dt, wx, wy)) return; const ice = this.st.ice() && !this.air; if (this.st.roll) { wx *= .62; wy *= .62; } else if (ice) { wx *= 1.2; wy *= 1.2; }
    { const X = this.C.me.x - YX, Y0 = this.C.me.y - YY; this.push = Math.abs(X) < 14 && Y0 > -16 && wy > 30 ? (this.push || 0) + dt : 0; if (this.push > .25) { this.push = 0; this.home(); return; } }                    // into the open house: no key needed
    const { me, sfx } = this.C, T = this.C.T(), k = 1 - Math.exp(-dt * (this.air ? 5 : ice ? 1.15 : 10)); me.vx = mix(me.vx, wx, k); me.vy = mix(me.vy, wy, k); let x = me.x - YX + me.vx * dt, y = me.y - YY + me.vy * dt; const ox = me.x - YX, oy = me.y - YY;
    for (const [a, b, r, who] of this.L || []) { if (who === 'ball') continue; const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) || .01, m = r + 4; if (d < m) { const o = Math.min(m - d, 80 * dt); x += dx / d * o; y += dy / d * o; } }
    for (let n = 0; n < 3; n++) { if (!ZONES.some(([a, b, c, d]) => x >= a + RAD && x <= b - RAD && y >= c + RAD && y <= d - RAD)) { let bd = 1e9, to = null; for (const [a, b, c, d] of ZONES) { const u = cl(x, a + RAD, b - RAD), v = cl(y, c + RAD, d - RAD), q = Math.hypot(u - x, v - y); if (q < bd) { bd = q; to = [u, v]; } } [x, y] = to; }
      for (const s of this.S.solids) { const px = s.r ? s.x : cl(x, s.x0, s.x1), py = s.r ? s.y : cl(y, s.y0, s.y1), dx = x - px, dy = y - py, d = Math.hypot(dx, dy), m = (s.r || 0) + RAD; if (d >= m) continue; if (d > .001) { x = px + dx / d * m; y = py + dy / d * m; } else if (s.r) x = px + m; else { const a = [x - s.x0, s.x1 - x, y - s.y0, s.y1 - y], i = a.indexOf(Math.min(...a)); if (i === 0) x = s.x0 - RAD; else if (i === 1) x = s.x1 + RAD; else if (i === 2) y = s.y0 - RAD; else y = s.y1 + RAD; } } }
    [x, y] = this.st.push(ox, oy, x, y, dt); if (ice) { const u = (x - ox) / Math.max(dt, .001), w = (y - oy) / Math.max(dt, .001); if (Math.hypot(u - me.vx, w - me.vy) > 12) { me.vx = cl(u, -125, 125) * .8; me.vy = cl(w, -125, 125) * .8; } }
    me.x = YX + x; me.y = YY + y; const v = Math.hypot(x - ox, y - oy) / Math.max(dt, .001), go = v > 8 && !this.air && !ice, b0 = Math.floor(me.bob / PI); if (go) { me.bob += dt * v * .135; if (Math.floor(me.bob / PI) !== b0) this.C.noise2(.07, .11, 'highpass', 1300 + Math.random() * 500, .8); }
    if (T - this.want < .14 && !this.air) { this.want = -9; this.air = true; this.v = 100; this.C.noise2(.11, .1, 'bandpass', 480, .8, 0, 900); } if (this.air) { this.v -= 250 * dt; this.z += this.v * dt; if (this.z <= 0) { this.z = 0; this.air = false; sfx.land(); } }
    me.z = mix(me.z, EYE + this.z + (go ? Math.abs(Math.sin(me.bob)) * .9 : 0), 1 - Math.exp(-dt * (this.air ? 40 : 14)));
  }
  /* ---------- the ball ---------- */
  /* fresh = a new one from the basket, the old one is gone (it may lie where nobody can walk) */
  take(fresh) { const { C, ball: b } = this; if (b.s === 'held' || b.s === 'mouth' || !C.hand.free()) return; const from = fresh || b.s === 'rest'; if (from) { const [x, y, z] = this.S.basket; b.p.set(x, y, z + 2); b.o.position.copy(b.p); b.o.visible = true; } b.s = 'held'; b.t = 0; C.hand.set(this.it); b.o.scale.setScalar(1); inHand(C, b.o, true); b.m = flight(b.o, V(9 * side(C.cam), -7.6, -19), new THREE.Euler(.5, .4, 0), .3); C.sfx.pop(); for (const k in this.pairs) if (this.pairs[k].m === 'free') { this.pairs[k].wait = 0; this.pairs[k].g.happy = C.T() + 3; } }
  drop() { const { C, ball: b } = this; if (b.s === 'held') inHand(C, b.o, false, this.world); C.hand.clear(this.it); b.s = 'rest'; b.m = null; b.o.visible = false; for (const k in this.pairs) { const q = this.pairs[k]; if (q.m === 'fetch' || q.m === 'bring') { q.m = 'free'; q.g.mouth = false; q.goal = null; } } }
  toss() {
    const { C, ball: b } = this, { me } = C; if (b.s !== 'held' || b.m) return; const d = V(0, 0, -1).transformDirection(C.cam.matrixWorld); inHand(C, b.o, false, this.world); C.hand.clear(this.it); b.s = 'fly'; b.t = 0; b.p.copy(b.o.position); if (this.map.dist(b.p.x, b.p.y) < 3) b.p.set(me.x - YX, me.y - YY, b.p.z); b.o.scale.setScalar(1); b.v.set(d.x * 175 + me.vx * .5, d.y * 175 + me.vy * .5, d.z * 175 + 42); C.sfx.swoosh();
    /* a dog on the player's leash is let go, all that are free run */
    for (const k in this.pairs) { const q = this.pairs[k]; if (q.m === 'me' && inField(...this.at(q.g))) { q.m = 'free'; C.toast(`${WHO[k].nom} без повідця, біжить по мʼячик 🎾`); } if (q.m === 'free' || q.m === 'sit' || q.m === 'bring') { q.m = 'fetch'; q.t = 0; q.g.set('run'); q.g.happy = C.T() + 6; if (Math.random() < .7) C.sfx.bark(WHO[k].big ? 1 : 1.25); } }
  }
  /* where a dog holds a thing */
  jaw(g, v) { const h = g.S[g.shown || g.state].h, R = g.S.run.d.head[3]; h.updateWorldMatrix(true, false); v.set(R * (.8 + g.o.muzzle * .75), 0, -R * .5); h.localToWorld(v); v.x -= YX; v.y -= YY; return v; }
  ballTick(dt) {
    const { C, ball: b } = this; b.t += dt; if (b.s === 'held') { if (b.m && fly(b.m, dt)) b.m = null; return; } if (b.s === 'mouth') { b.o.position.copy(this.jaw(b.by, b.p)); return; }
    if (b.s !== 'fly') return; const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n; for (let i = 0; i < n; i++) { b.v.z -= 160 * h; const x = b.p.x + b.v.x * h, y = b.p.y + b.v.y * h; if (b.p.z < 26 && this.map.dist(x, y) < 1.8) { if (this.map.dist(x, b.p.y) < 1.8) b.v.x *= -.45; if (this.map.dist(b.p.x, y) < 1.8) b.v.y *= -.45; else if (this.map.dist(x, b.p.y) >= 1.8) { b.v.x *= -.45; b.v.y *= -.45; } } else { b.p.x = cl(x, -604, 604); b.p.y = cl(y, F.y0 + 4, -12); } b.p.z += b.v.z * h; if (b.p.z < 1.7) { b.p.z = 1.7; if (b.v.z < -30) { C.noise2(.07, .1 * Math.min(1, -b.v.z / 100), 'lowpass', 500); b.v.z *= -.42; } else b.v.z = 0; const f = Math.exp(-h * (b.v.z ? 6 : 2.2)); b.v.x *= f; b.v.y *= f; } }
    b.o.position.copy(b.p); b.o.rotation.x -= b.v.y * dt * .5; b.o.rotation.y += b.v.x * dt * .5; if (b.p.z < 1.8 && Math.hypot(b.v.x, b.v.y) < 4) { b.s = 'lie'; b.t = 0; const m = this.map.near(b.p.x, b.p.y, 3); if (this.map.dist(b.p.x, b.p.y) < 1.7 && m >= 0) { b.p.x = X0 + m % W * S; b.p.y = Y0 + (m / W | 0) * S; } b.o.position.copy(b.p); }
  }
  /* ---------- Ashlyn with Arni, Olya with Beilis ---------- */
  /* taken over from walk.js for as long as the player is outside */
  adopt(k, w) {
    if (w.fast && Math.hypot(this.C.me.x - YX, this.C.me.y - YY + 20) < 42) { if (!w.asked) { w.asked = 1; this.C.toast(`${WHO[k].name}: Можна пройти? Ми вже одягнені 😊`); } return; }                    // the player stands in the door
    const { C } = this, d = w.d, p = w.p, g = d.p, q = this.pairs[k] = { k, w, d, p, g, m: 'heel', om: 'come', t: 0, wait: 0, spot: k === 'gsd' ? 0 : 4 }; let [x, y] = DOOR, a = PI; if (this.fresh && w.away > 4) { [x, y] = SPOTS[q.spot]; q.om = 'stand'; q.m = 'free'; q.stay = 12; a = 0; } else if (w.fast) { q.late = .9; [x, y] = [0, -13]; C.doors.openFront(1.6); C.say(d.n, k === 'gsd' ? 'Ходімо, поки сніг свіжий! 🐾' : 'Чекайте на нас! 🐶'); }
    w.fast = 0; p.place(YX + x, YY + y, 0, a === PI ? 0 : PI); g.set('run', true); g.place(YX + x + (q.m === 'free' ? 30 : 0), YY + y + (q.m === 'free' ? -14 : q.m === 'heel' && y > -20 ? 14 : 0), 0, -PI / 2); if (q.m === 'heel') q.late = .9; p.root.visible = true; g.root.visible = q.m === 'free'; p.yw = g.yw = null; p.gl = null; p.trail = g.trail = g.way = null; p.stuck = g.stuck = 0; p.reach = [null, null]; p.setPose('rest', ''); d.on = 0; g.gaze = null; g.mouth = false; }
  /* what E and F do on the owner or the dog; null = as at home */
  act(n, key) {
    if (!this.S || !this.on()) return null; const k = WHO[n] ? n : KEY[n], q = this.pairs[k], { C } = this, T = C.T(); if (!q) return null; const I = WHO[k], b = this.ball, bark = () => C.sfx.bark(I.big ? 1 : 1.25);
    if (MULTI && q.mate) { const t = MP.outside(q, key, this); if (t !== undefined) return t; } if (MULTI && q.m === 'led') { const t = MP.leads(q, n === I.n, key, this); if (t !== undefined) return t; } if (key === 'e' && b.s === 'held') return ['кинути мʼячик', () => this.toss()];
    if (q.m === 'nose' && this.st.nose && this.st.nose.ph !== 'go' && n !== I.n) return key === 'e' ? ['забрати морквину', () => this.st.noseBack(true)] : null; if (n !== I.n && key === 'f') { const t = this.st.treat(q); if (t) return t; }
    if (n === I.n) return key === 'e' ? q.m === 'me' ? ['віддати повідець', () => { q.m = q.om === 'stand' && inField(...this.at(q.g)) ? 'free' : 'heel'; C.sfx.glass(); C.say(n, pick(['Дякую, що погуляли! 💛', 'Добре погуляли? 🐾'])); }] : ['взяти повідець', () => { if (b.by === q.g) this.spit(q); for (const j in this.pairs) if (j !== k && this.pairs[j].m === 'me') this.pairs[j].m = this.pairs[j].om === 'stand' && inField(...this.at(this.pairs[j].g)) ? 'free' : 'heel'; q.m = 'me'; q.g.set('run'); q.t = 0; q.g.happy = T + 3; C.sfx.glass(); bark(); C.say(n, k === 'gsd' ? `Тримай! ${ARNI} іде рівно, він слухняний 🦮` : `Тримай міцно, ${DOG.nick} швидка! 😄`); }]
      : ['поговорити', () => { q.p.eng = T + 4; if (!q.hi) { q.hi = 1; q.p.wave(); } C.sfx.hello(); q.line = ((q.line ?? -1) + 1) % TALK[n].length; C.say(n, TALK[n][q.line]); }];
    if (key === 'e') return ['погладити', () => { q.g.happy = T + 3.5; q.g.hop = 1; bark(); for (let i = 0; i < 4; i++) C.after(i * .22, () => C.FX.add('❤️', q.g.headPos().add(V((Math.random() - .5) * 8, 0, 7)), { size: 3.6, v: V(0, 0, 9) })); C.say(k, pick(['Гав! 🐾', 'Гав-гав! ❄️'])); }];
    if (q.m === 'me' && inField(...this.at(q.g))) return ['відпустити побігати', () => { q.m = 'free'; q.t = 0; q.goal = null; q.wait = 0; C.sfx.glass(); bark(); }]; if (q.m === 'sit') return ['можна!', () => { q.m = q.back || 'free'; q.g.set('run'); bark(); }];
    return /me|free/.test(q.m) ? ['сидіти!', () => { q.back = q.m; q.m = 'sit'; q.t = 0; C.sfx.click(); C.say(k, I.big ? 'Сиджу! 🐕' : 'Сиджу… довго ще? 🐶'); }] : null;
  }
  spit(q) { const b = this.ball; q.g.mouth = false; if (b.s === 'mouth' && b.by === q.g) { b.by = null; b.s = 'fly'; b.v.set(Math.cos(q.g.yaw) * 14, Math.sin(q.g.yaw) * 14, 10); } }
  owner(q, dt) {
    if (MULTI && q.mate) return;
    const { C } = this, T = C.T(), { p, k } = q, me = [C.me.x - YX, C.me.y - YY], [x, y] = this.at(p), far = Math.hypot(me[0] - x, me[1] - y); p.hold(null); if (p.gl) return; if (q.to2) { p.eng = 0; if (this.go(p, ...q.to2, 50, dt)) p.yawTo = Math.atan2(me[0] - x, -(me[1] - y)); return; } if ((p.eng || 0) > T) { p.speed = 0; p.yawTo = Math.atan2(me[0] - x, -(me[1] - y)); return; }
    if (q.om === 'come') { const [u, v] = SPOTS[q.spot], [gx, gy] = this.at(q.g), lag = q.m === 'heel' && q.g.root.visible && Math.hypot(gx - x, gy - y) > TOW + 26; if (lag && (q.lag = (q.lag || 0) + dt) < 4) { p.speed = 0; return; } if (!lag) q.lag = 0; if (this.go(p, u, v, 38, dt)) { q.om = 'stand'; q.stay = 14 + Math.random() * 12; if (q.m === 'heel') { q.m = 'free'; q.wait = .8; C.sfx.glass(); C.say(q.d.n, k === 'gsd' ? 'Біжи, грайся! 🐕' : `${DOG.nick}, гуляй! 💙`); } } return; }
    /* the player walks away with the dog: come along */
    if (q.m === 'me' && far > 150 && !(inField(...me) && inField(x, y))) q.om = 'follow'; if (q.om === 'follow') { if (q.m !== 'me') { q.om = 'come'; return; } if (far < 62) { p.speed = 0; p.yawTo = Math.atan2(me[0] - x, -(me[1] - y)); if (inField(x, y)) { q.om = 'stand'; q.stay = 15; } } else { if (!q.to || Math.hypot(q.to[0] - me[0], q.to[1] - me[1]) > 40) q.to = me; this.go(p, ...q.to, far > 170 ? 60 : 40, dt, 50); } return; }
    q.stay -= dt; if (q.stay < 0) { const free = SPOTS.map((_, i) => i).filter(i => !Object.values(this.pairs).some(o => o.spot === i)); q.spot = pick(free); q.om = 'come'; return; } p.speed = 0; const [gx, gy] = this.at(q.g), [u, v] = far < 60 ? me : [gx, gy]; if (Math.hypot(u - x, v - y) > 9) p.yawTo = Math.atan2(u - x, -(v - y));
  }
  /* on a leash: the dog follows as if pulled by it, and sits down when one stands for a while */
  tow(q, to, sp, dt) { const { g } = q, [x, y] = this.at(g), dx = x - to[0], dy = y - to[1], d = Math.hypot(dx, dy) || .01; if (d > TOW + (g.speed > 1 ? 1 : 7)) { g.set('run'); q.rest = 0; if (d > 70) { this.go(g, ...to, 112, dt, TOW + 2); return; } g.yw = null; const t = [to[0] + dx / d * TOW, to[1] + dy / d * TOW]; if (this.map.line([x, y], t, PAW - .5)) this.step(g, ...t, cl(d > TOW + 14 ? sp * 1.35 : sp, 26, 118), dt, 1.5); else this.go(g, ...to, Math.max(44, sp), dt, TOW); return; } g.speed = 0; if (sp < 6 && (q.rest = (q.rest || 0) + dt) > 3.2 && !(g.happy > this.C.T()) && g.state === 'run') g.set('sit'); if (sp < 6 && q.rest > .4) g.yawTo = Math.atan2(-dy, -dx); }
  dog(q, dt) {
    const { C, ball: b } = this, { g, k, p } = q, T = C.T(), { me } = C, M = [me.x - YX, me.y - YY], [x, y] = this.at(g), big = WHO[k].big; q.t += dt; if (q.late > 0) { q.late -= dt; if (q.late > 0) return; g.root.visible = true; }
    if (q.m === 'heel') return this.tow(q, this.at(p), p.speed > 1 ? Math.max(34, p.speed * 1.08) : 0, dt); if (q.m === 'me') return this.tow(q, M, Math.hypot(me.vx, me.vy) > 6 ? Math.hypot(me.vx, me.vy) * 1.04 : 0, dt);
    if (q.m === 'sit') { g.speed = 0; if (g.state !== 'sit') g.set('sit'); g.yawTo = Math.atan2(M[1] - y, M[0] - x); if (q.t > 14) { q.m = q.back || 'free'; g.set('run'); } return; }
    if (q.m === 'fetch') { if (b.s === 'mouth' || b.s === 'rest' || b.s === 'held') { q.m = 'free'; q.goal = null; q.wait = .6; return; } if (b.s === 'lie' && !inField(b.p.x, b.p.y)) { if (!q.lost) { q.lost = 1; C.toast('Мʼячик за парканом 😅 Візьми новий у кошику'); } q.m = 'free'; q.wait = 1; return; } q.lost = 0; const D = Math.hypot(b.p.x - x, b.p.y - y); if (D < 19 && b.p.z < 9) { g.yawTo = Math.atan2(b.p.y - y, b.p.x - x); if (D > 15.5) { this.step(g, b.p.x, b.p.y, 40, dt, 15.5); return; } g.speed = 0; if (Math.abs(wrap(g.yawTo - g.yaw)) > .5) return; if ((q.bite = (q.bite || 0) + dt) < .22) { g.bowT = T + .15; return; } q.bite = 0; b.s = 'mouth'; b.by = g; b.v.set(0, 0, 0); g.mouth = true; q.m = 'bring'; q.t = 0; q.goal = null; q.tease = !big && Math.random() < .4 ? 1 : 0; C.sfx.pop(); return; }
      this.go(g, inField(b.p.x, b.p.y, 9) ? b.p.x : cl(b.p.x, F.x0 + 10, F.x1 - 10), inField(b.p.x, b.p.y, 9) ? b.p.y : cl(b.p.y, F.y0 + 10, F.y1 - 10), (big ? 122 : 116), dt, 14); if (q.t > 14) { q.m = 'free'; q.goal = null; } return; }
    if (q.m === 'bring') { g.mouth = true; const D = Math.hypot(M[0] - x, M[1] - y), to = inField(...M, 6) ? M : [cl(M[0], -14, 14), F.y1 - 24]; if (q.tease === 1 && D < 62) { q.tease = 2; q.goal = this.spotNear(x, y, 130); q.t = 0; C.say('Teresa', `${DOG.nick}! Віддай мʼячик! 😄`); C.sfx.bark(1.25); } if (q.tease === 2) { if (this.go(g, ...q.goal, 118, dt, 8) || q.t > 5) q.tease = 0; return; }
      if (D < 33 || this.go(g, ...to, big ? 96 : 100, dt, 31) || q.t > 16) { g.speed = 0; g.yawTo = Math.atan2(M[1] - y, M[0] - x); q.m = 'give'; q.t = 0; } return; }
    if (q.m === 'give') { g.speed = 0; g.yawTo = Math.atan2(M[1] - y, M[0] - x); if (q.t > .45 && b.by === g) { this.spit(q); C.sfx.bark(big ? 1 : 1.25); g.happy = T + 5; } if (q.t > 1 && g.state !== 'sit') g.set('sit'); if (q.t > 7 || Math.hypot(M[0] - x, M[1] - y) > 70) { q.m = 'free'; g.set('run'); q.goal = null; q.wait = .5; } return; }
    /* free: here and there over the snow, a stop to sniff, sometimes a chase with the other one */
    if (b.s === 'held' && Math.hypot(M[0] - x, M[1] - y) < 150 && inField(...M)) { const D = Math.hypot(M[0] - x, M[1] - y); if (D > 40) this.go(g, ...M, 70, dt, 34); else { g.speed = 0; g.yawTo = Math.atan2(M[1] - y, M[0] - x); if (T > (q.bowed || 0)) { q.bowed = T + 5 + Math.random() * 4; g.bowT = T + 1.2; } } g.happy = T + 1; q.goal = null; return; }
    if (q.wait > 0) { q.wait -= dt; g.speed = 0; if (q.wait <= 0 && g.state !== 'run') g.set('run'); return; } if (!q.goal) { const o = Object.values(this.pairs).find(e => e !== q && e.m === 'free'); q.tag = o && Math.random() < .3 ? o : null; q.goal = this.spotNear(...this.at(p), 170); q.sp = pick([36, 62, 62, 105]); q.t = 0; g.set('run'); }
    if (q.tag && q.tag.m === 'free' && this.pairs[q.tag.k] === q.tag && q.t < 5) { const [u, v] = this.at(q.tag.g); if (q.tag.wait > 0) { q.tag.wait = 0; q.tag.g.set('run'); q.tag.goal = this.spotNear(u, v, 190); q.tag.tag = null; q.tag.sp = 108; q.tag.t = 0; } if (Math.hypot(u - x, v - y) > 42) { this.go(g, u, v, 104, dt, 38); return; } g.speed = 0; g.bowT = T + .8; q.goal = null; q.wait = 1.4; C.sfx.bark(big ? 1 : 1.25); return; }
    if (this.go(g, ...q.goal, q.sp, dt, 4) || q.t > 12 || g.held > .7) { g.held = 0; q.goal = null; g.speed = 0; q.wait = 1.6 + Math.random() * 4; const u = Math.random(); if (u < .28) { g.set('sit'); q.wait += 2; } else if (u < .4) g.shakeT = T + 1.1; }
  }
  spotNear(x, y, R) { for (let i = 0; i < 40; i++) { const a = Math.random() * 2 * PI, r = R * (.35 + Math.random() * .65), u = x + Math.cos(a) * r, v = y + Math.sin(a) * r; if (inField(u, v, 25) && this.map.dist(u, v) > 23) return [u, v]; } return [0, -400]; }
  /* from the hand to the collar */
  leash(q) {
    const { C } = this, L = WHO[q.k].L, { g, p } = q, mine = q.m === 'me', [x, y] = this.at(g), h = V(0, 0, 0); const his = MULTI && q.m === 'led' && q.lead && MP.hand(q.lead); if (!(mine || his || q.m === 'heel' || q.m === 'sit' && q.back === 'me') || !g.root.visible || !p.root.visible) { L.mesh.visible = false; return; }
    if (mine || q.back === 'me' && q.m === 'sit') { const { me } = C, a = me.yaw; h.set(me.x - YX - Math.cos(a) * 7 - Math.sin(a) * 15, me.y - YY - Math.sin(a) * 7 + Math.cos(a) * 15, me.z - 10); } else if (his) h.set(his.x - YX, his.y - YY, his.z); else { p.root.updateMatrixWorld(true); p.hands[1].getWorldPosition(h); h.x -= YX; h.y -= YY; }
    if (Math.hypot(h.x - x, h.y - y) > 66) { L.mesh.visible = false; return; } g.root.updateMatrixWorld(true); const n = q.d.bandM ? (q.d['band_' + (g.shown || g.state)] || q.d.bandM).localToWorld(V(-q.d.R * 1.25, 0, .4)) : g.headPos(); n.x -= YX; n.y -= YY; const l = Math.hypot(h.x - n.x, h.y - n.y), sag = Math.max(.8, (TOW * 1.3 - l) * .35), pt = u => [mix(h.x, n.x, u), mix(h.y, n.y, u), Math.max(1, mix(h.z, n.z, u) - Math.sin(u * PI) * sag)], c = 1.3; L.set(0, [0, .25, .5, .75, 1].map(pt), [.36, .36, .36, .36, .36]); L.set(1, [0, 1, 2, 3, 4].map(i => { const a = i / 4 * 2 * PI; return [h.x + Math.sin(a) * c * .3, h.y + Math.cos(a) * c, h.z + Math.sin(a) * c]; }), [.34, .34, .34, .34, .34]); L.done(); L.mesh.visible = true;
  }
  /* ---------- visitors: along the street, from behind the last lamp to the door and back ---------- */
  /* a guest has just left the doorstep (guests.js) */
  bye(p) { if (!this.S || !this.on()) return; this.C.scene.add(p.root); p.root.visible = true; p.place(YX + DOOR[0], YY + DOOR[1], 0, p.yaw); p.yw = null; p.stuck = 0; this.walkers.push({ p, t: 0, out: true, to: [Math.random() < .5 ? -FAR - 40 : FAR + 40, -228] }); }
  stop(q, now) { this.walkers = this.walkers.filter(o => o !== q); const { p, a } = q, { C } = this; p.speed = 0; if (q.out) { if (C.P[p.name] !== p) C.scene.remove(p.root); return; } p.place(...YARD, 0, -PI / 2); p.root.visible = false; if (a) { a.arrive = C.T() + (now ? .5 : .05); a.street = 0; } }
  street(dt) {
    const { C } = this, T = C.T(), G = C.guests; for (const a of G.list) if (a.arrive && !a.street && a.p.root.position.y < 0) { a.street = 1; const q = { p: a.p, a, t: Math.max(0, a.arrive - T), to: DOOR, s: Math.random() < .5 ? -1 : 1 }; a.arrive = 1e9; a.p.yw = null; a.p.stuck = 0; const o = this.walkers.find(e => e.out && e.p === a.p && e.at); if (o) { q.t = 0; a.p.place(YX + o.at[0], YY + o.at[1], 0, o.yaw); a.p.root.visible = true; this.walkers = this.walkers.filter(e => e !== o); } else { const s = this.st.called(a.n); if (s) { q.t = 0; a.p.place(YX + s[0], YY + s[1], 0, s[2]); a.p.root.visible = true; } } this.walkers.push(q); }   /* called back on the way home: turns round where they are */
    for (const q of [...this.walkers]) { const { p, a } = q; if (a && G.A[a.n] !== a) { this.walkers = this.walkers.filter(o => o !== q); continue; } if (q.out && C.P[p.name] === p) { this.walkers = this.walkers.filter(o => o !== q); continue; }
      if (q.t > 0) { q.t -= dt; if (q.t > 0) continue; p.place(YX + q.s * (FAR + 40), YY - 228 + (Math.random() - .5) * 30, 0, q.s * -PI / 2); p.root.visible = true; } p.setPose('rest', ''); p.hold(null); if ((p.eng || 0) > T) { const [x, y] = this.at(p); p.speed = 0; p.yawTo = Math.atan2(C.me.x - YX - x, -(C.me.y - YY - y)); } else { q.age = (q.age || 0) + dt; if (this.go(p, ...q.to, q.out ? 46 : 62, dt, 6) || q.age > 60) { this.stop(q); continue; } } if (q.out) { p.look = null; p.update(dt, T); q.at = this.at(p); q.yaw = p.yaw; } }
  }
  /* those who stand on the doorstep on the other map */
  porch() { const L = [], { P } = this.C; for (const k in P) { const p = P[k], r = p.root.position; if (p.root.visible && p.root.parent && r.y < -DY - 1 && r.y > -340 && r.x > -30 && r.x < 70) L.push(p); } return L; }
  /* for the time of one picture they are moved here */
  mapped() { const { C } = this; this.moved = []; const put = o => { if (this.moved.includes(o)) return; this.moved.push(o); o.position.x += YX; o.position.y += YY + DY; }; for (const p of this.porch()) { put(p.root); for (const d of Object.values(C.walk.dogs)) if (d.L && d.L.mesh.visible && (d.p === p || C.P[d.n] === p)) put(d.L.mesh); } for (const o of [C.doors.snow, C.doors.cour.root]) if (o.visible) put(o); }
  unmap() { for (const o of this.moved || []) { o.position.x -= YX; o.position.y -= YY + DY; } this.moved = null; }
  /* ---------- every frame ---------- */
  tick(dt) {
    const { C, S } = this, on = !!S && C.playing() && this.on(); if (S && C.playing()) this.st.cupTick(dt); this.root.visible = on; if (on !== this.shown) { this.shown = on; if (!on && S) { this.gone(false, C.playing()); for (const o of this.blobs) o.visible = false; } } if (!on) return; const { me } = C, T = C.T(), x = me.x - YX, y = me.y - YY;
    /* who is out for a walk; if nobody is, they get ready */
    for (const k in WHO) { if (MULTI && MP.yard(k, this)) continue; const w = C.walk.W[WHO[k].n]; if (this.pairs[k] && this.pairs[k].w !== w) this.let(k); if (!this.pairs[k] && w && w.ph === 'gone' && w.d.ph === 'gone') this.adopt(k, w); } this.fresh = false;
    for (const [k, t] of [['gsd', 5], ['pup', 12]]) if (!this.pairs[k] && T - this.t0 > t && T > (this['try' + k] || 0)) { this['try' + k] = T + 6; C.walk.quick(k); }
    this.scan(); this.street(dt); for (const k in this.pairs) { const q = this.pairs[k]; this.owner(q, dt); if (MULTI && q.m === 'led') MP.led(q, dt); else if (q.m === 'agi') this.ag.dog(q, dt); else if (q.m === 'nose') { this.st.dog(q, dt); this.clear(q.g, dt); } else { this.dog(q, dt); this.clear(q.g, dt); } this.scan(); } this.ag.tick(dt); this.st.tick(dt); this.ballTick(dt);
    S.door.rotation.z = C.doors.front.node.rotation.z; S.sky.position.set(x, y, me.z); S.snow.eye.value.set(x, y, me.z); S.snow.t.value = T; this.wind.vol(.016);
    let i = 0; const blob = (u, v, r) => { const o = this.blobs[i++]; if (!o) return; o.visible = true; o.position.set(YX + u, YY + v, .75); o.scale.setScalar(r); }; blob(x, y, 7); for (const k in this.pairs) if (!(MULTI && this.pairs[k].mate?.self)) blob(...this.at(this.pairs[k].p), 9); for (const q of this.walkers) if (q.t <= 0) blob(...this.at(q.p), 9); for (; i < this.blobs.length; i++) this.blobs[i].visible = false;
  }
  /* after everybody has been posed */
  late() { if (!this.S || !this.on()) return; for (const k in this.pairs) this.leash(this.pairs[k]); if (this.ball.s === 'mouth') this.ballTick(0); this.st.late(); }
  shineOn() { lampsNear(this, this.S.lamps, this.C, YX, YY); }
}

