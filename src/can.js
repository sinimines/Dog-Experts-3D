/* The dustbin by the porch: the tied bag from the kitchen (cupboards.js) flies into it. Coordinates of the yard (yard.js); it is a solid thing for everybody who walks there. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
export const CAN = [-78, -32], H = 21;
export function streetCan(world) {
  const g = new THREE.Group(), G = mat('#3f6b52', .45), D = mat('#2b4a3a', .5), K = mat('#23262b', .6), W = mat('#f4f7ff', .9, { kind: 'noise', scale: 5, c2: '#dfe8fb', bump: .5 }); g.position.set(CAN[0], CAN[1], 0);
  g.add(make(q => {
    /* four walls and a floor, so that it is hollow when the lid is up */
    q.box(-8, 8, -6.4, 6.4, 2.4, 3.2, D, .2); for (const s of [-1, 1]) { q.box(s * 8 - .4, s * 8 + .4, -6.4, 6.4, 2.4, H, G, .3); q.box(-8, 8, s * 6.4 - .4, s * 6.4 + .4, 2.4, H, G, .3); q.box(s * 8.5 - .5, s * 8.5 + .5, -6.8, 6.8, H - 2, H - .6, D, .3); q.sub(s * 6.2, 5.2, 2.2, { ry: Math.PI / 2 }).cyl(0, 0, -.8, .8, 2.2, K, 2.2, 18); q.box(s * 6 - .8, s * 6 + .8, -6, -4.4, 0, 2.6, K, .2); }
    q.box(-8.6, 8.6, -7, -6.2, H - 2, H - .6, D, .3); for (const x of [-4, 0, 4]) q.box(x - .45, x + .45, -6.95, -6.6, 5, H - 4, D, .15);
    for (const [x, y, r] of [[-6, -6, 5], [4, -7, 4.4], [9, 2, 4], [-9, 3, 4.6]]) q.se(x, y, 0, r, r * .8, 1.6, W, 1, 1, 14, 6);
  }));
  const lid = new THREE.Group(); lid.position.set(0, 6.8, H); lid.add(make(q => { q.box(-8.9, 8.9, -14, .4, 0, 1.3, D, .4); q.box(-3, 3, -14.7, -13.8, .2, 1, K, .3); q.se(0, -6.6, 1.45, 8, 6, 1.3, W, .9, .6, 20, 8); })); g.add(lid); world.add(g);
  return { g, lid, k: 0, want: 0, solid: { x0: CAN[0] - 9, x1: CAN[0] + 9, y0: CAN[1] - 7.4, y1: CAN[1] + 7.4 }, tick(dt) { if (this.k === this.want) return; const d = this.want - this.k; this.k = Math.abs(d) < .005 ? this.want : this.k + d * (1 - Math.exp(-dt * 11)); lid.rotation.x = -1.9 * this.k; } };
}
