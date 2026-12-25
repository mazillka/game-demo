/* Гараж Гайки: складаємо машинку з деталей, фарбуємо й веземо її другові. Програти не можна. */
const LEAF = '#58b56c',
  GLASS = '#d6f1ff',
  AMBER = '#ffd23f';

/* ---------- деталі: центр у точці 0,0 ---------- */
const wheel = (r, a = 0) => {
  E(0, 0, r, r, INK);
  E(0, 0, r * 0.62, r * 0.62, AMBER);
  for (let i = 0; i < 5; i++)
    E(Math.cos(a + (i * TAU) / 5) * r * 0.34, Math.sin(a + (i * TAU) / 5) * r * 0.34, r * 0.17, r * 0.17, '#f0a91b');
  E(0, 0, r * 0.16, r * 0.16, '#fff8ea');
};
const PART = {
  wheel: (a) => wheel(34, a),
  big: (a) => wheel(50, a),
  lamp: () => (P('M-14 -16 Q14 -18 16 0 Q14 18 -14 16Z', '#f0a91b'), E(8, 0, 9, 13, '#fffbe0')),
  leaf: () => (
    P('M0 26 Q-44 14 -48 -22 Q-20 -18 -8 -2 Q-12 -36 4 -46 Q16 -26 10 -2 Q28 -22 50 -18 Q42 16 0 26Z', LEAF),
    P('M0 22 L2 -30 M0 22 L-32 -10 M0 22 L34 -8', null, '#3f9b57', 4)
  ),
  window: () => (
    P('M-36 26 Q-36 -28 6 -28 Q36 -26 40 26Z', '#fff8ea'),
    P('M-27 19 Q-26 -20 5 -20 Q28 -18 31 19Z', GLASS),
    P('M-14 12 L0 -12', null, '#fff', 5)
  ),
  door: () => (
    P('M-26 44 L-26 -34 Q0 -50 26 -34 L26 44Z', '#c4692b'),
    P('M-16 -2 L-16 -28 Q0 -38 16 -28 L16 -2Z', GLASS),
    E(14, 14, 5, 5, AMBER)
  ),
  horn: () => (P('M-26 -8 L6 -8 L28 -22 L28 22 L6 8 L-26 8Z', AMBER), E(28, 0, 6, 22, '#f0a91b'), E(-28, 0, 12, 13, '#ff6f91')),
  siren: () => (
    P('M-22 14 Q-22 -20 0 -20 Q22 -20 22 14Z', '#6fb6ff'),
    P('M-28 16 L28 16', null, '#8a8fa3', 10),
    E(-7, -4, 5, 9, '#fff9')
  ),
  pipe: () => (P('M-12 40 L-12 -24 L12 -24 L12 40Z', '#8a8fa3'), P('M-18 -28 L18 -28', null, '#6b7086', 12)),
  bucket: () => (
    P('M-70 14 L-24 -22 L4 -4', null, '#f0a91b', 13),
    P('M0 -22 L46 -22 Q50 26 14 28 L0 14Z', AMBER),
    P('M46 -20 l12 6 M46 -2 l12 5 M40 14 l10 8', null, '#f0a91b', 7)
  ),
  flag: () => (
    P('M-14 34 L-14 -36', null, '#8a8fa3', 7),
    P('M-12 -36 Q6 -46 20 -34 Q32 -26 42 -32 L42 -2 Q30 4 18 -6 Q4 -14 -12 -6Z', '#ff6f91')
  ),
  trunk: () => (
    P('M-12 -20 Q-12 -34 0 -34 Q12 -34 12 -20', null, '#6b4030', 7),
    P('M-32 -20 L32 -20 L32 24 L-32 24Z', '#a4683c'),
    P('M-16 -20 L-16 24 M16 -20 L16 24', null, AMBER, 6)
  ),
  ladder: () => (
    P('M-66 26 L62 -8 M-70 4 L58 -30', null, '#d9dde8', 8),
    P('M-46 22 L-50 -2 M-16 14 L-20 -10 M14 6 L10 -18 M44 -2 L40 -26', null, '#8a8fa3', 6)
  ),
  seat: () => (P('M-28 26 L-28 -30 Q-14 -40 -8 -26 L-6 4 L28 6 L28 26Z', '#6f63c9'), E(8, 6, 20, 6, '#8d82e0')),
};
// підказка для незрячих і для читання вголос
const PARTS = {
  wheel: ['колесо', 'a wheel'],
  big: ['велике колесо', 'a big wheel'],
  lamp: ['фару', 'the headlight'],
  leaf: ['листочок', 'the leaf'],
  window: ['вікно', 'the window'],
  door: ['двері', 'the door'],
  horn: ['дудку', 'the horn'],
  siren: ['мигалку', 'the flashing light'],
  pipe: ['трубу', 'the pipe'],
  bucket: ['ківш', 'the digger bucket'],
  flag: ['прапорець', 'the flag'],
  trunk: ['валізу', 'the suitcase'],
  ladder: ['драбину', 'the ladder'],
  seat: ['крісло', 'the seat'],
};
const seeds = (list, c = '#ffe08a') => list.forEach(([x, y]) => E(x, y, 4, 6, c, 0.3));
/* ---------- машинки: земля це y=0, їдуть праворуч; slots: [деталь, x, y] ---------- */
const CARS = [
  {
    name: ['Полуничка', 'Strawberry'],
    paint: '#ef4b45',
    ask: [
      'Сонечко Крапка хоче кататися з вітерцем. Перетягни деталі на полуничку!',
      'Dot the ladybug wants to ride with the wind in her antennae. Drag the parts onto the strawberry!',
    ],
    end: ['Крапка мчить по саду, тільки цяточки миготять!', 'Dot zooms around the garden so fast her spots are a blur!'],
    who: 'ladybug',
    sits: [-20, -146],
    body(c) {
      P('M-140 -44 Q-158 -146 -40 -150 Q60 -150 134 -92 Q162 -64 138 -36 L-130 -36Z', c);
      seeds([
        [-112, -72],
        [-84, -108],
        [-60, -66],
        [90, -84],
        [110, -58],
        [-20, -58],
        [60, -56],
      ]);
    },
    slots: [
      ['wheel', -84, -34],
      ['wheel', 84, -34],
      ['window', 18, -104],
      ['leaf', -84, -152],
    ],
  },
  {
    name: ['Морквинка', 'Carrot'],
    paint: '#ff8a3d',
    ask: [
      'Равлик Тихон мріє хоч раз приїхати першим. Збери йому гоночну моркву!',
      'Slowpoke the snail dreams of coming first just once. Build him a racing carrot!',
    ],
    end: ['Тихон приїхав перший! І ще пів дня чекав на решту.', 'Slowpoke came first! Then he waited half a day for the others.'],
    who: 'snail',
    sits: [10, -126],
    body(c) {
      P('M-128 -40 Q-152 -112 -90 -112 Q60 -104 172 -46 Q176 -34 160 -32 L-118 -32Z', c);
      P('M-40 -106 L-36 -88 M30 -96 L34 -78 M92 -78 L95 -62', null, '#0002', 6);
    },
    slots: [
      ['big', -78, -50],
      ['wheel', 92, -34],
      ['seat', 6, -112],
      ['leaf', -136, -112],
      ['lamp', 146, -56],
    ],
  },
  {
    name: ['Гарбузобус', 'Pumpkin bus'],
    paint: '#f59a23',
    ask: [
      'Хор цвіркунів запізнюється на концерт. Усім вистачить місця в гарбузі!',
      'The cricket choir is late for the concert. There is room for everyone in a pumpkin!',
    ],
    end: ['Хор співав усю дорогу. Навіть гарбуз підспівував!', 'The choir sang all the way. Even the pumpkin hummed along!'],
    who: 'cricket',
    sits: [62, -190],
    body(c) {
      P('M-150 -100 Q-150 -190 -70 -186 Q0 -206 70 -186 Q150 -190 150 -100 Q150 -34 90 -34 L-90 -34 Q-150 -34 -150 -100Z', c);
      P('M-62 -184 Q-96 -110 -62 -36 M62 -184 Q96 -110 62 -36 M0 -194 L0 -36', null, '#0002', 7);
      P('M-8 -190 Q-10 -222 18 -226 L24 -212 Q10 -208 12 -190Z', '#3f9b57');
    },
    slots: [
      ['wheel', -88, -34],
      ['wheel', 88, -34],
      ['door', -4, -84],
      ['window', -88, -124],
      ['window', 86, -124],
    ],
  },
  {
    name: ['Кавуновоз', 'Melon truck'],
    paint: '#3f9b57',
    ask: [
      'Гайка везе на ринок цілу гору яблук. Склади кавунову вантажівку!',
      'Nutty is taking a mountain of apples to market. Put the melon truck together!',
    ],
    end: ['Яблука доїхали всі. Майже. Одне хтось надкусив!', 'All the apples arrived. Almost. Somebody took a bite of one!'],
    who: 'nutty',
    sits: [0, 0],
    body(c) {
      P('M24 -40 L24 -156 Q30 -172 60 -172 Q122 -168 138 -96 Q160 -88 156 -40Z', c);
      P('M-156 -104 Q-150 -44 -60 -40 L16 -40 L16 -104Z', c);
      P('M-150 -104 L12 -104 L10 -90 L-146 -90Z', '#fff8ea');
      P('M-142 -90 L8 -90 L6 -58 L-120 -58Z', '#ef4b45');
      seeds(
        [
          [-104, -76],
          [-66, -72],
          [-30, -78],
        ],
        INK,
      );
      if (mode == 'load') return; // у навчанні кузов порожній
      for (const [x, y] of [
        [-112, -120],
        [-74, -122],
        [-36, -120],
        [-92, -148],
        [-54, -148],
      ]) {
        E(x, y, 20, 19, '#ff6f5a');
        P(`M${x} ${y - 16} l4 -10`, null, '#8a5a34', 4);
      }
    },
    slots: [
      ['big', -86, -50],
      ['wheel', 98, -34],
      ['window', 78, -128],
      ['lamp', 146, -72],
      ['horn', 74, -190],
    ],
  },
  {
    name: ['Грибна швидка', 'Mushroom ambulance'],
    paint: '#f2555a',
    ask: [
      'У метелика Нічки зім’ялося крильце! Терміново збирай грибну швидку.',
      'Luna the moth has a crumpled wing! Quick, build the mushroom ambulance.',
    ],
    end: ['Крильце розгладили, чаю налили. Нічка знову літає!', 'Wing smoothed, tea poured. Luna is flying again!'],
    who: 'moth',
    sits: [-74, -192],
    body(c) {
      P('M-124 -120 L124 -120 Q142 -76 134 -36 L-130 -36 Q-138 -76 -124 -120Z', '#fff3dc');
      P('M-160 -112 Q-150 -206 0 -210 Q150 -206 160 -112 Q0 -132 -160 -112Z', c);
      for (const [x, y, r] of [
        [-96, -150, 15],
        [-30, -176, 17],
        [54, -160, 20],
        [116, -140, 11],
      ])
        E(x, y, r, r * 0.85, '#fff8ea');
      P('M-104 -78 L-72 -78 M-88 -94 L-88 -62', null, '#f2555a', 11);
    },
    slots: [
      ['wheel', -84, -34],
      ['wheel', 86, -34],
      ['door', -24, -80],
      ['window', 76, -88],
      ['siren', 0, -222],
      ['lamp', 130, -56],
    ],
  },
  {
    name: ['Баклажан-копач', 'Digger aubergine'],
    paint: '#7a56b8',
    ask: [
      'Зорик копає новий ставок, і лапи вже гудуть. Збудуй йому справжній екскаватор!',
      'Zoryk is digging a new pond, and his paws are tired. Build him a real digger!',
    ],
    end: ['Ставок готовий! Зорик перший шубовснув у воду.', 'The pond is ready! Zoryk was the first to splash in.'],
    who: 'zoryk',
    sits: [-104, -148],
    body(c) {
      P('M-150 -92 Q-154 -168 -70 -160 Q20 -150 92 -118 Q140 -96 130 -44 L-120 -40 Q-150 -50 -150 -92Z', c);
      P(
        'M-150 -110 Q-176 -120 -178 -146 Q-160 -138 -150 -146 Q-146 -166 -128 -172 Q-124 -148 -110 -140 Q-120 -116 -150 -110Z',
        LEAF,
      );
      E(-60, -138, 34, 8, '#fff3', -0.05);
    },
    slots: [
      ['big', -84, -50],
      ['big', 62, -50],
      ['window', 30, -116],
      ['pipe', -44, -190],
      ['bucket', 156, -86],
      ['lamp', 112, -92],
    ],
  },
  {
    name: ['Огірковий потяг', 'Cucumber train'],
    paint: '#5fae4f',
    ask: [
      'Мишка Соня ніколи не їздила потягом. Склади їй зелений паровозик!',
      'Dozy the mouse has never been on a train. Put a little green engine together for her!',
    ],
    end: ['Чух-чух! Соня махала лапкою кожному дереву.', 'Choo-choo! Dozy waved to every single tree.'],
    who: 'mouse',
    sits: [-92, -196],
    body(c) {
      P('M-40 -44 L-40 -130 L108 -130 Q162 -126 162 -86 Q162 -44 122 -44Z', c);
      P('M-150 -44 L-150 -188 L-36 -188 L-36 -44Z', c);
      P('M-160 -192 L-26 -192', null, '#3f9b57', 16);
      P('M0 -126 L0 -52 M52 -126 L52 -52 M104 -126 L104 -52', null, '#0002', 6);
      P('M-152 -46 L146 -46', null, '#6b7086', 12);
    },
    slots: [
      ['big', -92, -50],
      ['wheel', 14, -34],
      ['wheel', 100, -34],
      ['window', -94, -134],
      ['pipe', 80, -166],
      ['lamp', 152, -90],
    ],
  },
  {
    name: ['Лимонне таксі', 'Lemon taxi'],
    paint: '#ffc62b',
    ask: [
      'Порося Хрум поспішає до бабусі на пиріг. Склади лимонне таксі!',
      'Crunch the piglet is hurrying to Granny’s for pie. Put the lemon taxi together!',
    ],
    end: ['Хрум устиг, поки пиріг був теплий!', 'Crunch got there while the pie was still warm!'],
    who: 'pig',
    sits: [34, -160],
    body(c) {
      P(
        'M-166 -76 Q-140 -92 -112 -100 Q-80 -166 0 -166 Q76 -166 106 -104 Q146 -98 166 -74 Q150 -36 110 -36 L-110 -36 Q-146 -40 -166 -76Z',
        c,
      );
      P('M-78 -154 L-72 -182 L-20 -182 L-14 -162Z', '#fff8ea');
      for (let i = 0; i < 9; i++) P(`M${-98 + i * 22} ${i % 2 ? -76 : -86} h22 v10 h-22Z`, INK);
    },
    slots: [
      ['wheel', -88, -34],
      ['wheel', 88, -34],
      ['window', -40, -124],
      ['window', 44, -124],
      ['lamp', 148, -72],
    ],
  },
  {
    name: ['Помідорна пожежна', 'Tomato fire engine'],
    paint: '#ef4b45',
    ask: [
      'Ведмедик Тарас став пожежником. Допоможи зібрати його машину з драбиною!',
      'Taras the bear is a firefighter now. Help build his engine with a ladder!',
    ],
    end: ['Тарас зняв із дерева повітряного змія. Усі плескали!', 'Taras got a kite down from a tree. Everybody clapped!'],
    who: 'bear',
    sits: [-116, -142],
    body(c) {
      P('M34 -40 L34 -166 Q40 -180 70 -180 Q132 -176 148 -106 Q164 -96 160 -40Z', c);
      P('M-160 -88 Q-158 -150 -62 -150 Q40 -150 36 -84 L36 -40 L-146 -40 Q-160 -52 -160 -88Z', c);
      P('M-150 -92 L30 -92 M44 -92 L144 -92', null, '#fff8ea', 10);
      P('M-40 -146 Q-60 -140 -72 -124 Q-58 -128 -44 -130 L-34 -112 L-26 -130 Q-12 -130 0 -122 Q-12 -142 -40 -146Z', LEAF);
    },
    slots: [
      ['big', -92, -50],
      ['wheel', 98, -34],
      ['window', 84, -132],
      ['siren', 84, -194],
      ['ladder', -34, -172],
    ],
  },
  {
    name: ['Ананасовий будиночок', 'Pineapple camper'],
    paint: '#f0a02e',
    ask: [
      'Лисеня Рудик вирушає в мандри. Склади йому будиночок на колесах!',
      'Rusty the fox cub is off travelling. Build him a house on wheels!',
    ],
    end: ['Рудик щоранку снідає в новому місці!', 'Rusty has breakfast in a new place every morning!'],
    who: 'fox',
    sits: [48, -182],
    body(c) {
      P('M-152 -104 Q-150 -186 -70 -186 L70 -186 Q150 -182 154 -100 Q152 -36 110 -36 L-110 -36 Q-150 -36 -152 -104Z', c);
      P(
        'M-134 -76 L-62 -180 M-84 -44 L8 -180 M-16 -44 L76 -180 M52 -44 L134 -152 M-134 -148 L-62 -44 M-76 -180 L16 -44 M-6 -180 L86 -44 M64 -180 L138 -72',
        null,
        '#0002',
        6,
      );
    },
    slots: [
      ['wheel', -92, -34],
      ['wheel', 92, -34],
      ['door', -10, -84],
      ['window', 84, -126],
      ['leaf', -90, -206],
      ['lamp', 144, -74],
    ],
  },
  {
    name: ['Чорничний всюдихід', 'Blueberry jeep'],
    paint: '#5468c4',
    ask: [
      'Єнотик Смужка хоче глянути, що за горою. Потрібні великі колеса!',
      'Stripe the raccoon wants to see what is behind the hill. Big wheels are needed!',
    ],
    end: ['За горою була ще одна гора. Смужка дуже зраділа!', 'Behind the hill there was another hill. Stripe was delighted!'],
    who: 'raccoon',
    sits: [-14, -122],
    body(c) {
      P('M48 -108 L30 -170', null, '#8a8fa3', 9);
      for (const [x, y] of [
        [-128, -130],
        [-86, -128],
        [-108, -160],
      ]) {
        E(x, y, 24, 24, '#3d4d9c');
        E(x + 4, y - 10, 9, 6, '#8fa0ec');
      }
      P('M-156 -64 Q-160 -116 -124 -116 L44 -116 Q150 -112 162 -78 L158 -52 L-152 -52Z', c);
    },
    slots: [
      ['big', -90, -50],
      ['big', 92, -50],
      ['seat', -22, -128],
      ['horn', 96, -128],
      ['lamp', 150, -84],
    ],
  },
  {
    name: ['Бананобіль', 'Bananamobile'],
    paint: '#ffd23f',
    ask: [
      'Зайчик Стриб любить гойдатися. Склади йому машинку, схожу на гойдалку!',
      'Hop the hare loves swings. Build him a car that looks like one!',
    ],
    end: ['Стриб гойдався всю дорогу й приїхав усміхнений!', 'Hop swung all the way and arrived smiling!'],
    who: 'hare',
    sits: [6, -100],
    body(c) {
      P(
        'M-168 -150 Q-152 -160 -140 -140 Q-100 -88 0 -88 Q100 -88 142 -138 Q156 -154 170 -136 Q164 -36 60 -32 L-60 -32 Q-150 -40 -168 -150Z',
        c,
      );
      P('M-146 -106 Q-96 -62 0 -60 Q96 -62 150 -104', null, '#0002', 6);
      E(-156, -152, 13, 10, '#8a5a34');
      E(156, -144, 13, 10, '#8a5a34');
    },
    slots: [
      ['wheel', -76, -34],
      ['wheel', 76, -34],
      ['seat', -4, -106],
      ['horn', -98, -128],
      ['lamp', 152, -92],
    ],
  },
  {
    name: ['Грушевий трактор', 'Pear tractor'],
    paint: '#c3d64a',
    ask: [
      'Овечка Кучерявка посадила моркву й хоче привезти водички. Склади трактор!',
      'Curly the sheep has planted carrots and wants to bring them water. Build a tractor!',
    ],
    end: ['Морква напилася й підросла на цілий вершечок!', 'The carrots had a drink and grew a whole leaf taller!'],
    who: 'sheep',
    sits: [-66, -178],
    body(c) {
      P('M-150 -48 L-150 -112 Q-146 -176 -78 -176 Q-20 -176 -8 -122 Q60 -128 122 -112 Q152 -100 150 -48Z', c);
      E(-126, -90, 14, 22, '#fff6', 0.3);
      P('M-146 -46 L146 -46', null, '#6b7086', 12);
    },
    slots: [
      ['big', -88, -50],
      ['wheel', 100, -34],
      ['window', -68, -138],
      ['pipe', 64, -156],
      ['lamp', 146, -88],
    ],
  },
  {
    name: ['Кексомобіль', 'Cupcake car'],
    paint: '#ff9fb8',
    ask: [
      'У ведмедика свято! Склади машинку, що привезе солодкий кекс.',
      'It is the bear’s birthday! Build a car that will bring a sweet cupcake.',
    ],
    end: ['Кекс доїхав цілий, навіть із вишенькою!', 'The cupcake arrived whole, cherry and all!'],
    who: 'bear',
    sits: [-104, -106],
    body(c) {
      P('M-30 -112 Q-44 -150 -6 -156 Q-6 -196 40 -196 Q88 -196 88 -156 Q124 -148 112 -112Z', '#fff1f4');
      for (const [x, y, k] of [
        [6, -134, '#ef4b45'],
        [40, -168, '#3f9fd8'],
        [72, -138, '#ffc62b'],
        [36, -128, '#3f9b57'],
      ])
        P(`M${x} ${y} l9 5`, null, k, 6);
      E(41, -204, 14, 14, '#ef4b45');
      P('M-160 -108 L160 -108 L138 -36 L-138 -36Z', c);
      P('M-104 -104 L-94 -40 M-52 -104 L-47 -40 M0 -104 L0 -40 M52 -104 L47 -40 M104 -104 L94 -40', null, '#0002', 6);
    },
    slots: [
      ['wheel', -84, -34],
      ['wheel', 84, -34],
      ['flag', -148, -140],
      ['lamp', 146, -80],
    ],
  },
  {
    name: ['Кукурудзяний гонщик', 'Corn racer'],
    paint: '#ffd23f',
    ask: [
      'Слоненя Топ бігає повільно, зате вміє швидко кермувати. Склади йому гоночну машинку!',
      'Stomp the little elephant runs slowly but steers fast. Build a racing car!',
    ],
    end: ['Топ прилетів, наче вітер! Аж вуха розвівалися.', 'Stomp came in like the wind, ears flapping!'],
    who: 'elephant',
    sits: [-20, -112],
    body(c) {
      P('M-160 -46 Q-176 -150 -112 -150 Q-120 -110 -60 -100 Q90 -108 176 -58 Q176 -36 158 -34 L-140 -34Z', c);
      for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) E(-46 + i * 20, -82 + j * 18 + i * 1.4, 6, 6, '#f0a91b');
      P('M-166 -46 Q-176 -142 -112 -150 Q-116 -84 -72 -40Z', LEAF);
    },
    slots: [
      ['big', -96, -50],
      ['wheel', 98, -34],
      ['seat', -24, -112],
      ['flag', 60, -132],
      ['lamp', 154, -58],
    ],
  },
  {
    name: ['Вишневе морозиво', 'Cherry ice cream van'],
    paint: '#e8506e',
    ask: [
      'Спекотно! Левеня Грива розвозить морозиво. Склади йому фургончик!',
      'It is hot! Mane the lion cub delivers ice cream. Put his van together!',
    ],
    end: [
      'Морозива вистачило всім, а останній ріжок дістався Гриві!',
      'There was ice cream for everyone, and the last cone went to Mane!',
    ],
    who: 'lion',
    sits: [96, -152],
    body(c) {
      P('M-154 -36 L-154 -164 Q-152 -176 -138 -176 L44 -176 L50 -150 L112 -148 Q136 -142 144 -100 Q160 -92 156 -36Z', c);
      P('M-154 -110 L46 -110 L46 -100 L-154 -100Z', '#fff8ea');
      P('M-134 -180 L-112 -222 L-90 -180Z', '#e2a45c');
      E(-112, -226, 27, 24, '#fff1f4');
      E(-112, -250, 11, 11, '#ef4b45');
      for (let i = 0; i < 5; i++) P(`M${-154 + i * 40} -176 h40 v16 q-20 16 -40 0Z`, i % 2 ? '#fff8ea' : '#ff9fb8');
    },
    slots: [
      ['wheel', -88, -34],
      ['wheel', 92, -34],
      ['window', -84, -130],
      ['door', 12, -84],
      ['window', 96, -116],
      ['horn', 4, -198],
    ],
  },
  {
    name: ['Авокадик', 'Little avocado'],
    paint: '#7fae4a',
    ask: [
      'Равлик Тихон хоче машинку завбільшки з хатку. Склади маленьку!',
      'Slowpoke the snail wants a car the size of his shell. Build a little one!',
    ],
    end: ['Тихон припаркувався під листочком лопуха!', 'Slowpoke parked under a burdock leaf!'],
    who: 'snail',
    sits: [-6, -160],
    body(c) {
      P('M-122 -40 Q-140 -164 -20 -164 Q50 -164 76 -110 Q136 -104 130 -40Z', c);
      P('M-100 -46 Q-112 -144 -20 -144 Q34 -144 56 -100 Q108 -92 108 -46Z', '#e6eda0');
      E(-62, -92, 25, 25, '#a4683c');
      E(-70, -100, 7, 7, '#fff5');
    },
    slots: [
      ['wheel', -72, -34],
      ['wheel', 74, -34],
      ['window', 14, -112],
      ['lamp', 122, -72],
    ],
  },
  {
    name: ['Гороховий стручок', 'Pea-pod cabriolet'],
    paint: '#6dbb4f',
    ask: [
      'Сонечко Крапка кличе друзів-горошин кататися. Склади стручок на колесах!',
      'Dot the ladybug is taking her pea friends for a ride. Put the pod on wheels!',
    ],
    end: ['Горошини підстрибували на кожному горбочку й сміялися!', 'The peas bounced on every bump and laughed!'],
    who: 'ladybug',
    sits: [-120, -122],
    body(c) {
      for (let i = 0; i < 4; i++) {
        E(-62 + i * 44, -112, 25, 25, '#a5dd6b');
        E(-68 + i * 44, -116, 3, 4, INK);
        E(-54 + i * 44, -116, 3, 4, INK);
        P(`M${-66 + i * 44} -106 q5 6 10 0`, null, INK, 3);
      }
      P('M-184 -118 Q-120 -100 0 -100 Q120 -100 176 -124 Q172 -34 70 -34 L-80 -34 Q-164 -40 -184 -118Z', c);
      P('M-150 -90 Q-90 -70 0 -70 Q90 -70 150 -92', null, '#0002', 6);
    },
    slots: [
      ['wheel', -80, -34],
      ['wheel', 80, -34],
      ['leaf', -160, -140],
      ['horn', 126, -132],
      ['lamp', 152, -84],
    ],
  },
  {
    name: ['Сирний самоскид', 'Cheese dump truck'],
    paint: '#ffc94d',
    ask: [
      'Мишка Соня знайшла цілу гору сиру. Допоможи його перевезти!',
      'Dozy the mouse has found a mountain of cheese. Help her move it!',
    ],
    end: ['Сир доїхав, тільки дірок стало більше. Цікаво, чому?', 'The cheese arrived, but with more holes. I wonder why?'],
    who: 'mouse',
    sits: [92, -178],
    body(c) {
      P('M36 -40 L36 -164 Q40 -176 62 -176 Q122 -174 138 -104 Q160 -98 156 -40Z', c);
      P('M-164 -116 L20 -180 L20 -76 L-150 -76Z', '#ffdf7d');
      for (const [x, y, r] of [
        [-108, -98, 13],
        [-56, -118, 17],
        [-14, -96, 11],
        [-6, -146, 14],
      ])
        E(x, y, r, r * 0.9, '#e9ae2f');
      P('M-160 -74 L28 -74 L28 -44 L-150 -44Z', '#8a8fa3');
    },
    slots: [
      ['big', -88, -50],
      ['wheel', 98, -34],
      ['window', 82, -128],
      ['lamp', 146, -72],
      ['flag', -134, -140],
    ],
  },
  {
    name: ['Апельсинка', 'Orange beetle'],
    paint: '#ff9a3d',
    ask: [
      'Цвіркун загубив смичок десь на галявині. Поїхали шукати!',
      'The cricket has lost his bow somewhere in the meadow. Let’s go and look!',
    ],
    end: ['Смичок знайшовся! Цвіркун одразу заграв веселу пісню.', 'The bow was found! The cricket played a merry tune at once.'],
    who: 'cricket',
    sits: [0, -170],
    body(c) {
      P('M-150 -40 Q-150 -174 0 -174 Q150 -174 150 -40Z', c);
      P('M-150 -76 Q-190 -70 -168 -38 L168 -38 Q190 -70 150 -76Z', '#e07d22');
      for (const [x, y] of [
        [-112, -110],
        [-80, -150],
        [98, -128],
        [0, -158],
        [-126, -86],
      ])
        E(x, y, 4, 4, '#0002');
    },
    slots: [
      ['wheel', -90, -34],
      ['wheel', 90, -34],
      ['window', -50, -118],
      ['window', 48, -118],
      ['lamp', 142, -80],
      ['leaf', -18, -194],
    ],
  },
  {
    name: ['Хлібний фургон', 'Bread van'],
    paint: '#d99a55',
    ask: [
      'Порося Хрум розвозить теплі булочки. Склади фургончик, поки вони не вистигли!',
      'Crunch the piglet delivers warm buns. Put the van together before they get cold!',
    ],
    end: [
      'Булочки пахли так смачно, що їх зустрічало все село!',
      'The buns smelled so good that the whole village came to meet them!',
    ],
    who: 'pig',
    sits: [102, -140],
    body(c) {
      P('M-160 -40 L-160 -136 Q-176 -196 -110 -196 L10 -196 Q64 -194 52 -140 L108 -138 Q132 -130 142 -96 Q160 -88 156 -40Z', c);
      P('M-124 -184 L-108 -152 M-78 -186 L-62 -154 M-32 -186 L-16 -154', null, '#fbe0b0', 11);
    },
    slots: [
      ['wheel', -92, -34],
      ['wheel', 94, -34],
      ['door', -14, -84],
      ['window', 92, -108],
      ['trunk', -96, -98],
      ['lamp', 144, -70],
    ],
  },
  {
    name: ['Виноградний автобус', 'Grape bus'],
    paint: '#8a5fc4',
    ask: [
      'Нічка кличе всіх на вечірні вогники. Склади автобус на два поверхи!',
      'Luna the moth invites everyone to see the evening lights. Build a double-decker!',
    ],
    end: ['Згори було видно всі вогники, навіть найменші!', 'From the top deck you could see every light, even the tiniest!'],
    who: 'moth',
    sits: [-112, -214],
    body(c) {
      P(
        'M-152 -50 L-152 -196 Q-150 -212 -134 -212 L120 -212 Q146 -210 150 -176 L156 -50 Q154 -36 140 -36 L-138 -36 Q-152 -38 -152 -50Z',
        c,
      );
      P('M-152 -124 L152 -124', null, '#fff8ea', 9);
      for (const [x, y] of [
        [-126, -100],
        [-106, -100],
        [-116, -82],
        [118, -100],
        [138, -100],
        [128, -82],
      ])
        E(x, y, 10, 10, '#b79ae6');
    },
    slots: [
      ['wheel', -94, -34],
      ['wheel', 94, -34],
      ['door', 0, -78],
      ['window', -88, -166],
      ['window', 4, -166],
      ['window', 94, -166],
    ],
  },
  {
    name: ['Кокосовий багі', 'Coconut buggy'],
    paint: '#a87449',
    ask: [
      'Єнотик Смужка їде до моря будувати замок із піску. Склади багі!',
      'Stripe the raccoon is off to the sea to build a sandcastle. Put the buggy together!',
    ],
    end: ['Замок вийшов вищий за багі, з мушлею на вежі!', 'The castle was taller than the buggy, with a shell on its tower!'],
    who: 'raccoon',
    sits: [-26, -116],
    body(c) {
      P('M-96 -96 L-70 -186 L40 -186 L76 -96', null, '#6b7086', 9);
      P('M-160 -60 Q-160 -110 -110 -110 L60 -108 Q150 -104 164 -62 Q160 -44 140 -44 L-140 -44Z', c);
      P('M-138 -92 l16 6 M-60 -92 l18 4 M30 -90 l18 5 M96 -86 l16 8 M-20 -66 l18 2', null, '#7d5233', 5);
      P('M-150 -62 L150 -62', null, '#fff8ea', 8);
    },
    slots: [
      ['big', -94, -50],
      ['big', 96, -50],
      ['seat', -34, -116],
      ['trunk', -132, -132],
      ['lamp', 152, -78],
    ],
  },
  {
    name: ['Капустяний кабріолет', 'Cabbage convertible'],
    paint: '#8fcf6a',
    ask: [
      'Зайчик Стриб запросив усіх на обід. Допоможи йому не спізнитися!',
      'Hop the hare has invited everyone to lunch. Help him not to be late!',
    ],
    end: [
      'Обід був смачний, а машинку довелося берегти від гостей!',
      'Lunch was tasty, and the car had to be kept safe from the guests!',
    ],
    who: 'hare',
    sits: [-10, -106],
    body(c) {
      P(
        'M-164 -60 Q-188 -130 -120 -136 Q-84 -150 -66 -104 L52 -104 Q90 -132 130 -108 Q178 -96 162 -46 Q150 -34 130 -34 L-134 -34 Q-160 -36 -164 -60Z',
        c,
      );
      P('M-140 -44 Q-140 -100 -118 -120 M-126 -84 L-150 -100 M-124 -76 L-100 -96 M114 -48 Q118 -84 124 -96', null, '#e3f5cf', 6);
      P('M46 -104 L30 -156', null, '#8a8fa3', 8);
    },
    slots: [
      ['wheel', -90, -34],
      ['wheel', 90, -34],
      ['seat', -18, -112],
      ['horn', 92, -138],
      ['lamp', 152, -74],
    ],
  },
];
const COLORS = ['#ef4b45', '#ff8a3d', '#ffc62b', '#3f9b57', '#3f9fd8', '#7a56b8', '#ff7fa8'];

