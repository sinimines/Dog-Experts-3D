/* Cloudflare: the Worker checks the address and the Origin, one Durable Object per room code runs room.js.
   Plain WebSockets (not the hibernation API): positions come 10 times a second, so the room is awake while anyone is connected,
   and with no connections and no timers left it is evicted on its own. The score lies in SQLite-backed storage, an alarm erases it 12 h later. */
import { Room, ORIGIN, LOCAL, PATH } from './room.js';
const TTL = 12 * 3600e3;

export default {
  fetch(req, env) {
    const code = new URL(req.url).pathname.match(PATH)?.[1], from = req.headers.get('Origin') || '';
    if (!code) return new Response('not found', { status: 404 });
    if (!ORIGIN.includes(from) && !LOCAL.test(from)) return new Response('forbidden', { status: 403 });
    if (req.headers.get('Upgrade')?.toLowerCase() !== 'websocket') return new Response('websocket only', { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(req);
  }
};

export class RoomDO {
  constructor(ctx) {
    this.ctx = ctx; this.socks = new Map(); this.cid = 0; this.data = undefined; this.room = null;
    ctx.blockConcurrencyWhile(async () => { this.data = await ctx.storage.get('room'); });
  }
  env() {
    return {
      now: () => Date.now(), after: (ms, fn) => { const t = setTimeout(fn, ms); return () => clearTimeout(t); },
      send: (cid, obj) => { try { this.socks.get(cid)?.send(JSON.stringify(obj)); } catch { } },
      close: cid => { const ws = this.socks.get(cid); this.socks.delete(cid); try { ws?.close(1000); } catch { } },
      load: () => this.data,
      save: d => { this.data = d; this.ctx.storage.put('room', d); this.ctx.storage.setAlarm(Date.now() + TTL); }
    };
  }
  fetch() {
    const [client, ws] = Object.values(new WebSocketPair()), cid = ++this.cid; ws.accept();
    this.room ||= new Room(this.env()); this.socks.set(cid, ws);
    const gone = () => { if (this.socks.delete(cid)) { try { ws.close(1000); } catch { } } this.room?.closed(cid); };
    ws.addEventListener('message', e => this.room?.message(cid, e.data)); ws.addEventListener('close', gone); ws.addEventListener('error', gone);
    this.room.open(cid);
    return new Response(null, { status: 101, webSocket: client });
  }
  async alarm() {
    if (this.socks.size) return this.ctx.storage.setAlarm(Date.now() + TTL);
    this.room = null; this.data = undefined; await this.ctx.storage.deleteAll();
  }
}
