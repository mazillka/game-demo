/* Одягни звірят: одяг перетягують на тваринку. Одяг намальовано в її розмірах (див. beast): ноги в точці 0,0, верхівка голови -290. */
const REST = ['Шафа зачинена до завтра', 'The wardrobe is closed until tomorrow'];
// need: що треба вдягнути; extra: зайве; tip: чому зайве не годиться. free: можна все, досить стількох речей
const LEVELS = [
  {
    who: 'hare',
    bg: 'snow',
    need: ['woolly', 'scarf', 'boots'],
    extra: ['glasses'],
    name: ['Перший сніг', 'The first snow'],
    ask: ['Зайчик хоче ліпити сніговика. Одягни його тепло!', 'The hare wants to build a snowman. Dress him warmly!'],
    tip: ['Надворі сніг. Треба щось тепле!', 'It is snowing. He needs something warm!'],
    end: ['Тепло й вушкам, і лапкам. Побіг ліпити!', 'Warm ears and warm paws. Off he runs to play!'],
  },
  {
    who: 'pig',
    bg: 'rain',
    need: ['rainhat', 'raincoat', 'rubber'],
    extra: ['glasses', 'slippers'],
    name: ['Веселі калюжі', 'Happy puddles'],
    ask: [
      'Дощик іде! Поросятко хоче стрибати по калюжах і не змокнути.',
      'It is raining! The piglet wants to jump in puddles and stay dry.',
    ],
    tip: ['У цьому змокнеш! Що не боїться дощу?', 'This will get wet! What is not afraid of rain?'],
    end: ['Хлюп! Хлюп! Мокра лише калюжа.', 'Splash! Splash! Only the puddle is wet.'],
  },
  {
    who: 'raccoon',
    bg: 'beach',
    need: ['panama', 'glasses', 'ring'],
    extra: ['woolly', 'scarf'],
    name: ['Гайда на море', 'Off to the sea'],
    ask: [
      'Сонце яскраве, вода тепла. Що взяти Бульці на пляж?',
      'The sun is bright and the water is warm. What should Bubbles wear to the beach?',
    ],
    tip: ['Ой, у цьому спекотно! Це для зими.', 'Oh, too hot! This is for winter.'],
    end: ['Булька вже у воді. Доганяй!', 'Bubbles is in the water already. Catch up!'],
  },
  {
    who: 'mouse',
    bg: 'night',
    need: ['nightcap', 'pyjamas', 'slippers'],
    extra: ['rubber', 'raincoat'],
    name: ['Час спати', 'Bedtime'],
    ask: ['Мишка позіхає. Одягни її для сну.', 'The mouse is yawning. Dress her for bed.'],
    tip: ['У цьому не заснеш! Треба щось м’яке.', 'You cannot sleep in this! She needs something soft.'],
    end: ['На добраніч, Мишко. Солодких снів!', 'Good night, Mouse. Sweet dreams!'],
  },
  {
    who: 'elephant',
    bg: 'kitchen',
    need: ['chef', 'apron'],
    extra: ['ring', 'scarf', 'nightcap'],
    name: ['Кухар на кухні', 'The cook'],
    ask: ['Слоник пектиме млинці. Що вдягає кухар?', 'The elephant is going to make pancakes. What does a cook wear?'],
    tip: ['На кухні це не допоможе. Що вдягає кухар?', 'This will not help in the kitchen. What does a cook wear?'],
    end: ['Перший млинець — тобі! Обережно, гарячий.', 'The first pancake is for you! Careful, it is hot.'],
  },
  {
    who: 'lion',
    bg: 'field',
    need: ['band', 'jersey', 'sneakers'],
    extra: ['slippers', 'apron'],
    name: ['Великий матч', 'The big match'],
    ask: ['Лев виходить на поле. Йому треба бігати швидко!', 'The lion is going out on the field. He has to run fast!'],
    tip: ['У цьому незручно бігати. Шукай спортивне!', 'It is hard to run in this. Look for sports clothes!'],
    end: ['Го-о-ол! Лев обіймає всю команду.', 'Go-o-oal! The lion hugs the whole team.'],
  },
  {
    who: 'bear',
    bg: 'party',
    need: ['cone', 'bow', 'sneakers'],
    extra: ['rubber', 'raincoat', 'nightcap'],
    name: ['День народження', 'The birthday'],
    ask: ['Ведмедика запросили на свято. Нехай буде найошатніший!', 'The bear is invited to a party. Make him look his best!'],
    tip: ['Це не для свята. Шукай щось ошатне!', 'This is not for a party. Look for something fancy!'],
    end: ['Який красень! І подарунок не забув.', 'How handsome! And he remembered the present.'],
  },
  {
    who: 'fox',
    bg: 'show',
    free: 4,
    need: ['crown', 'glasses', 'scarf', 'boots'],
    extra: ['woolly', 'panama', 'bow', 'jersey', 'raincoat', 'sneakers', 'rubber', 'cone'],
    name: ['Показ мод', 'The fashion show'],
    ask: [
      'Тут можна все! Одягни лисеня в чотири речі, які тобі подобаються.',
      'Anything goes! Dress the fox in any four things you like.',
    ],
    tip: ['', ''],
    end: ['Овва! Такого вбрання ще ніхто не бачив!', 'Wow! Nobody has ever seen an outfit like this!'],
  },
];
const feet = (f) => [-1, 1].forEach((s) => at(s * 44, 0, 1, f, 0, s));
const arms = (c) => [-1, 1].forEach((s) => E(s * 92, -108, 27, 42, c, s * -0.5));
const coat = (c) => (arms(c), P('M-66 -150 Q0 -122 66 -150 Q98 -110 102 -34 Q0 0 -102 -34 Q-98 -110 -66 -150Z', c));
const rubberBoot = (c, d) => (P('M-26 -52 H20 V-22 Q46 -18 44 10 H-34 V-20Z', c), P('M-34 6 H45', null, d, 8));
// річ: місце на тілі, назва, середина малюнка (щоб лежала рівно) і малюнок
const G = {
  woolly: {
    at: 'head',
    name: ['шапка', 'woolly hat'],
    c: [0, -300],
    draw: () => (
      P('M-80 -262 Q-78 -342 0 -342 Q78 -342 80 -262Z', '#4d9fe0'),
      P('M-56 -290 L-34 -308 L-12 -290 L12 -308 L34 -290 L56 -308', null, '#fff8ea', 7),
      P('M-90 -276 H90 V-246 H-90Z', '#fff8ea'),
      E(0, -346, 21, 20, '#ef4b45')
    ),
  },
  rainhat: {
    at: 'head',
    name: ['капелюх від дощу', 'rain hat'],
    c: [0, -290],
    draw: () => (
      P('M-62 -262 Q-60 -332 0 -334 Q60 -332 62 -262Z', '#ffd23f'),
      P('M-104 -240 Q-60 -282 0 -276 Q60 -282 104 -240 Q0 -262 -104 -240Z', '#f0b41f')
    ),
  },
  panama: {
    at: 'head',
    name: ['панама', 'sun hat'],
    c: [0, -290],
    draw: () => (
      E(0, -264, 116, 19, '#ffe9b0'),
      P('M-62 -268 Q-60 -336 0 -336 Q60 -336 62 -268 Q0 -254 -62 -268Z', '#ffe9b0'),
      P('M-60 -276 Q0 -262 60 -276', null, '#ff6f91', 12)
    ),
  },
  nightcap: {
    at: 'head',
    name: ['нічний ковпак', 'nightcap'],
    c: [16, -296],
    draw: () => (
      P('M-80 -258 Q-60 -346 30 -340 Q112 -332 120 -268 Q96 -296 78 -258Z', '#8fb4f0'),
      P('M-86 -272 H86 V-246 H-86Z', '#fff8ea'),
      E(121, -258, 16, 16, '#ffd23f'),
      E(-28, -300, 6, 6, '#fff8ea'),
      E(16, -316, 6, 6, '#fff8ea'),
      E(50, -290, 6, 6, '#fff8ea')
    ),
  },
  chef: {
    at: 'head',
    name: ['кухарський ковпак', 'chef’s hat'],
    c: [0, -310],
    draw: () => (
      P('M-58 -252 V-302 Q-100 -316 -76 -348 Q-46 -374 0 -358 Q46 -374 76 -348 Q100 -316 58 -302 V-252Z', '#fff'),
      P('M-58 -276 H58 M-24 -340 V-300 M24 -340 V-300', null, '#b9c2d6', 5)
    ),
  },
  band: {
    at: 'head',
    name: ['пов’язка', 'headband'],
    c: [0, -262],
    draw: () => (
      P('M-82 -262 Q0 -294 82 -262 L84 -240 Q0 -268 -84 -240Z', '#ef4b45'),
      P('M-83 -251 Q0 -281 83 -251', null, '#fff8ea', 5)
    ),
  },
  cone: {
    at: 'head',
    name: ['святковий ковпачок', 'party hat'],
    c: [0, -314],
    draw: () => (
      P('M-48 -268 Q0 -254 48 -268 L0 -364Z', '#a06fd6'),
      P('M-34 -296 Q0 -284 34 -296', null, '#ffd23f', 8),
      E(0, -364, 14, 14, '#ff6f91')
    ),
  },
  crown: {
    at: 'head',
    name: ['корона', 'crown'],
    c: [0, -294],
    draw: () => (
      P('M-62 -260 L-70 -326 L-34 -296 L0 -338 L34 -296 L70 -326 L62 -260 Q0 -244 -62 -260Z', '#ffd23f'),
      E(0, -278, 9, 9, '#ef4b45'),
      E(-34, -276, 7, 7, '#4d9fe0'),
      E(34, -276, 7, 7, '#4d9fe0')
    ),
  },
  glasses: {
    at: 'eyes',
    name: ['темні окуляри', 'sunglasses'],
    c: [0, -222],
    draw: () => (
      P('M-84 -232 H84', null, INK, 7),
      P('M-62 -240 H-6 Q-4 -200 -34 -200 Q-62 -200 -62 -240Z M6 -240 H62 Q62 -200 34 -200 Q4 -200 6 -240Z', '#4b4560'),
      P('M-50 -230 L-38 -212 M18 -230 L30 -212', null, '#ffffff88', 5)
    ),
  },
  scarf: {
    at: 'neck',
    name: ['шарф', 'scarf'],
    c: [0, -118],
    draw: () => (
      P('M26 -132 L62 -62 L32 -52 L4 -124Z', '#ff8a3d'),
      P('M-74 -152 Q0 -118 74 -152 Q86 -128 70 -118 Q0 -88 -70 -118 Q-86 -128 -74 -152Z', '#ff8a3d'),
      P('M-40 -134 L-46 -112 M0 -124 V-102 M40 -134 L46 -112 M34 -80 L56 -88', null, '#fff8ea', 6)
    ),
  },
  bow: {
    at: 'neck',
    name: ['метелик', 'bow tie'],
    c: [0, -128],
    draw: () => (P('M0 -128 L-46 -152 V-104Z M0 -128 L46 -152 V-104Z', '#ef4b45'), E(0, -128, 12, 13, '#ffd23f')),
  },
  raincoat: {
    at: 'body',
    name: ['дощовик', 'raincoat'],
    c: [0, -86],
    draw: () => (
      coat('#ffd23f'),
      P('M0 -134 V-14', null, INK, 4),
      E(12, -104, 6, 6, '#fff8ea'),
      E(12, -72, 6, 6, '#fff8ea'),
      E(12, -40, 6, 6, '#fff8ea')
    ),
  },
  pyjamas: {
    at: 'body',
    name: ['піжама', 'pyjamas'],
    c: [0, -86],
    draw: () => (
      coat('#c5d8fa'),
      P('M-60 -138 L-74 -30 M-30 -132 L-36 -18 M30 -132 L36 -18 M60 -138 L74 -30', null, '#8fb4f0', 7),
      P('M0 -132 V-14', null, INK, 4),
      E(0, -96, 6, 6, '#ffd23f'),
      E(0, -58, 6, 6, '#ffd23f')
    ),
  },
  jersey: {
    at: 'body',
    name: ['спортивна футболка', 'jersey'],
    c: [0, -86],
    draw: () => (coat('#ef4b45'), P('M-20 -96 L4 -112 V-46 M-18 -46 H24', null, '#fff8ea', 11)),
  },
  apron: {
    at: 'body',
    name: ['фартух', 'apron'],
    c: [0, -80],
    draw: () => (
      P('M-38 -140 Q0 -124 38 -140 L44 -100 Q84 -96 88 -34 Q0 2 -88 -34 Q-84 -96 -44 -100Z', '#fff'),
      P('M-30 -62 H30 V-46 Q30 -26 0 -26 Q-30 -26 -30 -46Z', '#ffd8e2'),
      P('M0 -92 Q-22 -110 -14 -118 Q-4 -122 0 -112 Q4 -122 14 -118 Q22 -110 0 -92Z', '#ef4b45', null)
    ),
  },
  ring: {
    at: 'body',
    name: ['надувне коло', 'swim ring'],
    c: [0, -58],
    draw: () => (
      P('M-104 -92 Q0 -52 104 -92 Q128 -62 104 -38 Q0 6 -104 -38 Q-128 -62 -104 -92Z', '#ff6f91'),
      P('M-70 -80 L-78 -27 M-14 -70 L-15 -17 M44 -74 L50 -20', null, '#fff8ea', 17)
    ),
  },
  boots: {
    at: 'feet',
    name: ['теплі чобітки', 'warm boots'],
    c: [0, -22],
    draw: () => feet(() => (rubberBoot('#a5713f', '#5a3a28'), P('M-32 -58 H26 V-40 H-32Z', '#fff8ea'))),
  },
  rubber: {
    at: 'feet',
    name: ['гумові чоботи', 'rubber boots'],
    c: [0, -20],
    draw: () => feet(() => rubberBoot('#58b56c', '#3f8f4c')),
  },
  slippers: {
    at: 'feet',
    name: ['капці', 'slippers'],
    c: [0, -8],
    draw: () => feet(() => (P('M-34 10 Q-38 -22 -4 -28 Q40 -26 46 10Z', '#ff9fb8'), E(16, -20, 11, 10, '#fff8ea'))),
  },
  sneakers: {
    at: 'feet',
    name: ['кросівки', 'trainers'],
    c: [0, -10],
    draw: () =>
      feet(
        () => (
          P('M-34 6 V-28 Q-16 -20 -4 -32 Q14 -14 38 -14 Q48 -8 46 6Z', '#4d9fe0'),
          P('M-36 6 H47', null, '#fff8ea', 11),
          P('M4 -24 L-2 -12 M16 -18 L10 -8', null, '#fff8ea', 5)
        ),
      ),
  },
};
for (const k in G) G[k].draw = sticker(G[k].draw, 5);
const LAYERS = ['feet', 'body', 'neck', 'eyes', 'head'];
const dressed = (who, list, glad) => {
  beast(who, glad);
  for (const l of LAYERS) for (const k of list) if (G[k].at == l) G[k].draw();
};
let clothes = [], // {k, on, x, y, hx, hy, s}
  misses = 0,
  no = 0, // тваринка хитає головою
  P0 = { x: 0, y: 0, s: 1 }; // де стоїть тваринка
