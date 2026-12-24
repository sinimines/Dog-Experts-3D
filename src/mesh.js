/* Shapes and surfaces. The same building blocks as blender/lib.py (box, ball, pillow, tube, limb…), so new things look like the old ones.
   Every surface colour lives in one shared palette; `baked` is lit by the light from Blender, `lit` (people, pets, new items) by live lights. */
import * as THREE from 'three';

/* ---------- colours ---------- */
export const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };            // three keeps colours linear inside
export const shade = (h, k) => { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1); };
const KIND = { null: 0, fabric: 1, noise: 2, wood: 3, woodx: 4, woodz: 5, knit: 6, leather: 7, wood45: 8, wood135: 9, velvet: 10, boucle: 13, marble: 14, glaze: 15 };
const PALN = 2048, palData = new Float32Array(PALN * 3 * 4), palTex = new THREE.DataTexture(palData, 3, PALN, THREE.RGBAFormat, THREE.FloatType); let palCount = 0; const palKeys = {};
export function mat(c, rough = .6, o = {}) {
  const key = c + rough + JSON.stringify(o); if (key in palKeys) return palKeys[key];
  const i = palCount++, a = lin(c), b = lin(o.c2 || shade(c, -.32)); palData.set([...a, KIND[o.kind || null], ...b, o.scale || 1, rough, o.metal || 0, o.emit || 0, o.kind ? (o.bump ?? .3) : 0], i * 12); palTex.needsUpdate = true; return palKeys[key] = i;
}
/* another colour for a surface that is already there: water after a bath bomb */
export function recolor(i, c, c2 = c) { palData.set(c, i * 12); palData.set(c2, i * 12 + 4); palTex.needsUpdate = true; }
/* the same colour in another weave: 10 velvet, 11 stripes, 12 check, 13 bouclé; `tone` makes wood or cloth lighter or darker */
const WEAVE = {};
export function weave(g, kind, scale, tone = 1, only = [1, 6]) { const a = g.attributes.mi.array, out = a.slice();
  for (let v = 0; v < a.length; v++) { const i = a[v] | 0; if (!only.includes(palData[i * 12 + 3])) continue; const key = [i, kind, scale, tone].join(); if (!(key in WEAVE)) { const j = palCount++, e = palData.slice(i * 12, i * 12 + 12); for (const k of [0, 1, 2, 4, 5, 6]) e[k] = Math.min(1, e[k] * tone);
        if (kind != null) { e[3] = kind; e[7] = scale; if (kind === 11 || kind === 12) for (let k = 0; k < 3; k++) e[4 + k] = e[k] + (1 - e[k]) * .22; else if (kind === 10) for (let k = 0; k < 3; k++) e[4 + k] = e[k] * .55; e[8] = kind === 10 ? .8 : .95; e[11] = kind === 13 ? .9 : .35; }
        palData.set(e, j * 12); palTex.needsUpdate = true; WEAVE[key] = j; } out[v] = WEAVE[key]; }
  g.setAttribute('mi', new THREE.BufferAttribute(out, 1)); }
export const fabric = (c, scale = 1.1) => mat(c, .92, { kind: 'fabric', scale, c2: shade(c, -.18), bump: .5 });

