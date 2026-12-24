/* «Авто»: keeps the game near 60 frames a second. Too slow → one step simpler; long enough smooth → tries one step richer.
   Knows nothing about the scene: gets the length of every frame, calls apply(step). Numbers come from a real Mac M1, see docs/GRAPHICS_DECISIONS.md. */
const LOOK = 2, SETTLE = 1, LONG = .05, FRAMES = 30, BAD = 1 / 54, GOOD = 1 / 57, SMOOTH = 10, TRIES = 2, SAME = .92;
/* [sharpness, picture 0–2]: first the sharpness goes, then reflections and shaded corners, the glow goes last */
const LADDER = [[2, 2], [1.5, 2], [1.15, 2], [1.15, 1], [1, 1], [1, 0], [.8, 0], [.65, 0]];
/* the first guess: what was good enough last time, else what the name of the video card says. 0 = the richest picture */
const KEY = 'dx-step', recall = () => { try { const v = localStorage.getItem(KEY); return v == null ? null : +v; } catch (e) { return null; } }, keep = v => { try { localStorage.setItem(KEY, v); } catch (e) { } };
export const guess = gpu => { const was = recall(); if (was != null && was >= 0 && was <= 2) return was; return /swiftshader|llvmpipe|basic render|softpipe/i.test(gpu) ? 0 : /intel(?!.*(arc|iris))|mali-(4|t|g[3-7]\d\b)|adreno \(tm\) [2-6]\d\d|powervr|radeon.*(r[2-7] graphics|hd [2-8]\d{3})|geforce (gt|[2-9]\d{2}m)\b/i.test(gpu) ? 1 : 2; };
export class Auto {
  constructor(apply, density) { this.apply = apply; this.reset(density); }
  /* begin with a picture of this kind (0 – 2) at once, instead of stuttering down to it */
  start(q) { const l = this.steps.findIndex(s => s[1] <= q); if (l > 0) this.go(l); }
  /* on an ordinary screen (density 1) the first steps would change nothing: leave them out */
  reset(density) {
    this.steps = LADDER.map(([d, q]) => [Math.min(d, density), q]).filter((s, i, a) => !i || s[0] !== a[i - 1][0] || s[1] !== a[i - 1][1]);
    this.lvl = 0; this.falls = this.steps.map(() => 0); this.from = null; this.hold = false; this.good = 0; this.wait(4);
  }
  wait(s) { this.pause = s; this.time = this.n = this.sum = 0; }
  go(l) { this.lvl = l; keep(this.steps[l][1]); this.good = 0; this.wait(SETTLE); this.apply(this.steps[l]); }
  tick(raw) {
    if (this.hold || !(raw > 0)) return; const v = Math.min(raw, LONG);                                                                          // one long hitch must not count as a slow computer
    if (this.pause > 0) { this.pause -= raw; return; }
    this.time += raw; this.sum += v; if (++this.n < FRAMES || this.time < LOOK) return; const ms = this.sum / this.n; this.time = this.n = this.sum = 0;
    if (ms > BAD) {
      if (!this.from) this.from = [this.lvl, ms];
      if (this.lvl < this.steps.length - 1) { this.falls[this.lvl]++; this.go(Math.min(this.steps.length - 1, this.lvl + (ms > BAD * 2.2 ? 2 : 1))); }
      else if (ms < LONG * .9 && ms > this.from[1] * SAME) { this.go(this.from[0]); this.hold = true; }                                                             // simpler did not help (battery saver, 50 Hz screen): give the picture back
      else this.good = 0;
      return;
    }
    this.from = null; this.good = ms < GOOD ? this.good + 1 : 0;
    if (this.good >= SMOOTH && this.lvl > 0 && this.falls[this.lvl - 1] < TRIES) this.go(this.lvl - 1);                                          // a step that failed twice is not tried again, so the picture does not flicker
  }
}
