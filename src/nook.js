/* The reading corner by the window: a parrot on a brass ring who repeats everything, and the books on the low shelf.
   The shelf, the rug and the pile of books themselves are built in blender/room_fps.py (nook, nookrug). */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { moving } from './render.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), S2 = [-1, 1], cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const TITLES = ['«Як відповісти котові»', '«Війна і рефанд»', '«1984 тікети»', '«Старий і песик»', '«Гордість і відгуки»', '«Три товариші й одна зірка»'], NEXT = ['«Гамлет» — уже на половині', '«Кобзар» — на вечір', '«Лісова пісня» — під какао', '«Тигролови» — на вихідні'];
const WORDS = ['Непогано! Непогано! 🦜', 'Бути чи не бути… 🦜', 'Тихо! Соня читає! 🦜', 'Ще одна глава! 🦜'];
export class Nook {
  constructor(C) {
    this.C = C; const { scene, hit, sfx, say, FX, note } = C; this.t0 = -9; this.next = 14; let n = 0, b = 0, w = 0;
    const g = this.g = new THREE.Group(); g.position.set(-109, -68, 89.4); scene.add(g); const BR = mat('#e9c15c', .25, { metal: .8 }), GR = mat('#2ea05a', .7), GD = mat('#1f7d4c', .7), BL = mat('#2f62c8', .65), RD = mat('#e0413f', .65), YL = mat('#f0c64a', .4), INK = mat('#17121f', .25), WH = mat('#fbf7ee', .5);
    g.add(moving(make(q => { q.cyl(0, 0, -.6, .6, 1.1, BR); for (let i = 0; i < 10; i++) q.torus(0, 0, -1.6 - i * 1.95, 1.05, .2, BR, i % 2 ? 'x' : 'y', 12); q.torus(0, 0, -27.4, 6.7, .42, BR, 'y', 40); q.ball(0, 0, -20.7, .8, BR, 10); })));
    const p = this.p = new THREE.Group(); p.position.set(0, 0, -33.6); g.add(p);                                    // he stands on the lowest point of the ring
    p.add(moving(make(q => { q.limb([[0, .3, 2], [0, .1, 4.2], [0, -.2, 6.6]], [1.9, 2.3, 1.8], GR); q.se(0, -1.2, 4, 1.5, 1.3, 2.2, mat('#7fce5a', .7)); q.limb([[0, .9, 1.4], [0, 1.7, -2.4], [0, 1.9, -6.2]], [1.1, .85, .4], BL); for (const s of S2) { q.limb([[s * .55, 1, 1], [s * 1, 1.7, -2], [s * 1.2, 1.8, -4.4]], [.6, .5, .25], RD); q.limb([[s * .8, -.3, .9], [s * .8, -.5, .35]], [.42, .4], YL); for (const u of [-.35, .35]) q.limb([[s * .8 + u, -.5, .5], [s * .8 + u, -.75, -.1]], [.22, .16], YL); } })));
    this.wings = S2.map(s => { const o = new THREE.Group(); o.position.set(s * 1.75, .2, 6); o.add(moving(make(q => { q.se(s * .35, .3, -2.1, .62, 1.5, 2.7, GD); q.limb([[s * .45, .7, -2.4], [s * .4, 1.3, -5]], [.8, .3], BL); q.se(s * .5, 0, -.6, .55, 1.1, 1, RD); }))); p.add(o); return o; });
    const h = this.h = new THREE.Group(); h.position.set(0, -.4, 8); p.add(h); h.add(moving(make(q => { q.se(0, 0, .6, 2, 2, 2, RD, 1, 1, 20, 14); for (const s of S2) { q.se(s * 1.15, -1.15, .75, .75, .7, .85, WH); q.ball(s * 1.32, -1.72, .85, .34, INK, 10); q.ball(s * 1.4, -1.98, 1, .1, WH, 6); } q.limb([[0, -1.7, .7], [0, -2.9, .5], [0, -3.2, -.6]], [.8, .6, .16], INK); q.limb([[0, -.2, 2.3], [0, .5, 3.3], [0, 1.3, 3.6]], [.5, .36, .12], YL); q.limb([[0, .3, 2.1], [0, 1.1, 2.7], [0, 1.9, 2.7]], [.45, .3, .1], BL); })));
    this.jaw = moving(make(q => { q.limb([[0, -1.6, 0], [0, -2.4, -.4]], [.5, .2], mat('#3a3040', .3)); })); h.add(this.jaw);
    const at = () => V(-109, -68, 72); this.talk = (text, d) => { this.t0 = C.T(); say('parrot', text, at, d); };
    const caw = () => { for (const k of [0, .3]) C.tone(1500 + Math.random() * 200, .1, 'sawtooth', .02, k, 900); };
    hit({ box: [-116, -102, -72, -64, 51, 72], name: 'Папуга', reach: 105, e: ['привітатися', () => { caw(); this.talk(WORDS[w++ % WORDS.length]); }], f: ['хай повторить', () => { caw(); const s = C.said(); this.talk(s ? '🦜 ' + s : 'Скажіть щось! 🦜', 2.6); }] });
    const sh = note('nook', -72, -12, 34); hit({ box: [-118, -57, -13.5, 0, 0, 26.5], name: 'Полиця з книжками', e: ['витягти книжку', () => { sfx.swoosh(); sh(TITLES[n++ % TITLES.length] + ' 📚'); }], f: ['хто там шурхотить?', () => { sfx.pop(); FX.add('🐛', V(-70, -15, 27), { size: 4.4, v: V(0, -1, 3), life: 2 }); sh('Ням. Гарний сюжет 🐛'); }] });
    hit({ box: [-67, -56.5, -25, -17, 0, 8], name: 'Стосик книжок', e: ['що читати далі?', () => { sfx.swoosh(); note('pile', -61, -21, 15)('📖 ' + NEXT[b++ % NEXT.length]); }] });
  }
  tick(dt) { const { C } = this, T = C.T(), u = T - this.t0, near = C.me.x < 132 && Math.hypot(C.me.x + 109, C.me.y + 68) < 120; if (near && (this.next -= dt) < 0) { this.next = 34 + Math.random() * 26; this.talk(WORDS[1 + Math.floor(Math.random() * 3)]); }
    const on = u < 1.6, k = on ? Math.sin(u / 1.6 * PI) : 0, sw = .035 + .05 * Math.exp(-Math.max(0, u) * .8) * (u < 8 ? 1 : 0); this.g.rotation.set(Math.sin(T * 1.05) * sw * .5, Math.sin(T * 1.35 + .6) * sw, 0); this.h.rotation.set(Math.sin(T * .7) * .08 + k * Math.sin(u * 15) * .12, 0, Math.sin(T * .43) * .45 * (1 - k) + .35 * k); this.jaw.rotation.x = on ? Math.max(0, Math.sin(u * 19)) * .4 : 0;
    const f = u < .9 ? Math.abs(Math.sin(u * 13)) * (1 - u / .9) : 0; this.wings.forEach((o, i) => { o.rotation.y = -S2[i] * (.04 + f * .75); }); this.p.position.z = -33.6 + (u < .4 ? Math.sin(u / .4 * PI) * .5 : 0); }
}
