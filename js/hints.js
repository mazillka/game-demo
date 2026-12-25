// пальчик показує, куди торкнутися, доки дитина не влучить уперше
function finger() {
  let x, y;
  const near = (f) => gn.filter((q) => !q.good && !q.off && f(q)).sort((a, b) => b.t - a.t)[0],
    q = mode == 'play' && !lv && !done ? near((q) => q.t > 0.08) : mode == 'learn' && !found ? near((q) => q.sym == want) : null;
  if (q) {
    const p = pos(q);
    x = p.x;
    y = p.y - 30 * p.s;
  } else if (mode == 'pop' && !popped) {
    const b = pops.find((b) => b.y < H * 0.8);
    if (!b) return;
    x = b.x;
    y = b.y;
  } else return;
  const tap = calm ? 0 : Math.abs(Math.sin(T * 4));
  g.globalAlpha = 1 - tap;
  g.lineWidth = 4 * S;
  g.strokeStyle = '#fff';
  g.beginPath();
  g.arc(x, y, (14 + 16 * tap) * S, 0, TAU);
  g.stroke();
  g.globalAlpha = 1;
  at(x + 4 * S, y + (4 + 12 * tap) * S, S, hand);
}
const hand = () => {
  g.rotate(-0.35);
  g.beginPath();
  g.roundRect(-7, 0, 14, 40, 7);
  g.fillStyle = '#ffe0c7';
  g.fill();
  g.stroke();
  g.beginPath();
  g.roundRect(-7, 24, 36, 30, 12);
  g.fill();
  g.stroke();
  g.fillRect(-5, 20, 10, 14);
};
// рухома підказка у вікні рівня для тих, хто ще не читає; полотно 240×100
const DEMO = ['n', 'gift', 's', 'u', 'b', 'combo', 't', '', 'k', '', 'k', 'w'],
  TAPS = { n: 1, s: 1, u: 2, b: 3, k: 4, w: 4 };
function demoDraw(k, t) {
  const press = (x, y, d) => {
      const q = Math.min(1, Math.abs(d) / 0.3);
      if (q < 0.35) {
        g.strokeStyle = '#ffb800';
        g.lineWidth = 4;
        g.beginPath();
        g.arc(x, y, 12 + q * 30, 0, TAU);
        g.stroke();
      }
      at(x + 3, y + 4 + q * 16, 0.8, hand);
    },
    walk = Math.sin(t * 12) > 0 ? 1 : 0;
  if (k == 'gift') {
    const p = t % 3;
    ['h', 'i', 'r'].forEach((q, i) => {
      if (i == 1 && p > 1.5) {
        if (p < 2.3)
          for (let j = 0; j < 8; j++)
            star(120 + Math.cos(j * 0.785) * (p - 1.4) * 70, 44 + Math.sin(j * 0.785) * (p - 1.4) * 45, 6, RB[j % 6]);
        return;
      }
      at(50 + i * 70, 44 + Math.sin(t * 2 + i) * 4, 1 / S, () => gift(q, 0, 0));
    });
    if (p < 2) press(120, 48, p - 1.5);
    return;
  }
  if (k == 'combo') {
    const p = t % 4.2,
      n = Math.min(5, (p / 0.5) | 0),
      d = p % 0.5;
    for (let i = 0; i < 5; i++) elo(76 + i * 22, 12, 8, 8, i < n ? RB[i] : '#fff');
    if (n && (n < 5 ? d < 0.2 : p < 3.4)) {
      g.lineCap = 'round';
      g.lineWidth = n < 5 ? 2.5 : 8;
      RB.forEach((c, i) => {
        g.strokeStyle = c;
        g.beginPath();
        g.moveTo(48, 58);
        g.lineTo(178, 62 + (i - 2.5) * g.lineWidth);
        g.stroke();
      });
    }
    drawCat(40, 98, 0.42, 1);
    at(184, 96, 0.6, () => gnome(n < 5 ? { k: 'n', fr: walk } : { k: 'n', good: 1, c: 1 }));
    return;
  }
  if (k == 't') {
    const p = t % 2.6,
      q = Math.min(1, p / 1.2),
      x = 66 + q * 104,
      y = 46 + q * 30 - Math.sin(q * Math.PI) * 26;
    at(50, 96, 0.66, () => gnome({ k: 't', fr: 0 }));
    if (p < 1.2) elo(x, y, 8 + q * 6, 8 + q * 6, '#fff');
    else if (p < 1.7)
      for (let j = 0; j < 7; j++)
        el(170 + Math.cos(j * 0.9) * (p - 1.1) * 50, 76 + Math.sin(j * 0.9) * (p - 1.1) * 32, 4, 4, '#8fd3ff');
    if (p < 1.8) press(170, 74, p - 1.2);
    return;
  }
  const N = TAPS[k],
    p = t % (1.7 + N * 0.7),
    n = Math.max(0, Math.min(N, Math.floor((p - 0.9) / 0.7) + 1)),
    good = n >= N,
    near = 0.9 + Math.min(N - 1, Math.max(0, Math.round((p - 0.9) / 0.7))) * 0.7,
    x =
      k == 'k' || k == 'w'
        ? 120
        : good
          ? 120 + (p - near) * (k == 's' ? 120 : 70)
          : Math.min(120, 30 + p * 100 * (k == 's' ? 1.6 : 1)),
    h = good ? Math.abs(Math.sin(p * 9)) * 8 : 0;
  if (k == 'w') at(120, 98, 0.55, () => witch(good ? { good: 1 } : {}));
  else
    at(x, 96 - h, k == 's' ? 0.5 : k == 'b' || k == 'k' ? 0.78 : 0.64, () =>
      gnome(good ? { k: 'n', good: 1, c: 1 } : { k, h: k == 'k' ? n >> 1 : n, fr: walk }),
    );
  if ((k == 'k' || k == 'w') && !good) {
    g.fillStyle = INK;
    g.fillRect(170, 20, 54, 12);
    g.fillStyle = '#ff4d5e';
    g.fillRect(172, 22, 50 * (1 - n / N), 8);
  }
  if (p < near + 0.35) press(122, 46, p - near);
}
function demoFrame(t = calm ? 0.9 : T) {
  if (!demo || $('box').hidden) return;
  const old = g;
  g = $('demo').getContext('2d');
  g.setTransform(2, 0, 0, 2, 0, 0);
  g.clearRect(0, 0, 240, 100);
  g.lineWidth = 3;
  g.strokeStyle = INK;
  g.lineJoin = g.lineCap = 'round';
  demo(t);
  g = old;
}
const balloon = (b) =>
  spr('bal' + b.c, [-32, -40, 64, 100], b.x + Math.sin(b.a * 2) * 6 * S, b.y, S, () => {
    path('M0 32 Q-7 42 0 50 Q6 56 0 60');
    path('M-5 34 L0 28 L5 34Z', RB[b.c]);
    elo(0, 0, 25, 30, RB[b.c]);
    el(-9, -11, 5, 8, '#fff9', 0.5);
  });
