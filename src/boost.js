/* The nitro bottle BOOST under the shelf with the toy cars. E: the valve is turned on and Anna's track «PawChamp BOOST» starts (audio/pawchamp-boost.mp3, 71 s):
   it hisses, frosts over and shakes, the needle climbs to the red. At the drop (23.2 s): bang, a blue flame, the three cars start, everybody dances and the room
   pulses with the bass (boost-beat.js). It cannot be turned off: E again finds the valve jammed. F: a knock. The whole scene follows the time of the song, so it can also begin in the middle. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { canvasTex, glow } from './fx.js';
import { moving } from './render.js';
import { BASS } from './boost-beat.js';
import { SND } from './audio.js';
import { floorOf } from './nav.js';
import { MP } from './multi/hook.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, S2 = [-1, 1], cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), to = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-dt * rate));
const SONG = 'audio/pawchamp-boost.mp3', LONG = 70.9, DROP = 23.2;
const X = 123.5, Y = -41, R = 3.4, NOZ = V(119.6, -41, 23.4), DIR = V(-.62, 0, .785).normalize(), TOP = V(X, Y, 27);
const KNOCK = ['Дзень! Повний по вінця 😎', 'Не стукай, він нервовий 💥', 'Бом-м… там щось булькає 🫧', 'PawChamp BOOST. Тримайся 🤘'];
const JAM = ['Заїло! Тепер тільки до кінця 😈', 'BOOST не вимикається 🤘', 'Крути не крути, гратиме 🔥'];
/* who says what and when: [second of the song, names in the order of choice, words] */
const TALK = [[5, ['Ave', 'April', 'Ashlyn', 'Daimon', 'Teresa', 'Lisa'], 'Що це шипить? 👀'], [24.6, ['Daimon', 'April', 'Lisa'], 'Це що, НІТРО?! 🔥'], [29, ['Teresa', 'Lisa', 'Ave'], 'Мої вуха! Ще гучніше! 🙉'], [39, ['Ashlyn', 'Ave', 'April'], 'Жорсткий буст 🤘']];
/* the dial: 0 at the lower left, the red at the right; the needle turns from DIAL0 by DIALW */
const DIAL0 = 2.36, DIALW = 4.72;

const flat = (w, h, fn) => { const t = canvasTex(w, h, fn); if (document.fonts) document.fonts.load('700 40px Rubik').then(() => { const c = t.userData.c; c.getContext('2d').clearRect(0, 0, w, h); fn(c.getContext('2d'), w, h); t.needsUpdate = true; }, () => { }); return t; };
/* a band round the bottle, its middle looks into the room (−x) */
const band = (r, z0, z1, arc, m) => { const g = new THREE.CylinderGeometry(r, r, z1 - z0, 36, 1, true, -PI / 2 - arc / 2, arc).rotateX(PI / 2); const o = new THREE.Mesh(g, m); o.position.z = (z0 + z1) / 2; return o; };
const label = (x, w, h) => { const bg = x.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#0d0f2e'); bg.addColorStop(1, '#241047'); x.fillStyle = bg; x.fillRect(0, 0, w, h);
  x.fillStyle = '#ffd166'; x.fillRect(0, 0, w, 9); x.fillRect(0, h - 9, w, 9);
  const tongue = (cx, hh, ww, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(cx - ww, h - 9); x.quadraticCurveTo(cx - ww, h - 9 - hh * .55, cx + ww * .5, h - 9 - hh); x.quadraticCurveTo(cx + ww * .1, h - 9 - hh * .5, cx + ww, h - 9 - hh * .4); x.quadraticCurveTo(cx + ww * 1.1, h - 30, cx + ww * .6, h - 9); x.fill(); };
  for (let i = 0; i < 9; i++) { const cx = 26 + i * (w - 52) / 8, k = i % 2 ? .75 : 1; tongue(cx, 92 * k, 24, '#ff5a1f'); tongue(cx + 3, 58 * k, 15, '#ffab2e'); tongue(cx + 4, 30 * k, 8, '#fff1a8'); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.font = '700 34px Rubik,sans-serif'; x.fillStyle = '#ffd166'; x.fillText('PawChamp', w / 2, 41);
  x.font = 'italic 700 92px Rubik,sans-serif'; x.lineWidth = 14; x.strokeStyle = '#090716'; x.strokeText('BOOST', w / 2, 117, 222); x.fillStyle = '#ffffff'; x.fillText('BOOST', w / 2, 117, 222); };
const dial = (x, w) => { const c = w / 2; x.fillStyle = '#f7f3e8'; x.beginPath(); x.arc(c, c, c, 0, 7); x.fill(); const at = k => -PI / 2 - DIAL0 + DIALW * k; x.lineWidth = 13;
  for (const [a, b, col] of [[0, .55, '#3aa860'], [.55, .76, '#f0b42a'], [.76, 1, '#e0303c']]) { x.strokeStyle = col; x.beginPath(); x.arc(c, c, c - 14, at(a), at(b)); x.stroke(); }
  x.strokeStyle = '#2a2338'; x.lineWidth = 4; for (let i = 0; i <= 10; i++) { const a = at(i / 10); x.beginPath(); x.moveTo(c + Math.cos(a) * (c - 24), c + Math.sin(a) * (c - 24)); x.lineTo(c + Math.cos(a) * (c - 36), c + Math.sin(a) * (c - 36)); x.stroke(); }
  x.fillStyle = '#2a2338'; x.font = '700 19px Rubik,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NITRO', c, c + 27); };
