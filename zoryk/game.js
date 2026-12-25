/* Зорик-копач: риємо ходи пальцем, шукаємо загублене, ведемо воду до коренів. Програти не можна. */
/* ---------- рівні: 9 на 11 клітинок ----------
   верхній рядок це трава; Z Зорик, F друг, o загублена річ, W вода, R корінь, # камінь, t скарб, крапка це земля.
   Вода тече вниз і вбік, але не вгору, тож до кожного кореня має бути дорога вниз */
const LEVELS = [
  {
    friend: 'ladybug',
    things: ['spot', 'spot', 'spot'],
    treasure: ['spoon', 'Чайна ложечка', 'A teaspoon'],
    name: ['Крапка без крапок', 'Dot without dots'],
    ask: [
      'Сонечко Крапка чхнуло, і всі цяточки розкотилися під землею! Знайди три цяточки й принеси їй.',
      'Dot the ladybug sneezed, and all her spots rolled underground! Find three spots and bring them back.',
    ],
    end: ['Цяточки знову на місці. Апчхи! Ой, тримаються!', 'The spots are back in place. Achoo! Phew, they stayed on!'],
    map: [
      'Z.....F..',
      '.........',
      '.........',
      '..o......',
      '.........',
      '......o..',
      '.........',
      't..#.....',
      '....o....',
      '.........',
      '.........',
    ],
  },
  {
    friend: 'sunflower',
    treasure: ['key', 'Старий ключик', 'An old key'],
    name: ['Соня хоче пити', 'Sunny is thirsty'],
    ask: [
      'Соняшник Соня похилилася від спеки. Прорий хід від озерця до її корінця. Вода тече вниз!',
      'Sunny the sunflower is drooping in the heat. Dig from the little lake to her root. Water flows down!',
    ],
    end: [
      'Соня напилася й розквітла. Тепер у саду два сонечка!',
      'Sunny had a good drink and bloomed. Now the garden has two suns!',
    ],
    map: [
      'Z........',
      '.........',
      '.........',
      '.WW......',
      '.WW......',
      '.........',
      '......R..',
      '.........',
      '...#.....',
      '........t',
      '.........',
    ],
  },
  {
    friend: 'snail',
    things: ['boot', 'hat', 'umbrella'],
    treasure: ['button', 'Великий ґудзик', 'A big button'],
    name: ['Равлик збирається в дощ', 'Snail gets ready for rain'],
    ask: [
      'Равлик Тихон так довго йшов на прогулянку, що все розгубив. Знайди його чобіток, капелюх і парасольку.',
      'Slowpoke the snail took so long to go for a walk that he lost everything. Find his boot, hat and umbrella.',
    ],
    end: ['Тихон готовий до дощу. Дійде якраз до завтра!', 'Slowpoke is ready for the rain. He will get there by tomorrow!'],
    map: [
      'Z.......F',
      '.........',
      '......o..',
      '...##....',
      '.#o......',
      '.##...#..',
      '......#..',
      '.....o#..',
      '.........',
      't........',
      '.........',
    ],
  },
  {
    friend: 'flowers',
    treasure: ['marble', 'Скляна кулька', 'A glass marble'],
    name: ['Дві сестрички', 'Two sisters'],
    ask: [
      'Маки-сестрички сперечаються, кого поливати першою. Проведи воду до обох!',
      'The poppy sisters argue about who gets water first. Bring water to both!',
    ],
    end: ['Напилися обидві, і сварці кінець.', 'Both had a drink, and the quarrel is over.'],
    map: [
      '....Z....',
      '.........',
      '...WWW...',
      '...WWW...',
      '..#####..',
      '.........',
      '.R.....R.',
      '.........',
      '....t....',
      '.........',
      '.........',
    ],
  },
  {
    friend: 'cricket',
    things: ['bell', 'bell', 'bell', 'bell'],
    treasure: ['shell', 'Мушля з давнього моря', 'A shell from an ancient sea'],
    name: ['Концерт для цвіркуна', 'A concert for Cricket'],
    ask: [
      'Цвіркун Дзень загубив чотири дзвіночки, а ввечері концерт! Знайди їх, кожен співає по-своєму.',
      'Ding the cricket lost four little bells, and the concert is tonight! Find them. Each one sings its own note.',
    ],
    end: ['Дзень-дзелень! Слухати прийшов увесь сад.', 'Ding-a-ling! The whole garden came to listen.'],
    map: [
      'F.......Z',
      '.........',
      '..o......',
      '....##...',
      '......o..',
      '.#.......',
      '.##..#...',
      '.o...#...',
      '.....#.t.',
      '.......o.',
      '.........',
    ],
  },
  {
    friend: 'garden',
    treasure: ['coin', 'Блискуча монетка', 'A shiny coin'],
    name: ['Город прокинувся', 'The garden wakes up'],
    ask: [
      'Мак, соняшник і тюльпан проспали поливання. Одне озерце на трьох! Обійди каміння.',
      'A poppy, a sunflower and a tulip slept through watering time. One lake for all three! Go around the stones.',
    ],
    end: ['Усі напилися, ще й озерцю стало легше.', 'Everyone had a drink, and the lake feels lighter too.'],
    map: [
      'Z........',
      '.........',
      '.......WW',
      '.......WW',
      '..R...#..',
      '......#..',
      '.....#...',
      'R...#...R',
      '.........',
      '..t......',
      '.........',
    ],
  },
  {
    friend: 'moth',
    dark: true,
    things: ['fly', 'fly', 'fly', 'fly', 'fly'],
    treasure: ['star', 'Камінець-зірочка', 'A star-shaped pebble'],
    name: ['Темно, хоч ліхтарик світи', 'Dark as night'],
    ask: [
      'Метелик Нічка боїться темряви. Засвіти ліхтарик і приведи їй п’ять світлячків.',
      'Luna the moth is afraid of the dark. Turn on your lamp and bring her five fireflies.',
    ],
    end: ['Тепер у Нічки найясніший дім у саду.', 'Now Luna has the brightest home in the garden.'],
    map: [
      'Z...F....',
      '.........',
      '.......o.',
      '.o..##...',
      '....#....',
      '..#....#.',
      '.....o.#.',
      '.##......',
      '.......o.',
      'o..#.....',
      '........t',
    ],
  },
  {
    friend: 'party',
    things: ['cake', 'flag', 'gift'],
    treasure: ['crown', 'Корона для копача', 'A digger’s crown'],
    name: ['Свято в саду', 'The garden party'],
    ask: [
      'Друзі готують свято для Зорика! Знайди торт, прапорці й подарунок та полий дві квітки.',
      'The friends are planning a party for Zoryk! Find the cake, the flags and the gift, and water two flowers.',
    ],
    end: [
      'Свято на весь сад! Дякуємо, Зорику! Ти найкращий копач.',
      'A party for the whole garden! Thank you, Zoryk! You are the best digger.',
    ],
    map: [
      'Z.......F',
      '.........',
      '..o..WW..',
      '.....WW..',
      '.#...##..',
      '...#.....',
      '.......o.',
      '.R..#....',
      '..#....R.',
      '.o.....#.',
      '....t....',
    ],
  },
];
const COLS = 9,
  ROWS = 11;

