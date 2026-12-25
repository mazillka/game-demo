/* Спільне для всіх ігор, крім «Киці Веселки». Кожна гра сама має функції home(), step(dt), draw() і resize(). */
const cv = $('c'),
  TAU = Math.PI * 2,
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let g = cv.getContext('2d', { alpha: false }),
  bits = []; // папірці, що розлітаються
/* ---------- малювання: паперова аплікація ---------- */
let W, H, C, DPR; // C: одиниця розміру, від неї рахують усе інше
function burst(x, y, n, colors) {
  for (let i = 0; i < (calm ? n >> 2 : n); i++) {
    const a = Math.random() * TAU,
      v = C * (1 + Math.random() * 3);
    bits.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - C * 2,
      l: 0.6 + Math.random() * 0.5,
      c: colors[i % colors.length],
    });
  }
}
function confetti(dt) {
  bits = bits.filter((b) => {
    b.l -= dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vy += C * 14 * dt;
    return b.l > 0;
  });
}
function confettiDraw() {
  for (const b of bits) {
    g.globalAlpha = Math.min(1, b.l * 2);
    E(b.x, b.y, C * 0.07, C * 0.07, b.c);
  }
  g.globalAlpha = 1;
}
const INK = '#2f2a4a';
/* Тваринки намальовані як наліпки: біла облямівка, темний контур, а тоді сам малюнок.
   sticker(f, w) малює те саме двічі: спершу облямівку, потім тварину з контуром завтовшки w */
let glue = 0, // 1: облямівка, 2: контур
  gw = 6;
const inked = (c) => c.length == 7 || c.length == 4; // рум'янець і сяйво напівпрозорі, їм контур не потрібен
const sticker =
  (f, w = 6) =>
  (...a) => {
    if (glue) return f(...a);
    gw = w;
    if (art) return volume(() => f(...a));
    for (glue = 1; glue < 3; glue++) f(...a);
    glue = 0;
  };
/* Інші стилі малюнків, їх вибирають у налаштуваннях. Наліпки малює звичайний E і P, решту: ball3 і path3.
   fur: як справжні (світло, хутро), clay: пластилін, crayon: олівці, water: акварель, paper: аплікація,
   knit: в'язання, wood: дерево, glass: вітраж, balloon: надувні,
   felt: фетр, mosaic: мозаїка, stitch: вишивка, comic: комікс, bricks: кубики,
   rainbow: воскова крейда з веселковими вушками й віями.
   Градієнти й візерунки рахуємо один раз на колір і форму */
const ART = [
    'fur',
    'clay',
    'crayon',
    'water',
    'paper',
    'knit',
    'wood',
    'glass',
    'balloon',
    'felt',
    'mosaic',
    'stitch',
    'comic',
    'bricks',
    'rainbow',
  ],
  art = ART.includes(read('veselka-look')) ? read('veselka-look') : '',
  deep = ['fur', 'clay', 'balloon'].includes(art); // об'ємні, решта пласкі
