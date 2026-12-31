/* The six laptops of the coworking table: every one has a screen and a thing to do of its own.
   Sitting down leans the camera to the screen; E and F belong to the laptop then, R leans back to look round, W gets up. Behind a guest one can only look over the shoulder.
   A picture is drawn in units of 1024 × 658. Six small canvases for the table, one big one for the laptop somebody looks at.
   To add an app: a class with draw(x, T, big), e(), f() and a line in APPS. All the texts are invented: the repository is public. */
import * as THREE from 'three';
import { canvasTex } from './fx.js';
import { WORK, EVERYONE } from './guests.js';
import { PRINTS } from './printer.js';
import { floorOf } from './nav.js';
import { Cctv } from './cctv.js';
import { ARNI, DOG, CAT } from './names.js';
const PI = Math.PI, W = 1024, H = 658, Y0 = 715, TILT = .28, KEY = 'ny3d.work', V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = u => u * u * (3 - 2 * u), pick = a => a[Math.floor(Math.random() * a.length)];
const OURS = { Ashlyn: 'Ashlyn', Teresa: 'Teresa', Lisa: 'Lisa', Daimon: 'Daimon', Ave: 'Ave', April: 'April' }, nick = n => OURS[n] || (EVERYONE.find(a => a.name === n) || {}).nick || n;
const mixed = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* ---------- drawing ---------- */
const font = (x, size, w = 600) => { x.font = `${w} ${size}px Rubik,sans-serif`; };
const text = (x, s, a, b, size, col = '#fff', w = 600, max, al = 'left') => { font(x, size, w); x.fillStyle = col; x.textAlign = al; x.textBaseline = 'alphabetic'; x.fillText(s, a, b, max); };
const lines = (x, s, size, max, w = 600) => { font(x, size, w); const L = ['']; for (const q of s.split(' ')) { const t = L[L.length - 1] ? L[L.length - 1] + ' ' + q : q; if (x.measureText(t).width > max && L[L.length - 1]) L.push(q); else L[L.length - 1] = t; } return L; };
const para = (x, s, a, b, size, col, max, lh = 1.25, w = 600) => { const L = lines(x, s, size, max, w); L.forEach((t, i) => text(x, t, a, b + i * size * lh, size, col, w)); return b + L.length * size * lh; };
const box = (x, a, b, w, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
const bar = (x, title, col, right = '') => { x.fillStyle = col; x.fillRect(0, 0, W, 74); for (const [i, c] of ['#ff6b6b', '#ffd166', '#7ddc8a'].entries()) { x.fillStyle = c; x.beginPath(); x.arc(32 + i * 30, 37, 9, 0, 7); x.fill(); } text(x, title, 126, 50, 36, '#fff', 700); if (right) text(x, right, W - 28, 50, 34, '#fff', 700, 420, 'right'); };
const E = () => document.body.classList.contains('touch') ? '🐾' : 'E';   /* the button for E on a phone */
const key = (x, k, a, b, c = '#ffd166') => { box(x, a, b, 52, 52, 12, c); text(x, k, a + 26, b + 39, 36, '#23133a', 700, 50, 'center'); };

/* ---------- 1. the queue of letters ---------- */
/* from, the letter, the kind answer, what comes back; the other answer, what comes back */
const MAIL = [
  ['Рекс, такса', 'Я з’їв інструкцію до себе. Що тепер?', 'Нічого страшного, навчимося разом!', 'Уф! Тоді з’їм і гарантію 🧡', 'Читайте інструкцію.', 'Але ж я її з’їв… 😟'],
  ['Господиня Мопса', 'Він хропе гучніше за чоловіка!', 'Запишіть і поставте на будильник 😄', 'Прокинулась уся вулиця. Дякую!', 'Поміняйте чоловіка.', 'Чоловік прочитав. Незручно… 😬'],
  ['Бублик, 3 місяці', 'Капець сам прийшов до мене в пащу. Чесно.', 'Віримо! Ось іграшка, вона смачніша', 'Згоден. Капець вільний 🎾', 'Капці самі не ходять.', 'Ви просто не бачили! 😤'],
  ['Господар Джека', 'Кличу його, а він удає, що не чує.', 'Кличте весело й давайте смаколик', 'Чує навіть крізь дві стіни! 🎉', 'Кричіть гучніше.', 'Тепер чують сусіди. А він ні 🙈'],
  ['Пані Чихуахуа', 'Поштар приходить щодня. Я його проганяю, а він знову!', 'Ви чудовий охоронець. Спробуйте подружитися', 'Він приніс печиво. Він свій ✉️', 'Це його робота.', 'А це МОЯ робота! 😠'],
  ['Сірко', 'Чому свято раз на рік, а миття двічі на місяць?', 'Після кожного миття буде смаколик', 'Коли наступне миття?! 🛁', 'Такі правила.', 'Пишу скаргу. Лапою 🐾'],
  ['Господиня Локі', 'Він вивчив «дай лапу» і тепер дає її всім і завжди.', 'Вітаємо, у вас ввічливий пес!', 'Він подав лапу екрану 🥹', 'Забороніть йому.', 'Він подав лапу й цій забороні…'],
  ['Кіт (анонімно)', 'У хаті завели собаку. Як її повернути?', 'Дайте їй тиждень і високу полицю', 'Сплю на ній. Вона тепла 😼', 'Собак не повертаємо.', 'Тоді я повертаю вас 😾'],
  ['Дідусь Барона', 'Барон дивиться на мене, коли я їм. Довго.', 'Дайте йому його обід у той самий час', 'Тепер дивимось одне на одного ситі 🍲', 'Їжте швидше.', 'Він теж навчився їсти швидше 😅'],
  ['Пушок', 'Сніг холодний. Вимагаю теплий.', 'Гуляймо коротше й у комбінезоні', 'Я гарний і теплий! ⛄', 'Сніг завжди холодний.', 'Подам на зиму до суду 🥶']];
const TEAM = ['«Хто йде на чай?» 🫖', '«Дякую, що ви є!» 💛', '«Мій песик передає привіт» 🐕', '«Синк скасовано, усі гладять Арні»'];
class Support {
  constructor(o) { this.o = o; this.q = mixed(MAIL.length); this.i = 0; this.next(1); }
  get m() { return MAIL[this.q[this.i]]; }
  next(first) { if (!first && ++this.i >= this.q.length) { this.i = 0; this.q = mixed(MAIL.length); } this.flip = Math.random() < .5; this.ans = null; this.team = ''; }
  say(first) { const good = first !== this.flip, { o } = this; this.ans = good ? 1 : 0; o.C.sfx.type(); o.S.csat = cl(o.S.csat + (good ? 3 : -8), 0, 100); o.C.after(.45, () => { if (good) { o.C.sfx.chime(); o.closed(); } else { o.C.sfx.pop(); o.save(); } }); }
  e() { return this.ans == null ? ['перша відповідь', () => this.say(true)] : ['наступний лист', () => { this.o.C.sfx.click(); this.next(); }]; }
  f() { return this.ans == null ? ['друга відповідь', () => this.say(false)] : this.team ? null : ['написати команді', () => { this.o.C.sfx.type(); this.team = pick(TEAM); }]; }
  draw(x) {
    const { S } = this.o, m = this.m; x.fillStyle = '#23253a'; x.fillRect(0, 0, W, H); bar(x, 'Підтримка 💬', '#3a4a9a', `CSAT ${S.csat}%   ✅ ${S.done}`);
    text(x, m[0], 40, 128, 34, '#ffd166', 700); const L = lines(x, m[1], 40, 760); box(x, 36, 146, 830, L.length * 50 + 34, 24, '#454868'); const y = para(x, m[1], 62, 196, 40, '#fff', 760);
    const opt = f => f !== this.flip ? m[2] : m[4];
    if (this.ans == null) [true, false].forEach((f, i) => { const b = 356 + i * 142; box(x, 36, b, W - 72, 124, 22, '#31345a'); key(x, i ? 'F' : E(), 60, b + 36); const T = lines(x, opt(f), 36, 780); T.forEach((t, j) => text(x, t, 140, b + (T.length > 1 ? 54 : 74) + j * 44, 36)); });
    else { const a = this.ans ? m[2] : m[4], r = this.ans ? m[3] : m[5], A = lines(x, a, 36, 700); let b = Math.max(y + 8, 300); box(x, 190, b - 8, 798, A.length * 45 + 30, 24, '#5b7bff'); A.forEach((t, i) => text(x, t, 216, b + 36 + i * 45, 36)); b += A.length * 45 + 42;
      const Q = lines(x, r, 38, 740); box(x, 36, b, 800, Q.length * 48 + 30, 24, this.ans ? '#2f7a58' : '#8a3f55'); Q.forEach((t, i) => text(x, t, 62, b + 48 + i * 48, 38)); if (this.team) { box(x, 190, 562, 798, 74, 24, '#7a4fb0'); text(x, 'Команді: ' + this.team, 214, 611, 32, '#fff', 600, 750); } else text(x, this.ans ? 'Тікет закрито ✅' : 'Клієнт ще подумає, чи писати нам 😅', W - 36, 616, 32, '#b9bde0', 600, 800, 'right'); }
  }
}

/* ---------- 2. the bot with a bug ---------- */
/* what it is for, the lines, which one is wrong, why */
const CODE = [
  ['Бот вітає клієнта', ['коли (клієнт пише) {', '  сказати("Привіт!")', '  дати_пораду("Сидіти")', '  з’їсти(шкарпетку_клієнта)', '  сказати("Гарного дня!")', '}'], 3, 'Бот більше не їсть шкарпетки'],
  ['Тренування', ['ласощі = 5', 'поки (ласощі > 0) {', '  песик.сидіти()', '  похвалити(песика)', '  ласощі = ласощі + 1', '}'], 4, 'Ласощі закінчуються, песик не кругленький'],
  ['Нічний режим', ['якщо (година == 3 ночі) {', '  світло.вимкнути()', '  гавкати(НАЙГУЧНІШЕ)', '  песик.спати()', '}'], 2, 'Сусіди дякують'],
  ['Прогулянка', ['взяти(повідець)', 'взяти(пакетики)', 'забути_вдома(собаку)', 'вийти_надвір()', 'гуляти(30 хвилин)'], 2, 'Тепер гуляємо разом із собакою'],
  ['Обід для кота', ['кіт = знайти("Кім")', 'насипати(корм)', 'кіт.їсти()', 'кіт.сказати("дякую")', 'помити(миску)'], 3, 'Коти не кажуть «дякую», програма зависала'],
  ['Ранкова кава', ['взяти(чашку)', 'перевернути(чашку)', 'налити(каву)', 'пити(маленькими ковтками)'], 1, 'Кава тепер у чашці, а не на столі']];
class Code {
  constructor(o) { this.o = o; this.i = Math.floor(Math.random() * CODE.length); this.at = 0; this.s = ''; this.t = 0; }
  fix() { const { o } = this, c = CODE[this.i]; o.C.sfx.type(); this.s = this.at === c[2] ? 'ok' : 'bad'; this.t = o.C.T(); o.C.after(.7, () => { if (this.s === 'ok') { o.C.sfx.bells(); o.S.bugs++; o.save(); o.note('🎉'); } else if (this.s) o.C.sfx.bark(1.2); }); }
  e() { return this.s === 'ok' ? ['наступна програма', () => { this.o.C.sfx.click(); this.i = (this.i + 1) % CODE.length; this.at = 0; this.s = ''; }] : ['виправити цей рядок', () => this.fix()]; }
  f() { return this.s === 'ok' ? null : ['рядок нижче', () => { this.o.C.sfx.tap(); this.at = (this.at + 1) % CODE[this.i][1].length; this.s = ''; }]; }
  draw(x, T) {
    const [name, L, bug, why] = CODE[this.i], ok = this.s === 'ok', wait = T - this.t < .7; x.fillStyle = '#1c1b28'; x.fillRect(0, 0, W, H); bar(x, 'Бот: ' + name + ' 🤖', '#3b3360', `🐞 ${this.o.S.bugs}`);
    L.forEach((t, i) => { const y = 140 + i * 58; if (i === this.at && !ok) box(x, 18, y - 42, W - 36, 56, 12, '#453b78'); text(x, i + 1, 62, y, 32, '#6a6a88', 500, 60, 'right'); const pad = t.length - t.trimStart().length; text(x, t.trim(), 90 + pad * 18, y, 36, ok && i === bug ? '#5f6a70' : ['#ff9ccc', '#7bdff2', '#ffd166', '#a9df62'][i % 4], 500, 900); if (ok && i === bug) { const w = x.measureText(t.trim()).width; x.fillStyle = '#7dffb0'; x.fillRect(86 + pad * 18, y - 13, w + 8, 5); } });
    box(x, 18, 490, W - 36, 150, 16, '#12111b'); if (this.s && wait) text(x, 'Збираю' + '.'.repeat(1 + Math.floor(T * 6) % 3), 48, 556, 38, '#ffd166'); else if (ok) { text(x, '✅ Збірка зелена!', 48, 546, 38, '#7dffb0', 700); text(x, why, 48, 602, 34, '#d6d3ea', 500, 920); } else if (this.s === 'bad') { text(x, '❌ Бот відповідає: «гав. гав-гав. гав»', 48, 546, 36, '#ff8b8b', 700, 920); text(x, 'Цей рядок був добрий. Шукай далі', 48, 602, 34, '#d6d3ea', 500, 920); } else { text(x, 'Один рядок тут зайвий. Котрий?', 48, 546, 36, '#d6d3ea'); text(x, `F: рядок нижче, ${E()}: виправити`, 48, 602, 34, '#8f8cab', 500); }
  }
}

/* ---------- 3. what the player really did in the game ---------- */
const ROWS = [['done', 'Тікети', '#ffb35c'], ['bugs', 'Баги', '#7ddc8a'], ['coffee', 'Кава', '#c98f5e'], ['cookies', 'Печиво', '#ff8cc4'], ['jump', 'Рекорд песика', '#7bb8d8']];
const verdict = S => S.done + S.bugs + S.coffee + S.cookies === 0 ? 'Рік лише починається 🌱' : S.coffee + S.cookies > S.done + S.bugs ? 'Відпочинок теж робота ☕' : S.csat > 95 ? 'Премія: обійми від Арні 🐕' : 'Чудовий рік, команда! 💛';
class Year {
  constructor(o) { this.o = o; this.page = 0; }
  e() { return this.page ? ['назад до графіка', () => { this.o.C.sfx.click(); this.page = 0; }] : ['висновок року', () => { this.o.C.sfx.chime(); this.page = 1; }]; }
  f() { const P = this.o.L.printer; return ['надрукувати звіт', () => { const { C } = this.o; if (P.s !== 'idle') return C.toast(P.s === 'print' ? 'Принтер уже друкує 🖨️' : P.s === 'jam' ? 'Принтер застряг: витягни папір 🖨️' : 'Спершу забери готовий аркуш із принтера 🖨️'); P.print(REPORT); C.toast('Друкую! Забери аркуш біля дошки 🖨️'); }]; }
  draw(x) {
    const { S } = this.o; x.fillStyle = '#f4efe8'; x.fillRect(0, 0, W, H); bar(x, 'Підсумки року 📊', '#b0566f', `CSAT ${S.csat}%`);
    if (this.page) { text(x, 'Висновок', W / 2, 210, 48, '#8a3a5a', 700, 900, 'center'); lines(x, verdict(S), 60, 860, 700).forEach((t, i) => text(x, t, W / 2, 320 + i * 74, 60, '#3a2c40', 700, 900, 'center')); text(x, 'Пораховано з того, що ти робила в грі', W / 2, 570, 34, '#8a7a88', 500, 900, 'center'); return; }
    const top = Math.max(5, ...ROWS.map(r => S[r[0]])); ROWS.forEach(([k, t, c], i) => { const y = 110 + i * 104; text(x, t, 40, y + 50, 36, '#3a2c40', 600, 260); box(x, 310, y + 10, 560, 58, 14, '#e4dbd2'); if (S[k]) box(x, 310, y + 10, Math.max(28, 560 * S[k] / top), 58, 14, c); text(x, S[k], 984, y + 53, 42, '#3a2c40', 700, 100, 'right'); });
  }
}
let stats = { done: 0, bugs: 0, coffee: 0, cookies: 0, jump: 0, csat: 90 };
const REPORT = PRINTS.push(['Підсумки року', x => { text(x, 'ПІДСУМКИ РОКУ', 192, 66, 40, '#8a3a5a', 700, 350, 'center'); ROWS.forEach(([k, t, c], i) => { const y = 122 + i * 56; box(x, 34, y - 26, 316, 44, 10, c + '55'); text(x, t, 48, y + 6, 25, '#3a2c40', 600, 220); text(x, stats[k], 336, y + 7, 28, '#3a2c40', 700, 80, 'right'); }); text(x, `CSAT ${stats.csat}%`, 192, 424, 34, '#4f8a4c', 700, 350, 'center'); text(x, verdict(stats), 192, 472, 24, '#6a5a70', 600, 350, 'center'); }]) - 1;

/* ---------- 4. the files on the pets ---------- */
const FILES = [
  { k: 'gsd', name: ARNI, who: 'Вівчарка, начальник охорони', like: 'кісточку й світлофори', bad: 'Дивиться так, що я сам віддав бутерброд' },
  { k: 'pup', name: DOG.nom, who: `Чорна й швидка, вона ж ${DOG.nick}`, like: 'подушки, особливо чужі', bad: 'Хтось щодня виносить мою шкарпетку' },
  { k: 'cat', name: CAT.nom, who: 'Рудий кіт, власник підвіконня', like: 'рибку й тишу', bad: 'Він знає, що зробив зі шторою' }];
const PRAISE = { gsd: ['Гав! 🐕', 'Хвостом збив вазон від щастя'], pup: ['Гав-гав! 🐾', 'Уже несе тобі подушку'], cat: ['Мур 🧡', 'Зробив вигляд, що не помітив'] };
class Pets {
  constructor(o) { this.o = o; this.i = 0; this.img = {}; this.love = ''; }
  e() { return ['погладити фото', () => { const { sfx } = this.o.C, k = FILES[this.i].k; k === 'cat' ? sfx.purr() : sfx.bark(k === 'gsd' ? 1 : 1.25); this.love = pick(PRAISE[k]); this.o.note('❤️'); }]; }
  f() { return ['наступне досьє', () => { this.o.C.sfx.swoosh(); this.i = (this.i + 1) % FILES.length; this.love = ''; delete this.img[FILES[this.i].k]; }]; }
  now(k) { const { C } = this.o, p = C.P[k], at = C.floors.yard.pairs[k] ? 'надворі, гуляє' : room(C, p.root.position); return at + (C.walk.naps(k) ? ', спить' : k === 'cat' && p.on === 'sill' ? ', на вікні' : k === 'cat' && p.on === 'sofa' ? ', на дивані' : ''); }
  draw(x, T, big) {
    const f = FILES[this.i], { C } = this.o; if (big && !this.img[f.k] && !C.P[f.k].jump && C.P[f.k].root.visible) this.img[f.k] = photo(C, f.k); x.fillStyle = '#3a2a22'; x.fillRect(0, 0, W, H); bar(x, 'Досьє: цілком таємно 🐾', '#8a5a34', `${this.i + 1} / ${FILES.length}`); box(x, 24, 92, W - 48, H - 114, 18, '#f3e6cf');
    x.save(); x.translate(200, 292); x.rotate(-.04); box(x, -146, -166, 292, 340, 8, '#fff'); if (this.img[f.k]) x.drawImage(this.img[f.k], -130, -150, 260, 260); else { x.fillStyle = '#d9c7a8'; x.fillRect(-130, -150, 260, 260); text(x, '🐾', 0, 20, 110, '#8a5a34', 600, 200, 'center'); } text(x, f.name, 0, 156, 34, '#3a2c40', 700, 270, 'center'); x.restore();
    let y = para(x, f.who, 390, 150, 36, '#7a3f2a', 580, 1.2, 700) + 14; for (const [a, b] of [['Любить', f.like], ['Скарга сусідів', `«${f.bad}»`]]) { text(x, a, 390, y, 28, '#9a7a5a', 600); y = para(x, b, 390, y + 40, 34, '#3a2c40', 580, 1.2) + 14; }
    x.fillStyle = '#d9c7a8'; x.fillRect(48, 498, W - 96, 3); const b = C.feeder.bowl.find(q => q.k === f.k); text(x, 'Зараз: ' + this.now(f.k), 48, 552, 34, '#3a2c40', 700, 500); text(x, 'Миска', 590, 552, 34, '#3a2c40', 700); box(x, 710, 524, 260, 34, 12, '#d9c7a8'); if (b.lvl > .02) box(x, 710, 524, Math.max(24, 260 * b.lvl), 34, 12, b.lvl > .3 ? '#6fb06a' : '#e0913c');
    text(x, this.love || (b.lvl > .02 ? 'Обід подано 🍖' : 'Миска порожня: миски стоять біля входу'), 48, 608, 32, this.love ? '#b0324a' : '#7a6a5a', 600, 920);
  }
}
/* a portrait of the real pet, taken once */
function photo(C, k) {
  const S = 360, p = C.P[k], r = p.root, par = r.parent, pos = r.position.clone(), rz = r.rotation.z, vis = r.visible, s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 1, 300), t = new THREE.WebGLRenderTarget(S, S, { samples: 4 }), c = document.createElement('canvas'); c.width = c.height = S;
  s.environment = C.scene.environment; s.environmentIntensity = 3; { const a = new THREE.DirectionalLight('#fff1dc', 3.2); a.position.set(-30, -60, 50); s.add(a, new THREE.AmbientLight('#cfd6ff', 1.6)); } s.background = new THREE.Color(k === 'cat' ? '#3f6a78' : k === 'gsd' ? '#5a4a80' : '#a8642f').multiplyScalar(.3); s.add(r); r.visible = true; r.position.set(-10, -200, 6); r.rotation.z = -PI / 2 + .5; r.updateMatrixWorld(true);
  const h = p.headPos(V()); cam.up.set(0, 0, 1); cam.position.set(h.x, h.y - (k === 'cat' ? 34 : 50), h.z + 7); cam.lookAt(h.x, h.y, h.z - 2.5); const R = C.R, old = R.getRenderTarget(); R.setRenderTarget(t); R.clear(); R.render(s, cam); const px = new Uint8Array(S * S * 4); R.readRenderTargetPixels(t, 0, 0, S, S, px); R.setRenderTarget(old); t.dispose();
  s.remove(r); r.position.copy(pos); r.rotation.z = rz; r.visible = vis; if (par) par.add(r); r.updateMatrixWorld(true);
  const x = c.getContext('2d'), im = x.createImageData(S, S); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const a = (j * S + i) * 4, b = ((S - 1 - j) * S + i) * 4; for (let q = 0; q < 3; q++) im.data[a + q] = 255 * Math.pow(Math.min(1, px[b + q] / 255 * 2.6), 1 / 2.2); im.data[a + 3] = 255; } x.putImageData(im, 0, 0); return c;
}

