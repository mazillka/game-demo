// Сторінка вибору гри. Нова гра: картка в ../index.html і рядок тут
const ABOUT = {
  zoryk: ['Копай ходи, шукай загублене, поливай квіти', 'Dig tunnels, find lost things, water the flowers'],
  garage: ['Склади машинку, пофарбуй і поїхали!', 'Build a car, paint it and off you go!'],
  rainbow: ['Розвеселяй хмаринки веселкою й рятуй друзів', 'Cheer up the clouds with a rainbow and save your friends'],
  sorter: ['Клади фігурки у свої отвори', 'Put every shape where it belongs'],
  piano: ['Грай на кольорових клавішах', 'Play the coloured keys'],
  ark: ['Знайди пари тварин і посади їх на корабель', 'Find pairs of animals and take them aboard'],
  bible: ['Вісім історій із малюнками', 'Eight stories with pictures'],
  deeds: ['Допоможи Ноєві, Давидові й пастухові', 'Help Noah, David and the shepherd'],
  tales: ['Шість історій із малюнками', 'Six stories with pictures'],
  cards: ['Тварини, комахи, речі, кольори, цифри й фігури', 'Animals, insects, things, colours, numbers and shapes'],
  puzzle: ['Склади картинку зі шматочків', 'Put the picture together'],
  tidy: ['Розклади речі по місцях і витри плями', 'Put things away and wipe up the stains'],
  dress: ['Добери одяг до снігу, дощу, моря і свята', 'Choose clothes for snow, rain, the sea and a party'],
  wash: ['Намиль, сполосни й витри замурзаних звірят', 'Soap, rinse and dry the muddy animals'],
  choir: ['Послухай пісеньку й повтори за жабками', 'Listen to the song and repeat it with the frogs'],
  stars: ['З’єднуй зірки за числами й оживляй малюнки', 'Join the stars by numbers and wake up the pictures'],
  umbrella: ['Лети, пливи й лови все потрібне', 'Fly, sail and catch what you need'],
  paint: ['Вибирай фарбу й розмальовуй друзів', 'Choose a colour and paint your friends'],
  order: ['Склади картинки по порядку', 'Put the pictures in order'],
  hide: ['Знайди друзів, що поховалися', 'Find the friends who are hiding'],
  nanny: ['Годуй, грій і навчи пташеня літати', 'Feed the chick, keep it warm and teach it to fly'],
  flower: ['Знайди таку саму квітку, як на малюнку', 'Find the flower that matches the picture'],
  rocket: ['Порахуй зірочки й запусти ракету', 'Count the stars and launch the rocket'],
  garland: ['Продовж візерунок і засвіти ялинку', 'Continue the pattern and light the tree'],
  words: ['Склади слово з літер', 'Build a word from letters'],
  trace: ['Проведи друга пальчиком до мети', 'Lead a friend along the path'],
  sums: ['Рахуй яблука: стало більше чи менше?', 'Count the apples: more or fewer?'],
  fishing: ['Лови рибок, яких просить ведмедик', 'Catch the fish that Bear asks for'],
  clock: ['Дізнайся, коли що буває, і постав годинник', 'Learn when things happen and set the clock'],
  ears: ['Слухай: хто це каже й де гучніше?', 'Listen: who says that, and which is louder?'],
  bubble: ['Без завдань: бульбашки, вогники й пісок', 'No tasks: bubbles, lights and sand'],
};
document.documentElement.lang = tr('uk', 'en');
document.querySelector('h1').textContent = tr('Усі ігри', 'All games');
document.title = tr(
  'Ігри для малят: безкоштовно, українською, без реклами',
  'Kids Games: free, no ads, in Ukrainian and English',
);
for (const a of document.querySelectorAll('[data-game]')) {
  const k = a.dataset.game,
    n = passed(k);
  a.querySelector('b').textContent = tr(...TITLES[k]);
  a.querySelector('span').textContent = tr(...ABOUT[k]);
  a.querySelector('i').textContent = n ? tr(`Пройдено ${n} з ${STAGES[k]}`, `${n} of ${STAGES[k]} done`) : '';
}

