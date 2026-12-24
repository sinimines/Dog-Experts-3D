/* The coffee corner of the library: the player makes the coffee. A cup from the left goes into the machine, coffee runs into it, then the cup can be taken, drunk in three sips, given to somebody and put back.
   In the baked room the machine is a closed box with a flat dark panel and the three cups are one mesh with the worktop. Here they are taken out of that mesh (as the old bowl in sink.js) and live ones stand in the same places.
   If the room is ever baked again without them, nothing is found to cut and all of this still fits. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { canvasTex } from './fx.js';
import { moving } from './render.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, Y0 = 715, cl = v => Math.max(0, Math.min(1, v)), sm = u => u * u * (3 - 2 * u), pick = a => a[Math.floor(Math.random() * a.length)];
const X = 301, TOP = 17.8, SPOT = V(X, Y0 + 10, TOP + 1.36), SPOUT = TOP + 6.2;                                 // the middle of the machine, the worktop, where the cup stands under the spout, the end of the spout
const HAND = V(4.6, -3.7, -9), SMALL = .8, FILL = 3.4, WARM = .9, LAST = 4.6, SIPS = 3;                           // the cup in the hand of the player; seconds: until the coffee runs, how long it runs … all together
const big = s => s[0].toUpperCase() + s.slice(1);
const CUPS = [[315, '#f1ece2', 'Біла чашка'], [319.4, '#4f8a8a', 'Бірюзова чашка'], [323.8, '#d0a04e', 'Гірчична чашка']];
const DRINKS = [['еспресо', '#3a2012', .5], ['капучино', '#ecd9ba', 1], ['лате', '#dcbb8c', 1], ['флет-вайт', '#cfa673', .9]];   // name, colour on top, how full
const YUM = ['Бадьорості прибуло ⚡', 'Тепло аж до п’ят 🥰', 'Тепер можна й попрацювати 💻'], THANKS = ['Ммм, дякую! ☕', 'Те, що треба! 🥰', 'Ти чудо! 💛'];
const WHO = { Daimon: 'Даймон', Teresa: 'Оля', Ashlyn: 'Ешлін', Ave: 'Соня', Lisa: 'Ліза' };
const inside = 1.02, full = 2.62;                                                                               // the bottom of the cup inside and the level of a full one
const shell = c => q => q.lathe(0, 0, [[.95, 0], [1.4, .5], [1.6, 1.4], [1.62, 3], [1.42, 3], [1.36, 1.3], [1.2, inside - .02]], mat(c, .28), 30);
/* what is seen from above: coffee, on milk a paw */
const face = (c, milk) => q => { q.cyl(0, 0, -.03, .02, 1.37, mat(c, .3), 1.37, 28); if (!milk) { q.torus(0, 0, .02, 1.26, .07, mat('#8a5a2c', .4), 'z', 28); return; } const W = mat('#fffaf0', .4); q.se(0, -.28, .03, .42, .34, .03, W, 1, 1, 16, 6); for (const [x, y] of [[-.52, .16], [-.19, .42], [.19, .42], [.52, .16]]) q.se(x, y, .03, .15, .2, .03, W, 1, 1, 10, 6); };
const machine = q => {
  const P = mat('#c9748c', .25), K = mat('#1b1820', .35), S = mat('#c9ccd4', .22, { metal: .6 }), D = mat('#26242a', .5);
  q.box(-7, 7, 2, 6.8, TOP, 30, P, 1.1); q.box(-7, 7, 2, 12.4, TOP + 7.8, 30.2, P, 1.2); for (const s of [-1, 1]) q.box(s > 0 ? 5.8 : -7, s > 0 ? 7 : -5.8, 3, 11.8, TOP, TOP + 9, P, .5);
  q.box(-6, 6, 6.5, 7, TOP + 1, TOP + 8.2, K, .1); q.box(-6.4, 6.4, 5, 13, TOP, TOP + 1, S, .3); q.box(-4.4, 4.4, 7.4, 12.4, TOP + .96, TOP + 1.06, D, .04); for (let i = 0; i < 9; i++) q.box(-4 + i, -3.75 + i, 7.6, 12.2, TOP + 1.04, TOP + 1.34, S, .05);
  q.cyl(0, 10, SPOUT + .9, TOP + 8, 1.5, S, 1.7, 26); for (const s of [-1, 1]) q.tube([[s * .3, 10, SPOUT + 1.1], [s * .55, 10, SPOUT + .6], [s * .55, 10, SPOUT]], .26, S);
  q.box(-5.2, 5.2, 12.2, 12.55, TOP + 8.8, TOP + 11.5, K, .12);
};
export class Coffee {
  constructor(L) {
    const { C } = L; Object.assign(this, { L, C, kind: 1, held: null, inn: null, t: -1, puff: 0, sip: -1, at: -9 }); this.cut(L.z.N.ucoffee);
    L.put(moving(make(machine)), X); this.faces = DRINKS.map(([, c], i) => make(face(c, i > 0)).geometry);
    this.cups = CUPS.map(([x, c, name]) => { const o = moving(make(shell(c))), f = moving(make(face('#3a2012'))); f.visible = false; o.add(f); o.name = 'чашка'; const k = { o, f, name, lvl: 0, kind: 0, home: V(x, Y0 + 6, TOP), where: 'home' }; L.put(o, x, 6, TOP); o.rotation.z = (x * 7) % 3;
      C.hit({ box: [x - 2, x + 2, Y0 + 4, Y0 + 8, TOP, TOP + 3.4], name, when: () => !this.held && k.where === 'home', e: () => [k.lvl > 0 ? 'взяти каву' : 'взяти чашку', () => this.take(k)] }); return k; });
    /* two threads of coffee, the picture on the front and the button */
    const jm = this.jm = new THREE.MeshBasicMaterial({ color: '#4a2a16' }); this.jets = [-1, 1].map(s => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.13, .09, 1, 7).rotateX(PI / 2), jm); o.visible = false; return L.put(o, X + s * .55, 10, SPOUT); });
    this.pic = canvasTex(512, 132, () => { }); this.pm = new THREE.MeshBasicMaterial({ map: this.pic }); this.pm.userData.dim = 1; { const g = new THREE.Group(), p = new THREE.Mesh(new THREE.PlaneGeometry(8.1, 2.1), this.pm); p.rotation.x = PI / 2; g.rotation.z = PI; g.add(p); L.put(g, X + .9, 12.6, TOP + 10.15); }
    this.led = L.put(new THREE.Mesh(new THREE.SphereGeometry(.62, 18, 12), new THREE.MeshBasicMaterial()), X - 4.2, 12.5, TOP + 10.15); this.hits();
  }
  /* out of the baked mesh: every triangle that lies wholly in the box of the old machine or in that of the old cups. What lies flat on the level of the worktop is the worktop itself and stays */
  cut(o) {
    if (!o) return; const g = o.geometry, P = g.attributes.position.array, I = g.index.array, keep = [], IN = [[293.8, 308.2, 1.8, 13, 17.7, 30.2], [313.2, 325.6, 4.2, 7.8, 17.7, 21]], inn = (i, b) => { const x = P[i * 3], y = P[i * 3 + 1] - Y0, z = P[i * 3 + 2]; return x > b[0] && x < b[1] && y > b[2] && y < b[3] && z > b[4] && z < b[5]; };
    const flat = v => [0, 1, 2].every(k => P[I[v + k] * 3 + 2] < TOP + .05);
    for (let v = 0; v < I.length; v += 3) if (flat(v) || !IN.some(b => inn(I[v], b) && inn(I[v + 1], b) && inn(I[v + 2], b))) keep.push(I[v], I[v + 1], I[v + 2]); this.removed = (I.length - keep.length) / 3; g.setIndex(new THREE.BufferAttribute(new Uint32Array(keep), 1));
  }
  get busy() { return this.t >= 0; } get here() { return this.C.st.floor === 1; }
  say(t, d) { this.C.say('cof', t, () => V(X, Y0 + 9, TOP + 17), d); }
  hits() {
    const { C } = this, { sfx, me } = C, box = [X - 7, X + 7, Y0 + 1, Y0 + 13, TOP, TOP + 13];
    C.hit({ box, name: 'Кавомашина', e: () => { const h = this.held, k = this.inn;
      if (this.busy) return ['вариться…', () => { }];
      if (h) return k ? ['спершу звільни руки', () => C.toast('У машині вже стоїть чашка ☕')] : h.lvl > 0 ? ['спершу допий каву', () => C.toast('У чашці ще є кава ☕')] : ['поставити чашку', () => this.insert()];
      if (!k) return ['зробити каву', () => { sfx.click(); this.say('Спершу візьми чашку зліва ☕'); }];
      return k.lvl > 0 ? ['забрати каву', () => this.take(k)] : ['запустити: ' + DRINKS[this.kind][0], () => this.start()]; },
      f: () => this.busy || this.inn && this.inn.lvl > 0 || this.held && this.held.lvl > 0 ? null : ['інша кава: ' + DRINKS[(this.kind + 1) % 4][0], () => { this.kind = (this.kind + 1) % 4; sfx.click(); }] });
    C.hit({ box: [313, 326, Y0 + 3.6, Y0 + 9, TOP - .4, TOP + 4], name: 'Місце для чашок', when: () => !!this.held, e: ['поставити чашку', () => { sfx.glass(); this.home(this.held); }] });
    /* a cup in the hand: E and F work wherever nothing else is aimed at */
    C.hit({ zone: '*', low: 1, reach: 1e4, when: () => !!this.held && !me.on && !this.held.move, box: () => [me.x - 9, me.x + 9, me.y - 9, me.y + 9, me.z - 60, me.z + 60], get name() { return ''; }, e: () => this.held.lvl > 0 ? ['зробити ковток', () => this.drink()] : ['віднести чашку на столик', () => { sfx.glass(); this.home(this.held); }], f: () => { const n = this.held.lvl > 0 && this.sip < 0 && this.near(); return n ? ['пригостити: ' + (WHO[n] || C.P[n].nick || n), () => this.treat(n)] : null; } });
  }
  /* a cup flies to a new place: into the hand (the camera) or somewhere in the room */
  go(k, to, where, d = .4) { const o = k.o, hand = where === 'hand'; (hand ? this.C.cam : this.L.g).attach(o); o.traverse(q => { if (hand) q.layers.enable(6); else q.layers.disable(6); }); k.where = where; k.move = { t: 0, d, p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.x, to, q1: new THREE.Quaternion().setFromEuler(hand ? new THREE.Euler(-PI / 2 + .3, 0, 0) : new THREE.Euler(0, 0, 0)), s1: hand ? SMALL : 1 }; }
  take(k) { const { C } = this; if (this.held || this.busy) return; if (C.kitchen.meal.carry || C.wardrobe.hold) return C.toast('Спершу звільни руки 🙌'); C.sfx.glass(); if (this.inn === k) this.inn = null; this.held = k; this.go(k, HAND, 'hand'); }
  insert() { const k = this.held; this.held = null; this.sip = -1; this.inn = k; this.C.sfx.glass(); this.go(k, SPOT, 'machine'); }
  /* back on the worktop. From another floor or room it is simply there again */
  home(k) { if (this.held === k) this.held = null; this.sip = -1; this.go(k, k.home, 'home', .5); if (!this.here) { k.move.t = 9; this.fly(0); } }
  start() { const { C } = this; if (this.busy || !this.inn || this.inn.move) return; if (C.st.power < .5) { C.sfx.click(); return C.toast('Без струму не працює 🔦'); } this.t = 0; this.inn.kind = this.kind; this.inn.f.geometry = this.faces[this.kind]; C.sfx.click(); C.noise2(WARM, .12, 'bandpass', 1500, .7); C.tone(140, WARM, 'sawtooth', .022, 0, 170); }
  drink() { if (this.sip >= 0) return; this.sip = 0; this.gulp = 0; }
  near() { const { C } = this, { me } = C; let b = null, bd = 60; for (const [n, p] of Object.entries(C.P)) { if (p.S || !p.root.visible || !p.root.parent || n === 'Courier') continue; const r = p.root.position, d = Math.hypot(r.x - me.x, r.y - me.y); if (d < bd && Math.abs(r.z - (me.z - 36)) < 30 && C.doors.sees(me.x, me.y, r.x, r.y)) { bd = d; b = n; } } return b; }
  treat(n) { const { C } = this, k = this.held, p = C.P[n], latte = DRINKS[k.kind][0] === 'лате'; k.lvl = 0; this.home(k); C.sfx.glass(); p.eng = C.T() + 3; p.wave && p.wave(1.6); if (n === 'Daimon' && latte) p.angry = false; C.say(n, n === 'Daimon' && latte ? 'Оце — лате! Нарешті! 😍' : pick(THANKS), null, 3.4); C.FX.add('❤️', p.headPos().add(V(0, 0, 9)), { size: 4.5, v: V(0, 0, 7) }); }
  fly(dt) { for (const k of this.cups) { const m = k.move; if (!m) continue; m.t += dt; const u = sm(cl(m.t / m.d)); k.o.position.lerpVectors(m.p, m.to, u); if (k.where !== 'hand') k.o.position.z += Math.sin(u * PI) * 1.6 * (k.where === 'home' ? 1 : 0); k.o.quaternion.slerpQuaternions(m.q, m.q1, u); k.o.scale.setScalar(m.s + (m.s1 - m.s) * u); if (u >= 1) k.move = null; } }
  steam(p, v, size, a, life, g = 0) { this.C.FX.add('puff', p, { size, a, v, life, grow: 1.6, g }); }
  brew(dt) {
    const { C } = this, k = this.inn, t0 = this.t, t = this.t += dt, u = cl((t - WARM) / FILL), was = s => t0 < s && t >= s; if (was(WARM) && this.here) { C.noise2(FILL, .05, 'bandpass', 700, 2, 0, 1100); C.tone(92, FILL, 'sawtooth', .016); }
    k.lvl = u * DRINKS[k.kind][2]; this.level(k); for (const j of this.jets) { j.visible = u > 0 && u < 1; const z = SPOT.z + inside + (full - inside) * k.lvl; j.position.z = (SPOUT + z) / 2; j.scale.z = Math.max(.1, SPOUT - z); }
    if (t < LAST) return; this.t = -1; k.n = SIPS; this.at = C.T(); if (this.here) { C.sfx.chime(); this.say(`${big(DRINKS[k.kind][0])}: готово ☕`); }
  }
  level(k) { k.f.visible = k.lvl > .01; k.f.position.z = inside + (full - inside) * k.lvl; k.f.scale.set(.9 + .1 * k.lvl, .9 + .1 * k.lvl, 1); }
  /* up to the mouth, tilted, back down */
  sipping(dt) { const { C } = this, k = this.held, t = this.sip += dt, u = t < .5 ? sm(t / .5) : t < 1.1 ? 1 : 1 - sm(cl((t - 1.1) / .5)); k.o.position.set(HAND.x * (1 - .93 * u), HAND.y + 1.1 * u, HAND.z + 2.6 * u); k.o.rotation.set(-PI / 2 + .3 + .62 * u, 0, 0);
    if (!this.gulp && t > .6) { this.gulp = 1; C.noise2(.32, .06, 'bandpass', 900, 3, 0, 1900); k.lvl = k.n > 1 ? k.lvl * (k.n - 1) / k.n : 0; k.n--; this.level(k); }
    if (t < 1.6) return; this.sip = -1; if (k.lvl > 0) return; C.cheer(); C.toast(`Ммм, ${DRINKS[k.kind][0]}! ` + pick(YUM)); }
  screen() { const k = this.inn, s = this.busy ? 'Вариться…' : k && k.lvl > 0 ? 'Готово ☕' : k ? big(DRINKS[this.kind][0]) : 'Постав чашку', u = this.busy ? Math.round(cl(this.t / LAST) * 40) : -1, key = s + u; if (key === this.key) return; this.key = key; const x = this.pic.userData.c.getContext('2d'); x.fillStyle = '#1d1a2a'; x.fillRect(0, 0, 512, 132); x.fillStyle = '#ffe2ec'; x.font = '600 58px Rubik,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 256, u < 0 ? 70 : 52, 480); if (u >= 0) { x.fillStyle = '#4a3a4a'; x.fillRect(56, 100, 400, 12); x.fillStyle = '#ff9ab8'; x.fillRect(56, 100, u * 10, 12); } this.pic.needsUpdate = true; }
  tick(dt) {
    const { C } = this, T = C.T(); this.fly(dt); if (this.busy) this.brew(dt); const h = this.held; if (h && !h.move && this.sip < 0) { h.o.position.set(HAND.x + Math.sin(T * 1.7) * .04, HAND.y + Math.sin(C.me.bob) * .1, HAND.z); h.o.rotation.set(-PI / 2 + .3, 0, 0); } if (h && this.sip >= 0) this.sipping(dt);
    /* the hands are needed for something else, the player went home, or walked away with an empty cup */
    if (this.held && (!C.playing() || C.kitchen.meal.carry || C.wardrobe.hold)) { this.held.lvl = 0; this.level(this.held); this.home(this.held); } else if (this.held && this.held.lvl <= 0 && !this.here && this.sip < 0) { this.home(this.held); C.toast('Чашка повернулася на столик ☕'); }
    if ((this.puff -= dt) < 0) { this.puff = .3; const k = this.held; if (k && k.lvl > 0 && !k.move && this.sip < 0) { const p = k.o.getWorldPosition(V()); this.steam(p.add(V(0, 0, 2.2)), V(0, 0, 1.6), .9, .1, 1.1); } if (this.here) { const c = this.inn; if (c && c.lvl > .1) { const hot = this.busy ? 1 : Math.max(.45, 1 - (T - this.at) / 40); this.steam(V(X + (Math.random() - .5) * 1.4, Y0 + 11, SPOT.z + 3.5), V((Math.random() - .5) * .6, 4.2, 1.2), 1.2, .12 * hot, 1.9, -4.5); } for (const q of this.cups) if (q.where === 'home' && q.lvl > 0 && !q.move) this.steam(q.home.clone().add(V(0, 0, 3.4)), V(0, 0, 2.6), 1, .09, 1.4); } }
    if (!this.here) return; this.screen(); const p = C.st.power, on = this.inn && !this.busy && !(this.inn.lvl > 0); this.pm.color.setScalar(.03 + .9 * p); this.jm.color.set('#4a2a16').multiplyScalar(.25 + .75 * p); this.led.material.color.set(this.busy ? '#ff9a4a' : this.inn && this.inn.lvl > 0 ? '#7dffb0' : on ? '#ff7fa8' : '#6a4a58').multiplyScalar(.08 + p * (on ? 1.15 + .35 * Math.sin(T * 5) : this.busy ? 1.3 : .9));
  }
}
