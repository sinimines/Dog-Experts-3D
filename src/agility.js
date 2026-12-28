/* The agility course on the playground: ten pieces one after another, with either dog or with both in turn. The player runs beside the dog and gives the commands in time (E),
   the dog does the rest. A mistake adds five seconds, nobody is taken off the course. What the pieces look like is in yard-set.js, the walk and the leash in yard.js.
   The way of the dog is one line cut into points two units apart; for every point the height of the board under it is known. Coordinates are those of the yard. */
import * as THREE from 'three';
import { C as K, TUN, AF, WV, SAW, DW, F } from './yard-set.js';
import { ARNI, DOG } from './names.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = v => { v = cl(v); return v * v * (3 - 2 * v); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), pick = a => a[Math.floor(Math.random() * a.length)];
const KEY = 'dx-agility', LANE = 50, FAULT = 5, D = 2, START = [-262, K.jump1[1]], TILT = Math.asin(SAW.h / SAW.L), clock = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
/* two characters: Arni is strong and obedient, Beilis is quick and sly */
const DOGS = {
  gsd: { nom: ARNI, acc: ARNI, n: 'Ashlyn', run: 98, turn: 70, tun: 74, beat: .47, hold: .45, sit: 3, ear: 1, praise: ['Молодець, Арні! 🐕', 'Чисто пройшов! 👏'] },
  pup: { nom: DOG.nom, acc: DOG.nom, n: 'Teresa', run: 92, turn: 80, tun: 92, beat: .37, hold: .85, sit: 3, ear: .8, praise: [`${DOG.nick}, супер! 💙`, 'Оце швидкість! 🐾'] } };
const MODES = ['gsd', 'pup', 'both'], NAMES = { gsd: `з ${'Арні'}`, pup: `з ${DOG.nom}`, both: 'естафетою, обидві собаки' };
const PIECES = ['Барʼєр', 'Подвійний барʼєр', 'Шина', 'Тунель', 'Гірка', 'Слалом', 'Гойдалка', 'Бум', 'Стіл', 'Останній барʼєр'];

/* ---------- the way ---------- */
const WAY = (() => {
  const P = [], M = {}, line = (x, y) => { const a = P[P.length - 1], l = Math.hypot(x - a[0], y - a[1]), n = Math.max(1, Math.round(l / D)); for (let i = 1; i <= n; i++) P.push([mix(a[0], x, i / n), mix(a[1], y, i / n)]); }, bend = pts => { const c = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], 0))), n = Math.round(c.getLength() / D); for (const p of c.getSpacedPoints(n).slice(1)) P.push([p.x, p.y]); }, mark = k => { M[k] = (P.length - 1) * D; };
  P.push([...START]); line(K.tunnel[0], K.tunnel[1]); mark('in'); bend(TUN); mark('out'); line(WV[0] + 16.6, K.weave[1]); mark('weave');
  for (let x = WV[0] + 16.6 - D; x > WV[7] - 16.6; x -= D) P.push([x, K.weave[1] + 8.4 * Math.cos((x - WV[0]) / 16.6 * PI) * sm((WV[0] + 16.6 - x) / 14) * sm((x - WV[7] + 16.6) / 14)]); mark('weft');
  const e = P[P.length - 1]; bend([e, [-222, K.weave[1] - 1], [-250, -478], [-266, -512], [-262, -552], [-244, K.saw[1]]]); mark('row'); line(264, K.saw[1]);
  /* the points are not quite even: the real length up to each */
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); for (const k in M) M[k] = L[Math.round(M[k] / D)];
  const find = s => { let a = 0, b = L.length - 1; while (b - a > 1) { const m = (a + b) >> 1; L[m] <= s ? a = m : b = m; } return [a, cl((s - L[a]) / (L[b] - L[a] || 1))]; }, at = s => { const [i, u] = find(cl(s, 0, L[L.length - 1])), p = P[i], q = P[Math.min(P.length - 1, i + 1)]; return [mix(p[0], q[0], u), mix(p[1], q[1], u)]; };
  /* s where the row that begins at mark m passes x */
  const row = { a: x => x - START[0], b: x => M.out + (K.tunnel[0] - x), c: x => M.row + (x + 244), w: x => { for (let i = 1; i < P.length; i++) if (L[i] > M.weave - 1 && P[i][0] <= x) return L[i]; return M.weft; } };
  return { P, L, M, at, row, len: L[L.length - 1] };
})();
const { row: Q, M } = WAY;
/* a jump: where it begins, how long and how high it is, where the green part of the bar is, from where the marker runs */
const JUMPS = [{ k: 'jump1', s: Q.a(K.jump1[0]) - 25, l: 50, h: 17, from: Q.a(START[0] + 6), lead: 14 }, { k: 'jump2', s: Q.a(K.jump2[0]) - 30, l: 60, h: 18, from: Q.a(K.jump1[0] + 14), lead: 18 }, { k: 'tire', s: Q.a(K.tire[0]) - 25, l: 50, h: 12.5, from: Q.a(K.jump2[0] + 32), lead: 14 }, { k: 'last', s: Q.c(K.last[0]) - 22, l: 44, h: 17, from: Q.c(K.table[0]) + 2, lead: 13 }];
const FR = { a: Q.b(K.frame[0] + AF.L), top: Q.b(K.frame[0]), z: Q.b(K.frame[0] - AF.L) }, SW = { a: Q.c(K.saw[0] - SAW.L), mid: Q.c(K.saw[0]), z: Q.c(K.saw[0] + SAW.L) }, BM = { a: Q.c(K.walk[0] - DW.m - DW.r), z: Q.c(K.walk[0] + DW.m + DW.r) }, TB = { a: Q.c(K.table[0] - 18), mid: Q.c(K.table[0]), z: Q.c(K.table[0] + 18), h: 11.4 }, FIN = Q.c(256);
const WP = WV.map(x => Q.w(x));

