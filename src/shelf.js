/* The wall of books and its ladder. A book comes off the shelf where the player looks, opens in the hand, its pages turn, and it goes back.
   The ladder is cut out of the baked mesh `uladder` (the brass rail stays) and a live one rolls along the rail between three stops; one can climb it and look on the top shelf. */
import * as THREE from 'three';
import { make, mat } from './mesh.js';
import { canvasTex } from './fx.js';
import { moving } from './render.js';
import { inHand, flight, fly, V } from './hand.js';
import { BOOKS } from './library.js';
import { clean } from './plants.js';
const PI = Math.PI, Y0 = 715, cl = v => Math.max(0, Math.min(1, v)), sm = u => u * u * (3 - 2 * u), pick = a => a[Math.floor(Math.random() * a.length)];
const W = 5.4, H = 7.2, HAND = V(0, -1.4, -11.5), TILT = -.16, LEVELS = [3.4, 17.4, 30.4, 43.4, 56.4, 69.4], FACE = 49.6;
export const STOPS_Y = [30, 70, 109.3];
const RX = 52.2, RZ = 78, STOPS = STOPS_Y, HALF = 5.3, COVERS = ['#a8433f', '#3f6f7a', '#2f4a6e', '#7a4a6e', '#5f7f52', '#8a5a3a', '#c98a3c', '#c9748c'];
/* five short pages for every title, in the order of BOOKS */
const PAGES = [
  ['Порада 1. Хвіст виляє сам. Не заважайте йому.', 'Порада 12. Якщо хвіст збив чашку, це був не хвіст. Це натхнення.', 'Порада 87. Ганятися за власним хвостом можна, але в обідню перерву.', 'Порада 204. Двері, що зачиняються, поважають тих, хто забирає хвіст вчасно.', 'Порада 300. Найкраще хвіст працює, коли вас чекають удома.'],
  ['Жив собі пес, і мав він один чобіт. Другий досі під диваном.', '«Нащо тобі чобіт?» — питали. «Гризти з гідністю», — казав пес.', 'Король запросив його на бал. Пес прийшов у чоботі й з м’ячиком.', 'Принцеса кинула м’ячик. Пес приніс. Вона кинула знову. Це тривало до ранку.', 'І жили вони довго, щасливо, з трьома прогулянками на день.'],
  ['Закладка-лапка лежить тут ще з минулої зими.', 'Хтось підкреслив олівцем: «І чужому научайтесь». Поруч: «команду “апорт” теж».', 'На берегах намальовано вівчарку, що читає вголос.', 'Між сторінками засушений листочок і крихта печива.', 'Останній напис: «Поверни на полицю. З любов’ю, бібліотекар».'],
  ['У лісі жила лисенятка, яка боялася тиші. Тому співала.', 'Їжак казав: «Тихіше». Сова казала: «Ще раз, з приспівом».', 'Прийшла зима. Пісня замерзла й повисла на гілці бурулькою.', 'Лисенятко подихало на неї, і ліс заспівав посеред січня.', 'Відтоді навіть їжак підспівує. Тихо, але фальшиво.'],
  ['Розділ 1. Гав. Коротко й по суті.', 'Розділ 2. Гав-гав. Уживати, коли прийшов кур’єр.', 'Розділ 3. Тихе «вуф» уві сні. Найвища майстерність.', 'Розділ 4. Мовчати й дивитися на котлету. Це теж гавкати, тільки очима.', 'Підсумок. Після гав зробіть паузу. Вас, можливо, вже почули.'],
  ['Калюжа №1. Біля під’їзду. Класика, глибина по кісточку.', 'Калюжа №7. Парк, під ліхтарем. Увечері в ній два ліхтарі.', 'Калюжа №19. З тонким льодом. Хрумтить, як свіжий сухарик.', 'Калюжа №23. Секретна. Господиня досі обходить її не з того боку.', 'Усі калюжі перевірено особисто. Чотирма лапами.'],
  ['Гаррі був звичайним лабрадором, поки не отримав листа. Листа він з’їв.', 'Прийшло ще сто листів. Це був найкращий день у його житті.', 'У школі чарів його розподілили до факультету тих, хто спить на килимку.', '«Вінгардіум лапіоза!» — і сосиска полетіла. Просто в рот.', 'Зло перемогли обіймами. Бо паличку він теж погриз.'],
  ['Почни з тиші. Вона не незручна, вона просто слухає разом із тобою.', 'Коли друг каже «все нормально», постав чайник.', 'Пес не дає порад. Тому до нього всі й ходять.', 'Не поспішай полагодити. Іноді досить побути поруч.', 'Серце чути краще, коли телефон лежить екраном донизу.']];
