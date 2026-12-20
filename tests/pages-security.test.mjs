import { runInNewContext } from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { isPublic,checkBundle,protect,splitReadingMode,packStartup } from '../scripts/pages-security.mjs';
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

test('publica toda a leitura alternativa separadamente, inclusive sem JavaScript',()=>{
 const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const {index,reading}=splitReadingMode(source);
 const section=source.slice(source.indexOf('<section id="staticFallback"'),source.indexOf('<div class="app">')).trim();
 assert.ok(reading.includes(section));
 assert.ok(!index.includes(section));
 assert.match(index,/<noscript><meta http-equiv="refresh" content="0;url=modo-leitura.html">/);
 assert.match(index,/id="staticFallback"[^>]*><a href="modo-leitura.html"/);
 assert.match(index,/<script id="dataset"/);
 assert.doesNotMatch(reading,/<script\b|id="dataset"/i);
 for(const [html,name] of [[reading,'modo-leitura.html'],[index,'index.html']]){
  assert.match(protect(html,name),/Content-Security-Policy/);
 }
 assert.throws(()=>splitReadingMode(source.replace('id="staticFallback"','')),/leitura/);
});

test('primeira visita agrupa recursos síncronos sem reordenar a cascata ou os scripts',()=>{
 const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
 const {index}=splitReadingMode(read('index.html'));
 const bundles={};
 const page=packStartup(index,read,(file,data)=>{bundles[file]=data});
 const before=src=>src.slice(src.indexOf('<body>'),src.indexOf('<section id="staticFallback"'));
 const tags=src=>before(src).match(/<script [^>]*src="[^"]+"><\/script>|<link [^>]*rel="stylesheet"[^>]*>/g);
 assert.ok(tags(index).length>=60);
 assert.equal(tags(page).length,2);
 assert.ok(page.indexOf('id="psico-opening"')<page.indexOf('<script src='));
 assert.ok(page.includes('id="pm-vacation-timeline-css" data-source="revisao-ferias.css?v='));
 const deferred=src=>src.match(/<script [^>]* defer><\/script>/g);
 assert.deepEqual(deferred(page),deferred(index));
 for(const [file,content] of Object.entries(bundles)){
  const url=file+'?v='+createHash('sha256').update(content).digest('hex').slice(0,16);
  assert.ok(page.slice(0,page.indexOf('</head>')).includes(url));
  assert.ok(before(page).includes(url));
  let offset=0;
  for(const tag of tags(index)){
   const path=tag.match(/(?:src|href)="([^"?]+)/)[1];
   if(!path.endsWith(file.slice(-3)))continue;
   const code=read(path);
   const start=content.indexOf(code,offset);
   assert.ok(start>=offset,path);
   offset=start+code.length;
  }
 }
 assert.match(protect(page,'index.html'),/Content-Security-Policy/);
 assert.throws(()=>packStartup(index.replace('href="revisao-ferias.css','href="../revisao-ferias.css'),read,()=>{}),/URL inesperada/);
});
test('domínio antigo encaminha uma vez, sem perder caminho, consulta ou fragmento',()=>{
 const page=protect('<head><script>window.app=true</script></head>','index.html');
 const script=page.match(/<script id="psico-canonical-host">([\s\S]*?)<\/script>/)[1];
 const hash=createHash('sha256').update(script).digest('base64');
 assert.ok(page.indexOf('Content-Security-Policy')<page.indexOf(script));
 assert.ok(page.includes("'sha256-"+hash+"'"));
 assert.ok(page.indexOf(script)<page.indexOf('window.app=true'));
 function navigate(href){
  const location=new URL(href),targets=[];
  location.replace=url=>targets.push(url);
  runInNewContext(script,{location});
  return targets;
 }
 for(const path of ['/','/#books','/caderno.html?x=1&y=a%20b#abc','/?ps_connect=teste#home','//example.org/?next=https://example.org']){
  for(const old of ['estudospsico.com.br','www.estudospsico.com.br']){
   assert.deepEqual(navigate('https://'+old+path),['https://psicoteca.com'+path]);
  }
  assert.deepEqual(navigate('https://psicoteca.com'+path),[]);
 }
 for(const other of ['https://estudospsico.com.br.example.org/','http://localhost:8080/','file:///index.html']){
  assert.deepEqual(navigate(other),[]);
 }
});

test('publica ícones para favoritos e atalhos mesmo nas páginas internas',()=>{
 const ico=readFileSync(new URL('../favicon.ico',import.meta.url));
 assert.equal(ico.readUInt32LE(0),65536);
 const sizes=Array.from({length:ico.readUInt16LE(4)},(_,i)=>{
  const pos=6+16*i;
  assert.equal(ico[pos],ico[pos+1]);
  assert.ok(ico.readUInt32LE(pos+12)+ico.readUInt32LE(pos+8)<=ico.length);
  return ico[pos];
 }).sort((a,b)=>a-b);
 assert.deepEqual(sizes,[16,32,48,64]);
 const png=readFileSync(new URL('../apple-touch-icon.png',import.meta.url));
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[180,180]);
 for(const path of ['favicon.ico','favicon.svg','apple-touch-icon.png'])assert.ok(isPublic(path));
 const page=protect('<html><head></head><body></body></html>','interno/pagina.html');
 const head=page.split('</head>')[0];
 assert.match(head,/<link rel="icon" href="\/favicon\.ico\?v=[^"]+"/);
 assert.match(head,/<link rel="apple-touch-icon" sizes="180x180" href="\/apple-touch-icon\.png\?v=[^"]+"/);
});