/* ---------- one shader for everything ---------- */
function noiseTexture() {                                            // tileable soft noise, 16 cells across
  const N = 512, out = new Uint8Array(N * N * 4), rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77), f = new Float32Array(N * N); let amp = .5, tot = 0;
  for (let cells = 16; cells <= 256; cells *= 2) { const g = Float32Array.from({ length: cells * cells }, rnd), st = N / cells;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / st, v = y / st, i = u | 0, j = v | 0; let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const i1 = (i + 1) % cells, j1 = (j + 1) % cells;
      f[y * N + x] += amp * ((g[j * cells + i] * (1 - a) + g[j * cells + i1] * a) * (1 - b) + (g[j1 * cells + i] * (1 - a) + g[j1 * cells + i1] * a) * b); } tot += amp; amp *= .55; }
  for (let k = 0; k < N * N; k++) { const v = Math.max(0, Math.min(255, ((f[k] / tot - .5) * 1.5 + .5) * 255)); out.set([v, v, v, 255], k * 4); }
  const t = new THREE.DataTexture(out, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const U = (...v) => ({ value: new THREE.Color(...v) });
export const LIGHT = { base: U(1, 1, 1), lamp: U(0, 0, 0), neon: U(0, 0, 0), tree: U(0, 0, 0), fire: U(0, 0, 0), pend: U(0, 0, 0) };
/* extras drawn by render.js: moving shadows, floor reflections, the grid of light probes */
const NL_ = 16;
export const GFX = { uSh: { value: null }, uShM: { value: new THREE.Matrix4() }, uShOn: { value: 0 }, uRef: { value: null }, uRefM: { value: new THREE.Matrix4() }, uRefOn: { value: 0 }, uQ: { value: 2 }, uNn: { value: NL_ }, uPA: { value: null }, uPB: { value: null }, uPlo: { value: new THREE.Vector3() }, uPst: { value: new THREE.Vector3(1, 1, 1) }, uPn: { value: new THREE.Vector3(1, 1, 1) } };
/* lamps that shiny things in the bathroom and on the stairs catch: [x, y, z, size of the lamp] and colour */
export const NS = 8;
export const NOISE = { value: noiseTexture() };
/* the kitchen behind the left door has six light groups of its own: general light, pendants, the strip over the worktop, the paper lantern, the slatted wall, candles */
export const KLIGHT = { base: U(0, 0, 0), lamp: U(0, 0, 0), pend: U(0, 0, 0), neon: U(0, 0, 0), fire: U(0, 0, 0), tree: U(0, 0, 0) };
/* a torch in somebody's hand (blackout.js): where it is, where it points, its colour, and a picture of what it sees, so that things throw real shadows. uEm: how bright the things that glow by themselves are */
export const TORCH = { uTP: { value: new THREE.Vector3() }, uTD: { value: new THREE.Vector3(0, 1, 0) }, uTC: U(0, 0, 0), uTM: { value: new THREE.Matrix4() }, uTS: { value: null } }, EMIT = { value: 1 };
export const TORCHGLSL = `uniform vec3 uTP,uTD,uTC;uniform mat4 uTM;uniform highp sampler2D uTS;
      float beam(vec3 w){vec3 d=w-uTP;float l=length(d),c=dot(d/max(l,.001),uTD);if(c<.62)return 0.;float a=smoothstep(.885,.975,c)*.92+smoothstep(.62,.97,c)*.13;vec4 q=uTM*vec4(w,1.);vec3 s=q.xyz/q.w*.5+.5;float v=0.;
        for(int i=0;i<5;i++){vec2 o=i==0?vec2(0.):i==1?vec2(1.,.4):i==2?vec2(-.4,1.):i==3?vec2(-1.,-.4):vec2(.4,-1.);v+=step(s.z-.00035-.12/(l*l+60.),texture(uTS,s.xy+o*.0021).r);}
        return a*v*.2/(1.+l*l*.00016);}
      vec3 torch(vec3 w,vec3 n){if(uTC.r+uTC.g<.002)return vec3(0.);vec3 d=normalize(uTP-w);return uTC*beam(w+n*.35)*clamp(dot(n,d)*.86+.14,0.,1.);}`;
/* neon: up to NL glowing lines that light everything around them. a = one end + reach, b = other end + room (0 main, 1 lounge), c = colour */
export const NL = 16, vec4s = () => ({ value: Array.from({ length: NL }, () => new THREE.Vector4(0, 0, -999, 1)) }), GLOWS = { uNA: vec4s(), uNB: vec4s(), uNC: { value: Array.from({ length: NL }, () => new THREE.Color(0, 0, 0)) }, uBase2: U(1, 1, 1), uSky: { value: new THREE.Vector4(0, 0, 0, 0) } };
function hairNoise() { const N = 64, d = new Uint8Array(N ** 3); let s = 9; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s % 256; } const t = new THREE.Data3DTexture(d, N, N, N); t.format = THREE.RedFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true; return t; }
const shared = { uPal: { value: palTex }, uNoise: NOISE, uBase: LIGHT.base, uLamp: LIGHT.lamp, uNeon: LIGHT.neon, uTree: LIGHT.tree, uFire: LIGHT.fire, uPend: LIGHT.pend, uHair: { value: hairNoise() }, ...GLOWS, ...GFX, ...TORCH, uEm: EMIT, uKB: KLIGHT.base, uKL: KLIGHT.lamp, uKP: KLIGHT.pend, uKN: KLIGHT.neon, uKF: KLIGHT.fire, uKT: KLIGHT.tree };
/* kind: 'lit' (probes: people, pets, new items), 'limb' (the same for things that bend: the pattern stays on the cloth), 'fur' / 'shell' (skin and hairs of the animals), 'vert' (light baked per vertex), 'map' (light map), 'mapref' (light map + shiny floor) */
export function patch(m, kind) {
  const box = !!m.userData.box, map = kind.startsWith('map'), fur = kind === 'fur' || kind === 'shell', rest = fur || kind === 'limb', lit = rest || kind === 'lit';
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, m.userData.u, { uLM0: m.userData.lm0, uLM1: m.userData.lm1, uLM2: m.userData.lm2 });
    const V = `uniform sampler2D uPal;attribute float mi;flat varying vec4 vA;flat varying vec4 vB;flat varying vec4 vC;centroid varying vec3 vO;centroid varying vec3 vON;centroid varying vec3 vW;varying vec3 vWN;` + (rest ? 'attribute vec3 ro;' : '') + (kind === 'limb' ? 'attribute vec3 rn;' : '') + (fur ? 'attribute vec4 fc;attribute vec3 fw;attribute vec3 cb;varying vec4 vFc;varying float vSh;varying vec3 vFw;varying vec3 vTw;' + (kind === 'shell' ? 'attribute float sh;' : '') : '') + (map ? 'attribute vec2 lmuv;centroid varying vec2 vLM;' : lit ? '' : 'attribute vec4 l0;attribute vec4 l1;centroid varying vec4 vL0;centroid varying vec4 vL1;');
    s.vertexShader = V + '\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      int pi=int(mi+.5);vA=texelFetch(uPal,ivec2(0,pi),0);vB=texelFetch(uPal,ivec2(1,pi),0);vC=texelFetch(uPal,ivec2(2,pi),0);${rest ? 'vO=ro;' : 'vO=position;'}${kind === 'limb' ? 'vON=rn;' : 'vON=normal;'}
      ${fur ? `vFc=fc;float hs=${kind === 'shell' ? 'sh' : '0.'};vSh=hs;{float hl=fc.a*hs;vFw=fw;vec3 k0=cb-normal*dot(cb,normal);transformed+=normal*hl*.64*(1.-.25*hs)+k0*hl*.9*hs;vTw=mat3(modelMatrix)*(k0+normal*.35);}` : ''}
      #ifdef USE_INSTANCING
      vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
      #else
      vW=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*normal;
      #endif
      ` + (map ? 'vLM=lmuv;' : lit ? '' : 'vL0=l0*l0*4.;vL1=l1*l1*4.;'));
    const F = `${box ? `uniform vec3 uBX0,uBX1,uBXC;uniform vec4 uSP[${NS}];uniform vec3 uSC[${NS}];
      vec3 glint(vec3 w,vec3 n,vec3 v,float r,vec3 F0){vec3 S=vec3(0.);for(int i=0;i<${NS};i++){vec3 d=uSP[i].xyz-w;float q=dot(d,d),l0=sqrt(q);vec3 l=d/l0;float nl=dot(n,l);if(nl<=0.||uSC[i].r<.001)continue;float a=max(r*r,.004),b=clamp(a+uSP[i].w/(l0*2.),0.,1.);vec3 h=normalize(l+v);float nh=clamp(dot(n,h),0.,1.),vh=clamp(dot(v,h),0.,1.),c=nh*nh*(b*b-1.)+1.;float D=a*a/(3.1416*c*c),V1=.25/max(mix(nl*max(dot(n,v),.05),1.,.12),.05);S+=uSC[i]*nl*min(D*V1,30.)*(F0+(1.-F0)*pow(1.-vh,5.))*(3600./(q+900.));}return S;}` : ''}${fur ? 'varying vec4 vFc;varying float vSh;varying vec3 vFw;varying vec3 vTw;uniform highp sampler3D uHair;float hairs(vec3 p,vec3 f){float s=0.;for(int i=-3;i<3;i++)s+=texture(uHair,(p+f*float(i)*.15)*.33).r;float a=clamp((s/6.-.5)*2.8+.5,0.,1.);float w=0.;for(int i=-1;i<2;i++)w+=texture(uHair,(p+f*float(i)*.5)*.083+.3).r;return clamp(a+(w/3.-.5)*1.1,0.,1.);}' : ''}uniform sampler2D uNoise;uniform highp sampler2D uSh;uniform sampler2D uRef;uniform mat4 uShM,uRefM;uniform float uShOn,uRefOn,uQ;uniform int uNn;flat varying vec4 vA;flat varying vec4 vB;flat varying vec4 vC;centroid varying vec3 vO;centroid varying vec3 vON;centroid varying vec3 vW;varying vec3 vWN;uniform vec3 uBase,uBase2,uLamp,uNeon,uTree,uFire,uPend,uKB,uKL,uKP,uKN,uKF,uKT;uniform float uEm;uniform vec4 uNA[${NL}],uNB[${NL}],uSky;uniform vec3 uNC[${NL}];
      ${TORCHGLSL}
      float inK(vec3 w){return 1.-smoothstep(-139.,-129.,w.x);}
      vec3 lines(vec3 w,vec3 n){vec3 L=vec3(0.);float side=w.x>133.?1.:w.x<-134.?2.:0.;for(int i=0;i<${NL};i++){if(i>=uNn)break;vec4 a=uNA[i],b=uNB[i];if(abs(b.w-side)>.5)continue;vec3 e=b.xyz-a.xyz;float u=clamp(dot(w-a.xyz,e)/max(dot(e,e),.001),0.,1.);vec3 d=a.xyz+e*u-w;float q=dot(d,d),r2=a.w*a.w;if(q>r2*16.)continue;float l=sqrt(q)+.001;float f=1./(1.+q/r2*3.);f*=f*(1.-q/(r2*16.));L+=uNC[i]*f*clamp(dot(n,d)/l*.8+.2,0.,1.);}return L;}
      ${map ? 'uniform sampler2D uLM0,uLM1,uLM2;centroid varying vec2 vLM;' : lit ? 'uniform highp sampler3D uPA,uPB;uniform vec3 uPlo,uPst,uPn;' : 'centroid varying vec4 vL0;centroid varying vec4 vL1;'}
      float tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(5.));w/=(w.x+w.y+w.z);p/=16.;if(uQ<.5){vec2 c=w.z>.45?p.xy:w.x>w.y?p.yz+.13:p.xz+.37;return texture2D(uNoise,c).r;}vec3 dx=dFdx(p),dy=dFdy(p);float s=0.;if(w.x>.01)s+=textureGrad(uNoise,p.yz+.13,dx.yz,dy.yz).r*w.x;if(w.y>.01)s+=textureGrad(uNoise,p.xz+.37,dx.xz,dy.xz).r*w.y;if(w.z>.01)s+=textureGrad(uNoise,p.xy,dx.xy,dy.xy).r*w.z;return s;}          // a flat wall needs one look at the pattern, not three
      float grain(vec3 q,vec3 n){float w=tri(q*vec3(.35)+3.,n),a=tri(q+w*1.6,n),b=tri(q*3.1+7.,n);return .43+(a-.45)*.42+(b-.45)*.1;}
      float cloth(vec2 p,float kn){vec2 fw=fwidth(p);float far=clamp(1.5-2.2*max(fw.x,fw.y),0.,1.);if(far<=0.)return 0.;
        if(kn>.5){float x=abs(fract(p.x)-.5);float y=p.y*1.25+x*1.3;return ((.5-.5*cos(6.2832*y))*.7+.3*(1.-cos(6.2832*x*2.))*.5-.42)*.42*far;}                 // knitted rows
        vec2 c=floor(p),f=fract(p)-.5;if(mod(c.x+c.y,2.)>.5)f=f.yx;float h=cos(f.y*3.1416)*(.72+.28*cos(f.x*3.1416));return (.55-h)*.27*far;}                // woven threads
      float wavy(vec2 c){return textureLod(uNoise,c*.0125+.2,2.).r*.9+textureLod(uNoise,c*.031+.7,1.5).r*.4;}
      float surf(out float gl){gl=0.;float k=vA.w,sc=vB.w;vec3 p=vO*sc,n=normalize(vON+1e-5);if(k<.5)return .5;
        if(k>13.5){vec2 c=abs(n.z)>.6?vO.xy:abs(n.x)>.6?vO.yz:vO.xz;if(k>14.5)return wavy(c)-.11;float sd=floor(fract(sc)*100.+.5);c=c*max(1.,floor(sc))+vec2(sd*37.1,sd*19.7);float a=sd*2.4;vec2 d=vec2(cos(a),sin(a));float n1=textureLod(uNoise,c*.0042,2.5).r-.47,n2=textureLod(uNoise,c*.0125+.3,1.5).r-.47,n3=texture2D(uNoise,c*.03+.6).r;
          float w=n1*11.+n2*3.2+(n3-.47)*.7,s1=abs(sin(dot(c,d)*.11+w)),s2=abs(sin(dot(c,vec2(-d.y,d.x))*.17+w*.8+2.)),aa=fwidth(s1)*1.2,th=.012+.17*pow(clamp(n2*2.2+.5,0.,1.),4.);float v=1.-smoothstep(th*.25,th+aa,s1);v=max(v,.34*(1.-smoothstep(0.,.55,s1))*smoothstep(.42,.72,n3));v=max(v,.5*(1.-smoothstep(0.,.025+aa,s2))*smoothstep(.4,.62,n3+n1));return .35+.35*clamp(v,0.,1.);}
        if(k>9.5){if(k<10.5)return .52+(tri(vO*.4,n)-.47)*1.5;
          if(k<11.5){float u=(abs(n.x)>.7?vO.y:vO.x)*sc*.22;float w=clamp(fwidth(u)*2.,.02,.5);return .5+smoothstep(-w,w,sin(u*6.2832)-.2)*.24-.0;}
          if(k<12.5){vec2 q=(abs(n.z)>.6?vO.xy:abs(n.x)>.6?vO.yz:vO.xz)*sc*.16;vec2 w=clamp(fwidth(q)*2.,vec2(.02),vec2(.5));vec2 s=smoothstep(-w,w,sin(q*6.2832)-.45);return .42+(s.x+s.y)*.14+(tri(p*3.,n)-.47)*.12;}
          return .5+(tri(vO*3.2*sc,n)-.47)*1.1;}
        if(k<1.5){vec3 w=pow(abs(n),vec3(6.));w/=(w.x+w.y+w.z);float kn=step(2.15,sc);float d=kn>.5?1.3:3.1;float c=0.;if(w.x>.05)c+=w.x*cloth(vO.yz*d,kn);if(w.y>.05)c+=w.y*cloth(vO.xz*d,kn);if(w.z>.05)c+=w.z*cloth(vO.xy*d,kn);return .5+(tri(p*1.5,n)-.47)*.24-c;}
        if(k<2.5||(k>6.5&&k<7.5))return .47+(tri(p*1.6,n)-.47)*.55;
        if(k<5.5||k>7.5){float s2=sc*.16;vec3 v=vO;if(k>7.5){float g=k<8.5?1.:-1.;v=vec3((v.x-g*v.y)*.7071,(g*v.x+v.y)*.7071,v.z);v=v.yxz;n=vec3(0.,0.,1.);}
          vec3 q=(k<3.5||k>7.5)?vec3(v.x,v.y*.07,v.z):k<4.5?vec3(v.x*.07,v.y,v.z):vec3(v.x,v.y,v.z*.07);gl=1.;return grain(q*s2*1.9,n);}
        float a=(vO.x*.9+vO.z*.35)*sc*5.+tri(p,n)*4.;float b=a*3.7+tri(p*2.3,n)*5.;return .5+.17*sin(a)*clamp(1.6-fwidth(a),0.,1.)+.12*sin(b)*clamp(1.6-fwidth(b),0.,1.);}
      float moving(vec3 w,vec3 n){if(uShOn<.5)return 0.;vec4 q=uShM*vec4(w,1.);vec2 c=q.xy*.5+.5;if(any(lessThan(c,vec2(0.)))||any(greaterThan(c,vec2(1.))))return 0.;vec2 m=texture2D(uSh,c).rg;float d=m.x-w.z/60.-.012;if(d<=0.)return 0.;float v=max(m.y-m.x*m.x,.0006);float k=d*d/(v+d*d);return smoothstep(.06,.94,k)*clamp(n.z*2.+1.3,0.,1.);}
      ${lit ? `vec4 pv(sampler3D t,vec3 g,float d){return texture(t,vec3(g.xy/uPn.xy,(d+clamp(g.z,.5,uPn.z-.5)/uPn.z)/6.));}
      vec3 probe(vec3 w,vec3 n){vec3 g=(w-uPlo)/uPst+.5;g=clamp(g,vec3(.5),uPn-.5);vec3 q=n*n,L=vec3(0.);float kk=inK(w);vec3 bs=mix(w.x>133.?uBase2:uBase,uKB,kk),cP=mix(uPend,uKP,kk),cL=mix(uLamp,uKL,kk),cN=mix(uNeon,uKN,kk),cT=mix(uTree,uKT,kk),cF=mix(uFire,uKF,kk);vec3 d=vec3(n.x>0.?0.:1.,n.y>0.?2.:3.,n.z>0.?4.:5.);
        for(int i=0;i<3;i++){float k=i==0?d.x:i==1?d.y:d.z,wt=i==0?q.x:i==1?q.y:q.z;vec4 a=pv(uPA,g,k),b=pv(uPB,g,k);a*=a*4.;b*=b*4.;L+=wt*(a.rgb*bs+a.a*cP+b.r*cL+b.g*cN+b.b*cT+b.a*cF);}return L;}` : ''}`;
    s.fragmentShader = F + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', `float gl;float hS=surf(gl);float isK=step(.5,vA.w);vec3 baseC=mix(vA.rgb,vB.rgb,isK*clamp((hS-.35)/.35,0.,1.));${fur ? `float hr=hairs(vO,normalize(vFw+1e-4));float tone=texture2D(uNoise,vO.xz*.045+vO.y*.03).r;baseC=vFc.rgb*(.55+.5*vSh)*(.8+.4*hr)*(.88+.26*tone);` : ''}${kind === 'shell' ? `{float th=mix(.06,.9,vSh);float aw=clamp(fwidth(hr)*.8,.07,.4);float al=smoothstep(th-aw*.4,th+aw,hr);if(al<.16)discard;diffuseColor.a=al;}` : ''}diffuseColor.rgb*=baseC;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vC.x+gl*(hS-.45)*.5,.04,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vC.y;')
      .replace('#include <normal_fragment_maps>', `if(vA.w>14.5){vec3 q=abs(vON);bool zz=q.z>.6,xx=q.x>.6;vec2 c=zz?vO.xy:xx?vO.yz:vO.xz,e=vec2(.62,0.);vec2 g=vec2(wavy(c+e)-wavy(c-e),wavy(c+e.yx)-wavy(c-e.yx))*vC.w;normal=normalize(normal-(viewMatrix*vec4(zz?vec3(g,0.):xx?vec3(0.,g):vec3(g.x,0.,g.y),0.)).xyz);}else if(vC.w>.01&&uQ>.5){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);float hh=hS*vC.w*mix(1.5,.7,gl);vec2 dh=vec2(dFdx(hh),dFdy(hh));float px=length(sx)+length(sy);dh*=clamp(1.2-px*1.5,0.,1.);
         vec3 gr=sign(det)*(dh.x*r1+dh.y*r2);normal=normalize(abs(det)*normal-gr);}`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance=vA.rgb*vC.z*uEm;')
      .replace('#include <lights_fragment_begin>', `
        vec3 geometryPosition=-vViewPosition;vec3 geometryNormal=normal;vec3 geometryViewDir=normalize(vViewPosition);vec3 wn=normalize(vWN);
        ${lit ? `vec3 wN2=normalize((vec4(normal,0.)*viewMatrix).xyz);float sh=moving(vW,wn);vec3 bL=probe(vW+wn*4.,wN2)*1.12+lines(vW,wN2)*(1.-.3*sh)+torch(vW,wN2);float nv0=clamp(dot(normal,geometryViewDir),0.,1.);float key=clamp(dot(wN2,normalize(vec3(-.35,-.5,.75)))*.6+.4,0.,1.);bL*=(.72+.5*key)*(1.-.38*sh);bL+=bL*pow(1.-nv0,3.)*.35;float mx=max(max(bL.r,bL.g),max(bL.b,.001));bL*=min(1.,(.8+max(0.,mx-.8)*.22)/mx);`
      : `${map ? 'vec3 b0=texture2D(uLM0,vLM).rgb,b1=texture2D(uLM1,vLM).rgb,b2=texture2D(uLM2,vLM).rgb;b0*=b0*4.;b1*=b1*4.;b2*=b2*4.;vec2 fp=b2.rg;' : 'vec3 b0=vL0.rgb,b1=vL1.rgb;vec2 fp=vec2(vL1.a,vL0.a);'}
        float sh=moving(vW,wn);float kk=inK(vW);vec3 bL=b0*mix(vW.x>133.?uBase2:uBase,uKB,kk)*(1.-.52*sh)+(b1.r*mix(uLamp,uKL,kk)+fp.y*mix(uPend,uKP,kk))*(1.-.62*sh)+b1.g*mix(uNeon,uKN,kk)*(1.-.4*kk*sh)+b1.b*mix(uTree,uKT,kk)+fp.x*mix(uFire,uKF,kk);{vec3 tn=normalize((vec4(normal,0.)*viewMatrix).xyz);bL+=torch(vW,tn);}bL+=lines(vW,normalize((vec4(normal,0.)*viewMatrix).xyz))*mix(.3,1.,smoothstep(0.,.3,dot(b0,vec3(.33))))*(1.-.35*sh);${map ? '' : 'float mx=max(max(bL.r,bL.g),max(bL.b,.001));bL*=min(1.,(.9+max(0.,mx-.9)*.25)/mx);'}
        float relief=dot(normal,normalize(mat3(viewMatrix)*vec3(-.35,-.45,.82)))-dot(normalize(vNormal),normalize(mat3(viewMatrix)*vec3(-.35,-.45,.82)));bL*=clamp(1.+relief*.8,.45,1.5);`}
        bL=max(bL,vec3(0.));reflectedLight.indirectDiffuse+=bL*baseC*(1.-vC.y);
        ${map ? `if(uSky.x>.01&&vW.x<131.&&vW.x>-134.&&vW.z>48.){float up=smoothstep(48.,86.,vW.z);vec2 g=wn.z<-.5?vW.xy:vec2(vW.x+vW.y,vW.z*1.4+vW.y*.2);float a0=uSky.y*.02;g=mat2(cos(a0),sin(a0),-sin(a0),cos(a0))*(g-vec2(0.,-140.));float n1=texture2D(uNoise,g*.0016+uSky.y*.0011).r,n2=texture2D(uNoise,g*.0034-uSky.y*.0017+.4).r;float cl=smoothstep(.36,.95,n1*.62+n2*.5)*1.3;vec3 neb=mix(vec3(.05,.16,.62),vec3(.62,.08,.5),smoothstep(.3,.7,n2));if(uSky.z>.5)neb=mix(vec3(.02,.5,.3),vec3(.1,.35,.6),smoothstep(.3,.7,n2));
           vec2 c1=floor(g*.17),f1=fract(g*.17)-.5;float h1=fract(sin(dot(c1,vec2(127.1,311.7)))*43758.5);vec2 o1=(vec2(h1,fract(h1*57.3))-.5)*.7;float st=step(.55,h1)*smoothstep(.1,.015,length(f1-o1))*(.55+.45*sin(uSky.y*1.7+h1*70.));reflectedLight.indirectDiffuse+=(neb*cl*.13+vec3(.75,.85,1.)*st*.75)*up*uSky.x;}` : ''}
        {vec3 F0=mix(vec3(.04),baseC,vC.y);float nv=clamp(dot(normal,geometryViewDir),0.,1.);vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 r=roughnessFactor*c0+c1;float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a4+r.zw;vec3 E=F0*AB.x+AB.y;float oc=clamp(dot(bL,vec3(.5)),.05,1.4);
         #ifdef USE_ENVMAP
         ${box ? `vec3 rv=reflect(-geometryViewDir,normal);rv=normalize((vec4(normalize(mix(rv,normal,pow4(roughnessFactor))),0.)*viewMatrix).xyz);vec3 tb=max((uBX1-vW)/rv,(uBX0-vW)/rv);float td=max(0.,min(min(tb.x,tb.y),tb.z));vec3 rad=textureLod(envMap,envMapRotation*normalize(vW+rv*td-uBXC),roughnessToMip(roughnessFactor)).rgb*envMapIntensity*mix(oc,.75,.5*vC.y)*(1.+vC.y);` : 'vec3 rad=getIBLRadiance(geometryViewDir,normal,roughnessFactor)*oc;'}
         #else
         vec3 rad=vec3(0.);
         #endif
         ${kind === 'mapref' ? `if(uRefOn>.5&&wn.z>.9&&vW.z<1.&&vW.z>-.4){vec4 q=uRefM*vec4(vW,1.);vec2 u=q.xy/q.w*.5+.5;vec3 tn=normal-normalize(vNormal);u+=tn.xy*.05;float lod=1.2+roughnessFactor*4.;rad=(textureLod(uRef,u,lod).rgb*.6+textureLod(uRef,u+vec2(0.,.006),lod+1.).rgb*.4)*1.25;E=E*1.5+.02;}` : ''}
         reflectedLight.indirectSpecular+=rad*E${fur ? '*.35' : ''};${box ? `reflectedLight.indirectSpecular+=glint(vW,normalize((vec4(normal,0.)*viewMatrix).xyz),normalize(cameraPosition-vW),roughnessFactor,F0)${kind === 'mapref' ? '*(uRefOn>.5&&wn.z>.9?0.:1.)' : ''};` : ''}}
         ${fur ? `{vec3 H=normalize(normalize(vec3(-.35,-.5,.75))+normalize(cameraPosition-vW));float th=dot(normalize(vTw),H);reflectedLight.indirectSpecular+=bL*mix(vec3(1.),baseC,.5)*pow(max(0.,1.-th*th),26.)*.16*(.3+hr)*(.3+.7*vSh);}` : ''}`).replace('#include <opaque_fragment>', 'if(!(dot(outgoingLight,vec3(1.))<1e5))outgoingLight=vec3(0.);\n#include <opaque_fragment>').replace('#include <lights_fragment_maps>', '').replace('#include <lights_fragment_end>', '').replace('#include <aomap_fragment>', '');
  }; m.customProgramCacheKey = () => 'dx' + kind + (box ? 'b' : ''); return m;
}
const std = () => new THREE.MeshStandardMaterial({ roughness: 1 });
export const LIMBMAT = patch(std(), 'limb'), FURMAT = patch(std(), 'fur'), SHELLMAT = patch(std(), 'shell'); SHELLMAT.alphaToCoverage = true;
export const LITMAT = patch(std(), 'lit'), BAKEDMAT = patch(std(), 'vert');
function mapMat(a, b, c, ref) { const m = std(); m.userData = { lm0: { value: a }, lm1: { value: b }, lm2: { value: c } }; return patch(m, ref ? 'mapref' : 'map'); }
export async function inflate(b64) { const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); return new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); }
/* light probes → two small 3D textures; probes that ended up inside furniture borrow the light of their neighbours */
async function loadProbes(...grids) { useProbes(await probeGrid(...grids)); }
export const useProbes = p => { GFX.uPA.value = p.t[0]; GFX.uPB.value = p.t[1]; GFX.uPlo.value.fromArray(p.lo); GFX.uPst.value.fromArray(p.st); GFX.uPn.value.fromArray(p.n); }, probesNow = () => ({ t: [GFX.uPA.value, GFX.uPB.value], lo: GFX.uPlo.value.toArray(), st: GFX.uPst.value.toArray(), n: GFX.uPn.value.toArray() });
export async function probeGrid(...grids) {
  const [A] = grids, st = A.st, lo = [0, 1, 2].map(a => Math.min(...grids.map(g => g.lo[a]))), [nx, ny, nz] = [0, 1, 2].map(a => Math.max(...grids.map(g => Math.round((g.lo[a] - lo[a]) / st[a]) + g.n[a]))), n = nx * ny * nz, T = [0, 1].map(() => new Uint8Array(n * 6 * 4)), ok = new Uint8Array(n), v = new Float32Array(n * 48);
  for (const p of grids) { const d = await inflate(p.d), [mx, my, mz] = p.n, m = mx * my * mz, o = [0, 1, 2].map(a => Math.round((p.lo[a] - lo[a]) / st[a])), at = (c, i, k) => d[c * m * 6 + i * 6 + k];                    // every room has its own grid on the same raster; here they become one
    for (let z = 0; z < mz; z++) for (let y = 0; y < my; y++) for (let x = 0; x < mx; x++) { const i = (z * my + y) * mx + x, j = ((z + o[2]) * ny + y + o[1]) * nx + x + o[0]; let s = 0; for (let k = 0; k < 6; k++) { for (let c = 0; c < 8; c++) v[j * 48 + k * 8 + c] = at(c, i, k); s += at(0, i, k) + at(1, i, k) + at(2, i, k); } ok[j] = s > 18 * 16; } }
  for (let it = 0; it < 6; it++) { const add = []; for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const i = (z * ny + y) * nx + x; if (ok[i]) continue; let c = 0; const a = new Float32Array(48); for (const [X, Y, Z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const q = x + X, w = y + Y, e = z + Z; if (q < 0 || w < 0 || e < 0 || q >= nx || w >= ny || e >= nz) continue; const j = (e * ny + w) * nx + q; if (ok[j]) { c++; for (let t = 0; t < 48; t++) a[t] += v[j * 48 + t]; } } if (c) add.push([i, a, c]); } for (const [i, a, c] of add) { ok[i] = 1; for (let t = 0; t < 48; t++) v[i * 48 + t] = a[t] / c; } }
  for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) for (let c = 0; c < 8; c++) T[c >> 2][(k * n + i) * 4 + (c & 3)] = v[i * 48 + k * 8 + c];
  return { t: T.map(d => { const t = new THREE.Data3DTexture(d, nx, ny, nz * 6); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; }), lo, st, n: [nx, ny, nz] };
}