/* ---------- стан ---------- */
let mode = 'title', // title, card, dig, joy
  lv = 0,
  T = 0,
  tm = 0,
  cell = [],
  items = [],
  roots = [],
  gem = null,
  got = [],
  me = { r: 0, x: 0, fr: 0, fx: 0, t: 1, d: 0.2, face: 1, ang: 0 },
  aim = null,
  friend = null,
  idle = 0,
  flow = 0,
  digs = 0,
  signs = []; // навчання: закопані знаки {sym, r, x}
const save = { done: [], gems: [] };
{
  const p = json('zoryk'),
    list = (a) => numbers(a, LEVELS.length);
  save.done = list(p?.done);
  save.gems = list(p?.gems);
}
const remember = () => keep('zoryk', JSON.stringify(save));

/* ---------- малювання: паперова аплікація, у клітинці 100 одиниць ---------- */
let OX, OY, back, safeTop; // C це розмір клітинки
const cx = (x) => OX + (x + 0.5) * C,
  cy = (r) => OY + (r + 0.5) * C;

// Зорик: зірчастий ніс, каска з ліхтариком, шарф у цятку, великі лапи; дивиться праворуч
function zoryk(t = 0, dig = 0) {
  const w = calm ? 0 : Math.sin(t * 16) * dig;
  E(-42, 12, 10, 5, '#ff9fb2', -0.5);
  E(-20, 36, 13, 7, '#f7c08a');
  E(-4, 8, 41, 31, '#5f66b3');
  E(4, 18, 27, 18, '#a7abdf');
  E(20, -9, 26, 24, '#737ac6');
  P('M-2 8 Q18 24 40 10 L42 18 Q18 34 -5 18Z', '#ff8a3d');
  P('M0 12 L-14 34 L0 32Z', '#ff8a3d');
  for (const x of [8, 20, 32]) E(x, 18, 2.6, 2.6, '#fff8ea');
  E(40, -3, 12, 9, '#8d93d8');
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8 + (calm ? 0 : Math.sin(t * 5) * 0.12);
    E(52 + Math.cos(a) * 7, -4 + Math.sin(a) * 8, 5, 2.8, '#ff6f91', a);
  }
  E(52, -4, 4.5, 4.5, '#ffd0da');
  eye(29, -11, 4.6);
  E(18, 2, 5, 3.4, '#ff9fb299');
  P('M-6 -18 Q-4 -46 20 -46 Q44 -44 46 -20Z', '#ffd23f');
  P('M-10 -18 L52 -20', null, '#f0a91b', 6);
  E(40, -31, 9, 9, '#f0a91b');
  E(42, -31, 6, 6, '#fffbe0');
  at(
    24,
    27 + w * 5,
    1,
    () => {
      E(0, 0, 15, 10, '#f7c08a');
      for (const y of [-6, 0, 6]) E(16, y, 6, 2.6, '#fff8ea');
    },
    w * 0.5,
  );
}

