/* Спільне для «Зорика-копача» й «Гаража Гайки». Кожна гра сама має функції home(), step(dt), draw() і resize(). */
const $ = (i) => document.getElementById(i),
  cv = $('c'),
  TAU = Math.PI * 2,
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let g = cv.getContext('2d', { alpha: false }),
  bits = []; // папірці, що розлітаються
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
  tr = (uk, en) => (eng ? en : uk),
  aloud = read('veselka-aloud') == '1',
  limit = +read('veselka-limit') || 0;
let mute = read('veselka-mute') == '1',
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
function say(text) {
  hush();
  const v =
    aloud && !mute && window.speechSynthesis?.getVoices().find((v) => v.localService && (eng ? /^en/i : /^uk/i).test(v.lang));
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

/* ---------- малювання: паперова аплікація ---------- */
let W, H, C, DPR; // C: одиниця розміру, від неї рахують усе інше
function burst(x, y, n, colors) {
  for (let i = 0; i < (calm ? n >> 2 : n); i++) {
    const a = Math.random() * TAU,
      v = C * (1 + Math.random() * 3);
    bits.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - C * 2,
      l: 0.6 + Math.random() * 0.5,
      c: colors[i % colors.length],
    });
  }
}
function confetti(dt) {
  bits = bits.filter((b) => {
    b.l -= dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vy += C * 14 * dt;
    return b.l > 0;
  });
}
function confettiDraw() {
  for (const b of bits) {
    g.globalAlpha = Math.min(1, b.l * 2);
    E(b.x, b.y, C * 0.07, C * 0.07, b.c);
  }
  g.globalAlpha = 1;
}
const INK = '#2f2a4a';
function E(x, y, rx, ry, c, r = 0) {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, rx, ry, r, 0, TAU);
  g.fill();
}
function P(d, fill, line, w = 5) {
  const p = shape(d);
  if (fill) {
    g.fillStyle = fill;
    g.fill(p);
  }
  if (line) {
    g.strokeStyle = line;
    g.lineWidth = w;
    g.stroke(p);
  }
}
function at(x, y, s, f, r = 0, flip = 1) {
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(s * flip, s);
  g.lineCap = g.lineJoin = 'round';
  f();
  g.restore();
}
const eye = (x, y, r = 5) => {
  E(x, y, r, r * 1.15, INK);
  E(x + r * 0.3, y - r * 0.4, r * 0.35, r * 0.35, '#fff');
};
const rnd = (a) => () => ((a = (a * 16807) % 2147483647) - 1) / 2147483646;

/* ---------- вікна й кнопки ---------- */
let onOk = null,
  onAlt = null;
function card(title, text, ok, f, alt, fa, pic) {
  $('ct').textContent = title;
  $('cp').textContent = text;
  $('ok').textContent = ok;
  $('alt').textContent = alt;
  onOk = f;
  onAlt = fa;
  const old = g;
  g = $('pic').getContext('2d');
  g.clearRect(0, 0, 300, 200);
  pic();
  g = old;
  if (!$('card').open) $('card').showModal();
  $('ok').focus();
  say(`${title}. ${text}`);
}
const close = (f) => {
  hush();
  $('card').close();
  f();
};
$('ok').onclick = () => close(onOk);
$('alt').onclick = () => close(onAlt);
$('card').oncancel = (e) => {
  e.preventDefault();
  close(onAlt);
};
// кнопка «Назад» на телефоні повертає до саду, а не виходить із гри
const leave = () => (history.state == 'dig' ? history.back() : home());
addEventListener('popstate', () => {
  if ($('card').open) $('card').close();
  home();
});
$('home').onclick = leave;
const wave = () => {
  $('wave').style.display = mute ? 'none' : '';
  $('snd').setAttribute('aria-pressed', !mute);
};
$('snd').onclick = () => {
  mute = !mute;
  hush();
  keep('veselka-mute', +mute);
  wave();
};

wave();

/* ---------- перший екран ---------- */
const numbers = (a, n) => (Array.isArray(a) ? [...new Set(a)].filter((i) => Number.isInteger(i) && i >= 0 && i < n) : []);
// новачок бачить лише «Грати»; далі з'являються кружечки з рівнями
function picker(levels, done, begin, extra = () => '') {
  const n = levels.findIndex((_, i) => !done.includes(i)),
    any = done.length > 0;
  $('play').textContent = n < 0 ? tr('Грати ще', 'Play again') : any ? tr('Далі', 'Next') : tr('Грати', 'Play');
  $('play').onclick = () => begin(n < 0 ? 0 : n);
  $('pick').hidden = !any;
  $('pick').replaceChildren(
    ...levels.map((L, i) => {
      const b = document.createElement('button');
      b.textContent = i + 1;
      b.disabled = i > 0 && !done.includes(i - 1) && !done.includes(i);
      b.className = done.includes(i) ? 'done' : '';
      b.setAttribute('aria-label', `${i + 1}. ${tr(...L.name)}${extra(L, i)}`);
      b.onclick = () => begin(i);
      return b;
    }),
  );
}
function titled(uk, en) {
  document.documentElement.lang = tr('uk', 'en');
  document.title = document.querySelector('h1').textContent = tr(uk, en);
  for (const [i, uk, en] of [
    ['home', 'На початок', 'Home'],
    ['snd', 'Звук', 'Sound'],
    ['hub', 'Усі ігри', 'All games'],
  ])
    $(i)?.setAttribute('aria-label', tr(uk, en));
}
addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('visibilitychange', () => document.hidden && hush());
function run() {
  let last = 0;
  const loop = (n) => {
    const dt = Math.min(0.05, (n - last) / 1000 || 0);
    last = n;
    if (!document.hidden) {
      step(dt);
      draw();
    }
    requestAnimationFrame(loop);
  };
  addEventListener('resize', resize);
  home();
  requestAnimationFrame(loop);
}
