/* ---------- стан гри ---------- */
const LAST = LV.length - 1;
LV.push({
  k: 'picnic',
  en: { name: 'Endless game', place: 'Endless game' },
  name: 'Нескінченна гра',
  place: 'Нескінченна гра',
  gnomes: 1e9,
  every: 1.5,
  run: 6.5,
  small: 0.3,
  big: 0.2,
  king: 1,
  extra: 'ult',
}); // відкривається після перемоги над відьмою
let eng = false;
const tr = (uk, en) => (eng ? en : uk),
  tx = (L, f) => (eng ? L.en[f] : L[f]);
let mode = 'title',
  lv = 0,
  hp = HEALTH,
  T = 0,
  tm = 0,
  gn = [],
  beams = [],
  bits = [],
  made = 0,
  done = 0,
  next = 0,
  cool = [0, 0],
  wh = WITCH,
  hurt = 0,
  tilt = [0, 0],
  saved = 0,
  run = false,
  wx = 0,
  wy = 0,
  wp = 0,
  wflash = 0,
  rage = 0;
const ptrs = new Map(); // пальці на екрані
let learn = '',
  want = '',
  found = 0,
  duo = false,
  hero = 'cat',
  me = 'cat',
  combo = [0, 0],
  balls = [],
  pops = [],
  popped = 0,
  sides = [0, 0],
  met = '';
const heroes = () => (duo ? ['cat', me == 'cat' ? 'bear' : me] : [me]),
  off = (d) => (duo ? (d ? 70 : -70) * S : 0); // удвох: киця ліворуч, друг праворуч
let birthday = '',
  party = false; // birthday: 'ММ-ДД', без року
let easy = false,
  maxHp = HEALTH,
  reach = 0; // top: найдальший відкритий рівень, більший за LAST після перемоги над відьмою
const keep = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};
const store = (v) => {
  saved = v;
  keep('veselka2', v);
};
// новий гравець бачить лише «Грати»; решта з'являється після перших рівнів. Хто вже грав раніше, бачить усе
let all = false;
try {
  const a = localStorage.getItem('veselka-all');
  all = a === null ? ['veselka-v', 'veselka', 'veselka2', 'veselka-top'].some((k) => localStorage.getItem(k)) : a == '1';
  keep('veselka-all', +all);
} catch {
  all = true;
}
const NEED = [1, 3, 1, 1, 2],
  PRESENT = 2,
  ready = (n) => all || reach >= n; // NEED: скільки рівнів пройти, щоб з'явилася вкладка меню
// до слоника й жабки відьма була рівнем 10: переносимо її зірки, а хто вже переміг, той продовжує з нових друзів
try {
  if (!localStorage.getItem('veselka-v')) {
    if (+localStorage.getItem('veselka-top') > 9) {
      let a = [];
      try {
        a = JSON.parse(localStorage.getItem('veselka-stars')) || [];
      } catch {}
      a[LAST] = a[9] || 1;
      a[9] = 0;
      keep('veselka-stars', JSON.stringify(a));
      keep('veselka-top', 9);
      if (!+localStorage.getItem('veselka2')) keep('veselka2', 9);
    }
    keep('veselka-v', 2);
  }
} catch {}
try {
  const v = localStorage.getItem('veselka2');
  saved = v === null ? [0, 1, 2, 4, 5, 5, 0][+localStorage.getItem('veselka') || 0] : +v;
  if (!(saved > 0 && saved <= LAST)) saved = 0;
  reach = Math.max(saved, Math.min(LAST + 1, +localStorage.getItem('veselka-top') || 0));
  mute = localStorage.getItem('veselka-mute') == '1';
  easy = localStorage.getItem('veselka-easy') == '1';
  eng = localStorage.getItem('veselka-lang') == 'en';
  aloud = localStorage.getItem('veselka-aloud') == '1';
  birthday = localStorage.getItem('veselka-birthday') || '';
} catch {}
const pos = (q) => {
  const e = q.t * q.t * 0.55 + q.t * 0.45,
    z = q.k == 's' ? Math.sin(q.a * 5) * 34 * S * (1 - e) : 0;
  return {
    x: q.x0 + (CX + off(q.x0 > CX) - q.x0) * e + z,
    y: HOR + 30 * S + (CY - HOR - 30 * S) * e,
    s: S * (0.5 + 0.55 * e) * KIND[q.k].size,
  };
};
const FR = [
  ['bear', -175, 2],
  ['hare', -124, 8],
  ['hog', -150, -44],
  ['dog', 124, 8],
  ['fox', 175, 2],
  ['owl', -103, -46],
  ['pen', 150, -44],
  ['tiger', -180, -86],
  ['roo', 180, -86],
  ['frog', 103, -46],
  ['ele', -132, -92],
];
const spread = () => Math.min(1.7, W / S / 400);

