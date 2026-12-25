/* Няня для пташеняти: у хмаринці видно, що сталося; вибери, чим допомогти. Пташеня росте з кожним рівнем. */
const REST = ['Пташеня вже спить', 'The chick is asleep'];
const LEVELS = [
  {
    needs: ['hungry', 'cold'],
    name: ['Гість після зливи', 'A guest after the storm'],
    ask: [
      'Злива принесла гніздечко просто до Бубонових дверей. У ньому пташеня! Допоможи ведмедикові його доглядати.',
      'The storm washed a nest right to Bubo the bear’s door. There is a chick inside! Help him look after it.',
    ],
    end: [
      'Пташеня наїлося, зігрілося й сказало перше слово: «Ням!»',
      'The chick is full and warm, and said its first word: “Yum!”',
    ],
  },
  {
    needs: ['hungry', 'dirty', 'sleepy'],
    name: ['Перший день удвох', 'The first day together'],
    ask: [
      'Доглядати малят нелегко: то їсти, то митися, то спати. Дивись на хмаринку й допомагай!',
      'Looking after little ones is hard work: food, bath, bed. Watch the cloud and help!',
    ],
    end: ['Пташеня заснуло. Бубон теж, просто на підлозі.', 'The chick fell asleep. So did Bubo, right on the floor.'],
  },
  {
    needs: ['thirsty', 'bored', 'cold'],
    name: ['Чому воно пищить?', 'Why is it peeping?'],
    ask: [
      '«Піп! Піп!» Що воно хоче сказати? Відгадай за малюнком.',
      '“Peep! Peep!” What is it trying to say? Guess from the picture.',
    ],
    end: ['Тепер Бубон знає всі «піпи» напам’ять.', 'Now Bubo knows every single peep by heart.'],
  },
  {
    needs: ['hurt', 'hungry', 'bored', 'sleepy'],
    name: ['Бешкетний тиждень', 'A naughty week'],
    ask: [
      'Пташеня вчиться бігати й уже набило ґулю. Пожалій його!',
      'The chick is learning to run and has already bumped its head. Look after it!',
    ],
    end: ['Ґуля минула, а бігає воно тепер швидше за Бубона.', 'The bump is gone, and now it runs faster than Bubo.'],
  },
  {
    needs: ['rain', 'cold', 'thirsty', 'dirty'],
    name: ['Прогулянка під дощем', 'A walk in the rain'],
    ask: [
      'Калюжі такі гарні! Але спершу подивись, що потрібно пташеняті.',
      'What lovely puddles! But first see what the chick needs.',
    ],
    end: ['Обоє мокрі, обоє щасливі.', 'They are both wet and both happy.'],
  },
  {
    needs: ['hungry', 'hungry2', 'bored', 'hurt', 'sleepy'],
    name: ['Ой, яке велике!', 'My, how big!'],
    ask: [
      'Пташеня вже не вміщається в гніздо й просить добавки. Встигай!',
      'The chick no longer fits in the nest and wants second helpings. Keep up!',
    ],
    end: ['Бубон годує його з драбини. Росте орля!', 'Bubo feeds it from a ladder. It is growing into an eagle!'],
  },
  {
    needs: ['thirsty', 'dirty', 'rain', 'hungry', 'fly'],
    name: ['Час літати', 'Time to fly'],
    ask: [
      'Крила вже сильні. Підготуй друга до першого польоту!',
      'Those wings are strong now. Get your friend ready for the first flight!',
    ],
    end: [
      'Полетіло! А ввечері повернулося: «Няню, я голодний!»',
      'Off it flew! And in the evening it came back: “Nanny, I am hungry!”',
    ],
  },
];
const ICON = {
  berry: () => (
    E(-12, 10, 15, 15, '#e8323f'),
    E(13, 14, 15, 15, '#c9243a'),
    P('M-12 -4 Q0 -26 12 -30 M13 0 Q12 -18 12 -30', null, '#4fa35b', 5),
    P('M12 -30 Q30 -38 34 -22 Q20 -16 12 -30Z', '#58b56c'),
    E(-16, 5, 4, 4, '#ff9fa8')
  ),
  seed: () => (
    P('M-32 4 H32 Q28 32 0 32 Q-28 32 -32 4Z', '#4d9fe0'),
    [-20, -8, 4, 16, -2].forEach((x, i) => E(x, 0 - (i % 2) * 8, 8, 6, '#e8b23c'))
  ),
  water: () => (P('M-20 -28 H20 L15 30 H-15Z', '#e9f7ff', '#8db8d2', 4), P('M-18 -8 H18 L14 28 H-14Z', '#5fb4ea')),
  scarf: () => (
    P('M-24 -16 Q0 10 24 -16', null, '#ff6f91', 15),
    P('M10 -4 L16 30', null, '#ff6f91', 15),
    P('M4 14 L26 11', null, '#fff8ea', 5)
  ),
  soap: () => (
    P('M-28 -10 H28 Q32 -10 32 -4 V16 Q32 24 24 24 H-24 Q-32 24 -32 16 V-4 Q-32 -10 -28 -10Z', '#8fd18a'),
    E(-16, -18, 10, 10, '#fff'),
    E(2, -24, 13, 13, '#fff'),
    E(20, -17, 9, 9, '#fff')
  ),
  pillow: () => (
    P('M-34 -14 Q0 -26 34 -14 Q26 6 34 24 Q0 34 -34 24 Q-26 6 -34 -14Z', '#c79bf0'),
    E(-12, 0, 4, 4, '#fff8ea'),
    E(12, 6, 4, 4, '#fff8ea'),
    E(0, 16, 4, 4, '#fff8ea'),
    E(8, -8, 4, 4, '#fff8ea')
  ),
  ball: () => (E(0, 2, 30, 30, '#ffd23f'), P('M-28 -6 Q0 12 28 -6 M0 -28 Q-14 2 0 32', null, '#ef4b45', 7)),
  patch: () =>
    at(
      0,
      0,
      1,
      () => (
        P('M-26 0 H26', null, '#f2b98a', 26),
        P('M-9 -9 H9 V9 H-9Z', '#fff0dc'),
        E(-24, 0, 2.5, 2.5, '#c98a55'),
        E(24, 0, 2.5, 2.5, '#c98a55')
      ),
      -0.6,
    ),
  brolly: () => (
    P('M0 -20 V26 Q0 34 9 32', null, '#7a4a2b', 5),
    P('M-34 2 Q-30 -32 0 -34 Q30 -32 34 2 Q22 -6 12 2 Q0 -6 -12 2 Q-22 -6 -34 2Z', '#ff6f91')
  ),
  wind: () => (
    E(-14, 2, 18, 14, '#fff'),
    E(10, 4, 20, 14, '#fff'),
    E(-2, -10, 17, 15, '#fff'),
    P('M-30 26 H20 M-16 36 H32', null, '#6fb6ff', 5)
  ),
};
// біда: що показує хмаринка і чим зарадити
const NEED = {
  hungry: [
    'berry',
    () => (
      E(0, 14, 34, 10, '#dfe5f2'),
      E(0, 11, 24, 6, '#fff'),
      P('M-40 -10 V20 M40 -16 V20', null, '#9aa3b5', 5),
      P('M-12 -18 Q0 -30 12 -18', null, INK, 5)
    ),
    ['Хоче їсти!', 'It is hungry!'],
  ],
  hungry2: [
    'seed',
    () => (E(0, 14, 34, 10, '#dfe5f2'), E(-10, 10, 6, 4, '#e8b23c'), P('M-6 -14 H16 M5 -25 V-3', null, '#58b56c', 7)),
    ['Хоче добавки: зерняток!', 'It wants more: seeds!'],
  ],
  cold: [
    'scarf',
    () =>
      [0, 1, 2].forEach((i) =>
        at(0, 0, 1, () => P('M0 -32 V32 M-8 -24 L0 -16 L8 -24 M-8 24 L0 16 L8 24', null, '#5fb4ea', 5), (i * TAU) / 6),
      ),
    ['Змерзло!', 'It is cold!'],
  ],
  dirty: [
    'soap',
    () => (E(0, 4, 28, 20, '#7a5230'), E(-26, 16, 9, 7, '#7a5230'), E(24, -14, 8, 7, '#7a5230'), E(-14, -20, 6, 5, '#7a5230')),
    ['Забруднилося!', 'It is muddy!'],
  ],
  sleepy: [
    'pillow',
    () => (E(-4, 2, 26, 26, '#ffd23f'), E(8, -6, 22, 22, '#fff'), P('M14 -26 H28 L14 -10 H28', null, '#6f63c9', 5)),
    ['Хоче спати!', 'It is sleepy!'],
  ],
  thirsty: [
    'water',
    () => (
      E(0, 0, 18, 18, '#ffb52e'),
      Array.from({ length: 8 }, (_, i) => at(0, 0, 1, () => P('M0 -26 V-36', null, '#ffb52e', 6), (i * TAU) / 8))
    ),
    ['Спекотно, хочеться пити!', 'It is hot and thirsty!'],
  ],
  bored: [
    'ball',
    () => (E(0, 0, 28, 28, '#ffe08a'), E(-10, -4, 4, 5, INK), E(10, -4, 4, 5, INK), P('M-10 14 Q0 6 10 14', null, INK, 5)),
    ['Нудьгує!', 'It is bored!'],
  ],
  hurt: [
    'patch',
    () => (
      E(0, 6, 26, 22, '#ff8f8f'),
      E(0, 2, 14, 11, '#e8463f'),
      P('M-26 -22 l8 8 M0 -34 V-22 M26 -22 l-8 8', null, '#e8463f', 5)
    ),
    ['Набило ґулю!', 'It has a bump!'],
  ],
  rain: [
    'brolly',
    () => (
      E(-12, -10, 18, 13, '#9fb4c8'),
      E(12, -9, 20, 14, '#9fb4c8'),
      E(0, -20, 15, 13, '#9fb4c8'),
      P('M-16 12 l-5 16 M2 12 l-5 16 M20 12 l-5 16', null, '#5fb4ea', 5)
    ),
    ['Пішов дощ!', 'It is raining!'],
  ],
  fly: [
    'wind',
    () => (P('M-32 14 Q-16 -30 0 6 Q16 -30 32 14', null, '#4d9fe0', 9), P('M0 32 V20 M-8 26 L0 18 L8 26', null, '#58b56c', 5)),
    ['Хоче літати! Підкинь вітерцю.', 'It wants to fly! Send some wind.'],
  ],
};
let need = 0,
  opts = [],
  spots = [],
  misses = 0,
  gift = null, // подарунок летить до пташеняти
  shake = null,
  glad = 0,
  seenWarm = false,
  S = 1;
