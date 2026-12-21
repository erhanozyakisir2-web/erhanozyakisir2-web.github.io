// Ağ öncelikli, tarayıcı önbelleğini atlar: güncellemeler hemen görünür; bağlantı yoksa son sürüm gösterilir.
const C='carena-v2-3';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)))});
// Telefon bildirimleri (Firebase Cloud Messaging)
self.addEventListener('push',e=>{
 let p={};try{p=e.data?e.data.json():{}}catch(x){p={notification:{body:e.data&&e.data.text()}}}
 const n=p.notification||{},d=p.data||{};
 const title=n.title||d.title||'Carena Yönetim',body=n.body||d.body||'';
 e.waitUntil(self.registration.showNotification(title,{body,icon:'v2-icon-192.png',badge:'v2-icon-192.png',tag:d.tag||undefined,data:{link:d.link||'v2.html#ofis'}}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();const link=new URL((e.notification.data&&e.notification.data.link)||'v2.html#ofis',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if(w.url.split('#')[0]===link.split('#')[0]&&'focus' in w){w.navigate(link).catch(()=>{});return w.focus()}}return clients.openWindow(link)}));
});
