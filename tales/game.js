/* Казки Зорика: книжка з малюнками. Усі історії власні; сторінка: [українською, англійською, малюнок у полі 360×300]. */
const REST = ['Книжка закрита до завтра', 'The book is closed until tomorrow'];
const mole = (x, y, s = 1, flip = 1, dig = 0) => at(x, y, s, () => zoryk(T, dig), 0, flip);
const pal = (k, x, y, s = 1, flip = 1) => at(x, y, s, () => FRIEND[k](false), 0, flip);
const mouse = (x, y, s = 0.32) => at(x, y, s, () => beast('mouse', 0.01));
const SKY = { day: '#bfe6fb', dry: '#ffe3a8', dusk: '#ffc4a3', night: '#2a3170', snow: '#c4dcf0' };
const HILL = {
  day: ['#a5d987', '#86c96a'],
  dry: ['#e3cf86', '#d3b965'],
  dusk: ['#b9b56a', '#96a256'],
  night: ['#3c5a7d', '#2f4a68'],
  snow: ['#eaf5fd', '#ffffff'],
};
function land(k, y = 200) {
  P('M0 0 H360 V300 H0Z', SKY[k]);
  if (k == 'night')
    for (let i = 0; i < 24; i++) E((i * 71 + 20) % 360, (i * 47 + 12) % 170, 1.6 + (i % 2), 1.6 + (i % 2), '#fff8ea');
  P(`M0 ${y} Q90 ${y - 40} 190 ${y - 6} Q280 ${y - 36} 360 ${y - 8} V300 H0Z`, HILL[k][0]);
  P(`M0 ${y + 40} Q180 ${y + 12} 360 ${y + 44} V300 H0Z`, HILL[k][1]);
}
// під землею: нора посередині, угорі смужка трави
function under(sky = 'day') {
  P('M0 0 H360 V300 H0Z', '#a5713f');
  P('M0 0 H360 V34 Q270 46 180 36 Q90 28 0 40Z', HILL[sky][1]);
  for (const [x, y, r] of [
    [34, 78, 11],
    [318, 84, 14],
    [40, 266, 13],
    [330, 262, 10],
    [184, 66, 8],
  ])
    E(x, y, r, r * 0.7, '#8f5f34');
  P('M-10 124 Q180 84 370 124 V236 Q180 268 -10 236Z', '#5f3f2a');
}
const waves = (x, y, flip = 1, c = '#fff8ea') =>
  at(x, y, 1, () => P('M0 -10 Q8 0 0 10 M12 -18 Q26 0 12 18 M24 -26 Q44 0 24 26', null, c, 5), 0, flip);
const drops = (list) =>
  list.forEach(([x, y]) => P(`M${x} ${y - 10} Q${x + 9} ${y + 3} ${x} ${y + 7} Q${x - 9} ${y + 3} ${x} ${y - 10}Z`, '#4d9fe0'));
const sprout = (x, y, s = 1) =>
  at(
    x,
    y,
    s,
    sticker(
      () => (P('M0 0 V-34', null, '#3f9b57', 7), E(-14, -40, 15, 9, '#58b56c', 0.4), E(14, -40, 15, 9, '#58b56c', -0.4)),
      3,
    ),
  );
const crystal = (x, y, s, c, r = 0) =>
  at(
    x,
    y,
    s,
    sticker(() => (P('M0 -40 L18 -14 L12 18 H-12 L-18 -14Z', c), P('M0 -40 L0 18 M-18 -14 H18', null, '#ffffff99', 3)), 3),
    r,
  );
const glow = (x, y, r, c = '#fff3a8') => (E(x, y, r, r, c + '33'), E(x, y, r * 0.6, r * 0.6, c + '55'));
const bed = (x, y, f) => (
  E(x, y, 74, 20, '#c9864a'),
  f(),
  P(
    `M${x - 66} ${y} Q${x - 40} ${y - 34} ${x} ${y - 26} Q${x + 44} ${y - 36} ${x + 66} ${y} Q${x} ${y + 26} ${x - 66} ${y}Z`,
    '#e0863f',
    INK,
    4,
  ),
  P(`M${x - 40} ${y - 6} L${x + 42} ${y - 8}`, null, '#b96428', 4)
);
const brook = () => P('M150 190 Q210 214 160 240 Q110 266 190 306 H262 Q190 262 226 240 Q262 214 190 190Z', '#6cc3e6');

