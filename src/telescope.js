/* A refractor on a wooden tripod at the window of the library. The tube turns on its mount: aim(az, alt).
   az: angle in the floor plane, 0 = straight at the window (+x), positive towards +y; alt: how far up. eye = the eyepiece in the world (for the view through it).
   E looks into it: the screen becomes a round view of the sky (SkyView), the mouse or a finger moves it and the tube follows; E, Esc, W A S D or 🐾 lead back.
   A real 70/900 has a tube of 90 cm and a tripod of 70–130 cm: here the tube is 18 long and turns 26 above the floor. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { moving } from './render.js';
import { ARNI } from './names.js';
const PI = Math.PI, AT = [299, 854], PIVOT = 26, cl = (v, a, b) => Math.max(a, Math.min(b, v));
const AZ = [-1.2, .15], ALT = [.05, .9], VIEWS = [[-.6, .42], [-.25, .72], [-1.05, .3]];
export class Telescope {
  constructor(C, lib) {
    this.C = C; const { hit, solidDisc, sfx } = C, g = this.g = new THREE.Group(); g.name = 'телескоп'; g.position.set(AT[0], AT[1], 0); lib.g.add(g);
    const B = mat('#d9ae5f', .24, { metal: 1 }), D = mat('#262030', .35), W = mat('#b4743f', .4, { kind: 'woodz', scale: 6, c2: '#80492a' }), T = mat('#efe7d8', .22), LENS = mat('#24406b', .06, { metal: .6 });
    /* the tripod: three wooden legs with brass shoes, braces and a small tray */
    g.add(moving(make(q => {
      const legs = [0, 1, 2].map(i => { const a = i * 2 * PI / 3 + .5, c = Math.cos(a), s = Math.sin(a), at = (r, z) => [c * r, s * r, z]; q.limb([at(1.3, 21), at(7, 1.4)], [.72, .5], W); q.limb([at(6.6, 2.3), at(7.15, .65)], [.68, .62], B); q.ball(c * 7.2, s * 7.2, .5, .5, D, 10); q.limb([at(4.5, 9.8), [0, 0, 9.8]], .22, B); return at(4.6, 9.8); });
      for (let i = 0; i < 3; i++) q.limb([legs[i], legs[(i + 1) % 3]], .25, W);
      q.lathe(0, 0, [[0, 9.4], [2.6, 9.5], [2.8, 10.5], [2.4, 10.3], [0, 10.2]], W, 24); q.cyl(0, 0, 20, 22.4, 1.9, B, 1.6, 20); q.cyl(0, 0, 14, 20, .42, B, .42, 10);
    })));
    /* the fork turns with the azimuth, the tube also tips */
    this.azG = new THREE.Group(); g.add(this.azG);
    this.azG.add(make(q => { q.cyl(0, 0, 22.3, 23.6, 1.6, D, 1.4, 20); q.box(-1, 1, -2.4, 2.4, 23.4, 24.2, B, .3); for (const s of [-1, 1]) { q.box(-.85, .85, s * 2.2 - .35, s * 2.2 + .35, 23.6, PIVOT + .7, B, .3); q.ball(0, s * 2.65, PIVOT, .7, D, 10); } }));
    this.altG = new THREE.Group(); this.altG.position.z = PIVOT; this.azG.add(this.altG);
    this.altG.add(moving(make(q => {
      const along = (r, m, x0, x1, r2 = r, z = 0) => q.sub(x0, 0, z, { ry: PI / 2 }).cyl(0, 0, 0, x1 - x0, r, m, r2, 24);   // a cylinder that lies along the tube
      along(1.55, T, -6.2, 9.6); for (const x of [-6.4, -1.5, 1.2, 9.2]) q.torus(x, 0, 0, 1.6, .27, B, 'x', 28);
      along(1.95, D, 9.4, 12.4, 2.05); q.torus(12.4, 0, 0, 2.05, .24, B, 'x', 28); along(1.75, LENS, 11.3, 11.5);
      along(1.6, B, -7.2, -6.1, 1.6); along(.75, D, -8.8, -7.1); for (const s of [-1, 1]) q.ball(-7.7, s * 1.25, -.35, .48, B, 10);
      /* the diagonal and the eyepiece that looks up, and the little finder on top */
      q.se(-9.1, 0, .2, .9, .85, .95, D, .45, .45, 14, 10); q.cyl(-9.1, 0, .7, 2.2, .5, B, .5, 14); q.cyl(-9.1, 0, 2.1, 3, .72, D, .8, 16); q.torus(-9.1, 0, 3, .58, .2, D, 'z', 16); q.cyl(-9.1, 0, 2.9, 2.95, .45, LENS, .45, 14);
      along(.55, D, -3.6, 2, .65, 2.75); q.torus(2, 0, 2.75, .62, .14, B, 'x', 16); for (const x of [-2.6, 1]) q.box(x - .2, x + .2, -.25, .25, 1.4, 2.3, B, .1);
    })));
    this.az = this.wantAz = VIEWS[0][0]; this.alt = this.wantAlt = VIEWS[0][1]; this.view = 0; this.turn();
    solidDisc(AT[0], AT[1], 7.6);
    hit({ box: [AT[0] - 9, AT[0] + 9, AT[1] - 9, AT[1] + 9, 0, 33], name: 'Телескоп', e: ['подивитися', () => this.sky.open()], f: ['навести на інше', () => { this.view = (this.view + 1) % VIEWS.length; this.aim(...VIEWS[this.view]); sfx.creak(); }] });
    this.sky = new SkyView(this);
  }
  aim(az, alt) { this.wantAz = cl(az, ...AZ); this.wantAlt = cl(alt, ...ALT); }
  /* the lens one looks into, and the way the tube looks */
  get eye() { this.altG.updateWorldMatrix(true, false); return this.altG.localToWorld(new THREE.Vector3(-9.1, 0, 3.1)); }
  get look() { return new THREE.Vector3(Math.cos(this.az) * Math.cos(this.alt), Math.sin(this.az) * Math.cos(this.alt), Math.sin(this.alt)); }
  turn() { this.azG.rotation.z = this.az; this.altG.rotation.y = -this.alt; }
  tick(dt) { this.move(dt); if (this.sky.on) this.sky.tick(dt); }
  move(dt) { const a = this.wantAz - this.az, b = this.wantAlt - this.alt; if (!a && !b) return; const k = 1 - Math.exp(-dt * 3); this.az = Math.abs(a) < .001 ? this.wantAz : this.az + a * k; this.alt = Math.abs(b) < .001 ? this.wantAlt : this.alt + b * k; this.turn(); }
}
/* What is seen through the lens: a 2D canvas over the game, made at the first look. The sky is laid out in the same az / alt as the tube turns, so what one finds is where the tube points.
   It is drawn only when the view moves; while nobody looks there is nothing to do. */
