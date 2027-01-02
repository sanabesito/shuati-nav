
const ID='learning-english-island-preview-v1',SNAP='english-island';
const BASE=new URL('./',self.location.href).href,DATA=new URL('../'+SNAP+'/',BASE).href;
const OWN=["", "index.html", "app.js", "preview.css", "preview-ui.js", "mcm-reader.js"],FILES=["articles.json", "daily.json", "data.js", "icon-192.png", "icon-512.png", "mcm-data.js", "mcm-dict.json", "mcm-dictionary-LICENSE.txt", "style.css", "audio/daily-2026-12-30.mp3", "audio/daily-2026-12-31.mp3", "audio/dialog-0.mp3", "audio/dialog-1.mp3", "audio/dialog-10.mp3", "audio/dialog-11.mp3", "audio/dialog-12.mp3", "audio/dialog-13.mp3", "audio/dialog-14.mp3", "audio/dialog-15.mp3", "audio/dialog-16.mp3", "audio/dialog-17.mp3", "audio/dialog-2.mp3", "audio/dialog-3.mp3", "audio/dialog-4.mp3", "audio/dialog-5.mp3", "audio/dialog-6.mp3", "audio/dialog-7.mp3", "audio/dialog-8.mp3", "audio/dialog-9.mp3", "audio/long1.mp3", "audio/long2.mp3", "audio/m1.mp3", "audio/m16.mp3", "audio/m17.mp3", "audio/m18.mp3", "audio/m19.mp3", "audio/m2.mp3", "audio/m20.mp3", "audio/m3.mp3", "audio/m4.mp3", "audio/m5.mp3", "audio/manifest.json", "audio/note.mp3", "audio/p1.mp3", "audio/p2.mp3", "audio/p3.mp3", "audio/p4.mp3", "audio/p5.mp3", "audio/p6.mp3", "audio/phrase-0.mp3", "audio/phrase-1.mp3", "audio/phrase-10.mp3", "audio/phrase-11.mp3", "audio/phrase-12.mp3", "audio/phrase-13.mp3", "audio/phrase-14.mp3", "audio/phrase-15.mp3", "audio/phrase-16.mp3", "audio/phrase-17.mp3", "audio/phrase-2.mp3", "audio/phrase-3.mp3", "audio/phrase-4.mp3", "audio/phrase-5.mp3", "audio/phrase-6.mp3", "audio/phrase-7.mp3", "audio/phrase-8.mp3", "audio/phrase-9.mp3", "audio/phrases-manifest.json", "audio/summary.mp3", "audio/word-0.mp3", "audio/word-1.mp3", "audio/word-10.mp3", "audio/word-11.mp3", "audio/word-12.mp3", "audio/word-13.mp3", "audio/word-14.mp3", "audio/word-15.mp3", "audio/word-16.mp3", "audio/word-17.mp3", "audio/word-18.mp3", "audio/word-19.mp3", "audio/word-2.mp3", "audio/word-20.mp3", "audio/word-21.mp3", "audio/word-22.mp3", "audio/word-23.mp3", "audio/word-24.mp3", "audio/word-25.mp3", "audio/word-26.mp3", "audio/word-27.mp3", "audio/word-28.mp3", "audio/word-29.mp3", "audio/word-3.mp3", "audio/word-30.mp3", "audio/word-31.mp3", "audio/word-32.mp3", "audio/word-33.mp3", "audio/word-34.mp3", "audio/word-35.mp3", "audio/word-36.mp3", "audio/word-37.mp3", "audio/word-38.mp3", "audio/word-39.mp3", "audio/word-4.mp3", "audio/word-40.mp3", "audio/word-41.mp3", "audio/word-42.mp3", "audio/word-43.mp3", "audio/word-44.mp3", "audio/word-45.mp3", "audio/word-46.mp3", "audio/word-47.mp3", "audio/word-48.mp3", "audio/word-49.mp3", "audio/word-5.mp3", "audio/word-50.mp3", "audio/word-51.mp3", "audio/word-52.mp3", "audio/word-53.mp3", "audio/word-54.mp3", "audio/word-55.mp3", "audio/word-56.mp3", "audio/word-57.mp3", "audio/word-58.mp3", "audio/word-59.mp3", "audio/word-6.mp3", "audio/word-60.mp3", "audio/word-61.mp3", "audio/word-62.mp3", "audio/word-63.mp3", "audio/word-64.mp3", "audio/word-65.mp3", "audio/word-66.mp3", "audio/word-67.mp3", "audio/word-68.mp3", "audio/word-69.mp3", "audio/word-7.mp3", "audio/word-70.mp3", "audio/word-71.mp3", "audio/word-8.mp3", "audio/word-9.mp3", "vendor/LICENSE", "vendor/pdf.min.mjs", "vendor/pdf.worker.min.mjs"];
const DAILY=new Set(['daily.json','articles.json']);
const fullKey=u=>{let a=new URL(u);a.search='';a.hash='';return a.href};
async function putOK(c,key,res){if(res&&res.ok&&res.status===200)await c.put(key,res.clone());return res}
async function warm(c,urls){for(let i=0;i<urls.length;i+=8)await Promise.all(urls.slice(i,i+8).map(async url=>{let r=await fetch(url,{cache:'reload'});if(!r.ok||r.status!==200)throw Error('cache '+url);await c.put(url,r)}))}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(ID);await warm(c,OWN.map(n=>new URL(n,BASE).href));await warm(c,FILES.map(n=>new URL(n,DATA).href));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=await caches.keys();await Promise.all(old.filter(k=>k.startsWith(ID.split('-v')[0]+'-v')&&k!==ID).map(k=>caches.delete(k)));await self.clients.claim()})()));
async function networkFirst(req,key,c,name){
 const cached=await c.match(key);const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),4500);
 try{let r=await fetch(req,{cache:'no-store',signal:ctrl.signal});if(!r.ok)throw Error('HTTP');const data=await r.clone().json();if(name==='daily.json'){if(SNAP==='italian-voyage'){if(!data||!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||!Number.isInteger(data.lesson)||!Number.isInteger(data.phrase))throw Error('invalid')}else if(!Array.isArray(data)||!data.every(x=>x&&x.date))throw Error('invalid')}else if(!Array.isArray(data))throw Error('invalid');
 if(name==='daily.json'&&SNAP==='english-island'){
  for(const card of data)if(card.audioUrl){
    if(!/^\.\/audio\/daily-\d{4}-\d{2}-\d{2}\.mp3(?:\?.*)?$/.test(card.audioUrl))throw Error('invalid daily audio');
    const audioKey=fullKey(new URL(card.audioUrl,DATA).href);
    if(!(await c.match(audioKey))){const speech=await fetch(audioKey,{cache:'no-store',signal:ctrl.signal});if(!speech.ok||speech.status!==200)throw Error('missing daily audio');const bytes=new Uint8Array(await speech.clone().arrayBuffer());if(bytes.length<1000||!((bytes[0]===73&&bytes[1]===68&&bytes[2]===51)||(bytes[0]===255&&(bytes[1]&224)===224)))throw Error('invalid audio');await c.put(audioKey,speech)}
  }
 }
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
