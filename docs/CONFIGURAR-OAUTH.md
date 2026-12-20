# Ativação de OAuth — PsicoTeca (psicoteca.com)
O endereço principal é `https://psicoteca.com/`. No Supabase, mantenha a URL de retorno principal e a anterior (`https://estudospsico.com.br/`) na lista de redirecionamentos durante a transição. Os callbacks dos provedores continuam no Supabase.

## Login oficial
- Google: https://console.cloud.google.com/apis/credentials — criar cliente OAuth Web, origem https://psicoteca.com e URI autorizada https://swseibmqoetnuctxyusj.supabase.co/auth/v1/callback.
- Microsoft Entra: https://entra.microsoft.com/ — App registrations, contas organizacionais e pessoais Microsoft, plataforma Web, URI https://swseibmqoetnuctxyusj.supabase.co/auth/v1/callback. Criar segredo no portal; copiar o valor diretamente no Supabase.
- Supabase: https://supabase.com/dashboard/project/swseibmqoetnuctxyusj/auth/providers — habilitar Google e Azure, inserir credenciais dos respectivos aplicativos; Azure tenant comum para contas pessoais e organizacionais. Habilitar vinculação manual de identidades nas configurações de autenticação. Em URL Configuration, adicionar https://psicoteca.com/ e as outras origens do site efetivamente utilizadas; não usar curingas amplos. Não desativar login por e-mail/senha dos usuários existentes.
- A UI consulta a disponibilidade real dos provedores. Não desligar o cadastro antigo até testar os dois métodos novos e definir a política de cadastro no servidor.
## Conexões separadas
- Google Drive: habilitar Drive API, criar cliente OAuth Web (pode ser distinto do login), origem https://psicoteca.com, callback https://swseibmqoetnuctxyusj.supabase.co/functions/v1/psico-oauth-connections/callback/drive, consentimento openid profile drive.file.
- Spotify: https://developer.spotify.com/dashboard — criar aplicativo Web API, callback https://swseibmqoetnuctxyusj.supabase.co/functions/v1/psico-oauth-connections/callback/spotify. Conferir limites de usuários e requisitos do modo de desenvolvimento do Spotify.
- Edge Function Secrets: https://supabase.com/dashboard/project/swseibmqoetnuctxyusj/functions/secrets — PSICO_DRIVE_CLIENT_ID, PSICO_DRIVE_CLIENT_SECRET, PSICO_SPOTIFY_CLIENT_ID, PSICO_SPOTIFY_CLIENT_SECRET. Nunca inserir segredos no GitHub ou frontend.
- A função valida a sessão, a origem, o estado, o PKCE, a conta de retorno e o escopo. Registra a identidade externa em tabelas restritas; não conserva access/refresh tokens, nem acessa arquivos ou playlists. A autorização será solicitada novamente ao disponibilizar os recursos. Desvinculação local e link para revogar consentimento junto ao provedor.
## Verificação antes de liberar
1. Login legado e recuperação intactos; login social com conta nova; vincular Google e Microsoft a uma conta existente e conferir ID/progresso; negar autorização, trocar usuário, recusar redirecionamento inválido.
2. Google Drive e Spotify: vínculo, cancelamento, estado vencido, sessão trocada, duplicidade externa, desvinculação, modo claro/escuro e mobile. Conferir restrições reais de acesso e disponibilidade.
3. Testar configuração de URLs de redirecionamento, consentimento, contas de teste e políticas dos provedores.
