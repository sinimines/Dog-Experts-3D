/* What one can do on the street: skate and shoot the puck, roast a marshmallow at the camp fire, roll a snowman, pour a cup of cocoa and carry it anywhere.
   Looks are in street-set.js, walking and the dogs in yard.js. Coordinates of the yard: the front door is at (0, 0). */
import { MP } from './multi/hook.js';
import * as THREE from 'three';
import { Person } from './people.js';
import { make, mat, fabric } from './mesh.js';
import { inHand, flight, fly, side } from './hand.js';
import { POND, GOAL, FIRE, KIOSK, SNOWY, RIM, LOGS, seat, onIce } from './street-set.js';
import { DOG } from './names.js';
import { loop } from './audio.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, pick = a => a[Math.floor(Math.random() * a.length)], wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), sm = u => u * u * (3 - 2 * u);
const YX = 5000, YY = 2000, SIT = 29, FULL_BALL = [10, 8, 6], BALL_Z = [8.6, 23.4, 35.4], ROLL = 170 /* how far one rolls a ball until it is big enough */, GOLD = [.55, .8], SIPS = 4, REACH = 62, AHEAD = 20 /* from the player to the ball they push */, TOAST = 10 /* seconds over the fire until it is black */;
const LINES = {
  Ave: ['Лови ритм: раз, два, вжух! ⛸️', 'Хто забʼє більше шайб? 😄', 'Гальмувати я ще вчуся, стережись!', 'Ще три кола, і по какао ☕'],
  Lisa: ['Я так і планувала! ⛸️', 'Лід сьогодні слизький. Дивно, правда? 😅', 'Головне, впасти красиво ✨', 'Тримай рівновагу, у мене вже немає!'],
  Daimon: ['Головне, не поспішати 🔥', 'Тримай над жаром і дивись на колір.', 'Золотистий найсмачніший, чорний… теж досвід 😌', 'Чуєш, як тріщать дрова? Краса.'] };
const COL = ['#fffaf0', '#fff0d2', '#f0b45c', '#b8682a', '#2b1a16'].map(c => new THREE.Color(c));

const key = () => document.body.classList.contains('touch') ? '🐾' : 'E';

/* skates for the ice: a blade in place of the wheels (the boot stands on the floor by the same points as in people.js) */
let ICEBOOT = null; const iceBoot = () => ICEBOOT || (ICEBOOT = make(g => { const WH = mat('#f8f5ef', .35), ST = mat('#cfd6e6', .2, { metal: .8 }), LC = mat('#ff9fd8', .5); g.se(0, -.1, .05, 1.72, 2.8, 1.35, WH, .85); const c = g.sub(0, .75, .3, { rx: .15 }); c.cyl(0, 0, -.7, 2.1, 1.72, WH, 1.68, 20); c.torus(0, 0, 2.15, 1.5, .4, fabric('#ff9fd8', 2.4)); for (let i = 0; i < 4; i++) c.tube([[-.85, -1.5, .1 + i * .5], [0, -1.8, .2 + i * .5], [.85, -1.5, .1 + i * .5]], .15, LC); for (const y of [-1.5, 1.5]) g.box(-.3, .3, y - .5, y + .5, -2.2, -1, ST, .1); g.box(-.2, .2, -3, 2.7, -2.98, -2.1, ST, .15); }).geometry);
/* a marshmallow, lighter from above */
const puff = () => { const g = new THREE.CapsuleGeometry(1.1, .9, 6, 14).rotateZ(PI / 2), n = g.attributes.normal, c = new Float32Array(n.count * 3); for (let i = 0; i < n.count; i++) c.fill(.6 + .3 * (n.getY(i) * .5 + .5), i * 3, i * 3 + 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, color: COL[0] })); };

/* the paper cup and the cocoa in it */
export const cocoaCup = () => [make(g => { const W = mat('#fff8f0', .4), B = mat('#c23b52', .6); g.lathe(0, 0, [[0, 0], [1.6, 0], [2.1, 4.8], [1.9, 4.8], [1.45, .6], [0, .6]], W, 22); g.lathe(0, 0, [[1.76, 1.1], [2.04, 3.6], [1.86, 3.6], [1.58, 1.1]], B, 22); }),
  make(g => { g.cyl(0, 0, -.1, 0, 1, mat('#5a3018', .25), 1, 20); for (const [a, b] of [[-.3, .2], [.35, .25], [0, -.4]]) g.ball(a, b, .02, .2, mat('#fff4e6', .7), 8); })];

