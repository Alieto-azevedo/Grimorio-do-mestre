// Regras do Pathfinder 1e usadas pela ficha. Funções puras: recebem o personagem (ch) e os dados (D).
export const ATR=['str','dex','con','int','wis','cha'];
export const ATRN={str:'Força',dex:'Destreza',con:'Constituição',int:'Inteligência',wis:'Sabedoria',cha:'Carisma'};
export const ATRS={str:'For',dex:'Des',con:'Con',int:'Int',wis:'Sab',cha:'Car'};
// chave: [nome, atributo, só treinada, penalidade de armadura, página da biblioteca]
export const PER={acrobatics:['Acrobacia','dex',0,1],appraise:['Avaliação','int',0,0],bluff:['Blefe','cha',0,0],climb:['Escalar','str',0,1],craft:['Ofícios','int',0,0,'craft_any'],diplomacy:['Diplomacia','cha',0,0],disable_device:['Operar Mecanismo','dex',1,1],disguise:['Disfarce','cha',0,0],escape_artist:['Arte da Fuga','dex',0,1],fly:['Voo','dex',0,1],handle_animal:['Adestrar Animais','cha',1,0],heal:['Cura','wis',0,0],intimidate:['Intimidação','cha',0,0],k_arcana:['Conhecimento (arcano)','int',1,0,'knowledge_arcana'],k_dungeoneering:['Conhecimento (masmorras)','int',1,0,'knowledge_dungeoneering'],k_engineering:['Conhecimento (engenharia)','int',1,0,'knowledge_engineering'],k_geography:['Conhecimento (geografia)','int',1,0,'knowledge_geography'],k_history:['Conhecimento (história)','int',1,0,'knowledge_history'],k_local:['Conhecimento (local)','int',1,0,'knowledge_local'],k_nature:['Conhecimento (natureza)','int',1,0,'knowledge_nature'],k_nobility:['Conhecimento (nobreza)','int',1,0,'knowledge_nobility'],k_planes:['Conhecimento (planos)','int',1,0,'knowledge_planes'],k_religion:['Conhecimento (religião)','int',1,0,'knowledge_religion'],linguistics:['Linguística','int',1,0],perception:['Percepção','wis',0,0],perform:['Atuação','cha',0,0,'perform_any'],profession:['Profissão','wis',1,0,'profession_any'],ride:['Cavalgar','dex',0,1],sense_motive:['Sentir Motivação','wis',0,0],sleight_of_hand:['Prestidigitação','dex',1,1],spellcraft:['Identificar Magia','int',1,0],stealth:['Furtividade','dex',0,1],survival:['Sobrevivência','wis',0,0],swim:['Natação','str',0,1],use_magic_device:['Usar Instrumento Mágico','cha',1,0]};
const SKEN={Acrobatics:'acrobatics',Appraise:'appraise',Bluff:'bluff',Climb:'climb',Craft:'craft',Diplomacy:'diplomacy','Disable Device':'disable_device',Disguise:'disguise','Escape Artist':'escape_artist',Fly:'fly','Handle Animal':'handle_animal',Heal:'heal',Intimidate:'intimidate',Linguistics:'linguistics',Perception:'perception',Perform:'perform',Profession:'profession',Ride:'ride','Sense Motive':'sense_motive','Sleight of Hand':'sleight_of_hand',Spellcraft:'spellcraft',Stealth:'stealth',Survival:'survival',Swim:'swim','Use Magic Device':'use_magic_device'};
for(const k of ['arcana','dungeoneering','engineering','geography','history','local','nature','nobility','planes','religion'])SKEN[`Knowledge (${k})`]='k_'+k;
const TAB={Acrb:'acrobatics',Appr:'appraise',Bluff:'bluff',Climb:'climb',Cft:'craft',Diplo:'diplomacy',DsDv:'disable_device',Disg:'disguise',EscAr:'escape_artist',Fly:'fly',HnAn:'handle_animal',Heal:'heal',Intmd:'intimidate',Ling:'linguistics',Pcpn:'perception',Perf:'perform',Prfn:'profession',Prof:'profession',Ride:'ride',SnMtv:'sense_motive',SoH:'sleight_of_hand',SpCft:'spellcraft',Stlth:'stealth',Surv:'survival',Swim:'swim',UMD:'use_magic_device','K(a)':'k_arcana','K(d)':'k_dungeoneering','K(e)':'k_engineering','K(g)':'k_geography','K(h)':'k_history','K(l)':'k_local','K(nt)':'k_nature','K(nb)':'k_nobility','K(p)':'k_planes','K(r)':'k_religion'};
export const CONJ={alc:'Alquimista',ant:'Antipaladino',arc:'Arcanista',bld:'Bloodrager',brd:'Bardo',clr:'Clérigo',drd:'Druida',hnt:'Hunter',inq:'Inquisidor',inv:'Investigador',mag:'Magus',med:'Médium',mes:'Mesmerista',occ:'Ocultista',orc:'Oráculo',pal:'Paladino',psy:'Psíquico',rgr:'Patrulheiro',rma:'Assassino da Mantis Vermelha',sha:'Xamã',skd:'Skald',sor:'Feiticeiro',spr:'Espiritualista',sum:'Conjurador (Summoner)',usm:'Summoner (Unchained)',war:'Warpriest',wit:'Bruxa',wiz:'Mago',adp:'Adepto'};
export const mod=v=>Math.floor((v-10)/2);
export const sg=n=>(n<0?'−':'+')+Math.abs(n);
export const TAM={S:{n:'Pequeno',ac:1,man:-1,stl:4,fly:2,carga:.75},M:{n:'Médio',ac:0,man:0,stl:0,fly:0,carga:1},L:{n:'Grande',ac:-1,man:1,stl:-4,fly:-2,carga:2}};
export const CUSTO={7:-4,8:-2,9:-1,10:0,11:1,12:2,13:3,14:5,15:7,16:10,17:13,18:17};
export const pontos=b=>ATR.reduce((s,a)=>s+(CUSTO[b[a]]??NaN),0);

