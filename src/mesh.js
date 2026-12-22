/* Shapes and surfaces. The same building blocks as blender/lib.py (box, ball, pillow, tube, limb…), so new things look like the old ones.
   Every surface colour lives in one shared palette; `baked` is lit by the light from Blender, `lit` (people, pets, new items) by live lights. */
import * as THREE from 'three';

/* ---------- colours ---------- */
export const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };            // three keeps colours linear inside
export const shade = (h, k) => { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1); };
const KIND = { null: 0, fabric: 1, noise: 2, wood: 3, woodx: 4, woodz: 5, knit: 6, leather: 7 };
const PALN = 1024, palData = new Float32Array(PALN * 3 * 4), palTex = new THREE.DataTexture(palData, 3, PALN, THREE.RGBAFormat, THREE.FloatType); let palCount = 0; const palKeys = {};
export function mat(c, rough = .6, o = {}) {
  const key = c + rough + JSON.stringify(o); if (key in palKeys) return palKeys[key];
  const i = palCount++, a = lin(c), b = lin(o.c2 || shade(c, -.32)); palData.set([...a, KIND[o.kind || null], ...b, o.scale || 1, rough, o.metal || 0, o.emit || 0, o.kind ? (o.bump ?? .3) : 0], i * 12); palTex.needsUpdate = true; return palKeys[key] = i;
}
export const fabric = (c, scale = 1.1) => mat(c, .92, { kind: 'fabric', scale, c2: shade(c, -.18), bump: .5 });

