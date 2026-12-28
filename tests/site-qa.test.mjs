// Auditoria automatizada do PsicoMoodle: previne regressões de interface e de recursos locais.
// Execução: node --test tests/site-qa.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const html=read('index.html');
const review=read('revisao-ferias.js');

function allFiles(dir){
 return fs.readdirSync(dir,{withFileTypes:true}).flatMap(item=>{
  const full=path.join(dir,item.name);
  return item.isDirectory()?allFiles(full):[full];
 });
}

test('Chat de Manutenção permanece disponível sem chamada de voz ou vídeo',()=>{
 const maintenance=read('chat-admin-maintenance.js').trim();
 const start='/* Fonte: chat-admin-maintenance.js */\n';
 const end='\n/* Fonte: chat-stickers.js */';
 const begin=html.indexOf(start),finish=html.indexOf(end,begin+start.length);
 assert.ok(begin>=0&&finish>begin,'o HTML continua incluindo o chat de manutenção');
 assert.equal(html.slice(begin+start.length,finish).trim(),maintenance,'o módulo integrado continua sincronizado');
 assert.doesNotMatch(maintenance,/data-pm-maintenance-call|uentzoulGroupCalls|Entrar na call/,'nenhuma entrada para chamadas no chat de manutenção');
 assert.match(maintenance,/data-pm-maintenance-open/,'atalho de manutenção segue disponível');
 assert.match(maintenance,/data-pm-maintenance-back/,'navegação do chat preservada');
 assert.match(maintenance,/pmMaintenanceForm/,'envio de mensagens segue disponível');
});