/* ---------- 5. a camera in every room ---------- */
/* the live picture (cctv.js) lies on the screen as a sheet of its own, in this place of the 1024 × 658 */
const LIVE = [32, 92, 960, 450];
const ROOMS = [['Головна кімната', -130, 130, -285, 0], ['Покерна', 136, 336, -285, -95], ['Кухня', -330, -138, -222, -46], ['Бібліотека', 40, 336, 715, 886], ['Спортзал', -326, -86, 715, 886]];
function room(C, p) { const f = floorOf(p.x, p.y); if (f === 3) return 'надворі'; if (f === 2) return 'на даху'; if (p.y < 400 && C.wardrobe.has(p.x, p.y)) return 'у гардеробній'; const i = ROOMS.findIndex(r => p.x >= r[1] - 4 && p.x <= r[2] + 4 && p.y >= r[3] - 4 && p.y <= r[4] + 4); return i >= 0 ? ['у головній кімнаті', 'у покерній', 'на кухні', 'у бібліотеці', 'у спортзалі'][i] : p.x < -131 ? 'у ванній' : 'десь у будинку'; }
class Cams {
  constructor(o) { this.o = o; this.i = 0; this.hi = -9; this.newsAt = 560; }
  here() { const { C } = this.o, r = ROOMS[this.i]; return Object.keys(C.P).map(k => ({ k, p: C.P[k], q: C.P[k].root })).filter(({ k, q }) => q.parent && q.visible && !(C.floors.yard.pairs || {})[k] && !(q.position.y < 400 && C.wardrobe.has(q.position.x, q.position.y)) && q.position.x >= r[1] - 4 && q.position.x <= r[2] + 4 && q.position.y >= r[3] - 4 && q.position.y <= r[4] + 4); }
  e() { return ['помахати в камеру', () => { const { C } = this.o, L = this.here().filter(a => a.p.wave && !/^(gsd|pup|cat)$/.test(a.k)); C.sfx.chime(); this.hi = C.T(); this.o.next = 0; this.n = L.length; for (const a of L) a.p.wave(2.4); }]; }
  f() { return ['інша камера', () => { this.o.C.sfx.click(); this.i = (this.i + 1) % ROOMS.length; this.hi = -9; this.o.next = 0; }]; }
  draw(x, T) {
    const r = ROOMS[this.i], L = this.here(), me = r[0] === 'Бібліотека'; x.fillStyle = '#101820'; x.fillRect(0, 0, W, H); bar(x, 'Камера: ' + r[0] + ' 📹', '#24505a', Math.floor(T) % 2 ? '🔴 наживо' : 'наживо'); box(x, ...LIVE, 4, '#1d3a40'); text(x, 'Вмикаю камеру…', W / 2, 330, 40, '#7fb8b4', 600, 900, 'center');
    const who = L.map(({ k }) => ({ gsd: ARNI, pup: DOG.nom, cat: CAT.short }[k] || nick(k))); if (me) who.push('ти ⭐');
    const s = T - this.hi < 4 ? (this.n ? `Помахали у відповідь: ${this.n} 👋` : 'Нікого. Помахала рослина 🌿') : who.length ? 'У кадрі: ' + who.join(', ') : 'У кадрі тихо й порожньо', a = lines(x, s, 30, 940).slice(0, 2); a.forEach((t, i) => text(x, t, W / 2, (a.length > 1 ? 584 : 604) + i * 40, 30, '#bfeee6', 600, 950, 'center'));
  }
}

