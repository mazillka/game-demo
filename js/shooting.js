/* ---------- подарунки: h серце, i сніжинка (сповільнює), r веселка (влучає в усіх) ---------- */
let bonus = null,
  bonusIn = 6,
  slow = 0,
  score = 0,
  record = 0;
try {
  record = +localStorage.getItem('veselka-best') || 0;
} catch {}
const pace = () => (lv > LAST ? Math.min(2.5, 1 + score / 60) : 1); // нескінченна гра поволі прискорюється
function gift(k, x, y) {
  spr('gift' + k, [-36, -36, 72, 72], x, y, S, () => {
    elo(0, 0, 30, 30, '#fffdf4');
    if (k == 'h') path('M0 18 Q-28 -3 -15 -15 Q-5 -20 0 -8 Q5 -20 15 -15 Q28 -3 0 18Z', '#ff4d5e');
    else if (k == 'i') {
      g.strokeStyle = '#3fa9ff';
      g.lineWidth = 5;
      g.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * TAU) / 6;
        g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * 19, Math.sin(a) * 19);
      }
      g.stroke();
    } else {
      g.lineWidth = 3.5;
      RB.forEach((c, i) => {
        g.strokeStyle = c;
        g.beginPath();
        g.arc(0, 11, 22 - i * 3.2, Math.PI, TAU);
        g.stroke();
      });
    }
  });
}
function bonusStep(dt) {
  slow -= dt;
  if (bonus) {
    bonus.a += dt;
    bonus.x += ((bonus.d * W) / 7) * dt;
    bonus.y = HOR + (CY - HOR) * 0.3 + Math.sin(bonus.a * 2) * 14 * S;
    if (bonus.x < -40 * S || bonus.x > W + 40 * S) bonus = null;
  } else if (lv > 0 && (bonusIn -= dt) <= 0) {
    bonusIn = 8 + Math.random() * 4;
    const d = Math.random() < 0.5 ? 1 : -1,
      K = hp < maxHp ? 'hir' : 'ir';
    bonus = { k: K[(Math.random() * K.length) | 0], d, a: 0, x: d > 0 ? -36 * S : W + 36 * S, y: HOR + (CY - HOR) * 0.3 };
  }
}
function take() {
  const { k, x, y } = bonus;
  bonus = null;
  burst(x, y, 24, 300);
  tune([784, 988, 1319], 0.07);
  if (k == 'h') hp = Math.min(maxHp, hp + 2);
  else if (k == 'i') slow = 5;
  else
    for (const q of gn)
      if (!q.good && !q.off) {
        const p = pos(q);
        beams.push({ ...hornTip(), x: p.x, y: p.y - 45 * p.s, l: 0.4, w: 3 });
        q.hp -= 4;
        if (q.hp <= 0) {
          turnGood(q, p);
          done++;
        } else q.hit = 0.18;
      }
  hud();
}

/* ---------- музика під час рівня: 0 це пауза, бас грає раз на 8 кроків ---------- */
const SONG = [
    [
      523, 0, 659, 0, 784, 0, 659, 0, 587, 0, 698, 0, 880, 0, 698, 0, 659, 0, 784, 0, 1047, 0, 784, 0, 698, 587, 494, 587, 523, 0,
      0, 0,
    ],
    [131, 147, 131, 98],
  ],
  SPOOKY = [
    [
      440, 0, 523, 0, 659, 0, 523, 0, 494, 0, 415, 0, 494, 0, 415, 0, 440, 0, 523, 0, 659, 0, 880, 0, 831, 659, 494, 415, 440, 0,
      0, 0,
    ],
    [110, 82, 110, 82],
  ];
let mt = 0;
function music(dt) {
  const o = Math.floor(mt / 0.21),
    n = Math.floor((mt += dt) / 0.21);
  if (n == o) return;
  const [a, b] = lv == LAST ? SPOOKY : SONG,
    i = n % 32;
  if (a[i]) tone(a[i], 0.3, 'triangle', 0.03);
  if (i % 8 == 0) tone(b[i / 8], 1.2, 'sine', 0.07);
}

