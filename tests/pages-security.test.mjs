import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { isPublic,checkBundle,protect } from '../scripts/pages-security.mjs';
test('não distribui arquivos operacionais ou de configuração privada',()=>{
 for(const path of ['.git/config','.env.local','tests/qa.js','scripts/build.mjs','supabase/functions/index.ts','db.sql.gz','a/.env','a/p.key','a/x.map','credentials.json','backup.sqlite']) assert.equal(isPublic(path),false,path);
 for(const path of ['index.html','CNAME','site-version.txt','assets/books.pdf','conteudo/abc.json','site-version.js','caderno.html']) assert.equal(isPublic(path),true,path);
});
test('bloqueia chaves privilegiadas sem registrar o segredo',()=>{
 const sample = role=>'eyJhbGciOiJub25lIn0.'+Buffer.from(JSON.stringify({role})).toString('base64url')+'.'+'x'.repeat(32);
 assert.doesNotThrow(()=>checkBundle(sample('anon'),'a'));
 for(const value of ['sb_secret_'+'A'.repeat(30),sample('service_role'),'-----BEGIN PRIVATE KEY-----'])
  assert.throws(()=>checkBundle(value,'a'),error=>!error.message.includes(value));
});
test('protege o primeiro script e mantém as versões após a troca de URLs',()=>{
 const body = 'const version="abc";\n';
 const html = '<head><script>'+body.replace('\n','\r\n')+'</script><script src="site-version.js?v=abcd"></script></head>';
 const out = protect(html,'index.html');
 const hash = createHash('sha256').update(body).digest('base64');
 assert.ok(out.includes("'sha256-"+hash+"'"));
 assert.ok(!protect(html.replace('abc','xyz'),'index.html').includes(hash));
 assert.ok(out.indexOf('Content-Security-Policy')<out.indexOf('<script>'));
 for(const v of ["script-src-attr 'none'","object-src 'none'","base-uri 'none'","form-action 'self'",'strict-origin']) assert.ok(out.includes(v));
 assert.doesNotMatch(out,/unsafe-inline|unsafe-eval/);
 assert.throws(()=>protect('<head><script src="https://example.invalid/a.js"></script>','index.html'));
 assert.throws(()=>protect('<head><script>','index.html'));
});
