/* Everything of the game together that is plain page: who to be, the list of players, quick phrases, the race and its result.
   No three.js and no network here: data comes in as arguments, choices go out through callbacks. Styles are in razom.css.
   list(), race() and result() may be called every frame: the page is touched only when the data changed. */
import { randomWho, newSeed } from './names.js';

export const PHRASES = ['Привіт!', 'На дах!', 'Ще раз?', 'Ха-ха', 'Обіймаю', 'Я зараз'];
const ICON = ['👋', '🌙', '🏁', '😂', '❤️', '⏳'], MEDAL = ['🥇', '🥈', '🥉'], STORE = 'dx_who', MAX = 8;

/* el('button.x.y', {type:'button'}, 'text', child…) */
const el = (spec, attrs, ...kids) => {
  const [tag, ...cls] = spec.split('.'), e = document.createElement(tag || 'div');
  if (cls.length) e.className = cls.join(' ');
  for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
  e.append(...kids.filter(k => k != null && k !== false));
  return e;
};
const btn = (spec, attrs, ...kids) => el(spec, { type: 'button', ...attrs }, ...kids);
const text = (e, s) => { if (e.textContent !== s) e.textContent = s; };
const show = (e, on) => e.classList.toggle('hide', !on);
const clock = ms => { if (ms == null) return '—'; const t = Math.floor(ms / 100), s = Math.floor(t / 10) % 60; return `${Math.floor(t / 600)}:${String(s).padStart(2, '0')}.${t % 10}`; };
/* a mouse or finger click gives the keys back to the game; a button pressed from the keyboard keeps the focus */
const drop = e => { if (e.detail > 0) e.currentTarget.blur(); };

export class UI {
  constructor({ people = [], onPick = () => {}, onSay = () => {}, onSolo = () => {}, onAnswer = () => {}, portrait = () => Promise.resolve(null) } = {}) {
    Object.assign(this, { people, onPick, onSay, onSolo, onAnswer, portrait });
    this.isReady = false; this.room = { taken: [], n: 0, full: false, state: 'connecting', link: '' };
    this.tab = 'me'; this.name = null; this.seed = null; this.load();
    if (this.seed == null) this.seed = newSeed();
    this.pics = new Map(); this.queue = []; this.busy = false; this.keys = {};
    this.buildPick(); this.buildGame();
    this.drawPick();
  }

