/* День Бульки: єнотка Булька вночі не спала й усе переплутала. Частини доби, що за чим іде, цілі години на годиннику.
   Перебіг запитання у shared/choice.js; стрілку ще й ставлять пальцем */
const REST = ['Булька вже спить, бо ніч', 'Bubbles is asleep, it is night'];
// k: що питаємо (when: коли це буває, next: що буде потім, find: знайди годину, set: постав годину); n: скільки відповідей; h: години
const LEVELS = [
  {
    k: ['when'],
    of: [1, 3],
    n: 2,
    name: ['День чи ніч?', 'Day or night?'],
    ask: [
      'Булька всю ніч дивилася на зірки й тепер усе плутає. Підкажи їй, коли що буває!',
      'Bubbles watched the stars all night and now she mixes everything up. Tell her when things happen!',
    ],
    end: [
      'Удень сонечко, уночі місяць. Булька записала це собі на лапку.',
      'Sun by day, moon by night. Bubbles wrote it on her paw.',
    ],
  },
  {
    k: ['when'],
    of: [0, 1, 2, 3],
    n: 3,
    name: ['Ранок і вечір', 'Morning and evening'],
    ask: [
      'Булька почистила зуби перед обідом і пообідала перед сном! Допоможи їй.',
      'Bubbles had her lunch right before bed! Help her.',
    ],
    end: ['Тепер каша вранці, а казка ввечері.', 'Now it is porridge in the morning and a story in the evening.'],
  },
  {
    k: ['next'],
    n: 3,
    name: ['Що буде потім?', 'What comes next?'],
    ask: [
      'Ранок, день, вечір, ніч ходять по колу, як карусель. Що їде наступним?',
      'Morning, day, evening and night go round like a carousel. Who comes next?',
    ],
    end: ['А після ночі знову ранок!', 'And after the night comes the morning again!'],
  },
  {
    k: ['find'],
    h: [1, 2, 3, 4, 5, 6],
    n: 2,
    name: ['Годинник на стіні', 'The clock on the wall'],
    ask: [
      'Коротка стрілка показує годину. Подивись, на яку цифру вона дивиться!',
      'The short hand shows the hour. See which number it points to!',
    ],
    end: ['Булька каже, що в годинника гарні вуса.', 'Bubbles says the clock has a lovely moustache.'],
  },
  {
    k: ['find'],
    h: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    n: 3,
    name: ['Крамниця годинників', 'The clock shop'],
    ask: [
      'Тік-так, тік-так! У крамниці всі годинники різні. Знайди потрібний!',
      'Tick-tock! Every clock in the shop is different. Find the right one!',
    ],
    end: ['Зозуля визирнула й сказала: «Ку-ку, правильно!»', 'The cuckoo peeped out and said: “Cuckoo, correct!”'],
  },
  {
    k: ['set'],
    h: [1, 2, 3, 4, 5, 6],
    name: ['Годинник зупинився', 'The clock has stopped'],
    ask: [
      'Годинник заснув! Поверни коротку стрілку пальчиком на потрібну цифру.',
      'The clock fell asleep! Turn the short hand to the right number with your finger.',
    ],
    end: ['Дзелень! Годинник прокинувся й потягнувся стрілками.', 'Ding! The clock woke up and stretched its hands.'],
  },
  {
    k: ['set'],
    h: [7, 8, 9, 10, 11, 12],
    name: ['Коли в гості?', 'When is the visit?'],
    ask: [
      'Друзі прийдуть у гості, але коли? Став годинник так, як просить Булька!',
      'Friends are coming to visit, but when? Set the clock the way Bubbles asks!',
    ],
    end: ['Усі прийшли вчасно, навіть равлик. Він вийшов учора.', 'Everyone came on time, even the snail. He left yesterday.'],
  },
  {
    k: ['when', 'next', 'find', 'set'],
    of: [0, 1, 2, 3],
    h: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    n: 4,
    name: ['Цілий день разом', 'A whole day together'],
    ask: [
      'Від ранку до ночі, з годинником і без нього. Ти вже все вмієш!',
      'From morning to night, with a clock and without. You can do it all!',
    ],
    end: ['Булька лягла вчасно. Перший раз у житті!', 'Bubbles went to bed on time. For the first time ever!'],
  },
];
LEVELS.endless = (n) => ({
  k: n < 2 ? ['when', 'next'] : ['when', 'next', 'find', 'set'],
  of: [0, 1, 2, 3],
  h: Array.from({ length: Math.min(12, 4 + n * 2) }, (_, i) => i + 1),
  n: Math.min(4, 2 + (n >> 1)),
  name: ['День без кінця', 'The Endless Day'],
  ask: ['Відповідай Бульці, скільки хочеш!', 'Answer Bubbles as long as you like!'],
});
const PARTS = [
  { word: ['Ранок.', 'Morning.'], now: ['Зараз ранок.', 'It is morning.'], sky: ['#ffd9b8', '#fff1c9'] },
  { word: ['День.', 'Day.'], now: ['Зараз день.', 'It is daytime.'], sky: ['#a9def8', '#def4ff'] },
  { word: ['Вечір.', 'Evening.'], now: ['Зараз вечір.', 'It is evening.'], sky: ['#8f7fc4', '#ffb48a'] },
  { word: ['Ніч.', 'Night.'], now: ['Зараз ніч.', 'It is night.'], sky: ['#26305f', '#4a5796'] },
];
// t: частина доби; pic: [тема, назва] у shared/pics.js
const DOES = [
  { t: 0, pic: ['birds', 'rooster'], say: ['Півник усіх будить.', 'The rooster wakes everybody up.'] },
  { t: 0, pic: ['home', 'clock'], say: ['Дзвонить будильник, час прокидатися.', 'The alarm rings, time to wake up.'] },
  { t: 0, pic: ['home', 'cup'], say: ['Булька прокинулась і снідає.', 'Bubbles has woken up and is having breakfast.'] },
  { t: 1, pic: ['toys', 'kite'], say: ['Сонце високо, Булька запускає змія.', 'The sun is high and Bubbles is flying a kite.'] },
  { t: 1, pic: ['garden', 'tomato'], say: ['Булька обідає.', 'Bubbles is having lunch.'] },
  {
    t: 1,
    pic: ['food', 'ice cream'],
    say: ['Сонце високо, жарко. Булька їсть морозиво.', 'The sun is high and it is hot. Bubbles is eating ice cream.'],
  },
  { t: 2, pic: ['food', 'cheese'], say: ['Сонце сідає, Булька вечеряє.', 'The sun is setting and Bubbles is having supper.'] },
  { t: 2, pic: ['home', 'book'], say: ['Час слухати казку перед сном.', 'Time for a bedtime story.'] },
  { t: 3, pic: ['nature', 'moon'], say: ['На небі місяць і зірки.', 'The moon and stars are in the sky.'] },
  { t: 3, pic: ['home', 'bed'], say: ['Темно, усі міцно сплять.', 'It is dark and everyone is fast asleep.'] },
  { t: 3, pic: ['birds', 'owl'], say: ['Сова прокинулась, а Булька бачить сон.', 'The owl is awake and Bubbles is dreaming.'] },
];
const UK = 'перша друга третя четверта п’ята шоста сьома восьма дев’ята десята одинадцята дванадцята'.split(' '),
  UK4 = 'першу другу третю четверту п’яту шосту сьому восьму дев’яту десяту одинадцяту дванадцяту'.split(' '), // кого? що?
  EN = 'one two three four five six seven eight nine ten eleven twelve'.split(' '),
  hour = (h) => [`${UK[h - 1][0].toUpperCase() + UK[h - 1].slice(1)} година.`, `It is ${EN[h - 1]} o’clock.`];
