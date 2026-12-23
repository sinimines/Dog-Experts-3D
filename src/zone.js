/* Rooms that were added later (blender/bath_fps.py → bath-data.js). Each one has its own file of baked light, its own lamps, its own air
   and its own reflections, so nothing in the old rooms has to be baked again. Also: how to cut a doorway into a wall that was baked without it. */
import * as THREE from 'three';
import { mat, patch, inflate, loadProbes, make, NL, NS } from './mesh.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), col = () => ({ value: new THREE.Color(0, 0, 0) }), v4 = () => ({ value: Array.from({ length: NL }, () => new THREE.Vector4(0, 0, -999, 1)) });
export const INSIDE = 5;                                              // the layer of everything that belongs to such a room: with the door shut only this layer is drawn, and mirrors see only it
export const LAMPS = ['base', 'lamp', 'neon', 'tree', 'fire', 'pend'];
export class Zone {
  /* box = [x0, x1, y0, y1, z0, z1], eye = the spot where the picture for the reflections is taken */
  constructor(id, box, eye) {
    this.id = id; this.box = box; this.eye = V(...eye); this.g = new THREE.Group(); this.N = {}; this.L = Object.fromEntries(LAMPS.map(k => [k, col()])); const L = this.L;
    this.u = { uBase: L.base, uBase2: L.base, uLamp: L.lamp, uNeon: L.neon, uTree: L.tree, uFire: L.fire, uPend: L.pend, uSky: { value: new THREE.Vector4() }, uShOn: { value: 0 }, uNA: v4(), uNB: v4(), uNC: { value: Array.from({ length: NL }, () => new THREE.Color(0, 0, 0)) }, uPA: { value: null }, uPB: { value: null }, uPlo: { value: V(0, 0, 0) }, uPst: { value: V(1, 1, 1) }, uPn: { value: V(1, 1, 1) }, uBX0: { value: V(box[0], box[2], box[4]) }, uBX1: { value: V(box[1], box[3], box[5]) }, uBXC: { value: this.eye }, uSP: { value: Array.from({ length: NS }, () => new THREE.Vector4(0, 0, -999, 1)) }, uSC: { value: Array.from({ length: NS }, () => new THREE.Color(0, 0, 0)) } };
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
  for (const z of zones) await loadProbes(D.probes[z.id], z.u);
  const tex = async u => { const i = new Image(); i.src = u; await i.decode(); const t = new THREE.Texture(i); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return { value: t }; };
  const maps = { lm0: await tex(D.lm0), lm1: await tex(D.lm1), lm2: await tex(D.lm2) }; let p = 0;
  for (const { n, v, i, lo, sc } of D.nodes) { const z = by[n[0]], shell = n.endsWith('shell'), at = k => buf.subarray(p + k * v, p + (k + 1) * v), pos = new Float32Array(v * 3), nor = new Int8Array(v * 4), mi = new Uint16Array(v), g = new THREE.BufferGeometry();
    for (let a = 0; a < 3; a++) { const l = at(a * 2), h = at(a * 2 + 1), N = at(6 + a); for (let q = 0; q < v; q++) { pos[q * 3 + a] = lo[a] + (l[q] | h[q] << 8) / 65535 * sc[a]; nor[q * 4 + a] = N[q] << 24 >> 24; } } { const l = at(9), h = at(10); for (let q = 0; q < v; q++) mi[q] = map[l[q] | h[q] << 8]; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('mi', new THREE.BufferAttribute(mi, 1));
    if (shell) { const u = new Uint16Array(v * 2); for (let a = 0; a < 2; a++) { const l = at(11 + a * 2), h = at(12 + a * 2); for (let q = 0; q < v; q++) u[q * 2 + a] = l[q] | h[q] << 8; } g.setAttribute('lmuv', new THREE.BufferAttribute(u, 2, true)); }
    else for (const [nm, o] of [['l0', 11], ['l1', 15]]) { const u = new Uint8Array(v * 4); for (let a = 0; a < 4; a++) { const c = at(o + a); for (let q = 0; q < v; q++) u[q * 4 + a] = c[q]; } g.setAttribute(nm, new THREE.BufferAttribute(u, 4, true)); }
    p += 19 * v; const ix = new Uint32Array(i); let run = 0; for (let q = 0; q < i; q++) { run += buf[p + q] | buf[p + i + q] << 8 | buf[p + 2 * i + q] << 16 | buf[p + 3 * i + q] << 24; ix[q] = run; } p += 4 * i; g.setIndex(new THREE.BufferAttribute(ix, 1));
    if (shell) { z.plain = z.material('map', maps); z.floor = z.material('mapref', maps); } const o = new THREE.Mesh(g, shell ? z.floor : z.vert); o.name = n; if (shell) z.shell = o; z.N[n] = z.add(o); }
}
/* a hole in something that was baked in one piece: every triangle inside the box [x0, x1, y0, y1, z0, z1] is cut away, its edges stay clean */
export function cut(mesh, b) {
  const g = mesh.geometry, I = g.index.array, names = Object.keys(g.attributes), A = names.map(n => g.attributes[n]), P = g.attributes.position, n0 = P.count, add = A.map(() => []), out = []; let n = n0, hits = 0;
  const get = (k, i, c) => i < n0 ? A[k].array[i * A[k].itemSize + c] : add[k][(i - n0) * A[k].itemSize + c], ip = names.indexOf('position'), mid = (i, j, u) => { names.forEach((nm, k) => { for (let c = 0; c < A[k].itemSize; c++) { const a = get(k, i, c), q = get(k, j, c); add[k].push(nm === 'mi' ? a : A[k].array instanceof Float32Array ? a + (q - a) * u : Math.round(a + (q - a) * u)); } }); return n++; };
  for (let t = 0; t < I.length; t += 3) { const T = [I[t], I[t + 1], I[t + 2]]; let miss = false; for (let a = 0; a < 3; a++) { const q = T.map(i => get(ip, i, a)); if (Math.max(...q) <= b[a * 2] + 1e-4 || Math.min(...q) >= b[a * 2 + 1] - 1e-4) miss = true; } if (miss) { out.push(...T); continue; }
    hits++; let poly = T; for (let a = 0; a < 3 && poly.length > 2; a++) for (const s of [0, 1]) { const w = b[a * 2 + s], side = i => (get(ip, i, a) - w) * (s ? 1 : -1), D = poly.map(side), over = [], inn = []; poly.forEach((i, k) => { const j = (k + 1) % poly.length, d = D[k], e = D[j]; if (d >= 0) over.push(i); if (d <= 0) inn.push(i); if (d * e < 0) { const m = mid(i, poly[j], d / (d - e)); over.push(m); inn.push(m); } }); for (let k = 2; k < over.length; k++) out.push(over[0], over[k - 1], over[k]); poly = inn; if (poly.length < 3) break; } }
  if (!hits) return 0; names.forEach((nm, k) => { const a = A[k], arr = new a.array.constructor(n * a.itemSize); arr.set(a.array); arr.set(add[k], a.array.length); g.setAttribute(nm, new THREE.BufferAttribute(arr, a.itemSize, a.normalized)); }); g.setIndex(new THREE.BufferAttribute(new Uint32Array(out), 1)); return hits;
}
