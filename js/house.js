/* ---------- дім друзів: речі купують за зірочки, місця для них сталі ---------- */
const FLOOR = () => H * 0.5;
const ITEMS = [
  // вид, ціна, назва, name, x, y від підлоги, масштаб і зсув на картці, малюнок
  [
    'rug',
    2,
    'Килимок',
    'Rug',
    0,
    205,
    0.42,
    20,
    () => {
      elo(0, 0, 150, 34, '#ff8fb0');
      el(0, 0, 112, 24, '#ffe9a8');
      el(0, 0, 70, 14, '#8fd3ff');
    },
  ],
  [
    'plant',
    2,
    'Вазон',
    'Plant',
    -154,
    34,
    1.1,
    48,
    () => {
      for (const a of [-0.9, -0.45, 0, 0.45, 0.9])
        el(Math.sin(a) * 24, -46 - Math.cos(a) * 18, 8, 24, a % 0.9 ? '#4fae4d' : '#6cc763', a);
      path('M-18 -34 L18 -34 L13 0 L-13 0Z', '#e58a4e');
    },
  ],
  [
    'pic',
    3,
    'Картина',
    'Picture',
    -18,
    -112,
    1.3,
    8,
    () => {
      path('M-40 -30 L40 -30 L40 30 L-40 30Z', '#b5793f');
      path('M-31 -22 L31 -22 L31 22 L-31 22Z', '#bfe6ff');
      rainbowArc(0, 20, 26, 3.4, 1);
    },
  ],
  [
    'lamp',
    3,
    'Лампа',
    'Lamp',
    60,
    -268,
    1.3,
    8,
    () => {
      path('M0 -400 L0 -20');
      elo(0, 8, 9, 9, '#fff3a0');
      path('M-14 -22 L14 -22 L32 8 L-32 8Z', '#ff9a3c');
    },
  ],
  [
    'flags',
    4,
    'Прапорці',
    'Flags',
    0,
    -216,
    0.36,
    -10,
    () => {
      path('M-195 -14 Q0 34 195 -14');
      for (let i = 0; i < 9; i++) {
        const u = (i - 4) / 4.5,
          x = u * 180,
          y = 10 - u * u * 20;
        path(`M${x - 15} ${y - 1} L${x + 15} ${y - 1} L${x} ${y + 28}Z`, RB[i % 6]);
      }
    },
  ],
  [
    'shelf',
    4,
    'Полиця',
    'Bookshelf',
    130,
    -104,
    1.2,
    12,
    () => {
      RB.forEach((c, i) =>
        path(
          `M${-40 + i * 13} 0 L${-40 + i * 13} ${-34 - (i % 3) * 6} L${-28 + i * 13} ${-34 - (i % 3) * 6} L${-28 + i * 13} 0Z`,
          c,
        ),
      );
      path('M-50 0 L50 0 L50 9 L-50 9Z', '#b5793f');
    },
  ],
  [
    'fish',
    5,
    'Акваріум',
    'Fish tank',
    142,
    40,
    1.05,
    48,
    () => {
      path('M-40 -34 L40 -34 L36 0 L-36 0Z', '#b5793f');
      path('M-36 -84 L36 -84 L36 -34 L-36 -34Z', '#a8e0ee');
      for (const [x, y, c] of [
        [-12, -66, '#ff9a3c'],
        [14, -52, '#ff4f93'],
      ]) {
        path(`M${x + 8} ${y} L${x + 18} ${y - 7} L${x + 18} ${y + 7}Z`, c);
        elo(x, y, 10, 7, c);
        el(x - 4, y - 1, 1.8, 1.8, INK);
      }
      path('M-28 -35 Q-34 -46 -27 -54 Q-22 -62 -28 -70', 0);
    },
  ],
  [
    'sofa',
    5,
    'Диван',
    'Sofa',
    -30,
    38,
    0.72,
    34,
    () => {
      path('M-78 -8 L-78 -58 Q-78 -78 -56 -78 L56 -78 Q78 -78 78 -58 L78 -8Z', '#9a5cff');
      path('M-62 -8 L-62 -34 L62 -34 L62 -8Z', '#b48cff');
      path('M0 -34 L0 -8');
      elo(-78, -24, 14, 24, '#9a5cff');
      elo(78, -24, 14, 24, '#9a5cff');
    },
  ],
];
let items = [],
  hops = {};
