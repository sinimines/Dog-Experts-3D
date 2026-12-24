/* Lisa's suitcase: a deep box with a lining, a lid on hinges and seven folded things that travel between the pile and the suitcase.
   She turns to the pile, picks a thing up, turns back and drops it in from above, so nothing ever goes through a wall. */
import * as THREE from 'three';
import { make, mat, fabric, shade } from './mesh.js';
import { moving } from './render.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), cl = v => Math.max(0, Math.min(1, v)), ez = u => u * u * (3 - 2 * u), PI = Math.PI;
const CX = -28, Y0 = -174, Y1 = -159, HX = 12.4, H = 10.4, PILE = [-49, -185.4], OPEN = -1.86;
const WEAR = [['#4a80e0', 0], ['#f0525e', 1], ['#f7d060', 2], ['#5a5f7a', 0], ['#5fc487', 1], ['#f39ad0', 2], ['#f2ece0', 0]];
export class Suitcase {
  constructor(C) {
    this.C = C; this.t = 0; this.n = 0; this.shut = 0; this.lidK = 1; const LE = mat('#c96f3c', .45, { kind: 'leather', scale: 6, c2: '#ad5626', bump: .12 }), LD = mat('#7a4022', .5, { kind: 'leather', scale: 6, bump: .1 }), LN = fabric('#e9c6a2', 1.6), LN2 = fabric('#c99f78', 1.6), BR = mat('#efc766', .25, { metal: 1 }), W = 1.1;
    const box = this.box = make(g => { const x0 = CX - HX, x1 = CX + HX; g.box(x0, x1, Y0, Y1, .7, 1.9, LE, .5); g.box(x0, x1, Y0, Y0 + W, .7, H, LE, .5); g.box(x0, x1, Y1 - W, Y1, .7, H, LE, .5); g.box(x0, x0 + W, Y0, Y1, .7, H, LE, .5); g.box(x1 - W, x1, Y0, Y1, .7, H, LE, .5);
      g.box(x0 + W - .1, x1 - W + .1, Y0 + W - .1, Y1 - W + .1, 1.8, 2.2, LN2, .1); for (const [a, b, c, d] of [[x0 + W - .1, x1 - W + .1, Y0 + W - .1, Y0 + W + .25], [x0 + W - .1, x1 - W + .1, Y1 - W - .25, Y1 - W + .1], [x0 + W - .1, x0 + W + .25, Y0 + W, Y1 - W], [x1 - W - .25, x1 - W + .1, Y0 + W, Y1 - W]]) g.box(a, b, c, d, 1.9, H - .7, LN, .1);
      for (const x of [CX - 7, CX + 7]) { g.box(x - .8, x + .8, Y0 - .22, Y0 + .3, .6, H - .4, LD, .1); g.box(x - 1.1, x + 1.1, Y0 - .5, Y0 - .1, 6.6, 8.8, BR, .2); g.ball(x, Y0 - .55, 7.7, .35, LD, 8); }
      for (const x of [x0, x1]) for (const y of [Y0, Y1]) { g.box(x - .2 - (x < CX ? 0 : 2), x + .2 + (x < CX ? 2 : 0), y - .2 - (y < -167 ? 0 : 2), y + .2 + (y < -167 ? 2 : 0), .5, 2.8, LD, .4); g.ball(x + (x < CX ? 1.4 : -1.4), y + (y < -167 ? 1.4 : -1.4), .5, .6, BR, 8); }
      g.tube([[CX - 3.2, Y0 - .2, 5.4], [CX - 2.8, Y0 - 1.5, 4.6], [CX + 2.8, Y0 - 1.5, 4.6], [CX + 3.2, Y0 - .2, 5.4]], .55, LD, { round: true }); });
    const lid = this.lid = new THREE.Group(); lid.position.set(CX, Y1, H); const D = Y1 - Y0, L = 4.2; lid.add(make(g => { const x0 = -HX, x1 = HX; g.box(x0, x1, -D, 0, L - 1, L, LE, .5); g.box(x0, x1, -D, -D + W, .1, L, LE, .4); g.box(x0, x1, -W, 0, .1, L, LE, .4); g.box(x0, x0 + W, -D, 0, .1, L, LE, .4); g.box(x1 - W, x1, -D, 0, .1, L, LE, .4); g.box(x0 + W - .1, x1 - W + .1, -D + W - .1, -W + .1, L - 1.35, L - .9, LN, .1);
      for (const x of [-7, 7]) { g.box(x - .8, x + .8, -D - .2, .2, L - .1, L + .15, LD, .1); g.box(x - .8, x + .8, -D - .22, -D + .2, .5, L, LD, .1); g.box(x - .8, x + .8, -D - .5, -D - .1, -.6, 1, BR, .15); g.box(x - .55, x + .55, -D + 1.3, -1.3, L - 1.75, L - 1.3, LD, .08); }
      g.box(x0 + 1.6, x1 - 1.6, -D * .52, -D * .52 + .9, L - 1.8, L - 1.3, LN2, .15); g.sub(4, -5, L + .1).se(0, 0, 0, 2.6, 1.9, .14, mat('#7bdff2', .4), 1, 1, 16, 6); g.sub(-2, -9.6, L + .1, { rz: .4 }).se(0, 0, 0, 2.1, 2.1, .14, mat('#ffd166', .4), 1, 1, 16, 6); }));
    this.wear = WEAR.map(([c, k], i) => { const m = make(g => { const A = fabric(c, k === 1 ? 2.4 : 1.4), B = fabric(shade(c, -.22), k === 1 ? 2.4 : 1.4); g.se(0, 0, .85, 4.9, 4.6, .85, A, .45, .35, 26, 12); g.se(0, -.2, 1.42, 4.5, 4.2, .4, A, .5, .35, 26, 10); g.tube([[-4.5, -4.35, .85], [0, -4.62, .85], [4.5, -4.35, .85]], .3, B, { round: true }); if (k === 0) g.torus(0, 1.6, 1.8, 1.5, .34, B, 'z', 18); else if (k === 1) for (const y of [-2, 0, 2]) g.tube([[-4, y, 1.78], [0, y, 1.86], [4, y, 1.78]], .2, B, { round: true }); else for (const y of [-1.8, .2, 2.2]) g.ball(0, y, 1.84, .28, mat('#fff6e8', .3), 8); }); m.name = 'одяг'; const o = { m, i }; C.scene.add(moving(m)); this.rest(o); return o; });
    box.name = 'валіза'; lid.name = 'кришка валізи'; C.scene.add(moving(box), moving(lid)); this.set(1);
  }
  spot(i) { const k = 6 - i; return V(PILE[0] + (k % 2 ? 1.1 : -.6), PILE[1] + (k % 3 - 1) * .7, .1 + k * 1.72); }          // folded things, one on another; the top one goes first
  slot(i) { return V(CX + (i % 2 ? 5.3 : -5.3), (Y0 + Y1) / 2 + (i % 4 < 2 ? .4 : -.4), 2.2 + (i >> 1) * 1.72); }
  rest(o) { o.m.position.copy(this.spot(o.i)); o.m.rotation.set(0, 0, (o.i * 7 % 5 - 2) * .1); o.fly = null; o.in = false; }
  set(k) { this.lidK = k; this.lid.rotation.x = OPEN * k; }
  throwTo(o, to, h, d, rz = 0, delay = 0) { o.fly = { a: o.m.position.clone(), b: to, h, d, t: -delay, r0: o.m.rotation.z, r1: rz }; }
  close() { if (this.shut || this.moving) return false; const { P } = this.C; this.moving = 'close'; this.mt = 0; P.Lisa.reach = [null, null]; const h = this.wear[this.n]; if (h && h.held) { h.held = false; this.throwTo(h, this.spot(h.i), 6, .4); } this.t = 0; return true; }
  tick(p, dt, busy, turn, away) {   /* away = she was called somewhere: the things finish their flight without her */
    const { C } = this, T = C.T(); for (const o of this.wear) if (o.fly) { const f = o.fly; f.t += dt; if (f.t < 0) continue; const u = cl(f.t / f.d); if (f.drop) { const k = ez(cl(u / .55)); o.m.position.lerpVectors(f.a, f.b, k); o.m.position.z = u < .55 ? f.a.z + Math.sin(u / .55 * PI / 2) * 1.4 : f.a.z + 1.4 + (f.b.z - f.a.z - 1.4) * ((u - .55) / .45) ** 2; } else { o.m.position.lerpVectors(f.a, f.b, u); if (f.via) { const q = 1 - u, m = o.m.position; m.x = q * q * f.a.x + 2 * q * u * f.via[0] + u * u * f.b.x; m.y = q * q * f.a.y + 2 * q * u * f.via[1] + u * u * f.b.y; } o.m.position.z = f.a.z + (f.b.z - f.a.z) * u + Math.sin(u * PI) * f.h; } o.m.rotation.z = f.r0 + (f.r1 - f.r0) * u; o.m.rotation.x = f.drop ? 0 : Math.sin(u * PI) * .3; if (u >= 1) { o.fly = null; o.m.rotation.x = 0; } }
    if (this.moving === 'close') { this.mt += dt; this.set(1 - ez(cl(this.mt / .75))); if (this.mt >= .75) { this.moving = ''; this.shut = T + 4; C.sfx.thud(); if (!away && this.near(p)) C.say('Lisa', 'Закрилась! 💪'); } return; }
    if (this.shut) { if (T > this.shut) { this.shut = 0; this.moving = 'open'; this.mt = 0; C.sfx.pop(); if (!away && this.near(p)) C.say('Lisa', 'Ой! Вона знову відкрилась 😱'); } return; }
    if (this.moving === 'open') { this.mt += dt; const u = cl(this.mt / .45); this.set(1 - (1 - u) * (1 - u) + Math.sin(u * PI) * .07); if (this.mt >= .5 && !this.burst) { this.burst = 1; C.FX.burst(V(CX, -166, 16), ['🧦', '👕', '🧣'], 7); let k = 0; for (let i = this.n - 1; i >= 0; i--) { this.throwTo(this.wear[i], this.spot(i), 17 + i, .75, (i * 7 % 5 - 2) * .1, .13 * k++); this.wear[i].fly.via = [-28, -192]; } } if (this.mt > .6 && !this.wear.some(o => o.fly)) { this.moving = ''; this.burst = 0; this.n = 0; this.t = 0; } return; }
    if (busy) { if (!away) { p.bow = 0; p.speed = 0; p.reach = [null, null]; } const h = this.wear[this.n]; if (h && h.held) { h.held = false; this.throwTo(h, this.spot(h.i), 5, .35, (h.i * 7 % 5 - 2) * .1); } this.t = 0; return; }
    if (this.n > 6) { p.reach = [null, null]; if (!this.wear.some(o => o.fly)) this.close(); return; }
    this.t += dt; const u = this.t / 2.7, o = this.wear[this.n], sp = this.spot(o.i), q = p.root.position, side = (c, w, z) => { const a = p.yaw, x = Math.cos(a) * w, y = Math.sin(a) * w; p.reach = [V(c.x - x, c.y - y, z), V(c.x + x, c.y + y, z)]; };
    turn(u < .47 ? Math.atan2(sp.x - q.x, -(sp.y - q.y)) : PI / 2); const over = V(CX - HX + 1.6, -167, 0), A = 14, at = (a, b) => ez(cl((u - a) / (b - a))); { const w = u < .47 ? [-51.5, -172] : [-53, -167.5], dx = w[0] - q.x, dy = w[1] - q.y, d = Math.hypot(dx, dy); p.speed = d > .3 ? 13 : 0; if (d > .3) { const k = Math.min(1, 13 * dt / d); q.x += dx * k; q.y += dy * k; } p.bow = (at(0, .2) - at(.38, .45)) * .42 * (1 - sp.z / 11); }
    /* the palms press the thing from both sides, lift it, carry it and toss it into the suitcase */
    const mid = V(q.x + Math.sin(p.yaw) * A, q.y - Math.cos(p.yaw) * A, 0), up = at(.3, .36), mv = at(.36, .47), W = 6.7; if (u >= .3 && u < .82 && !o.held && !o.fly) o.held = true;
    if (u < .82) { const c = mid.clone().lerp(over, at(.52, .8)).lerp(sp, 1 - mv), z0 = Math.max(1.7, sp.z + 1); side(c, W + 1.6 * (1 - at(.22, .3)), z0 + (1 - at(0, .24)) * 6 + 2.4 * up + (14 - z0 - 2.4) * mv); }
    else { if (o.held) { o.held = false; this.throwTo(o, this.slot(o.i), 1.6, .5); o.fly.drop = 1; C.sfx.pop && this.near(p, 60) && C.sfx.tap(); } side(over, W + 1.8 * at(.82, .9), 14); }
    if (u >= 1) { this.t = 0; this.n++; }
  }
  /* after she has moved: the thing stays exactly between her palms */
  carry(p) { const o = this.wear[this.n]; if (!o || !o.held) return; p.root.updateMatrixWorld(true); const a = p.hands[0].getWorldPosition(V()), b = p.hands[1].getWorldPosition(V()), k = ez(cl((this.t / 2.7 - .36) / .11)); o.m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, Math.max(this.spot(o.i).z * (1 - k), (a.z + b.z) / 2 - 1)); o.m.rotation.set(0, 0, Math.atan2(b.y - a.y, b.x - a.x)); }
  near(p, d = 170) { const r = p.root.position, m = this.C.me; return Math.hypot(r.x - m.x, r.y - m.y) < d && m.x < 132; }
}
