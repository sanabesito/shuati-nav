
const ID='learning-italian-voyage-preview-v1',SNAP='italian-voyage';
const BASE=new URL('./',self.location.href).href,DATA=new URL('../'+SNAP+'/',BASE).href;
const OWN=["", "index.html", "app.js", "preview.css", "preview-ui.js"],FILES=["daily.json", "data.js", "giulia.svg", "icon.svg", "style.css", "audio/01.mp3", "audio/02.mp3", "audio/03.mp3", "audio/04.mp3", "audio/05.mp3", "audio/06.mp3", "audio/07.mp3", "audio/08.mp3", "audio/09.mp3", "audio/10.mp3", "audio/11.mp3", "audio/12.mp3", "audio/13.mp3", "audio/14.mp3", "audio/15.mp3", "audio/16.mp3", "audio/17.mp3", "audio/18.mp3", "audio/19.mp3", "audio/20.mp3", "audio/21.mp3", "audio/22.mp3", "audio/23.mp3", "audio/24.mp3", "audio/25.mp3", "audio/26.mp3", "audio/27.mp3", "audio/28.mp3"];
const DAILY=new Set(['daily.json','articles.json']);
const fullKey=u=>{let a=new URL(u);a.search='';a.hash='';return a.href};
async function putOK(c,key,res){if(res&&res.ok&&res.status===200)await c.put(key,res.clone());return res}
async function warm(c,urls){for(let i=0;i<urls.length;i+=8)await Promise.all(urls.slice(i,i+8).map(async url=>{let r=await fetch(url,{cache:'reload'});if(!r.ok||r.status!==200)throw Error('cache '+url);await c.put(url,r)}))}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(ID);await warm(c,OWN.map(n=>new URL(n,BASE).href));await warm(c,FILES.map(n=>new URL(n,DATA).href));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=await caches.keys();await Promise.all(old.filter(k=>k.startsWith(ID.split('-v')[0]+'-v')&&k!==ID).map(k=>caches.delete(k)));await self.clients.claim()})()));
async function networkFirst(req,key,c,name){
 const cached=await c.match(key);const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),4500);
 try{let r=await fetch(req,{cache:'no-store',signal:ctrl.signal});if(!r.ok)throw Error('HTTP');const data=await r.clone().json();if(name==='daily.json'){if(SNAP==='italian-voyage'){if(!data||!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||!Number.isInteger(data.lesson)||!Number.isInteger(data.phrase))throw Error('invalid')}else if(!Array.isArray(data)||!data.every(x=>x&&x.date))throw Error('invalid')}else if(!Array.isArray(data))throw Error('invalid');
 if(cached&&name==='daily.json'&&SNAP==='italian-voyage'){const previous=await cached.clone().json();if(previous.date>data.date)return cached}
 await c.put(key,r.clone());return r
 }catch(e){return cached||new Response('[]',{status:503,headers:{'Content-Type':'application/json'}})}finally{clearTimeout(timer)}
}
async function ranged(req,key,c){
 let saved=await c.match(key);if(!saved)return fetch(req);const buf=await saved.arrayBuffer(),m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range')||'');if(!m)return saved;const start=m[1]?Number(m[1]):Math.max(0,buf.byteLength-Number(m[2])),end=m[1]&&m[2]?Math.min(Number(m[2]),buf.byteLength-1):buf.byteLength-1;
 if(start>end||start>=buf.byteLength)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+buf.byteLength}});
 return new Response(buf.slice(start,end+1),{status:206,headers:{'Content-Type':saved.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(end-start+1),'Accept-Ranges':'bytes','Content-Range':'bytes '+start+'-'+end+'/'+buf.byteLength}})
}
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||(!u.href.startsWith(BASE)&&!u.href.startsWith(DATA)))return;
 const name=u.pathname.split('/').pop(),key=fullKey(u.href);
 e.respondWith((async()=>{const c=await caches.open(ID);if(DAILY.has(name)&&u.href.startsWith(DATA))return networkFirst(e.request,key,c,name);
 if(e.request.headers.has('Range'))return ranged(e.request,key,c);
 const cached=await c.match(key);if(cached)return cached;
 try{return await putOK(c,key,await fetch(e.request))}catch(e){return new Response('暂时无法加载，请联网重试。',{status:503,headers:{'Content-Type':'text/plain;charset=UTF-8'}})}
 })())
});
