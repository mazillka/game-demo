/* Додай і забери: друзі приносять зайчикові яблука або беруть їх, а дитина каже, скільки стало. Приклад видно яблуками, цифри поруч. */
const REST = ['Крамничка зачинена', 'The stall is closed'];
// op: що робить друг; max: найбільше яблук; by: скільки найбільше додає чи забирає за раз
const LEVELS = [
  {
    op: '+',
    max: 4,
    by: 1,
    who: 'bear',
    name: ['Ще одне яблуко', 'One More Apple'],
    ask: ['Ведмедик приносить ще одне яблуко. Скільки їх тепер?', 'Bear brings one more apple. How many are there now?'],
    end: ['Яблук стало більше!', 'Now there are more apples!'],
  },
  {
    op: '+',
    max: 5,
    by: 3,
    who: 'fox',
    name: ['Повний ящик', 'A Full Box'],
    ask: [
      'Лисеня збирає яблука в саду й приносить їх зайчикові. Рахуй разом із ним!',
      'The little fox picks apples and brings them to the hare. Count along!',
    ],
    end: ['Ящик повний. Дякуємо за допомогу!', 'The box is full. Thank you for helping!'],
  },
  {
    op: '-',
    max: 4,
    by: 1,
    who: 'mouse',
    name: ['Пригощайся!', 'Help Yourself!'],
    ask: ['Мишка бере одне яблуко. Скільки їх стане?', 'Mouse takes one apple. How many will be left?'],
    end: ['Мишці дуже смачно!', 'Mouse finds them delicious!'],
  },
  {
    op: '-',
    max: 5,
    by: 3,
    who: 'pig',
    name: ['Сніданок поросятка', 'Piglet’s Breakfast'],
    ask: ['Поросятко снідає яблуками. Порахуй, скільки їх стане!', 'Piglet has apples for breakfast. Count what is left!'],
    end: ['Поросятко наїлося й дякує!', 'Piglet is full and says thank you!'],
  },
  {
    op: '±',
    max: 5,
    by: 3,
    who: 'sheep',
    name: ['То більше, то менше', 'Now More, Now Less'],
    ask: ['Овечка то приносить яблука, то забирає. Дивись уважно!', 'Sheep brings apples and takes them away. Look closely!'],
    end: ['Тебе не заплутати!', 'Nothing can puzzle you!'],
  },
  {
    op: '+',
    max: 10,
    by: 4,
    who: 'elephant',
    name: ['Великий урожай', 'The Big Harvest'],
    ask: ['Слоненя несе багато яблук. Рахуй до десяти!', 'The little elephant brings lots of apples. Count up to ten!'],
    end: ['Оце врожай!', 'What a harvest!'],
  },
  {
    op: '-',
    max: 10,
    by: 4,
    who: 'lion',
    name: ['Яблучний пиріг', 'The Apple Pie'],
    ask: [
      'Левеня пече пиріг і бере яблука з ящика. Скільки їх стане?',
      'The little lion bakes a pie and takes apples. How many are left?',
    ],
    end: ['Пиріг удався на славу!', 'The pie turned out great!'],
  },
  {
    op: '±',
    max: 10,
    by: 5,
    who: 'raccoon',
    name: ['Яблучне свято', 'The Apple Party'],
    ask: [
      'Єнот готує свято: то приносить яблука, то бере. Порахуй їх!',
      'Raccoon is getting a party ready with apples. Count them!',
    ],
    end: ['Свято вдалося! Ти чудово рахуєш.', 'What a party! You count so well.'],
  },
];
// ящик потроху більшає, поки в ньому не стане місця на десять яблук
// сходинка своя в кожної дитини й лишається до наступного разу; дорослі бачать її в «Успіхах дитини»
LEVELS.endless = (n) => {
  if (n) setStep('sum', stepOf('sum') + (!slips ? 1 : slips > 3 ? -1 : 0));
  const o = stepOf('sum');
  return {
    op: '±',
    max: SIZES.sum[o],
    by: Math.min(5, 2 + o),
    who: shuffled(LEVELS)[0].who,
    name: ['Яблука без кінця', 'Endless Apples'],
    ask: ['Додавай і забирай яблука, скільки хочеш!', 'Add and take apples as long as you like!'],
  };
};
const ROUNDS = 4,
  RED = '#ff6f5a',
  GREEN = '#9ccf4a';
