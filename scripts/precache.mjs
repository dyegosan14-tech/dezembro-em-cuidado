import fs from 'node:fs/promises';
import path from 'node:path';
export async function writePrecache(dir,check=false){
 const {version}=JSON.parse(await fs.readFile('package.json','utf8'));
 async function walk(folder,prefix=''){
  const list=[];for(const e of await fs.readdir(folder,{withFileTypes:true})){
   if(e.name.startsWith('.')||e.name==='sw.js'||e.name==='sw-assets.js')continue;
   const rel=prefix+e.name;
   if(e.isDirectory())list.push(...await walk(path.join(folder,e.name),rel+'/'));else list.push(rel);
  }return list;
 }
 const assets=(await walk(dir)).sort();
 const content='self.PWA_VERSION='+JSON.stringify(version)+';\nself.PWA_ASSETS='+JSON.stringify(assets)+';\n';
 const to=path.join(dir,'sw-assets.js');
 if(check){if(await fs.readFile(to,'utf8')!==content)throw Error('Cache desatualizado: '+to)}
 else await fs.writeFile(to,content);
}
if(process.argv[2]==='dist')await writePrecache('dist');
