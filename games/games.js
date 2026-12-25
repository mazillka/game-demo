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
  rainbow: [
    tr('Веселкові рятівники', 'Rainbow Rescuers'),
    tr('Розвеселяй хмаринки веселкою й рятуй друзів', 'Cheer up the clouds with a rainbow and save your friends'),
    done('rainbow', 8),
  ],
  tales: [tr('Казки Зорика', 'Zoryk’s Tales'), tr('Шість історій із малюнками', 'Six stories with pictures'), done('tales', 6)],
  cards: [
    tr('Картки', 'Picture Cards'),
    tr('Тварини, комахи, речі, кольори, цифри й фігури', 'Animals, insects, things, colours, numbers and shapes'),
    done('cards', 17),
  ],
  puzzle: [tr('Пазл', 'Jigsaw'), tr('Склади картинку зі шматочків', 'Put the picture together'), done('puzzle', 8)],
  tidy: [
    tr('Чиста кімната', 'The Tidy Room'),
    tr('Розклади речі по місцях і витри плями', 'Put things away and wipe up the stains'),
    done('tidy', 7),
  ],
  dress: [
    tr('Одягни звірят', 'Dress the Animals'),
    tr('Добери одяг до снігу, дощу, моря і свята', 'Choose clothes for snow, rain, the sea and a party'),
    done('dress', 8),
  ],
  wash: [
    tr('Лазня Бульки', 'Bubbles’ Bathhouse'),
    tr('Намиль, сполосни й витри замурзаних звірят', 'Soap, rinse and dry the muddy animals'),
    done('wash', 7),
  ],
  choir: [
    tr('Жаб’ячий хор', 'Frog Choir'),
    tr('Послухай пісеньку й повтори за жабками', 'Listen to the song and repeat it with the frogs'),
    done('choir', 8),
  ],
  stars: [
    tr('Зоряний світлячок', 'Star Firefly'),
    tr('З’єднуй зірки за числами й оживляй малюнки', 'Join the stars by numbers and wake up the pictures'),
    done('stars', 8),
  ],
  umbrella: [
    tr('Дивопарасолька', 'The Wonder Umbrella'),
    tr('Лети, пливи й лови все потрібне', 'Fly, sail and catch what you need'),
    done('umbrella', 7),
  ],
  paint: [
    tr('Лісовий маляр', 'The Forest Painter'),
    tr('Вибирай фарбу й розмальовуй друзів', 'Choose a colour and paint your friends'),
    done('paint', 7),
  ],
  order: [tr('Що за чим?', 'What Comes Next?'), tr('Склади картинки по порядку', 'Put the pictures in order'), done('order', 8)],
  hide: [tr('Хованки', 'Hide and Seek'), tr('Знайди друзів, що поховалися', 'Find the friends who are hiding'), done('hide', 7)],
  nanny: [
    tr('Няня для пташеняти', 'The Chick’s Nanny'),
    tr('Годуй, грій і навчи пташеня літати', 'Feed the chick, keep it warm and teach it to fly'),
    done('nanny', 7),
  ],
  flower: [
    tr('Ліки для мишки', 'Medicine for the Mouse'),
    tr('Знайди таку саму квітку, як на малюнку', 'Find the flower that matches the picture'),
    done('flower', 7),
  ],
  rocket: [
    tr('Ракета на старт', 'Ready for Lift-off'),
    tr('Порахуй зірочки й запусти ракету', 'Count the stars and launch the rocket'),
    done('rocket', 8),
  ],
  garland: [
    tr('Святкова гірлянда', 'The Party Garland'),
    tr('Продовж візерунок і засвіти ялинку', 'Continue the pattern and light the tree'),
    done('garland', 7),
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
// встановлення на телефон: Android дає вікно, на iPhone це робиться лише через «Поділитися»
let offer = null;
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1);
const appText = () => {
  $('app').hidden = !offer || installed();
  $('app').textContent = tr('Встановити на телефон', 'Install on this phone');
  $('appt').hidden = !apple || installed();
  $('appt').textContent = tr(
    'Щоб ігри були на екрані телефона: «Поділитися», далі «На початковий екран».',
    'To put the games on your home screen: Share, then Add to Home Screen.',
  );
};
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); // вікно встановлення не вискакує перед дитиною
  offer = e;
  appText();
});
addEventListener('appinstalled', () => {
  offer = null;
  appText();
});
$('app').onclick = async () => {
  const e = offer;
  offer = null; // те саме вікно вдруге не відкриється
  await e?.prompt();
  appText();
};
grownUps(() => {
  for (const f of [report, limitText, soundText, aloudText, recText, fileText, appText]) f();
  $('fs').textContent = '';
  $('set').showModal();
});
// назад із гри: показуємо свіжий поступ
addEventListener('pageshow', (e) => e.persisted && location.reload());