test('IA Tzoul está pausada na navegação e não é restaurada por histórico antigo',()=>{
 assert.doesNotMatch(html,/data-page="ai"/,'aba de IA ausente da barra lateral');
 assert.doesNotMatch(html,/data-pc-tab="ai"/,'atalho de IA ausente do Espaço Pessoal');
 assert.doesNotMatch(html,/\['ai','IA \/ Documentos'\]/,'aba de IA removida do menu pessoal');
 assert.match(html,/const go=\(page,extra=\{\}\)=>\{[\s\S]{0,400}?if\(page==='ai'\)page='home';/,'rotas diretas redirecionam para a página inicial');
 assert.match(html,/function render\(\)\{\s*if\(current\.page==='ai'\|\|current\.page==='exams'\)current\.page='home';/,'estado antigo não consegue reabrir IA');
 assert.doesNotMatch(html,/case 'ai':body=renderAI\(\)/,'renderizador de IA não está ativo');
 assert.match(html,/data-page="extras"/,'jogos Extras continuam disponíveis');
 assert.match(html,/data-page="messages"/,'Mensagens continua disponível');
 assert.match(html,/function renderAI\(\)/,'o código anterior é preservado para eventual retomada');
 assert.match(html,/data-pc-tab="exams"/,'Simulados pessoais permanecem disponíveis');
});

test('Documento principal declara português brasileiro e viewport responsivo',()=>{
 assert.match(html,/<html[^>]*lang="pt-BR"/i);
 assert.match(html,/<meta[^>]+name="viewport"/i);
 assert.match(html,/<main[^>]+id="main"/i);
});


test('Carregador mantém Biblioteca abaixo de Agenda e não recria áreas descontinuadas',()=>{
 const loader=read('site-version.js');
 // Executa a rotina de reordenação sobre a navegação sem Trabalhos.
 const begin=loader.indexOf(" const nav=document.getElementById('nav');");
 const finish=loader.indexOf(' // Marca e nome:',begin);
 assert.ok(begin>=0&&finish>begin,'rotina de ordenação do menu');
 const initial=['home','calendar','exams','workspace','caderno','messages','vacation','biblioteca','bibliotecaAdmin','extras'];
 const nodes=Object.fromEntries(initial.map(name=>[name,{name}]));
 const children=initial.map(name=>nodes[name]);
 for(const node of children)node.remove=()=>{const i=children.indexOf(node);if(i>=0)children.splice(i,1);};
 const selectorMap={
  '[data-page="home"]':'home','[data-page="calendar"]':'calendar','[data-page="exams"]':'exams',
  '#navCadernoPreview':'caderno','[data-page="workspace"]':'workspace','[aria-label="Biblioteca — em breve"]':'biblioteca',
  '[data-page="messages"]':'messages','#navVacationReview':'vacation',
  '#navBookLibraryAdmin':'bibliotecaAdmin','[data-page="extras"]':'extras','[data-page="admin"]':null
 };
 for(const node of children)Object.defineProperty(node,'nextElementSibling',{
  get(){return children[children.indexOf(node)+1]||null}
 });
 const nav={
  querySelector(selector){return nodes[selectorMap[selector]]||null},
  insertBefore(node,before){const old=children.indexOf(node);if(old>=0)children.splice(old,1);const index=before?children.indexOf(before):-1;children.splice(index<0?children.length:index,0,node)}
 };
 vm.runInNewContext(loader.slice(begin,finish),{document:{getElementById:id=>id==='nav'?nav:null}});
 assert.deepEqual(children.map(n=>n.name),['home','calendar','workspace','biblioteca','bibliotecaAdmin','caderno','messages','vacation','extras'],'menu estável após carregar scripts e login');

 const badgeBegin=loader.indexOf(' function harmonizeUpcoming(){');
 const badgeEnd=loader.indexOf('\n function sync(){',badgeBegin);
 assert.ok(badgeBegin>=0&&badgeEnd>badgeBegin,'rotina de selos');
 const item={name:'biblioteca',badges:[]};
 item.tip={remove(){item.tip=null}};
 item.querySelector=selector=>selector==='.nav-upcoming-tip'?item.tip:selector==='.nb-preview-label'?item.badges[0]:null;
 item.removeAttribute=()=>{};
 item.appendChild=badge=>item.badges.push(badge);
 const fakeDocument={
  querySelectorAll:()=>[item],
  createElement:tag=>({tag,className:'',textContent:'',setAttribute(name,value){this[name]=value}})
 };
 vm.runInNewContext(loader.slice(badgeBegin,badgeEnd)+'\nharmonizeUpcoming();',{document:fakeDocument});
 assert.equal(item.badges.length,1,'Biblioteca mantém um selo');
 assert.equal(item.badges[0].textContent,'Em breve','Biblioteca mostra Em breve');
 assert.equal(item.tip,null,'Biblioteca não mantém tooltip duplicado');
 assert.match(html,/site-version\.js\?v=20\d{6}-[a-z0-9-]+/,'carregador do menu possui versão de cache explícita');
});

test('Biblioteca liberada após Agenda, sem reintroduzir Trabalhos',()=>{
 const navStart=html.indexOf('<nav class="menu" id="nav">');
 const navEnd=html.indexOf('</nav>',navStart);
 assert.ok(navStart>=0&&navEnd>navStart,'menu principal disponível');
 const nav=html.slice(navStart,navEnd);
 const agenda=nav.indexOf('data-page="calendar"');
 const biblioteca=nav.indexOf('id="navBookLibraryAdmin"');
 const workspace=nav.indexOf('id="navWorkspace"');
 const simulados=nav.indexOf('data-page="exams"');
 const caderno=nav.indexOf('id="navCadernoPreview"');
 const mensagens=nav.indexOf('data-page="messages"');
 const ferias=nav.indexOf('id="navVacationReview"');
 const extras=nav.indexOf('id="navExtrasGames"');
 const settings=nav.indexOf('id="navSettings"'),help=nav.indexOf('id="navHelp"');
 assert.ok(agenda>=0&&workspace>agenda&&biblioteca>workspace&&simulados===-1&&caderno>biblioteca&&mensagens>caderno&&ferias>mensagens&&extras>ferias&&settings>extras&&help>settings,'ordem preservada');
 assert.doesNotMatch(nav,/data-page="admin"|navAdminConfig/);
 assert.match(nav,/id="navBookLibraryAdmin" data-page="books" aria-label="Biblioteca — livros e artigos"/);
 assert.doesNotMatch(nav,/aria-label="Biblioteca — em breve"|class="sidebtn nav-upcoming"/);
 assert.doesNotMatch(nav,/Trabalhos|trabalhos|data-page="works"/,'nenhum botão da antiga funcionalidade');
 assert.doesNotMatch(html,/navTrabalhos|PSICO_WORKS|PSICO_WORK_REVIEW|case 'works'|data-page="works"|trabalhos-conferencia\.(css|js)|trabalhos\.(css|js)/,'sem código ou referências do módulo removido');
});

test('Barra oval de busca, ordenação e visualização não retorna em nenhum semestre',()=>{
 for(const removed of [
  'class="course-toolbar"','id="libraryCourseSearch"',
  'id="libraryCourseOrder"','id="libraryCourseMode"',
  'id="libraryCourseNoResults"','Buscar disciplina...'
 ])assert.equal(html.includes(removed),false,removed);
 assert.match(html,/function renderLibrary\(/);
 assert.match(html,/function renderThirdSemester\(/);
 assert.match(html,/class="course-grid/);
});

test('Três semestres continuam cadastrados com suas disciplinas',()=>{
 for(const year of ["'2026/1'","'2026/2'","'2027/1'"])assert.ok(html.includes(year),year);
 const match=html.match(/<script id="dataset" type="application\/json">([\s\S]*?)<\/script>/);
 assert.ok(match,'dataset principal');
 const data=JSON.parse(match[1]);
 assert.equal(Object.keys(data.subjects).length,6,'seis disciplinas do segundo semestre');
 for(const name of ['tcc','familia','meta','grupos','social','avaliacao'])assert.ok(data.subjects[name],name);
});

test('Revisão já existe no HTML inicial e não pisca no refresh',()=>{
 const elementIndex=html.indexOf('id="navVacationReview"'),extrasIndex=html.indexOf('id="navExtrasGames"');
 assert.ok(elementIndex>0&&extrasIndex>elementIndex,'item na posição final antes do HTML ser exibido');
 assert.match(html,/<script id="pm-vacation-timeline-js"[^>]+defer><\/script>/,'script carregado sem injeção tardia');
 assert.match(html,/<link id="pm-vacation-timeline-css"[^>]+rel="stylesheet"/,'estilo carregado no head');
 const css=read('revisao-ferias.css');
 assert.doesNotMatch(css,/animation:vr-page-enter/,'sem fade de página inteira');
 const section=review.match(/function navButton\(\)\{[\s\S]*?\n\}/);
 assert.ok(section,'função para manter o botão funcional');
 let registrations=0,creations=0,updates=0;
 const button={dataset:{},addEventListener(){registrations++;}};
 const navigation={querySelectorAll:()=>[]};
 const document={getElementById:()=>button,createElement(){creations++;return {};}};
 const initialize=vm.runInNewContext('('+section[0]+')',{
  nav:()=>navigation,document,updateNavStatus:()=>{updates++}
 });
 initialize();initialize();
 assert.equal(creations,0,'não deve recriar o botão existente');
 assert.equal(registrations,0,'o botão não registra listeners diretos: o clique é delegado uma única vez no setup');
 assert.match(review,/document\.addEventListener\('click',event=>\{\s*const button=event\.target\?\.closest\?\.\('#navVacationReview'\)/,'delegação do clique ocorre fora de navButton');
 assert.equal(updates,2,'atualiza somente metadados sem inserir nós');
});

test('Linha do tempo colorida mantém todos os semestres e publicação programada',()=>{
 const pairs={tcc:'#3963c7',familia:'#b46e3d',meta:'#8463b1',grupos:'#2a967d',social:'#ac597f',avaliacao:'#27869e'};
 for(const [subject,color] of Object.entries(pairs))
  assert.ok(review.includes(subject+':[')&&review.includes(color),subject);
 assert.match(review,/const canView=\(sem=semester\)=>!contestMode\(\)&&REVIEWS\.some/);
 assert.doesNotMatch(review,/2026-11-27|SECOND_SEMESTER_RELEASE|Revisão de Férias — em breve/);
 assert.match(review,/data-major/);
 assert.match(review,/--vr-color/);
});

test('Scripts internos e scripts inline não possuem erro de sintaxe',()=>{
 for(const file of allFiles(root).filter(x=>x.endsWith('.js')&&!x.includes('/node_modules/'))){
  assert.doesNotThrow(()=>new vm.Script(fs.readFileSync(file,'utf8'),{filename:file}),file);
 }
 const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
 for(let i=0;i<scripts.length;i++){
  const [,attrs,body]=scripts[i];
  if(/\bsrc\s*=/.test(attrs))continue;
  if(/type\s*=\s*["']application\/json["']/i.test(attrs)){assert.doesNotThrow(()=>JSON.parse(body));continue;}
  if(/type\s*=\s*["']application\/ld\+json["']/i.test(attrs))continue;
  assert.doesNotThrow(()=>new vm.Script(body,{filename:'index.html#script'+i}));
 }
});

test('Recursos locais do HTML existem e não geram 404 por caminho ausente',()=>{
 const refs=[...html.matchAll(/<(?:script|link|img|a)\b[^>]*?(?:src|href)\s*=\s*(["'])(.*?)\1/gi)].map(x=>x[2]);
 for(const raw of refs){
  if(!raw || /^(?:https?:|data:|mailto:|tel:|#|\/|\$)/i.test(raw))continue;
  if(raw.includes("'")||raw.includes('${'))continue;
  const relative=raw.split('?')[0].replace(/^\.\//,'');
  assert.ok(fs.existsSync(path.join(root,relative)),relative);
 }
});

test('Estilos mobile e tema escuro permanecem incluídos',()=>{
 for(const sheet of ['mobile-polish.css','mobile-header.css','mobile-drawer.css','revisao-ferias.css']){
  const css=read(sheet);
  assert.match(css,/@media\s*\(/,sheet);
  assert.ok(css.length>1000,sheet);
 }
 assert.match(read('revisao-ferias.css'),/data-theme="dark"/);
});


test('Histórico por visita: linhas clicáveis, percursos reais e registros antigos honestos',()=>{
 const admin=read('admin-config.js');
 const tracker=read('visit-path.js');
 assert.match(admin,/data-admin-open-visit/);
 assert.match(admin,/data-admin-open-presence/);
 assert.match(admin,/data-admin-close-visit/);
 assert.match(admin,/uentzoul_visit_steps/);
 assert.match(admin,/Registro anterior a este recurso/);
 assert.doesNotMatch(admin,/Saída não confirmada/);
 assert.match(admin,/Sessão encerrada/);
 assert.match(admin,/Encerramento estimado por inatividade/);
 assert.match(admin,/Meu teste anônimo/);
 assert.match(tracker,/uentzoul_track_visit/);
 assert.match(tracker,/uentzoul:route/);
 assert.match(tracker,/pagehide/);
 assert.match(tracker,/keepalive:true/);
 assert.doesNotMatch(tracker,/document\.querySelector\(.*message.*textContent/);
 assert.match(read('site-version.js'),/visit-path\.js/);
 assert.match(html,/uentzoulCurrentRoute/);
});

test('Status de visita: ativa, fim registrado e fim estimado sem inventar logout',()=>{
 const admin=read('admin-config.js');
 const match=admin.match(/function visitDetail\(row\)\{[\s\S]*?\n\}/);
 assert.ok(match,'função de histórico localizada');
 const now=Date.parse('2026-11-19T14:00:00.000Z');
 const entry='2026-11-19T13:00:00.000Z';
 const render=(row,steps=[])=>{
  const fn=vm.runInNewContext('('+match[0]+')',{
   visitLoading:false,visitError:'',visitSteps:steps,
   esc:v=>String(v??''),logDate:v=>String(v??''),
   visitTitle:s=>s.kind,deviceDetails:()=>'',Date:class extends Date{static now(){return now}}
  });
  return fn({name:'Visitante',entered_at:entry,...row});
 };
 const recent=render({last_seen_at:'2026-11-19T13:59:00.000Z'});
 assert.match(recent,/Sessão possivelmente ativa/);
 assert.doesNotMatch(recent,/Sessão encerrada/);
 const inactive=render({last_seen_at:'2026-11-19T13:55:00.000Z'});
 assert.match(inactive,/Sessão encerrada/);
 assert.match(inactive,/Encerramento estimado por inatividade/);
 assert.match(inactive,/não de uma saída confirmada/);
 const ended=render({last_seen_at:'2026-11-19T13:59:00.000Z',ended_at:'2026-11-19T13:59:30.000Z'});
 assert.match(ended,/Sessão encerrada/);
 assert.match(ended,/Encerramento registrado pelo sistema/);
 assert.doesNotMatch(ended,/estimado por inatividade/);
 const exited=render({ended_at:'2026-11-19T13:59:30.000Z'},[{kind:'exit',happened_at:'2026-11-19T13:59:30.000Z'}]);
 assert.match(exited,/>exit</);
 assert.doesNotMatch(exited,/Sessão encerrada/,'saída explícita não ganha marcador estimado duplicado');
});

test('Auditoria oficial não infla visitantes e aparece separadamente no LOG',()=>{
 const monitor=read('scripts/site-health.mjs');
 const visits=read('visit-path.js');
 const admin=read('admin-config.js');
 assert.match(monitor,/page\.addInitScript/);
 assert.match(monitor,/__uentzoulSiteHealthAudit/);
 assert.match(visits,/if\(window\.__uentzoulSiteHealthAudit===true\)/);
 assert.match(admin,/async function guestPresenceHeartbeat\(\)\{\s*\/\/[^\n]*\n if\(window\.__uentzoulSiteHealthAudit===true\)return/);
 assert.match(admin,/\['bots','Robôs',''\]/);
 assert.match(admin,/function botLogMarkup\(/);
 assert.match(admin,/actions\/workflows\/site-health\.yml\/runs/);
});

test('LOG mantém rolagem estável em atualizações automáticas e gestos touch',()=>{
 const admin=read('admin-config.js');
 const css=read('admin-config.css');
 assert.match(admin,/function markLogGesture\(/);
 assert.match(admin,/touchmove',markLogGesture/);
 assert.match(admin,/recentlyScrolled/);
 assert.match(admin,/contents\.innerHTML!==markup/);
 assert.match(admin,/list\.scrollTop/);
 assert.match(admin,/updated\.scrollTop=y/);
 assert.doesNotMatch(admin,/scrollIntoView\(/);
 assert.match(css,/\.admin-log-rows\{[^}]*overscroll-behavior-y:contain/);
 assert.match(css,/\.admin-log-rows\{[^}]*-webkit-overflow-scrolling:touch/);
});

test('Safari deve usar WebKit na auditoria de saúde',()=>{
 const monitor=read('scripts/site-health.mjs');
 const workflow=read('.github/workflows/site-health.yml');
 assert.match(monitor,/import \{chromium,webkit,devices\} from 'playwright'/);
 assert.match(monitor,/name:'iphone',engine:'webkit'/);
 assert.match(monitor,/webkit\.launch\(/);
 assert.match(monitor,/engine==='webkit'\?webkitBrowser:chromiumBrowser/);
 assert.match(workflow,/playwright install --with-deps chromium webkit/);
});

test('LOG separa navegação real, entrada simples e registros sem percurso',()=>{
 const admin=read('admin-config.js');
 const match=admin.match(/function classifyVisitActivity\(steps\)\{[\s\S]*?\n\}/);
 assert.ok(match,'classificação compartilhada com o painel administrativo');
 const classify=vm.runInNewContext('('+match[0]+')');
 assert.equal(classify([]),'unknown','registros antigos não podem ser rotulados como saída simples');
 assert.equal(classify([{kind:'entry',section:'home'},{kind:'exit',section:'home'}]),'entryOnly');
 assert.equal(classify([{kind:'entry',section:'home'},{kind:'navigate',section:'home',semester:'2026/2'}]),'entryOnly');
 assert.equal(classify([{kind:'entry',section:'home'},{kind:'navigate',section:'subject',detail:'tcc:docs'}]),'explored');
 assert.equal(classify([{kind:'navigate',section:'home',semester:'2026/1'},{kind:'navigate',section:'home',semester:'2026/2'}]),'explored');
 for(const key of ['explored','entryOnly','unclassified'])assert.match(admin,new RegExp("\\['"+key+"'"));
 assert.match(admin,/\.in\('access_id',ids\)/);
 assert.match(admin,/if\(!isAdmin\(\)\|\|!client\(\)\|\|!ACTIVITY_TABS\.has\(logTab\)/);
});

test('Site só exibe celular na vertical, sem restringir tablets',()=>{
 const js=read('phone-portrait-only.js');
 const css=read('phone-portrait-only.css');
 const version=read('site-version.js');
 const match=js.match(/function isPhoneDevice\(info\)\{[\s\S]*?\n\}/);
 assert.ok(match,'detector de celulares');
 const phone=vm.runInNewContext('('+match[0]+')');
 assert.equal(phone({ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',platform:'iPhone',touches:5,shortSide:390}),true);
 assert.equal(phone({ua:'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36',platform:'Linux armv8l',touches:5,shortSide:412}),true);
 assert.equal(phone({ua:'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)',platform:'iPad',touches:5,shortSide:768}),false);
 assert.equal(phone({ua:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Safari/605.1.15',platform:'MacIntel',touches:5,shortSide:768}),false);
 assert.equal(phone({ua:'Mozilla/5.0 (Linux; Android 14; SM-X710) AppleWebKit/537.36 Safari/537.36',platform:'Linux armv8l',touches:5,shortSide:800}),false);
 assert.equal(phone({ua:'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',platform:'Win32',touches:0,coarse:false,shortSide:480}),false);
 assert.match(css,/data-pm-phone-portrait="true"/);
 assert.match(css,/data-pm-phone-landscape="true"/);
 assert.match(js,/orientationchange/);
 assert.match(js,/screen\.orientation\.lock\('portrait'\)/);
 assert.match(version,/phone-portrait-only\.js/);
 assert.match(version,/phone-portrait-only\.css/);
});

test('Tutorial de revisão cobre os dois semestres e não muda à força para o primeiro',()=>{
 const tour=read('spotlight-tour.js');
 const loader=read('site-version.js');
 const vacation=read('revisao-ferias.js');
 assert.match(tour,/'Revisão','Escolha o cartão/);
 assert.match(tour,/Banco de questões.+Respondidas/);
 assert.match(vacation,/data-vr-bank/);
 assert.doesNotMatch(html+tour+vacation,/Revisão de Férias/);
 assert.match(tour,/vr-semester-grid/);
 assert.match(tour,/sem trocar o semestre do site/);
 assert.match(tour,/overview\?api\.show\(\):api\.show\(period\)/);
 assert.match(tour,/Escolha o cartão do 1º ou do 2º semestre/);
 assert.doesNotMatch(tour,/27\/11|segundo ainda está em preparação|temporaryVacationSemester/);
 assert.match(tour,/currentSemester\?\.\(\)===1\?3:8/);
 assert.match(loader,/spotlight-tour\.js\?v=20261228-revisao1/);
 assert.match(vacation,/const MONTHS=\{1:\[3,4,5,6\],2:\[8,9,10,11\]\}/);
});

test('Tutorial móvel usa uma rolagem suave por etapa sem reposicionamento tardio',()=>{
 const tour=read('spotlight-tour.js');
 assert.match(tour,/mobilePositionAttempts>0/);
 assert.match(tour,/runSteps\[index\]\.tourScene==='vacation-months'\?'#main #vr-root \.vr-semester-grid':'#main #vr-root \.vr-months'/);
 assert.match(tour,/mobilePositionAttempts=1/);
 assert.match(tour,/window\.scrollTo\(\{top:next,behavior:'instant'\}\)/);
 assert.match(tour,/dataset\.pmTourPreparing='true'/);
 assert.match(tour,/if\(spot\)\{spot\.style\.display='none';spot\.style\.visibility='hidden';\}/,'o destaque anterior deve sumir enquanto a próxima cena é preparada');
 assert.match(tour,/if\(tourMobile&&pendingScroll\)window\.scrollTo/);
 assert.doesNotMatch(tour,/requestAnimationFrame\(\(\)=>requestAnimationFrame\(\(\)=>\{\s*pendingScroll=false/);
});

test('LOG não exibe a própria conta e abre visitas sem reconstruir a lista',()=>{
 const admin=read('admin-config.js');
 assert.match(admin,/presence=\(seen\.data\|\|\[\]\)\.filter\(p=>p\.user_id!==user\(\)\?\.id\)/);
 assert.match(admin,/accessLog=\(events\.data\|\|\[\]\)\.filter\(r=>r\.user_id!==user\(\)\?\.id\)/);
 assert.match(admin,/function logViewKey\(\)\{return \[logTab,logLimit\]/);
 assert.match(admin,/function updateVisitExpansion\(\)/);
 assert.match(admin,/visitLoading=true;updateVisitExpansion\(\)/);
 assert.match(admin,/visitLoading=false;updateVisitExpansion\(\)/);
 const match=admin.match(/function updateVisitExpansion\(\)\{[\s\S]*?\n \}/);
 assert.ok(match,'atualização incremental do detalhe');
 assert.doesNotMatch(match[0],/contents\.innerHTML|list\.innerHTML|scrollIntoView/);
 const expanded={classList:{contains:()=>true},removed:false,remove(){this.removed=true}};
 const row={nextElementSibling:expanded,selection:null,html:'',
  classList:{toggle(_,value){row.selection=value}},
  insertAdjacentHTML(_,markup){row.html=markup}};
 const arrow={textContent:''};
 const button={dataset:{adminOpenVisit:'123'},
  closest:()=>row,setAttribute(){},removeAttribute(){},querySelector:()=>arrow};
 const list={scrollTop:275,scrollLeft:0,querySelectorAll:()=>[button]};
 const context={document:{getElementById:()=>({querySelector:()=>list})},
   accessLog:[{id:123,name:'Visitante anônimo'}],accessRows:()=>[{id:123,name:'Visitante anônimo'}],selectedVisitId:'123',selectedPresenceId:null,
   logRenderTimer:null,visitDetail:()=>'<section class="admin-visit-detail">Percurso</section>',
   updateLogPanel(){throw Error('Não deve reconstruir o LOG')},clearTimeout};
 vm.runInNewContext('('+match[0]+')',context)();
 assert.equal(list.scrollTop,275,'a rolagem original não muda');
 assert.equal(row.selection,true);
 assert.equal(arrow.textContent,'⌃');
 assert.equal(expanded.removed,true);
 assert.match(row.html,/Percurso/);
 // Extras uses a separately paginated collection; it must expand old visits too.
 context.accessLog=[];
 context.accessRows=()=>[{id:123,name:'Visitante anônimo · Mac'}];
 row.selection=null;row.html='';
 vm.runInNewContext('('+match[0]+')',context)();
 assert.equal(row.selection,true);
 assert.equal(list.scrollTop,275);
 assert.match(row.html,/Percurso/);
});

test('LOG identifica tipo de dispositivo, navegador e sistema sem inventar modelo',()=>{
 const tracker=read('visit-path.js'),admin=read('admin-config.js');
 const f=tracker.match(/function deviceInfo\(\)\{[\s\S]*?\n\}\nfunction payload/);
 assert.ok(f,'coletor de informações técnicas da visita');
 const source='('+f[0].replace(/\nfunction payload$/,'')+')()';
 const detect=(ua,platform='iPhone',touches=5,dimensions=[390,844])=>
  vm.runInNewContext(source,{
   navigator:{userAgent:ua,platform,maxTouchPoints:touches,standalone:false,userAgentData:undefined},
   window:{matchMedia:()=>({matches:false})},
   document:{fullscreenElement:null},
   screen:{width:dimensions[0],height:dimensions[1]},
   countryCode:null
  });
 const iphone=detect('Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1');
 assert.equal(iphone.kind,'phone');
 assert.equal(iphone.family,'iPhone');
 assert.equal(iphone.browser,'Safari');
 assert.equal(iphone.os,'iOS');
 assert.equal(iphone.os_version,'26.0');
 assert.equal(iphone.width,390);
 const android=detect('Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/127.0.0.0 Mobile Safari/537.36','Linux armv8l');
 assert.equal(android.kind,'phone');
 assert.equal(android.family,'Android phone');
 assert.equal(android.browser,'Chrome');
 const ipad=detect('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15','MacIntel',5,[820,1180]);
 assert.equal(ipad.kind,'tablet');
 assert.equal(ipad.family,'iPad');
 const pc=detect('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/127.0.0.0 Safari/537.36','Win32',0,[1920,1080]);
 assert.equal(pc.kind,'desktop');
 assert.equal(pc.family,'Windows PC');
 assert.equal(pc.browser,'Chrome');
 assert.equal(pc.width,1080);
 assert.ok(tracker.includes("p_device:(kind==='navigate'||(kind==='heartbeat'&&countryCode&&!countryApplied))?deviceInfo():null"),'captura país durante navegação ou heartbeat quando disponível');
 assert.match(admin,/\['foreign','Fora do Brasil',''\]/);
 assert.match(tracker,/rpc\('uentzoul_track_visit_device'/);
 assert.match(admin,/ended_at,device_info/);
 assert.match(admin,/deviceSummary\(row\)/);
 assert.match(admin,/deviceDetails\(row\)/);
 assert.match(admin,/Dispositivo não registrado/);
 assert.match(read('site-version.js'),/visit-path\.js\?v=20261217-native-extras-v1/);
});

test('Tour mobile não pisca ao avançar e voltar nas etapas 6, 9 e 19',()=>{
 const tour=read('spotlight-tour.js');
 const vacation=read('revisao-ferias.js');
 const loader=read('site-version.js');
 const currentScript='spotlight-tour.js?v=20261228-revisao1';
 const currentCSS='spotlight-tour.css?v=20261219-campus-v3';
 assert.ok(html.includes(currentScript),'HTML precisa carregar o tutorial corrigido');
 assert.ok(html.includes(currentCSS),'HTML deve usar a mesma versão dos estilos');
 assert.ok(loader.includes(currentScript),'Carregador não pode depender de uma versão antiga');
 assert.ok(loader.includes(currentCSS),'Estilos do carregador devem ser iguais aos do HTML');
 assert.ok(loader.includes('revisao-ferias.js?v=20261228-revisao1'));
  assert.ok(html.includes('id="pm-vacation-timeline-js" src="revisao-ferias.js?v=20261228-revisao1" defer'));
  assert.ok(html.includes('id="pm-vacation-timeline-css" rel="stylesheet" href="revisao-ferias.css?v=20261228-revisao1"'));
 assert.match(tour,/dataset\.pmTourPreparing='true'/);
 assert.match(tour,/dataset\.pmTourPreparing='false'/);
 assert.match(tour,/delete document\.documentElement\.dataset\.pmTourPreparing/);
 assert.match(tour,/layout\(scrollTarget=false\)\{\s*if\(!active\|\|!shell\|\|shell\.hidden\|\|document\.documentElement\.dataset\.pmTourPreparing==='true'\)return/);
 assert.match(tour,/setTimeout\(\(\)=>\{if\(active&&serial===stepSerial\)layout\(false\)\},270\)/);
 assert.doesNotMatch(tour,/window\.scrollTo\(\{top:next,behavior:reduced\?'instant':'smooth'\}\)/);
 const match=tour.match(/function positionMobileTarget\(node\)\{[\s\S]*?\n\}/);
 assert.ok(match,'posicionamento de celular');
 const ctx={
  tourScene:()=>'',mobilePositionAttempts:0,mobileScrollSerial:0,
  mobileShowcase:()=>({top:50,bottom:520}),
  targetVisualBounds:()=>({top:620,height:100}),
  originalIndex:()=>8,
  clamp:(n,min,max)=>Math.max(min,Math.min(max,n)),
  document:{documentElement:{scrollHeight:3000}},
  innerHeight:844,
  window:{scrollY:100,scrollTo(args){ctx.lastScroll=args;ctx.scrollCalls=(ctx.scrollCalls||0)+1;ctx.window.scrollY=args.top;}}
 };
 const position=vm.runInNewContext('('+match[0]+')',ctx);
 position({});
 assert.equal(ctx.scrollCalls,1,'apenas um ajuste de posição por etapa');
 assert.equal(ctx.lastScroll.behavior,'instant','sem animação que faz a tela oscilar');
 position({});
 assert.equal(ctx.scrollCalls,1,'nenhuma correção tardia ao atualizar o destaque');
 assert.match(vacation,/eventPending\.has\(id\)/);
 assert.match(vacation,/Date\.now\(\)-cached\.savedAt<EVENT_TTL/);
 assert.match(vacation,/vr-overview-repeat/);
 assert.doesNotMatch(vacation,/Carregando linha do tempo/);
});


test('Caderno abre para contas registradas e mantém anotações privadas',()=>{
 const loader=read('site-version.js');
 const notebook=read('caderno.js');
 const markup=read('caderno.html');
 const styles=read('caderno.css');
 assert.match(loader,/navCadernoPreview/);
 assert.match(loader,/const loggedIn=\(\)=>!!account\(\)/);
 assert.match(loader,/button\.hidden=true/,'controle legado fica oculto também após sincronização');
 assert.match(loader,/button\.style\.setProperty\('display','none','important'\)/);
 assert.doesNotMatch(loader,/button\.hidden=false/);
 assert.match(loader,/button\.disabled=unavailable/,'botão desativado no celular ou para cargo exclusivo Concursos');
 assert.match(loader,/if\(!loggedIn\(\)\)\{/,'acesso solicita conta quando não autenticado');
 const siteMarkup=read('index.html');
 assert.match(siteMarkup,/id="navCadernoPreview" hidden aria-hidden="true" tabindex="-1" style="display:none!important"/,'atalho legado invisível desde o primeiro paint');
  assert.doesNotMatch(siteMarkup,/id="navCadernoPreview"\s+disabled/,'visitantes podem clicar para entrar ou cadastrar');
  assert.doesNotMatch(siteMarkup,/<span class="nav-label">Caderno<\/span><span class="nb-preview-label">Em breve<\/span>/);
 assert.doesNotMatch(siteMarkup,/id="navCadernoPreview"\s+style="visibility:hidden"/);
 assert.match(loader,/data-page="workspace"/);
 assert.match(loader,/caderno\.html\?v=/);
 assert.match(markup,/name="robots" content="noindex, nofollow"/);
 assert.match(markup,/src="caderno\.js\?v=/);
 assert.match(notebook,/if\(user\?\.id&&user\.is_anonymous!==true\)userId=String\(user\.id\)/);
 assert.match(notebook,/uentzoul:caderno:alpha1:/);
 assert.match(notebook,/functions\.invoke\('caderno-revisao'/);
 assert.match(notebook,/const hit=findStrokeNear\(p\)/);
 assert.match(notebook,/tapCandidate/);
 assert.match(notebook,/const defaults=\(\)=>\(\{books:initialBooks\(\)/);
 assert.match(styles,/\.nb-sheet\{/);
 assert.match(styles,/\.nb-sticky\{/);
 assert.doesNotMatch(notebook,/\.from\(['"]uentzoul_(?:messages|progress|profiles|exams)/);
});


test('Caderno não aparece na barra lateral; restrições internas de acesso são preservadas',()=>{
 const loader=read('site-version.js'),app=read('caderno.js'),site=read('index.html');
 assert.match(loader,/window\.PSICO_NOTEBOOK_IS_PHONE=isNotebookPhone/);
 assert.match(loader,/button\.disabled=unavailable/);
 assert.match(loader,/button\.classList\.toggle\('nb-phone-locked',phone\)/);
 assert.match(loader,/if\(isNotebookPhone\(\)\)\{if\(renderOnly===true\)return false;return;\}/);
 assert.match(loader,/nb-phone-locked\{opacity:\.52!important/);
 assert.match(loader,/button\.setAttribute\('aria-disabled',String\(unavailable\)\)/);
 assert.match(loader,/Caderno disponível somente em computador ou tablet/);
 assert.match(app,/if\(isNotebookPhone\(\)\)\{/);
 assert.match(app,/Caderno indisponível no celular/);
 assert.match(site,/#siteSidebar #nav #navCadernoPreview\{display:none!important;visibility:hidden!important\}/);
 assert.match(loader,/button\.hidden=true/);
 assert.match(loader,/button\.setAttribute\('aria-hidden','true'\)/);
});

test('Tutorial do Caderno apresenta ferramentas sem escrever nas notas',()=>{
 const tutorial=read('caderno-tutorial.js'),notebook=read('caderno.js');
 const html=read('caderno.html'),css=read('caderno.css'),loader=read('site-version.js');
 assert.match(notebook,/data-nb-tour-start/);
 assert.match(tutorial,/nb-tour-card/);
 assert.match(tutorial,/document\.body\.appendChild\(overlay\)/);
 assert.match(tutorial,/if\(active&&event\.key==='Escape'\)/);
 assert.match(tutorial,/data-nb-action="backToBooks"/);
 for(const feature of ['Escrever','Selecionar','Desenhar','Ajustar traços','Borracha',
  'Post-its','Moldar desenhos','PDF','zoom','atalhos']){
  assert.ok(tutorial.includes(feature),'ausência no tutorial: '+feature);
 }
 assert.match(html,/src="caderno-tutorial\.js\?v=/);
 assert.match(css,/\.nb-shelf-tutorial-button\{/);
 assert.match(notebook,/from\('uentzoul_notebooks'\)\.upsert/);
 assert.match(notebook,/\.select\('content,client_modified_at'\)/);
 assert.match(notebook,/backup-before-cloud/);
 assert.match(loader,/uentzoulAIAuth\?\.openLogin/);
});

test('Caderno ajusta círculo, retângulo e linhas sem confundir as formas',()=>{
 const source=read('caderno.js');
 const start=source.indexOf('function dist(a,b)');
 const end=source.indexOf('function paintStroke(');
 assert.ok(start>=0&&end>start,'implementação de formas extraída para teste');
 const perfectShape=vm.runInNewContext('(()=>{'+source.slice(start,end)+';return perfectShape;})()');
 const circle=Array.from({length:70},(_,i)=>{
  const angle=i/69*2*Math.PI;
  return {x:300+62*Math.cos(angle)+Math.sin(angle*7)*2.1,
          y:400+60*Math.sin(angle)+Math.sin(angle*5)*1.8};
 });
 const rect=[
  ...Array.from({length:25},(_,i)=>({x:300+i*4,y:330})),
  ...Array.from({length:23},(_,i)=>({x:396,y:330+i*4})),
  ...Array.from({length:25},(_,i)=>({x:396-i*4,y:418})),
  ...Array.from({length:23},(_,i)=>({x:300,y:418-i*4}))
 ];
 const line=Array.from({length:45},(_,i)=>({x:100+i*5,y:230+i*.6+Math.sin(i*2)*1.8}));
 const curve=Array.from({length:45},(_,i)=>({x:100+i*5,y:230+Math.sin(i/12)*35+Math.sin(i*2)*1.8}));
 assert.equal(perfectShape(circle).kind,'circle');
 assert.equal(perfectShape(rect).kind,'rectangle');
 assert.equal(perfectShape(line).kind,'line');
 assert.equal(perfectShape(curve).kind,'curve');
});


test('Ajuste inteligente do caderno reconhece meia-lua e não destrói desenhos livres',()=>{
 const source=read('caderno.js'),pdf=read('caderno-pdf.js');
 const start=source.indexOf('function dist(a,b)'),end=source.indexOf('function paintStroke(');
 assert.ok(start>=0&&end>start);
 const {smartStroke}=vm.runInNewContext('(()=>{const W=780,H=1240;const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));'+
  source.slice(start,end)+';return {smartStroke};})()');
 const arc=Array.from({length:115},(_,i)=>{
  const a=-Math.PI+Math.PI*i/114;
  return {x:310+110*Math.cos(a)+Math.sin(i*1.2)*3.5,y:410+110*Math.sin(a)+Math.cos(i*2.1)*3.5};
 });
 const line=Array.from({length:75},(_,i)=>({x:125+5*i,y:210+i*.3+Math.sin(i*2)*2}));
 const circle=Array.from({length:115},(_,i)=>{
  const a=2*Math.PI*i/114;return{x:350+90*Math.cos(a)+Math.sin(i*1.3)*2,y:410+90*Math.sin(a)+Math.cos(i*1.7)*2};
 });
 const triangle=[[140,140],[390,155],[240,375]].flatMap((a,i,v)=>{
  const b=v[(i+1)%v.length];
  return Array.from({length:36},(_,j)=>{
   const t=j/36;return{x:a[0]+(b[0]-a[0])*t+Math.sin(j*1.5),y:a[1]+(b[1]-a[1])*t+Math.cos(j*1.2)};
  });
 });
 const wave=Array.from({length:160},(_,i)=>({x:110+i*2.4,
  y:420+45*Math.sin(i/11)+25*Math.sin(i/4)+Math.sin(i*1.7)*2}));
 const corrected=smartStroke(arc);
 assert.equal(corrected.kind,'arc','meia-lua irregular vira arco circular');
 const center={x:310,y:410};
 const radii=corrected.points.map(p=>Math.hypot(p.x-center.x,p.y-center.y));
 const average=radii.reduce((sum,v)=>sum+v,0)/radii.length;
 const variance=radii.reduce((sum,v)=>sum+(v-average)**2,0)/radii.length;
 assert.ok(Math.sqrt(variance)<1,'arco com raio consistente');
 assert.equal(smartStroke(circle).kind,'circle');
 assert.equal(smartStroke(line).kind,'line');
 assert.equal(smartStroke(triangle).kind,'polygon');
 assert.equal(smartStroke(wave).kind,'fluid','traço complexo não vira círculo/linha');
 assert.match(source,/data\.smooth\?smartStroke\(raw\)/);
 assert.match(source,/const r=smartStroke\(item\.points\)/);
 assert.ok(source.includes("!['line','polygon','rectangle'].includes(s.kind)"),'arestas retas no canvas');
 assert.ok(pdf.includes("!['line','polygon','rectangle'].includes(stroke.kind)"),'arestas retas no PDF');
 assert.match(read('caderno.html'),/caderno\.js\?v=[a-z0-9-]+/,'caderno carrega versão explícita do editor');
 assert.match(read('site-version.js'),/caderno\.html\?v=[a-z0-9-]+/,'navegação carrega versão explícita do caderno');
});

test('Caderno remove a seta superior sem alterar a navegação restante',()=>{
 const script=read('caderno.js'),styles=read('caderno.css');
 assert.doesNotMatch(script,/nb-corner-back/,'não renderizar nem manipular a seta superior');
 assert.doesNotMatch(styles,/nb-corner-back/,'sem CSS restante da seta');
 assert.match(script,/data-nb-action="prev">‹ Anterior/,'botão inferior Anterior preservado');
 assert.match(script,/data-nb-action="next">Próxima ›/,'botão inferior Próxima preservado');
 assert.match(script,/id="nbPageRail"/,'lista lateral de páginas preservada');
 assert.match(script,/data-nb-action="backToBooks"/,'retorno para capas preservado');
});

test('Caderno permanece aberto durante atualizações assíncronas de outras seções',()=>{
 const loader=read('site-version.js');
 assert.match(html,/if\(window\.PSICO_NOTEBOOK_ACTIVE\?\.\(\)&&document\.getElementById\('uentzoulCadernoFrame'\)\)return;/);
 assert.match(html,/window\.PSICO_NOTEBOOK_CLOSE\?\.\(\);/);
 assert.match(loader,/window\.PSICO_NOTEBOOK_CLOSE=deactivate;/);
 assert.match(loader,/if\(previewOpen\)deactivate\(\);/);
});


test('Scripts e estilos locais referenciados no HTML existem',()=>{
 const resources=[...html.matchAll(/<(script|link)\b[^>]+\b(?:src|href)=["']([^"']+)["']/gi)];
 const local=resources.map(m=>m[2])
  .filter(url=>/\.(?:js|css)(?:[?#]|$)/i.test(url))
  .filter(url=>!/^https?:|^\/\/|^data:|^\//i.test(url))
  .map(url=>url.split(/[?#]/)[0].replace(/^\.\//,''));
 assert.ok(local.length>=35,'Site precisa carregar os módulos');
 for(const file of local)assert.ok(fs.existsSync(path.join(root,file)),'Arquivo local ausente: '+file);
});

test('Carregador do Caderno atualiza sua versão de cache no HTML',()=>{
 const loader=read('site-version.js');
 const entry=html.match(/site-version\.js\?v=([^"']+)/);
 const notebook=loader.match(/caderno\.html\?v=([^&"']+)/);
 assert.ok(entry&&notebook,'Versões do carregador e do Caderno devem existir');
 assert.equal(entry[1],notebook[1],'Atualizações do Caderno precisam invalidar o cache do carregador');
});

test('Caderno não expõe o iframe branco antes de carregar',()=>{
 const loader=read('site-version.js');
 assert.match(loader,/opacity:0;visibility:hidden/,'iframe permanece oculto durante o primeiro carregamento');
 assert.match(loader,/nb-frame-ready\{opacity:1;visibility:visible/,'o caderno só aparece quando pronto');
 assert.match(loader,/frame\.addEventListener\('load'/,'aguarda o carregamento do caderno');
 assert.match(loader,/doc\.readyState!==['"]complete['"]/,'aguarda conteúdo completo');
 assert.match(loader,/frame\.classList\.remove\('nb-frame-ready'\)/,'oculta novamente antes de trocar semestre');
 assert.match(html,/site-version\.js\?v=[a-z0-9-]+/,'carregamento da versão atualizada');
});

test('Revisão: clique delegado, botão destravado e sem fade global',()=>{
 const review=read('revisao-ferias.js');
 assert.match(review,/if\(b\.disabled\)b\.disabled=false/);
 assert.match(review,/removeAttribute\('aria-disabled'\)/);
 assert.match(review,/removeAttribute\('inert'\)/);
 assert.match(review,/event\.target\?\.closest\?\.\('#navVacationReview'\)/);
 assert.match(review,/if\(semester===id&&document\.querySelector\('#vr-root \.vr-months'\)\)return/);
 assert.doesNotMatch(read('revisao-ferias.css'),/animation:vr-page-enter\s*\.\d/);
});


test('Pacotes pessoais mantêm biblioteca por conta e links seguros do Sticker.ly',()=>{
 const js=read('chat-sticker-personal.js'),css=read('chat-sticker-personal.css');
 assert.match(html,/chat-sticker-personal\.js\?v=/);
 assert.match(html,/chat-sticker-personal\.css\?v=/);
 for(const term of [/data-pm-sticker-add/,/data-pm-pack-import/,/uentzoul_sticker_packs/,/owner_id/,/stickerly-pack/,/confirmedRights:true/,/enabled:false/,/Código do Sticker.ly/])assert.match(js,term);
 assert.doesNotMatch(js,/data-pm-pack-upload|pmPackFiles|uploadPersonal|Imagens próprias|data-pm-pack-mode/);
 assert.match(css,/max-width:600px/);
 assert.doesNotThrow(()=>new vm.Script(js));
 const parser=js.match(/function codeFrom\(text\)\{[\s\S]*?\n\}/)?.[0];
 assert.ok(parser);
 const parse=vm.runInNewContext('('+parser+')',{URL});
 assert.equal(parse('A3ZA4F'),'A3ZA4F');
 assert.equal(parse('https://sticker.ly/s/A3ZA4F'),'A3ZA4F');
 assert.equal(parse('https://sticker.ly/s/A3ZA4F/'),'A3ZA4F');
 assert.equal(parse('https://not-sticker.ly/s/A3ZA4F'),'');
 assert.equal(parse('javascript:alert(1)'),'');
});


test('Detecção diferencia iPhone, iPad e tela MacIntel sensível ao toque',()=>{
 const loader=read('site-version.js');
 const start=loader.indexOf('function isNotebookPhone(){');
 const end=loader.indexOf(' // Mesma regra para o botão da navegação',start);
 assert.ok(start>=0&&end>start);
 const func=loader.slice(start,end).trim();
 const detect=(ua,short,platform='MacIntel',touches=5,mobile=false)=>{
  const phone=vm.runInNewContext('('+func+')',{
   navigator:{userAgent:ua,platform,maxTouchPoints:touches,userAgentData:{mobile}},
   screen:{width:short,height:short*2},
   window:{matchMedia:()=>({matches:touches>0})}
  });
  return phone();
 };
 assert.equal(detect('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Mobile Safari',390),true);
 assert.equal(detect('Mozilla/5.0 (iPad; CPU OS 18_0) Mobile Safari',834),false);
 assert.equal(detect('Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari',390),true);
 assert.equal(detect('Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari',900),false);
 assert.match(read('caderno.js'),/if\(\/iPhone\|iPod\|Windows Phone\|IEMobile\/i\.test\(ua\)\)return true/);
});


test('Revisão dos simulados mantém identificadores e exige conhecimento da disciplina',()=>{
 const match=html.match(/<script id="dataset" type="application\/json">([\s\S]*?)<\/script>/);
 assert.ok(match,'Banco de questões da página principal disponível');
 const original=JSON.parse(match[1]);
 assert.equal(original.exams.length,30,'Provas anteriores não podem ser apagadas');
 assert.ok(original.exams.some(x=>x.id==='familia-1'));
 assert.ok(original.exams.some(x=>x.id==='familia-5'));
 const preserved=original.exams.filter(e=>e.subject!=='meta');
 const oldIDs=preserved.map(e=>e.id);
 const oldQuestionIds=preserved.map(e=>e.questions.map(q=>q.id));
 assert.match(html,/store\.results\[e\.id\]/,'Progresso continua indexado pelo mesmo ID');
 assert.doesNotMatch(html,/doneBox\(['`"]sim:/,'O status dos simulados depende da tentativa');
 assert.ok(html.includes("id.startsWith('sim:')?!!store.results[id.slice(4)]"),'Só a entrega conta como conclusão');
 assert.doesNotMatch(html,/Sentir vergonha uma vez é suficiente para confirmar um esquema persistente/);
 const defectividade=original.topics.tcc.find(t=>t.title==='Defectividade e vergonha');
 assert.match(defectividade.myth,/crença.+próprio valor/,'O erro exige conhecer a formulação de defectividade/vergonha');
 const socialSrc=read('psicomoodle-new-content.js');
 const socialMatch=socialSrc.match(/const DATA=(\{[\s\S]*?\});\s*\n/);
 assert.ok(socialMatch);
 const social=JSON.parse(socialMatch[1]).social;
 assert.equal(social.length,18);
 assert.doesNotMatch(social.map(t=>t.myth).join(' '),/assegura automaticamente igualdade|sem relação com pessoas ou poder/);
 const runtime={window:{PSICOMOODLE_NEW_CONTENT:{social}}};
 vm.runInNewContext(read('estudos-dirigidos-meta.js'),runtime);
 vm.runInNewContext(read('metapsicologia-p2-pratica.js'),runtime);
 vm.runInNewContext(read('avaliacao-p3-pratica.js'),runtime);
 vm.runInNewContext(read('simulados-finais-2026.js'),runtime);
 vm.runInNewContext(read('simulados-grupos-filme-2026.js'),runtime);
 runtime.window.PSICO_FINAL_EXAMS.apply(original);
 const kept=original.exams.filter(e=>oldIDs.includes(e.id));
 assert.deepEqual(kept.map(e=>e.id),oldIDs,'IDs das provas anteriores de Família e demais disciplinas não são trocados');
 assert.deepEqual(kept.map(e=>e.questions.map(q=>q.id)),oldQuestionIds,
  'IDs das questões antigas permanecem intactos');
 const current=['tcc','familia','meta','grupos','social','avaliacao'].flatMap(subject=>{
  const ctrl=runtime.window.PSICO_FINAL_EXAMS;
  const revision=subject==='familia'?ctrl.familyVersion:subject==='meta'?ctrl.metaVersion:
   subject==='grupos'?ctrl.groupVersion:subject==='social'?ctrl.socialVersion:subject==='avaliacao'?ctrl.evaluationVersion:ctrl.version;
  return original.exams.filter(e=>e.subject===subject&&e.final2026&&e.revision===revision);
 });
 assert.equal(current.length,30,'Cinco simulados por cada uma das seis disciplinas');
 for(const subject of ['tcc','familia','meta','grupos','social','avaliacao']){
  const exams=current.filter(e=>e.subject===subject);
  assert.equal(exams.length,5,subject);
  for(const exam of exams){
   assert.equal(exam.questions.length,subject==='grupos'?2:15,'Formato atual: '+exam.id);
   assert.equal(new Set(exam.questions.map(q=>q.id)).size,exam.questions.length,'IDs únicos');
   for(const q of exam.questions){
    if(q.type==='choice'||q.type==='combo')assert.ok(q.answer>=0&&q.answer<q.options.length,q.id);
   }
  }
 }
 assert.equal(current.filter(e=>e.id==='social-rev-provas-equivalentes-20261113-1').length,1,'Preserva versão realizada');
 assert.equal(runtime.window.PSICO_FINAL_EXAMS.curated(original,'social').length,49);
 assert.ok(current.filter(e=>e.subject==='social'&&e.model>1).every(e=>e.id.startsWith('social-rev-social-fontes-completas-20261125-v1-')));
 assert.ok(current.filter(e=>e.subject==='familia').every(e=>e.id.startsWith('familia-rev-provas-equivalentes-20261113-')));
 assert.equal(current.reduce((sum,e)=>sum+e.questions.length,0),385,'Questões da revisão atual');
 for(const e of current.filter(x=>x.subject!=='familia')){
  const brief=e.questions.filter(q=>/^Situação breve:|^Uma situação do filme/i.test(q.prompt||''));
  if(e.id!=='social-rev-provas-equivalentes-20261113-1')assert.equal(brief.length,e.subject==='meta'||e.subject==='grupos'?0:1,'Situações breves: '+e.id);
  if(e.subject==='grupos'){
   assert.equal(e.questions.length,2,'Duas questões por simulado de Grupos');
   assert.ok(e.questions.every(q=>q.type==='essay'),'Grupos tem somente dissertativas');
   assert.match(e.questions[0].concept,/Moreno/,'Primeira questão: Moreno');
   assert.match(e.questions[1].concept,/Rogers/,'Segunda questão: Rogers');
   assert.ok(e.questions.every(q=>/Escritores da Liberdade/.test(q.prompt)),'Ambas relacionadas ao filme');
  }
  if(e.subject==='social'){
   const preserved=e.id==='social-rev-provas-equivalentes-20261113-1';
   assert.equal(e.questions.filter(q=>q.type==='essay').length,preserved?2:1,'Social mantém o formato original do primeiro simulado e uma dissertativa nos novos');
   if(!preserved)assert.ok(e.questions.some(q=>/racial|subjetiv|digital|branqueamento|tecnologia|vivência|economicismo/i.test(q.concept)),'Novas fontes presentes');
  }
 }
 assert.match(html,/subject==='familia'\?window\.PSICO_FINAL_EXAMS\?\.familyVersion/,'Família mantém revisão anterior');
 const meta=current.filter(e=>e.subject==='meta');
 assert.ok(meta.every(e=>!e.questions.some(q=>/ang[uú]sti/i.test(JSON.stringify(q)))));
 assert.ok(current.some(e=>e.questions.some(q=>q.type==='combo'&&q.assertions.some(a=>/esquema inicial desadaptativo de crenças intermediárias/.test(a.text)))),
  'Distrator revisado compara conceitos próximos');
});

test('Revisão do primeiro semestre preserva números dos simulados e o banco de fontes',()=>{
 const src=read('primeiro-semestre-dados.js'),raw=JSON.parse(src.split('window.PSICO_FIRST_SEM_DATA=')[1].replace(/;\s*$/,''));
 assert.equal(Object.keys(raw).length,7);
 for(const arr of Object.values(raw)){
  assert.ok(arr.length>=14);
  assert.ok(arr.every(topic=>topic.length===5&&Number.isInteger(topic[4])));
 }
 const win={PSICO_FIRST_SEM_DATA:raw,PSICO_FIRST_SEM_SOURCES:{}};
 vm.runInNewContext(read('primeiro-semestre-relembrar.js'),{window:win});
 const db={topics:{},exams:[]};
 win.PSICO_FIRST_SEMESTER.apply(db);
 assert.equal(db.exams.length,35,'Cinco simulados nas sete matérias');
 assert.ok(db.exams.every(e=>e.questions.length===12));
 assert.equal(new Set(db.exams.map(e=>e.id)).size,35);
 const ids=db.exams.map(e=>e.id);
 win.PSICO_FIRST_SEMESTER.apply(db);
 assert.deepEqual(db.exams.map(e=>e.id),ids,'Não duplicar IDs nem reiniciar progresso');
 assert.ok(db.exams.every(e=>e.id.startsWith('relembrar-2026-1-')));
});


test('Alternativas dos 13 cursos são relevantes, únicas e só revelam a melhor hipótese após a escolha',()=>{
 const raw=JSON.parse(html.match(/<script id="dataset" type="application\/json">([\s\S]*?)<\/script>/)[1]);
 const content=read('psicomoodle-new-content.js');
 const social=JSON.parse(content.match(/const DATA=(\{[\s\S]*?\});\s*\n/)[1]).social;
 const runtime={window:{PSICOMOODLE_NEW_CONTENT:{social}}};
 vm.runInNewContext(read('estudos-dirigidos-meta.js'),runtime);
 vm.runInNewContext(read('metapsicologia-p2-pratica.js'),runtime);
 vm.runInNewContext(read('avaliacao-p3-pratica.js'),runtime);
 vm.runInNewContext(read('simulados-finais-2026.js'),runtime);
 vm.runInNewContext(read('simulados-grupos-filme-2026.js'),runtime);
 runtime.window.PSICO_FINAL_EXAMS.apply(raw);
 const current=['tcc','familia','meta','grupos','social','avaliacao'].flatMap(subject=>{
  const ctrl=runtime.window.PSICO_FINAL_EXAMS;
  const revision=subject==='familia'?ctrl.familyVersion:subject==='meta'?ctrl.metaVersion:
   subject==='grupos'?ctrl.groupVersion:subject==='social'?ctrl.socialVersion:subject==='avaliacao'?ctrl.evaluationVersion:ctrl.version;
  const exams=raw.exams.filter(e=>e.subject===subject&&e.final2026&&e.revision===revision);
  assert.equal(exams.length,5,'Cinco simulados de '+subject);
  return exams;
 });
 assert.equal(current.length,30);
 assert.equal(current.reduce((n,e)=>n+e.questions.length,0),385);
 for(const e of current){
  assert.equal(new Set(e.questions.map(q=>q.id)).size,e.questions.length,'IDs únicos: '+e.id);
  for(const q of e.questions){
   if(e.subject==='meta')assert.doesNotMatch(JSON.stringify(q),/ang[uú]sti/i,'Sem angústia no recorte P2');
   if(q.type==='choice'||q.type==='combo'){
    assert.ok(q.answer>=0&&q.answer<q.options.length,'Gabarito válido: '+q.id);
    const labels=q.options.map(o=>typeof o==='string'?o:o.text);
    assert.equal(new Set(labels).size,labels.length,'Alternativas repetidas: '+q.id);
    if(q.type==='choice')assert.ok(labels.every(v=>v?.trim()?.length>18),'Alternativa vazia ou caricatural: '+q.id);
   }
   if(q.type==='choice'){
    assert.equal(q.options.filter(o=>o.correct===true).length,1,'Uma única melhor resposta: '+q.id);
    assert.equal(q.answer,q.options.findIndex(o=>o.correct===true),'Gabarito sincronizado: '+q.id);
   }
   if(q.type==='combo'){
    assert.equal(q.assertions.filter(a=>a.truth).length,3,'Três assertivas corretas: '+q.id);
    assert.deepEqual(Array.from(q.correct),Array.from(q.assertions.filter(a=>a.truth).map(a=>a.l)),'Combinação coerente: '+q.id);
   }
  }
 }
 const active={window:{PSICO_CASES:{}}};
 for(const name of ['estudos-casos-data.js','casos-act-social.js','casos-finais-2026.js'])
  vm.runInNewContext(read(name),active);
 const firstData=JSON.parse(read('primeiro-semestre-dados.js').split('window.PSICO_FIRST_SEM_DATA=')[1].replace(/;\s*$/,''));
 const first={PSICO_FIRST_SEM_DATA:firstData,PSICO_FIRST_SEM_SOURCES:{}};
 vm.runInNewContext(read('primeiro-semestre-relembrar.js'),{window:first});
 const firstDB={topics:{},exams:[]};first.PSICO_FIRST_SEMESTER.apply(firstDB);
 assert.equal(firstDB.exams.length,35);
 assert.equal(firstDB.exams.reduce((n,e)=>n+e.questions.length,0),420);
 for(const e of firstDB.exams)for(const q of e.questions)if(q.type==='choice'){
  assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length,'Simulado do 1º semestre sem repetição: '+q.id);
  assert.ok(q.options[q.answer],'Gabarito do 1º semestre: '+q.id);
 }
 Object.assign(active.window.PSICO_CASES,first.PSICO_CASES);
 const cases=Object.values(active.window.PSICO_CASES).flat();
 assert.equal(cases.length,52,'Todos os estudos de caso preservados, incluindo os novos casos P3');
 const positions=[0,0,0];let stages=0;
 for(const c of cases)for(const [i,stage] of c.stages.entries()){
  stages++;
  assert.equal(stage.choices.length,3,'Três alternativas no caso: '+c.id+'/'+i);
  assert.equal(new Set(stage.choices.map(o=>o.label)).size,3,'Sem duplicatas: '+c.id+'/'+i);
  assert.ok(stage.choices.every(o=>o.label&&o.reason&&o.outcome),'Feedback para cada hipótese');
  const best=stage.choices.filter(o=>o.best===true);
  assert.equal(best.length,1,'Uma melhor hipótese identificada: '+c.id+'/'+i);
  positions[stage.choices.findIndex(o=>o.best===true)]++;
  assert.ok(stage.choices.every(o=>o.label.length>=45),'Respostas fundamentadas e não caricatas: '+c.id+'/'+i);
  assert.doesNotMatch(stage.choices.map(o=>o.label).join(' '),
   /afirmar que ela tem um transtorno apenas pelo relato|pedir que ela simplesmente pare de pensar|concluir que o adolescente é responsável pela recuperação/i);
 }
 assert.equal(stages,104,'As duas decisões de cada estudo foram preservadas');
 assert.ok(positions.every(n=>n>=15),'Não entregar gabarito pela posição fixa: '+positions.join('/'));
 assert.match(read('estudo-ativo.js'),/strongest=st\.choices\.findIndex\(option=>option\.best===true\)/);
 assert.match(read('estudo-ativo.js'),/s\.chosen<0\?'':/,'A resposta só aparece depois da escolha');
 const begin=html.indexOf('<section id="offline-simulados">'),end=html.indexOf('</section>',begin);
 const offline=html.slice(begin,end);
 assert.equal((offline.match(/<summary>Questão \d+/g)||[]).length,385,'Leitura offline corresponde às provas atuais');
 assert.doesNotMatch(offline,/ang[uú]stia/i,'Não reintroduzir angústia na leitura de Metapsicologia');
});


test('Avaliação Psicológica P3 mantém 21 tópicos, uma única correta e provas variadas',()=>{
 const runtime={window:{},document:{addEventListener:()=>{},querySelector:()=>null,querySelectorAll:()=>[]}};
 vm.runInNewContext(read('avaliacao-p3-pratica.js'),runtime);
 const topics=runtime.window.PSICO_AVALIACAO_P3_PRACTICE?.topics;
 assert.equal(topics?.length,21,'Banco P3 segue estudo dirigido docente de 21 itens');
 assert.equal(new Set(topics.map(x=>x.title)).size,21,'Tópicos P3 sem repetição');
 assert.ok(topics.every(x=>x.question&&x.explanation&&x.whyWrong&&x.distractors.length===4));
 assert.deepEqual(topics.reduce((acc,t)=>(acc[t.section]=(acc[t.section]||0)+1,acc),{}),{
  'PARTE I – ENTREVISTA DE DEVOLUÇÃO':3,
  'PARTE II – AVALIAÇÃO PSICOLÓGICA ORGANIZACIONAL':4,
  'PARTE III – AVALIAÇÃO PSICOLÓGICA NO CONTEXTO HOSPITALAR E COM PACIENTES TRANS':6,
  'PARTE IV – PERÍCIA PSICOLÓGICA':3,
  'PARTE V – ÉTICA NA AVALIAÇÃO PSICOLÓGICA':5
 });
 vm.runInNewContext(read('simulados-finais-2026.js'),runtime);
 const db={subjects:{avaliacao:{}},topics:{avaliacao:[]},exams:[]};
 runtime.window.PSICO_FINAL_EXAMS.apply(db);
 assert.equal(db.topics.avaliacao.length,21,'A revisão recebe os 21 tópicos');
 const version=runtime.window.PSICO_FINAL_EXAMS.evaluationVersion;
 const exams=db.exams.filter(e=>e.revision===version);
 assert.equal(exams.length,5);
 assert.ok(exams.every(e=>e.questions.length===15));
 for(const exam of exams){
  assert.equal(exam.questions.filter(q=>q.type==='essay').length,2,'Duas dissertativas do roteiro P3');
  assert.equal(exam.questions.filter(q=>(q.prompt||'').startsWith('Situação breve:')).length,1,'Um caso curto por simulado');
  for(const q of exam.questions){
   if(q.type==='choice'){
    assert.equal(q.options.length,5);
    assert.equal(new Set(q.options.map(o=>o.text)).size,5,'Alternativas exclusivas do mesmo assunto');
    assert.ok(q.options.every(o=>o.text.length>60&&o.why?.length>80));
    assert.equal(q.options.filter(o=>o.correct).length,1);
    assert.equal(q.options[q.answer].correct,true);
   }
   if(q.type==='combo'){
    assert.equal(q.assertions.length,5);
    assert.equal(q.assertions.filter(x=>x.truth).length,3);
    assert.equal(q.options[q.answer],'Apenas '+q.correct.join(', ')+'.');
   }
   if(q.type==='essay')assert.ok(q.model?.length>200,'Resposta-modelo extensa e explicativa');
  }
 }
 vm.runInNewContext(read('revisao-erros.js'),runtime);
 for(const t of topics){
  const affirm=runtime.window.PSICO_REVIEW_ERRORS.affirmations('avaliacao',t);
  assert.equal(affirm.correct,t.definition);
  assert.equal(affirm.incorrect,t.myth);
 }
 vm.runInNewContext(read('estudo-ativo.js'),runtime);
 runtime.window.PSICO_PRACTICE.flashcards('avaliacao',topics,'2026/2');
 assert.equal(runtime.window.PSICO_PRACTICE.flashTutorialState('avaliacao').count,21);
 const i=html.indexOf('<article id="offline-avaliacao"'),j=html.indexOf('</article>',i);
 assert.ok(i>0&&j>i);
 const offline=html.slice(i,j);
 assert.equal((offline.match(/<strong>Conceito:/g)||[]).length,21,'Versão offline reflete a P3');
 assert.match(html,/subject==='avaliacao'\?window\.PSICO_FINAL_EXAMS\?\.evaluationVersion/);
});


test('Metapsicologia P2 usa exatamente as 28 perguntas em simulados, flashcards e revisão',()=>{
 const runtime={window:{},document:{addEventListener:()=>{},querySelector:()=>null,querySelectorAll:()=>[]}};
 vm.runInNewContext(read('estudos-dirigidos-meta.js'),runtime);
 vm.runInNewContext(read('metapsicologia-p2-pratica.js'),runtime);
 const bank=runtime.window.PSICO_META_P2_PRACTICE?.topics;
 assert.equal(bank?.length,28,'Banco único do roteiro P2');
 assert.deepEqual(bank.reduce((a,q)=>(a[q.section]=(a[q.section]||0)+1,a),{}),
  {'Segunda tópica':9,'Édipo':12,'Pulsão':7});
 assert.ok(bank.every(q=>!/^ang[uú]stia$/i.test(q.section)));
 vm.runInNewContext(read('simulados-finais-2026.js'),runtime);
 const db={subjects:{meta:{}},topics:{meta:[]},exams:[]};
 runtime.window.PSICO_FINAL_EXAMS.apply(db);
 assert.equal(db.topics.meta.length,28,'A revisão utiliza o banco do professor');
 assert.equal(db.exams.length,5,'Cinco simulados atuais de Metapsicologia');
 assert.ok(db.exams.every(e=>e.questions.length===15),'Quinze questões por prova');
 assert.ok(db.exams.every(e=>e.revision===runtime.window.PSICO_FINAL_EXAMS.metaVersion));
 for(const exam of db.exams)for(const q of exam.questions){
  assert.doesNotMatch(q.concept||'',/ang[uú]stia/i);
  if(q.type==='choice'){
   assert.equal(q.options.length,5);
   assert.equal(new Set(q.options.map(o=>o.text)).size,5,'Alternativas distintas');
   assert.ok(q.options.every(o=>o.text.length>=55),'Distratores desenvolvidos');
   assert.equal(q.options.filter(o=>o.correct).length,1);
   assert.equal(q.options[q.answer].correct,true);
  }
  if(q.type==='combo'){
   assert.equal(q.assertions.length,5);
   assert.equal(q.assertions.filter(a=>a.truth).length,3);
   assert.equal(q.options[q.answer],'Apenas '+q.correct.join(', ')+'.');
  }
 }
 vm.runInNewContext(read('revisao-erros.js'),runtime);
 for(const topic of bank){
  const affirm=runtime.window.PSICO_REVIEW_ERRORS.affirmations('meta',topic);
  assert.equal(affirm.correct,topic.definition);
  assert.equal(affirm.incorrect,topic.incorrect,'Revisão usa confusões conceituais próprias');
  assert.notEqual(affirm.incorrect,topic.myth,'Simulados preservam seus distratores originais');
  assert.equal(runtime.window.PSICO_REVIEW_ERRORS.explain('meta',topic),topic.whyWrong);
  assert.ok(topic.whyWrong.length>=80,'Cada equívoco tem correção didática detalhada');
 }
 vm.runInNewContext(read('estudo-ativo.js'),runtime);
 runtime.window.PSICO_PRACTICE.flashcards('meta',db.topics.meta,'2026/2');
 assert.equal(runtime.window.PSICO_PRACTICE.flashTutorialState('meta').count,28,'Flashcards oficiais com respostas individuais');
});


test('Recuperação de senha preserva login e troca de senha por e-mail',()=>{
 const start=html.indexOf('/* Perfis e ranking online');
 assert.ok(start>0,'Controlador de contas existente');
 const end=html.indexOf('</script>',start);
 assert.ok(end>start,'Script de contas completo');
 const authScript=html.slice(start,end);
 assert.doesNotThrow(()=>new vm.Script(authScript),'Sintaxe do login e da recuperação válida');
 for(const key of [
  'data-account-action="forgot-password-view"',
  "id=\"recoveryEmailForm\"",
  "id=\"recoveryPasswordForm\"",
  'resetPasswordForEmail(email,{redirectTo:CONFIRMATION_RETURN_URL})',
  "auth.updateUser({password})",
  "event==='PASSWORD_RECOVERY'",
  'recoveryLinkError',
  "modalView='recovery-done'"
 ])assert.ok(authScript.includes(key),'Recuperação incompleta: '+key);
 assert.match(authScript,/password!==confirmation/,'Nova senha confirmada antes de salvar');
 assert.match(authScript,/client\.auth\.getUser\(\)/,'Validação da sessão antes da atualização');
 assert.match(authScript,/client\.auth\.signOut\(\)/,'Encerra sessão após troca de senha');
});

test('Chamadas ficam desativadas em grupos e conversas privadas, sem afetar mensagens',()=>{
 assert.ok(!html.includes('pm-group-call-js')&&!html.includes('group-call.js'),'controlador de chamadas não pode ser carregado');
 assert.ok(!html.includes('pm-group-call-css')&&!html.includes('group-call.css'),'estilos exclusivos da call não podem ser carregados');
 assert.doesNotMatch(html,/data-gc-open|data-gc-private|data-pm-maintenance-call/,'nenhum botão de call para grupo, privado ou manutenção');
 assert.doesNotMatch(html,/uentzoulGroupCallBridge|uentzoulGroupCalls/,'API de chamadas não pode ficar acessível no HTML');
 assert.doesNotMatch(html,/Entrar na call|Entrar na call privada/,'mensagens sem convites para call');
 assert.match(html,/data-dmw-group/,'informações dos grupos preservadas');
 assert.match(html,/data-dm-profile/,'perfil das conversas privadas preservado');
 assert.ok(html.includes('dmThreadHtml()'),'visualização do histórico de mensagens preservada');
 assert.ok(html.includes('dmComposer()'),'compositor de mensagens preservado');
});

test('A desativação de calls mantém navegação e chats, sem scripts WebRTC no HTML',()=>{
 assert.ok(!html.includes('group-call.js')&&!html.includes('group-call.css'),'nenhum carregamento de módulo antigo');
 assert.doesNotMatch(html,/data-gc-action|data-gc-open|data-gc-private/,'interface sem controles de chamada');
 assert.ok(html.includes('window.uentzoulMessenger={render:dmRender'),'sistema normal de mensagens segue disponível');
 assert.ok(html.includes('chat-mobile-viewport.js'),'layout móvel do chat permanece ativo');
});

test('Auditoria de atualização protege estudo, modais e leitura do primeiro semestre',()=>{
 const version=read('site-version.js');
 const course=read('course-week-manager.js');
 const study=read('estudos-dirigidos.js');
 const library=read('library-manager.js');
 assert.doesNotThrow(()=>new vm.Script(version),'notificação de versão válida');
 assert.doesNotThrow(()=>new vm.Script(course),'catálogo de disciplinas válido');
 assert.doesNotThrow(()=>new vm.Script(study),'roteiros de estudo válidos');
 assert.doesNotThrow(()=>new vm.Script(library),'biblioteca válida');
 // Antes o HTML verificava uma nova versão e chamava reload mesmo com um estudante lendo.
 assert.ok(!html.includes('function applyVersion()'),'mecanismo de atualização silenciosa removido');
 assert.ok(!html.includes('setInterval(applyVersion,5000)'),'checagem invasiva de 5 segundos removida');
 assert.ok(!html.includes('location.reload();'),'HTML não recarrega a página por conta própria');
 assert.ok(version.includes("action.addEventListener('click',()=>reload(version))"),'atualização depende de clique');
 assert.ok(version.includes('promptUpdate(latest)'),'nova publicação gera aviso, sem recarregar');
 // Uma consulta de simulados não pode remontar explicações, provas ou trilhas.
 const geStart=html.indexOf('async function geLoad(forceRender=false)');
 const geEnd=html.indexOf('async function geCreate()',geStart);
 assert.ok(geStart>0&&geEnd>geStart,'função de sincronização dos simulados encontrada');
 const geBlock=html.slice(geStart,geEnd);
 assert.ok(!geBlock.includes("if(current.page==='exams'||current.page==='subject')render()"),'sem redraw no início da sincronização');
 assert.ok(geBlock.includes("current.page==='subject'&&current.subjectArea==='tests'&&!ge.selected"),'sincronização limitada à lista de simulados da disciplina, sem remontar explicações');
 assert.ok(geBlock.includes('(forceRender||!wasLoaded)'),'atualizações periódicas só atualizam dados');
 assert.ok(geBlock.includes('userReading'),'modal, detalhes e edição preservados');
 assert.ok(html.includes("geLoad(true);return"),'botão atualizar simulados continua funcional');
 assert.ok(course.includes('if(subjectsChanged)bridge()?.applyExtraSubjects?.(additional)'),'catálogo sem alterações não remonta o primeiro semestre');
 // O contêiner sd-guide já nasce aberto; apenas respostas abertas e foco do usuário devem impedir a sincronização.
 assert.ok(study.includes("node.contains(document.activeElement)||node.querySelector('.sd-answer-toggle[open],input:focus,textarea:focus')"),'estudo dirigido com resposta aberta ou foco não é substituído ao sincronizar');
 assert.ok(study.includes('<details class="sd-answer-toggle">'),'a proteção corresponde ao elemento real da resposta');
 assert.ok(study.includes('<details class="sd-guide" open>'),'o contêiner padrão aberto não impede a atualização de dados');
 assert.ok(library.includes('if(needsInitialPaint&&!reviewed.length)paint()'),'sincronização da biblioteca não descarta formulários de upload em andamento');
});

// Regressão: mudanças rápidas de mídia não podem terminar a chamada.
// Cada participante tem um elemento de áudio separado e controle local próprio.
test('Nenhuma função WebRTC é inicializada pela página de mensagens',()=>{
 assert.doesNotMatch(html,/new RTCPeerConnection|navigator\\.mediaDevices\\.getDisplayMedia/,'código de chamada não está embutido');
 assert.doesNotMatch(html,/uentzoulGroupCallBridge|uentzoulGroupCalls/,'módulo de call não está habilitado');
 assert.match(html,/uentzoulMessenger/,'mensageiro continua funcionando');
});

test('Trilhas convencionais removidas, vídeos de Metapsicologia preservados',()=>{
 const trail=read('trilhas-estudos.js');
 const visual=read('trilhas-estudos.css');
 const integrated=read('trilha-integrada.js');
 const first=read('primeiro-semestre-relembrar.js');
 const video=read('metapsicologia-p2.html');
 assert.match(trail,/metapsicologia-p2\.html/,'atalho para vídeos continua acessível');
 assert.match(trail,/video-trail-link/,'Metapsicologia mantém uma entrada específica');
 assert.match(visual,/subjectArea:trail/,'ocultação prévia evita exibir cartões removidos');
 assert.doesNotMatch(first,/function trailView\(/,'trilha do primeiro semestre foi retirada');
 assert.doesNotMatch(first,/Trilha de Estudos para Relembrar/,'menu antigo foi retirado');
 assert.doesNotMatch(integrated,/function render\(ctx\)/,'trilha integrada desativada');
 assert.match(video,/progressNumber/,'página independente de aulas gravadas permanece');
});

test('Questões didáticas mais claras preservam estrutura e gabaritos',()=>{
 const match=html.match(/<script id="dataset" type="application\/json">([\s\S]*?)<\/script>/);
 assert.ok(match,'banco de questões continua no HTML');
 const data=JSON.parse(match[1]);
 const subjects=['tcc','familia','meta','grupos','social','avaliacao'];
 assert.deepEqual(Object.keys(data.topics).sort(),subjects.sort());
 assert.ok(data.exams.length>=30,'as provas anteriores continuam cadastradas');
 const questions=data.exams.flatMap(exam=>exam.questions||[]);
 assert.ok(questions.length>=295,'questões existentes não foram apagadas');
 assert.ok(questions.every(question=>typeof question.id==='string'&&question.id.length>0),'IDs das questões são preservados');
 assert.ok(questions.every(question=>question.type==='essay'?Boolean(question.model):question.answer!==undefined),'questões objetivas mantêm gabaritos e dissertativas mantêm respostas-modelo');
 assert.ok(!questions.some(question=>/com precisão conceitual/i.test(question.prompt||'')),'enunciados antigos e desnecessariamente longos foram reescritos');
});


test('Cargo exclusivo de Concursos fica na modalidade após atualização, histórico e cliques de semestres',async()=>{
 const bootstrap=read('concursos-bootstrap.js'),contest=read('concursos.js'),resume=read('navigation-resume.js'),css=read('concursos.css');
 assert.match(resume,/if\(onlyContest\(\)\|\|isContestPage\(\)\)/,'restauração geral não pode sobrepor concursos');
 assert.match(contest,/onlyContest\(\)\?null:history\.state/,'conta exclusiva limpa histórico acadêmico');
 assert.match(contest,/if\(onlyContest\(\)\)\{e\.preventDefault\(\);e\.stopImmediatePropagation\(\);return;\}/,'IA não abre seção externa');
 assert.match(css,/html\.pm-concurso-user #semesterDropdown\{display:none!important\}/,'seletor não exibe semestres');
 assert.match(css,/html\.pm-concurso-user #nav \[data-page\]:not\(\[data-page="home"\]\):not\(\[data-page="exams"\]\)/);
 const handlers={},classes=new Set();
 class MockElement{
  constructor(selector){this.selector=selector;}
  closest(selector){return selector.includes(this.selector)?this:null;}
 }
 const location={pathname:'/estudos/',search:'',hash:'#semestre'};
 const history={state:{screen:{page:'home'},semester:'2026/2'},replaceState(state,_,url){
  this.state=state;location.hash=url.includes('#')?url.slice(url.indexOf('#')):'';
 }};
 const main={innerHTML:'<div>Semestres</div>',querySelector(selector){
  if(selector==='.concursos-pending'&&this.innerHTML.includes('concursos-pending'))return {};
  if(selector==='.concursos-shell'&&this.innerHTML.includes('concursos-shell'))return {};
  return null;
 }};
 const label={textContent:'2º semestre'};
 const semester={attributes:{},setAttribute(k,v){this.attributes[k]=v;},removeAttribute(k){delete this.attributes[k];},tabIndex:0};
 const dropdown={hidden:false};
 const nodes={main,semesterCurrentLabel:label,semesterCurrent:semester,semesterDropdown:dropdown};
 const document={
  documentElement:{classList:{
   add(...keys){keys.forEach(k=>classes.add(k));},
   remove(...keys){keys.forEach(k=>classes.delete(k));}
  }},
  getElementById:id=>nodes[id]||null,
  querySelectorAll:()=>[],
  createElement:tag=>({tagName:tag,remove(){},onload:null}),
  head:{appendChild(node){node.onload?.();}},
  readyState:'complete',hidden:false
 };
 const user={id:'concursista-1',is_anonymous:false};
 let roleReply={admin:false,concurso:true};
 const client={rpc:async()=>({data:roleReply}),from:()=>({
  select:()=>({eq:()=>({single:async()=>({data:{payload:{questions:Array(200).fill({})}}})})})
 })};
 const window={uentzoulAIAuth:{user:()=>user,client:()=>client},addEventListener(name,fn){
  (handlers[name]||=[]).push(fn);
 }};
 vm.runInNewContext(bootstrap,{window,document,history,location,Element:MockElement,setInterval(){},console,Date,Promise});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(window.uentzoulContestAccess.isOnlyContest(),true);
 assert.equal(location.hash,'#concursos');
 assert.equal(history.state,null,'histórico de semestre descartado');
 assert.equal(label.textContent,'Concursos');
 assert.equal(dropdown.hidden,true);
 assert.ok(classes.has('pm-concurso-user'));
 let stopped=false;location.hash='#semestre';history.state={semester:'2026/1'};
 handlers.popstate[0]({stopImmediatePropagation(){stopped=true;}});
 assert.equal(stopped,true,'histórico anterior é barrado');
 assert.equal(location.hash,'#concursos');
 assert.equal(history.state,null);
 let blocked=false;
 handlers.click[0]({target:new MockElement('#semesterCurrent'),preventDefault(){blocked=true;},stopImmediatePropagation(){}});
 assert.equal(blocked,true,'clique no seletor não abre semestres');
 // O administrador não fica preso a Concursos, mesmo possuindo também esse cargo.
 roleReply={admin:true,concurso:true};
 handlers['uentzoul:auth'][0]();
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(window.uentzoulContestAccess.isOnlyContest(),false);
 assert.ok(!classes.has('pm-concurso-user'));
 assert.equal(semester.attributes['aria-disabled'],undefined);
 stopped=false;location.hash='#outro-semestre';
 handlers.popstate[0]({stopImmediatePropagation(){stopped=true;}});
 assert.equal(stopped,false,'administrador continua livre para usar semestres');
 assert.equal(location.hash,'#outro-semestre');
});


test('Caderno fica cinza e inacessível para o cargo exclusivo Concursos, sem bloquear administradores',()=>{
 const contest=read('concursos.js'),bootstrap=read('concursos-bootstrap.js'),css=read('concursos.css'),notebook=read('site-version.js');
 assert.match(css,/html\.pm-concurso-user #navConcursoNotebook:disabled/,'Caderno de Concursos precisa aparecer cinza quando bloqueado');
 assert.match(css,/pointer-events:none!important/,'Caderno bloqueado não recebe cliques');
 assert.match(contest,/notebookButton\.disabled=locked/,'botão desativado apenas para conta exclusiva');
 assert.match(contest,/notebookButton\.setAttribute\('aria-disabled',String\(locked\)\)/,'estado acessível do botão');
 assert.match(contest,/if\(!active\|\|!allowed\(\)\|\|onlyContest\(\)&&dest==='caderno'\)return/,'navegação por função não pode abrir o Caderno');
 assert.match(contest,/if\(onlyContest\(\)&&view==='caderno'\)\{view='inicio';rememberView\(\);\}/,'histórico interno antigo não pode restaurar o Caderno');
 assert.match(contest,/if\(onlyContest\(\)\)return;\s*go\('caderno'\)/,'cliques em ambos os cadernos precisam ser bloqueados');
 assert.match(bootstrap,/#navCadernoPreview,#navConcursoNotebook/,'interceptar acesso antes do carregamento de Concursos');
 assert.match(notebook,/if\(contestLocked\(\)\)\{pendingOpenAfterLogin=false;deactivate\(\);return false;\}/,'caderno acadêmico não pode abrir por chamada direta');
 assert.match(notebook,/button\.disabled=unavailable/,'caderno acadêmico respeita acesso e restrição por dispositivo');
 assert.match(contest,/const onlyContest=\(\)=>rights\.concurso&&!rights\.admin/,'administrador continua com acesso');
});


test('Usuário Concurso é oculto da lateral até para administradores',async()=>{
 const sidebarStart=html.indexOf('let concursoHiddenIds=new Set();');
 const sidebarEnd=html.indexOf('function showModal(',sidebarStart);
 const queryStart=html.indexOf('async function hiddenConcursoProfiles(',sidebarEnd);
 const queryEnd=html.indexOf('window.uentzoulRefreshParticipants=',queryStart);
 assert.ok(sidebarStart>0&&sidebarEnd>sidebarStart&&queryStart>sidebarEnd&&queryEnd>queryStart,'código da lista e filtro disponível');
 const side=html.slice(sidebarStart,sidebarEnd),query=html.slice(queryStart,queryEnd);
 const panel={innerHTML:''};
 const profileId='11111111-1111-4111-8111-111111111111';
 const hiddenId='22222222-2222-4222-8222-222222222222';
 const profiles=[
  {user_id:profileId,display_name:'Administrador',avatar_url:''},
  {user_id:hiddenId,display_name:'Conta reservada de concurso',avatar_url:''},
  {user_id:'33333333-3333-4333-8333-333333333333',display_name:'Contato restrito',avatar_url:''}
 ];
 const seenTables=[];
 const mockClient={
  from(table){
   seenTables.push(table);
   return {select(){
    return {
     limit:async()=>({data:[{user_id:hiddenId}],error:null}),
     order:()=>({limit:async()=>({data:profiles,error:null})})
    };
   }};
  }
 };
 const sandbox={
  onlineUser:{id:profileId},client:mockClient,rankData:[],rankBusy:false,rankError:'',
  current:()=>({id:profileId,name:'Administrador',avatar:''}),$:id=>id==='profileSidebar'?panel:null,
  esc:s=>String(s),avatar:()=>'',bridge:{semester:()=>'2026/2'},
  window:{uentzoulAdminConfig:{isAdmin:()=>true},PSICO_COMMUNICATION:{denied:()=>false,blocked:id=>id==='33333333-3333-4333-8333-333333333333'}},console
 };
 const source='let rankData=[],rankBusy=false,rankError="",rankingSemester=null;\n'+side+'\n'+query+'\nloadRanking();';
 await vm.runInNewContext(source,sandbox);
 assert.ok(seenTables.includes('uentzoul_profiles'));
 assert.ok(seenTables.includes('uentzoul_concurso_users'));
 assert.match(panel.innerHTML,/Administrador/);
 assert.doesNotMatch(panel.innerHTML,/Conta reservada de concurso|Contato restrito/);
 assert.match(panel.innerHTML,/1 perfil/,'contagem exclui concursos');
 assert.match(html,/ge\.profiles=\(profiles\.data\|\|\[\]\)\.filter\(p=>!contestUsers\.has\(p\.user_id\)\)/,'compartilhamentos ocultam concursos');
 assert.match(html,/dm\.people=\(people\.data\|\|\[\]\)\.filter\(p=>!contestUsers\.has\(p\.user_id\)&&!window\.PSICO_COMMUNICATION\.blocked\(p\.user_id\)\)/,'contatos do chat ocultam concursos e contas restritas');
 assert.match(html,/dm\.people=\(people\.data\|\|\[\]\)\.filter\(p=>!concursoHiddenIds\.has\(p\.user_id\)&&!window\.PSICO_COMMUNICATION\.blocked\(p\.user_id\)\)/,'carregador final também oculta contas restritas');
 assert.match(html,/if\(!dmValid\(id\)\|\|id===onlineUser\.id\|\|concursoHiddenIds\.has\(id\)\)return/,'concurso não pode ser aberto por contato direto');
 const contests=read('concursos.js');
 assert.match(contests,/uentzoulRefreshParticipants\?\.\(\)/,'mudanças de cargo atualizam a lateral');
});

test('Biblioteca sincroniza documentos sem reconstruir a tela inteira e sem piscar',()=>{
 const editor=read('materiais-editor.js');
 assert.match(editor,/window\.dispatchEvent\(new Event\('uentzoul:material-placements-updated'\)\)/);
 const begin=html.indexOf('let docsRefreshTimer=null;');
 const end=html.indexOf("window.addEventListener('uentzoul:material-placements-updated'",begin);
 assert.ok(begin>0&&end>begin,'mecanismo localizado existe');
 const code=html.slice(begin,end);
 assert.match(code,/existing\.replaceWith\(next\)/);
 assert.doesNotMatch(code,/document\.getElementById\('main'\)\.innerHTML\s*=/);
 let active={page:'subject',subjectArea:'docs',subject:'tcc'};
 let isEditing=false,replacements=0,calls=0,id=0;
 const pending=new Map();
 let displayed;
 function node(mark){
  return {mark,isEqualNode(other){return this.mark===other?.mark},
   replaceWith(other){displayed=other;replacements++}};
 }
 displayed=node('anterior');
 const fake={
  current:active,semester:'2026/2',
  window:{PSICO_MATERIAL_EDITOR:{isEditing:()=>isEditing}},
  setTimeout(fn){const n=++id;pending.set(n,fn);return n},
  clearTimeout(n){pending.delete(n)},
  document:{
   querySelector(){return displayed},
   createElement(){return {set innerHTML(value){this.markup=value},
    querySelector(){return node(this.markup)}}}
  },
  renderSubject(){calls++;return 'conteudo-atualizado'},
  renderThirdSemester(){return 'conteudo-atualizado'},
  console
 };
 const run=vm.runInNewContext(code+'\n;({scheduleDocsRefresh})',fake).scheduleDocsRefresh;
 const flush=()=>{const jobs=[...pending.values()];pending.clear();jobs.forEach(job=>job())};
 for(let i=0;i<12;i++)run();
 assert.equal(pending.size,1,'12 notificações devem produzir uma só atualização');
 flush();
 assert.equal(replacements,1);
 assert.equal(calls,1);
 for(let i=0;i<10;i++)run();
 flush();
 assert.equal(replacements,1,'conteúdo igual não deve tocar no DOM');
 isEditing=true;run();
 assert.equal(pending.size,0,'edição não pode ser interrompida');
 isEditing=false;active.page='home';run();
 assert.equal(pending.size,0,'outras páginas não devem atualizar materiais');
});


test('Avaliação P3 oferece 21 conteúdos revisáveis baseados no roteiro detalhado',()=>{
 const reviewModule=read('conteudos-revisao-p3-2026.js');
 const source=read('avaliacao-p3-pratica.js');
 const w={};
 vm.runInNewContext(source,{window:w});
 vm.runInNewContext(reviewModule,{window:w});
 const topics=w.PSICO_DEEP_REVIEWS.get('avaliacao');
 assert.equal(topics.length,21);
 assert.ok(new Set(topics.map(x=>x.section)).size>=4);
 for(const topic of topics)assert.ok(topic.title&&topic.definition&&topic.scenario&&topic.question&&topic.answer&&topic.source,topic.title);
 assert.match(html,/DB\.topics\[key\]=expanded/);
 assert.match(html,/conteudos-revisao-p3-2026\.js\?v=20261124-grupos-filme-v2/);
});

test('Grupos contém 30+ conceitos de Moreno e Rogers conectados ao filme e preserva as duas questões P2',()=>{
 const w={};
 vm.runInNewContext(read('conteudos-revisao-p3-2026.js'),{window:w});
 const topics=w.PSICO_DEEP_REVIEWS.get('grupos');
 assert.ok(topics.length>=40);
 assert.ok(topics.filter(x=>x.section.startsWith('Moreno')).length>=15);
 assert.ok(topics.filter(x=>x.section.startsWith('Rogers')).length>=12);
 for(const topic of topics)assert.ok(topic.title&&topic.definition&&topic.scenario&&!topic.myth&&topic.question&&topic.answer,topic.title);
 assert.ok(topics.some(x=>x.title.includes('Sociometria')));
 assert.ok(topics.some(x=>x.title.includes('Inversão de papéis')));
 assert.ok(topics.some(x=>x.title.includes('Tele:')));
 assert.ok(topics.some(x=>x.title.includes('Congruência')));
 assert.ok(topics.some(x=>x.title.includes('Feedback')));
 assert.ok(topics.some(x=>x.title.includes('Jogo da linha')));
 assert.match(read('simulados-grupos-filme-2026.js'),/questions:\[morenoQuestion,rogersQuestion\]/);
 assert.match(html,/review-chapter-label/);
 assert.match(html,/review-practice-question/);
 assert.match(html,/review-practice-answer/);
});


test('Identidade PsicoTeca preserva a mesma marca em desktop, celular e favicon',()=>{
 const name='PsicoTeca';
 const canonical='M9 5H32C47 5 56 14 56 28C56 42 46 49 32 49H20V59H9Z M21 39C21 31 21 24 25 20C30 15 38 16 44 12V34C35 33 26 35 21 39Z M21 43C27 37 35 35 44 37V40C35 39 27 40 21 43Z';
 assert.match(html,/<title>PsicoTeca · Psicologia PUCRS<\/title>/);
 assert.match(html,/document\.title='PsicoTeca · Psicologia PUCRS '/);
 assert.match(html,/class="brand"><strong>PsicoTeca<\/strong>/);
 assert.match(html,/class="mobile-heading"><strong>PsicoTeca<\/strong>/);
 const marks=[...html.matchAll(/<span class="[^"]*psicoteca-brand-mark"[^>]*>(<svg[\s\S]*?<\/svg>)<\/span>/g)];
 assert.equal(marks.length,3,'desktop, mobile e versão sem JavaScript');
 for(const mark of marks)assert.ok(mark[1].includes(canonical));
 assert.ok(read('favicon.svg').includes(canonical));
 for(const page of [html,read('caderno.html'),read('extras.html')]){
  const head=page.match(/<head>[\s\S]*?<\/head>/i)[0];
  assert.match(head,/<link rel="icon" href="favicon\.svg\?v=[^"]+" type="image\/svg\+xml" sizes="any">/);
  assert.equal(page.match(/<link rel="icon"/g)?.length,1);
 }
 assert.match(html,/psicoteca-brand-mark>svg\{[^}]*width:100%;height:100%/);
 assert.match(read('caderno.js'),/nb-cover-foot">PSICOTECA/);
 assert.match(read('extras.html'),/<title>Extras · PsicoTeca<\/title>/);
 assert.match(read('biblioteca-livros.js'),/PSICOTECA \/ ACERVO DIGITAL/);
 assert.match(read('spotlight-tour.js'),/TOUR PELA PSICOTECA/);
 assert.ok(name);
});


test('Banner inicial exibe PsicoTeca e a marca canônica em todos os semestres',()=>{
 const start=html.indexOf('function renderHomeBrand(){'),end=html.indexOf('function renderHomeContent(',start);
 assert.ok(start>=0&&end>start);
 const ctx={window:{},esc:x=>String(x),semester:'2026/1'};
 const brand=vm.runInNewContext(html.slice(start,end)+';renderHomeBrand',ctx);
 for(const semester of ['2026/1','2026/2','2027/1']){
  ctx.semester=semester;
  const markup=brand();
  assert.match(markup,/<span class="slogan-logo" aria-hidden="true"><svg/);
  assert.match(markup,/<h1 class="slogan-title" aria-label="PsicoTeca">/);
  assert.ok(markup.includes('M9 5H32C47 5 56 14 56 28C56 42 46 49 32 49H20V59H9Z M21 39C21 31 21 24 25 20C30 15 38 16 44 12V34C35 33 26 35 21 39Z M21 43C27 37 35 35 44 37V40C35 39 27 40 21 43Z'),'mesmo desenho do cabeçalho');
  const letters=[...markup.matchAll(/<span style="--home-letter:\d+;--home-letter-delay:\d+ms">([^<]+)<\/span>/g)].map(x=>x[1]).join('');
  assert.equal(letters,'PsicoTeca');
  assert.match(markup,/Página inicial/);
  assert.doesNotMatch(markup,/home-brand-semester|Psicologia PUCRS/);
  assert.doesNotMatch(markup,new RegExp(semester));
 }
 assert.equal((html.match(/return renderHomeBrand\(\)\+renderHomeToday\(\)\+/g)||[]).length,2);
 assert.doesNotMatch(html,/<span class="slogan-logo" aria-hidden="true">Ψ<\/span>/);
 assert.doesNotMatch(html,/class="slogan-title-accent">Moodle<\/span>/);
 assert.match(html,/\.slogan-logo>svg\{[^}]*width:100%;height:100%/);
});

test('Início usa a grade real da turma, preserva os horários e abre capítulo verificado',()=>{
 const calc=html.match(/function homeClassTimeline\(lessons,periods\)\{[\s\S]*?\n\}/);
 assert.ok(calc);
 const ctx={};vm.createContext(ctx);
 vm.runInContext(calc[0]+';this.calc=homeClassTimeline',ctx);
 const data=JSON.parse(JSON.stringify(ctx.calc([{subject:'avaliacao'},{subject:'grupos'},{subject:'grupos'}],[{start:'14:00',end:'15:30'},{start:'15:45',end:'17:15'},{start:'17:30',end:'19:00'}])));
 assert.equal(data.start,780);assert.equal(data.end,1200);
 assert.deepEqual(data.blocks.map(b=>[b.subject,b.start,b.end]),[['avaliacao',840,930],['grupos',945,1035],['grupos',1050,1140]]);
 assert.equal(ctx.calc([],[]),null);
 assert.equal((html.match(/renderHomeToday\(\)\+/g)||[]).length,2,'todos os renderizadores iniciais');
 const daily=html.match(/function renderHomeToday\(\)\{[\s\S]*?\n\}/);
 assert.ok(daily);
 const dailyCtx={semester:'2026/1',homeRenderedDate:'old',homeLocalDate:()=> '2026-12-01',esc:x=>String(x),agendaAvailable:()=>false};
 vm.createContext(dailyCtx);
 const planSource=html.slice(html.indexOf('const HOME_PREVIEW_ROTATIONS='),html.indexOf("let homeRenderedDate='';"));
 const groupSource=html.slice(html.indexOf('const CLASS_GROUPS_2027_1='),html.indexOf('function classGroupPicker()'));
 Object.assign(dailyCtx,{homeClassTimeline:ctx.calc,CLASS_PERIODS_2026_2:[{start:'14:00',end:'15:30'},{start:'15:45',end:'17:15'},{start:'17:30',end:'19:00'}],DB:{subjects:{}},HOME_SHORT_SUBJECT:{},color:()=> '#123456'});
 vm.runInContext(groupSource+planSource+daily[0]+';this.daily=renderHomeToday;this.blocks=classBlocks2027',dailyCtx);
 const grid=day=>JSON.parse(JSON.stringify(dailyCtx.blocks(day)));
 assert.deepEqual(grid(1),[{subject:'grupos2',first:0,span:2},{subject:'psiquismo',first:2,span:1}]);
 assert.deepEqual(grid(2),[{subject:'escolar',first:0,span:1},{subject:'observacao',first:1,span:1},{subject:'psicopatologia',first:2,span:1}]);
 assert.deepEqual(grid(3),[{subject:'inteligencia',first:0,span:2},{subject:'psiquismo',first:2,span:1}]);
 assert.deepEqual(grid(4),[{subject:'etica',first:0,span:1},{subject:'psicopatologia',first:1,span:1},{subject:'escolar',first:2,span:1}]);
 assert.deepEqual(grid(5),[]);
 vm.runInContext("selectedClassGroup='347'",dailyCtx);
 assert.deepEqual(grid(1),[{subject:'escolar',first:0,span:1},{subject:'psicopatologia',first:1,span:1},{subject:'etica',first:2,span:1}]);
 assert.deepEqual(grid(2),[{subject:'inteligencia',first:0,span:1},{subject:'grupos2',first:1,span:2}]);
 assert.deepEqual(grid(3),[{subject:'psiquismo',first:0,span:2},{subject:'escolar',first:2,span:1}]);
 assert.deepEqual(grid(4),[{subject:'inteligencia',first:0,span:1},{subject:'observacao',first:1,span:1},{subject:'psicopatologia',first:2,span:1}]);
 vm.runInContext("selectedClassGroup='357'",dailyCtx);
 for(const semester of ['2026/1','2026/2']){
  dailyCtx.semester=semester;dailyCtx.homeRenderedDate='old';
  const archive=dailyCtx.daily();
  assert.match(archive,/class="home-daily" data-home-archive="true"/);
  assert.match(archive,/class="home-day-panel home-schedule".*id="homeDayHeading">Aulas<\/h2>/);
  assert.match(archive,/class="home-day-panel home-reading".*id="homeReadingHeading">Leitura do dia<\/h2>/);
  assert.match(archive,/data-reading-date=""/);
  assert.doesNotMatch(archive,/home-time-plot|home-class-block|home-reading-row|Turma |Simulação administrativa|agenda-tab:horarios/);
  assert.equal(dailyCtx.homeRenderedDate,'');
 }
 dailyCtx.semester='2027/1';
 const third=dailyCtx.daily();
 assert.match(third,/class="home-day-panel home-schedule"/);
 assert.match(third,/class="home-day-panel home-reading"/);
 assert.equal(dailyCtx.homeRenderedDate,'2026-12-01');
 assert.match(third,/data-home-preview="false"/);
 assert.doesNotMatch(third,/Simulação administrativa|Neurose: leituras psicanalíticas/);
 assert.equal((third.match(/class="home-class-block"/g)||[]).length,2);
 assert.match(third,/Turma 357/);assert.match(third,/14:00–17:15/);
 assert.match(third,/segunda-feira, 1 de março/);
 assert.match(third,/Próximas aulas/);
 const nextDate=day=>vm.runInContext('homeClassDate2027('+JSON.stringify(day)+').date',dailyCtx);
 assert.equal(nextDate('2026-12-10'),'2027-03-01');
 assert.equal(nextDate('2027-02-28'),'2027-03-01');
 assert.equal(nextDate('2027-03-01'),'2027-03-01');
 assert.equal(nextDate('2027-03-02'),'2027-03-02');
 assert.equal(nextDate('2027-03-05'),'2027-03-08');
 assert.equal(nextDate('2027-03-06'),'2027-03-08');
 vm.runInContext("HOME_CLASS_EXCLUDED_2027.add('2027-03-08')",dailyCtx);
 assert.equal(nextDate('2027-03-05'),'2027-03-09');
 vm.runInContext("HOME_CLASS_EXCLUDED_2027.clear();selectedClassGroup='347'",dailyCtx);
 assert.match(dailyCtx.daily(),/15:45–17:15/);
 assert.match(dailyCtx.daily(),/Turma 347/);
 assert.match(dailyCtx.daily(),/data-action="subject:escolar"/);
 assert.match(dailyCtx.daily(),/Psicologia Escolar e da Educação I/);
 assert.match(dailyCtx.daily(),/14:00–15:30/);
 vm.runInContext("selectedClassGroup='357'",dailyCtx);
 Object.assign(dailyCtx,{HOME_READING_CHAPTERS:{demo:{book:'macedo-neurose',title:'Neurose: leituras psicanalíticas',author:'Mônica Medeiros Kother Macedo (org.)',chapter:'2. Metapsicologia: diretrizes cartográficas à complexidade psíquica',readingLabel:'Capítulos 2 e 3',description:'Metapsicologia · De qual sexualidade falamos?'}},window:{uentzoulAdminConfig:{isAdmin:()=>true},PSICO_BOOK_LIBRARY:{previewCover:()=>'<span class="psb-cover-frame"></span>'}},homeClassTimeline:ctx.calc,CLASS_PERIODS_2026_2:[{start:'14:00',end:'15:30'},{start:'15:45',end:'17:15'},{start:'17:30',end:'19:00'}],DB:{subjects:{etica:{name:'Ética e Legislação em Psicologia'},grupos2:{name:'Psicologia dos Grupos II'},psicopatologia:{name:'Concepções em Psicopatologia'}}},HOME_SHORT_SUBJECT:{},color:()=> '#123456'});
 const preview=dailyCtx.daily();
 assert.match(preview,/data-home-preview="true"/);
 assert.equal((preview.match(/class="home-class-block"/g)||[]).length,2);
 assert.match(preview,/Neurose: leituras psicanalíticas/);
 assert.match(preview,/Capítulos 2 e 3/);
 assert.match(preview,/home-reading-mini psb-book/);
 assert.match(preview,/data-action="home-reading:demo"/);
 assert.match(preview,/Simulação administrativa/);
 dailyCtx.window.uentzoulAdminConfig.isAdmin=()=>false;
 assert.doesNotMatch(dailyCtx.daily(),/Simulação administrativa|Neurose: leituras psicanalíticas/);
 assert.equal((dailyCtx.daily().match(/class="home-class-block"/g)||[]).length,2);
 dailyCtx.window.uentzoulAIAuth={user:()=>({id:'b3bbd131-5c97-46bd-b711-c1cff3348bfb'})};
 const gustavoPreview=dailyCtx.daily();
 assert.match(gustavoPreview,/data-home-preview="true" data-home-admin="false"/);
 assert.equal((gustavoPreview.match(/class="home-class-block"/g)||[]).length,2);
 assert.doesNotMatch(gustavoPreview,/data-action="home-reading-manage"/);
 dailyCtx.homeLocalDate=()=> '2027-01-01';
 assert.match(dailyCtx.daily(),/data-home-preview="false"/);
 dailyCtx.homeLocalDate=()=> '2026-12-01';
 dailyCtx.window.uentzoulAIAuth.user=()=>({id:'another-user'});
 assert.match(dailyCtx.daily(),/data-home-preview="false"/);
 dailyCtx.window.uentzoulAdminConfig.isAdmin=()=>true;
 dailyCtx.homeLocalDate=()=> '2026-12-31';
 assert.match(dailyCtx.daily(),/data-home-preview="true"/);
 dailyCtx.homeLocalDate=()=> '2027-01-01';
 assert.match(dailyCtx.daily(),/data-home-preview="false"/);
 assert.doesNotMatch(dailyCtx.daily(),/Simulação administrativa|Neurose: leituras psicanalíticas/);
 assert.match(dailyCtx.daily(),/segunda-feira, 1 de março/);
 assert.equal((dailyCtx.daily().match(/class="home-class-block"/g)||[]).length,2);
 dailyCtx.homeLocalDate=()=> '2027-01-02';
 assert.match(dailyCtx.daily(),/data-home-preview="false"/);
 dailyCtx.window.PSICO_DAILY_READINGS={items:()=>assert.fail('O acervo não deve consultar leituras do dia')};
 dailyCtx.PTInicio={panorama:'<div class="pt-pano"></div>',news:short=>short?'compacta':'<section class="pt-news"></section>'};
 for(const semester of ['2026/1','2026/2']){
  dailyCtx.semester=semester;
  const archive=dailyCtx.daily();
  assert.match(archive,/pt-pano.*homeReadingHeading.*pt-news/);
  assert.doesNotMatch(archive,/home-reading-row|home-reading-manage|home-class-block|Turma |data-home-preview="true"/);
 }

 assert.doesNotMatch(html,/<div class="hero-status"><span>Progresso do semestre/);
 const home=html.slice(html.indexOf('function renderHome(){'),html.indexOf('const DIFFICULTY_STEPS='));
 assert.doesNotMatch(home,/Meu progresso|Agenda de avaliações/);
 assert.match(html,/document\.documentElement\.dataset\.pmRoute=current\.page/);
 assert.match(html,/html:not\(\[data-pm-route="messages"\]\) #profileSidebar/);
 const action=html.match(/function openHomeReading\(key,source=null\)\{[\s\S]*?\n\}/);
 assert.ok(action);
 const calls=[],readingItem=dailyCtx.HOME_READING_CHAPTERS.demo;
 const routeCtx={HOME_READING_CHAPTERS:{demo:readingItem},semester:'2027/1',homeLocalDate:()=> '2026-12-31',current:{page:'home'},document:{querySelector:()=>null},go:page=>calls.push(page),window:{uentzoulAdminConfig:{isAdmin:()=>true},PSICO_ACADEMIC_ACCESS:{verified:()=>false},PSICO_BOOK_LIBRARY:{openChapter:(...args)=>calls.push(args)}}};
 vm.createContext(routeCtx);vm.runInContext(planSource+action[0]+';this.openReading=openHomeReading',routeCtx);
 routeCtx.openReading('demo');assert.deepEqual(calls.splice(0),['books']);
 routeCtx.window.PSICO_ACADEMIC_ACCESS.verified=()=>true;
 routeCtx.window.PSICO_BOOK_LIBRARY.prepareBooksShelf=()=>calls.push('prepare-shelf');
 routeCtx.openReading('demo');assert.deepEqual(calls.splice(0),['prepare-shelf','books',[readingItem.book,readingItem.chapter]]);
 const cover={getBoundingClientRect:()=>({left:100,top:200,width:56,height:84})},row={dataset:{},isConnected:true,querySelector:s=>s==='.home-reading-mini .psb-cover-frame'?cover:null};
 routeCtx.document.querySelector=()=>row;
 let finish;
 routeCtx.go=page=>{calls.push(page);routeCtx.current.page=page;};
 routeCtx.window.PSICO_BOOK_LIBRARY.enterWithReveal=(nav,event,origin,options)=>{
  assert.equal(origin,cover);assert.equal(event,null);assert.equal(options.center,true);
  nav();finish=options.onComplete;
 };
 routeCtx.openReading('demo');assert.deepEqual(calls.splice(0),['prepare-shelf','books']);
 finish();assert.deepEqual(calls.splice(0),[[readingItem.book,readingItem.chapter]]);
 assert.equal(row.dataset.opening,undefined);
 routeCtx.current.page='home';routeCtx.window.uentzoulAdminConfig.isAdmin=()=>false;
 routeCtx.window.uentzoulAIAuth={user:()=>({id:'another-user'})};
 routeCtx.openReading('demo');assert.deepEqual(calls,[]);
 routeCtx.window.uentzoulAIAuth.user=()=>({id:'b3bbd131-5c97-46bd-b711-c1cff3348bfb'});
 routeCtx.openReading('demo');assert.deepEqual(calls.splice(0),['prepare-shelf','books']);
 finish();assert.deepEqual(calls.splice(0),[[readingItem.book,readingItem.chapter]]);
 routeCtx.current.page='home';routeCtx.homeLocalDate=()=> '2027-01-01';routeCtx.openReading('demo');assert.deepEqual(calls,[]);
 const reader=read('biblioteca-livros.js');
 const helper=reader.match(/function chapterLeafIndex\(map,entry\)\{[\s\S]*?\n\}/);
 assert.ok(helper);vm.runInContext(helper[0]+';this.find=chapterLeafIndex',ctx);
 assert.equal(ctx.find([{source:7,index:0},{source:7,index:1}],{source:7,index:1}),1);
 assert.equal(ctx.find([{source:7,index:0}],{source:7,index:1}),-1);
 assert.equal(ctx.find([{source:7,index:0}],{source:7,missing:true}),-1);
 assert.match(reader,/page=readingPage;chapterStartPage=requestedPage/);
 const toc=read('biblioteca-capitulos-revisados.js');
 const catalog=html.match(/const HOME_READING_CHAPTERS=\{[\s\S]*?\n\};/);
 assert.ok(catalog);
 vm.runInContext(catalog[0]+';this.chapters=HOME_READING_CHAPTERS;this.window={};'+toc,ctx);
 for(const item of Object.values(ctx.chapters))assert.ok(ctx.window.PSICO_BOOK_VERIFIED_TOC[item.book]?.some(e=>e.title===item.chapter&&!e.missing),item.book);
});


test('PsicoTeca mantém simulados nas disciplinas e renomeia ferramentas',()=>{
 const nav=html.slice(html.indexOf('<nav class="menu" id="nav">'),html.indexOf('</nav>',html.indexOf('<nav class="menu" id="nav">')));
 assert.doesNotMatch(nav,/data-page="exams"/);
 assert.match(nav,/<span class="nav-label">Comunicação<\/span>/);
 const sim={window:{}};vm.runInNewContext(read('simulados.js'),sim);
 const library=logged=>sim.window.PsicoSimulados.library([],[],'',logged,{},String);
 assert.match(library(true),/data-action="subjectCreateExam"/);
 assert.match(library(false),/data-action="tz-login"/);
 assert.ok(html.includes('geRenderList(k)'));
 const space=read('meu-espaco.html');
 assert.match(read('workspace-hub.js'),/>PsicoDocs</);
 assert.match(space,/ps-tool-brand-doc/);
 assert.match(read('workspace-hub.js'),/>PsicoSlides</);
 assert.match(space,/ps-tool-brand-deck/);
});

test('Meu Espaço é um lançador e cada editor tem uma biblioteca independente',()=>{
 const source=read('meu-espaco.html');
 const hub=read('workspace-hub.js');
 assert.match(source,/PsicoWorkspaceHub\.mount\(app,phoneWorkspace,wsHubOpen\)/);
 assert.match(hub,/data-do="library-doc"/);
 assert.match(hub,/data-do="library-deck"/);
 assert.doesNotMatch(hub,/id="filelist"|data-do="new-doc"|data-do="new-deck"/);
 const library=source.slice(source.indexOf('function library(kind)'),source.indexOf('function libraryResults('));
 assert.match(library,/Documento em branco/);
 assert.match(library,/Apresentação em branco/);
 assert.match(library,/Documentos recentes/);
 assert.match(library,/Apresentações recentes/);
 assert.match(source,/window\.history\.pushState\(state,'',url\)/);assert.match(source,/window\.addEventListener\('popstate',e=>applyWorkspaceRoute/);assert.match(source,/window\.history\.back\(\)/);
 assert.match(source,/psicoteca_workspace_v1:/,'chave de arquivos existentes preservada');
 assert.match(html,/meu-espaco\.html\?v=[\w-]+/);
 const fn=source.slice(source.indexOf('function libraryResults('),source.indexOf('function previewDoc('));
 const results=vm.runInNewContext(fn+';libraryResults');
 const fixtures=[{id:'d1',kind:'doc',title:'Resumo',updated:1},{id:'s1',kind:'deck',title:'Resumo',updated:9},{id:'d2',kind:'doc',title:'Aula',updated:4}];
 assert.deepEqual(Array.from(results(fixtures,'doc','','recent'),x=>x.id),['d2','d1']);
 assert.deepEqual(Array.from(results(fixtures,'deck','resumo','recent'),x=>x.id),['s1']);
 assert.deepEqual(Array.from(results(fixtures,'doc','RESUMO','name'),x=>x.id),['d1']);
 assert.deepEqual(Array.from(results(fixtures,'doc','','name'),x=>x.id),['d2','d1']);
});

test('Apresentações tem abas de ferramentas, miniaturas reais, layouts e histórico interno',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/class="editor deck-studio cv-studio"/);
 assert.match(source,/data-deck-tab/);
 assert.match(source,/previewDeck\(\{slides:\[v\]\}\)/);
 assert.match(source,/function deckLayout\(kind(?:,themeSlide=null)?\)/);
 assert.match(source,/function deckAction\(a\)/);
 assert.match(source,/window\.history\.pushState/);
 assert.match(source,/window\.history\.back/);
 assert.match(source,/window\.addEventListener\('popstate'/);
 assert.doesNotThrow(()=>{const scripts=[...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];assert.ok(scripts.length>=1);for(const script of scripts)new vm.Script(script[1]);});
});

test('Compartilhamento privado usa revisões e preserva edições não sobrepostas',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/psico_workspace_files/);
 assert.match(source,/psico_workspace_invites/);
 assert.match(source,/\.eq\('revision',revision\)/);
 assert.match(source,/function wsConflict\(f\)/);
 assert.match(source,/files\.filter\(f=>!f\._cloud&&!f\._draft\)/);
 const start=source.indexOf('function wsMergeScalar('),end=source.indexOf('function wsCanEdit(',start);
 const fn=source.slice(start,end);
 const context={structuredClone,wsSame:(a,b)=>JSON.stringify(a)===JSON.stringify(b),wsCopy:x=>structuredClone(x)};
 const merge=vm.runInNewContext(fn+';({wsMergeList,wsMergeScalar,wsMergeSlide})',context);
 assert.deepEqual(Array.from(merge.wsMergeList(['a','b'],['A','b'],['a','B'],merge.wsMergeScalar)),['A','B']);
 assert.throws(()=>merge.wsMergeList(['a'],['A'],['B'],merge.wsMergeScalar));
 assert.doesNotThrow(()=>{const scripts=[...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];assert.ok(scripts.length>=1);for(const script of scripts)new vm.Script(script[1]);});
});

test('Caderno tem rota própria e retorno ao Meu Espaço sem armadilha no histórico',()=>{
 const loader=read('site-version.js'),notebook=read('caderno.js'),workspace=read('meu-espaco.html');
 assert.match(html,/window\.uentzoulOpenNotebook=\(\)=>/);
 assert.match(html,/if\(current\.page!=='workspace'\)go\('workspace'\);\s*go\('notebook'\)/);
 assert.match(html,/if\(p==='notebook'&&previous\?\.screen\?\.page==='workspace'\)next\.notebookReturn=true/);
 assert.match(html,/window\.uentzoulReturnWorkspace=\(\)=>/);
 assert.match(loader,/window\.PSICO_NOTEBOOK_RENDER=\(\)=>openPreview\(true\)/);
 assert.match(workspace,/h\.PSICO_NOTEBOOK_OPEN\(\)/);
 assert.match(notebook,/data-nb-action="backToWorkspace"/);
 assert.match(notebook,/history\.replaceState\(\{psicomoodleCaderno:'shelf'\}/);
 assert.doesNotMatch(notebook,/psicomoodleCaderno:'protected'/);
 assert.match(notebook,/history\.pushState\(\{psicomoodleCaderno:'book',bookId\}/);
 assert.match(notebook,/if\(shelfOpen\)\{returnWorkspace\(\);return;\}/);
 assert.doesNotThrow(()=>new vm.Script(loader));
 assert.doesNotThrow(()=>new vm.Script(notebook));
});
test('Meu Espaço no celular encaminha gestos de borda e editores têm layouts próprios',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/host\(\)\?\.pmMobileDrawer\?\.open\?\.\(\)/);
 assert.match(source,/if\(active&&t\.clientX>26\)return/);
 assert.match(source,/g\.claimed&&dx>=58/);
 assert.match(source,/\.verso:not\(\.v-mobile-print\) \.v-sheet/);
 assert.match(source,/data-v="mobile-print"/);
 assert.match(source,/\.deck-studio \.deckarea\{display:flex;flex:1;flex-direction:column/);
 assert.match(source,/\.deck-studio \.rail\{order:2;display:flex/);
 assert.match(source,/deck-move-handle/);
 assert.match(source,/\.deck-studio \.deck-inspector\{display:none;position:absolute;left:0;right:0/);
 assert.doesNotThrow(()=>{const scripts=[...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];assert.ok(scripts.length>=1);for(const script of scripts)new vm.Script(script[1]);});
});

test('Retorno do Caderno sempre abre Meu Espaço, mesmo quando histórico aponta ao Início',()=>{
 const begin=html.indexOf('window.uentzoulReturnWorkspace=()=>{'),end=html.indexOf('window.uentzoulOpenMessages=',begin);
 const source=html.slice(begin,end);let route='notebook',lastHash='',calls=[];
 const context={window:{},navRestoring:false,go:page=>{calls.push(page);route=page},history:{state:{screen:{page:'home'},notebookReturn:true},back:()=>{throw Error('Voltar não pode depender do histórico do iframe')},replaceState:(state,unused,hash)=>{lastHash=hash;assert.equal(state.screen.page,'workspace')}},pmNavSnapshot:()=>({screen:{page:route}})};
 vm.runInNewContext(source,context);context.window.uentzoulReturnWorkspace();
 assert.deepEqual(calls,['workspace']);assert.equal(lastHash,'#workspace');assert.equal(context.navRestoring,false);
 assert.match(html,/event\.state\?\.screen\?\.page!=='notebook'\)\{\s*window\.uentzoulReturnWorkspace\(\);return;/);
 assert.match(html,/if\(page==='notebook'\)pmNavSave\(previousScroll\);\s*try\{render\(\)/);
});
test('Home desktop: todos os semestres usam quatro cartões por linha e centralizam o restante',()=>{
 assert.match(html,/@media\(min-width:1021px\)\{\s*#homeCourses/);
 assert.match(html,/#homeCourses \.library-page\{width:100%;max-width:none!important/);
 assert.match(html,/\.course-grid:not\(\.is-list\)\{\s*display:grid;grid-template-columns:repeat\(8,minmax\(0,1fr\)\);gap:18px/);
 assert.match(html,/\.course-grid:not\(\.is-list\)>\.course-card\{grid-column:span 2;min-width:0\}/);
 for(const [remainder,child,column] of [[1,'last-child',4],[2,'nth-last-child(2)',3],[2,'last-child',5],[3,'nth-last-child(3)',2],[3,'nth-last-child(2)',4],[3,'last-child',6]]){
  assert.ok(html.includes(':has(>.course-card:nth-child(4n+'+remainder+'):last-child)>.course-card:'+child+'{grid-column:'+column+'/span 2}'), 'resto '+remainder+' '+child);
 }
});

test('Configurações e Ajuda são acessíveis em todos os semestres; painel administrativo exige autorização',()=>{
 const source=read('settings-help.js');
 const context={window:{},document:{addEventListener(){},getElementById(){return null}},Intl,Date};
 vm.runInNewContext(source,context);
 const ui=context.window.PSICO_SETTINGS_HELP;
 const visitor=ui.settings(null,false,'light');
 assert.match(visitor,/Minha conta/);assert.match(visitor,/Privacidade/);assert.match(visitor,/data-account-action="settings-recovery"/);
 assert.doesNotMatch(visitor,/data-page="admin"|Admin Config|settings-logout/);
 const member=ui.settings({name:'<teste>',email:'me@example.test',bio:'oi',studySemester:2,studyShift:'tarde'},false,'dark');
 assert.match(member,/&lt;teste&gt;/);assert.match(member,/me@example\.test/);assert.match(member,/data-account-action="settings-logout"/);
 assert.doesNotMatch(member,/data-page="admin"|Admin Config/);
 const admin=ui.settings({name:'Admin'},true,'light');
 assert.match(admin,/data-page="admin"/);
 const help=ui.help();
 assert.match(help,/id="helpSearch"/);assert.match(help,/<details class="sh-faq">/);assert.match(help,/data-report-open/);
 assert.doesNotMatch(help,/Admin Config|logs secretos|decisões de projeto/);
 assert.match(html,/if\(current\.page==='settings'\|\|current\.page==='help'\)/);
 assert.match(html,/if\(page==='admin'&&!window\.uentzoulAdminConfig\?\.isAdmin\?\.\(\)\)page='home'/);
 assert.match(html,/if\(current\.page==='admin'&&!window\.uentzoulAdminConfig\?\.isAdmin\?\.\(\)\)current\.page='home'/);
 assert.match(html,/window\.PSICO_SETTINGS_HELP\?\.syncAdmin/);
});

test('Perfil direciona Google e Outlook à conexão escolhida, sem iniciar autorização',()=>{
 const user={id:'estudante',identities:[]};
 let selector='',focused=false,scrolled=false;
 const section={offsetHeight:320,scrollIntoView(){scrolled=true}};
 const target={focus(){focused=true},closest:()=>section};
 const window={innerHeight:700,uentzoulAIAuth:{user:()=>user}};
 const document={addEventListener(){},querySelector:s=>{selector=s;return target}};
 vm.runInNewContext(read('settings-help.js'),{window,document,Intl,Date});
 const ui=window.PSICO_SETTINGS_HELP;
 assert.match(ui.homeAccount(),/data-account-action="open"/);
 assert.match(html,/class="profile-action" data-account-action="open".{0,25}Meu perfil \/ Configurações/);
 assert.match(html,/id="onlineProfileForm"[\s\S]*?PSICO_SETTINGS_HELP\?\.connectionShortcuts/);
 assert.match(html,/closeModal\(\);\s*bridge\.openConnection/);
 assert.match(html,/openConnection:key=>\{\s*go\('settings'\)/);
 const links=ui.connectionShortcuts();
 assert.match(links,/Vincular conta com Google/);assert.match(links,/Vincular conta com Outlook/);
 assert.doesNotMatch(links,/data-account-action="(?:link|oauth)-|data-ps-integration|type="submit"/);
 ui.oauthFlags.azure=true;
 const settings=ui.settings({name:'Estudante'},false,'light');
 for(const key of ['google','azure']){
  assert.ok(links.includes('data-account-action="connection-'+key+'"'));
  assert.ok(settings.includes('data-account-provider="'+key+'"'));
  assert.ok(settings.includes('data-account-action="link-'+key+'"'));
  focused=scrolled=false;
  ui.focusConnection(key);
  assert.equal(selector,'#main [data-account-provider="'+key+'"]');
  assert.ok(focused&&scrolled);
 }
 user.identities.push({provider:'google'});
 assert.match(ui.connectionShortcuts(),/Ver conexão com Google/);
 assert.doesNotMatch(ui.settings({name:'Estudante'},false,'light'),/data-account-action="link-google"/);
 window.uentzoulAIAuth.user=()=>null;
 assert.equal(ui.connectionShortcuts(),'');
});

test('Revisão permite consultar ambos os períodos sem mudar o semestre acadêmico',async()=>{
 let root=null,active='2027/1',contest=false;
 const requests=[],routes=[];
 const main={classList:{toggle(){}},appendChild(node){root=node;node.parentNode=this;}};
 const doc={readyState:'loading',documentElement:{classList:{contains:k=>contest&&k==='pm-concurso-mode'}},
  getElementById:id=>id==='vr-root'?root:null,querySelectorAll:()=>[],querySelector(sel){
   if(sel==='.app > .main')return main;
   if(sel==='#vr-root .vr-overview')return root?.innerHTML.includes('vr-overview')?{}:null;
   if(sel==='#vr-root .vr-months')return root?.innerHTML.includes('vr-months')?{}:null;
   return null;
  },createElement(){return {innerHTML:'',setAttribute(){},addEventListener(){},remove(){root=null;}};},addEventListener(){}};
 const client={from(table){let period;const q={select(){return q;},eq(k,v){period=v;return q;},order(){
  return table.includes('review_events')?new Promise(resolve=>requests.push({period,resolve})):Promise.resolve({data:[]});
 }};return q;}};
 const window={uentzoulAIAuth:{client:()=>client},uentzoulCurrentRoute:()=>({semester:active}),dispatchEvent:e=>routes.push(e.detail),scrollTo(){}};
 vm.runInNewContext(review,{window,document:doc,CustomEvent:function(n,o){this.detail=o.detail;}});
 const api=window.PSICO_VACATION_REVIEW;
 await api.show();assert.match(root.innerHTML,/2026\/1/);assert.match(root.innerHTML,/2026\/2/);
 const one=api.show(1),two=api.show(2);assert.deepEqual(requests.map(r=>r.period),[1,2]);
 assert.match(root.innerHTML,/vr-semester-grid/,'mantém seletor até receber os eventos');assert.doesNotMatch(root.innerHTML,/Carregando linha do tempo/);
 const items=[{id:'a',semester:2,subject:'meta',event_date:'2026-08-04',intensity:'major',title:'Marco'},{id:'b',semester:2,subject:'tcc',event_date:'2026-08-20',intensity:'normal',title:'Conteúdo'}];
 requests[1].resolve({data:items});await two;assert.match(root.innerHTML,/Agosto/);assert.doesNotMatch(root.innerHTML,/>Março</);
 assert.match(root.innerHTML,/data-vr-expand="8"/);
 assert.match(root.innerHTML,/data-vr-event="a"/);assert.match(root.innerHTML,/data-vr-event="b"/);
 assert.doesNotMatch(root.innerHTML,/vr-axis-segment is-expanded/);
 assert.match(root.innerHTML,/vr-points-8" inert aria-hidden="true"/);
 requests[0].resolve({data:[]});await one;assert.match(root.innerHTML,/Agosto/);
 await api.show();assert.match(root.innerHTML,/vr-semester-grid/);
 await api.show(1);assert.equal(requests.length,2,'reutiliza revisão pública já consultada');
 assert.match(root.innerHTML,/Março/);assert.doesNotMatch(root.innerHTML,/>Agosto</);
 api.close();await api.show();assert.match(root.innerHTML,/vr-semester-grid/);
 await api.show(2);assert.equal(requests.length,2,'reentrada não consulta novamente');assert.match(root.innerHTML,/Agosto/);
 assert.equal(active,'2027/1');assert.equal(routes[0].semester,'2027/1');
 contest=true;await api.show();assert.equal(root,null);
 assert.match(read('revisao-ferias.css'),/html\.pm-concurso-mode #navVacationReview/);
});


test('Revisão desenha o eixo e expande meses sem reconstruir os cartões ou a linha',()=>{
 const sheet=read('revisao-ferias.css');
 assert.match(sheet,/vr-axis-draw/);
 assert.match(sheet,/vr-axis-title/);
 assert.match(sheet,/\.vr-axis-segment\.is-expanded\{flex-grow:3\.4;flex-basis:var\(--vr-open\)/);
 assert.match(sheet,/prefers-reduced-motion:reduce/);
 assert.match(review,/function anchorsFor\(items\)/);
 assert.match(review,/data-vr-expand/);
 assert.match(review,/data-vr-event/);
 assert.match(review,/openedMonth=null;/);
 assert.match(review,/function updateAxis\(\)/);
 assert.match(review,/segment\.classList\.toggle\('is-expanded',on\)/);
 assert.match(review,/points\.inert=!on/);
 assert.match(review,/selectedEvent\?eventHTML/);
 assert.match(read('spotlight-tour.js'),/\[data-vr-event\]/);
 assert.match(review,/function previewContent\(target\)/);
 assert.match(review,/data-vr-preview-event/);
 assert.match(review,/vr-axis-event-summary/);
 assert.match(review,/vr-axis-anchor-caption/);
 assert.match(sheet,/#vr-root:has\(\.vr-axis-view\)\{max-width:none;container-type:inline-size\}/);
 assert.match(sheet,/86cqw/);
 assert.match(review,/root\.addEventListener\('pointerover',previewEnter\)/);
 assert.match(sheet,/\.vr-axis-tooltip\.is-visible/);
 assert.match(sheet,/\.vr-axis\{--vr-axis-y:148px;min-height:clamp\(344px,46vh,480px\)/);
});
test('Concentração abre em rota própria e usa fotos e gravações com créditos',()=>{
 const ws=read('meu-espaco.html'),focus=read('concentracao.html');
 assert.match(read('workspace-hub.js'),/data-do="focus"/);assert.match(ws,/recordRoute\('focus'\)/);assert.match(ws,/psico-focus-back/);assert.match(ws,/e\.source===frame\.contentWindow/);
 assert.match(focus,/Special:FilePath/);assert.match(focus,/The Portico Library Reading Room\.jpg/);assert.match(focus,/Sound of rain\.ogg/);assert.match(focus,/Oceanwavescrushing\.ogg/);
 assert.match(focus,/deadline-Date\.now\(\)/);assert.match(focus,/audio\.loop=true/);assert.match(focus,/pagehide/);
 assert.doesNotThrow(()=>new vm.Script(focus.slice(focus.indexOf('<script>')+8,focus.lastIndexOf('</script>'))));
});
test('Podcast circular preserva um único áudio e aceita transcrições temporizadas',()=>{
 const studio=read('podcast-studio.js'),mini=read('podcast-mini.js');
 assert.match(html,/id="psRadialWave"/);assert.match(html,/id="psStudioOpen"/);assert.match(html,/podcast-studio\.js\?v=/);
 assert.match(studio,/captureStream/);assert.doesNotMatch(studio,/createMediaElementSource|new Audio\(/);assert.match(mini,/pm:podcast-minimized/);
 const ctx={window:{addEventListener(){}},document:{readyState:'loading',addEventListener(){}},matchMedia:()=>({matches:false})};
 vm.runInNewContext(studio,ctx);const parse=ctx.window.PsicoPodcastStudio.parseTranscript;
 const vtt='WEBVTT\n\n00:00:01.000 --> 00:00:03.000\n<v Apresentadora>Uma fala.</v>\n\n00:00:03.000 --> 00:00:06.000\n<v Apresentador>Outra fala.</v>';
 const cues=parse(vtt);assert.equal(cues.length,2);assert.equal(cues[0].speaker,'Apresentadora');assert.equal(cues[1].start,3);assert.equal(cues[1].text,'Outra fala.');
 const srt=parse('1\n00:00:00,000 --> 00:00:01,500\n[Pessoa 1] Olá.\n\n2\n00:00:01,500 --> 00:00:03,000\nPessoa 2: Bem-vindo.');assert.equal(srt[1].speaker,'Pessoa 2');assert.equal(srt[0].end,1.5);assert.equal(parse('Sem tempos').length,0);
});


test('Podcast abre diretamente e usa o histórico para voltar à lista sem interromper o áudio',()=>{
 const studio=read('podcast-studio.js'),css=read('podcast-studio.css'),mini=read('podcast-mini.js');
 const prepare=html.slice(html.indexOf('async function preparePodcast('),html.indexOf('async function downloadEpisodeAction(',html.indexOf('async function preparePodcast(')));
 assert.match(prepare,/if\(same\)\{window\.PsicoPodcastStudio\?\.open\(\);if\(p\.paused\)p\.play/);
 assert.match(prepare,/p\.load\(\);psSync\(\);psStatus\([^\n]+\n window\.PsicoPodcastStudio\?\.open\(\);\n p\.play/);
 assert.match(html,/if\(window\.PsicoPodcastStudio\?\.handlePopState\(event\)\)return/);
 assert.match(studio,/history\.pushState\(\{\.\.\.baseHistory,\[HISTORY\]:track\.key\}/);
 assert.match(studio,/function close\(\)\{if\(!dialog\?\.open\|\|leaving\)return;if\(history\.state\?\.\[HISTORY\]\)\{leaving=true;history\.back\(\)\}/);
 assert.match(studio,/q\('#pstClose'\)\.onclick=\(\)=>close\(\)/);
 assert.match(studio,/function finishClose\(\)\{[^\n]+announce\('pm:podcast-minimized',\{value:true\}\)/);
 assert.match(css,/html\.pst-ready #main \.episodeunit[^\n]+outline:none!important;box-shadow:none!important/);
 assert.match(css,/height:100dvh!important/);
 assert.match(mini,/!!window\.PsicoPodcastStudio\|\|forceMini/);
 const context={window:{addEventListener(){}},document:{readyState:'loading',addEventListener(){}},matchMedia:()=>({matches:false})};
 vm.runInNewContext(studio,context);
 assert.equal(typeof context.window.PsicoPodcastStudio.handlePopState,'function');
});

test('Docs e Apresentações só persistem rascunhos com conteúdo ou título',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/f\._draft=true;files\.unshift\(f\);open\(f\.id\)/);
 assert.match(source,/function hasDraftContent\(f\)/);
 assert.match(source,/function localFiles\(\)\{return files\.filter\(f=>!f\._cloud&&!f\._draft\)\}/);
 assert.match(source,/if\(draft&&hasDraftContent\(draft\)\)delete draft\._draft/);
 assert.match(source,/files=v\.filter\(f=>!isLegacyBlank\(f\)\)/);
 assert.doesNotThrow(()=>{const scripts=[...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];assert.ok(scripts.length>=1);for(const script of scripts)new vm.Script(script[1]);});
});
test('O espectro não altera a saída de áudio e aceita amplitudes calculadas da gravação',()=>{
 const studio=read('podcast-studio.js');
 assert.match(studio,/candidate\.addEventListener\('addtrack',connect\)/);
 assert.match(studio,/silentGain\.gain\.value=0/);
 assert.match(studio,/\.peaks\.json/);
 assert.match(studio,/Análise de áudio indisponível · visualizador em repouso/);
 assert.match(studio,/peaks\?peak:0/); // No fabricated amplitudes when analysis is unavailable.
 assert.doesNotThrow(()=>new vm.Script(studio));
});


test('Primeiro semestre usa a interface comum em todas as áreas e preserva seus próprios dados',()=>{
 const raw=JSON.parse(read('primeiro-semestre-dados.js').split('window.PSICO_FIRST_SEM_DATA=')[1].replace(/;\s*$/,''));
 const win={PSICO_FIRST_SEM_DATA:raw,PSICO_FIRST_SEM_SOURCES:{},addEventListener(){}};
 vm.runInNewContext(read('casos-conversa.js'),{window:win,document:{addEventListener(){}}});
 const casesBySubject={direitos:['reuniao'],sociocognitivas:['seminario']};
 vm.runInNewContext(read('primeiro-semestre-relembrar.js'),{window:win});
 const db={topics:{},exams:[],materials:[],subjects:{}};
 win.PSICO_FIRST_SEMESTER.apply(db);
 for(const id of Object.keys(raw))db.subjects[id]={name:id,color:'#637bb2'};
 const current={subjectArea:'home'};
 const renderSource=html.slice(html.indexOf('function renderSubject(k){'),html.indexOf('function renderExams(){'));
 assert.ok(renderSource.startsWith('function renderSubject(k){'));
 assert.match(html,/if\(firstSemester\)return renderSubject\(subjectId\);/);
 const escapeHtml=v=>String(v??'').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
 win.PSICO_PRACTICE={flashcards:(id,topics,period)=>'<div data-flash="'+id+'">'+period+' '+topics.length+'</div>'};
 win.renderStudyGuide=id=>'<div data-guide="'+id+'"></div>';
 const ctx={window:win,DB:db,current,semester:'2026/1',getSubject:id=>db.subjects[id],currentExamKeys:new Set(),readyExamsFor:id=>db.exams.filter(e=>e.subject===id),color:()=> '#637bb2',semesterLabel:()=> '1º semestre',esc:escapeHtml,topicProgressKey:(id,i)=>'topic:'+id+':'+i,doneCount:keys=>keys.length?1:0,isDone:key=>key.endsWith(':0'),doneBox:key=>'<input data-done="'+key+'">',fmtPct:(a,b)=>b?Math.round(100*a/b):0,visibleMaterialVersions:x=>x,docCard:()=>'',isCurrentExamMaterial:()=>false,adminScheduledMaterial:()=>false,organizedSubjectMaterials:()=>'<div data-materials></div>',renderAudio:()=>'<section class="podcasts-minimal"></section>',examCard:e=>'<div data-exam="'+e.id+'"></div>'};
 const render=vm.runInNewContext(renderSource+'\nrenderSubject',ctx);
 for(const id of Object.keys(raw)){
  current.subjectArea='home';let result=render(id);
  for(const area of ['docs','guided','tests','flash','cases','podcasts','topics'])assert.ok(result.includes('data-action="subjectArea:'+area+'"'),id+' '+area);
  for(const area of ['docs','guided','tests','flash','cases','podcasts','topics']){
   current.subjectArea=area;result=render(id);
   assert.match(result,/class="subject-hub-area(?: subject-podcast-area)?"/);
   assert.match(result,/data-action="subjectArea:home"/);
   if(area==='topics'){
    assert.match(result,/id="reviewProgressCount"/);
    assert.match(result,/review-correct-heading/);
    assert.match(result,/review-chevron/);
    assert.match(result,/review-item is-done/);
    assert.ok(result.includes(escapeHtml(db.topics[id][0].definition)));
    assert.ok(result.includes('topic:'+id+':0'));
   }
   if(area==='tests')assert.equal((result.match(/data-exam=/g)||[]).length,5);
   if(area==='flash')assert.ok(result.includes('data-flash="'+id+'"'));
   if(area==='guided')assert.ok(result.includes('data-guide="'+id+'"'));
   if(area==='cases'){
    const expected=casesBySubject[id]||[];
    assert.match(result,/class="ptc-list/);
    assert.deepEqual(Array.from(result.matchAll(/data-ptc-start="([^"]+)"/g),m=>m[1]),expected,id);
    if(!expected.length)assert.match(result,/Ainda não há estudos de caso para esta disciplina/);
    assert.doesNotMatch(result,/Outras conversas|Casos em texto|Diálogos do Laboratório/);
   }
   if(area==='docs')assert.match(result,/id="docs"/);
   if(area==='podcasts')assert.match(result,/podcasts-minimal/);
  }
 }
});


test('Compartilhamento em lote envia convites distintos para o mesmo arquivo',async()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/type="checkbox" data-ws-recipient/);
 assert.match(source,/id="wsInviteSearch"/);
 const code=source.slice(source.indexOf('async function wsSendInvite(){'),source.indexOf('let wsLinkBusy='));
 const publishCode=source.slice(source.indexOf('async function wsPublishForShare('),source.indexOf('async function wsSendInvite(){'));
 assert.ok(code.startsWith('async function wsSendInvite(){'));
 const file={id:'shared',kind:'doc',title:'Resumo',_cloud:true,_owner:'owner'};
 const boxes=[{checked:true,value:'p1'},{checked:true,value:'p2'},{checked:true,value:'p1'},{checked:false,value:'p3'},{checked:true,value:'owner'}];
 const helper=source.slice(source.indexOf('function wsSelectedRecipients('),source.indexOf('function wsInviteRefresh('));
 const calls=[],messages=[];
 let selectedRole='editor';
 const ctx={wsDialogFile:file,active:file,owner:'owner',account:()=> 'owner',wsInviteRows:()=>boxes,wsInviteSending:false,wsInviteRefresh(){},$:id=>id==='wsInviteRole'?{value:selectedRole}:null,wsClient:()=>({from:table=>({insert:async rows=>{calls.push({table,rows});return {error:null}}})}),WS_INVITES:'psico_workspace_invites',toast:s=>messages.push(s),wsShare:async()=>{}};
 const send=vm.runInNewContext(helper+publishCode+code+'\nwsSendInvite',ctx);
 await send();
 assert.equal(calls.length,1);
 assert.equal(calls[0].table,'psico_workspace_invites');
 assert.deepEqual(JSON.parse(JSON.stringify(calls[0].rows)),['p1','p2'].map(recipient_id=>({file_id:'shared',recipient_id,title:'Resumo',kind:'doc',access_role:'editor'})));
 selectedRole='reader';await send();
 assert.equal(calls.length,2);
 assert.deepEqual(JSON.parse(JSON.stringify(calls[1].rows)),['p1','p2'].map(recipient_id=>({file_id:'shared',recipient_id,title:'Resumo',kind:'doc',access_role:'reader'})));
 assert.match(messages[0],/2 convites enviados/);
 assert.equal(ctx.wsInviteSending,false);
});


test('Meu Espaço aplica o tema antes da renderização e evita o primeiro paint branco',()=>{
 const space=read('meu-espaco.html');
 assert.match(space,/<html lang="pt-BR" data-theme="dark" data-ps-surface="workspace">/);
 assert.ok(space.indexOf('parent.document.documentElement.dataset.theme')<space.indexOf(':root{color-scheme'));
 assert.match(space,/html\{background:#111322;color-scheme:dark\}/);
 assert.match(space,/frame\.dataset\.workspaceReady='true'/);
 assert.match(html,/#psicoWorkspaceFrame:not\(\[data-workspace-ready="true"\]\)\{visibility:hidden\}/);
 assert.match(html,/html\[data-theme="dark"\] #psicoWorkspaceFrame\{background:#181723;color-scheme:dark\}/);
 assert.match(html,/frame\.addEventListener\('load'/);
 assert.match(html,/const editorURL='\.\/meu-espaco\.html\?v=[\w-]+'/);
 assert.match(html,/if\(hub&&!hub\.needsRestore\(\)\)\{\s*\$\('main'\)\.replaceChildren\(frame\);\s*hub\.launch\(frame,editorURL,isExtrasPhone\(\)\);\s*\}else\{\s*frame\.src=editorURL/);
 assert.match(space,/recordRoute\('home'\);act\(launch\)/);
});

test('Meu Espaço preserva a restauração dos editores e o retorno do Spotify',()=>{
 const store=new Map(),ctx={window:{},document:{getElementById:()=>null},sessionStorage:{getItem:key=>store.get(key)},performance:{getEntriesByType:()=>[{type:'reload'}]}};
 vm.runInNewContext(read('workspace-hub.js'),ctx);
 const hub=ctx.window.PsicoWorkspaceHub;
 assert.equal(hub.needsRestore(),false);
 for(const view of ['library','editor','mindmap','focus','home']){
  store.set('psico_workspace_reload_v2',JSON.stringify({view}));
  assert.equal(hub.needsRestore(),view!=='home');
 }
 ctx.performance.getEntriesByType=()=>[{type:'navigate'}];
 store.set('psico_workspace_reload_v2',JSON.stringify({view:'editor'}));
 assert.equal(hub.needsRestore(),false);
 store.set('psico_spotify_focus_return','1');assert.equal(hub.needsRestore(),true);
 ctx.window.__psicoWorkspaceReloadConsumed=true;assert.equal(hub.needsRestore(),false);
});


test('Templates ficam exclusivamente dentro do editor de apresentações',()=>{
 const source=read('meu-espaco.html');
 const library=source.slice(source.indexOf('function library(kind)'),source.indexOf('function libraryResults('));
 assert.match(library,/Apresentação em branco/);
 assert.doesNotMatch(library,/Galeria de templates|data-pt-open/);
 assert.match(source,/\['design','Design'\]/);
 assert.match(source,/function cvDesignRender\(/);
 assert.match(source,/id="ptEditorPanel"/);
 assert.match(source,/data-pt-use/);
 assert.doesNotMatch(source,/PowerPoint gratuitos|data-pt-external=/);
 assert.match(source,/const ptCurated=/);
 assert.match(source,/data-pt-drive/);
 assert.match(source,/\['canva','Canva'\]/);
 assert.doesNotMatch(library,/new-canva|Modelos do Canva/);
 assert.match(source,/cvDesignTab==='canva'\)\{ptDriveRender\(root\)/);
 assert.match(source,/data-pt-mode="drive"/);
 assert.match(source,/loading="eager"/); // Twelve covers per page are decoded immediately; avoids hidden lazy-loading deadlock.
 const catalog=JSON.parse(source.match(/const ptDriveCatalog=(\[[^\n]+\]);/)[1]);
 assert.equal(catalog.length,737);
 assert.equal(new Set(catalog.map(x=>x.id)).size,catalog.length);
 assert.ok(catalog.every(x=>/^[\w-]{10,100}$/.test(x.id)&&x.bytes>0));
 assert.match(source,/functions\.invoke\('psico-template-pptx'/);
 assert.match(source,/ptApply\(result\.slides\)/);
 assert.doesNotMatch(source.slice(source.indexOf('function ptDriveRender(root)'),source.indexOf('const ptPerPage=')),/target="_blank"|drive\.google\.com/);
 const workflow=read('.github/workflows/pages.yml');
 assert.match(workflow,/meu-espaco\\\.html/);
});


test('Apresentações tem layouts vazios editáveis e menu de contexto de slides',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/slides:kind==='deck'\?\[deckLayout\('title'\)\]:\[\]/);
 assert.doesNotMatch(source,/id="notes"/,'não renderizar painel permanente de notas');
 assert.match(source,/function psDeckNotes\(\)/,'notas opcionais em diálogo');
 assert.match(source,/dialog\('Notas do apresentador'/);
 assert.match(source,/id="psSlideNotes"/);
 assert.match(source,/document\.addEventListener\('contextmenu'/);
 assert.match(source,/data-deck-menu/);
 assert.match(source,/function deckIsBlank\(/);
 const start=source.indexOf('const deckLayouts='),end=source.indexOf('let deckClipboard=',start);
 const ctx={uid:()=>Math.random().toString(36),meaningfulHtml:x=>!!String(x||'').trim()};
 const api=vm.runInNewContext(source.slice(start,end)+';({deckLayout,deckLayouts,deckIsBlank})',ctx);
 assert.equal(api.deckLayouts.length,8);
 const title=api.deckLayout('title');
 assert.equal(title.objects.length,2);
 assert.ok(title.objects.every(x=>x._placeholder&&x.html===''));
 assert.ok(api.deckIsBlank(title));
 assert.equal(api.deckLayout('body',{bg:'#172638'}).objects[0].color,'#f5f5f5');
});


test('A galeria contém designs distintos, sem multiplicação por títulos ou cores',()=>{
 const source=read('meu-espaco.html');
 assert.doesNotMatch(source,/const ptUses=|const ptStyles=|ptUses\.flatMap/);
 const start=source.indexOf('const ptCurated='),end=source.indexOf('let ptMode=',start);
 let n=0;
 const decks=vm.runInNewContext(source.slice(start,end)+';ptCatalog.map(ptDeck)',{uid:()=>String(++n),escape:s=>String(s)});
 const fingerprints=decks.map(d=>JSON.stringify(d.slides[0].objects.map(o=>[o.kind,o.x,o.y,o.w,o.h,o.size,o.geometry||'',o.font||'',o.align||''])));
 assert.equal(decks.length,12);
 assert.equal(new Set(fingerprints).size,decks.length);
});


test('Quadro branco preserva os mapas antigos e disponibiliza ferramentas avançadas',()=>{
 const source=read('mapa-mental.html');
 const workspace=read('meu-espaco.html');
 const scripts=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 assert.ok(scripts.length>=2);
 for(const script of scripts)assert.doesNotThrow(()=>new vm.Script(script[1]));
 assert.match(source,/psicoteca_mindmaps_v1:/,'chave anterior preservada');
 assert.match(source,/\['psicoteca-mindmap-v1','psicoteca-mindmap-v2'\]/);
 assert.match(workspace,/mapa-mental\.html\?v=[\w-]+/);
 for(const item of ['pen','eraser','frame','shapes','text','image','comment','templates','layers','search'])assert.ok(source.includes("btn('"+item+"'"),item);
 for(const name of ['duplicate','alignNodes','minimap','saveVersion','restoreVersion','template','svgExport','present'])assert.ok(source.includes('function '+name+'('),name);
 assert.match(source,/owner!==who\|\|account\(\)!==who/);
 const extract=(name,next)=>source.slice(source.indexOf('function '+name+'('),source.indexOf('\nfunction '+next+'('));
 const objects=[{id:'a',x:10,y:20,kind:'rect'},{id:'b',x:100,y:80,kind:'note'}],edges=[{a:'a',b:'b',style:'elbow'}];
 const ctx={active:{nodes:objects,edges},multi:new Set(['a','b']),selected:'b',selection:()=>objects.slice(0,2),checkpoint(){},clone:x=>JSON.parse(JSON.stringify(x)),uid:(()=>{let i=0;return()=> 'new'+(++i)})(),mark(){},draw(){}};
 const duplicate=vm.runInNewContext(extract('duplicate','alignNodes')+'\nduplicate',ctx);
 duplicate();
 assert.equal(ctx.active.nodes.length,4);
 assert.equal(ctx.active.edges.length,2);
 assert.equal(ctx.active.edges[1].a,'new1');
 assert.equal(ctx.active.edges[1].b,'new2');
 assert.equal(ctx.active.nodes[2].x,42);
 const align=vm.runInNewContext(extract('alignNodes','modal')+'\nalignNodes',ctx);
 align('y');
 assert.equal(objects[0].y,objects[1].y);
});


test('Designer reorganiza os elementos reais sem alterar o conteúdo',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/data-do="designer"/);
 assert.match(source,/data-ds-apply/);
 const start=source.indexOf('const dsThemes='),end=source.indexOf('let dsProject=',start);
 let n=0;
 const engine=source.slice(start,end).replace(/function dsPlain\(html\)\{[^\n]+\}/,"function dsPlain(html){return String(html).replace(/<[^>]+>/g,'')}");
 const api=vm.runInNewContext(engine+';({dsThemes,dsCompose,dsAnalyze})',{uid:()=>String(++n),meaningfulHtml:x=>!!String(x||'').trim()});
 const slide={id:'s1',bg:'#ffffff',objects:[{id:'title',kind:'text',role:'title',html:'Psicologia',x:5,y:5},{id:'body',kind:'text',html:'A cognição influencia o comportamento.',x:5,y:30},{id:'img',kind:'image',src:'data:image/png;base64,AAAA',x:50,y:30}]};
 const original=JSON.stringify(slide);
 for(const theme of api.dsThemes)for(let v=0;v<3;v++){
  const result=api.dsCompose(slide,theme,v);
  assert.ok(result);
  assert.deepEqual(Array.from(result.objects.filter(o=>!o._designer),o=>o.id).sort(),['body','img','title']);
  for(const o of result.objects){assert.ok(o.x>=0&&o.y>=0&&o.x+o.w<=100.001&&o.y+o.h<=100.001);const before=slide.objects.find(x=>x.id===o.id);if(before){assert.equal(o.html,before.html);assert.equal(o.src,before.src)}}
 }
 assert.equal(JSON.stringify(slide),original);
 assert.equal(api.dsAnalyze({objects:[{kind:'shape',id:'user-shape'},{kind:'text',html:'texto'}]}).ok,false);
});

test('LOG destaca total online e exibe as parcelas em cartões neutros',()=>{
 const source=read('admin-config.js'),style=read('admin-config.css');
 const start=source.indexOf('function guestOnlineMarkup(){'),end=source.indexOf('async function loadPresence()',start);
 const ctx={onlineAccountsCount:()=>3,guestOnlineCount:2,onlineTotalCount:()=>5,guestCountError:'',esc:s=>s};
 const markup=vm.runInNewContext(source.slice(start,end)+';guestOnlineMarkup()',ctx);
 assert.match(markup,/admin-online-stat admin-online-total[\s\S]*?TOTAL ONLINE[\s\S]*?id="adminLogTotalCount">5</);
 assert.match(markup,/id="adminLogAccountCount">3</);
 assert.match(markup,/id="adminLogGuestCount">2</);
 assert.equal((markup.match(/admin-online-stat admin-online-total/g)||[]).length,1);
 assert.ok(markup.indexOf('TOTAL ONLINE')<markup.indexOf('CONTAS LOGADAS')&&markup.indexOf('CONTAS LOGADAS')<markup.indexOf('VISITANTES ANÔNIMOS'));
 assert.match(style,/\.admin-online-total\{\s*grid-column:1\/-1/);
});
test('Alias efb é reconhecido somente ao entrar, sem senha no código',()=>{
 assert.match(html,/type="\$\{modalView==='register'\?'email':'text'\}"/);
 assert.match(html,/signInWithPassword\(\{email:email\.toLowerCase\(\)==='efb'\?'efb@psicoteca-test\.invalid':email,password\}\)/);
 assert.match(html,/signUp\(\{email,password/);
});

test('Concentração oferece três faixas de jazz e três lo-fi com créditos, loop e carregamento sob demanda',()=>{
 const source=read('concentracao.html'),workspace=read('meu-espaco.html');
 const start=source.indexOf('const sounds='),end=source.indexOf('const durations=',start);
 const {sounds,directSound}=vm.runInNewContext(source.slice(start,end)+';({sounds,directSound})');
 assert.equal(sounds.length,12);
 assert.equal(new Set(sounds.map(s=>s.id)).size,12);
 for(const group of ['Jazz','Lo-fi']){
  const music=sounds.filter(s=>s.group===group);
  assert.equal(music.length,3);
  for(const item of music){
   assert.ok(item.title&&item.author&&item.file);
   assert.ok(['CC BY 3.0','CC BY 4.0'].includes(item.license));
   assert.ok(directSound(item).startsWith('https://upload.wikimedia.org/wikipedia/commons/'));
   assert.ok(directSound(item).endsWith('.mp3'));
  }
 }
 assert.ok(source.includes('audio.loop=true'));
 assert.equal(sounds.filter(item=>!item.group).length,6);
 assert.ok(source.includes('for(const item of sounds)'));
 assert.ok(source.includes("soundGroups.get(item.group||'Sons ambientes')"));
 assert.match(workspace,/concentracao\.html\?v=20261220-transicao/);
});

test('Podcast mobile mantém player e transcrição, com opções secundárias recolhidas',()=>{
 const studio=read('podcast-studio.js'),css=read('podcast-studio.css');
 assert.ok(studio.includes('id="pstMobileOptions"'));
 assert.ok(studio.includes('aria-controls="pstTranscriptOptions"'));
 assert.ok(studio.includes("setMobileOptions(false);dialog.showModal()"));
 assert.ok(studio.includes("dialog.classList.toggle('pst-has-cues',cues.length>0)"));
 assert.ok(studio.includes("dialog.classList.toggle('pst-playing',!a.paused&&!a.ended)"));
 assert.ok(css.includes('.pst-studio #pstSubject,.pst-studio #pstAnalysis{display:none}'));
 assert.ok(css.includes('.pst-studio .pst-transcript-actions{display:none}'));
 assert.ok(css.includes('.pst-studio.pst-options-open .pst-transcript-actions{display:flex'));
 assert.ok(css.includes('.pst-studio.pst-has-cues #pstTranscriptState{display:none}'));
 assert.ok(css.includes('.pst-studio.pst-playing .pst-disc{animation-play-state:running}'));
 assert.ok(css.includes('.pst-studio .pst-cues{flex:1;min-height:0;max-height:none'));
 assert.ok(html.includes('podcast-studio.css?v=20261202-smooth-wave'));
 assert.match(html,/podcast-studio\.js\?v=20261215-fluid-v1/);
 assert.doesNotThrow(()=>new vm.Script(studio));
});

test('Espectro do podcast interpola amplitudes e reduz custo no celular',()=>{
 const studio=read('podcast-studio.js');
 const start=studio.indexOf('function smoothWave('),end=studio.indexOf('function waveState(',start);
 const {smoothWave,interpolatedPeak}=vm.runInNewContext(studio.slice(start,end)+';({smoothWave,interpolatedPeak})');
 const first=smoothWave(0,1,16.7);
 assert.ok(first>0&&first<.3);
 assert.ok(smoothWave(first,1,16.7)>first);
 assert.ok(smoothWave(1,0,16.7)>.8);
 assert.ok(Math.abs(smoothWave(smoothWave(0,1,16.7),1,16.7)-smoothWave(0,1,33.4))<1e-9);
 assert.equal(interpolatedPeak({step:1,values:[0,1,0]},.5),.5);
 assert.equal(interpolatedPeak({step:1,values:[0,1,0]},1.5),.5);
 assert.equal(interpolatedPeak({step:1,values:[0,1]},10),1);
 assert.ok(studio.includes('compactWave.matches?56:96'));
 assert.ok(studio.includes("const cv=dialog?.open?q('#pstSpectrum'):q('#psRadialWave')"));
 assert.ok(studio.includes('now-lastSample>=30'));
 assert.ok(studio.includes('if(document.hidden)return'));
 assert.ok(studio.includes('if(el&&el.textContent!==String(value))'));
 assert.ok(!studio.includes('now-lastDraw>32'));
 assert.doesNotThrow(()=>new vm.Script(studio));
});


test('Editor de apresentações usa a tela inteira, painéis recolhíveis e páginas inferiores',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/function cvImmersive\(on\)/);
 assert.match(source,/cvImmersive\(true\)/);
 assert.match(source,/function resetView\(\)\{wsFocusCleanup\?\.\(\);cvImmersive\(false\)/);
 assert.match(source,/class="cv-nav"/);
 assert.match(source,/id="cvPanel"/);
 assert.match(source,/data-cv-pages/);
 assert.match(source,/\.cv-studio \.rail\{order:0;display:flex/);
 assert.match(source,/\.cv-studio\[data-pane=closed\] \.cv-panel\{display:none\}/);
 assert.match(source,/!b\.closest\('#cvPanel'\)/);
});


test('Escolher outro template substitui todos os slides e mantém o histórico de desfazer',()=>{
 const source=read('meu-espaco.html');
 const block=source.slice(source.indexOf('function ptApply('),source.indexOf('async function ptUseExternal('));
 const ctx={active:{kind:'deck',slides:[{id:'old'}]},slideIndex:0,selected:'old',deckTab:'home',history:[],closeDialog(){},flush(){},deckRibbon(){},drawSlide(){}};
 ctx.checkpoint=()=>ctx.history.push(ctx.active.slides.map(x=>x.id).join(','));
 const result=vm.runInNewContext(block+";ptApply([{id:'a1'},{id:'a2'}]);ptApply([{id:'b1'}]);({ids:active.slides.map(s=>s.id),slideIndex,selected,history})",ctx);
 assert.equal(result.ids.join(','),'b1');assert.equal(result.slideIndex,0);assert.equal(result.selected,null);assert.equal(result.history.join('|'),'old|a1,a2');
});

test('Apresentar solicita tela cheia nativa e encerra ao sair dela',()=>{
 const source=read('meu-espaco.html'),index=read('index.html');
 assert.match(index,/frame\.allowFullscreen=true/);
 const start=source.indexOf('let presentationFullscreen=null;'),end=source.indexOf('function showPresentation()',start);
 const ctx={active:{kind:'deck'},slideIndex:2,presentIndex:0,flush(){},dmStop(){},showPresentation(){},toast(){},Promise};
 let node=null,requests=0,exits=0;const listeners={};
 ctx.$=()=>node;ctx.document={fullscreenElement:null,addEventListener(k,fn){listeners[k]=fn},createElement(){return {requestFullscreen(){requests++;ctx.document.fullscreenElement=this;listeners.fullscreenchange();return Promise.resolve()},remove(){node=null}}},body:{append(n){node=n}},exitFullscreen(){exits++;ctx.document.fullscreenElement=null;return Promise.resolve()}};
 const api=vm.runInNewContext(source.slice(start,end)+';({present,closePresentation})',ctx);
 api.present();assert.equal(requests,1);assert.equal(ctx.presentIndex,2);api.closePresentation();assert.equal(exits,1);assert.equal(node,null);
 api.present();ctx.document.fullscreenElement=null;listeners.fullscreenchange();assert.equal(node,null);assert.equal(requests,2);
});


test('Templates aceitam binário retornado pelo cliente Supabase de outro iframe',async()=>{
 const source=read('meu-espaco.html');const block=source.slice(source.indexOf('async function ptDriveBlob('),source.indexOf('async function ptDrivePreviews('));
 const bytes=Uint8Array.from([137,80,78,71,13,10,26,10]).buffer;
 const foreignBlob={arrayBuffer:async()=>bytes};
 const fn=vm.runInNewContext(block+';ptDriveBlob',{Blob,Uint8Array,wsClient:()=>({functions:{invoke:async()=>({data:foreignBlob,error:null})}})});
 const result=await fn('example','thumbnail');assert.equal(result.type,'image/png');assert.equal(result.size,8);
});


test('Importador PPTX recupera imagens de preenchimento e grupos Canva',()=>{
 const source=read('meu-espaco.html');
 const start=source.indexOf('function ptMatrixMul('),end=source.indexOf('async function ptConvert(',start);
 const api=vm.runInNewContext(source.slice(start,end)+';({ptMatrixMul,ptTranslate,ptScale,ptBounds})',{});
 const m=api.ptMatrixMul(api.ptTranslate(20,10),api.ptScale(2,2));
 const b=api.ptBounds(m,20,15,100,100);assert.equal(b.x,20);assert.equal(b.y,10);assert.equal(b.w,40);assert.equal(b.h,30);
 const c=api.ptBounds(api.ptTranslate(-10,0),30,20,100,100);assert.equal(c.x,0);assert.equal(c.w,20);
 const converter=source.slice(end,source.indexOf('function ptApply(',end));
 assert.match(converter,/ptKid\(prop,'blipFill'\)/);assert.match(converter,/await walk\(node,ptMatrixMul/);assert.match(converter,/ctx.drawImage/);assert.match(converter,/toDataURL\('image\/png'/);assert.doesNotMatch(converter,/850000|1700000/);
});


test('Importador PPTX lê fontes incorporadas EOT e respeita flags de incorporação',()=>{
 const source=read('meu-espaco.html');
 const start=source.indexOf('function ptUnwrapFont('),end=source.indexOf('function ptFontKey(',start);
 const unwrap=vm.runInNewContext(source.slice(start,end)+';ptUnwrapFont',{Uint8Array,DataView});
 const sf=new Uint8Array(40),d=new DataView(sf.buffer);d.setUint32(0,0x10000);d.setUint16(4,1);sf.set([79,83,47,50],12);d.setUint32(20,28);d.setUint32(24,12);
 const eot=new Uint8Array(60),e=new DataView(eot.buffer);e.setUint32(0,60,true);e.setUint32(4,40,true);eot.set(sf,20);
 assert.equal(unwrap(eot).length,40);
 d.setUint16(36,2);assert.equal(unwrap(sf),null);
 assert.equal(unwrap(new Uint8Array(4)),null);
 assert.match(source,/new FontFace\(key,sf.buffer\)/);
 assert.match(source,/letter-spacing/);assert.match(source,/background-image:linear-gradient/);assert.match(source,/ptFitText\(html,textBounds/);
});


test('PPTX preserva recortes negativos e proporções de imagens Canva',()=>{
 const source=read('meu-espaco.html'),start=source.indexOf('function ptImageRect('),end=source.indexOf('async function ptConvert(',start);
 const rect=vm.runInNewContext(source.slice(start,end)+';ptImageRect',{});
 const r=rect(100,100,150,100,{}, {l:-53625,r:-72731,b:-51041});
 assert.ok(Math.abs(r[6]/r[7]-1.5)<.005);assert.ok(Math.abs(r[4]+53.625)<.001);assert.ok(Math.abs(r[7]-151.041)<.001);
 const portrait=rect(82,100,67,100,{}, {t:-11564,b:-11564});
 assert.ok(Math.abs(portrait[6]/portrait[7]-.67)<.01);
 assert.deepEqual(Array.from(rect(100,50,200,100,{},{})),[0,0,200,100,0,0,100,50]);
 assert.match(source,/ctx.globalAlpha=alpha/);assert.match(source,/slideHTML\(slide,false,true\)/);
});


test('Importação HD mantém resolução independente da quantidade de imagens e armazenamento local ampliado',()=>{
 const source=read('meu-espaco.html');
 const converter=source.slice(source.indexOf('async function ptConvert('),source.indexOf('function ptApply('));
 assert.match(converter,/renderWidth=3840/);assert.match(converter,/imageSmoothingQuality='high'/);assert.match(converter,/toDataURL\('image\/png'\)/);assert.doesNotMatch(converter,/perImage|pixels<=200|imageCount/);
 assert.match(source,/indexedDB\.open\('psicoteca-workspace-hd',1\)/);
 assert.match(source,/tx\.oncomplete=resolve/);
 assert.match(source,/await wsDiskWrites\.get\(k\)/);
 assert.match(source,/initialLoad\.then\(restoreInitial\)/);
});


test('Miniaturas Canva permanecem carregadas após aplicar um modelo e vetores são priorizados',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/ptThumbCache=new Map\(\)/);
 assert.match(source,/attempt<3/);
 assert.match(source,/await img\.decode\(\)/);
 assert.match(source,/ptDesc\(blip,'svgBlip'\)/);
 assert.match(source,/vector\?await picture\(vector\.path\)/);
 assert.match(source,/data=canvas\.toDataURL\('image\/png'\)/);
 assert.doesNotMatch(source.slice(source.indexOf('async function ptUseDrive('),source.indexOf('const ptPerPage=')),/cvDesignRender\(\)/);
});


test('Catálogo Canva usa títulos reais, pesquisa bilíngue e capas estáticas',()=>{
 const source=read('meu-espaco.html');
 const catalog=JSON.parse(source.match(/const ptDriveCatalog=(\[[^\n]+\]);/)[1]);
 assert.equal(catalog.length,737);
 assert.equal(catalog[0].title,'Projeto de Psicologia');
 assert.equal(catalog[8].title,'Mindfulness na Saúde Mental e Recuperação');
 assert.match(source,/assets\/canva-catalog\/catalog\.json/);
 assert.match(source,/function ptMatches/);
 assert.match(source,/img\.hidden=false;img\.src=url/);
 assert.match(source,/data-pt-static/);
 assert.match(read('.github/workflows/pages.yml'),/Gerar catálogo de modelos Canva/);
});

test('Design mostra Canva, PowerPoint e Google, sem misturar catálogos',()=>{
 const source=read('meu-espaco.html');
 assert.match(source,/\[\['canva','Canva'\],\['powerpoint','PowerPoint'\],\['google','Apresentações do Google'\]\]/);
 assert.match(source,/cvPages=true;cvDesignTab='canva';ptPage=0/);
 assert.match(source,/pt-source-count/);
 const rows=JSON.parse(read('scripts/powerpoint-themes.json'));
 assert.equal(rows.length,49);assert.equal(new Set(rows.map(x=>x.id)).size,49);
 assert.match(source,/ptApply\(slides\);toast\(item.title/);
 assert.match(read('.github/workflows/native-themes.yml'),/Extrair e verificar todos os layouts/);
});

test('Temas Google têm manifesto separado e passam pela mesma verificação de layouts',()=>{
 const source=read('meu-espaco.html'),rows=JSON.parse(read('scripts/google-themes.json'));
 assert.equal(rows.length,12);assert.equal(new Set(rows.map(x=>x.id)).size,12);
 assert.match(source,/google:\[\{"id":/);
 const pipeline=read('scripts/build-native-themes.py');
 assert.match(pipeline,/expected=\{"powerpoint":49,"google":12\}/);
 assert.match(pipeline,/pool\.submit\(process,row,source\)/);
 assert.match(pipeline,/OUT\/\(source\+"\.json"\)/);
 const workflow=read('.github/workflows/native-themes.yml');
 assert.match(workflow,/python scripts\/build-native-themes\.py google/);
 assert.match(workflow,/steps\.google\.outcome/);
});

test('Concentração usa MP3 locais verificados e mantém fallback e pré-carregamento limitado',()=>{
 const source=read('concentracao.html'),manifest=JSON.parse(read('scripts/focus-audio-sources.json'));
 assert.equal(manifest.length,12);assert.equal(new Set(manifest.map(x=>x.id)).size,12);
 const jazz=manifest.find(x=>x.id==='jazz-brunch');assert.equal(jazz.title,'Jazz Brunch');assert.equal(jazz.license,'CC BY 4.0');
 assert.ok(source.includes(jazz.file));assert.ok(!source.includes('Night on the Docks - Piano'));
 const cafe=manifest.find(x=>x.id==='cafe-quiet');assert.equal(cafe.soundId,46310);assert.equal(cafe.license,'CC0');assert.ok(source.includes(cafe.file));assert.ok(source.includes(jazz.fallbackUrls[0]));
 const verified=JSON.parse(read('assets/focus-audio/catalog.json')).items;for(const id of ['jazz-brunch','cafe-quiet']){const item=verified.find(x=>x.id===id);assert.ok(item&&item.duration>0&&item.bytes>1000);assert.equal(item.file,id+'.mp3');}assert.ok(source.includes("localSounds=new Set(['jazz-brunch','cafe-quiet'])"));
 assert.match(source,/if\(priority\)warmSound\(priority,true\)/);
 assert.match(read('scripts/build-focus-audio.py'),/silenceremove=start_periods=1/);
 assert.match(source,/assets\/focus-audio\/catalog\.json/);
 assert.match(source,/localSounds\.has\(item\.id\)\?\[localAudioPath\(item\.id\)\]/);
 assert.match(source,/audio\.preload='metadata'/);
 assert.match(source,/function warmAll\(\)\{if\(warmStarted\|\|!soundManifestReady\|\|limited\(\)/);
 assert.match(source,/function failSound/);
 assert.match(source,/clearSoundTimer/);
 assert.match(read('.github/workflows/pages.yml'),/Otimizar sons da Concentração/);
});

test('Abertura nova começa no terceiro semestre sem recuperar preferência antiga',()=>{
 assert.match(html,/let semester='2027\/1';/);
 assert.match(html,/id="semesterCurrentLabel">3º Semestre/);
 assert.match(html,/class="semester-option active" data-semester="2027\/1" aria-current="true"/);
 assert.doesNotMatch(html,/const savedSemester=localStorage\.getItem\(SEMESTER_PREF\)/);
 assert.match(html,/else if\(history\.state\?\.\[PM_HISTORY_KEY\]\)/);
});
test('Tutorial apresenta as cinco ferramentas do Meu Espaço e preserva as cenas antigas',()=>{
 const tour=read('spotlight-tour.js');
 for(const key of ['library-doc','library-deck','notebook','mindmap','focus'])assert.ok(tour.includes('[data-do="'+key+'"]'));
 for(const feature of ['Microsoft Word','Google Docs','Canva','PowerPoint','Google Apresentações','originalmente premium','Biblioteca','Configurações','Flashcards','Podcasts','não é necessário entrar com Outlook'])assert.ok(tour.includes(feature),feature);
 assert.match(tour,/runSteps=expandGuide/);
 assert.match(tour,/filter\(step=>step\.page!=='ai'\)/);
 assert.match(tour,/workspaceCard\(step\)/);
});

test('Permissões de arquivos compartilhados impedem edição por leitor ou antes de verificar acesso',()=>{
 const source=read('meu-espaco.html');
 const code=source.slice(source.indexOf('function wsCanEdit('),source.indexOf('async function wsResolveAccess('));
 const canEdit=vm.runInNewContext(code+';wsCanEdit',{owner:'me'});
 assert.equal(canEdit({_cloud:true,_owner:'other',_access:'reader'}),false);
 assert.equal(canEdit({_cloud:true,_owner:'other',_access:null}),false);
 assert.equal(canEdit({_cloud:true,_owner:'other',_access:'editor'}),true);
 assert.equal(canEdit({_cloud:true,_owner:'me'}),true);
 assert.equal(canEdit({_cloud:false}),true);
 assert.match(source,/if\(!wsCanEdit\(active\)\)\{wsReader\(\);return\}/);
 assert.match(source,/function save\(\)\{if\(!active\|\|!wsCanEdit\(active\)\)return/);
 const notifications=read('psico-notifications.js');
 assert.match(notifications,/eq\('recipient_id',who\)\.eq\('status','pending'\)/);
 assert.match(notifications,/rpc\('psico_redeem_workspace_link'/);
 assert.match(notifications,/rpc\('uentzoul_is_admin'/);
 assert.doesNotThrow(()=>new vm.Script(notifications));
});

test('Início compacto usa a mesma marca animada em todos os semestres e mantém somente a rotina e as disciplinas',()=>{
 const start=html.indexOf('function renderHomeBrand(){'),end=html.indexOf('function renderHomeContent(',start);
 assert.ok(start>=0&&end>start);
 const ctx={window:{},esc:x=>String(x),semester:'2026/2'};
 const brand=vm.runInNewContext(html.slice(start,end)+';renderHomeBrand',ctx);
 const first=brand(),next=brand();
 assert.match(first,/home-brand-pending/);
 assert.match(next,/home-brand-pending/);
 assert.match(html,/function startVisibleBrand\(hero\)/);
 assert.match(html,/startedBrands\.has\(hero\)/);
 assert.match(html,/window\.addEventListener\('pageshow',queue\)/);
 assert.doesNotMatch(html,/hero\.classList\.add\('home-brand-playing'\)/);
 assert.match(html,/animation-delay:var\(--home-letter-delay,\.48s\)/);
 assert.match(html,/root\.classList\.contains\('app-ready'\)/);
 assert.match(html,/syncHomeChildren\(main,fragment\.content,old\.nextSibling\)/);
 assert.match(html,/~ \.home-daily\{animation:psicoHomeReveal/);
 assert.match(html,/~ #homeCourses \.course-grid\{animation:psicoHomeReveal/);
 assert.doesNotMatch(html,/~ #homeCourses \.course-card\{animation:psicoHomeReveal/);
 assert.equal((first.match(/style="--home-letter:/g)||[]).length,9);
 assert.match(first,/aria-label="PsicoTeca"/);
 assert.match(first,/Página inicial/);
 assert.match(html,/@keyframes psicoBrandTrace/);
 assert.match(html,/@keyframes psicoBrandLetter/);
 assert.match(html,/prefers-reduced-motion:reduce/);
 assert.equal((html.match(/return renderHomeBrand\(\)\+renderHomeToday\(\)\+/g)||[]).length,2);
 assert.match(html,/#homeCourses \.library-page \.course-card-button \.course-cover\{height:clamp\(76px,13vh,118px\)/);
 assert.doesNotMatch(html,/--home-compact-width/);
 assert.match(html,/#homeCourses \.library-page :is\(\.course-card-desc,\.course-progress-label,\.course-progress-track,\.course-library-note\)\{display:none!important\}/);
});

test('Biblioteca: leitor mobile ocupa a largura, controla páginas sem rolar a interface e não depende de fullscreen',()=>{
 const source=read('biblioteca-livros.js'),css=read('biblioteca-livros.css');
 assert.match(source,/return !mobileBookReader\(\)&&window\.innerWidth>=820/);
 assert.match(source,/availableWidth=mobile\?Math\.max\(1,width-\(focused\?0:8\)\)/);
 assert.match(source,/factor=\(mobile\?availableWidth\/leafWidth:Math\.min/);
 assert.match(source,/class="psb-mobile-turn" data-psb-prev/);
 assert.match(source,/class="psb-mobile-turn" data-psb-next/);
 assert.match(source,/if\(mobile\)\{[\s\S]{0,200}zoom=1;[\s\S]{0,50}\}else if\(focused\)/);
 assert.match(source,/aria-pressed',String\(focused\)/);
 assert.match(css,/#psbReader,html\.psb-mode-book #psbReader\{\s*position:fixed!important/);
 assert.match(css,/#psbReader \.psb-pages\{[^}]*width:100%;max-width:none/);
 assert.match(css,/#psbReader\.psb-focused \.psb-pages\{padding:0\}/);
 assert.match(css,/#psbReader \.psb-focus-label\{display:inline!important\}/);
 assert.match(html,/biblioteca-livros\.js\?v=[\w-]+/);
 assert.match(html,/biblioteca-livros\.css\?v=[\w-]+/);
 const publish=read('.github/workflows/pages.yml');
 assert.ok(publish.includes('biblioteca-livros\\.js|biblioteca-livros\\.css'),'publicação versiona JS e CSS da biblioteca juntos');
});


test('Integração visual mantém os editores sem moldura externa e usa seis ícones vetoriais no Meu Espaço',()=>{
 const css=read('psicoteca-ui.css'),loader=read('site-version.js'),space=read('meu-espaco.html');
 for(const name of ['index.html','caderno.html','meu-espaco.html','mapa-mental.html','concentracao.html'])assert.match(read(name),/psicoteca-ui\.css\?v=20261203-coherence-v2/);
 assert.match(css,/#main #uentzoulCadernoFrame\{border:0!important;border-radius:0!important;box-shadow:none!important/);
 assert.match(loader,/padding:0!important;overflow:hidden;background:var\(--ps-ui-bg,var\(--bg\)\)/);
 const hub=read('workspace-hub.js');
 assert.doesNotMatch(space+hub,/ws-editorial-art|wsEditorialTrace/);
 assert.doesNotMatch(hub,/animation:|transition:|\.animate\(/);
 const tools=[...hub.matchAll(/class="ws-tool" data-do="([\w-]+)"[^>]*><svg [^>]+>(.*?)<\/svg>/g)];
 assert.deepEqual(tools.map(m=>m[1]),['library-doc','library-deck','notebook','mindmap','focus','study']);
 assert.equal(new Set(tools.map(m=>m[2])).size,6);
 assert.doesNotMatch(hub,/assets\/meu-espaco\/|<img /);
 const build=html.match(/workspace-hub\.js\?v=([\w-]+)/)?.[1];
 assert.ok(build&&space.includes('workspace-hub.js?v='+build));
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(read('caderno.js'),/ps-rail-chevron/);
});

test('Mapas Mentais: símbolo no cabeçalho tem dimensões fixas, contorno e cor do tema também no celular',()=>{
 const source=read('mapa-mental.html');
 assert.match(source,/\.brand\{[^}]*display:inline-flex;align-items:center/);
 assert.match(source,/\.brand>svg\{[^}]*width:22px;height:22px;flex:0 0 22px;fill:none;stroke:var\(--accent\)/);
 assert.match(source,/\.brand>svg\{display:block;width:18px;height:18px;flex-basis:18px\}/);
 assert.match(source,/<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"/);
});

test('Materiais por semanas usam quadrados fechados e expansão após a linha selecionada',()=>{
 const source=read('course-week-manager.js'),styles=read('course-week-manager.css');
 const fn=source.match(/function weekPanelOrder\(index,columns,total\)\{[\s\S]*?\n\}/);
 assert.ok(fn);
 const ctx={};vm.runInNewContext(fn[0]+';this.order=weekPanelOrder',ctx);
 assert.equal(ctx.order(0,4,10),7);
 assert.equal(ctx.order(5,4,10),15);
 assert.equal(ctx.order(9,4,10),19);
 assert.match(source,/data-pm-week-tile/);
 assert.match(source,/aria-expanded="false" aria-controls="pm-week-panel-/);
 assert.match(source,/data-pm-week-panel/);
 assert.match(source,/data-pm-week-kind|data-week-kind/);
 assert.match(source,/aria-label="'\+esc\(g.label\)\+'" hidden/);
 assert.match(styles,/\.pm-week-panel\{grid-column:1\/-1/);
 assert.match(source,/new ResizeObserver/);
 assert.doesNotMatch(html,/Cai na prova<\/(?:span|small)>/);
 assert.doesNotMatch(html,/pm-exam-neon/);
 assert.match(read('spotlight-tour.js'),/\.subject-sim-ready \.sm-card/);
 assert.doesNotThrow(()=>new vm.Script(source));
});


test('Concentração usa um único botão para imersão e tela cheia, com saída sincronizada',async()=>{
 const source=read('concentracao.html');
 assert.match(source,/<div class="top-actions"><button id="quiet"[^>]*>Modo imersivo<\/button><\/div>/);
 assert.doesNotMatch(source,/id="full"|\$\('full'\)/);
 const section=source.slice(source.indexOf('function setImmersive('),source.indexOf("$('back').onclick="));
 const btn={setAttribute(){},textContent:''};let event,requests=0,exits=0,quietClass=false;
 const document={fullscreenElement:null,querySelector:()=>null,addEventListener:(name,cb)=>{if(name==='fullscreenchange')event=cb},exitFullscreen:async()=>{exits++;document.fullscreenElement=null;event()}};
 const stage={classList:{toggle:(name,value)=>{if(name==='quiet')quietClass=value}},requestFullscreen:async()=>{requests++;document.fullscreenElement=stage;event()}};
 const ctx={document,stage,$:()=>btn,focusPulse(){},say(){}};
 vm.runInNewContext('let quiet=false,immersiveBusy=false;'+section,ctx);
 await btn.onclick();assert.equal(requests,1);assert.equal(quietClass,true);assert.equal(btn.textContent,'Sair do modo imersivo');
 await btn.onclick();assert.equal(exits,1);assert.equal(quietClass,false);
 await btn.onclick();document.fullscreenElement=null;event();assert.equal(quietClass,false);
 stage.requestFullscreen=async()=>{throw Error('blocked')};await btn.onclick();assert.equal(quietClass,true);await btn.onclick();assert.equal(quietClass,false);
 assert.ok(read('simulados.css').includes('.sm-card[data-status=active]'));
 assert.ok(read('simulados.css').includes('.sm-card[data-status=done]'));
});


test('Múltiplas leituras mantêm uma linha visível e listam todas em janela suspensa',()=>{
 const fn=html.match(/function renderHomeToday\(\)\{[\s\S]*?\n\}/)[0];
 const rows=[{key:'scheduled-a',title:'Livro A',chapter:'Capítulo A',official:true},{key:'scheduled-b',title:'Livro B',chapter:'Capítulo B',official:true}];
 const ctx={semester:'2027/1',homeRenderedDate:'',homeLocalDate:()=> '2027-03-01',esc:String,agendaAvailable:()=>false,HOME_READING_CHAPTERS:{},window:{PSICO_DAILY_READINGS:{items:()=>rows},uentzoulAdminConfig:{isAdmin:()=>false}}};
 const groupSource=html.slice(html.indexOf('const CLASS_GROUPS_2027_1='),html.indexOf('function classGroupPicker()'));
 const calc=html.match(/function homeClassTimeline\(lessons,periods\)\{[\s\S]*?\n\}/)[0];
 Object.assign(ctx,{CLASS_PERIODS_2026_2:[{start:'14:00',end:'15:30'},{start:'15:45',end:'17:15'},{start:'17:30',end:'19:00'}],DB:{subjects:{}},HOME_SHORT_SUBJECT:{},color:()=> '#123456'});
 vm.runInNewContext(groupSource+calc+fn+';this.daily=renderHomeToday',ctx);
 const multi=ctx.daily(),split=multi.indexOf('id="homeReadingPopover"');
 assert.match(multi,/data-home-schedule-ready="true" data-home-reading-ready="true"/);
 ctx.window.PSICO_HOME_AUTH_PENDING=true;
 assert.match(ctx.daily(),/data-home-schedule-ready="false" data-home-reading-ready="false"/);
 ctx.window.PSICO_HOME_AUTH_PENDING=false;
 ctx.window.uentzoulAdminConfig.isResolved=()=>false;
 assert.match(ctx.daily(),/data-home-schedule-ready="false" data-home-reading-ready="false"/);
 ctx.window.uentzoulAdminConfig.isResolved=()=>true;
 ctx.window.PSICO_DAILY_READINGS.ready=()=>false;
 assert.match(ctx.daily(),/data-home-schedule-ready="true" data-home-reading-ready="false"/);
 ctx.window.PSICO_DAILY_READINGS.ready=()=>true;
 assert.match(ctx.daily(),/data-home-schedule-ready="true" data-home-reading-ready="true"/);
 assert.doesNotMatch(html,/animation:psicoDailyContentFade/);
 assert.match(html,/\.home-reading-add\)\{transition:opacity \.32s ease-out\}/);
 assert.match(html,/HOME_STABLE_SURFACES=\[[^\n]*'\.home-day-body'/);
 assert.match(html,/data-home-reading-ready="false"\][^\n]+\{visibility:hidden;opacity:0;pointer-events:none\}/);
 assert.ok(split>0);assert.match(multi.slice(0,split),/Mais 1 leitura para hoje/);
 assert.match(multi.slice(0,split),/Livro A/);assert.doesNotMatch(multi.slice(0,split),/Livro B/);
 assert.match(multi.slice(split),/Livro A/);assert.match(multi.slice(split),/Livro B/);
 assert.match(multi,/popover="manual"/);assert.match(html,/#homeReadingPopover\{position:fixed/);
 rows.pop();assert.doesNotMatch(ctx.daily(),/homeReadingPopover|homeReadingMore/);
});


test('Concentração usa fotografias de resolução verificada e tamanho adaptado à tela',()=>{
 const source=read('concentracao.html');
 assert.match(source,/Desert Sand Dunes near sunset\.jpg/);
 assert.match(source,/Matterhorn and Stellisee in Twilight\.jpg/);
 const ctx={};vm.runInNewContext(source.match(/function sceneWidth\([^\n]+/)[0]+';this.width=sceneWidth',ctx);
 assert.equal(ctx.width({resolution:[4032,3024]},1920,1080,1),1920);
 assert.equal(ctx.width({resolution:[4032,3024]},2560,1440,1),3840);
 assert.equal(ctx.width({resolution:[2592,1944]},3840,2160,1),2592);
 assert.doesNotMatch(source,/file\(item\.file,1280\)/);
});


test('Mapa mental: linhas livres, setas, conexão a objetos e tutorial de treino',()=>{
 const source=read('mapa-mental.html');
 const get=name=>source.match(new RegExp('function '+name+'\\([^\\n]*\\)\\{[\\s\\S]*?\\n\\}'))[0];
 const ctx={uid:()=> 'wire',connectorStyle:'elbow',connectorArrow:true};
 vm.runInNewContext(get('makeWire')+';this.make=makeWire',ctx);
 const p={id:null,p:{x:10,y:20}},q={id:null,p:{x:100,y:80}},n={id:'a',p:{x:20,y:30}};
 const line=ctx.make(p,q,'line');assert.equal(line.a,null);assert.equal(line.b,null);assert.equal(line.arrow,false);assert.equal(line.p2.x,100);
 const arrow=ctx.make(n,q,'arrow');assert.equal(arrow.a,'a');assert.equal(arrow.b,null);assert.equal(arrow.arrow,true);
 assert.equal(ctx.make(n,n,'connect'),null);assert.equal(ctx.make(p,p,'line'),null);
 assert.equal(ctx.make(p,q,'connect').style,'elbow');
 assert.match(source,/function renderGuide\(/);assert.match(source,/function startPractice\(/);assert.match(source,/if\(practice\)\{if\(\$\('save'\)\)/);
 assert.match(source,/data-edge-handle/);assert.match(source,/function boardBounds\(/);assert.match(source,/validPoint\(e.p1\)/);
 assert.match(source,/btn\('line','Linha \(L\)'/);assert.match(source,/btn\('arrow','Seta \(A\)'/);
});


test('Galeria separa Psicologia de outros temas e mantém paginação fora da rolagem',()=>{
 const source=read('meu-espaco.html'),catalog=JSON.parse(source.match(/const ptDriveCatalog=(\[[^\n]+\]);/)[1]),themes=JSON.parse(source.match(/const ptCanvaCategories=(\[[^\n]+\]);/)[1]);
 assert.deepEqual(themes,['Psicologia','Outros temas']);
 const visible=vm.runInNewContext(source.match(/function ptDriveVisible\(\)\{[^\n]+\}/)[0]+';ptDriveVisible()', {ptDriveCatalog:[{id:'a'},{id:'b',duplicateOf:'a'},{id:'c',pending:true}]});assert.equal(visible.length,1);assert.equal(visible[0].id,'a');
 const ctx={ptNorm:s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()};vm.createContext(ctx);
 const logic=source.slice(source.indexOf('function ptIsPsychology('),source.indexOf('function cvTopicButtons('));vm.runInContext(logic+';this.topic=ptTopic',ctx);
 for(const title of ['Psychology Project','Ansiedade','Neurociência','Psicologia forense','Saúde mental','Emotional Intelligence','Terapia online','Sychology Project'])assert.equal(ctx.topic({title}),'Psicologia',title);
 for(const title of ['Pitch Deck','Group Project','Defesa de Tese','Proposta comercial','Brainstorm','Reunião escolar','Novembro azul','Axis'])assert.equal(ctx.topic({title}),'Outros temas',title);
 assert.equal(new Set(catalog.map(x=>x.id)).size,catalog.length);assert.match(source,/ptCanvaMatches\(x,q\)/);
 const gallery=source.slice(source.indexOf('function cvOpenDesign(){'),source.indexOf('function cvImmersive('));assert.ok(gallery.indexOf('class="cv-tabs"')<gallery.indexOf('id="cvCanvaCategory"'));assert.ok(gallery.indexOf('id="cvCanvaCategory"')<gallery.indexOf('id="cvDesignResults"'));
 assert.match(source,/\.cv-design-scroll\{[^}]*overflow:auto/);assert.match(source,/\.cv-design-pagination\{[^}]*flex:none/);assert.match(source,/function cvPinPagination\(root\)/);assert.match(source,/data-cv-topic/);
});


test('Prévia administrativa da Home muda diariamente e só usa capítulos navegáveis',()=>{
 const source=html.slice(html.indexOf('const HOME_PREVIEW_ROTATIONS='),html.indexOf("let homeRenderedDate='';"));
 const ctx={window:{}};vm.createContext(ctx);vm.runInContext(source+';this.plan=homePreviewPlan;'+read('biblioteca-capitulos-revisados.js'),ctx);
 const allowed=new Set(['inteligencia','basesbiologicas','psicopatologia','observacao','grupos2','psiquismo','escolar','etica']),used=new Set(),counts=new Set(),schedules=new Set();let previous;
 for(let day=5;day<=31;day++){const date='2026-12-'+String(day).padStart(2,'0'),p=ctx.plan(date);assert.ok(p);assert.equal(JSON.stringify(p),JSON.stringify(ctx.plan(date)));assert.ok(p.subjects.every(s=>allowed.has(s)));assert.equal(p.subjects.length,3);assert.deepEqual(Array.from(p.slots),[0,1,2]);assert.ok(p.slots.every((s,i)=>s>=0&&s<3&&(i===0||s>p.slots[i-1])));const sig=JSON.stringify([p.subjects,p.slots]);assert.notEqual(sig,previous);previous=sig;schedules.add(sig);counts.add(p.readings.length);for(const r of p.readings){assert.ok(r.key.startsWith('preview-'+date+'-'));assert.ok(ctx.window.PSICO_BOOK_VERIFIED_TOC[r.book].some(c=>c.title===r.chapter&&!c.missing));const k=r.book+'|'+r.chapter;assert.ok(!used.has(k),k);used.add(k);}}
 assert.ok(schedules.size>=10);assert.deepEqual([...counts].sort(),[1,2,3]);assert.equal(ctx.plan('2027-01-01'),null);assert.equal(ctx.plan('2026-12-04'),null);assert.match(html,/window.addEventListener\('focus',refreshHomeDate\)/);
});


test('PsicoDocs e Psico Slides oferecem identidades persistentes sem recriar o arquivo ao alternar',()=>{
 const source=read('meu-espaco.html');assert.match(source,/const PS_EDITOR_MODES=\{doc:\[\['docs','Google Docs'\],\['word','Word'\]\],deck:\[\['canva','Canva'\],\['powerpoint','PowerPoint'\],\['google','Apresentações Google'\]\]\}/);assert.match(source,/const PS_EDITOR_DEFAULT=\{doc:'docs',deck:'canva'\}/);assert.match(source,/psUiSelector\('doc'\)/);assert.match(source,/psUiSelector\('deck'\)/);assert.match(source,/psApplyDocUi\(psUiMode\('doc'\)\)/);assert.match(source,/psApplyDeckUi\(psUiMode\('deck'\)\)/);assert.match(source,/psico-editor-ui-v1:/);assert.match(source,/function psDeckRibbon\(/);assert.match(source,/function psWordRibbon\(/);assert.match(source,/case 'design':cvOpenDesign\(\)/);assert.match(source,/data-editor-ui=powerpoint/);assert.match(source,/data-editor-ui=google/);assert.match(source,/data-editor-ui=word/);assert.match(source,/psOfficeMenu/);assert.match(source,/psSaveNotes/);assert.match(source,/grid-column:1;grid-row:2/);assert.match(source,/psDialogTitle/);
 const modes=source.slice(source.indexOf('const PS_EDITOR_MODES='),source.indexOf('function psUiSelector('));const ctx={owner:'user',localStorage:{getItem:()=>null}};vm.createContext(ctx);vm.runInContext(modes+';this.mode=psUiMode',ctx);assert.equal(ctx.mode('doc'),'docs');assert.equal(ctx.mode('deck'),'canva');ctx.localStorage.getItem=()=> 'word';assert.equal(ctx.mode('doc'),'word');assert.equal(ctx.mode('deck'),'canva');
 const switcher=source.slice(source.indexOf("const el=e.target.closest('[data-ps-editor-ui]')"),source.indexOf("document.addEventListener('click',e=>{\n const tab=e.target.closest('[data-ps-deck-tab]')"));assert.doesNotMatch(switcher,/app\.innerHTML|active\.slides\s*=|active\.html\s*=/);
});


test('Auditoria dos editores mantém controles reais e diálogos no lugar de prompts',()=>{
 const s=read('meu-espaco.html');assert.match(s,/function psSlideBackground\(/);assert.match(s,/case 'background':psSlideBackground\(\)/);assert.match(s,/function psSlideLink\(/);assert.match(s,/id="psSaveComment"/);assert.match(s,/function psDeckSelectionControls\(/);assert.ok(s.includes('ps-motion-ribbon'));assert.match(s,/psDocTab=docTab;psDocTabs\('word'\)/);assert.match(s,/psDeckTab=slideTab;psDeckTabs\('powerpoint'\)/);assert.match(s,/function vComment\(existing=null\)/);
});


test('Arquivo no Canva abre ações reais de salvar e copiar a apresentação',()=>{const source=read('meu-espaco.html');assert.match(source,/data-ps-canva-file/);assert.match(source,/psOpenDeckMenu\('file',file\)/);assert.match(source,/case 'save':syncObjects\(\);flush\(\)/);assert.match(source,/function psDeckCopy\(\)/);assert.match(source,/project\.slides\.map\(deckCloneSlide\)/);});


test('Canva oferece ações entre slides e usa transição de entrada do slide da direita',()=>{
 const source=read('meu-espaco.html'),start=source.indexOf('function cvGapIndex('),end=source.indexOf('function cvRailGaps(',start);const index=vm.runInNewContext(source.slice(start,end)+';cvGapIndex');const slides=[{id:'a'},{id:'b'},{id:'c'}];assert.equal(index(slides,'a','b'),1);assert.equal(index(slides,'b','c'),2);assert.equal(index(slides,'a','c'),-1);assert.equal(index(slides,'b','a'),-1);assert.match(source,/data-cv-gap="insert"/);assert.match(source,/data-cv-gap="transition"/);assert.match(source,/active\.slides\.splice\(i,0,deckLayout\('blank'/);assert.match(source,/pair\[1\]\.transition=clean/);assert.match(source,/dmPresent\(after,before,stage\.lastElementChild\)/);assert.match(source,/\.cv-rail-gap:hover button/);assert.match(source,/psDeckTabs\(mode\);cvRailGaps\(\)/);
});
test('Exclusão de arquivos do workspace usa confirmação interna e revalida conta e alvo',()=>{
 const source=read('meu-espaco.html');assert.match(source,/function wsConfirmDelete\(f,who\)/);assert.match(source,/ws-delete-dialog/);assert.match(source,/id="wsDeleteCancel"/);assert.match(source,/id="wsDeleteConfirm"/);assert.match(source,/accepted&&owner===who&&account\(\)===who&&files\.includes\(f\)/);assert.match(source,/await wsConfirmDelete\(f,who\)/);assert.match(source,/if\(f\)void wsDeleteLocal\(f\)/);assert.doesNotMatch(source,/confirm\('Excluir "|confirm\(f\._owner===who\?'Excluir/);
});


test('Ensaio oferece observações descritivas sem pontuar a apresentação',()=>{
 const source=read('meu-espaco.html'),begin=source.indexOf('const RH_STOP='),end=source.indexOf('function rhText(',begin);const api=vm.runInNewContext(source.slice(begin,end)+';({rhWords,rhTerms,rhAnalyze,rhBuildQuestions,rhFormat})');
 const slides=[{title:'Memória',terms:['memoria','aprendizagem']},{title:'Atenção',terms:['atencao']},{title:'Visual',terms:[]}];const records=[{ms:60000,text:'A memória e aprendizagem, né, né.',gaps:[3200],speech:true,visited:true},{ms:30000,text:'atenção',manual:true,visited:true},{ms:0,text:'',visited:false}];const a=api.rhAnalyze(slides,records,2);assert.equal(a.ms,90000);assert.equal(a.rows.filter(r=>r.visited).length,2);assert.equal('coverage' in a,false);assert.equal(a.words,7);assert.equal(a.fillers[0].count,2);assert.equal('gaps' in a,false);assert.equal(api.rhFormat(90000),'01:30');assert.equal(api.rhAnalyze(slides,[],null).words,0);assert.equal('wpm' in a,false);assert.equal(api.rhAnalyze(slides,[],null).target,null);assert.equal(api.rhBuildQuestions(slides,records).length,3);assert.match(api.rhBuildQuestions(slides,records)[0].prompt,/slide/);assert.equal(api.rhBuildQuestions([{title:'Visual',terms:[]}],[]).length,1);
 assert.match(source,/data-rh="open"/);assert.match(source,/function rhStopVoice\(/);assert.match(source,/rhRecognitionEpoch/);assert.match(source,/app\.inert=true/);assert.match(source,/function rhExport\(/);assert.match(source,/structuredClone\(s\)/);assert.match(source,/window\.SpeechRecognition\|\|window\.webkitSpeechRecognition/);assert.match(read('index.html'),/frame\.allow='fullscreen; microphone'/);
});


test('Modo Aula unificado conecta caderno e materiais sem misturar permissões',()=>{
 const source=read('psico-study.js'),index=read('index.html'),notebook=read('caderno.js'),workspace=read('meu-espaco.html');
 const document={head:{append(){}},createElement:()=>({}),addEventListener(){}},window={};
 vm.runInNewContext(source,{window,document});
 const api=window.PSICO_STUDY;
 assert.equal(typeof api.open,'function');
 assert.match(source,/class="st-back" data-st="close"/);assert.match(source,/class="st-brand" data-st="close"/);
 assert.equal(api.normalizeStudy({left:'mindmap',right:'notebook'}).left,'library');
 assert.equal(api.normalizeStudy({left:'material',right:'mindmap'}).right,'library');
 assert.match(source,/biblioteca-modo-aula\.html/);assert.match(source,/st-editor-picker/);assert.doesNotMatch(source,/Psycho Slides/);
 assert.equal(api.localPDFError({name:'Aula 1.PDF',type:'',size:4096}),'');
 assert.equal(api.localPDFError({name:'Slides',type:'application/pdf',size:4096}),'');
 assert.match(api.localPDFError({name:'Aula.pptx',type:'',size:4096}),/PDF/);
 assert.match(api.localPDFError({name:'Aula.pdf',size:0}),/vazio/);
 assert.match(api.localPDFError({name:'Aula.pdf',size:101*1024*1024}),/100 MB/);
 assert.match(source,/installLocalImport\(s\)/);assert.match(source,/dataTransfer\.files/);
 assert.equal(api.cases.length,2);
 assert.equal(api.chooseShortcuts().prev,true);assert.equal(api.chooseShortcuts(['key:Control+Alt+AltLeft']).next,false);assert.equal(api.chooseShortcuts(['key:Control+Meta+MetaLeft']).prev,false);
 const ev=(type,code,ctrlKey=false,altKey=false,metaKey=false,extra={})=>({type,code,ctrlKey,altKey,metaKey,...extra});
 const chord=api.createMaterialChord(),feed=(...events)=>Array.from(events,chord.feed).join(',');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','AltLeft',true,true),ev('keyup','AltLeft',true),ev('keyup','ControlLeft')),'0,0,0,1');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','MetaLeft',true,false,true),ev('keyup','ControlLeft',false,false,true),ev('keyup','MetaLeft')),'0,0,0,-1');
 assert.equal(feed(ev('keydown','AltLeft',false,true),ev('keydown','ControlLeft',true,true),ev('keyup','ControlLeft',false,true),ev('keyup','AltLeft')),'0,0,0,1');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','AltLeft',true,true),ev('keydown','KeyA',true,true),ev('keyup','KeyA',true,true),ev('keyup','AltLeft',true),ev('keyup','ControlLeft')),'0,0,0,0,0,0');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','MetaLeft',true,false,true),ev('keydown','KeyD',true,false,true),ev('keyup','KeyD',true,false,true),ev('keyup','MetaLeft',true),ev('keyup','ControlLeft')),'0,0,0,0,0,0');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','AltRight',true,true),ev('keyup','AltRight',true),ev('keyup','ControlLeft')),'0,0,0,0');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','AltLeft',true,true,false,{getModifierState:()=>true}),ev('keyup','AltLeft',true),ev('keyup','ControlLeft')),'0,0,0,0');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','AltLeft',true,true)), '0,0');chord.reset();assert.equal(feed(ev('keyup','AltLeft',true),ev('keyup','ControlLeft')),'0,0');
 assert.equal(feed(ev('keydown','ControlLeft',true),ev('keydown','AltLeft',true,true),ev('keydown','AltLeft',true,true,false,{repeat:true}),ev('keyup','AltLeft',true),ev('keyup','ControlLeft')),'0,0,0,0,1');
 for(const c of api.cases){
  assert.match(c.url,/^https:\/\/pmc\.ncbi\.nlm\.nih\.gov\/articles\//);
  assert.match(c.doi,/^10\./);assert.equal(c.license,'CC BY');
  assert.ok(c.dialogue.length>2);
  const html=api.lab(c.subject,c.semester);
  assert.match(html,/RECONSTRUÇÃO DIDÁTICA/);assert.match(html,/não é uma transcrição/);assert.match(html,/declara consentimento/);assert.ok(html.includes(c.doi));
 }
 assert.match(api.lab('social','2026/2'),/Casos em curadoria/);
 assert.match(index,/PSICO_STUDY\?\.configure/);assert.doesNotMatch(index,/data-study-open=|studyHubButtons\(/);assert.match(index,/createSignedUrl\(record\.storage_path,120\)/);
 assert.match(source,/if\(!access\(\)\|\|user\(\)!==s\.user\)/);
 assert.match(source,/ResizeObserver/);assert.match(source,/devicePixelRatio/);assert.match(source,/setPointerCapture/);
 assert.match(notebook,/studyOriginalLayout/);assert.match(notebook,/PSICO_NOTEBOOK_STUDY/);
 assert.match(read('workspace-hub.js'),/data-do="study"/);assert.match(read('workspace-hub.js'),/<strong>Modo Aula<\/strong>/);assert.doesNotMatch(workspace,/Mesa de Estudos/);assert.match(workspace,/PSICO_STUDY\.open\(\x27class\x27\)/);
 assert.match(notebook,/railOpen=!studyMode/);assert.match(notebook,/studyManualZoom\|\|editing/);assert.match(notebook,/commit:\(\)=>\{if\(editing\)saveEditor\(false\)/);assert.match(source,/\.st-file-title/);assert.match(source,/base\.width>base\.height\?Math\.min/);
});

test('A textura utiliza as mesmas rotas do fundo escuro e não bloqueia a interface',()=>{
 const base=html.split('<style id="psico-home-faceted-glass">')[1].split('</style>')[0];
 const texture=html.split('<style id="psico-shared-dark-texture">')[1].split('</style>')[0];
 const selector=base.match(/html\[data-theme="dark"\]:is\(.*?\) body(?=\{)/)[0];
 assert.equal(texture.split(selector+'::after').length,3);
 assert.match(texture,/@media screen and \(forced-colors:none\)/);
 assert.match(texture,/pointer-events:none/);
 assert.match(texture,/z-index:-1/);
 assert.match(texture,/@media \(max-width:760px\)/);
 assert.equal((texture.match(/radial-gradient\(/g)||[]).length,4);
 const png=Buffer.from(texture.match(/url\(data:image\/png;base64,([A-Za-z0-9+/=]+)\)/)[1],'base64');
 assert.equal(png.readUInt32BE(16),220);
 assert.equal(png.readUInt32BE(20),220);
 assert.doesNotMatch(texture,/https?:|animation:|transition:/);
});

test('Fundo geométrico padrão é compartilhado pelas rotas sem alterar superfícies especiais',()=>{
 const index=read('index.html'),workspace=read('meu-espaco.html'),extras=read('extras.html'),css=read('extras.css');
 const geometry=index.slice(index.indexOf('<style id="psico-home-faceted-glass">'),index.indexOf('<style id="psico-standard-geometry-embeds">'));
 assert.ok(geometry.includes('[data-pm-route="calendar"]'));assert.ok(geometry.includes('[data-pm-route="subject"]'));
 assert.ok(geometry.includes('[data-pm-route="workspace"]'));assert.ok(geometry.includes('[data-pm-route="extras"]'));
 assert.ok(geometry.includes(':has(#main.vr-active)'));
 for(const page of ['books','library','messages','settings','admin','notebook'])assert.ok(!geometry.includes('[data-pm-route="'+page+'"]'));
 assert.equal((geometry.match(/url\("data:image\/svg\+xml,/g)||[]).length,4);
 assert.match(workspace,/data-shared-geometry="1"\]:has\(#app > \.workspace-hub\)/);
 assert.match(extras,/frameElement\?\.id==="psicoExtrasFrame"/);
 assert.match(css,/data-shared-geometry="1"\]:not\(\[data-study="1"\]\)/);
});


test('Primeira pintura desenha os contornos reais e usa uma linha do tempo sem reiniciar os cartões',()=>{
 const source=read('psicoteca-motion.js');
 assert.doesNotThrow(()=>new vm.Script(source));
 assert.match(html,/psicoteca-motion\.js\?v=20261220-abertura3/);
 assert.match(source,/root\.dataset\.psIntro='active'/);
 assert.match(source,/if\(started\|\|finished\)return/);
 assert.match(source,/root\.classList\.contains\('app-ready'\)/);
 assert.match(html,/dataset\.pmLeftCollapsed=String\(localStorage\.getItem\("psicoteca-left-collapsed-v1"\)==="1"\)/);
 assert.ok(html.indexOf('dataset.pmLeftCollapsed=String')<html.indexOf('psicoteca-motion.js?v='));
 assert.match(source,/root\.dataset\.pmNavReady!=='true'/);
 assert.match(source,/frame=requestAnimationFrame\(\(\)=>\{frame=requestAnimationFrame/);
 assert.match(source,/if\(collapsed\)\{\s*add\(side\?\.querySelector\('#pmNavCollapse'\)/);
 assert.match(read('psicoteca-navigation.js'),/previous=current\(\);queue\(\);root\.dataset\.pmNavReady="true"/);
 assert.match(read('psicoteca-navigation.css'),/html\[data-ps-intro="active"\] #siteSidebar\{transition:none!important\}/);
 assert.match(source,/path\.setAttribute\('pathLength','1'\)/);
 assert.match(source,/stroke-dashoffset/);
 assert.match(source,/getBoundingClientRect\(\)/);
 assert.match(source,/pointer-events:none/);
 assert.match(source,/root\.dataset\.psIntro='done'/);
 assert.match(source,/document\.addEventListener\('pointerdown',finish/);
 assert.match(source,/prefers-reduced-motion:no-preference/);
 assert.equal((source.match(/\bfadeIn\(\);/g)||[]).length,1,'uma entrada mesmo quando os dados alteram as medidas');
 assert.match(source,/if\(layoutChanged\)\{layoutChanged=false;collect\(\);\}/);
 assert.doesNotMatch(source.slice(source.indexOf('function collect(){'),source.indexOf('let lastTick=')),/fadeIn\(|zero\s*=|requestAnimationFrame/);
 const ramp=vm.runInNewContext(source.slice(source.indexOf('function introProgress('),source.indexOf("const style=document.createElement('style')",source.indexOf('function introProgress(')))+';introProgress');
 assert.equal(ramp(0,100,200),0);
 assert.equal(ramp(150,100,200),.5);
 assert.equal(ramp(300,100,200),1);
 for(const sel of ['#siteSidebar','#subjectNav','.home-day-panel','.course-card','.home-day-body'])assert.ok(source.includes(sel),sel);
});

test('O desenho acompanha o painel atual, as divisórias e a fachada em qualquer semestre',()=>{
 const source=read('psicoteca-motion.js');
 const helpers=source.slice(source.indexOf('function panelEdges('),source.indexOf('function collect(){'));
 const {panelEdges,divider}=vm.runInNewContext(helpers+';({panelEdges,divider})');
 const wide={left:253,top:174,right:1339,bottom:621};
 const edges=panelEdges(wide,22);
 assert.equal(edges.length,2);
 assert.ok(edges.every(d=>d.startsWith('M796 174')&&d.endsWith('H796')));
 assert.equal(divider(wide,{left:901,top:174,right:1339,bottom:621}),'M901 174V621');
 assert.equal(divider(wide,{left:253,top:467,right:901,bottom:621}),'M253 467H901');
 const phone={left:13,top:183,right:362,bottom:920};
 assert.equal(divider(phone,{left:13,top:357,right:362,bottom:920}),'M13 357H362');
 assert.match(panelEdges(phone,22)[0],/V898/,'o contorno real pode continuar fora da tela');
 assert.doesNotMatch(read('inicio-campus.css'),/#psicoFirstDrawing\s*\{display:none/);
 assert.match(read('inicio-campus.js'),/data-pt-trace=/);
 assert.match(source,/part\.getScreenCTM\(\)/);
 assert.match(source,/\.home-day-body \.home-class-block/);
 assert.match(source,/\.course-grid > \.course-card/);
 assert.match(source,/new ResizeObserver\(invalidate\)/);
 assert.match(source,/resize\?\.disconnect\(\);mutations\?\.disconnect\(\)/);
 assert.doesNotMatch(source,/2026\/[12]|2027\/1/);
 assert.match(source,/window\.addEventListener\('uentzoul:route',finish\)/);
});

test('Cabeçalho das disciplinas reserva o tutorial desde o primeiro render e não muda a altura quando chega a conta',()=>{
 const tour=read('spotlight-tour.js');
 const entry=html.match(/function renderHomeTourEntry\(\)\{[\s\S]*?\n\}/)[0];
 const markup=vm.runInNewContext(entry+';renderHomeTourEntry()');
 assert.match(markup,/id="pmTourEntry"/);
 assert.match(markup,/id="pmTourLaunch"/);
 assert.match(html,/\(embedded\?renderHomeTourEntry\(\):''\)/,'segundo semestre inclui o tutorial no HTML inicial');
 assert.match(html,/'<\/div>'\+renderHomeTourEntry\(\)\+'<\/div>'/,'primeiro e terceiro semestres incluem o tutorial no HTML inicial');
 const css=html.slice(html.indexOf('<style id="psico-home-stable-course-heading">'),html.indexOf('<style id="psico-home-fixed-geometry">'));
 assert.match(css,/grid-template-columns:minmax\(0,1fr\) auto/);
 assert.match(css,/height:34px;min-height:34px;max-height:34px/);
 assert.match(css,/height:36px;min-height:36px;max-height:36px/);
 assert.match(css,/\.pm-tour-entry\{grid-column:2;grid-row:1/);
 const mount=tour.match(/function insertEntry\(\)\{[\s\S]*?\n\}/)[0];
 assert.doesNotMatch(mount,/insertBefore/,'o botão nunca cria uma linha acima do cabeçalho');
 assert.match(mount,/if\(entry.parentNode!==intro\)intro.appendChild\(entry\)/);
 const sync=html.match(/function syncHomeChildren\([^\n]+\)\{[\s\S]*?\n\}/)[0];
 const current={nodeType:1,id:'pmTourEntry',nextSibling:null,isEqualNode:()=>false,replaceWith(){throw Error('Tutorial não pode ser remontado')}};
 const incoming={nodeType:1,id:'pmTourEntry'};
 const parent={firstChild:current};
 vm.runInNewContext(sync+';syncHomeChildren(parent,incoming)',{parent,incoming:{childNodes:[incoming]}});
 assert.match(html,/@keyframes psicoHomeReveal\{from\{opacity:0;transform:translateY\(0\)\}to\{opacity:1;transform:translateY\(0\)\}\}/,'animação do grupo não move as caixas verticalmente');
});

test('Rotina inicial reserva as dimensões antes da autenticação e mantém as disciplinas no lugar',()=>{
 const css=html.slice(html.indexOf('<style id="psico-home-fixed-geometry">'),html.indexOf('<style id="pm-library-motion-css">'));
 assert.match(css,/height:var\(--daily-panel-height\)/);
 assert.match(css,/grid-template-rows:var\(--daily-head-height\) minmax\(0,1fr\)/);
 assert.match(css,/\.home-day-body\{min-height:0;min-width:0;overflow:auto/);
 assert.match(css,/\.home-reading-primary\{min-height:0;flex:1 1 auto;overflow:auto/);
 assert.match(css,/@media\(max-width:760px\)/);
 assert.match(html,/class="home-day-body home-schedule-body"/);
 assert.match(html,/class="home-day-body home-reading-body"/);
 assert.match(html,/<\/svg><\/button><\/div><div id="homeReadingPopover"/);
});


test('Design das apresentações prioriza a galeria e mantém paginação fora da área rolável',()=>{
 const source=read('meu-espaco.html');
 const css=source.slice(source.indexOf('<style id="cv-design-gallery-compact">'),source.indexOf('</style>',source.indexOf('<style id="cv-design-gallery-compact">')));
 assert.match(css,/grid-template-rows:auto minmax\(0,1fr\)/);
 assert.match(css,/\.dialogactions\{position:absolute;top:10px;right:16px/);
 assert.match(css,/\.cv-design-scroll\{flex:1 1 0;min-height:0;overflow-y:auto/);
 assert.match(css,/\.cv-design-pagination\{flex:0 0 auto;min-height:32px/);
 assert.match(css,/\.pt-drive-cover\{grid-column:1\/-1;width:100%;aspect-ratio:16\/9/);
 assert.match(css,/repeat\(4,minmax\(0,1fr\)\)/);
 assert.match(css,/@media\(max-width:760px\)/);
 assert.match(source,/root\.prepend\(scroll\);pagination\.classList\.add\('cv-design-pagination'\)/);
 assert.doesNotMatch(source,/<p class="cv-gallery-intro">/);
});


test('Marca ampliada anima em ciclo somente sob hover sem deformar as letras',()=>{
 const start=html.indexOf('<style id="psico-brand-hover">');
 assert.ok(start>=0);
 const css=html.slice(start,html.indexOf('</style>',start));
 assert.match(css,/flex:0 0 clamp\(96px,16\.5vh,146px\)/);
 assert.match(css,/font-size:clamp\(48px,min\(10\.6vh,7\.8vw\),105px\)/);
 assert.match(css,/\.main:has\(>\.home-brand-hero\)\{padding-top:26px!important\}/);
 assert.match(css,/height:calc\(var\(--brand-original-slot\) - 14px\);min-height:0!important;padding:0 0 4px!important/);
 assert.match(css,/--brand-original-slot:calc\(clamp\(62px,10\.5vh,94px\) \+ 39px \+ clamp\(9px,2\.1vh,20px\) \+ clamp\(12px,2\.1vh,21px\) \+ 36px\)/);
 assert.match(css,/flex:0 1 auto;min-height:0;cursor:default/);
 assert.match(css,/gap:clamp\(8px,1\.5vh,14px\);justify-content:center/);
 assert.match(css,/--brand-original-slot:141px/);
 assert.match(css,/padding-top:13px!important/);
 assert.doesNotMatch(css,/min-height:clamp\(110px/);
 assert.match(css,/cursor:default;user-select:none/);
 assert.match(css,/@media\(hover:hover\) and \(pointer:fine\) and \(prefers-reduced-motion:no-preference\)/);
 assert.match(css,/\.home-brand-hero:not\(\.home-brand-pending\):not\(\.home-brand-playing\)/);
 assert.match(css,/\.slogan-lockup:hover>\.slogan-logo\{\s*animation:psicoBrandSymbolPulse 2\.8s ease-in-out infinite/);
 assert.match(css,/\.slogan-lockup:hover \.home-brand-letter>span\{\s*animation:psicoBrandLetterLight 2\.8s ease-in-out infinite/);
 assert.match(css,/animation-delay:calc\(var\(--home-letter,0\) \* 85ms\)/);
 assert.doesNotMatch(css,/scaleX|scaleY|rotate\(|translate|animation-play-state/);
 const letters=css.slice(css.indexOf('@keyframes psicoBrandLetterLight'),css.indexOf('@media(hover:hover)'));
 assert.doesNotMatch(letters,/transform|scale|filter|font-size/);
 assert.match(html,/<div class="slogan-lockup" title="">/);
 assert.match(css,/@media\(max-width:760px\)/);
});

test('Qualidade gráfica é adaptativa e independente das animações',()=>{
 const motion=read('psicoteca-motion.js');
 const fn=motion.match(/function chooseQuality\([^]*?\n\}/)[0];
 const choose=vm.runInNewContext(fn+';chooseQuality');
 assert.equal(choose('auto',2,undefined),'performance');
 assert.equal(choose('auto',4,4),'performance');
 assert.equal(choose('auto',8,4),'balanced');
 assert.equal(choose('auto',8,8),'full');
 assert.equal(choose('auto',undefined,undefined),'full');
 assert.equal(choose('full',2,2),'full');
 assert.equal(choose('balanced',16,16),'balanced');
 assert.match(motion,/data-pm-quality/);
 assert.match(motion,/root\.dataset\.psQuality=mode/);
 assert.match(motion,/shape\.offset!==offset/);
 assert.match(motion,/phaseValues\.get\(name\)!==value/);
 const css=html.match(/<style id="psico-adaptive-quality">([^]*?)<\/style>/)[1];
 assert.doesNotMatch(css,/image-rendering|background-image|animation:none|display:none|font-size|grid-template/);
 assert.match(css,/blur\(15px\)/);assert.match(css,/data-ps-quality="performance"[^{}]*\{[^}]*backdrop-filter:none!important/);
 assert.doesNotThrow(()=>new vm.Script(motion));
 const focus=read('concentracao.html');
 assert.doesNotMatch(focus.match(/function warmAll\(\)[^\n]+/)[0],/forEach|setTimeout/);
 assert.match(focus,/warmSound\(item,true\);void playSound\(\)/);
 const daily=read('daily-readings.js');assert.match(daily,/function refresh\(\)\{if\(document.hidden\)return/);
 const podcast=read('podcast-studio.js');assert.match(podcast,/new MutationObserver\(queueUpdate\)/);assert.doesNotThrow(()=>new vm.Script(podcast));
});

test('Busca de elementos Canva prioriza identificação visual e aceita contexto do modelo',()=>{
 const source=read('meu-espaco.html');
 const start=source.indexOf('function cvArtTerms('),end=source.indexOf('async function cvArtLoad(',start);
 const {cvArtRank,cvArtName}=vm.runInNewContext(source.slice(start,end)+';({cvArtRank,cvArtName})',{ptNorm:s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')});
 const art={title:'Ilustração 1',visualTitle:'Cérebro',tags:['brain','mente','sistema nervoso'],modelTitle:'Psicologia',category:'Ilustrações'};
 const context={title:'Detalhe 1',modelTitle:'Cérebro e aprendizagem',category:'Ícones e detalhes'};
 assert.equal(cvArtRank(art,'cerebro'),3);
 assert.equal(cvArtRank(art,'brain'),3);
 assert.equal(cvArtRank(art,'sistema nervoso'),3);
 assert.equal(cvArtRank(context,'cérebro'),1);
 assert.equal(cvArtRank(art,'flor'),0);
 assert.equal(cvArtName(art),'Cérebro');
 assert.equal(cvArtName(context),'Detalhe 1');
});


test('Concentração apresenta galeria de ambientes com miniaturas, seleção acessível e scroll próprio',()=>{
 const source=read('concentracao.html');
 assert.match(source,/<dialog id="sceneDialog"[^>]+aria-labelledby="sceneDialogTitle"/);
 assert.match(source,/<button[^>]+id="sceneSelect"[^>]+aria-haspopup="dialog"/);
 assert.doesNotMatch(source,/<select[^>]+id="sceneSelect"/);
 assert.match(source,/sceneThumbnail\(item,480\)/);
 assert.match(source,/img\.loading='lazy'/);
 assert.match(source,/sceneDialog\.showModal\(\)/);
 assert.match(source,/sceneDialog\.close\(\)/);
 assert.match(source,/sceneTrigger\.focus\(\{preventScroll:true\}\)/);
 assert.match(source,/button\.setAttribute\('aria-pressed',String\(id===item\.id\)\)/);
 assert.match(source,/\.scene-grid\{[^}]+overflow-y:auto/);
 assert.match(source,/\.scene-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(source,/pic\.src=file\(item\.file,sceneWidth\(item\)\)/);
 assert.match(source,/localStorage\.setItem\('psico_focus_scene_v1',scene\)/);
 assert.doesNotThrow(()=>new vm.Script(source.slice(source.indexOf('<script>')+8,source.lastIndexOf('</script>'))));
});


test('A capa de cada tema nativo é o primeiro layout aberto, sem perder os demais',()=>{
 const source=read('meu-espaco.html');
 const start=source.indexOf('function ptThemeLayoutOrder('),end=source.indexOf('async function ptUseTheme(',start);
 const order=vm.runInNewContext(source.slice(start,end)+';ptThemeLayoutOrder',{});
 for(const name of ['powerpoint','google']){
  const {items}=JSON.parse(read('assets/native-themes/'+name+'.json'));
  for(const item of items){const layouts=order(item);assert.equal(layouts[0].preview,item.preview);assert.equal(layouts.length,item.layouts.length);assert.equal(new Set(layouts).size,item.layouts.length);assert.ok(item.layouts.every(l=>layouts.includes(l)));}
 }
 assert.throws(()=>order({preview:'unknown',layouts:[{preview:'a'}]}),/prévia/);
 assert.match(source,/for\(const l of ptThemeLayoutOrder\(item\)\)/);
});

test('Canva verifica a identidade do arquivo antes de substituir a apresentação',async()=>{
 const source=read('meu-espaco.html');const {webcrypto,createHash}=await import('node:crypto');
 const block=source.slice(source.indexOf('async function ptVerifyDriveFingerprint('),source.indexOf('const ptKids='));
 const verify=vm.runInNewContext(block+';ptVerifyDriveFingerprint',{crypto:webcrypto,TextEncoder,Uint8Array});
 const files={'ppt/slides/slide2.xml':Buffer.from('B'),'ppt/slides/slide1.xml':Buffer.from('A'),'docProps/core.xml':Buffer.from('ignore')};
 const reader=async name=>files[name];reader.names=Object.keys(files);
 const h=createHash('sha256');for(const name of Object.keys(files).filter(n=>n.startsWith('ppt/')).sort()){h.update(name);h.update(Buffer.from([0]));h.update(createHash('sha256').update(files[name]).digest())}
 const expected=h.digest('hex');await verify(reader,expected);files['ppt/slides/slide1.xml']=Buffer.from('X');await assert.rejects(verify(reader,expected),/não corresponde/);
 assert.match(source,/blob\.size!==model\.bytes/);assert.match(source,/await ptVerifyDriveFingerprint\(read,meta\.fingerprint\)/);
 assert.match(source,/m\.preview===x\.id\+'\.webp'/);
});

test('Entrada leve evita a camada de contornos e preserva a escolha manual',()=>{
 const src=read('psicoteca-motion.js');
 const choose=vm.runInNewContext(src.match(/function chooseQuality\([^]*?\n\}/)[0]+';chooseQuality');
 assert.equal(choose('auto',4,undefined),'balanced');
 assert.equal(choose('performance',12,16),'performance');
 assert.ok(src.includes("if(root.dataset.psQuality==='performance'||!motion?.enabled()"));
 assert.ok(src.includes('if(!fades.length)for('));
 assert.match(read('psicoteca-ui.css'),/prefers-reduced-motion:no-preference/);
});

test('Roteiro gera slides editáveis com ids próprios e texto escapado',()=>{
 const s=read('meu-espaco.html');let id=0;
 const src=s.slice(s.indexOf('function draftSections('),s.indexOf('function draftDialog('));
 const api=vm.runInNewContext(src+';({draftSections,draftSlides})',{uid:()=>++id,deckLayout:()=>({id:++id}),escape:x=>x.replaceAll('<','&lt;')});
 const slides=api.draftSlides(api.draftSections('Capa\n\nMemória\n<texto>\nExemplo'));
 assert.equal(slides.length,2);
 assert.equal(slides[1].objects[2].html,'&lt;texto><br>Exemplo');
 assert.equal(new Set(slides.flatMap(x=>x.objects.map(o=>o.id))).size,5);
 assert.throws(()=>api.draftSections(' '));
 assert.throws(()=>api.draftSections('a'.repeat(86)));
 assert.ok(api.draftSections('Conceito\n'+'texto '.repeat(140)).length>1)
});

test('Consulta ao material preserva acentos nas notas e normaliza a busca',()=>{
 const s=read('psico-study.js');
 const api=vm.runInNewContext(s.slice(s.indexOf('function guideWords('),s.indexOf('function guideReset('))+';({guideWords,guideHighlights})');
 assert.equal(api.guideWords('O que é Memória?').join(' '),'memoria');
 assert.equal(api.guideHighlights('Atenção. Atenção. Memória.'),'• Atenção.\n\n• Memória.');
 assert.match(s,/s\.restricted&&!access\(\)\)\{guideReset\(s\)/);
 assert.match(s,/async function load\(s,source\)\{guideReset\(s\)/)
});

test('Galeria Canva fixa os 12 modelos iniciais e renova os demais sem duplicações',()=>{
 const source=read('meu-espaco.html'),catalog=JSON.parse(source.match(/const ptDriveCatalog=(\[[^\n]+\]);/)[1]);
 const expected=["13kPyau6PhrO8_CLxTVpzaGrIgC2ng6vF","1S7gSYepx1a_G-qNUeCg21GAKNW-lO6wC","1yQkPCrk0FDehluQgvoYKAWVvfkkYPc2p","12o2P2V-0GDV1_9m7M0Xqbwn7q370NCIZ","11TBIVV1tDw3PiKaNoShoMvVJyHuv0ijr","1E3E43UMJaEH2THWWn6f_8y_AuTl-rkFi","1adMxmwrYMhN1TKAp-Ar2ZIhWLU0G2Rir","1RPkdcGhfismQZ_4T0j1qvYoErYYTh_gT","1Kecm8YVK1tNRHzUhwWsGpozeqe08vtnG","1xJ082iYUOA2WcvPcn08Kp5SObY3jbZ1H","1_sjoblbEUiLNTD7mLzJbtcSTzwYrjsGD","1x9h1n_9nD18MmIrK9YaRv-niOKFmH_LK"];
 const metadata=JSON.parse(read('assets/canva-catalog/catalog.json')).items;
 const ctx={ptNorm:s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),$:id=>id==='dialog'?{open:true,classList:{contains:()=>true}}:{},active:{kind:'deck'}};
 vm.createContext(ctx);
 vm.runInContext(source.slice(source.indexOf('function ptIsPsychology('),source.indexOf('function cvTopicButtons('))+source.slice(source.indexOf('let cvDesignOrders=new Map();'),source.indexOf('function cvOpenDesign(){'))+';this.order=cvDesignOrder;this.topic=ptTopic;this.reset=()=>{cvDesignOrders=new Map()}',ctx);
 const ids=items=>Array.from(items,x=>x.id),psych=items=>items.filter(x=>ctx.topic(x)==='Psicologia'),live=metadata.filter(x=>!x.duplicateOf&&x.preview&&x.originalTitle&&x.category);
 assert.deepEqual(ids(psych(ctx.order(catalog,'canva')).slice(0,12)),expected,'primeira abertura antes do catálogo remoto');
 ctx.reset();
 const first=ctx.order(live,'canva');
 assert.deepEqual(ids(first.slice(0,12)),expected);
 assert.deepEqual(ids(psych(first).slice(0,12)),expected);
 assert.equal(new Set(ids(first)).size,live.length);
 assert.deepEqual(ids(ctx.order(live,'canva')),ids(first),'paginar ou filtrar mantém a mesma ordem na sessão');
 ctx.reset();
 const second=ctx.order(live,'canva');
 assert.deepEqual(ids(psych(second).slice(0,12)),expected);
 assert.notEqual(second[12].id,first[12].id,'renovação começa após a página fixa');
 const expanded=[...live,{id:'new',title:'Psicologia nova',originalTitle:'Psychology'}];
 assert.deepEqual(ids(psych(ctx.order(expanded,'canva')).slice(0,12)),expected,'novos modelos não deslocam os fixos');
 assert.equal(new Set(ids(ctx.order(expanded,'canva'))).size,expanded.length);
 ctx.reset();
 const other=ctx.order([{id:'office-a'},{id:'office-b'},{id:'office-c'}],'powerpoint');
 assert.equal(new Set(ids(other)).size,3);
});

test('Favoritos do Canva guardam só IDs conhecidos e respeitam a conta atual',()=>{
 const src=read('meu-espaco.html'),db=new Map(),ctx={owner:'a',account:()=>ctx.session,session:'a',ptDriveVisible:()=>[{id:'alpha'},{id:'beta'}],localStorage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}};
 vm.runInNewContext(src.slice(src.indexOf('let cvSavedOnly='),src.indexOf('function cvStar()'))+';this.get=()=>Array.from(cvSavedIds);this.load=cvReadSaved;this.toggle=cvToggleSaved',ctx);
 ctx.load();assert.equal(ctx.toggle('alpha'),true);assert.equal(ctx.toggle('other'),false);
 assert.equal([...db.values()][0],'["alpha"]');
 ctx.session='b';assert.equal(ctx.toggle('beta'),false);
 ctx.owner='b';ctx.load();assert.equal(ctx.get().length,0);
 ctx.session=ctx.owner='a';ctx.load();assert.equal(ctx.get().join(),'alpha');
 ctx.localStorage.setItem=()=>{throw Error()};assert.equal(ctx.toggle('beta'),false);assert.equal(ctx.get().join(),'alpha')
});
test('Roteiro identifica o bloco certo mesmo com título repetido e continuação',()=>{
 const src=read('meu-espaco.html');
 const api=vm.runInNewContext(src.slice(src.indexOf('function draftSections('),src.indexOf('function draftDialog('))+';({draftSections,draftBlocks})');
 const input='  Aula\n'+('estudo '.repeat(140))+'\n \n  Aula\nFim';
 const blocks=api.draftBlocks(input),parts=api.draftSections(input);
 assert.equal(blocks.length,2);assert.equal(blocks[1].start,input.lastIndexOf('Aula'));
 assert.ok(parts.length>2);assert.ok(parts.slice(0,-1).every(p=>p.block===0));assert.equal(parts.at(-1).block,1);
 assert.throws(()=>api.draftSections('A\n\n'+'x'.repeat(86)),/bloco 2/);
});


test('Extras integrado ao documento principal mantém sessão, jogos e isolamento de estilos',()=>{
 const js=read('extras.js'),sheet=read('extras-native.css'),tracker=read('visit-path.js');
 assert.doesNotMatch(html,/<iframe id="psicoExtrasFrame"/);
 assert.match(html,/<template id="psicoExtrasTemplate"><section id="psicoExtrasNative"/);
 assert.match(html,/window\.PSICO_EXTRAS_NATIVE\?\.mount\(slot\)/);
 assert.match(html,/extras-native\.css\?v=20261217-native-extras-v1/);
 assert.match(js,/const auth=native\?window\.uentzoulAIAuth:window\.parent\.uentzoulAIAuth/);
 assert.match(js,/if\(native\|\|window\.parent===window\)return/);
 assert.match(js,/if\(owner!==user\.id\)/);
 assert.match(js,/if\(reattached\)host\.replaceChildren\(instanceRoot\)/);
 assert.match(js,/controller\?\.abort\(\)/);
 assert.match(sheet,/#psicoExtrasNative \.game-panel\{border:0;background:transparent/);
 assert.match(tracker,/native\?source!==native:source!==frame\.contentWindow/);
 assert.doesNotThrow(()=>new vm.Script(js));
 assert.doesNotThrow(()=>new vm.Script(tracker));
});

test('Revisão tem conceitos essenciais nos 45 marcos e preserva os anexos',()=>{
 const start=review.indexOf('const REVIEW_POINTS=');
 const end=review.indexOf('function render(){',start);
 assert.ok(start>=0&&end>start);
 const context={esc:s=>String(s??'').replace(/</g,'&lt;'),SUBJECTS:{},colorFor:()=> '#888',dateLabel:e=>e.event_date,emptyPreview:()=>'',materialButtons:()=>'<button>Arquivo original</button>'};
 const api=vm.runInNewContext(review.slice(start,end)+';({REVIEW_POINTS,eventHTML})',context);
 for(const [id,points] of Object.entries(api.REVIEW_POINTS)){
  assert.match(id,/^s[12]-/);
  assert.equal(points.length,4,id);
  assert.ok(points.every(point=>point.length>45),id);
  const card=api.eventHTML({id,subject:'epistemologia',title:'Tema',summary:'Resumo curto',importance:'Importância',event_date:'2026-03-10'});
  assert.match(card,/CONCEITOS ESSENCIAIS/);
  assert.equal((card.match(/<li>/g)||[]).length,4);
  assert.match(card,/MATERIAIS RELACIONADOS[\s\S]*Arquivo original/);
 }
 assert.equal(Object.keys(api.REVIEW_POINTS).length,45);
 assert.doesNotMatch(api.eventHTML({id:'futuro',subject:'epistemologia',title:'Tema novo'}),/CONCEITOS ESSENCIAIS/);
 assert.doesNotMatch(review.slice(review.indexOf('function previewContent'),review.indexOf('function hidePreview')),/recapHTML|REVIEW_POINTS/);
});

test('Tutorial mantém o 3º semestre como base e usa os exemplos de Família e Metapsicologia no 2º',()=>{
 const src=read('spotlight-tour.js');
 const guide=vm.runInNewContext(src.slice(src.indexOf('const THIRD='),src.indexOf('function workspaceCard('))+';expandGuide',{q:()=>null});
 for(const mobile of [true,false])for(const logged of [true,false])for(const phone of [false,true]){
  const steps=Array.from(guide(mobile,logged,phone));
  assert.equal(steps[0].tourScene,'welcome');
  assert.equal(steps.at(-1).tourScene,'finish');
  assert.equal(new Set(steps.map(s=>s.tourScene)).size,steps.length);
  assert.ok(steps.every(s=>s.find&&s.body&&s.section&&s.title));
  assert.deepEqual(steps.filter(s=>s.semester!=='2027/1').map(s=>[s.tourScene,s.semester,s.subject]),[['interview','2026/2','familia'],...['story','videos','exams'].map(key=>[key,'2026/2','meta'])]);
  for(const key of ['today','news','reading','layout','learn','practice','review','interview','group','library','extras-games'])assert.ok(steps.some(s=>s.tourScene===key),key);
  assert.equal(steps.filter(s=>s.workspaceTarget).length,6);
  if(mobile)assert.equal(steps.find(s=>s.tourScene==='layout').title,'Disciplinas do semestre');
  if(phone)assert.match(steps.find(s=>s.tourScene==='group').body,/toque no dia/);
  assert.equal(steps.some(s=>s.tourScene==='menu-button'),mobile);
  assert.equal(steps.some(s=>s.tourScene==='communication'),logged);
 }
 assert.match(src,/selectSemester\(originSemester\)/);
 assert.match(src,/pm-spotlight-jump/);
 assert.match(html,/if\(!document.documentElement.classList.contains\('pm-tour-running'\)\)try\{localStorage.setItem\(SEMESTER_PREF,next\)/);
});

test('A moldura destaca os dois semestres e o mês aberto, sem selecionar um único evento',()=>{
 const tour=read('spotlight-tour.js');
 assert.match(tour,/'vacation-months','#vr-root \.vr-semester-grid'/);
 assert.match(tour,/'vacation-materials','#vr-root \.vr-axis-segment\.is-expanded'/);
 assert.doesNotMatch(tour,/firstEvent\.click|vr-semester-card:last-child|vr-axis-event\.is-selected/);
 const rect=(top,height)=>({getBoundingClientRect:()=>({top,bottom:top+height,left:10,right:330,width:320,height})});
 const fit=vm.runInNewContext(tour.slice(tour.indexOf('function groupRect('),tour.indexOf('function placeDesktopTarget('))+';targetVisualBounds',{
   mobileShowcase:()=>({top:70,bottom:450}),tourScene:()=>'vacation-materials'
 });
 const node={...rect(100,730),closest:()=>true,querySelector:()=>rect(100,60),querySelectorAll:()=>[rect(160,125),rect(285,117),rect(402,100)]};
 assert.equal(fit(node,true).bottom,402,'o limite termina na última linha completa');
});

test('Pular a abertura nunca revela o fundo antes do painel e do menu',()=>{
 const block=html.match(/<script id="psico-opening">([\s\S]*?)<\/script>/)[1];
 for(const mode of ['pointerdown','keydown','reduced','slow','failed']){
  const listeners={},timers=new Map(),classes=new Set(['js-enabled']);
  let notify;
  const root={dataset:{pmNavReady:'false'},classList:{contains:k=>classes.has(k),remove:k=>classes.delete(k)}};
  const cover={hidden:true,isConnected:true,remove(){this.isConnected=false},
   querySelector:()=>({textContent:'PsicoTeca',replaceChildren(){}})};
  const document={documentElement:root,getElementById:()=>cover,createElement:()=>({style:{setProperty(){}}}),
   addEventListener:(type,fn)=>{listeners[type]=fn}};
  vm.runInNewContext(block,{document,window:{addEventListener:document.addEventListener},AbortController,
   MutationObserver:class{constructor(fn){notify=fn}observe(){}disconnect(){}},
   matchMedia:()=>({matches:mode==='reduced'}),
   setTimeout(fn,ms){timers.set(ms,fn);return ms},clearTimeout:id=>timers.delete(id)});
  if(mode==='failed'){
   listeners.DOMContentLoaded();
   assert.ok(!classes.has('js-enabled')&&!cover.isConnected,'modo de leitura disponível');
   continue;
  }
  if(mode==='slow')timers.get(3800)();
  else if(mode!=='reduced')listeners[mode]();
  assert.equal(root.dataset.psOpening,'skip');
  assert.ok(cover.isConnected&&!cover.hidden);
  assert.ok(!timers.has(560));
  classes.add('app-ready');notify();
  assert.ok(cover.isConnected,'o menu ainda está oculto');
  root.dataset.pmNavReady='true';notify();
  assert.equal(cover.isConnected,false);
  assert.equal(root.dataset.psOpening,'done');
  assert.equal(timers.size,0);
 }
});

test('Abertura aguarda a navegação e passa do nome ao desenho uma vez por documento',()=>{
 const block=html.match(/<script id="psico-opening">([\s\S]*?)<\/script>/)[1];
 assert.doesNotThrow(()=>new vm.Script(block));
 assert.ok(html.indexOf('id="psicoOpening"')<html.indexOf('<script src='));
 assert.equal(html.match(/id="psicoOpening"/g).length,1);
 assert.match(block,/document\.hidden\|\|minimal\|\|reduced\.matches/);
 assert.match(block,/guard=setTimeout\(close,/);
 assert.match(block,/cover\.remove\(\)/);
 assert.match(block,/\.slogan-lockup/);
 const hold=Number(block.match(/psOpening='ready'\},(\d+)\)/)?.[1]);
 const landing=Number(block.match(/name\.animate\(.*?duration:(\d+)/)?.[1]);
 assert.ok(hold>0&&hold+landing<=1000,'a marca cede lugar ao painel em até um segundo quando o layout já está pronto');
 const deferred=Array.from(html.matchAll(/<script [^>]*src="([^"?]+)[^"]*" defer>/g),m=>m[1]);
 assert.deepEqual(deferred.slice(0,2),['mobile-drawer.js','psicoteca-navigation.js']);
 const motion=read('psicoteca-motion.js');
 assert.match(motion,/root\.dataset\.psOpening==='cover'/);
 const ready=motion.slice(motion.indexOf('function requestStart()'),motion.indexOf('function navigationFallback()'));
 assert.match(ready,/scheduled=true;[\s\S]*cover\?\.dismiss\(\)[\s\S]*frame=requestAnimationFrame/);
 assert.equal(motion.match(/cover\?\.dismiss\(\)/g).length,1);
 assert.equal(motion.match(/\bfadeIn\(\);/g).length,1);
 const source=html.slice(html.indexOf('function renderHomeBrand(){'),html.indexOf('function renderHomeContent('));
 const root={dataset:{}};
 const render=vm.runInNewContext(source+';renderHomeBrand',{window:{},document:{documentElement:root}});
 for(const phase of ['cover','leaving','done']){
  root.dataset.psOpening=phase;
  assert.doesNotMatch(render(),/home-brand-pending|psicoOpening/);
 }
});

test('O atalho de sugestões mostra o mesmo texto no menu e no formulário',()=>{
 const label='Dê uma sugestão ou relate um erro';
 const buttons=Array.from(html.matchAll(/<button [^>]*data-report-open[^>]*>.*?<\/button>/g),m=>m[0]);
 assert.equal(buttons.length,2);
 for(const button of buttons){
  for(const part of ['<span>'+label+'</span>','aria-label="'+label+'"','title="'+label+'"'])assert.ok(button.includes(part));
 }
 assert.ok(html.includes('id="reportDialogTitle">'+label+'</h2>'));
 assert.doesNotMatch(read('psicoteca-navigation.js'),/Relatar erro/);
 assert.ok(read('settings-help.js').includes("button('data-report-open','"+label+"')"));
 assert.match(html,/\.mobile-report-button\{grid-column:1\/-1/);
});

test('Extras só busca seus arquivos ao abrir, compartilha downloads e permite nova tentativa',async()=>{
 assert.doesNotMatch(html,/<(?:link|script) [^>]*(?:href|src)="extras(?:-data|-native)?\.(?:css|js)/);
 const source=html.slice(html.indexOf('const extraAssets=new Map()'),html.indexOf('function render(){',html.indexOf('const extraAssets=new Map()')));
 const requests=[];
 let failed=false;
 const doc={createElement:()=>({remove(){},addEventListener(){}}),head:{append(node){
  const url=node.src||node.href;
  requests.push(url.split('?')[0]);
  queueMicrotask(()=>{
   if(url.startsWith('extras.js')&&!failed){failed=true;node.onerror()}else node.onload();
  });
 }}};
 const open=vm.runInNewContext(source+';openExtras',{document:doc,window:{}});
 const slot={isConnected:true,setAttribute(){},removeAttribute(){},replaceChildren(message){this.error=message}};
 await Promise.all([open(slot),open(slot)]);
 assert.match(slot.error,/Não foi possível/);
 assert.deepEqual(requests,['extras-native.css','extras-data.js','extras.js']);
 await open(slot);
 assert.deepEqual(requests,['extras-native.css','extras-data.js','extras.js','extras.js']);
});

test('Revisão oculta os participantes até a Comunicação voltar à frente',()=>{
 const classes=new Set();
 const main={classList:{contains:name=>classes.has(name),toggle(name,on){if(on)classes.add(name);else classes.delete(name)}}};
 const aside={setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}};
 const root={dataset:{pmRoute:'messages'},classList:{remove(){}}};
 const window={},document={documentElement:root,querySelector:()=>null,addEventListener(){},
  getElementById:id=>({main,profileSidebar:aside})[id]};
 const sync=html.slice(html.indexOf('/* Participantes: visibilidade'),html.indexOf('window.pmSyncParticipantsRoute=sync;')+'window.pmSyncParticipantsRoute=sync;'.length);
 vm.runInNewContext(sync+'})();',{document,window});
 const setActive=vm.runInNewContext(review.match(/function setActive\(active\)\{[\s\S]*?\n\}/)[0]+';setActive',{window,document,main:()=>main,nav:()=>null});
 const check=hidden=>{
  assert.equal(aside.inert,hidden);
  assert.equal(aside['aria-hidden'],String(hidden));
 };
 window.pmSyncParticipantsRoute();check(false);
 setActive(true);check(true);
 window.pmSyncParticipantsRoute();check(true);
 setActive(false);check(false);
 setActive(true);root.dataset.pmRoute='home';setActive(false);check(true);
 assert.match(html,/#profileSidebar\[aria-hidden="true"\]\{display:none!important\}/);
 assert.doesNotMatch(read('chat-mobile-refinement.css'),/\.app:has\(> \.main > \.dm-shell\)/);
});

test('Simulados por disciplina · 65 modelos autorais, IDs estáveis e correção sem pistas no enunciado',async()=>{
 const subjects='profissao processos direitos epistemologia historia sociocognitivas desenvolvimento meta grupos avaliacao social tcc familia'.split(' ');
 const seen=new Set(),ids=new Set(),requests=[];
 const context={window:{},AbortSignal,fetch:async url=>{
  requests.push(url);
  return {ok:true,json:async()=>JSON.parse(read(url.split('?')[0]))};
 }};
 vm.runInNewContext(read('simulados.js'),context);
 const api=context.window.PsicoSimulados;
 const db={subjects:Object.fromEntries(subjects.map(s=>[s,{}])),exams:[{id:'familia-1',subject:'familia'}]};
 api.install(db);api.install(db);
 assert.equal(db.exams.length,131);
 assert.equal(requests.length,0);
 for(const subject of subjects){
  const exams=db.exams.filter(e=>e.practice&&!e.archived&&e.subject===subject);
  assert.equal(exams.length,5,subject);
  assert.equal(new Set(exams.map(e=>e.title)).size,5);
  const bank=JSON.parse(read('simulados/conceitos/'+subject+'.json'));
  assert.equal(bank.length,5);
  await Promise.all([api.load(db,subject),api.load(db,subject)]);
  for(const e of exams){
   assert.ok(e.loaded,e.id);
   const block=bank[e.model-1];
   assert.equal(e.questions.length,8);
   assert.ok(e.source&&e.reflection.length===2&&e.reflection.every(t=>t.trim().length>10));
   for(const [i,q] of e.questions.entries()){
    const raw=block.items[i];
    assert.ok(raw.length===7&&raw.every(t=>typeof t==='string'&&t.trim()),q.id);
    assert.equal(new Set(q.options.map(o=>o.text.trim())).size,4);
    assert.equal(q.options[q.answer].text,raw[2]);
    assert.ok(!ids.has(q.id));ids.add(q.id);
    assert.ok(!seen.has(q.prompt),q.prompt);seen.add(q.prompt);
   }
   const store={answers:{},results:{},completed:{['sim:'+e.id]:true}};
   const card=api.card(e,store,String);
   assert.match(card,/data-status="new"/);
   assert.match(card,/<span class="sm-top">Simulado \d{2}<\/span>/);
   assert.doesNotMatch(card,/sm-art|<img/);
   const draft=store.answers[e.id]={_page:0};
   assert.equal(api.count(e,draft),0);
   assert.match(api.card(e,store,String),/data-status="active"/);
   for(const q of e.questions)draft[q.id]=String(q.answer);
   assert.equal(api.count(e,draft),8);
   assert.match(api.card(e,store,String),/data-status="active"/);
   const before=api.test(e,store,String);
   assert.equal((before.match(/type="radio"/g)||[]).length,4);
   assert.ok(!before.includes(e.questions[0].comment));
   store.results[e.id]={total:8,correct:8};
   assert.match(api.card(e,store,String),/data-status="done"/);
   const after=api.test(e,store,String);
   assert.equal((after.match(/data-correct="true"/g)||[]).length,8);
   assert.ok(after.includes(e.reflection[1]));
  }
 }
 assert.equal(seen.size,520);
 assert.equal(requests.length,13);
 assert.ok(requests.every(url=>url.startsWith('simulados/conceitos/')));
 for(const subject of subjects){
  const old=db.exams.filter(e=>e.archived&&e.subject===subject);
  assert.equal(old.length,5);
  assert.ok(old.every(e=>!e.loaded));
  await api.load(db,subject,true);
  const bank=JSON.parse(read('simulados/'+subject+'.json'));
  for(const e of old){
   assert.equal(e.id,'pratica-01-'+subject+'-'+e.model);
   assert.equal(e.title,bank[e.model-1].title);
   for(const [i,q] of e.questions.entries()){
    assert.equal(q.id,e.id+'-q'+(i+1));
    assert.ok(!ids.has(q.id));
    assert.equal(q.prompt,bank[e.model-1].items[i][1]);
    assert.equal(q.options[q.answer].text,bank[e.model-1].items[i][2]);
   }
  }
 }
});

test('Falha de rede nos simulados preserva os modelos e permite abrir de novo',async()=>{
 const context={window:{},AbortSignal,fetch:async()=>({ok:false})};
 vm.runInNewContext(read('simulados.js'),context);
 const api=context.window.PsicoSimulados,db={subjects:{meta:{}},exams:[]};
 api.install(db);await api.load(db,'meta');
 const e=db.exams[0];
 assert.match(api.test(e,{answers:{},results:{}},String),/data-sm-retry/);
 assert.ok(db.exams.every(x=>!x.loaded));
 context.fetch=async()=>({ok:true,json:async()=>JSON.parse(read('simulados/conceitos/meta.json'))});
 await api.load(db,'meta');
 assert.ok(db.exams.every(x=>x.archived?!x.loaded:x.loaded));
 assert.ok(!api.failures.has('meta'));
});

test('Um arquivo antigo indisponível não bloqueia as questões conceituais da disciplina',async()=>{
 const context={window:{},AbortSignal,fetch:async url=>({
  ok:url.startsWith('simulados/conceitos/'),
  json:async()=>JSON.parse(read(url.split('?')[0]))
 })};
 vm.runInNewContext(read('simulados.js'),context);
 const api=context.window.PsicoSimulados,db={subjects:{meta:{}},exams:[]};
 api.install(db);
 await Promise.all([api.load(db,'meta',true),api.load(db,'meta')]);
 const current=db.exams.find(e=>!e.archived),old=db.exams.find(e=>e.archived);
 const store={answers:{[old.id]:{_page:3}},results:{}};
 assert.match(api.test(old,store,String),/data-sm-retry/);
 assert.match(api.test(current,store,String),/type="radio"/);
 assert.match(api.card(current,store,String),/data-status="new"/);
 assert.equal(store.answers[old.id]._page,3);
});

test('As oito disciplinas do terceiro semestre abrem sem recursos de outros períodos',()=>{
 const win={addEventListener(){}};
 vm.runInNewContext(read('casos-conversa.js'),{window:win,document:{addEventListener(){}}});
 const semester='2027/1',current={page:'subject'};
 const DB=vm.runInNewContext('({'+html.slice(html.indexOf("'2027/1':{",html.indexOf('const SEMESTER_DB=')),html.indexOf('\n};',html.indexOf('const SEMESTER_DB=')))+'})')[semester];
 assert.equal(Object.keys(DB.subjects).length,8);
 assert.equal(DB.exams.length+DB.materials.length+Object.keys(DB.audio).length,0);
 const functions=html.slice(html.indexOf('function subjectScenesEmpty()'),html.indexOf('// Marcador local por perfil'))+
   html.slice(html.indexOf('function renderThirdSemester()'),html.indexOf('/* Atualização localizada de Materiais'));
 const render=vm.runInNewContext(functions+'\nrenderThirdSemester',{DB,current,window:win,semester,esc:String,subjectCover:()=>'',subjectGlyph:()=>'',overallProgress:()=>({n:0,pct:0})});
 for(const subject of Object.keys(DB.subjects)){
  current.subject=subject;
  assert.equal(DB.topics[subject].length,0);
  for(const area of ['cases','docs','tests','guided','podcasts','flash','topics','scene']){
   current.subjectArea=area;
   const result=render();
   assert.match(result,/Ainda não há/,subject+' '+area);
   assert.match(result,/data-action="subjectArea:home"/);
   assert.doesNotMatch(result,/data-ptc-start|data-ps-scene|subjectCreateExam|data-exam=|data-active-mode/);
  }
 }
 const shelf=win.PSICO_CONVERSAS.shelf;
 for(const [key,id] of Object.entries({familia:'recado',tcc:'seminario',grupos:'roda',avaliacao:'resultado',social:'reuniao',direitos:'reuniao',sociocognitivas:'seminario'})){
  assert.ok(shelf(key).includes('data-ptc-start="'+id+'"'),key);
 }
});

test('Leitura do dia reúne arquivo e capítulo por turma sem expor o caminho do material',async()=>{
 const date='2027-03-01',opened=[],rows=[
  {id:'1',material_id:'a',material_kind:'text',title:'Grécia',author:'Jefferson Silva Krug',subject_name:'História da Psicologia'},
  {id:'2',material_id:'b',material_kind:'article',title:'Grécia 2 <img src=x>',subject_name:'História da Psicologia',class_group:'357',reading_label:'p. 2–4'},
  {id:'3',book_id:'livro',title:'Psicologia',chapter:'Capítulo 3'},
  {id:'4',material_id:'a',material_kind:'extra',title:'Grécia para a turma',class_group:'347'}
 ];
 const docs=['a','b'].map(id=>({material_id:id,resource_key:'chave-'+id,storage_path:'materials/'+id+'.pdf',file_subject:'2026/1::historia'}));
 const db={from:()=>db,select:()=>db,eq:(key,value)=>{assert.equal(key,'reading_date');assert.equal(value,date);return db},order:()=>db,limit:async()=>({data:rows})};
 let hidden=false,verified=true;
 const w={addEventListener(){},uentzoulAIAuth:{client:()=>db},PSICO_ACADEMIC_ACCESS:{verified:()=>verified},
  uentzoulLibraryManager:{ready:()=>true,previewItems:()=>docs,openMaterial:key=>opened.push(key)},
  PSICO_MATERIAL_EDITOR:{placementsReady:()=>true,placementFor:()=>({is_hidden:hidden})}};
 const document={querySelector:()=>null,addEventListener(){}};
 vm.runInNewContext(read('daily-readings.js'),{window:w,document,setInterval(){},console});
 const api=w.PSICO_DAILY_READINGS;
 api.items(date,'357');await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(Array.from(api.items(date,'357'),r=>r.key),['scheduled-1','scheduled-2','scheduled-3']);
 assert.deepEqual(Array.from(api.items(date,'347'),r=>r.key),['scheduled-3','scheduled-4']);
 assert.equal(api.item('scheduled-2',date,'347'),null);
 const reading=api.item('scheduled-2',date,'357'),row=api.fileRow(reading);
 assert.match(row,/Artigo · História da Psicologia/);assert.match(row,/p\. 2–4/);assert.match(row,/Abrir PDF/);
 assert.doesNotMatch(row,/<img|materials\/|chave-b|data-action="page:books"/);
 assert.equal(api.item('scheduled-3',date,'357').chapter,'Capítulo 3');
 const open=html.match(/function openHomeReading\(key,source=null\)\{[\s\S]*?\n\}/)[0];
 const context={window:w,document,homeLocalDate:()=>date,current:{page:'home'},selectedClassGroup:'357',HOME_READING_CHAPTERS:{},setHomeReadingPopover(){},toast(){},go(){assert.fail('O arquivo não deve abrir a estante')}};
 vm.runInNewContext(open+';openHomeReading("scheduled-2")',context);
 assert.deepEqual(opened,['chave-b']);
 hidden=true;assert.match(api.fileRow(reading),/Arquivo indisponível/);
 await api.openFile(reading,null,()=>{});hidden=false;
 docs[1].publish_at='2099-10-10';await api.openFile(reading,null,()=>{});
 docs[1].publish_at=null;verified=false;await api.openFile(reading,null,()=>{});
 assert.deepEqual(opened,['chave-b']);assert.doesNotMatch(api.fileRow(reading),/chave-b|materials\//);
 assert.equal(api.sample('2026-12-22'),null);
});

test('Leitura do dia abre somente a versão autorizada do arquivo em uma aba com link temporário',async()=>{
 const source=read('library-manager.js').match(/async function openMaterial\(key\)\{[\s\S]*?\n\}/)[0];
 let verified=false,owner='A',prompts=0,changed=false;const paths=[],targets=[];
 const db={storage:{from:()=>({createSignedUrl:async (path,seconds)=>{
  paths.push([path,seconds]);if(changed)owner='B';return {data:{signedUrl:'https://site.test/temporario'}};
 }})}};
 const w={PSICO_ACADEMIC_ACCESS:{verified:()=>verified},PSICO_SHOW_ACADEMIC_GATE:()=>prompts++,open:()=>({document:{body:{}},location:{replace:url=>targets.push(url)},close(){}})};
 const ctx={window:w,BUCKET:'arquivos',api:()=>({record:k=>k==='certo'?{storage_path:'materials/t.pdf'}:null}),auth:()=>({client:()=>db,user:()=>({id:owner})}),alert(){}};
 vm.runInNewContext(source,ctx);
 await ctx.openMaterial('certo');assert.equal(prompts,1);assert.equal(paths.length,0);
 verified=true;await ctx.openMaterial('ausente');assert.equal(paths.length,0);
 await ctx.openMaterial('certo');assert.deepEqual(paths,[['materials/t.pdf',300]]);assert.deepEqual(targets,['https://site.test/temporario']);
 changed=true;await ctx.openMaterial('certo');assert.equal(targets.length,1);
});

test('Meu Espaço reúne só arquivos visíveis e ordena por abertura ou alteração',()=>{
 const source=read('workspace-hub.js');
 const {fileIndex,filtered,token}=vm.runInNewContext(source.slice(source.indexOf('const apps='),source.indexOf('function shortDate('))+';({fileIndex,filtered,token})');
 const files=fileIndex([
  {kind:'doc',id:'d',title:'Avaliação',updated:40,html:'<p>privado</p>'},
  {kind:'doc',id:'blank',title:'Documento sem título',html:'<p><br></p>'},
  {kind:'deck',id:'temp',title:'Em edição',_draft:true},
  {kind:'deck',id:'copy',title:'Original local',sharedSource:'s'},
  {kind:'deck',id:'offline',title:'Disponível',sharedSource:'missing',updated:25}
 ],[{id:'s',kind:'deck',title:'Slides',updated_at:new Date(50).toISOString()}],
 [{id:'m',title:'Apego',nodes:[],edges:[],updated:30}],
 [{id:'vazio',pages:[]},{id:'n',name:'Grupos',pages:[{}]}],'2027/1',new Map([[token('notebook','n','2027/1'),60]]));
 const ids=(term='',only=false,order='date')=>Array.from(filtered(files,new Set([token('mind','m')]),only,term,order),f=>f.id);
 assert.deepEqual(ids(),['n','s','d','m','offline']);
 assert.deepEqual(ids('avaliacao'),['d']);
 assert.deepEqual(ids('',true),['m']);
 assert.deepEqual(ids('PsicoSlides',false,'name'),['offline','s']);
 assert.doesNotMatch(JSON.stringify(files),/privado/);
 assert.notEqual(token('notebook','n','2026/2'),token('notebook','n','2027/1'));
 assert.notEqual(token('doc','m'),token('mind','m'));
});

test('Recentes e Favoritos guardam referências por conta, sem gravar títulos nem conteúdo',()=>{
 const source=read('workspace-hub.js'),db=new Map();
 const api=vm.runInNewContext(source.slice(source.indexOf('const apps='),source.indexOf('function fileIndex('))+';({remember,preferences,savePreferences,token})',{localStorage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}});
 const first=api.preferences('a'),key=api.token('doc','doc1');
 first.stars.add(key);
 assert.ok(api.savePreferences('a',first));
 api.remember('a','doc','doc1');
 assert.ok(api.preferences('a').stars.has(key));
 assert.ok(api.preferences('a').seen.has(key));
 assert.equal(api.preferences('b').stars.size,0);
 assert.equal(api.preferences('b').seen.size,0);
 api.remember(null,'doc','doc1');
 assert.equal(db.size,1);
 assert.match(source,/select\('id,kind,title,updated_at'\)/);
 assert.match(source,/ticket===revision&&valid\(\)/);
 assert.match(source,/link\.querySelector\('b'\)\.textContent=f\.title/);
 assert.match(read('meu-espaco.html'),/target\?\.uid!==owner\|\|account\(\)!==owner/);
 assert.match(read('mapa-mental.html'),/owner===account\(\)&&request\?\.uid===owner/);
 assert.match(read('caderno.js'),/target\?\.uid!==userId\|\|target\.sem!==SEMESTER/);
});
