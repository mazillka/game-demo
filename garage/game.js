/* Гараж Гайки: складаємо машинку з деталей, фарбуємо й веземо її другові. Програти не можна. */
/* ---------- стан ---------- */
let mode = 'title', // title, card, build, paint, choose, drive, joy
  lv = 0,
  T = 0,
  tm = 0,
  parts = [], // {k, x, y: де зараз, hx, hy: місце на полиці, slot}
  held = null,
  color = '',
  idle = 0,
  road = 0,
  hop = 0,
  up = 0,
  apples = [],
  sights = [], // що трапляється на безкінечній дорозі: {k, x, half, who, on}
  met = 0, // скільки їх уже було
  eaten = 0,
  free = false, // безкінечна дорога: без кількості яблук і без кінця
  shade = 0, // де їдемо: ціле число це місце з PLACES, дріб це перехід
  CXX,
  FLOOR,
  Z; // Z: масштаб машинки
const NEED = 5,
  save = { done: [], colors: {} };
{
  const p = json('garage');
  save.done = numbers(p?.done, CARS.length);
  for (const i of save.done) if (COLORS.includes(p?.colors?.[i])) save.colors[i] = p.colors[i];
}
const remember = () => keep('garage', JSON.stringify(save));
function resize() {
  W = innerWidth;
  H = innerHeight;
  titleFit();
  DPR = Math.min(2, devicePixelRatio || 1);
  cv.width = W * DPR;
  cv.height = H * DPR;
  C = Math.min(W / 9, H / 13);
  const wide = W > H;
  Z = wide ? Math.min(W / 900, H / 330) : Math.min(W / 410, H / 640);
  CXX = (wide ? W * 0.36 : W / 2) - (parts.some((p) => p.k == 'bucket') ? 18 * Z : 0);
  FLOOR = wide ? H * 0.88 : H * 0.55;
  shelf();
}
// деталі, що чекають: на телефоні внизу, на широкому екрані праворуч
function shelf() {
  const wide = W > H,
    cols = wide ? 2 : 3,
    x0 = wide ? W * 0.68 : 0,
    w = wide ? W * 0.32 : W,
    y0 = wide ? 70 * U : FLOOR + 40 * Z,
    h = H - y0 - (kind == 'cnt' && !wide ? 84 * U : 8),
    rows = Math.ceil(parts.length / cols);
  parts.forEach((p, i) => {
    p.hx = x0 + (w * ((i % cols) + 0.5)) / cols;
    p.hy = y0 + (h * (((i / cols) | 0) + 0.5)) / rows;
    if (!p.slot && p != held) [p.x, p.y] = [p.hx, p.hy];
  });
}
const spotOf = (s) => ({ x: CXX + s[1] * Z, y: FLOOR + s[2] * Z }),
  freeSlots = (k) => CARS[lv].slots.filter((s) => s[0] == k && !parts.some((p) => p.slot == s));

