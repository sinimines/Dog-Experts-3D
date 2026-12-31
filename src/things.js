/* The second life of every thing in the house. Whatever could only say a line now also does something, built from what the game already has: one pair of hands (hand.js), springs, sounds, lights, people.
   look()   small things are taken into the hand out of the baked room itself, used there (shaken, sniffed, tossed, read …), shown to people and put back;
   find()   sixteen hidden finds: sofas, pockets, mats, drawers. What was found is remembered;
   pane()   glass one can breathe on and draw with a finger;
   wish()   candles: make a wish and blow them out at the right moment;
   the rest is made one by one, room by room, at the end of the file.
   Nothing here changes what E and F did before: a new action takes the free key, F first, then R. */
import * as THREE from 'three';
import { LITMAT, make, mat } from './mesh.js';
import { moving } from './render.js';
import { canvasTex } from './fx.js';
import { flight, fly } from './hand.js';
import { Grip } from './snack.js';
import { relight } from './zone.js';
import { SND, loop, noise, tone } from './audio.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)], val = v => typeof v === 'function' ? v() : v, turns = L => { let i = 0; return () => L[i++ % L.length]; }, rnd = k => (Math.random() - .5) * k;
const KEY = 'dx-things', KINDS = ['lofi', 'disco', 'jingle'], TAPE = { lofi: 'лоу-фай 🎧', disco: 'диско 🪩', jingle: '«Jingle Bells» 🔔' };
const SKIP = /shell$|trim$|rug$|^porch$|^door$|^fdoor$|дверцята|ліфт|річ/;

/* ---------- a thing out of the baked room ---------- */
/* islands of triangles that lie wholly inside the box; those that reach outside (a shelf, a worktop) stay. Everything in room coordinates */
function islands(mesh, b) {
  const g = mesh.geometry, P = g.attributes.position, I = g.index.array, M = mesh.matrixWorld.elements, n = P.count, inn = new Uint8Array(n), W = new Float32Array(n * 3); let any = false;
  for (let i = 0; i < n; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = M[0] * x + M[4] * y + M[8] * z + M[12], c = M[1] * x + M[5] * y + M[9] * z + M[13], d = M[2] * x + M[6] * y + M[10] * z + M[14]; W[i * 3] = a; W[i * 3 + 1] = c; W[i * 3 + 2] = d; if (a > b[0] && a < b[1] && c > b[2] && c < b[3] && d > b[4] && d < b[5]) { inn[i] = 1; any = true; } }
  if (!any) return [];
  const id = new Map(), at = new Int32Array(n).fill(-1), up = []; for (let i = 0; i < n; i++) if (inn[i]) { const k = Math.round(W[i * 3] * 50) + ',' + Math.round(W[i * 3 + 1] * 50) + ',' + Math.round(W[i * 3 + 2] * 50); let q = id.get(k); if (q === undefined) { q = up.length; id.set(k, q); up.push(q); } at[i] = q; }
  const root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, bad = new Set(), T = []; for (let i = 0; i < I.length; i += 3) { if (I[i] === I[i + 1] && I[i] === I[i + 2]) continue /* taken out by loose() */; const L = [I[i], I[i + 1], I[i + 2]], k = inn[L[0]] + inn[L[1]] + inn[L[2]]; if (k === 3) { const r = root(at[L[0]]); up[root(at[L[1]])] = r; up[root(at[L[2]])] = root(r); T.push(i); } else if (k) for (const v of L) if (inn[v]) bad.add(at[v]); }
  const out = new Set([...bad].map(root)), by = new Map(); for (const i of T) { const r = root(at[I[i]]); if (out.has(r)) continue; let q = by.get(r); if (!q) by.set(r, q = { mesh, W, t: [], b: [1e9, -1e9, 1e9, -1e9, 1e9, -1e9] }); q.t.push(i); for (let k = 0; k < 3; k++) { const v = I[i + k] * 3; for (let a = 0; a < 3; a++) { q.b[a * 2] = Math.min(q.b[a * 2], W[v + a]); q.b[a * 2 + 1] = Math.max(q.b[a * 2 + 1], W[v + a]); } } }
  return [...by.values()];
}
const meet = (a, b, k) => { for (const i of [0, 2]) if (Math.min(a[i + 1], b[i + 1]) - Math.max(a[i], b[i]) < Math.max(.04, k * Math.min(a[i + 1] - a[i], b[i + 1] - b[i]))) return false; return Math.min(a[5], b[5]) - Math.max(a[4], b[4]) > -.35; };
/* pieces that touch are one thing: the glass, the lid and the label of a jar. k: how much of the smaller one has to overlap, where the neighbours stand close */
function things(L, k = 0) { const G = []; for (const q of L) { const on = G.filter(g => g.L.some(p => meet(p.b, q.b, k))), g = { L: [q] }; for (const o of on) { g.L.push(...o.L); G.splice(G.indexOf(o), 1); } G.push(g); } for (const g of G) g.b = g.L.reduce((a, q) => a.map((v, i) => i % 2 ? Math.max(v, q.b[i]) : Math.min(v, q.b[i])), [1e9, -1e9, 1e9, -1e9, 1e9, -1e9]); return G; }
/* a loose copy, its middle at 0. The original stays where it is, only without these triangles */
function loose(g) {
  const c = V((g.b[0] + g.b[1]) / 2, (g.b[2] + g.b[3]) / 2, (g.b[4] + g.b[5]) / 2), o = new THREE.Group(), by = new Map(); for (const q of g.L) { const e = by.get(q.mesh); e ? e.t.push(...q.t) : by.set(q.mesh, { W: q.W, t: [...q.t] }); } const back = [];
  for (const [m, { W, t }] of by) { const src = m.geometry, I = src.index.array, set = new Set(t), map = new Map(), ids = [], ix = [], stay = []; for (let i = 0; i < I.length; i += 3) if (!set.has(i)) stay.push(I[i], I[i + 1], I[i + 2]); else for (let k = 0; k < 3; k++) { const v = I[i + k]; if (!map.has(v)) { map.set(v, ids.length); ids.push(v); } ix.push(map.get(v)); }
    const h = new THREE.BufferGeometry(), pos = new Float32Array(ids.length * 3), nor = new Float32Array(ids.length * 3), N = src.attributes.normal, nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld), v = V(); ids.forEach((i, j) => { pos[j * 3] = W[i * 3] - c.x; pos[j * 3 + 1] = W[i * 3 + 1] - c.y; pos[j * 3 + 2] = W[i * 3 + 2] - c.z; if (N) { v.set(N.getX(i), N.getY(i), N.getZ(i)).applyMatrix3(nm).normalize(); v.toArray(nor, j * 3); } });
    h.setAttribute('position', new THREE.BufferAttribute(pos, 3)); h.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); for (const k of ['mi', 'uv']) { const a = src.attributes[k]; if (!a) continue; const d = new a.array.constructor(ids.length * a.itemSize); ids.forEach((i, j) => { for (let s = 0; s < a.itemSize; s++) d[j * a.itemSize + s] = a.array[i * a.itemSize + s]; }); h.setAttribute(k, new THREE.BufferAttribute(d, a.itemSize, a.normalized)); } h.setIndex(ix);
    o.add(new THREE.Mesh(h, src.attributes.mi ? LITMAT : m.material));
    /* out of the room = its triangles shrink to a point, in place */
    const full = src.index, was = t.map(i => [full.array[i], full.array[i + 1], full.array[i + 2]]); for (const i of t) full.array[i + 1] = full.array[i + 2] = full.array[i]; full.needsUpdate = true; back.push(() => { t.forEach((i, j) => full.array.set(was[j], i)); full.needsUpdate = true; }); }
  const m0 = g.L[0].mesh, at0 = c.clone().applyMatrix4(m0.matrixWorld.clone().invert()); o.position.copy(c); return { o, home: () => m0.localToWorld(at0.clone()), size: [g.b[1] - g.b[0], g.b[3] - g.b[2], g.b[5] - g.b[4]], undo: () => back.forEach(f => f()) };
}

/* ---------- what can be done with a thing in the hand: a label, seconds, sound, movement (o: the thing, u: 0 … 1) ---------- */
const DO = {
  shake: { t: 'струсити', d: .9, s: C => C.sfx.shake(), m: (H, u) => { const k = Math.sin(u * PI); H.p.x += Math.sin(u * 44) * .35 * k; H.r.z += Math.sin(u * 44 + 1) * .3 * k; } },
  pour: { t: 'сипнути трішки', d: 1.3, s: C => C.sfx.kibble(), m: (H, u) => { H.r.z += 1.9 * sm(u * 4) * sm((1 - u) * 4); H.p.y += .8 * Math.sin(u * PI); if (u > .25 && u < .75) H.dust('puff', .5, '#fff4dc'); } },
  sniff: { t: 'понюхати', d: 1.3, near: 1, s: C => C.sfx.exhale(.5) },
  read: { t: 'перегорнути', d: .8, near: .8, s: () => noise(.25, .1, 'highpass', 2600, 1), m: (H, u) => { H.r.y += Math.sin(u * PI) * .7; } },
  ring: { t: 'дзенькнути', d: .7, s: C => C.sfx.glass(), m: (H, u) => { H.r.z += Math.sin(u * 40) * .16 * (1 - u); } },
  squeeze: { t: 'стиснути', d: .8, s: C => C.sfx.pat(), m: (H, u) => { const k = Math.sin(u * PI * 3) * (1 - u) * .32; H.s.set(1 + k, 1 + k, 1 - k); } },
  toss: { t: 'підкинути', d: .85, s: C => C.sfx.swoosh(), m: (H, u) => { H.p.y += 4 * 5.6 * u * (1 - u); H.r.x += u * 2 * PI; } },
  curl: { t: 'підняти', d: 1.2, s: C => C.sfx.chips(), m: (H, u) => { const k = Math.sin(u * PI); H.p.y += 2.6 * k; H.p.z += 1.2 * k; H.hand = [0, 2.6 * k, 1.2 * k]; } },
  sip: { t: 'ковтнути', d: 1.3, near: 1.1, s: C => C.after(.45, () => tone(290, .09, 'sine', .1, 0, 180)), m: (H, u) => { H.r.x += .8 * Math.sin(u * PI); } }
};
const NICE = ['О, покажи ближче! 😍', 'Гарна річ! Тільки поверни на місце 😄', 'Обережно, вона улюблена! 💛', 'Ого, а це звідки? 👀', 'Мені теж таке треба ✨'];

/* ---------- the finds ---------- */
const FINDS = [
  ['sofa', 'main:Диван', 'f', null, '📺', 'пульт від телевізора, якого немає'], ['mat', 'main:Килимок', 'f', 'зазирнути під килимок', '🔑', 'запасний ключ'], ['cushion', 'main:Подушки', 'f', 'пошукати під подушками', '🧦', 'шкарпетка Lisa з пальмами'], ['toys', 'main:Кошик з іграшками', 'r', 'перерити до дна', '🎾', 'найперший мʼячик Арні'],
  ['pic', 'main:Картина', 'f', 'зазирнути за картину', '💌', 'записка «Ви моя найкраща команда»'],
  ['leather', 'poker:Шкіряний диванчик', 'f', 'пошукати між подушками', '♠️', 'загублений туз Dean’а'], ['barman', 'poker:Шафка бармена', 'f', 'пошукати в глибині', '📜', 'бабусин рецепт глінтвейну'], ['tumba', 'poker:Тумба', 'f', 'зазирнути за корм', '🩴', 'другий капець із пари'],
  ['kbench', 'kit:Лавка біля вікна', 'f', 'помацати під подушкою', '🥄', 'улюблена ложка Анастасії'], ['kpic', 'kit:Картина', 'f', 'зазирнути за картину', '🗝️', 'ключик від скрині'],
  ['ltsofa', 'lib:Диванчик', 'f', 'пошукати між подушками', '🔖', 'закладка з таксою'], ['lwin', 'lib:Місце біля вікна', 'f', 'помацати під подушкою', '🖊️', 'ручка, яку шукали пів року'],
  ['gbench', 'gym:Лавка', 'f', 'зазирнути під лавку', '⏱️', 'секундомір'], ['bport', 'bath:Портрет у ванні', 'f', 'зазирнути за портрет', '🦆', 'дуже маленька качечка'], ['coat', 'ward:Вішак', 'f', 'внутрішня кишеня', '🎟️', 'квиток на ковзанку'], ['screen', 'ward:Ширма', 'f', 'пошукати за ширмою', '🎀', 'бантик Бейліс']
];
const HINT = { sofa: 'великий диван', mat: 'біля входу', cushion: 'подушки на підлозі', toys: 'кошик іграшок', pic: 'картина у вітальні', leather: 'диванчик у покерній', barman: 'бар', tumba: 'під акваріумом', kbench: 'лавка на кухні', kpic: 'картина на кухні', ltsofa: 'диванчик у бібліотеці', lwin: 'вікно бібліотеки', gbench: 'спортзал', bport: 'ванна', coat: 'вішак у гардеробній', screen: 'ширма' };

