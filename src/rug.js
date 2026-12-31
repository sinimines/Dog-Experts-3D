/* The rug in the middle of the room: its left edge rolls up, and photos of the team lie underneath. A photo can be picked up and put back.
   The rug itself comes from Blender in one piece; here its edge is cut finer once, and then really rolls like a carpet, vertex by vertex. */
import * as THREE from 'three';
import { ARNI, DOG, CAT } from './names.js';
import { make, fabric, LIGHT, GLOWS, hairLod } from './mesh.js';
import { canvasTex } from './fx.js';
import { circles } from './crowd.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ez = u => u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2;
const CX = 0, CY = -114, RX = 64, RY = 38, EDGE = -67, FOLD = -21, MID = .35, STEP = 2.4 / (2 * PI), CORE = 1.5, THIN = .7;   // the ellipse of the rug, how far it rolls, the middle of its thickness, how fast the spiral closes, the hole in the roll, how much the wool is pressed
const W = 8.4, H = 10;
const PHOTOS = [['Ashlyn', 'Ashlyn', 'Dog Expert', -55, -108, .15], ['Teresa', 'Teresa', 'Dog Expert', -54.5, -120.6, -.12], ['Ave', 'Ave', 'Dog Expert', -44.6, -102, -.1], ['Lisa', 'Lisa', 'Dog Expert', -44, -114, .14], ['Daimon', 'Daimon', 'Dog Expert', -44.8, -126.3, .08], ['gsd', ARNI, 'найкращий хлопець Ashlyn', -34.2, -102.4, .12], ['cat', CAT.nom, 'мешканець підвіконня', -33.8, -114.4, -.14], ['pup', DOG.nom, 'чемпіонка з бігу', -34.4, -126.6, .1]];
/* where nobody walks while the edge is rolled up: the photos and the roll (guests.js puts it on the map of taken places every frame) */
export const TAKEN = [[-49, CY, 18], [-41, -99, 14], [-41, -129, 14], ...[-31, -20.5, -10, 0, 10, 20.5, 31].map(d => [-23, CY + d, 7.5])];
export class Rug {
  constructor(C) {
    this.C = C; this.want = 0; this.k = 0; this.held = null; this.away = 0; this.todo = []; this.leaving = new Set(); const { scene, hit, solidBox, N } = C; this.m = N.rug;
    this.wall = solidBox(FOLD - 6, FOLD + 6, CY - 35, CY + 35); this.wall.off = true;
    const g = this.g = new THREE.Group(); g.visible = false; scene.add(g);
    /* a felt pad under the rug: the baked floor there is as dark as under any rug */
    g.add(make(q => { const P = [], I = [], n = 60; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(CX + (RX - .4) * Math.cos(a), CY + (RY - .4) * Math.sin(a), .1); } for (let i = 1; i < n - 1; i++) I.push(0, i, i + 1); q.raw(P, P.map((_, i) => i % 3 === 2 ? 1 : 0), I, fabric('#b9a78f', 4)); }));
    this.photos = PHOTOS.map(([who, name, role, x, y, rz], i) => { const o = new THREE.Group(), rt = new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType, samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 4 });
      const card = canvasTex(336, 400, (c, w, h) => { c.fillStyle = '#f7f3ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#2b2030'; c.textAlign = 'center'; c.font = '700 34px Rubik,sans-serif'; c.fillText(name, w / 2, 346, w - 30); c.fillStyle = '#7a6a78'; c.font = '500 24px Rubik,sans-serif'; c.fillText(role, w / 2, 378, w - 30); });
      const paper = new THREE.Mesh(new THREE.BoxGeometry(W, H, .08), new THREE.MeshBasicMaterial({ map: card })), pic = new THREE.Mesh(new THREE.PlaneGeometry(W * .88, W * .88), new THREE.MeshBasicMaterial({ map: rt.texture })); pic.position.set(0, H / 2 - W * .06 - W * .44, .06); o.add(paper, pic); g.add(o);
      const p = { who, name, o, rt, paper, pic, u: 0, up: 0, home: V(x, y, .24 + i * .012), q0: new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), rz) }; o.position.copy(p.home); o.quaternion.copy(p.q0);
      hit({ when: () => this.k > .97 && !this.held, box: [x - W / 2, x + W / 2, y - H / 2, y + H / 2, 0, .6], name: '📸 ' + name, e: ['роздивитися', () => { this.held = p; p.up = 1; C.sfx.swoosh(); }] }); return p; });
    /* while a photo is in the hands, there is nothing else to press */
    hit({ when: () => !!this.held, box: () => { const c = C.cam.position; return [c.x - 2, c.x + 2, c.y - 2, c.y + 2, c.z - 2, c.z + 2]; }, get name() { return '📸 ' + (C.rug.held ? C.rug.held.name : ''); }, e: ['покласти назад', () => this.drop()] });
    hit({ when: () => this.k > .97 && !this.held, box: [FOLD - 6, FOLD + 6, CY - 35, CY + 35, 2, 12], name: 'Килим', e: ['розгорнути назад', () => this.toggle()] });
  }
  get open() { return this.want > 0 || this.k > 0; }
  /* the second action of the rug */
  act() { return [this.want ? 'розгорнути назад' : 'зазирнути під край', () => { if (!this.want && this.C.pillow.on) this.C.toast('Спершу хай повернуть подушку 😄'); else this.toggle(); }]; }
  drop() { const p = this.held; if (!p) return; p.up = 0; this.held = null; this.C.sfx.pop(); }
  toggle() {
    const { C } = this, { P } = C; if (!this.want && C.pillow.on) return; this.want ^= 1; this.drop(); this.leaving.clear(); if (!this.want) return; if (!this.k) for (const k in P) if (this.on(k)) this.leaving.add(k); if (!this.cut) this.prepare(); if (!this.shots) { this.shots = 1; this.todo = [...this.photos]; }
    for (const k in P) if (P[k].trail && P[k].trail.length) P[k].replan = true; if (['chase', 'caught'].includes(P.Teresa.s) && !C.guests.free('Teresa')) C.say('Teresa', 'Ой, під килимом щось є! Відбігаємо! 🏃‍♀️');
  }
  /* does this one stand on the edge? */
  on(k) { const p = this.C.P[k], r = p.root.position; return p.root.visible && !!p.root.parent && !(p.S && r.z > 9) && circles(k, p).some(([x, y, q]) => x - q < FOLD + 8 && x + q > EDGE && Math.abs(y - CY) < RY + q); }
  /* nobody stands on the edge. Those who were there when it was asked for may walk off it freely: the taken places are closed to them only once they are out, otherwise they would be locked in */
  clear() { for (const k of this.leaving) if (!this.on(k)) this.leaving.delete(k); return !Object.keys(this.C.P).some(k => this.on(k)); }
  /* long triangles are halved until they can bend, and the underside gets the light of the upper side: in Blender it lay on the floor in the dark */
  prepare() {
    this.cut = 1; const g = this.m.geometry, A = g.attributes, names = ['position', 'normal', 'mi', 'l0', 'l1'], S = names.map(n => A[n].itemSize), D = names.map(n => Array.from(A[n].array)), X = i => D[0][i * 3]; let I = Array.from(g.index.array), n = A.position.count;
    for (let it = 0; it < 8; it++) { const O = [], M = new Map(); let any = false; const mid = (a, b) => { if (Math.min(X(a), X(b)) > FOLD + 2 || Math.abs(X(a) - X(b)) < 1.5) return -1; const k = a < b ? a * 1e6 + b : b * 1e6 + a; let m = M.get(k); if (m == null) { m = n++; D.forEach((d, j) => { for (let c = 0; c < S[j]; c++) { const v = (d[a * S[j] + c] + d[b * S[j] + c]) / 2; d.push(j === 0 ? v : j === 2 ? d[a] : Math.round(v)); } }); M.set(k, m); } any = true; return m; };
      for (let t = 0; t < I.length; t += 3) { const [a, b, c] = [I[t], I[t + 1], I[t + 2]], p = mid(a, b), q = mid(b, c), r = mid(c, a), k = (p >= 0) + (q >= 0) + (r >= 0); if (!k) O.push(a, b, c); else if (k === 3) O.push(a, p, r, p, b, q, r, q, c, p, q, r); else if (k === 1) { if (p >= 0) O.push(a, p, c, p, b, c); else if (q >= 0) O.push(a, b, q, a, q, c); else O.push(a, b, r, r, b, c); } else if (p < 0) O.push(r, q, c, a, b, q, a, q, r); else if (q < 0) O.push(a, p, r, p, b, c, p, c, r); else O.push(p, b, q, a, p, q, a, q, c); }
      I = O; if (!any) break; }
    const Z = D[0], NN = D[1], G = new Map(), key = (x, y) => Math.round(x / 2) * 1000 + Math.round(y / 2); for (let i = 0; i < n; i++) if (NN[i * 4 + 2] > 70 && Z[i * 3 + 2] > .9) { const k = key(Z[i * 3], Z[i * 3 + 1]); (G.get(k) || G.set(k, []).get(k)).push(i); }
    for (let i = 0; i < n; i++) { const x = Z[i * 3], y = Z[i * 3 + 1]; if (x > FOLD + 8 || (NN[i * 4 + 2] > 30 && Z[i * 3 + 2] > .9)) continue; let b = -1, bd = 1e9; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (const j of G.get(key(x + u * 2, y + v * 2)) || []) { const d = (Z[j * 3] - x) ** 2 + (Z[j * 3 + 1] - y) ** 2; if (d < bd) { bd = d; b = j; } } if (b >= 0) for (const l of [3, 4]) for (let c = 0; c < 4; c++) D[l][i * 4 + c] = D[l][b * 4 + c]; }
    const o = new THREE.BufferGeometry(); names.forEach((nm, j) => o.setAttribute(nm, new THREE.BufferAttribute(new A[nm].array.constructor(D[j]), S[j], A[nm].normalized))); o.setIndex(I); o.boundingSphere = new THREE.Sphere(V(CX, CY, 4), RX + 8); this.flat = g; this.geo = o; this.P0 = o.attributes.position.array.slice(); this.N0 = o.attributes.normal.array.slice();
  }
  /* the rug lies flat up to x = f, the rest of it is wound into a spiral standing on that line */
  roll(f) {
    const { P0, N0, geo } = this, P = geo.attributes.position.array, N = geo.attributes.normal.array, L = Math.max(0, f - EDGE), R = Math.sqrt(CORE * CORE + 2 * STEP * L), zc = R + MID;
    for (let i = 0, j = 0; i < P.length; i += 3, j += 4) { const x = P0[i], s = f - x; if (s <= 0) { if (P[i] !== x) { P[i] = x; P[i + 2] = P0[i + 2]; for (let c = 0; c < 3; c++) N[j + c] = N0[j + c]; } continue; }
      const a = (R - Math.sqrt(Math.max(0, R * R - 2 * STEP * s))) / STEP, h = (P0[i + 2] - MID) * mix(1, THIN, Math.min(1, a)), r = R - STEP * a - h, c = Math.cos(a), n = Math.sin(a); P[i] = f - r * n; P[i + 2] = zc - r * c; N[j] = N0[j] * c + N0[j + 2] * n; N[j + 2] = N0[j + 2] * c - N0[j] * n; }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  }
  /* one real portrait: the same person or animal in front of a plain wall, in daylight */
  shoot(p) {
    const { C } = this, { R, P } = C, q = P[p.who], root = q.root, par = root.parent; if (!this.ps) { this.ps = new THREE.Scene(); this.pc = new THREE.PerspectiveCamera(24, 1, 1, 200); this.pc.up.set(0, 0, 1); }
    const pos = root.position.clone(), rz = root.rotation.z, vis = root.visible, L = [LIGHT.base.value, GLOWS.uBase2.value], was = L.map(c => c.clone()), h = V(), beast = !!q.S; this.ps.background = new THREE.Color(beast ? '#8fc4de' : '#f2988c'); this.ps.environment = C.scene.environment; this.ps.environmentIntensity = .8; L.forEach(c => c.setRGB(1, 1, 1));
    this.ps.add(root); root.visible = true; root.position.set(-10, -200, 6); let state, eo, ec; if (beast) { state = q.state; q.set(p.who === 'cat' ? 'watch' : 'sit', true); root.rotation.z = -PI / 2 + (p.who === 'cat' ? 1 : .35); hairLod(q.S[q.state].hair, 0); } else { root.rotation.z = .3; eo = q.eO.visible; ec = q.eC.visible; q.eO.visible = true; q.eC.visible = false; }
    this.ps.updateMatrixWorld(true); q.headPos(h); const d = beast ? { gsd: 54, cat: 46, pup: 48 }[p.who] : 47; this.pc.position.set(h.x + 1, h.y - d, h.z + (p.who === 'cat' ? 9 : 3)); this.pc.lookAt(h.x + (p.who === 'cat' ? -4 : 0), h.y, h.z - (p.who === 'cat' ? 2.5 : beast ? 1.5 : 1.2)); const t = R.getRenderTarget(); R.setRenderTarget(p.rt); R.clear(); R.render(this.ps, this.pc); R.setRenderTarget(t);
    this.ps.remove(root); if (beast) q.set(state, true); else { q.eO.visible = eo; q.eC.visible = ec; } L.forEach((c, i) => c.copy(was[i])); root.position.copy(pos); root.rotation.z = rz; root.visible = vis; if (par) par.add(root); root.updateMatrixWorld(true);
  }
  tick(dt) {
    const { C } = this, { me } = C; if (!this.want && !this.k) return;
    if (this.todo.length) { const p = this.todo.shift(); this.shoot(p); if (C.P[p.who].talkT > 0) this.again = [...(this.again || []), p]; } else if (this.again && this.again.length && !(C.P[this.again[0].who].talkT > 0)) this.shoot(this.again.shift());   // caught in the middle of a word: once more
    if (this.want) { this.away = me.x > 134 && !this.watched /* another player is by it */ ? this.away + dt : 0; if (this.away > 20) this.toggle(); }                 // nobody is looking any more: the rug lies down again, Olya can run
    const lying = this.photos.every(p => p.u < .02), go = this.want ? this.k > 0 || this.clear() : lying, k0 = this.k; if (go) this.k = cl(this.k + (this.want ? dt : -dt) / 1.15);
    if (this.k !== k0) { if (!k0 || k0 === 1) C.sfx.swoosh(); if (!k0) { this.m.geometry = this.geo; this.g.visible = true; } this.roll(mix(EDGE, FOLD, ez(this.k))); if (this.k === 1) { C.sfx.thud(); C.note('rug', -45, CY, 14)('Ого, фото команди! 📸', 1.7); } }
    this.wall.off = this.k < .5; if (this.held && Math.hypot(me.x + 45, me.y - CY) > 95) this.drop();
    if (!this.k) { if (!this.want) { this.m.geometry = this.flat; this.g.visible = false; C.sfx.thud(); } return; }
    const o = C.st.on, b = mix(mix(.42, .78, o.room), .95, o.main || 0), cam = C.cam;
    for (const p of this.photos) { p.u = cl(p.u + (p.up ? dt : -dt) / .45); const u = ez(p.u), l = mix(b * 1.12, 1.25, u); p.paper.material.color.setScalar(l * .92); p.pic.material.color.setScalar(l); if (!p.u && !p.moved) continue; p.moved = p.u > 0; const d = innerWidth < innerHeight ? 24 : 17, to = V(0, .3, -d).applyQuaternion(cam.quaternion).add(cam.position); p.o.position.lerpVectors(p.home, to, u); p.o.quaternion.slerpQuaternions(p.q0, cam.quaternion, u); }
  }
}
