/* ---------- крок гри ---------- */
function step(dt) {
  T += dt;
  cool = cool.map((c) => c - dt);
  hurt -= dt;
  wflash -= dt;
  tilt = tilt.map((t) => t * (1 - Math.min(1, dt * 3)));
  toys = toys.filter((t) => (t.t += dt) < 1.4);
  beams = beams.filter((b) => (b.l -= dt) > 0);
  bits = bits.filter((b) => {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vy += 520 * S * dt;
    return (b.l -= dt) > 0;
  });
  if (mode != 'free') wp += dt * (1 + rage * 0.45);
  wx = W / 2 + Math.sin(wp * 0.8) * Math.min(W * 0.31, 330 * S);
  wy = HOR + 12 * S + Math.sin(T * 2.1) * 12 * S;
  if (!run) return;
  if (!/title|house/.test(mode) && tick(dt)) return;
  if (/play|intro|pop/.test(mode)) music(dt);
  for (const q of gn) {
    q.a += dt;
    q.hit -= dt;
    if (q.good) q.gx += q.dir * dt * 190 * S;
    else if (q.off) q.ga += dt;
  }
  gn = gn.filter((q) => (q.good ? q.gx > -60 * S && q.gx < W + 60 * S : !(q.off && q.ga > 0.6)));
  if (mode == 'story') {
    const o = tm;
    tm += dt;
    storyStep(o);
  } else if (mode == 'intro') {
    tm += dt;
    if (tm > 1.1) mode = 'play';
  } else if (mode == 'pop') popStep(dt);
  else if (mode == 'learn') learnStep(dt);
  else if (mode == 'play') {
    const L = LV[lv];
    bonusStep(dt);
    if (shout && (shout.l -= dt) <= 0) shout = null;
    if (lv == LAST && (turnIn -= dt) <= 0) {
      turnIn = 4;
      help();
      if (mode != 'play') return;
    }
    for (const p of ptrs.values()) shoot(p.x, p.y);
    if (keys.s && Math.max(...cool) < -0.35) auto();
    if (mode != 'play') return;
    if (made < L.gnomes && (next -= slow > 0 ? dt / 2 : dt) <= 0) {
      const r = Math.random();
      next = (L.every / pace() / (duo ? 1.5 : 1)) * (easy ? EASY.slow : 1) * (0.7 + Math.random() * 0.6);
      spawn(
        (lv > LAST ? made % 25 == 24 : L.king && made == L.gnomes - 1)
          ? 'k'
          : L.extra && made == 2
            ? L.extra.at(-1)
            : L.extra && Math.random() < 0.2
              ? L.extra[(Math.random() * L.extra.length) | 0]
              : r < L.small
                ? 's'
                : r < L.small + L.big
                  ? 'b'
                  : 'n',
      );
    }
    const v = slow > 0 ? 0.4 : 1;
    for (const q of gn)
      if (!q.good && !q.off) {
        q.t += q.sp * dt * v;
        if (q.k == 't' && q.t > 0.12 && q.t < 0.65 && (q.thr = (q.thr ?? 0.6) - dt * v) <= 0 && balls.length < 3) {
          q.thr = 3.6;
          const p = pos(q);
          balls.push({ t: 0, x0: p.x + 24 * p.s, y0: p.y - 50 * p.s, x: p.x, y: p.y - 50 * p.s, to: off(q.x0 > CX) });
        }
        if (q.t >= 0.93) {
          q.off = 1;
          q.ga = 0;
          done++;
          if (ouch(q.k == 'k' ? 3 : 1)) return;
        }
      }
    for (const b of balls) {
      b.t += (dt * v) / (easy ? 3.6 : 2.6);
      b.x = b.x0 + (CX + b.to - b.x0) * b.t;
      b.y = b.y0 + (CY - 70 * S - b.y0) * b.t - Math.sin(b.t * Math.PI) * 70 * S;
      if (b.t >= 1) {
        burst(b.x, b.y, 14, 200);
        if (ouch(1)) return;
      }
    }
    balls = balls.filter((b) => b.t < 1);
    if (lv < LAST && done >= L.gnomes) win();
  } else if (mode == 'free') {
    const o = tm;
    tm += dt;
    const sy = HOR + 58 * S,
      on = (t) => o < t && tm >= t;
    if (lv < LAST) {
      if (on(0.6)) {
        beams.push({ x0: CX, y0: CY - 150 * S, x: CX, y: sy - 60 * S, l: 0.9, w: 6 });
        tone(300, 0.8, 'triangle', 0.12, 1500);
      }
      if (on(1.2)) {
        burst(CX, sy - 60 * S, 40, 330, 1);
        burst(CX, sy - 60 * S, 50, 360);
        tune([523, 659, 784, 1047, 1319]);
      }
      if (on(3.6)) {
        const L = LV[lv],
          N = LV[lv + 1],
          pop = lv % 3 == 2;
        box(
          tr(`${L.name} ${L.free}!`, `${L.en.name} is free!`),
          starText(got) +
            '\n' +
            (pop
              ? tr('А тепер бонус: лопай кульки!', 'Bonus time: pop the balloons!')
              : lv + 1 < LAST
                ? tr('Далі: ', 'Next: ') + tx(N, 'place') + '.'
                : tr(
                    'Усі друзі вільні й отримали веселкову суперсилу. Час завітати до відьми!',
                    'All friends are free and have rainbow powers. Time to visit the witch!',
                  )) +
            news(),
          tr('Далі', 'Next'),
          () => (pop ? balloons() : onward()),
          tr('На початок', 'Home'),
          home,
          'low',
        );
        speak('win');
        if (gained.length)
          more(tr('Приміряти', 'Try it on'), () => {
            menu(2);
            $(gained.some((w) => WEAR.includes(w)) ? 'wt' : 'sht').scrollIntoView();
          });
        else if (stars[lv] < 3) more(tr('Ще раз', 'Try again'), retry);
      }
    } else {
      if (on(0.1)) {
        [hornTip(), ...friends().map((p) => ({ x0: p.x, y0: p.y - 72 * S }))].forEach((p, i) =>
          beams.push({ ...p, x: wx, y: wy - 60 * S, l: 1.5, w: i ? 2 : 6 }),
        );
        tone(300, 1.4, 'triangle', 0.12, 1500);
      }
      if (on(0.5) || on(1) || on(1.5)) burst(wx, wy - 60 * S, 50, 380);
      if (on(1.5)) tune([523, 659, 784, 1047, 1319, 1568]);
      if (on(3.8)) {
        mode = 'end';
        tm = 0;
        beams = [];
        gn = [];
        $('hud').hidden = $('boss').hidden = true;
        paint('picnic');
      }
    }
  } else if (mode == 'end') {
    const o = tm;
    tm += dt;
    const n = Math.floor(tm / 0.24);
    if (n > Math.floor(o / 0.24) && n < 96) tone(PARTY[n % 16] * (n % 32 > 15 ? 1.122 : 1), 0.2, 'triangle', 0.07);
    if (Math.random() < dt * 1.3) burst(Math.random() * W, HOR * 0.6 * Math.random() + 30, calm ? 8 : 30, 300);
    if (o < 5 && tm >= 5)
      box(
        tr('Відьма стала доброю!', 'The witch is kind now!'),
        starText(got) +
          '\n' +
          tr(
            'Пікнік із морозивом для всіх! Торкайся екрана, і буде салют.',
            'Ice cream picnic for everyone! Tap the screen for fireworks.',
          ) +
          news(),
        tr('Нескінченна гра', 'Endless game'),
        () => start(LAST + 1),
        tr('На початок', 'Home'),
        home,
        'low',
      );
    more(tr('Моя грамота', 'My certificate'), () => $('certb').onclick());
    speak('end');
  }
}
const ease = (t) => {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
};
function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.drawImage(bg, 0, 0, W, H);
  toysDraw();
  if (mode == 'house') return houseDraw();
  if (mode == 'title') {
    const s = Math.min(S * 1.75, H / 390),
      y = H * 0.66;
    burstRays(CX, y - 72 * s, s * 1.02);
    shade(CX, y, 50 * s);
    if (asleep()) nightDraw(y, s);
    else drawCat(CX, y, s, 0);
    if (now == 'flag' && !party)
      at(Math.max(12 * S, CX - 116 * s), y + 8 * s, s * 0.85, () => {
        path('M0 0 L0 -92');
        const f = calm ? 0 : Math.sin(T * 3) * 3;
        path(`M0 -90 Q14 ${-96 + f} 28 -90 T56 -90 L56 -73 Q42 ${-67 - f} 28 -73 T0 -73Z`, FLAG[0]);
        path(`M0 -73 Q14 ${-79 + f} 28 -73 T56 -73 L56 -56 Q42 ${-50 - f} 28 -56 T0 -56Z`, FLAG[1]);
      });
    if (party) birthdayDraw(y);
    bitsDraw();
    return;
  }
  if (mode == 'story') return storyDraw();
  if (mode == 'end') {
    const y = H * 0.56,
      s = Math.min(S, H / 640);
    for (let i = 0; i < 8; i++) {
      const x = (W * (i + 0.5)) / 8,
        yy = HOR + 24 * S,
        h = Math.abs(Math.sin(T * 5 + i * 0.8)) * 18 * S,
        o = { k: i % 3 == 1 ? 'b' : i % 3 ? 's' : 'n', fr: Math.sin(T * 5 + i) > 0 ? 1 : 0, good: 1, c: i % 6 },
        z = s * (i % 3 == 1 ? 0.72 : i % 3 ? 0.5 : 0.6);
      shade(x, yy, 16 * s);
      spr('gn' + JSON.stringify(o), GB, x, yy - h, z, () => gnome(o), Math.sin(T * 5 + i * 0.8) * 0.25);
    }
    g.save();
    g.translate(CX, y);
    g.scale(1, 0.42);
    el(0, 0, 199 * s, 199 * s, INK);
    el(0, 0, 195 * s, 195 * s, '#ff6f8f');
    g.beginPath();
    g.arc(0, 0, 195 * s, 0, TAU);
    g.clip();
    g.fillStyle = '#fff8';
    for (let i = -5; i < 6; i += 2) {
      g.fillRect(i * 38 * s - 19 * s, -200 * s, 38 * s, 400 * s);
      g.fillRect(-200 * s, i * 38 * s - 19 * s, 400 * s, 38 * s);
    }
    g.restore();
    [
      ['bear', -138, -32],
      ['ele', -84, -52],
      ['tiger', -29, -60],
      ['witch', 30, -60],
      ['frog', 84, -52],
      ['roo', 138, -32],
      ['owl', -168, 8],
      ['fox', 168, 8],
      ['hare', -128, 60],
      ['hog', 128, 60],
      ['dog', -78, 86],
      ['pen', 78, 86],
      ['cat', 0, 92],
    ].forEach(([k, x, dy], i) => {
      const J = ((T * 0.9) % 13) - i,
        jump = J > 0 && J < 1 && !calm,
        b = Math.abs(Math.sin(T * 3 + i)) * 4 * s + (jump ? Math.sin(J * Math.PI) * 46 * s : 0),
        X = CX + x * s,
        Y = y + dy * s;
      shade(X, Y, 26 * s);
      // їдять: кулька за кулькою, потім нова порція
      const eat = (T * 0.11 + i * 0.17) % 1,
        left = 3 - Math.floor(eat * 4),
        lick = Math.max(0, Math.sin(T * 3.4 + i)) * (left ? 1 : 0);
      if (k == 'cat') drawCat(X, Y - b, s * 0.72, 0);
      else if (k == 'witch') hag({ good: 1, sit: 1 }, X, Y - b, s * 0.64);
      else beast(k, { happy: 1, horn: 1 }, X, Y - b, s * 0.62);
      cone(
        X - ((k == 'cat' ? 30 : 23) - lick * 11) * s,
        Y - ((k == 'cat' ? 20 : 20) + lick * 9) * s - b,
        s * 0.66 * (eat < 0.05 ? eat * 20 : 1),
        i,
        left,
      );
    });
    confetti();
    bitsDraw();
    return;
  }
  const sy = HOR + 58 * S,
    fr = mode == 'free',
    L = LV[lv],
    alive = (fr && tm > 1.2) || mode == 'pop',
    fly = fr && lv < LAST ? ease((tm - 1.7) / 1.1) : 0;
  if (lv < LAST) {
    if (!alive) {
      shade(CX, sy + 6 * S, 54 * S);
      g.fillStyle = '#6f7484';
      g.fillRect(CX - 44 * S, sy - 4 * S, 88 * S, 18 * S);
      g.fillStyle = '#8f94a3';
      g.fillRect(CX - 50 * S, sy - 8 * S, 100 * S, 9 * S);
    }
    const j = fr && !alive && tm > 0.6 ? Math.sin(T * 70) * 2 * S : 0,
      hop = alive ? Math.abs(Math.sin((tm - 1.2) * 5)) * 22 * S : 0,
      ax = CX + fly * 88 * S,
      ay = sy + fly * 78 * S;
    if (alive) shade(ax, ay, 38 * S);
    beast(
      L.k,
      alive ? { happy: 1, up: 1 } : { stone: 1, crack: fr ? 5 : Math.ceil((done / L.gnomes) * 4) },
      ax + j,
      ay - (alive ? hop : 6 * S),
      S * (alive ? 1.12 : 1),
    );
  } else if (lv == LAST) {
    const good = fr && tm > 1.5;
    if (wflash > 0) g.globalAlpha = 0.55;
    hag(good ? { good: 1 } : {}, wx, wy, S * 0.95, Math.sin(T * 2) * 0.06);
    g.globalAlpha = 1;
  }
  gn.map((q) => (q.good ? { q, x: q.gx, y: q.gy, s: q.gs } : { q, ...pos(q) }))
    .sort((a, b) => a.y - b.y)
    .forEach(({ q, x, y, s }) => {
      const v = /[bkl]/.test(q.k) ? 5 : q.k == 's' ? 17 : 11,
        h = Math.abs(Math.sin(q.a * (q.good ? 8 : v))) * (q.good ? 16 : 6) * s,
        o = { k: q.k, fr: Math.sin(q.a * v) > 0 ? 1 : 0 };
      if (q.good) {
        o.good = 1;
        o.c = q.c;
      } else {
        o.h = KIND[q.k].hits - q.hp;
        if (q.k == 'k') o.h = (o.h / 4) | 0;
      }
      shade(x, y, 22 * s);
      if (q.off) {
        g.globalAlpha = Math.max(0, 1 - q.ga * 1.7);
        y -= q.ga * 60 * S;
      }
      spr(
        'gn' + JSON.stringify(o),
        GB,
        x,
        y - h,
        s * (q.hit > 0 ? 1.12 : 1),
        () => gnome(o),
        q.good ? Math.sin(q.a * 8) * 0.2 : q.k == 'b' ? Math.sin(q.a * v) * 0.14 : 0,
      );
      g.globalAlpha = 1;
      if (q.k == 'k' && !q.good && !q.off) {
        const w = 60 * s;
        g.fillStyle = INK;
        g.fillRect(x - w / 2 - 2 * S, y - h - 122 * s, w + 4 * S, 10 * S);
        g.fillStyle = '#ff4d5e';
        g.fillRect(x - w / 2, y - h - 122 * s + 2 * S, (w * q.hp) / KIND.k.hits, 6 * S);
      }
    });
  for (const b of balls)
    at(b.x, b.y, S * (0.7 + b.t), () => {
      elo(0, 0, 13, 13, '#fff');
      el(4, 4, 6, 5, '#cfe4f2');
    });
  if (mode == 'learn') {
    for (const q of gn)
      if (!q.good) {
        const p = pos(q);
        board(q.sym, p.x, p.y - 132 * p.s, S * 0.85);
      }
    if (want && gn.some((q) => !q.good)) taskDraw();
  }
  pops.forEach(balloon);
  if (run) finger();
  if (bonus) gift(bonus.k, bonus.x, bonus.y);
  if (slow > 0) {
    g.fillStyle = '#7ad7ff2e';
    g.fillRect(0, 0, W, H);
  }
  if (lv == LAST)
    friends()
      .reverse()
      .map((p, i) => ({ ...p, i }))
      .sort((a, b) => a.y - b.y)
      .forEach(({ k, x, y, i }) => {
        shade(x, y, 20 * S);
        beast(k, fr ? { horn: 1, happy: 1, up: 1 } : { horn: 1 }, x, y - Math.abs(Math.sin(T * 3 + i)) * 3 * S, S * 0.54);
        if (shout?.k == k) bubble(Math.max(46 * S, Math.min(W - 46 * S, x)), y - 96 * S, tr(POWER[k][1], POWER[k][2]), 0);
      });
  // киця: обличчям на початку й наприкінці, спинкою під час гри
  let back = 1,
    sx = 1,
    x = CX,
    y = CY,
    ray = 0;
  if (mode == 'ready') {
    back = 0;
    ray = 1;
  }
  if (mode == 'intro') {
    const t = ease(tm / 0.8);
    back = t > 0.5;
    sx = Math.max(0.06, Math.abs(Math.cos(t * Math.PI)));
    ray = 1 - tm / 0.4;
  }
  if (fr) {
    const t = ease((tm - (lv == LAST ? 1.8 : 1.7)) / 0.8);
    back = t < 0.5;
    sx = Math.max(0.06, Math.abs(Math.cos(t * Math.PI)));
    ray = (tm - 2.4) * 2.5;
    x = CX - fly * 82 * S;
    y =
      CY +
      (HOR + 136 * S - CY) * fly -
      Math.sin(fly * Math.PI) * 40 * S -
      (fly == 1 && !calm ? Math.abs(Math.sin(T * 4)) * 8 * S : 0);
  }
  if (duo) {
    g.strokeStyle = '#ffffff80';
    g.lineWidth = 3 * S;
    g.setLineDash([10 * S, 12 * S]);
    g.beginPath();
    g.moveTo(CX, HOR + 30 * S);
    g.lineTo(CX, H);
    g.stroke();
    g.setLineDash([]);
  }
  if (hurt > 0 && !calm) x += Math.sin(T * 60) * 5 * S;
  heroes().forEach((k, d) => {
    const X = x + off(d),
      full = mode == 'play' && combo[d] >= COMBO;
    shade(X, fly ? CY + (HOR + 136 * S - CY) * fly : CY, 42 * S);
    burstRays(X, y - 70 * S, S * (fr && lv < LAST ? 0.92 : duo ? 0.7 : 1), full ? 0.75 : ray);
    if (k == 'cat') drawCat(X, y, S, back, { sx, tilt: tilt[d] });
    else
      spr(
        k + '{"horn":1}',
        AB,
        X,
        y - (calm ? 0 : Math.abs(Math.sin(T * 3)) * 3 * S),
        S * 1.12,
        () => animal(k, { horn: 1 }),
        tilt[d],
        sx,
      );
    if (mode == 'play')
      for (let i = 0; i < COMBO; i++)
        el(X + (i - (COMBO - 1) / 2) * 13 * S, CY + 17 * S, 4.5 * S, 4.5 * S, i < combo[d] ? RB[i] : '#ffffff80');
    if (duo) bubble(X + (d ? 1 : -1) * 78 * S, CY - 16 * S, '' + sides[d], 0);
    if (k != 'cat' && shout?.k == k) bubble(X, y - 172 * S, tr(POWER[k][1], POWER[k][2]), 0);
  });
  for (const b of beams) {
    const a = Math.atan2(b.y - b.y0, b.x - b.x0),
      nx = -Math.sin(a),
      ny = Math.cos(a),
      w = b.w * S;
    g.globalAlpha = Math.min(1, b.l * 5);
    if (b.me && shot != 'beam') {
      for (let i = 1; i < 8; i++)
        bead(
          shot,
          b.x0 + ((b.x - b.x0) * i) / 7,
          b.y0 + ((b.y - b.y0) * i) / 7 + Math.sin(i * 2 + T * 20) * 4 * S,
          (4 + i) * S * Math.max(1, b.w / 5),
          RB[i % 6],
        );
      g.globalAlpha = 1;
      continue;
    }
    g.lineCap = 'round';
    g.lineWidth = w + 1;
    RB.forEach((c, i) => {
      const o = (i - 2.5) * w;
      g.strokeStyle = c;
      g.beginPath();
      g.moveTo(b.x0 + nx * o * 0.4, b.y0 + ny * o * 0.4);
      g.lineTo(b.x + nx * o, b.y + ny * o);
      g.stroke();
    });
    g.globalAlpha = 1;
  }
  bitsDraw();
  if (hurt > 0) {
    g.globalAlpha = hurt * 0.5;
    g.fillStyle = '#ff4d5e';
    g.fillRect(0, 0, W, H);
    g.globalAlpha = 1;
  }
}
function bitsDraw() {
  for (const b of bits) {
    g.globalAlpha = Math.min(1, b.l * 2);
    g.fillStyle = b.c;
    g.beginPath();
    if (b.stone) g.rect(b.x - b.r, b.y - b.r * 0.7, b.r * 2, b.r * 1.4);
    else
      for (let i = 0; i < 10; i++) {
        const a = b.a + b.l * 4 + (i * TAU) / 10,
          r = i % 2 ? b.r * 0.7 : b.r * 1.7;
        g.lineTo(b.x + Math.cos(a) * r, b.y + Math.sin(a) * r);
      }
    g.fill();
  }
  g.globalAlpha = 1;
}

