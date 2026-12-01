import {calendar,campaignPortals,site} from '../data/siteConfig.js';
const esc=s=>String(s).replaceAll('\\','\\\\').replaceAll('\n','\\n').replaceAll(';','\\;').replaceAll(',','\\,');
const pad=n=>String(n).padStart(2,'0');
function fold(line){const encoder=new TextEncoder();let out='',part='',bytes=0;for(const char of line){const n=encoder.encode(char).length;if(bytes+n>75){out+=part+'\r\n';part=' ';bytes=1}part+=char;bytes+=n}return out+part}
export function buildAgenda(year,now=new Date(),selectedMonths=calendar.map((_,i)=>i)){
 if(!Number.isInteger(year)||year<2000||year>2099)throw Error('Ano inválido');
 if(!Array.isArray(selectedMonths)||selectedMonths.length===0||selectedMonths.some(i=>!Number.isInteger(i)||i<0||i>11))throw Error('Mês inválido');
 const selection=new Set(selectedMonths);
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dezembro em Cuidado//Saude 365//PT-BR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Saúde 365'];
 const stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 for(const [i,[month,topic]] of calendar.entries()){if(!selection.has(i))continue;const p=campaignPortals.find(c=>c.month===i),start=String(year)+pad(i+1)+'01',end=i===11?String(year+1)+'0101':String(year)+pad(i+2)+'01',url=p?.url&&!p.url.startsWith('#')?p.url:new URL(p?.url||'#calendario',site.primary).href;lines.push('BEGIN:VEVENT','UID:saude365-'+year+'-'+pad(i+1)+'@dezembro-em-cuidado','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+start,'DTEND;VALUE=DATE:'+end,'SUMMARY:'+esc(p?.title||month+' — '+topic),'DESCRIPTION:'+esc('Campanha educativa mensal. Consulte o calendário oficial.'),'URL:'+url,'TRANSP:TRANSPARENT','END:VEVENT')}
 lines.push('END:VCALENDAR');return lines.map(fold).join('\r\n')+'\r\n'
}
