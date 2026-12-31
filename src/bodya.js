/* Бодя, the boss of all spiders (AI Automation in «Happy New Year»). He hangs in his web in the corner above the plant.
   E: he drops on his thread and his own song starts (audio/bodya.mp3, 49.5 s); then he dances to the beat, at 13 s three little spiders come down
   and dance with him, and everybody in the room joins in. F: the song stops, or a pat. */
import * as THREE from 'three';
import { make, mat, G, Limbs } from './mesh.js';
import { moving } from './render.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, S2 = [-1, 1], cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
const HUB = V(124.4, -5.6, 72.5), HOME = V(122, -8, 63.2), BPM = 97.75, LONG = 49.5, LOWZ = 47, SC = 1.25;
const IDLE = ['Я Бодя, бос усіх павуків! 🕷️👑', 'Павутина моя, кімната теж 😎', 'Хто тут бос? Правильно 🕸️', 'Мухи? Ні, я по музиці 🎵'];
const SONG = 'audio/bodya.mp3', INK = '#2a2338';
/* the body looks along −y */
const shape = (q, boss) => { const K = mat(INK, .5), K2 = mat('#3a3150', .5), W = mat('#ffffff', .2, { emit: .4 }), P = mat('#0a0710', .15), GD = mat('#f7cf55', .25, { metal: .5, emit: .45 }), PK = mat('#e98aa8', .6);
  q.se(0, 1.9, .5, 2.15, 2.4, 2, K, 1, 1, 24, 14); q.se(0, -1, .1, 1.7, 1.55, 1.55, K2, 1, 1, 22, 13); for (let i = 0; i < 3; i++) q.torus(0, 1.1 + i * .95, .5, [2.02, 2.16, 1.85][i], .09, mat('#8f6cd0', .6, { emit: .2 }), 'y', 22);
  for (const s of S2) { q.se(s * .72, -2.15, .5, .68, .5, .76, W, 1, 1, 14, 10); q.se(s * .64, -2.58, .42, .3, .16, .38, P, 1, 1, 10, 8); q.ball(s * .55, -2.76, .6, .1, W, 6); q.ball(s * 1.42, -1.75, .95, .26, W, 8); q.ball(s * 1.5, -1.95, .97, .12, P, 6); q.se(s * 1.05, -2.2, -.35, .3, .14, .2, PK, 1, 1, 8, 6); }
  q.tube([[-.55, -2.42, -.5], [0, -2.5, -.78], [.55, -2.42, -.5]], .09, W); for (const s of S2) q.limb([[s * .22, -2.44, -.7], [s * .22, -2.42, -1.02]], [.1, .03], W);
  if (boss) { const c = q.sub(0, -.85, 1.42, { rx: .12 }); c.lathe(0, 0, [[1, 0], [1.08, .55], [.94, .55], [.9, .1]], GD, 20); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI - PI / 2; c.limb([[Math.cos(a) * 1.02, Math.sin(a) * 1.02, .45], [Math.cos(a) * 1.16, Math.sin(a) * 1.16, 1.35]], [.24, .06], GD); c.ball(Math.cos(a) * 1.17, Math.sin(a) * 1.17, 1.42, .16, mat(['#e8414f', '#7bdff2', '#e8414f', '#8fe36a', '#7bdff2'][i], .2, { emit: .3 }), 8); } q.torus(0, -.3, -.35, 1.72, .13, GD, 'y', 24); q.sub(0, -2.25, -1.45).se(0, 0, 0, .34, .1, .34, GD, 1, 1, 12, 8); } };
