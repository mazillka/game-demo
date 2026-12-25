// The page comes from the network, so updates show at once; offline or slow, it comes from the cache.
// Everything else comes from the cache and is refreshed in the background.
const CACHE = 'veselka';
const HOME = new URL('./', location).pathname;
const PAGES = [HOME, ...['zoryk/', 'garage/', 'wash/', 'choir/', 'stars/', 'umbrella/', 'paint/', 'order/', 'hide/', 'nanny/', 'flower/', 'rocket/', 'garland/'].map(p => HOME + p)];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([...PAGES, 'manifest.webmanifest', 'font-cyrillic.woff2', 'font-latin.woff2', 'icon-192.png', 'icon-512.png'])));
});

self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
  const page = e.request.mode === 'navigate' && [...PAGES, HOME + 'kitty.html'].find(p => [p, p + 'index.html'].includes(new URL(e.request.url).pathname));
  const key = page || e.request;
  const fresh = fetch(e.request, page ? { cache: 'no-cache' } : {}).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  const cached = caches.match(key);
  const slow = new Promise(done => setTimeout(done, 2500));
  e.respondWith(page
    ? Promise.race([fresh, slow]).catch(() => {}).then(async r => r?.ok ? r : await cached || fresh)
    : cached.then(hit => hit || fresh));
});
