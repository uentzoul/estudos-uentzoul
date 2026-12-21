/* PsicoTeca · tutorial guiado sobre os controles reais da página. */
(()=>{
'use strict';
if(window.__psicoSpotlightTour)return;
window.__psicoSpotlightTour=true;
const THIRD='2027/1',SECOND='2026/2';
const course='observacao';
const workTools=[
 ['docs','[data-do="library-doc"]','PsicoDocs','Escreva um fichamento ou trabalho, formate o texto e compartilhe o documento com colegas.','Leia documentos e faça edições rápidas no celular.','A edição de texto segue convenções do Microsoft Word e do Google Docs.'],
 ['deck','[data-do="library-deck"]','PsicoSlides','Crie uma apresentação e abra Design para escolher modelos. Depois, ajuste os slides e ensaie em tela cheia.','Abra os slides para ler ou ensaiar. Use um computador ou tablet para criar e editar.','O catálogo inclui modelos do Canva, inclusive alguns originalmente premium, além de temas do PowerPoint e Google Apresentações.'],
 ['notebook','[data-do="notebook"]','Caderno','Escolha a capa de uma matéria e use Editar para escrever, desenhar ou inserir notas. O Caderno tem um tutorial próprio.','O Caderno fica disponível no computador ou tablet. Lá você pode escrever, desenhar e organizar as folhas por matéria.'],
 ['focus','[data-do="focus"]','Concentração','Escolha quanto tempo quer estudar, defina as pausas e combine um ambiente com sons de fundo.','Ajuste o tempo de estudo e as pausas. Escolha um ambiente e os sons de fundo.'],
 ['mindmap','[data-do="mindmap"]','Mapas mentais','Coloque uma ideia no centro e ligue os conceitos relacionados. Reorganize o mapa ao revisar o assunto.','Consulte e amplie seus mapas no celular. Crie ou edite no computador ou tablet.'],
 ['class','[data-do="study"]','Modo Aula','Abra o material e o caderno lado a lado para fazer anotações enquanto acompanha a aula.','Use o computador ou tablet para acompanhar o material e escrever no caderno ao mesmo tempo.']
];
function expandGuide(mobile,logged,phone){
 const result=[];
 let section='Início';
 function add(page,tourScene,find,title,body,options={}){
  result.push({page,tourScene,find,title,body,section,semester:THIRD,baseIndex:40+result.length,...options});
 }
 add('home','welcome','.pt-welcome','Seu dia na PsicoTeca','Vamos usar o 3º semestre como exemplo. Avance em Próximo ou escolha uma etapa no menu acima. Ao sair, você volta ao seu semestre.',{fallback:'.home-brand-hero',baseIndex:0});
 if(mobile)add('home','menu-button','#pmMobileMenuToggle','O menu do site','Toque em ☰ para acessar as páginas e trocar de semestre. Você também pode abrir o menu deslizando para a direita.');
 add('home','semester','#semesterCurrent','Escolha o semestre',mobile?'No menu, escolha o semestre para mudar as disciplinas. Use Disciplinas para ir direto a uma matéria.':'Troque de semestre aqui. O botão Disciplinas no menu lateral abre uma lista de atalhos para as matérias do período.',{fallback:'#semesterSelector, .course-intro'});
 add('home','preferences',mobile?'#pmMobileTopbar .mobile-brand-actions':'.pt-home-actions','Conta, tema e avisos',logged?'Abra Minha conta para ver o perfil. O sino reúne avisos e convites. Use o botão de tema para alternar entre claro e escuro.':'Entre ou crie uma conta para acessar seu perfil e receber avisos pelo sino. Use o botão de tema para alternar entre claro e escuro.',{fallback:'.ps-home-account, #mobileProfileButton, .sidebar-theme-toggle, .pt-welcome'});
 add('home','today','.home-schedule','Aulas de hoje e próximas aulas','Confira a data e a turma. Cada bloco mostra o horário e abre a matéria. Ver semana leva à grade completa.',{tip:'Durante as aulas, a linha de horário indica o momento atual. Nos semestres anteriores, este espaço fica reservado.'});
 add('home','reading','.home-reading','Leitura do dia','Quando houver uma indicação, abra a leitura pelo título. Se houver mais de uma, expanda a lista. Biblioteca leva ao acervo.');
 add('home','news','.pt-news','Notícias da PUCRS','Use as setas para trocar o destaque. Abra uma notícia para consultar a fonte oficial ou use Ver todas para conferir os outros avisos.');
 if(mobile&&!q('#homeCourses [data-pt-list]')?.getClientRects().length)
  add('home','layout','#homeCourses .course-intro','Disciplinas do semestre','Abaixo das notícias estão as matérias do semestre escolhido. Deslize para ver os cartões. É aqui que você pode reabrir o tutorial.');
 else add('home','layout','#homeCourses [data-pt-list]','Cartões ou lista','Alterne entre a grade com capas e a lista compacta. As duas mostram as mesmas matérias do semestre.',{fallback:'#homeCourses .course-intro'});
 section='Disciplinas';
 add('home','course','#homeCourses [data-action="subject:observacao"]','Abra uma disciplina','Vamos usar Fundamentos e Técnicas em Observação e Entrevista, do 3º semestre. Abra a matéria para encontrar os materiais e as atividades.',{baseIndex:1,fallback:'#homeCourses .course-card-button'});
 const subject=(scene,selector,title,body,options={})=>add('subject',scene,selector,title,body,{subject:course,fallback:'.pt-directory, .subject-hub-hero',...options});
 subject('learn','.pt-group[aria-labelledby="ptGroup0"]','Aprender','Em Materiais e textos, procure slides e leituras. Estudos dirigidos traz perguntas comentadas. Em Podcasts, ouça os episódios da disciplina.',{tip:'Os materiais aparecem conforme são publicados. Quando houver uma atividade em andamento, procure Retomar de onde parei.'});
 subject('practice','.pt-group[aria-labelledby="ptGroup1"]','Praticar','Use Simulados para testar conhecimentos, Estudos de caso para treinar uma conversa e Conceitos em cena para acompanhar uma história ilustrada.');
 subject('review','.pt-group[aria-labelledby="ptGroup2"]','Revisar','Tente responder aos Flashcards antes de virar cada cartão. Em Conteúdos para revisar, consulte as explicações e os exemplos dos temas estudados.');
 section='Exemplos do 2º semestre';
 subject('interview','.ptc-cards [data-ptc-start="recado"]','Estudos de caso','Na disciplina de Psicologia da Família, você acompanha o caso de Teresa e escolhe uma de três respostas a cada fala. No fim, a devolutiva mostra as decisões importantes e as referências.',{semester:SECOND,subject:'familia',tab:'cases',fallback:'.ptc-cards button, .ptc-list',tip:'Cada matéria apresenta apenas as conversas relacionadas ao seu conteúdo.'});
 const example={semester:SECOND,subject:'meta'};
 subject('story','[data-ps-scene="meta"]','Conceitos em cena','Em Metapsicologia, abra “O que eu fiz de errado?” e acompanhe a conversa de Lia com a analista. O final explica como a transferência aparece na história.',example);
 subject('videos','.pt-directory a[href="metapsicologia-p2.html"]','Aulas gravadas','Em Metapsicologia, Aulas gravadas reúne os vídeos por capítulo. Abra o assunto que quer estudar e acompanhe a explicação.',example);
 subject('exams','.subject-sim-ready .sm-card','Simulados prontos e personalizados','Escolha uma prova pronta, responda e confira a correção. Com a conta conectada, você também pode criar um simulado e escolher a dificuldade e o número de questões.',{...example,tab:'tests',fallback:'.subject-sim-group .subject-sim-heading, #tests .sectiontop'});
 section='Agenda e biblioteca';
 add('calendar','agenda','.agenda-switch','Agenda e Horários','De volta ao 3º semestre. Alterne entre Provas e trabalhos, Horários de aula e Conteúdos das aulas. As datas e leituras aparecem conforme os cronogramas são publicados.',{tab:'horarios'});
 add('calendar','group','.schedule-toolbar','Confira sua turma',phone?'Escolha sua turma e toque no dia que quer consultar ou em Semana para ver a grade completa. A turma também define as aulas no Início.':'Selecione sua turma para consultar a sala e os horários da semana. A escolha também define as aulas que aparecem no Início.',{tab:'horarios',fallback:'.schedule-class-picker, .schedule-day'});
 add('books','library','.psb-categories','Biblioteca','Escolha Livros para consultar o acervo da PUCRS ou Artigos científicos para pesquisar em três bases sem precisar de vínculo acadêmico.',{tip:'O vínculo libera o acesso acadêmico. No dia a dia, não é necessário entrar com Outlook.',fallback:'#psbLibrary h1, #psbLibrary .psb-book, #psbLibrary, .academic-access'});
 section='Meu Espaço';
 const ordered=phone?[0,1,3,4,2,5]:[0,1,2,3,4,5];
 for(const i of ordered){
  const [key,workspaceTarget,name,body,short,tip]=workTools[i];
  add('workspace','workspace-'+key,'#psicoWorkspaceFrame',name,phone?short:body,{workspaceTarget,tip:logged?tip:i===0?'Entre na sua conta para guardar seus trabalhos em Meu Espaço.':undefined});
 }
 section='Comunidade e recursos';
 if(!q('#nav [data-page="messages"]')?.hidden){
  add('messages',logged?'communication':'guest-message',logged?'.dm-list-head':'.dm-login-panel', 'Comunicação',logged?'Pesquise um colega para conversar em particular, crie um grupo ou abra o Chat Geral. Dentro da conversa, compartilhe materiais e atividades.':'Entre na conta para conversar com colegas, criar grupos de estudo, participar do Chat Geral e compartilhar materiais.',{fallback:'.dm-channel-tabs, .dm-list, .dm-login-panel, .dm-chat-head'});
 }
 add('vacation','vacation-months','#vr-root .vr-semester-grid','Revisão de Férias: escolha o semestre','Escolha o cartão do 1º ou do 2º semestre para rever o que estudou na linha do tempo, sem trocar o semestre do site.',{baseIndex:16,fallback:'#vr-root .vr-overview, #navVacationReview'});
 add('vacation','vacation-materials','#vr-root .vr-axis-segment.is-expanded','Explore a linha do tempo',phone?'Em agosto do 2º semestre, os assuntos aparecem por data e disciplina. Toque em um deles para abrir a explicação e os materiais.':'Veja agosto do 2º semestre. Escolha um ponto colorido para abrir a explicação do tema e consultar os materiais disponíveis.',{baseIndex:17,fallback:'#vr-root .vr-axis-scroll, #vr-root .vr-months'});
 add('home','extras-games','#navExtrasGames','Extras',phone?'Os jogos de Extras ficam disponíveis no computador ou tablet. Entre na conta nesses aparelhos para jogar.':'Entre na conta e abra Extras para jogar. No PSICO, comece a digitar sem clicar no tabuleiro. Para mudar de jogo, use as abas.',{drawer:mobile,fallback:'#siteSidebar'});
 add('settings','settings','.sh-section','Configurações','Gerencie seu perfil, a aparência, a privacidade e as conexões disponíveis, como e-mail acadêmico e Google Drive.',{fallback:'.sh-header, #main h1'});
 add('help','help','.sh-header','Ajuda e suporte','Consulte os guias em Ajuda. Para enviar uma ideia ou avisar sobre um problema, use “Dê uma sugestão ou relate um erro” no fim do menu.',{fallback:'#main h1, #navHelp'});
 add('home','finish','#pmTourLaunch','Tudo pronto','Ao concluir, você volta ao semestre que estava usando. Para rever uma ferramenta, abra Tutorial e escolha a etapa pelo menu no topo.',{fallback:'#homeCourses .course-intro'});
 return result.filter(step=>step.page!=='ai');
}
function workspaceCard(step){
 const frame=byId('psicoWorkspaceFrame');if(!frame||!step.workspaceTarget)return null;
 try{
  const target=frame.contentDocument?.querySelector(step.workspaceTarget);if(!target||target.getBoundingClientRect().width<=0)return null;
  const translated=()=>{const outer=frame.getBoundingClientRect(),inner=target.getBoundingClientRect();const left=outer.left+inner.left,top=outer.top+inner.top;return {left,top,right:left+inner.width,bottom:top+inner.height,width:inner.width,height:inner.height}};
  return {getBoundingClientRect:translated,matches:()=>false,scrollIntoView:options=>target.scrollIntoView(options)};
 }catch(_){return null}
}
function prepareWorkspace(step){
 navigate('workspace');
 return new Promise(resolve=>{
  let count=0;
  const check=()=>{
   if(!active||runSteps[index]!==step){resolve();return}
   const frame=byId('psicoWorkspaceFrame');
   try{
    const target=frame?.contentDocument?.querySelector(step.workspaceTarget);
    if(target&&target.getBoundingClientRect().width){target.scrollIntoView({block:tourMobile?'start':'center',behavior:'instant'});resolve();return;}
   }catch(_){}
   if(++count>=24){resolve();return}
   setTimeout(check,80);
  };check();
 });
}

const byId=id=>document.getElementById(id);
const q=s=>document.querySelector(s);
let active=false,index=0,lastFocus=null,originSemester=null,originalScroll=0;
let runSteps=[],tourMobile=false,tourLoggedIn=false;
const isLoggedIn=()=>!!window.uentzoulAIAuth?.user?.();
const originalIndex=()=>Number.isInteger(runSteps[index]?.baseIndex)?runSteps[index].baseIndex:index;
const tourScene=()=>runSteps[index]?.tourScene||'';
let shell=null,spot=null,sidebarSpot=null,balloon=null,fadeTimer=0,frame=0,stepSerial=0;
let lastRect=null,pendingScroll=false;
let mobilePositionAttempts=0, mobileScrollSerial=0, mobileScrollFrame=0;
const margin=8;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FIRST_VISIT_KEY='pm-tour-opened-v2';
function isFirstVisit(){
 try{return localStorage.getItem(FIRST_VISIT_KEY)!=='1'}catch(_){return false}
}
function markTourOpened(){
 try{localStorage.setItem(FIRST_VISIT_KEY,'1')}catch(_){}
 byId('pmTourEntry')?.classList.remove('is-first-visit');
}
function mainReady(){return !!q('#main #homeCourses .course-intro')}
function insertEntry(){
 if(!mainReady())return;
 const intro=q('#main #homeCourses .course-intro');
 let entry=byId('pmTourEntry');
 if(!entry){
  entry=document.createElement('div');entry.id='pmTourEntry';entry.className='pm-tour-entry';
  entry.innerHTML='<button type="button" id="pmTourLaunch" class="pm-tour-launch" aria-label="Iniciar tutorial guiado do site"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v15H6.5A2.5 2.5 0 0 1 4 16.5zM4 16.5A2.5 2.5 0 0 1 6.5 14H20M8 8h8"/></svg><span>Tutorial</span></button>';
 }
 entry.classList.toggle('is-first-visit',isFirstVisit());
 // Keep the same reserved header row on every viewport.
 if(entry.parentNode!==intro)intro.appendChild(entry);
}
function build(){
 if(shell)return;
 shell=document.createElement('div');shell.id='pmSpotlight';shell.className='pm-spotlight';shell.hidden=true;
 shell.innerHTML='<svg class="pm-spotlight-svg" aria-hidden="true" preserveAspectRatio="none"><path class="pm-spotlight-path" fill-rule="evenodd"></path></svg>'+
 '<div class="pm-spotlight-interaction-shield" aria-hidden="true"></div>'+
 '<div class="pm-spotlight-ring" aria-hidden="true"></div>'+
 '<section class="pm-spotlight-popover" role="dialog" aria-modal="true" aria-labelledby="pmSpotlightTitle" tabindex="-1">'+
 '<div class="pm-spotlight-head"><span class="pm-spotlight-kicker" aria-label="TOUR PELA PSICOTECA"><span class="pm-jump-name" aria-hidden="true"></span><select class="pm-spotlight-jump" aria-label="Ir para uma etapa do tutorial"></select></span><span class="pm-spotlight-period"></span><button type="button" class="pm-spotlight-close" data-pmtour="close" aria-label="Fechar tutorial">×</button></div>'+
 '<h2 id="pmSpotlightTitle" aria-live="polite" aria-atomic="true"></h2><div class="pm-spotlight-copy" tabindex="0" aria-label="Explicação da etapa"><p class="pm-spotlight-body"></p><p class="pm-spotlight-tip"></p></div>'+
 '<div class="pm-spotlight-track"><span></span></div>'+
 '<div class="pm-spotlight-actions"><button type="button" class="pm-spotlight-skip" data-pmtour="close">Pular</button><span class="pm-spotlight-counter"></span>'+
 '<button type="button" class="pm-spotlight-back" data-pmtour="back">Voltar</button>'+
 '<button type="button" class="pm-spotlight-next" data-pmtour="next">Próximo <span aria-hidden="true">→</span></button></div></section>';
 shell.querySelector('.pm-spotlight-jump').addEventListener('change',event=>show(Number(event.target.value)));
 document.body.appendChild(shell);
 sidebarSpot=document.createElement('div');sidebarSpot.className='pm-spotlight-sidebar-ring';sidebarSpot.setAttribute('aria-hidden','true');shell.appendChild(sidebarSpot);
 spot=shell.querySelector('.pm-spotlight-ring');
 balloon=shell.querySelector('.pm-spotlight-popover');
}
function page(){return window.uentzoulCurrentRoute?.()?.page||q('#nav [data-page].active')?.dataset.page||''}
function navigate(p){
 if(page()===p&&!q('#main.vr-active'))return;
 const btn=q('#nav [data-page="'+p+'"]');
 if(btn)btn.click();
}
function targetNode(selector){
 if(!selector)return null;
 const node=q(selector);
 if(!node)return null;
 const rect=node.getBoundingClientRect();
 return rect.width>0&&rect.height>0?node:null;
}
function available(selector){
 if(!selector)return null;
 const n=q(selector);
 if(!n)return null;
 const r=n.getBoundingClientRect();
 // Não destacar elementos que ficam fora da largura visível do celular.
 return r.width>0&&r.height>0&&r.right>2&&r.left<innerWidth-2?n:null;
}
function selectSemester(id){
 const current=window.uentzoulCurrentRoute?.()?.semester||q('.semester-option[aria-current="true"]')?.dataset.semester;
 if(id&&current!==id)q('.semester-option[data-semester="'+id+'"]')?.click();
}
function chooseSubject(subject){
 const route=window.uentzoulCurrentRoute?.();
 if(route?.page==='subject'&&route.subject===subject){
  q('#main [data-action="subjectArea:home"]')?.click();
  return;
 }
 navigate('home');
 const selector='[data-action="subject:'+subject+'"]';
 (q('#homeCourses '+selector)||q('#subjectNav '+selector))?.click();
}
function prep(step){
 if(step.page!=='vacation'&&q('#main.vr-active'))window.PSICO_VACATION_REVIEW?.close?.();
 if(tourMobile&&!step.drawer&&step.tourScene!=='semester')window.pmMobileDrawer?.close?.();
 selectSemester(step.semester);
 if(step.workspaceTarget)return prepareWorkspace(step);
 if(step.page==='vacation'){
  // Comunicação e Meu Espaço têm painéis fixos próprios. Saia deles antes de abrir a revisão.
  if(!q('#main.vr-active'))navigate('home');
  const overview=step.tourScene==='vacation-months';
  const alreadyOpen=!!q(overview?'#main.vr-active #vr-root .vr-semester-grid':'#main.vr-active #vr-root .vr-months');
  const ready=alreadyOpen?Promise.resolve():new Promise((resolve,reject)=>{
   let attempts=0;
   const start=()=>{
    const api=window.PSICO_VACATION_REVIEW;
    if(!active||runSteps[index]!==step){resolve();return;}
    if(api?.show){const period=window.uentzoulCurrentRoute?.()?.semester==='2026/1'?1:2;Promise.resolve(overview?api.show():api.show(period)).then(resolve,reject);return;}
    if(attempts++>=12){resolve();return;}
    setTimeout(start,90);
   };
   start();
  });
  return ready.then(()=>{
   if(!active||runSteps[index]!==step)return;
   if(step.tourScene==='vacation-materials'){
    const firstMonth=window.PSICO_VACATION_REVIEW?.currentSemester?.()===1?3:8;
    const month=q('#vr-root [data-vr-month="'+firstMonth+'"]');
    if(month&&month.getAttribute('aria-expanded')!=='true')month.click();
   }
  });
 }
 if(step.page==='subject'){
  chooseSubject(step.subject);
  if(step.tab)q('#main .pt-directory [data-action="subjectArea:'+step.tab+'"]')?.click();
 }else{
  navigate(step.page);
  if(step.page==='calendar'&&step.tab){
   const view=q('#main .agenda-switch [data-action="agenda-tab:'+step.tab+'"]');
   if(view&&view.getAttribute('aria-selected')!=='true')view.click();
  }
 }
}
function findNode(step){
 if(step.workspaceTarget){const node=workspaceCard(step);if(node)return {node,login:false};}
 let node=targetNode('#main '+step.find)||targetNode(step.find);
 if(tourMobile&&node){
  if(node.matches('.subject-hub-menu'))node=targetNode('#main .subject-hub-menu .subject-hub-card')||node;

  if(node.matches('.ge-generator'))node=targetNode('#main .ge-generator button, #main .ge-generator select')||node;
 }
 if(node)return {node,login:false};
 const substitute=step.fallback?step.fallback.split(',').map(x=>x.trim()).map(x=>targetNode('#main '+x)||targetNode(x)).find(Boolean):null;
 const login=step.page==='messages'?targetNode('#main .dm-login-panel [data-account-action="open"]')||targetNode('#main .dm-login-panel'):null;
 const fallback=substitute||login||available('#nav [data-page="'+step.page+'"]')||targetNode('#main > :first-child')||available('.dashboard-hero');
 return {node:fallback,login:!!login&&!substitute};
}
function currentRect(node){
 if(!node)return {left:innerWidth/2-75,top:innerHeight/2-30,width:150,height:60,right:innerWidth/2+75,bottom:innerHeight/2+30};
 const r=node.getBoundingClientRect();
 const x=clamp(r.left-margin,6,innerWidth-24);
 const y=clamp(r.top-margin,6,innerHeight-24);
 const right=clamp(r.right+margin,x+16,innerWidth-6);
 const bottom=clamp(r.bottom+margin,y+16,innerHeight-6);
 return {left:x,top:y,width:right-x,height:bottom-y,right,bottom};
}
function sidebarNode(step){
 if(!step)return null;
 if(step.page==='vacation')return available('#navVacationReview');
 if(step.tourScene==='preferences')return available('.sidebar-theme-toggle');
 if(step.tourScene==='semester')return available('#ptSubjects');
 if(step.tourScene==='extras-games')return null;
 if(step.page==='subject'){
  return available('#ptSubjects');
 }
 return available('#nav [data-page="'+step.page+'"]');
}
function updateSidebarHighlight(step){
 document.querySelectorAll('#nav .pm-tour-nav-current,#ptSubjects.pm-tour-nav-current').forEach(el=>el.classList.remove('pm-tour-nav-current'));
 document.querySelectorAll('.pm-tour-day-lesson').forEach(el=>el.classList.remove('pm-tour-day-lesson'));
 const node=sidebarNode(step);
 if(node)node.classList.add('pm-tour-nav-current');
 if(!node)return null;
 const r=node.getBoundingClientRect();
 // No mobile o menu pode estar recolhido: não desenhar um falso recorte na borda.
 if(r.right<=0||r.left>=innerWidth||r.bottom<=0||r.top>=innerHeight)return null;
 return node;
}
function cutout(r,sideRect){
 const w=innerWidth,h=innerHeight,rad=Math.min(15,r.width/3,r.height/3);
 const x=r.left,y=r.top,rx=r.right,by=r.bottom;
 let path='M 0 0 H '+w+' V '+h+' H 0 Z '+
 'M '+(x+rad)+' '+y+' H '+(rx-rad)+' Q '+rx+' '+y+' '+rx+' '+(y+rad)+
 ' V '+(by-rad)+' Q '+rx+' '+by+' '+(rx-rad)+' '+by+
 ' H '+(x+rad)+' Q '+x+' '+by+' '+x+' '+(by-rad)+
 ' V '+(y+rad)+' Q '+x+' '+y+' '+(x+rad)+' '+y+' Z';
 if(sideRect){
  const a=sideRect,rr=Math.min(11,a.width/3,a.height/3);
  path+=' M '+(a.left+rr)+' '+a.top+' H '+(a.right-rr)+' Q '+a.right+' '+a.top+' '+a.right+' '+(a.top+rr)+
  ' V '+(a.bottom-rr)+' Q '+a.right+' '+a.bottom+' '+(a.right-rr)+' '+a.bottom+
  ' H '+(a.left+rr)+' Q '+a.left+' '+a.bottom+' '+a.left+' '+(a.bottom-rr)+
  ' V '+(a.top+rr)+' Q '+a.left+' '+a.top+' '+(a.left+rr)+' '+a.top+' Z';
 }
 shell.querySelector('.pm-spotlight-svg').setAttribute('viewBox','0 0 '+w+' '+h);
 shell.querySelector('.pm-spotlight-path').setAttribute('d',path);
 spot.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;';
 if(sidebarSpot){sidebarSpot.hidden=!sideRect;if(sideRect)sidebarSpot.style.cssText='left:'+sideRect.left+'px;top:'+sideRect.top+'px;width:'+sideRect.width+'px;height:'+sideRect.height+'px;';}
}
function positionPopover(r){
 const w=document.documentElement.clientWidth,h=innerHeight;
 if(tourMobile){
  balloon.style.width='';balloon.style.left='';balloon.style.top='';balloon.style.bottom='';
  balloon.dataset.side='dock';return;
 }
 balloon.style.bottom='';balloon.style.width='';
 const pop=balloon.getBoundingClientRect(),pw=pop.width,ph=pop.height,gap=16,pad=12;
 const cx=(r.left+r.right-pw)/2,cy=(r.top+r.bottom-ph)/2;
 const candidates=[
  {side:'right',x:r.right+gap,y:cy},
  {side:'left',x:r.left-pw-gap,y:cy},
  {side:'bottom',x:cx,y:r.bottom+gap},
  {side:'top',x:cx,y:r.top-ph-gap}
 ].map(c=>{
  const x=clamp(c.x,pad,Math.max(pad,w-pw-pad)),y=clamp(c.y,pad,Math.max(pad,h-ph-pad));
  const overlap=Math.max(0,Math.min(x+pw,r.right)-Math.max(x,r.left))*Math.max(0,Math.min(y+ph,r.bottom)-Math.max(y,r.top));
  return {...c,x,y,score:overlap*100+Math.abs(x-c.x)+Math.abs(y-c.y)};
 }).sort((a,b)=>a.score-b.score);
 const best=candidates[0];
 balloon.dataset.side=best.side;
 balloon.style.left=Math.round(best.x)+'px';balloon.style.top=Math.round(best.y)+'px';
}
function mobileShowcase(){
 const popup=balloon.getBoundingClientRect();
 const bar=available('#pmMobileTopbar');
 const headerBottom=bar?bar.getBoundingClientRect().bottom:0;
 const drawerOpen=document.body.classList.contains('pm-mobile-menu-open');
 const header=bar?Math.max(bar.offsetHeight,headerBottom):0;
 const top=drawerOpen?12:clamp(header>0?header+8:12,12,Math.max(12,innerHeight*.38));
 const bottom=Math.max(top+48,popup.top-14);
 return {top,bottom};
}
// Mede elementos completos, inclusive quando o espaço livre comporta só parte da lista.
function groupRect(items){
 const boxes=items.filter(Boolean).map(el=>el.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
 if(!boxes.length)return null;
 const left=Math.min(...boxes.map(r=>r.left)),right=Math.max(...boxes.map(r=>r.right));
 const top=Math.min(...boxes.map(r=>r.top)),bottom=Math.max(...boxes.map(r=>r.bottom));
 return {left,top,right,bottom,width:right-left,height:bottom-top};
}
function fitsBeside(r){
 return Math.max(r.left,document.documentElement.clientWidth-r.right)>=balloon.offsetWidth+margin+28;
}
function freeHeight(mobile,r){
 if(mobile){
  const zone=mobileShowcase();
  return zone.bottom-zone.top-20;
 }
 return innerHeight-2*(margin+12)-(r&&fitsBeside(r)?0:balloon.offsetHeight+20);
}
function fitReview(node,mobile){
 if(!node.closest?.('#vr-root'))return;
 const room=freeHeight(mobile,null);
 if(tourScene()==='vacation-months'){
  node.style.setProperty('--pm-room',Math.max(140,room)+'px');
  return;
 }
 if(!node.matches('.vr-axis-segment.is-expanded'))return;
 if(node.closest('[data-phone="true"]')){
  if(mobile){
   const stage=node.closest('.vr-axis-stage');
   const zone=mobileShowcase();
   const height=targetVisualBounds(node,true).height;
   stage?.style.setProperty('--pm-stage-top',Math.floor(zone.top+Math.max(12,(zone.bottom-zone.top-height)/2))+'px');
  }
  return;
 }
 const points=node.querySelectorAll('[data-vr-event]');
 const count=Math.max(2,Math.floor((node.clientWidth-14)/120));
 points.forEach((el,i)=>el.toggleAttribute('data-pm-omit',i>=count));
 node.removeAttribute('data-pm-compact');
 if(node.offsetHeight>room||node.clientWidth<900)node.setAttribute('data-pm-compact','');
}
function targetVisualBounds(node,mobile){
 const r=node.getBoundingClientRect();
 const room=freeHeight(mobile,r);
 const scene=tourScene();
 if(r.height<=room)return r;
 if(scene==='vacation-materials'&&node.closest?.('[data-phone="true"]')){
  const items=[node.querySelector('.vr-axis-month')];
  for(const row of node.querySelectorAll('[data-vr-event]')){
   if(items.length>1&&groupRect([...items,row]).height>room)break;
   items.push(row);
  }
  return groupRect(items)||r;
 }
 const groups={
  library:['.academic-access-domain,.academic-access-actions','.academic-access-domain,.academic-microsoft','#academicAccessTitle'],
  news:['.pt-news-header,.pt-lead','.pt-lead'],
  today:['.home-day-head,.home-time-plot','.home-day-head'],
  settings:['h2,button:first-of-type','h2'],
  'guest-message':['h1,h2,p','button']
 };
 for(const selector of groups[scene]||[]){
  const region=groupRect([...node.querySelectorAll(selector)]);
  if(region&&region.height<=room)return region;
 }
 return r;
}
// Reserva espaço para a explicação acima ou abaixo de alvos largos.
function placeDesktopTarget(node){
 if(['semester','preferences','extras-games'].includes(tourScene()))return;
 const r=targetVisualBounds(node,false),inset=margin+12;
 const side=fitsBeside(r),panel=side?0:balloon.offsetHeight+20;
 const minTop=inset,maxBottom=innerHeight-inset;
 const hasRoom=side||r.top>=minTop+panel||r.bottom<=maxBottom-panel;
 if(r.top>=minTop&&r.bottom<=maxBottom&&hasRoom)return;
 const space=Math.max(0,maxBottom-minTop-panel-r.height);
 const above=r.top>innerHeight/2&&window.scrollY+r.top>=minTop+panel;
 const desired=minTop+(above?panel:0)+space/2;
 const next=Math.max(0,window.scrollY+r.top-desired);
 if(next>document.documentElement.scrollHeight-innerHeight+1)
  document.documentElement.setAttribute('data-pm-reserve','');
 window.scrollTo({top:next,behavior:'instant'});
}
function clipVisualBounds(r,zone){
 const left=clamp(r.left-5,6,innerWidth-26);
 const right=clamp(r.right+5,left+16,innerWidth-6);
 const top=clamp(r.top-5,zone.top,zone.bottom-12);
 const bottom=clamp(r.bottom+5,top+12,zone.bottom);
 return {left,right,top,bottom,width:right-left,height:bottom-top};
}
function cancelMobileScroll(){
 // Um passo novo nunca herda a animação ou o callback de rolagem anterior.
 ++mobileScrollSerial;
 if(mobileScrollFrame)cancelAnimationFrame(mobileScrollFrame);
 mobileScrollFrame=0;
 pendingScroll=false;
}
function positionMobileTarget(node){
 // O Safari oscilava ao usar scroll suave mais correção tardia, sobretudo
 // nos passos 6/22 e 9/22. Reposiciona uma única vez antes de mostrar o recorte.
 if(['menu-button','menu-list','preferences','semester','extras-games'].includes(tourScene()))return;
 if(mobilePositionAttempts>0)return;
 const zone=mobileShowcase(),r=targetVisualBounds(node,true),room=zone.bottom-zone.top;
 if(room<50)return;
 const desired=zone.top+Math.max(10,(room-r.height)/2);
 const delta=r.top-desired;
 if(Math.abs(delta)<4)return;
 const maxScroll=document.documentElement.scrollHeight-innerHeight;
 const next=clamp(window.scrollY+delta,0,Math.max(0,maxScroll));
 if(Math.abs(next-window.scrollY)<3)return;
 mobilePositionAttempts=1;
 ++mobileScrollSerial;
 window.scrollTo({top:next,behavior:'instant'});
}
function layout(scrollTarget=false){
 if(!active||!shell||shell.hidden||document.documentElement.dataset.pmTourPreparing==='true')return;
 // Ao abrir a Revisão de Férias, a API pode mostrar um carregador por alguns
 // instantes. Nunca desenhar o recorte ao redor desse carregador transitório.
 // O destaque real aparece depois que os meses terminarem de carregar.
 if(runSteps[index]?.page==='vacation'&&!q(runSteps[index].tourScene==='vacation-months'?'#main #vr-root .vr-semester-grid':'#main #vr-root .vr-months')){
  spot.style.display='none';
  const w=innerWidth,h=innerHeight;
  shell.querySelector('.pm-spotlight-svg').setAttribute('viewBox','0 0 '+w+' '+h);
  shell.querySelector('.pm-spotlight-path').setAttribute('d','M 0 0 H '+w+' V '+h+' H 0 Z');
  if(sidebarSpot)sidebarSpot.hidden=true;
  return;
 }
 const found=findNode(runSteps[index]),node=found.node;
 if(!node){
  spot.style.display='none';if(sidebarSpot)sidebarSpot.hidden=true;
  shell.querySelector('.pm-spotlight-svg').setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);
  shell.querySelector('.pm-spotlight-path').setAttribute('d','M 0 0 H '+innerWidth+' V '+innerHeight+' H 0 Z');
  if(tourMobile)positionPopover(null);else positionPopover({left:innerWidth/2,right:innerWidth/2,top:innerHeight/2,bottom:innerHeight/2,width:0,height:0});
  return;
 }
 if(originalIndex()===7&&node.matches('.agenda-classrow'))node.classList.add('pm-tour-day-lesson');
 const mobile=tourMobile;
 if(scrollTarget&&runSteps[index].page==='vacation')fitReview(node,mobile);
 if(mobile){
  positionPopover(null);
  if(scrollTarget&&tourScene()==='extras-games'){
   const gap=node.getBoundingClientRect().bottom-balloon.getBoundingClientRect().top+30;
   if(gap>0){
    let list=node.parentElement;
    while(list&&list!==document.body&&list.scrollHeight<=list.clientHeight)list=list.parentElement;
    if(list&&list!==document.body)list.scrollTop+=gap;
   }
  }
  const fixedList=tourScene()==='vacation-materials'&&node.closest?.('#vr-root[data-phone="true"]');
  if(scrollTarget&&!pendingScroll&&!fixedList)positionMobileTarget(node);
 }else if(scrollTarget)placeDesktopTarget(node);
 const zone=mobile?mobileShowcase():null;
 const visual=targetVisualBounds(node,mobile);
 const fixedMobile=['menu-button','menu-list','preferences','semester','extras-games'].includes(tourScene());
 if(mobile&&!fixedMobile&&(visual.bottom<zone.top+4||visual.top>zone.bottom-4)){
  // Alvo fora do espaço visível: não destaque um recorte falso.
  spot.style.display='none';
  shell.querySelector('.pm-spotlight-svg').setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);
  shell.querySelector('.pm-spotlight-path').setAttribute('d','M 0 0 H '+innerWidth+' V '+innerHeight+' H 0 Z');
  if(sidebarSpot)sidebarSpot.hidden=true;
  return;
 }
 spot.style.display='';
 let r;
 if(mobile&&tourScene()==='menu-list'){
  const side=node.getBoundingClientRect(),popup=balloon.getBoundingClientRect();
  const left=clamp(side.left+6,6,innerWidth-40),right=clamp(side.right-6,left+24,innerWidth-6);
  const top=clamp(side.top+8,6,innerHeight-90);
  const bottom=clamp(Math.min(side.bottom-8,popup.top-12),top+40,innerHeight-6);
  r={left,right,top,bottom,width:right-left,height:bottom-top};
 }else if(mobile&&['menu-button','semester','preferences','extras-games'].includes(tourScene())){
  r=currentRect(node);
 }else if(mobile)r=clipVisualBounds(visual,zone);
 else r=currentRect({getBoundingClientRect:()=>visual});
 lastRect=r;
 const navNode=updateSidebarHighlight(runSteps[index]);
 if(originalIndex()===7&&node.matches('.agenda-classrow'))node.classList.add('pm-tour-day-lesson');
 if(!mobile)positionPopover(r);
 const navRect=!mobile&&navNode?currentRect(navNode):null;
 const overlap=navRect&&navRect.left<r.right&&navRect.right>r.left&&navRect.top<r.bottom&&navRect.bottom>r.top;
 const popup=balloon.getBoundingClientRect();
 const covered=navRect&&navRect.left<popup.right&&navRect.right>popup.left&&navRect.top<popup.bottom&&navRect.bottom>popup.top;
 cutout(r,overlap||covered?null:navRect);
}

function renderCopy(step){
 shell.querySelector('.pm-spotlight-jump').value=String(index);
 shell.querySelector('.pm-jump-name').textContent=step.section;
 shell.querySelector('.pm-spotlight-period').textContent=step.page==='vacation'?'Férias':step.semester===SECOND?'2º semestre':'3º semestre';
 shell.querySelector('#pmSpotlightTitle').textContent=step.title;
 const mobile=tourMobile;
 const extra=mobile?'':step.tip||'';
 shell.querySelector('.pm-spotlight-body').textContent=step.body;
 shell.querySelector('.pm-spotlight-copy').scrollTop=0;
 // No celular há um único texto curto; no desktop mantemos as dicas.
 const hint=shell.querySelector('.pm-spotlight-tip');
 hint.textContent=extra;
 hint.hidden=!extra;
 shell.querySelector('.pm-spotlight-counter').textContent=(index+1)+' / '+runSteps.length;
 shell.querySelector('.pm-spotlight-track span').style.width=100*(index+1)/runSteps.length+'%';
 shell.querySelector('.pm-spotlight-back').disabled=index===0;
 shell.querySelector('.pm-spotlight-next').innerHTML=index===runSteps.length-1?'Concluir <span aria-hidden="true">✓</span>':'Próximo <span aria-hidden="true">→</span>';
}
function syncMobileMenu(step){
 if(!tourMobile)return;
 const drawer=window.pmMobileDrawer;
 if(step.drawer||step.tourScene==='menu-list'||step.tourScene==='semester'){
  drawer?.open?.();
  drawer?.scrollToTop?.();
  if(step.drawer)q(step.find)?.scrollIntoView({block:'center',behavior:'instant'});
 }else drawer?.close?.();
}
function show(n){
 if(!active)return;
 // Interrompe uma animação anterior somente se a pessoa avançar antes do fim.
 if(tourMobile&&pendingScroll)window.scrollTo({top:window.scrollY,behavior:'instant'});
 cancelMobileScroll();
 document.documentElement.removeAttribute('data-pm-reserve');
 index=clamp(n,0,runSteps.length-1);
 document.documentElement.dataset.pmTourStep=String(originalIndex()+1);
 document.documentElement.dataset.pmTourScene=tourScene();
 mobilePositionAttempts=0;
 const serial=++stepSerial,step=runSteps[index];
 // Antes de trocar a página, feche o recorte anterior para não mostrar
 // um alvo antigo sobre a próxima tela (iPhone, inclusive ao voltar).
 clearTimeout(fadeTimer);
 document.documentElement.dataset.pmTourPreparing='true';
 if(spot){spot.style.display='none';spot.style.visibility='hidden';}
 if(sidebarSpot)sidebarSpot.hidden=true;
 shell.querySelector('.pm-spotlight-svg').setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);
 shell.querySelector('.pm-spotlight-path').setAttribute('d','M 0 0 H '+innerWidth+' V '+innerHeight+' H 0 Z');
 const preparation=prep(step);
 syncMobileMenu(step);
 // Atualiza o texto imediatamente; para a linha do tempo, aguarda a abertura
 // real dos conteúdos antes de posicionar o destaque no elemento correto.
 renderCopy(step);
 Promise.resolve(preparation).catch(error=>{console.warn('Preparação do tutorial:',error)}).then(()=>{
  if(!active||serial!==stepSerial)return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(!active||serial!==stepSerial)return;
   document.documentElement.dataset.pmTourPreparing='false';
   renderCopy(step);layout(true);
   if(spot)spot.style.visibility='';
   balloon.querySelector('.pm-spotlight-next')?.focus({preventScroll:true});
   // Conferência geométrica sem nova rolagem 270ms depois.
   clearTimeout(fadeTimer);
   fadeTimer=setTimeout(()=>{if(active&&serial===stepSerial)layout(false)},270);
  }));
 });
}
function move(dir){
 if(!active)return;
 if(index===runSteps.length-1&&dir>0){close();return}
 show(index+dir);
}
function open(){
 if(active)return;
 build();lastFocus=document.activeElement;originalScroll=window.scrollY;
 originSemester=window.uentzoulCurrentRoute?.()?.semester||q('.semester-option[aria-current="true"]')?.dataset.semester||THIRD;
 tourMobile=innerWidth<=760;
 tourLoggedIn=isLoggedIn();
 const phone=window.PSICO_NOTEBOOK_IS_PHONE?.()??byId('navExtrasGames')?.disabled??false;
 runSteps=expandGuide(tourMobile,tourLoggedIn,phone);
 const jump=shell.querySelector('.pm-spotlight-jump');
 jump.replaceChildren();
 let group;
 runSteps.forEach((step,i)=>{
  if(!group||group.label!==step.section){
   group=document.createElement('optgroup');group.label=step.section;jump.append(group);
  }
  group.append(new Option((i+1)+' · '+step.title,String(i)));
 });
 document.documentElement.dataset.pmTourAuth=tourLoggedIn?'logged':'guest';
 window.pmMobileDrawer?.cancelGesture?.();
 window.pmMobileDrawer?.close?.();
 active=true;shell.hidden=false;
 document.documentElement.classList.add('pm-tour-running');
 window.dispatchEvent(new Event('psico:tour-start'));
 show(0);
}
function close(){
 if(!active)return;
 cancelMobileScroll();
 active=false;++stepSerial;
 clearTimeout(fadeTimer);shell.hidden=true;
 window.pmMobileDrawer?.close?.();
 if(q('#main.vr-active'))window.PSICO_VACATION_REVIEW?.close?.();
 try{
  selectSemester(originSemester);
  navigate('home');
 }finally{
  window.dispatchEvent(new Event('psico:tour-end'));
  document.documentElement.removeAttribute('data-pm-reserve');
  document.documentElement.classList.remove('pm-tour-running');
  delete document.documentElement.dataset.pmTourPreparing;
  for(const key of ['pmTourStep','pmTourScene','pmTourAuth'])delete document.documentElement.dataset[key];
  document.querySelectorAll('#nav .pm-tour-nav-current,#ptSubjects.pm-tour-nav-current').forEach(el=>el.classList.remove('pm-tour-nav-current'));
  if(sidebarSpot)sidebarSpot.hidden=true;
  insertEntry();
  requestAnimationFrame(()=>{
   if(active||page()!=='home')return;
   insertEntry();
   window.scrollTo({top:originalScroll,behavior:'instant'});
   const original=lastFocus?.isConnected?lastFocus:byId('pmTourLaunch');
   original?.focus?.({preventScroll:true});
  });
 }
}
function click(event){
 if(event.target.closest('#pmTourLaunch')){event.preventDefault();markTourOpened();open();return}
 if(!active)return;
 const command=event.target.closest('[data-pmtour]')?.dataset.pmtour;
 if(command){
  event.preventDefault();event.stopPropagation();
  if(command==='close')close();
  else if(command==='next')move(1);
  else if(command==='back')move(-1);
  return;
 }
}
function blockBackgroundInteraction(event){
 if(!active||!event.isTrusted)return;
 // Nenhum item atrás do tutorial, nem os elementos recortados, pode receber cliques/toques.
 if(event.target?.closest?.('.pm-spotlight-popover'))return;
 if(event.cancelable)event.preventDefault();
 event.stopImmediatePropagation();
}
function keepTutorialFocus(event){
 if(!active||!balloon||balloon.contains(event.target))return;
 event.stopPropagation();
 balloon.querySelector('.pm-spotlight-next')?.focus({preventScroll:true});
}
function blockManualScroll(event){
 if(!active)return;
 // Permita ler o balão do tutorial em telas menores, sem rolar a página atrás.
 if(event.target?.closest?.('.pm-spotlight-popover'))return;
 if(event.cancelable)event.preventDefault();
 if(tourMobile)event.stopImmediatePropagation();
}
function blockScrollKeys(event){
 if(!active)return;
 if(event.target?.closest?.('.pm-spotlight-copy,select,button'))return;
 if([' ','Spacebar','PageUp','PageDown','Home','End','ArrowUp','ArrowDown'].includes(event.key)){
  event.preventDefault();
 }
}
function keys(event){
 if(!active)return;
 if(event.target?.matches?.('.pm-spotlight-jump')&&!['Tab','Escape'].includes(event.key))return;
 if(event.key==='Escape'){event.preventDefault();close();return}
 if(event.key==='ArrowRight'&&document.activeElement?.tagName!=='INPUT'){event.preventDefault();move(1);return}
 if(event.key==='ArrowLeft'&&document.activeElement?.tagName!=='INPUT'){event.preventDefault();move(-1);return}
 if(event.key!=='Tab')return;
 const nodes=[...shell.querySelectorAll('select, button:not([disabled]), .pm-spotlight-copy[tabindex="0"]')];
 const first=nodes[0],last=nodes[nodes.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
 if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
}
let reframe=false;
function refresh(event){
 if(event?.type==='resize')reframe=true;
 if(frame)return;
 frame=requestAnimationFrame(()=>{
  frame=0;
  if(active&&((innerWidth<=760)!==tourMobile)){close();return}
  // A entrada precisa existir até mesmo quando o tour muda de página.
  insertEntry();
  if(reframe)mobilePositionAttempts=0;
  if(active)layout(reframe);
  reframe=false;
 });
}
function init(){
 build();insertEntry();
 const main=byId('main');
 if(main)new MutationObserver(refresh).observe(main,{childList:true,subtree:false});
 window.addEventListener('resize',refresh,{passive:true});
 window.addEventListener('uentzoul:auth',()=>{
  // O estado da sessão pode mudar durante o tour.
  if(active&&isLoggedIn()!==tourLoggedIn)close();
  else refresh();
 });
 window.addEventListener('scroll',refresh,{capture:true,passive:true});
 if(window.visualViewport)window.visualViewport.addEventListener('resize',refresh,{passive:true});
 document.addEventListener('click',click,true);
 // Defesa adicional caso um recorte receba eventos através do SVG em algum navegador.
 // A navegação interna do tutorial usa cliques programáticos, que não são bloqueados.
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click','dblclick','contextmenu']){
  document.addEventListener(type,blockBackgroundInteraction,{capture:true,passive:false});
 }
 document.addEventListener('focusin',keepTutorialFocus,true);
 document.addEventListener('keydown',keys,true);
 document.addEventListener('wheel',blockManualScroll,{capture:true,passive:false});
 document.addEventListener('touchmove',blockManualScroll,{capture:true,passive:false});
 document.addEventListener('keydown',blockScrollKeys,true);
 window.addEventListener('popstate',()=>{if(active)close()},{capture:true});
 window.pmStartSpotlightTour=open;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();
