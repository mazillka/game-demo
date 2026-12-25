/* ---------- час гри на день: далі киця засинає; рівень можна спокійно дограти ---------- */
let limit = 0,
  played = { d: '', s: 0 };
try {
  limit = +localStorage.getItem('veselka-limit') || 0;
  const p = JSON.parse(localStorage.getItem('veselka-played'));
  if (p?.d && p.s >= 0) played = p;
} catch {}
const today = () => new Date().toDateString(),
  asleep = () => limit > 0 && played.d == today() && played.s >= limit * 60;
function tick(dt) {
  const o = played.s;
  if (played.d != today()) played = { d: today(), s: 0 };
  played.s += dt;
  if (((o / 5) | 0) != ((played.s / 5) | 0)) keep('veselka-played', JSON.stringify(played));
  if (asleep() && mode == 'play' && lv > LAST) {
    over();
    return true;
  }
}
function sleepy() {
  from = -1;
  home();
  box(
    tr('Киця хоче спати', 'Kitty is sleepy'),
    tr('Було дуже весело! Приходь завтра.', 'That was fun! Come back tomorrow.'),
    tr('На добраніч', 'Good night'),
    () => {},
    '',
    null,
    'low',
  );
  speak('night');
}
function nightDraw(y, s) {
  g.fillStyle = '#1b1250a8';
  g.fillRect(0, 0, W, H);
  {
    const m = spots.find((q) => q.k == 'sun') || { x: W * 0.8, y: H * 0.17, r: 26 * S };
    el(m.x, m.y, m.r * 1.06, m.r * 1.06, '#ffe9a8');
  }
  for (let i = 0; i < 14; i++) el((i * 137.5) % W, ((((i * 61) % 40) + 4) / 100) * H, 1.8 * S, 1.8 * S, '#fff');
  drawCat(CX, y, s, 0);
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  for (let i = 0; i < 3; i++) {
    const t = calm ? i / 3 : (T * 0.3 + i / 3) % 1;
    g.globalAlpha = calm ? 1 : Math.sin(t * Math.PI);
    g.font = `800 ${(16 + t * 18) * S}px "Shantell Sans","Comic Sans MS",sans-serif`;
    g.fillText('Z', CX + (48 + t * 46) * s, y - (128 + t * 52) * s);
  }
  g.globalAlpha = 1;
}
// налаштування трьома частинами: гра, голос, для батьків
function sec(n) {
  [...$('stabs').children].forEach((b, i) => {
    b.textContent = [tr('Гра', 'Game'), tr('Голос', 'Voice'), tr('Батькам', 'Parents')][i];
    b.setAttribute('aria-pressed', i == n);
    b.onclick = () => sec(i);
  });
  document.querySelectorAll('.sec').forEach((p, i) => (p.hidden = i != n));
}
/* ---------- день народження ---------- */
const isBirthday = (d, b) => {
  const p = (n) => String(n).padStart(2, '0');
  if (b == '02-29' && new Date(d.getFullYear(), 1, 29).getMonth() != 1) b = '02-28';
  return b == `${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
const HAPPY = () => tr('З днем народження!', 'Happy birthday!');
function birthdayDraw(y) {
  confetti();
  [
    [-172, -190, 0],
    [-150, -120, 2],
    [172, -190, 3],
    [150, -120, 4],
  ].forEach(([x, dy, c], i) => balloon({ c, a: T * 0.5 + i, x: CX + x * S, y: y + dy * S + Math.sin(T + i) * 6 * S }));
  at(CX + 112 * S, y + 8 * S, S * 1.1, () => {
    elo(0, 0, 46, 9, '#fff');
    path('M-36 -2 L-36 -28 Q0 -20 36 -28 L36 -2 Q0 8 -36 -2Z', '#ff8fb0');
    path('M-26 -26 L-26 -48 Q0 -41 26 -48 L26 -26 Q0 -19 -26 -26Z', '#ffe9a8');
    el(0, -47, 26, 6, '#fff');
    for (const x of [-14, 0, 14]) {
      path(`M${x} -48 L${x} -62`);
      el(x, -67 + Math.sin(T * 9 + x), 3, 5, '#ff9a3c');
    }
  });
  g.save();
  g.translate(CX, H * 0.2);
  g.scale(1.5, 1.5);
  bubble(0, 0, HAPPY(), -0.03);
  g.restore();
}
const DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function birthdayText() {
  const [m, d] = birthday.split('-').map(Number),
    opt = (v, t) => new Option(t, v),
    n = DAYS[(+$('bm').value || m || 1) - 1];
  $('bl').textContent = tr('День народження', 'Birthday');
  $('bd').setAttribute('aria-label', tr('День', 'Day'));
  $('bm').setAttribute('aria-label', tr('Місяць', 'Month'));
  $('bm').replaceChildren(
    opt('', tr('місяць', 'month')),
    ...DAYS.map((_, i) => opt(i + 1, new Date(2024, i, 1).toLocaleDateString(tr('uk', 'en'), { month: 'long' }))),
  );
  $('bd').replaceChildren(opt('', tr('день', 'day')), ...Array.from({ length: 31 }, (_, i) => opt(i + 1, i + 1)));
  $('bm').value = m || '';
  $('bd').value = d || '';
}
for (const i of ['bd', 'bm'])
  $(i).onchange = () => {
    const m = +$('bm').value,
      d = +$('bd').value;
    if (m && d > DAYS[m - 1]) $('bd').value = DAYS[m - 1];
    birthday = m && d ? [m, +$('bd').value].map((n) => String(n).padStart(2, '0')).join('-') : '';
    keep('veselka-birthday', birthday);
    party = isBirthday(new Date(), birthday);
  };
