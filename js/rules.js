function hurtWitch(n, x, y) {
  wh -= n;
  wflash = 0.2;
  burst(x, y, 14);
  tone(200, 0.2, 'sawtooth', 0.06, 420);
  hud();
  if (wh <= 0) win();
  else if (wh <= (WITCH * (2 - rage)) / 3) {
    rage++;
    tune([330, 262, 196], 0.12);
    for (let i = 0; i < 3 + rage; i++) spawn(i % 2 ? 's' : 'n');
  }
}
// у битві з відьмою друзі допомагають по черзі: push відштовхує гномиків, grab ловить найближчого, ice сповільнює, heal лікує, hit б'є відьму
const POWER = {
  bear: ['push', 'Гр-р-р!', 'Grrr!'],
  hare: ['heal', 'Морквинка!', 'Carrot!'],
  hog: ['hit', 'Голки!', 'Spikes!'],
  dog: ['heal', 'Гав!', 'Woof!'],
  fox: ['grab', 'Хап!', 'Gotcha!'],
  owl: ['ice', 'Угу-у!', 'Hoo-hoo!'],
  pen: ['ice', 'Бр-р-р!', 'Brrr!'],
  tiger: ['grab', 'Р-р-р!', 'Roar!'],
  roo: ['hit', 'Бум!', 'Boom!'],
  frog: ['grab', 'Ква!', 'Ribbit!'],
  ele: ['push', 'Пш-ш-ш!', 'Splash!'],
};
let turn = 0,
  turnIn = 4,
  shout = null;
function help() {
  const F = friends(),
    f = F[turn++ % F.length];
  power(f.k, f.x, f.y - 60 * S);
}
// та сама сила, коли друг б'ється поруч із кицею або замість неї
function power(k, x0, y0) {
  const [p] = POWER[k],
    foes = gn.filter((q) => !q.good && !q.off).sort((a, b) => b.t - a.t);
  shout = { k, l: 1.4 };
  tone(440, 0.2, 'triangle', 0.09, 880);
  burst(x0, y0, 8, 160);
  if (p == 'push')
    for (const q of foes) {
      q.t = Math.max(0, q.t - 0.2);
      const c = pos(q);
      burst(c.x, c.y - 40 * c.s, 5, 140);
    }
  else if (p == 'grab') {
    const q = foes[0];
    if (q) {
      const c = pos(q);
      beams.push({ x0, y0, x: c.x, y: c.y - 45 * c.s, l: 0.4, w: 2.5 });
      turnGood(q, c);
      done++;
      hud();
    }
  } else if (p == 'ice') slow = Math.max(slow, 2.5);
  else if (p == 'heal') {
    hp = Math.min(maxHp, hp + 1);
    hud();
  } else if (lv == LAST) {
    const x = wx,
      y = wy - 60 * S;
    beams.push({ x0, y0, x, y, l: 0.4, w: 4 });
    hurtWitch(3, x, y);
  } else
    for (const q of foes.slice(0, 2)) {
      const c = pos(q);
      beams.push({ x0, y0, x: c.x, y: c.y - 45 * c.s, l: 0.4, w: 3 });
      damage(q, 3);
    }
}
function turnGood(q, p) {
  score++;
  if (duo) sides[+(q.x0 > CX)]++;
  if (!met.includes(q.k)) {
    met += q.k;
    keep('veselka-met', met);
  }
  q.good = 1;
  q.gx = p.x;
  q.gy = p.y;
  q.gs = p.s;
}
function spawn(k) {
  const side = Math.random() * 2 - 1,
    K = KIND[k];
  made++;
  gn.push({
    t: 0,
    a: Math.random() * 3,
    k,
    x0: CX + side * Math.min(W / 2 - 24 * S, 430 * S),
    hp: K.hits,
    c: made % 6,
    dir: side < 0 ? -1 : 1,
    sp: ((K.speed * pace()) / LV[lv].run / (easy ? EASY.slow : 1)) * (0.92 + Math.random() * 0.16),
  });
}
function auto() {
  if (mode == 'learn') {
    const q = gn.find((q) => q.sym == want && !q.good);
    if (q) {
      const p = pos(q);
      learnAt(p.x, p.y - 45 * p.s);
    }
    return;
  }
  if (mode == 'pop') {
    const p = pops.reduce((a, b) => (!a || b.y < a.y ? b : a), null);
    if (p) shoot(p.x, p.y);
    return;
  }
  let b = null;
  const sb = balls.find((q) => q.t > 0.35);
  if (sb) return shoot(sb.x, sb.y);
  for (const q of gn) if (!q.good && !q.off && (!b || q.t > b.t)) b = q;
  if (bonus && !(b?.t > 0.5)) shoot(bonus.x, bonus.y);
  else if (lv == LAST && (!b || b.t < 0.5)) shoot(wx, wy - 60 * S);
  else if (b) {
    const p = pos(b),
      m = b.k == 's' && Math.random() < 0.4 ? 90 * S : 0;
    shoot(p.x + m, p.y - 45 * p.s);
  }
}
let stars = [],
  got = 0,
  gained = []; // зірочки: 3 за повне здоров'я наприкінці, 2 якщо лишилась хоча б половина здоров'я, інакше 1
