/* Піаніно: грай, що хочеш, або торкайся клавіші, що світиться, і вийде пісенька. Хибна клавіша теж звучить і нічого не псує.
   Мелодії народні або такі давні, що належать усім. */
const REST = ['Піаніно накрите до завтра', 'The piano is covered until tomorrow'];
// song: номери білих клавіш, від 0 (до) до 7 (верхнє до); free: скільки будь-яких нот зіграти
const LEVELS = [
  {
    who: 'mouse',
    free: 12,
    name: ['Перші звуки', 'First sounds'],
    ask: [
      'Торкайся клавіш, як тобі хочеться! Мишка танцюватиме під твою музику.',
      'Touch the keys any way you like! The mouse will dance to your music.',
    ],
    end: ['Оце так музика! Мишка просить іще.', 'What music! The mouse wants more.'],
  },
  {
    who: 'hare',
    song: '0 0 4 4 5 5 4 3 3 2 2 1 1 0',
    name: ['Зоряна пісенька', 'The star song'],
    ask: ['Торкайся клавіші, що світиться, і зорі замиготять.', 'Touch the key that glows and the stars will twinkle.'],
    end: ['Зайчик дивиться на зорі й мугикає.', 'The hare is looking at the stars and humming.'],
  },
  {
    who: 'fox',
    song: '2 2 2 2 2 2 2 4 0 1 2 3 3 3 3 3 2 2 2 1 1 2 1 4',
    name: ['Дзвіночки', 'Little bells'],
    ask: ['Лисеня їде на санчатах. Задзвони для нього!', 'The fox is riding a sleigh. Ring the bells for him!'],
    end: ['Дзень-дзелень! Санчата помчали.', 'Jingle-jing! The sleigh is flying.'],
  },
  {
    who: 'sheep',
    song: '7 6 7 5 7 6 7 5 7 6 7 5 7 6 7 5',
    name: ['Щедрик', 'Shchedryk'],
    ask: [
      'Українська щедрівка про ластівочку. У ній лише чотири нотки!',
      'A Ukrainian carol about a little swallow. It has only four notes!',
    ],
    end: ['Щедрий вечір, добрий вечір! Овечка кланяється.', 'A good evening to you! The sheep takes a bow.'],
  },
  {
    who: 'bear',
    song: '0 1 2 0 0 1 2 0 2 3 4 2 3 4',
    name: ['Збуди ведмедика', 'Wake the bear'],
    ask: ['Ведмедик проспав! Заграй йому ранкову пісеньку.', 'The bear has overslept! Play him a morning song.'],
    end: ['Ведмедик прокинувся й побіг снідати.', 'The bear woke up and ran to breakfast.'],
  },
  {
    who: 'pig',
    song: '3 3 3 0 1 1 0 5 5 4 4 3',
    name: ['Пісня з ферми', 'The farm song'],
    ask: ['На фермі всі підспівують. Веди мелодію!', 'Everyone on the farm sings along. You lead the tune!'],
    end: ['Поросятко рохкало точно в ритм!', 'The piglet oinked right on the beat!'],
  },
  {
    who: 'raccoon',
    song: '4 5 4 3 2 3 4 1 2 3 2 3 4 4 5 4 3 2 3 4 1 4 2 0',
    name: ['Пісня про міст', 'The bridge song'],
    ask: ['Єнот переходить місток у такт. Не поспішай!', 'The raccoon crosses a bridge in time to the music. No hurry!'],
    end: ['Місток витримав, а єнот просить на біс.', 'The bridge held, and the raccoon wants an encore.'],
  },
  {
    who: 'lion',
    song: '2 2 3 4 4 3 2 1 0 0 1 2 2 1 1 2 2 3 4 4 3 2 1 0 0 1 2 1 0 0',
    name: ['Великий концерт', 'The big concert'],
    ask: ['Повна зала! Зіграй урочисту мелодію радості.', 'A full house! Play the grand tune of joy.'],
    end: ['Браво! Усі встали й плещуть у долоні.', 'Bravo! Everyone is standing and clapping.'],
  },
];
const WHITE = [0, 2, 4, 5, 7, 9, 11, 12],
  BLACK = [
    [1, 0],
    [3, 1],
    [6, 3],
    [8, 4],
    [10, 5],
  ], // нота і біла клавіша ліворуч
  HUE = ['#ff5d5d', '#ff9a3c', '#ffd23f', '#58b56c', '#3aa6a0', '#4d9fe0', '#7a5bd0', '#ff6f91'];
