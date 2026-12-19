(()=>{
const pages=[
[0,'O que eu fiz de errado?','Lia ensaiou a semana inteira como contar uma boa notícia. Agora, diante de Helena, só consegue olhar para a bolsa.'],
[0,'Lia','Passei na seleção da companhia de dança. Os ensaios começam em março. Eu… acho que vou trancar a faculdade.'],
[0,'No consultório','Helena apoia a caneta no caderno. Por alguns segundos, nenhuma das duas fala.'],
[0,'Lia','Tá bom. Eu sei. Falta só um ano pra me formar. Já vou mandar uma mensagem dizendo que não posso.'],
[0,'Helena','Espera um pouquinho. O que aconteceu entre me contar que passou e decidir recusar a vaga?'],
[0,'Lia','Tu largou a caneta. Eu vi a tua cara. Pensei que, se eu desistisse logo, tu ia parar de me olhar assim.'],
[0,'Helena','Como é esse olhar?'],
[0,'Lia','É como se eu tivesse estragado tudo. E agora eu tenho que descobrir como consertar… Engraçado. Me veio um barulho de talher.'],
[1,'Doze anos antes','Na cozinha de casa, Lia mostra à mãe a ficha de inscrição para a primeira apresentação de dança. O ensaio é na véspera da prova de matemática.'],
[1,'Lia, aos 11 anos','Só precisa assinar aqui, mãe. A professora disse que eu posso abrir o espetáculo.'],
[1,'À mesa','A mãe pousa a colher. Olha para a ficha, depois para Lia. A menina já conhece aquele silêncio.'],
[1,'Lia, aos 11 anos','Deixa. Eu nem queria tanto assim. Vou estudar com a Júlia.'],
[1,'Mãe','Eu sabia que podia contar contigo, filha.'],
[0,'De volta à sessão','Lia olha para o celular. Já tinha escrito “Agradeço a oportunidade, mas…”. Apaga a última palavra.'],
[0,'Lia','Quando eu desistia, minha mãe voltava a falar comigo. E eu acabei de fazer a mesma coisa aqui. Queria que tu voltasse a gostar de mim.'],
[0,'Helena','Eu fiquei em silêncio, sim. E como foi sentir que, pra continuar contando comigo, tu precisava abrir mão dessa vaga?'],
[0,'Lia','Fiquei com raiva de ti. E com medo de dizer isso também.'],
[2,'Na semana seguinte','Helena faz uma pausa. Lia aperta a alça da bolsa. Dessa vez, em vez de se explicar, ela espera.'],
[2,'Lia','Tá acontecendo de novo. Quando tu fica quieta, eu começo a procurar o que eu fiz de errado. Podemos falar disso?'],
[2,'Em que momento apareceu a transferência?','Quando Lia lembrou da mãe ou quando tentou recuperar a aprovação de Helena? Volta à cena da caneta antes de avançar, se quiser.'],
[2,'Transferência','Antes de lembrar da cozinha, Lia já tratava a aprovação de Helena como algo que perderia se escolhesse dançar. Uma expectativa construída em outra relação ganhou vida no vínculo com a analista.'],
[1,'O que se repetiu?','Na cozinha, abrir mão da dança trouxe de volta a proximidade da mãe. Anos depois, diante da analista, Lia tenta garantir essa proximidade do mesmo jeito. A lembrança ajuda a perceber a repetição.'],
[2,'O silêncio foi real','Helena de fato fez uma pausa. O sentido que isso ganhou para Lia é que merece investigação. Um silêncio isolado não prova transferência. A hipótese ganha força com as associações da própria Lia.'],
[2,'Uma mudança pequena','Ainda não sabemos se Lia aceitou a vaga. O que mudou foi que ela conseguiu falar do medo de perder o afeto de Helena enquanto o sentia, ali, com ela.']
];
const navy='#18233d',hair='#101b36',cream='#ffefd6',skin='#db8968';
function person(other,kid,pose){
const face=other?'#af5a49':skin,coat=other?(kid?'#824054':'#253654'):'#b54a42';
return `<g transform="translate(${other?790:210} 459) scale(${other?-1:kid?.76:1} ${!other&&kid?.76:1})">
<path fill="#532e46" d="M-130 0l-25-194q-5-43 45-43h65q31 0 40 45L80 0"/>
<path fill="${navy}" d="M-79-74Q60-88 138-58Q174-54 181 0H-80Z"/>
<g transform="rotate(${pose===1?9:pose===2?-5:0} 0 -120)">
<path fill="${hair}" d="M-69-191Q-112-247-71-299C-60-359 48-361 63-287L23-174Z"/>
${other?'<circle cx="-75" cy="-304" r="42" fill="#101b36"/>':'<path fill="#101b36" d="M-73-295C-144-229-62-217-129-155Q-157-119-98-95L-21-151Z"/>'}
<path fill="${coat}" d="M-88-18L-106-156Q-107-208-36-218L12-224Q65-210 81-168L105-67Z"/>
<path fill="${cream}" d="M-41-218L44-211L42-119Z"/>
<path fill="${face}" d="M-30-265L-33-214L31-179L20-265Z"/>
<path fill="#77384a" opacity=".42" d="M-29-262L22-233V-205Z"/>
<path fill="${face}" d="M-52-286Q-45-326 20-324Q59-320 58-276L67-257L57-254Q53-214 23-221Q-27-228-42-260Q-63-256-60-277Z"/>
<path fill="${hair}" d="M-61-267Q-87-330-16-343Q51-351 62-304Q31-303 12-320Q4-286-40-272L-44-254Z"/>
<circle cx="-48" cy="-258" r="5" fill="#efb968"/>
<path fill="${other?'#37496b':'#d8634e'}" d="M-35-214L-6-179L-25-167L46-112Z"/>
</g>
<g transform="rotate(${pose===2?-41:pose===1?-56:0} -39 -95)">
<path fill="${face}" d="M46-98L92-107Q123-126 122-115L111-105L148-105Q155-94 119-82L56-71Z"/>
<path fill="${other?'#344669':'#e17458'}" d="M-102-165Q-59-197-44-132L-30-107L67-104L73-64L-52-45Q-106-43-102-165"/>
</g></g>`;
}
function stage(n){
const [place,speaker]=pages[n],past=place===1;
return `<svg viewBox="0 0 1000 460" width="100%" height="100%" aria-hidden="true">
<rect width="1000" height="460" fill="${past?'#c37b60':place?'#667777':'#815068'}"/>
<path fill="#432641" opacity=".24" d="M0 0h135v460H0zM865 0h135v460H865z"/>
<g style="display:${past?'none':'inline'}"><path fill="#ffdab0" d="M334 319V160a166 144 0 0 1 332 0v159Z"/>
<clipPath id="arch${n}"><path d="M345 310V160a155 133 0 0 1 310 0v150Z"/></clipPath>
<g clip-path="url(#arch${n})"><rect width="700" height="320" fill="${past?'#f1aa74':place?'#a2c5bd':'#cf8080'}"/><circle cx="${past?430:561}" cy="124" r="56" fill="#ffe2a6"/>
<path fill="#965365" d="M330 189L412 134L489 209L585 177L690 138V325H330Z"/>
<path fill="#503750" d="M325 212L421 246L543 193L682 251V330H325Z"/>
<path stroke="#ffdab0" stroke-width="10" d="M500 0V320M330 164H670"/></g></g>
${past?'<path fill="#e4ac78" d="M298 0H702V323H298Z"/><path fill="#9a4c43" d="M300 0H700V154H300Z"/><path fill="none" stroke="#edac79" stroke-width="4" d="M315 9H491V140H315ZM509 9H685V140H509Z"/><path fill="#513046" d="M355 237H643V254H355Z"/><path fill="#ffdfb2" d="M375 184h56v53h-56zM445 200h42v37h-42zM554 170h60v67h-60z"/><path stroke="#52364a" stroke-width="8" d="M375 184h56m14 16h42m67-30h60M500 0v54"/><path fill="#343048" d="M439 103Q500-12 561 103Z"/><path fill="#fff4c9" d="M475 103q25 43 50 0Z"/>':''}
<path fill="#40243c" opacity=".55" d="M0 390h1000v70H0z"/>
${[26,854].map(x=>`<g transform="translate(${x} 0)"><path stroke="#dda17b" stroke-width="6" d="M0 96h120M0 26h120"/>${[5,27,52,71,95].map((a,j)=>`<rect x="${a}" y="${36+j%3*7}" width="17" height="${57-j%3*7}" fill="${[navy,'#c86b51',cream][j%3]}"/>`).join('')}</g>`).join('')}
<g class="left">${person(false,past,[3,5,7,11,16,17].includes(n)?1:speaker.startsWith('Lia')?2:0)}</g>
<g class="right">${person(true,past,['Mãe','Helena'].includes(speaker)?2:0)}</g>
${past?'<path fill="#743446" d="M221 398H779V460H221Z"/><path fill="#eba875" d="M213 384H787V406H213Z"/><path fill="#fff1d6" d="M325 349L477 360L514 388L352 381Z"/><path stroke="#482d46" stroke-width="4" d="M368 362l77 6m-70 1l77 6"/><ellipse cx="610" cy="365" rx="53" ry="16" fill="#ffdeb7"/><path stroke="#412f43" stroke-width="6" d="M604 366l74 -12"/>':
'<path fill="#47283d" d="M406 383H594V398H516V460H484V398H406Z"/><rect fill="#e3986e" x="398" y="375" width="204" height="13" rx="6"/><path fill="#f7d298" d="M429 331h44v44H429Z"/><path stroke="#f7d298" fill="none" stroke-width="7" d="M472 340q30 0 0 22"/><path fill="#f4dab5" d="M500 359h87v15h-87Z"/><path stroke="#202740" stroke-width="6" transform="translate('+(n<2?'97 -35':'0 0')+')" d="M513 361l64-11"/>'}
${!past?'<path fill="#673947" d="M112 398h130l12 62H104Z"/><path stroke="#673947" stroke-width="10" fill="none" d="M145 405q27-96 63 0"/>':''}
${[3,13,14].includes(n)?'<g transform="translate(315 250) rotate(14)"><rect width="65" height="118" rx="10" fill="#141c34"/><rect x="5" y="9" width="55" height="96" rx="4" fill="#ffeed7"/><path stroke="#af5a49" stroke-width="5" d="M12 29h36M12 43h28M12 57h34"/></g>':''}
</svg>`;
}
document.addEventListener('click',event=>{
const trigger=event.target.closest('[data-ps-scene]');
if(!trigger||document.querySelector('ps-scene'))return;
const host=document.createElement('ps-scene'),root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box}dialog{max-width:none;max-height:none;width:100%;height:100dvh;padding:0;border:none;background:#281c30;color:#ffeace;font:16px system-ui;overflow:auto;overscroll-behavior:contain}
dialog::backdrop{background:transparent}main{width:min(100%,1120px,calc(104vh + 32px));margin:auto;min-height:100%;display:flex;flex-direction:column;justify-content:center;padding: max(14px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom))}
header,footer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0}header{font:600 12px system-ui;letter-spacing:1.5px;text-transform:uppercase}
button{border:1px solid #edc3aa77;border-radius:32px;background:transparent;color:inherit;cursor:pointer;min-width:46px;height:46px;font:600 16px system-ui;padding:0 16px}button:hover{background:#ffffff20}button:disabled{opacity:.32;cursor:default}button:last-child.next{background:#ffe6c4;color:#492a3c}button:focus-visible{outline:3px solid #ff926b}
figure{margin:0;position:relative;overflow:hidden;border-radius:22px 22px 0 0;background:#523047;height:min(48vh,44vw,500px)}svg{position:absolute;inset:0;object-fit:contain}article{position:relative;background:#fff1db;color:#352336;border-radius:0 0 22px 22px;padding:clamp(18px,3vw,34px) 6%;min-height:190px}
article[data-side]:before{content:'';position:absolute;top:-18px;left:21%;border:10px solid transparent;border-bottom:19px solid #fff1db;border-top:0}article[data-side=r]:before{left:76%}
b{color:#983f43;font-size:clamp(16px,2vw,21px)}p{margin:9px 0 0;font:clamp(19px,2.1vw,26px)/1.36 Georgia,serif}small{color:#835449;display:block;margin-top:10px}aside{flex:1;text-align:center;font-size:13px;font-variant-numeric:tabular-nums}i{display:block;margin:7px auto 0;background:#ffffff30;max-width:280px;height:3px}em{display:block;height:100%;background:#ffba89;transition:width .28s}
@media(max-width:650px){main{padding-inline:10px}figure{height:55vw}svg{width:120%;left:-10%}article{min-height:278px}header{font-size:10px;letter-spacing:1px}p{font-size:20px}button{padding:0 13px}}
@media(max-width:650px) and (max-height:730px){main{padding:4px 10px}header,footer{padding:4px 0}article{min-height:212px;padding:14px}p{font-size:17px}figure{height:min(55vw,33vh)}}@media(max-height:540px) and (orientation:landscape){main{width:100%;display:grid;grid-template-columns:48% 52%;grid-template-rows:auto 1fr auto}header,footer{grid-column:1/-1;padding:3px 0}figure{height:100%;border-radius:18px 0 0 18px}article{border-radius:0 18px 18px 0;padding:16px}article:before{display:none}p{font-size:17px}}
</style><dialog aria-label="Transferência — O que eu fiz de errado?"><main><header>Metapsicologia · Transferência<button aria-label="Fechar história">×</button></header><figure></figure><article aria-live="polite" aria-atomic="true"><div><b></b><p></p><small></small></div></article><footer><button aria-label="Cena anterior">←</button><aside><span></span><i><em></em></i></aside><button class="next"></button></footer></main></dialog>`;
document.body.append(host);
const q=s=>root.querySelector(s),d=q('dialog'),fig=q('figure'),[close,prev,next]=root.querySelectorAll('button');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||['off','minimal'].includes(document.documentElement.dataset.psMotion);
let index=-1,closing=false;
function move(el,x=0,y=0,ms=340){
if(!reduced)el.animate([{opacity:0,transform:'translate('+x+'px,'+y+'px)'},{opacity:1,transform:'none'}],{duration:ms,easing:'cubic-bezier(.2,.7,.25,1)'});
}
function show(n){
if(closing||n<0||n>=pages.length)return;
const [place,s,t]=pages[n],change=place!==pages[index]?.[0],old=fig.lastElementChild;
if(old){old.getAnimations().forEach(a=>a.finish());fig.replaceChildren(old)}
fig.insertAdjacentHTML('beforeend',stage(n));
const svg=fig.lastElementChild;
if(change){move(svg,0,0,480);move(svg.querySelector('.left'),-80,0,530);move(svg.querySelector('.right'),80,0,580)}
else move(svg,0,0,230);
if(old)setTimeout(()=>old.remove(),600);
index=n;
const a=q('article');a.removeAttribute('data-side');
if(s.startsWith('Lia'))a.dataset.side='l';if(['Helena','Mãe'].includes(s))a.dataset.side='r';
q('b').textContent=s;q('p').textContent=t;q('small').textContent=n===0?'História fictícia inspirada em situações clínicas.':n===pages.length-1?'Para ler mais · Freud, A dinâmica da transferência (1912).':'';
move(q('div'),0,6,230);
prev.disabled=!n;next.textContent=n===pages.length-1?'Concluir ✓':n?'Avançar →':'Começar →';
q('span').textContent=(n+1)+' / '+pages.length;q('em').style.width=(n+1)/pages.length*100+'%';
}
function finish(){
if(closing)return;closing=true;
const done=()=>{d.close();host.remove();trigger.focus({preventScroll:true})};
if(reduced)done();else d.animate([{opacity:1},{opacity:0}],200).finished.then(done,done);
}
close.onclick=finish;prev.onclick=()=>show(index-1);next.onclick=()=>index===pages.length-1?finish():show(index+1);
d.oncancel=e=>{e.preventDefault();finish()};
d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(!e.repeat)show(index+(e.key==='ArrowRight'?1:-1))}};
let start;d.ontouchstart=e=>start=e.touches[0];d.ontouchend=e=>{if(!start)return;const end=e.changedTouches[0],dx=end.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(end.clientY-start.clientY))show(index+(dx<0?1:-1));start=null};
show(0);d.showModal();next.focus({preventScroll:true});move(d,0,0,350);
});
})();