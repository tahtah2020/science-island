/* Motafawek service worker.
   4 Dec 2026: «add to home screen». 11 Dec 2026: offline play.
   - Every file of the site is fetched from the network FIRST (so online nothing changes: new releases show at once);
     a copy is kept, and when the internet drops the kept copy is used, so a game, its pictures and the unit map keep working.
   - Copies are kept by path WITHOUT the ?v= stamp: one copy per file, the newest one fetched (no pile-up of old versions).
   - When a child opens a unit online, the page sends {type:'unit', ch, v}; the unit's files from offline.json
     (tools/make_offline.js, written by release.js) are downloaded once per release, so its pictures are ready
     before they are shown. Skipped on «data saver».
   - Firebase, Analytics and other sites are not touched. A page never opened online shows the short Arabic message. */
const CACHE = 'motafawek-offline-1';
const ORIGIN = self.location.origin;

const OFFLINE_PAGE = () => new Response(
  '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>متفوّق</title>' +
  '<body style="font-family:system-ui,sans-serif;text-align:center;padding:40px 16px;background:#e8f6ff;color:#1f3d57">' +
  '<h1>🦜 مفيش إنترنت</h1><p>ريشو مستنيك! اتأكد من الإنترنت وجرّب تاني.</p>' +
  '<button onclick="location.reload()" style="font-size:18px;padding:10px 22px;border-radius:14px;border:0;background:#23799f;color:#fff">جرّب تاني</button></body></html>',
  { headers: { 'Content-Type': 'text/html; charset=utf-8' } });

/* one key per file: no stamp, no hash; «/» and Cloudflare's extensionless page URLs → «.html» */
function keyOf(u) {
  const url = new URL(u, ORIGIN);
  let p = url.pathname;
  if (p.endsWith('/')) p += 'index.html';
  else if (!/\.[a-z0-9]+$/i.test(p)) p += '.html';
  return ORIGIN + p;
}
/* a redirected response (Cloudflare sends /x.html → /x) cannot answer a page navigation: copy it */
async function keepable(res) {
  if (!res || res.status !== 200 || res.type !== 'basic') return null;
  if (!res.redirected) return res;
  return new Response(await res.blob(), { status: 200, headers: res.headers });
}
async function keep(key, res) {
  try { const r = await keepable(res); if (r) await (await caches.open(CACHE)).put(key, r); } catch (e) {}
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(ORIGIN + '/')) return;   // Firebase, Analytics, fonts: as before
  if (req.headers.has('range')) return;                                     // audio pieces: as before
  const path = new URL(req.url).pathname;
  if (path === '/sw.js' || path.startsWith('/__offline/')) return;
  const nav = req.mode === 'navigate', key = keyOf(req.url);
  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.status === 200) { const copy = res.clone(); e.waitUntil(keep(key, copy)); }
      return res;
    } catch (err) {
      const kept = await caches.match(key);
      if (kept) return kept;
      return nav ? OFFLINE_PAGE() : Response.error();
    }
  })());
});

/* download a unit's files once per release */
let busy = Promise.resolve();
async function saveList(name, list, v) {
  const c = await caches.open(CACHE), mark = ORIGIN + '/__offline/' + name;
  const old = await c.match(mark);
  if (old && (await old.text()) === v) return;
  let failed = 0;
  for (let i = 0; i < list.length; i += 4) {
    await Promise.all(list.slice(i, i + 4).map(async f => {
      try {
        const res = await fetch(ORIGIN + '/' + f + (v ? '?v=' + v : ''), { cache: 'no-cache' });
        const r = await keepable(res);
        if (r) await c.put(keyOf(f), r); else failed++;
      } catch (e) { failed++; }
    }));
  }
  if (!failed) await c.put(mark, new Response(v));   // a list with a failed file is tried again next time
}
async function saveUnit(ch, v) {
  const c = await caches.open(CACHE);
  const done = await c.match(ORIGIN + '/__offline/' + ch);
  if (done && (await done.text()) === v) return;
  const res = await fetch(ORIGIN + '/offline.json?v=' + encodeURIComponent(v || ''));
  if (!res.ok) return;
  const m = await res.json();
  const ver = m.v || v || '';
  await saveList('core', m.core || [], ver);
  if (m.units && m.units[ch]) await saveList(ch, m.units[ch], ver);
}
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type !== 'unit' || !d.ch || !/^[\w-]{1,40}$/.test(d.ch)) return;
  busy = busy.then(() => saveUnit(d.ch, String(d.v || ''))).catch(() => {});
  e.waitUntil(busy);
});
