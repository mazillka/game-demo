/* Жаб’ячий хор: жабки співають мелодію, дитина повторює. Помилка лише повторює мелодію; після двох підказуємо. */
const REST = ['Жабки хочуть спати', 'The frogs are sleepy'];
const LEVELS = [
  {
    n: 3,
    song: '012',
    name: ['Перша проба', 'First rehearsal'],
    ask: [
      'Диригент Дзизь збирає хор. Послухай жабок, а тоді торкайся їх у тому самому порядку!',
      'Buzz the conductor is starting a choir. Listen to the frogs, then tap them in the same order!',
    ],
    end: ['Дзизь аж окуляри протер: оце так голоси!', 'Buzz had to wipe his glasses: what voices!'],
  },
  {
    n: 3,
    song: '0201',
    name: ['Пісня для равлика', 'A song for the snail'],
    ask: [
      'Равлик повзе на концерт із самого ранку. Заспівайте, щоб він не заблукав!',
      'The snail has been crawling to the concert since morning. Sing so he does not get lost!',
    ],
    end: ['Равлик доповз на саме «браво»!', 'The snail arrived just in time to shout bravo!'],
  },
  {
    n: 4,
    song: '0123',
    name: ['Нова співачка', 'A new singer'],
    ask: [
      'До хору прийшла четверта жабка. Вона трохи соромиться. Підтримаймо її піснею!',
      'A fourth frog has joined the choir. She is a little shy. Let’s cheer her on with a song!',
    ],
    end: ['Тепер її не спинити: співає навіть уві сні.', 'Now there is no stopping her: she sings even in her sleep.'],
  },
  {
    n: 4,
    song: '3120',
    name: ['Дощик, капай', 'Rain, please fall'],
    ask: [
      'Ставок обмілів. Жаби знають: гарна пісня кличе дощ. Співаймо!',
      'The pond is getting shallow. Frogs know that a good song calls the rain. Let’s sing!',
    ],
    end: ['Кап, кап, хлюп! Ставок знову повний.', 'Drip, drip, splash! The pond is full again.'],
  },
  {
    n: 4,
    song: '02132',
    name: ['День народження качура', 'The drake’s birthday'],
    ask: [
      'Качурові Тюпі сьогодні п’ять років. Подаруймо йому пісню з п’яти нот!',
      'Waddle the drake is five today. Let’s give him a song of five notes!',
    ],
    end: ['Тюпа танцював так, що хвилі пішли.', 'Waddle danced so hard he made waves.'],
  },
  {
    n: 5,
    song: '01234',
    name: ['Драбинка до місяця', 'A ladder to the moon'],
    ask: [
      'Ноти стають щаблями, один вище за другий. Доспіваймо до самого місяця!',
      'Notes turn into steps, each higher than the last. Let’s sing all the way to the moon!',
    ],
    end: ['Місяць усміхнувся й підморгнув хору.', 'The moon smiled and winked at the choir.'],
  },
  {
    n: 5,
    song: '40213',
    name: ['Луна з лісу', 'Echo from the forest'],
    ask: [
      'Хтось у лісі повторює кожну нашу пісню. Заспіваймо щось хитріше!',
      'Somebody in the forest repeats every song we sing. Let’s try something trickier!',
    ],
    end: ['То була луна! Її теж узяли до хору.', 'It was an echo! She joined the choir too.'],
  },
  {
    n: 5,
    song: '021432',
    name: ['Великий концерт', 'The big concert'],
    ask: [
      'Увесь ставок зібрався. Шість нот, п’ять жабок і одна зірка: ти!',
      'The whole pond has gathered. Six notes, five frogs and one star: you!',
    ],
    end: ['Оплески не вщухали до ранку. Ква-а-аво!', 'The clapping went on until morning. Cro-o-oak!'],
  },
];
const NOTE = [262, 330, 392, 440, 523],
  SKIN = ['#4fa35b', '#e8a33a', '#5aa6e0', '#e87fa0', '#a583dc'],
  DARK = ['#3a8347', '#c4821f', '#3f86bf', '#c65f82', '#8460bf'];