let fur = false; // чи пухнасте те, що малюємо
const volume = (f) => {
  const was = glue;
  glue = 3;
  f();
  glue = was;
};
// колір світліший (k > 0) або темніший (k < 0)
const lit = (c, k) => {
  const h = c.length == 4 ? c.replace(/\w/g, '$&$&') : c;
  return `rgb(${[1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16);
    return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k));
  })})`;
};
const paints = new Map();
function paint3(key, c, make) {
  let q = paints.get(key);
  if (q) return q;
  if (paints.size > 900) paints.clear(); // обриси, що змінюються щокадру, не мають збиратися без кінця
  q = make();
  if (art == 'balloon') {
    // блискуча гума: різкий відблиск і світлий край
    [0.9, 0.8, 0.12, 0, -0.32, -0.05].forEach((k, i) =>
      q.addColorStop([0, 0.1, 0.2, 0.5, 0.86, 1][i], lit(c, c == INK ? k * 0.6 : k)),
    );
    paints.set(key, q);
    return q;
  }
  q.addColorStop(0, lit(c, c == INK ? 0.25 : 0.42));
  q.addColorStop(0.45, c);
  q.addColorStop(1, lit(c, -0.38));
  paints.set(key, q);
  return q;
}
const sphere = (c) => paint3(c, c, () => g.createRadialGradient(-0.35, -0.5, 0.05, -0.1, -0.12, 1.15));
// межі обрису: питаємо в браузера один раз
let ruler;
const bounds = (d) => {
  if (!ruler) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden';
    s.setAttribute('aria-hidden', 'true');
    s.append((ruler = document.createElementNS('http://www.w3.org/2000/svg', 'path')));
    document.body.append(s);
  }
  ruler.setAttribute('d', d);
  return ruler.getBBox();
};
const slope = (d, c) =>
  paint3(c + d, c, () => {
    const b = bounds(d);
    return g.createLinearGradient(b.x + b.width * 0.25, b.y, b.x + b.width * 0.75, b.y + b.height);
  });
// клаптик 96×96, яким заливаємо форму: n штрихів чи плям, one(x, q) малює одну біля нуля, cols кладе їх рядами; краї клаптика збігаються
const stuffs = new Map();
function tile3(key, n, one, back, cols) {
  let p = stuffs.get(key);
  if (p) return p;
  if (stuffs.size > 300) stuffs.clear();
  const c = document.createElement('canvas'),
    x = c.getContext('2d'),
    q = rnd(7);
  c.width = c.height = 96;
  if (back) ((x.fillStyle = back), x.fillRect(0, 0, 96, 96));
  x.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const X = cols ? ((i % cols) + 0.5) * (96 / cols) : q() * 96,
      Y = cols ? (Math.floor(i / cols) + 0.5) * ((96 * cols) / n) : q() * 96,
      form = one(x, q, i);
    for (const [a, b] of [
      [0, 0],
      [96, 0],
      [-96, 0],
      [0, 96],
      [0, -96],
    ]) {
      x.setTransform(1, 0, 0, 1, X + a, Y + b);
      form();
    }
  }
  stuffs.set(key, (p = g.createPattern(c, 'repeat')));
  return p;
}
const curve = (x, ...p) => (x.beginPath(), x.moveTo(0, 0), x.quadraticCurveTo(...p), x.stroke());
const hair = () =>
  tile3('hair', 520, (x, q, i) => {
    const l = 7 + q() * 8,
      s = (q() - 0.5) * 5;
    x.strokeStyle = i % 2 ? 'rgba(255,255,255,.2)' : 'rgba(40,20,10,.17)';
    x.lineWidth = 0.7 + q() * 0.8;
    return () => curve(x, s, l / 2, s * 0.4, l);
  });
// сліди пальців на пластиліні
const dents = () =>
  tile3('dents', 26, (x, q, i) => {
    const l = 14 + q() * 16,
      s = (q() - 0.5) * 16;
    x.strokeStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(30,10,30,.1)';
    x.lineWidth = 2 + q() * 3;
    return () => curve(x, l / 2, s, l, s * 0.3);
  });
const chalk = (c) =>
  tile3(
    'chalk' + c,
    150,
    (x, q, i) => {
      const l = 14 + q() * 18;
      x.strokeStyle = i % 5 ? lit(c, (q() - 0.6) * 0.3) : lit(c, 0.6);
      x.lineWidth = 1.4 + q() * 1.8;
      return () => curve(x, l * 0.55, -l * 0.4, l, -l * 0.9);
    },
    lit(c, 0.45),
  );
const wash3 = (c) =>
  tile3(
    'wash' + c,
    26,
    (x, q, i) => {
      const r = 8 + q() * 17;
      x.fillStyle = i % 2 ? 'rgba(255,255,255,.13)' : lit(c, -0.12).replace(')', ',.16)').replace('rgb', 'rgba');
      return () => (x.beginPath(), x.arc(0, 0, r, 0, TAU), x.fill());
    },
    lit(c, 0.22),
  );
