/* Гараж Гайки: складаємо машинку з деталей, фарбуємо й веземо її другові. Програти не можна. */
const LEAF = '#58b56c',
  GLASS = '#d6f1ff',
  AMBER = '#ffd23f';

/* ---------- деталі: центр у точці 0,0 ---------- */
const wheel = (r, a = 0) => {
  E(0, 0, r, r, INK);
  E(0, 0, r * 0.62, r * 0.62, AMBER);
  for (let i = 0; i < 5; i++)
    E(Math.cos(a + (i * TAU) / 5) * r * 0.34, Math.sin(a + (i * TAU) / 5) * r * 0.34, r * 0.17, r * 0.17, '#f0a91b');
  E(0, 0, r * 0.16, r * 0.16, '#fff8ea');
};
const PART = {
  wheel: (a) => wheel(34, a),
  big: (a) => wheel(50, a),
  lamp: () => (P('M-14 -16 Q14 -18 16 0 Q14 18 -14 16Z', '#f0a91b'), E(8, 0, 9, 13, '#fffbe0')),
  leaf: () => (
    P('M0 26 Q-44 14 -48 -22 Q-20 -18 -8 -2 Q-12 -36 4 -46 Q16 -26 10 -2 Q28 -22 50 -18 Q42 16 0 26Z', LEAF),
    P('M0 22 L2 -30 M0 22 L-32 -10 M0 22 L34 -8', null, '#3f9b57', 4)
  ),
  window: () => (
    P('M-36 26 Q-36 -28 6 -28 Q36 -26 40 26Z', '#fff8ea'),
    P('M-27 19 Q-26 -20 5 -20 Q28 -18 31 19Z', GLASS),
    P('M-14 12 L0 -12', null, '#fff', 5)
  ),
  door: () => (
    P('M-26 44 L-26 -34 Q0 -50 26 -34 L26 44Z', '#c4692b'),
    P('M-16 -2 L-16 -28 Q0 -38 16 -28 L16 -2Z', GLASS),
    E(14, 14, 5, 5, AMBER)
  ),
  horn: () => (P('M-26 -8 L6 -8 L28 -22 L28 22 L6 8 L-26 8Z', AMBER), E(28, 0, 6, 22, '#f0a91b'), E(-28, 0, 12, 13, '#ff6f91')),
  siren: () => (
    P('M-22 14 Q-22 -20 0 -20 Q22 -20 22 14Z', '#6fb6ff'),
    P('M-28 16 L28 16', null, '#8a8fa3', 10),
    E(-7, -4, 5, 9, '#fff9')
  ),
  pipe: () => (P('M-12 40 L-12 -24 L12 -24 L12 40Z', '#8a8fa3'), P('M-18 -28 L18 -28', null, '#6b7086', 12)),
  bucket: () => (
    P('M-70 14 L-24 -22 L4 -4', null, '#f0a91b', 13),
    P('M0 -22 L46 -22 Q50 26 14 28 L0 14Z', AMBER),
    P('M46 -20 l12 6 M46 -2 l12 5 M40 14 l10 8', null, '#f0a91b', 7)
  ),
  seat: () => (P('M-28 26 L-28 -30 Q-14 -40 -8 -26 L-6 4 L28 6 L28 26Z', '#6f63c9'), E(8, 6, 20, 6, '#8d82e0')),
};
// підказка для незрячих і для читання вголос
const PARTS = {
  wheel: ['колесо', 'a wheel'],
  big: ['велике колесо', 'a big wheel'],
  lamp: ['фару', 'the headlight'],
  leaf: ['листочок', 'the leaf'],
  window: ['вікно', 'the window'],
  door: ['двері', 'the door'],
  horn: ['дудку', 'the horn'],
  siren: ['мигалку', 'the flashing light'],
  pipe: ['трубу', 'the pipe'],
  bucket: ['ківш', 'the digger bucket'],
  seat: ['крісло', 'the seat'],
};
const seeds = (list, c = '#ffe08a') => list.forEach(([x, y]) => E(x, y, 4, 6, c, 0.3));
/* ---------- машинки: земля це y=0, їдуть праворуч; slots: [деталь, x, y] ---------- */
const CARS = [
  {
    name: ['Полуничка', 'Strawberry'],
    paint: '#ef4b45',
    ask: [
      'Сонечко Крапка хоче кататися з вітерцем. Перетягни деталі на полуничку!',
      'Dot the ladybug wants to ride with the wind in her antennae. Drag the parts onto the strawberry!',
    ],
    end: ['Крапка мчить по саду, тільки цяточки миготять!', 'Dot zooms around the garden so fast her spots are a blur!'],
    who: 'ladybug',
    sits: [-20, -146],
    body(c) {
      P('M-140 -44 Q-158 -146 -40 -150 Q60 -150 134 -92 Q162 -64 138 -36 L-130 -36Z', c);
      seeds([
        [-112, -72],
        [-84, -108],
        [-60, -66],
        [90, -84],
        [110, -58],
        [-20, -58],
        [60, -56],
      ]);
    },
    slots: [
      ['wheel', -84, -34],
      ['wheel', 84, -34],
      ['window', 18, -104],
      ['leaf', -84, -152],
    ],
  },
  {
    name: ['Морквинка', 'Carrot'],
    paint: '#ff8a3d',
    ask: [
      'Равлик Тихон мріє хоч раз приїхати першим. Збери йому гоночну моркву!',
      'Slowpoke the snail dreams of coming first just once. Build him a racing carrot!',
    ],
    end: ['Тихон приїхав перший! І ще пів дня чекав на решту.', 'Slowpoke came first! Then he waited half a day for the others.'],
    who: 'snail',
    sits: [10, -126],
    body(c) {
      P('M-128 -40 Q-152 -112 -90 -112 Q60 -104 172 -46 Q176 -34 160 -32 L-118 -32Z', c);
      P('M-40 -106 L-36 -88 M30 -96 L34 -78 M92 -78 L95 -62', null, '#0002', 6);
    },
    slots: [
      ['big', -78, -50],
      ['wheel', 92, -34],
      ['seat', 6, -112],
      ['leaf', -136, -112],
      ['lamp', 146, -56],
    ],
  },
  {
    name: ['Гарбузобус', 'Pumpkin bus'],
    paint: '#f59a23',
    ask: [
      'Хор цвіркунів запізнюється на концерт. Усім вистачить місця в гарбузі!',
      'The cricket choir is late for the concert. There is room for everyone in a pumpkin!',
    ],
    end: ['Хор співав усю дорогу. Навіть гарбуз підспівував!', 'The choir sang all the way. Even the pumpkin hummed along!'],
    who: 'cricket',
    sits: [62, -190],
    body(c) {
      P('M-150 -100 Q-150 -190 -70 -186 Q0 -206 70 -186 Q150 -190 150 -100 Q150 -34 90 -34 L-90 -34 Q-150 -34 -150 -100Z', c);
      P('M-62 -184 Q-96 -110 -62 -36 M62 -184 Q96 -110 62 -36 M0 -194 L0 -36', null, '#0002', 7);
      P('M-8 -190 Q-10 -222 18 -226 L24 -212 Q10 -208 12 -190Z', '#3f9b57');
    },
    slots: [
      ['wheel', -88, -34],
      ['wheel', 88, -34],
      ['door', -4, -84],
      ['window', -88, -124],
      ['window', 86, -124],
    ],
  },
  {
    name: ['Кавуновоз', 'Melon truck'],
    paint: '#3f9b57',
    ask: [
      'Гайка везе на ринок цілу гору яблук. Склади кавунову вантажівку!',
      'Nutty is taking a mountain of apples to market. Put the melon truck together!',
    ],
    end: ['Яблука доїхали всі. Майже. Одне хтось надкусив!', 'All the apples arrived. Almost. Somebody took a bite of one!'],
    who: 'nutty',
    sits: [0, 0],
    body(c) {
      P('M24 -40 L24 -156 Q30 -172 60 -172 Q122 -168 138 -96 Q160 -88 156 -40Z', c);
      P('M-156 -104 Q-150 -44 -60 -40 L16 -40 L16 -104Z', c);
      P('M-150 -104 L12 -104 L10 -90 L-146 -90Z', '#fff8ea');
      P('M-142 -90 L8 -90 L6 -58 L-120 -58Z', '#ef4b45');
      seeds(
        [
          [-104, -76],
          [-66, -72],
          [-30, -78],
        ],
        INK,
      );
      if (mode == 'load') return; // у навчанні кузов порожній
      for (const [x, y] of [
        [-112, -120],
        [-74, -122],
        [-36, -120],
        [-92, -148],
        [-54, -148],
      ]) {
        E(x, y, 20, 19, '#ff6f5a');
        P(`M${x} ${y - 16} l4 -10`, null, '#8a5a34', 4);
      }
    },
    slots: [
      ['big', -86, -50],
      ['wheel', 98, -34],
      ['window', 78, -128],
      ['lamp', 146, -72],
      ['horn', 74, -190],
    ],
  },
  {
    name: ['Грибна швидка', 'Mushroom ambulance'],
    paint: '#f2555a',
    ask: [
      'У метелика Нічки зім’ялося крильце! Терміново збирай грибну швидку.',
      'Luna the moth has a crumpled wing! Quick, build the mushroom ambulance.',
    ],
    end: ['Крильце розгладили, чаю налили. Нічка знову літає!', 'Wing smoothed, tea poured. Luna is flying again!'],
    who: 'moth',
    sits: [-74, -192],
    body(c) {
      P('M-124 -120 L124 -120 Q142 -76 134 -36 L-130 -36 Q-138 -76 -124 -120Z', '#fff3dc');
      P('M-160 -112 Q-150 -206 0 -210 Q150 -206 160 -112 Q0 -132 -160 -112Z', c);
      for (const [x, y, r] of [
        [-96, -150, 15],
        [-30, -176, 17],
        [54, -160, 20],
        [116, -140, 11],
      ])
        E(x, y, r, r * 0.85, '#fff8ea');
      P('M-104 -78 L-72 -78 M-88 -94 L-88 -62', null, '#f2555a', 11);
    },
    slots: [
      ['wheel', -84, -34],
      ['wheel', 86, -34],
      ['door', -24, -80],
      ['window', 76, -88],
      ['siren', 0, -222],
      ['lamp', 130, -56],
    ],
  },
  {
    name: ['Баклажан-копач', 'Digger aubergine'],
    paint: '#7a56b8',
    ask: [
      'Зорик копає новий ставок, і лапи вже гудуть. Збудуй йому справжній екскаватор!',
      'Zoryk is digging a new pond, and his paws are tired. Build him a real digger!',
    ],
    end: ['Ставок готовий! Зорик перший шубовснув у воду.', 'The pond is ready! Zoryk was the first to splash in.'],
    who: 'zoryk',
    sits: [-104, -148],
    body(c) {
      P('M-150 -92 Q-154 -168 -70 -160 Q20 -150 92 -118 Q140 -96 130 -44 L-120 -40 Q-150 -50 -150 -92Z', c);
      P(
        'M-150 -110 Q-176 -120 -178 -146 Q-160 -138 -150 -146 Q-146 -166 -128 -172 Q-124 -148 -110 -140 Q-120 -116 -150 -110Z',
        LEAF,
      );
      E(-60, -138, 34, 8, '#fff3', -0.05);
    },
    slots: [
      ['big', -84, -50],
      ['big', 62, -50],
      ['window', 30, -116],
      ['pipe', -44, -190],
      ['bucket', 156, -86],
      ['lamp', 112, -92],
    ],
  },
];
const COLORS = ['#ef4b45', '#ff8a3d', '#ffc62b', '#3f9b57', '#3f9fd8', '#7a56b8', '#ff7fa8'];

