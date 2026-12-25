/* Що за чим?: торкайся карток по порядку, від початку справи до кінця. Помилка лише хитає картку. */
const REST = ['Равлик Помалу спить', 'Slowly the snail is asleep'];
const stem = (h = 50, c = '#58a05c') => P(`M0 45 L0 ${45 - h}`, null, c, 6),
  soil = () => E(0, 45, 42, 10, '#8a5f3c'),
  bird = sticker(
    (c) => (E(0, 12, 28, 26, c), E(0, -16, 20, 19, c), P('M16 -18 L32 -12 L16 -7Z', '#f58a1f'), eye(6, -20, 4)),
    3.5,
  ),
  ball = (y, r) => (E(0, y, r, r, '#fff'), E(-r * 0.3, y - r * 0.3, r * 0.3, r * 0.25, '#e9f4fb')),
  hull = () => (
    P('M-22 34 L-22 -14 Q-20 -30 0 -30 Q20 -30 22 -14 L22 34Z', '#e9edf5'),
    E(0, 0, 11, 11, '#4d9fe0'),
    E(-3, -3, 4, 3, '#d6f1ff')
  ),
  nose = () => P('M-22 -16 Q-14 -44 0 -54 Q14 -44 22 -16Z', '#ef4b45'),
  fins = () => P('M-22 8 L-40 38 L-22 32Z M22 8 L40 38 L22 32Z', '#ef4b45'),
  apple = (c) => (
    E(0, 8, 32, 31, c),
    E(-12, -4, 7, 10, '#fff6'),
    P('M0 -18 Q2 -34 10 -40', null, '#7a4a2b', 6),
    P('M6 -30 Q28 -44 32 -26 Q18 -18 6 -30Z', '#58b56c')
  ),
  daisy = (y) => {
    for (let i = 0; i < 9; i++) at(0, y, 1, () => E(0, -17, 6, 11, '#fff'), (i * TAU) / 9);
    E(0, y, 9, 9, '#ffd23f');
  };
