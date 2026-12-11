const CACHE = 'snp-v2';
const ARQ = ['./', 'index.html', 'manifest.webmanifest', 'img/seusol_normal_0.png', 'img/seusol_normal_2.png', 'img/icon-192.png', 'img/icon-512.png', 'fonts/MontserratItalic.ttf', 'fonts/FiraSans-Regular.ttf', 'fonts/FiraSans-Bold.ttf', 'fonts/FiraSans-ExtraBold.ttf'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))); });
