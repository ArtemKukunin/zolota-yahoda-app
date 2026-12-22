// Програма відкривається без інтернету. Запити до бази сюди не потрапляють.
const V='zy-4',FILES=['./','index.html','style.css','app.js','cloud.js','config.js','logo.png','manifest.webmanifest','vendor/supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),root=new URL('./',location).pathname;if(e.request.method!='GET'||u.origin!=location.origin||!FILES.some(f=>u.pathname==root+f.replace('./','')))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
