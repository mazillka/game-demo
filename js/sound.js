/* ---------- звук ---------- */
let AC,
  mute = false;
function tone(f, t = 0.12, type = 'triangle', v = 0.12, to = f, when = 0) {
  if (mute) return;
  try {
    AC ??= new (window.AudioContext || webkitAudioContext)();
    AC.resume();
    const n = AC.currentTime + when,
      o = AC.createOscillator(),
      a = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, n);
    o.frequency.exponentialRampToValueAtTime(to, n + t);
    a.gain.setValueAtTime(v, n);
    a.gain.exponentialRampToValueAtTime(0.001, n + t);
    o.connect(a).connect(AC.destination);
    o.start(n);
    o.stop(n + t);
  } catch {}
}
const tune = (a, d = 0.1) => a.forEach((f, i) => tone(f, 0.22, 'triangle', 0.12, f, i * d));

/* ---------- олівцева текстура й кеш малюнків ---------- */
const grain = document.createElement('canvas');
grain.width = grain.height = 320;
{
  const c = grain.getContext('2d'),
    r = rnd(77);
  c.lineCap = 'round';
  for (let i = 0; i < 2300; i++) {
    c.strokeStyle = `rgba(255,255,255,${0.25 + r() * 0.5})`;
    c.lineWidth = 0.8 + r() * 1.5;
    const x = r() * 320,
      y = r() * 320,
      n = 2 + r() * 7;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + n, y - n * 0.35 + r() * 2);
    c.stroke();
  }
}
function crayon(c, w, h, a) {
  const p = c.createPattern(grain, 'repeat');
  p.setTransform(new DOMMatrix().scale(Math.max(0.7, S * DPR * 0.8)));
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-atop';
  c.globalAlpha = a;
  c.fillStyle = p;
  c.fillRect(0, 0, w, h);
  c.restore();
}
let cache = {};
/* ---------- читання вголос: лише голосом самого телефона й лише рідною для тексту мовою ---------- */
let aloud = false; // читає лише тоді, коли ввімкнули в налаштуваннях
const voice = () => window.speechSynthesis?.getVoices().find((v) => v.localService && (eng ? /^en/i : /^uk/i).test(v.lang));
let clip = null,
  clips = {}; // clips: записи рідного голосу, ключ -> адреса
const hush = () => {
  window.speechSynthesis?.cancel();
  clip?.pause();
  clip = after = null;
};
let after = null; // що сказати, коли скінчиться поточний запис
const talking = () => clip && !clip.paused && !clip.ended;
// програє записи один за одним; false, якщо якогось потрібного немає («Знайди» не обов’язкове)
function speak(...keys) {
  if (mute || keys.some((k) => k != 'find' && !clips[k])) return false;
  hush();
  keys = keys.filter((k) => clips[k]);
  const next = () => {
    const k = keys.shift();
    if (!k) {
      clip = null;
      const f = after;
      after = null;
      return f?.();
    }
    clip = new Audio(clips[k]);
    clip.onended = clip.onerror = next;
    clip.play().catch(() => {});
  };
  next();
  return true;
}
function say(t) {
  hush();
  const v = aloud && !mute && voice();
  if (!v) return;
  const u = new SpeechSynthesisUtterance(t.replace(/[★☆]/g, ''));
  u.voice = v;
  u.lang = v.lang;
  u.rate = 0.9;
  speechSynthesis.speak(u);
}
// малює fn один раз на окреме полотно, далі лише копіює; b=[ліво,верх,ширина,висота]
function spr(key, b, x, y, s, fn, r = 0, sx = 1) {
  let c = cache[key];
  const q = S * DPR * 1.25;
  if (!c) {
    c = cache[key] = document.createElement('canvas');
    c.width = Math.ceil(b[2] * q);
    c.height = Math.ceil(b[3] * q);
    const old = g;
    g = c.getContext('2d');
    g.setTransform(q, 0, 0, q, -b[0] * q, -b[1] * q);
    g.lineWidth = 3;
    g.strokeStyle = INK;
    g.lineJoin = g.lineCap = 'round';
    fn();
    crayon(g, c.width, c.height, 0.34);
    g = old;
  }
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(s * sx, s);
  g.drawImage(c, b[0], b[1], b[2], b[3]);
  g.restore();
}
const AB = [-84, -168, 168, 186],
  GB = [-46, -120, 92, 128];
