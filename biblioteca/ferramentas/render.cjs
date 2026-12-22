const fs=require('fs');const {default:mods,renderToStaticMarkup:r}=require('./out.cjs');
const out={};let n=0,err=0,size=0;
const log=console.error;console.error=()=>{};
for(const [f,m] of mods){const p=f.replace(/(?<!_)\d+$/,'');out[p]??={};
 for(const k in m){const it=m[k];const o={};
  for(const q in it) if(q!=='jsx') o[q]=it[q];
  if(it.jsx) try{o.h=r(it.jsx).replace(/ data-hash-target="(true)?"/g,'')}catch(e){err++;if(err<15)log(f,k,e.message)}
  out[p][k]=o;n++;size+=(o.h||'').length}}
fs.writeFileSync('all.json',JSON.stringify(out));log(n,err,size);
const by=Object.entries(out).map(([p,m])=>[p,Object.keys(m).length,Object.values(m).reduce((a,x)=>a+(x.h||'').length,0)]).sort((a,b)=>b[2]-a[2]);
log(by.map(b=>b.join(':')).join(' '));
