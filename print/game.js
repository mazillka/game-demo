/* Аркуші для друку: розмальовки, прописи, картки. Кожен аркуш малюється на полотні A4, тож друкує його сам браузер.
   Розмальовка це ті самі малюнки гри, лише замість кольорів білий папір і темний контур */
const A4 = [1240, 1754], // 150 точок на дюйм
  sheet = $('sheet');
sheet.width = A4[0];
sheet.height = A4[1];
art = ''; // стиль із налаштувань для друку не годиться
g = sheet.getContext('2d', { alpha: false });
let bare = false; // малюємо без кольорів
for (const [k, ink] of [
  ['fillStyle', (c) => (c == INK || !inked(c) ? (c == INK ? INK : '#0000') : '#fff')],
  ['strokeStyle', () => (glue == 1 ? '#fff' : INK)],
]) {
  const own = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, k);
  Object.defineProperty(g, k, { get: own.get, set: (c) => own.set.call(g, bare && typeof c == 'string' ? ink(c) : c) });
}
const outline = (f) => {
  bare = true;
  f();
  bare = false;
};
const write = (s, x, y, size, font = '"Shantell Sans",system-ui', align = 'center') => {
  g.font = `800 ${size}px ${font},sans-serif`;
  g.textAlign = align;
  g.textBaseline = 'alphabetic';
};
const text = (s, ...a) => (write(s, ...a), (g.fillStyle = INK), g.fillText(s, a[0], a[1]));
// порожня літера: full це суцільний контур, інакше пунктир, щоб обводити
const hollow = (s, x, y, size, full) => {
  write(s, x, y, size, 'system-ui');
  g.lineWidth = full ? 7 : 4;
  g.strokeStyle = full ? INK : '#9aa3b5';
  g.setLineDash(full ? [] : [10, 11]);
  g.strokeText(s, x, y);
  g.setLineDash([]);
};
const parts = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n)),
  big = (s) => s[0].toUpperCase() + s.slice(1),
  things = Object.entries(SETS).filter(([k]) => !/digits|colours/.test(k)),
  ALL = things.flatMap(([, s]) => s),
  called = (c) => tr(c[0], c[1]);
// рядки, у яких обводять той самий знак
function rows(s, from, size, step) {
  for (let y = from; y < 1650; y += step) {
    g.fillStyle = '#c9d6e6';
    g.fillRect(90, y + 6, 1060, 3);
    write(s, 0, 0, size, 'system-ui');
    const w = Math.max(size * 0.95, g.measureText(s).width + 50);
    for (let x = 90 + w / 2; x + w / 2 <= 1150; x += w) hollow(s, x, y, size);
  }
}
// вісім карток, щоб вирізати
const deck = (s) =>
  s.forEach((c, i) => {
    const x = 60 + (i % 2) * 560,
      y = 57 + ((i / 2) | 0) * 410;
    g.setLineDash([14, 12]);
    g.lineWidth = 3;
    g.strokeStyle = '#9aa3b5';
    g.strokeRect(x, y, 560, 410);
    g.setLineDash([]);
    at(x + 280, y + 165, 2.7, c[2]);
    text(big(called(c)), x + 280, y + 370, 48);
  });
const KINDS = {
  colour: {
    name: ['Розмальовки', 'Colouring'],
    pages: things
      .flatMap(([, s]) => parts(s, 2))
      .map(
        (two) => () =>
          two.forEach((c, i) => {
            outline(() => at(620, 385 + i * 840, 5.2, c[2]));
            text(big(called(c)), 620, 725 + i * 840, 60);
          }),
      ),
  },
  letters: {
    name: ['Літери', 'Letters'],
    pages: LETTERS()
      .toSorted((a, b) => a.localeCompare(b, tr('uk', 'en')))
      .map((l) => () => {
        const c = ALL.find((c) => called(c)[0].toUpperCase() == l) ?? ALL.find((c) => called(c).toUpperCase().includes(l));
        hollow(l, 340, 560, 560, true);
        if (c) {
          outline(() => at(860, 350, 4.2, c[2]));
          text(big(called(c)), 860, 640, 56);
        }
        rows(l, 860, 170, 220);
      }),
  },
  numbers: {
    name: ['Числа', 'Numbers'],
    pages: TENS.map((n) => () => {
      hollow(n, 340, 560, +n > 9 ? 440 : 560, true);
      const apple = SETS.food.find((c) => c[1] == 'apple')[2];
      outline(() => {
        for (let i = 0; i < +n; i++) at(700 + (i % 4) * 130, 200 + ((i / 4) | 0) * 160, 1.2, apple);
      });
      rows(n, 860, 170, 220);
    }),
  },
  cards: {
    name: ['Картки', 'Cards'],
    pages: things.map(
      ([, s]) =>
        () =>
          deck(s.slice(0, 8)),
    ),
  },
  asks: {
    name: ['План і прохання', 'Plan and requests'],
    pages: [ASKS, Object.values(DOINGS)].flatMap((s) => parts(s, 8)).map((s) => () => deck(s)),
  },
};
let kind = 'colour',
  page = 0;
function show() {
  const { pages } = KINDS[kind];
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.lineCap = g.lineJoin = 'round';
  g.fillStyle = '#fff';
  g.fillRect(0, 0, ...A4);
  pages[page]();
  $('num').textContent = tr(`Аркуш ${page + 1} з ${pages.length}`, `Sheet ${page + 1} of ${pages.length}`);
  $('back').disabled = !page;
  $('next').disabled = page == pages.length - 1;
  for (const b of $('kinds').children) b.setAttribute('aria-pressed', b.dataset.kind == kind);
}
const go = (d) => {
  page += d;
  show();
};
$('kinds').innerHTML = Object.keys(KINDS)
  .map((k) => `<button data-kind="${k}">${tr(...KINDS[k].name)}</button>`)
  .join('');
for (const b of $('kinds').children)
  b.onclick = () => {
    kind = b.dataset.kind;
    page = 0;
    show();
  };
$('back').onclick = () => go(-1);
$('next').onclick = () => go(1);
$('go').onclick = () => print();
document.title = document.querySelector('h1').textContent = tr('Аркуші для друку', 'Sheets to print');
$('back').setAttribute('aria-label', tr('Попередній аркуш', 'Previous sheet'));
$('next').setAttribute('aria-label', tr('Наступний аркуш', 'Next sheet'));
$('go').textContent = tr('Друкувати', 'Print');
$('how').textContent = tr(
  'Немає принтера поруч? У вікні друку можна зберегти аркуш як PDF.',
  'No printer nearby? The print window can save the sheet as a PDF.',
);
sheet.setAttribute('aria-label', tr('Аркуш для друку', 'Sheet to print'));
$('hub').setAttribute('aria-label', tr('Усі ігри', 'All games'));
show();
// напис малюємо ще раз, коли шрифт уже завантажився
document.fonts.load('800 40px "Shantell Sans"', 'Аа').then(show, () => {});