/* ---------- Гайка й друзі: ноги в точці 0,0 ---------- */
function nutty(wave = 0) {
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * (0.6 + (i / 11) * 0.98);
    at(
      -6 + Math.cos(a) * 36,
      -48 + Math.sin(a) * 38,
      1,
      () => P('M-11 0 L0 -28 L11 0Z', i % 2 ? '#8a5a34' : '#a87245'),
      a + Math.PI / 2,
    );
  }
  E(-6, -46, 42, 44, '#8a5a34');
  E(8, -40, 32, 36, '#ffe0b8');
  P('M-18 -34 L34 -34 L36 -4 L-20 -4Z', '#3f7fc4');
  P('M-12 -34 L-8 -58 M28 -34 L22 -56', null, '#3f7fc4', 8);
  E(8, -20, 9, 7, '#6fb6ff');
  E(-8, -2, 14, 7, '#c98a55');
  E(24, -2, 14, 7, '#c98a55');
  E(16, -74, 28, 25, '#ffe0b8');
  E(42, -70, 11, 8, '#ffe0b8');
  E(51, -72, 6, 6, INK);
  eye(24, -80, 5);
  E(14, -66, 6, 4, '#ff9fb2');
  P('M30 -60 Q36 -55 42 -60', null, INK, 3);
  P('M-12 -86 Q8 -112 38 -94 L32 -86 Q10 -98 -8 -80Z', '#ff6f91');
  E(-14, -84, 8, 6, '#ff6f91');
  at(
    38,
    -34,
    1,
    () => {
      P('M0 0 L22 -20', null, '#c98a55', 10);
      P('M22 -20 L34 -42 M26 -46 a9 9 0 1 0 14 6', null, '#8a8fa3', 7);
    },
    wave,
  );
}
const WHO = {
  ladybug() {
    P('M-34 0 Q-34 -46 0 -48 Q34 -46 34 0Z', '#ef4b45');
    P('M0 -48 L0 0', null, '#b8322f', 4);
    for (const [x, y] of [
      [-18, -18],
      [-12, -34],
      [16, -26],
      [20, -8],
    ])
      E(x, y, 5, 5, INK);
    E(36, -20, 16, 15, INK);
    E(41, -22, 5, 6, '#fff');
    E(43, -21, 2.5, 3.5, INK);
    P('M38 -34 Q42 -48 52 -48 M32 -35 Q30 -50 38 -54', null, INK, 4);
  },
  snail() {
    P('M-40 0 Q-40 -14 -16 -14 L24 -14 Q28 -46 44 -46 Q58 -42 50 -14 Q46 0 30 0Z', '#f3cf8e');
    E(-8, -34, 28, 27, '#5aa9a0');
    P('M-8 -34 Q2 -42 6 -31 Q6 -16 -8 -16 Q-26 -20 -22 -39', null, '#d8f1e6', 4);
    P('M40 -44 L36 -58 M48 -43 L54 -56', null, '#f3cf8e', 5);
    eye(36, -59, 4.5);
    eye(55, -57, 4.5);
  },
  cricket() {
    P('M-24 -20 L-42 -48 L-46 0', null, '#3f8f4c', 6);
    E(-4, -24, 32, 14, '#6cc268', -0.1);
    E(30, -38, 16, 15, '#6cc268');
    eye(35, -40, 4.6);
    P('M31 -30 Q36 -26 41 -31 M27 -51 Q24 -74 8 -76 M35 -52 Q42 -74 58 -72', null, '#2f6b3b', 3.5);
  },
  moth() {
    for (const s of [-1, 1]) {
      E(s * 28, -50, 26, 21, '#b9a7e6', s * -0.5);
      E(s * 20, -24, 17, 14, '#d8ccf5', s * 0.4);
    }
    E(0, -34, 11, 26, '#f5ead2');
    E(0, -60, 14, 13, '#fff6e2');
    eye(-5, -61, 4);
    eye(5, -61, 4);
    P('M-5 -72 Q-10 -86 -20 -86 M5 -72 Q10 -86 20 -86 M-4 -53 Q0 -49 4 -53', null, INK, 3);
  },
  nutty: () => at(0, 0, 0.85, () => nutty(0)),
  zoryk() {
    E(-4, -26, 32, 27, '#5f66b3');
    E(14, -40, 22, 20, '#737ac6');
    E(32, -36, 10, 8, '#8d93d8');
    for (let i = 0; i < 8; i++)
      E(42 + Math.cos((i * TAU) / 8) * 6, -36 + Math.sin((i * TAU) / 8) * 6, 4, 2.4, '#ff6f91', (i * TAU) / 8);
    eye(21, -43, 4);
    P('M-8 -46 Q-6 -70 14 -70 Q34 -68 36 -48Z', AMBER);
    P('M-12 -46 L40 -48', null, '#f0a91b', 5);
  },
};

