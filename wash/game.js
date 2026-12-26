/* Лазня Бульки: три чисті справи: намилити, сполоснути, витерти. Дитина просто тре пальцем. */
const REST = ['Булька хоче спати', 'Bubbles is sleepy'];
const LEVELS = [
  {
    who: 'pig',
    dirt: 'mud',
    name: ['Болотяна фортеця', 'The mud castle'],
    ask: [
      'Поросятко Рум’янчик будувало фортецю з болота й само стало як фортеця. Потри його пальцем!',
      'Rosie the piglet built a castle out of mud and now looks like one. Rub with your finger!',
    ],
    end: ['Рум’янчик блищить! Фортецю домовилися будувати з піску.', 'Rosie is shining! The next castle will be made of sand.'],
  },
  {
    who: 'elephant',
    dirt: 'flour',
    name: ['Борошняна хмара', 'The flour cloud'],
    ask: [
      'Слоненя Дудик чхнуло просто в торбу з борошном. Апчхи! Допоможи його відмити.',
      'Toot the little elephant sneezed right into a bag of flour. Achoo! Help wash it off.',
    ],
    end: [
      'Дудик знову сірий, як і належить слону. А з борошна спекли млинці!',
      'Toot is grey again, as an elephant should be. And the flour became pancakes!',
    ],
  },
  {
    who: 'hare',
    dirt: 'paint',
    name: ['Зайчиха-веселка', 'The rainbow hare'],
    ask: [
      'Зайчиха Хрумка фарбувала паркан, а паркан фарбував Хрумку. Відмиємо фарбу?',
      'Crunch the hare painted the fence, and the fence painted Crunch. Shall we wash it off?',
    ],
    end: ['Чиста! Лише паркан лишився в горошок.', 'All clean! Only the fence stayed spotty.'],
  },
  {
    who: 'lion',
    dirt: 'leaf',
    name: ['Реп’яхова грива', 'A mane full of burrs'],
    ask: [
      'Левеня Грім каталося з гірки просто в реп’яхи. Намиль гриву як слід!',
      'Thunder the lion cub rolled downhill straight into the burrs. Soap that mane well!',
    ],
    end: [
      'Грива пухка, мов кульбаба. Грім гордо гарчить: р-р-р!',
      'The mane is as fluffy as a dandelion. Thunder says a proud roar!',
    ],
  },
  {
    who: 'bear',
    dirt: 'jam',
    name: ['Варення втекло', 'Runaway jam'],
    ask: [
      'Ведмедик Гуцик шукав варення. І знайшов! Усім собою. Рятуй, поки не прилип!',
      'Bobby the bear was looking for jam. He found it, with all of himself! Help before he sticks to the floor!',
    ],
    end: ['Гуцик більше не липкий. Але пахне малиною й досі!', 'Bobby is not sticky any more. He still smells of raspberries!'],
  },
  {
    who: 'sheep',
    dirt: 'soot',
    name: ['Чорна хмаринка', 'The black little cloud'],
    ask: [
      'Вівця Хмаринка грала в хованки й залізла в комин. Поверни їй білу вовну!',
      'Cloudy the sheep played hide-and-seek inside a chimney. Make her wool white again!',
    ],
    end: ['Хмаринка така біла, що сніг позаздрив.', 'Cloudy is so white that the snow is jealous.'],
  },
  {
    who: 'raccoon',
    dirt: 'mud',
    name: ['А хто помиє Бульку?', 'Who will wash Bubbles?'],
    ask: [
      'Булька відмила всіх, а сама вся в болоті. Тепер твоя черга дбати про неї!',
      'Bubbles has washed everyone, and now she is covered in mud. It is your turn to look after her!',
    ],
    end: ['Булька сяє! Лазню зачинено: усі друзі чисті.', 'Bubbles sparkles! The bathhouse is closed: every friend is clean.'],
  },
];
/* ---------- бруд ---------- */
const SPOTS = [
  [-54, -258],
  [6, -276],
  [58, -250],
  [-72, -206],
  [72, -200],
  [-46, -132],
  [4, -138],
  [52, -128],
  [-62, -86],
  [0, -88],
  [62, -80],
  [-32, -44],
  [34, -46],
];
const PAINT = ['#ff6f91', '#ffd23f', '#6fb6ff', '#58b56c', '#b184e0'];
const DIRT = {
  mud: () => (
    E(0, 0, 30, 24, '#7a5230'),
    E(-22, 12, 12, 10, '#7a5230'),
    E(20, -14, 11, 10, '#7a5230'),
    E(-6, -6, 10, 6, '#946640')
  ),
  flour: () => (E(0, 0, 30, 26, '#fffaf0'), E(-20, -12, 14, 12, '#fffaf0'), E(18, 13, 15, 12, '#f1e6d2')),
  paint: (i) => (E(0, 0, 28, 24, PAINT[i % 5]), E(20, 16, 9, 9, PAINT[i % 5]), P('M-6 14 L-6 38', null, PAINT[i % 5], 11)),
  leaf: (i) => {
    for (let j = 0; j < 9; j++) at(0, 0, 1, () => P('M-5 0 L0 -25 L5 0Z', '#6d8f3c'), (j * TAU) / 9 + i);
    E(0, 0, 15, 15, '#8aa84c');
    E(0, -3, 8, 7, '#b184e0');
  },
  jam: () => (E(0, 0, 28, 24, '#c22f52'), P('M10 10 L10 36', null, '#c22f52', 13), E(-8, -8, 8, 5, '#f07b96')),
  soot: () => (E(0, 0, 31, 26, '#3a3644'), E(-19, 14, 13, 11, '#4a4556'), E(17, -13, 14, 11, '#4a4556')),
};
const foam = () => (
    E(0, 0, 25, 23, '#d9f0fa'),
    E(-19, 10, 18, 17, '#fff'),
    E(19, 8, 19, 18, '#fff'),
    E(0, -13, 21, 19, '#fff'),
    E(-7, -18, 6, 5, '#d9f0fa')
  ),
  wet = () => {
    for (const [x, y, s] of [
      [-14, -4, 1],
      [12, 8, 0.8],
      [6, -20, 0.6],
    ])
      at(x, y, s, () => (P('M0 -15 Q13 4 0 11 Q-13 4 0 -15Z', '#5fb4ea'), E(-3, 2, 2, 4, '#e6f7ff')));
  };