// зверху: дві останні гри дитини й одна нова на пробу, зі світлою зірочкою
const recent = []
    .concat(json('veselka-last') ?? [])
    .filter((k, i, a) => Object.hasOwn(TITLES, k) && $('all').querySelector(`[data-game="${k}"]`) && a.indexOf(k) == i),
  // нова з тієї самої групи, де дитина грала востаннє; коли все вже пробували, та, де пройдено найменше
  untried = () => {
    const home = $('all').querySelector(`[data-game="${recent[0]}"]`).parentElement,
      part = (e) => passed(e.dataset.game) / STAGES[e.dataset.game];
    return [...home.children, ...document.querySelectorAll('[data-game]')]
      .filter((e) => STAGES[e.dataset.game] && !recent.includes(e.dataset.game))
      .sort((a, b) => part(a) - part(b))[0]?.dataset.game;
  };
document.addEventListener('click', (e) => {
  const k = e.target.closest('[data-game], #lately a')?.getAttribute('href')?.slice(0, -1);
  if (k) keep('veselka-last', JSON.stringify([k, ...recent.filter((r) => r != k)].slice(0, 6)));
});
if (recent.length) {
  $('lately').hidden = false;
  $('lately').setAttribute('aria-label', tr('Грали нещодавно', 'Played lately'));
  const next = untried();
  $('lately').innerHTML = [...recent.slice(0, 2), ...(next ? [next] : [])]
    .map(
      (k) => `<a href="${k}/"${k == next ? ' class="try"' : ''}><img src="${k}/icon.svg" alt=""><b>${tr(...TITLES[k])}</b></a>`,
    )
    .join('');
}

// групи: усі ігри разом забагато, тож видно одну; яку, сторінка пам'ятає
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
  sum: ['Додавання й віднімання', 'Adding and taking away'],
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
/* ---------- спокій і підказки в картинках: для кожної дитини свої ---------- */
let talks = read('veselka-talk') == '1'; // чи стоять картки для розмови на головній сторінці
const calmText = () => {
  $('calmb').textContent = tr(`Спокійний режим: ${quiet ? 'так' : 'ні'}`, `Calm mode: ${quiet ? 'on' : 'off'}`);
  $('remindb').textContent = tr(
    `Нагадувати, коли думає: ${remind ? 'так' : 'ні'}`,
    `Hints while thinking: ${remind ? 'on' : 'off'}`,
  );
  $('talkb').textContent = tr(`Картки «Хочу, досить»: ${talks ? 'так' : 'ні'}`, `“I want, stop” cards: ${talks ? 'on' : 'off'}`);
  $('talkl').hidden = !talks;
};
$('calmb').onclick = () => {
  quiet = !quiet;
  keep('veselka-calm', +quiet);
  quietly();
  calmText();
};
$('remindb').onclick = () => {
  remind = !remind;
  keep('veselka-remind', +remind);
  calmText();
};
$('talkb').onclick = () => {
  talks = !talks;
  keep('veselka-talk', +talks);
  calmText();
};
$('planb').textContent = tr('Скласти план у картинках', 'Make a picture plan');
$('planb').onclick = () => (location.href = 'plan/#edit');
$('planl').hidden = !json('veselka-plan')?.do?.length;
$('planl').querySelector('b').textContent = tr('Мій план', 'My plan');
$('talkl').querySelector('b').textContent = tr('Сказати', 'Tell');
calmText();
$('gear').setAttribute('aria-label', tr('Налаштування для батьків', 'Settings for parents'));
$('st').textContent = tr('Для батьків', 'For parents');
$('sx').textContent = tr('Готово', 'Done');
$('sx').onclick = () => $('set').close();

// дорослим перед дорогою: чи все вже звучатиме без інтернету. Дитині цього не показуємо, вона й так може гратися
const voiceText = async () => {
  const part = await voiceHere().catch(() => 0);
  $('vs').textContent =
    part < 1
      ? tr(`Голос для гри без інтернету: ${Math.floor(part * 100)}%`, `Voice for playing offline: ${Math.floor(part * 100)}%`)
      : tr('Голос готовий до гри без інтернету.', 'The voice is ready for playing offline.');
};
addEventListener('voicepart', voiceText);

/* ---------- діти: у кожної свої наліпки, успіхи й час гри; дорослі лише кажуть, скільки дітей грає ---------- */
const faces = [...document.querySelectorAll('#kids button')],
  KIDS = [
    ['лисеня', 'the little fox'],
    ['ведмедик', 'the little bear'],
    ['зайчик', 'the little hare'],
    ['левеня', 'the little lion'],
  ];
