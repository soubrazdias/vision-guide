// Rede primeiro (atualiza sozinho), cópia local quando não há internet.
const C='vision-guide-v1',F=['./','app.css','art.js','data.js','app.js','figtree.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vision-guide-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:true});
  const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});net.catch(()=>{});
  if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),3000))])})())});
