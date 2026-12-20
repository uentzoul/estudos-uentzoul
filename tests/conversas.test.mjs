import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../casos-conversa.js',import.meta.url),'utf8');
const host={document:{addEventListener(){}},window:{addEventListener(){}}};
vm.runInNewContext(source.replace('window.PSICO_CONVERSAS=','window.engine={cases,refs,current,choose,prepare,recommendation,sourceIds,panels,markup:(s,p,t)=>{session=s;phase=p;tab=t;order=[0,1,2];dialog={querySelector(){},innerHTML:""};draw();return dialog.innerHTML},render:s=>{session=s;phase="summary";tab="";return panels(s)}};window.PSICO_CONVERSAS='),host);
const {cases,refs,current,choose,prepare,recommendation,sourceIds,render}=host.window.engine;
for(const c of cases)test('Decisões, fontes e desfechos de '+c.name,()=>{
 let count=0,leaves=0,repaired=false,callback=false;
 const ids=sourceIds(c);
 assert.ok(ids.includes(c.source));
 for(const id of ids)assert.match(refs[id][2],/^(10\.|https:\/\/)/);
 function visit(s){
  assert.ok(s.log.length<=5);
  if(s.done){
   assert.ok(s.exit||s.step===4);assert.ok(render(s).includes('Como foi a conversa?'));
   if(s.exit)leaves++;
   if(s.log.some(t=>t.repair&&t.grade===2)&&!s.exit)repaired=true;
   if(s.log.some(t=>t.echo&&s.log.some(p=>t.echo.includes(p.say))))callback=true;
   count++;return;
  }
  const step=current(s);assert.equal(step.opts.length,3);
  assert.equal(new Set(step.opts.map(o=>o.grade)).size,3);
  for(const opt of step.opts){
   const child={...s,log:s.log.slice()};
   const item=choose(child,opt);
   assert.ok(step.face&&item.face&&item.face===item.mood);
   assert.ok(item.say&&item.reply&&item.why);
   assert.ok(item.refs.length&&item.refs.every(x=>ids.includes(x)));
   assert.equal(recommendation(child,item).grade,2);
   if(item.stop)assert.ok(child.done&&child.exit);
   visit(child);
  }
 }
 visit(prepare(c));assert.ok(leaves&&count>leaves&&callback&&repaired);
 console.log(c.name,count,'caminhos',leaves,'saídas antecipadas');
});

test('Casos de cada matéria, sem lista extra',()=>{
 const shelf=host.window.PSICO_CONVERSAS.shelf;
 for(const k of ['historia','sociocognitivas','grupos2','observacao','etica','meta','familia','tcc']){
  const html=shelf(k);
  for(const c of cases)assert.equal(html.includes('data-ptc-start="'+c.id+'"'),Boolean(c.focus[k]));
  assert.doesNotMatch(html,/Outras conversas|interdisciplinares/);
 }
 assert.match(shelf('historia'),/Ainda não há/);
 assert.equal((shelf('sociocognitivas').match(/data-ptc-start/g)||[]).length,1);
});
test('Teresa responde à pergunta sobre a rotina sem uma interpretação e muda de expressão ao relatar o choro',()=>{
 const {markup}=host.window.engine,s=prepare(cases.find(c=>c.id==='recado'));
 const factual=choose(s,current(s).opts[1]);
 assert.match(markup(s,'reply',''),/data-expression="neutral"/);
 assert.doesNotMatch(markup(s,'reply',''),/Reações e evidências|Por que essa reação|data-ptc="notes"/);
 assert.doesNotMatch(markup(s,'reply','sources'),/Avaliação de especialistas · discussão<\/small><h4>[^<]+<\/h4><p>/);
 choose(s,current(s).opts[0]);
 assert.match(markup(s,'ask',''),/data-expression="sad"/);
 assert.match(markup(s,'ask',''),/chorei/);
 choose(s,current(s).opts[0]);
 assert.match(markup(s,'reply',''),/data-expression="sad"/);
 choose(s,current(s).opts[0]);
 assert.doesNotMatch(markup(s,'reply',''),/data-ptc="notes"/);
 assert.match(markup(s,'summary',''),/Reações e evidências/);
 assert.ok(!markup(s,'summary','notes').includes(factual.reply));
});
test('Todas as falas e alternativas têm expressão própria, incluindo a reparação',()=>{
 const {markup}=host.window.engine;
 for(const c of cases){
  for(const step of c.steps){
   const s=prepare(c);s.step=c.steps.indexOf(step);
   assert.ok(markup(s,'ask','').includes('data-expression="'+step.face+'"'));
   for(const o of step.opts){
    const z={...s,log:[]};choose(z,o);
    assert.ok(markup(z,'reply','').includes('data-expression="'+o.face+'"'));
    if(z.repair)assert.ok(markup(z,'ask','').includes('data-expression="'+c.repairMood[0]+'"'));
   }
  }
 }
});
