import fs from 'fs';import * as K from '/home/claude/app/js/rules.js';
const r=f=>JSON.parse(fs.readFileSync('/home/claude/app/data/'+f+'.json'));
const C=r('classes'),F=r('feats'),G=r('gear'),Rc=r('races');
const D={classe:Object.fromEntries(C.map(c=>[c.id,c])),raca:Object.fromEntries(Rc.map(c=>[c.id,c])),armaduras:G.armors,talentoNome:Object.fromEntries(F.map(f=>[f.n.toLowerCase(),f.id])),racaNome:Object.fromEntries(Rc.map(f=>[f.n.toLowerCase(),f.id]))};
const eq=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b)){console.log('FALHOU',n,'obtido',a,'esperado',b);process.exitCode=1}else console.log('ok',n,a)};
const W=n=>({...G.weapons.find(w=>w.n===n)});const f=id=>({id,n:F.find(x=>x.id===id).n});
// Guerreiro humano 6, For 16+2, espada longa +1
let c=K.novo();c.raca={id:'human',flex:'str'};c.abil={str:16,dex:14,con:14,int:10,wis:12,cha:8};c.niveis=Array.from({length:6},()=>({c:'fighter',fav:'pv'}));c.aum={4:'str'};
c.arm={n:'full plate'};c.esc={n:G.armors.find(a=>a.k==='shield'&&/heavy.*steel|steel.*heavy/.test(a.n)).n};c.armas=[{...W('longsword'),enh:1}];c.talentos=[f('power_attack'),{...f('weapon_focus'),w:'longsword'},{...f('weapon_specialization'),w:'longsword'},f('iron_will')];
let R=K.calcular(c,D);
eq('BBA',R.bba,6);eq('For',R.atr.str,19);eq('ataque',R.ataques[0].at,[12,7]);eq('dano',R.ataques[0].bd,7);
eq('CA 10+9+2+des1(+1 treino=2)',R.ca.t,23);eq('toque',R.toque.t,12);eq('surpreendido',R.surp.t,21);
eq('PV 10+5*6+12+6',R.pv.t,58);eq('Fort',R.res.fort.t,7);eq('Von 2+1+2',R.res.will.t,5);eq('desl placas nv6',R.desl.t,20);eq('perícias (2+0+1)*6',R.pp.total,18);eq('talentos 3+1+4',R.tal.total,8);eq('DMC',R.dmc.t,10+6+4+2);
c.jogo.ef.pa=true;R=K.calcular(c,D);eq('power attack',[R.ataques[0].at[0],R.ataques[0].bd],[10,11]);c.armas[0].mao='duas';R=K.calcular(c,D);eq('PA duas mãos: 6+1+2+6',R.ataques[0].bd,15);
// Mago 5 Int 18
c=K.novo();c.raca={id:'elf'};c.abil={str:8,dex:14,con:14,int:16,wis:12,cha:10};c.niveis=Array.from({length:5},()=>({c:'wizard'}));R=K.calcular(c,D);eq('slots mago5 int18',R.conj[0].slots.slice(0,4),[4,4,3,2]);eq('CD base',R.conj[0].cd,14);eq('PV 6+4*4+5',R.pv.t,27);
eq('prereq',K.prereq('Str 13, base attack bonus +1',null,c,R,D).map(x=>x.ok),[false,true]);eq('caster',K.prereq('Caster level 3rd',null,c,R,D)[0].ok,true);
// Hunter1/Alquimista2 raça personalizada
c=K.novo();c.raca={id:'custom',n:'Lizardfolk',m:{str:2,con:2,int:-2},na:0,sw:15};c.abil={str:14,dex:14,con:12,int:14,wis:14,cha:8};c.niveis=[{c:'hunter'},{c:'alchemist'},{c:'alchemist'}];c.jogo.ef.mutstr=true;c.armas=[W('longspear'),{n:'Mordida',k:'natural',dm:'1d3'}];R=K.calcular(c,D);
eq('BBA 0+1',R.bba,1);eq('Fort 2+3+2',R.res.fort.t,7);eq('For mutagênico',R.atr.str,20);eq('ataque lança',R.ataques[0].at,[6]);eq('dano 1.5',R.ataques[0].bd,7);console.log(R.conj.map(x=>[x.n,x.slots,x.kn,x.cd]),R.rec,R.ataques[1]);
eq('sorted trait',K.tracoAuto('+1 and CS: SnMtv'),{v:1,b:['sense_motive'],cs:['sense_motive']});eq('escolha',K.tracoAuto('+1 Diplo, K(l); CS: Diplo or K(l)').opcs,['diplomacy','k_local']);
// ladino halfling, furtividade
c=K.novo();c.raca={id:'halfling'};c.abil.dex=16;c.niveis=[{c:'rogue'}];c.per={stealth:1,acrobatics:1};c.armas=[W('dagger')];R=K.calcular(c,D);eq('Furtividade 1+4+3+4',R.per.stealth.t,12);eq('dano pequeno',R.ataques[0].dado,'1d3');
// todos os talentos/classes não quebram
let n=0,nu=0,tot=0;for(const x of F){for(const y of K.prereq(x.p,x.pf,c,R,D)){tot++;if(y.ok===null)nu++}n++}console.log('prereqs',n,'cláusulas',tot,'manuais',nu);
for(const x of C)for(const l of [1,5,x.bab.length]){const q=K.novo();q.raca={id:'dwarf'};q.niveis=Array.from({length:l},()=>({c:x.id}));q.arq[x.id]=(x.arc||[]).slice(0,2).map(a=>a.id);const z=K.calcular(q,D);if(!isFinite(z.pv.t+z.ca.t+z.res.fort.t+z.pp.total))console.log('NaN',x.id,l)}
