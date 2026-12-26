/* Хованки: телевізор зламався, і друзі нарешті граються. Торкайся схованок, що ворушаться. */
const REST = ['Лисеня Жарик хоче спати', 'Ember the fox is sleepy'];
// bg: пора року, by: схованка, n: скільки схованок, who: хто ховається
const LEVELS = [
  {
    bg: 'spring',
    by: 'bush',
    n: 3,
    who: ['hare'],
    name: ['Телевізор зламався!', 'The telly broke!'],
    ask: [
      'Пшик! Екран погас. «Що ж робити?» — «Гратися!» — сказав Жарик. Зайчиха вже сховалась. Де вона?',
      'Fizz! The screen went dark. “What shall we do?” “Play!” said Ember the fox. The hare is hiding already. Where is she?',
    ],
    end: ['Знайшли! І чого ми раніше не гралися?', 'Found her! Why did we not play before?'],
  },
  {
    bg: 'summer',
    by: 'bush',
    n: 4,
    who: ['bear', 'pig'],
    name: ['Літня галявина', 'The summer meadow'],
    ask: [
      'Ведмедик і поросятко сховалися в кущах. Дивись, котрий кущ ворушиться!',
      'The bear and the piglet are hiding in the bushes. Watch which bush wiggles!',
    ],
    end: ['Ведмедик хихотів так голосно, що сам себе видав.', 'The bear giggled so loudly that he gave himself away.'],
  },
  {
    bg: 'beach',
    by: 'castle',
    n: 5,
    who: ['elephant', 'sheep'],
    name: ['Піщані замки', 'Sand castles'],
    ask: [
      'Як слоненя сховалося за маленьким замком? Ніхто не знає! Знайди двох друзів.',
      'How did an elephant hide behind a little castle? Nobody knows! Find two friends.',
    ],
    end: ['Слоненя полило всіх водою з хобота. Весело!', 'The elephant sprayed everyone with his trunk. What fun!'],
  },
  {
    bg: 'autumn',
    by: 'leaves',
    n: 6,
    who: ['raccoon', 'mouse', 'hare'],
    name: ['Купи листя', 'Piles of leaves'],
    ask: ['Шурх-шурх! У листі сховалося аж троє. Шукай!', 'Rustle, rustle! Three friends are hiding in the leaves. Go and look!'],
    end: [
      'Мишка вилізла з листком на голові й каже: «Це капелюх!»',
      'The mouse came out with a leaf on her head and said: “It is a hat!”',
    ],
  },
  {
    bg: 'night',
    by: 'bush',
    n: 6,
    who: ['raccoon', 'lion', 'bear'],
    name: ['Хованки в сутінках', 'Hide-and-seek at dusk'],
    ask: [
      'Вечоріє, але ще один раз можна! Знайди трьох, поки не стемніло.',
      'It is getting dark, but one more round is fine! Find three friends before nightfall.',
    ],
    end: [
      'Знайшли всіх! Час вечеряти й розповідати, хто де сидів.',
      'Everyone is found! Time for supper and stories about hiding places.',
    ],
  },
  {
    bg: 'winter',
    by: 'snow',
    n: 6,
    who: ['sheep', 'hare', 'mouse'],
    name: ['Білі на білому', 'White on white'],
    ask: [
      'Овечка в снігу — найкраща в хованках. Чи не найкраща? Перевір!',
      'A sheep in the snow is the best at hiding. Or is she? Find out!',
    ],
    end: ['Овечка чхнула, і замет розсипався. Апчхи!', 'The sheep sneezed and the snowdrift fell apart. Achoo!'],
  },
  {
    bg: 'party',
    by: 'gift',
    n: 7,
    who: ['pig', 'lion', 'elephant', 'raccoon'],
    name: ['Сюрприз для Жарика', 'A surprise for Ember'],
    ask: [
      'У Жарика день народження, а друзів нема! Чи не сидять вони в подарунках?',
      'It is Ember’s birthday, but where are his friends? Could they be inside the presents?',
    ],
    end: [
      '«З днем народження!» А телевізор? Та про нього всі забули.',
      '“Happy birthday!” And the telly? Everyone forgot about it.',
    ],
  },
];
const SKY = {
  spring: ['#cfeefb', '#a9d98c', '#94cc78'],
  summer: ['#bfe3ff', '#8fd06f', '#7bbf5e'],
  beach: ['#bfeaf7', '#f7dfa3', '#efcf86'],
  autumn: ['#fbe3c0', '#d9b36a', '#c99f57'],
  night: ['#38407a', '#3f6b5a', '#355c4d'],
  winter: ['#d7e6f5', '#f6fbff', '#e6f0fa'],
  party: ['#ffe0ea', '#f7c9a9', '#eeb892'],
};
// схованка: низ у точці 0,0, завширшки близько 180
const COVER = {
  bush(i) {
    for (const [x, y, r] of [
      [-56, -36, 40],
      [56, -36, 40],
      [0, -62, 50],
      [-28, -30, 38],
      [30, -28, 38],
    ])
      E(x, y, r, r * 0.95, i % 2 ? '#4fa35b' : '#5cb068');
    for (const [x, y] of [
      [-46, -44],
      [8, -74],
      [44, -34],
      [-8, -28],
    ])
      E(x, y, 7, 7, ['#ff8fb8', '#ffd23f', '#fff8ea'][i % 3]);
  },
  castle() {
    P('M-84 0 L-74 -66 L74 -66 L84 0Z', '#e3b566');
    for (const x of [-60, 0, 60])
      P(`M${x - 22} -62 V-104 H${x - 10} V-94 H${x - 4} V-104 H${x + 6} V-94 H${x + 12} V-104 H${x + 22} V-62Z`, '#edc67c');
    P('M-18 0 V-28 Q0 -48 18 -28 V0Z', '#b98a45');
    P('M0 -104 V-134', null, '#8a5f3c', 5);
    P('M0 -134 L28 -124 L0 -114Z', '#ff6f91');
  },
  leaves(i) {
    P('M-90 0 Q-70 -84 0 -96 Q70 -84 90 0Z', '#d9803a');
    for (let j = 0; j < 11; j++)
      at(
        -66 + j * 13,
        -18 - Math.sin((j / 10) * Math.PI) * 54 + (j % 3) * 9,
        1,
        () => P('M-16 0 Q0 -16 16 0 Q0 16 -16 0Z', ['#ef9f3c', '#c9502f', '#f2c03d'][(j + i) % 3]),
        j,
      );
  },
  snow() {
    P('M-94 0 Q-84 -64 -34 -72 Q-6 -112 36 -78 Q86 -68 94 0Z', '#ffffff', '#c3d6ea', 5);
    P('M-54 -34 Q-36 -46 -18 -36 M22 -48 Q40 -56 56 -42', null, '#d5e3f2', 6);
  },
  gift(i) {
    const c = ['#6fb6ff', '#ffb45e', '#8fd18a', '#c79bf0'][i % 4];
    P('M-68 0 V-84 H68 V0Z', c);
    P('M-76 -82 H76 V-104 H-76Z', c, '#fff8ea', 4);
    P('M0 0 V-104', null, '#ff5d78', 18);
    P('M0 -106 Q-48 -146 -44 -108Z M0 -106 Q48 -146 44 -108Z', '#ff5d78');
  },
};
let spots = [], // {who, found, pop, shake}
  found = 0,
  misses = 0,
  S = 1;
