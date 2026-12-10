// Service worker mínimo: solo permite instalar la app. No guarda copias, así siempre carga la última versión.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
