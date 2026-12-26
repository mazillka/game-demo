// The page comes from the network, so updates show at once; offline or slow, it comes from the cache.
// Everything else comes from the cache and is refreshed in the background.
// Publishing adds the version at the end of this file, so after every update the phone downloads all games again.
const CACHE = 'veselka';
const HOME = new URL('./', location).pathname;
const PAGES = [
  HOME,
  ...[
    'zoryk/',
    'garage/',
    'wash/',
    'choir/',
    'stars/',
    'umbrella/',
    'paint/',
    'order/',
    'hide/',
    'nanny/',
    'flower/',
    'rocket/',
    'garland/',
    'cards/',
    'puzzle/',
    'tidy/',
    'dress/',
    'tales/',
    'rainbow/',
    'album/',
    'ark/',
    'bible/',
    'deeds/',
    'piano/',
    'sorter/',
    'words/',
    'trace/',
    'sums/',
    'fishing/',
    'clock/',
    'ears/',
    'print/',
    'bubble/',
    'plan/',
    'talk/',
  ].map((p) => HOME + p),
];

const LOOKS = 'sticker fur clay crayon water paper knit wood glass balloon felt mosaic stitch comic bricks rainbow'.split(' ');

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) =>
        c.addAll(
          [
            ...PAGES,
            'about.html',
            'manifest.webmanifest',
            'font-cyrillic.woff2',
            'font-latin.woff2',
            'icon-192.png',
            'icon-512.png',
            ...PAGES.slice(1).map((p) => p + 'icon.svg'),
            ...LOOKS.map((k) => `games/look/${k}.webp`),
          ].map((u) => new Request(u, { cache: 'reload' })),
        ),
      ),
  );
});

self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const page =
    e.request.mode === 'navigate' &&
    [...PAGES, HOME + 'about.html', HOME + 'kitty.html'].find((p) => [p, p + 'index.html'].includes(url.pathname));
  if (!page && e.request.mode === 'navigate') {
    // an address without the last slash or a mistyped one: offline, open the right game or the main page
    const near = PAGES.find((p) => p === url.pathname + '/') || HOME;
    return e.respondWith(fetch(e.request).catch(() => Response.redirect(near)));
  }
  if (!page && url.search) return; // a one-time address would only fill the phone
  const key = page || e.request;
  const fresh = fetch(e.request, page ? { cache: 'no-cache' } : {}).then(async (r) => {
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  const cached = caches.match(key);
  const slow = new Promise((done) => setTimeout(done, 1200));
  e.respondWith(
    page
      ? Promise.race([fresh, slow])
          .catch(() => {})
          .then(async (r) => (r?.ok ? r : (await cached) || fresh))
      : cached.then((hit) => hit || fresh),
  );
});
