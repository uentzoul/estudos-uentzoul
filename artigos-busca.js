// Adaptadores públicos. A IA só fornece descritores, nunca títulos, links ou resumos.
(() => {
'use strict';
// O navegador só consulta as fontes públicas. Scopus e Web of Science exigem
// credenciais de aplicação e ficam disponíveis em seus próprios portais.
const sources=Object.freeze({scielo:'SciELO',pubmed:'PubMed',scopus:'Scopus',wos:'Web of Science'});
const liveSources=Object.freeze(['scielo','pubmed']);
const languages=Object.freeze({pt:'Português',en:'Inglês',es:'Espanhol',fr:'Francês'});
const pubmedCodes={pt:'por',en:'eng',es:'spa',fr:'fre'};
const allLanguages=Object.keys(languages);
function selectedLanguages(f={}){
 const choice=f.language||f.languages;
 if(!choice||Array.isArray(choice)&&!choice.length)return allLanguages;
 return allLanguages.filter(k=>Array.isArray(choice)?choice.includes(k):choice===k);
}
const codes=new Map([
 ['pt','pt'],['por','pt'],['en','en'],['eng','en'],['es','es'],['spa','es'],
 ['fr','fr'],['fre','fr'],['fra','fr']
]);
function languageOf(value,allowed){
 // O idioma é o do registro, não o da pergunta, da revista ou da interface.
 const parts=Array.isArray(value)?value:String(value||'').split(/[,;/|]/);
 const langs=parts.map(v=>{
  const m=/^([a-z]{2,3})(?:[-_](?:[a-z]{2}|\d{3}))?$/.exec(String(v).trim().toLowerCase());
  return m&&codes.get(m[1]);
 });
 return langs.every(Boolean)&&langs.find(k=>allowed.includes(k))||'';
}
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
 const direct=standard(query);if(direct)return direct;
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
const doiOf=s=>typeof s==='string'&&/^10\.\d{4,9}\/[^\s<>"?#\\]+$/i.test(s)?s.toLowerCase():'';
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
// Coleções nacionais da rede e Saúde Pública. Um prefixo DOI, por si só,
// não comprova que o registro está disponível na coleção.
const collections=new Set([
 'scielo.br','scielo.cl','scielo.org.ar','scielo.org.bo','scielo.org.co',
 'scielo.sa.cr','scielo.sld.cu','scielo.org.ec','scielo.isciii.es','scielo.org.mx',
 'scielo.org.pe','scielo.org.py','scielo.pt','scielo.org.uy','scielo.org.za',
 'scielo.org.ve','scielosp.org'
]);
function articleUrl(value){
 if(typeof value!=='string')return null;
 let u;try{u=new URL(value)}catch{return null}
 if(!/^https?:$/.test(u.protocol)||u.port||u.username||u.password||
    !collections.has(u.hostname.replace(/^www\./,'')))return null;
 const params=u.searchParams;
 const legacy=/^\/scielo\.php$/i.test(u.pathname)&&
  /^sci_(?:arttext|abstract|pdf)$/i.test(params.get('script'))&&/^S[\dX-]{12,30}$/i.test(params.get('pid'));
 if(!legacy&&!/^\/(?:j\/[\w.-]+\/a\/[\w-]+|article\/[\w./-]+|pdf\/[\w./-]+\.pdf)\/?$/i.test(u.pathname))return null;
 u.protocol='https:';u.hash='';
 for(const name of [...params.keys()])if(!['script','pid','lang','tlng','format'].includes(name))params.delete(name);
 return u;
}
const nonLatin=/[\p{Script=Arabic}\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Cyrillic}\p{Script=Hebrew}\p{Script=Devanagari}\p{Script=Thai}]/u;
function isArticle(a,f={}){
 if(!a?.ids||typeof a.title!=='string'||!a.title.trim()||!selectedLanguages(f).includes(a.language))return false;
 if(nonLatin.test(a.title)||nonLatin.test(a.abstract||'')||
  /^(retract(ed|ion)|errat(um|a)|retrataç[aã]o|withdrawn|correction)\b/i.test(a.title))return false;
 if((f.year&&!(a.year>=f.year))||(f.open&&!a.open))return false;
 const keys=Object.keys(a.ids);
 return !!keys.length&&keys.every(k=>{
  if(k==='pubmed')return /^[1-9]\d{0,8}$/.test(a.ids.pubmed);
  if(k==='scielo')return !!doiOf(a.doi)&&doiOf(a.ids.scielo)===doiOf(a.doi)&&!!articleUrl(a.scieloUrl);
  return false;
 });
}
function record(source,id,data){
 return {title:clean(data.title),subjects:clean(data.subjects).slice(0,1200),abstract:clean(data.abstract).slice(0,9000),
  journal:clean(data.journal),authors:clean(data.authors).slice(0,600),year:Number(data.year)||0,doi:doiOf(data.doi),
  open:!!data.open,language:data.language,ids:{[source]:String(id)},scieloUrl:data.scieloUrl||'',
  pmc:/^PMC\d+$/.test(data.pmc)?data.pmc:''};
}
function links(a){
 if(!isArticle(a))return {};
 const out={};
 if(a.ids.scielo)out.SciELO=articleUrl(a.scieloUrl).href;
 if(a.ids.pubmed)out.PubMed='https://pubmed.ncbi.nlm.nih.gov/'+a.ids.pubmed+'/';
 return out;
}
// O interpretador produz pares em português e inglês. Acrescentar variantes
// regionais ao mesmo conceito evita exigir idiomas diferentes no mesmo artigo.
const variants=new Map([
 ['anxiety',['ansiedad','anxiété']],['depression',['depresión','dépression']],
 ['mental health',['salud mental','santé mentale']],['sleep',['sueño','sommeil']],
 ['memory',['memoria','mémoire']],['working memory',['memoria de trabajo','mémoire de travail']],
 ['postpartum depression',['depresión posparto','dépression post-partum']],
 ['major depression',['depresión mayor','dépression majeure']],
 ['bipolar disorder',['trastorno bipolar','trouble bipolaire']],
 ['psychology',['psicología','psychologie']],['psychiatry',['psiquiatría','psychiatrie']],
 ['stress',['estrés','stress']],['social media',['redes sociales','réseaux sociaux']],
 ['children',['niños','enfants']],['adolescents',['adolescentes','adolescents']],
 ['students',['estudiantes','étudiants']],['university students',['estudiantes universitarios','étudiants universitaires']],
 ['autism spectrum disorder',['trastorno del espectro autista','trouble du spectre de l’autisme']],
 ['cognitive behavioral therapy',['terapia cognitivo-conductual','thérapie cognitivo-comportementale']],
 ['learning',['aprendizaje','apprentissage']],['self esteem',['autoestima','estime de soi']],
 ['insomnia',['insomnio','insomnie']],['psychotherapy',['psicoterapia','psychothérapie']],
 ['burnout',['agotamiento profesional','épuisement professionnel']]
]);
// Descritores exatos e combinações simples não precisam de uma chamada ao interpretador.
const dictionary=new Map();
for(const [,pt,en] of lexicon){
 const c=aliases.get(normalized(en));
 const pair=[c?.[0]||pt,c?.[1]||en];
 for(const label of [pt,en,...(c?[...c[2],...c[3]]:[]),...(variants.get(normalized(pair[1]))||[])]){
  const key=normalized(label);
  if(key&&!dictionary.has(key))dictionary.set(key,pair);
 }
}
function standard(query){
 const key=normalized(query);
 if(!key||/[^\p{Script=Latin}\p{M}\s\-.,?]/u.test(query))return null;
 const words=dictionary.has(key)?[key]:key.split(/ (?:e|and|y|et) /);
 if(words.length>5||!words.every(w=>dictionary.has(w)))return null;
 const entries=[...new Set(words.map(w=>dictionary.get(w)))];
 return {pt:entries.map(p=>p[0]),en:entries.map(p=>p[1])};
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
  const [es,fr]=variants.get(normalized(words[0]))||[];
  return {c,words:[...new Set([...words,es,fr].filter(Boolean))],
   preferred:{en:words[0],pt:c?.[0]||alt?.one||words[0],es,fr}};
 });
}
function any(list){return list.length===1?list[0]:'('+list.join(' OR ')+')'}
const quote=t=>'"'+t+'"';
function pubmed(plan,f,cursor,allowed){
 const size=plan.selected?.length>1?15:20;
 const q=['SRC:MED',any(allowed.map(k=>'LANG:'+pubmedCodes[k])),...groups(plan).map(({words,c})=>{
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
  const rows=data.resultList?.result;
  if(!Array.isArray(rows))throw Error('source');
  return [rows.map(b=>{
   if(b?.source!=='MED'||!b.pmid||(b.id!=null&&String(b.id)!==String(b.pmid)))return null;
   const language=languageOf(b.language,allowed);
   if(!language)return null;
   return record('pubmed',b.pmid,{title:b.title,abstract:b.abstractText,journal:b.journalInfo?.journal?.title,
    authors:b.authorString,year:b.pubYear,doi:b.doi,open:b.isOpenAccess==='Y'||b.inPMC==='Y',
    pmc:b.pmcid,subjects:pubmedSubjects(b),language});
  }),
   rows.length>0&&data.nextCursorMark!==(cursor||'*')&&(data.hitCount==null||(data.hitCount>rows.length&&(!cursor||rows.length===size)))?data.nextCursorMark||null:null,data.hitCount];
 }];
}
// Os prefixos delimitam candidatos de várias coleções. A identificação vem
// do endereço do artigo na rede SciELO, nunca apenas do prefixo ou da revista.
const prefixes=['10.1590','10.4067','10.17159','10.14349','10.17711','10.18800','10.22235','10.16888'];
function scielo(plan,f,cursor='*',allowed){
 const size=plan.selected?.length>1?15:20;
 const filter=prefixes.map(v=>'prefix:'+v).join(',')+',type:journal-article'+(f.year?',from-pub-date:'+f.year+'-01-01':'');
 const termsByConcept=groups(plan);
 const query=[...new Set(termsByConcept.flatMap(({preferred:p})=>allowed.map(k=>p[k]||p.en)))].join(' ');
 // O idioma não é um filtro do Crossref e nem sempre está nos campos
 // selecionáveis. Conferir o registro e o idioma explícito do texto na URL.
 return ['https://api.crossref.org/works',{'query.title':query,filter,rows:size,cursor,sort:'relevance'},data=>{
  const rows=data.message?.items;
  if(!Array.isArray(rows))throw Error('source');
  const items=rows.map(b=>{
   if(!doiOf(b?.DOI)||b.type&&b.type!=='journal-article')return null;
   const url=articleUrl(b.resource?.primary?.URL)||list(b.link).map(l=>articleUrl(l?.URL)).find(Boolean);
   if(!url)return null;
   const language=languageOf(b.language||url.searchParams.get('lang')||url.searchParams.get('tlng'),allowed);
   if(!language)return null;
   const title=b.title?.[0]||'',haystack=norm(title+' '+clean(b.abstract));
   const matches=t=>{
    const words=norm(t).split(/[ -]+/).filter(w=>w.length>2);
    return words.length?words.every(w=>haystack.includes(w.length>=6?w.slice(0,-1):w)):haystack.includes(norm(t));
   };
   const hits=termsByConcept.filter(({words})=>words.some(matches));
   if(hits.length<Math.min(2,termsByConcept.length))return null;
   return record('scielo',doiOf(b.DOI),{title,abstract:b.abstract,journal:b['container-title']?.[0],
    authors:list(b.author).map(a=>[a.given,a.family||a.name].filter(Boolean).join(' ')).join(', '),
    year:b.published?.['date-parts']?.[0]?.[0],doi:b.DOI,open:true,scieloUrl:url.href,
    subjects:list(b.subject).join(' '),language});
  });
  const next=data.message['next-cursor'];
  return [items,rows.length===size&&next&&next!==cursor?next:null,data.message['total-results']];
 }];
}
async function search(source,plan,f={},cursor,signal){
 if(!liveSources.includes(source))throw Error('source');
 const allowed=selectedLanguages(f);
 if(!allowed.length)return {items:[],next:null,total:0};
 const [url,params,parse]=({scielo,pubmed})[source](plan,f,cursor,allowed);
 const r=await fetch(url+'?'+new URLSearchParams(params),{signal,credentials:'omit',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('source');
 const [items,next,total]=parse(await r.json());
 return {items:items.filter(a=>isArticle(a,f)),next,total:Number.isFinite(total)?total:null};
}
function identity(a){
 // Títulos curtos e anos podem coincidir em trabalhos distintos. Não transferir
 // o selo de uma coleção para outro artigo apenas por coincidência de título.
 const ids=[doiOf(a.doi),...Object.entries(a.ids).map(([k,id])=>k+':'+id)].filter(Boolean);
 return ids.length?ids:['t:'+norm(a.title).replace(/[^\p{L}\p{N}]/gu,'')+'|'+a.year];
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
   for(const k of ['abstract','journal','authors','scieloUrl','language'])prev[k]||=a[k];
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
 const selected=(plan.selected||liveSources).filter(k=>liveSources.includes(k));
 const starts=[Object.fromEntries(selected.map(k=>[k,undefined]))];
 const recent=new Map(),seen=new Map(),totals={};
 async function load(index,signal,retry=false){
  if(signal?.aborted)return;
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
   if(signal?.aborted)return;
   results.forEach((r,i)=>{
    const k=keys[i];
    if(r.status==='rejected'){
     failed.push(k);resume[k]=cursors[k];return;
    }
    const {items,next,total}=r.value;
    if(Number.isFinite(total))totals[k]=total;
    groups.push(items.filter(a=>isArticle(a,plan.f)));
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
  if(hasNext&&index===starts.length-1)starts.push(cursors);
  const page={index,articles,totals,resume,failed,hasNext:!!starts[index+1]};
  recent.set(index,page);
  if(recent.size>4)recent.delete(recent.keys().next().value);
  return page;
 }
 return {load};
}
window.PsicoArticleSearch=Object.freeze({createPager,sources,liveSources,languages,isArticle,standard,local,interpret,groups,links,merge,rankedBatch,search,terms,identity});
})();
