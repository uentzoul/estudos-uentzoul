(()=>{
'use strict';
// Somente o acervo didático publicado. Não usar simulados de contas ou anexos restritos.
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();
const fmt=n=>n.toLocaleString('pt-BR');
const letter=i=>'ABCDEFGH'[i];
const read=async path=>{
 const response=await fetch(path,{signal:AbortSignal.timeout?.(20000)});
 if(!response.ok)throw new Error('Arquivo indisponível: '+path);
 return response.json();
};
// Os identificadores originais foram reutilizados em edições diferentes.
function stamp(text){
 let a=2166136261,b=5381;
 for(let i=0;i<text.length;i++){
  const n=text.charCodeAt(i);
  a=Math.imul(a^n,16777619);b=Math.imul(b,33)^n;
 }
 return (a>>>0).toString(36)+'-'+(b>>>0).toString(36);
}
function prepareLegacy(q){
 if(q.type==='essay')return {prompt:q.prompt,model:q.model,criteria:q.criteria};
 if(q.type==='tf')return {
  prompt:q.prompt,answer:q.answer?0:1,
  options:[{text:'Verdadeiro'},{text:'Falso'}],explanation:q.explanation
 };
 if(q.type!=='combo')return {prompt:q.prompt,options:q.options,answer:q.answer};
 const assertions=q.assertions.map(a=>({...a,label:a.l}));
 return {prompt:q.prompt,assertions,answer:q.answer,options:q.options.map((text,i)=>{
  const labels=q.answerSets[i];
  const extra=assertions.filter(a=>!a.truth&&labels.includes(a.label)).map(a=>a.label);
  const missing=assertions.filter(a=>a.truth&&!labels.includes(a.label)).map(a=>a.label);
  const why=[extra.length?'Inclui '+extra.join(', ')+', '+(extra.length===1?'que é falsa.':'que são falsas.'):'',
    missing.length?'Deixa de fora '+missing.join(', ')+', '+(missing.length===1?'que é verdadeira.':'que são verdadeiras.'):''].filter(Boolean).join(' ');
  return {text,why:why||'Reúne todas as afirmações verdadeiras e exclui as falsas.'};
 })};
}
function contemporary(subject,row,comments){
 const [,prompt,answer,...rest]=row;
 const comment=rest.pop();
 const key=stamp(JSON.stringify([subject,prompt,answer,...rest]));
 const why=comments[key];
 if(!why||why.length!==rest.length)throw new Error('Confira os comentários de '+subject+' '+key);
 const options=rest.map((text,i)=>({text,why:why[i]}));
 // A ordem é estável também ao reabrir uma correção em outro dispositivo.
 const index=parseInt(key.split('-')[0],36)%(options.length+1);
 options.splice(index,0,{text:answer,why:comment});
 return {prompt,answer:index,options};
}
async function collect(data){
 const sources=data.sources;
 const jobs=sources.flatMap(({term,subjects})=>Object.keys(subjects).flatMap(subject=>
  ['conceitos/',''].map(folder=>({term,subject,path:'simulados/'+folder+subject+'.json?v='+(folder?'conceitos-01':'pratica-01')}))));
 const [notes,aprofundamento,...sets]=await Promise.all([read('banco/comentarios.json?v=20261228-revisao1'),read('banco/aprofundamento.json?v=20270101-v1'),...jobs.map(j=>read(j.path))]);
 const byContent=new Map(),byId=new Map();
 function put(term,subject,item,source){
  const {prompt,options,assertions,answer,model}=item;
  const texts=options?.map(o=>norm(o.text))||[];
  const signature=JSON.stringify([subject,norm(prompt),assertions?.map(a=>norm(a.text)),texts.slice().sort()]);
  if(!prompt.trim()||(!model&&(!options?.[answer]||new Set(texts).size!==texts.length||
   (!item.explanation&&options.some(o=>!o.why)))))throw new Error('Questão incompleta em '+subject+' '+prompt.slice(0,80));
  const previous=byContent.get(signature);
  if(previous){
   if(options&&norm(previous.options[previous.answer].text)!==texts[answer])throw new Error('Gabaritos divergentes em '+subject);
   return;
  }
  const id=stamp(signature+JSON.stringify(texts)+String(answer));
  if(byId.has(id))throw new Error('Identificador repetido');
  const q={id,subject,term,source,...item};
  byContent.set(signature,q);byId.set(id,q);
 }
 sets.forEach((blocks,i)=>{
  const {subject,term}=jobs[i];
  for(const block of blocks){
   for(const row of block.items)put(term,subject,contemporary(subject,row,notes.options),block.source);
   if(block.reflection?.[1])put(term,subject,{prompt:block.reflection[0],model:block.reflection[1]},block.source);
  }
 });
 const film=window.PSICO_GRUPOS_FILME_EXAMS;
 for(const [i,item] of film.concepts.entries()){
  const why=notes.film[i];
  const options=item.wrong.map((text,j)=>({text,why:why[j+1]}));
  const answer=(i*3+2)%(options.length+1);
  options.splice(answer,0,{text:item.answer,why:why[0]});
  put('2026/2','grupos',{prompt:item.question,answer,options},'Psicologia dos Grupos · Moreno e Rogers');
 }
 for(const item of film.scenes){
  put('2026/2','grupos',{prompt:item.scene+'\n\n'+item.prompt,model:item.model,criteria:item.criteria},'Escritores da Liberdade · Psicologia dos Grupos');
 }
 for(const {term,subjects,topics,exams} of sources){
  for(const exam of exams)for(const q of exam.questions){
   put(term,exam.subject,prepareLegacy(q),q.source||exam.source||exam.title);
  }
  for(const subject of Object.keys(subjects)){
   for(const guide of data.guides[subject]||[])for(const q of guide.questions){
    const prompt=q.question;
    if(!q.options?.length){
     put(term,subject,{prompt,model:q.explanation,contrast:q.contrast},guide.title);
    }else{
     const answer=q.options.findIndex(o=>o.letter===q.answer);
     const options=q.options.map((o,i)=>({text:o.text,why:notes.guides[prompt]?.[i]}));
     put(term,subject,{prompt,answer,options,contrast:q.contrast},guide.title);
    }
   }
   for(const card of window.PSICO_PRACTICE.reviewCards(subject,topics[subject]||[])){
    if(card.front&&card.back)put(term,subject,{prompt:card.front,model:card.back,context:card.context},'Flashcards · '+term);
   }
   const cases=term==='2026/1'?window.PSICO_FIRST_SEMESTER.reviewCases(subject):notes.cases[subject];
   for(const c of cases){
    for(const step of c.stages){
     const options=step.choices.map(o=>({text:o.label,why:term==='2026/2'?o.outcome+' '+o.reason:o.reason}));
     put(term,subject,{prompt:c.intro+'\n\n'+step.prompt,options,answer:step.choices.findIndex(o=>o.best)},'Estudo de caso · '+term);
    }
   }
  }
 }
 for(const item of notes.offline)put('2026/2',item.subject,prepareLegacy(item),item.source);
 // Questões autorais exclusivas do banco, sem recriar simulados nem alterar IDs existentes.
 for(const block of aprofundamento){
  if(!sources.some(s=>s.term===block.term&&Object.hasOwn(s.subjects,block.subject)))throw new Error('Disciplina de aprofundamento inválida');
  for(const item of block.items)put(block.term,block.subject,item,'Aprofundamento · '+block.topic+' · '+block.source);
 }
 return byId;
}

const esc=escapeHTML;
const nextIcon='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
const normalizeLines=text=>esc(String(text).trim().replace(/\r/g,'').replace(/\n[ \t]*\n+/g,'\n\n').replace(/([^\n])\n(?!\n|\s*(?:[IVX]+|\d+)[.)–-])/g,'$1 '));
const option=(value,label,selected)=>'<option value="'+esc(value)+'" '+(value===selected?'selected':'')+'>'+esc(label)+'</option>';
const solved=(q,row)=>q.model?row[1]===1:row[1]===q.answer;
const status=(q,row)=>solved(q,row)?'Acertou':'Revisar';
const subjectLine=(q,names)=>'<span class="sm-kicker">'+esc(q.term)+' · '+esc(names[q.subject][2])+'</span>';
function deck(list,history,previousId){
 // Todas as inéditas primeiro. Dentro de cada rodada, misture sem reposição.
 const items=list.slice();
 for(let i=items.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [items[i],items[j]]=[items[j],items[i]];
 }
 const count=q=>history[q.id]?.[2]||0;
 items.sort((a,b)=>count(a)-count(b));
 if(items.length>1&&items[0].id===previousId)items.push(items.shift());
 return items;
}
function answerView(q,row){
 const selected=row[1];
 const result=solved(q,row);
 const header='<div role="status" tabindex="-1" class="bq-result '+(result?'good':'miss')+'">'+
  (q.model?(result?'Marquei que acertei':'Marquei para revisar'):(result?'Você acertou!':'Você errou. A correta é '+letter(q.answer)+'.'))+'</div>';
 if(q.model)return header+(row[3]?'<div class="bq-note"><strong>Sua resposta</strong><div>'+esc(row[3])+'</div></div>':'')+essayKey(q);
 const alternatives=q.options.map((o,i)=>{
  const correct=i===q.answer,chosen=i===selected;
  const tag=correct?(chosen?'Sua resposta · Correta':'Resposta correta'):(chosen?'Sua resposta · Incorreta':'Incorreta');
  return `<div class="sm-answer ${correct?'good':chosen?'miss':''}"><b>${letter(i)}</b><div><small>${tag}</small><div>${esc(o.text)}</div>${o.why?'<div class="bq-why">'+esc(o.why)+'</div>':''}</div></div>`;
 }).join('');
 const assertions=q.assertions?.map(a=>'<div><strong>'+esc(a.label)+' · '+(a.truth?'Verdadeira':'Falsa')+'</strong> '+esc(a.why)+'</div>').join('')||'';
 return header+(q.explanation?'<div class="bq-note">'+esc(q.explanation)+'</div>':'')+alternatives+
  (assertions?'<div class="bq-note"><strong>Entenda as afirmações</strong>'+assertions+'</div>':'')+
  (q.contrast?'<div class="bq-note">'+esc(q.contrast)+'</div>':'');
}
function essayKey(q){
 const criteria=Array.isArray(q.criteria)?'<ul>'+q.criteria.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul>':'';
 return '<div class="bq-note"><strong>Resposta de referência</strong><div>'+esc(q.model)+'</div>'+criteria+
  (q.contrast?'<div>'+esc(q.contrast)+'</div>':'')+'</div>';
}
function sheet(q,names,row,comparison=null,review=false){
 const prompt=(q.context?'<div class="bq-progress">'+esc(q.context)+'</div>':'')+'<h2 class="bq-prompt" tabindex="-1">'+normalizeLines(q.prompt)+'</h2>';
 const assertions=q.assertions?.map(a=>'<div class="bq-assert"><strong>'+esc(a.label)+'.</strong><span>'+esc(a.text)+'</span></div>').join('')||'';
 let content;
 if(row)content=answerView(q,row);
 else if(q.model){
  content=comparison===null?`<label class="bq-write">Sua resposta
   <textarea maxlength="2500" rows="5" placeholder="Escreva com suas palavras ou responda mentalmente."></textarea></label>
   <button type="button" data-bq="compare" class="sm-primary">Comparar com a resposta</button>`:
   (comparison?'<div class="bq-note"><strong>Sua resposta</strong><div>'+esc(comparison)+'</div></div>':'')+essayKey(q)+
   '<div class="bq-grade" tabindex="-1"><strong>Como você se saiu?</strong><button type="button" data-bq="right">Acertei</button><button type="button" data-bq="wrong">Preciso revisar</button></div>';
 }else content='<div role="group" aria-label="Escolha uma alternativa">'+q.options.map((o,i)=>
   `<button type="button" class="sm-choice" data-bq="answer" data-choice="${i}"><b>${letter(i)}</b><span>${esc(o.text)}</span></button>`).join('')+'</div>';
 const back='<button type="button" data-bq="history" class="sm-back">← Respondidas</button>';
 return `<article class="sm-sheet ${row?'bq-answered':''}">${subjectLine(q,names)}${prompt}${assertions}${content}
  ${row&&q.source?'<div class="bq-source">'+esc(q.source)+'</div>':''}
  <footer>${review?back+'<button type="button" class="sm-primary" data-bq="repeat">Refazer questão</button>':
   row?'<button type="button" class="sm-back" data-bq="history">Ver respondidas</button><button type="button" class="sm-primary" data-bq="next">Próxima '+nextIcon+'</button>':
   '<button type="button" class="sm-back" data-bq="next">Pular questão '+nextIcon+'</button>'}</footer></article>`;
}
function historyList(list,history,names,filter,limit){
 const rows=list.filter(q=>history[q.id]).sort((a,b)=>history[b.id][0]-history[a.id][0]);
 const matches=filter==='all'?rows:rows.filter(q=>solved(q,history[q.id])===(filter==='right'));
 const counts=rows.filter(q=>solved(q,history[q.id])).length;
 const select='<select data-bq-filter="result" aria-label="Resultado">'+option('all','Todas ('+fmt(rows.length)+')',filter)+option('miss','Revisar ('+fmt(rows.length-counts)+')',filter)+option('right','Acertos ('+fmt(counts)+')',filter)+'</select>';
 const buttons=matches.slice(0,limit).map(q=>{
  const row=history[q.id];
  const date=new Date(row[0]).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  return `<button type="button" data-bq="detail" data-id="${q.id}" class="bq-item">${subjectLine(q,names)}
   <span class="bq-excerpt">${esc(q.prompt)}</span>
   <span class="bq-meta"><strong class="${solved(q,row)?'good':'miss'}">${status(q,row)}</strong> · ${date} · ${row[2]===1?'1 tentativa':fmt(row[2])+' tentativas'}</span>${nextIcon}</button>`;
 }).join('');
 return '<div class="bq-list-tools"><span>Última resposta por questão</span>'+select+'</div>'+
  (buttons||'<div class="sm-sheet"><p>'+(rows.length?'Nenhuma questão com esse resultado.':'Suas respostas e correções vão aparecer aqui.')+'</p><button type="button" class="sm-primary" data-bq="practice">Praticar</button></div>')+
  (matches.length>limit?'<button class="sm-create" data-bq="more" type="button">Mostrar mais</button>':'');
}
let cataloguePromise,session;
async function mount(host,data,names){
 const owner=data.owner();
 cataloguePromise??=collect(data).catch(error=>{cataloguePromise=null;throw error});
 const catalog=await cataloguePromise;
 if(!host.isConnected||owner!==data.owner())return;
 const history=data.history(),all=[...catalog.values()];
 if(!session||owner!==session.owner)session={owner,mode:'choice',subject:'',queue:[],current:null,row:null,draft:'',comparison:null};
 const state=session;
 let historyOpen=false,detail=null,filter='all',limit=20,returnY=0;
 function filtered(){return all.filter(q=>(!state.subject||q.subject===state.subject)&&(historyOpen||!!q.model===(state.mode==='essay')))}
 function setCurrent(q){
  state.current=q;state.row=null;state.comparison=null;state.draft='';
 }
 function next(){
  if(!state.queue.length)state.queue=deck(filtered(),history,state.current?.id);
  setCurrent(state.queue.shift());
 }
 function record(index){
  const q=state.current;
  if(state.row||!q||owner!==data.owner())return;
  const row=[Date.now(),index,(history[q.id]?.[2]||0)+1];
  if(q.model&&state.comparison)row.push(state.comparison);
  if(!data.record(owner,q.id,row))return;
  history[q.id]=state.row=row;
  render('.bq-result');
 }
 function render(focus){
  if(!host.isConnected||owner!==data.owner())return;
  const list=filtered();
  const number=Object.keys(history).filter(k=>catalog.has(k)).length;
  const subjects=Object.keys(names).map(k=>option(k,names[k][2],state.subject)).join('');
  const selectors='<div class="bq-controls"><select aria-label="Disciplina" data-bq-filter="subject">'+option('','Todas as disciplinas',state.subject)+subjects+'</select>'+
   (historyOpen?'':'<select aria-label="Formato" data-bq-filter="mode">'+option('choice','Objetivas',state.mode)+option('essay','Discursivas',state.mode)+'</select>')+'</div>';
  const inner=historyOpen?(detail?sheet(detail,names,history[detail.id],null,true):historyList(list,history,names,filter,limit)):
   '<div class="bq-progress">'+fmt(list.filter(q=>history[q.id]).length)+' de '+fmt(list.length)+' respondidas</div>'+sheet(state.current,names,state.row,state.comparison);
  host.innerHTML=`<header><h1>Banco de questões</h1></header>
   <div class="bq-tabs" role="group" aria-label="Banco de questões">
   <button type="button" data-bq="practice" aria-pressed="${!historyOpen}">Praticar</button>
   <button type="button" data-bq="history" aria-pressed="${historyOpen}">Respondidas <span>${fmt(number)}</span></button></div>
   ${detail?'':selectors}${inner}
   <div class="bq-hint">${owner==='guest-session'?'O histórico de visitante fica neste navegador.':'O histórico fica vinculado ao seu perfil.'}</div>`;
  const text=host.querySelector('textarea');if(text)text.value=state.draft;
  if(focus){
   const element=host.querySelector(focus);
   element?.focus({preventScroll:true});
   const rect=element?.getBoundingClientRect();
   if(rect&&(rect.top<98||rect.bottom>window.innerHeight-55))element.scrollIntoView({block:'start',behavior:'instant'});
  }
 }
 if(!state.current)next();
 if(state.row)state.row=history[state.current.id]||null;
 host.addEventListener('input',event=>{if(event.target.matches('textarea'))state.draft=event.target.value});
 host.addEventListener('change',event=>{
  const key=event.target.dataset.bqFilter;if(!key||owner!==data.owner())return;
  if(key==='result')filter=event.target.value;
  else if(key==='subject'||key==='mode'){
   state[key]=event.target.value;state.queue=[];filter='all';
   if(historyOpen){state.current=null;state.row=null}
   else next();
  }
  limit=20;render('[data-bq-filter="'+key+'"]');
 });
 host.addEventListener('click',event=>{
  const button=event.target.closest('button[data-bq]');
  if(!button||!host.contains(button)||owner!==data.owner())return;
  const action=button.dataset.bq;
  if(action==='history'){
   const restore=!!detail;detail=null;historyOpen=true;render();
   window.scrollTo({top:restore?returnY:0,behavior:'instant'});return;
  }
  if(action==='practice'){
   historyOpen=false;detail=null;if(!state.current)next();
   render();window.scrollTo({top:0,behavior:'instant'});return;
  }
  if(action==='detail'){
   returnY=window.scrollY;detail=catalog.get(button.dataset.id);
   render('.bq-prompt');window.scrollTo({top:0,behavior:'instant'});return;
  }
  if(action==='more'){limit+=20;render();return}
  if(action==='repeat'&&detail){
   state.mode=detail.model?'essay':'choice';
   setCurrent(detail);state.queue=[];historyOpen=false;detail=null;
   render('.bq-prompt');return;
  }
  if(historyOpen)return;
  const q=state.current;
  if(action==='next'){next();render('.bq-prompt')}
  else if(action==='answer'&&q.options?.[Number(button.dataset.choice)])record(Number(button.dataset.choice));
  else if(action==='compare'&&q.model){state.comparison=state.draft.trim();render('.bq-note')}
  else if((action==='right'||action==='wrong')&&q.model&&state.comparison!==null)record(action==='right'?1:0);
 });
 render();
}

window.PsicoQuestionBank=Object.freeze({mount,collect,deck,sheet,stamp});
})();
