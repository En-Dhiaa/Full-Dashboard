/* Service Worker (sw.js) for AgriVet ERP Offline PWA caching */

const CACHE_NAME = 'agrivet-erp-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/css/themes.css',
  '/css/main.css',
  '/css/rtl.css',
  '/css/responsive.css',
  '/assets/tailwind.js',
  '/assets/lucide.min.js',
  '/js/app.js',
  '/js/router.js',
  '/js/routes.js',
  '/js/state.js',
  '/js/mock-data.js',
  '/components/layout/sidebar.js',
  '/components/layout/header.js',
  '/pages/dashboard.js',
  '/pages/products.js',
  '/pages/inventory.js',
  '/pages/stores.js',
  '/pages/suppliers.js',
  '/pages/customers.js',
  '/pages/security.js'
];

// Install Service Worker and cache all vital application shells
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Pre-caching static app shell resources');
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// Clean up old caches on activation
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Removing old cache storage', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Interceptor serving stale-while-revalidate cache strategy for offline capability
self.addEventListener('fetch', (event) => {
  // Only handle GET requests and local scope URLs
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            // Check if valid response to cache
            if (networkResponse && networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => {
            // If network fetch fails (offline), return cached response or fallback to main index.html for client routing
            if (event.request.mode === 'navigate') {
              return cache.match('/index.html');
            }
          });

        return cachedResponse || fetchPromise;
      });
    })
  );
});

// Background Sync capability template for offline mutations (e.g. creating/editing store items while offline)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-erp-mutations') {
    console.log('[Service Worker] Background Sync triggered - synchronizing offline transaction queues...');
    event.waitUntil(syncOfflineTransactions());
  }
});

async function syncOfflineTransactions() {
  // Sync engine will process queued IndexedDB mutations when network reconnects
  return Promise.resolve();
}