const starText = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
try {
  const a = JSON.parse(localStorage.getItem('veselka-stars'));
  if (Array.isArray(a)) stars = a.map((n) => Math.max(0, Math.min(3, n | 0)));
} catch {}
const total = () => stars.reduce((a, n) => a + (n || 0), 0);
const LATER = [
  ,
  ['на початку гри тепер є меню', 'there is a menu on the first screen'],
  ['подарунок щодня й ігри «Вчусь» у меню', 'a present every day, and Learn games in the menu'],
  ['ігри для двох у меню', 'games for two in the menu'],
];
let later = null; // що відкрилося після цього рівня
const news = () =>
  (later ? '\n' + tr(`Нове: ${later[0]}!`, `New: ${later[1]}!`) : '') +
  (gained.length
    ? '\n' +
      tr(`Нове в шафі: ${gained.map((w) => w[2]).join(', ')}!`, `New in the closet: ${gained.map((w) => w[3]).join(', ')}!`)
    : '');
const won = (i) => i < reach || stars[i] > 0,
  freed = (k) => won(LV.findIndex((L) => L.k == k));
try {
  const w = localStorage.getItem('veselka-wear');
  if (WEAR.some(([k, n]) => k == w && total() >= n)) wear = w;
  const h = localStorage.getItem('veselka-shot');
  if (SHOTS.some(([k, n]) => k == h && total() >= n)) shot = h;
  const c = localStorage.getItem('veselka-hero');
  if (POWER[c] && freed(c)) hero = c;
  met = localStorage.getItem('veselka-met') || '';
} catch {}
const onward = () => {
    from = -1;
    start(lv + 1);
  },
  retry = () => {
    $('box').hidden = true;
    start(lv, duo, true);
  };
function win() {
  lost = 0;
  const had = total();
  got = hp >= maxHp ? 3 : hp >= maxHp / 2 ? 2 : 1;
  stars[lv] = Math.max(stars[lv] || 0, got);
  gained = [...WEAR, ...SHOTS].filter(([, n]) => n > had && n <= total());
  keep('veselka-stars', JSON.stringify(stars));
  bonus = null;
  slow = 0;
  mode = 'free';
  tm = 0;
  ptrs.clear();
  balls = [];
  gn.forEach((q) => {
    if (!q.good && !q.off) turnGood(q, pos(q));
  });
  later = null;
  if (lv <= reach && lv + 1 > reach) {
    reach = lv + 1;
    later = all ? null : LATER[reach];
  }
  keep('veselka-top', reach);
  store(lv < LAST ? Math.max(saved, lv + 1) : saved == LAST ? 0 : saved);
}
cv.addEventListener('pointerdown', (e) => {
  const x = e.clientX,
    y = e.clientY;
  if (mode == 'end') return firework(x, y);
  if (mode == 'title') {
    if (party) {
      firework(x, y);
      say(HAPPY());
    } else poke(x, y);
    return;
  }
  if (mode == 'house') return pet(x, y);
  ptrs.set(e.pointerId, { x, y });
  shoot(x, y);
});
addEventListener('pointermove', (e) => {
  if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => ptrs.delete(e.pointerId));
addEventListener('blur', () => ptrs.clear());
const keys = {};
addEventListener('keydown', (e) => {
  if (e.code == 'Space' && /play|intro|pop|learn/.test(mode) && run) {
    e.preventDefault();
    if (!e.repeat) auto();
    keys.s = 1;
  }
  if (e.code == 'Escape') {
    if (paused()) $('ok').click();
    else pause();
  }
});
addEventListener('keyup', (e) => {
  if (e.code == 'Space') keys.s = 0;
});

// киці дісталося; повертає true, якщо здоров'я скінчилось
function ouch(n) {
  hp -= n;
  hurt = 0.45;
  navigator.vibrate?.(80);
  tone(240, 0.3, 'sawtooth', 0.1, 90);
  hud();
  if (hp > 0) return false;
  over();
  return true;
}
function over() {
  run = false;
  ptrs.clear();
  const again = retry,
    A = tr('Ще раз', 'Try again'),
    B = tr('На початок', 'Home');
  if (duo)
    box(
      tr('Чудова команда!', 'Great teamwork!'),
      tr(
        `Разом ви прогнали гномиків: ${score}. Ліворуч: ${sides[0]}, праворуч: ${sides[1]}.`,
        `Gnomes chased away together: ${score}. Left: ${sides[0]}, right: ${sides[1]}.`,
      ),
      A,
      again,
      B,
      home,
    );
  else if (lv > LAST) {
    const best = score > record;
    if (best) {
      record = score;
      keep('veselka-best', record);
    }
    box(
      best ? tr('Новий рекорд!', 'New best score!') : tr('Чудова гра!', 'Great game!'),
      tr(`Прогнано гномиків: ${score}. Рекорд: ${record}.`, `Gnomes chased away: ${score}. Best: ${record}.`),
      A,
      again,
      B,
      home,
    );
  } else
    (box(
      tr('Ой, гномики втомили кицю!', 'Oh, the gnomes tired Kitty out!'),
      tr('Нічого, Веселка відпочила й готова спробувати ще раз.', 'No worries, she has rested and is ready to try again.') +
        (++lost > 1 && !easy ? ' ' + tr('Хочеш, щоб гномики були повільніші?', 'Want slower gnomes?') : ''),
      A,
      again,
      B,
      home,
    ),
      speak('lose'));
  if (!duo && lv <= LAST && lost > 1 && !easy)
    more(tr('Так, легше', 'Yes, easier'), () => {
      $('easy').click();
      retry();
    });
}
