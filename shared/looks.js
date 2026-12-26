/* Стилі малюнків, які вибирають у налаштуваннях. Наліпки малюють самі E і P у base.js, решту стилів малює цей файл.
   Об'ємні стилі (VOLUME) кладуть світло й тінь градієнтом, пласкі (FLAT) заливають форму візерунком.
   Градієнти, візерунки й межі форм рахуємо один раз і пам'ятаємо.
   Новий плаский стиль: рядок у FLAT, назва в LOOKS (games/games.js), картинка в games/look/ і її ім'я в sw.js */
const VOLUME = ['fur', 'clay', 'balloon'];

const curve = (x, a, b, c, d) => (x.beginPath(), x.moveTo(0, 0), x.quadraticCurveTo(a, b, c, d), x.stroke());
const dot = (x, r, y = 0) => (x.beginPath(), x.arc(0, y, r, 0, TAU), x.fill());
/* count: скільки позначок на клаптику візерунка; back: наскільки світліше (> 0) чи темніше тло; cols: позначки стоять рядами;
   mark(x, q, i, c) готує i-ту позначку кольору c і повертає функцію, яка малює її біля нуля, q: випадкове число;
   rim: наскільки темніший край (або готовий колір); edge: ширина краю */
const FLAT = {
  paper: { rim: 0.45, edge: 0.3 },
  crayon: {
    rim: -0.42,
    edge: 0.42,
    back: 0.45,
    count: 150,
    mark(x, q, i, c) {
      const l = 14 + q() * 18;
      x.strokeStyle = i % 5 ? lit(c, (q() - 0.6) * 0.3) : lit(c, 0.6);
      x.lineWidth = 1.4 + q() * 1.8;
      return () => curve(x, l * 0.55, -l * 0.4, l, -l * 0.9);
    },
  },
  water: {
    rim: -0.3,
    edge: 0.3,
    back: 0.22,
    count: 26,
    mark(x, q, i, c) {
      const r = 8 + q() * 17;
      x.fillStyle = i % 2 ? 'rgba(255,255,255,.13)' : lit(c, -0.12).replace('rgb', 'rgba').replace(')', ',.16)');
      return () => dot(x, r);
    },
  },
  // петельки: два навскісні стібки галочкою
  knit: {
    rim: -0.4,
    edge: 0.4,
    back: -0.3,
    count: 130,
    cols: 10,
    mark: (x, q, i, c) => () => {
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(s * 3.4, -3.4);
        x.lineTo(s * 0.9, 3);
        x.lineWidth = 4;
        x.strokeStyle = c;
        x.stroke();
        x.lineWidth = 1.1;
        x.strokeStyle = lit(c, 0.4);
        x.stroke();
      }
    },
  },
  wood: {
    rim: -0.45,
    edge: 0.5,
    back: 0,
    count: 34,
    mark(x, q, i) {
      const l = 40 + q() * 50,
        s = (q() - 0.5) * 7;
      x.strokeStyle = i % 3 ? 'rgba(80,40,10,.2)' : 'rgba(255,240,200,.24)';
      x.lineWidth = 0.8 + q() * 1.6;
      return () => curve(x, l / 2, s, l, 0);
    },
  },
  // світліші й темніші уламки скла
  glass: {
    rim: -0.8,
    edge: 0.8,
    back: 0.1,
    count: 18,
    mark(x, q, i) {
      const corners = Array.from({ length: 3 }, () => [(q() - 0.5) * 66, (q() - 0.5) * 66]);
      x.fillStyle = i % 2 ? 'rgba(255,255,255,.2)' : 'rgba(20,10,60,.08)';
      return () => (x.beginPath(), corners.forEach((p) => x.lineTo(...p)), x.fill());
    },
  },
  felt: {
    rim: -0.18,
    edge: 1,
    back: 0,
    count: 420,
    mark(x, q, i) {
      const a = (q() - 0.5) * 9,
        b = (q() - 0.5) * 9;
      x.strokeStyle = i % 2 ? 'rgba(255,255,255,.17)' : 'rgba(30,10,30,.11)';
      x.lineWidth = 0.9;
      return () => curve(x, a, b, b, -a);
    },
  },
  mosaic: {
    rim: -0.5,
    edge: 0.45,
    back: -0.4,
    count: 144,
    cols: 12,
    mark(x, q, i, c) {
      x.fillStyle = lit(c, (q() - 0.45) * 0.5);
      return () => x.fillRect(-3.4, -3.4, 6.8, 6.8);
    },
  },
  // хрестики по світлій канві
  stitch: {
    rim: -0.4,
    edge: 0.35,
    back: 0.6,
    count: 144,
    cols: 12,
    mark(x, q, i, c) {
      x.strokeStyle = lit(c, (q() - 0.6) * 0.25);
      x.lineWidth = 2.6;
      return () => {
        x.beginPath();
        x.moveTo(-2.9, -2.9);
        x.lineTo(2.9, 2.9);
        x.moveTo(2.9, -2.9);
        x.lineTo(-2.9, 2.9);
        x.stroke();
      };
    },
  },
  comic: {
    rim: -0.9,
    edge: 0.9,
    back: 0.12,
    count: 144,
    cols: 12,
    mark(x, q, i, c) {
      x.fillStyle = lit(c, -0.2);
      return () => dot(x, 2.2);
    },
  },
  bricks: {
    rim: -0.45,
    edge: 0.4,
    back: -0.3,
    count: 36,
    cols: 6,
    mark: (x, q, i, c) => () => {
      x.fillStyle = c;
      x.fillRect(-7.4, -7.4, 14.8, 14.8);
      x.fillStyle = lit(c, -0.3);
      dot(x, 4.6, 1.3);
      x.fillStyle = lit(c, 0.28);
      dot(x, 4.6);
    },
  },
  // воскова крейда: крізь колір проглядає папір; вушка веселкові, на очах вії (pets.js)
  rainbow: {
    rim: '#45404a',
    edge: 0.75,
    back: 0,
    count: 230,
    mark(x, q) {
      const a = (q() - 0.5) * 6,
        b = (q() - 0.5) * 6;
      x.strokeStyle = 'rgba(255,255,255,.55)';
      x.lineWidth = 0.7 + q() * 0.8;
      return () => curve(x, a, b, a + b, b - a);
    },
  },
};
const chosen = read('veselka-look');
let art = VOLUME.includes(chosen) || Object.hasOwn(FLAT, chosen ?? '') ? chosen : '', // порожньо: звичайні наліпки
  deep = VOLUME.includes(art),
  flat = FLAT[art];