let round = 0,
  a = 1, // скільки було
  b = 1, // скільки додали (або забрали, тоді мінус)
  t0 = 0, // час від початку прикладу
  asked = false,
  again = false, // чи вже повторили запитання тому, хто задумався
  picks = [], // числа на кнопках
  gone = [], // уже відкинуті
  spots = [],
  misses = 0,
  counting = -1, // яке яблуко рахуємо вголос після помилки
  good = 0, // час після правильної відповіді
  box = { x: 0, y: 0, s: 40, n: 5 },
  pal = { x: 0, y: 0, s: 1 },
  sum = { x: 0, y: 0, s: 40 };
const total = () => a + b,
  task = () => LEVELS[lv],
  START = 1.1, // коли яблука рушають
  EACH = 0.45, // одне за одним
  ready = () => t0 > START + Math.abs(b) * EACH + 0.3;
const few = (n) =>
    tr(n == 1 ? 'одне яблуко' : n < 5 ? `${UK[n]} яблука` : `${UK[n]} яблук`, `${EN[n]} apple${n == 1 ? '' : 's'}`),
  UK = ' одне два три чотири п’ять шість сім вісім дев’ять десять'.split(' '),
  EN = ' one two three four five six seven eight nine ten'.split(' '),
  num = (n) => tr(UK[n], EN[n]);
const question = () =>
  tr(
    `Було ${few(a)}. ${b > 0 ? 'Додали ще' : 'Забрали'} ${num(Math.abs(b))}. Скільки стало?`,
    `There ${a == 1 ? 'was' : 'were'} ${few(a)}. ${b > 0 ? 'Then came' : 'Then we took'} ${num(Math.abs(b))}. How many now?`,
  );
