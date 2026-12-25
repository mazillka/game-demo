/* ---------- історія на початку ---------- */
const STORY = [
    // з якої секунди, текст, чи це слова киці
    [0, 'Якось киця Веселка пішла в гості до друзів.', 0, 'One day Rainbow Kitty went to visit her friends.'],
    [3.6, 'Аж раптом прилетіла зла відьма…', 0, 'Suddenly an evil witch flew in…'],
    [6.2, '…і перетворила всіх на камінь!', 0, '…and turned everyone to stone!'],
    [9, 'Відьма й гномики аж реготали.', 0, 'The witch and her gnomes roared with laughter.'],
    [12, 'Друзі, я вас врятую!', 1, 'Friends, I will save you!'],
  ],
  STORYEND = 16.5;
const ha = () => [720, 640, 720, 600, 680, 540].forEach((f, i) => tone(f, 0.12, 'sawtooth', 0.045, f * 0.8, i * 0.13));
function story() {
  mode = 'story';
  tm = 0;
  run = true;
  bits = [];
  beams = [];
  gn = [];
  $('title').hidden = true;
  $('skip').hidden = $('cap').hidden = false;
  $('cap').textContent = '';
  paint('hare');
}
const CROWD = FR.map(([k], i) => ({ k, x: i < 5 ? (i - 2) * 72 : (i - 7.5) * 61, y: i < 5 ? 0 : 1 }));
const crowdY = (r) => H * (r ? 0.6 : 0.5);
function storyStep(o) {
  const on = (t) => o < t && tm >= t;
  STORY.forEach(([t, x, cat, en]) => {
    if (o <= t && tm > t) {
      $('cap').textContent = tr(x, en);
      say(tr(x, en));
      $('cap').className = cat ? 'say' : '';
    }
  });
  for (const t of [0.5, 1.2, 1.9, 2.6]) if (on(t)) tune([523, 659], 0.08);
  if (on(3.7)) tune([392, 330, 262], 0.13);
  if (on(6.2)) {
    tone(900, 0.7, 'sawtooth', 0.09, 90);
    CROWD.forEach((c) => burst(CX + c.x * S, crowdY(c.y) - 40 * S, 7, 170, 1));
  }
  if (on(9) || on(10.3)) ha();
  if (on(12)) {
    tune([523, 659, 784, 1047]);
    burst(CX, H * 0.7, 30, 330);
  }
  if (tm >= STORYEND) start(0);
}
function bubble(x, y, t, a) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.font = `800 ${19 * S}px "Shantell Sans","Comic Sans MS",sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = 6 * S;
  g.strokeStyle = INK;
  g.strokeText(t, 0, 0);
  g.fillStyle = '#fff';
  g.fillText(t, 0, 0);
  g.restore();
}
function storyDraw() {
  const stone = tm > 6.2,
    laugh = tm > 9 && tm < 11.8,
    dark = ease((tm - 3.6) / 1.5) * (1 - ease((tm - 12) / 0.8));
  g.globalAlpha = dark * 0.42;
  g.fillStyle = '#2b1b5e';
  g.fillRect(0, 0, W, H);
  g.globalAlpha = 1;
  // гномики визирають ззаду
  const gu = ease((tm - 7) / 0.8) * (1 - ease((tm - 12) / 0.7));
  if (gu > 0)
    [-162, -84, 84, 162].forEach((x, i) => {
      const y = HOR + 16 * S + (1 - gu) * 30 * S,
        h = Math.abs(Math.sin(T * 9 + i)) * (laugh ? 13 : 4) * S,
        o = { k: i % 3 ? 'n' : 'b', fr: Math.sin(T * 9 + i) > 0 ? 1 : 0, h: 0 };
      g.globalAlpha = gu;
      shade(CX + x * S, y, 18 * S);
      spr(
        'gn' + JSON.stringify(o),
        GB,
        CX + x * S,
        y - h,
        S * (i % 3 ? 0.72 : 0.9),
        () => gnome(o),
        laugh ? Math.sin(T * 9 + i) * 0.12 : 0,
      );
      g.globalAlpha = 1;
      if (laugh) bubble(CX + x * S * 0.96, y - 92 * S - h, tr('Хі-хі!', 'Hee-hee!'), i % 2 ? 0.12 : -0.12);
    });
  // відьма прилітає, чаклує, сміється й тікає
  if (tm > 3.6 && tm < 14) {
    const a = ease((tm - 3.6) / 1.6),
      b = ease((tm - 12.2) / 1.4),
      x = CX + (1 - a) * (W / 2 + 110 * S) - b * (W / 2 + 130 * S),
      y = HOR - 6 * S + Math.sin(T * 3) * 7 * S - b * 60 * S;
    hag(
      laugh ? { laugh: 1 } : {},
      x,
      y - (laugh ? Math.abs(Math.sin(T * 12)) * 7 * S : 0),
      S * 0.95,
      laugh ? Math.sin(T * 12) * 0.07 : 0,
    );
    if (laugh) bubble(x + 4 * S, y - 160 * S, tr('Ха-ха-ха!', 'Ha-ha-ha!'), -0.06);
    if (tm > 5.6 && tm < 6.5) {
      g.lineCap = 'round';
      for (const c of CROWD) {
        g.globalAlpha = 0.75;
        g.strokeStyle = ['#8a4bd6', '#7fd13b'][(Math.random() * 2) | 0];
        g.lineWidth = 3.5 * S;
        g.beginPath();
        const X = CX + c.x * S,
          Y = crowdY(c.y) - 50 * S;
        g.moveTo(x - 20 * S, y - 40 * S);
        g.lineTo((x + X) / 2 + (Math.random() - 0.5) * 34 * S, (y + Y) / 2);
        g.lineTo(X, Y);
        g.stroke();
      }
      g.globalAlpha = 1;
    }
  }
  CROWD.forEach((c, i) => {
    const x = CX + c.x * S,
      y = crowdY(c.y),
      h = stone ? 0 : Math.abs(Math.sin(T * (tm > 3.6 ? 14 : 4) + i)) * (tm > 3.6 ? 3 : 9) * S;
    shade(x, y, 24 * S);
    beast(c.k, stone ? { stone: 1 } : tm > 3.6 ? {} : { happy: 1, up: i % 2 }, x, y - h, S * 0.66);
  });
  // киця йде, бачить біду, обертається до нас
  const w = Math.min(1, tm / 8.2),
    f = Math.min(H * 0.87, H - 96),
    t = ease((tm - 11.7) / 0.7),
    b = tm > 8.2 && t < 0.5,
    walk = tm < 8.2,
    s = S * (0.8 + 0.3 * t);
  const x = -20 * S + (CX + 20 * S) * w,
    y = f - (walk ? Math.abs(Math.sin(T * 6)) * 13 * S : 0) - (tm > 8.2 && tm < 8.7 ? Math.sin((tm - 8.2) * TAU) * 22 * S : 0);
  shade(x, f, 38 * s);
  burstRays(x, y - 70 * s, s, (tm - 12.2) * 2.5);
  drawCat(x, y, s, b, {
    sx: t > 0 && t < 1 ? Math.max(0.06, Math.abs(Math.cos(t * Math.PI))) : 1,
    tilt: walk ? Math.sin(T * 6) * 0.06 : 0,
  });
  bitsDraw();
  const fl = 1 - Math.abs(tm - 6.2) / 0.3;
  if (fl > 0 && !calm) {
    g.globalAlpha = fl * 0.7;
    g.fillStyle = '#e6d4ff';
    g.fillRect(0, 0, W, H);
    g.globalAlpha = 1;
  }
}
/* ---------- свято у фіналі ---------- */
const PARTY = [523, 659, 784, 659, 880, 784, 659, 587, 523, 659, 784, 1047, 988, 784, 880, 784];
function firework(x, y) {
  burst(x, y, calm ? 16 : 46, 370);
  tone(260, 0.28, 'triangle', 0.08, 1500);
  tune([1047, 1319, 1568], 0.06);
}
function confetti() {
  const n = calm ? 16 : 90;
  for (let i = 0; i < n; i++) {
    const v = (46 + ((i * 37) % 50)) * S,
      y = ((T * v + i * 89) % (H + 40)) - 20,
      x = ((i * 137.5) % W) + Math.sin(T * 1.6 + i) * 18 * S;
    g.save();
    g.translate(x, y);
    g.rotate(T * (1 + (i % 3)) + i);
    g.scale(1, Math.cos(T * 4 + i));
    g.fillStyle = RB[i % 6];
    if (i % 4) g.fillRect(-5 * S, -3 * S, 10 * S, 6 * S);
    else {
      g.beginPath();
      g.arc(0, 0, 4.4 * S, 0, TAU);
      g.fill();
    }
    g.restore();
  }
}
