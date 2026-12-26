/* Спільне для головної сторінки й нових ігор: збереження, мова, звук, голос, час гри, розмір кнопок */
const $ = (i) => document.getElementById(i);
// довге натискання на плитку чи картинку не відкриває меню браузера, а плитку не тягнуть мишкою
for (const type of ['contextmenu', 'dragstart']) addEventListener(type, (e) => e.preventDefault());
// у телефоні може гратися кілька дітей. Перша має давні ключі, у решти перед ключем номер; налаштування дорослих спільні
const kidCount = () => Math.max(1, Math.min(4, read('veselka-kids') | 0)),
  shared = /^veselka-(lang|mute|aloud|voice|music|limit|tab|tv|look|kids?)$/,
  own = (k) => (shared.test(k) || !kid ? k : `${kid}/${k}`);
let kid = 0;
const read = (k) => {
  try {
    return localStorage.getItem(own(k));
  } catch {
    return null;
  }
};
const keep = (k, v) => {
  try {
    localStorage.setItem(own(k), v);
  } catch {}
};
const forget = (k) => {
  try {
    localStorage.removeItem(own(k));
  } catch {}
};
const json = (k) => {
  try {
    return JSON.parse(read(k));
  } catch {
    return null;
  }
};

kid = Math.max(0, Math.min(kidCount() - 1, read('veselka-kid') | 0));

/* ---------- спокій: дітям, яким забагато руху, звуків чи нагадувань; для кожної дитини своє ---------- */
let quiet = read('veselka-calm') == '1', // без конфеті, гойдання та звуку помилки, усе вдвічі тихіше
  remind = read('veselka-remind') != '0'; // чи підказувати, коли дитина просто думає
const quietly = () => document.documentElement.classList.toggle('quiet', quiet);
quietly();

/* ---------- з «Кицею Веселкою» спільні: мова, звук, читання вголос, час гри на день ---------- */
const eng = read('veselka-lang') == 'en',
  tr = (uk, en) => (eng ? en : uk);
let aloud = read('veselka-aloud') != '0', // малюк ще не читає, тож усе читаємо вголос, доки дорослі не вимкнуть
  limit = +read('veselka-limit') || 0,
  mute = read('veselka-mute') == '1',
  AC;
function audio() {
  try {
    AC ??= new AudioContext();
    AC.resume();
    return AC;
  } catch {}
}
function tone(f, t = 0.14, type = 'triangle', v = 0.1, to = f, when = 0) {
  if (mute) return;
  try {
    audio();
    const n = AC.currentTime + when,
      o = AC.createOscillator(),
      a = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, n);
    o.frequency.exponentialRampToValueAtTime(to, n + t);
    a.gain.setValueAtTime(quiet ? v / 2 : v, n);
    a.gain.exponentialRampToValueAtTime(0.001, n + t);
    o.connect(a).connect(AC.destination);
    o.start(n);
    o.stop(n + t);
  } catch {}
}
/* iPhone дозволяє звук лише після дотику й лише тому програвачу, який тоді вже звучав. Тому програвач один на всі речення
   й записи, а перший справжній дотик відмикає його тишею або тим, що саме чекає. Після дзвінка так само оживають і ноти */
let player = null,
  opened = false;
const playerOf = (src) => {
  player ??= new Audio();
  player.src = src;
  return player;
};
const unlock = (e) => {
  if (!e.isTrusted || mute) return;
  if (AC?.state != 'running') audio();
  if (opened) return;
  opened = true;
  (talk || clip || playerOf(SILENCE())).play().catch(() => {});
};
// 50 мс тиші: заголовок wav і 400 однакових відліків
const SILENCE = () =>
  'data:audio/wav;base64,' + btoa(atob('UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAAA=') + '\x80'.repeat(400));
