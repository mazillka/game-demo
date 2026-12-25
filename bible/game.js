/* Біблійні історії для дітей: переказ власними словами. Бога не малюємо: лише світло. Сторінка: [українською, англійською, малюнок 360×300]. */
const REST = ['Книжка закрита до завтра', 'The book is closed until tomorrow'];
const man = (robe, x, y, s = 1, o = {}, flip = 1) => at(x, y, s, () => human(robe, o), 0, flip);
const light = (x, y, r) => {
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12;
    P(
      `M${x + Math.cos(a) * r * 0.7} ${y + Math.sin(a) * r * 0.7} L${x + Math.cos(a) * r * 1.5} ${y + Math.sin(a) * r * 1.5}`,
      null,
      '#fff3a899',
      9,
    );
  }
  glow(x, y, r * 1.3);
  E(x, y, r * 0.55, r * 0.55, '#fffbe0');
};
const angel = (x, y, s = 1, up = false) =>
  at(x, y, s, () => {
    glow(0, -90, 110);
    sticker(() => {
      for (const f of [-1, 1]) P(`M${f * 14} -88 Q${f * 74} -150 ${f * 82} -84 Q${f * 74} -40 ${f * 16} -62Z`, '#ffffff');
    }, 3)();
    human('#fff6df', { hair: '#e8b04a', belt: '#ffd23f', up });
    P('M-22 -160 Q0 -170 22 -160 Q0 -150 -22 -160Z', null, '#ffd23f', 4);
  });
const water = (y, c = '#5fb4dd', h = 300) => {
  P(`M0 ${y} Q30 ${y - 12} 60 ${y} T120 ${y} T180 ${y} T240 ${y} T300 ${y} T360 ${y} V${h} H0Z`, c);
  for (const [x, d] of [
    [40, 24],
    [150, 40],
    [260, 26],
    [320, 52],
    [90, 60],
  ])
    if (y + d < h) P(`M${x} ${y + d} q12 -9 24 0`, null, '#ffffffaa', 4);
};
const house = (x, y, s = 1, c = '#e8c48f') =>
  at(
    x,
    y,
    s,
    sticker(
      () => (
        P('M-50 0 V-74 H50 V0Z', c),
        P('M-58 -74 H58 V-88 H-58Z', '#c98a55'),
        P('M-13 0 V-32 Q0 -48 13 -32 V0Z', '#6b4030'),
        P('M24 -36 H38 V-54 H24Z', '#ffd95e')
      ),
      3,
    ),
  );
const ship = (x, y, s = 1, r = 0) =>
  at(
    x,
    y,
    s,
    sticker(
      () => (
        P('M0 -30 V-122', null, '#6b4030', 7),
        P('M6 -116 Q66 -90 62 -44 L6 -40Z', '#fff6e3'),
        P('M-78 -34 H78 Q66 6 40 10 H-44 Q-68 6 -78 -34Z', '#b9793f')
      ),
      4,
    ),
    r,
  );
const donkey = (x, y, s = 1, flip = 1) =>
  at(
    x,
    y,
    s,
    sticker(() => {
      for (const q of [-34, -16, 20, 38]) (P(`M${q} -34 V-4`, null, INK, 15), P(`M${q} -34 V-4`, null, '#8f93a8', 9));
      E(2, -52, 52, 28, '#a3a7ba');
      P('M40 -66 L62 -104', null, INK, 32);
      P('M40 -66 L62 -104', null, '#a3a7ba', 25);
      E(58, -140, 7, 22, '#a3a7ba', -0.2);
      E(74, -138, 7, 22, '#a3a7ba', 0.25);
      E(72, -106, 27, 19, '#a3a7ba', 0.25);
      E(88, -100, 13, 12, '#e4e6ee');
      eye(68, -112, 4);
      P('M-48 -62 Q-66 -54 -62 -34', null, INK, 5);
    }, 3),
    0,
    flip,
  );
const basket = (x, y, s = 1) =>
  at(x, y, s, () => {
    sticker(
      () => (
        E(0, -26, 34, 20, '#fff6e3'),
        E(-2, -32, 15, 14, '#f0bd92'),
        P('M-9 -33 q4 4 8 0 M1 -33 q4 4 8 0', null, INK, 2.5),
        P('M-46 -26 Q0 -10 46 -26 Q42 14 0 16 Q-42 14 -46 -26Z', '#d9a066')
      ),
      3,
    )();
    P('M-34 -10 Q0 4 34 -10 M-26 4 Q0 14 26 4', null, '#a5713f', 4);
  });
