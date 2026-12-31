/* node server/test.mjs — no libraries. First room.js with a fake clock, then the real node.js with 8 WebSocket clients and net.js (about 40 s). */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { connect } from 'node:net';
import { fileURLToPath } from 'node:url';
import { Room, NAMES } from './room.js';
import worker from './worker.js';

const test = async (name, fn) => { await fn(); console.log('ok', name); };
const ID = n => `player-${n}`.padEnd(20, 'x'), POS = [1, 2, 3, 0, 0, 0, 0];

/* ---------- a fake world ---------- */
function world(disk = {}) {
  const w = { t: 1e6, timers: [], sent: new Map(), shut: new Set(), saves: 0, disk };
  w.env = {
    now: () => w.t, after: (ms, fn) => { const x = { at: w.t + ms, fn }; w.timers.push(x); return () => { w.timers = w.timers.filter(y => y !== x); }; },
    send: (cid, o) => { (w.sent.get(cid) || w.sent.set(cid, []).get(cid)).push(JSON.parse(JSON.stringify(o))); }, close: cid => w.shut.add(cid),
    load: () => disk.d, save: d => { w.saves++; disk.d = JSON.parse(JSON.stringify(d)); }
  };
  w.room = new Room(w.env);
  w.run = ms => { const end = w.t + ms; for (;;) { const x = w.timers.filter(y => y.at <= end).sort((a, b) => a.at - b.at)[0]; if (!x) break; w.timers = w.timers.filter(y => y !== x); w.t = x.at; x.fn(); } w.t = end; };
  w.say = (cid, o) => w.room.message(cid, typeof o === 'string' ? o : JSON.stringify(o));
  w.all = (cid, t) => (w.sent.get(cid) || []).filter(m => !t || m.t === t);
  w.last = (cid, t) => w.all(cid, t).at(-1);
  w.clear = () => w.sent.clear();
  w.join = (cid, who = { name: NAMES[cid - 1] }, id = ID(cid)) => { w.room.open(cid); w.say(cid, { t: 'hi', v: 1, id, who }); return w.last(cid, 'welcome')?.you; };
  w.keep = (ms, cids) => { for (let k = ms; k > 0; k -= 5000) { w.run(Math.min(5000, k)); for (const c of cids) w.say(c, { t: 'ping', c: 1 }); } };      // as a page does
  return w;
}
/* three on the roof, on the paw, the race has started */
function started(n = 3) {
  const w = world(), cids = [...Array(n).keys()].map(i => i + 1), pids = cids.map(c => w.join(c));
  for (const c of cids) w.say(c, { t: 'roof', on: 1 });
  for (const c of cids) w.say(c, { t: 'mat', on: 1 });
  w.run(3000); assert.equal(w.room.race.ph, 'go'); return { w, cids, pids };
}

await test('names are those of people-data.json', () => {
  const d = JSON.parse(readFileSync(new URL('../src/people-data.json', import.meta.url)));
  assert.deepEqual(NAMES, d.agents.map(a => a.name).filter(n => n !== 'Courier')); assert.equal(NAMES.length, 27);
});

await test('join, taken name, 9th player, random who', () => {
  const w = world(); w.room.open(1); assert.deepEqual(w.last(1), { t: 'room', taken: [], n: 0, full: false });
  w.join(1); w.join(2, { name: 'Ashlyn' });
  assert.equal(w.last(2).why, 'taken'); assert(!w.shut.has(2));
  w.say(2, { t: 'hi', v: 1, id: ID(2), who: { rnd: 5, nick: "Веселий Пельмень" } }); assert.equal(w.last(2).t, 'welcome'); assert.equal(w.last(1).t, 'join');
  for (let c = 3; c <= 8; c++) assert(w.join(c));
  w.room.open(9); assert.equal(w.last(9).full, true); assert.equal(w.last(9).taken.length, 7);
  w.say(9, { t: 'hi', v: 1, id: ID(9), who: { name: 'Daryna' } }); assert.equal(w.last(9).why, 'full'); assert(w.shut.has(9));
});

