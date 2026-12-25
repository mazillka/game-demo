/* ---------- бонус: 20 секунд лопаємо кульки ---------- */
function balloons() {
  mode = 'pop';
  tm = 0;
  run = true;
  next = 0;
  pops = [];
  popped = 0;
  beams = [];
  gn = [];
  mt = 0;
  hud();
}
function popAt(x, y) {
  if (cool[0] > 0 || !run) return;
  cool[0] = 0.12;
  const b = pops.find((b) => Math.hypot(b.x - x, b.y - y) < Math.max(38, 46 * S));
  if (!b) {
    poke(x, y);
    return;
  }
  x = b.x;
  y = b.y;
  pops = pops.filter((p) => p != b);
  popped++;
  tilt[0] = Math.max(-0.32, Math.min(0.32, ((x - CX) / W) * 0.8));
  beams.push({ ...hornTip(), x, y, l: 0.2, w: 2.5, me: 1 });
  burst(x, y, 16, 260);
  tone(500 + (popped % 8) * 90, 0.14, 'square', 0.05, 1200);
  hud();
}
function popStep(dt) {
  const o = Math.ceil(BALLOONS - tm);
  tm += dt;
  if ((next -= dt) <= 0) {
    next = 0.38;
    pops.push({
      x: 36 * S + Math.random() * (W - 72 * S),
      y: H + 50 * S,
      v: (120 + Math.random() * 90) * S,
      c: (Math.random() * 6) | 0,
      a: Math.random() * 6,
    });
  }
  for (const b of pops) {
    b.y -= b.v * dt;
    b.a += dt;
  }
  pops = pops.filter((b) => b.y > -60 * S);
  for (const p of ptrs.values()) popAt(p.x, p.y);
  if (o != Math.ceil(BALLOONS - tm)) hud();
  if (tm >= BALLOONS) {
    run = false;
    ptrs.clear();
    pops = [];
    box(
      tr('Оце так!', 'Wow!'),
      tr(`Лопнуто кульок: ${popped}. `, `Balloons popped: ${popped}. `) + tr('Далі: ', 'Next: ') + tx(LV[lv + 1], 'place') + '.',
      tr('Далі', 'Next'),
      onward,
      tr('На початок', 'Home'),
      home,
    );
  }
}
