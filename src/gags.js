/* Small jokes round the house. Nothing depends on them and they change nothing else:
   Duck    a rubber duck that watches the player and turns up somewhere else while nobody looks;
   Mouse   a hole in the wall of the kitchen: leave some cheese and step back;
   Plane   a paper plane that really flies, bumps into things and into people;
   Mood    what happens by itself: a staring contest with the cat, sneezing, too much jumping, a long pause, and the last minute of the year.
   This file was put together again from the built game (31.12), so the comments are new and the code is the same. */
import * as THREE from 'three';
import { make, mat, fabric } from './mesh.js';
import { moving } from './render.js';
import { noise, tone } from './audio.js';
import { CAT } from './names.js';
const CELL = 2.5 /* how high a cell of the map of heights is, jump.js */, V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, cl = (v, a, b) => Math.max(a, Math.min(b, v)), sm = u => { u = cl(u, 0, 1); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)], rnd = k => (Math.random() - .5) * k, turns = L => { let i = 0; return () => L[i++ % L.length]; };
const quack = () => { tone(760, .09, 'square', .05, 0, 1500); tone(1500, .15, 'square', .05, .1, 640); };

/* ---------- the duck ---------- */
const SPOTS = [[-328, -112, 26], [-318, -56, 18], [-211, -212, 18], [247, -135.5, 26], [150, -104, 31]];      // x, y and from how high to look for the surface under it
class Duck {
  constructor(G) {
    const { C } = G; Object.assign(this, { G, C, i: -1, far: 0, n: 0, hop: -9 });
    const o = this.o = moving(make(g => {
      const y = mat('#ffd23f', .22), b = mat('#f07a1f', .3), k = mat('#17110f', .1);
      g.se(0, 0, 1.15, 1.7, 1.25, 1.1, y, 1, 1, 22, 14); g.sub(-1.45, 0, 1.75, { ry: .7 }).se(0, 0, 0, .7, .55, .3, y, 1, 1, 10, 7); g.ball(.85, 0, 2.75, .95, y, 18); g.se(1.85, 0, 2.6, .5, .42, .17, b, 1, 1, 12, 7);
      for (const s of [-1, 1]) { g.ball(1.55, s * .42, 3.05, .17, k, 8); g.se(-.15, s * 1.15, 1.3, .85, .22, .55, y, 1, 1, 12, 7); }
    }));
    o.name = 'качечка'; C.scene.add(o);
    const says = turns(['Кря 🦆', '…', 'Я тут завжди була 🦆', 'Не кліпай 👀', 'Пік!']), why = turns(['Вона дивиться. Просто дивиться 👀', 'Качечка знає, скільки знахідок ти знайшла', 'Хіба вона не стояла в іншому місці?..', 'Секретна агентка Кряк. Завдання: стежити 🕶️']);
    C.hit({ box: () => [o.position.x - 2.2, o.position.x + 2.2, o.position.y - 2.2, o.position.y + 2.2, o.position.z, o.position.z + 4], name: 'Качечка', reach: 95,
      e: ['пискнути', () => { this.hop = C.T(); quack(); if (++this.n % 10 === 0) { C.FX.burst(o.position.clone().add(V(0, 0, 4)), ['🦆', '✨'], 14); C.toast('Кря-комбо! Качечка тебе прийняла 🦆👑'); } else this.say(says()); }],
      f: ['ти що тут робиш?', () => { C.sfx.pop(); this.say(why(), 3); }] });
    this.move();
  }
  say(t, d) { const p = this.o.position; this.C.say('gduck', t, () => V(p.x, p.y, p.z + 7), d); }
  /* near the player or in front of them */
  seen(x, y, z) { const { me } = this.C, a = x - me.x, b = y - me.y, d = Math.hypot(a, b); return d < 45 || (-Math.sin(me.yaw) * a + Math.cos(me.yaw) * b) / d > .1; }
  move() { const { C, o } = this, L = SPOTS.map((s, i) => i).filter(i => this.i < 0 /* the very first time: anywhere */ || i !== this.i && !this.seen(...SPOTS[i])); if (!L.length) return; this.to(pick(L)); }
  to(i) { const { C, o } = this, [x, y, h] = SPOTS[i], z = C.jump.under(x, y, h); this.i = i; o.position.set(x, y, z); this.z = z; this.face(1); this.far = 0; }
  face(k) { const { me } = this.C, p = this.o.position, a = Math.atan2(me.y - p.y, me.x - p.x), r = this.o.rotation; r.z += Math.atan2(Math.sin(a - r.z), Math.cos(a - r.z)) * k; }
  tick(dt) {
    const { C, o } = this, p = o.position, seen = this.seen(p.x, p.y, p.z), u = C.T() - this.hop; if (seen) this.far = 0; else { this.face(1); if ((this.far += dt) > 14) this.move(); }      // it turns and moves only while nobody looks
    const h = u < .5 ? Math.sin(u / .5 * PI) : 0; p.z = this.z + 2.2 * h; o.scale.set(1 + .12 * h, 1 + .12 * h, 1 - .2 * Math.sin(Math.min(1, u * 5) * PI));
  }
}

