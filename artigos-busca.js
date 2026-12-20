// Adaptadores públicos. A IA só fornece descritores, nunca títulos, links ou resumos.
(() => {
'use strict';
const sources={scielo:'SciELO',pubmed:'PubMed',doaj:'DOAJ'};
const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&(amp|lt|gt|quot|apos|nbsp|#39);/g,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ','#39':"'"}[k])).replace(/\s+/g,' ').trim();
const terms=a=>Array.isArray(a)?a.slice(0,5).map(v=>String(v).replace(/[^\p{L}\p{N} -]/gu,' ').replace(/\s+/g,' ').trim().slice(0,64)).filter(t=>t&&!/^(and|or|not)$/i.test(t)):[];
const lexicon=[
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
function record(source,id,title,abstract,journal,authors,year,doi,open,pmc){
 title=clean(title);doi=doiOf(doi);
 if(!title||/^(retract(ed|ion)|errat(um|a)|retrataç[aã]o|withdrawn|correction)\b/i.test(title))return null;
 if(source==='pubmed'&&!/^\d+$/.test(id))return null;
 if(source==='scielo'&&!doi.startsWith('10.1590/'))return null;
 if(source==='doaj'&&!/^[a-f\d]{32}$/i.test(id))return null;
 return {title,abstract:clean(abstract).slice(0,9000),journal:clean(journal),authors:clean(authors).slice(0,600),year:Number(year)||0,doi,open:!!open,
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
const size=10;
function pubmed(plan,f,cursor){
 const q=['SRC:MED','HAS_ABSTRACT:y',...plan.en.map(t=>'TITLE_ABS:"'+t+'"')];
 if(f.open)q.push('(OPEN_ACCESS:y OR IN_PMC:y)');
 if(f.year)q.push('FIRST_PDATE:['+f.year+'-01-01 TO '+new Date().getFullYear()+'-12-31]');
 return ['https://www.ebi.ac.uk/europepmc/webservices/rest/search',{
  query:q.join(' AND ')+' NOT PUB_TYPE:"Retracted Publication" NOT PUB_TYPE:"Retraction of Publication"'+(f.newest?' sort_date:y':''),
  format:'json',resultType:'core',pageSize:size,cursorMark:cursor||'*'
 },data=>{
  const rows=data.resultList.result;
  return [rows.map(b=>b.source==='MED'&&record('pubmed',b.pmid,b.title,b.abstractText,b.journalInfo?.journal?.title,b.authorString,b.pubYear,b.doi,b.isOpenAccess==='Y'||b.inPMC==='Y',b.pmcid)),
   rows.length===size&&data.nextCursorMark!==cursor?data.nextCursorMark:null];
 }];
}
function doaj(plan,f,page=1){
 const phrase=plan.en.map(t=>'"'+t+'"').join(' AND ');
 const search='(bibjson.title:('+phrase+') OR bibjson.abstract:('+phrase+'))'+(f.year?' AND bibjson.year:['+f.year+' TO '+new Date().getFullYear()+']':'');
 return ['https://doaj.org/api/search/articles/'+encodeURIComponent(search),{pageSize:size,page},data=>[
  data.results.map(({id,bibjson:b})=>record('doaj',id,b.title,b.abstract,b.journal?.title,b.author?.map(a=>a.name).join(', '),b.year,b.identifier?.find(i=>i.type==='doi')?.id,true)),
  page*size<data.total&&page*size<990?page+1:null]];
}
function scielo(plan,f,offset=0){
 const filter='member:530,type:journal-article'+(f.year?',from-pub-date:'+f.year+'-01-01':'');
 // O registro SciELO no Crossref também contém publicações fora da coleção.
 return ['https://api.crossref.org/works',{'query.title':plan.pt.join(' '),filter,rows:20,offset,select:'title,abstract,author,container-title,published,DOI,resource'},data=>{
  const rows=data.message.items;
  const items=rows.map(b=>{
   let host;try{host=new URL(b.resource.primary.URL).hostname}catch{return null}
   if(!/^(www\.)?scielo\.(br|org|cl|org\.(ar|mx|co|pe|uy|za))$/.test(host))return null;
   const title=b.title?.[0]||'',haystack=norm(title+' '+clean(b.abstract));
   const hits=plan.pt.filter(t=>norm(t).split(/[ -]+/).filter(w=>w.length>2).every(w=>haystack.includes(w.length>=6?w.slice(0,-1):w)));
   if(hits.length<Math.min(2,plan.pt.length))return null;
   return record('scielo',b.DOI,title,b.abstract,b['container-title']?.[0],b.author?.map(a=>[a.given,a.family].filter(Boolean).join(' ')).join(', '),b.published?.['date-parts']?.[0]?.[0],b.DOI,true);
  });
  return [items,offset+20<data.message['total-results']&&offset<9980?offset+20:null];
 }];
}
async function search(source,plan,f,cursor,signal){
 const [url,params,parse]=({scielo,pubmed,doaj})[source](plan,f,cursor);
 const r=await fetch(url+'?'+new URLSearchParams(params),{signal,credentials:'omit',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('source');
 const [items,next]=parse(await r.json());
 return {items:items.filter(a=>a&&(!f.year||a.year>=f.year)&&(!f.open||a.open)),next};
}
function merge(list,groups){
 const rows=list.slice(),index=new Map();
 const keys=a=>[a.doi,'t:'+norm(a.title).replace(/[^\p{L}\p{N}]/gu,'')+'|'+a.year].filter(Boolean);
 rows.forEach(a=>keys(a).forEach(k=>index.set(k,a)));
 for(let i=0;i<Math.max(0,...groups.map(g=>g.length));i++)for(const g of groups){
  const a=g[i];if(!a)continue;
  const prev=keys(a).map(k=>index.get(k)).find(Boolean);
  if(prev){
   Object.assign(prev.ids,a.ids);prev.open||=a.open;prev.pmc||=a.pmc;prev.doi||=a.doi;
   for(const k of ['abstract','journal','authors'])prev[k]||=a[k];
  }else rows.push(a);
  keys(a).forEach(k=>index.set(k,prev||a));
 }
 return rows;
}
// Preserva a posição de páginas já lidas. Pontua a cobertura de conceitos
// no título e no resumo em cada idioma, sem penalizar o idioma de origem.
function rankedBatch(groups,plan){
 const tokens=s=>norm(s).match(/[\p{L}\p{N}]+/gu)||[];
 const descriptors=[plan.pt,plan.en].map(words=>words.map(term=>tokens(term).filter(w=>!noise.has(w))).filter(t=>t.length)).filter(t=>t.length);
 const score=a=>{
  const title=tokens(a.title),all=title.concat(tokens(a.abstract));
  const includes=(words,term)=>term.every(w=>words.some(t=>w===t||(w.length>5&&t.startsWith(w.slice(0,-1)))));
  const coverage=descriptors.map(terms=>{
   const direct=terms.filter(t=>includes(title,t)).length;
   const mentioned=terms.filter(t=>includes(all,t)).length;
   return (5*direct+3*mentioned)/terms.length;
  });
  return Math.max(0,...coverage)+(a.abstract?0.6:0)+(a.open?0.08:0);
 };
 return merge([],groups).map(row=>({row,value:score(row)})).sort((a,b)=>b.value-a.value).map(x=>x.row);
}
window.PsicoArticleSearch=Object.freeze({sources,local,interpret,links,merge,rankedBatch,search,terms});
})();
