---
name: asset-pipeline
description: Create and integrate optimized game-ready 3D assets for Three.js, focusing on glTF/GLB, PBR textures, mesh quality, compression, LODs, and reliable loading.
---

# Asset pipeline

## Preferred runtime format
Use glTF 2.0 / GLB for runtime assets unless the project has a justified alternative.

## Asset review
For each asset inspect:
- triangle count and silhouette;
- mesh and material count;
- texture dimensions and color spaces;
- UV quality and texel density;
- animation clips and skeleton complexity;
- transparency and alpha overdraw;
- scale, origin, and naming;
- LOD availability.

## Optimization
- Use meshopt compression where supported and correctly configured.
- Use KTX2/Basis texture compression when the project's loader/transcoder pipeline supports it.
- Generate LODs based on screen-space importance, not a fixed arbitrary ratio.
- Reuse materials and textures where visually appropriate.
- Use instancing for repeated props.
- Keep collision meshes separate and simple.
- Avoid loading unused animation clips and oversized source textures into runtime.
- Preserve high-quality source assets outside the runtime build.

## Integration
- Use `GLTFLoader` and only add decoder/transcoder dependencies that match the project version.
- Configure decoder paths explicitly and test production builds.
- Add loading progress and useful error messages.
- Dispose loaded assets when scenes are unloaded, while avoiding disposal of shared resources still in use.
- Verify assets in the actual scene under final lighting.
