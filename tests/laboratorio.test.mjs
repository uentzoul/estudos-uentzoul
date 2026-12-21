import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=name=>readFileSync(new URL('../laboratorio/'+name+'.js',import.meta.url),'utf8');
const modules=['atencao','stroop','asch','piaget','skinner','milgram','pavlov'];
// Keep the mechanics private to each IIFE in the served build.
function inspect(id,bindings){
 const window={PsicoLab:{register(name,fn){assert.equal(name,id);assert.equal(typeof fn,'function')}}};
 const code=source(id).replace('window.PsicoLab.register(', 'window.test={'+bindings+'};window.PsicoLab.register(');
 vm.runInNewContext(code,{window});
 return window.test;
}

test('Laboratório · rotas integradas, artes únicas, sete fichas com referências e carga sob demanda',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(html,/data-page="laboratorio" id="navLaboratorio"/);
 assert.match(html,/experiment=>go\('laboratorio',\{experiment\}\)/);
 const {studies}=inspectShell(),window={};
 vm.runInNewContext(source('arte'),{window});
 assert.deepEqual(Object.keys(studies).sort(),modules.slice().sort());
 const ids=new Set();
 for(const name of modules){
  assert.doesNotMatch(html,new RegExp('src="[^"]*laboratorio/'+name+'[.]js'));
  inspect(name,'');
  const s=studies[name];
  assert.ok(s.heading&&s.original&&s.change&&s.caution&&s.refs.length);
  for(const [,url] of s.refs)assert.equal(new URL(url).protocol,'https:');
  const art=window.PsicoLabArt[name]();
  assert.match(art,/^<svg/);
  for(const m of art.matchAll(/ id="([^"]+)"/g)){assert.ok(!ids.has(m[1]));ids.add(m[1])}
 }
});
function inspectShell(){
 const window={},storage=new Map();
 const sessionStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 vm.runInNewContext(source('sala').replace('window.PsicoLab=','window.test={studies,records,save,esc};window.PsicoLab='),{window,sessionStorage});
 return {...window.test,storage};
}
test('Laboratório · registros limitados e separados por perfil, limpeza local e escape',()=>{
 const {records,storage,save,esc}=inspectShell();
 save('a',Array.from({length:80},(_,date)=>({date,id:'asch',summary:'ok'})));
 assert.equal(records('a').length,70);assert.equal(records('b').length,0);
 assert.equal(esc('<b>'), '&lt;b&gt;');
 storage.set('c','[{"id":"__proto__","summary":"ok","date":15}]');
 assert.equal(records('c').length,0);
 save('a',[]);assert.equal(storage.has('a'),false);
});
test('Tinta e palavra · tinta, palavra e condição balanceadas nos dois blocos',()=>{
 const {design}=inspect('stroop','design');
 for(let i=0;i<150;i++){
  const rows=design();
  assert.equal(rows.length,24);
  for(let ink=0;ink<4;ink++){
   for(let type=0;type<3;type++)assert.equal(rows.filter(x=>x.ink===ink&&x.type===type).length,2);
   assert.equal(rows.filter(x=>x.word===ink&&x.type===2).length,2);
  }
  for(const r of rows)assert.ok(r.type===0?r.word===-1:r.type===1?r.word===r.ink:r.word!==r.ink&&r.word>=0);
 }
});
test('Tinta e palavra · mediana sem erros ou tempos extremos e limiar para comparação',()=>{
 const {summarize}=inspect('stroop','summarize');
 const rows=[ [150,450,450,5000,80,5100],[330],[560,600,660,630] ].flatMap((a,type)=>a.map(rt=>({ink:1,choice:1,type,rt})));
 rows.push({ink:0,choice:1,type:0,rt:456});
 const {delta,stats}=summarize(rows);
 assert.equal(stats[0].excluded,2);assert.equal(stats[0].errors,1);
 assert.equal(stats[0].median,450);assert.equal(delta,165);
 rows.pop();rows.pop();assert.equal(summarize(rows).delta,null);
});
test('Travessia · alvos no intervalo de reprodução, faixas separadas e nova visita a cada rodada',()=>{
 const {flight,DURATION}=inspect('atencao','flight,DURATION');
 for(let i=0;i<200;i++){
  const previous=i%3,r=flight(i%2===0,previous);
  assert.notEqual(previous,r.guest);
  assert.ok(r.targets.every(t=>t.light===r.light));
  assert.ok(r.others.every(t=>t.light!==r.light));
  const birds=[...r.targets,...r.others].sort((a,b)=>a.cross-b.cross);
  for(const [n,b] of birds.entries()){
   assert.ok(b.cross>0&&b.cross<DURATION);
   assert.ok(birds.slice(Math.max(0,n-3),n).every(x=>x.y!==b.y));
  }
 }
});
test('Asch · pares equivalentes e votos independentes da escolha particular',()=>{
 const {session}=inspect('asch','session');
 for(let i=0;i<120;i++){
  const list=session(i%2===0);
  assert.equal(list.length,8);
  const set=type=>Array.from(list.filter(t=>t.type===type),t=>t.model).sort();
  assert.equal(set('split').length,3);assert.deepEqual(set('same'),set('split'));
  for(const t of list){
   assert.equal(t.bars[t.key],t.model);
   assert.equal(t.votes.filter(n=>n===t.key).length,{split:1,same:0,correct:5}[t.type]);
  }
 }
});
test('Pavlov · antecipação antes do desfecho e atualização apenas do sinal apresentado',()=>{
 const {trial}=inspect('pavlov','trial');
 const a=trial('bell',true,{bell:0,light:0}),b=trial('bell',false,a.after);
 assert.equal(a.response,0);assert.equal(b.response,40);assert.equal(b.after.bell,24);
 assert.equal(trial('light',true,b.after).after.bell,24);
 assert.equal(trial(null,true,b.after).after.bell,24);
});
test('Pombo mecânico · o tempo por si só não produz a consequência',()=>{
 const {response}=inspect('skinner','response');
 const marks=[],rule={id:2,wait:2000};
 assert.equal(response(rule,marks,1,1999),false);assert.equal(response(rule,marks,2,2000),true);
 assert.equal(response(rule,marks,3,3999),false);assert.equal(response(rule,marks,4,4600),true);
 const count=[],ratio={id:1,steps:[3,2,6,1]};
 for(let i=1;i<33;i++)response(ratio,count,i,i*220);
 assert.deepEqual(count.map(m=>m.count),[3,5,11,12]);
});
test('Conservação · a largura altera a altura e a inclinação respeita o volume',()=>{
 const s=source('piaget');
 const fragment=s.slice(s.indexOf('const scale = 20'),s.indexOf('function water('));
 const {height,retained,tip,cupHeight}=vm.runInNewContext('const pi=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),times=(n,f)=>Array.from({length:n},f);'+fragment+';({height,retained,tip,cupHeight})');
 for(const d of [5,6,7,8])for(const v of [55,130,200]){
  const theta=tip(d,v);
  assert.ok(Math.abs(retained(d*10,cupHeight(d),Math.tan(theta),0)-v)<.01);
  assert.ok(Math.abs(height(v,d)-height(v,2*d)*4)<.001);
 }
});
test('Milgram · grupos de referência próprios das três comparações históricas',()=>{
 const {pairs}=inspect('milgram','pairs');
 assert.deepEqual(JSON.parse(JSON.stringify(pairs.map(x=>x.counts))),[[25,16],[26,9],[26,4]]);
});
