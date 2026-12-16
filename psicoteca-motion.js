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
if(root.dataset.psQuality==='performance'||!motion?.enabled()||document.hidden||!window.requestAnimationFrame)return;
const ns='http://www.w3.org/2000/svg';
const phases={shell:[70,490],nav:[210,720],subjects:[340,850],daily:[490,1050],heading:[600,1070],cards:[720,1320],footer:[1040,1460],other:[320,950]};
const total=1510;
function introProgress(t,start,end){const x=Math.max(0,Math.min(1,(t-start)/(end-start)));return x*x*(3-2*x)}
// Só animar os nós medidos na abertura. Os cartões recriados depois já entram visíveis.
const entrances=[
 [
  "#siteSidebar",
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
  "#main .home-day-panel",
  "daily"
 ],
 [
  "#main :is(.course-intro,.course-empty)",
  "heading"
 ],
 [
  "#main .course-card",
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
  "#main .ps-home-account-slot",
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
    fades.push(node.animate([{opacity:0},{opacity:1}],{duration:end-start,delay:start,fill:'both',easing:'cubic-bezier(.33,0,.67,1)'}))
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
#psicoFirstDrawing{position:fixed;inset:0;width:100%;height:100%;z-index:110;pointer-events:none;overflow:hidden;color:var(--ink);contain:strict}
#psicoFirstDrawing rect,#psicoFirstDrawing path{fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
@media(prefers-reduced-motion:reduce){#psicoFirstDrawing{display:none}}
`;
document.head.append(style);
root.dataset.psIntro='active';
let finished=false,started=false,scheduled=false,frame=0,watchdog=0,zero=0,layer=null,shapes=[];
const rootObserver=new MutationObserver(()=>{if(!motion.enabled())finish();else requestStart()});
rootObserver.observe(root,{attributes:true,attributeFilter:['class','data-ps-motion','data-pm-nav-ready','data-pm-left-collapsed']});
function requestStart(){
 if(started||finished||scheduled||!root.classList.contains('app-ready')||root.dataset.pmNavReady!=='true')return;
 scheduled=true;
 // The deferred navigation script inserts the toggle and restores the rail.
 // Let its queued measurements and one paint finish before capturing any box.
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
 cancelAnimationFrame(frame);clearTimeout(watchdog);
 rootObserver.disconnect();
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
}
function visibility(){if(document.hidden)finish()}
function start(){
 if(started||finished)return;started=true;
 if(!motion.enabled()||document.hidden){finish();return}
 try{
  const side=document.getElementById('siteSidebar'),main=document.getElementById('main');
  if(!side||!main){finish();return}
  layer=document.createElementNS(ns,'svg');layer.id='psicoFirstDrawing';layer.setAttribute('aria-hidden','true');layer.setAttribute('focusable','false');document.body.append(layer);
  // Capture final reserved boxes once. Late content never moves a running stroke.
  collect();fadeIn();
  zero=performance.now();watchdog=setTimeout(finish,total+350);
  frame=requestAnimationFrame(tick);
 }catch(_){finish()}
}
function collect(){
 const vw=document.documentElement.clientWidth,vh=window.innerHeight;
 layer.setAttribute('viewBox','0 0 '+vw+' '+vh);
 const next=[],frag=document.createDocumentFragment();
 function add(el,phase,delay=0,line=false,clip=null){
  if(!el||next.length>=52||!el.getClientRects().length)return;
  const box=el.getBoundingClientRect(),cs=getComputedStyle(el);
  if(cs.visibility==='hidden'||box.width<5||box.height<5||box.right<=0||box.left>=vw||box.bottom<=0||box.top>=vh)return;
  // Skip rows outside the sidebar scrollport, or almost entirely clipped.
  if(clip&&(box.bottom<=clip.top||box.top>=clip.bottom||box.right<=clip.left||box.left>=clip.right))return;
  const x=Math.max(.7,box.left,clip?.left??0),y=Math.max(.7,box.top,clip?.top??0);
  const w=Math.min(vw-.7,box.right,clip?.right??vw)-x,h=Math.min(vh-.7,box.bottom,clip?.bottom??vh)-y;
  if(w<5||h<5)return;
  const path=document.createElementNS(ns,line?'path':'rect');
  if(line)path.setAttribute('d','M '+x+' '+(y+h-1)+' H '+(x+w));
  else{
   const radius=Math.min(16,w/2,h/2,parseFloat(cs.borderTopLeftRadius)||0);
   for(const [k,v] of Object.entries({x,y,width:w,height:h,rx:radius}))path.setAttribute(k,String(v));
  }
  path.setAttribute('pathLength','1');path.setAttribute('stroke-dasharray','1');path.setAttribute('stroke-dashoffset','1');
  const accent=cs.getPropertyValue('--course-accent').trim()||cs.getPropertyValue('--class-color').trim();
  if(accent)path.style.stroke=accent;
  frag.append(path);next.push({path,phase,delay});
 }
 const side=document.getElementById('siteSidebar'),main=document.getElementById('main');
 const sideBox=side?.getBoundingClientRect();
 add(side,'shell');
 // Use the actual compact rail geometry, including the newly inserted toggle.
 const collapsed=matchMedia('(min-width:761px)').matches&&root.dataset.pmLeftCollapsed==='true';
 if(collapsed){
  add(side?.querySelector('#pmNavCollapse'),'nav',0,false,sideBox);
  add(side?.querySelector('.sidebar-theme-toggle'),'nav',40,false,sideBox);
 }
 add(side?.querySelector('.semester-current'),'nav',0,false,sideBox);
 [...(side?.querySelectorAll('#nav .sidebtn,.mobile-brand-actions button,.mobile-subject-toggle')||[])].forEach((el,i)=>add(el,'nav',Math.min(i,8)*18,false,sideBox));
 [...(side?.querySelectorAll('#subjectNav .sidebtn,.navlbl')||[])].forEach((el,i)=>add(el,'subjects',Math.min(i,9)*16,el.classList.contains('navlbl'),sideBox));
 if(main?.querySelector('.home-brand-hero')){
  [...main.querySelectorAll('.home-day-panel')].forEach((el,i)=>add(el,'daily',i*45));
  // Draw reserved content areas, not the variable rows returned after authentication.
  [...main.querySelectorAll('.home-day-body')].forEach((el,i)=>add(el,'daily',85+i*35,true));
  add(main.querySelector('.course-intro'),'heading',0,true);
  [...main.querySelectorAll('.course-card')].forEach((el,i)=>add(el,'cards',Math.min(i,10)*23));
  add(main.querySelector('.ps-home-account-slot button'),'nav',70);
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
  const t=Math.max(0,now-zero);
  if(t>=total){finish();return}
  if(root.dataset.psQuality==='performance'){finish();return}
  const economy=root.dataset.psQuality==='balanced';if(now-lastTick<(economy?30:14)){frame=requestAnimationFrame(tick);return}lastTick=now;
  if(!fades.length)for(const [name,[start,end]] of Object.entries(phases)){const value=String(+introProgress(t,start,end).toFixed(3));if(phaseValues.get(name)!==value){phaseValues.set(name,value);root.style.setProperty('--pi-'+name,value)}}
  for(const shape of shapes){const {path,phase,delay}=shape;
   const [start,end]=phases[phase];
   const draw=introProgress(t,start-150+delay,Math.min(end-110,start+300+delay));
   const fade=1-introProgress(t,end-210,end+70);
   const offset=String(+(1-draw).toFixed(3)),opacity=String(+(.65*fade).toFixed(3));if(shape.offset!==offset){shape.offset=offset;path.setAttribute('stroke-dashoffset',offset)}if(shape.opacity!==opacity){shape.opacity=opacity;path.setAttribute('opacity',opacity)}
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
requestStart();
})();