await test('the house in common: kept for late guests, the last word wins, hands are private', () => {
  const w = world(), a = w.join(1), b = w.join(2); assert.deepEqual(w.last(1, 'welcome').objs, []); w.clear();
  w.say(1, { t: 'o', k: 'st', v: { lamp: 0 } }); assert.deepEqual(w.last(2, 'o'), { t: 'o', k: 'st', v: { lamp: 0 }, pid: a }); assert.deepEqual(w.last(1, 'o'), w.last(2, 'o'));
  w.say(2, { t: 'o', k: `~${b}.h`, v: 'cup' }); w.say(1, { t: 'o', k: `~${b}.h`, v: 'pot' }); assert.equal(w.last(1, 'o').v, 'cup');
  w.join(3); assert.deepEqual(w.last(3, 'welcome').objs, [['st', { lamp: 0 }], [`~${b}.h`, 'cup']]);
  w.clear(); w.say(1, { t: 'e', k: 'tap', v: 3 }); assert.deepEqual(w.last(2, 'e'), { t: 'e', pid: a, k: 'tap', v: 3, at: w.t }); assert.equal(w.all(1, 'e').length, 0);
  w.clear(); for (const bad of [{ k: 'a b', v: 1 }, { k: 5, v: 1 }, { k: 'x' }, { v: 1 }, { k: 'x'.repeat(41), v: 1 }]) { w.say(1, { t: 'o', ...bad }); w.say(1, { t: 'e', ...bad }); } assert.equal(w.all(2, 'o').length + w.all(2, 'e').length, 0);
  w.say(1, { t: 'o', k: 'st', v: 'x'.repeat(420) }); assert.deepEqual(w.last(1, 'o').v, { lamp: 0 }); assert.equal(w.all(2, 'o').length, 0);
  w.say(2, { t: 'bye' }); assert.deepEqual(w.last(1, 'o'), { t: 'o', k: `~${b}.h`, v: null, pid: b });
  w.say(1, { t: 'bye' }); w.say(3, { t: 'bye' }); w.join(4); assert.deepEqual(w.last(4, 'welcome').objs, []);
});
await test('music: one for the room, late guests hear it, a stale off is refused', () => {
  const w = world(), a = w.join(1), b = w.join(2); assert.equal(w.last(1, 'welcome').mus, null); w.clear();
  w.say(1, { t: 'mus', k: 'lofi', src: 'radio' }); const m = w.last(2, 'mus').mus; assert.deepEqual(m, { k: 'lofi', src: 'radio', at: w.t, pid: a }); assert.deepEqual(w.last(1, 'mus').mus, m);
  w.run(4000); w.say(2, { t: 'mus', k: 'song', src: 'vinyl' }); const n = w.last(1, 'mus').mus; assert.equal(n.pid, b);
  w.clear(); w.say(1, { t: 'mus', k: null, at: m.at }); assert.deepEqual(w.last(1, 'mus'), { t: 'mus', mus: n, pid: a }); assert.equal(w.all(2, 'mus').length, 0);
  w.join(3); assert.deepEqual(w.last(3, 'welcome').mus, n);
  w.clear(); for (const bad of [{ k: 'LOFI', src: 'radio' }, { k: 'lofi' }, { k: 'x'.repeat(13), src: 'radio' }, { k: {}, src: 'radio' }]) w.say(1, { t: 'mus', ...bad }); assert.equal(w.all(2, 'mus').length, 0);
  w.say(2, { t: 'bye' }); w.say(3, { t: 'mus', k: null, at: n.at }); assert.equal(w.last(1, 'mus').mus, null);
  w.say(1, { t: 'mus', k: 'boost', src: 'boost' }); const h = w.last(3, 'mus').mus; w.keep(70e3, [1, 3]); w.say(3, { t: 'mus', k: null }); w.say(3, { t: 'mus', k: 'lofi', src: 'rec' }); assert.deepEqual(w.last(3, 'mus').mus, h); assert.equal(w.last(1, 'mus').mus.k, 'boost');
  w.keep(1000, [1, 3]); w.say(3, { t: 'mus', k: 'lofi', src: 'rec' }); assert.equal(w.last(1, 'mus').mus.k, 'lofi');
  w.say(1, { t: 'mus', k: 'disco', src: 'gym' }); w.say(1, { t: 'bye' }); w.say(3, { t: 'bye' }); w.join(4); assert.equal(w.last(4, 'welcome').mus, null);
});

