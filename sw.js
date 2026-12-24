// Keeps a copy of the game on the phone, so that it also opens without internet. Online, the newest copy always comes first.
const KEEP = 'kitchen-gp-2', FAR = /^https:..(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)/; // the 3D engine and the lettering never change under the same address
self.addEventListener('install', e => e.waitUntil(caches.open(KEEP).then(c => c.add(new Request('./', { cache: 'reload' }))).catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const kept = async (key, r) => { if (r && (r.ok || r.type === 'opaque')) { const c = await caches.open(KEEP); await c.put(key, r); } };
async function page(e) { // the game itself: from the internet, or after five seconds of silence from the phone
  const net = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) e.waitUntil(kept('./', r.clone())); return r; }), slow = new Promise(ok => setTimeout(ok, 5000)).then(() => caches.match('./')).then(r => r || net);
  try { return await Promise.race([net, slow]); } catch (x) { return (await caches.match('./')) || Response.error(); }
}
async function thing(e) { const had = await caches.match(e.request); if (had) return had; const r = await fetch(e.request); e.waitUntil(kept(e.request, r.clone())); return r; }
self.addEventListener('fetch', e => { const q = e.request; if (q.method !== 'GET') return; if (q.mode === 'navigate') e.respondWith(page(e)); else if (q.url === new URL('./', location).href) e.respondWith(fetch(q).then(r => { e.waitUntil(kept('./', r.clone())); return r; })); /* the game fetches its newest copy itself */ else if (FAR.test(q.url)) e.respondWith(thing(e)); });