export class Agility {
  constructor(yard) {
    this.y = yard; this.C = yard.C; let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* broken or forbidden */ } s = s || {};
    this.best = {}; for (const e of ['e', 'n']) for (const m of MODES) { const t = s.best && s.best[e + m]; if (t > 0) this.best[e + m] = t; } this.easy = typeof s.easy === 'boolean' ? s.easy : matchMedia('(pointer:coarse)').matches; this.mode = MODES.includes(s.mode) ? s.mode : 'gsd'; this.run = null; this.down = false; this.tilt = -TILT; this.fall = {}; this.dom();
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify({ best: this.best, easy: this.easy, mode: this.mode })); } catch (e) { /* a private window: only until the page is closed */ } }
  get rec() { return this.best[(this.easy ? 'e' : 'n') + this.mode]; }
  /* the things of the yard are there now */
  build() {
    const { y, C } = this, { S } = y, box = (a, b, c, d, e, f) => [5000 + a, 5000 + b, 2000 + c, 2000 + d, e, f], on = () => y.on() && !this.run; this.S = S;
    const L = { when: on, reach: 130, e: () => [this.last ? 'ще раз ' + NAMES[this.mode] : 'почати трасу ' + NAMES[this.mode], () => this.begin()], f: () => [`обрати: ${NAMES[MODES[(MODES.indexOf(this.mode) + 1) % 3]]}`, () => { this.mode = MODES[(MODES.indexOf(this.mode) + 1) % 3]; C.sfx.click(); this.save(); this.paint(); }], r: () => [this.easy ? 'звичайний режим' : 'легкий режим', () => { this.easy = !this.easy; C.sfx.chime(); this.save(); this.paint(); C.toast(this.easy ? 'Легкий режим: більше часу на команду, слалом собака проходить сама' : 'Звичайний режим: слалом веди сама, у такт'); }] };
    C.hit({ ...L, name: 'Старт траси', box: box(-227, -217, -380, -310, 0, 62) }); C.hit({ ...L, name: 'Фініш траси', box: box(253, 263, -610, -540, 0, 62) }); C.hit({ ...L, name: 'Дошка рекордів', box: box(-79, -35, -306, -300, 16, 46) }); this.paint(); this.tip(0);
    /* yellow points in the snow: the lane of the player at the tire, blue ones: the short way to the end of the tunnel */
    const pts = [], col = []; const add = (x, v, c) => { pts.push(x, v, 1.6); col.push(...new THREE.Color(c).toArray()); }; for (let x = -34; x <= 24; x += 8) add(x, K.tire[1] - LANE, '#ffd034'); { const w = [[104, -384], [92, -400], [88, -418], [94, -436]]; const c = new THREE.CatmullRomCurve3(w.map(p => V(p[0], p[1], 0))); for (const p of c.getSpacedPoints(7)) add(p.x, p.y, '#4ac8ff'); }
    const m = this.dots = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.9, 1.9, .5, 12).rotateX(PI / 2), new THREE.MeshBasicMaterial(), pts.length / 3), T = new THREE.Matrix4(); for (let i = 0; i < pts.length / 3; i++) { m.setMatrixAt(i, T.makeTranslation(pts[i * 3], pts[i * 3 + 1], .5)); m.setColorAt(i, new THREE.Color(col[i * 3], col[i * 3 + 1], col[i * 3 + 2])); } m.computeBoundingSphere(); m.visible = false; y.world.add(m);
  }
  paint() { const b = this.S && this.S.board; if (!b) return; const x = b.userData.c.getContext('2d'), row = (t, v, y, c = '#fff6e6') => { x.fillStyle = c; x.textAlign = 'left'; x.fillText(t, 44, y, 290); x.textAlign = 'right'; x.fillText(v, 468, y, 130); }, e = this.easy ? 'e' : 'n'; x.fillStyle = '#2b1830'; x.fillRect(0, 0, 512, 288); x.strokeStyle = '#d29a3c'; x.lineWidth = 8; x.strokeRect(8, 8, 496, 272); x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = '#ffd766'; x.font = '700 40px Rubik,sans-serif'; x.fillText(this.easy ? 'Рекорди, легкий режим' : 'Рекорди траси', 256, 52, 460); x.font = '700 34px Rubik,sans-serif'; const t = k => this.best[e + k] ? clock(this.best[e + k]) : '—'; row(ARNI, t('gsd'), 108, this.mode === 'gsd' ? '#8fe36a' : undefined); row(DOG.nom, t('pup'), 154, this.mode === 'pup' ? '#8fe36a' : undefined); row('Естафета', t('both'), 200, this.mode === 'both' ? '#8fe36a' : undefined); x.textAlign = 'center'; x.fillStyle = '#d9cdf0'; x.font = '700 24px Rubik,sans-serif'; x.fillText('Старт: під червоною аркою', 256, 248, 460); b.needsUpdate = true; }

  /* ---------- words on the screen ---------- */
  dom() { const el = (id, h) => { let o = document.getElementById(id); if (!o) { o = document.createElement('div'); o.id = id; o.className = 'hide'; o.innerHTML = h; document.body.insertBefore(o, document.getElementById('stick')); } return o; }; this.hud = el('agi', '<b></b><span></span><span></span>'); this.cmd = el('cmd', '<div><kbd></kbd><p class="bar"><i class="ok"></i><i class="me"></i></p><p class="dots"></p></div><small></small>'); this.word = el('word', ''); this.word.setAttribute('role', 'status'); this.seen = {}; }
  /* something on the screen is changed only when it is new */
  put(k, v, f) { if (this.seen[k] === v) return; this.seen[k] = v; f(v); }
  say(t, c = '#ffd034', d = 1.1) { this.word.textContent = t; this.word.style.color = c; this.word.classList.remove('hide'); this.word.style.animation = 'none'; void this.word.offsetWidth; this.word.style.animation = ''; this.wordT = this.C.T() + d; }
  /* o: {bar: [from, to, now]} | {fill: 0..1} | {dots: [n, now, [done…]]}, key = is E of any use now */
  show(o) { const { cmd } = this, bar = cmd.querySelector('.bar'), dots = cmd.querySelector('.dots'); this.put('on', !!o, v => cmd.classList.toggle('hide', !v)); if (!o) return; cmd.querySelector('kbd').textContent = document.body.classList.contains('touch') ? '🐾' : 'E'; this.put('key', o.key !== false, v => { cmd.querySelector('kbd').style.display = v ? '' : 'none'; }); this.put('note', o.note || '', v => { cmd.querySelector('small').textContent = v; }); this.put('kind', o.bar ? 'b' : o.fill != null ? 'f' : o.dots ? 'd' : '', v => { bar.style.display = v === 'b' || v === 'f' ? '' : 'none'; dots.style.display = v === 'd' ? '' : 'none'; bar.lastChild.style.display = v === 'b' ? '' : 'none'; });
    if (o.bar) { const [a, b, u] = o.bar, g = bar.firstChild.style; g.left = a * 100 + '%'; g.width = (b - a) * 100 + '%'; bar.lastChild.style.left = cl(u) * 100 + '%'; } else if (o.fill != null) { const g = bar.firstChild.style; g.left = 0; g.width = cl(o.fill) * 100 + '%'; } else if (o.dots) { const [n, now, done] = o.dots; if (dots.childElementCount !== n) dots.innerHTML = '<i></i>'.repeat(n); [...dots.children].forEach((d, i) => { const c = done[i] === 1 ? 'ok' : done[i] === 0 ? 'no' : i === now ? 'now' : ''; if (d.className !== c) d.className = c; }); } }
  board() { const r = this.run; this.put('t', r ? clock(r.t + r.f * FAULT) : '', v => { this.hud.children[0].textContent = v; }); this.put('p', r ? r.ph === 'go' || r.ph === 'steal' ? `${r.i + 1} / 10  ${PIECES[r.i]}` : DOGS[r.k].nom : '', v => { this.hud.children[1].textContent = v; }); this.put('x', r ? r.f ? `Помилки: ${r.f}, +${r.f * FAULT} с` : this.rec ? 'Рекорд ' + clock(this.rec) : 'Без помилок' : '', v => { this.hud.children[2].textContent = v; }); this.put('h', !!r, v => { this.hud.classList.toggle('hide', !v); document.body.classList.toggle('agi', v); }); }

  /* ---------- keys ---------- */
  /* true = the key was for the course */
  key(k) { if (!this.run || !this.y.on()) return false; if (k === 'f') { if (this.C.T() < (this.quitT || 0)) this.stop('Траса зачекає 🐾'); else { this.quitT = this.C.T() + 3; this.C.toast(document.body.classList.contains('touch') ? 'Зійти з траси? Натисни F ще раз' : 'Зійти з траси? Натисни F ще раз'); } } return true; }
  press(on) { if (!on) { this.down = false; return false; } if (!this.run || !this.y.on()) return false; this.down = true; this.run.hit = this.C.T(); return true; }
  tapped() { const r = this.run, h = r.hit; r.hit = 0; return !!h && this.C.T() - h < .12; }

  /* ---------- from the start to the end ---------- */
  begin() {
    const { y, C } = this, both = this.mode === 'both', k = both ? 'gsd' : this.mode, need = both ? ['gsd', 'pup'] : [k]; if (!C.hand.free()) return;
    for (const n of need) { const q = y.pairs[n]; if (!q || !q.g.root.visible) { C.toast(`${DOGS[n].nom} ще не на майданчику. Зачекай хвилинку 🐾`); return; } if (q.m === 'fetch' || q.m === 'bring' || q.m === 'give') { y.drop(); } }
    this.run = { mode: this.mode, k, t: 0, f: 0, i: 0, hit: 0, left: both ? ['pup'] : [] }; this.last = null; C.sfx.chime(); this.dots.visible = true; this.lead(k);
  }
  /* this dog goes to the start, the other one waits by its owner out of the way */
  lead(k) {
    const { y } = this, o = this.run; this.run = { mode: o.mode, left: o.left, t: o.t, f: o.f, k, ph: 'come', s: 0, v: 0, i: 0, w: 0, hit: 0, call: 0, wv: [], hold: 0, pt: 0, late: 0 }; this.tip(0); this.reset();
    for (const n in y.pairs) { const q = y.pairs[n]; q.goal = null; if (n === k) { q.m = 'agi'; q.g.set('run'); q.g.yw = null; q.spot = -1; q.to2 = [262, -520]; } else { if (q.m === 'agi' || q.m === 'me' || q.m === 'free' || q.m === 'sit') q.m = 'heel'; this.level(q.g); q.g.set('run'); q.to2 = [-100, -618]; } q.p.yw = null; }
  }
  stop(t) { const r = this.run; if (!r) return; this.run = null; const { y } = this; for (const n in y.pairs) { const q = y.pairs[n]; q.to2 = null; if (q.m === 'agi' || q.m === 'heel') { this.level(q.g); q.m = 'free'; q.goal = null; q.wait = 1; if (this.off(q.g)) this.land(q.g); q.g.set('run'); } q.om = 'stand'; q.stay = 6; q.spot = n === 'gsd' ? 0 : 4; } this.dots.visible = false; this.show(null); this.board(); this.reset(); if (t) this.C.toast(t); }
  /* back on its four feet on the snow */
  level(g) { g.air = 0; g.J = null; g.perch = null; g.root.visible = true; g.root.rotation.x = g.root.rotation.y = 0; g.root.position.z = 0; g.pt = 0; }
  off(g) { const [x, y] = this.y.at(g); return this.y.map.dist(x, y) < 7; }
  land(g) { const [x, y] = this.y.at(g), m = this.y.map, i = m.near(x, y, 13); if (i >= 0) { const [u, v] = m.spot(i); g.root.position.x = 5000 + u; g.root.position.y = 2000 + v; } }
  reset() { for (const k in this.S.bars) this.S.bars[k].forEach(b => { b.position.copy(b.userData.at); b.rotation.set(0, 0, 0); b.visible = true; }); this.fall = {}; }
  tip(u) { this.tilt = mix(-TILT, TILT, u); this.S.saw.rotation.y = this.tilt; }
  fault(why) { const r = this.run; r.f++; r.fz = 1; this.C.sfx.thud(); this.say('+5 с', '#ff8a8a'); this.C.toast(why); }
  clean(t = 'Чисто!') { this.C.sfx.chime(); this.say(t, '#8fe36a', .8); }

  /* ---------- the board under the paws ---------- */
  high(s) {
    if (s > FR.a && s < FR.z) return AF.h * (1 - Math.abs(s - FR.top) / AF.L); if (s > SW.a && s < SW.z) { const q = (s - SW.mid) / Math.cos(this.tilt); return Math.max(0, SAW.h + 2.2 - q * Math.sin(this.tilt)); }
    if (s > BM.a && s < BM.z) { const d = Math.min(s - BM.a, BM.z - s); return d > DW.r ? DW.h : DW.h * d / DW.r; } return 0;
  }
  /* the dog at s of the way; j = 0..1 of a jump over j.h */
  pose(q, dt, o = {}) {
    const r = this.run, { g } = q, [x, y] = WAY.at(r.s), a = WAY.at(r.s - 5), b = WAY.at(r.s + 5), yaw = Math.atan2(b[1] - a[1], b[0] - a[0]), H = this.high(r.s), f = this.high(r.s + 9), h = this.high(r.s - 9), on = o.z == null && (H > 0 || f > 0 || h > 0); let z = o.z || 0, pt = o.pt || 0; if (on) { z = Math.max((f + h) / 2, H - 5.5); pt = Math.atan2(f - h, 18); }
    r.pt = mix(r.pt, pt, 1 - Math.exp(-dt * (o.z == null ? 14 : 18))); const side = o.side || 0; g.root.position.set(5000 + x - Math.sin(yaw) * side, 2000 + y + Math.cos(yaw) * side, z); g.yawTo = yaw; if (Math.abs(wrap(g.yaw - yaw)) > .02) g.yaw += wrap(yaw - g.yaw) * (1 - Math.exp(-dt * 12)); g.perch = on || z > 1 ? this : null; g.root.rotation.order = 'ZYX'; g.root.rotation.y = -r.pt; g.root.rotation.x = 0; g.speed = r.v;
  }
  jump(q, dt, J, side) { const r = this.run, u = cl((r.s - J.s) / J.l), { g } = q; if (u <= 0 || u >= 1) { g.air = 0; g.J = null; return false; } g.air = 1; const e = sm(cl((u - .1) / .8)); g.J = [mix(-7, -10, sm(u * 3)) * (1 - sm(u * 3 - 2)), mix(1, 4.6, Math.sin(u * PI)), mix(.9, 1.1, u), mix(6, 7, u), mix(5.6, 1.2, e), mix(-.6, .1, u), J.k === 'tire' ? .55 : 0]; this.pose(q, dt, { z: J.h * 4 * u * (1 - u) * (side ? .5 : 1), pt: (.5 - u) * .7, side }); return true; }
  knock(k) { const b = this.S.bars[k] && this.S.bars[k][this.S.bars[k].length - 1]; if (b) { this.fall[k] = { b, t: 0, z: b.position.z }; this.C.sfx.click(); } }

  /* ---------- every frame, called for the dog that runs ---------- */
  dog(q, dt) {
    const { y, C } = this, r = this.run, T = C.T(), { g } = q; if (!r || q.k !== r.k) { this.level(g); q.m = 'free'; return; } const d = DOGS[r.k]; if (document.body.classList.contains('panel')) { g.speed = 0; this.show(null); return; }      // the list of guests is open: the run waits
    const M_ = [C.me.x - 5000, C.me.y - 2000], pv = Math.hypot(C.me.vx, C.me.vy), [gx, gy] = y.at(g), far = Math.hypot(M_[0] - gx, M_[1] - gy); g.look = null;
    if (r.gl) return this.gliding(q, dt); if (r.ph === 'come') { this.show({ key: false, note: `${d.nom} іде на старт` }); r.w += dt; if (y.go(g, ...START, 104, dt, 5) || r.w > 14) { r.ph = 'set'; r.w = 0; g.speed = 0; g.root.position.set(5000 + START[0], 2000 + START[1], 0); g.yawTo = 0; } return; }
    if (r.ph === 'set') { g.speed = 0; g.yawTo = 0; if (g.state !== 'sit') g.set('sit'); r.w = this.down ? r.w + dt : 0; const need = 1.2; if (r.ready && !this.down) { r.ready = false; r.ph = 'go'; r.v = 0; r.w = 0; r.hit = 0; g.set('run'); C.sfx.bark(r.k === 'gsd' ? 1 : 1.25); this.say('Вперед!', '#8fe36a'); return; } if (r.had && !this.down && !r.ready) { r.had = false; C.toast('Зарано! Тримай, доки смужка не заповниться'); } r.had = this.down; r.ready = r.w > need; this.show({ fill: r.w / need, note: r.ready ? 'Відпускай!' : 'Стань біля арки й тримай: «Чекай…»' }); if (r.ready && !r.told) { r.told = 1; C.sfx.pop(); } if (!r.ready) r.told = 0; return; }
    if (r.ph === 'steal') return this.steal(q, dt, M_, far); if (r.ph === 'back') return this.back(q, dt);
    if (r.ph === 'end') { r.w += dt; g.speed = 0; if (r.w > .5 && g.state !== 'sit') g.set('sit'); g.yawTo = Math.atan2(M_[1] - gy, M_[0] - gx); if (r.w > 2.4) this.next(); return; }
    /* the course itself */
    r.t += dt; const s = r.s, near = far < 165 ? 1 : cl((215 - far) / 50); let v = d.run, ui = null, note = '', side = 0, still = false; if (near < .15) { r.late += dt; g.happy = T + .5; if (r.late > .5 && !r.lt) { r.lt = 1; C.toast(`${d.nom} чекає на тебе. Біжи поруч (Shift)`); } } else { r.late = 0; r.lt = 0; }
    /* jumps: the call has to come just before the dog leaves the ground */
    const n = JUMPS.findIndex(J => s < J.s + J.l); const J = JUMPS[n]; let flying = false; const PI_ = [0, 1, 2, 9][n];
    if (J && s >= J.from && s > (n ? JUMPS[n - 1].s + JUMPS[n - 1].l * .5 : 0)) {
      r.i = PI_; const W = this.easy ? 17 : 11, c = J.s - J.lead, w0 = J.s - 78 > J.from ? J.s - 78 : J.from, span = J.s - w0;
      if (s < J.s) { ui = { bar: [cl((c - W - w0) / span), cl((c + W - w0) / span), (s - w0) / span], note: J.k === 'tire' ? 'Біжи по жовтих крапках і клич на зеленому' : 'Клич «Гоп!», коли риска на зеленому' }; if (s < w0) ui = null; if (n === 1 || n === 3) v = Math.min(v, 66); if (n === 0) v = Math.min(v, 84);
        if (s >= w0 && !r.call && this.tapped()) { const ok = Math.abs(s - c) <= W, lane = J.k !== 'tire' || Math.abs(M_[1] - (K.tire[1] - LANE)) < (this.easy ? 30 : 19); r.call = ok && lane ? 1 : -1; if (ok && lane) { this.say('Гоп!', '#ffd034', .6); C.sfx.pop(); } else r.why = !ok ? s < c ? 'Зарано покликала' : 'Запізно покликала' : 'Збоку від лінії: собака оббігла шину'; } }
      else if (!r.mid && s > J.s + J.l * .42) { r.mid = 1; if (r.call === 1) this.clean(); else { if (J.k !== 'tire') this.knock(J.k); this.fault(r.why || 'Не почула «Гоп!»'); } r.why = ''; }
      const round = J.k === 'tire' && r.call !== 1 && s > J.s - 14; if (round) side = 35 * Math.sin(PI * cl((s - J.s + 14) / (J.l + 34)));
      if (s >= J.s) flying = round ? false : this.jump(q, dt, J);
    }
    if (n !== r.n) { r.n = n; r.call = 0; r.mid = 0; }
    if (!n || n > 0) { /* after the tire the dog that went round comes back to the line */ if (r.rd > 0 && s > JUMPS[2].s + JUMPS[2].l && s < JUMPS[2].s + JUMPS[2].l + 20) side = 35 * Math.sin(PI * cl((s - JUMPS[2].s + 14) / (JUMPS[2].l + 34))); if (side) r.rd = 1; }
    /* the tunnel */
    if (s > JUMPS[2].s + JUMPS[2].l && s < M.out + 4) { r.i = 3; const inn = s > M.in + 8 && s < M.out - 8; if (inn !== !g.root.visible) { g.root.visible = !inn; if (inn) C.sfx.swoosh(); } if (s > M.in) { v = d.tun; note = 'Біжи до виходу по блакитних крапках'; } if (s > M.out - 10 && !r.tn) { r.tn = 1; if (far < 120) { this.clean('Встигла!'); g.happy = T + 2; } else C.toast('Собака чекає на тебе біля виходу'); } if (note) ui = ui || { key: false, note }; }
    /* the A-frame: wait on the yellow */
    if (s > M.out + 4 && s < FR.z + 6) { r.i = 4; const zone = FR.z - 25; if (s > FR.a - 6) v = s < FR.top ? 58 : 40; if (s > FR.top - 14 && s < FR.z) { ui = { fill: r.hold / d.hold, note: s < zone ? 'Тримай: «Чекай…»' : r.ok5 ? 'Можна!' : 'Лапи на жовтому, тримай' }; if (s >= zone && !r.ok5 && !r.bad5) { if (this.down || this.easy && r.hold > 0) { still = true; r.hold += dt; if (r.hold >= d.hold) { r.ok5 = 1; this.clean(); } } else { r.bad5 = 1; this.fault('Зіскочила раніше за жовту зону'); } } } if (r.bad5) v = 78; }
    /* the weave poles: a tap for each */
    if (s > FR.z + 6 && s < M.weft + 10) { r.i = 5; if (s > M.weave - 30) v = 16.6 / d.beat * 1.08; if (s > M.weave - 14 && s < WP[7] + 14) { const half = (this.easy ? .5 : .46) * (WP[1] - WP[0]); let k = WP.findIndex((p, i) => r.wv[i] == null && s < p + half); if (this.easy) { WP.forEach((p, i) => { if (r.wv[i] == null && s > p) { r.wv[i] = 1; C.sfx.click(); } }); this.tapped(); } else { WP.forEach((p, i) => { if (r.wv[i] == null && s > p + half) { r.wv[i] = 0; if (r.wv.filter(v => v === 0).length < 4) this.fault(`Пропущена жердина ${i + 1}`); else C.sfx.click(); } }); if (k >= 0 && s > WP[k] - half && this.tapped()) { r.wv[k] = 1; C.sfx.pop(); } } ui = { key: !this.easy, dots: [8, k >= 0 && s > WP[k] - half ? k : -1, r.wv], note: this.easy ? 'Собака сама тримає ритм' : 'Тисни на кожній жердині, коли крапка жовта' }; } if (s > WP[7] + 12 && !r.wd) { r.wd = 1; if (!r.wv.includes(0)) this.clean(); } }
    if (s > M.weft + 10 && s < M.row) { r.i = 6; v = d.turn; }
    /* the seesaw: the board has to touch the snow */
    if (s > M.row - 1 && s < SW.z + 8) { r.i = 6; if (s > SW.a - 16) v = 34; if (s > SW.mid + 5) r.tp = Math.min(1, (r.tp || 0) + dt / .6); const touch = (r.tp || 0) >= 1; this.tip(sm(r.tp || 0)); if (touch && !r.tc) { r.tc = 1; C.sfx.thud(); } const wait = SW.mid + 23; if (s > SW.a) { if (!r.go7 && this.tapped() && s > SW.mid - 20) { r.go7 = 1; if (touch) { this.clean('Можна!'); } else { r.up7 = 1; this.fault('Дошка ще не торкнулася снігу'); } } ui = { key: s > SW.mid - 20 && !r.go7, note: touch ? 'Дошка на снігу: клич «Можна!»' : 'Чекай, поки дошка торкнеться снігу' }; } if (s >= wait && !r.go7) { still = true; if (touch && (r.tw = (r.tw || 0) + dt) > 4) r.go7 = 1; } if (r.go7) v = 60; }
    /* the dog walk: at the pace of the player */
    if (s > SW.z + 8 && s < BM.z + 4) { r.i = 7; if (r.tp) { r.tp = Math.max(0, r.tp - dt); this.tip(sm(r.tp)); } if (s > BM.a - 4) { const hi = this.easy ? 92 : 78; v = cl(pv, 26, 60); r.fast = pv > hi ? (r.fast || 0) + dt : 0; if (s > BM.a + 20 && s < BM.z - 20 && r.fast > .35 && !r.bad8) { r.bad8 = 1; this.fault('Зашвидко! Собака зіскочила'); } ui = { key: false, bar: [.16, .62, pv / 125], note: 'Іди поруч кроком, не біжи' }; if (r.bad8) { side = 17 * sm(r.js = Math.min(1, (r.js || 0) + dt / .35)); } if (s > BM.z - 4 && !r.bd) { r.bd = 1; if (!r.bad8) this.clean(); } } }
    /* the table: three seconds without a move */
    if (s > BM.z + 4 && s < TB.mid + 1 && !r.td) { r.i = 8; v = 62; if (s >= TB.mid - .5) { still = true; if (g.state !== 'sit') { g.set('sit'); g.root.position.z = TB.h; } const quiet = this.down && pv < 10; if (r.hold9 > .3 && !quiet) this.say('Спочатку!', '#ff8a8a', .8); r.hold9 = quiet ? (r.hold9 || 0) + dt : 0; ui = { fill: r.hold9 / d.sit, note: r.hold9 ? `Сидіти! ${Math.ceil(d.sit - r.hold9)}…` : 'Стій і тримай: «Сидіти!»' }; if (r.hold9 >= d.sit) { r.td = 1; r.w = .45; g.set('run'); this.clean(); r.hit = 0; if (r.k === 'pup' && !r.st && (this.force || Math.random() < .3)) { this.theft(q); return; } } } }
    if (r.td && r.w > 0) { r.w -= dt; still = true; r.i = 9; }
    r.v = still ? 0 : mix(r.v, v * near, 1 - Math.exp(-dt * (v * near < r.v ? 9 : 4))); if (r.v < 1.5) r.v = 0; r.s = Math.min(r.td ? WAY.len : TB.mid, s + r.v * dt); if (s < WP[7] + 20 || s > M.weft + 14) r.hit = r.hit && T - r.hit < .12 ? r.hit : 0;
    this.show(ui); if (!flying) { /* on and off the table and off the dog walk by a hop */ const o = { side }; const up = cl((r.s - TB.a + 16) / 26), dn = cl((r.s - TB.z + 6) / 20); if (r.s > TB.a - 16 && r.s < TB.z + 14 && !(J && r.s >= J.s)) { o.z = dn > 0 ? TB.h * (1 - dn * dn) : up < 1 ? TB.h * up + 13 * up * (1 - up) : TB.h; o.pt = up < 1 ? (.5 - up) * .6 : dn > 0 && dn < 1 ? -.3 : 0; g.air = (up > 0 && up < 1) || (dn > 0 && dn < 1) ? 1 : 0; g.J = null; } else { g.air = 0; if (r.bad8 && s < BM.z + 4) { const e = r.js || 0; o.z = this.high(r.s) * (1 - e * e); g.air = e < 1 ? 1 : 0; } } this.pose(q, dt, o); if (g.state === 'sit') g.root.rotation.y = 0; }
    if (r.s >= FIN) this.finish(q);
  }
  /* Beilis takes the top bar and runs away with it; the clock stands */
  theft(q) { const r = this.run; r.st = 1; q.g.set('run'); this.C.toast(`${DOG.nom} щось задумала…`); this.glide(q, [K.last[0] - 21, K.last[1], 0], .8, () => this.grab(q)); }
  /* from here to there in a straight line, down from the table by a hop */
  glide(q, to, d, then) { const p = q.g.root.position; this.run.gl = { a: [p.x - 5000, p.y - 2000, p.z], b: to, t: 0, d, then }; }
  gliding(q, dt) { const r = this.run, { g } = q, G = r.gl, { a, b } = G; G.t += dt; const u = cl(G.t / G.d), x = mix(a[0], b[0], u), y = mix(a[1], b[1], u), z = mix(a[2], b[2], u * u) + (a[2] > 3 ? 14 * u * (1 - u) : 0); g.root.position.set(5000 + x, 2000 + y, z); g.air = z > 1.5 ? 1 : 0; g.J = null; g.perch = z > 1.5 ? this : null; g.root.rotation.y = 0; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 2) g.yawTo = Math.atan2(b[1] - a[1], b[0] - a[0]); g.speed = 40; this.show(null); if (u >= 1) { r.gl = null; g.air = 0; g.perch = null; G.then(); } }
  grab(q) { const r = this.run, { g } = q, { C } = this; r.ph = 'steal'; r.w = 0; r.zz = 0; this.level(g); g.mouth = true; const b = this.bar = this.S.bars.last[0]; b.position.set(0, 0, -50); this.say('Дожени!', '#ffd034', 1.6); C.toast(`${DOG.nom} вкрала планку! Час стоїть, поки доганяєш`); C.sfx.bark(1.25); r.to = this.spot(...this.y.at(g)); }
  spot(x, y) { let b = [60, -520], bd = -1; for (let i = 0; i < 14; i++) { const p = this.y.spotNear(x, y, 190), m = this.C.me, d = Math.hypot(p[0] - m.x + 5000, p[1] - m.y + 2000); if (d > bd) { bd = d; b = p; } } return b; }
  steal(q, dt, M_, far) {
    const { y, C } = this, r = this.run, { g } = q; r.w += dt; g.mouth = true; const tired = r.w > 9; if (r.zz > 0) { r.zz -= dt; g.speed = 0; g.bowT = C.T() + .2; if (far < 44 && r.zz < .3 && !tired) r.zz = 0; } else if (y.go(g, ...r.to, tired ? 46 : 90, dt, 6)) { r.zz = tired ? 6 : 1.5; r.to = this.spot(...y.at(g)); }
    { const h = g.S[g.shown || g.state].h; h.updateWorldMatrix(true, false); const p = h.localToWorld(V(g.S.run.d.head[3] * (.8 + g.o.muzzle * .55), 0, -g.S.run.d.head[3] * .55)); this.bar.position.set(p.x - 5000, p.y - 2000, p.z); this.bar.rotation.z = g.yaw; }
    const can = far < 40 && r.w > 1.5; this.show({ key: can, note: can ? 'Забрати планку' : 'Дожени Бейліс' }); if (can && this.tapped()) { g.mouth = false; this.bar.position.copy(this.bar.userData.at); this.bar.rotation.set(0, 0, 0); C.sfx.pop(); this.say('Є!', '#8fe36a'); C.say('Teresa', `${DOG.nick}! Ну ти й хитра 😄`); g.happy = C.T() + 3; r.ph = 'back'; r.w = 0; } if (!can) r.hit = 0;
  }
  back(q, dt) { const r = this.run, { g } = q; r.w += dt; this.show({ key: false, note: 'Назад на трасу: останній барʼєр' }); if (this.y.go(g, K.table[0] + 34, K.table[1] + 36, 90, dt, 6) || r.w > 8) this.glide(q, [K.table[0] + 22, K.table[1], 0], .7, () => { g.yawTo = 0; r.s = TB.z + 4; r.v = 0; r.ph = 'go'; r.w = .5; r.hit = 0; r.call = 0; r.mid = 0; }); }
  finish(q) {
    const { C } = this, r = this.run, { g } = q, T = C.T(); this.level(g); g.happy = T + 5; g.hop = 1; r.ph = 'end'; r.w = 0; this.show(null); C.sfx.bark(r.k === 'gsd' ? 1 : 1.25); C.sfx.chime(); q.p.setPose('party', ''); this.party = [q.p, T + 3]; C.say(DOGS[r.k].n, pick(DOGS[r.k].praise));
    for (let i = 0; i < 26; i++) C.after(i * .04, () => C.FX.add(pick(['🎉', '✨', '🎊', '⭐']), V(5000 + 256 + (Math.random() - .5) * 26, 2000 + K.last[1] + (Math.random() - .5) * 56, 48 + Math.random() * 12), { size: 3 + Math.random() * 2, v: V((Math.random() - .5) * 26, (Math.random() - .5) * 26, -9 - Math.random() * 8) }));
    const t = r.t + r.f * FAULT; if (r.left.length) { this.say(clock(t), '#ffd034', 2.2); C.toast(`Тепер ${DOGS[r.left[0]].nom}. Повертайся до червоної арки, час стоїть`); return; }
    const k = (this.easy ? 'e' : 'n') + r.mode, old = this.best[k], rec = !old || t < old; if (rec) { this.best[k] = t; this.save(); } this.paint(); this.last = t; this.say((rec && old ? 'Рекорд! ' : 'Фініш! ') + clock(t), rec ? '#8fe36a' : '#ffd034', 3); C.toast(r.f ? `Помилок: ${r.f}. Чистий час ${clock(r.t)}` : 'Без жодної помилки! 🏆');
  }
  next() { const r = this.run; if (r.left.length) { this.lead(r.left.shift()); return; } this.stop(); }
  tick(dt) {
    const T = this.C.T(); if (this.wordT && T > this.wordT) { this.wordT = 0; this.word.classList.add('hide'); } if (this.party && T > this.party[1]) { this.party[0].setPose('rest', ''); this.party = null; }
    for (const k in this.fall) { const f = this.fall[k]; if (f.t >= 1) continue; f.t = Math.min(1, f.t + dt / .38); f.b.position.z = mix(f.z, 1.1, f.t * f.t); f.b.position.x = f.b.userData.at.x + (k === 'x' ? 0 : 9 * f.t); f.b.rotation.z = .16 * f.t; if (f.t >= 1) this.C.noise2(.08, .14, 'bandpass', 900, 1.2); }
    const r = this.run; if (r) { const q = this.y.pairs[r.k], m = this.C.me, x = m.x - 5000, y = m.y - 2000; if (!q || (r.left.length && !this.y.pairs[r.left[0]])) this.stop('Траса зачекає 🐾'); else if (y > F.y1 + 60) this.stop('Ти пішла з майданчика, траса зачекає 🐾'); } this.board();
  }
  /* the player has left the yard */
  gone() { this.stop(); this.down = false; this.word.classList.add('hide'); this.show(null); this.board(); }
}
