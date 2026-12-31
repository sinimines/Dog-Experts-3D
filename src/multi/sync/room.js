/* The main room and the poker room: everything done there to a thing is seen and heard by all. Also the pots of the whole house and the glass one breathes on.
   states = what a late player must find the same; repeat = the press is done again in every house; mirror / emit = what depends on where I stand or look */
import * as THREE from 'three';
import { MP } from '../hook.js';
export default (S, C) => {
  const { st, sfx, FX, N, me, lounge: L, things: T, plants: pl, rug, claws, pillow, gags, slot, neon, blackout: bo } = C, V = (x, y, z) => new THREE.Vector3(x, y, z), R = v => Math.round(v * 10) / 10, val = v => typeof v === 'function' ? v() : v;
  const show = (pre, s) => { for (const k in N) if (k.startsWith(pre + '-')) N[k].visible = k === pre + '-' + s; };
  const who = () => MP.ghost?.q?.p?.root.position;
  /* a repeated press: the music is the room's (tune.js), the finds are each player's own, "near me" is near the one who pressed, a job that ends later is still theirs */
  for (const m of ['playMusic', 'stopMusic', 'playTape', 'stopTape']) { const f = C[m]; C[m] = (...a) => MP.ghost ? undefined : f(...a); }
  const find = T.find.bind(T), near = T.near.bind(T), run = T.run.bind(T);
  T.find = (...a) => MP.ghost ? true : find(...a);
  T.near = (r = 60) => { const o = who(); if (!o) return near(r); const x = me.x, y = me.y; me.x = o.x; me.y = o.y; try { return near(r); } finally { me.x = x; me.y = y; } };
  T.run = (d, f, end) => run(d, f, end && MP.keep(end));
  /* something more is told when I press */
  const wrap = (room, name, k, f) => S.hits.forEach((h, i) => { if (S.rooms[i] !== room || S.names[i] !== name || !h[k]) return; const old = h[k]; h[k] = () => { const a = val(old); return a ? f(a, h) : a; }; });
  const also = (room, name, k, ev, v = () => 1) => wrap(room, name, k, a => [a[0], () => { const x = v(a[0]); a[1](); if (x !== null) S.emit(ev, x); }]);

  /* ---------- lights and everything that stays as it was left ---------- */
  S.fields('room', st, ['lamp', 'room', 'main', 'pend', 'tree', 'weather', 'secret', 'rgb', 'mood', 'sky', 'lava', 'fire', 'cand', 'lant', 'aq', 'suit', 'suitOff']);
  S.fields('room', st, ['neon', 'pawOff'], () => { const n = C.paw3; n.set(st.neon); if (st.pawOff) n.m.color.multiplyScalar(.05); });
  S.fields('room', st, ['cane'], () => show('cane', 'c' + st.cane));
  S.fields('room', st, ['dog'], () => { const m = N.pic1.children.find(m => m.material && m.material.map); if (m) m.material.map = C.dogT[st.dog]; });
  /* a wave of the garland is only for a moment: what stays is the mode before it */
  S.state('room.fairy', () => T.waveWas ?? st.fairy, v => { if (T.waveWas != null) return false; st.fairy = v; });
  S.state('room.tilt', () => st.tilt, v => { st.tilt[0] = v[0]; st.tilt[1] = v[1]; });
  S.state('room.gifts', () => st.gifts, v => v.forEach((g, i) => { st.gifts[i] = g; show('gift' + i, g ? 'open' : 'shut'); }));
  S.state('room.hc', () => st.hc, v => v.forEach((g, i) => { st.hc[i] = g; show('hc' + i, g ? 'xmas' : 'plain'); }));
  S.state('room.plant', () => st.plant, v => { st.plant = v; show('plant', 'g' + v); for (const p of pl.L) if (p.m.length > 1) pl.same(p); });
  neon.signs.forEach((o, i) => S.state('room.sign' + i, () => [o.on, o.pal], v => { [o.on, o.pal] = v; o.blink = C.T() + .5; }));
  S.state('room.drink', () => L.cup.visible ? L.drink : -1, v => L.pour(v));
  S.state('room.advent', () => C.advent.get(), v => C.advent.set(v));
  S.state('room.pill', () => pillow.on ? 0 : pillow.n, v => { pillow.n = v; });
  /* the rug and the photos under it; it does not lie down while another player is out of the poker room */
  S.state('room.rug', () => rug.want, v => { if (v === rug.want) return; if (v && pillow.on) return false; rug.toggle(); });
  S.ticks.push(() => { rug.watched = [...S.players.all.values()].some(q => q.p && q.p.root.position.x <= 134); });
  /* the curtains: while the cat is at them or they are being sewn, the answer is what will be */
  S.state('room.curt', () => claws.on || claws.back != null ? 1 : st.curt, v => { if (claws.on || claws.sewing) return false; st.curt = v; });
  S.state('room.torn', () => claws.marks(), v => { if (claws.on || claws.sewing) return false; claws.restore(v[0], v[1]); });

  /* «Знову нема світла»: 1 = dark, 2 = on the power station, with what will burn again after it */
  const phase = () => bo.s === 'die' || bo.s === 'off' ? 1 : bo.s === 'eco' ? 2 : 0;
  S.state('room.eco', () => phase() ? [phase(), bo.keep.fire, bo.keep.cand, bo.keep.lant] : 0, v => {
    const to = v ? v[0] : 0; let was = phase(); if (to === was) return;
    if (!to) { if (was === 2) bo.back(); else { bo.s = 'back'; bo.t = 0; bo.motor(false); } return; }
    if (!was) { if (bo.s !== 'on') return false; bo.start(); bo.keep = { fire: v[1], cand: v[2], lant: v[3] }; was = 1; }
    if (to === 2 && was === 1) { bo.s = 'eco'; bo.t = bo.p = 0; Object.assign(st, { dark: 0, fire: 0, cand: 0, lant: 0 }); }
  });

  /* ---------- the slot machine: the same reels for all, the camera only of the one who pulled ---------- */
  S.mirror('room.spin', slot, 'spin', { first: by => by === null, run: (a, q, old) => { if (slot.done) { slot.wish = 0; old(null); } } });
  S.state('room.slot', () => slot.done ? [slot.wins, ...slot.pos.map(R)] : [slot.wins + (!slot.shown && slot.kind ? 1 : 0), ...slot.plan.map(p => p.to % 8)], v => { if (!slot.done) return false; slot.wins = v[0]; slot.pos = v.slice(1); slot.count(); });

  /* ---------- thrown, rolled, launched, breathed on ---------- */
  const toss = L.toss; L.toss = function (...a) { toss.apply(this, a); const d = this.darts[this.darts.length - 1]; d.hit = MP.keep(d.hit); };
  S.mirror('room.dart', L, 'toss', { pack: (a, x, z) => [a.toArray().map(R), x, z], open: ([a, x, z]) => [V(...a), x, z] });
  S.state('room.darts', () => [L.sum || 0, L.darts.map(o => [R(o.b.x), R(o.b.z)])], ([sum, D]) => {
    for (const o of L.darts) C.scene.remove(o); L.darts = []; for (const [x, z] of D) { toss.call(L, V(x, -275, z), x, z); const o = L.darts[L.darts.length - 1]; o.t = 1; o.position.copy(o.b); } L.sum = sum;
  });
  S.mirror('room.roll', T, 'rollGlass');
  S.mirror('room.pane', T, 'paneDo');
  S.mirror('room.pat', pillow, 'pat');
  const pn = gags.plane; let down = 0;
  S.mirror('room.plane', pn, 'go', { pack: () => [[R(me.x), R(me.y), R(me.z), me.yaw, me.pitch]], first: () => !pn.fly && pn.inn(me.x, me.y, 30) });
  S.state('room.paper', () => pn.fly ? down : down = pn.away ? [R(pn.o.position.x), R(pn.o.position.y), R(pn.o.position.z), R(pn.o.rotation.z)] : 0, v => {
    if (pn.fly) return false; if (!v) return pn.home(); pn.o.position.set(v[0], v[1], v[2]); pn.o.rotation.set(0, 0, v[3]); pn.away = 1e-6;
  });
  const ms = gags.mouse;
  S.state('room.cheese', () => [ms.cheese ? 1 : 0, ms.fed], ([c, fed]) => { if (ms.run) return false; ms.cheese = c || null; ms.wedge.visible = !!c; if (c) ms.wedge.position.set(-147.7, -152, .1); ms.wait = 0; ms.fed = fed; ms.hat.visible = fed >= 3; });
  /* what the tape deck recorded: 28 sounds fit into a message */
  S.mirror('room.tape', T, 'playBack', { pack: l => [l.slice(0, 28).map(([t, k]) => [Math.round(t * 100) / 100, k])] });

  /* ---------- paws, sparkles, the spider, the valve ---------- */
  also('main', 'Килимок', 'e', 'room.print', () => { const d = C.cam.getWorldDirection(V(0, 0, 0)), k = C.cam.position.z / Math.max(.05, -d.z); return [R(C.cam.position.x + d.x * k), R(C.cam.position.y + d.y * k), me.yaw]; });
  also('main', 'Підлога', 'e', 'room.print', () => { const d = C.cam.getWorldDirection(V(0, 0, 0)), k = C.cam.position.z / Math.max(.05, -d.z); return [R(C.cam.position.x + d.x * k), R(C.cam.position.y + d.y * k), me.yaw]; });
  S.on('room.print', ([x, y, yaw]) => { FX.floorPaw(x, y, yaw); sfx.pop(); });
  also('main', 'Підлога', 'f', 'room.stomp'); S.on('room.stomp', () => sfx.land());
  for (const r of ['main', 'poker']) also(r, 'Стіна', 'e', 'room.paws', () => [R(me.x), R(me.y), me.yaw]);
  S.on('room.paws', ([x, y, yaw]) => { for (let i = 0; i < 9; i++) C.after(i * .07, () => { const a = yaw + (i - 4) * .12; FX.add('🐾', V(x - Math.sin(a) * 42, y + Math.cos(a) * 42, 30 + (i % 3) * 9), { size: 5, v: V(0, 0, 4), life: 1.3 }); }); sfx.bells(); });
  also('main', 'Льодяник', 'f', 'room.wand', () => [R(me.x), R(me.y), me.yaw]);
  S.on('room.wand', ([x, y, yaw]) => { sfx.chime(); for (let i = 0; i < 12; i++) C.after(i * .06, () => { const a = yaw + .4 - .8 * i / 11; FX.add(i % 2 ? '✨' : '⭐', V(x - Math.sin(a) * 26, y + Math.cos(a) * 26, 30 + Math.sin(i / 11 * Math.PI) * 9), { size: 3.6, v: V(0, 0, 3), life: 1 }); }); C.after(.8, () => sfx.bells()); });
  const spider = C.scene.children.find(o => o.name === 'павук');
  const bodya = () => S.hits.find((h, i) => S.names[i] === 'Бодя');
  also('main', 'Бодя', 'e', 'room.drop', t => t === 'покликати' ? null : 1); also('main', 'Бодя', 'f', 'room.spider', t => t === 'погладити' ? 1 : null);
  S.on('room.drop', () => { const a = val(bodya().e); if (a[0] !== 'покликати') a[1](); });
  S.on('room.spider', () => { sfx.pop(); if (spider) FX.add('❤️', spider.position.clone().add(V(0, 0, 6)), { size: 3.4, v: V(0, 0, 6) }); C.say('bodya', 'Лоскотно! 🕷️', () => (spider ? spider.position : V(122, -8, 63)).clone().add(V(0, 0, 7))); });
  also('main', 'Балон нітро BOOST', 'e', 'room.jam', t => t === 'закрутити вентиль' ? 1 : null);
  S.on('room.jam', () => { const h = S.hits.find((h, i) => S.names[i] === 'Балон нітро BOOST'), a = val(h.e); if (a[0] === 'закрутити вентиль') a[1](); });
  /* a drink: the others see the glass in the hand */
  const sips = new Map(), drop = q => { sips.delete(q); if (q.load && q.load.sip) S.carry(q, null); };
  also('poker', 'Келих', 'e', 'room.sip', () => L.drink); also('poker', 'Чаша з пуншем', 'e', 'room.sip', () => -1);
  S.on('room.sip', (j, q) => { S.gesture(q, 'drink', 2.2); if (q.load) return; const c = L.cup.clone(true); c.visible = true; c.children.forEach((m, i) => { m.visible = i === (j < 0 ? 0 : j); }); S.carry(q, c); q.load.sip = 1; sips.set(q, 2.2); });
  S.ticks.push(dt => { for (const [q, t] of sips) if (t > dt) sips.set(q, t - dt); else drop(q); });
  S.goners.push(q => sips.delete(q));
  also('main', 'Льодяник', 'e', 'room.bite', t => t === 'відкусити' ? 1 : null);
  S.on('room.bite', (v, q) => S.gesture(q, 'cup', 1.4));

  /* ---------- a photo from under the rug: in one pair of hands ---------- */
  const holds = p => [...S.players.all.values()].find(q => q.has && q.has.photo === rug.photos.indexOf(p));
  for (const p of rug.photos) wrap('main', '📸 ' + p.name, 'e', a => { if (a[0] !== 'роздивитися') return a; const q = holds(p); return q ? ['зараз у ' + q.nick, () => C.toast(q.nick + ' саме роздивляється це фото 📸')] : a; });
  S.hand('photo', () => rug.held ? rug.photos.indexOf(rug.held) : null, (q, v, old) => {
    if (old != null) rug.photos[old].o.visible = true; if (q.load && q.load.photo) S.carry(q, null); if (v == null) return; const p = rug.photos[v], c = new THREE.Group();
    for (const m of [p.paper, p.pic]) { const k = new THREE.Mesh(m.geometry, m.material); k.position.copy(m.position); c.add(k); }
    p.o.visible = false; c.rotation.x = Math.PI / 2; S.carry(q, c, { scale: .75, at: [-1.5, -1.5, -1] }); q.load.photo = 1; sfx.swoosh();
  });

  S.one('photo', () => rug.drop(), (a, b) => a === b);

  /* ---------- the pots: one of each for the whole house ---------- */
  const at = p => pl.held === p ? [S.net.you] : p.mate ? [p.mate] : p.home ? 0 : [R(p.x), R(p.y), R(p.z), R(p.a)];
  pl.L.forEach((p, i) => S.state('room.pot' + i, () => at(p), v => {
    if (!v) { if (!p.home) pl.back(p); return; }
    if (v.length === 1) {
      if (v[0] === S.net.you) { if (pl.held !== p) pl.back(p); return; }
      if (pl.held === p) pl.held = null; pl.lift(p); p.mate = v[0]; C.scene.add(p.o); p.o.visible = false; return;
    }
    if (pl.held === p) pl.held = null; if (p.flat) p.c[0].geometry = p.c[0].userData.laid; if (p.home) pl.lift(p); pl.place(p, ...v); sfx.thud();
  }));
  /* whoever carried it is gone: it goes home */
  S.ticks.push(() => { if (S.live) for (const p of pl.L) if (p.mate && !S.who(p.mate)) pl.back(p); });
  S.hand('pot', () => pl.held ? pl.L.indexOf(pl.held) : null, (q, v) => {
    if (q.load && q.load.pot) S.carry(q, null); if (v == null) return; const p = pl.L[v], o = new THREE.Group(), k = Math.min(.6, 11 / (p.tall ? p.tall() : p.h));
    for (const m of p.c) if (m.visible) o.add(new THREE.Mesh(p.flat ? m.userData.full : m.geometry, m.material));
    S.carry(q, o, { scale: k, at: [-2.6, -2.2, -3.5] }); q.load.pot = 1; sfx.swoosh();
  });

  /* ---------- what is simply done again ---------- */
  const each = (names, k) => Object.fromEntries(names.map(n => [n, k]));
  S.repeat('main', {
    'Торшер': 'ef', 'Неонова лапка': 'ef', 'Вікно': 'e', 'Штори': 'ef', 'Картина': 'ef', 'Портрет': 'ef', 'Книжкова шафа': 'ef', 'Мандаринки': 'e', ...each(['Ashlyn', 'Ave', 'Lisa', 'Teresa', 'Daimon'].map(n => 'Шкарпетка ' + n), 'ef'),
    'Диван': 'f', 'Програвач': 'f', 'Ялинка': 'ef', 'Подарунок': 'ef', 'Пуф': 'ef', 'Подушка': 'f', 'Кісточка': 'ef', 'Валіза Lisa': 'ef', 'Речі Lisa': 'e', 'Монітор': 'ef', 'Клавіатура': 'ef', 'Какао': 'e', 'Льодяник': 'e', 'Комп’ютер': 'ef', 'Ролики': 'ef', 'Гірлянда': 'ef',
    'Неон «lo-fi»': 'ef', 'Неонові навушники': 'ef', 'Неонова такса': 'ef', 'Люстра': 'ef', 'Пульт світла': 'ef', 'Проєктор зірок': 'ef', 'Лава-лампа': 'ef', 'Еко-флоп': 'f',
    'Кошик з іграшками': 'ef', 'Ліхтарик': 'e', 'Килим': 'ef', 'Стеля': 'ef', 'Стіна': 'f', ...each(['Чашка із сердечком', 'Чашка в горошок', 'Чашка-котик', 'Латте', 'Еспресо', 'Чашка з оленем', 'Чашка з лапкою'], 'ef'), 'Глобус': 'ef', 'Адвент-календар': 'ef', 'Червона кнопка': 'ef',
    'Полиця з машинками': 'ef', 'Потяг': 'ef', 'Снігур': 'ef', 'Папуга': 'ef', 'Полиця з книжками': 'ef', 'Стосик книжок': 'e', 'Диско-куля': 'ef', 'Ігровий автомат': 'f', 'Балон нітро BOOST': 'f', 'Паперовий літачок': 'f',
    'Бумбокс': 'f', 'Шкіряний пуф': 'ef', 'Подушки': 'e', 'Люк': 'f', 'План будиночка': 'f', ...each(rug.photos.map(p => '📸 ' + p.name), 'f')
  });
  S.repeat('main', { 'Укулеле': 'ef' }, { loose: true });
  /* the deck: a tape goes by room.tape; an empty one only clicks */
  also('main', 'Касетник', 'e', 'room.deck', t => t === 'натиснути play' ? 1 : null); S.on('room.deck', () => sfx.click()); S.own('main', { 'Касетник': 'e' }, 'what is heard of it goes by events');
  S.repeat('poker', {
    'Стілець': 'f', 'Лампа над столом': 'ef', 'Камін': 'ef', 'Різдвяна шкарпетка': 'ef', 'Кубок': 'e', 'Свічки': 'e', 'Дзеркало': 'e', 'Шейкер': 'e', 'Чаша з пуншем': 'ef', 'Снігова куля': 'e', 'Полиця з пляшками': 'ef', 'Крани': 'ef', 'Келих': 'ef', 'Чисті келихи': 'ef',
    'Шафка бармена': 'e', 'Дрова': 'e', 'Барна стійка': 'e', 'Акваріум': 'ef', 'Тумба': 'e', 'Годинник': 'ef', 'Неонові масті': 'ef', 'Дартс': 'f', 'Килим': 'e', 'Стіна': 'f', 'Перегони PawChamp': 'f', 'Куля Rose': 'ef'
  });
  S.repeat('poker', { 'Свічки': 'f' }, { loose: true });             // the wish: the same moment, though the words differ by a blink
  /* the duck and the mouse live in the kitchen; the pots everywhere */
  S.repeat('kit', { 'Качечка': 'ef', 'Мишача нірка': 'ef' });
  for (const r of ['main', 'kit', 'lib', 'bath', 'stair']) {
    const names = [...new Set(S.names.filter((n, i) => S.rooms[i] === r && pl.L.some(p => p.name === n)))];
    S.repeat(r, each(names, 'e')); if (r === 'main') S.repeat(r, { 'Вазонок': 'r' }); S.own(r, each(names, 'f'), 'the pot itself is a state and is seen in the hands'); S.own(r, each(names.filter(n => n !== 'Вазонок'), 'r'), 'nothing on this key');
  }

  /* ---------- nothing to repeat ---------- */
  S.own('main', { 'Диван': 'e', 'Подушка': 'e', 'Кальян': 'e', 'Вихід': 'e', 'Люк': 'e', 'План будиночка': 'er', 'Твої кросівки': 'e', 'Паперовий літачок': 'e', 'Ігровий автомат': 'e', 'Еко-флоп': 'e', ...each(rug.photos.map(p => '📸 ' + p.name), 'e'), '📸 ': 'e' }, 'the player’s own body and eyes; what is seen of it goes by a state, a hand or a mirror');
  S.own('main', { 'Програвач': 'e', 'Бумбокс': 'e', 'Балон нітро BOOST': 'e', 'Бодя': 'ef' }, 'the music of the room is already one for all (tune.js)');
  S.own('main', { 'Килимок': 'ef', 'Подушки': 'f', 'Кошик з іграшками': 'r', 'Підлога': 'ef', 'Стіна': 'e', 'Льодяник': 'f', 'Вікно': 'f' }, 'finds are each player’s own; paws, sparkles and the glass go by events');
  S.own('main', { '': 'efr' }, 'what my own hands hold: its file tells the others');
  S.own('poker', { 'Покерний стіл': 'e', 'Стілець': 'e', 'Барний стілець': 'ef', 'Шкіряний диванчик': 'ef', 'Килим': 'f', 'Піаніно': 'ef', 'Перегони PawChamp': 'e' }, 'a hand of poker for everybody; sitting and turning is the figure; the piano and the race are shared already');
  S.own('main', { 'Касетник': 'f' }, 'it records what I hear; the playing back goes by an event');
  S.own('poker', { 'Шафка бармена': 'f', 'Тумба': 'f', 'Дзеркало': 'f', 'Барна стійка': 'f', 'Стіна': 'e', 'Дартс': 'e' }, 'finds are each player’s own; the glass, the dart and the paws go by events');
  S.own('poker', { 'Ліфт': 'efr' }, 'the lift: its own file (upstairs.js), which comes later and overrides');
  S.own('kit', { 'Вікно': 'f' }, 'the glass goes by an event (room.pane)'); S.own('lib', { 'Вікно': 'f' }, 'the same'); S.own('ward', { 'Дзеркало': 'f', 'Вікно': 'f' }, 'the same');
};
