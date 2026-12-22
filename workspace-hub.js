/* The same launcher is used on first entry and after returning from a tool. */
(()=>{
'use strict';
const css=`
.workspace-hub.ws-studio{
 --ink:#23223e;--dim:#555771;--surface:#ffffffed;--line:rgba(60,58,99,.15);--brand:#7056a8;
 --art:clamp(90px,min(10.2vw,14.5dvh),140px);--gap:clamp(14px,1.4vw,22px);
 box-sizing:border-box;width:100%;max-width:1280px;margin:0 auto;padding:clamp(26px,5dvh,60px) clamp(22px,4vw,48px) 30px;
 color:var(--ink);font:400 15px/1.45 "Segoe UI",system-ui,sans-serif;text-align:left;
}
html[data-theme=dark] .workspace-hub.ws-studio{
 --ink:#f5f5ff;--dim:#bcbed3;--surface:rgba(30,31,54,.94);--line:rgba(208,211,255,.15);--brand:#c3b1ff;
}
.ws-studio *{box-sizing:border-box}
.ws-studio .ws-studio-kicker{display:flex;align-items:center;gap:8px;color:var(--dim);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.17em}
.ws-studio-kicker::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--brand)}
.ws-studio .ws-studio-head{margin:0 0 clamp(22px,3.6dvh,38px)}
.ws-studio .ws-studio-head h1{margin:6px 0 0;color:var(--ink);font-size:clamp(33px,3.5vw,44px);line-height:1.15;letter-spacing:-.045em;font-weight:750}
.ws-studio-head h1 span{color:var(--brand)}
.ws-studio .ws-studio-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:var(--gap)}
.ws-studio .ws-doc{--hue:#366cd8;--bright:#95bcff}
.ws-studio .ws-deck{--hue:#a75704;--bright:#ffc578}
.ws-studio .ws-notebook{--hue:#8142bf;--bright:#c7a3ff}
.ws-studio .ws-focus{--hue:#b23870;--bright:#ffa4cb}
.ws-studio .ws-mind{--hue:#087683;--bright:#7cdde3}
.ws-studio .ws-study{--hue:#177555;--bright:#7ce0bb}
.ws-studio .ws-tool{
 --tone:var(--hue);position:relative;appearance:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;
 width:100%;min-width:0;min-height:clamp(265px,37dvh,378px);padding:clamp(18px,3.1dvh,34px) clamp(16px,2vw,26px) clamp(16px,2.5dvh,26px);
 margin:0;border:1px solid var(--line);border-radius:20px;text-align:center;color:var(--ink);font:inherit;
 background:radial-gradient(ellipse 65% 67% at 50% 11%,color-mix(in srgb,var(--tone) 12%,transparent),transparent),var(--surface);
 box-shadow:0 5px 16px #16142f08,inset 0 1px 0 #ffffff0a;
}
html[data-theme=dark] .ws-studio .ws-tool{--tone:var(--bright)}
.ws-studio .ws-tool:enabled:hover{border-color:color-mix(in srgb,var(--tone) 72%,var(--line))}
.ws-studio .ws-tool:focus-visible{outline:3px solid var(--tone);outline-offset:3px}
.ws-studio .ws-tool:disabled{cursor:default}
.ws-studio .ws-tool:disabled img{opacity:.75}
.ws-studio .ws-tool img{display:block;flex:none;object-fit:contain;width:var(--art);height:var(--art);margin:0 auto;pointer-events:none;filter:drop-shadow(0 6px 6px #100e2a21)}
.ws-studio .ws-tool strong{display:block;margin:clamp(13px,2dvh,22px) 0 0;font:700 clamp(20px,2.1vw,24px)/1.2 "Segoe UI",system-ui,sans-serif;letter-spacing:-.035em;color:var(--ink)}
.ws-studio .ws-tool small{display:block;max-width:32ch;margin:7px auto clamp(14px,2.4dvh,24px);color:var(--dim);font:400 14px/1.45 "Segoe UI",system-ui,sans-serif;text-wrap:balance}
.ws-studio .ws-tool .more{display:flex;justify-content:center;align-items:center;gap:7px;margin:auto 0 0;color:var(--tone);font-size:13px;font-weight:650;line-height:1.4}
.ws-studio .ws-tool:enabled .more::after{content:"";width:7px;height:7px;box-sizing:border-box;border:solid currentColor;border-width:1.6px 1.6px 0 0;transform:rotate(45deg)}
.ws-studio .ws-tool:disabled .more{color:var(--dim)}
@media(min-width:761px) and (max-height:720px){
 .workspace-hub.ws-studio{--art:clamp(72px,13dvh,94px);padding-block:18px}
 .ws-studio .ws-studio-head{margin-bottom:16px}
 .ws-studio .ws-studio-head h1{font-size:32px}
 .ws-studio .ws-tool{padding:16px 12px;min-height:0}
 .ws-studio .ws-tool strong{margin-top:10px;font-size:20px}
 .ws-studio .ws-tool small{font-size:13px;margin:5px auto 12px}
}
@media(max-width:760px){
 .workspace-hub.ws-studio{--art:clamp(70px,14vw,105px);--gap:14px;padding:24px 18px}
 .ws-studio .ws-studio-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .ws-studio .ws-tool{min-height:0;padding:20px 13px}
 .ws-studio .ws-tool small{font-size:13px;margin:6px auto 14px}
}
@media(max-width:500px){
 .workspace-hub.ws-studio{--art:clamp(55px,9.5dvh,76px);--gap:10px;padding:16px 12px calc(16px + env(safe-area-inset-bottom))}
 .ws-studio .ws-studio-head{margin-bottom:16px}
 .ws-studio .ws-studio-head h1{font-size:29px;margin-top:3px}
 .ws-studio .ws-studio-kicker{font-size:9px}
 .ws-studio .ws-tool{border-radius:16px;padding:14px 6px}
 .ws-studio .ws-tool strong{font-size:clamp(15px,4.3vw,18px);margin-top:10px}
 .ws-studio .ws-tool small{font-size:12px;line-height:1.34;margin:5px auto 10px}
 .ws-studio .ws-tool .more{font-size:12px;gap:4px}
 .ws-studio .ws-tool:disabled .more{font-size:11px;line-height:17px}
}
@media(max-width:350px){
 .workspace-hub.ws-studio{padding-inline:8px;--gap:8px}
 .ws-studio .ws-tool small{display:none}
 .ws-studio .ws-tool strong{margin-bottom:12px;font-size:14px}
 .ws-studio .ws-tool .more{font-size:11px}
}
`;
const markup=`<section class="workspace-hub ws-studio">
 <header class="ws-studio-head"><span class="ws-studio-kicker">Espaço pessoal</span><h1>Meu Espaço<span>.</span></h1></header>
 <div class="ws-studio-grid" role="group" aria-label="Ferramentas de estudo">
  <button type="button" class="ws-tool ws-doc" data-do="library-doc">
   <img src="assets/meu-espaco/docs.png" alt="" width="256" height="256" decoding="async">
   <strong>PsicoDocs</strong><small>Escreva, formate e revise seus documentos.</small><span class="more">Abrir PsicoDocs</span>
  </button>
  <button type="button" class="ws-tool ws-deck" data-do="library-deck">
   <img src="assets/meu-espaco/slides.png" alt="" width="256" height="256" decoding="async">
   <strong>PsicoSlides</strong><small>Crie apresentações com mais de 700 modelos do Canva.</small><span class="more">Abrir PsicoSlides</span>
  </button>
  <button type="button" class="ws-tool ws-notebook" data-do="notebook">
   <img src="assets/meu-espaco/caderno.png" alt="" width="256" height="256" decoding="async">
   <strong>Caderno</strong><small>Organize anotações e ideias em páginas de estudo.</small><span class="more">Abrir Caderno</span>
  </button>
  <button type="button" class="ws-tool ws-focus" data-do="focus">
   <img src="assets/meu-espaco/concentracao.png" alt="" width="256" height="256" decoding="async">
   <strong>Concentração</strong><small>Estude com temporizador e sons de fundo.</small><span class="more">Abrir Concentração</span>
  </button>
  <button type="button" class="ws-tool ws-mind" data-do="mindmap">
   <img src="assets/meu-espaco/mapas.png" alt="" width="256" height="256" decoding="async">
   <strong>Mapas Mentais</strong><small>Conecte conceitos e visualize suas relações.</small><span class="more">Abrir Mapas Mentais</span>
  </button>
  <button type="button" class="ws-tool ws-study" data-do="study">
   <img src="assets/meu-espaco/aula.png" alt="" width="256" height="256" decoding="async">
   <strong>Modo Aula</strong><small>Veja o material e faça anotações lado a lado.</small><span class="more">Abrir Modo Aula</span>
  </button>
 </div>
</section>`;
function mount(app,phone){
 const doc=app.ownerDocument;
 if(!doc.getElementById('workspace-hub-style')){
  const style=doc.createElement('style');style.id='workspace-hub-style';style.textContent=css;doc.head.append(style);
 }
 app.innerHTML=markup;
 if(!phone)return;
 const grid=app.querySelector('.ws-studio-grid');
 for(const [name,copy] of Object.entries({doc:'Leia documentos e faça edições rápidas.',deck:'Veja os slides e ensaie a apresentação.',mind:'Consulte mapas e amplie os detalhes.'})){
  grid.querySelector('.ws-'+name+' small').textContent=copy;
 }
 for(const button of grid.querySelectorAll('.ws-notebook,.ws-study')){
  button.disabled=true;button.querySelector('.more').textContent='Computador ou tablet';grid.append(button);
 }
}
function needsRestore(){
 try{
  if(window.__psicoWorkspaceReloadConsumed)return false;
  if(sessionStorage.getItem('psico_spotify_focus_return'))return true;
  if(performance.getEntriesByType('navigation')[0]?.type!=='reload')return false;
  return ['editor','library','focus','mindmap'].includes(JSON.parse(sessionStorage.getItem('psico_workspace_reload_v2')||'null')?.view);
 }catch(_){return false}
}
function launch(frame,editorURL,phone){
 // A same-origin, empty frame keeps the tutorial and the workspace's viewport intact.
 const doc=frame.contentDocument;
 doc.documentElement.lang='pt-BR';doc.body.style.margin='0';doc.title='Meu Espaço · PsicoTeca';
 const app=doc.createElement('main');app.id='app';doc.body.append(app);
 const sync=()=>{doc.documentElement.dataset.theme=document.documentElement.dataset.theme||'light'};
 sync();mount(app,phone);
 const observer=new MutationObserver(()=>{
  if(!frame.isConnected||frame.contentDocument!==doc)observer.disconnect();else sync();
 });
 observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 observer.observe(frame.parentNode,{childList:true});
 frame.contentWindow.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
 frame.dataset.workspaceReady='true';
 window.__psicoWorkspaceReloadConsumed=true;
 try{sessionStorage.setItem('psico_workspace_reload_v2',JSON.stringify({view:'home'}))}catch(_){}
 app.addEventListener('click',e=>{
  const button=e.target.closest('button[data-do]');
  if(!button||button.disabled||frame.dataset.workspaceLaunch)return;
  const action=button.dataset.do;
  if(action==='notebook'){
   const link=document.getElementById('navCadernoPreview');
   if(!link?.disabled){if(window.PSICO_NOTEBOOK_OPEN)window.PSICO_NOTEBOOK_OPEN();else link?.click()}
   return;
  }
  if(action==='study'){window.PSICO_STUDY?.open('class');return}
  frame.dataset.workspaceLaunch=action;
  button.querySelector('.more').textContent='Abrindo…';
  frame.contentWindow.location.replace(editorURL);
 });
 let edge;
 doc.addEventListener('touchstart',e=>{edge=e.touches.length===1&&matchMedia('(max-width:760px)').matches?e.touches[0]:null},{passive:true});
 doc.addEventListener('touchmove',e=>{
  if(!edge||e.touches.length!==1){edge=null;return}
  const dx=e.touches[0].clientX-edge.clientX,dy=Math.abs(e.touches[0].clientY-edge.clientY);
  if(dx< -8||dy>12&&dy>dx*.8){edge=null;return}
  if(dx>12&&dx>dy*1.45&&e.cancelable)e.preventDefault();
  if(dx>=58&&dx>dy*1.45){edge=null;window.pmMobileDrawer?.open?.()}
 },{passive:false});
}
window.PsicoWorkspaceHub=Object.freeze({mount,launch,needsRestore});
function bindWarmup(){
 const nav=document.getElementById('navWorkspace');
 if(!nav)return;
 let warmed=false;
 const warm=()=>{
  if(warmed)return;
  warmed=true;
  for(const [,src] of markup.matchAll(/<img src="([^"]+)"/g)){
   const img=new Image();img.fetchPriority='low';img.src=src;
  }
 };
 for(const event of ['pointerenter','focus','pointerdown'])nav.addEventListener(event,warm,{once:true,passive:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindWarmup,{once:true});else bindWarmup();
})();
