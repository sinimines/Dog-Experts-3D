/* Guests: call anyone from the team. They ring the bell, come in, walk to where you asked them and make themselves at home. */
import * as THREE from 'three';
import { Person } from './people.js';
import { moving } from './render.js';
import { route, freeSpot } from './nav.js';
import DATA from './people-data.json';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), pick = a => a[Math.floor(Math.random() * a.length)];
export const HOMIES = ['Ashlyn', 'Teresa', 'Ave', 'Lisa', 'Daimon'];
export const EVERYONE = DATA.agents.filter(a => a.name !== 'Courier');
const TEAMS = { dog: 'Dog Experts', gs: 'General Support', qc: 'CX', mgr: 'Managers & TL', ai: 'AI Automation', rep: 'Reputation', head: 'Head of Support' };
const SAY = { _: ['З Новим роком! 🎄', 'Ще по какао? ☕', 'Обожнюю цю команду 💛', 'Бажаю спокійних змін!', 'Оце у вас затишно!'], gs: ['Черга порожня — диво!', 'Чим можу допомогти? 🎧'], qc: ['CSAT 100% 🎉', 'Перевіряю якість… какао 🔍'], mgr: ['Планування на 2027? Після свят! 📊', 'Сьогодні без стендапів!'], ai: ['Автоматизуємо це! 🤖', 'Бот уже відповів ⚡'], rep: ['5 зірок ⭐⭐⭐⭐⭐', 'Дякуємо за відгук!'], head: ['Пишаюся вами! 💛', 'Чудовий рік, команда!'],
  Julie: ['Справа ще відкрита 🕵️'], Rose: ['Карти кажуть: какао ☕', 'Бачу хороший день 🔮'], Sarah: ['Ще один стразик… 💎'], Lily: ['Ще одна глава! 📖'], Matthew: ['Весь світ — сцена! 🎭'], Nastya: ['Як ти? Давай 1:1 ☕'], Daryna: ['Як тобі в команді? Поговорімо 💛'], Ashley: ['Номер 4 — синій! 🎨'], Taylor: ['Ще одну серію? 📺'], Bobert: ['Цей трек — вогонь 🎧', 'Не відволікайте, я у вайбі 😎'], Bohdan: ['Автоматизуємо все! 🤖'], Borys: ['Новий сценарій готовий ⚙️'], Alina: ['Ви найкращі! 💛'], April: ['Хто сховав ліхтарик? 🔦'] };
const PX = 236, PY = -196; export const SEAT = [[0, -1], [-.86, -.62], [-.86, .62], [0, 1], [.86, .62], [.86, -.62]].map(([a, b]) => { const x = PX + a * 51, y = PY + b * (a ? 39 : 41), d = Math.hypot(PX - x, PY - y); return { x: x + (PX - x) / d * 2, y: y + (PY - y) / d * 2, z: 12.2, yaw: Math.atan2(PX - x, -(PY - y)), a, b }; });
export const CUSH = [[91, -56], [118, -58], [76, -82], [118, -104], [92, -108]], HK = [101, -83];
const at = (x, y, z, yaw, legs = '', o = {}) => ({ x, y, z, yaw, legs, ...o });
const PLACES = { poker: [1, 2, 3, 4, 5].map(i => ({ ...SEAT[i], legs: 'sit', i })), hookah: [0, 1, 2, 3, 4].map(i => ({ x: CUSH[i][0], y: CUSH[i][1], z: 10.6, yaw: Math.atan2(HK[0] - CUSH[i][0], -(HK[1] - CUSH[i][1])), legs: 'sit', i })),
  home: [at(187, -270.5, 14.2, PI, 'sit'), at(213, -270.5, 14.2, PI, 'sit'), at(256, -143, 16.4, PI, 'sit', { cup: 1 }), at(279, -143, 16.4, PI, 'sit', { cup: 1 }), at(302, -143, 16.4, PI, 'sit', { cup: 1 }), at(306, -222, 0, 2.2, '', { cup: 1 }), at(306, -164, 0, 1.1), at(164, -178, 0, -PI / 2), at(164, -128, 0, -PI / 2), at(32, -70, 0, 1.5, '', { cup: 1 }), at(-108, -188, 0, 1.2), at(82, -226, 0, -.5), at(-96, -118, 0, 1.6, '', { cup: 1 })] };
