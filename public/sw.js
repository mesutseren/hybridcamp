const CACHE_NAME = 'hybrid-camp-__BUILD_VERSION__';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
];

function isCacheableResponse(response) {
  return Boolean(response && response.status === 200 && response.type === 'basic');
}

function offlineResponse(text = 'Çevrimdışı') {
  return new Response(text, {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => {})
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (event.data && event.data.type === 'PRECACHE_ALL') {
    const replyPort = event.ports && event.ports[0];
    event.waitUntil(
      (async () => {
        let cachedCount = 0;
        let total = APP_SHELL.length;
        try {
          let files = [...APP_SHELL];
          try {
            const manifestRes = await fetch('./precache-manifest.json', { cache: 'no-store' });
            if (manifestRes && manifestRes.ok) {
              const data = await manifestRes.json();
              if (data && Array.isArray(data.files) && data.files.length > 0) {
                files = data.files;
              }
            }
          } catch {
            // Manifest yoksa APP_SHELL üzerinden devam et
          }
          total = files.length;
          const cache = await caches.open(CACHE_NAME);
          for (const fileUrl of files) {
            try {
              const res = await fetch(fileUrl, { cache: 'no-cache' });
              if (isCacheableResponse(res)) {
                await cache.put(fileUrl, res);
                cachedCount += 1;
              }
            } catch {
              // Tek dosya başarısız olursa diğer dosyalar devam etsin
            }
          }
          if (replyPort) {
            replyPort.postMessage({ type: 'PRECACHE_RESULT', ok: cachedCount > 0, cachedCount, total });
          }
        } catch {
          if (replyPort) {
            replyPort.postMessage({ type: 'PRECACHE_RESULT', ok: false, cachedCount, total });
          }
        }
      })()
    );
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('hybrid-camp-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Video akışı ve Range (206 Partial Content) isteklerini tarayıcıya bırak (iOS Safari uyumu)
  if (event.request.headers.has('range') || /\.(mp4|webm|m3u8|mov)$/i.test(url.pathname)) return;

  // 1) Sayfa gezintileri (HTML): Network-First + offline ./index.html yedeği
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (isCacheableResponse(response)) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone.clone());
              cache.put('./index.html', clone);
            });
          }
          return response;
        })
        .catch(() =>
          caches
            .match(event.request)
            .then((cached) => cached || caches.match('./index.html'))
            .then((cached) => cached || caches.match('./'))
            .then((cached) => cached || offlineResponse('Çevrimdışı — Önbellek bulunamadı.'))
        )
    );
    return;
  }

  // 2) Vite hashli varlıklar (./assets/*): Cache-First
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((response) => {
            if (isCacheableResponse(response)) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => offlineResponse('Çevrimdışı'));
      })
    );
    return;
  }

  // 3) Diğer aynı kaynak GET istekleri: Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (isCacheableResponse(response)) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached || offlineResponse('Çevrimdışı'));

      if (cached) {
        event.waitUntil(networkFetch.catch(() => {}));
        return cached;
      }

      return networkFetch;
    })
  );
});