addEventListener('resize', resize);
addEventListener('contextmenu', (e) => {
  if (!e.target.closest('input,#code')) e.preventDefault();
}); // у полях потрібне «Вставити»
let last = 0;
const loop = (n) => {
  const dt = Math.min(0.05, (n - last) / 1000 || 0);
  last = n;
  step(dt);
  warm.shift()?.();
  // на паузі кадр не змінюється: не малюємо, щоб берегти батарею
  const still =
    (!run && /play|intro|pop|learn/.test(mode) && hurt <= 0 && !beams.length && !bits.length) ||
    !!document.querySelector('dialog[open]');
  if (!still || !drawn) {
    draw();
    snow();
  }
  drawn = still;
  demoFrame();
  requestAnimationFrame(loop);
};
{
  const c = $('daily').firstChild,
    old = g;
  g = c.getContext('2d');
  at(48, 52, 1, () => {
    path('M-30 -8 L30 -8 L30 36 L-30 36Z', '#ff8fc4');
    path('M-36 -22 L36 -22 L36 -4 L-36 -4Z', '#ff4f93');
    path('M-7 -22 L7 -22 L7 36 L-7 36Z', '#ffd34f');
    path('M0 -22 Q-26 -46 -26 -28 Q-24 -20 0 -22 Q26 -46 26 -28 Q24 -20 0 -22Z', '#ffd34f');
  });
  g = old;
  dailyText();
}
window.game = {
  frame() {
    draw();
    snow();
  },
  givePresent: () => $('daily').onclick(),
  clips: () => clips,
  pickTask,
  daily: () => daily.n,
  setStep,
  stepOf,
  demoFrame,
  lessonState: () => ({ want, syms: gn.filter((q) => !q.good).map((q) => q.sym) }),
  answer(ok) {
    const p = pos(gn.find((q) => (q.sym == want) == ok && !q.good));
    cool[0] = 0;
    learnAt(p.x, p.y - 45 * p.s);
  },
  festive,
  season,
  easter,
  tick,
  isBirthday,
  code,
  lesson,
  step,
  draw,
  start,
  balloons,
  poke,
  get spots() {
    return spots;
  },
  snowball() {
    balls.push({ t: 0, x0: CX, y0: HOR, x: CX, y: HOR, to: 0 });
  },
  set combo(n) {
    combo = [n, n];
  },
  get combo() {
    return combo[0];
  },
  get s() {
    return {
      mode,
      lv,
      hp,
      done,
      wh,
      run,
      saved,
      gn: gn.length,
      score,
      record,
      wear,
      shout: shout?.k,
      last: LAST,
      bonus,
      slow,
      stars,
      learn,
      want,
      found,
      party,
      duo,
      me,
      shot,
      met,
      sides,
      popped,
      balls: balls.length,
      beams: beams.length,
      items,
      kinds: gn.map((q) => q.k).join(''),
    };
  },
  gift(k) {
    bonus = { k, d: 1, a: 0, x: W / 2, y: HOR + (CY - HOR) * 0.3 };
  },
};
const boot = (d) => {
  if (d?.lv >= 0) start(d.lv);
  else home();
};
resize();
face0();
window.claude?.hot?.snapshot?.(() => (/play|ready|intro/.test(mode) ? { lv } : {}));
if (window.claude?.hot?.ready) window.claude.hot.ready(boot);
else boot();
requestAnimationFrame(loop);