const LEVELS = [
  {
    name: ['Сонна пташка', 'The sleepy bird'],
    ask: [
      'У гніздечку щось стукає! Що буде спочатку, а що потім? Торкайся карток по порядку.',
      'Something is tapping in the nest! What comes first and what comes next? Tap the cards in order.',
    ],
    end: [
      'Пташка виросла й полетіла. А ввечері повернулася сказати «на добраніч».',
      'The bird grew up and flew off. In the evening she came back to say good night.',
    ],
    s: [
      () => (E(0, 0, 29, 37, '#fff0d6'), E(-8, -10, 5, 6, '#e3c79c'), E(10, 8, 6, 5, '#e3c79c')),
      () => (E(0, 0, 29, 37, '#fff0d6'), P('M-28 -4 L-16 -14 L-6 0 L6 -14 L16 0 L28 -8', null, INK, 5)),
      () => (
        at(0, -8, 0.85, () => bird('#ffd23f')),
        P('M-30 10 L-18 0 L-8 12 L2 0 L12 12 L22 0 L30 10 Q28 40 0 42 Q-28 40 -30 10Z', '#fff0d6')
      ),
      () => (P('M-8 4 Q-46 -30 -42 14 Q-28 30 -4 20Z', '#4d9fe0'), bird('#6fb6ff'), P('M-22 30 L-40 44 L-14 38Z', '#4d9fe0')),
    ],
  },
  {
    name: ['Запашна хлібина', 'A fresh loaf'],
    ask: [
      'Равлик Помалу хоче спекти хліб. З чого починають? Повільно й по порядку!',
      'Slowly the snail wants to bake bread. Where do we begin? Slowly and in order!',
    ],
    end: [
      'Хлібина ще тепла! Равлик несе по скибочці кожному.',
      'The loaf is still warm! The snail is bringing everyone a slice.',
    ],
    s: [
      () => (
        P('M0 46 L0 -20', null, '#d9a92f', 5),
        [0, 1, 2].forEach((i) => (E(-10, -28 + i * 15, 6, 11, '#f2c03d', -0.5), E(10, -28 + i * 15, 6, 11, '#f2c03d', 0.5))),
        E(0, -40, 6, 11, '#f2c03d')
      ),
      () => (
        P('M-28 -22 Q-40 42 -24 42 L24 42 Q40 42 28 -22Z', '#fff8ea', '#c9b896', 4),
        P('M-28 -22 Q0 -34 28 -22 Q0 -12 -28 -22Z', '#fff', '#c9b896', 4),
        at(0, 14, 0.4, () => E(0, 0, 20, 34, '#f2c03d'))
      ),
      () => (P('M-40 6 L40 6 Q36 42 0 42 Q-36 42 -40 6Z', '#6fb6ff'), P('M-32 6 Q-34 -26 0 -26 Q34 -26 32 6Z', '#fff0d6')),
      () => (
        P('M-42 26 Q-50 -26 0 -26 Q50 -26 42 26 Q0 36 -42 26Z', '#d98f45'),
        P('M-20 -14 L-10 6 M2 -18 L12 4 M22 -12 L30 6', null, '#fbe0b4', 6)
      ),
    ],
  },
  {
    name: ['Чай для мишки', 'Tea for the mouse'],
    ask: [
      'Мишка застудила горлечко. Потрібен чай із ромашки. Що робимо спершу?',
      'The mouse has a sore throat. She needs camomile tea. What do we do first?',
    ],
    end: [
      'Мишка випила чай, пискнула «дякую» й побігла гратися.',
      'The mouse drank her tea, squeaked thank you and ran off to play.',
    ],
    s: [
      () => (soil(), stem(26), P('M0 24 Q-20 22 -24 6 Q-4 6 0 24Z M0 24 Q20 22 24 6 Q4 6 0 24Z', '#6cc268')),
      () => (soil(), stem(58), P('M0 26 Q-18 24 -22 10 Q-4 10 0 26Z', '#6cc268'), daisy(-16)),
      () => (
        P('M26 -2 Q46 -10 44 -24', null, '#4d9fe0', 9),
        E(0, 12, 32, 28, '#4d9fe0'),
        P('M-28 0 Q-50 2 -44 22 Q-40 32 -26 28', null, '#4d9fe0', 7),
        E(0, -16, 16, 7, '#2f7cbd'),
        E(0, -25, 5, 5, '#2f7cbd'),
        at(0, 14, 0.7, () => daisy(0))
      ),
      () => (
        P('M28 4 Q50 4 42 24 Q36 32 24 28', null, '#ff8fb8', 7),
        P('M-32 -8 H32 Q30 38 0 38 Q-30 38 -32 -8Z', '#ff8fb8'),
        E(0, -8, 32, 8, '#e8b23c'),
        P('M-12 -24 q-7 -9 0 -18 M10 -24 q-7 -9 0 -18', null, '#a9bccb', 5)
      ),
    ],
  },
  {
    name: ['Перший сніг', 'The first snow'],
    ask: ['Випав сніг! Зліпімо сніговика. З якої кулі почнемо?', 'It has snowed! Let’s build a snowman. Which ball comes first?'],
    end: ['Сніговик махає мітлою. Мабуть, вітається!', 'The snowman is waving his broom. He must be saying hello!'],
    s: [
      () => ball(22, 25),
      () => (ball(22, 25), ball(-10, 17)),
      () => (ball(24, 23), ball(-6, 16), ball(-30, 12)),
      () => (
        ball(24, 23),
        ball(-6, 16),
        ball(-30, 12),
        eye(-4, -32, 2.5),
        eye(4, -32, 2.5),
        P('M0 -29 L15 -26 L0 -24Z', '#ff9a3c'),
        P('M-13 -39 H13 M-8 -40 V-50 H8 V-40Z', INK, INK, 4),
        P('M-14 -18 Q0 -12 14 -18 L20 0', null, '#ef4b45', 6),
        E(0, -4, 2, 2, INK),
        E(0, 16, 2, 2, INK)
      ),
    ],
  },
  {
    name: ['Шарфик із квітки', 'A scarf from a flower'],
    ask: [
      'Синя квітка льон уміє стати шарфиком. Не віриш? Склади по порядку!',
      'The blue flax flower can turn into a scarf. Do you not believe it? Put the cards in order!',
    ],
    end: [
      'Шарфик вийшов довгий-довгий: вистачило на всю равликову шию.',
      'The scarf came out long, long, long: just enough for a snail’s neck.',
    ],
    s: [
      () => (
        soil(),
        stem(54),
        [0, 1, 2, 3, 4].forEach((i) => at(0, -14, 1, () => E(0, -15, 9, 13, '#5f8fe8'), (i * TAU) / 5)),
        E(0, -14, 6, 6, '#ffd23f')
      ),
      () => (
        P('M-18 44 L10 -40 M-6 44 L2 -42 M6 44 L-4 -42 M18 44 L-12 -40', null, '#d9c07a', 7),
        P('M-14 4 L14 4', null, '#ef4b45', 9)
      ),
      () => (
        P('M-26 -34 H26 M-26 34 H26', null, '#c98544', 12),
        P('M-19 -26 H19 V26 H-19Z', '#5f8fe8'),
        P('M-19 -14 L19 -8 M-19 0 L19 6 M-19 14 L19 20', null, '#9db9f2', 4)
      ),
      () => (
        P('M-40 -26 H40 V26 H-40Z', '#5f8fe8'),
        P('M-40 -10 H40 M-40 8 H40 M-20 -26 V26 M0 -26 V26 M20 -26 V26', null, '#9db9f2', 4)
      ),
      () => (
        P('M-26 -22 Q0 4 26 -22', null, '#5f8fe8', 18),
        P('M12 -10 L20 36', null, '#5f8fe8', 18),
        P('M4 22 L30 18', null, '#ffd23f', 6),
        P('M14 46 L15 40 M22 45 L22 39 M30 44 L28 38', null, '#ffd23f', 4)
      ),
    ],
  },
  {
    name: ['Ракета з піску', 'The rocket in the sand'],
    ask: [
      'Крабик знайшов у піску уламки ракети. Складімо її та полетімо!',
      'A little crab found pieces of a rocket in the sand. Let’s build it and fly!',
    ],
    end: [
      'П’ять, чотири, три, два, один… Крабик махає клешнею з ілюмінатора!',
      'Five, four, three, two, one… The crab is waving a claw from the window!',
    ],
    s: [
      () => hull(),
      () => (hull(), nose()),
      () => (fins(), hull(), nose()),
      () =>
        at(
          0,
          -8,
          0.9,
          () => (P('M-14 36 L0 64 L14 36Z', '#ff9a3c'), P('M-7 36 L0 50 L7 36Z', '#ffd23f'), fins(), hull(), nose()),
        ),
      () => (
        E(-26, -30, 14, 14, '#ffe88a'),
        at(8, 2, 0.62, () => (P('M-14 36 L0 76 L14 36Z', '#ff9a3c'), fins(), hull(), nose()), 0.6),
        E(-34, 26, 3, 3, '#ffd23f'),
        E(34, -36, 3, 3, '#ffd23f')
      ),
    ],
  },
  {
    name: ['Яблучне варення', 'Apple jam'],
    ask: [
      'До зими треба зварити варення. Але спочатку… що спочатку?',
      'We need to make jam before winter. But first… what comes first?',
    ],
    end: ['Баночка варення чекає на зиму. Ну, половина баночки.', 'The jar of jam is waiting for winter. Well, half a jar.'],
    s: [
      () => (
        P('M-38 30 Q0 10 38 -20', null, '#8a5f3c', 8),
        [0, 1, 2, 3, 4].forEach((i) => at(0, 0, 1, () => E(0, -14, 10, 12, '#ffc9da'), (i * TAU) / 5)),
        E(0, 0, 7, 7, '#ffd23f')
      ),
      () => at(0, 4, 0.62, () => apple('#9fce5a')),
      () => apple('#e8463f'),
      () => (
        P('M-36 -8 H36 V26 Q34 38 0 38 Q-34 38 -36 26Z', '#8a8fa3'),
        P('M-48 4 H-36 M36 4 H48', null, '#5f6478', 9),
        E(0, -8, 36, 9, '#d9483f'),
        P('M-10 -24 q-7 -9 0 -18 M12 -24 q-7 -9 0 -18', null, '#a9bccb', 5)
      ),
      () => (
        P('M-26 -22 H26 Q32 -16 30 0 V30 Q30 42 18 42 H-18 Q-30 42 -30 30 V0 Q-32 -16 -26 -22Z', '#d9483f'),
        P('M-28 -36 H28 V-22 H-28Z', '#ffd23f'),
        P('M-18 2 H18 V26 H-18Z', '#fff8ea'),
        at(0, 14, 0.28, () => apple('#e8463f'))
      ),
    ],
  },
  {
    name: ['Хто це спить?', 'Who is sleeping there?'],
    ask: [
      'На листочку крихітне яєчко. Угадай, ким воно стане, і склади всю історію!',
      'There is a tiny egg on a leaf. Guess what it will become and put the whole story together!',
    ],
    end: [
      'Метелик розправив крила. Хто б подумав, що він був гусінню!',
      'The butterfly spread its wings. Who would think it used to be a caterpillar!',
    ],
    s: [
      () => (
        P('M-42 24 Q-30 -32 42 -26 Q36 36 -42 24Z', '#7cc06a'),
        P('M-42 24 L20 -8', null, '#4fa35b', 4),
        E(4, -8, 7, 8, '#fff8ea')
      ),
      () => (
        P('M-46 34 H46', null, '#7cc06a', 9),
        at(
          0,
          14,
          0.62,
          sticker(
            () => (
              [0, 1, 2].forEach((i) => E(-26 + i * 18, 0, 13, 14, i % 2 ? '#a5d65a' : '#c5e77a')),
              E(28, -8, 15, 15, '#a5d65a'),
              eye(32, -10, 4)
            ),
            4,
          ),
        )
      ),
      () => (
        P('M-46 36 H46', null, '#7cc06a', 9),
        sticker(
          () => (
            [0, 1, 2, 3].forEach((i) => E(-34 + i * 17, 14 - (i % 2) * 8, 14, 16, i % 2 ? '#a5d65a' : '#c5e77a')),
            E(30, -4, 17, 17, '#a5d65a'),
            eye(34, -7, 4.5),
            P('M24 -20 L20 -34 M36 -20 L40 -34', null, INK, 4)
          ),
          3,
        )()
      ),
      () => (
        P('M-40 -38 H40', null, '#8a5f3c', 9),
        P('M0 -36 V-26', null, '#c9b896', 5),
        P('M0 -28 Q26 -14 16 18 Q8 40 0 44 Q-8 40 -16 18 Q-26 -14 0 -28Z', '#c9b06a'),
        P('M-17 -6 Q0 4 17 -6 M-17 12 Q0 22 17 12', null, '#a18a48', 4)
      ),
      sticker(
        () => (
          [-1, 1].forEach(
            (s) => (
              E(s * 23, -13, 21, 23, '#ff8a3c', s * 0.4),
              E(s * 18, 19, 15, 17, '#ffd23f', s * -0.3),
              E(s * 25, -15, 7, 8, '#fff8ea')
            ),
          ),
          E(0, 4, 6, 28, INK),
          P('M-2 -22 L-10 -38 M2 -22 L10 -38', null, INK, 4)
        ),
        3,
      ),
    ],
  },
];
let cards = [], // у якому порядку лежать картки внизу
  put = 0,
  misses = 0,
  fly = null,
  shake = null,
  slots = [],
  tiles = [],
  A = 1, // розмір клітинки вгорі
  B = 1; // розмір картки внизу
