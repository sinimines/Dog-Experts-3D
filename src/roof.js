/* The third floor: a parkour from the roof up to the moon. The way is in course.js, what one sees in roof-set.js, here are the rules: how one moves, stands, falls and wins.
   jump.js cannot be used here (its map of heights ends at 41), so the roof has simple bodies of its own: a turned box or a round pillar with a top. The numbers of the jump are the same, so it feels the same.
   Coordinates here are those of course.js; the world is moved by (OX, OY). */
import * as THREE from 'three';
import { OX, OY, X, Y, TY, CR, P, SIDE, GOLD, NAMES, TIPS, JUMP, FALL, LAUNCH, LIFT, treeR, near } from './course.js';
import { scenery, nightLight, nightEnv, firework, zipAt, BUL } from './roof-set.js';
import { Person, shepherd } from './people.js';
import { loop } from './audio.js';
import { NL, GLOWS } from './mesh.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ease = u => u * u * (3 - 2 * u);
const EYE = 37, STEP = 3.2, LEDGE = 6, HEAD = 36, FOOT = 3, BODY = 4, LATE = .1, EARLY = .14, PRESS = .13;                 // as in jump.js
const GRACE = .18, TURN = 16, KEY = 'dx-roof', SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];                          // GRACE: a lamp still holds for a moment after it goes out; TURN: seconds the clock needs for a whole turn
/* the three levels, one route: wide = the pieces, lamp = seconds a lamp of the garland shines, bone = how fast the bones turn, ticket = seconds a ticket holds, lamps = which lanterns burn (none named = all seven),
   best = where the record is kept: 0 and 1 are the numbers the game has always used (ordinary and easy), so old records stay */
export const LEVELS = [
  { name: 'Легкий', wide: 1.3, lamp: 2.3, bone: .42, ticket: 2, best: 1 },
  { name: 'Звичайний', wide: 1, lamp: 1.5, bone: .62, ticket: 1, best: 0 },
  { name: 'Складний', wide: .85, lamp: 1.1, bone: .82, ticket: .7, best: 2, lamps: [12, 25, 39] }];
