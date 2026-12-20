import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../conceitos-cena.js',import.meta.url),'utf8');
const env={document:{addEventListener(){}}};
vm.runInNewContext(source.replace("document.addEventListener('click',event=>{","globalThis.reader={books,read:(b,i)=>{book=b;pages=b.pages;return [stage(i),caption(i,pages[i][1]),speech(i),right(i)]}};document.addEventListener('click',event=>{"),env);
const {books,read}=env.reader;
assert.equal(books.length,18);
for(const b of books)test(b.key+' · '+b.title,()=>{
 assert.ok(b.pages[0][2].length>=90);
 for(const [i,row] of b.pages.entries()){
  const [svg,label,spoken,right]=read(b,i);
  assert.ok(row[2]&&label&&svg.includes('<svg '));
  assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
  if(spoken&&svg.includes('class="speaker'))assert.ok(svg.includes('data-person="'+(right?1:0)+'"'),i+' · '+label);
  if(b.id===9&&i===4)assert.equal(label,'Iara · no papel de Dora');
 }
});

const frame=(story,page)=>read(books[story],page)[0];
const cast=(story,page)=>Array.from(frame(story,page).matchAll(
 /data-person="(\d+)" data-character="([^"]+)" data-age="([^"]+)" data-outfit="([^"]+)"/g
),([,slot,name,age,outfit])=>({slot,name,age,outfit}));

test('Lia aos 11 e aos 23 anos pode aparecer no mesmo quadro, com a mãe e a analista distintas',()=>{
 const split=cast(0,20);
 assert.deepEqual(split.map(p=>[p.name,p.age]),[['lia','child'],['lia','adult']]);
 for(const i of [8,9,11,12,21])assert.deepEqual(cast(0,i).map(p=>p.name),['lia','mae-lia']);
 for(const i of [0,1,3,14,17,23]){
  const actors=cast(0,i);
  assert.equal(actors.find(p=>p.name==='lia').age,'adult');
  assert.equal(actors.find(p=>p.slot==='1').name,'helena');
 }
});

test('as crianças conservam o figurino e usam articulações infantis em todos os planos',()=>{
 const cases=[
  [0,'lia','stripes',[8,9,11,12,20,21]],
  [7,'lara','hood',[0,1,2,4,5,6,7,8,9,10,11,12]],
  [8,'luisa','overall',[1,2,3,5,6,7,8,9,10]],
  [13,'filha-bete','sport',[0]],
  [17,'filha-sara','school',[0,3,8,9]]
 ];
 for(const [story,name,outfit,panels] of cases){
  for(const i of panels){
   const children=cast(story,i).filter(p=>p.age==='child');
   assert.deepEqual(children.map(p=>[p.name,p.outfit]),[[name,outfit]]);
   // Compare os pontos de articulação locais, antes do zoom da câmera.
   const art=frame(story,i).split('data-age="child"')[1].split('data-person=')[0];
   assert.match(art,/data-head=""><g transform="translate\(0 -181\)/);
   assert.doesNotMatch(art,/translate\(0 -254\)/);
  }
 }
});

test('parentesco, profissão e troca de papéis não confundem idades ou identidades',()=>{
 assert.deepEqual(cast(1,2).map(p=>[p.name,p.age]),[['bia','adult'],['irene','senior']]);
 assert.equal(cast(6,7).find(p=>p.name==='pai-celia').age,'senior');
 assert.deepEqual(cast(8,8).map(p=>[p.name,p.age]),[['luisa','child'],['marta','adult'],['carol','adult']]);
 assert.deepEqual(cast(9,3).map(p=>p.name),['dora','iara']);
 assert.deepEqual(cast(9,8).map(p=>p.name),['iara','dora']);
 for(const story of [15,16,17]){
  const pair=cast(story,1);
  assert.equal(pair.find(p=>p.slot==='1').outfit,'jacket');
  assert.notEqual(pair.find(p=>p.slot==='0').outfit,'jacket');
 }
});