/* ---------- the mouse ---------- */
const HX = -140.7, HY = -152;                                   // the hole: the wall between the kitchen and the main room, on the kitchen side
class Mouse {
  constructor(G) {
    const { C } = G; Object.assign(this, { G, C, k: 0, cheese: null, fed: 0, run: 0, wait: 0 });
    C.scene.add(make(g => { const k = mat('#0d0809', 1), w = mat('#7d4c2f', .5, { kind: 'woodx', scale: 8 }), q = g.sub(HX + .5, HY, 0, { rz: -PI / 2 }), arc = []; for (let i = 0; i <= 12; i++) { const a = PI * i / 12; arc.push([Math.cos(a) * 2.5, -.1, 2 + Math.sin(a) * 2.5]); } q.tube([[2.5, -.1, 0], ...arc, [-2.5, -.1, 0]], .38, w, { seg: 30, ring: 7 }); q.se(0, .35, 2, 2.4, .3, 2.4, k, 1, 1, 20, 12); q.box(-2.4, 2.4, .05, .6, 0, 2, k, .02); }));
    const m = this.m = moving(make(g => {
      const f = mat('#b8aeaa', .9, { emit: .12 }), p = mat('#f0a8b0', .6), k = mat('#140e0e', .08); g.se(-.5, 0, 1, 1.5, .95, .95, f, 1, 1, 18, 11); g.se(.9, 0, 1.25, .9, .72, .7, f, 1, 1, 16, 10); g.ball(1.78, 0, 1.15, .17, p, 8);
      for (const s of [-1, 1]) { g.se(.55, s * .62, 1.95, .16, .5, .5, p, 1, 1, 12, 8); g.ball(1.35, s * .36, 1.5, .13, k, 8); g.ball(.4, s * .5, .15, .2, p, 7); }
      g.tube([[-1.8, 0, .7], [-2.7, .4, .4], [-3.6, -.1, .5], [-4.3, .3, .9]], .12, p, { seg: 18, ring: 6 });
    }));
    m.name = 'мишка'; m.scale.setScalar(1.25); m.rotation.z = PI; C.scene.add(m);
    const hat = this.hat = moving(make(g => { const r = fabric('#c8323f', 2), w = fabric('#fbf4e4', 3); g.lathe(0, 0, [[.55, 0], [.42, .5], [.08, 1.2]], r, 14); g.torus(0, 0, .05, .52, .16, w, 'z', 16); g.ball(0, 0, 1.25, .2, w, 9); })); hat.position.set(.75, 0, 1.85); hat.rotation.y = -.25; hat.visible = false; m.add(hat);
    this.wedge = moving(make(g => { const y = mat('#f6c945', .5), h = mat('#d9a52c', .6), P = [[0, -1, 0], [2, 0, 0], [0, 1, 0], [0, -1, 1.2], [2, 0, 1.2], [0, 1, 1.2]], t = (a, b, c, n) => g.raw([...P[a], ...P[b], ...P[c]], [...n, ...n, ...n], [0, 1, 2], y); t(3, 4, 5, [0, 0, 1]); t(0, 1, 4, [.45, -.9, 0]); t(0, 4, 3, [.45, -.9, 0]); t(1, 2, 5, [.45, .9, 0]); t(1, 5, 4, [.45, .9, 0]); t(2, 0, 3, [-1, 0, 0]); t(2, 3, 5, [-1, 0, 0]); g.ball(.6, 0, 1.18, .22, h, 8); g.ball(1.2, .1, 1.18, .14, h, 8); })); this.wedge.visible = false; C.scene.add(this.wedge);
    C.hit({ box: [HX - 3, HX + 1.4, HY - 3.4, HY + 3.4, 0, 5.4], name: 'Мишача нірка', reach: 90,
      e: () => this.cheese ? ['мишка соромиться…', () => { }] : ['лишити сир', () => { this.cheese = 1; this.wait = 0; this.wedge.visible = true; this.wedge.position.set(HX - 7, HY, .1); C.sfx.pop(); C.toast('Сир на місці. Відійди на кілька кроків і дивись 🧀'); }],
      f: ['пошкребти', () => { noise(.3, .12, 'highpass', 3000, 1); C.after(.6, () => { this.pii(); C.say('gmouse', pick(['Пі? 🐭', 'Зайнято! 🐭', 'Пароль? 🧀']), () => V(HX - 2, HY, 8)); }); }] });
  }
  pii() { tone(3100, .07, 'sine', .05, 0, 3700); tone(3500, .09, 'sine', .05, .1, 2900); }
  /* k: how far it is out of the hole; run: 0 … 1 there and back for the cheese */
  tick(dt) {
    const { C, m } = this, d = Math.hypot(C.me.x - HX, C.me.y - HY), calm = d > 34 && !this.G.someone(HX - 7, HY, 16), out = calm && d < 130 ? 1 : 0;
    if (this.run) {
      this.run += dt / 2.6; const u = this.run;
      if (!calm && u < .45) { this.run = 0; this.k = 0; }
      else if (u >= 1) { this.run = 0; this.k = 0; this.cheese = null; this.wedge.visible = false; this.fed++; this.pii(); C.say('gmouse', ['Пі-пі! 🧀💛', 'Ням! Ще! 🐭', 'Пі! (кланяється) 🎩'][Math.min(2, this.fed - 1)], () => V(HX - 2, HY, 8)); if (this.fed === 3) { this.hat.visible = true; C.after(1.2, () => { C.sfx.chime(); C.toast('Мишка вдягла святкову шапочку. Ви тепер друзі 🐭🎅'); }); } }
      else { const k = u < .4 ? sm(u / .4) : u < .52 ? 1 : 1 - sm((u - .52) / .48), x = HX - .6 - 3.4 * k; m.position.set(x, HY, Math.abs(Math.sin(u * 50)) * .18 * (u < .4 || u > .52 ? 1 : 0)); m.rotation.z = u < .52 ? PI : PI - PI * sm((u - .52) / .1); if (u > .52) this.wedge.position.set(x + (m.rotation.z < .5 ? 2 : -3), HY, .5); this.k = k; }
    } else { if (this.cheese && calm && (this.wait += dt) > 1.6) { this.run = 1e-6; this.pii(); } this.k += (out - this.k) * (1 - Math.exp(-dt * (out ? 1.6 : 14))); m.rotation.z = PI; m.position.set(HX + 2.6 - 3.2 * this.k + Math.sin(C.T() * 7) * .04, HY, 0); }
    m.visible = this.k > .03 || !!this.run;
  }
}

