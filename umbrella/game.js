/* Дивопарасолька: Пуць летить, пливе чи ховається від дощу, а дитина водить його вліво-вправо й ловить потрібне. */
const REST = ['Пуць хоче спати', 'Pip is sleepy'];
// way: air (спускається, усе летить знизу), boat (пливе), rain (стоїть під дощем)
const LEVELS = [
  {
    way: 'air',
    want: 'apple',
    n: 4,
    other: ['leaf'],
    name: ['Вітер-пустун', 'The cheeky wind'],
    ask: [
      'Вітер підхопив Пуцеву парасольку разом із Пуцем! Лови яблука, поки летимо. Води пальцем вліво і вправо!',
      'The wind has carried off Pip’s umbrella, and Pip with it! Catch the apples on the way. Slide your finger left and right!',
    ],
    end: ['М’яке приземлення! Яблук вистачило на пиріг.', 'A soft landing! There were enough apples for a pie.'],
  },
  {
    way: 'boat',
    want: 'duck',
    n: 4,
    other: ['leaf', 'log'],
    name: ['Парасолька-човник', 'The umbrella boat'],
    ask: [
      'Гоп! Парасолька перевернулася й стала човником. Каченята загубили маму. Підбери їх!',
      'Hop! The umbrella flipped over and became a boat. The ducklings have lost their mum. Pick them up!',
    ],
    end: ['Мама-качка перелічила малят: усі на місці! Кря!', 'Mother duck counted her little ones: all here! Quack!'],
  },
  {
    way: 'rain',
    want: 'berry',
    n: 5,
    other: ['drop'],
    name: ['Суничний дощик', 'Strawberry rain'],
    ask: [
      'Крап-крап! Вітер струшує з гірки суниці просто в дощ. Лови їх парасолькою!',
      'Drip-drop! The wind is shaking wild strawberries down with the rain. Catch them in the umbrella!',
    ],
    end: ['Суха голова й повна парасолька суниць. Оце погода!', 'A dry head and an umbrella full of strawberries. What weather!'],
  },
  {
    way: 'air',
    want: 'letter',
    n: 5,
    other: ['leaf', 'cloud'],
    name: ['Повітряна пошта', 'Air mail'],
    ask: [
      'Листоноша Сорока чхнула, і листи розлетілися. Збери їх, доки не змокли!',
      'Postbird Magpie sneezed and the letters flew everywhere. Gather them before they get wet!',
    ],
    end: [
      'Усі листи на місці. А один був для Пуця: «Приходь на чай!»',
      'Every letter is safe. And one was for Pip: “Come to tea!”',
    ],
  },
  {
    way: 'boat',
    want: 'star',
    n: 5,
    other: ['log', 'leaf'],
    name: ['Зірки в річці', 'Stars in the river'],
    ask: [
      'Уночі в річку попадали зірочки й тремтять від холоду. Витягни їх!',
      'Little stars have fallen into the river and are shivering. Fish them out!',
    ],
    end: ['Зірочки зігрілися, підстрибнули й повернулися на небо.', 'The stars warmed up, jumped and went back to the sky.'],
  },
  {
    way: 'rain',
    want: 'nut',
    n: 6,
    other: ['drop', 'leaf'],
    name: ['Горіхова злива', 'The nut storm'],
    ask: [
      'Білка трусить ліщину, а кошик забула. Стань під гілку з парасолькою!',
      'Squirrel is shaking the hazel tree and forgot her basket. Stand below with your umbrella!',
    ],
    end: [
      'Білка має запас на всю зиму й пригостила Пуця.',
      'Squirrel is ready for the whole winter, and she shared some with Pip.',
    ],
  },
  {
    way: 'air',
    want: 'melon',
    n: 6,
    other: ['cloud', 'leaf'],
    name: ['Кавунове свято', 'The watermelon party'],
    ask: [
      'Друзі чекають на галявині. Злови шість скибок кавуна, щоб вистачило всім!',
      'Friends are waiting in the meadow. Catch six slices of watermelon so that everyone gets one!',
    ],
    end: [
      'Парасолька стала дахом над столом, і свято почалося!',
      'The umbrella became a roof over the table, and the party began!',
    ],
  },
];
const THING = {
  apple: () => (
    E(0, 4, 25, 24, '#e8463f'),
    E(-9, -4, 6, 8, '#ff9d8f'),
    P('M0 -16 Q2 -28 8 -32', null, '#7a4a2b', 5),
    P('M4 -24 Q22 -36 26 -22 Q14 -14 4 -24Z', '#58b56c')
  ),
  duck: sticker(
    () => (
      E(0, 8, 28, 18, '#ffd23f'),
      E(16, -12, 15, 14, '#ffd23f'),
      P('M28 -14 L42 -9 L28 -4Z', '#f58a1f'),
      eye(19, -15, 3.5),
      P('M-14 4 Q-2 18 10 4', null, '#e8a800', 4)
    ),
    3.2,
  ),
  berry: () => (
    P('M0 28 Q-28 6 -20 -10 Q0 -22 20 -10 Q28 6 0 28Z', '#e8323f'),
    P('M-18 -12 L0 -6 L18 -12 L8 -20 L0 -28 L-8 -20Z', '#4fa35b'),
    E(-8, 2, 2, 3, '#ffe88a'),
    E(6, 0, 2, 3, '#ffe88a'),
    E(0, 13, 2, 3, '#ffe88a')
  ),
  letter: () => (
    P('M-30 -20 H30 V20 H-30Z', '#fff8ea', '#c9b896', 4),
    P('M-30 -20 L0 4 L30 -20', null, '#c9b896', 4),
    E(0, 6, 7, 7, '#e8463f')
  ),
  star: () => (
    P('M0 -30 L9 -10 L30 -8 L14 6 L19 27 L0 16 L-19 27 L-14 6 L-30 -8 L-9 -10Z', '#ffd23f', '#ffd23f', 5),
    eye(-7, 0, 3.5),
    eye(7, 0, 3.5)
  ),
  nut: () => (
    E(0, 6, 21, 23, '#c98544'),
    P('M-23 -2 Q-20 -26 0 -26 Q20 -26 23 -2 Q12 -10 0 -3 Q-12 -10 -23 -2Z', '#7c9a45'),
    E(-7, 8, 4, 8, '#e3b07a')
  ),
  melon: () => (
    P('M-34 -10 A34 34 0 0 0 34 -10Z', '#3f9b57'),
    P('M-28 -10 A28 28 0 0 0 28 -10Z', '#fff0d6'),
    P('M-24 -10 A24 24 0 0 0 24 -10Z', '#f2505a'),
    E(-9, -2, 2.5, 4, INK),
    E(9, -2, 2.5, 4, INK),
    E(0, 5, 2.5, 4, INK)
  ),
  leaf: () => (P('M-24 14 Q-18 -22 24 -18 Q20 18 -24 14Z', '#b9cf7a'), P('M-24 14 L12 -8', null, '#8fa850', 4)),
  log: () => (P('M-34 0 L34 0', null, '#8a5f3c', 24), E(34, 0, 10, 12, '#d9a873'), E(34, 0, 4, 5, '#8a5f3c')),
  cloud: () => (E(-16, 4, 20, 15, '#fff'), E(14, 5, 22, 15, '#fff'), E(0, -8, 20, 17, '#fff')),
  drop: () => P('M0 -20 Q16 6 0 15 Q-16 6 0 -20Z', '#5fb4ea'),
};
// парасолька в горошок; ручка сходить у точку 0,0
function brolly() {
  P('M0 -96 L0 -6 Q0 8 12 6', null, '#7a4a2b', 6);
  P(
    'M-84 -84 Q-76 -160 0 -164 Q76 -160 84 -84 Q70 -98 56 -84 Q42 -98 28 -84 Q14 -98 0 -84 Q-14 -98 -28 -84 Q-42 -98 -56 -84 Q-70 -98 -84 -84Z',
    '#ff6f91',
  );
  P('M-28 -84 Q-28 -140 0 -164 Q28 -140 28 -84 Q14 -98 0 -84 Q-14 -98 -28 -84Z', '#ffa3b8');
  for (const [x, y] of [
    [-54, -112],
    [54, -112],
    [0, -122],
    [-34, -140],
    [34, -140],
  ])
    E(x, y, 7, 7, '#fff8ea');
  P('M0 -164 L0 -174', null, '#7a4a2b', 6);
}
function pip(up = 0) {
  for (const s of [-1, 1]) {
    E(s * 25, -44, 11, 11, '#d99a55');
    E(s * 25, -44, 6, 6, '#ffc7c0');
    E(s * 13, 40, 13, 8, '#f3b9a2');
  }
  E(0, 8, 34, 36, '#e8ad66');
  E(0, 14, 23, 26, '#fff3df');
  E(0, -22, 33, 29, '#e8ad66');
  for (const s of [-1, 1]) {
    E(s * 18, -13, 14, 11, '#fff3df');
    eye(s * 12, -26, 5);
    P(up ? `M${s * 28} 2 Q${s * 50} -12 ${s * 42} -48` : `M${s * 28} 0 Q${s * 30} -10 ${s * 22} -6`, null, '#d99a55', 11);
  }
  E(0, -17, 5, 4, '#c25f5f');
  P('M-7 -10 Q0 -4 7 -10', null, INK, 3.5);
}
pip = sticker(pip, 4);
let got = 0,
  items = [],
  next = 0,
  px = 0,
  tilt = 0,
  finger = null,
  used = false,
  since = 0,
  S = 1,
  Y = 0;
