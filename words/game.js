/* Букви тікають: вітер здув літери з вивісок, і дитина складає слова під малюнками. Не та літера просто повертається. */
const REST = ['Вивіски світяться', 'The signs are glowing'];
// what: три малюнки за англійською назвою; слово під малюнком береться мовою гри
const LEVELS = [
  {
    what: ['cat', 'lion', 'cheese'],
    name: ['Вітер-пустун', 'The Naughty Wind'],
    ask: [
      'Вітер здув літери з вивісок! Постав кожну літеру на своє місце.',
      'The wind blew the letters off the signs! Put every letter back in its place.',
    ],
    end: ['Перші вивіски вже на місці!', 'The first signs are back!'],
  },
  {
    what: ['whale', 'owl', 'fish'],
    name: ['Крамниця біля моря', 'The Shop by the Sea'],
    ask: [
      'Кит, сова і риба прийшли до крамниці. Склади їхні слова!',
      'A whale, an owl and a fish came to the shop. Build their words!',
    ],
    end: ['Тепер усі знають, куди йти.', 'Now everyone knows where to go.'],
  },
  {
    what: ['elephant', 'frog', 'crab'],
    name: ['Хто тут живе?', 'Who Lives Here?'],
    ask: [
      'На дверях немає імен. Допоможи слонові, жабі й крабові!',
      'There are no names on the doors. Help the elephant, the frog and the crab!',
    ],
    end: ['Кожен знайшов свої двері.', 'Everyone found their own door.'],
  },
  {
    what: ['tiger', 'scarf', 'mushroom'],
    name: ['Зайві літери', 'Extra Letters'],
    ask: ['Обережно, серед літер є зайві! Дивись на малюнок.', 'Careful, some letters are extra! Look at the picture.'],
    end: ['Зайві літери полетіли гуляти далі.', 'The extra letters flew off to play.'],
  },
  {
    what: ['lemon', 'banana', 'watermelon'],
    name: ['Фруктова лавка', 'The Fruit Stall'],
    ask: ['Продавчиня забула, як пишуться фрукти. Нагадай їй!', 'The seller forgot how to spell the fruit. Remind her!'],
    end: ['Смачні слова! Лавка відчинилася.', 'Tasty words! The stall is open.'],
  },
  {
    what: ['star', 'plane', 'robot'],
    name: ['Магазин іграшок', 'The Toy Shop'],
    ask: [
      'Склади слова для полиць, щоб діти знайшли свої іграшки.',
      'Build words for the shelves so children can find their toys.',
    ],
    end: ['Полиці підписані, можна гратися!', 'The shelves have names, time to play!'],
  },
  {
    what: ['monkey', 'giraffe', 'hat'],
    name: ['Квитки до цирку', 'Circus Tickets'],
    ask: [
      'Мавпа й жираф хочуть до цирку, а на квитках порожньо!',
      'The monkey and the giraffe want to see the circus, but the tickets are blank!',
    ],
    end: ['Вистава починається!', 'The show begins!'],
  },
  {
    what: ['rocket', 'apple', 'flower'],
    name: ['Велика вивіска', 'The Big Sign'],
    ask: ['Останні слова найдовші. Ти впораєшся!', 'The last words are the longest. You can do it!'],
    end: ['Усі вивіски сяють. Ти вмієш складати слова!', 'All the signs are glowing. You can build words!'],
  },
];
const ALL = Object.values(SETS).flat(),
  find = (k) => ALL.find((c) => c[1] == k),
  spell = (k) => [...tr(find(k)[0], find(k)[1]).toUpperCase()],
  PAINT = ['#ffb35c', '#8fd0ff', '#a5dd8a', '#ffa3bf', '#c9a8f0', '#ffe07a'];
// щоразу слова трохи довші; лишаємо ті, що складаються з літер, які є в абетці
LEVELS.endless = (n) => ({
  what: shuffled(
    ALL.map((c) => c[1]).filter(
      (k) => spell(k).length > 2 && spell(k).length <= 4 + n && spell(k).every((c) => LETTERS().includes(c)),
    ),
  ).slice(0, 3),
  name: ['Слова без кінця', 'Endless Words'],
  ask: ['Складай слова з літер, скільки хочеш!', 'Build words from letters as long as you like!'],
});
let round = 0, // котре слово рівня
  slots = [], // {ch, x, y, on}
  tiles = [], // {ch, x, y, hx, hy, on, color}
  misses = 0,
  wait = 0, // слово складене, милуємося
  A = 40, // половина віконця
  B = 40, // половина кубика
  view = { x: 0, y: 0, s: 1 };