const lvl = () => LEVELS[lv];
function start(i) {
  const L = LEVELS[i];
  misses = no = 0;
  held = null;
  clothes = shuffled([...L.need, ...L.extra.slice(save.skill < 0)]).map((k) => ({ k, on: false, x: 0, y: 0 }));
}
function place() {
  const wide = W > H,
    top0 = (wide ? 14 : 62) * U,
    h = wide ? H - top0 - 14 * U : H * (clothes.length > 6 ? 0.5 : 0.58) - top0;
  P0 = { s: Math.min(h / 400, (wide ? W * 0.42 : W) / 290), x: wide ? W * 0.27 : W / 2, y: top0 + h - 8 * U };
  if (mode == 'title') return;
  const x0 = wide ? W * 0.5 : 8,
    y0 = wide ? 62 * U : top0 + h + 12 * U,
    aw = W - x0 - 8,
    ah = H - y0 - 8,
    n = clothes.length;
  let best = 0,
    cols = 1;
  for (let c = 1; c <= n; c++) {
    const k = Math.min(aw / c, ah / Math.ceil(n / c));
    if (k > best) ((best = k), (cols = c));
  }
  const rows = Math.ceil(n / cols);
  clothes.forEach((t, j) => {
    const r = (j / cols) | 0,
      q = r == rows - 1 ? n - r * cols : cols;
    t.r = Math.min(best / 2 - 3, 64 * U);
    t.s = (t.r * 2) / 270;
    t.hx = x0 + aw / 2 + ((j % cols) - (q - 1) / 2) * (aw / cols);
    t.hy = y0 + ((r + 0.5) * ah) / rows;
    if (t != held) ((t.x = t.hx), (t.y = t.hy));
  });
}
const worn = () => clothes.filter((t) => t.on).map((t) => t.k),
  need = () => clothes.filter((t) => !t.on && lvl().need.includes(t.k)),
  look = () => ({ clothes, worn: worn(), need: lvl().need, misses, P0, held });
