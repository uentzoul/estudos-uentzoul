// Uma edição por conjunto de respostas. A ordem das alternativas é estável entre acessos.
window.PsicoSimulados=(()=>{
 'use strict';
 const edition='conceitos-01';
 const titles={
 "avaliacao": [
  "Avaliação e devolutiva",
  "Seleção e documentos psicológicos",
  "Avaliação no hospital",
  "Perícia e parecer psicológico",
  "Ética e evidências"
 ],
 "desenvolvimento": [
  "Desenvolvimento e ciclo vital",
  "Gestação e primeira infância",
  "Desenvolvimento na infância",
  "Adolescência e vida adulta",
  "Envelhecimento e luto"
 ],
 "direitos": [
  "Fundamentos dos direitos humanos",
  "Universalidade e cultura",
  "Interseccionalidade e poder",
  "Ditadura, memória e reparação",
  "Políticas públicas e Agenda 2030"
 ],
 "epistemologia": [
  "Conhecimento e evidência",
  "Do mito ao logos",
  "Ciência moderna e positivismo",
  "Popper, Kuhn e Lakatos",
  "Métodos de pesquisa"
 ],
 "familia": [
  "Divórcio e reorganização familiar",
  "Vínculos, adoção e segredos",
  "Violência e proteção",
  "Perdas, cuidado e redes",
  "Família e instituições"
 ],
 "grupos": [
  "Moreno e a sociometria",
  "Psicodrama e sociodrama",
  "As atitudes de Rogers",
  "Processo no grupo de encontro",
  "Moreno e Rogers no filme"
 ],
 "historia": [
  "Historiografia da Psicologia",
  "Alma, corpo e experiência",
  "Laboratório, escolas e Gestalt",
  "Abordagens da Psicologia",
  "Psicologia no Brasil e na PUCRS"
 ],
 "meta": [
  "As duas tópicas de Freud",
  "Ego, superego e identificação",
  "Édipo e sexualidade infantil",
  "Os quatro termos da pulsão",
  "Dualismos pulsionais e narcisismo"
 ],
 "processos": [
  "Sensação e percepção",
  "Atenção e representação mental",
  "Sistemas de memória",
  "Funções executivas",
  "Julgamento e solução de problemas"
 ],
 "profissao": [
  "Psicologia e pesquisa científica",
  "Ética, Kant e Nietzsche",
  "Sigilo e responsabilidade ética",
  "Áreas de atuação",
  "Formação e compromisso social"
 ],
 "social": [
  "Subjetividade e identidade",
  "Martín-Baró e libertação",
  "Raça, gênero e desigualdade",
  "Colonialismo digital",
  "Algoritmos e polarização"
 ],
 "sociocognitivas": [
  "Esquemas e assimilação",
  "Equilibração e ação",
  "Estágios e operações",
  "Vygotsky e a mediação",
  "Desenvolvimento e aprendizagem"
 ],
 "tcc": [
  "Ellis e o modelo ABC",
  "Beck e os níveis de cognição",
  "Young e a terapia do esquema",
  "ACT e flexibilidade psicológica",
  "Modelos e processos de mudança"
 ]
};
 const previousTitles={
 "avaliacao": [
  "A conversa de devolução",
  "Seleção e trabalho em equipe",
  "Avaliação no hospital",
  "A perícia e seus limites",
  "Ética, pesquisa e evidências"
 ],
 "desenvolvimento": [
  "O que muda ao longo da vida?",
  "Da gestação aos primeiros vínculos",
  "Brincar, aprender e conviver",
  "Identidade, vínculos e trabalho",
  "Envelhecimento, perdas e luto"
 ],
 "direitos": [
  "Quem tem direitos?",
  "Cultura, diferença e diálogo",
  "Como as desigualdades se cruzam",
  "Ditadura, memória e reparação",
  "Políticas públicas e Agenda 2030"
 ],
 "epistemologia": [
  "O que conta como evidência?",
  "Do mito à investigação",
  "Método e ciência moderna",
  "Quando uma teoria muda?",
  "Qual método responde melhor?"
 ],
 "familia": [
  "Duas casas, novos acordos",
  "Pertencimento e histórias de vida",
  "Violência, escuta e proteção",
  "Perdas e redes de cuidado",
  "Família na escola e nos serviços"
 ],
 "grupos": [
  "Moreno e as escolhas do grupo",
  "Psicodrama em ação",
  "Rogers e a escuta no grupo",
  "O grupo de encontro por dentro",
  "Escritores da Liberdade"
 ],
 "historia": [
  "Quem conta essa história?",
  "Alma, corpo e experiência",
  "Laboratório e percepção",
  "Escolas em diálogo",
  "Da PUCRS à profissão no Brasil"
 ],
 "meta": [
  "Dois mapas da mente",
  "Desejo, culpa e escolhas",
  "Édipo, vínculos e limites",
  "As quatro faces da pulsão",
  "Por que Freud mudou de modelo?"
 ],
 "processos": [
  "Do estímulo à percepção",
  "Onde está a atenção?",
  "O que fica na memória?",
  "Planejar, mudar e inibir",
  "Decisões e soluções"
 ],
 "profissao": [
  "Da intuição à pesquisa",
  "Como julgar uma escolha?",
  "Sigilo nas decisões do dia a dia",
  "Onde a Psicologia atua",
  "Formação e compromisso social"
 ],
 "social": [
  "Como a experiência nos forma",
  "Martín-Baró e a vida pública",
  "Raça, identidade e desigualdade",
  "Poder e tecnologia digital",
  "O que o feed mostra e esconde"
 ],
 "sociocognitivas": [
  "Como construímos uma ideia?",
  "Da surpresa à descoberta",
  "A lógica por trás da resposta",
  "Linguagem, cultura e mediação",
  "Da ajuda à autonomia"
 ],
 "tcc": [
  "Ellis e as regras que nos pesam",
  "Beck e o teste de previsões",
  "Esquemas e formas de proteção",
  "ACT na vida cotidiana",
  "Como escolher o foco da mudança?"
 ]
}; // catálogo
 const pending=new Map(),failures=new Set();
 const letters='ABCD';
 const two=n=>String(n).padStart(2,'0');
 const answered=(q,a)=>String(a[q.id]??'').trim()!=='';
 const count=(exam,a)=>exam.questions.filter(q=>answered(q,a)).length;
 function install(db){
  for(const subject of Object.keys(db.subjects)){
   if(!titles[subject])continue;
   for(const [version,names] of [[edition,titles],['pratica-01',previousTitles]]){
    names[subject].forEach((title,i)=>{
     const id=version+'-'+subject+'-'+(i+1);
     if(db.exams.some(e=>e.id===id))return;
     db.exams.push({id,subject,model:i+1,title,practice:true,archived:version!==edition,
      questions:Array.from({length:8},(_,j)=>({id:id+'-q'+(j+1),type:'choice'}))});
    });
   }
  }
 }
 function shuffle(list,key){
  let state=97;
  for(const c of key)state=(Math.imul(state,31)+c.charCodeAt(0))>>>0;
  for(let i=list.length-1;i>0;i--){
   state^=state<<13;state^=state>>>17;state^=state<<5;state>>>=0;
   const j=Math.floor((state/4294967296)*(i+1));
   [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
 }
 function prepare(exam,block){
  if(block.title!==exam.title||block.items.length!==exam.questions.length)throw Error('Edição incompatível');
  const order=shuffle([0,1,2,3],exam.subject+'#'+(exam.model*7493));
  const key=shuffle([0,1,2,3,...order.slice(0,3),order[exam.model%4]],exam.id+'-ordem');
  const questions=block.items.map(([concept,prompt,correct,b,c,d,comment],i)=>{
   const {id,type}=exam.questions[i],answer=key[i];
   const texts=shuffle([b,c,d],id);
   texts.splice(answer,0,correct);
   if(!comment||!prompt||texts.some(t=>!t)||new Set(texts).size!==4)throw Error('Item incompleto');
   return {id,type,concept,prompt,options:texts.map(text=>({text})),answer,comment};
  });
  return {questions,source:block.source,reflection:block.reflection,loaded:true};
 }
 // Só a disciplina aberta baixa questões. Não substitua dados de uma tentativa em andamento.
 function loadKey(subject,archived){return archived?'pratica-01-'+subject:subject}
 function load(db,subject,archived=false){
  const key=loadKey(subject,archived);
  const exams=db.exams.filter(e=>e.practice&&e.subject===subject&&e.archived===archived);
  if(!exams.length||exams[0].loaded)return Promise.resolve();
  if(pending.has(key))return pending.get(key);
  const url=archived?'simulados/'+subject+'.json?v=pratica-01':'simulados/conceitos/'+subject+'.json?v='+edition;
  const task=fetch(url,{signal:AbortSignal.timeout?.(18000)})
   .then(r=>{if(!r.ok)throw Error('Arquivo indisponível');return r.json()})
   .then(blocks=>{
    const built=exams.map(e=>prepare(e,blocks[e.model-1]));
    exams.forEach((e,i)=>Object.assign(e,built[i]));
    failures.delete(key);
   }).catch(()=>failures.add(key)).finally(()=>pending.delete(key));
  pending.set(key,task);
  return task;
 }
 const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
 function cover(n){
  const repeat=(length,fn)=>Array.from({length},(_,i)=>fn(i)).join('');
  const illustrations=[
   ()=>repeat(10,i=>`<path d="M${9+i*5} 97V52a${51-i*5} ${51-i*5} 0 0 1 ${102-i*10} 0v45"/>`)+'<circle cx="60" cy="58" r="9" fill="currentColor"/>',
   ()=>repeat(13,i=>`<ellipse cx="60" cy="50" rx="45" ry="21" transform="rotate(${i*14} 60 50)"/>`)+'<circle cx="60" cy="50" r="6" fill="currentColor"/>',
   ()=>repeat(13,i=>`<path d="M3 ${42+i*4}Q33 ${-9+i*6} 59 ${38+i*4}T118 ${20+i*5}"/>`)+'<circle cx="77" cy="24" r="14" fill="currentColor" opacity=".72"/>',
   ()=>repeat(8,i=>`<circle cx="${42+i*2}" cy="50" r="${39-i*4}"/><circle cx="${78-i*2}" cy="50" r="${39-i*4}"/>`),
   ()=>repeat(11,i=>`<path transform="rotate(${i*7} 60 50)" d="M60 4 107 50 60 96 13 50Z"/>`)+'<circle cx="60" cy="50" r="14" fill="currentColor"/>'
  ];
  return `<svg class="sm-art" aria-hidden="true" viewBox="0 0 120 100" stroke="currentColor" stroke-width="1.3" fill="none">${illustrations[(n-1)%5]()}</svg>`;
 }
 function card(e,store,esc){
  const result=store.results[e.id],answers=store.answers[e.id],n=count(e,answers||{});
  const state=result?'done':answers?'active':'new';
  const info=result?(result.total?result.correct+' de '+result.total+' acertos':'Entregue'):answers?n+' de '+e.questions.length+' respondidas':e.questions.length+' questões';
  const action=result?'Ver correção':answers?'Continuar':'Começar';
  const status=result?'Concluído':answers?'Em andamento':'Simulado '+two(e.model);
  return `<button type="button" class="sm-card" data-status="${state}" data-action="test:${esc(e.id)}">
   <span class="sm-top"><span>${status}</span>${e.practice?cover(e.model):''}</span>
   <strong>${esc(e.title)}</strong><span class="sm-info">${info}</span>
   <span class="sm-open">${action}${arrow}</span></button>`;
 }
 function library(ready,archived,created,logged,store,esc){
  const done=ready.filter(e=>store.results[e.id]).length;
  const cards=rows=>rows.map(e=>card(e,store,esc)).join('');
  return `<section class="section sm-library" id="tests">
   <div class="sm-heading"><div><h2>Simulados</h2>${ready.length?`<span>${done} de ${ready.length} concluídos</span>`:''}</div>
    <button class="sm-create" type="button" data-action="${logged?'subjectCreateExam':'tz-login'}">＋ Criar simulado</button></div>
   ${ready.length?`<div class="sm-grid subject-sim-ready">${cards(ready)}</div>`:'<p class="sm-info">Ainda não há simulados prontos nesta disciplina.</p>'}
   ${created?`<div class="sm-created"><h3>Meus simulados e compartilhados</h3>${created}</div>`:''}
   ${archived.length?`<details class="sm-details"><summary>Versões anteriores · ${archived.length}</summary><div class="sm-grid">${cards(archived)}</div></details>`:''}
   ${ready.length?`<details class="sm-details"><summary>Sobre as questões e a correção</summary><p>São exercícios autorais baseados nos temas e materiais da disciplina. Cada questão tem uma resposta correta. Após a entrega, confira a explicação e experimente um desafio de escrita opcional, sem nota.</p><p>As referências aparecem na correção de cada simulado. As questões não são provas oficiais nem previsões de avaliação.</p></details>`:''}
  </section>`;
 }
 function test(exam,store,esc){
  const {id,subject,questions,title}=exam,answers=store.answers[id]||{},result=store.results[id];
  const back=`<button type="button" class="sm-back" data-action="subjectTests:${subject}">← Voltar aos simulados</button>`;
  if(!exam.loaded)return back+(failures.has(loadKey(subject,exam.archived))?'<div class="sm-sheet" role="alert">Não foi possível abrir as questões. <button class="sm-primary" data-sm-retry>Tentar de novo</button></div>':'<p role="status">Abrindo questões…</p>');
  const heading=`<div class="sm-kicker">Simulado ${two(exam.model)}</div><h1>${esc(title)}</h1>`;
  if(result)return back+review(exam,answers,result,esc,heading);
  const pos=Number(answers._page)||0,i=questions[pos]?pos:0,q=questions[i],total=questions.length,n=count(exam,answers);
  const steps=questions.map((x,j)=>`<button type="button" data-sm-page="${j}" aria-label="Questão ${j+1}${answered(x,answers)?', respondida':''}" class="${answered(x,answers)?'filled':''}" ${i===j?'aria-current="step"':''}>${j+1}</button>`).join('');
  return `<div class="sm-reader">${back}<header>${heading}</header>
   <div class="sm-tracker"><nav aria-label="Questões">${steps}</nav><span aria-live="polite" class="sm-count">${n} de ${total} respondidas</span></div>
   <article class="sm-sheet" id="q-${q.id}"><fieldset>
   <legend tabindex="-1"><span class="sm-kicker">Questão ${two(i+1)}</span>${esc(q.prompt)}</legend>
   ${q.options.map((o,j)=>`<label class="sm-choice"><input type="radio" data-qid="${q.id}" name="${q.id}" value="${j}" ${String(answers[q.id])===String(j)?'checked':''}><b>${letters[j]}</b><span>${esc(o.text)}</span></label>`).join('')}
   </fieldset><footer><button type="button" class="sm-back" data-sm-page="${i-1}" ${i?'':'disabled'}>← Anterior</button>
   ${i<total-1&&n<total?`<button type="button" class="sm-primary" data-sm-page="${i+1}">Próxima ${arrow}</button>`:
    `<button type="button" class="sm-primary" data-action="submit:${id}">Entregar e corrigir</button>`}</footer></article></div>`;
 }
 function review(exam,answers,result,esc,heading){
  const [challenge,model]=exam.reflection;
  const missed=exam.questions.filter(q=>String(answers[q.id])!==String(q.answer));
  return `<div class="sm-reader sm-review"><header>${heading}</header>
  <div class="sm-summary"><strong>${result.correct} de ${result.total} acertos</strong>
  <button type="button" data-action="print" class="sm-back">Imprimir correção</button></div>
  ${missed.length?`<p class="sm-guide">Comece a revisão por <b>${esc(missed[0].concept)}</b>.</p><button type="button" data-sm-filter aria-pressed="false" class="sm-create">Mostrar só os erros (${missed.length})</button>`:''}
  ${exam.questions.map((q,i)=>{
   const selected=answers[q.id],ok=String(selected)===String(q.answer);
   return `<article id="q-${q.id}" class="sm-sheet" data-correct="${ok}">
   <div class="sm-kicker">${two(i+1)} · ${ok?'Acertou':'Revisar'} · ${esc(q.concept)}</div>
   <h2>${esc(q.prompt)}</h2>
   ${q.options.map((o,j)=>`<div class="sm-answer ${j===q.answer?'good':String(j)===String(selected)?'miss':''}"><b>${letters[j]}</b><span>${esc(o.text)}${j===q.answer?`<small>${ok?'Sua resposta · Correta':'Resposta correta'}</small>`:String(j)===String(selected)?'<small>Sua resposta</small>':''}</span></div>`).join('')}
   <p><strong>Por quê?</strong> ${esc(q.comment)}</p></article>`;
  }).join('')}
  <section class="sm-sheet"><div class="sm-kicker">Desafio opcional · sem nota</div><h2>${esc(challenge)}</h2>
  <textarea rows="3" aria-label="Resposta ao desafio opcional" placeholder="Escreva com suas palavras" data-sm-note maxlength="3000">${esc(answers._note||'')}</textarea>
  <details class="sm-details"><summary>Comparar com uma resposta possível</summary><p>${esc(model)}</p></details></section>
  <p class="sm-basis"><strong>Para aprofundar</strong> · ${esc(exam.source)}</p><button class="sm-primary" data-action="subjectTests:${exam.subject}">Voltar aos simulados</button></div>`;
 }
 return {install,load,loadKey,failures,card,library,test,count};
})();