// петельки: два навскісні стібки галочкою
const knit = (c) =>
  tile3(
    'knit' + c,
    130,
    (x) => () => {
      for (const s of [-1, 1]) {
        x.lineWidth = 4;
        x.strokeStyle = c;
        x.beginPath();
        x.moveTo(s * 3.4, -3.4);
        x.lineTo(s * 0.9, 3);
        x.stroke();
        x.lineWidth = 1.1;
        x.strokeStyle = lit(c, 0.4);
        x.stroke();
      }
    },
    lit(c, -0.3),
    10,
  );
const wood = (c) =>
  tile3(
    'wood' + c,
    34,
    (x, q, i) => {
      const l = 40 + q() * 50,
        s = (q() - 0.5) * 7;
      x.strokeStyle = i % 3 ? 'rgba(80,40,10,.2)' : 'rgba(255,240,200,.24)';
      x.lineWidth = 0.8 + q() * 1.6;
      return () => curve(x, l / 2, s, l, 0);
    },
    c,
  );
// скельця вітража: світліші й темніші уламки
const glass = (c) =>
  tile3(
    'glass' + c,
    18,
    (x, q, i) => {
      const p = Array.from({ length: 3 }, () => [(q() - 0.5) * 66, (q() - 0.5) * 66]);
      x.fillStyle = i % 2 ? 'rgba(255,255,255,.2)' : 'rgba(20,10,60,.08)';
      return () => (x.beginPath(), p.forEach((a) => x.lineTo(...a)), x.fill());
    },
    lit(c, 0.1),
  );
const felt = (c) =>
  tile3(
    'felt' + c,
    420,
    (x, q, i) => {
      const a = (q() - 0.5) * 9,
        b = (q() - 0.5) * 9;
      x.strokeStyle = i % 2 ? 'rgba(255,255,255,.17)' : 'rgba(30,10,30,.11)';
      x.lineWidth = 0.9;
      return () => curve(x, a, b, b, -a);
    },
    c,
  );
const mosaic = (c) =>
  tile3(
    'mosaic' + c,
    144,
    (x, q) => {
      const k = lit(c, (q() - 0.45) * 0.5);
      return () => ((x.fillStyle = k), x.fillRect(-3.4, -3.4, 6.8, 6.8));
    },
    lit(c, -0.4),
    12,
  );
// вишивка хрестиком по світлій канві
const stitch = (c) =>
  tile3(
    'stitch' + c,
    144,
    (x, q) => {
      const k = lit(c, (q() - 0.6) * 0.25);
      return () => {
        x.strokeStyle = k;
        x.lineWidth = 2.6;
        x.beginPath();
        x.moveTo(-2.9, -2.9);
        x.lineTo(2.9, 2.9);
        x.moveTo(2.9, -2.9);
        x.lineTo(-2.9, 2.9);
        x.stroke();
      };
    },
    lit(c, 0.6),
    12,
  );
const comic = (c) =>
  tile3(
    'comic' + c,
    144,
    (x) => () => ((x.fillStyle = lit(c, -0.2)), x.beginPath(), x.arc(0, 0, 2.2, 0, TAU), x.fill()),
    lit(c, 0.12),
    12,
  );
const bricks = (c) =>
  tile3(
    'bricks' + c,
    36,
    (x) => () => {
      x.fillStyle = c;
      x.fillRect(-7.4, -7.4, 14.8, 14.8);
      for (const [y, k] of [
        [1.3, -0.3],
        [0, 0.28],
      ]) {
        x.fillStyle = lit(c, k);
        x.beginPath();
        x.arc(0, y, 4.6, 0, TAU);
        x.fill();
      }
    },
    lit(c, -0.3),
    6,
  );
