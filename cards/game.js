/* Картки: спершу гортай картки теми й запам'ятовуй назви, далі вікторина, де правильна одна картинка з чотирьох. */
const REST = ['Картки сплять у коробці', 'The cards are asleep in their box'];
const LEVELS = [
  {
    set: 'animals',
    bg: '#d9f2d0',
    name: ['Тварини', 'Animals'],
    ask: ['Погортай картки зі звірятами, а потім відгадай, хто де!', 'Look through the animal cards, then find who is who!'],
    end: ['Тепер ти знаєш вісьмох звірят!', 'Now you know eight animals!'],
  },
  {
    set: 'zoo',
    bg: '#ffe9c9',
    name: ['Хто це визирає?', 'Who is peeping?'],
    ask: ['Кіт, собака, жираф… Познайомся з мордочками!', 'Cat, dog, giraffe… Meet all the faces!'],
    end: ['Усі мордочки знайомі! Кого тобі хочеться погладити?', 'You know every face! Which one would you like to stroke?'],
  },
  {
    set: 'birds',
    bg: '#d9ecfb',
    name: ['Птахи', 'Birds'],
    ask: [
      'Хто з птахів живе на льоду, а хто не спить уночі? Дивись!',
      'Which bird lives on ice, and which one is awake at night? Look!',
    ],
    end: ['Кукуріку! Півень хвалить тебе на все подвір’я.', 'Cock-a-doodle-doo! The rooster is praising you to the whole yard.'],
  },
  {
    set: 'bugs',
    bg: '#fff0c9',
    name: ['Комахи', 'Insects'],
    ask: ['Вони маленькі, але дуже цікаві. Познайомся з кожною!', 'They are tiny but very interesting. Meet them all!'],
    end: [
      'Комахи раді знайомству! Гусінь каже: «Я ще стану метеликом!»',
      'The insects are happy to meet you! The caterpillar says: “One day I will be a butterfly!”',
    ],
  },
  {
    set: 'water',
    bg: '#cfeefb',
    name: ['Хто живе у воді', 'Who lives in water'],
    ask: ['Пірнаймо! Подивись, хто плаває, а потім відгадай.', 'Let’s dive in! See who is swimming, then find them.'],
    end: ['Восьминіг махає тобі всіма руками!', 'The octopus is waving at you with every arm!'],
  },
  {
    set: 'sea',
    bg: '#c9e6fa',
    name: ['Морські тварини', 'Sea animals'],
    ask: ['Пливемо далеко в море! Кого там зустрінемо?', 'We are sailing far out to sea! Who will we meet?'],
    end: ['Дельфін стрибає на радощах: ти знаєш усіх!', 'The dolphin is jumping for joy: you know them all!'],
  },
  {
    set: 'food',
    bg: '#ffe3d6',
    name: ['Смачне', 'Tasty things'],
    ask: ['Яблуко, морква, хліб… Подивись і запам’ятай назви!', 'Apple, carrot, bread… Look and remember the names!'],
    end: ['Усе відгадано! Час перекусити.', 'You found everything! Time for a snack.'],
  },
  {
    set: 'garden',
    bg: '#e6f5cf',
    name: ['Фрукти й овочі', 'Fruit and vegetables'],
    ask: [
      'Що росте на дереві, а що на грядці? Погортай картки!',
      'What grows on a tree and what grows in a garden bed? Look through the cards!',
    ],
    end: ['Повний кошик! З цього вийде і салат, і компот.', 'A full basket! Enough for a salad and a fruit drink.'],
  },
  {
    set: 'clothes',
    bg: '#f6dfe8',
    name: ['Одяг', 'Clothes'],
    ask: ['Одягаймося на прогулянку! Як зветься кожна річ?', 'Let’s get dressed for a walk! What is each thing called?'],
    end: ['Усе знайшлося, навіть друга шкарпетка!', 'Everything is found, even the other sock!'],
  },
  {
    set: 'toys',
    bg: '#fff3bf',
    name: ['Іграшки', 'Toys'],
    ask: ['М’яч, барабан, робот… Яка іграшка найцікавіша?', 'Ball, drum, robot… Which toy is the best?'],
    end: ['Погралися — складаймо іграшки в коробку!', 'Playtime is over, so let’s put the toys in the box!'],
  },
  {
    set: 'home',
    bg: '#e9e0fa',
    name: ['Речі вдома', 'Things at home'],
    ask: ['Які речі є у вас удома? Погортай картки!', 'Which of these things do you have at home? Look through the cards!'],
    end: ['Чудово! А тепер знайди вдома справжню чашку.', 'Great! Now find a real cup at home.'],
  },
  {
    set: 'transport',
    bg: '#d6e8fb',
    name: ['Їде, пливе, летить', 'On the move'],
    ask: ['На чому можна поїхати, попливти й полетіти? Дивись!', 'What can drive, sail and fly? Have a look!'],
    end: ['Ту-ту! Ти знаєш увесь транспорт.', 'Choo-choo! You know all the transport.'],
  },
  {
    set: 'nature',
    bg: '#dff0c8',
    name: ['Надворі', 'Outdoors'],
    ask: ['Сонце, хмара, дерево… Що ти бачиш у вікно?', 'Sun, cloud, tree… What can you see from the window?'],
    end: ['Визирни у вікно: що з карток там є?', 'Look out of the window: which of the cards are there?'],
  },
  {
    set: 'colours',
    bg: '#dbe7ee',
    name: ['Кольори', 'Colours'],
    ask: ['Червоний, синій, зелений… Подивись, як звуться фарби!', 'Red, blue, green… See what the paints are called!'],
    end: ['Тепер ти знаєш усі фарби. Який колір найкращий?', 'Now you know all the paints. Which colour is your favourite?'],
  },
  {
    set: 'digits',
    bg: '#d6e8fb',
    name: ['Цифри', 'Numbers'],
    ask: ['Від нуля до дев’яти! Під цифрою стільки ж крапок.', 'From zero to nine! There are as many dots under each number.'],
    end: ['Усі цифри на місці. Порахуй пальчики на руці!', 'All the numbers are in place. Count the fingers on your hand!'],
  },
  {
    set: 'shapes',
    bg: '#dff0c8',
    name: ['Фігури', 'Shapes'],
    ask: ['Коло, квадрат, трикутник… Подивись на кожну фігуру!', 'Circle, square, triangle… Look at every shape!'],
    end: ['Чудово! А що у вас удома кругле?', 'Great! What is round in your home?'],
  },
  {
    set: '',
    bg: '#ffe0ea',
    name: ['Велика вікторина', 'The big quiz'],
    ask: ['Усі картки перемішалися! Знайди десять правильних.', 'All the cards are mixed up! Find ten right ones.'],
    end: ['Десять із десяти! Ти справжній знавець карток.', 'Ten out of ten! You are a true card expert.'],
  },
];
// малюнок теми на кнопці
LEVELS.draw = (i) => {
  const s = SETS[LEVELS[i].set];
  if (s) return s[LEVELS[i].set == 'digits' ? 5 : 0][2]();
  g.font = '800 96px "Shantell Sans",system-ui,sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#a06fd6';
  g.fillText('?', 0, 6);
};
const ALL = Object.values(SETS).flat(),
  word = (c) => tr(c[0], c[1]),
  big = (s) => s[0].toUpperCase() + s.slice(1);