function burst(x, y, n, sp = 220, stone) {
  if (calm) n = n >> 2;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU,
      v = sp * S * (0.3 + Math.random());
    bits.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 120 * S,
      l: 0.7 + Math.random() * 0.7,
      c: stone ? STONE[i % 3] : RB[i % 6],
      r: (stone ? 9 : 5) * S * (0.5 + Math.random()),
      stone,
      a,
    });
  }
}
// планшети й режим «Версія для ПК» на телефоні: кнопки ростуть разом із грою, а vmin і vh ділимо, бо zoom множить і їх
function zoomUI() {
  const z = matchMedia('(pointer:coarse)').matches ? Math.max(1, Math.min(W / 400, H / 620)) : 1,
    r = document.documentElement.style;
  r.setProperty('--vmin', Math.min(W, H) / 100 / z + 'px');
  r.setProperty('--vh', H / 100 / z + 'px');
  for (const i of ['hud', 'boss', 'title', 'skip', 'cap', 'box', 'map', 'set', 'room', 'shop', 'move', 'cert', 'rec', 'report'])
    $(i).style.zoom = z;
}
function resize() {
  const d = Math.min(2, devicePixelRatio || 1);
  if (d == DPR && W == innerWidth && H == innerHeight) return;
  DPR = d;
  W = innerWidth;
  H = innerHeight;
  zoomUI();
  cv.width = W * DPR;
  cv.height = H * DPR;
  S = Math.min(W / 400, H / 620);
  HOR = H * 0.38;
  CX = W / 2;
  CY = H * 0.94;
  cache = {};
  paint(key());
  drawn = false;
  if (!/title|house/.test(mode)) warmUp();
}
// малюнки рівня готуються наперед, по одному за кадр, щоб гра не смикалась, коли хтось з'являється вперше
let warm = [],
  drawn = false; // drawn: нерухомий кадр уже намальовано
