/* People: the same look as blender/people.py (hair, clothes, glasses come from people-data.json), but alive — every pose blends into the next.
   Local axes: x side, −y forward, z up. A new colleague: new Person('Dana'). */
import * as THREE from 'three';
import { G, Limbs, mat, fabric, shade, make, LITMAT } from './mesh.js';
import DATA from './people-data.json';
export const SCALE = 1.15;
const F = (s, f, u) => [s, -f, u], lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const PI = Math.PI; let rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647, uni = (a, b) => a + rnd() * (b - a);

/* ---------- poses: [hips height, lean, head tilt, legs 2×4 points, feet 2, hands 2] ---------- */
const HANDS = { rest: [[-5.5, .6, 1.4], [5.5, .6, 1.4]], lap: [[-3.4, 4, 1.9], [3.4, 4, 1.9]], book: [[-4, 5, 4.2], [4, 5, 4.2]], cup: [[-3.4, 4, 1.9], [1.6, 5, 5]], lotus: [[-1.6, 4.6, 3.2], [1.6, 4.6, 3.2]], give: [[-2, 7, 6], [2, 7, 6]], pack: [[-2.6, 6.6, 3.4], [3, 6, 2.8]], thumb: [[-5.5, .6, 1.4], [5.6, 3, 11.5]] };
function target(p, t, out) {
  const k = p.pose, w = (a, b) => a + (b - a) * (.5 + .5 * Math.sin(t * 13 + p.ph)); let hip = 6, lean = 0, tilt = 0, H = HANDS.rest, legs, feet;
  if (p.legs === 'sit') { hip = 0; legs = [-1, 1].map(s => [F(s * 1.9, 0, 1), F(s * 2.1, 4.6, 1.3), F(s * 2.1, 5.2, -1.4), F(s * 2.1, 5, -6.4)]); feet = [-1, 1].map(s => F(s * 2.1, 6 + Math.sin(t * 1.3 + p.ph + s) * .25, -7.6)); H = HANDS.lap; }
  else if (p.legs === 'lotus') { hip = -.6; legs = [-1, 1].map(s => [F(s * 2, 0, 1.1), F(s * 5.6, 1, 1.2), F(s * 5.4, 4.2, 1.2), F(s * .8, 5.2, .9)]); feet = [-1, 1].map(s => F(-s * 1.6, 5.4, 1.1)); H = HANDS.lotus; tilt = -.05; }
  else { const low = p.legs === 'low' ? 1 : 0, dz = -3.2 * low; hip = 6 + dz; lean = .42 * low; if (low) H = HANDS.pack; legs = []; feet = [];
    for (const s of [-1, 1]) { let f = 0, up = 0; if (p.speed > 1) { const a = p.step + (s > 0 ? PI : 0); f = Math.sin(a) * 3; up = Math.max(0, Math.cos(a)) * 1.7; } legs.push([F(s * 1.9, -.4 * low, 7 + dz), F(s * 1.95, f * .3 + .7 + low * 1.6, 5.2 + dz * .7 + up * .4), F(s * 2, f * .7 + .8 + low * .8, 3.2 + dz * .3 + up * .7), F(s * 2, f, 1.6 + up)]); feet.push(F(s * 2, f + .7, 1.05 + up)); }
    if (p.speed > 1) { hip += Math.abs(Math.cos(p.step)) * .5 - .25; const a = Math.sin(p.step) * 3; H = [[-5.3, a, 2.4], [5.3, -a, 2.4]]; } }
  if (k === 'type') H = [[-2.6, 8.6, 7 + .5 * Math.sin(t * 17)], [2.6, 8.6, 7 + .5 * Math.sin(t * 14 + 2)]];
  else if (k === 'read') { H = HANDS.book; tilt = .16; } else if (HANDS[k]) H = HANDS[k];
  else if (k === 'drink') { const u = .5 - .5 * Math.cos(Math.min(1, p.poseT / 2.2) * 2 * PI); H = [HANDS.lap[0], [lerp(3, .6, u), lerp(6, 4.6, u), lerp(6, 11.2, u)]]; tilt = -.18 * u; }
  else if (k === 'pat') H = [[-4, 4, 2], [10.4, 2.6, 4.2 + .9 * Math.sin(t * 13)]];
  else if (k === 'catch') { H = [[-3, 6.6, 5 + w(-.8, .8)], [3, 6.6, 5 + w(.8, -.8)]]; lean = .28; }
  else if (k === 'party') { H = [[-6.2, 1.6, 14 + 1.4 * Math.sin(t * 9 + p.ph)], [6.2, 1.6, 14 + 1.4 * Math.sin(t * 9 + p.ph + 2)]]; hip += Math.abs(Math.sin(t * 6 + p.ph)) * (p.legs ? .8 : 3); }
  else if (k === 'angry') H = [[-6, 2, w(8, 13)], [5, 5, w(12, 8)]];
  if (p.waveT > 0) H = [H[0], [6.8 + 1.4 * Math.sin(t * 12), 2, 13.2]];
  let i = 0; out[i++] = hip; out[i++] = lean; out[i++] = tilt; for (const l of legs) for (const q of l) for (const v of q) out[i++] = v; for (const q of feet) for (const v of q) out[i++] = v; for (const h of H) { out[i++] = h[0]; out[i++] = -h[1]; out[i++] = h[2]; } return out;
}
export class Person {
  constructor(name, over = {}) {
    const a = this.a = { ...DATA.agents.find(q => q.name === name), ...over }; this.name = name; this.nick = a.nick || name; this.ph = a.ph || 0; this.legs = ''; this.pose = 'rest'; this.poseT = 0; this.waveT = 0; this.speed = 0; this.step = 0; this.yaw = 0; this.yawTo = 0; this.look = null; this.hy = this.hp = 0; this.eyes = 'open'; this.talkT = 0; this.mood = '';
    const col = DATA.teams[a.team] || '#f25c54', skin = mat(a.skin, .5, { kind: 'noise', scale: .5, c2: shade(a.skin, -.05), bump: .001 }), coat = fabric(a.coat, 1.8), pants = fabric(a.pants || '#3a3658', 2), shoe = mat(a.shoe || '#2a2430', .45), scarf = fabric(col, 2.2);
    this.root = new THREE.Group(); this.root.scale.setScalar(SCALE); this.b = new THREE.Group(); this.h = new THREE.Group(); this.h.position.set(0, 0, 15.5); this.h.scale.setScalar(1.1); this.root.add(this.b); this.b.add(this.h);
    /* torso */
    this.b.add(make(b => { b.lathe(0, 0, [[.2, -.2], [3.2, 0], [4.25, .9], [4.2, 3.4], [4, 6.2], [3.5, 8.4], [2.2, 9.8], [1.5, 10.2]], coat, 26, .74);
      if (a.inner) { b.se(0, -2.35, 4.6, 1.5, 1, 4.6, fabric(a.inner, 2), .7, .8); for (const s of [-1, 1]) b.tube([[s * 1.6, -3.2, .5], [s * 1.7, -3.3, 5], [s * 1.5, -2.7, 8.4]], .36, fabric(shade(a.coat, .12), 2)); }
      else { b.tube([[0, -3.3, .4], [0, -3.35, 4.5], [0, -2.8, 8.4]], .14, mat(shade(a.coat, -.4), .5)); for (const z of [2, 4.4, 6.8]) b.ball(.75, -3.25, z, .32, mat(shade(a.coat, .45), .3), 8); }
      if (a.pat === 1 || a.pat === 3) for (const z of [2, 5]) b.tube(Array.from({ length: 24 }, (_, t) => [4.33 * Math.cos(t / 24 * 6.283), 4.33 * .76 * Math.sin(t / 24 * 6.283), z]), .22, fabric(shade(a.coat, a.pat === 1 ? .3 : -.35), 2), { closed: true });
      b.torus(0, 0, 9.8, 2.35, 1.05, scarf); b.limb([[1.6, -2.4, 9.4], [1.9, -3.6, 7.6], [2, -3.8, 5]], [.8, 1, 1.05], scarf); b.box(1, 3, -4.3, -3.4, 4.2, 4.7, fabric(shade(col, .55), 2), .1);
      if (a.neck) b.ball(0, -3.5, 8.5, .42, mat(a.neck, .2, { metal: .8 }), 8); b.cyl(0, 0, 9.4, 12.6, 1.6, skin); }));
    this.head(a, skin, col, scarf);
    this.limbs = new Limbs([coat, coat, pants, pants]); this.root.add(this.limbs.mesh);
    this.hands = [0, 1].map(() => { const m = make(g => g.ball(0, 0, 0, 1.25, skin, 12)); this.b.add(m); return m; });
    this.feet = [0, 1].map(() => { const m = make(g => { g.se(0, 0, 0, 1.6, 2.5, 1.15, shoe, .8); if (a.boots) g.cyl(0, .9, 0, 3, 1.62, shoe); }); this.root.add(m); return m; });
    this.cur = target(this, 0, new Float32Array(39)); this.tgt = new Float32Array(39); this.items = {};
  }
  head(a, skin, col, scarf) {
    const h = this.h, hc = a.hair, HM = c => mat(c, .42, { kind: 'knit', scale: 1.3, c2: shade(c, -.25), bump: .3 }), hair = HM(hc), tips = a.tips ? HM(a.tips) : hair, HS = a.hs || 'short', L = { long: 9.5, wavy: 9.5, mid: 6.5 }[HS], longish = L || HS === 'bob' || HS === 'curlbob', INK = mat('#2a1a1e', .12), WH = mat('#ffffff', .3, { emit: .6 }), LIP = mat(a.lip || (a.m ? '#a85a50' : '#d4606e'), .45), part = fn => { const m = make(fn); h.add(m); return m; };
    part(g => { g.se(0, 0, 0, 5.15, 4.75, 4.85, skin, .92, .95, 30, 18); if (!longish) for (const s of [-1, 1]) g.se(s * 5.05, .1, -.5, .75, 1, 1.35, skin, 1, 1, 12, 8);
      if (!a.m) for (const s of [-1, 1]) g.se(s * 3.3, -3.42, -1.7, .95, .4, .55, mat(shade(a.skin, -.02) && '#f3a59c', .7), 1, 1, 12, 8);
      g.ball(0, -4.75, -1.1, .5, mat(shade(a.skin, -.07), .5), 10); if (a.freck) for (const s of [-1, 1]) for (const [x, z] of [[2.2, -1.5], [3, -1.2], [2.7, -2]]) g.ball(s * x, -4.35 + x * .13, z, .14, mat('#bd7c5c', .8), 6);
      if (a.beard === 'mous') for (const s of [-1, 1]) g.sub(s * .95, -4.55, -1.85, { ry: s * .25 }).se(0, 0, 0, 1.15, .4, .45, hair, 1, 1, 12, 8);
      else if (a.beard) { g.se(0, -.55, -2.5, 4.75, 4.15, 3, hair, .9); g.se(0, -4.45, -2.5, 1.5, .5, .62, mat(shade(a.skin, -.06), .5)); for (const s of [-1, 1]) g.sub(s, -4.5, -1.75, { ry: s * .2 }).se(0, 0, 0, 1.2, .45, .4, hair, 1, 1, 12, 8); }
      if (a.ear) for (const s of [-1, 1]) g.ball(s * 5.3, -.6, -2.2, .48, mat(a.earC || '#f0c64a', .15, { metal: .9 }), 10);
      if (a.glasses) { const gm = mat(a.glC || '#5a4048', .25, { metal: .7 }), R = ['big', 'thick', 'round'].includes(a.gl) ? 1.75 : 1.5; for (const s of [-1, 1]) { g.torus(s * 1.98, -4.95, -.15, R, a.gl === 'thick' ? .26 : .17, gm, 'y', 24); g.tube([[s * (1.98 + R), -4.8, .2], [s * 5.15, -2.4, .4], [s * 5.3, .4, .2]], .15, gm); } g.tube([[-.5, -5, .15], [.5, -5, .15]], .16, gm); }
      /* hair */
      if (HS === 'fade') g.se(0, .7, 1.7, 5.05, 4.75, 4, hair); else g.se(0, 1.05, 1.35, 5.6, 5, 4.75, hair, 1, 1, 30, 18);
      const lock = (x, y, z0, ln, r, wv, ph, out = 0) => { const P = [], R = []; for (let i = 0; i < 7; i++) { const u = i / 6; P.push([x * (1 + out * u) + wv * Math.sin(u * 7 + ph), y + wv * .6 * Math.cos(u * 6 + ph), z0 - ln * u]); R.push(r * (1 - .12 * u - (i === 6 ? .5 : 0))); } if (tips === hair) g.tube(P, R, hair, { round: true, seg: 12, ring: 8 }); else { g.tube(P.slice(0, 5), R.slice(0, 5), hair, { round: true, seg: 8, ring: 8 }); g.tube(P.slice(4), R.slice(4), tips, { round: true, seg: 5, ring: 8 }); } };
      if (!a.hat && (longish || (['pony', 'ponyF', 'hbun', 'short'].includes(HS) && !a.m))) for (const [x, z, rx, ry] of [[-2.7, 2.9, 2.7, .55], [.2, 3.5, 2.7, .1], [2.9, 2.7, 2.4, -.65]]) g.sub(x, -3.25, z, { ry }).se(0, 0, 0, rx, 1.25, 1.35, hair, 1, 1, 18, 10);
      if (L) for (let i = 0; i < 11; i++) { const an = -.35 + i / 10 * (PI + .7); lock(5 * Math.cos(an), .5 + 4.2 * Math.sin(an), 1.6, L * (an > .3 && an < 2.8 ? 1 : .92), 1.5, HS === 'wavy' ? .55 : .12, i * 1.7, .06); }
      else if (HS === 'bob') for (let i = 0; i < 11; i++) { const an = -.45 + i / 10 * (PI + .9); lock(5 * Math.cos(an), .5 + 4.2 * Math.sin(an), 1.4, 5.2, 1.6, .05, i, -.02); }
      else if (HS === 'curlbob') for (let i = 0; i < 46; i++) { const an = -.45 + rnd() * (PI + .9), z = 3.6 - rnd() * 7.4; g.ball(5.2 * Math.cos(an), .6 + 4.6 * Math.sin(an), z, uni(1.1, 1.6), hair, 10); }
      else if (HS === 'pony') { g.limb([[0, 5.6, 2.6], [0, 8, 1], [.4, 8.2, -3], [0, 7, -5.4]], [1.3, 1.9, 1.6, .5], hair); g.torus(0, 5.9, 2.4, 1.1, .4, scarf, 'x', 16); }
      else if (HS === 'ponyF') { g.limb([[3.4, 3.6, -1.5], [5.4, 1, -4], [4.6, -2.6, -6.4], [4.2, -3.4, -10.5]], [1.7, 1.8, 1.7, .6], hair); g.torus(4.9, 1.6, -3.6, 1.5, .4, scarf, 'z', 16); }
      else if (HS === 'hbun') { g.ball(0, 1.4, 7.6, 2.5, hair, 16); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283; g.sub(1.5 * Math.cos(an), 1.4 + 1.5 * Math.sin(an), 7.4 + uni(-.7, 1.1), { rz: an, ry: uni(-.6, .6) }).se(0, 0, 0, 1.6, 1, .8, hair, 1, 1, 10, 6); } for (const s of [-1, 1]) g.tube([[s * 4.3, -2.6, 1.8], [s * 4.9, -2.7, -.8], [s * 4.6, -2.7, -3.2]], [.5, .42, .12], hair); }
      else if (HS === 'manbun') { g.ball(0, 4.6, 4.6, 1.7, hair); for (const x of [-2.4, 0, 2.4]) g.sub(x, -3.2, 3.6, { rx: .3 }).se(0, 0, 0, 1.6, 1.2, 1, hair, 1, 1, 12, 8); }
      else if (HS === 'messy') { for (let i = 0; i < 30; i++) { const an = rnd() * 6.283, r = rnd() ** .6 * 4.8; g.sub(r * Math.cos(an), .3 + r * Math.sin(an) * .95, 5.4 - r * r * .12, { rz: an, ry: .7 + uni(-.5, .5) }).se(0, 0, 0, 1.9, .8, .8, hair, 1, 1, 10, 6); } for (const x of [-3, -1, 1.2, 3]) g.sub(x, -3.7, 3.2, { ry: .35 * x / 3 + .2 }).se(0, 0, 0, 1.5, .8, 1.25, hair, 1, 1, 12, 8); }
      else if (HS === 'quiff') [-2.8, -1.1, .7, 2.6].forEach((x, i) => g.sub(x, -2.5, 4.9 + .35 * (i % 2), { rx: -.55, ry: .15 }).se(0, 0, 0, 1.55, 2.2, 1.6, hair, 1, 1, 14, 8));
      else if (HS === 'fade') for (const x of [-2.2, 0, 2.2]) g.sub(x, -2.6, 4, { rx: -.2 }).se(0, 0, 0, 1.6, 1.8, 1, hair, 1, 1, 12, 8);
      else if (a.m && !a.hat) for (const x of [-2.6, -.4, 1.8]) g.sub(x, -3.1, 3.4, { ry: .35 }).se(0, 0, 0, 1.9, 1.3, 1.2, hair, 1, 1, 14, 8);
      if (a.hat) { const HT = fabric(col, 2.4); g.se(0, .5, 3.3, 5.95, 5.6, 5, HT, .85, 1, 28, 16); g.torus(0, .3, 3, 5.45, 1.05, fabric(shade(col, .35), 3)); g.ball(0, .5, 9, 1.9, fabric('#fdfaf4', 3), 16); } });
    /* face parts that change */
    const big = a.m ? 1 : 1.12; this.eO = part(g => { for (const s of [-1, 1]) { g.se(s * 1.95, -4.25, -.2, .92 * big, .5, 1.28 * big, INK, 1, 1, 16, 12); g.ball(s * 1.95 - .34, -4.78, .35, .36, WH, 8); g.ball(s * 1.95 + .34, -4.76, -.65, .18, WH, 6); if (!a.m) g.tube([[s * 1.35, -4.62, .95], [s * 2.2, -4.5, 1.12], [s * 3.15, -3.95, .8]], .13, INK); } });
    this.eC = part(g => { for (const s of [-1, 1]) g.tube([[s * 1.95 - 1.05, -4.42, -.25], [s * 1.95, -4.62, -.72], [s * 1.95 + 1.05, -4.42, -.25]], .2, INK); });
    const brow = (by, an) => part(g => { for (const s of [-1, 1]) g.tube([[s * 1.2, -4.45, by - an], [s * 2.1, -4.35, by + .2], [s * 3.1, -3.9, by - .15 + an]], .17, mat(shade(hc, -.35), .7)); }); this.bN = brow(2.3, .05); this.bA = brow(1.75, .5);
    this.mN = part(g => g.tube([[-1, -4.28, -2.25], [0, -4.38, -2.65], [1, -4.28, -2.25]], a.m ? .2 : .26, LIP)); this.mO = part(g => { g.se(0, -4.3, -2.55, .95, .42, .75, mat('#7a2c30', .5), 1, 1, 14, 8); g.se(0, -4.5, -2.9, .55, .3, .3, mat('#e8808a', .5), 1, 1, 10, 6); });
    if (a.gl === 'sun') { const m = new THREE.MeshBasicMaterial({ color: '#f09a48', transparent: true, opacity: .28, depthWrite: false }); for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20), m); o.rotation.x = PI / 2; o.position.set(s * 1.98, -5, -.15); h.add(o); } }
  }
  /* things in the hands: 'book', 'cup', 'phone' or nothing */
  hold(kind) { if (this.item === kind) return; this.item = kind; for (const k in this.items) this.items[k].visible = k === kind; if (!kind || this.items[kind]) return;
    this.items[kind] = make(b => { if (kind === 'cup' || kind === 'paper') { const pc = kind === 'paper'; b.lathe(0, 0, [[1.1, -1.6], [1.5, 1.9], [1.35, 1.9]], mat('#fbf7ee', .4)); b.cyl(0, 0, 1.6, 1.96, 1.35, mat(pc ? '#ffffff' : '#6e432a', .3)); b.lathe(0, 0, [[1.24, -.6], [1.44, .8]], mat(pc ? '#c08650' : '#e8414f', .7)); }
      else if (kind === 'book') { const CV = mat('#efbd4a', .5, { kind: 'leather', scale: 9 }), PG = mat('#fbf6ea', .8), q = b.sub(0, 0, 0, { rx: .42 }); for (const s of [-1, 1]) { const r = q.sub(0, 0, 0, { rz: -s * .2 }); r.box(Math.min(s * .1, s * 5.4), Math.max(s * .1, s * 5.4), -.35, .1, -3.6, 3.6, CV, .15); r.box(Math.min(s * .2, s * 5), Math.max(s * .2, s * 5), .1, .75, -3.3, 3.45, PG, .15); } q.cyl(0, -.2, -3.6, 3.6, .45, mat('#c8922e', .5)); q.sub(2.7, -.5, .3).se(0, 0, -.5, 1.1, .15, .85, mat('#8a5a18', .5), 1, 1, 10, 6); }
      else if (kind === 'pizza') { b.box(-6, 6, -6, 6, -.6, 1, mat('#e9cda0', .8), .2); b.cyl(0, 0, 1, 1.5, 4.6, mat('#f0b84a', .6)); for (const [x, y] of [[1, 2], [-2, 1], [2, -2], [-1, -2.4]]) b.cyl(x, y, 1.5, 1.7, .9, mat('#c8392e', .5)); } }); this.b.add(this.items[kind]); }
  wave(d = 1.8) { this.waveT = d; } setPose(p, legs = this.legs) { if (this.pose !== p) this.poseT = 0; this.pose = p; this.legs = legs; }
  place(x, y, z = 0, yaw = this.yawTo) { this.root.position.set(x, y, z); this.yaw = this.yawTo = yaw; return this; }
  headPos(v = new THREE.Vector3()) { return this.h.getWorldPosition(v); }
  update(dt, t) {
    this.poseT += dt; this.waveT -= dt; this.talkT -= dt; this.step += dt * (4 + this.speed * .16); const T = target(this, t, this.tgt), c = this.cur, k = 1 - Math.exp(-dt * (this.speed > 1 ? 22 : 11)); for (let i = 0; i < 39; i++) c[i] += (T[i] - c[i]) * k;
    let dy = (this.yawTo - this.yaw + PI) % (2 * PI); if (dy < 0) dy += 2 * PI; this.yaw += (dy - PI) * (1 - Math.exp(-dt * 7)); this.root.rotation.z = this.yaw;
    const br = Math.sin(t * 2.2 + this.ph), hip = c[0] + br * .06, le = c[1], cl = Math.cos(le), sl = Math.sin(le); this.b.position.z = hip; this.b.rotation.x = le;
    /* head follows what the person looks at */
    let hy = 0, hp = 0; if (this.look) { const p = this.root.position, hz = p.z + (hip + 15.5) * SCALE, dx = this.look.x - p.x, dyy = this.look.y - p.y, d = Math.hypot(dx, dyy); let a = Math.atan2(dx, -dyy) - this.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(a) < 1.9) { hy = clamp(a, -1.15, 1.15); hp = clamp(Math.atan2(this.look.z - hz, d), -.5, .5); } }
    const kk = 1 - Math.exp(-dt * 6); this.hy += (hy - this.hy) * kk; this.hp += (hp - this.hp) * kk; const talk = this.talkT > 0; this.h.rotation.set(c[2] * (this.look ? .2 : 1) - le * .75 - this.hp + (talk ? Math.sin(t * 7) * .04 : 0), 0, this.hy, 'ZXY'); 
    const bl = this.eyes === 'closed' || (t * .37 + this.ph) % 1 < .035; this.eO.visible = !bl; this.eC.visible = bl; this.mO.visible = this.pose === 'party' || (talk && Math.sin(t * 19) + Math.sin(t * 11.3) > -.3); this.mN.visible = !this.mO.visible; this.bA.visible = this.mood === 'angry'; this.bN.visible = !this.bA.visible;
    /* arms */
    for (let s = 0; s < 2; s++) { const S = s ? 1 : -1, hd = [c[33 + s * 3], c[34 + s * 3], c[35 + s * 3]], sh = [S * 3.7, .2, 7.9], d = Math.hypot(hd[0] - sh[0], hd[1] - sh[1], hd[2] - sh[2]), bu = Math.max(0, 7.6 - d) * .42, el = [(sh[0] + hd[0]) / 2 + S * (bu * .75 + .35), (sh[1] + hd[1]) / 2 + bu * .35, (sh[2] + hd[2]) / 2 - bu * .55], l = Math.hypot(el[0] - hd[0], el[1] - hd[1], el[2] - hd[2]) || 1, wr = el.map((v, i) => hd[i] + (v - hd[i]) / l * .7);
      this.limbs.set(s, [sh, el, wr].map(p => [p[0], p[1] * cl - p[2] * sl, p[1] * sl + p[2] * cl + hip]), [1.55, 1.4, 1.25]); this.hands[s].position.set(...hd); const o = 3 + s * 12; this.limbs.set(2 + s, [0, 3, 6, 9].map(q => [c[o + q], c[o + q + 1], c[o + q + 2]]), [1.9, 1.75, 1.6, 1.4]); this.feet[s].position.set(c[27 + s * 3], c[28 + s * 3], c[29 + s * 3]); }
    this.limbs.done();
    if (this.item) { const m = this.items[this.item], a = this.hands[0].position, b = this.hands[1].position; if (this.item === 'cup') m.position.set(b.x, b.y - .8, b.z); else m.position.set((a.x + b.x) / 2, Math.min(a.y, b.y) - .8, (a.z + b.z) / 2 + (this.item === 'book' ? 1.2 : .2)); }
  }
}
/* ---------- pets: head looks along +x ---------- */
export class Beast {
  constructor(B, T, o) { this.o = o; this.root = new THREE.Group(); this.root.scale.setScalar(o.sc || 1); this.yaw = this.yawTo = 0; this.state = o.first; this.speed = 0; this.step = 0; this.ph = rnd() * 6; this.S = {}; this.hop = 0;
    for (const k in o.states) { const d = o.states[k], g = new THREE.Group(), b = fabric(B, 1.6), tt = fabric(T, 1.6); g.add(make(m => { m.limb(d.body[0], d.body[1], b); if (d.belly) m.limb(d.belly[0], d.belly[1], tt); for (const u of d.stripes || []) m.torus(u[0], u[1], u[2], u[3], .42, fabric('#c4601c', 2), 'x', 20); }));
      const [x, y, z, r] = d.head, h = make(m => this.headGeo(m, r, b, tt, d, o)); h.position.set(x, y, z); g.add(h); const L = new Limbs([...d.legs.map(l => fabric(l[2], 1.6)), fabric(d.tail[2], 1.6)], 6, 8); g.add(L.mesh); g.visible = k === this.state; this.root.add(g); this.S[k] = { g, h, L, d }; } }
  headGeo(h, r, b, t, d, o) { const INK = mat('#17110f', .12), cat = o.kind === 'cat'; h.se(0, 0, 0, r, r * .95, r * .93, b); h.se(r * .82, 0, -r * .24, r * o.muzzle / 3, r * .52, r * .46, t); h.se(r * (.82 + o.muzzle / 3), 0, -r * .08, r * .2, r * .24, r * .17, cat ? mat('#f29aa6', .4) : INK, 1, 1, 12, 8);
    for (const s of [-1, 1]) { if (d.eye === 'shut') h.tube([[r * .8, s * r * .28, r * .12], [r * .92, s * r * .45, r * .03], [r * .76, s * r * .62, r * .12]], r * .05, INK); else { h.se(r * .8, s * r * .44, r * .2, r * .16, r * .15, r * .2, INK, 1, 1, 12, 8); h.ball(r * .94, s * r * .44 - r * .03, r * .28, r * .055, mat('#ffffff', .3, { emit: .6 }), 6); }
      const e = h.sub(-r * .05 + (o.hat ? r * .3 : 0), s * r * .66, r * .75), ec = fabric(o.ear, 1.6); if (o.kind === 'flop') e.sub(0, s * r * .15, -r * .15, { rx: -s * .5 }).se(0, 0, -r * .35, r * .32, r * .16, r * .62, ec); else { e.lathe(0, 0, [[r * .34, -r * .12], [r * .24, r * .28], [r * .04, r * .72]], ec, 12, .55); e.sub(r * .14, 0, 0).lathe(0, 0, [[r * .2, 0], [r * .02, r * .5]], fabric('#f2a9b0', 1.6), 10, .5); } }
    if (o.hat) { const k = h.sub(-r * .22, 0, r * .8, { ry: -.2, sc: .78 }); k.torus(0, 0, 0, r * .72, r * .22, fabric('#faf6ee', 3)); k.limb([[0, 0, .3], [0, 0, r * .8], [-r * .7, 0, r * 1.25], [-r * 1.15, 0, r * .95]], [r * .62, r * .45, r * .28, r * .12], fabric('#d2303f', 2)); k.ball(-r * 1.2, 0, r * .8, r * .24, fabric('#faf6ee', 3), 12); } }
  set(k) { if (this.state === k) return; this.S[this.state].g.visible = false; this.state = k; this.S[k].g.visible = true; }
  place(x, y, z = 0, yaw = this.yawTo) { this.root.position.set(x, y, z); this.yaw = this.yawTo = yaw; return this; }
  headPos(v = new THREE.Vector3()) { return this.S[this.state].h.getWorldPosition(v); }
  update(dt, t) { let dy = Math.atan2(Math.sin(this.yawTo - this.yaw), Math.cos(this.yawTo - this.yaw)); this.yaw += dy * (1 - Math.exp(-dt * 8)); this.root.rotation.z = this.yaw; this.hop = Math.max(0, this.hop - dt); this.step += dt * (6 + this.speed * .22);
    const { g, h, L, d } = this.S[this.state], run = this.speed > 1; g.position.z = (run ? Math.abs(Math.sin(this.step)) * .9 : 0) + Math.sin(this.hop * 9) ** 2 * this.hop * 6; let hy = 0, hp = 0; if (this.look && !run) { const p = this.root.position; hy = Math.atan2(this.look.y - p.y, this.look.x - p.x) - this.yaw; hy = Math.atan2(Math.sin(hy), Math.cos(hy)); hy = Math.abs(hy) < 2.2 ? clamp(hy, -1.1, 1.1) : 0; hp = d.eye === 'shut' ? 0 : -.22; }
    h.rotation.z += (hy - h.rotation.z) * (1 - Math.exp(-dt * 5)); h.rotation.y += (hp + Math.sin(t * 2 + this.ph) * .02 - h.rotation.y) * (1 - Math.exp(-dt * 5));
    d.legs.forEach(([p, r, , ph], i) => { let P = p; if (run && ph != null) { const a = this.step + ph, sw = Math.sin(a) * (this.o.stride || 3), up = Math.max(0, Math.cos(a)) * 1.6; P = p.map((q, j) => [q[0] + sw * j / (p.length - 1), q[1], q[2] + up * j / (p.length - 1)]); } else if (d.anim === 'paw' && i === 0) P = p.map((q, j) => [q[0], q[1], q[2] + Math.sin(t * 7) * j * .8]); else if (d.anim === 'belly') P = p.map((q, j) => [q[0] + Math.sin(t * 9 + i) * j * .5, q[1], q[2]]); L.set(i, P, r); });
    const wag = Math.sin(t * (this.happy > t ? 16 : this.o.wag || 5) + this.ph) * (this.happy > t ? 2.2 : this.o.wagA ?? 1); L.set(d.legs.length, d.tail[0].map((q, j) => [q[0], q[1] + wag * j, q[2]]), d.tail[1]); L.done(); }
}
const leg = (x, s, w, z, r, c, ph) => [[[x, s * w, z], [x - .2, s * w, z * .5], [x, s * w, r * .9]], [r * 1.25, r, r * .95], c, ph], S2 = [-1, 1];
export const shepherd = () => { const B = '#4a362c', T = '#cf8f4e', sit = paw => ({ body: [[[-5, 0, 5.4], [-2, 0, 10], [2.4, 0, 15.4]], [5.2, 5, 4]], belly: [[[3.2, 0, 10], [4.4, 0, 15.4]], [3.1, 3]], head: [5.6, 0, 21.6, 4.9], anim: paw ? 'paw' : '',
    legs: [paw ? [[[3.6, -2.4, 12.5], [7.4, -3, 11.2], [11, -3.2, 13.4]], [1.9, 1.5, 1.6], T] : [[[3.6, -2.4, 12], [5, -2.4, 6.4], [5.4, -2.4, 1.4]], [1.9, 1.5, 1.45], T], [[[3.6, 2.4, 12], [5, 2.4, 6.4], [5.4, 2.4, 1.4]], [1.9, 1.5, 1.45], T], ...S2.map(s => [[[-4, s * 4, 5.4], [0, s * 4.6, 3], [1.8, s * 4.4, 1.3]], [3.3, 2.1, 1.4], T])], tail: [[[-9, 0, 2], [-14, 0, 1.8], [-17, 0, 2.8]], [1.7, 1.9, .7], B] });
  return new Beast(B, T, { kind: 'up', ear: '#33251e', hat: true, muzzle: 2.7, sc: .95, first: 'sit', stride: 4.6, wag: 7, states: { sit: sit(false), paw: sit(true),
    run: { body: [[[-10, 0, 11], [0, 0, 11.4], [9, 0, 12]], [3.9, 4.1, 4.4]], belly: [[[-7, 0, 9.4], [8, 0, 10]], [3.3, 3.7]], head: [15, 0, 17.5, 4.5], legs: [leg(-10, -1, 2, 9, 1.35, T, 0), leg(-10, 1, 2, 9, 1.35, T, .6), leg(9, -1, 2, 9, 1.35, T, 3.1), leg(9, 1, 2, 9, 1.35, T, 3.7)], tail: [[[-13, 0, 12], [-18, 0, 13], [-21, 0, 11]], [1.5, 1.8, .7], B] },
    belly: { body: [[[-9, 0, 5], [0, 0, 5.4], [8, 0, 5]], [4.4, 4.8, 4]], belly: [[[-7, 0, 7], [6, 0, 7]], [3.8, 3.8]], head: [13.5, -1, 5.6, 4.2], anim: 'belly', legs: [-7, 6].flatMap(x => S2.map(s => [[[x, s * 2, 7.5], [x + .6, s * 2.4, 11.5], [x + 1.8, s * 2.2, 13.4]], [1.7, 1.3, 1.2], T])), tail: [[[-12, 0, 4], [-15, 0, 2.6], [-18, 0, 2]], [1.6, 1.3, .8], B] } } }); };
