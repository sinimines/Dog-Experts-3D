/* The slot machine from «Happy New Year» (General Support), now in 3D in the corner by the entrance.
   Same story as there: pull the lever, fly up to it, three reels stop one after another, a plate shows the result, fly back, everybody dances;
   three of a kind (1 in 100) is a jackpot: coins fall out and a few people run to the machine. */
import * as THREE from 'three';
import { make, mat, LITMAT, G } from './mesh.js';
import { canvasTex, wallGlow } from './fx.js';
import { POW } from './power.js';
import { moving } from './render.js';
import { tone } from './audio.js';
import { MP } from './multi/hook.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, cl = (v, a, b) => Math.max(a, Math.min(b, v)), ez = u => u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, pick = a => a[Math.floor(Math.random() * a.length)];
export const JACKPOT = .01, PAIR = .3;                                        // chances, as in the first game
const SYM = [['🎄', '#2e9a4e'], ['❄️', '#4fb0ee'], ['🎁', '#d0303f'], ['⭐', '#f0b82a'], ['🍊', '#f08a24'], ['🔔', '#d9a520']], STRIP = [0, 1, 2, 3, 4, 5, 2, 3], N = STRIP.length;
export const SLOT = { x: -114, y: -269, a: PI * .75 };                        // local −y looks into the room, local +x is the lever side
const cs = Math.cos(SLOT.a), sn = Math.sin(SLOT.a), W = (x, y, z = 0) => V(SLOT.x + x * cs - y * sn, SLOT.y + x * sn + y * cs, z);
const at = (x, y) => { const p = W(x, y); return [p.x, p.y]; };
export const SPOT = { play: at(4.5, -17.2), aside: at(22, -18.5), fans: [at(-14, -39), at(14, -39), at(0, -60), at(26, -60)] }, FACE = SLOT.a + PI;
const OUTSIDE = [14, -15, 17];                                                  // beside the front corner of the cabinet, on the way from the hip to the lever
const CAMD = 30, STOP = [1.15, 1.6, 2.1], IN = .6, HOLD = 3.7, OUT = 4.35, RZ = 22.5, RY = -1, RR = 6.2;

/* symbols: soft shapes in the colours of the first game */
function symbol(x, i, s) { x.save(); x.lineJoin = x.lineCap = 'round'; const c = SYM[i][1], fill = (f, st) => { x.fillStyle = f; x.fill(); if (st) { x.strokeStyle = st; x.lineWidth = s * .045; x.stroke(); } }, P = L => { x.beginPath(); L.forEach(([a, b], k) => k ? x.lineTo(a * s, b * s) : x.moveTo(a * s, b * s)); x.closePath(); }, E = (a, b, r, q = r) => { x.beginPath(); x.ellipse(a * s, b * s, r * s, q * s, 0, 0, 7); };
  if (i === 0) { x.beginPath(); x.rect(-.06 * s, .26 * s, .12 * s, .16 * s); fill('#7d4c2f'); for (const [y, w, h] of [[.32, .36, .34], [.12, .29, .32], [-.08, .21, .3]]) { P([[-w, y], [w, y], [0, y - h]]); x.strokeStyle = c; x.lineWidth = s * .07; x.stroke(); fill(c); } for (const [a, b, q] of [[-.14, .24, '#e8414f'], [.12, .1, '#ffd34a'], [-.05, -.06, '#7bc8ff'], [.17, .27, '#ffd34a']]) { E(a, b, .038); fill(q); } E(0, -.4, .055); fill('#ffd34a'); }
  else if (i === 1) { x.strokeStyle = c; x.lineWidth = s * .075; for (let k = 0; k < 6; k++) { x.save(); x.rotate(k * PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -.4 * s); x.moveTo(-.12 * s, -.34 * s); x.lineTo(0, -.22 * s); x.lineTo(.12 * s, -.34 * s); x.stroke(); x.restore(); } E(0, 0, .08); fill('#e2f4ff'); }
  else if (i === 2) { x.beginPath(); x.roundRect(-.31 * s, -.06 * s, .62 * s, .42 * s, .05 * s); fill(c); x.beginPath(); x.roundRect(-.36 * s, -.2 * s, .72 * s, .17 * s, .04 * s); fill('#e04a58'); x.fillStyle = '#ffd34a'; x.fillRect(-.065 * s, -.2 * s, .13 * s, .56 * s); x.strokeStyle = '#ffd34a'; x.lineWidth = s * .07; for (const k of [-1, 1]) { x.beginPath(); x.ellipse(k * .12 * s, -.29 * s, .12 * s, .075 * s, k * .5, 0, 7); x.stroke(); } }
  else if (i === 3) { P(Array.from({ length: 10 }, (_, k) => { const r = k % 2 ? .19 : .42, a = -PI / 2 + k * PI / 5; return [Math.cos(a) * r, Math.sin(a) * r + .02]; })); x.strokeStyle = '#d8921a'; x.lineWidth = s * .09; x.stroke(); fill(c); E(-.08, -.1, .06, .09); fill('rgba(255,255,255,.5)'); }
  else if (i === 4) { E(0, .06, .34, .31); fill(c, '#d56e12'); E(-.12, -.05, .09, .06); fill('rgba(255,255,255,.45)'); x.beginPath(); x.moveTo(.0, -.24 * s); x.quadraticCurveTo(.06 * s, -.46 * s, .3 * s, -.4 * s); x.quadraticCurveTo(.24 * s, -.2 * s, 0, -.24 * s); fill('#3f9d4e'); }
  else { x.beginPath(); x.moveTo(-.34 * s, .2 * s); x.quadraticCurveTo(-.22 * s, .1 * s, -.22 * s, -.1 * s); x.quadraticCurveTo(-.2 * s, -.36 * s, 0, -.36 * s); x.quadraticCurveTo(.2 * s, -.36 * s, .22 * s, -.1 * s); x.quadraticCurveTo(.22 * s, .1 * s, .34 * s, .2 * s); x.closePath(); fill(c, '#a9780f'); E(0, .29, .09); fill('#8a5a22'); E(0, -.4, .055); fill('#a9780f'); x.beginPath(); x.moveTo(-.11 * s, -.02 * s); x.quadraticCurveTo(-.1 * s, -.22 * s, -.02 * s, -.27 * s); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = s * .045; x.stroke(); }
  x.restore(); }