/* what was saved, with anything broken left out; before the three levels there was only easy: true / false */
const load = () => {
  let s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* broken or forbidden: start anew */ } s = s || {}; const best = {}; for (const k of [0, 1, 2]) { const t = s.best?.[k]; if (t > 0 && Number.isFinite(t)) best[k] = t; }
  const level = [0, 1, 2].includes(s.level) ? s.level : typeof s.easy === 'boolean' ? +!s.easy : matchMedia('(pointer:coarse)').matches ? 0 : 1; return { best, level, gold: Array.isArray(s.gold) ? s.gold.filter(i => GOLD[i]) : [] };
};
export const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
/* a body: middle, turn, half sizes (or a radius), top and bottom. thin = one can only stand on it, it has no sides */
const body = (x, y, z, low, a, hw, hd, o = {}) => ({ x, y, z, low, a, hw, hd, c: Math.cos(a), s: Math.sin(a), on: true, far: Math.hypot(hw, hd), ...o });
const DEEP = { start: .7, wood: 13, crate: 27, gift: 22, bow: 22, bulb: 19, bone: 8, pad: 9, ticket: 4, candy: 74, check: 12, jelly: 26, moon: 6, cloud: 12 };
export class Roof {
  constructor(C) {
    this.C = C; this.root = new THREE.Group(); this.root.name = 'дах'; C.scene.add(this.root); this.root.visible = false; this.calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const s = load(); this.best = s.best; this.found = new Set(s.gold); this.level = s.level; this.el = document.getElementById('run'); this.probes = nightLight(); this.idle();
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify({ best: this.best, gold: [...this.found], level: this.level, easy: this.level === 0 })); } catch (e) { /* a private window: only this visit counts */ } }
  on() { const { me } = this.C; return me.y > 400 && me.x > 1000; }
  get lv() { return LEVELS[this.level]; }
  get record() { return this.best[this.lv.best]; }
  /* does the lantern on piece i burn? */
  live(i) { return !this.lv.lamps || this.lv.lamps.includes(i); }
  idle() { this.z = this.v = 0; this.air = false; this.base = null; this.sink = null; this.want = this.edge = -9; this.dip = this.dv = 0; this.run = { ph: 'idle', t: 0, falls: 0, check: null, step: 0, zone: 1, tips: new Set() }; }
  /* ---------- made for the first ride ---------- */
  build() {
    if (this.S) return; const { C } = this, { hit } = C, w = this.world = new THREE.Group(); w.position.set(OX, OY, 0); this.root.add(w); const S = this.S = scenery(w, C.sky, C.px); this.env = nightEnv(C.R); this.t = 0;
    const B = this.B = [], solid = (...a) => { const b = body(...a); B.push(b); return b; };
    this.floor = solid(0, 0, 0, -8, 0, X + 12, Y + 12); this.lift = solid(LIFT.x, LIFT.y - 21, 72, 0, 0, 22, 21); solid(-40, 15, 5.4, 0, 0, 26, 19); for (const [x, y, hw, hd] of S.walls) solid(x, y, 13, 0, 0, hw, hd); solid(...S.pole, 40, 0, 0, 0, 0, { r: 2.4 }); solid(-108, 72.6, 48, 0, 0, 26, 1.6);
    for (const q of S.pieces) { const { p } = q, h = p.w / 2, k = p.kind, b = q.b = solid(p.x, p.y, p.z, p.z - (k === 'chim' || k === 'house' ? p.z : DEEP[k]), p.a, h, k === 'bone' ? 13 : k === 'moon' ? 19 : k === 'ticket' ? h : h, { q, kind: k, i: p.i ?? -1, r: k === 'candy' ? h : k === 'cloud' ? h : 0 }); q.w = h; q.d = b.hd; if (k === 'bone') b.spin = 1; if (k === 'check') solid(q.post[0], q.post[1], p.z + 48, p.z, 0, 0, 0, { r: 1.6 }); }
    /* a lantern that is out on this level: dark glass over the warm one */
    const dark = new THREE.MeshBasicMaterial({ color: '#241d38' }); dark.userData.free = 1; for (const q of S.pieces) if (q.post) { q.cover = new THREE.Mesh(new THREE.BoxGeometry(6.8, 6.8, 7.8), dark); q.cover.position.set(0, q.p.w / 2 - 4, 38.2); q.o.add(q.cover); }
    const moon = this.moon = S.pieces.find(q => q.p.kind === 'moon'); for (const s of [-1, 1]) { const [x, y] = near(moon.p, 0, s * 45); solid(x, y, moon.p.z + 62, moon.p.z - 34, moon.p.a, 19, 19); }
    const c = P.find(p => p.kind === 'cab'); this.cabs = S.steps.map((o, i) => { const b = solid(c.x, c.y, c.z, c.z - 4, c.a, 9, 11, { kind: 'cab', i: c.i, thin: true, o, n: i }); return b; }); this.width();
    /* people wait in their places, they do not jump */
    const D = P.find(p => p.daimon), [cx, cy, cz] = [SIDE[1].x, SIDE[1].y, SIDE[1].z], M = moon.p, yaw = (a, b) => Math.atan2(b[0] - a[0], -(b[1] - a[1])), man = (p, x, y, z, to, pose, legs) => { p.place(x, y, z, yaw([x, y], to)); p.setPose && p.setPose(pose, legs); w.add(p.root); return p; }; this.cast = [];
    const add = (p, box, name, lines, id, up = 44) => { const r = p.root.position, L = { p, say: C.note(id, OX + r.x, OY + r.y, r.z + up), lines, n: 0 }; this.cast.push(L); hit({ who: { root: p.root }, box: [OX + r.x - box, OX + r.x + box, OY + r.y - box, OY + r.y + box, r.z - 2, r.z + up - 8], name, when: () => this.on(), e: [p instanceof Person ? 'поговорити' : 'погладити', () => this.talk(L)] }); return L; };
    this.sonya = add(man(new Person('Ave'), -137, 22, 0, [-116, -14], 'rest', ''), 7, 'Соня', ['Хто впаде, той миє мийку! Готова? 😄', 'Подарунки вже висять, біжи!', 'Мій рекорд? Секрет 🤫', 'Дивись на тінь під ногами: туди й приземлишся.'], 'roofS'); solid(-137, 22, 34, 0, 0, 0, 0, { r: 6 });
    this.daimon = add(man(new Person('Daimon'), cx, cy, cz - .5, [D.x, D.y], 'rest', 'lotus'), 8, 'Даймон', ['Вдих… видих… і не дивись униз 🧘', 'Льодяники люблять спокійних.', 'Падати теж можна. Хмара мʼяка ☁️'], 'roofD', 36); this.daimon.p.eyes = 'closed'; solid(cx, cy, cz + 26, cz, 0, 0, 0, { r: 6 });
    const o = near(M, 14, -13), a = near(M, 12, 0); this.olya = add(man(new Person('Teresa'), o[0], o[1], M.z, [M.x, M.y + 40], 'rest', ''), 7, 'Оля', ['Ти це зробила! З Новим роком! 🎆', 'Звідси видно весь ліс!', 'Гірлянда поруч: зʼїжджай просто на старт 🎉'], 'roofO'); solid(o[0], o[1], M.z + 34, M.z, 0, 0, 0, { r: 5 });
    const arni = shepherd(); arni.set('sit'); this.arni = add(man(arni, a[0], a[1], M.z, [M.x, M.y + 40]), 7, 'Арні', ['Гав! 🐾', 'Гав-гав! 🌙'], 'roofA', 30); solid(a[0], a[1], M.z + 20, M.z, 0, 0, 0, { r: 5 });
    /* the shadow picture from above does not reach the roof: a soft spot under each of them, on the top they stand on (in the world group, so it shows and hides with the roof) */
    for (const [L, r] of [[this.sonya, 8], [this.daimon, 9], [this.olya, 8], [this.arni, 10]]) { const q = L.p.root.position, top = this.under(q.x, q.y, q.z + 1, 0), o = C.blob(r); o.position.set(q.x, q.y, (top ? top.z : q.z) + (top?.kind === 'cloud' ? 3.4 : .5)); o.material.opacity = .75; w.add(o); }
    /* what can be pressed */
    const box = (x, y, r, z0, z1) => [OX + x - r, OX + x + r, OY + y - r, OY + y + r, z0, z1];
    hit({ box: [OX - 134, OX - 82, OY + 70, OY + 74, 14, 46], name: 'Паркур', reach: 110, when: () => this.on() && !C.me.ride, e: () => { const n = (this.level + 1) % LEVELS.length; return [LEVELS[n].name.toLowerCase() + ' рівень', () => { C.sfx.chime(); this.setLevel(n); C.toast(['Легкий рівень: ширші сходинки, повільніші лампи', 'Звичайний рівень', 'Складний рівень: вужчі сходинки, швидші лампи, лише три ліхтарі'][n]); }]; } });
    for (const q of S.pieces) if (q.post) hit({ box: box(q.post[0], q.post[1], 6, q.p.z + 28, q.p.z + 50), name: 'Ліхтар', reach: 70, when: () => this.on() && this.live(q.b.i), e: ['повернутися на дах', () => this.home()] });
    hit({ box: box(M.x - 14, M.y - 14, 8, M.z + 8, M.z + 56), name: 'Гірлянда', reach: 90, when: () => this.on() && !this.C.me.ride, e: ['зʼїхати на дах', () => this.slide()] });
    this.shots = Array.from({ length: 7 }, () => { const f = firework(C.px); w.add(f.o); return f; }); this.blob = C.blob(7); this.wind = loop('bandpass', 520, .6); S.gold.forEach((g, i) => { g.o.visible = !this.found.has(i); g.l.on = g.o.visible ? 1 : 0; }); this.lanterns(); this.paint(); this.pose(0);
  }
  /* how wide the pieces are on this level; the candy sticks never get thinner than usual */
  width() { const k = this.lv.wide; for (const q of this.S.pieces) { const { b, p, o } = q, go = p.zone > 1 && !/moon|cloud|check/.test(p.kind) && !(p.kind === 'candy' && k < 1) ? k : 1; b.hw = q.w * go; b.hd = q.d * go; b.far = Math.hypot(b.hw, b.hd); if (b.r) b.r = q.w * go; q.k = go; o.scale.set(go, go, 1); } for (const b of this.cabs) { b.hw = 9 * k; b.hd = 11 * k; b.far = Math.hypot(b.hw, b.hd); b.o.scale.set(k, k, 1); } }
  /* all lanterns unlit, and the ones that are out on this level made dark */
  lanterns() { for (const q of this.S.pieces) if (q.post) { q.cover.visible = !this.live(q.b.i); this.lamp(q.b, false); } }
  /* another level starts the run anew: no record of two levels mixed */
  setLevel(n) {
    this.level = n; if (!this.S) return this.save(); this.width(); for (const q of this.S.pieces) if (q.p.kind === 'ticket') { const { p, b, o } = q; q.t = q.heard = 0; b.on = o.visible = true; o.position.set(p.x, p.y, p.z); if (q.own) { q.own.visible = false; q.own = null; } }
    this.save(); this.reset(); this.lanterns(); this.paint(); if (this.base?.kind === 'start') this.run.ph = 'ready';
  }
  paint() { const x = this.S.board.userData.c.getContext('2d'), { text } = this.S, b = this.record; x.fillStyle = '#2b1830'; x.fillRect(0, 0, 512, 288); text(x, 'Паркур до місяця', 50, 256, 52, '#ffd766', 800); text(x, this.lv.name + ' рівень', 38, 256, 116, '#fff'); text(x, b ? 'Рекорд ' + clock(b) : 'Рекорду ще немає', 38, 256, 172, '#fff'); text(x, `Золоті кісточки: ${this.found.size} з ${GOLD.length}`, 34, 256, 234, '#ffd766'); this.S.board.needsUpdate = true; }
  talk(L) { const { C } = this; if (L.p instanceof Person) { C.sfx.hello(); if (L !== this.daimon) L.p.wave(); } else { C.sfx.bark(); L.p.happy = C.T() + 4; L.p.hop = 1; } L.say(L.lines[L.n++ % L.lines.length], 3.4); }
  /* ---------- things that move ---------- */
  /* which lamps shine: the two colours take turns */
  lit(c, t = this.t) { const T = this.lv.lamp, u = t % (T * 2) / T; return (u < 1) === (c === 0) ? { on: true, left: (1 - u % 1) * T } : { on: u % 1 * T < GRACE, left: 0 }; }
  pose(dt) {
    this.t += dt; const { S, t } = this, spin = t / TURN * 2 * PI; S.dial.rotation.y = spin; for (const b of this.cabs) { const f = spin + b.n * PI / 3, u = Math.sin(f) * CR; b.x = S.wheel.position.x + Math.cos(S.CA) * u + Math.sin(S.CA) * 8; b.y = S.wheel.position.y + Math.sin(S.CA) * u - Math.cos(S.CA) * 8; b.z = S.CZ + Math.cos(f) * CR; b.low = b.z - 4; b.o.position.set(u, -8, Math.cos(f) * CR); }
    for (const q of S.pieces) { const { b, p } = q; if (b.spin) { b.a = p.a + t * this.lv.bone * (p.i % 4 ? 1 : -1); b.c = Math.cos(b.a); b.s = Math.sin(b.a); } else if (p.kind === 'bulb') b.on = this.lit(p.c).on; }
  }
  /* how far a spot is from a body, seen from above; 0 = over it */
  off(b, x, y) { const dx = x - b.x, dy = y - b.y; if (b.r) return Math.max(0, Math.hypot(dx, dy) - b.r); return Math.hypot(Math.max(Math.abs(dx * b.c + dy * b.s) - b.hw, 0), Math.max(Math.abs(dy * b.c - dx * b.s) - b.hd, 0)); }
  /* the highest top under the feet that is not above z */
  under(x, y, z, foot = FOOT) { let best = null; for (const b of this.B) if (b.on && b.z <= z && (!best || b.z > best.z) && Math.abs(b.x - x) < b.far + 9 + (b.r || 0) && this.off(b, x, y) <= foot) best = b; return best; }
  /* out of the sides of everything, and out of the tree */
  push(x, y, from) {
    const lo = this.z + (this.air ? LEDGE : STEP), hi = this.z + HEAD; for (let n = 0; n < 2; n++) { for (const b of this.B) { if (!b.on || b.thin || b === from || b.z <= lo || b.low >= hi) continue; const dx = x - b.x, dy = y - b.y; if (Math.abs(dx) > b.far + 9 + (b.r || 0) || Math.abs(dy) > b.far + 9 + (b.r || 0)) continue;
        if (b.r) { const d = Math.hypot(dx, dy) || .01, m = b.r + BODY; if (d < m) { x = b.x + dx / d * m; y = b.y + dy / d * m; } continue; }
        let u = dx * b.c + dy * b.s, v = dy * b.c - dx * b.s; const pu = cl(u, -b.hw, b.hw), pv = cl(v, -b.hd, b.hd), d = Math.hypot(u - pu, v - pv); if (d >= BODY) continue; if (d > .001) { u = pu + (u - pu) / d * BODY; v = pv + (v - pv) / d * BODY; } else if (b.hw - Math.abs(u) < b.hd - Math.abs(v)) u = Math.sign(u || 1) * (b.hw + BODY); else v = Math.sign(v || 1) * (b.hd + BODY);
        x = b.x + u * b.c - v * b.s; y = b.y + u * b.s + v * b.c; }
      const r = treeR(this.z) * 1.02, dx = x, dy = y - TY, d = Math.hypot(dx, dy) || .01; if (d < r) { x = dx / d * r; y = TY + dy / d * r; } } return [x, y]; }
  /* ---------- the player ---------- */
  press() { this.want = this.C.T(); }
  walk(dt, vx, vy) { const n = Math.max(1, Math.ceil(dt * 90)); this.now = this.C.T() - dt; for (let i = 0; i < n && !this.C.me.ride; i++) this.move(dt / n, vx, vy); if (this.C.me.ride) return; const { me } = this.C, d = Math.hypot(me.vx, me.vy), b0 = Math.floor(me.bob / PI), go = !this.air && !this.sink && d > 8; if (go) { me.bob += dt * d * .135; if (Math.floor(me.bob / PI) !== b0) this.C.noise2(.06, .1, 'highpass', 1500 + Math.random() * 500, .8); }
    if (this.calm) this.dip = this.dv = 0; me.z = mix(me.z, EYE + this.z + this.dip + (go ? Math.abs(Math.sin(me.bob)) * .9 : 0), 1 - Math.exp(-dt * (this.air || this.base && this.base.kind === 'cab' ? 60 : 16))); this.rules(dt); }
  move(dt, wx, wy) {
    const { me, floors } = this.C, inn = floors.lift.inside(); this.now += dt; let x = me.x - OX, y = me.y - OY, from = this.base; const was = from && [from.x, from.y, from.a]; this.pose(dt);
    if (from && !this.air) { if (!from.on) this.drop(); else { const c = Math.cos(from.a - was[2]), s = Math.sin(from.a - was[2]), dx = x - was[0], dy = y - was[1]; x = from.x + dx * c - dy * s; y = from.y + dx * s + dy * c; this.z = from.z; } }
    const k = 1 - Math.exp(-dt * (this.air ? 5 : 10)); me.vx = mix(me.vx, wx, k); me.vy = mix(me.vy, wy, k); const ax = x + me.vx * dt, ay = y + me.vy * dt, door = this.z < 1 && floors.lift.clamp(OX + ax, OY + ay, 5);
    if (door) { x = door[0] - OX; y = door[1] - OY; } else { const l = Math.abs(x - LIFT.x), gap = floors.lift.f === 2 && floors.lift.k > .6 && l < 9.6 && y - LIFT.y < 5 && y - LIFT.y > -5; [x, y] = gap ? [cl(ax, LIFT.x - 9, LIFT.x + 9), ay] : this.push(ax, ay, this.air ? null : this.base); }
    if (this.sink) { const q = this.sink; q.t += dt; const u = Math.min(1, q.t / PRESS), s = Math.sin(u * PI); this.dip = -4 * s; q.o.scale.z = 1 - .3 * s; if (u === 1) { q.o.scale.z = 1; this.sink = null; this.air = true; this.base = null; this.v = q.v; this.dip = this.dv = 0; this.edge = -9; } }
    else {
      if (!this.air) { const b = this.under(x, y, this.z + STEP); if (!b || b.z < this.z - STEP) this.drop(); else { if (b !== this.base) this.stepOn(b); this.base = b; this.z = b.z; } }
      if (this.now - this.want < EARLY && !inn && (!this.air || this.now - this.edge < LATE)) { this.want = this.edge = -9; this.air = true; this.base = null; this.v = JUMP; this.C.noise2(.11, .1, 'bandpass', 480, .8, 0, 900); }
      if (this.air) { const z0 = this.z; this.v -= FALL * dt; let z = z0 + this.v * dt; if (this.v > 0) { for (const b of this.B) if (b.on && !b.thin && b.low >= z0 + HEAD - 1 && b.low < z + HEAD && this.off(b, x, y) < 2) { z = z0; this.v = 0; break; } } else { const b = this.under(x, y, z0 + LEDGE); if (b && z <= b.z) { me.x = OX + x; me.y = OY + y; this.land(b); return; } } this.z = z; }
      this.dv += (-this.dip * 260 - this.dv * 21) * dt; this.dip += this.dv * dt; }
    me.x = OX + x; me.y = OY + y;
  }
  drop() { this.air = true; this.v = 0; this.edge = this.now; this.base = null; }
  land(b) {
    const { C } = this, k = cl(-this.v / JUMP, 0, 1.4); this.air = false; this.base = b; this.z = b.z; this.v = 0; this.dv -= 40 * k; if (k > .3) { C.noise2(.12, .16 * k, 'bandpass', 1300, .7, 0, 500); C.noise2(.08, .22 * k, 'lowpass', 260); } this.stepOn(b);
    const v = LAUNCH[b.kind]; if (v) { this.sink = { t: 0, v, o: b.q.o }; C.tone(140, .32, 'sine', .16, .03, 420); C.tone(280, .3, 'triangle', .05, .06, 840); C.FX.burst(V(C.me.x, C.me.y, this.z + 3), b.kind === 'bow' ? ['✨', '🎁'] : ['✨', '💫'], 7); }
  }
  /* the feet are on something new */
  stepOn(b) {
    const { C, run } = this; if (!b.q && b.kind !== 'cab') return; if (b.kind === 'ticket' && !b.q.t) b.q.t = this.lv.ticket;
    if (b.kind === 'start') { if (run.ph !== 'ready') { this.reset(); this.run.ph = 'ready'; C.toast('Зійди з килимка, і час піде ⏱️'); } return; } if (b.i <= run.step || run.ph === 'done') return;
    /* every new piece rings one step higher */
    const n = b.i, f = 392 * 2 ** (SCALE[n % SCALE.length] / 12); run.step = n; C.tone(f, .28, 'triangle', .07); C.tone(f * 2, .22, 'sine', .03, .03); const z = P[b.i].zone; if (z > run.zone || !run.tips.has(z)) { run.zone = z; if (!run.tips.has(z)) { run.tips.add(z); if (z > 1) C.toast(TIPS[z]); } }
    if (b.kind === 'check') { if (this.live(b.i)) { run.check = b; this.lamp(b, true); C.sfx.chime(); C.FX.burst(V(OX + b.q.post[0], OY + b.q.post[1], b.z + 40), ['✨', '⭐'], 8); } if (b.q.p.daimon) C.after(.8, () => this.on() && this.talk(this.daimon)); }
    if (b.kind === 'moon') this.win();
  }
  lamp(b, on) { b.q.lamp.on = b.q.l.on = !this.live(b.i) ? 0 : on ? 1 : .25; this.S.shine(); }
  reset() { const { run } = this; for (const q of this.S.pieces) if (q.post) this.lamp(q.b, false); this.run = { ph: 'idle', t: 0, falls: 0, check: null, step: 0, zone: 1, tips: run.tips }; }
  /* ---------- the rules of the run ---------- */
  rules(dt) {
    const { C, run } = this, { me } = C, x = me.x - OX, y = me.y - OY;
    if (run.ph === 'ready' && this.base?.kind !== 'start') { run.ph = 'go'; run.t = 0; C.tone(880, .3, 'square', .05); C.toast('Час пішов! ' + (document.body.classList.contains('touch') ? 'Стрибок: кнопка ⤴' : TIPS[1])); }
    if (run.ph === 'go') run.t += dt;
    GOLD.forEach(([a, b, c], i) => { if (!this.found.has(i) && Math.hypot(a - x, b - y) < 17 && Math.abs(c - this.z - 18) < 24) { this.found.add(i); this.save(); this.paint(); const g = this.S.gold[i]; g.o.visible = false; g.l.on = 0; this.S.shine(); C.FX.burst(V(OX + a, OY + b, c), ['🦴', '✨', '⭐'], 14); [0, 4, 7, 12, 16].forEach((q, n) => C.tone(784 * 2 ** (q / 12), .4, 'triangle', .09, n * .07)); C.toast(this.found.size === GOLD.length ? 'Усі золоті кісточки знайдено! На місяці чекає золотий феєрверк 🦴✨' : `Золота кісточка: ${this.found.size} з ${GOLD.length} 🦴`); } });
    const low = run.check ? run.check.z - 64 : -36; if (this.air && this.v < 0 && this.z < low && !(this.z > -8 && Math.abs(x) < X + 12 && Math.abs(y) < Y + 12 && (!run.check || run.check.z < 80))) this.fall();
  }
  /* the way the next piece lies from here */
  ahead(i) { const a = P[i], b = P[Math.min(i + 1, P.length - 1)]; return a === b ? PI : Math.atan2(-(b.x - a.x), b.y - a.y); }
  /* carried from a to b in t seconds; path(u) gives the feet, turn: where to look at the end */
  carry(t, path, turn, then) { const { me } = this.C; let u = 0; me.vx = me.vy = 0; this.air = false; this.base = this.sink = null; this.v = this.dip = this.dv = 0; this.want = -9; const y0 = me.yaw; me.ride = dt => { u = Math.min(1, u + dt / t); this.pose(dt); if (this.run.ph === 'go') this.run.t += dt; const [x, y, z] = path(u); me.x = OX + x; me.y = OY + y; this.z = z; me.z = EYE + z; if (turn != null) me.yaw = y0 + Math.atan2(Math.sin(turn - y0), Math.cos(turn - y0)) * ease(u); if (u === 1) { me.ride = null; me.z = EYE + this.z; this.base = this.under(x, y, z + STEP); if (!this.base) this.drop(); then && then(); } }; }
  /* a snow cloud catches, gives in, and throws back to the last lantern */
  fall() {
    const { C, S, run } = this, { me } = C, a = [me.x - OX, me.y - OY, this.z], v = Math.max(-240, this.v), c = run.check, to = c ? near(c.q.p, -6, 4) : [-70, 34, 0], turn = c ? this.ahead(c.i) : PI * .8; run.falls++; run.step = c ? c.i : 0; S.puff.position.set(a[0], a[1], a[2] - 24); S.puff.scale.setScalar(.2); S.puff.visible = true; this.puffT = 0; C.sfx.psh();
    this.carry(.42, u => [a[0], a[1], a[2] + v * .42 * (u - u * u / 2) * .5], null, () => { const b = [a[0], a[1], this.z], far = Math.hypot(to[0] - b[0], to[1] - b[1], to[2] - b[2]), top = 26 + far * .1; C.tone(120, .5, 'sine', .16, 0, 520); C.sfx.swoosh(); C.FX.burst(V(OX + b[0], OY + b[1], b[2]), ['❄️', '✨'], 10); this.carry(cl(far / 170, .7, 1.4), u => [mix(b[0], to[0], u), mix(b[1], to[1], u), mix(b[2], to[2], u) + top * 4 * u * (1 - u)], turn, () => { C.sfx.land(); this.dv -= 30; }); });
  }
  /* down from a lantern to the start */
  home() { const { C } = this, { me } = C, a = [me.x - OX, me.y - OY, this.z], b = [-80, 40, 0]; C.sfx.swoosh(); this.run.ph = 'idle'; $fade(true); C.after(.4, () => { $fade(false); if (!this.on()) return; me.ride = null; this.carry(.05, () => b, null, () => { me.yaw = PI * .75; this.reset(); }); }); me.ride = () => { me.x = OX + a[0]; me.y = OY + a[1]; this.pose(0); }; }
  slide() {
    const { C, S } = this, { me } = C, v = V(), a = [me.x - OX, me.y - OY, this.z], hang = u => { zipAt(u, v); return [v.x, v.y, v.z - 51]; }, turn = Math.atan2(62, -238 + 14); this.arni.p.happy = C.T() + 3; C.sfx.swoosh();
    this.carry(.5, u => { const b = hang(0), e = ease(u); return a.map((q, i) => mix(q, b[i], e)); }, turn, () => { this.riding = 1; this.carry(9.5, u => { const e = u < .12 ? u * u / .24 : u > .9 ? 1 - (1 - u) ** 2 / .2 * 1 : null, k = e ?? .06 + (u - .12) * (.95 - .06) / .78; zipAt(k, v); S.grip.position.set(v.x, v.y, v.z - 8); const w = 13 * cl(Math.min(k / .07, (1 - k) / .06), 0, 1); return [v.x + w * .96, v.y - w * .27, Math.max(0, v.z - 51 + 13 * ease(cl((k - .97) / .03, 0, 1)))]; }, turn, () => { this.riding = 0; C.sfx.land(); this.reset(); zipAt(0, v); S.grip.position.set(v.x, v.y, v.z - 8); C.toast('Ще раз? Стань на лапку 🐾'); }); });
  }
  win() {
    const { C, run } = this, t = run.t, m = this.lv.best, timed = run.ph === 'go', rec = timed && (!this.best[m] || t < this.best[m]), hero = timed && this.level === 2; run.ph = 'done'; if (rec) { this.best[m] = t; this.save(); this.paint(); } C.sfx.bells(); [0, 4, 7, 12].forEach((q, i) => C.tone(523 * 2 ** (q / 12), .9, 'triangle', .09, i * .12)); this.olya.p.setPose('party'); this.olya.n = 1; this.olya.say(hero ? 'Складний рівень! Ти легенда даху 👑' : this.olya.lines[0], 5); C.after(1, () => this.on() && this.talk(this.arni)); C.after(6, () => { this.olya.p.setPose('rest'); });
    C.after(1.2, () => this.on() && C.toast(!timed ? 'Ти на місяці! 🌙' : `${hero ? '👑 Складний пройдено! ' : ''}${clock(t)}${rec ? ', новий рекорд! 🏆' : ', рекорд ' + clock(this.best[m])} · падінь: ${run.falls}`)); const gold = this.found.size === GOLD.length, M = this.moon.p;
    /* the hard level has a longer salute of its own colours, with the gold of the bones between them */
    const own = hero ? gold ? ['#c77dff', '#ffd257', '#5ff2ff'] : ['#c77dff', '#ff4fd8', '#5ff2ff'] : gold ? ['#ffd257', '#ffb52e', '#fff0b0'] : BUL; for (let i = 0; i < (this.calm ? 6 : hero ? 28 : 16); i++) C.after(.5 + i * .55, () => { if (!this.on()) return; const f = this.shots[i % this.shots.length], a = -PI / 2 + (Math.random() - .5) * 2.2, d = 190 + Math.random() * 110; f.o.position.set(M.x + Math.cos(a) * d, M.y + Math.sin(a) * d, M.z + 70 + Math.random() * 110); f.u.t.value = 0; f.u.r.value = 46 + Math.random() * 40; f.u.c.value.set(own[i % own.length]); f.o.visible = true; C.noise2(.7, .2, 'lowpass', 320, .7, .15, 90); C.noise2(.6, .05, 'highpass', 3000, .7, .3); });
  }
  /* ---------- every frame ---------- */
  tick(dt) {
    const { C, S } = this, on = !!S && C.playing() && this.on(); this.root.visible = on; if (this.blob) this.blob.visible = on; if (S && !on) this.wind.vol(0); if (on !== this.shown) { this.shown = on; this.sk = ''; this.el.classList.toggle('hide', !on); document.body.classList.toggle('roof', on); if (S && !on) { this.reset(); this.idle(); } else if (on) { this.idle(); this.hello = 1; } } if (!on) return;
    const { me } = C, T = C.T(), x = me.x - OX, y = me.y - OY, z = this.z; if (this.hello && !C.floors.lift.inside()) { this.hello = 0; C.after(.4, () => this.on() && this.talk(this.sonya)); }
    S.sky.position.set(x, y, me.z); S.snow.eye.value.set(x, y, me.z); S.snow.t.value = T; this.wind.vol(cl(.012 + z / 771 * .03 + Math.max(0, -this.v - 60) * .0006 + (this.riding ? .1 : 0), 0, .14));
    for (const q of S.pieces) { const { p, b, o } = q, k = p.kind; if (k === 'bulb') { const L = this.lit(p.c), blink = L.on && L.left < .4 && L.left > 0 && !this.calm ? Math.floor(L.left * 16) % 2 : 0; const sh = L.on && !blink; if (sh !== q.sh) { q.sh = sh; q.on.visible = sh; q.off.visible = !sh; q.l.on = sh ? 1 : .15; this.dirty = 1; } } else if (k === 'bone') o.rotation.z = b.a; else if (k === 'ticket') this.ticket(q, dt); else if (LAUNCH[k] && !this.sink && !this.calm) { const s = 1 + Math.sin(T * 2.4 + p.i) * .025; o.scale.set(q.k / s ** .5, q.k / s ** .5, s); } }
    if (this.dirty) { this.dirty = 0; S.shine(); }
    S.gold.forEach((g, i) => { if (g.o.visible) { g.o.rotation.z = T * 1.8 + i; g.o.position.z = GOLD[i][2] + Math.sin(T * 2 + i) * 1.4; } }); S.flag.rotation.z = Math.sin(T * 1.7) * .16;
    if (S.puff.visible) { this.puffT += dt; const u = this.puffT; S.puff.scale.setScalar(u < .3 ? mix(.2, 1, ease(u / .3)) : u > 1 ? Math.max(.01, 1 - (u - 1) / .5) : 1); if (u > 1.5) S.puff.visible = false; }
    for (const f of this.shots) if (f.o.visible) { f.u.t.value += dt; if (f.u.t.value > 2.8) f.o.visible = false; }
    for (const { p } of this.cast) { const r = p.root.position, d = Math.hypot(r.x - x, r.y - y, r.z - z); p.root.visible = d < 520; if (p.root.visible) { p.look = d < 95 && p.eyes !== 'closed' ? V(x, y, me.z) : null; p.speed = 0; p.update(dt, T); } }
    /* the shadow under the feet shows where one comes down */
    const b = this.under(x, y, z + 1, 0); this.blob.visible = !!b && !floorsLift(C) && z - b.z < 130; if (b) { const d = z - b.z; this.blob.position.set(me.x, me.y, b.z + .5); this.blob.scale.setScalar(6 + d * .03); this.blob.material.opacity = cl(.75 - d * .004, .3, .75); }
    this.hud();
  }
  ticket(q, dt) { const { b, o, p } = q; if (!q.t) return; q.t -= dt; const T = this.lv.ticket; if (q.t > 0) { const k = 1 - q.t / T; o.position.set(p.x + (this.calm ? 0 : Math.sin(q.t * 60) * k * .7), p.y, p.z); if (!q.heard && k > .5) { q.heard = 1; this.C.noise2(.3, .1, 'highpass', 2500, .8); } return; }
    if (b.on) { b.on = false; o.visible = false; this.C.noise2(.25, .2, 'bandpass', 1800, 1, 0, 500); const s = q.shards = this.S.shards.find(g => !g.visible) || this.S.shards[0]; s.position.set(p.x, p.y, p.z); s.rotation.z = p.a; s.visible = true; s.children.forEach((m, i) => { m.userData.v = [(Math.random() - .5) * 26, (Math.random() - .5) * 26, 8 - Math.random() * 20]; m.userData.w = [(i % 3 - 1) * 3, (i % 4 - 1.5) * 2]; m.position.set(...m.userData.at, 0); m.rotation.set(0, 0, 0); }); q.own = s; }
    const u = -q.t; if (q.own && u < 1.2) q.own.children.forEach(m => { const { v, w, at } = m.userData; m.position.set(at[0] + v[0] * u, at[1] + v[1] * u, v[2] * u - 125 * u * u); m.rotation.set(w[0] * u, w[1] * u, 0); }); else if (q.own) { q.own.visible = false; q.own = null; }
    if (u > 3) { q.t = 0; q.heard = 0; b.on = true; o.visible = true; o.position.set(p.x, p.y, p.z); } }
  hud() { const { run } = this, go = run.ph === 'go' || run.ph === 'done', s = [go ? clock(run.t) : this.record ? 'Рекорд ' + clock(this.record) : 'Паркур', go ? `${NAMES[run.zone]} · ${run.zone} з 8` : run.ph === 'ready' ? 'Зійди з килимка' : 'Стань на лапку 🐾', `Висота ${Math.max(0, Math.round(this.z / 18.8))} м`], k = s.join(); if (k === this.sk) return; this.sk = k; [...this.el.children].forEach((e, i) => { e.textContent = s[i]; }); }
  /* the 16 lamps nearest to the player; called when the light of the floor is set */
  shineOn() { const { S, C } = this, g = GLOWS, x = C.me.x - OX, y = C.me.y - OY, z = C.me.z, T = C.T(); if (!this.near || T - this.nearT > .2) { this.nearT = T; for (const l of S.lamps) l.d = Math.hypot(l.x - x, l.y - y, l.z - z); this.near = S.lamps.slice().sort((a, b) => a.d - b.d); } for (let i = 0; i < NL; i++) { const l = this.near[i]; if (!l) { g.uNC.value[i].setRGB(0, 0, 0); continue; } g.uNA.value[i].set(OX + l.x, OY + l.y, l.z, l.r); g.uNB.value[i].set(OX + l.x + .5, OY + l.y, l.z, 1); g.uNC.value[i].copy(l.c).multiplyScalar(l.on); } }
}
const floorsLift = C => C.floors.lift.inside(), $fade = on => document.getElementById('fade').classList.toggle('on', on);
export { OX, OY };
