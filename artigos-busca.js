// Adaptadores públicos. A IA só fornece descritores, nunca títulos, links ou resumos.
(() => {
'use strict';
const sources={scielo:'SciELO',pubmed:'PubMed',doaj:'DOAJ'};
const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&(amp|lt|gt|quot|apos|nbsp|#39);/g,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ','#39':"'"}[k])).replace(/\s+/g,' ').trim();
const terms=a=>Array.isArray(a)?a.slice(0,5).map(v=>String(v).replace(/[^\p{L}\p{N} -]/gu,' ').replace(/\s+/g,' ').trim().slice(0,64)).filter(t=>t&&!/^(and|or|not)$/i.test(t)):[];
// Sinônimos pertencem ao mesmo conceito. Conceitos diferentes continuam combinados.
const concepts=[
 ['depressão pós-parto','postpartum depression',
  ['depressão pós parto','depressão no pós-parto','depressão puerperal','depressão pós-natal','depressão depois do parto','depressão após o parto','depresión posparto','depresión postparto'],
  ['postnatal depression','post-partum depression','post-natal depression','puerperal depression','postpartum depressive symptoms','postnatal depressive symptoms']],
 ['transtorno de estresse pós-traumático','post-traumatic stress disorder',['estresse pós-traumático','TEPT'],['posttraumatic stress disorder','PTSD']],
 ['transtorno bipolar','bipolar disorder',['transtorno afetivo bipolar','bipolaridade'],['bipolar affective disorder']],
 ['depressão maior','major depression',['transtorno depressivo maior'],['major depressive disorder']],
 ['transtorno obsessivo-compulsivo','obsessive compulsive disorder',['TOC'],['OCD']],
 ['transtorno de ansiedade generalizada','generalized anxiety disorder',['ansiedade generalizada'],['generalised anxiety disorder']],
 ['transtorno do espectro autista','autism spectrum disorder',['autismo','TEA'],['autism']],
 ['déficit de atenção e hiperatividade','attention deficit hyperactivity disorder',['TDAH','transtorno de déficit de atenção e hiperatividade'],['ADHD']],
 ['terapia cognitivo-comportamental','cognitive behavioral therapy',['TCC'],['cognitive behavioural therapy','CBT']],
 ['redes sociais','social media',['mídias sociais'],['social networking','social networks']],
 ['estudantes universitários','university students',['universitários'],['college students','undergraduates']],
 ['esgotamento profissional','burnout',['esgotamento','síndrome de burnout'],['occupational burnout','burn-out']],
 ['atividade física','physical activity',['exercício físico'],['physical exercise']],
 ['uso de substâncias','substance use',['uso de drogas'],['drug use']],
 ['saúde mental','mental health',['salud mental'],[]]
];
const normalized=s=>norm(s).replace(/[^a-z0-9]+/g,' ').trim();
const aliases=new Map(),phrases=[];
for(const c of concepts){
 for(const text of [c[0],c[1],...c[2],...c[3]]){
  const k=normalized(text);
  if(!aliases.has(k))phrases.push([k,c[0],c[1]]);
  aliases.set(k,c);
 }
}
phrases.sort((a,b)=>b[0].length-a[0].length);
const lexicon=[
 ['depressao (?:no |na )?(?:pos ?parto|pos ?natal|puerperal)','depressão pós-parto','postpartum depression'],
 ...phrases,
 ['pos ?parto|puerperio','pós-parto','postpartum'],
 ['gravidez|gestacao','gestação','pregnancy'],['gestantes','gestantes','pregnant women'],['maes','mães','mothers'],
 ['aleitamento materno|amamentacao','amamentação','breastfeeding'],['prevalencia','prevalência','prevalence'],
 ['tratamento','tratamento','treatment'],['prevencao','prevenção','prevention'],['fatores de risco','fatores de risco','risk factors'],
 ['brasil','Brasil','Brazil'],['mulheres','mulheres','women'],['homens','homens','men'],['adultos','adultos','adults'],
 ['transtornos? alimentares?','transtornos alimentares','eating disorders'],['esquizofrenia','esquizofrenia','schizophrenia'],
 ['suicidio','suicídio','suicide'],['automutilacao','automutilação','self harm'],['trauma','trauma','trauma'],
 ['redes? sociais?|midias? sociais?|instagram|tiktok','redes sociais','social media'],
 ['universitarios?|estudantes universitarios?|alunos universitarios?|estudantes da faculdade','estudantes universitários','university students'],
 ['privacao (?:de|do) sono|dormir pouco','privação de sono','sleep deprivation'],
 ['saude mental','saúde mental','mental health'],['saude publica','saúde pública','public health'],
 ['terapia cognitivo comportamental|tcc','terapia cognitivo-comportamental','cognitive behavioral therapy'],
 ['psicologia social','psicologia social','social psychology'],['memoria de trabalho','memória de trabalho','working memory'],
 ['ansiedad[e]|ansiosos?|ansiosas?','ansiedade','anxiety'],['depressao|depressivos?|depressivas?','depressão','depression'],
 ['sono|dormir|dormem','sono','sleep'],['insonia','insônia','insomnia'],['memoria','memória','memory'],
 ['aprendiza(?:gem|do)|aprender','aprendizagem','learning'],['atencao','atenção','attention'],['cognicao','cognição','cognition'],
 ['adolescencia|adolescentes?|jovens','adolescentes','adolescents'],['estudantes?|alunos?','estudantes','students'],
 ['criancas?|infancia|infantil','crianças','children'],['idosos?|envelhecimento','idosos','older adults'],
 ['psicanalise','psicanálise','psychoanalysis'],['psicoterapia','psicoterapia','psychotherapy'],['psicologia','psicologia','psychology'],
 ['estresse|stress','estresse','stress'],['esgotamento|burnout','burnout','burnout'],['trabalho','trabalho','work'],
 ['familia(?:s|r|res)?','família','family'],['apego','apego','attachment'],['luto','luto','grief'],['solidao','solidão','loneliness'],
 ['autismo|tea','autismo','autism'],['tdah','TDAH','ADHD'],['autoestima','autoestima','self esteem'],
 ['celulares?|smartphones?','smartphone','smartphone'],['emocoes|emocao','emoções','emotions'],
 ['violencia','violência','violence'],['relacionamentos?','relacionamentos','relationships'],['comportamento','comportamento','behavior'],
 ['drogas','drogas','drugs'],['exercicio fisico|atividade fisica','atividade física','physical activity']
];
const noise=new Set('o a de da do na no nos nas em para como que qual quais pode por com tem ter sobre um uma uns umas os as e ou dos das entre mais menos quero saber entender encontrar preciso artigos artigo cientificos cientifico estudos estudo pesquisa pesquisas existe relacao efeitos efeito influencia influenciam afetam afeta afetar impacto impactos causa causam causar piora melhora risco faz ajudam ajuda interfere se eh me mostre gostaria trabalhos busca procure ha the of on in for is how does and to with are what effect impact affects'.split(' '));
function local(query){
 let text=' '+norm(query).replace(/[^\p{L}\p{N}]+/gu,' ')+' ';
 const pairs=[];
 for(const [pattern,p,e] of lexicon){
  text=text.replace(new RegExp('\\b(?:'+pattern+')\\b','g'),(_,index)=>{pairs.push([p,e,index]);return ' '.repeat(_.length)});
 }
 for(const m of text.matchAll(/\S+/g))if(!noise.has(m[0])&&m[0].length>1)pairs.push([m[0],m[0],m.index]);
 pairs.sort((a,b)=>a[2]-b[2]);
 const pick=i=>terms([...new Set(pairs.map(p=>p[i]))]);
 const fallback=terms(query.split(/\s+/));
 return {pt:pairs.length?pick(0):fallback,en:pairs.length?pick(1):fallback};
}
async function interpret(q,signal){
 const session=await window.uentzoulAIAuth?.getSession?.();
 if(!session?.access_token)throw Error('login');
 const cfg=JSON.parse(document.getElementById('uentzoul-auth-config').textContent);
 const r=await fetch(cfg.url+'/functions/v1/artigos-termos',{method:'POST',signal,headers:{Authorization:'Bearer '+session.access_token,apikey:cfg.publishableKey,'Content-Type':'application/json'},body:JSON.stringify({q})});
 if(!r.ok)throw Error(r.status===429?'quota':'ai');
 const data=await r.json(),pt=terms(data.pt),en=terms(data.en);
 if(!pt.length||!en.length)throw Error('ai');
 return {pt,en,ai:true};
}
const doiOf=s=>/^10\.\d{4,9}\/[^\s<>"?#]+$/i.test(s||'')?s.toLowerCase():'';
// O periódico e o assunto indexado pesam mais que uma menção no resumo.
// Termos ambíguos isolados, como "memória" ou "estresse", não indicam a área.
const discipline=/\b(?:(?:neuro|socio|bio)?(?:psicol|psychol|psiquiatr|psychiatr|psicoterap|psychotherap|psicopatol|psychopathol|psicofarmacol|psychopharmacol|psicanal|psicoanal|psychoanal|psicometr|psychometr|psicossocial|psicosocial|psychosocial|psychotrauma|psychophysiol)\w*|mental health|saude mental|salud mental|sante mentale|mental disorders?|transtorno mental|transtornos mentais|trastornos? mentales?)\b/;
const specialistJournal=/\b(?:cognitive (?:research|science|therapy|neuroscience)|cognition|behaviou?ral sciences|affective disorders|schizophrenia|bipolar disorders|anxiety disorders|eating disorders|behaviou?r therapy|analise do comportamento|behaviou?r analysis|psico|psyche)\b/;
const psychTopics=[
 /\b(?:working memory|episodic memory|memoria (?:de trabalho|operacional|episodica)|executive functions?|funcoes executivas|emotional regulation|emotion regulation|regulacao emocional|self esteem|autoestima)\b/,
 /\b(?:mental illness|cognitive behaviou?ral|terapia cognitiv\w*|post ?traumatic stress|estresse pos traumatico|(?:postpartum|postnatal|major) depression|depressao (?:pos parto|puerperal|maior)|depressive (?:symptoms?|disorders?)|(?:sintomas?|transtornos?) depressiv\w*)\b/,
 /\b(?:ansiedade|ansiedad|anxiety|bipolar disorder|transtorno bipolar|schizophren\w*|esquizofren\w*|autism\w*|adhd|tdah|obsessive compulsive|eating disorders?|transtornos? alimentares|suicid\w*|psychosis|psicose|psicosis|burnout)\b/
];
function specialty(article){
 const journal=normalized(article.journal);
 if(discipline.test(journal)||specialistJournal.test(journal))return 4;
 const title=normalized(article.title),subjects=normalized(article.subjects);
 if(discipline.test(subjects)||discipline.test(title))return 3;
 if(psychTopics.some(re=>re.test(title)||re.test(subjects)))return 2;
 const abstract=normalized(article.abstract);
 return discipline.test(abstract)||psychTopics.some(re=>re.test(abstract))?1:0;
}
const list=value=>Array.isArray(value)?value:[];
function pubmedSubjects(b){
 const main=list(b.meshHeadingList?.meshHeading).flatMap(h=>[
  h.majorTopic_YN==='Y'?h.descriptorName:'',
  ...list(h.meshQualifierList?.meshQualifier).filter(q=>q.majorTopic_YN==='Y').map(q=>q.qualifierName)
 ]);
 return [...main,...list(b.keywordList?.keyword)].filter(Boolean).join(' ');
}
function record(source,id,title,abstract,journal,authors,year,doi,open,pmc,subjects){
 title=clean(title);doi=doiOf(doi);
 if(!title||/^(retract(ed|ion)|errat(um|a)|retrataç[aã]o|withdrawn|correction)\b/i.test(title))return null;
 if(source==='pubmed'&&!/^\d+$/.test(id))return null;
 if(source==='scielo'&&!doi.startsWith('10.1590/'))return null;
 if(source==='doaj'&&!/^[a-f\d]{32}$/i.test(id))return null;
 return {title,subjects:clean(subjects).slice(0,1200),abstract:clean(abstract).slice(0,9000),journal:clean(journal),authors:clean(authors).slice(0,600),year:Number(year)||0,doi,open:!!open,
  ids:{[source]:id},pmc:/^PMC\d+$/.test(pmc)?pmc:''};
}
function links(a){
 const out={};
 if(doiOf(a.doi))out['Publicação']='https://doi.org/'+encodeURI(a.doi);
 if(/^PMC\d+$/.test(a.pmc))out['Texto no PMC']='https://pmc.ncbi.nlm.nih.gov/articles/'+a.pmc+'/';
 if(/^\d+$/.test(a.ids.pubmed))out.PubMed='https://pubmed.ncbi.nlm.nih.gov/'+a.ids.pubmed+'/';
 if(/^[a-f\d]{32}$/i.test(a.ids.doaj))out.DOAJ='https://doaj.org/article/'+a.ids.doaj;
 return out;
}
// A consulta interpretada pode separar um conceito composto em dois descritores.
function groups(plan){
 const compile=words=>{
  const out=[],known=new Set();
  for(let i=0;i<words.length;i++){
   let c,end=i;
   for(let j=words.length;j>i;j--){
    c=aliases.get(normalized(words.slice(i,j).join(' ')));
    if(c){end=j-1;break}
   }
   if(!c)out.push({one:words[i]});
   else if(!known.has(c)){out.push({c});known.add(c)}
   i=end;
  }
  return out;
 };
 const en=compile(plan.en),pt=compile(plan.pt);
 return en.map(({c,one},i)=>{
  const alt=pt.length===en.length?pt[i]:null;
  c=c||alt?.c;
  const words=c?[c[1],...c[3],c[0],...c[2]]:[one,alt?.one];
  return {c,words:[...new Set(words.filter(Boolean))]};
 });
}
function any(list){return list.length===1?list[0]:'('+list.join(' OR ')+')'}
const quote=t=>'"'+t+'"';
const doajLimit=1000;

function pubmed(plan,f,cursor){
 const size=plan.selected?.length>1?15:20;
 const q=['SRC:MED',...groups(plan).map(({words,c})=>{
  const choices=words.map(t=>'TITLE_ABS:'+quote(t));
  if(c===concepts[0])choices.push('MESH:"Depression, Postpartum"');
  return any(choices);
 })];
 if(f.open)q.push('(OPEN_ACCESS:y OR IN_PMC:y)');
 if(f.year)q.push('FIRST_PDATE:['+f.year+'-01-01 TO '+new Date().getFullYear()+'-12-31]');
 return ['https://www.ebi.ac.uk/europepmc/webservices/rest/search',{
  query:q.join(' AND ')+' NOT PUB_TYPE:"Retracted Publication" NOT PUB_TYPE:"Retraction of Publication"'+(f.newest?' sort_date:y':''),
  format:'json',resultType:'core',pageSize:size,cursorMark:cursor||'*'
 },data=>{
  const rows=data.resultList.result;
  return [rows.map(b=>b.source==='MED'&&record('pubmed',b.pmid,b.title,b.abstractText,b.journalInfo?.journal?.title,b.authorString,b.pubYear,b.doi,b.isOpenAccess==='Y'||b.inPMC==='Y',b.pmcid,pubmedSubjects(b))),
   rows.length>0&&data.nextCursorMark!==(cursor||'*')&&(data.hitCount==null||(data.hitCount>rows.length&&(!cursor||rows.length===size)))?data.nextCursorMark||null:null,data.hitCount];
 }];
}
function doaj(plan,f,page=1){
 const size=plan.selected?.length>1?10:20;
 const phrase=groups(plan).map(({words})=>{
  const expr=any(words.map(quote));
  return any(['title','abstract','keywords'].map(field=>'bibjson.'+field+':'+expr));
 }).join(' AND ');
 const search=phrase+(f.year?' AND bibjson.year:['+f.year+' TO '+new Date().getFullYear()+']':'');
 return ['https://doaj.org/api/search/articles/'+encodeURIComponent(search),{pageSize:size,page},data=>[
  data.results.map(({id,bibjson:b})=>record('doaj',id,b.title,b.abstract,b.journal?.title,b.author?.map(a=>a.name).join(', '),b.year,b.identifier?.find(i=>i.type==='doi')?.id,true,'',
   [...list(b.subject).map(s=>s.term),...list(b.keywords)].join(' '))),
  page*size<Math.min(data.total,doajLimit)?page+1:null,data.total]];
}
function scielo(plan,f,cursor='*'){
 const size=plan.selected?.length>1?20:30;
 const filter='member:530,type:journal-article'+(f.year?',from-pub-date:'+f.year+'-01-01':'');
 // O registro SciELO no Crossref também contém publicações fora da coleção.
 return ['https://api.crossref.org/works',{'query.title':plan.pt.join(' '),filter,rows:size,cursor,sort:'relevance',select:'title,abstract,author,container-title,published,DOI,resource'},data=>{
  const rows=data.message.items,termsByConcept=groups(plan);
  const items=rows.map(b=>{
   let host;try{host=new URL(b.resource.primary.URL).hostname}catch{return null}
   if(!/^(www\.)?scielo\.(br|org|cl|org\.(ar|mx|co|pe|uy|za))$/.test(host))return null;
   const title=b.title?.[0]||'',haystack=norm(title+' '+clean(b.abstract));
   const matches=t=>{
    const words=norm(t).split(/[ -]+/).filter(w=>w.length>2);
    return words.length?words.every(w=>haystack.includes(w.length>=6?w.slice(0,-1):w)):haystack.includes(norm(t));
   };
   const hits=termsByConcept.filter(({words})=>words.some(matches));
   if(hits.length<Math.min(2,termsByConcept.length))return null;
   return record('scielo',b.DOI,title,b.abstract,b['container-title']?.[0],b.author?.map(a=>[a.given,a.family].filter(Boolean).join(' ')).join(', '),b.published?.['date-parts']?.[0]?.[0],b.DOI,true);
  });
  const next=data.message['next-cursor'];
  return [items,rows.length===size&&next&&next!==cursor?next:null,data.message['total-results']];
 }];
}
async function search(source,plan,f,cursor,signal){
 const [url,params,parse]=({scielo,pubmed,doaj})[source](plan,f,cursor);
 const r=await fetch(url+'?'+new URLSearchParams(params),{signal,credentials:'omit',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('source');
 const [items,next,total]=parse(await r.json());
 return {items:items.filter(a=>a&&(!f.year||a.year>=f.year)&&(!f.open||a.open)),next,total:Number.isFinite(total)?total:null};
}
function identity(a){
 return [a.doi,'t:'+norm(a.title).replace(/[^\p{L}\p{N}]/gu,'')+'|'+a.year,...Object.entries(a.ids).map(([k,id])=>k+':'+id)].filter(Boolean);
}
function merge(list,groups){
 const rows=list.slice(),index=new Map();
 const keys=identity;
 rows.forEach(a=>keys(a).forEach(k=>index.set(k,a)));
 for(let i=0;i<Math.max(0,...groups.map(g=>g.length));i++)for(const g of groups){
  const a=g[i];if(!a)continue;
  const prev=keys(a).map(k=>index.get(k)).find(Boolean);
  if(prev){
   // A mesma publicação pode ter descritores e até títulos distintos em cada base.
   prev.area=Math.max(specialty(prev),specialty(a),prev.area||0,a.area||0);
   prev.subjects=[prev.subjects,a.subjects].filter(Boolean).join(' ').slice(0,2400);
   Object.assign(prev.ids,a.ids);prev.open||=a.open;prev.pmc||=a.pmc;prev.doi||=a.doi;
   for(const k of ['abstract','journal','authors'])prev[k]||=a[k];
  }else rows.push(a);
  keys(a).forEach(k=>index.set(k,prev||a));
 }
 return rows;
}
// Preserva a posição de páginas já lidas. Pontua a cobertura de conceitos
// no título e no resumo em cada idioma, sem penalizar o idioma de origem.
function rankedBatch(batches,plan){
 const tokens=s=>norm(s).match(/[\p{L}\p{N}]+/gu)||[];
 const descriptors=groups(plan).map(({words})=>words.map(term=>tokens(term).filter(w=>!noise.has(w))).filter(t=>t.length));
 const includes=(words,term)=>term.every(w=>words.some(t=>w===t||(w.length>5&&t.startsWith(w.slice(0,-1)))));
 const score=row=>{
  const title=tokens(row.title),all=title.concat(tokens(row.abstract),tokens(row.subjects));
  const matches=words=>descriptors.filter(variants=>variants.some(term=>includes(words,term))).length;
  const direct=matches(title),mentioned=matches(all);
  // A revista, por si só, não torna um texto alheio à pergunta relevante.
  const area=mentioned>=Math.max(1,Math.ceil(descriptors.length/2))?Math.max(row.area||0,specialty(row)):0;
  const relevance=5*direct+3*mentioned+(row.abstract?0.6:0)+(row.open?0.08:0);
  return {row,area,relevance};
 };
 // A preferência por data vale dentro de cada grupo, em todas as páginas.
 const compare=(a,b)=>Number(b.area>=2)-Number(a.area>=2)||
  (plan.f?.newest?b.row.year-a.row.year:0)||
  b.area-a.area||b.relevance-a.relevance;
 return merge([],batches).map(score).sort(compare).map(x=>x.row);
}
// Só os cursores e as chaves de deduplicação acompanham toda a pesquisa.
// As páginas recentes podem ser revisitadas sem baixar os resumos de novo.
function createPager(plan,request=search){
 const starts=[Object.fromEntries(plan.selected.map(k=>[k,undefined]))];
 const recent=new Map(),seen=new Map(),totals={};
 async function load(index,signal,retry=false){
  if(!starts[index])throw RangeError('Página inexistente');
  const cached=recent.get(index);
  if(cached&&!retry)return cached;
  const partial=retry&&cached;
  let cursors=partial?Object.fromEntries(cached.failed.map(k=>[k,cached.resume[k]])):starts[index];
  const resume=partial?{...cached.resume}:{},failed=[];
  let articles=partial?cached.articles.slice():[];
  // Uma página da fonte pode conter apenas duplicatas ou registros descartados.
  for(let round=0;round<3;round++){
   const keys=Object.keys(cursors),groups=[];
   const results=await Promise.allSettled(keys.map(async k=>request(k,plan,plan.f,cursors[k],signal)));
   if(signal.aborted)return;
   results.forEach((r,i)=>{
    const k=keys[i];
    if(r.status==='rejected'){
     failed.push(k);resume[k]=cursors[k];return;
    }
    const {items,next,total}=r.value;
    if(Number.isFinite(total))totals[k]=total;
    groups.push(items);
    if(next!=null&&next!==cursors[k])resume[k]=next;
    else delete resume[k];
   });
   articles=rankedBatch([articles,...groups],plan).filter(a=>
    !identity(a).some(k=>seen.get(k)<index));
   cursors=Object.fromEntries(Object.entries(resume).filter(([k])=>!failed.includes(k)));
   if(articles.length||!Object.keys(cursors).length)break;
  }
  for(const a of articles)for(const k of identity(a))seen.set(k,index);
  const hasNext=Object.keys(cursors).length>0;
  if(partial){
   starts.length=index+1;
   for(const i of recent.keys())if(i>index)recent.delete(i);
   for(const [k,i] of seen)if(i>index)seen.delete(k);
  }
  if(hasNext&&index===starts.length-1)starts.push(resume);
  const page={index,articles,totals,resume,failed,hasNext:!!starts[index+1]};
  recent.set(index,page);
  if(recent.size>4)recent.delete(recent.keys().next().value);
  return page;
 }
 return {load};
}
window.PsicoArticleSearch=Object.freeze({createPager,sources,local,interpret,links,merge,rankedBatch,search,terms,identity,doajLimit});
})();
