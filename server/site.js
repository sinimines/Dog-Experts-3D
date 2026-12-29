/* Cloudflare: gives out the files of the game (made by tools/site.mjs, put into KV by site-up.mjs). */
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', mp3: 'audio/mpeg' };
export default {
  async fetch(req, env) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('method not allowed', { status: 405 });
    const u = new URL(req.url), p = u.pathname.slice(1), name = p === '' ? 'index.html' : p === 'razom' ? 'razom.html' : p, type = TYPE[name.split('.').pop()];
    const { value, metadata } = type ? await env.FILES.getWithMetadata(name, { type: 'stream', cacheTtl: 60 }) : {};
    if (!value) return new Response('not found', { status: 404 });
    /* a page is asked for anew every time; what it names carries ?v=… and never changes */
    const etag = `W/"${metadata.v}"`, h = { 'content-type': type, etag, 'cache-control': u.searchParams.has('v') ? 'public, max-age=31536000, immutable' : name.endsWith('.html') ? 'no-cache' : 'public, max-age=86400', 'x-content-type-options': 'nosniff' };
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