/* ---------- Гайка й друзі: ноги в точці 0,0 ---------- */
function nutty(wave = 0) {
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * (0.6 + (i / 11) * 0.98);
    at(
      -6 + Math.cos(a) * 36,
      -48 + Math.sin(a) * 38,
      1,
      () => P('M-11 0 L0 -28 L11 0Z', i % 2 ? '#8a5a34' : '#a87245'),
      a + Math.PI / 2,
    );
  }
  E(-6, -46, 42, 44, '#8a5a34');
  E(8, -40, 32, 36, '#ffe0b8');
  P('M-18 -34 L34 -34 L36 -4 L-20 -4Z', '#3f7fc4');
  P('M-12 -34 L-8 -58 M28 -34 L22 -56', null, '#3f7fc4', 8);
  E(8, -20, 9, 7, '#6fb6ff');
  E(-8, -2, 14, 7, '#c98a55');
  E(24, -2, 14, 7, '#c98a55');
  E(16, -74, 28, 25, '#ffe0b8');
  E(42, -70, 11, 8, '#ffe0b8');
  E(51, -72, 6, 6, INK);
  eye(24, -80, 5);
  E(14, -66, 6, 4, '#ff9fb2');
  P('M30 -60 Q36 -55 42 -60', null, INK, 3);
  P('M-12 -86 Q8 -112 38 -94 L32 -86 Q10 -98 -8 -80Z', '#ff6f91');
  E(-14, -84, 8, 6, '#ff6f91');
  at(
    38,
    -34,
    1,
    () => {
      P('M0 0 L22 -20', null, '#c98a55', 10);
      P('M22 -20 L34 -42 M26 -46 a9 9 0 1 0 14 6', null, '#8a8fa3', 7);
    },
    wave,
  );
}
{
  const draw = sticker(nutty, 3.6);
  nutty = (...a) => living(1, () => draw(...a));
}
const WHO = {
  ladybug() {
    P('M-34 0 Q-34 -46 0 -48 Q34 -46 34 0Z', '#ef4b45');
    P('M0 -48 L0 0', null, '#b8322f', 4);
    for (const [x, y] of [
      [-18, -18],
      [-12, -34],
      [16, -26],
      [20, -8],
    ])
      E(x, y, 5, 5, INK);
    E(36, -20, 16, 15, INK);
    E(41, -22, 5, 6, '#fff');
    E(43, -21, 2.5, 3.5, INK);
    P('M38 -34 Q42 -48 52 -48 M32 -35 Q30 -50 38 -54', null, INK, 4);
  },
  snail() {
    P('M-40 0 Q-40 -14 -16 -14 L24 -14 Q28 -46 44 -46 Q58 -42 50 -14 Q46 0 30 0Z', '#f3cf8e');
    E(-8, -34, 28, 27, '#5aa9a0');
    P('M-8 -34 Q2 -42 6 -31 Q6 -16 -8 -16 Q-26 -20 -22 -39', null, '#d8f1e6', 4);
    P('M40 -44 L36 -58 M48 -43 L54 -56', null, '#f3cf8e', 5);
    eye(36, -59, 4.5);
    eye(55, -57, 4.5);
  },
  cricket() {
    P('M-24 -20 L-42 -48 L-46 0', null, '#3f8f4c', 6);
    E(-4, -24, 32, 14, '#6cc268', -0.1);
    E(30, -38, 16, 15, '#6cc268');
    eye(35, -40, 4.6);
    P('M31 -30 Q36 -26 41 -31 M27 -51 Q24 -74 8 -76 M35 -52 Q42 -74 58 -72', null, '#2f6b3b', 3.5);
  },
  moth() {
    for (const s of [-1, 1]) {
      E(s * 28, -50, 26, 21, '#b9a7e6', s * -0.5);
      E(s * 20, -24, 17, 14, '#d8ccf5', s * 0.4);
    }
    E(0, -34, 11, 26, '#f5ead2');
    E(0, -60, 14, 13, '#fff6e2');
    eye(-5, -61, 4);
    eye(5, -61, 4);
    P('M-5 -72 Q-10 -86 -20 -86 M5 -72 Q10 -86 20 -86 M-4 -53 Q0 -49 4 -53', null, INK, 3);
  },
  nutty: () => at(0, 0, 0.85, () => nutty(0)),
  ...Object.fromEntries(
    ['mouse', 'pig', 'bear', 'fox', 'raccoon', 'hare', 'sheep', 'elephant', 'lion'].map((k) => [
      k,
      () => at(0, 0, 0.34, () => beast(k)),
    ]),
  ),
  zoryk() {
    E(-4, -26, 32, 27, '#5f66b3');
    E(14, -40, 22, 20, '#737ac6');
    E(32, -36, 10, 8, '#8d93d8');
    for (let i = 0; i < 8; i++)
      E(42 + Math.cos((i * TAU) / 8) * 6, -36 + Math.sin((i * TAU) / 8) * 6, 4, 2.4, '#ff6f91', (i * TAU) / 8);
    eye(21, -43, 4);
    P('M-8 -46 Q-6 -70 14 -70 Q34 -68 36 -48Z', AMBER);
    P('M-12 -46 L40 -48', null, '#f0a91b', 5);
  },
};
for (const k in WHO) if (k != 'nutty') WHO[k] = sticker(WHO[k], 3.2);

