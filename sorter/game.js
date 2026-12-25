/* Сортер: кожну річ неси туди, де їй місце: за формою, кольором, розміром або тінню. Не туди: річ повертається, нічого не псується. */
const REST = ['Сортер відпочиває', 'The sorter is resting'];
// kind: що спільного в речі та її місця; what: речі рядками «місце: речі»
const LEVELS = [
  {
    kind: 'shade',
    what: ['circle', 'square', 'triangle'],
    name: ['Три віконця', 'Three little windows'],
    ask: ['Кожна фігурка має своє віконце. Перетягни її туди!', 'Every shape has its own window. Drag it there!'],
    end: ['Клац! Усі фігурки вдома.', 'Click! All the shapes are home.'],
  },
  {
    kind: 'hue',
    what: ['red: apple, strawberry, tomato', 'yellow: banana, lemon, cheese'],
    name: ['Червоне й жовте', 'Red and yellow'],
    ask: [
      'Червоне клади в червоний кошик, а жовте в жовтий.',
      'Put red things in the red basket and yellow ones in the yellow basket.',
    ],
    end: ['Оце врожай! Кольори не переплуталися.', 'What a harvest! No colour got lost.'],
  },
  {
    kind: 'size',
    what: ['0.55', '0.8', '1.1'],
    name: ['Три ведмедики', 'Three bears'],
    ask: [
      'Великий, середній і маленький. Знайди кожному ведмедикові його місце!',
      'Big, middle and small. Find the right place for each bear!',
    ],
    end: ['Кожен ведмедик там, де йому зручно.', 'Every bear is just where it is comfy.'],
  },
  {
    kind: 'shade',
    what: ['star', 'heart', 'oval', 'diamond'],
    name: ['Хитрі віконця', 'Tricky windows'],
    ask: ['Зірка, серце, овал і ромб. Куди кого?', 'A star, a heart, an oval and a diamond. Which goes where?'],
    end: ['Ти знаєш уже багато фігур!', 'You know lots of shapes now!'],
  },
  {
    kind: 'shade',
    what: ['giraffe', 'elephant', 'rooster', 'turtle'],
    name: ['Чия це тінь?', 'Whose shadow is this?'],
    ask: ['Тварини загубили свої тіні. Поверни кожній її тінь!', 'The animals have lost their shadows. Give each one its own!'],
    end: ['Тепер у кожного є тінь.', 'Now everyone has a shadow.'],
  },
  {
    kind: 'hue',
    what: ['green: cucumber, frog', 'blue: whale, dolphin', 'orange: carrot, orange'],
    name: ['Три кошики', 'Three baskets'],
    ask: ['Зелене, синє й помаранчеве. Розклади все за кольором!', 'Green, blue and orange. Sort everything by colour!'],
    end: ['У кожному кошику свій колір. Чудово!', 'Every basket has its own colour. Wonderful!'],
  },
  {
    kind: 'shade',
    what: ['plane', 'bicycle', 'rocket', 'ship', 'train'],
    name: ['Гараж тіней', 'The shadow garage'],
    ask: [
      'Хто літає, хто пливе, а хто їде. Знайди тінь для кожного!',
      'Some fly, some sail and some roll. Find a shadow for each!',
    ],
    end: ['Усі на місцях. Можна рушати!', 'Everyone is in place. Off we go!'],
  },
  {
    kind: 'shade',
    what: ['circle', 'square', 'triangle', 'star', 'heart', 'rectangle'],
    name: ['Великий сортер', 'The big sorter'],
    ask: ['Шість фігур і шість віконець. Ти впораєшся!', 'Six shapes and six windows. You can do it!'],
    end: ['Ти справжній майстер сортування!', 'You are a true sorting master!'],
  },
];
const ALL = Object.values(SETS).flat(),
  find = (k) => ALL.find((c) => c[1] == k),
  word = (k) => {
    const s = tr(find(k)[0], find(k)[1]);
    return s[0].toUpperCase() + s.slice(1);
  },
  TINT = { red: '#ef4b45', yellow: '#ffd23f', green: '#58b56c', blue: '#4d9fe0', orange: '#ff9a3c' };
const HUED = {
    red: ['apple', 'strawberry', 'tomato', 'cherry'],
    yellow: ['banana', 'lemon', 'cheese', 'chick'],
    green: ['cucumber', 'frog', 'cabbage'],
    blue: ['whale', 'dolphin'],
    orange: ['carrot', 'orange', 'fox'],
  },
  some = (list, n) => shuffled(list).slice(0, n);
