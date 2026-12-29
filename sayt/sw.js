// Internet yo'q paytda ham ochilsin: o'yin fayllari va ko'rilgan joylar xaritasi telefonda saqlanadi
const V = new URL(self.location).searchParams.get('v') || '0', C = 'damas33-' + V, ASOS = ['./', 'uslub.css', 'oyin.js', 'manifest.json', 'icon.svg', 'adras.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ASOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('damas33-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.php') || e.request.headers.has('range')) return;
  const og = /\/(xarita|odam|mashina|ovoz)\//.test(u.pathname), saqla = r => { if (r.ok && r.status === 200) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k)).catch(() => { })); } return r; };
  if (og) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(saqla))); else e.respondWith(fetch(e.request).then(saqla).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))); });
