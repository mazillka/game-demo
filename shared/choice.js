/* Гра-запитання на shared/levels.js: герой питає, унизу кілька відповідей.
   deal(рівень) дає завдання: { say: [українською, in English], picks: [{ draw, word }], right: номер відповіді };
   ще може бути: again (що сказати після помилки), done (що сказати після відповіді), before (що грає перед відповіддю, секунди).
   Помилка нічого не псує: чуємо, що саме взяли, і запитання лишається */
const ROUNDS = 4;
let Q = null, // завдання
  round = 0,
  gone = [], // уже відкинуті відповіді
  misses = 0,
  t0 = 0, // час від початку завдання
  good = 0, // час після правильної відповіді
  spots = [],
  pal = { x: 0, y: 0, s: 1 }, // герой, ноги в точці x, y
  board = { x: 0, y: 0, r: 100 }; // де показуємо те, про що питаємо
function start(i) {
  round = 0;
  Q = null;
  serve(i);
}
function serve(i = lv) {
  const was = Q && tr(...Q.say);
  // те саме двічі поспіль не питаємо
  for (let k = 0; k < 20; k++) {
    Q = deal(LEVELS[i], round);
    if (tr(...Q.say) != was) break;
  }
  gone = [];
  misses = t0 = good = 0;
  place();
}
function place() {
  const wide = W > H,
    top0 = 62 * U,
    n = mode == 'title' ? 0 : (Q?.picks.length ?? 0);
  spots = n ? tray(n) : [];
  const low = n ? spots[0].y - spots[0].r * 1.35 : H - 12 * U,
    h = low - top0;
  pal = { x: W * (wide ? 0.2 : 0.27), y: low, s: Math.min(h / 400, W / (wide ? 900 : 560)) };
  board = { x: W * (wide ? 0.6 : 0.66), y: top0 + h * (wide ? 0.5 : 0.42), r: Math.min(h * 0.44, W * (wide ? 0.2 : 0.29)) };
}
const waiting = () => t0 < (Q.before ?? 0); // звуки ще грають, відповідати рано
const look = () => ({ Q, round, gone, spots, misses, good, pal, board, waiting: !!Q && waiting() });
function ask() {
  tell(tr(...Q.say));
  say(tr(...Q.say), true); // без запитання вголос грати не можна
}
function repeat() {
  t0 = idle = 0;
  ask();
}
// відповідь правильна: радіємо й ідемо далі
function yes(x, y) {
  good = 0.001;
  tune([523, 659, 784], 0.09);
  burst(x, y, 16, ['#ffd23f', '#ff6f91', '#58b56c', '#6fb6ff']);
  if (Q.done) (tell(tr(...Q.done)), say(tr(...Q.done), true));
}
// taken: що взяли замість правильного
function no(taken) {
  misses++;
  slips++;
  tone(230, 0.15, 'sine', 0.07, 180);
  const t = [taken, tr(...(Q.again ?? Q.say))].filter(Boolean).join(' ');
  tell(t);
  say(t, true);
}
function choose(i) {
  if (!Q?.picks[i] || good || gone.includes(i) || waiting()) return;
  idle = 0;
  if (i == Q.right) return yes(spots[i].x, spots[i].y);
  gone.push(i);
  no(Q.picks[i].word && tr(...Q.picks[i].word));
}
function play(dt) {
  if (!t0) ask();
  const was = t0;
  t0 += dt;
  Q.sound?.(was, t0);
  if (idle > 11) repeat();
  if (!good || (good += dt) < 1.9) return;
  if (++round < ROUNDS) return serve();
  round = ROUNDS - 1;
  win();
}
const hinted = () => !good && !waiting() && (misses > 1 || idle > 6);
function answers() {
  spots.forEach((p, i) => {
    const mine = i == Q.right;
    g.globalAlpha = gone.includes(i) || (good && !mine) ? 0.3 : 1;
    button(p, good && mine, () => Q.picks[i].draw(i), 0.86);
    g.globalAlpha = 1;
    if (mine && hinted()) at(p.x + 12, p.y + p.r * 0.5, p.r / 62, hand);
  });
}
// скільки завдань уже зроблено
function dots() {
  for (let i = 0; i < ROUNDS; i++)
    E(W / 2 + (i - (ROUNDS - 1) / 2) * 20 * U, 30 * U, 6 * U, 6 * U, i < round + !!good ? '#ffd23f' : '#ffffff88');
}
// біла картка, на якій видно запитання
function sheet({ x, y, r }) {
  g.fillStyle = '#0002';
  g.beginPath();
  g.roundRect(x - r, y - r + 5 * U, r * 2, r * 2, r * 0.24);
  g.fill();
  g.fillStyle = '#fff8ea';
  g.beginPath();
  g.roundRect(x - r, y - r, r * 2, r * 2, r * 0.24);
  g.fill();
}
const write = (s, x, y, size, c = INK) => {
  g.font = `800 ${size}px "Shantell Sans",system-ui,sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = c;
  g.fillText(s, x, y);
};
const any = (a) => a[(Math.random() * a.length) | 0];
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  const i = near(spots, e);
  if (i >= 0) return choose(i);
  // торкнулися героя: питає ще раз
  if (!good && !waiting() && Math.hypot(e.clientX - pal.x, e.clientY - (pal.y - 150 * pal.s)) < 170 * pal.s) repeat();
});
addEventListener('keydown', (e) => mode == 'play' && e.target == cv && +e.key > 0 && choose(e.key - 1));