// друзі стоять на траві: ноги в точці 0,0
const petals = (y, c, mid, up) => {
  P(`M0 0 Q${up ? 0 : 16} ${y / 2} ${up ? 0 : 26} ${y}`, null, '#3f9b57', 8);
  E(-14, y * 0.35, 15, 7, '#58b56c', 0.5);
  E(16, y * 0.22, 15, 7, '#58b56c', -0.5);
  at(
    up ? 0 : 26,
    y,
    up ? 1 : 0.62,
    () => {
      for (let i = 0; i < 10; i++) E(Math.cos((i * TAU) / 10) * 27, Math.sin((i * TAU) / 10) * 27, 15, 9, c, (i * TAU) / 10);
      E(0, 0, 22, 22, mid);
      eye(-8, -3, 3.6);
      eye(8, -3, 3.6);
      P(up ? 'M-7 7 Q0 14 7 7' : 'M-6 11 Q0 6 6 11', null, INK, 3);
    },
    up ? 0 : 0.7,
  );
};
const PLANT = {
  sunflower: [['#ffc62b', '#a8672f']],
  flowers: [
    ['#f2555a', '#ffd9a8'],
    ['#ff8f5a', '#ffd9a8'],
  ],
  garden: [
    ['#f2555a', '#ffd9a8'],
    ['#ffc62b', '#d99a5b'],
    ['#c86bd6', '#ffe0f2'],
  ],
  party: [
    ['#ff7fa8', '#fff0c9'],
    ['#6fb6ff', '#fff0c9'],
  ],
};
const FRIEND = {
  ladybug(ok) {
    for (const x of [-26, 0, 26]) P(`M${x} -8 L${x - 4} 0`, null, INK, 6);
    P('M-46 -8 Q-44 -62 0 -64 Q44 -62 46 -8Z', '#ef4b45');
    P('M0 -64 L0 -8', null, '#b8322f', 4);
    E(50, -24, 19, 18, INK);
    E(56, -27, 6, 7, '#fff');
    E(58, -26, 3, 4, INK);
    P('M54 -40 Q60 -56 70 -54 M46 -42 Q46 -58 54 -62', null, INK, 4);
    if (ok)
      for (const [x, y] of [
        [-24, -30],
        [-8, -48],
        [18, -34],
        [24, -16],
        [-10, -18],
      ])
        E(x, y, 7, 7, INK);
  },
  snail(ok) {
    P('M-48 0 Q-50 -16 -20 -16 L30 -16 Q38 -52 52 -50 Q66 -46 58 -20 Q54 0 34 0Z', '#f3cf8e');
    E(-8, -40, 34, 32, '#5aa9a0');
    P('M-8 -40 Q4 -50 10 -36 Q10 -18 -10 -18 Q-32 -22 -28 -46 Q-20 -62 0 -60', null, '#d8f1e6', 5);
    P('M50 -50 L46 -66 M58 -48 L64 -64', null, '#f3cf8e', 5);
    eye(46, -67, 5);
    eye(65, -65, 5);
    P('M50 -30 Q55 -25 60 -31', null, INK, 3);
    if (ok) {
      at(55, -72, 0.6, () => THING.hat());
      at(24, -8, 0.55, () => THING.boot());
      at(-14, -96, 1, () => THING.umbrella());
    }
  },
  cricket(ok) {
    P('M-30 -26 L-52 -62 L-60 0 M-8 -20 L-14 0 M20 -20 L24 0', null, '#3f8f4c', 7);
    E(-4, -30, 40, 17, '#6cc268', -0.1);
    E(-14, -36, 32, 9, '#a7e08f', -0.1);
    E(38, -46, 19, 18, '#6cc268');
    eye(44, -49, 5.5);
    P('M40 -36 Q46 -31 52 -37 M34 -62 Q30 -90 10 -92 M44 -63 Q52 -90 72 -88', null, '#2f6b3b', 3.5);
    if (ok)
      for (const [i, c] of ['#ffd23f', '#ff8a3d', '#ff6f91', '#7ec8ff'].entries())
        at(-52 + i * 26, -92 + (i % 2) * 12, 0.5, () => THING.bell(i, c));
  },
  moth(ok) {
    for (const s of [-1, 1]) {
      E(s * 32, -60, 30, 24, '#b9a7e6', s * -0.5);
      E(s * 24, -30, 20, 16, '#d8ccf5', s * 0.4);
      E(s * 34, -62, 11, 10, '#7f6bc4');
    }
    E(0, -42, 13, 30, '#f5ead2');
    E(0, -72, 16, 15, '#fff6e2');
    eye(-6, -73, 4.5);
    eye(6, -73, 4.5);
    P(`M-6 -86 Q-12 -102 -24 -102 M6 -86 Q12 -102 24 -102 ${ok ? 'M-5 -64 Q0 -59 5 -64' : 'M-4 -62 Q0 -66 4 -62'}`, null, INK, 3);
    if (ok) for (let i = 0; i < 5; i++) at(Math.cos(i * 1.25 + T) * 62, -56 + Math.sin(i * 1.25 + T) * 48, 0.6, THING.fly);
  },
  party(ok) {
    at(-34, 0, 0.72, () => FRIEND.ladybug(true));
    at(38, 0, 0.72, () => FRIEND.snail(false));
    if (ok) {
      P('M-86 -96 Q0 -66 86 -96', null, INK, 3);
      for (let i = 0; i < 6; i++)
        P(`M${-70 + i * 25} ${-88 + Math.sin((i + 0.5) / 2) * 9} l18 3 l-10 20Z`, ['#ff6f91', '#ffd23f', '#6fb6ff'][i % 3]);
      at(4, -18, 0.6, () => THING.cake());
    }
  },
};
// речі: центр у точці 0,0
const THING = {
  spot: () => (E(0, 0, 20, 20, INK), E(-6, -7, 5, 4, '#7a74a0')),
  boot: () => (
    P('M-14 -26 L8 -26 L10 2 Q30 4 30 22 L-16 22Z', '#ff8a3d'),
    P('M-16 24 L30 24', null, '#8a3f12', 7),
    P('M-14 -22 L8 -22', null, '#ffd23f', 6)
  ),
  hat: () => (
    P('M-22 10 Q-20 -24 0 -24 Q20 -24 22 10Z', '#6f63c9'),
    P('M-34 12 L34 12', null, '#4d42a3', 9),
    P('M-22 3 L22 3', null, '#ffd23f', 7)
  ),
  umbrella: () => (
    P('M0 -4 L0 24 Q2 34 12 28', null, '#8a5a34', 5),
    P('M-34 2 Q-30 -32 0 -34 Q30 -32 34 2 Q22 -8 12 2 Q0 -8 -12 2 Q-22 -8 -34 2Z', '#ff6f91')
  ),
  bell: (i = 0, c = ['#ffd23f', '#ff8a3d', '#ff6f91', '#7ec8ff'][i % 4]) => (
    E(0, 20, 6, 6, INK),
    P('M-24 16 Q-16 8 -16 -8 Q-14 -26 0 -26 Q14 -26 16 -8 Q16 8 24 16Z', c),
    E(-6, -10, 3, 8, '#fff9')
  ),
  fly: () => (
    E(0, 0, 26, 26, '#fff3a044'),
    E(0, 0, 17, 17, '#fff3a088'),
    E(-4, -12, 10, 5, '#eef8ff', 0.6),
    E(0, 3, 8, 11, '#ffe24d'),
    E(0, -8, 6, 5, INK)
  ),
  cake: () => (
    P('M-30 24 L-30 0 Q0 -12 30 0 L30 24Z', '#d98c5a'),
    P('M-30 2 Q0 -14 30 2 Q26 14 18 6 Q10 16 0 6 Q-10 16 -18 6 Q-26 14 -30 2Z', '#ffe0ec'),
    P('M0 -8 L0 -24', null, '#6fb6ff', 5),
    E(0, -30, 4, 7, '#ffb52e')
  ),
  flag: () => (
    P('M-34 -16 Q0 4 34 -16', null, INK, 3),
    P('M-30 -14 l18 6 l-12 20Z', '#ff6f91'),
    P('M-8 -7 l17 0 l-9 22Z', '#ffd23f'),
    P('M12 -8 l18 -6 l-4 22Z', '#6fb6ff')
  ),
  gift: () => (
    P('M-24 -8 L24 -8 L22 26 L-22 26Z', '#58b56c'),
    P('M-28 -10 L28 -10', null, '#3f9b57', 11),
    P('M0 -12 L0 26', null, '#ffd23f', 8),
    P('M0 -14 Q-20 -34 -16 -16 Z M0 -14 Q20 -34 16 -16Z', '#ffd23f')
  ),
  spoon: () => (E(-12, -10, 13, 9, '#dfe6ee', 0.7), P('M-4 -2 L24 24', null, '#dfe6ee', 7)),
  key: () => (
    P('M4 0 L30 0 M20 0 L20 12 M29 0 L29 10', null, '#f0a91b', 7),
    P('M-22 0 a12 12 0 1 1 24 0 a12 12 0 1 1 -24 0Z', null, '#f0a91b', 7)
  ),
  button: () => (
    E(0, 0, 24, 24, '#6fb6ff'),
    E(0, 0, 17, 17, '#a9d5ff'),
    [
      [-6, -6],
      [6, -6],
      [-6, 6],
      [6, 6],
    ].map(([x, y]) => E(x, y, 3.4, 3.4, '#2f5f96'))
  ),
  marble: () => (E(0, 0, 22, 22, '#9fe3d4'), P('M-12 8 Q0 -18 12 -6 Q4 10 -12 8Z', '#ff6f91'), E(-8, -10, 5, 4, '#fff')),
  shell: () => (
    P('M0 22 Q-34 6 -24 -16 Q0 -34 24 -16 Q34 6 0 22Z', '#ffc9a8'),
    P('M0 20 L-16 -18 M0 20 L0 -24 M0 20 L16 -18', null, '#e08f68', 4)
  ),
  coin: () => (E(0, 0, 22, 22, '#f0a91b'), E(0, 0, 16, 16, '#ffd23f'), P('M-6 0 L0 -8 L6 0 L0 8Z', '#f0a91b')),
  star: () => P('M0 -26 L8 -8 L27 -7 L12 5 L17 24 L0 13 L-17 24 L-12 5 L-27 -7 L-8 -8Z', '#c9b6ff'),
  crown: () => (
    P('M-26 18 L-28 -14 L-12 0 L0 -22 L12 0 L28 -14 L26 18Z', '#ffd23f'),
    E(0, 8, 5, 5, '#ff6f91'),
    E(-15, 9, 4, 4, '#6fb6ff'),
    E(15, 9, 4, 4, '#6fb6ff')
  ),
};