export const EFEITOS=[
 {k:'pa',n:'Power Attack',g:'Combate',talento:'power_attack'},{k:'da',n:'Deadly Aim',g:'Combate',talento:'deadly_aim'},
 {k:'rs',n:'Rapid Shot (à distância)',g:'Combate',talento:'rapid_shot'},{k:'ce',n:'Combat Expertise',g:'Combate',talento:'combat_expertise'},
 {k:'pbs',n:'Point-Blank Shot (até 30 ft.)',g:'Combate',talento:'point_blank_shot'},
 {k:'twf',n:'Lutando com duas armas',g:'Combate'},
 {k:'charge',n:'Investida',g:'Combate',m:[['matk','',2],['ac','',-2]]},{k:'flank',n:'Flanqueando',g:'Combate',m:[['matk','',2]]},
 {k:'fd',n:'Lutar defensivamente',g:'Combate',m:[['atk','',-4],['ac','esquiva',2]]},{k:'td',n:'Defesa total',g:'Combate',m:[['ac','esquiva',4]]},
 {k:'high',n:'Terreno elevado',g:'Combate',m:[['matk','',1]]},
 {k:'rage',n:'Rage (bárbaro)',g:'Classe',cl:['barbarian','bloodrager'],m:[['str','moral',4],['con','moral',4],['will','moral',2],['ac','',-2]]},
 {k:'grage',n:'Greater Rage',g:'Classe',cl:['barbarian','bloodrager'],m:[['str','moral',6],['con','moral',6],['will','moral',3],['ac','',-2]]},
 {k:'urage',n:'Rage (bárbaro Unchained)',g:'Classe',cl:['unchained_barbarian'],p:2,m:[['matk','',1,1],['mdmg','',1,1],['will','moral',1,1],['ac','',-2],['pvtemp','',1,1,'nivel']]},
 {k:'mutstr',n:'Mutagen: Força',g:'Classe',cl:['alchemist'],m:[['str','alquímico',4],['int','',-2],['ac','natural',2]]},
 {k:'mutdex',n:'Mutagen: Destreza',g:'Classe',cl:['alchemist'],m:[['dex','alquímico',4],['wis','',-2],['ac','natural',2]]},
 {k:'mutcon',n:'Mutagen: Constituição',g:'Classe',cl:['alchemist'],m:[['con','alquímico',4],['cha','',-2],['ac','natural',2]]},
 {k:'afbull',n:'Animal focus: touro (For)',g:'Classe',cl:['hunter'],p:2,m:[['str','melhoria',1,1]]},{k:'aftiger',n:'Animal focus: tigre (Des)',g:'Classe',cl:['hunter'],p:2,m:[['dex','melhoria',1,1]]},{k:'afbear',n:'Animal focus: urso (Con)',g:'Classe',cl:['hunter'],p:2,m:[['con','melhoria',1,1]]},{k:'affalcon',n:'Animal focus: falcão (Percepção)',g:'Classe',cl:['hunter'],p:4,m:[['sk:perception','competência',1,1]]},{k:'afmonkey',n:'Animal focus: macaco (Escalar)',g:'Classe',cl:['hunter'],p:4,m:[['sk:climb','competência',1,1]]},
 {k:'insp',n:'Inspire Courage',g:'Magias',p:1,m:[['atk','competência',1,1],['dmg','competência',1,1]]},
 {k:'bless',n:'Bless',g:'Magias',m:[['atk','moral',1]]},{k:'prayer',n:'Prayer',g:'Magias',m:[['atk','sorte',1],['dmg','sorte',1],['saves','sorte',1],['skills','sorte',1]]},
 {k:'divfav',n:'Divine Favor',g:'Magias',p:1,m:[['atk','sorte',1,1],['dmg','sorte',1,1]]},{k:'heroism',n:'Heroism',g:'Magias',m:[['atk','moral',2],['saves','moral',2],['skills','moral',2]]},
 {k:'haste',n:'Haste',g:'Magias',m:[['atk','',1],['ac','esquiva',1],['ref','esquiva',1],['speed','melhoria',30]]},
 {k:'mage',n:'Mage Armor',g:'Magias',m:[['ac','armadura',4]]},{k:'shield',n:'Shield',g:'Magias',m:[['ac','escudo',4]]},{k:'bark',n:'Barkskin',g:'Magias',p:2,m:[['ac','melhoria natural',1,1]]},{k:'sof',n:'Shield of Faith',g:'Magias',p:2,m:[['ac','deflexão',1,1]]},{k:'prot',n:'Protection from Evil (contra malignos)',g:'Magias',m:[['ac','deflexão',2],['saves','resistência',2]]},
 {k:'bs',n:"Bull's Strength",g:'Magias',m:[['str','melhoria',4]]},{k:'cg',n:"Cat's Grace",g:'Magias',m:[['dex','melhoria',4]]},{k:'be',n:"Bear's Endurance",g:'Magias',m:[['con','melhoria',4]]},{k:'fc',n:"Fox's Cunning",g:'Magias',m:[['int','melhoria',4]]},{k:'ow',n:"Owl's Wisdom",g:'Magias',m:[['wis','melhoria',4]]},{k:'es',n:"Eagle's Splendor",g:'Magias',m:[['cha','melhoria',4]]},
];
export const CONDICOES=[
 ['shaken','Abalado',[['atk','',-2],['saves','',-2],['skills','',-2]]],['frightened','Amedrontado',[['atk','',-2],['saves','',-2],['skills','',-2]]],['sickened','Enjoado',[['atk','',-2],['dmg','',-2],['saves','',-2],['skills','',-2]]],['nauseated','Nauseado',[]],
 ['fatigued','Fatigado',[['str','',-2],['dex','',-2]]],['exhausted','Exausto',[['str','',-6],['dex','',-6]]],['dazzled','Ofuscado',[['atk','',-1]]],['blinded','Cego',[['ac','',-2],['semdes','',1]]],['deafened','Surdo',[['init','',-4]]],
 ['entangled','Enredado',[['atk','',-2],['dex','',-4]]],['grappled','Agarrado',[['atk','',-2],['dex','',-4]]],['prone','Caído',[['matk','',-4]]],['flat_footed','Surpreendido',[['semdes','',1]]],['stunned','Atordoado',[['ac','',-2],['semdes','',1]]],['cowering','Acovardado',[['ac','',-2],['semdes','',1]]],['paralyzed','Paralisado',[['semdes','',1]]],['staggered','Cambaleante',[]],['confused','Confuso',[]],['dazed','Pasmo',[]],['fascinated','Fascinado',[['sk:perception','',-4]]]
].map(([k,n,m])=>({k,n,m}));