function drop(p) {
  held = null;
  if (kind) return loadUp(p);
  const s = freeSlots(p.k).find((s) => Math.hypot(spotOf(s).x - p.x, spotOf(s).y - p.y) < 62 * Z + 14);
  if (s) return fit(p, s);
  if (Math.hypot(p.x - p.hx, p.y - p.hy) > 40) nope();
}
function fit(p, s) {
  p.slot = s;
  idle = 0;
  const n = parts.filter((q) => q.slot).length,
    at = spotOf(s);
  tone(330 + n * 60, 0.12, 'square', 0.04);
  tune([523 + n * 40, 784 + n * 40], 0.09);
  burst(at.x, at.y, 12, [AMBER, '#fff8ea', '#ff6f91']);
  tell(tr(`Готово деталей: ${n} з ${parts.length}`, `Parts done: ${n} of ${parts.length}`));
  if (n < parts.length) return;
  mode = 'paint';
  tune([523, 659, 784, 1047]);
  cans();
  if (!free) return;
  $('cans').replaceChildren(); // фарбу вже обрали
  say(tr('Машинка готова. Поїхали!', 'The car is ready. Off we go!'));
}
function cans() {
  $('bar').hidden = false;
  $('bar').className = 'side'; // на широкому екрані праворуч, щоб не закривати машинку
  $('ride').textContent = tr('Поїхали!', 'Let’s go!');
  $('cans').replaceChildren(
    ...COLORS.map((c, i) => {
      const b = document.createElement('button');
      b.style.background = c;
      b.setAttribute(
        'aria-label',
        tr('Фарба: ', 'Paint: ') +
          [
            ['червона', 'red'],
            ['оранжева', 'orange'],
            ['жовта', 'yellow'],
            ['зелена', 'green'],
            ['синя', 'blue'],
            ['фіолетова', 'purple'],
            ['рожева', 'pink'],
          ][i][eng ? 1 : 0],
      );
      b.onclick = () => {
        color = c;
        tone(400 + i * 60, 0.2, 'sine', 0.1, 600 + i * 60);
        burst(CXX, FLOOR - 100 * Z, 16, [c]);
      };
      return b;
    }),
  );
  $('ride').focus({ preventScroll: true });
  if (!free) say(tr('Обери колір, і поїхали!', 'Pick a colour, and off we go!'));
}
$('ride').onclick = () => {
  if (kind) return counted();
  hush();
  $('bar').hidden = true;
  if (mode == 'choose') {
    $('cars').hidden = true;
    parts = scatter(lv);
    mode = 'build';
    idle = 0;
    resize();
    return cv.focus({ preventScroll: true });
  }
  mode = 'drive';
  tm = road = hop = up = eaten = shade = 0;
  apples = [];
  sights = [];
  met = 0;
  cv.focus({ preventScroll: true });
  tune([392, 523, 659]);
};
const jump = () => {
  idle = 0;
  if (hop == 0 && up == 0) {
    up = 1;
    hop = 0.001;
    tone(300, 0.2, 'sine', 0.1, 620);
  }
};

function step(dt) {
  T += dt;
  tm += dt;
  confetti(dt);
  if (mode == 'build' || mode == 'load') {
    tick(dt);
    if (remind) idle += dt;
    for (const p of parts) {
      if (p == held) continue;
      const to = p.slot ? spotOf(p.slot) : { x: p.hx, y: p.hy },
        k = Math.min(1, dt * 12);
      p.x += (to.x - p.x) * k;
      p.y += (to.y - p.y) * k;
    }
  }
  if (mode == 'drive') {
    tick(dt);
    if (remind) idle += dt;
    road += dt * 260;
    if (up) {
      hop += dt / 0.8;
      if (hop >= 1) {
        hop = up = 0;
        tone(180, 0.1, 'sine', 0.08);
      }
    }
    // яблука йдуть рядком одне за одним: пропустив, то буде наступне
    if (!apples.length || apples.at(-1).x < road + 420) {
      if (free && asleep()) return void rest(); // у звичайних рівнях час перевіряє початок рівня
      apples.push({ x: (apples.at(-1)?.x ?? road + 260) + 400 });
    }
    if (free) along();
    if (free) shade = Math.min((eaten / 10) | 0, shade + dt / 2);
    apples = apples.filter((a) => {
      const d = a.x - road;
      if (d < 130 && d > -130 && lift() > 70) {
        eaten++;
        tune([659, 988]);
        burst(driveX() + d * Z, groundY() - 290 * Z, 14, ['#ff6f5a', LEAF, AMBER]);
        tell(free ? tr(`Яблук: ${eaten}`, `Apples: ${eaten}`) : tr(`Яблук: ${eaten} з ${NEED}`, `Apples: ${eaten} of ${NEED}`));
        if (free && eaten % 10 == 0) {
          tune([523, 659, 784, 1047]);
          burst(W / 2, H * 0.25, 40, [AMBER, '#ff6f91', '#6fb6ff', LEAF]);
          say(tr(...PLACES[(eaten / 10) % PLACES.length].text));
        }
        return false;
      }
      return d > -500;
    });
    if (!free && eaten >= NEED) {
      mode = 'joy';
      tm = 0;
      hop = up = 0;
      mark(save.done, lv);
      save.colors[lv] = color;
      remember();
      tune([523, 659, 784, 1047, 784, 1047], 0.13);
    }
  }
  if (mode == 'joy') {
    road += dt * 260 * Math.max(0, 1 - tm / 1.2);
    if (Math.random() < dt * 9) burst(Math.random() * W, H * 0.3 * Math.random(), 8, [AMBER, '#ff6f91', '#6fb6ff', LEAF]);
    if (tm > 2.8) finished();
  }
}
const lift = () => (up ? Math.sin(Math.min(1, hop) * Math.PI) * 120 : 0),
  driveX = () => (W > H ? W * 0.32 : W * 0.44),
  groundY = () => H * (W > H ? 0.84 : 0.68);

