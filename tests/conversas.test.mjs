import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../casos-conversa.js',import.meta.url),'utf8');
const host={document:{addEventListener(){}},window:{addEventListener(){}}};
vm.runInNewContext(source.replace('window.PSICO_CONVERSAS=','window.engine={cases,refs,current,choose,prepare,recommendation,sourceIds,panels,render:s=>{session=s;return panels(s)}};window.PSICO_CONVERSAS='),host);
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
