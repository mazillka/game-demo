/* Пазл: перетягни шматочки на свої місця. Картинки складено з малюнків shared/pics.js. */
const REST = ['Шматочки сплять у коробці', 'The pieces are asleep in their box'];
// c×r: на скільки шматочків розрізано
const LEVELS = [
  {
    c: 2,
    r: 2,
    name: ['Лисеня надворі', 'The fox outdoors'],
    ask: [
      'Картинка розсипалася! Перетягни чотири шматочки на місця.',
      'The picture fell apart! Drag the four pieces into place.',
    ],
    end: ['Лисеня знову ціле й махає тобі лапкою!', 'The fox is whole again and is waving at you!'],
  },
  {
    c: 2,
    r: 2,
    name: ['Святковий торт', 'The party cake'],
    ask: ['Гості вже прийшли, а картинка в шматочках. Допоможи!', 'The guests are here, but the picture is in pieces. Help!'],
    end: [
      'Свято врятоване! Усім по шматочку. Торта, не пазла!',
      'The party is saved! A piece for everyone. Of cake, not of the puzzle!',
    ],
  },
  {
    c: 3,
    r: 2,
    name: ['Підводний світ', 'Under the sea'],
    ask: ['Шість шматочків попливли в різні боки. Злови їх!', 'Six pieces swam off in all directions. Catch them!'],
    end: ['Восьминіг тепер має всі свої руки. Перевір, їх вісім?', 'The octopus has all its arms again. Are there eight?'],
  },
  {
    c: 2,
    r: 3,
    name: ['На дорозі', 'On the road'],
    ask: ['Автобус розібрався на частини! Склади дорогу знову.', 'The bus came apart! Put the road back together.'],
    end: ['Біп-біп! Рух відновлено.', 'Beep beep! The traffic is moving again.'],
  },
  {
    c: 3,
    r: 3,
    name: ['Квіткова галявина', 'The flower meadow'],
    ask: ['Дев’ять шматочків! Почни з кутиків, так легше.', 'Nine pieces! Start with the corners, it is easier.'],
    end: ['Бджілка знайшла свою квітку й дякує: «Дз-з-з!»', 'The bee found her flower and says thank you: “Bzzz!”'],
  },
  {
    c: 3,
    r: 3,
    name: ['Політ до зірок', 'Flight to the stars'],
    ask: ['Ракета чекає, поки ти складеш для неї небо.', 'The rocket is waiting for you to put the sky together.'],
    end: ['Три, два, один… полетіли!', 'Three, two, one… lift-off!'],
  },
  {
    c: 3,
    r: 4,
    name: ['На фермі', 'On the farm'],
    ask: ['Дванадцять шматочків! Хто живе на цій фермі?', 'Twelve pieces! Who lives on this farm?'],
    end: ['Му-у! Кукуріку! Уся ферма дякує тобі.', 'Moo! Cock-a-doodle-doo! The whole farm thanks you.'],
  },
  {
    c: 4,
    r: 4,
    name: ['Зимовий день', 'A winter day'],
    ask: ['Найбільший пазл: шістнадцять шматочків. Ти зможеш!', 'The biggest puzzle: sixteen pieces. You can do it!'],
    end: ['Який ти майстер! Пінгвін плескає крильцями.', 'What a master you are! The penguin is clapping its wings.'],
  },
];
const ground = (sky, far, near, y = 200) => {
  P('M0 0 H300 V300 H0Z', sky);
  P(`M0 ${y} Q80 ${y - 46} 160 ${y - 8} Q240 ${y - 40} 300 ${y - 10} V300 H0Z`, far);
  P(`M0 ${y + 40} Q150 ${y + 8} 300 ${y + 44} V300 H0Z`, near);
};
// картинки в полі 300×300
const SCENES = [
  () => {
    ground('#bfe6fb', '#a5d987', '#86c96a');
    put('nature', 'sun', 246, 56, 0.9);
    put('nature', 'cloud', 66, 62, 0.95);
    put('nature', 'tree', 62, 186, 1.5);
    at(182, 272, 0.62, () => beast('fox', 0.01));
    put('nature', 'mushroom', 262, 250, 0.7);
  },
  () => {
    P('M0 0 H300 V300 H0Z', '#ffe0ea');
    for (let i = 0; i < 7; i++) P(`M${8 + i * 42} 0 h34 l-17 34Z`, ['#ff6f91', '#ffd23f', '#6fb6ff', '#58b56c'][i % 4]);
    at(62, 262, 0.52, () => beast('hare', 0.01));
    at(240, 262, 0.52, () => beast('bear', 0.01));
    P('M0 236 H300 V300 H0Z', '#c79bf0');
    P('M0 236 Q25 258 50 236 Q75 258 100 236 Q125 258 150 236 Q175 258 200 236 Q225 258 250 236 Q275 258 300 236', '#fff8ea');
    at(
      150,
      236,
      1,
      sticker(() => {
        P('M-56 0 V-52 H56 V0Z', '#a5713f');
        P('M-40 -52 V-92 H40 V-52Z', '#ffb3c8');
        P('M-56 -52 H56 V-40 Q42 -26 28 -40 Q14 -26 0 -40 Q-14 -26 -28 -40 Q-42 -26 -56 -40Z', '#fff8ea');
        for (const x of [-22, 0, 22])
          (P(`M${x} -92 V-114`, null, '#6fb6ff', 8),
            P(`M${x} -134 Q${x + 9} -122 ${x} -116 Q${x - 9} -122 ${x} -134Z`, '#ffb52e'));
      }, 4),
    );
    put('toys', 'balloon', 150, 62, 0.62);
  },
  () => {
    P('M0 0 H300 V300 H0Z', '#6cc3e6');
    P('M0 0 H300 V90 Q220 120 150 92 Q80 66 0 100Z', '#8fd6f2');
    P('M0 252 Q90 228 160 250 Q240 268 300 244 V300 H0Z', '#f3d99a');
    for (const [x, y, r] of [
      [40, 130, 6],
      [52, 108, 4],
      [268, 150, 6],
      [256, 128, 4],
      [150, 34, 5],
    ])
      E(x, y, r, r, '#ffffff99');
    P('M24 262 Q10 226 26 200 Q40 176 26 150 M282 262 Q296 226 280 196', null, '#4fa35b', 9);
    put('water', 'whale', 96, 66, 1.3);
    put('water', 'fish', 232, 92, 1);
    put('water', 'octopus', 176, 186, 1.35);
    put('water', 'crab', 78, 232, 0.95);
    put('water', 'starfish', 258, 262, 0.65);
  },
  () => {
    ground('#cfeefb', '#a9d98c', '#94cc78', 150);
    P('M0 196 H300 V262 H0Z', '#8a8fa3');
    P('M10 229 H50 M80 229 H120 M150 229 H190 M220 229 H260 M285 229 H300', null, '#fff8ea', 6);
    put('transport', 'hot-air balloon', 60, 66, 1.05);
    put('transport', 'plane', 214, 62, 1.25);
    put('nature', 'tree', 262, 142, 0.95);
    put('transport', 'bus', 92, 186, 1.4);
    put('transport', 'car', 222, 228, 1.1);
  },
  () => {
    ground('#d9f2fb', '#b5e08f', '#93cf70', 160);
    put('nature', 'sun', 42, 44, 0.8);
    put('nature', 'flower', 64, 210, 1.6);
    put('nature', 'flower', 232, 226, 1.3);
    put('nature', 'mushroom', 150, 248, 0.95);
    put('bugs', 'bee', 134, 82, 1.05);
    put('bugs', 'butterfly', 234, 90, 1.15, 0.15);
    put('bugs', 'ladybird', 148, 170, 0.75);
    put('bugs', 'caterpillar', 262, 276, 0.6);
    put('bugs', 'ant', 36, 280, 0.55);
  },
  () => {
    P('M0 0 H300 V300 H0Z', '#2a3170');
    for (let i = 0; i < 26; i++) E((i * 71 + 20) % 300, (i * 113 + 12) % 300, 2 + (i % 2), 2 + (i % 2), '#fff8ea');
    put('nature', 'moon', 62, 70, 1.05);
    at(
      236,
      66,
      0.8,
      sticker(() => (E(0, 0, 40, 40, '#f2a37a'), P('M-60 14 Q0 44 62 -14', null, '#c79bf0', 11)), 4),
    );
    put('transport', 'rocket', 156, 158, 2, 0.35);
    put('shapes', 'star', 66, 190, 0.55, 0.2);
    put('shapes', 'star', 254, 160, 0.4);
    P('M0 270 Q70 226 150 256 Q230 280 300 246 V300 H0Z', '#58b56c');
    E(60, 280, 16, 7, '#3f9b57');
    E(230, 284, 20, 7, '#3f9b57');
  },
  () => {
    ground('#cfeefb', '#c5e08a', '#a5d06a', 150);
    at(
      214,
      152,
      1,
      sticker(() => {
        P('M-62 0 V-64 H62 V0Z', '#ef4b45');
        P('M-74 -58 L0 -112 L74 -58Z', '#8a5a34');
        P('M-22 0 V-42 H22 V0Z', '#fff8ea');
        P('M-22 0 L22 -42 M22 0 L-22 -42', null, '#c9502f', 5);
      }, 4),
    );
    put('nature', 'cloud', 62, 48, 0.9);
    put('zoo', 'cow', 74, 142, 1.35);
    put('birds', 'rooster', 236, 226, 1.15);
    put('birds', 'chick', 160, 236, 0.7);
    put('animals', 'pig', 80, 246, 0.95);
  },
  () => {
    ground('#a9cdea', '#eaf5fd', '#ffffff', 170);
    for (let i = 0; i < 16; i++) E((i * 83 + 14) % 300, (i * 47 + 8) % 160, 4, 4, '#fff');
    at(
      66,
      214,
      1,
      sticker(
        () => (
          P('M-8 0 V-22 H8 V0Z', '#8a5f3c'),
          P('M0 -128 L34 -76 H18 L50 -18 H-50 L-18 -76 H-34Z', '#3f9b57'),
          P('M0 -128 L18 -100 Q8 -92 0 -100 Q-8 -92 -18 -100Z', '#fff')
        ),
        4,
      ),
    );
    at(
      224,
      250,
      1,
      sticker(() => {
        E(0, -34, 44, 40, '#fff');
        E(0, -98, 31, 29, '#fff');
        P('M-26 -118 H26 M-17 -120 V-148 H17 V-120Z', '#3b4668', '#3b4668', 8);
        P('M0 -98 L28 -92 L0 -88Z', '#ff9a3c');
        eye(-10, -106, 4.5);
        eye(12, -106, 4.5);
        P('M-26 -70 Q0 -58 26 -70', null, '#ef4b45', 13);
        E(0, -42, 5, 5, INK);
        E(0, -22, 5, 5, INK);
      }, 4),
    );
    put('birds', 'penguin', 134, 228, 1.2);
    put('nature', 'snowflake', 146, 56, 0.6);
  },
];
LEVELS.draw = (i) => at(-52, -52, 104 / 300, SCENES[i]);
// щоразу нова картинка з шести випадкових малюнків; розміри ростуть, як у рівнях
const SKIES = [
  ['#bfe6fb', '#a5d987', '#86c96a'],
  ['#ffd9b8', '#e9b872', '#d79a55'],
  ['#d6ccf5', '#b9a3e3', '#9d84d1'],
  ['#dff0fb', '#ffffff', '#e6eef8'],
];
LEVELS.endless = (n) => {
  const { c, r } = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, n + save.skill))],
    sky = shuffled(SKIES)[0],
    pics = shuffled(['animals', 'zoo', 'birds', 'garden', 'toys', 'food', 'transport', 'bugs'].flatMap((k) => SETS[k])).slice(
      0,
      5,
    );
  SCENES.free = () => {
    ground(...sky);
    pics.forEach((p, i) => at([64, 236, 150, 62, 238][i], [66, 62, 140, 226, 226][i], [0.9, 0.9, 1.15, 1.2, 1.2][i], p[2]));
  };
  return {
    c,
    r,
    name: ['Пазл без кінця', 'The Endless Jigsaw'],
    ask: ['Складай картинки, скільки хочеш! Щоразу буде нова.', 'Put pictures together as long as you like! Each one is new.'],
  };
};
let bits4 = [], // шматочки
  misses = 0,
  pic4 = null, // готова картинка на окремому полотні
  bx = 0,
  by = 0,
  B = 100, // сторона картинки
  cw = 1,
  ch = 1,
  small = 1; // у коробці шматочки менші
