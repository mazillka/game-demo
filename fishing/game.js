/* Риболовля: ведмедик просить рибку, дитина торкається її, і гачок пливе туди сам. Не та рибка просто пливе далі. */
const REST = ['Озеро засинає', 'The lake is falling asleep'];
const same = (w, n = 3) => Array(n).fill(w);
// want: кого ловимо по черзі; c: колір, s: розмір, p: візерунок, n: число на боці, k: сміття замість рибки
const LEVELS = [
  {
    want: same({}),
    name: ['Перша рибка', 'The First Fish'],
    ask: [
      'Ведмедик вийшов на озеро. Торкнися рибки, і гачок її дістане!',
      'Bear is out on the lake. Tap a fish, and the hook will get it!',
    ],
    end: ['Перший улов! Рибки політали й попливли додому.', 'The first catch! The fish had a ride and swam home.'],
  },
  {
    want: same({ c: 'red' }),
    name: ['Червоні рибки', 'Red Fish'],
    ask: ['Ведмедик любить червоне. Знайди для нього червоних рибок!', 'Bear loves red. Find some red fish for him!'],
    end: ['Які яскраві! Ведмедик помахав їм лапою.', 'How bright they are! Bear waved them goodbye.'],
  },
  {
    want: same({ s: 'big' }),
    name: ['Великі й малі', 'Big and Small'],
    ask: ['Малі рибки хай підростуть. Лови тільки великих!', 'Let the little fish grow. Catch only the big ones!'],
    end: ['Оце рибини! Човен аж загойдався.', 'What big fish! The boat began to rock.'],
  },
  {
    want: same({ p: 'stripe' }),
    name: ['Рибки в смужку', 'Stripy Fish'],
    ask: ['У рибок різні сорочки. Знайди тих, що в смужку!', 'The fish wear different shirts. Find the stripy ones!'],
    end: ['Смугаста команда в зборі!', 'The stripy team is all here!'],
  },
  {
    want: [{ k: 'boot' }, { k: 'can' }, { k: 'boot' }, { k: 'can' }],
    name: ['Чисте озеро', 'A Clean Lake'],
    ask: [
      'Хтось накидав у воду сміття! Вилови його, щоб рибкам було добре.',
      'Someone threw rubbish in the water! Fish it out so the fish are happy.',
    ],
    end: ['Вода чиста, і рибки танцюють!', 'The water is clean, and the fish are dancing!'],
  },
  {
    want: ['red', 'yellow', 'green', 'blue', 'purple'].map((c) => ({ c })),
    name: ['Веселка в озері', 'A Rainbow in the Lake'],
    ask: ['Збери веселку з рибок: слухай, який колір потрібен!', 'Make a rainbow of fish: listen for the colour!'],
    end: ['Справжня веселка! Краса.', 'A real rainbow! Beautiful.'],
  },
  {
    want: [1, 2, 3, 4, 5].map((n) => ({ n })),
    name: ['Рибки з числами', 'Number Fish'],
    ask: ['Лови рибок по порядку: один, два, три, чотири, п’ять!', 'Catch the fish in order: one, two, three, four, five!'],
    end: ['Усі п’ять на місці. Ти знаєш числа!', 'All five are here. You know your numbers!'],
  },
  {
    want: [{ s: 'small', c: 'blue' }, { s: 'big', c: 'yellow' }, { p: 'star' }],
    name: ['Чарівна рибка', 'The Magic Fish'],
    ask: [
      'Десь тут плаває рибка із зіркою. Слухай уважно, кого ловити!',
      'A fish with a star swims here. Listen closely for which one to catch!',
    ],
    end: ['Чарівна рибка підморгнула тобі й попливла.', 'The magic fish winked at you and swam away.'],
  },
];
const HUES4 = { red: '#ef4b45', yellow: '#ffd23f', green: '#58b56c', blue: '#4d9fe0', purple: '#a06fd6' };
const SAY = {
  c: {
    red: ['червону', 'red'],
    yellow: ['жовту', 'yellow'],
    green: ['зелену', 'green'],
    blue: ['синю', 'blue'],
    purple: ['фіолетову', 'purple'],
  },
  s: { small: ['маленьку', 'small'], big: ['велику', 'big'] },
  p: { stripe: ['в смужку', 'with stripes'], dot: ['в крапочку', 'with dots'], star: ['із зіркою', 'with a star'] },
  n: { 1: ['один', 'one'], 2: ['два', 'two'], 3: ['три', 'three'], 4: ['чотири', 'four'], 5: ['п’ять', 'five'] },
  k: { boot: ['чобіт', 'boot'], can: ['бляшанку', 'can'] },
};
const request = (w) => {
  if (w.k) return tr(`Вилови ${SAY.k[w.k][0]}!`, `Catch the ${SAY.k[w.k][1]}!`);
  const before = (l) =>
    [w.s && SAY.s[w.s][l], w.c && SAY.c[w.c][l]]
      .filter(Boolean)
      .map((s) => s + ' ')
      .join('');
  const after = (l) => (w.p ? ' ' + SAY.p[w.p][l] : w.n ? [' з числом ', ' number '][l] + SAY.n[w.n][l] : '');
  return tr(`Злови ${before(0)}рибку${after(0)}!`, `Catch a ${before(1)}fish${after(1)}!`);
};
LEVELS.endless = (n) => {
  const any = shuffled([
    ...['red', 'yellow', 'green', 'blue', 'purple'].map((c) => ({ c })),
    { s: 'big' },
    { s: 'small' },
    { p: 'stripe' },
    { p: 'dot' },
    { p: 'star' },
  ]);
  return {
    want: n < 3 ? same(any[0]) : any.slice(0, 3),
    name: ['Риболовля без кінця', 'Endless Fishing'],
    ask: [
      'Слухай, яку рибку просить ведмедик, і лови, скільки хочеш!',
      'Listen for the fish Bear wants, and catch as many as you like!',
    ],
  };
};
let fishes = [], // {c, s, p, n, k, x, y, v: швидкість зі знаком, r, lane, shake}
  got = 0, // скільки вже спіймано
  aim = null, // рибка, до якої пливе гачок
  pull = null, // рибка на гачку: {f, t, x, y}
  misses = 0,
  told = null, // про яку рибку вже сказали
  sea = 200, // рівень води
  tip = { x: 0, y: 0 },
  hook = { x: 0, y: 0 },
  boat = { x: 0, s: 1 };