/* ---------- постріл веселкою ---------- */
const hornTip = (d = 0) => ({ x0: CX + off(d) + Math.sin(tilt[d]) * 150 * S, y0: CY - 150 * S * Math.cos(tilt[d]) });
const friends = () => FR.filter(([k]) => k != me).map(([k, x, y]) => ({ k, x: CX + x * S * spread(), y: CY + y * S }));
function shoot(x, y) {
  if (mode == 'pop') return popAt(x, y);
  if (mode == 'learn') return learnAt(x, y);
  const d = duo && x > CX ? 1 : 0;
  if (cool[d] > 0 || mode != 'play' || !run) return;
  cool[d] = 0.27;
  const fire = (w) => {
    tilt[d] = Math.max(-0.32, Math.min(0.32, ((x - CX - off(d)) / W) * 0.8));
    beams.push({ ...hornTip(d), x, y, l: 0.3, w, me: 1 });
  };
  if (bonus && Math.hypot(bonus.x - x, bonus.y - y) < Math.max(36, 44 * S)) {
    x = bonus.x;
    y = bonus.y;
    fire(3.6);
    return take();
  }
  const ball = balls.find((b) => Math.hypot(b.x - x, b.y - y) < Math.max(36, 42 * S));
  if (ball) {
    x = ball.x;
    y = ball.y;
    fire(3.6);
    balls = balls.filter((b) => b != ball);
    burst(x, y, 14, 200);
    tone(900, 0.12, 'triangle', 0.09, 1500);
    combo[d] = Math.min(COMBO, combo[d] + 1);
    return;
  }
  let best = null,
    bd = 1e9;
  for (const q of gn)
    if (!q.good && !q.off) {
      const p = pos(q),
        l = Math.hypot(p.x - x, p.y - 45 * p.s - y),
        r = q.k == 's' ? Math.max(28, 54 * p.s) : Math.max(32, 50 * p.s);
      if (l < r && l < bd) {
        bd = l;
        best = q;
      }
    }
  let hitW = false;
  if (!best && lv == LAST && Math.hypot(wx - x, wy - 65 * S - y) < 80 * S) {
    hitW = true;
    x = wx;
    y = wy - 60 * S;
  }
  if (best) {
    const p = pos(best);
    x = p.x;
    y = p.y - 45 * p.s;
  }
  const full = (best || hitW) && combo[d] >= COMBO,
    k = heroes()[d],
    giant = full && k == 'cat';
  fire(giant ? 10 : 3.6);
  if (hitW) friends().forEach((p) => beams.push({ x0: p.x, y0: p.y - 72 * S, x, y, l: 0.3, w: 1.3 }));
  tone(520, 0.18, 'triangle', 0.1, 1300);
  if (!best && !hitW) {
    const s = poke(x, y);
    if (!s && combo[d] < COMBO) combo[d] = 0;
    return;
  } // заряджений постріл не згорає від промаху
  if (full) {
    combo[d] = 0;
    tune([523, 784, 1047, 1568], 0.05);
  } else if (++combo[d] == COMBO) tune([659, 988], 0.09);
  if (giant) {
    burst(x, y, 40, 380);
    for (const q of gn)
      if (q != best && !q.good && !q.off) {
        const p = pos(q);
        if (Math.hypot(p.x - x, p.y - 45 * p.s - y) < 140 * S) damage(q, 3);
      }
  }
  if (best) damage(best, giant ? 3 : 1);
  else hurtWitch(giant ? 3 : 1, x, y);
  if (full && !giant && mode == 'play') {
    const t = hornTip(d);
    power(k, t.x0, t.y0);
  }
  hud();
}
function damage(q, n) {
  const p = pos(q);
  burst(p.x, p.y - 45 * p.s, 12);
  q.hp -= n;
  if (q.hp <= 0) {
    turnGood(q, p);
    done++;
    tune([784, 1047], 0.07);
  } else {
    q.t = Math.max(0, q.t - (q.k == 'k' ? 0.015 : 0.05));
    q.hit = 0.18;
    tone(300, 0.12, 'square', 0.05, 200);
  }
}
// торкнулися сонця, хмаринки чи дерева
function poke(x, y) {
  const s = spots.find((s) => Math.hypot(s.x - x, s.y - y) < Math.max(24, s.r));
  if (!s || toys.some((t) => t.s == s)) return s;
  toys.push({ s, t: 0 });
  if (s.k == 'sun') tune([880, 1047, 880, 1175], 0.08);
  else if (s.k == 'cloud') {
    tone(700, 0.25, 'sawtooth', 0.05, 180, 0.15);
    burst(s.x, s.y + 8 * S, 12, 150);
  } else tone(700, 0.4, 'sine', 0.1, 180);
  return s;
}
function toysDraw() {
  for (const { s, t } of toys) {
    const a = Math.min(1, (1.4 - t) * 4);
    g.globalAlpha = Math.max(0, a);
    if (s.k == 'sun')
      at(
        s.x,
        s.y - 2 * S,
        S * (1 + Math.sin(t * 22) * 0.05),
        () => face(0, -5, { happy: 1, nose: '#ff9a3c' }),
        Math.sin(t * 22) * 0.1,
      );
    if (/sun|cloud/.test(s.k))
      bubble(
        Math.max(44 * S, Math.min(W - 44 * S, s.x)),
        s.y + s.r + 14 * S,
        s.k == 'sun' ? tr('Хі-хі!', 'Hee-hee!') : tr('Апчхи!', 'Achoo!'),
        -0.06,
      );
    else {
      const f = Math.min(1, t / 0.45),
        y =
          s.y +
          s.r * 1.5 * f * f -
          (t > 0.45 ? Math.abs(Math.sin((t - 0.45) * 8)) * 14 * S * Math.max(0, 1 - (t - 0.45) * 1.6) : 0);
      at(s.x + s.r * 0.3, y, S, () => {
        if (s.k == 'ice') return elo(0, 0, 10, 10, '#fff');
        elo(0, 0, 9, 9, '#e8323f');
        path('M0 -8 Q1 -14 5 -15');
        el(-3, -3, 2.4, 2.4, '#fff9');
      });
    }
    g.globalAlpha = 1;
  }
}
