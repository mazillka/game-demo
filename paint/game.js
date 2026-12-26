/* Лісовий маляр: вибери фарбу й торкайся частин малюнка. Неправильних кольорів немає. */
const REST = ['Клякса миє пензлі', 'Blot is washing her brushes'];
const COLORS = ['#ef4b45', '#ff9a3c', '#ffd23f', '#58b56c', '#4d9fe0', '#a06fd6', '#ff8fb8', '#9a6a44'];
/* p: частини малюнка (розмальовуються), top: те, що завжди зверху; усе у квадраті 300×300 із центром у 0,0; c: кольори зразка */
const oval = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
const LEVELS = [
  {
    c: [0, 2, 3],
    p: [
      oval(-10, -14, 84),
      oval(-10, -14, 46),
      'M-104 92 Q-110 66 -84 66 L70 66 Q82 34 78 -10 Q80 -44 108 -42 Q134 -38 130 -6 Q124 92 70 92Z',
    ],
    more: () => (
      P('M98 -40 L88 -78 M118 -40 L128 -76', null, INK, 5),
      E(88, -80, 6, 6, INK),
      E(128, -78, 6, 6, INK),
      eye(108, -18, 7),
      P('M100 2 Q110 10 120 0', null, INK, 5)
    ),
    name: ['Хатинка равлика', 'The snail’s house'],
    ask: [
      'Дощ змив фарбу з равликової хатинки. Вибери колір унизу й торкнися малюнка!',
      'The rain washed the paint off the snail’s house. Choose a colour below and tap the picture!',
    ],
    end: [
      'Равлик тепер заходить додому задом наперед, щоб помилуватися.',
      'Now the snail goes home backwards, just to admire it.',
    ],
  },
  {
    c: [4, 6, 4, 6, 5],
    p: [
      'M-8 -10 Q-40 -120 -112 -104 Q-150 -40 -100 0 Q-50 16 -8 -4Z',
      'M-8 4 Q-90 6 -96 60 Q-84 118 -40 96 Q-12 64 -8 10Z',
      'M8 -10 Q40 -120 112 -104 Q150 -40 100 0 Q50 16 8 -4Z',
      'M8 4 Q90 6 96 60 Q84 118 40 96 Q12 64 8 10Z',
      oval(0, 6, 15, 66),
    ],
    more: () => (P('M-6 -56 Q-14 -92 -32 -98 M6 -56 Q14 -92 32 -98', null, INK, 5), eye(-6, -38, 4), eye(6, -38, 4)),
    name: ['Бал метеликів', 'The butterfly ball'],
    ask: [
      'Метелик спізнюється на бал, а крильця ще білі! Допоможеш?',
      'The butterfly is late for the ball and her wings are still white! Will you help?',
    ],
    end: ['На балу всі питали: «Хто ваш художник?»', 'At the ball everyone asked: “Who is your artist?”'],
  },
  {
    c: [3, 2, 3, 2, 1],
    p: [
      'M-96 40 Q-96 -76 0 -80 Q96 -76 96 40Z',
      'M-34 40 L-44 -10 L0 -44 L44 -10 L34 40Z',
      oval(120, 14, 32, 28),
      'M-80 44 H-40 V84 H-80Z M40 44 H80 V84 H40Z',
      'M-100 36 H100 V54 H-100Z',
    ],
    more: () => (eye(128, 6, 6), P('M126 26 Q136 30 142 22', null, INK, 5)),
    name: ['Черепаха-невидимка', 'The invisible turtle'],
    ask: [
      'Черепаха така біла, що ніхто не може знайти її в схованках. Розфарбуй її!',
      'The turtle is so white that nobody can find her at hide-and-seek. Paint her!',
    ],
    end: ['Тепер її знаходять першою. Зате яка красуня!', 'Now she is always found first. But what a beauty!'],
  },
  {
    c: [0, 2, 4, 2, 0, 7],
    p: [
      'M-94 -40 Q-90 -146 0 -146 L-52 -40 Q-40 20 -22 54 Q-88 10 -94 -40Z',
      'M0 -146 L-52 -40 Q-40 20 -22 54 L0 54Z',
      'M0 -146 L52 -40 Q40 20 22 54 L0 54Z',
      'M94 -40 Q90 -146 0 -146 L52 -40 Q40 20 22 54 Q88 10 94 -40Z',
      'M-28 54 H28 V70 H-28Z',
      'M-34 96 H34 L26 140 H-26Z',
    ],
    more: () => P('M-26 70 L-30 96 M26 70 L30 96', null, INK, 4),
    name: ['Куля для мандрівки', 'A balloon for a journey'],
    ask: [
      'Мишеня вирушає в мандри повітряною кулею. Яка вона буде?',
      'A little mouse is setting off in a hot-air balloon. What will it look like?',
    ],
    end: [
      'Кулю видно за сім лісів! Мишеня махає всім лапкою.',
      'You can see the balloon seven forests away! The mouse is waving to everyone.',
    ],
  },
  {
    c: [4, 2, 5, 6],
    p: [
      'M-124 6 Q-116 -84 0 -80 Q90 -74 104 16 L104 40 Q60 96 -30 90 Q-120 84 -124 6Z',
      'M-122 24 Q-60 60 60 56 Q40 92 -30 90 Q-112 84 -122 24Z',
      'M88 0 Q100 -40 84 -72 Q116 -70 122 -46 Q130 -70 150 -66 Q146 -10 104 20Z',
      'M-30 46 Q0 70 -6 118 Q-44 106 -54 56Z',
    ],
    more: () => (
      eye(-76, 2, 8),
      P('M-104 30 Q-84 44 -64 34', null, INK, 5),
      P('M-20 -84 Q-24 -116 -44 -118 M-20 -84 Q-16 -116 4 -118', null, '#5fb4ea', 7)
    ),
    name: ['Кит у смужку?', 'A stripy whale?'],
    ask: [
      'Синій кит каже: «Набридло бути синім!» Пофарбуй, як тобі подобається.',
      'The blue whale says: “I am tired of being blue!” Paint him any way you like.',
    ],
    end: ['Кит пустив фонтан від радості й облив фарби. Ой!', 'The whale spouted with joy and splashed the paints. Oops!'],
  },
  {
    c: [7, 0, 2, 3, 4, 1],
    p: [
      'M-60 -40 Q-70 60 10 70 Q92 60 84 -26 Q40 20 -8 -20 L-8 -70 Q-54 -76 -60 -40Z',
      'M-54 -66 Q-66 -104 -44 -98 Q-38 -122 -22 -100 Q-4 -116 -6 -72Z',
      'M-60 -50 L-92 -38 L-58 -30Z',
      'M70 -10 Q90 -100 138 -84 Q124 -40 84 -6Z',
      'M84 0 Q136 -40 146 4 Q120 24 78 26Z',
      'M-14 14 Q24 -10 56 20 Q24 56 -14 14Z',
    ],
    more: () => (
      eye(-34, -50, 6),
      P('M-6 70 L-6 104 L-22 104 M26 70 L26 104 L10 104', null, '#f58a1f', 7),
      E(-50, -14, 9, 14, '#e8323f')
    ),
    name: ['Півень на параді', 'The rooster on parade'],
    ask: [
      'Півень завтра відкриває парад. Без яскравого хвоста ніяк!',
      'The rooster is opening the parade tomorrow. He must have a bright tail!',
    ],
    end: ['Ку-ку-рі-ку! Навіть сонце зійшло раніше, щоб подивитися.', 'Cock-a-doodle-doo! Even the sun got up early to look.'],
  },
  {
    c: [3, 3, 3, 7, 2, 0, 5],
    p: [
      'M0 -112 L52 -44 L-52 -44Z',
      'M-32 -44 H32 L78 26 H-78Z',
      'M-50 26 H50 L104 104 H-104Z',
      'M-18 104 H18 V140 H-18Z',
      'M0 -146 L9 -126 L30 -124 L14 -109 L19 -88 L0 -99 L-19 -88 L-14 -109 L-30 -124 L-9 -126Z',
      oval(-30, 6, 15),
      oval(34, 72, 16),
    ],
    more: () => (E(20, -62, 6, 6, '#fff8ea'), E(-46, 80, 6, 6, '#fff8ea'), E(26, 2, 6, 6, '#fff8ea')),
    name: ['Ялинка-сюрприз', 'A surprise fir tree'],
    ask: [
      'Клякса готує друзям святковий сюрприз. Прикрась ялинку, поки всі сплять!',
      'Blot is preparing a holiday surprise. Decorate the tree while everyone is asleep!',
    ],
    end: ['Друзі прокинулися й ахнули. Зі святом!', 'The friends woke up and gasped. Happy holidays!'],
  },
];
let fills = [],
  color = 0,
  dabs = 0,
  rest = 0,
  S = 1,
  X = 0,
  Y = 0,
  R = 1,
  pots = [];
