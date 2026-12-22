// Base: dados, armazenamento, camadas (telas empilhadas), rolagens
export const $=(s,e=document)=>e.querySelector(s);
export function h(tag,at,...f){const [t,...c]=tag.split('.');const e=document.createElement(t||'div');if(c.length)e.className=c.join(' ');for(const k in at||{}){const v=at[k];if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='html')e.innerHTML=v;else if(k==='value')e.value=v;else if(k==='checked'||k==='selected'||k==='disabled')e[k]=!!v;else if(k==='class')e.className+=(e.className?' ':'')+v;else e.setAttribute(k,v)}add(e,f);return e}
function add(e,f){for(const x of f)if(x==null||x===false)continue;else if(Array.isArray(x))add(e,x);else e.append(x.nodeType?x:document.createTextNode(x))}
export const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const S=(p,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${p}</svg>`;
export const IC={livro:S('<path d="M4 5.5A2.5 2.5 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500zM4 20.500A2.500 2.500 0 0 0 6.500 21H20v-3M9 7.500h7M9 11h5"/>'),gente:S('<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><circle cx="12" cy="10" r="2.300"/><path d="M8.300 16.500c.6-2 2-3 3.700-3s3.100 1 3.700 3"/>'),dado:S('<path d="M12 2.500l8.500 5v9L12 21.500l-8.500-5v-9z"/><path d="M12 2.500L7 9h10zM7 9l-3.500 7.500L12 17zM17 9l3.500 7.500L12 17zM7 9l5 8 5-8M12 17v4.500M3.500 7.500L7 9M20.500 7.500L17 9"/>'),volta:S('<path d="M15 5l-7 7 7 7"/>'),estrela:S('<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.8z"/>'),mais:S('<path d="M12 5v14M5 12h14"/>'),x:S('<path d="M6 6l12 12M18 6L6 18"/>'),info:S('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.800v.1"/>'),lixo:S('<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"/>'),lupa:S('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>'),lapis:S('<path d="M4 20l1-4L16.500 4.500l3 3L8 19z"/>'),lua:S('<path d="M19 14.500A8 8 0 0 1 9.500 5a8 8 0 1 0 9.500 9.500z"/>'),menu:S('<path d="M12 5.500v.1M12 12v.1M12 18.500v.1" stroke-width="3"/>')};
export const ic=n=>h('span.ic',{html:IC[n]});

// ---- dados ----
const cache={};
export const dados=n=>cache[n]??=fetch(`data/${n}.json`).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete cache[n];throw e});
export const D={pronto:null};
export async function iniciarIndice(){const i=await dados('index');D.idx=i;D.pag=new Map();i.rows.forEach(r=>{D.pag.set(i.prefixes[r[0]]+'/'+r[1],r)});return i}
export function iniciarRegras(){return D.pronto??=Promise.all(['classes','races','feats','spells','traits','gear'].map(dados)).then(([c,r,f,s,t,g])=>{const m=(a,k='id')=>Object.fromEntries(a.map(x=>[x[k],x]));Object.assign(D,{classes:c,classe:m(c),racas:r,raca:m(r),talentos:f,talento:m(f),talentoNome:Object.fromEntries(f.map(x=>[x.n.toLowerCase(),x.id])),racaNome:Object.fromEntries(r.map(x=>[x.n.toLowerCase(),x.id])),magias:s,tracos:t,armas:g.weapons,armaduras:g.armors,itens:g.items});return D}).catch(e=>{D.pronto=null;throw e})}
export async function pagina(k){const r=D.pag.get(k);if(!r)return null;const b=await dados('p/'+r[3]);return{t:r[2],h:b[k].replace(/undefined( \+undefined)?/g,'—')}}

// ---- armazenamento ----
export const ls={get(k,d){try{return JSON.parse(localStorage.getItem('fpf.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('fpf.'+k,JSON.stringify(v));return true}catch{return false}}};
export const chars=ls.get('chars',{});let col=null;const espera={};
// estado: local | conectando | nuvem | erro. tipo: conta (Firebase do Grimório) | claude (artefato)
export const sinc={estado:'local',tipo:null,email:'',ouvintes:new Set()};
const avisa=()=>sinc.ouvintes.forEach(f=>f());const muda=(e)=>{sinc.estado=e;avisa()};
const lapides=ls.get('apagadas',{});
// segunda cópia no aparelho, caso o navegador perca o localStorage
let bdF;const abreBD=()=>bdF??=new Promise((ok,no)=>{const r=indexedDB.open('biblioteca-fichas',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const espelha=()=>abreBD().then(d=>{d.transaction('kv','readwrite').objectStore('kv').put(JSON.stringify(chars),'chars')}).catch(()=>{});
const persiste=()=>{const ok=ls.set('chars',chars);espelha();return ok};
export async function recuperar(){try{const d=await abreBD();const t=await new Promise((ok,no)=>{const q=d.transaction('kv').objectStore('kv').get('chars');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});let n=0;for(const[k,c]of Object.entries(JSON.parse(t||'{}')))if(!lapides[k]&&(!chars[k]||(c.upd||0)>(chars[k].upd||0))){junta(k,c);n++}if(n){ls.set('chars',chars);avisa()}}catch{}if(Object.keys(chars).length)espelha()}
function junta(id,n){const a=chars[id];if(a){for(const k in a)delete a[k];Object.assign(a,n);document.dispatchEvent(new CustomEvent('ficha-mudou'))}else chars[id]=n}
const envia=c=>{clearTimeout(espera[c.id]);delete espera[c.id];if(!col)return;const u=c.upd||1,{nuvem,...x}=c;return col.doc(c.id).set({upd:u,nome:c.nome||'',j:JSON.stringify({...x,upd:u})}).then(()=>{c.nuvem=u;persiste();if(sinc.estado==='erro')sinc.estado='nuvem';avisa()}).catch(e=>{console.error(e);muda('erro')})};
export function salvar(c){c.upd=Date.now();chars[c.id]=c;delete lapides[c.id];if(!persiste()&&!col)aviso('Não consegui salvar neste navegador. Exporte a ficha antes de fechar.');navigator.storage?.persist?.().catch?.(()=>{});clearTimeout(espera[c.id]);if(col)espera[c.id]=setTimeout(()=>envia(c),700)}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')for(const id in espera)chars[id]&&envia(chars[id])});
const enterra=(id,t)=>col?.doc(id).set({upd:t,nome:'',apagada:true}).catch(()=>{});
export function apagar(id){clearTimeout(espera[id]);delete espera[id];delete chars[id];lapides[id]=Date.now();ls.set('apagadas',lapides);persiste();enterra(id,lapides[id])}
// Uma ficha só some daqui se outro aparelho a apagou de propósito. Faltar na nuvem faz enviar, nunca apagar.
function observa(){const minha=col;return col.onSnapshot(s=>{if(col!==minha)return;const la=new Set();for(const d of s.docs){const v=d.data();la.add(d.id);const a=chars[d.id];
   if(v.apagada){if(a&&v.upd>=(a.upd||0))delete chars[d.id];else if(a&&!s.metadata?.fromCache)envia(a);continue}
   if(lapides[d.id]>=v.upd){enterra(d.id,lapides[d.id]);continue}
   if(!a||v.upd>(a.upd||0)){try{const n=JSON.parse(v.j);n.nuvem=n.upd=v.upd;junta(d.id,n)}catch(e){console.error(e)}}else if(v.upd<a.upd){if(!espera[d.id]&&!s.metadata?.fromCache)envia(a)}else a.nuvem=v.upd}
  if(!s.metadata?.fromCache){for(const k in chars)if(!la.has(k))envia(chars[k]);sinc.estado='nuvem'}
  persiste();avisa()},e=>{console.error(e);muda('erro')})}
// artefato do Claude
export async function ligarClaude(){for(let i=0;i<40&&!window.claude?.use;i++)await new Promise(r=>setTimeout(r,250));if(!window.claude?.use)return;sinc.tipo='claude';muda('conectando');try{const [db,u]=await Promise.all([claude.use('db'),claude.use('user')]);const id=u&&await u.id();if(!db||!id)return muda('erro');col=db.collection('data/users/'+id);observa()}catch(e){console.error(e);muda('erro')}}
// conta do Grimório (Firebase)
let fb=null,para=null;
async function carregaFB(){if(fb)return fb;const B='https://www.gstatic.com/firebasejs/10.14.1/';const [X,A,F]=await Promise.all(['app','auth','firestore'].map(n=>import(B+`firebase-${n}.js`)));const app=X.initializeApp(window.FIREBASE_CONFIG);const auth=A.getAuth(app);await A.setPersistence(auth,A.browserLocalPersistence);let db;try{db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch{db=F.getFirestore(app)}return fb={A,F,auth,db}}
let ligando=null;
export function ligarConta(){if(!window.FIREBASE_CONFIG)return Promise.resolve();sinc.tipo='conta';return ligando??=(async()=>{muda('conectando');const {A,F,auth,db}=await carregaFB();await new Promise(ok=>A.onAuthStateChanged(auth,u=>{para?.();para=null;col=null;sinc.email=u?.email||'';if(u){const c=F.collection(db,'usuarios',u.uid,'fichas');col={doc:id=>{const r=F.doc(c,id);return{set:b=>F.setDoc(r,b)}},onSnapshot:(n,e)=>F.onSnapshot(c,{includeMetadataChanges:true},n,e)};muda('conectando');para=observa()}else muda('local');ok()}))})().catch(e=>{console.error(e);ligando=null;muda('erro');throw e})}
addEventListener('online',()=>{if(sinc.tipo==='conta'&&!ligando)ligarConta().catch(()=>{})});
export const conta={async entrar(e,s){await ligarConta();await fb.A.signInWithEmailAndPassword(fb.auth,e,s)},async criar(e,s){await ligarConta();await fb.A.createUserWithEmailAndPassword(fb.auth,e,s)},async senha(e){await ligarConta();await fb.A.sendPasswordResetEmail(fb.auth,e)},async sair(){for(const id in espera)await envia(chars[id]);await fb.A.signOut(fb.auth)}};

// ---- camadas ----
const camadas=[];let hist=0;const raiz=()=>$('#camadas');
export function abrir(el,{tipo='tela',aoFechar}={}){el.classList.add('camada',tipo);const foco=document.activeElement;camadas.push({el,aoFechar,foco});raiz().append(el);if(hist<camadas.length){try{history.pushState({n:camadas.length},'');hist++}catch{}}document.body.classList.add('com-camada');el.tabIndex=-1;el.focus({preventScroll:true});return el}
export function fechar(){const c=camadas.pop();if(!c)return;c.el.remove();c.aoFechar?.();if(!camadas.length)document.body.classList.remove('com-camada');c.foco?.isConnected&&c.foco.focus?.({preventScroll:true})}
addEventListener('popstate',()=>{hist=Math.max(0,hist-1);if(camadas.length)fechar();else if(hist>0)try{history.back()}catch{}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&camadas.length)fechar()});
export const barra=(t,...acoes)=>h('header.barra',null,h('button.bt-ic',{'aria-label':'Voltar',onclick:fechar},ic('volta')),h('h1',null,t),...acoes);
export function folha(titulo,...corpo){const cx=h('div.folha-cx',{role:'dialog','aria-label':titulo},h('div.folha-topo',null,h('h2',null,titulo),h('button.bt-ic',{'aria-label':'Fechar',onclick:fechar},ic('x'))),h('div.folha-corpo',null,...corpo));return abrir(h('div',{onclick:e=>{if(e.target===e.currentTarget)fechar()}},cx),{tipo:'folha'})}
export function confirmar(t,msg,ok,f){folha(t,h('p',null,msg),h('div.linha.fim',null,h('button.bt',{onclick:fechar},'Cancelar'),h('button.bt.perigo',{onclick:()=>{fechar();f()}},ok)))}
let tAv;export function aviso(...c){const a=$('#aviso');a.replaceChildren(...c.map(x=>x.nodeType?x:document.createTextNode(x)));a.className='on';clearTimeout(tAv);tAv=setTimeout(()=>a.className='',c[0]?.nodeType?6000:3200)}

// ---- dados (rolagem) ----
export const historico=ls.get('hist',[]);const d=n=>1+Math.floor(Math.random()*n);
export function rolarExpr(e){let t=0;const p=[];const re=/([+\-−]?)\s*(?:(\d*)d(\d+)|(\d+))/gi;let m;while(m=re.exec(e)){const s=m[1]&&m[1]!=='+'?-1:1;if(m[3]){const q=Math.min(100,+(m[2]||1)),l=Array.from({length:q},()=>d(+m[3]));t+=s*l.reduce((a,b)=>a+b,0);p.push((s<0?'−':p.length?'+':'')+'['+l.join(', ')+']')}else{t+=s*+m[4];p.push((s<0?'−':p.length?'+':'')+m[4])}}return{t,p:p.join(' ')}}
const sg=n=>(n<0?'−':'+')+Math.abs(n);
function mostra(nome,total,det,cl,acao){historico.unshift({n:nome,t:total,d:det,h:Date.now()});historico.length=Math.min(historico.length,60);ls.set('hist',historico);aviso(h('div.rol',{class:cl},h('b',null,total),h('div',null,h('strong',null,nome),h('small',null,det)),acao))}
export function rolar(nome,b,crit){const r=d(20);const am=crit?.am&&r>=crit.am;const cl=r===20||am?'bom':r===1?'ruim':'';mostra(nome,r+b,`d20 (${r}) ${sg(b)}`+(am?' · ameaça de crítico':r===20?' · 20 natural':r===1?' · 1 natural':''),cl,crit&&h('button.bt',{onclick:()=>rolarDano(nome,crit.dado,crit.bd,am?crit.mu:1)},am?`Crítico ×${crit.mu}`:'Dano'))}
export function rolarDano(nome,dado,b,mu=1){let t=0;const ps=[];for(let i=0;i<mu;i++){const r=rolarExpr(dado);t+=r.t+b;ps.push(r.p)}mostra(nome+' · dano',Math.max(1,t),`${ps.join(' + ')} ${sg(b*mu)}`,'')}
export function rolarLivre(e){const r=rolarExpr(e);mostra(e,r.t,r.p,'')}