// воскова крейда: крізь колір проглядає папір
const wax = (c) =>
  tile3(
    'wax' + c,
    230,
    (x, q) => {
      const a = (q() - 0.5) * 6,
        b = (q() - 0.5) * 6;
      x.strokeStyle = 'rgba(255,255,255,.55)';
      x.lineWidth = 0.7 + q() * 0.8;
      return () => curve(x, a, b, a + b, b - a);
    },
    c,
  );
// смуги веселки зверху вниз від y до z; f малює форму, яка їх отримає
let bands = null;
const rainy = (y, z, f) => {
  if (art == 'rainbow' && glue == 3) bands = [y, z];
  f();
  bands = null;
};
const striped = (c) => {
  const q = g.createLinearGradient(0, bands[0], 0, bands[1]);
  ['#ef4a5f', '#ff9a45', '#ffd84a', c].forEach((k, i) => (q.addColorStop(i / 4, k), q.addColorStop((i + 1) / 4, k)));
  return q;
};
const rim = (c, k) => (art == 'rainbow' ? '#45404a' : lit(c, k));
// пласкі стилі: чим заливати, наскільки темніший край і який він завширшки
const FLAT = {
  crayon: [chalk, -0.42, 0.42],
  water: [wash3, -0.3, 0.3],
  paper: [(c) => c, 0.45, 0.3],
  knit: [knit, -0.4, 0.4],
  wood: [wood, -0.45, 0.5],
  glass: [glass, -0.8, 0.8],
  felt: [felt, -0.18, 1],
  mosaic: [mosaic, -0.5, 0.45],
  stitch: [stitch, -0.4, 0.35],
  comic: [comic, -0.9, 0.9],
  bricks: [bricks, -0.45, 0.4],
  rainbow: [wax, 0, 0.75],
};
// пухнастий край: штрихи впоперек обрису
function fringe(c, path) {
  g.save();
  g.lineCap = 'butt';
  g.lineWidth = 8;
  g.strokeStyle = lit(c, -0.12);
  g.setLineDash([1.6, 2.1, 1.1, 2.6]);
  path ? g.stroke(path) : g.stroke();
  g.restore();
}
// хутро дороге, тож пухнасту тварину малюємо раз на окреме полотно, а далі копіюємо; box: [x, y, ширина, висота]
const stamps = new Map();
function stamp(key, [x, y, w, h], f) {
  const m = g.getTransform(),
    q = Math.max(0.25, Math.ceil(Math.hypot(m.a, m.b) * 4) / 4), // чверті, щоб не робити нового полотна на кожен крок росту
    k = `${key}|${q}`;
  let c = stamps.get(k);
  if (!c) {
    if (stamps.size > 40) stamps.clear();
    c = document.createElement('canvas');
    c.width = Math.ceil(w * q);
    c.height = Math.ceil(h * q);
    const screen = g;
    g = c.getContext('2d');
    g.setTransform(q, 0, 0, q, -x * q, -y * q);
    g.lineCap = g.lineJoin = 'round';
    f();
    g = screen;
    stamps.set(k, c);
  }
  g.drawImage(c, x, y, w, h);
}
function ball3(x, y, rx, ry, c, r) {
  const oval = () => (g.beginPath(), g.ellipse(x, y, rx, ry, r, 0, TAU));
  if (!deep) {
    oval();
    return flat3(
      c,
      () => g.fill(),
      () => g.stroke(),
    );
  }
  const hairy = fur && Math.min(rx, ry) > 17 && c != INK && c != '#fff';
  oval();
  if (hairy) fringe(c);
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(rx, ry);
  g.fillStyle = sphere(c);
  g.beginPath();
  g.arc(0, 0, 1, 0, TAU);
  g.fill();
  g.restore();
  if (!hairy && art != 'clay') return;
  oval();
  g.fillStyle = hairy ? hair() : dents();
  g.fill();
}
// пласкі стилі: fill і stroke заливають та обводять уже готову форму
function flat3(c, fill, stroke) {
  if (c == INK) return ((g.fillStyle = c), fill());
  if (art == 'paper') {
    // клаптик паперу лежить на попередньому й кидає тінь
    g.save();
    g.translate(gw * 0.5, gw * 0.9);
    g.strokeStyle = g.fillStyle = 'rgba(40,24,60,.13)';
    g.lineWidth = gw * 0.7;
    fill();
    stroke();
    g.restore();
  }
  const [stuff, dark, edge] = FLAT[art];
  if (bands) ((g.fillStyle = striped(c)), fill());
  g.fillStyle = bands ? wax('#0000') : stuff(c);
  fill();
  g.strokeStyle = rim(c, dark);
  g.lineWidth = gw * edge;
  stroke();
  if (art == 'felt') {
    // шов ниткою по краю
    g.save();
    g.setLineDash([gw * 1.2, gw]);
    g.strokeStyle = lit(c, 0.65);
    g.lineWidth = gw * 0.3;
    stroke();
    g.restore();
  }
  if (art != 'crayon') return;
  // олівцем обводять двічі, і лінії трохи не збігаються
  g.save();
  g.translate(gw * 0.3, -gw * 0.22);
  g.lineWidth = gw * 0.22;
  stroke();
  g.restore();
}
function path3(d, p, fill, line, w) {
  if (fill && inked(fill)) {
    if (!deep) {
      flat3(
        fill,
        () => g.fill(p),
        () => g.stroke(p),
      );
      if (line == INK) line = null;
    } else {
      const hairy = fur && fill != INK;
      if (hairy) fringe(fill, p);
      g.fillStyle = slope(d, fill);
      g.fill(p);
      if (hairy || art == 'clay') ((g.fillStyle = hairy ? hair() : dents()), g.fill(p));
      if (line == INK) ((line = lit(fill, -0.5)), (w *= 0.45)); // замість контуру ледь помітний край
    }
  } else if (fill) ((g.fillStyle = fill), g.fill(p));
  if (!line) return;
  const thick = !fill && w >= 9 && inked(line) && line != INK;
  if (thick && art == 'paper') {
    g.save();
    g.translate(gw * 0.5, gw * 0.9);
    g.strokeStyle = 'rgba(40,24,60,.18)';
    g.lineWidth = w;
    g.stroke(p);
    g.restore();
  }
  g.strokeStyle = thick && art != 'paper' ? rim(line, deep ? -0.32 : FLAT[art][1]) : line;
  g.lineWidth = w;
  g.stroke(p);
  if (!thick || art == 'paper') return;
  if (!deep) {
    g.strokeStyle = FLAT[art][0](line);
    g.lineWidth = Math.max(w * 0.5, w - gw * 2 * FLAT[art][2]);
    return g.stroke(p);
  }
  // товста лінія це трубка: край темний, середина світла
  for (const [k, s] of [
    [0, 0.74],
    [0.3, 0.28],
  ]) {
    g.strokeStyle = lit(line, k);
    g.lineWidth = w * s;
    g.stroke(p);
  }
}
function E(x, y, rx, ry, c, r = 0) {
  if (glue == 3 && inked(c) && Math.min(rx, ry) > 3) return ball3(x, y, rx, ry, c, r);
  const line = glue && inked(c);
  if (glue == 1 && !line) return;
  g.fillStyle = glue == 1 ? '#fff' : c;
  g.beginPath();
  g.ellipse(x, y, rx + (glue == 1 ? gw * 2 : 0), ry + (glue == 1 ? gw * 2 : 0), r, 0, TAU);
  g.fill();
  if (glue != 2 || !line || Math.min(rx, ry) < gw * 1.9) return;
  g.strokeStyle = INK;
  g.lineWidth = gw;
  g.stroke();
}
function P(d, fill, line, w = 5) {
  const p = shape(d);
  g.lineCap = g.lineJoin = 'round';
  if (glue == 3) return path3(d, p, fill, line, w);
  if (glue == 1) {
    g.strokeStyle = '#fff';
    g.lineWidth = (line ? w : 0) + gw * 4;
    if (inked(fill || line)) g.stroke(p);
    return;
  }
  if (glue == 2 && !fill && line != INK && w >= gw * 1.9) {
    g.strokeStyle = INK;
    g.lineWidth = w + gw * 1.6;
    g.stroke(p);
  }
  if (fill) {
    g.fillStyle = fill;
    g.fill(p);
    if (glue == 2 && !line && inked(fill)) ((line = INK), (w = gw * 0.8));
  }
  if (line) {
    g.strokeStyle = line;
    g.lineWidth = w;
    g.stroke(p);
  }
}
function at(x, y, s, f, r = 0, flip = 1) {
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(s * flip, s);
  g.lineCap = g.lineJoin = 'round';
  f();
  g.restore();
}
const eye = (x, y, r = 5) => {
  if (glue == 3 && art == 'fur') {
    // райдужка, зіниця й відблиск
    E(x, y, r * 1.35, r * 1.4, INK);
    E(x, y, r * 1.12, r * 1.17, '#8a5526');
    E(x, y, r * 0.68, r * 0.74, '#14101c');
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(x + r * 0.35, y - r * 0.45, r * 0.3, 0, TAU);
    return g.fill();
  }
  E(x, y, r, r * 1.15, INK);
  E(x + r * 0.3, y - r * 0.4, r * 0.35, r * 0.35, '#fff');
};
const rnd = (a) => () => ((a = (a * 16807) % 2147483647) - 1) / 2147483646;