let at0 = 0, // скільки нот уже зіграно правильно
  down = {}, // клавіша -> скільки ще світиться
  notes = [], // нотки, що злітають
  dance = 0,
  K = { x: 0, y: 0, w: 40, h: 200 };
const song = () => (LEVELS[lv].song ? LEVELS[lv].song.split(' ').map(Number) : null),
  want = () => song()?.[at0] ?? -1,
  total = () => song()?.length ?? LEVELS[lv].free;
function start() {
  at0 = dance = 0;
  down = {};
  notes = [];
}
function place() {
  const w = Math.min(W - 16, 900 * U);
  K = { x: (W - w) / 2, w: w / 8, h: H * (W > H ? 0.46 : 0.4) };
  K.y = H - K.h - 14;
}
const look = () => ({
  at: at0,
  total: total(),
  want: want(),
  keys: WHITE.map((_, i) => ({ x: K.x + (i + 0.5) * K.w, y: K.y + K.h * 0.82 })),
});
// яка клавіша під пальцем: 0–7 білі, 10–14 чорні
function under(x, y) {
  if (y < K.y || y > K.y + K.h) return -1;
  const b = BLACK.findIndex(([, i]) => y < K.y + K.h * 0.58 && Math.abs(x - (K.x + (i + 1) * K.w)) < K.w * 0.3);
  if (b >= 0) return 10 + b;
  const i = Math.floor((x - K.x) / K.w);
  return i >= 0 && i < 8 ? i : -1;
}
function press(k) {
  if (k < 0) return;
  idle = 0;
  down[k] = 1;
  dance = 1;
  const n = k < 10 ? WHITE[k] : BLACK[k - 10][0];
  if (!mute && audio()) piano(n, AC.currentTime, 0.16);
  notes.push({ x: K.x + (k < 10 ? k + 0.5 : BLACK[k - 10][1] + 1) * K.w, y: K.y - 8, c: HUE[k < 10 ? k : 7], t: 0 });
  if (song() && k != want()) return;
  at0++;
  tell(tr(`Нот: ${at0} з ${total()}`, `Notes: ${at0} of ${total()}`));
  if (at0 >= total()) win(true);
}
function play() {}
const live = (dt) => {
  dance = Math.max(0, dance - dt * 2);
  for (const k in down) if ((down[k] -= dt * 4) <= 0) delete down[k];
  for (const n of notes) n.t += dt;
  notes = notes.filter((n) => n.t < 1.6);
};
const note = (x, y, s, c, r = 0) =>
  at(
    x,
    y,
    s,
    sticker(() => (P('M9 0 V-46 Q26 -40 24 -20', null, c, 6), E(0, 2, 12, 9, c, -0.4)), 3),
    r,
  );
