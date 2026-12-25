/* Доріжки: дитина веде друга пальцем уздовж доріжки до мети. Палець зійшов із доріжки: друг просто чекає. */
const REST = ['Доріжки сплять', 'The paths are asleep'];
// d: доріжка в полі 360×440; who і goal: [тема, малюнок]
const LEVELS = [
  {
    d: 'M55 330 C150 330 200 130 305 110',
    who: ['bugs', 'bee'],
    goal: ['nature', 'flower'],
    bg: '#c9ecff',
    road: '#fff3b8',
    name: ['Бджілка й квітка', 'The Bee and the Flower'],
    ask: ['Проведи бджілку пальчиком просто до квітки.', 'Lead the bee to the flower with your finger.'],
    end: ['Дзз! Бджілка набрала солодкого нектару.', 'Bzz! The bee found sweet nectar.'],
  },
  {
    d: 'M45 300 C75 120 125 120 150 260 S215 370 240 250 S290 110 318 130',
    who: ['transport', 'bicycle'],
    goal: ['food', 'ice cream'],
    bg: '#cdeec0',
    road: '#e9cf9c',
    name: ['Гірка за гіркою', 'Up and Down the Hills'],
    ask: ['Велосипед їде вгору і вниз. Не поспішай на горбочках!', 'The bicycle goes up and down. Take it easy on the hills!'],
    end: ['Приїхали! Час для морозива.', 'We made it! Time for ice cream.'],
  },
  {
    d: 'M45 330 Q85 120 128 330 Q168 120 212 330 Q252 120 312 300',
    who: ['water', 'frog'],
    goal: ['nature', 'mushroom'],
    bg: '#bfe6df',
    road: '#8fd49a',
    name: ['Стриб-стриб', 'Hop, Hop'],
    ask: ['Жабка стрибає з листка на листок. Стрибай разом із нею!', 'The frog hops from leaf to leaf. Hop along with it!'],
    end: ['Ква! Жабка сховалася під грибом.', 'Ribbit! The frog is under the mushroom.'],
  },
  {
    d: 'M55 80 H305 L60 210 H305 L70 345',
    who: ['transport', 'car'],
    goal: ['nature', 'tree'],
    bg: '#d9efc4',
    road: '#c3c7d6',
    name: ['Гірська дорога', 'The Mountain Road'],
    ask: [
      'Дорога повертає то туди, то сюди. Веди машинку обережно!',
      'The road turns this way and that. Drive the car with care!',
    ],
    end: ['Машинка спустилася з гори.', 'The car came down the mountain.'],
  },
  {
    d: 'M45 330 C160 340 260 250 205 160 C165 90 85 130 120 215 C155 300 270 290 312 110',
    who: ['bugs', 'butterfly'],
    goal: ['nature', 'sun'],
    bg: '#ffe3ec',
    road: '#fff8ea',
    name: ['Метелик кружляє', 'The Butterfly Loop'],
    ask: [
      'Метелик робить петельку і летить до сонечка. Повтори за ним!',
      'The butterfly makes a loop and flies to the sun. Follow it!',
    ],
    end: ['Яка гарна петелька!', 'What a lovely loop!'],
  },
  {
    d: 'M65 75 H240 Q305 75 305 135 Q305 195 240 195 H120 Q55 195 55 255 Q55 315 120 315 H300',
    who: ['water', 'fish'],
    goal: ['water', 'starfish'],
    bg: '#a9dcf5',
    road: '#d8f3ff',
    name: ['Підводна змійка', 'The Underwater Snake'],
    ask: [
      'Рибка пливе між каменями до морської зірки. Покажи їй шлях!',
      'The fish swims between the rocks to the starfish. Show it the way!',
    ],
    end: ['Рибка знайшла подругу.', 'The fish found its friend.'],
  },
  {
    d: 'SPIRAL',
    who: ['bugs', 'ant'],
    goal: ['food', 'strawberry'],
    bg: '#ffe9c9',
    road: '#d9a066',
    name: ['Мурашина нірка', 'The Ant’s Burrow'],
    ask: [
      'Мурашка йде по колу, ближче й ближче до полуниці.',
      'The ant goes round and round, closer and closer to the strawberry.',
    ],
    end: ['Мурашка вже ласує полуницею!', 'The ant is enjoying the strawberry!'],
  },
  {
    d: 'M60 350 L120 90 L180 300 L240 90 C330 60 330 220 260 235 C200 250 210 370 300 340',
    who: ['transport', 'rocket'],
    goal: ['nature', 'moon'],
    bg: '#2a3170',
    road: '#6b74c9',
    name: ['Шлях до місяця', 'The Way to the Moon'],
    ask: [
      'Останній політ найхитріший: гострі кути й крива доріжка. Старт!',
      'The last flight is the trickiest: sharp corners and a curly path. Lift-off!',
    ],
    end: ['Ракета на місяці! Твоя рука вже вміє малювати.', 'The rocket is on the moon! Your hand is ready to draw.'],
  },
];
const spiral = () => {
  const p = [];
  for (let a = 0; a <= TAU * 2.6; a += 0.12)
    p.push([180 + (145 - a * 8.4) * Math.cos(a + 2.6), 215 + (145 - a * 8.4) * Math.sin(a + 2.6)]);
  return 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join(' L');
};
LEVELS.find((L) => L.d == 'SPIRAL').d = spiral();
const STEP5 = 5; // відстань між точками доріжки
const pathOf = (d) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  e.setAttribute('d', d);
  const n = Math.round(e.getTotalLength() / STEP5);
  return Array.from({ length: n + 1 }, (_, i) => {
    const p = e.getPointAtLength((i * e.getTotalLength()) / n);
    return { x: p.x, y: p.y };
  });
};
let pts = [],
  pos = 0, // до якої точки дійшли
  got = 0, // зібрані кульки
  drag = -1, // палець, що веде
  lost = false, // палець зійшов із доріжки
  F = { x: 0, y: 0, s: 1 };