const areas = LEVELS.map((L) => L.p.map((d) => new Path2D(d)));
function start() {
  fills = LEVELS[lv].p.map(() => null);
  color = 0;
  dabs = 0;
}
function place() {
  const wide = W > H;
  S = wide ? Math.min((W * 0.56) / 320, (H - 30) / 320) : Math.min(W / 330, (H * 0.56) / 310);
  X = wide ? W * 0.4 : W / 2;
  Y = wide ? H / 2 : H * 0.4;
  R = wide ? Math.min(H / 11, W / 26) : Math.min(W / 10.5, H / 18);
  pots = COLORS.map((_, i) =>
    wide
      ? { x: W * 0.8 + ((i % 2) - 0.5) * R * 2.5, y: H / 2 + ((i >> 1) - 1.5) * R * 2.45 }
      : { x: W / 2 + ((i % 4) - 1.5) * R * 2.45, y: H * 0.8 + ((i >> 2) - 0.5) * R * 2.45 },
  );
}
const look = () => ({ fills, color, S, X, Y, pots, total: LEVELS[lv].p.length });
function fill(i) {
  if (fills[i] == color) return;
  fills[i] = color;
  dabs++;
  rest = 1.1;
  idle = 0;
  tone([392, 440, 494, 523, 587, 659, 740, 784][color], 0.2, 'triangle', 0.12);
}
// є час передумати: малюнок готовий, коли все зафарбовано й дитина на мить спинилась
function play(dt) {
  if (fills.every((f) => f != null) && (rest -= dt) < 0) win();
}
function choose(i) {
  color = i;
  idle = 0;
  tone(660, 0.07, 'sine', 0.06);
}
function drawing(i, f) {
  LEVELS[i].p.forEach((d, j) => P(d, f(j), INK, 5));
  LEVELS[i].more();
}
const brush = (c) => (
  P('M10 -14 L46 -62', null, '#c98544', 11),
  P('M2 -4 L14 -20', null, '#b6bccb', 15),
  P('M-14 16 Q-14 -8 -2 -12 L10 -2 Q6 12 -14 16Z', c)
);
// борсучиха Клякса в береті
function blot(c) {
  E(0, 74, 56, 50, '#8a8fa3');
  E(0, 84, 36, 36, '#fff8ea');
  for (const s of [-1, 1]) (E(s * 42, -38, 14, 14, '#4b4f63'), E(s * 26, 122, 20, 10, '#4b4f63'));
  E(0, 0, 54, 48, '#fff8ea');
  for (const s of [-1, 1])
    P(`M${s * 12} -46 Q${s * 40} -40 ${s * 44} 4 Q${s * 34} 24 ${s * 18} 10 Q${s * 8} -16 ${s * 12} -46Z`, '#4b4f63');
  for (const s of [-1, 1]) (E(s * 25, -4, 9, 10, '#fff'), eye(s * 25, -3, 6));
  E(0, 20, 10, 8, INK);
  P('M-10 32 Q0 42 10 32', null, INK, 5);
  P('M-50 -36 Q-40 -76 10 -72 Q54 -66 46 -40 Q0 -54 -50 -36Z', '#ef4b45');
  P('M4 -70 L8 -84', null, '#ef4b45', 8);
  E(-34, 14, 7, 5, '#4d9fe0');
  P('M44 60 Q74 54 78 30', null, '#8a8fa3', 18);
  at(84, 18, 1, () => brush(c), -0.3);
}
blot = sticker(blot, 5);
function room() {
  g.fillStyle = '#fdeccb';
  g.fillRect(0, 0, W, H);
  for (const [x, y, r, c] of [
    [0.08, 0.2, 40, '#ffd9dd'],
    [0.94, 0.34, 52, '#d6ebfa'],
    [0.1, 0.66, 46, '#dff0c8'],
    [0.92, 0.72, 34, '#fbe08a'],
    [0.5, 0.96, 60, '#eadcf6'],
  ])
    at(W * x, H * y, Math.max(0.8, C / 40), () => (E(0, 0, r, r * 0.8, c), E(r, r * 0.6, r * 0.25, r * 0.25, c)));
}
function scene() {
  room();
  const spin = calm ? COLORS[0] : COLORS[((T * 0.8) | 0) % 8];
  if (mode == 'title') return at(W / 2, TH * 0.45, Math.min(W / 300, TH / 480), () => blot(spin));
  const joy = mode == 'joy';
  at(X, Y + (joy && !calm ? -Math.abs(Math.sin(T * 6)) * 16 * S : 0), S * (joy && !calm ? 1 + Math.sin(T * 9) * 0.02 : 1), () =>
    drawing(lv, (j) => (fills[j] == null ? '#fff' : COLORS[fills[j]])),
  );
  if (joy) return;
  const now = mode == 'play';
  pots.forEach((p, i) => {
    const on = i == color;
    E(p.x, p.y + 3, R * 1.08, R * 1.08, '#0002');
    E(p.x, p.y, R * (on ? 1.16 : 1), R * (on ? 1.16 : 1), on ? INK : '#fff8ea');
    E(p.x, p.y, R * 0.86, R * 0.86, COLORS[i]);
  });
  at(pots[color].x + R * 0.2, pots[color].y - R * 0.3, R / 38, () => brush(COLORS[color]));
  if (!now || (dabs && idle < 5)) return;
  const i = fills.indexOf(null);
  if (i < 0) return;
  const p = spot(i);
  at(p.x, p.y + 24 * S + (calm ? 0 : Math.abs(Math.sin(T * 4)) * 14), S * 0.85, hand);
}
const hit = (i, x, y) => {
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const r = g.isPointInPath(areas[lv][i], x, y);
  g.restore();
  return r;
};
// видима точка частини: верхні частини закривають нижні
const seen = {};
function spot(i) {
  const k = lv + '-' + i;
  if (!seen[k]) {
    let best = null,
      room = -1;
    for (let y = -146; y < 146; y += 7)
      for (let x = -146; x < 152; x += 7) {
        const free = (a, b) => part(a, b) == i;
        if (!free(x, y)) continue;
        let r = 0;
        while (r < 30 && free(x + r + 6, y) && free(x - r - 6, y) && free(x, y + r + 6) && free(x, y - r - 6)) r += 6;
        if (r > room) ((room = r), (best = { x, y }));
      }
    seen[k] = best;
  }
  return { x: X + seen[k].x * S, y: Y + seen[k].y * S };
}
const part = (x, y) => areas[lv].findLastIndex((_, i) => hit(i, x, y));
// малий палець може трохи промахнутися
const touch = (x, y) => {
  for (const r of [0, 9, 18])
    for (let a = 0; a < (r ? 8 : 1); a++) {
      const i = part(x + Math.cos((a * TAU) / 8) * r, y + Math.sin((a * TAU) / 8) * r);
      if (i >= 0) return i;
    }
  return -1;
};
const portrait = (i, done) => {
  at(88, 92, 0.62, () =>
    drawing(i, (j) => (done ? COLORS[(mode == 'title' || lv != i ? null : fills[j]) ?? LEVELS[i].c[j]] : '#fff')),
  );
  at(228, 92, 0.72, () => blot(COLORS[LEVELS[i].c[0]]));
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  const x = e.clientX,
    y = e.clientY,
    c = pots.findIndex((p) => Math.hypot(p.x - x, p.y - y) < R * 1.22);
  if (c >= 0) return choose(c);
  const i = touch((x - X) / S, (y - Y) / S);
  if (i < 0) return;
  fill(i);
  burst(x, y, 7, [COLORS[color]]);
});
keys(() => {
  const i = fills.indexOf(null);
  if (i >= 0) fill(i);
});
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && +e.key < 9 && choose(e.key - 1));
titled('Лісовий маляр', 'The Forest Painter');
cv.setAttribute(
  'aria-label',
  tr('Розмальовка. Клавіші 1–8 вибирають фарбу, пробіл фарбує.', 'Colouring picture. Keys 1–8 choose a paint, Space paints.'),
);
levels('paint');