export class Street {
  constructor(yard) { this.y = yard; this.cast = []; this.C = yard.C; this.goals = 0; this.eaten = 0; this.roll = null; this.sit = null; this.pat = 0; }
  build() {
    const { y, C } = this, { hit } = C, S = this.S = y.S.fun, w = this.w = y.world, box = (a, b, c, d, e, f) => [YX + a, YX + b, YY + c, YY + d, e, f], on = () => y.on();
    this.fire = loop('lowpass', 520, .8); this.skate = loop('bandpass', 2600, .7);
    /* ---------- people ---------- */
    const man = (n, x, v, yaw) => { const p = new Person(n); p.place(YX + x, YY + v, 0, yaw); w.parent.add(p.root); const L = { p, n, i: 0, say: null, on: true }; L.say = (t, d) => { p.talkT = Math.min(2.4, .5 + t.length * .05); C.say('st' + n, t, () => { const v = p.headPos(); v.z += 11; return v; }, d); }; hit({ who: p, box: () => { const r = p.root.position; return [r.x - 7, r.x + 7, r.y - 7, r.y + 7, r.z, r.z + (p.legs === 'out' || p.legs === 'drop' ? 24 : 32)]; }, name: { Ave: 'Ave', Lisa: 'Lisa', Daimon: 'Daimon' }[n], reach: 90, when: () => on() && L.on && p.root.visible, e: ['поговорити', () => { C.sfx.hello(); if (p.legs === '') p.wave(); L.hush = C.T() + 4; this.tell(L, LINES[n][L.i++ % LINES[n].length]); }] }); return L; };
    const [px, py] = POND; this.ave = Object.assign(man('Ave', px + 61, py, 0), { a: 0, v: 0 }); this.lisa = Object.assign(man('Lisa', px, py - 14, 0), { a: 2, v: 0, t: 7, ph: 'go' }); for (const L of [this.ave, this.lisa]) { L.p.skates(true); L.p.bootGeo = iceBoot(); for (const f of L.p.feet) f.geometry = L.p.bootGeo; L.p.pair.visible = false; }
    this.daimon = Object.assign(man('Daimon', ...seat(1), 0), { ph: 'fire', t: 30 + Math.random() * 20 }); this.cast = [this.ave, this.lisa, this.daimon]; this.rod = this.stickOf(); w.add(this.rod.g); this.blobs = this.cast.map(() => { const o = C.blob(9); o.visible = false; return o; });
    /* ---------- the ice ---------- */
    this.puck = { p: V(px, py, 0), v: V(0, 0, 0), t: 0 };
    hit({ get who() { return S.puck; }, box: () => { const q = this.puck.p; return [YX + q.x - 5, YX + q.x + 5, YY + q.y - 5, YY + q.y + 5, 0, 8]; }, name: 'Шайба', reach: 62, when: () => on() && !this.puck.t && !this.roll, e: ['вдарити', () => this.shoot()] });
    /* ---------- the fire ---------- */
    for (const i of [0, 2]) { const [a, b] = seat(i); hit({ box: box(a - 17, a + 17, b - 17, b + 17, 0, 13), name: 'Колода біля вогнища', reach: 100, when: () => on() && !this.sit && !this.roll, e: ['сісти погрітися', () => this.down(i)] }); }
    this.my = this.stickOf(); this.my.g.visible = false; w.add(this.my.g); this.stickIt = { drop: () => this.put() };
    /* ---------- the kiosk ---------- */
    const [kx, ky] = KIOSK, cocoa = this.cup = { s: 'rest', sips: 0, t: 0 }; [cocoa.o, cocoa.f] = cocoaCup(); cocoa.o.add(cocoa.f); w.add(cocoa.o); cocoa.o.visible = false; this.cupIt = { out: true, drop: () => this.away() };
    hit({ box: box(kx - 34, kx + 34, ky - 6, ky + 34, 0, 62), name: 'Віконце з какао', reach: 95, when: () => on() && !this.roll, e: () => cocoa.s === 'rest' ? ['налити какао', () => this.pour()] : cocoa.s === 'held' ? ['долити какао', () => { this.away(); this.pour(); }] : null });
    C.hand.hits(() => cocoa.s === 'held' && !cocoa.m, 'Горнятко какао', () => cocoa.sips > 0 ? ['ковток', () => this.sip()] : ['викинути стаканчик', () => this.away()], ['сховати', () => this.away()]);
    /* ---------- the snowman ---------- */
    const [sx, sy] = SNOWY; hit({ box: () => box(sx - 11, sx + 11, sy - 11, sy + 11, 0, [9, 18, 32, 42, 42, 50][this.pat]), name: 'Сніговик', reach: 85, when: () => on() && !this.roll && !this.fly, e: () => this.pat < 3 ? [['скачати перший ком', 'скачати другий ком', 'скачати голову'][this.pat], () => this.start()] : this.pat === 3 ? ['вставити очі й морквину', () => this.dress()] : this.pat === 4 ? ['одягнути відро', () => this.dress()] : this.nose ? null : ['обійняти', () => { C.sfx.pop(); for (let i = 0; i < 5; i++) C.after(i * .15, () => C.FX.add('❄️', V(YX + sx + (Math.random() - .5) * 20, YY + sy - 6, 34 + Math.random() * 10), { size: 3.4, v: V(0, 0, 8) })); C.toast('Холодні обійми, зате щирі ⛄'); }], f: () => this.pat === 5 && !this.nose ? ['зліпити нового', () => { this.pat = 0; C.sfx.crunch(); this.look(); }] : null });
    this.rb = { x: 0, y: 0, r: 3 }; this.nextNose = 1e9; this.look();
  }
  tell(L, t, d = 3) { L.say(t, d); }
  stickOf() { const g = new THREE.Group(), rod = make(g => g.tube([[0, 0, 0], [0, 0, 1]], .28, mat('#8a5a38', .8), { seg: 1, ring: 6 })), m = puff(), f = make(g => g.limb([[0, 0, 0], [.3, 0, 2], [0, 0, 4.6]], [1, 1.1, .1], mat('#ff8a2e', .5, { emit: 2 }))); f.visible = false; g.add(rod, m, f); return { g, rod, m, f }; }
  /* from the hand to the tip */
  rodAt(q, a, b) { const d = b.clone().sub(a), l = d.length(); q.rod.position.copy(a); q.rod.quaternion.setFromUnitVectors(V(0, 0, 1), d.normalize()); q.rod.scale.set(1, 1, l); q.m.position.copy(b); q.m.quaternion.setFromUnitVectors(V(1, 0, 0), d); q.f.position.copy(b); }
  tint(q, u) { const k = cl(u) * 4, i = Math.min(3, Math.floor(k)); q.m.material.color.copy(COL[i]).lerp(COL[i + 1], k - i); }

  /* ---------- keys: true = the key was for something here ---------- */
  press(on) {
    if (!on) { this.hold = false; return false; } if (!this.y.on()) return false; if (this.roll) { this.place(); return true; } if (this.sit && this.my.g.visible) { if (!this.burnt) this.hold = true; return true; } return false;
  }
  key(k) { if (!this.y.on()) return false; if (this.roll) { if (k === 'f') { this.stopRoll(); this.C.sfx.crunch(); this.C.toast('Ком розсипався ❄️'); } return true; } if (this.sit && this.my.g.visible) { if (k === 'f') this.eat(); return true; } return false; }
  /* Space or a step */
  up() { if (!this.sit) return false; const [x, y] = seat(this.sit.i, 32), { me } = this.C; this.put(); this.sit = null; me.x = YX + x; me.y = YY + y; this.C.sfx.pat(); return true; }

