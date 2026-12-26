/* Ноїв ковчег: знайди пари тварин і посади їх на корабель. Спершу картки відкриті, далі перевернуті. */
const REST = ['Ковчег причалив на ніч', 'The ark has moored for the night'];
// open: картки видно одразу; rain: іде дощ; pets: хто сідає парами
const LEVELS = [
  {
    open: true,
    pets: 'bear lion sheep',
    name: ['Ной збудував ковчег', 'Noah has built the ark'],
    ask: [
      'Ной кличе на корабель кожної тварини по двоє. Торкнися двох однакових!',
      'Noah is calling two of every animal onto the ship. Tap two that are the same!',
    ],
    end: ['Перші пасажири вже на палубі!', 'The first passengers are on deck!'],
  },
  {
    open: true,
    pets: 'elephant giraffe pig monkey',
    name: ['Черга на трап', 'A queue at the gangway'],
    ask: ['Усі стоять упереміш. Знайди кожному його пару!', 'Everyone is mixed up. Find a partner for each one!'],
    end: ['Жирафам довелося пригнути голови.', 'The giraffes had to duck their heads.'],
  },
  {
    pets: 'hare fox',
    name: ['Хто сховався?', 'Who is hiding?'],
    ask: [
      'Тепер картки перевернуті. Відкривай по дві й запам’ятовуй!',
      'Now the cards are face down. Turn over two and remember!',
    ],
    end: [
      'Знайшлися! Зайці сіли поруч із лисицями й подружилися.',
      'Found them! The hares sat next to the foxes and made friends.',
    ],
  },
  {
    pets: 'cat dog mouse',
    name: ['Домашні друзі', 'Friends from home'],
    ask: [
      'Кіт, пес і мишка теж пливуть. Де їхні пари?',
      'The cat, the dog and the mouse are coming too. Where are their partners?',
    ],
    end: ['Ной постелив їм м’якого сіна.', 'Noah made them a bed of soft hay.'],
  },
  {
    pets: 'owl penguin parrot duck',
    rain: true,
    name: ['Перші краплі', 'The first drops'],
    ask: ['Починається дощ! Допоможи пташкам знайти пару.', 'It is starting to rain! Help the birds find their partners.'],
    end: ['Усі пташки сидять рядком під дахом.', 'All the birds are sitting in a row under the roof.'],
  },
  {
    pets: 'ladybird butterfly bee frog turtle',
    rain: true,
    name: ['Найменші', 'The smallest ones'],
    ask: ['Маленьким теж є місце. Відшукай усі пари!', 'There is room for the little ones too. Find all the pairs!'],
    end: ['Черепахи прийшли останні, але встигли!', 'The turtles came last, but they made it!'],
  },
  {
    pets: 'tiger panda horse cow flamingo lion',
    rain: true,
    name: ['Двері зачиняються', 'The door is closing'],
    ask: ['Дощ щораз дужчий. Поклич усіх на борт!', 'The rain is getting heavier. Call everyone on board!'],
    end: ['Усі на місці. Ковчег поплив!', 'Everyone is in. The ark is afloat!'],
  },
  {
    pets: 'bear elephant sheep monkey owl fox giraffe penguin',
    name: ['Веселка', 'The rainbow'],
    ask: [
      'Дощ скінчився, вода зійшла. Збери пари, щоб разом вийти на берег!',
      'The rain has stopped and the water has gone. Gather the pairs to go ashore together!',
    ],
    end: [
      'На небі засяяла веселка: негода минула, і все починається знову.',
      'A rainbow lit up the sky: the storm is over and everything begins again.',
    ],
  },
];
const ALL = Object.values(SETS).flat(),
  word = (k) => {
    const [uk, en] = ALL.find((c) => c[1] == k),
      s = tr(uk, en);
    return s[0].toUpperCase() + s.slice(1);
  };
let deck = [], // {k, x, y, up, home: вже на ковчезі, fly, flip}
  first = null, // відкрита картка, що чекає на пару
  back = 0, // за скільки секунд перевернути несхожі
  wrong = [],
  CW = 80,
  top0 = 200;
