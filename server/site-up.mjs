/* Готує файли з _site до викладання: один список для `wrangler kv bulk put`. Запуск: node server/site-up.mjs */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('../_site/', import.meta.url), all = readdirSync(dir, { recursive: true, withFileTypes: true }).filter(f => f.isFile());
const list = all.map(f => { const path = `${f.parentPath}/${f.name}`, key = path.slice(path.lastIndexOf('_site/') + 6).replace(/\\/g, '/').replace(/^\/+/, ''), body = readFileSync(path); return { key, value: body.toString('base64'), base64: true, metadata: { v: createHash('sha256').update(body).digest('hex').slice(0, 10) } }; });
writeFileSync(new URL('../_site.json', import.meta.url), JSON.stringify(list)); console.log(list.map(f => f.key).join('\n'));