for (const type of ['touchend', 'click']) addEventListener(type, unlock, true);
// взято не те
const nope = () => quiet || tone(230, 0.16, 'sine', 0.08, 180);
const tune = (a, d = 0.12) => a.forEach((f, i) => tone(f, 0.3, 'sine', 0.13, f, i * d));
/** @type {{ i: number, part: () => number, done?: boolean } | null} що зараз читають: номер речення, яка його частина прозвучала, чи все */
let sounding = null;
const hush = () => {
  sayNo++;
  sounding = null;
  window.speechSynthesis?.cancel();
  if (talk) talk.onended = talk.onerror = null;
  talk?.pause();
  talk = null;
  stopClip();
};
// голосів однієї мови буває кілька: беремо найживіший; лише встановлені на телефоні, бо онлайнові надсилали б текст у мережу
const lively = (v) =>
  /premium|преміум/i.test(v.name)
    ? 3
    : /enhanced|natural|neural|покращ|розшир/i.test(v.name)
      ? 2
      : /compact|espeak|eloquence/i.test(v.name + v.voiceURI)
        ? 0
        : 1;
const voice = () =>
  window.speechSynthesis
    ?.getVoices()
    .filter((v) => v.localService && (eng ? /^en/i : /^uk/i).test(v.lang))
    .sort((a, b) => lively(b) - lively(a))[0];
/* Записані голоси: voice/<ім'я>/<частина>.bin, siren українською, heart англійською. Кожна гра має свою частину; shared — спільні фрази, names — назви карток. Гра
   одразу бере лише свої частини, решта завантажується тихо, щоб усе звучало й без інтернету. На початку файлу чотири байти
   довжини, далі { речення: [звідки, скільки] } і самі mp3. */
const VOICE = '?9'; // після перезапису голосів збільшити
let who = read('veselka-voice') == 'phone' ? 'phone' : 'recorded', // голос самого телефона чи записаний
  pack = null, // { речення: звук }
  jobs = [], // завантаження, що тривають, одне за одним
  sayNo = 0,
  talk = null;
