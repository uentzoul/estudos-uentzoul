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
const row=(title,desc,control='',provider='')=>'<div class="sh-row"'+(provider?' data-account-provider="'+provider+'" tabindex="-1" role="group" aria-label="'+esc(title)+'"':'')+'><div class="sh-row-copy"><strong>'+title+'</strong><p>'+desc+'</p></div>'+control+'</div>';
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
 const publicFields=logged?'<span>'+(account.bio?'Bio preenchida':'Bio não informada')+'</span>':'';
 const dark=theme==='dark';
 return '<div class="sh-page">'+heading('Configurações','Gerencie sua conta, sua privacidade e a aparência da PsicoTeca.')+
 section('account','Minha conta',identity+row(logged?'Perfil':'Entrar ou criar conta',logged?'Altere seu nome público, sua foto e sua bio.':'Use uma conta para sincronizar seus estudos e acessar os recursos pessoais.',button('data-account-action="open"',logged?'Editar perfil':'Acessar conta')))+
 section('lock','Segurança da conta',row(logged?'Senha':'Recuperação de senha','Receba um link no seu e-mail cadastrado para definir uma nova senha.',button('data-account-action="settings-recovery"','Redefinir senha'))+
 (logged?'<div data-pt-security-slot'+(window.psicoSecurityMember?.()?'':' hidden')+'>'+row('Segurança administrativa','Autenticação em duas etapas e alertas dos últimos 30 dias.',button('data-pt-security','Abrir segurança'))+'</div>':'')+
 (logged?row('Sessão neste navegador','Encerre a sessão ao terminar de usar um computador compartilhado.',button('data-account-action="settings-logout"','Sair da conta','sh-danger'))+'<p id="settingsSessionStatus" class="sh-status" role="status"></p>':''))+
 connections(logged)+
 section('shield','Privacidade',row('Informações visíveis no perfil','Seu nome, foto e data de cadastro podem aparecer para outros participantes. A bio é opcional. O e-mail é usado para acesso à conta.',logged?button('data-account-action="open"','Editar informações públicas'):'')+
 (logged?'<div class="sh-field-list" aria-label="Informações opcionais do perfil">'+publicFields+'</div>':'')+
 row('Controle das informações opcionais','Para deixar de exibir a bio, apague o texto no editor de perfil e salve.')+
 row('Progresso e armazenamento','A conta sincroniza as atividades de estudo. O navegador também pode manter preferências e dados locais; em dispositivos compartilhados, não deixe a sessão conectada.')+
 row('Uso do site','A plataforma registra acessos e seções visitadas para diagnóstico de funcionamento. Evite inserir informações sensíveis em perfis públicos, mensagens e relatos de erro.')+row('Política de Privacidade','Consulte o tratamento de dados, as permissões externas e os seus direitos.','<a class="sh-action" href="privacidade.html" target="_blank" rel="noopener noreferrer">Consultar política</a>'))+
 section('appearance','Aparência',row('Tema do site','Alterne entre os modos claro e escuro. A preferência fica salva neste navegador.','<button type="button" class="sh-action sh-theme" data-theme-toggle aria-pressed="'+dark+'" aria-label="'+(dark?'Ativar modo claro':'Ativar modo escuro')+'">'+(dark?'☀':'☾')+' <span class="theme-toggle-text">'+(dark?'Modo claro':'Modo escuro')+'</span></button>'))+
 '<div id="settingsAdminSlot" data-authorized="'+(admin?'1':'0')+'">'+(admin?adminMarkup():'')+'</div>'+
 '<div class="sh-footer">Precisa de ajuda com alguma configuração? '+button('data-page="help"','Central de ajuda')+'</div></div>';
}
const groups=[
  [
    "Ferramentas de criação e estudo",
    [
      [
        "Como usar o Caderno digital?",
        "O Caderno é uma ferramenta para anotações manuscritas ou digitadas, organizada por disciplina. No computador ou tablet, entre na sua conta e siga este percurso:",
        [
          "Abra Meu Espaço → Caderno. Selecione o caderno da disciplina e abra uma folha para editar.",
          "Escolha Editar e clique na pauta para começar a escrever. Selecione a fonte de escrita na barra de ferramentas; Letra de forma 2 é o padrão.",
          "Use as ferramentas de caneta, marcação e formas para destacar conceitos; insira post-its para lembretes ou definições. A ferramenta de seleção permite reposicionar elementos; use a borracha para apagar traços.",
          "Crie outras folhas conforme a necessidade. Para retornar, use Voltar ou Cadernos; confira suas alterações antes de fechar."
        ],
        "Experimente anotar um conceito, destacar uma palavra e inserir um post-it com um exemplo clínico. O Caderno tem um tutorial próprio: procure o botão de tutorial dentro da ferramenta. O editor não está disponível em celulares.",
        [
          "workspace",
          "Abrir Meu Espaço"
        ]
      ],
      [
        "Como criar e organizar documentos no Docs?",
        "Use o Docs para fichamentos, resumos e trabalhos acadêmicos.",
        [
          "Abra Meu Espaço → Docs e escolha um documento em branco, ou abra um dos arquivos existentes.",
          "Escreva o conteúdo. Selecione um trecho antes de aplicar fonte, tamanho, negrito, alinhamento ou outros formatos; use títulos e listas para organizar o texto.",
          "Volte à biblioteca do Docs para reencontrar o documento. Arquivos sem conteúdo não são guardados desnecessariamente. Use Compartilhar quando quiser conceder acesso a um colega."
        ],
        "Antes de sair, confira se o conteúdo foi salvo e se está na conta correta.",
        [
          "workspace",
          "Abrir Meu Espaço"
        ]
      ],
      [
        "Como criar uma apresentação e usar modelos?",
        "O editor de Apresentações permite montar slides acadêmicos e escolher modelos de diferentes bibliotecas.",
        [
          "Abra Meu Espaço → Apresentações e crie uma apresentação em branco.",
          "Entre em Design para explorar os modelos Canva, PowerPoint ou Google Apresentações disponíveis. Escolha um modelo ou layout adequado.",
          "Selecione e edite os textos e objetos. Organize os slides pelo painel de páginas e adicione novos slides quando necessário.",
          "Use o modo de apresentação em tela cheia para conferir a sequência; use Compartilhar para conceder acesso a colegas."
        ],
        "Um bom começo para um seminário: título, objetivo, conceitos principais, exemplo, discussão e referências.",
        [
          "workspace",
          "Abrir Meu Espaço"
        ]
      ],
      [
        "Como montar um mapa mental?",
        "Os mapas mentais servem para relacionar conceitos, organizar hipóteses e construir esquemas de revisão.",
        [
          "Abra Meu Espaço → Mapas Mentais e crie um quadro.",
          "Adicione um elemento com o conceito central. Crie outros elementos para conceitos relacionados e conecte-os com as ferramentas do quadro.",
          "Selecione um elemento para editar ou mover; use os controles de zoom para aproximar ou afastar a visualização. Consulte o tutorial da ferramenta para os gestos e atalhos de navegação disponíveis.",
          "Organize as conexões e use cores ou grupos para distinguir ideias. Confira se o quadro foi salvo antes de sair."
        ],
        "Exemplo: coloque 'Memória' no centro e conecte memória sensorial, de curto prazo e de longo prazo; acrescente exemplos em cada ramo.",
        [
          "workspace",
          "Abrir Meu Espaço"
        ]
      ],
      [
        "Como usar Concentração durante uma sessão de estudo?",
        "A ferramenta combina ambiente, áudio e temporizador.",
        [
          "Abra Meu Espaço → Concentração. Escolha um ambiente e um som, como chuva, ondas, jazz ou lo-fi.",
          "Ajuste o volume e configure o tempo de foco e de pausa. Inicie a sessão e use o modo imersivo ou tela cheia se desejar.",
          "Para usar playlists pessoais, procure o painel Spotify e vincule sua conta quando a integração estiver disponível."
        ],
        "A reprodução do Spotify depende da autorização, da conta e dos dispositivos compatíveis.",
        [
          "workspace",
          "Abrir Meu Espaço"
        ]
      ]
    ]
  ],
  [
    "Conta, perfil e acesso acadêmico",
    [
      [
        "Como editar meu nome, foto e bio?",
        "Seu nome público e sua foto identificam você para os outros participantes; a bio é opcional.",
        [
          "Abra Configurações → Minha conta → Editar perfil. Também é possível abrir o perfil pelo botão Minha conta.",
          "Altere o nome público ou a bio. Para trocar a imagem, clique em Escolher foto e selecione um arquivo JPEG, PNG ou WebP de até 6 MB.",
          "Clique em Salvar alterações. Para remover a bio, apague seu conteúdo e salve novamente."
        ],
        "Se a foto não mudar, confira o formato e tamanho do arquivo e tente salvar outra vez.",
        [
          "settings",
          "Abrir Configurações"
        ]
      ],
      [
        "Esqueci minha senha ou o link de recuperação expirou",
        "Não é necessário criar outra conta nem perder o progresso para recuperar seu acesso.",
        [
          "Na tela de entrada, clique em Esqueci minha senha. Se já estiver conectado, também existe Configurações → Segurança da conta → Redefinir senha.",
          "Informe o e-mail usado no cadastro e clique em Enviar link de recuperação.",
          "Abra a mensagem recebida, inclusive na pasta de spam ou lixo eletrônico. Siga o link, informe uma nova senha com pelo menos oito caracteres, confirme e clique em Salvar nova senha.",
          "Volte à tela de entrada e use a nova senha. Se o link estiver inválido, expirado ou já utilizado, solicite outro e abra o mais recente."
        ],
        "Caso o acesso habitual seja pelo Google ou Microsoft, use o provedor correspondente. Não compartilhe senhas ou links de recuperação.",
        [
          "recovery",
          "Recuperar senha"
        ]
      ],
      [
        "Como liberar a Biblioteca e os materiais da PUCRS?",
        "O acesso acadêmico é liberado pelo vínculo do e-mail institucional à sua conta da Psicoteca. Não é necessário substituir seu login habitual pelo Outlook.",
        [
          "Entre ou crie sua conta da Psicoteca usando seu método habitual.",
          "Abra Configurações → Conexões de conta → Conta acadêmica PUCRS (Microsoft / Outlook) e selecione Vincular conta acadêmica. A área restrita também oferece o caminho para vincular.",
          "Na tela da Microsoft, selecione seu e-mail @edu.pucrs.br e conclua a autorização. Volte à Psicoteca e confira se aparece Acesso acadêmico verificado.",
          "Acesse novamente a Biblioteca ou Materiais e textos. O acesso fica associado à sua conta enquanto o vínculo for válido; continue entrando pelo método de sua preferência."
        ],
        "Simulados e podcasts não exigem vínculo acadêmico. Se a verificação falhar, confirme que selecionou o endereço institucional e não uma conta pessoal.",
        [
          "settings",
          "Ver conexões de conta"
        ]
      ],
      [
        "Como entrar com Google ou Microsoft sem criar outra conta?",
        "Use o mesmo e-mail associado à conta existente. Se quiser adicionar um novo método de acesso, faça o vínculo com a sessão correta já aberta.",
        [
          "Entre na conta em que seus arquivos e progresso estão armazenados.",
          "Em Configurações → Conexões de conta, procure o provedor e vincule-o, se disponível.",
          "Confirme o endereço escolhido na tela de autorização e, ao retornar, verifique seu perfil."
        ],
        "Se aparecer um perfil diferente ou vazio, não crie novos arquivos antes de confirmar o e-mail e a conta utilizados.",
        [
          "settings",
          "Ver conexões de conta"
        ]
      ],
      [
        "Não recebi a confirmação do cadastro",
        "A confirmação é enviada ao endereço usado para criar a conta.",
        [
          "Confira se o e-mail foi digitado corretamente e procure a mensagem no spam ou lixo eletrônico.",
          "Na tela de confirmação, use Reenviar e-mail de confirmação, se disponível, e abra o link mais recente.",
          "Retorne à tela de acesso após concluir a confirmação."
        ],
        "Se persistir, relate o erro sem enviar senhas ou links de autenticação.",
        [
          "account",
          "Abrir minha conta"
        ]
      ]
    ]
  ],
  [
    "Materiais, biblioteca e atividades",
    [
      [
        "Onde encontro os materiais de uma disciplina?",
        "Os materiais são organizados dentro das disciplinas e por semanas, quando publicadas.",
        [
          "Escolha o semestre correto no menu lateral e abra o cartão da matéria.",
          "Entre em Materiais e textos e procure a semana, o título ou o arquivo desejado.",
          "Abra o material disponível. Se aparecer a solicitação de acesso acadêmico, vincule o e-mail institucional à sua conta conforme o guia acima. Use Marcar como visto para registrar as leituras quando disponível."
        ],
        "A marcação de leitura é pessoal: abrir um documento não significa necessariamente marcá-lo como concluído.",
        [
          "home",
          "Ver disciplinas"
        ]
      ],
      [
        "Como fazer e revisar um simulado?",
        "Os simulados ficam dentro de cada disciplina e podem ser usados sem vínculo acadêmico.",
        [
          "Escolha a disciplina e abra Simulados. Selecione uma atividade publicada.",
          "Leia os enunciados, responda às questões e finalize para consultar o resultado.",
          "Revise os erros e as justificativas quando disponíveis; retorne aos textos ou flashcards para estudar os assuntos em que teve dificuldade."
        ],
        "Confira o semestre e a disciplina antes de começar. Para manter o progresso associado à conta, entre antes de realizar a atividade.",
        [
          "home",
          "Ver disciplinas"
        ]
      ],
      [
        "Como estudar com flashcards e estudos dirigidos?",
        "Use os flashcards para recuperar informações de memória e os estudos dirigidos para aprofundar conceitos.",
        [
          "Dentro da disciplina, abra Flashcards ou Estudos dirigidos, conforme o conteúdo publicado.",
          "Tente responder mentalmente antes de revelar a resposta. Compare sua explicação com o conteúdo fornecido.",
          "Volte aos conceitos que não conseguiu explicar e consulte os materiais de referência."
        ],
        "Experimente explicar o conceito em voz alta e criar um exemplo próprio antes de consultar a resposta.",
        [
          "home",
          "Ver disciplinas"
        ]
      ],
      [
        "Como encontrar livros e navegar pelo leitor?",
        "A Biblioteca reúne livros e artigos científicos. A pesquisa de artigos é pública.",
        [
          "Abra Biblioteca pelo menu lateral e escolha Biblioteca de livros. Procure a obra desejada no acervo.",
          "Abra o livro e use a navegação de páginas e, quando disponível, o sumário ou os capítulos.",
          "Se o acesso estiver restrito, vincule o e-mail acadêmico da PUCRS à sua conta e volte ao livro."
        ],
        "A disponibilidade de livros e arquivos varia conforme o acervo.",
        [
          "books",
          "Abrir Biblioteca"
        ]
      ],
      [
        "Como ouvir podcasts e acompanhar a transcrição?",
        "Os episódios ficam nas disciplinas; não exigem vínculo acadêmico.",
        [
          "Abra a disciplina e entre em Podcasts. Escolha um episódio e pressione Reproduzir.",
          "Abra o player em tela cheia para acompanhar a reprodução. Quando houver transcrição, consulte o texto junto ao áudio.",
          "Use os controles do player para pausar e retomar o estudo."
        ],
        "Se não houver áudio ou transcrição, confira se aquele recurso foi publicado para o episódio.",
        [
          "home",
          "Ver disciplinas"
        ]
      ],
      [
        "Por que não encontro horários ou conteúdos de outro semestre?",
        "A disponibilidade depende do semestre selecionado e dos materiais publicados.",
        [
          "Confira o semestre no seletor do menu lateral.",
          "Abra Agenda e Horários para consultar as informações disponíveis do semestre vigente.",
          "Se uma disciplina ou atividade estiver vazia, o conteúdo pode ainda não ter sido publicado. Confirme datas de avaliações e alterações no Moodle oficial."
        ],
        "O site complementa o Moodle; não substitui os avisos oficiais.",
        [
          "home",
          "Voltar às disciplinas"
        ]
      ]
    ]
  ],
  [
    "Comunicação e solução de problemas",
    [
      [
        "Como conversar com colegas?",
        "A Comunicação permite acessar conversas com a conta conectada.",
        [
          "Entre na sua conta e abra Comunicação.",
          "Selecione uma conversa ou um participante disponível, escreva a mensagem e envie.",
          "Use as opções de mídia ou figurinhas disponíveis na conversa, quando desejar."
        ],
        "Não compartilhe dados sensíveis em mensagens acadêmicas.",
        [
          "messages",
          "Abrir Comunicação"
        ]
      ],
      [
        "Meus arquivos ou progresso não aparecem",
        "Antes de criar um arquivo novo, confira se está acessando o mesmo ambiente e a mesma conta.",
        [
          "Abra Minha conta e confira o endereço do cadastro. Se entrou por outro provedor, verifique se ele está vinculado à conta original.",
          "Confira o semestre, a disciplina e a biblioteca da ferramenta em que criou o conteúdo.",
          "Verifique a conexão. Se estiver editando, não atualize a página antes de conferir o salvamento. Se o problema persistir, relate o que ocorreu."
        ],
        "Informe o tipo de arquivo, o horário aproximado e o dispositivo, sem incluir informações confidenciais.",
        [
          "report",
          "Relatar problema"
        ]
      ],
      [
        "Uma ferramenta não abre, está travada ou parece desatualizada",
        "Alguns problemas são específicos de um dispositivo, navegador, conexão ou versão do site.",
        [
          "Confira a conexão e se a ferramenta é compatível com seu dispositivo. O Caderno exige computador ou tablet; outras ferramentas podem ter layouts diferentes no celular.",
          "Termine e salve o trabalho aberto antes de atualizar a página. Se houver aviso de atualização do site, siga a indicação.",
          "Se continuar falhando, teste em outro navegador ou dispositivo e relate o problema com os passos para reproduzi-lo."
        ],
        "Não limpe dados do navegador sem antes verificar se há alterações locais que ainda precisam ser salvas.",
        [
          "report",
          "Relatar problema"
        ]
      ],
      [
        "Como relatar um erro ou sugerir uma melhoria?",
        "Use o mesmo formulário para enviar uma ideia ou avisar sobre um problema.",
        [
          "No fim do menu, selecione “Dê uma sugestão ou relate um erro”.",
          "Diga qual página você quer melhorar e explique sua ideia. Se houve um erro, conte o que tentou fazer e o que aconteceu. Inclua navegador e dispositivo, se souber.",
          "Envie o relato. Não inclua senhas, códigos de autenticação, dados de pacientes ou informações pessoais de colegas."
        ],
        "Um relato específico permite identificar e corrigir o problema com mais precisão.",
        [
          "report",
          "Enviar relato"
        ]
      ]
    ]
  ],
  [
    "Preferências e navegação",
    [
      [
        "Preciso criar uma conta?",
        "É possível consultar conteúdos de estudo públicos sem cadastro. Uma conta é necessária para recursos pessoais, comunicação e acesso acadêmico.",
        [],
        "O vínculo acadêmico é uma etapa separada do cadastro.",
        [
          "account",
          "Acessar conta"
        ]
      ],
      [
        "Como trocar de semestre?",
        "Abra o seletor de semestre no menu lateral e escolha o período desejado. As disciplinas e o progresso correspondem ao semestre selecionado.",
        [],
        "No celular, abra o menu lateral pelo cabeçalho.",
        [
          "home",
          "Ver disciplinas"
        ]
      ],
      [
        "Como alternar entre modo claro e escuro?",
        "Use o atalho de tema do site ou Configurações → Aparência. A preferência fica salva neste navegador.",
        [],
        "",
        [
          "settings",
          "Abrir Configurações"
        ]
      ]
    ]
  ]
];
const helpAttrs={workspace:'data-page="workspace"',settings:'data-page="settings"',home:'data-page="home"',books:'data-page="books"',messages:'data-page="messages"',account:'data-account-action="open"',recovery:'data-account-action="settings-recovery"',report:'data-report-open'};
function helpEntry([question,intro,steps,note,action]){
 const guide=steps.length?'<ol style="padding-left:22px;margin:0 0 14px;max-width:760px;line-height:1.7;color:var(--ink);font-size:13px">'+steps.map(step=>'<li style="padding:3px 0">'+esc(step)+'</li>').join('')+'</ol>':'';
 return '<details class="sh-faq"><summary>'+esc(question)+arrow+'</summary><div style="padding:0 0 17px"><p>'+esc(intro)+'</p>'+guide+(note?'<p><strong>Observação:</strong> '+esc(note)+'</p>':'')+(action?button(helpAttrs[action[0]],esc(action[1])):'')+'</div></details>';
}
function help(){
 return '<div class="sh-page sh-help">'+heading('Central de Ajuda','Guias de uso, acesso acadêmico, recuperação de conta e solução de problemas da Psicoteca.')+
 '<section class="sh-contact" style="margin:20px 0"><div><h2>Tutorial guiado</h2><p>Conheça as ferramentas e a navegação com demonstrações diretamente na interface.</p></div>'+button('data-help-tour','Iniciar tutorial')+'</section>'+
 '<div class="sh-search"><label for="helpSearch">Buscar nos guias</label><div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="helpSearch" type="search" placeholder="Ex.: caderno, senha, Outlook, mapa mental" autocomplete="off"></div></div>'+
 '<p class="sh-search-count" id="helpSearchCount" role="status" aria-live="polite"></p>'+
 '<div id="helpQuestions">'+groups.map(([category,entries])=>'<section class="sh-faq-group"><h2>'+esc(category)+'</h2>'+entries.map(helpEntry).join('')+'</section>').join('')+'</div>'+
 '<p id="helpEmpty" class="sh-empty" hidden>Nenhum guia encontrado. Tente buscar por outro termo ou envie um relato.</p>'+
 '<section class="sh-contact"><div><h2>Não encontrou a solução?</h2><p>Conte o que aconteceu ou como a PsicoTeca pode melhorar.</p></div>'+button('data-report-open','Dê uma sugestão ou relate um erro')+'</section></div>';
}
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-help-tour]'))return;
 e.preventDefault();
 if(typeof window.pmStartSpotlightTour==='function')window.pmStartSpotlightTour();
 else document.querySelector('#nav [data-page="home"]')?.click();
});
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
 }catch(err){connectionStatus(err.message||'Não foi possível concluir.');throw err;}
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
 try{await invokeConnection('finish',{provider:saved.provider,state});await refreshConnections();connectionStatus(externalLabels[saved.provider]+' vinculado à sua conta.');if(saved.provider==='spotify')window.dispatchEvent(new Event('psico:spotify-connected'));}
 catch(err){connectionStatus(err.message||'Não foi possível vincular a conta.');}
}
window.addEventListener?.('uentzoul:auth',()=>{refreshConnections().then(finishIntegration).catch(()=>{});});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ps-integration]');if(!b)return;e.preventDefault();const [action,provider]=b.dataset.psIntegration.split(':');if(['start','disconnect'].includes(action))runIntegration(action,provider).catch(()=>{});});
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
function providerLinked(key){
 const user=window.uentzoulAIAuth?.user?.();
 return !!user&&((connectionOwner===user.id&&identityProviders.includes(key))||user.identities?.some(i=>i.provider===key));
}
function connectionShortcuts(){
 if(!window.uentzoulAIAuth?.user?.())return '';
 const links=['google','azure'].map(key=>{
  const label=key==='google'?'Google':'Outlook';
  const linked=providerLinked(key)||(key==='azure'&&window.PSICO_ACADEMIC_ACCESS?.verified?.());
  return '<button type="button" data-account-action="connection-'+key+'" aria-label="'+(linked?'Ver conexão com ':'Vincular conta com ')+label+'">'+
   providers[key].mark+'<span><strong>'+label+'</strong><small>'+(linked?'Ver conexão':'Vincular conta')+'</small></span>'+arrow+'</button>';
 }).join('');
 return '<div class="pe-connections" role="group" aria-label="Conexões de conta">'+links+'</div>';
}
function focusConnection(key){
 if(!['google','azure'].includes(key))return;
 const target=document.querySelector('#main [data-account-provider="'+key+'"]');
 if(!target)return;
 target.focus({preventScroll:true});
 const section=target.closest('.sh-section');
 const block=section&&section.offsetHeight+100<=window.innerHeight?section:target;
 block.scrollIntoView({block:block===section?'start':'center',behavior:'instant'});
}
function connections(logged){
 const status=text=>'<span class="ps-connection-status">'+esc(text)+'</span>';
 const revoke={drive:'https://myaccount.google.com/connections',spotify:'https://www.spotify.com/account/apps/'};
 const connectionRows=Object.entries(providers).map(([key,p])=>{
  const linked=logged&&providerLinked(key);
  if(key==='azure'){
   const verified=logged&&window.PSICO_ACADEMIC_ACCESS?.verified?.();
   return row('Conta acadêmica PUCRS (Microsoft / Outlook)','Vincule seu e-mail @edu.pucrs.br uma única vez à sua conta da PsicoTeca para liberar livros e materiais enquanto ela permanecer vinculada. Não é necessário trocar seu login pelo Outlook. As outras ferramentas não exigem esta conexão.',verified?status('Acesso acadêmico verificado'):linked?status('Conta vinculada · acesso acadêmico não confirmado'):logged&&oauthFlags[key]?button('data-account-action="link-'+key+'"','Vincular conta acadêmica'):status(logged?'Configuração necessária':'Entre para vincular'),key);
  }
  return row(p.label,'Método de acesso à mesma conta; não concede acesso a arquivos.',linked?status('Vinculado'):logged&&oauthFlags[key]?button('data-account-action="link-'+key+'"','Vincular conta'):status(logged?'Configuração necessária':'Entre para vincular'),key);
 }).join('');
 const integrations=Object.entries(externalLabels).map(([key,label])=>{
  const linked=logged&&externalConnections.find(c=>c.provider===key);
  const desc=key==='drive'?'Conexão opcional com os arquivos selecionados por você.':'Selecione playlists e controle o Spotify na Concentração.';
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

window.PSICO_SETTINGS_HELP={settings,help,syncAdmin,homeAccount,syncHomeAccount,connectionShortcuts,focusConnection,oauthMarkup,oauthOptions,oauthFlags,loadAuthFlags,refreshConnections,finishIntegration,startIntegration:provider=>runIntegration('start',provider)};
})();