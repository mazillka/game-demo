/* Тихі бульбашки: гра без завдань, похвали й помилок. Торкнувся, і щось спокійно відбувається.
   Час гри на день рахуємо, як усюди */
const TONES = [262, 294, 330, 392, 440, 523, 587, 659];
// life: скільки секунд слід лишається; step: на якій відстані від пальця з'являється новий
const TOYS = {
  soap: {
    name: ['Бульбашки', 'Bubbles'],
    back: ['#cfe8ff', '#f3fbff'],
    life: Infinity,
    step: 46,
    draw({ r, a }) {
      const s = r * Math.min(1, 0.3 + a * 2);
      E(0, 0, s, s, '#ffffff66');
      P(`M${-s} 0 A${s} ${s} 0 1 1 ${s} 0 A${s} ${s} 0 1 1 ${-s} 0Z`, null, '#6fb6ffcc', 3);
      E(-s * 0.4, -s * 0.42, s * 0.2, s * 0.13, '#fff');
    },
  },
  glow: {
    name: ['Вогники', 'Lights'],
    back: ['#1c2350', '#3a4684'],
    life: 5,
    step: 26,
    draw({ r, a, c }) {
      g.globalAlpha = Math.max(0, 1 - a / 5) * 0.35;
      E(0, 0, r * 0.9, r * 0.9, c);
      E(0, 0, r * 0.5, r * 0.5, c);
      g.globalAlpha = Math.max(0, 1 - a / 5);
      E(0, 0, r * 0.18, r * 0.18, '#fff8ea');
    },
  },
  sand: {
    name: ['Пісок', 'Sand'],
    back: ['#f3dcae', '#ecd09a'],
    life: 40,
    step: 9,
    draw({ a, dx, dy }) {
      g.globalAlpha = Math.min(1, (40 - a) / 8);
      P(`M3 4 l${-dx} ${-dy}`, null, '#fbeccb', 24);
      P(`M0 0 l${-dx} ${-dy}`, null, '#d0ab6c', 20);
    },
  },
};
const GLOWS = ['#ffd23f', '#ff8fb0', '#7be0a0', '#8fc7ff', '#c9a6ff'],
  FULL = { soap: 22, glow: 260, sand: 900 }; // більше не треба ні телефону, ні очам
let toy = 'soap',
  dots = [],
  next = 0;
const fingers = new Map(), // кілька пальців або кілька дітей разом
  look = () => ({ toy, dots });
const add = (x, y, dx = 0, dy = 0) => {
  dots.push({ x, y, dx, dy, a: 0, r: (24 + Math.random() * 30) * U, c: GLOWS[(Math.random() * GLOWS.length) | 0] });
  if (dots.length > FULL[toy]) dots.shift();
};
const sing = (y) => tone(TONES[Math.max(0, Math.min(7, ((1 - y / H) * 8) | 0))], 0.5, 'sine', 0.05);
function touch(x, y, from) {
  if (toy == 'soap') {
    const i = dots.findLastIndex((d) => Math.hypot(d.x - x, d.y - y) < d.r + 10 * U);
    if (i >= 0) {
      dots.splice(i, 1);
      return sing(y);
    }
    if (from) return; // пальцем, що ковзає, лише лопаємо
  }
  add(x, y, from ? x - from.x : 0, from ? y - from.y : 0);
  if (!from) sing(y);
}
cv.addEventListener('pointerdown', (e) => {
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  touch(e.clientX, e.clientY);
});
addEventListener('pointermove', (e) => {
  const p = fingers.get(e.pointerId);
  if (!p || Math.hypot(e.clientX - p.x, e.clientY - p.y) < TOYS[toy].step * U) return;
  touch(e.clientX, e.clientY, p);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
});
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => fingers.delete(e.pointerId));
cv.addEventListener('keydown', (e) => {
  if (e.key != ' ' && e.key != 'Enter') return;
  e.preventDefault();
  touch(W * (0.1 + Math.random() * 0.8), H * (0.15 + Math.random() * 0.6));
});
function pick(k) {
  toy = k;
  dots = [];
  for (let i = 0; k == 'soap' && i < 9; i++) add(W * Math.random(), H * (0.12 + 0.66 * Math.random()));
  for (const b of $('toys').children) b.setAttribute('aria-pressed', b.dataset.toy == k);
}
const out = () => location.assign('../');
function step(dt) {
  if ($('card').open) return;
  if (asleep())
    return card(
      tr('Час відпочити', 'Time to rest'),
      tr('На сьогодні досить. Бульбашки теж лягають спати!', 'That is enough for today. The bubbles are going to sleep too!'),
      tr('Усі ігри', 'All games'),
      out,
      '',
      out,
      () => [70, 150, 215].forEach((x, i) => at(x, 100 + (i % 2) * 24, 1.3, () => TOYS.soap.draw({ r: 34 - i * 5, a: 1 }))),
    );
  tick(dt);
  for (const d of dots) d.a += dt;
  if (toy == 'soap') {
    if (!calm) for (const d of dots) d.y -= (14 + d.r * 0.2) * U * dt;
    dots = dots.filter((d) => d.y > -d.r);
    if ((next -= dt) < 0 && dots.length < 12) {
      next = 1.6;
      add(W * Math.random(), calm ? H * (0.12 + 0.66 * Math.random()) : H + 40 * U);
    }
  } else dots = dots.filter((d) => d.a < TOYS[toy].life);
}
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const q = g.createLinearGradient(0, 0, 0, H);
  TOYS[toy].back.forEach((c, i) => q.addColorStop(i, c));
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
  g.lineCap = g.lineJoin = 'round';
  for (const d of dots) {
    at(d.x, d.y, 1, () => TOYS[toy].draw(d));
    g.globalAlpha = 1;
  }
}
function resize() {
  W = innerWidth;
  H = innerHeight;
  DPR = Math.min(2, devicePixelRatio || 1);
  cv.width = W * DPR;
  cv.height = H * DPR;
  C = Math.min(W / 9, H / 13);
}
function home() {
  resize();
  pick(toy);
}
$('toys').append(
  ...Object.entries(TOYS).map(([k, t]) => {
    const b = document.createElement('button'),
      c = document.createElement('canvas'),
      was = g;
    c.width = c.height = 120;
    g = c.getContext('2d');
    E(60, 60, 58, 58, t.back[0]);
    const p = { r: 34, a: 0.5, c: '#ffd23f', dx: 44, dy: 0 };
    at(k == 'sand' ? 82 : 60, 60, 1, () => t.draw(p));
    g = was;
    b.dataset.toy = k;
    b.append(c);
    b.setAttribute('aria-label', tr(...t.name));
    b.onclick = () => {
      pick(k);
      say(tr(...t.name));
    };
    return b;
  }),
);
document.title = $('name').textContent = tr(...TITLES.bubble);
$('hub').setAttribute('aria-label', tr('Усі ігри', 'All games'));
$('snd').setAttribute('aria-label', tr('Звук', 'Sound'));
cv.setAttribute(
  'aria-label',
  tr('Гра без завдань. Пробіл додає бульбашку, вогник чи слід.', 'Play with no tasks. Space adds a bubble, a light or a mark.'),
);
window.bubble = { look };
run();
