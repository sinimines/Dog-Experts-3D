/* The picture: shadows of everything that moves, reflections on the polished floor, soft shading in corners (N8AO), glow, final colour.
   Three quality steps; «auto» steps down by itself when a computer can't keep up. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { N8AOPass } from 'n8ao';
import { GFX, GLOWS, TORCH, hairs, SHELLS } from './mesh.js';
const CLR = new THREE.Color(0, 0, 0);
export const MOVING = 1;                                                     // layer of the things that throw a live shadow
export const WIDE = { room: null };                                       // the wardrobe: while it is drawn, the shadow picture reaches back to it (wardrobe.js)
const SOLID = 3; export const solid = o => { o.traverse(q => { if (q.isMesh) q.layers.enable(SOLID); }); return o; };                    // things that stop the light of the torch
export const moving = o => { o.traverse(q => { if (q.isMesh && !q.noShadow) q.layers.enable(MOVING); }); return o; };
export class Picture {
  constructor(R, scene, cam) {
    this.R = R; this.scene = scene; this.cam = cam; this.before = []; const hf = { type: THREE.HalfFloatType };
    this.comp = new EffectComposer(R, new THREE.WebGLRenderTarget(4, 4, hf)); this.plain = new RenderPass(scene, cam); this.ao = new N8AOPass(scene, cam, 4, 4); Object.assign(this.ao.configuration, { aoRadius: 9, distanceFalloff: 1, intensity: 2.6, gammaCorrection: false, halfRes: true, depthAwareUpsampling: true, transparencyAware: false }); this.ao.autoDetectTransparency = false; this.ao.configuration.color = new THREE.Color('#1a0a18'); if (this.ao.beautyRenderTarget) this.ao.beautyRenderTarget.samples = 4;
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .42, .7, .92);
    this.final = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, warm: { value: 0 }, px: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;uniform sampler2D tDiffuse;uniform float t,warm;uniform vec2 px;
      vec3 tone(vec3 c){c=max(c,0.);return c/(1.+c);}float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 c=texture2D(tDiffuse,v).rgb;c=max(c,0.);
       /* no smoothing by the video card at the lowest step: jagged edges are found and blurred along themselves here */
       if(px.x>0.){float m=sqrt(lum(tone(c))),a=sqrt(lum(tone(texture2D(tDiffuse,v+px*vec2(-1.,-1.)).rgb))),b=sqrt(lum(tone(texture2D(tDiffuse,v+px*vec2(1.,-1.)).rgb))),d=sqrt(lum(tone(texture2D(tDiffuse,v+px*vec2(-1.,1.)).rgb))),e=sqrt(lum(tone(texture2D(tDiffuse,v+px).rgb)));float lo=min(m,min(min(a,b),min(d,e))),hi=max(m,max(max(a,b),max(d,e)));
        if(hi-lo>max(.04,hi*.12)){vec2 g=vec2((d+e)-(a+b),(a+d)-(b+e));float k=1./(min(abs(g.x),abs(g.y))+max((a+b+d+e)*.03,.008));g=clamp(g*k,-6.,6.)*px;vec3 p=max((texture2D(tDiffuse,v-g*.1667).rgb+texture2D(tDiffuse,v+g*.1667).rgb)*.5,0.),q=p*.5+(max(texture2D(tDiffuse,v-g*.5).rgb,0.)+max(texture2D(tDiffuse,v+g*.5).rgb,0.))*.25;float w=sqrt(lum(tone(q)));c=w<lo||w>hi?p:q;}}vec2 q=v-.5;c*=1.-dot(q,q)*.62;c=mix(c,c*vec3(1.1,1.,.86)+vec3(.012,.004,0.),warm);
       float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.07);vec3 x=max(c-.72,0.);c=min(c,.72)+x/(1.+x*2.4);                        // soft shoulder instead of clipping
       c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.1);c+=(h(v*917.+fract(t))-.5)/255.*1.6;gl_FragColor=vec4(c,1.);}` });
    for (const p of [this.plain, this.ao, this.bloom, this.final]) this.comp.addPass(p);
    /* one picture from above, only of what moves */
    this.sc = new THREE.OrthographicCamera(-252, 252, 175, -175, 1, 260); this.sc.up.set(0, 1, 0); this.sc.layers.set(MOVING); this.sc.updateProjectionMatrix(); this.over(0);
    /* what the torch sees (only while somebody holds one) */
    this.tc = new THREE.PerspectiveCamera(74, 1, 1, 420); this.tc.up.set(0, 0, 1); this.tc.layers.set(MOVING); this.tc.layers.enable(SOLID); this.tt = new THREE.WebGLRenderTarget(1024, 1024, { depthTexture: new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.tm = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }); TORCH.uTS.value = this.tt.depthTexture;
    /* the picture keeps the height of the highest moving thing (and its square), then it is blurred: soft shadows without grain */
    const W = 2048, Hh = 1424, o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }; this.st = new THREE.WebGLRenderTarget(W, Hh, o); this.s2 = new THREE.WebGLRenderTarget(W, Hh, { ...o, depthBuffer: false }); this.s3 = new THREE.WebGLRenderTarget(W, Hh, { ...o, depthBuffer: false });
    this.sm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying float h;void main(){vec4 w=modelMatrix*vec4(position,1.);h=clamp(w.z,0.,60.)/60.;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying float h;void main(){gl_FragColor=vec4(h,h*h,0.,1.);}' });
    this.bl = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { m: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;uniform highp sampler2D m;uniform vec2 d;void main(){vec2 s=texture2D(m,v).rg*.2;s+=(texture2D(m,v+d).rg+texture2D(m,v-d).rg)*.18;s+=(texture2D(m,v+d*2.).rg+texture2D(m,v-d*2.).rg)*.12;s+=(texture2D(m,v+d*3.).rg+texture2D(m,v-d*3.).rg)*.07;s+=(texture2D(m,v+d*4.).rg+texture2D(m,v-d*4.).rg)*.03;gl_FragColor=vec4(s,0.,1.);}' }));
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...hf, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.rc = new THREE.PerspectiveCamera(); this.rc.rotation.order = 'ZXY'; this.clip = [new THREE.Plane(new THREE.Vector3(0, 0, 1), -.4)];
    GFX.uSh.value = this.s3.texture; GFX.uRef.value = this.rt.texture; this.set(2);
  }
  /* the shadow picture covers the two old rooms; in the kitchen it slides over there. While the wardrobe is seen it grows instead of sliding, so that nobody loses the shadow on either side of its door */
  over(x, py = 0) { const far = py > 400, s = this.sc; let c = far ? (x > -10 ? 188 : -206) : 105 + Math.max(-200, Math.min(0, x + 30)), y = far ? 800 : -143, w = 252, h = 175; if (!far && WIDE.room?.visible) { const x0 = Math.min(c - w, -236), x1 = Math.max(c + w, -40); c = (x0 + x1) / 2; w = (x1 - x0) / 2; y = -199; h = 231; } if (this.cx === c && this.cy === y && s.right === w) return; this.cx = c; this.cy = y; if (s.right !== w || s.top !== h) { s.left = -w; s.right = w; s.top = h; s.bottom = -h; s.updateProjectionMatrix(); } s.position.set(c - 24, y - 30, 180); s.lookAt(c, y, 0); s.updateMatrixWorld(); GFX.uShM.value.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse); }
  torch() { const c = TORCH.uTC.value; if (c.r + c.g < .002) return; const { R, scene, tc } = this, p = TORCH.uTP.value, d = TORCH.uTD.value; tc.position.copy(p); tc.lookAt(p.x + d.x, p.y + d.y, p.z + d.z); tc.updateMatrixWorld(); TORCH.uTM.value.multiplyMatrices(tc.projectionMatrix, tc.matrixWorldInverse); const bg = scene.background; scene.background = null; scene.overrideMaterial = this.tm; R.setRenderTarget(this.tt); R.clear(); R.render(scene, tc); scene.overrideMaterial = null; scene.background = bg; }
  /* smoothing of edges by the video card: 4 points a pixel, 2, none. Only the target that the scene is drawn into needs it. Shadows of the moving things: a smaller picture is enough on a small computer */
  target(q) { const { comp } = this, n = q === 1 ? 2 : 0; for (const t of [comp.renderTarget1, comp.renderTarget2]) if (t.samples !== n) { t.samples = n; t.dispose(); } const w = [768, 1024, 2048][q], h = Math.round(w * 1424 / 2048); for (const t of [this.st, this.s2, this.s3]) if (t.width !== w) t.setSize(w, h); this.sw = w; this.sh = h; }
  set(q) { this.q = q; this.target(q); GFX.uQ.value = q; this.ao.enabled = q > 1; this.plain.enabled = q < 2; this.bloom.enabled = q > 0; GFX.uShOn.value = 1; GFX.uRefOn.value = q > 1 ? 1 : 0; hairs([4, 6, SHELLS][q]); }
  size(w, h, dpr) { this.comp.setPixelRatio(dpr); this.comp.setSize(w, h); this.ao.setSize(Math.floor(w * dpr), Math.floor(h * dpr)); this.rt.setSize(Math.max(8, w * dpr >> 1), Math.max(8, h * dpr >> 1)); this.pw = 1 / (w * dpr); this.ph = 1 / (h * dpr); }
  shadows() { const { R, scene } = this; const bg = scene.background; scene.background = null; scene.overrideMaterial = this.sm; const cc = R.getClearColor(new THREE.Color()), ca = R.getClearAlpha(); R.setClearColor(CLR, 1); R.setRenderTarget(this.st); R.clear(); R.render(scene, this.sc); R.setClearColor(cc, ca); scene.overrideMaterial = null; scene.background = bg;
    const u = this.bl.material.uniforms; u.m.value = this.st.texture; u.d.value.set(1.6 / Math.min(2048, this.sw * 1.6) * 252 / this.sc.right, 0); R.setRenderTarget(this.s2); this.bl.render(R); u.m.value = this.s2.texture; u.d.value.set(0, 1.6 / Math.min(1424, this.sh * 1.6) * 175 / this.sc.top); R.setRenderTarget(this.s3); this.bl.render(R); }
  draw(t) {
    const { R, scene, cam } = this, inside = cam.position.y > -286 || cam.position.x < -134; for (const f of this.before) f(R, scene); scene.updateMatrixWorld(); this.over(cam.position.x, cam.position.y); this.torch(); if (this.cut) this.cut(); this.n = (this.n || 0) + 1; { let k = 0; GLOWS.uNC.value.forEach((c, i) => { if (c.r + c.g + c.b > .002) k = i + 1; }); GFX.uNn.value = k; } this.final.uniforms.px.value.set(this.q ? 0 : this.pw, this.q ? 0 : this.ph);
    if (this.q || this.n % 2) this.shadows();
    GFX.uRefOn.value = this.q > 1 && !this.dull ? 1 : 0; if (this.q > 1 && inside && this.shells && !this.dull) { const c = this.rc, p = cam.position, d = new THREE.Vector3(0, 0, -1).transformDirection(cam.matrixWorld), u = new THREE.Vector3(0, 1, 0).transformDirection(cam.matrixWorld); c.projectionMatrix.copy(cam.projectionMatrix); c.projectionMatrixInverse.copy(cam.projectionMatrixInverse); c.position.set(p.x, p.y, -p.z); c.up.set(u.x, u.y, -u.z); c.lookAt(p.x + d.x, p.y + d.y, -p.z - d.z); c.layers.mask = cam.layers.mask & ~4; c.updateMatrixWorld(); GFX.uRefM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
      const sh = this.shells, m = sh.map(o => o.material); sh.forEach((o, i) => { o.material = m[i].userData.plain; }); const cp = R.clippingPlanes; R.clippingPlanes = this.clip; const s0 = GFX.uShOn.value; const out = (this.outdoors || []).filter(o => o.visible); for (const o of out) o.visible = false;                                   // the snow outside must not shine through the edge of the floor
      R.setRenderTarget(this.rt); R.clear(); R.render(scene, c); for (const o of out) o.visible = true; R.clippingPlanes = cp; GFX.uShOn.value = s0; sh.forEach((o, i) => { o.material = m[i]; }); }
    if (this.q > 1) { const s = this.smoky && this.smoky() > 6; if (s !== this.ao.configuration.transparencyAware) this.ao.configuration.transparencyAware = s; }
    R.setRenderTarget(null); this.final.uniforms.t.value = t; this.comp.render();
  }
}