/* ---------- стан ---------- */
let mode = 'title', // title, card, build, paint, drive, joy
  lv = 0,
  T = 0,
  tm = 0,
  parts = [], // {k, x, y: де зараз, hx, hy: місце на полиці, slot}
  held = null,
  color = '',
  idle = 0,
  road = 0,
  hop = 0,
  up = 0,
  apples = [],
  eaten = 0,
  CXX,
  FLOOR,
  Z; // Z: масштаб машинки
const NEED = 5,
  save = { done: [], colors: {} };
{
  const p = json('garage');
  save.done = numbers(p?.done, CARS.length);
  for (const i of save.done) if (COLORS.includes(p?.colors?.[i])) save.colors[i] = p.colors[i];
}
const remember = () => keep('garage', JSON.stringify(save)),
  tell = (t) => ($('live').textContent = t);
function resize() {
  W = innerWidth;
  H = innerHeight;
  DPR = Math.min(2, devicePixelRatio || 1);
  cv.width = W * DPR;
  cv.height = H * DPR;
  C = Math.min(W / 9, H / 13);
  const wide = W > H;
  Z = wide ? Math.min(W / 900, H / 330) : Math.min(W / 410, H / 640);
  CXX = (wide ? W * 0.36 : W / 2) - (parts.some((p) => p.k == 'bucket') ? 18 * Z : 0);
  FLOOR = wide ? H * 0.88 : H * 0.55;
  shelf();
}
// деталі, що чекають: на телефоні внизу, на широкому екрані праворуч
function shelf() {
  const wide = W > H,
    cols = wide ? 2 : 3,
    x0 = wide ? W * 0.68 : 0,
    w = wide ? W * 0.32 : W,
    y0 = wide ? 70 * U : FLOOR + 40 * Z,
    h = H - y0 - (kind == 'cnt' && !wide ? 84 * U : 8),
    rows = Math.ceil(parts.length / cols);
  parts.forEach((p, i) => {
    p.hx = x0 + (w * ((i % cols) + 0.5)) / cols;
    p.hy = y0 + (h * (((i / cols) | 0) + 0.5)) / rows;
    if (!p.slot && p != held) [p.x, p.y] = [p.hx, p.hy];
  });
}
const spotOf = (s) => ({ x: CXX + s[1] * Z, y: FLOOR + s[2] * Z }),
  freeSlots = (k) => CARS[lv].slots.filter((s) => s[0] == k && !parts.some((p) => p.slot == s));