// нерухоме тло: небо, пагорби, трава, шари землі
function backdrop() {
  back = document.createElement('canvas');
  mapped = '';
  back.width = cv.width;
  back.height = cv.height;
  const old = g,
    q = rnd(41 + lv),
    dark = mode != 'title' && LEVELS[lv].dark,
    y0 = mode == 'title' ? H * 0.62 : OY + C;
  g = back.getContext('2d');
  g.scale(DPR, DPR);
  g.fillStyle = dark ? '#4b4f86' : '#bfe6e0';
  g.fillRect(0, 0, W, H);
  E(W * 0.76, y0 * 0.42, C * 0.95, C * 0.95, dark ? '#f3ecc8' : '#ffdf7d');
  if (dark) E(W * 0.76 - C * 0.4, y0 * 0.42 - C * 0.15, C * 0.8, C * 0.8, '#4b4f86');
  for (const [x, y, s] of [
    [0.2, 0.34, 1],
    [0.55, 0.2, 0.7],
  ])
    for (const [a, b, r] of [
      [-0.7, 0.1, 0.4],
      [0, -0.1, 0.6],
      [0.7, 0.1, 0.42],
    ])
      E(W * x + a * C * s, y0 * y + b * C * s, r * C * s * 1.3, r * C * s * 0.8, dark ? '#6a6fa6' : '#eefaf6');
  E(W * 0.2, y0 + C * 0.5, W * 0.45, C * 1.5, dark ? '#3c5a70' : '#9fd3a4');
  E(W * 0.85, y0 + C * 0.5, W * 0.4, C * 1.2, dark ? '#34506a' : '#86c792');
  const layer = (y, c, k) => {
    g.save();
    g.shadowColor = '#0004';
    g.shadowBlur = 8 * DPR;
    g.shadowOffsetY = -2 * DPR;
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(-20, H + 20);
    for (let x = -20; x <= W + 40; x += 20) g.lineTo(x, y + Math.sin(x / 47 + k) * C * 0.09);
    g.lineTo(W + 40, H + 20);
    g.fill();
    g.restore();
  };
  layer(y0 - C * 0.06, dark ? '#3f7a5c' : '#5fb56a', 0);
  if (mode != 'title') {
    layer(y0 + C * 0.26, '#a86f45', 2);
    layer(y0 + C * 3.6, '#965e3b', 4);
    layer(y0 + C * 7, '#835034', 1);
    for (let i = 0; i < 90; i++) {
      const x = q() * W,
        y = y0 + C * 0.6 + q() * (H - y0);
      E(x, y, C * (0.03 + q() * 0.05), C * (0.02 + q() * 0.03), i % 3 ? '#c98f5f66' : '#5f382566', q() * 3);
    }
  } else layer(H * 0.8, '#4ea35b', 3);
  for (let i = 0; i < W / 14; i++) {
    const x = q() * W,
      y = y0 + C * 0.05;
    P(`M${x} ${y} q${C * 0.02} ${-C * 0.14} ${C * 0.08} ${-C * 0.2}`, null, dark ? '#4c8a69' : '#74c67c', C * 0.05);
  }
  g = old;
}
function resize() {
  safeTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--st')) || 0;
  W = innerWidth;
  H = innerHeight;
  DPR = Math.min(2, devicePixelRatio || 1);
  cv.width = W * DPR;
  cv.height = H * DPR;
  C = Math.min(W / COLS, H / (ROWS + 2.5));
  OX = (W - COLS * C) / 2;
  OY = H - ROWS * C - Math.min(C * 0.3, (H - ROWS * C) * 0.1);
  backdrop();
}

