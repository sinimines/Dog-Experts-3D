/* The page's side of the room (server/PROTOCOL.md): connect, come back after a drop, keep the server's clock.
   net.on(type, fn) gets every server message as it is, plus 'state' with the new state string. */
export const SERVER = 'wss://ny3d-razom.dog-experts-3d.workers.dev';          // wss://… once deployed; ?server=ws://localhost:8787 overrides it, for localhost only
export const RATE = 100;           // ms between positions
const ABC = 'abcdefghjkmnpqrstuvwxyz23456789', CODE = new RegExp(`^[${ABC}]{6}$`), RETRY = [1, 2, 4, 8, 15], FATAL = ['full', 'bad', 'old', 'else'];

const rand = (n, abc) => [...crypto.getRandomValues(new Uint8Array(n))].map(b => abc[b % abc.length]).join('');
export const newCode = () => rand(6, ABC);
export const codeFromHash = (h = location.hash) => { const c = String(h).replace(/^#/, '').toLowerCase(); return CODE.test(c) ? c : null; };

let myId = null;
function playerId() {
  if (myId) return myId;
  try { const s = localStorage.getItem('dx-razom-id'); if (/^[\w-]{16,40}$/.test(s)) return myId = s; } catch { }
  myId = rand(24, ABC); try { localStorage.setItem('dx-razom-id', myId); } catch { }
  return myId;
}
function base() {
  try {
    const q = new URLSearchParams(location.search).get('server'), u = q && new URL(q);
    if (u && /^wss?:$/.test(u.protocol) && ['localhost', '127.0.0.1'].includes(u.hostname)) return q.replace(/\/+$/, '');
  } catch { }
  return SERVER.replace(/\/+$/, '');
}

export class Net {
  constructor(code) {
    this.code = code; this.fns = {}; this.ws = null; this.who = null; this.you = null; this.flags = {}; this.tries = 0; this.state = 'off';
    this.off = Date.now() - performance.now(); this.synced = false; this.samples = []; this.last = 0; this.at = performance.now();
    const b = base(); this.url = b && CODE.test(code) ? `${b}/room/${code}` : '';
    if (!this.url) { queueMicrotask(() => this.emit('state', this.state)); return; }
    this.state = 'connecting'; this.connect();
  }
  on(type, fn) { (this.fns[type] ||= []).push(fn); return this; }
  emit(type, v) { for (const fn of this.fns[type] || []) { try { fn(v); } catch (e) { console.error(e); } } }
  set(s) { if (this.state !== s) { this.state = s; this.emit('state', s); } }

  connect() {
    let ws; try { ws = this.ws = new WebSocket(this.url); } catch { return this.lost(); }
    this.quiet = 0; this.heard = performance.now(); this.samples = [];
    this.timer = setTimeout(() => this.lost(), 10e3);                            // never opened
    ws.onopen = () => {
      clearTimeout(this.timer); let k = 0;
      // silent for 3 pings and 15 s: dead (a hidden tab pings once a minute and still gets its answers)
      const ping = () => { if (this.quiet >= 3 && performance.now() - this.heard > 15e3) return this.lost(); this.quiet++; this.send({ t: 'ping', c: performance.now() }); this.timer = setTimeout(ping, ++k < 5 ? 200 : 5000); };
      if (this.who) this.send({ t: 'hi', v: 1, id: playerId(), who: this.who });
      ping();
    };
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } if (this.ws === ws) this.take(m); };
    ws.onclose = () => { if (this.ws === ws) this.lost(); };
  }
  take(m) {
    this.quiet = 0; this.heard = performance.now();
    if (m.t === 'pong') this.sample(m);
    else if (m.t === 'room') { this.tries = 0; if (!this.who) this.set('room'); }
    else if (m.t === 'welcome') {
      this.tries = 0; this.you = m.you; if (!this.synced) this.off = m.now - performance.now();
      for (const [t, on] of Object.entries(this.flags)) if (on) this.send({ t, on });
      this.set('in');
    } else if (m.t === 'no') {
      if (FATAL.includes(m.why)) { this.drop(); this.set('off'); } else if (m.why === 'taken') { this.who = null; this.set('room'); }
    }
    this.emit(m.t, m);
  }
  drop() {
    clearTimeout(this.timer); const ws = this.ws; this.ws = null;
    if (ws) { ws.onopen = ws.onmessage = ws.onclose = null; ws.onerror = () => { }; try { ws.close(); } catch { } }
  }
  lost() {
    this.drop(); this.set('lost');
    this.timer = setTimeout(() => this.connect(), RETRY[Math.min(this.tries++, RETRY.length - 1)] * 1000 * (1 + Math.random() * .3));
  }

  hello(who) { this.who = who; this.send({ t: 'hi', v: 1, id: playerId(), who }); }
  send(obj) {
    if (obj.t === 'away' || obj.t === 'roof' || obj.t === 'mat') { this.flags[obj.t] = obj.on; if (obj.t === 'roof' && !obj.on) this.flags.mat = 0; if (obj.t === 'mat' && obj.on) this.flags.roof = 1; }
    if (this.ws?.readyState !== 1) { if (obj.t === 'bye') { this.who = null; this.flags = {}; } return false; }
    this.ws.send(JSON.stringify(obj));
    if (obj.t === 'bye') { this.who = null; this.you = null; this.flags = {}; this.set('room'); }
    return true;
  }
  close() { if (this.state === 'in') this.send({ t: 'bye' }); this.drop(); this.set('off'); }

  sample(m) {
    const t = performance.now(), rtt = t - m.c;
    if (!(rtt >= 0)) return;
    this.samples.push({ rtt, off: m.now + rtt / 2 - t }); if (this.samples.length > 12) this.samples.shift();
    if (!this.synced) { this.synced = true; this.off = this.samples[0].off; this.last = 0; }
  }
  /* server time in ms: moves towards the estimate of the fastest ping at most 10 % faster or slower than real time, never back */
  now() {
    const t = performance.now(), dt = t - this.at; this.at = t;
    if (this.samples.length) {
      const d = this.samples.reduce((a, b) => b.rtt < a.rtt ? b : a).off - this.off;
      if (Math.abs(d) > 2000) { this.off += d; if (d < 0) this.last = 0; } else this.off += Math.max(-.1 * dt, Math.min(.1 * dt, d));
    }
    return this.last = Math.max(this.last, t + this.off);
  }
}