function drop(p) {
  held = null;
  if (kind) return loadUp(p);
  const s = freeSlots(p.k).find((s) => Math.hypot(spotOf(s).x - p.x, spotOf(s).y - p.y) < 62 * Z + 14);
  if (s) return fit(p, s);
  if (Math.hypot(p.x - p.hx, p.y - p.hy) > 40) tone(260, 0.16, 'sine', 0.06, 220);
}
function fit(p, s) {
  p.slot = s;
  idle = 0;
  const n = parts.filter((q) => q.slot).length,
    at = spotOf(s);
  tone(330 + n * 60, 0.12, 'square', 0.04);
  tune([523 + n * 40, 784 + n * 40], 0.09);
  burst(at.x, at.y, 12, [AMBER, '#fff8ea', '#ff6f91']);
  tell(tr(`Готово деталей: ${n} з ${parts.length}`, `Parts done: ${n} of ${parts.length}`));
  if (n < parts.length) return;
  mode = 'paint';
  tune([523, 659, 784, 1047]);
  cans();
}
function cans() {
  $('bar').hidden = false;
  $('ride').textContent = tr('Поїхали!', 'Let’s go!');
  $('cans').replaceChildren(
    ...COLORS.map((c, i) => {
      const b = document.createElement('button');
      b.style.background = c;
      b.setAttribute(
        'aria-label',
        tr('Фарба: ', 'Paint: ') +
          [
            ['червона', 'red'],
            ['оранжева', 'orange'],
            ['жовта', 'yellow'],
            ['зелена', 'green'],
            ['синя', 'blue'],
            ['фіолетова', 'purple'],
            ['рожева', 'pink'],
          ][i][eng ? 1 : 0],
      );
      b.onclick = () => {
        color = c;
        tone(400 + i * 60, 0.2, 'sine', 0.1, 600 + i * 60);
        burst(CXX, FLOOR - 100 * Z, 16, [c]);
      };
      return b;
    }),
  );
  $('ride').focus({ preventScroll: true });
  say(tr('Обери колір, і поїхали!', 'Pick a colour, and off we go!'));
}
$('ride').onclick = () => {
  if (kind) return counted();
  hush();
  $('bar').hidden = true;
  mode = 'drive';
  tm = road = hop = up = eaten = 0;
  apples = [];
  cv.focus({ preventScroll: true });
  tune([392, 523, 659]);
};
const jump = () => {
  idle = 0;
  if (hop == 0 && up == 0) {
    up = 1;
    hop = 0.001;
    tone(300, 0.2, 'sine', 0.1, 620);
  }
};

