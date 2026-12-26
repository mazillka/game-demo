/* Вушка на маківці: зайчик Слухайко вчиться слухати. Хто як каже, де гучніше, де вище, які слова починаються однаково.
   Перебіг запитання у shared/choice.js. Те, що грає, ще й видно: барабан підстрибує, від дзвіночка йдуть хвилі */
const REST = ['Вушка втомилися й відпочивають', 'The ears are tired and resting'];
// k: що питаємо (who: хто так каже, loud: гучніше, high: вище, first: починається так само); n: скільки відповідей
const LEVELS = [
  {
    k: ['who'],
    n: 2,
    name: ['Хто це каже?', 'Who says that?'],
    ask: [
      'Зайчик Слухайко сховався в траві. Чути всіх, а не видно нікого! Хто ж це каже?',
      'Harken the hare is hiding in the grass. He can hear everyone but see no one! Who is it?',
    ],
    end: ['Корова здивувалася: трава з вухами!', 'The cow was surprised: grass with ears!'],
  },
  {
    k: ['who'],
    n: 4,
    name: ['Гамір на подвір’ї', 'Noise in the yard'],
    ask: ['На подвір’ї всі говорять разом. Слухай уважно!', 'In the yard everybody talks at once. Listen carefully!'],
    end: ['Тихо стало лише тоді, коли всі почали їсти.', 'It only went quiet when everyone started to eat.'],
  },
  {
    k: ['loud'],
    n: 2,
    name: ['Гучний барабан', 'The loud drum'],
    ask: [
      'Один барабан гучний, а другий шепоче. Послухай обидва!',
      'One drum is loud and the other one whispers. Listen to both!',
    ],
    end: ['Бум! Зайчик аж підстрибнув і засміявся.', 'Boom! The hare jumped and laughed.'],
  },
  {
    k: ['high'],
    n: 2,
    name: ['Тоненький дзвіночок', 'The tiny bell'],
    ask: [
      'Малі дзвіночки співають тоненько, а великі низько. Послухай!',
      'Small bells sing high and big bells sing low. Listen!',
    ],
    end: ['Дзень! Метелик прилетів послухати концерт.', 'Ding! A butterfly flew in for the concert.'],
  },
  {
    k: ['first'],
    n: 2,
    name: ['Слова-друзі', 'Friendly words'],
    ask: [
      'Деякі слова починаються однаково. Послухай, з чого починається слово, і знайди йому друга!',
      'Some words begin the same way. Listen to how the word starts and find it a friend!',
    ],
    end: ['Слова взялися за руки й пішли гуляти.', 'The words held hands and went for a walk.'],
  },
  {
    k: ['loud', 'high'],
    n: 3,
    name: ['Три музиканти', 'Three musicians'],
    ask: ['Тепер грають троє! Нашорош вушка.', 'Now three are playing! Prick up your ears.'],
    end: ['Зайчик плескав вухами замість лап.', 'The hare clapped with his ears instead of his paws.'],
  },
  {
    k: ['first'],
    n: 3,
    name: ['Знайди пару слову', 'Find the word a match'],
    ask: [
      'Слів стало більше. Кажи їх уголос, так легше почути початок!',
      'There are more words now. Say them aloud, it helps you hear the start!',
    ],
    end: ['Тепер Слухайко чує, з чого починається навіть сон.', 'Now Harken can hear how even a dream begins.'],
  },
  {
    k: ['who', 'loud', 'first', 'high'],
    n: 4,
    name: ['Великий концерт', 'The grand concert'],
    ask: ['Звірі, барабани, дзвіночки й слова! Твої вушка готові?', 'Animals, drums, bells and words! Are your ears ready?'],
    end: ['Наприкінці всі слухали тишу. Вона теж гарна.', 'At the end everyone listened to the silence. It is lovely too.'],
  },
];
LEVELS.endless = (n) => ({
  k: shuffled(['who', 'loud', 'first', 'high']),
  n: Math.min(4, 2 + (n >> 1)),
  name: ['Вушка без кінця', 'Endless Ears'],
  ask: ['Слухай і відповідай, скільки хочеш!', 'Listen and answer as long as you like!'],
});
const { digits, colours, ...THINGS } = SETS,
  ALL = Object.values(THINGS).flat(),
  found = (en) => ALL.find((c) => c[1] == en),
  capital = (s) => s[0].toUpperCase() + s.slice(1) + '.',
  pictured = (c) => ({ word: [capital(c[0]), capital(c[1])], draw: c[2] });