const what = () => LEVELS[lv].what[round],
  ghost = () => lv < 2 || save.skill < 0; // бліді літери у віконцях підказують
function start(i) {
  round = 0;
  deal(i);
}
function deal(i = lv) {
  const w = spell(LEVELS[i].what[round]),
    more = i < 3 || save.skill < 0 ? 0 : (i < 6 ? 1 : 2) + save.skill,
    other = shuffled(LETTERS().filter((c) => !w.includes(c))).slice(0, more);
  misses = wait = 0;
  held = null;
  slots = w.map((ch) => ({ ch, x: 0, y: 0, on: false }));
  do tiles = shuffled([...w, ...other]);
  while (w.length > 1 && tiles.join('').startsWith(w.join('')));
  tiles = tiles.map((ch, j) => ({ ch, on: false, x: 0, y: 0, hx: 0, hy: 0, color: PAINT[j % PAINT.length] }));
  place();
}
function place() {
  const wide = W > H,
    n = slots.length || 3,
    x0 = wide ? W * 0.4 : 0,
    w = W - x0 - 12,
    top0 = 66 * U,
    ph = wide ? H - top0 - 10 : H * 0.34;
  view = { x: wide ? W * 0.21 : W / 2, y: top0 + ph / 2, s: Math.min(ph / 125, (wide ? W * 0.36 : W * 0.7) / 125) };
  A = Math.min(w / n / 2.12, H * (wide ? 0.13 : 0.075), 58 * U);
  const y = (wide ? top0 : top0 + ph + 12) + A;
  slots.forEach((s, i) => ((s.x = x0 + W / 2 - x0 / 2 + (i - (n - 1) / 2) * A * 2.12), (s.y = y)));
  const from = y + A + 16 * U,
    h = H - from - 10,
    m = tiles.length || 1;
  let cols = 1;
  B = 0;
  for (let c = 1; c <= m; c++) {
    const k = Math.min(w / c, h / Math.ceil(m / c)) / 2.16;
    if (k > B) ((B = k), (cols = c));
  }
  const rows = Math.ceil(m / cols),
    fit = B;
  B = Math.min(B, 50 * U);
  tiles.forEach((t, i) => {
    const row = (i / cols) | 0,
      k = row == rows - 1 ? m - row * cols : cols;
    t.hx = x0 + (W - x0) / 2 + ((i % cols) - (k - 1) / 2) * Math.min(fit * 2.16, B * 2.5);
    t.hy = from + h / 2 + (row - (rows - 1) / 2) * Math.min(fit * 2.16, B * 2.5);
    if (t != held) ((t.x = t.hx), (t.y = t.hy));
  });
}
const look = () => ({ round, slots, tiles, misses, wait, held, A, B });
const next = () => slots.find((s) => !s.on);
const letter = (c) => tr(c == 'Ь' ? 'М’який знак.' : `Літера ${NAMES[c] || c.toLowerCase()}.`, `Letter ${c}.`);
function fits(t, s) {
  t.on = s.on = true;
  misses = idle = 0;
  tune([523 + slots.indexOf(s) * 60, 784], 0.07);
  burst(s.x, s.y, 7, [t.color, '#ffd23f', '#fff8ea']);
  const word = slots.map((s) => s.ch).join('');
  if (next()) {
    tell(t.ch);
    return say(letter(t.ch));
  }
  tell(word);
  say(word[0] + word.slice(1).toLowerCase(), true);
  wait = 1.9;
}
function wrong(t) {
  misses++;
  slips++;
  tone(230, 0.15, 'sine', 0.07, 180);
  tell(tr(`Літера ${t.ch} не сюди.`, `Letter ${t.ch} does not go here.`));
}
function play(dt) {
  const k = Math.min(1, dt * 9);
  for (const t of tiles) if (t != held && !t.on) ((t.x += (t.hx - t.x) * k), (t.y += (t.hy - t.y) * k));
  if (!wait || (wait -= dt) > 0) return;
  wait = 0;
  if (++round < 3) return deal();
  round = 2;
  win();
}
dragging(
  (x, y) => {
    const t = tiles.filter((t) => !t.on).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
    return !wait && t && Math.hypot(t.x - x, t.y - y) < Math.max(B * 1.3, 30 * U) ? t : null;
  },
  (t) => {
    // просто торкнулися: літера сама летить у наступне віконце
    if (Math.hypot(t.x - t.hx, t.y - t.hy) < 12) return next().ch == t.ch ? fits(t, next()) : wrong(t);
    const s = slots.filter((s) => !s.on).sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y))[0];
    if (Math.hypot(s.x - t.x, s.y - t.y) > A * 1.8) return;
    if (s.ch == t.ch) fits(t, s);
    else wrong(t);
  },
);
function glyph(ch, x, y, size, c) {
  g.font = `800 ${size}px "Shantell Sans",system-ui`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = c;
  g.fillText(ch, x, y + size * 0.05);
}
const SQUARE = 'M-34 -46 H34 Q46 -46 46 -34 V34 Q46 46 34 46 H-34 Q-46 46 -46 34 V-34 Q-46 -46 -34 -46Z';
const cube = (ch, x, y, r, c, turn = 0) => at(x, y, r / 48, () => (P(SQUARE, c, INK, 5), glyph(ch, 0, 0, 62, INK)), turn);
const hole = (x, y, r, ch) =>
  at(x, y, r / 48, () => (P(SQUARE, '#ffffffcc', '#8d7a5c', 4), ch && glyph(ch, 0, 0, 60, '#2f2a4a3a')));
