/* Cloudflare: gives out the files of the game and keeps them the same as in main.
   In KV: a page under its name, a file that a page names under name@v, music under its path, «site» = what is published now.
   v comes from GitHub's own mark of the content, so nothing is counted here: the free plan gives 10 ms of processor time a run. */
const REPO = 'sinimines/Dog-Experts-3D', PAGES = ['index.html', 'razom.html', 'basement/index.html'];   // a page that is not in main yet is passed over
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', mp3: 'audio/mpeg' };
const MUSIC = /^([\w-]+\/)+[\w-]+\.mp3$/, NAMED = /(<script src="|<link rel="stylesheet" href=")([\w./-]+)"/g;
/* what a page calls «js/a.js» lies next to that page */
const path = (page, name) => new URL(name, `https://x/${page}`).pathname.slice(1);

/* one file of the repository as it is in this commit; not packed, so it flows into KV untouched */
async function raw(sha, name) {
  const r = await fetch(`https://raw.githubusercontent.com/${REPO}/${sha}/${name}`, { headers: { 'accept-encoding': 'identity' } });
  const v = /[0-9a-f]{10}/.exec(r.headers.get('etag') || '')?.[0];
  if (r.ok && v) return { r, v };
  await r.body?.cancel(); if (r.status === 404) return null; throw new Error(`${name}: HTTP ${r.status}`);
}
const drop = r => r.body?.cancel();

export async function update(env) {
  const refs = await fetch(`https://github.com/${REPO}.git/info/refs?service=git-upload-pack`); if (!refs.ok) throw new Error(`refs: HTTP ${refs.status}`);
  const sha = /([0-9a-f]{40}) refs\/heads\/main\n/.exec(await refs.text())?.[1]; if (!sha) throw new Error('main not found');
  const was = await env.FILES.get('site', { type: 'json' }) || { keys: [] }; if (was.sha === sha) return 'same';
  const have = new Map((await env.FILES.list()).keys.map(k => [k.name, k.metadata?.v])), html = [], named = new Map();
  for (const p of PAGES) {
    const f = await raw(sha, p); if (!f) { if (p === PAGES[0]) throw new Error(`${p}: not found`); continue; }
    const text = await f.r.text(); html.push([p, text]); for (const m of text.matchAll(NAMED)) named.set(path(p, m[2]), '');
  }
  for (const name of named.keys()) {
    const f = await raw(sha, name); if (!f) throw new Error(`${name}: not found`);
    const { r, v } = f, key = `${name}@${v}`; named.set(name, v);
    if (have.has(key)) await drop(r); else await env.FILES.put(key, r.body, { metadata: { v } });
  }
  for (const [name, old] of have) if (MUSIC.test(name)) {
    const f = await raw(sha, name); if (!f) { await env.FILES.delete(name); continue; }
    if (f.v === old) await drop(f.r); else await env.FILES.put(name, f.r.body, { metadata: { v: f.v } });
  }
  /* the pages go last: everything they name is already there */
  for (const [p, text] of html) {
    const out = text.replace(NAMED, (_, tag, name) => `${tag}${name}?v=${named.get(path(p, name))}"`).replace('<head>', '<head>\n<meta name="robots" content="noindex">');
    await env.FILES.put(p, out, { metadata: { v: sha.slice(0, 10) } });
  }
  const keys = [...named].map(([n, v]) => `${n}@${v}`);
  await env.FILES.put('site', JSON.stringify({ sha, keys }));
  /* the version before this one stays for those who are loading it right now */
  const keep = new Set([...keys, ...was.keys, ...html.map(h => h[0]), 'site']);
  if (was.sha) for (const k of have.keys()) if (!keep.has(k) && !MUSIC.test(k)) await env.FILES.delete(k);
  return sha;
}

async function find(env, ctx, name, v) {
  const get = k => env.FILES.getWithMetadata(k, { type: 'stream', cacheTtl: 60 });
  let f = v ? await get(`${name}@${v}`) : {}; if (!f.value) f = await get(name);
  if (f.value || !MUSIC.test(name)) return f;
  /* music nobody has asked for yet */
  const site = await env.FILES.get('site', { type: 'json' }); if (!site) return f;
  try { const m = await raw(site.sha, name); if (!m) return f; const [a, b] = m.r.body.tee(); ctx.waitUntil(env.FILES.put(name, b, { metadata: { v: m.v } })); return { value: a, metadata: { v: m.v } }; } catch (e) { return f; }
}

export default {
  async scheduled(_, env) { console.log(await update(env)); },
  async fetch(req, env, ctx) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('method not allowed', { status: 405 });
    const u = new URL(req.url), p = u.pathname.slice(1), name = p === '' || p.endsWith('/') ? p + 'index.html' : p === 'razom' ? 'razom.html' : p, type = TYPE[name.split('.').pop()], ver = u.searchParams.get('v');
    const { value, metadata } = type && !name.includes('@') ? await find(env, ctx, name, ver) : {};
    if (!value) return new Response('not found', { status: 404 });
    /* a page is asked for anew every time; what it names carries ?v=… and never changes */
    const etag = `W/"${metadata.v}"`, h = { 'content-type': type, etag, 'cache-control': ver && ver === metadata.v ? 'public, max-age=31536000, immutable' : name.endsWith('.mp3') ? 'public, max-age=86400' : 'no-cache', 'x-content-type-options': 'nosniff' };
    if (req.headers.get('if-none-match') === etag) { await value.cancel(); return new Response(null, { status: 304, headers: h }); }
    /* Safari plays music only by parts */
    const r = name.endsWith('.mp3') && /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
    if (name.endsWith('.mp3')) h['accept-ranges'] = 'bytes';
    if (r) {
      const all = await new Response(value).arrayBuffer(), a = +r[1], b = Math.min(r[2] ? +r[2] : Infinity, all.byteLength - 1);
      if (a > b) return new Response(null, { status: 416, headers: { ...h, 'content-range': `bytes */${all.byteLength}` } });
      return new Response(all.slice(a, b + 1), { status: 206, headers: { ...h, 'content-range': `bytes ${a}-${b}/${all.byteLength}` } });
    }
    return new Response(value, { headers: h });
  }
};
