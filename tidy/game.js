/* Чиста кімната: кожну річ віднеси на своє місце, а тоді витри плями ганчіркою. */
const REST = ['У чистій кімнаті всі поснули', 'Everyone is asleep in the tidy room'];
// n: скільки речей на кожне місце; spots: скільки плям
const LEVELS = [
  {
    to: ['toys', 'clothes'],
    n: 2,
    spots: 0,
    name: ['Де моя шкарпетка?', 'Where is my sock?'],
    ask: [
      'Булька не може знайти шкарпетку. Іграшки неси в скриню, а одяг у шафу!',
      'Bubbles cannot find her sock. Put the toys in the chest and the clothes in the wardrobe!',
    ],
    end: ['Шкарпетка знайшлася! Вона сиділа верхи на роботі.', 'The sock is found! It was riding the robot.'],
  },
  {
    to: ['toys', 'food'],
    n: 3,
    spots: 1,
    name: ['Після пікніка', 'After the picnic'],
    ask: [
      'Пікнік на килимі скінчився. Смачне в кошик, іграшки в скриню, а пляму витри!',
      'The carpet picnic is over. Food goes in the basket, toys in the chest, and wipe up the stain!',
    ],
    end: ['Чисто! І яблуко лишилося на вечерю.', 'All clean! And there is an apple left for supper.'],
  },
  {
    to: ['books', 'clothes'],
    n: 3,
    spots: 2,
    name: ['Читали під ковдрою', 'Reading under a blanket'],
    ask: [
      'Книжки люблять стояти на полиці, а одяг висіти в шафі.',
      'Books like to stand on a shelf and clothes like to hang in a wardrobe.',
    ],
    end: ['Полиця повна казок. Яку прочитаємо ввечері?', 'The shelf is full of stories. Which one shall we read tonight?'],
  },
  {
    to: ['toys', 'books', 'trash'],
    n: 2,
    spots: 2,
    name: ['Великий малюнок', 'The big drawing'],
    ask: [
      'Булька малювала цілий день. Папірці у смітник, решту на місця!',
      'Bubbles was drawing all day. Paper goes in the bin and the rest goes home!',
    ],
    end: ['А найкращий малюнок повісили на стіну.', 'And the best drawing went up on the wall.'],
  },
  {
    to: ['clothes', 'food', 'trash'],
    n: 3,
    spots: 3,
    name: ['Гості поїхали', 'The guests have left'],
    ask: ['Було весело, але який безлад! Розклади все по місцях.', 'It was fun, but what a mess! Put everything in its place.'],
    end: ['Чия це рукавиця? Доведеться знову кликати гостей!', 'Whose mitten is this? We will have to invite the guests again!'],
  },
  {
    to: ['toys', 'clothes', 'books', 'food'],
    n: 2,
    spots: 3,
    name: ['Чотири місця', 'Four places'],
    ask: ['Скриня, шафа, полиця, кошик. Ти вже знаєш, що куди!', 'Chest, wardrobe, shelf, basket. You know what goes where!'],
    end: ['Як швидко! Булька ледве встигала дивитися.', 'So fast! Bubbles could hardly keep up.'],
  },
  {
    to: ['toys', 'clothes', 'books', 'trash'],
    n: 3,
    spots: 4,
    name: ['Велике прибирання', 'The big clean-up'],
    ask: [
      'Завтра свято! Приберімо все-все, до останньої плямки.',
      'Tomorrow is a holiday! Let’s tidy everything, down to the last spot.',
    ],
    end: ['Кімната сяє! Тепер у ній є місце для танців.', 'The room is shining! Now there is space to dance.'],
  },
];
const book = (c) =>
  pic(() => {
    P('M-34 -38 H26 Q36 -38 36 -28 V38 H-24 Q-34 38 -34 28Z', c);
    P('M-32 28 Q-32 22 -24 22 H34 V34 H-24 Q-32 34 -32 28Z', '#fff8ea');
    P('M0 -24 L5 -13 L17 -12 L8 -4 L11 8 L0 2 L-11 8 L-8 -4 L-17 -12 L-5 -13Z', '#ffe27a');
  });