/* ---------- the room file written by Blender ---------- */
export async function loadRoom(...files) { await loadProbes(...files.map(R => R.probes)); const all = {}; for (const [i, R] of files.entries()) for (const [k, n] of Object.entries(await loadFile(R))) { n.kitchen = i === 1; if (n.kitchen && k === 'shell') { n.name = 'kshell'; all.kshell = n; } else all[k] = n; } return all; }
async function loadFile(R) {
  const map = R.pal.map(([c, c2, rough, metal, emit, kind, scale, bump]) => mat(c, rough, { metal, emit, kind, scale, bump, c2 }));
  const buf = await inflate(R.bin);
  const tex = async u => { const i = new Image(); i.src = u; await i.decode(); const t = new THREE.Texture(i); t.flipY = true; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  const lm = [await tex(R.lm0), await tex(R.lm1), await tex(R.lm2)], mm = mapMat(...lm, true); mm.userData.plain = mapMat(...lm, false); let p = 0; const nodes = {};
  for (const { n, v, i, lo, sc } of R.nodes) {
    const col = k => buf.subarray(p + k * v, p + (k + 1) * v), pos = new Float32Array(v * 3), nor = new Int8Array(v * 4), mi = new Uint16Array(v), sh = n === 'shell';
    for (let a = 0; a < 3; a++) { const l = col(a * 2), h = col(a * 2 + 1), N = col(6 + a); for (let q = 0; q < v; q++) { pos[q * 3 + a] = lo[a] + (l[q] | h[q] << 8) / 65535 * sc[a]; nor[q * 4 + a] = N[q] << 24 >> 24; } }
    const M = col(9), M2 = col(10); for (let q = 0; q < v; q++) mi[q] = map[M[q] | M2[q] << 8];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('mi', new THREE.BufferAttribute(mi, 1));
    if (sh) { const u = new Uint16Array(v * 2); for (let a = 0; a < 2; a++) { const l = col(11 + a * 2), h = col(12 + a * 2); for (let q = 0; q < v; q++) u[q * 2 + a] = l[q] | h[q] << 8; } g.setAttribute('lmuv', new THREE.BufferAttribute(u, 2, true)); }
    else for (const [nm, o] of [['l0', 11], ['l1', 15]]) { const u = new Uint8Array(v * 4); for (let a = 0; a < 4; a++) { const c = col(o + a); for (let q = 0; q < v; q++) u[q * 4 + a] = c[q]; } g.setAttribute(nm, new THREE.BufferAttribute(u, 4, true)); }
    p += 19 * v; const ix = new Uint32Array(i); let run = 0; for (let q = 0; q < i; q++) { run += (buf[p + q] | buf[p + i + q] << 8 | buf[p + 2 * i + q] << 16 | buf[p + 3 * i + q] << 24); ix[q] = run; } p += 4 * i;
    g.setIndex(new THREE.BufferAttribute(ix, 1)); const o = new THREE.Mesh(g, sh ? mm : BAKEDMAT); o.name = n; nodes[n] = o;
  } for (const n of ['trim', 'porch']) if (nodes[n]) chunks(nodes[n]); return nodes;
}
/* a floor of its own (floors.js): its meshes and its light, nothing is joined with the house */
export async function loadAnnex(R) { return { N: await loadFile(R), probes: await probeGrid(R.probes) }; }
/* a hole for a doorway: what is inside the box [x0, x1, y0, y1, z0, z1] is cut out of the mesh, triangles on its edge are divided */
export function cutHole(mesh, box, piece) {
  const g = mesh.geometry, A = Object.entries(g.attributes), I = g.index.array, P = g.attributes.position.array, out = A.map(() => []), ix = [], n0 = g.attributes.position.count; let extra = 0, hit = false; const lo = [box[0], box[2], box[4]], hi = [box[1], box[3], box[5]];
  const val = v => v < n0 ? A.map(([, a]) => Array.from(a.array.subarray(v * a.itemSize, (v + 1) * a.itemSize))) : new Error();
  for (let i = 0; i < I.length; i += 3) { const T = [I[i], I[i + 1], I[i + 2]]; let away = false; for (let a = 0; a < 3 && !away; a++) { const q = T.map(v => P[v * 3 + a]); if (Math.max(...q) <= lo[a] + 1e-3 || Math.min(...q) >= hi[a] - 1e-3) away = true; } if (away) { ix.push(...T); continue; }
    hit = true; const pi = A.findIndex(([k]) => k === 'position'); let poly = T.map(val); const keep = L => { if (L.length < 3) return; const b = n0 + extra; for (const v of L) { v.forEach((d, k) => out[k].push(...d)); extra++; } for (let k = 1; k < L.length - 1; k++) ix.push(b, b + k, b + k + 1); };
    for (let a = 0; a < 3 && poly.length > 2; a++) for (const [lim, s] of [[lo[a], 1], [hi[a], -1]]) { const inn = [], off = []; for (let k = 0; k < poly.length; k++) { const u = poly[k], v = poly[(k + 1) % poly.length], du = (u[pi][a] - lim) * s, dv = (v[pi][a] - lim) * s; (du >= 0 ? inn : off).push(u); if (du >= 0 !== dv >= 0) { const t = du / (du - dv), m = u.map((d, j) => A[j][0] === 'mi' ? d : d.map((x, c) => x + (v[j][c] - x) * t)); inn.push(m); off.push(m); } } keep(off); poly = inn; } if (piece && poly.length > 2) piece.push(poly); }
  if (hit) { A.forEach(([k, a], j) => { const D = new a.array.constructor(a.array.length + out[j].length); D.set(a.array); D.set(out[j].map(v => a.array instanceof Float32Array ? v : Math.round(v)), a.array.length); g.setAttribute(k, new THREE.BufferAttribute(D, a.itemSize, a.normalized)); }); g.setIndex(new THREE.BufferAttribute(new Uint32Array(ix), 1)); } for (const c of mesh.children) if (c.isMesh) cutHole(c, box, piece);
}
/* the same, but what was inside the box is not thrown away: it comes back as a mesh of its own, with its colours and baked light (hatch.js: a lid that is the floor itself) */
export function cutOut(mesh, box) {
  const L = [], A = Object.entries(mesh.geometry.attributes); cutHole(mesh, box, L); const D = A.map(() => []), I = []; let n = 0; for (const p of L) { for (const v of p) v.forEach((d, k) => D[k].push(...d)); for (let k = 1; k < p.length - 1; k++) I.push(n, n + k, n + k + 1); n += p.length; }
  const g = new THREE.BufferGeometry(); A.forEach(([k, a], j) => g.setAttribute(k, new THREE.BufferAttribute(new a.array.constructor(a.array instanceof Float32Array ? D[j] : D[j].map(Math.round)), a.itemSize, a.normalized))); g.setIndex(I); const o = new THREE.Mesh(g, mesh.material); o.noShadow = true; return o;
}
/* One mesh that surrounds the player is always drawn whole. Cut it into compact pieces, so that those behind the camera are skipped.
   The first piece stays in the mesh, the rest become its children: they hide and move together with it. No triangle changes. */
export function chunks(mesh, most = 7000) {
  const g = mesh.geometry, I = g.index.array, P = g.attributes.position.array, mid = (t, a) => (P[I[t * 3] * 3 + a] + P[I[t * 3 + 1] * 3 + a] + P[I[t * 3 + 2] * 3 + a]) / 3, parts = [];
  const cut = L => { if (L.length <= most) { parts.push(L); return; } const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const t of L) for (let a = 0; a < 3; a++) { const v = mid(t, a); if (v < lo[a]) lo[a] = v; if (v > hi[a]) hi[a] = v; }
    let a = 0; for (const b of [1, 2]) if (hi[b] - lo[b] > hi[a] - lo[a]) a = b; const m = (lo[a] + hi[a]) / 2, A = L.filter(t => mid(t, a) < m), B = L.filter(t => mid(t, a) >= m); if (!A.length || !B.length) { parts.push(L); return; } cut(A); cut(B); };
  const every = Uint32Array.from({ length: I.length / 3 }, (_, t) => t); for (const L of [every.filter(t => mid(t, 0) < 133), every.filter(t => mid(t, 0) >= 133)]) if (L.length) cut(L); if (parts.length < 2) return mesh;
  const at = new Int32Array(g.attributes.position.count);
  const geos = parts.map(L => { at.fill(-1); const ix = new Uint32Array(L.length * 3), use = []; let k = 0; for (const t of L) for (let c = 0; c < 3; c++) { const v = I[t * 3 + c]; if (at[v] < 0) { at[v] = use.length; use.push(v); } ix[k++] = at[v]; }
    const o = new THREE.BufferGeometry(); for (const n in g.attributes) { const { array: S, itemSize: z, normalized } = g.attributes[n], D = new S.constructor(use.length * z); use.forEach((v, i) => { for (let c = 0; c < z; c++) D[i * z + c] = S[v * z + c]; }); o.setAttribute(n, new THREE.BufferAttribute(D, z, normalized)); }
    o.setIndex(new THREE.BufferAttribute(ix, 1)); return o; });
  mesh.geometry = geos[0]; for (const q of geos.slice(1)) { const o = new THREE.Mesh(q, mesh.material); o.name = mesh.name; mesh.add(o); } return mesh;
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
  constructor(list, seg = 9, ring = 10) { this.n = list.length; this.seg = seg; this.ring = ring; const per = (seg + 7) * ring, I = [], M = []; this.per = per; const RO = [], RN = []; list.forEach((m, k) => { tubeIndex(I, k * per, seg, ring, true, false); for (let i = 0; i < per; i++) { M.push(m); const a = (i % ring) / ring * 6.28318, c = Math.cos(a), q = Math.sin(a); RO.push(c * 1.5 + k * 9, q * 1.5, Math.floor(i / ring) / (seg + 6) * 11); RN.push(c, q, 0); } });
    const g = new THREE.BufferGeometry(); this.P = new Float32Array(per * this.n * 3); this.N = new Float32Array(per * this.n * 3); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N, 3)); g.setAttribute('mi', new THREE.Float32BufferAttribute(M, 1)); g.setAttribute('ro', new THREE.Float32BufferAttribute(RO, 3)); g.setAttribute('rn', new THREE.Float32BufferAttribute(RN, 3)); g.setIndex(I); this.mesh = new THREE.Mesh(g, LIMBMAT); this.mesh.frustumCulled = false; }
  set(k, pts, r) { tubeFill(this.P, this.N, k * this.per, pts, r, this.seg, this.ring, true, false); }
  done() { this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.normal.needsUpdate = true; }
}