const beast = (k, o, x, y, s, r) => spr(k + JSON.stringify(o), AB, x, y, s, () => animal(k, o), r);
const hag = (o, x, y, s, r) => spr('hag' + JSON.stringify(o), [-76, -150, 184, 166], x, y, s, () => witch(o), r);
const CATS = ['front', 'back'].map((n) => {
  const i = new Image();
  i.src = $('cat-' + n).src;
  return i;
});
const CK = 150 / 1175; // киця: 150 одиниць від лапок до кінчика рогу
// вбрання: скільки зірочок треба, назва; малюється поверх киці в одиницях, де від лапок до кінчика рогу 150
const WEAR = [
  ['none', 0, 'Без вбрання', 'No outfit'],
  ['bow', 3, 'Бантик', 'Bow'],
  ['wreath', 9, 'Віночок', 'Flower wreath'],
  ['scarf', 16, 'Шарфик', 'Scarf'],
  ['crown', 24, 'Корона', 'Crown'],
  ['cape', 32, 'Зоряний плащ', 'Star cape'],
];
let wear = 'none';
// свята: з 1 грудня до 7 січня падає сніг, а киця носить шапку Санти (якщо на голові немає іншого вбрання)
const festive = (d) => d.getMonth() == 11 || (d.getMonth() == 0 && d.getDate() < 8);
// Великдень за юліанським календарем, переведений на наш (+13 днів до 2099 року)
const easter = (y) => {
  const d = (19 * (y % 19) + 15) % 30,
    e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7,
    n = d + e + 114;
  return new Date(y, ((n / 31) | 0) - 1, (n % 31) + 1 + 13);
};
const season = (d) => {
  const m = d.getMonth(),
    a = Math.round((new Date(d.getFullYear(), m, d.getDate()) - easter(d.getFullYear())) / 864e5);
  return festive(d)
    ? 'winter'
    : Math.abs(a) < 8
      ? 'easter'
      : m == 7 && /2[34]/.test(d.getDate())
        ? 'flag'
        : m > 7 && m < 11
          ? 'autumn'
          : '';
};
const now = season(new Date()),
  winter = now == 'winter',
  HAT = { winter: 'santa', flag: 'wreath' }[now],
  FLAG = ['#2f7de0', '#ffd53d'];
