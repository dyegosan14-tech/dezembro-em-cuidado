import { site } from '../data/siteConfig.js';
// Interações de conteúdo e acessibilidade, sem envio de dados pessoais.
const $=id=>document.getElementById(id);
const store=(key,value)=>{try{localStorage.setItem(key,String(value))}catch{}};
const read=(key,fallback)=>{try{return localStorage.getItem(key)??fallback}catch{return fallback}};
const ext=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
export function renderExtras({theme,faq,materials,quickCare,sources,icon,visible}){
 $('faq-list').innerHTML=faq.filter(visible).map(q=>'<details class="faq-item"><summary>'+q.question+'</summary><p>'+q.answer+'</p>'+ext(sources[q.source].url,'Consultar fonte')+'</details>').join('');
 $('materials-list').innerHTML=materials.filter(visible).map(m=>'<article class="resource-card '+m.theme+'"><span class="resource-kicker">Material educativo</span><h3>'+m.title+'</h3><p>'+m.description+'</p>'+ext(m.url,'Acessar material oficial')+'</article>').join('');
 filterFaq();updateShare(theme);
 // Urgent PEP is always reachable, even if orange is selected.
 $('quick-care').innerHTML=quickCare.filter(q=>visible(q)||q.title==='Preciso de PEP').map(q=>'<article class="resource-card '+q.theme+'"><span class="resource-icon">'+icon(q.icon)+'</span><h3>'+q.title+'</h3><p>'+q.description+'</p>'+ext(q.url,'Consultar atendimento e orientação')+'</article>').join('');
}
export function renderCarousel(theme,modes){
 const keys=Object.keys(modes),index=keys.indexOf(theme),prev=keys[(index+keys.length-1)%keys.length],next=keys[(index+1)%keys.length];
 $('carousel-controls').innerHTML='<button type="button" data-theme-choice="'+prev+'" aria-label="Campanha anterior: '+modes[prev].label+'">←</button>'+keys.map(k=>'<button class="slide-dot" type="button" data-theme-choice="'+k+'" aria-label="'+modes[k].label+'" aria-pressed="'+(theme===k)+'"></button>').join('')+'<button type="button" data-theme-choice="'+next+'" aria-label="Próxima campanha: '+modes[next].label+'">→</button>';
}
export function renderQuizResult(list,answers,sources){
 const el=$('quiz-result');const complete=list.every(q=>answers.has(q.id));el.hidden=!complete;if(!complete){el.innerHTML='';return}
 const wrong=list.filter(q=>answers.get(q.id)!==q.answer);
 el.innerHTML='<h3>Quiz concluído: '+(list.length-wrong.length)+' de '+list.length+' acertos.</h3><p>'+(wrong.length?'Revise os temas abaixo e continue aprendendo.':'Você acertou todas as questões! Compartilhe o que aprendeu.')+'</p>'+wrong.map(q=>'<details><summary>'+q.claim+'</summary><p>'+q.explanation+'</p>'+ext(sources[q.source].url,'Rever referência')+'</details>').join('');
}
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function filterFaq(){
 const query=normalize($('faq-search').value);
 const cards=[...$('faq-list').querySelectorAll('details')];
 let count=0;
 for(const card of cards){const text=normalize(card.textContent);const match=query.split(/\s+/).every(word=>text.includes(word));card.hidden=!match;if(match)count++;}
 $('faq-count').textContent=count+' de '+cards.length+' dúvidas';
 $('faq-empty').hidden=count!==0;
 $('faq-clear').disabled=!query;
}
const shareBase=site.primary;
const shareTitles={both:'Dezembro em cuidado — prevenção e acolhimento',red:'Dezembro Vermelho — prevenção e acolhimento',orange:'Dezembro Laranja — proteção da pele'};
const shareSlugs={both:'ambos',red:'vermelho',orange:'laranja'};
let shareTheme='both';
function shareDetails(){const url=new URL(shareBase);url.searchParams.set('campanha',shareSlugs[shareTheme]);return {url:url.href,title:shareTitles[shareTheme]}}
function updateShare(theme){shareTheme=theme;const {url,title}=shareDetails();$('share-whatsapp').href='https://wa.me/?text='+encodeURIComponent(title+' '+url);$('share-status').textContent='';}
export function setupExtras(){
 $('faq-search').addEventListener('input',filterFaq);
 $('faq-clear').addEventListener('click',()=>{$('faq-search').value='';filterFaq();$('faq-search').focus()});
 $('share-link').addEventListener('click',async()=>{
  const {url,title}=shareDetails();
  if(navigator.share){try{await navigator.share({title,text:'Informação, prevenção e respeito.',url});$('share-status').textContent='Compartilhamento concluído.';return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);$('share-status').textContent='Link copiado.'}catch{$('share-status').textContent='Copie o endereço: '+url}
 });
 let size=Number(read('dec-font',100));if(![100,110,120,130].includes(size))size=100;
 let contrast=read('dec-contrast','false')==='true',dark=read('dec-dark','false')==='true',ribbonPaused=read('dec-ribbon-paused','false')==='true';
 const ribbonMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 function apply(persist=false){
  document.documentElement.style.fontSize=size+'%';document.documentElement.dataset.contrast=String(contrast);document.documentElement.dataset.dark=String(dark);
  $('contrast-toggle').setAttribute('aria-pressed',String(contrast));$('dark-toggle').setAttribute('aria-pressed',String(dark));
  document.documentElement.dataset.ribbonPaused=String(ribbonPaused);
  $('ribbon-toggle').disabled=ribbonMotion.matches;
  $('ribbon-toggle').setAttribute('aria-pressed',String(ribbonPaused||ribbonMotion.matches));
  $('ribbon-toggle').textContent=ribbonMotion.matches?'Ondas e logo sem movimento (sistema)':'Pausar ondas e logo';
  if(persist===true)store('dec-ribbon-paused',ribbonPaused);
  $('font-down').disabled=size===100;$('font-up').disabled=size===130;
  $('access-status').textContent='Fonte '+size+'% · '+(contrast?'Alto contraste ativo':'Contraste padrão')+' · '+(dark?'Modo escuro ativo':'Modo claro')+' · '+(ribbonPaused||ribbonMotion.matches?'Ondas e logo pausados':'Ondas e logo animados');if(persist===true){store('dec-font',size);store('dec-contrast',contrast);store('dec-dark',dark)}
 }
 $('font-down').onclick=()=>{size=Math.max(100,size-10);apply(true)};$('font-up').onclick=()=>{size=Math.min(130,size+10);apply(true)};
 $('contrast-toggle').onclick=()=>{contrast=!contrast;apply(true)};$('dark-toggle').onclick=()=>{dark=!dark;apply(true)};
 $('ribbon-toggle').onclick=()=>{ribbonPaused=!ribbonPaused;apply(true)};
 ribbonMotion.addEventListener?.('change',apply);
 $('access-reset').onclick=()=>{size=100;contrast=false;dark=false;ribbonPaused=false;apply(true)};apply();
}