function step(dt) {
  T += dt;
  tm += dt;
  confetti(dt);
  if (mode == 'build' || mode == 'load') {
    tick(dt);
    idle += dt;
    for (const p of parts) {
      if (p == held) continue;
      const to = p.slot ? spotOf(p.slot) : { x: p.hx, y: p.hy },
        k = Math.min(1, dt * 12);
      p.x += (to.x - p.x) * k;
      p.y += (to.y - p.y) * k;
    }
  }
  if (mode == 'drive') {
    tick(dt);
    idle += dt;
    road += dt * 260;
    if (up) {
      hop += dt / 0.8;
      if (hop >= 1) {
        hop = up = 0;
        tone(180, 0.1, 'sine', 0.08);
      }
    }
    // яблука йдуть рядком одне за одним: пропустив, то буде наступне
    if (!apples.length || apples.at(-1).x < road + 420) apples.push({ x: (apples.at(-1)?.x ?? road + 260) + 400 });
    apples = apples.filter((a) => {
      const d = a.x - road;
      if (d < 130 && d > -130 && lift() > 70) {
        eaten++;
        tune([659, 988]);
        burst(driveX() + d * Z, groundY() - 290 * Z, 14, ['#ff6f5a', LEAF, AMBER]);
        tell(tr(`Яблук: ${eaten} з ${NEED}`, `Apples: ${eaten} of ${NEED}`));
        return false;
      }
      return d > -500;
    });
    if (eaten >= NEED) {
      mode = 'joy';
      tm = 0;
      hop = up = 0;
      if (!save.done.includes(lv)) save.done.push(lv);
      save.colors[lv] = color;
      remember();
      tune([523, 659, 784, 1047, 784, 1047], 0.13);
    }
  }
  if (mode == 'joy') {
    road += dt * 260 * Math.max(0, 1 - tm / 1.2);
    if (Math.random() < dt * 9) burst(Math.random() * W, H * 0.3 * Math.random(), 8, [AMBER, '#ff6f91', '#6fb6ff', LEAF]);
    if (tm > 2.8) finished();
  }
}
const lift = () => (up ? Math.sin(Math.min(1, hop) * Math.PI) * 120 : 0),
  driveX = () => (W > H ? W * 0.32 : W * 0.44),
  groundY = () => H * (W > H ? 0.84 : 0.68);

