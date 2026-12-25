// How heavy every screen is. Run in the page (any of the games) with a phone screen and a slowed processor.
// js: milliseconds of drawing and logic per frame; fps: frames that reached the screen; slow: share of frames later than 25 ms.
async () => {
  const wait = (t) => new Promise((r) => setTimeout(r, t)),
    $ = (i) => document.getElementById(i),
    out = {};
  await document.fonts.ready;
  const real = window.requestAnimationFrame;
  let js = [];
  window.requestAnimationFrame = (f) =>
    real((n) => {
      const t = performance.now();
      f(n);
      js.push(performance.now() - t);
    });
  await wait(300);
  const watch = async (name) => {
    $('card')?.close?.();
    $('ok')?.offsetParent && $('ok').click();
    await wait(700);
    js = [];
    const gaps = [];
    let last = 0,
      end = performance.now() + 2500;
    await new Promise((done) => {
      const f = (n) => {
        if (last) gaps.push(n - last);
        last = n;
        performance.now() < end ? real(f) : done();
      };
      real(f);
    });
    const s = [...js].sort((a, b) => a - b);
    out[name] = {
      js: +(s[s.length >> 1] || 0).toFixed(1),
      worst: +(s.at(-1) || 0).toFixed(1),
      fps: Math.round(1000 / (gaps.reduce((a, b) => a + b, 0) / gaps.length)),
      slow: Math.round((gaps.filter((g) => g > 25).length / gaps.length) * 100) + '%',
    };
  };
  await watch('title');
  if (window.mole) {
    mole.begin(6);
    $('ok').click();
    mole.go(9, 4);
    await watch('digging');
    mole.lesson('abc');
    $('ok').click();
    await watch('lesson');
  }
  if (window.garage) {
    garage.begin(4);
    $('ok').click();
    await watch('building');
    for (let i = 0; i < 9; i++) $('c').dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
    $('ride').click();
    await watch('driving');
    garage.lesson('cnt');
    $('ok').click();
    await watch('lesson');
  }
  if (window.game?.start) {
    game.start(0);
    await watch('level 1');
    game.start(11);
    await watch('level 12');
  }
  window.requestAnimationFrame = real;
  return { page: location.pathname, screen: [innerWidth, innerHeight, devicePixelRatio], ...out };
};