const strand = (q, a, b, r = .055) => q.tube([a, b], r, mat('#d9d4ea', .6, { emit: .22 }), { seg: 1, ring: 4 });
export class Bodya {
  constructor(C) {
    this.C = C; const { scene, hit, note, sfx } = C; Object.assign(this, { on: false, s: 0, cheer: 0, blink: 0, drop: -9, k: 0, small: 0, pose: 0 });
    /* the web between the two walls */
    const A = [[119, -.5, 78], [114.4, -.5, 71], [116.6, -.5, 63.4], [122.6, -.5, 57], [129.6, -.6, 53.5], [129.6, -7, 57.4], [129.6, -12.6, 64], [129.6, -14.6, 71.6], [129.6, -10, 78], [128.6, -1.6, 80.6]], H = HUB.toArray(), pt = (i, f) => A[i].map((v, j) => H[j] + (v - H[j]) * f); const web = make(q => { A.forEach(a => strand(q, H, a)); for (const f of [.16, .3, .44, .58, .72, .86]) A.forEach((_, i) => { const a = pt(i, f), b = pt((i + 1) % A.length, f), m = a.map((v, j) => (v + b[j]) / 2 + (H[j] - (v + b[j]) / 2) * .09); strand(q, a, m, .04); strand(q, m, b, .04); }); }); web.name = 'павутина'; scene.add(web);
    const thread = () => { const m = make(q => q.cyl(0, 0, 0, 1, .06, mat('#e6e2f2', .6, { emit: .25 }), .06, 5)); scene.add(m); return m; };
    const spider = boss => { const g = new THREE.Group(), b = moving(make(q => shape(q, boss))), L = new Limbs(Array.from({ length: 8 }, () => mat(INK, .5)), 6, 6); g.add(b, L.mesh); g.rotation.order = 'ZXY'; g.rotation.z = -PI / 4; g.scale.setScalar(boss ? SC : .5); g.name = 'павук'; scene.add(moving(g)); return { g, b, L, t: thread(), boss }; };
    this.me = spider(true); this.kids = [[111.4, -8, 58], [115.4, -15.5, 56.5], [125.2, -16.8, 58]].map(([x, y, z], i) => Object.assign(spider(false), { x, y, z, i, top: 83 })); for (const s of this.kids) s.g.visible = s.t.visible = false;
    /* the room plays his song (another player called him) or has changed the music */
    C.onTune(w => { if (w?.k === 'bodya') { if (!this.on) this.enter(w.from); } else if (this.on) { this.on = false; this.drop = -9; } });
    this.box = [117, 127, -13, -3, 58, 69]; const say = this.say = (t, d) => C.say('bodya', t, () => this.me.g.position.clone().add(V(0, 0, 7)), d); let n = 0;
    hit({ box: this.box, name: 'Бодя', reach: 140, e: () => [this.on ? 'ще раз спустися!' : 'покликати', () => { if (this.on) { if (this.s - this.drop > 3) this.drop = this.s; return; } this.start(); }], f: () => [this.on ? 'тихіше, будь ласка' : 'погладити', () => { if (this.on) { this.stop(); say('Гаразд, перерва 😌'); } else { sfx.pop(); this.cheer = 1; say(n++ % 2 ? 'Лоскотно! 🕷️' : IDLE[(n >> 1) % IDLE.length]); C.FX.add('❤️', this.me.g.position.clone().add(V(0, 0, 6)), { size: 3.4, v: V(0, 0, 6) }); } }] });
  }
  start() { const { C } = this; this.on = true; this.s = 0; this.drop = 0; this.told = 0; C.playTape(SONG, .75); this.say('🎵 Бодя', 2.2); }
  /* from second s of the song: at its very start he still drops down */
  enter(s) { Object.assign(this, { on: true, s, drop: s < 1 ? 0 : -99, join: 0, told: s > 40 ? 3 : s > 13 ? 2 : s > 5 ? 1 : 0 }); }
  stop() { this.on = false; this.C.stopTape(SONG); this.drop = -9; }
  /* song time: our own clock, moved forward by the sound whenever that is ahead */
  time(dt) { this.s += dt; const a = this.C.tapeTime(SONG); if (a != null && a > this.s) this.s = a; return this.s; }
  legs(L, wig, up, t, boss) { for (let k = 0; k < 8; k++) { const s = k < 4 ? -1 : 1, j = k % 4, y = [-1.7, -.6, .5, 1.5][j], w = Math.sin(t * 9 + j * 1.7 + s) * wig, hi = j === 0 ? up : j === 1 ? up * .45 : 0, out = [2.7, 3.5, 3.5, 2.8][j], fy = [-2.6, -.9, 1.2, 3][j]; L.set(k, [[s * .9, y * .55 - .3, 0], [s * (out * .72), mix(fy * .7, fy, .3), 1.7 + w * .5 + hi * 1.6], [s * (out + .5), fy, mix(-1.5, 3.9, hi) + w]], [.34, .27, .13]); } L.done(); }
  tick(dt) { const { C } = this, T = C.T(), m = this.me; if (this.on && C.tape() && !C.tape(SONG)) this.stop();   /* another record is on */ if (this.on) this.time(dt); const s = this.s, d = this.on ? s - this.drop : 99; this.cheer = Math.max(0, this.cheer - dt * .8);
    if (this.on) { const say = (k, n, t) => { if (this.told < k) { this.told = k; if (C.P[n] && C.P[n].root.visible && C.me.x < 132) C.say(n, t); } }; if (s > 5) say(1, 'Bohdan', 'Звідки звук? 👀'); if (s > 13) { say(2, 'Ashlyn', 'О, Бодя сьогодні в ударі! 🕺'); } if (s > 14 && !this.join) { this.join = 1; C.party(20); this.say('Мої павучки, до мене! 🕷️🕷️🕷️', 2.4); } if (s > 40) say(3, 'Bohdan', 'А ну злазь! 🧹'); if (s >= LONG) { this.on = false; this.join = 0; this.C.muteTape(SONG); this.bow = T; this.say('Дякую! Ваш бос усіх павуків 👑', 3); C.FX.burst(m.g.position.clone(), ['✨', '⭐', '🎵'], 12); } if (Math.random() < dt * 2.4 && C.me.x < 134) C.FX.add('♪', m.g.position.clone().add(V((Math.random() - .5) * 8, -2, 5)), { size: 3.6, color: ['#7bdff2', '#ffd166', '#ff8fd1'][Math.floor(Math.random() * 3)], v: V(-3, -2, 8), life: 1.8, sway: 5 }); } else this.join = 0;
    /* the dance: down, up to the right, down, up to the left; every fourth bar he shakes his back */
    const b = s * BPM / 60, c = Math.floor(b) % 4, f = b % 1, h = Math.sin(f * PI), tw = Math.floor(b / 16) % 2 === 1 && Math.floor(b) % 16 >= 12, go = this.on ? sm((s - 2.8) / .6) : 0; this.k += (go - this.k) * (1 - Math.exp(-dt * 6)); const k = this.k;
    let z = HOME.z + Math.sin(T * .8) * .5, side = 0, up = 0, spin = 0; if (d < 2.8) { const u = d; z = u < .55 ? mix(HOME.z, LOWZ - 1.4, (u / .55) ** 2) : u < 1.5 ? LOWZ - 1.4 * Math.exp(-(u - .55) * 4) * Math.cos((u - .55) * 13) : mix(LOWZ, HOME.z, sm((u - 1.5) / 1.3)); }
    if (k > .01) { const sq = c === 0 || c === 2; z = mix(z, HOME.z + (tw ? -1.4 : sq ? -2.4 * h : 1.4 * h), k); side = (sq || tw ? 0 : (c === 1 ? 1 : -1) * h * 2.3) * k; up = (sq ? .25 : 1 * h) * k; } const bow = this.bow ? T - this.bow : 9; if (bow < 1.6) spin = Math.sin(bow / 1.6 * PI) * .9;
    const p = m.g.position, r = .7071; p.set(HOME.x + side * r, HOME.y - side * r, z); m.g.rotation.y = -side * .1 + (tw ? Math.sin(T * 26) * .16 * k : 0); m.g.rotation.x = spin - .12 + (tw ? .5 : 0) * k; this.legs(m.L, d < 2.8 ? .55 : .1 + .22 * k + this.cheer * .5, Math.max(up, this.cheer * Math.abs(Math.sin(T * 7)), bow < 1.6 ? .6 : 0), T); this.line(m, HUB.x, HUB.y, HUB.z, 1.9 * SC);
    const B = this.box; B[4] = z - 6; B[5] = z + 6;
    /* the little ones */
    const kt = this.on && s > 13 && s < LONG - .3 ? 1 : 0; this.small = cl(this.small + (kt ? .7 : -.9) * dt); const e = sm(this.small); for (const q of this.kids) { const vis = this.small > 0; q.g.visible = q.t.visible = vis; if (!vis) continue; const o = (b + q.i * .0) % 1, hh = Math.sin(o * PI), sq = c === 0 || c === 2, sd = sq ? 0 : (c === 1 ? 1 : -1) * hh * 1.1 * e; q.g.position.set(q.x + sd * r, q.y - sd * r, mix(q.top - 2, q.z, e) + (sq ? -1.2 : .8) * hh * e); q.g.rotation.y = -sd * .2; this.legs(q.L, .35, sq ? .2 : hh, T + q.i); this.line(q, q.x, q.y, q.top, .9); } }
  line(q, x, y, z, up) { const p = q.g.position, a = V(p.x, p.y, p.z + up), d = V(x, y, z).sub(a), l = d.length(); q.t.position.copy(a); q.t.scale.set(1, 1, l); q.t.quaternion.setFromUnitVectors(V(0, 0, 1), d.normalize()); }
}