function wear(t) {
  // на одному місці одна річ: попередня повертається на полицю
  for (const o of clothes) if (o.on && G[o.k].at == G[t.k].at) ((o.on = false), (o.x = P0.x), (o.y = P0.y + G[o.k].c[1] * P0.s));
  t.on = true;
  misses = idle = 0;
  tune([587, 880], 0.08);
  burst(P0.x, P0.y + G[t.k].c[1] * P0.s, 9, ['#ffd23f', '#fff8ea', '#ff6f91']);
  const s = tr(...G[t.k].name);
  tell(s);
  say(s);
  if (lvl().free ? worn().length >= lvl().free : !need().length) win();
}
function play(dt) {
  no = Math.max(0, no - dt * 1.6);
  for (const t of clothes)
    if (t != held && !t.on) {
      t.x += (t.hx - t.x) * Math.min(1, dt * 9);
      t.y += (t.hy - t.y) * Math.min(1, dt * 9);
    }
}
dragging(
  (x, y) => clothes.find((t) => !t.on && Math.hypot(t.x - x, t.y - y) < Math.max(t.r, 30 * U)),
  (t) => {
    if (Math.abs(t.x - P0.x) > 150 * P0.s || t.y > P0.y + 30 * P0.s) return;
    if (lvl().free || lvl().need.includes(t.k)) return wear(t);
    misses++;
    slips++;
    no = 1;
    tone(230, 0.18, 'sine', 0.08, 180);
    const s = tr(...lvl().tip);
    tell(s);
    say(s);
  },
);
const FLOOR = {
  snow: ['#c4dcf0', '#ffffff'],
  rain: ['#a9bfd3', '#8fbf7a'],
  beach: ['#bfe9fb', '#f7dd9b'],
  night: ['#4a4f8f', '#7d6bb0'],
  kitchen: ['#ffe3c4', '#e0a862'],
  field: ['#cfeefb', '#7cc466'],
  party: ['#ffdce8', '#c79bf0'],
  show: ['#3d3566', '#ff8fb8'],
};
function room(k) {
  const y = P0.y - 34 * P0.s,
    i7 = Array.from({ length: 24 }, (_, i) => i);
  g.fillStyle = FLOOR[k][0];
  g.fillRect(0, 0, W, H);
  if (k == 'snow')
    for (const i of i7)
      E(
        (W * ((i * 37) % 100)) / 100,
        (((i * 61) % 100) / 100) * y + (calm ? 0 : ((T * 30 + i * 9) % 40) - 20),
        4 * U,
        4 * U,
        '#fff',
      );
  if (k == 'rain')
    for (const i of i7)
      at((W * ((i * 37) % 100)) / 100, (((i * 61) % 100) / 100) * y + (calm ? 0 : (T * 260 + i * 40) % 60), U, () =>
        P('M0 0 L-4 16', null, '#5f8fb8', 4),
      );
  if (k == 'night') for (const i of i7) E((W * ((i * 37) % 100)) / 100, (((i * 61) % 100) / 100) * y, 2 * U, 2 * U, '#fff8ea');
  if (k == 'show')
    for (const x of [0.15, 0.85]) P(`M${W * x} 0 L${P0.x - 120 * P0.s} ${y + 20} H${P0.x + 120 * P0.s}Z`, '#ffffff18');
  if (k == 'party')
    for (let i = 0; i < 9; i++)
      at((W * (i + 0.5)) / 9, 0, W / 380, () => P('M-17 0 H17 L0 32Z', ['#ff6f91', '#ffd23f', '#6fb6ff', '#58b56c'][i % 4]));
  if (k == 'beach')
    ((g.fillStyle = '#6cc3e6'),
      g.fillRect(0, y - 46 * P0.s, W, H),
      at(W * 0.86, y - 200 * P0.s, 0.9 * P0.s * 1.4, SETS.nature[0][2]));
  if (k == 'kitchen')
    for (let x = 0; x < W; x += 46 * U)
      for (let v = 0; v < y; v += 46 * U)
        if ((x + v) % (92 * U) < 1) ((g.fillStyle = '#ffd6ab'), g.fillRect(x, v, 46 * U, 46 * U));
  g.fillStyle = FLOOR[k][1];
  g.fillRect(0, y, W, H);
}
function scene() {
  if (mode == 'title') {
    room('party');
    const s = Math.min(W / 420, H / 640),
      y = H * (W > H ? 0.74 : 0.64);
    at(W / 2 - 92 * s, y, s * 0.68, () => dressed('hare', ['woolly', 'scarf', 'boots'], calm ? 0.01 : 0.4));
    return at(W / 2 + 92 * s, y, s * 0.68, () => dressed('fox', ['crown', 'glasses', 'bow'], calm ? 0.01 : 0.4));
  }
  const joy = mode == 'joy',
    hop = joy && !calm ? Math.abs(Math.sin(T * 6)) * 20 * P0.s : 0;
  room(lvl().bg);
  E(P0.x, P0.y, 110 * P0.s, 16 * P0.s, '#0002');
  at(P0.x + (calm ? 0 : Math.sin(no * 26) * no * 9 * P0.s), P0.y - hop, P0.s, () => dressed(lvl().who, worn(), joy ? 1 : 0));
  if (joy) return;
  const free = clothes.filter((t) => !t.on),
    show = (t, s) => at(t.x - G[t.k].c[0] * s, t.y - G[t.k].c[1] * s, s, G[t.k].draw);
  for (const t of free) (E(t.hx, t.hy, t.r + 2, t.r + 2, '#2f2a4a22'), E(t.hx, t.hy, t.r, t.r, '#fffc'));
  for (const t of free) if (t != held) show(t, t.s);
  if (mode == 'play' && (misses > 1 || idle > 7) && !held) {
    const t = lvl().free ? free[0] : need()[0],
      k = calm ? 1 : Math.min(1, (T % 2) / 1.3);
    if (t) {
      at(t.hx + (P0.x - t.hx) * k, t.hy + (P0.y + G[t.k].c[1] * P0.s - t.hy) * k + 10, 0.9 * U, hand);
    }
  }
  if (held) show(held, P0.s);
}
const portrait = (i, done) => at(150, 196, 0.5, () => dressed(LEVELS[i].who, done ? LEVELS[i].need : [], done ? 0.01 : 0));
keys(() => {
  const t = lvl().free ? clothes.find((t) => !t.on && !worn().some((k) => G[k].at == G[t.k].at)) : need()[0];
  if (t) wear(t);
});
titled('Одягни звірят', 'Dress the Animals');
cv.setAttribute(
  'aria-label',
  tr(
    'Тваринка й одяг. Перетягуй одяг на тваринку; пробіл одягає наступну річ.',
    'An animal and clothes. Drag the clothes onto the animal; Space puts on the next thing.',
  ),
);
levels('dress');
