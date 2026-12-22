import React from 'react';
import R from '../../src/json/_GEN_redirects';
const g=t=>{t=t.replace(/^\//,'');return '#/'+(R[t]||t)};
export default ({to,children,className})=>to.startsWith('/icons/')?<>{children}</>:<a href={g(to)} className={className}>{children}</a>;
export const ThLink=({to,children,className,colSpan,rowSpan,scope})=><th {...{className,colSpan,rowSpan,scope}}><a href={g(to)}>{children}</a></th>;