const SAYS = {
  cow: ['му-у', 'moo'],
  cat: ['няв-няв', 'meow'],
  dog: ['гав-гав', 'woof'],
  pig: ['хрю-хрю', 'oink'],
  sheep: ['бе-е', 'baa'],
  duck: ['кря-кря', 'quack'],
  frog: ['ква-ква', 'ribbit'],
  rooster: ['кукуріку', 'cock-a-doodle-doo'],
  mouse: ['пі-пі', 'squeak'],
  horse: ['іго-го', 'neigh'],
};
/* Слова, до яких шукаємо пару. Слово й відповідь мають починатися однаково не лише на письмі, а й на слух,
   тож слова з Ю, Я, Є, Ї, Дз чи з англійськими Ch, Sh, Th сюди не беремо */
const KEYS = tr(
    ['cat', 'mouse', 'dog', 'lion', 'parrot', 'fish', 'frog', 'banana', 'cup', 'hat', 'tiger', 'sheep', 'hare', 'tree'],
    ['bear', 'dog', 'fox', 'mouse', 'pig', 'sun', 'tiger', 'lion', 'hat', 'rocket'],
  ),
  same = (c) => tr(c[0], c[1])[0].toLowerCase(),
  clear = ALL.filter((c) => !tr(/^(дз|дж|[єїюя])| /, /^(ch|sh|th|[aeioucgkqx])| /i).test(tr(c[0], c[1])));
function deal(L, r) {
  const k = L.k[r % L.k.length],
    n = Math.min(4, amount(L.n));
  if (k == 'who') {
    const of = shuffled(Object.keys(SAYS)).slice(0, n),
      right = (Math.random() * n) | 0,
      [uk, en] = SAYS[of[right]];
    return {
      k,
      text: SAYS[of[right]],
      picks: of.map((a) => pictured(found(a))),
      right,
      done: pictured(found(of[right])).word,
      say: [`Хто каже «${uk}»?`, `Who says “${en}”?`],
    };
  }
  if (k == 'first') {
    const key = found(any(KEYS)),
      right = any(clear.filter((c) => c != key && same(c) == same(key))),
      of = shuffled([right, ...shuffled(clear.filter((c) => same(c) != same(key))).slice(0, n - 1)]);
    return {
      k,
      key,
      picks: of.map(pictured),
      right: of.indexOf(right),
      done: pictured(right).word,
      say: [`Що починається так само, як ${key[0]}?`, `What begins like ${key[1]}?`],
    };
  }
  // музиканти грають по черзі, а тоді питаємо
  const m = Math.min(3, n),
    right = (Math.random() * m) | 0,
    notes = shuffled(k == 'high' ? [330, 494] : [0.03, 0.07]).slice(0, m - 1),
    v = Array.from({ length: m }, (_, i) => (i == right ? (k == 'high' ? 880 : 0.3) : notes.pop()));
  return {
    k,
    v,
    right,
    before: FROM + m * EACH,
    sound: (was, now) => v.forEach((x, i) => was < FROM + i * EACH && now >= FROM + i * EACH && beat(k, x)),
    picks: v.map((x) => ({ draw: (i) => (k == 'high' ? bell(x, ring(i)) : drum(x, ring(i))) })),
    say:
      k == 'high'
        ? ['Який дзвіночок співає тоненько?', 'Which bell sings high?']
        : ['Який барабан гучний?', 'Which drum is loud?'],
  };
}
const FROM = 2.2, // спершу запитання, потім звуки
  EACH = 0.9;
