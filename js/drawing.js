/* ---------- малювання: допоміжне ---------- */
const el = (x, y, a, b, f, r = 0) => {
  g.fillStyle = f;
  g.beginPath();
  g.ellipse(x, y, a, b, r, 0, TAU);
  g.fill();
};
const elo = (x, y, a, b, f, r = 0) => {
  el(x, y, a, b, f, r);
  g.stroke();
};
const poly = (p, f, o) => {
  g.fillStyle = f;
  g.beginPath();
  p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q)));
  g.closePath();
  g.fill();
  if (o) g.stroke();
};
const path = (d, f, o = 1) => {
  const p = new Path2D(d);
  if (f) {
    g.fillStyle = f;
    g.fill(p);
  }
  if (o) g.stroke(p);
};
const at = (x, y, s, f, r = 0) => {
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(s, s);
  g.lineWidth = 3;
  g.strokeStyle = INK;
  g.lineJoin = g.lineCap = 'round';
  f();
  g.restore();
};
const shade = (x, y, a) => el(x, y, a, a * 0.22, 'rgba(40,20,70,.25)');
function face(x, y, o = {}) {
  // очі, ніс, усмішка
  const d = o.d || 13;
  for (const s of [-1, 1]) {
    if (o.happy) {
      g.beginPath();
      g.arc(x + s * d, y + 2, 5, Math.PI, TAU);
      g.stroke();
    } else {
      el(x + s * d, y, 4.6, 5.8, o.eye || INK);
      el(x + s * d + 1.5, y - 2, 1.7, 1.9, '#fff');
    }
  }
  el(x, y + 10, 4.5, 3.2, o.nose || INK);
  g.beginPath();
  g.arc(x - 4, y + 14, 4, 0, Math.PI * 0.9);
  g.moveTo(x + 8, y + 14);
  g.arc(x + 4, y + 14, 4, 0, Math.PI * 0.9);
  g.stroke();
}
function horn(x, y, h = 34) {
  g.save();
  g.translate(x, y);
  const p = new Path2D(`M-8 0 L0 ${-h} L8 0 Q0 5 -8 0Z`);
  g.save();
  g.clip(p);
  RB.forEach((c, i) => {
    g.fillStyle = c;
    g.beginPath();
    const a = 4 - (i * h) / 5.4;
    g.moveTo(-14, a + 4);
    g.lineTo(14, a - 4);
    g.lineTo(14, a - h);
    g.lineTo(-14, a - h);
    g.fill();
  });
  g.restore();
  g.stroke(p);
  g.restore();
}