export const puppy = () => { const B = '#e3ac68'; return new Beast(B, '#f6dcb4', { kind: 'flop', ear: '#b57a3e', muzzle: 2.2, sc: 1.05, first: 'run', stride: 2.8, wag: 14, wagA: .9, states: {
    run: { body: [[[-5, 0, 6], [4.4, 0, 6.4]], [2.4, 2.6]], belly: [[[-3, 0, 5], [4, 0, 5.2]], [1.9, 2]], head: [8, 0, 10, 3.3], legs: [leg(-5, -1, 1.2, 5, .95, B, 0), leg(-5, 1, 1.2, 5, .95, B, .7), leg(4.6, -1, 1.2, 5, .95, B, 3.1), leg(4.6, 1, 1.2, 5, .95, B, 3.8)], tail: [[[-7, 0, 7], [-9.4, 0, 10], [-9, 0, 11.6]], [.9, .8, .4], B] },
    sit: { body: [[[-3.4, 0, 3], [0, 0, 6.4]], [3, 2.5]], belly: [[[1.4, 0, 4], [2, 0, 6.6]], [1.7, 1.6]], head: [3, 0, 10.6, 3.3], legs: [...S2.map(s => [[[1.6, s * 1.3, 5], [2, s * 1.3, 3], [2.4, s * 1.3, 1]], [1.1, 1, .95], B]), ...S2.map(s => [[[-3, s * 2.2, 2.4], [-1.6, s * 2.4, 1.6], [-.4, s * 2.4, .9]], [1.6, 1.2, .95], B])], tail: [[[-6, 0, 1.6], [-7.6, 0, 2], [-9, 0, 2.6]], [.9, .7, .4], B] } } }); };