function scene() {
  g.fillStyle = '#ffeccb';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) E((W * ((i * 37) % 100)) / 100, (H * ((i * 61 + 13) % 100)) / 100, 34 * U, 34 * U, '#ffffff66');
  if (mode == 'title') {
    const s = Math.min(W / 340, H / (W > H ? 360 : 620));
    return at(W / 2, H * (W > H ? 0.52 : 0.55), s, () => {
      at(0, -84, 1.15, find('cat')[2]);
      spell('cat').forEach((c, i) =>
        cube(c, (i - 1) * 84, 32 + (calm ? 0 : Math.sin(T * 2 + i) * 7), 38, PAINT[i], (i - 1) * 0.08),
      );
    });
  }
  E(view.x, view.y, view.s * 60, view.s * 60, '#fff8ea');
  at(view.x, view.y, view.s * (wait && !calm ? 1 + Math.sin(T * 9) * 0.04 : 1), find(what())[2]);
  slots.forEach((s, i) => {
    const t = s.on && tiles.find((t) => t.on && t.ch == s.ch);
    if (t) cube(s.ch, s.x, s.y - (wait && !calm ? Math.abs(Math.sin(T * 6 + i)) * 8 : 0), A, t.color);
    else hole(s.x, s.y, A, ghost() && s.ch);
  });
  for (const t of tiles) if (!t.on && t != held && !wait) cube(t.ch, t.x, t.y, B, t.color);
  const s = next();
  if (mode == 'play' && s && (misses > 1 || idle > 6)) {
    const t = held || tiles.find((t) => !t.on && t.ch == s.ch),
      k = calm ? 1 : Math.min(1, (T % 2) / 1.3);
    if (t.ch == s.ch) {
      g.strokeStyle = '#ff8a3d';
      g.lineWidth = 6;
      g.beginPath();
      g.arc(s.x, s.y, A * 1.12, 0, TAU);
      g.stroke();
      if (!held) at(t.hx + (s.x - t.hx) * k, t.hy + (s.y - t.hy) * k + 12, 0.9 * U, hand);
    }
  }
  if (held) cube(held.ch, held.x, held.y, B * 1.12, held.color);
}
const portrait = (i, done) => {
  const L = LEVELS[i],
    w = spell(L.what[0]),
    r = Math.min(24, 130 / w.length);
  L.what.forEach((k, j) => at(150 + (j - 1) * 92, 62, j ? 0.66 : 0.8, find(k)[2]));
  w.forEach((c, j) => {
    const x = 150 + (j - (w.length - 1) / 2) * r * 2.15;
    if (done || j % 2 == 0) cube(c, x, 156, r, PAINT[j % 6]);
    else hole(x, 156, r);
  });
};
keys(() => {
  const s = next();
  if (s && !wait)
    fits(
      tiles.find((t) => !t.on && t.ch == s.ch),
      s,
    );
});
addEventListener('keydown', (e) => {
  const c = e.key.toUpperCase();
  if (mode != 'play' || wait || e.target != cv || e.ctrlKey || e.metaKey) return;
  const t = tiles.find((t) => !t.on && t.ch == c);
  if (t) next().ch == c ? fits(t, next()) : wrong(t);
});
titled('Букви тікають', 'Runaway Letters');
cv.setAttribute(
  'aria-label',
  tr(
    'Склади слово. Літери ставлять пальцем або з клавіатури; пробіл ставить наступну.',
    'Build the word. Drag the letters or type them; Space places the next one.',
  ),
);
levels('words');
