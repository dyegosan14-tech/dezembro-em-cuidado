import http from 'node:http';
import {randomBytes,randomUUID,scryptSync,timingSafeEqual} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import {homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {checklist,types,validate} from './schema.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.LGPD_PORT||4182),origin='http://127.0.0.1:'+port;
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Porta inválida');
let password=process.env.LGPD_ADMIN_PASSWORD||'';
if(password.length<16||password.length>1024)throw Error('Configure LGPD_ADMIN_PASSWORD com 16 a 1024 caracteres; nenhuma senha padrão.');
const salt=randomBytes(32),hash=scryptSync(password,salt,64);delete process.env.LGPD_ADMIN_PASSWORD;password='';
const directory=process.env.LGPD_DATA_DIR||path.join(homedir(),'.dezembro-lgpd');fs.mkdirSync(directory,{recursive:true,mode:0o700});
const filename=path.join(directory,'governance.sqlite');const db=new DatabaseSync(filename);if(process.platform!=='win32')fs.chmodSync(filename,0o600);
db.exec('PRAGMA journal_mode=DELETE; PRAGMA secure_delete=ON; PRAGMA busy_timeout=3000; CREATE TABLE IF NOT EXISTS records(id TEXT PRIMARY KEY,type TEXT NOT NULL,payload TEXT NOT NULL,updated TEXT NOT NULL); CREATE TABLE IF NOT EXISTS checklist(id TEXT PRIMARY KEY,done INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY,at TEXT NOT NULL,action TEXT NOT NULL,record_id TEXT);');
const audit=(action,id=null)=>db.prepare('INSERT INTO audit(at,action,record_id) VALUES(?,?,?)').run(new Date().toISOString(),action,id);
function transaction(fn){db.exec('BEGIN IMMEDIATE');try{const result=fn();db.exec('COMMIT');return result}catch(e){db.exec('ROLLBACK');throw e}}
const validId=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
const sessions=new Map();let attempts=[];const lifetime=30*60*1000;
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"};
const assets={'/':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8']};
function json(res,status,data,extra={}){res.writeHead(status,{...headers,'Content-Type':'application/json; charset=utf-8',...extra});res.end(JSON.stringify(data))}
async function body(req){if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))throw Error('Content-Type inválido');let bytes=0,parts=[];for await(const part of req){bytes+=part.length;if(bytes>32768)throw Error('Limite de corpo');parts.push(part)}return JSON.parse(Buffer.concat(parts).toString('utf8'))}
function token(req){return (req.headers.cookie||'').match(/(?:^|;\s*)lgpd_session=([a-f0-9]{64})(?:;|$)/)?.[1]}
function getSession(req){const t=token(req),s=sessions.get(t);if(!s)return null;if(Date.now()>=s.exp){sessions.delete(t);return null}return s}
function snapshot(){return {checklist:checklist.map(([id,title,reference])=>({id,title,reference,done:Boolean(db.prepare('SELECT done FROM checklist WHERE id=?').get(id)?.done)})),records:db.prepare('SELECT id,type,payload,updated FROM records ORDER BY updated DESC').all().map(r=>({id:r.id,type:r.type,...JSON.parse(r.payload),updated:r.updated})),audit:db.prepare('SELECT at,action,record_id FROM audit ORDER BY id DESC LIMIT 100').all()}}
const server=http.createServer(async(req,res)=>{try{
 if(req.headers.host!=='127.0.0.1:'+port)return json(res,403,{error:'Acesso permitido apenas pelo endereço local informado.'});
 const route=new URL(req.url,origin).pathname,method=req.method;
 if(method==='GET'&&Object.hasOwn(assets,route)){const [file,mime]=assets[route];res.writeHead(200,{...headers,'Content-Type':mime});return res.end(fs.readFileSync(path.join(root,'ui',file)))}
 if(!route.startsWith('/api/'))return json(res,404,{error:'Não encontrado'});
 if(req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'&&req.headers['sec-fetch-site']!=='none')return json(res,403,{error:'Contexto de navegação inválido'});
 if(method!=='GET'&&req.headers.origin!==origin)return json(res,403,{error:'Origem inválida'});
 if(method==='POST'&&route==='/api/login'){
  const now=Date.now();attempts=attempts.filter(x=>now-x<15*60*1000);if(attempts.length>=5)return json(res,429,{error:'Limite de tentativas; tente novamente em 15 minutos.'});attempts.push(now);
  const b=await body(req);if(typeof b?.password!=='string'||b.password.length>1024||!timingSafeEqual(scryptSync(b.password,salt,64),hash))return json(res,401,{error:'Credenciais inválidas'});
  attempts=[];sessions.clear();const t=randomBytes(32).toString('hex');const csrf=randomBytes(32).toString('hex');
  sessions.set(t,{csrf,exp:now+lifetime});audit('login');
  return json(res,200,{csrf},{'Set-Cookie':'lgpd_session='+t+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=1800'});
 }
 const session=getSession(req);if(!session)return json(res,401,{error:'Sessão necessária ou expirada'});
 if(method!=='GET'&&req.headers['x-csrf-token']!==session.csrf)return json(res,403,{error:'Token de segurança inválido'});
 if(method==='GET'&&route==='/api/state')return json(res,200,{...snapshot(),csrf:session.csrf,sessionExpiresAt:session.exp});
 if(method==='POST'&&route==='/api/logout'){sessions.delete(token(req));audit('logout');return json(res,200,{ok:true},{'Set-Cookie':'lgpd_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0'})}
 if(method==='POST'&&route==='/api/checklist'){const b=await body(req);if(getSession(req)!==session)return json(res,401,{error:'Sessão expirada ou substituída'});if(!checklist.some(c=>c[0]===b?.id)||typeof b.done!=='boolean')return json(res,400,{error:'Item inválido'});
  transaction(()=>{db.prepare('INSERT INTO checklist VALUES(?,?) ON CONFLICT(id) DO UPDATE SET done=excluded.done').run(b.id,Number(b.done));audit('checklist',b.id)});return json(res,200,{ok:true})}
 if(method==='POST'&&route==='/api/records'){const b=await body(req),type=b?.type;if(getSession(req)!==session)return json(res,401,{error:'Sessão expirada ou substituída'});let payload;try{payload=validate(type,b.fields)}catch(e){return json(res,400,{error:e.message})}
  if(b.id!==null&&b.id!==undefined&&!validId(b.id))return json(res,400,{error:'Identificador inválido'});
  const id=b.id||randomUUID(),existing=db.prepare('SELECT type FROM records WHERE id=?').get(id);if(b.id&&(!existing||existing.type!==type))return json(res,404,{error:'Registro não encontrado'});
  transaction(()=>{db.prepare('INSERT INTO records VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,updated=excluded.updated').run(id,type,JSON.stringify(payload),new Date().toISOString());audit(existing?'editar':'criar',id)});return json(res,200,{id})}
 if(method==='POST'&&route==='/api/delete'){const b=await body(req);if(getSession(req)!==session)return json(res,401,{error:'Sessão expirada ou substituída'});if(!validId(b?.id))return json(res,400,{error:'Identificador inválido'});const removed=transaction(()=>{const r=db.prepare('DELETE FROM records WHERE id=?').run(b.id);if(r.changes)audit('excluir',b.id);return r.changes});if(!removed)return json(res,404,{error:'Registro não encontrado'});return json(res,200,{ok:true})}
 return json(res,404,{error:'Não encontrado'});
 }catch(e){if(!res.headersSent)json(res,400,{error:'Não foi possível processar a operação.'});else res.end()}});
server.requestTimeout=15000;server.headersTimeout=10000;server.listen(port,'127.0.0.1',()=>console.log('Painel LGPD local: '+origin));
function close(){server.close(()=>{db.close();process.exit(0)})}process.on('SIGTERM',close);process.on('SIGINT',close);