  /* ---------- the player: called from Yard.walk ---------- */
  /* true = the player sits and does not walk */
  sits(dt, wx, wy) { const s = this.sit, { me, T } = this.C; if (!s) return false; me.vx = me.vy = 0; if (Math.hypot(wx, wy) > 25 && T() > s.t0 + .7) { this.up(); return true; } const [x, y] = seat(s.i), k = 1 - Math.exp(-dt * 6); me.x = mix(me.x, YX + x, k); me.y = mix(me.y, YY + y, k); me.z = mix(me.z, SIT, k); return true; }
  ice() { const { me } = this.C; return onIce(me.x - YX, me.y - YY, 3); }
  /* the ball in front of the player; gives back where the player may stand */
  push(ox, oy, x, y, dt) {
    if (!this.roll) return [x, y]; const b = this.rb, { me } = this.C, M = this.y.map, f = [-Math.sin(me.yaw), Math.cos(me.yaw)], free = (u, v) => M.dist(u, v) >= b.r + .5 && !this.y.L.some(o => o[3] !== 'ball' && Math.hypot(o[0] - u, o[1] - v) < o[2] + b.r), px = b.x, py = b.y; let dx = x + f[0] * (b.r + AHEAD) - b.x, dy = y + f[1] * (b.r + AHEAD) - b.y; const al = dx * f[0] + dy * f[1]; if (al < 0) { dx -= f[0] * al; dy -= f[1] * al; } const l = Math.hypot(dx, dy), k = l > .01 ? Math.min(1, (Math.hypot(me.vx, me.vy) + 34) * dt / l) : 0; const go = (u, v) => { if (free(b.x + u, b.y + v)) { b.x += u; b.y += v; } else if (free(b.x + u, b.y)) b.x += u; else if (free(b.x, b.y + v)) b.y += v; }; go(dx * k, dy * k);
    for (let n = 0; n < 2; n++) { const u = b.x - x, v = b.y - y, d = Math.hypot(u, v) || .01, m = b.r + AHEAD - 5; if (d >= m) break; if (!n) go(u / d * (m - d), v / d * (m - d)); else { const a = b.x - u / d * m, c = b.y - v / d * m; if (M.dist(a, c) >= 4.9) { x = a; y = c; } else { x = ox; y = oy; } } }
    const sx = b.x - px, sy = b.y - py, s = Math.hypot(sx, sy); if (s > .001) { const o = this.S.man.balls[this.pat]; o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(V(-sy / s, sx / s, 0), s / b.r)); const g = FULL_BALL[this.pat]; b.r = Math.min(g, b.r + g / ROLL * s); this.trail += s; if (this.trail > 13) { this.trail = 0; this.C.noise2(.12, .09, 'lowpass', 700 + Math.random() * 300, .8); } } return [x, y];
  }

  /* ---------- the ice ---------- */
  shoot() { const { me, sfx } = this.C, q = this.puck, d = V(0, 0, -1).transformDirection(this.C.cam.matrixWorld), l = Math.hypot(d.x, d.y) || 1; q.v.set(d.x / l * 210 + me.vx * .4, d.y / l * 210 + me.vy * .4, 0); sfx.knock(); this.C.noise2(.08, .2, 'highpass', 1800); }
  puckTick(dt) {
    const q = this.puck, { C, S } = this, { me } = C, [px, py, rx, ry] = POND, [gx, gy] = GOAL; if (q.t > 0) { q.t -= dt; if (q.t <= 0) { q.p.set(px, py, 0); q.v.set(0, 0, 0); } } const n = Math.max(1, Math.ceil(dt * 90)), h = dt / n, P = q.p;
    for (let i = 0; i < n && !q.t; i++) {
      const was = P.x; P.x += q.v.x * h; P.y += q.v.y * h; const f = Math.exp(-h * .55); q.v.x *= f; q.v.y *= f;
      const off = (x, y, r, vx, vy, e) => { const dx = P.x - x, dy = P.y - y, d = Math.hypot(dx, dy) || .01; if (d >= r) return; const a = dx / d, b = dy / d, v = (q.v.x - vx) * a + (q.v.y - vy) * b; P.x = x + a * r; P.y = y + b * r; if (v < 0) { q.v.x -= v * a * (1 + e); q.v.y -= v * b * (1 + e); if (v < -30) C.noise2(.05, .08, 'highpass', 1500); } };
      if (me.z < 37) off(me.x - YX, me.y - YY, 7.4, me.vx, me.vy, .6); for (const o of this.y.L) if (o[3] !== 'ball') off(o[0], o[1], o[2] + 2.4, 0, 0, .5);
      if (was <= gx - 1 && P.x > gx - 1 && Math.abs(P.y - gy) < 11.4) { q.t = 1.7; P.x = gx + 6; this.goal(); break; }
      for (const s of [-1, 1]) off(gx, gy + s * 13, 3.3, 0, 0, .7); if (P.x > gx - 1 && P.x < gx + 14 && Math.abs(P.y - gy) < 15.5) { if (was <= gx - 1) { P.x = gx - 1.1; q.v.x *= -.5; } else { const s = Math.sign(P.y - gy) || 1; P.y = gy + s * 15.5; q.v.y = Math.abs(q.v.y) * s * .6; } }
      const u = (P.x - px) / (rx - 4), v = (P.y - py) / (ry - 4), e = Math.hypot(u, v); if (e > 1) { P.x = px + u / e * (rx - 4); P.y = py + v / e * (ry - 4); let a = u / (rx - 4), b = v / (ry - 4); const l = Math.hypot(a, b); a /= l; b /= l; const c = q.v.x * a + q.v.y * b; if (c > 0) { q.v.x -= 1.6 * c * a; q.v.y -= 1.6 * c * b; if (c > 25) C.noise2(.07, .12, 'lowpass', 500); } }
    }
    S.puck.position.set(P.x, P.y, .3); S.puck.rotation.z += (Math.abs(q.v.x) + Math.abs(q.v.y)) * dt * .04;
  }
  goal() { const { C } = this; this.goals++; C.sfx.chime(); C.sfx.bells(); this.y.ag.say('Гол!', '#7be07b', 1.4); C.toast(this.goals === 1 ? 'Перша шайба у воротах! 🏒' : `Забито шайб: ${this.goals} 🏒`); for (let i = 0; i < 8; i++) C.FX.add(pick(['✨', '❄️']), V(YX + GOAL[0], YY + GOAL[1] + (Math.random() - .5) * 26, 12 + Math.random() * 8), { size: 4, v: V(-6 - Math.random() * 14, (Math.random() - .5) * 20, 16), g: 14 }); for (const L of [this.ave, this.lisa]) if (L.on) { L.cheer = C.T() + 1.8; } if (this.ave.on) this.tell(this.ave, pick(['Оце удар! 🎉', 'Гоооол! 🏒', 'Наша команда веде! 😄']), 2.4); }
  /* somebody stands ahead: slow down */
  ahead(L, x, y) { const { me } = this.C, near = (u, v, r) => Math.hypot(u - x, v - y) < r; return near(me.x - YX, me.y - YY, 15) || this.y.L.some(o => o[3] !== L.p && near(o[0], o[1], o[2] + 9)); }
  skaters(dt) {
    const { C } = this, T = C.T(), [px, py] = POND, { me } = C;
    for (const L of [this.ave, this.lisa]) {
      if (!L.on) continue; const { p } = L, A = L === this.ave, rx = A ? 58 : 24, ry = A ? 42 : 13, at = a => A ? [px - 4 + Math.cos(a) * rx, py + Math.sin(a) * ry] : [px - 4 + Math.cos(a) * rx, py + Math.sin(a) * ry], [x, y] = at(L.a), dx = -Math.sin(L.a) * rx, dy = Math.cos(L.a) * ry, per = Math.hypot(dx, dy), look = Math.hypot(me.x - YX - x, me.y - YY - y) < 90 ? C.cam.position : null; p.look = look;
      if (!A && (L.t -= dt) < 0) { if (L.ph === 'go') { L.ph = 'down'; L.t = 3.4; L.v = 0; C.noise2(.14, .22, 'lowpass', 300); C.sfx.thud(); if (look) this.tell(L, pick(LINES.Lisa.slice(0, 3)), 3); for (let i = 0; i < 4; i++) C.FX.add('❄️', V(YX + x, YY + y, 3), { size: 2.6, v: V((Math.random() - .5) * 24, (Math.random() - .5) * 24, 14), g: 26, life: .9 }); } else { L.ph = 'go'; L.t = 9 + Math.random() * 8; } }
      const down = !A && L.ph === 'down', next = at(L.a + 15 / per), stop = down || this.ahead(L, ...next) || L.hush > T; L.v = mix(L.v, stop ? 0 : A ? 48 : 26, 1 - Math.exp(-dt * (stop ? 6 : 1.4))); if (stop && L.v < 3) L.v = 0; if (!down) L.a += L.v / per * dt; const [u, v] = at(L.a), z = down ? 3 : 0; p.root.position.set(YX + u, YY + v, mix(p.root.position.z, z, 1 - Math.exp(-dt * 12)));
      if (stop && !down && this.ahead(L, ...next) && look && T > (L.ask || 0)) { L.ask = T + 9; this.tell(L, A ? 'Ой, дай проїхати! 😄' : 'Обережно, я без гальм! 😅', 2.2); }
      const h = Math.atan2(-Math.sin(L.a) * rx, -Math.cos(L.a) * ry); p.speed = L.v; p.yawTo = L.hush > T && look ? Math.atan2(me.x - YX - u, -(me.y - YY - v)) : h; const wob = !A && !down ? Math.sin(T * 5.2) * .07 : 0; p.bank = mix(p.bank, (A ? -.0028 * L.v : 0) + wob, 1 - Math.exp(-dt * 5)); p.setPose((L.cheer || 0) > T || down || (!A && L.t < 1.1) ? 'party' : 'rest', down ? 'out' : 'skate'); p.update(dt, T);
    }
  }

  /* ---------- Daimon: at the fire, for a cocoa, by the ice, back ---------- */
  daim(dt) {
    const L = this.daimon, { p } = L, { C, y } = this, T = C.T(), { me } = C; if (!L.on) { this.rod.g.visible = false; return; } const [x, v] = y.at(p), far = Math.hypot(me.x - YX - x, me.y - YY - v), face = (a, b) => { p.yawTo = Math.atan2(a - x, -(b - v)); }; p.look = far < 100 ? C.cam.position : null; L.t -= dt; p.reach = [null, null]; const [a, b] = seat(1), [c, d] = seat(1, 32), talk = L.hush > T; let rod = false;
    if (L.ph === 'fire') { p.speed = 0; p.hold(null); p.root.position.set(YX + a, YY + b, 12.4); p.setPose('rest', 'drop'); face(...FIRE); const dir = [(FIRE[0] - a) / 47, (FIRE[1] - b) / 47], h = V(a + dir[0] * 9.4 - dir[1] * -3, b + dir[1] * 9.4 + dir[0] * -3, 22.5), tip = V(a + dir[0] * 32, b + dir[1] * 32, 21 + Math.sin(T * 1.1) * .5); p.reach = [null, V(YX + h.x, YY + h.y, h.z)]; this.rodAt(this.rod, h, tip); this.tint(this.rod, .1 + (T * .03 % 1) * .42); rod = true; if (L.t < 0 && !talk && !(this.sit && far < 110)) { L.ph = 'rise'; L.u = 0; L.next = 'kiosk'; } }
    else if (L.ph === 'rise' || L.ph === 'lower') { L.u = Math.min(1, L.u + dt / .7); const k = sm(L.ph === 'rise' ? L.u : 1 - L.u); p.speed = 0; p.root.position.set(YX + mix(a, c, k), YY + mix(b, d, k), 12.4 * (1 - k)); p.setPose('rest', k > .45 ? '' : 'drop'); face(...FIRE); if (L.u >= 1) { L.ph = L.ph === 'rise' ? L.next : 'fire'; L.t = 45 + Math.random() * 30; p.yw = null; } }
    else if (talk) { p.speed = 0; face(me.x - YX, me.y - YY); }
    else if (L.ph === 'kiosk') { p.setPose('rest', ''); if (y.go(p, KIOSK[0] - 14, KIOSK[1] - 15, 36, dt)) { p.speed = 0; face(KIOSK[0] - 14, KIOSK[1]); p.setPose('give', ''); if ((L.w = (L.w || 0) + dt) > 1.8) { L.w = 0; p.hold('paper'); C.T() && far < 160 && C.sfx.pour(); L.ph = 'togo'; } } }
    else if (L.ph === 'togo') { p.setPose('cup', ''); if (y.go(p, ...RIM, 36, dt)) { L.ph = 'rim'; L.t = 40 + Math.random() * 20; } }
    else if (L.ph === 'rim') { p.speed = 0; face(POND[0], POND[1]); const sip = p.pose === 'drink' ? p.poseT < 2.2 : (L.sip = (L.sip || 6) - dt) < 0; if (sip && p.pose !== 'drink') L.sip = 9 + Math.random() * 6; p.setPose(sip ? 'drink' : 'cup', ''); if (L.t < 0) { L.ph = 'back'; p.hold(null); } }
    else if (L.ph === 'back') { p.setPose('rest', ''); if (y.go(p, c, d, 38, dt, 3)) { L.ph = 'lower'; L.u = 0; } }
    this.rod.g.visible = rod; p.update(dt, T);
  }

  /* ---------- the marshmallow ---------- */
  down(i) { const { C } = this, { me } = C, [x, y] = seat(i); this.sit = { i, t0: C.T() }; me.yaw = Math.atan2(-(FIRE[0] - x), FIRE[1] - y); me.pitch = -.16; C.sfx.pat(); if (!C.hand.it && C.hand.free()) this.fresh(); else if (this.cup.s === 'held') C.toast('Какао біля вогню, краще не буває ☕🔥'); if (!this.told) { this.told = 1; C.after(1.4, () => this.sit && C.toast('Встати: крок уперед або стрибок')); } }
  fresh() { const { C } = this, q = this.my; this.t = 0; this.burnt = false; this.h = 0; this.pop = 0; q.f.visible = false; q.g.visible = true; q.m.visible = true; this.tint(q, 0); C.hand.set(this.stickIt); q.g.traverse(o => o.layers.enable(6)); C.sfx.pop(); }
  put() { this.C.hand.clear(this.stickIt); this.my.g.visible = false; this.hold = false; this.show(null); }
  eat() {
    const { C } = this, u = this.t; if (this.pop > 0) return; const say = (t, w, c) => { C.toast(t); if (w) this.y.ag.say(w, c, 1.2); };
    if (this.burnt) { say('Струсила вуглинку. Ось новий зефір 😅'); C.sfx.crunch(); } else if (u < GOLD[0] * .5) { say('Ще зовсім білий. Потримай над жаром!'); C.sfx.pat(); return; } else { C.sfx.crunch(); this.eaten++; if (u < GOLD[0]) say('Теплий і мʼякий. Ще трохи, і буде золотистий'); else if (u <= GOLD[1]) { C.sfx.chime(); say(`Хрумка скоринка, а всередині тане! Зʼїдено: ${this.eaten}`, 'Золотистий!', '#ffd034'); if (this.daimon.on && this.daimon.ph === 'fire') C.after(.9, () => this.tell(this.daimon, pick(['Ідеально! 👌', 'Оце майстерність 🔥']), 2.4)); } else say('Трохи підгорів, але теж смачно 😋'); }
    this.pop = .7; this.my.m.visible = false; this.my.f.visible = false; this.hold = false;
  }
  toast(dt) {
    const q = this.my; if (!this.sit || !q.g.visible) return; if (document.body.classList.contains('panel')) this.hold = false; const { C } = this, { cam } = C, T = C.T(); if (this.pop > 0) { this.pop -= dt; if (this.pop <= 0) { this.fresh(); return; } }
    cam.updateMatrixWorld(true); const s = side(cam), W = this.w, d = [FIRE[0] - (C.me.x - YX), FIRE[1] - (C.me.y - YY)], l = Math.hypot(...d) || 1, loc = v => W.worldToLocal(cam.localToWorld(v)), tar = V(FIRE[0] - d[0] / l * 8, FIRE[1] - d[1] / l * 8, 23 + Math.sin(T * 1.7) * .4), eye = W.worldToLocal(cam.localToWorld(V(0, 0, 0))), f = V(0, 0, -1).transformDirection(cam.matrixWorld), see = (f.x * d[0] + f.y * d[1]) / l > .75; this.h = mix(this.h, this.hold && see && !this.pop ? 1 : 0, 1 - Math.exp(-dt * 7));
    const a = loc(V(8.5 * s, -8.6, -13)), b = loc(V(4.2 * s, -3.4, -27)).lerp(tar, sm(this.h)); this.rodAt(q, a, b);
    if (this.h > .8 && !this.burnt) { this.t += dt / TOAST; if (this.t >= 1) { this.burnt = true; this.hold = false; C.sfx.whoosh(); this.y.ag.say('Згорів!', '#ff8a8a', 1.3); q.f.visible = true; this.fl = 2.6; if (this.daimon.on && this.daimon.ph === 'fire') this.tell(this.daimon, 'Головне, не поспішати… і не засинати 🔥', 3); } }
    if (this.fl > 0) { this.fl -= dt; const k = Math.min(1, this.fl) * (.85 + .3 * Math.sin(T * 23)); q.f.scale.set(k, k, k * (1 + .2 * Math.sin(T * 17))); if (this.fl <= 0) q.f.visible = false; } this.tint(q, this.t);
    this.show(this.pop > 0 ? null : this.burnt ? { key: false, note: 'F: струсити й узяти новий' } : { bar: [...GOLD, this.t], note: !this.t ? `Тримай ${key()}: зефір над вогнем` : this.t < GOLD[0] ? `Тримай ${key()}, поки не стане золотистим` : 'F: зʼїсти!' });
  }
  show(o) { if (!o && !this.shown) return; this.shown = !!o; this.y.ag.show(o); document.body.classList.toggle('street', !!o); document.body.classList.toggle('roll', !!o && !!this.roll); }

  /* ---------- cocoa ---------- */
  pour() { const { C, cup: c } = this; if (!C.hand.free()) return; const [x, y, z] = this.S.pour; C.hand.set(this.cupIt); c.s = 'fill'; c.t = 0; c.lvl = 0; c.o.position.set(x, y, z); c.o.rotation.set(0, 0, 0); c.o.scale.setScalar(1); c.o.visible = true; this.S.stream.visible = true; C.sfx.pour(); }
  away() { const { C, cup: c } = this; if (c.s === 'held') inHand(C, c.o, false, this.w); C.hand.clear(this.cupIt); c.s = 'rest'; c.m = null; c.o.visible = false; this.S.stream.visible = false; }
  sip() { const { C, cup: c } = this; if (c.d > 0) return; c.d = 1.1; C.after(.45, () => { if (c.s !== 'held') return; c.sips--; C.noise2(.22, .07, 'bandpass', 900, 2, 0, 1500); if (!c.sips) C.after(.7, () => c.s === 'held' && C.toast('Смачно! І рукам тепло ☕')); }); }
  cupTick(dt) {
    const { C, cup: c } = this; if (c.s === 'rest') return; c.t += dt; if (c.s === 'fill') { c.lvl = cl(c.t / 1.5); this.S.stream.visible = c.t < 1.5 && this.y.on(); if (c.t > 1.7) { c.s = 'held'; c.sips = SIPS; c.d = 0; inHand(C, c.o, true); c.m = flight(c.o, this.rest(), new THREE.Euler(.35 - PI / 2, 0, 0), .5, .85, 1.5); C.sfx.glass(); if (!this.sipT) { this.sipT = 1; C.after(.8, () => C.toast('Бери з собою: до вогнища, на лавку чи додому')); } } }
    if (c.s === 'held') { if (c.m) { if (fly(c.m, dt)) c.m = null; } else { c.d = Math.max(0, c.d - dt); const k = c.d ? Math.sin(cl(1 - c.d / 1.1) * PI) : 0, r = this.rest(); c.o.position.set(mix(r.x, 0, k), mix(r.y, -4.2, k), mix(r.z, -7.4, k)); c.o.rotation.set(.35 - PI / 2 + k * .6, 0, 0); c.lvl = mix(c.lvl, c.sips / SIPS * .9, 1 - Math.exp(-dt * 5)); } if ((c.puff = (c.puff || 0) - dt) < 0 && c.lvl > .1 && !c.d) { c.puff = .32; C.FX.add('puff', c.o.localToWorld(V(0, 0, 5.4)), { size: 1.1, a: .1, v: V(0, 0, 2), life: 1.1, grow: 1.6 }); } }
    const z = 1.2 + 3.4 * c.lvl; c.f.position.z = z; c.f.scale.setScalar(mix(1.45, 1.92, (z - .6) / 4.2)); c.f.visible = c.lvl > .03;
  }
  rest() { return V(5.4 * side(this.C.cam), -6.6, -11.5); }
  /* what a dog wants from somebody with a cocoa */
  treat(q) { const { C } = this, g = q.g; if (this.cup.s !== 'held' || C.T() < (q.fed || 0)) return null; return ['дати смаколик', () => { q.fed = C.T() + 25; g.happy = C.T() + 5; g.hop = 1; C.sfx.crunch(); C.after(.5, () => C.sfx.bark(q.k === 'gsd' ? 1 : 1.25)); for (let i = 0; i < 4; i++) C.after(i * .2, () => C.FX.add(i % 2 ? '❤️' : '🦴', g.headPos().add(V((Math.random() - .5) * 8, 0, 7)), { size: 3.6, v: V(0, 0, 9) })); C.say(q.k, 'Хрум! Ще? 🐾'); }]; }
  beg() { const { C, y } = this, T = C.T(); if (this.cup.s !== 'held' || !y.on()) return; for (const k in y.pairs) { const q = y.pairs[k], [a, b] = y.at(q.g); if (!q.g.root.visible || q.m === 'agi' || T < Math.max(q.fed || 0, q.begT || 0) || Math.hypot(a - C.me.x + YX, b - C.me.y + YY) > 62) continue; q.begT = T + 14; C.say(k, pick(['Гав? А мені смаколик? 🥺', 'Нюх-нюх… смачно пахне! 🐶'])); C.sfx.bark(k === 'gsd' ? 1 : 1.25); } }

  /* ---------- the snowman ---------- */
  start() {
    const { C, y } = this, { me } = C; if (!C.hand.free()) return; const x = me.x - YX, v = me.y - YY; let best = null; for (const o of [0, .7, -.7, 1.4, -1.4, 2.1, -2.1, 2.8]) { const a = me.yaw + o, p = [x - Math.sin(a) * 23, v + Math.cos(a) * 23]; if (y.map.dist(...p) > 5) { best = p; break; } } if (!best) return; const b = this.rb; [b.x, b.y] = best; b.r = 3; this.trail = 0; this.roll = true; this.tilt = .8; C.hand.set(this.ballIt || (this.ballIt = { drop: () => this.stopRoll() })); C.sfx.crunch(); this.look(); if (!this.rolled) { this.rolled = 1; C.toast('Штовхай ком по снігу, і він виросте ❄️'); } }
  stopRoll() { this.C.hand.clear(this.ballIt); this.roll = null; this.show(null); this.look(); }
  ready() { return this.rb.r >= FULL_BALL[this.pat] - .05; }
  place() { const { C, rb: b } = this; if (Math.abs(C.me.x - YX) < 26 && C.me.y - YY > -52) { this.stopRoll(); this.y.home(); return; } if (!this.ready()) { C.toast('Ще замалий, покоти далі'); return; } if (Math.hypot(b.x - SNOWY[0], b.y - SNOWY[1]) > REACH) { C.toast('Підкоти ближче до місця сніговика'); return; } const o = this.S.man.balls[this.pat]; this.fly = { o, a: o.position.clone(), t: 0, n: this.pat }; C.hand.clear(this.ballIt); this.roll = null; this.show(null); C.sfx.swoosh(); }
  look() { const { balls, body, eyes, carrot, bucket } = this.S.man, [x, y] = SNOWY; balls.forEach((o, i) => { o.visible = i < this.pat || !!this.roll && i === this.pat; if (i < this.pat) { o.position.set(x, y, BALL_Z[i]); o.scale.setScalar(FULL_BALL[i] / 10); } }); body.visible = eyes.visible = this.pat > 3; if (!this.nose) { carrot.visible = true; if (this.pat > 3) { carrot.position.set(x + Math.sin(.12) * 5.4, y - Math.cos(.12) * 5.4, 35.2); carrot.rotation.set(0, 0, .12); } else { carrot.position.set(x + 19, y - 9, 2.4); carrot.rotation.set(0, 0, .8); } } if (this.pat > 4) { bucket.position.set(x, y, 39.6); bucket.rotation.set(.08, -.1, 0); } else { bucket.position.set(x + 18, y + 3, 1.2); bucket.rotation.set(0, 0, 0); } }
  dress() { const { C } = this, [x, y] = SNOWY; this.pat++; this.look(); C.sfx.pop(); if (this.pat === 5) { C.sfx.chime(); this.y.ag.say('Сніговик!', '#ffd034', 1.6); C.toast('Готово! Стеж за морквиною 🥕'); for (let i = 0; i < 9; i++) C.FX.add(pick(['✨', '❄️']), V(YX + x + (Math.random() - .5) * 26, YY + y - 8, 14 + Math.random() * 30), { size: 4, v: V(0, 0, 9) }); this.nextNose = C.T() + 25 + Math.random() * 25; } }
  man(dt) {
    const { C, rb: b } = this, m = this.S.man; if (this.fly) { const f = this.fly; f.t = Math.min(1, f.t + dt / .65); const k = sm(f.t); f.o.position.set(mix(f.a.x, SNOWY[0], k), mix(f.a.y, SNOWY[1], k), mix(f.a.z, BALL_Z[f.n], k) + Math.sin(k * PI) * 14); if (f.t >= 1) { this.fly = null; this.pat++; this.look(); this.sq = .3; this.sqO = f.o; C.sfx.land(); C.toast(this.pat === 3 ? 'Лишилися очі, морквина й відро 🥕' : `Ком ${this.pat} з 3 стоїть ⛄`); } }
    if (this.sq > 0) { this.sq -= dt; const k = Math.sin(cl(this.sq / .3) * PI) * .14, r = this.sqO.userData.r || this.sqO.scale.x; this.sqO.userData.r = r; this.sqO.scale.set(r * (1 + k), r * (1 + k), r * (1 - k)); if (this.sq <= 0) { this.sqO.scale.setScalar(r); this.sqO.userData.r = 0; } }
    if (!this.roll) return; if (this.tilt > 0) { this.tilt -= dt; C.me.pitch = mix(C.me.pitch, -.5, 1 - Math.exp(-dt * 5)); }                    // the ball is low: look down at it
    const o = m.balls[this.pat]; o.visible = true; o.position.set(b.x, b.y, b.r * .9); o.scale.setScalar(b.r / 10); const near = Math.hypot(b.x - SNOWY[0], b.y - SNOWY[1]) < REACH;
    this.show(this.ready() ? { key: near, note: near ? 'Поставити ком' : 'Готовий! Коти назад до сніговика', fill: near ? null : 1 } : { key: false, fill: (b.r - 3) / (FULL_BALL[this.pat] - 3), note: `Ком ${this.pat + 1} з 3: штовхай уперед` });
  }
  /* ---------- Beilis and the carrot ---------- */
  thief() { const { C, y } = this, T = C.T(), q = y.pairs.pup; if (this.nose && this.nose.q.m !== 'nose') { this.noseBack(true); return; } /* taken on the leash or to the course */ if (this.pat < 5 || this.nose || T < this.nextNose || !q || !q.g.root.visible || q.m !== 'free' || y.ag.run || y.ball.s === 'fly') return; q.m = 'nose'; q.t = 0; q.goal = null; q.g.set('run'); this.nose = { q, ph: 'go', t: 0 }; }
  dog(q, dt) {
    const n = this.nose, { C, y } = this, { g } = q, T = C.T(), M = [C.me.x - YX, C.me.y - YY], [x, v] = y.at(g); if (!n) { q.m = 'free'; return; } n.t += dt;
    if (n.ph === 'go') { if (y.go(g, SNOWY[0] + 4, SNOWY[1] - 31, 104, dt, 4) || n.t > 16) { g.speed = 0; g.yawTo = PI / 2; if (n.t > 16) { this.noseBack(); return; } if ((n.w = (n.w || 0) + dt) > .5) { n.ph = 'run'; n.t = 0; g.mouth = true; C.sfx.pop(); C.sfx.bark(1.25); C.toast(`${DOG.nom} вкрала морквину! Дожени її 🥕`); if (Math.hypot(M[0] - x, M[1] - v) < 260) C.say('Teresa', `${DOG.nick}, це ж ніс! 😄`); } } return; }
    if (n.ph === 'run') { if (Math.hypot(M[0] - x, M[1] - v) < 27 && n.t > 1.5) { g.speed = 0; g.yawTo = Math.atan2(M[1] - v, M[0] - x); n.sit = (n.sit || 0) + dt; if (n.sit > .3 && g.state !== 'sit') g.set('sit'); return; } n.sit = 0; if (g.state !== 'run') g.set('run'); if (n.rest > 0) { n.rest -= dt; g.speed = 0; g.yawTo = Math.atan2(M[1] - v, M[0] - x); } else if (!n.to || y.go(g, ...n.to, 80, dt, 5)) { n.rest = n.to ? .9 : 0; for (let i = 0; i < 30; i++) { const p = [-140 + Math.random() * 290, -250 + Math.random() * 180]; if (y.map.dist(...p) > 21 && Math.hypot(p[0] - x, p[1] - v) > 60) { n.to = p; break; } } } if (n.t > 45) { n.ph = 'back'; n.t = 0; } return; }
    if (y.go(g, SNOWY[0] + 4, SNOWY[1] - 31, 80, dt, 4) || n.t > 14) this.noseBack();
  }
  noseBack(by) { const n = this.nose, { C } = this; if (!n) return; const { q } = n; this.nose = null; q.g.mouth = false; if (q.m === 'nose') { q.m = 'free'; q.goal = null; q.wait = .8; if (q.g.state !== 'run') q.g.set('run'); } this.look(); this.nextNose = C.T() + 80 + Math.random() * 60; if (by) { C.sfx.pop(); q.g.happy = C.T() + 4; C.toast('Морквина знову на місці 🥕'); } }
  late() { const n = this.nose; if (n && n.ph !== 'go') { const c = this.S.man.carrot; this.y.jaw(n.q.g, c.position); const a = n.q.g.yaw; c.rotation.set(0, 0, a + PI); c.position.x += Math.sin(a) * 3; c.position.y -= Math.cos(a) * 3; } if (this.y.on()) this.toast(0); }

  /* ---------- everybody ---------- */
  scan(L) { for (const c of this.cast) if (c.on) { const r = c.p.root.position; L.push([r.x - YX, r.y - YY, 7.3, c.p]); } if (this.roll) L.push([this.rb.x, this.rb.y, this.rb.r, 'ball']); }
  /* somebody is called to the house: where they set off from, if they were here */
  called(n) { const L = this.cast && this.cast.find(c => c.n === n && c.on); if (!L) return null; L.on = false; L.p.root.visible = false; const [x, y] = this.y.at(L.p), a = onIce(x, y) ? RIM : x < -150 && Math.hypot(x - FIRE[0], y - FIRE[1]) < 60 ? seat(1, 32) : [x, y]; return [...a, L.p.yaw]; }
  who() { for (const L of this.cast) { const busy = MULTI ? MP.gone(L.n) || this.y.walkers.some(q => q.p.name === L.n && (q.t <= 0 || q.out)) : this.y.walkers.some(q => q.p.name === L.n && (q.t <= 0 || q.out)); if (busy === L.on) { L.on = !busy; if (L.on && L === this.daimon) { L.ph = 'fire'; L.t = 40; L.p.hold(null); } } L.p.root.visible = L.on; } }
  tick(dt) {
    const { C, S } = this, T = C.T(), { me } = C, x = me.x - YX, y = me.y - YY; this.who(); this.skaters(dt); this.daim(dt); this.puckTick(dt); this.toast(dt); this.man(dt); this.thief(); this.beg();
    S.flames.forEach((m, i) => { const k = 1 + .11 * Math.sin(T * (9 + i * 2.3) + i) + .07 * Math.sin(T * 17.3 + i * 2); m.scale.set(1 + .05 * Math.sin(T * 7 + i), 1 + .05 * Math.cos(T * 6.1 + i), k); m.rotation.z = Math.sin(T * .7 + i) * .25; }); S.glow.on = .9 + .08 * Math.sin(T * 11) + .06 * Math.sin(T * 6.7); { const d = Math.hypot(x - FIRE[0], y - FIRE[1]); this.fire.vol(.05 * cl(1 - d / 190) ** 2 * (.8 + .2 * Math.sin(T * 9))); if (d < 230 && (this.spark = (this.spark || 0) - dt) < 0) { this.spark = .22 + Math.random() * .3; C.FX.add('puff', V(YX + FIRE[0] + (Math.random() - .5) * 9, YY + FIRE[1] + (Math.random() - .5) * 9, 24), { size: .8, a: .9, color: '#ffb347', v: V((Math.random() - .5) * 5, (Math.random() - .5) * 5, 15 + Math.random() * 9), life: 1.3, sway: 1 }); if (Math.random() < .35) C.noise2(.03, .09 * cl(1 - d / 190), 'highpass', 1400 + Math.random() * 1500, 1.2); } }
    const ice = this.ice(), sp = Math.hypot(me.vx, me.vy); this.skate.vol(ice && !this.y.air ? cl((sp - 8) / 110) * .035 : 0); if (ice && !this.iced) { C.sfx.swoosh(); if (!this.iceT) { this.iceT = 1; C.toast('Ковзани вже на ногах ⛸️ Розганяйся й ковзай'); } } this.iced = ice;
    this.cast.forEach((L, i) => { const o = this.blobs[i], r = L.p.root.position; o.visible = L.on; o.position.set(r.x, r.y, .8); });
  }
  gone(home) { if (!this.S) return; if (this.sit) { this.put(); this.sit = null; } if (this.roll) this.stopRoll(); if (this.nose) this.noseBack(); if (this.cup.s === 'fill' || !home) this.away(); this.fire.vol(0); this.skate.vol(0); this.show(null); this.iced = false; for (const o of this.blobs) o.visible = false; }
}
