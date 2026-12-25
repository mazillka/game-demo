/* Звірята для кількох ігор: лапи в точці 0,0, зріст близько 300; c: хутро, d: темніше, b: животик */
const BEAST = {
  pig: { c: '#ffb3bf', d: '#f58ba0', b: '#ffd6dc', ear: 'fold', x: 'snout' },
  elephant: { c: '#a9b8d6', d: '#8798bd', b: '#cbd6ea', ear: 'big', x: 'trunk' },
  hare: { c: '#e6d3bb', d: '#cbb294', b: '#fff6e8', ear: 'long', x: '' },
  lion: { c: '#ffd07a', d: '#d97b34', b: '#ffeabf', ear: 'round', x: 'mane' },
  bear: { c: '#b98052', d: '#95613a', b: '#e6bf95', ear: 'round', x: 'muzzle' },
  sheep: { c: '#fdf6ea', d: '#5b4f63', b: '#fdf6ea', ear: 'side', x: 'wool' },
  mouse: { c: '#b9bccb', d: '#8d91a6', b: '#eceef5', ear: 'mouse', x: '' },
  fox: { c: '#f29148', d: '#6b4030', b: '#fff3df', ear: 'point', x: 'muzzle' },
  raccoon: { c: '#9aa3b5', d: '#4b5169', b: '#e4e8f0', ear: 'point', x: 'mask' },
};
function beast(k, glad = 0, bow = false) {
  const { c, d, b, ear, x } = BEAST[k],
    up = glad ? Math.sin(T * 10) * 0.25 * glad : 0,
    face = x == 'wool' ? d : c;
  if (k == 'raccoon')
    at(84, -46, 1, () => {
      P('M0 0 Q64 6 56 -66', null, c, 30);
      P('M38 -8 l12 14 M50 -34 l20 4', null, d, 13);
    });
  if (x == 'mane') for (let i = 0; i < 14; i++) E(Math.cos((i * TAU) / 14) * 84, -212 + Math.sin((i * TAU) / 14) * 80, 30, 30, d);
  const fairy = art == 'rainbow' && glue == 3;
  for (const s of [-1, 1]) {
    if (ear == 'big') (rainy(-280, -150, () => E(s * 104, -218, 46, 58, c)), E(s * 104, -214, 30, 42, '#e7b9c6'));
    if (ear == 'long')
      at(s * 38, -276, 1, () => (rainy(-112, 0, () => E(0, -48, 20, 62, c)), E(0, -44, 10, 44, '#f6b9c0')), s * 0.16);
    if (ear == 'round') (rainy(-306, -250, () => E(s * 62, -276, 28, 28, c)), E(s * 62, -274, 15, 15, d));
    if (ear == 'mouse') (rainy(-320, -236, () => E(s * 74, -276, 42, 42, c)), E(s * 74, -274, 26, 26, '#ffc0c8'));
    if (ear == 'point')
      (rainy(-318, -236, () => P(`M${s * 28} -276 L${s * 82} -318 L${s * 84} -232Z`, c)),
        P(`M${s * 46} -274 L${s * 74} -300 L${s * 74} -248Z`, d));
    if (ear == 'fold')
      rainy(-312, -256, () => P(`M${s * 22} -284 Q${s * 60} -326 ${s * 88} -286 Q${s * 84} -250 ${s * 62} -254Z`, d));
    if (ear == 'side') rainy(-232, -196, () => E(s * 88, -214, 28, 14, d, s * 0.4));
    E(s * 44, -8, 36, 20, x == 'wool' ? d : d);
    at(s * 74, -128, 1, () => E(s * 20, 26, 20, 44, x == 'wool' ? d : c, s * -0.5), s * -up * 3);
  }
  if (x == 'wool') {
    for (let i = 0; i < 12; i++) E(Math.cos((i * TAU) / 12) * 74, -86 + Math.sin((i * TAU) / 12) * 66, 32, 32, c);
    E(0, -86, 80, 76, c);
    E(0, -208, 68, 72, d);
    for (let i = 0; i < 7; i++) E(-60 + i * 20, -268 - Math.sin((i / 6) * Math.PI) * 18, 22, 22, c);
  } else {
    E(0, -84, 90, 84, c);
    E(0, -76, 58, 60, b);
    E(0, -212, 84, 78, c);
  }
  if (x == 'mask') {
    P(
      'M-80 -224 Q-40 -262 -6 -218 Q-20 -184 -54 -190 Q-76 -198 -80 -224Z M80 -224 Q40 -262 6 -218 Q20 -184 54 -190 Q76 -198 80 -224Z',
      d,
    );
    E(0, -186, 34, 24, b);
  }
  if (x == 'muzzle') E(0, -188, 38, 30, b);
  for (const s of [-1, 1]) {
    if (!fairy && !shut && (art != 'fur' || glue != 3)) E(s * 32, -224, 13, 14, '#fff'); // справжні очі майже без білка
    if (glad) P(`M${s * 32 - 9} -222 q9 -11 18 0`, null, INK, 5);
    else if (fairy)
      at(s * 32, -224, 1, () =>
        P('M-14 0 Q0 13 14 0 M-12 1 L-18 6 M-7 5 L-11 12 M0 7 V15 M7 5 L11 12 M12 1 L18 6', null, x == 'wool' ? '#fff' : INK, 4),
      );
    else eye(s * 32, -223, 8);
    E(s * 56, -194, 12, 8, '#ff8fa666');
  }
  if (x == 'trunk') P('M0 -204 Q4 -160 -4 -146 Q-14 -126 -34 -138', null, d, 26);
  else if (x == 'snout') {
    E(0, -194, 28, 20, d);
    E(-9, -194, 5, 7, '#b3475f');
    E(9, -194, 5, 7, '#b3475f');
  } else E(0, -200, 11, 8, x == 'wool' ? '#ffb3bf' : INK);
  const y = x == 'snout' ? -166 : x == 'trunk' ? -166 : -182;
  P(`M${x == 'trunk' ? 14 : -14} ${y} q14 ${glad ? 18 : 10} 28 0`, null, x == 'wool' ? '#ffb3bf' : INK, 5);
  if (bow) at(0, -140, 1, () => (P('M0 0 L-34 -18 L-34 18Z M0 0 L34 -18 L34 18Z', '#ff6f91'), E(0, 0, 10, 10, '#ffd23f')));
}
{
  const draw = beast,
    whole = sticker((k, ...a) => {
      fur = art == 'fur' && k != 'elephant' && k != 'pig';
      draw(k, ...a);
      const plain = !fur || /sheep|bear/.test(k);
      fur = false;
      if (plain) return;
      // вуса
      for (const s of [-1, 1])
        for (let i = -1; i < 2; i++)
          P(`M${s * 22} ${-190 + i * 5} Q${s * 50} ${-196 + i * 9} ${s * 78} ${-190 + i * 14}`, null, '#fff', 1.6);
    }, 6);
  beast = (k, glad = 0, bow = false) =>
    living(k.charCodeAt(0), () => {
      if (!art || glue) return whole(k, glad, bow);
      // лапки махають вісьмома положеннями
      const wave = glad ? Math.round(Math.sin(T * 10) * glad * 4) : '';
      stamp(`${k}|${wave}|${bow}|${shut}`, [-190, -400, 380, 420], () => whole(k, glad, bow));
    });
}