const strip = blur => canvasTex(256, 240 * N, (x, w, h) => { x.fillStyle = '#f6f0e0'; x.fillRect(0, 0, w, h); const all = o => STRIP.forEach((s, k) => { for (const q of [0, h, -h]) { const y = h - (k + .5) * 240 + o + q; if (y < -160 || y > h + 160) continue; x.save(); x.translate(w / 2, y); symbol(x, s, 215); x.restore(); } }); if (!blur) all(0); else for (let k = -7; k <= 7; k++) { x.globalAlpha = .085; all(k * 17); } x.globalAlpha = 1; x.fillStyle = 'rgba(90,60,30,.16)'; x.fillRect(0, 0, 5, h); x.fillRect(w - 5, 0, 5, h); });
/* an open drum lying along x; the middle of symbol k is at the angle k·2π/N */
function drum(w) { const P = [], U = [], I = [], n = 64; for (let i = 0; i <= n; i++) { const f = i / n, a = f * 2 * PI - PI / N; for (const s of [0, 1]) { P.push((s - .5) * w, -RR * Math.cos(a), RR * Math.sin(a)); U.push(s, f); } } for (let i = 0; i < n; i++) { const o = i * 2; I.push(o, o + 1, o + 3, o, o + 3, o + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g; }

export class Slot {
  constructor(C) {
    this.C = C; Object.assign(this, { res: [0, 3, 1], t0: -99, done: true, wins: 0, cam: 0, win: 0, wt: -99, by: null, pos: [0, 3, 1], from: [0, 3, 1], pull: 0, next: 9 }); const { scene, hit, solidDisc } = C;
    const root = this.root = new THREE.Group(); root.name = 'слот'; root.position.set(SLOT.x, SLOT.y, 0); root.rotation.z = SLOT.a; scene.add(root);
    const RED = mat('#b32035', .3, { metal: .1, emit: .34 }), LIGHT = mat('#d5475c', .3, { metal: .1, emit: .34 }), DEEP = mat('#74101f', .42, { emit: .3 }), GOLD = mat('#e2b84c', .3, { metal: .45, emit: .42 }), DARK = mat('#1a0a0e', .45), STEEL = mat('#cfd4db', .22, { metal: .6, emit: .25 }), IRON = mat('#4a4a58', .4, { metal: .4, emit: .2 }), BALL = mat('#ee3f4f', .16, { emit: .5 });
    const body = make(g => {
      g.box(-11.8, 11.8, -8.8, 8.4, 0, 3, DEEP, .6); g.box(-11, 11, -8, 8, 2.6, 16, RED, .9);                                      // plinth and belly
      g.box(-11, 11, 5.4, 8, 15.6, 29.6, DEEP, .3); for (const s of [-1, 1]) g.box(s > 0 ? 9.5 : -11, s > 0 ? 11 : -9.5, -8, 8, 15.4, 29.6, RED, .5);    // the case round the reels
      g.box(-9.7, 9.7, -8, -7.3, 15.6, 18, RED, .2); g.box(-9.7, 9.7, -8, -7.3, 27, 29.6, RED, .2);
      g.box(-11, 11, -8, 8, 29.2, 36.4, RED, .9); g.box(-9.4, 9.4, -5.6, 6, 36, 37.4, LIGHT, .5);                                                // crown block
      g.box(-10, 10, -8.7, -7.9, 30, 35.7, GOLD, .3); g.box(-9.3, 9.3, -8.95, -8.5, 30.7, 35, DARK, .15);                                      // «777» board
      for (const [a, b, c, d] of [[-9.9, 9.9, 27, 28], [-9.9, 9.9, 17, 18], [-9.9, -8.9, 17, 28], [8.9, 9.9, 17, 28]]) g.box(a, b, -8.9, -7.9, c, d, GOLD, .3);   // window frame
      for (const x of [-2.95, 2.95]) g.box(x - .34, x + .34, -8.7, -7.5, 17.6, 27.4, GOLD, .2);
      for (const s of [-1, 1]) g.sub(s * 9.35, -8.95, RZ, { ry: s * -PI / 2 }).cyl(0, 0, -.1, 1.1, .75, BALL, .08, 12);                                         // pay line marks
      g.sub(0, -8.6, 14.9, { rx: .42 }).box(-10.6, 10.6, -2.9, 1.6, -.9, .7, LIGHT, .5); g.sub(0, -8.6, 14.9, { rx: .42 }).box(-10.75, 10.75, -3.05, -2.6, -1, .85, GOLD, .2);   // console
      g.box(-7.4, 7.4, -8.7, -7.7, 6.4, 11.4, GOLD, .3); g.box(-6.7, 6.7, -8.85, -8.2, 7, 10.8, DARK, .15); g.box(-7, 7, -11, -8.2, 5.7, 6.5, GOLD, .3); g.box(-7, 7, -11.1, -10.5, 6, 7.5, GOLD, .25); for (const s of [-1, 1]) g.box(s > 0 ? 6.5 : -7, s > 0 ? 7 : -6.5, -10.9, -8.2, 6, 7.5, GOLD, .2);   // coin tray
      g.box(-6.4, 6.4, -10.5, -8.3, 6.4, 6.7, DARK, .1);
      for (const s of [-1, 1]) { g.box(s * 11 - .25, s * 11 + .25, -6.6, 6.6, 4.4, 5, GOLD, .15); g.box(s * 11 - .25, s * 11 + .25, -6.6, 6.6, 33.6, 34.2, GOLD, .15); }
      const pw = g.sub(0, -8.1, 4.45, { rx: PI / 2 }); pw.se(0, -.35, 0, .8, .62, .25, GOLD); for (const [a, b] of [[-.95, .35], [-.34, .75], [.34, .75], [.95, .35]]) pw.se(a, b, 0, .27, .34, .22, GOLD, 1, 1, 10, 6);
      g.box(-5.2, 5.2, -3, 1.6, 37.2, 38, GOLD, .3); g.box(-7.6, 7.6, -3.2, 1.8, 37.9, 44.2, GOLD, .7);                                                            // win counter
      g.sub(11, -7, 12, { ry: PI / 2 }).cyl(0, 0, -.2, 1.5, 2.1, IRON, 1.7, 20);                                                                                    // lever hub
    }); body.name = 'слот'; root.add(body);
    /* reels, lit from inside */
    const sharp = strip(false), soft = strip(true); sharp.anisotropy = 8; this.reels = [-5.92, 0, 5.92].map(x => { const m = new THREE.Mesh(drum(5.2), new THREE.MeshBasicMaterial({ map: sharp, color: '#f2eadb', side: THREE.DoubleSide })); m.position.set(x, RY, RZ); root.add(m); return m; }); this.sharp = sharp; this.soft = soft;
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(18.4, 9.6), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(64, 128, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(24,8,10,.72)'); q.addColorStop(.22, 'rgba(24,8,10,.04)'); q.addColorStop(.5, 'rgba(24,8,10,0)'); q.addColorStop(.78, 'rgba(24,8,10,.04)'); q.addColorStop(1, 'rgba(24,8,10,.72)'); x.fillStyle = q; x.fillRect(0, 0, w, h); }) })); gl.rotation.x = PI / 2; gl.position.set(0, -7.42, RZ); root.add(gl);
    /* the lever */
    const lv = this.lever = make(g => { g.cyl(0, 0, 0, 9.4, .5, STEEL, .42, 14); g.ball(0, 0, 10, 1.65, BALL, 20); g.ball(-.5, -.7, 10.7, .42, mat('#ff9aa0', .1), 8); g.sub(-1.1, 0, 0, { ry: PI / 2 }).cyl(0, 0, -.4, 1.7, 1.05, IRON, .95, 14); }); lv.position.set(13.2, -7, 12); root.add(lv);
    /* buttons */
    this.btn = ['#2e9a4e', '#d8a020', '#c02838'].map((c, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.5, .7, 22), new THREE.MeshBasicMaterial({ color: c })); m.position.set(-5.4 + i * 5.4, -9.75, 15.35); m.rotation.x = PI / 2 + .42; m.c = new THREE.Color(c); root.add(m); return m; });
    /* 777 */
    this.sevM = new THREE.MeshBasicMaterial({ color: '#ffd34a' }); { const s = new THREE.Mesh(mergeGeometries([-5.4, 0, 5.4].map(x => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-1.3, 0, 1.5), V(-.4, 0, 1.52), V(1.3, 0, 1.5), V(1.25, 0, 1.2), V(.1, 0, -.3), V(-.35, 0, -1.65)], false, 'catmullrom', .12), 30, .36, 8).translate(x, 0, 0))), this.sevM); s.position.set(0, -9.35, 32.85); root.add(s); }
    /* win counter and the result plate */
    this.cntT = canvasTex(256, 96, () => 0); const cn = new THREE.Mesh(new THREE.PlaneGeometry(13.6, 5), new THREE.MeshBasicMaterial({ map: this.cntT })); cn.rotation.x = PI / 2; cn.position.set(0, -3.32, 41.05); root.add(cn); this.count();
    this.plate = new THREE.Group(); this.plate.position.set(0, -13, 14.5); this.plate.visible = false; this.plT = canvasTex(768, 224, () => 0); const pm = new THREE.Mesh(new THREE.PlaneGeometry(17.4, 5.07), new THREE.MeshBasicMaterial({ map: this.plT, color: new THREE.Color(1.45, 1.45, 1.45) })); pm.rotation.x = PI / 2; pm.position.y = -.62; this.plate.add(pm, make(g => g.box(-9.1, 9.1, -.6, .4, -3, 3, GOLD, .4))); root.add(this.plate);
    /* bulbs: twinkle, chase while it spins, flash on a win */
    { const P = [], n = []; const put = (x, y, z) => { P.push(x, y, z); n.push(n.length); }; for (let i = 0; i <= 8; i++) put(-10.4, -8.35, 17 + i * 2.32); for (let i = 1; i < 11; i++) put(-10.4 + i * 1.89, -8.1, 36.6); for (let i = 8; i >= 0; i--) put(10.4, -8.35, 17 + i * 2.32); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('n', new THREE.Float32BufferAttribute(n, 1)); this.bu = { t: { value: 0 }, mode: { value: 0 }, px: C.px, on: POW };
      const o = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.bu, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute float n;uniform float t,mode,px;varying float k;void main(){k=mode<.5?.45+.45*sin(t*2.6+n*1.9):mode<1.5?(mod(n-floor(t*14.),4.)<1.?1.3:.14):step(0.,sin(t*24.+n*3.1416))*1.3+.08;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(px*3.4/-p.z,2.,90.);}', fragmentShader: 'varying float k;uniform float on;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4((vec3(1.,.72,.26)*pow(1.-d,2.4)*.6+vec3(1.,.93,.7)*smoothstep(.3,.14,d)*2.)*k*on,1.);}' })); root.add(o);
      root.add(make(q => { for (let i = 0; i < P.length; i += 3) q.ball(P[i], P[i + 1] + .28, P[i + 2], .5, GOLD, 8); })); }
    moving(root);
    /* its light on the floor and on both walls */
    const f = wallGlow('#ff4a4a', 34, .3, [1, 0, 0], [0, 0, 1]); f.quaternion.identity(); f.position.set(...at(0, -14), .5); const w1 = wallGlow('#ff5a5a', 20, .3, [0, 1, 0], [1, 0, 0]), w2 = wallGlow('#ff5a5a', 27, .3, [1, 0, 0], [0, 1, 0]); w1.position.set(-128.4, -272, 30); w2.position.set(-107, -283.4, 30); this.glows = [f, w1, w2]; for (const o of this.glows) o.a = o.material.opacity; scene.add(f, w1, w2);
    /* coins */
    this.gold = new THREE.InstancedMesh(make(g => { g.cyl(0, 0, -.16, .16, .95, GOLD, .95, 16); g.cyl(0, 0, -.2, .2, .55, mat('#fff0b0', .3, { metal: .7 }), .55, 12); }).geometry, LITMAT, 36); this.gold.count = 0; this.gold.frustumCulled = false; scene.add(this.gold); this.coins = [];
    solidDisc(SLOT.x, SLOT.y, 12.5);
    const c = W(0, -1); hit({ box: [c.x - 12, c.x + 12, c.y - 12, c.y + 12, 2, 45], reach: 62, name: 'Ігровий автомат', when: () => this.done && !this.wish, e: ['смикнути важіль', () => this.ask()], f: ['поплескати на удачу', () => { this.shake = C.T() + .5; C.sfx.chips(); this.say(pick(['На щастя! 🍀', 'Ну ж бо, три зірки! ⭐', 'Дзень! 🪙'])); }] });
    this.fx = document.createElement('div'); this.fx.id = 'slotfx'; this.fx.innerHTML = '<i></i><i></i>'; document.body.appendChild(this.fx); this.calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  }
  say(t, d) { this.C.say('slot', t, () => W(0, -4, 47), d); }
  count() { const c = this.cntT.image, x = c.getContext('2d'); x.fillStyle = '#1a0a0e'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#ffd34a'; x.beginPath(); x.arc(58, 48, 26, 0, 7); x.fill(); x.fillStyle = '#b8862a'; x.font = '700 34px Rubik,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('★', 58, 50); x.fillStyle = '#ffd34a'; x.font = '700 62px Rubik,sans-serif'; x.fillText(String(this.wins), 162, 52); this.cntT.needsUpdate = true; }
  text(kind) { const c = this.plT.image, x = c.getContext('2d'), t = ['СПРОБУЙ ЩЕ', '', '+10 · МАЙЖЕ!', 'ДЖЕКПОТ!'][kind], col = ['#e6e6ee', '', '#6fdc8c', '#ffd34a'][kind]; x.fillStyle = '#2a1430'; x.fillRect(0, 0, 768, 224); x.fillStyle = col; x.fillRect(0, 0, 768, 12); x.fillRect(0, 212, 768, 12); x.font = `700 ${kind === 3 ? 122 : 98}px Rubik,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 384, 118); this.plT.needsUpdate = true; }
  /* the player wants a spin: whoever plays now finishes and steps aside first */
  ask() { if (!this.done || this.wish) return; this.wish = 1; this.wishT = this.C.T(); }
  guest() { return this.C.guests.list.find(a => a.seat && a.seat.id === 'slot' && a.mode === 'there'); }
  mine() { const { me, T } = this.C, [x, y] = at(0, -22); return !!this.wish || this.cam > 0 || Math.hypot(me.x - x, me.y - y) < 27; }
  spin(by) {
    const r = Math.random(), a = Math.floor(Math.random() * 6); let res; if (r < JACKPOT) res = [a, a, a]; else if (r < JACKPOT + PAIR) { const b = (a + 1 + Math.floor(Math.random() * 5)) % 6, k = Math.floor(Math.random() * 3); res = [a, a, b]; [res[k], res[2]] = [res[2], res[k]]; } else res = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - .5).slice(0, 3);
    if (this.force) { res = this.force; this.force = 0; }                     // tests only
    Object.assign(this, { res, theirs: MULTI && !!MP.ghost /* another player pulled the lever */, t0: this.C.T(), done: false, by, win: 0, shown: false, hit: [0, 0, 0] }); this.kind = res[0] === res[1] && res[1] === res[2] ? 3 : new Set(res).size < 3 ? 2 : 0; this.from = this.pos.map(p => p % N);
    this.plan = res.map((s, i) => { const S = STOP[i], v = 13 + i, d0 = v * (S - .12 - .125), k = STRIP.indexOf(s), n = Math.round((this.from[i] + d0 - .22 - k) / N), to = k + n * N, D = to + .22 - this.from[i]; return { to, v: D / (S - .12 - .125) }; });
    const q = by || this.theirs ? this.near(.5) : 1; if (q) { this.C.sfx.creak(); for (let i = 0; i < 14; i++) tone(700 + (i % 3) * 80, .03, 'square', .03 * q, i * .13); }
  }
  near(k) { const { me } = this.C, d = Math.hypot(me.x - SLOT.x, me.y - SLOT.y); return d < 150 ? k * (1 - d / 170) : 0; }
  tick(dt) {
    const { C } = this, T = C.T(), g = this.guest(); if (g) this.play(g, dt); else this.busy = 0;
    if (this.wish && this.done && ((!g || g.clear) || T - this.wishT > 2.5)) { this.wish = 0; this.spin(null); }
    const u = T - this.t0;
    this.lever.rotation.x = .32 + (this.done && !this.busy ? 0 : this.done ? this.pull : u < .5 ? 1 * Math.sin(Math.min(1, (u + (this.by ? .25 : 0)) / (this.by ? .75 : .5)) * PI) : 0);
    if (!this.done) {
      for (let i = 0; i < 3; i++) { const { to, v } = this.plan[i], S = STOP[i], m = this.reels[i], run = u < S - .12; this.pos[i] = run ? this.from[i] + (u < .25 ? v * u * u / .5 : v * (u - .125)) : to + .22 * Math.cos(Math.min(1, (u - S + .12) / .22) * PI / 2) * (u < S + .1 ? 1 : 0); m.material.map = run && u > .16 && u < S - .2 ? this.soft : this.sharp; if (!this.hit[i] && u >= S - .1) { this.hit[i] = 1; const q = this.by || this.theirs ? this.near(.6) : 1; if (q) { tone(210, .07, 'square', .07 * q); tone(900, .05, 'square', .05 * q); } } }
      if (!this.shown && u >= STOP[2] + .15) { this.shown = true; this.text(this.kind); const q = this.by || this.theirs ? this.near(.6) : 1; if (q) { if (this.kind === 3) { C.sfx.chime(); for (let i = 0; i < 10; i++) tone(1568 + (i % 2) * 523, .08, 'triangle', .08 * q, .15 + i * .09); } else if (this.kind === 2) { tone(880, .1, 'triangle', .08 * q); tone(1175, .14, 'triangle', .08 * q, .1); } else tone(330, .18, 'triangle', .06 * q); }
        if (this.kind) { this.wins++; this.count(); this.spill(this.kind === 3 ? 30 : 5); } }
      if (u >= OUT) this.finish();
    }
    this.reels.forEach((m, i) => { m.rotation.x = this.pos[i] * 2 * PI / N; });
    const jack = (this.shown && this.kind === 3) || (this.win === 3 && T - this.wt < 6), pop = this.shown ? ez(cl((u - STOP[2] - .15) / .22, 0, 1)) : 0; this.plate.visible = pop > 0 && !this.by; this.plate.scale.setScalar(Math.max(.01, pop)); this.plate.position.y = -11.4 - 1.6 * pop;
    this.bu.t.value = T; this.bu.mode.value = jack ? 2 : this.done ? 0 : 1; this.sevM.color.set(jack && Math.floor(T * 8) % 2 ? '#fff6d8' : '#ffd34a').multiplyScalar(jack ? 1.25 : .95); for (const m of this.reels) m.material.color.set(jack && Math.floor(T * 8) % 2 ? '#ffe27a' : '#f2eadb').multiplyScalar(1.2); this.btn.forEach((m, i) => m.material.color.copy(m.c).multiplyScalar((this.done ? Math.floor(T * 1.6) % 3 === i : Math.floor(T * 9) % 3 === i) || jack ? 1.5 : .55));
    const gk = jack ? 1.5 + .5 * Math.sin(T * 16) : this.done ? .85 + .1 * Math.sin(T * 1.7) : 1.15 + .15 * Math.sin(T * 9); for (const o of this.glows) o.material.opacity = Math.min(.6, o.a * gk); const sh = this.shake > T ? this.shake - T : 0; this.root.rotation.z = SLOT.a + Math.sin(T * 46) * .012 * sh * 2;
    this.cam = this.done || this.by || this.theirs || this.calm ? 0 : u < HOLD ? ez(cl(u / IN, 0, 1)) : 1 - ez(cl((u - HOLD) / (OUT - HOLD), 0, 1)); const on = this.cam > .35; if (on !== this.fxOn) { this.fxOn = on; this.fx.className = on ? 'on' : ''; } if (on && this.shown && this.kind === 3) this.fx.className = 'on jack'; this.drop(dt);
  }
  finish() { const { C } = this, em = this.res.map(i => SYM[i][0]).join(''), who = this.by; this.done = true; this.shown = false; this.pos = this.plan.map(p => p.to % N); this.win = this.kind; this.wt = C.T(); this.next = C.T() + 5 + Math.random() * 5; const tell = (t, d) => who ? C.say(who, t, null, d) : this.say(t, d);
    if (this.kind === 3) { tell('ДЖЕКПОТ! 🎰 ' + em, 4); C.FX.burst(W(0, -12, 34), ['🎉', '⭐', '✨', '🪙'], 16); if (!this.theirs || this.near(1)) this.tune(); C.party(6); C.guests.fans(2 + Math.floor(Math.random() * 3), who); } else if (this.kind === 2) { tell('Майже! +10 ' + em, 2.6); if (!who) { if (!this.theirs || this.near(1)) this.tune(); C.party(5); } else this.joy = C.T() + 2.2; } else tell((who ? pick(['Ще один спін — і все 🎰 ', 'Та ну! ', 'Зараз точно! ']) : 'Спробуй ще! ') + em, 2.2); }
  tune() { [523, 659, 784, 659, 880, 784, 659, 523].forEach((f, i) => tone(f, .16, 'triangle', .07, i * .2)); }
  /* a guest at the machine: pulls the lever now and then, and makes room when the player comes */
  play(a, dt) { const { C } = this, p = a.p, T = C.T(), mine = this.mine(), go = mine && (this.done || !this.by) ? SPOT.aside : SPOT.play, r = p.root.position, d = Math.hypot(r.x - go[0], r.y - go[1]); a.clear = Math.hypot(r.x - SPOT.aside[0], r.y - SPOT.aside[1]) < 3; p.reach = p.reach || [null, null];
    if (d > 1.6 && !this.busy && (this.done || !this.by)) { p.reach = [null, null]; p.setPose('rest', ''); if (a.go !== go) { a.go = go; C.setTrail(p, ...go); if (mine && !a.told) { a.told = T; C.say(a.n, 'Прошу, твоя черга! 🎰'); } } if (go === SPOT.play && d < 9) { const k = Math.min(1, 16 * dt / d), X = r.x + (go[0] - r.x) * k, Y = r.y + (go[1] - r.y) * k; if (C.gap(p, X, Y, p.yaw) < .3) { p.speed = 0; return; } r.x = X; r.y = Y; p.speed = 16; p.yawTo = FACE; p.trail = null; return; }   /* the last step, right up to the buttons */
      if (C.follow(p, 30, dt)) { a.go = null; p.speed = 0; } return; }
    a.go = null; if (!mine) a.told = 0; p.speed = 0; p.yawTo = (p.eng || 0) > T ? C.faceMe(p) : mine && a.clear ? FACE + .5 : FACE; p.setPose(this.joy > T ? 'thumb' : 'rest', '');
    if (mine || (p.eng || 0) > T) { if (this.done) { this.busy = 0; this.pull = 0; } if (this.by !== a.n || this.done) { p.reach = [null, null]; return; } }
    if (this.done && !this.busy && T > this.next && !(C.st.power < .5) && Math.abs(Math.atan2(Math.sin(p.yaw - FACE), Math.cos(p.yaw - FACE))) < .15) { this.busy = T; }
    if (this.busy) { const k = T - this.busy, ball = W(13, -9.5 - 10 * Math.sin(this.lever.rotation.x), 11.6 + 10 * Math.cos(this.lever.rotation.x)); this.pull = k > .55 ? 1.12 * Math.sin(Math.min(1, (k - .55) / .5) * PI / 2) : 0; p.reach = [null, k > .25 && k < 1.5 ? ball : W(...OUTSIDE)]; if (k > .8 && this.done) { this.spin(a.n); } if (k > 1.5) { this.busy = 0; this.pull = 0; this.off = T + .25; } } else p.reach = [null, this.off > T ? W(...OUTSIDE) : null]; }     // the hand goes to the lever and back round the corner of the cabinet
  /* coins: into the tray on a small win, all over the floor on a jackpot */
  spill(n) { for (let i = 0; i < n; i++) this.coins.push({ w: this.C.T() + i * (n > 9 ? .07 : .12), x: (Math.random() - .5) * 9, y: -9, z: 9, vx: n > 9 ? (Math.random() - .5) * 15 : 0, vy: n > 9 ? -9 - Math.random() * 15 : -1.4, vz: n > 9 ? Math.random() * 5 - 2 : 1, a: Math.random() * 6, b: Math.random() * 6, s: 7 + Math.random() * 6, tray: n < 10, t: 0, i }); }
  drop(dt) { if (!this.coins.length) { this.gold.count = 0; return; } const T = this.C.T(), M = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), P = this.C.P; let n = 0; this.coins = this.coins.filter(c => { if (T < c.w) return true; c.t += dt; const floor = c.tray ? 6.95 + (c.i % 3) * .25 : .22, still = c.z <= floor + .01 && Math.abs(c.vz) < 2; if (!still) { c.vz -= 62 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.a += c.s * dt; c.b += c.s * .7 * dt; if (c.tray) c.y = Math.max(-10, c.y); else if (c.z < 8 && c.y > -12.2) c.y = -12.2; if (c.z < floor) { c.z = floor; c.vz = c.tray ? 0 : -c.vz * .42; c.vx *= .6; c.vy *= .6; if (c.vz < 5) c.vz = 0; if (!c.tray && !c.r) { c.r = 1; const q = this.near(1); if (q) tone(2500 + Math.random() * 900, .04, 'triangle', .05 * q); } }
        if (!c.tray) { const w = W(c.x, c.y); for (const k in P) { const o = P[k].root; if (!o.visible || !o.parent) continue; const dx = w.x - o.position.x, dy = w.y - o.position.y, d = Math.hypot(dx, dy); if (d < 6.5 && d > .01) { const m = (6.5 - d) / d; w.x += dx * m; w.y += dy * m; const X = w.x - SLOT.x, Y = w.y - SLOT.y; c.x = X * cs + Y * sn; c.y = -X * sn + Y * cs; c.vx *= .3; c.vy *= .3; } } } } else { c.z = floor; c.a += (Math.round(c.a / PI) * PI - c.a) * Math.min(1, dt * 14); }
      const life = c.tray ? 3.2 : 8, k = cl((life - c.t) * 2.5, 0, 1); if (c.t > life) return false; if (n < 36) { const w = W(c.x, c.y, c.z); M.compose(w, Q.setFromEuler(E.set(c.a, 0, c.b)), V(k, k, k)); this.gold.setMatrixAt(n++, M); } return true; }); this.gold.count = n; this.gold.instanceMatrix.needsUpdate = true; }
  /* the flight to the machine and back */
  camera(cam) { const k = this.cam; if (k <= 0) return; const d = Math.max(CAMD, 8 + 12.5 / (Math.tan(cam.fov * PI / 360) * cam.aspect)), to = W(0, -d, 25.4), q0 = cam.quaternion.clone(), p0 = cam.position.clone(); cam.position.lerpVectors(p0, to, k); cam.position.z += Math.sin(k * PI) * 3; cam.rotation.set(PI / 2 - .115, 0, FACE + PI); const q1 = cam.quaternion.clone(); cam.quaternion.slerpQuaternions(q0, q1, k); cam.updateMatrixWorld(); }
  block(extra) { if (this.cam > 0) { const [x, y] = at(0, -CAMD); extra.push([x, y, 9, '']); } }
}
