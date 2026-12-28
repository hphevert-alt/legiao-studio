/* Service worker do Legião Studio — cache versionado e seguro para GitHub Pages */
const CACHE_VERSION = 'v1';
const CACHE_NAME = `legiao-studio-shell-${CACHE_VERSION}`;

function getScopeBase() {
  try {
    return new URL(self.registration.scope).pathname;
  } catch {
    return '/legiao-studio/';
  }
}

function getShellUrls() {
  const base = getScopeBase();
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return [
    prefix,
    `${prefix}manifest.webmanifest`,
    `${prefix}icons/icon-192.png`,
    `${prefix}icons/icon-512.png`,
  ];
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        const urls = getShellUrls();
        await Promise.allSettled(
          urls.map((url) =>
            fetch(url, { cache: 'reload' }).then((res) => {
              if (res && res.ok) {
                return cache.put(url, res);
              }
              return undefined;
            })
          )
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('legiao-studio-shell-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isStaticAssetRequest(url) {
  const p = url.pathname;
  // Immutable Vite hashed assets and local icons / media / fonts
  if (p.includes('/assets/') || p.includes('/icons/')) return true;
  return /\.(?:png|jpg|jpeg|webp|gif|svg|ico|woff2?|ttf|js|css)$/i.test(p);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Never intercept non-GET requests (e.g., POST /api/generate)
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Never intercept other origins (GitHub, Flow, Firefly, Shopee, etc.)
  if (url.origin !== self.location.origin) return;

  const base = getScopeBase();
  const startUrl = base.endsWith('/') ? base : `${base}/`;

  // 1) Navigation (HTML): Network-first so fresh deploys are never blocked by stale HTML.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(startUrl, copy).catch(() => {});
            });
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(startUrl);
          if (cached) return cached;
          return new Response('Sem conexão no momento. Reconecte para abrir o Legião Studio.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          });
        })
    );
    return;
  }

  // 2) Manifest: Network-first with cache fallback so metadata updates propagate quickly.
  if (url.pathname.endsWith('manifest.webmanifest')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, copy).catch(() => {});
            });
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 3) Static hashed assets & icons: Cache-first with safe network backfill.
  if (isStaticAssetRequest(url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, copy).catch(() => {});
            });
          }
          return response;
        });
      })
    );
  }
});
