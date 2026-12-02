/* PsicoTeca — páginas de conta, privacidade e ajuda. Sem novas permissões ou coleta. */
(()=>{'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
const icons={
 account:'<circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
 shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
 appearance:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 admin:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h4"/>'
};
const icon=k=>'<svg class="sh-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';
const heading=(title,desc)=>'<header class="sh-header"><span class="sh-kicker">PSICOTECA</span><h1>'+title+'</h1><p>'+desc+'</p></header>';
const section=(key,title,content)=>'<section class="sh-section"><h2>'+icon(key)+title+'</h2><div class="sh-section-body">'+content+'</div></section>';
const row=(title,desc,control='')=>'<div class="sh-row"><div class="sh-row-copy"><strong>'+title+'</strong><p>'+desc+'</p></div>'+control+'</div>';
const button=(attr,label,extra='')=>'<button type="button" class="sh-action '+extra+'" '+attr+'>'+label+arrow+'</button>';
const adminMarkup=()=>section('admin','Administração',row('Admin Config','Gerenciar materiais, relatos e recursos administrativos da plataforma.',button('data-page="admin"','Abrir painel')));
function syncAdmin(authorized){
 const slot=document.getElementById('settingsAdminSlot');
 if(!slot)return;
 if(authorized&&slot.dataset.authorized!=='1'){slot.innerHTML=adminMarkup();slot.dataset.authorized='1';}
 else if(!authorized&&slot.dataset.authorized!=='0'){slot.replaceChildren();slot.dataset.authorized='0';}
}
function settings(account,admin,theme){
 const logged=!!account;
 const name=logged?esc(account.name||'Estudante'):'Visitante';
 const initials=logged?esc(String(account.name||'E').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()):'';
 const photo=logged&&/^https:\/\//i.test(account.avatar||'')?'<img src="'+esc(account.avatar)+'" alt="" referrerpolicy="no-referrer">':logged?initials:icon('account');
 let since='';if(logged&&account.createdAt){const d=new Date(account.createdAt);if(Number.isFinite(d.getTime()))since=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric',timeZone:'America/Sao_Paulo'}).format(d);}
 const identity='<div class="sh-identity"><span class="sh-avatar">'+photo+'</span><div class="sh-person"><strong>'+name+'</strong><span>'+ (logged?esc(account.email||'Conta conectada'):'Você está navegando sem uma conta.')+'</span>'+(since?'<small>Membro desde '+esc(since)+'</small>':'')+'</div><span class="sh-session">'+(logged?'Conectado':'Visitante')+'</span></div>';
 const publicFields=logged?[
  account.bio?'Bio preenchida':'Bio não informada',
  account.studySemester?esc(account.studySemester)+'º semestre':'Semestre não informado',
  account.studyShift?esc(({manha:'Manhã',tarde:'Tarde',noite:'Noite'})[account.studyShift]||account.studyShift):'Turno não informado'
 ].map(x=>'<span>'+x+'</span>').join(''):'';
 const dark=theme==='dark';
 return '<div class="sh-page">'+heading('Configurações','Gerencie sua conta, sua privacidade e a aparência da PsicoTeca.')+
 section('account','Minha conta',identity+row(logged?'Perfil':'Entrar ou criar conta',logged?'Altere seu nome, foto e informações acadêmicas.':'Use uma conta para sincronizar seus estudos e acessar os recursos pessoais.',button('data-account-action="open"',logged?'Editar perfil':'Acessar conta')))+
 section('lock','Segurança da conta',row(logged?'Senha':'Recuperação de senha','Receba um link no seu e-mail cadastrado para definir uma nova senha.',button('data-account-action="settings-recovery"','Redefinir senha'))+
 (logged?row('Sessão neste navegador','Encerre a sessão ao terminar de usar um computador compartilhado.',button('data-account-action="settings-logout"','Sair da conta','sh-danger'))+'<p id="settingsSessionStatus" class="sh-status" role="status"></p>':''))+
 connections(logged)+
 section('shield','Privacidade',row('Informações visíveis no perfil','Seu nome, foto e data de cadastro podem aparecer para outros participantes. Bio, semestre e turno são opcionais. O e-mail é usado para acesso à conta.',logged?button('data-account-action="open"','Editar informações públicas'):'')+
 (logged?'<div class="sh-field-list" aria-label="Informações opcionais do perfil">'+publicFields+'</div>':'')+
 row('Controle das informações opcionais','Para deixar de exibir a bio, apague o texto no editor de perfil. Para ocultar semestre ou turno, selecione “Não informar” e salve.')+
 row('Progresso e armazenamento','A conta sincroniza as atividades de estudo. O navegador também pode manter preferências e dados locais; em dispositivos compartilhados, não deixe a sessão conectada.')+
 row('Uso do site','A plataforma registra acessos e seções visitadas para diagnóstico de funcionamento. Evite inserir informações sensíveis em perfis públicos, mensagens e relatos de erro.')+row('Política de Privacidade','Consulte o tratamento de dados, as permissões externas e os seus direitos.','<a class="sh-action" href="privacidade.html" target="_blank" rel="noopener noreferrer">Consultar política</a>'))+
 section('appearance','Aparência',row('Tema do site','Alterne entre os modos claro e escuro. A preferência fica salva neste navegador.','<button type="button" class="sh-action sh-theme" data-theme-toggle aria-pressed="'+dark+'" aria-label="'+(dark?'Ativar modo claro':'Ativar modo escuro')+'">'+(dark?'☀':'☾')+' <span class="theme-toggle-text">'+(dark?'Modo claro':'Modo escuro')+'</span></button>'))+
 '<div id="settingsAdminSlot" data-authorized="'+(admin?'1':'0')+'">'+(admin?adminMarkup():'')+'</div>'+
 '<div class="sh-footer">Precisa de ajuda com alguma configuração? '+button('data-page="help"','Central de ajuda')+'</div></div>';
}
const groups=[
 ['Primeiros passos',[
 ['Preciso criar uma conta para usar o site?','Não. É possível consultar os conteúdos de estudo disponíveis sem criar uma conta. Para sincronizar o progresso e acessar ferramentas pessoais ou a comunicação, entre ou crie uma conta.'],
 ['Como trocar de semestre?','Abra o seletor de semestre no menu lateral. Escolha o período desejado; as disciplinas e os conteúdos correspondentes serão exibidos. O progresso de cada semestre é separado.'],
 ['Como usar o site no celular?','Abra o menu lateral pelo botão do cabeçalho ou pelo gesto de borda. Escolha a página desejada. Algumas ferramentas, como o Caderno e os jogos Extras, exigem um computador ou tablet quando estão indisponíveis no telefone.'],
 ['Por que a Agenda e Horários está desativada?','A agenda está disponível para o semestre acadêmico vigente. Os outros semestres continuam acessíveis para consulta de disciplinas e materiais.']
 ]],
 ['Estudo e materiais',[
 ['Onde encontro os materiais e os textos de uma disciplina?','Na página inicial, selecione o cartão da disciplina. Abra Materiais e textos ou outra seção disponível para consultar os arquivos publicados.'],
 ['Como faço um simulado?','Abra uma disciplina e selecione Simulados. Escolha um simulado disponível, responda às questões e finalize para consultar o resultado e as informações de correção quando disponíveis.'],
 ['Como uso estudos dirigidos e flashcards?','Entre na disciplina e abra a seção correspondente. Os estudos dirigidos organizam perguntas e respostas para consulta e prática; os flashcards permitem revisar os conceitos e indicar o que você lembrou.'],
 ['Como ouço os podcasts?','Abra Podcasts dentro da disciplina, escolha um episódio e use o player. Quando houver opção de download, você pode baixar o áudio para o dispositivo.'],
 ['Onde acompanho meu progresso?','Os cartões das disciplinas exibem os indicadores de progresso quando disponíveis. Para manter o progresso associado à sua conta em outros dispositivos, entre na mesma conta.']
 ]],
 ['Biblioteca e Meu Espaço',[
 ['Como encontrar e ler livros?','Abra Biblioteca no menu lateral e escolha um livro disponível. Use o leitor para navegar pelas páginas e, quando disponíveis, pelo sumário e pelos capítulos.'],
 ['O que é Meu Espaço?','É a área de ferramentas pessoais. Nela você pode acessar Docs, Apresentações e Caderno, de acordo com a disponibilidade de cada ferramenta. Os arquivos pessoais ficam separados dos materiais das disciplinas.'],
 ['Como criar um documento ou uma apresentação?','Abra Meu Espaço, escolha Docs ou Apresentações e selecione a opção de criar um arquivo. Use as ferramentas do editor e volte à biblioteca do respectivo tipo de arquivo para reencontrá-lo. Entre na conta para utilizar os recursos pessoais que exigem autenticação.'],
 ['Como usar o Caderno?','Abra Caderno pelo menu ou por Meu Espaço. Entre na conta, selecione ou crie um caderno e utilize as ferramentas de escrita e edição. Em dispositivos nos quais o acesso esteja bloqueado, use um computador ou tablet.']
 ]],
 ['Conta e comunicação',[
 ['Como alterar meu perfil?','Abra Configurações, vá a Minha conta e escolha Editar perfil. Altere as informações e selecione Salvar perfil.'],
 ['Esqueci minha senha. O que faço?','Em Configurações, abra Segurança da conta e selecione Redefinir senha. Informe seu e-mail cadastrado, abra o link recebido e defina uma nova senha. Confira a pasta de spam se o e-mail não chegar.'],
 ['Como ocultar informações opcionais do perfil?','Em Editar perfil, apague a bio e selecione Não informar nos campos de semestre e turno que quiser omitir. Salve para atualizar o perfil.'],
 ['Como conversar com outros participantes?','Entre na sua conta e abra Comunicação. Use as opções disponíveis para participar das conversas ou selecionar um participante e iniciar uma mensagem.'],
 ['Como alternar entre modo claro e escuro?','Em Configurações, abra Aparência e use o botão de tema. Também é possível usar o atalho de tema do site. A escolha é lembrada no navegador.']
 ]],
 ['Problemas e suporte',[
 ['Por que um conteúdo ou recurso não está disponível?','Algumas seções dependem de materiais publicados, do semestre, do dispositivo ou de uma conta conectada. Verifique o semestre selecionado e se você está conectado, quando necessário.'],
 ['O site não carregou ou parece desatualizado. O que fazer?','Confira a conexão e atualize a página. Se houver um aviso de nova versão, utilize a opção de atualização quando tiver terminado sua atividade. Evite recarregar durante uma edição que ainda não foi salva.'],
 ['Como relatar um erro ou enviar uma sugestão?','Use Relatar erro. Descreva a página, o dispositivo utilizado e os passos para reproduzir o problema. Não inclua senhas ou dados pessoais no relato.']
 ]]
];
function help(){
 return '<div class="sh-page sh-help">'+heading('Ajuda','Encontre respostas sobre a navegação e os recursos da PsicoTeca.')+
 '<div class="sh-search"><label for="helpSearch">Buscar na ajuda</label><div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="helpSearch" type="search" placeholder="Ex.: senha, simulados, caderno" autocomplete="off"></div></div>'+
 '<p class="sh-search-count" id="helpSearchCount" role="status" aria-live="polite"></p>'+
 '<div id="helpQuestions">'+groups.map(([category,entries])=>'<section class="sh-faq-group"><h2>'+esc(category)+'</h2>'+entries.map(([question,answer])=>'<details class="sh-faq"><summary>'+esc(question)+arrow+'</summary><p>'+esc(answer)+'</p></details>').join('')+'</section>').join('')+'</div>'+
 '<p id="helpEmpty" class="sh-empty" hidden>Nenhuma pergunta encontrada. Tente outro termo, como “conta”, “livros” ou “senha”.</p>'+
 '<section class="sh-contact"><div><h2>Ainda precisa de ajuda?</h2><p>Envie um relato com os detalhes do problema para que ele possa ser analisado.</p></div>'+button('data-report-open','Relatar erro')+'</section></div>';
}
const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
document.addEventListener('input',e=>{
 if(e.target.id!=='helpSearch')return;
 const words=normalize(e.target.value).split(/\s+/).filter(Boolean);
 let count=0;
 document.querySelectorAll('#helpQuestions .sh-faq-group').forEach(group=>{
  let visible=0;
  group.querySelectorAll('.sh-faq').forEach(item=>{
   const haystack=normalize(item.textContent+' '+group.querySelector('h2').textContent);
   const match=words.every(word=>haystack.includes(word));
   item.hidden=!match;if(match){visible++;count++;}
  });
  group.hidden=visible===0;
 });
 const status=document.getElementById('helpSearchCount'),empty=document.getElementById('helpEmpty');
 if(status)status.textContent=words.length?count+' '+(count===1?'resposta encontrada':'respostas encontradas'):'';
 if(empty)empty.hidden=count!==0;
});

/* OAuth: habilitar somente após configuração e teste de identidades no Supabase. */
const oauthFlags={google:true,azure:false,manualLinking:null,loaded:false};
let identityProviders=[],integrationFlags={drive:false,spotify:false},externalConnections=[],connectionMessage='',connectionOwner=null,connectionBusy=false;
const externalLabels={drive:'Google Drive',spotify:'Spotify'};
function resetConnections(){identityProviders=[];externalConnections=[];connectionMessage='';connectionOwner=null;}
function applyAuthFlags(data){if(!data)return false;const next={google:typeof data.google==='boolean'?data.google:oauthFlags.google,azure:typeof data.azure==='boolean'?data.azure:oauthFlags.azure,manualLinking:typeof data.manualLinking==='boolean'?data.manualLinking:oauthFlags.manualLinking,loaded:true};const changed=Object.keys(next).some(k=>oauthFlags[k]!==next[k]);Object.assign(oauthFlags,next);return changed;}
async function loadAuthFlags(client){
 try{const res=await fetch(client.supabaseUrl+'/auth/v1/settings',{headers:{apikey:client.supabaseKey},cache:'no-store'});if(!res.ok)return false;const d=await res.json();return applyAuthFlags({google:d.external?.google,azure:d.external?.azure,manualLinking:d.security_manual_linking_enabled});}catch{return false}
}
async function invokeConnection(action,extra={}){
 const client=window.uentzoulAIAuth?.client?.();if(!client)throw Error('Serviço de contas indisponível.');
 const {data,error}=await client.functions.invoke('psico-oauth-connections',{body:{action,...extra}});
 if(error){let details;try{details=await error.context?.json?.()}catch{}throw Error(details?.error||'Não foi possível concluir a conexão.');}
 if(!data?.ok)throw Error(data?.error||'Não foi possível concluir a conexão.');return data;
}
async function refreshConnections(){
 const account=window.uentzoulAIAuth?.user?.();if(!account){resetConnections();return}
 const uid=account.id;if(connectionOwner!==uid){resetConnections();connectionOwner=uid}
 const client=window.uentzoulAIAuth?.client?.();
 if(!client)return;
 const {data}=await client.auth.getUser().catch(()=>({data:null}));
 if(window.uentzoulAIAuth?.user?.()?.id!==uid)return;
 identityProviders=(data?.user?.identities||account.identities||[]).map(i=>i.provider);
 await loadAuthFlags(client);
 if(window.uentzoulAIAuth?.user?.()?.id!==uid)return;
 window.uentzoulSettingsRefresh?.();
 try{
  const result=await invokeConnection('status');
  if(window.uentzoulAIAuth?.user?.()?.id!==uid)return;
  // The Auth endpoint is authoritative for provider flags; manual linking is checked by Auth.
  if(result.auth)applyAuthFlags({google:result.auth.google,azure:result.auth.azure});
  integrationFlags={drive:result.integrations?.drive===true,spotify:result.integrations?.spotify===true};
  externalConnections=Array.isArray(result.connections)?result.connections:[];
 }catch{connectionMessage='Não foi possível consultar as integrações. Atualize a página para tentar novamente.'}
 window.uentzoulSettingsRefresh?.();
}
function connectionStatus(text){connectionMessage=text;const el=document.getElementById('psConnectionStatus');if(el)el.textContent=text;}
async function runIntegration(action,provider){
 if(connectionBusy)return;
 if(!Object.hasOwn(externalLabels,provider))return;
 const uid=window.uentzoulAIAuth?.user?.()?.id;
 if(!uid){connectionStatus('Entre na sua conta primeiro.');return}
 if(action==='disconnect'&&!confirm('Desvincular '+externalLabels[provider]+' desta conta?'))return;
 connectionBusy=true;connectionStatus('Conectando…');
 try{
  if(action==='start'){
   const result=await invokeConnection('start',{provider});
   const target=new URL(result.authorizationUrl),expected=provider==='drive'?'https://accounts.google.com':'https://accounts.spotify.com';
   if(target.origin!==expected||!/^https:$/.test(target.protocol)||!/^[A-Za-z0-9_-]{43}$/.test(result.state))throw Error('Endereço de autorização inválido.');
   sessionStorage.setItem('psico-oauth-pending',JSON.stringify({provider,state:result.state,uid}));
   location.assign(target.href);
  }else{
   await invokeConnection('disconnect',{provider});
   await refreshConnections();connectionStatus('Conta desvinculada da PsicoTeca. Para revogar permissões no provedor, use a página de aplicativos conectados.');
  }
 }catch(err){connectionStatus(err.message||'Não foi possível concluir.');}
 finally{connectionBusy=false}
}
async function finishIntegration(){
 const u=new URL(location.href),state=u.searchParams.get('ps_connect');if(!state)return;
 const uid=window.uentzoulAIAuth?.user?.()?.id;if(!uid)return;
 const failed=u.searchParams.has('ps_connect_error');
 u.searchParams.delete('ps_connect');u.searchParams.delete('ps_connect_error');history.replaceState(history.state,'',u.pathname+u.search+u.hash);
 let saved=null;try{saved=JSON.parse(sessionStorage.getItem('psico-oauth-pending')||'null');sessionStorage.removeItem('psico-oauth-pending')}catch{}
 if(!saved||saved.uid!==uid||saved.state!==state||!Object.hasOwn(externalLabels,saved.provider)){connectionStatus('Autorização inválida ou iniciada em outra sessão.');return}
 if(failed){connectionStatus('A autorização foi cancelada ou recusada.');return}
 try{await invokeConnection('finish',{provider:saved.provider,state});await refreshConnections();connectionStatus(externalLabels[saved.provider]+' vinculado à sua conta.');}
 catch(err){connectionStatus(err.message||'Não foi possível vincular a conta.');}
}
window.addEventListener?.('uentzoul:auth',()=>{refreshConnections().then(finishIntegration).catch(()=>{});});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ps-integration]');if(!b)return;e.preventDefault();const [action,provider]=b.dataset.psIntegration.split(':');if(['start','disconnect'].includes(action))runIntegration(action,provider);});
const providers={google:{label:'Google',mark:'<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.61l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.1-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.76 7.18l7.73 6C44.43 38 46.98 31.84 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.5 24c0-1.59.27-3.13.76-4.59l-7.7-6.19A23.8 23.8 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78Z"/><path fill="#34A853" d="M24 48c6.48 0 11.92-2.13 15.9-5.8l-7.72-6C30.04 37.64 27.27 38.5 24 38.5c-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>'},azure:{label:'Microsoft / Outlook',mark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#f25022" d="M1 1h10v10H1z"/><path fill="#7fba00" d="M13 1h10v10H13z"/><path fill="#00a4ef" d="M1 13h10v10H1z"/><path fill="#ffb900" d="M13 13h10v10H13z"/></svg>'}};
function homeAccount(){
 const account=window.uentzoulSettingsAccount?.(), name=account?.name||'Minha conta';
 const initials=esc(name.trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase());
 const face=account?'<span class="ps-home-account-avatar">'+(/^https:\/\//i.test(account.avatar||'')?'<img src="'+esc(account.avatar)+'" alt="" referrerpolicy="no-referrer">':initials)+'</span>':icon('account');
 return '<button type="button" class="ps-home-account" data-account-action="open" aria-label="'+(account?'Abrir minha conta':'Entrar ou criar conta')+'">'+face+'<span>'+(account?'Minha conta':'Entrar')+'</span>'+arrow+'</button>';
}
function syncHomeAccount(){
 document.querySelectorAll('.ps-home-account-slot').forEach(slot=>{
  const markup=homeAccount();if(slot.dataset.accountMarkup!==markup){slot.innerHTML=markup;slot.dataset.accountMarkup=markup}
 });
}
function oauthMarkup(){
 return '<div class="ps-social-auth"><div class="ps-social-divider"><span>Ou continue com</span></div>'+Object.entries(providers).map(([key,p])=>'<button type="button" class="ps-provider" data-account-action="oauth-'+key+'" '+(oauthFlags[key]?'':'disabled aria-describedby="ps-oauth-note"')+'>'+p.mark+'<span>Continuar com '+p.label+'</span></button>').join('')+(!oauthFlags.google||!oauthFlags.azure?'<p id="ps-oauth-note" class="ps-oauth-note">A disponibilidade depende da configuração dos provedores. O login atual continua disponível.</p>':'')+'</div>';
}
function connections(logged){
 const status=text=>'<span class="ps-connection-status">'+esc(text)+'</span>';
 const revoke={drive:'https://myaccount.google.com/connections',spotify:'https://www.spotify.com/account/apps/'};
 const connectionRows=Object.entries(providers).map(([key,p])=>{
  const linked=logged&&(identityProviders.includes(key)||window.uentzoulAIAuth?.user?.()?.identities?.some(i=>i.provider===key));
  if(key==='azure'){
   const verified=logged&&window.PSICO_ACADEMIC_ACCESS?.verified?.();
   return row('Conta acadêmica PUCRS (Microsoft / Outlook)','Use exclusivamente seu e-mail @edu.pucrs.br para liberar livros e materiais acadêmicos. As outras ferramentas não exigem esta conexão.',verified?status('Acesso acadêmico verificado'):linked?status('Conta vinculada · acesso acadêmico não confirmado'):logged&&oauthFlags[key]?button('data-account-action="link-'+key+'"','Vincular conta acadêmica'):status(logged?'Configuração necessária':'Entre para vincular'));
  }
  return row(p.label,'Método de acesso à mesma conta; não concede acesso a arquivos.',linked?status('Vinculado'):logged&&oauthFlags[key]?button('data-account-action="link-'+key+'"','Vincular conta'):status(logged?'Configuração necessária':'Entre para vincular'));
 }).join('');
 const integrations=Object.entries(externalLabels).map(([key,label])=>{
  const linked=logged&&externalConnections.find(c=>c.provider===key);
  const desc=key==='drive'?'Conexão opcional com os arquivos selecionados por você.':'Conexão opcional para futuros recursos de música.';
  return row(label,desc+(linked?' Conta: '+esc(linked.display_label||label)+'. Novos recursos solicitarão autorização quando disponíveis.':''),linked?'<div class="ps-integration-actions">'+status('Conta vinculada')+button('data-ps-integration="disconnect:'+key+'"','Desvincular')+'<a href="'+revoke[key]+'" target="_blank" rel="noopener noreferrer">Gerenciar permissões</a></div>':logged&&integrationFlags[key]?button('data-ps-integration="start:'+key+'"','Conectar'):status(logged?'Configuração necessária':'Entre para conectar'));
 }).join('');
 return section('lock','Conexões de conta',connectionRows)+section('account','Integrações',integrations+'<p id="psConnectionStatus" role="status" class="sh-status">'+esc(connectionMessage)+'</p>');
}
function oauthOptions(provider,redirectTo){
 if(!Object.hasOwn(providers,provider))throw Error('Provedor inválido.');
 const url=new URL(redirectTo);if(url.origin!==location.origin||url.protocol!=='https:')throw Error('Endereço de retorno inválido.');
 return {redirectTo:url.href, ...(provider==='azure'?{scopes:'email'}:{}),queryParams:{prompt:'select_account',...(provider==='azure'?{domain_hint:'edu.pucrs.br'}:{})}};
}
window.addEventListener?.('uentzoul:auth',syncHomeAccount);

window.PSICO_SETTINGS_HELP={settings,help,syncAdmin,homeAccount,syncHomeAccount,oauthMarkup,oauthOptions,oauthFlags,loadAuthFlags,refreshConnections,finishIntegration};
})();