await test('piano: a key goes to the others with its time', () => {
  const w = world(), a = w.join(1); w.join(2); w.clear();
  w.say(1, { t: 'note', k: 39, v: 15, at: w.t - 60 }); assert.deepEqual(w.last(2, 'note'), { t: 'note', pid: a, k: 39, v: 15, at: w.t - 60 }); assert.equal(w.all(1, 'note').length, 0);
  w.say(1, { t: 'note', k: 39, v: 15, at: 5 }); assert.equal(w.last(2, 'note').at, w.t);
  w.clear(); for (const bad of [{ k: 88, v: 9 }, { k: 1.5, v: 9 }, { k: 3 }, { k: 3, v: 99 }]) w.say(1, { t: 'note', ...bad }); assert.equal(w.all(2, 'note').length, 0);
});

await test('bad input is refused and nothing else gets through', () => {
  const bad = [{ name: 'Courier' }, { name: ['Julie'] }, { name: 'Julie', rnd: 1 }, { rnd: -1, nick: 'А' }, { rnd: 1.5, nick: 'А' }, { rnd: '1', nick: 'А' }, { rnd: 1, nick: '<b>x</b>' }, { rnd: 1, nick: 'а'.repeat(25) }, { rnd: 1, nick: {} }, null, 'Julie'];
  bad.forEach((who, i) => { const w = world(); w.join(1, who); assert.equal(w.last(1).why, 'bad', `who ${i}`); assert(w.shut.has(1)); });
  for (const id of ['short', 'x'.repeat(41), 12345678901234567, { a: 1 }]) { const w = world(); w.join(1, { name: 'Julie' }, id); assert.equal(w.last(1).why, 'bad'); }
  const v = world(); v.room.open(1); v.say(1, { t: 'hi', v: 2, id: ID(1), who: { name: 'Julie' } }); assert.equal(v.last(1).why, 'old');

  const w = world(); w.join(1); w.join(2); w.clear();
  for (const s of ['123456', [1, 2, 3], [...POS, 1], ['1', 2, 3, 0, 0, 0, 0], [null, 2, 3, 0, 0, 0, 0], [{ x: 1 }, 2, 3, 0, 0, 0, 0], [[1], 2, 3, 0, 0, 0, 0], [1, 2, 3, 0, 3, 0, 0], [1, 2, 3, 0, 0, 0, 13], [1, 2, 3, 0, 0, 0, 1.5], [1e9, 2, 3, 0, 0, 0, 0]]) { w.say(1, { t: 'p', s }); w.run(100); }
  for (const raw of ['{"t":"p","s":[NaN,2,3,0,0,0,0]}', '{"t":"p","s":[1e999,2,3,0,0,0,0]}', 'null', '7', '"p"', '[]', '{', '{"t":"__proto__"}', '{"t":"constructor"}']) { w.say(1, raw); w.run(100); }
  for (const m of [{ t: 'say', n: 6 }, { t: 'say', n: '1' }, { t: 'level', n: 3 }, { t: 'level', n: [1] }, { t: 'away', on: true }, { t: 'roof', on: 'yes' }, { t: 'mat', on: {} }, { t: 'step', i: 5 }, { t: 'bone', n: 0 }, { t: 'fin' }, { t: 'ping', c: 'x' }, { t: 'hi', v: 1, id: ID(3), who: { name: 'Sophia' } }]) w.say(1, m);
  assert.deepEqual(w.all(2), []); assert.deepEqual(w.all(1), []); assert.equal(w.room.players.size, 2); assert.equal(w.saves, 0);
  w.run(1000); w.say(1, { t: 'p', s: POS, extra: { deep: [1] } }); assert.deepEqual(w.last(2), { t: 'p', pid: 1, s: POS, at: w.t }); assert.deepEqual(w.all(1), []);
});

await test('too many and too long messages', () => {
  const w = world(); w.join(1); w.join(2); w.clear();
  for (let i = 0; i < 40; i++) w.say(1, { t: 'p', s: POS }); assert(w.all(2, 'p').length <= 5);
  w.say(1, { t: 'say', n: 1 }); w.say(1, { t: 'say', n: 2 }); assert.equal(w.all(2, 'say').length, 1); w.run(1000); w.say(1, { t: 'say', n: 2 }); assert.equal(w.all(2, 'say').length, 2);
  w.run(5000); w.clear(); w.say(1, JSON.stringify({ t: 'say', n: 1, x: 'я'.repeat(300) })); assert.deepEqual(w.all(2), []);
  for (let i = 0; i < 70; i++) w.say(1, { t: 'ping', c: i }); assert(w.all(1, 'pong').length <= 60); assert(!w.shut.has(1));
  for (let i = 0; i < 400; i++) w.say(1, { t: 'ping', c: i }); assert(w.shut.has(1));
});

