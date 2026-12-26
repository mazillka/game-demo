async () => {
  const q = (i) => document.getElementById(i),
    w = (ms) => new Promise((r) => setTimeout(r, ms)),
    G = window.game,
    bad = [],
    W = innerWidth,
    H = innerHeight;
  await document.fonts.ready;
  await w(300);
  const chk = (screen, sel) =>
    document.querySelectorAll(sel).forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.width && (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1))
        bad.push([screen, e.id || e.textContent, r.left | 0, r.top | 0, r.right | 0, r.bottom | 0]);
    });
  const hit = (screen, a, b) => {
    const x = q(a).getBoundingClientRect(),
      y = q(b).getBoundingClientRect();
    if (x.width && y.width && x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom)
      bad.push([screen, a + ' overlaps ' + b]);
  };
  const cont = q('cont').getBoundingClientRect();
  const out = {
    size: [W, H],
    coarse: matchMedia('(pointer:coarse)').matches,
    zoom: q('box').style.zoom,
    contPctOfWidth: Math.round((cont.width / W) * 100),
    contHeight: Math.round(cont.height),
  };
  chk('title', '#title h1,#title button');
  for (const b of ['cont', 'play', 'lv']) hit('title', 'gear', b);
  q('gear').click();
  [...q('stabs').children].forEach((b, i) => {
    b.click();
    chk('settings' + i, '#set,#set button');
    if (q('set').scrollHeight > q('set').clientHeight + 1) bad.push(['settings' + i, 'scrolls']);
  });
  q('repb').click();
  chk('report', '#report,#qx,#qt');
  q('ql')
    .querySelectorAll('button,p')
    .forEach((e) => {
      if (e.scrollWidth > e.clientWidth + 1) bad.push(['report', 'wide', e.textContent]);
    });
  q('qx').click();
  q('set').close();
  q('lv').click();
  [...q('tabs').children].forEach((b, i) => {
    b.click();
    chk('tab' + i, '#map,#tabs button,#mx');
    if (q('map').scrollWidth > q('map').clientWidth) bad.push(['tab' + i, 'scrolls sideways']);
  });
  q('house').click();
  chk('house', '#room>*');
  hit('house', 'purse', 'deco');
  hit('house', 'deco', 'out');
  q('deco').click();
  chk('shop', '#shop');
  q('px').click();
  q('out').click();
  q('gear').click();
  q('moveb').click();
  chk('move', '#move');
  if (q('move').scrollWidth > q('move').clientWidth) bad.push(['move', 'sideways']);
  q('vx').click();
  q('recb').click();
  [...q('rtabs').children].forEach((b, i) => {
    b.click();
    chk('rec' + i, '#rec,#rx,#rtabs button');
    if (b.scrollWidth > b.clientWidth + 1) bad.push(['rec tab wide', b.textContent]);
    q('rl')
      .querySelectorAll('button')
      .forEach((e) => {
        if (e.scrollWidth > e.clientWidth + 1) bad.push(['rec' + i, 'wide', e.textContent]);
      });
  });
  if (q('rec').scrollWidth > q('rec').clientWidth) bad.push(['rec', 'sideways']);
  q('rl')
    .querySelectorAll('button')
    .forEach((e) => {
      if (e.scrollWidth > e.clientWidth + 1) bad.push(['rec', 'wide', e.textContent]);
    });
  q('rx').click();
  q('sx').click();
  for (const b of ['cont', 'play', 'lv']) hit('title', 'daily', b);
  q('lv').click();
  [...q('tabs').children].forEach((b, i) => {
    b.click();
    document.querySelectorAll('.tab:not([hidden]) button, #tabs button').forEach((e) => {
      if (e.scrollWidth > e.clientWidth + 1) bad.push(['tab' + i, 'text too wide', e.textContent]);
    });
  });
  q('certb').click();
  chk('cert', '#cert');
  q('cx').click();
  q('mx').click();
  G.lesson('hue');
  await w(50);
  chk('lesson', '#hud>*,#box,#box button');
  hit('lesson', 'box', 'hud');
  for (const i of [1, 3, 5, 8]) {
    G.start(i);
    await w(50);
    chk('hint' + i, '#hud>*,#box,#box button');
    hit('hint' + i, 'box', 'hud');
  }
  for (const k of ['cnt', 'first', 'sum']) {
    G.lesson(k);
    await w(50);
    chk(k, '#hud>*,#box,#box button');
    hit(k, 'box', 'hud');
  }
  G.start(12, true);
  await w(50);
  chk('duo intro', '#hud>*,#box,#box button');
  hit('duo intro', 'box', 'hud');
  G.start(2);
  G.balloons();
  q('box').hidden = true;
  await w(50);
  chk('balloons', '#hud>*');
  G.start(0);
  await w(100);
  chk('level intro', '#hud>*,#box,#box button');
  hit('intro', 'box', 'hud');
  q('ok').click();
  q('pause').click();
  chk('pause', '#box,#box button');
  G.start(11);
  await w(100);
  chk('boss', '#hud>*,#boss,#box');
  hit('boss', 'boss', 'pause');
  hit('boss', 'boss', 'snd');
  hit('boss', 'boss', 'hp');
  out.problems = bad;
  return out;
};
