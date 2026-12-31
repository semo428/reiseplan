// Zuerst Internet, sonst letzter gespeicherter Stand
const C="reiseplan-4";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","plan.bin","manifest.webmanifest","icon-192.png","icon-512.png"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith("reiseplan-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.pathname,k)))}return r}).catch(()=>caches.match(u.pathname,{ignoreSearch:true})))});