const LEVELS = [
  {
    name: ['Найтихіший звук', 'The Quietest Sound'],
    ask: ['Хто стукає вночі? Зорик іде шукати.', 'Who is knocking at night? Zoryk goes to find out.'],
    end: ['А який найтихіший звук чуєш ти просто зараз?', 'And what is the quietest sound you can hear right now?'],
    pages: [
      [
        'Уночі Зорик прокинувся. «Тук… тук…» — хтось стукав, тихо-тихо. Кротик надів каску й пішов шукати.',
        'At night Zoryk woke up. “Tap… tap…” Someone was knocking, ever so softly. The mole put on his helmet and went to look.',
        () => {
          under('night');
          mole(150, 190, 1.25);
          waves(262, 176);
        },
      ],
      [
        '«Це ти стукаєш?» — спитав він Цвіркуна. «Ні, я сюрчу! — сказав Цвіркун. — Моя музика голосна».',
        '“Is it you knocking?” he asked Cricket. “No, I chirp!” said Cricket. “My music is loud.”',
        () => {
          land('night');
          put('nature', 'moon', 300, 58, 0.8);
          mole(92, 226, 1.05);
          pal('cricket', 246, 262, 1.15, -1);
        },
      ],
      [
        '«Може, це твої крила?» — спитав він Нічницю. «Мої крила лише шепочуть, — відповіла вона. — Послухай біля самої землі».',
        '“Is it your wings?” he asked Moth. “My wings only whisper,” she said. “Listen close to the ground.”',
        () => {
          land('night');
          mole(100, 232, 1.05);
          glow(250, 150, 74);
          pal('moth', 250, 206, 1.15);
        },
      ],
      [
        'Зорик приклав вушко до землі. Тук… тук… Там лежала насінинка! Вона штовхала шкаралупку, бо хотіла вийти.',
        'Zoryk put his ear to the ground. Tap… tap… There was a seed! It was pushing its shell because it wanted to come out.',
        () => {
          under('night');
          mole(110, 188, 1.15);
          at(
            252,
            196,
            1,
            sticker(
              () => (
                P('M0 -30 Q28 -6 18 20 Q0 34 -18 20 Q-28 -6 0 -30Z', '#d9a35a'),
                P('M-4 -14 L4 -4 L-4 6 L4 16', null, INK, 3)
              ),
              4,
            ),
          );
          waves(286, 190);
        },
      ],
      [
        'Кротик розпушив землю м’якими лапами. Уранці на галявині стояв паросток і грівся на сонці. А стукіт? Стих. Уже нікому було стукати.',
        'The mole loosened the soil with his soft paws. In the morning a sprout stood in the sun. And the knocking? It stopped. There was no one left to knock.',
        () => {
          land('day');
          put('nature', 'sun', 296, 60, 0.95);
          sprout(222, 258, 1.7);
          mole(104, 224, 1.15);
        },
      ],
    ],
  },
  {
    name: ['Струмок для галявини', 'A Brook for the Meadow'],
    ask: ['Квіти хочуть пити, а дощу немає. Що робити?', 'The flowers are thirsty and there is no rain. What can be done?'],
    end: [
      'Кого ти сьогодні можеш напоїти: квітку, котика чи пташку?',
      'Who could you give a drink to today: a flower, a cat or a bird?',
    ],
    pages: [
      [
        'Літо було спекотне. Квіти похилили голівки. «Пити…» — шепотіли вони.',
        'It was a hot summer. The flowers hung their heads. “Water…” they whispered.',
        () => {
          land('dry');
          put('nature', 'sun', 290, 62, 1.15);
          put('nature', 'flower', 210, 222, 1.1, 0.5);
          put('nature', 'flower', 290, 236, 1, -0.5);
          mole(90, 226, 1.1);
        },
      ],
      [
        'Зорик приніс води в капелюшку жолудя. Одна квітка напилася, а квітів сто! «Так я носитиму до зими», — зітхнув він.',
        'Zoryk brought water in an acorn cap. One flower had a drink, but there were a hundred! “This will take until winter,” he sighed.',
        () => {
          land('dry');
          mole(110, 222, 1.15);
          at(
            186,
            236,
            1,
            sticker(() => (P('M-24 -8 H24 Q20 20 0 20 Q-20 20 -24 -8Z', '#a5713f'), E(0, -8, 24, 7, '#6cc3e6')), 3),
          );
          put('nature', 'flower', 276, 218, 1.35);
          drops([
            [230, 196],
            [246, 184],
          ]);
        },
      ],
      [
        '«Вода живе під горою, — сказала Сонечко. — Я бачила згори». — «Під горою? — зрадів Зорик. — Копати я вмію!»',
        '“Water lives under the hill,” said Ladybird. “I saw it from above.” “Under the hill?” cried Zoryk. “Digging is what I do!”',
        () => {
          land('dry');
          P('M170 236 Q270 60 380 200 V240Z', '#c9b060');
          pal('ladybug', 214, 214, 0.9);
          mole(90, 226, 1.1);
        },
      ],
      [
        'Він копав зранку до обіду. Лапи втомилися, каска сповзла. І раптом: буль! Холодна крапля впала йому на ніс.',
        'He dug from morning till noon. His paws grew tired and his helmet slipped. And then: plop! A cold drop fell on his nose.',
        () => {
          under('dry');
          P('M250 116 Q300 150 270 250 H370 V110Z', '#6cc3e6', INK, 4);
          drops([
            [214, 156],
            [232, 176],
            [222, 206],
          ]);
          mole(130, 190, 1.2, 1, 1);
        },
      ],
      [
        'Струмок побіг тунелем просто на галявину. Квіти підвели голівки, а Зорик опустив у воду втомлені лапи. Ох, як добре!',
        'The brook ran along the tunnel right to the meadow. The flowers lifted their heads, and Zoryk put his tired paws in the water. Oh, how lovely!',
        () => {
          land('day');
          brook();
          put('nature', 'flower', 288, 206, 1.25);
          put('nature', 'flower', 330, 254, 1);
          mole(98, 218, 1.15);
          pal('ladybug', 292, 292, 0.6);
        },
      ],
    ],
  },
  {
    name: ['Зірки під землею', 'Stars Under the Ground'],
    ask: ['Чи бувають зірки там, де немає неба?', 'Can there be stars where there is no sky?'],
    end: ['Де ще можна знайти зірки? Пошукай їх удома!', 'Where else can you find stars? Look for them at home!'],
    pages: [
      [
        'Сонечко дивилася на небо. «Шкода мені тебе, Зорику, — сказала вона. — Під землею ж зірок немає».',
        'Ladybird was looking at the sky. “I feel sorry for you, Zoryk,” she said. “There are no stars under the ground.”',
        () => {
          land('night');
          put('nature', 'moon', 60, 62, 0.85);
          put('shapes', 'star', 182, 72, 0.35);
          put('shapes', 'star', 300, 56, 0.28, 0.2);
          mole(106, 228, 1.1);
          pal('ladybug', 258, 262, 1.05, -1);
        },
      ],
      [
        '«А ходімо подивимося!» — усміхнувся кротик. Він дав їй лапу, і вони пішли вниз. Стало темно-темно.',
        '“Let’s go and see!” smiled the mole. He gave her his paw and they went down. It grew very, very dark.',
        () => {
          P('M0 0 H360 V300 H0Z', '#4a3226');
          P('M-10 40 Q150 80 230 170 Q290 240 370 250 V310 H130 Q90 200 -10 150Z', '#2d1f1a');
          glow(236, 176, 84);
          mole(196, 190, 1.05);
          pal('ladybug', 82, 174, 0.85);
        },
      ],
      [
        '«Не бійся, — сказав Зорик. — Зараз вимкну ліхтарик». Клац! І тоді…',
        '“Don’t be afraid,” said Zoryk. “I am going to turn off my lamp.” Click! And then…',
        () => {
          P('M0 0 H360 V300 H0Z', '#1d1622');
          for (const x of [120, 236])
            (E(x - 12, 160, 9, 10, '#fff'),
              E(x + 12, 160, 9, 10, '#fff'),
              E(x - 11, 161, 4.5, 5.5, INK),
              E(x + 13, 161, 4.5, 5.5, INK));
        },
      ],
      [
        '…на стелі засяяли камінці: рожеві, сині, жовті. Ціле небо! «Ой! — прошепотіла Сонечко. — А ця схожа на мене».',
        '…stones began to shine on the ceiling: pink, blue and yellow. A whole sky! “Oh!” whispered Ladybird. “That one looks like me.”',
        () => {
          P('M0 0 H360 V300 H0Z', '#33264a');
          [
            [40, 50, '#ff8fb8'],
            [104, 86, '#6fb6ff'],
            [168, 44, '#ffd23f'],
            [232, 84, '#8fe0b0'],
            [296, 48, '#c79bf0'],
            [330, 112, '#ffd23f'],
          ].forEach(([x, y, c], i) => (glow(x, y, 42, c), crystal(x, y, 0.8, c, (i % 3) * 0.3 - 0.3)));
          P('M0 250 Q180 226 360 250 V300 H0Z', '#4d3a66');
          mole(120, 216, 1.1);
          pal('ladybug', 252, 256, 1, -1);
        },
      ],
      [
        'Відтоді, коли небо в хмарах, друзі ходять дивитися на зірки до Зорика. А ліхтарик він щоразу вимикає сам, бо це найцікавіше.',
        'Since then, when the sky is cloudy, the friends go to Zoryk’s to look at the stars. And he always turns off the lamp himself, because that is the best part.',
        () => {
          P('M0 0 H360 V300 H0Z', '#33264a');
          [
            [70, 54, '#ffd23f'],
            [180, 44, '#ff8fb8'],
            [292, 58, '#6fb6ff'],
          ].forEach(([x, y, c]) => (glow(x, y, 46, c), crystal(x, y, 0.9, c)));
          P('M0 242 Q180 220 360 242 V300 H0Z', '#4d3a66');
          mole(62, 206, 0.85);
          pal('ladybug', 158, 254, 0.7);
          pal('snail', 246, 258, 0.85, -1);
          mouse(328, 266, 0.25);
        },
      ],
    ],
  },
  {
    name: ['Равлик поспішає', 'Snail in a Hurry'],
    ask: ['Равлик мріє побачити схід сонця. Чи встигне?', 'Snail dreams of seeing the sunrise. Will he be in time?'],
    end: ['Що гарного можна побачити, якщо йти повільно?', 'What lovely things can you see when you walk slowly?'],
    pages: [
      [
        'Равлик хотів побачити, як сходить сонце. З пагорба найкраще видно! Він вирушив звечора й дуже поспішав.',
        'Snail wanted to see the sun come up. The view is best from the hill! He set off in the evening and hurried as fast as he could.',
        () => {
          land('night');
          P('M150 240 Q276 60 380 190 V246Z', '#4a6b8f');
          pal('snail', 96, 262, 1.25);
        },
      ],
      [
        '«Швидше! Швидше! — сопів Равлик. — Я спізнюся!» — «Я допоможу, — сказав Зорик. — Прокопаю тобі коротшу дорогу».',
        '“Faster! Faster!” puffed Snail. “I will be late!” “I can help,” said Zoryk. “I will dig you a shorter way.”',
        () => {
          under('night');
          mole(232, 188, 1.15, 1, 1);
          pal('snail', 100, 232, 1.1);
        },
      ],
      [
        'Вони йшли тунелем. Равлик розповідав, де росте найсмачніша трава, а Зорик показував корінці, схожі на драконів. Було так цікаво!',
        'They walked along the tunnel. Snail told him where the tastiest grass grows, and Zoryk showed him roots that looked like dragons. It was such fun!',
        () => {
          under('night');
          P('M60 34 Q70 80 50 110 M66 70 Q90 90 96 112 M250 34 Q240 80 262 112 M246 74 Q226 92 222 110', null, '#d9b27a', 8);
          mole(226, 190, 1.1, -1);
          pal('snail', 100, 232, 1.05);
        },
      ],
      [
        'Коли вони вилізли на пагорб, сонце вже… сідало! «Ми йшли цілий день!» — засміявся Равлик.',
        'When they climbed out on the hill, the sun was already… going down! “We have been walking all day!” laughed Snail.',
        () => {
          land('dusk');
          glow(270, 150, 96, '#ffd23f');
          put('nature', 'sun', 270, 146, 1.15);
          P('M0 200 Q180 160 360 214 V300 H0Z', '#96a256');
          mole(94, 222, 1.05);
          pal('snail', 214, 270, 1.15);
        },
      ],
      [
        'Небо стало рожеве, тоді бузкове. «Знаєш, — сказав Равлик, — це навіть краще. Бо разом. А на схід сонця підемо завтра. Повільно».',
        'The sky turned pink, then lilac. “You know,” said Snail, “this is even better. Because we are together. Tomorrow we will go to see the sunrise. Slowly.”',
        () => {
          P('M0 0 H360 V300 H0Z', '#d9b3e6');
          P('M0 90 Q180 60 360 90 V300 H0Z', '#ffb3c8');
          P('M0 150 Q180 120 360 150 V300 H0Z', '#ffd0a3');
          E(180, 176, 46, 46, '#ffe27a');
          P('M0 196 Q180 160 360 200 V300 H0Z', '#8a9a5a');
          mole(112, 222, 1.1);
          pal('snail', 252, 266, 1.15, -1);
        },
      ],
    ],
  },
  {
    name: ['Луна', 'The Echo'],
    ask: ['Хто це повторює за Зориком?', 'Who is repeating Zoryk’s words?'],
    end: [
      'Скажи сьогодні комусь добре слово. Може, воно теж повернеться!',
      'Say a kind word to someone today. Maybe it will come back to you too!',
    ],
    pages: [
      [
        'Зорик викопав новий тунель, довгий-предовгий. «Агов!» — гукнув він. «Аго-о-ов!» — відповів хтось із темряви.',
        'Zoryk dug a new tunnel, a very long one. “Hello!” he called. “Hello-o-o!” someone answered from the dark.',
        () => {
          under();
          mole(110, 188, 1.2);
          waves(206, 180);
          waves(338, 180, -1, '#ffd23f');
        },
      ],
      [
        '«Не дражнися!» — насупився кротик. «Дражнися-а-а!» — озвався голос. Зорик образився й сів спиною до тунелю.',
        '“Don’t tease me!” frowned the mole. “Tease me-e-e!” said the voice. Zoryk was hurt and sat down with his back to the tunnel.',
        () => {
          under();
          mole(120, 190, 1.2, -1);
          waves(290, 180, -1, '#ffd23f');
        },
      ],
      [
        'Прийшла Мишка. «А ти скажи йому щось добре», — порадила вона. Зорик подумав. «Ти… молодець!» — «Молоде-е-ець!»',
        'Mouse came by. “Try saying something kind,” she said. Zoryk thought about it. “You are… great!” “Great-a-a-at!”',
        () => {
          under();
          mouse(70, 238, 0.36);
          mole(176, 190, 1.15);
          waves(268, 180);
        },
      ],
      [
        '«Давай дружити!» — «Дружи-и-ити!» Кротик засміявся, і весь тунель засміявся разом із ним.',
        '“Let’s be friends!” “Friends-s-s!” The mole laughed, and the whole tunnel laughed with him.',
        () => {
          under();
          mouse(66, 238, 0.34);
          mole(176, 186, 1.25);
          for (const [x, y, c] of [
            [268, 130, '#ff6f91'],
            [308, 172, '#ffd23f'],
            [262, 206, '#6fb6ff'],
            [330, 218, '#8fe0b0'],
          ])
            at(x, y, 0.32, () => P('M0 30 Q-50 -6 -26 -30 Q-6 -40 0 -18 Q6 -40 26 -30 Q50 -6 0 30Z', c, INK, 8));
        },
      ],
      [
        '«Це луна, — сказала Мишка. — Вона завжди повертає те, що їй подаруєш». І Зорик подарував їй ще одне «дякую».',
        '“That is an echo,” said Mouse. “It always gives back what you give it.” And Zoryk gave it one more “thank you”.',
        () => {
          land('day');
          put('nature', 'sun', 300, 56, 0.85);
          P('M214 262 Q214 176 270 176 Q328 176 328 262Z', '#5f3f2a', INK, 4);
          mole(88, 222, 1.05);
          mouse(184, 280, 0.3);
          waves(238, 220, 1, '#ffd23f');
        },
      ],
    ],
  },
  {
    name: ['Снігова ковдра', 'The Snow Blanket'],
    ask: ['Випав перший сніг, а Сонечку ніде спати.', 'The first snow has fallen, and Ladybird has nowhere to sleep.'],
    end: ['На добраніч! Яка ковдра в тебе найтепліша?', 'Good night! Which of your blankets is the warmest?'],
    pages: [
      [
        'Уранці Зорик визирнув із нори, а світ став білий. На лапу сіла сніжинка й розтанула. «Зима!» — сказав він.',
        'In the morning Zoryk looked out and the world was white. A snowflake landed on his paw and melted. “Winter!” he said.',
        () => {
          land('snow');
          for (let i = 0; i < 14; i++) E((i * 83 + 14) % 360, (i * 47 + 8) % 170, 4, 4, '#fff');
          put('nature', 'snowflake', 252, 96, 0.8);
          put('nature', 'snowflake', 66, 70, 0.5);
          mole(170, 222, 1.25);
        },
      ],
      [
        'Під листочком тремтіла Сонечко. «Мій листок замерз, — сказала вона. — Де ж я тепер спатиму?»',
        'Ladybird was shivering under a leaf. “My leaf is frozen,” she said. “Where shall I sleep now?”',
        () => {
          land('snow');
          pal('ladybug', 236, 268, 1.1, -1);
          at(
            236,
            176,
            1,
            sticker(
              () => (
                P('M-70 16 Q-30 -40 60 -20 Q60 20 -10 26 Q-46 28 -70 16Z', '#d9863f'),
                P('M-64 14 Q0 0 50 -14', null, '#a5602a', 4)
              ),
              4,
            ),
          );
          mole(88, 224, 1.1);
        },
      ],
      [
        '«У мене!» — сказав Зорик і заходився копати кімнатку. Прийшла Мишка, принесла соломи. Равлик приніс теплий листок.',
        '“At my place!” said Zoryk and began to dig a little room. Mouse came with some straw. Snail brought a warm leaf.',
        () => {
          under('snow');
          mole(180, 186, 1.1, 1, 1);
          mouse(62, 240, 0.33);
          P('M80 226 l30 -8 M82 232 l32 0 M80 238 l30 8', null, '#ffd23f', 5);
          pal('snail', 296, 236, 0.9, -1);
          E(306, 172, 26, 12, '#d9863f', -0.2);
        },
      ],
      [
        'Ліжечко вийшло м’яке. «А сніг?» — спитала Сонечко. «Сніг — це ковдра, — сказав Зорик. — Він укриває всю землю, щоб їй було тепло».',
        'It was a soft little bed. “And the snow?” asked Ladybird. “The snow is a blanket,” said Zoryk. “It covers the whole ground to keep it warm.”',
        () => {
          under('snow');
          bed(244, 222, () => pal('ladybug', 230, 214, 0.8, -1));
          mole(96, 192, 1.1);
        },
      ],
      [
        'Нагорі тихо падав сніг. Унизу тихо дихали друзі. Зорик вимкнув ліхтарик. На добраніч!',
        'Up above, the snow fell softly. Down below, the friends breathed softly. Zoryk turned off his lamp. Good night!',
        () => {
          P('M0 0 H360 V300 H0Z', SKY.night);
          for (let i = 0; i < 22; i++) E((i * 71 + 20) % 360, (i * 53 + 8) % 92, 3, 3, '#fff');
          put('nature', 'moon', 304, 48, 0.7);
          P('M0 104 Q180 84 360 106 V300 H0Z', '#fff');
          P('M0 128 Q180 110 360 130 V300 H0Z', '#7d5535');
          P('M30 250 Q30 156 180 156 Q330 156 330 250Z', '#4a3226', INK, 4);
          mole(92, 214, 0.85);
          pal('ladybug', 184, 248, 0.62);
          pal('snail', 274, 248, 0.72, -1);
        },
      ],
    ],
  },
];
LEVELS.draw = (i) => at(-54, -45, 0.3, LEVELS[i].pages[[3, 4, 3, 3, 3, 0][i]][2]);
let sheet = 0, // сторінка
  dir = 0, // куди перегортається
  slide = 0, // 1 → 0, поки сторінка заїжджає
  B = { x: 0, y: 0, s: 1 };
