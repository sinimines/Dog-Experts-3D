/* Складає сторінки гри для сервера в папку _site: лише те, що потрібне гравцеві, без нотаток, Blender і src.
   Бере кожну сторінку *.html з кореня і файли, які вона підключає. До кожного файлу додає ?v=<відбиток вмісту>,
   щоб після оновлення браузер не змішав стару кімнату з новою грою.
   Запуск: node tools/site.mjs */
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url), out = new URL('_site/', root);
rmSync(out, { recursive: true, force: true }); mkdirSync(out);

const files = new Map(), pages = readdirSync(root).filter(f => f.endsWith('.html'));   // назва файлу → його відбиток
const take = name => {
  if (!files.has(name)) { const body = readFileSync(new URL(name, root)); writeFileSync(new URL(name, out), body); files.set(name, createHash('sha256').update(body).digest('hex').slice(0, 10)); }
  return files.get(name);
};
for (const p of pages) writeFileSync(new URL(p, out), readFileSync(new URL(p, root), 'utf8')
  .replace(/(<script src="|<link rel="stylesheet" href=")([\w.-]+)"/g, (_, tag, name) => `${tag}${name}?v=${take(name)}"`)
  /* грають ті, кому дали посилання: у пошук Google сторінка не йде */
  .replace('<head>', '<head>\n<meta name="robots" content="noindex">'));
if (!files.has('game.js')) throw new Error('В index.html не знайдено game.js');

/* папки, з яких гра бере файли під час роботи (audio/ тощо): шукаємо їхні назви в самій грі, тож нову папку дописувати сюди не треба */
const code = [...files.keys()].filter(f => f.endsWith('.js') && !f.includes('-data')).map(f => readFileSync(new URL(f, root), 'utf8')).join('\n');
const dirs = [...new Set([...code.matchAll(/["'`](?:\.\/)?([\w-]+)\//g)].map(m => m[1]))].filter(d => existsSync(new URL(d + '/', root)));
if (!dirs.includes('audio')) throw new Error('У грі не знайдено папку audio/');
for (const d of dirs) cpSync(new URL(d + '/', root), new URL(d + '/', out), { recursive: true });
console.log(`_site готова: ${pages.join(', ')}; файлів: ${files.size}; папки: ${dirs.join(', ')}`);
