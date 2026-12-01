import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const categories=['performance','accessibility','best-practices','seo'];
const steps=['Unitários','Dependências','Arquivos sincronizados','Build','Navegação','PWA','Lighthouse'];
const positive=n=>Number.isInteger(n)&&n>0;
const allowed=/^(?:index\.html|marca\.svg|sitemap\.xml|robots\.txt|manifest\.webmanifest|sw(?:-assets)?\.js|\.htaccess|\.nojekyll|images\/[\w.-]+\.(?:svg|png|webp)|privacy\/[\w.-]+\.(?:html|js|css)|src\/(?:components\/|data\/|utils\/)?[\w.-]+\.(?:js|css))$/;
export function checkEvidence(r,m,{version,commit}){
 const errors=[],warnings=[];
 if(r?.version!==version||r?.commit!==commit)errors.push('Relatório de versão/revisão divergente');
 if(m?.version!==version||m?.sourceCommit!==commit)errors.push('Pacote de versão/revisão divergente');
 for(const step of steps)if(r?.steps?.[step]!=='Aprovado')errors.push('Etapa não aprovada: '+step);
 const u=r?.unit;if(!positive(u?.tests)||u.pass!==u.tests||['fail','skipped','cancelled','todo'].some(k=>u[k]!==0))errors.push('Evidência unitária incompleta ou com exceções');
 for(const key of ['e2e','pwa']){const t=r?.[key];if(!positive(t?.passed)||['failed','flaky','skipped'].some(k=>t[k]!==0))errors.push('Evidência '+key+' incompleta ou com exceções')}
 if(r?.audit?.high!==0||r?.audit?.critical!==0||!Number.isInteger(r?.audit?.total)||r.audit.total<0)errors.push('Auditoria ausente ou com vulnerabilidades altas/críticas');
 else if(r.audit.total>0)warnings.push('Vulnerabilidades de gravidade inferior precisam de revisão');
 for(const route of ['/index.html','/privacy/index.html']){
 const rows=Array.isArray(r?.lighthouse)?r.lighthouse.filter(x=>x.route===route):[];
 if(!rows.length||rows.some(x=>categories.some(k=>typeof x.scores?.[k]!=='number'||!Number.isFinite(x.scores[k])||x.scores[k]<0||x.scores[k]>100)))errors.push('Medições incompletas: '+route);
 else for(const key of categories){const scores=rows.map(x=>x.scores[key]).sort((a,b)=>a-b);const mid=Math.floor(scores.length/2),median=scores.length%2?scores[mid]:(scores[mid-1]+scores[mid])/2;if(median<95)warnings.push(route+' '+key+': mediana '+median+'/100 (meta 95)')}
 }
 return {errors,warnings};
}
export async function verifyPackage(root,manifest){
 const errors=[],files=manifest?.files;
 if(!files||typeof files!=='object'||Array.isArray(files))return ['Manifesto inválido'];
 const expected=Object.keys(files);
 if(expected.length<1||expected.length>200)return ['Quantidade de arquivos inválida'];
 for(const name of ['index.html','privacy/index.html','sw.js','sw-assets.js','manifest.webmanifest','sitemap.xml','robots.txt','.htaccess'])if(!Object.hasOwn(files,name))errors.push('Arquivo obrigatório ausente: '+name);
 const actual=[];
 async function walk(dir,prefix=''){for(const e of await fs.readdir(dir,{withFileTypes:true})){const rel=prefix+e.name;if(e.isSymbolicLink()){errors.push('Link simbólico: '+rel);continue}if(e.isDirectory()){if(!['src','images','privacy','src/components','src/data','src/utils'].includes(rel)){errors.push('Pasta inesperada: '+rel);continue}await walk(path.join(dir,e.name),rel+'/')}else if(e.isFile()){if(rel!=='release.json')actual.push(rel)}else errors.push('Tipo de arquivo inesperado: '+rel)}}
 await walk(root);
 for(const name of actual)if(!Object.hasOwn(files,name))errors.push('Arquivo não manifestado: '+name);
 for(const name of expected){if(!allowed.test(name)||!/^[a-f0-9]{64}$/.test(files[name])){errors.push('Entrada inválida no manifesto: '+name);continue}if(!actual.includes(name)){errors.push('Arquivo ausente: '+name);continue}const sha=createHash('sha256').update(await fs.readFile(path.join(root,name))).digest('hex');if(sha!==files[name])errors.push('Hash divergente: '+name)}
 return errors;
}
async function main(){const root=process.argv[2]||'.hostinger-stage',reportPath=process.argv[3]||'.quality-report/resumo.json';const read=async file=>JSON.parse(await fs.readFile(file,'utf8'));const pkg=await read('package.json'),manifest=await read(path.join(root,'release.json')),report=await read(reportPath);const commit=process.env.GITHUB_SHA||manifest.sourceCommit;const result=checkEvidence(report,manifest,{version:pkg.version,commit});result.errors.push(...await verifyPackage(root,manifest));const outcome={version:pkg.version,commit,approved:result.errors.length===0,...result,scope:'Homologação técnica, não comprova publicação externa ou conformidade jurídica'};await fs.mkdir('.quality-report',{recursive:true});await fs.writeFile('.quality-report/homologacao.json',JSON.stringify(outcome,null,2)+'\n');const summary=['## Homologação da versão '+pkg.version,'','**'+(outcome.approved?'Aprovada tecnicamente':'Bloqueada')+'**',...outcome.errors.map(x=>'- ERRO: '+x),...outcome.warnings.map(x=>'- ATENÇÃO: '+x),'','Publicação externa e validações humanas continuam independentes.'].join('\n');console.log(summary);if(process.env.GITHUB_STEP_SUMMARY)await fs.appendFile(process.env.GITHUB_STEP_SUMMARY,'\n'+summary+'\n');if(!outcome.approved)process.exitCode=1}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