/* ---------- one shader for everything ---------- */
function noiseTexture() {                                            // tileable soft noise, 16 cells across
  const N = 256, out = new Uint8Array(N * N * 4), rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77), f = new Float32Array(N * N); let amp = .5, tot = 0;
  for (let cells = 16; cells <= 128; cells *= 2) { const g = Float32Array.from({ length: cells * cells }, rnd), st = N / cells;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / st, v = y / st, i = u | 0, j = v | 0; let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const i1 = (i + 1) % cells, j1 = (j + 1) % cells;
      f[y * N + x] += amp * ((g[j * cells + i] * (1 - a) + g[j * cells + i1] * a) * (1 - b) + (g[j1 * cells + i] * (1 - a) + g[j1 * cells + i1] * a) * b); } tot += amp; amp *= .5; }
  for (let k = 0; k < N * N; k++) { const v = Math.max(0, Math.min(255, ((f[k] / tot - .5) * 1.5 + .5) * 255)); out.set([v, v, v, 255], k * 4); }
  const t = new THREE.DataTexture(out, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
export const LIGHT = { base: { value: new THREE.Color(1, 1, 1) }, lamp: { value: new THREE.Color() }, neon: { value: new THREE.Color() }, tree: { value: new THREE.Color() } };
const shared = { uPal: { value: palTex }, uNoise: { value: noiseTexture() } };
function patch(m, baked, mapped) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, { uBase: LIGHT.base, uLamp: LIGHT.lamp, uNeon: LIGHT.neon, uTree: LIGHT.tree, uLM0: m.userData.lm0, uLM1: m.userData.lm1 });
    const V = `uniform sampler2D uPal;attribute float mi;flat varying vec4 vA;flat varying vec4 vB;flat varying vec4 vC;varying vec3 vO;varying vec3 vON;` + (baked ? (mapped ? 'attribute vec2 lmuv;varying vec2 vLM;' : 'attribute vec3 l0;attribute vec3 l1;varying vec3 vL0;varying vec3 vL1;') : '');
    s.vertexShader = V + '\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      int pi=int(mi+.5);vA=texelFetch(uPal,ivec2(0,pi),0);vB=texelFetch(uPal,ivec2(1,pi),0);vC=texelFetch(uPal,ivec2(2,pi),0);vO=position;vON=normal;` + (baked ? (mapped ? 'vLM=lmuv;' : 'vL0=l0*l0*4.;vL1=l1*l1*4.;') : ''));
    const F = `uniform sampler2D uNoise;flat varying vec4 vA;flat varying vec4 vB;flat varying vec4 vC;varying vec3 vO;varying vec3 vON;uniform vec3 uBase,uLamp,uNeon,uTree;
      ${baked ? (mapped ? 'uniform sampler2D uLM0,uLM1;varying vec2 vLM;' : 'varying vec3 vL0;varying vec3 vL1;') : ''}
      float tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=(w.x+w.y+w.z);p/=16.;return texture2D(uNoise,p.yz+.13).r*w.x+texture2D(uNoise,p.xz+.37).r*w.y+texture2D(uNoise,p.xy).r*w.z;}
      float surf(){float k=vA.w,sc=vB.w;vec3 p=vO*sc,n=normalize(vON+1e-5);if(k<.5)return .5;if(k<2.5||k>6.5)return .47+(tri(p*1.7,n)-.47)*.55;
        if(k<5.5){vec3 q=k<3.5?vec3(p.x,p.y*.09,p.z):k<4.5?vec3(p.x*.08,p.y,p.z):vec3(p.x,p.y,p.z*.08);return .43+(tri(q*.34+.5*tri(q*.12,n),n)-.43)*.62;}
        float a=(vO.x*.9+vO.z*.35)*sc*5.+tri(p,n)*4.;return mix(.5,.5+.26*sin(a),clamp(1.6-fwidth(a),0.,1.));}`;
    let f = F + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', `float hS=surf();float isK=step(.5,vA.w);vec3 baseC=mix(vA.rgb,vB.rgb,isK*clamp((hS-.35)/.35,0.,1.));diffuseColor.rgb*=baseC;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vC.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vC.y;')
      .replace('#include <normal_fragment_maps>', `if(vC.w>.01){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);float hh=hS*vC.w*1.5;vec2 dh=vec2(dFdx(hh),dFdy(hh));float px=length(sx)+length(sy);dh*=clamp(1.2-px*1.5,0.,1.);
         vec3 gr=sign(det)*(dh.x*r1+dh.y*r2);normal=normalize(abs(det)*normal-gr);}`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance=vA.rgb*vC.z;');
    if (baked) f = f.replace('#include <lights_fragment_begin>', `
        vec3 geometryPosition=-vViewPosition;vec3 geometryNormal=normal;vec3 geometryViewDir=normalize(vViewPosition);
        ${mapped ? 'vec3 b0=texture2D(uLM0,vLM).rgb,b1=texture2D(uLM1,vLM).rgb;b0*=b0*4.;b1*=b1*4.;' : 'vec3 b0=vL0,b1=vL1;'}
        vec3 bL=b0*uBase+b1.r*uLamp+b1.g*uNeon+b1.b*uTree;
        vec3 gN=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));float relief=dot(normal,normalize(mat3(viewMatrix)*vec3(-.35,-.45,.82)))-dot(normalize(vNormal),normalize(mat3(viewMatrix)*vec3(-.35,-.45,.82)));bL*=clamp(1.+relief*.7,.45,1.5);
        reflectedLight.indirectDiffuse+=bL*baseC*(1.-vC.y);
        #ifdef USE_ENVMAP
        {vec3 F0=mix(vec3(.04),baseC,vC.y);float nv=clamp(dot(normal,geometryViewDir),0.,1.);vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 r=vC.x*c0+c1;float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a4+r.zw;
         reflectedLight.indirectSpecular+=getIBLRadiance(geometryViewDir,normal,vC.x)*(F0*AB.x+AB.y)*clamp(dot(bL,vec3(.5)),.0,1.4);}
        #endif`).replace('#include <lights_fragment_maps>', '').replace('#include <lights_fragment_end>', '').replace('#include <aomap_fragment>', '');
    s.fragmentShader = f;
  }; m.customProgramCacheKey = () => 'dx' + baked + mapped; return m;
}
export const LITMAT = patch(new THREE.MeshStandardMaterial({ roughness: 1 }), false, false);
export const BAKEDMAT = patch(new THREE.MeshStandardMaterial({ roughness: 1 }), true, false);
export function mapMat(lm0, lm1) { const m = new THREE.MeshStandardMaterial({ roughness: 1 }); m.userData.lm0 = { value: lm0 }; m.userData.lm1 = { value: lm1 }; return patch(m, true, true); }

