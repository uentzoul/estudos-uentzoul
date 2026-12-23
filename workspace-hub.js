/* Shared by the lightweight first view and the full editor's home screen. */
(()=>{
'use strict';
const css=`
.workspace-hub.ws-studio{
 --ink:#21223b;--sub:#545973;--quiet:#646983;--brand:#6343b2;--on:#fff;
 --rule:#383d681f;--hover:#5a50980d;--paper:#fff;--base:#f7f8fc;--gold:#986009;
 --pad:clamp(28px,5.8vw,88px);
 background:var(--base);color:var(--ink);text-align:left;min-height:100dvh;width:100%;margin:0;
 padding:clamp(54px,6.6dvh,76px) var(--pad) calc(42px + env(safe-area-inset-bottom));
 font:400 15px/1.45 "Segoe UI",system-ui,sans-serif;color-scheme:light;
}
html[data-theme=dark] .workspace-hub.ws-studio{
 --ink:#f0f1fa;--sub:#bac0d7;--quiet:#a0a8c4;--brand:#bba6ff;--on:#21193c;
 --rule:#c4ceff25;--hover:#a1afff10;--paper:#242841;--base:#16192c;--gold:#f3c469;color-scheme:dark;
}
.ws-studio,.ws-studio *{box-sizing:border-box}
.ws-studio .ws-wrap{max-width:1100px;margin:auto}
.ws-studio :is(p,h1,h2,ul){margin:0;padding:0}
.ws-studio :is(button,input,select){font:inherit;line-height:1.35;margin:0;border:0;padding:0;letter-spacing:normal;text-transform:none;color:inherit;box-shadow:none;background:none;min-width:0}
.ws-studio button{cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:9px;font-weight:550}
.ws-studio button:disabled{cursor:default;opacity:.58}
.ws-studio button:hover:enabled{background:var(--hover)}
.ws-studio :is(button,input,select):focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.ws-studio [hidden]{display:none!important}
.ws-studio svg{display:block;flex:none;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
.ws-studio .ws-head,.ws-studio .ws-nav{display:flex;align-items:center;justify-content:space-between;gap:16px}
.ws-studio .ws-head h1{font:650 clamp(30px,3vw,39px)/1.17 "Segoe UI",system-ui,sans-serif;letter-spacing:-.04em;color:inherit}
.ws-studio .ws-create{position:relative}
.ws-studio .ws-add,.ws-studio .ws-add:hover:enabled{background:var(--brand);color:var(--on);height:42px;padding:0 16px 0 13px;font-size:15px;font-weight:650}
.ws-studio .ws-add:hover:enabled{filter:brightness(1.07)}
.ws-studio .ws-add:not([aria-controls]) svg:last-child{display:none}
.ws-studio .ws-add svg:last-child{width:15px;margin-left:3px}
.ws-studio .ws-create-list{position:absolute;z-index:5;top:calc(100% + 7px);right:0;width:218px;background:var(--paper);box-shadow:0 8px 26px #14132820;border:1px solid var(--rule);border-radius:13px;padding:6px}
.ws-studio .ws-create-list button{justify-content:flex-start;width:100%;font-size:14px;gap:11px;padding:10px}
.ws-studio .ws-create-list svg,.ws-studio .ws-entry svg{width:25px;height:27px}
.ws-studio .ws-tools{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));margin:clamp(26px,4.6dvh,52px) 0 clamp(26px,5.2dvh,64px);gap:4px}
.ws-studio .ws-tool{flex-direction:column;position:relative;gap:14px;min-width:0;padding:15px 0;border-radius:14px}
.ws-studio .ws-tool strong{font-size:clamp(14px,1.32vw,16px);font-weight:600;letter-spacing:-.015em;line-height:1.3}
.ws-studio .ws-tool small{font-size:11px;color:var(--sub);margin-top:-10px;line-height:1.2}
.ws-studio .ws-tool svg{width:clamp(48px,5.2vw,64px);height:auto;aspect-ratio:1}
.ws-studio .ws-file-icon{stroke:none;fill:none}
.ws-studio .ws-tool[aria-busy=true] strong{color:var(--brand)}
.ws-studio .ws-nav{border-bottom:1px solid var(--rule);align-items:flex-end}
.ws-studio .ws-tabs{display:flex;gap:clamp(20px,3vw,40px)}
.ws-studio .ws-tabs button{position:relative;font-size:17px;gap:9px;padding:12px 1px 17px;color:var(--sub);font-weight:600;border-radius:0}
.ws-studio .ws-tabs button:is(:hover,[aria-pressed=true]){color:var(--ink);background:none}
.ws-studio .ws-tabs button[aria-pressed=true]::after{content:"";position:absolute;height:3px;bottom:-1px;left:0;right:0;background:var(--brand);border-radius:3px}
.ws-studio .ws-tabs button[aria-pressed=true] svg{color:var(--brand)}
.ws-studio .ws-search{position:relative;display:flex;align-items:center;width:min(33vw,320px);margin:0 0 11px;color:var(--quiet)}
.ws-studio .ws-search svg{position:absolute;left:13px;pointer-events:none;width:17px}
.ws-studio .ws-search input{display:block;width:100%;background:transparent;border:1px solid var(--rule);height:39px;padding:0 12px 0 40px;color:var(--ink);font-size:14px;border-radius:9px}
.ws-studio .ws-search input::placeholder{color:var(--quiet);opacity:1}
.ws-studio .ws-search input:focus{border-color:var(--brand);outline:0;background:var(--paper)}
.ws-studio .ws-table{list-style:none}
.ws-studio .ws-row,.ws-studio .ws-fields{display:grid;align-items:center;grid-template-columns:minmax(0,1fr) 48px;border-bottom:1px solid var(--rule)}
.ws-studio .ws-fields>div,.ws-studio .ws-entry{display:grid;grid-template-columns:minmax(0,1fr) 23% 20%;align-items:center;gap:14px;text-align:left;padding-left:14px}
.ws-studio .ws-fields{font-size:13px;color:var(--quiet);font-weight:500;padding:15px 0}
.ws-studio .ws-fields button{justify-content:start;gap:6px;color:inherit;border-radius:3px;justify-self:start}
.ws-studio .ws-fields button svg{width:14px;height:14px}
.ws-studio .ws-fields button[aria-pressed=false] svg{visibility:hidden}
.ws-studio .ws-row:hover{background:var(--hover)}
.ws-studio .ws-entry{height:68px;font-size:14px;color:var(--sub)}
.ws-studio .ws-entry:hover:enabled{background:none}
.ws-studio .ws-entry span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:400}
.ws-studio .ws-entry .ws-name{display:flex;align-items:center;gap:15px;color:var(--ink);min-width:0}
.ws-studio .ws-name b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;font-size:15px}
.ws-studio .ws-star{color:var(--quiet);width:40px;height:40px;justify-self:center}
.ws-studio .ws-star[aria-pressed=true]{color:var(--gold)}
.ws-studio .ws-star[aria-pressed=true] svg{fill:currentColor}
.ws-studio .ws-extra{color:var(--brand);font-size:14px;margin:14px auto;padding:9px 16px}
.ws-studio .ws-empty{display:flex;align-items:center;justify-content:center;gap:clamp(35px,7vw,100px);min-height:clamp(255px,35vh,385px);padding:36px 0}
.ws-studio .ws-scene{width:clamp(200px,23vw,295px);height:auto;stroke-width:1.8;color:#7773aa;--page:#f7f7ff;--wash:#dad9f5;--lamp:#e6a449;--leaf:#79aeb1}
html[data-theme=dark] .ws-studio .ws-scene{color:#9e9cdb;--page:#232942;--wash:#35385c;--lamp:#f1bf73;--leaf:#68aaa9}
.ws-studio .ws-empty h2{font-weight:600;font-size:clamp(20px,2.1vw,25px);letter-spacing:-.025em;line-height:1.25}
.ws-studio .ws-empty p{font-size:15px;color:var(--sub);line-height:1.6;max-width:38ch;margin-top:9px;text-wrap:pretty}
.ws-studio .ws-empty button{color:var(--brand);font-weight:600;padding:8px 0;margin-top:10px;gap:7px}
.ws-studio .ws-empty button:hover:enabled{background:none;text-decoration:underline}
.ws-studio .ws-status{font-size:14px;color:var(--sub);padding-top:14px}
.ws-studio .ws-status:empty{display:none}
@media(max-width:920px){
 .workspace-hub.ws-studio{--pad:4.5vw;padding-top:64px}
 .ws-studio .ws-fields>div,.ws-studio .ws-entry{grid-template-columns:minmax(0,1fr) 25% 22%;padding-left:6px}
}
@media(min-width:581px) and (max-width:760px){.ws-studio .ws-head .ws-create{margin-right:36px}}
@media(max-width:760px){
 .workspace-hub.ws-studio{padding-top:30px}
 .ws-studio .ws-head{padding-right:0}
 .ws-studio .ws-tool{justify-content:flex-start}
 .ws-studio .ws-tools{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 3px;margin:24px 0 32px}
 .ws-studio .ws-tool{gap:10px;padding:9px 0}
 .ws-studio .ws-tool small{margin-top:-6px}
 .ws-studio .ws-tabs button{font-size:15px;padding-bottom:14px}
 .ws-studio .ws-tabs button svg{width:17px}
 .ws-studio .ws-fields>div,.ws-studio .ws-entry{grid-template-columns:minmax(0,1fr) 130px}
 .ws-studio .ws-kind{display:none!important}
 .ws-studio .ws-search{margin-bottom:6px}
 .ws-studio .ws-entry{height:62px}
 .ws-studio .ws-name b{font-size:14px}
}
@media(max-width:580px){
 .workspace-hub.ws-studio{--pad:5vw;padding-top:23px}
 .ws-studio .ws-head h1{font-size:27px}
 .ws-studio .ws-add{height:38px;padding:0 12px 0 10px;gap:5px;font-size:14px}
 .ws-studio .ws-tools{margin:24px -6px 23px;row-gap:15px}
 .ws-studio .ws-tool{padding:5px 0}
 .ws-studio .ws-tool svg{width:clamp(38px,11vw,49px)}
 .ws-studio .ws-tool strong{font-size:clamp(12px,3.45vw,15px)}
 .ws-studio .ws-tool small{font-size:10px}
 .ws-studio .ws-nav{flex-direction:column-reverse;align-items:stretch;gap:8px}
 .ws-studio .ws-search{width:100%;margin:0}
 .ws-studio .ws-search input{font-size:16px;height:42px}
 .ws-studio .ws-tabs{gap:27px}
 .ws-studio .ws-fields{display:none}
 .ws-studio .ws-row{grid-template-columns:minmax(0,1fr) 40px}
 .ws-studio .ws-entry{height:70px;grid-template-columns:1fr;grid-template-rows:23px 17px;align-content:center;gap:0;padding:0}
 .ws-studio .ws-entry .ws-name{gap:12px}
 .ws-studio .ws-entry svg{position:relative;top:8px}
 .ws-studio .ws-entry .ws-name{overflow:visible}
 .ws-studio .ws-entry .ws-date{padding-left:37px;font-size:12px}
 .ws-studio .ws-empty{min-height:0;gap:18px;flex-direction:column;padding:30px 0 10px;text-align:center}
 .ws-studio .ws-empty p{font-size:14px;margin:8px auto 0;text-wrap:balance}
 .ws-studio .ws-empty button{margin:7px auto 0}
 .ws-studio .ws-scene{width:168px}
}
`;
const star='<path d="m12 3 2.83 5.75 6.35.93-4.59 4.47 1.09 6.33L12 17.49l-5.68 2.99 1.09-6.33-4.59-4.47 6.35-.93Z"/>';
const lens='<circle cx="10.4" cy="10.4" r="6.8"/><path d="m15.7 15.7 5 5"/>';
const drawing=`<svg class="ws-scene" viewBox="0 0 300 178" aria-hidden="true">
 <path d="M13 158h276M36 165h69m7 0h7m57 0h91" opacity=".55"/>
 <path fill="var(--lamp)" stroke="none" opacity=".09" d="M114 56 66 151h145l-72-99Z"/>
 <path d="m46 146-19-84 73-40 4 7-67 38 18 79Z" fill="var(--wash)"/>
 <path d="M52 75 38 99m6-16-6-14 17 3Z" fill="var(--page)"/>
 <circle cx="32" cy="64" r="8" fill="var(--page)"/><circle cx="32" cy="64" r="2"/>
 <path d="M28 157v-4q0-8 19-8h10q17 0 17 9v3Z" fill="var(--wash)"/>
 <g transform="rotate(-21 121 44)">
  <rect x="112" y="12" width="17" height="21" rx="4" fill="var(--wash)"/>
  <circle cx="121" cy="54" r="10" stroke="var(--lamp)" fill="var(--lamp)"/>
  <path d="M94 54q3-27 26-27t27 27Z" fill="var(--wash)"/><path d="M106 41q4-6 11-7M121 71v7m-19-10-5 7m43-7 5 7" stroke="var(--lamp)"/>
 </g>
 <g fill="var(--page)">
  <path d="M153 143H87a7 7 0 0 0 0 14h67q-5-7-1-14Z"/><path d="m86 130 76 1a6 6 0 0 1 0 12H86q5-6 0-13Z" fill="var(--wash)"/>
  <path d="m89 118 62-15 3 12-62 15a6 6 0 0 1-3-12Z"/>
  <path d="m100 121 43-10m-45 26h51m-60 13h43" opacity=".6"/>
  <path d="M136 132v17l5-4 4 4v-17" fill="var(--lamp)" stroke="var(--lamp)"/>
  <path d="M187 147h-8q-9 0-9-10t11-7M179 125h34l-2 24q-1 8-8 8h-13q-7 0-9-8Z"/>
  <path d="M194 112c-12-10 9-11-1-24m9 30c-6-6 7-9 2-16" opacity=".7"/>
  <path d="M186 141q9-7 20 0" stroke="var(--lamp)"/>
 </g>
 <g fill="var(--leaf)" stroke="var(--leaf)">
  <path d="M253 127q-6-32 1-56m-4 36q-2-9-17-18m20 28q6-16 20-20" fill="none"/>
  <path d="M252 88q-10-25 9-40 6 23-9 40ZM242 96q-19-2-23-23 22 7 23 23Zm19 10q1-19 24-23-3 19-24 23Z"/>
 </g>
 <path d="M232 124h40l-5 27q-1 6-8 6h-14q-7 0-8-6Z" fill="var(--wash)"/><rect x="230" y="121" width="44" height="8" rx="3" fill="var(--page)"/>
</svg>`;
const markup=`<section class="workspace-hub ws-studio" aria-label="Meu Espaço"><div class="ws-wrap">
 <div class="ws-head"><h1>Meu Espaço</h1>
  <div class="ws-create">
   <button type="button" class="ws-add" aria-expanded="false" aria-controls="wsCreate"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>Novo<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
   <div id="wsCreate" class="ws-create-list" hidden></div>
  </div>
 </div>
 <div class="ws-tools" role="group" aria-label="Ferramentas de estudo">
  <button type="button" class="ws-tool" data-do="library-doc" title="Documentos de texto"><svg viewBox="0 0 56 56" class="ws-file-icon" aria-hidden="true"><path fill="#568af1" d="M13 4h21l12 12v32q0 4-4 4H13q-4 0-4-4V8q0-4 4-4Z"/><path fill="#aacfff" d="M34 4v9q0 3 3 3h9Z"/><path stroke="white" stroke-width="3" d="M18 24h19M18 32h19M18 40h12"/></svg><strong>PsicoDocs</strong></button>
  <button type="button" class="ws-tool" data-do="library-deck" title="Apresentações e modelos"><svg viewBox="0 0 56 56" class="ws-file-icon" aria-hidden="true"><path stroke="#ed9452" stroke-width="4" d="M28 34v10m-11 6 11-6 11 6"/><rect x="6" y="10" width="44" height="29" rx="4" fill="#ffb96d"/><path fill="#e87b40" d="M6 9h44v9H6Z"/><rect x="3" y="6" width="50" height="8" rx="3" fill="#ff9a55"/><path fill="#fff6e7" d="M22 21v11l12-5.5Z"/></svg><strong>PsicoSlides</strong></button>
  <button type="button" class="ws-tool" data-do="notebook" title="Cadernos do semestre"><svg viewBox="0 0 56 56" class="ws-file-icon" aria-hidden="true"><rect x="9" y="5" width="39" height="46" rx="5" fill="#8263d4"/><rect x="12" y="9" width="34" height="39" rx="3" fill="#efeaff"/><rect x="10" y="5" width="38" height="39" rx="4" fill="#ad90f8"/><path fill="#8666db" d="M14 5h4v39h-4q-5 0-5 5V10q0-5 5-5Z"/><path stroke="#fff" stroke-width="3" d="M25 16h15m-15 7h10"/><path fill="#ffd283" d="M32 41h8v12l-4-3-4 3Z"/></svg><strong>Caderno</strong></button>
  <button type="button" class="ws-tool" data-do="mindmap" title="Organizar ideias em mapas"><svg viewBox="0 0 56 56" class="ws-file-icon" aria-hidden="true"><path fill="none" stroke="#45b8b1" stroke-width="4" d="M14 28h9c11 0 4-16 17-16m-20 16c16 0 5 16 20 16"/><rect x="2" y="20" width="20" height="16" rx="5" fill="#42c3b2"/><rect x="34" y="4" width="20" height="16" rx="5" fill="#84d9da"/><rect x="34" y="36" width="20" height="16" rx="5" fill="#51b9cf"/></svg><strong>Mapas Mentais</strong></button>
  <button type="button" class="ws-tool" data-do="focus" title="Temporizador e sons de fundo"><svg viewBox="0 0 56 56" class="ws-file-icon" aria-hidden="true"><path stroke="#cb6492" stroke-width="4" d="M28 6v8m13 2 4-5"/><rect x="20" y="2" width="16" height="6" rx="3" fill="#f498b6"/><circle cx="28" cy="31" r="21" fill="#eb7fa3"/><path fill="#ffbbce" d="M28 14a17 17 0 0 1 17 17H28Z"/><path stroke="#fff" stroke-width="3" d="M28 19v12l8 5"/><circle cx="28" cy="31" r="2.5" fill="white"/></svg><strong>Concentração</strong></button>
  <button type="button" class="ws-tool" data-do="study" title="Material e anotações lado a lado"><svg viewBox="0 0 56 56" class="ws-file-icon" aria-hidden="true"><path fill="#369576" d="M2 13q14-3 26 4 12-7 26-4v34q-15-3-26 3-11-6-26-3Z"/><path fill="#80d9a8" d="M6 7q11-2 22 5v33q-10-6-22-5Z"/><path fill="#56bd92" d="M50 7q-11-2-22 5v33q10-6 22-5Z"/><path stroke="#f1fff5" stroke-width="2.6" fill="none" d="M13 17q5 0 9 2m-9 6q5 0 9 2m12-8q4-2 9-2m-9 10q4-2 9-2"/></svg><strong>Modo Aula</strong></button>
 </div>
 <div class="ws-nav">
  <div class="ws-tabs" role="group" aria-label="Mostrar arquivos">
   <button type="button" data-view="all" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5v5h5M3.3 10a9 9 0 1 1 1.2 7M12 7v5l3 2"/></svg>Recentes</button>
   <button type="button" data-view="star" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">${star}</svg>Favoritos</button>
  </div>
  <label class="ws-search"><svg viewBox="0 0 24 24" aria-hidden="true">${lens}</svg><input type="search" autocomplete="off" aria-label="Pesquisar arquivos" placeholder="Pesquisar arquivos"></label>
 </div>
 <div class="ws-status" role="status"></div>
 <div class="ws-fields" hidden><div>
  <button type="button" data-order="name" aria-pressed="false">Nome<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-6 6 6-6 6 6"/></svg></button>
  <span class="ws-kind">Ferramenta</span>
  <button type="button" data-order="date" aria-pressed="true">Última atividade<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6"/></svg></button>
 </div></div>
 <ul class="ws-table" aria-label="Arquivos"></ul>
 <button type="button" class="ws-extra" hidden>Mostrar mais</button>
 <div class="ws-empty" hidden>${drawing}<div><h2></h2><p></p><button type="button" hidden></button></div></div>
</div></section>`;
const apps={doc:'PsicoDocs',deck:'PsicoSlides',notebook:'Caderno',mind:'Mapas Mentais'};
const token=(kind,id,sem)=>JSON.stringify([kind,String(id),kind==='notebook'?sem:'']);
const prefKey=uid=>'psicoteca:workspace:recent:v1:'+uid;
function preferences(uid){
 try{
  const data=JSON.parse(localStorage.getItem(prefKey(uid))||'{}');
  return {stars:new Set(Array.isArray(data.stars)?data.stars:[]),seen:new Map(Array.isArray(data.seen)?data.seen:[])};
 }catch(_){return {stars:new Set(),seen:new Map()}}
}
function savePreferences(uid,{stars,seen}){
 try{
  localStorage.setItem(prefKey(uid),JSON.stringify({stars:[...stars],seen:[...seen].slice(-200)}));
  return true;
 }catch(_){return false}
}
function remember(uid,kind,id,sem){
 if(!uid||!id||!Object.hasOwn(apps,kind))return;
 const prefs=preferences(uid),key=token(kind,id,sem);
 prefs.seen.delete(key);prefs.seen.set(key,Date.now());
 savePreferences(uid,prefs);
}
function fileIndex(local,cloud,maps,books,sem,seen){
 const index=new Map(),shared=new Set(cloud.map(row=>row?.id).filter(Boolean));
 function add(kind,id,title,date){
  if(!id||!Object.hasOwn(apps,kind))return;
  const key=token(kind,id,sem),time=Math.max(Number(date)||0,Number(seen.get(key))||0);
  index.set(key,{kind,id,key,title:String(title||'').trim()||'Sem título',time:Number.isFinite(new Date(time).getTime())?time:0});
 }
 for(const file of local){
  if(!file||file._draft||file._cloud||shared.has(file.sharedSource)||!['doc','deck'].includes(file.kind))continue;
  if(!file.recoveryOf&&!file.sharedSource&&['','Sem título','Documento sem título','Apresentação sem título'].includes(String(file.title||'').trim())){
   if(file.kind==='doc'&&!/<(?:img|table|hr)\b/i.test(file.html)&&!String(file.html||'').replace(/<[^>]*>|&nbsp;|[\s\u200b-\u200d\ufeff]/g,''))continue;
   if(file.kind==='deck'&&(file.slides?.length||0)<=1&&!file.slides?.some?.(s=>s?.objects?.length||s?.notes?.trim?.()||s?.bg&&s.bg!=='#ffffff'))continue;
  }
  add(file.kind,file.id,file.title,file.updated);
 }
 for(const row of cloud)if(['doc','deck'].includes(row?.kind))add(row.kind,row.id,row.title,Date.parse(row.updated_at));
 for(const m of maps)if(Array.isArray(m?.nodes)&&Array.isArray(m?.edges))add('mind',m.id,m.title,m.updated);
 for(const b of books)if(b?.pages?.length)add('notebook',b.id,b.name,0);
 return [...index.values()];
}
const fold=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filtered(files,stars,favorites,search,order){
 const term=fold(search.trim());
 return files.filter(f=>(!favorites||stars.has(f.key))&&(!term||fold(f.title+' '+apps[f.kind]).includes(term)))
  .sort((a,b)=>(order==='date'&&b.time-a.time)||a.title.localeCompare(b.title,'pt-BR',{numeric:true}));
}
function shortDate(time){
 if(!time)return '—';
 const d=new Date(time),now=new Date(),clock=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
 if(d.toDateString()===now.toDateString())return 'Hoje, '+clock;
 now.setDate(now.getDate()-1);
 if(d.toDateString()===now.toDateString())return 'Ontem, '+clock;
 return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'});
}
function mount(app,phone,openTarget){
 const doc=app.ownerDocument,win=doc.defaultView,host=win.parent;
 if(!doc.getElementById('workspace-hub-style')){
  const style=doc.createElement('style');style.id='workspace-hub-style';style.textContent=css;doc.head.append(style);
 }
 app.innerHTML=markup;
 const root=app.firstElementChild,$=s=>root.querySelector(s),tools=$('.ws-tools');
 const icons={};
 for(const [i,kind] of ['doc','deck','notebook','mind'].entries())icons[kind]=tools.children[i].querySelector('svg');
 if(phone){
  for(const action of ['notebook','study']){
   const b=$('[data-do="'+action+'"]');b.disabled=true;
   const note=doc.createElement('small');note.textContent='PC ou tablet';b.append(note);tools.append(b);
  }
 }
 const entries=$('.ws-table'),search=$('.ws-search input'),status=$('.ws-status'),empty=$('.ws-empty'),cta=$('.ws-empty button');
 const add=$('.ws-add'),menu=$('.ws-create-list'),more=$('.ws-extra');
 const current=()=>{
  const u=host.uentzoulAIAuth?.user?.();
  return u?.id&&!u.is_anonymous?String(u.id):null;
 };
 const semester=()=>host.uentzoulProfileBridge?.semester?.()||host.uentzoulLibraryApp?.semester?.()||'2026/2';
 const canReadBooks=()=>!phone&&!host.PSICO_NOTEBOOK_IS_PHONE?.()&&!host.uentzoulContestAccess?.isOnlyContest?.();
 let uid,sem,files=[],favorites=false,order='date',limit=16,revision=0,waiting=false;
 let prefs,missing=[],stopped=false;
 const valid=()=>!stopped&&root.isConnected&&current()===uid&&semester()===sem;
 function toggleMenu(show){
  menu.hidden=!show;add.setAttribute('aria-expanded',String(show));
 }
 function request(target){
  if(!valid()){refresh();return}
  if(!uid){host.uentzoulAIAuth?.openLogin?.();return}
  if(target.kind==='notebook'){
   if(canReadBooks()&&host.PSICO_NOTEBOOK_OPEN?.()===true){
    const frame=host.document.getElementById('uentzoulCadernoFrame');
    if(frame?.dataset.nbSemester===sem)frame.dataset.wsBook=JSON.stringify({uid,sem,id:target.id});
   }
   return;
  }
  openTarget({uid,...target});
 }
 function start(kind){toggleMenu(false);request({kind,create:true})}
 for(const [kind,label] of Object.entries({doc:'Documento',deck:'Apresentação',mind:'Mapa mental'})){
  if(phone&&kind!=='doc')continue;
  const b=doc.createElement('button');b.type='button';b.append(icons[kind].cloneNode(true),label);
  b.onclick=()=>start(kind);menu.append(b);
 }
 if(phone){add.removeAttribute('aria-expanded');add.removeAttribute('aria-controls');add.setAttribute('aria-label','Novo documento')}
 add.onclick=()=>phone?start('doc'):toggleMenu(menu.hidden);
 function outside(e){if(!e.target.closest('.ws-create'))toggleMenu(false)}
 doc.addEventListener('click',outside);
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!menu.hidden){toggleMenu(false);add.focus()}
  if(e.target===add&&e.key==='ArrowDown'&&!phone){e.preventDefault();toggleMenu(true);menu.firstElementChild.focus()}
 });
 $('.ws-create').addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget))toggleMenu(false)});
 function showEmpty(title,copy,label,action){
  empty.hidden=false;$('.ws-empty h2').textContent=title;$('.ws-empty p').textContent=copy;
  cta.hidden=!label;cta.textContent=label||'';cta.onclick=action||null;
 }
 function starButton(b,f){
  const active=prefs.stars.has(f.key);
  b.setAttribute('aria-pressed',String(active));b.title=active?'Remover dos favoritos':'Adicionar aos favoritos';
  b.setAttribute('aria-label',b.title+' · '+f.title);
 }
 function row(f){
  const li=doc.createElement('li');li.className='ws-row';
  li.innerHTML='<button type="button" class="ws-entry"><span class="ws-name"><b></b></span><span class="ws-kind"></span><span class="ws-date"></span></button><button type="button" class="ws-star"><svg viewBox="0 0 24 24" aria-hidden="true">'+star+'</svg></button>';
  const link=li.firstElementChild,flag=li.lastElementChild;
  link.firstElementChild.prepend(icons[f.kind].cloneNode(true));
  link.querySelector('b').textContent=f.title;link.querySelector('.ws-kind').textContent=apps[f.kind];
  link.querySelector('.ws-date').textContent=shortDate(f.time);
  link.title=f.title+' · '+apps[f.kind];link.setAttribute('aria-label','Abrir '+link.title);
  link.onclick=()=>request({kind:f.kind,id:f.id});
  starButton(flag,f);
  flag.onclick=()=>{
   if(!valid()){refresh();return}
   const next=preferences(uid);
   if(next.stars.has(f.key))next.stars.delete(f.key);else next.stars.add(f.key);
   if(!savePreferences(uid,next)){status.textContent='Não foi possível salvar os favoritos neste navegador.';return}
   prefs=next;
   if(!favorites){starButton(flag,f);return}
   const pos=Array.from(entries.children).indexOf(li);
   paint();(entries.children[pos]?.lastElementChild||entries.lastElementChild?.lastElementChild||cta).focus();
  };
  return li;
 }
 function paint(){
  if(!valid())return;
  const list=filtered(files,prefs.stars,favorites,search.value,order);
  entries.replaceChildren(...list.slice(0,limit).map(row));
  more.hidden=list.length<=limit;$('.ws-fields').hidden=!list.length;
  empty.hidden=true;
  status.textContent=missing.length?'Não foi possível carregar '+missing.join(' e ')+'.':(!list.length&&waiting?'Buscando arquivos…':'');
  if(list.length||waiting)return;
  if(!uid)return showEmpty('Seus arquivos','Entre na sua conta para acessar seus materiais e marcar favoritos.','Entrar',()=>host.uentzoulAIAuth?.openLogin?.());
  if(search.value.trim())return showEmpty('Nenhum resultado','Tente buscar pelo nome do arquivo ou da ferramenta.','Limpar busca',()=>{search.value='';paint();search.focus()});
  if(favorites)return showEmpty('Nenhum favorito ainda','Em Recentes, clique na estrela ao lado de um arquivo para guardar um atalho aqui.','Ver recentes',()=>$('[data-view="all"]').click());
  if(missing.length)return showEmpty('Arquivos indisponíveis','Você ainda pode acessar as ferramentas acima.','Tentar de novo',refresh);
  showEmpty('Seus arquivos','Quando você abrir ou editar um arquivo, ele vai aparecer aqui.','Novo documento',()=>start('doc'));
 }
 search.oninput=()=>{limit=16;paint()};
 for(const b of root.querySelectorAll('[data-view]'))b.onclick=()=>{
  favorites=b.dataset.view==='star';limit=16;
  for(const el of root.querySelectorAll('[data-view]'))el.setAttribute('aria-pressed',String(b===el));
  paint();
 };
 for(const b of root.querySelectorAll('[data-order]'))b.onclick=()=>{
  order=b.dataset.order;
  for(const el of root.querySelectorAll('[data-order]'))el.setAttribute('aria-pressed',String(b===el));
  paint();
 };
 more.onclick=()=>{const at=limit;limit+=16;paint();entries.children[at]?.firstElementChild.focus()};
 function refresh(){
  if(stopped||!root.isConnected)return;
  const ticket=++revision;
  if(current()!==uid||sem!==semester()){
   uid=current();sem=semester();files=[];search.value='';limit=16;toggleMenu(false);
  }
  prefs=uid?preferences(uid):{stars:new Set(),seen:new Map()};missing=[];waiting=!!uid;paint();
  if(!uid)return;
  const who=uid;
  // Read only the active account. Never copy titles or content to the preference store.
  const live=()=>ticket===revision&&valid();
  const read=(key,label)=>{
   try{return JSON.parse(localStorage.getItem(key)||'null')}catch(_){missing.push(label);return null}
  };
  const bookKey=sem==='2026/2'?'uentzoul:caderno:alpha2:'+uid:'psicomoodle:caderno:'+sem+':alpha1:'+uid;
  const maps=read('psicoteca_mindmaps_v1:'+uid,'os mapas');
  const books=canReadBooks()?read(bookKey,'os cadernos')?.books:null;
  let local=[],cloud=[],pending=2;
  function accept(){
   if(!live())return;
   waiting=--pending>0;
   files=fileIndex(local,cloud,Array.isArray(maps)?maps:[],Array.isArray(books)&&canReadBooks()?books:[],sem,prefs.seen);
   paint();
  }
  async function localRows(){
   try{
    const rows=await host.psicoLocalFiles(who);
    if(!Array.isArray(rows))throw Error();
    local=rows;
   }catch(_){if(live())missing.push('os arquivos locais')}
   accept();
  }
  async function cloudRows(){
   try{
    const client=host.uentzoulAIAuth?.client?.();
    if(client){
     const result=await client.from('psico_workspace_files').select('id,kind,title,updated_at').order('updated_at',{ascending:false}).limit(100);
     if(result.error)throw result.error;
     cloud=result.data||[];
    }
   }catch(_){if(live())missing.push('os arquivos compartilhados')}
   accept();
  }
  void localRows();void cloudRows();
 }
 function storage(e){
  if(uid&&(e.key===prefKey(uid)||e.key==='psicoteca_workspace_v1:'+uid||e.key==='psicoteca_mindmaps_v1:'+uid||e.key?.includes('caderno:')&&e.key.endsWith(':'+uid)))refresh();
 }
 const observer=new MutationObserver(()=>{if(!root.isConnected)dispose()});
 function dispose(){
  stopped=true;observer.disconnect();
  host.removeEventListener('uentzoul:auth',refresh);host.removeEventListener('uentzoul:semester',refresh);
  win.removeEventListener('storage',storage);win.removeEventListener('pagehide',dispose);
  doc.removeEventListener('click',outside);
 }
 observer.observe(app,{childList:true});
 host.addEventListener('uentzoul:auth',refresh);host.addEventListener('uentzoul:semester',refresh);
 win.addEventListener('storage',storage);win.addEventListener('pagehide',dispose,{once:true});
 refresh();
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
 function navigate(action,target){
  if(frame.dataset.workspaceLaunch)return;
  if(target)frame.dataset.wsTarget=JSON.stringify(target);
  frame.dataset.workspaceLaunch=action;
  frame.contentWindow.location.replace(editorURL);
 }
 sync();mount(app,phone,target=>navigate('file',target));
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
  button.setAttribute('aria-busy','true');
  navigate(action);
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
window.PsicoWorkspaceHub=Object.freeze({mount,launch,needsRestore,remember});
})();
