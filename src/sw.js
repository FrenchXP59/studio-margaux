// A waiting worker activates only after the previous session has closed.
const version='solea-assets-BUILD_ID'
const shell=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png']
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(shell.map(name=>new Request(new URL(name,self.registration.scope),{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const k of await caches.keys())if(k.startsWith('solea-assets-')&&k!==version)await caches.delete(k)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return
  const path=request.url.slice(self.registration.scope.length).split('?')[0]||'index.html'
  if(!shell.includes(path))return
  event.respondWith((async()=>{
    const cache=await caches.open(version)
    return await cache.match(new URL(path,self.registration.scope))||fetch(request)
  })())
})