function start() {
  round = 0;
  a = 0;
  deal();
}
function deal() {
  const { op, max, by } = task(),
    was = `${a},${b}`,
    any = (n) => 1 + ((Math.random() * n) | 0);
  do {
    const plus = op == '±' ? round % 2 == 0 : op == '+',
      all = 1 + any(max - 1),
      k = any(Math.min(by, all - 1));
    a = plus ? all - k : all;
    b = plus ? k : -k;
    // з чим помилялися, те випадає частіше
  } while (`${a},${b}` == was || Math.random() * 8 > 2 ** knows('sum', total()));
  // числа поспіль; де серед них правильне, вирішує випадок, інакше досить тиснути на середню кнопку
  const n = Math.min(4, amount(3)),
    low = Math.max(1, Math.min(11 - n, total() - Math.floor(Math.random() * n)));
  picks = Array.from({ length: n }, (_, i) => low + i);
  gone = [];
  misses = t0 = good = 0;
  counting = -1;
  asked = again = false;
  place();
}
function place() {
  const wide = W > H,
    big = LEVELS[lv]?.max > 5 ? 2 : 1;
  spots = tray(picks.length || 3);
  const from = 62 * U,
    to = H - spots[0].r * 2.5;
  if (wide) {
    pal = { x: W * 0.17, y: to + spots[0].r * 1.6, s: Math.min((to - from) / 330, W / 1100) };
    box = { x: W * 0.62, s: Math.min((W * 0.62) / 5.4, ((to - from) * 0.66) / (big + 0.3)), n: big };
    box.y = from + (box.s * (big + 0.3)) / 2;
    sum = { x: box.x, y: (box.y + box.s * (big / 2 + 0.15) + to) / 2, s: Math.min(46 * U, (to - from) * 0.24) };
    if (spots.length) spots.forEach((p) => (p.x += W * 0.12));
    return;
  }
  const h = to - from;
  box = { x: W / 2, s: Math.min((W - 24) / 5.4, (h * 0.42) / 2.3, 120 * U), n: big };
  pal = { x: W / 2, y: from + h * 0.38, s: (h * 0.36) / 330 };
  box.y = from + h * 0.42 + box.s * (big / 2 + 0.15);
  sum = { x: W / 2, y: (box.y + box.s * (big / 2 + 0.15) + to) / 2, s: Math.min(56 * U, h * 0.13) };
}
const look = () => ({ a, b, round, picks, gone, spots, ready: ready(), counting, good, misses });
const cell = (i) => ({
  x: box.x + ((i % 5) - 2) * box.s,
  y: box.y + (((i / 5) | 0) - (box.n - 1) / 2) * box.s,
});
function ask() {
  tell(question());
  say(question());
}
function choose(i) {
  const n = picks[i];
  if (n == null || good || gone.includes(n) || !ready() || counting >= 0) return;
  idle = 0;
  if (n == total()) {
    if (!misses) learnt('sum', n, -1);
    good = 0.001;
    tune([523, 659, 784], 0.09);
    burst(spots[i].x, spots[i].y, 16, ['#ffd23f', RED, GREEN]);
    const t = tr(`Стало ${few(total())}!`, `Now there ${total() == 1 ? 'is' : 'are'} ${few(total())}!`);
    tell(t);
    return say(t);
  }
  // не вгадали: рахуємо яблука разом, і запитання лишається
  if (!misses) learnt('sum', total(), 1);
  gone.push(n);
  misses++;
  slips++;
  counting = 0;
  tone(230, 0.15, 'sine', 0.07, 180);
  const t = Array.from({ length: total() }, (_, j) => num(j + 1)[0].toUpperCase() + num(j + 1).slice(1) + '.').join(' ');
  tell(t);
  say(t);
}
function play(dt) {
  t0 += dt;
  if (!asked) ((asked = true), ask());
  if (!again && ready() && idle > 9) ((again = true), ask());
  if (counting >= 0) {
    const was = counting | 0;
    counting += dt * 1.25;
    if ((counting | 0) != was && was < total()) tone(420 + was * 45, 0.12, 'sine', 0.07);
    if (counting > total() + 0.6) counting = -1;
  }
  if (!good || (good += dt) < 1.9) return;
  if (++round < ROUNDS) return deal();
  round = ROUNDS - 1;
  win();
}
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  const i = near(spots, e);
  if (i >= 0) return choose(i);
  // торкнулися друга: показуємо все ще раз
  if (Math.hypot(e.clientX - pal.x, e.clientY - (pal.y - 150 * pal.s)) < 170 * pal.s && ready() && !good && counting < 0) {
    t0 = idle = 0;
    ask();
  }
});
const apple = sticker((c) => {
  P('M0 -22 C-10 -34 -37 -26 -35 2 C-33 28 -12 38 0 31 C12 38 33 28 35 2 C37 -26 10 -34 0 -22Z', c);
  P('M0 -20 Q0 -32 6 -38', null, '#8a5a34', 5);
  E(16, -33, 12, 6, '#58b56c', -0.4);
  E(-19, -6, 5, 9, '#ffffff99');
}, 4);
const digits = (s, x, y, size, c = INK) => {
  g.font = `800 ${size}px "Shantell Sans",system-ui,sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = c;
  g.fillText(s, x, y);
};
function hill() {
  g.fillStyle = '#d3efff';
  g.fillRect(0, 0, W, H);
  E(W * 0.84, H * 0.13, 38 * U, 38 * U, '#ffe28a');
  E(W * 0.2, H * 0.62, W * 0.7, H * 0.3, '#b9e2a0');
  E(W * 0.9, H * 0.66, W * 0.7, H * 0.32, '#a4d68c');
  g.fillStyle = '#8fca78';
  g.fillRect(0, H * 0.7, W, H);
}
function crate(rows) {
  const w = box.s * 5.3,
    h = box.s * (rows + 0.25);
  g.fillStyle = '#b9824c';
  g.beginPath();
  g.roundRect(box.x - w / 2, box.y - h / 2, w, h, 16 * U);
  g.fill();
  for (let i = 0; i < rows * 5; i++) {
    const c = cell(i);
    E(c.x, c.y, box.s * 0.44, box.s * 0.44, '#e3b581');
  }
}
function scene() {
  hill();
  if (mode == 'title') {
    // зайчик біля ящика яблук
    const s = Math.min(W / 420, H / 760);
    at(W / 2, H * 0.52, s * 0.8, () => beast('hare', 0, true));
    for (let i = 0; i < 5; i++) at(W / 2 + (i - 2) * 62 * s, H * 0.53, s * 0.95, () => apple(i % 2 ? GREEN : RED));
    return;
  }
  const L = task(),
    n = Math.abs(b),
    glad = mode == 'joy' || good ? 1 : 0;
  at(pal.x, pal.y, pal.s, () => beast(L.who, glad, true));
  crate(box.n);
  const from = { x: pal.x, y: pal.y - 90 * pal.s };
  for (let i = 0; i < Math.max(a, total()); i++) {
    const moves = b > 0 ? i >= a : i >= total(),
      j = b > 0 ? i - a : a - 1 - i, // забирають з кінця
      k = moves ? Math.max(0, Math.min(1, (t0 - START - j * EACH) / 0.45)) : 0,
      c = cell(i),
      p = b > 0 && moves ? k : 1 - k, // 1: у ящику, 0: у друга
      x = from.x + (c.x - from.x) * p,
      y = from.y + (c.y - from.y) * p - Math.sin(p * Math.PI) * 40 * U,
      on = counting >= 0 && i == (counting | 0) && i < total();
    if (moves && b < 0) {
      // тут було яблуко: слід, щоб було видно, скільки забрали
      g.setLineDash([5, 6]);
      g.strokeStyle = '#8a5a34';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(c.x, c.y, box.s * 0.32, 0, TAU);
      g.stroke();
      g.setLineDash([]);
    }
    if (moves && p < 0.02) continue;
    if (on) E(c.x, c.y, box.s * 0.48, box.s * 0.48, '#ffd23f');
    at(x, y, (box.s / 84) * (on && !calm ? 1.15 : 1), () => apple(b > 0 && moves ? GREEN : RED));
    if (counting >= 0 && i <= counting && i < total()) digits(i + 1, x, y + box.s * 0.05, box.s * 0.36, '#fff');
  }
  const s = `${a} ${b > 0 ? '+' : '−'} ${n} = ${glad ? total() : '?'}`;
  g.font = `800 ${sum.s}px "Shantell Sans",system-ui,sans-serif`;
  const w = g.measureText(s).width + sum.s;
  g.fillStyle = '#fff8ea';
  g.beginPath();
  g.roundRect(sum.x - w / 2, sum.y - sum.s * 0.72, w, sum.s * 1.44, sum.s * 0.6);
  g.fill();
  digits(s, sum.x, sum.y + sum.s * 0.06, sum.s);
  for (let i = 0; i < ROUNDS; i++)
    E(W / 2 + (i - (ROUNDS - 1) / 2) * 20 * U, 32 * U, 7 * U, 7 * U, i < round || (glad && i == round) ? '#ff8a3d' : '#0002');
  const open = ready() && counting < 0,
    help = mode == 'play' && open && !good && (misses > 1 || idle > 7);
  spots.forEach((p, i) => {
    const v = picks[i],
      mine = v == total();
    g.globalAlpha = gone.includes(v) || (good && !mine) ? 0.3 : open || good ? 1 : 0.55;
    button(p, (help || good) && mine, () => {
      digits(v, 0, -8, 44);
      // крапки під цифрою: хто ще не знає цифр, порахує їх
      for (let d = 0; d < v; d++) {
        const row = Math.min(5, v - ((d / 5) | 0) * 5);
        E(((d % 5) - (row - 1) / 2) * 9.5, 21 + ((d / 5) | 0) * 9.5, 3.4, 3.4, '#b8430f');
      }
    });
    g.globalAlpha = 1;
    if (help && mine) at(p.x + 12, p.y + p.r * 0.5, p.r / 62, hand);
  });
}
const portrait = (i, done) => {
  const { who, op } = LEVELS[i];
  at(84, 192, 0.52, () => beast(who, 0, true));
  for (let j = 0; j < 3; j++)
    at(182 + (j % 2) * 56, 76 + ((j / 2) | 0) * 62, 0.9, () => apple(j == 2 && op != '-' ? GREEN : RED));
  digits(done ? '✓' : op, 240, 144, 58, done ? '#3f8a50' : INK);
};
keys(() => choose(picks.indexOf(total())));
addEventListener('keydown', (e) => {
  if (mode == 'play' && e.target == cv && /^\d$/.test(e.key)) choose(picks.indexOf(+e.key || 10));
});
titled('Додай і забери', 'Add and Take');
cv.setAttribute(
  'aria-label',
  tr('Додай і забери. Цифри на клавіатурі дають відповідь.', 'Add and take. Number keys give the answer.'),
);
levels('sums');
