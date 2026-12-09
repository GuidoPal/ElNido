const C='nido-v11',A=['./','index.html','manifest.webmanifest?v=2','firebase-config.js','castillo-192.png','castillo-512.png','castillo-180.png','castillo-badge.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||(u.hostname.endsWith('googleapis.com')&&u.hostname!=='fonts.googleapis.com')||u.hostname.endsWith('workers.dev')||u.searchParams.has('u'))return;
/* la app abre al instante desde la caché y se actualiza en segundo plano; la app avisa y recarga si hay versión nueva */
if(r.mode==='navigate'||(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))){const net=fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x});e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html')).then(h=>h||net).catch(()=>net));return}
e.respondWith(caches.match(r).then(h=>{const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>h);return h||f}))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'El Castillo',{body:d.body||'',icon:'castillo-192.png',badge:'castillo-badge.png',tag:d.tag?d.tag+'-'+Date.now():undefined,data:{url:d.url||'./'},vibrate:[80,40,80]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return clients.openWindow((e.notification.data&&e.notification.data.url)||'./')}))});
