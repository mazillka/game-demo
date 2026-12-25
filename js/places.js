/* ---------- місця ---------- */
const bg = document.createElement('canvas');
function rnd(s) {
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function rainbowArc(x, y, r, w, a) {
  g.save();
  g.globalAlpha = a;
  g.lineWidth = w + 1;
  RB.forEach((c, i) => {
    g.strokeStyle = c;
    g.beginPath();
    g.arc(x, y, r - i * w, Math.PI, TAU);
    g.stroke();
  });
  g.restore();
}
const grad = (y0, y1, a, b) => {
  const q = g.createLinearGradient(0, y0, 0, y1);
  q.addColorStop(0, a);
  q.addColorStop(1, b);
  return q;
};
const hill = (y, a, c, ph, n = 2) => {
  g.fillStyle = c;
  g.beginPath();
  g.moveTo(0, H);
  for (let x = 0; x <= W + 20; x += 16) g.lineTo(x, y - Math.sin((x / W) * n * Math.PI + ph) * a);
  g.lineTo(W + 20, H);
  g.fill();
};
let spots = [],
  toys = []; // spots: що на тлі можна поторкати; toys: що від дотику зараз відбувається
const spot = (k, x, y, r) => spots.push({ k, x, y, r });
const cloud = (x, y, s, c = '#ffffffd9') => {
  spot('cloud', x, y - 10 * s, 46 * s);
  el(x, y, 46 * s, 17 * s, c);
  el(x - 16 * s, y - 13 * s, 20 * s, 18 * s, c);
  el(x + 14 * s, y - 17 * s, 25 * s, 22 * s, c);
};
const pine = (x, y, s, c, d) => {
  spot('tree', x, y - 70 * s, 42 * s);
  g.fillStyle = '#5b3a29';
  g.fillRect(x - 6 * s, y - 24 * s, 12 * s, 24 * s);
  for (let i = 0; i < 3; i++) {
    const b = y - 18 * s - i * 34 * s,
      w = (48 - i * 11) * s;
    poly(
      [
        [x - w, b],
        [x, b - 62 * s],
        [x + w, b],
      ],
      c,
    );
    poly(
      [
        [x + w * 0.1, b],
        [x, b - 62 * s],
        [x + w, b],
      ],
      d,
    );
  }
};
const oak = (x, y, s, c, d) => {
  spot('tree', x, y - 90 * s, 50 * s);
  g.fillStyle = '#6b4430';
  g.fillRect(x - 8 * s, y - 70 * s, 16 * s, 70 * s);
  el(x, y - 96 * s, 46 * s, 40 * s, d);
  el(x - 22 * s, y - 84 * s, 30 * s, 28 * s, c);
  el(x + 6 * s, y - 112 * s, 34 * s, 30 * s, c);
};
const PL = {
  bear: { sky: ['#5fb7c9', '#d9f3d6'], gr: ['#5fae57', '#2f7a45'], far: '#8cc9a0', mid: '#4f9a63' },
  hare: { sky: ['#58b8ff', '#e4f7ff'], gr: ['#9bdc5a', '#53b04c'], far: '#a9dfc0', mid: '#7fcf6a' },
  dog: { sky: ['#6cc3f5', '#fff3cf'], gr: ['#e9cf6b', '#b9a03e'], far: '#b8d98a', mid: '#94c45a' },
  fox: { sky: ['#f7a65a', '#ffeac2'], gr: ['#dd9443', '#a85a2c'], far: '#e8b073', mid: '#c8743a' },
  hog: { sky: ['#74c9f0', '#fdf3cf'], gr: ['#a4d65e', '#5da342'], far: '#b5dd9a', mid: '#86c25f' },
  owl: { sky: ['#16244f', '#4a6fa5'], gr: ['#2f6b5c', '#173f42'], far: '#35608a', mid: '#24506b' },
  pen: { sky: ['#1d3a7a', '#a8e0ee'], gr: ['#f2fbff', '#a9d8ec'], far: '#cdeaf5', mid: '#e6f6fc' },
  tiger: { sky: ['#3fb8a0', '#dff5b0'], gr: ['#4fa844', '#226b36'], far: '#6cc48a', mid: '#3c9a5a' },
  roo: { sky: ['#ff9e6b', '#ffe3a1'], gr: ['#e2773d', '#b04a28'], far: '#d9825a', mid: '#c45f38' },
  ele: { sky: ['#ffbf57', '#fff1cf'], gr: ['#e2bb55', '#a97c2e'], far: '#d8bd7c', mid: '#c8a24e' },
  frog: { sky: ['#79c6b6', '#eaf7d2'], gr: ['#69a662', '#2d6350'], far: '#94c7a6', mid: '#5f9f76' },
  witch: { sky: ['#2b1b5e', '#a0528f'], gr: ['#5d4a86', '#33265c'], far: '#6a3f86', mid: '#4a2f74' },
  picnic: { sky: ['#4fb4ff', '#ffe9f3'], gr: ['#96db5c', '#4fae4d'], far: '#a9dfc0', mid: '#7fcf6a' },
};
function scene(k, b = bg, w = cv.width, h = cv.height) {
  spots = [];
  toys = [];
  b.width = w;
  b.height = h;
  const old = g;
  g = b.getContext('2d');
  g.scale(DPR, DPR);
  const p = PL[k],
    r = rnd(7 + k.length * 31 + k.charCodeAt(1)),
    n = Math.ceil(W / S / 60);
  g.fillStyle = grad(0, HOR, ...p.sky);
  g.fillRect(0, 0, W, H);
  if (k == 'witch') {
    spot('sun', W * 0.82, HOR * 0.42, 34 * S);
    el(W * 0.82, HOR * 0.42, 34 * S, 34 * S, '#ffeec2');
    el(W * 0.82 + 12 * S, HOR * 0.42 - 7 * S, 28 * S, 28 * S, '#53307a');
    for (let i = 0; i < 50; i++) el(r() * W, r() * HOR, 1.4 * S, 1.4 * S, '#fff8');
  } else if (k == 'owl' || k == 'pen') {
    for (let i = 0; i < 60; i++) el(r() * W, r() * HOR * 0.8, 1.3 * S, 1.3 * S, '#fffb');
    if (k == 'owl') {
      spot('sun', W * 0.84, HOR * 0.4, 36 * S);
      el(W * 0.84, HOR * 0.4, 36 * S, 36 * S, '#fff3c4');
      el(W * 0.84 - 10 * S, HOR * 0.4 - 6 * S, 7 * S, 7 * S, '#ecdca0');
      el(W * 0.84 + 12 * S, HOR * 0.4 + 10 * S, 5 * S, 5 * S, '#ecdca0');
    } else
      for (const [c, a, h] of [
        ['#6cf0b0', 0.5, 0.3],
        ['#7ad7ff', 0.4, 0.42],
        ['#c48cff', 0.35, 0.2],
      ]) {
        g.globalAlpha = a;
        g.fillStyle = grad(HOR * (h - 0.1), HOR * (h + 0.4), c, c + '00');
        g.beginPath();
        for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, HOR * h + Math.sin((x / W) * 7 + h * 20) * 16 * S);
        for (let x = W + 20; x >= 0; x -= 20) g.lineTo(x, HOR * (h + 0.4) + Math.sin((x / W) * 7 + h * 20) * 16 * S);
        g.fill();
        g.globalAlpha = 1;
      }
  } else if (k == 'roo') {
    spot('sun', W * 0.8, HOR * 0.6, 40 * S);
    el(W * 0.8, HOR * 0.6, 40 * S, 40 * S, '#fff2b8');
  } else {
    spot('sun', W * 0.86, HOR * 0.36, 30 * S);
    el(W * 0.86, HOR * 0.36, 30 * S, 30 * S, '#fff2a8');
    for (let i = 0; i < 4; i++) cloud(W * (0.08 + i * 0.27), HOR * (0.3 + r() * 0.35), S * (0.6 + r() * 0.5));
  }
  if (k == 'picnic' || k == 'hare')
    rainbowArc(W * 0.5, HOR * 1.12, Math.min(W * 0.46, HOR * 0.98), k == 'picnic' ? 9 * S : 5 * S, k == 'picnic' ? 0.85 : 0.4);
  if (k == 'ele') {
    const x = W * 0.3,
      y = HOR + 4 * S;
    poly(
      [
        [x - 150 * S, y],
        [x - 34 * S, y - 104 * S],
        [x + 34 * S, y - 104 * S],
        [x + 150 * S, y],
      ],
      '#b99a8a',
    );
    poly(
      [
        [x - 54 * S, y - 86 * S],
        [x - 34 * S, y - 104 * S],
        [x + 34 * S, y - 104 * S],
        [x + 54 * S, y - 86 * S],
        [x + 28 * S, y - 78 * S],
        [x + 8 * S, y - 90 * S],
        [x - 18 * S, y - 76 * S],
      ],
      '#fff',
    );
  }
  hill(HOR - 10 * S, 22 * S, p.far, 1, 2.4);
  hill(HOR + 2 * S, 12 * S, p.mid, 3, 3);
  const edge = (f) => {
    for (let i = 0; i <= n; i++) {
      const x = (i / n) * W + (r() - 0.5) * 30 * S;
      if (Math.abs(x - W / 2) > 90 * S) f(x, HOR + 8 * S + r() * 14 * S, S * (0.7 + r() * 0.45), i);
    }
  };
  if (k == 'bear') edge((x, y, s) => pine(x, y, s * 1.15, '#3d8a58', '#2c6f48'));
  if (k == 'fox')
    edge((x, y, s, i) => oak(x, y, s, ['#f2762e', '#e2402f', '#f7b32f'][i % 3], ['#cf5a20', '#b72f28', '#d8901f'][i % 3]));
  if (k == 'owl')
    edge((x, y, s, i) => (i % 2 ? pine(x, y, s * 1.2, '#1f5a55', '#163f45') : oak(x, y, s * 1.1, '#2b6a5c', '#1d4c4c')));
  if (k == 'hog')
    edge((x, y, s) => {
      oak(x, y, s, '#7cc75a', '#58a545');
      for (const [a, b] of [
        [-28, -88],
        [-8, -112],
        [18, -120],
        [24, -94],
        [-6, -84],
      ])
        el(x + a * s, y + b * s, 6.5 * s, 6.5 * s, '#e8323f');
    });
  if (k == 'pen')
    edge((x, y, s, i) => {
      const h = (46 + (i % 3) * 26) * s;
      spot('ice', x, y - h * 0.5, 44 * s);
      poly(
        [
          [x - 46 * s, y],
          [x - 26 * s, y - h * 0.7],
          [x - 4 * s, y - h],
          [x + 24 * s, y - h * 0.6],
          [x + 48 * s, y],
        ],
        '#d3eefa',
      );
      poly(
        [
          [x - 4 * s, y - h],
          [x + 24 * s, y - h * 0.6],
          [x + 48 * s, y],
          [x + 6 * s, y],
        ],
        '#9fd0e8',
      );
    });
  if (k == 'tiger') {
    edge((x, y, s, i) => {
      const h = (96 + (i % 2) * 26) * s;
      spot('tree', x, y - h, 50 * s);
      g.strokeStyle = '#7a5532';
      g.lineWidth = 10 * s;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 12 * s, y - h * 0.5, x, y - h);
      g.stroke();
      for (let a = 0; a < 7; a++) {
        const t = Math.PI + (a * Math.PI) / 6;
        g.strokeStyle = a % 2 ? '#2f8f45' : '#1f7239';
        g.lineWidth = 11 * s;
        g.beginPath();
        g.moveTo(x, y - h);
        g.quadraticCurveTo(
          x + Math.cos(t) * 34 * s,
          y - h + Math.sin(t) * 34 * s - 8 * s,
          x + Math.cos(t) * 58 * s,
          y - h + Math.sin(t) * 22 * s + 20 * s,
        );
        g.stroke();
      }
    });
    for (let i = 0; i < n * 0.7; i++) {
      const x = r() * W,
        l = HOR * (0.18 + r() * 0.28);
      if (Math.abs(x - W / 2) < 70 * S) continue;
      g.strokeStyle = '#2c7d3c';
      g.lineWidth = 3.5 * S;
      g.beginPath();
      g.moveTo(x, 0);
      g.quadraticCurveTo(x + 9 * S, l / 2, x, l);
      g.stroke();
      for (let y = 14 * S; y < l; y += 17 * S) el(x + (y % 2 ? 7 : -7) * S, y, 8 * S, 4 * S, '#3f9d4a', 0.5);
    }
  }
  if (k == 'hare' || k == 'picnic') edge((x, y, s, i) => (i % 3 ? 0 : oak(x, y, s * 0.85, '#6cc763', '#4aa552')));
  if (k == 'dog') {
    const bx = Math.max(W * 0.17, 72 * S),
      y = HOR + 16 * S,
      s = S * 1.05;
    poly(
      [
        [bx - 56 * s, y],
        [bx - 56 * s, y - 62 * s],
        [bx - 34 * s, y - 94 * s],
        [bx, y - 108 * s],
        [bx + 34 * s, y - 94 * s],
        [bx + 56 * s, y - 62 * s],
        [bx + 56 * s, y],
      ],
      '#d6403a',
    );
    poly(
      [
        [bx - 64 * s, y - 58 * s],
        [bx - 37 * s, y - 99 * s],
        [bx, y - 115 * s],
        [bx + 37 * s, y - 99 * s],
        [bx + 64 * s, y - 58 * s],
        [bx + 54 * s, y - 58 * s],
        [bx + 31 * s, y - 90 * s],
        [bx, y - 104 * s],
        [bx - 31 * s, y - 90 * s],
        [bx - 54 * s, y - 58 * s],
      ],
      '#6d2a2a',
    );
    g.fillStyle = '#fff3dc';
    g.fillRect(bx - 24 * s, y - 48 * s, 48 * s, 48 * s);
    g.strokeStyle = '#d6403a';
    g.lineWidth = 5 * s;
    g.strokeRect(bx - 20 * s, y - 44 * s, 40 * s, 44 * s);
    g.beginPath();
    g.moveTo(bx - 20 * s, y - 44 * s);
    g.lineTo(bx + 20 * s, y);
    g.moveTo(bx + 20 * s, y - 44 * s);
    g.lineTo(bx - 20 * s, y);
    g.stroke();
    for (const [hx, hs] of [
      [W * 0.82, 1],
      [W * 0.93, 0.8],
    ]) {
      el(hx, y - 18 * s * hs, 28 * s * hs, 22 * s * hs, '#d99a2b');
      el(hx, y - 18 * s * hs, 19 * s * hs, 15 * s * hs, '#f0bd4f');
      el(hx, y - 18 * s * hs, 9 * s * hs, 7 * s * hs, '#d99a2b');
    }
    g.strokeStyle = '#fff3dc';
    g.lineWidth = 5 * S;
    g.beginPath();
    for (let x = bx + 80 * S; x < W; x += 30 * S) {
      g.moveTo(x, HOR + 22 * S);
      g.lineTo(x, HOR - 6 * S);
    }
    g.moveTo(bx + 66 * S, HOR + 2 * S);
    g.lineTo(W, HOR + 2 * S);
    g.moveTo(bx + 66 * S, HOR + 13 * S);
    g.lineTo(W, HOR + 13 * S);
    g.stroke();
  }
  if (k == 'ele')
    edge((x, y, s, i) => {
      if (i % 2) return;
      spot('tree', x, y - 86 * s, 54 * s);
      g.strokeStyle = '#6e4a2c';
      g.lineWidth = 8 * s;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y + 6 * s);
      g.lineTo(x + 3 * s, y - 46 * s);
      g.lineTo(x - 26 * s, y - 78 * s);
      g.moveTo(x + 3 * s, y - 46 * s);
      g.lineTo(x + 30 * s, y - 80 * s);
      g.stroke();
      el(x, y - 88 * s, 62 * s, 15 * s, '#6f9436');
      el(x + 12 * s, y - 98 * s, 40 * s, 11 * s, '#86ad45');
    });
  if (k == 'frog')
    edge((x, y, s, i) => {
      for (let j = -2; j < 3; j++) {
        const a = x + j * 13 * s,
          h = (58 + ((i * 7 + j * j * 11) % 30)) * s;
        g.strokeStyle = '#3b7f45';
        g.lineWidth = 3.5 * s;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(a, y + 8 * s);
        g.quadraticCurveTo(a + j * 2 * s, y - h * 0.5, a + j * 5 * s, y - h);
        g.stroke();
        el(a + j * 5 * s, y - h + 6 * s, 4.5 * s, 13 * s, '#7a4a2a', j * 0.08);
      }
    });
  if (k == 'roo') {
    const x = W * 0.24,
      y = HOR + 6 * S;
    path2(
      `M${x - 120 * S} ${y} Q${x - 105 * S} ${y - 58 * S} ${x - 60 * S} ${y - 60 * S} L${x + 50 * S} ${y - 64 * S} Q${x + 92 * S} ${y - 56 * S} ${x + 110 * S} ${y}Z`,
      '#b5402c',
    );
    path2(
      `M${x + 10 * S} ${y} Q${x + 30 * S} ${y - 40 * S} ${x + 50 * S} ${y - 64 * S} Q${x + 92 * S} ${y - 56 * S} ${x + 110 * S} ${y}Z`,
      '#93301f',
    );
    for (const [tx, s] of [
      [W * 0.88, S * 1.1],
      [W * 0.72, S * 0.7],
    ]) {
      spot('tree', tx, y - 84 * s, 46 * s);
      g.strokeStyle = '#6e4632';
      g.lineWidth = 9 * s;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(tx, y + 12 * s);
      g.quadraticCurveTo(tx - 6 * s, y - 40 * s, tx + 4 * s, y - 74 * s);
      g.moveTo(tx, y - 40 * s);
      g.lineTo(tx - 30 * s, y - 76 * s);
      g.stroke();
      el(tx + 6 * s, y - 90 * s, 44 * s, 16 * s, '#7f9a45');
      el(tx - 32 * s, y - 84 * s, 30 * s, 12 * s, '#93ae52');
    }
  }
  if (k == 'witch') {
    const x = W * 0.5,
      y = HOR + 12 * S,
      s = S * 1.15,
      c = '#251447',
      tw = (dx, w, h) => {
        g.fillStyle = c;
        g.fillRect(x + dx * s - w * s, y - h * s, w * 2 * s, h * s);
        poly(
          [
            [x + (dx - w - 7) * s, y - h * s],
            [x + dx * s, y - (h + 48) * s],
            [x + (dx + w + 7) * s, y - h * s],
          ],
          '#7a2b6d',
        );
        el(x + dx * s, y - (h - 20) * s, 5 * s, 9 * s, '#ffd34f');
      };
    g.fillStyle = c;
    g.fillRect(x - 84 * s, y - 58 * s, 168 * s, 58 * s);
    tw(-84, 17, 92);
    tw(84, 17, 92);
    tw(0, 24, 122);
    el(x, y, 20 * s, 34 * s, '#7a2b6d');
    edge((x, y, s, i) => {
      if (Math.abs(x - W / 2) < 150 * S) return;
      g.strokeStyle = '#22113f';
      g.lineCap = 'round';
      g.lineWidth = 8 * s;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x, y - 60 * s);
      g.lineTo(x - 22 * s, y - 92 * s);
      g.moveTo(x, y - 52 * s);
      g.lineTo(x + 24 * s, y - 86 * s);
      g.stroke();
    });
  }
  const gy = HOR + 14 * S;
  g.fillStyle = grad(gy, H, ...p.gr);
  g.beginPath();
  g.moveTo(0, H);
  g.lineTo(0, gy);
  g.quadraticCurveTo(W / 2, gy - 16 * S, W, gy);
  g.lineTo(W, H);
  g.fill();
  // стежка
  g.globalAlpha = 0.28;
  poly(
    [
      [W / 2 - 34 * S, gy],
      [W / 2 + 34 * S, gy],
      [W / 2 + 150 * S, H],
      [W / 2 - 150 * S, H],
    ],
    '#fff3cf',
  );
  g.globalAlpha = 1;
  if (k == 'frog')
    for (let i = 0; i < Math.max(4, n); i++) {
      const t = ((i % 4) + 0.6) / 4.6,
        x = W / 2 + (i % 2 ? 1 : -1) * (125 + r() * 60 + (i >> 2) * 150) * S,
        y = gy + 30 * S + t * (H - gy) * 0.8,
        s = S * (0.6 + t * 0.6);
      el(x, y, 74 * s, 20 * s, '#3f8f9a');
      el(x, y - 2 * s, 68 * s, 17 * s, '#63b9c2');
      for (const [a, b] of [
        [-34, -3],
        [8, 5],
        [38, -4],
      ])
        el(x + a * s, y + b * s, 15 * s, 5.5 * s, '#4fa04a');
      for (let a = 0; a < 5; a++)
        el(x + (8 + Math.cos(a * 1.257) * 5) * s, y + (1 + Math.sin(a * 1.257) * 3) * s, 4 * s, 3.5 * s, '#ff9cc4');
      el(x + 8 * s, y + 1 * s, 2.8 * s, 2.4 * s, '#ffe04a');
    }
  for (let i = 0; i < n * 9; i++) {
    const t = r(),
      y = gy + 18 * S + t * (H - gy),
      x = r() * W,
      s = S * (0.4 + t * 0.8);
    if (k == 'hare' || k == 'picnic') {
      for (let a = 0; a < 5; a++)
        el(
          x + Math.cos(a * 1.257) * 5 * s,
          y + Math.sin(a * 1.257) * 5 * s,
          4 * s,
          4 * s,
          ['#ff7fb0', '#fff', '#ffe04a', '#b48cff'][i % 4],
        );
      el(x, y, 3 * s, 3 * s, '#ffb03c');
    } else if (k == 'fox') el(x, y, 7 * s, 3.5 * s, ['#ffc24a', '#e2402f', '#ffe08a'][i % 3], r() * 3);
    else if (k == 'roo') {
      if (i % 2) el(x, y, 9 * s, 4 * s, '#8f3a20');
      else {
        g.strokeStyle = '#d6b254';
        g.lineWidth = 2.4 * s;
        g.beginPath();
        for (const q of [-6, 0, 6]) {
          g.moveTo(x, y);
          g.lineTo(x + q * s, y - 13 * s);
        }
        g.stroke();
      }
    } else {
      g.strokeStyle = {
        bear: '#2a6d3d',
        dog: '#9c8430',
        witch: '#7a63ab',
        hog: '#4d9136',
        owl: '#4d9482',
        tiger: '#1d5e30',
        pen: '#ffffff',
        ele: '#94702a',
        frog: '#2c7a52',
      }[k];
      g.lineWidth = 2.6 * s;
      g.lineCap = 'round';
      g.beginPath();
      for (const q of [-6, 0, 6]) {
        g.moveTo(x, y);
        g.lineTo(x + q * s, y - 12 * s);
      }
      g.stroke();
      if ((k == 'bear' || k == 'hog') && i % 6 == 0) {
        g.fillStyle = '#fff0d8';
        g.fillRect(x + 10 * s, y - 9 * s, 6 * s, 9 * s);
        el(x + 13 * s, y - 10 * s, 10 * s, 7 * s, '#e2403a');
      }
    }
  }
  if (now == 'easter' && k != 'pen')
    for (let i = 0; i < 9; i++) {
      const t = 0.1 + r() * 0.8,
        y = gy + 18 * S + t * (H - gy),
        c = i % 3;
      at(
        ((i + 0.2 + r() * 0.6) / 9) * W,
        y,
        S * (0.85 + t * 0.6),
        () => {
          path(
            'M0 -16 C7 -16 11 -4 11 3 C11 9 6 13 0 13 C-6 13 -11 9 -11 3 C-11 -4 -7 -16 0 -16Z',
            ['#ff6f91', '#ffd23f', '#4aa8ff'][c],
          );
          g.save();
          g.lineWidth = 2.4;
          g.strokeStyle = '#fff';
          path('M-10 1 L-5 -4 L0 1 L5 -4 L10 1 M-9 7 L9 7');
          g.restore();
        },
        (r() - 0.5) * 0.6,
      );
    }
  g = old;
}
function path2(d, f) {
  g.fillStyle = f;
  g.fill(new Path2D(d));
}
