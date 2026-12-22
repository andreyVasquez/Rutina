// Service worker — Rutina de Entrenamiento PWA
// Navegación: red primero, con tope de espera (contenido fresco, pero en el gym
// con mala señal abre la copia guardada en vez de quedarse cargando).
// Assets: caché primero. Las fotos van en su propia caché para no volver a
// bajarlas cada vez que cambia CACHE.
const CACHE = "rutina-unified-v6";
const FOTOS = "rutina-fotos-v1";
const ESPERA_RED = 3000;
const CORE = [
  "/",
  "/andrey/",
  "/valeria/",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/apple-touch-icon.png",
  "/pwa-192.png",
  "/pwa-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE && k !== FOTOS).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Solo se guardan respuestas buenas: un 404 en caché se quedaría para siempre.
const traer = async (request, nombre) => {
  const res = await fetch(request);
  if (res.ok) {
    const copia = res.clone();
    const cache = await caches.open(nombre);
    await cache.put(request, copia).catch(() => {});
  }
  return res;
};

const navegar = async (event) => {
  const red = traer(event.request, CACHE);
  event.waitUntil(red.catch(() => {}));
  const guardada = await caches.match(event.request, { ignoreVary: true });
  if (!guardada) return red.catch(async () => (await caches.match("/")) ?? Response.error());
  const tope = new Promise((ok) => setTimeout(() => ok(guardada), ESPERA_RED));
  return Promise.race([red.catch(() => guardada), tope]);
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(navegar(event));
    return;
  }
  const nombre = url.pathname.startsWith("/exercises/") ? FOTOS : CACHE;
  // ignoreVary: la copia se guardó con otras cabeceras (Origin) que las del
  // <script type="module"> o la fuente que la pide; el contenido es el mismo.
  event.respondWith(
    caches.match(request, { ignoreVary: true }).then((r) => r ?? traer(request, nombre)),
  );
});