function start(i) {
  const L = LEVELS[i],
    side = () => (Math.random() < 0.5 ? 1 : -1),
    right = Array.from({ length: L.r }, () => Array.from({ length: L.c }, side)),
    down = Array.from({ length: L.r }, () => Array.from({ length: L.c }, side));
  misses = 0;
  held = null;
  bits4 = shuffled(
    Array.from({ length: L.r * L.c }, (_, j) => {
      const r = (j / L.c) | 0,
        c = j % L.c;
      // вушко сусіда входить у нашу ямку
      return {
        r,
        c,
        done: false,
        edge: [r ? -down[r - 1][c] : 0, c < L.c - 1 ? right[r][c] : 0, r < L.r - 1 ? down[r][c] : 0, c ? -right[r][c - 1] : 0],
      };
    }),
  );
}
// обрис шматочка від його лівого верхнього кута
function outline(p) {
  const m = Math.min(cw, ch),
    o = new Path2D(),
    sides = [
      [0, 0, cw, 0, 0, -1],
      [cw, 0, 0, ch, 1, 0],
      [cw, ch, -cw, 0, 0, 1],
      [0, ch, 0, -ch, -1, 0],
    ];
  o.moveTo(0, 0);
  sides.forEach(([x, y, dx, dy, nx, ny], i) => {
    const k = p.edge[i] * m,
      q = m / Math.hypot(dx, dy),
      at2 = (t, n) => [x + dx * (0.5 + (t - 0.5) * q) + nx * n * k, y + dy * (0.5 + (t - 0.5) * q) + ny * n * k];
    if (k) {
      o.lineTo(...at2(0.38, 0));
      o.bezierCurveTo(...at2(0.42, 0), ...at2(0.43, 0.06), ...at2(0.4, 0.11));
      o.bezierCurveTo(...at2(0.33, 0.26), ...at2(0.67, 0.26), ...at2(0.6, 0.11));
      o.bezierCurveTo(...at2(0.57, 0.06), ...at2(0.58, 0), ...at2(0.62, 0));
    }
    o.lineTo(x + dx, y + dy);
  });
  o.closePath();
  return o;
}
function place() {
  if (mode == 'title' || !bits4.length) return;
  const L = LEVELS[lv],
    wide = W > H,
    head = 64 * U;
  B = wide ? Math.min(H - 24, W * 0.46) : Math.min(W - 20, (H - head) * 0.55);
  bx = wide ? head + 8 : (W - B) / 2;
  by = wide ? (H - B) / 2 : head;
  cw = B / L.c;
  ch = B / L.r;
  pic4 = document.createElement('canvas');
  pic4.width = pic4.height = Math.ceil(B * DPR);
  const old = g;
  g = pic4.getContext('2d');
  g.scale((B * DPR) / 300, (B * DPR) / 300);
  SCENES[lv]();
  // шматочки малюємо раз: далі це просто картинки
  const pad = Math.min(cw, ch) * 0.28;
  for (const p of bits4) {
    p.path = outline(p);
    p.pad = pad;
    p.img = document.createElement('canvas');
    p.img.width = Math.ceil((cw + pad * 2) * DPR);
    p.img.height = Math.ceil((ch + pad * 2) * DPR);
    g = p.img.getContext('2d');
    g.scale(DPR, DPR);
    g.translate(pad, pad);
    g.save();
    g.clip(p.path);
    g.drawImage(pic4, -p.c * cw, -p.r * ch, B, B);
    g.restore();
    g.lineJoin = 'round';
    g.strokeStyle = '#fff';
    g.lineWidth = 5;
    g.stroke(p.path);
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.stroke(p.path);
  }
  g = old;
  // коробка з розсипаними шматочками
  const ax = wide ? bx + B + 14 : 8,
    ay = wide ? 62 * U : by + B + 12,
    aw = W - ax - 8,
    ah = H - ay - 8,
    n = bits4.length;
  let best = 0,
    cols = 1;
  for (let c = 1; c <= n; c++) {
    const s = Math.min(aw / c / (cw * 1.42), ah / Math.ceil(n / c) / (ch * 1.42), 1);
    if (s > best) ((best = s), (cols = c));
  }
  small = best;
  bits4.forEach((p, j) => {
    const rows = Math.ceil(n / cols),
      r = (j / cols) | 0,
      k = r == rows - 1 ? n - r * cols : cols;
    p.hx = ax + aw / 2 + ((j % cols) - (k - 1) / 2) * (aw / cols);
    p.hy = ay + ((r + 0.5) * ah) / rows;
    p.tx = bx + (p.c + 0.5) * cw;
    p.ty = by + (p.r + 0.5) * ch;
    if (p != held) ((p.x = p.done ? p.tx : p.hx), (p.y = p.done ? p.ty : p.hy));
    p.s = p.done ? 1 : small;
  });
}
const look = () => ({ pieces: bits4, misses, held, small, B, size: Math.min(cw, ch) });
function fits(p) {
  p.done = true;
  p.x = p.tx;
  p.y = p.ty;
  p.s = 1;
  misses = idle = 0;
  tune([523, 784], 0.08);
  burst(p.x, p.y, 8, ['#ffd23f', '#fff8ea', '#ff6f91']);
  const left = bits4.filter((q) => !q.done).length;
  tell(tr(`Є! Лишилося ${left}.`, `Yes! ${left} left.`));
  if (!left) win();
}
function play(dt) {
  for (const p of bits4) {
    if (p == held) p.s += (1 - p.s) * Math.min(1, dt * 14);
    else if (!p.done) {
      const k = Math.min(1, dt * 9);
      p.x += (p.hx - p.x) * k;
      p.y += (p.hy - p.y) * k;
      p.s += (small - p.s) * k;
    }
  }
}
dragging(
  (x, y) => {
    let best = null,
      d0 = 1e9;
    for (const p of bits4) {
      const d = Math.hypot(p.x - x, p.y - y);
      if (!p.done && d < d0 && d < Math.max(Math.hypot(cw, ch) * 0.62 * p.s, 34 * U)) ((best = p), (d0 = d));
    }
    return best;
  },
  (p) => {
    if (Math.hypot(p.x - p.tx, p.y - p.ty) < Math.min(cw, ch) * 0.5) return fits(p);
    if (p.x > bx && p.x < bx + B && p.y > by && p.y < by + B) {
      misses++;
      slips++;
      tone(230, 0.15, 'sine', 0.07, 180);
      tell(tr('Сюди не підходить.', 'It does not fit here.'));
    }
  },
);
const piece = (p) =>
  g.drawImage(p.img, p.x - (cw / 2 + p.pad) * p.s, p.y - (ch / 2 + p.pad) * p.s, (cw + p.pad * 2) * p.s, (ch + p.pad * 2) * p.s);
