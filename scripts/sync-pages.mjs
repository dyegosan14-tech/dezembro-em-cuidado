import { writePrecache } from './precache.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
const check=process.argv.includes('--check');
async function copy(from,to,transform){
 const raw=await fs.readFile(from);const expected=transform?Buffer.from(transform(raw.toString('utf8'))):raw;
 if(check){const actual=await fs.readFile(to);if(!expected.equals(actual))throw Error('Arquivo desatualizado: '+to);return}
 await fs.mkdir(path.dirname(to),{recursive:true});await fs.writeFile(to,expected);
}
async function walk(from,to){for(const entry of await fs.readdir(from,{withFileTypes:true})){const a=path.join(from,entry.name),b=path.join(to,entry.name);if(entry.isDirectory())await walk(a,b);else await copy(a,b)}}
await copy('index.html','docs/index.html',s=>s.replace('href="/marca.svg"','href="./marca.svg"'));
await walk('src','docs/src');await walk('public','docs');
await writePrecache('docs',check);
console.log(check?'Versão estática sincronizada.':'Versão estática gerada.');
