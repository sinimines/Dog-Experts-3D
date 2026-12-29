/* The same room.js on plain Node 22, for tests and for a home server: node server/node.js  (PORT, DEV=1 allows localhost and file://).
   A small WebSocket of its own (RFC 6455): handshake, masked frames, fragments, ping, close. Scores stay in memory, a restart forgets them. */
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { Room, ORIGIN, LOCAL, PATH } from './room.js';

const DEV = process.env.DEV === '1', PORT = +(process.env.PORT ?? 8787), BIG = 4096, ROOMS = 200, TTL = 12 * 3600e3;
const rooms = new Map(), store = new Map(); let nextCid = 0;
const allowed = o => ORIGIN.includes(o) || (DEV && (o === undefined || o === 'null' || LOCAL.test(o)));

function frame(op, body = Buffer.alloc(0)) {
  const n = body.length, head = n < 126 ? Buffer.from([128 | op, n]) : n < 65536 ? Buffer.from([128 | op, 126, n >> 8, n & 255]) : Buffer.from([128 | op, 127, 0, 0, 0, 0, n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255]);
  return Buffer.concat([head, body]);
}
const closeFrame = code => frame(8, Buffer.from([code >> 8, code & 255]));

function roomFor(code) {
  let r = rooms.get(code); if (r) return r;
  if (rooms.size >= ROOMS) return null;
  const socks = new Map(), sweep = () => { if (r.room.empty) rooms.delete(code); };
  r = { socks, sweep };
  r.room = new Room({
    now: () => Date.now(), after: (ms, fn) => { const t = setTimeout(() => { fn(); sweep(); }, ms); return () => clearTimeout(t); },
    send: (cid, obj) => socks.get(cid)?.send(JSON.stringify(obj)), close: cid => { socks.get(cid)?.close(1000); socks.delete(cid); },
    load: () => store.get(code), save: d => store.set(code, d)
  });
  rooms.set(code, r); return r;
}

function accept(sock, head, r) {
  const cid = ++nextCid; let buf = Buffer.alloc(0), parts = [], size = 0, kind = 0, shut = false;
  const write = b => { if (!sock.writable) return; if (sock.writableLength > 1 << 20) return sock.destroy(); sock.write(b); };
  const close = code => { if (shut) return; shut = true; write(closeFrame(code)); sock.end(); setTimeout(() => sock.destroy(), 1000).unref(); };
  const fail = code => { close(code); gone(); };
  const gone = () => { if (r.socks.delete(cid)) r.room.closed(cid); r.sweep(); };
  const data = chunk => {
    buf = buf.length ? Buffer.concat([buf, chunk]) : chunk;
    while (!shut && buf.length >= 2) {
      const fin = buf[0] & 128, op = buf[0] & 15; let n = buf[1] & 127, at = 2;
      if (buf[0] & 112 || !(buf[1] & 128)) return fail(1002);                    // no extensions; a browser always masks
      if (n === 126) { if (buf.length < 4) return; n = buf.readUInt16BE(2); at = 4; } else if (n === 127) return fail(1009);
      if (op >= 8 && (!fin || n > 125)) return fail(1002);
      if (n > BIG) return fail(1009);
      if (buf.length < at + 4 + n) return;
      const mask = buf.subarray(at, at + 4), body = Buffer.from(buf.subarray(at + 4, at + 4 + n)); for (let i = 0; i < n; i++) body[i] ^= mask[i & 3];
      buf = buf.subarray(at + 4 + n);
      if (op === 8) return fail(1000);
      if (op === 9) { write(frame(10, body)); continue; }
      if (op === 10) continue;
      if (op === 1 || op === 2) { if (kind) return fail(1002); kind = op; } else if (op !== 0 || !kind) return fail(1002);
      parts.push(body); size += n; if (size > BIG || parts.length > 32) return fail(1009);
      if (fin) { const text = kind === 1 ? Buffer.concat(parts).toString('utf8') : null; parts = []; size = 0; kind = 0; r.room.message(cid, text); }
    }
  };
  sock.setNoDelay(true); sock.on('data', data); sock.on('error', () => sock.destroy()); sock.on('end', () => sock.end()); sock.on('close', gone);
  r.socks.set(cid, { send: s => { if (!shut) write(frame(1, Buffer.from(s))); }, close });
  r.room.open(cid); if (head.length) data(head);
}

const server = createServer((req, res) => { res.writeHead(404); res.end('not found'); });
server.on('upgrade', (req, sock, head) => {
  const deny = s => { sock.on('error', () => { }); sock.end(`HTTP/1.1 ${s}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`); };
  const code = req.url.split('?')[0].match(PATH)?.[1], key = req.headers['sec-websocket-key'];
  if (!code) return deny('404 Not Found');
  if (!allowed(req.headers.origin)) return deny('403 Forbidden');
  if (req.headers.upgrade?.toLowerCase() !== 'websocket' || !key || req.headers['sec-websocket-version'] !== '13') return deny('400 Bad Request');
  const r = roomFor(code); if (!r) return deny('503 Service Unavailable');
  sock.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')}\r\n\r\n`);
  accept(sock, head, r);
});
setInterval(() => { for (const [code, d] of store) if (!rooms.has(code) && [...d.scores, ...d.top || []].every(s => Date.now() - s[3] >= TTL)) store.delete(code); }, 3600e3).unref();
server.listen(PORT, () => console.log(`rooms on ws://localhost:${server.address().port}/room/CODE${DEV ? ' (DEV)' : ''}`));