  /* ---------- the last choice ---------- */
  load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE)); if (!s) return;
      if (s.tab === 'rnd') this.tab = 'rnd';
      if (this.people.some(p => p.name === s.name)) this.name = s.name;
      if (Number.isInteger(s.rnd) && s.rnd >= 0) this.seed = s.rnd;
    } catch { /* private mode or file:// without storage */ }
  }
  save() { try { localStorage.setItem(STORE, JSON.stringify({ tab: this.tab, name: this.name, rnd: this.seed })); } catch { /* no storage */ } }

  /* ---------- "Who will you be?" ---------- */
  buildPick() {
    const start = this.start = document.getElementById('start');
    start.classList.add('mp');
    this.count = el('p.mp-count', { 'aria-live': 'polite' });
    const tab = (id, label) => { const b = btn('button.mp-tab', { role: 'tab', id: 'mp-t-' + id, 'aria-controls': 'mp-p-' + id }, label); b.onclick = () => { this.tab = id; this.save(); this.drawPick(); }; return b; };
    this.tabs = { me: tab('me', 'Собою'), rnd: tab('rnd', 'Випадковим чоловічком') };

    this.cards = new Map();
    const grid = el('div.mp-grid', { role: 'tabpanel', id: 'mp-p-me', 'aria-labelledby': 'mp-t-me' });
    for (const p of this.people) {
      const pic = this.picture(p.nick || p.name, p.color), note = el('small'), b = btn('button.mp-who', {}, pic.box, el('span', null, p.nick || p.name), note);
      b.onclick = () => { this.name = p.name; this.save(); this.drawPick(); };
      this.cards.set(p.name, { b, note, pic }); grid.append(b);
    }
    this.face = this.picture('?', '#4a3580'); this.faceName = el('b', { 'aria-live': 'polite' });
    const again = btn('button.mp-soft', {}, '🎲 Інший'); again.onclick = () => { this.seed = newSeed(); this.save(); this.drawPick(); };
    const dice = el('div.mp-rnd', { role: 'tabpanel', id: 'mp-p-rnd', 'aria-labelledby': 'mp-t-rnd' }, this.face.box, this.faceName, again);
    this.panels = { me: grid, rnd: dice };

    this.msg = el('div.mp-msg', { role: 'status' }, el('b'), el('span'));
    this.tablist = el('div.mp-tabs', { role: 'tablist' }, this.tabs.me, this.tabs.rnd);
    this.solo = btn('button.mp-soft.mp-solo', {}, 'Грати наодинці'); this.solo.onclick = () => this.onSolo(this.who());
    this.copy = btn('button.mp-soft.mp-copy', {}, '🔗 Скопіювати посилання'); this.copy.onclick = () => this.copyLink();
    this.enter = btn('button.mp-enter'); this.enter.onclick = () => { const w = this.who(); if (w && this.canEnter()) this.onPick(w); };
    this.linkBox = el('input.mp-link.hide', { readonly: '', 'aria-label': 'Посилання на кімнату' });
    this.pick = el('div.mp-card', { id: 'mp-pick' },
      el('div.mp-head', null, el('h2', null, 'Ким ти будеш?'), this.count),
      this.tablist, this.msg, grid, dice, this.linkBox,
      el('div.mp-foot', null, this.solo, this.copy, this.enter));
    start.append(this.pick);
  }

  /* a round-cornered portrait with the first letter until the picture arrives */
  picture(label, color) {
    const img = el('img', { alt: '' }), letter = el('i', null, label.slice(0, 1)), box = el('span.mp-pic', null, letter, img);
    if (color) box.style.backgroundColor = color;
    img.hidden = true;
    return { box, img, letter, key: null };
  }

  /* portraits are drawn one after another, so that a list of 27 does not freeze the frame */
  want(pic, who, key) {
    if (pic.key !== key) { pic.key = key; pic.img.hidden = true; pic.letter.hidden = false; }
    const have = this.pics.get(key);
    if (have) { if (pic.img.hidden) { pic.img.src = have; pic.img.hidden = false; pic.letter.hidden = true; } return; }
    if (!this.queue.some(q => q.key === key)) this.queue.push({ pic, who, key });
    this.develop();
  }
  async develop() {
    if (this.busy) return; this.busy = true;
    while (this.queue.length) {
      const q = this.queue.shift(); if (q.pic.key !== q.key) continue;
      let url = null;
      try { url = await this.portrait(q.who); } catch { url = null; }
      if (url) { this.pics.set(q.key, url); this.want(q.pic, q.who, q.key); }      // no picture yet: ready() asks again
      await new Promise(r => setTimeout(r, 0));
    }
    this.busy = false;
  }

  who() {
    if (this.tab === 'rnd') return { rnd: this.seed, nick: randomWho(this.seed).nick };
    return this.name ? { name: this.name } : null;
  }
  canEnter() {
    const { state, full, taken } = this.room;
    return this.isReady && state === 'room' && !full && !!this.who() && !(this.tab === 'me' && taken.includes(this.name));
  }

  drawPick() {
    const { taken, n, full, state, link } = this.room, off = state === 'off', closed = off || full;
    text(this.count, closed ? '' : state === 'connecting' ? 'З’єднуємось…' : n ? `У кімнаті вже ${n} з ${MAX}` : 'Ти перший у кімнаті');
    this.pick.classList.toggle('mp-closed', closed);
    this.msg.hidden = !closed;
    text(this.msg.firstChild, off ? 'Гра разом зараз недоступна' : 'Кімната повна');
    text(this.msg.lastChild, off ? 'Будинок відчинений: заходь і грай без друзів.' : `Тут уже ${MAX} з ${MAX}. Можна зайти наодинці.`);
    this.tablist.hidden = closed;
    for (const id of ['me', 'rnd']) { const on = id === this.tab; this.tabs[id].setAttribute('aria-selected', on); this.panels[id].hidden = closed || !on; }
    for (const [name, c] of this.cards) {
      const busy = taken.includes(name);
      c.b.disabled = busy; c.b.setAttribute('aria-pressed', name === this.name && !busy);
      text(c.note, busy ? 'уже в грі' : '');
      if (!closed) this.want(c.pic, { name }, 'n:' + name);
    }
    const nick = randomWho(this.seed).nick;
    text(this.faceName, nick);
    if (!closed) this.want(this.face, { rnd: this.seed, nick }, 'r:' + this.seed);
    this.copy.hidden = off || !link; if (!link || closed) show(this.linkBox, false);
    this.enter.hidden = closed; this.enter.disabled = !this.canEnter();
    const p = this.people.find(q => q.name === this.name);
    text(this.enter, !this.isReady ? 'Розтоплюємо піч…' : this.tab === 'rnd' ? 'Зайти' : !p || taken.includes(p.name) ? 'Обери, ким бути' : `Зайти як ${p.nick || p.name}`);
    this.solo.disabled = !this.isReady;
    text(this.solo, !this.isReady && closed ? 'Розтоплюємо піч…' : 'Грати наодинці');
    this.solo.classList.toggle('mp-main', closed);
  }

  async copyLink() {
    const link = this.room.link; let ok = false;
    try { await navigator.clipboard.writeText(link); ok = true; } catch {
      this.linkBox.value = link; show(this.linkBox, true); this.linkBox.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
    }
    if (ok) show(this.linkBox, false);
    text(this.copy, ok ? '✓ Скопійовано' : 'Скопіюй посилання вище');
    clearTimeout(this.copied); this.copied = setTimeout(() => text(this.copy, '🔗 Скопіювати посилання'), 2500);
  }

  lobby(info) {
    const next = { ...this.room, ...info, taken: info.taken || [] }, key = JSON.stringify(next);
    if (key === this.keys.lobby) return;
    this.keys.lobby = key; this.room = next; this.drawPick();
  }
  /* the game has loaded: entering is allowed */
  ready() { if (this.isReady) return; this.isReady = true; this.drawPick(); }
  entered() { this.start.classList.add('hide'); document.body.classList.add('mp-in'); }
  left() {
    this.start.classList.remove('hide'); document.body.classList.remove('mp-in');
    this.phrases(false); this.listBox.classList.remove('open'); this.listBtn.setAttribute('aria-expanded', false);
    this.list([]); this.race(null); this.result(null); this.net(null); this.invite(null);
    this.drawPick();
  }

  /* ---------- in the game ---------- */
  buildGame() {
    const add = e => (document.body.appendChild(e), e);
    /* who is here */
    this.listBtn = add(btn('button.mp-listbtn.hide', { id: 'mp-listbtn', 'aria-expanded': 'false', 'aria-controls': 'mp-list' }));
    this.listTitle = el('b'); this.listUl = el('ul');
    this.listBox = add(el('div.mp-panel.hide', { id: 'mp-list' }, this.listTitle, this.listUl));
    this.listBtn.onclick = e => { const on = this.listBox.classList.toggle('open'); this.listBtn.setAttribute('aria-expanded', on); if (on) this.phrases(false); drop(e); };
    /* quick phrases */
    this.sayBtn = add(btn('button.mp-saybtn', { id: 'mp-saybtn', 'aria-label': 'Швидкі фрази', title: 'Швидкі фрази (1–6)', 'aria-expanded': 'false', 'aria-controls': 'mp-say' }, '💬'));
    this.sayBox = add(el('div.mp-panel.hide', { id: 'mp-say' }, ...PHRASES.map((s, i) => {
      const b = btn('button.mp-phrase', {}, el('kbd', null, String(i + 1)), `${ICON[i]} ${s}`);
      b.onclick = e => { drop(e); this.phrases(false); this.onSay(i); };
      return b;
    })));
    this.sayBtn.onclick = e => { this.phrases(this.sayBox.classList.contains('hide')); drop(e); };
    addEventListener('pointerdown', e => { if (!this.sayBox.contains(e.target) && e.target !== this.sayBtn) this.phrases(false); }, true);
    addEventListener('keydown', e => { if (e.code === 'Escape' || /^(Digit|Numpad)[1-6]$/.test(e.code)) this.phrases(false); });
    /* the connection */
    this.netBox = add(el('p.hide', { id: 'mp-net', role: 'status' }));
    /* somebody calls to the racing cabinet */
    const no = btn('button.mp-soft', {}, el('kbd', null, 'N'), 'Не зараз'), yes = btn('button.mp-enter', {}, el('kbd', null, 'Y'), 'Їду!');
    no.onclick = e => { drop(e); this.onAnswer(false); }; yes.onclick = e => { drop(e); this.onAnswer(true); };
    this.invText = el('b'); this.invBar = el('i'); this.invBox = add(el('div.hide', { id: 'mp-inv', role: 'alert' }, this.invText, el('span', null, 'Перегони PawChamp, 1:30 на трасу'), el('div.mp-invbar', null, this.invBar), el('div.mp-foot', null, no, yes)));
    /* the race */
    this.raceHead = el('b'); this.raceUl = el('ul');
    this.raceBox = add(el('div.mp-panel.hide', { id: 'mp-race' }, this.raceHead, this.raceUl));
    this.big = add(el('div.hide', { id: 'mp-big', role: 'status' }));
    /* the result */
    this.resTitle = el('h2'); this.resBody = el('tbody');
    const close = btn('button.mp-enter', {}, 'Добре'); close.onclick = e => { drop(e); show(this.resBox, false); document.body.classList.remove('mp-result'); };
    const th = (s, cls) => el('th' + (cls || ''), { scope: 'col' }, s);
    this.resBox = add(el('div.hide', { id: 'mp-res', role: 'dialog', 'aria-label': 'Підсумок забігу' }, this.resTitle,
      el('div.mp-scroll', null, el('table', null, el('thead', null, el('tr', null, th('Місце'), th('Гравець', '.mp-l'), th('Час'), th('🦴'), th('Очки'), th('Вечір'))), this.resBody)),
      el('div.mp-foot', null, el('span', null, 'Ще раз: ставайте на лапку 🐾'), close)));
  }

  phrases(on) { show(this.sayBox, on); this.sayBtn.setAttribute('aria-expanded', on); if (on) { this.listBox.classList.remove('open'); this.listBtn.setAttribute('aria-expanded', false); } }

  list(players) {
    const key = JSON.stringify(players.map(p => [p.pid, p.nick, p.place, p.color, !!p.away, !!p.me, p.pts]));
    if (key === this.keys.list) return; this.keys.list = key;
    const n = players.length;
    show(this.listBox, n > 0); show(this.listBtn, n > 0);
    text(this.listBtn, `● ${n}`); this.listBtn.setAttribute('aria-label', `Зараз у грі: ${n}`);
    text(this.listTitle, `Зараз у грі: ${n}`);
    this.listUl.replaceChildren(...players.map(p => {
      const dot = el('i'); dot.style.background = p.color || '#6fdc8c';
      const where = p.me ? 'це ти' : p.place;
      return el('li' + (p.me ? '.me' : ''), null, dot,
        el('span.mp-nm', null, (p.away ? '⏳ ' : '') + p.nick), where ? el('span.mp-at', null, where) : null,
        p.pts ? el('em', { title: 'Очки за вечір' }, String(p.pts)) : null);
    }));
  }

  /* { nick, left, all } in seconds, or null */
  invite(v) {
    const s = v ? `${v.nick} кличе на гонку!` : ''; if (s !== this.keys.inv) { this.keys.inv = s; if (s) text(this.invText, s); show(this.invBox, !!s); document.body.classList.toggle('mp-invited', !!s); }
    if (v) this.invBar.style.transform = `scaleX(${Math.max(0, Math.min(1, v.left / v.all)).toFixed(3)})`;
  }

  net(msg) {
    const s = msg || '';
    if (s === this.keys.net) return; this.keys.net = s;
    if (s) this.netBox.textContent = s;
    show(this.netBox, !!s); document.body.classList.toggle('mp-net', !!s);
  }

  race(view) {
    const ph = view ? view.ph : 'idle', was = this.ph; this.ph = ph;
    const go = ph === 'go';
    if (go && was === 'count') { this.goUntil = Date.now() + 900; }
    const flash = go && Date.now() < (this.goUntil || 0);

    /* the middle of the screen: countdown, waiting, false start */
    let big = '', kind = '';
    if (view?.falseStart) { big = 'Фальстарт! Вернись на лапку 🐾'; kind = 'warn'; }
    else if (ph === 'count') { big = view.count ? String(view.count) : 'Руш!'; kind = 'num'; }
    else if (flash) { big = 'Руш!'; kind = 'num'; }
    else if (ph === 'wait' && view.wait != null) { big = `Чекаємо ще ${Math.ceil(view.wait)} с`; kind = 'wait'; }
    if (big + kind !== this.keys.big) {
      this.keys.big = big + kind;
      if (big) { this.big.className = kind; this.big.replaceChildren(el('b', null, big)); } else this.big.classList.add('hide');
    }

    const rows = go ? view.rows || [] : [], left = go && view.left != null ? Math.max(0, Math.ceil(view.left)) : null;
    const data = rows.map(r => [r.nick, r.color, !!r.me, r.place, Math.round(Math.min(1, Math.max(0, r.progress || 0)) * 100), r.fin, !!r.out]);
    const key = JSON.stringify([go, left, data]);
    if (key === this.keys.race) return; this.keys.race = key;
    show(this.raceBox, rows.length > 0); document.body.classList.toggle('mp-race', rows.length > 0);
    text(this.raceHead, left == null ? 'Забіг' : `До кінця ${clock(left * 1000).slice(0, -2)}`);
    this.raceUl.replaceChildren(...data.map(([nick, color, me, place, pct, fin, out]) => {
      let tail;
      if (out) tail = el('span.mp-val', null, 'без фінішу');
      else if (fin != null) tail = el('span.mp-val', null, clock(fin));
      else { const fill = el('i'); fill.style.width = pct + '%'; fill.style.background = color || '#ffd166'; tail = el('span.mp-bar', { role: 'progressbar', 'aria-valuenow': String(pct), 'aria-label': nick }, fill); }
      return el('li' + (me ? '.me' : '') + (out ? '.out' : ''), null,
        el('span.mp-place', null, out ? '–' : MEDAL[place - 1] || String(place ?? '–')), el('span.mp-nm', null, nick), tail);
    }));
  }

  result(res) {
    const rows = (Array.isArray(res) ? res : res?.rows) || [], key = rows.length ? JSON.stringify(rows) : '';
    if (key === this.keys.res) return; this.keys.res = key;
    show(this.resBox, !!key); document.body.classList.toggle('mp-result', !!key);
    if (!key) return;
    const win = rows.find(r => r.place === 1);
    text(this.resTitle, win ? `🏆 Перемога: ${win.nick || win.name}` : 'Цього разу без фінішу');
    this.resBody.replaceChildren(...rows.map(r => {
      const td = (s, cls) => el('td' + (cls || ''), null, s);
      const name = td(r.nick || r.name, '.mp-l'); if (r.color) name.style.color = r.color;
      return el('tr' + (r.me ? '.me' : ''), null, td(MEDAL[r.place - 1] || String(r.place ?? '–')), name,
        td(clock(r.ms)), td(String(r.bones ?? 0)), td(`+${r.pts ?? 0}`), el('td', null, el('b', null, String(r.total ?? 0))));
    }));
  }
}