/* ---------- the room file written by Blender ---------- */
export async function loadRoom(R) {
  const map = R.pal.map(([c, c2, rough, metal, emit, kind, scale, bump]) => mat(c, rough, { metal, emit, kind, scale, bump, c2 }));
  const bin = Uint8Array.from(atob(R.bin), c => c.charCodeAt(0)), buf = new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
  const tex = async u => { const i = new Image(); i.src = u; await i.decode(); const t = new THREE.Texture(i); t.flipY = true; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  const mm = mapMat(await tex(R.lm0), await tex(R.lm1)); let p = 0; const nodes = {};
  for (const { n, v, i, lo, sc } of R.nodes) {
    const col = k => buf.subarray(p + k * v, p + (k + 1) * v), pos = new Float32Array(v * 3), nor = new Int8Array(v * 4), mi = new Uint16Array(v), sh = n === 'shell';
    for (let a = 0; a < 3; a++) { const l = col(a * 2), h = col(a * 2 + 1), N = col(6 + a); for (let q = 0; q < v; q++) { pos[q * 3 + a] = lo[a] + (l[q] | h[q] << 8) / 65535 * sc[a]; nor[q * 4 + a] = N[q] << 24 >> 24; } }
    const M = col(9); for (let q = 0; q < v; q++) mi[q] = map[M[q]];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('mi', new THREE.BufferAttribute(mi, 1));
    if (sh) { const u = new Uint16Array(v * 2); for (let a = 0; a < 2; a++) { const l = col(10 + a * 2), h = col(11 + a * 2); for (let q = 0; q < v; q++) u[q * 2 + a] = l[q] | h[q] << 8; } g.setAttribute('lmuv', new THREE.BufferAttribute(u, 2, true)); }
    else for (const [nm, o] of [['l0', 10], ['l1', 13]]) { const u = new Uint8Array(v * 4); for (let a = 0; a < 3; a++) { const c = col(o + a); for (let q = 0; q < v; q++) u[q * 4 + a] = c[q]; } g.setAttribute(nm, new THREE.BufferAttribute(u, 4, true)); }
    p += 16 * v; const ix = new Uint32Array(i); let run = 0; for (let q = 0; q < i; q++) { run += (buf[p + q] | buf[p + i + q] << 8 | buf[p + 2 * i + q] << 16 | buf[p + 3 * i + q] << 24); ix[q] = run; } p += 4 * i;
    g.setIndex(new THREE.BufferAttribute(ix, 1)); const o = new THREE.Mesh(g, sh ? mm : BAKEDMAT); o.name = n; nodes[n] = o;
  } return nodes;
}

/* ---------- shapes: x right, y away, z up ---------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z), sg = Math.sign, ab = Math.abs;
export function tubeFill(P, N, o, pts, rad, seg, ring, round, closed) {              // writes one smooth tube into arrays, returns the vertex count
  const n = pts.length, cp = closed ? 0 : round ? 3 : 0, rings = seg + 1 + cp * 2, at = [], rr = [];
  for (let k = 0; k <= seg; k++) { let u = k / seg * (closed ? n : n - 1), i = Math.min(Math.floor(u), closed ? n - 1 : n - 2); u -= i; const g = j => pts[closed ? (j + n) % n : Math.max(0, Math.min(n - 1, j))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), q = [];
    for (let e = 0; e < 3; e++) { const m0 = (c[e] - a[e]) * .5, m1 = (d[e] - b[e]) * .5, u2 = u * u, u3 = u2 * u; q.push((2 * u3 - 3 * u2 + 1) * b[e] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[e] + (u3 - u2) * m1); }
    at.push(q); const r0 = rad[closed ? i % n : i], r1 = rad[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]; rr.push(r0 + (r1 - r0) * u); }
  let nx = 0, ny = 0, nz = 0, w = o;
  for (let j = 0; j < rings; j++) { const k = Math.max(0, Math.min(seg, j - cp)), a = at[closed && k === 0 ? seg - 1 : Math.max(0, k - 1)], b = at[closed && k === seg ? 1 : Math.min(seg, k + 1)], c = at[k]; let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2], l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
    if (j === 0) { if (ab(tz) < .9) { nx = -ty; ny = tx; nz = 0; } else { nx = 1; ny = 0; nz = 0; } }
    const d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz; l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
    let e = 0; if (j < cp) e = -(1 - j / cp); else if (j > cp + seg) e = (j - cp - seg) / cp; const ang = e * Math.PI / 2, R = rr[k] * Math.max(.02, Math.cos(ang)), S = rr[k] * Math.sin(ang), cn = Math.cos(ang), sn = Math.sin(ang);
    for (let i = 0; i < ring; i++) { const t = i / ring * 6.28318, C = Math.cos(t), Q = Math.sin(t), ex = nx * C + bx * Q, ey = ny * C + by * Q, ez = nz * C + bz * Q; P[w * 3] = c[0] + ex * R + tx * S; P[w * 3 + 1] = c[1] + ey * R + ty * S; P[w * 3 + 2] = c[2] + ez * R + tz * S; N[w * 3] = ex * cn + tx * sn; N[w * 3 + 1] = ey * cn + ty * sn; N[w * 3 + 2] = ez * cn + tz * sn; w++; } }
  return rings * ring;
}
export function tubeIndex(I, o, seg, ring, round, closed) { const rings = seg + 1 + (closed ? 0 : round ? 6 : 0); for (let j = 0; j < rings - 1; j++) for (let i = 0; i < ring; i++) { const a = o + j * ring + i, b = o + j * ring + (i + 1) % ring; I.push(a, b, b + ring, a, b + ring, a + ring); } }
export class G {
  constructor(M = new THREE.Matrix4(), acc = { P: [], N: [], M: [], I: [] }) { this.M = M; this.a = acc; }
  sub(x = 0, y = 0, z = 0, { rz = 0, rx = 0, ry = 0, sc = 1 } = {}) { const m = this.M.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z)), R = new THREE.Matrix4(); for (const [f, v] of [['makeRotationZ', rz], ['makeRotationX', rx], ['makeRotationY', ry]]) if (v) m.multiply(R[f](v)); if (sc !== 1) m.scale(V(sc, sc, sc)); return new G(m, this.a); }
  raw(P, N, I, m) { const A = this.a, o = A.P.length / 3, nm = new THREE.Matrix3().getNormalMatrix(this.M), v = V(); for (let k = 0; k < P.length; k += 3) { v.set(P[k], P[k + 1], P[k + 2]).applyMatrix4(this.M); A.P.push(v.x, v.y, v.z); v.set(N[k], N[k + 1], N[k + 2]).applyMatrix3(nm).normalize(); A.N.push(v.x, v.y, v.z); A.M.push(m); } for (const i of I) A.I.push(o + i); return this; }
  se(x, y, z, rx, ry, rz, m, e1 = 1, e2 = 1, nu = 22, nv = 12) {                     // ball (e=1) … soft box (small e)
    const c = (w, e) => sg(Math.cos(w)) * ab(Math.cos(w)) ** e, s = (w, e) => sg(Math.sin(w)) * ab(Math.sin(w)) ** e, P = [], N = [], I = [];
    for (let j = 0; j <= nv; j++) { const v = -Math.PI / 2 + Math.PI * j / nv, cv = j % nv ? 1 : 0; for (let i = 0; i < nu; i++) { const u = 6.283185 * i / nu; P.push(x + rx * c(v, e1) * c(u, e2) * cv, y + ry * c(v, e1) * s(u, e2) * cv, z + rz * s(v, e1)); const n = V(c(v, 2 - e1) * c(u, 2 - e2) / rx, c(v, 2 - e1) * s(u, 2 - e2) / ry, s(v, 2 - e1) / rz).normalize(); N.push(n.x, n.y, n.z); } }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * nu + i, b = j * nu + (i + 1) % nu; if (j) I.push(a, b, b + nu); if (j < nv - 1) I.push(a, b + nu, a + nu); } return this.raw(P, N, I, m); }
  ball(x, y, z, r, m, n = 14) { return this.se(x, y, z, r, r, r, m, 1, 1, n, Math.max(6, n >> 1)); }
  lathe(x, y, prof, m, n = 24, ry = 1) { const P = [], N = [], I = [];
    for (let j = 0; j < prof.length - 1; j++) { const [r0, z0] = prof[j], [r1, z1] = prof[j + 1], o = P.length / 3; const sl = k => { const a = prof[k], b = prof[k + 1]; const l = Math.hypot(b[1] - a[1], b[0] - a[0]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; }, me = sl(j), mix = k => { if (k < 0 || k > prof.length - 2) return me; const q = sl(k); return q[0] * me[0] + q[1] * me[1] > .64 ? [q[0] + me[0], q[1] + me[1]] : me; };
      for (const [r, z, [a, b]] of [[r0, z0, mix(j - 1)], [r1, z1, mix(j + 1)]]) for (let i = 0; i < n; i++) { const t = 6.283185 * i / n; P.push(x + r * Math.cos(t), y + r * ry * Math.sin(t), z); N.push(a * Math.cos(t), a * Math.sin(t) / ry, b); }
      for (let i = 0; i < n; i++) { const a = o + i, b = o + (i + 1) % n; I.push(a, b, b + n, a, b + n, a + n); } }
    for (const [k, s] of [[0, -1], [prof.length - 1, 1]]) { const [r, z] = prof[k], o = P.length / 3; P.push(x, y, z); N.push(0, 0, s); for (let i = 0; i < n; i++) { const t = 6.283185 * i / n; P.push(x + r * Math.cos(t), y + r * ry * Math.sin(t), z); N.push(0, 0, s); } for (let i = 0; i < n; i++) { const a = o + 1 + i, b = o + 1 + (i + 1) % n; s > 0 ? I.push(o, a, b) : I.push(o, b, a); } } return this.raw(P, N, I, m); }
  cyl(x, y, z0, z1, r, m, r2 = r, n = 20) { return this.lathe(x, y, [[r, z0], [r2, z1]], m, n); }
  tube(pts, r, m, { closed = false, seg = 0, ring = 0, round = false } = {}) { const rs = Array.isArray(r) ? r : pts.map(() => r), big = Math.max(...rs); seg = seg || Math.max(3, (pts.length - (closed ? 0 : 1)) * (pts.length > 12 ? 1 : 4)); ring = ring || (big < .4 ? 5 : big < 1 ? 7 : 10); const P = [], N = [], I = []; tubeFill(P, N, 0, pts, rs, seg, ring, round || !closed, closed); tubeIndex(I, 0, seg, ring, round || !closed, closed); return this.raw(P, N, I, m); }
  limb(pts, r, m) { return this.tube(pts, r, m, { round: true }); }
  torus(x, y, z, R, r, m, axis = 'z', n = 24) { const P = []; for (let i = 0; i < n; i++) { const a = 6.283185 * i / n, c = R * Math.cos(a), d = R * Math.sin(a); P.push(axis === 'z' ? [x + c, y + d, z] : axis === 'y' ? [x + c, y, z + d] : [x, y + c, z + d]); } return this.tube(P, r, m, { closed: true, seg: n }); }
  box(x0, x1, y0, y1, z0, z1, m, r = .4) { const h = [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; r = Math.min(r, .45 * Math.min(...h) * 2); const P = [], N = [], I = [];       // rounded edges
    for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) { const u = (ax + 1) % 3, v = (ax + 2) % 3, o = P.length / 3, ks = [[-1, 1], [-1, .4], [-1, 0], [1, 0], [1, .4], [1, 1]];
      for (const [sv, ev] of ks) for (const [su, eu] of ks) { const n = [0, 0, 0]; n[ax] = s; n[u] = su * eu; n[v] = sv * ev; const l = Math.hypot(...n), p = [0, 0, 0]; for (let k = 0; k < 3; k++) { n[k] /= l; const sk = k === ax ? s : k === u ? su : sv; p[k] = c[k] + sk * (h[k] - r) + n[k] * r; } P.push(...p); N.push(...n); }
      for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const a = o + j * 6 + i, b = a + 1; s > 0 ? I.push(a, b, b + 6, a, b + 6, a + 6) : I.push(a, b + 6, b, a, a + 6, b + 6); } } return this.raw(P, N, I, m); }
  geo() { const g = new THREE.BufferGeometry(), A = this.a; g.setAttribute('position', new THREE.Float32BufferAttribute(A.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(A.N, 3)); g.setAttribute('mi', new THREE.Float32BufferAttribute(A.M, 1)); g.setIndex(A.I); return g; }
  mesh() { return new THREE.Mesh(this.geo(), LITMAT); }
}
export const make = fn => { const g = new G(); fn(g); return g.mesh(); };
/* several tubes that change shape every frame (arms, legs, tails) in one mesh */
export class Limbs {
  constructor(list, seg = 9, ring = 10) { this.n = list.length; this.seg = seg; this.ring = ring; const per = (seg + 7) * ring, I = [], M = []; this.per = per; list.forEach((m, k) => { tubeIndex(I, k * per, seg, ring, true, false); for (let i = 0; i < per; i++) M.push(m); });
    const g = new THREE.BufferGeometry(); this.P = new Float32Array(per * this.n * 3); this.N = new Float32Array(per * this.n * 3); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N, 3)); g.setAttribute('mi', new THREE.Float32BufferAttribute(M, 1)); g.setIndex(I); this.mesh = new THREE.Mesh(g, LITMAT); this.mesh.frustumCulled = false; }
  set(k, pts, r) { tubeFill(this.P, this.N, k * this.per, pts, r, this.seg, this.ring, true, false); }
  done() { this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.normal.needsUpdate = true; }
}