function warmUp() {
  const L = LV[lv],
    w = (warm = []),
    kinds = ['n', ...(L.big ? ['b'] : []), ...(L.small ? ['s'] : []), ...(L.king ? ['k'] : []), ...(L.extra || '')],
    add = (k, o) => w.push(() => beast(k, o, -999, -999, 0.01)),
    gn = (o) => w.push(() => spr('gn' + JSON.stringify(o), GB, -999, -999, 0.01, () => gnome(o)));
  for (const k of kinds) for (const fr of [0, 1]) for (let h = 0; h < Math.min(3, KIND[k].hits); h++) gn({ k, fr, h });
  for (const k of heroes()) if (k != 'cat') add(k, { horn: 1 });
  if (lv < LAST) {
    for (let c = 0; c < 5; c++) add(L.k, { stone: 1, crack: c });
    add(L.k, { stone: 1, crack: 5 });
    add(L.k, { happy: 1, up: 1 });
  } else {
    for (const o of [{}, { good: 1 }]) w.push(() => hag(o, -999, -999, 0.01));
    for (const [k] of FR) {
      add(k, { horn: 1 });
      add(k, { horn: 1, happy: 1, up: 1 });
    }
  }
  for (const k of kinds) for (const fr of [0, 1]) for (let c = 0; c < 6; c++) gn({ k, fr, good: 1, c });
}
const paint = (k) => {
  k == 'house' ? houseScene() : scene(k);
  crayon(bg.getContext('2d'), bg.width, bg.height, /owl|witch|pen/.test(k) ? 0.1 : 0.24);
};
const key = () => (mode == 'title' || mode == 'story' ? 'hare' : mode == 'end' ? 'picnic' : mode == 'house' ? 'house' : LV[lv].k);
const HP = $('hp');
function hud() {
  [...HP.children].forEach((e, i) => (e.style.background = i < hp ? (hp > 6 ? '#4fd06b' : hp > 3 ? '#ffb03c' : '#ff4d5e') : ''));
  HP.setAttribute('aria-label', tr(`Здоров'я ${hp} з ${maxHp}`, `Health ${hp} of ${maxHp}`));
  const w = lv == LAST;
  HP.hidden = mode == 'pop' || !!learn;
  $('left').textContent =
    mode == 'pop'
      ? `${tr('Кульки', 'Balloons')}: ${popped} · ${Math.max(0, Math.ceil(BALLOONS - tm))}`
      : learn
        ? `${found} / ${LESSON}`
        : duo
          ? tr('Разом: ', 'Together: ') + score
          : w
            ? tr('Відьма', 'Witch')
            : lv > LAST
              ? tr('Рахунок: ', 'Score: ') + score
              : tr('Гномиків: ', 'Gnomes: ') + (LV[lv].gnomes - done);
  $('boss').hidden = !w;
  if (w) {
    const p = Math.max(0, wh / WITCH);
    $('power').style.width = p * 100 + '%';
    $('boss').setAttribute('aria-label', tr('Сила відьми', 'Witch power') + ` ${Math.round(p * 100)}%`);
  }
}
function face0() {
  const c = $('hag');
  c.width = c.height = 96;
  const x = c.getContext('2d'),
    old = g;
  g = x;
  at(46, 150, 0.98, () => witch({ sit: 1 }));
  g = old;
}
let onOk,
  onAlt,
  from = -1,
  lost = 0; // from: вкладка меню, звідки почали гру; туди й повернемось
