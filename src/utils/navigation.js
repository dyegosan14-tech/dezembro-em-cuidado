// Indicador visual de leitura e navegação contextual, sem rastreamento.
export function setupNavigation(){
 const bar=document.getElementById('reading-progress'),header=document.querySelector('.header');
 const links=[...document.querySelectorAll('#nav a[href^="#"]')];
 const sections=links.map(link=>({link,section:document.getElementById(link.hash.slice(1))})).filter(x=>x.section);
 let pending=false,active=null;
 function update(){
  pending=false;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const ratio=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
  bar.style.transform='scaleX('+ratio+')';
  const offset=header.getBoundingClientRect().height+40;
  let current=null;
  for(const item of sections){if(item.section.getBoundingClientRect().top<=offset)current=item.link;}
  if(max>0&&window.scrollY>=max-2)current=sections.at(-1)?.link||current;
  if(current!==active){for(const link of links){if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}active=current;}
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);
 schedule();
}