/* ---------- кадр ---------- */
function car(L, c, put = (_part) => true, roll = 0) {
  if (art && glue != 3) return ((gw = 4), volume(() => car(L, c, put, roll)));
  L.body(c);
  for (const s of L.slots) if (put(s)) at(s[1], s[2], 1, () => PART[s[0]](roll / (s[0] == 'big' ? 50 : 34)));
}
function room() {
  g.fillStyle = '#ffe3b8';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffd59a';
  for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 32, FLOOR);
  // дошка з інструментами
  if (W < H && !kind)
    at(W > H ? W * 0.16 : W * 0.5, FLOOR - 300 * Z, Z, () => {
      P('M-130 -46 L130 -46 L130 40 L-130 40Z', '#c98a55');
      P('M-92 -24 L-92 20 M-104 -24 a12 12 0 0 1 24 0', null, '#8a8fa3', 9);
      P('M-30 -26 L-30 22', null, '#8a5a34', 9);
      P('M-50 -26 L-10 -26', null, '#6b7086', 16);
      P('M34 -28 L34 -4', null, '#ef4b45', 13);
      P('M34 -4 L34 24', null, '#8a8fa3', 6);
      E(94, -2, 20, 20, AMBER);
      E(94, -2, 9, 9, '#c98a55');
    });
  g.fillStyle = '#b9a58f';
  g.fillRect(0, FLOOR, W, H);
  g.fillStyle = '#a8937c';
  g.fillRect(0, FLOOR, W, 10 * Z);
}
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.lineCap = g.lineJoin = 'round';
  if (mode == 'title') titleDraw();
  else if (/drive|joy/.test(mode)) driveDraw();
  else if (kind) lessonDraw();
  else buildDraw();
  confettiDraw();
}
function buildDraw() {
  const L = CARS[lv],
    whole = free && !parts.length; // поки обирають, машинка ціла
  room();
  E(CXX, FLOOR + 4 * Z, 180 * Z, 12 * Z, '#0002');
  if (W > H) at(W * 0.07, FLOOR, Z * 1.05, () => nutty(calm ? 0 : Math.sin(T * 3) * 0.15));
  at(CXX, FLOOR, Z, () => car(L, color, (s) => whole || parts.some((p) => p.slot == s && p != held)));
  // порожні місця: тінь потрібної деталі
  for (const s of L.slots) {
    if (whole || parts.some((p) => p.slot == s)) continue;
    const q = spotOf(s),
      hot = held?.k == s[0];
    g.save();
    g.globalAlpha = hot && !calm ? 0.5 + Math.sin(T * 8) * 0.2 : 0.3;
    at(q.x, q.y, Z * (hot ? 1.08 : 1), PART[s[0]]);
    g.restore();
    g.setLineDash([7, 7]);
    g.strokeStyle = '#fff8ea';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(q.x, q.y, (s[0] == 'big' ? 54 : 42) * Z, 0, TAU);
    g.stroke();
    g.setLineDash([]);
  }
  if (mode != 'paint')
    for (const p of [...parts.filter((p) => p != held), ...(held ? [held] : [])]) {
      if (p.slot) continue;
      if (p != held) E(p.hx, p.hy, 56 * Z, 56 * Z, '#fff8ea66');
      at(p.x, p.y, Z * (p == held ? 1.15 : 0.95), PART[p.k]);
    }
  if (idle > 5 && mode == 'build' && !held) {
    const p = parts.find((p) => !p.slot),
      q = spotOf(freeSlots(p.k)[0]),
      k = calm ? 1 : Math.min(1, ((T % 2.4) / 1.6) ** 1.5);
    at(p.hx + (q.x - p.hx) * k + 14, p.hy + (q.y - p.hy) * k + 20, Math.max(0.55, Z * 0.7), hand);
  }
}
const apple = () => (
  E(-6, 0, 15, 17, '#ff6f5a'),
  E(6, 0, 15, 17, '#ff6f5a'),
  P('M0 -14 L3 -25', null, '#8a5a34', 4),
  E(11, -22, 8, 4, LEAF, -0.4),
  E(-9, -6, 3, 5, '#fff9')
);
function titleDraw() {
  const y = TH * 0.62,
    s = Math.min(W / 440, TH / 600),
    n = save.done.at(-1) ?? 0;
  meadow(y, 0);
  g.fillStyle = '#8a8fa3';
  g.fillRect(0, y + 4 * s, W, 60 * s);
  // гараж
  at(W / 2, y + 6 * s, s, () => {
    P('M-190 0 L-190 -210 L0 -290 L190 -210 L190 0Z', '#ef8f5a');
    P('M-214 -204 L0 -298 L214 -204', null, '#b8430f', 18);
    P('M-160 0 L-160 -190 L160 -190 L160 0Z', '#5b4a63');
    for (let i = 0; i < 3; i++) P(`M-160 ${-184 + i * 12} L160 ${-184 + i * 12}`, null, '#d9dde8', 8);
    E(0, -232, 22, 22, AMBER);
    E(0, -232, 10, 10, '#b8430f');
  });
  at(W / 2 - 46 * s, y + 40 * s, s * 0.76, () => car(CARS[n], save.colors[n] || CARS[n].paint));
  at(W / 2 + 128 * s, y + 46 * s, s * 1.1, () => nutty(calm ? 0 : Math.sin(T * 3) * 0.2), 0, -1);
}

