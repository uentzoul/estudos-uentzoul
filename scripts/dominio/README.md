# Domínio da PsicoTeca

O projeto de produção `psicoteca-dominio` da Vercel serve `psicoteca.com`. O alias `www.psicoteca.com` redireciona com HTTP 308 para o domínio principal. O projeto beta continua independente.

O GitHub Pages publica o site oficial em `estudospsico.com.br`. A Vercel busca as páginas e arquivos dessa publicação pelo HTTPS. A rota da raiz pede explicitamente `/index.html`. A configuração em `vercel.json` corresponde ao projeto de domínio e só precisa ser republicada na Vercel quando as rotas desse projeto mudarem.

Nas páginas HTML, o primeiro script gerado em `scripts/pages-security.mjs` usa `location.replace` somente nos dois endereços antigos. A navegação preserva caminho, consulta e fragmento. O script entra no cálculo da política de segurança do site.

Enquanto a Vercel usar essa origem, mantenha o registro, DNS, HTTPS e publicação do domínio antigo ativos. Um redirecionamento HTTP incondicional na origem causaria um ciclo. Para desativar o domínio antigo, migre a origem primeiro e confira os dois hosts, as versões públicas, os links de acesso e o login.