/* ---------- кадр ---------- */
function car(L, c, put = () => true, roll = 0) {
  L.body(c);
  for (const s of L.slots) if (put(s)) at(s[1], s[2], 1, () => PART[s[0]](roll / (s[0] == 'big' ? 50 : 34)));
}
function room() {
  g.fillStyle = '#ffe3b8';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffd59a';
  for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 32, FLOOR);
  // дошка з інструментами
  if (W < H && !kind)
    at(W > H ? W * 0.16 : W * 0.5, FLOOR - 300 * Z, Z, () => {
      P('M-130 -46 L130 -46 L130 40 L-130 40Z', '#c98a55');
      P('M-92 -24 L-92 20 M-104 -24 a12 12 0 0 1 24 0', null, '#8a8fa3', 9);
      P('M-30 -26 L-30 22', null, '#8a5a34', 9);
      P('M-50 -26 L-10 -26', null, '#6b7086', 16);
      P('M34 -28 L34 -4', null, '#ef4b45', 13);
      P('M34 -4 L34 24', null, '#8a8fa3', 6);
      E(94, -2, 20, 20, AMBER);
      E(94, -2, 9, 9, '#c98a55');
    });
  g.fillStyle = '#b9a58f';
  g.fillRect(0, FLOOR, W, H);
  g.fillStyle = '#a8937c';
  g.fillRect(0, FLOOR, W, 10 * Z);
}
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.lineCap = g.lineJoin = 'round';
  if (mode == 'title') titleDraw();
  else if (/drive|joy/.test(mode)) driveDraw();
  else if (kind) lessonDraw();
  else buildDraw();
  confettiDraw();
}
function buildDraw() {
  const L = CARS[lv];
  room();
  E(CXX, FLOOR + 4 * Z, 180 * Z, 12 * Z, '#0002');
  if (W > H) at(W * 0.07, FLOOR, Z * 1.05, () => nutty(calm ? 0 : Math.sin(T * 3) * 0.15));
  at(CXX, FLOOR, Z, () => car(L, color, (s) => parts.some((p) => p.slot == s && p != held)));
  // порожні місця: тінь потрібної деталі
  for (const s of L.slots) {
    if (parts.some((p) => p.slot == s)) continue;
    const q = spotOf(s),
      hot = held?.k == s[0];
    g.save();
    g.globalAlpha = hot && !calm ? 0.5 + Math.sin(T * 8) * 0.2 : 0.3;
    at(q.x, q.y, Z * (hot ? 1.08 : 1), PART[s[0]]);
    g.restore();
    g.setLineDash([7, 7]);
    g.strokeStyle = '#fff8ea';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(q.x, q.y, (s[0] == 'big' ? 54 : 42) * Z, 0, TAU);
    g.stroke();
    g.setLineDash([]);
  }
  if (mode != 'paint')
    for (const p of [...parts.filter((p) => p != held), ...(held ? [held] : [])]) {
      if (p.slot) continue;
      if (p != held) E(p.hx, p.hy, 56 * Z, 56 * Z, '#fff8ea66');
      at(p.x, p.y, Z * (p == held ? 1.15 : 0.95), PART[p.k]);
    }
  if (idle > 5 && mode == 'build' && !held) {
    const p = parts.find((p) => !p.slot),
      q = spotOf(freeSlots(p.k)[0]),
      k = calm ? 1 : Math.min(1, ((T % 2.4) / 1.6) ** 1.5);
    at(p.hx + (q.x - p.hx) * k + 14, p.hy + (q.y - p.hy) * k + 20, Math.max(0.55, Z * 0.7), hand);
  }
}
const hand = () => (
  P('M-10 -28 Q-2 -36 5 -28 L8 0 L28 6 Q36 12 32 32 L24 52 L-6 52 L-22 24 Q-24 12 -12 18 L-8 22Z', '#fff8ea', INK, 4),
  E(-3, -22, 3, 4, '#ff9fb2')
);
function meadow(y, move) {
  g.fillStyle = '#bfe6e0';
  g.fillRect(0, 0, W, H);
  E(W * 0.78, y * 0.3, C * 0.9, C * 0.9, '#ffdf7d');
  for (let i = 0; i < 4; i++) {
    const w = W + 260,
      x = ((((i * w) / 4 - move * 0.12) % w) + w) % w;
    for (const [a, b, r] of [
      [-0.7, 0.1, 0.4],
      [0, -0.1, 0.6],
      [0.7, 0.1, 0.42],
    ])
      E(x - 130 + a * C, y * (0.2 + (i % 2) * 0.18) + b * C, r * C * 1.3, r * C * 0.8, '#eefaf6');
  }
  for (const [c, k, h, n] of [
    ['#9fd3a4', 0.25, 2.2, 3],
    ['#86c792', 0.45, 1.4, 4],
  ])
    for (let i = 0; i <= n + 1; i++) {
      const w = (W * (n + 2)) / n,
        x = ((((i * W) / n - move * k) % w) + w) % w;
      E(x - W / n, y, W / n, C * h, c);
    }
  g.fillStyle = '#5fb56a';
  g.fillRect(0, y - 6, W, H);
}
function driveDraw() {
  const L = CARS[lv],
    y = groundY(),
    x = driveX(),
    m = road * Z;
  meadow(y - 24 * Z, m);
  g.fillStyle = '#8a8fa3';
  g.fillRect(0, y - 16 * Z, W, 62 * Z);
  g.fillStyle = '#fff8ea';
  for (let i = -1; i < W / (90 * Z) + 1; i++) g.fillRect(i * 90 * Z - (m % (90 * Z)), y + 12 * Z, 46 * Z, 7 * Z);
  for (let i = 0; i < 8; i++) {
    const w = W + 160,
      q = ((((i * w) / 8 - m) % w) + w) % w;
    at(q - 80, y + (90 + (i % 3) * 40) * Z, Z, () => {
      for (let j = 0; j < 5; j++)
        E(Math.cos((j * TAU) / 5) * 9, Math.sin((j * TAU) / 5) * 9, 7, 7, ['#ff7fa8', AMBER, '#fff8ea'][i % 3]);
      E(0, 0, 5, 5, '#f0a91b');
    });
  }
  for (const a of apples) at(x + (a.x - road) * Z, y - (290 + (calm ? 0 : Math.sin(T * 3 + a.x) * 6)) * Z, Z * 1.5, apple);
  const bump = calm || up ? 0 : Math.abs(Math.sin(road / 34)) * 4;
  E(x, y + 2 * Z, (170 - lift() * 0.4) * Z, 10 * Z, '#0002');
  at(
    x,
    y - (lift() + bump) * Z,
    Z,
    () => {
      car(L, color, () => true, road);
      if (L.who != 'nutty') at(...L.sits, 1.05, WHO[L.who]);
    },
    up && !calm ? -0.08 + hop * 0.16 : 0,
  );
  if (mode == 'joy') {
    const p = Math.min(1, tm / 1.2);
    at(W + 80 - p * (W * 0.2 + 80), y - 8 * Z, Z * 1.25, () => nutty(calm ? 0 : Math.sin(T * 10) * 0.3), 0, -1);
  }
  const d = 40 * U;
  for (let i = 0; i < NEED; i++) {
    const X = W / 2 + (i - (NEED - 1) / 2) * d;
    E(X, 34 * U, 18 * U, 18 * U, i < eaten ? '#fff8ea' : '#fff8ea88');
    g.globalAlpha = i < eaten ? 1 : 0.35;
    at(X, 36 * U, 0.62 * U, apple);
    g.globalAlpha = 1;
  }
  if (mode == 'drive' && idle > 2.5)
    at(x + 30 * Z, y + (70 - (calm ? 0 : Math.abs(Math.sin(T * 4)) * 24)) * Z, Math.max(0.7, Z), hand);
}
const apple = () => (
  E(-6, 0, 15, 17, '#ff6f5a'),
  E(6, 0, 15, 17, '#ff6f5a'),
  P('M0 -14 L3 -25', null, '#8a5a34', 4),
  E(11, -22, 8, 4, LEAF, -0.4),
  E(-9, -6, 3, 5, '#fff9')
);
function titleDraw() {
  const y = H * 0.62,
    s = Math.min(W / 440, H / 600),
    n = save.done.at(-1) ?? 0;
  meadow(y, 0);
  g.fillStyle = '#8a8fa3';
  g.fillRect(0, y + 4 * s, W, 60 * s);
  // гараж
  at(W / 2, y + 6 * s, s, () => {
    P('M-190 0 L-190 -210 L0 -290 L190 -210 L190 0Z', '#ef8f5a');
    P('M-214 -204 L0 -298 L214 -204', null, '#b8430f', 18);
    P('M-160 0 L-160 -190 L160 -190 L160 0Z', '#5b4a63');
    for (let i = 0; i < 3; i++) P(`M-160 ${-184 + i * 12} L160 ${-184 + i * 12}`, null, '#d9dde8', 8);
    E(0, -232, 22, 22, AMBER);
    E(0, -232, 10, 10, '#b8430f');
  });
  at(W / 2 - 46 * s, y + 40 * s, s * 0.76, () => car(CARS[n], save.colors[n] || CARS[n].paint));
  at(W / 2 + 128 * s, y + 46 * s, s * 1.1, () => nutty(calm ? 0 : Math.sin(T * 3) * 0.2), 0, -1);
}

