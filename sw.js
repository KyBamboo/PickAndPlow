// Pick & Plow service worker: installable, and every place you have visited works offline.
const SHELL = 'shell-3', WORLD = 'world-1', KEEP = [SHELL, WORLD];
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'world/index.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => !KEEP.includes(n)).map(n => caches.delete(n)))).then(() => self.clients.claim())));
const timeout = (p, ms) => new Promise((ok, no) => { setTimeout(no, ms, new Error('slow')); p.then(ok, no); });
async function fresh(req, key) { // newest copy if the network answers, saved copy if not
  const c = await caches.open(SHELL);
  try { const r = await timeout(fetch(req), 4000); if (r.ok) c.put(key, r.clone()); return r; } catch (e) { const hit = await c.match(key); if (hit) return hit; throw e; }
}
async function level(req) { // level files carry ?v=<unix time>, so a saved one is always right
  const c = await caches.open(WORLD), hit = await c.match(req.url); if (hit) return hit;
  const path = req.url.split('?')[0];
  try { const r = await fetch(req); if (r.ok) { for (const k of await c.keys()) if (k.url.split('?')[0] === path) await c.delete(k); await c.put(req.url, r.clone()); } return r; }
  catch (e) { const old = await c.match(req.url, { ignoreSearch: true }); if (old) return old; throw e; }
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return e.respondWith(caches.open(SHELL).then(async c => (await c.match(e.request.url)) || fetch(e.request).then(r => { c.put(e.request.url, r.clone()); return r; })));
  if (u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fresh(e.request, 'index.html'));
  if (/\/world\/r_/.test(u.pathname)) return e.respondWith(level(e.request));
  if (/\/world\/index\.js$/.test(u.pathname)) return e.respondWith(fresh(e.request, 'world/index.js'));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(h => h || fetch(e.request)));
});
