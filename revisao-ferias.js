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
// Apenas durante o tutorial, reutiliza a revisão consultada recentemente.
let tourCache=null;
let uploadedFiles=[],fileIndex=new Map(),fileLoadError='';
let navObserver=null,mainObserver=null,monthSequence=0;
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
  root.addEventListener('click',handleClick);}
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
 visible=false;semester=null;loading=false;seq++;setActive(false);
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
function showOverview(){
 if(!visible||contestMode())return;
 seq++;semester=null;loading=false;events=[];openedMonth=null;selectedEvent=null;indexMaterials([]);fileLoadError='';
 render();scrollTop();
}
async function selectReview(id){
 if(!visible||!canView(id))return;
 if(semester===id&&document.querySelector('#vr-root .vr-months'))return;
 const snapshot=document.documentElement.classList.contains('pm-tour-running')&&tourCache?.semester===id&&Date.now()-tourCache.savedAt<120000?tourCache:null;
 seq++;semester=id;events=[];indexMaterials([]);fileLoadError='';openedMonth=null;selectedEvent=null;loading=false;
 if(snapshot){events=snapshot.events.slice();indexMaterials(snapshot.materials);fileLoadError=snapshot.fileLoadError;openedMonth=MONTHS[id][0];render();}
 else await load();
 if(visible&&semester===id)scrollTop();
}
function hero(){
 const which=semester===1?'Primeiro semestre':'Segundo semestre',count=events.length;
 const intro=semester===1?
  'Aproveite as férias para revisar os conteúdos mais importantes estudados no primeiro semestre. Relembre os principais assuntos pela linha do tempo e consulte os materiais relacionados. Para consultar outro período, volte à lista de revisões.':
  'Aproveite as férias para revisar os conteúdos mais importantes estudados no segundo semestre. Relembre os principais assuntos pela linha do tempo e consulte os materiais relacionados. Para consultar outro período, volte à lista de revisões.';
 return '<header class="vr-hero">'+
  '<div class="vr-hero-grid"><div class="vr-hero-main">'+
  '<div class="vr-overline"><span class="vr-dot-kicker" aria-hidden="true"></span> PSICOTECA / ARQUIVO DE APRENDIZAGENS</div>'+
  '<span class="vr-hero-eyebrow">Revisão de Férias · 2026</span>'+
  '<h1>O que vale<br><em>levar adiante.</em></h1>'+
  '<p>'+intro+'</p>'+
  '<div class="vr-hero-bottom"><span class="vr-year"><span aria-hidden="true">✦</span> '+which+'</span>'+
  '<span class="vr-hint">'+(count?count+' momentos selecionados':'Novos marcos em preparação')+'</span></div>'+
  '</div><div class="vr-hero-art" aria-hidden="true"><span class="vr-art-ring vr-art-ring-one"></span>'+
  '<span class="vr-art-ring vr-art-ring-two"></span><span class="vr-art-ring vr-art-ring-three"></span>'+
  '<span class="vr-art-symbol">Ψ</span><span class="vr-art-annotation">MEMÓRIA / PERCURSO / CONEXÕES</span></div></div></header>';
}
function monthsHTML(){
 const months=MONTHS[semester],openedIndex=months.indexOf(openedMonth);
 return '<section class="vr-months-wrap"><div class="vr-months-intro">'+
 '<div><span class="vr-section-kicker">01 — EXPLORE O PERCURSO</span><h2>Uma história em quatro capítulos.</h2>'+
 '<p>O primeiro mês já está aberto. Selecione outro mês para continuar; só um capítulo fica aberto por vez.</p></div>'+
 '<span class="vr-timeline-year">2026</span></div>'+
 '<nav class="vr-months" style="--vr-progress:'+(openedIndex<0?0:(openedIndex/(months.length-1)*100))+'%" aria-label="Meses do '+(semester===1?'primeiro':'segundo')+' semestre">'+
 months.map((m,i)=>{
  const total=events.filter(e=>monthOf(e)===m).length,on=openedMonth===m;
  return '<button type="button" class="vr-month'+(on?' is-active':'')+'" data-vr-month="'+m+'" aria-expanded="'+on+'" aria-controls="vr-panel-'+m+'">'+
   '<span class="vr-month-index">CAPÍTULO 0'+(i+1)+'</span><span class="vr-month-orb" aria-hidden="true"><span></span></span>'+
   '<strong>'+MONTH_NAME[m]+'</strong><small>'+total+' '+plural(total,'momento','momentos')+'</small></button>';
 }).join('')+'</nav>'+
 months.map(m=>'<div class="vr-expand-shell'+(openedMonth===m?' is-open':'')+'" id="vr-panel-'+m+'" aria-hidden="'+(openedMonth!==m)+'">'+
  '<div class="vr-expand-clip"'+(openedMonth===m?'':' inert')+'><div class="vr-month-detail">'+monthHTML(m)+'</div></div></div>').join('')+
 '</section>';
}
function monthHTML(month){
 const monthEvents=events.filter(e=>monthOf(e)===month).sort((a,b)=>a.event_date.localeCompare(b.event_date)||a.subject.localeCompare(b.subject));
 if(!monthEvents.length)return '<div class="vr-month-detail-head"><div><span class="vr-section-kicker">CAPÍTULO DO SEMESTRE</span><h3>'+MONTH_NAME[month]+'</h3></div></div>'+
  '<div class="vr-empty"><span aria-hidden="true">✧</span><strong>Este capítulo ainda está em construção.</strong><p>Os marcos deste mês serão adicionados depois da conferência dos cronogramas e materiais.</p></div>';
 return '<div class="vr-month-detail-head"><div><span class="vr-section-kicker">CAPÍTULO / '+MONTH_SHORT[month]+' 2026</span><h3>'+MONTH_NAME[month]+'</h3>'+
 '<p>Momentos marcantes de aprendizagem, organizados por data.</p></div>'+
 '<span class="vr-count">'+String(monthEvents.length).padStart(2,'0')+' MOMENTOS</span></div>'+
 '<div class="vr-story-layout"><div class="vr-story-list" aria-label="Conteúdos estudados em '+MONTH_NAME[month]+'">'+
 monthEvents.map((e,i)=>{
  const col=colorFor(e.subject),abbr=SUBJECTS[e.subject]?.[2]||e.subject,on=selectedEvent===e.id;
  return '<button type="button" class="vr-event'+(on?' is-selected':'')+'" data-vr-event="'+esc(e.id)+'" data-major="'+(e.intensity==='major')+'" style="--vr-color:'+esc(col)+';--vr-order:'+i+'" title="'+esc(e.title)+'" aria-label="'+esc(dateLabel(e)+' · '+abbr+' · '+e.title)+'" aria-expanded="'+on+'">'+
   '<span class="vr-event-marker" aria-hidden="true"><span class="vr-event-orb"></span></span>'+
   '<span class="vr-event-content"><span class="vr-event-kicker"><span class="vr-event-date">'+dateLabel(e)+'</span><span class="vr-event-subject">'+esc(abbr)+'</span>'+
   (e.intensity==='major'?'<span class="vr-event-important">ESSENCIAL</span>':'')+'</span>'+
   '<span class="vr-event-title">'+esc(e.title)+'</span><span class="vr-event-caption">'+esc(e.importance.slice(0,105))+(e.importance.length>105?'…':'')+'</span></span>'+
   '<span class="vr-event-arrow" aria-hidden="true">↗</span></button>';
 }).join('')+'</div>'+
 '<div class="vr-story-preview" id="vrSelectedCard-'+month+'">'+(selectedEvent?eventHTML(monthEvents.find(e=>e.id===selectedEvent)):emptyPreview())+'</div></div>';
}
function emptyPreview(){
 return '<div class="vr-preview-empty"><span class="vr-preview-icon" aria-hidden="true">✳</span>'+
 '<span class="vr-preview-label">SEU PRÓXIMO CLIQUE</span><h4>Um ponto.<br>Uma descoberta.</h4>'+
 '<p>Selecione um marco na linha ao lado para explorar o conceito, entender sua importância e encontrar os materiais relacionados.</p>'+
 '<div class="vr-preview-foot"><span aria-hidden="true">↗</span> ESCOLHA UM MOMENTO</div></div>';
}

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
 const request=seq,event=events.find(x=>x.id===selectedEvent);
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
 if(contestMode()){deactivate();return;}
 const root=rootElement();if(!root)return;
 setActive(true);
 if(!canView()){root.innerHTML=overviewHTML();return;}
 if(loading){root.innerHTML=backHTML()+'<div class="vr-private"><h2>Preparando a linha do tempo…</h2><p>Conferindo os marcos selecionados.</p></div>';return;}
 root.innerHTML=backHTML()+hero()+monthsHTML();
}
async function load(){
 if(!visible||!canView())return;
 const request=++seq,reviewSemester=semester;loading=true;events=[];openedMonth=null;selectedEvent=null;render();
 try{
  const c=client();if(!c)throw new Error('A conta ainda não está conectada.');
  const [res,materials]=await Promise.all([
   c.from(TABLE).select('id,semester,subject,event_date,intensity,title,summary,importance,connection,material_names')
    .eq('semester',reviewSemester).order('event_date',{ascending:true}),
   c.from(UPLOAD_TABLE).select('resource_key,filename,display_title,file_subject,storage_path,publish_at')
    .order('resource_key')
  ]);
  if(!visible||request!==seq||!canView()||semester!==reviewSemester)return;
  if(res.error)throw res.error;
  if(materials.error){indexMaterials([]);fileLoadError='Não foi possível consultar os arquivos do acervo agora.';}
  else{indexMaterials(materials.data||[]);fileLoadError='';}
  events=res.data||[];
  // Inicia com março ou agosto aberto em qualquer tamanho de tela.
  openedMonth=MONTHS[semester][0];
  selectedEvent=null;
  loading=false;
  if(document.documentElement.classList.contains('pm-tour-running')){
   tourCache={semester,events:events.slice(),materials:materials.data||[],fileLoadError,savedAt:Date.now()};
  }
  render();
 }catch(error){
  if(request!==seq||!visible)return;
  loading=false;
  const root=rootElement();
  if(root)root.innerHTML=backHTML()+hero()+'<div class="vr-private"><h2>Não foi possível carregar a revisão</h2><p>'+esc(error.message||'Falha de conexão')+'</p></div>';
 }
}
async function show(requested){
 if(contestMode()){deactivate();return;}
 const id=Number(requested);
 const direct=canView(id);
 if(!visible){
  visible=true;semester=null;rootElement();setActive(true);
  window.dispatchEvent(new CustomEvent('uentzoul:route',{detail:{page:'vacation',semester:window.uentzoulCurrentRoute?.()?.semester||null}}));
 }else setActive(true);
 window.pmMobileDrawer?.close?.();updateNavStatus();
 if(direct){await selectReview(id);return;}
 if(semester!==null||!document.querySelector('#vr-root .vr-overview'))showOverview();
}
function setMonth(month){
 const shell=document.getElementById('vr-panel-'+month),months=MONTHS[semester];
 if(!shell||!months.includes(month)||!canView())return;
 const next=openedMonth===month?null:month;
 openedMonth=next;selectedEvent=null;
 const navRail=document.querySelector('.vr-months');
 if(navRail)navRail.style.setProperty('--vr-progress',next===null?'0%':(months.indexOf(next)/(months.length-1)*100)+'%');
 document.querySelectorAll('.vr-month').forEach(b=>{
  const on=Number(b.dataset.vrMonth)===next;
  b.classList.toggle('is-active',on);b.setAttribute('aria-expanded',String(on));
 });
 document.querySelectorAll('.vr-expand-shell').forEach(panel=>{
  const on=panel.id==='vr-panel-'+next;
  panel.classList.toggle('is-open',on);panel.setAttribute('aria-hidden',String(!on));
  const clip=panel.querySelector('.vr-expand-clip');if(clip)clip.inert=!on;
  const card=panel.querySelector('.vr-story-preview');
  if(card&&card.querySelector('.vr-card'))card.innerHTML=emptyPreview();
  panel.querySelectorAll('.vr-event').forEach(b=>{b.classList.remove('is-selected');b.setAttribute('aria-expanded','false');});
 });
}
function chooseEvent(id){
 const e=events.find(x=>x.id===id);if(!e||monthOf(e)!==openedMonth||!canView())return;
 selectedEvent=selectedEvent===id?null:id;
 const panel=document.getElementById('vr-panel-'+openedMonth);
 const preview=panel?.querySelector('.vr-story-preview');
 if(preview)preview.innerHTML=selectedEvent?eventHTML(e):emptyPreview();
 panel?.querySelectorAll('.vr-event').forEach(node=>{
  const on=node.dataset.vrEvent===selectedEvent;
  node.classList.toggle('is-selected',on);node.setAttribute('aria-expanded',String(on));
 });
 if(preview&&selectedEvent&&window.matchMedia('(max-width:820px)').matches){
  preview.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'});
 }
}
function handleClick(ev){
 const tile=ev.target.closest('[data-vr-semester]');
 if(tile){void selectReview(Number(tile.dataset.vrSemester));return;}
 if(ev.target.closest('[data-vr-overview]')){showOverview();return;}
 if(!canView())return;
 const month=ev.target.closest('[data-vr-month]');
 if(month){setMonth(Number(month.dataset.vrMonth));return;}
 const event=ev.target.closest('[data-vr-event]');
 if(event){chooseEvent(event.dataset.vrEvent);return;}
 if(ev.target.closest('[data-vr-close]')){
  selectedEvent=null;
  const panel=document.getElementById('vr-panel-'+openedMonth);
  const card=panel?.querySelector('.vr-story-preview');if(card)card.innerHTML=emptyPreview();
  panel?.querySelectorAll('.vr-event').forEach(b=>{b.classList.remove('is-selected');b.setAttribute('aria-expanded','false')});return;
 }
 const related=ev.target.closest('[data-vr-material]');
 if(related){void openMaterial(Number(related.dataset.vrMaterial));return;}
}
function setup(){
 navButton();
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
  const el=event.target.closest('#nav [data-page],#subjectNav .sidebtn,#semesterDropdown [data-semester],#semesterDropdown [data-concurso-select],#semesterCurrent');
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
  if(visible){if(contestMode()){deactivate();return;}if(canView()&&!events.length&&!loading)load();}
 });
}
window.PSICO_VACATION_REVIEW={show,close:deactivate,refresh:()=>{if(visible&&canView())load();},currentSemester:()=>semester};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});
else setup();
})();