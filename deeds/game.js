/* Біблійні ігри: ті самі вісім історій, що й у книжці, але тут допомагає дитина. Бога не малюємо: лише світло.
   Історія складається з дій (acts), кожна одного з чотирьох видів:
   rub: потерти місця пальцем; put: перетягнути речі на їхні місця; path: провести героя стежкою; tap: знайти потрібне.
   Поле w×h: щонайменше 360×330 одиниць, далі скільки дасть екран. F: вільна частина поля без кнопок і речей унизу. */
const REST = ['Історії відпочивають до завтра', 'The stories are resting until tomorrow'];
let w = 360,
  h = 330,
  s = 1,
  F = { x: 0, y: 0, w: 1, h: 1 };
const fx = (k) => F.x + F.w * k,
  fy = (k) => F.y + F.h * k;
// краєвид 360×300, розтягнутий на все поле
const wide0 = (f) => {
  g.save();
  g.scale(w / 360, h / 300);
  f();
  g.restore();
};
const sea = (top, sky = '#cfeafb', c = '#5fb4dd') =>
  wide0(() => {
    P('M0 0 H360 V300 H0Z', sky);
    water(top, c);
  });
const heart = (x, y, k) =>
  k > 0.05 && at(x, y, k, () => P('M0 12 C-26 -8 -14 -26 0 -12 C14 -26 26 -8 0 12Z', '#ff6f91', '#fff', 3));
/* ---------- частини ковчега: разом це той самий корабель, що й ark із people.js ---------- */
const HULL = sticker(() => {
  P('M-150 -100 Q0 -80 150 -100 Q140 -14 92 0 H-92 Q-140 -14 -150 -100Z', '#b9793f');
  P('M-141 -66 Q0 -46 141 -66 M-128 -32 Q0 -16 128 -32', null, '#8a5a34', 5);
}, 4);
const CABIN = sticker(() => P('M-44 -92 V-138 H44 V-92Z', '#d9a066'), 4);
const ROOF = sticker(() => P('M-58 -134 L0 -174 L58 -134Z', '#b8532f'), 4);
const DOOR = sticker(() => P('M-20 -96 V-122 Q0 -138 20 -122 V-96Z', '#5b3b28'), 4);
// річ для дії put: малюнок, місце на полі [x, y, масштаб], а mid і fit ставлять її посередині кружечка внизу
const part = (draw, mid, fit) => ({ draw, mid, fit, spot: () => [fx(0.5), fy(1), Math.min(F.w / 330, F.h / 185, 1.5)] });
const thing = (draw, x, y, k = 1, fit = 0.75) => ({ draw, mid: 0, fit, spot: () => [fx(x), fy(y), k] });
const card0 = (set, name) => () => put(set, name, 0, 0, 1);
const gift = (c, body) => sticker(() => (P(body, c), P('M-22 -8 H22', null, '#fff6e3', 6)), 3);
const bush = sticker((c) => {
  for (const [x, y, r] of [
    [-26, -22, 26],
    [24, -24, 28],
    [0, -40, 28],
    [0, -16, 26],
  ])
    E(x, y, r, r, c);
}, 3);
const bushy = (c) => {
  bush(c);
  for (const [x, y] of [
    [-22, -26],
    [8, -46],
    [24, -20],
  ])
    E(x, y, 4, 4, '#ff8fb8');
};
const pebble = sticker(() => (E(0, 0, 25, 18, '#a9b1c9'), E(-7, -6, 7, 3.5, '#e4e6ee')), 3);
const goliath = (sit) =>
  sit
    ? at(0, 0, 1, () => human('#7a5bd0', { beard: '#3a2a26', hair: '#8a8fa3', sad: true, belt: '#8a8fa3' }), 0.5)
    : human('#7a5bd0', { beard: '#3a2a26', hair: '#8a8fa3', up: true, belt: '#8a8fa3' });
const DANIEL = { beard: '#5b3b28' },
  JONAH = { beard: '#8a5a34' },
  WISE = [
    ['#c0503a', KING],
    ['#7a5bd0', { ...KING, beard: '#f3f0ea' }],
    ['#3aa6a0', { ...KING, skin: '#9a6a48' }],
  ];
const night = (y = 190) => {
  wide0(() => land('night', y, false));
  for (let i = 0; i < 24; i++)
    E(w * (((i * 71 + 20) % 360) / 360), h * (((i * 47 + 12) % 150) / 300), 1.6 + (i % 2), 1.6 + (i % 2), '#fff8ea');
};
const giant = () => Math.min(1.25, F.h / 200); // розмір велетня залежить від висоти поля
const brow = () => 0.98 - (140 * giant()) / F.h;
// вогник уздовж стежки: спалахує, коли герой пройшов повз
const spark = (lit) => (
  lit && glow(0, 0, 26),
  at(0, 0, 0.8, () => P('M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z', lit ? '#ffd23f' : '#ffffff99'))
);

