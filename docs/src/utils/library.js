import {campaignPortals} from '../data/siteConfig.js';
export const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const officialOrigin=url=>{const u=new URL(url);if(u.hostname==='www.gov.br'&&u.pathname.startsWith('/inca/'))return 'inca';if(u.hostname==='www.gov.br')return 'ms';if(u.hostname==='www.sbd.org.br')return 'sbd';return 'other'};
export const originLabels={ms:'Ministério da Saúde',inca:'INCA',sbd:'Sociedade Brasileira de Dermatologia',independent:'Portal independente',other:'Outra referência'};
export const typeLabels={material:'Material oficial',reference:'Referência oficial',faq:'Pergunta educativa',portal:'Portal de campanha'};
export function buildLibrary({theme,materials,faq,sources,guides}){
 const visible=t=>theme==='both'||theme===t||t==='both';
 const entries=[];
 for(const m of materials.filter(m=>visible(m.theme)))entries.push({title:m.title,description:m.description,url:m.url,theme:m.theme,type:'material',origin:officialOrigin(m.url)});
 for(const q of faq.filter(q=>visible(q.theme))){const s=sources[q.source];if(s)entries.push({title:q.question,description:q.answer,url:s.url,theme:q.theme,type:'faq',origin:officialOrigin(s.url)})}
 const known=new Set(entries.filter(e=>e.type==='material').map(e=>e.url));
 for(const [key,g] of Object.entries(guides).filter(([key])=>visible(key)))for(const item of g.items){const s=sources[item.source];if(!s||known.has(s.url))continue;known.add(s.url);entries.push({title:s.name,description:'Referência utilizada no conteúdo educativo: '+item.title+'.',url:s.url,theme:key,type:'reference',origin:officialOrigin(s.url)})}
 for(const p of campaignPortals.filter(p=>p.url.startsWith('https://')))entries.push({title:p.title,description:p.description,url:p.url,theme:'both',type:'portal',origin:'independent'});
 return entries;
}
export function filterLibraryEntries(entries,{query='',type='all',origin='all'}={}){const words=normalize(query).split(/\s+/).filter(Boolean);return entries.filter(e=>(type==='all'||e.type===type)&&(origin==='all'||e.origin===origin)&&words.every(w=>normalize([e.title,e.description,originLabels[e.origin],typeLabels[e.type]].join(' ')).includes(w)))}
export function formatReferences(entries){const seen=new Set();const lines=['SAÚDE 365 — Referências selecionadas','Lista educativa. A seleção não equivale a recomendação individual de saúde.','Portais independentes possuem suas próprias regras de privacidade.',''];for(const e of entries){if(seen.has(e.url))continue;seen.add(e.url);lines.push(e.title+' — '+originLabels[e.origin],e.url,'')}return lines.join('\r\n')}
