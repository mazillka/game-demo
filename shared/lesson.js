/* Навчання в нових іграх. Складність і успіхи спільні з «Кицею Веселкою» й видні на її сторінці для батьків.
   Програти не можна: помилка лише повторює запитання */
let kind = '', // abc, num, cnt, hue; порожньо, якщо це звичайна гра
  want = '',
  found = 0,
  clean = 0, // знайдено з першого разу
  slipped = false,
  goal = 10,
  lastMiss = -9,
  restart = null,
  picture = null;
const KIND = {
  abc: ['Літери', 'Letters', 'Знайди літеру, яку бачиш на табличці!', 'Find the letter shown on the sign!'],
  num: ['Числа', 'Numbers', 'Знайди число, яке бачиш на табличці!', 'Find the number shown on the sign!'],
  hue: ['Кольори', 'Colours', 'Знайди колір, який бачиш на табличці!', 'Find the colour shown on the sign!'],
  cnt: [
    'Порахуй яблука',
    'Count the apples',
    'Поклади в кузов стільки яблук, скільки на табличці, і натисни «Готово».',
    'Load as many apples as the sign says, then press Done.',
  ],
};

/* ---------- записи рідного голосу, зроблені в «Киці Веселці» ---------- */
const clips = {};
let clip = null,
  after = null; // що зробити, коли запис скінчиться
clipStore('readonly', (s) => s.getAllKeys())
  .then(async (k) => {
    const b = await clipStore('readonly', (s) => s.getAll());
    k.forEach((k, i) => (clips[k] = URL.createObjectURL(b[i])));
  })
  .catch(() => {});
function stopClip() {
  clip?.pause();
  clip = after = null;
}
// програє записи один за одним; false, якщо потрібного немає («Знайди» не обов’язкове)
function speak(...keys) {
  if (mute || keys.some((k) => k != 'find' && !clips[k])) return false;
  hush();
  keys = keys.filter((k) => clips[k]);
  const play = () => {
    const k = keys.shift();
    if (!k) {
      const f = after;
      clip = after = null;
      return f?.();
    }
    clip = new Audio(clips[k]);
    clip.onended = clip.onerror = play;
    clip.play().catch(() => {});
  };
  play();
  return true;
}

/* ---------- запитання ---------- */
function lessonButtons(kinds, start) {
  $('learn').replaceChildren(
    ...kinds.map((k) => {
      const b = document.createElement('button');
      if (k == 'hue') b.append(document.createElement('i'));
      else b.textContent = k == 'abc' ? tr('А', 'A') : k == 'cnt' ? '1 2' : '1';
      b.setAttribute('aria-label', tr(KIND[k][0], KIND[k][1]));
      b.onclick = () => start(k);
      return b;
    }),
  );
}
function startLesson(k, go, pic, n = 10) {
  kind = k;
  want = '';
  found = clean = 0;
  goal = n;
  restart = go;
  picture = pic;
  card(
    tr(KIND[k][0], KIND[k][1]),
    tr(KIND[k][2], KIND[k][3]),
    tr('Починаймо!', 'Let’s start!'),
    go,
    tr('На початок', 'Home'),
    leave,
    pic,
  );
}
const level = (s) => Math.max(-2, Math.min(3, +known[kind + s] || 0)),
  grade = (n) => {
    known[kind + want] = Math.max(-2, Math.min(3, level(want) + n));
    keep('veselka-learn', JSON.stringify(known));
  };
