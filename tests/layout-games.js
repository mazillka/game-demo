// Layout check of the main page and every game except the hidden one; run in the page like layout.js
async () => {
  const q = (i) => document.getElementById(i),
    bad = [],
    W = innerWidth,
    H = innerHeight,
    w = (t) => new Promise((r) => setTimeout(r, t));
  await document.fonts.ready;
  const inb = (n, s) =>
    document.querySelectorAll(s).forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.width && (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1)) bad.push([n, e.id || e.textContent]);
    });
  const over = (a, b) => {
    const x = a.getBoundingClientRect(),
      y = b.getBoundingClientRect();
    return x.width && y.width && x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom;
  };
  if (q('set')) {
    inb('main', '#gear');
    document.querySelectorAll('#all *').forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.width && (r.left < -1 || r.right > W + 1 || r.top < -1)) bad.push(['main', e.textContent]);
    });
    document.body.scrollTo(0, 1e5);
    if ([...document.querySelectorAll('#all a')].at(-1).getBoundingClientRect().bottom > H + 1) bad.push('main does not scroll');
    document.body.scrollTo(0, 0);
    for (const l of ['tip']) q(l).hidden = true;
    if (over(document.querySelector('h1'), q('gear'))) bad.push('h1 over gear');
    q('gear').click();
    inb('set', '#set');
    for (const [b, d] of [
      ['repb', 'report'],
      ['recb', 'rec'],
    ]) {
      q(b).click();
      await w(50);
      inb(d, '#' + d + ',#' + d + ' .go');
      for (const e of document.querySelectorAll('#' + d + ' button'))
        if (e.scrollWidth > e.clientWidth + 1) bad.push([d, 'text cut', e.textContent]);
      q(d).close();
    }
    for (const e of document.querySelectorAll('#set button'))
      if (e.scrollWidth > e.clientWidth + 1) bad.push(['set', 'text cut', e.textContent]);
    const r = q('set').scrollHeight - q('set').clientHeight;
    return { size: [W, H], zoom: U, setScrollsBy: r, problems: bad };
  }
  if (window.level) {
    const M = level,
      over2 = () => {
        for (const i of ['hub', 'snd', 'low']) if (over(document.querySelector('h1'), q(i))) bad.push('h1 over ' + i);
      };
    inb('title', '#title *,#snd');
    over2();
    const p = (n, x, y, r) => {
      if (x - r < -2 || y - r < -2 || x + r > W + 2 || y + r > H + 2) bad.push([n, x | 0, y | 0, r | 0]);
    };
    for (let i = 0; i < M.LEVELS.length; i++) {
      M.begin(i);
      await w(20);
      inb('card' + i, '#card,#card button');
      if (q('card').scrollHeight > q('card').clientHeight + 1) bad.push(['card' + i, 'scrolls']);
      q('ok').click();
      for (let j = 0; j < 30; j++) M.step(0.05);
      M.draw();
      const s = M.s;
      for (const e of s.spots || [])
        e.r
          ? p('button', e.x, e.y, e.r)
          : 'who' in e
            ? p('hide', e.x, e.y - 50 * s.S, 60 * s.S)
            : p('spot', s.X + e.x * s.S, s.Y + e.y * s.S, 10);
      for (const e of s.pieces || [])
        (p('piece', e.hx, e.hy, s.size * s.small * 0.6), s.size * s.small < 34 && bad.push(['small piece', i]));
      for (const e of s.clothes || []) (p('clothes', e.hx, e.hy, e.r), e.r < 22 && bad.push(['small clothes', i, e.r]));
      for (const e of s.things || []) (p('thing', e.hx, e.hy, 46 * e.s), e.s < 0.42 && bad.push(['small thing', i, e.s]));
      for (const e of s.boxes || []) p('box', e.x, e.y, 44 * e.s);
      for (const e of s.holes || []) p('hole', e.x, e.y, e.r * 0.75);
      if ((s.spots || []).some((e) => e.r < 26)) bad.push(['small buttons', i]);
      for (const f of s.frogs || []) p('frog', f.x, f.y - 45 * s.S, 50 * s.S);
      if (s.spot && s.total)
        for (let j = 0; j < s.total; j++) {
          const a = s.spot(j);
          p('star', a.x, a.y, 20 * s.S);
        }
      for (const e of s.pots || []) p('pot', e.x, e.y, 18);
      for (const e of s.tiles || []) p('card', e.x, e.y, s.B / 2);
      for (const e of s.slots || []) p('slot', e.x, e.y, s.A / 2);
      if (s.tiles && s.B < 64) bad.push(['small cards', s.B | 0]);
    }
    q('home').click();
    return { size: [W, H], game: location.pathname, problems: bad };
  }
  const M = window.garage || window.mole,
    n = (M.CARS || M.LEVELS).length;
  inb('title', '#title *,#snd');
  for (const i of ['hub', 'snd', 'low']) if (over(document.querySelector('h1'), q(i))) bad.push('h1 over ' + i);
  if (over(q('low'), q('hub'))) bad.push('low over hub');
  for (let i = 0; i < n; i++) {
    M.begin(i);
    await w(20);
    inb('card' + i, '#card,#card button');
    if (q('card').scrollHeight > q('card').clientHeight + 1) bad.push(['card' + i, 'scrolls']);
    if (window.garage) {
      q('ok').click();
      for (let j = 0; j < 30; j++) M.step(0.05);
      const R = (p) => (p.k == 'big' ? 50 : p.k == 'bucket' ? 70 : 48) * M.Z * 0.95;
      for (const p of M.s.parts) {
        if (p.x - 30 < 0 || p.x + 30 > W || p.y + 30 > H || p.y - 30 < 0) bad.push(['part out', i, p.k]);
      }
      for (const a of M.s.parts)
        for (const b of M.s.parts)
          if (a != b && Math.hypot(a.x - b.x, a.y - b.y) < 52)
            bad.push(['parts close', i, a.k, b.k, Math.hypot(a.x - b.x, a.y - b.y) | 0]);
      for (const s of M.CARS[i].slots) {
        const o = M.spotOf(s);
        if (o.x < 20 || o.x > W - 20 || o.y < 20) bad.push(['slot out', i, s[0]]);
      }
      for (let k = 0; k < 9; k++) {
        q('c').dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
      }
      inb('paint', '#bar *');
    }
    q('card').close();
  }
  const kinds = window.garage ? ['abc', 'cnt', 'hue'] : ['abc', 'num', 'hue'];
  for (const k of kinds) {
    lessons.setStep(k, 5);
    M.lesson(k);
    await w(20);
    inb('lesson ' + k, '#card,#card button');
    q('ok').click();
    for (let j = 0; j < 20; j++) M.step(0.05);
    M.draw();
    inb('lesson play ' + k, '#bar *,#home,#snd');
    for (const p of M.s.parts || []) {
      if (
        p.x - 36 * 1 < 0 ||
        p.x + 36 > W ||
        p.y + 36 > H ||
        (!q('bar').hidden && W < H && p.y + 40 > q('bar').getBoundingClientRect().top)
      )
        bad.push(['lesson part', k, p.x | 0, p.y | 0]);
    }
    lessons.setStep(k, 0);
    M.lesson(k);
    q('card').close();
  }
  q('home').click();
  return { size: [W, H], problems: bad };
};