const frostTex = (x, w, h) => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(225,242,255,.7)'); g.addColorStop(.3, 'rgba(215,236,255,.25)'); g.addColorStop(.65, 'rgba(215,236,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 650; i++) { const y = r() ** 2.6 * h * .8, a = r() * w; x.fillStyle = `rgba(245,252,255,${(.25 + r() * .65) * (1 - y / h)})`; x.beginPath(); x.arc(a, y, .7 + r() * 2.4, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.2; for (let i = 0; i < 34; i++) { const a = r() * w, y = r() * h * .45; for (let k = 0; k < 3; k++) { const q = k * PI / 3 + r() * .3, l = 3 + r() * 6; x.beginPath(); x.moveTo(a - Math.cos(q) * l, y - Math.sin(q) * l); x.lineTo(a + Math.cos(q) * l, y + Math.sin(q) * l); x.stroke(); } } };

/* one tongue of flame: a tube along z from 0 to 1, shaped and coloured in the shader */
const flameGeo = () => new THREE.CylinderGeometry(1, 1, 1, 20, 24, true).rotateX(PI / 2).translate(0, 0, .5);
const flameMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, k: { value: 0 }, hot: { value: 0 } },
  vertexShader: `uniform float t;varying float u,soft;void main(){u=position.z;float a=atan(position.y,position.x);float r=mix(.34,1.,smoothstep(0.,.28,u))*(1.-smoothstep(.3,1.,u)*.97);
    r*=1.+u*(.22*sin(a*3.+t*21.-u*15.)+.14*sin(a*5.-t*17.-u*9.))+.07*sin(t*31.-u*27.);
    vec3 p=vec3(cos(a)*r,sin(a)*r,u);vec4 v=modelViewMatrix*vec4(p,1.);soft=abs(dot(normalize(normalMatrix*vec3(cos(a),sin(a),0.)),normalize(-v.xyz)));gl_Position=projectionMatrix*v;}`,
  fragmentShader: `uniform float t,k,hot;varying float u,soft;void main(){vec3 c=mix(vec3(.55,.9,1.),vec3(.05,.22,1.),smoothstep(.02,.45,u));c=mix(c,vec3(.5,.06,.95),smoothstep(.45,.88,u));
    c+=vec3(.55,.65,1.)*pow(max(0.,sin(u*30.-t*19.)),5.)*(1.-u)*.55;c*=1.+hot*(1.-u);
    float a=pow(soft,1.5)*(1.-smoothstep(.62,1.,u))*k;gl_FragColor=vec4(c,a);
    #include <colorspace_fragment>
    }` });