const more = (t, f) => {
  $('redo').textContent = t;
  $('redo').hidden = false;
  $('redo').onclick = () => {
    hush();
    f();
  };
};
const menu = (n) => {
  tab(n);
  if (!$('map').open) $('map').showModal();
  $('map').focus();
  document.querySelector('.tab:not([hidden]) [aria-current]')?.scrollIntoView({ block: 'nearest' });
};
new MutationObserver(() => {
  $('pause').inert = $('title').inert = !$('box').hidden;
}).observe($('box'), { attributeFilter: ['hidden'] });
let demo = null;
const show = (f) => {
  demo = f;
  $('demo').hidden = false;
};
function box(t, p, ok, f, alt, fa, cls = '') {
  demo = null;
  $('demo').hidden = true;
  $('bt').textContent = t;
  const st = p.match(/^[★☆]{3}/)?.[0] || '';
  $('stars').hidden = !st;
  $('stars').replaceChildren(
    ...[...st].map((c) => {
      const e = document.createElement('span');
      e.textContent = '★';
      if (c == '★') e.className = 'on';
      return e;
    }),
  );
  if (st) {
    const n = st.split('★').length - 1;
    $('stars').setAttribute('aria-label', tr(`Зірочок: ${n} з 3`, `${n} of 3 stars`));
  }
  $('bp').textContent = p = p.slice(st.length).trim();
  $('ok').textContent = ok;
  onOk = f;
  $('redo').hidden = true;
  $('alt').hidden = !alt;
  $('alt').textContent = alt || '';
  onAlt = fa;
  $('box').className = cls;
  $('box').hidden = false;
  $('ok').focus({ preventScroll: true });
  say(`${t.replace(/[.!?]$/, '')}. ${p}`);
}
$('ok').onclick = () => {
  hush();
  $('box').hidden = true;
  onOk();
};
$('alt').onclick = () => {
  hush();
  $('box').hidden = true;
  onAlt();
};
function home() {
  hush();
  learn = '';
  party = isBirthday(new Date(), birthday);
  mode = 'title';
  run = true;
  gn = [];
  beams = [];
  bits = [];
  balls = [];
  pops = [];
  $('room').hidden = $('hud').hidden = $('boss').hidden = true;
  $('skip').hidden = $('cap').hidden = true;
  $('title').hidden = false;
  $('cont').hidden = !saved;
  texts();
  $('play').className = saved ? '' : 'go';
  paint('hare');
  if (from >= 0) {
    const n = from;
    from = -1;
    menu(n);
  }
}
function start(i, two = false, quick = false) {
  if (asleep()) return sleepy();
  if (i != lv) lost = 0;
  learn = '';
  duo = two;
  me = hero == LV[i].k ? 'cat' : hero;
  combo = [0, 0];
  sides = [0, 0];
  balls = [];
  pops = [];
  ptrs.clear();
  $('skip').hidden = $('cap').hidden = true;
  lv = i;
  mode = 'ready';
  run = false;
  hp = maxHp = easy ? EASY.health : HEALTH;
  HP.innerHTML = '<i></i>'.repeat(maxHp);
  mt = 0;
  gn = [];
  beams = [];
  bits = [];
  made = done = 0;
  next = 0.4;
  bonus = null;
  bonusIn = 6;
  slow = 0;
  turn = 0;
  turnIn = 4;
  shout = null;
  score = 0;
  wh = WITCH;
  rage = 0;
  wp = 0;
  tm = 0;
  hurt = 0;
  tilt = [0, 0];
  $('title').hidden = true;
  $('hud').hidden = false;
  paint(LV[i].k);
  hud();
  warmUp();
  const L = LV[i],
    go = () => {
      mode = 'intro';
      tm = 0;
      run = true;
      tune([523, 784], 0.12);
    };
  if (quick) return go();
  box(
    two ? tr('Граємо вдвох', 'Two players') : (i > LAST ? '' : `${tr('Рівень', 'Level')} ${i + 1}. `) + tx(L, 'place'),
    two
      ? tr(
          'Один гравець захищає ліву половину, другий праву. Торкайтеся екрана разом!',
          'One player guards the left half, the other the right. Tap at the same time!',
        )
      : i > LAST
        ? tr(
            `Гномики біжать дедалі швидше! Скільки проженеш? Рекорд: ${record}.`,
            `The gnomes keep getting faster! How many can you chase away? Best: ${record}.`,
          )
        : i == LAST
          ? tr(
              'У всіх друзів тепер є веселкова суперсила! Влучайте разом у відьму, щоб вона стала доброю.',
              'All your friends have rainbow powers now! Hit the witch together to make her kind.',
            )
          : tr(`Відьма перетворила ${L.who} на камінь. `, `The witch turned ${L.en.who} to stone. `) +
            (tx(L, 'hint') || tr('Прожени злих гномиків!', 'Chase the angry gnomes away!')) +
            (i || matchMedia('(pointer:coarse)').matches
              ? ''
              : tr(' На клавіатурі тисни пробіл.', ' On a keyboard, press Space.')),
    tr('Уперед!', 'Go!'),
    go,
    tr('На початок', 'Home'),
    home,
    'high',
  );
  if (DEMO[i] && !two) show((t) => demoDraw(DEMO[i], t));
  if (i <= LAST) speak('go');
}
const fresh = () => {
  if (asleep()) return sleepy();
  store(0);
  story();
};
$('play').onclick = () =>
  saved
    ? box(
        tr('Почати спочатку?', 'Start over?'),
        tr(
          'Історія почнеться з першого рівня. Відкриті рівні залишаться.',
          'The story starts from level 1. Unlocked levels stay open.',
        ),
        tr('Ні, назад', 'No, go back'),
        () => {},
        tr('Так, нова гра', 'Yes, new game'),
        fresh,
      )
    : fresh();