function keyboard(x0, y0, w, h, glow) {
  P(`M${x0 - 6} ${y0 - 12} H${x0 + w * 8 + 6} V${y0 + h + 6} H${x0 - 6}Z`, '#8a4f3a', INK, 4);
  for (let i = 0; i < 8; i++) {
    const on = down[i],
      x = x0 + i * w,
      lit = glow == i && (calm || Math.sin(T * 6) > -0.4);
    P(
      `M${x + 1.5} ${y0} H${x + w - 1.5} V${y0 + h - 8} Q${x + w - 1.5} ${y0 + h} ${x + w - 9} ${y0 + h} H${x + 9} Q${x + 1.5} ${y0 + h} ${x + 1.5} ${y0 + h - 8}Z`,
      on ? HUE[i] : lit ? '#fff3a8' : '#fffdf6',
      INK,
      3,
    );
    E(x + w / 2, y0 + h * 0.82, w * 0.27, w * 0.27, HUE[i]);
    if (lit) E(x + w / 2, y0 + h * 0.82, w * 0.13, w * 0.13, '#fff');
  }
  BLACK.forEach(([, i], b) => {
    const x = x0 + (i + 1) * w;
    P(
      `M${x - w * 0.28} ${y0} H${x + w * 0.28} V${y0 + h * 0.56} H${x - w * 0.28}Z`,
      down[10 + b] ? '#8a8fa3' : '#2f2a4a',
      INK,
      3,
    );
  });
}
function hall(c = '#6b3f7d') {
  g.fillStyle = c;
  g.fillRect(0, 0, W, H);
  E(W / 2, K.y - 6, Math.min(W * 0.62, 420 * U), K.y * 0.8, '#ffffff14');
  for (const s of [0, 1])
    for (let i = 0; i < 3; i++) {
      const w = Math.min(W * 0.07, 60 * U),
        x = s ? W - (i + 1) * w : i * w;
      P(`M${x} 0 H${x + w} V${K.y - 10} Q${x + w / 2} ${K.y + 6} ${x} ${K.y - 10}Z`, i % 2 ? '#c0394f' : '#d94b60');
    }
}
function scene() {
  if (mode == 'title') {
    const s = Math.min(W / 370, TH / 640);
    K.y = TH * (W > H ? 0.56 : 0.6);
    hall('#ffd9e4');
    at(W / 2, K.y - 24 * s, s * 0.62, () => beast('lion', calm ? 0.01 : 0.6, true));
    note(W / 2 - 110 * s, K.y - 150 * s, 1.1 * s, '#ffd23f', -0.2);
    note(W / 2 + 112 * s, K.y - 120 * s, 0.9 * s, '#6fb6ff', 0.2);
    return keyboard(W / 2 - 152 * s, K.y - 14 * s, 38 * s, 116 * s, 4);
  }
  hall(['#6b3f7d', '#2a3170', '#4a6fa5', '#3f5f86', '#d98a5a', '#5fa866', '#3aa6a0', '#6b3f7d'][lv]);
  const s = Math.min((K.y - 70 * U) / 330, W / 420),
    hop = calm ? 0 : (mode == 'joy' ? Math.abs(Math.sin(T * 6)) : dance) * 26 * s;
  at(
    W / 2,
    K.y - 22 - hop,
    s * 0.92,
    () => beast(LEVELS[lv].who, mode == 'joy' || dance > 0 ? 1 : 0, true),
    calm ? 0 : Math.sin(T * 5) * 0.05 * dance,
  );
  for (const n of notes) {
    g.globalAlpha = Math.max(0, 1 - n.t / 1.6);
    note(n.x + (calm ? 0 : Math.sin(n.t * 5) * 14), n.y - n.t * K.y * 0.4, 0.8 * U, n.c);
    g.globalAlpha = 1;
  }
  // скільки вже зіграно
  const w = Math.min(W - 150 * U, 360 * U);
  P(`M${W / 2 - w / 2} ${34 * U} H${W / 2 + w / 2}`, null, '#ffffff44', 12 * U);
  if (at0) P(`M${W / 2 - w / 2} ${34 * U} h${(w * at0) / total()}`, null, '#ffd23f', 12 * U);
  keyboard(K.x, K.y, K.w, K.h, mode == 'play' ? want() : -1);
  if (mode == 'play' && idle > 4) {
    const k = Math.max(0, want());
    at(K.x + (k + 0.5) * K.w, K.y + K.h * 0.78 + (calm ? 0 : Math.sin(T * 5) * 6), 0.9 * U, hand);
  }
}
const portrait = (i, done) => {
  at(150, 176, 0.5, () => beast(LEVELS[i].who, done ? 1 : 0, true));
  const was = down;
  down = {};
  keyboard(70, 142, 20, 48, -1);
  down = was;
  note(56, 80, 1, HUE[i], -0.2);
  if (done) (note(246, 74, 1.1, HUE[(i + 3) % 8], 0.2), note(220, 40, 0.7, HUE[(i + 5) % 8]));
};
cv.addEventListener('pointerdown', (e) => mode == 'play' && press(under(e.clientX, e.clientY)));
addEventListener('keydown', (e) => mode == 'play' && !e.repeat && /^[1-8]$/.test(e.key) && press(e.key - 1));
keys(() => press(song() ? want() : (at0 * 3) % 8));
const step0 = step;
step = (dt) => (step0(dt), live(dt));
titled('Піаніно', 'The Piano');
cv.setAttribute(
  'aria-label',
  tr(
    'Піаніно. Клавіші 1–8 грають ноти, пробіл грає потрібну.',
    'A piano. Keys 1 to 8 play the notes; Space plays the right one.',
  ),
);
levels('piano');