const want = () => LEVELS[lv].want[got],
  match = (f, w = want()) => !!w && !!f && (w.k ? f.k == w.k : !f.k && Object.keys(w).every((k) => f[k] == w[k])),
  one = (a) => a[(Math.random() * a.length) | 0];
// випадкова мешканка озера; w: якою вона має бути, no: якою бути не може
function hatch(w, no) {
  for (;;) {
    const f = { c: one(Object.keys(HUES4)), s: 'mid', p: one(['', '', 'dot', 'stripe']), n: 0, k: '', ...w };
    if (no?.s && !w) f.s = no.s == 'big' ? 'small' : 'big';
    if (no?.n && !w) f.n = 6 + ((Math.random() * 3) | 0);
    if (w || !Object.keys(no).length || !match(f, no)) return f; // порожнє прохання: годиться будь-яка
  }
}
const lanes = () => (W > H ? 4 : 6),
  crowd = () => (W > H ? 8 : 6);
function put(f, i, edge) {
  f.lane = i;
  f.v = (0.045 + Math.random() * 0.035) * (Math.random() < 0.5 ? -1 : 1);
  f.x = edge ? (f.v > 0 ? -0.1 : 1.1) : ((i * 0.37 + Math.random() * 0.2) % 0.8) + 0.1;
  f.wave = Math.random() * TAU;
  f.shake = 0;
  return f;
}
// потрібна рибка має бути завжди, тож зайву замінюємо
function stock(edge) {
  const w = want();
  if (!w) return;
  const need = w.n ? 1 : 2;
  let have = fishes.filter((f) => match(f)).length;
  for (let i = 0; i < crowd(); i++) {
    if (fishes[i]) continue;
    const real = have < need;
    fishes[i] = put(hatch(real ? w : null, w), i, edge);
    if (real) have++;
  }
  for (let i = 0; have < need && i < fishes.length; i++) {
    if (match(fishes[i])) continue;
    const { x, v, lane, wave } = fishes[i];
    fishes[i] = { ...put(hatch(w), i, edge), ...(edge ? {} : { x, v, lane, wave }) };
    have++;
  }
}
function start() {
  fishes = [];
  got = misses = 0;
  aim = pull = told = null;
  const list = LEVELS[lv].want;
  // числа всі плавають від початку, щоб їх можна було шукати по порядку
  if (list[0].n) fishes = list.map((w, i) => put(hatch(w), i));
  stock();
  fishes = shuffled(fishes).map((f, i) => ({ ...f, lane: i }));
  place();
  hook = { ...home0() };
}
const home0 = () => ({ x: tip.x, y: sea + 34 * U });
const SIZE = { small: 0.62, mid: 0.9, big: 1.25 };
function place() {
  const wide = W > H;
  sea = H * (mode == 'title' ? 0.5 : wide ? 0.4 : 0.31);
  boat = { x: W * (wide ? 0.3 : 0.4), s: (sea - 64 * U) / 330 };
  tip = { x: boat.x + 250 * boat.s, y: sea - 190 * boat.s };
  spread0();
}
// у кожної рибки своя доріжка, тож вони не закривають одна одну
function spread0() {
  const n = lanes(),
    h = (H - sea - 26 * U) / n;
  for (const f of fishes) {
    if (!f) continue; // щойно спіймана, а нова ще не припливла
    f.r = Math.min(h * 0.5, W * 0.13, 62 * U) * SIZE[f.s];
    f.X = f.x * W;
    f.Y = sea + 22 * U + h * ((f.lane % n) + 0.5) + Math.sin(T * 1.3 + f.wave) * h * 0.06;
  }
}
const look = () => ({ fishes, got, want: want(), right: fishes.findIndex((f) => match(f)), busy: !!(aim || pull), misses, sea });
function cast(f) {
  if (aim || pull || !f) return;
  idle = 0;
  aim = f;
  tone(520, 0.25, 'sine', 0.07, 260);
}
const tellWant = () => {
  told = want();
  tell(request(told));
  say(request(told));
};
function reached(f) {
  aim = null;
  if (match(f)) {
    pull = { f, t: 0, x: f.X, y: f.Y };
    fishes[fishes.indexOf(f)] = null;
    misses = 0;
    tune([523, 659, 784], 0.08);
    return burst(f.X, f.Y, 12, ['#d4ecff', '#8fd0ff', '#fff']);
  }
  misses++;
  slips++;
  f.shake = 0.6;
  f.v = -f.v * 1.6; // злякалася й попливла геть
  tone(230, 0.15, 'sine', 0.07, 180);
  const t = tr('Ця хай пливе далі. ', 'Let this one swim on. ') + request(want());
  tell(t);
  say(t);
}
function play(dt) {
  if (told != want() && !pull) told && request(told) == request(want()) ? (told = want()) : tellWant();
  for (const f of fishes) {
    if (!f || f == aim) continue; // та, до якої пливе гачок, чекає
    f.x += f.v * dt;
    if (f.x > 1.14 || f.x < -0.14) ((f.x = f.v > 0 ? -0.13 : 1.13), (f.v = Math.sign(f.v) * Math.min(0.08, Math.abs(f.v))));
    f.shake = Math.max(0, f.shake - dt);
  }
  if (!pull) spread0();
  const k = Math.min(1, dt * 7),
    to = aim ? { x: aim.X + Math.sign(aim.v) * aim.r * 0.9, y: aim.Y } : home0();
  if (pull) {
    pull.t += dt / 1.1;
    const p = Math.min(1, pull.t),
      e = p * p * (3 - 2 * p),
      bx = boat.x - 60 * boat.s;
    hook.x = pull.x + (bx - pull.x) * e;
    hook.y = pull.y + (sea - 120 * boat.s - pull.y) * e - Math.sin(p * Math.PI) * 40 * U;
    if (p < 1) return;
    pull = null;
    got++;
    tone(660, 0.12, 'sine', 0.08, 880);
    if (!want()) return win();
    stock(true);
    return spread0();
  }
  hook.x += (to.x - hook.x) * k;
  hook.y += (to.y - hook.y) * k;
  if (aim && Math.hypot(hook.x - to.x, hook.y - to.y) < 9 * U) reached(aim);
}
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  const far = (f) => Math.hypot(f.X - e.clientX, f.Y - e.clientY),
    f = fishes.filter(Boolean).sort((p, q) => far(p) - far(q))[0];
  if (f && far(f) < f.r * 1.15 + 22 * U) return cast(f);
  if (e.clientY < sea) tellWant(); // торкнулися ведмедика: просить ще раз
});
/* ---------- малюнки: рибка дивиться праворуч, довжина близько 2 одиниць r ---------- */
const STAR = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 9 : 21,
    a = (i * TAU) / 10 - Math.PI / 2;
  return `${i ? 'L' : 'M'}${(Math.cos(a) * r - 6).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
}).join(' ');
const fish = sticker((f) => {
  const c = HUES4[f.c];
  P('M-44 0 L-84 -30 Q-72 0 -84 30Z', c);
  P('M-14 -30 Q4 -58 26 -28Z', c);
  E(0, 0, 58, 38, c);
  if (f.p == 'stripe') P('M-26 -26 Q-16 0 -26 26 M-4 -32 Q6 0 -4 32', null, '#fff8ea', 9);
  if (f.p == 'dot')
    for (const [x, y] of [
      [-30, -8],
      [-14, 14],
      [-8, -18],
      [8, 4],
    ])
      E(x, y, 6, 6, '#fff8ea');
  if (f.p == 'star') P(STAR + 'Z', '#fff8ea');
  P('M-2 12 Q-16 20 -10 32 Q6 28 8 14Z', '#ffffff66');
  E(34, -8, 10, 10, '#fff');
  E(37, -8, 5.5, 5.5, INK);
  P('M40 12 Q46 14 51 8', null, INK, 4);
}, 5);
const boot = sticker(() => {
  P('M-30 -48 H14 V4 Q48 6 50 34 H-30Z', '#8a5a34');
  P('M-30 -48 H14 V-34 H-30Z', '#b9824c');
  P('M-32 34 H52', null, INK, 8);
}, 5);
const can = sticker(() => {
  P('M-26 -40 H26 V40 H-26Z', '#a9b3c4');
  P('M-26 -18 H26 V18 H-26Z', '#ef4b45');
  E(0, -40, 26, 9, '#d3dae5');
  E(6, -41, 9, 4, '#7b8699');
}, 5);
const drawn = (f, s, flip = 1) =>
  at(
    0,
    0,
    s,
    () => {
      if (f.k) return (f.k == 'boot' ? boot : can)();
      fish(f);
      if (f.n) at(-8, 0, 1, () => (E(0, 0, 23, 23, '#fff8ea'), at(0, 0, 1, () => digit(f.n, 34), 0, flip)));
    },
    0,
    flip,
  );
const digit = (s, size) => {
  g.font = `800 ${size}px "Shantell Sans",system-ui,sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = INK;
  g.fillText(s, 0, 2);
};
function lake() {
  const sky = g.createLinearGradient(0, sea, 0, H);
  g.fillStyle = '#ffe9c7';
  g.fillRect(0, 0, W, sea);
  E(W * 0.82, sea * 0.5, 34 * U, 34 * U, '#ffc45e');
  for (let i = 0; i < 5; i++) E((W * (i * 2 + 1)) / 9, sea, W / 7, sea * 0.24, i % 2 ? '#a4d3a0' : '#8fc794');
  sky.addColorStop(0, '#7cc8ec');
  sky.addColorStop(1, '#2f7fb8');
  g.fillStyle = sky;
  g.fillRect(0, sea, W, H);
  for (let i = 0; i < 6; i++) {
    const x = (W * (i * 2 + 1)) / 12;
    P(`M${x} ${H} q-14 -26 0 -46 q12 -20 0 -${30 + (i % 3) * 16}`, null, i % 2 ? '#3f9b7a' : '#58b58c', 9 * U);
  }
}
const hull = sticker(() => {
  P('M-170 -46 H170 Q150 34 96 40 H-96 Q-150 34 -170 -46Z', '#c96a3f');
  P('M-160 -30 H160', null, '#ffe3b8', 9);
}, 5);
function bearBoat(s, glad) {
  beastly(s, glad);
  hull();
}
const beastly = (s, glad) => at(-10, -8, 0.92, () => beast('bear', glad, true));
function scene() {
  still('lake' + sea, 0, 0, W, H, lake);
  const rock = calm ? 0 : Math.sin(T * 1.4) * 0.025,
    glad = mode == 'joy' || pull ? 1 : 0;
  if (mode == 'title') {
    const s = Math.min(W / 420, (sea - document.querySelector('h1').getBoundingClientRect().bottom) / 330); // не вище назви
    at(W / 2, sea + 8 * s, s, () => bearBoat(s, 0), rock);
    return [
      { c: 'red', p: 'dot' },
      { c: 'yellow', p: 'star' },
    ].forEach((f, i) => at(W * (0.3 + i * 0.42), sea + (H - sea) * (0.17 + i * 0.14), 0.7 * U, () => drawn(f, 1, i ? -1 : 1)));
  }
  at(boat.x, sea + 6 * boat.s, boat.s, () => bearBoat(boat.s, glad), rock);
  P(`M${boat.x + 70 * boat.s} ${sea - 96 * boat.s} L${tip.x} ${tip.y}`, null, '#8a5a34', Math.max(4, 11 * boat.s));
  P(`M${tip.x} ${tip.y} L${hook.x} ${hook.y - 14 * U}`, null, '#fff8ea', 2.5 * U);
  for (const f of fishes) {
    if (!f) continue;
    const dx = f.shake ? Math.sin(f.shake * 40) * 6 * U : 0;
    at(f.X + dx, f.Y, f.r / 58, () => drawn(f, 1, f.k ? 1 : Math.sign(f.v)));
  }
  if (pull) at(hook.x, hook.y, pull.f.r / 58, () => drawn(pull.f, 1), -0.9);
  P(`M${hook.x} ${hook.y - 14 * U} v${16 * U} a${7 * U} ${7 * U} 0 1 1 ${-14 * U} 0`, null, INK, 4 * U);
  // кого ще ловити: спіймані яскраві, решта чекають блідими
  const list = LEVELS[lv].want,
    q = Math.min(46 * U, (W - 150 * U) / list.length);
  list.forEach((w, i) => {
    const x = W / 2 + (i - (list.length - 1) / 2) * q,
      y = 32 * U,
      ok = i < got || mode == 'joy';
    E(x, y, q * 0.47, q * 0.47, ok ? '#ffd23f' : i == got ? '#fff8ea' : '#ffffff88');
    g.globalAlpha = ok || i == got ? 1 : 0.45;
    const f = { c: 'blue', s: 'mid', p: '', ...w };
    at(x + (f.k ? 0 : q * 0.05), y, (q / 190) * (w.s ? SIZE[w.s] * 1.05 : 1), () => {
      if (w.n) return digit(w.n, 130);
      if (w.c || w.p || w.k || w.n || w.s || ok) return drawn(f, 1);
      drawn({ ...f, c: 'yellow' }, 1);
    });
    g.globalAlpha = 1;
  });
  const f = fishes.find((f) => f && match(f) && f.X > f.r && f.X < W - f.r);
  if (mode == 'play' && f && !aim && !pull && (misses > 1 || idle > 6))
    at(f.X + 6, f.Y + f.r * 0.5 + (calm ? 0 : Math.abs(Math.sin(T * 4)) * 8), 0.95 * U, hand);
}
const portrait = (i, done) => {
  const [w] = LEVELS[i].want.slice(-1);
  P('M20 108 Q58 94 96 108 T172 108 T248 108 T284 108 V196 H20Z', '#6fb6ff');
  at(106, 116, 0.36, () => bearBoat(1, done ? 1 : 0));
  at(222, done ? 74 : 152, w.s == 'small' ? 0.6 : 0.8, () => drawn({ c: 'yellow', s: 'mid', p: '', ...w }, 1, -1));
};
keys(() => cast(fishes.find((f) => f && match(f))));
titled('Риболовля', 'Gone Fishing');
cv.setAttribute(
  'aria-label',
  tr('Риболовля. Торкнися потрібної рибки; пробіл ловить її сам.', 'Fishing. Tap the right fish; Space catches it for you.'),
);
levels('fishing');
