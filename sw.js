const name='uv-'+self.registration.scope;
const core=['./','manifest.webmanifest',...(["i0.png","i1.png","i2.png","i3.png","s0.mp3","s1.mp3","s2.mp3","s3.mp3","s4.mp3","s5.mp3","s6.mp3","s7.mp3","s8.mp3","s9.mp3"]),'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>Promise.all(core.map(async path=>{try{const u=new URL(path,self.registration.scope);const r=await fetch(u,{mode:u.origin===location.origin?'same-origin':'no-cors',cache:'reload'});if(r.ok||r.type==='opaque')await c.put(u,r)}catch{}}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||req.headers.has('range'))return;
 const own=req.url.startsWith(self.registration.scope);
 if(!own&&!['cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'].includes(new URL(req.url).hostname))return;
 e.respondWith((async()=>{
 const c=await caches.open(name);
 if(!own){const hit=await c.match(req);if(hit)return hit}
 try{const r=await fetch(req);if(r.ok||r.type==='opaque')await c.put(req,r.clone()).catch(()=>{});return r}
 catch{ return (await c.match(req,{ignoreSearch:true}))||(req.mode==='navigate'&&await c.match('./'))||Response.error() }
 })());
});