export class Guests {
  constructor(C) { this.C = C; this.A = {}; this.cache = {}; this.sel = 'home'; this.max = 10; this.ui(); }
  get list() { return Object.values(this.A); } at(dest) { return this.list.filter(a => a.dest === dest && a.mode === 'there'); }
  taken(dest, i) { return this.list.some(a => a.dest === dest && a.slot === i && a.mode !== 'leave') || (dest === 'hookah' && this.C.me.cush === i); }
  person(n) { const { P, scene } = this.C; if (P[n]) return P[n]; const p = this.cache[n] || (this.cache[n] = new Person(n)); moving(p.root); return p; }
  invite(n, dest = this.sel, quiet) {
    const { C } = this, i = PLACES[dest].findIndex((_, k) => !this.taken(dest, k)); let a = this.A[n]; if (a && a.dest === dest && a.mode !== 'leave') return false;
    if (i < 0) { C.toast(dest === 'poker' ? 'За столом уже немає місця' : dest === 'hookah' ? 'Усі подушки зайняті' : 'Уже повна хата! 😄'); return false; }
    const p = this.person(n), resident = HOMIES.includes(n); if (!a && !resident && this.list.filter(q => !HOMIES.includes(q.n)).length >= this.max) { C.toast('У будиночку вже ' + this.max + ' гостей, більше не влізе 😄'); return false; }
    if (!a) { a = this.A[n] = { n, p, resident }; if (!C.P[n]) { C.P[n] = p; C.scene.add(p.root); p.sh = null; p.place(-152 - Math.random() * 6, -114, -1, PI / 2); a.arrive = C.T() + 1.1 + (this.queue = Math.max(0, (this.queueT || 0) - C.T())); this.queueT = a.arrive + .3; C.bell(); } p.eng = 0; }
    if (p.onSkates) { p.skates(false); C.N.skates.visible = true; } if (n === 'Ave') C.skating(false); p.reach = [null, null];
    a.dest = dest; a.slot = i; a.seat = PLACES[dest][i]; a.mode = 'walk'; a.path = null; if (!quiet && (resident || !a.arrive)) C.say(n, dest === 'poker' ? 'Покер? Я в грі! ♠️' : dest === 'hookah' ? 'На кальян? Іду! 💨' : 'Уже йду! 👋'); this.draw(); return true;
  }
  bye(n) { const a = this.A[n]; if (!a) return; this.C.say(n, a.resident ? 'Добре, піду до своїх справ 🙂' : pick(['Дякую, було круто! 👋', 'Бувайте! З Новим роком! 🎄'])); a.mode = 'leave'; a.path = null; this.draw(); }
  free(n) { return !!this.A[n]; }
  tick(dt) {
    const { C } = this, T = C.T(); for (const a of this.list) { const p = a.p, r = p.root.position; p.eyes = 'open'; p.mood = '';
      if (a.arrive) { if (T < a.arrive) { p.root.visible = false; continue; } a.arrive = 0; p.root.visible = true; C.openDoor(2.6); }
      if (a.mode === 'walk' || a.mode === 'leave') {
        if (!a.path) { const goal = a.mode === 'walk' ? a.seat : a.resident ? C.HOME[a.n] : { x: -152, y: -114 }; let x = r.x, y = r.y; if (r.z > 4) { [x, y] = freeSpot(x, y); C.glide(p, x, y, 0, p.yaw, '', .45); } a.goal = goal; const out = x < -126; a.path = out ? [[-114, -114], ...route(-114, -114, goal.x, goal.y)] : goal.x < -130 ? [...route(x, y, -114, -114), [-152, -114]] : route(x, y, goal.x, goal.y); a.last = a.path.length > 1 ? a.path[a.path.length - 2] : null; }
        p.hold(null); if (p.gl) continue; p.setPose('rest', ''); if ((p.eng || 0) > T) { p.speed = 0; p.yawTo = C.faceMe(p); continue; }
        const [tx, ty] = a.path[0], lastLeg = a.path.length === 1; if (a.mode === 'leave' && !a.resident && a.path.length <= 2 && r.x < -84) C.openDoor(2.2);
        if (Math.hypot(C.me.x - r.x, C.me.y - r.y) < 11 && !lastLeg && !C.me.seat) { const s = Math.atan2(r.y - C.me.y, r.x - C.me.x); r.x += Math.cos(s) * 16 * dt; r.y += Math.sin(s) * 16 * dt; }
        if (C.go(p, tx, ty, 52, dt)) { a.path.shift(); if (!a.path.length) { p.speed = 0; if (a.mode === 'walk') { a.mode = 'there'; a.t = 0; const s = a.seat; C.glide(p, s.x, s.y, s.z || C.floorZ(s.x, s.y), s.yaw, s.legs, s.legs ? .55 : .3); a.say = T + 3 + Math.random() * 14; } else { delete this.A[a.n]; if (a.resident) { const h = C.HOME[a.n]; C.glide(p, h.x, h.y, h.z, h.yaw, h.legs || '', .5); } else { C.scene.remove(p.root); delete C.P[a.n]; } this.draw(); } } }
        continue; }
      if (p.gl) continue; a.t += dt; p.speed = 0; const s = a.seat, eng = (p.eng || 0) > T; p.yawTo = eng && !s.legs ? C.faceMe(p) : s.yaw;
      if (a.dest === 'poker') { C.poker.pose(a); } else if (a.dest === 'hookah') C.hookah.pose(a, dt); else { p.hold(s.cup ? 'cup' : null); p.setPose(s.cup ? ((a.t % 9) < 2.2 ? 'drink' : 'cup') : 'rest', s.legs); if ((a.t % 9) < dt) p.poseT = 0; if (T > a.say) { a.say = T + 16 + Math.random() * 26; if (Math.hypot(C.me.x - r.x, C.me.y - r.y) < 150) C.say(a.n, this.line(a.n)); } }
    }
  }
  line(n) { const a = EVERYONE.find(q => q.name === n); return pick([...(SAY[n] || []), ...(SAY[n] || []), ...(SAY[a.team] || []), ...SAY._]); }
  /* ---------- the list with portraits ---------- */
  ui() { const d = this.el = document.createElement('div'); d.id = 'inv'; d.className = 'hide'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Запросити гостей'); d.innerHTML = '<div class="box"><header><h2>Кого покликати?</h2><button type="button" class="x" aria-label="Закрити">✕</button></header><div class="tabs" role="tablist"></div><div class="grid"></div><footer><button type="button" class="all">Попрощатися з усіма</button><button type="button" class="ok">Готово</button></footer></div>'; document.body.appendChild(d);
    const tabs = d.querySelector('.tabs'); this.tabs = [['home', 'Просто в гості'], ['poker', 'За покерний стіл'], ['hookah', 'На кальян']].map(([k, t]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('role', 'tab'); b.onclick = () => { this.sel = k; this.draw(); }; tabs.appendChild(b); b.k = k; return b; });
    this.cards = {}; const g = d.querySelector('.grid'); for (const a of EVERYONE) { const b = document.createElement('button'); b.type = 'button'; b.className = 'who'; const c = document.createElement('canvas'); c.width = c.height = 112; const n = document.createElement('b'), t = document.createElement('small'); n.textContent = a.name; b.append(c, n, t); b.onclick = () => { const q = this.A[a.name]; if (q && q.dest === this.sel && q.mode !== 'leave') this.bye(a.name); else this.invite(a.name); }; g.appendChild(b); this.cards[a.name] = { b, c, t, a }; }
    d.querySelector('.x').onclick = d.querySelector('.ok').onclick = () => this.close(); d.querySelector('.all').onclick = () => { for (const a of this.list) if (a.mode !== 'leave') this.bye(a.n); }; d.addEventListener('pointerdown', e => { if (e.target === d) this.close(); }); }
  open(dest) { if (dest) this.sel = dest; this.el.classList.remove('hide'); this.C.pause(true); this.draw(); this.todo = this.todo || EVERYONE.map(a => a.name); this.shown = true; this.el.querySelector('.ok').focus(); }
  close() { this.el.classList.add('hide'); this.shown = false; this.C.pause(false); }
  draw() { const W = { home: 'у гостях', poker: 'за покером', hookah: 'на кальяні' }; for (const b of this.tabs) b.setAttribute('aria-selected', b.k === this.sel); for (const n in this.cards) { const { b, t, a } = this.cards[n], q = this.A[n], on = q && q.mode !== 'leave'; b.classList.toggle('on', !!on && q.dest === this.sel); b.classList.toggle('in', !!on); t.textContent = on ? (q.mode === 'there' ? W[q.dest] : 'вже йде…') : HOMIES.includes(n) ? 'удома' : TEAMS[a.team]; } }
  /* portraits are photographed one per frame with the real 3D people */
  portrait(R) { if (!this.shown || !this.todo || !this.todo.length) return; const n = this.todo.shift(), S = 112, { c } = this.cards[n]; if (!this.pr) { this.pr = new THREE.WebGLRenderTarget(S * 2, S * 2, { samples: 4 }); this.ps = new THREE.Scene(); this.pc = new THREE.PerspectiveCamera(24, 1, 1, 200); this.pc.up.set(0, 0, 1); }
    const p = this.cache[n] || (this.cache[n] = this.C.P[n] || new Person(n)), par = p.root.parent, save = p.root.position.clone(), rz = p.root.rotation.z, vis = p.root.visible; this.ps.environment = this.C.scene.environment; this.ps.environmentIntensity = .8; this.ps.background = new THREE.Color(DATA.teams[p.a.team]).multiplyScalar(.5); this.ps.add(p.root); p.root.visible = true; p.root.position.set(-10, -200, 6); p.root.rotation.z = .3; const eo = p.eO.visible, ec = p.eC.visible; p.eO.visible = true; p.eC.visible = false; const h = p.headPos(V()); this.pc.position.set(h.x + 1, h.y - 47, h.z + 3); this.pc.lookAt(h.x, h.y, h.z - 1.2);
    R.setRenderTarget(this.pr); R.clear(); R.render(this.ps, this.pc); const px = new Uint8Array(S * S * 16); R.readRenderTargetPixels(this.pr, 0, 0, S * 2, S * 2, px); R.setRenderTarget(null); const t = document.createElement('canvas'); t.width = t.height = S * 2; const x = t.getContext('2d'), im = x.createImageData(S * 2, S * 2); for (let j = 0; j < S * 2; j++) for (let i = 0; i < S * 2; i++) { const a = (j * S * 2 + i) * 4, b = ((S * 2 - 1 - j) * S * 2 + i) * 4; for (let k = 0; k < 3; k++) im.data[a + k] = 255 * Math.pow(px[b + k] / 255, 1 / 2.2); im.data[a + 3] = 255; } x.putImageData(im, 0, 0); const o = c.getContext('2d'); o.imageSmoothingQuality = 'high'; o.drawImage(t, 0, 0, S, S);
    this.ps.remove(p.root); p.eO.visible = eo; p.eC.visible = ec; p.root.position.copy(save); p.root.rotation.z = rz; p.root.visible = vis; if (par) par.add(p.root); }
}