const count = () => LEVELS[lv].s.length;
function start(i) {
  put = misses = 0;
  fly = shake = null;
  cards = LEVELS[i].s.map((_, j) => j);
  // не лишаємо картки вже складеними по порядку
  do cards.sort(() => Math.random() - 0.5);
  while (cards.every((c, j) => c == j));
}
function place() {
  const n = count(),
    wide = W > H,
    t = 74 * U;
  A = Math.min(((W - 20) / n) * 0.94, H * (wide ? 0.3 : 0.17), 130 * U);
  slots = Array.from({ length: n }, (_, i) => ({ x: W / 2 + (i - (n - 1) / 2) * A * 1.06, y: t + A / 2 }));
  const from = t + A + 16,
    room = H - from - 12,
    cols = wide ? n : 2,
    rows = Math.ceil(n / cols);
  B = Math.min((W - 24) / cols / 1.06, room / rows / 1.06, 190 * U);
  tiles = Array.from({ length: n }, (_, i) => {
    const r = (i / cols) | 0,
      inRow = r == rows - 1 ? n - r * cols : cols;
    return { x: W / 2 + ((i % cols) - (inRow - 1) / 2) * B * 1.06, y: from + room / 2 + (r - (rows - 1) / 2) * B * 1.06 };
  });
}
const look = () => ({ cards, put, misses, tiles, slots, A, B });
function pick(j) {
  const c = cards[j];
  if (c < put) return;
  idle = 0;
  if (c != put) {
    misses++;
    slips++;
    shake = { j, t: 0.5 };
    tone(220, 0.18, 'sine', 0.08, 180);
    tell(tr('Це буде пізніше.', 'That comes later.'));
    return;
  }
  misses = 0;
  fly = { c, t: 0, x: tiles[j].x, y: tiles[j].y };
  put++;
  tone(392 * 2 ** (put / 7), 0.3, 'triangle', 0.14);
  tell(tr(`${put} з ${count()}`, `${put} of ${count()}`));
}
function play(dt) {
  if (shake && (shake.t -= dt) < 0) shake = null;
  if (fly && (fly.t += dt * 3) >= 1) {
    const p = slots[fly.c];
    burst(p.x, p.y, 9, ['#ffd23f', '#fff8ea', '#58b56c']);
    fly = null;
    if (put == count()) win();
  }
}
const sq = (x, y, s, fill, line, w) =>
  at(x, y, s / 100, () =>
    P('M-34 -48 H34 Q48 -48 48 -34 V34 Q48 48 34 48 H-34 Q-48 48 -48 34 V-34 Q-48 -48 -34 -48Z', fill, line, w),
  );
