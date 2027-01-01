import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('index.html');
const source=(begin,end)=>html.slice(html.indexOf(begin),html.indexOf(end,html.indexOf(begin)));
function fixture({includeAprofundamento=true}={}){
 const saved=new Map(),dataset=html.split('<script id="dataset" type="application/json">')[1].split('</script>')[0];
 const w={addEventListener(){},dispatchEvent(){},scrollTo(){},scrollY:0,Event,AbortSignal,console,
  localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},
  document:{getElementById:()=>({textContent:dataset}),addEventListener(){},querySelector(){return null}},
  fetch:async url=>({ok:true,json:()=>!includeAprofundamento&&url.startsWith('banco/aprofundamento.json?')?[]:JSON.parse(read(url.split('?')[0]))})};
 w.window=w;
 const run=text=>vm.runInNewContext(text,w);
 for(const [,file] of html.matchAll(/<script src="([^"?]+\.js)/g)){
  if(/^(?:estudos-dirigidos-|estudo-ativo|avaliacao-p3|conteudos-revisao|metapsicologia-p2|casos-conversa|primeiro-semestre-|psicomoodle-new-content|simulados|banco-questoes)/.test(file))run(read(file));
 }
 run(source('const SEMESTER_DB=','const BASE_LIBRARY_MATERIALS='));
 run(source("const key='central_psi_2026_v1'",'const isDone='));
 run(source('let activeProfileId=null','function switchSemester('));
 run(source('window.PsicoReviewData=','window.uentzoulProfileBridge='));
 const profile=(user,term)=>run('activeProfileId='+JSON.stringify(user)+';semester='+JSON.stringify(term)+';activeStoreKey=profileStoreKey(activeProfileId);store=readSavedProfile(activeProfileId);');
 profile('guest-session','2027/1');
 const names=run(read('revisao-ferias.js').split('const SUBJECTS=')[1].split(';\nconst MONTHS=')[0].replace(/^\{/,'({')+')');
 return {bank:w.PsicoQuestionBank,data:w.PsicoReviewData,names,profile};
}
test('Banco completo preserva chaves, gabaritos, explicações e respostas abertas dos dois semestres',async()=>{
 const {bank,data,names}=fixture(),catalog=await bank.collect(data),all=[...catalog.values()];
 assert.equal(new Set(all.map(q=>q.subject)).size,13);
 assert.equal(new Set(all.map(q=>q.term)).size,2);
 assert.ok(all.filter(q=>q.options).length>=2462);
 assert.ok(all.filter(q=>q.model).length>=1435);
 const social=all.find(q=>q.prompt.startsWith('Como a história e as relações sociais constituem a subjetividade'));
 assert.match(social.model,/Ana Bock|constitui-se nas relações/);
 assert.match(all.find(q=>q.prompt.startsWith('Por que não são três etapas rígidas')).context,/subjetividade/);
 for(const q of all){
  assert.ok(q.prompt.trim()&&q.id);
  const form=bank.sheet(q,names);
  assert.doesNotMatch(form,/bq-result|bq-why|Resposta de referência/);
  if(q.model){
   assert.match(bank.sheet(q,names,null,'<exemplo>'),/&lt;exemplo&gt;/);
   continue;
  }
  assert.ok(q.options[q.answer]);
  assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);
  assert.ok(q.options.every(o=>o.text.trim()&&(o.why?.trim()||q.explanation?.trim())));
  assert.equal((form.match(/data-choice=/g)||[]).length,q.options.length);
  assert.match(bank.sheet(q,names,[0,q.answer,1]),/bq-result good/);
  const missed=bank.sheet(q,names,[0,(q.answer+1)%q.options.length,1]);
  assert.match(missed,/sm-answer good/);
  assert.match(missed,/sm-answer miss/);
  if(q.assertions)assert.ok(q.assertions.every(a=>a.why&&a.label));
 }
 const first=bank.deck(all,{}),id=first[0].id;
 assert.equal(new Set(first.map(q=>q.id)).size,all.length);
 assert.equal(bank.deck(all,{[id]:[1,0,1]})[all.length-1].id,id);
 assert.notEqual(bank.deck(all,{},id)[0].id,id);
});
test('A correção é imediata e o histórico acompanha a conta entre semestres',async()=>{
 const {bank,data,names,profile}=fixture();
 const events={};
 const host={isConnected:true,querySelector(){return null},contains(){return true},addEventListener:(k,f)=>events[k]=f};
 const click=(bq,attrs={})=>events.click({target:{closest:()=>({dataset:{bq,...attrs}})}});
 await bank.mount(host,data,names);
 assert.match(host.innerHTML,/data-choice="0"/);
 click('answer',{choice:'0'});click('answer',{choice:'1'});
 const [id]=Object.keys(data.history());
 assert.equal(data.history()[id][2],1);
 assert.match(host.innerHTML,/bq-result/);
 click('history');assert.ok(host.innerHTML.includes(id));
 click('detail',{id});assert.match(host.innerHTML,/Refazer questão/);
 click('repeat');click('answer',{choice:'1'});assert.equal(data.history()[id][2],2);
 click('next');assert.doesNotMatch(host.innerHTML,/bq-result/);
 events.change({target:{dataset:{bqFilter:'mode'},value:'essay'}});
 click('compare');click('wrong');assert.equal(Object.keys(data.history()).length,2);
 profile('guest-session','2026/1');assert.equal(Object.keys(data.history()).length,2);
 profile('cloud:other','2027/1');assert.equal(Object.keys(data.history()).length,0);
 assert.equal(data.record('guest-session',id,[2,1,1]),false);
 await bank.mount(host,data,names);
 click('history');assert.doesNotMatch(host.innerHTML,/bq-item/);
});