/* ---------- fur: a skin plus thin layers of hair above it. Paint = [colour or (x,y,z,nx,ny,nz) => colour, hair length, the way it grows] ---------- */
export const SHELLS = 14, HAIRLAYER = 2; let most = SHELLS; export const hairs = n => { most = n; };                       // fewer layers on weaker computers …
export const hairLod = (L, d) => { const n = d > 210 ? 0 : Math.min(most, d > 120 ? 5 : d > 70 ? 9 : SHELLS); for (const m of L) { m.visible = n > 0; if (n) m.geometry.instanceCount = n; } };   // … and far away
export const blend = (a, b, u) => { u = Math.max(0, Math.min(1, u)); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
const FURM = mat('#ffffff', .8);
function coat(geo) {                                                                       // geometry with fc, ro, fw, cb → skin + hairs in one group
  const n = geo.attributes.position.count; if (!geo.attributes.mi) geo.setAttribute('mi', new THREE.Float32BufferAttribute(new Array(n).fill(FURM), 1));
  const h = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'mi', 'fc', 'ro', 'fw', 'cb']) h.setAttribute(k, geo.attributes[k]); h.setIndex(geo.index); h.setAttribute('sh', new THREE.InstancedBufferAttribute(Float32Array.from({ length: SHELLS }, (_, i) => (i + 1) / SHELLS), 1)); h.instanceCount = SHELLS;
  const skin = new THREE.Mesh(geo, FURMAT), hair = new THREE.Mesh(h, SHELLMAT); hair.noShadow = true; hair.layers.set(HAIRLAYER); hair.frustumCulled = false; const g = new THREE.Group(); g.add(skin, hair); return g;
}
const BACK = () => [-1, 0, -.4];
export function fur(fn) { const g = new G(), P = []; fn(g, (c, l = .5, f = BACK) => { P.push([typeof c === 'string' ? (v => () => v)(lin(c)) : c, l, f]); return P.length - 1; }); const geo = g.geo(), A = g.a, n = A.M.length, fc = new Float32Array(n * 4), fw = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const [c, l, f] = P[A.M[i]], q = [A.P[i * 3], A.P[i * 3 + 1], A.P[i * 3 + 2], A.N[i * 3], A.N[i * 3 + 1], A.N[i * 3 + 2]]; fc.set(c(...q), i * 4); fc[i * 4 + 3] = typeof l === 'function' ? l(...q) : l; const d = f(...q), k = d[0] * q[3] + d[1] * q[4] + d[2] * q[5], t = [d[0] - q[3] * k, d[1] - q[4] * k, d[2] - q[5] * k], m = Math.hypot(...t) || 1; fw.set(t.map(v => v / m), i * 3); }
  geo.deleteAttribute('mi'); geo.setAttribute('fc', new THREE.BufferAttribute(fc, 4)); geo.setAttribute('ro', new THREE.Float32BufferAttribute(A.P, 3)); const W = new THREE.BufferAttribute(fw, 3); geo.setAttribute('fw', W); geo.setAttribute('cb', W); return coat(geo); }
export class FurLimbs extends Limbs {                                                      // list of [(u, angle) => colour, u => hair length, which way the hair hangs]
  constructor(list, seg = 8, ring = 10) { super(list.map(() => FURM), seg, ring); const g = this.mesh.geometry, N = this.per * this.n, fc = new Float32Array(N * 4), fw = new Float32Array(N * 3), cb = new Float32Array(N * 3); list.forEach(([c, l, d = [-.35, 0, -1]], k) => { for (let i = 0; i < this.per; i++) { const u = Math.max(0, Math.min(1, (Math.floor(i / ring) - 3) / seg)), o = k * this.per + i; fc.set(c(u, (i % ring) / ring * 6.28318), o * 4); fc[o * 4 + 3] = l(u); fw[o * 3 + 2] = 1; cb.set(d, o * 3); } }); g.deleteAttribute('rn'); g.setAttribute('fc', new THREE.BufferAttribute(fc, 4)); g.setAttribute('fw', new THREE.BufferAttribute(fw, 3)); g.setAttribute('cb', new THREE.BufferAttribute(cb, 3)); const m = coat(g); m.children[0].frustumCulled = false; this.mesh = m; this.g = g; }
  done() { this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true; }
}
