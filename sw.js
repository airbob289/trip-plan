
const CACHE_NAME = 'trip-plan-v2';
const ASSETS = ["harmonogram_mobile_qr_pwa.html", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "manifest.webmanifest", "plan_leba_kolobrzeg_links_nav.html", "mapa_trasy_leba_kolobrzeg_v2.png", "favicon-16.png", "favicon-32.png", "favicon.ico", "2025-08-17_Rejs_Wisla_Torun.ics", "2025-08-20_Splyw_Brda.ics", "2025-08-22_Rejs_Westerplatte.ics", "2025-08-24_Wydmy_SPNSlowinski.ics", "2025-08-26_Hossoland.ics", "kalkulator_kosztow_export.html"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k))))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request).then(networkResp => {
      // optional: put a copy in cache
      return networkResp;
    })).catch(() => caches.match('harmonogram_mobile_qr_pwa.html'))
  );
});
