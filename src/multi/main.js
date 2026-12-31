/* The game together: razom.html loads this instead of game.js. It fills the hooks (hook.js) and then the ordinary game starts by itself. */
import { MP } from './hook.js';
import { Net, RATE, newCode, codeFromHash } from './net.js';
import { UI, PHRASES } from './ui.js';
import { Players, PLACE, nickOf, colorOf, tint, newPerson } from './players.js';
import { Race } from './race.js';
import { Kart } from './kart.js';
import { Acts } from './acts.js';
import { Seat } from './seat.js';
import { Tune } from './tune.js';
import { Share } from './share.js';
import SYNC from './sync/index.js';
import { floorOf, inWard, KIT } from '../nav.js';
import { EVERYONE } from '../guests.js';
import '../game.js';
const code = codeFromHash() || newCode(); try { history.replaceState(null, '', '#' + code); } catch { location.hash = code; }
const net = new Net(code), people = {}, players = new Players(people), acts = new Acts(players), tune = new Tune(net, () => !!me), share = new Share(net, players, () => !!me); players.share = share;
let G = null, me = null, seat = null, sent = false, room = { taken: [], n: 0, full: false }, lastS = '', lastT = 0, lostT = 0;
const ui = new UI({
  people: EVERYONE.map(a => ({ name: a.name, nick: a.nick || a.name, color: colorOf({ name: a.name }) })),
  /* the door opens at once (the mouse can be caught only right after a click); if the server says no, one is put back on the porch */
  onPick: who => { me = { who, nick: nickOf(who), color: colorOf(who), pts: 0 }; race.me = kart.me = me; players.count(who); net.hello(who); acts.start(who); go(); },
  onSolo: () => { me = null; acts.stop(); players.count(null); go(); },
  onSay: phrase, portrait, onAnswer: yes => kart.answer(yes) });
const race = new Race(net, ui, players);
const kart = MP.kart = new Kart(net, ui, players);
race.gap = () => performance.now() - lostT;
function go() { ui.entered(); G.enter(); if (me) tune.unlock(); }
function lobby() { if (!me) ui.lobby({ ...room, state: net.state === 'in' ? 'room' : net.state === 'lost' ? 'connecting' : net.state, link: location.href }); }
function out(why) { if (!me) return; if (G.C.playing() || G.mode() === 'enter') G.C.leave(); else back(); G.C.toast(why); }
function back() { acts.stop(); if (me && net.state !== 'off') net.send({ t: 'bye' }); kart.back(); me = kart.me = null; tune.reset(); share.reset(); kart.setTop(null); race.stop(); race.on = race.mat = 0; players.clear(); players.count(null); lastS = ''; ui.left(); lobby(); }

/* ---------- the network ---------- */
net.on('state', s => { if (s === 'lost') lostT = performance.now(); lobby(); })
  .on('room', m => { room = { taken: m.taken, n: m.n, full: m.full }; lobby(); })
  .on('no', m => { if (m.why === 'full') room = { ...room, full: true }; if (me) out({ full: 'Кімната вже повна', taken: 'Цим персонажем уже хтось грає, обери іншого', old: 'Гра оновилася: перезавантаж сторінку', else: 'Гру відкрито в іншій вкладці' }[m.why] || 'Сервер не пустив у гру'); if (m.why === 'full') setTimeout(() => ui.lobby({ ...room, full: true, state: 'room' }), 600); })
  .on('welcome', m => { players.clear(); for (const p of m.players) if (p.pid === m.you) { if (me) me.pts = p.pts; } else players.add(p); lastS = ''; race.setLevel(m.level); race.set(m.race); race.resume(); kart.hello(m); share.welcome(m); if (me) me.color = tint(m.you); })
  .on('join', m => { players.add(m.player); G && G.C.toast(`${players.all.get(m.player.pid).nick}: уже тут 👋`); })
  .on('left', m => { const q = players.all.get(m.pid); if (q) { players.drop(m.pid); G && G.C.toast(`${q.nick}: вихід із гри`); } })
  .on('p', m => players.move(m)).on('away', m => { const q = players.all.get(m.pid); if (q) q.away = m.on; })
  .on('say', m => { if (m.pid === net.you) G.C.toast('Ти: ' + PHRASES[m.n]); else players.say(m.pid, PHRASES[m.n]); })
  .on('level', m => race.setLevel(m.n, m.pid === net.you ? 'Обрано' : players.all.get(m.pid)?.nick)).on('race', m => race.set(m.race)).on('step', m => race.step(m.pid, m.i))
  .on('kart', m => kart.set(m.kart)).on('k', m => kart.pos(m)).on('ktop', m => kart.setTop(m.top))
  .on('pts', m => { for (const k in m.pts) { if (+k === net.you) { if (me) me.pts = m.pts[k]; } else { const q = players.all.get(+k); if (q) q.pts = m.pts[k]; } } });
function phrase(n) { if (net.state === 'in') net.send({ t: 'say', n }); }

/* ---------- a photo of anybody, made by the same camera as in the list of guests ---------- */
async function portrait(who) {
  if (!G) return null; const g = G.C.guests; if (who.name) return g.shoot(who.name, G.C.R).toDataURL();
  const c = document.createElement('canvas'), k = '~'; c.width = c.height = 112; const p = newPerson(who); g.cards[k] = { c }; g.cache[k] = p; try { return g.shoot(k, G.C.R).toDataURL(); } finally { delete g.cards[k]; delete g.cache[k]; p.root.traverse(o => o.geometry && o.geometry.dispose()); }
}

