/* One room of up to 8 players: who is in, their positions, the race on the roof and the evening score. The contract is server/PROTOCOL.md.
   Nothing here knows about Cloudflare or Node. env = { now(), after(ms, fn) → cancel, send(cid, obj), close(cid), load() → saved | undefined, save(obj) }.
   The host calls open(cid), message(cid, text), closed(cid). One timer serves every deadline (silence, the 15 s grace, the race). */

/* the same 27 as src/people-data.json without Courier; server/test.mjs compares them */
export const NAMES = ['Ashlyn', 'Teresa', 'Ave', 'Lisa', 'Daimon', 'Dana', 'Fred', 'Dean', 'Bobert', 'Taylor', 'Ashley', 'Sophia', 'Melissa', 'April', 'Anna', 'Anastasiia', 'Bohdan', 'Borys', 'Julie', 'Matthew', 'Sarah', 'Lily', 'Rose', 'Alina', 'Vitaliia', 'Nastya', 'Daryna'];
/* the pages that may enter: the game on Cloudflare and on GitHub Pages */
export const ORIGIN = ['https://game.dog-experts-3d.workers.dev', 'https://sinimines.github.io'], LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/, PATH = /^\/room\/([abcdefghjkmnpqrstuvwxyz23456789]{6})$/;

const MAX = 8, CONNS = 24, RECORDS = 100, TTL = 12 * 3600e3, HI = 60e3, QUIET = 30e3, QUIET_AWAY = 180e3, GRACE = 15e3, WAIT = 8e3, COUNT = 3e3, AFTER = 90e3, LONG = 900e3, SHOW = 15e3, MIN_RUN = 20e3, TOP = 40, PLACE = [5, 3, 2],
  ASK = 20e3, SEAT = 7e3, ROAD = 90e3, ROAD_MAX = 170e3, ROAD_MIN = 50e3, TOPS = 30;   // the arcade: time to answer, to sit down, the limit of the road, the end for everybody, faster is impossible
const HOLD = { boost: 71e3 };                                                      // this song plays to its end for everybody: nothing switches it off
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, flag = v => v === 0 || v === 1, word = v => typeof v === 'string' && /^[a-z]{1,12}$/.test(v), enc = new TextEncoder();
/* the shared things of the house: how many keys, how long one value may be, how much all of them */
const KEYS = 400, LONG_V = 400, ALL_V = 60e3, KEY = /^(~(\d+)\.)?[\w.-]{1,40}$/;
const parked = (why = '', pid = 0) => ({ ph: 'idle', by: 0, on: [], no: [], at: 0, until: 0, fin: [], out: [], res: null, win: 0, why, pid });
const idle = () => ({ ph: 'idle', at: 0, until: 0, on: [], steps: {}, fin: [], out: [], bones: {}, res: null });

