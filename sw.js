// Keeps the app and its photos available offline.
const APP = 'meals-app-v4', PHOTOS = 'meals-photos';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(APP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('meals-app-') && k !== APP).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET') return;

  if (url.origin !== location.origin) {           // product and meal photos from the web
    if (r.destination === 'image')
      e.respondWith(caches.open(PHOTOS).then(c => c.match(r.url, { ignoreVary: true })).then(hit => hit || fetch(r)));
    return;
  }
  // The app itself: open instantly from the phone, refresh in the background for next time.
  const key = r.mode === 'navigate' ? new URL('index.html', self.registration.scope).href : r;
  const fresh = fetch(r.mode === 'navigate' ? key : r, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(APP)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(APP).then(c => c.match(key)).then(hit => hit || fresh));
});