/* cold white steam: a fixed pool of soft points, one draw call */
class Steam {
  constructor(n, px) { Object.assign(this, { n, i: 0, live: 0, P: new Float32Array(n * 3), D: new Float32Array(n * 2), W: new Float32Array(n * 3), A: new Float32Array(n).fill(9), L: new Float32Array(n).fill(1), B: new Float32Array(n) });
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('d', new THREE.BufferAttribute(this.D, 2));
    this.o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { px }, vertexShader: 'attribute vec2 d;uniform float px;varying float a;void main(){a=d.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=a<.004?0.:clamp(px*d.x/-p.z,1.,220.);}',
      fragmentShader: 'varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.86,.93,1.,a*.8*smoothstep(1.,.1,r));\n#include <colorspace_fragment>\n}' })); this.o.frustumCulled = false; this.o.visible = false; }
  puff(p, dir, speed, spread, life, size) { const i = this.i = (this.i + 1) % this.n, rnd = () => (Math.random() - .5) * 2; this.P[i * 3] = p.x; this.P[i * 3 + 1] = p.y; this.P[i * 3 + 2] = p.z;
    this.W[i * 3] = dir.x * speed + rnd() * spread; this.W[i * 3 + 1] = dir.y * speed + rnd() * spread; this.W[i * 3 + 2] = dir.z * speed + rnd() * spread; this.A[i] = 0; this.L[i] = life * (.75 + Math.random() * .5); this.B[i] = size; this.o.visible = true; this.live = 1; }
  tick(dt) { if (!this.live) return; let live = 0; const { P, W, A, L, D, B } = this, slow = Math.exp(-dt * 2.4);
    for (let i = 0; i < this.n; i++) { const j = i * 3; if (A[i] >= L[i]) { D[i * 2 + 1] = 0; continue; } A[i] += dt; const u = Math.min(1, A[i] / L[i]); for (let k = 0; k < 3; k++) { W[j + k] *= slow; P[j + k] += W[j + k] * dt; } W[j + 2] -= dt * 3; if (P[j] > 128.5) P[j] = 128.5; if (P[j + 2] < 1) P[j + 2] = 1; if (P[j + 2] > 41.5) P[j + 2] = 41.5; D[i * 2] = B[i] * (.35 + u * 1.3); D[i * 2 + 1] = .5 * Math.min(1, u * 9) * (1 - u); live++; }
    this.g.attributes.position.needsUpdate = this.g.attributes.d.needsUpdate = true; this.live = live; this.o.visible = !!live; }
}

