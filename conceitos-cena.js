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
<g>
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
<g>
<path fill="${face}" d="${[
'M42-94L85-89Q108-92 131-75Q141-67 129-66L98-70Q88-65 69-71L42-72Z',
'M-16-174L-11-204Q-7-220 5-210L22-185Q28-175 8-160Z',
'M57-138L86-147L103-166Q115-173 108-157L102-149L145-164Q157-165 149-155Q114-124 96-123L68-111Z'
][pose]}"/>
<path fill="${other?'#344669':'#e17458'}" d="${[
'M-104-167C-98-206-51-202-46-167L-34-110L58-99L54-66L-60-57Q-90-56-95-88Z',
'M-104-167C-98-206-51-202-46-167L-42-140L-16-187L15-167L-26-85Q-40-60-69-71Q-91-77-96-109Z',
'M-104-167C-98-206-51-202-46-167L-29-110L62-143L76-110L-31-56Q-69-40-84-80Z'
][pose]}"/>
<path fill="none" stroke="${coat}" opacity=".55" stroke-width="4" d="${['M-34-110l-17 10M45-100l-5 34','M-42-140l-11 19M-25-175l33 21','M-29-110l-14 14M50-138l14 34'][pose]}"/>
</g></g>`;
}
const wide=n=>[0,8,19,23].includes(n),right=n=>['Helena','Mãe'].includes(pages[n][1])||[17,21].includes(n),detail=n=>[2,10,13].includes(n);
function frame(n,w,h,box){
const top=w/h<=1.12||wide(n),child=pages[n][0]===1&&!right(n);
const center=detail(n)||wide(n)?500:right(n)?790:210;
const size=detail(n)?302:wide(n)?(w<h?636:960):child?298:368;
const available=top?Math.max(115,h-box-88):h*.91;
const scale=Math.min(w*(top?.96:.47)/size,available/(detail(n)?210:wide(n)?358:child?272:360));
const x=top?.5:right(n)?.74:.26;
const y=top?h-available*.49-Math.max(0,available-358*scale)*.21:h*.57;
const focus=detail(n)?315:wide(n)?284:child?330:279;
return [center-w*x/scale,focus-y/scale,w/scale,h/scale].join(' ');
}
function detailArt(n){
if(!detail(n))return '';
return `<g transform="translate(500 315)">
<rect x="-2000" y="-2000" width="4000" height="4000" fill="${n===10?'#a65245':'#663448'}"/>
<g transform="rotate(-13)">
<path fill="#c77e5d" d="M-2000-124H2000V124H-2000Z"/>
<path stroke="#ecad79" stroke-width="2" opacity=".55" d="M-2000-113H2000M-2000 103H2000M-2000 110H2000"/>
<rect x="-112" y="-69" width="172" height="149" rx="4" fill="#733c42" opacity=".45"/>
<rect x="-106" y="-77" width="172" height="149" rx="4" fill="#ffebcb"/>
<path stroke="#d39976" stroke-width="3" d="M-87-52H25M-87-40H-22M-87-12H46M-87 0H46M-87 12H34M-87 24H11"/>
${n===2?'<g transform="rotate(37)"><rect x="-40" y="5" width="135" height="12" rx="6" opacity=".25"/><rect x="-40" y="0" width="135" height="11" rx="5" fill="#14223d"/><path fill="#f8c476" d="M-40 0l-18 6 18 5ZM52 0h4v11h-4zM67 2h23v3H67Z"/></g><circle cx="125" cy="-78" r="37" fill="#ffdfab"/><circle cx="125" cy="-78" r="29" fill="#653747"/>':n===10?'<circle cx="105" cy="15" r="77" fill="#ffeac8"/><circle cx="105" cy="15" r="64" fill="none" stroke="#dc8961" stroke-width="4"/><g transform="rotate(27)"><ellipse cx="39" cy="-5" rx="24" ry="16" fill="#35425a"/><path stroke="#35425a" stroke-width="9" stroke-linecap="round" d="M58-5h88"/></g>':'<g transform="rotate(20)"><rect x="-49" y="-95" width="98" height="190" rx="12" fill="#142238"/><rect x="-44" y="-85" width="88" height="167" rx="6" fill="#fff3dc"/><path fill="#deddd0" d="M-38 15h76v41h-76Z"/><text x="-33" y="31" font-size="8" fill="#362839">Agradeço a</text><text x="-33" y="43" font-size="8" fill="#362839">oportunidade…</text></g>'}
</g></g>`;
}
function stage(n){
const [place,speaker]=pages[n],past=place===1;
return `<svg viewBox="0 0 1000 460" width="100%" height="100%" aria-hidden="true">
<rect x="-4000" y="-4000" width="9000" height="9000" fill="${past?'#c37b60':place?'#667777':'#815068'}"/>
<path fill="#432641" opacity=".24" d="M0 0h135v460H0zM865 0h135v460H865z"/>
<g style="display:${past?'none':'inline'}"><path fill="#ffdab0" d="M334 319V160a166 144 0 0 1 332 0v159Z"/>
<clipPath id="arch${n}"><path d="M345 310V160a155 133 0 0 1 310 0v150Z"/></clipPath>
<g clip-path="url(#arch${n})"><rect width="700" height="320" fill="${past?'#f1aa74':place?'#a2c5bd':'#cf8080'}"/><circle cx="${past?430:561}" cy="124" r="56" fill="#ffe2a6"/>
<path fill="#965365" d="M330 189L412 134L489 209L585 177L690 138V325H330Z"/>
<path fill="#503750" d="M325 212L421 246L543 193L682 251V330H325Z"/>
<path stroke="#ffdab0" stroke-width="10" d="M500 0V320M330 164H670"/></g></g>
${past?'<path fill="#e4ac78" d="M298 0H702V323H298Z"/><path fill="#9a4c43" d="M300 0H700V154H300Z"/><path fill="none" stroke="#edac79" stroke-width="4" d="M315 9H491V140H315ZM509 9H685V140H509Z"/><path fill="#513046" d="M355 237H643V254H355Z"/><path fill="#ffdfb2" d="M375 184h56v53h-56zM445 200h42v37h-42zM554 170h60v67h-60z"/><path stroke="#52364a" stroke-width="8" d="M375 184h56m14 16h42m67-30h60M500 0v54"/><path fill="#343048" d="M439 103Q500-12 561 103Z"/><path fill="#fff4c9" d="M475 103q25 43 50 0Z"/>':''}
<path fill="#40243c" opacity=".55" d="M-4000 390h9000v4000H-4000z"/>
${[26,854].map(x=>`<g transform="translate(${x} 0)"><path stroke="#dda17b" stroke-width="6" d="M0 96h120M0 26h120"/>${[5,27,52,71,95].map((a,j)=>`<rect x="${a}" y="${36+j%3*7}" width="17" height="${57-j%3*7}" fill="${[navy,'#c86b51',cream][j%3]}"/>`).join('')}</g>`).join('')}
<g class="left" visibility="${!wide(n)&&right(n)?'hidden':'visible'}"><g class="actor">${person(false,past,[3,5,7,11,16,17].includes(n)?1:speaker.startsWith('Lia')?2:0)}</g></g>
<g class="right" visibility="${!wide(n)&&!right(n)?'hidden':'visible'}"><g class="actor">${person(true,past,['Mãe','Helena'].includes(speaker)?2:0)}</g></g>
${past?'<path fill="#743446" d="M221 398H779V460H221Z"/><path fill="#eba875" d="M213 384H787V406H213Z"/><path fill="#fff1d6" d="M325 349L477 360L514 388L352 381Z"/><path stroke="#482d46" stroke-width="4" d="M368 362l77 6m-70 1l77 6"/><ellipse cx="610" cy="365" rx="53" ry="16" fill="#ffdeb7"/><path stroke="#412f43" stroke-width="6" d="M604 366l74 -12"/>':
'<path fill="#47283d" d="M406 383H594V398H516V460H484V398H406Z"/><rect fill="#e3986e" x="398" y="375" width="204" height="13" rx="6"/><path fill="#f7d298" d="M429 331h44v44H429Z"/><path stroke="#f7d298" fill="none" stroke-width="7" d="M472 340q30 0 0 22"/><path fill="#f4dab5" d="M500 359h87v15h-87Z"/><path stroke="#202740" stroke-width="6" visibility="'+(n<2?'hidden':'visible')+'" d="M513 363l64-7"/>'}
${!past&&(wide(n)||!right(n))?'<g class="bag"><path fill="#673947" d="M112 398h130l12 62H104Z"/><path stroke="#673947" stroke-width="10" fill="none" d="M145 405q27-96 63 0"/></g>':''}

