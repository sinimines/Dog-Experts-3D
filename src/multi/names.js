/* Random little people for the game together: a funny kind name and a look. The same seed gives the same person in every browser,
   so only the seed travels over the network. All the words are masculine, so any pair agrees. Adjective + space + noun ≤ 24 characters (server/PROTOCOL.md). */
export const ADJ = ['Веселий', 'Пухнастий', 'Сонний', 'Хоробрий', 'Добрий', 'Лагідний', 'Бадьорий', 'Смішний', 'Затишний', 'Кумедний', 'Мрійливий', 'Прудкий',
  'Святковий', 'Жвавий', 'Чемний', 'Щедрий', 'Блискучий', 'Солодкий', 'Теплий', 'Моторний', 'Усміхнений', 'Галантний', 'Кмітливий', 'Сяючий'];
export const NOUN = ['Пельмень', 'Пряник', 'Їжачок', 'Мандарин', 'Бублик', 'Вареник', 'Пиріжок', 'Котик', 'Песик', 'Сніговик', 'Пінгвін', 'Борсук',
  'Єнот', 'Бобер', 'Кабачок', 'Гарбузик', 'Зефір', 'Кекс', 'Сирник', 'Ведмедик', 'Гномик', 'Равлик', 'Горішок', 'Ліхтарик'];

/* every value below already occurs in src/people-data.json (or is a default in src/people.js), so it is sure to be drawn */
const SKIN = ['#f5d0b5', '#f2c9ae', '#f6d8c6', '#f0c8a8', '#e8b896', '#f2c4a4', '#e8bc98', '#e8b08a'];
const HAIR = ['#4a2c1c', '#2e1c14', '#7a5232', '#c8562a', '#6e4c30', '#eeeae0', '#c87a48', '#b8202e', '#c9a878', '#2a1a12', '#8a6238', '#b09070'];
const COAT = ['#8c8e93', '#2a2830', '#3a4458', '#f0eee8', '#ece0d0', '#2c3660', '#3e322c', '#e8e2d6', '#1e2230', '#d0301f'];
const PANTS = ['#3a3658', '#3e5634'];
const HS_M = ['short', 'quiff', 'fade', 'messy', 'manbun'], HS_F = ['long', 'wavy', 'mid', 'bob', 'curlbob', 'ponyF', 'hbun', 'messy', 'short'];
const GL = ['big', 'thick', 'round', 'sun'], GLC = ['#c9a25c', '#c8ccd4', '#4a3a42', '#8a5a34'];
const TEAM = ['dog', 'gs', 'qc', 'mgr', 'ai', 'rep', 'head'];

/* mulberry32: integers only, so it is the same everywhere */
const gen = seed => { let a = seed | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

export function randomWho(seed) {
  const r = gen(seed), pick = a => a[Math.floor(r() * a.length)], chance = p => r() < p;
  const nick = pick(ADJ) + ' ' + pick(NOUN), m = chance(.5), glasses = chance(.35);
  const over = {
    nick, m, skin: pick(SKIN), hair: pick(HAIR), coat: pick(COAT), pants: pick(PANTS), hs: pick(m ? HS_M : HS_F), hat: chance(.3),
    glasses, gl: glasses ? pick(GL) : null, glC: glasses ? pick(GLC) : null, beard: m && chance(.3) ? pick([true, 'mous']) : false,
    ear: !m && chance(.35), pat: pick([0, 1, 2, 3]), ph: Math.floor(r() * 800) / 100, team: pick(TEAM),
  };
  return { nick, over };
}

/* 0 … 2^31 − 1 */
export function newSeed() {
  const c = globalThis.crypto;
  if (c && c.getRandomValues) return c.getRandomValues(new Uint32Array(1))[0] >>> 1;
  return (Date.now() * 2654435761 % 2147483648) | 0;
}
