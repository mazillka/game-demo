/* Веселкові рятівники: хмаринки-буркотунки затулили друга. Торкнись хмаринки, і веселка її розвеселить. Врятований рятує наступного. */
const REST = ['Веселка пішла спати', 'The rainbow has gone to bed'];
const RB = ['#ff4d5e', '#ff9a3c', '#ffe04a', '#4fd06b', '#3fa9ff', '#9a5cff'];
// хмаринки: розмір, швидкість, скільки разів треба влучити
const KIND = {
  n: { size: 1, speed: 1, hits: 1 },
  s: { size: 0.72, speed: 1.7, hits: 1 }, // мала, спритна
  u: { size: 1, speed: 0.85, hits: 2 }, // з парасолькою
  b: { size: 1.45, speed: 0.65, hits: 3 }, // велика
  k: { size: 1.9, speed: 0.4, hits: 8 }, // Грозова цариця, виходить останньою
};
// kinds: які хмаринки йдуть по черзі; every: пауза між ними; run: за скільки секунд доходить звичайна
const LEVELS = [
  {
    who: 'fox',
    friend: 'bear',
    bg: 'meadow',
    n: 8,
    every: 1.9,
    run: 9,
    kinds: 'n',
    name: ['Де ведмедик?', 'Where is the bear?'],
    ask: [
      'Хмаринки-буркотунки оточили ведмедика! Торкайся їх, і лисеня розвеселить кожну веселкою.',
      'Grumpy little clouds are all around the bear! Tap them and the fox will cheer each one up with a rainbow.',
    ],
    end: ['Ведмедик вільний! Тепер він теж рятівник.', 'The bear is free! Now he is a rescuer too.'],
  },
  {
    who: 'bear',
    friend: 'hare',
    bg: 'forest',
    n: 10,
    every: 1.7,
    run: 8.5,
    kinds: 'nns',
    name: ['Спритні хмаринки', 'Quick little clouds'],
    ask: ['Зайчик у лісі! Малі хмаринки біжать швидше.', 'The hare is in the forest! The small clouds run faster.'],
    end: ['Зайчик стрибає вище за ялинку!', 'The hare is jumping higher than a fir tree!'],
  },
  {
    who: 'hare',
    friend: 'pig',
    bg: 'beach',
    n: 11,
    every: 1.7,
    run: 8.5,
    kinds: 'nnu',
    name: ['Парасолька', 'The umbrella'],
    ask: [
      'Хмаринка з парасолькою ховається від веселки. Влуч у неї двічі!',
      'A cloud with an umbrella is hiding from the rainbow. Hit it twice!',
    ],
    end: ['Поросятко врятоване! А парасолька лишилася на згадку.', 'The piglet is safe! And it kept the umbrella as a souvenir.'],
  },
  {
    who: 'pig',
    friend: 'mouse',
    bg: 'snow',
    n: 12,
    every: 1.6,
    run: 8,
    kinds: 'nsn',
    gift: 'snow',
    name: ['Сніжна гора', 'The snowy hill'],
    ask: ['Лови сніжинку: вона сповільнить усі хмаринки!', 'Catch the snowflake: it slows down all the clouds!'],
    end: ['Мишка гріє лапки. Дякую, поросятко!', 'The mouse is warming her paws. Thank you, piglet!'],
  },
  {
    who: 'mouse',
    friend: 'raccoon',
    bg: 'night',
    n: 12,
    every: 1.6,
    run: 8,
    kinds: 'nbs',
    name: ['Великі буркотухи', 'Big grumblers'],
    ask: ['Великі хмари повільні, та влучити в них треба тричі.', 'Big clouds are slow, but you have to hit them three times.'],
    end: ['Маленька мишка врятувала великого єнота!', 'A little mouse has saved a big raccoon!'],
  },
  {
    who: 'raccoon',
    friend: 'sheep',
    bg: 'meadow',
    n: 14,
    every: 1.5,
    run: 8,
    kinds: 'nsun',
    gift: 'sun',
    name: ['Сонечко допоможе', 'The sun will help'],
    ask: ['Лови сонечко: воно розвеселить усіх одразу!', 'Catch the sun: it cheers everyone up at once!'],
    end: ['Овечка біла-біла, майже як весела хмаринка.', 'The sheep is as white as a happy cloud.'],
  },
  {
    who: 'sheep',
    friend: 'elephant',
    bg: 'beach',
    n: 15,
    every: 1.45,
    run: 7.5,
    kinds: 'nubsn',
    gift: 'snow',
    name: ['Де сховати слона?', 'Where do you hide an elephant?'],
    ask: ['За хмарами видно великі вуха. Це ж слоник!', 'Big ears are showing behind the clouds. It is the elephant!'],
    end: ['Слоник дмухнув хоботом, і небо стало чисте.', 'The elephant blew his trunk and the sky was clear.'],
  },
  {
    who: 'elephant',
    friend: 'lion',
    bg: 'night',
    n: 15,
    every: 1.4,
    run: 7.5,
    kinds: 'nsubn',
    gift: 'sun',
    king: true,
    name: ['Грозова цариця', 'The Thunder Queen'],
    ask: [
      'Останньою вийде сама Грозова цариця. Їй просто дуже сумно. Розвесели її!',
      'The Thunder Queen herself comes last. She is just very sad. Cheer her up!',
    ],
    end: [
      'Цариця сміється! Тепер після кожного дощу вона малює веселку.',
      'The Queen is laughing! Now she paints a rainbow after every rain.',
    ],
  },
];
const BG = {
  meadow: ['#bfe6fb', '#a5d987', '#86c96a'],
  forest: ['#c5ecdc', '#7fbf7a', '#5fa866'],
  beach: ['#bfe9fb', '#f7dd9b', '#efcd80'],
  snow: ['#c4dcf0', '#eaf5fd', '#ffffff'],
  night: ['#2a3170', '#3f5f86', '#34506f'],
};
const BLOB = [
  [-30, 6, 24, 20],
  [30, 6, 24, 20],
  [-12, -14, 25, 24],
  [16, -12, 23, 22],
  [0, 10, 36, 20],
];
const cloud = sticker((k, glad) => {
  const c = glad ? '#ffffff' : k == 'k' ? '#7d6fa8' : k == 'b' ? '#8f9bb5' : k == 's' ? '#b9c6dc' : '#a5b2ca';
  for (const [x, y, a, b] of BLOB) E(x, y, a, b, c);
  // середина закриває обводку всередині хмаринки
  g.save();
  g.lineWidth = 0;
  for (const [x, y, a, b] of BLOB) {
    g.fillStyle = c;
    g.beginPath();
    g.ellipse(x, y, a - 1.5, b - 1.5, 0, 0, TAU);
    g.fill();
  }
  g.restore();
  eye(-12, 0, 5);
  eye(12, 0, 5);
  E(-24, 9, 6, 4, '#ff9fb2aa');
  E(24, 9, 6, 4, '#ff9fb2aa');
  if (glad) P('M-8 9 Q0 19 8 9', null, INK, 3.5);
  else P('M-8 15 Q0 7 8 15 M-20 -11 L-7 -7 M20 -11 L7 -7', null, INK, 3.5);
  if (k == 'k') P('M-22 -30 L-26 -54 L-10 -42 L0 -60 L10 -42 L26 -54 L22 -30Z', '#ffd23f');
}, 3);
const parasol = sticker(
  () => (
    P('M0 -34 V-8', null, '#8a5f3c', 5),
    P('M-46 -34 Q-40 -74 0 -76 Q40 -74 46 -34 Q34 -44 23 -34 Q12 -44 0 -34 Q-12 -44 -23 -34 Q-34 -44 -46 -34Z', '#ff6f91')
  ),
  3,
);

