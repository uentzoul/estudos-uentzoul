# Laboratório — criptografia ponta a ponta de Comunicação

**Não integrado, não publicar como proteção ativa.** Nenhuma migração aplicada. Nenhuma chave de usuário ou mensagem real utilizada.

Objetivo: impedir que operador do banco, administrador do site ou terceiros fora de uma conversa privada/grupo tenham acesso ao conteúdo, mesmo com leitura privilegiada do banco. A sala global é legível pelos participantes autorizados, inclusive administrador quando participa; não é conversa privada. Metadados necessários ao roteamento continuam visíveis. Um administrador malicioso que controle a entrega do JavaScript pode modificar o cliente e capturar conteúdo: E2EE web não elimina esse risco; fixar dependências, controlar releases e oferecer verificação independente de dispositivos.

## Arquitetura proposta
- Usar implementação mantida e revisada do protocolo MLS (RFC 9420, https://www.rfc-editor.org/rfc/rfc9420.html), candidato OpenMLS/WASM, após avaliar versão, auditoria, licença, custo e suporte em browsers. Não inventar protocolo de troca de chaves.
- Credenciais criptográficas por dispositivo, chaves privadas geradas e armazenadas no dispositivo; confirmação de novos dispositivos por dispositivo confiável ou recuperação de segredo controlada pelo usuário, nunca por chave mestra de administração. Verificação de identidades/fingerprints e alerta de mudança de chave; não confiar apenas em UUID retornado pelo servidor.
- Grupo MLS por conversa direta e por grupo; entradas e remoções de membros autenticadas, avanço de época, rejeição de chaves antigas para novas mensagens. Não entregar histórico automaticamente a novos participantes. Prevenir replay, concorrência, forks e perda de estado.
- Supabase como transporte de mensagens cifradas e pacotes públicos, RLS como defesa adicional, sem segredo de decifração no servidor. Criptografar body, share_payload, legendas, anexos, respostas/encaminhamentos e prévias antes de qualquer transmissão. Usar payload binário/autenticado; impedir fallback para texto puro. Não incluir conteúdo em logs, push, relatórios automáticos, analytics ou caches não protegidos. Denúncia voluntária deve indicar explicitamente conteúdo compartilhado.
- Anexos: AES-256-GCM com chave aleatória por arquivo; objeto cifrado no Storage; chave e metadados sensíveis exclusivamente dentro da mensagem MLS autenticada. O módulo experimental neste diretório testa só essa etapa, não o protocolo nem a proteção da aplicação. Nunca gravar keyBytes junto ao arquivo ou na tabela em claro.
- Implementar transporte versionado isolado, sem alterar tabelas antigas antes de testar. Conferir todos os fluxos no index.html, módulos de chat, stickers, chamadas (painel de mensagens), compartilhamentos, moderação e realtime. Ajustar UI de dispositivo não verificado, recuperação e falha de decriptação.
- Históricos existentes não são retroativamente protegidos. Migração apenas com participação de clientes autorizados e validação antes de remover originais; não apagar sem decisão explícita. Backups anteriores podem conter texto legível. Não exportar conteúdo para migração administrativa.
- Atualizar política de privacidade somente depois de verificar implantação e delimitar histórico, metadados, sala global, recuperação e exceções.

## Gates de publicação
1. Testes com três contas/dispositivos sintéticos: leitura pelo remetente e destinatário, falha para terceiro e administrador com dump do banco/Storage.
2. Testar tentativa de substituição de chave pelo servidor, inclusão indevida de dispositivo, perda de dispositivo e recuperação, alteração de participantes, concorrência e replay.
3. Testar mensagens de todos os tipos e captura de rede/Storage/logs sem conteúdo ou chave em claro; anexos alterados devem falhar.
4. Validar desktop, Android, iOS, múltiplos dispositivos e offline; nenhuma rota legada pode enviar texto claro; sem fallback.
5. Revisão de segurança independente, plano de migração do histórico, rollback sem reativar plaintext e autorização de rollout. Sem custo novo contratado.
6. Só então publicar, validar o build real e revisar política de privacidade.

Teste local de anexo: node --test security/e2ee-lab/attachment-crypto.test.mjs (6 testes de prova de conceito; não certifica E2EE).
