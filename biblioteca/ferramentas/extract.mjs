import fs from 'fs';import zlib from 'zlib';import path from 'path';
const A=JSON.parse(fs.readFileSync('ssr/all.json'));
const J={};for(const f of fs.readdirSync('json'))if(f.endsWith('.json'))J[f.slice(0,-5)]=JSON.parse(fs.readFileSync('json/'+f));
const OUT='/home/claude/app/data';
const dec=s=>s.replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
const txt=h=>dec(h.replace(/<br\/?>/g,' ').replace(/<\/(p|div|li|td)>/g,' ').replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();
const plain=s=>s==null?'':dec(String(s).replace(/\/\*wbr\*/g,'/').replace(/‹[-a-z_0-9]+\/([^›]*)›/g,(m,t)=>t.replace(/^[^<]*?>/,'').replace(/<[^>]*$/,'').replace(/<[^>]*>/g,'').replace(/[«»]/g,'')).replace(/&(times|mdash|ndash)&/g,(m,x)=>x==='times'?'×':'-').replace(/&times;/g,'×').replace(/&#91;?&?/g,'[').replace(/&#93;?&?/g,']').replace(/\*/g,'')).replace(/\s+/g,' ').trim();
// diretivas {a=1 b="x" flag}
const attrs=s=>{const o={};const re=/([A-Za-z0-9_]+)(?:=("(?:[^"\\]|\\.)*"|[^\s}]+))?/g;let m;while(m=re.exec(s))o[m[1]]=m[2]===undefined?true:m[2].replace(/^"|"$/g,'').replace(/\\"/g,'"');return o};
const dirs=(line,name)=>{const i=line.indexOf('::'+name);if(i<0)return null;const m=line.slice(i).match(new RegExp('^::'+name+'(?:\\[([^\\]]*)\\])?\\{(.*)\\}\\s*$'));return m?{t:m[1],a:attrs(m[2])}:null};
const num=s=>{s=String(s).replace(/&mdash;|—|–/g,'-').split('/')[0].replace('+','').trim();const n=parseInt(s);return isNaN(n)?0:n};
const canon=(p,id)=>{let n=0;while(A[p]?.[id]&&!A[p][id].h&&A[p][id].copyof&&n++<9)id=A[p][id].copyof;return A[p]?.[id]?.h?id:null};

// ---------- tabelas dos índices ----------
const tables=[];for(const f in J)if(/^main/.test(f))for(const k in J[f])for(const t of J[f][k].tables||[])tables.push([k,t]);
const cell=c=>c===null||c==='~~'?null:Array.isArray(c)?c[0]:typeof c==='object'?(c.data??null):c;
const rows=(key,pred=()=>1)=>{const r=[];for(const [k,t] of tables)if(k===key&&pred(t))for(const d of t.data){const o={_:Array.isArray(d[0])?d[0]:null,link:t.columns[0].link};t.columns.forEach((c,i)=>o[c.header]=cell(d[i]));r.push(o)}return r};
const nid=s=>s.toLowerCase().replace(/[-_ /]/g,'_').replace(/[^0-9_a-z]/g,'');

// ---------- perícias ----------
const SK={acro:'acrobatics',app:'appraise',bluff:'bluff',climb:'climb',craft:'craft',diplo:'diplomacy',dis:'disguise',dd:'disable_device',ea:'escape_artist',fly:'fly',ha:'handle_animal',heal:'heal',intm:'intimidate',ka:'k_arcana',kd:'k_dungeoneering',ke:'k_engineering',kg:'k_geography',kh:'k_history',kl:'k_local',kna:'k_nature',kno:'k_nobility',kp:'k_planes',kr:'k_religion',ling:'linguistics',per:'perception',perf:'perform',prof:'profession',ride:'ride',sm:'sense_motive',soh:'sleight_of_hand',spc:'spellcraft',stl:'stealth',sur:'survival',swim:'swim',umd:'use_magic_device'};
const skillFromText=s=>{const o=[];const t=s.toLowerCase();const all={acrobatics:'acrobatics',appraise:'appraise',bluff:'bluff',climb:'climb',craft:'craft',diplomacy:'diplomacy',disguise:'disguise','disable device':'disable_device','escape artist':'escape_artist',fly:'fly','handle animal':'handle_animal',heal:'heal',intimidate:'intimidate',linguistics:'linguistics',perception:'perception',perform:'perform',profession:'profession',ride:'ride','sense motive':'sense_motive','sleight of hand':'sleight_of_hand',spellcraft:'spellcraft',stealth:'stealth',survival:'survival',swim:'swim','use magic device':'use_magic_device'};
 for(const k in all)if(new RegExp('\\b'+k+'\\b').test(t))o.push(all[k]);
 const ks=['arcana','dungeoneering','engineering','geography','history','local','nature','nobility','planes','religion'];
 if(/knowledge \(all/.test(t))ks.forEach(k=>o.push('k_'+k));else for(const m of t.matchAll(/knowledge \(([^)]*)\)/g))ks.forEach(k=>m[1].includes(k)&&o.push('k_'+k));return o};

// ---------- habilidades em HTML ----------
const abil=h=>h.split('<div class="ability p').slice(1).map(s=>{const n=txt((s.match(/class="title abSingle"[^>]*><div class="box">(.*?)<\/div>/)||[])[1]||'');const id=(s.match(/class="title abSingle" id="([^"]*)"/)||[])[1];
 const pair=l=>{const m=s.match(new RegExp('<div class="box(?: hl)?">'+l+'</div></div><div class="abEnd"><div class="box">(.*?)</div></div></div>'));return m?txt(m[1]):undefined};
 const g=pair('Gained');const l=g?(+(g.match(/(\d+)(st|nd|rd|th)/)||[])[1]||1):undefined;
 return{n,id,l,r:pair('Replaces'),a:pair('Alters')}}).filter(a=>a.n);

// ---------- classes ----------
const parseClass=(id,name,desc,kind)=>{
 const c={id,n:name,k:kind};const L=desc;const iC=L.findIndex(l=>/^::class\{/.test(l));
 if(iC>=0){const a=dirs(L[iC],'class').a;c.hd=+a.hd;c.sp=+a.skp;c.sk=Object.keys(SK).filter(k=>a[k]).map(k=>SK[k]);c.w=+a.wealth;c.al=a.any?'Qualquer':plain(a.al||'');}
 else{const t=L.map(plain).join('\n');c.hd=+(t.match(/Hit (?:Die|Dice)[^d]{0,12}d(\d+)/i)||[])[1]||8;c.sp=+(t.match(/Skill (?:Points|Ranks)[^\n]*?(\d+) *\+/i)||[])[1]||2;const s=t.match(/class skills[^\n]*?are ([^\n]*)/i)||t.match(/Class Skills?[^\n]*\n+([^\n]*)/i);c.sk=s?[...new Set(skillFromText(s[1]))]:[];
  const r=t.match(/#* ?Requirements\n([\s\S]*?)\n#/);if(r)c.req=r[1].replace(/\n+/g,'\n').trim();}
 const tbs=[];let cur=null;for(const l of L){if(/^\|/.test(l)){(cur??=[]).push(l.split('|').slice(1,-1).map(x=>plain(x)))}else if(cur){tbs.push(cur);cur=null}}if(cur)tbs.push(cur);
 const main=tbs.find(t=>t[0].some(x=>/^Base Attack/i.test(x)));if(!main)return null;
 const H=main[0],R=main.slice(2),col=re=>H.findIndex(x=>re.test(x));
 const g=(re)=>{const i=col(re);return R.map(r=>num(r[i]))};
 c.bab=g(/^Base Attack/i);c.f=g(/^Fort/);c.r=g(/^Ref/);c.wl=g(/^Will/);const si=col(/^Special/);c.sx=R.map(r=>(r[si]||'').replace(/^(-|—|&mdash;)$/,''));
 const lv=H.map((h,i)=>[/^(0|\d(st|nd|rd|th))$/.test(h)?parseInt(h):-1,i]).filter(x=>x[0]>=0);
 if(lv.length)c.day=R.map(r=>{const o=Array(10).fill(null);lv.forEach(([l,i])=>{const m=String(r[i]).match(/^(\d+)/);o[l]=m?+m[1]:null});return o.slice(0,lv.at(-1)[0]+1)});
 const kn=tbs.find(t=>t!==main&&/^Level$/.test(t[0][0])&&t[0].slice(1).every(h=>/^(0|\d(st|nd|rd|th))$/.test(h)));
 if(kn&&c.day){const KH=kn[0].slice(1).map(h=>parseInt(h));c.kn=kn.slice(2).map(r=>{const o=Array(10).fill(null);KH.forEach((l,i)=>{const m=String(r[i+1]).match(/^(\d+)/);o[l]=m?+m[1]:null});return o.slice(0,KH.at(-1)+1)})}
 const pd=col(/^Spells Per Day/i);if(pd>=0)c.adv=R.map(r=>/\+1 level/i.test(r[pd])?1:0);
 const ex=H.map((h,i)=>[h,i]).filter(([h,i])=>i>col(/^Special/)&&!/^(0|\d(st|nd|rd|th))$/.test(h)&&i!==pd);if(ex.length)c.ex=ex.map(([h,i])=>[h,R.map(r=>r[i])]);
 const sa=L.map(l=>dirs(l,'spellAb')).find(Boolean);if(sa){const s=sa.a;c.cs={st:{Charisma:'cha',Wisdom:'wis',Intelligence:'int'}[s.stat],t:['arcane','divine','psychic'].find(x=>L.some(l=>l.includes('::spellAb')&&l.includes('type='+x))),sp:!!s.spontaneous||id==='occultist'||id==='medium'?1:0}}
 const pf=L.find(l=>/^::prof\{/.test(l));if(pf){const a=dirs(pf,'prof').a;c.pf={w:[a.simple&&'simple',a.martial&&'martial'].filter(Boolean),o:a.weaps?a.weaps.split('~').map(x=>x.replace('!','')):[],x:plain(a.wExtra||''),a:['light','medium','heavy'].filter(x=>a[x]),s:a.shields?(a.tower?2:1):0}}
 const pg=kind==='c'?'class':kind==='p'?'pclass':'npcclass';c.ab=abil(A[pg][id].h).filter(a=>a.id&&!/^Favored/.test(a.n));
 if(kind==='c'){c.arc=L.map(l=>dirs(l,'archetype')).filter(Boolean).map(d=>{const cid=canon('arc-'+d.a.c,nid(d.t));if(!cid)return null;return{id:'arc-'+d.a.c+'/'+cid,n:plain(d.t),r:plain(d.a.r),e:plain(d.a.e),ab:abil(A['arc-'+d.a.c][cid].h)}}).filter(Boolean)}
 return c};
const classes=[];
for(const f in J){const kind=/^classes\d*$/.test(f)?'c':/^prestige_classes/.test(f)?'p':f==='npc_classes'?'n':0;if(!kind)continue;for(const id in J[f]){const v=J[f][id];if(!v.description||id==='not_found')continue;const c=parseClass(id,v.name,v.description,kind);if(c)classes.push(c);else console.log('classe sem tabela',id)}}
// conjuradores declarados fora da diretiva
const fix={alchemist:{st:'int',t:'arcane',sp:0},investigator:{st:'int',t:'arcane',sp:0},arcanist:{st:'int',t:'arcane',sp:1},antipaladin:{st:'cha',t:'divine',sp:0},paladin:{st:'cha',t:'divine',sp:0},ranger:{st:'wis',t:'divine',sp:0},bloodrager:{st:'cha',t:'arcane',sp:1},adept:{st:'wis',t:'divine',sp:0}};
const CODE={alchemist:'alc',antipaladin:'ant',arcanist:'arc',bloodrager:'bld',bard:'brd',cleric:'clr',druid:'drd',hunter:'hnt',inquisitor:'inq',investigator:'inv',magus:'mag',medium:'med',mesmerist:'mes',occultist:'occ',oracle:'orc',paladin:'pal',psychic:'psy',ranger:'rgr',shaman:'sha',skald:'skd',sorcerer:'sor',spiritualist:'spr',summoner:'sum',unchained_summoner:'usm',warpriest:'war',witch:'wit',wizard:'wiz',adept:'adp'};
for(const c of classes){if(c.day){c.cs=c.cs||fix[c.id];if(!c.cs)console.log('conjurador sem cs',c.id,c.k);else c.cs.c=CODE[c.id]}else delete c.cs}

// ---------- raças ----------
const AB={strength:'str',dexterity:'dex',constitution:'con',intelligence:'int',wisdom:'wis',charisma:'cha',str:'str',dex:'dex',con:'con',int:'int',wis:'wis',cha:'cha'};
const races=[];
for(const id in A.race){const e=A.race[id];if(!e.h||id==='not_found')continue;const h=e.h;let i=h.search(/<h[23][^>]*>[^<]*Racial Traits/);if(i<0)i=0;
 const seg=h.slice(i);const ts=[...seg.matchAll(/<p><strong(?: class="hl")?>(.*?):?<\/strong>:?\s*(.*?)<\/p>/g)];
 const block=(seg.match(/<div class="striped hanging">(.*?)<\/div>/)||[,''])[1];
 const T=(block?[...block.matchAll(/<p><strong class="hl">(.*?):<\/strong>(.*?)<\/p>/g)]:ts).map(m=>[txt(m[1]).replace(/:$/,''),txt(m[2])]);
 const m={};let flex=0,size='M',sp=null,sw=0;
 const mt=[...h.matchAll(/<p>(.*?)<\/p>/g)].map(x=>txt(x[1])).find(t=>/^[+-]\d (Str|Dex|Con|Int|Wis|Cha)/.test(t));
 if(mt)for(const x of mt.split(/:|\(/)[0].matchAll(/([+-]\d) (\w+)/g)){const a=AB[x[2].toLowerCase()];if(a)m[a]=+x[1]}
 if(T.some(t=>/^\+2 to One Ability/.test(t[0]))||id==='primitive_human')flex=1;
 const all=T.map(t=>t[0]+': '+t[1]).join('\n');
 if(T.some(t=>/^Small/.test(t[0]))||/are Small/.test(all))size='S';else if(T.some(t=>/^Large/.test(t[0])))size='L';
 const s1=all.match(/(?:base|land)[^.]{0,25}speed (?:is|of)(?: only)? (\d+)/i)||all.match(/speed of (\d+)/);sp=s1?+s1[1]:30;const s2=all.match(/swim speed of (\d+)/i);if(s2)sw=+s2[1];
 const sk={};for(const [tn,tx] of T){for(const x of tx.matchAll(/\+(\d) racial bonus on ([^.;]*?) (?:skill )?checks(?!\s*(made )?to identify)([^.]*)/g)){if(/\b(when|while|made|to |against|underground|in )\b/.test(x[3])||/caster level|saving|attack/.test(x[2]))continue;for(const s of skillFromText(x[2]))sk[s]=Math.max(sk[s]||0,+x[1])}}
 const na=(all.match(/\+(\d) natural armor/)||[])[1];
 races.push({id,n:e.title,m,flex,size,sp,sw,sk,na:na?+na:0,t:T,x:/bonus feat|extra feat/i.test(all)&&/human/.test(id)?'feat':undefined});}
races.forEach(r=>{if(!Object.keys(r.m).length&&!r.flex)console.log('raça sem mods',r.id)});

// ---------- talentos ----------
const fdesc={};for(const [k,t] of tables)if(/^feats/.test(k)&&!/mythic/.test(k)){const di=t.columns.findIndex(c=>c.header==='Description');if(di>0)for(const d of t.data)if(Array.isArray(d[0])){const cid=canon('feat',d[0][1])||d[0][1];(fdesc[cid]??=plain(cell(d[di])))}}
const feats=[];
for(const id in A.feat){const e=A.feat[id];if(!e.h||id==='not_found')continue;const h=e.h.split('<div class="sideNoteWrap')[0];
 const hd=txt((h.match(/<h2[^>]*>(.*?)<\/h2>/)||[])[1]||e.title);const ty=[...hd.matchAll(/\(([^)]*)\)/g)].map(m=>m[1]).join(', ').split(/,\s*/).filter(x=>/^(Combat|Teamwork|Style|Metamagic|Critical|Item Creation|Grit|Panache|Story|Mythic|Achievement|Performance|Targeting|Monster|Damnation|Betrayal|Conduit|Item Mastery|Weapon Mastery|Armor Mastery|Shield Mastery|Blood Hex|Hero Point|Local|Stare|Meditation|Familiar|Local|General|Esoteric|Companion|Faction|Origin|Shadow|Trick)/i.test(x));
 const pm=h.match(/<strong>Prerequisites?:?<\/strong>:?(.*?)(?:<br\/?>|<\/p>)/);let p='',pf=[];if(pm){p=txt(pm[1]).replace(/^[:\s]+/,'').replace(/\.$/,'');pf=[...pm[1].matchAll(/href="#\/feat\/([^"]+)"[^>]*>(.*?)<\/a>/g)].map(m=>[canon('feat',m[1])||m[1],txt(m[2])])}
 const o={id,n:e.title,d:fdesc[id]||''};if(ty.length)o.t=ty;if(p)o.p=p;if(pf.length)o.pf=pf;if(/can (?:gain|take) (?:this feat|\w+(?: \w+)*) multiple times/i.test(txt(h)))o.mu=1;feats.push(o)}

// ---------- magias ----------
const sdesc={};for(const r of rows('spells_all'))sdesc[nid(r.Spell)]=plain(r.Description);
const SCH={abjuration:'abj',conjuration:'con',divination:'div',enchantment:'enc',evocation:'evo',illusion:'ilu',necromancy:'nec',transmutation:'tra',universal:'uni'};
const spells=[];
for(const f in J)if(/^spells\d*$/.test(f))for(const id in J[f]){const v=J[f][id];if(!v.description||id==='not_found')continue;let name=v.name,k=0;
 for(const l of v.description){const hh=l.match(/^(?:::h[2-5]\[([^\]]+)\]|#{2,5} (.+))/);if(hh)name=plain(hh[1]||hh[2]);const d=dirs(l,'spell');if(!d)continue;const a=d.a;const lv={};for(const c of new Set([...Object.values(CODE),'rma']))if(a[c]!==undefined&&!isNaN(+a[c]))lv[c]=+a[c];
  const nm=k===0?v.name:name;const row={id,n:nm,s:Object.keys(SCH).filter(s=>a[s]).map(s=>SCH[s])[0]||'uni',l:lv,d:sdesc[nid(nm)]||sdesc[nid(nm.replace(/^(Greater|Lesser|Communal|Mass) (.+)/,'$2, $1'))]||sdesc[nid(nm.replace(/^(.+), (Greater|Lesser|Communal|Mass)$/,'$2 $1'))]||''};if(k)row.a=nid(nm);
  const ct=[a.cV&&'V',a.cS&&'S',(a.cMp||a.cM)&&'M',(a.cMDF||a.cMDFp)&&'M/DF',a.cDF&&'DF',(a.cF||a.cFp)&&'F',(a.cFDF||a.cFDFp)&&'F/DF'].filter(Boolean).join(', ');if(ct)row.c=ct;
  const sv=a.fort?'Fort':a.fortHalf?'Fort ½':a.fortPartial?'Fort parcial':a.refl?'Ref':a.reflHalf?'Ref ½':a.reflPartial?'Ref parcial':a.will?'Von':a.willHalf?'Von ½':a.willPartial?'Von parcial':a.willDisbelief?'Von (desacreditar)':'';if(sv)row.v=sv;
  spells.push(row);k++}}

// ---------- traços ----------
const tseen=new Set();const traits=rows('traits_all').map(r=>({id:canon('trait',r._?.[1]),n:plain(r.Trait),d:plain(r.Benefit),t:r.Type,q:plain([r.Campaign,r.Creature,r.Region,r.Faith,r.Group,r.Alignment,r.Other].filter(Boolean).join('; '))})).filter(t=>t.id&&!tseen.has(t.id+t.n)&&tseen.add(t.id+t.n));
for(const r of rows('traits_drawback')){const id=canon('trait',r._?.[1]);if(id&&!traits.some(t=>t.id===id))traits.push({id,n:plain(r.Trait),d:plain(r.Benefit),t:'Drawback',q:plain(r.Prerequisite)})}

// ---------- equipamento ----------
const wv=new Set();const W=rows('equipment_weapons').map(r=>({id:canon(r.link||'eq-weapon',r._[1]),n:r.Name,k:r['Weapon Type'],p:r.Proficiency,g:r.Cost,ds:r['Damage (S)'],dm:r['Damage (M)'],cr:r.Critical,sp:plain(r.Special),rg:r.Range,w:r.Weight,t:r['Dmg Type']}));
for(const r of rows('equipment_firearms'))W.push({id:canon('eq-weapon',r._[1]),n:r.Name,k:r['Firearm Type'],p:'firearm',g:r.Cost,ds:r['Damage (S)'],dm:r['Damage (M)'],cr:r.Critical,sp:plain(r.Special),rg:r.Range,w:r.Weight,t:r['Dmg Type'],fa:1});
const weapons=W.filter(w=>!wv.has(w.n)&&wv.add(w.n));
const semMax=id=>/Max Dex Bonus\*\* (&mdash;|-)/.test((J.equipment_armor[id]?.description||[]).join(' '));
const armors=rows('equipment_armor').map(r=>({id:canon('eq-armor',r._[1]),n:r.Name,k:r.Type,g:r.Cost,ac:+r['Armor/Shield Bonus']||0,md:typeof r['Max Dex Bonus']==='number'&&!(r['Max Dex Bonus']===0&&(r.Type==='shield'||semMax(r._[1])))?r['Max Dex Bonus']:null,cp:Math.abs(+r['Armor Check Penalty']||0),sf:+r['Arcane Spell Failure Chance']||0,s3:parseInt(r['Speed (30 ft.)'])||30,s2:parseInt(r['Speed (20 ft.)'])||20,w:r.Weight||0}));
const items=[],iv=new Set();
const SLOT={shoulders:'shoulders',neck:'neck',head:'head',body_chest:'',belt_headband:''};
for(const [k,t] of tables){const ci=t.columns.findIndex(c=>c.header==='Cost'),wi=t.columns.findIndex(c=>c.header==='Weight'),si=t.columns.findIndex(c=>c.header==='Slot');if(ci<0||!t.columns[0].link||/^equipment_(armor$|weapons|firearms)/.test(k))continue;const lk=t.columns[0].link;for(const d of t.data){if(!Array.isArray(d[0]))continue;const cid=canon(d[0][2]||lk,d[0][1]);if(!cid)continue;const key=lk+d[0][0];if(iv.has(key))continue;iv.add(key);const c=cell(d[ci]);
 let sl=si>=0?cell(d[si]):/shoulders/.test(k)?'shoulders':/_neck/.test(k)?'neck':/wondrous_head$/.test(k)?'head':/magic_rings?$/.test(k)?'ring':/wondrous_[agq]_/.test(k)?'slotless':'';
 items.push([d[0][0],lk+'/'+cid,typeof c==='number'?c:(typeof d[ci]==='object'&&d[ci]?.sort)||0,typeof cell(d[wi])==='number'?cell(d[wi]):0,sl||''])}}
// ---------- monstros ----------
const CR=s=>{if(!s)return null;s=String(s);return s.includes('/')?1/+s.split('/')[1]:+s};
const TY=['aberration','animal','construct','dragon','fey','humanoid','magicalBeast','monstrousHumanoid','ooze','outsider','plant','undead','vermin'];const SZ=['fine','diminutive','tiny','small','medium','large','huge','gargantuan','colossal'];
const mons={};for(const f in J)if(/^(monsters|npcs)/.test(f))for(const id in J[f]){const v=J[f][id];if(!v.description)continue;let cr,ty,sz;for(const l of v.description){cr??=dirs(l,'mh')?.a.cr;const mi=dirs(l,'minfo');if(mi&&!ty){ty=TY.find(t=>mi.a[t]);sz=SZ.find(t=>mi.a[t])}}mons[(f.startsWith('npc')?'npc/':'monster/')+id]=[cr||'',ty||'',sz||'']}

const W2=(n,o)=>{const s=JSON.stringify(o);fs.writeFileSync(`${OUT}/${n}.json`,s);console.log(n,Array.isArray(o)?o.length:Object.keys(o).length,(s.length/1024|0)+'KB','gz',(zlib.gzipSync(s).length/1024|0)+'KB')};
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT);
W2('classes',classes);W2('races',races);W2('feats',feats);W2('spells',spells);W2('traits',traits);W2('gear',{weapons,armors,items});

// ---------- páginas ----------
const SKIPMAIN=/^(spells|feats|traits|monsters|npcs)(_|$)/;
const pages=[];let dead=0;const deadSet={};
for(const p in A)for(const id in A[p]){const e=A[p][id];if(!e.h||id==='not_found')continue;if(p==='main'&&(SKIPMAIN.test(id)))continue;pages.push([p,id,e])}
const have=new Set(pages.map(([p,id])=>p+'/'+id));
const clean=h=>h.replace(/<div class="abIcon"><\/div>/g,'').replace(/ id="undefined"/g,'').replace(/<a href="#\/([^"]+)"([^>]*)>(.*?)<\/a>/g,(m,t,at,x)=>{const [p,...r]=t.split('/');if(p==='source')return x;const c=canon(p,r.join('/'));if(c&&have.has(p+'/'+c))return`<a href="#/${p}/${c}"${at}>${x}</a>`;const mm=p==='main'&&r[0].match(/^(spells|feats|traits|monsters|npcs)/);if(mm)return`<a href="#/lista/${{spells:'magias',feats:'talentos',traits:'tracos',monsters:'monstros',npcs:'npcs'}[mm[1]]}"${at}>${x}</a>`;dead++;deadSet[t]=1;return x});
pages.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]<b[1]?-1:1);
const prefixes=[...new Set(pages.map(p=>p[0]))];const idx=[];const chunks=[];let cur={},sz=0;
const flush=()=>{if(sz){chunks.push(cur);cur={};sz=0}};
const usedIds=h=>{const u=new Set([...h.matchAll(/data-in="([^"]+)"/g)].map(m=>m[1]));return h.replace(/ id="([^"]*)"/g,(m,x,o)=>u.has(x)||/class="(title|box|td)[^"]*"$/.test(h.slice(Math.max(0,o-40),o))||h.slice(Math.max(0,o-5),o).match(/<h[2-5]$/)?m:'')};
const topic=(p,l)=>(l||[]).map(i=>canon('rule',i)).filter(i=>i&&have.has('rule/'+i)).map(i=>`<a href="#/rule/${i}" class="mlink"><span>${A.rule[i].title}</span></a>`).join('');
for(const [p,id,e] of pages){let h=usedIds(clean(e.h));if(p==='rule'){const pa=(e.parent_topics||[]).map(i=>canon('rule',i)).filter(Boolean);const crumb=pa.map(i=>`<a href="#/rule/${i}">${A.rule[i].title}</a>`).join(' › ');const sub=topic(p,e.subtopics);h=(crumb?`<p class="crumb">${crumb}</p>`:'')+(/^<h2|<h2/.test(h.slice(0,400))?'':`<h2>${e.title}</h2>`)+h+(sub?`<h3>Subtópicos</h3><div class="ilist">${sub}</div>`:'')}if(sz+h.length>1300000)flush();cur[p+'/'+id]=h;sz+=h.length;
 const row=[prefixes.indexOf(p),id,plain(e.title),chunks.length];const mm=mons[p+'/'+id];if(mm)row.push(mm.join('|'));idx.push(row)}
flush();
// apelidos p/ busca
const al=[];for(const p of prefixes)for(const id in A[p]){const e=A[p][id];if(e.h||!e.copyof)continue;const c=canon(p,id);if(c&&have.has(p+'/'+c)&&e.title&&plain(e.title)!==plain(A[p][c].title))al.push([prefixes.indexOf(p),c,plain(e.title)])}
fs.mkdirSync(OUT+'/p');let tot=0,raw=0;
chunks.forEach((c,i)=>{const s=JSON.stringify(c);raw+=s.length;fs.writeFileSync(`${OUT}/p/${i}.json`,s);tot+=zlib.gzipSync(s,{level:9}).length});
W2('index',{v:'1',prefixes,rows:idx,alias:al,chunks:chunks.length});
console.log('páginas',pages.length,'blocos',chunks.length,'raw MB',raw/1e6,'gz MB',tot/1e6,'links mortos',dead,Object.keys(deadSet).length,Object.keys(deadSet).slice(0,30).join(' '));