let turn = 0, // котру годину показує великий годинник, поки її ставлять; між цифрами дріб
  hold = false;
function deal(L, r) {
  const k = L.k[r % L.k.length],
    n = L.n && Math.min(4, amount(L.n));
  if (k == 'when') {
    const does = any(DOES.filter((d) => L.of.includes(d.t))),
      of = [...new Set([does.t, ...shuffled(L.of)])].slice(0, n).sort();
    return {
      k,
      does,
      picks: of.map(part),
      right: of.indexOf(does.t),
      done: PARTS[does.t].word,
      say: does.say.map((s, i) => s + [' Коли це?', ' When is it?'][i]),
    };
  }
  if (k == 'next') {
    const now = (Math.random() * 4) | 0,
      next = (now + 1) % 4,
      of = [next, ...shuffled([0, 1, 2, 3].filter((x) => x != next))].slice(0, Math.min(n, 3)).sort();
    return {
      k,
      now,
      picks: of.map(part),
      right: of.indexOf(next),
      done: PARTS[next].word,
      say: PARTS[now].now.map((s, i) => s + [' Що буде потім?', ' What comes next?'][i]),
    };
  }
  const h = any(L.h);
  if (k == 'set') {
    turn = any(L.h.filter((x) => x != h));
    hold = false;
    return { k, h, picks: [], done: hour(h), say: [`Постав ${UK4[h - 1]} годину.`, `Set the clock to ${EN[h - 1]} o’clock.`] };
  }
  const of = shuffled([h, ...shuffled(L.h.filter((x) => x != h)).slice(0, n - 1)]);
  return {
    k,
    h,
    picks: of.map((x) => ({ draw: () => dial(x), word: hour(x) })),
    right: of.indexOf(h),
    done: hour(h),
    say: [`Знайди ${UK4[h - 1]} годину.`, `Find ${EN[h - 1]} o’clock.`],
  };
}
const part = (t) => ({ word: PARTS[t].word, draw: () => sky(t) });
// кружечок неба: ранкове сонце над обрієм, денне вгорі, вечірнє за обрієм, місяць
function sky(t) {
  g.save();
  g.beginPath();
  g.arc(0, 0, 46, 0, TAU);
  g.clip();
  const q = g.createLinearGradient(0, -46, 0, 46);
  PARTS[t].sky.forEach((c, i) => q.addColorStop(i, c));
  g.fillStyle = q;
  g.fillRect(-46, -46, 92, 92);
  if (t == 3) {
    P('M10 -30 A24 24 0 1 0 22 10 A19 19 0 0 1 10 -30Z', '#fff0bd');
    for (const [x, y] of [
      [-30, -14],
      [26, -26],
      [32, -2],
      [-22, -32],
    ])
      E(x, y, 2.4, 2.4, '#fff8ea');
  } else {
    const y = [12, -12, 18][t],
      c = ['#ffb52e', '#ffd23f', '#ff7a4a'][t];
    if (t < 2) for (let i = 0; i < 12; i++) at(0, y, 1, () => P('M0 -25 V-32', null, c, 4), (i * TAU) / 12);
    E(0, y, 19, 19, c);
  }
  E(0, 58, 64, 34, ['#8fca78', '#7bbf5e', '#5a7d5c', '#2f4a4d'][t]);
  g.restore();
}
// годинник у полі від -50 до 50
function dial(h, lit) {
  E(0, 0, 48, 48, '#7a5bd0');
  E(0, 0, 42, 42, '#fff');
  for (let i = 1; i <= 12; i++) {
    const a = (i * TAU) / 12,
      on = lit == i;
    if (on) E(Math.sin(a) * 33, -Math.cos(a) * 33, 8, 8, '#ffd23f');
    write(i, Math.sin(a) * 33, -Math.cos(a) * 33 + 0.8, 11, INK);
  }
  P('M0 5 V-24', null, '#9aa3b5', 2.6); // довга стрілка: рівно година
  at(0, 0, 1, () => P('M0 5 V-17 M-5 -12 L0 -21 L5 -12', null, '#e5484d', 4.6), (h * TAU) / 12);
  E(0, 0, 4, 4, INK);
}
// яка зараз частина доби за вікном
const outside = () =>
  mode == 'title' ? 0 : Q.k == 'next' ? Q.now : Q.k == 'when' ? (good ? Q.does.t : 1) : Q.h < 6 ? 1 : Q.h < 10 ? 0 : 2;
