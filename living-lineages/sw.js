/* PETRI v0.5: static app shell only. No user runs or network analytics. */
'use strict';
const CACHE = 'petri-shell-v05-1';
const ROOT = new URL('./', self.registration.scope);
const STATIC = ['index.html', 'manifest.webmanifest', 'icons/icon-192.png',
 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const URLS = STATIC.map(path => new URL(path, ROOT).href);
self.addEventListener('install', event => {
 // Do not activate a partially cached release. Waiting workers take over after
 // old app windows close, rather than interrupting an experiment mid-session.
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(URLS)));
});
self.addEventListener('activate', event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k =>
  k.startsWith('petri-shell-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
 const request = event.request, url = new URL(request.url);
 if (request.method !== 'GET' || url.origin !== ROOT.origin || !url.href.startsWith(ROOT.href)) return;
 if (request.mode === 'navigate') {
  // Prefer the server online; use the installed shell when disconnected.
  event.respondWith(fetch(request).then(response => {
   if (!response.ok) throw new Error('Page unavailable');
   return response;
  }).catch(() => caches.open(CACHE).then(cache => cache.match(URLS[0])).then(cached =>
   cached || new Response('PETRI has not been cached yet. Reconnect and open it once.',
    {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}}))));
 } else if (URLS.includes(url.href)) {
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(cached => cached || fetch(request)));
 }
});
