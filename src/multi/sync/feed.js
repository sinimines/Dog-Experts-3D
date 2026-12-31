/* The food of the pets (feed.js): who carries a sack, pours, asks somebody to do it. The dogs and the cat of every house then come and eat by themselves */
const POUR = 2.8, TILT = 2.05, sm = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
export default (S, C) => {
  const F = C.feeder, own = { ask: F.ask.bind(F), who: F.who.bind(F), sack: F.sack.bind(F), tip: F.tip.bind(F) }; let n = 0, busy = null;
  const mate = i => [...S.players.all.values()].find(q => q.sack && q.sack.b.i === i);
  /* the bowl fills by itself: when nobody here can do what was done there */
  const fill = b => { let t = 0; const from = b.lvl; const f = dt => { t += dt; F.level(b, from + (1 - from) * sm(t / POUR)); if (t >= POUR) { S.ticks.splice(S.ticks.indexOf(f), 1); F.done(b); } }; S.ticks.push(f); };

  /* ---------- a player with a sack ---------- */
  F.tip = b => { const m = F.mine, was = m && m.pour; own.tip(b); if (m && !was && m.pour) n++; };
  S.hand('sack', () => F.mine ? [F.mine.i, n, F.mine.pour ? F.mine.pour.i : -1] : null, (q, v, old) => {
    if (!v || old && old[0] !== v[0]) { if (q.sack) { F.drop(q.sack); q.sack = q.load = null; if (!v) return; } }
    if (!v) return; const b = F.bowl[v[0]]; if (!q.sack) { S.carry(q, null); q.sack = { p: q.p, b }; F.give(q.sack); q.load = { o: q.sack.load, pose: 'sack' }; C.sfx.kibble(); }
    if (v[2] >= 0 && (!old || old[1] !== v[1])) { q.sack.t = 0; q.sack.to = F.bowl[v[2]]; q.sack.from = q.sack.to.lvl; q.sack.to.fresh = C.T() + POUR + 2; }
  });
  S.ticks.push(dt => { for (const q of S.players.all.values()) { const j = q.sack; if (!j || !j.to || !j.load) continue; const u = j.t += dt; j.load.rotation.x = TILT * sm(u / .5) * (1 - sm((u - .5 - POUR) / .5)); if (u > .5 && u < .5 + POUR) { q.p.root.updateMatrixWorld(true); const o = j.load.children[0]; F.run(j.to, dt, j.from, (u - .5) / POUR, o.localToWorld(q.p.root.position.clone().set(0, -.6, 18.6 * j.b.s)), 1); } if (u > 1 + POUR) { j.load.rotation.x = 0; F.done(j.to); j.to = null; } } });
  /* whoever pours says how much really got into the bowl: he may have walked away halfway */
  let last = null;
  S.ticks.push(() => { const b = F.mine && F.mine.pour; if (last && !b) S.emit('feed.lvl', [last.i, +last.lvl.toFixed(3)]); last = b || null; });
  S.on('feed.lvl', ([i, v]) => { const b = F.bowl[i]; if (!b || !(v >= 0 && v <= 1)) return; for (const q of S.players.all.values()) if (q.sack && q.sack.to === b) { q.sack.to = null; if (q.sack.load) q.sack.load.rotation.x = 0; } F.level(b, v); if (v > .9) F.done(b); else b.fresh = 0; });
  F.sack = (i, rustle) => { const q = mate(i); return q && !(F.mine && F.mine.i === i) ? { e: ['мішок зараз носять', () => C.toast(`${q.nick} несе цей корм 🐾`)], f: null } : own.sack(i, rustle); };

  /* ---------- somebody of the house is asked ---------- */
  F.ask = b => { const q = mate(b.i); if (q) return void C.toast(`${q.nick} уже несе цей корм 🐾`); own.ask(b); if (F.job && F.job.b === b) S.emit('feed.ask', [b.i, F.job.n]); };
  F.who = b => busy && !S.players.gone(busy) ? busy : own.who(b);
  S.on('feed.ask', ([i, who]) => { const b = F.bowl[i]; if (!b) return; if (!F.job && !mate(i) && !(F.mine && F.mine.i === i)) { busy = who; try { own.ask(b); } finally { busy = null; } } if (!F.job || F.job.b !== b) C.after(14, () => b.lvl < .5 && fill(b)); });
  S.own('main', Object.fromEntries(F.bowl.map((b, i) => S.names.filter(n => n.startsWith('Миска: '))[i]).filter(Boolean).map(n => [n, 'ef'])), 'sync/feed.js');
};
