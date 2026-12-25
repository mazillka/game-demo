/* ---------- грамота ---------- */
let who = '';
try {
  who = (localStorage.getItem('veselka-name') || '').slice(0, 24);
} catch {}
function certificate() {
  const c = $('paper'),
    old = g;
  g = c.getContext('2d');
  const w = 1200,
    h = 850,
    text = (t, y, size, f = INK) => {
      do g.font = `800 ${size}px "Shantell Sans","Comic Sans MS",sans-serif`;
      while (g.measureText(t).width > 900 && (size -= 4) > 20);
      g.fillStyle = f;
      g.fillText(t, w / 2, y);
    };
  g.fillStyle = '#fffaf0';
  g.fillRect(0, 0, w, h);
  RB.forEach((c, i) => {
    g.strokeStyle = c;
    g.lineWidth = 9;
    g.strokeRect(14 + i * 9, 14 + i * 9, w - 28 - i * 18, h - 28 - i * 18);
  });
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  text(tr('Грамота', 'Certificate'), 140, 96, '#ff4f93');
  text(who || '…', 262, 84, '#3a1d5c');
  text(tr('за порятунок усіх друзів', 'for rescuing every friend'), 350, 44);
  text(`★ ${total()} ${tr('з', 'of')} ${(LAST + 1) * 3}`, 418, 50, '#965800');
  FR.forEach(([k], i) => {
    const x = i < 5 ? 112 + i * 78 : 752 + (i - 5) * 66;
    at(x, i % 2 ? 760 : 700, 0.95, () => animal(k, { happy: 1, up: i % 2 }));
  });
  drawCat(w / 2, 775, 1.6, 0);
  text(new Date().toLocaleDateString(tr('uk', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' }), 478, 30);
  g = old;
  c.setAttribute('aria-label', `${tr('Грамота', 'Certificate')}: ${who}`);
}
$('certb').onclick = () => {
  $('name').value = who;
  certificate();
  $('cert').showModal();
  $('cx').focus();
};
$('cx').onclick = () => $('cert').close();
$('name').oninput = () => {
  who = $('name').value.trim();
  keep('veselka-name', who);
  certificate();
};
async function saveFile(f) {
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] }))
    try {
      return await navigator.share({ files: [f] });
    } catch (e) {
      if (e.name == 'AbortError') return;
    }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(f);
  a.download = f.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 9000);
}
$('save').onclick = () => $('paper').toBlob((b) => saveFile(new File([b], 'veselka.png', { type: 'image/png' })));

const TABS = [levels, games, wardrobe, album, lessons],
  ICONS = [
    () => at(72, 196, 1.5, () => animal('bear', { happy: 1 })),
    () =>
      at(72, 58, 1.7, () => {
        path('M0 28 Q-7 38 0 48');
        elo(0, 0, 25, 30, RB[0]);
        el(-9, -11, 5, 8, '#fff9', 0.5);
      }),
    () => at(72, 340, 2.2, () => dress('crown')),
    () => bead('heart', 72, 74, 44, '#ff4f93'),
    () => board(tr('А', 'A'), 72, 72, 2),
  ];
function tab(n) {
  const names = [tr('Рівні', 'Levels'), tr('Ігри', 'Games'), tr('Шафа', 'Closet'), tr('Друзі', 'Friends'), tr('Вчусь', 'Learn')];
  [...$('tabs').children].forEach((b, i) => {
    b.replaceChildren(pic(ICONS[i]), names[i]);
    b.toggleAttribute('data-new', i == 2 && n != 2 && unseen());
    b.setAttribute('aria-pressed', i == n);
    b.hidden = !ready(NEED[i]);
    b.onclick = () => tab(i);
  });
  document.querySelectorAll('.tab').forEach((p, i) => (p.hidden = i != n));
  $('certb').disabled = !won(LAST);
  $('certb').replaceChildren(tr('Грамота', 'Certificate'));
  if (!won(LAST)) {
    const e = document.createElement('small');
    e.textContent = tr('після відьми', 'after the witch');
    $('certb').append(e);
  }
  TABS[n]();
}
$('lv').onclick = () => menu(0);
// торкнулися повз вікно: закриваємо його
for (const d of document.querySelectorAll('dialog'))
  d.addEventListener('click', (e) => {
    const r = d.getBoundingClientRect();
    if (e.target == d && e.detail && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom))
      d.close();
  });
$('mx').onclick = () => $('map').close();
$('map').onclose = hush;
function pause() {
  if (!run || !/play|intro|pop|learn/.test(mode)) return;
  run = false;
  ptrs.clear();
  box(
    tr('Пауза', 'Paused'),
    tr('Веселка чекає на тебе.', 'Rainbow Kitty is waiting for you.') +
      (mode == 'pop' || lv > LAST
        ? ''
        : ' ' + tr('Якщо вийти, цей рівень почнеться знову.', 'If you leave, this level starts again.')),
    tr('Грати далі', 'Keep playing'),
    () => (run = true),
    tr('На початок', 'Home'),
    home,
    'paused',
  );
  if (mode != 'pop') more(tr('Ще раз', 'Try again'), () => (learn ? lesson(learn, true) : retry()));
}
const paused = () => !$('box').hidden && $('box').className == 'paused';
/* ---------- кнопка «Назад» на телефоні: закриває верхнє вікно або ставить паузу, а не виходить із гри ---------- */
let inside = history.state == 'in';
const deep = () => mode != 'title' || !$('box').hidden || !!document.querySelector('dialog[open]');
const guard = () => {
  if (deep() && !inside) {
    inside = true;
    history.pushState('in', '');
  }
};
document.addEventListener('click', () => setTimeout(guard));
addEventListener('popstate', () => {
  inside = false;
  const d = [...document.querySelectorAll('dialog[open]')].at(-1);
  if (d) d.close();
  else if (paused() || (!$('box').hidden && mode == 'title')) $('ok').click();
  else if (!$('box').hidden) $('alt').click();
  else if (mode == 'story') home();
  else if (mode == 'house') $('out').click();
  else if (mode == 'title') return history.back();
  else pause();
  guard();
});
$('pause').onclick = pause;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pause();
    hush();
  }
});
