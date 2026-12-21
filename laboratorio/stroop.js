/* Tinta e palavra — tarefa de escolha manual, adaptada de Stroop (1935). */
(()=>{
'use strict';
const paints=['Azul','Vermelho','Verde','Amarelo'];
const inks=['#67b6ff','#ff6865','#5de1a0','#ffe172'];
const types=['Neutra','Congruente','Incongruente'];
function shuffle(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
// Dois blocos intercalam todas as combinações de tinta e condição.
// O deslocamento cíclico evita coincidências, sem privilegiar uma palavra.
function design(){
 const shifts=shuffle([1,2,3]),items=[];
 for(let block=0;block<2;block++){
  const group=[];
  for(let ink=0;ink<4;ink++){
   for(let type=0;type<3;type++)group.push({type,ink,word:[-1,ink,(ink+shifts[block])%4][type]});
  }
  items.push(...shuffle(group));
 }
 return items;
}
function summarize(rows){
 const stats=types.map((label,i)=>{
  const list=rows.filter(r=>r.type===i);
  const correct=list.filter(r=>r.ink===r.choice);
  const times=correct.map(r=>r.rt).filter(x=>x>=150&&x<=5000).sort((x,y)=>x-y);
  const n=times.length;
  return {label,errors:list.length-correct.length,excluded:correct.length-n,n,
   median:n?Math.round((times[Math.floor(n/2)]+times[Math.ceil(n/2)-1])/2):null};
 });
 const delta=stats[0].n>=4&&stats[2].n>=4?stats[2].median-stats[0].median:null;
 return {stats,delta};
}
const palette=paints.map((p,i)=>`<button data-ink="${i}" aria-keyshortcuts="${i+1}" style="--st-color:${inks[i]}"><kbd>${i+1}</kbd><i></i>${p}</button>`).join('');
const css=`
.lab-stroop{--paper:#fff0cf;--st-accent:#ed927b}
.st-desk{border-radius:22px;background:radial-gradient(ellipse at 0% 10%,#60314a,transparent 60%),radial-gradient(ellipse at 95% 95%,#493149,transparent 56%),#1b1c31;overflow:hidden;min-height:min(600px,76svh);border:1px solid var(--line);display:grid;align-items:center}
.st-cover{display:grid;grid-template-columns:1.02fr 1fr;gap:5%;padding:5%;align-items:center}
.st-poster{position:relative;isolation:isolate;padding:27% 0;display:grid;place-items:center}
.st-poster:before,.st-poster:after{content:'';position:absolute;inset:7%;border-radius:50%;border:1px solid #ffc47a4a;z-index:-1}
.st-poster:after{inset:9.5%;border:2px dotted #ffd99440}
.st-print{background:var(--paper);border-radius:9px;outline:1px solid #bc8660;outline-offset:-8px;transform:rotate(-11deg);padding:6% 0;text-align:center;width:82%;letter-spacing:-.05em;font:bold 8.4cqw/1 Georgia,serif;color:#ce2b44;text-shadow:.035em .042em #edc09b;box-shadow:-6px 7px #e76160,-11px 14px #ffb863,-16px 21px #67c6ae,-21px 28px #5376bb,-25px 35px 30px #14162780;animation:st-land .65s ease-out}
@keyframes st-land{from{transform:translateY(-24px) rotate(-17deg);opacity:.4}}
.lab-stroop .lab-title{font-size:clamp(30px,4cqw,48px);margin:10px 0 15px}
.st-cover p,.st-end p,.st-message p{font-size:clamp(15px,1.55cqw,18px);line-height:1.5;color:#d1d6e6;margin:12px 0}
.st-cover p b,.st-end p b,.st-message b{color:var(--ink)}
.st-colors{display:flex;flex-wrap:wrap;gap:8px 16px;margin:18px 0;font-size:14px}
.st-colors span,.st-pad button{display:flex;align-items:center;gap:8px}
.st-pad i,.st-colors i{width:15px;height:15px;border-radius:50%;background:var(--st-color);flex:none}
.st-cover .lab-btn{margin-top:11px}
.st-cover small,.st-end small{font-size:13px;line-height:1.55;color:#bec4d7;display:block}
.st-play{background:#141c2e;min-height:0;display:block;padding:clamp(14px,3cqw,36px)}
.st-board{max-width:800px;margin:auto}
.st-play header{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px}
.st-play .lab-flat{min-height:40px;padding:8px 16px;font-size:13px}
.st-progress{display:flex;height:5px;gap:3px;margin:12px 0 0}
.st-progress i{border-radius:2px;background:#303c53;flex:1}
.st-progress i.done{background:var(--gold)}
.st-progress i.current{background:#8497b3}
.st-window{height:clamp(155px,35svh,365px);display:grid;place-items:center;position:relative;background:radial-gradient(ellipse at center,#18243b,#141c2e)}
.st-word{font:750 clamp(32px,11.4cqw,96px)/1 Arial,sans-serif;letter-spacing:-.02em;user-select:none}
.st-word.rest{font:300 37px/1 system-ui;color:#a1a9b9}
.st-instruction{font-size:clamp(14px,2cqw,17px);text-align:center;min-height:2.5em;color:#d8dced;line-height:1.35}
.st-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;user-select:none}
.st-pad button{border:1px solid #ffffff28;border-bottom:3px solid var(--st-color);background:#222e47;justify-content:center;min-height:76px;padding:10px 4px;border-radius:14px;color:var(--ink);font-size:clamp(14px,1.75cqw,17px);font-weight:550}
.st-pad button:active{background:#3a4560}
.st-pad kbd{color:#c3cbe1;border-radius:5px;border:1px solid #ffffff33;font:500 13px/20px system-ui;width:21px;text-align:center}
.st-message{text-align:center;max-width:500px;margin:auto;padding:30px 20px}
.st-message .lab-btn{margin-top:12px}
.st-end{display:grid;grid-template-columns:1fr 1.1fr;gap:5%;padding:5%}
.st-chart{align-self:center;border:1px solid #ffffff24;background:#121a2c;border-radius:18px;padding:clamp(15px,2.45cqw,30px)}
.st-compare,.st-trials{margin:13px 0;display:flex;flex-direction:column;gap:5px}
.st-compare{border:none;width:100%;text-align:left;background:none;border-radius:8px;color:var(--ink);padding:8px 0}
.st-compare>span{display:flex;align-items:center;justify-content:space-between;width:100%;font-size:15px}
.st-compare>i{width:100%;height:9px;border-radius:5px;background:#242f48}
.st-compare>i:before{content:'';display:block;border-radius:5px;background:#798aaa;width:var(--width);height:100%}
.st-compare[aria-pressed=true] b{color:var(--gold)}
.st-compare[aria-pressed=true]>i:before{background:var(--gold)}
.st-trials{padding-top:12px;border-top:1px solid var(--line);font-size:14px}
.st-values{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;font-size:12px}
.st-values span{padding:5px 2px;text-align:center;background:#26334d;border-radius:6px}
.st-values [data-bad]{color:#ffc0af;background:#522f3a}
.st-result{font:400 clamp(40px,5.5cqw,66px)/1.1 var(--serif);color:#ffcf93;margin-top:13px}
@container labpage (max-width:740px){
 .st-cover,.st-end{grid-template-columns:1fr;gap:15px;padding:6%}
 .st-poster{padding:10% 0 15%}
 .st-print{width:66%;font-size:13cqw;box-shadow:-4px 5px #e76160,-8px 10px #ffb863,-12px 15px #67c6ae,-16px 20px #5376bb,-20px 24px 16px #14162770}
 .st-pad kbd{display:none}
 .st-colors{gap:7px 13px;font-size:13px}
 .st-cover p{margin:9px 0}
 .st-pad button{min-height:64px}
 .st-play{padding:15px}
}
@container labpage (max-width:530px){
 .st-pad{grid-template-columns:1fr 1fr}
 .st-instruction{min-height:3.25em}
 .st-pad button{font-size:16px}
 .st-play header{font-size:13px}
 .st-window{height:clamp(120px,30svh,260px)}
}
@media(max-height:520px){
 .st-play{padding:8px 14px}
 .st-window{height:clamp(60px,22svh,119px)}
 .st-word{font-size:min(16svh,9cqw)}
 .st-progress{margin-top:4px}
 .st-instruction{font-size:13px;min-height:25px}
 .st-pad button{min-height:46px}
 .st-pad kbd{display:none}
 .st-play .lab-flat{min-height:33px}
}
`;
window.PsicoLab.register('stroop',ctx=>{
 const {root,signal}=ctx;
 ctx.styles(css);
 const $=q=>root.querySelector(q);
 let mode='intro',training=true,rows=[],index=0,timer,frame,start=0;
 const clear=()=>{clearTimeout(timer);cancelAnimationFrame(frame)};
 function stage(html,extra=''){
  root.innerHTML=`<div class="st-desk ${extra}">${html}</div>`;
  if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start',behavior:'instant'});
 }
 function message(heading,body,action,fn){
  stage(`<div class="st-message"><h2 class="lab-title">${heading}</h2><p>${body}</p><button class="lab-btn">${action}</button></div>`);
  $('.lab-btn').onclick=fn;
 }
 function intro(){
  mode='intro';
  stage(`<div class="st-cover"><div class="st-poster" aria-hidden="true"><div class="st-print">AZUL</div></div>
   <div><div class="lab-eyebrow">Stroop · Atenção seletiva</div><h2 class="lab-title">Qual é a cor da tinta?</h2>
   <p>Aqui a palavra é “azul”, mas está escrita em <b>vermelho</b>. A resposta é <b>Vermelho</b>.</p>
   <p>Toque na cor da tinta ou use as teclas de <b>1 a 4</b>. Se aparecerem círculos, vale a mesma regra.</p>
   <div class="st-colors">${paints.map((p,i)=>`<span><i style="--st-color:${inks[i]}"></i>${p}</span>`).join('')}</div>
   <small>Confira se consegue distinguir as quatro cores na sua tela. O treino tem quatro itens e não entra no resultado.</small>
   <button class="lab-btn">Começar treino</button></div></div>`);
  $('.lab-btn').onclick=()=>begin(true);
 }
 function begin(practice){
  training=practice;index=0;
  rows=practice?[{ink:1,word:0},{ink:2,word:-1},{ink:0,word:0},{ink:3,word:1}]:design();
  board();
 }
 function board(){
  stage(`<div class="st-board"><header><b></b><button class="lab-flat">Pausar</button></header><div class="st-progress">${rows.map(()=>'<i></i>').join('')}</div>
   <div class="st-window"><div class="st-word"></div></div>
   <div class="st-instruction"></div><div class="st-pad">${palette}</div></div>`,'st-play');
  $('.lab-flat').onclick=pause;
  root.querySelectorAll('[data-ink]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.ink)));
  prepare();
 }
 function prepare(){
  mode='waiting';
  $('header b').textContent=(training?'Treino':'Rodada')+' · '+(index+1)+' de '+rows.length;
  root.querySelectorAll('.st-progress i').forEach((bar,i)=>bar.className=i<index?'done':i===index?'current':'');
  const word=$('.st-word');
  word.className='st-word rest';word.textContent='+';word.style.color='';
  $('.st-instruction').textContent='Escolha a cor da tinta';
  timer=setTimeout(()=>{
   frame=requestAnimationFrame(()=>{
    if(document.hidden)return pause();
    const trial=rows[index];
    word.className='st-word';word.style.color=inks[trial.ink];
    word.textContent=trial.word===-1?'●●●●':paints[trial.word].toUpperCase();
    start=performance.now();mode='response';
   });
  },340+Math.floor(Math.random()*161));
 }
 function answer(choice){
  if(mode!=='response')return;
  const rt=Math.round(performance.now()-start);
  mode='feedback';
  const row=rows[index++];
  row.choice=choice;row.rt=rt;
  if(training){
   $('.st-instruction').textContent=choice===row.ink?'Acertou!':'A tinta era '+paints[row.ink].toLowerCase()+'.';
   timer=setTimeout(advance,840);
  }else advance();
 }
 function advance(){
  if(index<rows.length)return prepare();
  if(!training)return results();
  mode='ready';
  const correct=rows.filter(r=>r.ink===r.choice).length;
  message('Treino concluído',`Você acertou <b>${correct} de 4</b>. Agora são 24 itens, sem aviso de acerto ou erro. Responda com rapidez e precisão. Use o mesmo método até o fim.`,'Iniciar rodada',()=>begin(false));
  $('.st-message').insertAdjacentHTML('beforeend',' <button class="lab-flat">Repetir treino</button>');
  $('.lab-flat').onclick=()=>begin(true);
 }
 function pause(){
  if(!['waiting','response','feedback'].includes(mode))return;
  clear();
  // Um item interrompido ainda sem resposta reaparece mais adiante.
  if(mode==='response'&&index<rows.length-1)rows.push(...rows.splice(index,1));
  mode='paused';
  message('Rodada em pausa','Os itens concluídos estão guardados. O tempo que você passar aqui fica fora da medição.','Continuar',()=>index===rows.length?advance():board());
 }
 function results(){
  mode='results';
  const {stats,delta}=summarize(rows);
  const errors=stats.reduce((sum,s)=>sum+s.errors,0);
  const max=Math.max(1,...stats.map(s=>s.median||0));
  const sign=delta===null?'':(delta>0?'+':'')+delta+' ms';
  const explanation=delta===null?'Precisamos de pelo menos quatro tempos válidos em cada uma dessas duas condições para comparar.':delta===0?'Os tempos centrais dos dois grupos coincidiram nesta rodada.':delta>0?'Quando a palavra indicou outra cor, você levou mais tempo para responder do que com os círculos. Essa diferença é compatível com interferência da leitura.':'Nesta rodada, você respondeu mais rápido quando a palavra indicava outra cor do que com os círculos. A interferência esperada não apareceu nos tempos.';
  ctx.finish({summary:`${24-errors} de 24 acertos. ${stats.map(s=>s.label+' '+(s.median===null?'sem mediana':s.median+' ms')).join(' · ')}. ${sign?'Diferença '+sign+'.':''}`,data:{delta,errors}});
  stage(`<div class="st-end"><div>
   <div class="lab-eyebrow">${24-errors} de 24 acertos</div><h2 class="lab-title">Quanto a leitura interferiu?</h2>
   <div class="st-result">${sign||'Dados insuficientes'}</div>
   <small>Mediana incongruente menos mediana neutra</small>
   <p>${explanation}</p>
   <p>Confira também os erros. Responder mais rápido pode custar precisão. Uma rodada curta não mede sua capacidade de atenção.</p>
   <div class="lab-controls"><button class="lab-btn">Nova rodada</button><button class="lab-flat">Ver pesquisa</button></div>
   </div><div class="st-chart"><div class="lab-eyebrow">Tempo por condição</div>
   ${stats.map((s,i)=>`<button class="st-compare" data-stat="${i}"><span><b>${s.label}</b>${s.median===null?'Sem tempo válido':s.median+' ms'}</span><i style="--width:${(s.median||0)*100/max}%"></i><small>${s.n} tempos válidos · ${s.errors} ${s.errors===1?'erro':'erros'}${s.excluded?' · '+s.excluded+' fora da faixa':''}</small></button>`).join('')}
   <div class="st-trials" aria-live="polite"></div><small>Selecione uma barra para rever os oito itens. A mediana é o tempo central dos acertos entre 150 e 5.000 ms. Essa faixa é um critério desta atividade.</small></div></div>`);
  const show=i=>{
   root.querySelectorAll('[data-stat]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.stat===i)));
   $('.st-trials').innerHTML=`<b>${['Círculos coloridos','Palavra e tinta combinam','Palavra e tinta diferentes'][i]}</b><div class="st-values">${rows.filter(row=>row.type===i).map(row=>{
    const wrong=row.ink!==row.choice,excluded=wrong||row.rt<150||row.rt>5000;
    return `<span${excluded?' data-bad':''}>${wrong?'Erro':row.rt+' ms'}</span>`;
   }).join('')}</div>`;
  };
  root.querySelectorAll('[data-stat]').forEach(el=>el.onclick=()=>show(+el.dataset.stat));
  show(2);$('.lab-btn').onclick=()=>begin(false);$('.lab-flat').onclick=ctx.sources;
 }
 window.addEventListener('keydown',ev=>{
  if(ev.repeat||ev.altKey||ev.ctrlKey||ev.metaKey||!['waiting','response'].includes(mode)||document.querySelector('dialog[open]')||ev.target.closest?.('textarea,input,[contenteditable=true]'))return;
  if(/^[1234]$/.test(ev.key)){ev.preventDefault();answer(+ev.key-1)}
  if(ev.key==='Escape')pause();
 },{signal});
 window.addEventListener('blur',pause,{signal});
 root.addEventListener('labpause',pause,{signal});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()},{signal});
 intro();return clear;
});
})();
