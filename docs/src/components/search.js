// Busca exclusivamente local; nenhum termo em URL, logs, cookies ou armazenamento.
import {campaignPortals} from '../data/siteConfig.js';
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function setupSearch({guides,faq,materials,sources}){
 const $=id=>document.getElementById(id),dialog=$('global-search'),query=$('global-query'),results=$('global-results'),trigger=$('open-search');
 const index=[
 {title:'Rede Saúde 365',text:'Plataforma educativa, agenda anual, biblioteca, divulgação e privacidade',theme:'general',target:'#saude365'},
 {title:'Panorama em números',text:'Indicadores de HIV, Aids, melanoma e câncer de pele',theme:'general',target:'#panorama'},
 {title:'Mitos e fatos',text:'Quiz de prevenção',theme:'general',target:'#mitos'},
 {title:'Central de Conhecimento',text:'Trilhas, biblioteca, desafio educativo',theme:'general',target:'#conhecimento'},
 {title:'Calendário Saúde 365',text:'Campanhas e datas de janeiro a dezembro',theme:'general',target:'#calendario'},
 {title:'Informação que circula',text:'Artes, galeria, QR Code, PNG, SVG e impressão',theme:'general',target:'#divulgacao'},
 {title:'Onde buscar ajuda',text:'SUS, UBS, testagem, serviços e atendimento',theme:'general',target:'#atendimento'},
 {title:'Privacidade e LGPD',text:'Política de cookies, direitos do titular, preferências e dados',theme:'general',target:'./privacy/index.html'},
 {title:'Regra ABCDE',text:'Assimetria, bordas, cor, diâmetro e evolução',theme:'orange',target:'#prevencao'}
 ];
 for(const p of campaignPortals)index.push({title:p.title,text:p.description,theme:'general',target:p.url});
 for(const [theme,g] of Object.entries(guides))for(const item of g.items)index.push({title:item.title,text:item.text,theme,target:'#prevencao'});
 for(const q of faq)index.push({title:q.question,text:q.answer,theme:q.theme,target:'#faq'});
 for(const m of materials)index.push({title:m.title,text:m.description,theme:m.theme,target:'#conhecimento'});
 let filter='all',previousFocus=null,navigating=false;
 const buttonList=[...dialog.querySelectorAll('[data-search-filter]')];
 function render(){const terms=normalize(query.value).split(/\s+/).filter(Boolean);const items=index.filter(i=>(filter==='all'||i.theme===filter)&&terms.every(t=>normalize(i.title+' '+i.text).includes(t)));results.replaceChildren();$('global-count').textContent=items.length+' resultado(s)';for(const item of items){const a=document.createElement('a');a.href=item.target;if(item.target.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}a.className='search-result';const title=document.createElement('strong');title.textContent=item.title;const description=document.createElement('span');description.textContent=item.text;const tag=document.createElement('small');tag.textContent=item.theme==='red'?'Dezembro Vermelho':item.theme==='orange'?'Dezembro Laranja':'Portal';a.append(tag,title,description);a.addEventListener('click',e=>{if(!item.target.startsWith('#'))return;e.preventDefault();if(item.theme==='red'||item.theme==='orange'){const theme=document.documentElement.dataset.theme;if(theme!==item.theme&&theme!=='both')document.querySelector('.hero-switch [data-theme-choice="'+item.theme+'"]')?.click()}navigating=true;dialog.close();location.hash=item.target;const section=document.querySelector(item.target);if(section){section.setAttribute('tabindex','-1');section.focus({preventScroll:true});section.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}});results.append(a)}if(!items.length){const p=document.createElement('p');p.textContent='Nenhum conteúdo encontrado. Experimente outro termo ou selecione Todos.';results.append(p)}}
 function open(){if(dialog.open)return;previousFocus=document.activeElement;navigating=false;filter='all';buttonList.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.searchFilter==='all')));query.value='';render();dialog.showModal();query.focus()}
 trigger.addEventListener('click',open);$('close-search').onclick=()=>dialog.close();query.addEventListener('input',render);
 for(const b of buttonList)b.addEventListener('click',()=>{filter=b.dataset.searchFilter;buttonList.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});
 dialog.addEventListener('close',()=>{query.value='';results.replaceChildren();if(!navigating){const restore=previousFocus?.isConnected?previousFocus:trigger;restore.focus()}previousFocus=null;navigating=false});
 dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.close()}},true);
 dialog.addEventListener('cancel',e=>{e.preventDefault();dialog.close()});
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!e.altKey&&!e.shiftKey&&!document.querySelector('dialog[open]')){e.preventDefault();open()}});
}