test('Aprofundamento amplia o banco por disciplina sem modificar questões preexistentes',async()=>{
 const previous=fixture({includeAprofundamento:false}),current=fixture();
 const before=await previous.bank.collect(previous.data),after=await current.bank.collect(current.data);
 assert.ok(before.size>=3897);
 for(const [id,question] of before)assert.equal(JSON.stringify(after.get(id)),JSON.stringify(question));
 const fresh=[...after.values()].filter(q=>!before.has(q.id));
 const catalog=JSON.parse(read('banco/aprofundamento.json'));
 const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim().replace(/\s+/g,' ');
 const key=q=>q.subject+'|'+normalize(q.prompt);
 const existing=new Set([...before.values()].map(key)),expected=new Map(),positions=[0,0,0,0];
 const subjects=new Set(current.data.sources.flatMap(s=>Object.keys(s.subjects)));
 assert.equal(subjects.size,13);
 for(const subject of subjects){
  const blocks=catalog.filter(b=>b.subject===subject);
  assert.ok(blocks.length>=5,subject);
  const rows=blocks.flatMap(b=>b.items);
  assert.ok(rows.filter(q=>q.options).length>=10,subject);
  assert.ok(rows.filter(q=>q.model).length>=5,subject);
 }
 for(const block of catalog){
  assert.ok(current.data.sources.some(s=>s.term===block.term&&Object.hasOwn(s.subjects,block.subject)));
  const references=JSON.parse(read('simulados/conceitos/'+block.subject+'.json'));
  assert.ok(references.some(b=>b.source===block.source));
  assert.ok(block.topic.trim());
  for(const item of block.items){
   const k=key({...item,subject:block.subject});
   assert.ok(!existing.has(k)&&!expected.has(k),'Enunciado duplicado: '+k);
   expected.set(k,item);
   assert.ok(item.prompt.trim().length>=30);
   if(item.model){
    assert.ok(item.model.trim().length>=120);
    assert.ok(item.criteria.length>=3&&item.criteria.every(c=>c.trim()));
   }else{
    assert.equal(item.options.length,4);
    assert.ok(Number.isInteger(item.answer)&&item.options[item.answer]);
    assert.equal(new Set(item.options.map(o=>normalize(o.text))).size,4);
    assert.equal(new Set(item.options.map(o=>normalize(o.why))).size,4);
    assert.ok(item.options.every(o=>o.text.trim()&&o.why.trim().length>=25));
    positions[item.answer]++;
   }
  }
 }
 assert.ok(expected.size>=200);
 assert.equal(fresh.length,expected.size);
 assert.equal(after.size,before.size+fresh.length);
 assert.ok(Math.max(...positions)-Math.min(...positions)<=4);
 for(const question of fresh){
  const item=expected.get(key(question));
  assert.ok(item&&question.source.startsWith('Aprofundamento · '));
  if(item.model){
   assert.equal(question.model,item.model);
   assert.equal(JSON.stringify(question.criteria),JSON.stringify(item.criteria));
  }else{
   assert.equal(question.answer,item.answer);
   assert.equal(JSON.stringify(question.options),JSON.stringify(item.options));
  }
 }
});
