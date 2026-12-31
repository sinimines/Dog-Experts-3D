/* The other players as people in the house. They come over the network ten times a second and are shown a moment late, so that they move evenly.
   They live in G.people, which game.js puts under P as its prototype: for…in sees them (doors open for them, others walk round them), Object.keys (who is asked to say something) does not. */
import * as THREE from 'three';
import { Person } from '../people.js';
import { moving } from '../render.js';
import { canvasTex } from '../fx.js';
import { relight } from '../zone.js';
import { floorOf, inWard, freeSpot } from '../nav.js';
import { HOMIES, EVERYONE, SEAT } from '../guests.js';
import { getUp, sitTick } from '../sit.js';
import { fitSeat } from '../seats.js';
import { atTable, chair, doing, DO } from './seat.js';
import DATA from '../people-data.json';
import { randomWho } from './names.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, LATE = 160, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), mix = (a, b, u) => a + (b - a) * u;
export const PLACE = ['на ґанку', 'кімната', 'покерна', 'кухня', 'ванна', 'сходи', 'гардеробна', 'бібліотека', 'спортзал', 'дах', 'надворі', 'дискотека', 'на перегонах'];
export const lookOf = who => who.name ? EVERYONE.find(a => a.name === who.name) : randomWho(who.rnd).over;
export const nickOf = who => who.name ? lookOf(who).nick || who.name : randomWho(who.rnd).nick;
export const colorOf = who => DATA.teams[lookOf(who).team] || '#6fdc8c';
/* in the game everybody has a colour of their own */
export const tint = pid => ['#ff6b5e', '#4ea3f2', '#6fdc8c', '#ffd166', '#c792ff', '#7bdff2', '#ff9f43', '#ff8cc4'][(pid - 1) % 8];
export const newPerson = who => who.name ? new Person(who.name) : new Person('Courier', randomWho(who.rnd).over);

