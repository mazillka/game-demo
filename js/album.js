/* ---------- альбом наліпок: [вид, назва, факт, name, fact] ---------- */
const FACTS = {
  bear: ['Узимку ведмідь спить у барлозі й може зовсім не їсти.', 'In winter a bear sleeps in its den and may not eat at all.'],
  hare: ['Зайченята народжуються вже з відкритими очима.', 'Baby hares are born with their eyes open.'],
  hog: ['У дорослого їжачка близько п’яти тисяч голок.', 'A grown hedgehog has about five thousand spines.'],
  dog: ['Візерунок на носику в кожного песика свій.', 'Every dog has its own nose pattern.'],
  fox: ['Коли холодно, лисичка вкриває ніс пухнастим хвостом.', 'When it is cold, a fox covers its nose with its fluffy tail.'],
  owl: ['Сова не вміє водити очима, тому повертає всю голову.', 'An owl cannot roll its eyes, so it turns its whole head.'],
  pen: ['Пінгвіни не літають, зате чудово плавають.', 'Penguins cannot fly, but they are wonderful swimmers.'],
  tiger: ['Смужки в кожного тигра свої, двох однакових немає.', 'No two tigers have the same stripes.'],
  roo: ['Новонароджене кенгуреня завбільшки з квасолинку.', 'A newborn kangaroo is about the size of a bean.'],
  ele: ['Слони вітаються, торкаючись одне одного хоботами.', 'Elephants greet each other by touching trunks.'],
  frog: ['Жабки п’ють не ротом, а шкірою.', 'Frogs drink through their skin.'],
  witch: ['Тепер вона начакловує лише морозиво.', 'Now the only thing she conjures is ice cream.'],
};
const GNOMES = {
  n: [
    'Гномик',
    'Gnome',
    'Сердився, бо думав, що його не покличуть на пікнік.',
    'He was cross because he thought nobody would invite him to the picnic.',
  ],
  b: ['Великий гном', 'Big gnome', 'Щоб він подобрішав, треба аж три веселки.', 'It takes three rainbows to cheer him up.'],
  s: ['Малий гномик', 'Small gnome', 'Бігає вдвічі швидше за інших.', 'He runs twice as fast as the others.'],
  u: [
    'Дощовик',
    'Umbrella gnome',
    'Носить парасольку, навіть коли світить сонце.',
    'He carries an umbrella even when the sun is out.',
  ],
  l: ['На равлику', 'Snail rider', 'Його равлик нікуди не поспішає.', 'His snail is never in a hurry.'],
  t: ['Сніжкар', 'Snowballer', 'Ліпить сніжки навіть улітку.', 'He makes snowballs even in summer.'],
  k: [
    'Король гномів',
    'Gnome King',
    'Любить свою корону так, що в ній і спить.',
    'He loves his crown so much that he sleeps in it.',
  ],
};
const PLACES = [
  ['Дерева виробляють кисень, яким ми дихаємо.', 'Trees make the oxygen we breathe.'],
  ['Бджоли збирають тут нектар і роблять із нього мед.', 'Bees collect nectar here and turn it into honey.'],
  ['Розріж яблуко впоперек, і побачиш усередині зірочку.', 'Cut an apple across the middle and you will see a star inside.'],
  ['Сіно – це сушена трава. Нею годують тварин узимку.', 'Hay is dried grass. Animals eat it in winter.'],
  [
    'Жовтий колір ховається в листі все літо, а восени з’являється.',
    'Yellow hides in the leaves all summer and shows up in autumn.',
  ],
  ['Місяць сам не світиться. Він відбиває світло Сонця.', 'The Moon does not glow by itself. It reflects sunlight.'],
  ['Більша частина айсберга захована під водою.', 'Most of an iceberg is hidden under water.'],
  ['У джунглях часто йде дощ, тому там так зелено.', 'It rains a lot in the jungle, and that is why it is so green.'],
  ['Коли в нас зима, в Австралії літо.', 'When it is winter in Ukraine, it is summer in Australia.'],
  ['У савані дві пори року: дощова й суха.', 'The savanna has two seasons: rainy and dry.'],
  ['Латаття росте з дна, а його листя плаває на воді.', 'Water lilies grow from the bottom, and their leaves float on top.'],
  ['Кажуть, у замку є окрема кімната для капелюхів.', 'They say the castle has a whole room just for hats.'],
];
// маленька картинка місця: на мить підміняємо розміри екрана
function postcard(k) {
  const o = [W, H, S, HOR, CX, CY, DPR, spots, toys],
    c = document.createElement('canvas');
  W = H = 360;
  S = 0.7;
  HOR = 150;
  CX = 180;
  CY = 340;
  DPR = 0.4;
  scene(k, c, 144, 144);
  [W, H, S, HOR, CX, CY, DPR, spots, toys] = o;
  g.save();
  g.beginPath();
  g.arc(72, 72, 66, 0, TAU);
  g.clip();
  g.drawImage(c, 0, 0);
  g.restore();
  g.lineWidth = 5;
  g.strokeStyle = INK;
  g.beginPath();
  g.arc(72, 72, 66, 0, TAU);
  g.stroke();
}
const GIFTS = [
  // подарунки дня: назва, name, факт, fact, малюнок 144×144
  [
    'Сонце',
    'Sun',
    'Сонце – це зірка. Вона найближча до нас.',
    'The Sun is a star, the closest one to us.',
    () =>
      at(72, 72, 1, () => {
        for (let i = 0; i < 10; i++) {
          const a = (i * TAU) / 10;
          path(`M${Math.cos(a) * 42} ${Math.sin(a) * 42} L${Math.cos(a) * 58} ${Math.sin(a) * 58}`);
        }
        elo(0, 0, 34, 34, '#ffd34f');
        el(-12, -5, 4, 5, INK);
        el(12, -5, 4, 5, INK);
        path('M-12 9 Q0 20 12 9');
      }),
  ],
  [
    'Метелик',
    'Butterfly',
    'Метелик куштує їжу лапками.',
    'A butterfly tastes food with its feet.',
    () =>
      at(72, 76, 1.4, () => {
        elo(-20, -14, 18, 20, '#ff8fc4');
        elo(20, -14, 18, 20, '#ff8fc4');
        elo(-15, 14, 13, 14, '#ffd34f');
        elo(15, 14, 13, 14, '#ffd34f');
        el(-20, -14, 7, 8, '#fff');
        el(20, -14, 7, 8, '#fff');
        elo(0, 0, 5, 24, '#6b4aa8');
        path('M-2 -23 Q-6 -34 -13 -36 M2 -23 Q6 -34 13 -36');
      }),
  ],
  [
    'Сонечко',
    'Ladybird',
    'Сонечко їсть попелиць і так рятує рослини в саду.',
    'Ladybirds eat greenfly and so protect garden plants.',
    () =>
      at(72, 76, 1.5, () => {
        elo(0, -22, 13, 11, INK);
        elo(0, 4, 28, 26, '#e8323f');
        path('M0 -22 L0 30');
        for (const [x, y] of [
          [-13, -6],
          [13, -6],
          [-15, 12],
          [15, 12],
        ])
          el(x, y, 5, 5, INK);
        el(-5, -25, 3, 3, '#fff');
        el(5, -25, 3, 3, '#fff');
      }),
  ],
  [
    'Місяць',
    'Moon',
    'Місяць не світить сам, а відбиває світло Сонця.',
    'The Moon has no light of its own. It reflects the Sun.',
    () =>
      at(72, 72, 1.4, () => {
        path('M4 -38 A38 38 0 1 0 34 18 A31 31 0 0 1 4 -38Z', '#ffe08a');
        star(30, -18, 9);
        star(16, -2, 6);
      }),
  ],
  [
    'Гриб',
    'Mushroom',
    'Гриби – не рослини й не тварини, а окреме царство.',
    'Mushrooms are neither plants nor animals. They are a kingdom of their own.',
    () =>
      at(72, 80, 1.5, () => {
        path('M-11 0 Q-9 20 -14 32 Q0 38 14 32 Q9 20 11 0Z', '#fff3dc');
        path('M-38 4 Q-36 -36 0 -38 Q36 -36 38 4 Q0 12 -38 4Z', '#e8323f');
        el(-16, -14, 6, 6, '#fff');
        el(8, -24, 7, 6, '#fff');
        el(20, -6, 5, 5, '#fff');
      }),
  ],
  [
    'Сніжинка',
    'Snowflake',
    'У сніжинки майже завжди шість промінців.',
    'A snowflake almost always has six arms.',
    () =>
      at(72, 72, 1.2, () => {
        elo(0, 0, 48, 48, '#5bb4ff');
        g.strokeStyle = '#fff';
        g.lineWidth = 5;
        for (let i = 0; i < 6; i++) {
          g.save();
          g.rotate((i * TAU) / 6);
          path('M0 0 L0 -38 M-9 -32 L0 -23 L9 -32');
          g.restore();
        }
      }),
  ],
  [
    'Бджілка',
    'Bee',
    'Бджола танцює, щоб показати подругам, де квіти.',
    'A bee dances to show its sisters where the flowers are.',
    () =>
      at(72, 78, 1.5, () => {
        elo(-8, -24, 12, 16, '#dff3ff', -0.4);
        elo(12, -24, 12, 16, '#dff3ff', 0.4);
        elo(0, 0, 32, 22, '#ffd34f');
        path('M-9 -20 L-9 20 L-1 21 L-1 -21Z', INK);
        path('M9 -20 L9 20 L17 18 L17 -18Z', INK);
        el(-20, -4, 3, 4, INK);
        path('M-25 6 Q-20 10 -15 6 M32 0 L40 0');
      }),
  ],
  [
    'Соняшник',
    'Sunflower',
    'Молодий соняшник повертається за Сонцем.',
    'A young sunflower turns to follow the Sun.',
    () =>
      at(72, 66, 1.2, () => {
        path('M0 20 L0 60');
        elo(14, 48, 14, 7, '#4fae4d', -0.5);
        for (let i = 0; i < 12; i++) {
          const a = (i * TAU) / 12;
          elo(Math.cos(a) * 30, Math.sin(a) * 30, 14, 7, '#ffd34f', a);
        }
        elo(0, 0, 22, 22, '#8a5230');
      }),
  ],
  [
    'Полуниця',
    'Strawberry',
    'Цяточки на полуниці – це її справжні маленькі плоди.',
    'The dots on a strawberry are its real tiny fruits.',
    () =>
      at(72, 70, 1.5, () => {
        path('M0 40 Q-34 14 -30 -10 Q-14 -24 0 -16 Q14 -24 30 -10 Q34 14 0 40Z', '#f0354b');
        path('M0 -14 Q-22 -10 -24 -22 Q-10 -24 0 -32 Q10 -24 24 -22 Q22 -10 0 -14Z', '#4fae4d');
        for (const [x, y] of [
          [-15, 0],
          [0, 2],
          [15, 0],
          [-8, 14],
          [8, 14],
          [0, 26],
        ])
          el(x, y, 2.2, 3, '#ffe9a8');
      }),
  ],
  [
    'Равлик',
    'Snail',
    'Равлик усе життя носить свою хатку на спині.',
    'A snail carries its house on its back all its life.',
    () =>
      at(72, 84, 1.5, () => {
        path('M-40 22 Q-38 -14 -28 -14 Q-18 -12 -20 8 L30 10 Q40 14 42 22Z', '#ffd9a0');
        path('M-32 -12 L-36 -26 M-25 -12 L-22 -26');
        elo(8, -6, 25, 24, '#c98bf0');
        path('M8 -6 Q14 -14 18 -4 Q18 8 4 6 Q-10 0 2 -18');
        el(-31, -3, 2.6, 3, INK);
      }),
  ],
  [
    'Рибка',
    'Fish',
    'У більшості риб немає повік, тож вони сплять із розплющеними очима.',
    'Most fish have no eyelids, so they sleep with open eyes.',
    () =>
      at(72, 72, 1.4, () => {
        path('M22 0 L46 -22 L46 22Z', '#ff9a3c');
        elo(-6, 0, 36, 25, '#ffb52e');
        path('M6 -22 Q-4 0 6 22');
        elo(-24, -5, 7, 7, '#fff');
        el(-25, -5, 3.4, 3.4, INK);
        path('M-36 10 Q-28 14 -22 8');
      }),
  ],
  [
    'Зірка',
    'Star',
    'Удень зорі теж на небі, просто Сонце світить яскравіше.',
    'Stars are in the sky by day too. The Sun just outshines them.',
    () => {
      star(72, 74, 58);
      el(58, 70, 4.5, 6, INK);
      el(86, 70, 4.5, 6, INK);
      at(72, 84, 1, () => path('M-10 0 Q0 9 10 0'));
    },
  ],
];
let daily = { d: '', n: 0 };
try {
  const p = JSON.parse(localStorage.getItem('veselka-daily'));
  if (p?.n >= 0) daily = p;
} catch {}
const dailyText = () => {
  $('daily').hidden = daily.d == today() || !ready(PRESENT);
  $('daily').setAttribute('aria-label', tr('Подарунок дня', 'Present of the day'));
};
$('daily').onclick = () => {
  const G = GIFTS[daily.n];
  daily = { d: today(), n: daily.n + 1 };
  keep('veselka-daily', JSON.stringify(daily));
  tune([523, 659, 784, 1047], 0.09);
  burst(CX, H * 0.45, 50, 380);
  box(
    tr('Подарунок дня!', 'Present of the day!'),
    G
      ? tr(`${G[0]}. ${G[2]}\nНова наліпка в альбомі!`, `${G[1]}. ${G[3]}\nA new sticker for your album!`)
      : tr('Сьогодні в коробці салют!', 'Today there are fireworks inside!'),
    tr('Дякую!', 'Thank you!'),
    texts,
    '',
    null,
    'low',
  );
  show((t) => {
    if (G)
      at(120, 50, 0.66 + Math.sin(t * 3) * 0.03, () => {
        g.translate(-72, -72);
        G[4]();
      });
    else
      for (let i = 0; i < 12; i++)
        star(120 + Math.cos(i * 0.52) * (20 + ((t * 40) % 40)), 50 + Math.sin(i * 0.52) * (12 + ((t * 30) % 30)), 8, RB[i % 6]);
  });
  speak('gift');
};
function album() {
  const A = [
      ...LV.slice(0, LAST + 1).map((L, i) => [
        won(i),
        L.name ? tx(L, 'name') : tr('Відьма', 'Witch'),
        tr(...FACTS[L.k]),
        () =>
          at(i == LAST ? 62 : 72, 136, i == LAST ? 0.75 : 0.8, () =>
            i == LAST ? witch({ good: 1 }) : animal(L.k, { happy: 1 }),
          ),
      ]),
      ...Object.entries(GNOMES).map(([k, [uk, en, f, fe]]) => [
        met.includes(k),
        tr(uk, en),
        tr(f, fe),
        () => at(72, 132, 1.05, () => gnome({ k, fr: 0 })),
      ]),
      ...LV.slice(0, LAST + 1).map((L, i) => [won(i), tx(L, 'place'), tr(...PLACES[i]), () => postcard(L.k)]),
      ...GIFTS.map(([uk, en, f, fe, draw], i) => [i < daily.n, tr(uk, en), tr(f, fe), draw]),
    ],
    n = A.filter((a) => a[0]).length;
  $('house').textContent = tr('Дім друзів', 'Friends’ house');
  $('at').textContent = `${tr('Альбом', 'Stickers')} · ${n} ${tr('з', 'of')} ${A.length}`;
  $('fact').textContent = n
    ? tr('Торкнися наліпки, і дізнаєшся щось цікаве.', 'Tap a sticker to learn something fun.')
    : tr('Звільняй друзів і проганяй гномиків, щоб збирати наліпки.', 'Free friends and chase gnomes away to collect stickers.');
  $('album').replaceChildren(
    ...A.map(([ok, name, fact, draw]) => {
      const b = card(draw, ok ? name : '?', '', !ok, () => {
        $('fact').textContent = `${name}. ${fact}`;
        say($('fact').textContent);
        tune([784, 1047], 0.07);
      });
      b.classList.toggle('locked', !ok);
      return b;
    }),
  );
}
