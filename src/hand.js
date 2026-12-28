/* One pair of hands. The new things of the library and the gym (a cookie, a printed sheet, a book, water) register here while they are held, so that only one thing is carried at a time,
   together with what was carried before: the coffee, the pot of soup, a dog bed, a pair of gloves, a plant. */
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const FULL = 'Спершу звільни руки 🙌';
/* what else can be in the hands */
const other = C => C.floors.up.coffee.held || C.kitchen.meal.carry || C.wardrobe.hold || C.wardrobe.boxer || C.plants.held;
export class Hand {
  constructor(C) { this.C = C; this.it = null; this.low = []; C.hand = this; }
  /* what can be done right now with what is held, wherever the player aims */
  act() { const h = this.low.find(h => h.on()), e = h && (typeof h.e === 'function' ? h.e() : h.e); return e || null; }
  /* true = the hands are free; otherwise says why not */
  free() { if (!this.it && !other(this.C)) return true; this.C.toast(FULL); return false; }
  /* it = { drop() }: drop puts the thing back where it belongs */
  set(it) { this.it = it; }
  clear(it) { if (this.it === it) this.it = null; }
  tick() { const it = this.it; if (it && (!this.C.playing() || other(this.C))) { this.it = null; it.drop(); } }
  /* a hit that is there while the player aims at nothing else; on() says when */
  hits(on, name, e, f) { const { C } = this, { me } = C; this.low.push({ on, e }); C.hit({ zone: '*', low: 1, reach: 1e4, when: on, box: () => [me.x - 9, me.x + 9, me.y - 9, me.y + 9, me.z - 60, me.z + 60], name, e, f }); }
}
/* a thing into the camera (layer 6, as the coffee cup) or back into the room, keeping its place for the flight */
export function inHand(C, o, on, group) { (on ? C.cam : group).attach(o); o.traverse(q => { if (on) q.layers.enable(6); else q.layers.disable(6); }); }
/* a flight from where the thing is now to a place and a turn; arc = how high it rises on the way */
export function flight(o, to, rot, d = .45, s = 1, arc = 0) { return { o, t: 0, d, arc, p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.x, to, q1: new THREE.Quaternion().setFromEuler(rot || new THREE.Euler()), s1: s }; }
export function fly(m, dt) { m.t += dt; const u = Math.min(1, m.t / m.d), k = u * u * (3 - 2 * u); m.o.position.lerpVectors(m.p, m.to, k); m.o.position.z += Math.sin(k * Math.PI) * m.arc; m.o.quaternion.slerpQuaternions(m.q, m.q1, k); m.o.scale.setScalar(m.s + (m.s1 - m.s) * k); return u >= 1; }
/* on a narrow screen what is held at the side moves towards the middle */
export const side = cam => Math.min(1, cam.aspect / 1.6);
export { V };
