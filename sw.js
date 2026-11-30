const V = 'zad-v48';
const CORE = ['./', 'index.html', 'app.js', 'quran.json', 'app.css', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-180.png','icon-maskable-192.png','icon-maskable-512.png','art/quran.webp','art/beads.webp','art/prayer.webp','art/sun.webp','art/moon.webp','art/sleep.webp','art/dawn.webp','art/bath.webp','art/wudu.webp','art/mosque.webp','art/home.webp','art/meal.webp'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V && k !== 'zad-media' && k !== 'zad-mf').map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin && (/\/fonts\/p\d+\.woff2$/.test(u.pathname) || /mushaf\.json$/.test(u.pathname))) {
    e.respondWith(caches.open('zad-mf').then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
    return;
  }
  if (u.origin === location.origin) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((n) => { const cp = n.clone(); caches.open(V).then((c) => c.put(e.request, cp)); return n; }).catch(() => caches.match('index.html'))));
    return;
  }
  // audio and tafsir: cache after first use so heard ayahs work offline
  if (u.hostname === 'everyayah.com' || u.hostname === 'api.alquran.cloud') {
    e.respondWith(caches.open('zad-media').then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  }
});