let fur = false; // чи пухнасте те, що малюємо

/* ---------- кольори, візерунки, градієнти ---------- */
// колір світліший (k > 0) або темніший (k < 0)
const lit = (c, k) => {
  const h = c.length == 4 ? c.replace(/\w/g, '$&$&') : c;
  return `rgb(${[1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16);
    return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k));
  })})`;
};
// пам'ятає створене за ключем; обриси, що змінюються щокадру, не мають збиратися без кінця
const memo = (limit) => {
  const all = new Map();
  return (key, make) => {
    if (!all.has(key)) {
      if (all.size >= limit) all.clear();
      all.set(key, make());
    }
    return all.get(key);
  };
};
const swatches = memo(300),
  gradients = memo(900);
// клаптик візерунка 96×96; позначку на краю повторюємо з усіх боків, тож клаптики сходяться без швів
function swatch(key, { count, cols, mark }, c, back) {
  return swatches(key + c + back, () => {
    const size = 96,
      tile = document.createElement('canvas'),
      x = tile.getContext('2d'),
      q = rnd(7);
    tile.width = tile.height = size;
    if (back) ((x.fillStyle = back), x.fillRect(0, 0, size, size));
    x.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const X = cols ? ((i % cols) + 0.5) * (size / cols) : q() * size,
        Y = cols ? (Math.floor(i / cols) + 0.5) * ((size * cols) / count) : q() * size,
        paint = mark(x, q, i, c);
      for (const [dx, dy] of [
        [0, 0],
        [size, 0],
        [-size, 0],
        [0, size],
        [0, -size],
      ]) {
        x.setTransform(1, 0, 0, 1, X + dx, Y + dy);
        paint();
      }
    }
    return g.createPattern(tile, 'repeat');
  });
}
const pattern = (c) => (flat.mark ? swatch(art, flat, c, lit(c, flat.back)) : c);
const rimOf = (c) => (typeof flat.rim == 'string' ? flat.rim : lit(c, flat.rim));
// світло падає згори ліворуч; у надувних різкий відблиск і світлий край
const SHINE = [
  [0, 0.9],
  [0.1, 0.8],
  [0.2, 0.12],
  [0.5, 0],
  [0.86, -0.32],
  [1, -0.05],
];
function shaded(c, gradient) {
  const dark = c == INK,
    stops =
      art == 'balloon'
        ? SHINE.map(([at, k]) => [at, dark ? k * 0.6 : k])
        : [
            [0, dark ? 0.25 : 0.42],
            [0.45, 0],
            [1, -0.38],
          ];
  for (const [at, k] of stops) gradient.addColorStop(at, lit(c, k));
  return gradient;
}
const sphere = (c) => gradients(c, () => shaded(c, g.createRadialGradient(-0.35, -0.5, 0.05, -0.1, -0.12, 1.15)));
const slope = (d, c) =>
  gradients(c + d, () => {
    const { x, y, width, height } = bounds(d);
    return shaded(c, g.createLinearGradient(x + width * 0.25, y, x + width * 0.75, y + height));
  });
