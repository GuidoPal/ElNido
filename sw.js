const C='nido-v9',A=['./','index.html','manifest.webmanifest?v=2','firebase-config.js','castillo-192.png','castillo-512.png','castillo-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||(u.hostname.endsWith('googleapis.com')&&u.hostname!=='fonts.googleapis.com')||u.searchParams.has('u'))return;
if(r.mode==='navigate'||(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))){const cached=()=>caches.match(r).then(h=>h||caches.match('index.html'));e.respondWith(new Promise(ok=>{let done=false;const fin=x=>{if(!done&&x){done=true;ok(x)}};const t=setTimeout(()=>cached().then(fin),3500);fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}clearTimeout(t);fin(x)}).catch(()=>cached().then(h=>{clearTimeout(t);fin(h||Response.error())}))}));return}
e.respondWith(caches.match(r).then(h=>{const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>h);return h||f}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