const TIPOSLIVRES=new Set(['','esquiva','circunstância']);
// soma respeitando a regra de acúmulo: bônus do mesmo tipo não acumulam
export function somar(l){let t=0;const best={};const usados=[];for(const b of l){if(!b.v)continue;if(b.v<0||TIPOSLIVRES.has(b.t)){t+=b.v;usados.push(b)}else if(!best[b.t]||best[b.t].v<b.v)best[b.t]=b}for(const k in best){t+=best[k].v;usados.push(best[k])}return{t,l:usados}}
export const carga=s=>{if(s<=0)return 0;if(s<=10)return s*10;const T=[115,130,150,175,200,230,260,300,350,400,460,520,600,700,800,920,1040,1200,1400];let m=1;while(s>29){s-=10;m*=4}return (s<=10?s*10:T[s-11])*m};
const reduz=s=>Math.ceil(s*2/3/5)*5;

export function tracoAuto(d){d=(d||'').trim();let m;
 if(m=d.match(/^\+(\d) (Init|Will|Reflex|Fortitude)(?: saves?)?(?=$|; )/i))return{m:[[{init:'init',will:'will',reflex:'ref',fortitude:'fort'}[m[2].toLowerCase()],'traço',+m[1]]]};
 const lst=s=>s.split(/, or |,\s*| or | OR /).map(x=>TAB[x.trim()]).filter(Boolean);
 if(m=d.match(/^\+(\d) and CS: ([^;]+)(;|$)/)){const l=lst(m[2]);if(l.length===1)return{v:+m[1],b:l,cs:l};if(l.length)return{v:+m[1],op:l}}
 if(m=d.match(/^\+(\d) ([^;]+); CS: ([^;]+)(;|$)/)){const b=lst(m[2]),c=lst(m[3]);if(b.length&&c.length)return c.length===1?{v:+m[1],b,cs:c}:{v:+m[1],b,opcs:c}}
 return null}
export function itemAuto(n){let m;
 if(m=n.match(/^Cloak of Resistance \(\+(\d)\)/i))return[['saves','resistência',+m[1]]];
 if(m=n.match(/^Ring of Protection \(\+(\d)\)/i))return[['ac','deflexão',+m[1]]];
 if(m=n.match(/^Amulet of Natural Armor \(\+(\d)\)/i))return[['ac','melhoria natural',+m[1]]];
 if(m=n.match(/^Bracers of Armor \(\+(\d)\)/i))return[['ac','armadura',+m[1]]];
 const A={'giant strength':['str'],'incredible dexterity':['dex'],'mighty constitution':['con'],'physical perfection':['str','dex','con'],'vast intelligence':['int'],'inspired wisdom':['wis'],'alluring charisma':['cha'],'mental superiority':['int','wis','cha']};
 if(m=n.match(/^(?:Belt|Headband) of (.+?) \(\+(\d)\)/i)){const a=A[m[1].toLowerCase()];if(a)return a.map(x=>[x,'melhoria',+m[2]])}
 return null}
const PARES={alertness:['perception','sense_motive'],acrobatic:['acrobatics','fly'],animal_affinity:['handle_animal','ride'],athletic:['climb','swim'],deceitful:['bluff','disguise'],deft_hands:['disable_device','sleight_of_hand'],magical_aptitude:['spellcraft','use_magic_device'],persuasive:['diplomacy','intimidate'],self_sufficient:['heal','survival'],stealthy:['escape_artist','stealth']};
const base=n=>(n||'').toLowerCase().replace(/\s*\(.*?\)/g,'').trim();
export const TALENTO_ARMA=['weapon_focus','greater_weapon_focus','weapon_specialization','greater_weapon_specialization','improved_critical','exotic_weapon_proficiency','martial_weapon_proficiency'];

