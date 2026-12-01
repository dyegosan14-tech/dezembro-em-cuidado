// Animação apenas em troca voluntária de tema; formatação e quadro compartilhados.
const format=new Intl.NumberFormat('pt-BR');
let generation=0;
export function animateNumbers(nodes,reduced=false){
 const current=++generation;if(reduced||!('requestAnimationFrame' in window))return;
 const items=[...nodes].map(el=>{const final=el.textContent,negative=final.startsWith('−'),pct=final.endsWith('%'),value=Number(final.replace(/[^0-9]/g,''));return {el,final,negative,pct,value}}).filter(x=>Number.isFinite(x.value)&&x.value>0);
 if(!items.length)return;for(const {el,final} of items)el.setAttribute('aria-label',final);
 const start=performance.now();function frame(now){if(current!==generation)return;const t=Math.min(1,(now-start)/400);for(const {el,final,negative,pct,value} of items){if(!el.isConnected)continue;el.textContent=t===1?final:(negative?'−':'')+format.format(Math.round(value*(1-Math.pow(1-t,3))))+(pct?'%':'')}if(t<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)
}
