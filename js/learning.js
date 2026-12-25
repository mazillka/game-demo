/* ---------- вчимося: знайди гномика з потрібною літерою чи числом; програти не можна, поспішати не треба ---------- */
const HUES = {
  '#e8283c': ['червоний', 'red'],
  '#ffdd1f': ['жовтий', 'yellow'],
  '#2257e0': ['синій', 'blue'],
  '#35b44a': ['зелений', 'green'],
  '#ff8c1a': ['оранжевий', 'orange'],
  '#8a3fd1': ['фіолетовий', 'purple'],
  '#ff8fc4': ['рожевий', 'pink'],
  '#8a5230': ['коричневий', 'brown'],
  '#26222b': ['чорний', 'black'],
  '#ffffff': ['білий', 'white'],
};
const named = (s) => (HUES[s] ? tr(...HUES[s]) : s);
// від найлегших до найважчих; на кожній із 6 сходинок відкрито стільки перших, скільки каже SIZES
const LETTERS = () => [...(eng ? 'AOMTSIPNCDEHLRBGUFWKYVJXZQ' : 'АОМУТНІСКИЛРВДПБЕЗГЧЙХЖШЯЮЄЇЦЩФҐ')],
  TENS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
const SIZES = {
    abc: [5, 9, 14, 20, 26, 99],
    num: [3, 5, 6, 8, 9, 10],
    cnt: [3, 5, 6, 8, 9, 10],
    sum: [4, 5, 6, 8, 9, 10],
    hue: [3, 4, 5, 7, 8, 10],
    first: [4, 5, 6, 8, 9, 11],
  },
  STEPS = 6;
let steps = {};
try {
  steps = JSON.parse(localStorage.getItem('veselka-steps')) || {};
} catch {}
const stepOf = (k) => Math.max(0, Math.min(STEPS - 1, steps[k] | 0)),
  setStep = (k, n) => {
    steps[k] = Math.max(0, Math.min(STEPS - 1, n));
    keep('veselka-steps', JSON.stringify(steps));
  };
const everything = (k) =>
    k == 'hue' ? Object.keys(HUES) : k == 'first' ? HERO.slice(1) : /num|cnt|sum/.test(k) ? TENS : LETTERS(),
  opened = (k) => everything(k).slice(0, SIZES[k][stepOf(k)]);
const SIGNS = () => (learn == 'first' ? [...new Set(opened(learn).map((k) => word(k)[0]))] : opened(learn));
const LESSONS = {
  // назва й підказка; у трьох останніх угорі задача, а не сам знак
  abc: ['Літери', 'Letters'],
  num: ['Числа', 'Numbers'],
  hue: ['Кольори', 'Colours'],
  cnt: [
    'Порахуй',
    'Count',
    'Порахуй яблука вгорі й знайди гномика з таким числом!',
    'Count the apples at the top and find the gnome with that number!',
  ],
  first: [
    'Перша літера',
    'First letter',
    'З якої літери починається слово? Знайди гномика з нею!',
    'Which letter does the word start with? Find the gnome holding it!',
  ],
  sum: [
    'Додавання',
    'Adding',
    'Порахуй усі яблука разом і знайди гномика з відповіддю!',
    'Add all the apples and find the gnome with the answer!',
  ],
};
const word = (k) =>
  tx(
    LV.find((L) => L.k == k),
    'name',
  );
let task = '',
  plus = 0,
  slipped = false,
  clean = 0,
  known = {};
try {
  known = JSON.parse(localStorage.getItem('veselka-learn')) || {};
} catch {}
// те, в чому дитина помиляється, випадає частіше (до 8 разів), а добре знайоме рідше (до 4 разів)
const level = (k) => Math.max(-2, Math.min(3, +known[learn + k] || 0)),
  grade = (n) => {
    known[learn + task] = Math.max(-2, Math.min(3, level(task) + n));
    keep('veselka-learn', JSON.stringify(known));
  };
