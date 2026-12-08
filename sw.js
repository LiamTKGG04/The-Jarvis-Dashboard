/* J.A.R.V.I.S. Dashboard — unified service worker v3.2 */
const CACHE_NAME = "jarvis-dashboard-v3-2";
const CORE_FILES = [
  "./",
  "./index.html",
  "./brain-core.jpg",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(names=>Promise.all(
    names.filter(name=>name.startsWith("jarvis-dashboard-")&&name!==CACHE_NAME).map(name=>caches.delete(name))
  )).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  const shell=req.mode==="navigate"||url.pathname.endsWith("/index.html")||url.pathname.endsWith("/brain-core.jpg")||url.pathname.endsWith("/manifest.webmanifest");
  if(shell){
    event.respondWith(fetch(req).then(response=>{
      if(response&&response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,copy));}
      return response;
    }).catch(()=>caches.match(req).then(cached=>cached||(req.mode==="navigate"?caches.match("./index.html"):undefined))));
  }else{
    event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
  }
});