// recursos diários calculados pela classe: [chave, nome, página, função(nível, mods), habilidade que some se um arquétipo a trocar]
export const RECURSOS={alchemist:[['bomb','Bombas','class/alchemist',(l,m)=>l+m.int,'bomb']],barbarian:[['rage','Rodadas de Rage','class/barbarian',(l,m)=>4+m.con+2*(l-1),'rage']],unchained_barbarian:[['rage','Rodadas de Rage','class/unchained_barbarian',(l,m)=>4+m.con+2*(l-1),'rage']],bloodrager:[['rage','Rodadas de Bloodrage','class/bloodrager',(l,m)=>4+m.con+2*(l-1),'bloodrage']],bard:[['perf','Rodadas de performance','class/bard',(l,m)=>4+m.cha+2*(l-1),'bardic performance']],skald:[['song','Rodadas de raging song','class/skald',(l,m)=>3+m.cha+2*(l-1),'raging song']],cleric:[['chan','Canalizar energia','class/cleric',(l,m)=>3+m.cha,'channel energy']],paladin:[['smite','Smite evil','class/paladin',l=>1+Math.floor((l-1)/3),'smite evil'],['lay','Lay on hands','class/paladin',(l,m)=>l<2?0:Math.floor(l/2)+m.cha,'lay on hands']],antipaladin:[['smite','Smite good','class/antipaladin',l=>1+Math.floor((l-1)/3),'smite good'],['touch','Touch of corruption','class/antipaladin',(l,m)=>l<2?0:Math.floor(l/2)+m.cha,'touch of corruption']],monk:[['ki','Ki','class/monk',(l,m)=>l<4?0:Math.floor(l/2)+m.wis,'ki pool'],['stun','Stunning Fist','class/monk',l=>l,'stunning fist']],unchained_monk:[['ki','Ki','class/unchained_monk',(l,m)=>l<3?0:Math.floor(l/2)+m.wis,'ki pool'],['stun','Stunning Fist','class/unchained_monk',l=>l,'stunning fist']],ninja:[['ki','Ki','class/ninja',(l,m)=>l<2?0:Math.floor(l/2)+m.cha,'ki pool']],magus:[['pool','Arcane pool','class/magus',(l,m)=>Math.floor(l/2)<1?Math.max(1,1+m.int):Math.floor(l/2)+m.int,'arcane pool']],arcanist:[['res','Arcane reservoir (máximo)','class/arcanist',l=>3+l,'arcane reservoir']],gunslinger:[['grit','Grit','class/gunslinger',(l,m)=>Math.max(1,m.wis),'grit']],swashbuckler:[['pan','Panache','class/swashbuckler',(l,m)=>Math.max(1,m.cha),'panache']],inquisitor:[['judg','Judgments','class/inquisitor',l=>1+Math.floor((l-1)/3),'judgment'],['bane','Rodadas de bane','class/inquisitor',l=>l<5?0:l,'bane']],investigator:[['insp','Inspiração','class/investigator',(l,m)=>Math.max(1,Math.floor(l/2)+m.int),'inspiration']],hunter:[['focus','Minutos de animal focus','class/hunter',l=>l,'animal focus']],druid:[['wild','Wild shape','class/druid',l=>l<4?0:Math.floor((l-2)/2),'wild shape']],warpriest:[['bless','Blessings','class/warpriest',l=>3+Math.floor(l/2),'blessings'],['ferv','Fervor','class/warpriest',(l,m)=>l<2?0:Math.floor(l/2)+m.wis,'fervor']],cavalier:[['chal','Challenge','class/cavalier',l=>1+Math.floor((l-1)/3),'challenge']],samurai:[['chal','Challenge','class/samurai',l=>1+Math.floor((l-1)/3),'challenge']],brawler:[['mf','Martial flexibility','class/brawler',l=>3+Math.floor(l/2),'martial flexibility']],mesmerist:[['trick','Mesmerist tricks','class/mesmerist',(l,m)=>Math.floor(l/2)+m.cha,'mesmerist tricks']],psychic:[['phr','Phrenic pool','class/psychic',(l,m)=>Math.floor(l/2)+Math.max(m.wis,m.cha),'phrenic pool']],occultist:[['foc','Mental focus','class/occultist',(l,m)=>l+m.int,'mental focus']]};

export const novo=()=>({v:1,nome:'',al:'',fe:'',raca:{id:''},abil:{str:10,dex:10,con:10,int:10,wis:10,cha:10},pb:20,niveis:[],aum:{},arq:{},per:{},perx:[],csx:[],talentos:[],tracos:[],escolhas:[],magias:{},arm:null,esc:null,armas:[],itens:[],mods:[],po:0,notas:'',jogo:{dano:0,temp:0,naoletal:0,cond:[],ef:{},rec:{},slots:{}}});
const norm=s=>(s||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z ]/g,'').replace(/s\b/g,'').trim();
export const substituida=(cl,arqs,nome)=>{const a=norm(nome);if(!a)return null;for(const id of arqs||[]){const x=cl.arc?.find(z=>z.id===id);if(!x)continue;for(const h of x.ab)if(h.r&&h.r.split(/,|;| and /).some(p=>norm(p).replace(/^\d*(st|nd|rd|th)?\s*/,'').includes(a)))return x.n;if(x.r.split(/;|,/).some(p=>norm(p)===a)&&x.ab.some(h=>h.r&&norm(h.r).includes(a)))return x.n}return null};
export const racaDe=(ch,D)=>{if(ch.raca.id==='custom'){const r=ch.raca;return{id:'custom',n:r.n||'Raça personalizada',m:r.m||{},flex:0,size:r.size||'M',sp:r.sp||30,sw:r.sw||0,sk:{},na:r.na||0,t:r.tx?[['Traços raciais',r.tx]]:[]}}return D.raca[ch.raca.id]||null};

