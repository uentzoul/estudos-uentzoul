import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const browser=read('artigos-busca.js');
function init(response,inspect=()=>{}){
 const window={};
 vm.runInNewContext(browser,{window,URL,URLSearchParams,fetch:async(url,o)=>{inspect(new URL(url),o);return Response.json(response)}});
 return window.PsicoArticleSearch;
}
test('Artigos integra a Biblioteca e o histórico de todos os semestres',()=>{
 const h=read('index.html');
 assert.doesNotMatch(h.slice(h.indexOf('<nav class="menu" id="nav">'),h.indexOf('</nav>',h.indexOf('<nav class="menu" id="nav">'))),/data-page="artigos"/);
 assert.match(h,/books','artigos','workspace/);
 assert.match(h,/workspace','books','artigos'\].includes\(h\)/);
 assert.ok(h.indexOf('window.PsicoArticles.mount')<h.indexOf('const body=renderThirdSemester();'));
 assert.doesNotMatch(read('site-version.js'),/#navArtigos/);
 assert.match(read('biblioteca-livros.js'),/psb-category-articles" data-page="artigos"/);
 assert.match(h,/window.PsicoArticles\?\.restore/);
});
test('Busca inicial sem temas e sem controles de interpretação, com ano livre e retorno',()=>{
 const ui=read('artigos.js');
 assert.match(ui,/name="year" type="text" inputmode="numeric"/);
 assert.doesNotMatch(ui,/data-ar="ai"|Ativar IA|Explore por tema|Termos da IA|select name="year"/);
 assert.match(ui,/api.interpret\(q,s\)/);
 assert.match(ui,/name="language"/);
 assert.match(ui,/www\.scopus\.com\//);assert.match(ui,/www\.webofscience\.com\//);
 assert.doesNotMatch(ui+read('biblioteca-livros.js'),/\bDOAJ\b/);
 assert.match(ui,/Voltar à busca/);
 assert.match(ui,/class="ar-home" data-page="books"/);
});
test('Perguntas comuns geram descritores em dois idiomas sem depender de sessão',()=>{
 const a=init(),s=a.local('Como as redes sociais afetam a ansiedade dos adolescentes?');
 assert.deepEqual([...s.pt],['redes sociais','ansiedade','adolescentes']);
 assert.deepEqual([...s.en],['social media','anxiety','adolescents']);
 assert.deepEqual([...a.local('Como o sono influencia a memória?').en],['sleep','memory']);
 assert.deepEqual([...a.terms(['"memory"','OR','(x)','>'])],['memory','x']);
});
test('Descritores exatos dispensam chamada remota e perguntas abertas seguem para interpretação',()=>{
 const api=init();
 for(const q of ['sono e memória','sleep and memory','sueño y memoria','sommeil et mémoire']){
  assert.deepEqual([...api.standard(q).en],['sleep','memory']);
  assert.deepEqual([...api.local(q).pt],['sono','memória']);
 }
 assert.equal(api.standard('Como o sono influencia a memória?'),null);
 assert.equal(api.standard('sono e algo ainda não reconhecido'),null);
 assert.equal(api.standard(''),null);
 assert.match(read('artigos.js'),/api\.standard/);
});
test('PubMed restringe o Europe PMC a MED e mantém cursores, resumo e acesso aberto',async()=>{
 const b={source:'MED',language:'eng',title:'Sleep',pmid:'12345',pubYear:'2023',abstractText:'<p>Study</p>',doi:'10.1234/AB',pmcid:'PMC1234',inPMC:'Y'};
 const api=init({nextCursorMark:'next+',resultList:{result:[b,{...b,source:'PPR'},{...b,title:'Retracted article'},...Array(7).fill({...b,pmid:'javascript:foo'})]}},(url,o)=>{
  assert.equal(url.host,'www.ebi.ac.uk');assert.equal(o.credentials,'omit');
  assert.match(url.searchParams.get('query'),/SRC:MED.*TITLE_ABS:"sleep".*OPEN_ACCESS.*2022/);
  assert.equal(url.searchParams.get('cursorMark'),'a+b');
 });
 const r=await api.search('pubmed',api.local('sono'),{year:2022,open:true},'a+b');
 assert.equal(r.next,'next+');assert.equal(r.items.length,1);assert.equal(r.items[0].abstract,'Study');
 assert.equal(api.links(r.items[0]).PubMed,'https://pubmed.ncbi.nlm.nih.gov/12345/');
});
test('SciELO usa uma coleção delimitada e não aceita endereços de preprints ou de terceiros',async()=>{
 const item={language:'pt',title:['Sono e memória'],DOI:'10.1590/TEST',published:{'date-parts':[[2024]]}};
 const items=['www.scielo.br','preprints.scielo.org','www.scielo.br.example.org'].map(h=>({...item,resource:{primary:{URL:'https://'+h+'/j/psic/a/Xy12z/'}}}));
 const a=init({message:{items,'total-results':3}},u=>{
  const f=u.searchParams.get('filter');
  for(const term of ['prefix:10.1590','prefix:10.4067','type:journal-article'])assert.ok(f.includes(term));
 });
 const out=await a.search('scielo',a.local('sono e memória'),{});
 assert.equal(out.items.length,1);assert.equal(a.links(out.items[0]).SciELO,'https://www.scielo.br/j/psic/a/Xy12z/');
});
test('A lista só oferece quatro bases e a busca interna rejeita fontes não integradas',async()=>{
 const a=init();
 assert.deepEqual(Object.keys(a.sources).sort(),['pubmed','scielo','scopus','wos']);
 assert.deepEqual([...a.liveSources].sort(),['pubmed','scielo']);
 assert.deepEqual(Object.keys(a.languages).sort(),['en','es','fr','pt']);
 for(const name of ['doaj','scopus','wos','constructor'])await assert.rejects(a.search(name,a.local('sono'),{}));
 assert.equal(a.isArticle({...article(1),ids:{doaj:'a'.repeat(32)}}),false);
 assert.equal(a.isArticle({...article(2),ids:{pubmed:'javascript:bad'}}),false);
 assert.equal(a.isArticle({...article(3),ids:{scielo:'10.1590/3'},scieloUrl:'https://www.scielo.br.test.org/j/a/a/xyz/'}),false);
});
test('Idiomas incluem apenas português, inglês, espanhol e francês e respeitam o filtro individual',async()=>{
 const records=['eng','por','spa','fre','fra','ara','rus','deu',undefined].map((language,i)=>({source:'MED',title:'Sleep',language,pmid:String(21+i)}));
 records.push({source:'MED',title:'موضوع البحث',language:'eng',pmid:'99'});
 const a=init({resultList:{result:records}});
 const plan=a.local('sono');
 const all=(await a.search('pubmed',plan,{})).items;
 assert.deepEqual(Array.from(all,b=>b.language).sort(),['en','es','fr','fr','pt']);
 for(const [language,n] of [['pt',1],['en',1],['es',1],['fr',2]]){
  const data=await a.search('pubmed',plan,{language});
  assert.equal(data.items.length,n);
  assert.ok(data.items.every(row=>row.language===language));
 }
});
test('Um mesmo DOI une os dois registros e preserva somente links oficiais',()=>{
 const a=init(),combined=a.merge([],[[article(1)],[scieloArticle(1)]]);
 assert.equal(combined.length,1);
 const links=a.links(combined[0]);assert.deepEqual(Object.keys(links).sort(),['PubMed','SciELO']);
 assert.ok(Object.values(links).every(s=>s.startsWith('https://')));
});
test('A IA só interpreta com autenticação e cota. Resposta estruturada não pode prover artigos.',async()=>{
 const src=stripTypeScriptTypes(read('supabase/functions/artigos-termos/index.ts'));
 let server,quota=true,calls=0;
 vm.runInNewContext(src,{Request,Response,AbortSignal,Deno:{serve:fn=>server=fn,env:{get:k=>({SUPABASE_URL:'https://backend.test',SUPABASE_ANON_KEY:'public',OPENAI_API_KEY:'testing'})[k]}},
  fetch:async(url,opt)=>{
   if(url.endsWith('/user'))return Response.json({id:'student'});
   if(url.endsWith('consume_quota'))return quota?Response.json(7):Response.json({code:'P0001'},{status:400});
   assert.equal(url,'https://api.openai.com/v1/responses');calls++;
   const body=JSON.parse(opt.body);assert.equal(body.store,false);assert.equal(body.text.format.strict,true);
   return Response.json({output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({pt:['sono'],en:['sleep'],title:'ignored'})}]}]});
  }});
 const req=(q,auth=true)=>new Request('https://backend.test',{method:'POST',headers:auth?{authorization:'Bearer testing'}:{},body:JSON.stringify({q})});
 assert.equal((await server(req('sono',false))).status,401);
 assert.equal((await server(req('x'.repeat(361)))).status,400);
 const result=await server(req('sono'));assert.deepEqual(await result.json(),{pt:['sono'],en:['sleep'],remaining:7});
 quota=false;assert.equal((await server(req('sono'))).status,429);assert.equal(calls,1);
});
test('A ordem de chegada não promove um texto tangencial acima dos conceitos centrais',()=>{
 const a=init(),p=a.local('sono e memória');
 const article=(title,abstract)=>({title,abstract,ids:{},year:2025});
 const related=article('School settings','Sleep and memory'),exact=article('Sleep and memory','Consolidation'),other=article('Sono e memória no dia a dia','Experimento');
 for(const groups of [[[related],[exact,other]],[[exact,other],[related]]]){
  const items=a.rankedBatch(groups,p);
  assert.equal(items.at(-1),related);
  assert.equal(items.length,3);
 }
});
test('Depressão pós-parto mantém a expressão, inclui sinônimos e não exige resumo',async()=>{
 const a=init({hitCount:10360,nextCursorMark:'next',resultList:{result:[{source:'MED',language:'eng',title:'Postnatal depression',pmid:'43'}]}},u=>{
  const query=u.searchParams.get('query');
  assert.match(query,/TITLE_ABS:"postpartum depression" OR TITLE_ABS:"postnatal depression"/);
  assert.match(query,/MESH:"Depression, Postpartum"/);
  assert.doesNotMatch(query,/HAS_ABSTRACT|TITLE_ABS:"pos"/);
 });
 for(const q of ['depressão pós-parto','depressao pos parto','depressão após o parto','postnatal depression']){
  const plan=a.local(q);
  assert.deepEqual([...plan.en],['postpartum depression']);
  const page=await a.search('pubmed',plan,{});
  assert.equal(page.total,10360);assert.equal(page.items.length,1);assert.equal(page.next,'next');
 }
 await a.search('pubmed',{pt:['depressão','pós-parto'],en:['postpartum','depression']},{});
});
test('SciELO envia o cursor de relevância sem alterar caracteres',async()=>{
 const plan=init().local('depressão pós-parto');
 const b=init({message:{items:[],'next-cursor':'end'}},u=>{
  assert.equal(u.searchParams.get('cursor'),'+A/B=');
  assert.equal(u.searchParams.get('sort'),'relevance');assert.equal(u.searchParams.has('offset'),false);
 });
 assert.equal((await b.search('scielo',plan,{},'+A/B=')).next,null);
});
const article=n=>({language:'en',title:'Artigo '+n,year:2025,doi:'10.1590/'+n,ids:{pubmed:String(n)}});
const scieloArticle=n=>({...article(n),ids:{scielo:'10.1590/'+n},scieloUrl:'https://www.scielo.br/j/psic/a/Xy12z'+n+'/'});
test('Paginação independente por base, sem repetir DOI, com retorno mesmo após liberar resumos',async()=>{
 const a=init(),signal=new AbortController().signal,calls=[];
 const p=a.createPager({...a.local('sono'),selected:['pubmed','scielo'],f:{}},async(k,plan,f,cursor=1)=>{
  calls.push([k,cursor]);
  return k==='scielo'?{items:[scieloArticle(1)],next:null,total:1}:
   {items:[article(cursor),article(cursor+1)],next:cursor<7?cursor+1:null,total:8};
 });
 assert.equal(calls.length,0);
 const first=await p.load(0,signal);
 assert.equal(first.articles.length,2);assert.ok(first.articles[0].ids.scielo);
 for(let i=1;i<=6;i++){
  const page=await p.load(i,signal);
  assert.deepEqual(Array.from(page.articles,r=>r.title),['Artigo '+(i+2)]);
  assert.equal(page.hasNext,i<6);
 }
 assert.equal(calls.length,8);await p.load(5,signal);assert.equal(calls.length,8);
 assert.equal((await p.load(0,signal)).articles.length,2);assert.equal(calls.length,10);
});
test('Uma falha parcial pode ser retomada sem refazer a consulta da base que já respondeu',async()=>{
 const a=init(),signal=new AbortController().signal,calls=[];
 const p=a.createPager({...a.local('memória'),selected:['scielo','pubmed'],f:{}},async k=>{
  calls.push(k);
  if(k==='scielo'&&calls.length===1)throw Error('unavailable');
  return {items:[k==='scielo'?scieloArticle(1):article(2)],next:null,total:1};
 });
 const page=await p.load(0,signal);assert.deepEqual([...page.failed],['scielo']);
 const recovered=await p.load(0,signal,true);
 assert.equal(recovered.articles.length,2);assert.equal(recovered.failed.length,0);
 assert.deepEqual(calls,['scielo','pubmed','scielo']);
});
test('Lotes intermediários vazios ou duplicados não encerram a navegação',async()=>{
 const a=init(),signal=new AbortController().signal;
 const p=a.createPager({...a.local('ansiedade'),selected:['pubmed'],f:{}},async(k,plan,f,n=1)=>({
  items:n===2?[]:[article(n===3?1:n)],next:n===4?null:n+1
 }));
 await p.load(0,signal);
 const last=await p.load(1,signal);
 assert.equal(last.articles[0].title,'Artigo 4');assert.equal(last.hasNext,false);
});
test('Psicologia e psiquiatria vêm antes dos outros campos sem perder resultados',()=>{
 const a=init(),plan=a.local('memória');
 const row=(n,title,journal,abstract='')=>({...article(n),title,journal,abstract});
 const tech=row(1,'Memory optimization','Computer Science','Memory storage');
 const psy=row(2,'Memória infantil','Psicologia USP');
 const psychiatry=row(3,'Childhood memory','Revista de Psiquiatría Clínica');
 const clinical=row(4,'Working memory in children','Pediatrics');
 const unrelated=row(5,'Urban traffic','Journal of Psychology','Public transport');
 const brief=row(6,'Memory outside school','Education','An interview in a mental health service.');
 for(const pages of [[[tech,unrelated,brief],[psy,psychiatry,clinical]],[[psy,psychiatry,clinical],[brief,tech,unrelated]]]){
  const sorted=a.rankedBatch(pages,plan);
  assert.equal(sorted.length,6);
  assert.deepEqual(new Set(sorted.slice(0,2)),new Set([psy,psychiatry]));
  assert.equal(sorted[2],clinical);
  assert.ok(sorted.indexOf(brief)>sorted.indexOf(clinical));
  assert.equal(sorted.at(-1),unrelated);
 }
});
test('Assuntos da SciELO e descritores principais do PubMed contam mesmo em revistas gerais',async()=>{
 const a=init({resultList:{result:[{source:'MED',language:'eng',pmid:'777',title:'Sleep duration',meshHeadingList:{meshHeading:[
  {majorTopic_YN:'Y',descriptorName:'Sleep',meshQualifierList:{meshQualifier:[{majorTopic_YN:'Y',qualifierName:'psychology'}]}}
 ]}}]}});
 const sci={...scieloArticle(3),title:'Sleep hygiene',subjects:'Psychiatry'};
 const plan=a.local('sono'),general={...article(1),title:'Sleep in adults',abstract:'Sleep research'};
 const pub=(await a.search('pubmed',plan,{})).items;
 const result=a.rankedBatch([[general],pub,[sci]],plan);
 assert.equal(result.length,3);assert.equal(result.at(-1),general);
 const same={...article(2),title:'Sono e saúde'};
 const extra={...scieloArticle(2),title:sci.title,subjects:sci.subjects};
 const merged=a.rankedBatch([[general,same],[extra]],plan);
 assert.equal(merged.length,2);assert.ok(merged[0].ids.scielo&&merged[0].ids.pubmed);
});
test('Mais recentes ordena por ano dentro da prioridade por área em cada página',async()=>{
 const a=init(),p={...a.local('memória'),selected:['pubmed'],f:{newest:true}};
 const pager=a.createPager(p,async(k,plan,f,cursor=0)=>({
  items:['Computing','Journal of Psychiatry','Neuropsychology','History'].map((journal,i)=>({
   ...article(cursor*4+i+1),title:'Memory study '+cursor+' '+i,journal,year:[2025,1980,2008,2018][i]
  })),next:cursor===0?1:null
 }));
 for(const i of [0,1,0]){
  const page=await pager.load(i,new AbortController().signal);
  assert.deepEqual(Array.from(page.articles,x=>x.year),[2008,1980,2025,2018]);
 }
});
