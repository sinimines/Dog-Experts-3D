/* The racing cabinet for two (server/PROTOCOL.md, "Перегони PawChamp"): the invitation, the way to the second seat, the other car, the result, the board of the evening.
   arcade.js knows it as MP.kart and drives as ever; `arcade.duel` is this object while a race of two is on. */
import { EVERYONE } from '../guests.js';
import { LEN, LAPS, LIMIT, EDGE, newCar, clock } from '../arcade-race.js';
import { newPerson, label } from './players.js';
const SEND = 100, SEAT = [-254.5, -272.5], NONE = { ph: 'idle', on: [], no: [], fin: [], out: [] }, cl = (v, a, b) => Math.max(a, Math.min(b, v)), nickOfName = n => (EVERYONE.find(a => a.name === n) || {}).nick || n;
const gap = d => { const r = (d % LEN + LEN) % LEN; return r > LEN / 2 ? r - LEN : r; };
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), $ = q => document.querySelector(q);

export class Kart {
  constructor(net, ui, players) { Object.assign(this, { net, ui, players, me: null, k: NONE, top: null, can: false, riv: null, html: '', sent: 0, late: null }); }
  ready(G) { this.G = G; this.C = G.C; this.A = G.C.arcade; this.A.board(); }
  /* ---------- who ---------- */
  get here() { return !!this.me && this.net.state !== 'off'; }
  get now() { return this.net.now(); }
  nick(pid) { return pid === this.net.you ? this.me?.nick : this.players.all.get(pid)?.nick || 'Гість'; }
  mine(k = this.k) { return k.on.includes(this.net.you); }
  driver() { return this.here ? { key: this.me.who.name || this.me.nick, mk: () => newPerson(this.me.who) } : null; }
  board() { return this.here && this.top ? this.top.map(([n, ms]) => [n, ms / 1000]) : null; }
  toast(t) { this.G && this.C.toast(t); }
  /* ---------- from the server ---------- */
  hello(m) { this.can = !!m.kart; this.setTop(m.ktop || null); this.set(m.kart || NONE); if (this.late) { this.net.send({ t: this.k.ph === 'race' && this.k.at === this.late.at && this.mine() ? 'kfin' : 'ktime', ms: this.late.ms }); this.late = null; } }
  setTop(t) { this.top = t; if (this.A) this.A.board(); }
  set(k) {
    const was = this.k, you = this.net.you, { A } = this; this.k = k; if (k.ph === 'end' && k.at === this.at) this.ended = k; if (!A) return;
    if (was.ph === 'ask' && k.ph !== 'ask') { const by = was.by === you;
      if (k.ph === 'race' && !this.mine(k)) this.toast(`${this.nick(k.on[0])} і ${this.nick(k.on[1])} вже за кермом 🏁`);
      else if (k.ph === 'idle' && by && k.why !== 'off') this.toast(k.why === 'no' ? 'Зараз ніхто не може. Спробуй трохи згодом' : 'Ніхто не відповів. Можна покликати ще раз'); }
    if (k.ph === 'ask' && was.ph === 'ask' && k.by === you) for (const pid of k.no) if (!was.no.includes(pid)) this.toast(`${this.nick(pid)}: не зараз`);
    if (k.ph === 'race') {
      if (this.mine(k)) { if (k.at !== this.at) { if (this.now < k.at + 1500) this.begin(k); else this.net.send({ t: 'koff' }); } }          // a race this page knows nothing of: it was opened anew
      else { this.drop(); if (A.busy) { this.toast(`Місця потрібні для гонки: ${this.nick(k.on[0])} і ${this.nick(k.on[1])}`); A.stand(); } }
    }
    if (A.duel) {
      if (k.ph === 'idle' && (k.why || !this.started)) { if (this.started) this.lost = true; else { this.drop(); this.toast(k.pid && k.pid !== you ? 'Гонку скасовано: друга машинка вийшла' : 'Гонку скасовано'); if (A.busy && A.s !== 'in') A.toMenu(); } }
      if (k.at === this.at) {
        const f = k.fin.find(q => q.pid === this.riv.pid); if (f && !this.riv.done) { this.riv.done = 1; this.riv.end = this.now; if (!this.over) A.big(`${this.riv.nick}: фініш!`, 1.6, '#ffffff'); }
        if (k.out.includes(this.riv.pid) && !this.riv.gone) { this.riv.gone = true; if (!this.over) this.toast(`${this.riv.nick}: вихід із гонки. Твій час іде далі`); }
      }
    }
    this.draw();
  }
  /* where the other car was a moment ago and how fast: tick() carries it on from there */
  pos(m) { const r = this.riv; if (r && m.pid === r.pid) { r.s0 = m.s; r.at = m.at; } }
  /* ---------- the invitation ---------- */
  ask() { if (!this.can) return this.toast('Гра разом ще оновлюється, спробуй пізніше'); if (!this.others) return this.toast('Поки що тут лише ти. Надішли друзям посилання'); if (this.net.state !== 'in') return this.toast('Чекаємо на зв’язок…'); this.C.sfx.click(); this.net.send({ t: 'kask' }); }
  get others() { return this.players.all.size; }
  invited() { const { k } = this; return this.here && this.net.state === 'in' && k.ph === 'ask' && k.by !== this.net.you && !k.no.includes(this.net.you) && this.now < k.until && this.C.playing(); }
  /* why one can't sit down at once */
  held() { const { C, A } = this, { me } = C; return this.G.cellar() || me.hop || C.slot.cam > 0 || C.floors.lift.inside() && me.ride || A.shut && A.s !== 'in' ? 'Ще секунду, зараз не можна відійти' : C.st.power < .5 ? 'Без струму не працює 🔦' : ''; }
  answer(yes) { if (!this.invited()) return; if (yes) { const w = this.held(); if (w) return this.toast(w); } this.C.sfx.click(); this.net.send({ t: yes ? 'kyes' : 'kno' }); }
  /* Y and N, wherever one is */
  yes(c) { if (c !== 'KeyY' && c !== 'KeyN' || !this.G || !this.invited()) return false; this.answer(c === 'KeyY'); return true; }
  /* ---------- the seats ---------- */
  taken(i) { return this.players.sits({ x: 302, y: SEAT[i] }); }
  seat() {
    const { k, A } = this; if (!this.here) return 0;
    if (A.duel) { const q = this.riv && this.players.all.get(this.riv.pid), s = q && q.s; return this.mate ? s && s[4] === 1 && Math.abs(s[0] - 302) < 12 && Math.abs(s[1] - SEAT[1]) < 9 ? 0 : 1 : this.taken(0) ? 1 : 0; }
    if (k.ph === 'race') { this.toast(`Зараз їдуть ${this.nick(k.on[0])} і ${this.nick(k.on[1])}`); return -1; }
    const i = [0, 1].find(q => !this.taken(q)); if (i == null) { this.toast('Обидва місця зайняті'); return -1; } return i;
  }
  /* ---------- the race ---------- */
  begin(k) {
    const { A, C } = this, you = this.net.you, pid = k.on.find(q => q !== you), q = this.players.all.get(pid); if (!q || !C.playing()) { this.net.send({ t: 'koff' }); return; }
    this.at = k.at; this.started = this.lost = this.over = false; this.ended = null; this.mate = k.on[1] === you; this.late = null; this.paint = this.mate ? 'blue' : 'red'; this.other = this.mate ? 'red' : 'blue';
    this.riv = Object.assign(newCar(this.mate ? 38 : -38), { pid, nick: q.nick, who: q.who, st: 0 }); A.duel = this; C.tone(660, .12, 'triangle', .1); C.tone(990, .2, 'triangle', .1, .12);
    if (A.s === 'in') return; if (A.busy) return A.start();
    /* from anywhere in the house, the roof or the yard */
    $('#fade').classList.add('on'); C.me.hop = 1; C.after(.45, () => {
      C.me.hop = 0; if (!C.playing() || A.duel !== this) { $('#fade').classList.remove('on'); return; }
      const { me } = C; if (document.body.classList.contains('panel')) C.guests.close(); if (me.on) { const o = me.on; me.on = null; o.leave(); } me.seat = me.ride = null; C.jump.reset(); if (C.floors.yard.on()) C.floors.yard.gone(true, true);
      me.up = 0; C.to({ x: 262, y: SEAT[0], yaw: -Math.PI / 2, pitch: -.12 }); A.sit(); if (!A.busy) { this.quit(); $('#fade').classList.remove('on'); return; } const s = me.seat; Object.assign(me, { x: s.x, y: s.y, z: s.z }); A.t = .8; A.shut = true;
    });
  }
  /* both cars on the line (arcade.line) */
  line() { const { A, riv } = this, c = A.cars[this.other]; c.visible = c.sh.visible = true; if (!this.lost) { A.driver(c, riv.who.name || riv.nick, () => newPerson(riv.who)); c.who.setPose('rest', 'sit'); } if (this.tag) this.tag.removeFromParent(); this.tag = label(riv.nick); c.add(this.tag); this.tag.position.set(0, 0, 58); }
  /* how much time to drive now: the clock of the race is the clock of the server, for both the same */
  dt(m) { this.started = true; return Math.max(0, (this.now - this.at) / 1000 - m.t); }
  wait() { return 2.7 - (this.at - this.now) / 1000; }
  touch() { const r = this.riv; return r && !r.done && !r.gone && r.s0 ? r : null; }
  /* my car is over the line, or the time is over */
  fin(t, ok) {
    const ms = Math.round(t * 1000), { A } = this; if (!A.duel) { if (ok && this.here && !this.net.send({ t: 'ktime', ms })) this.late = { ms, at: -1 }; return; }
    this.over = true; if (!t) this.net.send({ t: 'koff' }); else { this.ms = ms; const live = this.k.ph === 'race' && this.k.at === this.at && !this.k.out.includes(this.net.you); if (this.net.state !== 'in' || !this.net.send({ t: live ? 'kfin' : 'ktime', ms })) this.late = { ms, at: this.at }; }
  }
  /* leaves the race: the menu, standing up, the way out of the game */
  quit() { if (!this.A.duel) return; if (!this.over && this.net.state === 'in') this.net.send({ t: 'koff' }); this.drop(); }
  drop() { const { A } = this; if (!A || !A.duel) return; A.duel = null; if (this.tag) { this.tag.removeFromParent(); this.tag.material.map.dispose(); this.tag.material.dispose(); this.tag = null; } if (A.cars) { const c = A.cars[this.other]; c.visible = c.sh.visible = false; } this.html = ''; }
  /* the player is on the porch again or has lost the room */
  back() { if (this.A) { this.quit(); } this.k = NONE; this.top = null; this.late = null; this.at = 0; if (this.A) this.A.board(); this.ui.invite(null); }
  /* ---------- every frame ---------- */
  tick(dt) {
    const { A, C, k } = this; if (!A) return; const inv = this.invited(); if (inv && this.rang !== k.until) { this.rang = k.until; for (const [f, d] of [[784, 0], [988, .13], [1319, .26]]) C.tone(f, .22, 'triangle', .11, d); }
    this.ui.invite(inv ? { nick: this.nick(k.by), left: (k.until - this.now) / 1000, all: 20 } : null); if (A.s === 'menu' || A.s === 'result') this.draw();
    if (!A.duel || !A.out || !this.riv) return; const r = this.riv, c = A.cars[this.other], m = A.me, now = this.now;
    if (r.s0) {
      const [s, w, h, z, v, nt, st] = r.s0, age = cl((now - r.at) / 1000, 0, 1), to = s + v * age, e = to - r.s; r.v = v; r.st = st; r.nt = age < 1 ? nt : 0; r.s = Math.abs(e) > 260 ? to : r.s + v * dt * (age < 1 ? 1 : 0) + (e - v * dt * (age < 1 ? 1 : 0)) * (1 - Math.exp(-dt * 7));
      const u = 1 - Math.exp(-dt * 11); r.w += (w - r.w) * u; r.h += (h / 100 - r.h) * u; r.vz = (z - r.z) * 11; r.z += (z - r.z) * (1 - Math.exp(-dt * 20)); r.air = r.z > 3;
    }
    /* the line is always a little late, so the picture sees to it that the two bodies never stand in each other: aside, or behind if the snow is too near */
    let dw = 0, ds = 0; { const [e, b] = [gap(r.s - m.s), r.w - m.w]; if (Math.abs(e) < 98 && Math.abs(b) < 55 && Math.abs(r.z - m.z) < 22) { const sd = Math.sign(b) || (this.mate ? 1 : -1), w = [m.w + sd * 56, m.w - sd * 56].find(q => Math.abs(q) <= EDGE + 3 && (q === m.w + sd * 56 || Math.abs(e) > 84 || A.s !== 'race')); if (w != null) dw = w - r.w; else ds = (Math.sign(e) || -1) * 101 - e; } }
    const q = 1 - Math.exp(-dt * 30); r.dw = (r.dw || 0) + (dw - (r.dw || 0)) * q; r.ds = (r.ds || 0) + (ds - (r.ds || 0)) * q;
    const on = !r.gone && !this.lost && !(r.end && now - r.end > 5000 && A.s === 'race'); c.visible = c.sh.visible = on; if (on) { A.pose(c, { ...r, s: r.s + r.ds, w: r.w + r.dw }, r.st, dt); if (this.tag) this.tag.scale.set(64, 12, 1).multiplyScalar(cl(c.position.distanceTo(A.cp) / 230, .75, 5)); }
    if ((A.s === 'race' || A.s === 'over') && now - this.sent > SEND) { this.sent = now; const R = q => Math.round(q); this.net.send({ t: 'k', s: [R(m.s), R(m.w), R(m.h * 100), R(m.z), R(m.v), m.nt > 0 ? 1 : 0, A.k.steer] }); }
  }
  /* the second line under the lap, and the other dot of the small map */
  place() { const r = this.riv; if (r.gone || this.lost) return 'Друга машинка вийшла'; return r.done || r.s > this.A.me.s ? '2 місце з 2' : '1 місце з 2'; }
  dot(x) { const r = this.riv; if (!r.gone && !r.done && !this.lost) this.A.dot(x, 380, 224, r.s, 0, this.other === 'red' ? '#ff5a68' : '#5fb0ff', 11); }
  /* ---------- the panel of the machine ---------- */
  key(c) {
    if (!this.here) return false; const { A, k } = this, E = c === 'KeyE' || c === 'Enter' || c === 'NumpadEnter';
    if (A.s === 'menu') { if (this.asking) { if (c === 'KeyF' || c === 'Escape') this.do('calm'); return true; } if (E) { if (this.others && this.can && k.ph !== 'race') this.do('ask'); else A.do('go'); return true; } if (c === 'KeyR') { A.do('go'); return true; } }
    if (A.s === 'result' && A.duel && E) { this.do('ask'); return true; }
    return false;
  }
  get asking() { return this.k.ph === 'ask' && this.k.by === this.net.you; }
  do(a) {
    const { A } = this; if (!this.here || A.shut) return false;
    if (a === 'ask' || A.s === 'result' && A.duel && a === 'go') { if (this.k.ph === 'ask' && !this.asking) this.answer(true); else if (this.k.ph !== 'race') { if (A.s === 'result') A.toMenu(); this.ask(); } return true; }
    if (a === 'calm') { this.net.send({ t: 'koff' }); return true; }
    return false;
  }
  row(p, n, t, me) { return `<div class="r${me ? ' me' : ''}"><span>${p}</span><span>${esc(n)}</span><span>${t}</span></div>`; }
  tops() { const L = this.board() || [], mine = this.driver()?.key; return L.length ? `<div class="t">Найшвидші цього вечора</div><div class="g">${L.map(([n, t], i) => this.row(i + 1, nickOfName(n), clock(t), n === mine)).join('')}</div>` : ''; }
  /* true = the panel is ours; called often, writes only what changed */
  draw() {
    const { A, k } = this; if (!A || !this.here) return false; let h = '';
    if (A.s === 'menu' && !A.duel) {
      const D = A.data, b = D.best[this.driver().key];
      if (this.asking) h = `<h2>Кличемо друзів</h2><p>Запрошення бачать усі, хто зараз у грі. Хто перший погодиться, той сяде поруч.</p><div class="t" style="margin-top:0">Чекаємо ще ${Math.max(0, Math.ceil((k.until - this.now) / 1000))} с</div><div class="g"><button type="button" data-a="calm"><kbd>F</kbd>Скасувати</button></div>`;
      else {
        const ask = this.can && k.ph !== 'race', why = !this.can ? 'Гонка вдвох ще оновлюється.' : k.ph === 'race' ? `Зараз їдуть ${esc(this.nick(k.on[0]))} і ${esc(this.nick(k.on[1]))}.` : this.others ? '' : 'Поки що тут лише ти. Надішли друзям посилання на кімнату, і зможете їхати вдвох.', duo = ask && this.others;
        h = `<h2>PawChamp</h2><p>2 кола нашим селом, час на все 1:30. Хто встигає і приїздить першим, той виграє. Кермуєш на кожному повороті: сама машинка не звертає. Кісточки наповнюють нітро.</p>${why ? `<p>${why}</p>` : ''}<div class="g">${duo ? '<button type="button" class="y" data-a="ask"><kbd>E</kbd>Покликати друга</button>' : ''}<button type="button" data-a="go"${duo ? '' : ' class="y"'}><kbd>${duo ? 'R' : 'E'}</kbd>Поїхати наодинці</button></div><div class="t">${b ? `Твій рекорд: ${clock(b)}. Наодинці його привид їде поруч.` : 'Машинка для гонки наодинці'}</div><div class="g two"><button type="button" data-a="red" aria-pressed="${D.paint === 'red'}"><span class="c" style="background:#e2343f"></span>Червона</button><button type="button" data-a="blue" aria-pressed="${D.paint === 'blue'}"><span class="c" style="background:#2f86e0"></span>Синя</button></div>${this.tops()}<div class="g" style="margin-top:12px"><button type="button" data-a="stand"><kbd>F</kbd>Встати з-за керма</button></div>`;
      }
    } else if (A.s === 'result' && A.duel) h = this.result(); else return false;
    if (h !== this.html || !$('#arq').innerHTML) { this.html = h; A.panel(h); } return true;
  }
  result() {
    const { k, riv, A } = this, you = this.net.you, end = this.ended, my = this.ms, val = ms => ms == null ? 'без фінішу' : clock(ms / 1000) + (ms > LIMIT * 1000 ? ', запізно' : '');
    if (!A.res.t) this.ms = null; const mine = A.res.t ? my : null;
    if (!end && !riv.gone && !this.lost) { const left = Math.max(0, Math.ceil(LIMIT - (this.now - this.at) / 1000)); return `<h2>${mine != null && mine <= LIMIT * 1000 ? 'Фініш!' : 'Час вийшов'}</h2><p>${mine != null ? `Твій час ${clock(mine / 1000)}. ` : ''}${riv.done ? 'Рахуємо результат…' : `${esc(riv.nick)} ще в дорозі, коло ${cl(Math.floor(riv.s / LEN) + 1, 1, LAPS)} з ${LAPS}.${left ? ` До кінця часу ${left} с.` : ''}`}</p><div class="g"><button type="button" data-a="stand"><kbd>F</kbd>Встати з-за керма</button></div>`; }
    const res = end ? end.res : [{ pid: you, ms: mine }, { pid: riv.pid, ms: k.fin.find(q => q.pid === riv.pid)?.ms ?? null }], win = end ? end.win : mine != null && mine <= LIMIT * 1000 ? you : 0, n = pid => pid === you ? this.me.nick : riv.nick;
    const gap = res[1].ms != null ? ` Різниця ${((res[1].ms - res[0].ms) / 1000).toFixed(1).replace('.', ',')} с.` : '', head = win === you ? 'Перемога!' : win ? `Перемога: ${esc(n(win))}` : 'Ніхто не встиг', text = win === you ? (res[1].ms == null ? `Твій час ${clock(mine / 1000)}.` : `Перше місце за тобою.${gap}`) : win ? (mine != null && mine <= LIMIT * 1000 ? `Час вчасний, але друга машинка швидша.${gap}` : 'Цього разу час вийшов раніше за фініш.') : 'На трасу є 1:30. Збирайте кісточки, нітро дуже допомагає.';
    return `<h2>${head}</h2><p>${text}</p><div class="g">${res.map((r, i) => this.row(r.ms == null ? '–' : i + 1, n(r.pid), val(r.ms), r.pid === you)).join('')}</div>${this.tops()}<div class="g" style="margin-top:16px"><button type="button" class="y" data-a="ask"><kbd>E</kbd>${k.ph === 'ask' && k.by !== you ? 'Їду ще раз!' : 'Ще раз удвох'}</button><button type="button" data-a="menu">До меню автомата</button><button type="button" data-a="stand"><kbd>F</kbd>Встати з-за керма</button></div>`;
  }
}