const kidText = () => {
  const n = kidCount();
  $('kidsb').textContent = tr(`Дітей: ${n}`, `Children: ${n}`);
  $('kid').hidden = n < 2;
  faces.forEach((b, i) => (b.hidden = i >= n));
};
$('kid').querySelector('img').src = faces[kid].querySelector('img').src;
$('kid').setAttribute('aria-label', `${tr('Хто грає?', 'Who is playing?')} ${tr(...KIDS[kid])}`);
$('kid').onclick = () => {
  $('kids').showModal();
  say(tr('Хто грає?', 'Who is playing?'));
};
$('kidt').textContent = tr('Хто грає?', 'Who is playing?');
faces.forEach((b, i) => {
  b.setAttribute('aria-label', tr(...KIDS[i]));
  b.setAttribute('aria-pressed', i == kid);
  b.onclick = () => {
    keep('veselka-kid', i);
    location.reload();
  };
});
// менше дітей: збереження зайвих лишаються в телефоні й повернуться, якщо дитину додати знову
$('kidsb').onclick = () => {
  keep('veselka-kids', (kidCount() % KIDS.length) + 1);
  kidText();
};
/* ---------- перенесення на інший телефон: успіхи всіх дітей їдуть у тому самому файлі, що й записи голосу ---------- */
const SAVED = [...Object.keys(STAGES), 'veselka-steps', 'veselka-learn'];
// f бачить збереження кожної дитини по черзі
function everyKid(f) {
  const now = kid;
  for (kid = 0; kid < KIDS.length; kid++) f(kid);
  kid = now;
}
const done = (saves, n) => [
  ...new Set(saves.flatMap((o) => o?.done ?? []).filter((i) => Number.isInteger(i) && i >= 0 && i < n)),
];
const plain = (v) => (v && typeof v == 'object' && !Array.isArray(v) ? v : null);
function savesOut() {
  const out = { kids: kidCount(), all: KIDS.map(() => ({})) };
  everyKid((i) => SAVED.forEach((k) => plain(json(k)) && (out.all[i][k] = json(k))));
  return out.all.some((o) => Object.keys(o).length) ? out : null;
}
// нічого не стираємо: пройдене на обох телефонах складається докупи, а решту лишаємо, як на цьому
function savesIn(d) {
  let n = 0;
  if (!Array.isArray(d?.all)) return n;
  everyKid((i) =>
    SAVED.forEach((k) => {
      const was = plain(json(k)),
        add = plain(plain(d.all[i])?.[k]);
      if (!add) return;
      const v = { ...add, ...was };
      if (STAGES[k]) v.done = done([was, add], STAGES[k]);
      keep(k, JSON.stringify(v));
      n++;
    }),
  );
  if (d.kids > kidCount()) keep('veselka-kids', Math.min(KIDS.length, d.kids | 0));
  if (!n) return n;
  wiped = true; // сторінка перечитає все, коли налаштування закриють
  Object.assign(steps, json('veselka-steps')); // щоб кнопки складності не записали старе поверх нового
  Object.assign(known, json('veselka-learn'));
  return n;
}
/* ---------- QR-код сайту: відкрити ігри на іншому телефоні ---------- */
$('qrb').textContent = tr('QR-код гри', 'QR code');
$('qrt').textContent = tr('Ігри на іншому телефоні', 'Play on another phone');
$('qrp').textContent = tr('Наведи камеру іншого телефона на цей код.', 'Point the other phone’s camera at this code.');
$('qrx').textContent = tr('Готово', 'Done');
$('qrb').onclick = () => $('qr').showModal();
$('qrx').onclick = () => $('qr').close();

/* ---------- ігри на телевізорі: трансляцію вмикає сам телефон, а ми пояснюємо й готуємо екран ---------- */
const tvText = () =>
  ($('tvs').textContent = tr(`Режим телевізора: ${bigScreen ? 'так' : 'ні'}`, `TV mode: ${bigScreen ? 'on' : 'off'}`));
