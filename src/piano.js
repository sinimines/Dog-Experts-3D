/* The upright piano in the corner of the lounge, by the aquarium, with its bench. 88 keys, each can be pressed: press(i), i = 0 (the lowest A) … 87.
   For whoever makes the playing: seat (where to sit, feed it to C.sit), keysAt(i) (the top of a key, in the world), press(i, seconds).
   Playing: E sits down on the bench, the key under the crosshair then sounds with E, a click or 🐾; on a computer 1–8 are an octave from the middle C. F plays one of three old tunes.
   Sizes after Yamaha b1 (109 × 148 × 54 cm), pulled to the game's furniture: the keys sit 5 above a seat that is as high as a poker chair. */
import * as THREE from 'three';
import { make, mat, LITMAT } from './mesh.js';
import { moving } from './render.js';
import { piano, duck, JB } from './audio.js';
import { hearing } from './tunes.js';
import { MP } from './multi/hook.js';
const PI = Math.PI, AT = [153.5, -96.3], SEAT_Z = 12.8, KEYW = 23 / 52, BACK = -7, TOP = 17.5;   // TOP = top of a white key
const BLACK = [1, 3, 6, 8, 10];
const NAMES = ['До', 'До♯', 'Ре', 'Ре♯', 'Мі', 'Фа', 'Фа♯', 'Соль', 'Соль♯', 'Ля', 'Ля♯', 'Сі'];
const OCTAVE = [60, 62, 64, 65, 67, 69, 71, 72];   // the keys 1–8
/* three tunes that are nobody's property: [midi, when in beats, how long], seconds per beat */
const line = (from, list) => list.map(([m, len]) => { const n = [m, from, len]; from += len; return n; });
const ODE = [[64, 1], [64, 1], [65, 1], [67, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 1], [60, 1], [62, 1], [64, 1]];
const TUNES = [
  { name: '«Щедрик»', beat: .36, notes: [...[0, 1, 2, 3, 4, 5, 6, 7].flatMap(b => line(b * 3, [[70, 1], [69, .5], [70, .5], [67, 1]])), [63, 12, 3], [62, 15, 3], [60, 18, 3], [58, 21, 3], [55, 24, 4]] },
  { name: '«Jingle Bells»', beat: .34, notes: [...JB.filter(n => n[0] < 32).map(([at, m, len]) => [m, at, len]), [48, 0, 4], [48, 4, 4], [48, 8, 4], [48, 12, 4], [53, 16, 4], [48, 20, 4], [50, 24, 4], [55, 28, 4]] },
  { name: '«Ода радості»', beat: .42, notes: [...line(0, [...ODE, [64, 1.5], [62, .5], [62, 2], ...ODE, [62, 1.5], [60, .5], [60, 2]]), [48, 0, 4], [55, 4, 4], [48, 8, 4], [55, 12, 4], [48, 16, 4], [55, 20, 4], [48, 24, 4], [55, 28, 2], [48, 30, 2]] }];
