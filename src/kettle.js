/* The three kettlebells in front of the mirror: 8, 12 and 16 kg, and two exercises with them (F: the other one).
   Swings: the bell hangs from the arms as a real pendulum (a = the angle of the arms from the vertical, 90° = in front of the chest). It only flies up again when the hips push it, so E is pressed when it is behind, between the legs, in the green.
   Without a push it swings lower and lower. A cycle is about 1.4 s, as in life (around 40 swings a minute).
   Goblet squats: the bell is held at the chest; hold E = down, let go in the green = up.
   The player sees her own arms and, in the mirror, all of herself: the figure there does the same with a bell of its own. */
import * as THREE from 'three';
import { Limbs } from './mesh.js';
import { moving } from './render.js';
import { tone, noise } from './audio.js';
import { arm, cover, fist, SLEEVE, Hud, walkTo } from './bench.js';
const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)], AVATAR = 5;
const HOME = 875, TAKE = 861, SPOT = [-134, 848], ARM = 11.5, REST = .24, BACK = -.3, TOP = 1.55, LOW = -.66, GL = 10.4;
const BELLS = [{ x: -138, r: 2.6, kg: 8, max: [20, 12] }, { x: -130, r: 3, kg: 12, max: [15, 10] }, { x: -121, r: 3.4, kg: 16, max: [10, 8] }], DO = ['махи', 'присідання'], KEY = 'dx-kettle';
const SAY = [['Гоп!', 'Стегнами! 🔥', 'Вжух!', 'Рівно! 💪', 'Краса!'], ['Є!', 'Глибоко! 💪', 'Рівна спина!', 'Ще раз! 🔥', 'Сила!']];
export class Kettle {
  constructor(gym) {
    const { C } = gym; Object.assign(this, { gym, C, use: false, s: '', t: 0, k: 1, mode: 0, reps: 0, a: REST, v: 0, p: 0, lit: 0, held: false, ox: 0, oy: 0, best: {}, name: 'Гиря' }); try { this.best = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* no storage: until the page is closed */ }
    this.load(gym.z.N.bkettle); this.spots = BELLS.map(b => { const o = cover(gym.z.N.shell, [b.x, HOME, 0], 2, b.r * 1.35 + .7, .12); if (o) { o.visible = false; gym.g.add(o); } return o; });   /* the baked shadow under a bell that is in the hands */
    this.hud = new Hud(C); this.arms = new Limbs([0, 0, 0, 0].map(SLEEVE), 8, 12); this.arms.mesh.noShadow = true; this.hands = [-1, 1].map(s => { const o = fist(s); o.noShadow = true; return o; });
    this.own = [this.arms.mesh, ...this.hands]; for (const o of this.own) { o.visible = false; gym.g.add(o); }
  }
  /* what the mirror must not show: there she has a body, hands and a bell of her own */
  get hidden() { return this.use ? [...this.own, this.bells[this.k]] : this.own; }
  /* three separate bells out of the baked mesh, each hangs from the middle of its handle; and for each one its twin that only the mirror sees */
  load(o) {
    const g = o.geometry, p = g.attributes.position, I = g.index.array, of = i => p.getX(i) < -134.2 ? 0 : p.getX(i) < -125.6 ? 1 : 2; o.visible = false; o.parent.remove(o);
    this.bells = BELLS.map((b, n) => { b.h = 2.72 * b.r; const q = g.clone(), P = new Float32Array(p.count * 3), J = []; for (let i = 0; i < p.count; i++) { P[i * 3] = p.getX(i) - b.x; P[i * 3 + 1] = p.getY(i) - HOME; P[i * 3 + 2] = p.getZ(i) - b.h; } for (let i = 0; i < I.length; i += 3) if (of(I[i]) === n) J.push(I[i], I[i + 1], I[i + 2]); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setIndex(J); q.computeBoundingSphere(); const m = moving(new THREE.Mesh(q, o.material)); m.name = 'гиря ' + b.kg; m.position.set(b.x, HOME, b.h); this.gym.g.add(m); return m; });
    this.twins = this.bells.map(m => { const t = new THREE.Mesh(m.geometry, m.material); t.layers.set(AVATAR); t.noShadow = true; t.visible = false; this.gym.g.add(t); return t; });
  }
  hits() { const { hit } = this.C; BELLS.forEach((b, k) => hit({ box: [b.x - 4.2, b.x + 4.2, 871, 879, 0, 10.5], name: 'Гиря ' + b.kg + ' кг', reach: 70, when: () => !this.use, e: ['взяти', () => this.start(k)], f: () => ['вправа: ' + DO[this.mode], () => this.swap()] })); }
  swap() { this.mode = 1 - this.mode; this.reps = 0; this.C.sfx.click(); const n = this.record; this.C.toast((this.mode ? 'Присідання: тримай E, унизу відпусти' : 'Махи: тисни E, коли гиря між ногами') + (n ? ' · рекорд: ' + n : '')); }
  get record() { return this.best[this.mode + '-' + BELLS[this.k].kg] || 0; }
  get over() { return this.reps + 1 - BELLS[this.k].max[this.mode]; }
  get tired() { return this.over > 0; }
  get zone() { return this.tired ? .15 : .25; }
  start(k) {
    const { C } = this, { me } = C; if (this.use || !C.hand.free()) return; const b = BELLS[k], w = walkTo(C, b.x, TAKE, [SPOT, [SPOT[0], SPOT[1] + 14]]); if (!w) return;
    this.way = w; this.from = [me.z, me.yaw, me.pitch]; this.turn = Math.atan2(Math.sin(-me.yaw), Math.cos(-me.yaw)); me.sat = C.T() + .5; me.vx = me.vy = 0; me.on = this; me.seat = { x: b.x, y: TAKE, z: 30, up: 1, as: [me.x, me.y, 0], out: [b.x, TAKE - 3] };
    Object.assign(this, { use: true, k, s: 'go', t: 0, reps: 0, a: REST, v: 0, p: 0, held: false, next: false, quit: false, push: 0, sum: 0, ox: 0, oy: 0, yaw: me.yaw, pitch: me.pitch, eye: null, u: 0, look: me.pitch, last: [me.x, me.y], speed: 0 });
  }
  /* W, space: the bell goes back to its place first. true = not yet */
  keep() { if (!this.use || this.s === 'out') return false; if (this.s !== 'go') this.quit = true; return true; }
  leave() { this.use = this.held = false; this.s = ''; for (const o of this.own) o.visible = false; this.twins.forEach(o => { o.visible = false; }); this.spots.forEach(o => { if (o) o.visible = false; }); this.bells.forEach((m, i) => { m.position.set(BELLS[i].x, HOME, BELLS[i].h); m.rotation.set(0, 0, 0); }); this.draw(); }
  hint() {
    this.name = DO[this.mode][0].toUpperCase() + DO[this.mode].slice(1) + ' · ' + BELLS[this.k].kg + ' кг'; const other = ['F', DO[1 - this.mode]], put = ['W', 'поставити'];
    return this.s === 'hang' ? [['E', this.mode ? 'тримай: присісти' : 'замах'], other, put] : this.s === 'swing' ? [['E', this.green ? 'тисни!' : 'коли гиря між ногами'], put] : this.s === 'down' ? [['E', this.p >= 1 - this.zone ? 'відпускай!' : 'тримай']] : this.s === 'top' ? [['E', 'тримай: присісти'], put] : [];
  }
  key(k) { if (!this.use) return false; if (k === 'f' && (this.s === 'hang' || this.s === 'top')) { this.save(); this.swap(); if (this.s === 'top') this.to('low'); } return true; }
  to(s) { this.s = s; this.t = 0; }
  /* where the bell is on the scale: 0 = up in front, 1 = behind */
  get depth() { return this.mode ? this.p : cl((TOP - this.a) / (TOP - LOW)); }
  get green() { return this.depth >= 1 - this.zone; }
  hold(on) {
    if (!this.use) return false; if (!on) { this.held = false; if (this.s === 'down') this.rise(); return true; } if (this.held) return true; this.held = true;
    if (this.s === 'hang') { if (this.mode) this.to('raise'); else { this.to('swing'); this.v = -2.9; this.push = 0; this.breath(true); this.hud.tell('Назад… і тисни!', '', 1.2); } }
    else if (this.s === 'top') this.sink(); else if (this.s === 'up' || this.s === 'raise') this.next = true;
    else if (this.s === 'swing' && !this.push) { if (this.green) { this.push = 1; this.hud.tell(pick(['Стегнами! 🔥', 'Гоп!', 'Поштовх! 💪']), 'go', .5); this.breath(false); } else if (!this.miss) { this.miss = 1; this.early = this.v < 0 ? this.C.T() : -9; this.hud.tell(this.v < 0 ? 'Зарано' : 'Запізно', '', .7); } }
    return true;
  }
  sink() { this.next = false; this.to('down'); this.breath(true); }
  rise() { this.good = this.p >= 1 - this.zone; if (!this.good) this.hud.tell('Глибше!', '', 1); else this.hud.hush(); this.to('up'); this.breath(false); }
  count() { this.reps++; this.lit = 1; const n = this.reps, m = BELLS[this.k].max[this.mode]; this.C.sfx.pop(); this.hud.tell(n + '! ' + pick(SAY[this.mode]), '', .8); if (n === m) this.C.after(.8, () => this.use && this.hud.tell('Далі буде важко… 😮‍💨', '', 1.4)); }
  save() { const { C } = this, id = this.mode + '-' + BELLS[this.k].kg, n = this.reps, old = this.best[id] || 0; if (!n) return; const what = `${n} × ${BELLS[this.k].kg} кг, ${DO[this.mode]}`; if (n > old) { this.best[id] = n; try { localStorage.setItem(KEY, JSON.stringify(this.best)); } catch (e) { /* as above */ } C.sfx.chime(); C.toast('Рекорд: ' + what + ' 🏆'); this.gym.bench.joy(); } else C.toast(what + ' 💪 Рекорд: ' + old); this.reps = 0; }
  /* the pendulum, in small steps */
  swing(dt) {
    if (!this.push && this.green && this.C.T() - (this.early || -9) < .15) { this.push = 1; this.early = -9; this.hud.tell('Гоп!', 'go', .5); this.breath(false); }   /* a hair too early still counts */
    const n = Math.max(1, Math.ceil(dt * 200)), h = dt / n; for (let i = 0; i < n; i++) {
      const was = this.v; let f = -GL * Math.sin(this.a) - .1 * this.v; if (this.a < BACK) f -= 160 * (this.a - BACK) + 7 * this.v; this.v += f * h; this.a += this.v * h;
      if (was < 0 && this.v >= 0) this.miss = 0;
      /* the hips: only on the way forward */
      if (this.push && this.v > 0 && this.a < .45) { const top = TOP - .035 * Math.max(0, this.over - 2), want = Math.sqrt(Math.max(0, 2 * GL * (Math.cos(this.a) - Math.cos(top)))); if (this.v < want) this.v += (want - this.v) * (1 - Math.exp(-h * 26)); }
      if (this.a > .45 && this.push === 1) { this.push = 2; noise(.32, .06, 'bandpass', 380, .8, 0, 900); }
      if (was > 0 && this.v <= 0 && this.a > .3) { this.miss = 0; if (this.a > 1.2 && this.push) this.count(); else if (this.a > .5) this.hud.tell('Слабо, тисни в зеленому', '', 1); this.push = 0; if (this.quit || this.a < .5) { this.to('calm'); return; } }
    }
  }
  /* ---------- every frame, before the camera is placed ---------- */
  view(dt) {
    if (!this.use) return; const { C } = this, { me } = C, b = BELLS[this.k], T = C.T(); this.t += dt; const t = this.t;
    const free = !['go', 'grab', 'put', 'out'].includes(this.s); this.ox = free ? cl(this.ox + me.yaw - this.yaw, -.6, .6) : this.ox * Math.exp(-dt * 6); this.oy = free ? cl(this.oy + me.pitch - this.pitch, -.6, .5) : this.oy * Math.exp(-dt * 6);
    let at = SPOT, u = 0 /* bent over */, sq = 0 /* squatting */, chest = 0, look = null, yaw = 0, hold = 1, floor = 0, reach = 1;
    if (this.s === 'go') { const a = Math.max(.3, this.way.len / 78), q = sm(t / a); at = this.way.at(q); hold = 0; reach = 0; yaw = this.from[1] + this.turn * sm(q * 1.2); look = mix(this.from[2], -.62, q); if (t >= a) this.to('grab'); }
    else if (this.s === 'grab') { /* bend, take it by the handle, lift, a step back */ const c = sm(t / .55), l = sm((t - .85) / .6), q = sm((t - 1.1) / .75), e = sm((t - 1.3) / .8); at = [mix(b.x, SPOT[0], e), mix(TAKE, SPOT[1], q)]; u = c * (1 - l); hold = t < .8 ? 0 : 1; floor = 1 - sm((t - .8) / .7); reach = sm(t / .7); look = mix(-.62, -.95, c) * (1 - q) - .1 * q; if (t >= .8 && t - dt < .8) { this.clank(.5); C.sfx.creak(); } this.a = REST; if (t > 2.1) this.to('hang'); }
    else if (this.s === 'hang') { this.a += (REST - this.a) * (1 - Math.exp(-dt * 6)); this.v = 0; if (this.quit) { this.save(); this.to('put'); } }
    else if (this.s === 'swing') this.swing(dt);
    else if (this.s === 'calm') { this.v += (-70 * (this.a - REST) - 9 * this.v) * dt * .35; this.a += this.v * dt; if (t > .5) this.a += (REST - this.a) * (1 - Math.exp(-dt * 4)); if (t > 1.3) { this.v = 0; this.to('hang'); if (!this.quit) this.hud.tell('Гиря спинилась. Ще раз?', '', 1.6); } }
    else if (this.s === 'raise') { chest = sm(t / .6); if (t > .6) { this.to('top'); if (this.held) this.sink(); } }
    else if (this.s === 'top') { chest = 1; this.p = 0; if (this.quit) this.to('low'); else if (this.next && this.held) this.sink(); this.next = false; }
    else if (this.s === 'down') { chest = 1; const was = this.p; this.p = Math.min(1, this.p + dt / 1.5 * Math.min(1, .35 + t * 3)); if (was < 1 - this.zone && this.green) { this.hud.tell('Відпускай!', 'go', 1.2); tone(880, .07, 'sine', .05); } }
    else if (this.s === 'up') { chest = 1; this.p = Math.max(0, this.p - dt * (this.tired ? .62 : .95) * Math.min(1, .3 + t * 5)); if (this.p <= 0) { if (this.good) this.count(); this.good = false; this.to('top'); if (this.next && this.held) this.sink(); } }
    else if (this.s === 'low') { chest = 1 - sm(t / .6); if (t > .6) this.to('hang'); }
    else if (this.s === 'put') { const e = sm(t / .7), q = sm((t - .1) / .8), c = sm((t - .55) / .6), l = sm((t - 1.65) / .5); at = [mix(SPOT[0], b.x, e), mix(SPOT[1], TAKE, q)]; u = c * (1 - l); floor = sm((t - .55) / .75); hold = t < 1.4 ? 1 : 0; reach = 1 - sm((t - 1.45) / .45); look = mix(-.1, -.95, c) * (1 - l) - .62 * l; if (t >= 1.4 && t - dt < 1.4) this.clank(1); if (t > 2.15) { this.end(); return; } }
    /* the body: from the swing it is bent as far as the bell is behind; a squat takes the hips down */
    if (['swing', 'calm'].includes(this.s)) u = sm((1.05 - this.a) / 1.5) * .86 * (this.s === 'calm' ? 1 - sm(t / 1.2) * .9 : 1); sq = this.mode && chest ? sm(this.p) : 0;
    this.u += (u - this.u) * (1 - Math.exp(-dt * 16)); const lean = this.u * .95, hip = 15 - 2.4 * this.u - 8.2 * sq, hb = 3 * this.u + 1.2 * sq, shy = 9 * Math.sin(lean) - hb, shz = hip + 9.5 * Math.cos(lean), eye = [at[0], at[1] + shy + 5 * Math.sin(lean) * .9, shz + 5.5 * Math.cos(lean)];
    this.place([at[0], at[1] + shy, shz], at, { b, chest, floor, hold, reach, lean, sq });
    const shake = this.tired && free ? 1 : 0, step = (this.s === 'go' ? Math.sin(t * 11) ** 2 : 0) * .7; if (look == null) look = -.1 - .26 * this.u - .12 * sq; this.look = this.s === 'go' ? look : this.look + (look - this.look) * (1 - Math.exp(-dt * 10));
    me.x = eye[0]; me.y = eye[1]; me.z = eye[2] + step + Math.sin(T * (shake ? 4 : 1.8)) * .08; me.yaw = this.yaw = yaw + this.ox; me.pitch = this.pitch = this.look + this.oy;
    this.speed = dt > 0 ? Math.hypot(at[0] - this.last[0], at[1] - this.last[1]) / dt : 0; this.last = at; me.seat.as = [at[0], at[1], 0]; me.seat.x = me.x; me.seat.y = me.y; me.seat.z = me.z;
    if (this.tired && free && T > (this.beat || 0)) { this.beat = T + .75; tone(62, .13, 'sine', .26, 0, 40); tone(54, .13, 'sine', .2, .17, 36); }
  }
  /* the bell and the hands: in front of the eyes, and once more for the mirror */
  place(sh, at, { b, chest, floor, hold, reach, lean, sq }) {
    const m = this.bells[this.k], w = this.twins[this.k], a = this.a, bottom = (z, r) => Math.max(z, 1.2 - Math.cos(r) * (.9 * b.r - b.h) + .9 * b.r) /* it never touches the floor in the air */;
    const put = (o, H, r) => { const g = sm(floor); o.position.set(mix(H[0], b.x, g), mix(H[1], HOME, g), mix(H[2], b.h, g)); o.rotation.set(r * (1 - g), 0, 0); };
    /* mine */
    const S = [sh[0], sh[1] + ARM * Math.sin(a), bottom(sh[2] - ARM * Math.cos(a), a)], G = [sh[0], sh[1] + 9.2, sh[2] - .6]; put(m, S.map((v, i) => mix(v, G[i], chest)), a * (1 - chest)); if (!hold) { m.position.set(b.x, HOME, b.h); m.rotation.set(0, 0, 0); }
    const spot = this.spots[this.k]; if (spot) spot.visible = m.position.z > b.h + .8;
    /* hers in the mirror: a shorter figure (the shoulders at 16), so the bell goes a little lower */
    const q = cl((a - LOW) / (TOP - LOW)), hx = [at[0], at[1] + mix(3.2, 12.4, sm(q)) , 0]; hx[2] = bottom(mix(9.6, 17, sm((q - .35) / .65)), a); const gx = [at[0], at[1] + 8.8, (11.6 - 3.1 * sq) * 1.15]; put(w, hx.map((v, i) => mix(v, gx[i], chest)), a * (1 - chest)); w.visible = true; if (!hold) { w.position.set(b.x, HOME, b.h); w.rotation.set(0, 0, 0); }
    this.sq = sq; this.lean = lean; this.chest = chest; this.hold1 = reach;
    /* my hands on the handle */
    const on = reach > .01; for (const o of this.own) o.visible = on; if (!on) return; const D = sm(reach), dir = Math.atan2(m.position.y - sh[1], sh[2] - m.position.z), wide = mix(1.5, b.r * .62, chest);
    this.hands.forEach((o, i) => { const s = i ? 1 : -1; o.position.set(mix(sh[0] + s * 8, m.position.x + s * wide, D), mix(sh[1] + 1, m.position.y, D), mix(sh[2] - 13, m.position.z - chest * b.r * .3, D)); const r = dir - PI; o.rotation.set(r, 0, s * .12 * (1 - chest)); const c = Math.cos(r), n = Math.sin(r), wr = [o.position.x + s * .15, o.position.y - .3 * c + .6 * n, o.position.z - .3 * n - .6 * c], L = arm(this.arms, i, [sh[0] + s * 6, sh[1], sh[2]], wr, [s * .9, -.1, -.45]); if (!i) this.bones = L; }); this.arms.done();
  }
  /* the figure in the mirror */
  pose(p) {
    const w = this.twins[this.k], b = BELLS[this.k]; p.belled = 1; if (this.s === 'go') { p.speed = this.speed > 8 ? this.speed : 0; p.yaw = p.yawTo = this.C.me.yaw + PI; p.setPose('rest', ''); p.reach = [null, null]; return; }
    p.speed = 0; p.yaw = p.yawTo = PI; const wide = sm((this.s === 'grab' ? this.t - 1.6 : this.s === 'put' ? .4 - this.t : 1) / .4); p.rig = { d: .9 * this.u + 3.4 * this.sq, w: mix(2.2, 5.6, wide), lean: this.u * .62 + .16 * this.sq }; p.setPose('bell', ''); const o = mix(1.45, b.r * .62, this.chest); p.reach = this.hold1 > .4 ? [1, -1].map(s => new THREE.Vector3(w.position.x + s * o, w.position.y, w.position.z)) : [null, null];
  }
  end() { const { C } = this; this.s = 'out'; C.stand(); C.me.z = 30; }
  draw() { this.hud.draw(this.use && !['go', 'grab', 'put'].includes(this.s), this.reps, this.zone, this.s === 'hang' || this.s === 'calm' ? 0 : this.depth, this.tired ? .6 : 0); }
  tick(dt) { if (this.use && this.C.me.on !== this) this.leave(); this.lit *= Math.exp(-dt * 3.6); this.draw(); }
  clank(k) { noise(.05, .2 * k, 'bandpass', 1500, 1.4); noise(.12, .3 * k, 'lowpass', 180, 1); tone(410, .12, 'triangle', .05 * k); tone(96, .14, 'sine', .22 * k, 0, 50); }
  breath(inn) { noise(inn ? .5 : .35, inn ? .035 : .06, 'bandpass', inn ? 1100 : 900, .9, 0, inn ? 1700 : 480); }
}
