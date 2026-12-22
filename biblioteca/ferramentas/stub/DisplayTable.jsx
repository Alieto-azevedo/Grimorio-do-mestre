import React from 'react';
import Markdown from 'react-markdown';
import convertLinks from '../../src/components/convertLinks';
import Link from './Link.jsx';
const gp=(g,a)=>{const s=a&&g>=0?'+':'';if(Math.floor(g)===g)return s+g.toLocaleString('en')+' gp';const sp=Math.round(g*1000)/100;return Math.floor(sp)===sp?s+sp+' sp':s+Math.round(g*100)+' cp'};
const md={p:({children})=><>{children}</>,a:({href,children})=><Link to={href}>{children}</Link>};
const val=(it,nul,col)=>{
 if(it===null||it==='~~')return nul==='&mdash;'?'—':nul;
 if(Array.isArray(it))return it;
 let raw=it,sort=false;
 if(typeof it==='object'){sort=true;raw=it.sort; if(it.data)return it.data; return nul==='&mdash;'?'—':nul}
 if(typeof raw!=='number')return raw;
 const n=raw.toLocaleString('en');
 switch(col.type){case 'gp+':return gp(raw,true);case 'gp':return gp(raw);case 'lbs+':return (raw>=0?'+':'')+n+' lb.';case 'lbs':return n+' lb'+(raw===1?'':'s')+'.';case 'bonus':return (raw>=0?'+':'')+n;case 'pct':return n+'%'}
 return raw};
const Cell=({v,col})=>{ if(Array.isArray(v)){const [t,p,l=col.link]=v;return <Link to={`/${l}/${p}`}><Markdown components={md}>{t}</Markdown></Link>}
 const s=String(v); return /[*_\[‹&<`]/.test(s)?<Markdown components={md}>{convertLinks(s)}</Markdown>:<>{s}</>};
export default ({table})=>{const {columns,data,nullValue='&mdash;'}=table;return <div className="tableWrap"><table><thead><tr>{columns.map((c,i)=><th key={i}>{c.header}</th>)}</tr></thead><tbody>{data.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}><Cell v={val(c,nullValue,columns[j])} col={columns[j]}/></td>)}</tr>)}</tbody></table></div>};
