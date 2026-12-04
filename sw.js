/* Motafawek service worker (4 Dec 2026): only so phones offer «add to home screen».
   It caches NOTHING (pages and files keep their ?v= cache stamps); a page that cannot load offline gets a short Arabic message. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;   // files, Firebase, Analytics: the browser as usual
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>متفوّق</title>' +
    '<body style="font-family:system-ui,sans-serif;text-align:center;padding:40px 16px;background:#e8f6ff;color:#1f3d57">' +
    '<h1>🦜 مفيش إنترنت</h1><p>ريشو مستنيك! اتأكد من الإنترنت وجرّب تاني.</p>' +
    '<button onclick="location.reload()" style="font-size:18px;padding:10px 22px;border-radius:14px;border:0;background:#23799f;color:#fff">جرّب تاني</button></body></html>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