// межі обрису знає лише браузер
let ruler;
const bounds = (d) => {
  if (!ruler) {
    document.body.insertAdjacentHTML(
      'beforeend',
      '<svg aria-hidden="true" style="position:absolute;width:0;height:0;visibility:hidden"><path/></svg>',
    );
    ruler = document.body.lastElementChild.firstElementChild;
  }
  ruler.setAttribute('d', d);
  return ruler.getBBox();
};

/* ---------- що лежить поверх кольору в об'ємних стилях ---------- */
const HAIR = {
  count: 520,
  mark(x, q, i) {
    const l = 7 + q() * 8,
      s = (q() - 0.5) * 5;
    x.strokeStyle = i % 2 ? 'rgba(255,255,255,.2)' : 'rgba(40,20,10,.17)';
    x.lineWidth = 0.7 + q() * 0.8;
    return () => curve(x, s, l / 2, s * 0.4, l);
  },
};
// сліди пальців на пластиліні
const DENTS = {
  count: 26,
  mark(x, q, i) {
    const l = 14 + q() * 16,
      s = (q() - 0.5) * 16;
    x.strokeStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(30,10,30,.1)';
    x.lineWidth = 2 + q() * 3;
    return () => curve(x, l / 2, s, l, s * 0.3);
  },
};
const texture = (hairy) => (hairy ? swatch('hair', HAIR, '', '') : art == 'clay' ? swatch('dents', DENTS, '', '') : null);
// пухнастий край: штрихи впоперек обрису
function fringe(c, stroke) {
  g.save();
  g.lineCap = 'butt';
  g.lineWidth = 8;
  g.strokeStyle = lit(c, -0.12);
  g.setLineDash([1.6, 2.1, 1.1, 2.6]);
  stroke();
  g.restore();
}

/* ---------- веселкові вушка: смуги зверху вниз від y до z на формі, яку малює f ---------- */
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

/* ---------- самі форми; glue == 3 означає, що E і P малюють вибраним стилем ---------- */
const volume = (f) => {
  const was = glue;
  glue = 3;
  f();
  glue = was;
};
const shifted = (x, y, f) => {
  g.save();
  g.translate(x, y);
  f();
  g.restore();
};
// тінь від клаптика паперу, що лежить на попередньому
const shadow = (alpha, f) =>
  shifted(gw * 0.5, gw * 0.9, () => {
    g.strokeStyle = g.fillStyle = `rgba(40,24,60,${alpha})`;
    f();
  });