const label = (t, x, y, s, c) => {
  g.fillStyle = c;
  g.font = `800 ${s}px "Shantell Sans",system-ui,sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(t, x, y);
};
function snail() {
  P('M-86 50 Q-96 30 -70 30 L44 30 Q56 0 54 -30 Q56 -54 76 -50 Q96 -46 92 -18 Q88 50 40 50Z', '#f2c38a');
  E(-14, -4, 50, 48, '#c9764a');
  E(-14, -4, 34, 32, '#e8a06f');
  P('M-14 -4 Q-2 -14 -14 -20 Q-34 -20 -34 0 Q-30 20 -8 18', null, '#c9764a', 7);
  P('M68 -48 L60 -76 M82 -46 L88 -74', null, '#f2c38a', 7);
  for (const x of [60, 88]) (E(x, -80, 9, 10, '#fff'), eye(x + 1, -79, 5));
  P('M66 -22 Q76 -12 86 -24', null, INK, 5);
}
snail = sticker(snail, 5);
function scene() {
  g.fillStyle = '#dff0c8';
  g.fillRect(0, 0, W, H);
  E(W * 0.15, H * 1.02, W * 0.8, H * 0.24, '#c3e0a4');
  E(W * 0.95, H * 1.05, W * 0.7, H * 0.26, '#b3d592');
  if (mode == 'title') {
    const s = Math.min(W / 400, H / 640);
    [0, 1, 2, 3].forEach((i) => {
      const x = W / 2 + (i - 1.5) * 88 * s,
        y = H * 0.36 + (calm ? 0 : Math.sin(T * 2 + i) * 5 * s);
      sq(x, y, 84 * s, '#fff8ea');
      at(x, y, s * 0.68, LEVELS[0].s[i]);
    });
    return at(W / 2 + (calm ? 0 : Math.sin(T * 0.6) * 24 * s), H * 0.57, s * 1.3, snail);
  }
  const n = count(),
    joy = mode == 'joy',
    hint = mode == 'play' && !fly && (misses > 1 || idle > 6) ? cards.indexOf(put) : -1;
  P(`M${slots[0].x} ${slots[0].y} L${slots[n - 1].x} ${slots[n - 1].y}`, null, '#fff8ea', A * 0.2);
  slots.forEach((p, i) => {
    const full = i < put && fly?.c != i,
      up = joy && !calm ? Math.max(0, Math.sin(T * 6 - i)) * A * 0.12 : 0;
    sq(p.x, p.y - up, A, full ? '#fff8ea' : '#f3f9e8', full ? '#58b56c' : '#a9c98a', 4);
    if (full) at(p.x, p.y - up, A / 122, LEVELS[lv].s[i]);
    else label(i + 1, p.x, p.y, A * 0.42, '#8fb070');
  });
  cards.forEach((c, j) => {
    if (c < put) return;
    const p = tiles[j],
      dx = shake?.j == j && !calm ? Math.sin(shake.t * 40) * 8 : 0;
    if (hint == j) sq(p.x, p.y, B * (1.05 + (calm ? 0 : Math.sin(T * 6) * 0.03)), '#ffd23f');
    sq(p.x + dx, p.y + 4, B * 0.96, '#0002');
    sq(p.x + dx, p.y, B * 0.96, '#fff8ea');
    at(p.x + dx, p.y, B / 122, LEVELS[lv].s[c]);
  });
  if (fly) {
    const k = 1 - (1 - fly.t) ** 2,
      p = slots[fly.c],
      s = B + (A - B) * k,
      x = fly.x + (p.x - fly.x) * k,
      y = fly.y + (p.y - fly.y) * k;
    sq(x, y, s, '#fff8ea');
    at(x, y, s / 122, LEVELS[lv].s[fly.c]);
  }
  if (joy)
    at(
      W / 2 + (calm ? 0 : Math.sin(T * 3) * 16),
      slots[0].y + A / 2 + (H - slots[0].y - A / 2) * 0.5,
      Math.min(W / 300, (H - slots[0].y - A) / 210),
      snail,
    );
  if (hint >= 0) at(tiles[hint].x + B * 0.2, tiles[hint].y + B * 0.3, B / 130, hand);
}
const portrait = (i, done) => {
  at(84, 122, 0.78, snail);
  sq(232, 96, 112, '#fff8ea', '#a9c98a', 4);
  if (done) at(232, 96, 0.92, LEVELS[i].s.at(-1));
  else label('?', 232, 100, 70, '#58a05c');
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play' || fly) return;
  const j = tiles.findIndex((p, j) => cards[j] >= put && Math.max(Math.abs(p.x - e.clientX), Math.abs(p.y - e.clientY)) < B / 2);
  if (j >= 0) pick(j);
});
keys(() => !fly && put < count() && pick(cards.indexOf(put)));
addEventListener(
  'keydown',
  (e) => mode == 'play' && !fly && e.target == cv && +e.key > 0 && +e.key <= count() && pick(e.key - 1),
);
titled('Що за чим?', 'What Comes Next?');
cv.setAttribute(
  'aria-label',
  tr('Картки. Клавіші 1–5 вибирають картку, пробіл бере правильну.', 'Cards. Keys 1–5 pick a card, Space takes the right one.'),
);
levels('order');
