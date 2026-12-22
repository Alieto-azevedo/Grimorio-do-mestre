import esbuild from 'esbuild';import fs from 'fs';import path from 'path';
const S=path.resolve('stub');
const files=fs.readdirSync('../src/pages/subpages').filter(f=>/^_GEN_.*tsx$/.test(f)&&!/feat_tree_page|sourceIndex/.test(f));
fs.writeFileSync('entry.jsx',files.map((f,i)=>`import m${i} from '../src/pages/subpages/${f}';`).join('\n')+`
export default [${files.map((f,i)=>`[${JSON.stringify(f.slice(5,-4))},m${i}]`).join(',')}];
export {renderToStaticMarkup} from 'react-dom/server';export {createElement} from 'react';`);
const al={name:'al',setup(b){
 b.onResolve({filter:/^@ionic\/react$/},()=>({path:S+'/ionic.jsx'}));
 b.onResolve({filter:/^(\.\.?\/)+(components\/)?(Link|InnerLink|ScrollContainer|MainLink|ModalPop|DisplayTable)$/},a=>({path:S+'/'+a.path.split('/').pop()+'.jsx'}));
}};
await esbuild.build({entryPoints:['entry.jsx'],bundle:true,platform:'node',format:'cjs',outfile:'out.cjs',plugins:[al],jsx:'automatic',logLevel:'error',define:{'process.env.NODE_ENV':'"production"'}});