/* ---------- перебіг гри ---------- */
const clear = () => {
  held = null;
  bits = [];
  $('bar').hidden = true;
};
function home() {
  mode = 'title';
  kind = '';
  lessonButtons(['abc', 'cnt', 'hue'], lesson);
  clear();
  hush();
  $('title').hidden = false;
  $('home').hidden = true;
  picker(CARS, save.done, begin);
  resize();
}
const portrait = (i, c) => () => at(150, 184, 0.72, () => car(CARS[i], c));
function rest() {
  home();
  return card(
    tr('Гайка хоче спати', 'Nutty is sleepy'),
    tr('Гараж зачинено до завтра. На добраніч!', 'The garage is closed until tomorrow. Good night!'),
    tr('На добраніч', 'Good night'),
    home,
    tr('На початок', 'Home'),
    home,
    () => at(150, 184, 1.4, () => nutty(0)),
  );
}
function begin(i) {
  if (asleep()) return rest();
  const L = CARS[i];
  lv = i;
  kind = '';
  mode = 'card';
  clear();
  color = L.paint;
  idle = 0;
  // перемішуємо щоразу однаково для рівня, щоб деталі не лежали в порядку місць
  const q = rnd(17 + i);
  parts = L.slots.map((s) => ({ k: s[0], o: q(), slot: null, x: 0, y: 0 })).sort((a, b) => a.o - b.o);
  $('title').hidden = true;
  $('home').hidden = false;
  if (history.state != 'dig') history.pushState('dig', '');
  resize();
  card(
    tr(...L.name),
    tr(...L.ask),
    tr('До роботи!', 'To work!'),
    () => {
      mode = 'build';
      cv.focus({ preventScroll: true });
    },
    tr('На початок', 'Home'),
    leave,
    portrait(i, L.paint),
  );
}
function finished() {
  mode = 'card';
  const last = lv == CARS.length - 1;
  card(
    tr('Доїхали!', 'We made it!'),
    tr(...CARS[lv].end),
    last ? tr('До гаража', 'To the garage') : tr('Далі', 'Next'),
    last ? leave : () => begin(lv + 1),
    last ? tr('Ще раз', 'Play again') : tr('На початок', 'Home'),
    last ? () => begin(lv) : leave,
    portrait(lv, color),
  );
}