await test('wait, count, false start, go', () => {
  const w = world(); [1, 2, 3].forEach(c => w.join(c));
  [1, 2, 3].forEach(c => w.say(c, { t: 'roof', on: 1 })); w.say(1, { t: 'mat', on: 1 }); assert.equal(w.room.race.ph, 'idle'); assert.deepEqual(w.room.race.on, [1]);
  w.say(2, { t: 'mat', on: 1 }); const t0 = w.t; assert.equal(w.room.race.ph, 'wait'); assert.equal(w.room.race.until, t0 + 8000);
  w.run(7999); assert.equal(w.room.race.ph, 'wait'); w.run(1); assert.equal(w.room.race.ph, 'count'); assert.equal(w.room.race.at, w.t + 3000);
  w.say(3, { t: 'level', n: 2 }); assert.equal(w.room.level, 1);
  w.run(1000); w.say(2, { t: 'mat', on: 0 }); assert.equal(w.room.race.ph, 'idle'); w.run(5000); assert.equal(w.room.race.ph, 'idle');
  w.say(3, { t: 'level', n: 2 }); assert.equal(w.room.level, 2); assert.deepEqual(w.last(1, 'level'), { t: 'level', n: 2, pid: 3 });
  w.say(2, { t: 'mat', on: 1 }); w.say(3, { t: 'mat', on: 1 }); assert.equal(w.room.race.ph, 'count');          // everybody on the roof is on the paw
  w.run(1000); w.say(3, { t: 'mat', on: 0 }); assert.deepEqual(w.room.race.on, [1, 2]); w.say(3, { t: 'mat', on: 1 }); assert.deepEqual(w.room.race.on, [1, 2, 3]);
  w.run(2000); assert.equal(w.room.race.ph, 'go'); w.say(1, { t: 'level', n: 0 }); assert.equal(w.room.level, 2);
});