const reeds = (list) =>
  list.forEach(
    ([x, y]) => (
      P(`M${x} ${y} V${y - 74} M${x + 10} ${y} V${y - 56}`, null, '#4c8a3f', 5),
      E(x, y - 78, 6, 15, '#8a5a34'),
      E(x + 10, y - 60, 5, 12, '#8a5a34')
    ),
  );
const lamb = (x, y, s = 0.3, flip = 1) => at(x, y, s, () => beast('sheep', 0.01), 0, flip);
const lion = (x, y, s = 0.4, calmOne = 0.01, flip = 1) => at(x, y, s, () => beast('lion', calmOne), 0, flip);
const harp = (x, y, s = 1) =>
  at(
    x,
    y,
    s,
    sticker(
      () => (
        P('M-16 20 Q-34 -30 14 -34 Q20 -10 16 20Z', null, '#d9962a', 8),
        P('M-8 16 V-20 M0 16 V-26 M8 16 V-28', null, '#fff6e3', 2.5)
      ),
      2,
    ),
  );
const manger = (x, y, s = 1) =>
  at(x, y, s, () => {
    glow(0, -30, 66);
    P('M-34 26 L-16 -4 M34 26 L16 -4', null, '#8a5a34', 9);
    sticker(() => {
      P('M-48 -26 H48 L34 8 H-34Z', '#b9793f');
      P('M-50 -26 Q-30 -44 -10 -32 Q10 -46 28 -34 Q44 -40 50 -26Z', '#ffd95e');
      E(6, -36, 28, 13, '#ffffff');
      E(-18, -42, 14, 13, '#f0bd92');
    }, 3)();
    P('M-25 -42 q4 4 7 0 M-15 -42 q4 4 7 0', null, INK, 2.5);
  });
const star = (x, y, r) => (
  glow(x, y, r * 2),
  P(
    `M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r * 1.7} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28}Z`,
    '#fff3a8',
  )
);
const cave = (c = '#6b5468') => {
  P('M0 0 H360 V300 H0Z', c);
  P('M20 300 V120 Q60 30 180 26 Q300 30 340 120 V300Z', '#8d7488');
  P('M0 250 Q180 226 360 250 V300 H0Z', '#c9a98a');
};
const stable = () => {
  land('night', 220);
  P('M50 250 V120 H310 V250Z', '#7a5238');
  P('M30 126 L180 46 L330 126Z', '#a5713f', INK, 4);
  P('M50 250 V120 M310 250 V120', null, '#5b3b28', 10);
  E(180, 252, 150, 22, '#e3c06a');
};
const JOSEPH = { beard: '#6b4030' },
  MARY = { veil: '#5b8fd6', hair: '#5b3b28' },
  KING = { beard: '#5b3b28', crown: true };

