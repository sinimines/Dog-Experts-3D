/* The checked cushion of the sofa. Pat it three times and it falls on the floor; her dog grabs it and runs to the kitchen, Olya runs after her,
   takes the cushion away there, they come back, Olya throws the cushion back in its place and forgives the dog. While `on` is true this file moves Olya and the dog, not game.js. */
import * as THREE from 'three';
import { DOG } from './names.js';
import { LITMAT, BAKEDMAT } from './mesh.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ez = u => u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, X = V(1, 0, 0), Z = V(0, 0, 1);
const HOME = V(-31.4, -34, 20.4), FLOOR = V(-31.4, -74.5, 4.9), GRAB = [-31.4, -103], ASIDE = [14, -98], DEN = [-284, -148], CATCH = [-246, -157], THROW = [-31.4, -79], GUILTY = [-60, -80], PET = [-41, -80];
const RUN = .72, CARRY = .85, LIMIT = 60;                                                      // the cushion is soft: squeezed in the teeth and in the arms; seconds after which the scene ends anyway
export class Pillow {
  constructor(C) {
    this.C = C; this.on = ''; this.t = 0; this.n = 0; this.hop = -9; const { hit, pivot, N } = C, m = this.m = pivot('cush0', HOME.x, HOME.y, HOME.z), P = m.geometry.attributes.position.array;
    let a = 0, b = 0, na = 0, nb = 0; for (let i = 0; i < P.length; i += 3) if (P[i + 2] > 4) { a += P[i + 1]; na++; } else if (P[i + 2] < -4) { b += P[i + 1]; nb++; } this.lean = Math.atan2(a / na - b / nb, 13);     // it leans on the back of the sofa a little; on the floor it lies flat
    this.light(N.sofa.geometry.attributes, m.geometry.attributes);
    hit({ when: () => !this.on, box: [-46, -17, -39, -28, 14, 30], name: 'Подушка', e: () => [['збити', 'ще раз', 'ще разочок'][this.n], () => this.pat()] });
  }
  /* the sofa behind the cushion was baked in its shadow, almost black: a second set of light for the time when the cushion is away */
  light(S, Q) { this.sets = ['l0', 'l1'].map(k => { const s = S[k], q = Q[k].array, dark = s.array, lit = dark.slice(), p = S.position.array, c = Q.position.array, n = Q.normal.array; for (let i = 0; i < p.length / 3; i++) { const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2]; if (x < -49 || x > -13 || y < -46 || z < 9) continue; let b = -1, bd = 1e9; for (let j = 0; j < c.length / 3; j++) { if (n[j * 4 + 1] > -60) continue; const d = (c[j * 3] + HOME.x - x) ** 2 + (c[j * 3 + 2] + HOME.z - z) ** 2; if (d < bd) { bd = d; b = j; } } if (b >= 0) for (let e = 0; e < 4; e++) lit[i * 4 + e] = Math.max(dark[i * 4 + e], q[b * 4 + e] * .8); } return { s, dark: dark.slice(), lit }; }); }
  away(on) { const m = this.m; m.material = on ? LITMAT : BAKEDMAT; if (on && !this.room) { this.room = m.parent; this.C.scene.add(m); } else if (!on && this.room) { this.room.add(m); this.room = null; }     // out of the main room's group: that one is not drawn while the player is in the kitchen
    for (const { s, dark, lit } of this.sets) { s.array.set(on ? lit : dark); s.needsUpdate = true; } }
  pat() {
    const { C } = this, T = C.T(); if (this.on || T - this.hop < .45) return; this.hop = T; C.sfx.psh(); C.sfx.pat(); const say = C.note('pillow', -31, -40, 36);
    if (++this.n < 3) { say('Плюх! 🛋️', 1.2); return; }
    if (C.rug.open) { this.n = 2; say('Плюх! Спершу розгорни килим: собаці ніде бігти 🐶', 2.4); return; }     // the dog grabs the cushion right where the photos lie
    if (C.walk && C.walk.naps('pup')) { this.n = 2; C.walk.wake('pup'); say(`Плюх! ${DOG.nom} почула й прокинулась 🐶`, 2.4); return; } this.n = 0; if (C.guests.free('Teresa')) { say(`Плюх! ${DOG.nom} чекає, поки Teresa звільниться 🐶`, 2.4); return; }
    C.P.Teresa.reach = [null, null]; C.P.Teresa.hug = 0; this.sat = C.P.Teresa.s === 'sit' || C.P.Teresa.s === 'home'; this.total = 0; this.set('ready'); C.P.pup.trail = C.P.pup.way = null; if (C.P.Teresa.s !== 'sit') C.P.Teresa.trail = C.P.Teresa.way = null; if (C.P.cat.on === 'sofa' || C.P.cat.jump) C.say('cat', 'Мяу?! Я тут сиджу! 😾');
  }
  set(s) { this.on = s; this.t = 0; this.k = 0; }
  near(p, x, y, r) { const q = p.root.position; return Math.hypot(q.x - x, q.y - y) < r; }
  /* both of them stand where they are */
  rest(p, look) { if (p.S) { p.set(look ? 'run' : 'sit'); p.speed = 0; } else { p.speed = 0; if (p.legs !== 'sit') p.setPose('rest', ''); } if (look) { const r = p.root.position; p.yawTo = p.S ? Math.atan2(look.y - r.y, look.x - r.x) : Math.atan2(look.x - r.x, -(look.y - r.y)); } }
  finish() { this.a = this.b = this.sad = 0; const { P } = this.C, o = P.Teresa, d = P.pup; for (const p of [o, d]) { p.trail = p.way = p.aside = null; p.there = false; } o.reach = [null, null]; o.setPose('rest', o.legs === 'low' ? '' : o.legs); o.s = this.sat ? 'home' : 'back'; o.t = 0; o.ang = -1.9; if (this.held) { this.held = ''; this.drop(); } this.set(''); }
  drop() { const m = this.m; m.position.copy(HOME); m.quaternion.identity(); m.scale.setScalar(1); this.away(false); }
  tick(dt) {
    const { C, m } = this, { P, sfx, trek, say } = C, T = C.T(), o = P.Teresa, d = P.pup; if (!this.on) { const u = (T - this.hop) / .45, s = u < 1 ? Math.sin(u * PI) : 0; m.position.set(HOME.x, HOME.y, HOME.z + s * 3); m.scale.set(1 + s * .06, 1, 1 - s * .1); return; }
    const t = this.t += dt, shut = (this.on === 'flee' || this.on === 'in') && !C.me.seat && Math.hypot(C.me.x + 134, C.me.y + 114) < 26 && (o.trail || d.trail); if (!shut) this.total += dt;     // the player stands in the kitchen door: they wait and ask, the scene is not cut short
    if (o.root.position.x > -134 !== C.me.x > -134 || shut) C.guests.sorry(this.ask ||= {}, o, o.root.position, dt); P.cat.want = false; o.s = 'pillow'; if (this.held !== 'olya' && this.on !== 'pet') o.reach[0] = o.reach[1] = null; if (this.on === 'flee' || this.on === 'out' || this.on === 'in') C.doors.kit.until = Math.max(C.doors.kit.until, T + .8); if (this.total > LIMIT) { this.finish(); return; }
    { const e = C.me, x = e.x - FLOOR.x, y = e.y - FLOOR.y; if ((this.on === 'ready' || this.on === 'fall' || this.on === 'lie') && !e.seat && Math.hypot(x, y) < 25) { e.x += (x < 0 ? -1 : 1) * 62 * dt; e.y -= 14 * dt; } }     // the player steps aside: the cushion never falls through anybody
    const run = (p, [x, y], v) => { if (p.S) p.set('run'); else p.setPose('rest', ''); return trek(p, x, y, v, dt); };
    if (o.legs === 'sit' && !o.gl && (this.on === 'ready' || this.on === 'fall' || this.on === 'lie')) o.root.position.x += (-5 - o.root.position.x) * Math.min(1, dt * 7);     // she shifts along the sofa, the cushion falls past her
    if (this.on === 'ready') {                                                              // the cat goes back to the window, nobody is under the cushion
      const s = (T - this.hop) / .45; m.position.z = HOME.z + (s < 1 ? Math.sin(s * PI) * 3 : Math.abs(Math.sin(T * 9)) * .5); const ow = o.legs !== 'sit' && !o.gl && this.near(o, FLOOR.x, -82, 32), dw = this.near(d, FLOOR.x, FLOOR.y, 22);
      if (o.gl) ; else if (ow) run(o, ASIDE, 46); else this.rest(o, o.legs === 'sit' ? null : FLOOR); if (dw) run(d, GRAB, 60); else this.rest(d);
      if (s >= 1 && (C.me.seat || Math.hypot(C.me.x - FLOOR.x, C.me.y - FLOOR.y) > 20) && !o.gl && !(o.legs === 'sit' && o.root.position.x < -7) && !ow && !dw && P.cat.on === 'sill' && !P.cat.jump && !Object.values(P).some(p => p !== o && p !== d && p !== P.cat && p.root.visible && p.root.parent && this.near(p, FLOOR.x, FLOOR.y, 20))) { this.set('fall'); this.away(true); sfx.swoosh(); } }
    else if (this.on === 'fall') { const u = cl(t / .7), f = u; m.position.lerpVectors(HOME, FLOOR, f); m.position.z += Math.sin(u * PI) * 16; m.quaternion.setFromAxisAngle(X, ez(u) * (PI / 2 + this.lean)); m.scale.setScalar(1); if (u >= 1) { sfx.psh(); sfx.thud(); C.note('pillow', FLOOR.x, FLOOR.y, 16)('Плюх! Подушка впала 🛋️', 1.8); this.set('lie'); } }
    else if (this.on === 'lie') { const s = t < .3 ? Math.sin(t / .3 * PI) * .18 : 0; m.scale.set(1 + s * .4, 1 - s, 1 + s * .4); m.position.z = FLOOR.z * (1 - s); this.rest(o, o.legs === 'sit' ? null : FLOOR);
      if (t < .45) this.rest(d, FLOOR); else { if (!this.k) { this.k = 1; sfx.bark(1.25); d.happy = T + 9; say('pup', 'Гав! Моє! 🐶', null, 1.4); } if (run(d, GRAB, 78)) { d.speed = 0; d.yawTo = PI / 2; if (Math.abs(Math.atan2(Math.sin(PI / 2 - d.yaw), Math.cos(PI / 2 - d.yaw))) < .12) { this.from = [m.position.clone(), m.quaternion.clone()]; this.held = 'pup'; this.set('grab'); } } } }
    else if (this.on === 'grab') { this.rest(d, FLOOR); this.rest(o, o.legs === 'sit' ? null : FLOOR); if (t > .4) { this.set('flee'); this.go = 0; this.a = this.b = false; say('Teresa', DOG.nick + ', віддай подушку! 😅', null, 2.4); sfx.swoosh(); } }
    else if (this.on === 'flee') {
      const L = p => Math.hypot(p.root.position.x - DEN[0], p.root.position.y - DEN[1]); if (!this.a) { const r = d.root.position, busy = Object.values(P).some(p => p !== o && p !== d && p.root.visible && p.root.parent && (q => { const x = q.x - r.x, y = q.y - r.y, f = x * Math.cos(d.yaw) + y * Math.sin(d.yaw); return Math.abs(q.z - r.z) < 20 && f > 0 && f < 46 && Math.abs(x * Math.sin(d.yaw) - y * Math.cos(d.yaw)) < 20; })(p.root.position)); this.v = mix(this.v || 72, busy ? 34 : 72, Math.min(1, dt * 6)); this.a = run(d, DEN, this.v); }     // slower past people else this.rest(d, o.root.position);
      if (!this.go && (L(d) < L(o) - 14 || t > 1.6)) { this.go = 1; if (o.legs === 'sit') C.glide(o, -12.5, -72, 0, 0, '', .5); }                       // she only ever runs behind the dog
      if (!this.go) this.rest(o, o.legs === 'sit' ? null : d.root.position); else if (!o.gl) { if (this.b) this.rest(o, d.root.position); else if (!this.a && L(o) < L(d) + 28) this.rest(o, d.root.position); else this.b = run(o, CATCH, 58); }
      if (this.a && this.b) { this.a = this.b = false; this.set('out'); } }
    else if (this.on === 'out') {                                                           // between the table and the tea corner there is nowhere to run
      this.rest(d, o.root.position); this.rest(o, d.root.position); const at = C.me.x > -130 ? () => V(-134, -114, 42) : null;                               // from the other room the voices come through the door
      if (t > .4 && this.k < 1) { this.k = 1; say('Teresa', 'Попалася! Ану віддай! 🏃‍♀️', at, 1.6); } if (t > 1.7 && this.k < 2) { this.k = 2; if (C.me.x < 132) sfx.bark(1.15); say('pup', 'Гав-гав! 🐶', at, 1.2); }
      if (t > 2.5 && this.k < 3) { this.k = 3; d.happy = 0; this.from = [m.position.clone(), m.quaternion.clone()]; this.took = T; this.held = 'olya'; sfx.swoosh(); } if (t > 3.3) this.set('in'); }
    else if (this.on === 'in') {                                                            // the guilty one first, Olya with the cushion after her
      const a = this.a = run2(this.a, () => run(d, GUILTY, 52)); if (a) { d.set('sit'); d.speed = 0; d.yawTo = 0; if (!this.sad) { this.sad = 1; say('pup', '😔', null, 2.4); } }
      if (!this.k) { this.rest(o, d.root.position); if (d.root.position.x > -190) this.k = 1; } else if ((this.b = run2(this.b, () => run(o, THROW, 44)))) { o.speed = 0; o.yawTo = PI; if (a && Math.abs(Math.atan2(Math.sin(PI - o.yaw), Math.cos(PI - o.yaw))) < .06) { this.a = this.b = this.sad = 0; this.set('throw'); } } }
    else if (this.on === 'throw') { this.rest(d, null); d.yawTo = 0; o.speed = 0; o.yawTo = PI; o.setPose('rest', ''); if (t > .3 && this.held) { this.held = ''; this.from = [m.position.clone(), m.quaternion.clone()]; sfx.swoosh(); }
      if (!this.held) { const u = cl((t - .3) / .55); m.position.lerpVectors(this.from[0], HOME, u); m.position.z += Math.sin(u * PI) * 11; m.quaternion.slerpQuaternions(this.from[1], new THREE.Quaternion(), u); m.scale.setScalar(mix(CARRY, 1, u)); if (u >= 1 && !this.k) { this.k = 1; this.drop(); this.hop = T; sfx.psh(); sfx.pat(); say('Teresa', 'Ось так 😌', null, 1.6); } if (this.k) { const s = (t - .85) / .4; if (s < 1) m.scale.set(1 + .08 * Math.sin(s * PI), 1, 1 - .12 * Math.sin(s * PI)); } } if (t > 1.7) { m.scale.setScalar(1); this.set('pet'); } }
    else if (this.on === 'pet') { this.rest(d, null); d.yawTo = 0; if (!this.k) { if (run(o, PET, 34)) { this.k = 1; this.t = 0; } return; }
      o.speed = 0; o.yawTo = -PI / 2; o.setPose('rest', 'low'); o.look = d.root.position; const h = d.headPos(V()); if (t > .35 && t < 2.6) o.reach = [null, V(d.root.position.x + 10, d.root.position.y - 5, d.root.position.z + 19 + Math.abs(Math.sin(t * 6)) * .8)]; else o.reach = [null, null]; if (t > .6 && this.k < 2) { this.k = 2; d.happy = T + 4; say('pup', '💛', null, 1.6); } if (this.k > 1 && t < 2.4 && Math.random() < dt * 4) C.FX.add('❤️', h.add(V((Math.random() - .5) * 6, 0, 7)), { size: 3.4, v: V(0, 0, 8) }); if (t > 3) { o.setPose('rest', ''); this.finish(); } }
  }
  /* after everybody has moved: the cushion in the dog's teeth or in Olya's arms */
  carry() {
    this.C.P.pup.mouth = this.held === 'pup'; if (!this.held) return; const { P } = this.C, m = this.m; if (this.held === 'pup') { const d = P.pup; const r = d.root.position, a = d.yaw, k = this.on === 'grab' ? ez(cl(this.t / .4)) : 1, n = d.state === 'run', f = 17.2 + 6.1 * Math.cos(.3) + (n ? d.gait.dx || 0 : 0), z = r.z + 14.4 + (n ? d.gait.dz || 0 : 0); const q = new THREE.Quaternion().setFromAxisAngle(Z, a - PI / 2).multiply(new THREE.Quaternion().setFromAxisAngle(X, PI / 2 - .3 + this.lean)), p = V(r.x + Math.cos(a) * f, r.y + Math.sin(a) * f, z); m.position.lerpVectors(this.from[0], p, k); m.quaternion.slerpQuaternions(this.from[1], q, k); m.scale.setScalar(mix(1, RUN, k)); }
    else { const o = P.Teresa; const r = o.root.position, a = o.yaw, f = 9.6, sx = Math.cos(a), sy = Math.sin(a), at = (s, g, z) => V(r.x + sx * s + sy * g, r.y + sy * s - sx * g, r.z + z); { const u = (this.C.T() - (this.took ?? -9)) / .6, turn = ez(cl(u * 1.8)), k = ez(cl(u * 1.5 - .5)), q = new THREE.Quaternion().setFromAxisAngle(Z, a - PI); m.position.lerpVectors(this.from[0], at(0, f, 15.6), k); m.quaternion.slerpQuaternions(this.from[1], q, turn); m.scale.setScalar(mix(RUN, CARRY, k)); } o.reach = [at(-6, f - .6, 10), at(6, f - .6, 10)]; }
  }
}
/* once there, stays there */
const run2 = (done, f) => done || f();
