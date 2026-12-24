/* The two doors. Everybody who is called comes in through the front one (where the game begins); the left one leads to the kitchen.
   A door never opens into somebody and never closes on anybody; the leaf itself is solid, it moves you aside. */
import * as THREE from 'three';
import { KIT, floorOf } from './nav.js';
import { LITMAT } from './mesh.js';
import { snowman, Person } from './people.js';
import { moving } from './render.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, ez = u => u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, LEN = 33.4;
export const STEP = [0, -303], YARD = [46, -313];                            // the doorstep, and where people come from: round the corner, out of sight
class Door {
  constructor(C, node, hinge, a0, turn, way) { Object.assign(this, { C, node, hinge, a0, turn, way, k: 0, until: 0, want: 0, sign: 1 }); this.discs = [6, 13, 20, 27, 32.4].map(d => { const s = C.solidDisc(0, 0, 2.3); s.dyn = 1; s.off = true; s.d = d; return s; }); }
  get a() { return this.a0 + this.node.rotation.z; }
  /* is a circle inside the part of the floor that the leaf sweeps? */
  swept(x, y, r, sign = this.sign) { const dx = x - this.hinge[0], dy = y - this.hinge[1], d = Math.hypot(dx, dy); if (d > LEN + r + 1.5) return false; let b = (Math.atan2(dy, dx) - this.a0) * sign; b = Math.atan2(Math.sin(b), Math.cos(b)); const m = (r + 3) / Math.max(d, 1); return b > -m && b < this.turn + m; }
  people(f) { const { P } = this.C; for (const k in P) { const p = P[k]; if (p.root.visible && p.root.parent && !(p.S && p.root.position.z > 9) && f(p.root.position, p)) return p; } return null; }
  tick(dt) { const { C } = this, T = C.T(), open = this.want || T < this.until || (this.k > .05 && (this.way(C.me.x, C.me.y) || this.people(r => this.way(r.x, r.y))));
    /* the kitchen door swings both ways: away from whoever opens it */
    if (this.both && open && this.k === 0) { const busy = s => !!this.people(r => this.swept(r.x, r.y, 7, s)) + this.swept(C.me.x, C.me.y, 4, s); const a = busy(1), b = busy(-1); this.sign = a && !b ? -1 : b && !a ? 1 : this.sign; if (a && b) { this.held = (this.held || 0) + dt; if (this.held < 2.5) return; } this.held = 0; }
    const jam = open ? this.k < .97 && !this.both && this.people(r => this.swept(r.x, r.y, 7) && !this.way(r.x, r.y)) : this.k > .03 && (this.people(r => this.swept(r.x, r.y, 7)) || this.swept(C.me.x, C.me.y, 4)); this.jam = !!jam && open;
    const was = this.k; if (!jam) this.k = Math.max(0, Math.min(1, this.k + (open ? 2 : -1.6) * dt)); if ((was === 0 && this.k > 0) || (was === 1 && this.k < 1)) C.sfx.creak(); if (was > 0 && this.k === 0) C.sfx.thud();
    this.node.rotation.z = ez(this.k) * this.turn * this.sign; const a = this.a; for (const s of this.discs) { s.off = this.k < .03; s.x = this.hinge[0] + Math.cos(a) * s.d; s.y = this.hinge[1] + Math.sin(a) * s.d; } }
  block(extra) { if (this.k > .03) for (const s of this.discs) extra.push([s.x, s.y, 2.6, '']); if (!this.both && this.k > .3) extra.push([-23, -255, 4.5, ''], [-24, -268, 5, '']); }                       // behind the open front door there is no room for a head with its hair
}
export class Doors {
  constructor(C) {
    this.C = C; const { N, scene, hit, sfx, say, solidBox, st, note, P } = C; N.door.material = LITMAT;                                   // the leaf swings from one light into the other: lit where it is
    this.front = new Door(C, N.fdoor, [-17, -286.4], 0, 1.62, (x, y) => x > -20 && x < 20 && y > -304 && y < -279); this.kit = new Door(C, N.door, [-131.4, -97], -PI / 2, 1.45, (x, y) => x > -146 && x < -125 && y > -135 && y < -93); this.kit.k = this.kit.want = this.kit.both = 1; this.kit.shut = solidBox(-139, -128, KIT.dy0, KIT.dy1); this.kit.shut.off = true; this.kit.shut.dyn = 1;
    /* walls round the kitchen */
    for (const b of [[-138, -127, -296, -251], [-138, -127, -229, KIT.dy0], [-138, -127, KIT.dy1, 20], [-420, -138, KIT.y1, 60], [-420, -138, -228, KIT.y0], [-420, KIT.x0, -320, 60]]) solidBox(...b);
    const flip = () => { const d = this.kit; d.want = d.want ? 0 : 1; if (!d.want) d.until = 0; sfx.click(); };
    hit({ box: [-137, -128, -131, -97, 0, 58], name: 'Двері на кухню', reach: 110, when: () => this.kit.k < .5, e: ['відчинити', flip] }); hit({ box: () => this.kit.sign > 0 ? [-131, -98, -105, -93, 0, 58] : [-165, -132, -105, -93, 0, 58], name: 'Двері на кухню', when: () => this.kit.k > .5, e: ['зачинити', flip] });
    /* «who is there?»: a snowman or a courier on the doorstep */
    this.v = { on: 0, kind: 1 }; this.snow = snowman(); this.snow.position.set(...STEP, -.2); this.snow.rotation.set(0, 0, PI, 'ZXY'); this.snow.visible = false; this.cour = new Person('Courier').place(...STEP, 0, PI); this.cour.setPose('give'); this.cour.hold('pizza'); this.cour.root.visible = false; scene.add(moving(this.snow), moving(this.cour.root));
    this.who = ['хто там?', () => { const v = this.v; if (v.on || C.guests.list.some(a => a.p.root.position.y < -262)) return; v.on = C.T(); v.kind ^= 1; v.said = 0; sfx.knock(); note('door', 0, -280, 50)('Тук-тук! 🚪', 1.2); }];
  }
  /* the way out of the house for the intro: op = how far the front door is open */
  intro(op) { this.op = op; }
  openFront(d) { this.front.until = Math.max(this.front.until, this.C.T() + d); }
  /* is there a free line between the main room and the kitchen? (a, b = [x, y] or points with z) */
  sees(ax, ay, bx, by, z = 0, arch = true) { if (ay > 400 || by > 400) return floorOf(ax, ay) === floorOf(bx, by); const at = x => ay + (by - ay) * (x - ax) / (bx - ax); if (ax > KIT.dx !== bx > KIT.dx) { const y = at(KIT.dx); if (!(this.kit.k > .3 && y > KIT.dy0 && y < KIT.dy1 && z < 58)) return false; } if (arch && ax > 133 !== bx > 133) { const y = at(133); if (!(y > -262 && y < -206 && z < 70)) return false; } return true; }
  tick(dt) { const { C } = this, T = C.T(), v = this.v, u = v.on ? T - v.on : -1;
    /* the kitchen door opens by itself for those who walk through it */
    if (!this.kit.want && this.kit.people((r, p) => (p.speed > 1 || (p.trail && p.trail.length)) && Math.abs(r.x + 134) < 46 && Math.abs(r.y + 114) < 34 && p.trail && p.trail.some(q => q[0] > KIT.dx !== r.x > KIT.dx))) this.kit.until = T + 1.2;
    if (u > .8 && u < 6.4) this.openFront(.1); this.front.tick(dt); this.kit.tick(dt); if (this.op > 0) this.front.node.rotation.z = Math.max(this.front.node.rotation.z, ez(this.op) * 1.8); this.kit.shut.off = this.kit.k > .5;
    const here = v.on && this.front.k > .01; this.snow.visible = !!here && v.kind === 0; this.cour.root.visible = !!here && v.kind === 1; if (this.cour.root.visible) this.cour.update(dt, T); this.snow.rotation.y = Math.sin(T * 5) * .06;
    if (u > 1.5 && !v.said) { v.said = 1; C.sfx.hello(); C.say('vis', v.kind ? 'Піца для Dog Experts! 🍕' : 'Ху-ху! З Новим роком! ⛄', () => V(0, -300, 40), 3.4); for (const n of ['Ashlyn', 'Teresa', 'Ave', 'Lisa', 'Daimon']) { const p = C.P[n]; if (C.guests.free(n)) continue; p.wave(2.2); p.lookAt = [V(0, -300, 28), T + 4]; } }
    if (u > 7.4 && this.front.k < .02) v.on = 0; }
}