const pages = () => LEVELS[lv].pages;
function start() {
  sheet = dir = slide = 0;
}
function place() {
  const wide = W > H,
    top0 = 66 * U,
    aw = wide ? W * 0.52 - 24 : W - 20,
    ah = wide ? H - top0 - 12 : H * 0.58 - top0 - 4;
  const s = Math.min(aw / 360, ah / 300);
  B = { s, x: (wide ? 12 : 10) + (aw - 360 * s) / 2, y: top0 + (ah - 300 * s) / 2 };
}
const look = () => ({ sheet, total: pages().length, words: $('words').textContent });
function show(first) {
  const [uk, en] = pages()[sheet];
  $('words').textContent = tr(uk, en);
  $('words').scrollTop = 0;
  $('prev').disabled = !sheet;
  $('ear').disabled = !voice();
  if (!first) tone(520, 0.12, 'sine', 0.05, 700);
  say(tr(uk, en));
}
function turn(d) {
  if (mode != 'play') return;
  if (sheet + d >= pages().length) return win();
  if (sheet + d < 0) return;
  sheet += d;
  dir = d;
  slide = calm ? 0 : 1;
  show();
}
function play(dt) {
  slide = Math.max(0, slide - dt * 4);
}
function scene() {
  const open = mode == 'play';
  if ($('page').hidden == open) {
    $('page').hidden = !open;
    if (open) show(true);
  }
  g.fillStyle = '#fff0c9';
  g.fillRect(0, 0, W, H);
  if (mode == 'title') return fan([0, 5, 2]);
  g.save();
  g.translate(B.x, B.y);
  g.scale(B.s, B.s);
  P('M-5 -5 H365 V305 H-5Z', '#fff', INK, 5 / B.s);
  g.beginPath();
  g.rect(0, 0, 360, 300);
  g.clip();
  if (slide) {
    at(-dir * (1 - slide) * 360, 0, 1, pages()[sheet - dir][2]);
    at(dir * slide * 360, 0, 1, pages()[sheet][2]);
  } else pages()[sheet][2]();
  g.restore();
}
const portrait = (i, done) => {
  P('M34 0 H266 V194 H34Z', '#fff', done ? '#ffb52e' : INK, 5);
  g.save();
  g.beginPath();
  g.rect(39, 5, 222, 184);
  g.clip();
  at(39, 5, 222 / 360, LEVELS[i].pages[done ? 4 : 0][2]);
  g.restore();
};
$('next').onclick = () => turn(1);
$('prev').onclick = () => turn(-1);
$('ear').onclick = () => say($('words').textContent, true);
$('next').setAttribute('aria-label', tr('Далі', 'Next page'));
$('prev').setAttribute('aria-label', tr('Назад', 'Previous page'));
$('ear').setAttribute('aria-label', tr('Прочитати вголос', 'Read aloud'));
// малюнок можна гортати пальцем
let from = null;
cv.addEventListener('pointerdown', (e) => (from = e.clientX));
cv.addEventListener('pointerup', (e) => {
  const d = from == null ? 0 : e.clientX - from;
  from = null;
  if (Math.abs(d) > 40) turn(d < 0 ? 1 : -1);
});
addEventListener('keydown', (e) => (e.key == 'ArrowRight' ? turn(1) : e.key == 'ArrowLeft' && turn(-1)));
keys(() => turn(1));
titled('Казки Зорика', 'Zoryk’s Tales');
cv.setAttribute('aria-label', tr('Книжка з малюнками. Стрілки гортають сторінки.', 'A picture book. Arrow keys turn the pages.'));
levels('tales');
