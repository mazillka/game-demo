// Сторінка вибору гри. Нова гра: картка в index.html і рядок тут
const read = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const list = (k, f) => {
  try {
    const a = f(JSON.parse(read(k)));
    return Array.isArray(a) ? a : [];
  } catch {
    return [];
  }
};
const eng = read('veselka-lang') == 'en',
  tr = (uk, en) => (eng ? en : uk);
const done = (k, n) => {
  const d = Math.min(n, new Set(list(k, (p) => p.done)).size);
  return d ? tr(`Пройдено ${d} з ${n}`, `${d} of ${n} done`) : '';
};
const GAMES = {
  kitty: [
    tr('Киця Веселка', 'Rainbow Kitty'),
    tr('Рятуй друзів веселкою, вчи літери й числа', 'Save friends with rainbows, learn letters and numbers'),
    stars(),
  ],
  zoryk: [
    tr('Зорик-копач', 'Zoryk the Digger'),
    tr('Копай ходи, шукай загублене, поливай квіти', 'Dig tunnels, find lost things, water the flowers'),
    done('zoryk', 8),
  ],
  garage: [
    tr('Гараж Гайки', 'Nutty’s Garage'),
    tr('Склади машинку, пофарбуй і поїхали!', 'Build a car, paint it and off you go!'),
    done('garage', 6),
  ],
};
function stars() {
  const n = list('veselka-stars', (a) => a).reduce((s, x) => s + Math.max(0, Math.min(3, x | 0)), 0);
  return n ? `★ ${n} ${tr('з', 'of')} 36` : '';
}
document.documentElement.lang = tr('uk', 'en');
document.title = document.querySelector('h1').textContent = tr('Усі ігри', 'All games');
for (const a of document.querySelectorAll('[data-game]'))
  ['b', 'span', 'i'].forEach((t, i) => (a.querySelector(t).textContent = GAMES[a.dataset.game][i]));
