/* Food for the pets: three bowls by the entrance, each with a name, and three sacks in the wardrobe.
   E on a bowl: somebody goes to the wardrobe, takes the right sack, carries it here, pours, and puts the sack back. The player can do the same: take a sack, pour, bring it back.
   The food falls into the bowl and the bowl fills up; then the one whose bowl it is comes and eats, and the bowl gets empty again. The cat really comes down from his window for it (cat.js). */
import * as THREE from 'three';
import { make, mat, LIGHT } from './mesh.js';
import { canvasTex } from './fx.js';
import { moving } from './render.js';
import { relight } from './zone.js';
import { SCALE } from './people.js';
import { ARNI, DOG, CAT } from './names.js';
import { FULL } from './hand.js';
import { circles } from './crowd.js';
import { clear, pocket } from './nav.js';
import { toSofa, toFloor, fromFloor, FLOOR, EAT, STAND } from './cat.js';
import { MP } from './multi/hook.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u, pick = a => a[Math.floor(Math.random() * a.length)];
const Y = -270, POUR = 2.8, TILT = 2.05, LOW = .8, TOP = 3.1;                                    // the line of the bowls, how long the food runs, how far the sack tips, the level of the food in an empty and in a full bowl
const NICK = { Ashlyn: 'Ashlyn', Teresa: 'Teresa', Lisa: 'Lisa', Daimon: 'Daimon', Ave: 'Ave' };
/* who, x, the bowl, the food, whose name, the size of the sack (wardrobe.js), who is asked first; at = how far from the bowl the eater stands */
const PETS = [
  { k: 'gsd', x: 47, c: '#d2303f', f: '#8a5a34', name: ARNI, gen: ARNI, lines: [ARNI], s: 1.18, own: 'Ashlyn', at: 20.5, eat: .72, call: 'Арні, обід! 🍖', yum: 'Гав! Смакота! 🍖' },
  { k: 'pup', x: 65, c: '#3f78d8', f: '#a06a3a', name: DOG.nom, gen: DOG.gen, lines: [DOG.nom], s: .86, own: 'Teresa', at: 18.5, eat: .72, call: DOG.nom + ', їсти! 🐶', yum: 'Гав! Ням-ням! 🐾' },
  { k: 'cat', x: 83, c: '#8a5aa8', f: '#b5713c', name: CAT.nom, gen: CAT.gen, lines: ['Кім', 'Кіцунагі'], s: .6, own: 'Teresa', at: 14.8, eat: 1, call: 'Кім, кіс-кіс-кіс! 🐟', yum: 'Мур-р-р, рибка! 🐟' }];

export class Feed {
  constructor(C) { this.C = C; this.job = null; this.mine = null; this.kib = []; this.cat = { ph: '' }; C.feeder = this; C.N.bowls.removeFromParent(); this.bowls(); this.grains(); this.hits(); }

