/* ---------- тваринки (ноги в точці 0,0; зріст близько 120) ---------- */
const PAL = {
  bear: ['#a5683a', '#e8c08f', '#7d4a26'],
  hare: ['#c9c3d6', '#ffffff', '#ffb3c7'],
  dog: ['#e9b872', '#fff3dc', '#8a5530'],
  fox: ['#ff8a3c', '#fff4e4', '#5a2b1c'],
  roo: ['#c98452', '#f3d2ab', '#8f5630'],
  hog: ['#f3cfa0', '#ffe9cc', '#7a5236'],
  owl: ['#a0703f', '#f3dcb0', '#74492a'],
  pen: ['#3c4a6b', '#ffffff', '#ff9d2e'],
  tiger: ['#ffa033', '#fff3dc', '#3d2b2b'],
};
Object.assign(PAL, { ele: ['#9db4d6', '#e4ecf7', '#f2b8c9'], frog: ['#6cc04a', '#e6f6bd', '#3f8f35'] });
const STONE = ['#a9adb8', '#c3c7d0', '#858a98'];
function animal(k, o = {}) {
  const [m, l, d] = o.stone ? STONE : PAL[k],
    f = { happy: o.happy, eye: o.stone ? '#6b7080' : INK, nose: o.stone ? '#6b7080' : INK };
  if (o.stone) g.strokeStyle = '#5d6272';
  let hy = -82,
    arm = o.up ? -22 : 0;
  const beak = o.stone ? d : '#ff9d2e';
  if (k == 'fox') {
    path('M22 -14 Q74 -6 66 -52 Q62 -74 50 -78 Q52 -50 24 -34Z', m);
    path('M66 -52 Q62 -74 50 -78 Q51 -64 46 -54 Q58 -60 66 -52Z', l);
  }
  if (k == 'dog') path('M24 -20 Q54 -28 50 -58 Q42 -60 38 -44 Q34 -34 22 -34Z', m);
  if (k == 'tiger') {
    path('M22 -14 Q62 -8 58 -46 Q56 -66 46 -62 Q38 -58 46 -44 Q48 -26 22 -30Z', m);
    path('M58 -46 Q56 -66 46 -62 Q40 -58 45 -47Z', d);
  }
  if (k == 'roo') {
    hy = -98;
    path('M18 -22 Q50 -14 78 -4 Q50 6 14 -4Z', m);
  }
  if (k == 'hog') {
    const p = [];
    for (let i = 0; i <= 30; i++) {
      const a = Math.PI * 0.86 + (i / 30) * Math.PI * 1.28,
        r = i % 2 ? 1 : 0.8;
      p.push([Math.cos(a) * 54 * r, -62 + Math.sin(a) * 66 * r]);
    }
    p.push([44, -8], [-44, -8]);
    poly(p, d, 1);
  }
  for (const s of [-1, 1]) {
    g.save();
    g.scale(s, 1);
    if (k == 'ele') {
      elo(38, hy + 2, 23, 29, m, -0.12);
      el(39, hy + 4, 14, 20, d, -0.12);
    }
    if (k == 'bear') {
      elo(24, hy - 24, 13, 13, m);
      el(24, hy - 24, 7, 7, l);
    }
    if (k == 'tiger') {
      elo(25, hy - 22, 12, 12, m);
      el(25, hy - 22, 6, 6, l);
    }
    if (k == 'hog') elo(24, hy - 16, 8, 8, m);
    if (k == 'owl') path(`M6 ${hy - 26} L30 ${hy - 44} L34 ${hy - 10}Z`, d);
    if (k == 'hare') {
      elo(13, hy - 52, 10, 34, m, 0.14);
      el(13, hy - 50, 5, 25, d, 0.14);
    }
    if (k == 'roo') {
      elo(20, hy - 38, 9, 25, m, 0.35);
      el(20, hy - 37, 4, 17, l, 0.35);
    }
    if (k == 'fox') {
      path(`M8 ${hy - 24} L30 ${hy - 54} L36 ${hy - 10}Z`, m);
      path(`M23 ${hy - 44} L30 ${hy - 54} L33 ${hy - 34}Z`, d, 0);
    }
    g.restore();
  }
  if (k == 'roo') {
    elo(0, -38, 27, 38, m);
    elo(-18, -5, 20, 8, m);
    elo(18, -5, 20, 8, m);
    el(0, -34, 17, 26, l);
    elo(0, -40, 8, 8, m);
    el(-3, -41, 1.6, 2, f.eye);
    el(3, -41, 1.6, 2, f.eye);
    path('M-17 -35 Q0 -25 17 -35 Q16 -10 0 -9 Q-16 -10 -17 -35Z', l);
  } else if (k == 'owl' || k == 'pen') {
    elo(-13, -4, 12, 6, beak);
    elo(13, -4, 12, 6, beak);
    elo(0, -40, 33, 38, m);
    el(0, -34, 22, 29, l);
    if (k == 'owl') {
      g.save();
      g.strokeStyle = d;
      g.beginPath();
      for (const [x, y] of [
        [-9, -44],
        [9, -44],
        [0, -32],
        [-9, -20],
        [9, -20],
      ]) {
        g.moveTo(x - 5, y);
        g.quadraticCurveTo(x, y + 7, x + 5, y);
      }
      g.stroke();
      g.restore();
    }
  } else {
    elo(0, -32, 29, 32, m);
    el(0, -28, 18, 22, l);
    elo(-16, -5, 13, 8, m);
    elo(16, -5, 13, 8, m);
  }
  const wing = k == 'owl' || k == 'pen',
    aw = wing ? 10 : 8,
    al = wing ? 24 : 17,
    ac = k == 'owl' ? d : m;
  elo(-30, -46 + arm * 0.5, aw, al, ac, o.up ? 2.4 : wing ? 0.3 : 0.5);
  elo(30, -46 + arm * 0.5, aw, al, ac, o.up ? -2.4 : wing ? -0.3 : -0.5);
  if (k == 'tiger') {
    g.save();
    g.strokeStyle = d;
    g.lineWidth = 4;
    for (const s of [-1, 1]) path(`M${s * 28} -40 L${s * 19} -38 M${s * 27} -26 L${s * 19} -26`);
    g.restore();
  }
  if (k == 'roo') {
    elo(0, hy, 24, 26, m);
    el(0, hy + 13, 15, 12, l);
  } else elo(0, hy, 34, 30, m);
  if (k == 'bear' || k == 'tiger') el(0, hy + 12, 16, 12, l);
  if (k == 'hare') el(0, hy + 13, 14, 10, l);
  if (k == 'hog') el(0, hy + 8, 24, 18, l);
  if (k == 'tiger') {
    g.save();
    g.strokeStyle = d;
    g.lineWidth = 4;
    path(`M0 ${hy - 28} L0 ${hy - 17} M-10 ${hy - 27} L-8 ${hy - 19} M10 ${hy - 27} L8 ${hy - 19}`);
    for (const s of [-1, 1]) path(`M${s * 32} ${hy - 2} L${s * 24} ${hy} M${s * 31} ${hy + 9} L${s * 23} ${hy + 8}`);
    g.restore();
  }
  if (k == 'dog') {
    el(13, hy - 2, 12, 14, d);
    el(0, hy + 13, 17, 12, l);
    for (const s of [-1, 1]) elo(s * 34, hy + 2, 10, 22, d, -s * 0.25);
  }
  if (k == 'fox') {
    g.save();
    g.beginPath();
    g.ellipse(0, hy, 32, 28, 0, 0, TAU);
    g.clip();
    el(-24, hy + 14, 21, 17, l);
    el(24, hy + 14, 21, 17, l);
    g.restore();
  }
  if (wing) {
    for (const s of [-1, 1]) k == 'owl' ? elo(s * 14, hy, 15, 16, l) : el(s * 12, hy + 3, 16, 19, l);
    for (const s of [-1, 1])
      if (o.happy) {
        g.beginPath();
        g.arc(s * 13, hy + 2, 6, Math.PI, TAU);
        g.stroke();
      } else {
        el(s * 13, hy, 5.4, 6.4, f.eye);
        el(s * 13 + 2, hy - 2, 2, 2.2, '#fff');
      }
    path(`M-8 ${hy + 8} L8 ${hy + 8} L0 ${hy + 20}Z`, beak);
  } else if (k == 'frog') {
    for (const s of [-1, 1]) {
      elo(s * 18, hy - 25, 14, 14, m);
      if (o.happy) {
        g.beginPath();
        g.arc(s * 18, hy - 22, 7, Math.PI, TAU);
        g.stroke();
      } else {
        el(s * 18, hy - 25, 9, 9, o.stone ? l : '#fff');
        el(s * 18, hy - 24, 5, 6, f.eye);
        el(s * 18 + 1.5, hy - 26, 1.7, 1.9, '#fff');
      }
      el(s * 4, hy - 3, 1.8, 1.4, f.nose);
    }
    g.beginPath();
    g.arc(0, hy - 3, 20, Math.PI * 0.15, Math.PI * 0.85);
    g.stroke();
  } else face(0, hy, f);
  if (k == 'ele')
    path(
      `M-10 ${hy + 4} Q-13 ${hy + 36} 7 ${hy + 41} Q23 ${hy + 41} 23 ${hy + 27} L12 ${hy + 27} Q11 ${hy + 31} 7 ${hy + 28} Q8 ${hy + 18} 10 ${hy + 4} Q0 ${hy - 3} -10 ${hy + 4}Z M-9 ${hy + 14} L4 ${hy + 14} M-8 ${hy + 22} L4 ${hy + 21}`,
      m,
    );
  if (k == 'dog' && !o.stone && o.happy) el(0, hy + 22, 4, 6, '#ff6f8f');
  if (!o.stone) {
    g.globalAlpha = 0.6;
    for (const s of [-1, 1]) el(s * (k == 'roo' ? 17 : 25), hy + 11, 5.5, 3.6, '#ff8fb0');
    g.globalAlpha = 1;
  }
  if (o.horn) horn(0, hy - (k == 'roo' ? 24 : 28), 28);
  if (o.crack) {
    g.strokeStyle = '#4a4f5e';
    g.lineWidth = 3;
    const C = [
      'M-6 -112 L4 -96 L-8 -82 L2 -70',
      'M22 -52 L8 -42 L16 -28 L4 -14',
      'M-30 -70 L-16 -62 L-22 -46 L-6 -36',
      'M30 -92 L14 -86 L20 -70',
      'M-20 -6 L-10 -20 L-18 -30',
    ];
    C.slice(0, o.crack).forEach((c) => path(c));
  }
}
// вид гнома: n звичайний, b великий, s малий; h: скільки разів уже влучили
function gnome(o) {
  if (o.k == 'l') {
    // равлик, а гномик сидить на мушлі
    path('M-34 -2 Q-36 -14 -20 -14 L22 -14 Q24 -32 36 -34 Q46 -32 42 -18 Q40 -2 28 -2Z', '#ffd9a0');
    path('M33 -33 L30 -46 M39 -33 L43 -45');
    el(30, -46, 3, 3, INK);
    el(43, -45, 3, 3, INK);
    el(37, -24, 2.4, 3, INK);
    elo(-4, -24, 25, 20, '#e58a4e');
    g.beginPath();
    g.arc(-4, -22, 12, 0, Math.PI * 1.6);
    g.stroke();
    at(-4, -32, 0.78, () => gnome({ ...o, k: 'n' }));
    return;
  }
  const good = o.good,
    K = o.k == 'k',
    B = K || o.k == 'b',
    Sm = o.k == 's',
    step = o.fr ? 7 : -7,
    h = o.h || 0;
  const hat =
      good || h > 0
        ? RB[good ? o.c : 4]
        : K
          ? '#8c1d3f'
          : o.k == 'u'
            ? '#2a7d6b'
            : o.k == 't'
              ? '#2f7fb8'
              : B
                ? '#4a2670'
                : Sm
                  ? '#e0761c'
                  : '#b3262f',
    coat = good || h > 1 ? RB[good ? (o.c + 3) % 6 : 2] : K ? '#5a2a8c' : B ? '#6b2f2f' : Sm ? '#7a5a1e' : '#4d6b40';
  elo(-10, -4 - Math.max(0, step), B ? 13 : 11, 6, '#4b2f22');
  elo(10, -4 + Math.min(0, step), B ? 13 : 11, 6, '#4b2f22');
  path(B ? 'M-26 -8 Q-31 -40 0 -46 Q31 -40 26 -8 Q0 0 -26 -8Z' : 'M-20 -8 Q-24 -40 0 -44 Q24 -40 20 -8 Q0 -2 -20 -8Z', coat);
  const up = good ? 2.5 : 0.9,
    ax = B ? 28 : 22;
  elo(-ax, -28, B ? 8 : 6, 12, coat, up);
  elo(ax, -28, B ? 8 : 6, 12, coat, -up);
  elo(0, -46, 17, 15, '#f6c49a');
  if (!Sm)
    path('M-18 -46 Q-20 -14 0 -10 Q20 -14 18 -46 Q10 -36 0 -38 Q-10 -36 -18 -46Z', good ? '#fff' : B ? '#8b7f8f' : '#e2dcd2');
  path(
    Sm ? 'M-20 -52 Q-8 -78 14 -112 Q14 -70 20 -52 Q0 -60 -20 -52Z' : 'M-21 -52 Q-8 -70 6 -100 Q12 -66 21 -52 Q0 -60 -21 -52Z',
    hat,
  );
  if (K) path('M-23 -54 L-27 -78 L-13 -66 L0 -84 L13 -66 L27 -78 L23 -54 Q0 -62 -23 -54Z', '#ffd34f');
  if (good) {
    g.beginPath();
    g.arc(-7, -46, 3.5, Math.PI, TAU);
    g.moveTo(10.5, -46);
    g.arc(7, -46, 3.5, Math.PI, TAU);
    g.stroke();
    g.beginPath();
    g.arc(0, -33, 5, 0, Math.PI);
    g.stroke();
  } else {
    el(-7, -46, 3, 3.6, INK);
    el(7, -46, 3, 3.6, INK);
    g.beginPath();
    g.moveTo(-14, -55);
    g.lineTo(-3, -50);
    g.moveTo(14, -55);
    g.lineTo(3, -50);
    g.stroke();
    g.beginPath();
    g.arc(0, Sm ? -32 : -25, 5, Math.PI, TAU);
    g.stroke();
  }
  elo(0, -41, B ? 7 : 5, B ? 6 : 4.5, '#f0906e');
  if (o.k == 't' && !good) elo(30, -46, 9, 9, '#fff');
  if (o.k == 'u' && !good && !h) {
    path('M25 -24 L25 -84');
    path('M-42 -78 Q-36 -117 0 -117 Q36 -117 42 -78 Q31 -88 21 -79 Q10 -88 0 -79 Q-10 -88 -21 -79 Q-31 -88 -42 -78Z', '#ffd34f');
    path('M-21 -79 Q-17 -108 0 -117 Q17 -108 21 -79');
  }
}
function witch(o = {}) {
  const G = o.good,
    sk = G ? '#ffd9bd' : '#9ccf6a',
    dr = G ? '#ff7ab8' : '#4b2a7a',
    ht = G ? '#8a5cff' : '#2c1748',
    hr = G ? '#ffb03c' : '#1f1533';
  if (!o.sit) {
    g.lineWidth = 9;
    g.beginPath();
    g.moveTo(-66, -14);
    g.lineTo(56, -24);
    g.stroke();
    g.strokeStyle = '#a56a35';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(-66, -14);
    g.lineTo(56, -24);
    g.stroke();
    g.strokeStyle = INK;
    g.lineWidth = 3;
    path('M52 -34 Q88 -46 98 -34 L92 -24 L99 -14 Q80 -8 54 -15Z', '#e9b44c');
  }
  path('M-28 -4 Q-24 -50 0 -58 Q26 -50 32 -4 Q0 6 -28 -4Z', dr);
  elo(-24, -32, 6, 15, dr, G ? 2.4 : 0.8);
  elo(26, -32, 6, 15, dr, G ? -2.4 : -0.6);
  path('M-26 -88 Q-36 -58 -26 -46 L26 -46 Q36 -58 26 -88Z', hr);
  elo(0, -74, 25, 23, sk);
  if (G) face(0, -76, { d: 10, happy: 1, nose: '#ff8f8f' });
  else {
    el(-9, -78, 4, 4.6, '#fff3a0');
    el(9, -78, 4, 4.6, '#fff3a0');
    el(-8, -77, 2, 2.6, INK);
    el(8, -77, 2, 2.6, INK);
    g.beginPath();
    g.moveTo(-17, -88);
    g.lineTo(-4, -82);
    g.moveTo(17, -88);
    g.lineTo(4, -82);
    g.stroke();
    path('M-3 -76 Q10 -68 4 -64 Q-4 -64 -3 -76Z', '#86bb55');
    if (o.laugh) {
      path('M-13 -64 Q0 -58 13 -64 Q10 -48 0 -47 Q-10 -48 -13 -64Z', '#5a1030');
      path('M-3 -61 L3 -61 L1 -55Z', '#fff', 0);
    } else {
      g.beginPath();
      g.moveTo(-10, -58);
      g.quadraticCurveTo(0, -66, 11, -58);
      g.stroke();
    }
  }
  path('M-22 -92 Q-8 -118 14 -142 Q12 -112 22 -92Z', ht);
  elo(0, -92, 40, 8, ht);
  path('M-20 -98 Q0 -92 20 -98 L18 -106 Q0 -101 -16 -106Z', G ? '#ffe04a' : '#7fd13b');
}
function cone(x, y, s, c, n = 3) {
  at(x, y, s, () => {
    path('M-9 -14 L0 14 L9 -14Z', '#e8ad5b');
    if (n > 0) elo(-6, -19, 8, 8, RB[c % 6]);
    if (n > 1) elo(6, -19, 8, 8, '#fff3dc');
    if (n > 2) elo(0, -28, 8, 8, RB[(c + 4) % 6]);
  });
}