/* ---------- знаряддя: мило, душ, рушник ---------- */
const TOOLS = [
  () => (
    P('M-30 -14 Q-30 -22 -20 -22 L20 -22 Q30 -22 30 -14 L30 12 Q30 20 20 20 L-20 20 Q-30 20 -30 12Z', '#ff9fb8'),
    P('M-14 -2 L14 -2', null, '#ffd6e0', 7),
    E(-24, -24, 9, 9, '#fff'),
    E(-10, -30, 12, 12, '#fff'),
    E(8, -27, 8, 8, '#fff')
  ),
  () => {
    P('M30 -34 L4 -12', null, '#8a8fa3', 11);
    P('M-26 -6 Q-12 -30 14 -18 L12 6Z', '#b6bccb');
    P('M-22 6 L-28 22 M-8 8 L-12 28 M6 10 L4 26', null, '#5fb4ea', 5);
  },
  () => (P('M-28 -28 L28 -28 L28 28 L-28 28Z', '#ffd23f'), P('M-28 -14 L28 -14 M-28 14 L28 14', null, '#fff8ea', 7)),
];
const SAY = [
  ['Намилюй!', 'Soap time!'],
  ['Тепер змиваймо!', 'Now rinse!'],
  ['Витри рушником!', 'Dry with the towel!'],
];
let spots = [],
  phase = 0,
  finger = null,
  S = 1,
  X = 0,
  Y = 0;