const LEVELS = [
  {
    name: ['Нехай буде світло!', 'Let There Be Light!'],
    ask: [
      'Бог створив цей чудовий світ. Подивися, як усе з’являлося!',
      'God made this wonderful world. See how it all appeared!',
    ],
    end: ['Як гарно навколо! І Бог сказав: «Дуже добре!»', 'How beautiful it is! And God said, “Very good!”'],
    pic: () => {
      land('day');
      light(180, 90, 60);
      put('nature', 'tree', 70, 190, 1.3);
      put('nature', 'flower', 300, 240, 0.8);
    },
    acts: [
      {
        kind: 'rub',
        say: [
          'Спочатку було темно. Потри темряву пальцем, і засяє світло!',
          'At first it was dark. Rub the darkness, and light will shine!',
        ],
        back: () => (wide0(() => P('M0 0 H360 V300 H0Z', '#bfe6fb')), light(w / 2, h / 2, Math.min(w, h) * 0.24)),
        need: 0.9,
        spots: () =>
          Array.from({ length: 12 }, (_, i) => {
            const nx = w > h ? 4 : 3,
              ny = 12 / nx;
            return { x: (w * ((i % nx) + 0.5)) / nx, y: (h * (((i / nx) | 0) + 0.5)) / ny, r: Math.hypot(w / nx, h / ny) * 0.62 };
          }),
        draw: (p) => {
          g.globalAlpha = Math.min(1, p.k * 1.4);
          E(0, 0, p.r, p.r, '#232a63');
          for (let i = 0; i < 3; i++) E(p.r * (i * 0.35 - 0.35), p.r * (((i * 2) % 3) * 0.3 - 0.3), 2.5, 2.5, '#fff8ea');
          g.globalAlpha = 1;
        },
      },
      {
        kind: 'put',
        say: [
          'Бог усьому дав своє місце. Перетягни кожне туди, де воно живе!',
          'God gave everything its place. Drag each one to where it lives!',
        ],
        back: () => {
          wide0(() => {
            land('day', 150);
            P('M210 0 H360 V130 Q300 100 210 140Z', '#2a3170');
            for (const [x, y] of [
              [226, 30],
              [336, 24],
              [240, 96],
              [340, 90],
            ])
              E(x, y, 2.4, 2.4, '#fff8ea');
            water(205, '#5fb4dd', 300);
          });
        },
        things: [
          thing(card0('nature', 'sun'), 0.1, 0.12, 0.85),
          thing(card0('nature', 'moon'), 0.7, 0.12, 0.7),
          thing(card0('nature', 'tree'), 0.26, 0.56, 0.95),
          thing(card0('water', 'fish'), 0.4, 0.9, 0.75),
          thing(() => dove(false), 0.45, 0.24, 0.9, 1),
          thing(() => lamb(0, 40, 0.28), 0.87, 0.6, 0.95),
        ],
      },
    ],
  },
  {
    name: ['Збудуй ковчег', 'Build the Ark'],
    ask: ['Буде великий дощ. Допоможи Ноєві збудувати корабель!', 'A great rain is coming. Help Noah build a ship!'],
    end: ['Голуб знайшов сушу. Усі врятовані!', 'The dove has found dry land. Everyone is safe!'],
    pic: () => {
      land('day', 190);
      at(200, 256, 0.95, ark);
      noah(60, 268, 0.95, true);
    },
    acts: [
      {
        kind: 'put',
        say: ['Перетягни кожну частину корабля на її місце.', 'Drag every part of the ship to its place.'],
        back: () => {
          wide0(() => land('day', 170));
          F.w > 480 ? noah(fx(0.5) - 230, fy(1), 0.85, true) : noah(fx(0.16), fy(1) - 112, 0.7, true);
        },
        things: [part(HULL, -50, 0.29), part(CABIN, -115, 0.75), part(ROOF, -154, 0.72), part(DOOR, -114, 1.1)],
      },
      {
        kind: 'path',
        say: ['Дощ скінчився. Веди голуба до зеленої гілочки!', 'The rain is over. Lead the dove to the green twig!'],
        back: () => {
          sea(215);
          bow(w / 2, fy(0.62), Math.min(w * 0.42, F.h * 0.55), 9);
          at(fx(0.2), fy(0.92), 0.55, ark);
          put('nature', 'tree', fx(0.88), fy(0.24), 1);
        },
        way: [
          [0.2, 0.55],
          [0.12, 0.2],
          [0.42, 0.12],
          [0.5, 0.5],
          [0.72, 0.62],
          [0.82, 0.34],
        ],
        hero: (_, flip) => at(0, 0, 1.15, () => dove(at0 > 0.96), 0, flip),
      },
    ],
  },
  {
    name: ['Кошик на річці', 'The Basket on the River'],
    ask: ['У кошику плаче маленький Мойсей. Допоможи йому!', 'Little Moses is crying in his basket. Help him!'],
    end: [
      'Царівна всміхнулася й забрала малюка до себе. Він у безпеці!',
      'The princess smiled and took the baby home. He is safe!',
    ],
    pic: () => {
      land('day', 130);
      water(186);
      basket(180, 246, 1.5);
      reeds([
        [40, 280],
        [320, 280],
      ]);
    },
    acts: [
      {
        kind: 'rub',
        say: ['Погойдай кошик пальцем, щоб малюк заснув.', 'Rock the basket with your finger so the baby falls asleep.'],
        back: () => {
          wide0(() => (land('day', 110), water(150)));
          reeds([
            [fx(0.08), fy(0.98)],
            [fx(0.9), fy(1)],
          ]);
        },
        need: 7,
        spots: () => [{ x: w / 2, y: fy(0.62), r: Math.min(F.h * 0.33, F.w * 0.36) }],
        draw: (p, rubbed) => {
          const k = p.r / 52;
          at(0, 0, 1, () => basket(0, 22 * k, k), calm ? 0 : Math.sin(rubbed / 14) * 0.13);
          if (p.k > 0)
            for (const x of [-1, 1])
              P(
                `M${x * 16 * k - 2} ${-22 * k} q${7 * k} ${12 * k} 0 ${14 * k} q${-7 * k} ${-2 * k} 0 ${-14 * k}Z`,
                '#6fb6ff',
                INK,
                2,
              );
          heart(0, -60 * k, (1 - p.k) * k * 1.1);
        },
      },
      {
        kind: 'path',
        say: ['Веди кошик річкою, просто до царівни!', 'Lead the basket down the river, right to the princess!'],
        back: () => {
          wide0(() => land('day', 60));
          road(66, '#5fb4dd');
          reeds([
            [fx(0.42), fy(0.36)],
            [fx(0.02), fy(0.74)],
            [fx(0.55), fy(1)],
          ]);
          man('#fff6df', fx(0.93), fy(0.72), 0.6, { hair: '#2b2333', crown: true, belt: '#3aa6a0' });
        },
        way: [
          [0.1, 0.12],
          [0.4, 0.1],
          [0.78, 0.2],
          [0.7, 0.46],
          [0.3, 0.5],
          [0.2, 0.78],
          [0.5, 0.86],
          [0.76, 0.8],
        ],
        hero: () => basket(0, 14, 0.8),
      },
    ],
  },
  {
    name: ['П’ять камінців', 'Five Pebbles'],
    ask: [
      'Велетень Голіаф усіх лякає. А малий Давид не боїться, бо з ним Бог!',
      'The giant Goliath scares everyone. But little David is not afraid: God is with him!',
    ],
    end: [
      'Гуп! Велетень сів на землю, і вже ніхто його не боявся.',
      'Thump! The giant sat down, and nobody was afraid of him any more.',
    ],
    pic: () => {
      land('dry');
      at(250, 284, 1.45, goliath);
      man('#e0863f', 80, 266, 0.8, { up: true });
    },
    acts: [
      {
        kind: 'tap',
        say: ['Знайди в струмку п’ять гладеньких камінців.', 'Find five smooth pebbles in the stream.'],
        no: ['Це не камінець. Шукай далі!', 'That is not a pebble. Keep looking!'],
        back: () => wide0(() => (land('dry', 40), water(60, '#8fd0ec', 290))),
        count: 5,
        good: pebble,
        bad: [
          card0('nature', 'flower'),
          card0('food', 'apple'),
          card0('water', 'fish'),
          card0('water', 'starfish'),
          card0('nature', 'mushroom'),
        ],
      },
      {
        kind: 'path',
        say: ['Веди камінець від пращі аж до велетня!', 'Lead the pebble from the sling right to the giant!'],
        back: () => {
          wide0(() => land('dry', 190));
          man('#e0863f', fx(0.13), fy(0.98), 0.7, { up: true });
        },
        over: () => at(fx(0.84), fy(0.98), giant(), () => goliath(at0 >= 1)),
        way: () => [
          [0.24, 0.98 - 125 / F.h],
          [0.3, brow() * 0.55],
          [0.52, brow() * 0.25],
          [0.72, brow() * 0.5],
          [0.82, brow()],
        ],
        hero: () => at(0, 0, 0.8, pebble),
      },
    ],
  },
  {
    name: ['Лагідні леви', 'Gentle Lions'],
    ask: [
      'Даниїл сидить у ямі з левами. Та Бог послав ангела, і боятися нічого!',
      'Daniel is in the lions’ pit. But God has sent an angel, so there is nothing to fear!',
    ],
    end: [
      'Мур-мур! Леви проспали до ранку, а Даниїл цілий і здоровий.',
      'Purr! The lions slept until morning, and Daniel is safe and sound.',
    ],
    pic: () => {
      cave('#4a3f63');
      angel(180, 200, 0.85, true);
      man('#4d86c6', 180, 280, 0.72, DANIEL);
      lion(70, 280, 0.42);
      lion(292, 280, 0.42, 0.01, -1);
    },
    acts: [
      {
        kind: 'rub',
        say: ['Погладь кожного лева, поки він не замуркоче.', 'Stroke every lion until it purrs.'],
        back: () => {
          wide0(() => cave('#4a3f63'));
          angel(w / 2, fy(0.42), Math.min(0.85, F.h / 330), true);
          man('#4d86c6', w / 2, fy(w > h ? 0.92 : 0.62), 0.62, DANIEL);
        },
        need: 6,
        spots: () =>
          (w > h
            ? [
                [0.14, 0.7],
                [0.34, 0.76],
                [0.68, 0.76],
                [0.88, 0.7],
              ]
            : [
                [0.2, 0.52],
                [0.8, 0.52],
                [0.28, 0.86],
                [0.74, 0.86],
              ]
          ).map(([x, y]) => ({ x: fx(x), y: fy(y), r: Math.min(F.w * (w > h ? 0.1 : 0.2), F.h * 0.22, 80) })),
        draw: (p) => {
          const k = p.r / 150;
          at(0, p.r, k, () => beast('lion', p.k > 0 ? 0 : 0.01));
          if (p.k > 0)
            for (const x of [-1, 1]) P(`M${x * 47 * k} ${p.r - 248 * k} L${x * 18 * k} ${p.r - 238 * k}`, null, INK, 3);
          heart(p.r * 0.7, -p.r * 0.85, (1 - p.k) * 0.9);
        },
        purr: true,
      },
    ],
  },
  {
    name: ['Йона і буря', 'Jonah and the Storm'],
    ask: [
      'На морі страшенна буря! Та Бог послав Йоні велику рибу.',
      'A terrible storm is raging! But God has sent Jonah a big fish.',
    ],
    end: ['Дякую, рибо! Йона пішов туди, куди просив його Бог.', 'Thank you, fish! Jonah went where God had asked him to go.'],
    pic: () => {
      P('M0 0 H360 V300 H0Z', '#7f8fae');
      put('nature', 'cloud', 90, 60, 1.4);
      put('nature', 'cloud', 270, 66, 1.3);
      ship(180, 226, 1.3, -0.12);
      water(222, '#3f7fa8');
    },
    acts: [
      {
        kind: 'rub',
        say: ['Розжени пальцем темні хмари!', 'Rub the dark clouds away!'],
        back: () => {
          sea(210);
          put('nature', 'sun', fx(0.5), fy(0.16), 1.1);
          man('#3aa6a0', fx(0.46), fy(0.8), 0.45, JONAH);
          ship(fx(0.5), fy(0.86), 0.95);
          wide0(() => water(262, '#4a9fcb'));
        },
        need: 4,
        spots: () =>
          [
            [0.18, 0.14],
            [0.5, 0.2],
            [0.82, 0.12],
            [0.32, 0.42],
            [0.7, 0.44],
          ].map(([x, y]) => ({ x: fx(x), y: fy(y), r: Math.min(F.w * 0.17, F.h * 0.2, 80) })),
        draw: (p) => {
          g.globalAlpha = Math.min(1, p.k * 1.5);
          const k = p.r / 46;
          P(
            `M${-30 * k} ${16 * k} a${17 * k} ${17 * k} 0 0 1 0 ${-32 * k} a${22 * k} ${22 * k} 0 0 1 ${40 * k} ${-8 * k} a${20 * k} ${20 * k} 0 0 1 ${22 * k} ${40 * k}Z`,
            '#5d6886',
            INK,
            4,
          );
          if (p.k > 0)
            at(0, p.r * 0.75, 0.9, () =>
              drops([
                [-24, 0],
                [6, 12],
                [32, 0],
              ]),
            );
          g.globalAlpha = 1;
        },
      },
      {
        kind: 'path',
        say: ['Веди рибу до берега. Йона сидить у неї в животі!', 'Lead the fish to the shore. Jonah is sitting in its belly!'],
        back: () => {
          wide0(() => {
            water(-20, '#5fb4dd');
            P('M360 190 Q290 200 270 300 H360Z', '#f7dd9b');
          });
          house(fx(0.95), fy(0.99), 0.6);
          for (const [x, y] of [
            [0.44, 0.34],
            [0.12, 0.62],
            [0.6, 0.98],
          ])
            at(fx(x), fy(y), 0.9, () => sticker(() => E(0, 0, 34, 24, '#8a8fa3'), 3)());
        },
        way: [
          [0.14, 0.12],
          [0.5, 0.08],
          [0.82, 0.24],
          [0.6, 0.48],
          [0.26, 0.6],
          [0.34, 0.86],
          [0.7, 0.8],
        ],
        hero: (_, flip) => at(0, 0, 1.15, card0('water', 'whale'), 0, flip),
      },
    ],
  },
  {
    name: ['Різдвяна зірка', 'The Christmas Star'],
    ask: [
      'Мудреці шукають новонародженого Ісуса. Зірка покаже їм дорогу!',
      'The wise men are looking for the newborn Jesus. A star will show them the way!',
    ],
    end: ['Народився Ісус! Радіють люди, ангели й навіть овечки.', 'Jesus is born! People, angels and even the sheep rejoice.'],
    pic: () => {
      stable();
      star(180, 40, 26);
      manger(180, 250, 1.1);
      man('#7fb0e8', 106, 256, 0.85, MARY);
      man('#a5713f', 258, 256, 0.9, JOSEPH);
    },
    acts: [
      {
        kind: 'path',
        say: ['Веди зірку до хліва, а мудреці підуть за нею!', 'Lead the star to the stable, and the wise men will follow!'],
        back: () => {
          night();
          at(fx(0.84), fy(0.92), 0.95, () => {
            P('M-56 0 V-62 H56 V0Z', '#7a5238', INK, 4);
            P('M-70 -58 L0 -106 L70 -58Z', '#a5713f', INK, 4);
            P('M-24 0 V-40 H24 V0Z', '#ffd95e');
          });
        },
        // мудреці йдуть землею за зіркою
        over: () =>
          WISE.forEach(([robe, o], i) =>
            man(robe, fx(0.06 + at0 * 0.36) + i * 40, fy(0.97) + (calm ? 0 : Math.abs(Math.sin(at0 * 60 + i)) * -5), 0.5, o),
          ),
        way: () => [
          [0.08, 0.36],
          [0.24, 0.08],
          [0.44, 0.34],
          [0.62, 0.1],
          [0.84, 0.16],
          [0.84, 0.92 - 135 / F.h],
        ],
        hero: () => star(0, 0, 24),
      },
      {
        kind: 'put',
        say: ['Поклади дарунки біля ясел, кожен на своє місце.', 'Lay the gifts by the manger, each in its own place.'],
        back: () => {
          night(220);
          const k = Math.min(0.95, (F.h * 0.8) / 215);
          at(fx(0.5) - 180 * k, fy(0.76) - 255 * k, k, () => {
            P('M50 250 V120 H310 V250Z', '#7a5238');
            P('M30 126 L180 46 L330 126Z', '#a5713f', INK, 4);
            E(180, 252, 150, 22, '#e3c06a');
            star(180, 40, 20);
            man('#7fb0e8', 112, 256, 0.8, MARY);
            man('#a5713f', 252, 256, 0.85, JOSEPH);
            manger(182, 248, 0.95);
          });
        },
        things: [
          thing(gift('#ffd23f', 'M-26 -24 H26 V24 H-26Z'), 0.24, 0.93, 0.8, 0.95),
          thing(gift('#ff8fb8', 'M0 -32 Q34 4 24 26 H-24 Q-34 4 0 -32Z'), 0.5, 0.93, 0.8, 0.95),
          thing(gift('#6fd0c0', 'M-10 -32 H10 V-14 L28 24 H-28 L-10 -14Z'), 0.76, 0.93, 0.8, 0.95),
        ],
      },
    ],
  },
  {
    name: ['Знайди овечку', 'Find the Little Sheep'],
    ask: [
      'Маленька овечка загубилася вночі. Пастух іде її шукати!',
      'A little sheep got lost at night. The shepherd is going to look for her!',
    ],
    end: [
      'Усі вдома! Пастух радіє, бо любить кожну овечку. Так і Бог любить тебе.',
      'Everyone is home! The shepherd is glad, for he loves every sheep. God loves you just the same.',
    ],
    pic: () => {
      land('night', 190);
      at(260, 270, 1.4, () => bushy('#4f9a6a'));
      lamb(196, 276, 0.32);
      man('#8a5a34', 90, 272, 1.05, { ...DANIEL, up: true });
    },
    acts: [
      {
        kind: 'tap',
        peek: true, // під кущем може бути хто завгодно, і це не помилка
        say: ['Овечка сховалася десь у кущах. Зазирни під кожен!', 'The sheep is hiding in the bushes. Look under every one!'],
        back: () => {
          night();
          put('nature', 'moon', fx(0.86), fy(0.06), 0.6);
          man('#8a5a34', fx(0.12), fy(0.3), 0.55, DANIEL);
          glow(fx(0.12) + 34, fy(0.3) - 34, 34);
          E(fx(0.12) + 34, fy(0.3) - 34, 7, 9, '#ffd95e');
        },
        count: 1,
      },
      {
        kind: 'path',
        say: ['Неси овечку стежкою додому!', 'Carry the sheep home along the path!'],
        back: () => {
          wide0(() => land('dusk', 50));
          road(46, '#f0d9a8');
          house(fx(0.88), fy(0.16), 0.75);
          lamb(fx(0.6), fy(0.1), 0.18);
        },
        way: [
          [0.14, 0.9],
          [0.5, 0.92],
          [0.86, 0.84],
          [0.7, 0.62],
          [0.24, 0.62],
          [0.2, 0.36],
          [0.56, 0.38],
          [0.86, 0.24],
        ],
        hero: () => (man('#8a5a34', 0, 26, 0.55, { ...DANIEL, up: true }), lamb(0, -48, 0.13)),
      },
    ],
  },
];
LEVELS.draw = (i) => at(-54, -45, 0.3, LEVELS[i].pic);