/* ---------- стан ---------- */
let mode = 'title', // title, card, build, paint, choose, drive, joy
  lv = 0,
  T = 0,
  tm = 0,
  parts = [], // {k, x, y: де зараз, hx, hy: місце на полиці, slot}
  held = null,
  color = '',
  idle = 0,
  road = 0,
  hop = 0,
  up = 0,
  apples = [],
  sights = [], // що трапляється на безкінечній дорозі: {k, x, half, who, on}
  met = 0, // скільки їх уже було
  eaten = 0,
  free = false, // безкінечна дорога: без кількості яблук і без кінця
  shade = 0, // де їдемо: ціле число це місце з PLACES, дріб це перехід
  CXX,
  FLOOR,
  Z; // Z: масштаб машинки
const NEED = 5,
  save = { done: [], colors: {} };
{
  const p = json('garage');
  save.done = numbers(p?.done, CARS.length);
  for (const i of save.done) if (COLORS.includes(p?.colors?.[i])) save.colors[i] = p.colors[i];
}
const remember = () => keep('garage', JSON.stringify(save));
function resize() {
  W = innerWidth;
  H = innerHeight;
  DPR = Math.min(2, devicePixelRatio || 1);
  cv.width = W * DPR;
  cv.height = H * DPR;
  C = Math.min(W / 9, H / 13);
  const wide = W > H;
  Z = wide ? Math.min(W / 900, H / 330) : Math.min(W / 410, H / 640);
  CXX = (wide ? W * 0.36 : W / 2) - (parts.some((p) => p.k == 'bucket') ? 18 * Z : 0);
  FLOOR = wide ? H * 0.88 : H * 0.55;
  shelf();
}
// деталі, що чекають: на телефоні внизу, на широкому екрані праворуч
function shelf() {
  const wide = W > H,
    cols = wide ? 2 : 3,
    x0 = wide ? W * 0.68 : 0,
    w = wide ? W * 0.32 : W,
    y0 = wide ? 70 * U : FLOOR + 40 * Z,
    h = H - y0 - (kind == 'cnt' && !wide ? 84 * U : 8),
    rows = Math.ceil(parts.length / cols);
  parts.forEach((p, i) => {
    p.hx = x0 + (w * ((i % cols) + 0.5)) / cols;
    p.hy = y0 + (h * (((i / cols) | 0) + 0.5)) / rows;
    if (!p.slot && p != held) [p.x, p.y] = [p.hx, p.hy];
  });
}
const spotOf = (s) => ({ x: CXX + s[1] * Z, y: FLOOR + s[2] * Z }),
  freeSlots = (k) => CARS[lv].slots.filter((s) => s[0] == k && !parts.some((p) => p.slot == s));