// осіннє листя або синьо-жовте конфеті
function leaves() {
  const n = calm ? 10 : now == 'flag' ? 30 : 20,
    C = now == 'flag' ? FLAG : ['#e2602f', '#ffb52e', '#c9402f', '#e8923a'];
  for (let i = 0; i < n; i++) {
    const t = calm ? 0 : T,
      x = ((i * 137.5 + Math.sin(t * 1.1 + i) * 34) * S + W * 2) % W,
      y = ((i * 89 * S + t * (30 + (i % 5) * 8) * S) % (H + 30)) - 15;
    at(
      x,
      y,
      S * (now == 'flag' ? 0.8 : 1.1 + (i % 3) * 0.25),
      () => {
        if (now == 'flag') return path('M-6 -4 L6 -4 L6 4 L-6 4Z', C[i % 2], 0);
        path('M0 10 Q-13 2 0 -12 Q13 2 0 10Z', C[i % 4], 0);
        g.lineWidth = 1.5;
        path('M0 13 L0 -7');
      },
      t * (i % 2 ? 0.8 : -0.8) + i,
    );
  }
}
function snow() {
  if (!now || now == 'easter' || mode == 'house') return;
  if (!winter) return leaves();
  const n = calm ? 20 : 55;
  g.fillStyle = '#ffffffd0';
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const t = calm ? 0 : T,
      r = (1.6 + (i % 4) * 0.8) * S,
      x = ((i * 137.5 + Math.sin(t * 0.8 + i) * 16) * S + W * 2) % W,
      y = ((i * 89 * S + t * (26 + (i % 5) * 9) * S) % (H + 12)) - 6;
    g.moveTo(x + r, y);
    g.arc(x, y, r, 0, TAU);
  }
  g.fill();
}
const star = (x, y, r, c = '#ffe04a') => {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r * 0.45 : r;
    p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]);
  }
  poly(p, c);
};
// постріли: теж за зірочки
const SHOTS = [
  ['beam', 0, 'Веселка', 'Rainbow'],
  ['heart', 6, 'Серця', 'Hearts'],
  ['star', 13, 'Зірочки', 'Stars'],
  ['bubble', 20, 'Бульбашки', 'Bubbles'],
];
let shot = 'beam';
const bead = (k, x, y, r, c) => {
  if (k == 'heart') at(x, y, r / 9, () => path('M0 9 Q-14 -2 -7.5 -7.5 Q-2.5 -10 0 -4 Q2.5 -10 7.5 -7.5 Q14 -2 0 9Z', c, 0));
  else if (k == 'star') star(x, y, r * 1.2, c);
  else {
    el(x, y, r, r, c + '66');
    g.strokeStyle = c;
    g.lineWidth = r * 0.22;
    g.stroke();
    el(x - r * 0.35, y - r * 0.35, r * 0.22, r * 0.22, '#fff');
  }
};
const WB = [-76, -152, 152, 160];
function dress(w, back) {
  if (w == 'bow') {
    path('M26 -124 Q8 -140 6 -124 Q8 -110 26 -120Z', '#ff4f93');
    path('M26 -124 Q44 -140 46 -124 Q44 -110 26 -120Z', '#ff4f93');
    elo(26, -122, 5, 5.5, '#ffb3d1');
  }
  if (w == 'santa') {
    path('M9 -119 Q16 -150 40 -143 Q56 -138 58 -120 Q48 -128 44 -112Z', '#e8323f');
    path('M5 -121 Q26 -128 47 -112 Q50 -104 43 -103 Q26 -115 7 -112 Q1 -115 5 -121Z', '#fff');
    elo(58, -116, 6.5, 6.5, '#fff');
  }
  if (w == 'wreath')
    for (let i = 0; i < 7; i++) {
      const a = (i - 3) / 3,
        x = a * 32,
        y = -116 + a * a * 12,
        c = ['#ff7fb0', '#fff', '#ffe04a', '#b48cff'][i % 4];
      el(x + 5, y + 3, 6, 3, '#4fae4d', 0.6);
      for (let j = 0; j < 5; j++) el(x + Math.cos(j * 1.257) * 4.4, y + Math.sin(j * 1.257) * 4.4, 3.4, 3.4, c);
      el(x, y, 2.6, 2.6, '#ff9a3c');
    }
  if (w == 'scarf') {
    path('M10 -68 L24 -34 L12 -30 L2 -66Z', '#3fa9ff');
    path('M-27 -76 Q0 -60 27 -76 L29 -66 Q0 -48 -29 -66Z', '#3fa9ff');
    g.save();
    g.strokeStyle = '#fff';
    path('M-15 -69 L-17 -59 M0 -65 L0 -56 M15 -69 L17 -59');
    g.restore();
  }
  if (w == 'crown') {
    path('M-21 -112 L-24 -134 L-11 -123 L0 -138 L11 -123 L24 -134 L21 -112 Q0 -105 -21 -112Z', '#ffd34f');
    for (const [x, c] of [
      [-12, '#ff4d5e'],
      [0, '#3fa9ff'],
      [12, '#4fd06b'],
    ])
      el(x, -114, 3, 3, c);
  }
  if (w == 'cape') {
    if (back) {
      path('M-22 -72 Q0 -64 22 -72 Q40 -40 56 -4 Q28 6 0 -2 Q-28 6 -56 -4 Q-40 -40 -22 -72Z', '#3b2a9c');
      star(-20, -28, 8);
      star(16, -44, 7);
      star(26, -15, 8);
      star(-4, -12, 6);
      star(-9, -52, 5);
    } else {
      path('M-24 -74 Q0 -62 24 -74 L27 -64 Q0 -50 -27 -64Z', '#3b2a9c');
      star(0, -60, 8);
    }
  }
}
function drawCat(x, y, s, back, o = {}) {
  const i = CATS[back ? 1 : 0];
  if (!i.complete || !i.naturalWidth) return;
  const b = calm ? 0 : Math.sin(T * 3) * 0.012;
  g.save();
  g.translate(x, y);
  g.rotate(o.tilt || 0);
  g.scale(s * CK * (o.sx ?? 1), s * CK * (1 + b));
  const w = o.wear || wear,
    put = (k, f) => {
      g.save();
      g.scale(1 / CK, 1 / CK);
      spr(k, WB, 0, 0, 1, f);
      g.restore();
    };
  if (w == 'cape' && !back)
    put('capeUnder', () => path('M-24 -74 Q-52 -40 -70 -2 Q-34 8 0 0 Q34 8 70 -2 Q52 -40 24 -74Z', '#3b2a9c'));
  g.drawImage(i, -720, -1210, 1440, 1260);
  if (w != 'none') put('wear' + w + (back ? 1 : 0), () => dress(w, back));
  if (HAT && !/bow|wreath|crown/.test(w)) put(HAT, () => dress(HAT));
  g.restore();
}
function burstRays(x, y, s, a = 1) {
  if (a <= 0) return;
  g.save();
  g.globalAlpha = Math.min(1, a);
  spr('rays', [-150, -150, 300, 300], x, y, s * (1 + (calm ? 0 : Math.sin(T * 4) * 0.035)), () => {
    const C = ['#fbd02c', '#ff8f3a', '#f0475f', '#b04fa8', '#7a4fbd', '#1f8fe8', '#4fc3e8', '#6cc52f'],
      n = 34;
    g.lineWidth = 5;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + ((i + 0.5) * Math.PI) / n,
        r = i % 2 ? 142 : 122;
      g.strokeStyle = C[((i * 8) / n) | 0];
      for (const m of [-1, 1]) {
        g.beginPath();
        g.moveTo(m * 82 * Math.cos(a), 82 * Math.sin(a));
        g.lineTo(m * r * Math.cos(a), r * Math.sin(a));
        g.stroke();
      }
    }
  });
  g.restore();
}
