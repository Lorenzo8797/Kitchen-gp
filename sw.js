// Keeps the whole game on the phone, so that the app also opens without internet. Online, the newest copy always comes first.
const KEEP = 'all-roads-6', ENGINE = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js', LETTERS = 'https://fonts.googleapis.com/css2?family=Figtree:wght@500;600;700;800;900&family=Overpass:wght@700;800;900&family=Sansita:ital,wght@0,800;1,900&display=swap', FAR = /^https:..(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)/; // the 3D engine and the lettering never change under the same address
const had = q => caches.match(q, { ignoreVary: true });
async function pack() { // everything the game needs, fetched once when it moves in
  const c = await caches.open(KEEP), get = async u => { if (await c.match(u, { ignoreVary: true })) return; const r = await fetch(u, { mode: 'cors', credentials: 'omit' }); if (r.ok) await c.put(u, r); };
  await c.add(new Request('./', { cache: 'reload' })).catch(() => {}); await Promise.all(['site.webmanifest', 'sign-192.png', 'sign-512.png'].map(u => c.add(u).catch(() => {}))); await get(ENGINE).catch(() => {});
  try { const r = await fetch(LETTERS, { mode: 'cors', credentials: 'omit' }), css = await r.clone().text(); if (r.ok) await c.put(LETTERS, r); await Promise.all([...new Set((css.match(/https:[^)'"\s]+\.woff2/g) || []))].slice(0, 16).map(u => get(u).catch(() => {}))); } catch (e) { /* plain letters, then */ }
}
self.addEventListener('install', e => e.waitUntil(pack().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const kept = async (key, r) => { if (r && (r.ok || r.type === 'opaque')) { const c = await caches.open(KEEP); await c.put(key, r); } };
async function page(e) { // the game itself: from the internet, or after five seconds of silence from the phone
  const net = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) e.waitUntil(kept('./', r.clone())); return r; }), slow = new Promise(ok => setTimeout(ok, 5000)).then(() => had('./')).then(r => r || net);
  try { return await Promise.race([net, slow]); } catch (x) { return (await had('./')) || Response.error(); }
}
async function thing(e) { const q = await had(e.request); if (q) return q; const r = await fetch(e.request); e.waitUntil(kept(e.request, r.clone())); return r; }
self.addEventListener('fetch', e => { const q = e.request; if (q.method !== 'GET') return; if (q.mode === 'navigate') e.respondWith(page(e)); else if (q.url === new URL('./', location).href) e.respondWith(fetch(q).then(r => { e.waitUntil(kept('./', r.clone())); return r; })); /* the game fetches its newest copy itself */ else if (FAR.test(q.url) || /\/(site\.webmanifest|(icon|sign)-\w+\.png)$/.test(q.url)) e.respondWith(thing(e)); });