TUNES.forEach(t => t.notes.sort((a, b) => a[1] - b[1]));
const HEAR = ['Як гарно… зіграй ще 🎶', 'Ой, це моя улюблена! 🥰', 'Аж затишніше стало ✨', 'У нас тут свій концерт 🎹', 'Заслухаєшся… 💛', 'Браво! 👏'];
/* a sharp-edged box, 12 triangles: for the small things, where rounded edges (300 triangles) cannot be seen */
const slab = (q, x0, x1, y0, y1, z0, z1, m) => { const b = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); q.raw(b.attributes.position.array, b.attributes.normal.array, b.index.array, m); b.dispose(); };
export class Piano {
  constructor(C) {
    this.C = C; const { scene, hit, solidBox } = C, g = this.g = new THREE.Group(); g.name = 'піаніно'; g.position.set(...AT, 0); scene.add(g);
    /* local: the back stands on the wall (y = 0), the keys look to −y */
    this.body = moving(make(q => {
      const W = mat('#6e3022', .3, { kind: 'woodz', scale: 7, c2: '#4a1c14' }), L = mat('#8a4128', .28, { kind: 'woodx', scale: 7, c2: '#5e2618' }), D = mat('#321a16', .4),
        B = mat('#d9ae5f', .25, { metal: 1 }), R = mat('#8e2436', .9, { kind: 'velvet' }), P = mat('#f6eeda', .85), INK = mat('#3a2c40', .8);
      /* case: plinth, lower board with a raised frame, upper board, lid */
      q.box(-13.5, 13.5, -7.2, 0, 0, 1.8, D, .5); q.box(-13.1, 13.1, -6.4, 0, 1.6, 15.4, W, .5); q.box(-10.8, 10.8, -6.9, -6.2, 4, 13.2, L, .35); q.box(-9.6, 9.6, -7.2, -6.7, 5.2, 12, W, .25);
      q.box(-13.1, 13.1, -6.2, 0, 15, 25.8, W, .5); for (const s of [-1, 1]) { q.box(s * 9.6 - 2.6, s * 9.6 + 2.6, -6.7, -6, 19.4, 24.4, L, .35); }
      q.box(-14, 14, -6.7, 0, 25.6, 27, W, .6); slab(q, -13.6, 13.6, -6.45, -.2, 25.2, 25.7, B);
      /* keybed, the two cheeks, the strip in front of the keys, red felt and the fallboard behind them */
      q.box(-13.1, 13.1, -11.2, -5.8, 13.6, 15.7, W, .5); for (const s of [-1, 1]) { q.box(s * 12.55 - .95, s * 12.55 + .95, -11.4, -5.8, 13.6, 18.7, L, .7); q.tube([[s * 12.6, -10, 13.9], [s * 12.6, -10.4, 11], [s * 12.6, -10, 7], [s * 12.6, -10.2, 2]], [.95, .6, .5, .75], W, { round: true }); q.box(s * 12.6 - 1, s * 12.6 + 1, -11.2, -6.2, 0, 1.8, D, .5); }
      slab(q, -11.7, 11.7, -11.45, -11, 15, 16.2, L); slab(q, -11.6, 11.6, -7, -6.5, 17.3, 18.3, R); q.box(-11.7, 11.7, -6.9, -6, 18.2, 19, L, .25);
      /* the music desk with an open book of notes */
      q.box(-7.4, 7.4, -8, -6, 19.3, 19.9, L, .25); const d = q.sub(0, -7.1, 19.9, { rx: -.2 }); slab(d, -6.8, 6.8, .1, .6, 0, 1, W);
      for (const s of [-1, 1]) { const p = d.sub(s * 2.85, -.05, 0, { rz: s * .07 }); slab(p, -2.75, 2.75, -.16, .08, .1, 4.6, P); for (const [k, z] of [[0, 3.4], [1, 2.1], [2, .8]]) { for (let i = 0; i < 3; i++) slab(p, -2.3, 2.3, -.2, -.15, z + i * .22, z + i * .22 + .05, INK); for (let n = 0; n < 5; n++) { const x = -1.9 + n * .95, h = z + ((n * 3 + k * 2 + (s > 0)) % 4) * .15; p.ball(x, -.22, h, .17, INK, 6); slab(p, x + .1, x + .16, -.23, -.18, h, h + .75, INK); } } }
      /* a wooden metronome on the lid */
      q.lathe(8.6, -3.6, [[0, 27], [1.7, 27], [1.6, 27.5], [.45, 31.4], [0, 31.6]], L, 4); q.tube([[8.6, -4.8, 27.9], [9.4, -5, 31]], .09, B); q.ball(9.15, -4.96, 30.1, .34, B, 8);
      /* three brass pedals */
      slab(q, -4, 4, -7.3, -6.3, 1.8, 3.4, D); for (const x of [-2.4, 0, 2.4]) q.box(x - .5, x + .5, -9.4, -6.8, 1.9, 2.45, B, .25);
      /* the bench: turned legs, a frame and a velvet cushion, 11.7 high like the poker chairs */
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) q.tube([[sx * 6, -15.5 + sy * 2.2, 9.6], [sx * 6.25, -15.5 + sy * 2.35, 5], [sx * 6.4, -15.5 + sy * 2.45, .4]], [.75, .55, .42], W, { round: true });
      q.box(-7, 7, -18.5, -12.5, 8.6, 10.4, W, .5); q.se(0, -15.5, 10.75, 6.75, 2.85, .98, R, .35, .45, 30, 12); for (const x of [-3.3, 0, 3.3]) q.ball(x, -15.5, 11.62, .22, B, 8);
    }));
    g.add(this.body);
    /* keys: all white ones are one instanced mesh, all black ones another. Each turns about its far end */
    const key = (w, len, h, m) => make(q => slab(q, -w / 2, w / 2, -len, 0, -h, 0, m)).geometry, x0 = -11.5; let nw = 0, nb = 0;
    this.keys = Array.from({ length: 88 }, (_, i) => { const black = BLACK.includes((i + 21) % 12), k = black ? { black, n: nb++, x: x0 + nw * KEYW } : { black, n: nw, x: x0 + (nw++ + .5) * KEYW }; k.a = 0; k.t = 0; return k; });
    const inst = (geo, n) => { const o = new THREE.InstancedMesh(geo, LITMAT, n); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); g.add(o); return o; };
    this.white = inst(key(KEYW - .05, 4, 1, mat('#f4ecda', .3)), nw); this.black = inst(key(KEYW * .6, 2.4, 1.1, mat('#1b1720', .22)), nb);
    this.M = new THREE.Matrix4(); this.live = new Set(); this.keys.forEach((_, i) => this.put(i));
    /* the bench. The player: C.sit(x, y, eye, yaw, out). A guest: place(x, y, z, person), z = how high they sit */
    this.seat = { x: AT[0], y: AT[1] - 15.5, z: SEAT_Z, eye: 32, yaw: .016, person: PI, out: [AT[0] + 16, AT[1] - 16] };
    solidBox(AT[0] - 14, AT[0] + 14, AT[1] - 11.4, AT[1]); solidBox(AT[0] - 7, AT[0] + 7, AT[1] - 18.5, AT[1] - 12.5);
    this.next = 0; this.song = null; this.sat = null; this.said = 0; this.played = 0;
    const seated = () => this.seated, melody = () => [this.song ? 'наступна мелодія' : 'зіграти мелодію', () => this.tune()], box = [AT[0] - 14, AT[0] + 14, AT[1] - 18.5, AT[1], 0, 28];
    hit({ box, name: 'Піаніно', when: () => !this.seated, e: ['сісти за піаніно', () => this.sitDown()], f: melody });
    hit({ box, name: 'Піаніно', low: 1, when: seated, f: melody });
    /* every key is a target of its own while one sits. The aim widens a box by .8 on each side: it is given that much narrower, so that what is hit is exactly the key */
    this.keys.forEach((k, i) => { const w = k.black ? KEYW * .6 : KEYW - .05, len = k.black ? 2.4 : 4, z = k.black ? TOP + .7 : TOP, x = AT[0] + k.x, y = AT[1] + BACK;
      hit({ box: [x - w / 2 + .8, x + w / 2 - .8, y - len + .8, y - .8, z - .2, z - .8], name: 'Піаніно', when: seated, e: ['клавіша ' + NAMES[(i + 21) % 12], () => this.strike(i)], f: melody }); });
    /* added after the listener of the game, so a new action of E has already happened when the tune stops here */
    addEventListener('keydown', e => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || !C.playing()) return; if (e.code === 'KeyE' || e.code === 'KeyR' || e.code === 'KeyG') this.song = null; const n = /^(Digit|Numpad)([1-8])$/.exec(e.code); if (n && this.seated && !document.body.classList.contains('panel')) this.strike(OCTAVE[n[2] - 1] - 21); });
  }
  get seated() { return !!this.sat && this.C.me.seat === this.sat; }
  sitDown() { const { C } = this, s = this.seat; this.song = null; C.sit(s.x, s.y, s.eye, s.yaw, s.out); this.sat = C.me.seat; C.me.pitch = -1.05; C.toast(document.body.classList.contains('touch') ? 'Наведи на клавішу й тисни 🐾' : 'Наведи на клавішу й тисни E, або грай цифрами 1–8 🎹'); }
  put(i) { const k = this.keys[i], o = k.black ? this.black : this.white; this.M.makeRotationX(k.a).setPosition(k.x, BACK, k.black ? TOP + .7 : TOP); o.setMatrixAt(k.n, this.M); o.instanceMatrix.needsUpdate = true; }
  /* the key goes down, stays `hold` seconds and comes back up */
  press(i, hold = .2) { const k = this.keys[i]; if (!k) return; k.t = Math.max(k.t, hold); this.live.add(i); }
  keysAt(i) { const k = this.keys[i]; if (!k) return null; this.g.updateWorldMatrix(true, false); return this.g.localToWorld(new THREE.Vector3(k.x, BACK - (k.black ? 1.9 : 3.3), k.black ? TOP + .7 : TOP)); }
  /* the key and its sound at once; `hand` = the player pressed it, which ends a tune */
  strike(i, hold = .22, hand = true, vol) { const { C } = this; if (hand) this.song = null; this.press(i, hold); piano(i + 21, vol); duck(); this.listen(); if (MULTI) MP.note(i, vol); }
  /* another player strikes it: the key goes down for me too, and my own music steps back only if I am near */
  heard(i, vol, when) { const { C } = this; piano(i + 21, vol, when); C.after(when, () => this.press(i, .22)); if (hearing(C.me, 'piano').k > .45) duck(1.6 + when); }
  /* somebody who is in the lounge says a warm word, now and then */
  listen() { const { C } = this, T = C.T(); if (++this.played < 5 || T < this.said) return; const a = C.pick(C.guests.list.filter(a => { const r = a.p.root.position; return a.mode === 'there' && a.p.root.visible && r.x > 134 && r.x < 345 && r.y < -90 && r.y > -300; })); if (!a) return; this.said = T + 22 + Math.random() * 12; this.played = 0; C.after(.6, () => C.say(a.n, C.pick(HEAR))); }
  tune() { const t = TUNES[this.next]; this.next = (this.next + 1) % TUNES.length; this.song = { list: t.notes, beat: t.beat, t: 0, n: 0 }; this.C.toast('Грає ' + t.name + ' 🎶'); }
  tick(dt) {
    if (this.sat && this.C.me.seat !== this.sat) { this.sat = null; this.song = null; }
    const s = this.song;
    if (s) { if (!this.C.playing() || Math.hypot(this.C.me.x - AT[0], this.C.me.y - AT[1]) > 140) this.song = null; else { s.t += dt; while (s.n < s.list.length && s.list[s.n][1] * s.beat <= s.t) { const [m, , len] = s.list[s.n++]; this.strike(m - 21, Math.min(.6, len * s.beat * .8), false, m < 60 ? .09 : .14); } if (s.n >= s.list.length && s.t > (s.list[s.n - 1][1] + 2) * s.beat) this.song = null; } }
    for (const i of this.live) { const k = this.keys[i]; k.t -= dt; const to = k.t > 0 ? (k.black ? .17 : .14) : 0; k.a += (to - k.a) * (1 - Math.exp(-dt * 30)); if (k.t <= 0 && k.a < .002) { k.a = 0; this.live.delete(i); } this.put(i); }
  }
}