const paperBall = pic(() => {
  P('M-32 6 L-26 -20 L-6 -32 L18 -26 L34 -6 L28 20 L6 32 L-20 28Z', '#fff');
  P('M-26 -20 L-4 -8 L18 -26 M-4 -8 L4 12 L28 20 M4 12 L-20 28 M4 12 L-32 6', null, '#b9c2d6', 3);
});
const peel = pic(() => {
  P(
    'M0 -36 Q12 -10 38 8 Q44 18 34 22 Q14 16 4 2 Q8 22 -2 36 Q-12 36 -12 24 Q-10 8 -8 0 Q-20 16 -38 16 Q-46 8 -36 2 Q-14 -10 -8 -36Z',
    '#ffd23f',
  );
  P('M-8 -36 H0', null, '#7a4a2b', 8);
});
const carton = pic(() => {
  P('M10 -30 L18 -48 H28', null, '#ff6f91', 5);
  P('M-22 -30 H22 L26 40 H-26Z', '#8fd18a');
  E(0, 6, 13, 13, '#ff9a2e');
});
// місця: назва, що там живе, малюнок (низ у точці 0,50) і підказка, коли річ чужа
const HOME4 = {
  toys: {
    of: () => SETS.toys,
    tip: ['Це іграшка. Вона живе в скрині.', 'This is a toy. It lives in the chest.'],
    draw: () => {
      P('M-42 -14 Q-42 -36 0 -36 Q42 -36 42 -14Z', '#ff8a3d');
      P('M-42 -14 H42 V48 H-42Z', '#ffb14a');
      P('M0 0 L6 13 L20 14 L9 23 L13 37 L0 29 L-13 37 L-9 23 L-20 14 L-6 13Z', '#fff8ea');
    },
  },
  clothes: {
    of: () => SETS.clothes,
    tip: ['Це одяг. Йому місце в шафі.', 'These are clothes. They belong in the wardrobe.'],
    draw: () => {
      P('M-36 48 V-60 H36 V48Z', '#8fc4f2');
      P('M0 -58 V46', null, INK, 4);
      E(-7, 2, 4, 4, INK);
      E(7, 2, 4, 4, INK);
      P('M-32 -28 L-18 -40 L-4 -28Z', null, '#fff8ea', 4);
      P('M10 -40 L15 -44 H21 L26 -40 L23 -34 V-22 H13 V-34Z', '#fff8ea');
    },
  },
  books: {
    of: () => ['#ef4b45', '#4d9fe0', '#58b56c', '#a06fd6'].map((c) => ['книжка', 'book', BOOKS[c]]),
    tip: ['Це книжка. Вона стоїть на полиці.', 'This is a book. It stands on the shelf.'],
    draw: () => {
      P('M-42 48 V-50 H42 V48Z', '#c98a55');
      P('M-34 -42 H34 V-6 H-34Z M-34 4 H34 V40 H-34Z', '#7a4a2b');
      [
        ['#ffd23f', -30],
        ['#6fb6ff', -18],
        ['#ff8fb8', -6],
      ].forEach(([c, x]) => P(`M${x} -36 h10 v29 h-10Z`, c));
      P('M8 10 h10 v29 h-10Z', '#58b56c');
      P('M20 12 h10 v27 h-10Z', '#ffd23f');
    },
  },
  food: {
    of: () => [...SETS.garden, ...SETS.food.slice(0, 5)],
    tip: ['Це смачне. Клади в кошик.', 'This is food. Put it in the basket.'],
    draw: () => {
      P('M-34 0 Q-32 -46 0 -46 Q32 -46 34 0', null, '#a5713f', 8);
      P('M-44 -4 H44 L34 48 H-34Z', '#e0a862');
      P('M-38 12 H38 M-35 28 H35 M-16 0 L-12 46 M16 0 L12 46', null, '#a5713f', 4);
      E(0, -12, 9, 9, '#ef4b45');
    },
  },
  trash: {
    of: () => [
      ['папірець', 'paper', paperBall],
      ['шкірка', 'peel', peel],
      ['коробочка', 'carton', carton],
    ],
    tip: ['Це сміття. Його — у смітник.', 'This is rubbish. It goes in the bin.'],
    draw: () => {
      P('M-32 -20 H32 L26 48 H-26Z', '#9aa3b5');
      P('M-38 -32 H38 V-18 H-38Z', '#7f889c');
      P('M-10 -34 V-42 H10 V-34', null, INK, 5);
      P('M-13 -6 L-11 36 M0 -6 V36 M13 -6 L11 36', null, '#6b7388', 5);
    },
  },
};
const BOOKS = Object.fromEntries(['#ef4b45', '#4d9fe0', '#58b56c', '#a06fd6'].map((c) => [c, book(c)]));
for (const k in HOME4) HOME4[k].draw = pic(HOME4[k].draw, 3);
LEVELS.endless = (n) => ({
  to: shuffled(Object.keys(HOME4)).slice(0, Math.min(4, 2 + (n >> 1))),
  n: 2 + (n % 2),
  spots: Math.min(4, n),
  name: ['Прибирання без кінця', 'Endless Tidying'],
  ask: ['Розкладай речі по місцях, скільки хочеш!', 'Put things in their places as long as you like!'],
});
let things = [], // {kind, c, x, y, hx, hy, s, in}
  boxes = [], // {kind, x, y, s, hop, got}
  dirt = [], // {x, y, r, left}
  cloth = null,
  misses = 0,
  floor = 0;
