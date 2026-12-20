/* Pacotes pessoais de figurinhas — não altera o envio existente do chat. */
(()=>{
'use strict';
if(window.__pmStickerPersonalLoaded)return;
window.__pmStickerPersonalLoaded=true;
const MAX_PACKS=20;
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
let installed=false,modal=null,busy=false,opener=null;
// The messenger is scoped inside an IIFE; use its public auth bridge.
const getClient=()=>window.uentzoulAIAuth?.client?.()||null;
const currentUser=()=>{const user=window.uentzoulAIAuth?.user?.();return getClient()&&user?.id&&!user.is_anonymous?user.id:null};
const escaped=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function codeFrom(text){
 const raw=String(text||'').trim();
 if(/^[a-z0-9]{4,16}$/i.test(raw))return raw.toUpperCase();
 const match=raw.match(/^(?:https:\/\/)?(?:www\.)?sticker\.ly\/s\/([a-z0-9]{4,16})\/?(?:[?#][^\s]*)?$/i);
 return match?match[1].toUpperCase():'';
}
function status(text,error=false){
 const node=modal?.querySelector('[data-pm-pack-status]');
 if(node){node.textContent=text;node.classList.toggle('is-error',!!error);}
}
function lock(locked){
 busy=locked;
 modal?.querySelectorAll('button[data-pm-pack-import],button[data-pm-pack-remove],input#pmPackCode,input#pmPackRights').forEach(button=>button.disabled=locked);
 modal?.classList.toggle('is-busy',locked);
}
async function messageFor(error){
 if(error?.context?.json)try{const data=await error.context.json();return data.error||data.message||error.message;}catch(_){}
 return error?.message||'Não foi possível concluir esta operação.';
}
function close(){
 if(busy)return;
 modal?.remove();modal=null;
 document.removeEventListener('keydown',onKey,true);
 if(opener?.isConnected)opener.focus({preventScroll:true});
 opener=null;
}
function onKey(event){
 if(!modal)return;
 if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close();return}
 if(event.key==='Enter'&&event.target?.id==='pmPackCode'&&!event.isComposing){event.preventDefault();event.stopPropagation();void importStickerly();return}
 if(event.key!=='Tab')return;
 const controls=[...modal.querySelectorAll('button:not(:disabled),input:not(:disabled)')];
 const first=controls[0],last=controls.at(-1);
 if(!modal.contains(event.target)||event.target===(event.shiftKey?first:last)){
  event.preventDefault();(event.shiftKey?last:first)?.focus();
 }
}
function modalHTML(){
 return '<div id="pmStickerAddOverlay" class="pm-sticker-dialog-backdrop">'+
 '<section class="pm-sticker-dialog" role="dialog" aria-modal="true" aria-labelledby="pmStickerAddTitle">'+
 '<header><div><h2 id="pmStickerAddTitle">Adicionar pacote</h2><p>Seu pacote aparece só na sua biblioteca. Quem receber uma figurinha poderá vê-la na conversa.</p></div>'+
 '<button type="button" class="pm-pack-close" data-pm-pack-close aria-label="Fechar">×</button></header>'+
 '<div class="pm-pack-body">'+
 '<label for="pmPackCode">Código do Sticker.ly</label>'+
 '<input id="pmPackCode" type="text" placeholder="Código ou link do Sticker.ly" maxlength="180" autocomplete="off" autocapitalize="characters" spellcheck="false">'+
 '<p class="pm-pack-help">Copie o código do pacote no Sticker.ly. O site buscará as figurinhas e adicionará o pacote automaticamente à sua biblioteca.</p>'+
 '<label class="pm-pack-rights"><input type="checkbox" id="pmPackRights"> Tenho permissão para utilizar e compartilhar essas figurinhas.</label>'+
 '<button type="button" class="pm-pack-action" data-pm-pack-import>Adicionar pacote</button>'+
 '<div data-pm-pack-status class="pm-pack-status" role="status" aria-live="polite"></div>'+
 '<div class="pm-pack-managed"><div class="pm-pack-managed-title">Meus pacotes <span data-pm-pack-count></span></div>'+
 '<div data-pm-pack-list class="pm-pack-managed-list"><p>Carregando…</p></div></div>'+
 '</div></section></div>';
}
async function listOwn(){
 if(!modal||!currentUser())return;
 const target=modal.querySelector('[data-pm-pack-list]');
 const countElement=modal.querySelector('[data-pm-pack-count]');
 if(!target)return;
 let data,error;
 try{({data,error}=await getClient().from('uentzoul_sticker_packs')
  .select('id,title,enabled,source_type,source_code,created_at').eq('owner_id',currentUser())
  .eq('enabled',true).order('created_at',{ascending:false}).limit(MAX_PACKS));}
 catch{error=true}
 if(!modal||!target.isConnected)return;
 if(error){target.textContent='Não foi possível carregar seus pacotes.';return;}
 const items=data||[];
 const active=items.filter(p=>p.enabled&&UUID.test(p.id));
 if(countElement)countElement.textContent='('+active.length+'/'+MAX_PACKS+')';
 if(!active.length){target.innerHTML='<p>Nenhum pacote adicionado ainda.</p>';return;}
 target.innerHTML=active.map(p=>
  '<div class="pm-pack-managed-item"><span>'+escaped(p.title)+'</span>'+
  '<button type="button" data-pm-pack-remove="'+escaped(p.id)+'" aria-label="Remover '+escaped(p.title)+' da minha biblioteca">Remover</button></div>').join('');
}
async function invoke(action,code,extras={}){
 const {data,error}=await getClient().functions.invoke('stickerly-pack',{body:{action,code,...extras}});
 if(error)throw new Error(await messageFor(error));
 if(data?.error)throw new Error(data.error);
 return data;
}
async function importStickerly(){
 if(busy||!modal)return;
 const code=codeFrom(modal.querySelector('#pmPackCode')?.value);
 if(!code){status('Informe um código válido do Sticker.ly.',true);return;}
 if(!modal.querySelector('#pmPackRights')?.checked){status('Confirme a autorização de uso das imagens.',true);return;}
 lock(true);status('Buscando e adicionando as figurinhas do Sticker.ly…');
 try{
  const result=await invoke('import',code,{confirmedRights:true});
  if(!result?.id||!Number(result.count))throw Error('Nenhuma figurinha foi adicionada.');
  status('Pacote '+result.title+' adicionado: '+result.count+' figurinhas.'+
    (result.partial?' Algumas imagens não estavam disponíveis.':''));
  modal.querySelector('#pmPackCode').value='';
  modal.querySelector('#pmPackRights').checked=false;
  await listOwn();window.uentzoulStickerPacks?.refresh?.();
 }catch(error){status(await messageFor(error),true);}
 finally{lock(false);}
}
async function removePack(id){
 if(busy||!UUID.test(id)||!currentUser())return;
 if(!window.confirm('Remover este pacote da tua biblioteca? As figurinhas já enviadas continuarão visíveis nas conversas.'))return;
 lock(true);status('Removendo da biblioteca…');
 try{
  const {error}=await getClient().from('uentzoul_sticker_packs').update({enabled:false})
   .eq('id',id).eq('owner_id',currentUser());
  if(error)throw error;
  status('Pacote removido da biblioteca. As mensagens antigas foram preservadas.');
  await listOwn();window.uentzoulStickerPacks?.refresh?.();
 }catch(error){status(await messageFor(error),true);}
 finally{lock(false);}
}
function open(){
 if(!currentUser()){if(typeof window.uentzoulAIAuth?.openLogin==='function')window.uentzoulAIAuth.openLogin();else alert('Entre na sua conta para criar um pacote.');return;}
 if(modal){modal.querySelector('#pmPackCode')?.focus();return;}
 const wrapper=document.createElement('div');
 wrapper.innerHTML=modalHTML();modal=wrapper.firstElementChild;
 document.body.appendChild(modal);
 busy=false;
 document.addEventListener('keydown',onKey,true);
 modal.querySelector('#pmPackCode')?.focus();
 void listOwn();
}
function onClick(event){
 const target=event.target;
 if(!(target instanceof Element))return;
 if(target.closest('[data-pm-sticker-add]')){
  event.preventDefault();event.stopImmediatePropagation();
  if(!modal)opener=target.closest('[data-pm-sticker-add]');
  open();return;
 }
 if(!modal||!modal.contains(target))return;
 if(target===modal||target.closest('[data-pm-pack-close]')){event.preventDefault();close();return;}
 if(target.closest('[data-pm-pack-import]')){event.preventDefault();void importStickerly();return;}
 const remove=target.closest('[data-pm-pack-remove]');
 if(remove){event.preventDefault();void removePack(remove.dataset.pmPackRemove);return;}
}
function mount(){
 if(installed)return;
 installed=true;
 // The actual drawer already contains the add button. Delegate at window capture
 // so other chat handlers cannot swallow the click before it reaches us.
 window.addEventListener('click',onClick,true);
 window.uentzoulStickerPersonal={open,codeFrom};
}
mount();
})();