function drop(p) {
  held = null;
  if (kind) return loadUp(p);
  const s = freeSlots(p.k).find((s) => Math.hypot(spotOf(s).x - p.x, spotOf(s).y - p.y) < 62 * Z + 14);
  if (s) return fit(p, s);
  if (Math.hypot(p.x - p.hx, p.y - p.hy) > 40) tone(260, 0.16, 'sine', 0.06, 220);
}
function fit(p, s) {
  p.slot = s;
  idle = 0;
  const n = parts.filter((q) => q.slot).length,
    at = spotOf(s);
  tone(330 + n * 60, 0.12, 'square', 0.04);
  tune([523 + n * 40, 784 + n * 40], 0.09);
  burst(at.x, at.y, 12, [AMBER, '#fff8ea', '#ff6f91']);
  tell(tr(`Готово деталей: ${n} з ${parts.length}`, `Parts done: ${n} of ${parts.length}`));
  if (n < parts.length) return;
  mode = 'paint';
  tune([523, 659, 784, 1047]);
  cans();
  if (!free) return;
  $('cans').replaceChildren(); // фарбу вже обрали
  say(tr('Машинка готова. Поїхали!', 'The car is ready. Off we go!'));
}
function cans() {
  $('bar').hidden = false;
  $('bar').className = 'side'; // на широкому екрані праворуч, щоб не закривати машинку
  $('ride').textContent = tr('Поїхали!', 'Let’s go!');
  $('cans').replaceChildren(
    ...COLORS.map((c, i) => {
      const b = document.createElement('button');
      b.style.background = c;
      b.setAttribute(
        'aria-label',
        tr('Фарба: ', 'Paint: ') +
          [
            ['червона', 'red'],
            ['оранжева', 'orange'],
            ['жовта', 'yellow'],
            ['зелена', 'green'],
            ['синя', 'blue'],
            ['фіолетова', 'purple'],
            ['рожева', 'pink'],
          ][i][eng ? 1 : 0],
      );
      b.onclick = () => {
        color = c;
        tone(400 + i * 60, 0.2, 'sine', 0.1, 600 + i * 60);
        burst(CXX, FLOOR - 100 * Z, 16, [c]);
      };
      return b;
    }),
  );
  $('ride').focus({ preventScroll: true });
  if (!free) say(tr('Обери колір, і поїхали!', 'Pick a colour, and off we go!'));
}
$('ride').onclick = () => {
  if (kind) return counted();
  hush();
  $('bar').hidden = true;
  if (mode == 'choose') {
    $('cars').hidden = true;
    parts = scatter(lv);
    mode = 'build';
    idle = 0;
    resize();
    return cv.focus({ preventScroll: true });
  }
  mode = 'drive';
  tm = road = hop = up = eaten = shade = 0;
  apples = [];
  sights = [];
  met = 0;
  cv.focus({ preventScroll: true });
  tune([392, 523, 659]);
};
const jump = () => {
  idle = 0;
  if (hop == 0 && up == 0) {
    up = 1;
    hop = 0.001;
    tone(300, 0.2, 'sine', 0.1, 620);
  }
};