function start(i) {
  const L = LEVELS[i];
  misses = 0;
  held = cloth = null;
  boxes = L.to.map((kind) => ({ kind, hop: 0, got: [] }));
  things = shuffled(
    L.to.flatMap((kind) =>
      shuffled(HOME4[kind].of())
        .slice(0, amount(L.n, 1))
        .map((c) => ({ kind, c, in: false })),
    ),
  );
  if (!i) things.find((t) => t.kind == 'clothes').c = SETS.clothes[7];
  dirt = Array.from({ length: L.spots }, (_, j) => ({ j, left: 1 }));
}
function place() {
  const wide = W > H;
  floor = H * (wide ? 0.46 : 0.4);
  if (mode == 'title') return;
  const n = boxes.length,
    s = Math.min((W - 16) / n / 100, (floor - 62 * U) / (wide ? 104 : 118), 1.7 * U);
  boxes.forEach((b, i) =>
    Object.assign(b, { s, x: W / 2 + (i - (n - 1) / 2) * Math.min((W - 8) / n, 150 * s), y: floor - 38 * s }),
  );
  const from = floor + 22 * s,
    ah = H - from - 6,
    m = things.length;
  let best = 0,
    cols = 1;
  for (let c = 1; c <= m; c++) {
    const k = Math.min((W - 12) / c, ah / Math.ceil(m / c));
    if (k > best) ((best = k), (cols = c));
  }
  const rows = Math.ceil(m / cols),
    k = Math.min(best / 112, 1.3 * U);
  things.forEach((t, j) => {
    const r = (j / cols) | 0,
      q = r == rows - 1 ? m - r * cols : cols;
    t.s = k;
    t.hx = W / 2 + ((j % cols) - (q - 1) / 2) * ((W - 12) / cols);
    t.hy = from + ((r + 0.5) * ah) / rows;
    if (t != held) ((t.x = t.hx), (t.y = t.hy));
  });
  const r = Math.min(ah * 0.2, W * 0.13, 70 * U);
  dirt.forEach((d) => Object.assign(d, { r, x: W * [0.27, 0.74, 0.3, 0.72][d.j], y: from + ah * [0.27, 0.32, 0.74, 0.78][d.j] }));
}
const wiping = () => things.every((t) => t.in),
  look = () => ({ things, boxes, dirt, misses, held, wiping: wiping() });