export class Things {
  constructor(C, hits) {
    Object.assign(this, { C, hits, jobs: [], ticks: [], mode: null, miss: [] }); let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* broken or forbidden */ } this.found = new Set(s && Array.isArray(s.found) ? s.found : []); this.best = s && s.best || {};
    this.old = hits.slice(); this.grip = new Grip(C); this.H = { p: V(0, 0, 0), r: new THREE.Euler(), s: V(1, 1, 1), dust: (e, size, color) => this.dust(e, size, color) }; this.pivot = new THREE.Group(); this.grip.rig.add(this.pivot);
    /* whatever is in the hand answers first, wherever one looks */
    const { me } = C; C.hit({ zone: '*', reach: 1e4, when: () => !!this.mode, box: () => [me.x - 9, me.x + 9, me.y - 9, me.y + 9, me.z - 60, me.z + 60], get name() { return ''; }, e: () => this.mode && this.mode.e(), f: () => this.mode && this.mode.f(), r: () => this.mode && this.mode.r ? this.mode.r() : null });
    this.finds(); this.main(); this.poker(); this.kitchen(); this.library(); this.gym(); this.bath(); this.stairs(); this.wardrobe(); if (this.miss.length) console.warn('Предмети (src/things.js): не знайдено ' + this.miss.join(', '));
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify({ found: [...this.found], best: this.best })); } catch (e) { /* a private window */ } }
  record(k, v) { const o = this.best[k] || 0; if (v <= o) return false; this.best[k] = v; this.save(); return true; }
  /* where a hit is: the same rooms as on the plan by the door */
  where(h) { if (h.zone === 'b') return 'bath'; if (h.zone === 's') return 'stair'; if (h.zone === 'w') return 'ward'; let b; try { b = val(h.box); } catch (e) { return ''; } const x = (b[0] + b[1]) / 2, y = (b[2] + b[3]) / 2; return x > 1500 ? '' : y > 400 ? x < 0 ? 'gym' : 'lib' : x < -134 && y > -224 && y < -44 ? 'kit' : x > 135 ? 'poker' : 'main'; }
  get(q) { const i = q.indexOf(':'), room = q.slice(0, i), name = q.slice(i + 1), L = this.old.filter(h => !h.who && h.name === name && this.where(h) === room); if (!L.length) this.miss.push(q); return L; }
  /* act = [label, what] or a function that returns it (h, i): on the key k of every hit with that name. What was on the key before stays first */
  on(q, k, act) { this.get(q).forEach((h, i) => { const old = h[k], mine = typeof act === 'function' ? () => act(h, i) : act; h[k] = old ? () => val(old) || val(mine) : mine; }); }
  /* E does what it did and something more */
  also(q, k, f) { this.get(q).forEach((h, i) => { const old = h[k]; h[k] = () => { const a = val(old); return a ? [a[0], () => { a[1](); f(h, i); }] : a; }; }); }
  run(d, f, end) { this.jobs.push({ t: 0, d, f, end }); }
  say(id, t, x, y, z, d) { this.C.say('th' + id, t, () => V(x, y, z), d); }
  at(h) { const b = val(h.box); return V((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, b[5]); }
  over(h, t, d) { const p = this.at(h); this.say(h.name, t, p.x, p.y, p.z + 6, d); }
  /* people near the player, the nearest first */
  near(r = 60) { const { C } = this, L = []; for (const n in C.P) { const p = C.P[n]; if (!p || !p.nick || !p.root.visible) continue; const q = p.root.position, d = Math.hypot(q.x - C.me.x, q.y - C.me.y); if (d < r) L.push([d, n, p]); } return L.sort((a, b) => a[0] - b[0]); }
  somebody(f) { for (const n in this.C.P) { const p = this.C.P[n]; if (p && p.nick && p.root.visible && f(p.root.position)) return n; } return null; }
  tune(L, step = .16, f = (n, w) => tone(n, .5, 'sine', .08, w)) { L.forEach((n, i) => n && f(n, i * step)); }

  /* ---------- in the hand ---------- */
  look(q, kind, words, o = {}) { const id = (this.looks ||= []).push([q, o.key || 'f', DO[kind], o]) - 1; const next = turns([].concat(words)); this.on(q, o.key || 'f', h => [o.verb || 'взяти до рук', () => this.take(h, DO[kind], next, o, id)]); }
  /* the thing the player points at: its own geometry, found inside the box of the hit */
  seek(h, o) {
    const d = V(0, 0, -1).transformDirection(this.C.cam.matrixWorld), p = this.C.cam.position, off = g => this.off(g.b, d, p);
    return this.found0(val(h.box), o).sort((a, b) => off(a) - off(b))[0] || null;
  }
  /* how far from the line of sight */
  off(b, d = V(0, 0, -1).transformDirection(this.C.cam.matrixWorld), p = this.C.cam.position) { return V((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2).sub(p).cross(d).length(); }
  /* the very thing that was taken in another house, by its bounds: a loose copy, or null. The room there may be hidden here (all), and a drawer may stand otherwise: rel is where the corner of the hit was for the one who took it */
  grab(look, at0, rel) {
    const o = this.looks[look][3], [name] = this.looks[look];
    /* exactly that one; then, if it hangs a little otherwise here, the nearest to it */
    for (const [e, max] of [[.1, .3], [1, 1.2]]) for (const all of [false, true]) for (const h of this.get(name)) { const hb = val(h.box), at = rel ? at0.map((v, i) => v + hb[i >> 1 << 1] - rel[i >> 1]) : at0, off = g => Math.max(...g.b.map((v, i) => Math.abs(v - at[i]))); if (at[1] < hb[0] - 3 || at[0] > hb[1] + 3 || at[3] < hb[2] - 3 || at[2] > hb[3] + 3) continue; const g = this.found0(hb, o, at.map((v, i) => v + (i % 2 ? e : -e)), all).sort((a, b) => off(a) - off(b))[0]; if (g && off(g) < max) return { ...loose(g), b: g.b }; }
    return null;
  }
  found0(b0, o, inside, all) {
    const { C } = this, e = o.pad ?? .7, b = inside || [b0[0] - e, b0[1] + e, b0[2] - e, b0[3] + e, b0[4] - e, b0[5] + e], who = new Set(Object.values(C.P).map(p => p && p.root)), M = [], bb = new THREE.Box3(); C.scene.updateMatrixWorld(true);
    const walk = m => { if (!m.visible && !all || who.has(m) || m === C.cam) return; if (m.isMesh && !m.isInstancedMesh && m.geometry.index && m.geometry.attributes.position && !SKIP.test(m.name) && !(m.material.blending === THREE.AdditiveBlending)) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); bb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld); if (bb.max.x > b[0] && bb.min.x < b[1] && bb.max.y > b[2] && bb.min.y < b[3] && bb.max.z > b[4] && bb.min.z < b[5]) M.push(m); } for (const c of m.children) walk(c); }; walk(C.scene);
    /* shelves, racks and rails are too long for a hand; with `in` the basket or the tray that holds the things stays too */ const I = M.flatMap(m => islands(m, b)).filter(q => { const w = q.b[1] - q.b[0], d = q.b[3] - q.b[2]; return Math.max(w, d, q.b[5] - q.b[4]) < (o.max || 15) && !(o.in && w > .66 * (b0[1] - b0[0]) && d > .66 * (b0[3] - b0[2])); }), G = things(I, o.close ? .24 : 0).filter(g => { const d = [g.b[1] - g.b[0], g.b[3] - g.b[2], g.b[5] - g.b[4]], n = g.L.reduce((a, q) => a + q.t.length, 0); return n > 11 && Math.max(...d) < (o.max || 15) && Math.max(...d) > .9; });
    return G;
  }
  take(h, act, next, o = {}, id) {
    const { C, grip } = this; if (this.mode || !C.hand.free()) return; if (this.it) this.drop(); const g = this.seek(h, o), held = this.held && this.held(id, g); if (held) return C.toast(held); if (!g) return C.toast('Не дотягнуся 😅'); const hb = val(h.box), rel = [hb[0], hb[2], hb[4]], it = loose(g), big = Math.max(...it.size), w = C.place(), z = { b: C.bath.z, s: C.stairs.z, w: C.wardrobe.z }[w] || null, s = Math.min(1.25, (o.size || 3) / big);
    grip.open('cradle'); relight(grip.rig, z); C.scene.add(it.o); it.o.updateMatrixWorld(true); C.cam.updateMatrixWorld(true); this.pivot.position.set(0, 0, 0); this.pivot.rotation.set(0, 0, 0); this.pivot.scale.setScalar(1); grip.rig.updateMatrixWorld(true); this.pivot.attach(it.o); relight(it.o, z); it.o.traverse(q => { q.layers.enable(6); q.noShadow = true; q.frustumCulled = false; });
    const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2 + (it.size[2] < .4 * big ? 1.05 : .3), 0, 0)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -C.me.yaw + (o.turn || 0))), rest = V(0, -1.15 + it.size[2] * s / 2, 0), m = flight(it.o, rest, null, .45, s, 0); m.q1 = turn;
    const I = { ...it, h, id, b: g.b, rel, uses: 0, act, next, s, m, turn, rest, t: 0, t2: 0, back: 0, spin: 0, want: 0, place: w, x: C.me.x, y: C.me.y, o3: o, drop: () => this.drop() }; this.it = I; C.hand.set(I); C.sfx.pop();
    this.mode = { e: () => { if (I.m || I.k) return ['…', () => { }]; const p = this.facing(); return p ? ['показати: ' + p.nick, () => this.show(p)] : [act.t, () => this.use()]; }, f: () => ['покласти на місце', () => this.putBack()], r: () => ['покрутити', () => { I.want += PI / 2; C.sfx.click(); }] };
  }
  facing() { const { me } = this.C, a = this.near(48).find(([, , p]) => { const q = p.root.position, dx = q.x - me.x, dy = q.y - me.y, l = Math.hypot(dx, dy) || 1; return (-Math.sin(me.yaw) * dx + Math.cos(me.yaw) * dy) / l > .95; }); return a && a[2] !== this.shown ? a[2] : null; }
  show(p) { const { C } = this; this.shown = p; p.eng = C.T() + 4; p.wave(1.2); C.sfx.hello(); C.say(p.name, pick(NICE)); C.after(6, () => { if (this.shown === p) this.shown = null; }); }
  use() { const { C } = this, I = this.it; if (!I || I.k || I.m) return; I.k = 1e-6; I.uses++; I.act.s(C); C.after(I.act.d * .7, () => { if (this.it === I) C.toast(I.next()); }); if (I.o3.then) I.o3.then(this, I); }
  dust(e, size, color) { if (Math.random() > .5) return; const p = this.it.o.getWorldPosition(V(0, 0, 0)); this.C.FX.add(e, p, { size, color, a: .8, v: V(rnd(3), rnd(3), -2), g: 24, life: .8 }); }
  putBack() { const { C } = this, I = this.it; if (!I || I.back) return; const to = I.home(); I.back = 1; C.hand.clear(I); this.mode = null; C.scene.attach(I.o); I.o.traverse(q => q.layers.disable(6)); I.m = flight(I.o, to, null, .5, 1, 3); C.sfx.pop(); }
  drop() { const I = this.it; if (!I) return; this.it = null; this.mode = null; I.back === 1 || this.C.hand.clear(I); I.o.removeFromParent(); I.o.traverse(q => q.geometry && q.geometry.dispose()); I.back = 2; this.grip.close(); this.restore(I); }
  restore(I) { if (I.done) return; I.done = 1; I.undo(); }
  holding(dt) {
    const I = this.it; if (!I) return; const { C, grip, H } = this, { me } = C; I.t += dt; if (I.back === 1) { grip.slide(1 - I.t2 / .3); I.t2 += dt; if (fly(I.m, dt)) { this.drop(); C.sfx.click(); } return; }
    if (C.place() !== I.place || Math.hypot(me.x - I.x, me.y - I.y) > 75 || me.y > 400 !== I.y > 400) return this.drop(); grip.idle(); grip.slide(I.t / .3);
    if (I.m) { if (fly(I.m, dt)) I.m = null; return; }
    I.spin += (I.want - I.spin) * (1 - Math.exp(-dt * 9)); H.p.set(0, 0, 0); H.r.set(0, 0, 0); H.s.set(1, 1, 1); H.hand = null; if (I.k) { I.k += dt / I.act.d; const u = Math.min(1, I.k); if (I.act.m) I.act.m(H, u); if (I.act.near) grip.to(0, -1.9, -7, Math.sin(u * PI) * Math.min(1, I.act.near)); if (u >= 1) I.k = 0; }
    this.pivot.position.copy(H.p); this.pivot.rotation.copy(H.r); if (H.hand) grip.hand.position.set(...H.hand); I.o.quaternion.copy(I.turn).multiply(this.q0 = (this.q0 || new THREE.Quaternion()).setFromAxisAngle(V(0, 0, 1), I.spin)); I.o.scale.set(I.s * H.s.x, I.s * H.s.y, I.s * H.s.z);
  }

  /* ---------- finds ---------- */
  finds() { for (const [id, q, k, verb, e, t] of FINDS) { if (!verb) this.also(q, k, h => this.find(id, e, t, h)); else this.on(q, k, h => [verb, () => { this.C.sfx.swoosh(); this.find(id, e, t, h) || this.over(h, pick(['Тут уже чисто 🙂', 'Більше нічого. Лише крихти 🍪', 'Порожньо, усе вже знайдено ✨'])); }]); } }
  find(id, e, t, h) {
    const { C } = this; if (this.found.has(id)) return false; this.found.add(id); this.save(); const n = this.found.size, p = this.at(h), v = V(C.me.x, C.me.y, C.me.z + 2).sub(p); C.FX.add(e, p, { size: 8, v: v.multiplyScalar(.42), life: 1.9 }); C.FX.burst(p, ['✨'], 7); C.sfx.chime(); C.toast(`Знахідка ${n} із ${FINDS.length}: ${t} ${e}`); if (n === FINDS.length) C.after(2, () => { C.sfx.bells(); C.party(6); C.toast('Усі знахідки зібрано! Ти знаєш цей будиночок найкраще 🏆'); C.FX.burst(V(C.me.x - Math.sin(C.me.yaw) * 30, C.me.y + Math.cos(C.me.yaw) * 30, C.me.z), ['🏆', '🎉', '✨'], 18); }); return true;
  }

  /* ---------- glass that mists over ---------- */
  pane(q, w, h, p, right, out, parent) {
    const { C } = this, t = canvasTex(256, Math.round(256 * h / w), () => { }), c = t.userData.c, m = new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, color: '#dfe6f2' }), o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); m.userData.free = 1; o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(...right), V(0, 0, 1), V(...out))); o.position.set(...p); o.visible = false; o.noShadow = true; o.renderOrder = 5; o.layers.enable(5) /* INSIDE: rooms with their own light */; parent ? parent.add(o) : C.scene.add(o);
    const S = { a: 0, o }, mist = () => { const x = c.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height); const r = c.height * .52, g = x.createRadialGradient(c.width / 2, c.height / 2, r * .2, c.width / 2, c.height / 2, r); g.addColorStop(0, 'rgba(255,255,255,.62)'); g.addColorStop(.7, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); t.needsUpdate = true; };
    const E = (x, a, b, r, s) => { x.beginPath(); x.ellipse(a, b, r, s, 0, 0, 7); x.fill(); }, ART = [['сердечко 💛', x => { x.beginPath(); x.moveTo(0, 34); x.bezierCurveTo(-58, -8, -30, -50, 0, -18); x.bezierCurveTo(30, -50, 58, -8, 0, 34); x.stroke(); }], ['лапку 🐾', x => { E(x, 0, 14, 20, 16); for (const [a, b] of [[-28, -8], [-10, -26], [10, -26], [28, -8]]) E(x, a, b, 7, 10); }], ['усмішку 🙂', x => { x.beginPath(); x.arc(0, 0, 36, 0, 7); x.stroke(); E(x, -13, -9, 4, 6); E(x, 13, -9, 4, 6); x.beginPath(); x.arc(0, 2, 20, .4, 2.75); x.stroke(); }], ['сніжинку ❄️', x => { for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -38); x.moveTo(-9, -31); x.lineTo(0, -22); x.lineTo(9, -31); x.stroke(); x.restore(); } }]]; let k = 0;
    /* k: -1 = breathe, else which picture to draw in the mist */
    const i = (this.panes ||= []).push(n => { if (n < 0) { mist(); S.up = 1; noise(.8, .1, 'lowpass', 900, 1); return; } k = n; (() => { mist(); const x = c.getContext('2d'), s = c.height / 110; x.save(); x.globalCompositeOperation = 'destination-out'; x.translate(c.width / 2, c.height / 2); x.scale(s, s); x.lineWidth = 6; x.lineCap = x.lineJoin = 'round'; ART[k++ % 4][1](x); x.restore(); t.needsUpdate = true; S.a = 1; noise(.5, .1, 'bandpass', 2600, 6, 0, 3400); })(); }) - 1;
    this.on(q, 'f', () => S.a > .25 ? ['намалювати ' + ART[k % 4][0], () => this.paneDo(i, k % 4)] : ['подихати на скло', () => this.paneDo(i, -1)]);
    this.ticks.push(dt => { if (S.up) { S.a = Math.min(1, S.a + dt * 1.6); if (S.a >= 1) S.up = 0; } else if (S.a > 0) S.a = Math.max(0, S.a - dt / 16); o.visible = S.a > .01; m.opacity = Math.min(1, S.a * 1.6) * .8; }); return S;
  }

  paneDo(i, k) { this.panes[i](k); }

  /* ---------- a wish: the sparkle over the flames flares up once, that is the moment ---------- */
  wish(q, key = 'f', lit = () => true, out = h => { const a = val(h.e); if (a) a[1](); }) { this.on(q, key, h => { if (!lit(h)) return null; const W = this.w && this.w.h === h ? this.w : null; return W ? [W.t > 1.7 && W.t < 2.7 ? 'дмухнути ✨✨✨' : 'дмухнути…', () => this.blow(h, W, out)] : ['загадати бажання', () => { this.w = { h, t: 0 }; this.C.sfx.chime(); this.over(h, 'Загадуй… і дмухай, коли спалахне ✨', 2.2); }]; }); }
  blow(h, W, out) { const { C } = this, ok = W.t > 1.7 && W.t < 2.7, p = this.at(h); this.w = null; C.sfx.exhale(.6); if (!ok) return this.over(h, W.t < 1.7 ? 'Зарано! Полумʼя хитнулось і стоїть 😄' : 'Запізно. Спробуй ще раз 🕯️'); out(h); C.FX.burst(p, ['✨', '⭐', '💛'], 14); C.sfx.bells(); C.toast(pick(['Збудеться. Перевірено 🌠', 'Прийнято! Чекай сюрпризу 💫', 'Нехай буде так ✨'])); C.after(1.5, () => { C.st.weather = 2; }); }

  /* ---------- hanging and the plank: how long can you hold on ---------- */
  endure(k, name, limit, x, y, z, yaw, out, pitch, sz) { const { C } = this; C.sit(x, y, z, yaw, out); const seat = C.me.seat; seat.sz = sz; C.me.pitch = pitch; this.hold = { k, name, limit, seat, t: 0 }; C.toast(`${name}: тримайся! Злізти: W`); }
  enduring(dt) { const h = this.hold; if (!h) return; const { C } = this; if (C.me.seat !== h.seat) { this.hold = null; const s = Math.floor(h.t); if (s > 1) C.toast(this.record(h.k, s) ? `${h.name}: ${s} с. Новий рекорд! 🏆` : `${h.name}: ${s} с. Рекорд ${this.best[h.k]} с`); return; } const a = h.t; h.t += dt; if (Math.floor(h.t / 5) > Math.floor(a / 5)) { this.C.sfx.click(); C.toast(`${Math.floor(h.t / 5) * 5} секунд 💪`); } const u = h.t / h.limit; if (u > .5) C.shake((u - .5) * .7); if (u >= 1) { C.sfx.land(); C.stand(); } }

  /* ================= the main room ================= */
  main() {
    const { C } = this, { st, sfx, FX, N, P } = C, T = C.T;
    this.on('main:Двері на кухню', 'f', h => ['постукати', () => { sfx.knock(); const n = this.somebody(p => p.x < -138 && p.y > -222 && p.y < -46); C.after(.8, () => n ? C.say(n, pick(['Заходь, тут смачно! 🍲', 'Відчинено! 🫖'])) : this.say('kd', 'Тиша. На кухні нікого', -132, -114, 50)); }]);
    this.on('main:Проєктор зірок', 'f', h => C.st.sky ? ['розкрутити небо', () => { C.neon.fastSky = T() + 6; sfx.whoosh(); this.over(h, 'Зорі закружляли! 🌌'); }] : null);
    this.on('main:Лава-лампа', 'f', h => ['підігріти долонями', () => { C.neon.hotLava = T() + 7; for (let i = 0; i < 5; i++) C.after(i * .25, () => sfx.bub1()); this.over(h, 'Закипає! 🫧'); }]);
    this.on('main:Неонова лапка', 'f', () => [st.pawOff ? 'увімкнути' : 'вимкнути', () => { st.pawOff ^= 1; const n = C.paw3; n.set(st.neon); if (st.pawOff) n.m.color.multiplyScalar(.05); n.blink = T() + .4; sfx.click(); }]);
    this.pane('main:Вікно', 38, 42, [-76, -2.4, 54], [1, 0, 0], [0, -1, 0]);
    this.on('main:Портрет', 'f', () => [st.tilt[1] ? 'поправити' : 'перехилити', () => { st.tilt[1] ^= 1; sfx.click(); }]);
    this.also('main:Картина', 'f', () => { const o = N.pic0; this.run(1.8, u => { o.rotation.y = Math.sin(u * PI) * .38; }, () => { o.rotation.y = 0; }); });
    /* a treat for somebody's stocking: it gets heavy, and the owner notices */
    const full = {}; ['Ashlyn', 'Ave', 'Lisa', 'Teresa', 'Daimon'].forEach((n, i) => { const id = ['Ashlyn', 'Ave', 'Lisa', 'Teresa', 'Daimon'][i]; this.on('main:Шкарпетка ' + n, 'f', h => full[i] ? null : ['покласти гостинець', () => { full[i] = 1; const p = this.at(h); FX.add(pick(['🍬', '🍫', '🍪']), V(p.x + 14, p.y, p.z + 6), { size: 5, v: V(-15, 0, 9), g: 40, life: .7 }); N['sock' + i].userData.w = T() + 2.4; C.after(.6, () => sfx.thud()); C.after(4, () => { if (P[id] && P[id].root.visible) { P[id].wave(1.6); C.say(id, pick(['Хтось поклав мені гостинець! 🥰', 'У моїй шкарпетці щось є! 🎁', 'Ой, це мені? Дякую! 💛'])); } }); C.after(90, () => { full[i] = 0; }); }]); });
    this.on('main:Подарунок', 'f', (h, i) => ['потрусити', () => { const o = N['gift' + i + '-shut'], b = o.position.clone(); sfx.shake(); this.run(1, u => { const k = Math.sin(u * PI); o.position.set(b.x + Math.sin(u * 50) * .35 * k, b.y, b.z + Math.abs(Math.sin(u * 25)) * .7 * k); }, () => { o.position.copy(b); }); this.over(h, ['Щось мʼяке. Светр? 🧶', 'Торохтить! Пазл? 🧩', 'Важкеньке… 🤔', 'Воно пискнуло?! 🐭'][i]); }]);
    this.on('main:Пуф', 'f', () => ['збити', () => { st.pouf = T(); sfx.pat(); C.after(.18, () => sfx.pat()); FX.burst(V(14, -171, 14), ['puff'], 6); }]);
    this.on('main:Кісточка', 'f', h => ['показати Арні', () => { if (C.boneBusy() || C.walk.busy('gsd')) return C.toast('Арні зараз зайнятий 🐾'); C.walk.wake('gsd'); const g = P.gsd, o = N.bone, b = o.position.clone(); g.trickS = 'paw'; g.trick = T() + 3; g.happy = T() + 4; sfx.bark(); this.run(2.4, u => { if (C.boneBusy()) return; o.position.z = b.z + 13 * Math.sin(u * PI); o.rotation.y = Math.sin(u * 14) * .3; }, () => { if (!C.boneBusy()) { o.position.copy(b); o.rotation.y = 0; } }); C.say('gsd', 'Гав! Кидай! Кидай! 🦴'); }]);
    /* a surprise in the suitcase: Lisa comes across it a little later */
    let hid = 0; this.on('main:Валіза Lisa', 'f', h => hid ? null : ['сховати сюрприз', () => { hid = 1; const g = pick([['🧦', 'Чия це шкарпетка в моїх речах?! 🧦'], ['🦴', 'Арні, ти теж пакувався? 🦴'], ['🍫', 'Шоколадка! Хто мій таємний друг? 🍫']]); sfx.swoosh(); FX.add(g[0], V(-28, -166, 26), { size: 6, v: V(0, 0, -9), life: 1 }); C.toast('Сховано. Цікаво, коли Lisa знайде 🤭'); C.after(9, () => { hid = 0; if (P.Lisa.root.visible) { P.Lisa.eng = T() + 3; C.say('Lisa', g[1]); } }); }]);
    this.look('main:Речі Lisa', 'squeeze', ['Мʼякий! Кашемір 🧶', 'Складено рівнісінько. Поклади так само 😅', 'Пахне подорожами ✈️'], { max: 16 });
    /* Ashlyn's computer */
    const DESK = V(116, -152, 44), ash = t => { if (P.Ashlyn.root.visible && Math.hypot(P.Ashlyn.root.position.x - 95, P.Ashlyn.root.position.y + 150) < 12) { P.Ashlyn.eng = T() + 3; C.say('Ashlyn', t); return true; } return false; }, screen = (t, d) => { st.pc = t; const k = this.pcT = T() + d; C.after(d, () => { if (this.pcT === k) st.pc = null; }); };
    this.on('main:Монітор', 'f', () => st.pc === ' ' ? ['увімкнути', () => { st.pc = null; this.pcT = 0; sfx.click(); }] : ['вимкнути екран', () => { screen(' ', 7); sfx.click(); C.after(1, () => ash(pick(['Ей! Я ж не зберегла! 😱', 'Ха-ха. Дуже смішно 🙃']))); C.after(7, () => sfx.click()); }]);
    const TXT = [['Доброго', 'дня!', 'Ваш', 'песик', 'чудовий,', 'дайте', 'йому', 'час', 'і', 'смаколик', '🐶'], ['Дякую,', 'що', 'написали!', 'Спробуйте', 'коротші', 'заняття', 'і', 'більше', 'похвали', '💛']]; let word = 0, txt = 0; this.on('main:Клавіатура', 'f', () => ['набрати відповідь', () => { const L = TXT[txt % 2]; word += 3; sfx.type(); if (word >= L.length) { screen('Надіслано ✅', 4); C.after(.5, () => { sfx.chime(); ash('О, тікет закрито! Дякую за допомогу ✅') || this.say('kb', 'Надіслано ✅', 116, -152, 44); }); word = 0; txt++; } else screen(L.slice(0, word).join(' '), 20); }]);
    this.on('main:Комп’ютер', 'f', () => ['перезавантажити', () => { if (this.pcT > T() && st.pc) return; screen(' ', 1.2); sfx.click(); sfx.ghu(); C.after(1.25, () => { tone(880, .12, 'square', .05); screen('DOG OS 7.0 ... шукаю кісточку', 2.4); C.after(1.3, () => { screen('Знайдено 1 кісточку. Запускаю', 1.6); C.after(1.6, () => sfx.chime()); }); }); ash('Тільки не зараз! Там сто вкладок! 😱'); }]);
    let cocoa = 0; this.look('main:Какао', 'sip', ['Ще тепле! ☕', 'Солодке. Ashlyn не помітить 🤫', 'Усе. Доведеться варити нове 😅'], { verb: 'взяти чашку', all: 1, then: () => { if (++cocoa % 3 === 0) C.after(1.6, () => ash('Гей, це моє какао! ☕😤')); } });
    this.on('main:Льодяник', 'f', () => ['змахнути, як чарівною паличкою', () => { sfx.chime(); for (let i = 0; i < 12; i++) C.after(i * .06, () => { const a = C.me.yaw + mix(.4, -.4, i / 11); FX.add(pick(['✨', '⭐']), V(C.me.x - Math.sin(a) * 26, C.me.y + Math.cos(a) * 26, 30 + Math.sin(i / 11 * PI) * 9), { size: 3.6, v: V(0, 0, 3), life: 1 }); }); C.after(.8, () => { st.tree = (st.tree + 1) % 4; st.lava = (st.lava + 1) % 4; sfx.bells(); }); }]);
    let wave = 0; this.on('main:Гірлянда', 'f', () => wave ? null : ['пустити хвилю', () => { wave = 1; const was = this.waveWas = st.fairy; for (let i = 0; i < 8; i++) C.after(i * .28, () => { st.fairy = i % 4; tone([523, 659, 784, 1047][i % 4], .2, 'sine', .06); }); C.after(2.4, () => { st.fairy = was; this.waveWas = null; wave = 0; }); }]);
    this.look('main:Ліхтарик', 'ring', ['Важкий, кований 🏮', 'Скло тепле від свічки 🕯️'], { max: 18 });
    /* the boombox plays for real, the tape deck records what you do */
    const deck = (q, pos) => { this.get(q).forEach(h => { let k = 0; h.e = () => [SND.music ? 'вимкнути' : 'увімкнути ' + TAPE[KINDS[k]], () => { sfx.click(); if (SND.music) C.stopMusic(); else C.playMusic(KINDS[k], 'boom'); }]; h.f = () => ['інша касета', () => { k = (k + 1) % 3; noise(.12, .2, 'bandpass', 1800, 2); C.after(.2, () => sfx.click()); if (SND.music) C.playMusic(KINDS[k], 'boom'); this.over(h, '📼 ' + TAPE[KINDS[k]]); }]; }); }; deck('main:Бумбокс');
    const bb = C.scene.children.find(o => o.name === 'boombox'); if (bb) { const s0 = bb.scale.clone(); this.ticks.push(() => { const k = SND.music ? 1 + .025 * Math.max(0, Math.sin(T() * (SND.music.kind === 'disco' ? 12.4 : 5.2))) ** 4 : 1; bb.scale.set(s0.x, s0.y, s0.z * k); }); }
    let rec = null, tape = null; for (const k of Object.keys(sfx)) { const f = sfx[k]; sfx[k] = (...a) => { if (rec && rec.L.length < 60) rec.L.push([T() - rec.t, k, a]); return f(...a); }; }
    this.playBack = L => { for (const [t, k, a] of L) C.after(.2 + t, () => sfx[k](...(a || []))); };
    this.get('main:Касетник').forEach(h => { h.e = () => rec ? ['іде запис… ●', () => { }] : tape ? ['прослухати запис', () => { sfx.click(); this.playBack(tape.map(([t, k, a]) => [t, k, a])); this.over(h, '▶️ Твій запис'); }] : ['натиснути play', () => { sfx.click(); C.after(.2, () => noise(1.4, .05, 'highpass', 3000, .7)); this.over(h, 'Касета чиста. Запиши щось: F ●', 2.6); }]; h.f = () => rec ? null : ['записати 8 секунд', () => { sfx.click(); C.after(.1, () => { rec = { t: T(), L: [] }; }); C.toast('● Запис: ходи, стукай, гавкай. 8 секунд!'); C.after(8, () => { tape = rec.L; rec = null; sfx.click(); C.toast(tape.length ? `Записано звуків: ${tape.length}. Слухай на касетнику 📼` : 'Записано тишу. Теж красиво 🤫'); }); }]; });
    /* the ukulele: E goes through the chords, F plays a song; people sing along */
    const CH = [['C', [262, 330, 392, 523]], ['Am', [220, 262, 330, 440]], ['F', [175, 262, 349, 440]], ['G', [196, 247, 392, 494]]], uke = C.scene.children.find(o => o.name === 'Ukulele_01'), pluck = (L, w = 0) => L.forEach((f, i) => { tone(f, .9, 'triangle', .09, w + i * .035); tone(f * 2, .3, 'sine', .03, w + i * .035); }); let ch = 0, hum = -9; const thrum = () => { hum = T(); }; if (uke) { const y0 = uke.rotation.y; this.ticks.push(() => { const u = T() - hum; uke.rotation.y = y0 + (u < .7 ? Math.sin(u * 50) * .03 * (1 - u / .7) : 0); }); }
    this.get('main:Укулеле').forEach(h => { h.e = () => ['акорд ' + CH[ch % 4][0], () => { pluck(CH[ch++ % 4][1]); thrum(); FX.add('♪', V(118, -92, 24), { size: 4, color: '#ffe2a8', v: V(-4, 0, 9), life: 1.6 }); }]; h.f = ['зіграти пісеньку', () => { for (let i = 0; i < 8; i++) { pluck(CH[i % 4][1], i * .55); C.after(i * .55, () => { thrum(); FX.add('♪', V(118 + rnd(6), -92, 24), { size: 4, color: pick(['#ffd1e6', '#ffe2a8', '#c9e8ff']), v: V(-4, rnd(6), 9), life: 1.8 }); }); } const L = this.near(130).slice(0, 2); L.forEach(([, n], i) => C.after(1.2 + i * 1.6, () => C.say(n, pick(['Ла-ла-ла! 🎶', 'О, моя улюблена! 🎵', 'Ще одну! 👏'])))); }]; });
    /* soft things give way */
    for (const [q, name] of [['main:Шкіряний пуф', 'Ottoman_01'], ['main:Подушки', 'throw_pillows_01']]) { const o = C.scene.children.find(m => m.name === name); if (!o) { this.miss.push(name); continue; } const s = o.scale.clone(), soft = () => this.run(.9, u => { const k = Math.sin(u * PI * 4) * (1 - u) * .16; o.scale.set(s.x * (1 + k), s.y * (1 + k), s.z * (1 - k)); }, () => o.scale.copy(s)); this.also(q, 'e', () => { soft(); sfx.pat(); }); if (name === 'Ottoman_01') this.on(q, 'f', () => ['підкинути', () => { const z = o.position.z; sfx.swoosh(); this.run(.75, u => { o.position.z = z + 4 * 13 * u * (1 - u); }, () => { o.position.z = z; sfx.land(); soft(); }); }]); }
    this.look('main:Стосик книжок', 'read', ['«Клікер і терпіння», розділ 3 📖', '«Чому такси копають» 🐾', 'Хтось підкреслив: «Хвали частіше»'], { verb: 'взяти книжку' });
    this.look('main:Мандаринки', 'toss', ['Оп! Спіймала 🍊', 'Таємний запас поповнено 🤫'], { max: 6 });
    this.on('main:Снігур', 'f', h => ['насипати зернят', () => { sfx.kibble(); for (let i = 0; i < 8; i++) FX.add('🌾', this.at(h), { size: 1.6, v: V(rnd(8), -4, 5), g: 30, life: .8 }); tone(2600, .1, 'sine', .06, .5, 3200); tone(2900, .14, 'sine', .06, .65, 2500); this.over(h, 'Цвірінь! Дякую! 🐦'); }]);
    for (const h of this.old.filter(h => /^📸 ./.test(h.name))) h.f = ['притулити до серця', () => { sfx.pop(); FX.burst(this.at(h).add(V(0, 0, 4)), ['❤️'], 6); C.toast('Найкраща команда 💛'); }];
    this.on('main:Подушка', 'f', h => /збити/.test((val(h.e) || [])[0]) ? ['обійняти', () => { sfx.pat(); FX.burst(this.at(h), ['❤️', '🪶'], 6); }] : null);
    this.on('main:План будиночка', 'f', h => ['де всі?', () => { const R = { вітальня: 0, кухня: 0, покерна: 0, бібліотека: 0, спортзал: 0 }; for (const n in P) { const p = P[n]; if (!p.nick || !p.root.visible) continue; const q = p.root.position; if (q.x > 1500 || q.z > 100) continue; R[q.y > 400 ? q.x < 0 ? 'спортзал' : 'бібліотека' : q.x < -134 ? 'кухня' : q.x > 135 ? 'покерна' : 'вітальня']++; } sfx.pop(); this.over(h, Object.entries(R).filter(e => e[1]).map(([k, n]) => `${k}: ${n}`).join(' · '), 5); }]);
    this.on('main:План будиночка', 'r', h => ['знахідки', () => { const L = FINDS.filter(f => !this.found.has(f[0])); sfx.pop(); this.over(h, L.length ? `Знайдено ${this.found.size} із ${FINDS.length}. Підказка: ${HINT[pick(L)[0]]} 🔎` : 'Усі 16 знахідок зібрано 🏆', 5); }]);
    this.on('main:Підлога', 'f', () => ['тупнути', () => { sfx.land(); C.shake(.8); for (const k of ['gsd', 'pup', 'cat']) { const p = P[k], r = p.root.position; if (Math.hypot(r.x - C.me.x, r.y - C.me.y) < 70) { p.lookAt = [null, T() + 2]; C.say(k, k === 'cat' ? 'Мр?' : 'Гав?'); break; } } }]);
    this.on('main:Стіна', 'f', () => ['постукати', () => { sfx.knock(); const x = C.me.x, n = this.somebody(p => x > 135 ? p.x < 130 && p.x > -130 && p.y < 0 : p.x > 136 && p.y < 0 && p.x < 340); C.after(.9, () => { if (n) { sfx.knock(); C.toast('Тук-тук-тук! Хтось відповів із-за стіни 😄'); } }); }]);
    this.on('main:Стеля', 'f', () => ['підстрибнути й дістати', () => { C.shake(1.2); sfx.land(); const n = this.somebody(p => p.y > 400 && p.x > 0 && p.x < 400); C.toast(n ? 'Згори: «Тихіше, ми працюємо!» 🤫' : 'Ще трішки… майже! 🖐️'); }]);
  }

  /* ================= the poker room ================= */
  poker() {
    const { C } = this, { st, sfx, FX, N } = C, T = C.T, L = C.lounge;
    const full = {}; this.on('poker:Різдвяна шкарпетка', 'f', (h, i) => full[i] ? null : ['покласти монетку', () => { full[i] = 1; const p = this.at(h); FX.add('🪙', V(p.x - 12, p.y, p.z + 6), { size: 4, v: V(13, 0, 9), g: 40, life: .7 }); C.after(.6, () => { L.shake('lsock' + i, 1.6); sfx.glass(); this.over(h, 'Дзень! На щастя 🪙'); }); C.after(60, () => { full[i] = 0; }); }]);
    this.look('poker:Кубок', 'toss', ['Не впустила! 🏆', 'Важкий. Заслужений 😎', 'Команда мрії!'], { verb: 'взяти кубок' });
    this.wish('poker:Свічки', 'f', () => st.cand); this.pane('poker:Дзеркало', 26, 24, [334, -192, 66], [0, -1, 0], [-1, 0, 0]);
    this.look('poker:Шейкер', 'toss', ['Оп! Спіймала 🍸', 'Барменка року! 🏅', 'І через плече! 🤹'], { verb: 'пожонглювати' });
    this.on('poker:Чаша з пуншем', 'f', h => ['пригостити всіх', () => { sfx.pour(); L.shake('punch', .6); const G = this.near(150); if (!G.length) return this.over(h, 'Нікого поруч. Поклич гостей 📞'); G.slice(0, 5).forEach(([, n, p], i) => C.after(.5 + i * .5, () => { const q = p.headPos(); FX.add('🍹', V(269, -130, 32), { size: 5, v: q.clone().sub(V(269, -130, 32)).multiplyScalar(.9).add(V(0, 0, 6)), g: 12, life: 1.05 }); C.after(1, () => { p.wave(1); C.say(n, pick(['Дякую! 🍹', 'Мм, з корицею!', 'Будьмо! 🥂'])); }); })); }]);
    this.look('poker:Снігова куля', 'shake', ['Усередині той самий будиночок! 🏠', 'Сніжить! ❄️', 'Якщо придивитися, хтось махає з вікна 👀'], { max: 12, all: 1, then: () => { L.flake = T() + 7; } });
    const JB = [659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659]; this.on('poker:Полиця з пляшками', 'f', h => ['зіграти мелодію', () => { this.tune(JB, .2, (n, w) => { tone(n * 2, .5, 'sine', .07, w); tone(n * 5.1, .15, 'sine', .015, w); }); JB.forEach((n, i) => n && C.after(i * .2, () => FX.add('♪', V(235 + (n - 520) * .28, -106, 58), { size: 4, color: '#ffe2a8', v: V(0, -4, 7), life: 1.2 }))); this.over(h, 'Пляшкове піаніно! 🎶'); }]);
    this.on('poker:Чисті келихи', 'f', h => ['провести пальцем по краю', () => { L.shake('cups', 1.4); tone(880, 2.2, 'sine', .06); tone(1320, 2, 'sine', .035, .2); tone(884, 2.2, 'sine', .04); this.over(h, 'Уііінь… співають! 🎼'); }]);
    let mixd = 0; this.on('poker:Крани', 'f', h => ['змішати три смаки', () => { for (let i = 0; i < 3; i++) C.after(i * .5, () => { val(h.e)[1](); }); C.after(1.8, () => { sfx.bubble(); C.cheer(); this.over(h, ['Смак: новорічна ніч 🎆', 'Смак: гумовий ведмедик 🐻', 'Краще б не змішувала 😵‍💫'][mixd++ % 3]); }); }]);
    this.on('poker:Келих', 'f', h => { const G = this.near(110)[0]; return G ? ['цокнутися: ' + G[2].nick, () => { sfx.glass(); C.after(.1, () => sfx.glass()); FX.burst(V(306, -131, 32), ['✨'], 8); G[2].wave(1.4); C.say(G[1], pick(['Будьмо! 🥂', 'За команду! 💛', 'За хвостатих! 🐾'])); }] : null; });
    /* sliding a glass along the bar: the strength goes up and down, press in time */
    const glass = make(q => { q.lathe(0, 0, [[1.3, 0], [1.6, 4.4], [1.45, 4.4], [1.2, .5]], mat('#e6f0f6', .05), 20); q.cyl(0, 0, .5, 3.4, 1.22, mat('#e0a83a', .12), 1.4, 18); }); glass.visible = false; C.scene.add(moving(glass)); /* the free lane in front of the punch, the ball and the taps */ const X0 = 286, X1 = 319.5, Y = -136.2; let go = 0; const pw = () => .5 - .5 * Math.cos(T() * 2.6);
    this.on('poker:Барна стійка', 'f', h => go ? null : ['котнути келих: ' + '▮'.repeat(1 + Math.round(pw() * 5)) + '▯'.repeat(5 - Math.round(pw() * 5)), () => this.rollGlass(mix(8, 40, pw()))]); this.rollGlass = d => { const h = this.get('poker:Барна стійка')[0]; go = 1; const end = X0 + d; glass.visible = true; glass.rotation.set(0, 0, 0); noise(1.3, .08, 'bandpass', 900, 2, 0, 400); this.run(1.5, u => { const x = X0 + d * (1 - (1 - u) ** 2), over = x - X1 - 2; glass.position.set(x + (over > 0 ? 2 : 0), Y, over > 0 ? Math.max(1.6, 23 - (over * 2.2) ** 1.5) : 23); glass.rotation.y = over > 0 ? Math.min(1.5, over * .4) : 0; }, () => { if (end > X1 + 2) { sfx.glass(); C.after(.05, () => sfx.crunch()); this.over(h, 'Дзень! Перелетів 😅'); } else { const cm = Math.max(0, Math.round((X1 + 2 - end) * 5)); sfx.chime(); this.over(h, cm < 40 ? `${cm} см до краю! ${this.record('glass', 400 - cm) ? 'Рекорд! 🏆' : 'Влучно 😎'}` : `${cm} см до краю. Сильніше!`); } C.after(1.4, () => { glass.visible = false; go = 0; }); }); };
    this.on('poker:Барний стілець', 'f', h => ['сісти й крутнутися', () => { val(h.e)[1](); sfx.creak(); C.after(.9, () => { let was = 0; const s = C.me.seat; if (s) this.run(2.6, u => { const a = 4 * PI * (1 - (1 - u) ** 2); if (C.me.seat === s) C.look(a - was); was = a; }, () => C.me.seat === s && C.toast('Голова обертом! 🌀')); }); }]);
    this.on('poker:Годинник', 'f', () => L.clkO ? null : ['підкрутити стрілки', () => { this.run(3.2, u => { L.clkO = Math.max(1, sm(u) * 432e5); if (Math.random() < .4) tone(1500, .02, 'square', .03); }, () => { L.clkO = 0; for (let i = 0; i < 3; i++) C.after(i * .7, () => { tone(660, .22, 'triangle', .1); tone(523, .3, 'triangle', .1, .25); }); this.say('clk', 'Ку-ку! Ку-ку! 🐦', 140, -150, 78); }); }]);
    this.on('poker:Неонові масті', 'f', () => [st.suitOff ? 'увімкнути' : 'вимкнути', () => { st.suitOff = st.suitOff ? 0 : 1; sfx.click(); }]);
    this.look('poker:Дрова', 'toss', ['Березове, сухе 🪵', 'Пахне лісом 🌲', 'Спіймала! Тепер у камін?'], { verb: 'взяти полінце', max: 15.5, close: 1 });
    this.on('poker:Килим', 'f', () => ['покружляти', () => { let was = 0; sfx.swoosh(); this.run(1.6, u => { const a = 2 * PI * sm(u); C.look(a - was); was = a; }); FX.burst(V(C.me.x, C.me.y, 12), ['✨', '♪'], 10); }]);
    this.on('poker:Перегони PawChamp', 'f', h => ['посигналити', () => { for (const w of [0, .22]) { tone(392, .16, 'square', .06, w); tone(494, .16, 'square', .05, w); } const G = this.near(120)[0]; if (G) C.after(.6, () => C.say(G[1], pick(['Наввипередки? 🏁', 'Бі-біп! 🚗']))); else this.over(h, 'Бі-біп! 🏎️'); }]);
    this.on('poker:Стіна', 'f', () => ['постукати', () => { sfx.knock(); C.after(.9, () => C.toast('За стіною сніг. Він не відповідає ❄️')); }]);
  }

  /* ================= the kitchen ================= */
  kitchen() {
    const { C } = this, { st, sfx, FX } = C, T = C.T, K = C.kitchen;
    const L = (n, k, w, o) => this.look('kit:' + n, k, w, o);
    L('Каструлі', 'ring', ['Бом! Готова до борщу 🍲', 'Кришка не від неї 😅']); L('Сковорідка', 'toss', ['Млинець уявний, але красивий 🥞', 'Перевернула! 👩‍🍳']); L('Миючі засоби', 'shake', ['Піниться! 🫧', 'Лимонний. Не пити 🍋']); L('Губки', 'squeeze', ['Пружна! 🧽', 'Скрип-скрип']);
    for (const [n, w] of [['Картопля', 'Просто картопля. Але яка! 🥔'], ['Морква', 'Хрумка. Кожен заєць схвалить 🥕'], ['Буряк', 'Руки тепер рожеві 💜'], ['Цибуля', 'Не плачу. Це цибуля 🥲'], ['Перець і огірки', 'Жонглювати можна, різати на дошці 🥒']]) L(n, 'toss', [w, 'Оп! Спіймала 🤹'], { max: 9 });
    for (const [n, w] of [['Гречка', 'Шурх… гречана злива 🌾'], ['Рис', 'Кілька зернят на щастя 🍚'], ['Цукор', 'Солодка дрібка 🍬'], ['Борошно', 'Пуф! Біла хмаринка 🌫️'], ['Сіль', 'Через ліве плече, про всяк випадок 🧂'], ['Макарони', 'Цок-цок по стільниці 🍝'], ['Чай', 'Пахне літом 🍵'], ['Пластівці', 'Хрусть! 🥣'], ['Мюслі', 'Родзинки всі зверху!']]) L(n, 'pour', [w, 'Досить, а то розсиплю 😅']);
    L('Мед', 'sniff', ['Липовий! 🍯', 'Ледь не вмочила носа 🐻']); L('Варення', 'sniff', ['Полуниця. Літо в банці 🍓', 'Хтось уже лазив сюди ложкою 🥄']);
    L('Рушники', 'squeeze', ['Випрасувані! 🧺', 'Мʼякий']); L('Прихватка', 'toss', ['Ляп! 🧤', 'Гаряче не страшно 🔥']); L('Скотч', 'toss', ['Котиться! 🩹', 'Головне, не загубити кінчик']); L('Качалка', 'toss', ['Обережно з пальцями 😅', 'Готова до вареників 🥟'], { size: 5.5 }); L('Формочки для печива', 'ring', ['Зірка, серце, кісточка 🦴', 'Дзінь!'], { max: 16 });
    L('Ложки', 'ring', ['Дзинь! 🥄', 'У відображенні все догори дриґом 🙃'], { max: 12, size: 5.5 }); L('Виделки', 'ring', ['Камертон: нота «ля» 🎵', 'Чотири зубчики, усі рівні 🍴'], { max: 12, size: 5.5 }); L('Ножі', 'ring', ['Тримаю лише за ручку 🔪', 'Гострий. Кладу назад'], { max: 12, size: 5.5 });
    L('Скатертини', 'squeeze', ['Льон! 🌿', 'Вишиті сніжинки ❄️']); L('Гірлянди', 'shake', ['Ще більше заплуталась 😵', 'Блимнула! ✨']); L('Настільні ігри', 'shake', ['Торох-торох! 🎲', 'Фішок на одну менше. Знову']); L('Пледи', 'squeeze', ['Замотатися б і заснути 😴', 'Теплий 🧶']); L('Капці', 'toss', ['Ляп! 🩴', 'Помпон на місці']); L('Ялинкові кулі', 'ring', ['Дзінь! 🎄', 'Бачу в ній себе, кругленьку 😄'], { max: 5, close: 1 });
    L('Спеції', 'sniff', ['Кориця 💛', 'А… а-а-апчхи! 🤧', 'Паприка. Гостро! 🌶️'], { then: (q, I) => { if ((I.n = (I.n || 0) + 1) % 3 === 2) C.after(1, () => { C.shake(3); noise(.25, .3, 'bandpass', 1400, 1); }); } });
    L('Кулінарні книжки', 'read', ['Сторінка в борошні. Значить, рецепт робочий 👌', 'На полях: «солі менше!» ✏️', 'Закладка на пампушках 🧄'], { max: 18 }); L('Чашки', 'ring', ['Дзинь! Без жодної щербинки ☕', 'Ця дзвенить на «соль» 🎵'], { close: 1 }); L('Посуд', 'ring', ['Порцеляна! 🍽️', 'Тримаю двома руками. Майже'], { max: 16 }); L('Ополоники', 'ring', ['Бом! До обіду! 🥄', 'Мікрофон для кухарки 🎤'], { max: 14, size: 5 });
    /* open cupboards also answer to a knock when shut */
    for (const n of ['Шафка з каструлями', 'Під мийкою', 'Смітник', 'Ящик з овочами', 'Шафка з крупами', 'Шафка з пластівцями й чаєм', 'Шухляда пекаря', 'Шухляда з дрібницями', 'Шухляда з приборами', 'Шухляда зі смаколиками', 'Комод: скатертини', 'Комод: гірлянди', 'Комод: настільні ігри', 'Ящик: пледи', 'Ящик: капці', 'Ящик: ялинкові кулі']) { const m = /каструл|прибор|кулі/.test(n) ? 'glass' : /круп|пластівц|ігри/.test(n) ? 'kibble' : /смакол/.test(n) ? 'crunch' : 'tap'; this.on('kit:' + n, 'f', h => (val(h.e) || [])[0] === 'відчинити' ? ['вгадати на слух', () => { sfx.tap(); C.after(.35, () => sfx[m]()); C.after(.7, () => this.over(h, { glass: 'Дзенькає! 🎶', kibble: 'Шурхотить! 🌾', crunch: 'Шелестить обгортками! 🍫', tap: 'Глухо. Щось мʼяке або повне 🤔' }[m])); }] : null); }
    this.on('kit:Обідній стіл', 'r', h => (val(h.f) || [])[0] ? ['протерти', () => { this.run(1.2, u => { if (Math.random() < .3) FX.add('✨', V(mix(-265, -211, u), -116 + rnd(16), 18), { size: 2.4, v: V(0, 0, 3), life: .8 }); }); noise(1.1, .08, 'bandpass', 1500, 2, 0, 900); }] : null);
    this.on('kit:Дошка', 'f', () => ['постукати ритм', () => { [0, .18, .36, .45, .63, .9, 1.08].forEach((t, i) => C.after(t, () => noise(.05, .3, 'bandpass', i % 3 ? 700 : 420, 3))); }]);
    /* blackout keeps its own candles: here only the wish */
    this.wish('kit:Свічки', 'f', () => K.flame && !K.meal.carry); let din = 0; this.on('kit:Лампи над столом', 'f', () => din || K.off.lamp ? null : ['дзенькнути по плафону', () => { din = 1; sfx.glass(); [0, .12, .3, .38, .6].forEach((t, i) => C.after(t, () => { K.off.lamp = i % 2 ? 0 : 1; })); C.after(.75, () => { K.off.lamp = 0; din = 0; }); }]);
    this.on('kit:Кавомолка', 'f', h => ['жменя зерен', () => { sfx.kibble(); for (let i = 0; i < 9; i++) C.after(i * .06, () => FX.add('🫘', V(-201 + rnd(2), -53, 34), { size: 2.2, v: V(rnd(4), -3, 1), g: 40, life: .7 })); C.after(.7, () => this.over(h, 'Пахне! Одне зернятко втекло 🫘')); }]);
    this.on('kit:Чайник', 'f', h => K.fire2.on ? ['дмухнути на носик', () => { sfx.exhale(.5); tone(1650, 1.1, 'sine', .04, .2, 2100); this.over(h, 'Фіііть! 🎵'); }] : ['зазирнути під кришку', () => { sfx.glass(); const o = K.ket; this.run(.8, u => { o.rotation.x = Math.sin(u * PI) * .16; }, () => { o.rotation.x = 0; }); this.over(h, K.meal.hot > T() ? 'Гаряча! Паруватиме ще довго ♨️' : 'Вода холодна. Треба закипʼятити 💧'); }]);
    this.on('kit:Духовка', 'f', h => ['зазирнути у віконце', () => { sfx.click(); this.over(h, K.ot ? `Ще ${Math.max(1, Math.ceil(6 - (T() - K.ot)))} с. Рум’яніє! 🍪` : K.cookies ? `На тарілці ще ${K.cookies}. Духовка відпочиває` : 'Порожньо. А тарілка теж порожня! 😱'); }]);
    this.on('kit:Мийка', 'f', h => ['бризнути', () => { sfx.pour(); for (let i = 0; i < 12; i++) FX.add('💧', V(-290, -54, 20), { size: 2.2, v: V(rnd(26), -10 - Math.random() * 16, 16 + Math.random() * 10), g: 60, life: .8 }); const G = this.near(50)[0]; if (G) C.after(.5, () => { G[2].eng = T() + 2; C.say(G[1], pick(['Ай, мокро! 💦', 'Ну начувайся! 😄'])); }); }]);
    /* a cookie for the nearest guest */
    this.on('kit:Печиво', 'f', () => { const G = this.near(190)[0]; return G && K.cookies && !(K.treats && K.treats.what) ? ['пригостити: ' + G[2].nick, () => this.give(G[1])] : null; });
    this.on('kit:Мандаринки', 'f', () => K.mands > 2 && !K.filling && !(K.treats && K.treats.what) ? ['жонглювати', () => this.juggle()] : null);
    /* the hood really pulls the steam up */
    let air = null; this.hood = 0; this.get('kit:Витяжка').forEach(h => { h.e = () => [this.hood ? 'вимкнути' : 'увімкнути', () => { this.hood ^= 1; sfx.click(); if (this.hood) this.over(h, 'Шшшш… 💨'); }]; h.f = () => this.hood ? ['піддати пари', () => { for (let i = 0; i < 10; i++) C.after(i * .12, () => FX.add('puff', V(-251 + rnd(16), -54 + rnd(6), 20), { size: 3, a: .22, v: V(rnd(2), 0, 24), life: 1.1, grow: .4 })); }] : null; });
    this.ticks.push(() => { const on = this.hood; if (on && !air) air = loop('bandpass', 420, .8); if (!air) return; const m = C.me, near = m.x < -120 && m.y > -240 && m.y < 0 && C.playing(), p = st.power ?? 1; air.vol(on && near && p > .5 ? .09 : 0); if (!on) { air.stop(); air = null; } });
    /* an apron can be worn, and people notice */
    this.apron = 0; const ap = C.N.kapron; this.get('kit:Фартухи').forEach(h => { h.e = () => [this.apron ? 'повісити назад' : 'приміряти', () => { const worn = this.apron ^= 1; ap.visible = !worn; sfx.swoosh(); C.toast(worn ? 'Фартух на тобі. Ти шеф-кухарка! 👩‍🍳' : 'Фартух на гачку'); const G = worn && this.near(140)[0]; if (G) C.after(1, () => C.say(G[1], pick(['Тобі личить! А що готуємо? 🍲', 'О, шеф на кухні! 👩‍🍳']))); }]; h.f = () => this.apron ? ['зав’язати бантик', () => this.bow(C.me)] : null; });
    this.dishes = ['Вареники з вишнею', 'Деруни зі сметаною', 'Налисники', 'Кутя', 'Чай і розмови']; const DISH = turns(this.dishes); this.on('kit:Меню', 'f', h => ['вписати страву', () => { K.special = DISH(); K.menu(); noise(.5, .09, 'highpass', 3200, 1); this.over(h, 'Дописано: ' + K.special.toLowerCase() + ' ✍️'); if (C.P.Anastasiia && C.P.Anastasiia.root.visible) C.after(1.4, () => C.say('Anastasiia', 'Встигнемо! Мені потрібні руки 👩‍🍳')); }]);
    const radio = this.get('kit:Радіо')[0]; if (radio) { let k = 0; radio.f = () => ['інша хвиля', () => { k = (k + 1) % 3; noise(.5, .12, 'bandpass', 1200, 3, 0, 3400); C.after(.45, () => C.playMusic(KINDS[k], 'radio')); this.over(radio, '📻 ' + TAPE[KINDS[k]]); }]; }
    this.on('kit:Сухоцвіти', 'f', h => ['дмухнути', () => { sfx.exhale(.5); for (let i = 0; i < 12; i++) FX.add(i % 3 ? 'puff' : '🌾', V(-168 + rnd(8), -214, 34 + rnd(14)), { size: i % 3 ? 1.1 : 2.4, a: .7, color: i % 3 ? '#f4e2c0' : '#fff', v: V(rnd(8), 9, 4), life: 2.4, sway: 5 }); }]);
    this.pane('kit:Вікно', 50, 42, [-332, -130, 52], [0, 1, 0], [1, 0, 0], K.g);
    /* seats */
    for (const q of ['kit:Крісло', 'kit:Диванчик', 'kit:Лавка']) this.on(q, 'f', h => ['поплескати: сідай!', () => { sfx.pat(); const G = this.near(140)[0]; if (G) C.say(G[1], pick(['Дякую, зараз! 😊', 'О, місце для мене? 💛'])); else this.over(h, 'Запрошено. Лишилось когось покликати 🙂'); }]);
    this.on('kit:Килим', 'f', () => ['перекотитися', () => { let was = 0; sfx.swoosh(); this.run(1.5, u => { const a = 2 * PI * sm(u); C.look(a - was); was = a; }); }]); this.on('kit:Підлога', 'f', () => ['тупнути', () => { sfx.land(); C.shake(.8); C.after(.2, () => sfx.glass()); }]); this.on('kit:Стіна', 'f', () => ['постукати', () => { sfx.knock(); C.after(.8, () => C.toast('Чашки на полиці тихенько дзенькнули ☕')); C.after(.2, () => sfx.glass()); }]); this.on('kit:Стеля', 'f', () => ['підстрибнути й дістати', () => { C.shake(1.2); sfx.land(); }]);
  }
  bow(at) { const { C } = this; C.sfx.scratch(); C.FX.burst(V(at.x - Math.sin(at.yaw) * 20, at.y + Math.cos(at.yaw) * 20, 22), ['🎀', '✨'], 6); }
  give(n) {
    const { C } = this, K = C.kitchen, p = C.P[n]; if (!p || !K.cookies) return; const o = K.cook[--K.cookies], a = o.position.clone(); C.sfx.swoosh(); this.run(.8, u => { const b = p.headPos(); b.z -= 5; o.position.lerpVectors(a, b, sm(u)); o.position.z += Math.sin(u * PI) * 12; o.scale.setScalar(1 + .3 * Math.sin(u * PI)); }, () => { o.visible = false; o.position.copy(a); o.scale.setScalar(1); C.sfx.crunch(); p.eng = C.T() + 3; C.say(n, pick(['Мм, дякую! 🍪', 'Моє улюблене! 🥰', 'Хрум! Ще є?'])); });
  }
  /* three mandarins in the air. Press E at every round, and it goes on */
  juggle() {
    const { C } = this, K = C.kitchen; if (this.mode || !C.hand.free()) return; this.juggling = 1; const L = K.mand.slice(K.mands - 3, K.mands), a = L.map(o => o.position.clone()); let t = 0, last = 0, n = 0, end = 0; K.filling = 1; const stop = () => { if (end) return; end = 1; this.juggling = 0; this.mode = null; C.hand.clear(it); C.sfx.land(); if (n) C.toast(this.record('juggle', n) ? `Жонглювання: ${n}. Рекорд! 🤹` : `Жонглювання: ${n}. Рекорд ${this.best.juggle}`); const b = L.map(o => o.position.clone()); this.run(.5, u => L.forEach((o, i) => { o.position.lerpVectors(b[i], a[i], sm(u)); o.scale.setScalar(mix(.62, 1, u)); }), () => { L.forEach((o, i) => { o.position.copy(a[i]); o.scale.setScalar(1); }); K.filling = 0; }); }, it = { drop: stop };
    C.hand.set(it); C.sfx.swoosh(); const speed = () => 1.05 + n * .035, due = () => t - last; this.mode = { e: () => [due() > .62 && due() < 1.25 ? 'лови! 🍊' : 'чекай…', () => { if (due() < .62) return stop(); last = t; n++; C.tone(520 + n * 30, .08, 'triangle', .12); }], f: () => ['досить', stop] };
    const step = dt => { if (end) return false; t += dt; if (due() > 1.25) { stop(); return false; } C.cam.updateMatrixWorld(true); L.forEach((o, i) => { const u = (t * speed() + i / 3) % 1, x = u < .72 ? mix(-2.7, 2.7, u / .72) : mix(2.7, -2.7, (u - .72) / .28), y = u < .72 ? -2.7 + 4 * 4.4 * (u / .72) * (1 - u / .72) : -2.9; o.position.copy(C.cam.localToWorld(V(x, y, -11))); o.scale.setScalar(.62); }); return true; }; this.live = step;
  }

  /* ================= the library ================= */
  library() {
    const { C } = this, { sfx, FX } = C, T = C.T, U = C.floors.up;
    this.on('lib:Робоче місце', 'f', h => ['лишити стікер', () => { sfx.pop(); this.over(h, pick(['📝 «Не забудь обід!»', '📝 «Ти молодець»', '📝 «Крісло риплить, але любить тебе»'])); const G = this.near(60)[0]; if (G) C.after(1.2, () => C.say(G[1], 'Хто це лишив? Мило! 💛')); }]);
    this.look('lib:Полиця', 'read', ['Комікс: такса в космосі 🚀', 'Підручник 1987 року. Без нейтралки 😄', 'Усередині засушений листок 🍁'], { verb: 'взяти книжку', max: 14 });
    this.on('lib:Крісло', 'f', h => ['збити подушку', () => { sfx.pat(); C.after(.2, () => sfx.pat()); FX.burst(V((val(h.box)[0] + val(h.box)[1]) / 2, (val(h.box)[2] + val(h.box)[3]) / 2, 18), ['🪶'], 5); }]);
    const blink = (n, h) => { const z = U.z, was = !!z.off[n]; [0, .1, .24, .32, .5].forEach((t, i) => C.after(t, () => { z.off[n] = i % 2 ? was : !was; })); C.after(.62, () => { z.off[n] = was; }); sfx.click(); }; this.on('lib:Лампи над столом', 'f', h => ['поблимати: увага!', () => { blink('pend', h); const L = this.near(160).slice(0, 2); L.forEach(([, n], i) => C.after(.8 + i * .7, () => C.say(n, pick(['Нарада? 👀', 'Обід? 🍲', 'Що, вже пʼята? 😄'])))); }]); this.on('lib:Торшер', 'f', h => ['поблимати', () => blink('lamp', h)]); this.on('lib:Зелена лампа', 'f', h => ['смикнути шнурочок', () => { blink('pend', h); this.over(h, 'Клац-клац! 💚'); }]);
    this.pane('lib:Вікно', 58, 44, [335.4, 801, 48], [0, -1, 0], [-1, 0, 0]);
    this.on('lib:Вініловий програвач', 'f', h => ['здмухнути порох', () => { sfx.exhale(.5); for (let i = 0; i < 8; i++) FX.add('puff', V(129 + rnd(12), 725, 24), { size: 1.4, a: .3, v: V(rnd(6), 7, 4), life: 1.5, grow: 1.5 }); this.over(h, 'Тепер без тріску. Майже 💿'); }]);
    this.on('lib:Принтер', 'f', h => ['поплескати, щоб не жував', () => { sfx.tap(); C.after(.4, () => sfx.ghu()); this.over(h, pick(['Бррр… Готовий! 🖨️', 'Він любить ласку 🖨️💛'])); }]);
    this.on('lib:Двері на сходи', 'f', () => ['послухати', () => { sfx.tap(); C.toast(SND.music ? 'Знизу грає музика 🎶' : 'Тихо. Тільки портрети посопують 🖼️'); }]);
    this.back('lib:Світло'); this.back('gym:Світло');
    this.on('lib:Печиво', 'f', () => { const G = this.near(110)[0], j = U.jar; return G && j.n && j.s === 'shut' ? ['пригостити: ' + G[2].nick, () => this.fromJar(G[1])] : null; });
  }
  fromJar(n) {
    const { C } = this, j = C.floors.up.jar, p = C.P[n]; if (!p || !j.n) return; j.n--; j.pile(j.n, true); C.sfx.glass(); const q = p.headPos(), at = V(329.6, 721, 28); C.FX.add('🍪', at, { size: 4, v: q.sub(at).add(V(0, 0, 8)), g: 16, life: 1 }); C.after(1, () => { C.sfx.crunch(); C.say(n, pick(['Дякую! Саме вчасно 🍪', 'Мм! Тепер можна й тікет 😄'])); });
  }
  /* light switches: the previous mood, not only the next one */
  back(q) { this.get(q).forEach(h => { const z = C2(this.C, q), M = z.moods; h.f = () => ['назад: ' + M[(z.mood + M.length - 1) % M.length][0], () => { z.mood = (z.mood + M.length - 1) % M.length; this.C.sfx.chime(); }]; }); }

  /* ================= the gym ================= */
  gym() {
    const { C } = this, { sfx, FX, me } = C, T = C.T, G = C.floors.down;
    /* the pulse is real: it goes up when you run, jump and lift */
    let hr = 72; this.puls = k => { hr = Math.min(178, hr + k); }; let ox = me.x, oy = me.y; this.ticks.push(dt => { const v = Math.hypot(me.x - ox, me.y - oy) / Math.max(dt, .001); ox = me.x; oy = me.y; const run = G.run && me.seat === G.run ? 105 + 22 * (G.fast || 1) : v > 80 && v < 200 ? 128 : v > 20 && v < 200 ? 92 : this.hold ? 120 : 70; hr += (run - hr) * (1 - Math.exp(-dt * (run > hr ? .12 : .05))); });
    this.on('gym:Бігова доріжка', 'f', h => ['виміряти пульс', () => { const n = Math.round(hr); for (let i = 0; i < 5; i++) { const w = i * 60 / n; tone(90, .12, 'sine', .22, w, 60); tone(80, .1, 'sine', .14, w + .14, 55); } C.toast(`Пульс ${n} ❤️ ${n > 130 ? 'Оце темп!' : n > 95 ? 'Розігрів є' : 'Спокійний, як у Кіма'}`); }]);
    this.look('gym:Гантелі', 'curl', ['Раз! 💪', 'Два! Лікоть до тіла', 'Три! Ще трішки 🔥', 'Чотири! Дзеркало схвалює ✨'], { verb: 'взяти в руку', max: 14, then: () => { this.puls(4); G.reps++; G.act = { k: 'curl', until: T() + 1.3 }; } });
    this.on('gym:Килимок', 'f', (h, i) => this.hold ? null : ['планка на час', () => { const x = [-196, -160][i]; this.endure('plank', 'Планка', 60, x, 799, 11, 0, [x + 16, 799], -.35, -4); }]);
    this.on('gym:Шведська стінка', 'f', h => this.hold ? null : ['повиснути на час', () => { this.endure('hang', 'Вис', 45, -98, 799, 47, -PI / 2, [-108, 799], .1, 18); sfx.creak(); }]);
    /* the ball rolls where it is pushed, comes off the walls and slowly goes home */
    const B = G.ball, home = [B.position.x, B.position.y], v = [0, 0], disc = C.solids.find(s => s.r === 8.6 && Math.abs(s.x - home[0]) < 1), box = [-142, -103, 772, 860]; let idle = 9; const ax = V(0, 0, 0), dq = new THREE.Quaternion();
    this.on('gym:Фітбол', 'f', h => ['штовхнути', () => { const dx = B.position.x - me.x, dy = B.position.y - me.y, l = Math.hypot(dx, dy) || 1; v[0] = dx / l * 62; v[1] = dy / l * 62; idle = 0; sfx.bub1(); sfx.pat(); }]);
    this.ticks.push(dt => { const p = B.position; idle += dt; const s = Math.hypot(v[0], v[1]); if (s < 4 && idle > 5) { const dx = home[0] - p.x, dy = home[1] - p.y, l = Math.hypot(dx, dy); if (l < .3) { v[0] = v[1] = 0; if (l) { p.x = home[0]; p.y = home[1]; if (disc) { disc.x = p.x; disc.y = p.y; } } return; } if (Math.hypot(p.x + dx / l * 14 - me.x, p.y + dy / l * 14 - me.y) < 14) return; v[0] = dx / l * Math.min(12, l * 2 + 1); v[1] = dy / l * Math.min(12, l * 2 + 1); } else { const k = Math.exp(-dt * .7); v[0] *= k; v[1] *= k; if (s < .5 && idle < 5) return; }
      p.x += v[0] * dt; p.y += v[1] * dt; for (const [a, lo, hi] of [['x', box[0], box[1]], ['y', box[2], box[3]]]) { const i = a === 'x' ? 0 : 1; if (p[a] < lo || p[a] > hi) { p[a] = cl(p[a], lo, hi); if (Math.abs(v[i]) > 8) sfx.pat(); v[i] *= -.7; } }
      /* nobody is run over: it bounces off people too */ for (const n in C.P) { const r = C.P[n].root.position; if (!C.P[n].root.visible || r.y < 400) continue; const dx = p.x - r.x, dy = p.y - r.y, l = Math.hypot(dx, dy) || 1; if (l < 14) { p.x = r.x + dx / l * 14; p.y = r.y + dy / l * 14; const q = Math.hypot(v[0], v[1]) * .5; v[0] = dx / l * q; v[1] = dy / l * q; } }
      const w = Math.hypot(v[0], v[1]); if (w > .1) B.quaternion.premultiply(dq.setFromAxisAngle(ax.set(-v[1] / w, v[0] / w, 0), w * dt / 8.5)); if (disc) { disc.x = p.x; disc.y = p.y; } });
    const sp = this.get('gym:Колонка')[0]; if (sp) { let k = 1; sp.f = () => ['інший трек', () => { k = (k + 1) % 3; sfx.click(); C.playMusic(KINDS[k], 'gym'); this.over(sp, '🔊 ' + TAPE[KINDS[k]]); }]; }
    this.on('gym:Неон «ЩЕ РАЗ»', 'f', () => ['поблимати', () => { const n = G.pal; for (let i = 1; i < 11; i++) C.after(i * .13, () => { G.pal = (n + i) % 5; }); C.after(1.5, () => { G.pal = n; }); sfx.chime(); }]);
    let pose = 0; this.on('gym:Дзеркало', 'f', () => ['стати в позу', () => { G.act = { k: ['curl', 'box'][pose++ % 2], until: T() + 1.6 }; sfx.click(); C.after(.7, () => { sfx.click(); FX.burst(V(me.x, 880, 40), ['✨', '📸'], 6); C.toast(pick(['Клац! На обкладинку 📸', 'Біцепс дня 💪'])); }); }]);
    for (const h of this.old.filter(h => !h.who && /^Шафка \d/.test(h.name))) { const old = h.f, n = +h.name.slice(-1); h.f = () => val(old) || (/^Шафка \d/.test(h.name) ? ['простукати', () => { const f = [262, 294, 330, 392, 440, 523][n - 1]; tone(f, .5, 'triangle', .14); noise(.06, .2, 'bandpass', 900, 2); }] : null); }
  }

  /* ================= the bathroom ================= */
  bath() {
    const { C } = this, { st, sfx, FX } = C, B = C.bath, T = C.T, L = (n, k, w, o) => this.look('bath:' + n, k, w, o);
    this.wish('bath:Свічка', 'f', h => (val(h.e) || [])[0] === 'задмухати'); this.on('bath:Світильник', 'f', () => st.scoOff ? null : ['поблимати', () => { [0, .1, .22, .3].forEach((t, i) => C.after(t, () => { st.scoOff = i % 2 ? 0 : 1; })); sfx.click(); }]); this.get('bath:Світло у ванній').forEach(h => { h.f = () => ['попередній настрій', () => { st.bmood = (st.bmood + 3) % 4; sfx.click(); }]; });
    /* hot or cold: steam on the mirror or goose bumps */
    B.hotW = 1; const temp = () => [B.hotW ? 'холодніше ❄️' : 'гарячіше ♨️', () => { B.hotW ^= 1; sfx.click(); if (!st.shower && !st.tap) return C.toast(B.hotW ? 'Буде гаряча ♨️' : 'Буде крижана ❄️'); if (B.hotW) { C.toast('Ооо, тепло ♨️'); } else { C.shake(2.5); C.toast('Брррр! Бадьорить! 🥶'); } }]; this.on('bath:Душ', 'f', temp); this.on('bath:Умивальник', 'f', temp); this.ticks.push(dt => { if (!B.inside() || !B.hotW || !(st.tap || st.shower)) return; st.fog = Math.min(1, (st.fog || 0) + dt * .035); if (st.tap && Math.random() < dt * 5) B.puff(-181 + rnd(6), -308, 27, 2, .12, 6, 1.6); });
    this.on('bath:Ручний душ', 'f', () => ['бризнути', () => { sfx.pour(); for (let i = 0; i < 16; i++) FX.add('💧', V(-242, -308, 40), { size: 2, v: V(rnd(22), 18 + Math.random() * 14, 4 + rnd(12)), g: 50, life: .9 }); }]); this.on('bath:Тропічний душ', 'f', () => st.shower ? ['станцювати під дощем', () => { C.dance(); }] : null); this.on('bath:Кран ванни', 'f', () => ['надути бульбашку', () => { FX.add('🫧', V(-312, -246, 24), { size: 3, v: V(5, 4, 6), life: 4, grow: 2.6, sway: 3 }); sfx.bub1(); C.after(3.9, () => sfx.pop()); }]);
    L('Книжка', 'read', ['Розділ 5: «Рушник, друг людини» 📘', 'Сторінка трохи хвиляста від пари']); this.on('bath:Вишневий сік', 'f', () => ['цокнутися з таксою', () => { sfx.glass(); C.after(.25, () => { B.dk.hop = 1; B.wave = T(); tone(720, .09, 'square', .05, 0, 1500); }); C.toast('За вихідні без дедлайнів! 🍒'); }]); L('Журнали', 'read', ['Тест: «Який ти рушник?» 📰', 'Гороскоп для такс: чекай на ковбаску 🌭'], { in: 1 }); L('Рушники', 'squeeze', ['Ще теплий! 🔥', 'Пухнастий, як Бейліс'], { max: 18.9, close: 1 }); L('Рушнички', 'squeeze', ['Маленький, для лапок 🐾', 'Складений рівнесенько 📐'], { in: 1 }); L('Банні рушники', 'squeeze', ['Обіймальний розмір 🤗', 'Лаванда! 💜'], { max: 16 }); L('Баночки', 'sniff', ['Троянда й трохи бекону 🥓', 'Ледь не сіла муха. Ні, це блискітка ✨'], { in: 1 }); L('Шампуні', 'squeeze', ['Пфф! Бульбашка 🫧', 'Майже порожній. Хто?!'], { in: 1 }); L('Бомбочки для ванни', 'sniff', ['Пахне цукерками 🍬', 'Шипить, якщо прислухатися'], { in: 1, close: 1 });
    L('Папір', 'toss', ['Не розмотався! 🧻', 'Рулон у польоті 🏀'], { verb: 'взяти рулон', max: 12 });
    this.on('bath:Халати', 'f', () => ['накинути й крутнутися', () => { let was = 0; sfx.swoosh(); B.hi = T() + 3; this.run(1.6, u => { const a = 2 * PI * sm(u); C.look(a - was); was = a; }); C.toast('Королева ванної кімнати 👑'); }]);
    this.on('bath:Кошик із рушниками', 'f', h => ['понюхати чистоту', () => { sfx.exhale(.4); this.over(h, 'Сонце й порошок ☀️'); }]); this.on('bath:Відро для лап', 'f', h => ['барабанити', () => { [0, .2, .3, .5, .7, .8].forEach((t, i) => C.after(t, () => { tone(i % 2 ? 210 : 165, .16, 'triangle', .2, 0, 120); noise(.04, .2, 'bandpass', 900, 3); })); }]);
    this.on('bath:Кахель', 'f', () => ['зіграти на плитці', () => { const f = 392 * 2 ** (Math.round((C.me.pitch + .6) * 9) / 12); tone(f * 2, .4, 'sine', .1); tone(f * 5.4, .1, 'sine', .02); noise(.02, .1, 'highpass', 5000, 1); FX.add('♪', V(C.me.x - Math.sin(C.me.yaw) * 22, C.me.y + Math.cos(C.me.yaw) * 22, C.me.z + 4), { size: 3, color: '#ffd1e6', v: V(0, 0, 6), life: 1 }); }]); this.on('bath:Стіна', 'f', () => ['постукати', () => { sfx.knock(); C.after(.8, () => C.toast(this.somebody(p => p.x > -134 && p.x < 130 && p.y < 0) ? 'З вітальні: «Ти там скоро?» 😄' : 'Луна відповіла по-ванному гучно 🛁')); }]);
  }

  /* ================= the stairs ================= */
  stairs() {
    const { C } = this, { sfx, FX } = C, S = C.stairs, T = C.T;
    /* the portraits lean out of their frames to be scratched behind the ear */
    ['Портрет космонавта', 'Портрет дідуся', 'Портрет королеви'].forEach((n, i) => this.on('stair:' + n, 'f', h => ['почухати за вушком', () => { const m = S.pics[i].material.map; m.center.set(.5, .5); sfx.purr(); this.run(2.2, u => { const k = Math.sin(u * PI); m.repeat.setScalar(1 - .28 * k); m.rotation = Math.sin(u * 22) * .06 * k; }, () => { m.repeat.setScalar(1); m.rotation = 0; }); FX.burst(this.at(h), ['❤️'], 5); this.over(h, ['Хвіст стукає об скафандр 🚀', 'Монокль запітнів 🧐', 'Корона зʼїхала набік 👑'][i]); }]));
    this.on('stair:Лампа виконроба', 'f', h => C.st.wl ? ['клацнути тричі', () => { [0, .2, .4, .6, .8].forEach((t, k) => C.after(t, () => { C.st.wl = k % 2 ? 1 : 0; sfx.click(); })); C.after(1, () => { C.st.wl = 1; this.over(h, 'SOS прийнято! 👷'); }); }] : null);
    for (const [n, e] of [['Бордова фарба', '#7d1f38'], ['Золота фарба', '#e9c15c']]) this.on('stair:' + n, 'f', h => ['розмішати', () => { this.run(1.6, u => { if (Math.random() < .35) FX.add('puff', this.at(h).add(V(Math.cos(u * 20) * 2, Math.sin(u * 20) * 2, 0)), { size: 1.2, color: e, a: .8, v: V(rnd(3), rnd(3), 9), g: 34, life: .6 }); }); sfx.bubble(); this.over(h, 'Без грудочок 🎨'); }]);
    this.on('stair:Перила', 'f', () => ['протерти рукавом', () => { sfx.scratch(); FX.burst(V(C.me.x - Math.sin(C.me.yaw) * 16, C.me.y + Math.cos(C.me.yaw) * 16, C.me.z - 6), ['✨'], 8); C.toast('Тепер ще слизькіші 😏'); }]); this.on('stair:Шпалери', 'f', () => ['послухати стіну', () => { sfx.tap(); C.toast(SND.music ? 'Стіна тихо гуде в такт музиці 🎶' : 'Чути, як тріщить камін 🔥'); }]);
  }

  /* ================= the wardrobe ================= */
  wardrobe() {
    const { C } = this, { sfx, FX } = C, W = C.wardrobe, L = (n, k, w, o) => this.look('ward:' + n, k, w, o);
    this.on('ward:Шапка', 'f', () => ['підкинути', () => { const o = C.N.hats; if (!o.visible) return; const z = o.position.z; sfx.swoosh(); this.run(.8, u => { o.position.z = z + 4 * 10 * u * (1 - u); o.rotation.z = u * 2 * PI; }, () => { o.position.z = z; o.rotation.z = 0; sfx.pat(); C.toast('Просто на гачок! 🎩'); }); }]);
    this.on('ward:Дошка з фото', 'f', h => { const D = C.lounge, n = D.phk; return n == null ? null : ['поцілувати фото', () => { D.phT = C.T() + 1.4; FX.burst(this.at(h).add(V(0, 4, -16)), ['❤️', '💋'], 7); sfx.pop(); }]; });
    for (const n of ['Арні', 'Бейліс']) L('Нашийник ' + n, 'ring', ['Медалик: імʼя й телефон 🏅', 'Дзинь! І хтось уже біжить 🐕'], { max: 10, all: 1, then: () => { const k = n === 'Арні' ? 'gsd' : 'pup'; C.after(1, () => { sfx.bark(k === 'pup' ? 1.3 : 1); C.P[k].happy = C.T() + 3; }); } });
    this.on('ward:Лавка', 'f', h => ['поплескати', () => { sfx.pat(); this.over(h, 'Для взування й роздумів 👢'); }]); { const o = V(-137, -411, 25), c = Math.cos(-1.15), s = Math.sin(-1.15); this.pane('ward:Дзеркало', 14, 30, [o.x + s * 1.35, o.y - c * 1.35, o.z], [c, s, 0], [s, -c, 0], W.z.g); this.pane('ward:Вікно', 24, 28, [-62, -419.4, 49], [-1, 0, 0], [0, 1, 0], W.z.g); }
    L('Взуття', 'toss', ['Ліва. Права десь поруч 👢', 'Підошва чиста! Дивина'], { max: 14 }); L('Кошики з шапками', 'squeeze', ['Мʼякенька! 🧶', 'З помпоном'], { verb: 'витягти щось', max: 8 }); L('Сувеніри Lisa', 'toss', ['Дуже крихке! Але спіймала 😅', 'Пахне далекими краями 🌍'], { max: 16 });
    this.get('ward:Світло').forEach(h => { h.f = () => ['попередній режим', () => { W.mood = (W.mood + 2) % 3; sfx.click(); }]; }); this.on('ward:Підлога', 'f', () => ['тупнути', () => { sfx.land(); C.shake(.8); }]); this.on('ward:Стіна', 'f', () => ['притулити вухо', () => { sfx.pat(); C.toast(SND.music ? 'За стіною грає музика 🎶' : 'За стіною хтось сміється 😄'); }]);
  }

  tick(dt) {
    for (const j of this.jobs.slice()) { j.t += dt; const u = Math.min(1, j.t / j.d); j.f(u); if (u >= 1) { this.jobs.splice(this.jobs.indexOf(j), 1); if (j.end) j.end(); } }
    if (this.live && !this.live(dt)) this.live = null; this.holding(dt); this.enduring(dt); for (const f of this.ticks) f(dt);
    const w = this.w; if (w) { w.t += dt; const p = this.at(w.h); if (w.t > 1.7 && w.t < 2.7 && Math.random() < dt * 26) this.C.FX.add('✨', V(p.x + rnd(9), p.y + rnd(5), p.z + rnd(4)), { size: 3.4, v: V(0, 0, 9), life: .6 }); else if (w.t < 1.7 && Math.random() < dt * 5) this.C.FX.add('✨', V(p.x + rnd(7), p.y, p.z), { size: 1.8, v: V(0, 0, 4), life: .8 }); if (w.t > 4.5) this.w = null; }
  }
}
const C2 = (C, q) => C.floors.list.find(z => z.f === (q.startsWith('lib') ? 1 : -1));
