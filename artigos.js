(() => {
'use strict';
const api=window.PsicoArticleSearch;
const paths={
 search:'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 arrow:'M5 12h14m-6-6 6 6-6 6',out:'M5 19 19 5M6 5h13v13',save:'M6 3h12v18l-6-4-6 4z',
 close:'M6 6l12 12M6 18 18 6',filter:'M3 7h5m4 0h9M3 17h10m4 0h4M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m5 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 star:'M10 4c.7 6 2 7.3 8 8-6 .7-7.3 2-8 8-.7-6-2-7.3-8-8 6-.7 7.3-2 8-8ZM19 2v6m-3-3h6',
 copy:'M9 8h11v13H9zM5 16H4V3h11v1',back:'M20 12H4m6 6-6-6 6-6',check:'m4 12 5 5 11-11',
 info:'M12 11v5m0-9v.3M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0'
};
const icon=k=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const id=()=>window.uentzoulAIAuth?.user?.()?.id||'';
const names=Object.keys(api.sources);
const examples=[
 ['Sono e memória','Como o sono influencia a memória?'],
 ['Saúde mental','Ansiedade em estudantes universitários'],
 ['Psicologia social','Redes sociais e autoestima em adolescentes']
];
function engraving(){
 let lines='',stars='';
 for(let i=0;i<44;i++){
  const f=i/43;
  lines+='<path d="M-10 '+(203-59*f)+' C118 '+(172+138*f)+' 115 '+(19-53*f)+' 233 '+(91+68*f)+' S375 '+(252-296*f)+' 542 '+(62+57*f)+'"/>';
 }
 for(let i=1;i<70;i++)stars+='<circle cx="'+(i*187%501)+'" cy="'+(i*i*133%192)+'" r="'+(i%8===0?1.5:.75)+'" opacity="'+(.2+i%6*.11)+'"/>';
 return '<svg class="ar-engraving" viewBox="0 0 506 234" aria-hidden="true"><defs><linearGradient id="ar-ink"><stop stop-color="#6498ef" stop-opacity="0"/><stop offset=".29" stop-color="#a5adef"/><stop offset=".6" stop-color="#8de1de"/><stop offset="1" stop-color="#44cbcc" stop-opacity=".34"/></linearGradient></defs><g fill="#ccfffb">'+stars+'</g><g fill="none" stroke="#daf7f6" stroke-width=".6" opacity=".32"><circle cx="291" cy="125" r="100"/><circle cx="291" cy="125" r="78" stroke-dasharray="1 5"/><ellipse cx="291" cy="125" rx="174" ry="54" transform="rotate(-27 291 125)"/></g><g class="ar-tide" fill="none" stroke="url(#ar-ink)" stroke-width=".87">'+lines+'</g><g fill="#ffdfb1"><circle cx="213" cy="62" r="4"/><circle cx="420" cy="40" r="3"/><path d="M350 35q0 12 11 12-11 0-11 12 0-12-11-12 11 0 11-12"/></g></svg>';
}
function motif(i){
 let drawing='';
 for(let k=0;k<22;k++){
  const a=k*2.3;
  if(!i)drawing+='<path d="M0 '+(56+a)+' Q56 '+(-30+a)+' 106 '+(46+a*.3)+' T240 '+(2+a)+'"/>';
  if(i===1)drawing+='<ellipse transform="rotate('+k*7+' 126 59)" cx="126" cy="59" rx="74" ry="'+(14+k*.52)+'"/>';
  if(i===2)drawing+='<circle cx="'+(83+a*1.5)+'" cy="54" r="'+(23+k*.82)+'"/>';
 }
 return '<svg class="ar-motif" viewBox="0 0 224 110" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.15">'+drawing+'</g></svg>';
}
const key=a=>a.doi||Object.entries(a.ids)[0].join(':');
let root,owner,ctrl,plan,query='',rows=[],next={},failed=[],saved=[],cache=null,showSaved=false,busy=false,note='';
const $=s=>root.querySelector(s);
const storageKey=()=>'psico-artigos-v1-'+owner;
function bookmarks(){
 try{const a=JSON.parse(localStorage.getItem(storageKey())||'[]');return Array.isArray(a)?a.filter(x=>x?.ids&&x.title&&Object.keys(api.links(x)).length).slice(0,100):[]}catch{return []}
}
function feedback(s){
 const el=$('.ar-feedback');el.textContent=s;clearTimeout(el.timer);el.timer=setTimeout(()=>el.textContent='',3600);
}
function settings(){
 const now=new Date().getFullYear();
 return '<div class="ar-options" hidden><label>Fonte<select name="source"><option value="">Todas as bases</option>'+names.map(k=>'<option value="'+k+'">'+api.sources[k]+'</option>').join('')+'</select></label><label>Período<select name="year"><option value="">Qualquer ano</option>'+[now,now-2,now-4,now-9].map(y=>'<option value="'+y+'">Desde '+y+'</option>').join('')+'</select></label><label class="ar-toggle"><input type="checkbox" name="open"> Acesso aberto</label><label class="ar-toggle"><input type="checkbox" name="newest"> Mais recentes primeiro</label><button type="button" data-ar="reset">Limpar filtros</button></div>';
}
function mount(main){
 const draft=root?.isConnected&&!owner&&id()?$('[name=q]').value:'';
 if(!api){main.innerHTML='<p>Busca indisponível. Recarregue a página.</p>';return}
 if(root&&owner===id()){if(!root.isConnected){main.replaceChildren(root);fit($('[name=q]'))}return}
 ctrl?.abort();busy=false;owner=id();saved=bookmarks();query='';plan=null;rows=[];showSaved=false;cache=null;
 root=document.createElement('section');root.id='artigos';root.setAttribute('aria-labelledby','ar-title');
 root.innerHTML=`
  <header class="ar-bar"><span>Pesquisa científica</span><button data-ar="sources">${icon('info')} Fontes</button><button data-ar="saved">${icon('save')} Salvos <b>${saved.length}</b></button></header>
  <section class="ar-hero">${engraving()}
    <div class="ar-intro"><h1 id="ar-title">Artigos <em>científicos</em></h1><p>Qual é a sua pergunta de pesquisa?</p></div>
    <form class="ar-form" role="search">
     <div class="ar-box">${icon('search')}<textarea rows="1" enterkeyhint="search" name="q" maxlength="360" autocomplete="off" required minlength="2" aria-label="Tema ou pergunta de pesquisa" placeholder="Ex.: Sono e memória"></textarea><button type="submit" aria-label="Pesquisar artigos"><span>Pesquisar</span>${icon('arrow')}</button></div>
     <div class="ar-tools"><button type="button" data-ar="filters" aria-expanded="false">${icon('filter')} <span>Filtros</span></button>
      <button type="button" data-ar="ai" aria-pressed="${!!owner}">${icon('star')} <span>${owner?'Busca com IA':'Ativar IA'}</span><i></i></button>
     </div>
     ${settings()}
    </form>
    <div class="ar-trust"><span>SciELO</span><span>PubMed</span><span>DOAJ</span></div>
    ${owner?'<p class="ar-privacy">A IA Tzoul usa uma solicitação por nova pergunta. Evite dados pessoais.</p>':''}
  </section>
  <div class="ar-feedback" role="status"></div>
  <section class="ar-discover"><h2>Explore por tema</h2><div>${examples.map(([title,q],i)=>`<button data-ar="example" data-i="${i}">${motif(i)}<strong>${title} ${icon('arrow')}</strong><span>${q}</span></button>`).join('')}</div></section>
  <div class="ar-state" role="status" aria-live="polite"></div>
  <div class="ar-results"></div>
  <dialog aria-labelledby="ar-dialog-title"></dialog>
 `;
 main.replaceChildren(root);
 if(draft)$('[name=q]').value=draft;
 root.addEventListener('click',onClick);
 $('form').addEventListener('submit',e=>{e.preventDefault();run()});
 $('.ar-options').addEventListener('change',filtersChanged);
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
function filtersChanged(){
 const source=$('select[name=source]').value;
 $('.ar-trust').innerHTML=(source?[source]:names).map(k=>'<span>'+api.sources[k]+'</span>').join('');
 const n=Array.from($('.ar-options').querySelectorAll('select,input')).filter(el=>el.tagName==='SELECT'?el.value:el.checked).length;
 $('[data-ar=filters] span').textContent='Filtros'+(n?' · '+n:'');
 if(plan&&!showSaved&&$('[name=q]').value.trim()===query)run('filter');
}
function info(){
 modal('Como funciona a busca',`<p>Você pesquisa em três coleções. Os títulos e resumos vêm dos registros originais e podem estar em outro idioma.</p>
 <h3>SciELO</h3><p>Artigos com DOI 10.1590 registrados pela SciELO no Crossref e com endereço da coleção. A busca usa títulos em português e cobre parte da rede SciELO.</p>
 <h3>PubMed</h3><p>Registros com resumo e identificador do PubMed, consultados pelo Europe PMC. Alguns periódicos exigem assinatura.</p>
 <h3>DOAJ</h3><p>Artigos de revistas de acesso aberto do Directory of Open Access Journals. A consulta considera o título ou o resumo.</p>
 <h3>Busca com IA</h3><p>Ao ativá-la, sua pergunta é enviada à OpenAI para gerar termos em português e inglês. Cada nova interpretação usa uma solicitação da cota diária da IA Tzoul. Sem IA, os termos são extraídos neste dispositivo.</p>
 <p>Os descritores são enviados às bases selecionadas. Evite dados pessoais ou de pacientes. Confira o método, a data e as limitações de cada estudo antes de citá-lo.</p>
 <p>Os resultados de cada base são combinados por relevância. A ordenação por ano compara apenas os artigos carregados. A lista de salvos fica neste navegador.</p>`);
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
function draw(){
 $('.ar-discover').hidden=!!plan||showSaved||busy;
 root.classList.toggle('ar-compact',!!plan||showSaved||busy);
 $('[data-ar=saved] b').textContent=saved.length;
 $('[data-ar=saved]').setAttribute('aria-pressed',String(showSaved));
 const state=$('.ar-state'),list=$('.ar-results');
 const more=names.some(k=>next[k]!=null),problems=failed.length?'<p>Sem resposta de '+failed.map(k=>api.sources[k]).join(', ')+'. <button data-ar="retry">Tentar novamente</button></p>':'';
 if(showSaved)state.innerHTML='<button data-ar="saved">'+icon('back')+' Voltar à busca</button><h2>Artigos salvos</h2><p>Disponíveis neste navegador.'+(!saved.length?' Use o marcador ao lado de um título para salvá-lo.':'')+'</p>';
 else if(plan||busy){
  state.innerHTML='<div class="ar-heading"><h2>'+(busy&&!rows.length?'Pesquisando…':rows.length?rows.length+' '+(rows.length===1?'artigo encontrado':'artigos encontrados'):failed.length===plan?.selected.length?'Bases indisponíveis':'Nenhum resultado nesta seleção')+'</h2><button data-ar="clear">'+(busy?'Cancelar':'Nova busca')+'</button></div>'+
  (plan?'<p>'+(plan.ai?'Termos da IA':'Termos de busca')+' · '+esc([...new Set([...plan.pt,...plan.en])].join(' · '))+'</p>':'')+
  (note?'<p>'+esc(note)+'</p>':'')+problems+
  (busy?'<div class="ar-progress"></div><p>'+(!plan?'Interpretando sua pergunta…':'Consultando as bases…')+'</p>':!rows.length&&failed.length!==plan?.selected.length?'<p>Tente menos termos ou amplie o período da busca.</p>':'');
 }else state.innerHTML='';
 list.innerHTML=visible().map((a,i)=>{
  const url=Object.values(api.links(a))[0];
  return `<article class="ar-paper" data-i="${i}">${saveButton(a)}${labels(a)}
   <h3><button data-ar="preview">${esc(a.title)}</button></h3>
   <div class="ar-byline">${esc([a.journal,a.authors].filter(Boolean).join(' · '))}</div>
   <p>${esc(a.abstract?a.abstract.slice(0,450)+(a.abstract.length>450?'…':''):'Sem resumo neste registro. Consulte a publicação original.')}</p>
   <footer><button data-ar="preview">Ver detalhes ${icon('arrow')}</button><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">Abrir na fonte ${icon('out')}</a></footer>
  </article>`;
 }).join('')+(!showSaved&&more?'<button class="ar-more" data-ar="more" '+(busy?'disabled':'')+'>'+(busy?'Carregando…':'Buscar mais artigos')+'</button>':'');
}
function deadline(signal,ms,fn){
 const t=new AbortController(),stop=()=>t.abort(),timer=setTimeout(stop,ms);
 signal.addEventListener('abort',stop,{once:true});
 return fn(t.signal).finally(()=>{clearTimeout(timer);signal.removeEventListener('abort',stop)});
}
async function run(mode='new'){
 const form=$('form'),q=form.elements.q.value.trim(),ai=$('[data-ar=ai]').getAttribute('aria-pressed')==='true';
 if(mode==='new'&&(q.length<2||!api.local(q).pt.length)){
  form.elements.q.setCustomValidity('Digite um tema ou uma pergunta.');form.reportValidity();return;
 }
 ctrl?.abort();ctrl=new AbortController();
 const {signal}=ctrl;showSaved=false;busy=true;
 if(mode==='new'||mode==='filter'){
  const prior=mode==='filter'?plan:null;
  query=q;rows=[];plan=null;failed=[];next={};note='';
  draw();
  let words=prior|| (cache?.query===q&&cache.ai===ai?cache.words:null);
  if(!words&&ai){
   try{words=await deadline(signal,13000,s=>api.interpret(q,s))}
   catch(e){if(signal.aborted)return;note=e.message==='quota'?'Cota diária de IA atingida. Busca por palavras-chave.':'IA indisponível. Busca por palavras-chave.'}
  }
  if(signal.aborted)return;
  words||=api.local(q);
  if(!prior&&(!ai||words.ai))cache={query:q,ai,words};
  const f={year:Number(form.elements.year.value),open:form.elements.open.checked,newest:form.elements.newest.checked};
  const selected=form.elements.source.value?[form.elements.source.value]:names;
  plan={...words,f,selected};
 }
 const chosen=mode==='retry'?failed.slice():mode==='more'?plan.selected.filter(k=>next[k]!=null):plan.selected;
 failed=failed.filter(k=>!chosen.includes(k));draw();
 const started=performance.now();
 const results=await Promise.allSettled(chosen.map(async k=>{
  const data=await deadline(signal,16000,s=>api.search(k,plan,plan.f,next[k],s));
  if(!signal.aborted&&!showSaved&&!rows.length&&data.items.length&&mode==='new'&&chosen.length>1&&performance.now()-started>1800){
   // Exibe as primeiras correspondências enquanto as outras bases ainda respondem.
   rows=data.items.slice(0,3);draw();
  }
  return data;
 }));
 if(signal.aborted)return;
 const groups=[];
 results.forEach((r,i)=>{
  const k=chosen[i];
  if(r.status==='rejected'){failed.push(k);return}
  groups.push(r.value.items);next[k]=r.value.next;
 });
 rows=api.merge(rows,groups);if(plan.f.newest)rows.sort((a,b)=>b.year-a.year);
 busy=false;draw();
}
function onClick(e){
 const btn=e.target.closest('[data-ar]');if(!btn)return;
 const action=btn.dataset.ar,input=$('[name=q]'),a=visible()[Number(btn.closest('[data-i]')?.dataset.i)];
 if(action==='sources')info();
 if(action==='close')$('dialog').close();
 if(action==='example'){input.value=examples[btn.dataset.i][1];fit(input);input.setCustomValidity('');run()}
 if(action==='filters'){const options=$('.ar-options');options.hidden=!options.hidden;btn.setAttribute('aria-expanded',String(!options.hidden))}
 if(action==='reset'){$('.ar-options').querySelectorAll('input,select').forEach(el=>{if(el.tagName==='SELECT')el.selectedIndex=0;else el.checked=false});filtersChanged()}
 if(action==='ai'){
  if(!id()){window.uentzoulAIAuth?.openLogin?.();return}
  const active=btn.getAttribute('aria-pressed')!=='true';
  btn.setAttribute('aria-pressed',String(active));btn.querySelector('span').textContent=active?'Busca com IA':'Ativar IA';
  if($('.ar-privacy'))$('.ar-privacy').hidden=!active;
  feedback(active?'Cada nova interpretação usa uma solicitação da IA Tzoul.':'Busca por palavras-chave ativada.');
 }
 if(action==='clear'){const cancel=busy;ctrl?.abort();busy=false;plan=null;rows=[];next={};failed=[];query='';if(!cancel)input.value='';input.setCustomValidity('');draw();fit(input);input.focus()}
 if(action==='retry'||action==='more')run(action);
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
window.PsicoArticles={mount};
window.addEventListener('uentzoul:auth',()=>{if(root?.isConnected&&owner!==id())mount(root.parentElement)});
if(document.getElementById('artigosPendente'))mount(document.getElementById('main'));
})();