function scene() {
  const t = outside(),
    q = g.createLinearGradient(0, 0, 0, H);
  PARTS[t].sky.forEach((c, i) => q.addColorStop(i * 0.7, c));
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
  if (t == 3) for (let i = 0; i < 24; i++) E((i * 97) % W, (i * 61) % (H * 0.5), 1.8, 1.8, '#fff8ea');
  const y = mode == 'title' ? H * 0.6 : pal.y - 20 * U;
  E(W * 0.2, y + H * 0.2, W * 0.8, H * 0.24, t == 3 ? '#38575a' : '#a4d68c');
  E(W * 0.9, y + H * 0.24, W * 0.8, H * 0.26, t == 3 ? '#2f4a4d' : '#8fca78');
  g.fillRect(0, y + H * 0.24, W, H);
  if (mode == 'title') {
    const s = Math.min(W / 420, TH / 760);
    at(W / 2 - 84 * s, TH * 0.6, s * 0.86, () => beast('raccoon', 0, true));
    return at(W / 2 + 92 * s, TH * 0.44, s * 1.5, () => dial(calm ? 7 : T * 0.6));
  }
  const glad = mode == 'joy' || good ? 1 : 0;
  at(pal.x, pal.y, pal.s, () => beast('raccoon', glad, true));
  const b = board;
  if (Q.k == 'set') {
    at(b.x, b.y, b.r / 48, () => dial(turn, misses ? Q.h : 0));
    if (hinted()) {
      const a = (Q.h * TAU) / 12;
      at(b.x + Math.sin(a) * b.r * 0.7, b.y - Math.cos(a) * b.r * 0.7 + 11 * U, U, hand);
    }
    // цифра поруч: хто не розчув, подивиться
    E(pal.x, pal.y - 390 * pal.s, 34 * U, 34 * U, '#fff8ea');
    write(Q.h, pal.x, pal.y - 390 * pal.s + 2, 36 * U);
  } else {
    sheet(b);
    if (Q.k == 'when') at(b.x, b.y, b.r / 62, () => put(...Q.does.pic, 0, 0, 1));
    if (Q.k == 'find') write(Q.h, b.x, b.y + b.r * 0.08, b.r * 1.2);
    if (Q.k == 'next') {
      at(b.x - b.r * 0.48, b.y, b.r / 132, () => sky(Q.now));
      at(b.x, b.y, b.r / 100, () => P('M-9 -12 L7 0 L-9 12', null, '#b8430f', 8));
      if (good) at(b.x + b.r * 0.48, b.y, b.r / 132, () => sky((Q.now + 1) % 4));
      else write('?', b.x + b.r * 0.48, b.y, b.r * 0.7);
    }
  }
  answers();
  dots();
}
/* ---------- стрілка під пальцем ---------- */
const grabs = (e) =>
  mode == 'play' && Q.k == 'set' && !good && Math.hypot(e.clientX - board.x, e.clientY - board.y) < board.r * 1.15;
