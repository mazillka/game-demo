/* Спільне для головної сторінки й нових ігор: збереження, мова, звук, голос, час гри, розмір кнопок */
const $ = (i) => document.getElementById(i);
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
let aloud = read('veselka-aloud') == '1',
  limit = +read('veselka-limit') || 0,
  mute = read('veselka-mute') == '1',
  AC;
function tone(f, t = 0.14, type = 'triangle', v = 0.1, to = f, when = 0) {
  if (mute) return;
  try {
    AC ??= new (window.AudioContext || webkitAudioContext)();
    AC.resume();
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
  window.speechSynthesis?.cancel();
  stopClip();
};
const voice = () => window.speechSynthesis?.getVoices().find((v) => v.localService && (eng ? /^en/i : /^uk/i).test(v.lang));
// asked: дитина сама натиснула «послухати», тож читаємо й тоді, коли читання вголос вимкнене
function say(text, asked) {
  hush();
  const v = (aloud || asked) && !mute && voice();
  if (!v) return;
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v;
  u.lang = v.lang;
  u.rate = 0.9;
  speechSynthesis.speak(u);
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
