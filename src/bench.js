/* The bench press in the gym, seen with one's own eyes from the bench.
   Hold E: the bar comes down (1.5 s). Let go at the chest, in the green: it goes up (about a second) and counts. F, while standing: 20, 40 or 60 kg. W: the bar back on the hooks, up from the bench.
   After 12, 8 or 4 clean ones the arms are tired: slower, a narrower green, and from the second one on the bar stops half way: E, E, E. When that does not help, a guest lifts it with you; with nobody in the gym it lies on the pink pins.
   The stroke is 8 units = 42 cm, as in life (41 ± 4). The hooks of the cage used to be on the far side of its posts; here they are turned to the inside, or the bar would go through the posts. */
import * as THREE from 'three';
import { make, mat, Limbs } from './mesh.js';
import { moving } from './render.js';
import { tone, noise } from './audio.js';
import { route } from './nav.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)];
const X = -300, FRONT = [X, 725], RACK = [760, 24.5], OVER = [760, 26.5], TOP = [752.8, 26.8], CHEST = [751.8, 18.8], PINS = 18.2, GRIP = 8, BONE = 8, SEAT = [X, 741, 28], LIE = [X, 757, 13.4];
const KG = [{ kg: 20, up: .85, max: 12 }, { kg: 40, up: 1, max: 8 }, { kg: 60, up: 1.35, max: 4 }], DOWN = 1.5, LATE = .55;
const WORDS = ['Раз!', 'Два!', 'Три! 🔥', 'Чотири!', 'П’ять! 💪', 'Шість!', 'Сім! 🔥', 'Вісім!', 'Дев’ять! 😤', 'Десять! 💪', 'Одинадцять!', 'Дванадцять! 🔥'];
/* where the one who helps stands: behind the head of the bench */
const SPOT = { x: X, y: 775, z: 0, yaw: 0, do: 'spot', legs: '', i: -1 };
const KEY = 'dx-bench';
export const SLEEVE = () => mat('#ff8cc4', .7);
/* a hand round a bar: the bar lies along x, the arm comes from −z, the fingers go over the far side */
export const fist = s => { const S = mat('#f3c9a8', .6); return make(q => { q.se(0, -.35, -.35, 1.45, 1, 1.05, S, .8, .8, 20, 12); for (let i = 0; i < 4; i++) { const x = (i - 1.5) * .68; q.limb([[x, -.9, -.5], [x, -.75, .75], [x, .45, .95], [x, .95, .1]], [.4, .42, .4, .34], S); } q.limb([[-s * 1.1, -1, -.7], [-s * 1.3, .3, -.95], [-s * .6, .9, -.4]], [.45, .45, .38], S); }); };
/* one arm (two limbs of arms: i·2, i·2+1) from the shoulder to the wrist; two bones of BONE each never stretch: when it is too far, the shoulder follows. pole = where the elbow goes */
export function arm(arms, i, sh, h, pole) {
  const v = h.map((q, j) => q - sh[j]); let d = Math.hypot(...v); const far = 2 * BONE - .05; if (d > far) { for (let j = 0; j < 3; j++) sh[j] += v[j] * (d - far) / d; d = far; }
  const u = h.map((q, j) => (q - sh[j]) / d), c = pole.reduce((q, w, j) => q + w * u[j], 0), n = pole.map((w, j) => w - c * u[j]), l = Math.hypot(...n) || 1, e = Math.sqrt(Math.max(0, BONE * BONE - d * d / 4)), m = sh.map((q, j) => (q + h[j]) / 2 + n[j] / l * e), half = (P, Q) => P.map((q, j) => (q + Q[j]) / 2);
  arms.set(i * 2, [sh, half(sh, m), m], [2, 1.75, 1.45]); arms.set(i * 2 + 1, [m, half(m, h), h], [1.45, 1.2, .88]); return [Math.hypot(...m.map((q, j) => q - sh[j])), Math.hypot(...m.map((q, j) => q - h[j]))];
}
/* what is written over the picture: how many, how deep, one word */
export class Hud {
  constructor(C) { this.C = C; const e = this.el = document.createElement('div'); e.className = 'lift hide'; e.innerHTML = '<span></span><b></b><i><u></u><s></s></i><em class="hide" role="status"></em>'; [this.dark, this.num, this.mt, this.word] = e.children; [this.zn, this.mk] = this.mt.children; document.body.append(e); }
  tell(t, c = '', d = 1.1) { if (this.word.textContent !== t) this.word.textContent = t; this.word.className = c; this.until = this.C.T() + d; }
  hush() { this.word.classList.add('hide'); }
  draw(on, n, zone, p, dark) { this.el.classList.toggle('hide', !on); if (!on) return; const q = [n, zone, Math.round(p * 200)].join(); if (q !== this.drawn) { this.drawn = q; this.num.textContent = n; this.zn.style.height = zone * 100 + '%'; this.mk.style.top = p * 100 + '%'; } this.dark.style.opacity = dark; if (this.C.T() > this.until) this.hush(); }
}
/* a baked shadow of a thing that is no longer there: a round piece of the same wall (axis 0) or floor (axis 2) covers it, its light taken from just outside: k = how far out */
export function cover(o, c, axis, R, k) {
  const g = o.geometry, p = g.attributes.position, L = g.attributes.lmuv, I = g.index.array, [A, B] = axis ? [0, 1] : [1, 2], at = i => [p.getComponent(i, A), p.getComponent(i, B)]; let T = null;
  for (let i = 0; i < I.length; i += 3) { const t = [I[i], I[i + 1], I[i + 2]]; if (t.some(v => Math.abs(p.getComponent(v, axis) - c[axis]) > .06)) continue; const [a, b, e] = t.map(at), d = (b[1] - e[1]) * (a[0] - e[0]) + (e[0] - b[0]) * (a[1] - e[1]); if (Math.abs(d) < 1) continue; const u = ((b[1] - e[1]) * (c[A] - e[0]) + (e[0] - b[0]) * (c[B] - e[1])) / d, v = ((e[1] - a[1]) * (c[A] - e[0]) + (a[0] - e[0]) * (c[B] - e[1])) / d; if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) { T = { t, a, b, e, d }; break; } }
  if (!T) { console.warn('cover: nothing under the shadow', c); return null; } const { t, a, b, e, d } = T, lm = (y, z) => { const u = ((b[1] - e[1]) * (y - e[0]) + (e[0] - b[0]) * (z - e[1])) / d, v = ((e[1] - a[1]) * (y - e[0]) + (a[0] - e[0]) * (z - e[1])) / d, w = 1 - u - v; return [0, 1].map(j => u * L.getComponent(t[0], j) + v * L.getComponent(t[1], j) + w * L.getComponent(t[2], j)); };
  const P = [], N = [], M = [], U = [], J = [], n = 40, m = 6; for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { const w = i / n * 2 * PI, q = R * j / m, far = R + (R - q) * k, C2 = Math.cos(w), S2 = Math.sin(w), y = c[A] + C2 * q, z = c[B] + S2 * q; P.push(...(axis ? [y, z, p.getZ(t[0]) + .05] : [p.getX(t[0]) + .06, y, z])); N.push(...(axis ? [0, 0, 1] : [1, 0, 0])); M.push(g.attributes.mi.getX(t[0])); U.push(...lm(c[A] + C2 * far, c[B] + S2 * far)); if (j) { const h = (j - 1) * n + i, f = (j - 1) * n + (i + 1) % n; J.push(h, h + n, f + n, h, f + n, f); } }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); q.setAttribute('mi', new THREE.Float32BufferAttribute(M, 1)); q.setAttribute('lmuv', new THREE.Float32BufferAttribute(U, 2)); q.setIndex(J); const w = new THREE.Mesh(q, o.material); w.name = 'латка'; w.noShadow = true; return w;
}
/* the way on foot to a spot, a list of points; null = somebody stands on it */
export function walkTo(C, x, y, also = []) {
  const { me } = C, way = [[me.x, me.y], ...route(me.x, me.y, x, y)]; way.push([x, y]); const near = (a, b) => { let d = 1e9; for (let i = 1; i < way.length; i++) { const [p, q] = way[i - 1], [c, e] = way[i], l = (c - p) ** 2 + (e - q) ** 2, u = l ? cl(((a - p) * (c - p) + (b - q) * (e - q)) / l) : 0; d = Math.min(d, Math.hypot(a - p - (c - p) * u, b - q - (e - q) * u)); } for (const [p, q] of also) d = Math.min(d, Math.hypot(a - p, b - q)); return d; };
  for (const k in C.P) { const p = C.P[k], r = p.root.position; if (p.root.visible && p.root.parent && r.y > 700 && Math.abs(r.x - x) < 90 && near(r.x, r.y) < 12) { C.toast('Тут хтось стоїть, зачекай трішки 🙂'); return null; } }
  return { way, len: way.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - way[i][0], q[1] - way[i][1]), 0), at(u) { let d = u * this.len, i = 1; for (; i < way.length - 1; i++) { const l = Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]); if (d <= l) break; d -= l; } const p = way[i - 1], q = way[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), v = l ? cl(d / l) : 1; return [mix(p[0], q[0], v), mix(p[1], q[1], v)]; } };
}
export class Bench {
  constructor(gym) {
    const { C } = gym; Object.assign(this, { gym, C, w: 1, grip: GRIP, s: '', t: 0, p: 0, reps: 0, use: false, held: false, grab: 0, sag: 0, lit: 0, tilt: 0, ox: 0, oy: 0, name: 'Жим лежачи', best: {} }); try { this.best = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* no storage: the records live until the page is closed */ }
    this.hooks(gym.z.N.bcage.geometry); this.load(gym.z.N.bbar); this.wall(gym.z.N.shell); this.body(); this.hud = new Hud(C); this.put(...RACK); this.plates();
  }
  /* the four pieces of the hooks (baked as a part of the cage): mirrored through the posts and 2.5 lower, so that the arms reach the bar */
  hooks(g) {
    const p = g.attributes.position, n = g.attributes.normal, I = g.index.array, own = Int32Array.from({ length: p.count }, (_, i) => i), root = i => { while (own[i] !== i) i = own[i] = own[own[i]]; return i; }, box = {};
    const seen = {}; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(2)).join() + '|' + g.attributes.mi.getX(i); if (seen[k] == null) seen[k] = i; else own[root(i)] = root(seen[k]); }
    for (let i = 0; i < I.length; i += 3) { own[root(I[i])] = root(I[i + 1]); own[root(I[i + 1])] = root(I[i + 2]); }
    for (let i = 0; i < p.count; i++) { const b = box[root(i)] || (box[root(i)] = [1e9, -1e9]), z = p.getZ(i); b[0] = Math.min(b[0], z); b[1] = Math.max(b[1], z); }
    const mine = i => { const b = box[root(i)]; return b[0] > 24.5 && b[1] < 28.5; }; this.hooked = 0;
    for (let i = 0; i < p.count; i++) if (mine(i)) { this.hooked++; p.setY(i, 2 * 762 - p.getY(i)); p.setZ(i, p.getZ(i) - 2.5); n.setY(i, -n.getY(i)); }
    for (let i = 0; i < I.length; i += 3) if (mine(I[i])) { const a = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = a; }
    p.needsUpdate = n.needsUpdate = g.index.needsUpdate = true;
  }
  /* the bar out of the baked mesh: the shaft and the discs apart, with the middle of the bar in the origin */
  load(o) {
    const g = o.geometry, p = g.attributes.position, I = g.index.array, disc = i => { const x = Math.abs(p.getX(i) - X); return x > 22.5 && x < 27.2; }, cut = (want, f) => { const q = g.clone(), P = new Float32Array(p.count * 3), J = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i) - X; P[i * 3] = f ? Math.sign(x) * f(Math.abs(x)) : x; P[i * 3 + 1] = p.getY(i) - 763.4; P[i * 3 + 2] = p.getZ(i) - 27; } for (let i = 0; i < I.length; i += 3) if (disc(I[i]) === want) J.push(I[i], I[i + 1], I[i + 2]); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setIndex(J); q.computeBoundingSphere(); const m = new THREE.Mesh(q, o.material); m.layers.mask = o.layers.mask; return moving(m); };
    /* 60 kg: the same discs closer together and one more between them */
    const near = x => { for (const [a, b, c, d] of [[22.6, 24, 21.9, 23], [24.1, 25.3, 23.1, 24.1], [25.4, 26.3, 25.3, 26], [26.4, 27, 26.1, 26.6]]) if (x < b + .05) return c + (x - a) / (b - a) * (d - c); return x; };
    o.visible = false; o.parent.remove(o); this.bar = new THREE.Group(); this.bar.name = 'штанга'; this.d40 = cut(true); this.d60 = new THREE.Group(); this.d60.add(cut(true, near), moving(make(q => { const r = q.sub(0, 0, 0, { ry: PI / 2 }), W = mat('#ffc2de', .4); for (const s of [-1, 1]) r.cyl(0, 0, Math.min(s * 24.2, s * 25.2), Math.max(s * 24.2, s * 25.2), 6.6, W, 6.6, 36); })));
    this.bar.add(cut(false), this.d40, this.d60); this.gym.g.add(this.bar);
  }
  /* the shadow of the left discs is baked into the wall, but the bar now moves */
  wall(o) { const w = cover(o, [-326, 763.4, 27], 0, 13, .4); if (w) this.gym.g.add(w); }
  plates() { this.d40.visible = this.w === 1; this.d60.visible = this.w === 2; }
  /* the player's own arms: two bones each, they never stretch */
  body() {
    const K = SLEEVE(); this.arms = new Limbs([K, K, K, K], 8, 12); this.arms.mesh.noShadow = true; this.arms.mesh.visible = false; this.gym.g.add(this.arms.mesh);
    this.hands = [-1, 1].map(s => { const o = fist(s); o.noShadow = true; o.visible = false; this.gym.g.add(o); return o; });
  }
  put(y, z, tilt = 0) { this.bar.position.set(X, y, z); this.bar.rotation.y = -tilt; }
  reach(k) {
    const on = k > .01; this.arms.mesh.visible = on; const b = this.bar.position, a = this.bar.rotation.y, D = sm(k);
    this.hands.forEach((o, i) => {
      o.visible = on; if (!on) return; const s = i ? 1 : -1; o.position.set(mix(X + s * 10, X + s * this.grip, D), mix(744, b.y, D), mix(9, b.z - Math.sin(a) * s * this.grip, D) - Math.sin(D * PI) * 1.5); o.rotation.set(0, a * D, 0);
      const h = [o.position.x, o.position.y - .3, o.position.z - .6], sh = [X + s * Math.min(6.2, this.grip), 752, 10.5];
      const L = arm(this.arms, i, sh, h, [s * .86, -.36, -.36]); if (!i) this.bones = L;
    }); if (on) this.arms.done();
  }
  draw() { this.hud.draw(this.use && !['go', 'rise'].includes(this.s), this.reps, this.zone, this.p, this.s === 'stuck' ? 1 : this.tired ? .75 : 0); }
  get over() { return this.reps + 1 - KG[this.w].max; }                                    // 1 = the first tired one
  get tired() { return this.over > 0; }
  get zone() { return this.tired ? .1 : .2; }
  /* ---------- before and after ---------- */
  e() { return ['лягти під штангу', () => this.start()]; }
  f() { return ['вага: ' + KG[this.w].kg + ' кг', () => { this.w = (this.w + 1) % 3; this.plates(); this.clank(.7); this.C.toast(KG[this.w].kg + ' кг' + (this.best[KG[this.w].kg] ? ' · рекорд: ' + this.best[KG[this.w].kg] : '')); }]; }
  start() {
    const { C } = this, { me } = C; if (this.use || !C.hand.free()) return; const w = walkTo(C, ...FRONT, [[X, 741]]); if (!w) return; this.way = w; this.len = w.len;
    this.grip = C.cam.aspect < 1 ? 4.8 : GRIP;                                             // on an upright phone the hands would be outside of the picture
    this.from = [me.z, me.yaw, me.pitch]; this.turn = Math.atan2(Math.sin(PI - me.yaw), Math.cos(PI - me.yaw));
    C.sit(...SEAT, null, FRONT); me.seat.as = [X, 741, 10.7]; me.sat = C.T() + .5; me.on = this; me.pmax = 1.9; Object.assign(this, { use: true, s: 'go', t: 0, p: 0, reps: 0, quit: false, held: false, next: false, sag: 0, ox: 0, oy: 0, yaw: me.yaw, pitch: me.pitch, helper: null, asked: 0 }); this.hud.hush();
  }
  /* W, space: not from under a loaded bar. true = not yet */
  keep() { if (!this.use || this.s === 'out') return false; if (this.s === 'rack') this.to('rise'); else if (this.s === 'top') this.to('back'); else if (this.s === 'pins') this.to('lift'); else if (this.s !== 'go') { this.quit = true; } return true; }
  /* the game is left or the player is taken away: everything back at once */
  leave() { this.use = this.held = false; this.s = ''; this.p = this.grab = this.sag = 0; this.C.me.pmax = 0; this.put(...RACK); this.reach(0); this.draw(); this.home(); }
  hint() {
    const s = this.s, tag = (k, t) => [k, t]; this.name = 'Жим ' + KG[this.w].kg + ' кг';
    return s === 'rack' ? [tag('E', 'зняти зі стійки'), tag('W', 'встати')] : s === 'top' ? [tag('E', 'тримай: вниз'), tag('W', 'на стійку')] : s === 'down' ? [tag('E', this.p >= 1 - this.zone ? 'відпускай!' : 'тримай')] : s === 'stuck' ? [tag('E', 'тисни швидко!')] : s === 'pins' ? [tag('E', 'підняти на стійку')] : [];
  }
  /* ---------- the key ---------- */
  hold(on) {
    if (!this.use) return false; if (!on) { this.held = false; if (this.s === 'down') this.release(); return true; } if (this.held) return true; this.held = true;
    if (this.s === 'rack') this.to('off'); else if (this.s === 'top') this.lower(); else if (this.s === 'up' || this.s === 'off') this.next = true; else if (this.s === 'pins') this.to('lift');
    else if (this.s === 'stuck') { this.p = Math.max(.02, this.p - Math.max(.05, .13 - .012 * Math.max(0, this.over))); this.push = 1; noise(.12, .06, 'bandpass', 500, 1.4, 0, 760); if (this.p < this.out) { this.good = true; this.to('up'); this.hud.tell('Дотиснула! 🔥', 'go'); } }
    return true;
  }
  key() { return this.use; }
  to(s) { this.s = s; this.t = 0; if (s === 'back') this.quit = true; if (s === 'off') this.clank(.8); if (s === 'up') this.breath(false); if (s === 'stuck') this.hud.tell('Дотисни! E E E', 'bad', 9); if (s === 'lift') { noise(.5, .07, 'bandpass', 600, 1.2, 0, 900); this.breath(false); } }
  lower() { this.next = false; this.good = false; this.stall = this.over >= 2 && Math.random() < .55 + .2 * this.over; this.to('down'); this.breath(true); }
  release() { this.hud.hush(); this.good = this.p >= 1 - this.zone; if (!this.good) this.hud.tell('Зарано, опусти до грудей', '', 1.3); this.to('up'); }
  done() {
    const { C } = this; this.lit = 1; this.clank(.35 + .2 * this.w); if (!this.good) return; this.reps++; this.good = false; const n = this.reps, k = KG[this.w]; this.hud.tell(WORDS[n - 1] || n + '! 🔥', '', .9); C.sfx.pop(); if (n === k.max) C.after(.9, () => this.use && this.hud.tell('Далі буде важко… 😮‍💨', '', 1.5)); if (n >= k.max - 1) this.call();
  }
  /* ---------- the one who helps ---------- */
  guests() { const { C } = this; return C.guests.list.filter(a => a.dest === 'gym' && a.mode === 'there' && !a.p.gl && !a.walk); }
  ok(a) { return !!a && this.C.guests.A[a.n] === a && a.dest === 'gym' && a.seat === SPOT && a.mode !== 'leave'; }
  call() { if (this.ok(this.helper) || !this.use) return; const L = this.guests().sort((a, b) => (a.seat.legs || a.seat.do === 'run' ? 1 : 0) - (b.seat.legs || b.seat.do === 'run' ? 1 : 0)), a = L[0]; if (!a) return; a.was0 = a.seat; a.seat = SPOT; a.mode = 'walk'; a.path = null; a.near = false; a.p.reach = [null, null]; this.helper = a; this.C.say(a.n, pick(['Стій, я підстрахую! 🙌', 'Іду страхувати! 💪'])); }
  home() { const a = this.helper; if (!a || a.joy > this.C.T()) return; this.helper = null; if (!this.ok(a)) { a.p.reach = [null, null]; return; } if (a.step > 0) { this.helper = a; return; } a.p.reach = [null, null]; a.seat = a.was0; a.mode = 'walk'; a.path = null; a.near = false; }
  spot(a, dt) {
    const { C } = this, p = a.p, T = C.T(), step = this.use && ['stuck', 'help'].includes(this.s) ? 1 : 0; p.yawTo = 0; a.step = cl((a.step || 0) + (step ? dt / .5 : -dt / .5)); p.root.position.y = mix(SPOT.y, 766, sm(a.step));   /* a step to the head of the bench when it gets hard */ if (a.joy > T) { p.reach = [null, null]; p.setPose('party', ''); return; } p.setPose('rest', ''); const help = this.s === 'help', b = this.bar.position, k = help ? 1 : this.s === 'stuck' || this.s === 'up' && this.tired || this.s === 'down' && this.tired ? .8 : 0;
    if (!this.use || !k) { p.reach = [null, null]; return; } p.reach = [0, 1].map(i => V(X + (i ? 1 : -1) * (this.grip < 7 ? 8.4 : 3.9), help ? b.y + .6 : 757, help ? b.z - .9 : 25));
  }
  joy() { const { C } = this, T = C.T(); let a = this.ok(this.helper) && this.helper.mode === 'there' ? this.helper : this.guests().find(q => !q.seat.legs && q.seat.do !== 'run' && q.seat !== SPOT); if (!a) return; a.joy = T + 3.6; C.say(a.n, pick(['Оце сила! 🏆', 'Красуня! Ще підхід? 💗', 'Ого, як легко! 🔥'])); }
  /* ---------- every frame: called while the player sits, before the camera is placed ---------- */
  view(dt) {
    if (!this.use) return; const { C } = this, { me } = C; this.t += dt; const t = this.t, k = KG[this.w];
    /* the mouse only turns the head a little */
    const lying = !['go', 'rise', 'out'].includes(this.s); this.ox = lying ? cl(this.ox + me.yaw - this.yaw, -.55, .55) : 0; this.oy = lying ? cl(this.oy + me.pitch - this.pitch, -.4, .3) : 0;
    let e = LIE, yaw = PI, pitch = this.look == null ? 1.62 : this.look, want = 1.62, grab = 1, y, z, shake = 0;
    const at = q => { y = mix(TOP[0], CHEST[0], q); z = mix(TOP[1], CHEST[1], q); }, hooks = u => { const a = sm(u / .38), b = sm((u - .3) / .7); y = mix(RACK[0], TOP[0], b); z = mix(mix(RACK[1], OVER[1], a), TOP[1], b); };
    [y, z] = RACK;
    if (this.s === 'go') {                                                               // round the cage, sit down, lie down
      const a = Math.max(.35, this.len / 80), u = sm(t / a); grab = 0; if (t < a) { e = [...this.way.at(u), mix(this.from[0], 30, u) + Math.sin(u * PI * Math.max(1, Math.round(this.len / 26))) ** 2 * .8]; yaw = this.from[1] + this.turn * u; pitch = mix(this.from[2], -.08, u); }
      else { const b = sm((t - a) / .6), c = sm((t - a - .55) / .95); [e, pitch] = this.down(b, c); if (t - a > .3 && !this.creak) { this.creak = 1; C.sfx.psh(); } grab = cl((t - a - 1.25) / .45); if (t > a + 1.75) { this.creak = 0; this.to('rack'); this.clank(.25); } } this.look = pitch;
    } else if (this.s === 'off') { hooks(t / (.75 + .1 * this.w)); want = 1.12; if (t > .75 + .1 * this.w) { this.to('top'); if (this.quit) this.to('back'); } }
    else if (this.s === 'top') { this.p = 0; at(0); want = 1.1; z += Math.sin(C.T() * 1.7) * .06; if (this.quit) this.to('back'); else if (this.next && this.held) this.lower(); this.next = false; }
    else if (this.s === 'down') {
      const was = this.p; this.p = Math.min(1, this.p + dt / DOWN * Math.min(1, .35 + t * 3)); if (was < 1 - this.zone && this.p >= 1 - this.zone) { this.hud.tell('Відпускай!', 'go', 1.2); tone(880, .07, 'sine', .05); }
      if (this.p >= 1) { if (was < 1) { this.touch = t; noise(.07, .12, 'lowpass', 300, 1); } else if (t - this.touch > LATE) { this.out = .45; this.to('stuck'); } } at(this.p); want = 1.1 - .12 * this.p; shake = this.tired ? .5 : 0;
    } else if (this.s === 'up') {
      const v = 1 / (k.up * (this.tired ? 1.5 + .1 * this.over : 1)), q = this.p; this.p = Math.max(0, q - dt * v * Math.min(1, .3 + t * 5) * (q > .35 && q < .75 ? .8 : 1.2) * (q < .12 ? .6 : 1)); if (this.good && this.stall && q > .55 && this.p <= .55) { this.p = .55; this.stall = false; this.out = .3; this.to('stuck'); }
      at(this.p); want = 1.1 - .12 * this.p; shake = this.tired ? 1 : 0; if (this.p <= 0) { this.done(); this.to('top'); }
    } else if (this.s === 'stuck') {
      this.p = Math.min(1, this.p + dt * (.13 + .035 * Math.max(0, this.over))); at(this.p); want = 1; shake = 1.6; if (!this.asked) { this.asked = 1; this.call(); } const h = this.ok(this.helper) ? this.helper : null; if (t > (h && h.mode !== 'there' ? 10 : 6)) this.to(h && h.mode === 'there' && !h.p.gl ? 'help' : 'fall');
    } else if (this.s === 'fall') { this.p = Math.min(1, this.p + dt * .55); if (this.p >= 1) this.sag = Math.min(1, this.sag + dt * 3); at(this.p); z -= (CHEST[1] - PINS) * this.sag; shake = 1; want = 1; if (this.sag >= 1) { this.clank(1); C.shake(.5); this.to('pins'); this.hud.tell('Упори спіймали штангу 😮‍💨', '', 2.6); } }
    else if (this.s === 'pins') { at(1); z = PINS; want = 1; grab = 1; }
    else if (this.s === 'lift' || this.s === 'help') {                                    // from wherever it is up to the top, with help or after a rest
      if (t <= dt) { this.p0 = this.p; if (this.s === 'help') { this.hud.hush(); C.say(this.helper.n, pick(['Давай, ще трішки! 💪', 'Тримаю! Тиснемо разом! 🙌'])); } } const u = sm((t - .45) / 2.1); this.p = this.p0 * (1 - u); at(this.p); z -= (CHEST[1] - PINS) * this.sag * (1 - cl((t - .45) * 2)); want = this.s === 'help' ? 1.6 : 1.05; shake = .8 * (1 - u); if (t > 2.6) { this.sag = 0; this.lit = 1; this.to('back'); }
    } else if (this.s === 'back') { const d = .95; hooks(1 - t / d); want = 1.62; if (t > d) { this.clank(1); this.to('rack'); this.finish(); } }
    else if (this.s === 'rack') { if (this.quit && t > .5) this.to('rise'); grab = 1; }
    else if (this.s === 'rise') { const c = 1 - sm(t / .95), u = sm((t - .8) / .9); [e, pitch] = this.down(1, c); if (c < .04 || t > .95) { e = [X, mix(SEAT[1], FRONT[1], u), mix(SEAT[2], 30, u)]; pitch = mix(-.08, -.12, u); yaw = PI - PI * sm((t - .95) / .85); } this.look = pitch; grab = 1 - cl(t / .3); if (t > 1.85) { this.end(); return; } }
    if (lying) { this.look += (want - this.look) * (1 - Math.exp(-dt * 3.2)); yaw += this.ox; pitch = this.look + this.oy; }
    /* tired arms tremble, one side a little behind the other */
    const T = C.T(); this.push = (this.push || 0) * Math.exp(-dt * 9); this.tilt += ((shake ? Math.sin(T * 5.3) * .012 * shake + .01 * shake : 0) - this.tilt) * (1 - Math.exp(-dt * 8)); if (shake) z += (Math.sin(T * 41) + Math.sin(T * 57)) * .045 * shake;
    this.put(y, Math.max(z, this.sag > .99 ? PINS : 0), this.tilt); this.grab = grab; this.reach(grab);
    me.x = e[0]; me.y = e[1]; me.z = e[2] + (lying ? Math.sin(T * (this.tired ? 3.4 : 1.7)) * .07 : 0); me.yaw = this.yaw = yaw; me.pitch = this.pitch = pitch;
    if (this.tired && lying && this.s !== 'rack' && T > (this.beat || 0)) { this.beat = T + (this.s === 'stuck' ? .55 : .75); tone(62, .13, 'sine', .3, 0, 40); tone(54, .13, 'sine', .22, .17, 36); }
  }
  /* sitting down (b) and lying back round the hips (c) */
  down(b, c) { const a = c * PI / 2; return [c > 0 ? [X, SEAT[1] + 16 * Math.sin(a), LIE[2] + (SEAT[2] - LIE[2]) * Math.cos(a)] : [X, mix(FRONT[1], SEAT[1], b), mix(30, SEAT[2], b)], mix(-.08, 1.62, c)]; }
  finish() {
    const { C } = this, k = KG[this.w].kg, n = this.reps, old = this.best[k] || 0; if (!n) return; if (n > old) { this.best[k] = n; try { localStorage.setItem(KEY, JSON.stringify(this.best)); } catch (e) { /* as above */ } this.gym.sk = null; C.sfx.chime(); C.FX.burst(V(X, 752, 44), ['🏆', '✨', '💗'], 10); C.toast(`Рекорд залу: ${n} × ${k} кг 🏆`); } else C.toast(`${n} × ${k} кг 💪 Рекорд: ${old}`); this.won = true;
  }
  end() { const { C } = this, won = this.won; this.won = false; this.s = 'out'; if (won) this.joy(); C.stand(); C.me.z = 30; }
  /* the glow of the ceiling jumps with every one; the helper goes back to what she was doing */
  tick(dt) { if (this.use && this.C.me.on !== this) this.leave(); this.lit *= Math.exp(-dt * 3.6); if (!this.use && this.helper) this.home(); this.draw(); }
  /* what stands on the clock of the gym */
  record() { const L = KG.filter(k => this.best[k.kg]).map(k => k.kg + ' кг × ' + this.best[k.kg]); return L.join('   '); }
  clank(k) { const r = .95 + Math.random() * .1; if (this.w || k > .9) for (const [f, d, v] of [[1240, .22, .035], [1985, .16, .028], [3110, .1, .02]]) tone(f * r, d, 'triangle', v * k); noise(.05, .22 * k, 'bandpass', 2400 * r, 1.2); noise(.1, .22 * k, 'lowpass', 220, 1); }
  breath(inn) { noise(inn ? .9 : .6, inn ? .035 : .055, 'bandpass', inn ? 1100 : 900, .9, 0, inn ? 1700 : 480); }
}