/* lines that fit the width */
function wrap(x, s, w) { const L = ['']; for (const q of s.split(' ')) { const t = L[L.length - 1] ? L[L.length - 1] + ' ' + q : q; if (x.measureText(t).width > w && L[L.length - 1]) L.push(q); else L[L.length - 1] = t; } return L; }
const page = (book, i) => canvasTex(384, 512, x => {
  x.fillStyle = '#f6efdf'; x.fillRect(0, 0, 384, 512); const g = x.createLinearGradient(i % 2 ? 0 : 384, 0, i % 2 ? 50 : 334, 0); g.addColorStop(0, 'rgba(90,60,40,.25)'); g.addColorStop(1, 'rgba(90,60,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 384, 512); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#3a2a30';
  if (!i) { x.font = '700 46px Rubik,sans-serif'; const L = wrap(x, BOOKS[book], 320); L.forEach((t, k) => x.fillText(t, 192, 200 + (k - (L.length - 1) / 2) * 56, 320)); x.font = '40px serif'; x.fillText('🐾', 192, 380); return; }
  x.font = '600 38px Rubik,sans-serif'; const L = wrap(x, PAGES[book][i - 1], 320); L.forEach((t, k) => x.fillText(t, 192, 236 + (k - (L.length - 1) / 2) * 50)); x.font = '600 24px Rubik,sans-serif'; x.fillStyle = '#8a7080'; x.fillText(String(i + 1), 192, 470); });
export class Shelf {
  constructor(L) {
    const { C } = L; Object.assign(this, { L, C, held: null, back: [], at: 2, to: 2, way: -1, th: 0, om: 0, v: 0, seat: null, finds: [], found: null }); this.cut(L.z.N.uladder); this.build(); this.hits();
  }
  get here() { return this.C.st.floor === 1; }
  /* further from the eyes on a narrow screen, so that both pages fit */
  far() { return HAND.z * (this.C.cam.aspect < .7 ? 1.2 : 1); }
  /* ---------- the book ---------- */
  make(k) {
    const cover = mat(COVERS[k], .6), paper = mat('#efe6d2', .9), half = s => { const g = new THREE.Group(); g.add(moving(make(q => { q.box(s > 0 ? 0 : -W - .3, s > 0 ? W + .3 : 0, -H / 2 - .25, H / 2 + .25, -.62, -.4, cover, .1); q.box(s > 0 ? .05 : -W, s > 0 ? W : -.05, -H / 2, H / 2, -.4, -.03, paper, .05); }))); return g; };
    const tex = Array.from({ length: 6 }, (_, i) => page(k, i)), M = () => { const m = new THREE.MeshBasicMaterial(); m.userData.free = 1; return m; };
    const o = new THREE.Group(), l = half(-1), r = half(1), lm = M(), rm = M(), fm = M(), bm = M(), plane = (m, dx, z) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(W - .25, H - .2).translate(dx, 0, z), m); return p; };
    l.add(plane(lm, -W / 2 - .05, 0)); r.add(plane(rm, W / 2 + .05, 0)); const leaf = new THREE.Group(); leaf.add(plane(fm, W / 2 + .05, .02)); leaf.add(new THREE.Mesh(new THREE.PlaneGeometry(W - .25, H - .2).rotateY(PI).translate(W / 2 + .05, 0, .018), bm)); leaf.visible = false; /* flattened in depth: a page or a cover that turns right before the eyes would look huge */
    const flat = q => { const w = new THREE.Group(); w.scale.z = .35; w.add(q); return w; }; o.add(flat(l), r, flat(leaf));
    const b = { k, o, l, r, leaf, lm, rm, fm, bm, tex, M: [lm, rm, fm, bm], spread: 0 }; this.pages(b, 0); this.open(b, 0); return b;
  }
  pages(b, s) { b.spread = s; b.lm.map = b.tex[s * 2]; b.rm.map = b.tex[s * 2 + 1]; }
  /* u = 0 closed (the left half lies on the right one), 1 open */
  open(b, u) { b.l.rotation.y = PI * (1 - sm(cl(u))); b.lm.visible = u > .5; }
  free(b) { b.o.removeFromParent(); b.o.traverse(q => q.isMesh && q.geometry.dispose()); b.M.forEach(m => m.dispose()); b.tex.forEach(t => t.dispose()); }
  /* the place on the wall that the player looks at */
  spot() { const { C } = this, { me } = C, d = V(0, 0, -1).transformDirection(C.cam.matrixWorld); let y = me.y, z = 46; if (d.x < -.1) { const t = (FACE - me.x) / d.x; y = me.y + d.y * t; z = me.z + d.z * t; } y = Math.max(9, Math.min(162, y - Y0)); const floor = [...LEVELS].reverse().find(v => v <= z) ?? LEVELS[0]; return { y, z: floor + H / 2 + .3 }; }
  book() {
    const { C } = this; if (this.held || !C.hand.free()) return; this.n = ((this.n ?? Math.floor(Math.random() * 8)) + 3) % 8; const s = this.spot(), b = this.make(this.n); b.shelfY = s.y; b.shelfZ = s.z; this.L.g.add(b.o); b.o.position.set(FACE, Y0 + s.y, s.z); b.o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(-1, 0, 0), V(0, 0, 1), V(0, 1, 0)));
    inHand(C, b.o, true); b.m = flight(b.o, V(HAND.x, HAND.y, this.far()), new THREE.Euler(TILT, 0, 0), .55); b.ph = 'out'; b.t = 0; this.held = b; C.hand.set(this); C.sfx.swoosh();
  }
  turn() { const b = this.held; if (!b || b.ph !== 'read') return; b.next = (b.spread + 1) % 3; b.ph = 'turn'; b.t = 0; b.fm.map = b.tex[b.spread * 2 + 1]; b.bm.map = b.tex[b.next * 2]; b.rm.map = b.tex[b.next * 2 + 1]; b.leaf.visible = true; b.leaf.rotation.y = 0; this.C.noise2(.3, .07, 'highpass', 2200, .7, 0, 5200); }
  shut() { const b = this.held; if (!b || b.ph === 'shut') return; b.leaf.visible = false; this.pages(b, b.ph === 'turn' ? b.next : b.spread); b.ph = 'shut'; b.t = 0; this.C.noise2(.08, .09, 'lowpass', 500, 1, .25); }
  /* at once: the player left the floor, or the hands are needed for something else */
  drop() { const b = this.held; if (!b) return; this.held = null; this.C.hand.clear(this); this.free(b); }
  bookTick(dt) {
    const { C } = this, b = this.held; if (b && (!this.here || !C.playing())) { this.drop(); return; }
    for (let i = this.back.length - 1; i >= 0; i--) { const q = this.back[i]; if (fly(q.m, dt) || !this.here) { this.free(q); this.back.splice(i, 1); if (this.here) C.noise2(.06, .1, 'lowpass', 340, 1); } }
    if (!b) return; const t = b.t += dt; const k = .06 + .84 * C.st.power; for (const m of b.M) m.color.setScalar(k);
    if (b.m && fly(b.m, dt)) b.m = null; if (b.ph === 'out') { if (!b.m) { b.ph = 'open'; b.t = 0; C.noise2(.18, .05, 'highpass', 2600, .8); } return; }
    if (b.ph === 'open') { this.open(b, t / .4); if (t >= .4) { this.open(b, 1); b.ph = 'read'; } }
    else if (b.ph === 'turn') { const u = sm(cl(t / .55)); b.leaf.rotation.y = -PI * u; if (t >= .55) { b.leaf.visible = false; this.pages(b, b.next); b.ph = 'read'; } }
    else if (b.ph === 'shut') { this.open(b, 1 - t / .35); if (t >= .35) { this.open(b, 0); this.held = null; C.hand.clear(this); inHand(C, b.o, false, this.L.g); const q = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(-1, 0, 0), V(0, 0, 1), V(0, 1, 0))); b.m = flight(b.o, V(FACE - 1, Y0 + b.shelfY, b.shelfZ), q, .55, 1, 2); this.back.push(b); C.sfx.swoosh(); } }
    if (this.held === b && !b.m) { b.o.position.set(HAND.x, HAND.y + Math.sin(C.me.bob) * .12, this.far()); b.o.rotation.set(TILT, 0, 0); }
  }
  /* ---------- the ladder ---------- */
  cut(o) {
    if (!o) return; const g = o.geometry, P = g.attributes.position.array, I = g.index.array, keep = [], inn = i => { const x = P[i * 3], y = P[i * 3 + 1] - Y0, z = P[i * 3 + 2]; return x > 49 && x < 66 && y > 102.9 && y < 115.7 && z > -1 && z < 83 && !(y > 109.3 && y < 110.7 && z > 77 && z < 79 && x < 53); };   /* not the bracket of the rail at y = 110 */
    for (let v = 0; v < I.length; v += 3) if (!(inn(I[v]) && inn(I[v + 1]) && inn(I[v + 2]))) keep.push(I[v], I[v + 1], I[v + 2]); this.removed = (I.length - keep.length) / 3; g.setIndex(new THREE.BufferAttribute(new Uint32Array(keep), 1));
  }
  build() {
    const WZ = mat('#7a4f33', .42, { kind: 'woodz', scale: 8, c2: '#573521', bump: .18 }), WY = mat('#7a4f33', .42, { kind: 'wood', scale: 8, c2: '#573521', bump: .18 }), INK = mat('#1f1d26', .45), BRASS = mat('#d9ae5f', .28, { metal: .4 }), foot = 63 - RX;
    const g = this.g = new THREE.Group(); g.name = 'драбина';
    const frame = q => { for (const y of [-HALF, HALF]) { q.tube([[foot, y, 2.2 - RZ], [52.6 - RX, y, 81 - RZ]], .8, WZ); q.torus(0, y, 0, .85, .28, BRASS, 'y', 12); q.box(foot - 1, foot + 1, y - .9, y + .9, 1.9 - RZ, 3 - RZ, INK, .2); } for (let i = 0; i < 9; i++) { const z = 8 + i * 8, x = 63 - 10.4 * z / 81 - RX; q.box(x - 1.4, x + 1.4, -HALF, HALF, z - .5 - RZ, z + .4 - RZ, WY, .2); } };
    const wheel = q => { q.sub(0, 0, 0, { ry: PI / 2 }).cyl(0, 0, -.6, .6, 1.15, INK, 1.15, 12); q.box(-.75, .75, -.18, .18, -1, 1, BRASS, .05); };
    this.rest = make(q => { frame(q); for (const y of [-HALF, HALF]) wheel(q.sub(foot, y, 1.15 - RZ)); }).geometry; const bare = make(frame); this.bare = bare.geometry; this.body = moving(new THREE.Mesh(this.rest, bare.material)); g.add(this.body);
    const w = make(wheel); this.wheels = [-HALF, HALF].map(y => { const o = moving(new THREE.Mesh(w.geometry, w.material)); o.position.set(foot, y, 1.15 - RZ); o.visible = false; g.add(o); return o; }); this.L.put(g, RX, STOPS[this.at], RZ); this.y = STOPS[this.at];
    const s = this.solid = this.C.solidBox(50, 64.5, 0, 0); s.dyn = 1; this.block(this.y);
  }
  block(y) { this.solid.y0 = Y0 + y - HALF - 1; this.solid.y1 = Y0 + y + HALF + 1; }
  /* the strip in which the ladder lives is closed for people at every stop: their map of the room (nav.js) is made once */
  ghost() { return [50, 64.5, Y0 + STOPS[0] - 7, Y0 + STOPS[2] + 7]; }
  /* somebody between the ladder and the place where it rolls to */
  inWay(a, b) { const lo = Math.min(a, b) - HALF - 1, hi = Math.max(a, b) + HALF + 1, at = (x, y, r) => x < 65 + r && x > 40 && y - Y0 > lo - r && y - Y0 < hi + r; const { me, P } = this.C; if (at(me.x, me.y, 5)) return 'me'; for (const k in P) { const p = P[k], r = p.root.position; if (p.root.visible && p.root.parent && at(r.x, r.y, 5)) return 'they'; } return ''; }
  roll() {
    const { C } = this; if (this.to !== this.at || this.seat) return; if (this.at === 0) this.way = 1; else if (this.at === 2) this.way = -1; const to = this.at + this.way, q = this.inWay(STOPS[this.at], STOPS[to]); if (q) return C.toast(q === 'me' ? 'Відійди з дороги, драбина поїде 🪜' : 'Там хтось стоїть. Зачекаймо 🪜');
    this.go(to);
  }
  go(to) {
    const { C } = this;
    /* the two dark spots that its feet left in the baked light of the floor, painted over when it first rolls away */
    if (!this.cleaned) { this.cleaned = 1; for (const y of [104, 114.6]) clean(this.L.z.shell, 63, Y0 + y, 3.2); }
    this.to = to; this.t = 0; this.from = this.y; this.d = Math.abs(STOPS[to] - this.y) / 30 + .3; C.noise2(this.d, .07, 'lowpass', 420, 1.4); C.noise2(this.d, .018, 'bandpass', 3100, 6); C.sfx.creak();
  }
  climb() { const { C } = this; if (C.me.seat || this.to !== this.at) return; C.sit(66, Y0 + this.y, 84, PI / 2, [72, Y0 + this.y]); this.seat = C.me.seat; C.me.pitch = -.36; C.sfx.creak(); for (let i = 1; i < 4; i++) C.noise2(.06, .09, 'lowpass', 420, 2, i * .14); this.om += .12; }
  /* something on the top shelf */
  peek() {
    const { C } = this, y = C.me.y; if (this.found) return; if (!this.finds.length) this.finds = [0, 1, 2, 3, 4].sort(() => Math.random() - .5); const k = this.finds.pop(), o = moving(make(q => this.thing(q, k))); o.position.set(50.5, y + (Math.random() - .5) * 4, 73.5); this.L.g.add(o); this.found = { o, t: 0, z: 73.5 };
    C.noise2(.2, .05, 'bandpass', 1400, 1); [988, 1319, 1760].forEach((f, i) => C.tone(f, .25, 'sine', .045, .15 + i * .09)); C.say('lad', ['Паперова зірочка! Хтось загадав бажання ⭐', 'Іграшкова мишка. Кім шукав її з літа 🐭', 'Маленький ключик. Від чого ж він? 🗝️', 'Старе фото: цуценя в святковій шапці 📷', 'Шкарпетка! Та сама, з оголошення 🧦'][k], () => V(54, y - 3, 82), 4);
    C.FX.burst(V(55, y, 76), ['✨'], 5);
  }
  thing(q, k) {
    if (k === 0) { const Y = mat('#ffd166', .4, { emit: .25 }); for (let i = 0; i < 5; i++) { const a = i * PI * .4; q.tube([[0, 0, 0], [0, Math.sin(a) * 1.7, Math.cos(a) * 1.7]], [.75, .05], Y); } }
    else if (k === 1) { const G = mat('#9a95a8', .8), P = mat('#e8a0b0', .6); q.se(0, 0, 0, .9, 1.7, .9, G); q.ball(0, 1.6, .2, .65, G); for (const s of [-1, 1]) { q.ball(0, 1.3, .2 + s * .75, .4, P); } q.tube([[0, -1.6, 0], [0, -2.6, .4], [0, -3.2, -.3]], .12, P); }
    else if (k === 2) { const B = mat('#d9ae5f', .25, { metal: .6 }); q.torus(0, -1.2, 0, .8, .26, B, 'x', 20); q.tube([[0, -.4, 0], [0, 2, 0]], .26, B); q.tube([[0, 1.3, 0], [0, 1.3, -.8]], .2, B); q.tube([[0, 2, 0], [0, 2, -.9]], .2, B); }
    else if (k === 3) { q.box(-.1, .1, -1.8, 1.8, -2.1, 2.1, mat('#f6f1e4', .6), .05); q.box(.08, .14, -1.45, 1.45, -1.2, 1.75, mat('#6a8ab0', .6), .02); q.se(.18, 0, -.2, .1, .8, .7, mat('#6a4a30', .7)); q.se(.2, 0, .8, .1, .55, .6, mat('#c9424a', .5)); q.ball(.22, 0, 1.5, .25, mat('#ffffff', .5)); }
    else { const C_ = mat('#4f8a8a', .9), S = mat('#ffd166', .9); q.tube([[0, -.5, 1.8], [0, -.5, -.4], [0, .2, -1.2], [0, 1.6, -1.3]], .75, C_, { round: true }); q.torus(0, -.5, 1.4, .76, .18, S, 'z', 16); q.torus(0, -.5, .7, .76, .18, S, 'z', 16); }
  }
  hits() {
    const { C } = this, box = () => [50, 65, Y0 + this.y - HALF - 1, Y0 + this.y + HALF + 1, 0, 82];
    C.hit({ box, name: 'Драбина', when: () => C.me.seat !== this.seat || !this.seat, e: () => this.to !== this.at ? ['їде…', () => { }] : ['покотити', () => this.roll()], f: () => this.to !== this.at || C.me.seat ? null : ['залізти', () => this.climb()] });
    /* on the ladder: these stand before everything else while the hands are free */
    C.hit({ box: () => { const c = C.cam.position; return [c.x - 2, c.x + 2, c.y - 2, c.y + 2, c.z - 2, c.z + 2]; }, name: 'Драбина', when: () => !!this.seat && C.me.seat === this.seat && C.hand.it !== this, e: () => this.upThere(), f: ['злізти', () => C.stand()] });
    C.hand.hits(() => !!this.held && !C.me.on && this.held.ph !== 'shut', '', () => [this.held.spread === 2 ? 'гортати спочатку' : 'перегорнути', () => this.turn()], ['поставити на полицю', () => this.shut()]);
  }
  /* E on the ladder: what the thing in the hand does; with free hands, a look at the top shelf */
  upThere() { const { C } = this, c = this.L.coffee, k = c.held; if (k) return k.lvl > 0 ? ['зробити ковток', () => c.drink()] : ['віднести чашку на столик', () => c.home(k)]; if (C.hand.it) return C.hand.act(); return ['зазирнути на верхню полицю', () => this.peek()]; }
  tick(dt) {
    const { C } = this; this.bookTick(dt); if (this.seat && C.me.seat !== this.seat) this.seat = null;
    const f = this.found; if (f) { f.t += dt; f.o.position.z = f.z + sm(cl(f.t / .5)) * 6 + Math.sin(f.t * 3) * .25; f.o.position.x = 50.5 + 6.5 * sm(cl(f.t / .5)); f.o.rotation.z = Math.sin(f.t * 2) * .7; f.o.scale.setScalar(1 - sm(cl((f.t - 3.4) / .5))); if (f.t > 3.9 || !this.here) { f.o.removeFromParent(); f.o.geometry.dispose(); this.found = null; } }
    if (!this.here && this.to === this.at) return; let v = 0;
    if (this.to !== this.at) { const y1 = STOPS[this.to]; const next = Math.min(1, this.t + dt / this.d), y = this.from + (y1 - this.from) * sm(next); if (this.inWay(this.y, y) === 'me') { if (!this.warned) { this.warned = 1; C.toast('Ой! Драбина чекає, поки відійдеш 🪜'); } } else { v = (y - this.y) / Math.max(dt, .001); this.t = next; this.y = y; if (next >= 1) { this.at = this.to; this.warned = 0; C.noise2(.08, .16, 'lowpass', 300, 1); C.tone(1240, .18, 'sine', .025); } } }
    /* a light swing: the foot lags behind when it starts and runs on when it stops */
    this.om += (-this.th * 40 - this.om * 3.2) * dt - (v - this.v) * .0016; this.v = v; this.th = Math.max(-.035, Math.min(.035, this.th + this.om * dt));
    this.g.position.y = Y0 + this.y; this.g.rotation.x = this.th; const rolls = this.to !== this.at; this.body.geometry = rolls ? this.bare : this.rest; for (const w of this.wheels) { w.visible = rolls; w.rotation.x -= v * dt / 1.15; } this.block(this.y);
  }
}
