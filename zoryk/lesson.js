/* Зорик навчає: відкопай потрібну літеру, число чи колір */
function lesson(k) {
  if (asleep()) return rest();
  begin(0);
  items = [];
  friend = gem = null;
  const go = () => {
    mode = 'dig';
    grow();
    next();
    cv.focus({ preventScroll: true });
  };
  startLesson(k, go, () => at(150, 120, 2, () => zoryk(0, 0)));
}
// земля заростає, щоб було що копати далі
function grow() {
  cell = cell.map((row, r) => row.map(() => (r ? '.' : ' ')));
  if (me.r) cell[me.r][me.x] = ' ';
}
function next() {
  const pool = pick();
  signs = signs.filter((s) => s.sym != want);
  const others = pool.filter((s) => s != want && !signs.some((q) => q.sym == s)).sort(() => Math.random() - 0.5);
  while (signs.length > Math.min(3, pool.length - 1)) signs.shift();
  bury(want);
  while (signs.length < Math.min(4, pool.length)) bury(others.pop());
}
function bury(sym) {
  const free = [];
  for (let r = 2; r < ROWS - 1; r++)
    for (let x = 0; x < COLS; x++)
      if ([me, ...signs].every((s) => Math.abs(s.r - r) + Math.abs(s.x - x) > 2)) free.push({ sym, r, x });
  const soil = free.filter((s) => cell[s.r][s.x] == '.'),
    from = soil.length ? soil : free;
  signs.push(from[(Math.random() * from.length) | 0]);
}
function dugUp() {
  const s = signs.find((s) => s.r == me.r && s.x == me.x);
  if (!s || s.sym != want) return;
  idle = 0;
  signs = signs.filter((q) => q != s);
  burst(cx(s.x), cy(s.r), 18, ['#ffd23f', '#fff8ea', '#ff6f91']);
  if (hit()) return void (mode = 'card');
  if (found % 4 == 0) grow();
  next();
}
function lessonDraw(s) {
  signs.forEach((q, i) => at(cx(q.x), cy(q.r) + (calm ? 0 : Math.sin(T * 3 + i) * C * 0.04), s * 1.25, () => sign(q.sym)));
  question(W / 2, Math.min(OY * 0.5, 150), Math.min(1.5, OY / 125));
}