const HALF = .28, NEAR = .08, KEY = 'ny3d.sky';                                  // half of the field of view, how close to the middle a thing has to be, what has been found
const DOG_STARS = [[-.15, .045], [-.11, .075], [-.085, .15], [-.05, .085], [-.02, .035], [.075, .025], [.15, .09], [.09, -.02], [.1, -.11], [.035, -.04], [-.045, -.045], [-.055, -.12], [-.085, -.005]];   // nose, forehead, ear, nape, back, rump, tail, thigh, hind paw, belly, chest, front paw, chin
const DOG_LINES = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [7, 9], [9, 10], [10, 11], [10, 12], [12, 0]];
const DIPPER = [[-.14, .035], [-.09, .055], [-.045, .04], [0, .015], [.01, -.04], [.085, -.055], [.095, .01]];
const THINGS = [
  { id: 'moon', az: -.82, alt: .57, name: 'Місяць 🌙' },
  { id: 'dog', az: -.2, alt: .66, name: `Сузір'я ${ARNI} 🐾`, stars: DOG_STARS, lines: DOG_LINES },
  { id: 'wain', az: -.98, alt: .26, name: 'Великий Віз ✨', stars: DIPPER, lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
  { id: 'saturn', az: -.1, alt: .3, name: 'Сатурн 🪐' }];
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const STARS = (() => { const r = rnd(1225); return Array.from({ length: 1300 }, () => { const b = r() ** 4; return [-1.9 + r() * 2.7, -.02 + r() * 1.35, .45 + b * 1.9, ['#ffffff', '#cfe0ff', '#ffe9c4'][r() * 3 | 0], .3 + .7 * Math.max(b, r() * .7)]; }); })();
/* the far wood: firs along the horizon, two rows */
const FIRS = (() => { const r = rnd(1857), L = []; for (const [n, base, h] of [[150, .045, .045], [120, .012, .075]]) for (let i = 0; i < n; i++) L.push([-1.9 + 2.7 * (i + r()) / n, base, h * (.45 + r() * .65), n === 150 ? 0 : 1]); return L; })();
const ridge = (az, k) => (k ? .014 : .05) + .016 * Math.sin(az * 5.3 + k * 2) + .009 * Math.sin(az * 11.7 + k);
function moonPicture() {
  const c = document.createElement('canvas'), x = c.getContext('2d'), r = rnd(384), R = 200; c.width = c.height = 2 * R;
  x.beginPath(); x.arc(R, R, R - 1, 0, 7); x.clip(); const g = x.createRadialGradient(R * .7, R * .65, R * .1, R, R, R * 1.05); g.addColorStop(0, '#fbf7e8'); g.addColorStop(.75, '#d9d4c6'); g.addColorStop(1, '#8f8d8c'); x.fillStyle = g; x.fillRect(0, 0, 2 * R, 2 * R);
  for (const [a, b, q] of [[-.35, -.3, .3], [.15, -.42, .2], [.3, .05, .27], [-.15, .2, .17], [.5, -.2, .12]]) { const m = x.createRadialGradient(R + a * R, R + b * R, 0, R + a * R, R + b * R, q * R); m.addColorStop(0, '#6d6a74a0'); m.addColorStop(.7, '#6d6a7470'); m.addColorStop(1, '#6d6a7400'); x.fillStyle = m; x.fillRect(0, 0, 2 * R, 2 * R); }
  const crater = (a, b, q) => { x.fillStyle = '#7d7a7a55'; x.beginPath(); x.arc(R + a * R, R + b * R, q * R, 0, 7); x.fill(); x.lineWidth = Math.max(1, q * R * .2); x.strokeStyle = '#fffdf2b0'; x.beginPath(); x.arc(R + a * R, R + b * R, q * R, .2, 2.5); x.stroke(); x.strokeStyle = '#4e4b5570'; x.beginPath(); x.arc(R + a * R, R + b * R, q * R, 3.4, 5.6); x.stroke(); };
  for (const q of [[-.05, .6, .13], [-.52, .25, .09], [.45, .45, .1], [.62, .1, .06], [-.2, -.65, .07], [.2, .42, .05]]) crater(...q);
  for (let i = 0; i < 70; i++) { const a = r() * 7, d = Math.sqrt(r()) * .9; crater(Math.cos(a) * d, Math.sin(a) * d, .008 + r() ** 3 * .045); }
  return c;
}
const load = () => { try { const a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
export class SkyView {
  constructor(scope) {
    this.scope = scope; this.on = false; this.el = null; this.seen = load(); this.fingers = {};
    const stop = e => e.stopImmediatePropagation();
    /* in the capture phase: while one looks, the keys, the mouse and the fingers do not reach the game */
    addEventListener('keydown', e => { if (!this.on || e.metaKey || e.ctrlKey || e.altKey) return; const c = e.code; if (c === 'KeyM' || c === 'KeyP') return; if (c === 'KeyG') return this.close(); if (!/^(Key|Digit|Arrow|Space|Escape|Shift)/.test(c)) return; e.preventDefault(); stop(e); if (!e.repeat && /^(Escape|KeyE|Key[WASD]|Arrow)/.test(c)) this.close(); }, true);
    addEventListener('mousemove', e => { if (!this.on) return; stop(e); if (!this.touch) this.drive(e.movementX, e.movementY, .75); }, true);
    addEventListener('pointerdown', e => { if (!this.on) return; stop(e); if (e.pointerType === 'touch') { this.touch = true; this.fingers[e.pointerId] = [e.clientX, e.clientY]; } }, true);
    addEventListener('pointermove', e => { if (!this.on) return; stop(e); const f = this.fingers[e.pointerId]; if (f) { this.drive(e.clientX - f[0], e.clientY - f[1], .9); f[0] = e.clientX; f[1] = e.clientY; } }, true);
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { delete this.fingers[e.pointerId]; }, true);
    /* Esc takes the pointer lock away and may never arrive as a key */
    document.addEventListener('pointerlockchange', () => { if (this.on && this.locked && !document.pointerLockElement) this.close(); });
  }
  build() {
    const el = this.el = document.createElement('div'); el.id = 'sky'; el.style.cssText = 'position:fixed;inset:0;z-index:4;background:#000;opacity:0;visibility:hidden;touch-action:none;user-select:none;-webkit-user-select:none;cursor:none;font:600 16px Rubik,system-ui,sans-serif;color:#fff';
    const add = (tag, css, text) => { const o = document.createElement(tag); o.style.cssText = css; if (text) o.textContent = text; el.append(o); return o; };
    this.cv = add('canvas', 'position:absolute;inset:0;width:100%;height:100%');
    const pill = 'position:absolute;left:50%;transform:translateX(-50%);background:#1a0f30e0;border-radius:14px;padding:9px 16px;text-align:center;width:max-content;max-width:86vw;box-sizing:border-box;pointer-events:none;';
    this.label = add('div', pill + 'top:calc(14px + env(safe-area-inset-top));color:#ffd166;opacity:0;transition:opacity .4s'); this.label.setAttribute('role', 'status');
    this.tip = add('div', pill + 'bottom:calc(14px + env(safe-area-inset-bottom));font-weight:500;font-size:14px');
    this.btn = add('button', 'position:absolute;right:calc(22px + env(safe-area-inset-right));bottom:calc(30px + env(safe-area-inset-bottom));width:74px;height:74px;border-radius:50%;border:0;padding:0;background:#ffd166;font-size:24px;cursor:pointer', '🐾');
    this.btn.type = 'button'; this.btn.setAttribute('aria-label', 'Відійти від телескопа'); this.btn.addEventListener('click', () => this.close()); el.addEventListener('contextmenu', e => e.preventDefault());
    this.moon = moonPicture(); document.body.append(el);
  }
  open() {
    const { C } = this.scope, { me } = C; if (this.on || !C.playing()) return; if (!this.el) this.build();
    this.on = true; this.touch = document.body.classList.contains('touch'); this.locked = !!document.pointerLockElement; this.fingers = {}; this.hold = {}; this.now = new Set(); this.drawn = ''; this.until = 0; this.label.style.opacity = 0;
    this.stay = [me.x, me.y, me.z, me.yaw, me.pitch];
    for (const code of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'Space']) dispatchEvent(new KeyboardEvent('keyup', { code }));
    this.btn.style.display = this.touch ? 'block' : 'none';
    this.tip.textContent = this.touch ? 'Води пальцем по небу · 🐾 назад' : 'Води мишею по небу · E або Esc: назад';
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, t = calm ? '.15s' : '.55s'; this.el.style.transition = `opacity ${t}`; this.el.style.visibility = 'visible'; this.el.style.pointerEvents = 'auto'; this.draw(); this.el.style.opacity = 1; C.sfx.creak();
  }
  close() {
    if (!this.on) return; this.on = false; this.fingers = {}; const s = this.el.style; s.transition = 'opacity .3s, visibility 0s .3s'; s.opacity = 0; s.visibility = 'hidden'; s.pointerEvents = 'none';
  }
  drive(dx, dy, k) { const T = this.scope, per = HALF / this.radius(); T.aim(T.wantAz - dx * per * k, T.wantAlt - dy * per * k); }
  radius() { return Math.min(innerWidth, innerHeight) * .47; }
  tick(dt) {
    const T = this.scope, { C } = T, { me } = C; if (!C.playing() || document.body.classList.contains('panel')) return this.close();
    [me.x, me.y, me.z, me.yaw, me.pitch] = this.stay; me.vx = me.vy = 0;
    for (const o of THINGS) { if (this.now.has(o.id)) continue; if (Math.hypot(o.az - T.az, o.alt - T.alt) > NEAR) { this.hold[o.id] = 0; continue; } if ((this.hold[o.id] = (this.hold[o.id] || 0) + dt) >= 1) this.find(o); }
    if (this.until && C.T() > this.until) { this.until = 0; this.label.style.opacity = 0; }
    this.draw();
  }
  find(o) {
    const { C } = this.scope, fresh = !this.seen.includes(o.id); this.now.add(o.id);
    if (fresh) { this.seen.push(o.id); try { localStorage.setItem(KEY, JSON.stringify(this.seen)); } catch (e) { } }
    const n = THINGS.filter(q => this.seen.includes(q.id)).length; this.label.textContent = o.name + (fresh ? (n === THINGS.length ? ' · усе небо знайдено! 🎉' : ` · знайдено ${n} з ${THINGS.length}`) : ''); this.label.style.opacity = 1; this.until = C.T() + 4;
    [1568, 2093, 2637].forEach((f, i) => C.tone(f, .7, 'sine', .035, i * .12)); this.drawn = '';
  }
  draw() {
    const T = this.scope, W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1), key = [W, H, dpr, T.az.toFixed(4), T.alt.toFixed(4), this.now.size].join(); if (key === this.drawn) return; this.drawn = key;
    this.tip.style.bottom = `calc(${this.touch && W < H ? 118 : 14}px + env(safe-area-inset-bottom))`;   /* upright, the line goes above the button */
    const cv = this.cv; if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const x = cv.getContext('2d'), R = this.radius(), S = R / HALF, cx = W / 2, cy = H / 2, X = az => cx - (az - T.az) * S, Y = alt => cy - (alt - T.alt) * S, u = R / 300, dot = (a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.clip();
    const sky = x.createLinearGradient(0, Y(0), 0, Y(1)); sky.addColorStop(0, '#35477c'); sky.addColorStop(.2, '#1a2552'); sky.addColorStop(.55, '#0c1232'); sky.addColorStop(1, '#05081b'); x.fillStyle = sky; x.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    for (let i = 0; i < 16; i++) { const az = -1.6 + i * .15, a = X(az), b = Y(.3 + i * .055); if (Math.abs(a - cx) > R * 1.6 || Math.abs(b - cy) > R * 1.6) continue; const g = x.createRadialGradient(a, b, 0, a, b, .2 * S); g.addColorStop(0, '#8fa2e414'); g.addColorStop(1, '#8fa2e400'); x.fillStyle = g; x.fillRect(cx - R, cy - R, 2 * R, 2 * R); }
    for (const [az, alt, r, c, a] of STARS) { const p = X(az), q = Y(alt); if (Math.abs(p - cx) > R || Math.abs(q - cy) > R) continue; x.globalAlpha = a; dot(p, q, r * u, c); }
    x.globalAlpha = 1;
    for (const o of THINGS) {
      const p = X(o.az), q = Y(o.alt); if (Math.abs(p - cx) > R + .25 * S || Math.abs(q - cy) > R + .25 * S) continue; const lit = this.now.has(o.id);
      if (o.stars) { const P = o.stars.map(([a, b]) => [p + a * S, q - b * S]); x.strokeStyle = lit ? '#ffd166c0' : '#9fb6ff38'; x.lineWidth = (lit ? 2 : 1.2) * u; x.beginPath(); for (const [a, b] of o.lines) { x.moveTo(...P[a]); x.lineTo(...P[b]); } x.stroke(); for (const [a, b] of P) { dot(a, b, 9 * u, '#cfe0ff1c'); dot(a, b, 3.2 * u, '#fff7dc'); } }
      else if (o.id === 'moon') { const r = .075 * S, g = x.createRadialGradient(p, q, r * .9, p, q, r * 2.1); g.addColorStop(0, '#fff3cc40'); g.addColorStop(1, '#fff3cc00'); x.fillStyle = g; x.fillRect(p - r * 2.1, q - r * 2.1, r * 4.2, r * 4.2); x.drawImage(this.moon, p - r, q - r, 2 * r, 2 * r); }
      else { const r = .022 * S; x.save(); x.translate(p, q); x.rotate(-.35); const ring = (from, to) => { for (const [k, w, c] of [[2.15, .3, '#e8d6a8'], [1.7, .34, '#b99d74']]) { x.strokeStyle = c; x.lineWidth = r * w; x.beginPath(); x.ellipse(0, 0, r * k, r * k * .34, 0, from, to); x.stroke(); } }; ring(PI, 2 * PI); const g = x.createLinearGradient(0, -r, 0, r); ['#c9a46a', '#f0dcae', '#d8b77e', '#f3e3bb', '#a9814f'].forEach((c, i) => g.addColorStop(i / 4, c)); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); ring(0, PI); x.restore(); }
    }
    /* hills, then firs with snow on them */
    for (const row of [0, 1]) {
      x.fillStyle = row ? '#0a1126' : '#17213f'; x.beginPath(); x.moveTo(cx - R, cy + R); for (let p = -R; p <= R + 8; p += 8) { const az = T.az - p / S; x.lineTo(cx + p, Y(ridge(az, row))); } x.lineTo(cx + R, cy + R); x.fill();
      for (const [az, base, h, k] of FIRS) { if (k !== row) continue; const p = X(az); if (Math.abs(p - cx) > R + 20) continue; const foot = Y(ridge(az, row) - .008), tall = h * S, w = tall * .3; x.fillStyle = row ? '#070c1c' : '#111a35'; x.beginPath(); for (let i = 0; i < 3; i++) { const top = foot - tall + i * tall * .24, low = top + tall * .48, half = w * (.6 + i * .28); x.moveTo(p, top); x.lineTo(p + half, low); x.lineTo(p - half, low); x.closePath(); } x.fill(); x.fillStyle = row ? '#8ea3cc70' : '#8ea3cc40'; x.beginPath(); x.moveTo(p, foot - tall); x.lineTo(p + w * .22, foot - tall * .8); x.lineTo(p - w * .22, foot - tall * .8); x.fill(); }
    }
    const v = x.createRadialGradient(cx, cy, R * .62, cx, cy, R); v.addColorStop(0, '#0000'); v.addColorStop(.75, '#0009'); v.addColorStop(1, '#000'); x.fillStyle = v; x.fillRect(cx - R, cy - R, 2 * R, 2 * R); x.restore();
    x.strokeStyle = '#ffffff30'; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, 11, 0, 7); x.stroke();
  }
}
