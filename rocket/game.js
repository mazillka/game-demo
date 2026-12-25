/* Ракета на старт: поклади стільки зірок, скільки просить ракета, і натисни червону кнопку. */
const REST = ['Екіпаж спить', 'The crew is asleep'];
// want: [червоних зірок, блакитних]; dots: чи показувати порожні місця
const LEVELS = [
  {
    want: [2, 0],
    dots: 1,
    who: 'mouse',
    to: 'cloud',
    name: ['Перший політ', 'The first flight'],
    ask: [
      'Мишка знайшла на пляжі ракету! Їй потрібні 2 зірки пального. Поклади їх і тисни червону кнопку!',
      'The mouse found a rocket on the beach! It needs 2 stars of fuel. Put them in and press the red button!',
    ],
    end: ['Мишка торкнулася хмаринки. Мокра!', 'The mouse touched a cloud. It was wet!'],
  },
  {
    want: [3, 0],
    dots: 1,
    who: 'hare',
    to: 'moon',
    name: ['До місяця', 'To the moon'],
    ask: [
      'Зайчиха хоче пострибати на місяці. Скільки зірок просить ракета?',
      'The hare wants to hop on the moon. How many stars does the rocket need?',
    ],
    end: ['На місяці стрибається вдесятеро вище!', 'On the moon you can hop ten times higher!'],
  },
  {
    want: [4, 0],
    dots: 1,
    who: 'pig',
    to: 'cake',
    name: ['Планета Тортик', 'Planet Cake'],
    ask: [
      'Кажуть, є планета з крему. Поросятко вже з ложкою!',
      'They say there is a planet made of cream. The piglet has his spoon ready!',
    ],
    end: ['Крем справжній! Поросятко везе шматочок мамі.', 'It is real cream! The piglet is taking a piece to his mum.'],
  },
  {
    want: [5, 0],
    dots: 0,
    who: 'raccoon',
    to: 'ring',
    name: ['Кільце Сатурна', 'The ring of Saturn'],
    ask: [
      'Єнотиха везе мило: Сатурн давно не мили. Порахуй до п’яти!',
      'The raccoon is taking soap: nobody has washed Saturn for ages. Count to five!',
    ],
    end: ['Сатурн блищить, а кільце пахне полуницею.', 'Saturn is shining and its ring smells of strawberries.'],
  },
  {
    want: [2, 3],
    dots: 1,
    who: 'sheep',
    to: 'cloud',
    name: ['Дві фарби пального', 'Two kinds of fuel'],
    ask: [
      'Овечці потрібні 2 червоні зірки і 3 блакитні. Не переплутай!',
      'The sheep needs 2 red stars and 3 blue ones. Do not mix them up!',
    ],
    end: ['Овечку в хмарах ніхто не міг знайти.', 'Nobody could find the sheep among the clouds.'],
  },
  {
    want: [3, 3],
    dots: 0,
    who: 'lion',
    to: 'moon',
    name: ['Левеня-капітан', 'Captain lion cub'],
    ask: [
      'Капітан Грім командує: 3 червоні, 3 блакитні! Р-р-рушаймо!',
      'Captain Thunder gives the order: 3 red, 3 blue! Let’s r-r-roar off!',
    ],
    end: ['Капітан гарикнув, і луна обігнула місяць.', 'The captain roared and the echo went around the moon.'],
  },
  {
    want: [7, 0],
    dots: 0,
    who: 'elephant',
    to: 'ring',
    name: ['Важкий пасажир', 'A heavy passenger'],
    ask: ['Слоненя важке, тож пального треба більше: аж 7 зірок!', 'The elephant is heavy, so we need more fuel: 7 stars!'],
    end: ['Злетіли! Хобот довелося висунути у віконце.', 'Lift-off! The trunk had to stick out of the window.'],
  },
  {
    want: [5, 4],
    dots: 0,
    who: 'bear',
    to: 'cake',
    name: ['Подорож додому', 'The journey home'],
    ask: [
      'Усі друзі чекають удома на святкову вечерю. 5 червоних і 4 блакитні!',
      'All the friends are waiting at home for a party supper. 5 red and 4 blue!',
    ],
    end: [
      'Дев’ять зірок пального, і ми вдома. Найкраща планета — своя!',
      'Nine stars of fuel and we are home. The best planet is our own!',
    ],
  },
];
const HUE = ['#ff5d78', '#5fb4ea'];
const starPath = 'M0 -30 L9 -10 L30 -8 L14 6 L19 27 L0 16 L-19 27 L-14 6 L-30 -8 L-9 -10Z';
const gem = (c) => (P(starPath, c, INK, 5), E(-6, -6, 5, 5, '#ffffffaa'));
let load = [0, 0],
  puffs = 0,
  misses = 0,
  go = 0, // політ: 0 на землі, далі до 1
  fly = null,
  S = 1,
  RX = 0,
  RY = 0,
  spots = [];
