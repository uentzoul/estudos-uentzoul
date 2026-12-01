# Implementação de mensagem — piloto OpenPGP
Alternativa de menor complexidade para prova funcional, não substitui o objetivo MLS com sigilo futuro. Implementa cifragem multirreceptor, assinatura obrigatória, pinagem de identidade e verificação de contexto usando OpenPGP.js. Sem forward secrecy: comprometimento de chave de longo prazo pode expor mensagens antigas. A revogação impede acesso às novas mensagens somente depois que os clientes confirmam a lista de dispositivos e membros. A lista fornecida ao módulo deve ser autenticada e completa; a função não pode confiar em inclusão de chaves pelo servidor.

Ainda não integrado ao site. Nenhuma alteração ao banco de produção. Diretório de chaves públicas proposto; persistência local segura, recuperação, verificação UX, transporte e migração ainda pendentes. Não publicar este piloto como E2EE completo.

## Inventário de rotas
- index.html: dmSend original (~6469), substituição dmSend (~7020), dmWForwardTo (~7101), dmVShareSend (~7458) e substituição de encaminhamento (~7497); confirmar chamadas extras dos módulos de figurinhas e grupo.
- dmLoad original (~6394), substituição (~6913): decifrar antes de gravar no estado/UI; nunca mostrar ciphertext como texto normal.
- Upload de mídia ocorre antes do INSERT; alterar para cifragem antes de upload; prévias, encaminhamento e downloads precisam de blob decifrado local. Tokens e URLs externos podem revelar metadados.
- RLS atual restringe leitura de conversas a participantes, mas não protege de acesso privilegiado ao banco. O chat global é acessível a usuários cadastrados.
- Exigir proteção no servidor para todo novo conteúdo privado, sem fallback; não basta interceptar a UI.
- Histórico: 8 privadas, 11 grupos, 1 global no momento da auditoria anterior; nenhum anexo registrado. Não copiar texto real nem excluir histórico sem autorização.

## Testes
`npm install --ignore-scripts` e `npm test` dentro deste diretório. Dependência fixada em versão exata; gerar e conferir lockfile antes de qualquer distribuição. Testes sintéticos com duas contas, grupo, terceiro, chaves substituídas e contexto trocado. O módulo não foi auditado e os resultados não podem ser anunciados antes de executar os testes.
