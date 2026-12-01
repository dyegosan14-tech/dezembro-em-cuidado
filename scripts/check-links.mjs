import {sources,help,materials,quickCare} from '../src/data/campaignData.js';
import {site,officialServices,campaignPortals} from '../src/data/siteConfig.js';
const urls=[...new Set([...Object.values(sources),...help,...materials,...quickCare,...officialServices].map(x=>x.url).concat(site.officialCalendar,campaignPortals.filter(p=>p.url.startsWith('https://')).map(p=>p.url)))];
let errors=0;
for(const url of urls){try{const r=await fetch(url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(15000)});await r.body?.cancel();console.log(r.status+' '+url);if(!r.ok)errors++}catch(e){errors++;console.log('REVISAR '+url+' '+e.message)}}
console.log(errors+' endereço(s) exigem revisão manual; bloqueios automatizados não provam quebra do link.');if(errors)process.exitCode=1;
