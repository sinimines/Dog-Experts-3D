/* Rooms that were added later (blender/bath_fps.py → bath-data.js). Each one has its own file of baked light, its own lamps, its own air
   and its own reflections, so nothing in the old rooms has to be baked again. Doorways into the old walls: cutHole() in mesh.js. */
import * as THREE from 'three';
import { mat, patch, inflate, probeGrid, make, GFX, NL, NS, LITMAT, LIMBMAT, FURMAT, SHELLMAT } from './mesh.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), col = () => ({ value: new THREE.Color(0, 0, 0) }), v4 = () => ({ value: Array.from({ length: NL }, () => new THREE.Vector4(0, 0, -999, 1)) });
export const INSIDE = 5;                                              // the layer of everything that belongs to such a room: with the door shut only this layer is drawn, and mirrors see only it
/* whoever walks into such a room is lit by its lamps: the four materials of people and animals are swapped for those of the room (z = null: back to the big room) */
const KIND = new Map([[LITMAT, 'lit'], [LIMBMAT, 'limb'], [FURMAT, 'fur'], [SHELLMAT, 'shell']]), HOUSE = { lit: LITMAT, limb: LIMBMAT, fur: FURMAT, shell: SHELLMAT };
export function skins(z) { if (!z) return HOUSE; if (!z.skins) { z.skins = { lit: z.lit }; KIND.set(z.lit, 'lit'); for (const k of ['limb', 'fur', 'shell']) { const m = z.skins[k] = z.material(k); if (k === 'shell') m.alphaToCoverage = true; m.envMap = z.lit.envMap; m.envMapIntensity = z.lit.envMapIntensity; KIND.set(m, k); } } return z.skins; }
export function relight(o, z) { const S = skins(z); o.traverse(q => { if (z) q.layers.enable(INSIDE); else q.layers.disable(INSIDE); const k = KIND.get(q.material); if (k) q.material = S[k]; }); return o; }
export const LAMPS = ['base', 'lamp', 'neon', 'tree', 'fire', 'pend'];
export class Zone {
  /* box = [x0, x1, y0, y1, z0, z1], eye = the spot where the picture for the reflections is taken */
  constructor(id, box, eye) {
    this.id = id; this.box = box; this.eye = V(...eye); this.g = new THREE.Group(); this.N = {}; this.L = Object.fromEntries(LAMPS.map(k => [k, col()])); const L = this.L;
    this.u = { uBase: L.base, uBase2: L.base, uLamp: L.lamp, uNeon: L.neon, uTree: L.tree, uFire: L.fire, uPend: L.pend, uKB: L.base, uKL: L.lamp, uKN: L.neon, uKT: L.tree, uKF: L.fire, uKP: L.pend, uSky: { value: new THREE.Vector4() }, uShOn: GFX.uShOn, uNn: { value: 0 }, uNA: v4(), uNB: v4(), uNC: { value: Array.from({ length: NL }, () => new THREE.Color(0, 0, 0)) }, uPA: { value: null }, uPB: { value: null }, uPlo: { value: V(0, 0, 0) }, uPst: { value: V(1, 1, 1) }, uPn: { value: V(1, 1, 1) }, uBX0: { value: V(box[0], box[2], box[4]) }, uBX1: { value: V(box[1], box[3], box[5]) }, uBXC: { value: this.eye }, uSP: { value: Array.from({ length: NS }, () => new THREE.Vector4(0, 0, -999, 1)) }, uSC: { value: Array.from({ length: NS }, () => new THREE.Color(0, 0, 0)) } };
    this.mats = []; this.lit = this.material('lit'); this.vert = this.material('vert');
  }
  material(kind, maps = {}) { const m = new THREE.MeshStandardMaterial({ roughness: 1 }); m.userData = { u: this.u, box: true, ...maps }; this.mats.push(m); return patch(m, kind); }
  /* a thing that lives in this room and moves */
  make(fn) { const o = make(fn); o.material = this.lit; return this.own(o); }
  own(o) { o.traverse(q => { q.layers.enable(INSIDE); q.noShadow = true; }); return o; }
  add(...o) { for (const q of o) this.g.add(this.own(q)); return o[0]; }
  /* the picture that shiny things reflect */
  reflect(R, scene, pm) { for (const m of this.mats) m.envMap = null; if (this.shell) this.shell.material = this.plain; const v = this.g.visible; this.g.visible = true; scene.updateMatrixWorld(true); const t = pm.fromScene(scene, .008, 1, 2600, { position: this.eye }).texture; this.g.visible = v; if (this.shell) this.shell.material = this.floor; for (const m of this.mats) { m.envMap = t; m.envMapIntensity = .9; m.needsUpdate = true; } }
  /* lamp number i: where it is and how big; its colour changes every frame */
  spark(i, x, y, z, r) { this.u.uSP.value[i].set(x, y, z, r); return this.u.uSC.value[i]; }
  shine(k) { for (const m of this.mats) m.envMapIntensity = k; }
  has(x, y, m = 0) { const b = this.box; return x > b[0] - m && x < b[1] + m && y > b[2] - m && y < b[3] + m; }
}
/* the file: nodes whose names begin with the zone's letter go to that zone */
export async function loadZones(D, zones) {
  const map = D.pal.map(([c, c2, rough, metal, emit, kind, scale, bump]) => mat(c, rough, { metal, emit, kind, scale, bump, c2 })), buf = await inflate(D.bin), by = Object.fromEntries(zones.map(z => [z.id, z]));
  for (const z of zones) { const p = await probeGrid(D.probes[z.id]); z.u.uPA.value = p.t[0]; z.u.uPB.value = p.t[1]; z.u.uPlo.value.fromArray(p.lo); z.u.uPst.value.fromArray(p.st); z.u.uPn.value.fromArray(p.n); }
  const tex = async u => { const i = new Image(); i.src = u; await i.decode(); const t = new THREE.Texture(i); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return { value: t }; };
  const maps = { lm0: await tex(D.lm0), lm1: await tex(D.lm1), lm2: await tex(D.lm2) }; let p = 0;
  for (const { n, v, i, lo, sc } of D.nodes) { const z = by[n[0]], shell = n.endsWith('shell'), at = k => buf.subarray(p + k * v, p + (k + 1) * v), pos = new Float32Array(v * 3), nor = new Int8Array(v * 4), mi = new Uint16Array(v), g = new THREE.BufferGeometry();
    for (let a = 0; a < 3; a++) { const l = at(a * 2), h = at(a * 2 + 1), N = at(6 + a); for (let q = 0; q < v; q++) { pos[q * 3 + a] = lo[a] + (l[q] | h[q] << 8) / 65535 * sc[a]; nor[q * 4 + a] = N[q] << 24 >> 24; } } { const l = at(9), h = at(10); for (let q = 0; q < v; q++) mi[q] = map[l[q] | h[q] << 8]; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('mi', new THREE.BufferAttribute(mi, 1));
    if (shell) { const u = new Uint16Array(v * 2); for (let a = 0; a < 2; a++) { const l = at(11 + a * 2), h = at(12 + a * 2); for (let q = 0; q < v; q++) u[q * 2 + a] = l[q] | h[q] << 8; } g.setAttribute('lmuv', new THREE.BufferAttribute(u, 2, true)); }
    else for (const [nm, o] of [['l0', 11], ['l1', 15]]) { const u = new Uint8Array(v * 4); for (let a = 0; a < 4; a++) { const c = at(o + a); for (let q = 0; q < v; q++) u[q * 4 + a] = c[q]; } g.setAttribute(nm, new THREE.BufferAttribute(u, 4, true)); }
    p += 19 * v; const ix = new Uint32Array(i); let run = 0; for (let q = 0; q < i; q++) { run += buf[p + q] | buf[p + i + q] << 8 | buf[p + 2 * i + q] << 16 | buf[p + 3 * i + q] << 24; ix[q] = run; } p += 4 * i; g.setIndex(new THREE.BufferAttribute(ix, 1));
    if (shell) { z.plain = z.material('map', maps); z.floor = z.material('mapref', maps); z.floor.userData.plain = z.plain; z.plain.userData.plain = z.plain; } const o = new THREE.Mesh(g, shell ? z.floor : z.vert); o.name = n; if (shell) z.shell = o; z.N[n] = z.add(o); }
}
