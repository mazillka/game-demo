/* Перебіг рівнів: титул, картка з проханням, гра, радість, картка «дякую».
   Гра має LEVELS ({name, ask, end}), start(i), play(dt), place(), scene(), portrait(i, done), REST і наприкінці кличе levels('ключ'). */
let mode = 'title', // title, card, play, joy
  lv = 0,
  T = 0,
  tm = 0,
  idle = 0, // скільки секунд дитина нічого не робить
  KEY = '';
const save = { done: [] };

function resize() {
  W = innerWidth;
  H = innerHeight;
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
function win() {
  mode = 'joy';
  tm = 0;
  if (!save.done.includes(lv)) save.done.push(lv);
  keep(KEY, JSON.stringify(save));
  tune([523, 659, 784, 1047, 784, 1047], 0.13);
}
function finished() {
  mode = 'card';
  const last = lv == LEVELS.length - 1;
  card(
    tr('Дякуємо!', 'Thank you!'),
    tr(...LEVELS[lv].end),
    last ? tr('На початок', 'Home') : tr('Далі', 'Next'),
    last ? leave : () => begin(lv + 1),
    last ? tr('Ще раз', 'Play again') : tr('На початок', 'Home'),
    last ? () => begin(lv) : leave,
    () => portrait(lv, true),
  );
}
function step(dt) {
  T += dt;
  tm += dt;
  confetti(dt);
  if (mode == 'play') {
    tick(dt);
    idle += dt;
    play(dt);
  }
  if (mode == 'joy') {
    if (Math.random() < dt * 9)
      burst(Math.random() * W, H * 0.4 * Math.random(), 8, ['#ffd23f', '#ff6f91', '#6fb6ff', '#58b56c']);
    if (tm > 2.8) finished();
  }
}
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.lineCap = g.lineJoin = 'round';
  scene();
  confettiDraw();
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
  save.done = numbers(json(key)?.done, LEVELS.length);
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
