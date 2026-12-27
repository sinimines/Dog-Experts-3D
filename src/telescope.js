/* A refractor on a wooden tripod at the window of the library. The tube turns on its mount: aim(az, alt).
   az: angle in the floor plane, 0 = straight at the window (+x), positive towards +y; alt: how far up. eye = the eyepiece in the world (for the view through it).
   A real 70/900 has a tube of 90 cm and a tripod of 70–130 cm: here the tube is 18 long and turns 26 above the floor. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { moving } from './render.js';
const PI = Math.PI, AT = [303, 856], PIVOT = 26, cl = (v, a, b) => Math.max(a, Math.min(b, v));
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
    hit({ box: [AT[0] - 9, AT[0] + 9, AT[1] - 9, AT[1] + 9, 0, 33], name: 'Телескоп', e: ['навести на інше', () => { this.view = (this.view + 1) % VIEWS.length; this.aim(...VIEWS[this.view]); sfx.creak(); }] });
  }
  aim(az, alt) { this.wantAz = cl(az, ...AZ); this.wantAlt = cl(alt, ...ALT); }
  /* the lens one looks into, and the way the tube looks */
  get eye() { this.altG.updateWorldMatrix(true, false); return this.altG.localToWorld(new THREE.Vector3(-9.1, 0, 3.1)); }
  get look() { return new THREE.Vector3(Math.cos(this.az) * Math.cos(this.alt), Math.sin(this.az) * Math.cos(this.alt), Math.sin(this.alt)); }
  turn() { this.azG.rotation.z = this.az; this.altG.rotation.y = -this.alt; }
  tick(dt) { const a = this.wantAz - this.az, b = this.wantAlt - this.alt; if (!a && !b) return; const k = 1 - Math.exp(-dt * 3); this.az = Math.abs(a) < .001 ? this.wantAz : this.az + a * k; this.alt = Math.abs(b) < .001 ? this.wantAlt : this.alt + b * k; this.turn(); }
}
