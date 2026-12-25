/* Ліки для мишки: лікар намалював квітку, треба знайти таку саму серед схожих. */
const REST = ['Мишка вже спить', 'The mouse is asleep'];
// f: [пелюстки, колір, серединка, форма]; форма: o круглі, l довгі, h сердечка
const LEVELS = [
  {
    bg: 'field',
    n: 4,
    f: [5, '#ff6f91', '#ffd23f', 'o'],
    diff: ['c'],
    name: ['Рецепт із загадкою', 'A puzzling recipe'],
    ask: [
      'Мишка кашляє. Лікарка Сова намалювала квітку й полетіла. Знайди таку саму!',
      'The mouse has a cough. Doctor Owl drew a flower and flew away. Find one just like it!',
    ],
    end: [
      'Пахне гарно, але кашель не минув. Шукаймо далі!',
      'It smells lovely, but the cough is still there. Let’s keep looking!',
    ],
  },
  {
    bg: 'mill',
    n: 5,
    f: [3, '#ef4b45', '#ffe08a', 'o'],
    diff: ['c', 'n'],
    name: ['Поле з вітряком', 'The windmill field'],
    ask: [
      'Лисеня поїхало потягом туди, де поля смугасті від квітів. Дивись на колір і пелюстки!',
      'The fox cub took a train to where fields are striped with flowers. Look at the colours and petals!',
    ],
    end: ['Вітряк помахав крилами: «Не та! Спробуй біля моря!»', 'The windmill waved its arms: “Not this one! Try the seaside!”'],
  },
  {
    bg: 'sea',
    n: 6,
    f: [8, '#a06fd6', '#ffd23f', 'l'],
    diff: ['c', 'n', 's'],
    name: ['Квіти під водою', 'Flowers under water'],
    ask: [
      'На дні моря теж щось цвіте! Чи є тут потрібна квітка?',
      'Something is blooming on the sea floor too! Is our flower here?',
    ],
    end: ['Квітка ворухнулася й попливла. Ой, то була не квітка!', 'The flower wiggled and swam away. Oh, it was not a flower!'],
  },
  {
    bg: 'jungle',
    n: 6,
    f: [6, '#ff9a3c', '#ef4b45', 'h'],
    diff: ['c', 'n', 's', 'm'],
    name: ['Папужині джунглі', 'Parrot jungle'],
    ask: [
      'У джунглях квіти більші за лисеня. Дивись уважно: вони дуже схожі!',
      'In the jungle the flowers are bigger than a fox cub. Look closely: they are very alike!',
    ],
    end: ['Папуга сказав: «Гар-р-рна! Але не лікувальна».', 'The parrot said: “Prrretty! But it is not a medicine.”'],
  },
  {
    bg: 'ice',
    n: 7,
    f: [6, '#8fd0f2', '#ffffff', 'l'],
    diff: ['n', 's', 'm'],
    name: ['Крижані квіти', 'Ice flowers'],
    ask: [
      'На півночі квіти з льоду. Знайди таку, як на малюнку, і не змерзни!',
      'In the far north flowers are made of ice. Find the one in the picture and stay warm!',
    ],
    end: [
      'Розтанула в лапках! Білий ведмідь подарував лисеняті шапку.',
      'It melted in his paws! A polar bear gave the fox cub a hat.',
    ],
  },
  {
    bg: 'garden',
    n: 8,
    f: [7, '#ffd23f', '#9a6a44', 'l'],
    diff: ['c', 'n', 's', 'm'],
    name: ['Найбільший сад', 'The biggest garden'],
    ask: [
      'Тут ростуть усі квіти світу. Ну, майже всі. Шукай!',
      'Every flower in the world grows here. Well, almost every one. Look around!',
    ],
    end: ['Садівник почухав потилицю: «А ви вдома дивилися?»', 'The gardener scratched his head: “Have you looked at home?”'],
  },
  {
    bg: 'home',
    n: 8,
    f: [9, '#ffffff', '#ffd23f', 'l'],
    diff: ['c', 'n', 's', 'm'],
    name: ['Під самим ґанком', 'Right by the porch'],
    ask: [
      'Лисеня повернулося додому сумне. Аж глядь: щось біле росте біля ґанку!',
      'The fox cub came home sad. But look: something white is growing by the porch!',
    ],
    end: [
      'Ромашка! Мишка випила чаю й одужала. Найкраще буває зовсім поруч.',
      'Camomile! The mouse drank the tea and got well. The best things can be very close.',
    ],
  },
];
const BG = {
  field: ['#cfeefb', '#a5d987', '#8fca70'],
  mill: ['#d9ecfb', '#9fd28a', '#86c077'],
  sea: ['#3f93bd', '#2f7ba3', '#f0d79a'],
  jungle: ['#8fd0a5', '#3f8f5a', '#2f7a4a'],
  ice: ['#bcd9ef', '#eaf5fd', '#d3e8f7'],
  garden: ['#fde9c4', '#b3d98a', '#9fca74'],
  home: ['#ffe3c9', '#a9d98c', '#94cc78'],
};
const PETALS = ['#ff6f91', '#ffd23f', '#6fb6ff', '#a06fd6', '#ff9a3c', '#ffffff', '#ef4b45'];
LEVELS.endless = (n) => {
  const [petals, middle] = shuffled(PETALS);
  return {
    bg: shuffled(Object.keys(BG).filter((k) => k != 'home'))[0],
    n: Math.min(8, 4 + n),
    f: [3 + ((Math.random() * 7) | 0), petals, middle, shuffled(['o', 'l', 'h'])[0]],
    diff: ['c', 'n', 's', 'm'].slice(0, 1 + n),
    name: ['Квіти без кінця', 'Endless Flowers'],
    ask: ['Шукай таку саму квітку, скільки хочеш!', 'Find the same flower as many times as you like!'],
  };
};
function bloom([n, c, m, s]) {
  for (let i = 0; i < n; i++)
    at(
      0,
      0,
      1,
      () => {
        if (s == 'o') P('M-15 -28 a15 17 0 1 0 30 0 a15 17 0 1 0 -30 0Z', c, INK, 3);
        if (s == 'l') P('M0 -8 Q-13 -30 0 -50 Q13 -30 0 -8Z', c, INK, 3);
        if (s == 'h') P('M0 -8 Q-24 -30 -12 -46 Q-3 -50 0 -40 Q3 -50 12 -46 Q24 -30 0 -8Z', c, INK, 3);
      },
      (i * TAU) / n,
    );
  P('M-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0Z', m, INK, 3);
}
let round = 0, // три знахідки на рівень
  opts = [],
  spots = [],
  misses = 0,
  shake = null,
  got = null,
  S = 1,
  R = 1;
