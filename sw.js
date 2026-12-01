/* Cache local do conteúdo educativo. Não intercepta sites externos. */
importScripts('./sw-assets.js');
const scope=new URL(self.registration.scope);
const key='dezembro-'+scope.pathname+'-'+self.PWA_VERSION;
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(cache=>cache.addAll(self.PWA_ASSETS.map(p=>new URL(p,scope).href))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dezembro-'+scope.pathname+'-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(req.mode==='navigate'){
  if(url.pathname!==scope.pathname&&url.pathname!==scope.pathname+'index.html')return;
  event.respondWith(fetch(req).catch(()=>caches.open(key).then(c=>c.match(new URL('index.html',scope).href)).then(r=>r||Response.error())));
  return;
 }
 if(!self.PWA_ASSETS.some(p=>new URL(p,scope).href===url.href))return;
 event.respondWith(caches.open(key).then(c=>c.match(req)).then(hit=>hit||fetch(req)));
});
