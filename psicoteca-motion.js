/* Psicoteca Motion v1: fundação, sem alterar funcionalidades existentes. */
(function(){
'use strict';
if(window.PsicoMotion)return;
const key='psicoteca-motion-v1',root=document.documentElement,media=matchMedia('(prefers-reduced-motion: reduce)'),levels=['minimal','balanced','full'],active=new Set();
const timing=Object.freeze({press:120,icon:180,menu:200,tab:240,panel:280,special:450});
let preference='balanced',persistent=true,observer,queued=false;
function read(){try{const v=localStorage.getItem(key);persistent=true;return levels.includes(v)?v:'balanced'}catch(e){persistent=false;return 'balanced'}}
preference=read();
function effective(){return media.matches?'off':preference}
function enabled(){return effective()==='balanced'||effective()==='full'}
function duration(name){return enabled()?(name==='special'&&preference==='full'?600:timing[name]||timing.tab):0}
function cancel(){for(const a of active)a.cancel();active.clear()}
function apply(){root.dataset.psMotion=effective();Object.keys(timing).forEach(n=>root.style.setProperty('--pm-'+n,duration(n)+'ms'));if(!enabled())cancel();document.querySelectorAll('[data-pm-pref]').forEach(n=>n.value=preference);document.querySelectorAll('[data-pm-note]').forEach(n=>n.textContent=media.matches?'Movimento reduzido do dispositivo ativo.':persistent?'Preferência salva neste navegador.':'Preferência desta sessão.')}
function setPreference(v){if(!levels.includes(v))return false;preference=v;try{localStorage.setItem(key,v);persistent=true}catch(e){persistent=false}apply();return true}
function animate(el,frames,options={}){if(!enabled()||document.hidden||typeof el?.animate!=='function')return null;const a=el.animate(frames,{duration:duration('tab'),easing:'cubic-bezier(.2,.8,.2,1)',...options});active.add(a);const clean=()=>active.delete(a);a.addEventListener('finish',clean,{once:true});a.addEventListener('cancel',clean,{once:true});return a}
function mount(){queued=false;const row=document.querySelector('.sh-theme')?.closest('.sh-row');if(!row||row.parentElement.querySelector('[data-pm-pref]'))return;const node=document.createElement('div');node.className='sh-row';node.innerHTML='<div class="sh-row-copy"><strong>Intensidade das animações</strong><p data-pm-note></p></div><select class="sh-action" data-pm-pref aria-label="Intensidade das animações"><option value="minimal">Mínimo</option><option value="balanced">Equilibrado</option><option value="full">Completo</option></select>';row.after(node);node.querySelector('select').addEventListener('change',e=>setPreference(e.target.value));apply()}
function init(){mount();observer=new MutationObserver(records=>{if(queued)return;for(const r of records){if([...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.sh-theme,.sh-page')||n.querySelector?.('.sh-theme')))){queued=true;requestAnimationFrame(mount);break}}});observer.observe(document.body,{childList:true,subtree:true})}
window.PsicoMotion=Object.freeze({getPreference:()=>preference,setPreference,effective,enabled,duration,animate,cancel});
apply();if(media.addEventListener)media.addEventListener('change',apply);else media.addListener?.(apply);
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){preference=read();apply()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* A primeira pintura é estática por definição. O motor de movimento acima
   continua disponível para interações, sem alterar a opacidade do documento. */
