/* The kitchen: what one does with its things, all of them see (share.js).
   Also here, for every room of the house: whatever is taken into the hand with things.look() (things.js).
   Doors, levels, lights, stages of the borscht, of the coffee and of the board are states; what only shows or sounds is repeated; what is held is in the right hand of that player. */
import * as THREE from 'three';
import { MP } from '../hook.js';
import { make, mat, LITMAT } from '../../mesh.js';
import { relight } from '../../zone.js';
import { SCALE } from '../../people.js';
import { EAT, TABLE } from '../../guests.js';
import { COFFEE } from '../../snack.js';
import { bagMesh } from '../../cupboards.js';
import { model, scrap } from '../../sweets.js';
import { cookie } from '../../jar.js';
import { CAN, H as CANH } from '../../can.js';

const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), r2 = v => Math.round(v * 100) / 100, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u;
const inKit = (x, y) => x < -134 && x > -334 && y < -42 && y > -226;

export default (S, C) => {
  const { net } = S, K = C.kitchen, T = C.things, c = K.cupboards, Tr = K.treats, cf = K.coffees, m = K.meal, ch = K.chop, U = C.floors.up, gags = C.gags;
  const mates = () => [...S.players.all.values()].filter(q => q.p), near = (x, y, r) => mates().some(q => !q.seen || Math.hypot(q.p.root.position.x - x, q.p.root.position.y - y) < r);
  /* never in the hands, the eyes or the panels of the one who only looks on */
  const mine = (o, names) => { for (const n of names) { const f = o[n]; o[n] = function (...a) { return MP.ghost ? false : f.apply(this, a); }; } };
  mine(m, ['take', 'place', 'sitAt']); mine(cf, ['take', 'sip', 'treat']); mine(c, ['tie', 'toss']); mine(ch, ['cut', 'pour', 'swap', 'come']); mine(T, ['take', 'juggle']);
  mine(Tr, ['takeCookie', 'takeMand', 'takeSweet', 'bite', 'startPeel', 'eat', 'unwrap', 'discard', 'stash', 'putBack', 'dumpPocket']); mine(C, ['shake']); mine(C.guests, ['open']);
  const after = (o, n, f) => { const old = o[n]; o[n] = function (...a) { const r = old.apply(this, a); if (S.live && !MP.ghost) f(...a); return r; }; };

  /* ---------- in the right hand of another player ---------- */
  const hold = (q, tag, o, opt) => { S.carry(q, o, opt); if (q.load) q.load.tag = tag; };
  const unhold = (q, tag) => { if (q.load && q.load.tag === tag) S.carry(q, null); };
  /* what somebody was holding when they left: show() has already put it away, the goner gives it back */
  const left = (q, tag, v) => { (q.was ||= {})[tag] = { v, t: performance.now() }; };
  const goner = (tag, f) => S.goners.push(q => { const w = q.was && q.was[tag]; if (w && performance.now() - w.t < 50) f(w.v, q); });
  const flights = [], throwIt = (o, to, d, done) => { K.put(o); flights.push({ o, p: o.position.clone(), to, t: 0, d, done }); };
  S.ticks.push(dt => { for (let i = flights.length - 1; i >= 0; i--) { const f = flights[i], u = Math.min(1, (f.t += dt) / f.d); f.o.position.lerpVectors(f.p, f.to, u); f.o.position.z += 26 * u * (1 - u); f.o.rotation.x += dt * 6; if (u >= 1) { flights.splice(i, 1); f.o.removeFromParent(); if (f.done) f.done(); } } });

  /* ========== things taken into the hand, in every room ========== */
  const zoneOf = n => n.startsWith('bath:') ? C.bath.z : n.startsWith('ward:') ? C.wardrobe.z : n.startsWith('stair:') ? C.stairs.z : null;
  const meets = (a, b) => [0, 2, 4].every(i => Math.min(a[i + 1], b[i + 1]) > Math.max(a[i], b[i]) - .05);
  const letGo = q => { const t = q.th; q.th = null; if (!t || !t.it) return; unhold(q, 'thing'); t.it.undo(); t.it.o.traverse(o => o.geometry && o.geometry.dispose()); };
  const reachFor = q => {
    const t = q.th, [id, ...b] = t.v.slice(0, 7), rel = t.v.slice(8), from = (a, r) => a.map((v, i) => v - r[i >> 1]); if (T.it && T.it.id === id && meets(from(T.it.b, T.it.rel), from(b, rel))) { if (q.pid > net.you) return; T.drop(); C.toast(`${q.nick} уже це тримає`); }
    const it = t.it = T.grab(id, b, rel); if (!it) return; const big = Math.max(...it.size), s = big > 9 ? 9 / big : 1; relight(it.o, zoneOf(T.looks[id][0]));
    hold(q, 'thing', it.o, { at: [-1.2, -.8, it.size[2] * s / 2 - .2], scale: s }); t.p = it.o.position.clone(); t.s = it.o.scale.x; C.sfx.pop();
  };
  S.hand('kthing', () => { const I = T.it; return I && !I.back ? [I.id, ...I.b.map(r2), I.uses, ...I.rel.map(r2)] : null; }, (q, v) => {
    if (!v) return letGo(q); if (!T.looks[v[0]]) return; const t = q.th;
    if (!t || t.v.slice(0, 7).join() !== v.slice(0, 7).join()) { letGo(q); q.th = { v }; return reachFor(q); }
    if (v[7] > t.v[7]) { const [, , act, o] = T.looks[v[0]]; act.s(C); S.gesture(q, act.t === 'підняти' ? 'curl' : act.near ? 'drink' : 'cup', act.d); t.u = 0; if (o.all && o.then) o.then(T, {}); } t.v = v;
  });
  let again = 0; S.ticks.push(dt => {
    const retry = (again -= dt) < 0; if (retry) again = .25;
    for (const q of mates()) { const t = q.th; if (!t) continue; if (!t.it) { if (retry) S.ghost(q, () => reachFor(q)); continue; } if (t.u === undefined) continue;
      const act = T.looks[t.v[0]][2], u = Math.min(1, t.u += dt / act.d), H = { p: V(0, 0, 0), r: new THREE.Euler(), s: V(1, 1, 1), dust() { } }, o = t.it.o; if (act.m) act.m(H, u);
      o.position.copy(t.p).addScaledVector(H.p, 1 / SCALE); o.rotation.copy(H.r); o.scale.copy(H.s).multiplyScalar(t.s); if (u >= 1) t.u = undefined; }
  });
  const vol = b => (b[1] - b[0]) * (b[3] - b[2]) * (b[5] - b[4]);
  T.held = (id, g) => { for (const q of mates()) { const t = q.th; if (!t || !t.it || t.v[0] !== id) continue; const d = T.off(t.it.b); if (d < 8 && (!g || d < T.off(g.b) || vol(g.b) < vol(t.it.b) / 8)) return /* what is left beside a taken thing is not another one */ `${q.nick} уже це тримає`; } };
  S.mirror('kit.show', T, 'show', { pack: p => [p.name], open: ([n]) => [C.P[n]], run: ([p], q, old) => p && old(p) });
  for (const [q, key] of T.looks) { const i = q.indexOf(':'); S.own(q.slice(0, i), { [q.slice(i + 1)]: key }, 'спільне через things.take'); }

  /* three mandarins in the air */
  const mandHome = () => K.mand.forEach((o, i) => { o.visible = i < K.mands; });
  S.hand('kjuggle', () => T.juggling ? 1 : null, (q, v) => {
    if (q.jug) { for (const o of q.jug.L) o.removeFromParent(); q.jug = null; K.filling = 0; mandHome(); }
    if (!v || K.mands < 3) return; K.filling = 1; q.jug = { t: 0, L: K.mand.slice(K.mands - 3, K.mands).map(o => { o.visible = false; const k = o.clone(); k.visible = true; k.scale.setScalar(.7); return K.put(k); }) }; C.sfx.swoosh();
  });
  S.ticks.push(dt => { for (const q of mates()) { const j = q.jug; if (!j) continue; j.t += dt; const r = q.p.root.position, y = q.p.yaw, fx = Math.sin(y), fy = -Math.cos(y); j.L.forEach((o, i) => { const u = (j.t * 1.1 + i / 3) % 1, x = u < .72 ? mix(-3.4, 3.4, u / .72) : mix(3.4, -3.4, (u - .72) / .28), z = u < .72 ? 17 + 40 * (u / .72) * (1 - u / .72) : 16.6; o.position.set(r.x + fx * 7 - fy * x, r.y + fy * 7 + fx * x, r.z + z); }); } });

  /* the apron: off its hook and on whoever put it on */
  const apron = C.N.kapron, hook = () => { apron.visible = !(T.apron || mates().some(q => q.apron)); };
  S.hand('kapron', () => T.apron ? 1 : null, (q, v) => {
    if (q.apron) { q.apron.removeFromParent(); q.apron = null; }
    if (v && q.p) { const o = q.apron = make(b => { const R = mat('#c8323f', .6), W = mat('#f4ecd8', .7); b.box(-3.8, 3.8, -.3, .3, -7, 3, R, .3); b.box(-2.3, 2.3, -.3, .3, 3, 6.4, R, .25); b.box(-2.4, 2.4, -.5, -.2, -3.6, -.6, W, .1); b.box(-4.4, 4.4, -.4, .4, 2.4, 3.2, W, .1); }); o.scale.setScalar(1 / SCALE); o.position.set(0, -3.7, 15).divideScalar(SCALE); q.p.root.add(o); C.sfx.swoosh(); }
    hook();
  });
  S.one('kapron', () => { T.apron = 0; hook(); });
  for (const h of S.hits) if (h.name === 'Фартухи') { const e = h.e; h.e = () => { const q = !T.apron && mates().find(q => q.apron); return q ? ['фартух уже взяли', () => C.toast(`${q.nick} у фартуху 👩‍🍳`)] : typeof e === 'function' ? e() : e; }; }
  S.mirror('kit.bow', T, 'bow', { pack: a => [{ x: r2(a.x), y: r2(a.y), yaw: r2(a.yaw) }] });
  S.mirror('kit.give', T, 'give'); S.mirror('kit.treatjar', T, 'fromJar');

  /* ========== cupboards, drawers, the bin ========== */
  /* players are not the computer people of the house: nothing shuts by itself because one of them stands there, and a door they opened opens here too. By hand one still does not open a door into them */
  const someone = c.someone.bind(c); c.someone = (b, still) => { const off = mates().filter(q => q.p.root.visible); for (const q of off) q.p.root.visible = false; try { return someone(b, still); } finally { for (const q of off) q.p.root.visible = true; } };
  const before = b => { const d = b.type === 'door' ? 15 : b.ext + 1.6, [x0, x1, y0, y1] = b.rect(-b.w / 2, b.w / 2, -d, 0, 0, 0); return mates().some(q => { const r = q.p.root.position; return r.z < 6 && Math.hypot(Math.max(x0 - r.x, 0, r.x - x1), Math.max(y0 - r.y, 0, r.y - y1)) < 8; }); };
  c.list.forEach((b, i) => {
    const set = b.set; b.set = (v, quiet) => { if (v && !b.want && !quiet && !MP.ghost && before(b)) return c.say('Тут стоять люди, зачекай трішки 🙂', V(b.o[0], b.o[1] - 6, 22)); set.call(b, v, quiet); };
    S.state('kit.box' + i, () => b.want, (v, q, first) => { if (b.want === v) return true; b.set(v, first || !q); return b.want === v; });
  });
  /* a door does not shut behind one's back while somebody else stands at it */
  c.keep = b => near(b.o[0], b.o[1], 90);
  S.state('kit.sweets', () => c.all.map(o => o.visible ? 1 : 0).join(''), v => { c.all.forEach((o, i) => { o.visible = v[i] === '1'; }); });
  S.state('kit.bin', () => c.bin.list.map(([k, a, b]) => `${k}:${a.toFixed(2)}:${b.toFixed(2)}`), v => { c.bin.list = v.map(s => { const [k, a, b] = s.split(':'); return [k, +a, +b]; }); c.bin.draw(); });
  S.hand('kbag', () => c.bagIt ? 1 : null, (q, v) => { if (!v) return unhold(q, 'bag'); const o = bagMesh(); o.material = LITMAT; hold(q, 'bag', o, { at: [-1.6, -.5, -2.6], scale: .55 }); C.noise2(.5, .12, 'highpass', 1800, .8); });
  const throwBag = c.throwBag.bind(c); c.throwBag = () => { const it = c.bagIt; throwBag(); if (it && !c.bagIt && c.flying && S.live) S.emit('kit.bag', [...c.flying.p0].map(r2)); };
  S.on('kit.bag', p => { const Y = C.floors.yard, o = bagMesh(), can = Y.can; o.material = LITMAT; o.position.set(...p); o.scale.setScalar(.55); C.scene.add(o); const to = V(CAN[0], CAN[1], CANH - 6).add(Y.world.position), f = { o, p: o.position.clone(), to, t: 0, d: .85, done: () => { o.geometry.dispose(); if (can) C.after(.35, () => { can.want = 0; }); } }; flights.push(f); if (can) can.want = 1; C.sfx.swoosh(); });
  /* rubbish on its way to the bin: what is in the bin is a state, this is only the flight */
  const launch = Tr.launch.bind(Tr); Tr.launch = (o, kind, look) => { if (S.live && !MP.ghost) S.emit('kit.junk', [look, ...[...o.position].map(r2)]); launch(o, kind, look); };
  S.on('kit.junk', ([look, ...p]) => { const o = Tr.scrapOf(look); o.position.set(...p); throwIt(o, c.bin.at.clone(), .62); C.sfx.swoosh(); });

  /* ========== the plate, the bowl of mandarins, what is eaten ========== */
  S.state('kit.cookies', () => K.cookies, v => { K.cookies = v; K.cook.forEach((o, i) => { o.visible = i < v; }); });
  S.state('kit.mands', () => K.mands, v => { K.mands = v; if (!mates().some(q => q.jug)) mandHome(); });
  S.mirror('kit.fill', Tr, 'fill');
  const food = () => { const w = Tr.what, s = Tr.s; if (!w || s === 'none' || s === 'back' || s === 'throw') return null; const junk = s === 'trash' ? Tr.look : 0;
    if (w === 'cookie') return ['c', '', 3 - Tr.left + (s === 'bite' && Tr.t < .5 ? 1 : 0), 0, -1, junk];
    if (w === 'mand') return ['m', '', Tr.n, s === 'peel' || s === 'open' || s === 'eat' || s === 'trash' ? 1 : 0, -1, junk];
    return ['s', Tr.m2.id, Tr.n + (s === 'bite' && Tr.t < .5 ? 1 : 0), s === 'take' || s === 'wrapped' ? 0 : 1, c.all.indexOf(Tr.src), junk]; };
  let wedge = null;
  const dish = ([w, id, n, open, , junk]) => {
    if (junk) return junk === 'peel' ? Tr.scrapOf('peel') : scrap(junk);
    if (w === 'c') return n < 3 ? new THREE.Mesh(Tr.shapes[2 - n], LITMAT) : null;
    if (w === 's') { const x = model(id); x.open(open); x.bite(n); return x.o; }
    if (!open) { const o = K.mand[0].clone(); o.visible = true; o.position.set(0, 0, 0); return o; }
    const g = new THREE.Group(), f = Tr.scrapOf('peel'); g.add(f); wedge ||= Tr.wedges[0].geometry; for (let i = 0; i < 8 - 2 * n; i++) { const o = new THREE.Mesh(wedge, LITMAT), a = i * PI / 4 + PI / 8; o.rotation.z = a; o.position.set(Math.cos(a) * .1, Math.sin(a) * .1, .5); g.add(o); } return g;
  };
  S.hand('kfood', food, (q, v, old) => {
    if (!v) { left(q, 'food', old); return unhold(q, 'food'); } const o = dish(v); if (!o) return unhold(q, 'food'); hold(q, 'food', o, { at: [-2, -.6, .7], scale: v[0] === 'c' ? .9 : 1.1 });
    if (!old) return C.sfx.swoosh(); if (v[2] > old[2]) { S.gesture(q, 'drink', 1.4); if (v[0] === 'm') C.noise2(.16, .08, 'lowpass', 1400, 5, 0, 350); else { C.noise2(.07, .11, 'bandpass', 1800, 1.4); C.noise2(.04, .08, 'highpass', 3200, 1, .06); } } else if (v[3] > old[3]) { C.noise2(.14, .07, 'bandpass', 1500, 1.6, 0, 2400); C.noise2(.1, .07, 'highpass', 3200, .9, .1); }
  });
  /* gone with an untouched one: it is back where it lay */
  goner('food', ([w, , n, open, src, junk]) => { if (n || open || junk) return; if (w === 'c' && K.cookies < K.cook.length) K.cook[K.cookies++].visible = true; else if (w === 'm' && K.mands < K.mand.length) K.mand[K.mands++].visible = true; else if (w === 's' && c.all[src]) c.sweetBack(c.all[src]); });

  /* the jar in the library */
  const jar = U.jar;
  S.state('kit.jar', () => jar.n, (v, q, first) => { if (jar.s !== 'shut') return false; if (!first && !jar.n && v === 6) return void jar.fill(); jar.n = v; jar.cookies.forEach((o, i) => jar.rest(o, i)); jar.pile(v, true); });
  S.hand('kjar', () => jar.cur ? [!jar.cur.visible ? 3 : jar.cur.geometry === jar.full ? 0 : jar.cur.geometry === jar.bites[1] ? 1 : 2] : null, (q, v, old) => {
    if (!v) return unhold(q, 'jar'); if (!old) { q.lid = 0; C.sfx.glass(); }
    if (v[0] > 2) return unhold(q, 'jar'); hold(q, 'jar', new THREE.Mesh(v[0] ? jar.bites[2 - v[0]] : jar.full, LITMAT), { at: [-2, -.6, .7], scale: .85 });
    if (old && v[0] > old[0]) { S.gesture(q, 'drink', .9); C.noise2(.07, .09, 'bandpass', 1900, 1.4); }
  });
  S.ticks.push(dt => { for (const q of mates()) { if (q.lid === undefined || q.lid === null) continue; const t = q.lid += dt; if (jar.s !== 'shut') { q.lid = null; continue; } jar.lidAt(t < .8 ? t / .3 : 1 - (t - .8) / .4); if (t > 1.2) { q.lid = null; jar.lidAt(0); } } });

  /* ========== the coffee ========== */
  const cup = cf.cup, milky = () => COFFEE[cf.kind][2];
  const stage = () => ({ idle: 'idle', back: 'idle', grind: 'ground', ground: 'ground', cupping: 'cupped', cupped: 'cupped', brew: milky() ? 'brewed' : 'ready', brewed: 'brewed', milk: 'ready', ready: 'ready' })[cf.s] || 'held';
  const away = () => { if (cf.s === 'away') return; cf.jump('ready'); cf.s = 'away'; cup.visible = false; };
  const back = () => { cup.visible = true; if (cf.s === 'away') cf.atHome(); };
  S.state('kit.cof', () => [cf.kind, stage()], ([kind, st], q, first) => {
    cf.kind = kind; const now = stage(); if (now === st || cf.held || cf.s === 'out') return true;
    if (st === 'held') away();
    else if (st === 'idle') { if (now === 'held') { cup.visible = true; cf.jump('ready'); if (first) cf.atHome(); else cf.giveBack(); } else cf.atHome(); }
    else { if (!first) { if (st === 'ground' && now === 'idle') cf.grind(); else if (st === 'cupped' && now === 'ground') { cf.jump('ground'); cf.place(); } else if (st === 'brewed' && now === 'cupped') { cf.jump('cupped'); cf.brew(); } else if (st === 'ready' && now === 'brewed') { cf.jump('brewed'); cf.pour(); } else if (st === 'ready' && now === 'cupped' && !milky()) { cf.jump('cupped'); cf.brew(); } } if (stage() !== st) cf.jump(st); }
    return true;
  });
  S.hand('kcup', () => ['out', 'take', 'held', 'sip'].includes(cf.s) ? [cf.kind, cf.s === 'sip' ? cf.n - 1 : cf.n] : null, (q, v, old) => {
    if (!v) { left(q, 'cup', old); return unhold(q, 'cup'); }
    if (cf.held || cf.s === 'out') { if (q.pid > net.you) return; const L = cup.parent; if (L !== K.g) { K.g.attach(cup); cup.traverse(o => o.layers.disable(6)); cf.G.close(); } C.hand.clear(cf.it); cf.s = 'ready'; C.toast(`${q.nick} уже взяли каву ☕`); }
    cf.kind = v[0]; away(); const milk = COFFEE[v[0]][2]; cf.lvl = (milk ? .96 : .55) * v[1] / 4; cf.milk = milk; cf.white.visible = cf.art.visible = !!milk; cf.level(0);
    const k = cup.clone(true); k.visible = true; k.quaternion.identity(); hold(q, 'cup', k, { at: [-2.3, -.5, .2], scale: 1.25 });
    if (!old) C.sfx.glass(); else if (v[1] < old[1]) { S.gesture(q, 'drink', 2.2); C.after(.6, () => C.noise2(.28, .05, 'highpass', 2500, .8)); C.after(.9, () => { C.noise2(.14, .08, 'lowpass', 500, 6, 0, 1100); C.tone(150, .1, 'sine', .09, .03, 320); }); }
  });
  goner('cup', back);
  after(cf, 'treat', () => { if (cf.treated) { S.emit('kit.cuptreat', [cf.treated, cf.kind === 2 ? 1 : 0]); cf.treated = null; } });
  S.on('kit.cuptreat', ([n, latte]) => { const p = C.P[n]; if (!p || !p.root.visible) return; p.eng = C.T() + 3; p.wave && p.wave(1.6); C.say(n, n === 'Daimon' && latte ? 'Оце — лате! Нарешті! 😍' : 'Ммм, дякую! ☕', null, 3.4); });

  /* ========== borscht, the bowls and cups on the table ========== */
  /* the table is not cleared by itself while somebody else is in the kitchen */
  { let auto = false; const tick = m.tick.bind(m), tidy = m.tidy.bind(m); m.tick = dt => { auto = true; try { tick(dt); } finally { auto = false; } }; m.tidy = () => { if (auto && mates().some(q => inKit(q.p.root.position.x, q.p.root.position.y))) return; tidy(); }; }
  const potHome = m.pot.position.clone();
  S.state('kit.meal', () => { const s = m.s === 'bring' ? 'ready' : m.s === 'tidy' ? 'idle' : m.s; return [s, s === 'cook' ? m.by : '']; }, ([s, by], q, first) => {
    if (m.s === s || s === 'ready' && m.s === 'bring' || s === 'idle' && m.s === 'tidy' || m.carry) return true;
    m.pot.visible = s !== 'carry';
    if (m.bringer && s !== 'cook') { m.bringer.p.carry = null; m.bringer = null; m.put = 0; }
    if (s === 'cook') m.start(by);
    else if (s === 'served') { m.pot.rotation.set(0, 0, 0); m.serve(); }
    else if (s === 'idle' && m.s === 'served' && !first) m.tidy();
    else { m.s = s; m.t = 0; m.fire.on = s === 'ready' ? 1 : 0; if (s === 'idle') { m.pot.position.copy(potHome); m.bread.visible = false; for (const [n] of m.eaters) m.drop(n, true); m.free(); } if (s === 'ready') { m.pot.position.copy(potHome); m.cap.position.z = 5.5; m.cap.rotation.x = 0; } }
    return true;
  });
  S.hand('kpot', () => m.carry ? 1 : null, (q, v) => {
    if (!v) { left(q, 'pot', 1); return unhold(q, 'pot'); } const k = m.pot.clone(true); k.visible = true; k.rotation.set(0, 0, 0); k.scale.setScalar(1); hold(q, 'pot', k, { pose: 'tray', at: [-5, -3, 1], scale: .9 }); C.sfx.glass();
  });
  S.one('kpot', () => { m.carry = false; K.g.add(m.pot); m.pot.rotation.set(0, 0, 0); m.pot.position.copy(potHome); m.pot.visible = false; if (!mates().length) { m.s = 'ready'; m.pot.visible = true; } });
  goner('pot', () => { if (m.s === 'carry') { m.s = 'ready'; m.pot.visible = true; m.pot.position.copy(potHome); m.fire.on = 1; } });
  /* my own bowl, at my place */
  S.hand('kbowl', () => { const s = m.mine && m.seatOf(); return s ? [EAT.indexOf(s), Math.round(m.mine.lvl * 6)] : null; }, (q, v, old) => {
    if (!v) { if (q.bowl) { q.bowl.removeFromParent(); q.bowl = null; } return; } const s = EAT[v[0]]; if (!q.bowl) { const b = q.bowl = m.bowls[0].clone(true); b.soup = b.children[b.children.length - 1]; b.visible = true; b.scale.setScalar(1); K.put(b); }
    q.bowl.position.set(s.x, s.y - Math.cos(s.yaw) * 15, TABLE[2]); m.level(q.bowl, v[1] / 6); if (old && v[1] < old[1]) { S.gesture(q, 'drink', 1.1); C.sfx.glass(); }
  });
  /* and my cup of tea */
  const table = q => { const u = q.tea; q.tea = null; if (!u) return; u.c.away = false; u.c.mate = undefined; unhold(q, 'tea'); };
  S.hand('ktea', () => { const k = m.myCup; return k ? [m.teacups.indexOf(k), Math.round(k.lvl * 4)] : null; }, (q, v, old) => {
    if (!v || q.tea && q.tea.i !== v[0]) table(q); if (!v) return; const k = m.teacups[v[0]], u = q.tea ||= { i: v[0], c: k, t: 0 }; k.mate = v[1] / 4;
    if (old && old[0] === v[0] && v[1] < old[1]) { const o = k.clone(true); o.visible = true; k.away = true; u.t = 1.9; hold(q, 'tea', o, { at: [-2.2, -.4, .3] }); S.gesture(q, 'drink', 1.9); C.sfx.glass(); }
  });
  S.ticks.push(dt => { for (const q of mates()) { const u = q.tea; if (u && u.t > 0 && (u.t -= dt) <= 0) { u.c.away = false; unhold(q, 'tea'); } } });
  S.goners.push(table); S.goners.push(q => { if (q.bowl) { q.bowl.removeFromParent(); q.bowl = null; } });

  /* ========== the chopping board ========== */
  const busy = () => C.hand.it === ch.it;
  const board = () => { if (ch.s === 'pour' || ch.s === 'go' || ch.s === 'after') return [(ch.i + 1) % 6, 0, ch.s === 'after' && !busy() ? 1 : 0]; return [ch.i, ch.s === 'cut' ? Math.min(6, (ch.t ? ch.base : ch.n) + ch.two) : ch.s === 'come' ? 0 : ch.n, ch.s === 'empty' ? 1 : 0]; };
  let soon = null;
  S.state('kit.board', board, ([i, n, empty], q, first) => {
    if (busy()) return false; const [i0, n0, e0] = board(); if (i === i0 && n === n0 && empty === e0) return true;
    if (!first && ch.n === 6 && i !== ch.i) { const P = ch.pot, to = P ? V(P.position.x, P.position.y, P.position.z + 4.9) : V(-237.2, -52.4, 16.4); ch.falls.forEach((f, j) => f && ch.toss(f.o, to.clone(), .55, j * .07, () => { f.o.visible = false; }, 1, 9)); ch.falls.length = 0; ch.i = i; ch.n = 0; ch.s = 'empty'; soon = { t: 1.3, i, n, empty, q }; C.sfx.swoosh(); return true; }
    if (i !== ch.i || n < ch.n || empty !== (ch.s === 'empty' ? 1 : 0)) ch.reset(i, empty);
    while (ch.n < n) ch.slice(); if (first) ch.falling(1); ch.s = empty ? 'empty' : ch.n >= 6 ? 'done' : 'whole'; ch.t = 1; return true;
  });
  S.ticks.push(dt => {
    if (soon && (soon.t -= dt) <= 0) { const { i, n, empty, q } = soon; soon = null; S.ghost(q, () => { ch.reset(i, empty); while (ch.n < n) ch.slice(); }); }
    if (!busy() && ch.s === 'whole' && !ch.h && !ch.hl) { ch.falling(dt); }
  });
  S.hand('kknife', () => busy() && ['cut', 'hold', 'pour'].includes(ch.s) ? 1 : null, (q, v) => {
    if (!v) { unhold(q, 'knife'); ch.knife.visible = !mates().some(o => o !== q && o.load && o.load.tag === 'knife'); return; }
    const k = ch.knife.clone(true); k.visible = true; k.quaternion.identity(); hold(q, 'knife', k, { at: [-1.6, 1.5, -.6] }); ch.knife.visible = false; S.reach(q, [-228, -53, 17], 1.2);
  });
  S.goners.push(q => { if (q.load && q.load.tag === 'knife') ch.knife.visible = true; });

  /* ========== lights, water, doors of the appliances ========== */
  S.state('kit.light', () => [C.st.kmood, C.st.kfull, K.off.lamp ? 1 : 0, K.off.neon ? 1 : 0, K.off.tree ? 1 : 0, K.night ? 1 : 0], ([mood, full, lamp, neon, tree, night], q, first) => {
    if (mood !== C.st.kmood) { K.knob.rotation.x = mood * .9; if (!first) C.sfx.chime(); } else if (!first) C.sfx.click(); C.st.kmood = mood; C.st.kfull = full; K.off = { lamp, neon, tree }; K.night = night; });
  S.state('kit.fridge', () => K.open ? 1 : 0, (v, q, first) => { K.open = v; if (v) K.oT = C.T() + 9; if (!first) v ? C.sfx.pop() : C.sfx.thud(); });
  S.state('kit.tap', () => K.sink.water.on ? 1 : 0, v => { K.sink.water.flip(!!v); });
  S.state('kit.hood', () => T.hood, v => { T.hood = v; });
  S.state('kit.dish', () => T.dishes.indexOf(K.special), v => { K.special = T.dishes[v]; K.menu(); });

  /* ========== the duck and the mouse ========== */
  const duck = gags.duck, mouse = gags.mouse, seen = duck.seen.bind(duck), some = gags.someone.bind(gags);
  duck.to(0); duck.far = 0;   // the same place to begin with in every house
  duck.seen = (x, y, z) => seen(x, y, z) || mates().some(q => { const s = q.s; if (!s) return false; const a = x - s[0], b = y - s[1], d = Math.hypot(a, b); return d < 45 || (-Math.sin(s[3]) * a + Math.cos(s[3]) * b) / d > .1; });
  S.state('kit.duck', () => duck.i, v => { duck.to(v); duck.far = 0; });
  gags.someone = (x, y, r) => some(x, y, r) || near(x, y, r);
  S.state('kit.mouse', () => [mouse.cheese ? 1 : 0, mouse.fed], ([cheese, fed]) => { if (mouse.run) return false; mouse.fed = fed; mouse.hat.visible = fed >= 3; mouse.cheese = cheese || null; mouse.wait = 0; mouse.wedge.visible = !!cheese; if (cheese) mouse.wedge.position.set(-147.7, -152, .1); });
  /* a paw print on the kitchen floor */
  const paw = C.paw; C.paw = () => { if (MP.ghost) return; paw(); const { me, cam } = C; if (!S.live || !inKit(me.x, me.y)) return; const d = V(0, 0, -1).transformDirection(cam.matrixWorld), k = cam.position.z / Math.max(.05, -d.z); S.emit('kit.paw', [r2(cam.position.x + d.x * k), r2(cam.position.y + d.y * k), r2(me.yaw)]); };
  S.on('kit.paw', ([x, y, yaw]) => { C.FX.floorPaw(x, y, yaw); C.sfx.pop(); });

  /* ========== the keys ========== */
  const boxes = c.list.map(b => b.name), each = (L, k) => Object.fromEntries(L.map(n => [n, k]));
  S.repeat('kit', { ...each(boxes, 'ef'), ...each(['Борщ', 'Пампушки', 'Чайник', 'Духовка', 'Мийка', 'Витяжка', 'Меню', 'Сухоцвіти', 'Холодильник', 'Кавомолка', 'Чайний сервіз', 'Гумова качка', 'Стеля', 'Стіна', 'Качечка', 'Мишача нірка', 'Світло на кухні', 'Лампи над столом', 'Паперовий ліхтар'], 'ef'),
    ...each(['Каструлі', 'Сковорідка', 'Миючі засоби', 'Губки', 'Картопля', 'Морква', 'Буряк', 'Цибуля', 'Перець і огірки', 'Гречка', 'Рис', 'Цукор', 'Борошно', 'Сіль', 'Макарони', 'Мед', 'Варення', 'Чай', 'Пластівці', 'Мюслі', 'Рушники', 'Прихватка', 'Скотч', 'Качалка', 'Формочки для печива', 'Ложки', 'Виделки', 'Ножі', 'Скатертини', 'Гірлянди', 'Настільні ігри', 'Пледи', 'Капці', 'Ялинкові кулі', 'Спеції', 'Кулінарні книжки', 'Чашки', 'Посуд', 'Ополоники', 'Картина', 'Вікно'], 'e') });
  S.repeat('kit', { 'Свічки': 'ef', 'Лавка': 'f', 'Диванчик': 'f', 'Крісло': 'f', 'Дошка': 'f', 'Підлога': 'f', 'Обідній стіл': 'fr' }, { loose: true });
  S.own('kit', { 'Обідній стіл': 'e', 'Лавка': 'e', 'Диванчик': 'e', 'Крісло': 'e', 'Лавка біля вікна': 'e', 'Килим': 'ef' }, 'сісти або рух самого гравця; каструлю на столі несе стан kit.meal');
  S.own('kit', { 'Лавка біля вікна': 'f', 'Картина': 'f' }, 'особиста знахідка, у кожного своя');
  S.own('kit', { 'Вікно': 'f' }, 'скло: інший виконавець');
  S.own('kit', { 'Радіо': 'ef' }, 'музика кімнати: multi/tune.js');
  S.own('kit', { 'Кавоварка': 'ef' }, 'стан kit.cof і чашка в руці');
  S.own('kit', { 'Твоя миска': 'ef', 'Фартухи': 'ef', 'Мандаринки': 'ef', 'Печиво': 'ef', 'Дошка': 'e', 'Підлога': 'e', ...each(['Шоколад «Зимова»', 'Батончик «Гав-бар»', 'Цукерка «Ням»', 'Льодяник'], 'ef') }, 'стани й руки цього файлу');
  S.own('lib', { 'Печиво': 'ef' }, 'банка: стан kit.jar, печиво в руці');
};
