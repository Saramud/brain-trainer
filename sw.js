const CACHE='brain-trainer-v5';
const ASSETS=['./','./index.html','./style.css','./app.js','./training.mjs','./roadmap.mjs','./coding.mjs','./coding-core.mjs','./coding-worker.js','./ai.mjs','./pwa.mjs','./ai-worker.mjs','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
const URLs=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
// Let active clients finish before switching all app assets to a new version.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('brain-trainer-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return}if(URLs.has(url.href))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});