export const kitty = () => { const B = '#f09544', W = '#fff6e8', T = [[[-7, 0, 7], [-9, 0, 10], [-8.4, 0, 13.4]], [.85, .8, .5], B], loaf = eye => ({ eye, body: [[[-5, 0, 3.2], [3.4, 0, 3.2]], [3.5, 3.3]], head: [6.2, -1, 6.2, 3.3], legs: [[[[4.4, -2.6, .9], [5.4, -2.6, .9], [6.4, -2.6, .9]], [.9, .9, .9], W]], tail: [[[-7, -1, 1.4], [-5, -3.8, 1], [0, -4.2, 1]], [1.1, 1, .7], B], stripes: [[-4.6, 0, 3.2, 3.35], [-2, 0, 3.2, 3.4], [.6, 0, 3.2, 3.3]] });
  return new Beast(B, W, { kind: 'cat', ear: B, muzzle: 1.5, sc: 1, first: 'loaf', stride: 2.4, wag: 2.4, wagA: .3, states: { loaf: loaf('shut'), watch: loaf('open'),
    stand: { body: [[[-5, 0, 6], [4.6, 0, 6.2]], [2.5, 2.6]], belly: [[[-1, 0, 5], [4, 0, 5]], [2, 2.1]], head: [8, -.4, 10.4, 3.15], legs: [leg(-5, -1, 1.3, 5, .9, B, 0), leg(-5, 1, 1.3, 5, .9, B, .6), leg(4.6, -1, 1.3, 5, .9, B, 3), leg(4.6, 1, 1.3, 5, .9, B, 3.6)], tail: T, stripes: [[-4, 0, 6, 2.65], [-1.4, 0, 6.05, 2.65], [1.2, 0, 6.1, 2.65]] },
    butt: { eye: 'shut', body: [[[-4.6, 0, 7.4], [0, 0, 5.4], [4, 0, 3.6]], [3, 2.6, 2.4]], head: [7.8, -.4, 6, 3.1], legs: [...S2.map(s => [[[-5, s * 1.5, 6], [-4.9, s * 1.5, 3], [-4.8, s * 1.5, 1]], [1.6, 1.1, .95], B]), ...S2.map(s => [[[4.6, s * 1.5, 2.6], [6.4, s * 1.6, 1.6], [8.4, s * 1.7, .9]], [1.1, 1, .9], W])], tail: [[[-6.6, 0, 9.4], [-7.4, 0, 13], [-6.6, 0, 17]], [.9, .8, .55], B], stripes: [[-4.4, 0, 7.3, 3.05], [-2, 0, 6.3, 2.85]] } } }); };