/* ---------- перебіг ---------- */
let n = 0, // котра дія
  A = LEVELS[0].acts[0],
  things = [], // rub: {x, y, r, k}; put: {i, x, y, done}; tap: {x, y, r, ok, draw, up, gone}
  line = [], // точки стежки
  at0 = 0, // шлях героя стежкою від 0 до 1
  goal = 0,
  hold = null, // що дитина тримає
  finger = null,
  rubbed = 0,
  got = 0,
  rest0 = 0; // перепочинок між діями
const left = () => things.filter((t) => !t.done);
const right = (e) => ({ x: e.clientX / s, y: e.clientY / s });
function start() {
  n = 0;
  act();
}
function act() {
  A = LEVELS[lv].acts[n];
  at0 = goal = rubbed = got = rest0 = 0;
  hold = finger = null;
  things = A.kind == 'put' ? shuffled(A.things.map((t, i) => ({ i }))) : [];
  if (A.kind == 'rub') things = Array.from(A.spots(), () => ({ k: 1 }));
  if (A.kind == 'tap') {
    const near0 = shuffled(['hare', 'fox', 'mouse', 'raccoon', 'bear', 'pig']),
      list = A.peek
        ? [{ ok: true, who: 'sheep' }, ...Array.from({ length: amount(5) - 1 }, (_, i) => ({ who: near0[i] }))]
        : [
            ...Array.from({ length: A.count }, () => ({ ok: true, draw: A.good })),
            ...Array.from({ length: amount(4) }, (_, i) => ({ draw: A.bad[i] })),
          ];
    things = shuffled(list).map((t, i) => ({ ...t, sway: (i * 7) % 5 }));
  }
  place();
}
function place() {
  s = Math.min(W / 360, H / 330);
  w = W / s;
  h = H / s;
  const top0 = (66 * U) / s,
    low = mode != 'title' && A.kind == 'put' ? 92 : 14;
  F = { x: 18, y: top0, w: w - 36, h: h - top0 - low };
  if (A.kind == 'rub') A.spots().forEach((p, i) => things[i] && Object.assign(things[i], p));
  if (A.kind == 'put') tray0();
  if (A.kind == 'path') line = pathway(typeof A.way == 'function' ? A.way() : A.way);
  if (A.kind == 'tap') {
    // сітка, у якій кожна річ трохи зсунута зі свого місця
    const nx = Math.max(2, Math.min(things.length, Math.round(Math.sqrt((things.length * F.w) / F.h)))),
      ny = Math.ceil(things.length / nx),
      y0 = A.peek ? 0.34 : 0.08,
      r = Math.min(F.w / nx, (F.h * (1 - y0)) / ny) * 0.42;
    things.forEach((t, i) => {
      const row = (i / nx) | 0,
        many = row == ny - 1 ? things.length - row * nx : nx;
      t.x = fx(((i % nx) + 0.5) / many) + (t.sway - 2) * r * 0.08;
      t.y = fy(y0 + ((1 - y0) * (row + 0.5)) / ny) + (((t.sway * 3) % 5) - 2) * r * 0.08;
      t.r = Math.min(r, 74);
    });
  }
}
// унизу лежать щонайбільше три речі, решта чекає
function tray0() {
  left()
    .slice(0, 3)
    .forEach((t, i, a) => {
      if (t == hold) return;
      t.x = w / 2 + (i - (a.length - 1) / 2) * 98;
      t.y = h - 50;
    });
}
// плавна лінія через точки, поділена на рівні кроки
function pathway(way) {
  const p = way.map(([x, y]) => [fx(x), fy(y)]),
    raw = [],
    out = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]];
    for (let j = 0; j < 24; j++) {
      const t = j / 24,
        q = (k) =>
          0.5 *
          (2 * b[k] +
            (c[k] - a[k]) * t +
            (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
            (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      raw.push([q(0), q(1)]);
    }
  }
  raw.push(p.at(-1));
  const long = [0];
  for (let i = 1; i < raw.length; i++) long.push(long[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  for (let i = 0, j = 0; i <= 100; i++) {
    const l = (long.at(-1) * i) / 100;
    while (j < long.length - 2 && long[j + 1] < l) j++;
    const t = (l - long[j]) / (long[j + 1] - long[j] || 1);
    out.push({ x: raw[j][0] + (raw[j + 1][0] - raw[j][0]) * t, y: raw[j][1] + (raw[j + 1][1] - raw[j][1]) * t });
  }
  return out;
}
const spotAt = (k) => line[Math.max(0, Math.min(100, Math.round(k * 100)))];
const road = (width, c) => {
  const d = line.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('');
  P(d, null, '#ffffff66', width + 10);
  P(d, null, c, width);
};

let told = '';
const telling = (t) => (tell((told = tr(...t))), say(told));
function done0() {
  tune([523, 659, 784], 0.1);
  burst((w * s) / 2, H * 0.4, 14, ['#ffd23f', '#ff6f91', '#6fb6ff', '#58b56c']);
  hold = finger = null;
  rest0 = 1.3;
}
function rubOut(t, k) {
  if (t.k <= 0) return;
  t.k -= k;
  if (t.k > 0) return;
  t.k = 0;
  t.done = true;
  if (A.purr) for (let i = 0; i < 5; i++) tone(70 + (i % 2) * 16, 0.12, 'triangle', 0.1, 64, i * 0.13);
  else tone(660, 0.12, 'sine', 0.08, 880);
  if (!left().length) done0();
}
function home1(t) {
  t.done = true;
  hold = null;
  const [x, y] = A.things[t.i].spot();
  tone(660, 0.12, 'sine', 0.08, 880);
  burst(x * s, y * s, 8, ['#ffd23f', '#fff8ea']);
  tray0();
  if (!left().length) done0();
}
function touch(t) {
  if (t.done || t.up) return;
  idle = 0;
  t.up = true;
  if (t.ok) {
    t.done = true;
    got++;
    if (!A.peek) say(String(got));
    tone(523 + got * 60, 0.15, 'sine', 0.09);
    burst(t.x * s, t.y * s, 10, ['#ffd23f', '#fff8ea']);
    if (got == A.count) done0();
  } else if (A.peek) tone(420, 0.12, 'sine', 0.07, 560);
  else {
    slips++;
    t.up = false;
    t.shake = 0.5;
    nope();
    telling(A.no);
  }
}
// де на полі місце речі: середина малюнка, а не його точка 0,0
const middle = (t) => {
  const { mid, spot } = A.things[t.i],
    [x, y, k] = spot();
  return { x, y: y + mid * k, k };
};
const away = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play' || rest0 || finger) return;
  const p = right(e);
  finger = { id: e.pointerId, ...p };
  idle = 0;
  if (A.kind == 'rub') things.forEach((t) => !t.done && away(t, p) < t.r && rubOut(t, 0.5 / A.need));
  if (A.kind == 'tap') {
    const t = [...left()].sort((a, b) => away(a, p) - away(b, p)).find((t) => !t.up);
    if (t && away(t, p) < t.r * 1.2) touch(t);
  }
  if (A.kind == 'put') {
    hold = left()
      .slice(0, 3)
      .find((t) => away(t, p) < 50);
    if (hold) tone(420, 0.08, 'sine', 0.06, 520);
  }
  if (A.kind == 'path') lead(p);
});
// герой іде лише вперед і лише за пальцем, що поруч: перескочити закрут не можна
function lead(p) {
  const i = Math.round(at0 * 100);
  let best = i;
  for (let j = i; j <= Math.min(100, i + 16); j++) if (away(line[j], p) < away(line[best], p)) best = j;
  if (away(line[best], p) < 95) goal = Math.max(goal, best / 100);
}
addEventListener('pointermove', (e) => {
  if (!finger || e.pointerId != finger.id || mode != 'play') return;
  const p = right(e),
    d = away(p, finger);
  Object.assign(finger, p);
  if (d > 0.5) idle = 0;
  if (A.kind == 'rub') {
    rubbed += d;
    for (const t of things) if (!t.done && away(t, p) < t.r * 1.05) rubOut(t, d / t.r / A.need);
  }
  if (hold) Object.assign(hold, p);
});
const let0 = (e) => {
  if (!finger || e.pointerId != finger.id) return;
  finger = null;
  goal = at0;
  const t = hold;
  hold = null;
  if (!t || mode != 'play') return;
  if (e.type == 'pointerup') {
    const q = left().sort((a, b) => away(middle(a), t) - away(middle(b), t))[0];
    if (away(middle(t), t) < 62) return home1(t);
    if (away(middle(q), t) < 46) {
      slips++;
      nope();
    }
  }
  tray0();
};
addEventListener('pointerup', let0);
addEventListener('pointercancel', let0);
let heard = null; // про яку дію вже сказали
function play(dt) {
  if (heard != A || (!n && tm == 0)) {
    heard = A;
    telling(A.say);
  }
  for (const t of things) if (t.shake) t.shake = Math.max(0, t.shake - dt);
  if (rest0) {
    rest0 -= dt;
    if (rest0 > 0) return;
    rest0 = 0;
    if (n == LEVELS[lv].acts.length - 1) return win();
    n++;
    return act();
  }
  if (A.kind != 'path') return;
  if (finger) lead(finger);
  const was = Math.floor(at0 * 5);
  at0 = Math.min(goal, at0 + dt * 0.4);
  if (Math.floor(at0 * 5) > was) tone(520 + was * 70, 0.14, 'sine', 0.07);
  if (at0 >= 1) done0();
}
keys(() => {
  if (rest0) return;
  idle = 0;
  const t = left()[0];
  if (A.kind == 'rub') rubOut(t, 0.34);
  if (A.kind == 'put') home1(t);
  if (A.kind == 'tap') touch(left().find((t) => t.ok));
  if (A.kind == 'path') goal = Math.min(1, goal + 0.2);
});
const look = () => ({ act: n, kind: A.kind, busy: !!rest0, things, line, at0, got, s, middle, left: left().length, told });

/* ---------- малюнок ---------- */
function scene() {
  g.fillStyle = '#ffe9c7';
  g.fillRect(0, 0, W, H);
  if (mode == 'title') return fan([4, 1, 7]);
  g.save();
  g.scale(s, s);
  still(`${lv}-${n}`, 0, 0, w, h, A.back, s);
  ({ rub: rubScene, put: putScene, path: pathScene, tap: tapScene })[A.kind]();
  if (mode == 'play' && !rest0 && !finger && idle > 5) hint();
  g.restore();
}
function rubScene() {
  for (const t of things) at(t.x, t.y, 1, () => A.draw(t, rubbed));
}
function putScene() {
  for (const t of [...things].sort((a, b) => a.i - b.i)) {
    const [x, y, k] = A.things[t.i].spot();
    if (!t.done) g.globalAlpha = 0.32;
    at(x, y, k, A.things[t.i].draw);
    g.globalAlpha = 1;
  }
  if (!left().length) return;
  P(`M0 ${h - 98} H${w} V${h} H0Z`, '#fff8eadd');
  const show = (t) => {
    const { draw, mid, fit } = A.things[t.i];
    at(t.x, t.y, fit, () => at(0, -mid, 1, draw));
  };
  const row = waiting();
  row.forEach((t) => t != hold && show(t));
  if (hold) {
    const { draw, mid } = A.things[hold.i],
      { k } = middle(hold);
    at(hold.x, hold.y, k, () => at(0, -mid, 1, draw));
  }
}
const waiting = () => left().filter((t) => t.x);
function pathScene() {
  // крапки показують, куди вести
  for (let i = 4; i < 100; i += 4) if (i > at0 * 100 + 3 && i % 20) E(line[i].x, line[i].y, 4, 4, '#ffffffcc');
  for (let i = 20; i < 100; i += 20) at(line[i].x, line[i].y, 1, () => spark(at0 * 100 >= i));
  const end = line[100];
  if (at0 < 1) P(`M${end.x - 24} ${end.y} a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0`, null, '#ffd23f', 5);
  A.over?.();
  const p = spotAt(at0),
    q = spotAt(at0 + 0.03),
    b = spotAt(at0 - 0.03);
  at(p.x, p.y + (calm ? 0 : Math.sin(T * 2.4) * 3), 1, () => A.hero(at0, q.x < b.x ? -1 : 1));
}
function tapScene() {
  things.forEach((t, i) => {
    const k = t.r / 60,
      shiver = t.shake ? Math.sin(t.shake * 40) * 5 : 0;
    if (!A.peek) {
      if (!t.done) at(t.x + shiver, t.y, k * 1.1, t.draw);
      return;
    }
    // овечка ворушить свій кущ, тож уважна дитина помітить
    const stir = t.ok && !t.up && !calm && T % 3 < 0.5 ? Math.sin(T * 30) * 0.05 : 0;
    if (t.up) at(t.x, t.y + t.r * 0.75, k * 0.3, () => beast(t.who, t.ok ? 1 : 0.01));
    at(
      t.x + (t.up ? t.r * 0.62 : 0),
      t.y + t.r * 0.8,
      k * (t.up ? 0.75 : 1.25),
      () => bushy(i % 2 ? '#4f9a6a' : '#5fae76'),
      stir,
    );
  });
  if (A.peek) return;
  // зібрані камінці вгорі
  for (let i = 0; i < A.count; i++) {
    g.globalAlpha = i < got ? 1 : 0.3;
    at(w / 2 + (i - (A.count - 1) / 2) * 34, (32 * U) / s, 0.55, A.good);
  }
  g.globalAlpha = 1;
}
function hint() {
  const beat = calm ? 0 : Math.abs(Math.sin(T * 3));
  let p;
  if (A.kind == 'rub') p = { x: left()[0].x + (calm ? 0 : Math.sin(T * 5) * 30), y: left()[0].y };
  if (A.kind == 'tap') p = left().find((t) => t.ok);
  if (A.kind == 'path') p = spotAt(Math.min(1, at0 + 0.04 + (calm ? 0.06 : (T % 1.6) * 0.09)));
  if (A.kind == 'put') {
    const t = waiting()[0],
      q = middle(t),
      k = calm ? 0 : Math.min(1, (T % 2.4) / 1.6);
    p = { x: t.x + (q.x - t.x) * k, y: t.y + (q.y - t.y) * k };
  }
  at(p.x + 6, p.y + 26 + (A.kind == 'tap' ? beat * 8 : 0), 0.95, hand);
}
const portrait = (i, done) => {
  P('M34 0 H266 V194 H34Z', '#fff', done ? '#ffb52e' : INK, 5);
  g.save();
  g.beginPath();
  g.rect(39, 5, 222, 184);
  g.clip();
  at(39, 5, 222 / 360, LEVELS[i].pic);
  g.restore();
};
titled('Біблійні ігри', 'Bible Games');
cv.setAttribute(
  'aria-label',
  tr('Біблійні ігри. Пробіл робить наступну потрібну дію.', 'Bible games. Space does the next step for you.'),
);
levels('deeds');
