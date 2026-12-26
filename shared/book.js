/* Книжка з малюнками для tales/ і bible/. Гра має LEVELS із pages: [українською, англійською, малюнок у полі 360×300].
   Титул: полиця з обкладинками, LEVELS.shelf */
document.body.insertAdjacentHTML(
  'beforeend',
  `<section id="page" hidden><p id="words" aria-live="polite"></p>
    <div>
      <button id="prev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button id="ear"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9q2 3 0 6M19 6q4 6 0 12"/></svg></button>
      <button id="auto"></button>
      <button id="next" class="go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
  </section>`,
);
fitUI(); // сторінка з'явилася вже після того, як решту збільшили
let sheet = 0, // сторінка
  dir = 0, // куди перегортається
  slide = 0, // 1 → 0, поки сторінка заїжджає
  B = { x: 0, y: 0, s: 1 };
/** @type {{ el: HTMLElement, i: number, from: number, to: number }[]} слова сторінки: номер речення і яка його частина */
let marks = [];
let auto = false, // книжка сама читає й гортає
  rest = 0,
  lamp = null; // не дає екранові згаснути, поки ніхто не торкається
const pages = () => LEVELS[lv].pages;
function setAuto(on) {
  auto = on;
  $('auto').innerHTML =
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${on ? 'M8 5v14M16 5v14' : 'M7 4l12 8-12 8z'}"/></svg>`;
  $('auto').setAttribute('aria-label', on ? tr('Зупинити', 'Pause') : tr('Книжка читає сама', 'The book reads itself'));
  $('auto').classList.toggle('on', on);
  lamp?.release();
  lamp = null;
  if (on)
    navigator.wakeLock?.request('screen').then(
      (l) => (auto ? (lamp = l) : l.release()),
      () => {},
    );
}
function start() {
  setAuto(false);
  sheet = dir = slide = 0;
}
function place() {
  const wide = W > H,
    top0 = 66 * U,
    aw = wide ? W * 0.52 - 24 : W - 20,
    ah = wide ? H - top0 - 12 : H * (H < 640 ? 0.5 : 0.58) - top0 - 4;
  const s = Math.min(aw / 360, ah / 300);
  B = { s, x: (wide ? 12 : 10) + (aw - 360 * s) / 2, y: top0 + (wide ? (ah - 300 * s) / 2 : 0) };
  $('page').style.top = wide ? '' : (B.y + 300 * s) / U + 12 + 'px'; // текст одразу під малюнком
  fit();
}
// найбільші літери, з якими текст уміщується
function fit() {
  const el = $('words');
  let px = Math.min((W / U) * (W > H ? 0.036 : 0.075), 34);
  do el.style.fontSize = px + 'px';
  while (el.scrollHeight > el.clientHeight && --px >= 17);
}
// кожне слово окремо, щоб підсвітити те, яке звучить; скільки триває слово, судимо з його довжини
function lay(text) {
  let i = 0,
    n = 0;
  marks = [];
  $('words').replaceChildren(
    ...text.split(/(\s+)/).map((w) => {
      if (!w.trim()) return w;
      const el = document.createElement('span');
      el.textContent = w;
      marks.push({ el, i, from: n, to: (n += w.length + 1) });
      if (/[.!?…][»”")]*$/.test(w)) (i++, (n = 0));
      return el;
    }),
  );
  for (const m of marks) {
    const all = marks.findLast((k) => k.i == m.i).to;
    m.from /= all;
    m.to /= all;
  }
}
function follow() {
  const at0 = sounding && !sounding.done ? sounding.part() : -1;
  for (const m of marks) {
    const on = at0 >= 0 && m.i == sounding.i && at0 >= m.from && at0 < m.to;
    if (on && !m.el.className) m.el.scrollIntoView({ block: 'nearest' });
    m.el.className = on ? 'now' : '';
  }
}
const look = () => ({ sheet, total: pages().length, words: $('words').textContent });
function show(first) {
  const [uk, en] = pages()[sheet];
  lay(tr(uk, en));
  fit();
  rest = 0;
  $('words').scrollTop = 0;
  $('prev').disabled = !sheet;
  $('ear').disabled = $('auto').disabled = !reads() || mute;
  if (!first) tone(520, 0.12, 'sine', 0.05, 700);
  say(tr(uk, en), auto);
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
  follow();
  if (auto && sounding?.done && (rest += dt) > 1) turn(1);
}
function scene() {
  const open = mode == 'play';
  if ($('page').hidden == open) {
    $('page').hidden = !open;
    if (open) (resize(), show(true));
    else setAuto(false);
  }
  g.fillStyle = '#fff0c9';
  g.fillRect(0, 0, W, H);
  if (mode == 'title') return;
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
$('auto').onclick = () => {
  setAuto(!auto);
  rest = 0;
  if (auto) say($('words').textContent, true);
  else hush();
};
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
