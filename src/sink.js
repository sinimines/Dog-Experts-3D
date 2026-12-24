/* The kitchen sink: a deep ceramic bowl, water that runs into it, rises, and goes down the drain.
   In the baked room the cupboard under the worktop has a lid, and the lid closes the bowl a finger below the edge. Here the lid is cut open and a deep bowl,
   lit live like Lisa's suitcase, stands in the opening. If the room is ever baked again without that lid, nothing is found to cut and all of this still fits.
   The water itself is the class Water: the basin in the bathroom (src/bath.js) runs on the same one. */
import * as THREE from 'three';
import { mat, LITMAT, KLIGHT } from './mesh.js';
const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, pick = a => a[Math.floor(Math.random() * a.length)];
const X = -290, Y = -53.1, TAPY = -53, SPOUT = 23.1, RIM = 15.27, FLOOR = 8, FULL = 12.7;                      // the worktop is at 15.4, the end of the tap at 23.2
const TOP = [7.6, 3.28, 1.3], LOW = [6.9, 2.7, 1.5];                                                            // half width, half depth, radius of the corners: at the rim and at the bottom
const FILL = 6.5, WAIT = 1.5, DRAIN = 4.2;                                                                      // seconds
/* the usual live light, but gathered just above the worktop: the room keeps no light inside the cupboard, and there the bowl would be black. The deeper, the darker, like the lining of the suitcase */
// Рядки шейдера з src/mesh.js. Якщо їх там змінять, мийка втратить глибину, тож попереджаємо в консолі.
const patch = (src, from, to) => { if (!src.includes(from)) console.warn(`Мийка (src/sink.js): у шейдері з src/mesh.js немає рядка «${from}». Онови його в sink.js, інакше раковина виглядатиме не так.`); return src.replace(from, to); };
const BOWL = LITMAT.clone(); BOWL.onBeforeCompile = s => { LITMAT.onBeforeCompile(s); s.fragmentShader = patch(patch(s.fragmentShader, 'probe(vW+wn*4.,', 'probe(vec3(vW.xy,max(vW.z,19.))+wn*4.,'), 'diffuseColor.rgb*=baseC;', `baseC*=mix(.6,1.,smoothstep(${FLOOR}.,${RIM},vW.z));diffuseColor.rgb*=baseC;`); }; BOWL.customProgramCacheKey = () => 'dxbowl';
/* a rectangle with round corners, n points */
const outline = (a, b, r, n = 72) => Array.from({ length: n }, (_, i) => { const q = Math.floor(i / n * 4), u = (i - q * n / 4) / (n / 4 - 1), t = (q + u) * PI / 2, sx = q === 0 || q === 3 ? 1 : -1, sy = q < 2 ? 1 : -1; return [sx * (a - r) + Math.cos(t) * r, sy * (b - r) + Math.sin(t) * r]; });
const GLOW = { base: .62, pend: .62, lamp: .12, neon: .06, tree: .05 };
const f1 = v => v.toFixed(3), glv = ([x, y]) => `vec2(${f1(x)},${f1(y)})`;
/* Water under a tap. o: tap [x, y], spout = the end of the tap, drain [x, y], dry = where the water lands in an empty bowl, low … full = the lowest and the highest level,
   size(z) = half width and half depth of the bowl at this height, round = an oval bowl (otherwise a rectangle with round corners), put(mesh), look = [colour of shallow water, of deep water, how solid each is], near(d) = does the player hear it, filled() = the bowl is full, busy() = somebody needs the tap: do not close it */