const BALLS = 6,
  ball = (i) => Math.round(((i + 1) * (pts.length - 1)) / (BALLS + 1)),
  X = (p) => F.x + p.x * F.s,
  Y = (p) => F.y + p.y * F.s,
  // як далеко палець може бути від доріжки: товщина пальця, а кому важко, тому більше
  slack = () => Math.max(46 * F.s, 40 * U) * (save.skill < 0 ? 1.5 : save.skill ? 0.85 : 1);
function start(i) {
  pts = pathOf(LEVELS[i].d);
  pos = got = 0;
  drag = -1;
  lost = false;
}
function place() {
  const top0 = (W > H ? 8 : 60) * U,
    s = Math.min(W / 360, (H - top0 - 8) / 420);
  F = { s, x: (W - 360 * s) / 2, y: top0 + (H - top0 - 420 * s) / 2 };
}
const look = () => ({ pts: pts.map((p) => ({ x: X(p), y: Y(p) })), pos, got, lost, slack: slack() });
function go(to) {
  pos = to;
  idle = 0;
  while (got < BALLS && pos >= ball(got)) {
    const p = pts[ball(got++)];
    tone(440 * 2 ** ([0, 2, 4, 7, 9, 12][got - 1] / 12), 0.2, 'sine', 0.12);
    burst(X(p), Y(p), 6, ['#ffd23f', '#ff6f91', '#fff8ea']);
  }
  if (pos < pts.length - 1) return;
  drag = -1;
  tell(tr('Дійшли!', 'We are there!'));
  win();
}
// шукаємо лише трохи попереду: на перетині доріжка не перескочить на іншу петлю
function follow(x, y) {
  let best = -1,
    near = slack();
  for (let i = pos; i <= Math.min(pts.length - 1, pos + 14); i++) {
    const d = Math.hypot(X(pts[i]) - x, Y(pts[i]) - y);
    if (d <= near) ((near = d), (best = i));
  }
  if (best > pos) go(best);
  const away = Math.hypot(X(pts[pos]) - x, Y(pts[pos]) - y) > slack() * 1.7;
  if (away && !lost) {
    slips++;
    tone(260, 0.12, 'sine', 0.05, 210);
    tell(tr('Повернися на доріжку.', 'Come back to the path.'));
  }
  lost = away;
}
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play' || drag >= 0) return;
  if (Math.hypot(X(pts[pos]) - e.clientX, Y(pts[pos]) - e.clientY) > slack() * 1.5) return;
  drag = e.pointerId;
  follow.at = null;
  lost = false;
  idle = 0;
});
addEventListener('pointermove', (e) => {
  if (mode != 'play' || e.pointerId != drag) return;
  // швидкий палець між двома подіями пролітає багато, тож ідемо за ним дрібними кроками
  const from = follow.at || { x: e.clientX, y: e.clientY },
    n = Math.min(60, Math.ceil(Math.hypot(e.clientX - from.x, e.clientY - from.y) / (STEP5 * F.s * 3)) || 1);
  for (let i = 1; i <= n && drag >= 0; i++)
    follow(from.x + ((e.clientX - from.x) * i) / n, from.y + ((e.clientY - from.y) * i) / n);
  follow.at = { x: e.clientX, y: e.clientY };
});
for (const type of ['pointerup', 'pointercancel'])
  addEventListener(type, (e) => {
    if (e.pointerId != drag) return;
    drag = -1;
    lost = false;
    follow.at = null;
  });
