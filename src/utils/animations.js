// Contadores decorativos preservam a informação final para leitores de tela.
export function animateNumbers(nodes,reduced=false){
 if(reduced||!('requestAnimationFrame' in window))return;
 for(const el of nodes){
  const final=el.textContent, negative=final.startsWith('−'),pct=final.endsWith('%'),value=Number(final.replace(/[^0-9]/g,''));if(!Number.isFinite(value)||!value)continue;
  el.setAttribute('aria-label',final);const start=performance.now();const frame=now=>{if(!el.isConnected)return;const t=Math.min(1,(now-start)/650);const n=Math.round(value*(1-Math.pow(1-t,3)));el.textContent=t===1?final:(negative?'−':'')+n.toLocaleString('pt-BR')+(pct?'%':'');if(t<1)requestAnimationFrame(frame)};requestAnimationFrame(frame);
 }
}