export const snowman = () => make(g => { const SN = mat('#f7faff', .75, { kind: 'noise', scale: 2.5, c2: '#dfe8f8', bump: .3 }), K = mat('#1c1a20', .35), RD = fabric('#d2303f', 2), W = mat('#6a4426', .8);
  g.se(0, 0, 6.4, 8, 7.4, 6.8, SN); g.ball(0, 0, 16.4, 5.6, SN, 24); g.ball(0, 0, 24.6, 4.6, SN, 24); for (const s of S2) g.ball(s * 1.6, -4.2, 25.6, .62, K, 10); g.limb([[0, -4.4, 24.4], [.9, -8, 24]], [.85, .15], mat('#f28a2a', .5)); for (const x of [-1.6, -.8, 0, .8, 1.6]) g.ball(x, -4.5 + Math.abs(x) * .12, 22.9 + x * x * .12, .3, K, 6); for (const z of [14.6, 17.4]) g.ball(0, -5.5 + (z - 16) * .05, z, .6, K, 8);
  g.torus(0, 0, 21, 3.9, 1.1, RD); g.limb([[2.4, -3.6, 20.6], [3.2, -5.2, 16]], [1, 1.2], RD); g.cyl(0, 0, 28, 28.7, 5.4, K); g.cyl(0, 0, 28.7, 34.6, 3.7, K); g.cyl(0, 0, 28.8, 30.2, 3.85, RD); g.tube([[-5, 0, 17], [-11, 0, 15]], .5, W); g.tube([[5, 0, 17.5], [9.4, -1, 21], [11.5, -1, 25]], .5, W); });
