/* PsicoTeca — notificações de colaboração e comunicados do administrador. */
(()=>{
'use strict';
if(window.PsicoNotifications)return;
const account=()=>{try{const u=window.uentzoulAIAuth?.user?.();return u?.id&&u.is_anonymous!==true?String(u.id):null}catch(_){return null}};
const client=()=>window.uentzoulAIAuth?.client?.()||null;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const button=(label,cls,fn)=>{const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b};
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
const pendingKey='psico_pending_shared_link';
function readLink(){try{const t=sessionStorage.getItem(pendingKey);return uuid(t)?t:null}catch(_){return null}}
function clearLink(){try{sessionStorage.removeItem(pendingKey)}catch(_){}pendingLink=null}
let pendingLink=readLink(),uid=null,invites=[],news=[],reads=new Set(),names=new Map(),admin=false,busy=false,opened=false,working=false,issue='',last=0,epoch=0;
const styles=el('style');styles.id='psico-notification-styles';styles.textContent=
'.pn-bell{position:fixed;top:12px;right:16px;z-index:120;display:inline-flex;align-items:center;justify-content:center;flex:none;width:38px;height:38px;border-radius:11px;border:1px solid var(--line,#d9d7e3);background:var(--paper,#fff);color:var(--ink,#262139);cursor:pointer;box-shadow:0 3px 14px #00000012}'+
'.pn-bell svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.pn-bell:hover{filter:brightness(.95)}.pn-bell:focus-visible,.pn-panel button:focus-visible{outline:2px solid #9879dd;outline-offset:2px}.pn-badge{position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;padding:0 4px;border-radius:20px;background:#a33956;color:#fff;font:700 10px/17px system-ui;text-align:center}.pn-bell[hidden],.pn-panel[hidden],.pn-badge[hidden]{display:none!important}'+
'.pn-panel{position:fixed;top:58px;right:16px;z-index:10020;width:min(400px,calc(100vw - 24px));max-height:min(76dvh,680px);overflow:auto;background:var(--paper,#fff);color:var(--ink,#262139);border:1px solid var(--line,#d9d7e3);border-radius:15px;box-shadow:0 18px 60px #15102045;font:14px/1.45 system-ui;overscroll-behavior:contain}.pn-panel *{box-sizing:border-box}.pn-head{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;padding:15px 16px;background:var(--paper,#fff);border-bottom:1px solid var(--line,#d9d7e3)}.pn-head strong{flex:1;font-size:16px}.pn-close{font-size:21px;line-height:1;border:0;background:transparent;color:inherit;cursor:pointer;padding:4px 8px}.pn-body{padding:14px}.pn-section-title{font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted,#716b83);margin:12px 0 6px;font-weight:700}.pn-row{padding:12px 10px;border-bottom:1px solid var(--line,#d9d7e3);display:grid;gap:5px;min-width:0}.pn-row strong{overflow-wrap:anywhere}.pn-row small,.pn-empty{color:var(--muted,#716b83);font-size:12px}.pn-row p{margin:2px 0;white-space:pre-wrap;overflow-wrap:anywhere}.pn-unread{border-left:3px solid #9679d8;background:#8a67c00b}.pn-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:4px}.pn-action{border:1px solid var(--line,#d9d7e3);border-radius:8px;padding:7px 11px;background:transparent;color:inherit;font:600 12px system-ui;cursor:pointer}.pn-primary{background:#715a9e;border-color:#715a9e;color:white}.pn-action:disabled{opacity:.55;cursor:wait}.pn-error{color:#b64559;font-size:12px;margin:5px 0 8px}.pn-form{display:grid;gap:8px;padding:12px 0;border-top:1px solid var(--line,#d9d7e3)}.pn-form label{font-size:12px;font-weight:600}.pn-form input,.pn-form textarea{width:100%;padding:8px;border:1px solid var(--line,#d9d7e3);border-radius:8px;background:var(--bg,#f7f6fa);color:inherit;font:inherit}.pn-form textarea{min-height:90px;resize:vertical}.pn-form details{margin-top:3px}.pn-form summary{cursor:pointer;font-size:13px;font-weight:650}.pn-link-card{padding:12px;border:1px solid var(--line,#d9d7e3);border-radius:10px;display:grid;gap:7px;margin-bottom:10px}.pn-link-card p{margin:0;color:var(--muted,#716b83);font-size:12px}html[data-theme=dark] .pn-bell,html[data-theme=dark] .pn-panel,html[data-theme=dark] .pn-head{background:var(--paper,#22243a);color:var(--ink,#f0ebff)}html[data-theme=dark] .pn-error{color:#ffa8bb}'+
'@media(max-width:760px){.pn-bell{position:relative;top:auto;right:auto;width:34px;height:34px;box-shadow:none}.pn-bell.pn-floating{position:fixed;top:max(8px,env(safe-area-inset-top));right:10px}.pn-panel{right:10px;top:max(58px,calc(env(safe-area-inset-top) + 48px));max-height:80dvh}.pn-form input,.pn-form textarea{font-size:16px}}';
document.head.append(styles);
const bell=el('button','pn-bell');bell.type='button';bell.id='psicoNotificationBell';bell.setAttribute('aria-label','Notificações');bell.setAttribute('aria-haspopup','dialog');bell.setAttribute('aria-expanded','false');bell.hidden=true;
bell.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>';
const badge=el('span','pn-badge');badge.hidden=true;bell.append(badge);
const panel=el('section','pn-panel');panel.id='psicoNotificationPanel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Central de notificações');panel.hidden=true;
const head=el('header','pn-head');head.append(el('strong','','Notificações'),button('×','pn-close',()=>setOpen(false)));panel.append(head);
head.querySelector('.pn-close').setAttribute('aria-label','Fechar notificações');
bell.setAttribute('aria-controls',panel.id);
const body=el('div','pn-body');panel.append(body);document.body.append(bell,panel);
function placeBell(){
 const mobile=matchMedia('(max-width:760px)').matches;
 const dock=document.querySelector(mobile?'.mobile-brand-actions':'#main > .home-brand-hero > .pt-home-actions');
 const dockVisible=!!dock?.getClientRects().length;
 if(dockVisible){if(bell.parentElement!==dock){if(mobile)dock.prepend(bell);else dock.append(bell)}bell.classList.remove('pn-floating')}
 else{if(bell.parentElement!==document.body)document.body.append(bell);bell.classList.toggle('pn-floating',mobile)}
 let editor=false;try{const d=document.getElementById('psicoWorkspaceFrame')?.contentDocument;editor=!!d?.querySelector('#verso,#deckStudio,#presentation,.ws-reader,#psicoFocusFrame,#psicoMindmapFrame')}catch(_){}
 const narrowWorkspace=mobile&&editor&&!dockVisible;
 const unavailable=!!document.fullscreenElement||narrowWorkspace||(!mobile&&editor&&!opened);
 bell.hidden=(!account()&&!pendingLink)||unavailable;
 if(unavailable&&opened)setOpen(false);
}
function syncBadge(){const count=invites.length+news.filter(n=>!reads.has(n.id)).length+(pendingLink?1:0);badge.textContent=count>99?'99+':String(count);badge.hidden=count===0;bell.setAttribute('aria-label',count?'Notificações · '+count+' pendentes':'Notificações');placeBell()}
function setOpen(value,returnFocus=true){opened=!!value;panel.hidden=!opened;bell.setAttribute('aria-expanded',String(opened));if(opened){render();void refresh(true);panel.querySelector('.pn-close')?.focus({preventScroll:true})}else{if(returnFocus&&!bell.hidden)bell.focus({preventScroll:true});placeBell()}}
bell.addEventListener('click',()=>setOpen(!opened));
function date(s){try{return new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'}).format(new Date(s))}catch(_){return ''}}
function rowTitle(title,sub,unread){const row=el('article','pn-row'+(unread?' pn-unread':''));row.append(el('strong','',title),el('small','',sub));return row}
function actButton(label,primary,fn){const b=button(label,'pn-action'+(primary?' pn-primary':''),fn);b.disabled=working;return b}
function render(){
 if(!opened)return;
 // O formulário permanece apenas na memória desta aba e desta conta.
 const draft=admin&&uid&&uid===account()?body.querySelector('details'):null;
 const scroll=panel.scrollTop;
 const rows=document.createDocumentFragment();
 // Preparar as linhas fora do DOM evita perder a seleção e o teclado do celular.
 if(issue)rows.append(el('p','pn-error',issue));
 if(pendingLink){
  const box=el('div','pn-link-card');box.append(el('strong','','Arquivo compartilhado por link'),el('p','',uid?'Entre no compartilhamento com a permissão definida pelo proprietário. O arquivo ficará na sua biblioteca.':'Entre em uma conta cadastrada para abrir este arquivo.'));
  const a=el('div','pn-actions');a.append(actButton(uid?'Abrir arquivo':'Entrar na conta',true,()=>uid?redeem():window.uentzoulAIAuth?.openLogin?.()),actButton('Cancelar',false,()=>{clearLink();render();syncBadge()}));box.append(a);rows.append(box)
 }
 if(!uid){if(!pendingLink)rows.append(el('p','pn-empty','Entre na sua conta para ver convites e novidades.'));body.replaceChildren(rows);return}
 rows.append(el('h3','pn-section-title','Convites'));
 if(!invites.length)rows.append(el('p','pn-empty','Nenhum convite pendente.'));
 for(const inv of invites){
  const row=rowTitle(inv.title||'Arquivo compartilhado',(inv.kind==='deck'?'Apresentação':'Documento')+' · '+(inv.access_role==='reader'?'Leitor':'Editor')+(names.has(inv.owner_id)?' · '+names.get(inv.owner_id):''),true);
  const actions=el('div','pn-actions');actions.append(actButton('Aceitar e abrir',true,()=>respond(inv,'accepted')),actButton('Recusar',false,()=>respond(inv,'declined')));row.append(actions);rows.append(row)
 }
 rows.append(el('h3','pn-section-title','Novidades da PsicoTeca'));
 if(!news.length)rows.append(el('p','pn-empty','Nenhum comunicado publicado.'));
 for(const n of news){
  const seen=reads.has(n.id),row=rowTitle(n.title,date(n.created_at),!seen);row.append(el('p','',n.body));
  const actions=el('div','pn-actions');if(!seen)actions.append(actButton('Marcar como lida',false,()=>markRead(n.id)));if(admin)actions.append(actButton('Excluir aviso',false,()=>removeAnnouncement(n.id)));if(actions.childElementCount)row.append(actions);rows.append(row)
 }
 if(draft){
  for(const child of [...body.children])if(child!==draft)child.remove();
  body.insertBefore(rows,draft);
  draft.querySelector('button[type="submit"]').disabled=working;
 }else body.replaceChildren(rows);
 if(!draft&&admin){
  const form=el('form','pn-form');const title=el('input');title.maxLength=120;title.required=true;title.id='pn-announcement-title';title.placeholder='Título da grande atualização';const label=el('label','','Título');label.htmlFor=title.id;
  const msg=el('textarea');msg.maxLength=2000;msg.required=true;msg.id='pn-announcement-body';msg.placeholder='Explique a novidade…';const msgLabel=el('label','','Mensagem');msgLabel.htmlFor=msg.id;
  const submit=el('button','pn-action pn-primary','Publicar para todos');submit.type='submit';submit.disabled=working;
  const details=el('details');details.append(el('summary','','Publicar comunicado (admin)'),form);form.append(label,title,msgLabel,msg,submit);body.append(details);
  form.addEventListener('submit',e=>{e.preventDefault();void publish(title.value,msg.value,submit)});
 }
 panel.scrollTop=scroll;
}
async function refresh(force=false){
 const who=account(),c=client();
 if(who!==uid){body.replaceChildren();uid=who;epoch++;busy=false;working=false;invites=[];news=[];reads=new Set();names=new Map();admin=false;issue='';last=0;render()}
 syncBadge();if(!who||!c||busy||document.hidden)return;
 if(!force&&Date.now()-last<18000)return;
 const ticket=epoch;busy=true;last=Date.now();
 try{
  const [i,n,r,a]=await Promise.all([c.from('psico_workspace_invites').select('id,file_id,owner_id,recipient_id,title,kind,status,access_role,created_at').eq('recipient_id',who).eq('status','pending').order('created_at',{ascending:false}),c.from('psico_site_announcements').select('id,title,body,created_at').order('created_at',{ascending:false}).limit(100),c.from('psico_announcement_reads').select('announcement_id').eq('user_id',who),c.rpc('uentzoul_is_admin')]);
  if(account()!==who||ticket!==epoch)return;
  if(i.error||n.error||r.error)throw Error('fetch');
  const nextInv=i.data||[],nextNews=n.data||[],nextReads=new Set((r.data||[]).map(x=>x.announcement_id)),nextAdmin=!a.error&&a.data===true;
  const ids=[...new Set(nextInv.map(x=>x.owner_id))];let nextNames=new Map();if(ids.length){const p=await c.from('uentzoul_profiles').select('user_id,display_name').in('user_id',ids);if(account()!==who||ticket!==epoch)return;if(!p.error)nextNames=new Map((p.data||[]).map(x=>[x.user_id,x.display_name||'Usuário']))}
  const changed=JSON.stringify([invites,news,[...reads],admin,[...names],issue])!==JSON.stringify([nextInv,nextNews,[...nextReads],nextAdmin,[...nextNames],'']);
  if(admin&&!nextAdmin)body.querySelector('details')?.remove();
  invites=nextInv;news=nextNews;reads=nextReads;admin=nextAdmin;names=nextNames;issue='';syncBadge();
  if(changed&&opened)render();
 }catch(_){if(ticket===epoch&&issue!=='Não foi possível atualizar as notificações.'){issue='Não foi possível atualizar as notificações.';if(opened)render()}}finally{if(ticket===epoch)busy=false}
}
async function openFile(id,kind,who){
 if(!uuid(id)||!['doc','deck'].includes(kind)||account()!==who)return false;
 setOpen(false);
 if(window.uentzoulCurrentRoute?.().page!=='workspace'){if(typeof window.uentzoulReturnWorkspace==='function')window.uentzoulReturnWorkspace();else document.getElementById('navWorkspace')?.click()}
 for(let count=0;count<70;count++){
  if(account()!==who)return false;
  let open;try{open=document.getElementById('psicoWorkspaceFrame')?.contentWindow?.PsicoWorkspaceOpenShared}catch(_){}
  if(typeof open==='function'){try{const ok=await open(id,kind);if(ok)return true}catch(_){}if(count>15)break}
  await new Promise(resolve=>setTimeout(resolve,100))
 }
 issue='O arquivo foi adicionado à sua biblioteca. Abra-o em Meu Espaço → '+(kind==='deck'?'Apresentações':'Docs')+'.';setOpen(true);return false;
}
async function respond(inv,status){
 const who=uid,c=client();if(!who||account()!==who||!c||working)return;working=true;issue='';render();
 try{const r=await c.from('psico_workspace_invites').update({status}).eq('id',inv.id).eq('recipient_id',who).eq('status','pending').select('id,file_id,kind').maybeSingle();if(r.error||!r.data)throw Error();if(account()!==who)return;invites=invites.filter(x=>x.id!==inv.id);syncBadge();if(status==='accepted')await openFile(r.data.file_id,r.data.kind,who)}
 catch(_){if(account()===who)issue='Não foi possível responder ao convite.'}
 finally{if(account()===who){working=false;render();void refresh(true)}}
}
async function redeem(){
 const who=uid,c=client(),token=pendingLink;if(!who||account()!==who||!c||!uuid(token)||working)return;working=true;issue='';render();
 try{const r=await c.rpc('psico_redeem_workspace_link',{p_token:token});if(r.error||!r.data?.file_id)throw Error();if(account()!==who)return;clearLink();syncBadge();await openFile(r.data.file_id,r.data.kind,who)}
 catch(_){if(account()===who)issue='Link indisponível, desativado ou sem autorização para esta conta.'}
 finally{if(account()===who){working=false;render();void refresh(true)}}
}
async function markRead(id){const who=uid,c=client();if(!who||!c||working)return;working=true;try{const r=await c.from('psico_announcement_reads').insert({announcement_id:id});if(r.error&&r.error.code!=='23505')throw Error();if(account()===who){reads.add(id);syncBadge();issue=''}}catch(_){if(account()===who)issue='Não foi possível marcar como lida.'}finally{if(account()===who){working=false;render()}}}
async function publish(title,msg,submit){
 const who=uid,c=client();if(!admin||!who||!c||working||!title.trim()||!msg.trim())return;
 if(!confirm('Publicar este comunicado para todas as contas cadastradas?'))return;
 working=true;submit.disabled=true;
 try{const r=await c.from('psico_site_announcements').insert({title:title.trim(),body:msg.trim()});if(r.error)throw Error();if(account()===who){issue='';const form=submit.form;
   if(form&&form.querySelector('input').value===title&&form.querySelector('textarea').value===msg)form.reset();
   await refresh(true)}}catch(_){if(account()===who){issue='Não foi possível publicar o comunicado.';alert(issue)}}finally{if(account()===who){working=false;submit.disabled=false;render()}}
}
async function removeAnnouncement(id){const who=uid,c=client();if(!admin||!who||!c||working||!confirm('Excluir este comunicado para todos?'))return;working=true;try{const r=await c.from('psico_site_announcements').delete().eq('id',id);if(r.error)throw Error();if(account()===who){news=news.filter(x=>x.id!==id);syncBadge();issue=''}}catch(_){if(account()===who)issue='Não foi possível excluir o aviso.'}finally{if(account()===who){working=false;render()}}}
document.addEventListener('click',e=>{if(opened&&!e.composedPath().includes(panel)&&!e.composedPath().includes(bell))setOpen(false,false)});
document.addEventListener('keydown',e=>{if(opened&&e.key==='Escape'){setOpen(false);e.stopPropagation()}});
window.addEventListener('uentzoul:auth',()=>{void refresh(true);if(pendingLink)setOpen(true)});
window.addEventListener('uentzoul:route',placeBell);
window.addEventListener('resize',placeBell);document.addEventListener('fullscreenchange',placeBell);document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh(true)});
window.PsicoNotifications=Object.freeze({refresh:()=>refresh(true),open:()=>setOpen(true)});
setInterval(()=>{placeBell();void refresh()},3000);void refresh(true);if(pendingLink)setOpen(true);
})();