/* ---------- 6. the laptop somebody has left: tabs, a letter, a game ---------- */
const TABS = ['чи можна собаці другий обід', 'як непомітно з’їсти печиво', 'купити такий самий плед, але другий', 'де моя шкарпетка', 'скільки спить кіт', 'чому кіт спить більше за мене', 'як закрити вкладки'];
const LETTER = ['Шефе, я не запізнилась, я', 'дала всім час скучити.', 'Ще на мені заснув кіт,', 'а це, самі знаєте, святе.', 'Буду, щойно він прокинеться.', 'P. S. Він прокинувся. Тепер спить собака.'];
class Lost {
  constructor(o) { this.o = o; this.page = 0; this.tabs = 37; this.tab = 0; this.n = 1; this.g = null; }
  e() { const { C } = this.o; return this.page === 0 ? ['закрити вкладку', () => { C.sfx.click(); this.tab = (this.tab + 1) % TABS.length; this.tabs += this.tab % 3 ? 1 : -1; }] : this.page === 1 ? this.n < LETTER.length ? ['дописати рядок', () => { C.sfx.type(); this.n++; }] : ['стерти й почати знову', () => { C.sfx.swoosh(); this.n = 1; }] : !this.g || this.g.over ? ['грати', () => this.start()] : ['стрибок', () => this.jump()]; }
  f() { return [['далі: лист', 'далі: гра', 'далі: вкладки'][this.page], () => { this.o.C.sfx.swoosh(); this.page = (this.page + 1) % 3; this.g = null; }]; }
  start() { this.g = { t: 0, z: 0, v: 0, d: 0, next: 700, L: [], over: 0 }; this.o.C.sfx.bark(1.25); }
  jump() { const g = this.g; if (g.z > 2) return; g.v = 900; this.o.C.sfx.pop(); }
  run(dt) {
    const g = this.g; if (this.page !== 2 || !g || g.over) return; dt = Math.min(dt, .05); g.t += dt; const sp = 400 + Math.min(320, g.t * 9); g.d += sp * dt; g.v -= 2500 * dt; g.z = Math.max(0, g.z + g.v * dt); if (!g.z && g.v < 0) g.v = 0; g.next -= sp * dt; if (g.next < 0) { g.L.push({ x: W + 60, w: 60 + Math.random() * 50, h: 46 + Math.random() * 36 }); g.next = sp * (.95 + Math.random() * .9); }
    for (const q of g.L) q.x -= sp * dt; g.L = g.L.filter(q => q.x > -140); if (g.L.some(q => q.x - q.w * .42 < 212 && q.x + q.w * .42 > 148 && g.z < q.h * .72)) { const { S, C } = this.o, n = this.score; g.over = 1; g.rec = n > S.jump; if (g.rec) { S.jump = n; this.o.save(); C.sfx.bells(); this.o.note('🏆'); } else C.sfx.thud(); }
  }
  get score() { return this.g ? Math.floor(this.g.d / 100) : 0; }
  draw(x, T) {
    if (this.page === 0) { x.fillStyle = '#e9e6f2'; x.fillRect(0, 0, W, H); bar(x, 'Чийсь забутий ноут 🙈', '#6a4a8a', `Вкладок: ${this.tabs}`); for (let i = 0; i < 16; i++) { box(x, 10 + i * 63, 84, 58, 40, 10, i === this.tab ? '#fff' : '#c9c2dc'); text(x, '🐾', 39 + i * 63, 114, 24, '#6a4a8a', 600, 40, 'center'); } box(x, 60, 180, W - 120, 92, 44, '#fff'); text(x, '🔍', 92, 240, 38); text(x, TABS[this.tab], 158, 240, 38, '#3a2c40', 600, 760); ['Результатів: 37 мільйонів', 'Перший каже «так»', 'Другий каже «спитай у собаки»'].forEach((t, i) => { box(x, 60, 312 + i * 100, W - 120, 78, 16, '#dcd6ea'); text(x, t, 92, 363 + i * 100, 34, '#4a3a60', 500, 840); }); return; }
    if (this.page === 1) { x.fillStyle = '#5a4a80'; x.fillRect(0, 0, W, H); bar(x, 'Чернетка листа ✉️', '#6a4a8a'); box(x, 50, 104, W - 100, 520, 14, '#fffdf6'); LETTER.slice(0, this.n).forEach((t, i) => { const y = 180 + i * 74; text(x, t, 90, y, 38, '#3a2c40', 500, 840); if (i === this.n - 1 && Math.floor(T * 2) % 2) { font(x, 38, 500); x.fillStyle = '#6a4a8a'; x.fillRect(96 + Math.min(840, x.measureText(t).width), y - 34, 5, 42); } }); return; }
    const g = this.g, G = 520, d = g ? g.d : 0; const s = x.createLinearGradient(0, 74, 0, G); s.addColorStop(0, '#1d2a5a'); s.addColorStop(1, '#6a5aa0'); x.fillStyle = s; x.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { x.fillStyle = '#ffffffb0'; x.fillRect(((i * 197 - d * .05) % W + W) % W, 90 + i * 83 % 300, 4, 4); } for (let i = 0; i < 7; i++) { const a = ((i * 210 - d * .35) % 1470 + 1470) % 1470 - 160; x.fillStyle = '#2c3f63'; x.beginPath(); x.moveTo(a, G); x.lineTo(a + 55, G - 150 - i % 3 * 30); x.lineTo(a + 110, G); x.fill(); } x.fillStyle = '#eef3ff'; x.fillRect(0, G, W, H - G);
    if (g) for (const q of g.L) { x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(q.x, G + 6, q.w * .62, q.h, 0, PI, 0); x.fill(); x.fillStyle = '#c3d2f2'; x.beginPath(); x.ellipse(q.x + q.w * .14, G + 6, q.w * .42, q.h * .6, 0, PI, 0); x.fill(); }
    { const z = g ? g.z : 0, y = G - 40 - z, a = g && !g.over && !z ? Math.sin(g.t * 22) : .5, B = '#232129'; x.lineCap = 'round'; x.strokeStyle = B; x.lineWidth = 13; for (const [u, k] of [[-26, a], [-15, -a], [18, -a], [29, a]]) { x.beginPath(); x.moveTo(180 + u, y + 8); x.lineTo(180 + u + k * 16, y + 38); x.stroke(); } x.lineWidth = 10; x.beginPath(); x.moveTo(142, y - 8); x.quadraticCurveTo(118, y - 24, 122, y - 44 + a * 6); x.stroke(); x.fillStyle = B; x.beginPath(); x.ellipse(180, y - 2, 46, 21, 0, 0, 7); x.fill(); x.beginPath(); x.arc(224, y - 28, 22, 0, 7); x.fill(); x.beginPath(); x.ellipse(244, y - 22, 16, 10, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(212, y - 34, 9, 20, .5, 0, 7); x.fill(); x.fillStyle = '#d2303f'; x.fillRect(200, y - 14, 24, 8); x.fillStyle = '#fff'; x.beginPath(); x.arc(230, y - 33, 5, 0, 7); x.fill(); }
    bar(x, 'Песик і кучугури 🐕', '#6a4a8a', `${this.score}   🏆 ${this.o.S.jump}`); if (!g || g.over) { box(x, 212, 190, 600, 150, 26, '#1a0f30d9'); text(x, !g ? 'Перестрибуй кучугури!' : g.rec ? 'Новий рекорд! 🏆' : 'Пуф! У кучугуру 😄', W / 2, 254, 44, '#ffd166', 700, 560, 'center'); text(x, E() + ': ' + (g ? 'ще раз' : 'почати й стрибати'), W / 2, 308, 34, '#fff', 600, 560, 'center'); } text(x, E() + ': стрибок', W / 2, 606, 32, '#6a6a98', 600, 400, 'center');
  }
}

/* ---------- the table ---------- */
/* x and side of the table → the app */
const APPS = [[-32, -1, Support], [0, -1, Code], [32, -1, Year], [-32, 1, Pets], [0, 1, Cams], [32, 1, Lost]];
const NEWS = ['Daimon: хто взяв моє лате? ☕', 'Ave: я ще главу й іду 📖', 'Ashlyn: Арні передає «гав» 🐕', 'Teresa: хтось бачив подушку? 🛋️', 'Lisa: шість светрів мало 🧳', 'Принтер: я майже не застряг 🖨️'];
export class Laptops {
  constructor(L) {
    const { C } = L; Object.assign(this, { L, C, k: 0, on: null, peek: false, away: null, sat: null, news: '', newsT: C.T() + 35, slow: 0, turn: 0 }); let S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* forbidden or broken: from zero */ } this.S = stats; for (const k in stats) if (Number.isFinite(S[k])) stats[k] = cl(Math.round(S[k]), 0, k === 'csat' ? 100 : 99999);
    C.laptops = this; C.tally = k => { this.S[k]++; this.save(); };
    this.big = canvasTex(W, H, () => { }); this.big.generateMipmaps = false; this.big.minFilter = THREE.LinearFilter; const mat = map => { const m = new THREE.MeshBasicMaterial({ map }); m.userData.dim = 1; return m; }; this.bigM = mat(this.big);
    this.list = APPS.map(([x, s, App]) => { const r = new THREE.Group(), l = new THREE.Group(), t = canvasTex(256, 165, () => { }), m = mat(t), i = WORK.findIndex(w => w.do === 'type' && w.x === 248 + x && Math.sign(w.y - 807) === s); r.position.set(248 + x, Y0 + 92 + s * 12.6, 18); r.rotation.z = s < 0 ? 0 : PI; l.position.set(0, 3.5, .6); l.rotation.x = -TILT; const p = new THREE.Mesh(new THREE.PlaneGeometry(9.8, 6.3), m); p.rotation.x = PI / 2; p.position.set(0, -.1, 3.6); l.add(p); r.add(l); L.g.add(r); r.updateMatrixWorld(true); const c = p.getWorldPosition(V()), n = V(0, 0, 1).transformDirection(p.matrixWorld); return { i, s, seat: WORK[i], t, m, p, c, n, app: new App(this) }; });
    for (const o of this.list) { const q = o.seat, b = [q.x - 6, q.x + 6, 807 + o.s * 9 - 6, 807 + o.s * 9 + 6, 18, 27]; C.hit({ box: b, name: 'Ноутбук', when: () => !this.on && (this.mine(o) || !C.me.seat && this.taken(o)), e: () => this.mine(o) ? ['до екрана', () => this.open(o)] : ['зазирнути через плече', () => this.open(o, true)] }); }
    /* the live picture: a sheet just before the screen of that laptop */
    { const o = this.tv = this.list.find(q => q.app instanceof Cams), [a, b, w, h] = LIVE, u = 9.8 / W, v = 6.3 / H; this.live = new Cctv(C, 768, 360); this.next = 0; this.liveM = mat(this.live.rt.texture); const p = this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(w * u, h * v), this.liveM); p.position.set((a + w / 2) * u - 4.9, 3.15 - (b + h / 2) * v, .03); p.visible = false; o.p.add(p); }
    /* what E, F and R do while the screen is in front of the eyes */
    this.aim = { name: 'Ноутбук', low: 1, e: () => this.peek ? ['відійти', () => this.close()] : this.on ? this.on.app.e() : null, f: () => this.peek || !this.on ? null : this.on.app.f(), r: () => this.peek ? null : ['озирнутися', () => this.close()] };
  }
  mats() { return [...this.list.map(o => o.m), this.bigM, this.liveM]; }
  get watched() { return this.on === this.tv; }
  /* a new picture about once a second, a little faster while people wave; on a weak computer less often */
  shoot() { const T = this.C.T(); if (!this.watched || T < this.next || this.C.st.floor !== 1) return; const q = this.C.quality(), a = this.tv.app; this.live.size(q); if (!this.live.take(a.i, this.tv.p)) return; this.sheet.visible = true; this.next = T + (T - a.hi < 2.6 ? [.7, .4, .25][q] : [2, 1.2, .8][q]); }
  taken(o) { return this.C.guests.taken('work', o.i); }
  mine(o) { const m = this.C.me.seat; return !!m && Math.hypot(m.x - o.seat.x, m.y - o.seat.y) < 4; }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.S)); } catch (e) { /* only this visit then */ } }
  /* a ticket is closed: the board moves too, and every fifth one is a small feast */
  closed() { const { C, L, S } = this; S.done++; this.save(); L.advance(true); if (S.done % 5 === 0) { C.toast(`${S.done} тікетів! Час на какао ☕`); C.sfx.bells(); this.note('🎉'); } }
  note(e) { this.pop = { e, t: this.C.T() }; }
  open(o, peek = false) { const { C } = this; if (C.st.power < .5) return; this.on = o; this.peek = peek; this.at = [C.me.x, C.me.y]; o.p.material = this.bigM; this.paint(o, true); C.sfx.tap(); document.body.classList.add('lap'); }
  close() { if (!this.on) return; this.last = this.on; this.on = null; this.peek = false; document.body.classList.remove('lap'); }
  paint(o, big) {
    const T = this.C.T(), t = big ? this.big : o.t, c = t.userData.c, x = c.getContext('2d'); x.setTransform(c.width / W, 0, 0, c.height / H, 0, 0); x.textBaseline = 'alphabetic'; o.app.draw(x, T, big);
    if (big && !this.peek) { if (this.news) { const y = o.app.newsAt || 86; box(x, 470, y, 534, 66, 20, '#1a0f30f2'); text(x, this.news, 494, y + 43, 29, '#fff', 600, 490); } const p = this.pop; if (p && T - p.t < 1.4) { const u = (T - p.t) / 1.4; x.globalAlpha = 1 - u; for (let i = 0; i < 7; i++) text(x, p.e, W / 2 + (i - 3) * 120, 430 - u * (180 + i * 53 % 90), 54, '#fff', 600, 90, 'center'); x.globalAlpha = 1; } }
    t.needsUpdate = true;
  }
  /* leans the eyes to the screen; after the game has put the camera where the player is */
  camera(cam) {
    const o = this.on || this.last, k = sm(this.k); if (!o || !k) return; for (const q of cam.children) if (q.visible) { (this.held || (this.held = new Set())).add(q); q.visible = false; }   /* a cup in the hands does not hang before the screen */
    const tan = Math.tan(cam.fov * PI / 360), tall = cam.aspect < 1, d = Math.max(3.15 * 1.42 / tan, 4.9 * 1.05 / (tan * cam.aspect)), q0 = cam.quaternion.clone(), up = tall ? .2 : -.42 * d / 6.2; cam.position.lerp(o.c.clone().addScaledVector(o.n, d).add(V(0, 0, 0)), k); cam.rotation.set(PI / 2 - TILT, 0, o.s < 0 ? 0 : PI); const q1 = cam.quaternion.clone(); cam.quaternion.slerpQuaternions(q0, q1, k); cam.translateY(up * k); cam.updateMatrixWorld();
  }
  tick(dt) {
    const { C } = this, { me } = C, T = C.T(), here = C.st.floor === 1 && C.playing(); const sat = here && me.seat ? this.list.find(o => this.mine(o)) : null;
    if (sat !== this.sat) { this.sat = sat; if (sat) this.wait = .55; } if (sat && this.wait > 0 && (this.wait -= dt) <= 0 && !this.on) this.open(sat);
    if (this.on && (!here || C.st.power < .5 || (this.peek ? !this.taken(this.on) || me.seat || Math.hypot(me.x - this.at[0], me.y - this.at[1]) > 1 : !this.mine(this.on)))) this.close();
    this.k = here ? cl(this.k + (this.on ? dt : -dt) * 2.4) : 0; if (!this.k) { if (this.held) { for (const o of this.held) o.visible = true; this.held = null; } if (this.last) { this.last.p.material = this.last.m; this.paint(this.last, false); this.last = null; } } if (this.last && this.on && this.last !== this.on) { this.last.p.material = this.last.m; this.last = null; }
    if (!here) { this.lit = 0; return; } if (!this.lit) { this.lit = 1; for (const o of this.list) this.paint(o, false); }   /* the first pictures when somebody comes up: not everything they show exists while the game loads */
    if (this.on) { if (T > this.newsT) { if (this.news) { this.news = ''; this.newsT = T + 45 + Math.random() * 45; } else { this.news = pick(NEWS); this.newsT = T + 5; if (!this.peek) C.sfx.pop(); } } if (this.on.app.run) this.on.app.run(dt); }
    /* the big picture 30 times a second only for the game and the flying hearts, otherwise 6 times; the small ones one after another */
    this.slow += dt; const o = this.on, fast = o && (o.app.g && !o.app.g.over && o.app.page === 2 || this.pop && T - this.pop.t < 1.5); if (o && this.slow > (fast ? .03 : .16)) { this.slow = 0; this.paint(o, true); } else if (!o && this.slow > .4) { this.slow = 0; const q = this.list[this.turn = (this.turn + 1) % 6]; if (q.p.material === q.m) this.paint(q, false); }
  }
}
