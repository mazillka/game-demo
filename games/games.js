// Сторінка вибору гри. Нова гра: картка в ../index.html і рядок тут
const done = (k) => (passed(k) ? tr(`Пройдено ${passed(k)} з ${STAGES[k]}`, `${passed(k)} of ${STAGES[k]} done`) : '');
const GAMES = {
  zoryk: [
    tr('Зорик-копач', 'Zoryk the Digger'),
    tr('Копай ходи, шукай загублене, поливай квіти', 'Dig tunnels, find lost things, water the flowers'),
    done('zoryk'),
  ],
  garage: [
    tr('Гараж Гайки', 'Nutty’s Garage'),
    tr('Склади машинку, пофарбуй і поїхали!', 'Build a car, paint it and off you go!'),
    done('garage'),
  ],
  rainbow: [
    tr('Веселкові рятівники', 'Rainbow Rescuers'),
    tr('Розвеселяй хмаринки веселкою й рятуй друзів', 'Cheer up the clouds with a rainbow and save your friends'),
    done('rainbow'),
  ],
  sorter: [tr('Сортер', 'The Sorter'), tr('Клади фігурки у свої отвори', 'Put every shape where it belongs'), done('sorter')],
  piano: [tr('Піаніно', 'The Piano'), tr('Грай на кольорових клавішах', 'Play the coloured keys'), done('piano')],
  ark: [
    tr('Ноїв ковчег', 'Noah’s Ark'),
    tr('Знайди пари тварин і посади їх на корабель', 'Find pairs of animals and take them aboard'),
    done('ark'),
  ],
  bible: [
    tr('Біблійні історії', 'Bible Stories'),
    tr('Вісім історій із малюнками', 'Eight stories with pictures'),
    done('bible'),
  ],
  tales: [tr('Казки Зорика', 'Zoryk’s Tales'), tr('Шість історій із малюнками', 'Six stories with pictures'), done('tales')],
  cards: [
    tr('Картки', 'Picture Cards'),
    tr('Тварини, комахи, речі, кольори, цифри й фігури', 'Animals, insects, things, colours, numbers and shapes'),
    done('cards'),
  ],
  puzzle: [tr('Пазл', 'Jigsaw'), tr('Склади картинку зі шматочків', 'Put the picture together'), done('puzzle')],
  tidy: [
    tr('Чиста кімната', 'The Tidy Room'),
    tr('Розклади речі по місцях і витри плями', 'Put things away and wipe up the stains'),
    done('tidy'),
  ],
  dress: [
    tr('Одягни звірят', 'Dress the Animals'),
    tr('Добери одяг до снігу, дощу, моря і свята', 'Choose clothes for snow, rain, the sea and a party'),
    done('dress'),
  ],
  wash: [
    tr('Лазня Бульки', 'Bubbles’ Bathhouse'),
    tr('Намиль, сполосни й витри замурзаних звірят', 'Soap, rinse and dry the muddy animals'),
    done('wash'),
  ],
  choir: [
    tr('Жаб’ячий хор', 'Frog Choir'),
    tr('Послухай пісеньку й повтори за жабками', 'Listen to the song and repeat it with the frogs'),
    done('choir'),
  ],
  stars: [
    tr('Зоряний світлячок', 'Star Firefly'),
    tr('З’єднуй зірки за числами й оживляй малюнки', 'Join the stars by numbers and wake up the pictures'),
    done('stars'),
  ],
  umbrella: [
    tr('Дивопарасолька', 'The Wonder Umbrella'),
    tr('Лети, пливи й лови все потрібне', 'Fly, sail and catch what you need'),
    done('umbrella'),
  ],
  paint: [
    tr('Лісовий маляр', 'The Forest Painter'),
    tr('Вибирай фарбу й розмальовуй друзів', 'Choose a colour and paint your friends'),
    done('paint'),
  ],
  order: [tr('Що за чим?', 'What Comes Next?'), tr('Склади картинки по порядку', 'Put the pictures in order'), done('order')],
  hide: [tr('Хованки', 'Hide and Seek'), tr('Знайди друзів, що поховалися', 'Find the friends who are hiding'), done('hide')],
  nanny: [
    tr('Няня для пташеняти', 'The Chick’s Nanny'),
    tr('Годуй, грій і навчи пташеня літати', 'Feed the chick, keep it warm and teach it to fly'),
    done('nanny'),
  ],
  flower: [
    tr('Ліки для мишки', 'Medicine for the Mouse'),
    tr('Знайди таку саму квітку, як на малюнку', 'Find the flower that matches the picture'),
    done('flower'),
  ],
  rocket: [
    tr('Ракета на старт', 'Ready for Lift-off'),
    tr('Порахуй зірочки й запусти ракету', 'Count the stars and launch the rocket'),
    done('rocket'),
  ],
  garland: [
    tr('Святкова гірлянда', 'The Party Garland'),
    tr('Продовж візерунок і засвіти ялинку', 'Continue the pattern and light the tree'),
    done('garland'),
  ],
};
document.documentElement.lang = tr('uk', 'en');
document.title = document.querySelector('h1').textContent = tr('Усі ігри', 'All games');
for (const a of document.querySelectorAll('[data-game]'))
  ['b', 'span', 'i'].forEach((t, i) => (a.querySelector(t).textContent = GAMES[a.dataset.game][i]));

// групи: дев'ятнадцять ігор разом забагато, тож видно одну; яку, сторінка пам'ятає
const TABS = [
  ['Граємо', 'Play'],
  ['Вчимося', 'Learn'],
  ['Тихенько', 'Quiet'],
];
const groups = [...document.querySelectorAll('.tiles')],
  tabs = [...document.querySelectorAll('#tabs button')];
const tab = (n) =>
  groups.forEach((e, i) => {
    e.hidden = i != n;
    e.setAttribute('aria-label', tr(...TABS[i]));
    tabs[i].setAttribute('aria-pressed', i == n);
    tabs[i].querySelector('b').textContent = tr(...TABS[i]);
  });
tabs.forEach(
  (b, i) =>
    (b.onclick = () => {
      keep('veselka-tab', i);
      tab(i);
    }),
);
tab(TABS[+read('veselka-tab')] ? +read('veselka-tab') : 0);
$('album').querySelector('b').textContent = tr('Наліпки', 'Stickers');
$('album').querySelector('i').textContent = earned() || '';
$('album').classList.toggle('new', earned() > (+read('veselka-seen') || 0));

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
const musicText = () => ($('music').textContent = tr(`Музика: ${music ? 'так' : 'ні'}`, `Music: ${music ? 'on' : 'off'}`));
$('music').onclick = () => {
  music = !music;
  keep('veselka-music', +music);
  musicText();
};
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
  for (const f of [report, limitText, soundText, musicText, aloudText, recText, fileText, appText]) f();
  $('fs').textContent = '';
  $('set').showModal();
});
// назад із гри: показуємо свіжий поступ
addEventListener('pageshow', (e) => e.persisted && location.reload());