const play = () => {};
function line(a, b, c, w, dash = []) {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.setLineDash(dash);
  g.beginPath();
  for (let i = a; i <= b; i++) g.lineTo(pts[i].x, pts[i].y);
  g.stroke();
  g.setLineDash([]);
}
const friend = ([set, k], p, s, turn = 0) => put(set, k, p.x, p.y, s, turn);
function road(L) {
  P(L.d, null, INK, 54);
  P(L.d, null, L.road, 47);
}
function scene() {
  const L = LEVELS[mode == 'title' ? 0 : lv];
  g.fillStyle = L.bg;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) E((W * ((i * 37) % 100)) / 100, (H * ((i * 61 + 13) % 100)) / 100, 34 * U, 34 * U, '#ffffff33');
  if (mode == 'title') {
    if (!pts.length) pts = pathOf(L.d);
    const s = Math.min(W / 360, H / (W > H ? 400 : 640)),
      p = pts[calm ? 0 : Math.round((0.5 - Math.cos(T * 0.8) / 2) * (pts.length - 1))];
    return at(W / 2 - 180 * s, H * (W > H ? 0.52 : 0.55) - 220 * s, s, () => {
      road(L);
      line(0, pts.length - 1, '#fffc', 5, [3, 15]);
      friend(L.goal, pts.at(-1), 0.85);
      friend(L.who, p, 0.75);
    });
  }
  at(F.x, F.y, F.s, () => {
    road(L);
    line(0, pts.length - 1, '#ffffffcc', 5, [3, 15]);
    if (pos) line(0, pos, '#ffb52e', 17);
    for (let i = got; i < BALLS; i++) {
      const p = pts[ball(i)];
      E(p.x, p.y, 11, 11, '#ff6f91');
      E(p.x - 3, p.y - 4, 3.5, 2.5, '#fff');
    }
    const end = pts.at(-1),
      hop = calm ? 0 : Math.sin(T * (mode == 'joy' ? 9 : 3)) * (mode == 'joy' ? 7 : 2);
    friend(L.goal, { x: end.x, y: end.y + hop }, 0.8);
    const me = mode == 'joy' ? { x: end.x - 44, y: end.y + 26 - Math.abs(hop) } : pts[pos];
    friend(L.who, me, 0.72, drag >= 0 && !calm ? Math.sin(T * 12) * 0.08 : 0);
  });
  if (mode == 'play' && drag < 0 && idle > 2.5) {
    // рука показує, куди вести далі
    const p = pts[Math.min(pts.length - 1, pos + (calm ? 0 : Math.round((T % 2) * 14)))];
    at(X(p), Y(p) + 16, 0.95 * U, hand);
  }
}
const portrait = (i, done) => {
  const L = LEVELS[i],
    old = pts;
  pts = pathOf(L.d);
  P('M0 0 H300 V200 H0Z', L.bg);
  at(65, 4, 0.46, () => {
    road(L);
    line(0, pts.length - 1, done ? '#ffb52e' : '#fffc', done ? 17 : 6, done ? [] : [4, 16]);
  });
  const a = pts[0],
    b = pts.at(-1);
  if (!done) put(...L.who, 65 + a.x * 0.46, 4 + a.y * 0.46, 0.55);
  put(...L.goal, 65 + b.x * 0.46, 4 + b.y * 0.46, 0.55);
  if (done) put(...L.who, 65 + b.x * 0.46 - 34, 14 + b.y * 0.46, 0.55);
  pts = old;
};
// пробіл веде до наступної кульки
keys(() => go(got < BALLS ? ball(got) : pts.length - 1));
titled('Доріжки', 'Little Paths');
cv.setAttribute(
  'aria-label',
  tr(
    'Доріжки. Веди друга пальцем уздовж доріжки; пробіл веде далі.',
    'Little Paths. Lead your friend along the path; Space moves on.',
  ),
);
levels('trace');
