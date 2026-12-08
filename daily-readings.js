(()=>{
'use strict';
const TABLE='uentzoul_daily_readings',cache=new Map(),pending=new Map();
const client=()=>window.uentzoulAIAuth?.client?.(),admin=()=>window.uentzoulAdminConfig?.isAdmin?.()===true;
const toItem=r=>({key:'scheduled-'+r.id,book:r.book_id,title:r.title,author:r.author,chapter:r.chapter,readingLabel:r.reading_label,description:r.description,official:true});
const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d);
const home=()=>document.querySelector('#main .home-daily');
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
   const {data,error}=await c.from(TABLE).select('id,reading_date,book_id,title,author,chapter,reading_label,description,created_at').eq('reading_date',date).order('created_at',{ascending:true}).limit(100);
   if(error)throw error;
   const rows=data||[],old=cache.get(date);
   cache.set(date,{rows,at:Date.now()});
   if(!old||JSON.stringify(old.rows)!==JSON.stringify(rows))notify(date);
   return rows;
  }catch(e){console.warn('Leituras do dia:',e);if(!cache.has(date)){cache.set(date,{rows:[],at:Date.now()});notify(date);}return cache.get(date)?.rows||[];}
 })();
 pending.set(date,task);try{return await task;}finally{if(pending.get(date)===task)pending.delete(date);}
}
function items(date){
 if(validDate(date)&&(!cache.has(date)||Date.now()-cache.get(date).at>60000))void load(date);
 return (cache.get(date)?.rows||[]).map(toItem);
}
function item(key,date){return items(date).find(r=>r.key===key)||null;}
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
async function manage(date){
 if(!admin()||!validDate(date))return;
 let dialog=document.getElementById('dailyReadingDialog');
 if(dialog?.open)return;
 dialog?.remove();dialog=element('dialog');dialog.id='dailyReadingDialog';dialog.setAttribute('aria-labelledby','dailyReadingTitle');
 dialog.innerHTML='<header><h2 id="dailyReadingTitle">Programar leituras</h2><button type="button" data-close aria-label="Fechar">✕</button></header><p>Escolha uma data, um livro e o capítulo inicial. É possível cadastrar várias leituras para a mesma data. As leituras cadastradas ficam visíveis a todos na data selecionada.</p><form><label>Data<input name="date" type="date" required></label><label>Livro<select name="book" required><option value="">Selecione um livro</option></select></label><label>Capítulo inicial<select name="chapter" required disabled><option value="">Selecione o livro primeiro</option></select></label><label>Trecho indicado (opcional)<input name="label" maxlength="300" placeholder="Ex.: Capítulos 2 e 3"></label><label>Orientação (opcional)<input name="description" maxlength="500" placeholder="Ex.: leitura para a próxima aula"></label><button type="submit" class="btn" disabled>Adicionar leitura</button></form><p role="status" data-status></p><h3>Leituras programadas para a data</h3><div class="daily-reading-list"></div>';
 document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.querySelector('[data-close]').onclick=()=>dialog.close();
 const form=dialog.querySelector('form'),dateInput=form.elements.date,bookInput=form.elements.book,chapterInput=form.elements.chapter,submit=form.querySelector('[type=submit]'),status=dialog.querySelector('[data-status]'),list=dialog.querySelector('.daily-reading-list');
 dateInput.value=date;dialog.showModal();status.textContent='Carregando catálogo…';
 const showRows=async()=>{
  const selected=dateInput.value;list.replaceChildren(element('p','Carregando…'));
  const rows=await load(selected,true);if(dateInput.value!==selected||!dialog.isConnected)return;
  list.replaceChildren();
  if(!rows.length){list.append(element('p','Nenhuma leitura cadastrada nesta data.'));return;}
  for(const row of rows){
   const line=element('div'),copy=element('div');copy.append(element('strong',row.title),element('small',row.reading_label||row.chapter));
   const remove=element('button','Remover');remove.type='button';
   remove.onclick=async()=>{
    if(!admin()||!confirm('Remover esta leitura programada?'))return;
    remove.disabled=true;try{const {error}=await client().from(TABLE).delete().eq('id',row.id);if(error)throw error;status.textContent='Leitura removida.';await showRows();}catch(e){status.textContent='Não foi possível remover: '+(e.message||'erro');remove.disabled=false;}
   };
   line.append(copy,remove);list.append(line);
  }
 };
 dateInput.onchange=()=>void showRows();void showRows();
 try{
  const chapters=await toc(),books=(window.PSICO_BOOK_LIBRARY?.books?.()||[]).filter(b=>!b.pending&&chapters[b.id]?.some(c=>!c.missing));
  for(const book of books){const option=element('option',book.title);option.value=book.id;bookInput.append(option);}
  const available=()=> (chapters[bookInput.value]||[]).filter(c=>!c.missing);
  bookInput.onchange=()=>{chapterInput.replaceChildren(new Option('Selecione um capítulo',''));for(const c of available())chapterInput.append(new Option(c.title,c.title));chapterInput.disabled=!bookInput.value;submit.disabled=true;};
  chapterInput.onchange=()=>{submit.disabled=!chapterInput.value;};
  status.textContent=books.length?'':'Nenhum livro com sumário verificado encontrado.';
  form.onsubmit=async e=>{
   e.preventDefault();if(!admin()||submit.disabled)return;
   const book=books.find(b=>b.id===bookInput.value),chapter=available().find(c=>c.title===chapterInput.value),day=dateInput.value;
   if(!book||!chapter||!validDate(day))return;
   const payload={reading_date:day,book_id:book.id,title:book.title,author:book.author||'',chapter:chapter.title,reading_label:form.elements.label.value.trim(),description:form.elements.description.value.trim()};
   submit.disabled=true;status.textContent='Salvando…';
   try{const {error}=await client().from(TABLE).insert(payload);if(error)throw error;status.textContent='Leitura adicionada. Você pode cadastrar outra para a mesma data.';form.elements.label.value='';form.elements.description.value='';await load(day,true);if(dateInput.value===day)await showRows();}
   catch(err){status.textContent=err.code==='23505'?'Esta leitura já foi cadastrada para esta data.':'Não foi possível salvar: '+(err.message||'erro');}
   finally{submit.disabled=!chapterInput.value;}
  };
 }catch(e){status.textContent=e.message||'Falha ao carregar o catálogo.';}
}
window.PSICO_DAILY_READINGS={items,item,manage,ready:date=>cache.has(date)||(!client()&&window.PSICO_HOME_AUTH_PENDING!==true)};
function refresh(){if(document.hidden)return;const date=home()?.dataset.readingDate;if(date)void load(date);}
window.addEventListener('uentzoul:auth',refresh);window.addEventListener('focus',refresh);
window.addEventListener('DOMContentLoaded',refresh,{once:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});setInterval(refresh,60000);refresh();
})();