/* ---------- копання ---------- */
const inside = (r, x) => r >= 0 && r < ROWS && x >= 0 && x < COLS,
  hard = (r, x) => /[#R]/.test(cell[r][x]),
  // чужий знак у навчанні не розкопати: Зорик обходить його й стає поруч
  solid = (r, x) => hard(r, x) || signs.some((s) => s.r == r && s.x == x && !(s.sym == want && aim?.r == r && aim.x == x));
// найкоротша дорога до клітинки (або до найближчої, якщо туди не можна): спершу вниз і вбік, щоб вода могла текти слідом
function route(to) {
  const seen = new Map([[me.r * COLS + me.x, -1]]),
    line = [[me.r, me.x]];
  let best = line[0],
    far = Infinity;
  for (const [r, x] of line) {
    const d = Math.abs(r - to.r) + Math.abs(x - to.x);
    if (d < far) {
      far = d;
      best = [r, x];
    }
    if (!d) break;
    for (const [a, b] of [
      [1, 0],
      [0, Math.sign(to.x - x) || 1],
      [0, -(Math.sign(to.x - x) || 1)],
      [-1, 0],
    ]) {
      const n = (r + a) * COLS + x + b;
      if (inside(r + a, x + b) && !solid(r + a, x + b) && !seen.has(n)) {
        seen.set(n, r * COLS + x);
        line.push([r + a, x + b]);
      }
    }
  }
  let k = best[0] * COLS + best[1],
    first = null;
  while (seen.get(k) >= 0) {
    first = k;
    k = seen.get(k);
  }
  return first === null ? null : { r: (first / COLS) | 0, x: first % COLS };
}
const SCALE = [262, 294, 330, 392, 440, 523, 440, 392, 330, 294];
function move() {
  const n = aim && route(aim);
  if (!n) {
    const w = signs.find((s) => s.r == aim?.r && s.x == aim.x && s.sym != want);
    aim = null;
    return void (w && miss(w.sym));
  }
  const soil = cell[n.r][n.x] == '.';
  me.fr = me.r;
  me.fx = me.x;
  if (n.x != me.x) me.face = n.x > me.x ? 1 : -1;
  me.ang = (n.r - me.r) * 1.05;
  me.r = n.r;
  me.x = n.x;
  me.t = 0;
  me.d = soil ? 0.2 : 0.13;
  if (soil) {
    cell[n.r][n.x] = ' ';
    tone(SCALE[digs++ % SCALE.length], 0.16, 'triangle', 0.07);
    burst(cx(n.x), cy(n.r), 6, ['#c98f5f', '#7a4b2f']);
  }
}
const ready = () => items.every((i) => i.got) && roots.every((r) => r.wet);
function arrive() {
  if (kind) return dugUp();
  for (const [i, it] of items.entries())
    if (!it.got && it.r == me.r && it.x == me.x) {
      it.got = true;
      idle = 0;
      if (it.k == 'bell') tone([523, 659, 784, 1047][i], 0.9, 'sine', 0.18);
      else tune([659, 988]);
      burst(cx(it.x), cy(it.r), 14, ['#ffd23f', '#fff8ea', '#ff6f91']);
      tell(
        tr(
          `Знайдено: ${items.filter((q) => q.got).length} з ${items.length}`,
          `Found: ${items.filter((q) => q.got).length} of ${items.length}`,
        ),
      );
    }
  if (gem && !gem.got && gem.r == me.r && gem.x == me.x) {
    gem.got = true;
    if (!save.gems.includes(lv)) save.gems.push(lv);
    remember();
    tune([784, 988, 1175, 1568], 0.08);
    burst(cx(gem.x), cy(gem.r), 24, ['#ffd23f', '#c9b6ff', '#9fe3d4']);
    tell(tr('Скарб: ', 'Treasure: ') + LEVELS[lv].treasure[eng ? 2 : 1]);
  }
  check();
}
function check() {
  if (mode != 'dig' || !ready() || (friend && !(me.r == 0 && Math.abs(me.x - friend.x) <= 1))) return;
  mode = 'joy';
  tm = 0;
  aim = null;
  if (!save.done.includes(lv)) save.done.push(lv);
  remember();
  tune([523, 659, 784, 1047, 784, 1047], 0.13);
}
function water() {
  const add = [];
  for (let r = 1; r < ROWS; r++)
    for (let x = 0; x < COLS; x++)
      if (cell[r][x] == 'W')
        for (const [a, b] of [
          [1, 0],
          [0, 1],
          [0, -1],
        ])
          if (inside(r + a, x + b) && cell[r + a][x + b] == ' ') add.push([r + a, x + b]);
  for (const [r, x] of add) cell[r][x] = 'W';
  if (add.length) tone(300 + Math.random() * 260, 0.12, 'sine', 0.05, 700);
  for (const q of roots)
    if (
      !q.wet &&
      [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].some(([a, b]) => inside(q.r + a, q.x + b) && cell[q.r + a][q.x + b] == 'W')
    ) {
      q.wet = true;
      idle = 0;
      tune([392, 523, 659, 784]);
      burst(cx(q.x), cy(0), 18, ['#58b56c', '#ffd23f', '#ff6f91']);
      tell(tr('Квітка напилася!', 'The flower had a drink!'));
      check();
    }
}
const tell = (t) => ($('live').textContent = t);

function step(dt) {
  T += dt;
  tm += dt;
  confetti(dt);
  if (mode == 'dig' || mode == 'joy') {
    for (const q of roots) if (q.wet) q.up = Math.min(1, q.up + dt * 1.6);
    if ((flow += dt) > 0.12) {
      flow = 0;
      water();
    }
  }
  if (mode == 'dig') {
    tick(dt);
    idle += dt;
    if (me.t < 1) {
      me.t += dt / me.d;
      if (me.t >= 1) {
        me.t = 1;
        arrive();
      }
    }
    if (me.t >= 1 && aim && mode == 'dig') move();
  }
  if (mode == 'joy') {
    if (Math.random() < dt * 9) burst(Math.random() * W, OY * Math.random(), 8, ['#ffd23f', '#ff6f91', '#6fb6ff', '#58b56c']);
    if (tm > 2.4) finished();
  }
}

/* ---------- кадр ---------- */
function tunnels(is, color, w) {
  g.strokeStyle = color;
  g.lineWidth = w * C;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  for (let r = 0; r < ROWS; r++)
    for (let x = 0; x < COLS; x++) {
      if (!is(r, x)) continue;
      const X = cx(x),
        Y = cy(r);
      if (r) {
        g.moveTo(X, Y);
        g.lineTo(X + 0.01, Y);
      }
      if (r && x + 1 < COLS && is(r, x + 1)) {
        g.moveTo(X, Y);
        g.lineTo(cx(x + 1), Y);
      }
      if (r + 1 < ROWS && is(r + 1, x)) {
        g.moveTo(X, r ? Y : OY + C * 1.05);
        g.lineTo(X, cy(r + 1));
      }
      if (r && r + 1 < ROWS && x + 1 < COLS && is(r + 1, x) && is(r, x + 1) && is(r + 1, x + 1)) {
        g.moveTo(X, Y); // широке місце: зафарбовуємо й середину
        g.lineTo(cx(x + 1), cy(r + 1));
        g.moveTo(cx(x + 1), Y);
        g.lineTo(X, cy(r + 1));
      }
    }
  g.save();
  g.clip(new Path2D(`M0 ${OY + C * 1.02} H${W} V${H} H0Z`));
  g.stroke();
  g.restore();
}
// земля з ходами й камінням міняється лише тоді, коли Зорик копає або тече вода, тож тримаємо її готовою картинкою
const under = document.createElement('canvas');
let mapped = '';
function digMap() {
  const now = cell.join('|');
  if (mapped == now) return;
  mapped = now;
  if (under.width != cv.width || under.height != cv.height) {
    under.width = cv.width;
    under.height = cv.height;
  }
  const old = g,
    s = C / 100,
    dug = (r, x) => r == 0 || cell[r][x] == ' ' || cell[r][x] == 'W',
    wet = (r, x) => cell[r][x] == 'W';
  g = under.getContext('2d', { alpha: false });
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.drawImage(back, 0, 0, W, H);
  tunnels(dug, '#5b3524', 0.98);
  tunnels(dug, '#3d2320', 0.8);
  tunnels(wet, '#3f9fd8', 0.8);
  tunnels(wet, '#74c8ee', 0.5);
  for (let r = 1; r < ROWS; r++)
    for (let x = 0; x < COLS; x++)
      if (cell[r][x] == '#')
        at(cx(x), cy(r), s, () => {
          E(3, 6, 47, 42, '#0003');
          E(0, 0, 46, 42, (r + x) % 2 ? '#8c93a3' : '#7d8596');
          E(-12, -14, 20, 13, '#a9b0be', -0.4);
        });
  g = old;
}
// куди показати рукою, якщо дитина задумалась: [звідки, куди]
function hint() {
  if (kind) return [me, signs.find((s) => s.sym == want) || me];
  const it = items.find((i) => !i.got),
    q = roots.find((r) => !r.wet);
  if (it) return [me, it];
  if (q) {
    let lake = null;
    for (let r = 1; r <= q.r; r++)
      for (let x = 0; x < COLS; x++)
        if (
          cell[r][x] == 'W' &&
          (!lake || Math.abs(r - q.r) + Math.abs(x - q.x) < Math.abs(lake.r - q.r) + Math.abs(lake.x - q.x))
        )
          lake = { r, x };
    return [lake || me, q];
  }
  return [me, friend || me];
}
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (mode == 'title') {
    g.drawImage(back, 0, 0, W, H);
    return titleDraw();
  }
  digMap();
  g.drawImage(under, 0, 0, W, H);
  const s = C / 100,
    L = LEVELS[lv];
  // корені й рослини
  roots.forEach((q, i) => {
    const X = cx(q.x),
      Y = cy(q.r),
      top = OY + C;
    g.lineCap = 'round';
    P(
      `M${X} ${top} C${X + C * 0.2} ${top + (Y - top) * 0.3} ${X - C * 0.2} ${top + (Y - top) * 0.7} ${X} ${Y}`,
      null,
      '#f1dcae',
      C * 0.11,
    );
    for (const [a, b] of [
      [-0.35, 0.05],
      [0.35, 0.05],
      [-0.18, 0.34],
      [0.18, 0.34],
    ])
      P(`M${X} ${Y - C * 0.2} L${X + a * C} ${Y + b * C}`, null, '#f1dcae', C * 0.07);
    E(X, Y, C * 0.17, C * 0.17, q.wet ? '#74c8ee' : '#f1dcae');
    if (!q.wet) at(X, Y - C * 0.02, s * (calm ? 0.8 : 0.8 + Math.sin(T * 4) * 0.08), drop);
    const [c, mid] = (PLANT[L.friend] || PLANT.garden)[i % 3];
    at(X, OY + C * 0.98, s * (1 + q.up * 0.25), () => petals(q.up > 0.5 ? -92 : -62, c, mid, q.up > 0.5));
  });
  if (friend)
    at(
      cx(friend.x),
      OY + C * 0.98,
      s * (mode == 'joy' && !calm ? 1.1 + Math.sin(T * 12) * 0.05 : 1.05),
      () => FRIEND[L.friend](mode == 'joy'),
      0,
      friend.x > 5 ? -1 : 1,
    );
  if (gem && !gem.got)
    at(cx(gem.x), cy(gem.r), s, () => {
      const a = calm ? 1 : Math.abs(Math.sin(T * 2));
      for (const [x, y, z] of [
        [-14, 8, 1],
        [12, -10, 0.7],
        [16, 16, 0.5],
      ])
        P(`M${x} ${y - 14 * z * a} L${x + 4 * z} ${y} L${x} ${y + 14 * z * a} L${x - 4 * z} ${y}Z`, '#fff3a0');
    });
  if (!L.dark) things(s);
  const k = me.t,
    X = cx(me.fx + (me.x - me.fx) * k),
    Y = cy(me.fr + (me.r - me.fr) * k) + (me.r + me.fr == 0 ? C * 0.08 : 0);
  if (L.dark) {
    g.save();
    g.beginPath();
    g.rect(0, OY + C * 1.05, W, H);
    g.clip();
    const l = g.createRadialGradient(X, Y, C * 0.9, X, Y, C * 2.7);
    l.addColorStop(0, '#15122e00');
    l.addColorStop(1, '#15122ee0');
    g.fillStyle = l;
    g.fillRect(0, 0, W, H);
    g.restore();
    things(s);
  }
  const hop = mode == 'joy' && !calm ? Math.abs(Math.sin(T * 8)) * C * 0.3 : 0;
  at(X, Y - hop, s * 1.05, () => zoryk(T, k < 1 ? 1 : 0), me.t < 1 || me.r ? me.ang * me.face : 0, me.face);
  confettiDraw();
  if (kind) lessonDraw(s);
  else goals(s);
  if (idle > (kind ? 12 : 5) && mode == 'dig') {
    const [a, b] = hint(),
      p = calm ? 1 : Math.min(1, ((T % 2.4) / 1.6) ** 1.5);
    at(cx(a.x + (b.x - a.x) * p) + C * 0.2, cy(a.r + (b.r - a.r) * p) + C * 0.35, s * 1.2, hand);
  }
}
const drop = () => (P('M0 -30 Q22 0 16 14 Q8 26 0 26 Q-8 26 -16 14 Q-22 0 0 -30Z', '#3f9fd8'), E(-6, 8, 4, 7, '#d6f1ff'));
const hand = () => (
  P('M-10 -28 Q-2 -36 5 -28 L8 0 L28 6 Q36 12 32 32 L24 52 L-6 52 L-22 24 Q-24 12 -12 18 L-8 22Z', '#fff8ea', INK, 4),
  E(-3, -22, 3, 4, '#ff9fb2')
);
function things(s) {
  items.forEach((it, i) => {
    if (it.got) return;
    E(cx(it.x), cy(it.r), C * 0.44, C * 0.44, '#fff8ea33');
    at(cx(it.x), cy(it.r) + (calm ? 0 : Math.sin(T * 3 + i) * C * 0.04), s * 1.05, () => THING[it.k](i));
  });
}
// вгорі: що ще треба знайти чи полити
function goals() {
  const all = [...items.map((q, i) => [() => THING[q.k](i), q.got]), ...roots.map((q) => [drop, q.wet])],
    d = Math.min(44 * U, (W - 130 * U) / all.length),
    x0 = W / 2 - ((all.length - 1) * d) / 2,
    y = 34 * U + safeTop;
  all.forEach(([f, ok], i) => {
    E(x0 + i * d, y, d * 0.46, d * 0.46, ok ? '#fff8ea' : '#fff8ea88');
    g.globalAlpha = ok ? 1 : 0.35;
    at(x0 + i * d, y, d / 88, f);
    g.globalAlpha = 1;
  });
}
function titleDraw() {
  const y = H * 0.62,
    s = Math.min(W / 420, H / 560);
  const who = [
    [0, -165, 6, 0.75, () => FRIEND.ladybug(true)],
    [2, 160, 4, 0.75, () => FRIEND.snail(true), -1],
    [4, -112, 56, 0.62, () => FRIEND.cricket(true)],
    [6, 122, -96, 0.7, () => FRIEND.moth(true)],
  ];
  if (save.done.includes(1)) at(W / 2 - 205 * s, y + 8 * s, s * 1.05, () => petals(-92, ...PLANT.sunflower[0], true));
  if (save.done.includes(3))
    [215, 252].forEach((x, i) => at(W / 2 + x * s, y + 8 * s, s * 0.9, () => petals(-92 + i * 24, ...PLANT.flowers[i], true)));
  for (const [n, x, dy, z, f, flip] of who) if (save.done.includes(n)) at(W / 2 + x * s, y + dy * s, s * z * 1.2, f, 0, flip);
  const up = calm ? 0 : Math.sin(T * 2) * 5;
  at(W / 2 - 8 * s, y - (54 + up) * s, s * 2.3, () => zoryk(T, 0));
  at(W / 2, y + 26 * s, s, () => {
    P('M-140 34 Q-110 -30 -60 -22 Q0 -52 62 -22 Q112 -30 140 34Z', '#8a5636');
    P('M-112 34 Q-70 -8 -30 2 Q10 -18 50 2 Q88 -6 112 34Z', '#a86f45');
    for (const [x, q] of [
      [-80, 14],
      [-20, 20],
      [44, 14],
      [90, 22],
    ])
      E(x, q, 9, 6, '#c98f5f');
  });
  if (save.done.includes(7)) at(W / 2, y - 190 * s, s * 1.9, () => [-60, 0, 60].forEach((x) => at(x, 0, 1, THING.flag)));
}

