/* Algoritma Masası: bildirim tıklamalarını yöneten küçük servis çalışanı */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil((async()=>{
    const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const own=list.find(c=>c.url.startsWith(self.registration.scope));
    if(url.startsWith(self.registration.scope)&&own)return own.focus();
    if(own)own.focus();
    return self.clients.openWindow(url);
  })());
});