LEVELS.endless = () => ({
  bg: '#e6dcfa',
  name: ['Картки без кінця', 'Endless Cards'],
  ask: ['Послухай і знайди картинку. Грай, скільки хочеш!', 'Listen and find the picture. Play as long as you like!'],
});
let phase = 'learn', // learn: гортаємо картки, quiz: шукаємо одну з чотирьох
  deck = [],
  n = 0, // котра картка або запитання
  four = [],
  gone = [], // уже відкинуті неправильні
  hit = 0,
  shake = null,
  misses = 0,
  turn = 1, // поява картки
  spots = [],
  book = { x: 0, y: 0, w: 0, h: 0 },
  ear = { x: 0, y: 0, r: 0 },
  hears = false, // чи є чим вимовити назву
  said = -1, // чи вже назвали першу картку
  S = 1;
// зайві картинки беремо з теми самої відповіді: червона пляма поруч із яблуком збила б із пантелику
const pool = () => Object.values(SETS).find((s) => s.includes(deck[n])),
  right = () => four.indexOf(deck[n]);
// назви карток звучать завжди, навіть коли читання вголос вимкнене: у цьому й гра
const tellCard = (c) => (tell(big(word(c))), say(big(word(c)), true));
const aloudNow = () => say(phase == 'quiz' ? question() : big(word(deck[n])), true);
// «цифра п’ять», «the bear», а кольори й цифри англійською без артикля
const full = (c) => tr((c[4] || '') + c[0], (c[3] ? c[5] || '' : 'the ') + c[1]);
const question = () => tr(`Де ${full(deck[n])}?`, `Where is ${full(deck[n])}?`);
function start(i) {
  phase = LEVELS[i].set ? 'learn' : 'quiz';
  deck = LEVELS[i].set ? [...SETS[LEVELS[i].set]] : shuffled(ALL).slice(0, 10);
  n = misses = hit = 0;
  turn = 1;
  shake = null;
  said = -1;
  if (phase == 'quiz') deal();
}
function deal() {
  gone = [];
  misses = hit = 0;
  four = shuffled([deck[n], ...shuffled(pool().filter((c) => c != deck[n])).slice(0, amount(4) - 1 + (save.skill > 0))]);
  place();
}
function place() {
  const wide = W > H;
  S = wide ? Math.min(W / 760, H / 380) : Math.min(W / 380, H / 660);
  if (mode == 'title') return (spots = []);
  if (phase == 'learn') {
    spots = tray(2);
    spots[0].x = W / 2 - spots[0].r * (wide ? 4.6 : 1.7);
    spots[1].x = W / 2 + spots[1].r * (wide ? 4.6 : 1.7);
    if (wide)
      for (const p of spots)
        ((p.r = Math.min(p.r * 1.3, 62 * U)), (p.y = H / 2), (p.x = W / 2 + (p == spots[0] ? -1 : 1) * W * 0.36));
    const from = 58 * U,
      to = wide ? H - 14 : spots[0].y - spots[0].r - 16;
    book.h = Math.min(to - from, (wide ? 1.05 : 1.35) * Math.min(W * (wide ? 0.44 : 0.86), 560 * U));
    book.w = Math.min(W * (wide ? 0.44 : 0.86), book.h / (wide ? 0.95 : 1.15));
    book.x = W / 2;
    book.y = (from + to) / 2;
    ear = { r: 25 * U, x: book.x + book.w / 2 - 34 * U, y: book.y + book.h / 2 - 34 * U };
    return;
  }
  const from = (wide ? 74 : 128) * U,
    room = H - from - 12,
    cols = wide ? (four.length > 4 ? 3 : four.length) : 2,
    rows = Math.ceil(four.length / cols),
    r = Math.min((W - 24) / cols / 2.12, room / rows / 2.12, 190 * U),
    mid = from + Math.min(room / 2, rows * r * 1.06 + 24 * U); // картинки ближче до запитання
  spots = four.map((_, i) => ({
    r,
    x: W / 2 + ((i % cols) - (((i / cols) | 0) < rows - 1 ? cols : four.length - (rows - 1) * cols) / 2 + 0.5) * r * 2.12,
    y: mid + (((i / cols) | 0) - (rows - 1) / 2) * r * 2.12,
  }));
  ear = { r: 25 * U, x: W / 2, y: 0 };
}
const look = () => ({ phase, n, deck, four, spots, misses, ear, hears, busy: hit > 0, good: phase == 'learn' ? 1 : right() });
function flip(d) {
  if (n + d < 0) return;
  said = lv;
  idle = 0;
  tone(d > 0 ? 620 : 500, 0.12, 'sine', 0.08, d > 0 ? 760 : 420);
  n += d;
  turn = 0;
  if (n < deck.length) return tellCard(deck[n]);
  // картки скінчилися: вікторина з шести запитань
  phase = 'quiz';
  deck = shuffled(deck).slice(0, 6);
  n = 0;
  tune([523, 659, 784], 0.1);
  deal();
  asks();
}
const asks = () => (tell(question()), say(question(), true));
function choose(i) {
  if (i < 0 || hit || gone.includes(i)) return;
  idle = 0;
  if (i != right()) {
    misses++;
    slips++;
    gone.push(i);
    shake = { i, t: 0.5 };
    tone(230, 0.18, 'sine', 0.08, 180);
    // помилка теж учить: називаємо, що на картці
    const t = tr(`Це ${full(four[i])}. ${question()}`, `This is ${full(four[i])}. ${question()}`);
    tell(t);
    return say(t, true);
  }
  hit = 0.001;
  tune([659, 880], 0.1);
  burst(spots[i].x, spots[i].y, 14, ['#ffd23f', '#ff6f91', '#6fb6ff']);
  tellCard(deck[n]);
}
function play(dt) {
  hears = reads();
  turn = Math.min(1, turn + dt * 4);
  if (said != lv) ((said = lv), phase == 'learn' ? tellCard(deck[n]) : asks());
  if (shake && (shake.t -= dt) < 0) shake = null;
  if (!hit || (hit += dt * 0.9) < 1) return;
  if (n == deck.length - 1) return win();
  n++;
  turn = 0;
  deal();
  asks();
}
const paper = (x, y, w, h, fill, line) =>
  P(
    `M${x - w / 2 + 18} ${y - h / 2} h${w - 36} q18 0 18 18 v${h - 36} q0 18 -18 18 h${36 - w} q-18 0 -18 -18 v${36 - h} q0 -18 18 -18Z`,
    fill,
    line,
    4,
  );
