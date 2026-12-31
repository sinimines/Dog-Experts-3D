/* The coffee machine of the library (coffee.js): one machine and three cups for everybody. A cup is on the worktop, in the machine or in somebody's hand */
const SPOT = [301, 725, 17.8 + 1.36], LAST = 4.6, R = v => Math.round(v * 100) / 100;
export default (S, C) => {
  const K = C.floors.up.coffee, { net } = S; let at = 0; const start = K.start.bind(K), visit = K.visit.bind(K), treat = K.treat.bind(K), V = a => K.cups[0].home.clone().set(...a);
  K.start = kind => { const was = K.busy; start(kind); if (!was && K.busy) at = Math.round(net.now()); };
  const place = k => k.where === 'hand' ? net.you : k.mate ? k.mate.pid : k.where === 'machine' && !k.by ? -1 : 0;
  S.state('cof', () => ({ d: K.kind, t: K.busy && K.inn && !K.inn.by ? at : 0, c: K.cups.map(k => { const p = place(k), brew = p === -1 && K.busy; return p === 0 && k.by ? [0, 0, 0, 0] : [p, brew ? 0 : R(k.lvl), k.kind, brew ? 0 : k.n || 0]; }) }), (v, q, first) => {
    K.kind = v.d;
    v.c.forEach(([p, lvl, kind, n], i) => {
      const k = K.cups[i], was = place(k), same = p === was && !k.by; if (k.by && p === 0 && !lvl) return;                 // a guest of mine has it, and nobody else needs it
      if (k.by || K.who && K.who.cup === k) K.drop();
      if (!same) {
        if (K.held === k) { K.held = null; K.sip = -1; } if (K.inn === k) { K.inn = null; if (K.busy) { K.t = -1; for (const j of K.jets) j.visible = false; } }
        if (k.mate) { const m = k.mate; k.mate = null; if (m.load && m.load.o === k.o) m.load = null; k.o.visible = true; }
        if (p === -1) { if (K.inn) K.home(K.inn); K.inn = k; K.go(k, V(SPOT), 'machine'); C.sfx.glass(); }
        else if (p > 0 && p !== net.you) { const m = S.who(p); if (m && m.p) { k.move = null; k.where = 'mate'; k.mate = m; S.carry(m, k.o); C.sfx.glass(); } else K.go(k, k.home, 'home'); }
        else { K.go(k, k.home, 'home', .5); C.sfx.glass(); }
        if (first && k.move) { k.move.t = 9; K.fly(0); }
      }
      if (p > 0 && p !== net.you && same && lvl < k.lvl) { const m = S.who(p); if (m) S.gesture(m, 'drink', 2.2); }
      if (kind !== k.kind || k.f.geometry !== K.faces[kind]) k.f.geometry = K.faces[k.kind = kind]; if (!(p === -1 && v.t)) { if (K.inn === k && K.busy) { if (K.t > LAST - 1) return; K.t = -1; for (const j of K.jets) j.visible = false; } k.lvl = lvl; k.n = n; K.level(k); }
    });
    if (v.t && !K.busy && K.inn && net.now() - v.t < LAST * 1000) { K.t = 0; at = v.t; const kind = K.inn.kind; K.t = -1; const m = K.inn.move; K.inn.move = null; start(kind); K.inn.move = m; K.t = Math.max(0, (net.now() - v.t) / 1000); }
  });
  /* whoever is asked for coffee, or comes by themselves, comes in every house */
  K.visit = (n, line) => { const ok = visit(n, line); if (ok) S.emit('cof.visit', [n, K.who.kind]); return ok; };
  S.on('cof.visit', ([n, kind]) => { if (visit(n)) K.who.kind = kind; });
  K.treat = n => { const latte = K.held.kind; treat(n); S.emit('cof.treat', [n, latte]); };
  S.on('cof.treat', ([n, kind], q) => { const p = C.P[n]; if (!p || !p.root.visible) return; p.eng = C.T() + 3; p.wave && p.wave(1.6); C.say(n, n === 'Daimon' && kind === 2 ? 'Оце — лате! Нарешті! 😍' : 'Ммм, дякую! ☕', null, 3.4); });
  S.goners.push(q => { for (const k of K.cups) if (k.mate === q) { k.mate = null; if (q.load && q.load.o === k.o) q.load = null; k.lvl = 0; K.level(k); K.go(k, k.home, 'home'); } });
  S.own('lib', { 'Кавомашина': 'ef', 'Біла чашка': 'ef', 'Бірюзова чашка': 'ef', 'Гірчична чашка': 'ef', 'Місце для чашок': 'ef' }, 'sync/coffee.js');
};
