/* Складає сторінку гри для сервера в папку _site: лише те, що потрібне гравцеві, без нотаток, Blender і src.
   До кожного файлу в index.html додає ?v=<відбиток вмісту>, щоб після оновлення браузер не змішав стару кімнату з новою грою.
   Запуск: node tools/site.mjs */
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url), out = new URL('_site/', root);
rmSync(out, { recursive: true, force: true }); mkdirSync(out);

let files = 0;
const page = readFileSync(new URL('index.html', root), 'utf8')
  .replace(/(<script src="|<link rel="stylesheet" href=")([\w.-]+)"/g, (_, tag, name) => {
    const body = readFileSync(new URL(name, root)); writeFileSync(new URL(name, out), body); files++;
    return `${tag}${name}?v=${createHash('sha256').update(body).digest('hex').slice(0, 10)}"`;
  })
  /* грають ті, кому дали посилання: у пошук Google сторінка не йде */
  .replace('<head>', '<head>\n<meta name="robots" content="noindex">');
if (!page.includes('src="game.js?v=')) throw new Error('В index.html не знайдено game.js');

writeFileSync(new URL('index.html', out), page);
cpSync(new URL('audio/', root), new URL('audio/', out), { recursive: true });
console.log(`_site готова: index.html, ${files} файлів гри та audio/`);
