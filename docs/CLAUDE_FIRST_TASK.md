# First task for Claude Code

Read `CLAUDE.md` and all skills under `.claude/skills/`.

Then inspect this repository without modifying files. Report:
1. Current framework and exact Three.js version.
2. Renderer path (WebGL/WebGPU/wrapper).
3. Existing scene, camera, lights, materials, asset loaders, render loop, post-processing.
4. Current dependencies and build/run/test commands.
5. Existing performance risks and likely visual-quality bottlenecks.
6. A staged plan to reach the target: AAA-inspired visual quality with a stable 60 FPS target at 1080p on mid-range hardware.
7. Which changes are safe to make first and which require approval.

Do not install dependencies, rewrite architecture, or modify files during this first audit. Ask before making major structural changes.

After the audit, propose a small measurable first improvement and describe how it will be tested.