function scene() {
  g.fillStyle = '#f0e2ff';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) E((W * ((i * 37) % 100)) / 100, (H * ((i * 61 + 13) % 100)) / 100, 34 * U, 34 * U, '#ffffff66');
  if (mode == 'title') return fan([0, 2, 5]);
  const joy = mode == 'joy';
  P(`M${bx - 5} ${by - 5} h${B + 10} v${B + 10} h${-B - 10}Z`, '#fff', INK, 4);
  g.globalAlpha = joy ? 1 : 0.22;
  g.drawImage(pic4, bx, by, B, B);
  g.globalAlpha = 1;
  if (joy) return;
  for (const p of bits4)
    if (!p.done) {
      g.save();
      g.translate(p.tx - cw / 2, p.ty - ch / 2);
      g.strokeStyle = '#2f2a4a44';
      g.lineWidth = 1.5;
      g.stroke(p.path);
      g.restore();
    }
  for (const p of bits4) if (p.done) piece(p);
  for (const p of bits4) if (!p.done && p != held) piece(p);
  // підказка: рука несе шматочок на місце
  const p = held || bits4.find((q) => !q.done);
  if (mode == 'play' && p && (misses > 2 || idle > 7)) {
    g.save();
    g.translate(p.tx - cw / 2, p.ty - ch / 2);
    g.strokeStyle = '#ff8a3d';
    g.lineWidth = 5;
    g.stroke(p.path);
    g.restore();
    const k = calm ? 1 : Math.min(1, (T % 2) / 1.3);
    if (!held) at(p.hx + (p.tx - p.hx) * k, p.hy + (p.ty - p.hy) * k + 10, 0.9 * U, hand);
  }
  if (held) piece(held);
}
const portrait = (i, done) => {
  P('M52 2 H248 V198 H52Z', '#fff', done ? '#ffb52e' : INK, 5);
  at(54, 4, 0.64, SCENES[i]);
  if (!done) P('M150 4 V196 M54 100 H246', null, '#fff', 5);
};
keys(() => {
  const p = bits4.find((q) => !q.done);
  if (p) fits(p);
});
titled('Пазл', 'Jigsaw');
cv.setAttribute(
  'aria-label',
  tr(
    'Пазл. Перетягуй шматочки на картинку; пробіл ставить наступний шматочок.',
    'Jigsaw. Drag the pieces onto the picture; Space places the next piece.',
  ),
);
levels('puzzle');
