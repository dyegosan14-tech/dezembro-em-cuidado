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
if(failures)process.exitCode=1;