/* ---------- перебіг гри ---------- */
const clear = () => {
  held = null;
  bits = [];
  free = false;
  shade = 0;
  sights = [];
  met = 0;
  $('bar').hidden = $('cars').hidden = true;
  $('bar').className = '';
};
function home() {
  mode = 'title';
  kind = '';
  lessonButtons(['abc', 'cnt', 'hue'], lesson);
  {
    const n = save.done.at(-1) ?? 0,
      b = tile(n, save.colors[n] || CARS[n].paint);
    b.className = 'road';
    b.setAttribute('aria-label', tr(...ROAD));
    b.onclick = freeRide;
    $('learn').append(b);
  }
  clear();
  hush();
  $('title').hidden = false;
  $('home').hidden = true;
  picker(CARS, save.done, begin);
  resize();
}
const portrait = (i, c) => () => at(150, 184, 0.72, () => car(CARS[i], c));
function rest() {
  home();
  return card(
    tr('Гайка хоче спати', 'Nutty is sleepy'),
    tr('Гараж зачинено до завтра. На добраніч!', 'The garage is closed until tomorrow. Good night!'),
    tr('На добраніч', 'Good night'),
    home,
    tr('На початок', 'Home'),
    home,
    () => at(150, 184, 1.4, () => nutty(0)),
  );
}
// перемішуємо щоразу однаково для рівня, щоб деталі не лежали в порядку місць
function scatter(i) {
  const q = rnd(17 + i);
  return CARS[i].slots.map((s) => ({ k: s[0], o: q(), slot: null, x: 0, y: 0 })).sort((a, b) => a.o - b.o);
}
function begin(i) {
  if (asleep()) return rest();
  const L = CARS[i];
  lv = i;
  kind = '';
  mode = 'card';
  clear();
  color = L.paint;
  idle = 0;
  parts = scatter(i);
  $('title').hidden = true;
  $('home').hidden = false;
  if (history.state != 'dig') history.pushState('dig', '');
  resize();
  card(
    tr(...L.name),
    tr(...L.ask),
    tr('До роботи!', 'To work!'),
    () => {
      mode = 'build';
      cv.focus({ preventScroll: true });
    },
    tr('На початок', 'Home'),
    leave,
    portrait(i, L.paint),
  );
}
/* ---------- безкінечна дорога: обери машинку й фарбу та їдь, скільки хочеш ---------- */
const ROAD = ['Безкінечна дорога', 'The Endless Road'];
CARS.face = (i) => at(0, 44, 0.3, () => car(CARS[i], save.colors[i] || CARS[i].paint));
function tile(i, c) {
  const b = document.createElement('button'),
    p = document.createElement('canvas'),
    old = g;
  p.width = 132;
  p.height = 96;
  g = p.getContext('2d');
  at(66, 88, 0.36, () => car(CARS[i], c));
  g = old;
  b.append(p);
  return b;
}
function freeRide() {
  if (asleep()) return rest();
  clear();
  free = true;
  kind = '';
  mode = 'card';
  lv = save.done.at(-1) ?? 0;
  color = save.colors[lv] || CARS[lv].paint;
  parts = [];
  idle = 0;
  $('title').hidden = true;
  $('home').hidden = false;
  if (history.state != 'dig') history.pushState('dig', '');
  resize();
  card(
    tr(...ROAD),
    tr(
      'Обери машинку й фарбу, склади її та їдь, скільки хочеш! Торкайся екрана, щоб дістати яблуко.',
      'Pick a car and a colour, put it together and drive as long as you like! Tap the screen to reach an apple.',
    ),
    tr('Обираю!', 'Let me pick!'),
    choose,
    tr('На початок', 'Home'),
    leave,
    portrait(lv, color),
  );
}
function choose() {
  mode = 'choose';
  const all = CARS.map((L, i) => {
    const b = tile(i, save.colors[i] || L.paint);
    b.setAttribute('aria-label', tr(...L.name));
    b.setAttribute('aria-pressed', i == lv);
    b.onclick = () => {
      lv = i;
      color = save.colors[i] || L.paint;
      all.forEach((o, j) => o.setAttribute('aria-pressed', j == i));
      tone(420, 0.12, 'sine', 0.08, 640);
      say(tr(...L.name) + '.');
    };
    return b;
  });
  $('cars').replaceChildren(...all);
  $('cars').hidden = false;
  cans();
  $('ride').textContent = tr('До роботи!', 'To work!');
  all[lv].scrollIntoView({ block: 'nearest', inline: 'center' });
}
function finished() {
  mode = 'card';
  ending(
    tr('Доїхали!', 'We made it!'),
    tr(...CARS[lv].end) + prize(),
    CARS.length,
    tr('До гаража', 'To the garage'),
    portrait(lv, color),
  );
}