await test('the arcade: invitation, answers, race of two, board', () => {
  const w = world(), a = w.join(1), b = w.join(2), c = w.join(3), K = cid => w.last(cid, 'kart').kart;
  w.say(2, { t: 'kyes' }); assert.equal(w.all(1, 'kart').length, 0);                       // nobody asked
  w.say(1, { t: 'kask' }); assert.deepEqual([K(3).ph, K(3).by, K(3).until - w.t], ['ask', a, 20e3]);
  w.say(1, { t: 'kyes' }); assert.equal(K(1).ph, 'ask'); w.say(2, { t: 'kno' }); assert.deepEqual(K(1).no, [b]); w.say(3, { t: 'kno' }); assert.deepEqual([K(1).ph, K(1).why], ['idle', 'no']);
  w.say(1, { t: 'kask' }); w.run(20000); assert.deepEqual([K(2).ph, K(2).why], ['idle', 'time']);
  w.say(1, { t: 'kask' }); w.say(1, { t: 'koff' }); assert.equal(K(2).why, 'off');
  w.say(1, { t: 'kask' }); w.say(3, { t: 'kask' }); assert.deepEqual([K(2).ph, K(2).on], ['race', [a, c]]);      // two who ask at once meet
  w.say(2, { t: 'kyes' }); w.say(2, { t: 'kask' }); assert.deepEqual(K(2).on, [a, c]);
  w.say(3, { t: 'koff' }); assert.deepEqual([K(1).ph, K(1).pid], ['idle', c]);            // before the start: called off
  w.say(1, { t: 'kask' }); w.say(2, { t: 'kyes' }); w.clear(); w.say(1, { t: 'k', s: [1, 2, 3, 0, 5, 0, 0] }); assert.equal(w.all(2, 'k').length, 1); assert.equal(w.all(3, 'k').length + w.all(1, 'k').length, 0);
  for (const s of [[1], [1, 2, 3, 0, 5, 0, 'x'], null]) w.say(1, { t: 'k', s }); w.say(3, { t: 'k', s: [1, 2, 3, 0, 5, 0, 0] }); assert.equal(w.all(2, 'k').length, 1);
  for (let i = 0; i < 30; i++) w.say(1, { t: 'k', s: [1, 2, 3, 0, 5, 0, 0] }); assert(w.all(2, 'k').length <= 6);
  w.say(1, { t: 'kfin', ms: 60000 }); assert.equal(w.room.kart.fin.length, 0); w.keep(77000, [1, 2, 3]); w.say(1, { t: 'kfin', ms: 1000 }); assert.equal(w.room.kart.fin.length, 0);
  w.say(2, { t: 'kfin', ms: 69800 }); w.say(1, { t: 'kfin', ms: 69500 }); assert.deepEqual([K(3).ph, K(3).win, K(3).res], ['end', a, [{ pid: a, ms: 69500 }, { pid: b, ms: 69800 }]]);   // by the clock, not by who told first
  assert.deepEqual(w.last(3, 'ktop').top, [[NAMES[0], 69500], [NAMES[1], 69800]]);
  w.say(2, { t: 'ktime', ms: 64000 }); w.say(2, { t: 'ktime', ms: 80000 }); w.say(3, { t: 'ktime', ms: 95000 }); assert.deepEqual(w.last(3, 'ktop').top, [[NAMES[1], 64000], [NAMES[0], 69500]]);
  /* late: finishes, but nobody wins; a lost line: the other goes on alone */
  w.say(1, { t: 'kask' }); w.say(2, { t: 'kyes' }); w.keep(107000, [1, 2, 3]); w.say(1, { t: 'kfin', ms: 99000 }); w.room.closed(2); w.keep(16000, [1, 3]); assert.deepEqual([K(1).ph, K(1).win, K(1).out], ['end', 0, [b]]);
  const w2 = world(w.disk); w2.join(4); assert.deepEqual(w2.last(4, 'welcome').ktop[0], [NAMES[1], 64000]); assert.equal(w2.last(4, 'welcome').kart.ph, 'idle');
  /* nobody finishes: it ends by itself */
  w.join(2); w.say(1, { t: 'kask' }); w.say(2, { t: 'kyes' }); w.keep(178000, [1, 2, 3]); assert.deepEqual([K(1).ph, K(1).win], ['end', 0]);
});
await test('finish rules, 90 s, score, bones once, total for the evening', () => {
  const { w, cids } = started(5);
  w.say(1, { t: 'step', i: 45 }); w.say(1, { t: 'step', i: 3 }); assert.equal(w.room.race.steps[1], 45); assert.equal(w.all(2, 'step').length, 1);
  w.say(1, { t: 'fin' }); assert.equal(w.room.race.fin.length, 0, 'too early');
  w.keep(20000, cids);
  w.say(2, { t: 'step', i: 39 }); w.say(2, { t: 'fin' }); assert.equal(w.room.race.fin.length, 0, 'too low');
  for (const n of [0, 0, 1, 5, -1, 1.5]) w.say(1, { t: 'bone', n }); assert.equal(w.room.race.bones[1], 2);
  w.say(3, { t: 'bone', n: 4 });
  w.say(1, { t: 'fin' }); const first = w.t; w.say(1, { t: 'fin' }); assert.equal(w.room.race.fin.length, 1); assert.equal(w.room.race.until, first + 90000);
  w.say(1, { t: 'bone', n: 2 }); assert.equal(w.room.race.bones[1], 2, 'no bones after the finish');
  for (const c of [2, 4, 5]) { w.say(c, { t: 'step', i: 50 }); w.keep(1000, cids); w.say(c, { t: 'fin' }); }
  w.keep(first + 89999 - w.t, cids); assert.equal(w.room.race.ph, 'go'); w.run(1); assert.equal(w.room.race.ph, 'end');
  const res = w.room.race.res; assert.deepEqual(res.map(r => [r.pid, r.place, r.pts, r.total]), [[1, 1, 7, 7], [2, 2, 3, 3], [4, 3, 2, 2], [5, 4, 1, 1], [3, null, 1, 1]]);
  assert.equal(res[0].name, NAMES[0]); assert.equal(res[4].ms, null); assert.deepEqual(w.last(2, 'pts').pts, { 1: 7, 2: 3, 3: 1, 4: 2, 5: 1 });
  cids.forEach(c => w.say(c, { t: 'mat', on: 0 })); w.keep(15000, cids); assert.equal(w.room.race.ph, 'idle'); assert.equal(w.room.race.res, null);
  cids.forEach(c => w.say(c, { t: 'mat', on: 1 })); w.keep(3000, cids); assert.equal(w.room.race.ph, 'go'); assert.deepEqual(w.room.race.bones, {});
  w.keep(20000, cids); w.say(1, { t: 'bone', n: 0 }); w.say(1, { t: 'step', i: 60 }); w.say(1, { t: 'fin' });
  for (const c of [2, 3, 4, 5]) w.say(c, { t: 'roof', on: 0 });
  assert.equal(w.room.race.ph, 'end'); assert.equal(w.room.race.res[0].total, 13);
});