$('skip').onclick = () => start(0);
$('cont').onclick = () => start(saved);
const wave = () => {
  $('wave').style.display = mute ? 'none' : '';
  $('snd2').textContent = tr(`Звук: ${mute ? 'ні' : 'так'}`, `Sound: ${mute ? 'off' : 'on'}`);
};
wave();
$('snd').onclick = () => {
  mute = !mute;
  hush();
  keep('veselka-mute', +mute);
  wave();
};
const allText = () => {
  $('all').hidden = ready(Math.max(...NEED));
  $('all').textContent = tr('Відкрити все меню', 'Show the whole menu');
};
$('all').onclick = () => {
  all = true;
  keep('veselka-all', 1);
  texts();
  $('lang').focus();
};
const easyText = () => ($('easy').textContent = tr(`Легкий режим: ${easy ? 'так' : 'ні'}`, `Easy mode: ${easy ? 'on' : 'off'}`));
function texts() {
  document.documentElement.lang = tr('uk', 'en');
  document.title = document.querySelector('h1').textContent = tr('Киця Веселка', 'Rainbow Kitty');
  $('cont').textContent = `${tr('Продовжити: рівень', 'Continue: level')}\u00a0${saved + 1}`;
  $('play').textContent = reach || saved ? tr('Нова гра', 'New game') : tr('Грати', 'Play');
  $('lv').textContent = tr('Меню', 'Menu');
  $('lv').hidden = !ready(1);
  $('lv').toggleAttribute('data-new', unseen());
  $('map').setAttribute('aria-label', tr('Меню', 'Menu'));
  $('mx').textContent = tr('Закрити', 'Close');
  $('skip').textContent = tr('Пропустити', 'Skip');
  $('lang').textContent = tr('English', 'Українська');
  $('st').textContent = tr('Налаштування', 'Settings');
  $('sx').textContent = tr('Готово', 'Done');
  wave();
  allText();
  limitText();
  recText();
  report();
  sec(0);
  dailyText();
  $('vt').textContent = $('moveb').textContent = tr('Перенести прогрес', 'Move progress');
  $('v1').textContent = tr('Код цього телефона:', 'This phone’s code:');
  $('copy').textContent = tr('Скопіювати', 'Copy');
  $('v2').textContent = tr(
    'Або введи тут код з іншого телефона. Зірочки й наліпки додадуться до твоїх.',
    'Or enter a code from another phone here. Its stars and stickers are added to yours.',
  );
  $('codein').setAttribute('aria-label', tr('Код з іншого телефона', 'Code from another phone'));
  $('apply').textContent = tr('Додати', 'Add');
  $('ct').textContent = $('certb').textContent = tr('Грамота', 'Certificate');
  $('name').placeholder = tr('Впиши своє ім’я', 'Type your name');
  $('name').setAttribute('aria-label', tr('Ім’я', 'Name'));
  $('save').textContent = tr('Зберегти картинку', 'Save picture');
  $('vx').textContent = $('cx').textContent = tr('Закрити', 'Close');
  aloudText();
  birthdayText();
  $('deco').textContent = tr('Прикрасити', 'Decorate');
  $('out').textContent = $('px').textContent = tr('Закрити', 'Close');
  $('pt').textContent = tr('Прикрась дім', 'Decorate the house');
  for (const [i, uk, en] of [
    ['gear', 'Налаштування', 'Settings'],
    ['hub', 'Усі ігри', 'All games'],
    ['snd', 'Звук', 'Sound'],
    ['pause', 'Пауза', 'Pause'],
    ['c', 'Поле гри', 'Game field'],
  ])
    $(i).setAttribute('aria-label', tr(uk, en));
  easyText();
}
$('snd2').onclick = () => $('snd').click(); // налаштування для дорослих: кнопку тримають 3 секунди; клавіатура й читач екрана відкривають одразу
let hold = 0;
const settings = () => {
    letGo();
    $('tip').hidden = true;
    aloudText();
    limitText();
    recText();
    fileText();
    $('fs').textContent = '';
    sec(0);
    $('set').showModal();
  },
  letGo = () => {
    clearTimeout(hold);
    hold = 0;
    $('gear').className = '';
  };
