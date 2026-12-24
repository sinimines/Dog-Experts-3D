/* Measures who goes through what. Every body part is made thinner by E units and checked against every triangle of the room, of the other parts and of other characters.
   If a part that is thinner by .4 still crosses something, it really goes through it; the largest E that still crosses is the depth. A person is about 32 units tall. */
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
const EPS = [.4, .8, 1.3, 2.2, 3.2], M4 = THREE.Matrix4, cache = new WeakMap(), V = new THREE.Vector3(), W = new THREE.Vector3();
/* a copy of a geometry in plain arrays, thinner by e (in local units), with a search tree */
function thin(g, e, range) { const key = range ? null : e.toFixed(3); let c = cache.get(g); if (!c) cache.set(g, c = {}); if (key && c[key]) return c[key];
  const P = g.attributes.position, N = g.attributes.normal, I = g.index, out = new THREE.BufferGeometry(), a = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) { a[i * 3] = P.getX(i) - N.getX(i) * e; a[i * 3 + 1] = P.getY(i) - N.getY(i) * e; a[i * 3 + 2] = P.getZ(i) - N.getZ(i) * e; }
  out.setAttribute('position', new THREE.BufferAttribute(a, 3)); let ix = I ? Array.from(I.array) : Array.from({ length: P.count }, (_, i) => i); if (range) ix = ix.slice(...range);
  /* drop the pieces that turned inside out because they are thinner than 2e */
  if (e > 0) { const k = [], A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), n = new THREE.Vector3(), m = new THREE.Vector3(); for (let i = 0; i < ix.length; i += 3) { const [p, q, r] = [ix[i], ix[i + 1], ix[i + 2]]; const f = (s, v) => v.set(s[0], s[1], s[2]); const at = (j, src) => src ? [P.getX(j), P.getY(j), P.getZ(j)] : [a[j * 3], a[j * 3 + 1], a[j * 3 + 2]]; f(at(p, 1), A); f(at(q, 1), B); f(at(r, 1), C); n.copy(B).sub(A).cross(C.sub(A)); f(at(p), A); f(at(q), B); f(at(r), C); m.copy(B).sub(A).cross(C.sub(A)); if (n.dot(m) > 0) k.push(p, q, r); } ix = k; }
  if (!ix.length) return key ? (c[key] = null) : null; out.setIndex(ix); out.boundsTree = new MeshBVH(out); out.computeBoundingBox(); out.g = g; if (key) c[key] = out; return out; }
const inv = new M4(), rel = new M4(), bx = new THREE.Box3(), by = new THREE.Box3();
/* where two meshes cross, or null; also catches one lying fully inside the other */
function cross(A, ma, B, mb) { bx.copy(A.boundingBox).applyMatrix4(ma); by.copy(B.boundingBox).applyMatrix4(mb); if (!bx.intersectsBox(by)) return null; rel.copy(inv.copy(ma).invert()).multiply(mb); let hit = null;
  A.boundsTree.bvhcast(B.boundsTree, rel, { intersectsTriangles(t1, t2) { if (t1.intersectsTriangle(t2)) { hit = t1.getMidpoint(V).clone().applyMatrix4(ma); return true; } return false; } }); return hit; }
const okMesh = q => q.isMesh && !q.isInstancedMesh && !q.noShadow && q.geometry.attributes.mi && q.geometry.attributes.normal;
/* the parts of a person or an animal: [name, geometry, matrix, range] */
function parts(p) { const L = []; p.root.updateMatrixWorld(true); const walk = (n, q) => { if (!q.visible) return; if (okMesh(q)) L.push([n, q.geometry, q.matrixWorld]); q.children.forEach(c => walk(n, c)); };
  if (p.S) { const s = p.S[p.state]; for (const c of s.g.children) if (c.visible) { const n = c === s.h ? 'голова' : c === s.L.mesh ? 'лапи/хвіст' : s.feet.includes(c) ? 'лапка' : 'тулуб'; walk(n, c); } return L; }
  const items = Object.values(p.items); for (const c of p.b.children) { const i = p.hands.indexOf(c); walk(c === p.h ? 'голова' : i >= 0 ? 'долоня' + i : items.includes(c) ? 'предмет' : 'тулуб', c); } p.feet.forEach((f, i) => walk('стопа' + i, f));
  const g = p.limbs.mesh.geometry, n = g.index.count / p.limbs.n; ['рука0', 'рука1', 'нога0', 'нога1', ...p.locks.map(() => 'волосся')].forEach((k, i) => L.push([k, g, p.limbs.mesh.matrixWorld, [i * n, (i + 1) * n]])); return L; }
/* prepared parts: the same thing at every thinness */
function prep(p) { const sc = p.root.scale.x || 1; return parts(p).map(([n, g, m, r]) => ({ n, m: m.clone(), at: r ? (() => { const c = {}; return e => e > 1.3 ? null : c[e] ??= thin(g, e / sc, r) || 0; })() : e => { const s = V.setFromMatrixColumn(m, 0).length(); return thin(g, e / s); } })); }
const JOIN = new Set(['голова|тулуб', 'голова|волосся', 'рука0|тулуб', 'рука1|тулуб', 'нога0|тулуб', 'нога1|тулуб', 'нога0|нога1', 'долоня0|рука0', 'долоня1|рука1', 'нога0|стопа0', 'нога1|стопа1', 'долоня0|предмет', 'долоня1|предмет'].flatMap(s => { const [a, b] = s.split('|'); return [s, b + '|' + a]; }));
function depth(a, b, both) { let d = 0, at = null; for (const e of EPS) { const A = a.at(e), B = b.at(both ? e / 2 : 0); if (!A || !B) break; const h = cross(A, a.m, B, b.m); if (!h) break; d = e; at = [h.x, h.y, h.z].map(v => Math.round(v * 10) / 10); } return d ? [d, at] : null; }
const Q = window.PROBE = {
  self(p) { const L = prep(p), o = []; if (p.S) return o; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { if (L[i].n === L[j].n || JOIN.has(L[i].n + '|' + L[j].n)) continue; const r = depth(L[i], L[j], true); if (r) o.push([L[i].n, 'сам:' + L[j].n, ...r]); } return o; },
  roomList() { const C = new Set(Object.values(DX.P).map(p => p.root)), L = [], hose = new Set(Object.values(DX.hookah.hose).map(h => h.mesh)); DX.scene.updateMatrixWorld(true); const walk = (q, nm) => { if (!q.visible || C.has(q)) return; nm = q.name || nm; if (okMesh(q) && !hose.has(q)) L.push({ n: nm || '?' + Math.round(q.matrixWorld.elements[12]) + ',' + Math.round(q.matrixWorld.elements[13]), m: q.matrixWorld.clone(), at: () => thin(q.geometry, 0) }); q.children.forEach(c => walk(c, nm)); }; walk(DX.scene, ''); return L; },
  room(p, R, skip = []) { const L = prep(p), o = []; for (const a of L) for (const b of R) { if (skip.includes(b.n)) continue; const B = b.at(); if (!B) continue; const r = depth(a, b, false); if (r) o.push([a.n, b.n, ...r]); } return o; },
  /* a sheet that changes its shape, such as the curtain: g = a fresh copy of it */
  sheet(p, g, m) { const B = { at: () => thin(g, 0), m }, o = []; for (const a of prep(p)) { const r = depth(a, B, false); if (r) o.push([a.n, 'полотно', ...r]); } return o; },
  pair(p, q) { const A = prep(p), B = prep(q), o = []; for (const a of A) for (const b of B) { const r = depth(a, b, true); if (r) o.push([a.n, b.n, ...r]); } return o; },
};
