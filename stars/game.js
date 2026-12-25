/* Зоряний світлячок: веди світлячка від зірки 1 до 2, 3 і далі, поки не оживе малюнок. */
const REST = ['Блимчик хоче спати', 'Blink is sleepy'];
/* pts: зірки за порядком у квадраті 300×300 із центром у 0,0; more домальовує готовий малюнок */
const LEVELS = [
  {
    c: '#ff6f91',
    pts: [
      [0, -130],
      [84, -30],
      [0, 120],
      [-84, -30],
    ],
    more: () => (P('M0 -130 L0 120 M-84 -30 L84 -30', null, '#fff8ea', 6), P('M0 120 Q26 134 10 150', null, '#ffd23f', 6)),
    name: ['Повітряний змій', 'The kite'],
    ask: [
      'Світлячок Блимчик загубив свого змія серед зірок. Веди його від зірки 1 до 2, 3 і 4!',
      'Blink the firefly lost his kite among the stars. Lead him from star 1 to 2, 3 and 4!',
    ],
    end: ['Змій злетів! Блимчик тримає його за хвостик.', 'The kite is flying! Blink is holding on to its tail.'],
  },
  {
    c: '#ffb45e',
    pts: [
      [-90, 120],
      [-90, -20],
      [0, -125],
      [90, -20],
      [90, 120],
    ],
    more: () => (
      P('M-90 -20 L0 -125 L90 -20Z', '#c2502f'),
      P('M-22 120 L-22 50 Q0 30 22 50 L22 120Z', '#7a4a2b'),
      P('M42 18 H72 V48 H42Z', '#fff3a0'),
      P('M-72 18 H-42 V48 H-72Z', '#fff3a0')
    ),
    name: ['Хатинка', 'The little house'],
    ask: [
      'Нічний метелик шукає, де переночувати. Намалюймо йому хатинку!',
      'A night moth is looking for a place to sleep. Let’s draw it a house!',
    ],
    end: ['У віконцях засвітилося світло. На добраніч, метелику!', 'Lights came on in the windows. Good night, moth!'],
  },
  {
    c: '#6fc7e0',
    pts: [
      [-140, -62],
      [-72, -24],
      [20, -84],
      [132, 0],
      [20, 84],
      [-72, 24],
      [-140, 62],
    ],
    more: () => (E(76, -14, 13, 13, '#fff'), eye(78, -13, 7), P('M20 -44 Q46 0 20 44 M-14 -34 Q8 0 -14 34', null, '#fff8ea', 6)),
    name: ['Небесна рибка', 'The sky fish'],
    ask: [
      'У Чумацькому Шляху хтось хлюпоче. Хто ж там? З’єднай зірки й побачиш!',
      'Something is splashing in the Milky Way. Who is it? Join the stars and see!',
    ],
    end: [
      'Рибка попливла між зірками й пустила бульбашку-місяць.',
      'The fish swam off among the stars and blew a bubble like a moon.',
    ],
  },
  {
    c: '#ff5d78',
    pts: [
      [0, 122],
      [-104, 16],
      [-124, -62],
      [-66, -112],
      [0, -58],
      [66, -112],
      [124, -62],
      [104, 16],
    ],
    more: () => (
      E(-64, -56, 20, 14, '#ffb3c1', -0.6),
      P('M-26 0 Q0 26 26 0', null, '#fff8ea', 7),
      eye(-26, -26, 8),
      eye(26, -26, 8)
    ),
    name: ['Подарунок мамі', 'A present for Mum'],
    ask: [
      'Блимчик хоче зробити мамі світлий подарунок. Що це буде? Рахуй до восьми!',
      'Blink wants to make his mum a shining present. What will it be? Count to eight!',
    ],
    end: ['Мама-світлячка засяяла від щастя яскравіше за місяць.', 'Mummy firefly glowed with joy, brighter than the moon.'],
  },
  {
    c: '#ef4b45',
    pts: [
      [-134, 4],
      [-92, -92],
      [0, -132],
      [92, -92],
      [134, 4],
      [40, 12],
      [50, 122],
      [-50, 122],
      [-40, 12],
    ],
    more: () => (
      P('M-40 12 L40 12 L50 122 L-50 122Z', '#fff0d6'),
      E(-62, -48, 20, 17, '#fff8ea'),
      E(10, -86, 23, 18, '#fff8ea'),
      E(72, -36, 17, 15, '#fff8ea'),
      eye(-16, 56, 7),
      eye(16, 56, 7)
    ),
    name: ['Гриб-парасолька', 'The mushroom umbrella'],
    ask: [
      'Мурашки бояться зоряного дощу. Збудуймо їм велику парасольку!',
      'The ants are afraid of the shooting stars. Let’s build them a big umbrella!',
    ],
    end: ['Під грибом умістилися всі, ще й чай пили!', 'Everyone fitted under the mushroom, and they had tea!'],
  },
  {
    c: '#dfe5f2',
    pts: [
      [0, -142],
      [50, -72],
      [50, 40],
      [104, 112],
      [40, 92],
      [-40, 92],
      [-104, 112],
      [-50, 40],
      [-50, -72],
    ],
    more: () => (
      P('M0 -142 L50 -72 L-50 -72Z', '#ef4b45'),
      P('M50 40 L104 112 L40 92Z M-50 40 L-104 112 L-40 92Z', '#ef4b45'),
      E(0, -26, 25, 25, '#4b7fd0'),
      E(-7, -33, 8, 7, '#d6f1ff'),
      P('M-22 96 L0 146 L22 96Z', '#ffd23f')
    ),
    name: ['Ракета', 'The rocket'],
    ask: [
      'Жучок Гудзик мріє злітати на місяць по сир. Склади йому ракету із зірок!',
      'Button the beetle dreams of flying to the moon for cheese. Build him a rocket of stars!',
    ],
    end: [
      'Три, два, один, пуск! Сиру на місяці не було, зате який краєвид!',
      'Three, two, one, lift-off! There was no cheese on the moon, but what a view!',
    ],
  },
  {
    c: '#ffd23f',
    pts: Array.from({ length: 10 }, (_, i) =>
      [Math.sin((i * TAU) / 10) * (i % 2 ? 60 : 138), -Math.cos((i * TAU) / 10) * (i % 2 ? 60 : 138)].map(Math.round),
    ),
    more: () => (
      eye(-20, -12, 9),
      eye(20, -12, 9),
      P('M-22 20 Q0 42 22 20', null, INK, 7),
      E(-40, 14, 11, 7, '#ff9a8a'),
      E(40, 14, 11, 7, '#ff9a8a')
    ),
    name: ['Зірка, що заснула', 'The star that fell asleep'],
    ask: [
      'Найбільша зірка задрімала й згасла. Розбуди її: порахуй до десяти!',
      'The biggest star dozed off and went dark. Wake her up: count to ten!',
    ],
    end: ['Зірка позіхнула, потягнулася й засяяла на все небо.', 'The star yawned, stretched and lit up the whole sky.'],
  },
  {
    c: '#3f9b57',
    pts: [
      [0, -144],
      [68, -50],
      [27, -50],
      [92, 40],
      [22, 40],
      [22, 122],
      [-22, 122],
      [-22, 40],
      [-92, 40],
      [-27, -50],
      [-68, -50],
    ],
    more: () => {
      P('M-22 40 H22 V122 H-22Z', '#8a5a34');
      for (const [x, y, c] of [
        [0, -90, '#ffd23f'],
        [-22, -30, '#ff6f91'],
        [24, -8, '#6fb6ff'],
        [-44, 20, '#ffd23f'],
        [50, 24, '#ff6f91'],
        [0, 14, '#fff8ea'],
      ])
        E(x, y, 9, 9, c);
    },
    name: ['Зоряна ялинка', 'The starry fir tree'],
    ask: [
      'Усі світлячки збираються на свято. Бракує тільки ялинки! Аж одинадцять зірок.',
      'All the fireflies are coming to the party. Only the tree is missing! Eleven stars this time.',
    ],
    end: [
      'Світлячки сіли на гілки замість ліхтариків. Свято почалося!',
      'The fireflies sat on the branches instead of lamps. Let the party begin!',
    ],
  },
];
let n = 0, // скільки зірок уже з'єднано
  S = 1,
  X = 0,
  Y = 0,
  finger = null,
  fly = { x: 0, y: 0 };
