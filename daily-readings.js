(()=>{
'use strict';
const TABLE='uentzoul_daily_readings',cache=new Map(),pending=new Map();
const client=()=>window.uentzoulAIAuth?.client?.(),admin=()=>window.uentzoulAdminConfig?.isAdmin?.()===true;
const verified=()=>window.PSICO_ACADEMIC_ACCESS?.verified?.()===true;
const kinds={text:'Texto-base',article:'Artigo',excerpt:'Capítulo avulso',regulation:'Norma ou resolução',extra:'Leitura complementar'};
const toItem=r=>({key:'scheduled-'+r.id,book:r.book_id,title:r.title,author:r.author,chapter:r.chapter,readingLabel:r.reading_label,description:r.description,official:true,materialId:r.material_id,kind:r.material_kind,subjectName:r.subject_name,group:r.class_group});
const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d);
const home=()=>document.querySelector('#main .home-daily');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function notify(date){
 const node=home();
 if(node?.dataset.readingDate===date&&!node.querySelector('[data-opening="true"]'))window.uentzoulAdminBridge?.refreshCurrent?.();
}
async function load(date,force=false){
 if(!validDate(date)||!client())return [];
 if(pending.has(date)){if(!force)return pending.get(date);await pending.get(date);}
 const c=client();
 const task=(async()=>{
  try{
   const {data,error}=await c.from(TABLE).select('id,reading_date,book_id,title,author,chapter,reading_label,description,material_id,material_kind,subject_name,class_group,created_at').eq('reading_date',date).order('created_at',{ascending:true}).limit(100);
   if(error)throw error;
   const rows=data||[],old=cache.get(date);
   cache.set(date,{rows,at:Date.now()});
   if(!old||JSON.stringify(old.rows)!==JSON.stringify(rows))notify(date);
   return rows;
  }catch(e){console.warn('Leituras do dia:',e);if(!cache.has(date)){cache.set(date,{rows:[],at:Date.now()});notify(date);}return cache.get(date)?.rows||[];}
 })();
 pending.set(date,task);try{return await task;}finally{if(pending.get(date)===task)pending.delete(date);}
}
function items(date,group){
 if(validDate(date)&&(!cache.has(date)||Date.now()-cache.get(date).at>60000))void load(date);
 const rows=(cache.get(date)?.rows||[]).filter(r=>!r.class_group||r.class_group===group);
 // Uma orientação para a turma prevalece sobre a geral do mesmo documento.
 const specific=new Set(rows.filter(r=>r.class_group).map(destination));
 return rows.filter(r=>r.class_group||!specific.has(destination(r))).map(toItem);
}
function destination(row){return row.material_id||JSON.stringify([row.book_id,row.chapter]);}
function item(key,date,group){return items(date,group).find(r=>r.key===key)||null;}
let tocPromise;
function toc(){
 if(window.PSICO_BOOK_VERIFIED_TOC)return Promise.resolve(window.PSICO_BOOK_VERIFIED_TOC);
 if(!tocPromise)tocPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='biblioteca-capitulos-revisados.js?v=20261120-verificado-v3';
  script.onload=()=>resolve(window.PSICO_BOOK_VERIFIED_TOC||{});script.onerror=()=>{tocPromise=null;reject(Error('Não foi possível carregar os capítulos.'));};
  document.head.append(script);
 });
 return tocPromise;
}
function element(tag,text){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;}

