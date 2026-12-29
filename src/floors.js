/* The two floors that the lift goes to: the library with the coworking above (library.js) and the gym in the basement (gym.js).
   They stand far away on the same map (nav.js, ANNEX). While the player is there, the house is not drawn at all and the shared light uniforms belong to that floor; the light itself is baked (blender/annex.py). */
import * as THREE from 'three';
import { EMIT, LIGHT, KLIGHT, GLOWS, useProbes, probesNow, NL } from './mesh.js';
import { moving, solid } from './render.js';
import { ANNEX, floorOf } from './nav.js';
import { Lift, STOPS } from './lift.js';
import { Library } from './library.js';
import { Gym } from './gym.js';
import { Roof } from './roof.js';
import { Yard } from './yard.js';
import { Hand } from './hand.js';
export const GROUPS = ['base', 'lamp', 'pend', 'neon', 'fire', 'tree'];
export class Floors {
  constructor(C, data) {
    this.C = C; this.now = 0; this.list = []; const { scene, hit, st, sfx } = C, home = new THREE.Group(); home.name = 'ліфт'; scene.add(home); const groups = { 0: home };
    data.forEach(({ N, probes }, i) => { const z = { ...ANNEX[i], N, probes, g: new THREE.Group(), level: {}, off: {}, lines: [], mood: 0 }; for (const k of GROUPS) z.level[k] = new THREE.Color(0, 0, 0); for (const k in N) { const o = N[k]; if (k === 'shell') { o.name = i ? 'bshell' : 'ushell'; z.shell = o; } o.geometry.computeBoundingSphere(); z.g.add(o); if (k !== 'shell') solid(o); } scene.add(z.g); groups[z.f] = z.g; this.list.push(z); });
    new Hand(C); const roof = new Roof(C); groups[2] = roof.root; this.lift = new Lift(C, C.N, groups); this.up = new Library(C, this.list[0]); this.down = new Gym(C, this.list[1]); this.shells = this.list.map(z => z.shell);
    for (const z of this.list) { const s = STOPS[z.f], M = (z.f > 0 ? this.up : this.down).moods; z.moods = M; hit({ box: [s.x - 24, s.x - 17, s.w - 1, s.w + 2, 28, 40], name: 'Світло', reach: 100, e: () => ['настрій: ' + M[(z.mood + 1) % M.length][0], () => { z.mood = (z.mood + 1) % M.length; sfx.chime(); C.toast('Світло: ' + M[z.mood][0]); }] }); }
    this.roof = roof; this.yard = new Yard(C); st.floor = 0; this.VIS = []; window.DX.floors = this;
  }
  /* the roof and the yard have no baked light */
  /* the action key while it is held: the dog course and the street, the bench press */
  hold(on) { const a = this.yard.hold(on), b = this.down.hold(on); return a || b; }
  key(k) { return this.yard.key(k) || this.down.key(k); }
  scene(f) { return f === 4 ? this.C.arcade : f === 3 ? this.yard : this.roof; }
  zone(f) { return this.list.find(z => z.f === f); }
  away(p) { const r = p.root.position; return r.y > 400 || (r.y < -286 && r.x > 200); }
  clamp(x, y, R) { const l = this.lift.clamp(x, y, R); if (l) return l; if (this.C.me.y < 400 || this.C.me.x > 1000) return null; const z = this.zone(floorOf(this.C.me.x, this.C.me.y)); return [Math.max(z.x0 + R, Math.min(z.x1 - R, x)), Math.max(z.y0 + R, Math.min(z.y1 - R, y))]; }
  pose(a, dt) { return a.dest === 'work' ? this.up.pose(a, dt) : a.dest === 'gym' ? this.down.pose(a, dt) : a.dest === 'coffee' ? this.up.coffee.pose(a, dt) : false; }
  came(f) { if (f === 2) return; const { C } = this, z = this['been' + f]; this['been' + f] = 1; if (z) return; C.after(1.1, () => C.toast(f > 0 ? 'Бібліотека і коворкінг 📚 Клич команду: G → «Працювати»' : f < 0 ? 'Спортзал 💪 Клич команду: G → «У спортзал»' : 'Знову вдома 🏠')); }
  tick(dt) { this.C.hand.tick(); this.up.tick(dt); this.down.tick(dt); this.roof.tick(dt); this.yard.tick(dt); }
  /* light of one floor: colour and strength of its six baked groups */
  light(z, k) { const T = this.C.T(), t = this.tmp || (this.tmp = new THREE.Color()), pw = this.C.st.power, M = z.moods[z.mood]; GROUPS.forEach((n, i) => { const [c, a] = M[i + 1], on = z.off[n] ? 0 : a * pw; if (c === 'rgb') t.setHSL((T * .09 + i * .13) % 1, .95, .55); else t.set(c); z.level[n].lerp(t.multiplyScalar(on), k); }); if (pw < 1) z.level.base.r += .02 * (1 - pw); }
  use(f) { if (f === this.now) return; const g = GLOWS; if (this.now === 0) this.saved = { p: probesNow(), a: g.uNA.value.map(v => v.clone()), b: g.uNB.value.map(v => v.clone()) }; const z = this.zone(f); if (f > 1) useProbes(this.scene(f).probes); else if (z) { useProbes(z.probes); for (let i = 0; i < NL; i++) { const l = z.lines[i]; g.uNA.value[i].set(...(l ? l.a : [0, 0, -999]), l ? l.r : 1); g.uNB.value[i].set(...(l ? l.b : [0, 0, -999]), l ? l.side : 9); } } else { useProbes(this.saved.p); this.saved.a.forEach((v, i) => g.uNA.value[i].copy(v)); this.saved.b.forEach((v, i) => g.uNB.value[i].copy(v)); } this.now = f; }
  set(z, k) { this.light(z, k); for (const n of GROUPS) { LIGHT[n].value.copy(z.level[n]); KLIGHT[n].value.copy(z.level[n]); } GLOWS.uBase2.value.copy(z.level.base); GLOWS.uSky.value.x = 0; GLOWS.uNC.value.forEach((c, i) => { const l = z.lines[i]; if (l) c.copy(l.c()); else c.setRGB(0, 0, 0); }); }
  /* the last word of the frame: whose light it is */
  apply() { const { C } = this, f = !C.playing() ? 0 : C.arcade?.out ? 4 /* the race of the cabinet: the camera is there, the player is not */ : floorOf(C.me.x, C.me.y), z = this.zone(f), first = f !== this.now; if (f === 1 && this.up.laptops.watched) this.up.laptops.live.keep(); this.use(f); C.st.floor = f; for (const q of this.list) q.g.visible = q === z; if (this.pic) this.pic.dull = f < 0 || f > 1; if (f > 1) { const s = this.scene(f); for (const n of GROUPS) { LIGHT[n].value.setScalar(n === 'base' ? 1 : 0); KLIGHT[n].value.copy(LIGHT[n].value); } GLOWS.uBase2.value.setScalar(1); GLOWS.uSky.value.x = 0; EMIT.value = 1; s.shineOn(); C.scene.environment = s.env; C.scene.environmentIntensity = 1; return; } if (!z) return; this.set(z, first ? 1 : .12); C.scene.environment = z.env; C.scene.environmentIntensity = .55 * (.1 + .9 * C.st.power); }
  /* reflections in metal and glass: a picture of each floor from its middle */
  env(pm) { const { C } = this, { scene } = C; for (const z of this.list) { const m = z.shell.material; z.shell.material = m.userData.plain; this.use(z.f); this.set(z, 1); this.up.shine(); this.down.shine(); this.only(z); z.env = pm.fromScene(scene, .01, 1, 2600, { position: new THREE.Vector3((z.x0 + z.x1) / 2, (z.y0 + z.y1) / 2, 38) }).texture; this.show(); z.shell.material = m; } this.use(0); }
  only(z) { const keep = o => o === z.g || o.isLight || o.isCamera || (o.position.y > 400 && floorOf(o.position.x, o.position.y) === z.f); for (const o of this.C.scene.children) if (o.visible && !keep(o)) { this.VIS.push(o); o.visible = false; } }
  /* before a picture is drawn: hide what is on the other floors; afterwards show() puts it back */
  hide() { const { C } = this, z = this.now > 1 ? { f: this.now, g: this.scene(this.now).root } : this.zone(this.now); if (z) { if (z.f === 3) this.yard.mapped(); this.only(z); if (z.f < 0) this.down.reflect(C.R, C.cam); return true; } for (const k in C.P) { const o = C.P[k].root; if (o.visible && o.position.y > 400) { this.VIS.push(o); o.visible = false; } } return false; }
  show() { for (const o of this.VIS) o.visible = true; this.VIS.length = 0; this.yard.unmap(); }
}
export { moving };
