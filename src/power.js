/* Electricity in the house. Everything that glows by itself (screens, neon, bulbs, their halos) is multiplied by one number, so the power can go out everywhere at once.
   Garlands hang on another one: they can work from the power station. Pictures answer to the torch. userData.free = burns without electricity, userData.gar = garland, userData.screen = black when off. */
import { TORCH, TORCHGLSL } from './mesh.js';
export const POW = { value: 1 }, GAR = { value: 1 };
export function wire(scene, skip = new Set()) {
  const walk = o => { if (skip.has(o)) return; for (const m of [].concat(o.material || [])) if ((m.isMeshBasicMaterial || m.isSpriteMaterial) && !m.userData.free && !m.userData.wired) {
      const pic = m.isMeshBasicMaterial && m.map && !m.transparent && !m.userData.screen, u = m.userData.gar ? GAR : POW; m.userData.wired = 1;
      m.onBeforeCompile = s => { s.uniforms.uPw = u; if (pic) { Object.assign(s.uniforms, TORCH); s.vertexShader = 'varying vec3 vPw;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvPw=(modelMatrix*vec4(transformed,1.)).xyz;'); }
        s.fragmentShader = (pic ? 'varying vec3 vPw;' + TORCHGLSL : '') + 'uniform float uPw;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight*=${pic ? 'vec3(.03+.97*uPw)+(uTC.r>.002?uTC*beam(vPw)*.7:vec3(0.))' : 'uPw'};\n#include <opaque_fragment>`); };
      m.customProgramCacheKey = () => 'pw' + (pic ? 1 : 0) + (m.userData.gar ? 1 : 0); m.needsUpdate = true; } o.children.forEach(walk); };
  walk(scene);
}