function text(t, x, y, size, max, c = INK) {
  g.font = `800 ${size}px "Shantell Sans",system-ui,sans-serif`;
  const w = g.measureText(t).width;
  if (w > max) g.font = `800 ${(size * max) / w}px "Shantell Sans",system-ui,sans-serif`;
  g.fillStyle = c;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(t, x, y);
}
const speaker = (p) => {
  E(p.x, p.y, p.r, p.r, '#6fb6ff');
  at(
    p.x,
    p.y,
    p.r / 32,
    () => (P('M-16 -6 H-8 L2 -15 V15 L-8 6 H-16Z', '#fff'), P('M9 -7 Q14 0 9 7 M15 -12 Q23 0 15 12', null, '#fff', 4)),
  );
};
const arrow = (d) => () => P(`M${-14 * d} -22 L${14 * d} 0 L${-14 * d} 22`, null, INK, 9);
function scene() {
  g.fillStyle = mode == 'title' ? '#fff0c9' : LEVELS[lv].bg;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) E((W * ((i * 37) % 100)) / 100, (H * ((i * 61 + 13) % 100)) / 100, 34 * U, 34 * U, '#ffffff55');
  if (mode == 'title') return fan([16]);
  const total = deck.length;
  for (let i = 0; i < total; i++)
    E(
      W / 2 + (i - (total - 1) / 2) * 17 * U,
      32 * U,
      6 * U,
      6 * U,
      i < n || (i == n && (phase == 'learn' || hit)) || mode == 'joy' ? '#ff8a3d' : '#0002',
    );
  if (phase == 'learn') {
    const c = deck[n],
      k = 0.85 + turn * 0.15,
      b = book,
      name = big(word(c));
    at(b.x, b.y, k, () => {
      paper(0, 6, b.w, b.h, '#0002');
      paper(0, 0, b.w, b.h, '#fff');
      const room = Math.min(b.w, b.h * 0.78);
      at(0, -b.h * 0.1, (room / 112) * (calm ? 1 : 1 + Math.sin(T * 2) * 0.012), c[2]);
      text(name, 0, b.h * 0.39, Math.min(44 * U, b.h * 0.13), b.w - (hears ? 140 : 28) * U);
    });
    if (hears) speaker(ear);
    spots.forEach((p, i) => (i || n) && button(p, i == 1 && idle > 5, arrow(i ? 1 : -1)));
    if (mode == 'play' && idle > 5) at(spots[1].x + 8, spots[1].y + spots[1].r * 0.4, spots[1].r / 60, hand);
    return;
  }
  const q = question(),
    qy = (W > H ? 50 : 86) * U,
    size = 34 * U;
  text(q, W / 2 - (hears ? 26 * U : 0), qy + (W > H ? 4 * U : 0), size, W - (W > H ? 320 : hears ? 110 : 40) * U);
  if (hears) {
    ear.x = W / 2 - 26 * U + g.measureText(q).width / 2 + 38 * U;
    ear.y = qy;
    speaker(ear);
  }
  const help = mode == 'play' && !hit && (misses > 1 || idle > 8);
  spots.forEach((p, i) => {
    const mine = i == right(),
      out = gone.includes(i),
      dx = shake?.i == i && !calm ? Math.sin(shake.t * 40) * 8 : 0,
      k = (0.85 + turn * 0.15) * (mine && hit ? 1.06 : 1);
    g.globalAlpha = out || (hit && !mine) ? 0.45 : 1;
    at(p.x + dx, p.y, k, () => {
      paper(0, 5, p.r * 1.94, p.r * 1.94, '#0002');
      paper(0, 0, p.r * 1.94, p.r * 1.94, '#fff', (mine && hit) || (mine && help) ? '#ffb52e' : null);
      at(0, out || (mine && hit) ? -p.r * 0.13 : 0, p.r / (out || (mine && hit) ? 68 : 58), four[i][2]);
      if (out || (mine && hit)) text(big(word(four[i])), 0, p.r * 0.78, p.r * 0.24, p.r * 1.8);
    });
    g.globalAlpha = 1;
  });
  if (help) at(spots[right()].x + 10, spots[right()].y + spots[right()].r * 0.5, spots[right()].r / 90, hand);
}
const portrait = (i, done) => {
  const c = SETS[LEVELS[i].set] || [SETS.animals[4], SETS.bugs[2], SETS.transport[6]];
  [c[1], c[2], c[0]].forEach((q, j) => {
    const x = 150 + [-82, 82, 0][j];
    at(
      x,
      104 + (j < 2 ? 8 : 0),
      j < 2 ? 0.86 : 1.06,
      () => (paper(0, 0, 128, 150, '#fff', done ? '#ffb52e' : '#d9cdb4'), at(0, 0, 1.05, q[2])),
      [-0.1, 0.1, 0][j],
    );
  });
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  if (hears && Math.hypot(e.clientX - ear.x, e.clientY - ear.y) < ear.r * 1.15) return ((idle = 0), aloudNow());
  if (phase == 'quiz')
    return choose(spots.findIndex((p) => Math.max(Math.abs(p.x - e.clientX), Math.abs(p.y - e.clientY)) < p.r));
  const i = near(spots, e);
  if (i >= 0) return flip(i ? 1 : -1);
  if (Math.abs(e.clientX - book.x) < book.w / 2 && Math.abs(e.clientY - book.y) < book.h / 2) flip(1);
});
keys(() => (phase == 'learn' ? flip(1) : choose(right())));
addEventListener('keydown', (e) => {
  if (mode != 'play' || e.target != cv) return;
  if (phase == 'learn' && /^Arrow(Left|Right)$/.test(e.key)) flip(e.key == 'ArrowRight' ? 1 : -1);
  if (phase == 'quiz' && four[e.key - 1]) choose(e.key - 1);
});
titled('Картки', 'Picture Cards');
cv.setAttribute(
  'aria-label',
  tr(
    'Картки. Стрілки гортають, у вікторині клавіші 1–4 вибирають картинку.',
    'Cards. Arrow keys turn them; in the quiz keys 1–4 choose a picture.',
  ),
);
levels('cards');