const want = () => LEVELS[lv].want,
  two = () => want()[1] > 0,
  full = () => load[0] == want()[0] && load[1] == want()[1];
function start() {
  load = [0, 0];
  puffs = misses = go = 0;
  fly = null;
}
function place() {
  const wide = W > H;
  S = wide ? Math.min(W / 760, H / 400) : Math.min(W / 380, H / 640);
  RX = W * 0.5;
  // купки зірок і червона кнопка
  spots = tray(mode != 'title' && two() ? 3 : 2);
  RY = wide ? spots[0].y - spots[0].r - 82 * S : H * 0.66; // лежачи кнопки не закривають ракету
}
const look = () => ({ load, spots, misses, go, full: full(), want: want(), two: two(), busy: !!fly || go > 0 || puffs > 0 });
function add(k) {
  if (fly || go || puffs > 0) return;
  idle = 0;
  // зайву зірку ракета не приймає: рахуємо далі
  if (load[k] >= want()[k]) {
    misses++;
    slips++;
    puffs = 0.8;
    tone(200, 0.25, 'sine', 0.09, 140);
    const t = tr(`Досить! Треба ${want()[k]}.`, `Enough! It needs ${want()[k]}.`);
    tell(t);
    return say(t);
  }
  fly = { k, t: 0 };
}
function launch() {
  if (fly || go || puffs > 0) return;
  idle = 0;
  if (!full()) {
    misses++;
    slips++;
    puffs = 1;
    tone(160, 0.35, 'square', 0.04, 90);
    const t = tr('Пального ще замало.', 'Not enough fuel yet.');
    tell(t);
    return say(t);
  }
  go = 0.001;
  tune([262, 330, 392, 523, 659, 784], 0.12);
}
function play(dt) {
  puffs = Math.max(0, puffs - dt);
  if (fly && (fly.t += dt * 3.2) >= 1) {
    const k = fly.k;
    fly = null;
    load[k]++;
    misses = 0;
    tone(392 * 2 ** ((load[0] + load[1]) / 8), 0.2, 'triangle', 0.13);
    tell(String(load[k]));
    if (!speak('num' + load[k])) say(String(load[k]));
  }
  if (go && (go += dt * 0.5) >= 1) win();
}
function ship(k, fire) {
  if (fire) {
    const f = calm ? 1 : 0.85 + Math.sin(T * 40) * 0.15;
    P(`M-34 70 Q-30 ${110 + 50 * f} 0 ${140 + 60 * f} Q30 ${110 + 50 * f} 34 70Z`, '#ff9a3c');
    P(`M-18 70 Q-14 ${100 + 30 * f} 0 ${112 + 36 * f} Q14 ${100 + 30 * f} 18 70Z`, '#ffe27a');
  }
  P('M-56 10 L-98 84 L-50 66Z M56 10 L98 84 L50 66Z', '#ff5d78', INK, 6);
  P('M-58 72 Q-74 -60 0 -156 Q74 -60 58 72Z', '#eef1f8', INK, 6);
  P('M-41 -88 Q-24 -126 0 -156 Q24 -126 41 -88 Q0 -72 -41 -88Z', '#ff5d78', INK, 6);
  P('M-44 -26 a44 44 0 1 0 88 0 a44 44 0 1 0 -88 0Z', '#bfe3f8', INK, 7);
  g.save();
  g.beginPath();
  g.arc(0, -26, 40, 0, TAU);
  g.clip();
  at(0, 72, 0.4, () => beast(k, fire ? 0.01 : 0));
  g.restore();
}
const PLANET = {
  cloud: () => (E(-34, 6, 40, 30, '#fff'), E(30, 8, 44, 30, '#fff'), E(0, -16, 40, 36, '#fff')),
  moon: () => (
    E(0, 0, 56, 56, '#fff0bd'),
    E(-18, -14, 12, 12, '#e8d596'),
    E(18, 14, 15, 15, '#e8d596'),
    E(20, -24, 7, 7, '#e8d596')
  ),
  cake: () => (
    E(0, 0, 54, 54, '#ffb3c8'),
    P('M-52 -14 Q-30 14 -14 -6 Q2 18 20 -4 Q38 12 52 -14 Q38 -54 0 -54 Q-38 -54 -52 -14Z', '#fff8ea'),
    E(0, -58, 12, 12, '#ef4b45')
  ),
  ring: () => (
    E(0, 0, 44, 44, '#f2c37a'),
    P('M-40 -8 Q0 8 40 -8', null, '#dba65a', 7),
    P('M-70 14 Q0 44 72 -16', null, '#c79bf0', 10)
  ),
};
function sky(up) {
  g.fillStyle = '#232a5c';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const y = ((i * 89.3) % H) + up * H * 0.6;
    g.globalAlpha = calm ? 0.7 : 0.4 + Math.abs(Math.sin(T + i)) * 0.5;
    E((i * 151.7) % W, y % H, 1.6, 1.6, '#fff8ea');
  }
  g.globalAlpha = 1;
  const y = RY + 74 * S + up * H;
  E(W * 0.3, y + 60 * S, W * 0.8, 74 * S, '#c99b5f');
  E(W * 0.8, y + 66 * S, W * 0.8, 70 * S, '#d9ae72');
  g.fillStyle = '#d9ae72';
  g.fillRect(0, y + 60 * S, W, H);
}
function scene() {
  if (mode == 'title') {
    sky(0);
    const s = Math.min(W / 400, H / 640);
    at(W * 0.82, H * 0.36, s * 0.7, PLANET.moon);
    at(W * 0.16, H * 0.42, s * 0.55, PLANET.ring);
    return at(W / 2, H * 0.55 + (calm ? 0 : Math.sin(T * 2) * 8 * s), s * 1.2, () => ship('mouse', true), 0.08);
  }
  const L = LEVELS[lv],
    joy = mode == 'joy',
    up = joy ? 1 : go,
    shake = (puffs || (go && go < 0.3)) && !calm ? Math.sin(T * 50) * 3 * S : 0;
  sky(up * up);
  if (up > 0.3) at(W * 0.72, H * 0.2, S * 1.1 * Math.min(1, (up - 0.3) * 2), PLANET[L.to]);
  at(RX + shake, joy ? H * 0.52 + (calm ? 0 : Math.sin(T * 3) * 12 * S) : RY - up * up * H * 0.14, S * 0.92, () =>
    ship(L.who, up > 0),
  );
  if (puffs)
    for (let i = 0; i < 5; i++)
      E(RX + (i - 2) * 34 * S, RY + 78 * S, (14 + (1 - puffs) * 26) * S, (12 + (1 - puffs) * 18) * S, '#ffffff99');
  if (joy) return;
  // табло: скільки треба і скільки вже є
  const wide = W > H,
    help = L.dots || misses > 1 || idle > 6,
    bx = wide ? W * 0.17 : W / 2,
    by = wide ? H * 0.4 : 66 * S + 44 * U * 0.4,
    z = S * (wide ? 0.95 : 0.93);
  at(bx, by, z, () =>
    P('M-112 -58 H112 Q124 -58 124 -46 V46 Q124 58 112 58 H-112 Q-124 58 -124 46 V-46 Q-124 -58 -112 -58Z', '#fff8ea', INK, 5),
  );
  want().forEach((n, k) => {
    if (!n) return;
    const y = by + (two() ? (k ? 28 : -28) : 0) * z,
      r = (two() ? 0.44 : 0.58) * z;
    g.fillStyle = ['#d92b4b', '#1f7fc0'][k];
    g.font = `800 ${(two() ? 44 : 64) * z}px "Shantell Sans",system-ui,sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(n, bx - 90 * z, y + 3 * z);
    const step = Math.min(34 * z, (156 * z) / n);
    for (let i = 0; i < Math.max(help ? n : 0, load[k]); i++)
      at(bx + (-52 + (i * step) / z) * z, y, r * Math.min(1, step / (30 * z) + 0.1), () =>
        i < load[k] ? gem(HUE[k]) : P(starPath, '#e3ddcf'),
      );
  });
  const ready = full();
  spots.forEach((p, i) => {
    const btn = i == spots.length - 1,
      sick = mode == 'play' && !fly && !go && (idle > 5 || misses > 1),
      on = sick && (btn ? ready : !ready && load[i] < want()[i] && (i == 0 || load[0] == want()[0]));
    if (btn) {
      E(p.x, p.y, p.r, p.r, INK);
      E(p.x, p.y - p.r * 0.05, p.r * 0.88, p.r * 0.88, ready ? '#ff3b4e' : '#b9545f');
      E(p.x - p.r * 0.25, p.y - p.r * 0.35, p.r * 0.28, p.r * 0.16, '#ffffff66');
      at(p.x, p.y, (p.r / 90) * (ready && !calm ? 1 + Math.sin(T * 6) * 0.08 : 1), () =>
        P('M0 -40 L30 0 H12 V36 H-12 V0 H-30Z', '#fff8ea'),
      );
    } else button(p, false, () => gem(HUE[i]), 1.05);
    if (on) at(p.x + p.r * 0.15, p.y + p.r * 0.35, p.r / 60, hand);
  });
  if (fly) {
    const p = spots[fly.k];
    at(
      p.x + (RX - p.x) * fly.t,
      p.y + (RY - p.y) * fly.t - Math.sin(fly.t * Math.PI) * 60 * S,
      (p.r / 50) * (1 - fly.t * 0.5),
      () => gem(HUE[fly.k]),
      fly.t * 4,
    );
  }
}
const portrait = (i, done) => {
  P('M20 0 H280 Q300 0 300 20 V180 Q300 200 280 200 H20 Q0 200 0 180 V20 Q0 0 20 0Z', '#232a5c');
  at(100, 122, 0.72, () => ship(LEVELS[i].who, done));
  at(
    222,
    96,
    0.95,
    done
      ? PLANET[LEVELS[i].to]
      : () =>
          LEVELS[i].want.forEach(
            (n, k) =>
              n &&
              at(
                0,
                two() && LEVELS[i].want[1] ? (k ? 34 : -34) : 0,
                1,
                () => (
                  at(28, 0, 0.9, () => gem(HUE[k])),
                  (g.fillStyle = '#fff8ea'),
                  (g.font = '800 58px "Shantell Sans",system-ui,sans-serif'),
                  (g.textAlign = 'center'),
                  (g.textBaseline = 'middle'),
                  g.fillText(n, -24, 3)
                ),
              ),
          ),
  );
};
const press = (i) => i >= 0 && (i == spots.length - 1 ? launch() : add(i));
cv.addEventListener('pointerdown', (e) => mode == 'play' && press(near(spots, e)));
keys(() => (full() ? launch() : add(load[0] < want()[0] ? 0 : 1)));
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && +e.key <= spots.length && press(e.key - 1));
titled('Ракета на старт', 'Ready for Lift-off');
cv.setAttribute(
  'aria-label',
  tr('Ракета. Пробіл кладе потрібну зірку, а тоді запускає.', 'Rocket. Space adds the right star and then launches.'),
);
levels('rocket');
