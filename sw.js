const S='shg-23e3bd997064',D=["./","./assets/sql-wasm-browser-Bu87Kycj.wasm","./assets/style-CIlx5Sfp.css","./assets/web-Z0NHa1Yc.js","./manifest.webmanifest","./simge-180.png","./simge-192.png","./simge-512.png"];
self.addEventListener('install',(o)=>o.waitUntil(caches.open(S).then((c)=>c.addAll(D.map((u)=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',(o)=>o.waitUntil(caches.keys().then((l)=>Promise.all(l.filter((k)=>k.startsWith('shg-')&&k!==S).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',(o)=>{const r=o.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){o.respondWith(Promise.race([fetch(r),new Promise((_,x)=>setTimeout(x,4000))]).then((y)=>{if(!y.ok)throw 0;return y}).catch(()=>caches.match('./').then((y)=>y||fetch(r))));return}
o.respondWith(caches.match(r).then((y)=>y||fetch(r)))});
