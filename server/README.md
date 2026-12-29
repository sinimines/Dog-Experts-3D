# Сервер гри разом

Маленька «кімната» на 8 гравців: пересилає положення, веде забіг на даху й рахує очки за вечір. Домовленість зі сторінкою: [PROTOCOL.md](PROTOCOL.md).

| Файл | Що робить |
|---|---|
| `room.js` | усі правила кімнати |
| `node.js` | запуск на звичайному комп'ютері |
| `worker.js`, `wrangler.toml` | запуск на Cloudflare |
| `site.js`, `site.toml`, `site-up.mjs` | сама гра за посиланням |
| `test.mjs` | перевірка |

## Запустити вдома
Потрібен Node 22 або новіший. З папки гри:

```
DEV=1 node server/node.js
```

У Windows (PowerShell): `$env:DEV=1; node server/node.js`

Потім відкрийте `razom.html?server=ws://localhost:8787#abc234` (6 знаків після `#` це код кімнати; без `0 1 i l o`).

- `DEV=1` пускає `localhost` і сторінку, відкриту подвійним кліком. Без нього пускає лише сайт гри.
- Інший порт: `PORT=9000`.
- Попередження Node про `"type": "module"` нічого не ламає.
- Очки тримаються в пам'яті: перезапуск їх стирає.
- Параметр `?server=` працює лише для цього ж комп'ютера. Для гри з інших комп'ютерів потрібна адреса з `wss://`, записана в `SERVER`.

## Розгорнути на Cloudflare
1. Створіть безкоштовний акаунт на dash.cloudflare.com і підтвердьте пошту.
2. У терміналі: `cd server`, потім `npx wrangler login` (відкриється браузер, натисніть «Allow»).
3. `npx wrangler deploy`. Першого разу може попросити вигадати піддомен `workers.dev`.
4. З'явиться адреса на кшталт `https://ny3d-razom.ваше-імя.workers.dev`.
5. Впишіть її в `src/multi/net.js`, замінивши `https` на `wss`: `export const SERVER = 'wss://ny3d-razom.ваше-імя.workers.dev';`
6. Зберіть гру: `npm run build`.

Сервер приймає лише сторінку з `https://game.dog-experts-3d.workers.dev`, `https://sinimines.github.io` і `localhost`. Якщо гра буде на іншій адресі, допишіть її в `ORIGIN` у `room.js`.

## Викласти саму гру на Cloudflare
Сторінка живе окремо від сервера: https://game.dog-experts-3d.workers.dev (основна гра) і https://game.dog-experts-3d.workers.dev/razom (гра разом). Сама вона не оновлюється: після злиття в main з кореня гри:
1. `node tools/site.mjs` складає папку `_site` (файл приходить із PR 63).
2. `node server/site-up.mjs` робить із неї один список `_site.json`.
3. `npx wrangler kv bulk put _site.json --remote -c server/site.toml --binding FILES` викладає файли.
4. `npx wrangler deploy -c server/site.toml`, лише якщо змінився сам `server/site.js`.

Файли лежать у сховищі Workers KV, а не в «static assets»: так їх можна викласти й із хмарної сесії Claude.

## Ліміти
Безкоштовно близько 100 000 запитів на добу, 20 повідомлень гравця рахуються за один. Восьмеро, що весь час рухаються, це приблизно 15 000 запитів на годину, тобто 6–7 годин гри на добу. Перед розгортанням звірте на сторінці цін Cloudflare: developers.cloudflare.com/durable-objects/platform/pricing

## Перевірити
```
node server/test.mjs
```
Триває близько 30 секунд, у кінці має бути `all passed`.

Після розгортання: відкрийте гру у двох різних браузерах з однаковим кодом кімнати. Обидва гравці мають бачити одне одного.