/* ---------- where I am ---------- */
function area() { const { C } = G, { me: m } = C, f = floorOf(m.x, m.y), w = C.place(); if (G.cellar()) return 11; if (C.arcade.busy) return 12; return f === 3 ? 10 : f === 2 ? 9 : f === 1 ? 7 : f === -1 ? 8 : w === 'w' ? 6 : w === 'b' ? 4 : w === 's' ? 5 : m.y < -286 ? 0 : m.x < KIT.dx ? 3 : m.x > 133 ? 2 : 1; }
function send() {
  const t = performance.now(); if (t - lastT < RATE) return; const { C } = G, m = C.me, f = floorOf(m.x, m.y), air = f === 2 ? C.floors.roof.air : f === 3 ? C.floors.yard.air : C.jump.air, fly = air || m.ride && !m.ride.soft /* .soft: only a step aside */, sits = !!m.seat && !m.seat.up && !seat.rung || !!seat.log, stand = !sits && !fly, does = seat.doing(), at = sits ? seat.place() : null;
  if (sits) { if (!at) return; if (seat.check(players, net.you, (seat.log || m.seat) !== sent)) return; sent = seat.log || m.seat; }
  const z = f === 2 && stand ? C.floors.roof.z : m.z - G.eye, v = Math.hypot(m.vx, m.vy), R = (q, k = 10) => Math.round(q * k) / k;
  const run = at && does, yaw = at ? at[3] : m.yaw, s = [R(at ? at[0] : m.x), R(at ? at[1] : m.y), R(at ? at[2] : stand && Math.abs(z - C.floorZ(m.x, m.y)) < 2 && f < 2 && !m.up ? C.floorZ(m.x, m.y) : z), R(Math.atan2(Math.sin(yaw), Math.cos(yaw)), 100), run ? 0 : sits ? 1 : fly ? 2 : 0, acts.code(sits && !run, sits && !run ? C.hookah.code() : does || Math.min(499, R(v, 1))), area()], k = s.join();
  if (k === lastS && t - lastT < 5000) return; if (net.send({ t: 'p', s })) { lastS = k; lastT = t; }
}

/* ---------- hooks ---------- */
MP.people = people; MP.gone = n => players.gone(n); MP.sits = s => players.sits(s); MP.hid = n => players.hidden.has(n); MP.left = back; MP.smoke = () => players.smoke(); MP.belt = i => players.belt(i); MP.chair = i => players.chair(i);
MP.key = c => { const n = /^(?:Digit|Numpad)([1-6])$/.exec(c); if (!n || !me || net.state !== 'in' || G.C.lounge.piano.seated /* there 1–8 are keys */) return false; phrase(n[1] - 1); return true; };
MP.yes = c => kart.yes(c);
MP.view = (cam, dt) => acts.view(cam, dt); MP.skates = () => acts.skates(); MP.pet = (k, key) => acts.pet(k, key); MP.gear = (it, coat) => acts.gear(it, coat); MP.cat = () => acts.cat(); MP.soft = k => acts.soft(k); MP.dog = (d, dt) => acts.dog(d, dt); MP.yard = (k, y) => acts.yard(k, y); MP.outside = (q, key, y) => acts.outside(q, key, y); MP.hold = () => acts.hold();
MP.ready = g => { G = tune.G = g; G.area = area; seat = new Seat(G); players.ready(G); acts.ready(G); G.roofTop = (x, y, z) => { const b = G.C.floors.roof.S && G.C.floors.roof.under(x - 2000, y - 2000, z + 3, 0); return b ? b.z : null; }; race.ready(G.C); kart.ready(G); share.ready(G, SYNC); ui.ready(); };
MP.tick = dt => {
  if (net.state === 'lost' && performance.now() - lostT > 15e3 && players.all.size) players.clear();
  players.tick(dt, net.now()); acts.tick(dt); MP.roll = acts.roll; if (!me) { return; } if (G.C.playing()) { if (G.C.hookah.use && players.pushed(net.you)) G.C.hookah.move(); if (net.state === 'in') { players.apart(net.you, dt); send(); } race.tick(); } tune.tick(); share.tick(dt); kart.tick(dt);
  const L = [...players.all.values()].map(q => ({ pid: q.pid, nick: q.nick, color: q.color, place: q.s ? PLACE[q.s[6]] : '', away: q.away, pts: q.pts })); ui.list(net.state === 'off' ? [] : [{ pid: net.you, nick: me.nick, color: me.color, me: true, pts: me.pts }, ...L]);
  ui.net(net.state === 'lost' ? 'Зв’язок зник, повертаємось…' : net.state === 'off' ? 'Гра разом зараз недоступна' : null);
};
/* the tab is put away, or the disco game covers everything: the house stands still for me */
let away = 0; setInterval(() => { const a = document.hidden || G && G.cellar() ? 1 : 0; if (a !== away && net.state === 'in') { if (G && G.cellar()) { lastT = 0; lastS = ''; send(); } away = a; net.send({ t: 'away', on: a }); } }, 500);
addEventListener('pagehide', e => { if (!e.persisted) net.close(); });
window.MPX = { net, players, race, ui, kart, acts, tune, share };
