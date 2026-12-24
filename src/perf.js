/* Hidden panel with real numbers: how smooth the game runs and how much it draws. Opens with P or by holding ✨ for a second (phone).
   While closed it costs nothing: no timers, no DOM, no counters. */
const N = 2400, WINDOW = 10000, EVERY = 500, HOLD = 800;
/* the video card as the browser names it; some browsers hide it */
export function gpuName(R) { try { const gl = R.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); return String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).slice(0, 90); } catch (e) { return 'невідома'; } }
export class Perf {
  /* state() = { mode, level, pic }: chosen quality, how many steps «auto» went down, picture step 0–2 */
  constructor(R, btn, state) {
    this.R = R; this.state = state; this.on = false; this.ms = new Float32Array(N); this.cpu = new Float32Array(N); this.clear();
    addEventListener('keydown', e => { if (e.code === 'KeyP' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) this.toggle(); });
    document.addEventListener('visibilitychange', () => { this.skip = true; });                                                                    // the pause in a hidden tab is not a slow frame
    let timer = 0, held = false; const stop = () => clearTimeout(timer);
    btn.addEventListener('pointerdown', () => { held = false; stop(); timer = setTimeout(() => { held = true; this.toggle(); }, HOLD); });
    for (const k of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(k, stop);
    btn.addEventListener('contextmenu', e => e.preventDefault());
    btn.addEventListener('click', e => { if (held) { held = false; e.stopImmediatePropagation(); btn.blur(); } });                                  // a long press must not switch the quality too
  }
  clear() { this.i = this.n = 0; this.next = 0; this.skip = true; }
  toggle() {
    this.on = !this.on; this.R.info.autoReset = !this.on; this.clear();                                                                            // one frame is many passes: count them together
    if (!this.el) { this.el = document.createElement('div'); this.el.id = 'perf'; document.body.append(this.el); this.gpu = gpuName(this.R); }
    this.el.textContent = 'Міряю…'; this.el.classList.toggle('hide', !this.on);
  }
  begin() { if (!this.on) return; this.R.info.reset(); this.t0 = performance.now(); }
  end(raw) {
    if (!this.on) return; const now = performance.now(); if (this.skip || !(raw > 0)) { this.skip = false; return; }
    this.ms[this.i] = raw * 1000; this.cpu[this.i] = now - this.t0; this.i = (this.i + 1) % N; this.n = Math.min(N, this.n + 1);
    if (now >= this.next) { this.next = now + EVERY; this.show(); }
  }
  /* the last 10 seconds; «worst» = average of the slowest 1% of frames */
  stats() {
    const a = []; let sum = 0, cpu = 0, half = 0, hn = 0;
    for (let k = 1; k <= this.n && sum < WINDOW; k++) { const j = (this.i - k + N) % N, v = this.ms[j]; a.push(v); sum += v; cpu += this.cpu[j]; if (half < EVERY) { half += v; hn++; } }
    const n = a.length; a.sort((x, y) => y - x); const w = Math.max(1, Math.round(n / 100)); let bad = 0; for (let k = 0; k < w; k++) bad += a[k];
    return { now: hn * 1000 / half, avg: n * 1000 / sum, low: w * 1000 / bad, ms: sum / n, max: a[0], cpu: cpu / n, sec: Math.min(10, sum / 1000) };
  }
  show() {
    const s = this.stats(), { render: r, memory: m } = this.R.info, q = this.state(), f = v => v.toFixed(1).replace('.', ','), cv = this.R.domElement;
    const rows = [
      ['FPS зараз', Math.round(s.now)], ['Середній FPS', Math.round(s.avg)], ['Найгірший 1%', Math.round(s.low)],
      ['Кадр', `${f(s.ms)} мс, найдовший ${Math.round(s.max)}`], ['Скрипти', `${f(s.cpu)} мс`],
      ['Виклики', r.calls], ['Трикутники', `${(r.triangles / 1e6).toFixed(2).replace('.', ',')} млн`], ['Геометрії / текстури', `${m.geometries} / ${m.textures}`],
      ['Якість', `${{ auto: 'авто', max: 'максимум', fast: 'швидка' }[q.mode]}, картинка ${q.pic} з 2${q.level ? `, знижено ×${q.level}` : ''}`],
      ['Екран', `${cv.width}×${cv.height}, DPR ${f(this.R.getPixelRatio())} з ${f(devicePixelRatio || 1)}`],
    ];
    const el = this.el; el.textContent = ''; rows.forEach(([k, v], i) => { const p = document.createElement('p'), b = document.createElement('b'); if (i < 3) p.className = 'big'; b.textContent = v; p.append(k, b); el.append(p); });
    const g = document.createElement('small'); g.textContent = `Відеокарта: ${this.gpu}. ${s.sec < 9.9 ? `Зачекай, зібрано ${Math.floor(s.sec)} с із 10` : 'За останні 10 с'}`; el.append(g);
  }
}