let sky = [], // {k, x, z, hp, glad, pop}: x від -1 до 1, z від 0 (далеко) до 1 (біля героя)
  rays = [], // {x, y, t}
  out = 0, // скільки вже вийшло
  won = 0, // скільки розвеселили
  row = 0, // влучань поспіль: п'ять заряджають велику веселку
  wait = 0,
  slow = 0,
  wet = 0,
  gift = null, // {k, x, y, t}
  gifts = 0,
  HZ = 0,
  R = 1;
const lvl = () => LEVELS[lv];
function start() {
  sky = [];
  rays = [];
  gift = null;
  out = won = row = slow = wet = gifts = 0;
  wait = 0.4;
}
function place() {
  HZ = H * (W > H ? 0.36 : 0.34);
  R = Math.min(W / 400, H / 640, 1.7) * (W > H ? 1.35 : 1);
}
// де хмаринка на екрані
const spot = (c) => {
  const s = R * (0.6 + 0.75 * c.z) * KIND[c.k].size;
  return {
    x: W / 2 + c.x * Math.min(W * (0.2 + 0.2 * c.z), (W / 2 - 46 * s) * (0.5 + 0.5 * c.z)),
    y: HZ + (H * 0.7 - HZ) * c.z ** 1.25 - (c.glad ? c.pop * 90 * R : 0),
    s,
  };
};
const hero = () => ({ x: W / 2, y: H - 16 * U, s: R * 0.42 });
const total = () => lvl().n + (lvl().king ? 1 : 0),
  look = () => ({
    clouds: sky.filter((c) => !c.glad).map((c) => ({ ...spot(c), z: c.z, k: c.k, hp: c.hp })),
    won,
    out,
    row,
    wet,
    gift,
    total: total(),
  });