LEVELS.endless = (n) => {
  const { bg, by } = shuffled(LEVELS)[0];
  return {
    bg,
    by,
    n: Math.min(7, 3 + n),
    who: shuffled(['hare', 'bear', 'pig', 'elephant', 'sheep', 'raccoon', 'mouse', 'lion']).slice(0, Math.min(4, 1 + (n >> 1))),
    name: ['Хованки без кінця', 'Endless Hide and Seek'],
    ask: ['Шукай друзів, скільки хочеш!', 'Look for your friends as long as you like!'],
  };
};
const lvl = () => LEVELS[lv];
function start(i) {
  const L = LEVELS[i];
  spots = shuffled(Array.from({ length: amount(L.n, L.who.length + 1) }, (_, j) => L.who[j] || '')).map((who, j) => ({
    who,
    found: false,
    pop: 0,
    shake: 0,
    at: j * 0.9,
  }));
  found = misses = 0;
}
function place() {
  const n = spots.length || 3,
    wide = W > H,
    cols = wide ? (n > 4 ? 4 : n) : n > 4 ? 2 : n > 2 ? 2 : 1,
    rows = Math.ceil(n / cols),
    from = H * (wide ? 0.3 : 0.24),
    room = H - from - 14;
  S = Math.min(W / cols / 215, room / rows / 190, 1.5 * U);
  spots.forEach((s, i) => {
    const r = (i / cols) | 0,
      k = r == rows - 1 ? n - r * cols : cols;
    s.x = W / 2 + ((i % cols) - (k - 1) / 2) * (W / cols) * 0.97 + (!wide && k == 1 && r ? 0 : 0);
    s.y = from + ((r + 1) * room) / rows - 8 * S;
  });
}
const look = () => ({ spots, found, misses, S });
// друг визирає: раз на кілька секунд; після промахів і паузи частіше
const peek = (s) => {
  const p = (T + s.at * 1.7) % (misses > 1 || idle > 5 ? 2.2 : 4);
  return s.who && !s.found && p < 1.1 ? Math.sin((p / 1.1) * Math.PI) : 0;
};
function play(dt) {
  for (const s of spots) {
    s.shake = Math.max(0, s.shake - dt * 2);
    if (s.found) s.pop = Math.min(1, s.pop + dt * 3);
  }
  if (found == lvl().who.length && spots.every((s) => !s.found || s.pop >= 1)) win();
}
function open(i) {
  const s = spots[i];
  if (!s || s.found) return;
  idle = 0;
  s.shake = 1;
  if (!s.who) {
    misses++;
    slips++;
    tone(300, 0.12, 'sine', 0.07, 240);
    return tell(tr('Тут нікого.', 'Nobody here.'));
  }
  s.found = true;
  misses = 0;
  found++;
  tune([523, 784], 0.1);
  burst(s.x, s.y - 90 * S, 10, ['#ffd23f', '#ff6f91', '#fff8ea']);
  tell(tr(`Знайшли! ${found} з ${lvl().who.length}`, `Found! ${found} of ${lvl().who.length}`));
}
function telly(on) {
  P('M-14 -132 L-44 -172 M14 -132 L44 -172', null, INK, 6);
  P('M-88 -128 H88 Q100 -128 100 -114 V-22 Q100 -8 88 -8 H-88 Q-100 -8 -100 -22 V-114 Q-100 -128 -88 -128Z', '#b9764a', INK, 6);
  P('M-82 -112 H44 V-24 H-82Z', on ? '#a9d8f5' : '#3a4058', INK, 5);
  if (!on) P('M-50 -84 l24 28 m0 -28 l-24 28 M-12 -84 l24 28 m0 -28 l-24 28', null, '#8f97b5', 6);
  E(72, -90, 10, 10, '#ffd23f');
  E(72, -58, 10, 10, '#ffd23f');
  P('M-60 -8 L-66 8 M60 -8 L66 8', null, INK, 8);
}
function land(k) {
  const [a, b, c] = SKY[k],
    y = H * (W > H ? 0.36 : 0.3);
  g.fillStyle = a;
  g.fillRect(0, 0, W, H);
  if (k == 'night') for (let i = 0; i < 18; i++) E((i * 97) % W, (i * 41) % y, 1.8, 1.8, '#fff8ea');
  if (k != 'party') E(W * 0.82, y * (mode == 'title' ? 0.85 : 0.42), C * 0.75, C * 0.75, k == 'night' ? '#fff0bd' : '#ffe27a');
  else
    for (let i = 0; i < 9; i++)
      E((W * (i + 0.5)) / 9, y * 0.2 + Math.sin((i + 0.5) / 1.4) * 8, 11, 14, ['#ff6f91', '#ffd23f', '#6fb6ff'][i % 3]);
  if (k == 'beach') ((g.fillStyle = '#5bb7dd'), g.fillRect(0, y * 0.75, W, y));
  E(W * 0.2, y * 1.12, W * 0.55, y * 0.3, b);
  E(W * 0.85, y * 1.14, W * 0.6, y * 0.36, c);
  g.fillStyle = b;
  g.fillRect(0, y * 1.12, W, H);
  for (let i = 0; i < 12; i++) E((i * 127) % W, y * 1.3 + ((i * 71) % 100) * 0.01 * (H - y * 1.3), 16, 5, c);
  if (k == 'winter' && !calm)
    for (let i = 0; i < 24; i++) E((i * 67 + Math.sin(T + i) * 12) % W, (i * 53 + T * 40) % H, 3, 3, '#fff');
}
function scene() {
  if (mode == 'title') {
    land('summer');
    const s = Math.min(W / 400, TH / 640);
    at(W / 2 - 70 * s, TH * 0.44, s, () => telly(false), -0.12);
    at(W / 2 + 62 * s, TH * 0.66, s * 0.78, () => beast('fox', calm ? 0.01 : 0.5));
    at(W / 2 - 100 * s, TH * 0.68, s * 0.55, () => beast('hare', calm ? 0.01 : 0.5));
    return at(W / 2 - 96 * s, TH * 0.72, s * 0.9, () => COVER.bush(1));
  }
  const L = lvl(),
    joy = mode == 'joy',
    gap = Math.min(54 * U, (W - 136 * U) / L.who.length), // між кнопками «додому» і «звук»
    u = Math.min(1, W / 360, gap / 50 / U) * U;
  land(L.bg);
  // кого шукаємо
  L.who.forEach((k, i) => {
    const x = W / 2 + (i - (L.who.length - 1) / 2) * gap,
      seen = spots.some((s) => s.found && s.who == k);
    E(x, 40 * u, 25 * u, 25 * u, seen ? '#ffe9a0' : '#fff8ea');
    g.globalAlpha = seen ? 1 : 0.55;
    at(x, 64 * u, 0.15 * u, () => beast(k, seen ? 0.01 : 0));
    g.globalAlpha = 1;
  });
  for (const [i, s] of spots.entries()) {
    const p = peek(s),
      up = joy && !calm ? Math.abs(Math.sin(T * 6 + i)) * 14 : 0;
    if (s.who && (s.found || p))
      at(s.x, s.y - (s.found ? 34 + s.pop * 26 + up : p * 62 - 8) * S, S * 0.5, () => beast(s.who, s.found ? 1 : 0, joy));
    at(s.x + (calm ? 0 : Math.sin(s.shake * 26) * s.shake * 9 * S + p * Math.sin(T * 22) * 2.5 * S), s.y, S * 0.92, () =>
      COVER[L.by](i),
    );
  }
  if (mode == 'play' && (misses > 2 || idle > 6)) {
    const s = spots.find((s) => s.who && !s.found);
    if (s) at(s.x, s.y - (30 - (calm ? 0 : Math.abs(Math.sin(T * 4)) * 14)) * S, S * 0.9, hand);
  }
}
const portrait = (i, done) => {
  at(74, 186, 0.52, () => beast('fox', done ? 0.01 : 0));
  if (!i && !done) return at(210, 178, 0.82, () => telly(false), 0.06);
  LEVELS[i].who
    .slice(0, 2)
    .forEach((k, j) => at(176 + j * 74, done ? 186 : 150, done ? 0.46 : 0.4, () => beast(k, done ? 0.01 : 0)));
  if (!done) at(212, 188, 0.86, () => COVER[LEVELS[i].by](i));
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  open(spots.findIndex((s) => Math.abs(s.x - e.clientX) < 98 * S && e.clientY < s.y + 14 * S && e.clientY > s.y - 160 * S));
});
keys(() => open(spots.findIndex((s) => s.who && !s.found)));
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && open(e.key - 1));
titled('Хованки', 'Hide and Seek');
cv.setAttribute(
  'aria-label',
  tr(
    'Схованки. Клавіші 1–7 відкривають схованку, пробіл знаходить друга.',
    'Hiding places. Keys 1–7 look behind one, Space finds a friend.',
  ),
);
levels('hide');
