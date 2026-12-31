/* The printer on the low cabinet. The baked body stays. It hums, a sheet comes out of the front slot in jerks, about every fifth one jams. A finished sheet is taken into the hand (it can be read),
   hung on the wall by the door (three places, a fourth replaces the oldest), looked at, taken down, or crumpled. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { canvasTex } from './fx.js';
import { moving } from './render.js';
import { inHand, flight, fly, side, V } from './hand.js';
export const WALL_SLOTS = { SLOTS: [182, 192, 202], SZ: 45, WALL: 170.75 };
const PI = Math.PI, Y0 = 715, cl = v => Math.max(0, Math.min(1, v)), pick = a => a[Math.floor(Math.random() * a.length)];
const { SLOTS, SZ, WALL } = WALL_SLOTS, X = 264, FRONT = 160.4, Z = 17.75, W = 7.6, H = 10.1, HAND = V(3.3, -.8, -11.5), HROT = [.05, -.12, 0], TIME = 3.2;
/* ---------- what is printed: 384 × 512 ---------- */
const text = (x, s, y, size, col = '#3a2c40', weight = 600) => { x.fillStyle = col; x.font = `${weight} ${size}px Rubik,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 192, y, 350); };
const paw = (x, a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b + r * .35, r * .62, r * .52, 0, 0, 7); x.fill(); for (const [u, v] of [[-.8, -.3], [-.3, -.78], [.3, -.78], [.8, -.3]]) { x.beginPath(); x.ellipse(a + u * r, b + v * r, r * .24, r * .3, u * .4, 0, 7); x.fill(); } };
export const PRINTS = [
  ['Диплом «Найкращому песику»', x => { x.strokeStyle = '#c99a3a'; x.lineWidth = 12; x.strokeRect(18, 18, 348, 476); x.lineWidth = 3; x.strokeRect(34, 34, 316, 444); text(x, 'ДИПЛОМ', 100, 64, '#8a3a5a', 700); text(x, 'нагороджується', 165, 28); text(x, 'Найкращому песику', 215, 31, '#3a2c40', 700); text(x, 'за відмінне виляння хвостом', 266, 21); text(x, 'і чесні очі біля столу', 298, 25); paw(x, 192, 385, 46, '#c99a3a'); text(x, 'Комісія з чухання за вухом', 452, 22, '#6a5a70'); }],
  ['Портрет песика', (x, img) => { x.fillStyle = '#3a2c40'; x.fillRect(28, 28, 328, 376); if (img && img.width) { const k = Math.max(312 / img.width, 360 / img.height); x.drawImage(img, (img.width - 312 / k) / 2, (img.height - 360 / k) / 2, 312 / k, 360 / k, 36, 36, 312, 360); } else paw(x, 192, 216, 90, '#f3e6d0'); text(x, 'Хороший хлопчик', 448, 34, '#3a2c40', 700); }],
  ['Графік «гав за тиждень»', x => { text(x, '«Гав» за тиждень', 58, 38, '#8a3a5a', 700); x.fillStyle = '#3a2c40'; x.fillRect(46, 396, 300, 4); x.fillRect(46, 110, 4, 290); [['Пн', 3], ['Вт', 4], ['Ср', 2], ['Чт', 5], ['Пт', 9], ['Сб', 7], ['Нд', 1]].forEach(([d, v], i) => { x.fillStyle = ['#ff8cc4', '#7bb8d8', '#ffb35c', '#8fd07a'][i % 4]; x.fillRect(62 + i * 40, 396 - v * 30, 28, v * 30); x.fillStyle = '#3a2c40'; x.font = '600 22px Rubik,sans-serif'; x.textAlign = 'center'; x.fillText(d, 76 + i * 40, 422); x.fillText(v, 76 + i * 40, 380 - v * 30); }); text(x, 'П’ятниця: прийшов кур’єр', 470, 25); }],
  ['Оголошення «Загубилась шкарпетка»', x => { text(x, 'ЗАГУБИЛАСЬ', 62, 46, '#b0324a', 700); text(x, 'ШКАРПЕТКА', 112, 46, '#b0324a', 700); x.save(); x.translate(192, 250); x.fillStyle = '#4f8a8a'; x.beginPath(); x.moveTo(-40, -90); x.lineTo(30, -90); x.lineTo(30, 10); x.quadraticCurveTo(95, 30, 80, 70); x.quadraticCurveTo(50, 105, -20, 60); x.quadraticCurveTo(-42, 45, -40, 10); x.fill(); x.fillStyle = '#ffd166'; for (const y of [-72, -44]) x.fillRect(-40, y, 70, 13); x.restore(); text(x, 'Ліва. Дуже тепла.', 388, 30); text(x, 'Останній раз бачили', 428, 26); text(x, 'у зубах у когось пухнастого', 462, 26); }],
  ['Листівка з Новим роком', x => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#1d2a5a'); g.addColorStop(1, '#5a4a8a'); x.fillStyle = g; x.fillRect(0, 0, 384, 512); x.fillStyle = '#fff'; for (let i = 0; i < 60; i++) x.fillRect((i * 97) % 384, (i * 53) % 460, 3, 3); x.fillStyle = '#3f8a5a'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(192, 130 + i * 55); x.lineTo(110 - i * 22, 230 + i * 62); x.lineTo(274 + i * 22, 230 + i * 62); x.fill(); } x.fillStyle = '#6a4030'; x.fillRect(178, 354, 28, 34); for (const [a, b] of [[170, 215], [215, 255], [160, 300], [230, 330], [192, 180]]) { x.fillStyle = '#ffd166'; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); } text(x, 'З Новим роком!', 68, 46, '#fff0c8', 700); text(x, 'Тепла, світла й смачного', 430, 28, '#fff'); text(x, 'команді й усім хвостикам', 466, 28, '#fff'); }]];
export class Printer {
  constructor(L) {
    const { C } = L; Object.assign(this, { L, C, s: 'idle', t: 0, n: 0, jamAt: 3 + Math.floor(Math.random() * 3), held: null, look: null, hung: [null, null, null], order: [], gone: [], last: -1 });
    this.led = L.put(new THREE.Mesh(new THREE.SphereGeometry(.42, 12, 8), new THREE.MeshBasicMaterial()), 269, FRONT - .1, 19.2); this.led.material.userData.free = 1;
    this.slot = L.put(new THREE.Mesh(new THREE.PlaneGeometry(8.6, .55), new THREE.MeshBasicMaterial({ color: '#17151d' })), X, FRONT - .12, Z + .25); this.slot.rotation.x = PI / 2;
    this.wad = L.put(moving(make(q => { const P = mat('#f1ece2', .8); for (let i = 0; i < 9; i++) q.sub(-3 + i * .75, (i % 3) * .35 - .3, (i * 5 % 4) * .28, { rz: i * 1.9, ry: (i % 2 ? .6 : -.5), rx: i % 3 * .4 }).box(-.9, .9, -.8, .8, -.06, .06, P, .03); })), X, FRONT - .9, Z + .2); this.wad.visible = false;
    this.hits();
  }
  get here() { return this.C.st.floor === 1; }
  say(t, d) { this.C.say('prn', t, () => V(X, Y0 + 158, 27), d); }
  hits() {
    const { C } = this, B = (x0, x1, y0, y1, z0, z1) => [x0, x1, y0 + Y0, y1 + Y0, z0, z1], body = B(255, 273, 159, 170, 15, 22);
    C.hit({ box: body, name: 'Принтер', when: () => this.s !== 'jam', e: () => this.s === 'print' ? ['друкує…', () => { }] : this.s === 'ready' ? ['взяти аркуш', () => this.take()] : ['надрукувати', () => this.print()] });
    /* these two work without power too, so they have their own names */
    C.hit({ box: body, also: [B(259, 269, 150, 160, 16, 19)], name: 'Зім’ятий папір', when: () => this.s === 'jam', e: ['витягти зім’ятий папір', () => this.unjam()] });
    C.hit({ box: B(259.5, 268.5, 150, 160.4, 16.4, 19), name: 'Аркуш', when: () => this.s === 'ready', e: ['взяти аркуш', () => this.take()] });
    C.hand.hits(() => !!this.held && !C.me.on && !this.m, '', ['зім’яти й викинути', () => this.crumple()]);
    SLOTS.forEach((x, i) => { const box = B(x - 4.6, x + 4.6, 169, 171, SZ - 6, SZ + 6);
      C.hit({ box, name: 'Стіна для аркушів', reach: 100, when: () => !!this.held && !this.m, e: () => [this.hung.every(Boolean) ? 'повісити замість найстарішого' : 'повісити на стіну', () => this.hang(i)] });
      C.hit({ box, name: 'Аркуш на стіні', reach: 100, when: () => !this.held && !this.look && !!this.hung[i], e: ['роздивитися', () => this.view(i)], f: ['зняти', () => this.unhang(i)] }); });
    C.hand.hits(() => !!this.look, '', ['відкласти', () => this.close()]);
  }
  sheet(k) { const C = this.C, img = k === 1 ? pick(C.dogT).image : null, t = canvasTex(384, 512, () => { }), m = new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }); m.userData.free = 1; const s = { k, o: new THREE.Mesh(new THREE.PlaneGeometry(W, H), m), m, t, img, name: PRINTS[k][0] }; this.paint(s, false); return s; }
  /* the tape is painted on the sheet itself, while it hangs */
  paint(s, tape) { const x = s.t.userData.c.getContext('2d'); x.fillStyle = '#fbf8f1'; x.fillRect(0, 0, 384, 512); x.save(); PRINTS[s.k][1](x, s.img); x.restore(); if (tape) { x.fillStyle = 'rgba(232,217,168,.88)'; x.fillRect(128, 0, 128, 42); } s.t.needsUpdate = true; }
  free(s) { if (!s) return; s.o.removeFromParent(); s.o.geometry.dispose(); s.m.dispose(); s.t.dispose(); }
  print(want) {
    const { C } = this; if (this.s !== 'idle') return; if (C.st.power < .5) return C.toast('Без струму не працює 🔦'); this.n++; this.s = 'print'; this.t = 0; this.jam = this.n >= this.jamAt; if (this.jam) this.jamAt = this.n + 4 + Math.floor(Math.random() * 3);
    let k = want; if (k == null) do k = Math.floor(Math.random() * PRINTS.length); while (k === this.last); this.last = k; this.out = this.sheet(k); this.L.put(this.out.o, X, FRONT, Z); this.grow(0); C.sfx.click();
  }
  /* u = how much of the sheet is out of the slot: the lower edge of the picture comes first */
  grow(u) { const s = this.out; if (!s) return; s.o.visible = u > .01; s.o.scale.y = Math.max(.001, u); s.o.position.y = Y0 + FRONT - H * u / 2; s.o.position.z = Z - .3 * u; s.t.repeat.y = u; }
  unjam() { if (this.s !== 'jam') return; const { C } = this; this.s = 'idle'; this.wad.visible = false; this.free(this.out); this.out = null; C.noise2(.22, .09, 'highpass', 2400, .8); C.noise2(.08, .08, 'bandpass', 900, 2, .1); this.toss(V(X, Y0 + 152, 19)); this.say('Хрусь! Ось і все 😮‍💨'); }
  /* a ball of paper that falls and vanishes */
  toss(p, v) { const o = moving(make(q => { q.se(0, 0, 0, 1.3, 1.2, 1.1, mat('#f1ece2', .8, { kind: 'noise', scale: 4, c2: '#cfc8bc', bump: .8 }), .7, .6, 12, 8); })); o.position.copy(p); this.C.scene.add(o); this.gone.push({ o, v: v || V((Math.random() - .5) * 14, -14, 10), t: 0 }); }
  take() {
    const { C } = this; if (this.s !== 'ready' || !C.hand.free()) return; const s = this.out; this.out = null; this.s = 'idle'; s.t.repeat.y = 1; s.o.scale.y = 1; this.hold(s);
  }
  hold(s) { const { C } = this; this.held = s; C.hand.set(this); inHand(C, s.o, true); this.paint(s, false); this.m = flight(s.o, V(HAND.x * side(C.cam), HAND.y, HAND.z), new THREE.Euler(...HROT), .5); C.sfx.swoosh(); }
  /* the hands are needed elsewhere, or the player goes home */
  drop() { const s = this.held; if (!s) return; this.held = null; this.m = null; this.C.hand.clear(this); this.free(s); }
  crumple() { const s = this.held; if (!s || this.m) return; const { C } = this, p = s.o.getWorldPosition(V()), d = V(0, 0, -1).transformDirection(C.cam.matrixWorld); this.drop(); this.toss(p, V(d.x * 26, d.y * 26, 16)); C.noise2(.25, .1, 'highpass', 2000, .7); C.noise2(.1, .08, 'bandpass', 700, 2, .12); C.toast('Шурх! Аркуш зім’ято 🗑️'); }
  hang(i) {
    const s = this.held; if (!s || this.m) return; const { C } = this; if (this.hung.every(Boolean)) { i = this.order[0]; }
    else if (this.hung[i]) i = this.hung.findIndex(q => !q);
    if (this.hung[i]) { this.toss(this.hung[i].o.position.clone(), V(0, -8, 6)); this.free(this.hung[i]); }
    this.held = null; C.hand.clear(this); this.hung[i] = s; this.order = this.order.filter(k => k !== i).concat(i); inHand(C, s.o, false, this.L.g);
   
    s.fly = flight(s.o, V(SLOTS[i], Y0 + WALL, SZ), new THREE.Euler(PI / 2, (i - 1) * .04 + (Math.random() - .5) * .04, 0), .5); s.tapeIn = 1; C.sfx.swoosh();
  }
  unhang(i) { const s = this.hung[i]; if (!s || s.fly || !this.C.hand.free()) return; this.hung[i] = null; this.order = this.order.filter(k => k !== i); this.paint(s, false); this.C.noise2(.12, .08, 'highpass', 3000, 1); this.hold(s); }
  /* a big copy before the eyes */
  view(i) { const s = this.hung[i]; if (!s || this.look) return; const { C } = this, o = new THREE.Mesh(s.o.geometry, s.m); o.position.copy(s.o.position); o.quaternion.copy(s.o.quaternion); this.L.g.add(o); inHand(C, o, true); this.look = { o, i, m: flight(o, V(0, C.cam.aspect < 1 ? 2 : .9, -10), new THREE.Euler(), .45, 1.05), x: C.me.x, y: C.me.y }; C.sfx.swoosh(); }
  close() { const l = this.look; if (!l) return; this.look = null; l.o.removeFromParent(); this.C.sfx.pop(); }
  tick(dt) {
    const { C } = this, here = this.here, p = C.st.power;
    for (let i = this.gone.length - 1; i >= 0; i--) { const g = this.gone[i]; g.t += dt; g.v.z -= 90 * dt; g.o.position.addScaledVector(g.v, dt); g.o.rotation.x += dt * 7; g.o.rotation.y += dt * 5; if (g.o.position.z < 1.2 || g.t > 1.2) { g.o.removeFromParent(); g.o.geometry.dispose(); this.gone.splice(i, 1); } }
    this.slot.visible = this.led.visible = this.s !== 'idle';
    if (this.m && fly(this.m, dt)) this.m = null;
    const h = this.held; if (h && !this.m) { h.o.position.set(HAND.x * side(C.cam), HAND.y + Math.sin(C.me.bob) * .12, HAND.z); h.o.rotation.set(...HROT); }
    const l = this.look; if (l) { if (l.m && fly(l.m, dt)) l.m = null; if (!C.playing() || Math.hypot(C.me.x - l.x, C.me.y - l.y) > 14 || C.hand.it || !this.hung[l.i]) this.close(); }
    for (const s of this.hung) if (s && s.fly && fly(s.fly, dt)) { s.fly = null; if (s.tapeIn) { s.tapeIn = 0; this.paint(s, true); C.noise2(.07, .09, 'highpass', 2600, 1); C.sfx.tap(); } }
    if (this.s === 'print') { if (p >= .5) {
        const t0 = this.t, t = this.t += dt, k = Math.floor((t - .7) / .3); if (t0 === 0 && here) C.noise2(.7, .045, 'bandpass', 500, 2, 0, 1100);
        /* a jerk every third of a second */
        if (t > .7) { const end = this.jam ? .45 : 1, u = Math.min(end, (Math.max(0, k) + cl((t - .7) / .3 - k) ** .5) / 8); this.grow(u); if (here && k > Math.floor((t0 - .7) / .3) && u < end + .01) { C.tone(180 + (k % 2) * 40, .16, 'sawtooth', .012); C.noise2(.12, .05, 'bandpass', 1500, 2); } }
        if (t > (this.jam ? .7 + .3 * 5 : TIME)) { if (this.jam) { this.s = 'jam'; this.wad.visible = true; this.out.o.visible = false; if (here) { C.noise2(.3, .1, 'highpass', 1800, .8); C.tone(160, .25, 'square', .025); C.tone(120, .3, 'square', .025, .28); this.say('Ой, папір застряг 😅'); } } else { this.s = 'ready'; this.grow(1); if (here) { C.tone(880, .12, 'triangle', .07); C.tone(1320, .2, 'triangle', .07, .13); this.say(this.out.name + ': готово 🖨️'); } } }
      } }
    if (!here && !this.held && !this.look) return;
    const k = .03 + .85 * p; for (const s of [this.held, this.out, ...this.hung]) if (s) s.m.color.setScalar(k);
    const blink = Math.floor(C.T() * 6) % 2; this.led.material.color.set(this.s === 'jam' ? '#ff4a3a' : this.s === 'print' ? '#ffb04a' : '#7dffb0').multiplyScalar(.05 + p * (this.s === 'print' || this.s === 'jam' ? blink ? 1.3 : .15 : .8));
  }
}