function start() {
  n = 0;
  finger = null;
}
function place() {
  const wide = W > H;
  S = Math.min(W / 350, H / (wide ? 350 : 520));
  X = W / 2;
  Y = wide ? H * 0.53 : H * 0.5;
  const p = spot(0);
  if (!n) fly = { x: p.x - 60 * S, y: p.y + 60 * S };
}
const spot = (i) => ({ x: X + LEVELS[lv].pts[i][0] * S, y: Y + LEVELS[lv].pts[i][1] * S }),
  look = () => ({ n, total: LEVELS[lv].pts.length, spot });
function join() {
  const p = spot(n++);
  idle = 0;
  tone(392 * 2 ** ((n - 1) / 7), 0.3, 'sine', 0.13);
  burst(p.x, p.y, 8, ['#fff3a0', '#ffd23f', '#fff8ea']);
  tell(String(n));
  if (n == LEVELS[lv].pts.length) return win();
  if (!speak('num' + n)) say(String(n));
}
// палець може пройти кілька зірок за один рух, тож перевіряємо весь відрізок
function reach(a, b) {
  while (mode == 'play') {
    const p = spot(n),
      dx = b.x - a.x,
      dy = b.y - a.y,
      k = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    if (Math.hypot(a.x + dx * k - p.x, a.y + dy * k - p.y) > 22 * S + 8) return;
    join();
  }
}
function play(dt) {
  const to = finger || (n ? spot(n - 1) : fly),
    k = Math.min(1, dt * 14);
  fly.x += (to.x - fly.x) * k;
  fly.y += (to.y - fly.y) * k;
}
function night() {
  g.fillStyle = '#1d2352';
  g.fillRect(0, 0, W, H);
  E(W * 0.5, H * 1.02, W * 0.95, H * 0.2, '#2a3270');
  for (let i = 0; i < 46; i++) {
    const r = 1 + (i % 3) * 0.6;
    g.globalAlpha = calm ? 0.6 : 0.35 + Math.abs(Math.sin(T * 0.8 + i)) * 0.45;
    E((i * 151.7) % W, (i * 89.3) % (H * 0.93), r, r, '#fff8ea');
  }
  g.globalAlpha = 1;
  E(W * 0.2, H * 1.04, W * 0.6, H * 0.13, '#16305a');
  E(W * 0.9, H * 1.05, W * 0.6, H * 0.15, '#123050');
}
function blink(glad) {
  E(0, 22, 46, 46, '#fff3a033');
  E(0, 22, 32, 32, '#fff3a055');
  const f = calm ? 0 : Math.sin(T * 26) * 0.25;
  for (const s of [-1, 1]) E(s * 24, -10, 24, 12, '#d6f1ffcc', s * (-0.6 + f));
  E(0, 20, 17, 21, '#ffe25e');
  E(0, -4, 17, 16, '#7a4a2b');
  E(0, -20, 18, 16, '#96603a');
  for (const s of [-1, 1]) {
    E(s * 7, -22, 6, 7, '#fff');
    eye(s * 7, -21, 3.6);
    P(`M${s * 6} -34 Q${s * 10} -48 ${s * 18} -48`, null, '#7a4a2b', 3);
    E(s * 18, -48, 4, 4, '#ffe25e');
  }
  P(`M-5 -12 q5 ${glad ? 8 : 5} 10 0`, null, INK, 3);
}
blink = sticker(blink, 3.2);
const star = (r, c) => {
  let d = '';
  for (let i = 0; i < 10; i++)
    d += `${i ? 'L' : 'M'}${(Math.sin((i * TAU) / 10) * (i % 2 ? r * 0.55 : r)).toFixed(1)} ${(-Math.cos((i * TAU) / 10) * (i % 2 ? r * 0.55 : r)).toFixed(1)}`;
  P(d + 'Z', c, c, r * 0.3);
};
const outline = (L) => L.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('') + 'Z';
const picture = (L) => (P(outline(L), L.c, L.c, 12), L.more());
function scene() {
  night();
  if (mode == 'title') {
    const s = Math.min(W / 400, H / 620),
      where = [
        [-130, -40],
        [130, -60],
        [-120, 70],
        [125, 60],
        [-60, -105],
        [62, -112],
        [-150, 160],
        [150, 160],
      ];
    LEVELS.forEach(
      (L, i) => save.done.includes(i) && at(W / 2 + where[i][0] * s, H * 0.44 + where[i][1] * s, s * 0.24, () => picture(L)),
    );
    if (!save.done.length)
      for (const [x, y] of where.slice(0, 6)) at(W / 2 + x * s, H * 0.44 + y * s, s, () => star(13, '#ffe88a'));
    return at(W / 2, H * 0.46 + (calm ? 0 : Math.sin(T * 1.8) * 9 * s), s * 1.9, () => blink(true));
  }
  const L = LEVELS[lv],
    joy = mode == 'joy';
  if (joy) {
    g.globalAlpha = Math.min(1, tm * 1.4);
    at(X, Y, S * (calm ? 1 : 1 + Math.sin(tm * 5) * 0.03), () => picture(L));
    g.globalAlpha = 1;
  }
  g.strokeStyle = '#ffe88a';
  g.lineWidth = 6 * S;
  g.beginPath();
  for (let i = 0; i < n; i++) g.lineTo(spot(i).x, spot(i).y);
  if (joy) g.closePath();
  else if (finger && n) g.lineTo(finger.x, finger.y);
  g.stroke();
  if (!joy)
    L.pts.forEach((_, i) => {
      const p = spot(i),
        now = i == n && mode == 'play';
      if (now) E(p.x, p.y, (27 + (calm ? 0 : Math.sin(T * 5) * 4)) * S, (27 + (calm ? 0 : Math.sin(T * 5) * 4)) * S, '#fff3a044');
      at(p.x, p.y, S, () => {
        star(now ? 20 : 17, i < n ? '#ffd23f' : now ? '#fff3a0' : '#aab4e6');
        g.fillStyle = INK;
        g.font = `800 ${i > 8 ? 16 : 19}px system-ui,sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(i + 1, 0, 1.5);
      });
    });
  at(joy ? X + 128 * S : fly.x, joy ? Y - 120 * S : fly.y - 34 * S, S * 0.8, () => blink(joy));
  if (mode == 'play' && idle > 4 && !finger) {
    const b = spot(n),
      a = n ? spot(n - 1) : b,
      k = calm ? 1 : Math.min(1, ((T % 2.2) / 1.5) ** 1.4);
    at(a.x + (b.x - a.x) * k + 8 * S, a.y + (b.y - a.y) * k + 24 * S, S * 0.8, hand);
  }
}
const portrait = (i, done) => {
  P('M20 0 H280 Q300 0 300 20 V180 Q300 200 280 200 H20 Q0 200 0 180 V20 Q0 0 20 0Z', '#1d2352');
  at(done ? 130 : 110, 100, 0.56, () =>
    done ? picture(LEVELS[i]) : LEVELS[i].pts.forEach(([x, y]) => at(x, y, 1, () => star(17, '#ffe88a'))),
  );
  at(238, 104, 1.05, () => blink(done));
};
const put = (e) => {
  const was = finger;
  finger = { x: e.clientX, y: e.clientY, id: e.pointerId };
  reach(was || finger, finger);
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play' || finger) return;
  idle = 0;
  const wrong = LEVELS[lv].pts.findIndex((_, i) => i > n && Math.hypot(spot(i).x - e.clientX, spot(i).y - e.clientY) < 22 * S);
  put(e);
  if (wrong < 0) return;
  tone(260, 0.2, 'sine', 0.07, 210);
  const t = tr(`Спочатку ${n + 1}`, `First ${n + 1}`);
  tell(t);
  say(t);
});
addEventListener('pointermove', (e) => finger?.id === e.pointerId && put(e));
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => finger?.id === e.pointerId && (finger = null));
keys(join);
titled('Зоряний світлячок', 'Star Firefly');
cv.setAttribute('aria-label', tr('Нічне небо. Пробіл з’єднує наступну зірку.', 'Night sky. Space joins the next star.'));
levels('stars');
