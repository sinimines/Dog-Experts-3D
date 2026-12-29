/* Checks site.js without Cloudflare: a store in memory and the real GitHub. Run: node server/site-test.mjs */
import assert from 'node:assert/strict';
import site, { update } from './site.js';
const kv = new Map(); let puts = [], dels = [];
const buf = async v => typeof v === 'string' ? Buffer.from(v) : Buffer.from(await new Response(v).arrayBuffer());
const FILES = {
  async put(k, v, o = {}) { kv.set(k, { b: await buf(v), m: o.metadata }); puts.push(k); },
  async get(k) { const f = kv.get(k); return f ? JSON.parse(f.b) : null; },
  async getWithMetadata(k) { const f = kv.get(k); return f ? { value: new Response(f.b).body, metadata: f.m } : { value: null, metadata: null }; },
  async list() { return { keys: [...kv].map(([name, f]) => ({ name, metadata: f.m })) }; },
  async delete(k) { kv.delete(k); dels.push(k); }
};
const env = { FILES }, wait = [], ctx = { waitUntil: p => wait.push(p) }, get = (p, headers = {}) => site.fetch(new Request('https://x.dev/' + p, { headers }), env, ctx);
await FILES.put('game.js', 'old', { metadata: { v: 'old' } }); puts = [];

const sha = await update(env); assert.match(sha, /^[0-9a-f]{40}$/);
assert.deepEqual(puts.filter(k => !k.includes('basement')).slice(-3), ['index.html', 'razom.html', 'site'], 'pages go last'); assert.ok(kv.has('game.js'), 'first run deletes nothing');
for (const p of ['', 'razom']) {
  const r = await get(p), t = await r.text(); assert.equal(r.status, 200); assert.match(t, /noindex/);
  const links = [...t.matchAll(/(?:src|href)="([\w.-]+\?v=\w+)"/g)].map(m => m[1]); assert.ok(links.length >= 9);
  for (const l of links) { const f = await get(l); assert.equal(f.status, 200, l); assert.match(f.headers.get('cache-control'), /immutable/, l); assert.ok((await f.arrayBuffer()).byteLength > 1000, l); }
}
assert.equal(await update(env), 'same');

/* music comes the first time it is asked for, and by parts */
let r = await get('audio/bodya.mp3', { range: 'bytes=0-1' }); assert.equal(r.status, 206); assert.equal((await r.arrayBuffer()).byteLength, 2); await Promise.all(wait); assert.ok(kv.get('audio/bodya.mp3').b.length > 9e5);
for (const p of ['audio/none.mp3', 'package.json', 'src/game.js', 'site', 'game.js@old', '../x.js']) assert.equal((await get(p)).status, 404, p);

/* a new commit with the same files: only the pages are written; what is two versions old goes away */
const s = JSON.parse(kv.get('site').b); kv.get('site').b = Buffer.from(JSON.stringify({ ...s, sha: '0'.repeat(40) })); puts = [];
await update(env); assert.deepEqual(puts, ['index.html', 'razom.html', 'basement/index.html', 'site']); assert.deepEqual(dels, ['game.js']);

/* GitHub fails in the middle: the site stays as it was */
kv.get('site').b = Buffer.from(JSON.stringify({ ...s, sha: '1'.repeat(40) })); puts = [];
const real = fetch; globalThis.fetch = (u, o) => String(u).endsWith('game.js') ? Promise.resolve(new Response('', { status: 503 })) : real(u, o);
await assert.rejects(update(env), /503/); assert.deepEqual(puts, []); globalThis.fetch = real;

/* a page in a folder of its own, as if it were in main: basement/index.html with js/a.js next to it and its own music */
const PRETEND = { 'basement/index.html': '<head><link rel="stylesheet" href="../style.css"><script src="js/a.js"></script>', 'basement/js/a.js': 'a', 'basement/audio/one.mp3': 'music' };
globalThis.fetch = (u, o) => { const n = String(u).split(/\/[0-9a-f]{40}\//)[1]; return n in PRETEND ? Promise.resolve(new Response(PRETEND[n], { headers: { etag: '"aaaaaaaaaabb"' } })) : real(u, o); };
kv.get('site').b = Buffer.from(JSON.stringify({ ...s, sha: '2'.repeat(40) })); await update(env);
r = await get('basement/index.html'); const t = await r.text(); assert.match(t, /src="js\/a\.js\?v=aaaaaaaaaa"/); assert.match(t, /href="\.\.\/style\.css\?v=\w{10}"/);
assert.equal(await (await get('basement/js/a.js?v=aaaaaaaaaa')).text(), 'a'); assert.equal(await (await get('basement/audio/one.mp3')).text(), 'music'); assert.equal((await get('basement/')).status, 200);
globalThis.fetch = real;
console.log('all passed');
