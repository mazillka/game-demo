// Opens every page in WebKit, the engine of Safari, on an iPhone screen and starts it with a finger.
// Run: npm i --no-save playwright@1.66.1 && npx playwright install webkit && node tests/iphone.mjs
// It is not a real iPhone: the silent switch, the notch and heat still need a real one.
import { createReadStream, existsSync, globSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const root = resolve(import.meta.dirname, '..');
const { webkit, devices } = createRequire(join(process.env.PLAYWRIGHT_DIR ?? root, 'x.js'))('playwright');
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};
const server = createServer((q, r) => {
  let f = join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return r.writeHead(404).end();
  r.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  createReadStream(f).pipe(r);
}).listen(0);
const home = `http://127.0.0.1:${server.address().port}/`;
const pages = ['', ...globSync('*/index.html', { cwd: root }).map((p) => p.replace(/index\.html$/, '').replace('\\', '/'))];
const bad = [];
const browser = await webkit.launch();

async function open(device, path) {
  const context = await browser.newContext({ ...devices[device], serviceWorkers: 'block' }),
    page = await context.newPage(),
    t0 = Date.now(),
    wrong = (what) => bad.push(`${device} /${path}: ${what}`);
  page.setDefaultTimeout(15000);
  page.on('pageerror', (e) => wrong(e.message));
  // Safari lets only a player started by a touch speak later, so a page may have one player
  await page.addInitScript(() => {
    const Real = window.Audio;
    window.made = 0;
    window.Audio = function (...a) {
      window.made++;
      return new Real(...a);
    };
  });
  // a big button breathes and never stands still, so touch its middle instead of waiting for it to stop
  const tap = async (what) => {
    const { x, y, width, height } = await what.boundingBox();
    await page.touchscreen.tap(x + width / 2, y + height / 2);
  };
  try {
    await page.goto(home + path);
    await page.waitForTimeout(400);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) wrong('wider than the screen');
    const play = page.locator('#play:visible, .shelf #pick button').first();
    if (await play.count()) {
      await tap(play);
      await page.waitForTimeout(200);
      if (await page.locator('#ok').isVisible()) await tap(page.locator('#ok'));
      const { width, height } = page.viewportSize();
      for (const [x, y] of [
        [0.5, 0.5],
        [0.3, 0.7],
        [0.7, 0.8],
      ])
        await page.touchscreen.tap(width * x, height * y);
      await page.waitForTimeout(300);
      const { made, ready } = await page.evaluate('({ made, ready: opened })');
      if (!ready) wrong('the first touch did not switch the sound on');
      if (made > 1) wrong(`${made} sound players, iPhone lets only the first one speak`);
      if (await page.evaluate(() => document.getElementById('oops')?.open)) wrong('the page stopped');
    }
  } catch (e) {
    wrong(e.message.split('\n')[0]);
  }
  await context.close();
  if (process.env.SLOW) console.log(device, path, Date.now() - t0);
}
const only = process.argv[2]; // a part of the address, to check one page
const jobs = (process.env.DEVICE?.split(',') ?? ['iPhone 15', 'iPhone SE', 'iPad Mini']).flatMap((d) =>
    pages.filter((p) => !only || p.includes(only)).map((p) => [d, p]),
  ),
  total = jobs.length;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let j; (j = jobs.shift());) await open(...j);
  }),
);
await browser.close();
server.close();
for (const b of bad) console.log(process.env.GITHUB_ACTIONS ? `::error::${b}` : b);
console.log(`${total} openings in WebKit, ${bad.length} problems`);
process.exit(bad.length ? 1 : 0);
