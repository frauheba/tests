/* Frau Heba – App: nur Seitenaufrufe. Kein Zwischenspeichern von Kursen/Tests (immer aktuell vom Server). */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function(){
    return new Response('<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Frau Heba</title></head>'
      + '<body style="margin:0;font-family:system-ui,Arial,sans-serif;background:#f6f1e7;text-align:center;padding:60px 24px">'
      + '<h1 style="color:#e8502a;font-family:Georgia,serif">Learn German Online</h1><p>Frau Heba</p>'
      + '<p style="font-size:40px">📶</p><p>Keine Internetverbindung. Bitte prüfen Sie Ihr Internet.</p>'
      + '<p dir="rtl">مفيش إنترنت. اتأكد من الإنترنت وجرّب تاني.</p>'
      + '<button onclick="location.reload()" style="margin-top:16px;padding:12px 26px;font-size:17px;font-weight:700;border:0;border-radius:12px;background:#e8502a;color:#fff">Nochmal ↻</button>'
      + '</body></html>', {headers: {'Content-Type': 'text/html; charset=utf-8'}});
  }));
});
