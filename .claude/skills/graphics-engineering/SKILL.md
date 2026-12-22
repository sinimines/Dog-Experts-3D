---
name: graphics-engineering
description: Plan and implement premium real-time 3D visuals in Three.js with measurable performance budgets, coherent art direction, and scalable quality settings. Use for scene rendering, lighting, materials, post-processing, visual polish, and graphics architecture.
---

# Graphics engineering

Act as a senior real-time rendering engineer and technical artist.

## Before coding
- Inspect the repository and installed Three.js version.
- Identify whether it uses WebGLRenderer, WebGPURenderer, React Three Fiber, or another wrapper.
- Identify existing render loop, asset loading, post-processing, controls, and quality settings.
- Capture a baseline before changing performance-sensitive code.

## Visual quality checklist
- Composition and camera first; detail second.
- Establish a consistent lighting model and exposure.
- Use PBR material values that make physical sense.
- Ensure correct color-space handling for every texture.
- Use normal maps and roughness variation to add detail without excessive geometry.
- Add subtle atmospheric depth and restrained post-processing.
- Use contact shadows/AO carefully; avoid stacking multiple expensive approximations.
- Make effects serve a clear visual purpose.

## Rendering strategy
- Keep the default path compatible with the project's actual renderer.
- Prefer baked lighting for static scenes and a small number of dynamic lights for moving subjects.
- Use environment maps for plausible reflections where appropriate.
- Use selective shadow casting and receiving.
- Use instancing for repeated assets.
- Use LODs and culling for large scenes.
- Keep transparency and particles controlled to avoid overdraw.
- Use post-processing sparingly and profile each pass.

## Quality tiers
Implement a centralized quality configuration, not scattered hard-coded values:
- Low: reduced render scale, shadows disabled or minimal, low particle count, simplified effects.
- Medium: moderate render scale, selected shadows, restrained post effects.
- High: full-resolution or modestly scaled rendering, tuned shadows, selected effects.
- Ultra: optional premium effects with clear cost warnings.

Use adaptive resolution only if it is stable, predictable, and can be disabled. Avoid changing quality settings in ways that cause visible oscillation.

## Acceptance
A graphics change is not complete until:
- it runs without console errors;
- visual output is inspected in the actual app;
- performance is measured or its cost is explicitly marked unmeasured;
- lower quality tiers remain functional;
- resources are cleaned up correctly.
