// © 2026 Jörg Enders. Nutzung gemäß LICENSE.txt bzw. den in der App angezeigten Nutzungsbedingungen. Gemeinfreie Inhalte und Drittanbieterlizenzen bleiben unberührt.
// Release version generated from the same constant as the HTML label.
const APP_VERSION = "3.5";
const CACHE_PREFIX = "weihnachtsnoten-"+self.registration.scope+"-v";
const CACHE = CACHE_PREFIX+APP_VERSION;
const CORE = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
const absolute = p=>new URL(p,self.registration.scope).href;
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE.map(p=>new Request(absolute(p),{cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys()){
   if(name===CACHE)continue;
   if(name.startsWith(CACHE_PREFIX)){await caches.delete(name);continue;}
   // Clean only legacy production caches which actually contain this app, not the separate pilot.
   if(/^weihnachtsnoten-v\d/.test(name)){const prior=await caches.open(name);if(await prior.match(absolute("./index.html")))await caches.delete(name);}
  }
  await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==="navigate"){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{
    // Always check the server on navigation, even within the HTTP-cache freshness period.
    const response=await fetch(request,{cache:"no-store"});
    if(response.ok){await cache.put(absolute("./index.html"),response.clone());return response;}
    if(response.status>=500)return (await cache.match(absolute("./index.html")))||response;
    return response;
   }catch{return (await cache.match(absolute("./index.html")))||Response.error();}
  })());
  return;
 }
 event.respondWith((async()=>{const cache=await caches.open(CACHE),hit=await cache.match(request);if(hit)return hit;const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response;})());
});