// O identificador público é opaco. Somente o catálogo acadêmico resolve o arquivo.
function catalogReady(){
 return verified()&&window.uentzoulLibraryManager?.ready?.()&&window.PSICO_MATERIAL_EDITOR?.placementsReady?.();
}
function asFile(row,courses=window.uentzoulLibraryApp?.readingSubjects?.()||{}){
 if(!row?.material_id||!row.resource_key||!row.storage_path?.startsWith('materials/'))return null;
 const format=row.storage_path.match(/\.(pdf|docx|pptx)$/i)?.[1]?.toUpperCase();
 if(!format||(row.library_public!==true&&Date.parse(row.publish_at)>Date.now()))return null;
 const parts=String(row.file_subject||'').split('::'),subject=parts.at(-1);
 const term=parts.length>1?parts[0]:courses['2027/1']?.[subject]?'2027/1':'2026/2';
 const placement=window.PSICO_MATERIAL_EDITOR.placementFor(term,subject,row.resource_key);
 if(placement?.is_hidden)return null;
 const title=placement?.display_title||row.display_title||row.filename;
 return {id:row.material_id,key:row.resource_key,title,subjectName:courses[term]?.[subject]||subject||'Acervo geral',term,
  filename:row.filename,format,category:placement?.category};
}
function findFile(id){
 if(!id||!catalogReady())return null;
 return asFile(window.uentzoulLibraryManager.previewItems().find(row=>row.material_id===id));
}
// Exemplos restritos à prévia já existente. Não inserem leituras no calendário.
function sample(date){
 if(!admin()||!catalogReady()||!validDate(date)||date<'2026-12-05'||date>='2027-01-01')return null;
 const choices=[
  ['historia','TEXTO BASE - HISTORIOGRAFIA','Historiografia','Cristiano Hamann','text'],
  ['sociocognitivas','Paradigmas do Desenvolvimento Cognitivo','Paradigmas do desenvolvimento cognitivo','Santana, Roazzi e Dias','article'],
  ['historia','TEXTO BASE - GRÉCIA 2','Grécia · Parte 2','Jefferson Silva Krug','text'],
  ['sociocognitivas','Caetano A epistemologia genética de Jean Piaget','A epistemologia genética de Jean Piaget','Luciana Maria Caetano','text']
 ];
 const [subject,name,title,author,kind]=choices[(Number(date.slice(-2))+2)%choices.length];
 const file=asFile(window.uentzoulLibraryManager.previewItems().find(row=>row.resource_key==='2026/1::'+subject+'::'+name));
 return file?{key:'sample-'+date,materialId:file.id,title,author,kind,subjectName:file.subjectName,official:false}:null;
}
function fileRow(r,example=false){
 const file=findFile(r.materialId),kind=kinds[r.kind]||kinds.text;
 const info=[kind,r.subjectName].filter(Boolean).join(' · ');
 const unavailable=catalogReady()&&!file;
 const action=unavailable?'Arquivo indisponível':'Abrir '+(file?.format||'arquivo');
 const tag=example?'div':'button';
 const attrs=example?'':' type="button" data-action="home-reading:'+esc(r.key)+'"'+(unavailable?' disabled':'');
 return '<'+tag+' class="home-reading-row home-reading-file"'+attrs+'>'+
  '<span class="reading-paper" aria-hidden="true"><span class="reading-page" data-reading-thumbnail="'+esc(r.materialId)+'"></span>'+
  (file?'<span class="reading-format">'+esc(file.format)+'</span>':'')+'</span>'+
  '<span class="home-reading-copy"><span class="reading-kind">'+esc(info)+'</span><strong>'+esc(r.title)+'</strong>'+
  (r.author?'<span class="home-reading-author">'+esc(r.author)+'</span>':'')+
  (r.readingLabel?'<span class="home-reading-chapter">'+esc(r.readingLabel)+'</span>':'')+
  (r.description?'<span class="home-reading-description">'+esc(r.description)+'</span>':'')+
  '<span class="reading-file-action">'+esc(action)+(unavailable?'':'<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8"/></svg>')+'</span></span></'+tag+'>';
}
async function hydrate(root=home()){
 if(!root||!catalogReady()||!window.UentzoulMaterialPreviews?.thumbnail)return;
 for(const page of root.querySelectorAll('[data-reading-thumbnail]')){
  if(page.firstChild||page.closest('#homeReadingPopover[data-open="false"]'))continue;
  const file=findFile(page.dataset.readingThumbnail);
  if(!file)continue;
  const img=await window.UentzoulMaterialPreviews.thumbnail(file.key);
  if(img&&page.isConnected&&findFile(page.dataset.readingThumbnail)?.key===file.key)page.replaceChildren(img);
 }
}
function accessPrompt(){
 const access=window.PSICO_ACADEMIC_ACCESS;
 if(!access?.card||document.getElementById('dailyReadingAccess'))return;
 const dialog=element('dialog');dialog.id='dailyReadingAccess';dialog.setAttribute('aria-labelledby','academicAccessTitle');
 dialog.innerHTML='<button type="button" data-close aria-label="Fechar">×</button>'+access.card(false);
 dialog.addEventListener('click',e=>{if(e.target.closest('button'))dialog.close()});
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 document.body.append(dialog);dialog.showModal();
}
async function openFile(r,row,feedback){
 if(!verified()){
  if(window.PSICO_ACADEMIC_ACCESS?.loading?.())feedback('Verificando seu acesso. Tente novamente em instantes.');
  else accessPrompt();
  return;
 }
 if(!catalogReady()){
  feedback('Carregando os materiais da disciplina. Tente novamente em instantes.');
  void window.uentzoulLibraryManager?.refresh?.();void window.PSICO_MATERIAL_EDITOR?.refresh?.(true);return;
 }
 const file=findFile(r.materialId);
 if(!file){feedback('Este arquivo não está disponível no acervo.');return;}
 if(row){row.dataset.opening='true';row.setAttribute('aria-busy','true');}
 try{await window.uentzoulLibraryManager.openMaterial(file.key);}
 finally{if(row){delete row.dataset.opening;row.removeAttribute('aria-busy');}}
}
function manage(date,{groups=[],subjects=[]}={}){
 if(!admin()||!validDate(date))return;
 let dialog=document.getElementById('dailyReadingDialog');
 if(dialog?.open)return;
 dialog?.remove();dialog=element('dialog');dialog.id='dailyReadingDialog';dialog.setAttribute('aria-labelledby','dailyReadingTitle');
 dialog.innerHTML=`<header><h2 id="dailyReadingTitle">Programar leituras</h2><button type="button" data-close aria-label="Fechar">×</button></header>
 <p>Confira a indicação da aula no cronograma ou plano de ensino. Você pode combinar livros e arquivos na mesma data.</p>
 <form>
  <div class="daily-pair"><label>Data da leitura<input name="date" type="date" required></label><label>Turma<select name="group"><option value="">Todas as turmas</option></select></label></div>
  <div class="daily-source" role="group" aria-label="Origem da leitura">
   <button type="button" data-source="book" aria-pressed="true">Livro da Biblioteca</button>
   <button type="button" data-source="file" aria-pressed="false">Arquivo da disciplina</button>
  </div>
  <fieldset data-book>
   <label>Livro<select name="book" required><option value="">Selecione um livro</option></select></label>
   <label>Capítulo inicial<select name="chapter" required disabled><option value="">Selecione o livro primeiro</option></select></label>
  </fieldset>
  <fieldset data-file hidden disabled>
   <label>Buscar no acervo<input name="search" type="search" placeholder="Disciplina, título ou nome do arquivo"></label>
   <label>Arquivo<select name="file" required></select></label>
   <p data-filename></p>
   <label>Tipo de leitura<select name="kind"></select></label>
   <label>Título na página inicial<input name="title" maxlength="300" required></label>
   <label>Autoria (opcional)<input name="author" maxlength="300"></label>
  </fieldset>
  <label>Disciplina da aula (opcional)<input name="subject" maxlength="180" list="dailySubjects" placeholder="Escolha ou digite o nome da disciplina"></label>
  <datalist id="dailySubjects"></datalist>
  <label>Trecho indicado (opcional)<input name="label" maxlength="300" placeholder="Ex.: capítulos 2 e 3 ou p. 71–78"></label>
  <label>Orientação (opcional)<input name="description" maxlength="500" placeholder="Ex.: ler antes da discussão em aula"></label>
  <div data-example hidden></div>
  <button type="submit" class="btn" disabled>Adicionar leitura</button>
 </form>
 <p role="status" data-status></p><h3>Leituras desta data</h3><div class="daily-reading-list"></div>`;
 document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.querySelector('[data-close]').onclick=()=>dialog.close();
 const form=dialog.querySelector('form'),f=form.elements,submit=form.querySelector('[type=submit]'),status=dialog.querySelector('[data-status]'),list=dialog.querySelector('.daily-reading-list');
 const bookPane=form.querySelector('[data-book]'),filePane=form.querySelector('[data-file]'),example=form.querySelector('[data-example]'),filename=form.querySelector('[data-filename]');
 let mode='book',books=[],chapters={},saving=false,bookStatus='Carregando livros…',request=0;
 f.date.value=date;
 for(const group of groups)f.group.append(new Option('Turma '+group,group));
 for(const name of subjects)form.querySelector('datalist').append(new Option(name,name));
 for(const [key,label] of Object.entries(kinds))f.kind.append(new Option(label,key));
 dialog.showModal();
 async function showRows(reload=true){
  const selected=f.date.value,seq=++request;
  list.replaceChildren(element('p','Carregando…'));
  const rows=await load(selected,reload);if(request!==seq||f.date.value!==selected||!dialog.isConnected)return;
  list.replaceChildren();
  if(!rows.length){list.append(element('p','Nenhuma leitura cadastrada nesta data.'));return;}
  for(const row of rows){
   const line=element('div'),copy=element('div');
   const info=[row.class_group?'Turma '+row.class_group:'Todas as turmas',row.subject_name,kinds[row.material_kind]||'Livro',row.reading_label||row.chapter].filter(Boolean);
   copy.append(element('strong',row.title),element('small',info.join(' · ')));
   const remove=element('button','Remover');remove.type='button';remove.setAttribute('aria-label','Remover '+row.title);
   remove.onclick=async()=>{
    if(!admin()||!confirm('Remover esta leitura programada?'))return;
    remove.disabled=true;
    try{
     const {error}=await client().from(TABLE).delete().eq('id',row.id);if(error)throw error;
     status.textContent='Leitura removida.';await load(selected,true);if(f.date.value===selected)await showRows(false);
    }catch(e){status.textContent='Não foi possível remover a leitura.';remove.disabled=false;}
   };
   line.append(copy,remove);list.append(line);
  }
 }
 const available=()=> (chapters[f.book.value]||[]).filter(c=>!c.missing);
 function payload(){
  const common={reading_date:f.date.value,class_group:f.group.value,subject_name:f.subject.value.trim(),reading_label:f.label.value.trim(),description:f.description.value.trim()};
  if(mode==='file'){
   const file=findFile(f.file.value),title=f.title.value.trim();
   if(!file||!title||!Object.hasOwn(kinds,f.kind.value))return null;
   return {...common,material_id:file.id,material_kind:f.kind.value,title,author:f.author.value.trim()};
  }
  const book=books.find(b=>b.id===f.book.value),chapter=available().find(c=>c.title===f.chapter.value);
  return book&&chapter?{...common,book_id:book.id,title:book.title,author:book.author||'',chapter:chapter.title}:null;
 }
 function update(){
  const data=payload();
  submit.disabled=saving||!data||!validDate(f.date.value);
  example.hidden=mode!=='file'||!data;
  if(!example.hidden){example.innerHTML=fileRow(toItem(data),true);void hydrate(example);}
  else example.replaceChildren();
 }
 function chooseFile(){
  const file=findFile(f.file.value);
  f.title.value=file?.title?.replace(/^texto[ -]base\s*[-:–—]\s*/i,'').slice(0,300)||'';
  f.author.value='';f.subject.value=file?.subjectName||'';
  f.kind.value=file?.category==='regulations'?'regulation':file?.category==='books'?'excerpt':'text';
  filename.textContent=file?file.filename:'';update();
 }
 function filterFiles(){
  if(mode!=='file')return;
  const prior=f.file.value,query=fold(f.search.value).trim().split(/\s+/);
  const courses=window.uentzoulLibraryApp?.readingSubjects?.()||{};
  const files=catalogReady()?window.uentzoulLibraryManager.previewItems().map(row=>asFile(row,courses)).filter(Boolean).filter(file=>{
   const haystack=fold([file.title,file.filename,file.subjectName,file.term].join(' '));
   return query.every(q=>haystack.includes(q));
  }).sort((a,b)=>b.term.localeCompare(a.term)||a.subjectName.localeCompare(b.subjectName,'pt-BR')||a.title.localeCompare(b.title,'pt-BR')):[];
  f.file.replaceChildren(new Option(files.length?'Selecione o arquivo':'Nenhum arquivo encontrado',''));
  let section;
  for(const file of files){
   const label=file.subjectName+' · '+file.term;
   if(section?.label!==label){section=element('optgroup');section.label=label;f.file.append(section);}
   section.append(new Option(file.title+' · '+file.format,file.id));
  }
  if(prior&&files.some(x=>x.id===prior))f.file.value=prior;
  else if(prior)chooseFile();
  if(!f.file.value)filename.textContent=!verified()?'Vincule seu e-mail acadêmico para consultar os arquivos.':!catalogReady()?'Carregando o acervo…':files.length?'Selecione o material citado pelo professor.':'Tente outro título ou disciplina.';
  update();
 }
 for(const button of form.querySelectorAll('[data-source]'))button.onclick=()=>{
  if(mode===button.dataset.source||saving)return;
  mode=button.dataset.source;
  for(const other of form.querySelectorAll('[data-source]'))other.setAttribute('aria-pressed',String(other===button));
  bookPane.hidden=bookPane.disabled=mode!=='book';filePane.hidden=filePane.disabled=mode!=='file';
  status.textContent=mode==='book'?bookStatus:'';
  if(mode==='file'){filterFiles();if(f.file.value)chooseFile();}
  else f.subject.value='';
  update();
 };
 f.search.oninput=filterFiles;f.file.onchange=chooseFile;
 f.date.onchange=()=>{void showRows();update();};
 f.book.onchange=()=>{
  f.chapter.replaceChildren(new Option('Selecione um capítulo',''));
  for(const c of available())f.chapter.append(new Option(c.title,c.title));
  f.chapter.disabled=!f.book.value;update();
 };
 form.addEventListener('input',update);form.addEventListener('change',update);
 const watch=new AbortController();
 for(const event of catalogEvents)window.addEventListener(event,filterFiles,{signal:watch.signal});
 dialog.addEventListener('close',()=>watch.abort(),{once:true});
 form.onsubmit=async e=>{
  e.preventDefault();if(!admin()||saving)return;
  const data=payload();if(!data||!validDate(data.reading_date)){update();return;}
  saving=true;submit.disabled=true;status.textContent='Salvando…';
  try{
   const {error}=await client().from(TABLE).insert(data);if(error)throw error;
   status.textContent='Leitura adicionada. Você pode cadastrar outra para a mesma data.';
   if(f.date.value===data.reading_date){
    f.label.value='';f.description.value='';
    if(mode==='file'){f.file.value='';chooseFile();filterFiles();}else f.chapter.value='';
   }
   await load(data.reading_date,true);if(f.date.value===data.reading_date)await showRows(false);
  }catch(err){status.textContent=err.code==='23505'?'Leitura já cadastrada para esta data e turma.':'Não foi possível salvar a leitura. Tente novamente.';}
  finally{saving=false;update();}
 };
 void showRows();status.textContent=bookStatus;
 // Arquivos independem do carregamento do sumário da Biblioteca.
 toc().then(data=>{
  chapters=data;books=(window.PSICO_BOOK_LIBRARY?.books?.()||[]).filter(b=>!b.pending&&chapters[b.id]?.some(c=>!c.missing));
  for(const book of books)f.book.append(new Option(book.title,book.id));
  bookStatus=books.length?'':'Nenhum livro com sumário verificado encontrado.';
 }).catch(()=>{bookStatus='Não foi possível carregar os capítulos.';}).finally(()=>{if(mode==='book')status.textContent=bookStatus;});
}
function accessChanged(){
 const node=home();
 if(node?.dataset.readingDate&&(node.dataset.homePreview==='true'||node.querySelector('.home-reading-file')))notify(node.dataset.readingDate);
}
const catalogEvents=['uentzoul:library-updated','uentzoul:material-placements-updated','uentzoul:material-previews-ready'];
window.PSICO_DAILY_READINGS={items,item,manage,sample,openFile,fileRow,hydrate,accessChanged,ready:date=>cache.has(date)||(!client()&&window.PSICO_HOME_AUTH_PENDING!==true)};
function refresh(){if(document.hidden)return;const date=home()?.dataset.readingDate;if(date)void load(date);}
for(const event of catalogEvents)window.addEventListener(event,()=>{
 const node=home();
 if(!node?.dataset.readingDate)return;
 if(event==='uentzoul:material-previews-ready'){void hydrate();return;}
 queueMicrotask(accessChanged);
});
window.addEventListener('uentzoul:material-preview-ready',()=>void hydrate());
window.addEventListener('uentzoul:auth',refresh);window.addEventListener('focus',refresh);
window.addEventListener('DOMContentLoaded',refresh,{once:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});setInterval(refresh,60000);refresh();
})();
