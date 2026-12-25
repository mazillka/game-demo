/* Спільне для головної сторінки й нових ігор: збереження, мова, звук, голос, час гри, розмір кнопок */
const $ = (i) => document.getElementById(i);
// довге натискання на плитку чи картинку не відкриває меню браузера, а плитку не тягнуть мишкою
for (const type of ['contextmenu', 'dragstart']) addEventListener(type, (e) => e.preventDefault());
const read = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const keep = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};
const json = (k) => {
  try {
    return JSON.parse(read(k));
  } catch {
    return null;
  }
};

/* ---------- з «Кицею Веселкою» спільні: мова, звук, читання вголос, час гри на день ---------- */
const eng = read('veselka-lang') == 'en',
  tr = (uk, en) => (eng ? en : uk);
let aloud = read('veselka-aloud') != '0', // малюк ще не читає, тож усе читаємо вголос, доки дорослі не вимкнуть
  limit = +read('veselka-limit') || 0,
  mute = read('veselka-mute') == '1',
  AC;
function audio() {
  try {
    AC ??= new (window.AudioContext || webkitAudioContext)();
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
    a.gain.setValueAtTime(v, n);
    a.gain.exponentialRampToValueAtTime(0.001, n + t);
    o.connect(a).connect(AC.destination);
    o.start(n);
    o.stop(n + t);
  } catch {}
}
const tune = (a, d = 0.12) => a.forEach((f, i) => tone(f, 0.3, 'sine', 0.13, f, i * d));
const hush = () => {
  sayNo++;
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
/* Записані голоси: voice/<ім'я>/<частина>.bin. Кожна гра має свою частину; shared — спільні фрази, names — назви карток. Гра
   одразу бере лише свої частини, решта завантажується тихо, щоб усе звучало й без інтернету. На початку файлу чотири байти
   довжини, далі { речення: [звідки, скільки] } і самі mp3. */
const VOICE = '?2'; // після перезапису голосів збільшити
let who = read('veselka-voice') || 'siren', // siren, boyd або phone: голос самого телефона
  pack = null, // { речення: звук }
  loading = null,
  sayNo = 0,
  talk = null;
const reads = () => !eng || !!voice();
const recorded = () => (who == 'boyd' ? 'boyd' : 'siren');
async function voicePart(name) {
  const url = new URL(`voice/${recorded()}/${name}.bin`, document.querySelector('[rel=manifest]').href).href,
    box = await self.caches?.open('veselka-voice').catch(() => null);
  let r = await box?.match(url + VOICE);
  if (r) return r;
  r = await fetch(url + VOICE);
  if (!r.ok) throw Error(r.status);
  await box?.put(url + VOICE, r.clone()).catch(() => {}); // немає місця: звучатиме й так, лише не без інтернету
  return r;
}
async function loadPack() {
  if (eng) return;
  const from = recorded(),
    here = location.pathname.split('/').at(-2),
    got = {};
  await Promise.all(
    ['shared', STAGES[here] && here, /cards|ark|album|sorter/.test(here) && 'names', /zoryk|garage/.test(here) && 'learn']
      .filter(Boolean)
      .map(async (name) => {
        const all = await (await voicePart(name)).blob(),
          n = new DataView(await all.slice(0, 4).arrayBuffer()).getUint32(0),
          list = JSON.parse(await all.slice(4, 4 + n).text());
        for (const s in list) got[s] = all.slice(4 + n + list[s][0], 4 + n + list[s][0] + list[s][1], 'audio/mpeg');
      }),
  );
  if (from == recorded()) pack = got;
}
function startVoice() {
  pack = null;
  return (loading = loadPack()
    .catch(() => {})
    .then(() => (loading = null)));
}
// решта частин: не за мобільний інтернет і не тоді, коли телефон заощаджує трафік
async function restOfVoice() {
  const net = navigator.connection;
  if (eng || parent != self || net?.saveData || net?.type == 'cellular') return;
  const box = await caches.open('veselka-voice');
  for (const r of await box.keys()) if (!r.url.endsWith(VOICE)) await box.delete(r);
  for (const name of ['shared', 'names', 'learn', ...Object.keys(STAGES)]) await voicePart(name);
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
  const no = sayNo;
  if (loading && !(who == 'phone' && voice())) loading.then(() => no == sayNo && readOut(text));
  else readOut(text);
}
function readOut(text) {
  const all = sentences(text),
    v = voice();
  if (pack && !(v && who == 'phone') && (!v || all.every((s) => pack[s]))) {
    const next = () => {
      const p = pack?.[all.shift()];
      if (!p) return all.length ? next() : (talk = null);
      const u = URL.createObjectURL(p);
      talk = new Audio(u);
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
  for (const s of all) {
    const u = new SpeechSynthesisUtterance(/[.!?…»]$/.test(s) ? s : s + '.');
    u.voice = v;
    u.lang = v.lang;
    u.rate = 0.92;
    speechSynthesis.speak(u);
  }
}
const today = () => new Date().toDateString();
let played = json('veselka-played');
if (!(played?.d && played.s >= 0)) played = { d: '', s: 0 };
const asleep = () => limit > 0 && played.d == today() && played.s >= limit * 60;
function tick(dt) {
  const o = played.s;
  if (played.d != today()) played = { d: today(), s: 0 };
  played.s += dt;
  if (((o / 5) | 0) != ((played.s / 5) | 0)) keep('veselka-played', JSON.stringify(played));
}

/* ---------- альбом наліпок: кожен уперше пройдений рівень будь-якої гри дає одну наліпку ---------- */
// скільки рівнів у грі; збереження самі знають, що пройдено, тож окремого запису альбом не має
const STAGES = {
  zoryk: 8,
  garage: 6,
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
  piano: 8,
  sorter: 8,
};
const passed = (k) => new Set([].concat(json(k)?.done ?? []).filter((i) => Number.isInteger(i) && i >= 0 && i < STAGES[k])).size,
  STICKERS = 104,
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
    clip = new Audio(clips[k]);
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