function cleanWho(w) {
  if (!w || typeof w !== 'object') return null;
  if (w.name !== undefined) return w.rnd === undefined && NAMES.includes(w.name) ? { name: w.name } : null;
  return int(w.rnd, 0, 2 ** 31) && typeof w.nick === 'string' && w.nick.length <= 24 && /^\p{L}[\p{L} '’ʼ-]*$/u.test(w.nick) ? { rnd: w.rnd, nick: w.nick } : null;
}
const cleanPos = s => Array.isArray(s) && s.length === 7 && s.every(v => Number.isFinite(v) && Math.abs(v) < 1e6) && int(s[4], 0, 2) && int(s[6], 0, 12) ? s.slice() : null;
const cleanCar = s => Array.isArray(s) && s.length === 7 && s.every(v => Number.isFinite(v) && Math.abs(v) < 1e5) ? s.slice() : null;

export class Room {
  constructor(env) {
    this.env = env; this.conns = new Map(); this.players = new Map(); this.records = new Map(); this.racers = new Map(); this.race = idle(); this.kart = parked(); this.mus = null; this.obj = new Map(); this.objN = 0; this.top = []; this.level = 1; this.nextPid = 1; this.due = Infinity; this.cancel = null;
    const d = env.load(); if (d) { this.level = int(d.level, 0, 2) ? d.level : 1; for (const [id, pid, pts, at] of d.scores || []) if (env.now() - at < TTL) { this.records.set(id, { pid, pts, at }); this.nextPid = Math.max(this.nextPid, pid + 1); } }
    if (d) this.top = (d.top || []).filter(q => env.now() - q[3] < TTL);
    this.saved = this.pack();
  }
  get empty() { return !this.conns.size && !this.players.size; }

  /* ---------- connections ---------- */
  open(cid) {
    const now = this.env.now();
    if (this.conns.size >= CONNS) { this.env.send(cid, { t: 'no', why: 'full' }); this.env.close(cid); return; }
    this.conns.set(cid, { cid, pl: null, hiBy: now + HI, last: now, tok: 60, tokAt: now, extra: 0, ptok: 5, pAt: now, sayAt: -Infinity });
    this.env.send(cid, this.roomMsg()); this.arm();
  }
  closed(cid) {
    const c = this.conns.get(cid); if (!c) return;
    this.conns.delete(cid); if (c.pl) { c.pl.cid = null; c.pl.gone = this.env.now() + GRACE; }
    this.arm();
  }
  kick(c, why) { if (why) this.env.send(c.cid, { t: 'no', why }); this.env.close(c.cid); this.closed(c.cid); }
  message(cid, text) {
    const c = this.conns.get(cid); if (!c) return;
    const now = this.env.now(); c.tok = Math.min(60, c.tok + (now - c.tokAt) * .03); c.tokAt = now;
    if (c.tok < 1 || typeof text !== 'string' || text.length > 512 || enc.encode(text).length > 512) { if (++c.extra > 300) this.kick(c); return; }
    c.tok--; c.last = now;
    let m; try { m = JSON.parse(text); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (m.t === 'ping') { if (Number.isFinite(m.c)) this.env.send(cid, { t: 'pong', c: m.c, now }); }
    else if (m.t === 'hi') { if (!c.pl) this.hi(c, m); }
    else if (c.pl) this.act(c, c.pl, m);
    this.arm();
  }

  /* ---------- players ---------- */
  hi(c, m) {
    if (m.v !== 1) return this.kick(c, 'old');
    const who = cleanWho(m.who); if (!who || typeof m.id !== 'string' || !/^[\w-]{16,40}$/.test(m.id)) return this.kick(c, 'bad');
    let p = this.players.get(m.id);
    if (!p && this.players.size >= MAX) return this.kick(c, 'full');
    if (who.name && [...this.players.values()].some(o => o !== p && o.who.name === who.name)) return this.env.send(c.cid, { t: 'no', why: 'taken' });
    const now = this.env.now(), back = !!p, R = this.race;
    if (back) {
      const old = p.cid !== null && this.conns.get(p.cid); if (old) { old.pl = null; this.kick(old, 'else'); }
      p.roof = p.mat = 0; this.setAway(p, 0);                                  // the page sends these again if they still hold
      if (R.ph === 'go' && this.running(p.rec.pid)) p.backBy = now + GRACE;
    } else {
      let rec = this.records.get(m.id); if (rec && now - rec.at >= TTL) rec = null;
      if (!rec) this.records.set(m.id, rec = { pid: this.nextPid++, pts: 0, at: now });
      p = { id: m.id, rec, s: null, away: 0, roof: 0, mat: 0 }; this.players.set(m.id, p);
    }
    const changed = back && JSON.stringify(p.who) !== JSON.stringify(who);
    p.who = who; p.cid = c.cid; p.gone = 0; c.pl = p; p.rec.at = now;
    this.env.send(c.cid, { t: 'welcome', you: p.rec.pid, now, players: [...this.players.values()].map(o => this.card(o)), level: this.level, race: this.race, kart: this.kart, ktop: this.tops(), mus: this.mus, objs: [...this.obj] });
    if (changed) this.others(p, { t: 'left', pid: p.rec.pid });
    if (!back || changed) { this.others(p, { t: 'join', player: this.card(p) }); this.roomChanged(); }
    this.save();
  }
  card(p) { return { pid: p.rec.pid, who: p.who, s: p.s, away: p.away, pts: p.rec.pts }; }
  roomMsg() { return { t: 'room', taken: [...this.players.values()].map(p => p.who.name).filter(Boolean), n: this.players.size, full: this.players.size >= MAX }; }
  roomChanged() { const msg = this.roomMsg(); for (const c of this.conns.values()) if (!c.pl) this.env.send(c.cid, msg); }
  all(msg) { for (const c of this.conns.values()) if (c.pl) this.env.send(c.cid, msg); }
  others(p, msg) { for (const c of this.conns.values()) if (c.pl && c.pl !== p) this.env.send(c.cid, msg); }
  setAway(p, on) { if (p.away !== on) { p.away = on; this.others(p, { t: 'away', pid: p.rec.pid, on }); } }
  leave(p) {
    this.save(); this.players.delete(p.id); this.others(p, { t: 'left', pid: p.rec.pid }); this.roomChanged();
    for (const k of [...this.obj.keys()]) if (k.startsWith(`~${p.rec.pid}.`)) this.put(k, null, p.rec.pid);                 // what was in the hands
    if (this.race.ph === 'go') this.out(p.rec.pid); else this.lineUp();
    this.kartOff(p.rec.pid); if (!this.players.size) { this.kart = parked(); this.mus = null; this.obj.clear(); this.objN = 0; this.race = idle(); this.racers.clear(); }
  }

  /* one shared thing: the last word wins and goes to everybody, to its author too, so that all end with the same */
  put(k, v, pid) {
    const old = this.obj.get(k), n = v === null ? 0 : JSON.stringify(v).length; if (n > LONG_V || v !== null && (old === undefined && this.obj.size >= KEYS || this.objN + n > ALL_V)) return false;
    this.objN += n - (old === undefined ? 0 : JSON.stringify(old).length); if (v === null) this.obj.delete(k); else this.obj.set(k, v); this.all({ t: 'o', k, v, pid }); return true;
  }

  /* ---------- what a player does ---------- */
  act(c, p, m) {
    const now = this.env.now(), pid = p.rec.pid, R = this.race, run = R.ph === 'go' && this.running(pid);
    switch (m.t) {
      case 'p': {
        const s = cleanPos(m.s); c.ptok = Math.min(5, c.ptok + (now - c.pAt) * .012); c.pAt = now; if (!s || c.ptok < 1) return;
        c.ptok--; p.s = s; this.others(p, { t: 'p', pid, s, at: now }); return;
      }
      case 'say': if (int(m.n, 0, 5) && now - c.sayAt >= 900) { c.sayAt = now; this.all({ t: 'say', pid, n: m.n }); } return;
      case 'away': if (flag(m.on)) this.setAway(p, m.on); return;
      case 'roof': if (!flag(m.on)) return; p.roof = m.on; p.backBy = 0; if (!m.on) p.mat = 0; if (R.ph === 'go') { if (!m.on) this.out(pid); } else this.lineUp(); return;
      case 'mat': if (!flag(m.on)) return; p.mat = m.on; if (m.on) p.roof = 1; this.lineUp(); return;
      case 'level': if (int(m.n, 0, 2) && m.n !== this.level && R.ph !== 'count' && R.ph !== 'go') { this.level = m.n; this.all({ t: 'level', n: m.n, pid }); this.save(); } return;
      case 'step': if (run && int(m.i, 0, 60) && m.i > (R.steps[pid] ?? -1)) { p.backBy = 0; R.steps[pid] = m.i; this.all({ t: 'step', pid, i: m.i }); } return;
      case 'bone': {
        const got = this.racers.get(pid)?.bones; if (!run || !int(m.n, 0, 4) || got.has(m.n)) return;
        p.backBy = 0; got.add(m.n); R.bones[pid] = got.size; this.sendRace(); return;
      }
      case 'fin':
        if (!run || !(R.steps[pid] >= TOP) || now - R.at < MIN_RUN) return;
        p.backBy = 0; R.fin.push({ pid, ms: now - R.at }); if (R.fin.length === 1) R.until = Math.min(R.until, now + AFTER);
        if (!this.finishIfDone()) this.sendRace(); return;
      /* the arcade: two cars */
      case 'kask': if (this.kart.ph === 'ask' && this.kart.by !== pid) return this.kartGo(pid); if (this.kart.ph === 'idle' || this.kart.ph === 'end') { this.kart = { ...parked(), ph: 'ask', by: pid, until: now + ASK }; this.sendKart(); } return;
      case 'kyes': if (this.kart.ph === 'ask' && this.kart.by !== pid) this.kartGo(pid); return;
      case 'kno': { const K = this.kart; if (K.ph !== 'ask' || K.by === pid || K.no.includes(pid)) return; K.no.push(pid); if ([...this.players.values()].every(o => o.rec.pid === K.by || K.no.includes(o.rec.pid))) this.kart = parked('no', K.by); this.sendKart(); return; }
      case 'koff': this.kartOff(pid); return;
      case 'k': {
        const s = cleanCar(m.s), K = this.kart; c.ktok = Math.min(5, (c.ktok ?? 5) + (now - (c.kAt ?? now)) * .012); c.kAt = now; if (!s || c.ktok < 1 || K.ph !== 'race' || !K.on.includes(pid)) return;
        c.ktok--; for (const o of this.players.values()) if (o !== p && o.cid !== null && K.on.includes(o.rec.pid)) this.env.send(o.cid, { t: 'k', pid, s, at: now }); return;
      }
      case 'kfin': { const K = this.kart; if (K.ph !== 'race' || !this.driving(pid) || !int(m.ms, ROAD_MIN, ROAD_MAX) || m.ms > now - K.at + 1500) return; K.fin.push({ pid, ms: m.ms }); this.record(p, m.ms); if (!this.kartEnd()) this.sendKart(); return; }
      case 'ktime': if (int(m.ms, ROAD_MIN, ROAD)) this.record(p, m.ms); return;
      /* the music of the house: one for everybody, the last one switched on wins. Off with a stale `at` = somebody has already put another on */
      case 'mus':
        if (this.mus && now - this.mus.at < (HOLD[this.mus.k] ?? 0)) { this.env.send(c.cid, { t: 'mus', mus: this.mus, pid }); return; }
        if (m.k === null) { if (this.mus && (m.at === undefined || m.at === this.mus.at)) { this.mus = null; this.all({ t: 'mus', mus: null, pid }); } else this.env.send(c.cid, { t: 'mus', mus: this.mus, pid }); return; }
        if (!word(m.k) || !word(m.src)) return;
        this.mus = { k: m.k, src: m.src, at: Math.max(now, (this.mus?.at ?? 0) + 1), pid }; this.all({ t: 'mus', mus: this.mus, pid }); return;
      /* one key of the piano. `at` = when it was struck by the page's idea of our clock: the others keep the rhythm by it */
      case 'note': if (int(m.k, 0, 87) && int(m.v, 1, 20)) this.others(p, { t: 'note', pid, k: m.k, v: m.v, at: int(m.at, now - 1500, now + 500) ? m.at : now }); return;
      /* the house in common: `o` is kept for those who come later, `e` is only passed on. A key ~N. belongs to player N alone */
      case 'o': { const own = typeof m.k === 'string' && KEY.exec(m.k); if (!own || own[2] && +own[2] !== pid || m.v === undefined) return; if (!this.put(m.k, m.v, pid)) this.env.send(c.cid, { t: 'o', k: m.k, v: this.obj.get(m.k) ?? null, pid }); return; }
      case 'e': if (typeof m.k === 'string' && KEY.test(m.k) && m.v !== undefined) this.others(p, { t: 'e', pid, k: m.k, v: m.v, at: now }); return;
      case 'bye': c.pl = null; c.hiBy = now + HI; this.leave(p); this.env.send(c.cid, this.roomMsg()); return;
    }
  }

  /* ---------- the race: idle → wait → count → go → end → idle ---------- */
  running(pid) { const R = this.race; return R.on.includes(pid) && !R.out.includes(pid) && !R.fin.some(f => f.pid === pid); }
  sendRace() { this.all({ t: 'race', race: this.race }); }
  lineUp() {                                                                    // before the start: who is on the paw
    const R = this.race; if (R.ph === 'go' || R.ph === 'end') return;
    const list = [...this.players.values()], on = list.filter(p => p.mat).map(p => p.rec.pid), was = R.ph + R.on;
    if (on.length < 2) Object.assign(R, { ph: 'idle', at: 0, until: 0 });
    else if (R.ph !== 'count') {
      if (list.every(p => !p.roof || p.mat)) Object.assign(R, { ph: 'count', at: this.env.now() + COUNT, until: 0 });
      else if (R.ph !== 'wait') Object.assign(R, { ph: 'wait', until: this.env.now() + WAIT });
    }
    R.on = on; if (R.ph + R.on !== was) this.sendRace();
  }
  go() {
    const R = this.race; R.ph = 'go'; R.until = R.at + LONG; this.racers.clear();
    for (const p of this.players.values()) if (R.on.includes(p.rec.pid)) this.racers.set(p.rec.pid, { rec: p.rec, name: p.who.name || p.who.nick, bones: new Set() });
    this.sendRace();
  }
  out(pid) { if (!this.running(pid)) return; this.race.out.push(pid); if (!this.finishIfDone()) this.sendRace(); }
  finishIfDone() { if (this.race.on.some(pid => this.running(pid))) return false; this.end(); return true; }
  end() {
    const R = this.race, now = this.env.now();
    const res = R.on.map(pid => {
      const r = this.racers.get(pid), k = R.fin.findIndex(f => f.pid === pid), bones = r.bones.size, pts = (k < 0 ? 0 : PLACE[k] ?? 1) + bones;
      r.rec.pts += pts; r.rec.at = now; return { pid, name: r.name, place: k < 0 ? null : k + 1, ms: k < 0 ? null : R.fin[k].ms, bones, pts, total: r.rec.pts };
    }).sort((a, b) => (a.place ?? 99) - (b.place ?? 99));
    Object.assign(R, { ph: 'end', until: now + SHOW, res }); this.sendRace();
    const pts = {}; for (const p of this.players.values()) pts[p.rec.pid] = p.rec.pts; for (const r of res) pts[r.pid] = r.total;
    this.all({ t: 'pts', pts }); this.save();
  }

  /* ---------- the arcade: idle → ask → race → end; `end` stays until the next invitation ---------- */
  sendKart() { this.all({ t: 'kart', kart: this.kart }); }
  driving(pid) { const K = this.kart; return K.on.includes(pid) && !K.out.includes(pid) && !K.fin.some(f => f.pid === pid); }
  kartGo(pid) { const at = this.env.now() + SEAT; this.kart = { ...parked(), ph: 'race', by: this.kart.by, on: [this.kart.by, pid], at, until: at + ROAD_MAX }; this.sendKart(); }
  kartOff(pid) {
    const K = this.kart; if (K.ph === 'ask' && K.by === pid) { this.kart = parked('off', pid); this.sendKart(); }
    else if (K.ph === 'race' && this.driving(pid)) { if (this.env.now() < K.at) { this.kart = parked('off', pid); this.sendKart(); } else { K.out.push(pid); if (!this.kartEnd()) this.sendKart(); } }
  }
  /* in time and first = won; nobody in time = nobody won */
  kartEnd(force) {
    const K = this.kart; if (!force && K.on.some(pid => this.driving(pid))) return false;
    K.res = K.on.map(pid => ({ pid, ms: K.fin.find(f => f.pid === pid)?.ms ?? null })).sort((a, b) => (a.ms ?? 1e9) - (b.ms ?? 1e9));
    K.win = K.res[0].ms !== null && K.res[0].ms <= ROAD ? K.res[0].pid : 0; K.ph = 'end'; K.until = 0; this.sendKart(); return true;
  }
  /* the board of the evening: the best time of every player */
  tops() { return this.top.slice(0, 5).map(q => [q[1], q[2]]); }
  record(p, ms) {
    if (ms > ROAD) return; const was = this.top.find(q => q[0] === p.id); if (was && was[2] <= ms) return;
    this.top = this.top.filter(q => q !== was).concat([[p.id, p.who.name || p.who.nick, ms, this.env.now()]]).sort((a, b) => a[2] - b[2]).slice(0, TOPS); this.all({ t: 'ktop', top: this.tops() }); this.save();
  }

  /* ---------- one timer for all deadlines ---------- */
  quietBy(c) { return c.last + (c.pl?.away ? QUIET_AWAY : QUIET); }
  arm() {
    let d = Infinity; const R = this.race;
    for (const c of this.conns.values()) d = Math.min(d, this.quietBy(c), c.pl ? Infinity : c.hiBy);
    for (const p of this.players.values()) d = Math.min(d, p.gone || Infinity, p.backBy || Infinity);
    if (R.ph === 'count') d = Math.min(d, R.at); else if (R.until) d = Math.min(d, R.until);
    if (this.kart.until) d = Math.min(d, this.kart.until);
    if (this.cancel && d === this.due) return;
    if (d > this.due && d !== Infinity) return;                                  // fires early, looks, sets itself again
    this.cancel?.(); this.cancel = null; this.due = d;
    if (d !== Infinity) this.cancel = this.env.after(Math.max(5, d - this.env.now()), () => this.tick());
  }
  tick() {
    this.cancel = null; this.due = Infinity; const now = this.env.now(), R = this.race;
    for (const c of [...this.conns.values()]) if (now >= this.quietBy(c) || (!c.pl && now >= c.hiBy)) this.kick(c);
    for (const p of [...this.players.values()]) {
      if (p.gone && now >= p.gone) this.leave(p);
      else if (p.backBy && now >= p.backBy) { p.backBy = 0; if (!p.roof && this.race.ph === 'go') this.out(p.rec.pid); }
    }
    { const K = this.kart; if (K.until && now >= K.until) { if (K.ph === 'ask') { this.kart = parked('time', K.by); this.sendKart(); } else this.kartEnd(true); } }
    if (this.race === R) {
      if (R.ph === 'wait' && now >= R.until) { Object.assign(R, { ph: 'count', at: now + COUNT, until: 0 }); this.sendRace(); }
      else if (R.ph === 'count' && now >= R.at) this.go();
      else if (R.ph === 'go' && R.until && now >= R.until) this.end();
      else if (R.ph === 'end' && now >= R.until) { this.race = idle(); this.racers.clear(); this.sendRace(); this.lineUp(); }
    }
    this.arm();
  }

  /* ---------- the score outlives the room for 12 h; positions are never stored ---------- */
  pack() {
    const scores = [...this.records].filter(([, r]) => r.pts > 0).sort((a, b) => b[1].at - a[1].at).slice(0, RECORDS).map(([id, r]) => [id, r.pid, r.pts, r.at]);
    return this.top.length ? { level: this.level, scores, top: this.top } : { level: this.level, scores };
  }
  save() {
    const now = this.env.now(), here = new Set(); for (const p of this.players.values()) { p.rec.at = now; here.add(p.rec); }
    for (const [id, r] of this.records) if (!here.has(r) && (now - r.at >= TTL || (this.records.size > RECORDS && !r.pts))) this.records.delete(id);
    const d = this.pack(); if (!d.scores.length && !this.saved.scores.length && !d.top && d.level === this.saved.level) return;
    this.saved = d; this.env.save(d);
  }
}