$('gear').onpointerdown = () => {
  letGo();
  $('gear').className = 'hold';
  hold = setTimeout(settings, 3000);
};
for (const n of ['pointerleave', 'pointercancel', 'blur']) $('gear').addEventListener(n, letGo);
$('gear').onclick = (e) => {
  if (!e.detail) return settings();
  letGo();
  if ($('set').open) return;
  $('tip').textContent = tr('Для дорослих: потримай 3 секунди', 'For grown-ups: hold for 3 seconds');
  $('tip').hidden = false;
  setTimeout(() => ($('tip').hidden = true), 3000);
};
$('sx').onclick = () => $('set').close();
$('lang').onclick = () => {
  eng = !eng;
  keep('veselka-lang', eng ? 'en' : 'uk');
  texts();
};
$('easy').onclick = () => {
  easy = !easy;
  keep('veselka-easy', +easy);
  easyText();
};
// картка з малюнком: draw малює на полотні 144×144
function pic(draw) {
  const c = document.createElement('canvas'),
    old = g;
  c.width = c.height = 144;
  g = c.getContext('2d');
  draw();
  g = old;
  return c;
}
function card(draw, label, sub, off, go, on) {
  const b = document.createElement('button'),
    c = pic(draw),
    t = document.createElement('span');
  t.textContent = sub;
  b.append(c, label, t);
  b.disabled = off;
  if (on != null) b.setAttribute('aria-pressed', on);
  b.onclick = go;
  return b;
}
function picker(id, list, cur, draw, lock, set) {
  $(id).replaceChildren(
    ...list.map((w, i) =>
      card(
        () => draw(w[0]),
        tr(w[2], w[3]),
        lock(w) ? (w[1] ? `★ ${w[1]}` : `${tr('рівень', 'level')} ${i}`) : '',
        lock(w),
        () => {
          set(w[0]);
          wardrobe();
          $(id).children[i].focus();
        },
        cur == w[0],
      ),
    ),
  );
}
// червона крапка: у шафі є щось, чого ще не бачили
let seen = 0;
try {
  seen = +localStorage.getItem('veselka-seen') || 0;
} catch {}
const unseen = () => [...WEAR, ...SHOTS].some((w) => w[1] > seen && w[1] <= total());
function wardrobe() {
  seen = total();
  keep('veselka-seen', seen);
  $('lv').removeAttribute('data-new');
  const n = total(),
    need = (w) => n < w[1];
  $('ht').textContent = tr('Хто грає', 'Who plays');
  $('wt').textContent = `${tr('Вбрання киці', 'Kitty outfits')} · ★ ${n} ${tr('з', 'of')} ${(LAST + 1) * 3}`;
  $('sht').textContent = tr('Чим стріляти', 'Shots');
  picker(
    'heroes',
    [['cat', 0, 'Веселка', 'Kitty'], ...LV.slice(0, LAST).map((L) => [L.k, 0, L.name, L.en.name])],
    hero,
    (k) =>
      k == 'cat'
        ? drawCat(72, 138, 0.85, 0, { wear: 'none' })
        : at(72, 136, 0.8, () => animal(k, freed(k) ? { horn: 1 } : { stone: 1 })),
    (w) => w[0] != 'cat' && !freed(w[0]),
    (k) => {
      hero = k;
      keep('veselka-hero', k);
    },
  );
  picker(
    'wears',
    WEAR,
    wear,
    (k) => drawCat(72, 138, 0.85, 0, { wear: k }),
    need,
    (k) => {
      wear = k;
      keep('veselka-wear', k);
    },
  );
  picker(
    'shots',
    SHOTS,
    shot,
    (k) => {
      if (k == 'beam') rainbowArc(72, 104, 60, 8, 1);
      else
        [
          [40, 96],
          [72, 52],
          [104, 96],
        ].forEach(([x, y], i) => bead(k, x, y, 22, RB[i * 2]));
    },
    need,
    (k) => {
      shot = k;
      keep('veselka-shot', k);
    },
  );
}
function games() {
  const open = won(LAST) || reach > LAST,
    go = (f) => () => {
      $('map').close();
      $('box').hidden = true;
      from = 1;
      f();
    };
  const story = card(
    () => {
      drawCat(56, 132, 0.62, 0, { wear });
      at(118, 132, 0.62, () => gnome({ k: 'n' }));
    },
    tr('Звичайна гра', 'Main game'),
    `${tr('рівень', 'level')} ${saved + 1}`,
    false,
    go(() => {
      from = -1;
      saved ? start(saved) : fresh();
    }),
  );
  story.className = 'go wide';
  $('games').replaceChildren(
    story,
    card(
      () => {
        at(28, 128, 0.62, () => gnome({ k: 's' }));
        at(72, 134, 0.95, () => gnome({ k: 'k' }));
        at(118, 128, 0.7, () => gnome({ k: 'n' }));
      },
      tr('Нескінченна гра', 'Endless game'),
      open ? `${tr('Рекорд', 'Best')}: ${record}` : tr('після відьми', 'after the witch'),
      !open,
      go(() => start(LAST + 1)),
    ),
    card(
      () => {
        at(106, 134, 0.72, () => animal('bear', { happy: 1, horn: 1 }));
        drawCat(56, 134, 0.62, 0, { wear: 'none' });
      },
      tr('Удвох', 'Two players'),
      '',
      false,
      go(() => start(LAST + 1, true)),
    ),
  );
}
function lessons() {
  const L = (k, uk, en, draw) =>
    card(draw, tr(uk, en), tr(`${stepOf(k) + 1} з ${STEPS}`, `${stepOf(k) + 1} of ${STEPS}`), false, () => {
      $('map').close();
      $('box').hidden = true;
      from = 4;
      lesson(k);
    });
  $('lessons').replaceChildren(
    L('abc', 'Літери', 'Letters', () => board(tr('А', 'A'), 72, 72, 2.2)),
    L('num', 'Числа', 'Numbers', () => board('1', 72, 72, 2.2)),
    L('hue', 'Кольори', 'Colours', () =>
      at(72, 72, 2.2, () => {
        path('M-27 -25 L27 -25 L27 25 L-27 25Z', '#fffaf0');
        RB.forEach((c, i) => elo(((i % 3) - 1) * 16, i < 3 ? -9 : 9, 7, 7, c));
      }),
    ),
    L('cnt', 'Порахуй', 'Count', () => {
      apple(38, 92, 2.6);
      apple(106, 92, 2.6);
      apple(72, 44, 2.6);
    }),
    L('first', 'Перша літера', 'First letter', () => board(tr('А…', 'A…'), 72, 72, 2.2)),
    L('sum', 'Додай', 'Adding', () => board('1+2', 72, 72, 2.2)),
  );
}
function levels() {
  $('lvls').replaceChildren(
    ...LV.slice(0, LAST + 1).map((L, i) => {
      const n = stars[i] || 0,
        b = card(
          () =>
            at(i == LAST ? 62 : 72, 136, i == LAST ? 0.75 : 0.8, () =>
              i == LAST ? witch(won(i) ? { good: 1 } : {}) : animal(L.k, won(i) ? { happy: 1 } : { stone: 1 }),
            ),
          L.name ? tx(L, 'name') : tr('Відьма', 'Witch'),
          starText(n),
          i > reach && !won(i),
          () => {
            $('map').close();
            $('box').hidden = true;
            from = 0;
            start(i);
          },
        );
      b.lastChild.setAttribute('aria-label', tr(`зірочок: ${n} з 3`, `${n} of 3 stars`));
      b.lastChild.setAttribute('role', 'img');
      b.dataset.n = i + 1;
      if (i == saved) b.setAttribute('aria-current', 'true');
      return b;
    }),
  );
}
