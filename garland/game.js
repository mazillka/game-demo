/* Святкова гірлянда: побач візерунок і продовж його. Наприкінці ялинка засвічується. */
const REST = ['Звірята поснули під ялинкою', 'The animals fell asleep under the tree'];
// p: візерунок (номери з use), len: довжина, gaps: скільки останніх місць порожні
const LEVELS = [
  {
    p: 'ab',
    use: ['redball', 'yelball'],
    len: 6,
    gaps: 2,
    who: ['hare'],
    name: ['Тсс, це сюрприз!', 'Shh, it is a surprise!'],
    ask: [
      'Поки всі сплять, зайчиха прикрашає ялинку. Червона, жовта, червона… Що далі?',
      'While everyone sleeps, the hare is decorating a tree. Red, yellow, red… What comes next?',
    ],
    end: ['Перша гірлянда сяє! Ніхто не прокинувся.', 'The first garland is shining! Nobody woke up.'],
  },
  {
    p: 'ab',
    use: ['star', 'bluball'],
    len: 7,
    gaps: 3,
    who: ['hare', 'mouse'],
    name: ['Мишка не спить', 'The mouse is awake'],
    ask: [
      'Мишка прокинулась і теж хоче допомагати. Зірка, кулька… Продовжуй!',
      'The mouse woke up and wants to help too. Star, ball… Carry on!',
    ],
    end: ['Удвох веселіше! Мишка повісила зірку собі на вушко.', 'It is more fun together! The mouse hung a star on her ear.'],
  },
  {
    p: 'aab',
    use: ['candy', 'redball'],
    len: 8,
    gaps: 3,
    who: ['bear'],
    name: ['Солодка гірлянда', 'A sweet garland'],
    ask: ['Дві цукерки, одна кулька. Ведмедику, не їж гірлянду!', 'Two sweets, one ball. Bear, do not eat the garland!'],
    end: ['Однієї цукерки бракує. У ведмедика повний рот.', 'One sweet is missing. The bear has his mouth full.'],
  },
  {
    p: 'abc',
    use: ['redball', 'yelball', 'bluball'],
    len: 8,
    gaps: 3,
    who: ['pig', 'sheep'],
    name: ['Три кольори', 'Three colours'],
    ask: [
      'Тепер кольорів три. Подивись на початок і повтори!',
      'Now there are three colours. Look at the beginning and repeat it!',
    ],
    end: ['Червоний, жовтий, синій! Овечка співає це як пісеньку.', 'Red, yellow, blue! The sheep is singing it like a song.'],
  },
  {
    p: 'abb',
    use: ['bell', 'star'],
    len: 9,
    gaps: 4,
    who: ['fox'],
    name: ['Дзвіночки', 'Little bells'],
    ask: [
      'Дзень! Дзвіночок і дві зірки. Лисеня рахує на пальцях.',
      'Ding! One bell and two stars. The fox cub is counting on his fingers.',
    ],
    end: ['Гірлянда дзвенить, щойно хтось чхне.', 'The garland jingles whenever somebody sneezes.'],
  },
  {
    p: 'aabb',
    use: ['cone', 'candy'],
    len: 9,
    gaps: 4,
    who: ['raccoon'],
    name: ['Ворона-бешкетниця', 'The cheeky crow'],
    ask: [
      'Ворона поцупила пів гірлянди! Склади її знову: дві шишки, дві цукерки.',
      'A crow stole half of the garland! Put it back together: two cones, two sweets.',
    ],
    end: [
      'Ворону пригостили горішком, і вона все повернула. Навіть вибачилась!',
      'The crow was given a nut and brought everything back. She even said sorry!',
    ],
  },
  {
    p: 'abcb',
    use: ['star', 'redball', 'bell'],
    len: 10,
    gaps: 5,
    who: ['lion', 'elephant'],
    name: ['Свято починається', 'The party begins'],
    ask: [
      'Остання, найдовша гірлянда. Зірка, кулька, дзвіночок, кулька… Впораєшся!',
      'The last and longest garland. Star, ball, bell, ball… You can do it!',
    ],
    end: [
      'Ялинка засяяла на весь ліс! Усі прокинулися й обнялися. Зі святом!',
      'The tree lit up the whole forest! Everyone woke up and hugged. Happy holidays!',
    ],
  },
];
LEVELS.endless = (n) => {
  const p = shuffled(n < 2 ? ['ab', 'aab', 'abb'] : ['aab', 'abc', 'aabb', 'abcb', 'abb'])[0],
    len = Math.min(10, p.length + 4 + (n >> 1));
  return {
    p,
    use: shuffled(Object.keys(TOY)).slice(0, new Set(p).size),
    len,
    gaps: Math.min(5, len - p.length - 1), // увесь візерунок видно хоча б раз
    who: shuffled(['hare', 'bear', 'pig', 'elephant', 'sheep', 'raccoon', 'mouse', 'lion']).slice(0, 2),
    name: ['Гірлянда без кінця', 'The Endless Garland'],
    ask: ['Продовжуй візерунок, скільки хочеш!', 'Carry on the pattern as long as you like!'],
  };
};
const ball = (c) => () => (
  P('M-7 -34 H7 V-24 H-7Z', '#e8b23c', INK, 4),
  P('M-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0Z', c, INK, 5),
  E(-9, -9, 6, 6, '#ffffffaa')
);
const TOY = {
  redball: ball('#ef4b45'),
  yelball: ball('#ffd23f'),
  bluball: ball('#4d9fe0'),
  star: () => P('M0 -32 L10 -11 L32 -9 L15 7 L20 30 L0 18 L-20 30 L-15 7 L-32 -9 L-10 -11Z', '#ffe27a', INK, 5),
  candy: () => (
    P('M-18 0 L-38 -16 L-36 16Z M18 0 L38 -16 L36 16Z', '#ff8fb8', INK, 5),
    P('M-20 0 a20 18 0 1 0 40 0 a20 18 0 1 0 -40 0Z', '#ff8fb8', INK, 5),
    P('M-7 -15 Q2 0 -7 15 M7 -15 Q15 0 7 15', null, '#fff8ea', 5)
  ),
  bell: () => (
    P('M-26 18 Q-18 10 -18 -8 Q-16 -30 0 -30 Q16 -30 18 -8 Q18 10 26 18Z', '#ffb52e', INK, 5),
    P('M-7 22 a7 7 0 1 0 14 0Z', '#b9764a', INK, 4)
  ),
  cone: () => (
    P('M0 32 Q-28 14 -22 -14 Q0 -32 22 -14 Q28 14 0 32Z', '#a5713f', INK, 5),
    P('M-20 -4 Q0 8 20 -4 M-20 10 Q0 22 20 10', null, '#7a4a2b', 5)
  ),
};
let put = 0,
  spots = [], // кнопки внизу
  opts = [],
  holes = [], // місця на мотузці
  misses = 0,
  fly = null,
  shake = null,
  S = 1,
  R = 1;