// fill і stroke заливають та обводять готову форму
function paintFlat(c, fill, stroke) {
  if (c == INK) return ((g.fillStyle = c), fill());
  if (art == 'paper') shadow(0.13, () => ((g.lineWidth = gw * 0.7), fill(), stroke()));
  if (bands) ((g.fillStyle = striped(c)), fill());
  g.fillStyle = bands ? swatch('bands', flat, '', '') : pattern(c);
  fill();
  g.strokeStyle = rimOf(c);
  g.lineWidth = gw * flat.edge;
  stroke();
  // шов ниткою по краю
  if (art == 'felt')
    shifted(0, 0, () => {
      g.setLineDash([gw * 1.2, gw]);
      g.strokeStyle = lit(c, 0.65);
      g.lineWidth = gw * 0.3;
      stroke();
    });
  // олівцем обводять двічі, і лінії трохи не збігаються
  if (art == 'crayon') shifted(gw * 0.3, -gw * 0.22, () => ((g.lineWidth = gw * 0.22), stroke()));
}
function lookOval(x, y, rx, ry, c, r) {
  const oval = () => (g.beginPath(), g.ellipse(x, y, rx, ry, r, 0, TAU));
  oval();
  if (!deep)
    return paintFlat(
      c,
      () => g.fill(),
      () => g.stroke(),
    );
  const hairy = fur && Math.min(rx, ry) > 17 && c != INK && c != '#fff';
  if (hairy) fringe(c, () => g.stroke());
  // градієнт один на колір, тож розтягуємо коло
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(rx, ry);
  g.fillStyle = sphere(c);
  g.beginPath();
  g.arc(0, 0, 1, 0, TAU);
  g.fill();
  g.restore();
  const over = texture(hairy);
  if (!over) return;
  oval();
  g.fillStyle = over;
  g.fill();
}
function lookPath(d, p, fill, line, w) {
  if (fill && !inked(fill)) ((g.fillStyle = fill), g.fill(p));
  else if (fill && deep) {
    const hairy = fur && fill != INK,
      over = texture(hairy);
    if (hairy) fringe(fill, () => g.stroke(p));
    g.fillStyle = slope(d, fill);
    g.fill(p);
    if (over) ((g.fillStyle = over), g.fill(p));
    if (line == INK) ((line = lit(fill, -0.5)), (w *= 0.45)); // замість контуру ледь помітний край
  } else if (fill) {
    paintFlat(
      fill,
      () => g.fill(p),
      () => g.stroke(p),
    );
    if (line == INK) return;
  }
  if (line) lookLine(p, line, w, !fill && w >= 9 && inked(line) && line != INK);
}
// thick: товста лінія це трубка, у неї є край і середина
function lookLine(p, c, w, thick) {
  const stroke = (color, width) => ((g.strokeStyle = color), (g.lineWidth = width), g.stroke(p));
  if (thick && art == 'paper') shadow(0.18, () => ((g.lineWidth = w), g.stroke(p)));
  if (!thick || art == 'paper') return stroke(c, w);
  if (!deep) {
    stroke(rimOf(c), w);
    return stroke(pattern(c), Math.max(w * 0.5, w - gw * 2 * flat.edge));
  }
  stroke(lit(c, -0.32), w);
  stroke(lit(c, 0), w * 0.74);
  stroke(lit(c, 0.3), w * 0.28);
}

/* ---------- відбитки: хутро й візерунки дорогі, тож тварину малюємо раз на окреме полотно, а далі копіюємо ---------- */
const stamps = new Map(),
  ROOM = 12e6; // стільки точок тримаємо в пам'яті (близько 48 МБ), більше старі телефони не дають
let taken = 0;
// box: [x, y, ширина, висота] малюнка f
function stamp(key, [x, y, w, h], f) {
  const m = g.getTransform(),
    q = Math.max(0.25, Math.ceil(Math.hypot(m.a, m.b) * 4) / 4); // чверті, щоб не робити нового полотна на кожен крок росту
  key += '|' + q;
  let c = stamps.get(key);
  if (!c) {
    if (taken > ROOM) (stamps.clear(), (taken = 0));
    c = document.createElement('canvas');
    c.width = Math.ceil(w * q);
    c.height = Math.ceil(h * q);
    taken += c.width * c.height;
    const screen = g;
    g = c.getContext('2d');
    g.setTransform(q, 0, 0, q, -x * q, -y * q);
    g.lineCap = g.lineJoin = 'round';
    f();
    g = screen;
    stamps.set(key, c);
  }
  g.drawImage(c, x, y, w, h);
}