// рука, що підказує
const hand = () => (
  P('M-10 -28 Q-2 -36 5 -28 L8 0 L28 6 Q36 12 32 32 L24 52 L-6 52 L-22 24 Q-24 12 -12 18 L-8 22Z', '#fff8ea', INK, 4),
  E(-3, -22, 3, 4, '#ff9fb2')
);
const tell = (t) => ($('live').textContent = t); // для екранного читача

/* ---------- вікна й кнопки ---------- */
let onOk = null,
  onAlt = null;
// «послухати завдання»: малюк ще не читає, тож може торкнутися динаміка на картці
let cardText = '';
const hear = document.createElement('button');
hear.id = 'hear';
hear.innerHTML =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9q2 3 0 6M19 6q4 6 0 12"/></svg>';
hear.setAttribute('aria-label', tr('Послухати завдання', 'Listen to the task'));
hear.onclick = () => say(cardText, true);
$('card').append(hear);
function card(title, text, ok, f, alt, fa, pic) {
  $('ct').textContent = title;
  $('cp').textContent = text;
  $('ok').textContent = ok;
  $('alt').textContent = alt;
  onOk = f;
  onAlt = fa;
  const old = g;
  g = $('pic').getContext('2d');
  g.clearRect(0, 0, 300, 200);
  pic();
  g = old;
  if (!$('card').open) $('card').showModal();
  $('ok').focus();
  tone(520, 0.12, 'sine', 0.05, 700); // поява картки чутна завжди
  cardText = `${title}. ${text}`;
  hear.hidden = !reads();
  say(cardText);
}
// гра, до якої кличемо після останнього рівня: спершу та, якої дитина ще не пробувала
const offer = () => {
  const here = location.pathname.split('/').at(-2),
    left = Object.keys(STAGES).filter((k) => k != here && passed(k) < STAGES[k]);
  return left.find((k) => !passed(k)) || left[0];
};
// картка «дякую»: далі наступний рівень, а після останнього інша гра з її значком
function ending(title, text, count, out, pic) {
  const last = lv == count - 1,
    other = last && offer();
  card(
    title,
    text + (other ? tr(' А тепер спробуй іншу гру! ', ' Now try another game! ') + tr(...TITLES[other]) + '.' : ''),
    other ? tr(...TITLES[other]) : last ? out : tr('Далі', 'Next'),
    other ? () => location.assign(`../${other}/`) : last ? leave : () => begin(lv + 1),
    !last ? tr('На початок', 'Home') : other ? out : tr('Ще раз', 'Play again'),
    last && !other ? () => begin(lv) : leave,
    pic,
  );
  if (!other) return;
  const i = new Image();
  i.alt = '';
  i.onerror = () => i.remove();
  i.src = `../${other}/icon.svg`;
  $('ok').prepend(i);
}
const close = (f) => {
  hush();
  $('card').close();
  f();
};
$('ok').onclick = () => close(onOk);
$('alt').onclick = () => close(onAlt);
$('card').oncancel = (e) => {
  e.preventDefault();
  close(onAlt);
};
// кнопка «Назад» на телефоні повертає до саду, а не виходить із гри
const leave = () => (history.state == 'dig' ? history.back() : home());
addEventListener('popstate', () => {
  if ($('card').open) $('card').close();
  home();
});
$('home').onclick = leave;
const wave = () => {
  $('wave').style.display = mute ? 'none' : '';
  $('snd').setAttribute('aria-pressed', !mute);
};
$('snd').onclick = () => {
  mute = !mute;
  hush();
  keep('veselka-mute', +mute);
  wave();
};

