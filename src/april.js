/* April (Даша) is at home: every time you come into the house she already sits at the tea table in the kitchen with a cup in her hands.
   She takes a sip as you come to the kitchen door, then waves and says hello. For everything else she is an ordinary guest (guests.js): the dinner, the dark, «Попрощатися». */
import * as THREE from 'three';
import { KIT } from './nav.js';
import { MP } from './multi/hook.js';
const WHO = 'April', SEATS = [1, 0, 3], V = (x, y, z) => new THREE.Vector3(x, y, z);                       // places at the tea table (TEAS in guests.js), the left chair is the player's
const HI = ['Привіт! Чай ще гарячий, сідай 🫖', 'О, ти якраз на чай! ☕', 'Заходь! Тобі з чебрецем чи з м’ятою? 🌿'], LINES = ['Ще ковточок — і до справ. Мабуть 😄', 'Чай, гірлянди й нікуди не треба… 🥰', 'Це вже третє горнятко. Чи четверте? 🍵', 'Чуєш, як тихо? Краса ❄️', 'До чаю б ще печива… 🍪'];
export class April {
  constructor(C) { this.C = C; this.see = 0; this.gone = 0; this.n = this.l = 0; this.puff = 0; }
  /* the player enters: she sits in her place, or goes there from wherever she was; not if somebody plays her */
  home() {
    const { C } = this, g = C.guests, a = g.A[WHO]; this.see = 0; if (MULTI && MP.gone(WHO)) return; if (a) { if (a.mode === 'leave' || a.mode !== 'act' && a.dest !== 'tea') g.invite(WHO, 'tea', true); return; }
    const i = SEATS.find(k => !g.taken('tea', k)); if (i == null) return; const s = g.places.tea[i], p = g.person(WHO); g.A[WHO] = { n: WHO, p, resident: false, dest: 'tea', slot: i, seat: s, on: s, mode: 'there', path: null, near: false, t: 0, say: C.T() + 30 };
    C.P[WHO] = p; p.key = WHO; p.trail = p.aside = p.gl = p.sh = null; p.speed = p.eng = p.fixed = 0; p.reach = [null, null]; C.scene.add(p.root); p.place(s.x, s.y, s.z, s.yaw).setPose('cup', 'sit'); p.hold('teacup'); p.at = s.from; p.root.visible = true; g.draw();
  }
  tick(dt) {
    const { C } = this, a = C.guests.A[WHO]; if (!a || a.mode !== 'there' || a.dest !== 'tea' || a.p.gl) return; const { p } = a, { me } = C, T = C.T(), meal = C.kitchen.meal;
    const level = me.y > KIT.y0 && me.y < KIT.y1, inn = level && me.x < KIT.x1, door = level && me.x < -92 && C.doors.sees(me.x, me.y, p.root.position.x, p.root.position.y), cup = p.item === 'teacup';
    if (inn || door) this.gone = 0; else if ((this.gone += dt) > 25) this.see = 0;                          // out for a while: next time she says hello again
    if (cup && (inn || door) && (this.puff -= dt) < 0) { this.puff = .45 + Math.random() * .4; C.FX.add('puff', p.hands[1].getWorldPosition(V()).add(V(0, 0, 2)), { size: .8, a: .2, v: V(0, 0, 3.2), life: 1.4, grow: 1.4, sway: 1 }); }
    if (!C.playing() || !cup || C.st.dark > .5) return;
    if (!this.see && (inn || door)) { this.see = 1; a.t = p.poseT = 0; }
    else if (this.see === 1 && inn && a.t > 2.4) { this.see = 2; p.wave(1.8); p.lookAt = [null, T + 3.5]; C.say(WHO, HI[this.n++ % HI.length], null, 3.4); a.say = T + 14; meal.busy = Math.max(meal.busy || 0, T + 4); }
    else if (this.see === 2 && inn && T > a.say && !(meal.busy > T) && C.guests.at('tea').length === 1) { a.say = T + 18 + Math.random() * 14; C.say(WHO, LINES[this.l++ % LINES.length]); }
  }
}
