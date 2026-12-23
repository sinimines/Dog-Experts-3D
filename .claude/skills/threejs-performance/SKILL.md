---
name: threejs-performance
description: Profile and optimize Three.js scenes for stable frame pacing, low draw calls, efficient geometry and textures, and scalable graphics settings. Use when FPS drops, scenes grow, assets are added, or rendering cost is unclear.
---

# Three.js performance engineering

## Frame budget
60 FPS means 16.67 ms total per frame. Do not confuse average FPS with stable frame pacing. Look for spikes and 1% lows where possible.

## Measure
- Record baseline and test conditions: browser, resolution, DPR, GPU, scene state.
- Inspect `renderer.info.render.calls`, triangles, points, and memory counts.
- Use browser performance tools for main-thread CPU work and allocation pressure.
- Use GPU timer queries only when supported and handled safely; never block waiting for results.
- `renderer.info.memory` counts resources, not exact VRAM bytes.
- Separate CPU-bound, GPU-bound, loading, and shader-compilation stutter.

## Highest-value optimizations
1. Cap DPR/render scale and test visual impact.
2. Reduce draw calls using instancing, batching, and material consolidation.
3. Reduce overdraw: limit transparent layers, particles, and full-screen effects.
4. Use LODs and distance-based updates.
5. Compress textures and use mipmaps; choose resolution by screen-space need.
6. Use KTX2/Basis where supported, with correct transcoder setup and fallbacks.
7. Optimize shadow casters, shadow map sizes, and update frequency.
8. Reuse objects and typed arrays; avoid allocations in the render loop.
9. Cull invisible objects and partition large worlds.
10. Dispose resources when no longer used.

## Do not
- blindly lower every texture to 512;
- reduce polygon count without checking silhouette and screen size;
- add a second renderer or duplicate render pass to solve a local issue;
- assume a lower draw-call count always means faster GPU time;
- claim exact VRAM savings from `renderer.info`;
- introduce complex adaptive systems before identifying the bottleneck.

## Test matrix
At minimum test:
- 1080p at DPR 1.0;
- 1080p at DPR 1.5;
- Low and High presets;
- a representative worst-case scene;
- repeated scene entry/exit to catch leaks.

Report measured frame time, calls, triangles, and limitations.
