// Huelle: Internet mit 3 Sekunden Geduld, sonst gespeicherter Stand. Kartenbilder: gespeichert zuerst.
const C="reiseplan-5",K="reise-karte";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png","icon-512.png"].map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith("reiseplan-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const karte=async r=>{const c=await caches.open(K),g=await c.match(r.url);if(g)return g;const n=await fetch(r);if(n.ok&&n.type=="cors")c.put(r.url,n.clone()).catch(()=>{});return n};
const huelle=async(r,u)=>{const c=await caches.open(C),alt=()=>c.match(u.pathname,{ignoreSearch:true}),netz=fetch(r,r.mode=="navigate"?{cache:"no-cache"}:{}).then(n=>{if(n.ok)c.put(u.pathname,n.clone()).catch(()=>{});return n});netz.catch(()=>{});
 const g=await alt();if(!g)return netz;return Promise.race([netz.then(n=>n.ok?n:g).catch(()=>g),new Promise(f=>setTimeout(()=>f(g),3000))])};
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET")return;
 if(u.host=="mapsneu.wien.gv.at"&&r.mode=="cors")return e.respondWith(karte(r));
 if(u.origin!=location.origin||/\.bin$|version\.json$/.test(u.pathname))return;e.respondWith(huelle(r,u))});
