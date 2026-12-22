# Graphics pipeline plan

## Target
- Renderer: Three.js with WebGL as the baseline.
- Visual target: AAA-inspired realism and cinematic art direction.
- Performance target: stable 60 FPS at 1080p on a mid-range PC similar to RTX 3060 12 GB / i5-12400 / 32 GB RAM.
- This target must be verified in the real project; it is not a performance guarantee.

## Recommended pipeline
1. **Scene foundation:** correct camera, scale, color management, tone mapping, exposure, and environment.
2. **Lighting:** baked/static lighting where practical; limited dynamic lights; selective shadows.
3. **Materials:** PBR maps, consistent roughness, normal detail, controlled texture resolution.
4. **Assets:** GLB/glTF, meshopt geometry compression, KTX2/Basis textures where appropriate, LODs.
5. **World rendering:** instancing, frustum culling, spatial chunks, distance-based detail.
6. **Effects:** restrained fog, particles, bloom, water and foliage shaders with quality tiers.
7. **Profiling:** frame time, draw calls, triangles, CPU profile, GPU timing where available.
8. **Polish:** camera motion, animation timing, color grading, sound/visual feedback, UI.

## Important trade-offs
- Real-time GI, ray tracing, large shadow maps, planar reflections, volumetric ray marching, and many transparent layers can be expensive.
- Use baked lighting, environment maps, approximations, and selective effects to retain much of the visual impression at lower cost.
- Do not assume WebGPU automatically makes a scene faster. Treat it as an optional experimental path until tested across target browsers/devices.