const L_ = () => LEVELS[lv],
  toy = (i, L = L_()) => L.use['abc'.indexOf(L.p[i % L.p.length])],
  shown = () => L_().len - L_().gaps + put;
function start(i) {
  put = misses = 0;
  fly = shake = null;
  opts = [...LEVELS[i].use];
  // третя кнопка, щоб було з чого вибирати
  while (opts.length < amount(i ? 3 : 2)) opts.push(['bell', 'cone', 'yelball', 'star'].find((k) => !opts.includes(k)));
  opts = shuffled(opts);
}
function place() {
  const wide = W > H,
    n = mode == 'title' ? 6 : L_().len,
    rows = wide ? 1 : 2,
    per = Math.ceil(n / rows);
  S = wide ? Math.min(W / 760, H / 400) : Math.min(W / 380, H / 640);
  R = Math.min((W - 20) / per / 2.1, H * 0.1, 52 * U);
  holes = Array.from({ length: n }, (_, i) => {
    const r = (i / per) | 0,
      c = i % per;
    return {
      x: W / 2 + (c - (per - 1) / 2) * R * 2.1,
      y: 70 * U + R * 1.5 + r * R * 2.9 + Math.sin(((c + 0.5) / per) * Math.PI) * R * 0.6,
      r: R,
      row: r,
    };
  });
  spots = tray(opts.length || 2);
}
const look = () => ({ put, spots, holes, opts, misses, good: opts.indexOf(toy(shown())), busy: !!fly });
function pick(i) {
  if (i < 0 || fly) return;
  idle = 0;
  if (opts[i] != toy(shown())) {
    misses++;
    slips++;
    shake = { i, t: 0.5 };
    tone(230, 0.18, 'sine', 0.08, 180);
    return tell(tr('Подивись на початок гірлянди.', 'Look at the start of the garland.'));
  }
  misses = 0;
  fly = { i, t: 0 };
  tone(523 * 2 ** (put / 8), 0.2, 'triangle', 0.13);
}
function play(dt) {
  if (shake && (shake.t -= dt) < 0) shake = null;
  if (!fly || (fly.t += dt * 3) < 1) return;
  const p = holes[shown()];
  burst(p.x, p.y, 9, ['#ffd23f', '#fff8ea', '#ff6f91']);
  fly = null;
  put++;
  tell(tr(`${put} з ${L_().gaps}`, `${put} of ${L_().gaps}`));
  if (put == L_().gaps) win();
}
function tree(lit, L) {
  P('M-18 0 V-34 H18 V0Z', '#8a5f3c', INK, 6);
  P('M0 -300 L62 -206 H34 L92 -120 H54 L118 -30 H-118 L-54 -120 H-92 L-34 -206 H-62Z', '#3f9b57', INK, 7);
  const on = (i) => lit && (calm || Math.sin(T * 5 + i * 1.7) > -0.3);
  [
    [0, -238],
    [-24, -196],
    [28, -176],
    [-44, -138],
    [6, -128],
    [52, -104],
    [-68, -56],
    [-14, -66],
    [36, -54],
    [82, -44],
  ].forEach(([x, y], i) => {
    if (on(i)) E(x, y, 24, 24, '#fff3a055');
    if (lit) at(x, y, 0.4, TOY[toy(i, L)]);
    else E(x, y, 6, 6, '#2f7a46');
  });
  at(
    0,
    -306,
    0.9,
    lit ? TOY.star : () => P('M0 -32 L10 -11 L32 -9 L15 7 L20 30 L0 18 L-20 30 L-15 7 L-32 -9 L-10 -11Z', '#8fa3b5', INK, 5),
  );
}
function snow() {
  g.fillStyle = '#1f3b57';
  g.fillRect(0, 0, W, H);
  E(W * 0.88, H * (W > H ? 0.66 : 0.5), C * 0.6, C * 0.6, '#fff0bd');
  const y = H * 0.8;
  E(W * 0.2, y + 10, W * 0.6, H * 0.12, '#dbe9f6');
  E(W * 0.85, y + 14, W * 0.6, H * 0.13, '#c9dcee');
  g.fillStyle = '#dbe9f6';
  g.fillRect(0, y + 14, W, H);
  for (let i = 0; i < 30; i++)
    E(
      (i * 73 + (calm ? 0 : Math.sin(T * 0.7 + i) * 14)) % W,
      (i * 47 + (calm ? 0 : T * 26)) % (H * 0.86),
      1.5 + (i % 3),
      1.5 + (i % 3),
      '#ffffffcc',
    );
}
function scene() {
  snow();
  if (mode == 'title') {
    const s = Math.min(W / 400, H / 640);
    at(W / 2, H * 0.72, s * 1.02, () => tree(true, LEVELS[6]));
    at(W / 2 - 132 * s, H * 0.74, s * 0.46, () => beast('hare', calm ? 0.01 : 0.4));
    return at(W / 2 + 132 * s, H * 0.74, s * 0.42, () => beast('mouse', calm ? 0.01 : 0.4));
  }
  const L = L_(),
    joy = mode == 'joy',
    wide = W > H,
    low = joy || wide ? H * 0.95 : spots[0].y - spots[0].r - 6,
    from = holes.at(-1).y + R * 1.3,
    z = Math.max(0.2, Math.min((low - from) / 350, S)),
    x = wide && !joy ? W * 0.17 : W / 2; // лежачи ялинка стоїть збоку від кнопок
  at(x, low, z, () => tree(joy, L));
  L.who.forEach((k, i) => at(x + (i ? 1 : -1) * Math.min(165 * z, x - 68 * z), low, z * 0.55, () => beast(k, joy ? 1 : 0)));
  // мотузка з іграшками
  for (const r of [0, 1]) {
    const a = holes.filter((h) => h.row == r);
    if (a.length)
      P(
        `M${(a[0].x - R) | 0} ${(a[0].y - R) | 0} ${a.map((h) => `L${h.x | 0} ${(h.y - R * 0.75) | 0}`).join(' ')} L${(a.at(-1).x + R) | 0} ${(a.at(-1).y - R) | 0}`,
        null,
        '#e8c878',
        4,
      );
  }
  holes.forEach((h, i) => {
    const has = i < shown(),
      now = i == shown() && mode == 'play';
    if (joy && !calm) E(h.x, h.y, R * (0.9 + Math.sin(T * 7 + i) * 0.12), R * (0.9 + Math.sin(T * 7 + i) * 0.12), '#fff3a044');
    if (has) return at(h.x, h.y, R / 40, TOY[toy(i)], calm ? 0 : Math.sin(T * 2 + i) * 0.08);
    E(h.x, h.y, R * 0.72, R * 0.72, now ? '#fff3a0aa' : '#ffffff33');
    if (now)
      at(
        h.x,
        h.y,
        R / 34,
        () => (
          (g.fillStyle = INK),
          (g.font = '800 34px "Shantell Sans",system-ui,sans-serif'),
          (g.textAlign = 'center'),
          (g.textBaseline = 'middle'),
          g.fillText('?', 0, 2)
        ),
      );
  });
  if (joy) return;
  const hint = mode == 'play' && !fly && (misses > 1 || idle > 7) ? look().good : -1;
  opts.forEach((k, i) =>
    button({ ...spots[i], x: spots[i].x + (shake?.i == i && !calm ? Math.sin(shake.t * 40) * 8 : 0) }, hint == i, TOY[k], 1),
  );
  if (fly) {
    const a = spots[fly.i],
      b = holes[shown()];
    at(a.x + (b.x - a.x) * fly.t, a.y + (b.y - a.y) * fly.t, a.r / 50 + (R / 40 - a.r / 50) * fly.t, TOY[opts[fly.i]]);
  }
  if (hint >= 0) at(spots[hint].x + 10, spots[hint].y + spots[hint].r * 0.4, spots[hint].r / 62, hand);
}
const portrait = (i, done) => {
  P('M20 0 H280 Q300 0 300 20 V180 Q300 200 280 200 H20 Q0 200 0 180 V20 Q0 0 20 0Z', '#1f3b57');
  at(188, 194, 0.54, () => tree(done, LEVELS[i]));
  at(74, 192, 0.5, () => beast(LEVELS[i].who[0], done ? 0.01 : 0));
};
cv.addEventListener('pointerdown', (e) => mode == 'play' && pick(near(spots, e)));
keys(() => pick(look().good));
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && +e.key <= opts.length && pick(e.key - 1));
titled('Святкова гірлянда', 'The Party Garland');
cv.setAttribute(
  'aria-label',
  tr(
    'Гірлянда. Клавіші 1–3 вибирають іграшку, пробіл бере потрібну.',
    'Garland. Keys 1–3 choose a toy, Space takes the right one.',
  ),
);
levels('garland');
