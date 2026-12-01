// Verificação sintética: não recebe dados de visitantes nem envia dados pessoais.
import {site} from '../src/data/siteConfig.js';
import {createHash} from 'node:crypto';
const checks=[['index.html','text/html','Dezembro em cuidado'],['privacy/index.html','text/html','Central de Privacidade'],['images/qr-portal.svg','image/svg+xml','<svg'],['manifest.webmanifest','application/manifest+json','Dezembro'],['sw.js','javascript','PWA_ASSETS'],['release.json','json','sourceCommit']];
let failures=0,releaseManifest=null;const contentHashes={};
for(const [file,mime,marker] of checks){
 try{const url=new URL(file,site.primary);url.searchParams.set('_health',Date.now().toString());
 const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(12000),headers:{'Cache-Control':'no-cache'}});
 const bytes=Buffer.from(await r.arrayBuffer()),body=bytes.toString('utf8'),type=r.headers.get('content-type')||'';contentHashes[file]=createHash('sha256').update(bytes).digest('hex');
 const ok=r.ok&&type.includes(mime)&&body.includes(marker)&&new URL(r.url).origin===new URL(site.primary).origin;
 console.log((ok?'OK':'REVISAR')+' '+file+' '+r.status+' '+type);if(!ok)failures++;
 if(file==='index.html'||file==='privacy/index.html'){
 for(const header of ['content-security-policy','x-content-type-options','referrer-policy','x-frame-options','permissions-policy'])if(!r.headers.get(header)){console.log('REVISAR cabeçalho '+header+' em '+file);failures++}
 if(r.headers.get('set-cookie')){console.log('REVISAR cookie definido pela infraestrutura (valor omitido)');failures++}
 }
 if(file==='release.json'&&ok){try{const release=JSON.parse(body);releaseManifest=release.files;console.log('Versão publicada: '+release.version+' / '+release.sourceCommit);if(release.version!==site.version){console.log('REVISAR: versão diferente da revisão atual');failures++}}catch{failures++}}
 }catch(e){console.log('REVISAR '+file+' '+e.message);failures++}
}
if(!releaseManifest){console.log('REVISAR: manifesto de integridade ausente');failures++}else for(const [file,sha] of Object.entries(contentHashes)){if(file==='release.json')continue;if(releaseManifest[file]!==sha){console.log('REVISAR: conteúdo divergente do manifesto: '+file);failures++}}
// Arquivos internos da publicação: validar os bytes dos assets, sem seguir caminhos arbitrários.
if(releaseManifest&&typeof releaseManifest==='object'&&!Array.isArray(releaseManifest)){
 const names=Object.keys(releaseManifest);if(names.length>200){console.log('REVISAR: manifesto maior que o limite esperado');failures++}
 else {
 const pending=names.filter(file=>!['.htaccess','.nojekyll'].includes(file)&&!Object.hasOwn(contentHashes,file));
 for(let i=0;i<pending.length;i+=5)await Promise.all(pending.slice(i,i+5).map(async file=>{
  if(!/^(?:index\.html|marca\.svg|sitemap\.xml|robots\.txt|manifest\.webmanifest|sw(?:-assets)?\.js|images\/[\w.-]+\.(?:svg|png|webp)|privacy\/[\w.-]+\.(?:html|js|css)|src\/(?:components\/|data\/|utils\/)?[\w.-]+\.(?:js|css))$/.test(file)||!/^[a-f0-9]{64}$/.test(releaseManifest[file])){console.log('REVISAR: entrada inesperada no manifesto');failures++;return}
  try{const url=new URL(file,site.primary);const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(15000),headers:{'Cache-Control':'no-cache'}});const hash=createHash('sha256').update(Buffer.from(await r.arrayBuffer())).digest('hex');if(!r.ok||hash!==releaseManifest[file]){console.log('REVISAR: '+file+' '+r.status);failures++}else console.log('INTEGRIDADE OK '+file)}catch(e){console.log('REVISAR '+file+' '+e.message);failures++}
 }))
 }
}
console.log(failures?'Verificação com '+failures+' pendência(s).':'Integridade dos arquivos públicos verificada.');
if(failures)process.exitCode=1;
