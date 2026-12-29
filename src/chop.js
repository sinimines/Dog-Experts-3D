/* Cutting vegetables on the board beside the stove. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
const PI = Math.PI, CT = 15.4, pick = a => a[Math.floor(Math.random() * a.length)];
export class Chop {
  constructor(K) {
    const { C } = K, { sfx } = C, hit = o => C.hit({ ...o, kit: 1 }); this.K = K; this.C = C;
    /* the chopping board with a beetroot (as in the old kitchen), carrots, a knife */
    K.make(q => { q.box(-6.4, 6.4, -4, 4, 0, .8, mat('#b98a55', .5, { kind: 'woodx', scale: 8 }), .3); const B = mat('#8a1f45', .35), B2 = mat('#c23a68', .4), G2 = mat('#5f9a4a', .5); q.se(-3.2, .6, 2, 1.7, 1.7, 1.35, B, 1, 1, 20, 12); q.tube([[-4.6, .8, 2.4], [-6.4, 1.4, 3.4], [-7.6, 1.2, 3.1]], [.3, .24, .1], G2); q.tube([[-4.6, .5, 2.4], [-6.2, -.4, 3.6], [-7.4, -1, 3.4]], [.3, .24, .1], G2); for (let i = 0; i < 4; i++) q.sub(-.4 + i * .9, .2, 1 + i * .04, { ry: .5 }).cyl(0, 0, 0, .3, 1.25, i % 2 ? B2 : B, 1.25, 18); for (const [x, y, a] of [[2.4, 2.4, .2], [3.2, 3, -.1]]) q.sub(x, y, 1.3, { rz: a, ry: PI / 2 }).lathe(0, 0, [[.06, -2.6], [.62, 1.8], [.4, 2.4]], mat('#f08a2a', .45), 12); }, -228, -53.4, CT);
    this.knife = K.make(q => { q.box(-.1, .1, -2.6, 1.6, 0, 1.1, mat('#e6eaf0', .18, { metal: .35 }), .05); q.box(-.3, .3, 1.5, 4, .3, 1.2, mat('#4a2f1f', .5), .2); }, -224.8, -55, CT + .9); this.knife.rotation.z = .5;
    hit({ box: [-236, -220, -58, -49, CT, CT + 4], name: 'Дошка', e: ['нарізати буряк', () => { K.run(1.3, u => { this.knife.position.z = CT + .9 + Math.abs(Math.sin(u * PI * 5)) * 2; this.knife.position.x = -226.4 + u * 2; this.knife.rotation.z = 0; }, () => { this.knife.position.set(-224.8, -55, CT + .9); this.knife.rotation.z = .5; }); for (let i = 0; i < 5; i++) C.after(i * .26 + .1, () => sfx.tap()); K.say('bo', -228, -54, 25)(pick(['Чик-чик-чик! Руки рожеві 💗', 'Буряк підкорився 🔪', 'Соломкою, як вчила бабуся 👵'])); }] });
  }
  tick(dt) { }
}
