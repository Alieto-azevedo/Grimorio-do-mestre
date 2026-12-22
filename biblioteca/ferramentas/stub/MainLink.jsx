import React from 'react';
import Link from './Link.jsx';
const c=(s)=>s.replace(/&#([0-9]+);/g,(x,m)=>String.fromCharCode(+m));
export default ({info,to,end,endem,bottom,className})=>{const b=<><span>{c(info)}</span>{(end||endem||bottom)?<small>{c(end||endem||bottom)}</small>:null}</>;
return to?<Link to={to} className={"mlink "+(className||'')}>{b}</Link>:<div className="mlink">{b}</div>};