function beat(k, x) {
  if (k == 'high') return tone(x, 0.7, 'sine', 0.2);
  tone(240, 0.22, 'triangle', x, 130);
  tone(520, 0.05, 'square', x * 0.3, 200);
}
// від 1 до 0: i-й музикант щойно заграв
const ring = (i) => {
  const p = t0 - FROM - i * EACH;
  return p > 0 && p < 0.7 ? 1 - p / 0.7 : 0;
};
// хвилі звуку: що гучніше, то ширші; видно й тоді, коли звук вимкнено
const waves = (p, big) => {
  if (p)
    for (const s of [-1, 1])
      for (let j = 0; j < big; j++) P(`M${s * (36 + j * 8)} -14 q${s * 9} 14 0 28`, null, '#b8430f', 4 * p + 1);
};
const drum = (x, p) => {
  at(0, calm ? 0 : -p * 40 * x, 1, () => put('toys', 'drum', 0, 0, 0.72));
  waves(p, x > 0.2 ? 3 : 1);
};
const bell = (x, p) => {
  at(
    0,
    -22,
    x > 800 ? 0.62 : x > 400 ? 0.8 : 0.98,
    () => {
      P('M-28 44 Q-20 36 -20 16 Q-18 -8 0 -8 Q18 -8 20 16 Q20 36 28 44Z', '#ffc62b', INK, 4);
      E(0, 50, 7, 7, '#b9764a');
    },
    calm ? 0 : Math.sin(p * 20) * 0.25 * p,
  );
  waves(p, 1);
};
function scene() {
  g.fillStyle = '#cdeedd';
  g.fillRect(0, 0, W, H);
  E(W * 0.84, H * 0.14, 38 * U, 38 * U, '#ffe28a');
  const y = mode == 'title' ? H * 0.6 : pal.y - 24 * U;
  E(W * 0.2, y + H * 0.2, W * 0.8, H * 0.24, '#a4d68c');
  E(W * 0.9, y + H * 0.24, W * 0.8, H * 0.26, '#8fca78');
  g.fillRect(0, y + H * 0.24, W, H);
  if (mode == 'title') {
    const s = Math.min(W / 420, TH / 760);
    at(W / 2, TH * 0.6, s * 0.9, () => beast('hare', 0, true));
    at(W / 2 - 140 * s, TH * 0.55, s * 1.1, () => put('toys', 'drum', 0, 0, 1));
    return at(W / 2 + 140 * s, TH * 0.53, s * 1.2, () => bell(500, 0));
  }
  at(pal.x, pal.y, pal.s, () => beast('hare', mode == 'joy' || good ? 1 : 0, true));
  if (Q.k == 'first') {
    sheet(board);
    at(board.x, board.y, board.r / 62, Q.key[2]);
  }
  if (Q.k == 'who') {
    const s = `«${tr(...Q.text)}»`;
    sheet(board);
    write(s, board.x, board.y + board.r * 0.4, Math.min(board.r * 0.5, (board.r * 2.5) / s.length));
    // динамік: торкнись, і почуєш ще раз
    at(board.x, board.y - board.r * 0.3, board.r / 40, () => {
      P('M-14 -5 V5 H-8 L1 13 V-13 L-8 -5Z', INK);
      P('M7 -6 Q12 0 7 6 M12 -11 Q21 0 12 11', null, INK, 3);
    });
  }
  answers();
  dots();
}
const portrait = (i, done) => {
  const k = LEVELS[i].k.at(-1);
  at(92, 192, 0.5, () => beast('hare', done ? 0.01 : 0, true));
  at(214, 116, 1.35, () =>
    k == 'loud'
      ? drum(0.3, 0)
      : k == 'high'
        ? bell(500, 0)
        : k == 'who'
          ? put('zoo', i ? 'dog' : 'cow', 0, 0, 1)
          : put('home', 'book', 0, 0, 1),
  );
};
keys(() => choose(Q.right));
titled('Вушка на маківці', 'Listening Ears');
cv.setAttribute(
  'aria-label',
  tr('Вушка на маківці. Клавіші 1–4 дають відповідь, пробіл підказує.', 'Listening Ears. Keys 1 to 4 answer, Space helps.'),
);
levels('ears');
