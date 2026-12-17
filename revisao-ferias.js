/* PsicoMoodle — Revisão de Férias. Meses expansíveis, um por vez.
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
  if(item.querySelector('.nav-upcoming-name')?.textContent?.trim()==='Revisão de Férias')item.remove();
 }
 let button=document.getElementById('navVacationReview');
 if(!button){
  button=document.createElement('button');
  button.type='button';button.id='navVacationReview';button.className='sidebtn';
  button.setAttribute('aria-label','Revisão de Férias');
  button.innerHTML='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l4-4 4 3 6-9 2 2"/><path d="M3 21h18"/><circle cx="6" cy="7" r="2"/></svg><span class="nav-label"><span class="nav-label-full">Revisão de Férias</span><span class="nav-label-short">Férias</span></span>';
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
 b.title='Abrir Revisão de Férias';
 b.setAttribute('aria-label','Revisão de Férias');
}
function rootElement(){
 const container=main();if(!container)return null;
 let root=document.getElementById('vr-root');
 if(!root){root=document.createElement('section');root.id='vr-root';root.setAttribute('aria-label','Revisão de Férias');
  root.addEventListener('click',handleClick);root.addEventListener('pointerover',previewEnter);root.addEventListener('pointerout',previewLeave);root.addEventListener('focusin',previewFocus);root.addEventListener('focusout',previewBlur);}
 if(root.parentNode!==container)container.appendChild(root);
 return root;
}
function setActive(active){
 const container=main();if(!container)return;
 container.classList.toggle('vr-active',active);
 document.querySelector('#navVacationReview')?.classList.toggle('active',active);
 if(active){
  nav()?.querySelectorAll('[data-page].active').forEach(b=>b.classList.remove('active'));
 }else{
  document.querySelector('#navVacationReview')?.classList.remove('active');
 }
}
function deactivate(){
 hidePreview();cancelPrefetch();visible=false;semester=null;requestedPeriod=null;loading=false;seq++;cancelAxisZoom();setActive(false);
 openedMonth=null;selectedEvent=null;indexMaterials([]);fileLoadError='';
 document.getElementById('vr-root')?.remove();
}
function overviewHTML(){
 return '<section class="vr-overview"><header class="vr-overview-heading"><h1>Revisão de Férias</h1><p>Escolha o semestre que deseja revisar.</p></header>'+
 '<div class="vr-semester-grid">'+REVIEWS.map(review=>'<button type="button" class="vr-semester-card" data-vr-semester="'+review.id+'" aria-label="Revisão de Férias: '+esc(review.title)+' · '+esc(review.period)+'">'+
 '<span class="vr-semester-card-label"><strong>'+esc(review.title)+'</strong><span>'+esc(review.period)+'</span></span><span class="vr-semester-arrow" aria-hidden="true">→</span></button>').join('')+'</div></section>';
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
 return '<header class="vr-axis-heading"><h1>Revisão de Férias</h1><p>'+esc(review?.title)+' <span>·</span> '+esc(review?.period)+'</p></header>';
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
 '<div class="vr-axis-scroll" aria-label="Linha do tempo horizontal"><div class="vr-months vr-axis" aria-label="Linha do tempo do semestre">'+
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
function showPreview(target,delay=0){
 if(!visible||!canView()||!target||target.closest('[inert]'))return;
 if(previewTarget===target)return;
 hidePreview();previewTarget=target;
 const open=()=>{
  previewTimer=null;
  if(previewTarget!==target||!target.isConnected||!visible||!canView())return;
  const html=previewContent(target);if(!html)return;
  const tip=document.createElement('aside');tip.id='vrAxisTooltip';tip.className='vr-axis-tooltip';tip.setAttribute('role','tooltip');tip.innerHTML=html;
  document.body.appendChild(tip);previewNode=tip;target.setAttribute('aria-describedby',tip.id);
  const r=target.getBoundingClientRect(),box=tip.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=window.innerHeight,pad=12,gap=11;
  const cx=r.left+r.width/2,above=r.top-box.height-gap;
  const down=above<pad && r.bottom+box.height+gap<=vh-pad;
  const left=Math.min(Math.max(pad,cx-box.width/2),Math.max(pad,vw-box.width-pad));
  const top=Math.min(Math.max(pad,down?r.bottom+gap:above),Math.max(pad,vh-box.height-pad));
  tip.style.left=left+'px';tip.style.top=top+'px';tip.style.setProperty('--tip-arrow',Math.min(box.width-20,Math.max(20,cx-left))+'px');
  tip.classList.toggle('is-below',down);tip.classList.add('is-visible');
 };
 if(delay)previewTimer=setTimeout(open,delay);else open();
}
const previewSelector='[data-vr-preview-event],[data-vr-month],[data-vr-expand]';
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
 if(direct){if(semester===null&&!document.querySelector('#vr-root .vr-overview'))render();await selectReview(id);return;}
 if(semester!==null||requestedPeriod!==null||!document.querySelector('#vr-root .vr-overview'))showOverview();
}

function cancelAxisZoom(){
 if(zoomTimer!==null){window.cancelAnimationFrame?.(zoomTimer);zoomTimer=null;}
}
function centerExpandedMonth(month){
 cancelAxisZoom();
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
  if(detail?.getBoundingClientRect&&detail.getBoundingClientRect().top>window.innerHeight-100)detail.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 }
}
function handleClick(ev){
 hidePreview();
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
 window.addEventListener('scroll',hidePreview,{capture:true,passive:true});
 window.addEventListener('resize',hidePreview,{passive:true});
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
 if(m&&!mainObserver){mainObserver=new MutationObserver(()=>{if(visible&&!document.getElementById('vr-root')){rootElement();render();}});mainObserver.observe(m,{childList:true});}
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
  if(visible){if(contestMode()){deactivate();return;}indexMaterials([]);if(canView()){updateAxis();const request=seq;void fetchMaterials().then(data=>{if(visible&&request===seq&&canView()){indexMaterials(data.rows);fileLoadError=data.error||'';if(selectedEvent)updateAxis();}});}}
 });
}
window.PSICO_VACATION_REVIEW={show,close:deactivate,refresh:()=>{if(visible&&canView())load(semester,{force:true});},currentSemester:()=>semester};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});
else setup();
})();