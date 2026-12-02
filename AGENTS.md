# Protocolo de alterações e publicação da PsicoTeca

- O site principal é publicado por GitHub Pages, não pelo projeto beta da Vercel.
- Leia o código e os testes afetados antes de mudar. Se uma decisão de interface mudou, atualize apenas as asserções que representam o comportamento antigo e preserve as verificações de segurança.
- Rode as suítes relevantes e os testes de regressão de .github/workflows/pages.yml antes de enviar mudanças, quando houver ambiente de execução. Para navegação ou aparência, inclua desktop e mobile.
- Envie código, testes e versões de cache coerentes em um único commit. Não desative verificações para fazer uma publicação passar.
- Após o push, confira o workflow "Publicar Estudos Uentzoul" para o SHA exato. Se falhar, leia a primeira falha e corrija a causa, em vez de pedir que o usuário repita a solicitação.
- Só declare publicado após a etapa "Confirmar versão entregue ao público" passar. Confirme o comportamento solicitado no site entregue sempre que houver navegador disponível. Diferencie código salvo, publicação confirmada e teste visual.
- Não altere produção, permissões ou contas além do escopo solicitado. Em exclusões de contas, use o ID exato, confirme o papel administrativo e verifique o resultado.