const now = () => NEED[LEVELS[lv].needs[need]],
  size = () => 0.62 + lv * 0.075;
function choices() {
  const good = now()[0],
    other = shuffled(
      Object.keys(ICON).filter((k) => k != good && !(good == 'berry' && k == 'seed') && !(good == 'seed' && k == 'berry')),
    );
  opts = shuffled([good, ...other.slice(0, amount(lv < 2 ? 2 : 3, 1))]);
  place();
}
function start() {
  need = misses = glad = 0;
  gift = shake = null;
  seenWarm = false;
  choices();
  tell('');
}
function place() {
  S = W > H ? Math.min(W / 760, H / 420) : Math.min(W / 380, H / 640);
  spots = tray(opts.length || 3);
}
const look = () => ({ need, opts, spots, misses, good: opts.indexOf(now()?.[0]), busy: !!gift || glad > 0 });
const chickAt = () => ({ x: W / 2 + (W > H ? 40 : 34) * S, y: H * (W > H ? 0.61 : 0.68) });
function pick(i) {
  if (i < 0 || gift || glad > 0) return;
  idle = 0;
  if (opts[i] != now()[0]) {
    misses++;
    slips++;
    shake = { i, t: 0.5 };
    tone(230, 0.18, 'sine', 0.08, 180);
    tell(tr(...now()[2]));
    return say(tr(...now()[2]));
  }
  misses = 0;
  gift = { k: opts[i], x: spots[i].x, y: spots[i].y, t: 0 };
  tone(587, 0.15, 'triangle', 0.12);
}
function play(dt) {
  if (shake && (shake.t -= dt) < 0) shake = null;
  if (gift && (gift.t += dt * 2.4) >= 1) {
    const p = chickAt();
    if (gift.k == 'scarf') seenWarm = true;
    burst(p.x, p.y - 90 * S, 12, ['#ff6f91', '#ffd23f', '#fff8ea']);
    tune([784, 988, 1175], 0.09);
    gift = null;
    glad = 1;
  }
  if (glad > 0 && (glad -= dt * 0.9) <= 0) {
    if (need == LEVELS[lv].needs.length - 1) return win();
    need++;
    choices();
    tell(tr(...now()[2]));
    say(tr(...now()[2]));
  }
}
// пташеня: лапки в точці 0,0; від жовтого пуху до пір'я
let chick = (happy, age) => {
  const c = age > 4 ? '#b9824e' : age > 2 ? '#e8b85a' : '#ffd95e',
    d = age > 4 ? '#8a5a34' : age > 2 ? '#c9923a' : '#f0b92f',
    w = happy && !calm ? Math.sin(T * 14) * 0.5 : 0;
  P('M-18 -6 V6 M18 -6 V6', null, '#f58a1f', 8);
  if (age > 4) P('M-30 -30 L-70 -6 L-34 -8Z', d);
  E(0, -52, 54, 50, c);
  E(0, -42, 34, 34, age > 4 ? '#f3e3c8' : '#fff0b8');
  E(0, -118, 44, 42, age > 4 ? '#fff8ea' : c);
  for (const s of [-1, 1]) {
    at(s * 50, -66, 1, () => E(s * 8, 16, 16 + age, 32 + age * 3, d), -s * (0.35 + w));
    E(s * 17, -122, 11, 12, '#fff');
    if (happy) P(`M${s * 17 - 8} -120 q8 -10 16 0`, null, INK, 5);
    else eye(s * 17, -121, 7);
    E(s * 30, -102, 8, 5, '#ff8fa677');
  }
  P(happy ? 'M-13 -112 L13 -112 L0 -86Z' : 'M-12 -110 L12 -110 L0 -92Z', '#f58a1f');
  if (age < 3) P('M-4 -158 Q-14 -178 -2 -180 M4 -158 Q12 -176 16 -172', null, d, 5);
};
chick = sticker(chick, 5);
function nest() {
  P('M-92 -26 H92 Q82 34 0 36 Q-82 34 -92 -26Z', '#a8784a', INK, 5);
  P('M-78 -10 L-30 14 M-40 -14 L20 18 M10 -14 L66 10 M-60 12 L-6 -14 M30 18 L82 -12', null, '#7d5532', 5);
}
function room(day) {
  g.fillStyle = '#fff0c9';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffe5aa';
  for (let x = 0; x < W; x += 60) g.fillRect(x, 0, 26, H);
  const y = chickAt().y;
  g.fillStyle = '#d9a873';
  g.fillRect(0, y - 8 * S, W, H);
  g.fillStyle = '#c99560';
  for (let q = y + 30 * S; q < H; q += 44 * S) g.fillRect(0, q, W, 4);
  E(W / 2, y + 22 * S, 170 * S, 30 * S, '#ff9fb8');
  E(W / 2, y + 22 * S, 130 * S, 21 * S, '#ffc3d2');
}
function scene() {
  const p = chickAt();
  room();
  if (mode == 'title') {
    const s = Math.min(W / 400, H / 640);
    at(W / 2 - 74 * s, H * 0.7, s * 0.95, () => beast('bear', calm ? 0.01 : 0.4));
    at(W / 2 + 84 * s, H * 0.7, s * 0.9, () => chick(true, 0));
    return at(W / 2 + 84 * s, H * 0.72, s * 0.8, nest);
  }
  const joy = mode == 'joy',
    happy = joy || glad > 0,
    z = size() * S,
    fly = joy && lv == LEVELS.length - 1 && !calm,
    up = fly ? Math.min(1, tm / 2) * H * 0.22 : happy && !calm ? Math.abs(Math.sin(T * 9)) * 14 * S : 0;
  at(p.x - 128 * S, p.y, S * 0.62, () => beast('bear', happy ? 1 : 0));
  at(p.x + (fly ? Math.sin(tm * 3) * 60 * S : 0), p.y - up, z, () => {
    chick(happy, lv);
    if (seenWarm) P('M-34 -84 Q0 -66 34 -84', null, '#ff6f91', 14);
  });
  if (lv < 4) at(p.x, p.y + 4 * S, z * 0.92, nest);
  if (joy) return;
  if (!happy && !gift) {
    const x = p.x + (W > H ? 150 : 44) * S,
      y = p.y - (W > H ? 190 : 330) * S,
      k = 1 + (calm ? 0 : Math.sin(T * 3) * 0.03);
    E(p.x + 40 * S, p.y - 178 * z - 12 * S, 8 * S, 8 * S, '#fff');
    E(x, y, 78 * S * k, 62 * S * k, '#fff');
    E(x - 40 * S, y + 50 * S, 15 * S, 13 * S, '#fff');
    at(x, y, S * 1.25, now()[1]);
  }
  const hint = mode == 'play' && !gift && !happy && (misses > 1 || idle > 7) ? opts.indexOf(now()[0]) : -1;
  opts.forEach((k, i) => {
    const q = spots[i],
      dx = shake?.i == i && !calm ? Math.sin(shake.t * 40) * 8 : 0;
    if (gift?.k != k) button({ ...q, x: q.x + dx }, hint == i, ICON[k]);
  });
  if (gift)
    at(
      gift.x + (p.x - gift.x) * gift.t,
      gift.y + (p.y - 90 * S - gift.y) * gift.t,
      (spots[0].r / 50) * (1 - gift.t * 0.2),
      ICON[gift.k],
    );
  if (hint >= 0) at(spots[hint].x + 10, spots[hint].y + spots[hint].r * 0.4, spots[hint].r / 62, hand);
  // скільки турбот лишилось
  const n = LEVELS[lv].needs.length;
  for (let i = 0; i < n; i++)
    at(W / 2 + (i - (n - 1) / 2) * 32 * U, 34 * U, 0.42 * U, () =>
      P('M0 26 Q-46 -6 -24 -26 Q-6 -34 0 -14 Q6 -34 24 -26 Q46 -6 0 26Z', i < need || (i == need && happy) ? '#ff5d78' : '#0002'),
    );
}
const portrait = (i, done) => {
  at(88, 188, 0.56, () => beast('bear', done ? 0.01 : 0));
  at(212, 176, 0.62 + i * 0.05, () => chick(done, i));
  if (i < 4) at(212, 180, 0.66, nest);
};
cv.addEventListener('pointerdown', (e) => mode == 'play' && pick(near(spots, e)));
keys(() => pick(opts.indexOf(now()[0])));
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && +e.key <= opts.length && pick(e.key - 1));
titled('Няня для пташеняти', 'The Chick’s Nanny');
cv.setAttribute(
  'aria-label',
  tr(
    'Пташеня просить допомоги. Клавіші 1–4 вибирають річ, пробіл бере потрібну.',
    'The chick needs help. Keys 1–4 choose a thing, Space takes the right one.',
  ),
);
levels('nanny');