const VOICE_DIR = `${eng ? 'heart' : 'siren'}/`; // папка записаного голосу цієї мови
async function voicePart(name) {
  const url = new URL(`voice/${VOICE_DIR}${name}.bin`, document.querySelector('[rel=manifest]').href).href,
    box = await self.caches?.open('veselka-voice').catch(() => null);
  let r = await box?.match(url + VOICE);
  if (r) return r;
  r = await fetch(url + VOICE);
  if (!r.ok) throw Error(r.status);
  await box?.put(url + VOICE, r.clone()).catch(() => {}); // немає місця: звучатиме й так, лише не без інтернету
  return r;
}
async function loadPack(parts) {
  const got = {};
  await Promise.all(
    parts.map(async (name) => {
      const all = await (await voicePart(name)).blob(),
        n = new DataView(await all.slice(0, 4).arrayBuffer()).getUint32(0),
        list = JSON.parse(await all.slice(4, 4 + n).text());
      for (const s in list) got[s] = all.slice(4 + n + list[s][0], 4 + n + list[s][0] + list[s][1], 'audio/mpeg');
    }),
  );
  pack = { ...pack, ...got };
}
function moreVoice(...parts) {
  const job = (jobs.at(-1) ?? Promise.resolve())
    .then(() => loadPack(parts))
    .catch(() => {})
    .then(() => void jobs.shift());
  jobs.push(job);
  return job;
}
// одразу лише те, що звучить із перших секунд; запитання карток і фрази уроків ідуть слідом
function startVoice() {
  const here = location.pathname.split('/').at(-2);
  pack = null;
  moreVoice(
    ...[
      'shared',
      (STAGES[here] || /plan|talk|bubble/.test(here)) && here,
      /cards|ark|album|sorter|words|ears/.test(here) && 'names',
    ].filter(Boolean),
  );
  if (here == 'cards') moreVoice('quiz');
  if (here == 'words') moreVoice('letters');
  return jobs.at(-1);
}
const voiceParts = () => ['shared', 'names', 'quiz', 'letters', 'learn', ...Object.keys(STAGES)];
// яка частка голосу вже лежить у телефоні, від 0 до 1
const voiceHere = async () => {
  const box = await caches.open('veselka-voice'),
    here = (await box.keys()).map((r) => r.url).filter((u) => u.includes('/' + VOICE_DIR) && u.endsWith(VOICE));
  return Math.min(1, here.length / voiceParts().length);
};
// решта частин: не за мобільний інтернет і не тоді, коли телефон заощаджує трафік
async function restOfVoice() {
  const net = navigator.connection;
  if (parent != self || net?.saveData || net?.type == 'cellular') return;
  const box = await caches.open('veselka-voice');
  for (const r of await box.keys()) if (!r.url.includes('/' + VOICE_DIR) || !r.url.endsWith(VOICE)) await box.delete(r); // старе або іншою мовою
  for (const name of voiceParts()) {
    await voicePart(name);
    dispatchEvent(new Event('voicepart'));
  }
}
// речення тексту в тому вигляді, в якому вони записані в голосі
const sentences = (text) =>
  (String(text).match(/[^.!?…]+[.!?…]*[»”")]*/g) || [])
    .map((s) =>
      s
        .trim()
        .replace(/([^.!?…])\.$/, '$1')
        .replace(/([!?…])\.$/, '$1'),
    )
    .filter(Boolean);
// asked: дитина сама натиснула «послухати», тож читаємо й тоді, коли читання вголос вимкнене
function say(text, asked) {
  hush();
  if (!(aloud || asked) || mute) return;
  const no = sayNo,
    turn = () => {
      if (no != sayNo) return;
      // ще не завантажилося саме це: чекаємо на наступну частину
      if (jobs[0] && !(who == 'phone' && voice()) && !sentences(text).every((s) => pack?.[s])) jobs[0].then(turn);
      else readOut(text);
    };
  turn();
}
function readOut(text) {
  const all = sentences(text),
    v = voice(),
    now = (sounding = { i: -1, part: () => (talk?.duration > 0 ? talk.currentTime / talk.duration : 0), done: false });
  if (pack && !(v && who == 'phone') && (!v || all.every((s) => pack[s]))) {
    const next = () => {
      if (!all.length) return (now.done = !(talk = null));
      now.i++;
      const p = pack?.[all.shift()];
      if (!p) return next();
      const u = URL.createObjectURL(p);
      talk = playerOf(u);
      talk.onended = talk.onerror = () => {
        URL.revokeObjectURL(u);
        next();
      };
      talk.play().catch(() => {});
    };
    return next();
  }
  if (!v) return;
  // кожне речення окремо: так чути паузи й питальну інтонацію, і Chrome не обриває довгий текст
  for (const [i, s] of all.entries()) {
    const u = new SpeechSynthesisUtterance(/[.!?…»]$/.test(s) ? s : s + '.');
    u.voice = v;
    u.lang = v.lang;
    u.rate = 0.92;
    let c = 0;
    u.onstart = () => ((now.i = i), (now.part = () => c));
    u.onboundary = (e) => (c = (e.charIndex + 0.5) / s.length);
    u.onend = () => (now.done = i == all.length - 1);
    speechSynthesis.speak(u);
  }
}
const today = () => new Date().toDateString();
let played = json('veselka-played');
if (!(played?.d && played.s >= 0)) played = { d: '', s: 0 };
/* ---------- режим телевізора: екран телефона транслюють, тож гра йде боком, на весь екран, і екран не гасне ---------- */
let bigScreen = read('veselka-tv') == '1',
  awake = null;
async function spread() {
  if (!bigScreen) return;
  if (!awake || awake.released) awake = await navigator.wakeLock?.request('screen').catch(() => null);
}
// на весь екран браузер пускає лише після дотику, а кожна гра це нова сторінка
addEventListener('pointerup', () => {
  if (!bigScreen) return;
  spread();
  if (document.fullscreenElement) return;
  document.documentElement
    .requestFullscreen?.({ navigationUI: 'hide' })
    .then(() => screen.orientation?.lock?.('landscape'))
    .catch(() => {}); // де цього немає, гра йде, як звичайно
});
document.addEventListener('visibilitychange', () => document.hidden || spread());

const asleep = () => limit > 0 && played.d == today() && played.s >= limit * 60;
function tick(dt) {
  const o = played.s,
    left = limit * 60 - 120;
  if (played.d != today()) played = { d: today(), s: 0 };
  played.s += dt;
  if (((o / 5) | 0) != ((played.s / 5) | 0)) keep('veselka-played', JSON.stringify(played));
  // гра не обривається раптово: за дві хвилини кажемо й ставимо пісочний годинник
  if (!limit || played.s < left || $('soon')) return;
  document.body.insertAdjacentHTML('beforeend', '<i id="soon" aria-hidden="true">⏳</i>');
  say(tr('Ще дві хвилини гри, а потім відпочинок.', 'Two more minutes of play, and then a rest.'));
}

// як літеру називають уголос: саме «В» голос прочитав би, як прийменник
const NAMES = Object.fromEntries(
  'Б бе,В ве,Г ге,Ґ ґе,Д де,Ж же,З зе,Й йот,К ка,Л ел,М ем,Н ен,П пе,Р ер,С ес,Т те,Ф еф,Х ха,Ц це,Ч че,Ш ша,Щ ща'
    .split(',')
    .map((s) => s.split(' ')),
);
/* ---------- альбом наліпок: кожен уперше пройдений рівень будь-якої гри дає одну наліпку ---------- */
// скільки рівнів у грі; збереження самі знають, що пройдено, тож окремого запису альбом не має
const STAGES = {
  zoryk: 8,
  garage: 24,
  rainbow: 8,
  tales: 6,
  cards: 17,
  puzzle: 8,
  tidy: 7,
  dress: 8,
  wash: 7,
  choir: 8,
  stars: 8,
  umbrella: 7,
  paint: 7,
  order: 8,
  hide: 7,
  nanny: 7,
  flower: 7,
  rocket: 8,
  garland: 7,
  ark: 8,
  bible: 8,
  deeds: 8,
  piano: 8,
  sorter: 8,
  words: 8,
  trace: 8,
  sums: 8,
  fishing: 8,
  clock: 8,
  ears: 8,
};
const TITLES = {
  zoryk: ['Зорик-копач', 'Zoryk the Digger'],
  garage: ['Гараж Гайки', 'Nutty’s Garage'],
  rainbow: ['Веселкові рятівники', 'Rainbow Rescuers'],
  sorter: ['Сортер', 'The Sorter'],
  piano: ['Піаніно', 'The Piano'],
  ark: ['Ноїв ковчег', 'Noah’s Ark'],
  bible: ['Біблійні історії', 'Bible Stories'],
  deeds: ['Біблійні ігри', 'Bible Games'],
  tales: ['Казки Зорика', 'Zoryk’s Tales'],
  cards: ['Картки', 'Picture Cards'],
  puzzle: ['Пазл', 'Jigsaw'],
  tidy: ['Чиста кімната', 'The Tidy Room'],
  dress: ['Одягни звірят', 'Dress the Animals'],
  wash: ['Лазня Бульки', 'Bubbles’ Bathhouse'],
  choir: ['Жаб’ячий хор', 'Frog Choir'],
  stars: ['Зоряний світлячок', 'Star Firefly'],
  umbrella: ['Дивопарасолька', 'The Wonder Umbrella'],
  paint: ['Лісовий маляр', 'The Forest Painter'],
  order: ['Що за чим?', 'What Comes Next?'],
  hide: ['Хованки', 'Hide and Seek'],
  nanny: ['Няня для пташеняти', 'The Chick’s Nanny'],
  flower: ['Ліки для мишки', 'Medicine for the Mouse'],
  rocket: ['Ракета на старт', 'Ready for Lift-off'],
  garland: ['Святкова гірлянда', 'The Party Garland'],
  words: ['Букви тікають', 'Runaway Letters'],
  trace: ['Доріжки', 'Little Paths'],
  sums: ['Додай і забери', 'Add and Take'],
  fishing: ['Риболовля', 'Gone Fishing'],
  clock: ['День Бульки', 'Bubbles’ Day'],
  ears: ['Вушка на маківці', 'Listening Ears'],
  bubble: ['Тихі бульбашки', 'Quiet Bubbles'], // рівнів тут немає, тож і наліпок теж
};
const passed = (k) => new Set([].concat(json(k)?.done ?? []).filter((i) => Number.isInteger(i) && i >= 0 && i < STAGES[k])).size,
  STICKERS = Object.values(STAGES).reduce((a, b) => a + b),
  earned = () =>
    Math.min(
      STICKERS,
      Object.keys(STAGES).reduce((n, k) => n + passed(k), 0),
    );
let fresh = false; // рівень щойно пройдено вперше
const mark = (list, i) => list.includes(i) || ((fresh = earned() < STICKERS), list.push(i)),
  prize = () => {
    const p = fresh ? tr(' А в альбомі нова наліпка!', ' And there is a new sticker in the album!') : '';
    fresh = false;
    return p;
  };

/* ---------- тиха музика: складається сама з м'яких нот, доки сторінка відкрита; типово вимкнена ---------- */
let music = read('veselka-music') == '1',
  hum = 4; // нота мелодії
const CHORDS = [
    [0, 4, 7],
    [-3, 0, 4],
    [-7, 0, 5],
    [-5, 2, 7],
  ],
  NOTES = [0, 2, 4, 7, 9, 12, 14, 16];
// нота піаніно: удар, що згасає, і тихіші обертони; n рахуємо півтонами від «до»
function piano(n, when, v) {
  [1, 2, 3].forEach((k, i) => {
    const o = AC.createOscillator(),
      a = AC.createGain(),
      len = 1.8 / k;
    o.type = i ? 'sine' : 'triangle';
    o.frequency.value = 262 * 2 ** (n / 12) * k;
    a.gain.setValueAtTime(0.0001, when);
    a.gain.linearRampToValueAtTime(v / (1 + i * 3), when + 0.008);
    a.gain.exponentialRampToValueAtTime(0.0001, when + len);
    o.connect(a).connect(AC.destination);
    o.start(when);
    o.stop(when + len);
  });
}
let barNo = 0;
function bar() {
  if (!music || mute || document.hidden || AC?.state != 'running' || window.speechSynthesis?.speaking || talk || clip) return;
  const t = AC.currentTime + 0.1;
  for (const n of CHORDS[(barNo++ >> 1) % 4]) piano(n - 12, t, 0.018);
  for (let i = 0; i < 4; i++) {
    if (Math.random() < 0.35) continue;
    hum = Math.max(0, Math.min(NOTES.length - 1, hum + Math.round(Math.random() * 4 - 2)));
    piano(NOTES[hum], t + i * 0.8, 0.022);
  }
}
// у хорі й за піаніно дитина слухає ноти, тож там музики немає
if ($('c') && !/\/(choir|piano)\//.test(location.pathname)) {
  setInterval(bar, 3200);
  addEventListener('pointerdown', () => music && !mute && audio()); // звук дозволено лише після дотику
}

/* ---------- записи рідного голосу ---------- */
let clip = null,
  after = null; // що зробити, коли запис скінчиться
function stopClip() {
  clip?.pause();
  clip = after = null;
}
// програє записи один за одним; false, якщо потрібного немає («Знайди» не обов’язкове)
function speak(...keys) {
  if (mute || keys.some((k) => k != 'find' && !clips[k])) return false;
  hush();
  keys = keys.filter((k) => clips[k]);
  const play = () => {
    const k = keys.shift();
    if (!k) {
      const f = after;
      clip = after = null;
      return f?.();
    }
    clip = playerOf(clips[k]);
    clip.onended = clip.onerror = play;
    clip.play().catch(() => {});
  };
  play();
  return true;
}

/* ---------- планшети й режим «Версія для ПК» на телефоні: сторінка там удвічі ширша, тож кнопки ростуть разом із грою ---------- */
let U = 1;
function fitUI() {
  U = matchMedia('(pointer:coarse)').matches ? Math.max(1, Math.min(innerWidth / 400, innerHeight / 620)) : 1;
  for (const e of document.querySelectorAll('body > :not(canvas, script)')) e.style.zoom = U;
}
addEventListener('resize', fitUI);
fitUI();

/* ---------- застосунок: копія ігор для роботи без інтернету, хоч із якої сторінки почали ---------- */
const installed = () => navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
if (!/^(localhost|127\.)/.test(location.hostname))
  navigator.serviceWorker?.register(new URL('sw.js', document.querySelector('[rel=manifest]').href)).catch(() => {});
// у встановлених іграх просимо телефон не стирати збережене, коли бракує місця
if (installed()) navigator.storage?.persist?.().catch(() => {});
startVoice();
addEventListener('load', () => setTimeout(() => restOfVoice().catch(() => {}), 6000));
