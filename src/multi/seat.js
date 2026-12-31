/* Where the others see a player who sits, and who may sit where. The camera of a seat is a height for the eyes; a body needs the seat itself, so it is measured like the seats of the guests (seats.js).
   The place is sent as it is: every page then puts the person exactly there, and sit.js lets them sit down and get up like everybody in the house. */
import { SEAT } from '../guests.js';
const PI = Math.PI, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), R1 = v => Math.round(v * 10) / 10, TURN = .45;   // TURN: how far the body follows the eyes on a seat; the knees stay clear of the table
const LOG = 12.4, BELT = [[-300, 838, 3.2], [-266, 838, 3.2]];
/* what somebody does on their feet in the gym: 500 + this, in the place of the speed (server/PROTOCOL.md) */
export const DO = { run: 1, box: 4, curl: 5, squat: 6 };                  // run: 1, 2, 3 = how fast
export const doing = s => s[4] === 0 && s[5] > 500 && s[5] < 510 ? s[5] - 500 : 0;
export const atTable = (x, y) => Math.hypot(x - SEAT[0].x, y - SEAT[0].y) < 7;

export class Seat {
  constructor(G) { this.G = G; this.of = null; this.key = ''; this.at = null; }
  get gym() { return this.G.C.floors.down; }
  belt() { const { me } = this.G.C, { run } = this.gym; return run && me.seat === run ? run.i : -1; }
  /* 0 or what I do on my feet */
  doing() { const g = this.gym, { me } = this.G.C; if (this.belt() >= 0) return 500 + DO.run + Math.min(2, (g.fast || 1) - 1); if (me.y < 400) return 0; if (g.kettle.use) return 500 + DO.squat; const a = g.act; return a && this.G.C.T() < a.until && DO[a.k] ? 500 + DO[a.k] : 0; }
  /* outside, on a log by the fire: street.js seats the player by itself, without me.seat */
  get log() { const y = this.G.C.floors.yard; return y.on() && y.st && y.st.sit || null; }
  /* on the ladder of the library one stands on a rung */
  get rung() { const { me } = this.G.C; return !!me.seat && me.seat.z > 60; }
  /* [x, y, z, which way I look]; null = I am still turning my back to the seat: nothing to tell yet */
  place() {
    const { C } = this.G, { me } = C; if (this.log) return C.T() < this.log.t0 + .6 ? null : [me.x, me.y, LOG, me.yaw];
    const s = me.seat, k = [s.x, s.y].join(); if (s.as) return [...s.as, me.yaw];
    if (this.of !== s || this.key !== k) {
      if (C.T() < (me.sat || 0) + .1) return null; this.of = s; this.key = k; const raw = [s.x, s.y, s.sz ?? s.z - 16.4], y0 = me.yaw, piano = C.lounge && C.lounge.piano, i = this.belt(); this.yaw = y0; this.at = raw;
      if (i >= 0) this.at = BELT[i]; else if (atTable(s.x, s.y)) this.at = [SEAT[0].x, SEAT[0].y, SEAT[0].z]; else if (piano && s === piano.sat) this.at = [s.x, s.y, piano.seat.z];
      else if (!C.arcade.busy && !C.hookah.use) { const f = C.fitSeat(R1(s.x), R1(s.y), R1(s.z - 16.4), R1(wrap(y0 + PI))), up = f[2] - (s.z - 16.4); if (Math.hypot(f[0] - s.x, f[1] - s.y) < 11.6 && up > -4.5 && up < 2.6 && up !== 0) this.at = [f[0], f[1], f[2]]; }
    }
    return [...this.at, this.yaw + Math.max(-TURN, Math.min(TURN, wrap(me.yaw - this.yaw)))];
  }
  /* I have just sat down where somebody sits already, or both of us at once (then the one with the lower number stays): up again. The hookah, the cabinet and the poker table seat people themselves */
  check(players, you, first) {
    const { C } = this.G, { me } = C, log = this.log, s = log || me.seat; if (!s || s === this.told || !log && (s.up || C.hookah.use || C.arcade.busy || atTable(s.x, s.y))) return; const [x, y] = log ? [me.x, me.y] : this.of === s ? this.at : [s.x, s.y];
    for (const q of players.all.values()) { if (!q.s || q.away || q.s[4] !== 1 && !(doing(q.s) && doing(q.s) < DO.box) || Math.hypot(q.s[0] - x, q.s[1] - y) > 7.5 || !first && q.pid > you) continue;
      this.told = s; if (log) C.floors.yard.st.up(); const o = me.on; if (o) { me.on = null; o.leave(); } if (!log) C.stand(); C.toast(`${q.nick}: тут уже зайнято 🙂`); return true; }
  }
}

/* The poker table: everybody plays a game of their own from the same chair, so whoever plays there besides me is shown on a free one */
export function chair(q, players, G) {
  const { C } = G, g = C.guests, mine = C.me.seat && atTable(C.me.seat.x, C.me.seat.y), used = new Set(mine ? [0] : []); for (const o of players.all.values()) if (o !== q && o.chair != null) used.add(o.chair); for (const a of g.list) if (a.dest === 'poker' && a.mode !== 'leave') used.add(a.slot + 1);
  if (q.chair == null || q.chair === 0 && mine) q.chair = [0, 1, 2, 3, 4, 5].find(i => !used.has(i)) ?? 5; return SEAT[q.chair];
}