const lvl = () => LEVELS[lv];
function start() {
  got = next = since = tilt = 0;
  items = [];
  finger = null;
  used = false;
  px = W / 2 || 0;
}
function place() {
  S = Math.min(W / 380, H / 560) * (W > H ? 1.25 : 1);
  Y = mode != 'title' && lvl().way == 'air' ? H * 0.46 : H * (W > H ? 0.8 : 0.76);
  px = Math.max(60 * S, Math.min(W - 60 * S, px || W / 2));
}
const look = () => ({ got, items, px, Y, S, want: lvl().want, n: lvl().n });
function spawn() {
  const L = lvl(),
    want = since > 0 || Math.random() < 0.55;
  since = want ? 0 : 1;
  const x = 0.14 + Math.random() * 0.72;
  items.push({
    k: want ? L.want : L.other[(Math.random() * L.other.length) | 0],
    x: x * W,
    y: L.way == 'air' ? H + 40 : -40,
    r: Math.random() * TAU,
    vx: 0,
  });
}
function play(dt) {
  const L = lvl(),
    v = H * (L.way == 'air' ? -0.24 : 0.24),
    catchY = L.way == 'rain' ? Y - 120 * S : L.way == 'boat' ? Y + 10 * S : Y - 30 * S;
  if ((next -= dt) < 0) {
    spawn();
    next = 1.05;
  }
  if (finger) {
    const x = Math.max(60 * S, Math.min(W - 60 * S, finger.x)),
      d = (x - px) * Math.min(1, dt * 10);
    px += d;
    tilt = Math.max(-0.3, Math.min(0.3, d / (S * 40)));
  } else tilt *= 0.9;
  for (const o of items) {
    o.y += v * dt;
    o.x += o.vx * dt;
    if (o.gone || o.vx || Math.abs(o.y - catchY) > 52 * S || Math.abs(o.x - px) > 74 * S) continue;
    if (o.k != L.want) {
      // непотрібне м'яко відскакує
      o.vx = (o.x < px ? -1 : 1) * W * 0.5;
      tone(330, 0.1, 'sine', 0.05, 260);
      continue;
    }
    o.gone = true;
    got++;
    idle = 0;
    tone(440 * 2 ** (got / 6), 0.25, 'triangle', 0.14);
    burst(o.x, o.y, 9, ['#ffd23f', '#fff8ea', '#ff6f91']);
    tell(tr(`${got} з ${L.n}`, `${got} of ${L.n}`));
    if (got == L.n) return win();
  }
  items = items.filter((o) => !o.gone && o.y > -60 && o.y < H + 60 && o.x > -60 && o.x < W + 60);
}
function world(way) {
  const night = mode != 'title' && lvl().want == 'star';
  g.fillStyle = night ? '#2a3a70' : way == 'rain' ? '#b7cfdd' : '#bfe6fb';
  g.fillRect(0, 0, W, H);
  if (way == 'boat') {
    g.fillStyle = night ? '#2f5a94' : '#6cbbe0';
    g.fillRect(0, 0, W, H);
    for (const s of [-1, 1]) {
      const x = s < 0 ? 0 : W;
      for (let i = -1; i < 9; i++)
        E(
          x,
          ((i * H) / 7 + (calm ? 0 : (T * H * 0.12) % (H / 7))) | 0,
          30 * S + (i % 2) * 3,
          H / 10,
          night ? '#2f6b55' : '#8fcf7c',
        );
    }
    for (let i = 0; i < 10; i++) {
      const y = ((i * 97) % 100) / 100,
        yy = calm ? y : (y + T * 0.12) % 1;
      P('M-16 0 Q0 -9 16 0', null, night ? '#6f9ad0' : '#c9ecfa', 4, 0);
      at(W * (0.18 + ((i * 41) % 64) / 100), yy * H, S, () => P('M-16 0 Q0 -9 16 0', null, night ? '#6f9ad0' : '#c9ecfa', 4));
    }
    return;
  }
  for (let i = 0; i < 5; i++) {
    const y = ((i * 0.23 + 0.05) % 1) * H,
      yy = calm || way != 'air' ? y * 0.6 : H - ((H - y + T * H * 0.1) % (H * 1.2)) + 60;
    at(W * ((i * 0.37 + 0.12) % 1), yy, S * 1.5, () => ((g.globalAlpha = 0.65), THING.cloud(), (g.globalAlpha = 1)));
  }
  if (way == 'air') return;
  E(W * 0.2, H * 1.02, W * 0.7, H * 0.2, '#9fd08a');
  E(W * 0.85, H * 1.02, W * 0.7, H * 0.17, '#86c077');
  if (way == 'rain')
    for (let i = 0; i < 26; i++) {
      const y = calm ? (i * 37) % 100 : (i * 37 + T * 90) % 100;
      P(`M${(((i * 53) % 100) * W) / 100} ${(y * H) / 100} l-3 16`, null, '#8db8d2', 3);
    }
}
function hero(way) {
  if (way == 'boat') {
    at(0, 0, 1, () => (P('M-84 -6 Q-70 62 0 66 Q70 62 84 -6Z', '#ff6f91'), P('M-28 -6 Q-22 58 0 66 Q22 58 28 -6Z', '#ffa3b8')));
    at(0, -26, 1, () => pip(0));
    P('M-84 -6 Q-70 62 0 66 Q70 62 84 -6 Q60 14 0 14 Q-60 14 -84 -6Z', '#ff6f91');
    for (const [x, y] of [
      [-48, 30],
      [48, 30],
      [0, 40],
    ])
      E(x, y, 7, 7, '#fff8ea');
    return;
  }
  brolly();
  at(-4, 26, 1, () => pip(1));
}
function scene() {
  if (mode == 'title') {
    world('air');
    const s = Math.min(W / 400, H / 620);
    return at(
      W / 2,
      H * 0.55 + (calm ? 0 : Math.sin(T * 1.6) * 12 * s),
      s * 1.45,
      () => hero('air'),
      calm ? 0 : Math.sin(T * 1.2) * 0.07,
    );
  }
  const L = lvl(),
    way = L.way;
  world(way);
  for (const o of items) at(o.x, o.y, S * 1.15, THING[o.k], o.k == 'drop' || calm ? 0 : Math.sin(T * 2 + o.r) * 0.25);
  const bob = calm ? 0 : Math.sin(T * 2.4) * 5 * S,
    y = Y + bob - (mode == 'joy' && !calm ? Math.abs(Math.sin(T * 6)) * 18 * S : 0);
  at(px, y, S, () => hero(way), tilt);
  // скільки вже спіймано
  const u = Math.min(1, W / 380) * U,
    w = Math.min(34 * u, (W - 190 * U) / L.n); // між кнопками «додому» і «звук»
  P(`M${W / 2 - (L.n * w) / 2 - 8 * u} ${34 * u} L${W / 2 + (L.n * w) / 2 + 8 * u} ${34 * u}`, null, '#fff8ea', 44 * u);
  for (let i = 0; i < L.n; i++) {
    g.globalAlpha = i < got ? 1 : 0.25;
    at(W / 2 + (i - (L.n - 1) / 2) * w, 34 * u, Math.min(0.5 * u, w / 62), THING[L.want]);
  }
  g.globalAlpha = 1;
  if (mode == 'play' && !finger && (!used || idle > 6))
    at(px + (calm ? 0 : Math.sin(T * 2.4) * 70 * S), Math.min(H - 60 * S, Y + 80 * S), S, hand);
}
const portrait = (i, done) => {
  at(done ? 105 : 88, 146, 0.82, () => hero(LEVELS[i].way));
  if (done) for (let j = 0; j < 4; j++) at(196 + (j % 2) * 56, 80 + (j >> 1) * 60, 0.95, THING[LEVELS[i].want]);
  else at(222, 100, 1.7, THING[LEVELS[i].want]);
};
const put = (e) => ((finger = { x: e.clientX, id: e.pointerId }), (used = true));
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play' || finger?.id >= 0) return;
  put(e);
});
addEventListener('pointermove', (e) => finger && finger.id === e.pointerId && put(e));
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => finger?.id === e.pointerId && (finger = null));
const go = (x) => ((finger = { x, id: -1 }), (used = true));
// пробіл веде до найближчого потрібного
keys(() => {
  const o = items.filter((o) => o.k == lvl().want && !o.gone).sort((a, b) => Math.abs(a.y - Y) - Math.abs(b.y - Y))[0];
  if (o) go(o.x);
});
addEventListener(
  'keydown',
  (e) => mode == 'play' && e.target == cv && /^Arrow(Left|Right)$/.test(e.key) && go(px + (e.key == 'ArrowLeft' ? -90 : 90) * S),
);
titled('Дивопарасолька', 'The Wonder Umbrella');
cv.setAttribute(
  'aria-label',
  tr(
    'Пуць із парасолькою. Стрілки рухають, пробіл веде до потрібного.',
    'Pip with an umbrella. Arrows move, Space goes to the right thing.',
  ),
);
levels('umbrella');