function step(dt) {
  T += dt;
  tm += dt;
  confetti(dt);
  if (mode == 'build' || mode == 'load') {
    tick(dt);
    idle += dt;
    for (const p of parts) {
      if (p == held) continue;
      const to = p.slot ? spotOf(p.slot) : { x: p.hx, y: p.hy },
        k = Math.min(1, dt * 12);
      p.x += (to.x - p.x) * k;
      p.y += (to.y - p.y) * k;
    }
  }
  if (mode == 'drive') {
    tick(dt);
    idle += dt;
    road += dt * 260;
    if (up) {
      hop += dt / 0.8;
      if (hop >= 1) {
        hop = up = 0;
        tone(180, 0.1, 'sine', 0.08);
      }
    }
    // яблука йдуть рядком одне за одним: пропустив, то буде наступне
    if (!apples.length || apples.at(-1).x < road + 420) {
      if (free && asleep()) return void rest(); // у звичайних рівнях час перевіряє початок рівня
      apples.push({ x: (apples.at(-1)?.x ?? road + 260) + 400 });
    }
    if (free) along();
    if (free) shade = Math.min((eaten / 10) | 0, shade + dt / 2);
    apples = apples.filter((a) => {
      const d = a.x - road;
      if (d < 130 && d > -130 && lift() > 70) {
        eaten++;
        tune([659, 988]);
        burst(driveX() + d * Z, groundY() - 290 * Z, 14, ['#ff6f5a', LEAF, AMBER]);
        tell(free ? tr(`Яблук: ${eaten}`, `Apples: ${eaten}`) : tr(`Яблук: ${eaten} з ${NEED}`, `Apples: ${eaten} of ${NEED}`));
        if (free && eaten % 10 == 0) {
          tune([523, 659, 784, 1047]);
          burst(W / 2, H * 0.25, 40, [AMBER, '#ff6f91', '#6fb6ff', LEAF]);
          say(tr(...PLACES[(eaten / 10) % PLACES.length].text));
        }
        return false;
      }
      return d > -500;
    });
    if (!free && eaten >= NEED) {
      mode = 'joy';
      tm = 0;
      hop = up = 0;
      mark(save.done, lv);
      save.colors[lv] = color;
      remember();
      tune([523, 659, 784, 1047, 784, 1047], 0.13);
    }
  }
  if (mode == 'joy') {
    road += dt * 260 * Math.max(0, 1 - tm / 1.2);
    if (Math.random() < dt * 9) burst(Math.random() * W, H * 0.3 * Math.random(), 8, [AMBER, '#ff6f91', '#6fb6ff', LEAF]);
    if (tm > 2.8) finished();
  }
}
const lift = () => (up ? Math.sin(Math.min(1, hop) * Math.PI) * 120 : 0),
  driveX = () => (W > H ? W * 0.32 : W * 0.44),
  groundY = () => H * (W > H ? 0.84 : 0.68);