export function calcular(ch,D){
 const R={};const race=racaDe(ch,D);R.raca=race;const nv=ch.niveis.length;R.nivel=nv;
 // níveis por classe
 const cls={};for(const n of ch.niveis)cls[n.c]=(cls[n.c]||0)+1;R.classes=Object.entries(cls).map(([id,l])=>({id,l,c:D.classe[id]})).filter(x=>x.c);
 const lv=id=>cls[id]||0;const sub=(id,nome)=>substituida(D.classe[id],ch.arq[id],nome);
 const M=[];const add=(to,t,v,src)=>v&&M.push({to,t,v,src});
 const temT=id=>ch.talentos.some(t=>t.id===id);
 for(const t of race?.t||[]){const q=t[1].match(/\+(\d) racial bonus on all saving throws(?=[.,;]| *$)/);if(q)add('saves','racial',+q[1],t[0])}
 // talentos
 for(const t of ch.talentos){const id=t.id,s=t.n;
  if(id==='dodge')add('ac','esquiva',1,s);if(id==='improved_initiative')add('init','',4,s);if(id==='iron_will')add('will','',2,s);if(id==='great_fortitude')add('fort','',2,s);if(id==='lightning_reflexes')add('ref','',2,s);if(id==='toughness')add('hp','',Math.max(3,nv),s);
  if(PARES[id])for(const k of PARES[id])add('sk:'+k,'',(ch.per[k]||0)>=10?4:2,s);
  if(id==='skill_focus'&&t.w)add('sk:'+t.w,'',(ch.per[t.w]||0)>=10?6:3,s);
  if(id==='shield_focus'&&ch.esc)add('ac','escudo+',1,s);if(id==='greater_shield_focus'&&ch.esc)add('ac','escudo+',1,s+' ');if(id==='armor_focus'&&ch.arm)add('ac','armadura+',1,s)}
 const csT=new Set();for(const t of ch.tracos){const a=tracoAuto(t.d);if(!a)continue;for(const [to,ty,v] of a.m||[])add(to,ty,v,t.n);
  if(a.b)for(const k of a.b)add('sk:'+k,'traço',a.v,t.n);(a.cs||[]).forEach(k=>csT.add(k));if(a.op&&t.w){add('sk:'+t.w,'traço',a.v,t.n);csT.add(t.w)}if(a.opcs&&t.w)csT.add(t.w)}
 for(const i of ch.itens)if(i.eq){for(const [to,ty,v] of itemAuto(i.n)||[])add(to,ty,v,i.n)}
 for(const m of ch.mods)if(m.on!==false)add(m.to,m.t||'',+m.v||0,m.n||'Ajuste');
 const J=ch.jogo;for(const e of EFEITOS)if(J.ef[e.k]!==undefined&&J.ef[e.k]!==false){const p=e.p?(+J.ef[e.k]||e.p):0;for(const [to,ty,v,usa,mult] of e.m||[])add(to,ty,usa?v*p*(mult==='nivel'?nv:1):v,e.n)}
 for(const c of CONDICOES)if(J.cond.includes(c.k))for(const [to,ty,v] of c.m)add(to,ty,v,c.n);
 const neg=J.neg||0;if(neg){for(const k of ['atk','saves','skills','man'])add(k,'',-neg,'Níveis negativos');add('hp','',-5*neg,'Níveis negativos')}
 const S=(...k)=>somar(M.filter(m=>k.includes(m.to)));
 // atributos: "fixo" exclui efeitos temporários; vale para pontos de perícia e pré-requisitos
 R.atr={};R.perm={};R.m={};R.mperm={};R.atrl={};
 for(const a of ATR){const r=(race?.m[a]||0)+(race?.flex&&ch.raca.flex===a?2:0);const up=Object.values(ch.aum).filter(x=>x===a).length;const tomo=ch.tomos?.[a]||0;const b=(+ch.abil[a]||0)+r+up+tomo;const s=S(a);R.perm[a]=b;R.mperm[a]=mod(b);R.atr[a]=Math.max(0,b+s.t);R.m[a]=mod(R.atr[a]);R.atrl[a]=[{src:'Base',v:+ch.abil[a]||0},{src:'Raça',v:r},{src:'Aumentos por nível',v:up},{src:'Tomos',v:tomo},...s.l].filter(x=>x.v)}
 const m=R.m;const tam=TAM[race?.size||'M'];R.tam=tam;
 // BBA e resistências
 const soma=k=>R.classes.reduce((s,x)=>s+(x.c[k][Math.min(x.l,x.c[k].length)-1]||0),0);R.bba=soma('bab');const bs={fort:soma('f'),ref:soma('r'),will:soma('wl')};
 const graca=lv('paladin')>=2&&!sub('paladin','divine grace')?Math.max(0,m.cha):0;
 R.res={};for(const [k,a] of [['fort','con'],['ref','dex'],['will','wis']]){const s=S(k,'saves');R.res[k]={t:bs[k]+m[a]+graca+s.t,l:[{src:'Classe',v:bs[k]},{src:ATRN[a],v:m[a]},{src:'Divine Grace',v:graca},...s.l].filter(x=>x.v)}}
 // armadura e carga
 const eq=(o,esc)=>{if(!o)return null;const b=(esc?D.armaduras.filter(x=>x.k==='shield'):D.armaduras).find(x=>x.n===o.n)||o;let {ac=0,md=null,cp=0,sf=0,w=0,k=''}=b;const enh=+o.enh||0;if(enh||o.op)cp=Math.max(0,cp-1);
  if(o.mat==='mithral'){cp=Math.max(0,cp-((enh||o.op)?2:3));if(md!==null)md+=2;sf=Math.max(0,sf-10);w/=2;k=k==='heavy'?'medium':k==='medium'?'light':k}if(o.mat==='darkwood'){cp=Math.max(0,cp-((enh||o.op)?1:2));w/=2}
  return{n:b.n,ac:ac+enh,md,cp,sf,w,k,id:b.id}};
 const arm=eq(ch.arm),esc=eq(ch.esc,1);const at=lv('fighter')>=3&&!sub('fighter','armor training')?Math.min(4,Math.floor((lv('fighter')+1)/4)):0;
 if(arm&&at){arm.cp=Math.max(0,arm.cp-at);if(arm.md!==null)arm.md+=at}
 let peso=(arm?.w||0)+(esc?.w||0);for(const w of ch.armas)peso+=(+w.w||0)*(w.q||1);for(const i of ch.itens)if(!i.fora)peso+=(+i.w||0)*(i.q||1);if(race?.size==='S')peso-=((arm?.w||0)+(esc?.w||0))/2+ch.armas.reduce((s,w)=>s+(+w.w||0)*(w.q||1),0)/2;
 const cmax=Math.floor(carga(R.atr.str)*tam.carga);const cl=Math.floor(cmax/3),cm=Math.floor(cmax*2/3);const nc=peso<=cl?0:peso<=cm?1:2;R.carga={peso:Math.round(peso*10)/10,leve:cl,media:cm,max:cmax,n:nc,nome:['leve','média',peso>cmax?'acima do limite':'pesada'][nc]};
 const cargaMd=[null,3,1][nc],cargaCp=[0,3,6][nc];
 let maxDes=Infinity;for(const x of [arm?.md,esc?.md,cargaMd])if(x!==null&&x!==undefined)maxDes=Math.min(maxDes,x);
 R.pen=Math.max((arm?.cp||0)+(esc?.cp||0),cargaCp);R.falha=(arm?.sf||0)+(esc?.sf||0);R.maxDes=maxDes;
 // CA
 const semDes=M.some(x=>x.to==='semdes');const desCA=semDes&&m.dex>0?0:Math.min(m.dex,maxDes);
 if(arm)add('ac','armadura',arm.ac,arm.n);if(esc)add('ac','escudo',esc.ac,esc.n);if(race?.na)add('ac','natural',race.na,'Raça');
 const mk=['monk','unchained_monk'].find(c=>lv(c)&&!sub(c,'ac bonus'));if(mk&&!arm&&!esc&&nc===0)add('ac','monge',Math.max(0,m.wis)+Math.floor(lv(mk)/4),'Bônus de CA do monge');
 const leve=!arm||arm.k==='light';if(leve&&nc===0){if(lv('gunslinger')>=2&&!sub('gunslinger','nimble'))add('ac','esquiva',1+Math.floor((lv('gunslinger')-2)/4),'Nimble');if(lv('swashbuckler')>=3&&!sub('swashbuckler','nimble'))add('ac','esquiva',1+Math.floor((lv('swashbuckler')-3)/4),'Nimble')}
 const on=k=>J.ef[k]!==undefined&&J.ef[k]!==false;const passo=1+Math.floor(R.bba/4);if(on('ce'))add('ac','esquiva',passo,'Combat Expertise');
 const ca=M.filter(x=>x.to==='ac').map(x=>x.t==='escudo+'||x.t==='armadura+'?{...x,g:x.t.slice(0,-1),t:''}:x);const grupo=x=>x.g||x.t;
 const calcCA=(fil,des)=>{const s=somar(ca.filter(fil));return{t:10+des+tam.ac+s.t,l:[{src:'Base',v:10},{src:'Destreza'+(desCA<m.dex?' (limitada)':''),v:des},{src:'Tamanho',v:tam.ac},...s.l].filter(x=>x.v)}};
 const fisico=new Set(['armadura','escudo','natural','melhoria natural']);
 R.ca=calcCA(()=>1,desCA);R.toque=calcCA(x=>!fisico.has(grupo(x)),desCA);R.surp=calcCA(x=>x.t!=='esquiva',Math.min(0,desCA));
 // iniciativa, deslocamento, PV
 {const s=S('init');R.init={t:m.dex+s.t,l:[{src:'Destreza',v:m.dex},...s.l].filter(x=>x.v)}}
 {let b=race?.sp??30;const l=[{src:'Raça',v:b}];if((lv('barbarian')&&!sub('barbarian','fast movement')||lv('unchained_barbarian')&&!sub('unchained_barbarian','fast movement'))&&arm?.k!=='heavy'&&nc<2){b+=10;l.push({src:'Fast Movement',v:10})}
  const mo=Math.max(lv('monk'),lv('unchained_monk'));if(mo>=3&&!arm&&nc===0)add('speed','melhoria',Math.floor(mo/3)*10,'Fast Movement (monge)');if(temT('fleet')&&leve&&nc===0)add('speed','',5*ch.talentos.filter(t=>t.id==='fleet').length,'Fleet');
  const s=S('speed');b+=s.t;const lento=(race?.t||[]).some(t=>/^Slow and Steady/i.test(t[0]));const pesa=arm&&((arm.k==='medium'&&at<1)||(arm.k==='heavy'&&at<2));if(!lento&&(pesa||nc)){const r=reduz(b);l.push({src:pesa?'Armadura':'Carga',v:r-b});b=r}R.desl={t:b,nado:race?.sw||0,l:[...l,...s.l].filter(x=>x.v)}}
 {let v=0;ch.niveis.forEach((n,i)=>{v+=n.pv??pvPadrao(D.classe[n.c],i)});const fav=ch.niveis.filter(n=>n.fav==='pv').length;const s=S('hp');const con=m.con*nv;R.pv={t:nv?Math.max(nv,v+con+fav+s.t):0,l:[{src:'Dados de vida',v},{src:'Constituição × nível',v:con},{src:'Classe favorecida',v:fav},...s.l].filter(x=>x.v)};R.pvAtual=R.pv.t-(J.dano||0);R.tempEf=S('pvtemp').t}
 // manobras
 {const s=S('cmb','atk','matk','man');const d=somar([...ca.filter(x=>!fisico.has(grupo(x))),...M.filter(x=>x.to==='cmd'||x.to==='man')]);R.bmc={t:R.bba+m.str+tam.man+s.t,l:[{src:'BBA',v:R.bba},{src:'Força',v:m.str},{src:'Tamanho',v:tam.man},...s.l].filter(x=>x.v)};const dd=semDes?Math.min(0,m.dex):m.dex;R.dmc={t:10+R.bba+m.str+dd+tam.man+d.t,l:[{src:'Base',v:10},{src:'BBA',v:R.bba},{src:'Força',v:m.str},{src:'Destreza',v:dd},{src:'Tamanho',v:tam.man},...d.l].filter(x=>x.v)}}
 // perícias
 const cs=new Set([...csT,...(ch.csx||[])]);for(const x of R.classes)x.c.sk.forEach(k=>cs.add(k));R.cs=cs;R.per={};
 const calcPer=(k,g)=>{const [n,a,tr,pa]=PER[k];const s=S('sk:'+k,'skills');const l=[{src:'Graduações',v:g},{src:ATRN[a],v:m[a]},{src:'Perícia de classe',v:g&&cs.has(k)?3:0},{src:'Raça',v:race?.sk?.[k]||0},{src:'Armadura e carga',v:pa?-R.pen:0},{src:'Tamanho',v:k==='stealth'?tam.stl:k==='fly'?tam.fly:0},...s.l].filter(x=>x.v);return{n,t:l.reduce((x,y)=>x+y.v,0),l,g,c:cs.has(k),usa:!(tr&&!g)}};
 for(const k in PER)R.per[k]=calcPer(k,ch.per[k]||0);R.perx=ch.perx.map(x=>({...calcPer(x.b,x.g||0),n:PER[x.b][0]+' ('+(x.n||'…')+')',b:x.b}));
 let pp=0;ch.niveis.forEach(n=>{const c=D.classe[n.c];if(!c)return;pp+=Math.max(1,c.sp+R.mperm.int)+(n.fav==='pp'?1:0)+(ch.raca.id==='human'&&!ch.raca.semSkilled?1:0)});R.pp={total:pp+(+ch.ppx||0),usado:Object.values(ch.per).reduce((s,x)=>s+(+x||0),0)+ch.perx.reduce((s,x)=>s+(+x.g||0),0)};
 // talentos esperados
 let bon=0;for(const x of R.classes)for(let i=0;i<x.l;i++){const q=(x.c.sx[i]||'').match(/(bonus (?:combat )?feat|teamwork feat|bonus feat)/gi);if(q)bon+=q.length}
 R.tal={total:nv?Math.ceil(nv/2)+(ch.raca.id==='human'?1:0)+bon+(+ch.talx||0):0,classe:bon,usado:ch.talentos.filter(t=>!t.gratis).length};
 R.aumentos=Math.floor(nv/4);
 // ataques
 R.ataques=ch.armas.map(w=>ataque(w));
 function ataque(w){const cat=w.k||'one-handed';const dist=cat==='ranged'||w.fa;const nat=cat==='natural';const nb=base(w.n);
  const acuidade=!dist&&temT('weapon_finesse')&&(cat==='light'||nat||/rapier|whip|spiked chain|elven curve blade|estoc/.test(nb))||(!dist&&w.des);
  const atr=dist?'dex':acuidade&&m.dex>m.str?'dex':'str';const mao=nat?(w.sec?'inabil':'uma'):w.mao||(cat==='two-handed'?'duas':'uma');
  const l=[{src:'BBA',v:R.bba},{src:ATRN[atr],v:m[atr]},{src:'Tamanho',v:tam.ac}];const enh=+w.enh||0;if(enh)l.push({src:'Melhoria da arma',v:enh});else if(w.op)l.push({src:'Obra-prima',v:1});
  const prof=w.prof!==undefined&&w.prof!==''?w.prof==='s':proficiente(w);if(!prof)l.push({src:'Sem proficiência',v:-4});
  let bd=0;const dl=[];
  for(const t of ch.talentos){if(!t.w||!nb.includes(base(t.w))&&!base(t.w).includes(nb))continue;if(t.id==='weapon_focus'||t.id==='greater_weapon_focus')l.push({src:t.n,v:1});if(t.id==='weapon_specialization'||t.id==='greater_weapon_specialization')dl.push({src:t.n,v:2})}
  if(+w.xa)l.push({src:'Ajuste da arma',v:+w.xa});if(+w.xd)dl.push({src:'Ajuste da arma',v:+w.xd});
  const s=S('atk',dist?'ratk':'matk');l.push(...s.l);const sd=S('dmg',dist?'rdmg':'mdmg');dl.push(...sd.l);
  if(on('pbs')&&dist&&temT('point_blank_shot')){l.push({src:'Point-Blank Shot',v:1});dl.push({src:'Point-Blank Shot',v:1})}
  if(on('ce')&&!dist)l.push({src:'Combat Expertise',v:-passo});
  if(on('pa')&&!dist){l.push({src:'Power Attack',v:-passo});dl.push({src:'Power Attack',v:mao==='duas'?passo*3:mao==='inabil'?passo:passo*2})}
  if(on('da')&&dist){l.push({src:'Deadly Aim',v:-passo});dl.push({src:'Deadly Aim',v:passo*2})}
  if(nat&&w.sec)l.push({src:'Ataque secundário',v:temT('multiattack')?-2:-5});
  if(on('twf')&&!nat&&mao!=='duas'){const t2=temT('two_weapon_fighting');const lv2=ch.armas.some(x=>x.mao==='inabil'&&x.k==='light');const p=mao==='inabil'?(t2?-4:-10):(t2?-4:-6);l.push({src:'Duas armas',v:p+(lv2?2:0)})}
  if(on('rs')&&dist)l.push({src:'Rapid Shot',v:-2});
  if(!dist||w.arr||/sling/.test(nb)){const f=m.str;const q=f<0?f:mao==='duas'?Math.floor(f*1.5):mao==='inabil'?Math.floor(f/2):f;if(q)dl.unshift({src:'Força',v:q})}else if(w.comp!==undefined&&w.comp!==''&&w.comp!==null){const q=Math.min(m.str,+w.comp||0);if(q)dl.unshift({src:'Força (arco composto)',v:q});if(m.str<(+w.comp||0))l.push({src:'Arco pesado demais',v:-2})}else if(/bow/.test(nb)&&!/crossbow/.test(nb)&&m.str<0)dl.unshift({src:'Força',v:m.str});
  if(enh)dl.push({src:'Melhoria da arma',v:enh});
  const tot=l.reduce((x,y)=>x+y.v,0);bd=dl.reduce((x,y)=>x+y.v,0);const at=[tot];if(!nat&&mao!=='inabil')for(let b=R.bba-5,i=1;b>0&&i<4;b-=5,i++)at.push(tot-5*i);if(on('haste'))at.unshift(tot);if(on('rs')&&dist)at.unshift(tot);
  if(mao==='inabil'&&!nat){if(temT('improved_two_weapon_fighting'))at.push(tot-5);if(temT('greater_two_weapon_fighting'))at.push(tot-10)}
  const dado=(race?.size==='S'?w.ds:w.dm)||w.dm||'1d3';let [am,mu]=critico(w.cr);if(w.keen||ch.talentos.some(t=>t.id==='improved_critical'&&t.w&&nb.includes(base(t.w))))am=21-(21-am)*2;
  return{n:w.n,at,l:l.filter(x=>x.v),dado,bd,dl:dl.filter(x=>x.v),am,mu,tp:w.t,rg:w.rg,prof,dist,extra:w.extra}}
 function proficiente(w){if(w.k==='natural')return true;const nb=base(w.n);if(ch.talentos.some(t=>/weapon_proficiency/.test(t.id)&&t.w&&nb.includes(base(t.w))))return true;
  if(R.classes.some(x=>x.c.pf&&((x.c.pf.w.includes(w.p))||x.c.pf.o.some(o=>{const q=base(o).replace(/s$/,'');return nb===q||nb.includes(q)||nb.split(', ').reverse().join(' ').includes(q)})||(w.fa&&/firearm/.test(x.c.pf.x)))))return true;
  if(R.classes.some(x=>x.c.k==='n'))return true;const f=(race?.t||[]).find(t=>/^Weapon Familiarity/i.test(t[0]));if(f&&f[1].toLowerCase().split(' and treat')[0].includes(nb.split(',')[0]))return true;return!w.p}
 // conjuração
 R.conj=[];for(const x of R.classes)if(x.c.day&&x.c.cs){let nc2=x.l;for(const y of R.classes)if(y.c.adv){const alvo=ch.adv?.[y.id]||R.classes.find(z=>z.c.day&&z.c.cs)?.id;if(alvo===x.id)for(let i=0;i<y.l;i++)nc2+=y.c.adv[i]||0}
  const li=Math.min(20,nc2)-1;const b=x.c.day[li]||[];const a=x.c.cs.st,mm=m[a];const sl=b.map((v,i)=>{if(v===null)return null;if(i===0)return v;return v+(mm>=i?1+Math.floor((mm-i)/4):0)+(+(ch.magias[x.id]?.extra?.[i])||0)});
  const nc3=['paladin','ranger','antipaladin'].includes(x.id)?Math.max(0,nc2-3):nc2;R.conj.push({id:x.id,n:x.c.n,cod:x.c.cs.c,st:a,tipo:x.c.cs.t,esp:!!x.c.cs.sp,slots:sl,kn:x.c.kn?.[li]||null,nc:nc3,cd:10+mm,atr:R.atr[a],conc:nc3+mm,zero:x.c.kn?.[li]?.[0]!=null||sl[0]!=null})}
 // recursos
 R.rec=[];for(const x of R.classes)for(const [k,n,pg,f,h] of RECURSOS[x.id]||[]){if(sub(x.id,h))continue;const max=f(x.l,m);if(max>0)R.rec.push({k:x.id+'.'+k,n,pg,max})}
 (ch.recx||[]).forEach((r,i)=>R.rec.push({k:'x.'+r.id,n:r.n,max:+r.max||0,ix:i}));
 return R}
