const C="wr-v1",L=["./","index.html","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>skipWaiting()));
self.onfetch=e=>{const u=new URL(e.request.url);
if(e.request.method!=="GET"||u.hostname.endsWith("supabase.co"))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))};