/* ---------- кадр ---------- */
function car(L, c, put = () => true, roll = 0) {
  if (art && glue != 3) return ((gw = 4), volume(() => car(L, c, put, roll)));
  L.body(c);
  for (const s of L.slots) if (put(s)) at(s[1], s[2], 1, () => PART[s[0]](roll / (s[0] == 'big' ? 50 : 34)));
}
function room() {
  g.fillStyle = '#ffe3b8';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffd59a';
  for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 32, FLOOR);
  // дошка з інструментами
  if (W < H && !kind)
    at(W > H ? W * 0.16 : W * 0.5, FLOOR - 300 * Z, Z, () => {
      P('M-130 -46 L130 -46 L130 40 L-130 40Z', '#c98a55');
      P('M-92 -24 L-92 20 M-104 -24 a12 12 0 0 1 24 0', null, '#8a8fa3', 9);
      P('M-30 -26 L-30 22', null, '#8a5a34', 9);
      P('M-50 -26 L-10 -26', null, '#6b7086', 16);
      P('M34 -28 L34 -4', null, '#ef4b45', 13);
      P('M34 -4 L34 24', null, '#8a8fa3', 6);
      E(94, -2, 20, 20, AMBER);
      E(94, -2, 9, 9, '#c98a55');
    });
  g.fillStyle = '#b9a58f';
  g.fillRect(0, FLOOR, W, H);
  g.fillStyle = '#a8937c';
  g.fillRect(0, FLOOR, W, 10 * Z);
}
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.lineCap = g.lineJoin = 'round';
  if (mode == 'title') titleDraw();
  else if (/drive|joy/.test(mode)) driveDraw();
  else if (kind) lessonDraw();
  else buildDraw();
  confettiDraw();
}
function buildDraw() {
  const L = CARS[lv],
    whole = free && !parts.length; // поки обирають, машинка ціла
  room();
  E(CXX, FLOOR + 4 * Z, 180 * Z, 12 * Z, '#0002');
  if (W > H) at(W * 0.07, FLOOR, Z * 1.05, () => nutty(calm ? 0 : Math.sin(T * 3) * 0.15));
  at(CXX, FLOOR, Z, () => car(L, color, (s) => whole || parts.some((p) => p.slot == s && p != held)));
  // порожні місця: тінь потрібної деталі
  for (const s of L.slots) {
    if (whole || parts.some((p) => p.slot == s)) continue;
    const q = spotOf(s),
      hot = held?.k == s[0];
    g.save();
    g.globalAlpha = hot && !calm ? 0.5 + Math.sin(T * 8) * 0.2 : 0.3;
    at(q.x, q.y, Z * (hot ? 1.08 : 1), PART[s[0]]);
    g.restore();
    g.setLineDash([7, 7]);
    g.strokeStyle = '#fff8ea';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(q.x, q.y, (s[0] == 'big' ? 54 : 42) * Z, 0, TAU);
    g.stroke();
    g.setLineDash([]);
  }
  if (mode != 'paint')
    for (const p of [...parts.filter((p) => p != held), ...(held ? [held] : [])]) {
      if (p.slot) continue;
      if (p != held) E(p.hx, p.hy, 56 * Z, 56 * Z, '#fff8ea66');
      at(p.x, p.y, Z * (p == held ? 1.15 : 0.95), PART[p.k]);
    }
  if (idle > 5 && mode == 'build' && !held) {
    const p = parts.find((p) => !p.slot),
      q = spotOf(freeSlots(p.k)[0]),
      k = calm ? 1 : Math.min(1, ((T % 2.4) / 1.6) ** 1.5);
    at(p.hx + (q.x - p.hx) * k + 14, p.hy + (q.y - p.hy) * k + 20, Math.max(0.55, Z * 0.7), hand);
  }
}
/* ---------- пригоди безкінечної дороги: бризки, друзі, мости й тунелі; чіпати їх не треба, і заважати вони не можуть ---------- */
const SIGHTS = [
    ['puddle', 80],
    ['friend', 60],
    ['bridge', 380],
    ['puddle', 80],
    ['friend', 60],
    ['tunnel', 520],
  ],
  FRIENDS = ['hare', 'bear', 'fox', 'sheep', 'lion', 'mouse', 'elephant', 'raccoon'];
