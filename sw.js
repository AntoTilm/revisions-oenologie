/* Lire et remplir une fiche sans réseau : la salle de cours n'en a pas toujours.
   Le réseau passe d'abord, donc une correction publiée s'affiche tout de suite ; s'il manque ou s'il traîne plus de
   4 secondes, on sert la copie gardée. Rien à tenir à jour ici : la liste des fichiers est lue dans index.html.
   Les trois sites partagent la même adresse (antotilm.github.io) : ne jamais toucher aux réserves des deux autres. */
const RESERVE="oenologie-v1",PATIENCE=4000,ICI=self.registration.scope;
const cle=u=>{const x=new URL(u);x.hash="";if(x.href.startsWith(ICI))x.search="";if(x.pathname.endsWith("/index.html"))x.pathname=x.pathname.slice(0,-10);return x.href;};

self.addEventListener("install",e=>e.waitUntil((async()=>{
  const c=await caches.open(RESERVE),r=await fetch(ICI,{cache:"no-cache"}),page=await r.clone().text();
  await c.put(ICI,r);
  const l=[...page.matchAll(/(?:src|href)="((?:js|css|icones)\/[^"]+|manifest\.webmanifest)"/g)].map(m=>new URL(m[1],ICI).href);
  await Promise.all(l.map(async u=>{const x=await fetch(u,{cache:"no-cache"});if(x.ok)await c.put(cle(u),x);}));
  await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith("oenologie-")&&k!==RESERVE)await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch",e=>{
  const q=e.request,police=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(q.url);
  if(q.method!=="GET"||(!q.url.startsWith(ICI)&&!police)||q.headers.has("range"))return;
  e.respondWith((async()=>{
    const c=await caches.open(RESERVE),k=cle(q.url),gardee=await c.match(k);
    /* les polices et les images ne changent pas : la copie d'abord */
    if(gardee&&(police||/\.(jpe?g|png|webp|svg|woff2)$/.test(k)))return gardee;
    const reseau=fetch(q).then(r=>{if((r.ok||(police&&r.type==="opaque"))&&!r.redirected){const x=r.clone();e.waitUntil(c.put(k,x).catch(()=>{}));}return r;});
    reseau.catch(()=>{});
    if(!gardee)return reseau;
    try{return await Promise.race([reseau,new Promise(ok=>setTimeout(()=>ok(gardee),PATIENCE))]);}catch(err){return gardee;}
  })());
});
