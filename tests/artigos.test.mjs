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
test('PubMed restringe o Europe PMC a MED e mantém cursores, resumo e acesso aberto',async()=>{
 const b={source:'MED',title:'Sleep',pmid:'12345',pubYear:'2023',abstractText:'<p>Study</p>',doi:'10.1234/AB',pmcid:'PMC1234',inPMC:'Y'};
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
 const item={title:['Sono e memória'],DOI:'10.1590/TEST',published:{'date-parts':[[2024]]}};
 const items=['www.scielo.br','preprints.scielo.org','www.scielo.br.example.org'].map(h=>({...item,resource:{primary:{URL:'https://'+h+'/a'}}}));
 const a=init({message:{items,'total-results':3}},u=>assert.match(u.searchParams.get('filter'),/member:530,type:journal-article/));
 const out=await a.search('scielo',a.local('sono e memória'),{});
 assert.equal(out.items.length,1);assert.equal(a.links(out.items[0]).Publicação,'https://doi.org/10.1590/test');
});
test('DOAJ preserva registro de origem sem seguir links arbitrários e une DOIs repetidos',async()=>{
 const id='a'.repeat(32);
 const a=init({total:1,results:[{id,bibjson:{title:'New title',identifier:[{type:'doi',id:'10.1590/AbC'}],link:[{url:'javascript:bad'}],abstract:'Evidence'}}]});
 const {items}=await a.search('doaj',a.local('test'),{});
 const combined=a.merge([],[items,[{...items[0],title:'Outro título',ids:{pubmed:'8888'}}]]);
 assert.equal(combined.length,1);const links=a.links(combined[0]);assert.ok(links.DOAJ&&links.PubMed&&links.Publicação);assert.ok(Object.values(links).every(s=>s.startsWith('https://')));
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
