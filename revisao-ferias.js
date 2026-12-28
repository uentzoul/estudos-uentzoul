/* PsicoMoodle — Revisão. Meses expansíveis, um por vez.
   As linhas do tempo do 1º e do 2º semestre são públicas no Supabase (RLS).
   Seleção independente do semestre acadêmico ativo. */
(()=>{
'use strict';
if(window.PSICO_VACATION_REVIEW)return;
const TABLE='uentzoul_vacation_review_events';
const UPLOAD_TABLE='uentzoul_library_uploads';
const LIBRARY_BUCKET='uentzoul-library-files';
const SUBJECTS={
 profissao:['Psicologia como Profissão','#3c91a4','Profissão'],
 processos:['Processos Psicológicos Básicos','#6296d1','PPB'],
 direitos:['Psicologia e Direitos Humanos','#d78185','Direitos Humanos'],
 epistemologia:['Fundamentos Epistemológicos em Psicologia','#9e81cc','Epistemologia'],
 historia:['História da Psicologia','#d39e54','História'],
 sociocognitivas:['Teorias Sociocognitivas','#55a58d','Sociocognitivas'],
 desenvolvimento:['Psicologia do Desenvolvimento (Ciclo Vital)','#c078a8','Desenvolvimento'],
 // Segundo semestre: mesma identificação cromática usada nas disciplinas do site.
 tcc:['Teorias e Modelos Comportamentais e Cognitivos','#3963c7','TCC'],
 familia:['Psicologia da Família','#b46e3d','Família'],
 meta:['Metapsicologia e Epistemologia Psicanalítica','#8463b1','Metapsicologia'],
 grupos:['Psicologia dos Grupos','#2a967d','Grupos'],
 social:['Psicologia Social','#ac597f','Social'],
 avaliacao:['Fundamentos e Técnicas em Avaliação Psicológica','#27869e','Avaliação']
};
const MONTHS={1:[3,4,5,6],2:[8,9,10,11]};
const MONTH_NAME={3:'Março',4:'Abril',5:'Maio',6:'Junho',8:'Agosto',9:'Setembro',10:'Outubro',11:'Novembro'};
const MONTH_SHORT={3:'MAR',4:'ABR',5:'MAI',6:'JUN',8:'AGO',9:'SET',10:'OUT',11:'NOV'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const REVIEWS=[{id:1,title:'Primeiro semestre',period:'2026/1'},{id:2,title:'Segundo semestre',period:'2026/2'}];
let visible=false,semester=null,events=[],openedMonth=null,selectedEvent=null,loading=false,seq=0;
// Cache curto, somente em memória: os eventos são públicos; os arquivos são vinculados à sessão.
const EVENT_TTL=180000,MATERIAL_TTL=60000,eventCache=new Map(),eventPending=new Map();
let materialCache=null,materialPending=null,materialEpoch=0,overviewSeen=false,prefetchTimer=null,requestedPeriod=null;
const sessionKey=()=>String(window.uentzoulAIAuth?.user?.()?.id||'anonymous');
let uploadedFiles=[],fileIndex=new Map(),fileLoadError='';
let navObserver=null,mainObserver=null,monthSequence=0,zoomTimer=null,previewTarget=null,previewTimer=null,previewNode=null;
const nav=()=>document.getElementById('nav');
const main=()=>document.querySelector('.app > .main')||document.querySelector('main.main')||document.querySelector('.main');
const contestMode=()=>document.documentElement.classList.contains('pm-concurso-mode')||document.documentElement.classList.contains('pm-concurso-user')||document.getElementById('semesterCurrentLabel')?.textContent?.trim()==='Concursos';
const canView=(sem=semester)=>!contestMode()&&REVIEWS.some(review=>review.id===sem);
const client=()=>window.uentzoulAIAuth?.client?.();
function colorFor(subject){
 const meta=SUBJECTS[subject];if(!meta)return '#8791aa';
 const items=Array.from(document.querySelectorAll('#subjectNav [data-subject],#subjectNav [data-id],#subjectNav .sidebtn,[data-subject-color]'));
 const match=items.find(el=>el.dataset.subject===subject||el.dataset.id===subject||
  (el.textContent||'').trim().toLowerCase()===meta[0].toLowerCase());
 if(match){
  for(const target of [match,match.querySelector('[style]'),match.querySelector('.subject-icon'),match.querySelector('.subject-nav-icon')].filter(Boolean)){
   const direct=target.style?.getPropertyValue('--subject-accent')||
    target.style?.getPropertyValue('--accent')||target.dataset?.subjectColor;
   if(direct&&/^(#|rgb|hsl|color\()/i.test(direct.trim()))return direct.trim();
   // Também aproveita as cores definidas em CSS nos botões das disciplinas.
   const styles=getComputedStyle(target);
   const inherited=['--subject-accent','--subject-color','--course-accent','--course-color'];
   for(const prop of inherited){
    const computed=styles.getPropertyValue(prop).trim();
    if(computed&&/^(#|rgb|hsl|color\()/i.test(computed))return computed;
   }
  }
 }
 return meta[1];
}
const dateOf=e=>new Date(String(e.event_date||'').slice(0,10)+'T12:00:00');
const monthOf=e=>dateOf(e).getMonth()+1;
const dateLabel=e=>String(e.event_date||'').slice(8,10)+'/'+String(e.event_date||'').slice(5,7);
const plural=(n,single,multi)=>n===1?single:multi;
function navButton(){
 const el=nav();if(!el)return;
 // Compatibilidade: remove eventual aviso duplicado, preservando o botão
 // que agora já aparece no HTML antes de o JavaScript terminar de carregar.
 for(const item of el.querySelectorAll('.nav-upcoming')){
  if(item.querySelector('.nav-upcoming-name')?.textContent?.trim()==='Revisão')item.remove();
 }
 let button=document.getElementById('navVacationReview');
 if(!button){
  button=document.createElement('button');
  button.type='button';button.id='navVacationReview';button.className='sidebtn';
  button.setAttribute('aria-label','Revisão');
  button.innerHTML='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l4-4 4 3 6-9 2 2"/><path d="M3 21h18"/><circle cx="6" cy="7" r="2"/></svg><span class="nav-label"><span class="nav-label-full">Revisão</span><span class="nav-label-short">Revisão</span></span>';
  const before=el.querySelector('.nav-upcoming')||el.querySelector('[data-page="admin"]');
  if(before)el.insertBefore(button,before);else el.appendChild(button);
 }
 // O clique é gerenciado por delegação, inclusive se o botão for substituído.
 updateNavStatus();
}
function updateNavStatus(){
 const b=document.getElementById('navVacationReview');if(!b)return;
 // Revisões do primeiro e do segundo semestre liberadas também para visitantes.
 b.classList.remove('vr-pending','vr-disabled','disabled');
 // Limpa bloqueios antigos sem mover o botão ou alterar o layout.
 if(b.disabled)b.disabled=false;
 if(b.hasAttribute('aria-disabled'))b.removeAttribute('aria-disabled');
 if(b.hasAttribute('inert'))b.removeAttribute('inert');
 if(b.style.pointerEvents==='none')b.style.removeProperty('pointer-events');
 b.querySelector('.vr-soon')?.remove();
 b.title='Abrir Revisão';
 b.setAttribute('aria-label','Revisão');
}
function rootElement(){
 const container=main();if(!container)return null;
 let root=document.getElementById('vr-root');
 if(!root){root=document.createElement('section');root.id='vr-root';root.setAttribute('aria-label','Revisão');
  root.addEventListener('click',handleClick);root.addEventListener('pointerover',previewEnter);root.addEventListener('pointermove',previewMove);root.addEventListener('pointerout',previewLeave);root.addEventListener('focusin',previewFocus);root.addEventListener('focusout',previewBlur);}
 root.setAttribute('data-phone',String(!!window.PSICO_NOTEBOOK_IS_PHONE?.()));
 if(root.parentNode!==container)container.appendChild(root);
 return root;
}
function setActive(active){
 const container=main();if(!container)return;
 container.classList.toggle('vr-active',active);
 window.pmSyncParticipantsRoute?.();
 document.querySelector('#navVacationReview')?.classList.toggle('active',active);
 if(active){
  nav()?.querySelectorAll('[data-page].active').forEach(b=>b.classList.remove('active'));
 }else{
  document.querySelector('#navVacationReview')?.classList.remove('active');
 }
}
function deactivate(){
 bankOpen=false;
 hidePreview();cancelPrefetch();visible=false;semester=null;requestedPeriod=null;loading=false;seq++;cancelAxisZoom();setActive(false);
 openedMonth=null;selectedEvent=null;indexMaterials([]);fileLoadError='';
 document.getElementById('vr-root')?.remove();
}
function overviewHTML(){
 return '<section class="vr-overview"><header class="vr-overview-heading"><h1>Revisão</h1><p>Reveja a linha do tempo de cada semestre ou pratique com questões dos dois.</p></header>'+
 '<div class="vr-semester-grid">'+REVIEWS.map(review=>'<button type="button" class="vr-semester-card" data-vr-semester="'+review.id+'" aria-label="Revisão: '+esc(review.title)+' · '+esc(review.period)+'">'+
 '<span class="vr-semester-card-label"><strong>'+esc(review.title)+'</strong><span>'+esc(review.period)+'</span></span><span class="vr-semester-arrow" aria-hidden="true">→</span></button>').join('')+
 '<button type="button" class="vr-semester-card vr-bank-entry" data-vr-bank><span class="vr-semester-card-label"><strong>Banco de questões</strong><span>1º e 2º semestres</span></span><span class="vr-semester-arrow" aria-hidden="true">→</span></button></div></section>';
}
let bankOpen=false;
async function showBank(){
 if(!visible||contestMode())return;
 hidePreview();cancelPrefetch();cancelAxisZoom();
 const request=++seq;
 bankOpen=true;semester=null;requestedPeriod=null;loading=false;
 const root=rootElement();
 root.innerHTML='<section class="sm-reader bq" aria-label="Banco de questões"><button type="button" class="sm-back" data-vr-overview>← Voltar à revisão</button><div data-bank-body><p role="status">Preparando as questões…</p></div></section>';
 scrollTop();
 const host=root.querySelector('[data-bank-body]');
 try{
  const bankModule=window.PsicoQuestionBank;
  if(request!==seq||!bankOpen||!host.isConnected)return;
  await bankModule.mount(host,window.PsicoReviewData,SUBJECTS);
 }catch(error){
  if(request!==seq||!host.isConnected)return;
  console.warn('Banco de questões',error);
  host.innerHTML='<div class="sm-sheet" role="alert"><p>Não foi possível carregar o banco completo. Confira a conexão e tente novamente.</p><button type="button" class="sm-primary" data-vr-bank>Tentar de novo</button></div>';
 }
}
function backHTML(){
 return '<button type="button" class="vr-semester-back" data-vr-overview><span aria-hidden="true">←</span> Todos os semestres</button>';
}
function scrollTop(){try{window.scrollTo({top:0,behavior:'instant'});}catch(_){window.scrollTo(0,0);} }
function cancelPrefetch(){
 if(prefetchTimer!==null){window.clearTimeout?.(prefetchTimer);prefetchTimer=null;}
}
function fetchEvents(id,force=false){
 const cached=eventCache.get(id);
 if(!force&&cached&&Date.now()-cached.savedAt<EVENT_TTL)return Promise.resolve(cached.events);
 if(eventPending.has(id))return eventPending.get(id);
 const c=client();if(!c)return Promise.reject(new Error('A conexão ainda está sendo estabelecida. Tente novamente.'));
 const pending=Promise.resolve(c.from(TABLE).select('id,semester,subject,event_date,intensity,title,summary,importance,connection,material_names')
   .eq('semester',id).order('event_date',{ascending:true})).then(res=>{
    if(res.error)throw res.error;
    const rows=res.data||[];eventCache.set(id,{events:rows,savedAt:Date.now()});return rows;
   }).finally(()=>eventPending.delete(id));
 eventPending.set(id,pending);return pending;
}
function fetchMaterials(force=false){
 const key=sessionKey(),epoch=materialEpoch;
 if(!force&&materialCache?.key===key&&Date.now()-materialCache.savedAt<MATERIAL_TTL)return Promise.resolve(materialCache);
 if(materialPending?.key===key&&materialPending.epoch===epoch)return materialPending.promise;
 const c=client();if(!c)return Promise.resolve({rows:[],error:'Não foi possível consultar os arquivos do acervo agora.'});
 const promise=Promise.resolve(c.from(UPLOAD_TABLE).select('resource_key,filename,display_title,file_subject,storage_path,publish_at').order('resource_key'))
 .then(result=>{
   const data={key,rows:result.error?[]:result.data||[],error:result.error?'Não foi possível consultar os arquivos do acervo agora.':'',savedAt:Date.now()};
   if(epoch===materialEpoch&&sessionKey()===key&&!data.error)materialCache=data;
   return epoch===materialEpoch&&sessionKey()===key?data:{rows:[],error:''};
 }).catch(()=>({rows:[],error:'Não foi possível consultar os arquivos do acervo agora.'}))
 .finally(()=>{if(materialPending?.promise===promise)materialPending=null;});
 materialPending={key,epoch,promise};return promise;
}
function schedulePrefetch(){
 cancelPrefetch();
 if(!window.setTimeout||document.documentElement.classList.contains('pm-tour-running'))return;
 prefetchTimer=window.setTimeout(()=>{
  prefetchTimer=null;
  if(!visible||semester!==null||contestMode()||!client())return;
  for(const review of REVIEWS)void fetchEvents(review.id).catch(()=>{});
 },150);
}
function showOverview(){
 bankOpen=false;
 if(!visible||contestMode())return;
 hidePreview();seq++;cancelAxisZoom();semester=null;requestedPeriod=null;loading=false;events=[];openedMonth=null;selectedEvent=null;indexMaterials([]);fileLoadError='';
 render();scrollTop();schedulePrefetch();
}
async function selectReview(id){
 if(!visible||!canView(id))return;
 if(semester===id&&document.querySelector('#vr-root .vr-months'))return;
 if(requestedPeriod===id)return;
 hidePreview();cancelPrefetch();cancelAxisZoom();requestedPeriod=id;
 // Deixa a tela atual estável enquanto a requisição acontece; a troca é atômica.
 const pending=load(id);await pending;
}
function hero(){
 const review=REVIEWS.find(item=>item.id===semester);
 return '<header class="vr-axis-heading"><h1>Revisão</h1><p>'+esc(review?.title)+' <span>·</span> '+esc(review?.period)+'</p></header>';
}
function eventsInMonth(month){
 return events.filter(e=>monthOf(e)===month).sort((a,b)=>String(a.event_date).localeCompare(String(b.event_date))||String(a.subject).localeCompare(String(b.subject)));
}
// Prioriza os marcos essenciais já cadastrados; quando um mês não tem
// marcos essenciais, mostra até dois pontos representativos do percurso.
function anchorsFor(items){
 const important=items.filter(e=>e.intensity==='major');
 return important.length?important:items.length>1?[items[0],items[items.length-1]]:items;
}
function axisHelpText(){
 if(window.PSICO_NOTEBOOK_IS_PHONE?.())return openedMonth===null?'Toque em um mês para ver os conteúdos.':'Toque em um conteúdo para abrir a revisão.';
 const desktop=window.matchMedia?.('(hover: hover) and (pointer: fine)').matches??false;
 return openedMonth===null?(desktop?'Passe o mouse sobre os meses ou marcos para conhecer os conteúdos. Clique para ampliar.':'Toque em um mês ou marco para ampliar. Deslize para percorrer a linha do tempo.'):(desktop?'Passe o mouse sobre um tema para ver a prévia. Clique para abrir a revisão completa.':'Toque em um tema para abrir a revisão completa. Deslize para ver os demais.');
}
function anchorHTML(e,month,i){
 const label=dateLabel(e)+' · '+e.title;
 return '<button type="button" class="vr-axis-anchor" data-vr-expand="'+month+'" data-vr-preview-event="'+esc(e.id)+'" data-major="'+(e.intensity==='major')+'" style="--vr-color:'+esc(colorFor(e.subject))+';--vr-i:'+i+'" aria-label="'+esc('Expandir '+MONTH_NAME[month]+': '+label)+'"><span class="vr-axis-anchor-dot" aria-hidden="true"></span><time class="vr-axis-anchor-date" datetime="'+esc(String(e.event_date).slice(0,10))+'">'+dateLabel(e)+'</time><span class="vr-axis-anchor-caption"><small>'+esc(SUBJECTS[e.subject]?.[2]||e.subject)+'</small><strong>'+esc(e.title)+'</strong></span></button>';
}
function pointHTML(e,i){
 const label=dateLabel(e)+' · '+(SUBJECTS[e.subject]?.[0]||e.subject)+' · '+e.title;
 return '<button type="button" class="vr-axis-event" data-vr-event="'+esc(e.id)+'" data-vr-preview-event="'+esc(e.id)+'" data-major="'+(e.intensity==='major')+'" style="--vr-color:'+esc(colorFor(e.subject))+';--vr-i:'+i+'" aria-label="'+esc(label)+'" aria-expanded="false"><span class="vr-axis-dot" aria-hidden="true"></span><span class="vr-axis-event-label"><time datetime="'+esc(String(e.event_date).slice(0,10))+'">'+dateLabel(e)+'</time><small>'+esc(SUBJECTS[e.subject]?.[2]||e.subject)+'</small><strong>'+esc(e.title)+'</strong><span class="vr-axis-event-summary">'+esc(e.summary||'')+'</span></span></button>';
}
function monthsHTML(){
 const months=MONTHS[semester];
 return '<section class="vr-axis-shell"><div class="vr-axis-controls"><p id="vrAxisHelp">'+axisHelpText()+'</p><button type="button" class="vr-axis-reset" data-vr-reset hidden>← Visão geral</button></div>'+
 '<div class="vr-axis-scroll" aria-label="Linha do tempo por mês"><div class="vr-months vr-axis" aria-label="Linha do tempo do semestre">'+
 months.map((month,monthIndex)=>{
  const items=eventsInMonth(month),anchors=anchorsFor(items),on=openedMonth===month;
  return '<section class="vr-axis-segment'+(on?' is-expanded':'')+'" id="vr-panel-'+month+'" style="--vr-month-i:'+monthIndex+';--vr-compact:'+Math.max(190,anchors.length*54+40)+'px;--vr-count:'+Math.max(1,anchors.length)+';--vr-open:'+Math.max(385,items.length*145+44)+'px">'+
    '<button type="button" class="vr-axis-month" data-vr-month="'+month+'" aria-expanded="'+on+'" aria-controls="vr-points-'+month+'"><strong>'+MONTH_NAME[month]+'</strong><small>'+items.length+' '+plural(items.length,'conteúdo','conteúdos')+'</small></button>'+
    '<div class="vr-axis-boundary" aria-hidden="true"></div>'+
    '<div class="vr-axis-anchors"'+(on?' inert aria-hidden="true"':' aria-hidden="false"')+'>'+ (anchors.length?anchors.map((e,i)=>anchorHTML(e,month,i)).join(''):'<button type="button" class="vr-axis-anchor vr-axis-empty" data-vr-expand="'+month+'" aria-label="Expandir '+MONTH_NAME[month]+'"><span class="vr-axis-anchor-dot" aria-hidden="true"></span></button>')+'</div>'+
    '<div class="vr-axis-points" id="vr-points-'+month+'"'+(!on?' inert aria-hidden="true"':' aria-hidden="false"')+'>'+items.map(pointHTML).join('')+'</div>'+
    '</section>';
 }).join('')+
 '</div></div><div class="vr-axis-detail" id="vrAxisDetail" aria-live="polite">'+(selectedEvent?eventHTML(events.find(e=>String(e.id)===selectedEvent)):'')+'</div></section>';
}
function previewContent(target){
 const id=target.dataset.vrPreviewEvent;
 const event=id?events.find(e=>String(e.id)===String(id)):null;
 if(event){
  const meta=SUBJECTS[event.subject]||[event.subject,'#8791aa',event.subject];
  return '<div class="vr-tt-kicker"><span class="vr-tt-dot" style="--tt-color:'+esc(colorFor(event.subject))+'"></span>'+esc(meta[0])+'<time>'+dateLabel(event)+'</time></div>'+
   '<h3>'+esc(event.title)+'</h3><ul class="vr-tt-event-list">'+(event.summary?'<li>'+esc(event.summary)+'</li>':'')+(event.importance?'<li>'+esc(event.importance)+'</li>':'')+'</ul>'+
   '<p class="vr-tt-action">'+(target.hasAttribute('data-vr-expand')?'Clique para ampliar '+MONTH_NAME[monthOf(event)]:'Clique para abrir o conteúdo completo')+' <span aria-hidden="true">→</span></p>';
 }
 const month=Number(target.dataset.vrMonth??target.dataset.vrExpand);
 if(!MONTHS[semester]?.includes(month))return '';
 const items=eventsInMonth(month),groups=new Map();
 for(const e of items){if(!groups.has(e.subject))groups.set(e.subject,[]);groups.get(e.subject).push(e);}
 return '<div class="vr-tt-kicker">'+REVIEWS.find(r=>r.id===semester)?.period+' <time>'+items.length+' '+plural(items.length,'conteúdo','conteúdos')+'</time></div><h3>'+MONTH_NAME[month]+'</h3>'+
  (items.length?'<ul class="vr-tt-month-list">'+[...groups.entries()].map(([subject,topics])=>'<li><span class="vr-tt-dot" style="--tt-color:'+esc(colorFor(subject))+'"></span><div><strong>'+esc(SUBJECTS[subject]?.[0]||subject)+'</strong><span>'+topics.map(t=>esc(t.title)).join(' · ')+'</span></div></li>').join('')+'</ul>':'<p>Nenhum conteúdo cadastrado ainda.</p>')+
  '<p class="vr-tt-action">'+(openedMonth===month?'Clique para recolher o mês':'Clique para explorar os conteúdos')+' <span aria-hidden="true">→</span></p>';
}
function hidePreview(){
 if(previewTimer!==null){clearTimeout(previewTimer);previewTimer=null;}
 if(previewTarget?.getAttribute?.('aria-describedby')==='vrAxisTooltip')previewTarget.removeAttribute('aria-describedby');
 previewTarget=null;
 if(previewNode){previewNode.remove();previewNode=null;}
}
function placePreview(target,tip){
  const r=target.getBoundingClientRect(),box={width:tip.offsetWidth,height:tip.offsetHeight},vw=document.documentElement.clientWidth,vh=window.innerHeight,pad=12,gap=11;
  const cx=r.left+r.width/2,above=r.top-box.height-gap;
  const down=above<pad && r.bottom+box.height+gap<=vh-pad;
  const left=Math.min(Math.max(pad,cx-box.width/2),Math.max(pad,vw-box.width-pad));
  const top=Math.min(Math.max(pad,down?r.bottom+gap:above),Math.max(pad,vh-box.height-pad));
  tip.style.left=left+'px';tip.style.top=top+'px';tip.style.setProperty('--tip-arrow',Math.min(box.width-20,Math.max(20,cx-left))+'px');
  tip.classList.toggle('is-below',down);tip.classList.add('is-visible');
}
let previewFrame=0;
function trackPreview(ev){
 if(!previewTarget||previewFrame)return;
 // Rolagem de outros painéis e ajustes do layout não devem apagar uma prévia.
 if(ev.type==='scroll'&&ev.target!==document&&ev.target!==window&&!ev.target?.contains?.(previewTarget))return;
 previewFrame=window.requestAnimationFrame(()=>{
  previewFrame=0;
  if(!previewTarget)return;
  const r=previewTarget.getBoundingClientRect();
  if(!previewTarget.isConnected||!previewTarget.matches(':hover,:focus-visible')||
     r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth){hidePreview();return}
  if(previewNode)placePreview(previewTarget,previewNode);
 });
}
function showPreview(target,delay=0){
 if(window.PSICO_NOTEBOOK_IS_PHONE?.())return;
 if(!visible||!canView()||!target||target.closest('[inert]'))return;
 if(previewTarget===target)return;
 hidePreview();previewTarget=target;
 const open=()=>{
  previewTimer=null;
  if(previewTarget!==target)return;
  if(!target.isConnected||!visible||!canView()){hidePreview();return}
  const html=previewContent(target);if(!html){hidePreview();return}
  const tip=document.createElement('aside');tip.id='vrAxisTooltip';tip.className='vr-axis-tooltip';tip.setAttribute('role','tooltip');tip.innerHTML=html;
  document.body.appendChild(tip);previewNode=tip;target.setAttribute('aria-describedby',tip.id);
  placePreview(target,tip);
 };
 if(delay)previewTimer=setTimeout(open,delay);else open();
}
const previewSelector='[data-vr-preview-event],[data-vr-month],[data-vr-expand]';
function previewMove(ev){
 if(!previewTarget&&ev.pointerType!=='touch'&&!ev.buttons)previewEnter(ev);
}
function previewEnter(ev){
 if(ev.pointerType==='touch')return;
 const target=ev.target.closest?.(previewSelector);
 if(target&&!target.contains(ev.relatedTarget))showPreview(target,130);
}
function previewLeave(ev){
 const target=ev.target.closest?.(previewSelector);
 if(target&&target===previewTarget&&!target.contains(ev.relatedTarget)&&!target.matches(':focus-visible'))hidePreview();
}
function previewFocus(ev){const target=ev.target.closest?.(previewSelector);if(target?.matches(':focus-visible'))showPreview(target);}
function previewBlur(ev){if(ev.target.closest?.(previewSelector)===previewTarget)hidePreview();}
function emptyPreview(){return '';}

/* Vincula cada material da linha do tempo ao arquivo original armazenado.
   O número da cópia "(1)", "(2)" etc. não faz parte do título acadêmico.
   Um nome só vira botão quando aponta para UM documento da mesma disciplina e semestre. */
function materialName(name){
 return String(name||'').normalize('NFC').toLocaleLowerCase('pt-BR')
  .replace(/\.(pdf|docx|pptx)$/i,'').replace(/(\s*\(\d+\))+$/g,'').trim();
}
function materialScope(event){
 return Number(event.semester)===1?'2026/1::'+event.subject:event.subject;
}
function indexMaterials(rows){
 uploadedFiles=Array.isArray(rows)?rows:[];
 const index=new Map();
 for(const file of uploadedFiles){
  if(!file?.resource_key||!file.storage_path||!file.file_subject)continue;
  const keys=new Set([file.filename,file.display_title].filter(Boolean).map(materialName));
  for(const label of keys){
   const key=file.file_subject+'\u0000'+label;
   if(!index.has(key))index.set(key,[]);
   if(!index.get(key).some(x=>x.resource_key===file.resource_key))index.get(key).push(file);
  }
 }
 fileIndex=index;
}
function materialFor(event,name){
 const matches=fileIndex.get(materialScope(event)+'\u0000'+materialName(name))||[];
 return matches.length===1?matches[0]:null;
}
function materialButtons(event){
 const names=Array.isArray(event.material_names)?event.material_names:[];
 if(!names.length)return '<p class="vr-material-note">Ainda não foram indicados documentos para este marco.</p>';
 return '<ul class="vr-material-list">'+names.map((label,index)=>{
  const file=materialFor(event,label),nice=file?.display_title||String(label).replace(/\.(pdf|docx|pptx)$/i,'').trim();
  if(!file)return '<li><span class="vr-material-unavailable"><span aria-hidden="true">▤</span><span><strong>'+esc(nice)+'</strong><small>Arquivo original indisponível no acervo</small></span></span></li>';
  const extension=/\.(pdf|docx|pptx)$/i.exec(file.filename||label)?.[1]?.toUpperCase()||'ARQUIVO';
  return '<li><button type="button" class="vr-material-button" data-vr-material="'+index+'" aria-label="'+esc('Abrir documento completo: '+nice)+'">'+
   '<span class="vr-file-glyph" aria-hidden="true">▤</span><span class="vr-material-copy"><strong>'+esc(nice)+'</strong>'+
   '<small>'+extension+' ORIGINAL · ABRIR NA ÍNTEGRA</small></span><span class="vr-material-arrow" aria-hidden="true">↗</span>'+
   '</button></li>';
 }).join('')+'</ul>'+
 (fileLoadError?'<p class="vr-material-note">'+esc(fileLoadError)+'</p>':'');
}
function fileFeedback(message,kind){
 const box=document.querySelector('#vr-root .vr-material-feedback');
 if(box){box.textContent=message||'';box.dataset.state=kind||'info';}
}
async function openMaterial(index){
 if(!visible||!canView()||!Number.isInteger(index)||index<0)return;
 const request=seq,event=events.find(x=>String(x.id)===selectedEvent);
 if(!event||monthOf(event)!==openedMonth)return;
 const label=event.material_names?.[index],file=label?materialFor(event,label):null;
 if(!file){fileFeedback('Este documento ainda não está disponível no acervo original.','error');return;}
 const user=window.uentzoulAIAuth?.user?.();
 const c=client();
 if(!c){fileFeedback('O serviço de arquivos não está disponível no momento.','error');return;}

 if(!/^materials\/(?:scheduled\/)?[0-9a-f-]{36}\.(pdf|docx|pptx)$/i.test(file.storage_path)){
  fileFeedback('O caminho do documento não está válido.','error');return;
 }
 // Criar a guia dentro do clique evita bloqueio de pop-ups em mobile.
 const tab=window.open('','_blank');
 if(tab){
  try{tab.opener=null;tab.document.title='Abrindo material original…';tab.document.body.textContent='Carregando o documento original…';}catch(_){}
 }
 fileFeedback('Abrindo o arquivo completo…','info');
 try{
  const {data,error}=await c.storage.from(LIBRARY_BUCKET).createSignedUrl(file.storage_path,3600);
  if(error||!data?.signedUrl)throw error||Error('Link temporário indisponível.');
  if(!visible||!canView()||request!==seq){if(tab&&!tab.closed)tab.close();return;}
  if(tab&&!tab.closed)tab.location.replace(data.signedUrl);
  else window.location.assign(data.signedUrl);
  fileFeedback('Documento aberto em uma nova guia.','success');
 }catch(err){
  if(tab&&!tab.closed)tab.close();
  if(request!==seq)return;
  fileFeedback('Não foi possível abrir o documento. '+(err?.message||'Verifique o acesso e tente novamente.'),'error');
 }
}

/* Revisões didáticas elaboradas para os marcos cadastrados. As prévias continuam
   usando o resumo curto da linha do tempo; os anexos permanecem no acervo. */
const REVIEW_POINTS={
 "s1-epis-0310": [
  "Conhecimento cotidiano: nasce da experiência e pode ser útil sem passar por verificação sistemática. O científico exige métodos explícitos, justificativas e possibilidade de revisão.",
  "Epistemologia: investiga como sabemos o que afirmamos saber, quais evidências sustentam uma afirmação e os limites do conhecimento.",
  "Na Psicologia: diferentes teorias partem de concepções de sujeito, mente e comportamento; comparar pressupostos e métodos ajuda a avaliar suas explicações.",
  "Para lembrar: uma opinião popular não se transforma automaticamente em evidência científica."
 ],
 "s1-hist-0310": [
  "Historiografia: não é apenas uma lista de datas e autores; examina como as narrativas históricas são construídas a partir de documentos e interpretações.",
  "Contexto: ideias sobre alma, razão e experiência, presentes na filosofia grega, ganharam sentidos diferentes em outros tempos e sociedades.",
  "Leitura crítica: quem produziu a fonte, em que circunstâncias e que perspectivas ficaram de fora?",
  "Evite o anacronismo: não atribua a pensadores antigos categorias da Psicologia contemporânea como se fossem equivalentes."
 ],
 "s1-dire-0311": [
  "Dignidade humana: cada pessoa deve ser reconhecida como sujeito de direitos, independentemente de origem ou condição social.",
  "Universalidade e interdependência: direitos se destinam a todas as pessoas e a garantia de um direito frequentemente depende de outros, como educação, saúde e participação social.",
  "Cidadania: envolve condições reais para exercer direitos, não apenas seu reconhecimento formal.",
  "Na Psicologia: compreender sofrimento também exige considerar desigualdades, discriminação e barreiras de acesso."
 ],
 "s1-proc-0311": [
  "Sensação: receptores sensoriais captam estímulos e os convertem em sinais que o sistema nervoso processa.",
  "Percepção: organiza e interpreta esses sinais; experiência prévia, atenção e contexto influenciam o significado atribuído.",
  "Organização perceptiva: figura e fundo, proximidade e continuidade ilustram como tendemos a estruturar estímulos.",
  "Exemplo: a mesma imagem ambígua pode ser interpretada de duas formas sem que o estímulo físico mude."
 ],
 "s1-prof-0312": [
  "Como ciência: a Psicologia investiga processos mentais, comportamento e relações humanas por meio de diferentes teorias e métodos.",
  "Como profissão: aplica conhecimentos psicológicos com formação, responsabilidade técnica e compromisso ético em vários contextos.",
  "Senso comum: interpretações pessoais podem orientar perguntas, mas não substituem investigação, evidências ou análise crítica.",
  "O trabalho não se limita à psicoterapia: pesquisa, educação, saúde, organizações e políticas públicas também compõem a atuação."
 ],
 "s1-socio-0316": [
  "Esquemas: estruturas de ação e pensamento pelas quais o sujeito organiza experiências.",
  "Assimilação: integra uma experiência nova aos esquemas existentes; acomodação: modifica os esquemas quando eles não explicam suficientemente a experiência.",
  "Equilibração: processo de reorganização diante de desequilíbrios cognitivos, favorecendo novas formas de compreensão.",
  "Exemplo: uma criança chama todo animal de quatro patas de cachorro; ao diferenciar gato e cachorro, modifica seus esquemas."
 ],
 "s1-des-0324": [
  "Desenvolvimento pré-natal: condições biológicas, ambientais e sociais interagem desde a concepção; não há um único fator que determine o percurso.",
  "Gestação: envolve mudanças corporais, expectativas, reorganização dos vínculos e necessidades de apoio.",
  "Parto e puerpério: transições que podem alterar a rotina, a identidade e as relações familiares; experiências variam entre pessoas.",
  "Perspectiva do ciclo vital: cuidado, condições sociais e rede de apoio integram a compreensão do desenvolvimento."
 ],
 "s1-des-0406": [
  "Desenvolvimento físico: crescimento e aquisição de habilidades motoras ampliam as possibilidades de explorar o ambiente.",
  "Desenvolvimento cognitivo: linguagem, memória, brincadeira simbólica e resolução de problemas se transformam ao longo da infância.",
  "Dimensão psicossocial: vínculos, regulação emocional, interação e autonomia desenvolvem-se em relação aos cuidadores e ao contexto.",
  "Marcos são referências, não prazos rígidos; é importante considerar a trajetória individual e as oportunidades de aprendizagem."
 ],
 "s1-proc-0406": [
  "Controle inibitório: frear respostas automáticas ou distrações para agir de acordo com um objetivo.",
  "Memória de trabalho: manter e manipular informações relevantes durante uma tarefa.",
  "Flexibilidade cognitiva: mudar regras, estratégias ou perspectivas quando as circunstâncias mudam; planejamento combina essas habilidades.",
  "O caso Phineas Gage tornou-se referência histórica sobre relações entre cérebro e comportamento, mas não permite reduzir funções executivas a uma única região."
 ],
 "s1-dire-0408": [
  "Universalidade: direitos são atribuídos a toda pessoa, não apenas àquelas pertencentes a determinada cultura.",
  "Diversidade cultural: modos de vida e práticas precisam ser compreendidos em seu contexto histórico e social.",
  "Tensão central: reconhecer diferenças não significa aceitar toda prática como legítima nem impor um único padrão cultural como universal.",
  "Na Psicologia: escuta contextualizada, reconhecimento de desigualdades e respeito à dignidade ajudam a evitar interpretações preconceituosas."
 ],
 "s1-dire-0415": [
  "Interseccionalidade: investiga como raça, gênero, classe e outras posições sociais se articulam em relações de poder.",
  "Vulnerabilização: enfatiza processos sociais que produzem exposição a riscos e barreiras, em vez de tratar a vulnerabilidade como atributo natural da pessoa.",
  "Iniquidades: desigualdades injustas e evitáveis, relacionadas a acesso desigual a recursos e oportunidades.",
  "Exemplo: experiências de discriminação de uma mulher negra não são adequadamente compreendidas apenas pelo gênero ou apenas pela raça."
 ],
 "s1-hist-0415": [
  "A Psicologia se constituiu em diálogo com filosofia, fisiologia e investigação experimental.",
  "Psicofísica: investiga relações entre características físicas de estímulos e experiência sensorial; contribuiu para a mensuração de fenômenos psicológicos.",
  "A institucionalização experimental, associada ao laboratório de Wundt, fortaleceu o reconhecimento da Psicologia como campo científico.",
  "Escolas posteriores disputaram objetos e métodos, como experiência consciente, função adaptativa e comportamento."
 ],
 "s1-prof-0416": [
  "Ética profissional: orienta decisões a partir da dignidade, responsabilidade, qualidade do trabalho e consequências para as pessoas envolvidas.",
  "Sigilo: protege informações recebidas na atuação e sustenta a confiança; seus limites precisam ser compreendidos no contexto e nas normas aplicáveis.",
  "Competência: reconhecer limites da própria formação, buscar supervisão e fundamentar decisões tecnicamente.",
  "Exemplo: nem tudo que é conhecido durante um atendimento precisa constar em um documento; a informação deve ser adequada à finalidade."
 ],
 "s1-socio-0416": [
  "Sensório-motor: conhecimento pela ação, com construção progressiva da permanência do objeto.",
  "Pré-operatório: linguagem e representação simbólica avançam; o pensamento ainda apresenta dificuldades com certas operações reversíveis.",
  "Operatório concreto: conservações, classificação e reversibilidade em situações concretas.",
  "Operatório formal: possibilidade de raciocínio hipotético-dedutivo e abstrato. Os estágios são uma proposta teórica, não uma regra inflexível de idade."
 ],
 "s1-prof-0507": [
  "Clínica e saúde: compreendem sofrimento, cuidado e promoção de saúde em diferentes serviços.",
  "Educação: estuda relações, aprendizagem e condições institucionais, para além do diagnóstico individual.",
  "Trabalho e organizações: analisa processos laborais, relações grupais, saúde e condições de trabalho.",
  "Psicologia social e comunitária: articula direitos, território, participação e políticas públicas. O compromisso ético atravessa todas essas áreas."
 ],
 "s1-epis-0519": [
  "Positivismo: enfatiza observação, sistematização e investigação de regularidades, com distintas formulações históricas.",
  "Popper: propõe a falseabilidade como critério de demarcação; uma teoria precisa admitir condições que poderiam mostrar que está errada.",
  "Corroboração: resistir a testes aumenta a confiança provisória, mas não prova definitivamente a teoria.",
  "Exemplo: afirmar que toda pessoa responde sempre da mesma forma admite um contraexemplo; uma explicação que acomoda qualquer resultado não se expõe ao teste."
 ],
 "s1-proc-0525": [
  "Memória: envolve codificação, armazenamento e recuperação; lembrar é um processo reconstrutivo, não uma reprodução exata.",
  "Linguagem: permite representar, comunicar e organizar informações, interagindo com outros processos cognitivos.",
  "Julgamento e decisão: recorrem a estratégias e heurísticas que podem agilizar escolhas, mas também introduzir vieses.",
  "Resolução de problemas: mobiliza memória de trabalho, atenção, conhecimentos prévios e avaliação de alternativas."
 ],
 "s1-epis-0609": [
  "Pesquisa quantitativa: enfatiza mensuração, relações entre variáveis e análise de dados numéricos.",
  "Pesquisa qualitativa: investiga sentidos, experiências, práticas e contextos; métodos dependem da pergunta de pesquisa.",
  "Kuhn: paradigmas organizam problemas e práticas da ciência normal; crises podem favorecer mudanças de paradigma.",
  "Métodos não são hierarquias automáticas: coerência entre pergunta, desenho, análise, evidências e ética é central."
 ],
 "s1-hist-0609": [
  "Psicologia no Brasil: desenvolveu-se em relação a instituições educacionais, médicas, laborais e transformações sociais do país.",
  "Profissão: a regulamentação e a ampliação da atuação favoreceram novos debates sobre formação, políticas públicas e compromisso social.",
  "Pluralidade teórica: abordagens comportamentais, psicanalíticas, cognitivas, humanistas e sociais formulam perguntas e explicações diferentes.",
  "Humanismo: destaca experiência, singularidade e potencial de desenvolvimento, contrastando com concepções mais deterministas."
 ],
 "s1-socio-0618": [
  "Piaget: o sujeito constrói estruturas cognitivas pela interação com o ambiente, por assimilação, acomodação e equilibração.",
  "Vygotsky: processos psicológicos superiores se desenvolvem pela mediação social, histórica e cultural, especialmente pela linguagem.",
  "Zona de desenvolvimento iminente/proximal: distância entre o que a pessoa realiza sozinha e o que consegue com apoio adequado.",
  "Comparação: ambos superam a ideia de aprendizagem passiva, mas atribuem pesos distintos às estruturas cognitivas e à mediação social."
 ],
 "s1-des-0630": [
  "Envelhecimento: processo heterogêneo que envolve mudanças físicas, cognitivas e psicossociais, sem equivaler necessariamente a doença ou incapacidade.",
  "Adultez tardia: adaptação a transformações de papéis, vínculos, autonomia e projetos de vida depende de recursos individuais e sociais.",
  "Luto: resposta à perda, que pode envolver emoções, alterações na rotina e reconstrução de significados; não segue obrigatoriamente etapas fixas.",
  "Perspectiva do ciclo vital: desenvolvimento continua na velhice, incluindo possibilidades de aprendizagem e novas relações."
 ],
 "s2-avaliacao-0811": [
  "Avaliação psicológica: processo estruturado de investigação que parte de uma demanda, formula perguntas e integra informações.",
  "Testagem: aplicação e interpretação de testes psicológicos, que podem constituir uma parte da avaliação, mas não a esgotam.",
  "Psicodiagnóstico: modalidade de avaliação voltada à compreensão de questões clínicas, utilizando fontes pertinentes à demanda.",
  "A conclusão exige raciocínio integrativo, consideração do contexto e comunicação dos resultados, não apenas a descrição de escores."
 ],
 "s2-familia-0812": [
  "Família é uma construção histórica e social: arranjos, papéis e expectativas se alteram conforme o contexto.",
  "Diversidade familiar: configurações nucleares, ampliadas, monoparentais, recasadas e homoafetivas, entre outras, não definem por si mesmas a qualidade dos vínculos.",
  "Funções familiares: cuidado, proteção, socialização, pertencimento e apoio podem ser organizados de diferentes formas.",
  "A análise psicológica deve observar relações, recursos, conflitos e condições sociais, evitando medir todas as famílias por um único modelo."
 ],
 "s2-social-0813": [
  "Perspectiva psicológica: enfatiza relações entre processos individuais e situações sociais, por exemplo atitudes e influência social.",
  "Perspectiva sociológica: investiga interações, instituições, papéis e produção de significados coletivos.",
  "Perspectiva crítica: destaca historicidade, desigualdades e relações de poder na constituição do sujeito e da realidade social.",
  "Um fenômeno como preconceito pode ser analisado em níveis individuais, grupais e estruturais, sem reduzir um ao outro."
 ],
 "s2-meta-0817": [
  "A psicanálise se constitui a partir da investigação freudiana de sintomas, conflitos e processos que escapam à consciência.",
  "Inconsciente: não é apenas falta de atenção; refere-se a processos psíquicos que não estão diretamente disponíveis à consciência.",
  "Associação livre, sonhos e atos falhos são vias de investigação e interpretação na tradição freudiana.",
  "O sintoma pode ser compreendido como expressão de um conflito psíquico, em vez de mero acontecimento sem significado."
 ],
 "s2-grupos-0819": [
  "Um grupo é mais que uma reunião de pessoas: envolve interação, interdependência, vínculos e algum reconhecimento de pertencimento.",
  "Normas, papéis e objetivos explícitos ou implícitos organizam expectativas e relações entre os membros.",
  "A dinâmica grupal emerge das interações; não se explica apenas pela soma das características individuais.",
  "Exemplo: pessoas esperando um ônibus podem ser uma agregação; quando passam a cooperar em uma tarefa comum, surgem processos grupais."
 ],
 "s2-tcc-0820": [
  "Behaviorismo metodológico: associado a Watson, enfatiza o comportamento observável como objeto da investigação.",
  "Behaviorismo radical: Skinner analisa relações entre comportamento e ambiente, incluindo eventos privados sem tratá-los como causas mentais autônomas.",
  "Condicionamento operante: consequências alteram a probabilidade de respostas futuras; reforço aumenta respostas, punição tende a reduzi-las.",
  "Cognitivismo: investiga processos como representação, interpretação e processamento de informação; abriu caminho aos modelos cognitivos clínicos."
 ],
 "s2-avaliacao-0903": [
  "Validade: evidências que sustentam as interpretações e usos pretendidos dos resultados de um instrumento.",
  "Precisão: consistência das medidas e magnitude dos erros de mensuração; um teste preciso não é automaticamente válido.",
  "Padronização: procedimentos uniformes; normatização: referências para interpretar escores diante de uma população adequada.",
  "SATEPSI: sistema de avaliação de testes psicológicos que orienta a consulta às condições de uso de instrumentos; seleção depende também da demanda e população."
 ],
 "s2-familia-0909": [
  "Ciclo vital familiar: modelo de transições e tarefas relacionais que se transformam ao longo do tempo, sem sequência universal rígida.",
  "Conjugalidade: formação e negociação da vida do casal, incluindo expectativas, fronteiras e relações com famílias de origem.",
  "Parentalidade: chegada e crescimento de filhos exigem redistribuição de papéis, cuidados e autonomia.",
  "Na adolescência, a família costuma negociar novas fronteiras entre proteção e independência; fatores sociais e culturais influenciam cada transição."
 ],
 "s2-social-0910": [
  "Identidade: em Stuart Hall, pode ser entendida como histórica, cultural e continuamente constituída, não como essência fixa.",
  "Representações sociais: conhecimentos e significados compartilhados que ajudam grupos a interpretar e organizar a realidade.",
  "Estereótipo: generalização sobre um grupo; preconceito: julgamento ou atitude valorativa; discriminação: práticas de tratamento desigual.",
  "Categorias sociais podem orientar pertencimento, exclusão e relações de poder; não representam adequadamente todas as pessoas de um grupo."
 ],
 "s2-meta-0914": [
  "Sexualidade em Freud: conceito mais amplo que genitalidade, associado à busca de satisfação e à constituição psíquica.",
  "Inconsciente: processos psíquicos podem produzir efeitos sem se tornarem diretamente conscientes.",
  "Recalcamento: operação defensiva que mantém certas representações afastadas da consciência, sem eliminar seus efeitos.",
  "Na teoria freudiana, o retorno do recalcado pode aparecer de modo transformado em sintomas, sonhos ou atos falhos."
 ],
 "s2-grupos-0916": [
  "Lewin: comportamento é compreendido em relação ao campo formado pela pessoa e pelo ambiente; o grupo constitui uma totalidade dinâmica.",
  "Forças grupais: coesão, normas, liderança e conflitos afetam o funcionamento e a mudança do grupo.",
  "Bion: distingue grupo de trabalho, orientado à tarefa, de funcionamento por pressupostos básicos inconscientes.",
  "Dependência, luta-fuga e acasalamento são pressupostos básicos da teoria de Bion; ajudam a interpretar modos de lidar coletivamente com ansiedades."
 ],
 "s2-tcc-0917": [
  "Beck: o modo como a pessoa interpreta situações influencia emoções e comportamento. Pensamentos automáticos são avaliações rápidas e frequentemente espontâneas.",
  "Crenças centrais e intermediárias: estruturas mais amplas e regras que orientam interpretações; podem ser examinadas por investigação colaborativa.",
  "Ellis: no modelo ABC, A é o acontecimento ativador, B as crenças e C as consequências emocionais e comportamentais.",
  "A TREC também aborda crenças rígidas e exigências absolutistas; Beck e Ellis convergem no papel das cognições, mas têm estilos e conceitos próprios."
 ],
 "s2-avaliacao-1006": [
  "Anamnese: coleta informações sobre história, desenvolvimento, contexto, demanda e eventos relevantes, adequadas ao objetivo da avaliação.",
  "Entrevistas permitem levantar hipóteses e compreender sentidos; com crianças, podem envolver cuidadores e outros informantes pertinentes.",
  "Hora de jogo diagnóstica: recurso de observação e compreensão clínica do brincar, contextualizado em outras fontes.",
  "Integração: resultados quantitativos e qualitativos devem ser relacionados entre si, considerando convergências, divergências e limites."
 ],
 "s2-familia-1007": [
  "Divórcio: implica reorganização da conjugalidade, não necessariamente rompimento da parentalidade.",
  "Famílias monoparentais: responsabilidades parentais podem se concentrar em um responsável, com participação variada de rede de apoio.",
  "Famílias recasadas: novos parceiros e vínculos exigem negociação de fronteiras, papéis e expectativas.",
  "A qualidade das relações, o manejo de conflitos e as condições de cuidado importam mais do que presumir dificuldades a partir do arranjo familiar."
 ],
 "s2-social-1008": [
  "Martín-Baró propõe uma Psicologia situada nas realidades latino-americanas, comprometida com a compreensão histórica da opressão e a libertação.",
  "Ideologização: processos pelos quais relações historicamente produzidas passam a parecer naturais, inevitáveis ou exclusivamente individuais.",
  "Desideologização: tornar visíveis as condições sociais ocultadas e reconstruir criticamente a experiência coletiva.",
  "Fatalismo: sentimento de impotência e resignação associado a condições históricas de dominação; a transformação passa por possibilidades reais de ação e participação."
 ],
 "s2-meta-1012": [
  "Narcisismo: investimento libidinal no próprio eu; a teoria distingue formas de investimento no eu e nos objetos.",
  "Complexo de Édipo: construção teórica freudiana sobre desejos, rivalidades, identificações e constituição psíquica nas relações familiares.",
  "Angústia: na formulação freudiana posterior, pode funcionar como sinal de perigo para o eu, mobilizando defesas.",
  "São conceitos metapsicológicos, não rótulos cotidianos; narcisismo, por exemplo, não equivale simplesmente a vaidade."
 ],
 "s2-grupos-1014": [
  "Grupo operativo: Pichon-Rivière propõe compreender o grupo a partir da tarefa e dos vínculos estabelecidos entre seus participantes.",
  "Tarefa explícita: objetivo declarado; tarefa implícita: trabalho grupal relacionado aos obstáculos e ansiedades que dificultam sua realização.",
  "Papéis como porta-voz, bode expiatório e líder podem emergir e mudar na interação, sem definir a identidade fixa de um integrante.",
  "A coordenação favorece comunicação, aprendizagem e elaboração de resistências para que o grupo avance em sua tarefa."
 ],
 "s2-tcc-1015": [
  "Esquemas iniciais desadaptativos: padrões amplos e persistentes de lembranças, emoções, cognições e sensações vinculados à história de vida.",
  "Necessidades emocionais: vínculo seguro, autonomia, expressão, espontaneidade e limites realistas ajudam a compreender a origem de esquemas.",
  "Enfrentamento: rendição, evitação e hipercompensação são maneiras de responder aos esquemas; podem mantê-los ativos.",
  "Modos esquemáticos: estados emocionais e respostas de enfrentamento ativados em determinado momento, como criança vulnerável e adulto saudável."
 ],
 "s2-avaliacao-1103": [
  "Entrevista de devolução: comunica conclusões construídas durante a avaliação de forma compreensível, contextualizada e adequada ao destinatário.",
  "Documentos psicológicos: registram ou comunicam informações conforme finalidade e natureza do trabalho, preservando responsabilidade técnica e limites da informação.",
  "Contextos hospitalar, organizacional e outros apresentam demandas próprias; métodos e comunicação precisam ser adequados ao objetivo.",
  "Devolver resultados não é apenas entregar um documento: envolve esclarecer conclusões, limites, necessidades e possíveis encaminhamentos."
 ],
 "s2-familia-1104": [
  "Segredos familiares: informações mantidas em silêncio podem cumprir funções na relação, gerar tensão e interferir na comunicação entre membros.",
  "Violência intrafamiliar: envolve relações de poder e pode assumir diferentes formas; deve ser analisada sem culpabilizar quem sofre a violência.",
  "Perdas e luto: transformam vínculos, papéis e rotinas; reações de membros da mesma família podem ser diferentes.",
  "Cuidado ético: compreender o contexto relacional, os recursos de apoio e a proteção das pessoas envolvidas, sem naturalizar violência."
 ],
 "s2-social-1105": [
  "Interseccionalidade: analisa como diferentes eixos de desigualdade se articulam, em vez de somar categorias isoladamente.",
  "Racismo e sexismo: podem operar nas relações interpessoais, instituições e estruturas sociais.",
  "Epistemicídio: deslegitimação ou apagamento de conhecimentos e modos de produzir saber de grupos historicamente subordinados.",
  "Políticas públicas para infância: analisam direitos, condições materiais, instituições e território; desafios sociais não se reduzem a problemas individuais."
 ],
 "s2-meta-1109": [
  "Pulsão: conceito-limite entre somático e psíquico; Freud distingue fonte, pressão, finalidade e objeto.",
  "Primeira tópica: sistemas consciente, pré-consciente e inconsciente; segunda tópica: instâncias id, ego e superego.",
  "Id: exigências pulsionais; ego: mediação entre demandas e realidade; superego: ideais e exigências internalizadas. As instâncias não coincidem simplesmente com os níveis de consciência.",
  "Neuroses: na leitura freudiana, sintomas podem representar formações de compromisso entre conflito, defesa e satisfação pulsional."
 ],
 "s2-grupos-1111": [
  "Psicodrama: abordagem de Moreno que utiliza dramatização, papéis e espontaneidade para explorar experiências e relações.",
  "Recursos psicodramáticos incluem inversão de papéis, espelho e duplo; seu uso depende da finalidade e do contexto.",
  "Grupos variam conforme objetivos, estrutura, duração e forma de coordenação, como grupos de aprendizagem, terapêuticos ou de encontro.",
  "Rogers: a abordagem centrada na pessoa valoriza empatia, congruência e consideração positiva incondicional, favorecendo um ambiente de abertura."
 ],
 "s2-tcc-1112": [
  "Terceira onda: reúne abordagens comportamentais e contextuais que valorizam a função das experiências e a relação da pessoa com elas.",
  "ACT: tem como objetivo ampliar flexibilidade psicológica, agir de forma coerente com valores mesmo diante de experiências difíceis.",
  "Aceitação e desfusão: abrir espaço para experiências internas e observar pensamentos como eventos mentais, sem precisar obedecê-los ou eliminá-los.",
  "Atenção ao presente, eu como contexto, valores e ação comprometida completam os seis processos frequentemente associados à ACT."
 ]
};
function recapHTML(e){
 const points=REVIEW_POINTS[String(e.id)];
 if(!Array.isArray(points)||!points.length)return '';
 return '<section class="vr-card-block vr-recap" aria-label="Conceitos essenciais"><strong>CONCEITOS ESSENCIAIS</strong><ul class="vr-recap-list">'+points.map(point=>{
  const split=point.indexOf(': ');
  return '<li>'+(split>0?'<b>'+esc(point.slice(0,split))+':</b> '+esc(point.slice(split+2)):esc(point))+'</li>';
 }).join('')+'</ul></section>';
}
function eventHTML(e){
 if(!e)return emptyPreview();
 const meta=SUBJECTS[e.subject]||[e.subject,'#8187a5',e.subject],color=colorFor(e.subject);
 return '<article class="vr-card" style="--vr-selected:'+esc(color)+'" aria-label="Detalhes de '+esc(e.title)+'">'+
  '<div class="vr-card-topline"><span class="vr-card-top-dot"></span><span>'+esc(meta[0])+'</span>'+
  '<span class="vr-card-top-kind">'+(e.intensity==='major'?'MARCO ESSENCIAL':'CONCEITO-CHAVE')+'</span></div>'+
  '<div class="vr-card-head"><div><span class="vr-card-meta">'+dateLabel(e)+' · 2026</span>'+
  '<h4 class="vr-card-title">'+esc(e.title)+'</h4></div>'+
  '<button type="button" class="vr-card-close" data-vr-close aria-label="Fechar detalhes">×</button></div>'+
  '<div class="vr-card-block"><strong>O QUE APRENDEMOS</strong><p>'+esc(e.summary)+'</p></div>'+
  recapHTML(e)+
  '<div class="vr-card-block"><strong>POR QUE LEVAR ADIANTE</strong><p>'+esc(e.importance)+'</p></div>'+
  (e.connection?'<div class="vr-card-connection"><strong><span aria-hidden="true">⌁</span> A CONEXÃO</strong><p>'+esc(e.connection)+'</p></div>':'')+
  '<div class="vr-materials"><strong>MATERIAIS RELACIONADOS · ARQUIVOS NA ÍNTEGRA</strong>'+
  materialButtons(e)+'<p class="vr-material-feedback" role="status" aria-live="polite"></p></div></article>';
}
function render(){
 if(!visible)return;
 hidePreview();
 if(contestMode()){deactivate();return;}
 const root=rootElement();if(!root)return;
 setActive(true);
 if(!canView()){
  if(!root.querySelector?.('.vr-overview')){root.innerHTML=overviewHTML();root.classList?.toggle('vr-overview-repeat',overviewSeen);overviewSeen=true;}
  else if(requestedPeriod===null){root.querySelectorAll?.('[aria-busy="true"]').forEach(tile=>tile.removeAttribute('aria-busy'));root.querySelector('.vr-overview-error')?.remove();}
  return;
 }
 const screen=root.querySelector?.('.vr-axis-view');
 const stage=screen?.querySelector('.vr-axis-stage');
 const body=monthsHTML();
 if(screen&&stage&&Number(screen.dataset.period)===semester)stage.innerHTML=body;
 else root.innerHTML=backHTML()+'<div class="vr-axis-view" data-period="'+semester+'">'+hero()+'<div class="vr-axis-stage">'+body+'</div></div>';
}
async function load(id=semester,{force=false}={}){
 if(!visible||!canView(id))return;
 const request=++seq;loading=true;requestedPeriod=id;
 const key=sessionKey();
 const root=rootElement();
 root?.querySelectorAll?.('[data-vr-semester]').forEach(tile=>{if(Number(tile.dataset.vrSemester)===id)tile.setAttribute('aria-busy','true');else tile.removeAttribute('aria-busy');});
 try{
  const [rows,materials]=await Promise.all([fetchEvents(id,force),fetchMaterials(force)]);
  if(!visible||request!==seq||!canView(id))return;
  const same=semester===id&&!!document.querySelector('#vr-root .vr-months');
  const unchanged=same&&events===rows;
  semester=id;events=rows;
  indexMaterials(sessionKey()===key?materials.rows:[]);fileLoadError=materials.error||'';
  if(!same){openedMonth=null;selectedEvent=null;}
  loading=false;requestedPeriod=null;
  // Uma atualização de materiais nunca redesenha o eixo ou reinicia suas animações.
  if(unchanged)updateAxis();else if(same){render();updateAxis();}else{render();scrollTop();}
 }catch(error){
  if(request!==seq||!visible)return;
  loading=false;requestedPeriod=null;
  const tile=root?.querySelector?.('[data-vr-semester="'+id+'"]');
  tile?.removeAttribute('aria-busy');
  if(tile){
   const feedback=root.querySelector('.vr-overview-error');
   if(feedback)feedback.textContent='Não foi possível carregar a revisão. Tente novamente.';
   else{const message=document.createElement('p');message.className='vr-overview-error';message.setAttribute('role','alert');message.textContent='Não foi possível carregar a revisão. Tente novamente.';root.appendChild(message);}
  }else if(!document.querySelector('#vr-root .vr-months')){
   semester=id;root.innerHTML=backHTML()+hero()+'<div class="vr-private"><h2>Não foi possível carregar a revisão</h2><p>'+esc(error.message||'Falha de conexão')+'</p></div>';
  }
 }
}
async function show(requested){
 if(contestMode()){deactivate();return;}
 const id=Number(requested);
 const direct=canView(id);
 if(!visible){
  visible=true;semester=null;rootElement();setActive(true);window.PsicoNavigationMotion?.cancel?.();
  window.dispatchEvent(new CustomEvent('uentzoul:route',{detail:{page:'vacation',semester:window.uentzoulCurrentRoute?.()?.semester||null}}));
 }else setActive(true);
 window.pmMobileDrawer?.close?.();updateNavStatus();
 if(direct){if(bankOpen)showOverview();if(semester===null&&!document.querySelector('#vr-root .vr-overview'))render();await selectReview(id);return;}
 if(semester!==null||requestedPeriod!==null||!document.querySelector('#vr-root .vr-overview'))showOverview();
}

function cancelAxisZoom(){
 if(zoomTimer!==null){window.cancelAnimationFrame?.(zoomTimer);zoomTimer=null;}
}
function centerExpandedMonth(month){
 cancelAxisZoom();
 if(window.PSICO_NOTEBOOK_IS_PHONE?.()){
  const target=month===null?document.querySelector('#vr-root .vr-axis-controls'):document.getElementById('vr-panel-'+month);
  target?.scrollIntoView({block:'start'});return;
 }
 const request=seq;
 if(month===null||!window.requestAnimationFrame)return;
 const reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
 let started=null;
 const move=(now)=>{
  if(!visible||request!==seq||openedMonth!==month){zoomTimer=null;return;}
  const scroller=document.querySelector('#vr-root .vr-axis-scroll'),segment=document.getElementById('vr-panel-'+month);
  if(!scroller||!segment){zoomTimer=null;return;}
  if(started===null)started=now;
  const rect=segment.getBoundingClientRect(),view=scroller.getBoundingClientRect(),elapsed=now-started;
  const raw=scroller.scrollLeft+rect.left-view.left+(rect.width-view.width)/2;
  const target=Math.min(Math.max(0,scroller.scrollWidth-scroller.clientWidth),Math.max(0,raw));
  // A "câmera" acompanha o centro do mês DURANTE a expansão, em vez de saltar depois.
  if(scroller.scrollWidth>scroller.clientWidth)scroller.scrollLeft=reduce||elapsed>=850?target:scroller.scrollLeft+(target-scroller.scrollLeft)*.18;
  if(!reduce&&elapsed<850)zoomTimer=window.requestAnimationFrame(move);else zoomTimer=null;
 };
 zoomTimer=window.requestAnimationFrame(move);
}
function updateAxis(){
 const root=document.getElementById('vr-root');if(!root)return;
 const detail=root.querySelector('#vrAxisDetail'),reset=root.querySelector('[data-vr-reset]');
 root.querySelector('.vr-axis')?.classList.toggle('has-expanded',openedMonth!==null);
 if(reset)reset.hidden=openedMonth===null;
 const help=root.querySelector('#vrAxisHelp');
 if(help)help.textContent=axisHelpText();
 root.querySelectorAll('.vr-axis-segment').forEach(segment=>{
  const month=Number(segment.id.replace('vr-panel-','')),on=month===openedMonth;
  segment.classList.toggle('is-expanded',on);
  segment.querySelector('[data-vr-month]')?.setAttribute('aria-expanded',String(on));
  const anchors=segment.querySelector('.vr-axis-anchors'),points=segment.querySelector('.vr-axis-points');
  if(anchors){anchors.inert=on;anchors.setAttribute('aria-hidden',String(on));}
  if(points){points.inert=!on;points.setAttribute('aria-hidden',String(!on));}
 });
 root.querySelectorAll('[data-vr-event]').forEach(node=>{
  const on=node.dataset.vrEvent===selectedEvent;
  node.classList.toggle('is-selected',on);node.setAttribute('aria-expanded',String(on));
 });
 if(detail&&root.dataset?.phone==='true'){
  const chosen=root.querySelector('.vr-axis-event.is-selected'),month=root.querySelector('.vr-axis-segment.is-expanded');
  if(chosen)chosen.after(detail);
  else if(month)month.append(detail);
  else root.querySelector('.vr-axis-shell')?.append(detail);
 }
 if(detail)detail.innerHTML=selectedEvent?eventHTML(events.find(e=>String(e.id)===selectedEvent)):(openedMonth!==null&&!eventsInMonth(openedMonth).length?'<p class="vr-axis-loading">Ainda não há conteúdos cadastrados neste mês.</p>':'');
}
function setMonth(month,{toggle=true,focus=false}={}){
 hidePreview();
 if(!canView()||!MONTHS[semester].includes(month))return;
 openedMonth=toggle&&openedMonth===month?null:month;selectedEvent=null;
 updateAxis();centerExpandedMonth(openedMonth);
 if(focus)document.querySelector('#vr-root [data-vr-month="'+month+'"]')?.focus({preventScroll:true});
}
function chooseEvent(id){
 hidePreview();
 const e=events.find(x=>String(x.id)===String(id));if(!e||monthOf(e)!==openedMonth||!canView())return;
 selectedEvent=selectedEvent===String(id)?null:String(id);
 updateAxis();
 if(selectedEvent&&!document.documentElement.classList.contains('pm-tour-running')){
  const detail=document.getElementById('vrAxisDetail');
  if(detail?.getBoundingClientRect&&(window.PSICO_NOTEBOOK_IS_PHONE?.()||detail.getBoundingClientRect().top>window.innerHeight-100))detail.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 }
}
function handleClick(ev){
 hidePreview();
 if(ev.target.closest('[data-vr-bank]')){void showBank();return;}
 const tile=ev.target.closest('[data-vr-semester]');
 if(tile){void selectReview(Number(tile.dataset.vrSemester));return;}
 if(ev.target.closest('[data-vr-overview]')){showOverview();return;}
 if(!canView())return;
 if(ev.target.closest('[data-vr-reset]')){
  const previous=openedMonth;openedMonth=null;selectedEvent=null;updateAxis();centerExpandedMonth(null);
  if(previous!==null)document.querySelector('#vr-root [data-vr-month="'+previous+'"]')?.focus({preventScroll:true});
  return;
 }
 const month=ev.target.closest('[data-vr-month]');
 if(month){setMonth(Number(month.dataset.vrMonth));return;}
 const anchor=ev.target.closest('[data-vr-expand]');
 if(anchor){setMonth(Number(anchor.dataset.vrExpand),{toggle:false,focus:true});return;}
 const event=ev.target.closest('[data-vr-event]');
 if(event){chooseEvent(event.dataset.vrEvent);return;}
 if(ev.target.closest('[data-vr-close]')){
  const previous=selectedEvent;selectedEvent=null;updateAxis();
  Array.from(document.querySelectorAll('#vr-root [data-vr-event]')).find(node=>node.dataset.vrEvent===previous)?.focus({preventScroll:true});return;
 }
 const related=ev.target.closest('[data-vr-material]');
 if(related){void openMaterial(Number(related.dataset.vrMaterial));return;}
}
function setup(){
 navButton();
 window.addEventListener('scroll',trackPreview,{capture:true,passive:true});
 window.addEventListener('resize',trackPreview,{passive:true});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')hidePreview();});
 // Captura o clique real, por mouse ou teclado, em botões reconstruídos.
 document.addEventListener('click',event=>{
  const button=event.target?.closest?.('#navVacationReview');
  if(!button||!nav()?.contains(button))return;
  event.preventDefault();event.stopPropagation();
  void show();
 },true);
 const n=nav();
 if(n&&!navObserver){navObserver=new MutationObserver(()=>navButton());navObserver.observe(n,{childList:true});}
 const m=main();
 if(m&&!mainObserver){mainObserver=new MutationObserver(()=>{if(visible&&!document.getElementById('vr-root')){rootElement();if(bankOpen)void showBank();else render();}});mainObserver.observe(m,{childList:true});}
 document.addEventListener('click',event=>{
  if(!visible)return;
  const el=event.target.closest('#nav [data-page],#subjectNav .sidebtn,#semesterDropdown [data-semester],#semesterDropdown [data-concurso-select]');
  if(el&&!event.target.closest('#navVacationReview'))deactivate();
 },true);
 // Concursos é um contexto independente; nunca sobrepor a interface com revisão acadêmica.
 window.addEventListener('uentzoul:route',()=>{if(visible&&contestMode())deactivate();});
 window.addEventListener('uentzoul:semester',()=>{
  // A seleção de semestre acontece no núcleo do site; atualiza o menu imediatamente,
  // inclusive se a revisão não estiver aberta.
  updateNavStatus();
  if(visible&&contestMode())deactivate();
 });
 window.addEventListener('uentzoul:auth',()=>{
  updateNavStatus();
  materialEpoch++;materialCache=null;materialPending=null;
  if(visible){if(contestMode()){deactivate();return;}if(bankOpen){void showBank();return;}indexMaterials([]);if(canView()){updateAxis();const request=seq;void fetchMaterials().then(data=>{if(visible&&request===seq&&canView()){indexMaterials(data.rows);fileLoadError=data.error||'';if(selectedEvent)updateAxis();}});}}
 });
}
window.PSICO_VACATION_REVIEW={show,close:deactivate,refresh:()=>{if(visible&&canView())load(semester,{force:true});},currentSemester:()=>semester};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});
else setup();
})();