const LEVELS = [
  {
    name: ['Створення світу', 'How the World Began'],
    ask: [
      'Колись не було ні сонця, ні дерев, ні тебе. Як усе почалося?',
      'Once there was no sun, no trees and no you. How did it all begin?',
    ],
    end: ['А що у світі подобається тобі найбільше?', 'And what do you like most in the world?'],
    pages: [
      [
        'Спочатку було темно й тихо. І Бог сказав: «Нехай буде світло!» І стало світло.',
        'In the beginning it was dark and quiet. And God said, “Let there be light!” And there was light.',
        () => {
          P('M0 0 H360 V300 H0Z', '#2a3170');
          light(180, 150, 78);
        },
      ],
      [
        'Потім з’явилося високе небо, а під ним глибоке море. Хвилі вперше сказали: «Ш-ш-ш».',
        'Then came the high sky and, below it, the deep sea. For the first time the waves said “Shhh”.',
        () => {
          P('M0 0 H360 V300 H0Z', '#bfe6fb');
          put('nature', 'cloud', 90, 70, 1.1);
          put('nature', 'cloud', 270, 100, 0.8);
          water(186);
        },
      ],
      [
        'Із води піднялася земля. Вона зазеленіла травою, квітами й деревами, на яких достигли плоди.',
        'Land rose out of the water. It turned green with grass, flowers and trees full of fruit.',
        () => {
          land('day');
          put('nature', 'tree', 90, 170, 1.7);
          put('nature', 'flower', 190, 222, 0.8);
          put('nature', 'flower', 236, 252, 0.7);
          put('food', 'apple', 300, 236, 0.7);
          put('nature', 'mushroom', 160, 268, 0.5);
        },
      ],
      [
        'Удень засяяло сонце, а вночі місяць і зорі. У морі захлюпалися риби, у небі заспівали птахи.',
        'The sun shone by day, the moon and stars by night. Fish splashed in the sea and birds sang in the sky.',
        () => {
          P('M0 0 H180 V300 H0Z', '#bfe6fb');
          P('M180 0 H360 V300 H180Z', '#2a3170');
          put('nature', 'sun', 80, 70, 1);
          put('nature', 'moon', 280, 70, 0.9);
          for (const [x, y] of [
            [214, 50],
            [330, 40],
            [222, 120],
            [334, 132],
          ])
            E(x, y, 3, 3, '#fff8ea');
          at(150, 132, 1, () => dove(false));
          water(196);
          put('water', 'fish', 100, 254, 0.8);
          put('water', 'whale', 262, 250, 0.9);
        },
      ],
      [
        'Прийшли звірі, а тоді перші люди, Адам і Єва. Бог подивився на все й сказав: «Дуже добре!»',
        'Then came the animals and the first people, Adam and Eve. God looked at it all and said, “Very good!”',
        () => {
          land('day');
          put('nature', 'sun', 316, 48, 0.8);
          man('#58b56c', 142, 250, 0.95, { up: true });
          man('#7cc26a', 214, 250, 0.9, { veil: '#8a5a34', up: true });
          lion(56, 262, 0.32);
          lamb(300, 264, 0.32);
          put('zoo', 'giraffe', 330, 170, 0.9);
        },
      ],
    ],
  },
  {
    name: ['Ной і великий дощ', 'Noah and the Great Rain'],
    ask: ['Ной будує корабель далеко від моря. Навіщо?', 'Noah is building a ship far from the sea. Why?'],
    end: ['Коли побачиш веселку, згадай про Ноя!', 'When you see a rainbow, think of Noah!'],
    pages: [
      [
        'Ной був добрим чоловіком. Бог попередив його: «Буде велика повінь. Збудуй ковчег». І Ной узявся до роботи.',
        'Noah was a good man. God warned him: “A great flood is coming. Build an ark.” And Noah set to work.',
        () => {
          land('day', 190);
          at(214, 246, 0.86, ark);
          noah(66, 262, 1);
          P('M92 206 L112 176', null, '#8a5a34', 7);
          P('M100 170 L126 186', null, '#8a8fa3', 14);
        },
      ],
      [
        'До ковчега прийшли тварини, по двоє кожних. Навіть равлики встигли!',
        'The animals came to the ark, two of every kind. Even the snails were on time!',
        () => {
          land('day', 190);
          at(262, 206, 0.6, ark);
          at(40, 268, 0.3, () => beast('elephant', 0.01));
          at(98, 270, 0.3, () => beast('elephant', 0.01));
          lamb(156, 274, 0.24);
          lamb(200, 274, 0.24);
          noah(330, 270, 0.8, true);
        },
      ],
      [
        'Сорок днів лив дощ. Вода вкрила навіть гори, а ковчег гойдався на хвилях, і всередині було сухо й тепло.',
        'It rained for forty days. Water covered even the mountains, but the ark rocked on the waves, dry and warm inside.',
        () => {
          P('M0 0 H360 V300 H0Z', '#8fa6c0');
          put('nature', 'cloud', 80, 50, 1.2);
          put('nature', 'cloud', 274, 56, 1.3);
          at(180, 224, 0.86, ark, -0.05);
          water(212, '#4a93bd');
          drops([
            [40, 120],
            [90, 150],
            [130, 110],
            [230, 120],
            [290, 150],
            [330, 118],
            [180, 60],
          ]);
        },
      ],
      [
        'Дощ ущух. Ной випустив голуба, і той повернувся із зеленою гілочкою. Отже, десь уже є суха земля!',
        'The rain stopped. Noah let out a dove, and it came back with a green twig. So there was dry land somewhere!',
        () => {
          P('M0 0 H360 V300 H0Z', '#cfeafb');
          put('nature', 'sun', 52, 54, 0.8);
          at(120, 256, 0.8, ark);
          water(240);
          noah(170, 186, 0.62, true);
          at(272, 110, 1.4, () => dove(true), 0, -1);
        },
      ],
      [
        'Усі вийшли на берег. А над ними Бог засвітив веселку: знак, що такої повені більше не буде.',
        'Everyone went ashore. And God lit a rainbow above them: a sign that there would never be such a flood again.',
        () => {
          land('day', 210);
          bow(180, 200, 156, 11);
          noah(180, 262, 0.95, true);
          lion(70, 270, 0.3);
          lamb(120, 274, 0.24);
          at(248, 272, 0.28, () => beast('bear', 0.6));
          at(306, 270, 0.28, () => beast('elephant', 0.6));
        },
      ],
    ],
  },
  {
    name: ['Мойсей у кошику', 'Moses in the Basket'],
    ask: ['По річці пливе кошик. А в ньому хтось сопе!', 'A basket is floating down the river. And someone is snoring in it!'],
    end: ['Маленьке немовля виросло й допомогло багатьом людям.', 'The tiny baby grew up and helped a great many people.'],
    pages: [
      [
        'Злий фараон не любив чужих дітей. Тож мама сплела для маленького синочка міцний кошик.',
        'A cruel pharaoh did not like other people’s children. So a mother wove a strong basket for her little son.',
        () => {
          land('dusk');
          house(282, 206, 1.1);
          man('#c96f4a', 110, 250, 1.15, { veil: '#f0d9a8' });
          basket(202, 262, 1);
        },
      ],
      [
        'Вона поставила кошик серед очерету. А старша сестричка Маріам сховалася поруч і пильнувала.',
        'She set the basket among the reeds. His big sister Miriam hid close by and kept watch.',
        () => {
          land('day', 130);
          water(186);
          reeds([
            [30, 226],
            [66, 250],
            [262, 236],
            [334, 250],
          ]);
          basket(170, 244, 1.05);
          man('#e0863f', 304, 208, 0.8, { veil: '#fff1cf' });
          reeds([
            [290, 224],
            [322, 222],
          ]);
        },
      ],
      [
        'До річки прийшла купатися донька фараона. Вона відкрила кошик і всміхнулася: «Яке гарненьке!»',
        'The pharaoh’s daughter came to bathe in the river. She opened the basket and smiled: “What a sweet baby!”',
        () => {
          land('day', 150);
          water(230);
          man('#fff6df', 120, 250, 1.15, { hair: '#2b2333', crown: true, belt: '#3aa6a0' });
          basket(216, 256, 1.05);
          reeds([
            [300, 270],
            [330, 262],
            [20, 276],
          ]);
        },
      ],
      [
        '«Я знаю, хто його доглядатиме!» — вигукнула Маріам. І привела свою маму. Як же мама зраділа!',
        '“I know who can look after him!” cried Miriam. And she brought her own mother. How happy Mother was!',
        () => {
          land('day');
          house(300, 180, 0.9, '#f3d9a4');
          man('#c96f4a', 128, 256, 1.15, { veil: '#f0d9a8' });
          basket(196, 266, 0.9);
          man('#e0863f', 270, 262, 0.85, { veil: '#fff1cf', up: true });
          put('nature', 'flower', 40, 250, 0.7);
        },
      ],
      [
        'Хлопчика назвали Мойсеєм. Він виріс і повів свій народ на волю, і навіть море розступилося перед ним.',
        'The boy was named Moses. He grew up and led his people to freedom, and even the sea parted before him.',
        () => {
          P('M0 0 H360 V300 H0Z', '#ffe3a8');
          P('M110 300 L156 110 H204 L250 300Z', '#e3cf86');
          P('M0 60 Q90 40 150 112 L104 300 H0Z', '#4a93bd');
          P('M360 60 Q270 40 210 112 L256 300 H360Z', '#4a93bd');
          for (const [x, y] of [
            [30, 120],
            [60, 190],
            [24, 240],
            [300, 120],
            [280, 190],
            [320, 250],
          ])
            P(`M${x} ${y} q12 -9 24 0`, null, '#ffffffaa', 4);
          put('water', 'fish', 52, 156, 0.5);
          put('water', 'fish', 316, 206, 0.5);
          man('#c0503a', 180, 276, 1.05, { beard: '#8a7a6a', hair: '#8a7a6a', up: true });
          P('M230 288 V120', null, '#8a5a34', 7);
        },
      ],
    ],
  },
  {
    name: ['Давид і велетень', 'David and the Giant'],
    ask: [
      'Велетень кричить так, що аж трава лягає. Хто не злякається?',
      'A giant is shouting so loudly that the grass lies flat. Who will not be scared?',
    ],
    end: ['Сміливим можна бути й тоді, коли ти маленький.', 'You can be brave even when you are small.'],
    pages: [
      [
        'Давид був наймолодшим братом. Він пас овечок, грав їм на арфі й проганяв від них навіть лева.',
        'David was the youngest brother. He looked after the sheep, played the harp to them and even chased away a lion.',
        () => {
          land('day');
          put('nature', 'sun', 316, 48, 0.8);
          man('#e0863f', 130, 252, 1);
          harp(172, 210, 1.1);
          lamb(238, 262, 0.32);
          lamb(300, 250, 0.28, -1);
          lamb(46, 266, 0.28);
        },
      ],
      [
        'Одного дня прийшов велетень Голіаф, високий, як дерево. «Хто вийде проти мене?» — ревів він. Усі поховалися.',
        'One day came the giant Goliath, tall as a tree. “Who will stand against me?” he roared. Everyone hid.',
        () => {
          land('dry');
          man('#7a5bd0', 236, 286, 1.7, { beard: '#3a2a26', hair: '#8a8fa3', up: true, belt: '#8a8fa3' });
          put('nature', 'tree', 44, 190, 1.2);
          man('#4d9fe0', 74, 270, 0.55, { sad: true });
          man('#58b56c', 112, 274, 0.55, { sad: true });
        },
      ],
      [
        '«Я вийду, — сказав Давид. — Мені допоможе Бог». Цар дав йому свої обладунки, та вони були завеликі.',
        '“I will go,” said David. “God will help me.” The king gave him his armour, but it was much too big.',
        () => {
          P('M0 0 H360 V300 H0Z', '#f3d9a4');
          P('M0 0 H360 L300 60 Q180 90 60 60Z', '#c0503a');
          E(180, 280, 170, 26, '#d3b27a');
          man('#7a5bd0', 108, 266, 1.25, KING);
          man('#e0863f', 246, 266, 0.9);
          at(
            246,
            176,
            1,
            sticker(() => (P('M-34 0 Q-36 -46 0 -48 Q36 -46 34 0Z', '#a9b1c9'), P('M-34 0 H34', null, '#6b7086', 7)), 3),
          );
        },
      ],
      [
        'Тоді Давид узяв лише пращу й п’ять камінців. Один камінець влучив, і велетень гепнувся на землю!',
        'So David took only his sling and five pebbles. One pebble hit home, and the giant thumped to the ground!',
        () => {
          land('dry');
          at(244, 244, 1.35, () => human('#7a5bd0', { beard: '#3a2a26', hair: '#8a8fa3', sad: true, belt: '#8a8fa3' }), 1.35);
          man('#e0863f', 74, 262, 0.95, { up: true });
          P('M120 146 Q150 120 176 150', null, '#8a5a34', 4);
          for (const x of [96, 112, 128, 144]) E(x, 274, 6, 5, '#8a8fa3');
          for (const [x, y] of [
            [300, 120],
            [330, 150],
            [276, 100],
          ])
            put('shapes', 'star', x, y, 0.24);
        },
      ],
      [
        'Люди співали й танцювали. Минули роки, і хлопчик з арфою став царем.',
        'People sang and danced. Years went by, and the boy with the harp became king.',
        () => {
          land('day');
          house(56, 190, 0.9);
          house(316, 186, 0.9, '#f3d9a4');
          man('#e0863f', 180, 262, 1.2, { crown: true });
          harp(230, 214, 1.2);
          man('#4d9fe0', 84, 268, 0.75, { up: true });
          man('#ff8fb8', 290, 268, 0.75, { veil: '#fff1cf', up: true });
        },
      ],
    ],
  },
  {
    name: ['Даниїл і леви', 'Daniel and the Lions'],
    ask: [
      'У темній ямі гарчать леви. А Даниїлові зовсім не страшно!',
      'Lions are growling in a dark pit. But Daniel is not afraid at all!',
    ],
    end: ['Леви муркотіли, наче великі коти. Помуркочи і ти!', 'The lions purred like big cats. Can you purr too?'],
    pages: [
      [
        'Даниїл жив у далекому місті й був помічником царя. Тричі на день він відчиняв вікно й молився Богові.',
        'Daniel lived in a faraway city and helped the king. Three times a day he opened his window and prayed to God.',
        () => {
          P('M0 0 H360 V300 H0Z', '#e8c48f');
          P('M200 40 H320 V170 H200Z', '#bfe6fb', '#8a5a34', 9);
          put('nature', 'sun', 260, 100, 0.8);
          P('M0 246 H360 V300 H0Z', '#b98a5a');
          man('#4d86c6', 120, 274, 1.3, { beard: '#5b3b28' });
        },
      ],
      [
        'Заздрісні люди вмовили царя видати наказ: «Молитися не можна!» Та Даниїл не перестав.',
        'Jealous people talked the king into a new law: “No praying!” But Daniel did not stop.',
        () => {
          P('M0 0 H360 V300 H0Z', '#d9b3c9');
          P('M0 250 H360 V300 H0Z', '#a5713f');
          man('#c0503a', 180, 262, 1.25, { ...KING, sad: true });
          man('#7a7f99', 66, 270, 0.95, { beard: '#3a2a26', sad: true });
          man('#7a7f99', 296, 270, 0.95, { hair: '#3a2a26', sad: true });
          P('M228 150 H274 V206 H228Z', '#fff6df', INK, 4);
          P('M236 166 H266 M236 178 H266 M236 190 H256', null, '#8a8fa3', 4);
        },
      ],
      [
        'Його кинули в яму до левів. Леви підійшли ближче, ще ближче…',
        'He was thrown into the lions’ pit. The lions came closer, and closer still…',
        () => {
          cave();
          man('#4d86c6', 180, 262, 0.95, { beard: '#5b3b28' });
          lion(66, 272, 0.42, 0);
          lion(296, 272, 0.42, 0, -1);
        },
      ],
      [
        'Але Бог послав ангела, і той закрив левам пащі. Леви лягли поруч і замуркотіли.',
        'But God sent an angel, who shut the lions’ mouths. The lions lay down beside him and began to purr.',
        () => {
          cave('#4a3f63');
          angel(180, 208, 0.95, true);
          man('#4d86c6', 180, 276, 0.72, { beard: '#5b3b28' });
          lion(72, 278, 0.4);
          lion(290, 278, 0.4, 0.01, -1);
        },
      ],
      [
        'Уранці прибіг цар: «Даниїле, ти живий?» — «Живий і цілий!» І цар зрадів дужче за всіх.',
        'In the morning the king came running: “Daniel, are you alive?” “Safe and sound!” And the king was happiest of all.',
        () => {
          land('day');
          put('nature', 'sun', 320, 46, 0.8);
          man('#c0503a', 250, 264, 1.15, { ...KING, up: true });
          man('#4d86c6', 118, 264, 1.1, { beard: '#5b3b28', up: true });
          lion(184, 282, 0.22, 0.6);
        },
      ],
    ],
  },
  {
    name: ['Йона і велика риба', 'Jonah and the Big Fish'],
    ask: ['Йона тікає морем. Та від Бога хіба втечеш?', 'Jonah is running away by sea. But can you run away from God?'],
    end: [
      'Помилитися може кожен. Головне — повернути на добру дорогу.',
      'Anyone can make a mistake. What matters is turning back to the right path.',
    ],
    pages: [
      [
        'Бог попросив Йону піти в місто Ніневію. А Йона сів на корабель і поплив зовсім в інший бік.',
        'God asked Jonah to go to the city of Nineveh. But Jonah took a ship and sailed the other way.',
        () => {
          P('M0 0 H360 V300 H0Z', '#bfe6fb');
          put('nature', 'sun', 306, 56, 0.8);
          man('#3aa6a0', 158, 196, 0.6, { beard: '#8a5a34' });
          ship(176, 222, 1.35);
          water(214);
        },
      ],
      [
        'Здійнялася буря! «Це через мене», — зітхнув Йона й стрибнув у море. І хвилі одразу вщухли.',
        'A storm blew up! “It is because of me,” sighed Jonah and jumped into the sea. At once the waves grew calm.',
        () => {
          P('M0 0 H360 V300 H0Z', '#7f8fae');
          put('nature', 'cloud', 90, 50, 1.3);
          put('nature', 'cloud', 260, 46, 1.2);
          P('M206 80 L186 120 H206 L190 156', null, '#ffd23f', 7);
          ship(130, 220, 1.1, -0.2);
          at(268, 224, 0.62, () => human('#3aa6a0', { beard: '#8a5a34', up: true, sad: true }), 0.3);
          water(222, '#3f7fa8');
          drops([
            [40, 130],
            [230, 120],
            [330, 140],
            [300, 90],
          ]);
        },
      ],
      [
        'Ам! Йону проковтнула велика риба. Він не постраждав, тільки дуже здивувався.',
        'Gulp! A big fish swallowed Jonah. He was not hurt, only very surprised.',
        () => {
          water(-20, '#4a93bd');
          put('water', 'whale', 184, 160, 3);
          put('water', 'fish', 50, 254, 0.5);
          put('water', 'starfish', 314, 270, 0.5);
          for (const [x, y, r] of [
            [300, 60, 9],
            [320, 36, 6],
            [44, 80, 7],
          ])
            E(x, y, r, r, '#ffffff77');
        },
      ],
      [
        'Три дні сидів Йона в темному животі, молився й думав: «Дарма я тікав». І йому стало легше.',
        'For three days Jonah sat in the dark belly, prayed and thought, “I should not have run away.” And he felt better.',
        () => {
          P('M0 0 H360 V300 H0Z', '#6b3b52');
          for (let i = 0; i < 5; i++) P(`M${30 + i * 75} 0 Q${70 + i * 55} 130 ${30 + i * 75} 260`, null, '#8d4f69', 12);
          P('M0 250 Q180 224 360 250 V300 H0Z', '#4a93bd');
          glow(210, 190, 80);
          man('#3aa6a0', 180, 262, 1.1, { beard: '#8a5a34' });
          put('water', 'fish', 296, 268, 0.45);
        },
      ],
      [
        'Риба випустила його на берег. І Йона пішов до Ніневії, туди, куди його просили.',
        'The fish let him out on the shore. And Jonah went to Nineveh, just as he had been asked.',
        () => {
          P('M0 0 H360 V300 H0Z', '#bfe6fb');
          house(296, 176, 0.8);
          house(236, 180, 0.7, '#f3d9a4');
          water(180);
          P('M120 300 Q160 190 360 176 V300Z', '#f7dd9b');
          put('water', 'whale', 62, 214, 1.1);
          man('#3aa6a0', 232, 272, 1, { beard: '#8a5a34', up: true });
        },
      ],
    ],
  },
  {
    name: ['Різдво', 'Christmas'],
    ask: [
      'Уночі над маленьким містом засяяла нова зірка. Ходімо за нею!',
      'One night a new star shone over a little town. Let us follow it!',
    ],
    end: [
      'Відтоді щороку люди святкують Різдво. З Різдвом!',
      'Ever since, people celebrate Christmas every year. Merry Christmas!',
    ],
    pages: [
      [
        'До дівчини Марії прийшов ангел: «Не бійся! У тебе народиться син, Ісус. Він принесе людям любов».',
        'An angel came to a young woman called Mary: “Do not be afraid! You will have a son, Jesus. He will bring people love.”',
        () => {
          P('M0 0 H360 V300 H0Z', '#d8c7ea');
          P('M0 246 H360 V300 H0Z', '#b98a5a');
          angel(116, 256, 1.1);
          man('#7fb0e8', 266, 264, 1.05, MARY);
        },
      ],
      [
        'Марія та Йосип вирушили у Вифлеєм. Дорога була довга, а в місті не знайшлося жодної вільної кімнати.',
        'Mary and Joseph set off for Bethlehem. The road was long, and there was not one free room in the town.',
        () => {
          land('night');
          house(300, 190, 0.8);
          house(238, 184, 0.6, '#cfa978');
          man('#7fb0e8', 150, 222, 0.7, MARY);
          donkey(150, 268, 1);
          man('#a5713f', 262, 272, 0.95, JOSEPH);
        },
      ],
      [
        'Вони заночували в хліві, серед овечок. Там і народився Ісус. Мама поклала його в ясла на сіно.',
        'They spent the night in a stable among the sheep. There Jesus was born. His mother laid him in a manger on the hay.',
        () => {
          stable();
          man('#7fb0e8', 112, 256, 0.88, MARY);
          man('#a5713f', 252, 256, 0.92, JOSEPH);
          manger(182, 248, 0.95);
          lamb(306, 270, 0.24);
          at(56, 272, 0.24, () => beast('sheep', 0.01));
        },
      ],
      [
        'На полі пастухи стерегли отару. Раптом небо засяяло, і ангели заспівали: «Радійте! Народився Спаситель!»',
        'In the fields shepherds were watching their flock. Suddenly the sky lit up and angels sang: “Rejoice! The Saviour is born!”',
        () => {
          land('night', 220);
          angel(180, 156, 0.9, true);
          angel(70, 140, 0.55, true);
          angel(290, 140, 0.55, true);
          man('#8a5a34', 86, 276, 0.75, { beard: '#5b3b28', up: true });
          man('#58754a', 280, 276, 0.75, { up: true });
          lamb(150, 282, 0.24);
          lamb(212, 282, 0.24);
        },
      ],
      [
        'Здалеку прийшли мудреці. Їх вела зірка. Вони принесли дарунки й уклонилися малому Ісусові.',
        'Wise men came from far away, led by a star. They brought gifts and bowed to the baby Jesus.',
        () => {
          stable();
          star(180, 34, 24);
          manger(180, 250, 0.9);
          man('#7fb0e8', 122, 252, 0.72, MARY);
          man('#c0503a', 232, 262, 0.78, { ...KING });
          man('#7a5bd0', 278, 268, 0.78, { ...KING, beard: '#f3f0ea' });
          man('#3aa6a0', 324, 272, 0.78, { ...KING, skin: '#9a6a48' });
          lamb(60, 274, 0.26);
        },
      ],
    ],
  },
  {
    name: ['Загублена овечка', 'The Lost Sheep'],
    ask: ['Одна, дві, три… Однієї овечки бракує! Де вона?', 'One, two, three… One sheep is missing! Where is she?'],
    end: ['Для того, хто любить, важливий кожен. І ти теж!', 'To someone who loves, everyone matters. And so do you!'],
    pages: [
      [
        'Цю історію розповідав дітям і дорослим Ісус. Жив собі пастух, і було в нього аж сто овечок.',
        'Jesus told this story to children and grown-ups. There was a shepherd who had a hundred sheep.',
        () => {
          land('day');
          put('nature', 'sun', 316, 46, 0.8);
          man('#8a5a34', 70, 250, 1.05, { beard: '#5b3b28' });
          for (const [x, y, s] of [
            [150, 214, 0.22],
            [206, 208, 0.22],
            [262, 214, 0.22],
            [318, 222, 0.22],
            [140, 272, 0.28],
            [208, 274, 0.28],
            [278, 276, 0.28],
            [338, 276, 0.28],
          ])
            lamb(x, y, s);
        },
      ],
      [
        'Увечері він порахував їх: дев’яносто дев’ять. Найменша десь загубилася!',
        'In the evening he counted them: ninety-nine. The smallest one was lost!',
        () => {
          land('dusk');
          P('M130 250 H350 M130 226 H350 M140 262 V206 M210 262 V206 M280 262 V206 M344 262 V206', null, '#8a5a34', 7);
          lamb(176, 252, 0.26);
          lamb(246, 252, 0.26);
          lamb(312, 252, 0.26);
          man('#8a5a34', 66, 266, 1.1, { beard: '#5b3b28', sad: true });
        },
      ],
      [
        'Пастух узяв ліхтар і пішов шукати. Через гори, через яри, темної ночі.',
        'The shepherd took a lamp and went to look for her, over hills and valleys, in the dark night.',
        () => {
          land('night', 190);
          P('M210 230 L280 120 L350 230Z', '#4a6a8d');
          man('#8a5a34', 138, 262, 1.1, { beard: '#5b3b28' });
          glow(186, 214, 60);
          E(186, 214, 11, 14, '#ffd95e');
          put('nature', 'moon', 56, 56, 0.7);
        },
      ],
      [
        '«Ме-е!» — почулося з колючого куща. Пастух обережно визволив овечку й посадив собі на плечі.',
        '“Baa!” came from a thorny bush. The shepherd gently freed the sheep and lifted her onto his shoulders.',
        () => {
          land('night', 200);
          for (const [x, y, r] of [
            [292, 226, 34],
            [326, 206, 32],
            [260, 246, 26],
          ])
            E(x, y, r, r * 0.85, '#3f7a5a');
          man('#8a5a34', 146, 272, 1.2, { beard: '#5b3b28', up: true });
          lamb(146, 146, 0.26);
          glow(146, 130, 60);
        },
      ],
      [
        'Удома він скликав друзів: «Радійте зі мною! Я знайшов свою овечку!» І всі танцювали до ранку.',
        'At home he called his friends: “Be glad with me! I have found my sheep!” And they all danced until morning.',
        () => {
          land('dusk');
          house(320, 186, 0.9);
          man('#8a5a34', 176, 264, 1.1, { beard: '#5b3b28', up: true });
          lamb(228, 276, 0.32);
          man('#4d9fe0', 84, 268, 0.9, { up: true });
          man('#ff8fb8', 296, 270, 0.88, { veil: '#fff1cf', up: true });
          lamb(34, 280, 0.22);
        },
      ],
    ],
  },
];
const COVER = [1, 6, 4];
LEVELS.frozen = true; // малюнки тут не рухаються: сторінку малюємо один раз
LEVELS.draw = (i) => at(-54, -45, 0.3, LEVELS[i].pages[[4, 4, 1, 1, 3, 2, 2, 3][i]][2]);
titled('Біблійні історії', 'Bible Stories');
cv.setAttribute('aria-label', tr('Книжка з малюнками. Стрілки гортають сторінки.', 'A picture book. Arrow keys turn the pages.'));
levels('bible');
