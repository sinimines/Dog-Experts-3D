/* The record player next to the neon sign in the library: a small cabinet with records, a turntable, a speaker and the sleeve of the record that is on.
   E: the needle goes down and Anna's own song plays (audio/biblioteka.mp3, 3:06); once more, or when the song is over, the arm goes back. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { moving } from './render.js';
export const SONG = 'audio/biblioteka.mp3';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, Y0 = 715, pick = a => a[Math.floor(Math.random() * a.length)];
const AT = [129, 1.2], TOP = 18, PLATE = [-3.6, 8.2], DECK = TOP + 2.9, PIVOT = [-10, 4.4];                       // the cabinet stands with its back to the wall y = 715; the rest is counted from its middle
const REST = 0, START = .4, END = .74, SPEED = 100 / 3 / 60 * 2 * PI, LONG = 185.7;                               // angles of the arm: on its holder, at the edge of the record, at its label
const HEAR = ['Яка гарна пісня! 🥹', 'Зроби трохи гучніше 🎶', 'Під таке добре читати 📖', 'Хто це співає? Дуже гарно 💛'];
const COVERS = ['#c9748c', '#3f6f7a', '#e3cf9d', '#7a4a6e', '#c98a3c', '#2f4a6e', '#d9d0c0', '#a8433f', '#5f7f52'];
const cabinet = q => {
  const W = mat('#7a4f33', .45, { kind: 'woodx', scale: 8, c2: '#573521' }), D = mat('#5f3d27', .5, { kind: 'woodz', scale: 8 }), IN = mat('#3a2620', .8), B = mat('#d9ae5f', .3, { metal: .5 });
  q.box(-12, 12, 0, 15, TOP - 1.2, TOP, W, .3); q.box(-12, 12, 0, 15, 4, 5.2, W, .3); for (const x of [-12, 10.8]) q.box(x, x + 1.2, 0, 15, 4.6, TOP - .6, W, .3); q.box(-11, 11, .2, .9, 5, TOP - 1, IN, .1); q.box(1.6, 2.6, .6, 14.2, 5, TOP - 1, W, .1);
  for (const x of [-10.2, 10.2]) for (const y of [2, 13]) q.limb([[x, y, 4.4], [x * 1.05, y + (y > 5 ? .7 : -.4), .5]], [.75, .45], D);
  q.box(2.9, 10.6, 13.6, 14.5, 5.5, TOP - 1.5, D, .2); q.ball(4, 14.9, 11.2, .5, B, 10);
  for (let i = 0; i < 15; i++) { const x = -10.4 + i * .78, h = 9.7 + (i * 7 % 5) * .12; q.box(x, x + .55, 3.2 + (i * 5 % 4) * .22, 13.2 + (i * 5 % 4) * .22, 5.2, 5.2 + h, mat(COVERS[i * 4 % COVERS.length], .7), .05); }
};
const deck = q => {
  const W = mat('#9a6a42', .4, { kind: 'woodx', scale: 9, c2: '#6f4629' }), T = mat('#e9dfcf', .35), K = mat('#22202a', .35), S = mat('#c9ccd4', .2, { metal: .7 }), [x, y] = PLATE;
  q.box(-11.6, 4, 2.6, 14, TOP + .5, TOP + 2, W, .35); q.box(-11.3, 3.7, 2.9, 13.7, TOP + 1.9, TOP + 2.3, T, .15); for (const a of [-10.6, 3]) for (const b of [3.8, 12.8]) q.cyl(a, b, TOP, TOP + .6, .7, K, .7, 12);
  q.lathe(x, y, [[0, TOP + 2.2], [5.2, TOP + 2.2], [5.3, TOP + 2.7], [0, TOP + 2.75]], S, 48); q.cyl(PIVOT[0], PIVOT[1], TOP + 2.2, TOP + 3.7, .85, S, .7, 18);
  q.cyl(2.6, 12.6, TOP + 2.2, TOP + 2.7, .6, S, .55, 16); q.box(-10.5, -9.5, 12.4, 12.8, TOP + 2.2, TOP + 3.5, K, .05);
  /* the speaker */
  q.box(5.4, 11.2, 3.6, 10, TOP, TOP + 9.4, W, .4); q.box(5.9, 10.7, 9.8, 10.2, TOP + .5, TOP + 8.9, K, .15); for (const [z, r] of [[3.1, 1.95], [6.9, 1.1]]) { q.torus(8.3, 10.25, TOP + z, r, .16, S, 'y', 28); q.se(8.3, 10.1, TOP + z, r * .8, .3, r * .8, mat('#4a4654', .6), 1, 1, 20, 10); q.ball(8.3, 10.3, TOP + z, r * .3, S, 10); }
};
/* the sleeve leaning against the wall: a sun, its rays and a sound wave */
const sleeve = q => { const P = mat('#38255e', .6), G = mat('#ffcf6b', .5), R = mat('#ff7f9f', .5); q.box(-4.6, 4.6, -.15, .15, 0, 9.2, P, .05); q.se(0, .16, 5.6, 1.7, .1, 1.7, G, 1, 1, 24, 8); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, c = Math.cos(a), s = Math.sin(a); q.tube([[c * 2.2, .2, 5.6 + s * 2.2], [c * 2.9, .2, 5.6 + s * 2.9]], .13, G); } q.tube(Array.from({ length: 33 }, (_, i) => [-3.8 + i * .2375, .2, 1.5 + Math.sin(i * .8) * .75 * Math.sin(i / 32 * PI)]), .14, R); };
const record = q => { const K = mat('#15131a', .22), G = mat('#2c2933', .3), L = mat('#ff7f9f', .5), Y = mat('#ffcf6b', .5); q.lathe(0, 0, [[0, 0], [4.9, 0], [4.95, .1], [4.9, .2], [0, .2]], K, 56); for (const r of [2.3, 2.9, 3.5, 4.1, 4.6]) q.torus(0, 0, .19, r, .035, G, 'z', 48); q.cyl(0, 0, .18, .26, 1.7, L, 1.7, 32); q.box(.55, 1.35, -.32, .32, .24, .31, Y, .02); q.box(-1.3, -.6, -.1, .1, .24, .31, mat('#fff4dc', .5), .02); q.cyl(0, 0, .2, .75, .16, mat('#c9ccd4', .2, { metal: .7 }), .1, 10); };
/* the arm lies along +y from its pivot; the needle is the far end */
const arm = q => { const S = mat('#d7dae2', .2, { metal: .7 }), K = mat('#22202a', .4); q.tube([[0, -1.7, .2], [0, 0, .2], [0, 5.4, .1], [.35, 7, -.05]], .17, S); q.cyl(0, 0, -.4, .55, .5, S, .45, 16); q.limb([[0, -2.3, .2], [0, -1.3, .2]], [.6, .6], K); q.box(.02, .72, 6.7, 8, -.3, .15, K, .08); q.cyl(.37, 7.6, -.5, -.25, .06, S, .1, 6); };
export class Vinyl {
  constructor(L) {
    const { C } = L; Object.assign(this, { L, C, spin: 0, arm: 0, lift: 1, near: 1, note: 0, said: 0 }); const put = (o, x = 0, y = 0, z = 0) => L.put(o, AT[0] + x, AT[1] + y, z);
    put(make(q => { cabinet(q); deck(q); })); const s = put(make(sleeve), -3.6, .75, TOP); s.rotation.x = .1;
    this.disc = put(moving(make(record)), ...PLATE, DECK - .15); this.bar = put(moving(make(arm)), ...PIVOT, DECK + 1.1); this.led = put(new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), new THREE.MeshBasicMaterial()), .9, 12.9, TOP + 2.4);
    C.solidBox(AT[0] - 12.4, AT[0] + 12.4, Y0, Y0 + AT[1] + 15.4);
    C.hit({ box: [AT[0] - 12, AT[0] + 12, Y0, Y0 + AT[1] + 15, 3, TOP + 10], name: 'Вініловий програвач', e: () => [this.on ? 'зняти голку' : 'поставити пісню', () => this.on ? this.stop() : this.start()] });
  }
  get on() { return this.C.tape(SONG); }
  say(t, d) { this.C.say('vinyl', t, () => V(AT[0] - 2, Y0 + 9, TOP + 14), d); }
  start() { const { C } = this; C.sfx.click(); for (let i = 0; i < 6; i++) C.noise2(.02, .1, 'highpass', 3000, 1, .15 + i * .11 + Math.random() * .05); this.near = 1; C.playTape(SONG, .75); this.say('🎶 Авторська пісня Анни', 3.4); this.said = C.T() + 9; }
  stop() { const { C } = this; C.noise2(.16, .14, 'bandpass', 2400, 2, 0, 700); C.stopTape(SONG); }
  tick(dt) {
    const { C } = this, on = this.on, here = C.st.floor === 1, E = k => 1 - Math.exp(-dt * k);
    /* full sound in the library, a little less at the far window, only a murmur in the rest of the house */
    if (on) { const far = here ? Math.hypot(C.me.x - AT[0], C.me.y - Y0) : 0; this.near += ((here ? 1 - .4 * Math.min(1, Math.max(0, far - 50) / 170) : .12) - this.near) * E(3); C.tapeNear(this.near); }
    if (!here) return;
    const t = C.tapeTime(SONG) || 0, want = on ? START + (END - START) * Math.min(1, t / LONG) : REST; this.lift += ((on && Math.abs(want - this.arm) < .03 ? 0 : 1) - this.lift) * E(7); this.arm += (want - this.arm) * E(on || this.lift > .6 ? 5 : 0); this.spin += ((on ? SPEED : 0) - this.spin) * E(2.5);
    this.disc.rotation.z -= this.spin * dt; this.bar.rotation.z = -this.arm; this.bar.rotation.x = this.lift * .09; this.led.material.color.set(on ? '#7dffb0' : '#5a2a30').multiplyScalar(on ? 1.5 : .8);
    if (!on) return; if ((this.note -= dt) < 0) { this.note = .55 + Math.random() * .5; C.FX.add(pick(['♪', '♫']), V(AT[0] + 8, Y0 + 13, TOP + 9), { size: 4, color: pick(['#ffd1e6', '#ffe2a8', '#c9e8ff']), v: V(-1, 3, 8), life: 2.4, sway: 6 }); }
    if (this.said && C.T() > this.said) { this.said = 0; const a = pick(C.guests.list.filter(a => a.dest === 'work' && a.mode === 'there')); if (a) C.say(a.n, pick(HEAR)); }
  }
}