export class Boost {
  constructor(C, race) {
    this.C = C; const { scene, hit, st } = C; Object.assign(this, { race, on: false, s: 0, b: 0, pulse: 0, last: -9, beat: 0, k: 0, fire: 0, needle: 0, wheelA: 0, frost: 0, kick: 0, hiss: 0, emit: 0, told: 0, n: 0, j: 0, asked: 0, server: null, a: null, bang: -9 }); st.boostK = 0;
    const floor = C.floorZ(X, Y), BLUE = mat('#1d63e0', .2, { metal: .35, emit: .2 }), DEEP = mat('#12367f', .35, { metal: .3, emit: .15 }), BRASS = mat('#d3a84a', .28, { metal: .8, emit: .16 }), STEEL = mat('#c3c8d4', .25, { metal: .75, emit: .1 }), BLACK = mat('#1b1822', .55);
    const root = new THREE.Group(); root.name = 'балон нітро'; root.position.set(X, Y, floor); scene.add(root);
    /* what never moves: the two clamps with their plates on the wall */
    const wallX = 130 - X; const clamps = moving(make(q => { for (const z of [3.6, 15.6]) { q.lathe(0, 0, [[R + .02, z - .55], [R + .2, z - .45], [R + .2, z + .45], [R + .02, z + .55]], STEEL, 32); q.box(R - .1, wallX, -.8, .8, z - .45, z + .45, STEEL, .2); q.box(wallX - .6, wallX, -2.1, 2.1, z - 1, z + 1, BLACK, .25); for (const s of S2) q.ball(wallX - .65, s * 1.45, z, .3, STEEL, 8); q.ball(-R - .2, 1.1, z, .34, BRASS, 8); } })); root.add(clamps);
    /* the bottle itself shakes as one */
    const body = this.body = new THREE.Group(); root.add(body);
    body.add(moving(make(q => { q.lathe(0, 0, [[2.7, 0], [3.25, .25], [R, .9], [R, 1.6]], BLACK, 32); q.lathe(0, 0, [[R, 1.6], [R, 15.8], [3.25, 17.2], [2.8, 18.4], [2.05, 19.35], [1.15, 19.9], [1.05, 20.2]], BLUE, 32); q.torus(0, 0, 16.55, R - .02, .13, DEEP, 'z', 32);
      q.cyl(0, 0, 19.8, 20.5, 1.25, STEEL); q.box(-1.15, 1.15, -1.05, 1.05, 20.4, 22.3, BRASS, .4); q.cyl(0, 0, 22.2, 23.3, .42, STEEL);
      /* the nozzle: a braided collar and a short horn looking up into the room */
      const nz = -X + NOZ.x; q.limb([[-.9, 0, 21.3], [-2.3, 0, 21.5], [nz + DIR.x * -1.6, 0, NOZ.z - floor + DIR.z * -1.6]], .52, BRASS); const horn = q.sub(nz + DIR.x * -1.9, 0, NOZ.z - floor + DIR.z * -1.9, { ry: Math.atan2(DIR.x, DIR.z) }); horn.lathe(0, 0, [[.6, 0], [.66, .5], [.78, 1.2], [1.2, 2.05]], BRASS, 20); horn.torus(0, 0, 2.05, 1.18, .14, BRASS); horn.cyl(0, 0, 1.75, 1.95, .95, BLACK);
      /* the gauge on its stem, to the side of the valve */
      q.limb([[0, -.9, 21.3], [-1.1, -2.5, 21.6]], .34, BRASS); const gz = q.sub(-1.45, -3, 21.8, { ry: -PI / 2 }); gz.lathe(0, 0, [[1.6, -.9], [1.9, -.5], [1.9, .15], [1.7, .3]], BRASS, 28); gz.torus(0, 0, .3, 1.74, .15, STEEL, 'z', 28); })));
    const tag = band(R + .04, 5, 14.4, PI * 1.12, new THREE.MeshBasicMaterial({ map: flat(384, 190, label), color: '#d6d2e4' })); body.add(tag);
    this.ice = band(R + .09, 12.8, 17.4, PI * 2, new THREE.MeshBasicMaterial({ map: canvasTex(256, 128, frostTex), transparent: true, opacity: 0, depthWrite: false })); this.ice.visible = false; body.add(this.ice);
    /* the dial looks into the room, the needle turns on it */
    const g = new THREE.Group(); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, -1, 0), V(0, 0, 1), V(-1, 0, 0))); g.position.set(-1.45 - .34, -3, 21.8); body.add(g);
    g.add(new THREE.Mesh(new THREE.CircleGeometry(1.66, 32), new THREE.MeshBasicMaterial({ map: flat(160, 160, dial), color: '#d9d5e0' })));
    this.hand = new THREE.Mesh(new THREE.ShapeGeometry([new THREE.Shape([[-.14, -.3], [.14, -.3], [.02, 1.35], [-.02, 1.35]].map(p => new THREE.Vector2(...p))), new THREE.Shape().absarc(0, 0, .22, 0, 2 * PI)]), new THREE.MeshBasicMaterial({ color: '#b3121e' })); this.hand.position.z = .03; this.hand.rotation.z = DIAL0; g.add(this.hand);
    /* the handwheel on top */
    this.wheel = moving(make(q => { q.torus(0, 0, 0, 1.75, .34, BRASS, 'z', 28); for (let i = 0; i < 3; i++) { const a = i / 3 * 2 * PI; q.limb([[0, 0, -.1], [Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0]], .2, BRASS); } q.se(0, 0, .1, .55, .55, .5, mat('#d9303f', .3, { emit: .25 }), 1, 1, 12, 8); })); this.wheel.position.set(0, 0, 23.6); body.add(this.wheel);
    const blob = C.blob(6.5); blob.position.set(X, Y, floor + .15);
    /* flame, steam and light; all hidden while the valve is shut */
    const fx = this.flame = new THREE.Group(); fx.position.copy(NOZ); fx.quaternion.setFromUnitVectors(V(0, 0, 1), DIR); fx.visible = false; scene.add(fx); const geo = flameGeo(); this.tongues = [0, 1].map(() => { const m = new THREE.Mesh(geo, flameMat()); m.frustumCulled = false; fx.add(m); return m; });
    this.glows = [glow('#4f7bff', 11, 0), glow('#8a3cff', 36, 0)]; this.glows[0].position.copy(NOZ).addScaledVector(DIR, 4); this.glows[1].position.copy(NOZ).addScaledVector(DIR, 9); for (const s of this.glows) { s.visible = false; scene.add(s); }
    this.steam = new Steam(90, C.px); scene.add(this.steam.o);
    /* nobody walks through the bottle, nor through the flame while it burns */
    C.solidDisc(X, Y, 3.9); this.hot = C.solidBox(107, 127, -44, -38); this.hot.off = true;
    const say = this.say = C.note('boost', TOP.x, TOP.y, TOP.z);
    hit({ box: [118.5, 127.5, -46, -37, 0, 26], name: 'Балон нітро BOOST', reach: 95, e: () => this.on ? ['закрутити вентиль', () => this.jam()] : ['відкрутити вентиль', () => this.start()], f: ['постукати по балону', () => { this.kick = 1; C.tone(1180, .5, 'sine', .1); C.tone(2390, .3, 'sine', .05); C.tone(590, .25, 'triangle', .07); say(KNOCK[this.n++ % KNOCK.length]); }] });
  }
  /* The sound is its own, not the tape of audio.js: Anna wants this track, and only this one, to play to its end for everybody, whatever is pressed.
     So nothing here stops it; the other music is silent meanwhile. clock: where the song is by the room's clock (the game together), else by the sound itself */
  begin(clock = null) { const s = clock ? clock() : 0; if (s >= LONG) return; this.server = clock; this.asked = 0; if (this.on) return;
    if (!this.a) this.a = new Audio(SONG); const a = this.a; a.muted = !SND.on; a.volume = this.loud(); this.fixed = -9; this.fixes = 0; this.seek(s); a.play().catch(() => { }); this.join(s); if (s < 2) this.say('Пшшшш… 💨', 2); }
  seek(s) { const a = this.a, go = () => { a.currentTime = Math.max(0, this.server ? this.server() : s); }; a.readyState ? go() : a.addEventListener('loadedmetadata', go, { once: true }); }
  clock() { const a = this.a; return this.server ? this.server() : !a.paused && a.currentTime > 0 ? a.currentTime : null; }
  /* never quite silent: on the other floors, on the roof and outside it is a far-away thump */
  loud() { const { me } = this.C, f = floorOf(me.x, me.y); return f === 0 ? Math.max(.22, Math.min(1, 1.12 - Math.hypot(me.x - X, me.y - Y) / 340)) : f === 1 ? .24 : f === -1 ? .2 : .14; }
  sound(dt) { const { C, a } = this, T = C.T(); a.muted = !SND.on; a.volume = to(a.volume, this.loud(), 5, dt); if (SND.music) C.stopMusic(); if (C.tape()) C.stopTape();
    if (a.paused && !a.ended && T - this.fixed > 1) { this.fixed = T; a.play().catch(() => { }); }                                     // a phone or the browser has paused it
    if (this.server && a.readyState > 2 && this.fixes < 4 && T - this.fixed > 2 && Math.abs(a.currentTime - this.s) > .25) { this.fixed = T; this.fixes++; this.seek(this.s); } }

  near() { const me = this.C.me; return me.x > -134 && me.x < 134 && me.y > -290 && me.y < 5; }
  /* together: the room answers everybody at once; no answer in a second, then only here */
  start() { const { C } = this; C.sfx.click(); if (this.asked) return; if (MULTI && MP.boost()) this.asked = C.T(); else this.begin(); }
  join(s) { this.on = true; this.s = s; this.told = 0; this.fired = false; this.hiss = 0; this.beat = 0; this.pulse = 0; this.last = -9; }
  jam() { const { C } = this; this.kick = 1; C.sfx.creak(); this.say(JAM[this.j++ % JAM.length], 2); }
  end() { this.on = false; this.server = null; this.hot.off = true; }
  finish() { this.a.pause(); this.end(); this.puffs(26, 34, 9); if (this.near()) this.C.noise2(.7, .14, 'highpass', 2600, .7); this.say('Нітро скінчилось 💨', 3); }
  puffs(n, speed, spread) { for (let i = 0; i < n; i++) this.steam.puff(NOZ, DIR, speed * (.4 + Math.random() * .6), spread, 1.1, 5); }
  /* the drop. late: the song was picked up a while after it, so without the bang */
  drop(late) { const { C, race } = this; this.fired = true; this.last = C.T(); this.beat = 1;
    if (!late) { this.bang = C.T(); this.puffs(34, 46, 13); C.FX.burst(V(NOZ.x - 4, NOZ.y, NOZ.z + 8), ['💥', '🔥', '✨', '⚡'], 14); if (this.near()) { C.shake(4.5); C.noise2(.6, .35, 'lowpass', 320, .8); C.noise2(.9, .16, 'bandpass', 900, .6); } this.say('БАБАХ! 💥', 1.6); }
    if (this.s < DROP + 4 && !(race.left || race.dir || race.cars.some(c => c.st === 'run'))) race.start(3, race.say); }
  tick(dt) { const { C } = this, T = C.T(), here = this.near();
    if (this.asked && T - this.asked > 1) this.begin();
    if (this.on) { this.s += dt; const a = this.clock(); if (a != null && Math.abs(a - this.s) > .1) this.s = a; if (this.s >= LONG || this.a.ended) this.finish(); else this.sound(dt); }
    const on = this.on, s = this.s, after = on && s >= DROP, p = on ? cl(s / DROP) : 0;
    if (on) { if (after && !this.fired) this.drop(s > DROP + 1);
      TALK.forEach(([t, names, words], i) => { if (this.told & 1 << i || s < t || s > t + 3) return; this.told |= 1 << i; const who = names.find(n => C.P[n] && C.P[n].root.visible); if (who) C.say(who, words); });
      if (after && s < LONG - .6) C.party(.4);
      if (!after && here && (this.hiss -= dt) <= 0) { this.hiss = .42; C.noise2(.55, .025 + .06 * p, 'highpass', 2600 + 2600 * p, .7); }
      for (this.emit += dt * (after ? 7 : 5 + 26 * p * p + (s < 1 ? 30 : 0)); this.emit >= 1; this.emit--) this.steam.puff(NOZ, DIR, 9 + 14 * p, 3, 1.3, 1.8 + 1.5 * p); }
    /* the bass: quickly up, slowly down. The light takes a new pulse not more often than three times a second, never a strobe */
    const v = after ? +(BASS[s * 20 | 0] || 0) / 9 : 0; this.b = to(this.b, v, v > this.b ? 30 : 6, dt);
    if (v > .45 && T - this.last >= .34) { this.last = T; this.beat = v; } this.beat *= Math.exp(-dt * 3.4); this.pulse = to(this.pulse, this.beat, 14, dt);
    this.fire = to(this.fire, after ? 1 : 0, after ? 14 : 4, dt); if (!after && this.fire < .01) this.fire = 0;
    const F = this.fire, boom = Math.max(0, 1 - (T - this.bang) / .7);
    this.hot.off = !(after && F > .3);
    this.flame.visible = F > 0; if (F) { const len = F * (15 + 7 * this.b + 4 * boom), w = F * (2.3 + .9 * this.b + .8 * boom); this.tongues.forEach((m, i) => { const u = m.material.uniforms; u.t.value = T + i * 1.7; u.k.value = F * (i ? .95 : .55 + .25 * this.pulse); u.hot.value = i ? 1.1 + this.pulse : .2; m.scale.set(w * (i ? .46 : 1), w * (i ? .46 : 1), len * (i ? .6 : 1)); }); }
    this.glows.forEach((g, i) => { g.visible = F > 0; if (F) g.material.opacity = F * (i ? .12 + .26 * this.pulse + .2 * boom : .4 + .3 * this.pulse); });
    const inHouse = C.me.x > -134 && C.me.x < 340 && C.me.y > -290 && C.me.y < 5; C.st.boostK = inHouse && F ? F * cl(.3 + .7 * this.pulse + .3 * boom) : 0;
    /* needle, wheel, frost, trembling */
    this.needle = to(this.needle, on ? (after ? .9 + .08 * this.b : .9 * p) : 0, on ? 9 : 2.5, dt); this.hand.rotation.z = DIAL0 - DIALW * (this.needle + (on ? Math.sin(T * 34) * .006 * (p + this.b) : 0));
    this.wheelA = to(this.wheelA, on ? 10 : 0, 2.6, dt); this.wheel.rotation.z = this.wheelA;
    this.frost = cl(this.frost + (on ? dt / 14 : -dt / 5)); this.ice.visible = this.frost > 0; this.ice.material.opacity = this.frost;
    this.kick = Math.max(0, this.kick - dt * 2.5); const amp = (on ? (after ? .07 + .2 * this.b : .2 * p * p) : 0) + this.kick * .14;
    this.body.position.set(Math.sin(T * 67) * amp, Math.sin(T * 53 + 2) * amp, 0); this.body.rotation.set(Math.sin(T * 47) * amp * .05, Math.sin(T * 59 + 1) * amp * .05, 0);
    this.steam.tick(dt); }
}