function pickTask() {
  const all = (learn == 'sum' ? TENS.slice(1, SIGNS().length) : opened(learn)).filter((k) => k != task);
  let n = Math.random() * all.reduce((a, k) => a + 2 ** level(k), 0);
  task = all.find((k) => (n -= 2 ** level(k)) < 0) || all[0];
  want = learn == 'first' ? word(task)[0] : task;
  plus = (1 + Math.random() * (want - 1)) | 0;
  slipped = false;
}
const question = () =>
  learn == 'cnt'
    ? tr('Скільки яблук?', 'How many apples?')
    : learn == 'sum'
      ? tr(`Скільки буде ${plus} плюс ${want - plus}?`, `What is ${plus} plus ${want - plus}?`)
      : learn == 'first'
        ? tr(`З якої літери починається слово ${word(task)}?`, `Which letter does ${word(task)} start with?`)
        : '';
const clipKeys = () =>
  learn == 'cnt'
    ? ['count']
    : learn == 'sum'
      ? ['num' + plus, 'plus', 'num' + (want - plus)]
      : learn == 'first'
        ? ['word' + task]
        : ['find', learn + want];
const ask = () => {
  if (talking()) {
    after = ask;
    return;
  }
  if (!speak(...clipKeys()))
    say(
      question() ||
        (learn == 'hue'
          ? tr(`Знайди ${named(want)} колір`, `Find the ${named(want)} one`)
          : learn == 'num'
            ? tr(`Знайди число ${want}`, `Find the number ${want}`)
            : tr(`Знайди літеру ${want}`, `Find the letter ${want}`)),
    );
};
const apple = (x, y, s, c = '#e8323f') =>
  at(x, y, s, () => {
    elo(0, 0, 9, 9, c);
    path('M0 -8 Q1 -14 5 -15');
    el(-3, -3, 2.4, 2.4, '#fff9');
  });
