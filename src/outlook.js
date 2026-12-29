/* What is seen from the window of the library: a real winter valley, not a picture. The ground lies a floor below, the firs, houses and lamps stand at their own distances, so everything shifts as one walks past.
   Coordinates are those of the library group: the window is at x 339, y 38 … 134 (local, without Y0), z 18 … 76, one looks towards +x. The land is half a disc around FOOT, wider than any angle from inside.
   Own light (the moon) and haze in one small shader: neither the lamps of the room nor the blackout touch it. The moon hangs where the telescope shows it (telescope.js, THINGS). */
import * as THREE from 'three';
import { canvasTex, glow } from './fx.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), FOOT = [344, 86], LOW = -98, FAR = 1500, SIDE = 800, MOON = V(Math.cos(.57) * Math.cos(-.82), Math.cos(.57) * Math.sin(-.82), Math.sin(.57));
const st = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
/* the height of the ground: flat below the house, soft waves, wooded hills, mountains at the end */
export function land(x, y) {
  const u = x - FOOT[0], v = y - FOOT[1], r = Math.hypot(u, v), a = Math.atan2(v, u);
  return LOW + st(90, 420, r) * (7 * Math.sin(x * .011 + 1) + 6 * Math.sin(y * .014 + x * .004)) + st(520, 1080, r) * (62 + 26 * Math.sin(a * 4.3 + 1.2) + 12 * Math.sin(a * 9.1))
    + st(1120, 1440, r) * (105 + 62 * Math.sin(a * 5.7 + .4) + 34 * Math.sin(a * 13.3 + 2) + 13 * Math.sin(a * 31));
}
const HOUSES = [[742, 168, 2.75, 1], [838, -58, -2.75, .95], [1010, 330, 2.5, 1.05], [1060, 70, 3.05, 1]], LAMPS = [[612, 128], [690, 52], [560, 20]], SNOWMAN = [622, 72];
const PATH = [[340, 40], [430, 58], [540, 74], [640, 100], [704, 128], [742, 142]], PATH2 = [[640, 100], [700, 40], [770, -14], [822, -34]];
/* triangles with a colour, a normal, k.x = snow (above .5 white, the edge is ragged) and k.y = own light */
class Bag {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; }
  tri(a, b, c, col, s = 0, e = 0, N) { const n = N ? null : b.clone().sub(a).cross(c.clone().sub(a)).normalize(); [a, b, c].forEach((q, i) => { const m = N ? N[i] : n; this.p.push(q.x, q.y, q.z); this.n.push(m.x, m.y, m.z); this.c.push(col.r, col.g, col.b); this.k.push(Array.isArray(s) ? s[i] : s, e); }); }
  quad(a, b, c, d, col, s, e) { this.tri(a, b, c, col, s, e); this.tri(a, c, d, col, s, e); }
  add(geo, col, s = 0, e = 0) { const g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(col.r, col.g, col.b); this.k.push(s, e); } }
  get geo() { const g = new THREE.BufferGeometry(); for (const [n, a, q] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['k', this.k, 2]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, q)); return g; }
}
/* a fir 1 high: tiers with drooping, uneven branches, snow lies on the upper part of each */
function fir(tiers, seg, rnd) {
  const b = new Bag(), G = new THREE.Color('#1d3a4a'), D = new THREE.Color('#0b1626'), W = new THREE.Color('#2a1c1c'); b.add(new THREE.CylinderGeometry(.022, .03, .16, 6, 1, true).rotateX(PI / 2).translate(0, 0, .06), W);
  for (let i = 0; i < tiers; i++) {
    const f = i / tiers, z0 = .1 + .76 * f, R = .235 * (1 - f) ** .85 + .035, top = Math.min(1, z0 + R * 1.5 + .06), A = V(0, 0, i === tiers - 1 ? 1 : top), rim = [], turn = rnd() * 7;
    for (let j = 0; j < seg * 2; j++) { const a = turn + j / seg * PI, r = R * (j % 2 ? .7 : 1 + .16 * (rnd() - .5)); rim.push(V(Math.cos(a) * r, Math.sin(a) * r, z0 + (j % 2 ? .022 : -.012 * rnd()))); }
    const out = q => V(q.x, q.y, R * .75).normalize();
    for (let j = 0; j < rim.length; j++) { const p = rim[j], q = rim[(j + 1) % rim.length], m = p.clone().add(q); b.tri(A, p, q, G, [1.05, j % 2 ? .3 : .02, j % 2 ? .02 : .3], 0, [out(m), out(p), out(q)]); b.tri(q, p, V(0, 0, z0 + .05), D); }
  }
  return b.geo;
}
export class Outlook {
  constructor(px) {
    const g = this.g = new THREE.Group(); g.name = 'краєвид'; let s = 77; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, put = o => { g.add(o); return o; };
    /* ---- where the firs stand */
    const near = [], far = [], line = [...PATH, ...PATH2], open = (x, y) => line.every(([a, b]) => Math.hypot(a - x, b - y) > 46) && HOUSES.every(([a, b]) => Math.hypot(a - x, b - y) > 78 && !(x < a && x > a - 150 && Math.abs(y - b) < 34)) && LAMPS.every(([a, b]) => Math.hypot(a - x, b - y) > 26) && Math.hypot(x - 600, (y - 80) * .9) > 88;
    for (const q of [[436, -34, 138], [470, -82, 118], [424, 218, 142], [474, 186, 112], [500, 250, 126], [540, -58, 104], [566, 200, 96]]) near.push(q);
    for (let i = 0; i < 9000 && near.length < 250; i++) { const a = (rnd() - .5) * PI * .98, r = 100 + 560 * Math.sqrt(rnd()), x = FOOT[0] + 14 + Math.cos(a) * r, y = FOOT[1] + Math.sin(a) * r; if (x < 400 || !open(x, y) || near.some(q => Math.hypot(q[0] - x, q[1] - y) < 19)) continue; near.push([x, y, 58 + rnd() * 52]); }
    for (let i = 0; i < 9000 && far.length < 900; i++) { const a = (rnd() - .5) * PI, r = 640 + 620 * rnd() ** .8, x = FOOT[0] + Math.cos(a) * r, y = FOOT[1] + Math.sin(a) * r; if (!open(x, y) || Math.sin(x * .013) + Math.sin(y * .017 + 2) < -.75) continue; far.push([x, y, 48 + rnd() * 46]); }
    /* ---- the snow seen from above: long shadows from the moon, trodden paths, warm light from windows and lamps */
    const X = x => (x - FOOT[0]) / SIDE * 1024, Y = y => (y - FOOT[1] + SIDE / 2) / SIDE * 1024, U = 1024 / SIDE, sx = -MOON.x / MOON.z, sy = -MOON.y / MOON.z;
    const map = canvasTex(1024, 1024, (x, w, h) => {
      x.fillStyle = '#808080'; x.fillRect(0, 0, w, h); x.lineCap = x.lineJoin = 'round';
      const way = (L, c, t) => { x.strokeStyle = c; x.lineWidth = t * U; x.beginPath(); x.moveTo(X(L[0][0]), Y(L[0][1])); for (let i = 1; i < L.length - 1; i++) x.quadraticCurveTo(X(L[i][0]), Y(L[i][1]), X((L[i][0] + L[i + 1][0]) / 2), Y((L[i][1] + L[i + 1][1]) / 2)); x.lineTo(X(L.at(-1)[0]), Y(L.at(-1)[1])); x.stroke(); };
      for (const L of [PATH, PATH2]) { way(L, '#8c8c8c', 19); way(L, '#6c7078', 13); way(L, '#747880', 8); }
      x.fillStyle = '#50545e'; for (let i = 0; i < 46; i++) { const t = i / 46, a = SNOWMAN[0] - 92 * t, b = SNOWMAN[1] - 8 - 30 * Math.sin(t * 2.4) + (i % 2 ? 2.4 : -2.4); x.beginPath(); x.ellipse(X(a), Y(b), 2.6, 1.6, .2, 0, 7); x.fill(); }
      x.strokeStyle = '#6a6e78'; x.lineWidth = 9; x.beginPath(); x.moveTo(X(SNOWMAN[0]), Y(SNOWMAN[1])); x.quadraticCurveTo(X(585), Y(50), X(566), Y(92)); x.stroke();                          // the track of the snowball
      const shade = (a, b, half, high, k) => { const L = Math.hypot(sx, sy), nx = -sy / L, ny = sx / L, g = x.createLinearGradient(X(a), Y(b), X(a + sx * high), Y(b + sy * high)); g.addColorStop(0, `rgba(24,30,58,${k})`); g.addColorStop(1, `rgba(24,30,58,${k * .35})`); x.fillStyle = g; x.beginPath(); x.moveTo(X(a + nx * half), Y(b + ny * half)); x.lineTo(X(a + sx * high), Y(b + sy * high)); x.lineTo(X(a - nx * half), Y(b - ny * half)); x.arc(X(a), Y(b), half * U, 0, 7); x.fill(); };
      x.filter = 'blur(1.6px)'; for (const [a, b, q] of near) shade(a, b, q * .19, q * .95, .5); for (const [a, b] of HOUSES) shade(a, b, 36, 52, .5); shade(...SNOWMAN, 7, 24, .55); for (const [a, b] of LAMPS) shade(a, b, 1.2, 42, .4); x.filter = 'none';
      x.globalCompositeOperation = 'lighter'; const warm = (a, b, r, k) => { const q = x.createRadialGradient(X(a), Y(b), 0, X(a), Y(b), r * U); q.addColorStop(0, `rgba(255,150,50,${k})`); q.addColorStop(1, 'rgba(255,150,50,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); };
      for (const [a, b] of LAMPS) warm(a, b, 62, .62); for (const [a, b, t, k] of HOUSES) warm(a + Math.cos(t) * 48 * k, b + Math.sin(t) * 48 * k, 56, .5);
    }, false);
    /* ---- one shader for everything that stands or lies there */
    const u = this.u = { map: { value: map }, L: { value: MOON } }, stuff = ground => new THREE.ShaderMaterial({
      uniforms: u, clipping: true, side: ground ? THREE.FrontSide : THREE.DoubleSide, defines: ground ? { GROUND: 1 } : {}, vertexShader: `attribute vec3 color;attribute vec2 k;varying vec3 n,c,w;varying vec2 q;varying float d;
      #include <clipping_planes_pars_vertex>
      void main(){vec4 p=vec4(position,1.);n=normal;c=color;q=k;
      #ifdef USE_INSTANCING
       p=instanceMatrix*p;n=mat3(instanceMatrix)*n;c*=.82+.36*fract(instanceMatrix[3].x*.37);
      #endif
       w=p.xyz;vec4 mvPosition=modelViewMatrix*p;d=length(mvPosition.xyz);gl_Position=projectionMatrix*mvPosition;
       #include <clipping_planes_vertex>
      }`, fragmentShader: `varying vec3 n,c,w;varying vec2 q;varying float d;uniform vec3 L;uniform sampler2D map;
      #include <clipping_planes_pars_fragment>
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
      float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){
       #include <clipping_planes_fragment>
       vec3 N=normalize(n),b=c;const vec3 S=vec3(.74,.81,1.);float sn=1.;vec3 warm=vec3(0.);
       #ifdef GROUND
        vec2 m=vec2(w.x-${FOOT[0]}.,w.y-${FOOT[1]}.+${SIDE / 2}.)/${SIDE}.;float in_=smoothstep(0.,.02,m.x)*smoothstep(1.,.9,m.x)*smoothstep(0.,.08,m.y)*smoothstep(1.,.92,m.y);
        vec3 t=mix(vec3(.502),texture2D(map,m).rgb,in_);warm=max(t.r-t.b,0.)*vec3(1.,.5,.16);float g=min(t.b,t.g)/.502;
        float far=smoothstep(560.,900.,d),wood=smoothstep(.42,.62,ns(w.xy*.021))*far*smoothstep(1330.,1150.,d);
        b=S*g*(.93+.1*ns(w.xy*.09)+.06*ns(w.xy*.6)*(1.-far));b=mix(b,vec3(.12,.19,.3),wood*.7);
        b=mix(b,vec3(.2,.25,.4),smoothstep(1180.,1260.,d)*smoothstep(.5,.62,ns(vec2(atan(w.y-86.,w.x-344.)*46.,w.z*.045))+(1.-N.z)*.25)*.75);
       #else
        if(!gl_FrontFacing)N=-N;sn=smoothstep(.47,.56,q.x+(ns(w.xy*.42+w.z*.3)-.5)*.42);b=mix(c,S,sn);
       #endif
       float l=max(dot(N,L)*.8+.2,0.);vec3 lit=b*(vec3(.13,.17,.34)*(.65+.35*N.z)+vec3(.42,.5,.74)*l)+warm;
       lit=mix(lit,c*q.y,step(.01,q.y));
       float f=1.-exp(-pow(d/1050.,1.5));lit=mix(lit,vec3(.105,.115,.275),f*(1.-.8*step(.01,q.y)));
       gl_FragColor=vec4(lit,1.);
       #include <colorspace_fragment>
      }` });
    const M = stuff(false), T = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = V(0, 0, 1), wood = (L, geo) => { const o = new THREE.InstancedMesh(geo, M, L.length); L.forEach(([x, y, q], i) => o.setMatrixAt(i, T.compose(V(x, y, land(x, y) - 2), Q.setFromAxisAngle(UP, i * 2.4), V(q * (.92 + (i * .37) % .3), q * (.92 + (i * .37) % .3), q)))); return put(o); };
    this.heavy = [wood(near, fir(7, 8, rnd)), wood(far, fir(4, 5, rnd))];                             // not drawn a second time for the mirror of the floor (pic.outdoors)
    /* the ground: rings, close together near the house */
    { const A = 120, R = 72, P = [], N = [], I = []; for (let i = 0; i <= R; i++) for (let j = 0; j <= A; j++) { const r = FAR * (i / R) ** 1.45, a = (j / A - .5) * PI * 1.03, x = FOOT[0] + Math.cos(a) * r, y = FOOT[1] + Math.sin(a) * r, n = V(land(x - 3, y) - land(x + 3, y), land(x, y - 3) - land(x, y + 3), 6).normalize(); P.push(x, y, land(x, y)); N.push(n.x, n.y, n.z); if (i < R && j < A) { const o = i * (A + 1) + j, b = o + A + 1; I.push(o, b, b + 1, o, b + 1, o + 1); } }
      const q = new THREE.BufferGeometry(), n = P.length / 3; q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); q.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3)); q.setAttribute('k', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); q.setIndex(I); put(new THREE.Mesh(q, stuff(true))); }
    /* ---- houses, lamps, the snowman, snow on the sill outside: one mesh */
    const b = new Bag(), col = (c, k = 1) => new THREE.Color(c).multiplyScalar(k), box = (F, x0, x1, y0, y1, z0, z1, c, s, e) => { const m = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); if (F) m.applyMatrix4(F); b.add(m, c, s, e); }, ball = (x, y, z, r, c, s = 0, sz = 1) => b.add(new THREE.SphereGeometry(r, 16, 12).scale(1, 1, sz).translate(x, y, z), c, s);
    this.smoke = [];
    HOUSES.forEach(([x, y, a, k], i) => {
      const z = land(x, y) - 3, F = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, a), V(k, k, k)), W = col(['#6b3f30', '#54384a', '#5c4030', '#6b3f30'][i]), D = col('#2c1c1c'), G = col('#ffb04a', 1.5), at = (p, q, r) => V(p, q, r).applyMatrix4(F);
      box(F, -26, 26, -36, 36, 0, 42, W); for (const h of [10, 20, 30]) box(F, 26, 26.6, -36, 36, h, h + .9, D);                                                                        // local +x is the front, towards our window
      for (const w of [-22, 22]) { box(F, 26, 27.2, w - 8, w + 8, 15, 33, D); for (const p of [-1, 1]) for (const [c, d] of [[16.4, 23.4], [24.6, 31.6]]) box(F, 27, 27.6, w + p * 3.6 - 3, w + p * 3.6 + 3, c, d, G, 0, 1); box(F, 26, 29, w - 9, w + 9, 13.4, 15.6, D, 1); }
      box(F, 26, 27.4, -7, 7, 0, 29, D); box(F, 27, 27.8, -3, 3, 18, 25, G, 0, 1); box(F, 26, 36, -9, 9, 0, 4, D, 1);
      for (const e of [-36, 36]) { b.tri(at(-26, e, 42), at(26, e, 42), at(0, e, 72), W); }
      for (const p of [-1, 1]) { const E = [at(p * 33, -42, 36), at(p * 33, 42, 36), at(0, 42, 75), at(0, -42, 75)], H = [at(p * 34, -43, 40), at(p * 34, 43, 40), at(0, 43, 80), at(0, -43, 80)]; b.quad(...E, D); b.quad(...H, D, 1); b.quad(E[0], E[1], H[1], H[0], D, 1); b.quad(E[1], E[2], H[2], H[1], D, 1); b.quad(E[3], E[0], H[0], H[3], D, 1); }
      box(F, -14, -5, 14, 23, 60, 92, col('#5a3a3a')); box(F, -15, -4, 13, 24, 92, 95, D, 1); this.smoke.push(at(-9.5, 18.5, 97)); const w = glow('#ffa24a', 46 * k, .3); w.position.copy(at(42, 0, 24)); put(w);
    });
    for (const [x, y] of LAMPS) { const z = land(x, y) - 1, D = col('#171a2c'); b.add(new THREE.CylinderGeometry(.8, 1.3, 40, 8).rotateX(PI / 2).translate(x, y, z + 20), D); box(0, x - 3, x + 3, y - 3, y + 3, z + 40, z + 48, col('#ffc46a', 1.9), 0, 1); box(0, x - 4, x + 4, y - 4, y + 4, z + 48, z + 50.5, D, 1); const o = glow('#ffb45a', 34, .55); o.position.set(x, y, z + 44); put(o); }
    { const [x, y] = SNOWMAN, z = land(x, y), S = col('#ffffff'), D = col('#141320'), R = col('#d8303f'); ball(x, y, z + 7, 9, S, 1, .92); ball(x, y, z + 19, 6.6, S, 1, .95); ball(x, y, z + 28.5, 4.7, S, 1); b.add(new THREE.CylinderGeometry(3.4, 3.7, 6, 14).rotateX(PI / 2).translate(x, y, z + 35.4), D); b.add(new THREE.CylinderGeometry(5.6, 5.6, .7, 16).rotateX(PI / 2).translate(x, y, z + 32.6), D); b.add(new THREE.TorusGeometry(4.6, 1.2, 8, 18).translate(x, y, z + 24.4), R); b.add(new THREE.ConeGeometry(.9, 5, 8).rotateZ(PI / 2).translate(x - 6.6, y, z + 28.4), col('#ff8a2a')); for (const p of [-1, 1]) { ball(x - 4.4, y + p * 1.7, z + 30, .65, D); b.add(new THREE.CylinderGeometry(.3, .5, 13, 5).rotateX(p * 1.05).translate(x, y + p * 11, z + 21.5), col('#3a241c')); } for (const h of [16.5, 20, 23]) ball(x - 6.5, y, z + h, .6, D); ball(566, 92, land(566, 92) + 6, 7.4, S, 1); }
    { const E = 120, h = i => 2.1 + .5 * Math.sin(i * .33) + .3 * Math.sin(i * .84 + 1), row = [[341.6, -.1], [341.8, .45], [342.6, .85], [344.2, 1], [345.9, .85], [347, .4], [347.5, -.7]], q = new THREE.PlaneGeometry(1, 1, row.length - 1, E), P = q.attributes.position; for (let i = 0; i <= E; i++) row.forEach(([x, z], j) => P.setXYZ(i * row.length + j, x, 134 - 96 * i / E, 17.9 + z * h(i))); q.computeVertexNormals(); b.add(q, col('#ffffff'), 1); }
    put(new THREE.Mesh(b.geo, M));
    /* ---- the sky: stars low over the mountains fade into the haze; the moon */
    { const o = put(new THREE.Mesh(new THREE.SphereGeometry(1750, 40, 24, 0, PI * 2), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { t: u.t = { value: 0 }, L: u.L }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform float t;uniform vec3 L;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
      void main(){vec3 n=normalize(d);float z=max(n.z,0.);vec3 c=mix(vec3(.125,.125,.3),vec3(.012,.018,.085),pow(clamp(z*1.5,0.,1.),.55));float m=max(dot(n,L),0.);c+=vec3(.3,.32,.42)*(pow(m,40.)*.22+pow(m,400.)*.6);
       vec2 uv=vec2(atan(n.y,n.x)*44.,n.z*50.),id=floor(uv),f=fract(uv)-.5;float r=h(id);vec2 o=(vec2(h(id+3.),h(id+7.))-.5)*.6;c+=step(.76,r)*smoothstep(.02+.07*h(id+5.),0.,length(f-o))*(.6+.4*sin(t*1.7+r*90.))*vec3(.85,.92,1.1)*smoothstep(.06,.3,n.z);
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
      }` }))); o.position.set(FOOT[0], FOOT[1], 0); o.renderOrder = -2; }
    { const o = put(new THREE.Mesh(new THREE.CircleGeometry(74, 48), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (x, w) => { x.fillStyle = '#fdf6dc'; x.fillRect(0, 0, w, w); for (const [a, c, r] of [[90, 100, 30], [165, 150, 22], [140, 70, 14], [80, 175, 17], [185, 95, 10]]) { const q = x.createRadialGradient(a, c, 0, a, c, r); q.addColorStop(0, '#d8cda8'); q.addColorStop(.7, '#e2d8b6'); q.addColorStop(1, '#e2d8b600'); x.fillStyle = q; x.beginPath(); x.arc(a, c, r, 0, 7); x.fill(); } }) }))); o.material.userData.free = 1; o.material.color.setScalar(1.5); o.position.copy(MOON).multiplyScalar(1600).add(V(299, 139, 26)); o.up.set(0, 0, 1); o.lookAt(299, 139 + 715, 26); this.moon = o; }
    /* ---- frost in the corners of the panes */
    { const t = canvasTex(1024, 620, (x, w, h) => { let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (const [a, c] of [[0, 341], [341, 683], [683, 1024]]) for (const [e, f] of [[0, 212], [212, h]]) { x.save(); x.beginPath(); x.rect(a, e, c - a, f - e); x.clip(); for (const [p, q] of [[a, e], [c, e], [a, f], [c, f]]) { const R = (q > e ? 105 : 62) * (.8 + r() * .5), m = x.createRadialGradient(p, q, 0, p, q, R); m.addColorStop(0, 'rgba(215,230,255,.42)'); m.addColorStop(1, 'rgba(215,230,255,0)'); x.fillStyle = m; x.fillRect(p - R, q - R, 2 * R, 2 * R); x.strokeStyle = 'rgba(235,243,255,.16)'; x.lineWidth = .7; for (let i = 0; i < 44; i++) { let g = r() * 7, u = p, v = q; x.beginPath(); x.moveTo(u, v); for (let j = 0; j < 7; j++) { g += (r() - .5) * .5; u += Math.cos(g) * R * .09; v += Math.sin(g) * R * .09; x.lineTo(u, v); for (const y of [-.8, .8]) { x.lineTo(u + Math.cos(g + y) * R * .05, v + Math.sin(g + y) * R * .05); x.moveTo(u, v); } } x.stroke(); } } x.restore(); } });
      const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: .6 }); m.userData.free = 1; const o = put(new THREE.Mesh(new THREE.PlaneGeometry(96, 58), m)); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, -1, 0), V(0, 0, 1), V(-1, 0, 0))); o.position.set(341.3, 86, 47); o.renderOrder = 3; }
    /* ---- smoke from the chimneys and falling snow, thick near the glass, down to the ground */
    { const n = 14, P = [], S = []; this.smoke.forEach((p, i) => { for (let j = 0; j < n; j++) { P.push(p.x, p.y, p.z); S.push(j / n, i); } }); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('s', new THREE.Float32BufferAttribute(S, 2));
      const o = put(new THREE.Points(q, new THREE.ShaderMaterial({ uniforms: { t: u.t, px }, transparent: true, depthWrite: false, vertexShader: 'attribute vec2 s;uniform float t,px;varying float a;void main(){float f=fract(s.x+t*.045);vec3 p=position+vec3(3.*sin(f*7.+s.y+t*.3),f*f*46.+4.*sin(f*5.+t*.2+s.y),f*74.);a=.2*smoothstep(0.,.12,f)*(1.-f);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*(9.+f*34.)/-v.z;}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.42,.46,.68),a*smoothstep(1.,0.,d));}' }))); o.frustumCulled = false; }
    { const n = 2600, P = new Float32Array(n * 3).map(() => rnd()), q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); const o = put(new THREE.Points(q, new THREE.ShaderMaterial({ uniforms: { t: u.t, px }, transparent: true, depthWrite: false, vertexShader: 'uniform float t,px;varying float a;void main(){vec3 q=position;float e=fract(q.x*91.7),r=q.x*q.x;vec3 p=vec3(350.+r*470.,86.+(fract(q.y+t*.004+.012*sin(t*.5+e*30.))-.5)*(230.+r*900.),mix(-104.,150.,fract(q.z-t*(.03+.025*e))));a=(.4+.5*e)*(1.-.55*q.x);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(px*(.7+.7*e)/-v.z,1.3,13.);}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.9,.94,1.),a*smoothstep(1.,.2,d));}' }))); o.frustumCulled = false; }
  }
  tick(T) { this.u.t.value = T; }
}
