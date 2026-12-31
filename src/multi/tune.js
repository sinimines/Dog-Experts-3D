/* One music for the whole room (server/PROTOCOL.md, 'mus'). My own click sounds at once; the room's word is applied when all my sends are answered. */
import { MP } from './hook.js';
import * as tunes from '../tunes.js';
import { unlockTapes } from '../audio.js';
const LAG = 180;                                             // ms: the keys of another player sound this much later, all of them evenly, so the network does not break the rhythm
const LONG = { song: 185.7, bodya: 49.5, boost: 70.9 }, BALL = 17;
export class Tune {
  constructor(net, mine) {
    Object.assign(this, { net, mine /* () => am I in the game together */, G: null, want: null, known: false, pending: 0, unsent: null, applied: '', dark: 0 });
    MP.music = (k, src) => this.change(k, src); MP.lights = on => { this.dark = on ? 0 : net.now(); };
    MP.note = (k, vol = .15) => { if (mine() && net.state === 'in') net.send({ t: 'note', k, v: Math.round(vol * 100), at: Math.round(net.now()) }); };
    net.on('note', m => { const C = this.G && this.G.C; if (mine() && C && C.playing()) C.lounge.piano.heard(m.k, m.v / 100, Math.max(0, Math.min(1, (m.at + LAG - net.now()) / 1000))); });
    net.on('welcome', m => this.welcome(m)).on('mus', m => this.take(m)).on('state', s => { if (s !== 'in') this.pending = 0; });
  }
  reset() { Object.assign(this, { want: null, known: false, pending: 0, unsent: null, applied: '' }); }
  unlock() { unlockTapes(Object.values(tunes.TAPES)); }
  send(msg) { if (this.net.state === 'in' && this.net.send(msg)) { this.pending++; this.sentAt = performance.now(); } else this.unsent = msg; }
  change(k, src) {
    if (!this.mine() || this.net.state === 'in' && !this.known) return;
    this.send(k ? { t: 'mus', k, src } : { t: 'mus', k: null, ...(!this.pending && this.want && { at: this.want.at }) });
  }
  welcome(m) {
    this.known = 'mus' in m; this.pending = 0; this.applied = ''; this.want = m.mus || null;
    const u = this.unsent; this.unsent = null; if (u && this.known) this.send(u);
  }
  take(m) {
    /* every send is answered to its author: with the music (mine) or with the state as it stays */
    if (this.pending && m.pid === this.net.you) this.pending--;
    this.want = m.mus;
  }
  tick() {
    if (this.pending && performance.now() - this.sentAt > 3000) this.pending = 0;   /* no answer: take the room's word again */
    const C = this.G.C; if (!C.playing()) { this.applied = ''; return; }
    if (!this.known || this.pending || this.net.state !== 'in') return;
    let w = this.want; const s = w ? Math.max(0, (this.net.now() - w.at) / 1000) : 0;
    if (w && !tunes.knows(w)) w = null;                            // a newer page has more songs
    if (w && w.k !== 'boost' && this.dark && w.at <= this.dark) w = null;            // my own lights are out
    if (tunes.held() && (!w || w.k !== 'boost')) return;          // it plays to its end
    const old = w && (w.src === 'ball' ? s >= BALL : s >= LONG[w.k]), key = w ? [w.k, w.src, w.at, old] + '' : 'none';
    if (key !== this.applied) {
      this.applied = key; const c = tunes.now();
      /* a recording near its end is left to finish by itself */
      if (old && LONG[w.k] && c && c.k === w.k && (c.at == null || c.at === w.at)) c.at = w.at;
      else tunes.set(w && !old ? { k: w.k, src: w.src, at: w.at, from: s } : null);
    } else if (w && !old) tunes.sync(s);
  }
}
