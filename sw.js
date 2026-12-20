// © 2026 Jörg Enders. Nutzung gemäß LICENSE.txt; gemeinfreie Inhalte und
// Drittanbieterlizenzen bleiben unberührt.
const APP_VERSION = "3.16";
const CACHE_PREFIX = "weihnachtsnoten-"+self.registration.scope+"-v";
const CACHE = CACHE_PREFIX+APP_VERSION;
const CORE = ["./index.html","./manifest.webmanifest","./icon-192-v39.png","./icon-512-v39.png","./horn-samples.json"];
const absolute = p=>new URL(p,self.registration.scope).href;
const START = absolute("./index.html");
self.addEventListener("install",event=>{
 // No network access is required for launching an already installed version.
 // A new worker activates only after the complete new offline package exists.
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE),controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),25000);
  try{
   const requests=CORE.map(p=>new Request(absolute(p),{cache:"reload",signal:controller.signal}));
   await cache.addAll(requests);
   await self.skipWaiting();
  }finally{clearTimeout(timer);}
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys()){
   if(name===CACHE)continue;
   if(name.startsWith(CACHE_PREFIX)){await caches.delete(name);continue;}
   if(/^weihnachtsnoten-v\d/.test(name)){const prior=await caches.open(name);if(await prior.match(START))await caches.delete(name);}
  }
  await self.clients.claim();
 })());
});
const retryPage=()=>new Response('<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Weihnachtsnoten</title><body style="font:18px system-ui;background:#f4f3ed;color:#183c35;padding:28px"><h1>Weihnachtsnoten</h1><p>Die gespeicherte App ist gerade nicht verfügbar. Bitte verbinde dich kurz mit dem Internet und starte erneut.</p><button style="font:inherit;padding:12px 20px" onclick="location.reload()">Erneut versuchen</button></body></html>',{status:503,headers:{"Content-Type":"text/html; charset=utf-8"}});
self.addEventListener("fetch",event=>{
 const request=event.request,u=new URL(request.url);
 if(request.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
 if(request.mode==="navigate"){
  if(u.pathname!==new URL(self.registration.scope).pathname&&u.pathname!==new URL(START).pathname)return;
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   // Serve the versioned app shell immediately. Worker update checks run
   // independently and never wait in the navigation/launch path.
   const cached=await cache.match(START);
   if(cached)return cached;
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
   try{
    const response=await fetch(request,{cache:"no-store",signal:controller.signal});
    if(!response.ok)return retryPage();
    await cache.put(START,response.clone());
    return response;
   }catch{return retryPage();}
   finally{clearTimeout(timer);}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),hit=await cache.match(request);
  if(hit)return hit;
  const response=await fetch(request);
  if(response.ok){try{await cache.put(request,response.clone());}catch{}}
  return response;
 })());
});