wave();

/* ---------- перший екран ---------- */
const numbers = (a, n) => (Array.isArray(a) ? [...new Set(a)].filter((i) => Number.isInteger(i) && i >= 0 && i < n) : []);
// новачок бачить лише «Грати»; далі з'являються кружечки з рівнями
function picker(levels, done, begin, extra = () => '') {
  const n = levels.findIndex((_, i) => !done.includes(i)),
    any = done.length > 0;
  $('play').textContent = n < 0 ? tr('Грати ще', 'Play again') : any ? tr('Далі', 'Next') : tr('Грати', 'Play');
  $('play').onclick = () => begin(n < 0 ? 0 : n);
  // гра з levels.draw(i) показує теми картинками, і всі вони відкриті одразу
  // levels.face(i): замість номерів малюнки, але відкриваються по черзі
  const face = levels.draw || levels.face;
  $('pick').hidden = !any && !levels.draw;
  $('pick').className = levels.draw
    ? levels.length > 16
      ? 'pics many'
      : 'pics'
    : levels.length > 16
      ? `strip${face ? ' faces' : ''}`
      : '';
  $('pick').replaceChildren(
    ...levels.map((L, i) => {
      const b = document.createElement('button');
      b.textContent = i + 1;
      b.disabled = !levels.draw && i > 0 && !done.includes(i - 1) && !done.includes(i);
      b.className = done.includes(i) ? 'done' : '';
      b.setAttribute(
        'aria-label',
        `${i + 1}. ${tr(...L.name)}${done.includes(i) ? tr(', пройдено', ', done') : ''}${extra(L, i)}`,
      );
      b.onclick = () => begin(i);
      if (face) {
        const c = document.createElement('canvas'),
          old = g;
        c.width = c.height = 160;
        g = c.getContext('2d');
        at(80, 80, 1.4, () => face(i));
        g = old;
        b.replaceChildren(c);
      }
      return b;
    }),
  );
  if (levels.length > 16 && !levels.draw)
    $('pick').children[Math.max(n, 0)].scrollIntoView({ block: 'nearest', inline: 'center' });
}
function titled(uk, en) {
  document.documentElement.lang = tr('uk', 'en');
  document.title = document.querySelector('h1').textContent = tr(uk, en);
  for (const [i, uk, en] of [
    ['home', 'На початок', 'Home'],
    ['snd', 'Звук', 'Sound'],
    ['hub', 'Усі ігри', 'All games'],
  ])
    $(i)?.setAttribute('aria-label', tr(uk, en));
}
document.addEventListener('visibilitychange', () => document.hidden && hush());
function run() {
  let last = 0;
  const loop = (n) => {
    const dt = Math.min(0.05, (n - last) / 1000 || 0);
    last = n;
    if (!document.hidden) {
      step(dt);
      draw();
    }
    requestAnimationFrame(loop);
  };
  addEventListener('resize', resize);
  home();
  requestAnimationFrame(loop);
}