$('tvb').textContent = tr('На телевізорі', 'On the TV');
$('tvt').textContent = tr('Ігри на телевізорі', 'Games on the TV');
[
  ['Підключи телефон і Chromecast до одного Wi-Fi.', 'Connect the phone and the Chromecast to the same Wi-Fi.'],
  [
    'У застосунку Google Home утримуй назву телевізора й обери трансляцію екрана.',
    'In the Google Home app hold the name of your TV and choose to cast the screen.',
  ],
  [
    'Увімкни тут режим телевізора: ігри підуть боком на весь екран, і він не гаснутиме.',
    'Turn on TV mode here: games go sideways on the full screen, and it stays lit.',
  ],
].forEach((t, i) => ($('tv').querySelectorAll('li')[i].textContent = tr(...t)));
$('tvp').textContent = tr(
  'Дитина грає на телефоні, а на телевізорі видно все. На iPhone: «Повтор екрана» й телевізор з AirPlay.',
  'The child plays on the phone, and the TV shows it all. On an iPhone: Screen Mirroring and a TV with AirPlay.',
);
$('tvx').textContent = tr('Готово', 'Done');
$('tvb').onclick = () => {
  tvText();
  $('tv').showModal();
};
$('tvx').onclick = () => $('tv').close();
$('tvs').onclick = () => {
  bigScreen = !bigScreen;
  keep('veselka-tv', bigScreen ? '1' : '0');
  tvText();
  if (bigScreen) return;
  awake?.release();
  if (document.fullscreenElement) document.exitFullscreen();
};

/* ---------- примусове оновлення: свіжі ігри в запас телефона; збереження й голос не чіпаємо ---------- */
// спершу завантажуємо все й лише тоді замінюємо: без інтернету ігри залишаються, які були
async function renew() {
  if (!self.caches) return;
  (await navigator.serviceWorker?.getRegistration())?.update().catch(() => {}); // нові ігри додасть sw.js
  const box = await caches.open('veselka'),
    keys = await box.keys(),
    got = await Promise.all(
      // адресу зі знаком питання sw.js пропускає повз запас, просто в інтернет
      keys.map((k) => fetch(`${k.url.split('?')[0]}?${Date.now()}`, { cache: 'reload' })),
    );
  if (got.some((r) => !r.ok && r.status != 404)) throw new Error('server');
  await Promise.all(keys.map((k, i) => (got[i].ok ? box.put(k, got[i]) : box.delete(k))));
}
$('updb').textContent = tr('Оновити ігри', 'Update the games');
$('updb').onclick = async () => {
  $('updb').disabled = true;
  $('ups').textContent = tr('Завантажую…', 'Downloading…');
  try {
    if (!navigator.onLine) throw new Error('offline');
    await renew();
    location.reload();
  } catch {
    $('updb').disabled = false;
    $('ups').textContent = tr(
      'Не вийшло: немає зв’язку. Ігри працюють, як і раніше.',
      'It did not work: no connection. The games still work as before.',
    );
  }
};

