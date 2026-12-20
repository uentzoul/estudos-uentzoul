/* Psicoteca Motion v1: fundação, sem alterar funcionalidades existentes. */
(function(){
'use strict';
if(window.PsicoMotion)return;
const key='psicoteca-motion-v1',root=document.documentElement,media=matchMedia('(prefers-reduced-motion: reduce)'),levels=['minimal','balanced','full'],active=new Set();
const timing=Object.freeze({press:120,icon:180,menu:200,tab:240,panel:280,special:450});
let preference='balanced',persistent=true,observer,queued=false;
function read(){try{const v=localStorage.getItem(key);persistent=true;return levels.includes(v)?v:'balanced'}catch(e){persistent=false;return 'balanced'}}
preference=read();
function chooseQuality(pref,cores,memory){
 if(['full','balanced','performance'].includes(pref))return pref;
 const knownC=Number.isFinite(cores)&&cores>0,knownM=Number.isFinite(memory)&&memory>0;
 if((knownC&&cores<=2)||(knownM&&memory<=2)||(knownC&&cores<=4&&knownM&&memory<=4))return 'performance';
 if((knownC&&cores<=4&&!knownM)||(knownM&&memory<=4))return 'balanced';
 return 'full';
}
const qualityKey='psicoteca-quality-v1',qualityLevels=['auto','full','balanced','performance'];
function readQuality(){try{const v=localStorage.getItem(qualityKey);return qualityLevels.includes(v)?v:'auto'}catch(_){return 'auto'}}
let quality=readQuality(),slowDevice=false;
// Sample only during actual transitions. Never persist a temporary slowdown.
let sampling=false;
function sampleFrames(){
 if(sampling||quality!=='auto'||slowDevice||document.hidden||root.dataset.psQuality==='performance')return;
 sampling=true;
 let prev=0,slow=0,count=0;
 function sample(now){
  if(document.hidden||quality!=='auto'){sampling=false;return}
  if(prev&&now-prev>43)slow++;
  prev=now;
  if(++count<15){requestAnimationFrame(sample);return}
  sampling=false;
  if(slow>=7){slowDevice=true;applyQuality()}
 }
 requestAnimationFrame(sample)
}
window.addEventListener('uentzoul:route',sampleFrames);
window.addEventListener('load',sampleFrames,{once:true});
function applyQuality(){const mode=quality==='auto'&&slowDevice?'performance':chooseQuality(quality,navigator.hardwareConcurrency,navigator.deviceMemory);root.dataset.psQuality=mode;document.querySelectorAll('[data-pm-quality]').forEach(n=>n.value=quality);document.querySelectorAll('[data-pm-quality-note]').forEach(n=>n.textContent=(quality==='auto'?'Automático: ':'')+({full:'Qualidade máxima',balanced:'Equilibrado',performance:'Alto desempenho'}[mode])+(mode==='performance'?' · efeitos simplificados.':' · imagens e animações preservadas.'))}
function setQuality(v){if(!qualityLevels.includes(v))return false;quality=v;slowDevice=false;try{localStorage.setItem(qualityKey,v)}catch(_){}applyQuality();return true}
window.PsicoQuality=Object.freeze({getPreference:()=>quality,effective:()=>root.dataset.psQuality,setPreference:setQuality});
applyQuality();
function effective(){return media.matches?'off':preference}
function enabled(){return effective()==='balanced'||effective()==='full'}
function duration(name){return enabled()?(name==='special'&&preference==='full'?600:timing[name]||timing.tab):0}
function cancel(){for(const a of active)a.cancel();active.clear()}
function apply(){root.dataset.psMotion=effective();Object.keys(timing).forEach(n=>root.style.setProperty('--pm-'+n,duration(n)+'ms'));if(!enabled())cancel();document.querySelectorAll('[data-pm-pref]').forEach(n=>n.value=preference);document.querySelectorAll('[data-pm-note]').forEach(n=>n.textContent=media.matches?'Movimento reduzido do dispositivo ativo.':persistent?'Preferência salva neste navegador.':'Preferência desta sessão.')}
function setPreference(v){if(!levels.includes(v))return false;preference=v;try{localStorage.setItem(key,v);persistent=true}catch(e){persistent=false}apply();return true}
function animate(el,frames,options={}){if(!enabled()||document.hidden||typeof el?.animate!=='function')return null;const opts={duration:duration('tab'),easing:'cubic-bezier(.22,.72,.22,1)',...options};
 if(root.dataset.psQuality==='performance'){opts.duration=Math.min(165,opts.duration);opts.delay=0}
 const a=el.animate(frames,opts);active.add(a);const clean=()=>active.delete(a);a.addEventListener('finish',clean,{once:true});a.addEventListener('cancel',clean,{once:true});return a}
function mount(){queued=false;const row=document.querySelector('.sh-theme')?.closest('.sh-row');if(!row||row.parentElement.querySelector('[data-pm-pref]'))return;const node=document.createElement('div');node.className='sh-row';node.innerHTML='<div class="sh-row-copy"><strong>Intensidade das animações</strong><p data-pm-note></p></div><select class="sh-action" data-pm-pref aria-label="Intensidade das animações"><option value="minimal">Mínimo</option><option value="balanced">Equilibrado</option><option value="full">Completo</option></select>';row.after(node);node.querySelector('select').addEventListener('change',e=>setPreference(e.target.value));const qualityRow=document.createElement('div');qualityRow.className='sh-row';qualityRow.innerHTML='<div class="sh-row-copy"><strong>Desempenho e qualidade visual</strong><p data-pm-quality-note></p></div><select class="sh-action" data-pm-quality aria-label="Desempenho e qualidade visual"><option value="auto">Automático</option><option value="full">Qualidade máxima</option><option value="balanced">Equilibrado</option><option value="performance">Alto desempenho</option></select>';node.after(qualityRow);qualityRow.querySelector('select').addEventListener('change',e=>setQuality(e.target.value));applyQuality();apply()}
function init(){mount();observer=new MutationObserver(records=>{if(queued)return;for(const r of records){if([...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.sh-theme,.sh-page')||n.querySelector?.('.sh-theme')))){queued=true;requestAnimationFrame(mount);break}}});observer.observe(document.body,{childList:true,subtree:true})}
window.PsicoMotion=Object.freeze({getPreference:()=>preference,setPreference,effective,enabled,duration,animate,cancel});
apply();if(media.addEventListener)media.addEventListener('change',apply);else media.addListener?.(apply);
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){preference=read();apply()}if(e.key===qualityKey||e.key===null){quality=readQuality();applyQuality()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Psicoteca: primeira pintura desenhada, com uma única linha do tempo por documento. */
(function(){
'use strict';
const root=document.documentElement,motion=window.PsicoMotion;
if(root.dataset.psQuality==='performance'||!motion?.enabled()||document.hidden||!window.requestAnimationFrame||root.dataset.psOpening==='done'||root.dataset.psOpening==='skip')return;
const cover=document.getElementById('psicoOpening');
const speed=cover?1.38:1;
const ns='http://www.w3.org/2000/svg';
const phases={shell:[70,490],nav:[210,720],subjects:[340,850],daily:[580,1120],heading:[640,1110],cards:[825,1440],footer:[1040,1510],other:[320,950]};
const total=1620;
// Início e fim do desenho, seguidos pela dissolução sobre o conteúdo.
const strokes={
 shell:[0,410,380,645],nav:[90,490,495,820],subjects:[200,590,615,885],
 panel:[45,760,745,1170],divider:[245,695,755,1090],campus:[175,650,705,1020],
 detail:[360,775,815,1090],heading:[495,885,880,1130],cards:[510,1060,1090,1440],
 other:[170,650,700,1020]
};
function introProgress(t,start,end){const x=Math.max(0,Math.min(1,(t-start)/(end-start)));return x*x*(3-2*x)}
// Só animar os nós medidos na abertura. Os cartões recriados depois já entram visíveis.
const entrances=[
 [
  ":is(#siteSidebar,#pmMobileTopbar)",
  "shell"
 ],
 [
  "#siteSidebar :is(#nav,.semester-selector,.sidebar-appearance,.mobile-subject-slot)",
  "nav"
 ],
 [
  "#siteSidebar :is(#subjectNav,.navlbl,.sidebarfoot)",
  "subjects"
 ],
 [
  "#main > .home-daily",
  "daily"
 ],
 [
  "#main :is(.course-intro,.course-empty)",
  "heading"
 ],
 [
  "#main #homeCourses .course-grid",
  "cards"
 ],
 [
  "#main .home-privacy",
  "footer"
 ],
 [
  "#main:not(:has(>.home-brand-hero))",
  "other"
 ],
 [
  "#main .pt-home-actions",
  "nav"
 ]
];
const fades=[];
function fadeIn(){
 if(typeof Element.prototype.animate!=='function')return;
 try{
  for(const [selector,phase] of entrances){
   const [start,end]=phases[phase];
   for(const node of document.querySelectorAll(selector)){
    fades.push(node.animate([{opacity:0},{opacity:1}],{duration:(end-start)/speed,delay:start/speed,fill:'both',easing:'cubic-bezier(.33,0,.67,1)'}))
   }
  }
  if(fades.length)root.dataset.psFading='true'
 }catch(_){for(const a of fades.splice(0))a.cancel()}
}
const style=document.createElement('style');
style.id='psico-first-drawing-css';
style.textContent=`
/* Only the initial document entrance owns these opacities. Layout stays intact. */
html[data-ps-intro] #main:has(>.home-brand-hero) :is(.home-daily,.course-intro,.course-grid,.home-privacy){animation:none!important}
@media(prefers-reduced-motion:no-preference){
${entrances.map(([selector,phase])=>'html.app-ready[data-ps-intro="active"]:not([data-ps-fading]) '+selector+'{opacity:var(--pi-'+phase+',0)!important}').join('\n')}
}
#psicoFirstDrawing{position:fixed;inset:0;width:100%;height:100%;z-index:110;pointer-events:none;overflow:hidden;color:var(--pt-link,var(--ink));contain:strict}
#psicoFirstDrawing [data-trace]{fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
#psicoFirstDrawing [data-trace="panel"]{stroke-width:1.65}
#psicoFirstDrawing [data-trace="campus"]{stroke-width:1.15}
#psicoFirstDrawing [data-trace="control"],#psicoFirstDrawing [data-trace="photo"]{stroke-width:1}
#psicoFirstDrawing [data-trace="course"]{stroke-width:1.6}
@media(prefers-reduced-motion:reduce){#psicoFirstDrawing{display:none}}
`;
document.head.append(style);
root.dataset.psIntro='active';
let finished=false,started=false,scheduled=false,frame=0,watchdog=0,zero=0,layer=null,shapes=[];
let layoutChanged=true,resize,mutations;
const observed=new WeakSet();
function invalidate(){layoutChanged=true}
const rootObserver=new MutationObserver(records=>{
 if(!motion.enabled()||root.dataset.psOpening==='skip'||(!started&&!scheduled&&cover&&!cover.isConnected)){finish();return}
 if(records.some(r=>r.attributeName!=='data-ps-opening'))invalidate();
 requestStart();
});
rootObserver.observe(root,{attributes:true,attributeFilter:['class','data-ps-motion','data-pm-nav-ready','data-pm-left-collapsed','data-ps-opening']});
function requestStart(){
 if(started||finished||scheduled||root.dataset.psOpening==='cover'||!root.classList.contains('app-ready')||root.dataset.pmNavReady!=='true')return;
 scheduled=true;
 // A marca já pode ir para o cabeçalho. Só os contornos precisam aguardar
 // as medidas finais do menu e a primeira pintura do painel.
 try{cover?.dismiss()}catch(_){finish();return}
 frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{scheduled=false;start()})});
}
function navigationFallback(){
 if(root.dataset.pmNavReady!=='true')root.dataset.pmNavReady='true';
 requestStart();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',navigationFallback,{once:true});
else navigationFallback();
function finish(){
 if(finished)return;finished=true;
 if(cover?.isConnected)cover.close();
 cancelAnimationFrame(frame);clearTimeout(watchdog);
 rootObserver.disconnect();resize?.disconnect();mutations?.disconnect();
 layer?.remove();shapes=[];
 root.dataset.psIntro='done';delete root.dataset.psFading;
 for(const a of fades.splice(0))a.cancel();
 for(const name of Object.keys(phases))root.style.removeProperty('--pi-'+name);
 document.removeEventListener('pointerdown',finish,true);
 document.removeEventListener('keydown',finish,true);
 document.removeEventListener('focusin',finish,true);
 document.removeEventListener('visibilitychange',visibility);
 window.removeEventListener('resize',finish);
 window.removeEventListener('scroll',finish,true);
 window.removeEventListener('pagehide',finish);
 window.removeEventListener('uentzoul:route',finish);
 window.removeEventListener('popstate',finish);
}
function visibility(){if(document.hidden)finish()}
function start(){
 if(started||finished)return;started=true;
 if(!motion.enabled()||document.hidden||root.dataset.psQuality==='performance'){finish();return}
 try{
  const side=document.getElementById('siteSidebar'),main=document.getElementById('main');
  if(!side||!main){finish();return}
  layer=document.createElementNS(ns,'svg');layer.id='psicoFirstDrawing';layer.setAttribute('aria-hidden','true');layer.setAttribute('focusable','false');document.body.append(layer);
  // Só a geometria muda durante a hidratação. O relógio e os fades continuam.
  if(main.querySelector(':scope > .home-brand-hero')){
   if(window.ResizeObserver)resize=new ResizeObserver(invalidate);
   mutations=new MutationObserver(invalidate);
   for(const node of [main,side,document.getElementById('pmMobileTopbar')].filter(Boolean)){
    mutations.observe(node,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','data-course-semester','data-home-archive']});
   }
  }
  fadeIn();
  zero=performance.now();watchdog=setTimeout(finish,total+350);
  frame=requestAnimationFrame(tick);
 }catch(_){finish()}
}
// Duas linhas partem da borda superior do painel, seguindo os cantos reais.
function panelEdges(box,radius){
 const {left:x,right:r,top:y,bottom:b}=box,mid=(x+r)/2;
 const d=Math.min(radius,(r-x)/2,(b-y)/2);
 const arc=(sweep,dx,dy)=>'a'+d+' '+d+' 0 0 '+sweep+' '+dx+' '+dy;
 return [
  'M'+mid+' '+y+'H'+(x+d)+arc(0,-d,d)+'V'+(b-d)+arc(0,d,d)+'H'+mid,
  'M'+mid+' '+y+'H'+(r-d)+arc(1,d,d)+'V'+(b-d)+arc(1,-d,d)+'H'+mid
 ];
}
function divider(panel,section){
 // A coluna de notícias vira uma linha na versão estreita.
 if(section.left>panel.left+1)return 'M'+section.left+' '+section.top+'V'+section.bottom;
 return 'M'+section.left+' '+section.top+'H'+section.right;
}
function collect(){
 const vw=root.clientWidth,vh=window.innerHeight;
 const next=[],frag=document.createDocumentFragment();
 const svg=(tag,attrs)=>{
  const el=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
  return el;
 };
 // Um pixel SVG corresponde a um pixel CSS. O recorte da tela não deve
 // inventar uma borda onde um cartão real continua abaixo da dobra.
 function measure(el){
  if(!el)return null;
  if(resize&&!observed.has(el)){resize.observe(el);observed.add(el)}
  const box=el.getBoundingClientRect();
  if(box.width<4||box.height<4||box.right<=0||box.bottom<=0||box.left>=vw||box.top>=vh)return null;
  const css=getComputedStyle(el);
  if(css.visibility!=='visible')return null;
  return {box,css,radius:Math.min(box.width/2,box.height/2,parseFloat(css.borderTopLeftRadius)||0)};
 }
 function trace(path,phase,delay=0,role='edge',ink='',parent=frag){
  if(next.length>=80)return;
  path.setAttribute('pathLength','1');
  path.setAttribute('stroke-dasharray','1');
  path.setAttribute('stroke-dashoffset','1');
  path.setAttribute('data-trace',role);
  if(ink)path.style.stroke=ink;
  const [start,end,fadeAt,gone]=strokes[phase];
  const strength=(role==='panel'||role==='course') ? .92 : role==='control' ? .48 : .74;
  path.setAttribute('opacity',strength);
  parent.append(path);next.push({path,strength,start:start+delay,end:end+delay*.55,fadeAt:fadeAt+delay*.4,gone:gone+delay*.35});
 }
 function line(d,phase,delay,role,ink){
  trace(svg('path',{d}),phase,delay,role,ink);
 }
 function add(el,phase,delay=0,role='edge',clip=null){
  const measured=measure(el);if(!measured)return;
  const {box,css,radius}=measured;
  if(clip&&(box.bottom<=clip.top||box.top>=clip.bottom||box.right<=clip.left||box.left>=clip.right))return;
  const accent=css.getPropertyValue('--course-accent').trim()||css.getPropertyValue('--class-color').trim();
  const path=svg('rect',{x:box.left,y:box.top,width:box.width,height:box.height,rx:radius});
  trace(path,phase,delay,role,accent?'color-mix(in srgb, '+accent+' 77%, var(--ink))':'');
 }
 function outline(part,phase,delay,role,parent){
  const m=part.getScreenCTM();if(!m)return;
  const path=svg('path',{d:part.getAttribute('d'),transform:'matrix('+[m.a,m.b,m.c,m.d,m.e,m.f].join(' ')+')'});
  trace(path,phase,delay,role,'',parent);
 }
 function campus(pano){
  const scene=measure(pano);if(!scene)return;
  const {left:x,top:y,width,height}=scene.box;
  const clip=svg('clipPath',{id:'pi-campus-clip'});
  clip.append(svg('rect',{x,y,width,height}));frag.append(clip);
  const group=svg('g',{'clip-path':'url(#pi-campus-clip)'});
  // Reutiliza a própria ilustração, inclusive a escala e o espelhamento das alas.
  for(const part of pano.querySelectorAll('path[data-pt-trace]')){
   outline(part,'campus',Number(part.dataset.ptTrace),'campus',group);
  }
  frag.append(group);
 }
 const side=document.getElementById('siteSidebar'),main=document.getElementById('main');
 const home=main?.querySelector(':scope > .home-brand-hero');
 const topbar=document.getElementById('pmMobileTopbar');
 const bar=measure(topbar)?.box,rail=measure(side)?.box;
 if(bar){
  line('M'+bar.left+' '+(bar.bottom-1)+'H'+bar.right,'shell',0,'rail');
  [...topbar.querySelectorAll('button')].forEach((el,i)=>add(el,'nav',i*35,'control',bar));
 }else if(rail){
  line('M'+(rail.right-1)+' '+rail.top+'V'+rail.bottom,'shell',0,'rail');
  const collapsed=root.dataset.pmLeftCollapsed==='true';
  if(collapsed){
   add(side?.querySelector('#pmNavCollapse'),'nav',0,'control',rail);
  }
  const controls='.semester-current,.sidebar-theme-toggle,#nav .sidebtn.active,.sidebar-report-button';
  [...side.querySelectorAll(controls)].forEach((el,i)=>add(el,'nav',i*35,'control',rail));
  const icons=side.querySelectorAll('#nav .sidebtn>svg:first-child,#ptSubjects>svg:first-child');
  [...icons].forEach((icon,i)=>{
   const bounds=measure(icon)?.box;
   if(!bounds||bounds.top<rail.top||bounds.bottom>rail.bottom)return;
   for(const part of icon.querySelectorAll(':scope > path'))outline(part,'nav',i*24,'icon');
  });
  if(!home)for(const el of side.querySelectorAll('#subjectNav .sidebtn'))add(el,'subjects',0,'control',rail);
 }
 if(home){
  const daily=main.querySelector(':scope > .home-daily'),panel=measure(daily);
  if(panel){
   for(const d of panelEdges(panel.box,panel.radius))line(d,'panel',0,'panel');
   for(const el of daily.querySelectorAll(':scope > .home-day-panel.home-reading,:scope > .pt-news')){
    const bounds=measure(el)?.box;
    if(bounds)line(divider(panel.box,bounds),'divider',el.classList.contains('pt-news')?0:65,'divider');
   }
   campus(daily.querySelector('.pt-pano'));
   add(daily.querySelector('.pt-lead'),'detail',0,'feature');
   [...daily.querySelectorAll('.pt-news-row:not([hidden]) .pt-photo')].forEach((el,i)=>add(el,'detail',70+i*45,'photo'));
   [...daily.querySelectorAll('.home-day-body .home-class-block')].forEach((el,i)=>add(el,'detail',i*55,'class'));
   add(daily.querySelector('.home-reading-mini .psb-cover-frame'),'detail',70,'book');
  }
  for(const el of home.querySelectorAll('.pt-home-actions button'))add(el,'nav',75,'control');
  add(main.querySelector('#pmTourLaunch'),'heading',50,'control');
  [...main.querySelectorAll('#homeCourses .course-grid > .course-card')].forEach((el,i)=>{
   const delay=Math.min(i,8)*35;
   add(el,'cards',delay,'course');
   const cover=measure(el.querySelector('.course-cover'))?.box;
   if(cover){
    const card=el.getBoundingClientRect();
    const d=cover.right<card.right-3?'M'+cover.right+' '+cover.top+'V'+cover.bottom:'M'+cover.left+' '+cover.bottom+'H'+cover.right;
    line(d,'cards',delay+100,'cover',getComputedStyle(el).getPropertyValue('--course-accent'));
   }
  });
 }else{
  [...(main?.children||[])].slice(0,12).forEach((el,i)=>add(el,'other',Math.min(i,7)*30));
 }
 layer.replaceChildren(frag);shapes=next;
}
let lastTick=-Infinity;const phaseValues=new Map();
function tick(now){
 if(finished)return;
 try{
  if(!motion.enabled()||document.hidden){finish();return}
  const t=Math.max(0,now-zero)*speed;
  if(t>=total){finish();return}
  if(root.dataset.psQuality==='performance'){finish();return}
  const economy=root.dataset.psQuality==='balanced';if(!layoutChanged&&now-lastTick<(economy?30:14)){frame=requestAnimationFrame(tick);return}lastTick=now;
  if(layoutChanged){layoutChanged=false;collect();}
  if(!fades.length)for(const [name,[start,end]] of Object.entries(phases)){const value=String(+introProgress(t,start,end).toFixed(3));if(phaseValues.get(name)!==value){phaseValues.set(name,value);root.style.setProperty('--pi-'+name,value)}}
  for(const shape of shapes){
   if(shape.done||t<shape.start)continue;
   const {path,strength,start,end,fadeAt,gone}=shape;
   if(t>=gone){path.setAttribute('opacity','0');shape.done=true;continue}
   if(!shape.drawn){
    const offset=Math.round((1-introProgress(t,start,end))*1000)/1000;
    if(shape.offset!==offset){shape.offset=offset;path.setAttribute('stroke-dashoffset',offset)}
    shape.drawn=t>=end;
   }
   if(t>=fadeAt)path.setAttribute('opacity',strength*(1-introProgress(t,fadeAt,gone)));
  }
  frame=requestAnimationFrame(tick);
 }catch(_){finish()}
}
// An interaction skips the opening rather than trapping focus or swallowing a click.
document.addEventListener('pointerdown',finish,{capture:true,passive:true});
document.addEventListener('keydown',finish,true);
document.addEventListener('focusin',finish,true);
document.addEventListener('visibilitychange',visibility);
window.addEventListener('resize',finish,{passive:true});
window.addEventListener('scroll',finish,{capture:true,passive:true});
window.addEventListener('pagehide',finish,{once:true});
window.addEventListener('uentzoul:route',finish);
window.addEventListener('popstate',finish);
requestStart();
})();
