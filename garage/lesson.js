/* Гайка навчає: завантаж потрібну літеру чи фарбу або відрахуй яблука */
let cargo = [];
const bed = () => ({ x: CXX - 70 * Z, y: FLOOR - 118 * Z });
function lesson(k) {
  if (asleep()) return rest();
  begin(3);
  cargo = [];
  startLesson(
    k,
    () => {
      mode = 'load';
      $('cans').replaceChildren();
      $('ride').textContent = tr('Готово', 'Done');
      $('bar').hidden = kind != 'cnt';
      next();
      cv.focus({ preventScroll: true });
    },
    portrait(3, CARS[3].paint),
    k == 'cnt' ? 6 : 10,
  );
}
function next() {
  const pool = pick();
  if (kind == 'cnt') {
    cargo = [];
    parts = [0, 1, 2].map(() => ({ k: 'apple' }));
  } else {
    const others = pool.filter((s) => s != want).sort(() => Math.random() - 0.5);
    parts = [want, ...others.slice(0, 3)].sort(() => Math.random() - 0.5).map((sym) => ({ k: 'box', sym }));
  }
  shelf();
}
function loadUp(p, sure) {
  const b = bed();
  if (!sure && (Math.abs(p.x - b.x) > 125 * Z || Math.abs(p.y - b.y) > 110 * Z)) return;
  idle = 0;
  if (kind == 'cnt') {
    if (cargo.length >= 12) return;
    cargo.push('apple');
    [p.x, p.y] = [p.hx, p.hy + 30];
    tone(300 + cargo.length * 45, 0.18, 'sine', 0.12);
    const n = String(cargo.length);
    tell(n);
    if (!speak('num' + n)) say(n);
    return;
  }
  if (p.sym != want) return miss(p.sym);
  cargo.push(p.sym);
  burst(b.x, b.y, 16, [AMBER, '#fff8ea', '#ff6f91']);
  hit() ? (mode = 'card') : next();
}
// зайве яблуко можна зняти, торкнувшись кузова; торкнулися таблички, то питаємо ще раз
function tapLoad(e) {
  const b = bed();
  if (e.clientY < FLOOR - 210 * Z) return ask();
  if (kind != 'cnt' || !cargo.length || Math.abs(e.clientX - b.x) > 110 * Z || Math.abs(e.clientY - b.y) > 90 * Z) return;
  cargo.pop();
  tone(280, 0.15, 'sine', 0.1, 220);
  tell(String(cargo.length));
}
function counted() {
  if (mode != 'load') return;
  idle = 0;
  cv.focus({ preventScroll: true });
  if (cargo.length != want) return miss(String(cargo.length));
  burst(bed().x, bed().y, 20, ['#ff6f5a', LEAF, AMBER]);
  hit() ? (mode = 'card') : next();
}
function lessonDraw() {
  room();
  E(CXX, FLOOR + 4 * Z, 180 * Z, 12 * Z, '#0002');
  if (W > H) at(W * 0.07, FLOOR, Z * 1.05, () => nutty(calm ? 0 : Math.sin(T * 3) * 0.15));
  at(CXX, FLOOR, Z, () => {
    car(CARS[3], CARS[3].paint);
    const show = kind == 'cnt' ? cargo : cargo.slice(-4);
    show.forEach((s, i) =>
      kind == 'cnt'
        ? at(-134 + (i % 5) * 32, -124 - ((i / 5) | 0) * 30, 0.95, apple)
        : at(-128 + i * 38, -128, 0.42, () => sign(s)),
    );
    if (held && !calm) {
      g.setLineDash([9, 9]);
      P('M-150 -112 L-150 -196 L14 -196 L14 -112', null, '#b8430f', 4);
      g.setLineDash([]);
    }
  });
  for (const p of [...parts.filter((p) => p != held), ...(held ? [held] : [])]) {
    if (p != held) E(p.hx, p.hy, 56 * Z, 56 * Z, '#fff8ea66');
    at(p.x, p.y, Z * (p == held ? 1.15 : 1), p.sym ? () => sign(p.sym) : () => at(0, 0, 1.6, apple));
  }
  const y = Math.max(62 * U, FLOOR - 300 * Z);
  question(CXX, y, W > H ? 0.72 : 1.2, kind == 'cnt' ? () => at(0, 0, 1.5, apple) : null);
  if (idle > 12 && !held) {
    const p = parts.find((p) => !p.sym || p.sym == want),
      b = bed(),
      k = calm ? 1 : Math.min(1, ((T % 2.4) / 1.6) ** 1.5);
    if (kind == 'cnt' && cargo.length >= want) return;
    at(p.hx + (b.x - p.hx) * k + 14, p.hy + (b.y - p.hy) * k + 20, Math.max(0.55, Z * 0.7), hand);
  }
}