function start(i) {
  phase = 0;
  finger = null;
  spots = SPOTS.slice(0, i ? 13 : 9).map(([x, y], n) => ({ x, y: i ? y : SPOTS[(n * 3 + 1) % 13][1], v: 0 }));
  if (!i) spots.forEach((s, n) => ([s.x, s.y] = SPOTS[(n * 3 + 1) % 13]));
}
function place() {
  const wide = W > H;
  S = wide ? Math.min(W / 760, H / 400) : Math.min(W / 330, H / 600);
  X = wide ? W * 0.42 : W / 2;
  Y = wide ? H * 0.94 : H * 0.72;
}
const look = () => ({ spots, phase, S, X, Y });
const wash = (s, n) => {
  if (s.v >= 1) return;
  s.v = Math.min(1, s.v + n);
  idle = 0;
  if (s.v < 1) return;
  tone([520, 880, 660][phase] + Math.random() * 200, 0.1, 'sine', 0.07, [760, 620, 900][phase]);
  if (phase == 2) burst(X + s.x * S, Y + s.y * S, 5, ['#fff8ea', '#ffd23f']);
  if (spots.some((s) => s.v < 1)) return;
  if (phase == 2) return win();
  phase++;
  for (const s of spots) s.v = 0;
  tune([659, 880]);
  tell(tr(...SAY[phase]));
  say(tr(...SAY[phase]));
};
function play(dt) {
  if (!finger) return;
  const x = (finger.x - X) / S,
    y = (finger.y - Y) / S;
  for (const s of spots) if (Math.hypot(s.x - x, s.y - y) < 50) wash(s, dt * 2.6);
}
function bath() {
  g.fillStyle = '#c9ebf2';
  g.fillRect(0, 0, W, H);
  const t = 54 * S;
  g.strokeStyle = '#b5dfe8';
  g.lineWidth = 3;
  g.beginPath();
  for (let x = (X % t) - t; x < W + t; x += t) (g.moveTo(x, 0), g.lineTo(x, Y));
  for (let y = Y % t; y < Y; y += t) (g.moveTo(0, y), g.lineTo(W, y));
  g.stroke();
  g.fillStyle = '#d9a873';
  g.fillRect(0, Y - 14 * S, W, H);
  g.fillStyle = '#c28f5b';
  for (let y = Y + 26 * S; y < H; y += 40 * S) g.fillRect(0, y, W, 4 * S);
}
const tub = () => (
  P('M-150 -26 L150 -26 L122 40 L-122 40Z', '#6fb6ff'),
  P('M-150 -26 L150 -26', null, '#4d95e0', 16),
  P('M-120 10 L120 10', null, '#9fd0ff', 7)
);
function scene() {
  bath();
  if (mode == 'title') {
    const s = Math.min(W / 400, TH / 620);
    at(W / 2, TH * 0.66, s * 0.95, () => {
      beast('raccoon', calm ? 0.01 : 0.5, true);
      tub();
      for (let i = 0; i < 9; i++) at(-128 + i * 32, -36 - (i % 3) * 8, 0.9, foam);
    });
    for (let i = 0; i < 7; i++) {
      const y = calm ? 0.5 : (T * 0.06 + i / 7) % 1;
      bubble(W * ((i * 0.37 + 0.12) % 1), TH * (0.75 - y * 0.75), (10 + (i % 3) * 7) * s);
    }
    return;
  }
  const L = LEVELS[lv],
    glad = mode == 'joy' ? 1 : phase && !calm ? 0.12 : 0;
  if (W > H && L.who != 'raccoon') at(W * 0.12, Y, S * 0.62, () => beast('raccoon'));
  at(X, Y - (mode == 'joy' && !calm ? Math.abs(Math.sin(T * 7)) * 16 * S : 0), S, () => {
    beast(L.who, glad, mode == 'joy');
    spots.forEach((s, i) => {
      const old = 1 - s.v;
      const put = (f, k, a = 1) => k > 0.02 && ((g.globalAlpha = a), at(s.x, s.y, k, () => f(i)), (g.globalAlpha = 1));
      if (mode == 'joy') return;
      if (phase == 0) (put(DIRT[L.dirt], 1, old), put(foam, s.v));
      if (phase == 1) (put(foam, old), put(wet, s.v));
      if (phase == 2) put(wet, old);
    });
  });
  at(X, Y, S, tub);
  // три справи: зроблені, поточна, наступна
  const wide = W > H;
  TOOLS.forEach((f, i) => {
    const x = wide ? W * 0.84 : W / 2 + (i - 1) * 96 * S,
      y = wide ? H * 0.3 + i * H * 0.25 : H * 0.89,
      now = i == phase && mode == 'play';
    E(x, y, 42 * S, 42 * S, now ? '#fff8ea' : '#fff8ea88');
    g.globalAlpha = i <= phase || mode == 'joy' ? 1 : 0.4;
    at(x, y, S * (now && !calm ? 0.95 + Math.sin(T * 5) * 0.06 : 0.85), f);
    g.globalAlpha = 1;
    if (i < phase || mode == 'joy')
      at(x + 26 * S, y - 26 * S, S, () => (E(0, 0, 14, 14, '#58b56c'), P('M-6 0 L-1 5 L7 -5', null, '#fff', 4)));
  });
  if (mode != 'play') return;
  if (finger) at(finger.x, finger.y - 10 * S, S * 1.25, TOOLS[phase]);
  else if (idle > 2.5) {
    const s = spots.find((s) => s.v < 1),
      dx = calm ? 0 : Math.sin(T * 5) * 26 * S;
    at(X + s.x * S + dx, Y + s.y * S + 24 * S, S, hand);
  }
}
function bubble(x, y, r) {
  E(x, y, r, r, '#ffffff66');
  E(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.2, '#fff');
}
const portrait = (i, done) =>
  at(150, 196, 0.58, () => {
    const L = LEVELS[i];
    beast(L.who, done ? 0.01 : 0, done);
    if (!done) SPOTS.forEach(([x, y], n) => at(x, y, 0.9, () => DIRT[L.dirt](n)));
  });
const put = (e) => (finger = { x: e.clientX, y: e.clientY, id: e.pointerId });
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play' || finger) return;
  put(e);
  idle = 0;
});
addEventListener('pointermove', (e) => finger?.id === e.pointerId && put(e));
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => finger?.id === e.pointerId && (finger = null));
keys(() =>
  wash(
    spots.find((s) => s.v < 1),
    1,
  ),
);
titled('Лазня Бульки', 'Bubbles’ Bathhouse');
cv.setAttribute('aria-label', tr('Лазня. Пробіл миє наступну пляму.', 'Bathhouse. Space washes the next spot.'));
levels('wash');