export const pvPadrao=(c,i)=>c?(i===0?c.hd:c.hd/2+1):0;
export const critico=c=>{c=String(c||'');const a=c.match(/(\d+)\s*-\s*20/),x=c.match(/×\s*(\d)/);return[a?+a[1]:20,x?+x[1]:2]};

// ---------- pré-requisitos ----------
export function prereq(p,pf,ch,R,D){if(!p)return[];
 const partes=[];let b='',pr=0;for(const c of p){if(c==='(')pr++;if(c===')')pr--;if((c===','||c===';')&&!pr){partes.push(b);b=''}else b+=c}partes.push(b);
 // junta listas "A, B, or C"
 const js=[];for(let x of partes){x=x.trim().replace(/^and /,'');if(!x)continue;if(/^or /.test(x)&&js.length)js[js.length-1]+=' or '+x.slice(3);else js.push(x)}
 const temT=n=>{const q=n.toLowerCase();return ch.talentos.some(t=>t.n.toLowerCase()===q||t.id===q.replace(/[- ]/g,'_').replace(/[^a-z_]/g,''))};
 const grad=k=>Math.max(ch.per[k]||0,...ch.perx.filter(x=>x.b===k).map(x=>+x.g||0));
 const atomo=s=>{s=s.trim().replace(/\.$/,'');let m;
  if(m=s.match(/^(Str|Dex|Con|Int|Wis|Cha)\w* (\d+)$/i))return R.atr[m[1].toLowerCase()]>=+m[2];
  if(m=s.match(/^base attack bonus \+?(\d+)$/i))return R.bba>=+m[1];
  if(m=s.match(/^(\d+)(?:st|nd|rd|th)[- ]level character$|^character level (\d+)(?:st|nd|rd|th)?$/i))return R.nivel>=+(m[1]||m[2]);
  if(m=s.match(/^caster level (\d+)/i))return R.conj.some(c=>c.nc>=+m[1]);
  if(m=s.match(/^ability to cast (\d)\w* level (?:arcane |divine )?spells$/i))return R.conj.some(c=>c.slots.length>+m[1]&&c.slots[+m[1]]!=null);
  if(m=s.match(/^([a-z ()]+?) level (\d+)(?:st|nd|rd|th)?$/i)||s.match(/^(\d+)(?:st|nd|rd|th)-level ([a-z ]+)$/i)){let[,a,n]=m;if(/^\d/.test(a))[a,n]=[n,a];const c=R.classes.filter(x=>x.c.n.toLowerCase().replace(/ \(unchained\)|unchained /,'')===a.trim().toLowerCase());if(c.length)return c.some(x=>x.l>=+n);if(Object.values(D.classe).some(x=>x.n.toLowerCase()===a.trim().toLowerCase()))return false;return null}
  if(m=s.match(/^(.+?) (\d+) ranks?$/i)||s.match(/^(\d+) ranks? in (.+)$/i)){let[,a,n]=m;if(/^\d+$/.test(a))[a,n]=[n,a];const k=SKEN[a.trim()]||SKEN[a.replace(/ \(.*/,'').trim()];return k?grad(k)>=+n:null}
  if(pf){for(const[id,n]of pf)if(s.toLowerCase()===n.toLowerCase())return ch.talentos.some(t=>t.id===id)||temT(n)}
  if(D.talentoNome[s.toLowerCase()])return temT(s);
  const rn=s.toLowerCase();if(D.racaNome[rn])return R.raca?.id===D.racaNome[rn]||(rn==='human'||rn==='orc')&&R.raca?.id==='half_orc'||(rn==='human'||rn==='elf')&&R.raca?.id==='half_elf';
  if(m=s.match(/^(.+?) class feature$/i)){const a=norm(m[1]);if(R.classes.some(x=>x.c.ab.some(h=>(h.l||1)<=x.l&&norm(h.n).includes(a)&&!substituida(x.c,ch.arq[x.id],h.n))))return true;return null}
  return null};
 return js.map(t=>{const ou=t.split(/ or /);const r=ou.map(atomo);return{t,ok:r.some(x=>x===true)?true:r.every(x=>x===false)?false:null}})}
