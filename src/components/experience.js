// Recursos de divulgação, panorama e instalação. Nenhuma coleta de dados.
const $=id=>document.getElementById(id);
export function renderInfographic(theme,stats,sources){
 const skin=stats.filter(s=>s.theme==='orange');
 const htmlSkin='<article class="chart-card"><div class="resource-kicker">Estimativa anual · 2026–2028</div><h3>Câncer de pele no Brasil</h3><p>Comparação entre os dois tipos de câncer de pele estimados pelo INCA, na mesma unidade e período.</p>'+skin.map(s=>{const n=Number(s.value.replace(/\D/g,''));const max=Math.max(...skin.map(v=>Number(v.value.replace(/\D/g,''))));return '<div class="chart-row"><span>'+s.title+'</span><strong>'+s.value+'</strong><div class="chart-track" aria-hidden="true"><i style="--bar:'+100*n/max+'%"></i></div></div>'}).join('')+'<details><summary>Como interpretar?</summary><p>Os comprimentos das barras são proporcionais ao maior valor. As estimativas não correspondem a diagnósticos registrados.</p></details><a href="'+sources.inca.url+'" target="_blank" rel="noopener noreferrer">Fonte: INCA ↗</a></article>';
 const aids=stats.find(s=>s.id==='aids'),mort=stats.find(s=>s.id==='mortality');
 const htmlRed='<article class="chart-card"><div class="resource-kicker">Brasil · 2024</div><h3>HIV e Aids: entenda os indicadores</h3><div class="fact-pair"><div><strong>'+aids.value+'</strong><p>'+aids.title+'</p></div><div><strong>'+mort.value+'</strong><p>Variação de óbitos entre 2023 e 2024</p></div></div><div class="history-chart"><h4>Óbitos por Aids · índice relativo</h4><p>Base 2023 = 100. Índice aproximado em 2024 = 87, calculado a partir da redução publicada de 13%. Não representa número absoluto de óbitos.</p><div class="chart-row"><span>2023 (base)</span><strong>100</strong><div class="chart-track" aria-hidden="true"><i style="--bar:100%"></i></div></div><div class="chart-row"><span>2024 (aproximado)</span><strong>87</strong><div class="chart-track" aria-hidden="true"><i style="--bar:87%"></i></div></div></div><details><summary>O que significa a redução?</summary><p>'+mort.description+' A porcentagem e o número de casos são indicadores diferentes e não devem ser comparados como barras da mesma escala.</p></details><a href="'+sources.hiv.url+'" target="_blank" rel="noopener noreferrer">Fonte: Boletim HIV/Aids ↗</a> · <a href="'+sources.mortality.url+'" target="_blank" rel="noopener noreferrer">Mortalidade ↗</a></article>';
 $('infographic').innerHTML=(theme!=='orange'?htmlRed:'')+(theme!=='red'?htmlSkin:'');
}
export function renderMedia(base){
 if($('campaign-media').children.length)return;
 const items=[['ambos','Duas campanhas. Um propósito.','divulgacao-ambos.svg'],['vermelho','Dezembro Vermelho','divulgacao-vermelho.svg'],['laranja','Dezembro Laranja','divulgacao-laranja.svg']];
 $('campaign-media').innerHTML=items.map(([slug,title,file])=>'<article class="media-card"><button type="button" class="media-open" data-media="'+base+'images/'+file+'" data-title="'+title+'" aria-label="Ampliar arte: '+title+'"><img src="'+base+'images/'+file+'" alt="Arte educativa: '+title+'" width="1080" height="1080" loading="lazy"></button><div><h3>'+title+'</h3><a href="'+base+'images/'+file+'" download="campanha-'+slug+'.svg">Baixar arte (SVG)</a></div></article>').join('');
}
export function setupBanner(){
 const ribbon=document.querySelector('.campaign-ribbon');if(ribbon&&'IntersectionObserver' in window){ribbon.classList.add('ribbon-offscreen');new IntersectionObserver(entries=>{for(const e of entries)ribbon.classList.toggle('ribbon-offscreen',!e.isIntersecting)},{rootMargin:'120px 0px'}).observe(ribbon)}
 const hero=document.querySelector('.hero'),motion=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(pointer:fine)');
 function reset(){hero.style.setProperty('--hero-x','0px');hero.style.setProperty('--hero-y','0px')}
 hero.addEventListener('pointermove',e=>{if(motion.matches||!fine.matches)return;const r=hero.getBoundingClientRect();hero.style.setProperty('--hero-x',((e.clientX-r.left)/r.width-.5)*8+'px');hero.style.setProperty('--hero-y',((e.clientY-r.top)/r.height-.5)*6+'px')},{passive:true});
 hero.addEventListener('pointerleave',reset);motion.addEventListener?.('change',reset);
}
export function setupApp(base,dev){
 const btn=$('install-app'),status=$('app-status'),offline=$('offline-status');
 let prompt=null;
 const online=()=>{offline.textContent=navigator.onLine?'':'Sem conexão. Referências externas exigem internet.'};
 online();window.addEventListener('online',online);window.addEventListener('offline',online);
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){status.textContent='Você está usando o portal como aplicativo.';}
 else if(/iPhone|iPad|iPod/.test(navigator.userAgent)){status.textContent='No Safari, toque em Compartilhar e em Adicionar à Tela de Início.';}
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;btn.hidden=false;status.textContent='Instale o portal para acesso rápido.'});
 btn.addEventListener('click',async()=>{if(!prompt)return;const p=prompt;prompt=null;btn.hidden=true;try{await p.prompt();const choice=await p.userChoice;status.textContent=choice.outcome==='accepted'?'Instalação solicitada.':'Instalação cancelada. Você pode usar o menu do navegador.'}catch{status.textContent='Use o menu do navegador para instalar.'}});
 window.addEventListener('appinstalled',()=>{btn.hidden=true;status.textContent='Aplicativo instalado.'});
 if(!dev&&'serviceWorker' in navigator&&window.isSecureContext){
  const updateStatus=$('update-status'),reload=$('reload-app');let hadController=Boolean(navigator.serviceWorker.controller);let newVersion=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!newVersion){newVersion=true;updateStatus.textContent='Uma nova versão está disponível. Atualize quando terminar a leitura.';reload.hidden=false}hadController=true});reload.onclick=()=>location.reload();
  const register=()=>navigator.serviceWorker.register(base+'sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{if(navigator.onLine)offline.textContent='Conteúdo educativo disponível offline neste dispositivo.'}).catch(()=>{if(navigator.onLine)offline.textContent='Modo offline indisponível neste navegador.'});
  if(document.readyState==='complete')register();else window.addEventListener('load',register,{once:true});
 }
}
