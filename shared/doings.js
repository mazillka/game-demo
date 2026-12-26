/* Картинки справ і прохань: з них складають план (plan/), ними говорять (talk/), їх можна й надрукувати (print/) */
const from = (set, name) => SETS[set].find((c) => c[1] == name)[2],
  // круглий знак: зелене «так», червоне «ні» та інші
  disc = (c, d) =>
    sticker(() => {
      E(0, 0, 42, 42, c);
      P(d, null, '#fff', 11);
    });
const DRAWN = {
  bath: sticker(() => {
    P('M-44 0 H44 Q42 34 22 34 H-22 Q-42 34 -44 0Z', '#6fb6ff');
    P('M-26 34 l-6 8 M26 34 l6 8', null, INK, 6);
    for (const [x, y, r] of [
      [-22, -8, 13],
      [0, -14, 16],
      [21, -7, 12],
      [8, -34, 7],
    ])
      E(x, y, r, r, '#fff');
  }),
  teeth: sticker(() => {
    P('M-44 26 L22 -14 L28 -4 L-38 36Z', '#58b56c');
    P('M8 -22 L30 -36 L42 -18 L20 -4Z', '#fff');
    P('M10 -26 Q18 -46 34 -40', null, '#6fb6ff', 9);
  }),
  potty: sticker(() => {
    P('M-34 -42 H-10 V6 H-34Z', '#fff');
    P('M-20 2 H40 Q38 26 16 30 V42 H-14 V28 Q-22 20 -20 2Z', '#fff');
    P('M-24 -4 H42 V6 H-24Z', '#6fb6ff');
    P('M-28 -28 H-20', null, INK, 5);
  }),
  pencil: sticker(() => {
    P('M-40 40 L-32 14 L20 -38 L38 -20 L-14 32Z', '#ffc62b');
    P('M-40 40 L-32 14 L-14 32Z', '#f3d3a5');
    P('M-40 40 L-37 30 L-30 37Z', INK);
    P('M12 -30 L20 -38 L38 -20 L30 -12Z', '#ff6f91');
  }),
  house: sticker(() => {
    P('M-32 -4 H32 V38 H-32Z', '#fff6cf');
    P('M-44 0 L0 -42 L44 0Z', '#e5484d');
    P('M-9 38 V12 H9 V38Z', '#b9764a');
  }),
  phone: sticker(() => {
    P('M-22 -42 H22 V42 H-22Z', '#7a5bd0');
    P('M-15 -32 H15 V26 H-15Z', '#cfe8ff');
    E(0, -4, 9, 9, '#ffd23f');
    E(0, 34, 4, 4, '#fff');
  }),
  doctor: sticker(() => {
    P('M-40 -18 H40 V34 H-40Z', '#fff');
    P('M-14 -18 V-32 H14 V-18', null, INK, 6);
    P('M0 -8 V24 M-16 8 H16', null, '#e5484d', 11);
  }),
  stop: sticker(() => {
    P('M-18 -42 H18 L42 -18 V18 L18 42 H-18 L-42 18 V-18Z', '#e5484d');
    P('M-22 0 H22', null, '#fff', 13);
  }),
  help: sticker(() => {
    E(0, 0, 42, 42, '#ff7a4a');
    P('M0 -40 V40 M-40 0 H40', null, '#fff', 15);
    E(0, 0, 17, 17, '#cfe8ff');
  }),
  plaster: sticker(() =>
    at(
      0,
      0,
      1,
      () => {
        P('M-42 -14 H42 V14 H-42Z', '#f0b98a');
        P('M-13 -14 H13 V14 H-13Z', '#ffe3c4');
        for (const [x, y] of [
          [-5, -5],
          [5, -5],
          [-5, 5],
          [5, 5],
        ])
          E(x, y, 2, 2, '#b9764a');
      },
      -0.6,
    ),
  ),
  phones: sticker(() => {
    P('M-32 12 Q-34 -36 0 -36 Q34 -36 32 12', null, INK, 9);
    P('M-42 0 H-24 V34 H-42Z', '#6fb6ff');
    P('M42 0 H24 V34 H42Z', '#6fb6ff');
  }),
  heart: sticker(() => P('M0 38 C-60 -4 -34 -44 0 -18 C34 -44 60 -4 0 38Z', '#ff6f91')),
};
// [українською, in English, малюнок]
const DOINGS = {
  eat: ['Їсти', 'Eat', from('food', 'apple')],
  drink: ['Пити', 'Drink', from('home', 'cup')],
  walk: ['Гуляти', 'Go for a walk', from('nature', 'tree')],
  play: ['Гратися', 'Play', from('toys', 'ball')],
  read: ['Читати книжку', 'Read a book', from('home', 'book')],
  draw: ['Малювати', 'Draw', DRAWN.pencil],
  tidy: ['Прибирати', 'Tidy up', from('toys', 'block')],
  dress: ['Одягатися', 'Get dressed', from('clothes', 'T-shirt')],
  wash: ['Купатися', 'Have a bath', DRAWN.bath],
  teeth: ['Чистити зуби', 'Brush teeth', DRAWN.teeth],
  potty: ['Туалет', 'Toilet', DRAWN.potty],
  ride: ['Їхати', 'Go by car', from('transport', 'car')],
  doctor: ['Лікар', 'Doctor', DRAWN.doctor],
  phone: ['Гра на телефоні', 'Phone game', DRAWN.phone],
  home: ['Додому', 'Go home', DRAWN.house],
  sleep: ['Спати', 'Sleep', from('home', 'bed')],
};
// прохання: напис, що сказати, малюнок. Те, що треба швидко, стоїть першим
const ASKS = [
  ['Хочу!', 'I want!', () => at(-4, -14, 1.05, hand)],
  ['Ще!', 'More!', disc('#ff9b2f', 'M0 -22 V22 M-22 0 H22')],
  ['Досить!', 'Stop!', DRAWN.stop],
  ['Так', 'Yes', disc('#58b56c', 'M-20 2 L-5 17 L21 -15')],
  ['Ні', 'No', disc('#e5484d', 'M-16 -16 L16 16 M16 -16 L-16 16')],
  ['Допоможи мені', 'Help me', DRAWN.help],
  ['Болить', 'It hurts', DRAWN.plaster],
  ['Мені гучно', 'Too loud', DRAWN.phones],
  ['Обійми мене', 'Hug me', DRAWN.heart],
  ['Хочу пити', 'I want a drink', from('home', 'cup')],
  ['Хочу їсти', 'I want to eat', from('food', 'apple')],
  ['Хочу в туалет', 'I need the toilet', DRAWN.potty],
  ['Хочу спати', 'I want to sleep', from('home', 'bed')],
  ['Хочу гуляти', 'I want a walk', from('nature', 'tree')],
  ['Хочу гратися', 'I want to play', from('toys', 'ball')],
];
// кнопка з малюнком і підписом
function tileOf([uk, en, draw]) {
  const b = document.createElement('button'),
    c = document.createElement('canvas'),
    was = g;
  c.width = c.height = 180;
  g = c.getContext('2d');
  at(90, 90, 1.55, draw);
  g = was;
  b.append(c, tr(uk, en));
  return b;
}