// прикраси, щоб жабок можна було розрізнити й без кольору
const HAT = [
  () => (P('M0 0 Q-4 -30 22 -36 Q26 -8 0 0Z', '#8fd18a'), P('M0 0 L14 -24', null, '#3a8347', 3)),
  () => (P('M-22 0 L0 -40 L22 0Z', '#6f63c9'), E(0, -40, 8, 8, '#ffd23f')),
  () => {
    for (let i = 0; i < 5; i++) E(Math.cos((i * TAU) / 5) * 11, -14 + Math.sin((i * TAU) / 5) * 11, 8, 8, '#fff8ea');
    E(0, -14, 7, 7, '#ffd23f');
  },
  () => (P('M0 -10 L-24 -24 L-24 4Z M0 -10 L24 -24 L24 4Z', '#ef4b45'), E(0, -10, 7, 7, '#ffd23f')),
  () => P('M-22 0 L-22 -26 L-10 -14 L0 -32 L10 -14 L22 -26 L22 0Z', '#ffd23f'),
];
// жабка сидить у точці 0,0; o: наскільки відкритий рот (0..1)
function frog(i, o = 0) {
  const c = SKIN[i],
    d = DARK[i];
  for (const s of [-1, 1]) {
    E(s * 46, -14, 26, 18, d, s * 0.3);
    E(s * 28, -84, 21, 21, c);
  }
  E(0, -36, 54, 40, c);
  E(0, -26 - o * 4, 36 + o * 10, 24 + o * 10, '#fff3cf');
  for (const s of [-1, 1]) {
    E(s * 28, -86, 14, 14, '#fff');
    if (o > 0.4) P(`M${s * 28 - 9} -85 q9 -9 18 0`, null, INK, 5);
    else eye(s * 28, -85, 8);
    E(s * 24, -2, 16, 8, d);
  }
  if (o > 0.05) (E(0, -56, 15 + o * 6, 5 + o * 15, '#8f2b45'), E(0, -50 + o * 8, 9, 4 + o * 4, '#ff8fa6'));
  else P('M-20 -58 Q0 -44 20 -58', null, INK, 5);
  at(0, -76, 0.95, HAT[i]);
}
frog = sticker(frog, 4.5);
function buzz() {
  for (const s of [-1, 1]) E(-6, -40, 24, 10, '#ffffffaa', s * 0.5 - 1.2 + (calm ? 0 : Math.sin(T * 40) * 0.12));
  E(0, -14, 13, 24, '#6b7086', 0.25);
  P('M-9 -10 L13 -16 M-6 2 L10 -3', null, '#9aa3b5', 5);
  E(8, -44, 14, 13, '#8a8fa3');
  P('M20 -42 L40 -34', null, '#6b7086', 4);
  E(12, -46, 7, 7, '#fff');
  eye(13, -45, 3.4);
  P('M-2 -57 L18 -57 L18 -59 L14 -59 L14 -74 L2 -74 L2 -59 L-2 -59Z', INK);
  at(12, -16, 1, () => P('M0 0 L30 -22', null, '#fff8ea', 4), calm ? 0 : Math.sin(T * 6) * 0.4);
}
buzz = sticker(buzz, 3.5);
let phase = 'listen', // listen: жабки співають, sing: черга дитини
  part = 1, // скільки нот мелодії вже вчимо
  pos = 0,
  wait = 0,
  misses = 0,
  mouth = [0, 0, 0, 0, 0],
  frogs = [],
  S = 1;
