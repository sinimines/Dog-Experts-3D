/* One layer over audio.js: what music the house plays and where it comes from. The further one is from it, the quieter; another floor is quieter and duller.
   In the game together every change by hand goes to the room (MP.music), and what the room plays comes back through set(). */
import { SND, playMusic, stopMusic, playTape, stopTape, tapeOn, tapeTime, tapeSeek, tapeNodes, musicTime, setNear, setKeys } from './audio.js';
import { floorOf } from './nav.js';
import { MP } from './multi/hook.js';
export const TAPES = { song: 'audio/biblioteka.mp3', bodya: 'audio/bodya.mp3', boost: 'audio/pawchamp-boost.mp3' };
/* where each source stands: x, y and the height its notes fly from */
export const AT = { rec: [-117, -161, 24], boom: [-104, -181, 26], radio: [-193, -215, 24], ball: [-26, -112, 58], gym: [-312, 795, 27], vinyl: [131, 716, 30], bodya: [122, -8, 66], boost: [123.5, -41, 30], piano: [153.5, -96, 28] };
const FROM = { song: 'vinyl', bodya: 'bodya', boost: 'boost' };
/* everything in the coordinates of the house, so that the floors lie one over another: [x, y, level, outside] */
const home = (x, y, z) => { const f = floorOf(x, y); return f === 1 ? [x, y - 1000, 1] : f === -1 ? [x + 360, y - 1000, -1] : f === 2 ? [x - 2000, y - 2000, 2] : f === 3 ? [x - 5000, y - 2000, 0, 1] : [x, y, Math.max(0, Math.min(1, (z - 44) / 82)) /* the stairs lead up smoothly */]; };
export function hearing(me, src) {
  const s = AT[src]; if (!s) return { k: 1, cut: 20000 };
  const a = home(me.x, me.y, me.z), b = home(s[0], s[1], 0), lv = Math.abs(a[2] - b[2]), d = Math.hypot(a[0] - b[0], a[1] - b[1]), far = src === 'boost' ? 170 : 45 /* the nitro bottle fills the whole room */;
  const k = .4 ** lv * (a[3] ? .4 : 1) / (1 + Math.max(0, d - far) / (far + 65)), cut = lv <= 1 ? 20000 * (1100 / 20000) ** lv : 1100 * (600 / 1100) ** Math.min(1, lv - 1);
  return { k, cut: a[3] ? Math.min(cut, 600) : cut };
}
const SYNTH = ['jingle', 'lofi', 'disco'];
export const knows = w => !!AT[w.src] && (!!TAPES[w.k] || SYNTH.includes(w.k));
/* cur: { k, src, at: the room's time of its start (null = started here), t0 }. lent: a game with a tune of its own has the speakers */
let me = null, cur = null, lent = false, near = 1, cut = 20000, sought = 0;
const heard = [];
export const onRoom = fn => heard.push(fn);            // other music is on, by my hand or the room's word
/* a recording that came to its end is not playing any more */
function live() { if (cur && !lent && TAPES[cur.k] && !tapeOn(TAPES[cur.k])) cur = null; return cur; }
export const now = () => live();
/* the song of the nitro bottle plays to its end for everybody (Anna's wish): meanwhile nobody and nothing switches it off or puts another on, not even after a hidden tab.
   15 s are for a sound that is loading or that the browser does not let start */
export const held = () => !!cur && cur.k === 'boost' && !!live() && (tapeNodes().a.currentTime > 0 || performance.now() - cur.t0 < 15e3);
let refuse = null; export const onRefuse = fn => { refuse = fn; };
export const borrowed = () => lent;
export const level = () => ({ near, cut });
function aim(snap, dt) {
  if (!me || !(cur || lent)) return; const to = lent ? { k: 1, cut: 20000 } : hearing(me, cur.src), e = snap ? 1 : 1 - Math.exp(-dt * 4);
  near += (to.k - near) * e; cut *= (to.cut / cut) ** e; setNear(near, cut, snap);
}
function sound(from) { if (!cur) { stopMusic(); stopTape(); return; } aim(true); if (TAPES[cur.k]) playTape(TAPES[cur.k], cur.k === 'boost' ? 1 : .75, from); else playMusic(cur.k, from); }
const start = (k, src, at, from) => ({ k, src, at, t0: performance.now() - from * 1000 });
export function play(k, src = FROM[k]) { if (held()) { if (k !== 'boost' && refuse) refuse(); return; } cur = start(k, src, null, 0); if (k === 'boost') lent = false; sound(0); if (MULTI) MP.music(k, src); for (const fn of heard) fn({ k, from: 0 }); }
export const playUrl = url => play(Object.keys(TAPES).find(k => TAPES[k] === url));
/* switched off by hand: the room hears of it only if this very thing was playing */
function off() { cur = null; if (MULTI) MP.music(null); }
export function stop() { if (held()) return; const on = live(); if (!lent) stopMusic();   /* the game's own tune goes on */ if (on && !TAPES[on.k]) off(); }
export function stopRecord(url) { if (held()) return; const on = live(), was = tapeOn(url); stopTape(url); if (was && on && TAPES[on.k] && (!url || TAPES[on.k] === url)) off(); }
/* only here: the end of a dance */
export function mute(url) { const on = live(); if (on && TAPES[on.k] === url) cur = null; stopTape(url); }
/* only here: the door out, no light */
export function silence() { if (held()) return; cur = null; lent = false; stopMusic(); stopTape(); }
export function borrow(kind) { if (lent || held()) return; live(); lent = true; aim(true); playMusic(kind); }
export function release() { if (!lent) return; lent = false; stopMusic(); if (cur) sound((performance.now() - cur.t0) / 1000); }
/* what the room plays: { k, src, at, from: seconds since it started } or null */
export function set(w) {
  const old = live();
  if (w && old && old.k === w.k && old.src === w.src && (old.at == null || old.at === w.at)) { old.at = w.at; return; }
  if (!w && !old) return;
  cur = w ? start(w.k, w.src, w.at, w.from) : null; if (w && w.k === 'boost') lent = false;   /* heard in a race too */ if (!lent) sound(w ? w.from : 0);
  for (const fn of heard) fn(cur && { k: cur.k, from: w.from });
}
/* the room's clock says we should be at s seconds: after a hidden tab, seek (not oftener than every 5 s) */
export function sync(s) {
  const c = live(); if (!c || lent || performance.now() - sought < 5000) return;
  const t = TAPES[c.k] ? tapeTime(TAPES[c.k]) : SND.music ? musicTime() : null; if (t == null || Math.abs(t - s) <= 2) return;
  if (TAPES[c.k]) { if (!tapeSeek(TAPES[c.k], s)) return; } else playMusic(c.k, s); sought = performance.now();
}
export function tick(dt, who) { me = who; const p = hearing(me, 'piano'); setKeys(p.k, p.cut); if (cur || lent) aim(false, dt); }
/* where the ♪ of the synthesised music fly from: the source, if it is on the player's floor */
export function spot() { const s = SND.music && !lent && cur && AT[cur.src]; return s && me && floorOf(s[0], s[1]) === floorOf(me.x, me.y) ? s : null; }
