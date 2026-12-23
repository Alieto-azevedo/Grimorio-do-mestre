// Guarda o app e os dados no aparelho. Aumente VERSAO ao publicar mudanças no app; DADOS só quando a pasta data mudar.
// Usa IndexedDB, e não a Cache Storage, porque o Grimório fica no mesmo endereço e limpa os caches que não são dele.
const VERSAO='app-4',DADOS='dados-1';
const APP=['index.html','config.js','css/app.css','js/app.js','js/core.js','js/lib.js','js/ficha.js','js/pet.js','js/imagem.js','js/rules.js','manifest.webmanifest','icons/icone-192.png','icons/icone-512.png',...['alegreya-latin-500','alegreya-latin-700','alegreya-latin-800','alegreya-sans-latin-400','alegreya-sans-latin-500','alegreya-sans-latin-700'].map(f=>`fonts/${f}-normal.woff2`),'fonts/alegreya-sans-latin-400-italic.woff2'];
const BASE=['index','classes','races','feats','spells','traits','gear'].map(n=>`data/${n}.json`);
const RAIZ=new URL('./',self.location).pathname;
let bd;const abre=()=>bd??=new Promise((ok,no)=>{const r=indexedDB.open('biblioteca-pathfinder',1);r.onupgradeneeded=()=>r.result.createObjectStore('arq');r.onsuccess=()=>{r.result.onclose=()=>bd=null;ok(r.result)};r.onerror=()=>{bd=null;no(r.error)}});
const op=async(modo,f)=>{const d=await abre();return new Promise((ok,no)=>{const t=d.transaction('arq',modo);const q=f(t.objectStore('arq'));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const chave=c=>(c.startsWith('data/')?DADOS:VERSAO)+'|'+c;
const le=c=>op('readonly',s=>s.get(chave(c)));
const guarda=async(c,r)=>{const b=await r.blob();await op('readwrite',s=>s.put(b,chave(c)))};
const baixa=async c=>{const r=await fetch(new Request(c,{cache:'reload'}));if(!r.ok)throw Error(c+' '+r.status);await guarda(c,r)};
self.addEventListener('install',e=>e.waitUntil((async()=>{await Promise.all(APP.map(baixa));for(const c of BASE)if(!await le(c))await baixa(c);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const ks=await op('readonly',s=>s.getAllKeys());const velhas=ks.filter(k=>!k.startsWith(VERSAO+'|')&&!k.startsWith(DADOS+'|'));if(velhas.length)await op('readwrite',s=>{velhas.forEach(k=>s.delete(k))});await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='quantos')e.waitUntil(op('readonly',s=>s.getAllKeys()).then(k=>e.ports[0].postMessage(k.filter(x=>x.startsWith(DADOS+'|data/p/')).length),()=>e.ports[0].postMessage(0)))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(RAIZ))return;const c=u.pathname.slice(RAIZ.length)||'index.html';
 e.respondWith((async()=>{const b=await le(c).catch(()=>null);if(b)return new Response(b,{headers:{'Content-Type':b.type||'application/octet-stream'}});const r=await fetch(e.request);if(r.ok&&(c.startsWith('data/')||APP.includes(c)))await guarda(c,r.clone()).catch(()=>{});return r})())});
