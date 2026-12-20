(() => {
'use strict';
const api=window.PsicoArticleSearch;
const paths={
 search:'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 arrow:'M5 12h14m-6-6 6 6-6 6',out:'M5 19 19 5M6 5h13v13',save:'M6 3h12v18l-6-4-6 4z',
 close:'M6 6l12 12M6 18 18 6',filter:'M3 7h5m4 0h9M3 17h10m4 0h4M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m5 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 copy:'M9 8h11v13H9zM5 16H4V3h11v1',back:'M20 12H4m6 6-6-6 6-6',check:'m4 12 5 5 11-11',
 info:'M12 11v5m0-9v.3M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0'
};
const icon=k=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const id=()=>window.uentzoulAIAuth?.user?.()?.id||'';
const names=Object.keys(api.sources);
// Páginas gravadas em dourado, com o mesmo arco da Biblioteca.
function engraving(){
 let pages='';
 for(let i=0;i<12;i++){
  const y=37+i*2.2;
  pages+='<path d="M140 83 Q107 '+(y-24+i*.75)+' 46 '+y+' L30 '+(77+i*1.6)+' Q94 '+(59+i*2)+' 140 98"/>';
 }
 return '<svg class="ar-engraving" viewBox="0 0 280 124" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M8 94h54m156 0h54M87 25a63 63 0 0 1 106 0" stroke-dasharray="1 4"/><path d="M140 5q1 16 12 17-11 1-12 17-1-16-12-17 11-1 12-17" fill="currentColor"/><g id="ar-leaves">'+pages+'<path d="M140 105Q90 83 20 101l18-55" stroke-width="2.6"/></g><use href="#ar-leaves" transform="translate(280 0) scale(-1 1)"/></svg>';
}
const key=a=>a.doi||Object.entries(a.ids)[0].join(':');
let root,owner,ctrl,plan,query='',rows=[],pager=null,page=null,saved=[],cache=null,showSaved=false,busy=false,previous=null;
const $=s=>root.querySelector(s);
const storageKey=()=>'psico-artigos-v1-'+owner;
function bookmarks(){
 try{const a=JSON.parse(localStorage.getItem(storageKey())||'[]');return Array.isArray(a)?a.filter(x=>x?.ids&&x.title&&Object.keys(api.links(x)).length).slice(0,100):[]}catch{return []}
}
function feedback(s){
 const el=$('.ar-feedback');el.textContent=s;clearTimeout(el.timer);el.timer=setTimeout(()=>el.textContent='',3600);
}
function settings(){
 return '<div class="ar-options" hidden><label>Fonte<select name="source"><option value="">Todas as bases</option>'+names.map(k=>'<option value="'+k+'">'+api.sources[k]+'</option>').join('')+'</select></label><label>Desde o ano<input name="year" type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="Qualquer ano" autocomplete="off" aria-describedby="ar-year-error"></label><label class="ar-toggle"><input type="checkbox" name="open"> Acesso aberto</label><label class="ar-toggle"><input type="checkbox" name="newest"> Mais recentes primeiro</label><button type="button" data-ar="reset">Limpar filtros</button><span id="ar-year-error" role="status" hidden></span></div>';
}
function mount(main){
 const draft=root?.isConnected&&!owner&&id()?$('[name=q]').value:'';
 if(!api){main.innerHTML='<p>Busca indisponível. Recarregue a página.</p>';return}
 if(root&&owner===id()){if(!root.isConnected){main.replaceChildren(root);fit($('[name=q]'))}return}
 ctrl?.abort();busy=false;owner=id();saved=bookmarks();query='';plan=null;rows=[];showSaved=false;cache=null;previous=null;page=null;pager=null;
 root=document.createElement('section');root.id='artigos';root.setAttribute('aria-labelledby','ar-title');
 root.innerHTML=`
  <header class="ar-bar"><button type="button" class="ar-home" data-page="books">${icon('back')} Biblioteca</button><button data-ar="sources">${icon('info')} Fontes</button><button data-ar="saved">${icon('save')} Salvos <b>${saved.length}</b></button></header>
  <section class="ar-hero">${engraving()}
    <div class="ar-intro"><h1 id="ar-title">Artigos <em>científicos</em></h1><p>Digite uma pergunta ou um tema.</p></div>
    <form class="ar-form" role="search">
     <div class="ar-box">${icon('search')}<textarea rows="1" enterkeyhint="search" name="q" maxlength="360" autocomplete="off" required minlength="2" aria-label="Tema ou pergunta de pesquisa" placeholder="O que você quer pesquisar?"></textarea><button type="submit" aria-label="Pesquisar artigos"><span>Pesquisar</span>${icon('arrow')}</button></div>
     <div class="ar-tools"><button type="button" data-ar="filters" aria-expanded="false">${icon('filter')} <span>Filtros</span></button>
      <div class="ar-trust"><span>SciELO</span><span>PubMed</span><span>DOAJ</span></div>
     </div>
     ${settings()}
    </form>

  </section>
  <div class="ar-feedback" role="status"></div>
  <div class="ar-state" role="status" aria-live="polite"></div>
  <div class="ar-results"></div>
  <dialog aria-labelledby="ar-dialog-title"></dialog>
 `;
 main.replaceChildren(root);
 if(draft)$('[name=q]').value=draft;
 root.addEventListener('click',onClick);
 $('form').addEventListener('submit',e=>{e.preventDefault();run()});
 $('.ar-options').addEventListener('change',filtersChanged);
 const year=$('[name=year]');
 year.addEventListener('input',()=>validateYear(false));
 year.addEventListener('invalid',e=>{e.preventDefault();expandFilters(true);validateYear(true);year.focus()});
 const box=$('[name=q]');
 box.addEventListener('input',()=>{box.setCustomValidity('');fit(box)});
 box.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();box.form.requestSubmit()}
 });
 fit(box);
 $('dialog').addEventListener('click',e=>{if(e.target===$('dialog'))$('dialog').close()});
}
function fit(box){
 box.style.height='auto';box.style.height=Math.min(146,box.scrollHeight)+'px';
}
window.addEventListener('resize',()=>{if(root?.isConnected)fit($('[name=q]'))});
function expandFilters(open){
 $('.ar-options').hidden=!open;
 $('[data-ar=filters]').setAttribute('aria-expanded',String(open));
}
function validateYear(report){
 const field=$('[name=year]'),value=field.value,limit=new Date().getFullYear();
 const message=!value||(/^[1-9][0-9]{3}$/.test(value)&&Number(value)<=limit)?'':'Digite um ano com quatro algarismos até '+limit+'.';
 field.setCustomValidity(message);
 const hint=$('#ar-year-error');
 hint.hidden=!message||(!report&&value.length<4);hint.textContent=hint.hidden?'':message;
 return !message;
}
function filtersChanged(event){
 if(!validateYear(true))return;

 const source=$('select[name=source]').value;
 $('.ar-trust').innerHTML=(source?[source]:names).map(k=>'<span>'+api.sources[k]+'</span>').join('');
 const n=Array.from($('.ar-options').querySelectorAll('select,input')).filter(el=>el.type==='checkbox'?el.checked:el.value).length;
 $('[data-ar=filters] span').textContent='Filtros'+(n?' · '+n:'');
 if(event&&plan&&!showSaved&&$('[name=q]').value.trim()===query)run('filter');
}
function info(){
 modal('Como funciona a busca',`<p>Você pesquisa em três coleções. Os títulos e resumos vêm dos registros originais e podem estar em outro idioma.</p>
 <h3>SciELO</h3><p>Artigos com DOI 10.1590 registrados pela SciELO no Crossref e com endereço da coleção. A busca usa títulos em português e cobre parte da rede SciELO.</p>
 <h3>PubMed</h3><p>Registros com identificador do PubMed, consultados pelo Europe PMC. Alguns periódicos exigem assinatura.</p>
 <h3>DOAJ</h3><p>Artigos de revistas de acesso aberto do Directory of Open Access Journals. A consulta considera o título, o resumo e as palavras-chave.</p>
 <p>A busca combina termos em português e inglês. Em contas conectadas, cada nova interpretação usa uma consulta da cota diária. <a href="privacidade.html" target="_blank" rel="noopener noreferrer">Privacidade da busca</a></p>
 <p>Os descritores são enviados às bases selecionadas. Evite dados pessoais ou de pacientes. Confira o método, a data e as limitações de cada estudo antes de citá-lo.</p>
 <p>Em cada página, artigos de psicologia e psiquiatria sobre o tema aparecem primeiro. A busca considera o periódico, os assuntos informados pela base, o título e o resumo. A opção “Mais recentes primeiro” ordena por ano dentro de cada grupo. A lista de salvos fica neste navegador.</p>`);
}
function modal(title,body){
 const d=$('dialog');
 d.innerHTML='<div class="ar-detail"><button data-ar="close" aria-label="Fechar">'+icon('close')+'</button><h2 id="ar-dialog-title">'+esc(title)+'</h2>'+body+'</div>';
 d.showModal();d.scrollTop=0;
}
function labels(a){
 return '<div class="ar-meta">'+Object.keys(a.ids).filter(k=>names.includes(k)).map(k=>'<b>'+api.sources[k]+'</b>').join('')+(a.year?'<span>'+esc(a.year)+'</span>':'')+(a.open?'<span class="ar-free">Acesso aberto</span>':'')+'</div>';
}
function detail(a){
 const links=Object.entries(api.links(a));
 modal(a.title,labels(a)+'<p>'+esc([a.journal,a.authors].filter(Boolean).join(' · '))+'</p><h3>Resumo da fonte</h3><p>'+esc(a.abstract||'O registro não traz resumo. Consulte o artigo na fonte.')+'</p>'+(a.doi?'<p>DOI '+esc(a.doi)+'</p>':'')+'<div class="ar-links">'+links.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+icon('out')+'</a>').join('')+'<button data-ar="copy">'+icon('copy')+' Copiar link</button></div>');
}
function saveButton(a){
 const active=saved.some(x=>key(x)===key(a));
 return '<button data-ar="bookmark" aria-pressed="'+active+'" aria-label="'+(active?'Remover dos salvos':'Salvar artigo')+'">'+icon('save')+'</button>';
}
const visible=()=>showSaved?saved:rows;
function pagination(){
 if(showSaved||!page||(!page.index&&!page.hasNext))return '';
 const button=(direction,label,disabled)=>'<button data-ar="'+direction+'" '+(busy||disabled?'disabled':'')+'>'+label+'</button>';
 return '<nav class="ar-pages" aria-label="Páginas de artigos">'+
  button('prev',icon('back')+' Anterior',!page.index)+
  '<span aria-current="page">Página '+(page.index+1)+'</span>'+
  button('next','Próxima '+icon('arrow'),!page.hasNext)+'</nav>';
}
function counts(){
 if(!page)return '';
 const {totals}=page;
 const values=['pubmed','doaj'].filter(k=>Number.isFinite(totals[k])).map(k=>
  api.sources[k]+' <b>'+totals[k].toLocaleString('pt-BR')+'</b>');
 if(totals.scielo!=null)values.push('SciELO · cobertura parcial');
 if(!values.length)return '';
 return '<details class="ar-counts"><summary>'+values.map(v=>'<span>'+v+'</span>').join(' ')+'</summary>'+
  '<p>As bases contam os registros antes da remoção de duplicatas e dos filtros locais. Um artigo pode aparecer em mais de uma base.'+
  (totals.doaj>api.doajLimit?' O DOAJ permite consultar os primeiros 1.000 registros por busca.':'')+
  (totals.scielo!=null?' O Crossref também retorna itens de fora da SciELO, por isso omitimos esse total.':'')+'</p></details>';
}
function draw(){

 root.classList.toggle('ar-compact',!!plan||showSaved||busy);
 $('[data-ar=saved] b').textContent=saved.length;
 $('[data-ar=saved]').setAttribute('aria-pressed',String(showSaved));
 const state=$('.ar-state'),list=$('.ar-results');
 const failed=page?.failed||[];
 const problems=!busy&&failed.length?'<p>Sem resposta de '+failed.map(k=>api.sources[k]).join(', ')+'. <button data-ar="retry">Tentar novamente</button></p>':'';
 if(showSaved)state.innerHTML='<button data-ar="saved">'+icon('back')+' Voltar à busca</button><h2>Artigos salvos</h2><p>Disponíveis neste navegador.'+(!saved.length?' Use o marcador ao lado de um título para salvá-lo.':'')+'</p>';
 else if(plan||busy){
  const title=busy?'Pesquisando…':rows.length?rows.length+(rows.length===1?' artigo nesta página':' artigos nesta página'):
   failed.length&&!page.hasNext?'Busca incompleta':page.hasNext?'Nenhum artigo novo neste lote':page.index?'Fim dos resultados':'Nenhum resultado nesta seleção';
  state.innerHTML='<div class="ar-heading"><h2 tabindex="-1">'+title+'</h2><button data-ar="clear">'+(busy?'Cancelar':icon('back')+' Voltar à busca')+'</button></div>'+
   counts()+problems+
   (busy?'<div class="ar-progress"></div><p>Consultando as bases…</p>':!rows.length&&!failed.length&&!page.hasNext&&!page.index?'<p>Tente menos termos ou amplie o período da busca.</p>':'')+
   pagination();
 }else state.innerHTML='';
 list.innerHTML=visible().map((a,i)=>{
  const url=Object.values(api.links(a))[0];
  return `<article class="ar-paper" data-i="${i}">${saveButton(a)}${labels(a)}
   <h3><button data-ar="preview">${esc(a.title)}</button></h3>
   <div class="ar-byline">${esc([a.journal,a.authors].filter(Boolean).join(' · '))}</div>
   <p>${esc(a.abstract?a.abstract.slice(0,450)+(a.abstract.length>450?'…':''):'Sem resumo neste registro. Consulte a publicação original.')}</p>
   <footer><button data-ar="preview">Ver detalhes ${icon('arrow')}</button><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">Abrir na fonte ${icon('out')}</a></footer>
  </article>`;
 }).join('')+(rows.length?pagination():'');
}
function deadline(signal,ms,fn){
 const t=new AbortController(),stop=()=>t.abort(),timer=setTimeout(stop,ms);
 signal.addEventListener('abort',stop,{once:true});
 return fn(t.signal).finally(()=>{clearTimeout(timer);signal.removeEventListener('abort',stop)});
}
async function run(mode='new'){
 const form=$('form'),q=form.elements.q.value.trim(),ai=!!id();
 if(!validateYear(true)){expandFilters(true);form.reportValidity();return}
 if(mode==='new'&&(q.length<2||!api.local(q).pt.length)){
  form.elements.q.setCustomValidity('Digite um tema ou uma pergunta.');form.reportValidity();return;
 }
 ctrl?.abort();ctrl=new AbortController();
 const {signal}=ctrl;showSaved=false;busy=true;
 if(mode==='new'||mode==='filter'){
  const prior=mode==='filter'?plan:null;
  query=q;rows=[];plan=null;page=null;pager=null;
  if(mode==='new'){previous=null;window.uentzoulNavigationSync?.()}
  draw();
  let words=prior|| (cache?.query===q&&cache.ai===ai?cache.words:null);
  if(!words&&ai){
   try{words=await deadline(signal,13000,s=>api.interpret(q,s))}
   catch{if(signal.aborted)return}
  }
  if(signal.aborted)return;
  words||=api.local(q);
  if(!prior&&(!ai||words.ai))cache={query:q,ai,words};
  if(!validateYear(true)){busy=false;draw();expandFilters(true);return}
  const f={year:Number(form.elements.year.value),open:form.elements.open.checked,newest:form.elements.newest.checked};
  const selected=form.elements.source.value?[form.elements.source.value]:names;
  plan={...words,f,selected};
  pager=api.createPager(plan,async(k,p,f,cursor,parent)=>{
   const result=await deadline(parent,20000,s=>api.search(k,p,f,cursor,s));
   const status=$('.ar-progress + p');
   if(!parent.aborted&&status&&!showSaved&&p.selected.length>1){
    const ready=[...new Set([...(status.dataset.ready||'').split(', '),api.sources[k]].filter(Boolean))].join(', ');
    status.dataset.ready=ready;status.textContent='Consultando as bases… '+ready+(ready.includes(',')?' já responderam.':' já respondeu.');
   }
   return result;
  });
 }
 const moving=mode==='next'||mode==='prev';
 const index=(page?.index||0)+(mode==='next'?1:mode==='prev'?-1:0);
 draw();
 if(moving)$('.ar-state').scrollIntoView({block:'start',behavior:'instant'});
 const result=await pager.load(index,signal,mode==='retry');
 if(signal.aborted)return;
 page=result;rows=page.articles;
 busy=false;draw();
 if(moving&&!showSaved){
  $('.ar-heading h2').focus({preventScroll:true});
  $('.ar-state').scrollIntoView({block:'start',behavior:'instant'});
 }
}
function onClick(e){
 const btn=e.target.closest('[data-ar]');if(!btn)return;
 const action=btn.dataset.ar,input=$('[name=q]'),a=visible()[Number(btn.closest('[data-i]')?.dataset.i)];
 if(action==='sources')info();
 if(action==='close')$('dialog').close();
 if(action==='filters'){
  if(!$('.ar-options').hidden&&!validateYear(true)){$('[name=year]').focus();return}
  expandFilters($('.ar-options').hidden);
 }
 if(action==='reset'){clearFilters();if(plan&&!showSaved&&input.value.trim()===query)run('filter')}
 if(action==='clear'){
  if(history.state?.screen?.articleView==='results'&&history.state?.screen?.page==='artigos'&&history.length>1)history.back();
  else resetSearch();
 }
 if(!busy&&['retry','prev','next'].includes(action))run(action);
 if(action==='preview')detail(a);
 if(action==='copy'){
  const url=$('dialog a').href;
  Promise.resolve().then(()=>navigator.clipboard.writeText(url)).then(()=>btn.textContent='Link copiado').catch(()=>btn.textContent=url);
 }
 if(action==='saved'){showSaved=!showSaved;draw();root.scrollIntoView({block:'start'})}
 if(action==='bookmark'){
  const i=saved.findIndex(x=>key(x)===key(a)),previous=saved.slice();
  if(i>=0)saved.splice(i,1);
  else if(saved.length<100)saved.unshift(a);
  else return feedback('Você já salvou 100 artigos. Remova um para adicionar outro.');
  try{localStorage.setItem(storageKey(),JSON.stringify(saved))}
  catch{saved=previous;feedback('Não foi possível salvar neste navegador.');return}
  if(showSaved)draw();else{btn.outerHTML=saveButton(a);$('[data-ar=saved] b').textContent=saved.length}
  feedback(i>=0?'Artigo removido dos salvos.':'Artigo salvo neste navegador.');
 }
}
function clearFilters(){
 $('.ar-options').querySelectorAll('input,select').forEach(el=>{
  if(el.tagName==='SELECT')el.selectedIndex=0;
  else if(el.type==='checkbox')el.checked=false;
  else el.value='';
 });
 filtersChanged();
}
function resetSearch(){
 if(plan&&!busy)previous={plan,query,rows,page,pager};
 ctrl?.abort();busy=false;plan=null;rows=[];page=null;pager=null;query='';showSaved=false;
 const input=$('[name=q]');input.value='';input.setCustomValidity('');
 clearFilters();expandFilters(false);draw();fit(input);
 if(root.isConnected)window.scrollTo({top:0,behavior:'instant'});
}
function restore(view){
 if(!root||owner!==id())return;
 if(view!=='results'){resetSearch();return}
 if(!plan&&previous){
  ({plan,query,rows,page,pager}=previous);
  const f=$('form').elements;
  f.q.value=query;f.year.value=plan.f.year||'';f.source.value=plan.selected.length===1?plan.selected[0]:'';
  f.open.checked=plan.f.open;f.newest.checked=plan.f.newest;
  filtersChanged();fit(f.q);
 }
 showSaved=false;draw();
}
window.PsicoArticles={mount,restore,view:()=>plan||busy?'results':'start'};
window.addEventListener('uentzoul:auth',()=>{if(root?.isConnected&&owner!==id())mount(root.parentElement)});
if(document.getElementById('artigosPendente'))mount(document.getElementById('main'));
})();