const portrait = (L, ok) => () => {
  E(150, 178, 130, 20, '#5fb56a');
  if (PLANT[L.friend] && L.friend != 'party')
    PLANT[L.friend].forEach(([c, m], i, a) =>
      at(150 + (i - (a.length - 1) / 2) * 84, 178, 1.25, () => petals(ok ? -92 : -66, c, m, ok)),
    );
  else at(150, 178, 1.35, () => FRIEND[L.friend](ok));
};
function home() {
  mode = 'title';
  kind = '';
  signs = [];
  aim = null;
  lessonButtons(['abc', 'num', 'hue'], lesson);
  bits = [];
  hush();
  $('title').hidden = false;
  $('home').hidden = true;
  picker(LEVELS, save.done, begin, (L, i) => (save.gems.includes(i) ? tr(', скарб знайдено', ', treasure found') : ''));
  resize();
}
function rest() {
  home();
  return card(
    tr('Зорик хоче спати', 'Zoryk is sleepy'),
    tr('Накопалися досхочу! Приходь завтра.', 'That was a lot of digging! Come back tomorrow.'),
    tr('На добраніч', 'Good night'),
    home,
    tr('На початок', 'Home'),
    home,
    () => at(150, 110, 2, () => zoryk(0, 0)),
  );
}
function begin(i) {
  if (asleep()) return rest();
  const L = LEVELS[i];
  lv = i;
  kind = '';
  signs = [];
  mode = 'card';
  aim = friend = gem = null;
  items = [];
  roots = [];
  bits = [];
  idle = flow = digs = 0;
  cell = L.map.map((row, r) =>
    [...row].map((c, x) => {
      if (c == 'Z') me = { r, x, fr: r, fx: x, t: 1, d: 0.2, face: x > 4 ? -1 : 1, ang: 0 };
      if (c == 'F') friend = { r, x };
      if (c == 'o') items.push({ k: L.things[items.length], r, x, got: false });
      if (c == 'R') roots.push({ r, x, wet: false, up: 0 });
      if (c == 't') gem = { r, x, got: false };
      return r == 0 ? ' ' : /[#WR]/.test(c) ? c : '.';
    }),
  );
  $('title').hidden = true;
  $('home').hidden = false;
  if (history.state != 'dig') history.pushState('dig', '');
  resize();
  const start = () => {
    mode = 'dig';
    cv.focus({ preventScroll: true });
  };
  card(tr(...L.name), tr(...L.ask), tr('Копаймо!', 'Let’s dig!'), start, tr('На початок', 'Home'), leave, portrait(L, false));
}
function finished() {
  mode = 'card';
  const L = LEVELS[lv],
    last = lv == LEVELS.length - 1,
    found = gem?.got ? ' ' + tr('Скарб: ', 'Treasure: ') + L.treasure[eng ? 2 : 1] + '!' : '';
  card(
    tr('Дякуємо, Зорику!', 'Thank you, Zoryk!'),
    tr(...L.end) + found,
    last ? tr('До саду', 'To the garden') : tr('Далі', 'Next'),
    last ? leave : () => begin(lv + 1),
    last ? tr('Ще раз', 'Play again') : tr('На початок', 'Home'),
    last ? () => begin(lv) : leave,
    () => {
      portrait(L, true)();
      if (gem?.got) at(250, 50, 1.1, THING[L.treasure[0]]);
    },
  );
}
/* ---------- палець і клавіші ---------- */
const spot = (e) => {
  if (mode != 'dig') return;
  if (kind && e.clientY < OY) return void (e.type == 'pointerdown' && ask());
  idle = 0;
  aim = {
    r: Math.max(0, Math.min(ROWS - 1, Math.floor((e.clientY - OY) / C))),
    x: Math.max(0, Math.min(COLS - 1, Math.floor((e.clientX - OX) / C))),
  };
};
let finger = null;
cv.addEventListener('pointerdown', (e) => {
  finger = e.pointerId;
  spot(e);
});
addEventListener('pointermove', (e) => e.pointerId === finger && spot(e));
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => e.pointerId === finger && (finger = null));
addEventListener('keydown', (e) => {
  const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
  if (!d || mode != 'dig') return;
  e.preventDefault();
  idle = 0;
  const r = me.r + d[0],
    x = me.x + d[1];
  if (inside(r, x) && !hard(r, x)) aim = { r, x };
});

titled('Зорик-копач', 'Zoryk the Digger');
cv.setAttribute('role', 'application');
cv.setAttribute(
  'aria-label',
  tr('Підземний сад. Копай стрілками або пальцем.', 'Underground garden. Dig with the arrow keys or your finger.'),
);
window.mole = {
  LEVELS,
  save,
  step,
  draw,
  begin,
  hint,
  lesson: (k) => lesson(k),
  go: (r, x) => (aim = { r, x }),
  get s() {
    return { mode, lv, me, signs, items, roots, gem, friend, cell, aim, C, OX, OY };
  },
};
run();
