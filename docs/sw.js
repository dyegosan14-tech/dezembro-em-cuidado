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
  const relative=url.pathname.slice(scope.pathname.length);const target=relative===''||relative==='index.html'?'index.html':relative==='privacy/'||relative==='privacy/index.html'?'privacy/index.html':null;
  if(!target)return;
  event.respondWith(fetch(req,{cache:'no-cache'}).then(response=>{if(response.status>=500)throw Error('Servidor temporariamente indisponível');return response}).catch(()=>caches.open(key).then(c=>c.match(new URL(target,scope).href)).then(r=>r||Response.error())));
  return;
 }
 if(!self.PWA_ASSETS.some(p=>new URL(p,scope).href===url.href))return;
 event.respondWith(caches.open(key).then(c=>c.match(req)).then(hit=>hit||fetch(req)));
});
