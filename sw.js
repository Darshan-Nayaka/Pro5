var mycache = "mycache";

var assets = [
    "/",
    "/my.html",
    "/img/bathroomprod.jpg",
    "/img/camera.jpg",
    "/img/headphone.jpeg",
    "/img/cosmetics.jpg",
    "/js/start.js",
    "/sw.js",
    "/manifest.json"
];

self.addEventListener('install', event => {
    console.log('Service Worker Installed');

    event.waitUntil(
        caches.open(mycache).then(cache => {
            return cache.addAll(assets);
        })
    );
});

self.addEventListener('activate', event => {
    console.log('Service Worker Activated');
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});