export class Water {
  constructor(C, o) {
    this.C = C; this.o = o; this.on = false; this.lvl = 0; this.since = 9; this.snd = 0; this.fall = 0; const sp = f1(o.spout - .1), lo = f1(o.spout - 3.1), [c0, c1, a0, a1] = o.look || ['.46,.82,.92', '.16,.54,.7', '.24', '.6'];
    const U = this.U = { t: { value: 0 }, flow: { value: 0 }, lvl: { value: 0 }, out_: { value: 0 }, uL: { value: new THREE.Color(0, 0, 0) } }, base = { transparent: true, depthWrite: false, uniforms: U };
    const face = new THREE.Shape((o.round ? Array.from({ length: 72 }, (_, i) => [Math.cos(i / 36 * PI), Math.sin(i / 36 * PI)]) : outline(1, 1, .3)).map(p => new THREE.Vector2(...p)));
    this.top = o.put(new THREE.Mesh(new THREE.ShapeGeometry(face), new THREE.ShaderMaterial({ ...base,
      vertexShader: 'varying vec3 w;varying vec2 q;void main(){q=position.xy;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader: `varying vec2 q;uniform float t,flow,lvl,out_;uniform vec3 uL;varying vec3 w;
        float ns(vec2 p){return sin(p.x*1.7+t*1.9)*sin(p.y*2.3-t*1.4)+.5*sin(p.x*3.9-t*2.6+p.y*2.1);}
        float hgt(vec2 p){float d=length(p);vec2 g=p-${glv([o.drain[0] - o.tap[0], o.drain[1] - o.tap[1]])};return flow*(sin(d*4.6-t*15.)*exp(-d*.42)*.16+ns(p*1.3)*.03)+ns(p*.8)*.012+out_*sin(atan(g.y,g.x)*2.+7.*log(length(g)+.35)+t*9.)*exp(-length(g)*.55)*.3;}
        void main(){vec2 p=w.xy-${glv(o.tap)};float e=.06,h=hgt(p);vec3 n=normalize(vec3((h-hgt(p+vec2(e,0.)))/e,(h-hgt(p+vec2(0.,e)))/e,1.4)),v=normalize(cameraPosition-w);float d=length(p),f=.04+.96*pow(1.-max(dot(n,v),0.),4.);
          vec3 r=reflect(-v,n);float s=pow(max(dot(r,normalize(vec3(.25,.75,.7))),0.),60.)*.8+pow(max(dot(r,normalize(vec3(-.6,-.2,.8))),0.),90.)*.5;
          float foam=flow*smoothstep(1.7,.35,d+.17*sin(atan(p.y,p.x)*5.+t*11.)+.17*sin(atan(p.y,p.x)*3.-t*7.)+.2*sin(t*23.))*.75,rim=smoothstep(.9,1.,${o.round ? 'length(q)' : 'max(abs(q.x),abs(q.y))'})*.25,c=pow(clamp(.5+.5*ns(p*1.1+n.xy*2.),0.,1.),5.)*.3;
          vec3 a=mix(vec3(${c0}),vec3(${c1}),lvl);a=a*(1.+c)+vec3(f*.55+s+rim)+foam*.7;gl_FragColor=vec4(a*uL,clamp(mix(${a0},${a1},lvl)+f*.4+s*.5+foam+rim*.6,0.,.94));}` })));
    /* the running water: a thin rope that twists a little and is brighter at its sides */
    this.rope = o.put(new THREE.Mesh(new THREE.CylinderGeometry(.42, .3, 1, 14, 18, true).rotateX(PI / 2), new THREE.ShaderMaterial({ ...base,
      vertexShader: `uniform float t;varying vec3 w,n;void main(){vec4 p=modelMatrix*vec4(position,1.);float a=(p.z-${sp})*1.1+t*17.;p.xy+=normal.xy*(.05*sin(a*1.7)+.04*sin(a*.9+normal.x*3.))*smoothstep(${sp},${lo},p.z);w=p.xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: 'uniform float t;uniform vec3 uL;varying vec3 w,n;void main(){vec3 v=normalize(cameraPosition-w);float k=1.-abs(dot(normalize(n),v)),l=.5+.5*sin(w.z*2.3+t*26.+n.x*4.);gl_FragColor=vec4((vec3(.62,.82,.86)+k*k*.75+l*.16+pow(max(dot(normalize(n),normalize(vec3(-.4,-.8,.3))),0.),18.)*.9)*uL,.3+k*.4+l*.08);}' })));
    this.top.renderOrder = 1; this.rope.renderOrder = 2; this.top.visible = this.rope.visible = false; this.top.name = 'вода'; this.rope.name = 'струмінь';
  }
  flip(on = !this.on) { this.on = !!on; this.since = 0; if (this.on) this.fall = 0; }
  tick(dt) {
    const { C, U, o } = this, T = C.T(); this.since += dt; const was = this.lvl; this.fall = cl(this.fall + dt * 6); let out = 0;
    if (this.on) { if (this.fall >= 1) this.lvl = cl(this.lvl + dt / FILL); if (this.lvl >= 1 && !(o.busy && o.busy())) { this.flip(false); o.filled(); } }
    else if (this.since > WAIT && this.lvl > 0) { this.lvl = cl(this.lvl - dt / DRAIN); out = cl((this.since - WAIT) * 2); if (was > .12 && this.lvl <= .12 && o.near(120)) C.sfx.bubble(); }
    const run = this.on || this.since < .16; U.t.value = T % 1000; U.lvl.value = this.lvl; U.flow.value += ((this.on && this.fall >= 1 ? 1 : 0) - U.flow.value) * (1 - Math.exp(-dt * 5)); U.out_.value += (out - U.out_.value) * (1 - Math.exp(-dt * 4));
    /* the surface is exactly as wide as the bowl is at this height */
    const z = mix(o.low, o.full, this.lvl), [a, b] = o.size(z); this.top.visible = this.lvl > .004; this.top.position.set(...o.drain, z); this.top.scale.set(a + .05, b + .05, 1);
    this.rope.visible = run; if (run) { const end = this.lvl > .004 ? Math.max(z, o.dry) : o.dry, a = this.on ? o.spout : mix(o.spout, end, this.since / .16), b = this.on ? mix(o.spout, end, this.fall ** 2) : end, l = Math.max(.05, a - b); this.rope.position.set(...o.tap, b + l / 2); this.rope.scale.set(1, 1, l); }
    if (this.on && T > this.snd && o.near(130)) { this.snd = T + .45; C.noise2(.7, .035, 'bandpass', 900 + 900 * this.lvl, 1.2); C.noise2(.7, .02, 'highpass', 3200, .7); if (Math.random() < .5) C.tone(300 + 260 * Math.random(), .07, 'sine', .025, 0, 520); }
  }
  /* water has no colour of its own light: it takes the light of its room, so it is dark when the room is dark. k: how much of each lamp, white: 0 … 1, how much of the colour of the lamps is taken away */
  shine(L, k, white = 0) { const c = this.U.uL.value.setRGB(0, 0, 0), q = this.q || (this.q = new THREE.Color()); for (const n in k) c.add(q.copy(L[n].value).multiplyScalar(k[n])); const m = Math.max(c.r, c.g, c.b); if (white) c.lerp(q.setScalar(m), white); if (m > 1) c.multiplyScalar(1 / m); }
}
export class Sink {
  constructor(C, K) {
    this.C = C; this.K = K; this.cut(C.N.kcab); this.bowl();
    this.water = new Water(C, { tap: [X, TAPY], spout: SPOUT, drain: [X, Y], dry: FLOOR, low: FLOOR + .12, full: FULL, put: o => K.put(o), near: d => this.near(d), filled: () => { C.sfx.click(); K.say('sk', X, TAPY, 30)('Повна раковина! Досить 💦'); },
      size: z => { const u = cl((z - FLOOR - 1.7) / (RIM - .4 - FLOOR - 1.7)), k = z < FLOOR + 1.7 ? 1.7 - Math.sqrt(Math.max(0, 1.7 ** 2 - (FLOOR + 1.7 - z) ** 2)) : 0; return [mix(LOW[0], TOP[0], u) - k, mix(LOW[1], TOP[1], u) - k]; } });
  }
  /* take out of the baked cupboard what fills the opening: its flat lid, the old bowl and the old drain */
  cut(o) {
    const g = o.geometry, P = g.attributes.position.array, M = g.attributes.mi.array, I = g.index.array, keep = [], box = (v, x, y) => { const a = [0, 1, 2].map(k => P[I[v + k] * 3]), b = [0, 1, 2].map(k => P[I[v + k] * 3 + 1]), c = [0, 1, 2].map(k => P[I[v + k] * 3 + 2]); return [Math.min(...a), Math.max(...a), Math.min(...b), Math.max(...b), Math.min(...c), Math.max(...c)]; };
    const lid = b => b[4] > 14.02 && b[5] < 14.18 && b[1] > -297 && b[0] < -283 && b[3] > -56 && b[2] < -50, inside = b => b[0] > -298.4 && b[1] < -281.6 && b[2] > -57.2 && b[3] < -49 && b[4] > 9 && b[5] < 15.3; let old = -1;
    for (let v = 0; v < I.length && old < 0; v += 3) { const b = box(v); if (inside(b) && b[5] < 10.1 && b[1] - b[0] > 10) old = M[I[v]]; }                       // the material of the old bowl
    for (let v = 0; v < I.length; v += 3) { const b = box(v); if (lid(b) || (inside(b) && (M[I[v]] === old || b[5] < 10.4))) continue; keep.push(I[v], I[v + 1], I[v + 2]); }
    this.removed = (I.length - keep.length) / 3; g.setIndex(new THREE.BufferAttribute(new Uint32Array(keep), 1));
  }
  /* the bowl: one skin from the rim over round shoulders down the walls to a floor that leans to the drain. */
  bowl() {
    const P = [], N = [], M = [], I = [], n = 72, rings = [], R = 1.7, m = mat('#f1ebe0', .16);
    rings.push([8.06, 3.76, .1, RIM]); rings.push([TOP[0] + .16, TOP[1] + .16, TOP[2] + .1, RIM]); rings.push([TOP[0] + .03, TOP[1] + .03, TOP[2], RIM - .12]);
    for (let i = 0; i <= 9; i++) { const u = i / 9; rings.push([mix(TOP[0], LOW[0], u), mix(TOP[1], LOW[1], u), mix(TOP[2], LOW[2], u), mix(RIM - .4, FLOOR + R, u)]); }
    for (let i = 1; i <= 7; i++) { const a = i / 7 * PI / 2, k = R * (1 - Math.cos(a)); rings.push([LOW[0] - k, LOW[1] - k, Math.max(.4, LOW[2] - k), FLOOR + R - Math.sin(a) * R]); }
    for (const u of [.72, .45, .22]) rings.push([(LOW[0] - R) * u + .9 * (1 - u), (LOW[1] - R) * u + .9 * (1 - u), mix(.9, .4, u), FLOOR - .22 * (1 - u)]);
    const L = rings.map(([a, b, r, z]) => outline(a, b, r, n).map(([x, y]) => new THREE.Vector3(X + x, Y + y, z)));
    L.forEach((q, j) => {
      q.forEach((p, i) => { const a = L[Math.max(0, j - 1)][i], b = L[Math.min(L.length - 1, j + 1)][i], c = q[(i + 1) % n], e = q[(i + n - 1) % n], v = c.clone().sub(e).cross(b.clone().sub(a)).normalize(); if (v.z < 0) v.z = 0; if (!v.lengthSq()) v.set(0, 0, 1); P.push(p.x, p.y, p.z); N.push(v.x, v.y, v.z); M.push(m); }); });
    for (let j = 0; j < L.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; I.push(a, b, a + n, b, b + n, a + n); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('mi', new THREE.Float32BufferAttribute(M, 1)); g.setIndex(I); const o = this.basin = new THREE.Mesh(g, BOWL); o.name = 'мийка'; this.K.put(o);
    /* the drain: a steel ring and a dark grid */
    const S = mat('#b9bcc0', .22, { metal: .4 }), D = mat('#1d1a1c', .6); this.K.make(q => { q.cyl(0, 0, 0, .1, 1.5, S, 1.45, 30); q.cyl(0, 0, .1, .13, 1.12, D, 1.12, 26); for (const [x, y] of [[-.55, 0], [.55, 0], [0, 0]]) q.box(x - .1, x + .1, -1, 1, .12, .2, S, .03); q.torus(0, 0, .12, 1.22, .1, S, 'z', 28); }, X, Y, FLOOR - .24).material = BOWL;
  }
  get on() { return this.water.on; }
  turn() { const { C } = this; this.water.flip(); C.sfx.click(); if (this.on) this.K.say('sk', X, TAPY, 30)(pick(['Чисті руки, смачний борщ 🧼', 'Тепленька водичка 💧'])); }
  near(d) { const m = this.C.me; return Math.hypot(m.x - X, m.y - Y) < d && this.C.doors.sees(m.x, m.y, X, Y); }
  tick(dt) { this.water.tick(dt); }
  shine() { this.water.shine(KLIGHT, GLOW); }
}
