const version="ecbea7258c61a143",files=["","aberturas/","casas/","finais/","finais/dama/","finais/torre/","finais/escada/","finais/afogamento/","finais/quadrado/","finais/oposicao/","finais/chave/","finais/peao-torre/","finais/ruptura/","finais/corrida/","finais/atras/","finais/lucena/","finais/philidor/","finais/bispo-errado/","finais/bloqueio/","finais/cavalo/","finais/bispos/","finais/bispo-cavalo/","finais/dama-peao/","finais/saavedra/","abertura/italiana/","abertura/espanhola/","abertura/escocesa/","abertura/gambito-do-rei/","abertura/siciliana/","abertura/francesa/","abertura/caro-kann/","abertura/escandinava/","abertura/pirc/","abertura/gambito-da-dama/","abertura/eslava/","abertura/londres/","abertura/india-do-rei/","abertura/nimzoindia/","abertura/inglesa/","abertura/reti/","enxadria-8c2def024c1b.woff2","enxadria-9fea608a947e.woff2","enxadria-f80358ad8630.js","enxadria-db594338f615.css","stockfish.js","stockfish.wasm","manifest.webmanifest","icone.svg","icone-180.png","icone-192.png","icone-512.png","icone-mask.png"]
const prefix='enxadria:'+self.registration.scope+':'
const current=prefix+version
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(current).then(cache=>
    cache.addAll(files.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))
  ).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys()
    await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==current).map(key=>caches.delete(key)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return
  const url=new URL(request.url)
  if(request.mode==='navigate'){
    url.pathname=url.pathname.replace(/\/index\.html$/,'/')
    if(!url.pathname.endsWith('/'))url.pathname+='/'
    url.search=''
  }
  event.respondWith((async()=>{
    const cache=await caches.open(current)
    return await cache.match(url.href)||fetch(request)
  })())
})

self.addEventListener('message',event=>{
  if(event.data==='version')event.source.postMessage({type:'version',version})
})
