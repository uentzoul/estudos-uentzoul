/* PsicoTeca · Laboratório. Uma experiência ativa por vez. */
(()=>{
'use strict';
const studies={
 atencao:{
  title:'A travessia',field:'Percepção',by:'Simons e Chabris · 1999',time:2,
  text:'Acompanhe o voo das andorinhas. Quantas vão cruzar a linha dourada?',
  heading:'O que passa pelo nosso campo de visão?',
  original:'Simons e Chabris pediram a participantes que acompanhassem passes de bola em vídeo. Durante a contagem, algo inesperado atravessava a cena. Mesmo olhando para a tela, parte das pessoas não relatou o evento. O fenômeno é chamado de cegueira por desatenção.',
  change:'Os passes dão lugar a trajetórias de aves. O episódio tem uma contagem verificável e pode ser revisto. A questão central é como selecionar uma tarefa muda o que chega à consciência.',
  caution:'A surpresa só vale na primeira exposição. Saber o que procurar, repetir a cena ou mudar de tela altera a tarefa. Acertar a contagem e perceber o evento são duas medidas distintas.',
  refs:[['Simons e Chabris (1999). Gorillas in our midst. Perception, 28, 1059–1074.','https://pubmed.ncbi.nlm.nih.gov/10694957/']]
 },
 stroop:{
  title:'Tinta e palavra',field:'Atenção seletiva',by:'Stroop · 1935',time:2,hue:'#faa8ab',
  text:'Responda pela cor da tinta enquanto a leitura disputa sua atenção.',
  heading:'Quando ler atrapalha',
  original:'Stroop comparou o tempo de nomear cores em figuras com o de nomear a tinta de palavras que indicavam outras cores. Em média, a segunda tarefa foi mais lenta. Ele também investigou a interferência no sentido inverso.',
  change:'Aqui você toca ou usa teclas. Há palavras congruentes, incongruentes e uma referência neutra de círculos. Cada cor aparece igualmente em cada condição. O tempo é medido por item, da apresentação até a resposta.',
  caution:'A diferença entre incongruente e neutra estima um custo de interferência. Comparar apenas com a condição congruente pode misturar esse custo com a facilitação da leitura. Considere também os erros. Tela, dispositivo, treino e poucas tentativas afetam o resultado.',
  refs:[['Stroop (1935). Studies of interference in serial verbal reactions. Journal of Experimental Psychology, 18, 643–662.','https://psychclassics.yorku.ca/Stroop/'],['MacLeod (1991). Half a century of research on the Stroop effect. Psychological Bulletin, 109, 163–203.','https://pubmed.ncbi.nlm.nih.gov/2034749/']]
 },
 pavlov:{
  title:'Antes da comida',field:'Condicionamento clássico',by:'Pavlov · 1927',time:3,hue:'#efc38c',
  text:'Combine sinais e alimento. Observe quando o cão começa a antecipar o que vem depois.',
  heading:'Como um sinal ganha significado?',
  original:'Nos estudos de Pavlov, estímulos como o som de um metrônomo eram apresentados em relação temporal com a comida. Depois de pareamentos, o sinal podia provocar salivação antes da chegada do alimento.',
  change:'Você escolhe as apresentações. A salivação diante da comida ilustra a resposta incondicionada. A antecipação ao sinal representa a resposta condicionada. O cálculo foi inspirado no modelo de aprendizagem por erro de previsão de Rescorla e Wagner.',
  caution:'Os valores são simulados. Cada sinal tem força própria e avança 40% da distância até o alvo de cada tentativa. A regra não simula todos os fenômenos do condicionamento. A redução da resposta na extinção não prova que a aprendizagem anterior foi apagada.',
  refs:[['Pavlov (1927). Conditioned Reflexes. Aula II, formação de reflexos condicionados.','https://psychclassics.yorku.ca/Pavlov/lecture2.htm'],['Pavlov (1927). Aula IV, extinção e inibição.','https://psychclassics.yorku.ca/Pavlov/lecture4.htm'],['Rescorla e Wagner (1972). A theory of Pavlovian conditioning.','https://bpb-us-w2.wpmucdn.com/about.illinoisstate.edu/dist/6/45/files/2021/01/RescorlaWagner.1972.pdf']]
 },
 asch:{
  title:'Linhas em consenso',field:'Psicologia social',by:'Asch · 1956',time:3,hue:'#accedf',
  text:'Compare segmentos de reta e veja como seu julgamento muda depois de ver os votos do grupo.',
  heading:'O peso da unanimidade',
  original:'Asch comparou julgamentos de comprimentos na presença de uma maioria que dava respostas combinadas. Em parte dos ensaios, a maioria dava a mesma resposta incorreta. Um dissidente podia reduzir a pressão da unanimidade.',
  change:'Você responde em particular e depois vê votos programados. Essa primeira escolha torna visível uma eventual mudança. As condições incluem maioria unânime e maioria com uma voz divergente.',
  caution:'A presença de colegas reais e a resposta em público foram substituídas por uma simulação explícita. Mudar de opção pode refletir dúvida, uma nova comparação ou influência social. Não é possível atribuir um motivo apenas pelos cliques.',
  refs:[['Asch (1956). Studies of independence and conformity I. Psychological Monographs, 70(9), 1–70.','https://doi.org/10.1037/h0093718'],['Asch (1955). Opinions and Social Pressure. Scientific American, 193(5), 31–35.','https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Influence_Compliance/Asch_1955_Opinions_and_social_pressure.pdf']]
 },
 piaget:{
  title:'O que muda de forma?',field:'Desenvolvimento',by:'Piaget e Szemińska · 1941',time:3,hue:'#80ddd9',
  text:'Mude a largura do recipiente e faça uma previsão antes de transferir o líquido.',
  heading:'Conservar é coordenar dimensões',
  original:'Piaget e Szemińska investigaram como crianças justificavam julgamentos de quantidade após transformações perceptivas. Na tarefa com líquidos, a altura pode dominar a comparação e deixar a largura em segundo plano.',
  change:'Você pode modificar a geometria, prever o nível e verificar a quantidade transferida. Observe o que acontece quando a transformação é revertida. Distinguir altura, largura e quantidade ajuda a explicar a compensação.',
  caution:'Esta é uma demonstração geométrica. Uma resposta não permite determinar um estágio de desenvolvimento. A maneira de fazer e repetir a pergunta também pode afetar o julgamento, como estudaram Samuel e Bryant.',
  refs:[['Piaget e Szemińska (1941). La genèse du nombre chez l’enfant, capítulo I.','https://www.unige.ch/piaget/piaget1941GNE'],['Samuel e Bryant (1984). Asking only one question in the conservation experiment.','https://doi.org/10.1111/j.1469-7610.1984.tb00152.x']]
 },
 skinner:{
  title:'O pombo mecânico',field:'Condicionamento operante',by:'Ferster e Skinner · 1957',time:3,hue:'#f8cd78',
  text:'Descubra a regra escondida entre seus toques e o canto de um autômato.',
  heading:'Quando uma resposta produz um efeito?',
  original:'Ferster e Skinner investigaram como diferentes regras de apresentação de reforçadores se relacionam com o padrão de respostas. Nos esquemas de razão, importa o número de respostas. Nos de intervalo, é preciso que passe um tempo até que uma resposta produza o efeito.',
  change:'O participante opera a máquina. O canto do pombo marca uma consequência programada, permitindo comparar padrões de contagem e de tempo. A regra deve ser inferida observando os próprios resultados.',
  caution:'Uma consequência só é reforçadora se aumentar a probabilidade futura da resposta nas condições avaliadas. Descobrir uma regra em rodadas curtas difere do treino prolongado de animais nos estudos originais.',
  refs:[['Ferster e Skinner (1957). Schedules of Reinforcement. B. F. Skinner Foundation.','https://www.bfskinner.org/product/schedules-of-reinforcement/']]
 },
 milgram:{
  title:'Sala de controle',field:'Autoridade e ética',by:'Milgram · 1965',time:4,hue:'#d8bdfd',
  text:'Altere a posição dos participantes e compare previsões com os dados históricos.',
  heading:'O que muda quando a situação muda?',
  original:'Em pesquisas sobre obediência, participantes acreditavam administrar choques a outra pessoa sob orientação de um pesquisador. Os choques destinados ao aprendiz eram simulados. Houve engano, pressão para continuar e sofrimento real para participantes.',
  change:'Aqui você investiga a montagem das salas e os resultados de grupos históricos. Cada comparação usa condições publicadas. O desfecho é quantas pessoas chegaram ao último nível do painel.',
  caution:'As séries usaram grupos e procedimentos distintos. Cada comparação precisa de sua própria condição de referência. Esses dados não estimam como você ou uma população atual agiria. O direito de interromper a participação é parte central da discussão ética.',
  refs:[['Milgram (1965). Some Conditions of Obedience and Disobedience to Authority. Human Relations, 18, 57–76. PDF · MIT','https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Influence_Compliance/Milgram_Some_Conditions_of_Obedience_and_Disobedience_to_Authority.pdf'],['Milgram (1965). Liberating Effects of Group Pressure. Journal of Personality and Social Psychology, 1, 127–134. PDF · University of Sussex','https://users.sussex.ac.uk/~grahamh/RM1web/Classic%20papers/Milgram1965.pdf']]
 }
};
const paths={
 book:'M5 3h14v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 16a2 2 0 0 1 2-2h14M8 7h7m-7 4h4',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3.5 2',
 right:'M4 12h16m-6-6 6 6-6 6',left:'M20 12H4m6-6-6 6 6 6',
 x:'M6 6l12 12M18 6 6 18',external:'M14 4h6v6M20 4 10 14M10 5H4v15h15v-6',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9 4v-4m0-4v.3'
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const factories=new Map(), pending=new Map();
let active=null;
const saved=new Map();
const owned=id=>Object.prototype.hasOwnProperty.call(studies,id);
function records(key){
 if(!saved.has(key)){
  let list=[];
  try{const a=JSON.parse(sessionStorage.getItem(key));if(Array.isArray(a))list=a.filter(x=>x&&owned(x.id)&&typeof x.summary==='string'&&Number.isFinite(x.date)).slice(0,70)}catch{}
  saved.set(key,list);
 }
 return saved.get(key);
}
function save(key,a){
 const rows=a.slice(0,70);
 saved.set(key,rows);
 try{if(rows.length)sessionStorage.setItem(key,JSON.stringify(rows));else sessionStorage.removeItem(key)}catch{}
}
function script(id){
 if(factories.has(id))return Promise.resolve(factories.get(id));
 if(!pending.has(id))pending.set(id,new Promise((resolve,reject)=>{
  const el=document.createElement('script');
  el.src='laboratorio/'+id+'.js?v=20261221-l1';
  el.onload=()=>factories.has(id)?resolve(factories.get(id)):reject(new Error(id));
  el.onerror=()=>{el.remove();reject(new Error(id))};
  document.head.appendChild(el);
 }).finally(()=>pending.delete(id)));
 return pending.get(id);
}
function dialog(a,title,body){
 if(a!==active||a.host.querySelector('dialog[open]'))return;
 a.stage?.dispatchEvent(new Event('labpause'));
 const d=document.createElement('dialog');
 d.className='lab-dialog';d.setAttribute('aria-label',title);
 d.innerHTML=`<header><span class="lab-eyebrow">${title}</span><button class="lab-x" aria-label="Fechar">${icon('x')}</button></header><div class="lab-dialog-body">${body}</div>`;
 a.host.appendChild(d);
 d.addEventListener('click',ev=>{const r=d.getBoundingClientRect();
  if(ev.target.closest('.lab-x')||(ev.target===d&&(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)))d.close()});
 d.addEventListener('close',()=>d.remove(),{once:true});
 d.showModal();return d;
}
function sources(a){
 const s=studies[a.id];
 const spoiler=a.id==='atencao'&&!records(a.key).some(r=>r.id===a.id);
 const inside=`<small class="lab-eyebrow">${s.by}</small><h2>${s.heading}</h2><p>${s.original}</p><h3>Como adaptamos</h3><p>${s.change}</p><h3>O que dá pra concluir?</h3><p>${s.caution}</p>
 <h3>Referências</h3>${s.refs.map(([name,href])=>`<a target="_blank" rel="noopener noreferrer" href="${esc(href)}">${icon('external')}${esc(name)}</a>`).join('')}`;
 dialog(a,'Sobre o estudo',spoiler?`<h2>Antes de ler</h2><p>Conhecer a pesquisa pode mudar sua primeira experiência. Você pode voltar aqui depois da travessia.</p><details><summary>Ler mesmo assim</summary>${inside}</details>`:inside);
}
function journal(a){
 const logs=records(a.key);
 const d=dialog(a,'Meus registros',`<h2>${logs.length?'Suas rodadas':'Seu caderno de laboratório'}</h2><p>${logs.length?'Os resultados ficam só nesta aba durante a sessão. Você pode guardar uma cópia.':'Ao concluir uma experiência, o resumo aparece aqui. Os registros ficam apenas nesta aba durante a sessão.'}</p>
 ${logs.length?`<div class="lab-controls"><button class="lab-btn" data-download>Baixar registros</button><button class="lab-flat" data-clear>Limpar</button></div>`:''}
 ${logs.map(row=>`<div class="lab-result-entry"><small>${new Date(row.date).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small><b>${studies[row.id].title}</b><p>${esc(row.summary)}</p></div>`).join('')}`);
 d?.querySelector('[data-download]')?.addEventListener('click',()=>{
  const text=logs.map(x=>[studies[x.id].title+' · '+studies[x.id].by,new Date(x.date).toLocaleString('pt-BR'),x.summary,studies[x.id].caution,studies[x.id].refs.map(r=>r.join(' — ')).join('\n')].join('\n')).join('\n\n');
  const url=URL.createObjectURL(new Blob(['PsicoTeca · Laboratório de Psicologia\n\n'+text],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='PsicoTeca-Laboratorio.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
 });
 d?.querySelector('[data-clear]')?.addEventListener('click',ev=>{
  if(!ev.currentTarget.dataset.confirm){ev.currentTarget.dataset.confirm='1';ev.currentTarget.textContent='Confirmar exclusão';return}
  save(a.key,[]);d.close();a.host.querySelectorAll('[data-visited]').forEach(x=>x.remove());
 });
}
const duration=s=>`<span class="lab-dur">${icon('clock')}${s.time} min</span>`;
function gallery(a){
 const cover=studies.atencao;
 const tile=([id,s])=>`<button type="button" class="lab-tile" data-lab="${id}" style="--accent:${s.hue}">
  <span class="lab-art">${window.PsicoLabArt[id]()}${duration(s)}</span>
  <span class="lab-words"><span class="lab-eyebrow">${s.field}</span><strong>${s.title}</strong><span class="lab-desc">${s.text}</span>
  <span class="lab-by"><span class="lab-caption"><span>${s.by}${records(a.key).some(r=>r.id===id)?'<span data-visited> · Feito</span>':''}</span><span class="lab-arrow">${icon('right')}</span></span></span></span></button>`;
 a.host.innerHTML=`<div class="lab-start" tabindex="-1"><div class="lab-row">
 <div class="lab-brand"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="24" cy="24" r="7"/><circle cx="24" cy="24" r="3.2" fill="currentColor"/><ellipse cx="24" cy="24" rx="22" ry="12" transform="rotate(-32 24 24)"/><ellipse cx="24" cy="24" rx="22" ry="12" transform="rotate(32 24 24)"/><circle cx="24" cy="5" r="2" fill="currentColor"/></svg><h1>Laboratório</h1></div>
 <button class="lab-flat" data-log aria-label="Meus registros">${icon('book')}<span>Meus registros</span></button></div>
 <section class="lab-feature"><div class="lab-land" aria-hidden="true">${window.PsicoLabArt.atencao()}</div>
 <div class="lab-feature-text"><div class="lab-eyebrow">Experiência em destaque</div><h2>${cover.title}</h2><p>${cover.text}</p>
 <div class="lab-mode"><button type="button" class="lab-btn" data-lab="atencao">${records(a.key).some(r=>r.id==='atencao')?'Jogar de novo':'Iniciar experiência'} ${icon('right')}</button>${duration(cover)}</div></div></section>
 <div class="lab-gallery-head"><h2>Outros experimentos</h2></div>
 <div class="lab-grid">${Object.entries(studies).slice(1).map(tile).join('')}</div>
 <div class="lab-foot">${icon('info')}<span>Adaptações para estudo. As rodadas não avaliam sua capacidade nem têm valor diagnóstico. Em cada experiência, abra “Sobre o estudo” para consultar o método e as referências.</span></div></div>`;
 a.host.querySelector('[data-log]').onclick=()=>journal(a);
 a.host.querySelectorAll('[data-lab]').forEach(el=>el.onclick=()=>a.navigate(el.dataset.lab));
 a.cleanup=window.PsicoLabArt.motion(a.host,a.reduced);
 a.host.firstElementChild.focus({preventScroll:true});
}
async function experiment(a){
 const s=studies[a.id];
 a.host.innerHTML=`<section class="lab-run" tabindex="-1"><header class="lab-bar">
 <button class="lab-flat" data-lab-back aria-label="Voltar ao laboratório">${icon('left')}<span>Laboratório</span></button>
 <strong>${s.title}</strong><button class="lab-flat" data-sources aria-label="Sobre o estudo">${icon('book')}<span>Sobre o estudo</span></button></header>
 <div class="lab-stage lab-${a.id}"><div class="lab-busy" role="status">Preparando a experiência…</div></div></section>`;
 a.stage=a.host.querySelector('.lab-stage');
 a.host.querySelector('[data-lab-back]').onclick=()=>a.navigate(null);
 a.host.querySelector('[data-sources]').onclick=()=>sources(a);
 a.host.firstElementChild.focus({preventScroll:true});
 try{
  const run=await script(a.id);
  if(active!==a)return;
  const history=records(a.key).filter(r=>r.id===a.id);
  a.stage.replaceChildren();
  a.cleanup=run({root:a.stage,history,esc,signal:a.controller.signal,reduced:a.reduced,sources:()=>sources(a),
   styles(css){const style=document.createElement('style');style.textContent=css;a.host.append(style)},
   finish({summary,data}){
    if(active!==a||!summary)return;
    const row={id:a.id,date:Date.now(),summary:String(summary).slice(0,500),data};
    save(a.key,[row,...records(a.key)]);history.unshift(row);
   }
  });
 }catch(error){
  if(a!==active)return;
  console.warn('Experiência indisponível',error);
  a.stage.innerHTML='<div class="lab-busy" role="alert"><p>Não foi possível abrir a experiência.</p><button class="lab-btn">Tentar novamente</button></div>';
  a.stage.querySelector('button').onclick=()=>{const {host,id,navigate}=a;const parent=host.parentElement;unmount();mount(parent,id,navigate)};
 }
}
function unmount(){
 const a=active;if(!a)return;
 active=null;a.controller.abort();
 try{if(typeof a.cleanup==='function')a.cleanup()}finally{a.host.remove()}
}
function mount(main,id,navigate){
 if(!owned(id))id=null;
 const key='psicoteca:lab:v1:'+(window.uentzoulAIAuth?.user?.()?.id||'visitante');
 if(active&&active.host.isConnected&&active.id===id&&active.key===key)return;
 unmount();
 const host=document.createElement('div');host.id='lab-root';main.replaceChildren(host);
 active={host,id,key,navigate,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches||['minimal','off'].includes(document.documentElement.dataset.psMotion),controller:new AbortController()};
 // Revisão de Férias usa uma camada que preserva o conteúdo de #main.
 window.addEventListener('uentzoul:route',event=>{
  if(event.detail?.page==='vacation')unmount();
 },{signal:active.controller.signal});
 if(id)experiment(active);else gallery(active);
}
window.PsicoLab=Object.freeze({mount,unmount,register(id,factory){if(owned(id))factories.set(id,factory)}});
})();
