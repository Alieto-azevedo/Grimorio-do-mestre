// node ferramentas/teste-pet.mjs (na pasta biblioteca): confere a leitura de todas as criaturas
import fs from 'fs';globalThis.localStorage={getItem:()=>null,setItem(){}};globalThis.addEventListener=()=>{};globalThis.document={querySelector:()=>null};
const P=await import('../js/pet.js');const d=new URL('../data/',import.meta.url);const i=JSON.parse(fs.readFileSync(new URL('index.json',d)));const all={};for(let n=0;n<i.chunks;n++)Object.assign(all,JSON.parse(fs.readFileSync(new URL('p/'+n+'.json',d))));
const nan=p=>JSON.stringify(p,(k,v)=>typeof v==='number'&&!isFinite(v)?'RUIM':v).includes('RUIM');const eq=(n,a,b)=>console.log(JSON.stringify(a)===JSON.stringify(b)?'ok':'FALHOU',n,JSON.stringify(a));
let w=P.lerCompanheiro(all['companion/wolf'],'Wolf',1);eq('lobo 1',[w.dv,w.pv,w.ca,w.fort,w.ref,w.will,w.ataques[0].at,w.ataques[0].bd],[2,13,14,5,5,1,2,1]);
w=P.lerCompanheiro(all['companion/wolf'],'Wolf',7);eq('lobo 7',[w.tam,w.abil.str,w.abil.dex,w.abil.con,w.ca,w.ataques[0].dado,w.ataques[0].at],['Large',23,15,19,19,'1d8',9]);
const g=P.lerCriatura(all['monster/griffon'],'Griffon');eq('grifo',[g.dv,g.pv,g.ca,g.dmc,g.ataques.map(a=>[a.n,a.at,a.dado,a.bd])],[5,42,17,21,[['bite',8,'1d6',3],['2 talons',7,'1d6',3]]]);
const f=P.tornarFamiliar(P.lerCriatura(all['monster/familiar_cat'],'Cat'),3,{bba:1,nivel:3,pv:{t:20},classes:[]});eq('gato familiar 3',[f.pv,f.ca,f.abil.int,f.ataques[0].at],[10,16,7,5]);
let n=0,s=[],m=0,sm=0;for(const k in all){if(k.startsWith('companion/'))for(const l of[1,4,7,20]){const p=P.lerCompanheiro(all[k],k,l);n++;if(nan(p)||!p.ataques.length)s.push(k+l)}if(k.startsWith('monster/')){const p=P.lerCriatura(all[k],k);m++;if(nan(p))s.push(k);if(!p.ataques.length||p.pv<2&&p.ca===10)sm++}}
console.log('companheiros',n,'criaturas',m,'com falha',s.length,s.slice(0,12).join(' '),'| criaturas sem ataque lido',sm);