<path fill="#382137" d="M-4000 459H5000V4000H-4000Z"/>${detailArt(n)}</svg>`;
}
document.addEventListener('click',event=>{
const trigger=event.target.closest('[data-ps-scene]');
if(!trigger||document.querySelector('ps-scene'))return;
const host=document.createElement('ps-scene'),root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>*{box-sizing:border-box}dialog{max-width:none;max-height:none;width:100vw;height:100dvh;padding:0;border:none;background:#43243b;color:#fff0da;font:16px system-ui;overflow:hidden;overscroll-behavior:contain}
dialog::backdrop{background:transparent}main,figure,svg{position:absolute;inset:0;margin:0;width:100%;height:100%}figure{overflow:hidden}figure:after{content:'';position:absolute;inset:0;background:linear-gradient(#24102899,transparent 20%,transparent 78%,#241028bd);pointer-events:none}
header,footer{position:absolute;z-index:3;left:3%;right:3%;display:flex;align-items:center;justify-content:space-between;gap:12px}header{top:max(12px,env(safe-area-inset-top));font:700 clamp(10px,1.1vw,14px) system-ui;letter-spacing:1.6px;text-transform:uppercase;text-shadow:0 2px 7px #291325}footer{bottom:max(14px,env(safe-area-inset-bottom))}
button{border:1px solid #ffecd878;border-radius:32px;background:#301c31c9;color:inherit;cursor:pointer;min-width:46px;height:46px;font:600 16px system-ui;padding:0 16px}button:hover{filter:brightness(1.14)}button:disabled{opacity:.35;cursor:default}button.next{background:#ffe6c4;color:#492a3c}button:focus-visible{outline:3px solid #ff926b}
article{position:absolute;width:min(43%,720px);right:6%;top:43%;transform:translateY(-50%);background:#fff1db;color:#352336;border-radius:32px;padding:clamp(20px,2.8vw,48px);filter:drop-shadow(0 12px 22px #29102740);max-height:calc(100% - 140px)}
article div{max-height:calc(100dvh - 155px - 6vw);overflow:auto}
article.r{left:6%;right:auto}
article[data-side]:before{content:'';position:absolute;top:54%;left:-36px;width:40px;height:32px;background:inherit;clip-path:polygon(100% 0,0 84%,100% 100%)}
article[data-side=r]:before{left:auto;right:-36px;transform:scaleX(-1)}
article:not([data-side]){background:#321e34ee;color:#fff1db;border-radius:16px;border:1px solid #ecb98c77}
article.top{top:max(74px,11%);left:50%;right:auto;transform:translateX(-50%);width:min(66%,920px);text-align:center;padding:clamp(16px,2vw,30px)}
b{color:#993c3e;font:700 clamp(17px,1.6vw,28px) system-ui}
article:not([data-side]) b{color:#ffca94}
article.intro b{font:normal clamp(28px,3.4vw,62px) Georgia}
p{margin:10px 0 0;font:clamp(19px,min(2.15vw,3.6vh),36px)/1.32 Georgia,serif;text-wrap:pretty}
small{display:block;margin-top:10px;color:#f2ccb4}aside{position:absolute;left:50%;transform:translateX(-50%);width:28%;text-align:center;font-size:13px;font-variant-numeric:tabular-nums}i{display:block;margin:7px auto 0;background:#ffffff44;max-width:280px;height:3px}em{display:block;height:100%;background:#ffba89;transition:width .28s}
@media(max-aspect-ratio:112/100){
article,article.r,article.top{inset: max(76px,11%) auto auto 5%;width:90%;transform:none;padding:clamp(18px,4.5vw,36px);border-radius:22px}
article[data-side]:before,article[data-side=r]:before{top:calc(100% - 1px);left:35%;width:34px;height:26px;clip-path:polygon(0 0,100% 0,20% 100%)}
article[data-side=r]:before{left:58%}
p{font-size:clamp(18px,4.9vw,27px)}button{padding:0 12px}aside{width:19%;left:43%}header{letter-spacing:1px}
}
@media(max-height:560px){article,article.top{padding:14px;border-radius:16px}article.top{top:55px;width:77%}p{font-size:16px;margin-top:4px}small{font-size:11px;margin-top:4px}article.intro b{font-size:22px}header{top:5px}footer{bottom:6px}button{height:42px}article div{max-height:calc(100dvh - 165px)}}
</style><dialog aria-label="Transferência — O que eu fiz de errado?"><main><header>Metapsicologia · Transferência<button aria-label="Fechar história">×</button></header><figure></figure><article aria-live="polite" aria-atomic="true"><div><b></b><p></p><small></small></div></article><footer><button aria-label="Cena anterior">←</button><aside><span></span><i><em></em></i></aside><button class="next"></button></footer></main></dialog>`;
document.body.append(host);
const q=s=>root.querySelector(s),d=q('dialog'),fig=q('figure'),[close,prev,next]=root.querySelectorAll('button');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||['off','minimal'].includes(document.documentElement.dataset.psMotion);
let index=-1,closing=false;
function move(el,x=0,y=0,ms=340){
if(el===q('article'))el.getAnimations().forEach(a=>a.cancel());if(!reduced&&el===q('article')){el.animate([{opacity:0},{opacity:1}],ms);return}if(!reduced)el.animate([{opacity:0,transform:'translate('+x+'px,'+y+'px)'},{opacity:1,transform:'none'}],{duration:ms,easing:'cubic-bezier(.2,.7,.25,1)'});
}
function fit(){
const a=q('article'),svg=fig.lastElementChild;
if(!svg||index<0)return;
const shift=wide(index)&&d.clientWidth<d.clientHeight?99:0;
svg.querySelectorAll('.actor,.bag').forEach(el=>el.setAttribute('transform','translate('+(el.closest('.right')?-shift:shift)+' 0)'));
svg.setAttribute('viewBox',frame(index,d.clientWidth,d.clientHeight,a.getBoundingClientRect().bottom));
}
const observer=new ResizeObserver(fit);observer.observe(d);
function show(n){
if(closing||n<0||n>=pages.length)return;
const [place,s,t]=pages[n],change=place!==pages[index]?.[0],old=fig.lastElementChild;
if(old){old.getAnimations({subtree:true}).forEach(a=>a.finish());fig.replaceChildren(old)}
fig.insertAdjacentHTML('beforeend',stage(n));
const svg=fig.lastElementChild;
if(change){move(svg,0,0,480);move(svg.querySelector('.left'),-80,0,530);move(svg.querySelector('.right'),80,0,580)}
else move(svg,0,0,230);
if(old){if(reduced)old.remove();else setTimeout(()=>old.remove(),600)}
index=n;
const a=q('article');a.removeAttribute('data-side');a.className=(wide(n)?'top ':right(n)?'r ':'')+(n===0?'intro':'');
if(s.startsWith('Lia'))a.dataset.side='l';if(['Helena','Mãe'].includes(s))a.dataset.side='r';
q('b').textContent=s;q('p').textContent=t;q('small').textContent=n===0?'História fictícia inspirada em situações clínicas.':n===pages.length-1?'Para ler mais · Freud, A dinâmica da transferência (1912).':'';
fit();if(!reduced&&(detail(n)||change))svg.animate([{scale:'1.055'},{scale:'1'}],{duration:950,easing:'cubic-bezier(.2,.65,.32,1)'});q('div').scrollTop=0;move(a,0,0,260);move(q('div'),0,6,245);
prev.disabled=!n;next.textContent=n===pages.length-1?'Concluir ✓':n?'Avançar →':'Começar →';
q('span').textContent=(n+1)+' / '+pages.length;q('em').style.width=(n+1)/pages.length*100+'%';
}
function finish(){
if(closing)return;closing=true;
const done=()=>{observer.disconnect();d.close();host.remove();trigger.focus({preventScroll:true})};
if(reduced)done();else d.animate([{opacity:1},{opacity:0}],200).finished.then(done,done);
}
close.onclick=finish;prev.onclick=()=>show(index-1);next.onclick=()=>index===pages.length-1?finish():show(index+1);
d.oncancel=e=>{e.preventDefault();finish()};
d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(!e.repeat)show(index+(e.key==='ArrowRight'?1:-1))}};
let start;d.ontouchstart=e=>start=e.touches[0];d.ontouchend=e=>{if(!start)return;const end=e.changedTouches[0],dx=end.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(end.clientY-start.clientY))show(index+(dx<0?1:-1));start=null};
d.showModal();show(0);next.focus({preventScroll:true});move(d,0,0,350);
});
})();