const ROUNDS = 3,
  key = (f) => f.join();
function variant(f, diff) {
  const [n, c, m, s] = f,
    k = diff[(Math.random() * diff.length) | 0],
    any = (a, no) => shuffled(a.filter((x) => x != no))[0];
  if (k == 'c') return [n, any(PETALS, c), m, s];
  if (k == 'n') return [n > 5 ? n - 3 : n + 3, c, m, s];
  if (k == 's') return [n, c, m, any(['o', 'l', 'h'], s)];
  return [
    n,
    c,
    any(
      ['#ef4b45', '#ffd23f', '#58b56c', '#7a4a2b'].filter((x) => x != c),
      m,
    ),
    s,
  ];
}
function start(i) {
  round = misses = 0;
  got = shake = null;
  plant(i);
}
function plant(i = lv) {
  const L = LEVELS[i],
    all = [L.f],
    seen = new Set([key(L.f)]);
  for (let t = 0; all.length < amount(L.n, 3); t++) {
    const v = variant(t > 60 ? all[(Math.random() * all.length) | 0] : L.f, t > 40 ? ['c', 'n', 's', 'm'] : L.diff);
    if (!seen.has(key(v))) (seen.add(key(v)), all.push(v));
  }
  opts = shuffled(all);
  place();
}
function place() {
  const n = opts.length || 4,
    wide = W > H,
    from = H * (wide ? 0.34 : 0.3),
    room = H - from - 10,
    cols = wide ? Math.ceil(n / 2) : n > 6 ? 3 : 2,
    rows = Math.ceil(n / cols),
    left = wide ? W * 0.24 : 0;
  S = wide ? Math.min(W / 760, H / 400) : Math.min(W / 380, H / 640);
  R = Math.min((W - left) / cols / 2.25, room / rows / 2.35, 80 * U);
  spots = opts.map((_, i) => {
    const r = (i / cols) | 0,
      k = r == rows - 1 ? n - r * cols : cols;
    return {
      x: left + (W - left) / 2 + ((i % cols) - (k - 1) / 2) * ((W - left) / cols) * 0.96,
      y: from + ((r + 0.44) * room) / rows,
      r: R,
    };
  });
}
const look = () => ({ round, opts, spots, misses, good: opts.findIndex((f) => key(f) == key(LEVELS[lv].f)), busy: !!got });
function pick(i) {
  if (i < 0 || got) return;
  idle = 0;
  if (key(opts[i]) != key(LEVELS[lv].f)) {
    misses++;
    slips++;
    shake = { i, t: 0.5 };
    tone(230, 0.18, 'sine', 0.08, 180);
    return tell(tr('Схожа, але не така.', 'Similar, but not the same.'));
  }
  misses = 0;
  got = { i, t: 0 };
  tune([659, 880], 0.1);
  burst(spots[i].x, spots[i].y, 12, [opts[i][1], '#ffd23f', '#fff8ea']);
  tell(tr(`Є! ${round + 1} з ${ROUNDS}`, `Yes! ${round + 1} of ${ROUNDS}`));
}
function play(dt) {
  if (shake && (shake.t -= dt) < 0) shake = null;
  if (!got || (got.t += dt * 1.6) < 1) return;
  got = null;
  if (++round == ROUNDS) return win();
  plant();
}
function land(k) {
  const [a, b, c] = BG[k],
    y = H * (W > H ? 0.36 : 0.32);
  g.fillStyle = a;
  g.fillRect(0, 0, W, H);
  if (k == 'sea')
    for (let i = 0; i < 12; i++)
      E((i * 83) % W, calm ? (i * 61) % H : H - ((i * 61 + T * 26) % H), 5 + (i % 3) * 3, 5 + (i % 3) * 3, '#ffffff55');
  else
    E(W * (mode == 'title' ? 0.14 : 0.86), y * (mode == 'title' ? 0.8 : 0.36), C * 0.7, C * 0.7, k == 'ice' ? '#fff' : '#ffe27a');
  if (k == 'mill')
    at(W * 0.8, y * 0.94, C / 46, () => {
      P('M-22 0 L-14 -72 H14 L22 0Z', '#fff8ea', INK, 4);
      for (let i = 0; i < 4; i++)
        at(0, -70, 1, () => P('M-5 0 V-46 H12 V-6Z', '#ef8a6a', INK, 3), (calm ? 0 : T * 0.5) + (i * TAU) / 4);
    });
  if (k == 'ice') P(`M${W * 0.5} ${y | 0} l40 -60 l34 40 l26 -30 l40 50Z`, '#fff');
  if (k == 'home')
    at(
      W * 0.78,
      y * 0.95,
      C / 50,
      () => (
        P('M-46 0 V-54 H46 V0Z', '#f3cf8e', INK, 4),
        P('M-58 -50 L0 -98 L58 -50Z', '#c9502f', INK, 4),
        P('M-12 0 V-32 H12 V0Z', '#8a5f3c', INK, 3)
      ),
    );
  E(W * 0.25, y * 1.1, W * 0.6, y * 0.2, b);
  E(W * 0.85, y * 1.14, W * 0.6, y * 0.24, c);
  g.fillStyle = b;
  g.fillRect(0, y * 1.1, W, H);
  for (let i = 0; i < 14; i++) E((i * 113) % W, y * 1.25 + ((i * 59) % 100) * 0.01 * (H - y), 15, 5, c);
}
// рецепт на аркушику
function recipe(x, y, s, f) {
  at(x, y, s, () => (P('M-60 -62 H60 V62 H-60Z', '#fffdf4', '#c9b896', 5), E(0, -62, 9, 9, '#ef4b45')));
  at(x, y + 4 * s, s * 0.95, () => bloom(f));
}
function scene() {
  if (mode == 'title') {
    land('home');
    const s = Math.min(W / 400, H / 640);
    at(W / 2 + 78 * s, H * 0.68, s * 0.82, () => beast('fox', calm ? 0.01 : 0.4));
    at(W / 2 - 86 * s, H * 0.68, s * 0.62, () => beast('mouse'));
    P(
      `M${W / 2 - 122 * s} ${H * 0.68 - 82 * s} Q${W / 2 - 86 * s} ${H * 0.68 - 70 * s} ${W / 2 - 50 * s} ${H * 0.68 - 82 * s}`,
      null,
      '#ff6f91',
      15 * s,
    );
    return at(W / 2 - 2 * s, H * 0.62, s * 1.05, () => (P('M0 0 Q6 40 0 74', null, '#4fa35b', 8), bloom(LEVELS[6].f)));
  }
  const L = LEVELS[lv],
    joy = mode == 'joy',
    wide = W > H;
  land(L.bg);
  const hint = mode == 'play' && !got && (misses > 1 || idle > 8) ? look().good : -1;
  opts.forEach((f, i) => {
    const p = spots[i],
      dx = shake?.i == i && !calm ? Math.sin(shake.t * 40) * 8 : 0,
      mine = got?.i == i || (joy && key(f) == key(L.f));
    if (hint == i) E(p.x, p.y, R * 1.02, R * 1.02, '#fff3a0aa');
    P(`M${p.x | 0} ${p.y | 0} q${(R * 0.1) | 0} ${(R * 0.7) | 0} 0 ${(R * 1.12) | 0}`, null, '#3f8f4c', R * 0.1);
    at(p.x + dx, p.y, (R / 56) * (mine ? 1.15 : 1), () => bloom(f), calm ? 0 : Math.sin(T * 1.3 + i) * 0.08 + (mine ? T * 2 : 0));
  });
  const z = wide ? S * 0.95 : S * 0.86,
    rx = wide ? W * 0.12 : W * 0.5,
    ry = wide ? H * 0.42 : 74 * z + 14;
  if (!wide) at(W * 0.17, H * 0.31, S * 0.4, () => beast('fox', joy ? 1 : 0));
  recipe(rx, ry, z, L.f);
  for (let i = 0; i < ROUNDS; i++)
    at(rx + (i - 1) * 34 * z, ry + 84 * z, z * 0.24, () => (i < round || joy ? bloom(L.f) : E(0, 0, 34, 34, '#0002')));
  if (hint >= 0) at(spots[hint].x + R * 0.15, spots[hint].y + R * 0.35, R / 70, hand);
}
const portrait = (i, done) => {
  at(done && i == 6 ? 84 : 84, 188, 0.54, () => beast(done && i == 6 ? 'mouse' : 'fox', done ? 0.01 : 0));
  recipe(214, 104, 1.12, LEVELS[i].f);
};
cv.addEventListener('pointerdown', (e) => mode == 'play' && pick(near(spots, e, 1)));
keys(() => pick(look().good));
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && +e.key <= opts.length && pick(e.key - 1));
titled('Ліки для мишки', 'Medicine for the Mouse');
cv.setAttribute(
  'aria-label',
  tr(
    'Квіти. Клавіші 1–8 вибирають квітку, пробіл бере потрібну.',
    'Flowers. Keys 1–8 choose a flower, Space takes the right one.',
  ),
);
levels('flower');