export const label = nick => {
  const t = canvasTex(512, 96, (x, w, h) => { x.font = '700 50px Rubik,sans-serif'; const l = Math.min(w - 8, x.measureText(nick).width + 52); x.fillStyle = '#1a0f30d0'; x.beginPath(); x.roundRect((w - l) / 2, 8, l, 78, 39); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(nick, w / 2, h / 2 + 1, w - 40); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.scale.set(26, 4.9, 1); s.center.set(.5, 0); return s;
};
const dispose = o => o.traverse(q => { if (q.geometry && !q.isSprite) q.geometry.dispose(); if (q.isSprite) { q.material.map.dispose(); q.material.dispose(); } });

export class Players {
  constructor(people) { this.people = people; this.all = new Map(); this.taken = new Set(); this.hidden = new Set(); this.G = null; }
  ready(G) { this.G = G; for (const q of this.all.values()) this.body(q); }
  /* ---------- who is here ---------- */
  add(d) { this.drop(d.pid); const q = { pid: d.pid, who: d.who, nick: nickOf(d.who), color: tint(d.pid), away: d.away, pts: d.pts || 0, buf: [], s: d.s, key: 'mp' + d.pid }; if (d.s) q.buf.push({ at: 0, s: d.s }); this.all.set(d.pid, q); if (this.G) this.body(q); this.count(); }
  body(q) {
    const { C } = this.G, p = q.p = newPerson(q.who); p.key = q.key; p.nick = q.nick; p.mp = 1; moving(p.root); q.tag = label(q.nick); q.tag.position.set(0, 0, 33); p.root.add(q.tag); p.root.visible = false;
    p.sh = C.blob(9); p.sh.visible = false; C.scene.add(p.root); this.people[q.key] = p;
  }
  drop(pid) { const q = this.all.get(pid); if (!q) return; if (q.p && this.share) this.share.gone(q); this.all.delete(pid); if (q.p) { delete this.people[q.key]; const { scene } = this.G.C; scene.remove(q.p.root, q.p.sh); dispose(q.p.root); q.p.sh.geometry.dispose(); q.p.sh.material.dispose(); } this.count(); }
  clear() { for (const pid of [...this.all.keys()]) this.drop(pid); }
  move(m) { const q = this.all.get(m.pid); if (!q) return; q.s = m.s; q.buf.push({ at: m.at, s: m.s }); if (q.buf.length > 30) q.buf.shift(); }
  say(pid, text) { const q = this.all.get(pid); if (q && q.p) { q.p.wave(1.6); this.G.C.say(q.key, text, null, 3.4); } }

  /* ---------- the computer one goes while somebody plays that person ---------- */
  count(mine = this.mine) { this.mine = mine; this.taken = new Set([...this.all.values()].map(q => q.who.name).concat(mine && mine.name).filter(Boolean)); }
  gone(n) { return this.taken.has(n) || this.hidden.has(n); }
  /* I sit down at the hookah where others smoke already: their taste is the taste */
  smoke() { const { hookah } = this.G.C; for (const q of this.all.values()) if (q.hk) { const v = Math.floor(q.s[5]) - 1; hookah.agree((v >> 2 & 7) % 5, v >> 8 & 63, true); return; } }
  /* somebody with a lower number is on my cushion */
  pushed(you) { const { me } = this.G.C; if (me.cush == null || !me.seat) return false; for (const q of this.all.values()) if (q.pid < you && q.hk && q.s[4] === 1 && Math.hypot(q.s[0] - me.seat.x, q.s[1] - me.seat.y) < 8) return true; return false; }
  sits(s) { for (const q of this.all.values()) if (q.s && (q.s[4] === 1 || doing(q.s) && doing(q.s) < DO.box)) { const c = q.s[4] === 1 && q.chair != null ? SEAT[q.chair] : null; if (Math.hypot((c ? c.x : q.s[0]) - s.x, (c ? c.y : q.s[1]) - s.y) < 11) return true; } return false; }
  chair(i) { for (const q of this.all.values()) if (q.chair === i) return true; return false; }
  belt(i) { for (const q of this.all.values()) { const d = q.s && doing(q.s); if (d && d < DO.box && Math.abs(q.s[0] - (i ? -266 : -300)) < 8) return d; } return 0; }
  /* down onto a seat and up from it as everybody does (sit.js): the network only says where. true = busy with it */
  settle(q, s, dt) {
    const p = q.p, r = p.root.position, sit = s[4] === 1, was = q.sat; q.sat = sit; if (was === undefined || q.pat) { p.gl = null; return false; }
    if (sit !== was) {
      if (p.gl) p.gl = null; const d = Math.hypot(s[0] - r.x, s[1] - r.y), yaw = s[3] + PI;
      if (sit && floorOf(s[0], s[1]) !== 3 && d < 45 && s[2] > r.z + 3 && !p.onSkates) { this.G.C.glide(p, s[0], s[1], s[2], yaw, 'sit'); if (p.gl && !p.gl.q) p.gl = null; }
      else if (!sit && floorOf(s[0], s[1]) !== 3 && p.legs === 'sit' && s[4] === 0 && d < 30 && s[2] < r.z - 3) { p.sits = fitSeat(r.x, r.y, r.z, p.yaw); p.speed = 0; p.gl = getUp(p, V(s[0], s[1], s[2])); }
    }
    if (!p.gl) return false; const g = p.gl, n = q.buf[q.buf.length - 1].s, to = g.b; if (Math.hypot(n[0] - to.x, n[1] - to.y) > (g.q.sit ? 12 : 60) || q.away) { p.gl = null; this.slip(q); return false; }
    q.over = 0; sitTick(p, dt * (g.q.sit ? 1.15 : 1.5)); if (!p.gl) this.slip(q); return true;
  }
  /* from where the figure is to where the player is by now: not a jump but a few quick steps */
  slip(q) { const r = q.p.root.position; q.from = [r.x, r.y]; q.over = 1; }
  /* the guests of my house are mine alone: one who sits where a player has just sat down gives the place up */
  seats() { const g = this.G.C.guests; for (const a of g.list) if (a.mode !== 'leave' && a.mode !== 'act' && !a.walk && a.seat && !this.taken.has(a.n) && this.sits(a.seat)) { const d = a.dest; a.mode = 'leave'; a.path = null; g.draw(); if (!a.resident) g.invite(a.n, d, true);
    const { p } = a, r = p.root.position; if (r.z > 4 && !p.gl) { const [x, y] = p.at || freeSpot(r.x, r.y); this.G.C.glide(p, x, y, this.G.C.floorZ(x, y), p.yaw, '', .45); p.at = null; a.off = 1; } } }
  twins() {
    for (const n of this.taken) if ((!this.hidden.has(n) || this.G.C.guests.A[n]) && this.canGo(n)) this.send(n);
    for (const n of this.hidden) { if (!this.taken.has(n)) this.back(n); else if (HOMIES.includes(n)) { const p = this.G.C.P[n]; p.root.visible = false; if (p.sh) p.sh.visible = false; } }
  }
  /* not in the middle of a scene: the pillow, a walk with the dog, the search for the switch */
  canGo(n) { const { C } = this.G, a = C.guests.A[n]; return !(n === 'Teresa' && C.pillow.on) && !(a && (a.walk || a.mode === 'act')) && !C.P[n]?.gl; }
  send(n) {
    const { C } = this.G, p = C.P[n], a = C.guests.A[n]; this.hidden.add(n); if (a) { delete C.guests.A[n]; C.guests.draw(); } if (!p) return;
    p.reach = [null, null]; p.hold(null); p.trail = p.way = p.aside = null; p.speed = 0; if (n === 'Ave') { C.skating(false); if (p.onSkates) { p.skates(false); C.N.skates.visible = true; } }
    if (!HOMIES.includes(n)) { C.scene.remove(p.root); delete C.P[n]; }
  }
  back(n) {
    this.hidden.delete(n); const { C } = this.G, p = C.P[n], h = C.HOME[n]; if (!p || !h) return; p.root.visible = true; if (p.sh) p.sh.visible = true;
    p.place(h.x, h.y, h.z, h.yaw).setPose('rest', h.legs || ''); p.at = h.from || null; p.eng = 0; if (n === 'Teresa') Object.assign(p, { s: 'back', t: 0, ang: -1.9, there: false });
  }

  /* seen or not, dimmed, in which light, the shadow, the name */
  show(q, s, x, y, z) {
    const { p } = q, { C } = this.G, pose = s[4];
    { const m = C.me; p.root.visible = !(q.away && q.s[6] === 11) && !(Math.abs(z - m.z + this.G.eye) < 40 && Math.hypot(x - m.x, y - m.y) < (floorOf(x, y) === 2 ? 15 : 6.5)); }   /* on the roof people pass through each other, and at the door two may stand on one spot: never look out of somebody's head */
    if (q.away !== q.dim) { q.dim = q.away; q.tag.material.opacity = q.away ? .5 : 1; }
    const f = floorOf(x, y), zone = f || s[6] === 7 ? null : inWard(x, y) ? C.wardrobe.z : s[6] === 4 ? C.bath.z : s[6] === 5 ? C.stairs.z : null; if (zone !== p.zone || zone && (q.n = (q.n || 0) + 1) % 15 === 0) { relight(p.root, zone); relight(p.sh, zone); p.zone = zone; }
    const top = f === 2 ? this.G.roofTop(x, y, z) : f === 3 || pose ? null : C.floorZ(x, y); p.sh.visible = p.root.visible && top != null && z - top < 60; if (p.sh.visible) p.sh.position.set(x, y, top + .4);
    const d = Math.hypot(x - C.me.x, y - C.me.y); q.tag.position.z = pose === 1 ? 26 : 33; q.tag.scale.set(26, 4.9, 1).multiplyScalar(Math.max(.8, Math.min(3, d / 110)));
  }
  /* everybody comes in through the same door: who stands in somebody steps aside, each to a side of their own */
  apart(you, dt) {
    const { me } = this.G.C; if (me.seat || me.ride || me.hop || me.up || this.G.C.arcade.busy || floorOf(me.x, me.y) === 2) return;
    for (const q of this.all.values()) if (q.s && !q.away && q.s[4] === 0 && Math.hypot(q.s[0] - me.x, q.s[1] - me.y) < 9 && Math.abs(q.s[2] - me.z + this.G.eye) < 12) { if (Math.hypot(me.vx, me.vy) < 8) { const a = you * 2.4; me.x += Math.cos(a) * 24 * dt; me.y += Math.abs(Math.sin(a)) * 24 * dt; } return; }
  }
  /* the gym: on the treadmill, the bag, the dumbbells, the bells */
  work(q, job) {
    const { p } = q, gym = this.G.C.floors.down, run = job && job < DO.box; if (q.load && q.load.pose === 'bell') job = 0;   // the bell of sync/upstairs.js leads the legs
    if (!job && !q.job) return; if (run) { gym.treadmill(p, p.root.position.x > -283 ? 1 : 0); p.setPose('run', ''); } else p.tread = 0; p.deck = run; p.gloves(job === DO.box); gym.dumbs(p, job === DO.curl);
    if (job >= DO.box) p.setPose(job === DO.box ? 'box' : job === DO.curl ? 'curl' : 'squat', ''); q.job = job;
  }

  /* ---------- every frame ---------- */
  tick(dt, now) {
    this.twins(); const { C } = this.G, T = C.T(), t = now - LATE; if (T > (this.seatT || 0)) { this.seatT = T + .5; this.seats(); }
    for (const q of this.all.values()) {
      const p = q.p, b = q.buf; if (!b.length) continue; while (b.length > 1 && b[1].at <= t) b.shift(); if (b[0].s[4] !== 1) q.chair = null;
      const [A, B] = b, u = B ? Math.max(0, Math.min(1, (t - A.at) / (B.at - A.at || 1))) : 0, a = A.s, c = B ? B.s : a, r = p.root.position, far = Math.hypot(c[0] - a[0], c[1] - a[1]) > 90 || !B, k = far ? u < .5 ? 0 : 1 : u;   // a long way in one step is a lift or a door, not a run
      let s = k < .5 ? a : c; if (s[4] === 1 && atTable(s[0], s[1])) { const h = chair(q, this, this.G); s = [h.x, h.y, h.z, h.yaw + PI, 1, s[5], s[6]]; }
      this.acts.read(q, s); const busy = this.settle(q, s, dt), still = s[4] === 1, x = busy ? r.x : still ? s[0] : mix(a[0], c[0], k), y = busy ? r.y : still ? s[1] : mix(a[1], c[1], k), z = busy ? r.z : still ? s[2] : mix(a[2], c[2], k), job = doing(s);
      if (busy) { this.show(q, s, x, y, z); p.update(dt, T); continue; }
      if (q.over) { q.over = Math.max(0, q.over - dt * 3.2); r.set(mix(x, q.from[0], q.over), mix(y, q.from[1], q.over), z); } else r.set(x, y, z);
      if (!q.seen) { q.seen = 1; p.yaw = a[3] + PI; } p.yawTo = (still ? s[3] : mix(0, wrap(c[3] - a[3]), k) + a[3]) + PI; p.yaw += wrap(p.yawTo - p.yaw) * (1 - Math.exp(-dt * 14)); p.yawTo = p.yaw;
      const pose = s[4], fast = B && !far ? Math.hypot(c[0] - a[0], c[1] - a[1]) / Math.max(.05, (B.at - A.at) / 1000) : 0; p.speed = pose === 0 && fast > 4 ? fast : 0; p.setPose(q.gest && p.speed < 1 ? q.gest.pose : q.load ? q.load.pose : p.speed > 80 ? 'run' : 'rest', pose === 1 ? floorOf(x, y) === 3 ? 'drop' : 'sit' : pose === 2 ? 'lift' : '');
      this.work(q, job); this.acts.ride(q, dt); const patting = this.acts.patter(q);
      const gaze = pose === 1 && s[5] >= 1 ? C.hookah.mate(q, s[5], dt) : null; if (!gaze && q.hk) { q.hk = null; p.eyes = 'open'; }
      this.show(q, s, x, y, z);
      const d = Math.hypot(x - C.me.x, y - C.me.y); p.look = d < 58 && floorOf(x, y) === floorOf(C.me.x, C.me.y) ? C.cam.position : null; if (gaze && Math.abs(wrap(Math.atan2(C.me.x - r.x, r.y - C.me.y) - Math.atan2(gaze.x - r.x, r.y - gaze.y))) > .5) p.look = gaze; if (patting) p.look = C.P.cat.root.position; if (d < 700) p.update(dt, T);
    }
  }
}
