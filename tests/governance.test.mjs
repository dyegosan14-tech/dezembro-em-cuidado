import test from 'node:test';
import assert from 'node:assert/strict';
import {validate,checklist,validDate} from '../governance/schema.mjs';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {randomBytes} from 'node:crypto';
test('governança: valida classificação e checklist',()=>{assert.equal(checklist.length,10);assert.throws(()=>validate('risk',{title:'teste',likelihood:'inválido',impact:'Alta',mitigation:'',status:'Pendente'}));assert.equal(validate('inventory',{title:'Hospedagem',purpose:'Disponibilização',basis:'A validar',retention:'',recipient:'',status:'Pendente'}).title,'Hospedagem')});
test('governança: acesso, CSRF e persistência administrativa',async()=>{const dir=mkdtempSync(join(tmpdir(),'lgpd-test-'));const port=4200+Math.floor(Math.random()*2000),url='http://127.0.0.1:'+port,password=randomBytes(24).toString('hex');const child=spawn(process.execPath,['governance/server.mjs'],{env:{...process.env,LGPD_PORT:String(port),LGPD_ADMIN_PASSWORD:password,LGPD_DATA_DIR:dir},stdio:['ignore','pipe','pipe']});try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Servidor não iniciou')),10000);child.stdout.on('data',b=>{if(b.toString().includes('Painel LGPD local')){clearTimeout(timer);resolve()}});child.once('exit',code=>{clearTimeout(timer);reject(Error('Servidor encerrou: '+code))})});
 assert.equal((await fetch(url+'/api/state')).status,401);
 const login=await fetch(url+'/api/login',{method:'POST',headers:{Origin:url,'Content-Type':'application/json'},body:JSON.stringify({password})});assert.equal(login.status,200);const {csrf}=await login.json(),cookie=login.headers.get('set-cookie').split(';')[0];const hdr={Cookie:cookie,Origin:url,'Content-Type':'application/json','X-CSRF-Token':csrf};
 assert.equal((await fetch(url+'/api/checklist',{method:'POST',headers:{...hdr,'X-CSRF-Token':'errado'},body:JSON.stringify({id:'controller',done:true})})).status,403);
 assert.equal((await fetch(url+'/api/checklist',{method:'POST',headers:hdr,body:JSON.stringify({id:'controller',done:true})})).status,200);
 const rec=await fetch(url+'/api/records',{method:'POST',headers:hdr,body:JSON.stringify({type:'risk',fields:{title:'Teste de segurança',likelihood:'Média',impact:'Alta',mitigation:'Revisar',status:'Pendente'}})});assert.equal(rec.status,200);
 const {id}=await rec.json();assert.equal((await fetch(url+'/api/delete',{method:'POST',headers:hdr,body:JSON.stringify({id:'invalido'})})).status,400);
 const data=await (await fetch(url+'/api/state',{headers:{Cookie:cookie}})).json();assert.equal(data.records.length,1);assert(data.audit.some(a=>a.action==='criar'&&a.record_id===id));
 assert.equal((await fetch(url+'/api/delete',{method:'POST',headers:hdr,body:JSON.stringify({id})})).status,200);const after=await (await fetch(url+'/api/state',{headers:{Cookie:cookie}})).json();assert.equal(after.records.length,0);assert(after.audit.some(a=>a.action==='excluir'&&a.record_id===id));assert.equal(data.checklist.find(x=>x.id==='controller').done,true);
 const editorial=await fetch(url+'/api/records',{method:'POST',headers:hdr,body:JSON.stringify({type:'editorial',fields:{title:'Revisar agenda',campaign:'Saúde 365',sourceUrl:'https://example.org/',reviewed:'2026-12-01',nextReview:'2027-01-01',notes:'Verificar fonte pública',status:'Concluído'}})});assert.equal(editorial.status,200);const editorialId=(await editorial.json()).id;const editorState=await (await fetch(url+'/api/state',{headers:{Cookie:cookie}})).json();assert(editorState.records.some(x=>x.id===editorialId&&x.type==='editorial'));assert(editorState.audit.some(x=>x.record_id===editorialId&&x.action==='criar'));
 assert.equal((await fetch(url+'/governance.sqlite',{headers:{Cookie:cookie}})).status,404);
 assert.equal((await fetch(url+'/api/state',{headers:{Cookie:cookie,'Sec-Fetch-Site':'cross-site'}})).status,403);
 assert.equal((await fetch(url+'/api/checklist',{method:'POST',headers:{...hdr,Origin:'https://example.org'},body:JSON.stringify({id:'controller',done:false})})).status,403);
 assert.equal(typeof editorState.sessionExpiresAt,'number');
 const second=await fetch(url+'/api/login',{method:'POST',headers:{Origin:url,'Content-Type':'application/json'},body:JSON.stringify({password})});assert.equal(second.status,200);const next=await second.json(),nextCookie=second.headers.get('set-cookie').split(';')[0];assert.equal((await fetch(url+'/api/state',{headers:{Cookie:cookie}})).status,401);
 assert.equal((await fetch(url+'/api/checklist',{method:'POST',headers:hdr,body:JSON.stringify({id:'controller',done:false})})).status,401);
 assert.equal((await fetch(url+'/api/logout',{method:'POST',headers:{...hdr,Cookie:nextCookie,'X-CSRF-Token':next.csrf},body:'{}'})).status,200);assert.equal((await fetch(url+'/api/state',{headers:{Cookie:nextCookie}})).status,401);
 }finally{child.kill();if(child.exitCode===null)await new Promise(r=>child.once('exit',r));rmSync(dir,{recursive:true,force:true})}});

test('governança: validação de datas reais e ordem dos prazos',()=>{assert.equal(validDate('2024-02-29'),true);assert.equal(validDate('2026-02-29'),false);assert.equal(validDate('2026-04-31'),false);assert.equal(validDate('0000-01-01'),false);assert.throws(()=>validate('request',{title:'Categoria de pedido',received:'2026-12-02',deadline:'2026-12-01',action:'',status:'Pendente'}),/Prazo anterior/);});

test('gestão editorial valida campanha, fonte e datas',()=>{const fields={title:'Revisão de materiais',campaign:'Outubro Rosa',sourceUrl:'https://outubro-rosa-eight.vercel.app/',reviewed:'2026-12-01',nextReview:'2027-10-01',notes:'Conferir referência',status:'Concluído'};assert.equal(validate('editorial',fields).campaign,'Outubro Rosa');for(const sourceUrl of ['javascript:alert(1)','http://example.org','https://user:pass@example.org/','https://example.org/?token=x','https://example.org/#x'])assert.throws(()=>validate('editorial',{...fields,sourceUrl}));assert.throws(()=>validate('editorial',{...fields,campaign:'Desconhecida'}));assert.throws(()=>validate('editorial',{...fields,nextReview:'2026-11-01'}));assert.throws(()=>validate('editorial',{...fields,sourceUrl:''}));assert.equal(validate('editorial',{...fields,sourceUrl:'',reviewed:'',nextReview:'',status:'Pendente'}).status,'Pendente')});