LEVELS.endless = (n) => {
  const frogs = Math.min(5, 3 + (n >> 1)),
    notes = [(Math.random() * frogs) | 0];
  // сусідні ноти різні, інакше не видно, скільки разів співала жабка
  while (notes.length < Math.min(6, 3 + (n >> 1))) notes.push((notes.at(-1) + 1 + ((Math.random() * (frogs - 1)) | 0)) % frogs);
  return {
    n: frogs,
    song: notes.join(''),
    name: ['Хор без кінця', 'The Endless Choir'],
    ask: ['Слухай жабок і повторюй, скільки хочеш!', 'Listen to the frogs and repeat as long as you like!'],
  };
};
const song = () => [...LEVELS[lv].song].map(Number);
function start(i) {
  part = Math.max(1, LEVELS[i].song.length - 2);
  misses = 0;
  mouth.fill(0);
  listen(0.7);
}
function listen(after) {
  phase = 'listen';
  pos = 0;
  wait = after;
}
function place() {
  const n = mode == 'title' ? 3 : LEVELS[lv].n,
    wide = W > H;
  S = wide ? Math.min(W / (n * 150), H / 330) : Math.min(W / 330, H / 620);
  const at = wide
    ? Array.from({ length: n }, (_, i) => [(i + 0.5) / n, 0.8 - (i % 2) * 0.08])
    : {
        3: [
          [0.26, 0.56],
          [0.74, 0.56],
          [0.5, 0.82],
        ],
        4: [
          [0.26, 0.55],
          [0.74, 0.55],
          [0.26, 0.82],
          [0.74, 0.82],
        ],
        5: [
          [0.24, 0.5],
          [0.76, 0.5],
          [0.5, 0.67],
          [0.24, 0.85],
          [0.76, 0.85],
        ],
      }[n];
  frogs = at.map(([x, y]) => ({ x: W * x, y: H * y }));
}
const look = () => ({ phase, part, pos, misses, frogs, S, song: song() });
function croak(i) {
  mouth[i] = 1;
  tone(NOTE[i], 0.42, 'triangle', 0.16);
  tone(NOTE[i] / 2, 0.3, 'square', 0.025);
  burst(frogs[i].x, frogs[i].y - 100 * S, 4, [SKIN[i], '#fff8ea']);
}
function play(dt) {
  if (phase != 'listen' || (wait -= dt) > 0) return;
  if (pos < part) {
    croak(song()[pos++]);
    wait = 0.7;
    idle = 0;
    return;
  }
  phase = 'sing';
  pos = 0;
  idle = 0;
  tell(tr('Тепер ти!', 'Your turn!'));
}
function tap(i) {
  if (phase != 'sing') return;
  idle = 0;
  if (i != song()[pos]) {
    misses++;
    slips++;
    mouth[i] = 0.5;
    tone(170, 0.25, 'triangle', 0.1, 130);
    tell(tr('Ква? Послухай ще раз.', 'Croak? Listen again.'));
    return listen(1.1);
  }
  croak(i);
  if (++pos < part) return;
  misses = 0;
  if (part == song().length) return win();
  part++;
  tune([784, 1047], 0.1);
  listen(1.5);
}
const next = () => phase == 'sing' && (misses > 1 || idle > 5) && song()[pos];
function pond() {
  g.fillStyle = '#2b4a6f';
  g.fillRect(0, 0, W, H);
  const up = H * (mode == 'title' && W < H ? 0.27 : 0.13); // на титулі місяць нижче назви
  E(W * 0.8, up, C * 0.8, C * 0.8, '#fff0bd');
  E(W * 0.8 - C * 0.28, up - C * 0.08, C * 0.66, C * 0.66, '#2b4a6f');
  for (let i = 0; i < 16; i++) E((i * 97.3) % W, H * (0.03 + ((i * 37) % 26) / 100), 1.8, 1.8, '#fff8ea');
  const y = H * (W > H ? 0.36 : 0.34);
  E(W * 0.2, y, W * 0.45, H * 0.07, '#24604f');
  E(W * 0.85, y, W * 0.5, H * 0.09, '#2a6d57');
  g.fillStyle = '#3d7fa8';
  g.fillRect(0, y, W, H);
  for (let i = 0; i < 9; i++) {
    const x = (i * 131 + (calm ? 0 : Math.sin(T + i) * 8)) % W,
      Y = y + ((i * 83) % 100) * 0.01 * (H - y);
    P(`M${x | 0} ${Y | 0} q14 -7 28 0`, null, '#6fb0d2', 3);
  }
  for (const [x, h] of [
    [0.03, 150],
    [0.09, 110],
    [0.97, 130],
  ])
    at(W * x, y + 26, Math.max(0.6, S), () => (P(`M0 0 Q6 ${-h / 2} 0 ${-h}`, null, '#5aa15f', 7), E(0, -h, 9, 24, '#8a5a34')));
}
const pad = () => (E(0, 8, 84, 26, '#0002'), E(0, 2, 82, 25, '#6cc268'), P('M0 2 L62 -16 L78 6Z', '#3d7fa8'));
function scene() {
  pond();
  mouth = mouth.map((m) => Math.max(0, m - 0.034));
  if (mode == 'title') {
    const s = Math.min(W / 400, H / 600);
    for (const [i, x, y, z] of [
      [1, -112, -70, 0.95],
      [2, 112, -70, 0.95],
      [0, 0, 10, 1.35],
    ])
      at(W / 2 + x * s, H * 0.64 + y * s, s * z, () => (pad(), frog(i, calm ? 0 : Math.max(0, Math.sin(T * 2.4 + i * 2)))));
    return at(W / 2 + 6 * s, H * 0.33 + (calm ? 0 : Math.sin(T * 2) * 6), s * 1.3, buzz);
  }
  const hint = mode == 'play' ? next() : false,
    n = song().length,
    u = Math.min(1, W / 330) * U;
  // мелодія згори: скільки нот уже вчимо й скільки повторили
  for (let i = 0; i < n; i++) {
    const x = W / 2 + (i - (n - 1) / 2) * 30 * u,
      ok = mode == 'joy' || (phase == 'sing' ? i < pos : false);
    E(x, 34 * u, 11 * u, 11 * u, ok ? '#ffd23f' : i < part ? '#fff8ea' : '#fff8ea44');
  }
  if (mode == 'play' || mode == 'card') {
    const bx = W > H ? W * 0.24 : W * 0.44;
    at(bx, H * (W > H ? 0.34 : 0.27) + (calm ? 0 : Math.sin(T * 2) * 5), S * 1.05, buzz);
    if (phase == 'sing')
      at(bx + 74 * S, H * (W > H ? 0.24 : 0.2), S, () => {
        P('M-26 -20 H42 Q52 -20 52 -10 V12 Q52 22 42 22 H-8 L-26 38 L-22 20 Q-36 18 -36 8 V-10 Q-36 -20 -26 -20Z', '#fff8ea');
        g.fillStyle = INK;
        g.font = '800 24px "Shantell Sans",system-ui,sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(tr('Ти!', 'You!'), 8, 2);
      });
  }
  frogs.forEach((f, i) => {
    const o = mode == 'joy' ? (calm ? 0.7 : Math.max(0, Math.sin(T * 7 + i))) : mouth[i];
    if (hint === i) E(f.x, f.y - 40 * S, (86 + (calm ? 0 : Math.sin(T * 6) * 8)) * S, 78 * S, '#fff3a066');
    at(f.x, f.y, S, pad);
    at(f.x, f.y - o * 8 * S, S * (1 + o * 0.08), () => frog(i, o));
  });
  if (hint !== false) at(frogs[hint].x + 14 * S, frogs[hint].y - (calm ? 0 : Math.abs(Math.sin(T * 4)) * 16) * S, S * 0.9, hand);
}
const portrait = (i, done) => {
  g.save();
  E(150, 178, 140, 20, '#8cc6e0');
  for (const [j, x, z] of [
    [1, 72, 0.8],
    [2, 228, 0.8],
    [LEVELS[i].n > 3 ? LEVELS[i].n - 1 : 0, 150, 1.1],
  ])
    at(x, 172, z, () => frog(j, done ? 1 : 0));
  g.restore();
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  const d = (f) => Math.hypot(f.x - e.clientX, (f.y - 45 * S - e.clientY) * 0.9),
    i = frogs.map(d).reduce((a, x, j, all) => (x < all[a] ? j : a), 0);
  if (d(frogs[i]) < 85 * S + 10) tap(i);
});
keys(() => tap(song()[pos]));
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && +e.key <= frogs.length && tap(e.key - 1));
titled('Жаб’ячий хор', 'Frog Choir');
cv.setAttribute(
  'aria-label',
  tr('Ставок. Клавіші 1–5: жабки, пробіл співає правильну ноту.', 'Pond. Keys 1–5 are the frogs, Space sings the right note.'),
);
levels('choir');
