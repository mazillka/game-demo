/* Гараж Гайки: дорога, якою їде машинка, і все, що на ній трапляється */
/* ---------- пригоди безкінечної дороги: бризки, друзі, мости й тунелі; чіпати їх не треба, і заважати вони не можуть ---------- */
const SIGHTS = [
    ['puddle', 80],
    ['friend', 60],
    ['bridge', 380],
    ['puddle', 80],
    ['friend', 60],
    ['tunnel', 520],
  ],
  FRIENDS = ['hare', 'bear', 'fox', 'sheep', 'lion', 'mouse', 'elephant', 'raccoon'];
function along() {
  const last = sights.at(-1),
    end = last ? last.x + last.half : road + 300;
  if (end < road + 1500) {
    const [k, half] = SIGHTS[met % SIGHTS.length];
    sights.push({ k, half, x: end + 380 + half, who: FRIENDS[((met / 3) | 0) % FRIENDS.length], on: false });
    met++;
  }
  sights = sights.filter((s) => s.x + s.half > road - 1400);
  for (const s of sights) {
    if (s.on || Math.abs(s.x - road) > s.half + (s.k == 'friend' ? 200 : 60)) continue;
    if (s.k == 'puddle' && lift() > 30) continue; // перестрибнули
    s.on = true;
    const x = driveX() + (s.x - road) * Z;
    if (s.k == 'puddle') {
      tone(900, 0.25, 'sine', 0.06, 200);
      burst(x, groundY(), 26, ['#8fd0ff', '#d4ecff', '#6fb6ff']);
    }
    if (s.k == 'friend') {
      // друг махає, машинка вітається: бі-біп!
      for (const w of [0, 220]) setTimeout(() => mode == 'drive' && tone(440, 0.13, 'square', 0.03), w);
      burst(x, groundY() - 190 * Z, 8, ['#ff6f91', AMBER]);
    }
    if (s.k == 'bridge') tone(150, 0.5, 'triangle', 0.08, 110);
    if (s.k == 'tunnel') tune([392, 330, 392], 0.12);
  }
}
const seen = (k) => sights.filter((s) => s.k == k && Math.abs(driveX() + (s.x - road) * Z - W / 2) < W / 2 + (s.half + 90) * Z);
// те, що за дорогою
function farSights(y) {
  const x = driveX();
  for (const s of seen('bridge'))
    at(x + (s.x - road) * Z, y, Z, () => {
      const h = (H - y) / Z + 20;
      P(`M-400 -28 L400 -28 L350 ${h} L-350 ${h}Z`, '#6fb6ff');
      for (let i = 0; i < 9; i++) {
        const d = calm ? 0 : Math.sin(T * 2 + i) * 10;
        P(`M${-300 + ((i * 173) % 560) + d} ${70 + ((i * 47) % 150)} q14 -10 28 0 t28 0`, null, '#d4ecff', 5);
      }
      for (const p of [-250, 0, 250]) P(`M${p} 40 L${p} ${h}`, null, '#a8937c', 30);
    });
  for (const s of seen('tunnel'))
    at(x + (s.x - road) * Z, y, Z, () => {
      const top = -Math.min(384, y / Z - 24); // лампи видно й на низькому екрані
      P('M-640 -10 Q-600 -420 -380 -470 Q0 -640 380 -470 Q600 -420 640 -10Z', '#8d7a6b');
      P('M-520 0 L-520 -250 Q-520 -400 -360 -400 L360 -400 Q520 -400 520 -250 L520 0Z', '#4a4058');
      for (let i = -2; i <= 2; i++) (E(i * 200, top + 6, 70, 44, '#ffd23f22'), E(i * 200, top, 22, 12, '#ffe9a8'));
    });
  for (const s of seen('friend')) {
    const hi = s.on && !calm;
    at(x + (s.x - road) * Z, y - (14 + (hi ? Math.abs(Math.sin(T * 7)) * 26 : 0)) * Z, Z * 0.55, () =>
      beast(s.who, hi ? 1 : 0, true),
    );
  }
}
// те, що на дорозі
function nearSights(y) {
  const x = driveX();
  for (const s of seen('puddle'))
    at(x + (s.x - road) * Z, y + 14 * Z, Z, () => (E(0, 0, 84, 15, '#6fb6ff'), E(-20, -4, 34, 5, '#d4ecff')));
  for (const s of seen('bridge'))
    at(x + (s.x - road) * Z, y, Z, () => {
      P('M-400 -58 L400 -58', null, '#b8643c', 10);
      for (let i = -4; i <= 4; i++) P(`M${i * 100} -62 L${i * 100} -16`, null, '#b8643c', 10);
    });
}
// місця на дорозі; dots це зорі або сніжинки, а де їх нема, вони кольору неба
const PLACES = [
  {
    sky: '#bfe6e0',
    sun: '#ffdf7d',
    cloud: '#eefaf6',
    far: '#9fd3a4',
    near: '#86c792',
    grass: '#5fb56a',
    dots: '#bfe6e0',
    text: ['Знову ранок!', 'It’s morning again!'],
  },
  {
    sky: '#ffc9a3',
    sun: '#ff8a5c',
    cloud: '#ffe6d2',
    far: '#d9a08c',
    near: '#b98a7c',
    grass: '#7fa765',
    dots: '#ffc9a3',
    text: ['Сонечко сідає, уже вечір!', 'The sun is setting, it’s evening!'],
  },
  {
    sky: '#33407a',
    sun: '#fff3c4',
    cloud: '#4a5896',
    far: '#3f6b78',
    near: '#37605f',
    grass: '#3d7a57',
    dots: '#fff3c4',
    text: ['Засяяли зірки!', 'The stars are out!'],
  },
  {
    sky: '#cfe4f7',
    sun: '#fff1b8',
    cloud: '#ffffff',
    far: '#dcebf8',
    near: '#c3daee',
    grass: '#f2f8fd',
    dots: '#ffffff',
    text: ['Ого, скільки снігу!', 'Wow, so much snow!'],
  },
];
const hex = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
// колір k між двома місцями, поки одне переходить в інше
const hue = (k) => {
  const a = PLACES[(shade | 0) % PLACES.length][k],
    b = PLACES[((shade | 0) + 1) % PLACES.length][k],
    t = shade % 1;
  return t ? `rgb(${[0, 1, 2].map((i) => Math.round(hex(a, i) + (hex(b, i) - hex(a, i)) * t))})` : a;
};
function meadow(y, move) {
  g.fillStyle = hue('sky');
  g.fillRect(0, 0, W, H);
  E(W * 0.78, y * 0.3, C * 0.9, C * 0.9, hue('sun'));
  if (shade) for (let i = 0; i < 24; i++) E((i * 0.381 * W) % W, (i * 0.217 * y) % (y * 0.75), 3 * U, 3 * U, hue('dots'));
  for (let i = 0; i < 4; i++) {
    const w = W + 260,
      x = ((((i * w) / 4 - move * 0.12) % w) + w) % w;
    for (const [a, b, r] of [
      [-0.7, 0.1, 0.4],
      [0, -0.1, 0.6],
      [0.7, 0.1, 0.42],
    ])
      E(x - 130 + a * C, y * (0.2 + (i % 2) * 0.18) + b * C, r * C * 1.3, r * C * 0.8, hue('cloud'));
  }
  for (const [c, k, h, n] of [
    [hue('far'), 0.25, 2.2, 3],
    [hue('near'), 0.45, 1.4, 4],
  ])
    for (let i = 0; i <= n + 1; i++) {
      const w = (W * (n + 2)) / n,
        x = ((((i * W) / n - move * k) % w) + w) % w;
      E(x - W / n, y, W / n, C * h, c);
    }
  g.fillStyle = hue('grass');
  g.fillRect(0, y - 6, W, H);
}
function driveDraw() {
  const L = CARS[lv],
    y = groundY(),
    x = driveX(),
    m = road * Z;
  meadow(y - 24 * Z, m);
  for (let i = 0; i < 8; i++) {
    const w = W + 160,
      q = ((((i * w) / 8 - m) % w) + w) % w;
    at(q - 80, y + (90 + (i % 3) * 40) * Z, Z, () => {
      for (let j = 0; j < 5; j++)
        E(Math.cos((j * TAU) / 5) * 9, Math.sin((j * TAU) / 5) * 9, 7, 7, ['#ff7fa8', AMBER, '#fff8ea'][i % 3]);
      E(0, 0, 5, 5, '#f0a91b');
    });
  }
  farSights(y);
  g.fillStyle = '#8a8fa3';
  g.fillRect(0, y - 16 * Z, W, 62 * Z);
  g.fillStyle = '#fff8ea';
  for (let i = -1; i < W / (90 * Z) + 1; i++) g.fillRect(i * 90 * Z - (m % (90 * Z)), y + 12 * Z, 46 * Z, 7 * Z);
  nearSights(y);
  for (const a of apples) at(x + (a.x - road) * Z, y - (290 + (calm ? 0 : Math.sin(T * 3 + a.x) * 6)) * Z, Z * 1.5, apple);
  const bump = calm || up ? 0 : Math.abs(Math.sin(road / 34)) * 4;
  E(x, y + 2 * Z, (170 - lift() * 0.4) * Z, 10 * Z, '#0002');
  at(
    x,
    y - (lift() + bump) * Z,
    Z,
    () => {
      car(L, color, () => true, road);
      if (L.who != 'nutty') at(...L.sits, 1.05, WHO[L.who]);
    },
    up && !calm ? -0.08 + hop * 0.16 : 0,
  );
  if (mode == 'joy') {
    const p = Math.min(1, tm / 1.2);
    at(W + 80 - p * (W * 0.2 + 80), y - 8 * Z, Z * 1.25, () => nutty(calm ? 0 : Math.sin(T * 10) * 0.3), 0, -1);
  }
  const d = 40 * U;
  if (free) {
    E(W / 2, 34 * U, 58 * U, 24 * U, '#fff8ea');
    at(W / 2 - 24 * U, 38 * U, 0.8 * U, apple);
    g.fillStyle = INK;
    g.font = `800 ${26 * U}px 'Shantell Sans', sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(eaten, W / 2 + 18 * U, 36 * U);
  }
  for (let i = 0; i < (free ? 0 : NEED); i++) {
    const X = W / 2 + (i - (NEED - 1) / 2) * d;
    E(X, 34 * U, 18 * U, 18 * U, i < eaten ? '#fff8ea' : '#fff8ea88');
    g.globalAlpha = i < eaten ? 1 : 0.35;
    at(X, 36 * U, 0.62 * U, apple);
    g.globalAlpha = 1;
  }
  if (mode == 'drive' && idle > 2.5)
    at(x + 30 * Z, y + (70 - (calm ? 0 : Math.abs(Math.sin(T * 4)) * 24)) * Z, Math.max(0.7, Z), hand);
}