function along() {
  const last = sights.at(-1),
    end = last ? last.x + last.half : road + 300;
  if (end < road + 1500) {
    const [k, half] = SIGHTS[met % SIGHTS.length];
    sights.push({ k, half, x: end + 380 + half, who: FRIENDS[((met / 3) | 0) % FRIENDS.length], on: false });
    met++;
  }
  sights = sights.filter((s) => s.x + s.half > road - 1400);
  for (const s of sights) {
    if (s.on || Math.abs(s.x - road) > s.half + (s.k == 'friend' ? 200 : 60)) continue;
    if (s.k == 'puddle' && lift() > 30) continue; // перестрибнули
    s.on = true;
    const x = driveX() + (s.x - road) * Z;
    if (s.k == 'puddle') {
      tone(900, 0.25, 'sine', 0.06, 200);
      burst(x, groundY(), 26, ['#8fd0ff', '#d4ecff', '#6fb6ff']);
    }
    if (s.k == 'friend') {
      // друг махає, машинка вітається: бі-біп!
      for (const w of [0, 220]) setTimeout(() => mode == 'drive' && tone(440, 0.13, 'square', 0.03), w);
      burst(x, groundY() - 190 * Z, 8, ['#ff6f91', AMBER]);
    }
    if (s.k == 'bridge') tone(150, 0.5, 'triangle', 0.08, 110);
    if (s.k == 'tunnel') tune([392, 330, 392], 0.12);
  }
}
const seen = (k) => sights.filter((s) => s.k == k && Math.abs(driveX() + (s.x - road) * Z - W / 2) < W / 2 + (s.half + 90) * Z);
// те, що за дорогою
function farSights(y) {
  const x = driveX();
  for (const s of seen('bridge'))
    at(x + (s.x - road) * Z, y, Z, () => {
      const h = (H - y) / Z + 20;
      P(`M-400 -28 L400 -28 L350 ${h} L-350 ${h}Z`, '#6fb6ff');
      for (let i = 0; i < 9; i++) {
        const d = calm ? 0 : Math.sin(T * 2 + i) * 10;
        P(`M${-300 + ((i * 173) % 560) + d} ${70 + ((i * 47) % 150)} q14 -10 28 0 t28 0`, null, '#d4ecff', 5);
      }
      for (const p of [-250, 0, 250]) P(`M${p} 40 L${p} ${h}`, null, '#a8937c', 30);
    });
  for (const s of seen('tunnel'))
    at(x + (s.x - road) * Z, y, Z, () => {
      const top = -Math.min(384, y / Z - 24); // лампи видно й на низькому екрані
      P('M-640 -10 Q-600 -420 -380 -470 Q0 -640 380 -470 Q600 -420 640 -10Z', '#8d7a6b');
      P('M-520 0 L-520 -250 Q-520 -400 -360 -400 L360 -400 Q520 -400 520 -250 L520 0Z', '#4a4058');
      for (let i = -2; i <= 2; i++) (E(i * 200, top + 6, 70, 44, '#ffd23f22'), E(i * 200, top, 22, 12, '#ffe9a8'));
    });
  for (const s of seen('friend')) {
    const hi = s.on && !calm;
    at(x + (s.x - road) * Z, y - (14 + (hi ? Math.abs(Math.sin(T * 7)) * 26 : 0)) * Z, Z * 0.55, () =>
      beast(s.who, hi ? 1 : 0, true),
    );
  }
}
// те, що на дорозі
function nearSights(y) {
  const x = driveX();
  for (const s of seen('puddle'))
    at(x + (s.x - road) * Z, y + 14 * Z, Z, () => (E(0, 0, 84, 15, '#6fb6ff'), E(-20, -4, 34, 5, '#d4ecff')));
  for (const s of seen('bridge'))
    at(x + (s.x - road) * Z, y, Z, () => {
      P('M-400 -58 L400 -58', null, '#b8643c', 10);
      for (let i = -4; i <= 4; i++) P(`M${i * 100} -62 L${i * 100} -16`, null, '#b8643c', 10);
    });
}
// місця на дорозі; dots це зорі або сніжинки, а де їх нема, вони кольору неба
const PLACES = [
  {
    sky: '#bfe6e0',
    sun: '#ffdf7d',
    cloud: '#eefaf6',
    far: '#9fd3a4',
    near: '#86c792',
    grass: '#5fb56a',
    dots: '#bfe6e0',
    text: ['Знову ранок!', 'It’s morning again!'],
  },
  {
    sky: '#ffc9a3',
    sun: '#ff8a5c',
    cloud: '#ffe6d2',
    far: '#d9a08c',
    near: '#b98a7c',
    grass: '#7fa765',
    dots: '#ffc9a3',
    text: ['Сонечко сідає, уже вечір!', 'The sun is setting, it’s evening!'],
  },
  {
    sky: '#33407a',
    sun: '#fff3c4',
    cloud: '#4a5896',
    far: '#3f6b78',
    near: '#37605f',
    grass: '#3d7a57',
    dots: '#fff3c4',
    text: ['Засяяли зірки!', 'The stars are out!'],
  },
  {
    sky: '#cfe4f7',
    sun: '#fff1b8',
    cloud: '#ffffff',
    far: '#dcebf8',
    near: '#c3daee',
    grass: '#f2f8fd',
    dots: '#ffffff',
    text: ['Ого, скільки снігу!', 'Wow, so much snow!'],
  },
];
const hex = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
// колір k між двома місцями, поки одне переходить в інше
const hue = (k) => {
  const a = PLACES[(shade | 0) % PLACES.length][k],
    b = PLACES[((shade | 0) + 1) % PLACES.length][k],
    t = shade % 1;
  return t ? `rgb(${[0, 1, 2].map((i) => Math.round(hex(a, i) + (hex(b, i) - hex(a, i)) * t))})` : a;
};
function meadow(y, move) {
  g.fillStyle = hue('sky');
  g.fillRect(0, 0, W, H);
  E(W * 0.78, y * 0.3, C * 0.9, C * 0.9, hue('sun'));
  if (shade) for (let i = 0; i < 24; i++) E((i * 0.381 * W) % W, (i * 0.217 * y) % (y * 0.75), 3 * U, 3 * U, hue('dots'));
  for (let i = 0; i < 4; i++) {
    const w = W + 260,
      x = ((((i * w) / 4 - move * 0.12) % w) + w) % w;
    for (const [a, b, r] of [
      [-0.7, 0.1, 0.4],
      [0, -0.1, 0.6],
      [0.7, 0.1, 0.42],
    ])
      E(x - 130 + a * C, y * (0.2 + (i % 2) * 0.18) + b * C, r * C * 1.3, r * C * 0.8, hue('cloud'));
  }
  for (const [c, k, h, n] of [
    [hue('far'), 0.25, 2.2, 3],
    [hue('near'), 0.45, 1.4, 4],
  ])
    for (let i = 0; i <= n + 1; i++) {
      const w = (W * (n + 2)) / n,
        x = ((((i * W) / n - move * k) % w) + w) % w;
      E(x - W / n, y, W / n, C * h, c);
    }
  g.fillStyle = hue('grass');
  g.fillRect(0, y - 6, W, H);
}
function driveDraw() {
  const L = CARS[lv],
    y = groundY(),
    x = driveX(),
    m = road * Z;
  meadow(y - 24 * Z, m);
  for (let i = 0; i < 8; i++) {
    const w = W + 160,
      q = ((((i * w) / 8 - m) % w) + w) % w;
    at(q - 80, y + (90 + (i % 3) * 40) * Z, Z, () => {
      for (let j = 0; j < 5; j++)
        E(Math.cos((j * TAU) / 5) * 9, Math.sin((j * TAU) / 5) * 9, 7, 7, ['#ff7fa8', AMBER, '#fff8ea'][i % 3]);
      E(0, 0, 5, 5, '#f0a91b');
    });
  }
  farSights(y);
  g.fillStyle = '#8a8fa3';
  g.fillRect(0, y - 16 * Z, W, 62 * Z);
  g.fillStyle = '#fff8ea';
  for (let i = -1; i < W / (90 * Z) + 1; i++) g.fillRect(i * 90 * Z - (m % (90 * Z)), y + 12 * Z, 46 * Z, 7 * Z);
  nearSights(y);
  for (const a of apples) at(x + (a.x - road) * Z, y - (290 + (calm ? 0 : Math.sin(T * 3 + a.x) * 6)) * Z, Z * 1.5, apple);
  const bump = calm || up ? 0 : Math.abs(Math.sin(road / 34)) * 4;
  E(x, y + 2 * Z, (170 - lift() * 0.4) * Z, 10 * Z, '#0002');
  at(
    x,
    y - (lift() + bump) * Z,
    Z,
    () => {
      car(L, color, () => true, road);
      if (L.who != 'nutty') at(...L.sits, 1.05, WHO[L.who]);
    },
    up && !calm ? -0.08 + hop * 0.16 : 0,
  );
  if (mode == 'joy') {
    const p = Math.min(1, tm / 1.2);
    at(W + 80 - p * (W * 0.2 + 80), y - 8 * Z, Z * 1.25, () => nutty(calm ? 0 : Math.sin(T * 10) * 0.3), 0, -1);
  }
  const d = 40 * U;
  if (free) {
    E(W / 2, 34 * U, 58 * U, 24 * U, '#fff8ea');
    at(W / 2 - 24 * U, 38 * U, 0.8 * U, apple);
    g.fillStyle = INK;
    g.font = `800 ${26 * U}px 'Shantell Sans', sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(eaten, W / 2 + 18 * U, 36 * U);
  }
  for (let i = 0; i < (free ? 0 : NEED); i++) {
    const X = W / 2 + (i - (NEED - 1) / 2) * d;
    E(X, 34 * U, 18 * U, 18 * U, i < eaten ? '#fff8ea' : '#fff8ea88');
    g.globalAlpha = i < eaten ? 1 : 0.35;
    at(X, 36 * U, 0.62 * U, apple);
    g.globalAlpha = 1;
  }
  if (mode == 'drive' && idle > 2.5)
    at(x + 30 * Z, y + (70 - (calm ? 0 : Math.abs(Math.sin(T * 4)) * 24)) * Z, Math.max(0.7, Z), hand);
}
const apple = () => (
  E(-6, 0, 15, 17, '#ff6f5a'),
  E(6, 0, 15, 17, '#ff6f5a'),
  P('M0 -14 L3 -25', null, '#8a5a34', 4),
  E(11, -22, 8, 4, LEAF, -0.4),
  E(-9, -6, 3, 5, '#fff9')
);
function titleDraw() {
  const y = H * 0.62,
    s = Math.min(W / 440, H / 600),
    n = save.done.at(-1) ?? 0;
  meadow(y, 0);
  g.fillStyle = '#8a8fa3';
  g.fillRect(0, y + 4 * s, W, 60 * s);
  // гараж
  at(W / 2, y + 6 * s, s, () => {
    P('M-190 0 L-190 -210 L0 -290 L190 -210 L190 0Z', '#ef8f5a');
    P('M-214 -204 L0 -298 L214 -204', null, '#b8430f', 18);
    P('M-160 0 L-160 -190 L160 -190 L160 0Z', '#5b4a63');
    for (let i = 0; i < 3; i++) P(`M-160 ${-184 + i * 12} L160 ${-184 + i * 12}`, null, '#d9dde8', 8);
    E(0, -232, 22, 22, AMBER);
    E(0, -232, 10, 10, '#b8430f');
  });
  at(W / 2 - 46 * s, y + 40 * s, s * 0.76, () => car(CARS[n], save.colors[n] || CARS[n].paint));
  at(W / 2 + 128 * s, y + 46 * s, s * 1.1, () => nutty(calm ? 0 : Math.sin(T * 3) * 0.2), 0, -1);
}

/* ---------- перебіг гри ---------- */
const clear = () => {
  held = null;
  bits = [];
  free = false;
  shade = 0;
  sights = [];
  met = 0;
  $('bar').hidden = $('cars').hidden = true;
  $('bar').className = '';
};
function home() {
  mode = 'title';
  kind = '';
  lessonButtons(['abc', 'cnt', 'hue'], lesson);
  {
    const n = save.done.at(-1) ?? 0,
      b = tile(n, save.colors[n] || CARS[n].paint);
    b.className = 'road';
    b.setAttribute('aria-label', tr(...ROAD));
    b.onclick = freeRide;
    $('learn').append(b);
  }
  clear();
  hush();
  $('title').hidden = false;
  $('home').hidden = true;
  picker(CARS, save.done, begin);
  resize();
}
const portrait = (i, c) => () => at(150, 184, 0.72, () => car(CARS[i], c));
function rest() {
  home();
  return card(
    tr('Гайка хоче спати', 'Nutty is sleepy'),
    tr('Гараж зачинено до завтра. На добраніч!', 'The garage is closed until tomorrow. Good night!'),
    tr('На добраніч', 'Good night'),
    home,
    tr('На початок', 'Home'),
    home,
    () => at(150, 184, 1.4, () => nutty(0)),
  );
}
// перемішуємо щоразу однаково для рівня, щоб деталі не лежали в порядку місць
function scatter(i) {
  const q = rnd(17 + i);
  return CARS[i].slots.map((s) => ({ k: s[0], o: q(), slot: null, x: 0, y: 0 })).sort((a, b) => a.o - b.o);
}
function begin(i) {
  if (asleep()) return rest();
  const L = CARS[i];
  lv = i;
  kind = '';
  mode = 'card';
  clear();
  color = L.paint;
  idle = 0;
  parts = scatter(i);
  $('title').hidden = true;
  $('home').hidden = false;
  if (history.state != 'dig') history.pushState('dig', '');
  resize();
  card(
    tr(...L.name),
    tr(...L.ask),
    tr('До роботи!', 'To work!'),
    () => {
      mode = 'build';
      cv.focus({ preventScroll: true });
    },
    tr('На початок', 'Home'),
    leave,
    portrait(i, L.paint),
  );
}
/* ---------- безкінечна дорога: обери машинку й фарбу та їдь, скільки хочеш ---------- */
const ROAD = ['Безкінечна дорога', 'The Endless Road'];
CARS.face = (i) => at(0, 44, 0.3, () => car(CARS[i], save.colors[i] || CARS[i].paint));
function tile(i, c) {
  const b = document.createElement('button'),
    p = document.createElement('canvas'),
    old = g;
  p.width = 132;
  p.height = 96;
  g = p.getContext('2d');
  at(66, 88, 0.36, () => car(CARS[i], c));
  g = old;
  b.append(p);
  return b;
}
function freeRide() {
  if (asleep()) return rest();
  clear();
  free = true;
  kind = '';
  mode = 'card';
  lv = save.done.at(-1) ?? 0;
  color = save.colors[lv] || CARS[lv].paint;
  parts = [];
  idle = 0;
  $('title').hidden = true;
  $('home').hidden = false;
  if (history.state != 'dig') history.pushState('dig', '');
  resize();
  card(
    tr(...ROAD),
    tr(
      'Обери машинку й фарбу, склади її та їдь, скільки хочеш! Торкайся екрана, щоб дістати яблуко.',
      'Pick a car and a colour, put it together and drive as long as you like! Tap the screen to reach an apple.',
    ),
    tr('Обираю!', 'Let me pick!'),
    choose,
    tr('На початок', 'Home'),
    leave,
    portrait(lv, color),
  );
}
function choose() {
  mode = 'choose';
  const all = CARS.map((L, i) => {
    const b = tile(i, save.colors[i] || L.paint);
    b.setAttribute('aria-label', tr(...L.name));
    b.setAttribute('aria-pressed', i == lv);
    b.onclick = () => {
      lv = i;
      color = save.colors[i] || L.paint;
      all.forEach((o, j) => o.setAttribute('aria-pressed', j == i));
      tone(420, 0.12, 'sine', 0.08, 640);
      say(tr(...L.name) + '.');
    };
    return b;
  });
  $('cars').replaceChildren(...all);
  $('cars').hidden = false;
  cans();
  $('ride').textContent = tr('До роботи!', 'To work!');
  all[lv].scrollIntoView({ block: 'nearest', inline: 'center' });
}
function finished() {
  mode = 'card';
  ending(
    tr('Доїхали!', 'We made it!'),
    tr(...CARS[lv].end) + prize(),
    CARS.length,
    tr('До гаража', 'To the garage'),
    portrait(lv, color),
  );
}

/* ---------- палець і клавіші ---------- */
let finger = null,
  grab = { x: 0, y: 0 };
cv.addEventListener('pointerdown', (e) => {
  if (mode == 'drive') return jump();
  if ((mode != 'build' && mode != 'load') || held) return;
  idle = 0;
  const near = (p) => Math.hypot(p.x - e.clientX, p.y - e.clientY),
    p = parts.filter((p) => !p.slot).sort((a, b) => near(a) - near(b))[0];
  if (!p || near(p) > 70 * Z + 12) return void (kind && tapLoad(e));
  held = p;
  finger = e.pointerId;
  grab = { x: p.x - e.clientX, y: p.y - e.clientY };
  tone(420, 0.08, 'sine', 0.06);
  if (!kind) tell(tr(...PARTS[p.k]));
});
addEventListener('pointermove', (e) => {
  if (!held || e.pointerId !== finger) return;
  idle = 0;
  held.x = e.clientX + grab.x;
  held.y = e.clientY + grab.y;
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => held && e.pointerId === finger && drop(held));
// без миші: пробіл або Enter ставить наступну деталь, а в дорозі підстрибує
addEventListener('keydown', (e) => {
  if (!/^( |Enter)$/.test(e.key) || e.target != cv || e.repeat) return;
  e.preventDefault();
  if (mode == 'drive') jump();
  else if (mode == 'load') loadUp(parts[0], true);
  else if (mode == 'build') {
    const p = parts.find((p) => !p.slot);
    if (p && !held) fit(p, freeSlots(p.k)[0]);
  }
});

titled('Гараж Гайки', 'Nutty’s Garage');
cv.setAttribute('role', 'application');
cv.setAttribute(
  'aria-label',
  tr('Гараж. Пробіл ставить наступну деталь, а в дорозі підстрибує.', 'Garage. Space fits the next part, and hops on the road.'),
);
window.garage = {
  CARS,
  save,
  step,
  draw,
  begin,
  freeRide,
  spotOf,
  jump,
  lesson: (k) => lesson(k),
  bed: () => bed(),
  get s() {
    return { cargo, free, shade, apples, sights, road, mode, lv, parts, color, eaten, held, W, H };
  },
};
run();
