const CACHE_NAME = 'misoumi-template-v24';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./sw.js','./icon-192.png','./icon-256.png','./icon-384.png','./icon-512.png','./school-logo.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c)=>c.addAll(ASSETS)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then(res => res || fetch(e.request))); });