LEVELS.endless = (n) => ({
  ...(n % 3 == 1
    ? { kind: 'hue', what: some(Object.keys(HUED), n > 4 ? 3 : 2).map((k) => `${k}: ${some(HUED[k], n > 4 ? 2 : 3).join(', ')}`) }
    : n % 3 == 2 && n < 6
      ? { kind: 'size', what: ['0.55', '0.8', '1.1'] }
      : {
          kind: 'shade',
          // тіні кольорів і цифр не впізнати
          what: some(
            Object.entries(SETS)
              .filter(([k]) => !/colours|digits/.test(k))
              .flatMap(([, s]) => s.map((c) => c[1])),
            Math.min(6, 3 + (n >> 1)),
          ),
        }),
  name: ['Сортер без кінця', 'The Endless Sorter'],
  ask: ['Клади речі на місця, скільки хочеш!', 'Put things in their places as long as you like!'],
});
let holes = [], // {k, x, y}
  things = [], // {k, to: номер місця, s: власний розмір, x, y, hx, hy, done}
  misses = 0,
  board = { x: 0, y: 0, w: 100, h: 100 },
  R = 40, // половина клітинки з місцем
  r = 40; // половина речі
const kind = () => LEVELS[lv].kind;
function start(i) {
  const { kind, what } = LEVELS[i];
  holes = shuffled(what.map((k, to) => ({ k: k.split(':')[0], to, x: 0, y: 0 })));
  things = shuffled(
    what.flatMap((w, to) =>
      (kind == 'hue' ? w.split(': ')[1].split(', ') : [kind == 'size' ? 'bear' : w]).map((k) => ({
        k,
        to,
        s: kind == 'size' ? +w / 1.1 : 1,
        done: false,
      })),
    ),
  );
  misses = 0;
}
// рівна сітка з n клітинок у прямокутнику; повертає половину клітинки
function grid(list, x, y, w, h, set) {
  const n = list.length || 1;
  let best = 0,
    cols = 1;
  for (let c = 1; c <= n; c++) {
    const s = Math.min(w / c, h / Math.ceil(n / c));
    if (s > best) ((best = s), (cols = c));
  }
  const rows = Math.ceil(n / cols),
    size = Math.min(best, 190 * U);
  list.forEach((q, i) => {
    const row = (i / cols) | 0,
      m = row == rows - 1 ? n - row * cols : cols;
    set(q, x + w / 2 + ((i % cols) - (m - 1) / 2) * Math.min(w / cols, size * 1.15), y + h / 2 + (row - (rows - 1) / 2) * size);
  });
  return size / 2;
}
function place() {
  const wide = W > H,
    top0 = 64 * U;
  board = wide ? { x: 12, y: top0, w: W * 0.52 - 18, h: H - top0 - 12 } : { x: 10, y: top0, w: W - 20, h: H * 0.54 - top0 };
  const b = board;
  R = grid(holes, b.x + 8, b.y + 8, b.w - 16, b.h - 16, (q, x, y) => ((q.x = x), (q.y = y)));
  r = wide
    ? grid(things, W * 0.52, top0, W * 0.48 - 12, H - top0 - 12, home1)
    : grid(things, 10, H * 0.54 + 10, W - 20, H * 0.46 - 22, home1);
  r = Math.min(r, R);
}
function home1(p, x, y) {
  p.hx = x;
  p.hy = y;
  if (p != held) ((p.x = x), (p.y = y));
}
const look = () => ({ things, holes, held, misses, size: R });
const goal = (p) => holes.find((q) => q.to == p.to);
function fits(p) {
  p.done = true;
  misses = idle = 0;
  const q = goal(p),
    left = things.filter((t) => !t.done).length;
  tune([523, 784], 0.08);
  burst(q.x, q.y, 9, ['#ffd23f', '#fff8ea', '#ff6f91']);
  tell(tr(`Є! Лишилося ${left}.`, `Yes! ${left} left.`));
  if (!left) return win();
  say(word(p.k), true);
}
function play(dt) {
  const k = Math.min(1, dt * 9);
  for (const p of things) if (p != held && !p.done) ((p.x += (p.hx - p.x) * k), (p.y += (p.hy - p.y) * k));
}
dragging(
  (x, y) => {
    const near = things.filter((p) => !p.done).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
    return near && Math.hypot(near.x - x, near.y - y) < Math.max(r * 1.2, 34 * U) ? near : null;
  },
  (p) => {
    const q = holes.map((h) => [Math.hypot(h.x - p.x, h.y - p.y), h]).sort((a, b) => a[0] - b[0])[0];
    if (q[0] > R * 1.1) return;
    if (q[1].to == p.to) return fits(p);
    misses++;
    slips++;
    tone(230, 0.15, 'sine', 0.07, 180);
    tell(tr('Сюди не підходить.', 'It does not fit here.'));
  },
);
// тінь малюнка: той самий контур одним кольором
const shades = {};
function shade(k) {
  if (!shades[k]) {
    const c = document.createElement('canvas'),
      old = g;
    c.width = c.height = 260;
    g = c.getContext('2d');
    g.lineCap = g.lineJoin = 'round';
    at(130, 130, 2.2, find(k)[2]);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#4a5a78';
    g.fillRect(0, 0, 260, 260);
    g = old;
    shades[k] = c;
  }
  g.drawImage(shades[k], -59, -59, 118, 118);
}
const basket = (c) => (
  P('M-34 -14 Q-30 -58 0 -58 Q30 -58 34 -14', null, INK, 11),
  P('M-34 -14 Q-30 -58 0 -58 Q30 -58 34 -14', null, c, 5),
  P('M-48 -16 H48 L38 40 Q0 50 -38 40Z', c, INK, 4),
  P('M-43 2 Q0 12 43 2 M-40 20 Q0 30 40 20', null, '#ffffff77', 4)
);
const thing = (p, x, y, s) => at(x, y, s * p.s, find(p.k)[2]);
function spot(q, z, inside = [], kind0 = kind()) {
  const k = kind0 == 'size' ? 'bear' : q.k;
  if (kind0 == 'hue') {
    at(q.x, q.y + 6 * z, z, () => {
      inside.forEach((p, i) => at((i - (inside.length - 1) / 2) * 30, -48, 0.6, find(p.k)[2]));
      basket(TINT[q.k]);
    });
    return;
  }
  E(q.x, q.y, z * 54, z * 54, '#fff8ea');
  at(q.x, q.y, z * 0.86 * (kind0 == 'size' ? +q.k / 1.1 : 1), () => (inside.length ? find(k)[2]() : shade(k)));
}
function backdrop() {
  g.fillStyle = '#d8f0e4';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) E((W * ((i * 37) % 100)) / 100, (H * ((i * 61 + 13) % 100)) / 100, 34 * U, 34 * U, '#ffffff66');
}
const box = (x, y, w, h) => {
  P(
    `M${x + 20} ${y} H${x + w - 20} Q${x + w} ${y} ${x + w} ${y + 20} V${y + h - 20} Q${x + w} ${y + h} ${x + w - 20} ${y + h} H${x + 20} Q${x} ${y + h} ${x} ${y + h - 20} V${y + 20} Q${x} ${y} ${x + 20} ${y}Z`,
    '#e2ac6b',
    INK,
    4,
  );
};
function scene() {
  backdrop();
  if (mode == 'title') {
    const s = Math.min(W / 340, H / (W > H ? 360 : 620));
    return at(W / 2, H * (W > H ? 0.5 : 0.52), s, () => {
      box(-120, -46, 240, 92);
      ['circle', 'square', 'star'].forEach((k, i) => {
        spot({ k, x: (i - 1) * 74, y: 0 }, 0.6, i == 1 ? [1] : [], 'shade');
        if (i != 1) at((i - 1) * 84, -92 + (calm ? 0 : Math.sin(T * 2 + i) * 6), 0.66, find(k)[2], (i - 1) * 0.15);
      });
    });
  }
  box(board.x, board.y, board.w, board.h);
  const z = R / 58;
  for (const q of holes)
    spot(
      q,
      z * (mode == 'joy' && !calm ? 1 + Math.sin(T * 9 + q.to) * 0.05 : 1),
      things.filter((p) => p.done && p.to == q.to),
    );
  for (const p of things) if (!p.done && p != held) thing(p, p.x, p.y, r / 54);
  const p = held || things.find((q) => !q.done);
  if (mode == 'play' && p && (misses > 1 || idle > 6)) {
    const q = goal(p),
      k = calm ? 1 : Math.min(1, (T % 2) / 1.3);
    g.strokeStyle = '#ff8a3d';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(q.x, q.y, R * 0.98, 0, TAU);
    g.stroke();
    if (!held) at(p.hx + (q.x - p.hx) * k, p.hy + (q.y - p.hy) * k + 10, 0.9 * U, hand);
  }
  if (held) thing(held, held.x, held.y, (r / 54) * 1.12);
}
const portrait = (i, done) => {
  const { kind, what } = LEVELS[i],
    list = what.slice(0, 3),
    step = list.length > 2 ? 88 : 110;
  box(10, 74, 280, 116);
  list.forEach((w, j) => {
    const k = w.split(':')[0],
      x = 150 + (j - (list.length - 1) / 2) * step,
      mine = kind == 'hue' ? w.split(': ')[1].split(', ') : [kind == 'size' ? 'bear' : w];
    spot({ k, x, y: 134 }, 0.74, done ? mine.map((k) => ({ k })) : [], kind);
    if (!done) at(x, 36, 0.62 * (kind == 'size' ? +w / 1.1 : 1), find(mine[0])[2]);
  });
};
keys(() => {
  const p = things.find((q) => !q.done);
  if (p) fits(p);
});
titled('Сортер', 'The Sorter');
cv.setAttribute(
  'aria-label',
  tr(
    'Сортер. Перетягуй кожну річ на її місце; пробіл кладе наступну.',
    'The sorter. Drag every thing to its place; Space places the next one.',
  ),
);
levels('sorter');
