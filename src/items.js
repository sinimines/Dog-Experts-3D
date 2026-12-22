/* New things for the room go here. Everything in this file is lit live, so nothing has to be re-baked in Blender.
   main room x: −130 … 130, y: 0 (window wall) … −285 (entrance); lounge x: 136 … 336, y: −95 … −285, z: 0 (floor) … 90 (ceiling). A person is about 32 tall.

   Example, a little table with a cake the player can taste:

     const cake = make(g => { g.cyl(0, 0, 0, 12, 1.2, mat('#6a3f20', .5)); g.cyl(0, 0, 12, 13, 9, mat('#96653f', .4, { kind: 'woodx', scale: 8 })); g.cyl(0, 0, 13, 18, 5, fabric('#ffd1e6')); });
     cake.position.set(-20, -230, 0); scene.add(moving(cake)); solidDisc(-20, -230, 9);
     hit({ box: [-29, -11, -239, -221, 0, 20], name: 'Торт', e: ['скуштувати', () => { sfx.crunch(); say('cake', 'Ням! 🎂', () => V(-20, -230, 26)); }] });
*/
import { make, mat, fabric } from './mesh.js';
export default function addItems({ scene, room, N, P, hit, solidBox, solidDisc, say, sfx, FX, shadow, moving, after, V }) {
}