/* ---------- палець і клавіші ---------- */
let finger = null,
  grab = { x: 0, y: 0 };
cv.addEventListener('pointerdown', (e) => {
  if (mode == 'drive') return jump();
  if ((mode != 'build' && mode != 'load') || held) return;
  idle = 0;
  const near = (p) => Math.hypot(p.x - e.clientX, p.y - e.clientY),
    p = parts.filter((p) => !p.slot).sort((a, b) => near(a) - near(b))[0];
  if (!p || near(p) > 70 * Z + 12) return void (kind && tapLoad(e));
  held = p;
  finger = e.pointerId;
  grab = { x: p.x - e.clientX, y: p.y - e.clientY };
  tone(420, 0.08, 'sine', 0.06);
  if (!kind) tell(tr(...PARTS[p.k]));
});
addEventListener('pointermove', (e) => {
  if (!held || e.pointerId !== finger) return;
  idle = 0;
  held.x = e.clientX + grab.x;
  held.y = e.clientY + grab.y;
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => held && e.pointerId === finger && drop(held));
// без миші: пробіл або Enter ставить наступну деталь, а в дорозі підстрибує
addEventListener('keydown', (e) => {
  if (!/^( |Enter)$/.test(e.key) || e.target != cv || e.repeat) return;
  e.preventDefault();
  if (mode == 'drive') jump();
  else if (mode == 'load') loadUp(parts[0], true);
  else if (mode == 'build') {
    const p = parts.find((p) => !p.slot);
    if (p && !held) fit(p, freeSlots(p.k)[0]);
  }
});

titled('Гараж Гайки', 'Nutty’s Garage');
cv.setAttribute('role', 'application');
cv.setAttribute(
  'aria-label',
  tr('Гараж. Пробіл ставить наступну деталь, а в дорозі підстрибує.', 'Garage. Space fits the next part, and hops on the road.'),
);
window.garage = {
  CARS,
  save,
  step,
  draw,
  begin,
  freeRide,
  spotOf,
  jump,
  lesson: (k) => lesson(k),
  bed: () => bed(),
  get s() {
    return { cargo, free, shade, apples, sights, road, mode, lv, parts, color, eaten, held, W, H };
  },
};
run();
