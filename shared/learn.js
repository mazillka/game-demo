/* Спільне навчання всіх ігор: літери, числа, кольори, сходинки складності, що дитина знає, записи рідного голосу */
// той самий контур малюють щокадру, тож текст контуру розбираємо лише раз
const shapes = new Map(),
  shape = (d) => {
    let p = shapes.get(d);
    if (!p) {
      if (shapes.size > 600) shapes.clear(); // контури, що змінюються щокадру, не мають збиратися без кінця
      shapes.set(d, (p = new Path2D(d)));
    }
    return p;
  };
const HUES = {
  '#e8283c': ['червоний', 'red'],
  '#ffdd1f': ['жовтий', 'yellow'],
  '#2257e0': ['синій', 'blue'],
  '#35b44a': ['зелений', 'green'],
  '#ff8c1a': ['оранжевий', 'orange'],
  '#8a3fd1': ['фіолетовий', 'purple'],
  '#ff8fc4': ['рожевий', 'pink'],
  '#8a5230': ['коричневий', 'brown'],
  '#26222b': ['чорний', 'black'],
  '#ffffff': ['білий', 'white'],
};
const named = (s) => (HUES[s] ? tr(...HUES[s]) : s);
// від найлегших до найважчих; на кожній із 6 сходинок відкрито стільки перших, скільки каже SIZES
const LETTERS = () => [...(eng ? 'AOMTSIPNCDEHLRBGUFWKYVJXZQ' : 'АОМУТНІСКИЛРВДПБЕЗГЧЙХЖШЯЮЄЇЦЩФҐ')],
  TENS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
const SIZES = {
    abc: [5, 9, 14, 20, 26, 99],
    num: [3, 5, 6, 8, 9, 10],
    cnt: [3, 5, 6, 8, 9, 10],
    sum: [4, 5, 6, 8, 9, 10],
    hue: [3, 4, 5, 7, 8, 10],
    first: [4, 5, 6, 8, 9, 11],
  },
  STEPS = 6;
// у кожної дитини свої успіхи; сторінка «Киці Веселки» дітей не розрізняє
const mine = (k) => (typeof own == 'function' ? own(k) : k);
let steps = {};
try {
  steps = JSON.parse(localStorage.getItem(mine('veselka-steps'))) || {};
} catch {}
const stepOf = (k) => Math.max(0, Math.min(STEPS - 1, steps[k] | 0)),
  setStep = (k, n) => {
    steps[k] = Math.max(0, Math.min(STEPS - 1, n));
    keep('veselka-steps', JSON.stringify(steps));
  };
let known = {}; // «гра + знак»: від −2 (знає) до 3 (плутає)
try {
  known = JSON.parse(localStorage.getItem(mine('veselka-learn'))) || {};
} catch {}
// n: 1 помилка, −1 знає; wrong: що дитина взяла замість s. Пари лежать поруч: «гра + знак > узяте»: скільки разів
const knows = (k, s) => Math.max(-2, Math.min(3, +known[k + s] || 0)),
  pairs = (k, s) => Object.keys(known).filter((x) => x.startsWith(`${k}${s}>`));
function learnt(k, s, n, wrong) {
  known[k + s] = Math.max(-2, Math.min(3, knows(k, s) + n));
  if (wrong) known[`${k}${s}>${wrong}`] = (+known[`${k}${s}>${wrong}`] || 0) + 1;
  if (known[k + s] <= 0) for (const x of pairs(k, s)) delete known[x];
  keep('veselka-learn', JSON.stringify(known));
}
// з чим плутає найчастіше
const mixed = (k, s) =>
  pairs(k, s)
    .sort((a, b) => known[b] - known[a])[0]
    ?.slice(`${k}${s}>`.length);
const clipStore = (m, f) =>
  new Promise((ok, no) => {
    const r = indexedDB.open('veselka', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('clips');
    r.onerror = no;
    r.onsuccess = () => {
      const t = r.result.transaction('clips', m),
        q = f(t.objectStore('clips'));
      t.oncomplete = () => {
        r.result.close();
        ok(q.result);
      };
      t.onerror = t.onabort = no;
    };
  });
// усе, що є в цьому навчанні, від найлегшого
const everything = (k) =>
  k == 'hue' ? Object.keys(HUES) : k == 'first' ? HERO.slice(1) : /num|cnt|sum/.test(k) ? TENS : LETTERS();
const clips = {}; // записи рідного голосу: ключ -> адреса
const setClip = (k, b) => {
  if (clips[k]) URL.revokeObjectURL(clips[k]);
  if (b) clips[k] = URL.createObjectURL(b);
  else delete clips[k];
};
(async () => {
  try {
    const k = await clipStore('readonly', (s) => s.getAllKeys()),
      b = await clipStore('readonly', (s) => s.getAll());
    k.forEach((k, i) => setClip(k, b[i]));
  } catch {}
})();