// обирає наступне запитання й повертає все, що відкрито на цій сходинці; що плутають, те випадає частіше
function pick() {
  const pool = (kind == 'hue' ? Object.keys(HUES) : kind == 'abc' ? LETTERS() : TENS).slice(0, SIZES[kind][stepOf(kind)]),
    all = pool.filter((s) => s != want);
  let n = Math.random() * all.reduce((a, s) => a + 2 ** level(s), 0);
  want = all.find((s) => (n -= 2 ** level(s)) < 0) || all[0];
  slipped = false;
  ask();
  return pool;
}
function ask() {
  if (clip && !clip.ended) return void (after = ask);
  const text =
    kind == 'cnt'
      ? tr(`Скільки яблук покласти? ${want}`, `How many apples? ${want}`)
      : kind == 'hue'
        ? tr(`Знайди колір: ${named(want)}`, `Find the colour ${named(want)}`)
        : kind == 'num'
          ? tr(`Знайди число ${want}`, `Find the number ${want}`)
          : tr(`Знайди літеру ${want}`, `Find the letter ${want}`);
  $('live').textContent = text;
  if (!(kind == 'cnt' ? speak('num' + want) : speak('find', kind + want))) say(text);
}
function miss(s) {
  if (T - lastMiss < 0.7) return;
  lastMiss = T;
  if (!slipped) grade(1);
  slipped = true;
  tone(300, 0.2, 'sine', 0.08, 220);
  const text =
    kind == 'cnt'
      ? tr(`У кузові ${s}. А треба ${want}.`, `There are ${s}. We need ${want}.`) +
        (+s > +want ? ' ' + tr('Торкнися кузова, щоб зняти зайве.', 'Tap the truck to take one off.') : '')
      : tr(`Це ${named(s)}. А де ${named(want)}?`, `This is ${named(s)}. Where is ${named(want)}?`);
  $('live').textContent = text;
  if (speak('no')) after = ask;
  else say(text);
}
// правильно; true, якщо це було останнє
function hit() {
  if (!slipped) {
    grade(-1);
    clean++;
  }
  found++;
  tune([523, 659, 784, 1047], 0.08);
  speak('yes');
  if (found < goal) return false;
  const k = kind,
    o = stepOf(k);
  if (clean >= goal * 0.8) setStep(k, o + 1);
  else if (clean < goal * 0.4) setStep(k, o - 1); // вгору голосно, вниз тихо
  const up =
    stepOf(k) > o
      ? ' ' +
        tr(`Сходинка ${stepOf(k) + 1} з ${STEPS}: далі буде більше!`, `Step ${stepOf(k) + 1} of ${STEPS}: more to find next!`)
      : '';
  card(
    tr('Молодець!', 'Well done!'),
    tr(`Знайдено: ${found} з ${goal}.`, `Found: ${found} of ${goal}.`) + up,
    tr('Ще раз', 'Again'),
    () => startAgain(),
    tr('На початок', 'Home'),
    leave,
    picture,
  );
  return true;
}
function startAgain() {
  if (asleep()) return rest();
  want = '';
  found = clean = 0;
  restart();
}
/* ---------- табличка зі знаком: центр у точці 0,0 ---------- */
function sign(s) {
  P('M-32 -40 H32 Q40 -40 40 -32 V32 Q40 40 32 40 H-32 Q-40 40 -40 32 V-32 Q-40 -40 -32 -40Z', '#fff8ea', '#c98a55', 5);
  if (HUES[s]) {
    E(0, 0, 28, 28, '#0002');
    return E(0, 0, 26, 26, s);
  }
  g.font = `800 ${s.length > 1 ? 50 : 60}px system-ui,sans-serif`; // друковані літери: рукописна Л схожа на Λ
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = INK;
  g.fillText(s, 0, 4);
}
// що шукаємо, назва кольору й скільки вже знайдено
function question(x, y, s, extra) {
  const word = kind == 'hue' ? named(want) : '';
  g.font = '800 25px "Shantell Sans",system-ui,sans-serif';
  const w = word ? g.measureText(word).width + 14 : extra ? 62 : 0; // табличка з підписом стоїть посередині разом
  at(x, y, Math.min(s, (W - 16) / (92 + w)), () => {
    g.translate(-w / 2, 0);
    sign(want);
    if (extra) at(82, 0, 1, extra);
    if (word) {
      g.font = '800 25px "Shantell Sans",system-ui,sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.lineWidth = 6;
      g.strokeStyle = '#fff8ea';
      g.strokeText(word, 52, 2);
      g.fillStyle = INK;
      g.fillText(word, 52, 2);
    }
    g.translate(w / 2, 0);
    for (let i = 0; i < goal; i++) E((i - (goal - 1) / 2) * 13, 54, 4.6, 4.6, i < found ? '#b8430f' : '#2f2a4a33');
  });
}
window.lessons = {
  clips,
  stepOf,
  setStep,
  known,
  get s() {
    return { kind, want, found, clean, goal };
  },
};
