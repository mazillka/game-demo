/* Перебіг рівнів: титул, картка з проханням, гра, радість, картка «дякую».
   Гра з LEVELS.endless(n) має ще й безкінечний режим: n-те завдання живе під ключем 'free', поза списком рівнів, і наліпок не дає.
   Гра має LEVELS ({name, ask, end}), start(i), play(dt), place(), scene(), portrait(i, done), REST і наприкінці кличе levels('ключ'). */
let mode = 'title', // title, card, play, joy
  /** @type {any} номер рівня або 'free' */
  lv = 0,
  T = 0,
  tm = 0,
  idle = 0, // скільки секунд дитина нічого не робить
  KEY = '';
const save = { done: [], skill: 0, clean: 0 }; // skill: −1 легше, 1 важче; clean: скільки рівнів поспіль без помилок
let slips = 0; // помилки за весь рівень
// скільки варіантів показати: менше, якщо дитині важко, і більше, якщо легко
const amount = (n, min = 2) => Math.max(min, n + save.skill);
function weigh() {
  save.clean = slips ? 0 : save.clean + 1;
  if (slips > 3 || save.clean > 1) {
    save.skill = Math.max(-1, Math.min(1, save.skill + (slips ? -1 : 1)));
    save.clean = 0;
  }
}

function resize() {
  W = innerWidth;
  H = innerHeight;
  titleFit();
  DPR = Math.min(2, devicePixelRatio || 1);
  cv.width = W * DPR;
  cv.height = H * DPR;
  C = Math.min(W / 9, H / 13);
  place();
}
function home() {
  mode = 'title';
  bits = [];
  hush();
  $('title').hidden = false;
  $('home').hidden = true;
  picker(LEVELS, save.done, begin);
  if (LEVELS.endless) moreButton();
  resize();
}
let lap = 0; // котре завдання безкінечного режиму
function moreButton() {
  const b = $('more') ?? document.createElement('button');
  b.id = 'more';
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12C9 7 3 7 3 12s6 5 9 0 9-5 9 0-6 5-9 0Z"/></svg>';
  b.setAttribute('aria-label', tr('Без кінця', 'Endless'));
  b.onclick = () => {
    LEVELS.free = LEVELS.endless((lap = 0));
    begin('free');
  };
  $('play').after(b);
}
// наступне завдання одразу, без картки; чи не скінчився час гри, перевіряємо й тут
function another() {
  LEVELS.free = LEVELS.endless(++lap);
  slips = 0; // кожне завдання рахує свої помилки
  if (asleep()) return begin('free');
  start('free');
  mode = 'play';
  idle = tm = 0;
  resize();
}
function begin(i) {
  if (asleep()) {
    home();
    return card(
      tr(...REST),
      tr('На сьогодні досить. Приходь завтра!', 'That is enough for today. Come back tomorrow!'),
      tr('На добраніч', 'Good night'),
      home,
      tr('На початок', 'Home'),
      home,
      () => portrait(0, true),
    );
  }
  lv = i;
  mode = 'card';
  bits = [];
  $('title').hidden = true;
  $('home').hidden = false;
  if (history.state != 'dig') history.pushState('dig', '');
  slips = 0;
  start(i);
  resize();
  const L = LEVELS[i];
  card(
    tr(...L.name),
    tr(...L.ask),
    tr('Починаймо!', 'Let’s start!'),
    () => {
      mode = 'play';
      idle = tm = 0;
      cv.focus({ preventScroll: true });
    },
    tr('На початок', 'Home'),
    leave,
    () => portrait(i, false),
  );
}
// quiet: гра сама щойно зіграла останню ноту
function win(quiet) {
  mode = 'joy';
  tm = 0;
  if (lv != 'free') mark(save.done, lv);
  weigh();
  keep(KEY, JSON.stringify(save));
  if (!quiet) tune([523, 659, 784, 1047, 784, 1047], 0.13);
}
function finished() {
  mode = 'card';
  ending(tr('Дякуємо!', 'Thank you!'), tr(...LEVELS[lv].end) + prize(), LEVELS.length, tr('На початок', 'Home'), () =>
    portrait(lv, true),
  );
}
function step(dt) {
  T += dt;
  tm += dt;
  confetti(dt);
  if (mode == 'play') {
    tick(dt);
    if (remind) idle += save.skill < 0 ? dt * 1.6 : dt; // кому важко, тому рука підкаже раніше
    play(dt);
  }
  if (mode == 'joy') {
    if (Math.random() < dt * 9)
      burst(Math.random() * W, H * 0.4 * Math.random(), 8, ['#ffd23f', '#ff6f91', '#6fb6ff', '#58b56c']);
    if (lv == 'free' && tm > 1.6) another();
    else if (tm > 2.8) finished();
  }
}
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.lineCap = g.lineJoin = 'round';
  scene();
  confettiDraw();
}
// ряд великих кнопок унизу: n кружечків радіуса r
function tray(n) {
  const wide = W > H,
    r = Math.min((W - 24) / n / 2.2, H * (wide ? 0.13 : 0.085), 62 * U);
  return Array.from({ length: n }, (_, i) => ({ x: W / 2 + (i - (n - 1) / 2) * r * 2.2, y: H - r * 1.25, r }));
}
const button = (p, on, f, s = 1) => {
  E(p.x, p.y + p.r * 0.07, p.r, p.r, '#0002');
  E(p.x, p.y, p.r, p.r, on ? '#ffd23f' : '#fff8ea');
  if (on) E(p.x, p.y, p.r * 0.88, p.r * 0.88, '#fff8ea');
  at(p.x, p.y, (p.r / 50) * s, f);
};
const near = (list, e, k = 1.12) => list.findIndex((p) => Math.hypot(p.x - e.clientX, p.y - e.clientY) < p.r * k);
const shuffled = (a) =>
  a
    .map((v) => [Math.random(), v])
    .sort((a, b) => a[0] - b[0])
    .map((v) => v[1]);
