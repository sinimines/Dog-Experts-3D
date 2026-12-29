/* The live picture on the laptop «Камери»: one small photograph of a room that the player is not in, taken now and then while somebody looks at that screen.
   The whole house shares one set of light uniforms, and they belong to the floor where the player is (floors.js). So before the picture the light, the probes, the reflections and what is visible
   are changed for that room, and after it everything is put back exactly as it was. It is taken before the frame itself is drawn (draw() in game.js). No post-processing: the frame gives it its tone.
   Nothing is drawn while nobody looks. */
import * as THREE from 'three';
import { LIGHT, KLIGHT, GLOWS, GFX } from './mesh.js';

/* f = the floor (nav.js), at = the camera under the ceiling, to = where it looks, room = which picture of reflections (envs in game.js) */
export const VIEWS = [
  { f: 0, at: [118, -276, 82], to: [-22, -96, 6], room: 0 },
  { f: 0, at: [142, -277, 80], to: [262, -180, 10], room: 1 },
  { f: 0, at: [-146, -54, 74], to: [-262, -160, 6], room: 2, kitchen: 1 },
  { f: 1, at: [330, 878, 82], to: [186, 776, 8] },
  { f: -1, at: [-94, 850, 74], to: [-240, 762, 8] }];
export class Cctv {
  constructor(C, w, h) {
    this.C = C; this.views = VIEWS; this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 2 }); this.cam = new THREE.PerspectiveCamera(58, w / h, 1, 2600); this.cam.up.set(0, 0, 1); this.cam.layers.mask = 5; this.home = null; this.ms = 0;
    this.vals = [...Object.values(LIGHT), ...Object.values(KLIGHT), GLOWS.uBase2, GLOWS.uSky, ...GLOWS.uNC.value.map(c => ({ value: c }))];
  }
  /* a smaller picture without smoothing on a weak computer */
  size(q) { if (q === this.q) return; this.q = q; const t = this.rt; t.samples = q ? 2 : 0; t.dispose(); t.setSize(...(q ? [768, 360] : [448, 210])); }
  read(o = {}) { const { scene } = this.C; o.v = this.vals.map((u, i) => o.v ? o.v[i].copy(u.value) : u.value.clone()); o.env = scene.environment; o.k = scene.environmentIntensity; return o; }
  write(o) { const { scene } = this.C; this.vals.forEach((u, i) => u.value.copy(o.v[i])); scene.environment = o.env; scene.environmentIntensity = o.k; }
  /* the light of the house as it would be now: floors.js calls this just before it gives the lamps to another floor */
  keep() { this.home = this.read(this.home || {}); }
  /* i = which room; hide = what must not be in the picture (the screen that shows it) */
  take(i, hide) {
    const { C } = this, { scene, R, floors } = C, v = VIEWS[i], z = floors.zone(v.f), now = floors.now; if (now !== 1 || (v.f === 0 && !this.home)) return false; const t0 = performance.now();
    const old = this.old = this.read(this.old || {}), g = { sh: GFX.uShOn.value, ref: GFX.uRefOn.value, n: GFX.uNn.value }, seen = [], show = (o, on) => { if (o && o.visible !== on) { seen.push(o); o.visible = on; } }, { home, annex, kitchen, envs, ward } = C.house;
    show(hide, false); floors.use(v.f); if (!z) { this.write(this.home); scene.environment = envs[v.room]; } else if (v.f !== now) { floors.set(z, 1); scene.environment = z.env; scene.environmentIntensity = .55 * (.1 + .9 * C.st.power); floors.down.shine(); }
    { let k = 0; GLOWS.uNC.value.forEach((c, j) => { if (c.r + c.g + c.b > .002) k = j + 1; }); GFX.uNn.value = k; } GFX.uRefOn.value = 0; if (v.f !== now) GFX.uShOn.value = 0;   /* the pictures of shadows and of the polished floor are those of the player's own room */
    if (z) { show(z.g, true); for (const q of floors.list) if (q !== z) show(q.g, false); floors.only(z); } else { for (const q of floors.list) show(q.g, false); show(home, !v.kitchen); show(annex, !!v.kitchen); show(kitchen, !!v.kitchen); show(ward, false); for (const k in C.P) if (C.P[k].root.position.y > 400) show(C.P[k].root, false); }
    const c = this.cam; c.position.set(...v.at); c.lookAt(...v.to); c.updateMatrixWorld(); const target = R.getRenderTarget(); R.setRenderTarget(this.rt); R.clear(); R.render(scene, c); R.setRenderTarget(target);
    if (z) floors.show(); for (const o of seen) o.visible = !o.visible; floors.use(now); this.write(old); GFX.uShOn.value = g.sh; GFX.uRefOn.value = g.ref; GFX.uNn.value = g.n; this.ms = performance.now() - t0; return true;
  }
}
