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