const lvl = () => LEVELS[lv];
function start(i) {
  const list = LEVELS[i].pets.split(' ');
  deck = shuffled([...list, ...list]).map((k) => ({ k, up: !!LEVELS[i].open, home: false, fly: 0, turn: 1 }));
  first = null;
  wrong = [];
  back = 0;
}
function place() {
  const n = deck.length || 6,
    wide = W > H,
    x0 = wide ? W * 0.42 : 10,
    w = wide ? W * 0.58 - 14 : W - 20,
    y0 = wide ? 66 * U : H * 0.4,
    h = H - y0 - 12;
  top0 = y0;
  let best = 0,
    cols = 2;
  for (let c = 2; c <= 8; c++) {
    const s = Math.min(w / c, h / Math.ceil(n / c), 150 * U);
    if (s > best + 0.5) ((best = s), (cols = c));
  }
  CW = best;
  const rows = Math.ceil(n / cols);
  deck.forEach((d, i) => {
    const r = Math.floor(i / cols),
      m = r == rows - 1 ? n - r * cols : cols;
    d.x = x0 + w / 2 + ((i % cols) - (m - 1) / 2) * CW;
    d.y = y0 + h / 2 + (r - (rows - 1) / 2) * CW;
  });
}
const left = () => deck.filter((d) => !d.home).length / 2;
const look = () => ({ deck: deck.map(({ k, x, y, up, home }) => ({ k, x, y, up, home })), left: left(), busy: back > 0, CW });
function pick(d) {
  if (!d || d.home || d == first || back > 0) return;
  idle = 0;
  d.up = true;
  d.turn = 0;
  tell(word(d.k));
  say(word(d.k), true); // назва звучить завжди, навіть коли читання вголос вимкнене
  if (!first) {
    first = d;
    tone(440, 0.1, 'sine', 0.07, 560);
    return;
  }
  const a = first;
  first = null;
  if (a.k == d.k) {
    a.home = d.home = true;
    tune([523, 659, 784], 0.09);
    burst(d.x, d.y, 10, ['#ffd23f', '#58b56c', '#6fb6ff']);
    tell(tr(`Пара! Лишилося ${left()}.`, `A pair! ${left()} left.`));
    return left() || win();
  }
  tone(300, 0.16, 'sine', 0.05, 250);
  wrong = [a, d];
  back = lvl().open ? 0.5 : 1.3; // несхожі ще трохи видно, щоб запам'ятати
}
function play(dt) {
  if (back > 0 && (back -= dt) <= 0) {
    if (!lvl().open) for (const d of wrong) ((d.up = false), (d.turn = 0));
    wrong = [];
    back = 0;
  }
}
// місця на палубі: обабіч хатки, другий ряд визирає з-за першого
const seat = (i) => [[-128, -100, -72, 64, 90, -114, -86, 77][i % 8], -112 - (i % 8 > 4 ? 26 : 0) - (i > 7 ? 9 : 0)];
const pet = (k, x, y, s, r = 0) => at(x, y, s, ALL.find((c) => c[1] == k)[2], r);
function sea(x, w, y, h) {
  const calmSea = T * (calm ? 0 : 30);
  P(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, '#5fb4dd');
  for (let i = 0; i < w / 40 + 1; i++)
    at(x + ((i * 40 + calmSea) % (w + 40)) - 20, y + 9 + (i % 2) * 14, 1, () => P('M0 0 q10 -9 20 0', null, '#ffffffaa', 3));
}
function stage() {
  const wide = W > H,
    w = wide ? W * 0.42 : W,
    h = wide ? H : top0 - 6,
    rain = lvl().rain,
    s = Math.min(w / 350, h / (wide ? 330 : 250)),
    y = wide ? H * 0.72 : h - 26 * s,
    bob = calm ? 0 : Math.sin(T * 1.6) * 4;
  g.fillStyle = rain ? '#9fb6cf' : '#bfe6fb';
  g.fillRect(0, 0, W, H);
  if (lv == 7) bow(w / 2, y - 60 * s, 165 * s, 9 * s);
  else if (!rain) put('nature', 'sun', w * 0.84, y - 178 * s, 0.75 * s);
  if (rain)
    for (const [x, q] of [
      [0.2, 0.9],
      [0.8, 1],
    ])
      put('nature', 'cloud', w * x, y - 176 * s, q * s);
  // ті, хто вже сів, визирають над бортом
  const aboard = deck.filter((d) => d.home);
  at(w / 2, y + bob, s, () => {
    noah(114, -88, 0.62, mode == 'joy');
    aboard.forEach((d, i) => {
      const [x, y] = seat(i);
      pet(d.k, x, y - (mode == 'joy' && !calm ? Math.abs(Math.sin(T * 6 + i)) * 12 : 0), 0.42);
    });
    ark();
  });
  sea(0, w, y - 8 * s, H - y + 8 * s);
  if (rain && !calm)
    for (let i = 0; i < 26; i++) at((i * 53) % w, (i * 71 + T * 260) % h, 1, () => P('M0 0 l-3 10', null, '#4d86b8', 3));
  g.fillStyle = '#fff0c9';
  if (wide) g.fillRect(w, 0, W - w, H);
  else g.fillRect(0, top0 - 6, W, H);
}
function scene() {
  if (mode == 'title') {
    const s = Math.min(W / 370, TH / 640) * (W > H ? 1.1 : 1),
      y = TH * (W > H ? 0.68 : 0.62);
    g.fillStyle = '#bfe6fb';
    g.fillRect(0, 0, W, H);
    bow(W / 2, y - 70 * s, 172 * s, 10 * s);
    at(W / 2, y + (calm ? 0 : Math.sin(T * 1.6) * 5), s, () => {
      ['giraffe', 'elephant', 'lion', 'sheep'].forEach((k, i) =>
        pet(k, [-122, -78, 66, 24][i], [-122, -118, -120, -190][i], 0.62),
      );
      noah(110, -88, 0.7, true);
      ark();
    });
    return sea(0, W, y - 10 * s, TH);
  }
  stage();
  const r = CW * 0.46;
  for (const d of deck) {
    if (d.home) continue;
    d.turn = Math.min(1, d.turn + (calm ? 1 : 0.09));
    const sx = Math.abs(Math.cos((1 - d.turn) * Math.PI)) || 0.05,
      face = d.turn < 0.5 ? !d.up : d.up,
      bad = wrong.includes(d) && !calm ? Math.sin(T * 40) * 2 : 0;
    g.save();
    g.translate(d.x + bad, d.y);
    g.scale((sx * r) / 50, r / 50);
    P(
      'M-36 -50 H36 Q50 -50 50 -36 V36 Q50 50 36 50 H-36 Q-50 50 -50 36 V-36 Q-50 -50 -36 -50Z',
      face ? '#fff8ea' : '#b9793f',
      d == first ? '#ff8a3d' : INK,
      d == first ? 7 : 4,
    );
    if (face) at(0, 0, 0.8, ALL.find((c) => c[1] == d.k)[2]);
    else (E(0, 0, 25, 25, '#d9a066'), P('M-14 0 H14 M0 -14 V14 M-10 -10 L10 10 M10 -10 L-10 10', null, '#8a5a34', 4));
    g.restore();
  }
  if (mode == 'play' && idle > 5) {
    const d = hint();
    if (d) at(d.x, d.y + r * 0.5 + (calm ? 0 : Math.sin(T * 5) * 6), 0.9 * U, hand);
  }
}
const hint = () => deck.find((d) => !d.home && d != first && (!first || d.k == first.k));
const portrait = (i, done) => {
  const list = LEVELS[i].pets.split(' ');
  if (done) bow(150, 128, 120, 8);
  at(150, 190, done ? 0.86 : 0.7, () => {
    if (done) list.slice(0, 5).forEach((k, j) => pet(k, seat(j)[0], seat(j)[1], 0.55));
    noah(108, -88, 0.6, true);
    ark();
  });
  if (!done) (pet(list[0], 40, 160, 0.7), pet(list[1], 262, 160, 0.7));
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  pick(deck.find((d) => !d.home && Math.abs(d.x - e.clientX) < CW / 2 && Math.abs(d.y - e.clientY) < CW / 2));
});
keys(() => pick(hint()));
titled('Ноїв ковчег', 'Noah’s Ark');
cv.setAttribute(
  'aria-label',
  tr(
    'Картки з тваринами. Відкривай по дві однакові; пробіл відкриває потрібну.',
    'Animal cards. Turn over two that match; Space turns the right one.',
  ),
);
levels('ark');
