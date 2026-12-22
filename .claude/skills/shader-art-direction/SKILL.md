---
name: shader-art-direction
description: Design efficient, art-directed GLSL shaders and visual effects for Three.js/WebGL, including materials, water, foliage, particles, atmosphere, and stylized realism.
---

# Shader and visual effects engineering

## Design principles
- Build effects around a visual reference and a clear art-direction goal.
- Prefer a few high-quality, coherent effects over many generic effects.
- Keep shader code readable, parameterized, and documented.
- Use the minimum texture samples and math needed for the desired result.
- Avoid unbounded loops, expensive procedural noise stacks, and unnecessary screen-space sampling.
- Use derivatives and precision deliberately; test on target hardware.
- Keep shader variants limited to avoid shader compilation stutter and program proliferation.

## Three.js integration
- Check the installed version and renderer path first.
- Use supported material hooks or custom ShaderMaterial/RawShaderMaterial only when appropriate.
- Preserve expected lighting, tone mapping, and color-space behavior.
- Handle transparency, depth writing, and double-sided rendering deliberately.
- Provide graceful fallbacks for unsupported extensions and lower quality tiers.

## Effects guidance
- Water: use restrained normal-map motion, Fresnel, depth tint, and limited reflection approximation; avoid costly multi-pass reflections by default.
- Foliage: use vertex wind with low-cost noise, alpha-tested cards carefully, and instancing; control overdraw.
- Fog: prefer simple distance/height fog before volumetric ray marching.
- Particles: use pooled/instanced particles and cap count by quality tier.
- Skin/cloth: use material response and texture detail before expensive subsurface or layered effects.
- Bloom: use a restrained thresholded pass and measure its full-screen cost.
- Reflections: prefer environment maps or selective approximations before real-time planar reflections.

## Validation
Test at target resolution and quality presets. Check artifacts, banding, aliasing, temporal instability, and shader compile errors.