const ray = (x, y) => rays.push({ x, y, t: 0 });
function hit(c) {
  const p = spot(c);
  ray(p.x, p.y);
  c.hp--;
  c.shake = 1;
  idle = 0;
  if (c.hp > 0) return tone(500, 0.12, 'sine', 0.08, 640);
  c.glad = true;
  c.pop = 0;
  won++;
  tune([523 + 40 * row, 784 + 40 * row], 0.07);
  burst(p.x, p.y, 10, RB);
  tell(tr(`Розвеселили ${won} з ${total()}`, `${won} of ${total()} cheered up`));
  if (won >= total()) win();
}
const everyone = () => {
  for (const c of sky.filter((c) => !c.glad)) if (mode == 'play') hit(c);
};
function shoot(x, y) {
  if (gift && Math.hypot(gift.x - x, gift.y - y) < 46 * U) {
    ray(gift.x, gift.y);
    if (gift.k == 'snow') slow = 6;
    else everyone();
    gift = null;
    idle = 0;
    return tune([659, 880, 1047], 0.08);
  }
  let best = null,
    d0 = 1e9;
  for (const c of sky) {
    const p = spot(c),
      d = Math.hypot(p.x - x, p.y - y);
    if (!c.glad && d < d0 && d < Math.max(56 * p.s, 40 * U)) ((best = c), (d0 = d));
  }
  if (!best) return void ((row = 0), ray(x, y), tone(300, 0.08, 'sine', 0.04, 260));
  if (row >= 5) return void ((row = 0), everyone(), tune([523, 659, 784, 1047], 0.07));
  row++;
  hit(best);
}
function play(dt) {
  const L = lvl(),
    v = dt / L.run / (slow > 0 ? 2.2 : 1);
  slow = Math.max(0, slow - dt);
  wet = Math.max(0, wet - dt);
  wait -= dt;
  if (wait <= 0 && out < total()) {
    // цариця чекає, поки розвеселять решту
    const k = out == L.n ? 'k' : L.kinds[out % L.kinds.length];
    if (k != 'k' || won >= L.n) {
      const last = sky.at(-1)?.x ?? 0;
      sky.push({
        k,
        x: k == 'k' ? 0 : last > 0 ? -Math.random() * 0.9 - 0.1 : Math.random() * 0.9 + 0.1,
        z: 0,
        hp: KIND[k].hits,
        glad: false,
        pop: 0,
        shake: 0,
      });
      out++;
      wait = L.every;
    }
  }
  if (L.gift && !gift && gifts < 2 && won >= (gifts + 1) * 4) {
    gifts++;
    gift = { k: L.gift, x: -30, y: HZ * 0.62 + 40 * U, t: 0 };
  }
  if (gift) {
    gift.t += dt;
    gift.x += (dt * W) / 9;
    gift.y += calm ? 0 : Math.sin(gift.t * 3) * 0.6;
    if (gift.x > W + 40) gift = null;
  }
  for (const c of sky)
    if (!c.glad) {
      c.z += c.back ? -dt * 0.9 : v * KIND[c.k].speed;
      if (c.z < 0.25) c.back = false;
      if (c.z >= 1) {
        // програти не можна: хмаринка лише покропить і відбіжить назад
        c.z = 1;
        c.back = true;
        wet = 1.2;
        row = 0;
        tone(260, 0.3, 'sine', 0.07, 160);
        tell(tr('Кап-кап! Хмаринка побризкала й утекла.', 'Drip drop! The cloud splashed and ran away.'));
      }
    }
}
const live = (dt) => {
  for (const c of sky) ((c.shake = Math.max(0, c.shake - dt * 3)), c.glad && (c.pop += dt));
  sky = sky.filter((c) => !c.glad || c.pop < 1.3);
  for (const r of rays) r.t += dt;
  rays = rays.filter((r) => r.t < 0.4);
};
function rainbow(x0, y0, x1, y1, t) {
  const d = Math.hypot(x1 - x0, y1 - y0) || 1,
    nx = ((y1 - y0) / d) * 6 * R, // смужки лежать поруч, хоч куди летить веселка
    ny = ((x0 - x1) / d) * 6 * R,
    mx = (x0 + x1) / 2 - ny * 6,
    my = (y0 + y1) / 2 - 50 * R;
  g.globalAlpha = Math.min(1, (0.4 - t) * 5);
  RB.forEach((c, i) => {
    const k = 2.5 - i;
    P(`M${x0 + nx * k} ${y0 + ny * k} Q${mx + nx * k} ${my + ny * k} ${x1 + nx * k * 0.6} ${y1 + ny * k * 0.6}`, null, c, 7 * R);
  });
  g.globalAlpha = 1;
}
function land(k) {
  const [a, b, c] = BG[k];
  g.fillStyle = a;
  g.fillRect(0, 0, W, H);
  if (k == 'night')
    for (let i = 0; i < 26; i++) E((W * ((i * 37) % 100)) / 100, (HZ * ((i * 61) % 100)) / 100, 2 * U, 2 * U, '#fff8ea');
  P(`M0 ${HZ + 6} Q${W * 0.25} ${HZ - 34 * R} ${W * 0.55} ${HZ + 2} Q${W * 0.8} ${HZ - 26 * R} ${W} ${HZ} V${H} H0Z`, b);
  P(`M${W * 0.36} ${HZ + 4} H${W * 0.64} L${W * 0.92} ${H} H${W * 0.08}Z`, c);
  const side = {
    meadow: ['nature', 'flower'],
    forest: ['nature', 'tree'],
    beach: ['water', 'starfish'],
    snow: ['nature', 'snowflake'],
    night: ['nature', 'mushroom'],
  }[k];
  for (const [x, y, s] of [
    [0.09, 0.1, 0.5],
    [0.92, 0.14, 0.55],
    [0.05, 0.42, 0.8],
    [0.95, 0.48, 0.85],
    [0.07, 0.84, 1.05],
    [0.93, 0.9, 1.1],
  ])
    put(...side, W * x, HZ + (H - HZ) * y, s * R);
}
function scene() {
  if (mode == 'title') {
    land('meadow');
    const s = Math.min(W / 400, H / 640),
      y = H * (W > H ? 0.72 : 0.64);
    RB.forEach((c, i) =>
      P(
        `M${W / 2 - (170 - i * 13) * s} ${y - 60 * s} A${(170 - i * 13) * s} ${(170 - i * 13) * s} 0 0 1 ${W / 2 + (170 - i * 13) * s} ${y - 60 * s}`,
        null,
        c,
        14 * s,
      ),
    );
    at(W / 2 - 150 * s, y - 62 * s, s * 0.9, () => cloud('n', true));
    at(W / 2 + 150 * s, y - 62 * s, s * 0.9, () => cloud('n', false));
    return at(W / 2, y, s * 0.62, () => beast('fox', calm ? 0.01 : 0.6));
  }
  const L = lvl(),
    joy = mode == 'joy',
    h = hero(),
    now = performance.now() / 1000;
  land(L.bg);
  // друг за сірим туманом: що більше веселих хмаринок, то краще його видно
  if (!joy) {
    at(W / 2, HZ + 22 * R, R * 0.27, () => beast(L.friend, 0));
    g.globalAlpha = 0.72 * (1 - won / total()) + 0.08;
    for (const [x, y, r] of [
      [-34, -16, 30],
      [34, -16, 30],
      [0, -52, 36],
      [0, -4, 34],
      [-26, -56, 24],
      [28, -60, 24],
    ])
      E(W / 2 + x * R, HZ + y * R + 10 * R, r * R, r * R, '#8f9bb5', 0, null);
    g.globalAlpha = 1;
  }
  for (const c of [...sky].sort((a, b) => a.z - b.z)) {
    const p = spot(c);
    g.globalAlpha = c.glad ? Math.max(0, 1.3 - c.pop) / 1.3 : 1;
    at(
      p.x + (calm ? 0 : Math.sin(c.shake * 24) * c.shake * 8 * p.s),
      p.y + (calm ? 0 : Math.sin(T * 3 + c.x * 9) * 3 * R),
      p.s,
      () => {
        cloud(c.k, c.glad);
        if (c.k == 'u' && c.hp > 1) parasol();
      },
    );
    g.globalAlpha = 1;
  }
  if (gift)
    (E(gift.x, gift.y, 40 * U, 40 * U, '#ffffffaa'),
      put('nature', gift.k == 'snow' ? 'snowflake' : 'sun', gift.x, gift.y, 0.68 * U));
  for (const r of rays) rainbow(h.x, h.y - 150 * h.s, r.x, r.y, r.t);
  const hop = joy && !calm ? Math.abs(Math.sin(T * 6)) * 18 * R : 0;
  if (row >= 5 && !joy)
    RB.forEach((c, i) =>
      P(
        `M${h.x - (170 - i * 9) * h.s} ${h.y - 100 * h.s} A${(170 - i * 9) * h.s} ${(230 - i * 9) * h.s} 0 0 1 ${h.x + (170 - i * 9) * h.s} ${h.y - 100 * h.s}`,
        null,
        c,
        10 * h.s,
      ),
    );
  at(h.x - (joy ? 62 * R : 0), h.y - hop, h.s, () => beast(L.who, joy ? 1 : 0, true));
  if (joy) at(h.x + 62 * R, h.y - (calm ? 0 : 18 * R - hop), h.s, () => beast(L.friend, 1));
  if (wet > 0 && !joy)
    for (let i = 0; i < 9; i++)
      P(
        `M${h.x + (i - 4) * 13 * R} ${h.y - 150 * h.s + ((i * 37 + now * 220) % 90) * R - 60 * R} l-3 ${11 * R}`,
        null,
        '#4d9fe0',
        4,
      );
  // п'ять кружечків: заряд великої веселки
  if (!joy) for (let i = 0; i < 5; i++) E(W / 2 + (i - 2) * 22 * U, 32 * U, 8 * U, 8 * U, i < row ? RB[i] : '#ffffff99');
  if (mode == 'play' && idle > 4) {
    const c = sky.filter((c) => !c.glad).sort((a, b) => b.z - a.z)[0];
    if (c) at(spot(c).x, spot(c).y + 16 + (calm ? 0 : Math.sin(T * 5) * 6), 0.9 * U, hand);
  }
}
const portrait = (i, done) => {
  const L = LEVELS[i];
  if (done) RB.forEach((c, j) => P(`M${40 + j * 8} 150 A${110 - j * 8} ${110 - j * 8} 0 0 1 ${260 - j * 8} 150`, null, c, 9));
  at(done ? 100 : 82, 194, done ? 0.44 : 0.4, () => beast(L.who, done ? 0.01 : 0, true));
  at(done ? 200 : 214, 194, done ? 0.44 : 0.4, () => beast(L.friend, done ? 0.01 : 0));
  if (!done)
    for (const [x, y] of [
      [176, 120],
      [250, 110],
      [216, 164],
    ])
      at(x, y, 0.72, () => cloud(L.king && y == 164 ? 'k' : 'n', false));
};
cv.addEventListener('pointerdown', (e) => mode == 'play' && shoot(e.clientX, e.clientY));
keys(() => {
  const c = sky.filter((c) => !c.glad).sort((a, b) => b.z - a.z)[0];
  if (c) shoot(spot(c).x, spot(c).y);
});
const step0 = step;
step = (dt) => (step0(dt), live(dt));
titled('Веселкові рятівники', 'Rainbow Rescuers');
cv.setAttribute(
  'aria-label',
  tr(
    'Хмаринки йдуть до героя. Торкайся їх; пробіл влучає в найближчу.',
    'Clouds are coming to the hero. Tap them; Space hits the nearest one.',
  ),
);
levels('rainbow');