function taskDraw() {
  const x = CX,
    y = HOR * 0.6;
  if (!question()) return board(want, x, y, S * 1.7, true);
  at(x, y, S * 1.25, () => {
    path('M-70 -36 L70 -36 L70 36 L-70 36Z', '#fffaf0');
    const text = (t, y, z) => {
        g.font = `800 ${z}px system-ui,sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = '#3a1d5c';
        g.fillText(t, 0, y, 130);
      },
      row = (n, x0, y0, d, s, c) => {
        for (let i = 0; i < n; i++) apple(x0 + i * d, y0, s, c);
      };
    if (learn == 'cnt') {
      const n = +want,
        a = Math.min(5, n);
      row(a, -(a - 1) * 12.5, n > 5 ? -13 : 2, 25, 1.05);
      row(n - a, -(n - a - 1) * 12.5, 19, 25, 1.05);
    } else if (learn == 'sum') {
      text(`${plus} + ${want - plus}`, -14, 34);
      const d = Math.min(15, 120 / want);
      row(+want, (-(want - 1) * d) / 2, 20, d, 0.62);
      row(want - plus, (-(want - 1) * d) / 2 + plus * d, 20, d, 0.62, '#6cc52f');
    } else {
      at(0, 16, 0.29, () => animal(task, { happy: 1 }));
      text('?' + word(task).slice(1), 25, 17);
    }
  });
}
function lesson(kind, quick) {
  if (asleep()) return sleepy();
  start(LAST + 1);
  learn = kind;
  found = clean = 0;
  hud();
  const go = () => {
      mode = 'learn';
      run = true;
      gn = [];
      next = 0.3;
      want = task = '';
    },
    L = LESSONS[kind];
  if (quick) {
    hush();
    $('box').hidden = true;
    return go();
  }
  box(
    tr(L[0], L[1]),
    (L[2]
      ? tr(L[2], L[3])
      : tr(
          'Угорі з’явиться знак. Знайди гномика з таким самим!',
          'A sign appears at the top. Find the gnome with the same one!',
        )) +
      ((aloud && voice()) ||
      clips[kind == 'cnt' ? 'count' : kind == 'sum' ? 'plus' : kind == 'first' ? 'word' + HERO[1] : kind + opened(kind)[0]]
        ? tr(' Торкнися знака вгорі, щоб почути його ще раз.', ' Tap the top sign to hear it again.')
        : ''),
    tr('Уперед!', 'Go!'),
    go,
    tr('На початок', 'Home'),
    home,
    'high',
  );
}
function learnStep(dt) {
  for (const q of gn) if (!q.good) q.t = Math.min(0.5, q.t + dt * 0.22);
  if (!gn.some((q) => !q.good) && (next -= dt) <= 0) {
    pickTask();
    const pool = SIGNS().filter((s) => s != want),
      three = [0, 0].map(() => pool.splice((Math.random() * pool.length) | 0, 1)[0]);
    three.splice((Math.random() * 3) | 0, 0, want);
    three.forEach((sym, i) => {
      spawn('n');
      Object.assign(gn.at(-1), { sym, x0: CX + (i - 1) * 185 * S, dir: i - 1 || (Math.random() < 0.5 ? -1 : 1) });
    });
    ask();
  }
}
function learnAt(x, y) {
  if (cool[0] > 0 || !run) return;
  cool[0] = 0.4;
  if (want && y < HOR * 0.95 && Math.abs(x - CX) < 90 * S) return ask();
  const q = gn.find((q) => {
    const p = pos(q);
    return !q.good && Math.abs(p.x - x) < 46 * S && y < p.y + 14 * S && y > p.y - 150 * p.s;
  });
  if (!q) return void poke(x, y);
  const p = pos(q);
  x = p.x;
  y = p.y - 45 * p.s;
  tilt[0] = Math.max(-0.32, Math.min(0.32, ((x - CX) / W) * 0.8));
  if (q.sym != want) {
    q.hit = 0.3;
    tone(300, 0.2, 'sine', 0.08, 220);
    slipped = true;
    grade(1);
    say(
      tr(`Це ${named(q.sym)}. `, `This is ${named(q.sym)}. `) +
        (question() || tr(`А де ${named(want)}?`, `Where is ${named(want)}?`)),
    );
    if (speak('no')) after = ask;
    return;
  }
  if (!slipped) {
    grade(-1);
    clean++;
  }
  speak('yes');
  beams.push({ ...hornTip(), x, y, l: 0.3, w: 3.6, me: 1 });
  burst(x, y, 30, 330);
  tune([523, 659, 784, 1047], 0.08);
  found++;
  for (const q of gn) if (!q.good) turnGood(q, pos(q));
  next = 1.2;
  hud();
  if (found >= LESSON) {
    run = false;
    ptrs.clear();
    const k = learn,
      o = stepOf(k);
    if (clean >= LESSON * 0.8) setStep(k, o + 1);
    else if (clean < LESSON * 0.4) setStep(k, o - 1); // піднімаємо голосно, спускаємо тихо
    box(
      tr('Молодець!', 'Well done!'),
      tr(`Знайдено: ${found} з ${LESSON}.`, `Found: ${found} of ${LESSON}.`) +
        (stepOf(k) > o
          ? '\n' +
            tr(`Сходинка ${stepOf(k) + 1} з ${STEPS}: далі буде більше!`, `Step ${stepOf(k) + 1} of ${STEPS}: more to find next!`)
          : ''),
      tr('Ще раз', 'Again'),
      () => lesson(k, true),
      tr('На початок', 'Home'),
      home,
    );
  }
}
const board = (t, x, y, s, word) =>
  at(x, y, s, () => {
    path('M-27 -25 L27 -25 L27 25 L-27 25Z', '#fffaf0');
    if (HUES[t]) {
      elo(0, word ? -5 : 0, 17, word ? 15 : 17, t);
      if (!word) return;
      t = named(t);
    }
    g.font = `800 ${word && t.length > 2 ? 10 : 38}px system-ui,sans-serif`;
    /* друковані літери: рукописна Л схожа на Λ */ g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#3a1d5c';
    g.fillText(t, 0, word && t.length > 2 ? 17 : 3, 50);
  });