/* ---------- палець і клавіші ---------- */
let finger = null,
  grab = { x: 0, y: 0 };
cv.addEventListener('pointerdown', (e) => {
  if (mode == 'drive') return jump();
  if ((mode != 'build' && mode != 'load') || held) return;
  idle = 0;
  const near = (p) => Math.hypot(p.x - e.clientX, p.y - e.clientY),
    p = parts.filter((p) => !p.slot).sort((a, b) => near(a) - near(b))[0];
  if (!p || near(p) > 70 * Z + 12) return void (kind && tapLoad(e));
  held = p;
  finger = e.pointerId;
  grab = { x: p.x - e.clientX, y: p.y - e.clientY };
  tone(420, 0.08, 'sine', 0.06);
  if (!kind) tell(tr(...PARTS[p.k]));
});
addEventListener('pointermove', (e) => {
  if (!held || e.pointerId !== finger) return;
  idle = 0;
  held.x = e.clientX + grab.x;
  held.y = e.clientY + grab.y;
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => held && e.pointerId === finger && drop(held));
// без миші: пробіл або Enter ставить наступну деталь, а в дорозі підстрибує
addEventListener('keydown', (e) => {
  if (!/^( |Enter)$/.test(e.key) || e.target != cv || e.repeat) return;
  e.preventDefault();
  if (mode == 'drive') jump();
  else if (mode == 'load') loadUp(parts[0], true);
  else if (mode == 'build') {
    const p = parts.find((p) => !p.slot);
    if (p && !held) fit(p, freeSlots(p.k)[0]);
  }
});

titled('Гараж Гайки', 'Nutty’s Garage');
cv.setAttribute('role', 'application');
cv.setAttribute(
  'aria-label',
  tr('Гараж. Пробіл ставить наступну деталь, а в дорозі підстрибує.', 'Garage. Space fits the next part, and hops on the road.'),
);
window.garage = {
  CARS,
  save,
  step,
  draw,
  begin,
  spotOf,
  jump,
  lesson: (k) => lesson(k),
  bed: () => bed(),
  get s() {
    return { cargo, mode, lv, parts, color, eaten, held, W, H };
  },
};
run();