await test('a drop: 15 s, coming back, the score by id', () => {
  const { w, pids } = started(3);
  w.room.closed(2); w.clear(); w.keep(14000, [1, 3]); assert.equal(w.room.players.size, 3);
  assert.equal(w.join(12, { name: NAMES[1] }, ID(2)), pids[1]); assert.equal(w.all(1, 'join').length + w.all(1, 'left').length, 0);
  assert.equal(w.last(12, 'welcome').race.ph, 'go'); w.say(12, { t: 'roof', on: 1 }); w.keep(30000, [1, 12, 3]); assert.deepEqual(w.room.race.out, []);
  w.room.closed(12); w.keep(15000, [1, 3]); assert.equal(w.last(1, 'left').pid, pids[1]); assert.deepEqual(w.room.race.out, [pids[1]]);
  /* a reload: the new page is not on the roof, so after 15 s she is out of the race */
  w.join(13, { name: NAMES[2] }, ID(3)); assert(w.shut.has(3)); assert.equal(w.last(3).why, 'else'); w.keep(15000, [1, 13]); assert.deepEqual(w.room.race.out, [pids[1], pids[2]]);
  w.say(1, { t: 'roof', on: 0 }); assert.equal(w.room.race.ph, 'end');
});

await test('silence: 30 s, away 180 s, no hi 60 s, then the room is empty and has no timers', () => {
  const w = world(); w.join(1); w.join(2); w.say(2, { t: 'away', on: 1 }); assert.deepEqual(w.last(1, 'away'), { t: 'away', pid: 2, on: 1 });
  w.run(30000); assert(w.shut.has(1)); assert(!w.shut.has(2)); w.run(150000); assert(w.shut.has(2)); w.run(15000); assert(w.room.empty); assert.equal(w.timers.length, 0);
  w.room.open(5); w.keep(55000, [5]); assert(!w.shut.has(5)); w.keep(5000, [5]); assert(w.shut.has(5)); w.run(1); assert.equal(w.timers.length, 0);
});

await test('bye frees the place and the name; the score is stored for 12 h', () => {
  const { w, cids } = started(2); w.keep(20000, cids); w.say(1, { t: 'step', i: 40 }); w.say(1, { t: 'fin' }); w.say(2, { t: 'bye' });
  assert.equal(w.last(1, 'left').pid, 2); assert.deepEqual(w.last(2), { t: 'room', taken: [NAMES[0]], n: 1, full: false }); assert.equal(w.room.race.ph, 'end');
  w.say(1, { t: 'bye' }); assert.equal(w.room.players.size, 0); assert.equal(w.room.race.ph, 'idle'); w.room.closed(1); w.room.closed(2); assert(w.room.empty);
  const again = world(w.disk); again.t = w.t + 11 * 3600e3; again.join(1); assert.equal(again.last(1, 'welcome').players[0].pts, 5);
  assert.equal(again.join(2), 2, 'a new id does not get somebody else’s number');
  const late = world(w.disk); late.t = w.t + 40 * 3600e3; late.join(1); assert.equal(late.last(1, 'welcome').players[0].pts, 0);
  assert(!JSON.stringify(w.disk).includes('"s"'));
});

await test('worker.js checks the code, the Origin and the upgrade', async () => {
  const env = { ROOMS: { idFromName: c => c, get: () => ({ fetch: () => 'room' }) } };
  const go = (path, h) => worker.fetch(new Request('https://x.dev' + path, { headers: h }), env), ok = { Origin: 'https://game.dog-experts-3d.workers.dev', Upgrade: 'websocket' };
  assert.equal(await go('/room/abc234', ok), 'room'); assert.equal(await go('/room/abc234', { ...ok, Origin: 'http://localhost:8000' }), 'room');
  assert.equal((await go('/room/abc10l', ok)).status, 404);
  for (const Origin of ['null', 'https://evil.example', 'http://localhost.evil.example']) assert.equal((await go('/room/abc234', { ...ok, Origin })).status, 403);
  assert.equal((await go('/room/abc234', { Origin: ok.Origin })).status, 426);
});