/* ---------- the paper plane ---------- */
const ROOMS = [[-127, 127, -281, -5, 86], [140, 332, -281, -98, 86], [126, 141, -262, -206, 56], [-327, -141, -218, -50, 86], [-142, -126, -129, -99, 56]], HOME = [47, -44, 27];      // where it may fly: the main room, the poker room, the arch, the kitchen, the kitchen door
class Plane {
  constructor(G) {
    const { C } = G; Object.assign(this, { G, C, fly: false, v: V(0, 0, 0), t: 0, rest: 0 });
    const o = this.o = moving(make(g => {
      const w = mat('#fbf7ec', .8), b = mat('#c9d8ea', .8), tri = (p, q, r, m) => { const n = V(...q).sub(V(...p)).cross(V(...r).sub(V(...p))).normalize(); g.raw([...p, ...q, ...r], [n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z], [0, 1, 2], m); g.raw([...p, ...r, ...q], [-n.x, -n.y, -n.z, -n.x, -n.y, -n.z, -n.x, -n.y, -n.z], [0, 1, 2], m); };
      for (const s of [-1, 1]) { tri([3.4, 0, .75], [-2.6, s * .22, .85], [-2.6, s * 2.5, 1.15], w); tri([3.4, 0, .75], [-2.6, 0, 0], [-2.6, s * .22, .85], b); }
    }));
    o.name = 'літачок'; o.rotation.order = 'ZYX'; C.scene.add(o); this.home();
    C.hit({ box: () => [o.position.x - 3, o.position.x + 3, o.position.y - 3, o.position.y + 3, o.position.z - .4, o.position.z + 2.4], name: 'Паперовий літачок', reach: 95, when: () => !this.fly, e: ['запустити', () => this.go()],
      f: ['розгорнути', () => { noise(.3, .12, 'highpass', 2600, 1); C.toast(pick(['Усередині: «Привіт! Лети далі ✈️»', 'Це ж учорашній звіт! 😄', 'Малюнок: такса-пілот 🐶✈️', '«Хто впіймає, миє чашки» ☕'])); }] });
  }
  home() { const [x, y, z] = HOME; this.o.position.set(x, y, this.C.jump.under(x, y, z) + .1); this.o.rotation.set(0, 0, -.6); this.fly = false; this.away = 0; }
  /* the top of whatever stands at this spot between two heights, 0 = nothing */
  column(x, y, lo, hi) { const { jump } = this.C, i = jump.cell(x, y), n = jump.top.length / jump.roof.length; for (let k = Math.min(n - 1, Math.floor(hi / CELL)); k >= Math.max(0, Math.floor(lo / CELL)); k--) { const t = jump.top[i * n + k], z = (k + (t - 1) / 254) * CELL; if (t && z >= lo && z <= hi) return z; } return 0; }
  inn(x, y, z) { return ROOMS.some(r => x > r[0] && x < r[1] && y > r[2] && y < r[3] && z < r[4]); }
  go(at /* the pose of another player who launched it */) {
    const { C, o } = this, me = at ? { x: at[0], y: at[1], z: at[2], yaw: at[3], pitch: at[4] } : C.me, c = Math.cos(cl(me.pitch, -.5, .7)), a = me.yaw; if (!this.inn(me.x, me.y, 30)) return;
    o.position.set(me.x - Math.sin(a) * 5, me.y + Math.cos(a) * 5, me.z - 1); if (!this.inn(o.position.x, o.position.y, 30)) o.position.set(me.x, me.y, me.z - 1);
    this.v.set(-Math.sin(a) * c * 88, Math.cos(a) * c * 88, Math.sin(cl(me.pitch, -.5, .7)) * 88 + 9); this.turn = rnd(.7); this.t = 0; this.fly = true; this.hitWho = null; this.theirs = !!at; this.from = [me.x, me.y]; C.sfx.swoosh();
  }
  tick(dt) {
    const { C, o, v } = this, p = o.position; if (!this.fly) { if (this.away && (this.away += dt) > 150) this.home(); return; } this.t += dt;
    const s0 = Math.hypot(v.x, v.y), a = Math.atan2(v.y, v.x) + (this.drop ? 0 : this.turn * dt), s = this.drop ? s0 : s0 * Math.exp(-dt * .38); v.x = Math.cos(a) * s; v.y = Math.sin(a) * s; v.z += (-34 + (this.drop ? 0 : Math.min(30, s * .4)) - v.z * .55) * dt;
    const x = p.x + v.x * dt, y = p.y + v.y * dt, z = p.z + v.z * dt; if (!this.inn(x, y, Math.min(z, 85)) || this.column(x, y, p.z + .6, p.z + 2.6) > 0) { if (!this.drop) { noise(.05, .16, 'bandpass', 1600, 1); this.drop = 1; } v.x *= -.18; v.y *= -.18; } else { p.x = x; p.y = y; }
    const top = this.column(p.x, p.y, 0, p.z + .6); p.z = Math.min(85, z);
    if (!this.hitWho && this.t > .15) for (const n in C.P) { const q = C.P[n]; if (!q || !q.root.visible) continue; const r = q.root.position; if (Math.hypot(r.x - p.x, r.y - p.y) < 7 && p.z < r.z + 34) { this.hitWho = n; this.drop = 1; v.x *= -.15; v.y *= -.15; C.sfx.pat(); if (q.nick) { q.eng = C.T() + 3; C.say(n, pick(['Ай! Хто це запустив? 😄', 'Прилетіла пошта! ✈️', 'Диспетчер, у нас посадка на мене 😅'])); } else C.say(n, n === 'cat' ? 'Мяв?! ✈️' : 'Гав! ✈️'); break; } }
    const g = Math.max(C.floorZ(p.x, p.y), top); if (v.z < 0 && p.z <= g + .15) { p.z = g + .1; o.rotation.set(0, 0, o.rotation.z); this.fly = false; this.drop = 0; this.away = 1e-6; noise(.12, .08, 'highpass', 2400, 1); const d = Math.hypot(p.x - this.from[0], p.y - this.from[1]) / 18, T = C.things; if (d > 1 && !this.theirs) C.toast(`Політ: ${d.toFixed(1)} м ✈️` + (T.record('plane', +d.toFixed(1)) ? ' Рекорд! 🏆' : '')); return; }
    if (this.t > 12) return this.home(); if (this.drop) o.rotation.x += dt * 3; else { o.rotation.z = a; o.rotation.y = -Math.atan2(v.z, s); o.rotation.x = -this.turn * .6 + Math.sin(this.t * 5) * .08; }
  }
}

