/* Upstairs (library), the gym, the bathroom, the stairs and the wardrobe: what one player does to a thing there, all of them see. share.js explains the tools */
import * as THREE from 'three';
import { MP } from '../hook.js';
import { BOMBS } from '../../bath.js';
import { TASKS } from '../../library.js';
import { STOPS_Y } from '../../shelf.js';
import { WALL_SLOTS } from '../../printer.js';
import { lin, recolor } from '../../mesh.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, val = v => typeof v === 'function' ? v() : v, r1 = v => Math.round(v * 10) / 10, Y0 = 715;
/* out of my own sight, though the game keeps switching .visible: the layers go */
const hide = (o, on) => o && o.traverse(m => { if (on) { if (m.userData.lm === undefined) m.userData.lm = m.layers.mask; m.layers.mask = 0; } else if (m.userData.lm !== undefined) { m.layers.mask = m.userData.lm; delete m.userData.lm; } });

export default (S, C) => {
  const { me, st } = C, L = C.floors.up, G = C.floors.down, B = C.bath, R = C.stairs, W = C.wardrobe;
  const others = () => [...S.players.all.values()], holds = (id, v) => others().find(q => q.has && q.has[id] !== undefined && (v === undefined || q.has[id][0] === v)), near = (x, y, r = 12) => others().find(q => q.s && Math.hypot(q.s[0] - x, q.s[1] - y) < r);
  const hits = (room, name) => S.hits.filter((h, i) => S.rooms[i] === room && S.names[i] === name);
  /* a key of a thing is given another body: make(what it was, the hit) */
  const wrap = (room, name, keys, f) => { for (const h of hits(room, name)) for (const k of keys) { const old = h[k]; if (old) h[k] = () => { const a = val(old); return a && f(a, h, k); }; } };
  const busy = (room, name, keys, who) => wrap(room, name, keys, (a, h) => { const q = who(h); return q ? ['зайнято', () => C.toast(`Зайнято: ${q.nick} 🙂`)] : a; });
  /* E or F is also told to the others (name of the event, what goes with it) */
  const also = (room, name, k, ev, data = () => 1, when) => wrap(room, name, [k], a => [a[0], () => { const ok = !when || when(a[0]); if (!MP.ghost && ok) S.emit(ev, data()); a[1](); }]);
  /* the same thing done by me as if I stood where that player stands: bubbles, dust, the ball */
  const like = (q, f) => { const r = q.p.root.position, was = [me.x, me.y, me.z, me.yaw, me.pitch]; Object.assign(me, { x: r.x, y: r.y, z: r.z + 30, yaw: q.p.yaw - PI, pitch: 0 }); try { f(); } finally { [me.x, me.y, me.z, me.yaw, me.pitch] = was; } };
  const there = (room, name, k) => { S.own(room, { [name]: k }, 'те саме з місця того гравця: like'); also(room, name, k, 'like', () => [S.hits.indexOf(hits(room, name)[0]), k]); };
  S.on('like', ([i, k], q) => { const a = S.hits[i] && val(S.hits[i][k]); if (a) like(q, a[1]); });
  /* something that timers blink: told only when it has come to rest */
  const settled = (key, get, set) => { let v = get(), out = v, t = 0; S.ticks.push(dt => { const now = get(); if (now !== v) { v = now; t = 0; } else if ((t += dt) > .4) out = v; }); S.state(key, () => out, x => { set(x); v = out = get(); t = 9; }); };
  const ownIfFree = (room, names, why) => { for (const n in names) for (const k of names[n]) if (!S.rules.has(`${room}:${n}:${k}`)) S.own(room, { [n]: k }, why); };

  /* ================= the library ================= */
  const z = L.z, hot = L.hot, P = L.printer, sh = L.shelf, T = L.telescope;
  S.fields('u.mood', z, ['mood']); S.fields('u.gmood', G.z, ['mood']); S.fields('u.pal', L, ['pal']); S.fields('u.hot', hot, ['pal', 'on']);
  for (const k in z.off) settled('u.off.' + k, () => z.off[k] ? 1 : 0, v => { z.off[k] = v; });
  S.state('u.board', () => [L.board.L.map(t => `${t.k}.${t.c}`).join(' '), L.nk || 6], ([list, nk]) => { L.board.L = list.split(' ').map(s => { const [k, c] = s.split('.').map(Number); return { t: TASKS[k % TASKS.length], c, k }; }); L.nk = nk; L.draw(); });
  S.repeat('lib', { 'Крісло': 'f', 'Полиця': 'e', 'Лампи над столом': 'ef', 'Торшер': 'ef', 'Неон «РАЗОМ»': 'ef', 'Дошка завдань': 'ef', 'Вікно': 'e', 'Двері на сходи': 'f', 'Зелена лампа': 'ef', 'Неон «Місце для…»': 'ef', 'Вініловий програвач': 'f', 'Принтер': 'f', 'Телескоп': 'f', 'Робоче місце': 'f', 'Світло': 'ef', 'Бігова доріжка': '' }, { loose: true });
  there('lib', 'Книжкова стіна', 'f');

  /* the ladder */
  S.state('u.ladder', () => [sh.to, sh.way], ([to, way], q, first) => {
    if (to === sh.to) { sh.way = way; return; } if (sh.seat || sh.to !== sh.at) return false; sh.way = way;
    if (first) { sh.go(to); sh.at = to; sh.y = STOPS_Y[to]; sh.block(sh.y); } else sh.go(to);
  });
  const onLadder = () => others().find(q => q.s && q.s[4] === 1 && Math.hypot(q.s[0] - 66, q.s[1] - Y0 - sh.y) < 9);
  busy('lib', 'Драбина', ['e', 'f'], h => h.when && !sh.seat ? onLadder() : null);
  S.mirror('u.peek', sh, 'peek', { pack: () => me.y, open: y => y, run: (y, q, old) => { const was = me.y; me.y = y; try { old(); } finally { me.y = was; } } });
  /* the book in the hand */
  const bookGone = q => { if (q.book) { sh.free(q.book); q.book = null; } };
  S.hand('book', () => sh.held && sh.held.ph !== 'shut' ? [sh.held.k, sh.held.ph === 'turn' ? sh.held.next : sh.held.spread] : null, (q, v) => {
    if (!v) return bookGone(q); if (!q.book || q.book.k !== v[0]) { bookGone(q); q.book = sh.make(v[0]); for (const m of q.book.M) m.color.setScalar(.8); sh.open(q.book, 1); S.carry(q, q.book.o, { pose: 'read', at: [-3.6, -1.5, 1.5], scale: .8, turn: [PI / 2 + .5, PI, 0] }); C.sfx.swoosh(); }
    sh.pages(q.book, v[1]);
  });

  /* the telescope: where it points; one looks through it at a time */
  S.state('u.tel', () => [T.wantAz, T.wantAlt].map(v => Math.round(v * 1000) / 1000), ([a, b], q, first) => { if (T.sky.on) return false; T.aim(a, b); if (first) { T.az = T.wantAz; T.alt = T.wantAlt; } T.turn(); });
  S.hand('sky', () => T.sky.on ? 1 : null, () => { });
  busy('lib', 'Телескоп', ['e'], () => holds('sky'));

  /* the printer, its paper jam and the sheets on the wall */
  const di = s => s && s.img ? C.dogT.findIndex(t => t.image === s.img) : -1;
  const sheetOf = ([k, d], tape) => { const s = P.sheet(k); if (d >= 0 && C.dogT[d]) s.img = C.dogT[d].image; P.paint(s, tape); return s; };
  S.state('u.prn', () => P.s === 'idle' ? 0 : [P.s === 'jam' || P.s === 'print' && P.jam ? 2 : 1, P.out.k, di(P.out)], (v, q, first) => {
    if (!v) { if (P.s === 'jam') P.unjam(); else if (P.s !== 'idle') { P.free(P.out); P.out = null; P.s = 'idle'; } return; }
    if (P.s !== 'idle') { if (P.out.k === v[1]) return; P.free(P.out); P.wad.visible = false; }
    P.out = sheetOf([v[1], v[2]], false); P.last = v[1]; P.jam = v[0] === 2; P.s = 'print'; P.t = 0; L.put(P.out.o, 264, 160.4, 17.75); P.grow(0);
    if (first) { P.s = P.jam ? 'jam' : 'ready'; P.wad.visible = P.jam; P.grow(P.jam ? 0 : 1); } else C.sfx.click();
  });
  S.state('u.prnN', () => [P.n, P.jamAt], ([n, j]) => { P.n = n; P.jamAt = j; });
  const { SLOTS, SZ, WALL } = WALL_SLOTS;
  S.state('u.wall', () => [P.hung.map(s => s ? [s.k, di(s)] : 0), P.order.join('')], ([list, order]) => {
    list.forEach((v, i) => { const s = P.hung[i]; if (v ? s && s.k === v[0] && di(s) === v[1] : !s) return; if (s) { P.free(s); P.hung[i] = null; } if (!v) return; const n = P.hung[i] = sheetOf(v, true); n.o.position.set(SLOTS[i], Y0 + WALL, SZ); n.o.rotation.set(PI / 2, (i - 1) * .04, 0); n.m.color.setScalar(.03 + .85 * st.power); L.g.add(n.o); C.sfx.tap(); });
    P.order = [...order].map(Number);
  });
  S.hand('sheet', () => P.held ? [P.held.k, di(P.held)] : null, (q, v) => {
    if (q.sheet) { P.free(q.sheet); q.sheet = null; } if (!v) return; q.sheet = sheetOf(v, false); q.sheet.m.color.setScalar(.85); S.carry(q, q.sheet.o, { at: [-2.6, -2, 4.5], turn: [PI / 2, 0, 0] }); C.sfx.swoosh();
  });
  S.mirror('u.crumple', P, 'crumple', { pack: () => 0, open: () => [], first: () => !!P.held && !P.m, run: (a, q) => { const r = q.p.root.position, y = q.p.yaw; P.toss(V(r.x + Math.sin(y) * 7, r.y - Math.cos(y) * 7, r.z + 22), V(Math.sin(y) * 26, -Math.cos(y) * 26, 16)); C.sfx.swoosh(); } });

  S.own('lib', { 'Робоче місце': 'e', 'Крісло': 'e', 'Диванчик': 'e', 'Місце біля вікна': 'e' }, 'сідаю я сама: інших видно на місці (players.js)');
  S.own('lib', { 'Диванчик': 'f', 'Місце біля вікна': 'f' }, 'знахідки: кожен свої');
  S.own('lib', { 'Книжкова стіна': 'e', 'Драбина': 'ef', 'Принтер': 'e', 'Зім’ятий папір': 'e', 'Аркуш': 'e', 'Стіна для аркушів': 'e', 'Аркуш на стіні': 'f' }, 'стан і «в руках» у sync/upstairs.js');
  S.own('lib', { 'Телескоп': 'e', 'Ноутбук': 'e', 'Аркуш на стіні': 'e' }, 'роздивляюся сама (куди наведено й дошка: стан)');
  S.own('lib', { 'Двері на сходи': 'e' }, 'переходжу сама');
  S.own('lib', { 'Вініловий програвач': 'e' }, 'музика спільна: tune.js');
  S.own('lib', { 'Бігова доріжка': 'ef' }, 'моя доріжка: сідаю й міняю свій темп, біг видно на фігурі');
  ownIfFree('lib', { 'Печиво': 'ef' }, 'банка: окремий файл');
  ownIfFree('main', { 'Драбина': 'ef' }, 'я на драбині: заглядаю (u.peek) і злажу сама');
  ownIfFree('lib', { 'Вікно': 'f' }, 'подихати на скло: окремий файл');
  for (const r of ['lib', 'gym']) ownIfFree(r, { 'Ліфт': 'efr' }, 'ліфт: рух самого гравця');
  for (const r of ['lib', 'gym', 'bath', 'stair', 'ward']) ownIfFree(r, { 'Монстера': 'efr', 'Пальма': 'efr', 'Пальмочка': 'efr' }, 'рослини: окремий файл');
  for (const [key, k] of S.C.things.looks || []) { const i = key.indexOf(':'), room = key.slice(0, i); if (['lib', 'gym', 'bath', 'stair', 'ward'].includes(room)) ownIfFree(room, { [key.slice(i + 1)]: k }, 'взяти до рук: окремий файл'); }

  /* ================= the gym ================= */
  const bench = G.bench, K = G.kettle, LK = G.lockers, CL = G.cooler, BG = G.bag, ball = G.ball;
  S.fields('u.gpal', G, ['pal']);
  S.repeat('gym', { 'Боксерська груша': 'f', 'Шведська стінка': 'e', 'Фітбол': 'e', 'Неон «ЩЕ РАЗ»': 'ef', 'Світло': 'ef' }, { loose: true });
  /* the fitball rolls from where that one stands */
  also('gym', 'Фітбол', 'f', 'u.push', () => [r1(ball.position.x), r1(ball.position.y)]);
  S.on('u.push', ([x, y], q) => { ball.position.x = x; ball.position.y = y; const h = hits('gym', 'Фітбол')[0], a = val(h.f); if (a) like(q, a[1]); });
  const smile = hits('gym', 'Дзеркало')[0]; also('gym', 'Дзеркало', 'e', 'u.smile'); S.on('u.smile', (v, q) => { q.p.wave(2.2); const a = val(smile.e); if (a) like(q, a[1]); });
  /* the punch bag swings in every house */
  const hit0 = BG.hit.bind(BG); BG.hit = () => { const n = hit0(); if (n && !MP.ghost) S.emit('u.bag', 1); return n; };
  S.on('u.bag', (v, q) => { const r = q.p.root.position, [x, y] = BG.mid(); BG.blow(Math.atan2(y - r.y, x - r.x), 1); S.reach(q, [x, y, 34], .35); });

  /* lockers: which doors are open, and what somebody has taken out */
  S.state('u.lockers', () => LK.L.reduce((n, k, i) => n | (k.want ? 1 : 0) << i, 0), (v, q, first) => {
    let wait = false; for (const k of LK.L) { const w = v >> k.i & 1; if (!!k.want === !!w) continue; if (w && !first && LK.swept(k)) { wait = true; continue; } k.want = w; k.t = 0; if (first) { k.a = w * 1.74; k.door.rotation.z = k.a; k.s.off = k.a < .5; } else C.tone(w ? 230 : 330, .3, 'sawtooth', .014, 0, w ? 390 : 210); } if (wait) return false;
  });
  const lkBack = q => { if (q.lk) { hide(q.lk.o, false); q.lk = null; } };
  S.hand('lk', () => LK.out && !LK.out.back ? [LK.out.k.i] : null, (q, v) => {
    lkBack(q); if (!v) return; const k = q.lk = LK.L[v[0]], was = k.o.visible; hide(k.o, false); const c = k.o.clone(true); c.visible = true; hide(k.o, true); S.carry(q, c, { scale: (k.size || 1) * .9, at: [-2.3, -1.5, 1], turn: k.i === 3 ? [0, 0, PI] : [0, 0, 0] }); k.o.visible = was; C.sfx.swoosh();
  });
  LK.L.forEach((k, i) => busy('gym', 'Шафка ' + (i + 1), ['f'], () => holds('lk', i)));
  LK.L.forEach((k, i) => { const h = hits('gym', 'Шафка ' + (i + 1))[0]; also('gym', 'Шафка ' + (i + 1), 'f', 'u.knock', () => i, label => label === 'простукати'); if (h) h.lkI = i; });
  S.on('u.knock', i => { const h = S.hits.find(h => h.lkI === i), a = h && val(h.f); if (a) a[1](); });
  for (let i = 1; i <= 6; i++) S.own('gym', { ['Шафка ' + i]: 'ef' }, 'дверцята й узяте: стан і «в руках»');
  S.own('gym', { 'Дверцята': 'e' }, 'стан шафок');

  /* the water cooler: the cup under the tap is for everybody, a cup in the hand is seen in it */
  S.state('u.cup', () => CL.s === 'pour' || CL.s === 'ready' ? [1, CL.cup.hot ? 1 : 0] : 0, (v, q, first) => {
    if (!v) { if (CL.s === 'pour' || CL.s === 'ready') CL.drop(); return; } if (CL.s !== 'none') return; const was = CL.warm, p = st.power; CL.warm = !!v[1]; st.power = 1; try { CL.pour(); } finally { CL.warm = was; st.power = p; } if (first && CL.cup) { CL.s = 'ready'; CL.fill(CL.cup, 1); }
  });
  S.fields('u.water', CL, ['warm']); S.state('u.lvl', () => Math.round(CL.level * 100), v => { CL.level = v / 100; CL.fillBottle(); });
  const cupGone = q => { if (q.cupW) { q.cupW.o.traverse(m => m.isMesh && m.geometry.dispose()); q.cupW = null; } };
  S.hand('water', () => CL.s === 'held' || CL.s === 'bin' ? [Math.round(CL.cup.lvl * 3), CL.cup.hot ? 1 : 0] : null, (q, v, old) => {
    if (!v) return cupGone(q); if (!q.cupW) { q.cupW = CL.make(); S.carry(q, q.cupW.o, { scale: .72 }); } CL.fill(q.cupW, v[0] / 3); if (old && v[0] < old[0]) S.gesture(q, 'drink', 1.6);
  });
  S.own('gym', { 'Вода': 'ef' }, 'стаканчик і бутель: стан і «в руках»');

  /* the kettlebells: the bell leaves its place and swings before that player */
  S.hand('kb', () => K.use && K.s !== 'go' && K.s !== 'out' ? [K.k, K.mode, Math.round((K.mode ? K.p : K.a) * 20) / 20] : null, () => { });
  const sm = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
  const kbDown = q => { if (!q.kb) return; q.kb.m.removeFromParent(); q.kb = null; if (q.load && q.load.pose === 'bell') S.carry(q, null); if (q.p) { q.p.rig = null; q.p.reach = [null, null]; } };
  S.goners.push(kbDown);
  S.ticks.push(dt => {
    const gone = new Set();
    for (const q of others()) {
      const v = q.has && q.has.kb; if (!v) { kbDown(q); continue; } const [k, mode, x] = v; gone.add(k); const src = K.bells[k], b = { r: [2.6, 3, 3.4][k] }; b.h = 2.72 * b.r;
      if (!q.kb || q.kb.k !== k) { kbDown(q); const m = new THREE.Mesh(src.geometry, src.material); m.noShadow = true; G.g.add(m); q.kb = { m, k, a: x, x: [-138, -130, -121][k] }; S.carry(q, new THREE.Group(), { pose: 'bell' }); }
      q.p.root.position.z = 0;   /* her eyes go down in a squat: the figure stays on the floor */
      const o = q.kb, p = q.p, r = p.root.position, fx = Math.sin(p.yaw), fy = -Math.cos(p.yaw); o.a += (x - o.a) * Math.min(1, dt * 12);
      const bottom = (zz, a) => Math.max(zz, 1.2 - Math.cos(a) * (.9 * b.r - b.h) + .9 * b.r); let d, hz, rot = 0, rig;
      if (mode) { const sq = Math.max(0, Math.min(1, o.a)); d = 8.8; hz = (11.6 - 3.1 * sq) * 1.15; rig = { d: 3.4 * sq, w: 5.6, lean: .16 * sq }; }
      else { const u = sm((o.a + .66) / 2.21), hinge = 1 - u; d = mix(3.2, 12.4, u); hz = bottom(mix(9.6, 17, sm((u - .35) / .65)), o.a); rot = o.a; rig = { d: .9 * hinge, w: 5.6, lean: .62 * hinge }; }
      o.m.position.set(r.x + fx * d, r.y + fy * d, r.z + hz); o.m.rotation.set(0, 0, 0); o.m.rotation.set(rot, 0, p.yaw - PI); p.rig = rig; p.reach = [1, -1].map(s => V(o.m.position.x + s * 1.6 * Math.cos(p.yaw), o.m.position.y + s * 1.6 * Math.sin(p.yaw), o.m.position.z));
    }
    K.bells.forEach((m, i) => { const out = gone.has(i) && !(K.use && K.k === i); if (out) { m.visible = false; if (K.spots[i]) K.spots[i].visible = true; } else if (!m.visible) { m.visible = true; if (K.spots[i]) K.spots[i].visible = K.use && K.k === i; } });
  });
  for (const n of ['Гиря 8 кг', 'Гиря 12 кг', 'Гиря 16 кг']) busy('gym', n, ['e'], () => holds('kb', ['Гиря 8 кг', 'Гиря 12 кг', 'Гиря 16 кг'].indexOf(n)));
  for (const n of ['Гиря 8 кг', 'Гиря 12 кг', 'Гиря 16 кг']) S.own('gym', { [n]: 'ef' }, 'гиря: «в руках» (kb); вправу обираю собі');

  /* the bench press: the weight and the bar in somebody's hands */
  S.state('u.weight', () => bench.w, (v, q, first) => { if (bench.use) return false; bench.w = v; bench.plates(); if (!first) bench.clank(.7); });
  S.hand('bar', () => bench.use && !['go', 'rise', 'out'].includes(bench.s) ? [r1(bench.bar.position.y), r1(bench.bar.position.z), Math.round(bench.tilt * 100) / 100, bench.grip] : null, () => { });
  let barWas = null;
  S.ticks.push(dt => {
    const q = holds('bar'); if (barWas && barWas !== q) { if (barWas.p) barWas.p.reach = [null, null]; if (!bench.use) bench.put(760, 24.5); barWas = null; } if (!q || bench.use) return; const [y, zz, tilt, grip] = q.has.bar, b = bench.bar.position, k = barWas ? Math.min(1, dt * 12) : 1; barWas = q;
    bench.put(b.y + (y - b.y) * k, b.z + (zz - b.z) * k, tilt); q.p.reach = [1, -1].map(s => V(-300 - s * grip, b.y, b.z));
  });
  S.goners.push(q => { if (barWas === q) { bench.put(760, 24.5); barWas = null; } });
  busy('gym', 'Лава і штанга', ['e', 'f'], () => holds('bar') || near(-300, 741, 10));
  S.own('gym', { 'Лава і штанга': 'ef' }, 'вага: стан; штанга: «в руках» (bar)');

  S.own('gym', { 'Бігова доріжка': 'ef' }, 'моя доріжка: сідаю, свій пульс; біг видно на фігурі');
  S.own('gym', { 'Килимок': 'ef', 'Лавка': 'e', 'Шведська стінка': 'f' }, 'сідаю, тримаюся сама');
  S.own('gym', { 'Лавка': 'f' }, 'знахідки: кожен свої');
  S.own('gym', { 'Колонка': 'ef' }, 'музика спільна: tune.js');
  S.own('gym', { 'Боксерська груша': 'e' }, 'удар іде через bag.hit (u.bag)');
  S.own('gym', { 'Гантелі': 'e' }, 'рух із гантелями видно на фігурі (seat.js)');
  S.own('gym', { 'Дзеркало': 'f' }, 'позу видно на фігурі (seat.js)');
  S.own('gym', { 'Дзеркало': 'e', 'Фітбол': 'f' }, 'подія u.smile, u.push');

  /* ================= the bathroom ================= */
  S.state('u.candles', () => st.candles.join(''), v => { st.candles = [...v].map(Number); });
  S.fields('u.bath', st, ['bmood', 'tap', 'shower', 'tubtap', 'bdoor']); S.fields('u.blamp', B, ['lampOn']); S.fields('u.hotw', B, ['hotW']);
  settled('u.sco', () => st.scoOff ? 1 : 0, v => { st.scoOff = v; });
  S.fields('u.sip', B, ['sip']);
  S.state('u.lid', () => st.lidUp ? 1 : 0, v => { if (!v && B.throne()) return; st.lidUp = v; });
  /* steam grows by itself wherever hot water runs: only a big difference is taken */
  S.state('u.fog', () => Math.round((st.fog || 0) * 4) / 4, (v, q, first) => { if (!first && Math.abs((st.fog || 0) - v) < .2) return; st.fog = v; if (!v) B.wipe(); });
  S.state('u.frost', () => B.fi, v => { B.fi = v; B.freeze(B.frost.userData.c.getContext('2d'), v ? 1 + (v - 1) % 4 : 0); B.frost.needsUpdate = true; });
  S.state('u.bomb', () => B.bi, (v, q, first) => { B.bi = v; if (!first || !v) return; const c = BOMBS[(v - 1) % 4]; B.col = [lin(c[1]), lin(c[2])]; B.colTo = B.col.map(a => a.slice()); recolor(B.wi, ...B.col); });
  S.repeat('main', { 'Ванна': 'ef' }, { loose: true });
  S.repeat('bath', { 'Свічка': 'ef', 'Світло у ванній': 'ef', 'Плетена лампа': 'ef', 'Світильник': 'ef', 'Душ': 'ef', 'Ручний душ': 'ef', 'Тропічний душ': 'e', 'Кран ванни': 'ef', 'Умивальник': 'ef', 'Гумова такса': 'ef', 'Ванна з піною': 'f', 'Книжка': 'e', 'Папір': 'e', 'Журнали': 'e', 'Рушники': 'e', 'Рушнички': 'e', 'Банні рушники': 'e', 'Портрет у ванні': 'e', 'Баночки': 'e', 'Шампуні': 'e', 'Вікно': 'ef', 'Трон': 'f', 'Відро для лап': 'ef' }, { loose: true });
  there('bath', 'Кахель', 'e'); there('bath', 'Кахель', 'f'); there('bath', 'Стіна', 'e'); there('bath', 'Стіна', 'f');
  also('bath', 'Бомбочки для ванни', 'e', 'u.drop', () => B.bi);
  S.on('u.drop', i => { if (B.fly) return; B.bi = i; const a = val(hits('bath', 'Бомбочки для ванни')[0].e); if (a) a[1](); });
  also('bath', 'Вишневий сік', 'e', 'u.juice', () => B.sip);
  S.on('u.juice', (n, q) => { B.sip = n; const a = val(hits('bath', 'Вишневий сік')[0].e); if (a) a[1](); S.gesture(q, 'drink', 1.6); });
  also('bath', 'Дзеркало', 'e', 'u.finger', () => 1, label => label === 'намалювати пальцем');
  S.on('u.finger', () => { st.fog = Math.max(st.fog || 0, .62); const a = val(hits('bath', 'Дзеркало')[0].e); if (a) a[1](); });
  /* "думати" on the throne is heard by the others */
  also('bath', 'Трон', 'e', 'u.think', () => 1, label => label === 'подумати ще');
  S.on('u.think', () => { const h = hits('bath', 'Трон').find(h => h.low), a = h && val(h.e); if (a) a[1](); });
  busy('bath', 'Трон', ['e'], h => h.low ? null : near(-300, -299.6, 11));
  busy('bath', 'Ванна з піною', ['e'], () => others().find(q => q.s && q.s[4] === 1 && q.s[0] < -270 && q.s[1] > -262 && q.s[1] < -240));
  /* a rolled towel out of the basket */
  const twBack = q => { if (q.tw) { q.tw.visible = true; q.tw = null; } };
  S.hand('towel', () => B.tw && B.tw.s !== 'back' ? [B.rolls.indexOf(B.tw.r), B.tw.s === 'dry' ? 1 : 0] : null, (q, v, old) => {
    if (!v) { twBack(q); return; } const r = B.rolls[v[0]]; if (!q.tw) { q.tw = r; const c = r.clone(); c.visible = true; r.visible = false; S.carry(q, c, { scale: .75, at: [-2.3, -.5, -3] }); C.sfx.swoosh(); } if (v[1] && !(old && old[1])) S.gesture(q, 'drink', 1.9);
  });
  S.own('bath', { 'Кошик із рушниками': 'e' }, 'рушник «в руках» (towel)');
  S.repeat('bath', { 'Кошик із рушниками': 'f' }, { loose: true });
  S.own('bath', { 'Бомбочки для ванни': 'e', 'Вишневий сік': 'e', 'Дзеркало': 'e', 'Трон': 'e' }, 'стан і події sync/upstairs.js; сідаю сама');
  S.own('bath', { 'Ванна з піною': 'e' }, 'залажу сама: мене видно на місці');
  S.own('bath', { 'Дзеркало': 'f' }, 'пара на дзеркалі: стан');
  S.repeat('bath', { 'Вишневий сік': 'f' }, { loose: true });
  S.own('bath', { 'Халати': 'ef', 'Тропічний душ': 'f' }, 'моє відображення в дзеркалі, моя камера й танець');
  S.own('bath', { 'Портрет у ванні': 'f' }, 'знахідки: кожен свої');

  /* ================= the stairs ================= */
  S.fields('u.st', st, ['sl']); settled('u.wl', () => st.wl, v => { st.wl = v; });
  const gold = o => o.material.color.getHexString() === 'e9c15c' ? 1 : 0, COL = ['#7d1f38', '#e9c15c'];
  S.state('u.paws', () => [R.n ?? -1, R.prints.map(gold).join('')], ([n, s]) => {
    if (n === (R.n ?? -1) + 1) return void R.paw(COL[+s[s.length - 1]]); for (const o of R.prints.splice(0)) o.removeFromParent(); R.n = n - s.length; for (const c of s) R.paw(COL[+c]);
  });
  S.repeat('stair', { 'Портрет космонавта': 'ef', 'Портрет дідуся': 'ef', 'Портрет королеви': 'ef', 'Лампа виконроба': 'ef', 'Кругле вікно': 'ef', 'Скляні кулі': 'ef', 'Двері на 2 поверх': 'f', 'Бордова фарба': 'f', 'Золота фарба': 'f' }, { loose: true });
  there('stair', 'Перила', 'f'); there('stair', 'Шпалери', 'e'); there('stair', 'Шпалери', 'f');
  also('stair', 'Двері на 2 поверх', 'e', 'u.rattle'); S.on('u.rattle', () => { R.rattle = C.T(); C.sfx.creak(); });
  S.own('stair', { 'Бордова фарба': 'e', 'Золота фарба': 'e' }, 'відбитки на стіні: стан');
  S.own('stair', { 'Перила': 'e', 'Двері на 2 поверх': 'e' }, 'їду й переходжу сама (двері здригаються: u.rattle)');

  /* ================= the wardrobe ================= */
  S.fields('u.ward', st, ['wdoor']); S.fields('u.wmood', W, ['mood']); S.fields('u.ph', C.lounge, ['phk'], (n, v) => { C.lounge.phT = C.T(); });
  S.repeat('main', { 'Гардеробна': 'e' }, { loose: true });
  S.repeat('ward', { 'Лавка': 'f', 'Ширма': 'e', 'Дзеркало': 'e', 'Взуття': 'e', 'Кошики з шапками': 'e', 'Сувеніри Lisa': 'e', 'Вікно': 'e', 'Світло': 'ef', 'Стіна': 'ef', 'Боксерська груша': 'f', 'Дошка з фото': 'ef' }, { loose: true });
  S.repeat('ward', { 'Шапка': 'f' }, { loose: true });
  const CLOTH = C.wardrobe.items;
  /* clothes: who has what on; asking and answering go to every house, so the same scene plays there */
  const WHO = ['Lisa', 'Ashlyn', 'Teresa', 'Daimon', 'Ave'];
  S.state('u.worn', () => WHO.map(n => CLOTH.findIndex(it => it.on === C.P[n])), v => {
    let wait = false; WHO.forEach((n, j) => { const now = CLOTH.findIndex(it => it.on === C.P[n]); if (now === v[j]) return; if (W.show && W.show.n === n) wait = true; else W.put_on(C.P[n], v[j] < 0 ? null : CLOTH[v[j]]); }); if (wait) return false;
  });
  S.mirror('u.call', W, 'call', { pack: (n, what, it) => [n, what, it ? CLOTH.indexOf(it) : -1], open: ([n, what, i]) => [n, what, CLOTH[i]], first: (n, what) => what !== 'walk' });
  let yes = null; S.mirror('u.answer', W, 'answer', { run: ([v]) => { if (W.show) yes = { v, n: W.show.n }; } });
  S.ticks.push(() => { if (!yes) return; const s = W.show; if (!s || s.n !== yes.n) { yes = null; return; } if (s.ph === 'ask') { const v = yes.v; yes = null; S.ghost(null, () => W.answer(v), true); } });
  /* beds: where each lies, and who carries one */
  const beds = W.bed, at = b => [r1(b.o.position.x), r1(b.o.position.y), Math.round(b.o.rotation.z * 100) / 100];
  S.state('u.beds', () => beds.map(b => { if (W.hold !== b) b.at = at(b); return b.at; }), v => {
    v.forEach(([x, y, a], i) => { const b = beds[i]; if (W.hold === b) return; const [u, w, c] = at(b); if (u === x && w === y && c === a) return; b.o.position.set(x, y, W.has(x, y) ? 0 : C.floorZ(x, y)); b.o.rotation.set(0, 0, a); b.s.x = x; b.s.y = y; b.at = [x, y, a]; W.lit(b); });
  });
  const bedBack = q => { if (q.bed) { hide(q.bed.o, false); q.bed.s.off = false; q.bed.taken = null; q.bed = null; C.sfx.thud(); } };
  S.hand('bed', () => W.hold ? [beds.indexOf(W.hold)] : null, (q, v) => {
    bedBack(q); if (!v) return; const b = q.bed = beds[v[0]], c = b.o.clone(); b.taken = q; hide(b.o, true); b.s.off = true; S.carry(q, c, { scale: .42, at: [0, -4, -1], pose: 'tray' }); C.sfx.swoosh();
  });
  S.one('bed', () => { const b = W.hold; W.drop(b, ...b.at); }, (a, b) => a[0] === b[0]);
  for (const h of S.hits.filter((h, i) => S.rooms[i] === 'main' && beds.some(b => b.name === S.names[i]))) { const b = beds.find(b => b.name === h.name), old = h.when; h.when = () => !b.taken && old(); }
  for (const b of beds) { S.own('main', { [b.name]: 'e' }, 'лежак «в руках» (bed) і його місце: стан'); S.repeat('main', { [b.name]: 'f' }, { loose: true }); }
  /* the hat from the rack */
  const hatOff = q => { if (q.hat) { q.hat.removeFromParent(); q.hat = null; } };
  S.hand('hat', () => C.lounge.hat ? 1 : null, (q, v) => {
    hatOff(q); if (!v) return; const c = C.N.hats.clone(); c.visible = true; c.geometry.computeBoundingBox(); const m = c.geometry.boundingBox.getCenter(V()), g = new THREE.Group(); c.position.set(-m.x, -m.y, -m.z); c.rotation.set(0, 0, 0); c.layers.set(0); c.traverse(o => { o.noShadow = true; o.frustumCulled = false; }); g.add(c); g.scale.setScalar(.55); g.position.set(0, 0, 5.4); q.p.h.add(g); q.hat = g; C.sfx.pop();
  });
  S.goners.push(hatOff);
  S.ticks.push(() => { const q = holds('hat'); if (q) C.N.hats.visible = false; else if (!C.lounge.hat && !C.N.hats.visible) C.N.hats.visible = true; });
  busy('ward', 'Шапка', ['e'], () => C.lounge.hat ? null : holds('hat')); S.one('hat', () => { C.lounge.hat = false; C.N.hats.visible = true; C.wearHat(false); });
  S.own('ward', { 'Шапка': 'e' }, 'капелюх «на голові» (hat)');
  S.repeat('ward', { 'Вішак': 'e' }, {});
  /* the gloves of Sonya */
  S.hand('gloves', () => W.boxer ? 1 : null, (q, v) => { if (!v && q.p) q.p.gloves(false); C.sfx.swoosh(); });
  S.ticks.push(() => { const q = holds('gloves'); if (q) { q.p.gloves(true); W.gloves.visible = false; q.gl2 = 1; } for (const o of others()) if (o.gl2 && o !== q) { o.gl2 = 0; o.p.gloves(false); if (!W.boxer) W.gloves.visible = true; } });
  S.goners.push(q => { if (q.gl2) { q.gl2 = 0; if (q.p) q.p.gloves(false); if (!W.boxer) W.gloves.visible = true; } });
  busy('ward', 'Рукавички Ave', ['e'], () => W.boxer ? null : holds('gloves')); S.one('gloves', () => W.unglove());
  also('ward', 'Боксерська груша', 'e', 'u.wbag', () => W.boxer ? 1 : .5);
  S.on('u.wbag', (k, q) => { const bag = W.bag, r = q.p.root.position, a = Math.atan2(bag.o.position.y - r.y, bag.o.position.x - r.x); bag.vx += Math.cos(a) * .85 * k; bag.vy += Math.sin(a) * .85 * k; C.tone(92, .13, 'sine', .3 * k, 0, 46); S.reach(q, [bag.o.position.x, bag.o.position.y, 36], .35); });
  also('ward', 'Підлога', 'e', 'u.step', () => { const d = V(0, 0, -1).transformDirection(C.cam.matrixWorld), k = C.cam.position.z / Math.max(.05, -d.z); return [r1(C.cam.position.x + d.x * k), r1(C.cam.position.y + d.y * k), r1(me.yaw)]; });
  S.on('u.step', ([x, y, yaw]) => { C.FX.floorPaw(x, y, yaw); C.sfx.pop(); });
  S.repeat('ward', { 'Підлога': 'f' }, { loose: true });
  S.own('ward', { 'Підлога': 'e', 'Боксерська груша': 'e', 'Рукавички Ave': 'e' }, 'події u.step, u.wbag; рукавички «на руках»');
  S.own('ward', { 'Лавка': 'e' }, 'сідаю я сама');
  S.own('ward', { 'Ширма': 'f', 'Вішак': 'f' }, 'знахідки: кожен свої');
  S.own('ward', { 'Рукавички Ave': 'f' }, 'виклик спільний: u.call');
  S.hits.forEach((h, i) => {
    if (S.rooms[i] !== 'ward') return; const n = S.names[i];
    if (h.who) return;
    if (CLOTH.some(it => it.hit === h)) S.own('ward', { [n]: 'ef' }, 'виклик і вбране спільні (u.call, u.worn)');
    else if (/^(Повідець|Нашийник)|комбінезон/.test(n)) { ownIfFree('ward', { [n]: 'e' }, 'прогулянки: street.js'); if (!S.rules.has('ward:' + n + ':f')) S.repeat('ward', { [n]: 'f' }, { loose: true }); }
    else if (/^Корм /.test(n)) ownIfFree('ward', { [n]: 'ef' }, 'мішки: sync/feed.js');
  });
  for (const [room, names] of [['ward', ['Ну як тобі?', 'Lisa', 'Ashlyn', 'Teresa', 'Daimon', 'Ave']], ['who', ['Lisa', 'Ashlyn', 'Teresa', 'Daimon', 'Ave']]]) for (const n of names) ownIfFree(room, { [n]: 'ef' }, 'люди: street.js');
  ownIfFree('ward', { 'Дзеркало': 'f', 'Вікно': 'f' }, 'подихати на скло: окремий файл');
  for (const room of ['ward', 'bath', 'gym']) for (const [i, n] of S.names.entries()) if (S.rooms[i] === room && /^(покликати|Ну як)/.test(n)) ownIfFree(room, { [n]: 'ef' }, 'люди: street.js');
};