/* ---------- the real server ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function serve(DEV) {
  const p = spawn(process.execPath, [fileURLToPath(new URL('./node.js', import.meta.url))], { env: { ...process.env, PORT: '0', DEV }, stdio: ['ignore', 'pipe', 'ignore'] });
  const port = await new Promise((res, rej) => { p.stdout.on('data', d => { const m = String(d).match(/localhost:(\d+)/); if (m) res(+m[1]); }); p.on('exit', () => rej(new Error('server died'))); });
  return { p, port };
}
async function until(fn, ms = 5000) { for (const end = Date.now() + ms; ;) { const v = fn(); if (v) return v; if (Date.now() > end) throw new Error('timeout: ' + fn); await sleep(20); } }
/* a raw socket, to send what a browser would not */
function raw(port, origin, path = '/room/abc234') {
  return new Promise(res => {
    const s = connect(port, '127.0.0.1'), c = { s, got: Buffer.alloc(0), shut: false };
    s.on('data', d => { c.got = Buffer.concat([c.got, d]); if (c.got.includes('\r\n\r\n')) res(c); }); s.on('close', () => { c.shut = true; res(c); }); s.on('error', () => { });
    s.write(`GET ${path} HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n${origin ? `Origin: ${origin}\r\n` : ''}\r\n`);
  });
}
const masked = (op, text, fin = 1, mask = 1) => { const b = Buffer.from(text), n = b.length, head = n < 126 ? [fin << 7 | op, mask << 7 | n] : [fin << 7 | op, mask << 7 | 126, n >> 8, n & 255]; const k = [1, 2, 3, 4]; return Buffer.concat([Buffer.from(mask ? [...head, ...k] : head), mask ? Buffer.from(b.map((v, i) => v ^ k[i & 3])) : b]); };

