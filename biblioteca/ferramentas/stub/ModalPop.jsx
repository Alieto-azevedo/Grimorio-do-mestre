import React from 'react';
export default ({message,header,children})=><details className="pop"><summary>{children||"?"}</summary><div><b>{header}</b><div dangerouslySetInnerHTML={{__html:typeof message==='string'?message:''}}/></div></details>;
