/* Краєвиди для книжок і «Біблійних ігор» та люди й речі з біблійних історій. Поле 360×300 */
const SKY = { day: '#bfe6fb', dry: '#ffe3a8', dusk: '#ffc4a3', night: '#2a3170', snow: '#c4dcf0' };
const HILL = {
  day: ['#a5d987', '#86c96a'],
  dry: ['#e3cf86', '#d3b965'],
  dusk: ['#b9b56a', '#96a256'],
  night: ['#3c5a7d', '#2f4a68'],
  snow: ['#eaf5fd', '#ffffff'],
};
function land(k, y = 200, dots = true) {
  P('M0 0 H360 V300 H0Z', SKY[k]);
  if (dots && k == 'night')
    for (let i = 0; i < 24; i++) E((i * 71 + 20) % 360, (i * 47 + 12) % 170, 1.6 + (i % 2), 1.6 + (i % 2), '#fff8ea');
  P(`M0 ${y} Q90 ${y - 40} 190 ${y - 6} Q280 ${y - 36} 360 ${y - 8} V300 H0Z`, HILL[k][0]);
  P(`M0 ${y + 40} Q180 ${y + 12} 360 ${y + 44} V300 H0Z`, HILL[k][1]);
}
const drops = (list) =>
  list.forEach(([x, y]) => P(`M${x} ${y - 10} Q${x + 9} ${y + 3} ${x} ${y + 7} Q${x - 9} ${y + 3} ${x} ${y - 10}Z`, '#4d9fe0'));
const glow = (x, y, r, c = '#fff3a8') => (E(x, y, r, r, c + '33'), E(x, y, r * 0.6, r * 0.6, c + '55'));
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