try {
  const a = JSON.parse(localStorage.getItem('veselka-house'));
  if (Array.isArray(a)) items = ITEMS.map((i) => i[0]).filter((k) => a.includes(k));
} catch {}
const purse = () => Math.max(0, total() - ITEMS.reduce((n, [k, c]) => n + (items.includes(k) ? c : 0), 0)); // вбрання від покупок не зникає
function houseScene() {
  spots = [];
  toys = [];
  bg.width = cv.width;
  bg.height = cv.height;
  const old = g,
    F = FLOOR();
  g = bg.getContext('2d');
  g.scale(DPR, DPR);
  g.fillStyle = grad(0, F, '#ffe0ea', '#fff1dc');
  g.fillRect(0, 0, W, F);
  g.fillStyle = '#ffffff66';
  for (let x = (CX % (44 * S)) - 44 * S; x < W; x += 44 * S) g.fillRect(x, 0, 20 * S, F);
  g.fillStyle = grad(F, H, '#e0a968', '#c4864a');
  g.fillRect(0, F, W, H - F);
  g.strokeStyle = '#a86f3a66';
  g.lineWidth = 2.5 * S;
  g.beginPath();
  for (let y = F + 34 * S; y < H; y += 34 * S) {
    g.moveTo(0, y);
    g.lineTo(W, y);
  }
  g.stroke();
  g.fillStyle = '#fffaf0';
  g.fillRect(0, F - 10 * S, W, 12 * S);
  at(CX - 128 * S, F - 112 * S, S, () => {
    path('M-46 -50 L46 -50 L46 50 L-46 50Z', '#fffaf0');
    path('M-38 -42 L38 -42 L38 42 L-38 42Z', winter ? '#a9cbe8' : '#8fd3ff');
    el(18, -20, 12, 12, '#fff2a8');
    path('M-38 42 L-38 24 Q-10 8 38 26 L38 42Z', winter ? '#fff' : '#7fcf6a', 0);
    path('M0 -42 L0 42 M-38 0 L38 0');
  });
  for (const [k, , , , x, y, , , draw] of ITEMS) if (items.includes(k)) at(CX + x * S, F + y * S, S, draw);
  g = old;
}
const lodgers = () => {
  const F = FLOOR(),
    a = FR.filter(([k]) => freed(k)).map(([k]) => k);
  return [
    ...a.map((k, i) => {
      const b = i < 5 ? 0 : 1,
        m = b ? a.length - 5 : Math.min(5, a.length);
      return { k, x: CX + ((b ? i - 5 : i) - (m - 1) / 2) * (b ? 64 : 74) * S, y: F + (b ? 192 : 118) * S };
    }),
    ...(won(LAST) ? [{ k: 'witch', x: CX + 118 * S, y: F + 278 * S }] : []),
    { k: 'cat', x: CX, y: F + 276 * S },
  ];
};
function openHouse() {
  $('map').close();
  $('box').hidden = $('hud').hidden = $('boss').hidden = true;
  mode = 'house';
  run = true;
  hops = {};
  bits = [];
  $('title').hidden = true;
  $('room').hidden = false;
  purseText();
  paint('house');
}
const purseText = () => ($('purse').textContent = `★ ${purse()}`);
function pet(x, y) {
  const p = lodgers()
    .reverse()
    .find((p) => Math.abs(p.x - x) < 36 * S && y < p.y + 8 * S && y > p.y - 100 * S);
  if (!p || hops[p.k] > T) return;
  hops[p.k] = T + 1;
  tone(440, 0.2, 'triangle', 0.09, 880);
  burst(p.x, p.y - 60 * S, 8, 160);
}
function houseDraw() {
  const L = lodgers();
  for (const { k, x, y } of L) {
    const l = (hops[k] || 0) - T,
      h = l > 0 ? Math.abs(Math.sin(l * TAU)) * 26 * S : calm ? 0 : Math.abs(Math.sin(T * 2 + x)) * 2 * S;
    shade(x, y, 24 * S);
    if (k == 'cat') drawCat(x, y - h, S * 0.66, 0);
    else if (k == 'witch') hag({ good: 1, sit: 1 }, x, y - h, S * 0.6);
    else beast(k, { happy: 1, ...(l > 0 ? { up: 1 } : {}) }, x, y - h, S * 0.62);
  }
  for (const { k, x, y } of L)
    if (hops[k] > T)
      bubble(
        Math.max(50 * S, Math.min(W - 50 * S, x)),
        y - 116 * S,
        k == 'cat' ? tr('Мур-р!', 'Purr!') : k == 'witch' ? tr('Хі-хі!', 'Hee-hee!') : tr(POWER[k][1], POWER[k][2]),
        0,
      );
  if (L.length < 2)
    bubble(CX, FLOOR() + 130 * S, tr('Звільни друзів, і вони прийдуть!', 'Free your friends to fill the house!'), 0);
  bitsDraw();
}
let pick = ''; // перший дотик вибирає річ, другий купує
function shop() {
  const n = purse();
  $('goods').replaceChildren(
    ...ITEMS.map(([k, c, uk, en, , , z, dy, draw], i) => {
      const own = items.includes(k);
      return card(
        () => at(72, 72 + dy, z, draw),
        tr(uk, en),
        own ? '✓' : pick == k ? tr('Купити?', 'Buy it?') : `★ ${c}`,
        own || n < c,
        () => {
          if (purse() < c) return;
          if (pick != k) {
            pick = k;
            shop();
            $('goods').children[i].focus();
            return;
          }
          pick = '';
          items.push(k);
          keep('veselka-house', JSON.stringify(items));
          tune([523, 659, 784, 1047], 0.08);
          paint('house');
          purseText();
          shop();
          $('px').focus();
        },
      );
    }),
  );
}
$('house').onclick = openHouse;
$('out').onclick = () => {
  from = 3;
  home();
};
$('deco').onclick = () => {
  pick = '';
  shop();
  $('shop').showModal();
};
$('px').onclick = () => $('shop').close();
