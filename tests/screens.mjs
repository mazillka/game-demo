// Photographs pages side by side, to look at the whole site at once.
// node tests/screens.mjs [title|card|play] [360x745] [cards,ark or nothing for all]   → screens/<what>-<size>-<n>.png
// Needs Playwright, as in tests/iphone.mjs, and a server: python -m http.server 8123
import { globSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..'),
  { webkit } = createRequire(join(process.env.PLAYWRIGHT_DIR ?? root, 'x.js'))('playwright'),
  [what = 'title', size = '360x745', only] = process.argv.slice(2),
  [width, height] = size.split('x').map(Number),
  base = process.env.SITE ?? 'http://127.0.0.1:8123/',
  pages = ['', ...globSync('*/index.html', { cwd: root }).map((p) => dirname(p) + '/')].filter(
    (p) => !only || only.split(',').includes(p.slice(0, -1)),
  );
mkdirSync(join(root, 'screens'), { recursive: true });
const browser = await webkit.launch(),
  phone = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
// two levels are done, so every kind of button is visible
await phone.addInitScript((keys) => {
  for (const k of keys) localStorage.setItem(k.slice(0, -1), '{"done":[0,1]}');
}, pages.filter(Boolean));
const shots = [];
for (const path of pages) {
  const page = await phone.newPage();
  page.on('pageerror', (e) => console.log(path, e.message));
  await page.goto(base + path, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(500);
  if (what != 'title') {
    await page.evaluate(() => (document.querySelector('.shelf #pick button') ?? document.querySelector('#play'))?.click());
    await page.waitForTimeout(300);
  }
  if (what == 'play') {
    await page.evaluate(() => document.querySelector('#ok')?.click());
    await page.waitForTimeout(700);
  }
  shots.push([path || 'main', (await page.screenshot()).toString('base64')]);
  await page.close();
}
const high = Math.min(476, (240 * height) / width),
  sheet = await browser.newPage({ viewport: { width: 1510, height: 1000 } });
for (let i = 0; i * 12 < shots.length; i++) {
  await sheet.setContent(
    '<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(6,1fr);gap:4px;font:14px sans-serif">' +
      shots
        .slice(i * 12, i * 12 + 12)
        .map(([n, s]) => `<div>${n}<br><img style="height:${high}px" src="data:image/png;base64,${s}"></div>`)
        .join(''),
  );
  await sheet.waitForTimeout(300);
  const file = join('screens', `${what}-${size}-${i}.png`);
  await sheet.screenshot({ path: join(root, file) });
  console.log(file);
}
await browser.close();