// нерухомий малюнок: малюємо один раз, далі копіюємо, доки не зміниться ключ або розмір
let stillKey, stillPic;
function still(key, x, y, w, h, f, zoom = 1) {
  const q = DPR * zoom, // zoom: у скільки разів збільшене поле, у якому малюємо
    k = [key, x, y, w, h, q].join();
  if (k != stillKey) {
    const screen = g;
    stillPic ??= document.createElement('canvas');
    stillPic.width = Math.ceil(w * q);
    stillPic.height = Math.ceil(h * q);
    g = stillPic.getContext('2d');
    g.setTransform(q, 0, 0, q, -x * q, -y * q);
    g.lineCap = g.lineJoin = 'round';
    f();
    g = screen;
    stillKey = k;
  }
  g.drawImage(stillPic, x, y, stillPic.width / q, stillPic.height / q);
}
// титул гри, де теми вибирають картинками: малюнки віялом між назвою і кнопками, якщо є місце
function fan(list) {
  const y = document.querySelector('h1').getBoundingClientRect().bottom,
    h = $('low').getBoundingClientRect().top - y;
  if (W > H || h < 110 * U) return;
  const s = Math.min(h / 240, W / 330);
  still('fan', 0, y, W, h, () =>
    list.forEach((i, j) =>
      at(
        W / 2 + (j - (list.length - 1) / 2) * 62 * s,
        y + h / 2,
        s * (list.length > 1 ? 0.8 : 1),
        () => at(-150, -100, 1, () => portrait(i, true)),
        (j - (list.length - 1) / 2) * 0.16,
      ),
    ),
  );
}
// перетягування: grab(x, y) дає річ під пальцем, drop(річ) вирішує, що далі
let held = null;
function dragging(grab, drop) {
  let id = -1,
    dx = 0,
    dy = 0;
  cv.addEventListener('pointerdown', (e) => {
    if (mode != 'play' || held || !(held = grab(e.clientX, e.clientY))) return;
    id = e.pointerId;
    dx = held.x - e.clientX;
    dy = held.y - e.clientY;
    idle = 0;
    tone(420, 0.08, 'sine', 0.06, 520);
  });
  addEventListener('pointermove', (e) => {
    if (!held || e.pointerId != id) return;
    held.x = e.clientX + dx;
    held.y = e.clientY + dy;
    idle = 0;
  });
  const end = (e) => {
    if (!held || e.pointerId != id) return;
    const p = held;
    held = null;
    if (mode == 'play' && e.type == 'pointerup') drop(p);
  };
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
}
// без миші: пробіл або Enter робить наступну потрібну дію
function keys(f) {
  addEventListener('keydown', (e) => {
    if (!/^( |Enter)$/.test(e.key) || e.target != cv || e.repeat) return;
    e.preventDefault();
    if (mode == 'play') f();
  });
}
function levels(key) {
  KEY = key;
  const old = json(key);
  save.done = numbers(old?.done, LEVELS.length);
  save.skill = [-1, 1].includes(old?.skill) ? old.skill : 0;
  cv.setAttribute('role', 'application');
  window.level = {
    LEVELS,
    save,
    step,
    draw,
    begin,
    get s() {
      return { mode, lv, W, H, ...look() };
    },
  };
  run();
}
