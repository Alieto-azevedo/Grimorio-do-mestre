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
export const chars=ls.get('chars',{});let col=null;const espera={};export const sinc={estado:'local',ouvintes:new Set()};
const avisa=()=>sinc.ouvintes.forEach(f=>f());
const envia=c=>col?.doc(c.id).set({upd:c.upd,nome:c.nome||'',j:JSON.stringify(c)}).then(()=>{if(!c.nuvem){c.nuvem=1;ls.set('chars',chars)}}).catch(()=>{sinc.estado='erro';avisa()});
export function salvar(c){c.upd=Date.now();chars[c.id]=c;if(!ls.set('chars',chars)&&!col)aviso('Não consegui salvar neste navegador. Exporte a ficha antes de fechar.');clearTimeout(espera[c.id]);if(col)espera[c.id]=setTimeout(()=>envia(c),700)}
export function apagar(id){clearTimeout(espera[id]);delete chars[id];ls.set('chars',chars);col?.doc(id).delete().catch(()=>{})}
export async function ligarNuvem(){try{if(!window.claude?.use)return;const [db,u]=await Promise.all([claude.use('db'),claude.use('user')]);const id=u&&await u.id();if(!db||!id)return;col=db.collection('data/users/'+id);
 col.onSnapshot(s=>{const vivos=new Set();for(const d of s.docs){const v=d.data();vivos.add(d.id);const a=chars[d.id];if(!a||v.upd>(a.upd||0)){try{const n=JSON.parse(v.j);n.nuvem=1;if(a){for(const k in a)delete a[k];Object.assign(a,n);document.dispatchEvent(new CustomEvent('ficha-mudou'))}else chars[d.id]=n}catch{}}else if(v.upd<a.upd)envia(a)}
  if(!s.metadata?.fromCache)for(const k in chars)if(!vivos.has(k)){if(chars[k].nuvem)delete chars[k];else envia(chars[k])}
  ls.set('chars',chars);sinc.estado='nuvem';avisa()},()=>{sinc.estado='erro';avisa()})}catch{}}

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