  /* ---------- the bowls ---------- */
  bowls() {
    const { C } = this, INK = '#4a2438', put = o => { o.noShadow = true; C.scene.add(o); return o; };
    const text = (x, t, cx, cy, size, w) => { x.font = `700 ${size}px Rubik,sans-serif`; const m = x.measureText(t).width; if (m > w) x.font = `700 ${size * w / m}px Rubik,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, cx, cy); };
    /* one mat under all three, with the names to read from above */
    const W = 57, H = 23, px = 18, rug = put(new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.paint(canvasTex(W * px, H * px, (x, w, h) => { x.fillStyle = '#6d4358'; x.beginPath(); x.roundRect(0, 0, w, h, 34); x.fill(); x.strokeStyle = '#e9cfa6'; x.lineWidth = 5; x.beginPath(); x.roundRect(13, 13, w - 26, h - 26, 24); x.stroke(); x.fillStyle = '#fff1d8'; PETS.forEach((p, i) => { const cx = w / 2 - (i - 1) * 18 * px; p.lines.length > 1 ? (text(x, p.lines[0], cx, h * .755, 58, 290), text(x, p.lines[1], cx, h * .885, 58, 290)) : text(x, p.lines[0], cx, h * .82, 84, 290); }); }))));
    rug.rotation.z = PI; rug.position.set(65, Y + 2, .32);
    this.bowl = PETS.map((p, i) => {
      const o = moving(make(g => g.lathe(p.x, Y, [[5.7, 0], [5.6, .5], [4.9, 3.5], [4.65, 3.75], [4.4, 3.5], [3.8, LOW - .1], [0, LOW - .1]], mat(p.c, .3), 36))); o.name = 'миска ' + p.k; o.position.z = .34; C.scene.add(o);
      /* the name on the bowl itself */
      const R0 = 5.68, R1 = 4.98, ARC = 1.9, tag = put(new THREE.Mesh(new THREE.CylinderGeometry(R1, R0, 2.7, 24, 1, true, -ARC / 2, ARC), this.paint(canvasTex(512, 132, (x, w, h) => { x.fillStyle = '#fff4e0'; x.beginPath(); x.roundRect(0, 8, w, h - 16, 40); x.fill(); x.fillStyle = INK; text(x, p.name, w / 2, h * .54, 84, w * .88); })))); tag.geometry.rotateX(PI / 2); tag.rotation.z = PI; tag.position.set(p.x, Y, 2.36);
      /* the food: a heap that rises and gets wider with the bowl */
      const food = moving(make(g => { const M = mat(p.f, .9, { kind: 'noise', scale: 5, bump: .7 }), N = mat(p.f, .85), D = mat('#5e3a20', .9); g.se(0, 0, -.5, 3.95, 3.95, .85, M, 1, 1, 30, 10); let s = 7 + i; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let n = 0; n < 95; n++) { const a = n * 2.4, q = 3.75 * Math.sqrt((n + .5) / 95), z = -.5 + .85 * Math.sqrt(1 - (q / 3.98) ** 2); g.se(q * Math.cos(a), q * Math.sin(a), z, .42 + r() * .12, .3 + r() * .12, .26, n % 4 ? N : D, 1, 1, 7, 5); } })); food.visible = false; food.noShadow = true; food.position.set(p.x, Y, LOW); C.scene.add(food);
      return { ...p, i, o, food, lvl: 0, stand: [p.x, Y + p.at], here: false };
    });
  }
  /* paper and prints take no light of their own: they are as bright as the room is (tick) */
  paint(map) { const m = new THREE.MeshBasicMaterial({ map, transparent: true, color: '#8d8390' }); (this.prints = this.prints || []).push(m); return m; }
  level(b, v) { b.lvl = cl(v); b.food.visible = b.lvl > .015; const u = b.lvl, k = mix(.84, 1.06, u) * mix(.55, 1, sm(u / .22)); b.food.scale.set(k, k, mix(.5, 1.25, u)); b.food.position.z = mix(LOW + .45, TOP + .7, u); }

  /* ---------- what a click does ---------- */
  hits() {
    const { C } = this;
    for (const b of this.bowl) C.hit({ box: [b.x - 6.5, b.x + 6.5, Y - 6.5, Y + 8, 0, 6], name: 'Миска: ' + b.name, reach: 80, e: () => {
      const m = this.mine; if (m) return m.pour ? ['сиплеться…', () => { }] : m.i !== b.i ? ['це чужий корм', () => { C.sfx.click(); C.toast(`У мішку корм ${this.bowl[m.i].gen}, а миска ${b.gen} 🙂`); }] : b.lvl > .9 ? ['миска вже повна', () => C.toast('Більше не влізе 😄')] : ['насипати корму', () => this.tip(b)];
      if (b.lvl > .9) return ['миска повна', () => { C.sfx.kibble(); C.toast('Повна по вінця! 😋'); }];
      if (this.job) return this.job.b === b ? ['корм уже несуть', () => C.toast(`${NICK[this.job.n]} уже займається 🐾`)] : ['зачекати', () => C.toast(`${NICK[this.job.n]} ще носить корм ${this.job.b.gen}. Наступна миска ця 🐾`)];
      return ['насипати корму', () => this.ask(b)]; },
      f: () => this.mine || this.job || b.lvl > .9 ? null : ['насиплю сама', () => C.toast(`Мішок «${b.name}» стоїть у гардеробній, двері ліворуч від входу 🧥`)] });
    C.hand.hits(() => !!this.mine && !this.mine.pour && !C.me.on, '', () => ['куди це?', () => C.toast(`Насип у миску ${this.bowl[this.mine.i].gen}: вона стоїть біля вхідних дверей 🐾`)], () => ['віднести мішок на місце', () => this.back()]);
  }
  /* E and F on a sack in the wardrobe */
  sack(i, rustle) { const { C } = this, b = this.bowl[i], m = this.mine;
    if (m) return { e: m.i === i && !m.pour ? ['поставити мішок на місце', () => this.back()] : ['спершу поверни той мішок', () => C.toast(FULL)], f: null };
    if (this.job && this.job.gone && this.job.b === b) return { e: ['мішок зараз носять', () => C.toast(`${NICK[this.job.n]} насипає корм 🐾`)], f: null };
    return { e: ['взяти мішок', () => this.take(b)], f: rustle }; }

  /* ---------- the player with a sack ---------- */
  copy(b) { const r = C_food(this.C, b).clone(); r.visible = true; r.position.set(0, 0, 0); r.rotation.set(0, 0, 0); relight(r, null); r.traverse(q => { q.noShadow = true; }); return r; }
  hide(b, on) { C_food(this.C, b).visible = !on; }
  take(b) { const { C } = this; if (!C.hand.free()) return; if (this.job && this.job.b === b) return void C.toast(`${NICK[this.job.n]} уже йде по цей мішок 🐾`); const o = new THREE.Group(), q = this.copy(b); q.position.z = -9 * b.s; o.add(q); o.traverse(e => e.layers.enable(6)); C.cam.add(o); this.hide(b, true); C.sfx.kibble(); this.mine = { i: b.i, o, t: 0, tilt: 0, drop: () => this.back(true) }; C.hand.set(this.mine); this.hold(0); }
  back(quiet) { const { C } = this, m = this.mine; if (!m) return; const b = this.bowl[m.i], near = C.wardrobe.inside(); m.o.removeFromParent(); this.mine = null; C.hand.clear(m); this.hide(b, false); if (quiet) return; C.sfx.thud(); C.toast(near ? 'Мішок знову на місці 👌' : 'Мішок повернувся в гардеробну 👌'); }
  tip(b) { const m = this.mine; if (!m || m.pour) return; m.pour = b; m.t = 0; m.from = b.lvl; }
  hold(dt) { const { C } = this, m = this.mine, b = this.bowl[m.i], s = Math.min(1, C.cam.aspect / 1.4), k = .62 / Math.sqrt(b.s); m.t += dt; { const inn = C.wardrobe.inside(); if (inn !== m.inn) { m.inn = inn; relight(m.o, inn ? C.wardrobe.z : null); } } C.cam.updateMatrixWorld(true); if (m.pour) { const u = m.t, near = Math.hypot(C.me.x - b.x, C.me.y - Y) < 62; m.tilt = sm(u / .5) * (1 - sm((u - .5 - POUR) / .5)); if (u > .5 && u < .5 + POUR) { if (!near) m.t = .5 + POUR; else this.run(b, dt, m.from, (u - .5) / POUR, m.o.children[0].localToWorld(V(0, -.6, 18.6 * b.s)), .6); } if (u > 1 + POUR) { m.pour = null; m.tilt = 0; if (b.lvl > .9) { this.done(b); C.toast('Готово! Тепер мішок треба віднести назад 🧥'); } } }
    const T = C.T(), u = m.tilt; m.o.scale.setScalar(k); m.o.position.set(mix(6.6 * s, (3.4 + 1.7 * b.s) * s, u), mix(-6.4, -.4, u) + Math.sin(C.me.bob) * .16, mix(-15, -17, u)); m.o.rotation.set(-PI / 2 + .12 - u * 1.95 + (u > .9 ? Math.sin(T * 23) * .03 : 0), mix(-.12, 0, u), mix(-.35, .32, u)); }

  /* ---------- somebody else does it ---------- */
  /* the owner first, then whoever of the five has nothing important to do */
  who(b) { const { C } = this, g = C.guests, ok = n => { const a = g.A[n], p = C.P[n], w = C.wardrobe.show; return !(MULTI && MP.gone(n)) && p.root.visible && !p.gl && !C.walk.W[n] && !(a && (a.walk || a.walkIt || a.lift || a.mode === 'act' || a.arrive || !['home', 'ward', 'fan'].includes(a.dest) && a.mode !== 'leave')) && !(n === 'Teresa' && (C.pillow.on || C.P.Teresa.s === 'caught')) && !(w && w.n === n) && !(p.root.position.y > 400) && !Object.values(C.walk.dogs).some(d => d.n === n && ['come', 'here'].includes(d.ph)); }; const L = ['Ashlyn', 'Teresa', 'Ave', 'Lisa', 'Daimon'].filter(ok); return L.includes(b.own) ? b.own : pick(L); }
  ask(b) { const { C } = this, g = C.guests, n = this.who(b); if (C.st.power < .5) return void C.toast('Спершу світло, потім обід 🔦'); if (!n) return void C.toast('Усі зайняті. Мішок у гардеробній, можна насипати самій 🧥'); const it = { feed: b, r: C_food(C, b), side: 's' }; C.wardrobe.call(n, 'walk', it); const a = g.A[n]; if (!a || a.walkIt !== it) return; this.job = { n, a, b, it, p: a.p, ph: 'come', t: 0 }; }
  /* he stands at the sacks (wardrobe.js, pose) */
  begin(a, it) { const j = this.job; if (!j || j.a !== a || j.it !== it) { a.mode = 'leave'; a.path = null; return; } a.walk = 1; a.feed = 1; a.mode = 'act'; a.act = dt => this.act(j, dt); this.to(j, 'take'); this.C.guests.draw(); }
  to(j, ph, x, y) { Object.assign(j, { ph, t: 0, did: 0, still: 0, best: 1e9 }); if (x != null) { j.goal = [x, y]; this.C.setTrail(j.p, x, y); } }
  /* the sack in both arms, upright; it tips round the line between the palms */
  give(j) { const { p, b } = j, h = 19 * b.s, k = Math.min(1, 17 / h) / SCALE, o = j.load = new THREE.Group(), q = this.copy(b), up = .42 * h * k, deep = 3.9 * b.s * k, wide = 6.5 * b.s * k; q.scale.setScalar(k); q.position.z = -up; o.add(q); o.position.set(0, -(4.7 + deep), 5.6); o.rotation.x = 0; const lit = p.inW ? this.C.wardrobe.z : null; relight(o, lit); p.b.add(o); p.grip = [wide * .97, 4.7 + deep * .9, 5.3]; j.mouth = (h * k - up) * SCALE; j.arm = (4.7 + deep) * SCALE; this.hide(b, true); j.gone = 1; }
  drop(j) { if (j.load) { j.load.removeFromParent(); j.load = null; } j.p.grip = null; if (j.gone) { this.hide(j.b, false); j.gone = 0; } }
  finish(j) { const { a, p } = j, g = this.C.guests; this.drop(j); this.job = null; p.reach = [null, null]; p.setPose('rest', ''); p.trail = null; p.fixed = 0; a.walk = a.feed = 0; a.act = null; if (g.A[j.n] === a && a.mode === 'act') { a.mode = 'leave'; a.path = null; a.near = false; g.draw(); } }
  act(j, dt) {
    const { C } = this, { a, p, b } = j, T = C.T(), r = p.root.position, pos = j.it.r.position; p.hold(null); if (p.gl) return; if ((p.eng || 0) > T && j.ph !== 'pour') { p.speed = 0; p.yawTo = C.faceMe(p); return; } j.t += dt;
    const face = (x, y) => { p.yawTo = Math.atan2(x - r.x, -(y - r.y)); }, stand = () => { p.speed = 0; p.trail = null; p.setPose(j.load ? 'sack' : 'rest', ''); }, first = f => { if (!j.did) { j.did = 1; f(); } };
    const walk = sp => { p.setPose(j.load ? 'sack' : 'rest', ''); C.guests.sorry(a, p, r, dt); const end = C.follow(p, sp, dt), left = Math.hypot(r.x - j.goal[0], r.y - j.goal[1]); if (left < j.best - 1) { j.best = left; j.still = 0; } else j.still += dt; return end || j.still > 9 && left < 5; };
    if (j.t > 60) return this.finish(j);                                                       // something went wrong: the sack goes back to its place
    if (j.ph === 'take') { stand(); face(pos.x, pos.y); const z = 13 * b.s, w = 5 * b.s; p.reach = j.t > .3 && j.t < 1.3 ? [V(pos.x + w, pos.y + 4.4 * b.s, z), V(pos.x - w, pos.y + 4.4 * b.s, z)] : [null, null]; if (j.t > 1.3) { this.give(j); if (C.wardrobe.inside() || C.wardrobe.open) C.sfx.kibble(); C.say(j.n, pick([`Корм ${b.gen}, є! 🐾`, 'Важкенький! Несу-несу 💪'])); this.to(j, 'bring', b.x, Y + j.arm + j.mouth * Math.sin(TILT)); } return; }
    if (j.ph === 'bring') { this.yield(p, ...j.goal, 0); if (walk(32)) this.to(j, 'pour'); return; }
    if (j.ph === 'pour') { stand(); face(b.x, Y); const off = Math.abs(Math.atan2(Math.sin(p.yaw - p.yawTo), Math.cos(p.yaw - p.yawTo))); if (!j.did) { if (off > .06 && j.t < 2) return; j.did = 1; j.t = 0; j.from = b.lvl; } const u = j.t - .7; j.load.rotation.x = TILT * sm(j.t / .7) * (1 - sm((u - POUR) / .6)) + (u > 0 && u < POUR ? Math.sin(T * 23) * .035 : 0);
      if (u > 0 && u < POUR) { p.root.updateMatrixWorld(true); const q = j.load.children[0], m = q.localToWorld(V(0, -.6, 18.6 * b.s)); this.run(b, dt, j.from, u / POUR, m, 1); }
      if (u > POUR + .7) { j.load.rotation.x = 0; if (this.heard()) C.sfx.chime(); C.say(j.n, b.call); this.done(b); this.to(j, 'back', ...C.wardrobe.near(pos.x, pos.y + 13, null, 0)); } return; }
    if (j.ph === 'back') { if (walk(34)) this.to(j, 'put'); return; }
    if (j.ph === 'put') { stand(); face(pos.x, pos.y); if (j.t > .9) first(() => { this.drop(j); if (C.wardrobe.inside() || C.wardrobe.open) C.sfx.thud(); }); if (j.t > 1.7) this.finish(j); }
  }
  heard() { const { me } = this.C; return me.y < 5 && me.y > -300 && me.x < 200 && me.x > -200 && !me.up; }
  done(b) { b.fresh = this.C.T() + 1.2; this.C.FX.burst(V(b.x, Y, 9), ['✨'], 5); }

  /* ---------- the food in the air ---------- */
  grains() { const n = 90, g = new THREE.SphereGeometry(.4, 7, 5).scale(1.15, .85, .7), o = this.air = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: .9 }), n); o.frustumCulled = false; o.noShadow = true; o.count = 0; o.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); this.C.scene.add(o); this.dum = new THREE.Object3D(); this.tone = new THREE.Color(); this.acc = 0; }
  /* one moment of pouring: u = 0 … 1 of it is done, m = where the mouth of the sack is */
  run(b, dt, from, u, m, w) { this.level(b, mix(from, 1, sm(u))); this.acc += dt * 46; while (this.acc > 1) { this.acc--; if (this.kib.length > 88) break; const land = 2.6, p = V(m.x + (Math.random() - .5) * 3.4 * w * Math.min(1, b.s + .2), m.y + (Math.random() - .5) * 1.2, m.z - Math.random()), a = Math.random() * 2 * PI, q = Math.sqrt(Math.random()) * land, f = Math.max(.1, Math.sqrt(Math.max(.2, p.z - 3) * 2 / 150)); this.kib.push({ p, v: V((b.x + Math.cos(a) * q - p.x) / f, (Y + Math.sin(a) * q - p.y) / f, 0), b, r: Math.random() * 6 }); }
    if ((this.snd = (this.snd || 0) - dt) < 0) { this.snd = .5; if (this.heard()) this.C.sfx.kibble(); } }
  fall(dt) { const L = this.kib, o = this.air; if (!L.length && !o.count) return; for (let i = L.length - 1; i >= 0; i--) { const k = L[i]; k.v.z -= 150 * dt; k.p.addScaledVector(k.v, dt); k.r += dt * 9; if (k.p.z < k.b.food.position.z + .3) L.splice(i, 1); } o.count = L.length; L.forEach((k, i) => { this.dum.position.copy(k.p); this.dum.rotation.set(k.r, k.r * .7, k.r * .3); this.dum.updateMatrix(); o.setMatrixAt(i, this.dum.matrix); o.setColorAt(i, this.tone.set(k.b.f)); }); o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true; }

  /* ---------- those who eat ---------- */
  /* nobody is pouring into the bowl */
  clear(b) { return !(this.job && this.job.b === b && ['bring', 'pour'].includes(this.job.ph)) && !(this.mine && this.mine.pour); }
  /* p is almost at x, y, where it will stand looking along a, and the player stands right there: she steps back and lets it by. Never while she walks, jumps or pours */
  yield(p, x, y, a) {
    const { me } = this.C, r = p.root.position; if (me.seat || me.ride || me.hop || me.up || me.z > 34 || this.mine && this.mine.pour || Math.hypot(me.vx, me.vy) > 8 || Math.hypot(r.x - x, r.y - y) > 75 || !this.C.playing()) return;
    const L = circles(p.key, p, x, y, a), far = (u, v) => Math.min(...L.map(([m, n, q]) => Math.hypot(u - m, v - n) - q - 4.5)); if (far(me.x, me.y) > 5) return;
    /* a straight way back into the room, only then to a side; not through anybody */
    const x0 = me.x, y0 = me.y, by = (o, u, v) => { const k = cl(((o.x - x0) * (u - x0) + (o.y - y0) * (v - y0)) / ((u - x0) ** 2 + (v - y0) ** 2 || 1)); return Math.hypot(o.x - x0 - (u - x0) * k, o.y - y0 - (v - y0) * k); };
    const all = Object.values(this.C.P).filter(q => q.root.visible && q.root.parent && q.root.position.z < 9).map(q => q.root.position), find = back => pocket(x0, y0, (u, v, end) => !end || (!back || v - y0 > Math.abs(u - x0)) && far(u, v) > 8 && clear(x0, y0, u, v, 4) && all.every(o => Math.hypot(o.x - u, o.y - v) > 13 && by(o, u, v) > Math.min(10, Math.hypot(o.x - x0, o.y - y0) - .5)), 5), to = find(true) || find(false); if (!to || Math.hypot(to[0] - x0, to[1] - y0) > 45) return;
    const d = Math.max(.4, Math.hypot(to[0] - x0, to[1] - y0) / 34); let t = 0; me.vx = me.vy = 0; me.ride = dt => { t = Math.min(1, t + dt / d); const k = sm(t); me.x = mix(x0, to[0], k); me.y = mix(y0, to[1], k); if (t === 1) me.ride = null; }; me.ride.soft = 1;   /* only a step: what she holds stays in her hands */
  }
  hungry(b) { return b.lvl > .3 && this.C.T() > (b.fresh || 0) && this.C.playing(); }
  munch(b, p, dt) { const { C } = this; if (!b.said) { b.said = 1; if (this.heard()) C.say(b.k, b.yum); } this.level(b, b.lvl - dt / 13); if ((b.crunch = (b.crunch || 0) - dt) < 0) { b.crunch = .75 + Math.random() * .5; if (this.heard() && Math.hypot(C.me.x - b.x, C.me.y - Y) < 130) C.sfx.crunch(); if (Math.random() < .3) C.FX.add('❤️', p.headPos().add(V(0, 0, 9)), { size: 3, v: V(0, 0, 8) }); } if (b.lvl > .015) return false; this.level(b, 0); return true; }
  /* the dogs are led here by walk.js (d.ph === 'eat') */
  start(b) { const { C } = this, d = C.walk.dogs[b.k], p = d.p, o = C.P.Teresa, T = C.T(); if (d.ph && d.ph !== 'nap' || C.walk.W[d.n] || !p.root.visible || C.floors.yard.pairs[b.k]) return; if (b.k === 'gsd' ? C.boneBusy() || p.trick > T : C.pillow.on || !C.guests.free('Teresa') && o.s === 'caught') return;
    d.ph = 'eat'; d.bed = null; d.t = 0; b.said = 0; p.home = false; p.way = p.trail = p.aside = null; if (b.k === 'pup' && !C.guests.free('Teresa') && (o.s === 'chase' || o.s === 'back')) { o.s = 'home'; o.t = 0; o.way = o.trail = null; o.there = false; } C.sfx.bark(b.k === 'gsd' ? 1 : 1.25); }
  dog(d, dt) { const { C } = this, b = this.bowl.find(q => q.k === d.k), p = d.p, r = p.root.position; const end = () => { p.eat = 0; d.ph = 'go'; d.next = C.T() + 60; p.happy = C.T() + 3; }; p.set('run'); d.t += dt;
    if (!p.eat) { if (d.t > 40 || b.lvl < .05) return end(); this.yield(p, ...b.stand, -PI / 2); if (!C.trek(p, ...b.stand, 62, dt)) return; }
    p.speed = 0; p.yawTo = -PI / 2; if (!this.clear(b) && !p.eat) return; if (Math.abs(Math.atan2(Math.sin(p.yaw + PI / 2), Math.cos(p.yaw + PI / 2))) > .15) return; p.happy = 0; p.eat = b.eat; r.x += (b.stand[0] - r.x) * Math.min(1, dt * 4); r.y += (b.stand[1] - r.y) * Math.min(1, dt * 4); if (this.munch(b, p, dt)) end(); }
  /* the cat: window, sofa, floor, bowl, and the same way back */
  pet(dt) {
    const { C } = this, K = this.cat, b = this.bowl[2], c = C.P.cat, g = c.rig, T = C.T(), busy = C.claws.on || C.claws.ask || C.claws.sewing || C.bird.s || C.pillow.on || C.st.dark > .5, thump = () => this.heard() && C.sfx.land(), go = L => { c.jump = { list: L, i: 0, t: null }; };
    const taken = (x, y, R) => !C.me.up && Math.hypot(C.me.x - x, C.me.y - y) < R || Object.values(C.P).some(p => p !== c && p.root.visible && p.root.parent && Math.hypot(p.root.position.x - x, p.root.position.y - y) < R), open = () => { if (C.st.curt) { C.st.curt = 0; C.sfx.swoosh(); } return C.st.curtK < .08; };
    if (!K.ph) { if (!this.hungry(b) || c.jump || busy || (MULTI && MP.cat()) || c.on === 'sofa' && c.want || taken(-34, -48, 15) || taken(FLOOR.x, FLOOR.y, 15) || !open()) return; g.eyes = 1; g.calm = 0; b.said = 0; K.ph = 'down'; K.t = 0; const to = V(FLOOR.x, FLOOR.y, C.floorZ(FLOOR.x, FLOOR.y)); if (this.heard()) C.sfx.meow(); go([...(c.on === 'sill' ? toSofa(c, thump) : []), ...toFloor(c, to, thump), { d: .01, on() { c.on = 'floor'; g.floor = undefined; } }]); return; }
    if (c.jump) return; K.t += dt; const next = ph => { K.ph = ph; K.t = 0; c.way = c.trail = c.aside = null; };
    if (K.ph === 'down') return next('go');
    if (K.ph === 'go') { g.goal = STAND; g.rate = 9; if (b.lvl < .05 || K.t > 45) return next('home'); this.yield(c, ...b.stand, -PI / 2); if (this.clear(b) ? C.trek(c, ...b.stand, 30, dt) : (c.speed = 0, false)) { c.speed = 0; next('eat'); } return; }
    if (K.ph === 'eat') { c.speed = 0; c.yawTo = -PI / 2; if (K.t < .5) return; g.goal = EAT; g.rate = 7; g.nibble = 1; if (this.munch(b, c, dt)) { g.goal = STAND; g.nibble = 0; if (this.heard()) C.sfx.purr(); C.say('cat', 'Мур-р-р. Дякую 🧡'); next('home'); } return; }
    if (K.ph === 'home') { g.goal = STAND; g.nibble = 0; if (K.t < .7) return; if (C.trek(c, FLOOR.x, FLOOR.y, 30, dt)) { c.speed = 0; next('up'); } return; }
    if (K.ph === 'up') { c.speed = 0; if (busy || taken(-34, -48, 15) || taken(FLOOR.x, FLOOR.y - 1, 9)) return; go([...fromFloor(c, thump), { d: .01, on() { c.on = 'sofa'; } }]); K.ph = 'jump'; return; }
    K.ph = '';
  }
  tick(dt) {
    const { C } = this, j = this.job; if (this.mine) this.hold(dt); this.fall(dt);
    if (j) { const a = C.guests.A[j.n]; if (a !== j.a || (j.ph === 'come' ? a.walkIt !== j.it || (j.t += dt) > 90 : a.mode !== 'act')) { if (j.ph === 'come') { if (a === j.a && a.walkIt === j.it) { a.walkIt = null; a.mode = 'leave'; a.path = null; } this.job = null; } else this.finish(j); } }
    for (const b of this.bowl) if (b.k !== 'cat' && this.hungry(b) && this.clear(b)) this.start(b); this.pet(dt);
    const c = LIGHT.base.value, k = Math.min(1, .06 + (c.r + c.g + c.b) / 3 * 1.5); for (const m of this.prints) m.color.setRGB(k, k * .97, k * .95);
  }
}
const C_food = (C, b) => C.wardrobe.food[b.i];