const boxAt = (x, y) => boxes.find((b) => Math.abs(x - b.x) < 52 * b.s && Math.abs(y - b.y) < 66 * b.s);
function store(t) {
  const b = boxes.find((b) => b.kind == t.kind);
  t.in = true;
  b.got.push(t.c);
  b.hop = 1;
  misses = idle = 0;
  tune([587, 880], 0.08);
  burst(b.x, b.y - 30 * b.s, 9, ['#ffd23f', '#fff8ea', '#ff6f91']);
  const left = things.filter((t) => !t.in).length;
  tell(tr(`На місці! Лишилося ${left}.`, `Put away! ${left} left.`));
  if (!left) {
    if (!dirt.length) return win();
    const s = tr('А тепер витри плями!', 'Now wipe up the stains!');
    tell(s);
    say(s);
  }
}
function wipe(d, k) {
  idle = 0;
  d.left -= k;
  if (d.left > 0) return;
  d.left = 0;
  tone(880, 0.2, 'sine', 0.1, 1320);
  burst(d.x, d.y, 10, ['#ffffff', '#bfe6fb', '#ffd23f']);
  if (dirt.every((d) => !d.left)) win();
}
function play(dt) {
  for (const b of boxes) b.hop = Math.max(0, b.hop - dt * 2.5);
  for (const t of things)
    if (t != held && !t.in) {
      t.x += (t.hx - t.x) * Math.min(1, dt * 9);
      t.y += (t.hy - t.y) * Math.min(1, dt * 9);
    }
}
dragging(
  (x, y) => {
    let best = null,
      d0 = 1e9;
    for (const t of things) {
      const d = Math.hypot(t.x - x, t.y - y);
      if (!t.in && d < d0 && d < Math.max(62 * t.s, 34 * U)) ((best = t), (d0 = d));
    }
    return best;
  },
  (t) => {
    const b = boxAt(t.x, t.y);
    if (!b) return;
    if (b.kind == t.kind) return store(t);
    misses++;
    slips++;
    tone(230, 0.18, 'sine', 0.08, 180);
    const s = tr(...HOME4[t.kind].tip);
    tell(s);
    say(s);
  },
);
// ганчірка: тре там, де водять пальцем
cv.addEventListener('pointerdown', (e) => mode == 'play' && wiping() && (cloth = { x: e.clientX, y: e.clientY }));
addEventListener('pointermove', (e) => {
  if (!cloth || mode != 'play') return;
  const d = dirt.find((d) => d.left && Math.hypot(d.x - e.clientX, d.y - e.clientY) < d.r * 1.35);
  if (d) wipe(d, Math.min(0.2, Math.hypot(e.clientX - cloth.x, e.clientY - cloth.y) / (d.r * 6)));
  cloth = { x: e.clientX, y: e.clientY };
});
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => (cloth = null));
const rag = () => (
  P('M-30 -16 Q-10 -28 6 -18 Q24 -28 32 -10 Q26 6 32 18 Q8 28 -6 18 Q-22 28 -32 14 Q-24 0 -30 -16Z', '#ff8fb8', INK, 4),
  P('M-16 -6 L-4 8 M4 -8 L16 6', null, '#fff8ea', 5)
);
const stain = (d) => {
  g.globalAlpha = 0.25 + d.left * 0.6;
  at(
    d.x,
    d.y,
    (d.r / 50) * (0.55 + d.left * 0.45),
    () => (
      E(0, 0, 44, 30, '#8a5a34'),
      E(-34, 16, 13, 9, '#8a5a34'),
      E(36, -12, 14, 10, '#8a5a34'),
      E(20, 24, 12, 8, '#8a5a34'),
      E(-12, -8, 12, 6, '#b98a5c')
    ),
  );
  g.globalAlpha = 1;
};
function room4() {
  g.fillStyle = '#ffe9c4';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffdfae';
  for (let x = 0; x < W; x += 64 * U) g.fillRect(x, 0, 28 * U, floor);
  g.fillStyle = '#d9a873';
  g.fillRect(0, floor, W, H);
  g.fillStyle = '#c99560';
  for (let y = floor + 40 * U; y < H; y += 48 * U) g.fillRect(0, y, W, 4);
  g.fillStyle = '#fff8ea';
  g.fillRect(0, floor - 9 * U, W, 9 * U);
}
function scene() {
  room4();
  if (mode == 'title') {
    const s = Math.min(W / 400, H / 640),
      y = H * (W > H ? 0.72 : 0.6);
    at(W / 2 - 20 * s, y, s * 0.85, () => beast('raccoon', calm ? 0.01 : 0.4, true));
    at(W / 2 + 118 * s, y - 50 * s, s * 1.05, HOME4.toys.draw);
    at(W / 2 - 140 * s, y - 36 * s, s * 0.8, SETS.toys[0][2]);
    at(W / 2 + 64 * s, y - 118 * s + (calm ? 0 : Math.sin(T * 5) * 6 * s), s, rag, 0.2);
    return;
  }
  const joy = mode == 'joy';
  for (const b of boxes) {
    const up = calm ? 0 : Math.sin(b.hop * Math.PI) * 12 * b.s;
    // що вже прибрали, визирає згори
    b.got
      .slice(-3)
      .forEach((c, j, a) =>
        at(
          b.x + (j - (a.length - 1) / 2) * 27 * b.s,
          b.y - (b.kind == 'clothes' ? 62 : b.kind == 'books' ? 56 : 40) * b.s - up,
          b.s * 0.32,
          c[2],
        ),
      );
    at(b.x, b.y - up, b.s, HOME4[b.kind].draw);
  }
  if (wiping()) for (const d of dirt) d.left && stain(d);
  const help = mode == 'play' && (misses > 1 || idle > 7),
    t = held || things.find((t) => !t.in);
  if (help && t) {
    const b = boxes.find((b) => b.kind == t.kind);
    P(`M${b.x - 50 * b.s} ${b.y - 66 * b.s} h${100 * b.s} v${120 * b.s} h${-100 * b.s}Z`, null, '#ff8a3d', 5);
  }
  for (const q of things) if (!q.in && q != held) at(q.x, q.y, q.s, q.c[2]);
  if (help && t && !held) {
    const b = boxes.find((b) => b.kind == t.kind),
      k = calm ? 1 : Math.min(1, (T % 2) / 1.3);
    at(t.hx + (b.x - t.hx) * k, t.hy + (b.y - t.hy) * k + 10, 0.9 * U, hand);
  }
  if (held) at(held.x, held.y, held.s * 1.12, held.c[2]);
  if (wiping() && !joy) {
    const d = dirt.find((d) => d.left),
      k = calm ? 0 : Math.sin(T * 6);
    if (cloth) at(cloth.x, cloth.y, 1.1 * U, rag);
    else if (d) at(d.x + k * d.r * 0.5, d.y, 1.1 * U, () => (rag(), idle > 4 && at(12, 8, 0.8, hand)));
  }
  if (joy)
    at(W / 2, H * 0.94 - (calm ? 0 : Math.abs(Math.sin(T * 6)) * 14 * U), Math.min((H * 0.94 - floor) / 330, 1.1 * U), () =>
      beast('raccoon', 1, true),
    );
}
const portrait = (i, done) => {
  at(86, 196, 0.56, () => beast('raccoon', done ? 0.01 : 0, true));
  if (done) return at(214, 116, 1.25, HOME4[LEVELS[i].to[0]].draw);
  const of = LEVELS[i].to.map((k) => HOME4[k].of()[(i | 0) % 3][2]);
  of.slice(0, 3).forEach((f, j) => at([192, 256, 224][j], [70, 88, 152][j], 0.72, f, [-0.2, 0.2, 0][j]));
};
keys(() => {
  const t = things.find((t) => !t.in),
    d = dirt.find((d) => d.left);
  if (t) store(t);
  else if (d) wipe(d, 0.5);
});
titled('Чиста кімната', 'The Tidy Room');
cv.setAttribute(
  'aria-label',
  tr(
    'Кімната з розкиданими речами. Перетягуй їх на місця; пробіл прибирає наступну річ.',
    'A room with things lying around. Drag them to their places; Space puts away the next one.',
  ),
);
levels('tidy');
