/* Книжка з малюнками для tales/ і bible/. Гра має LEVELS із pages: [українською, англійською, малюнок у полі 360×300] і COVER: які
   рівні на титулі. */
document.body.insertAdjacentHTML(
  'beforeend',
  `<section id="page" hidden><p id="words" aria-live="polite"></p>
    <div>
      <button id="prev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button id="ear"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9q2 3 0 6M19 6q4 6 0 12"/></svg></button>
      <button id="next" class="go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
  </section>`,
);
const SKY = { day: '#bfe6fb', dry: '#ffe3a8', dusk: '#ffc4a3', night: '#2a3170', snow: '#c4dcf0' };
const HILL = {
  day: ['#a5d987', '#86c96a'],
  dry: ['#e3cf86', '#d3b965'],
  dusk: ['#b9b56a', '#96a256'],
  night: ['#3c5a7d', '#2f4a68'],
  snow: ['#eaf5fd', '#ffffff'],
};
function land(k, y = 200) {
  P('M0 0 H360 V300 H0Z', SKY[k]);
  if (k == 'night')
    for (let i = 0; i < 24; i++) E((i * 71 + 20) % 360, (i * 47 + 12) % 170, 1.6 + (i % 2), 1.6 + (i % 2), '#fff8ea');
  P(`M0 ${y} Q90 ${y - 40} 190 ${y - 6} Q280 ${y - 36} 360 ${y - 8} V300 H0Z`, HILL[k][0]);
  P(`M0 ${y + 40} Q180 ${y + 12} 360 ${y + 44} V300 H0Z`, HILL[k][1]);
}
const drops = (list) =>
  list.forEach(([x, y]) => P(`M${x} ${y - 10} Q${x + 9} ${y + 3} ${x} ${y + 7} Q${x - 9} ${y + 3} ${x} ${y - 10}Z`, '#4d9fe0'));
const glow = (x, y, r, c = '#fff3a8') => (E(x, y, r, r, c + '33'), E(x, y, r * 0.6, r * 0.6, c + '55'));

let sheet = 0, // сторінка
  dir = 0, // куди перегортається
  slide = 0, // 1 → 0, поки сторінка заїжджає
  B = { x: 0, y: 0, s: 1 };
const pages = () => LEVELS[lv].pages;
function start() {
  sheet = dir = slide = 0;
}
function place() {
  const wide = W > H,
    top0 = 66 * U,
    aw = wide ? W * 0.52 - 24 : W - 20,
    ah = wide ? H - top0 - 12 : H * 0.58 - top0 - 4;
  const s = Math.min(aw / 360, ah / 300);
  B = { s, x: (wide ? 12 : 10) + (aw - 360 * s) / 2, y: top0 + (ah - 300 * s) / 2 };
}
const look = () => ({ sheet, total: pages().length, words: $('words').textContent });
function show(first) {
  const [uk, en] = pages()[sheet];
  $('words').textContent = tr(uk, en);
  $('words').scrollTop = 0;
  $('prev').disabled = !sheet;
  $('ear').disabled = !reads();
  if (!first) tone(520, 0.12, 'sine', 0.05, 700);
  say(tr(uk, en));
}
function turn(d) {
  if (mode != 'play') return;
  if (sheet + d >= pages().length) return win();
  if (sheet + d < 0) return;
  sheet += d;
  dir = d;
  slide = calm ? 0 : 1;
  show();
}
function play(dt) {
  slide = Math.max(0, slide - dt * 4);
}
function scene() {
  const open = mode == 'play';
  if ($('page').hidden == open) {
    $('page').hidden = !open;
    if (open) show(true);
  }
  g.fillStyle = '#fff0c9';
  g.fillRect(0, 0, W, H);
  if (mode == 'title') return fan(COVER);
  g.save();
  g.translate(B.x, B.y);
  g.scale(B.s, B.s);
  P('M-5 -5 H365 V305 H-5Z', '#fff', INK, 5 / B.s);
  g.beginPath();
  g.rect(0, 0, 360, 300);
  g.clip();
  if (slide) {
    at(-dir * (1 - slide) * 360, 0, 1, pages()[sheet - dir][2]);
    at(dir * slide * 360, 0, 1, pages()[sheet][2]);
  } else if (LEVELS.frozen) still(lv + '-' + sheet, 0, 0, 360, 300, pages()[sheet][2], B.s);
  else pages()[sheet][2]();
  g.restore();
}
const portrait = (i, done) => {
  P('M34 0 H266 V194 H34Z', '#fff', done ? '#ffb52e' : INK, 5);
  g.save();
  g.beginPath();
  g.rect(39, 5, 222, 184);
  g.clip();
  at(39, 5, 222 / 360, LEVELS[i].pages[done ? 4 : 0][2]);
  g.restore();
};
$('next').onclick = () => turn(1);
$('prev').onclick = () => turn(-1);
$('ear').onclick = () => say($('words').textContent, true);
$('next').setAttribute('aria-label', tr('Далі', 'Next page'));
$('prev').setAttribute('aria-label', tr('Назад', 'Previous page'));
$('ear').setAttribute('aria-label', tr('Прочитати вголос', 'Read aloud'));
// малюнок можна гортати пальцем
let from = null;
cv.addEventListener('pointerdown', (e) => (from = e.clientX));
cv.addEventListener('pointerup', (e) => {
  const d = from == null ? 0 : e.clientX - from;
  from = null;
  if (Math.abs(d) > 40) turn(d < 0 ? 1 : -1);
});
addEventListener('keydown', (e) => (e.key == 'ArrowRight' ? turn(1) : e.key == 'ArrowLeft' && turn(-1)));
keys(() => turn(1));
