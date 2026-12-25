// Сторінка вибору гри. Нова гра: картка в ../index.html і рядок тут
const done = (k, n) => {
  const d = Math.min(n, new Set([].concat(json(k)?.done ?? [])).size);
  return d ? tr(`Пройдено ${d} з ${n}`, `${d} of ${n} done`) : '';
};
const GAMES = {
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
document.documentElement.lang = tr('uk', 'en');
document.title = document.querySelector('h1').textContent = tr('Усі ігри', 'All games');
for (const a of document.querySelectorAll('[data-game]'))
  ['b', 'span', 'i'].forEach((t, i) => (a.querySelector(t).textContent = GAMES[a.dataset.game][i]));

/* ---------- налаштування для батьків ---------- */
const LESSONS = {
  abc: ['Літери', 'Letters'],
  num: ['Числа', 'Numbers'],
  cnt: ['Лічба', 'Counting'],
  hue: ['Кольори', 'Colours'],
};
const VOICES = [
  () => [
    ['yes', 'Так, правильно!', 'Yes, that’s right!'],
    ['no', 'Ні, пошукай ще!', 'No, look again!'],
    ['find', 'Знайди…', 'Find…'],
  ],
  ...SAYS,
];
const soundText = () => ($('snd2').textContent = tr(`Звук: ${mute ? 'ні' : 'так'}`, `Sound: ${mute ? 'off' : 'on'}`));
$('gear').setAttribute('aria-label', tr('Налаштування для батьків', 'Settings for parents'));
$('st').textContent = tr('Для батьків', 'For parents');
$('sx').textContent = tr('Готово', 'Done');
$('sx').onclick = () => $('set').close();
$('lang').textContent = tr('English', 'Українська');
$('lang').onclick = () => {
  keep('veselka-lang', eng ? 'uk' : 'en');
  location.reload();
};
$('snd2').onclick = () => {
  mute = !mute;
  keep('veselka-mute', +mute);
  soundText();
};
grownUps(() => {
  for (const f of [report, limitText, soundText, aloudText, recText, fileText]) f();
  $('fs').textContent = '';
  $('set').showModal();
});
// назад із гри: показуємо свіжий поступ
addEventListener('pageshow', (e) => e.persisted && location.reload());
