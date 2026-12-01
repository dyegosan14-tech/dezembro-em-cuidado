import { sources, modes, stats, guides, abcde, questions, help, faq, materials, quickCare } from './data/campaignData.js';
import { icon } from './utils/icons.js';
import { renderExtras, renderCarousel, renderQuizResult, setupExtras } from './components/extras.js';
import { animateNumbers } from './utils/animations.js';
import { setupNavigation } from './utils/navigation.js';
import { setupSearch } from './components/search.js';
import { setupKnowledge, renderKnowledge, setupGallery } from './components/knowledge.js';
import { renderInfographic, renderMedia, setupApp, setupBanner } from './components/experience.js';

// Ícones lineares locais, sem dependências de rede para a interface.
const $=id=>document.getElementById(id);
const link=(id,label='Fonte')=>`<a class="source-link" href="${sources[id].url}" target="_blank" rel="noopener noreferrer">${label} ${icon('arrow-up-right')}</a>`;
let theme='both'; try{const saved=localStorage.getItem('dec-theme');if(Object.hasOwn(modes,saved))theme=saved;}catch{}
const requestedTheme=new URLSearchParams(location.search).get('campanha');
const themeFromLink={ambos:'both',vermelho:'red',laranja:'orange'};
if(Object.hasOwn(themeFromLink,requestedTheme))theme=themeFromLink[requestedTheme];
const answers=new Map();
const visible=item=>theme==='both'||item.theme===theme||item.theme==='both';
const colors={red:'Vermelho',orange:'Laranja'};
const tag=t=>`<span class="campaign-tag ${t}"><i class="dot ${t}"></i>${colors[t]}</span>`;
const assetBase=import.meta.env ? import.meta.env.BASE_URL : new URL(/* @vite-ignore */ '../',import.meta.url).href;
const campaignImages={both:'campanha.webp',red:'dezembro-vermelho.svg',orange:'dezembro-laranja.svg'};
const photoAlts={both:'Duas pessoas sorrindo, uma com roupa vermelha e outra com chapéu e roupa laranja.',red:'Ilustração editorial de um laço vermelho, símbolo de solidariedade e prevenção do HIV.',orange:'Ilustração editorial de um chapéu, protetor solar e sol, símbolos da proteção da pele.'};
const photoLabels={both:'Duas campanhas. Um só cuidado.',red:'Prevenção, respeito e acolhimento.',orange:'Proteja sua pele todos os dias.'};
const artwork=()=>`<div class="photo-frame"><img src="${assetBase}images/${campaignImages[theme]}" width="487" height="356" alt="${photoAlts[theme]}" fetchpriority="high" decoding="async"><span class="photo-index" aria-hidden="true">DEZ / 26</span><span class="photo-symbol" aria-hidden="true">${theme==='orange'?icon('sun'):theme==='red'?icon('heart-handshake'):icon('shield-check')}</span></div><figcaption><span class="photo-label"><i class="dot ${theme==='orange'?'orange':'red'}"></i>${photoLabels[theme]}</span><span class="photo-credit">Imagem ilustrativa</span></figcaption>`;
function renderSwitches(){document.querySelectorAll('.theme-switch').forEach(el=>{el.innerHTML=Object.entries(modes).map(([id,m])=>`<button type="button" data-theme-choice="${id}" aria-pressed="${theme===id}"><span class="swatch ${id}"></span>${m.label}</button>`).join('');});}
function renderHero(){const m=modes[theme],copy=$('hero-copy'),art=$('hero-art');if(copy.dataset.renderedTheme!==theme){copy.dataset.renderedTheme=theme;copy.innerHTML=`<div class="hero-tag">${m.tag}</div><h1>${m.title}</h1><p class="hero-description">${m.description}</p>`;}if(art.dataset.renderedTheme!==theme){art.dataset.renderedTheme=theme;art.innerHTML=artwork();}$('hero-stats').innerHTML=m.stats.map(id=>{const s=stats.find(v=>v.id===id);return `<div class="hero-stat ${s.theme}"><div><strong>${s.value}</strong><p>${s.title}</p><small>${s.period}</small></div>${link(s.source,'Fonte')}</div>`;}).join('');}
function renderStats(){$('stats').innerHTML=stats.filter(visible).map(s=>`<article class="stat-card ${s.theme}"><div class="stat-top">${tag(s.theme)}<span class="stat-icon">${icon(s.icon)}</span></div><strong>${s.value}</strong><h3>${s.title}</h3><p>${s.description}</p><div class="stat-bottom"><small>${s.period}</small>${link(s.source)}</div></article>`).join('');}
const shapes={a:'<path d="M27 13C44 4 56 19 47 33 42 43 24 48 16 34 8 25 14 17 27 13Z"/><path d="M32 6v46" stroke="#9a3412" stroke-dasharray="3 3" fill="none"/>',b:'<path d="m32 8 9 8 12 3-5 9 5 12-13 2-8 9-8-9-12 1 4-14-7-9 14-2Z"/>',c:'<path d="M13 26Q11 10 33 9T52 30 35 49 13 26Z"/><path fill="#c9855e" d="M17 22Q25 8 36 16T34 35 17 22Z"/><circle cx="38" cy="34" r="8" fill="#362019"/>',d:'<circle cx="32" cy="26" r="17"/><path d="M12 50h40m-40-5v10m40-10v10m-30-7v4m10-4v4m10-4v4" fill="none" stroke="#9a3412"/>',e:'<circle cx="13" cy="31" r="7"/><path d="M23 31h9m-4-4 4 4-4 4" fill="none" stroke="#9a3412"/><path d="M43 16q18-5 17 15T43 47 35 30 43 16Z"/>'};
function renderGuides(){$('guides').innerHTML=Object.entries(guides).filter(([t])=>visible({theme:t})).map(([t,g])=>`<article class="guide ${t}"><div class="guide-intro">${tag(t)}<h3>${g.title}</h3><p>${g.intro}</p></div><div class="guide-grid">${g.items.map(i=>`<div class="guide-item"><span class="guide-icon">${icon(i.icon)}</span><h4>${i.title}</h4><p>${i.text}</p>${link(i.source,'Saiba mais')}</div>`).join('')}</div>${t==='orange'?`<div class="abcde"><div class="abcde-head"><div><h4>Regra do ABCDE</h4><p>Observe mudanças na pele. Estes desenhos são esquemáticos, não diagnósticos.</p></div>${link('melanoma','Guia do INCA')}</div><div class="abcde-grid">${abcde.map(a=>`<details class="abcde-item"><summary><svg viewBox="0 0 64 60" aria-hidden="true" fill="#75452e">${shapes[a.shape]}</svg><h5><b>${a.letter}</b> ${a.title}</h5></summary><p>${a.text}</p></details>`).join('')}</div><p class="abcde-note">Não espere reunir todos os sinais para procurar atendimento. A avaliação deve ser feita por profissional de saúde.</p></div>`:''}</article>`).join('');}
function renderQuiz(){const qlist=questions.filter(visible);$('quiz').innerHTML=qlist.map((q,i)=>`<article class="quiz-card ${q.theme}" id="question-${q.id}"><div class="quiz-top">${tag(q.theme)}<small>${String(i+1).padStart(2,'0')} / ${String(qlist.length).padStart(2,'0')}</small></div><h3>${q.claim}</h3><div class="quiz-choices" role="group" aria-label="Respostas da questão ${i+1}">${[false,true].map(a=>`<button type="button" data-question="${q.id}" data-answer="${a}" aria-expanded="false" aria-controls="feedback-${q.id}" aria-pressed="false">${a?'Fato':'Mito'}</button>`).join('')}</div><div id="feedback-${q.id}" class="feedback" role="status" hidden></div></article>`).join('');qlist.forEach(q=>{if(answers.has(q.id))showAnswer(q);});updateScore();}
function showAnswer(q){const selected=answers.get(q.id), card=$(`question-${q.id}`), f=$(`feedback-${q.id}`);if(!card||!answers.has(q.id))return;const correct=selected===q.answer;card.querySelectorAll('[data-answer]').forEach(b=>{const val=b.dataset.answer==='true';b.setAttribute('aria-pressed',String(val===selected));b.setAttribute('aria-expanded','true');b.classList.toggle('correct',val===q.answer);b.classList.toggle('incorrect',val===selected&&!correct);b.setAttribute('aria-disabled','true');});f.hidden=false;f.className=`feedback ${correct?'success':'error'}`;f.innerHTML=`<strong>${icon(correct?'check':'x')} ${correct?'Você acertou!':`A resposta correta é ${q.answer?'Fato':'Mito'}.`}</strong><p>${q.explanation}</p>${link(q.source,'Ver referência')}`;}
function updateScore(){const list=questions.filter(visible),done=list.filter(q=>answers.has(q.id)),right=done.filter(q=>answers.get(q.id)===q.answer);$('quiz-score').innerHTML=`<strong>${done.length} de ${list.length}</strong> respondidas <span class="score-dot">·</span> ${right.length} ${right.length===1?'acerto':'acertos'} <span class="progress" role="progressbar" aria-label="Progresso do quiz" aria-valuemin="0" aria-valuemax="${list.length}" aria-valuenow="${done.length}"><i style="width:${100*done.length/list.length}%"></i></span>`;renderQuizResult(list,answers,sources); }
function renderHelp(){$('help-links').innerHTML=help.filter(visible).map(h=>`<article><span class="help-icon">${icon(h.icon)}</span><div><h3>${h.title}</h3><p>${h.text}</p><a href="${h.url}" target="_blank" rel="noopener noreferrer">${h.link} ${icon('arrow-up-right')}</a></div></article>`).join('');}
function refreshIcons(){} // SVG locais: nenhuma dependência de CDN.
function render(interactive=false){document.documentElement.dataset.theme=theme;renderSwitches();renderHero();renderStats();renderGuides();renderQuiz();renderHelp();renderInfographic(theme,stats,sources);renderMedia(assetBase);renderKnowledge({theme,materials,guides,faq,sources});renderExtras({theme,faq,materials,quickCare,sources,icon,visible});renderCarousel(theme,modes);refreshIcons();if(interactive){animateTheme();animateNumbers(document.querySelectorAll('.hero-stat strong,.stat-card strong'),reduceMotion.matches)}observeReveals();}
document.addEventListener('click',e=>{const t=e.target.closest('[data-theme-choice]');if(t){const group=t.parentElement, next=t.dataset.themeChoice;if(next!==theme){theme=next;try{localStorage.setItem('dec-theme',theme);}catch{}render(true);group.querySelector(`[data-theme-choice="${theme}"]`)?.focus();$('theme-status').textContent=`Campanha ${modes[theme].label} selecionada`;}return;}const b=e.target.closest('[data-question]');if(b&&!answers.has(b.dataset.question)){const q=questions.find(x=>x.id===b.dataset.question);answers.set(q.id,b.dataset.answer==='true');showAnswer(q);updateScore();refreshIcons();}});
$('reset-quiz').addEventListener('click',()=>{questions.filter(visible).forEach(q=>answers.delete(q.id));renderQuiz();refreshIcons();});
$('menu-toggle').addEventListener('click',()=>{const b=$('menu-toggle');const open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));$('nav').classList.toggle('open',!open);});$('nav').addEventListener('click',e=>{if(e.target.closest('a')){$('menu-toggle').setAttribute('aria-expanded','false');$('nav').classList.remove('open');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&$('nav').classList.contains('open')){$('nav').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').focus();}});
// Move keyboard focus to meaningful in-page targets without trapping Tab.
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.getAttribute('href')==='#')return;const id=a.getAttribute('href').slice(1),target=$(id);if(!target)return;if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');target.focus({preventScroll:true});});
 // Motion: one-shot animations, with reduced-motion preference and progressive enhancement.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver;
function animateTheme(){
  if(reduceMotion.matches)return;
  const targets=[$('hero-copy'),$('hero-art'),$('hero-stats')];for(const el of targets)el.classList.remove('theme-enter');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{for(const el of targets)el.classList.add('theme-enter')}));
}
function observeReveals(){
  revealObserver?.disconnect();
  document.querySelectorAll('.reveal-pending').forEach(el=>el.classList.remove('reveal-pending'));
  if(reduceMotion.matches||!('IntersectionObserver' in window))return;
  revealObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){if(entry.isIntersecting){if(entry.target.classList.contains('reveal-pending')){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-in')}revealObserver.unobserve(entry.target)}else if(entry.boundingClientRect.top>window.innerHeight){entry.target.classList.add('reveal-pending')}}
  },{threshold:0.05});
  document.querySelectorAll('.section-head,.stat-card,.guide,.quiz-card,.help-title,.help-links article').forEach(el=>revealObserver.observe(el));
}
reduceMotion.addEventListener?.('change',observeReveals);
const backTop=$('back-top');
function updateBackTop(){backTop.hidden=window.scrollY<500;}
window.addEventListener('scroll',updateBackTop,{passive:true});updateBackTop();
backTop.addEventListener('click',()=>{window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});document.querySelector('.header .brand').focus({preventScroll:true});});
setupExtras();
setupNavigation();
setupKnowledge();setupGallery();
setupSearch({guides,faq,materials,sources});
setupBanner();
setupApp(assetBase,Boolean(import.meta.env?.DEV));
$('sources').innerHTML=Object.values(sources).map(s=>`<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name} ${icon('arrow-up-right')}</a>`).join('');document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));render();