/* ---------- почати спочатку: одна гра або всі, лише для дитини, яка зараз грає; кнопка перепитує ---------- */
let wiped = false;
function wipe(keys) {
  keys.forEach(forget);
  keep('veselka-seen', Math.min(+read('veselka-seen') || 0, earned())); // нові наліпки знову світитимуться
  wiped = true;
}
function againList() {
  const games = Object.keys(STAGES).filter((k) => read(k) != null);
  const row = (name, keys) => {
    const b = document.createElement('button');
    b.textContent = name;
    b.onclick = () => {
      if (b.className != 'sure') {
        for (const o of $('agl').children) if (o.className == 'sure') ((o.className = ''), (o.textContent = o.name));
        b.name = name;
        b.className = 'sure';
        b.textContent = tr(`Стерти «${name}»? Торкнися ще раз`, `Erase “${name}”? Tap again`);
        return;
      }
      wipe(keys);
      againList();
      $('ags').textContent = tr(`Стерто: ${name}.`, `Erased: ${name}.`);
      $('agx').focus();
    };
    return b;
  };
  $('agl').replaceChildren(
    ...(games.length || read('veselka-learn') || read('veselka-steps')
      ? [row(tr('Усі ігри й уроки', 'All games and lessons'), [...Object.keys(STAGES), 'veselka-steps', 'veselka-learn'])]
      : []),
    ...games.map((k) => row(`${tr(...TITLES[k])}: ${passed(k)} ${tr('з', 'of')} ${STAGES[k]}`, [k])),
  );
  $('agp').textContent = $('agl').children.length
    ? (kidCount() > 1 ? tr(`Зараз грає ${KIDS[kid][0]}. `, `Playing now: ${KIDS[kid][1]}. `) : '') +
      tr('Рівні й наліпки за них зникнуть назавжди.', 'The levels and their stickers will be gone for good.')
    : tr('Ще нічого не пройдено.', 'Nothing has been played yet.');
}
$('againb').textContent = $('agt').textContent = tr('Почати спочатку', 'Start over');
$('agx').textContent = tr('Готово', 'Done');
$('againb').onclick = () => {
  $('ags').textContent = '';
  againList();
  $('again').showModal();
};
$('agx').onclick = () => $('again').close();
for (const id of ['again', 'set']) $(id).addEventListener('close', () => wiped && location.reload());
$('set').addEventListener('close', () => kid >= kidCount() && location.reload());
kidText();
/* ---------- стиль малюнків: його читає кожна гра, коли відкривається ---------- */
const LOOKS = {
  sticker: ['Наліпки', 'Stickers'],
  fur: ['Як справжні', 'Lifelike'],
  clay: ['Пластилін', 'Clay'],
  crayon: ['Олівці', 'Crayons'],
  water: ['Акварель', 'Water paint'],
  paper: ['Аплікація', 'Paper craft'],
  knit: ['В’язані', 'Knitted'],
  wood: ['Дерев’яні', 'Wooden'],
  glass: ['Вітраж', 'Stained glass'],
  balloon: ['Надувні', 'Balloons'],
  felt: ['Фетр', 'Felt'],
  mosaic: ['Мозаїка', 'Mosaic'],
  stitch: ['Вишивка', 'Embroidery'],
  comic: ['Комікс', 'Comic'],
  bricks: ['Кубики', 'Bricks'],
  rainbow: ['Веселкові', 'Rainbow'],
};
$('looks').innerHTML = Object.entries(LOOKS)
  .map(
    ([k, name]) =>
      `<button data-look="${k}"><img src="games/look/${k}.webp" alt="" loading="lazy"><b>${tr(...name)}</b></button>`,
  )
  .join('');
const lookText = () => {
  const now = Object.hasOwn(LOOKS, read('veselka-look') ?? '') ? read('veselka-look') : 'sticker',
    [uk, en] = LOOKS[now];
  $('lookb').textContent = tr(`Малюнки: ${uk.toLowerCase()}`, `Pictures: ${en.toLowerCase()}`);
  for (const b of $('looks').children) b.setAttribute('aria-pressed', b.dataset.look == now);
};
for (const b of $('looks').children)
  b.onclick = () => {
    keep('veselka-look', b.dataset.look);
    lookText();
  };
lookText();
$('lookt').textContent = tr('Які будуть малюнки?', 'Which pictures?');
$('lookx').textContent = tr('Готово', 'Done');
$('printb').textContent = tr('Аркуші для друку', 'Sheets to print');
$('printb').onclick = () => (location.href = 'print/');
$('lookb').onclick = () => $('look').showModal();
$('lookx').onclick = () => $('look').close();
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
  $('abouta').textContent = tr('Про ігри: запитання й відповіді', 'About the games: questions and answers');
  $('appt').hidden = !apple || installed();
  $('appt').textContent = tr(
    'Щоб ігри були на екрані телефона, а успіхи не зникли: «Поділитися», далі «На початковий екран». Без цього Safari може стерти збережене після тижня без гри.',
    'To keep the games and the progress on your phone: Share, then Add to Home Screen. Otherwise Safari may erase saves after a week without playing.',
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
[
  ['Дитина', 'The child'],
  ['Звук і голос', 'Sound and voice'],
  ['Телефон і телевізор', 'Phone and TV'],
  ['Про ігри', 'About the games'],
  ['Спокій і підказки', 'Calm and visual help'],
].forEach((t, i) => ($('set').querySelectorAll('summary')[i].textContent = tr(...t)));
grownUps(() => {
  for (const f of [kidText, voiceText, report, limitText, soundText, musicText, calmText, aloudText, recText, fileText, appText])
    f();
  $('fs').textContent = $('ups').textContent = '';
  $('set').showModal();
});
// назад із гри: показуємо свіжий поступ
addEventListener('pageshow', (e) => e.persisted && location.reload());
