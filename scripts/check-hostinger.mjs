// Verificação sintética: não recebe dados de visitantes nem envia dados pessoais.
import {site} from '../src/data/siteConfig.js';
const checks=[['index.html','text/html','Dezembro em cuidado'],['privacy/index.html','text/html','Central de Privacidade'],['images/qr-portal.svg','image/svg+xml','<svg'],['manifest.webmanifest','application/manifest+json','Dezembro'],['sw.js','javascript','PWA_ASSETS'],['release.json','json','sourceCommit']];
let failures=0;
for(const [file,mime,marker] of checks){
 try{const url=new URL(file,site.primary);url.searchParams.set('_health',Date.now().toString());
 const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(12000),headers:{'Cache-Control':'no-cache'}});
 const body=await r.text(),type=r.headers.get('content-type')||'';
 const ok=r.ok&&type.includes(mime)&&body.includes(marker)&&new URL(r.url).origin===new URL(site.primary).origin;
 console.log((ok?'OK':'REVISAR')+' '+file+' '+r.status+' '+type);if(!ok)failures++;
 if(file==='index.html'||file==='privacy/index.html'){
 for(const header of ['content-security-policy','x-content-type-options','referrer-policy','x-frame-options','permissions-policy'])if(!r.headers.get(header)){console.log('REVISAR cabeçalho '+header+' em '+file);failures++}
 if(r.headers.get('set-cookie')){console.log('REVISAR cookie definido pela infraestrutura (valor omitido)');failures++}
 }
 if(file==='release.json'&&ok){try{const release=JSON.parse(body);console.log('Versão publicada: '+release.version+' / '+release.sourceCommit);if(release.version!==site.version){console.log('REVISAR: versão diferente da revisão atual');failures++}}catch{failures++}}
 }catch(e){console.log('REVISAR '+file+' '+e.message);failures++}
}
if(failures)process.exitCode=1;
