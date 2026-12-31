/* People, pets, doors and everything outside. Who is called or sent home is common; how they walk about is counted by every house for itself.
   Outside: the dogs are led by one page (whoever has the leash, the ball or the course, otherwise the first one out there), the others follow what it tells */
import * as THREE from 'three';
import { MP } from '../hook.js';
import { EVERYONE } from '../../guests.js';
import { cocoaCup } from '../../street.js';
import { FIRE } from '../../street-set.js';
const YX = 5000, YY = 2000, V = (x, y, z) => new THREE.Vector3(x, y, z), R = v => Math.round(v * 2) / 2, R2 = v => Math.round(v * 100) / 100, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), sm = u => u * u * (3 - 2 * u);
const each = (names, k) => Object.fromEntries(names.map(n => [n, k]));
/* where the panel can send somebody; the rest (to cook, to dress, to cheer) belongs to scenes that are common already */
const CALL = ['home', 'hookah', 'poker', 'eat', 'tea', 'work', 'gym'], TEAM = ['Ashlyn', 'Teresa', 'Ave', 'Lisa', 'Daimon'], STRONG = ['me', 'agi', 'fetch', 'bring', 'give', 'sit'], WEAK = ['free', 'nose'];
export default (S, C, G) => {
  const g = C.guests, D = C.doors, Y = C.floors.yard, { sfx } = C, mates = () => [...S.players.all.values()].filter(q => q.p && q.s);

  /* ---------- who is in the house ---------- */
  const N = EVERYONE.map(a => a.name), want = {}, seen = {}, late = {}, inv = g.invite.bind(g), bye = g.bye.bind(g); let frame = false;
  /* what is called while the picture is counted, people do by themselves */
  S.ticks.push(() => { frame = true; queueMicrotask(() => { frame = false; }); });
  const mine = () => S.live && !MP.ghost && !frame;
  g.invite = (n, dest = g.sel, quiet) => { const ok = inv(n, dest, quiet); if (ok && mine() && CALL.includes(dest)) { want[n] = [dest, g.A[n].slot]; seen[n] = 0; } return ok; };
  g.bye = n => { const a = g.A[n]; bye(n); if (a && a.mode === 'leave' && mine()) { want[n] = 0; S.emit('bye', N.indexOf(n)); } };
  S.on('bye', i => { const a = g.A[N[i]]; want[N[i]] = 0; if (a && a.mode !== 'leave' && !a.walk && a.mode !== 'act') bye(N[i]); });
  const come = n => { const [dest, slot] = want[n], a = g.A[n]; if (!(a && a.dest === dest && a.mode !== 'leave') && !inv(n, dest, true)) return false; const b = g.A[n], s = g.places[dest][slot]; if (!s || b.slot === slot || b.mode !== 'walk') return true;
    /* the chair is taken by another who has just been called too: the first one on the list gets it */
    const o = g.list.find(c => c !== b && c.dest === dest && c.slot === slot && c.mode === 'walk'); if (o && N.indexOf(n) < N.indexOf(o.n)) { o.slot = b.slot; o.seat = b.seat; o.path = null; } else if (g.taken(dest, slot)) return true; b.slot = slot; b.seat = s; b.path = null; return true; };
  N.forEach((n, i) => S.state('guest.' + i, () => want[n] || 0, v => { want[n] = v; seen[n] = 0; if (v) { if (!come(n)) late[n] = [C.T() + 4, 8]; } else { delete late[n]; const a = g.A[n]; if (a && a.mode !== 'leave' && !a.walk && a.mode !== 'act') bye(n); } }));
  S.ticks.push(() => {
    if (!S.live) return; const T = C.T();
    for (const n of N) { if (!want[n]) continue; const a = g.A[n]; if (a) seen[n] = 1; else if (seen[n]) { want[n] = 0; delete late[n]; }                                             // went home by themselves
      const l = late[n]; if (l && T > l[0]) { l[0] = T + 4; if (MP.gone(n) || S.ghost(null, () => come(n), true) || --l[1] < 0) delete late[n]; } }
  });
  /* the words come in turn: the same ones for everybody */
  S.state('talk', () => [...TEAM, 'bk', 'trip'].map(k => G.seq[k] ?? -1), v => { [...TEAM, 'bk', 'trip'].forEach((k, i) => { if (v[i] >= 0) G.seq[k] = v[i]; else delete G.seq[k]; }); });

  /* ---------- people and pets ---------- */
  const ONLY = ['поговорити', 'погладити', 'погладити тихенько', 'розбудити', 'дай лапу!', 'почухати пузико', 'спитати про Кіма', 'годі кататися', 'хай покрутиться на кріслі', 'що читаєш?', 'спитати, куди летить', 'помедитувати разом', 'дати смаколик', ...S.hits.filter((h, i) => S.names[i] === 'Teresa' && h.f).map(() => 'допомогти ловити')];
  const whos = [...new Set(S.names.filter((n, i) => S.rooms[i] === 'who' && n))]; S.repeat('who', each(whos, 'ef'), { only: { includes: t => ONLY.some(o => t === o || o === 'допомогти ловити' && t.startsWith(o)) } });
  S.own('who', { '': 'ef' }, 'the bed in my hands: sync/upstairs.js');
  S.own('main', { 'Телефон': 'ef', 'Кальян': 'f' }, 'the list of guests is each player’s own; who is called is common'); S.own('poker', { 'Покерний стіл': 'f' }, 'the same');
  S.also('main', 'Телефон', 'e', 'ring'); S.also('main', 'Телефон', 'f', 'ring'); S.on('ring', () => { sfx.ring(); C.lounge.shake('phone', 1); });
  for (const [i, n] of S.names.entries()) if (S.rooms[i] === 'ward' && /^(Повідець|Нашийник)|комбінезон/.test(n)) S.repeat('ward', { [n]: 'e' }, { only: ['на прогулянку!'] });
  S.repeat('poker', { 'Качечка': 'ef' });

  /* ---------- the doors ---------- */
  S.state('door', () => D.kit.want, v => { D.kit.want = v; if (!v) D.kit.until = 0; });
  S.state('door.kind', () => D.v.kind, v => { if (!D.v.on) D.v.kind = v; });
  S.own('main', { 'Двері на кухню': 'e' }, 'a state'); S.also('main', 'Двері на кухню', 'e', 'door.click'); S.on('door.click', () => sfx.click()); S.repeat('main', { 'Двері на кухню': 'f' }); S.repeat('main', { 'Вихід': 'f' }, { loose: true });
  /* somebody goes out or comes in */
  S.ticks.push(() => { for (const q of mates()) { const out = q.s[6] === 10; if (q.outside !== undefined && q.outside !== out) S.ghost(q, () => D.openFront(1.2)); q.outside = out; } });
  S.own('out', { 'Твоє горнятко': 'e', 'Ліфт': 'efr' }, 'the cup: sync/coffee.js; the lift is where I ride myself');

  /* ---------- outside ---------- */
  /* the cup of cocoa goes everywhere, also into a house that has never been outside */
  S.hand('cocoa', () => { const c = Y.S && Y.st.cup; return c && c.s !== 'rest' ? c.s === 'fill' ? 4 : c.sips : null; }, (q, v, old) => {
    if (v === null) { if (q.load && q.load.cocoa) S.carry(q, null); return; } if (!q.load || !q.load.cocoa) { const [o, f] = cocoaCup(), w = new THREE.Group(); o.add(f); w.add(o); S.carry(q, w, { at: [-2.3, -.5, -2.2] }); q.load.cocoa = f; if (Y.S && Y.on()) { Y.S.fun.stream.visible = true; q.stream = 1.5; } }
    const l = v / 4 * .9, z = 1.2 + 3.4 * l, f = q.load.cocoa; f.position.z = z; f.scale.setScalar(1.45 + .47 * (z - .6) / 4.2); f.visible = v > 0; if (old && v < old) { S.gesture(q, 'drink', 1.6); C.noise2(.22, .07, 'bandpass', 900, 2, 0, 1500); }
  });
  S.ticks.push(dt => { for (const q of mates()) if (q.stream > 0 && (q.stream -= dt) <= 0 && Y.S && Y.st.cup.s !== 'fill') Y.S.fun.stream.visible = false; });

  const build = Y.build; Y.build = function () { if (this.S) return; build.call(this); S.grow('yard', outside); for (const [k, v] of S.known) if (k[0] === '~') { const q = S.who(+k.slice(1).split('.')[0]), id = k.slice(k.indexOf('.') + 1); if (q && LATER.includes(id)) { if (q.has) delete q.has[id]; S.held(k, v); } } };
  const LATER = ['ball', 'stick', 'snow', 'course'];
  function outside() {
    const st = Y.st, ag = Y.ag, b = Y.ball, F = Y.S.fun, own = (names, why) => S.own('yard', names, why), W = Y.world, here = () => mates().filter(q => q.s[6] === 10);
    own({ 'Додому': 'e', 'Кінець вулиці': 'e', 'Колода біля вогнища': 'e' }, 'my own way and seat'); own({ 'Старт траси': 'efr', 'Фініш траси': 'efr', 'Дошка рекордів': 'efr' }, 'my own run and records; the dog and the things of the course are seen by all'); own({ 'Мʼячик': 'ef', 'Кошик із мʼячиками': 'e', 'Шайба': 'e', 'Віконце з какао': 'e', 'Горнятко какао': 'ef', 'Сніговик': 'ef', '': 'ef', 'Пакет зі сміттям': 'e' }, 'states, hands and events below');
    S.repeat('yard', each(['Ave', 'Lisa', 'Daimon'], 'e')); S.state('y.talk', () => st.cast.map(L => L.i), v => v.forEach((i, k) => { st.cast[k].i = i; }));

    /* ---------- the dogs ---------- */
    const host = () => Y.on() && !here().some(q => q.pid < S.net.you), inField = (x, y) => Y.map.dist(x, y) >= 0 && y < -330;
    const lead = q => q.m === 'led' ? null : q.mate && !['agi', 'fetch', 'bring', 'give'].includes(q.m) ? null : STRONG.includes(q.m) ? 1 : WEAK.includes(q.m) && !q.mate && host() ? 0 : null;
    const tell = k => { const q = Y.on() && Y.pairs[k], f = q ? lead(q) : null; if (f === null) return null; const r = q.g.root.position; return [q.m, f, R(r.x - YX), R(r.y - YY), R(r.z), R2(wrap(q.g.yaw)), q.g.state, R2(q.g.root.rotation.y), (q.g.root.visible ? 1 : 0) + (q.g.mouth ? 2 : 0) + (q.g.air ? 4 : 0)]; };
    for (const k of ['gsd', 'pup']) S.hand('dog.' + k, () => tell(k), () => { });
    const leave = q => { q.m = q.m0 === 'heel' || !inField(...Y.at(q.g)) ? 'heel' : 'free'; q.lead = null; q.goal = null; q.wait = .3; q.back = null; ag.level(q.g); q.g.mouth = false; if (ag.off(q.g)) ag.land(q.g); q.g.set('run'); if (b.s === 'mouth' && b.by === q.g) Y.spit(q); };
    S.ticks.push(() => {
      if (!Y.on()) return; for (const k in Y.pairs) {
        const q = Y.pairs[k], L = mates().filter(o => o.has && o.has['dog.' + k]).map(o => [o, o.has['dog.' + k]]).sort((a, c) => c[1][1] - a[1][1] || a[0].pid - c[0].pid)[0], my = lead(q);
        if (!L || my === 1 && (L[1][1] === 0 || L[0].pid > S.net.you) || my === 0 && L[1][1] === 0 && L[0].pid > S.net.you) { if (q.m === 'led') leave(q); continue; }
        if (q.m !== 'led') { if (ag.run && ag.run.k === k) ag.stop(''); if (st.nose && st.nose.q === q) st.noseBack(); q.m0 = q.m === 'heel' ? 'heel' : 'free'; q.m = 'led'; q.g.yw = null; q.goal = null; }
        q.strong = L[1][1]; q.by = L[0]; q.led = L[1]; q.lead = L[1][0] === 'me' || L[1][0] === 'sit' && q.strong && L[0].p ? L[0] : null; if (q.strong) q.m0 = 'free';
      }
    });
    MP.led = (q, dt) => {
      const [m, , x, y, z, yaw, state, pitch, bits] = q.led, { g: d } = q, r = d.root.position, u = YX + x, v = YY + y, l = Math.hypot(u - r.x, v - r.y), k = l > 120 ? 1 : 1 - Math.exp(-dt * 9), ox = r.x, oy = r.y;
      r.x += (u - r.x) * k; r.y += (v - r.y) * k; r.z += (z - r.z) * Math.min(1, k * 1.3); const sp = Math.hypot(r.x - ox, r.y - oy) / Math.max(dt, .001); d.speed = l < 1.2 ? 0 : Math.min(130, sp); if (d.state !== state) d.set(state); d.yawTo = yaw; d.yaw += wrap(yaw - d.yaw) * (1 - Math.exp(-dt * 10));
      d.root.rotation.order = 'ZYX'; d.root.rotation.y += (pitch - d.root.rotation.y) * (1 - Math.exp(-dt * 12)); d.perch = z > 1 ? ag : null; d.air = bits & 4 ? 1 : 0; d.root.visible = !!(bits & 1); const had = d.mouth; d.mouth = !!(bits & 2);
      if (m === 'nose') { const c = F.man.carrot; if (d.mouth) { Y.jaw(d, c.position); c.rotation.set(0, 0, d.yaw + Math.PI); q.car = 1; } }
      else if (d.mouth && b.s !== 'held') { b.s = 'mouth'; b.by = d; b.o.visible = true; } else if (had && b.s === 'mouth' && b.by === d) Y.spit(q), d.mouth = false;
      if (q.car && !(m === 'nose' && d.mouth)) { q.car = 0; st.look(); }
    };
    MP.hand = q => q && q.p ? q.p.hands[1].getWorldPosition(V(0, 0, 0)) : null;
    MP.leads = (q, owner, key) => { if (!q.strong) { if (q.led[0] === 'nose') return owner ? undefined : key === 'e' && q.g.mouth ? ['забрати морквину', () => { S.emit('y.nose'); sfx.pop(); q.g.happy = C.T() + 4; }] : null; q.m = q.led[0]; return undefined; }
      if (owner) return key === 'e' ? ['поговорити', () => { q.p.eng = C.T() + 4; sfx.hello(); C.say(q.d.n, q.by.nick + ' чудово дає раду 🐾'); }] : null; return key === 'f' ? st.treat(q) : undefined; };
    S.on('y.nose', () => { if (st.nose) st.noseBack(true); });
    const thief = st.thief; st.thief = function () { if (this.nose || host()) thief.call(this); };
    const begin = ag.begin; ag.begin = function () { const need = this.mode === 'both' ? ['gsd', 'pup'] : [this.mode], q = need.map(k => Y.pairs[k]).find(q => q && q.m === 'led' && q.strong); if (q) return void C.toast(`Зараз ${q.d.nom} із ${q.by.nick} 🐾`); begin.call(this); };
    /* the bars that fell and the board of the seesaw */
    S.hand('course', () => ag.run ? [Math.round(ag.tilt * 25) / 25, ...Object.keys(ag.fall)] : null, (q, v, old) => { if (ag.run) return; if (!v) { ag.reset(); ag.tip(0); return; } ag.tilt = v[0]; F && (Y.S.saw.rotation.y = v[0]); for (const k of v.slice(1)) if (!old || !old.includes(k)) ag.knock(k); if (old && old.length > v.length) ag.reset(); });

    /* ---------- the ball ---------- */
    const who = () => here().find(q => q.has && q.has.ball); let lay = 0;
    const toss = Y.toss; Y.toss = function () { for (const k in this.pairs) { const q = this.pairs[k]; if (q.m === 'led' && !q.strong && q.led[0] !== 'nose' && q.m0 !== 'heel') q.m = 'free'; } const was = b.s; toss.call(this); if (was === 'held' && b.s === 'fly') S.emit('y.toss', [b.p.toArray().map(R), b.v.toArray().map(R)]); };
    S.on('y.toss', ([p, v]) => { if (b.s === 'held') return; b.s = 'fly'; b.t = 0; b.p.set(...p); b.v.set(...v); b.o.scale.setScalar(1); b.o.visible = true; b.o.position.copy(b.p); sfx.swoosh(); });
    S.state('y.ball', () => b.s === 'held' || b.s === 'rest' ? lay = 0 : b.s === 'lie' ? lay = [R(b.p.x), R(b.p.y)] : lay, v => { if (b.s === 'held' || b.s === 'fly' || b.s === 'mouth') return false; if (!v) { b.s = 'rest'; b.o.visible = false; return; } b.s = 'lie'; b.p.set(v[0], v[1], 1.7); b.o.position.copy(b.p); b.o.visible = true; });
    S.hand('ball', () => b.s === 'held' ? 1 : null, (q, v) => { if (q.load && q.load.ball) S.carry(q, null); if (!v) return; const o = b.o.clone(); o.visible = true; S.carry(q, o, { at: [-2.2, -1, -1.6] }); q.load.ball = 1; });
    const basket = S.hits.find((h, i) => S.names[i] === 'Кошик із мʼячиками'), be = basket.e; basket.e = () => { const q = b.s !== 'held' && who(); return q ? ['мʼячик зараз кидають', () => C.toast(`${q.nick} тримає мʼячик 🎾`)] : be(); };

    /* ---------- the ice ---------- */
    const P = st.puck, shoot = st.shoot, kick = () => S.emit('y.puck', [R2(P.p.x), R2(P.p.y), R(P.v.x), R(P.v.y)]); let still = [R(P.p.x), R(P.p.y)], kicked = 0;
    st.shoot = function () { shoot.call(this); kick(); }; S.on('y.puck', ([x, y, u, v]) => { P.t = 0; P.p.set(x, y, 0); P.v.set(u, v, 0); if (Math.hypot(u, v) > 60) sfx.knock(); });
    S.ticks.push(() => { if (Y.on() && !P.t && C.T() > kicked && C.me.z < 37 && Math.hypot(P.v.x, P.v.y) > 12 && Math.hypot(P.p.x + YX - C.me.x, P.p.y + YY - C.me.y) < 8.4) { kicked = C.T() + .15; kick(); } });
    S.state('y.rink', () => P.t || Math.hypot(P.v.x, P.v.y) > 2 ? still : still = [R(P.p.x), R(P.p.y)], v => { if (P.t || Math.hypot(P.v.x, P.v.y) > 2) return false; P.p.set(v[0], v[1], 0); P.v.set(0, 0, 0); });
    S.state('y.goals', () => st.goals, v => { st.goals = v; });

    /* ---------- the fire: a stick with a marshmallow of another player ---------- */
    S.hand('stick', () => st.sit && st.my.g.visible ? [Math.min(10, Math.floor(st.t * 10)), st.hold && !(st.pop > 0) ? 1 : 0, st.fl > 0 ? 1 : 0, st.pop > 0 ? 1 : 0] : null, (q, v, old) => {
      if (!v) { if (q.stick) { W.remove(q.stick.g); q.stick = null; q.p.reach = [null, null]; } return; } if (!q.stick) { q.stick = st.stickOf(); q.stick.h = 0; W.add(q.stick.g); } const k = q.stick; k.v = v; st.tint(k, v[0] / 10); k.m.visible = !v[3]; k.f.visible = !!v[2]; if (v[3] && !(old && old[3])) sfx.crunch(); if (v[2] && !(old && old[2])) sfx.whoosh();
    });
    S.goners.push(q => { if (q.stick) { W.remove(q.stick.g); q.stick = null; } if (q.snow) { W.remove(q.snow); q.snow = null; } });
    S.ticks.push(dt => { for (const q of mates()) { const k = q.stick; if (!k) continue; const r = q.p.root.position, a = r.x - YX, c = r.y - YY, l = Math.hypot(FIRE[0] - a, FIRE[1] - c) || 1, d = [(FIRE[0] - a) / l, (FIRE[1] - c) / l], u = k.h += ((k.v[1] ? 1 : 0) - k.h) * (1 - Math.exp(-dt * 7)), h = V(a + d[0] * 9.4 + d[1] * 3, c + d[1] * 9.4 - d[0] * 3, 22.5); q.p.reach = [null, V(YX + h.x, YY + h.y, h.z)]; st.rodAt(k, h, V(a + d[0] * (24 + 12 * u), c + d[1] * (24 + 12 * u), 28 - 6 * sm(u))); } });

    /* ---------- the snowman ---------- */
    const roller = () => here().find(q => q.has && q.has.snow), start = st.start; st.start = function () { const q = roller(); if (q) return void C.toast(`${q.nick} уже котить цей ком ❄️`); start.call(this); };
    S.state('y.snow', () => st.fly ? st.fly.n + 1 : st.pat, (v, q, first) => { if (st.fly) return false; const was = st.pat; if (v === was) return; if (st.roll) st.stopRoll(); if (st.nose) st.noseBack(); st.pat = v; st.look(); if (first) return; if (v === 5) { sfx.pop(); sfx.chime(); if (Y.on()) ag.say('Сніговик!', '#ffd034', 1.6); st.nextNose = C.T() + 25 + Math.random() * 25; } else if (v > was) { v < 4 ? sfx.land() : sfx.pop(); } else sfx.crunch(); });
    S.hand('snow', () => st.roll ? [Math.round(st.rb.x), Math.round(st.rb.y), R(st.rb.r)] : null, (q, v) => { if (!v) { if (q.snow) { W.remove(q.snow); q.snow = null; } return; } if (!q.snow) { q.snow = F.man.balls[Math.min(2, st.pat)].clone(); q.snow.visible = true; q.snow.position.set(v[0], v[1], v[2] * .9); W.add(q.snow); sfx.crunch(); } q.snow.to = v; });
    S.ticks.push(dt => { for (const q of mates()) { const o = q.snow; if (!o) continue; const [x, y, r] = o.to, k = 1 - Math.exp(-dt * 9), dx = (x - o.position.x) * k, dy = (y - o.position.y) * k, l = Math.hypot(dx, dy); o.position.set(o.position.x + dx, o.position.y + dy, r * .9); o.scale.setScalar(r / 10); if (l > .001) o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(V(-dy / l, dx / l, 0), l / r)); } });
    S.also('yard', 'Сніговик', 'e', 'y.hug', t => t === 'обійняти' ? 1 : null); const man = S.hits.find((h, i) => S.names[i] === 'Сніговик'); S.on('y.hug', () => { const a = man.e(); if (a && a[0] === 'обійняти') a[1](); });
  }
};