const prod = await serve(''), dev = await serve('1');
try {
  await test('node.js without DEV: only the game’s site', async () => {
    for (const [origin, status] of [['https://sinimines.github.io', 101], ['null', 403], ['http://localhost:8000', 403], [undefined, 403], ['https://evil.example', 403]]) { const c = await raw(prod.port, origin); assert(c.got.toString().startsWith(`HTTP/1.1 ${status}`), `${origin}`); c.s.destroy(); }
    const c = await raw(dev.port, 'null'); assert(c.got.toString().startsWith('HTTP/1.1 101')); assert(c.got.includes('s3pPLMBiTxaQ9kYGzzhZRbK+xOo=')); c.s.destroy();
    const n = await raw(dev.port, 'null', '/room/ABC'); assert(n.got.toString().startsWith('HTTP/1.1 404')); n.s.destroy();
  });
  await test('node.js frames: fragments, ping, close, unmasked, too big', async () => {
    const c = await raw(dev.port, 'null', '/room/fragaa');
    c.s.write(Buffer.concat([masked(1, '{"t":"pi', 0), masked(9, 'hey'), masked(0, 'ng","c":', 0), masked(0, '42}')]));
    await until(() => c.got.includes('"pong","c":42')); assert(c.got.includes(Buffer.from([0x8a, 3, ...Buffer.from('hey')])));
    const bytes = masked(1, '{"t":"ping","c":43}'); for (const b of bytes) c.s.write(Buffer.from([b])); await until(() => c.got.includes('"c":43'));
    c.s.write(masked(8, '')); await until(() => c.shut);
    for (const frame of [masked(1, 'x', 1, 0), masked(1, 'x'.repeat(5000)), masked(0, 'x'), Buffer.from([0x81, 0xff, 0, 0, 0, 1, 0, 0, 0, 0])]) { const b = await raw(dev.port, 'null', '/room/fragaa'); b.s.write(frame); await until(() => b.shut); }
  });

  await test('8 clients at once, a whole race (about 25 s)', async () => {
    const make = i => new Promise(res => {
      const c = { ws: new WebSocket(`ws://127.0.0.1:${dev.port}/room/race22`), got: [], send: o => c.ws.send(JSON.stringify(o)), last: t => c.got.filter(m => m.t === t).at(-1) };
      c.ws.onmessage = e => c.got.push(JSON.parse(e.data)); c.ws.onopen = () => { c.send({ t: 'hi', v: 1, id: ID(i), who: { name: NAMES[i] } }); res(c); };
    });
    const cs = await Promise.all([...Array(8).keys()].map(make)); await until(() => cs.every(c => c.last('welcome')));
    const pid = cs.map(c => c.last('welcome').you); assert.equal(new Set(pid).size, 8);
    let k = 0; const moving = setInterval(() => { k++; cs.forEach(c => c.send({ t: 'p', s: [k, 2, 3, 0, 0, 1, 0] })); if (k % 50 === 0) cs.forEach(c => c.send({ t: 'ping', c: k })); }, 100);
    cs.forEach(c => c.send({ t: 'roof', on: 1 })); cs.forEach(c => c.send({ t: 'mat', on: 1 }));
    await until(() => cs.every(c => c.last('race')?.race.ph === 'go'), 15000); assert.equal(cs[0].last('race').race.on.length, 8);
    await sleep(20500);
    for (let i = 0; i < 8; i++) { cs[i].send({ t: 'bone', n: 0 }); cs[i].send({ t: 'step', i: 60 }); cs[i].send({ t: 'fin' }); await sleep(30); }
    await until(() => cs.every(c => c.last('race').race.ph === 'end'));
    assert.deepEqual(cs[7].last('race').race.res.map(r => [r.pid, r.pts]), pid.map((p, i) => [p, ([5, 3, 2][i] ?? 1) + 1]));
    clearInterval(moving);
    await until(() => cs[0].got.filter(m => m.t === 'p' && m.pid === pid[7]).length > 150); assert(cs.every(c => c.ws.readyState === 1 && !c.last('no')));
    cs.forEach(c => c.ws.close()); await until(() => cs.every(c => c.ws.readyState === 3));
  });

  await test('net.js: connect, clock, taken, resume after a drop, bye', async () => {
    globalThis.location = { search: `?server=ws://localhost:${dev.port}`, hash: '#abc234' };
    const { Net, SERVER, newCode, codeFromHash } = await import('../src/multi/net.js');
    assert.match(newCode(), /^[a-hj-km-np-z2-9]{6}$/); assert.equal(codeFromHash(), 'abc234'); assert.equal(codeFromHash('#abc10l'), null);
    const a = new Net('netaaa'), seen = []; a.on('state', s => seen.push(s)); a.hello({ name: 'Julie' });
    await until(() => a.state === 'in'); const you = a.you;
    let prev = 0; for (let i = 0; i < 100; i++) { const n = a.now(); assert(n >= prev); prev = n; await sleep(10); }
    assert(Math.abs(a.now() - Date.now()) < 100, 'clock');
    assert(a.send({ t: 'mat', on: 1 }));
    a.ws.close(); await until(() => a.state === 'lost'); assert.equal(a.send({ t: 'ping', c: 1 }), false);
    let race; a.on('welcome', m => { race = m; }); await until(() => a.state === 'in', 4000); assert.equal(a.you, you); assert(race);
    a.send({ t: 'bye' }); assert.equal(a.state, 'room'); a.hello({ name: 'Sophia' }); await until(() => a.state === 'in');
    a.close(); assert.equal(a.state, 'off'); assert.deepEqual(seen.slice(0, 3), ['in', 'lost', 'in']);
    { const WS = globalThis.WebSocket, went = []; globalThis.WebSocket = class { constructor(u) { went.push(u); } close() { } send() { } };          // never the real server from a test
      for (const search of ['', '?server=wss://evil.example']) { location.search = search; const n = new Net('netaaa'); assert.equal(n.url, SERVER + '/room/netaaa'); n.close?.(); }
      assert.ok(went.every(u => String(u).startsWith(SERVER + '/room/'))); globalThis.WebSocket = WS; }
    { const off = new Net('bad code'), s = []; off.on('state', v => s.push(v)); assert.equal(off.state, 'off'); assert.equal(off.send({ t: 'bye' }), false); await sleep(0); assert.deepEqual(s, ['off']); }
  });
} finally { prod.p.kill(); dev.p.kill(); }
console.log('all passed');