function aim(e) {
  const was = Math.round(turn);
  turn = ((Math.atan2(e.clientX - board.x, board.y - e.clientY) / TAU) * 12 + 12) % 12;
  if (Math.round(turn) != was) tone(700, 0.04, 'square', 0.03);
  idle = 0;
}
function letGo() {
  if (!hold) return;
  hold = false;
  turn = Math.round(turn) || 12;
  if (mode != 'play') return;
  if (turn == Q.h) yes(board.x, board.y);
  else no(tr(...hour(turn)));
}
cv.addEventListener('pointerdown', (e) => {
  if (!grabs(e)) return;
  hold = true;
  aim(e);
});
addEventListener('pointermove', (e) => hold && mode == 'play' && aim(e));
addEventListener('pointerup', letGo);
addEventListener('pointercancel', letGo);
keys(() => {
  if (Q.k != 'set') return choose(Q.right);
  if (good) return;
  turn = Q.h;
  yes(board.x, board.y);
});
addEventListener('keydown', (e) => {
  if (mode != 'play' || Q.k != 'set' || good || !/^Arrow(Left|Right)$/.test(e.key)) return;
  turn = ((turn + (e.key == 'ArrowRight' ? 0 : 10)) % 12) + 1;
  tell(tr(...hour(turn)));
  if (turn == Q.h) yes(board.x, board.y);
});
const portrait = (i, done) => {
  at(92, 192, 0.54, () => beast('raccoon', done ? 0.01 : 0, true));
  const { k, of, h } = LEVELS[i];
  at(214, 104, 1.4, () => (h ? dial(done ? 12 : h[2]) : sky(done ? 1 : of ? of.at(-1) : 2)));
};
titled('День Бульки', 'Bubbles’ Day');
cv.setAttribute(
  'aria-label',
  tr(
    'День Бульки. Клавіші 1–4 дають відповідь, стрілки вліво і вправо крутять годинник, пробіл підказує.',
    'Bubbles’ Day. Keys 1 to 4 answer, the left and right arrows turn the clock, Space helps.',
  ),
);
levels('clock');