/* ---------- what happens by itself ---------- */
class Mood {
  constructor(G) { Object.assign(this, { G, C: G.C, stare: 0, calm: 0, still: 0, sneeze: 90 + Math.random() * 90, jumps: [], air: false, count: null }); this.now = () => new Date(); }      // now(): a test puts its own clock here
  people(r) { return this.C.things.near(r); }
  tick(dt) { if (!this.C.playing()) return; this.look(dt); this.idle(dt); this.hop(); this.year(); if ((this.sneeze -= dt) < 0) { this.sneeze = 150 + Math.random() * 150; this.achoo(); } }
  /* who looks away first: the cat on the window sill */
  look(dt) {
    const { C } = this, { me, P } = C, T = C.T(), cat = P.cat; if (T < this.calm || !cat.root.visible || me.y > 0) return; const p = cat.root.position, a = p.x - me.x, b = p.y - me.y, d = Math.hypot(a, b), sill = cat.on === 'sill' && !cat.jump;
    if (!(sill && d < 62 && (-Math.sin(me.yaw) * a + Math.cos(me.yaw) * b) / d > .985 && Math.abs(Math.atan2(p.z + 7 - me.z, d) - me.pitch) < .16)) { if (this.stare > 4 && sill) { C.toast(`Ти відвела погляд. ${CAT.short} переміг 😼`); this.calm = T + 60; } this.stare = 0; return; }
    const was = this.stare; this.stare += dt; cat.wake = Math.max(cat.wake || 0, T + 2); if (was <= 4 && this.stare > 4) C.toast(`Гляділки з ${CAT.short}ом! Не відводь очей 👀`);
    if (this.stare > 11) { this.stare = 0; this.calm = T + 90; if (Math.random() < .4) { C.sfx.chime(); C.say('cat', 'Мр-р… (позіхнув) 🥱'); C.toast(`${CAT.short} кліпнув першим. Ти перемогла! 🏆`); C.FX.burst(V(p.x, p.y, p.z + 14), ['✨', '🏆'], 8); } else { C.sfx.meow(); C.say('cat', 'Мяу. (Ти кліпнула) 😼'); } }
  }
  idle(dt) {
    const { C } = this, { me } = C, k = [me.x, me.y, me.yaw, me.pitch].map(v => v.toFixed(2)).join(); if (k !== this.key || me.seat) { this.key = k; this.still = 0; return; }
    const was = this.still; this.still += dt; if (was < 50 && this.still >= 50) { const q = this.people(150)[0]; if (q) { q[2].eng = C.T() + 4; q[2].wave(2); C.say(q[1], pick(['Ти там не заснула? 👀', 'Земля викликає! 📡', 'Вона завантажується… ⏳'])); } else C.toast('Z-z-z… Кім теж так уміє 😸'); }
  }
  /* nine jumps in 14 seconds */
  hop() { const { C } = this, air = !!C.jump.air, T = C.T(); if (air && !this.air) { this.jumps = this.jumps.filter(t => T - t < 14); this.jumps.push(T); if (this.jumps.length === 9) { this.jumps = []; C.after(.7, () => { C.sfx.knock(); C.toast('Знизу постукали шваброю: «Ми тут взагалі-то штангу тримаємо!» 🧹'); }); } } this.air = air; }
  achoo() {
    const L = this.people(150).filter(([, , p]) => p.speed < 2); if (!L.length) return; const [, n, p] = pick(L), { C } = this; C.say(n, 'А… а-а… апчхи! 🤧'); C.after(.5, () => { noise(.22, .2, 'bandpass', 1500, 1); C.FX.add('puff', p.headPos(), { size: 3, a: .25, v: V(0, 0, 3), life: .8, grow: 2 }); });
    L.filter(q => q[1] !== n).slice(0, 3).forEach((q, i) => C.after(1.5 + i * .5, () => C.say(q[1], ['Будьмо здорові! 💛', 'На здоровʼя!', 'І я зараз… ні, минулося 😅'][i])));
  }
  /* the last minute of 31 December by the player's own clock, and midnight */
  year() {
    const d = this.now(); if (d.getMonth() === 11 && d.getDate() === 31 && d.getHours() === 23 && d.getMinutes() === 59) { const n = 60 - d.getSeconds(); if (n !== this.count) { this.count = n; if (n === 60) this.C.toast('Остання хвилина року! Збирай усіх 🥂'); if (n <= 10) { this.C.toast(`${n}…`); tone(n === 1 ? 1046 : 784, .14, 'triangle', .14); } } return; }
    if (this.count != null) {
      const { C } = this; this.count = null; if (d.getMonth() || d.getDate() !== 1) return; C.sfx.bells(); C.dance(); C.st.weather = 2; C.toast(`З Новим ${d.getFullYear()} роком! 🎆🎄`);
      for (let i = 0; i < 12; i++) C.after(i * .5, () => { C.FX.burst(V(C.me.x + rnd(110), C.me.y + rnd(110), 48 + Math.random() * 22), pick([['🎆', '✨'], ['🎉', '⭐'], ['❄️', '💛']]), 10); noise(.3, .12, 'lowpass', 300, 1); });
      this.people(400).slice(0, 6).forEach(([, n], i) => C.after(1 + i * .7, () => C.say(n, pick(['З Новим роком! 🎄', 'Ура-а-а! 🥂', 'Щастя всім! 💛', 'Обіймаю всіх! 🤗']))));
    }
  }
}

export class Gags {
  constructor(C) { this.C = C; this.duck = new Duck(this); this.mouse = new Mouse(this); this.plane = new Plane(this); this.mood = new Mood(this); }
  /* is anybody of the house within r of this spot */
  someone(x, y, r) { for (const n in this.C.P) { const p = this.C.P[n]; if (p && p.root.visible && Math.hypot(p.root.position.x - x, p.root.position.y - y) < r) return true; } return false; }
  tick(dt) { this.duck.tick(dt); this.mouse.tick(dt); this.plane.tick(dt); this.mood.tick(dt); }
}
