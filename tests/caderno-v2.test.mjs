// Testes incrementais do Caderno: não dependem de login ou serviços externos.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const script=read('caderno.js'),style=read('caderno.css'),html=read('caderno.html'),nav=read('site-version.js');
const fn=(start,end)=>{
 const a=script.indexOf(start),b=script.indexOf(end,a+start.length);
 assert.ok(a>=0&&b>a,'função extraível: '+start);
 const body=script.slice(a,b).trim();
 const last=body.lastIndexOf('}');
 assert.ok(last>0,'fechamento de função: '+start);
 return body.slice(0,last+1);
};
test('Caderno exige conta registrada e não expõe credenciais de serviço no browser',()=>{
 assert.match(script,/if\(user\?\.id&&user\.is_anonymous!==true\)userId=String\(user\.id\)/);
 assert.match(script,/const STORE=SEMESTER==='2026\/2'\?'uentzoul:caderno:alpha2:'/);
 assert.match(script,/const LEGACY_STORE='uentzoul:caderno:alpha1:'/);
 assert.match(script,/functions\.invoke\('caderno-revisao'/);
 assert.doesNotMatch(script,/\bservice[_-]?role\b/i);
 assert.match(html,/robots" content="noindex, nofollow"/);
 assert.match(nav,/const loggedIn=\(\)=>!!account\(\)/);
 assert.match(nav,/navCadernoPreview/);
});
test('Texto é editado diretamente no caderno sem caixa de envio flutuante',()=>{
 assert.match(script,/class="nb-inline-edit /);
 assert.doesNotMatch(script,/Escrevendo na linha/);
 assert.doesNotMatch(script,/Digite rapidamente suas anotações/);
 assert.match(script,/const W=780,H=1240,L=34,START=28,ROWS=30,FIRST_LINE=3/);
 assert.match(script,/line<FIRST_LINE/);
 assert.match(script,/const line=editing\.line,top=START\+line\*L-3,fsize=26/);
 assert.match(script,/if\(event\.isComposing\)return;/);
 assert.match(script,/plain=!event\.ctrlKey&&!event\.metaKey&&!event\.altKey/);
 assert.match(script,/if\(event\.key==='Enter'&&!event\.shiftKey&&plain\)/);
 assert.match(style,/\.nb-inline-edit\{/);
});
test('Enter preserva zoom e só acompanha a linha fora da visualização',()=>{
 const source=fn('function focusLine(line){','const FORMAT_MENUS=');
 const view={scrollTop:170,scrollLeft:65,getBoundingClientRect:()=>({top:100,bottom:600,left:0,right:800,width:800,height:500})};
 let top=270;
 const sheet={getBoundingClientRect:()=>({top,left:65})};
 const focus=vm.runInNewContext('('+source+')',{sheet,view,START:28,L:34,data:{zoom:.7},Math});
 focus(5);
 assert.equal(view.scrollTop,170,'Enter não recentraliza uma linha visível');
 assert.equal(view.scrollLeft,65,'Enter não desloca a folha horizontalmente');
 top=400;focus(22);
 assert.ok(view.scrollTop>170,'acompanha linha que ficaria fora da tela');
 assert.doesNotMatch(source,/setZoom\(/,'Enter não força zoom');
});

test('Enter insere pauta entre textos, empurra notas e conserva excedente na folha seguinte',()=>{
 const source=fn('function insertBlankPauta(line,alreadyCheckpointed=false){','function removeBlankPauta(line,alreadyCheckpointed=false){');
 const data={page:0,pages:[
  {notes:[{id:'a',line:5,span:1,text:'Antes'},{id:'b',line:6,span:1,text:'Depois'},{id:'c',line:29,span:1,text:'Fim'}]},
  {notes:[{id:'d',line:3,span:2,text:'Próxima folha'}]}
 ]};
 let checkpoints=0,rendered=0;
 const context={data,FIRST_LINE:3,ROWS:30,pendingPage:{notes:[]},
  emptyPage:()=>({notes:[],date:'',strokes:[],stickies:[]}),
  checkpoint:()=>checkpoints++,status:()=>{},materializePage:()=>{},
  renderNotes:()=>rendered++,renderBookSpread:()=>{},renderPageRail:()=>{},
  save:()=>{},Math};
 const insert=vm.runInNewContext('('+source+')',context);
 assert.equal(insert(6),true);
 assert.equal(data.pages[0].notes.find(n=>n.id==='a').line,5);
 assert.equal(data.pages[0].notes.find(n=>n.id==='b').line,7,'texto abaixo do Enter desce uma pauta');
 assert.equal(data.pages[1].notes.find(n=>n.id==='c').line,3,'última linha passa à folha seguinte');
 assert.equal(data.pages[1].notes.find(n=>n.id==='d').line,4,'conteúdo existente na próxima folha também desce');
 assert.deepEqual([...data.pages[0].notes,...data.pages[1].notes].map(n=>n.id).sort(),['a','b','c','d']);
 assert.equal(checkpoints,1,'inserção inteira gera somente um checkpoint');
 assert.equal(rendered,1);
 // Enter em uma pauta vazia ainda abre espaço para as notas seguintes.
 assert.equal(insert(6),true);
 assert.equal(data.pages[0].notes.find(n=>n.id==='b').line,8);
 assert.equal(checkpoints,2);
});
test('Backspace numa pauta sem texto retorna ao final da anterior sem apagar notas',()=>{
 const source=fn('function previousWritingLine(){','function advanceLine(to){');
 const pageData={notes:[{id:'before',line:5,span:1,text:'Não apagar'}]};
 const input={value:''},visited=[];
 const context={editing:{line:6,id:null},data:{mode:'text',page:0,pages:[pageData]},editEnabled:true,
  $:()=>input,listInfo:()=>null,closeEditor:()=>{},
  beginEdit:line=>visited.push(line),saveEditor:()=>{},page:()=>pageData,
  pendingPage:{notes:[]},emptyPage:()=>({notes:[]}),renderPage:()=>{},renderPageRail:()=>{},save:()=>{},FIRST_LINE:3,ROWS:30,
  removeBlankPauta:()=>false,status:()=>{}};
 const back=vm.runInNewContext('('+source+')',context);
 back();
 assert.equal(visited.at(-1),5);
 assert.equal(pageData.notes.length,1);
 assert.equal(pageData.notes[0].text,'Não apagar');
 assert.match(script,/event\.key==='Backspace'/);
 assert.match(script,/saveEditor\(true,true\)/,'Enter ativa inserção sem sobrepor notas');
});


test('Backspace recolhe pauta vazia no meio da folha, sem perder textos ou formatação',()=>{
 const source=fn('function removeBlankPauta(line,alreadyCheckpointed=false){','function previousWritingLine(){');
 const pageData={notes:[
  {id:'above',line:5,span:1,text:'Texto acima',ink:'red'},
  {id:'below',line:8,span:1,text:'Texto abaixo',ink:'blue',inkRuns:[{start:0,end:11,ink:'blue'}]},
  {id:'end',line:20,span:2,text:'Texto final'}
 ],date:'2026-11-16',strokes:[{id:'r1'}],stickies:[{id:'p1'}]};
 const laterPage={notes:[{id:'next',line:3,span:1,text:'Outra página'}]};
 const data={mode:'text',page:0,pages:[pageData,laterPage]};
 let checkpoints=0,renders=0,saved=0;
 const context={editEnabled:true,data,FIRST_LINE:3,ROWS:30,page:()=>pageData,
  checkpoint:()=>{checkpoints++},renderNotes:()=>{renders++},
  renderBookSpread:()=>{},renderPageRail:()=>{},save:()=>{saved++}};
 const remove=vm.runInNewContext('('+source+')',context);
 const original=JSON.stringify(data);
 assert.equal(remove(6),true);
 assert.equal(pageData.notes.find(n=>n.id==='above').line,5);
 assert.equal(pageData.notes.find(n=>n.id==='below').line,7);
 assert.equal(pageData.notes.find(n=>n.id==='end').line,19);
 assert.equal(pageData.notes.find(n=>n.id==='below').inkRuns[0].ink,'blue');
 assert.equal(pageData.date,'2026-11-16');
 assert.equal(pageData.strokes.length,1);
 assert.equal(pageData.stickies.length,1);
 assert.equal(laterPage.notes[0].line,3,'A folha seguinte não muda');
 assert.equal(checkpoints,1);
 assert.equal(renders,1);
 assert.equal(saved,1);
 // Segunda pauta em branco pode ser eliminada com outro Backspace.
 assert.equal(remove(6),true);
 assert.equal(pageData.notes.find(n=>n.id==='below').line,6);
 assert.equal(checkpoints,2);
 assert.equal(remove(6),false,'Não pode remover pauta ocupada por texto');
 assert.equal(checkpoints,2,'Linha ocupada não gera checkpoint');
 assert.equal(remove(18),false,'Linha ocupada por nota de várias pautas não pode ser excluída');
 assert.equal(JSON.parse(original).pages[0].notes[1].line,8,'Estado anterior fica preservável para Ctrl+Z');
});
test('Backspace na pauta vazia apaga uma linha e posiciona no texto anterior',()=>{
 const collapseSrc=fn('function removeBlankPauta(line,alreadyCheckpointed=false){','function previousWritingLine(){');
 const backSrc=fn('function previousWritingLine(){','function advanceLine(to){');
 const pageData={notes:[{id:'up',line:5,span:1,text:'Acima'},{id:'down',line:7,span:1,text:'Abaixo'}]};
 const input={value:''},visits=[];
 let checkpoints=0;
 const context={editing:{line:6,id:null},data:{mode:'text',page:0,pages:[pageData]},editEnabled:true,
  FIRST_LINE:3,ROWS:30,page:()=>pageData,$:()=>input,listInfo:()=>null,
  closeEditor:()=>{},saveEditor:()=>{},beginEdit:line=>visits.push(line),
  checkpoint:()=>checkpoints++,renderNotes:()=>{},renderBookSpread:()=>{},
  renderPageRail:()=>{},save:()=>{},status:()=>{}};
 context.removeBlankPauta=vm.runInNewContext('('+collapseSrc+')',context);
 const back=vm.runInNewContext('('+backSrc+')',context);
 back();
 assert.equal(pageData.notes[1].line,6,'Texto abaixo ocupa o espaço deletado');
 assert.equal(pageData.notes[0].line,5);
 assert.equal(visits.at(-1),5,'Cursor retorna à linha anterior');
 assert.equal(checkpoints,1);
 // Apagar por completo uma anotação já salva e fechar espaço é um único undo.
 pageData.notes.push({id:'erased',line:6,span:1,text:'Apagado'});
 pageData.notes.find(n=>n.id==='down').line=7;
 context.editing={line:6,id:'erased'};
 context.saveEditor=()=>{checkpoints++;pageData.notes=pageData.notes.filter(n=>n.id!=='erased')};
 back();
 assert.equal(checkpoints,2,'Exclusão + recolhimento compartilham um checkpoint');
 assert.equal(pageData.notes.find(n=>n.id==='down').line,6);
 assert.equal(pageData.notes.some(n=>n.id==='erased'),false);
});

test('Cores por trecho preservam azul e vermelho e persistem como intervalos',()=>{
 const snippet=script.slice(script.indexOf('function inkMapFor('),script.indexOf('function letterMarkup('));
 const colors={black:'#24242e',blue:'#213f72',red:'#bb3d43'};
 const fn=vm.runInNewContext('(()=>{'+snippet+';return {inkMapFor,inkRunsFor,reconcileInkMap,coloredTextMarkup};})()',
  {COLORS:colors,clamp:(v,a,b)=>Math.min(b,Math.max(a,v)),esc:x=>String(x)});
 const before='Texto azul',after='Texto azul e vermelho',start=fn.inkMapFor(before,'blue');
 const result=fn.reconcileInkMap(before,start,after,'red');
 assert.deepEqual(Array.from(result).slice(0,before.length),Array(before.length).fill('blue'));
 assert.deepEqual(Array.from(result).slice(before.length),Array(after.length-before.length).fill('red'));
 const runs=fn.inkRunsFor(after,result,'blue');
 assert.equal(runs.length,2);assert.equal(runs[0].end,before.length);
 assert.equal(runs[1].start,before.length);assert.equal(runs[1].ink,'red');
 assert.deepEqual(Array.from(fn.inkMapFor(after,'blue',runs)),Array.from(result));
 assert.match(fn.coloredTextMarkup(after,result,'blue'),/color:#bb3d43/);
 assert.match(script,/inkRuns:inkRunsFor\(normalized,normalizedInk,initialInk\)/);
 assert.match(script,/function syncInkOverlay\(/);
 assert.match(script,/id="nbEditorColors"/);
 assert.match(style,/#nbEditorColors\.nb-inline-colors\{/);
 assert.match(style,/\.nb-inline-edit\.nb-colorized\{/);
 assert.match(read('caderno-pdf.js'),/const multiInk=/);
});
test('Backspace transforma marcadores de tópicos e numeração em texto comum',()=>{
 const source=fn('function removeListMarker(input,marker){','function toggleList(style){');
 for(const [raw,prefix,kind,want] of [
  ['• Título','• ','bullets','Título'],['3. Conteúdo','3. ','numbered','Conteúdo']]){
  const events=[],input={value:raw,
   setRangeText(text,from,to){this.value=this.value.slice(0,from)+text+this.value.slice(to);},
   dispatchEvent:event=>events.push(event.type),focus:()=>{}};
  const data={listStyle:kind};
  const erase=vm.runInNewContext('('+source+')',{editing:{line:3},data,refreshTools(){},
   Event:class Event{constructor(type){this.type=type}}});
  erase(input,{prefix,indent:''});
  assert.equal(input.value,want);assert.equal(data.listStyle,'none');
  assert.deepEqual(events,['input']);
 }
 assert.match(script,/const oldMarker=listInfo\(editing\.draft\),newMarker=listInfo\(t\.value\)/);
 assert.match(script,/removeListMarker\(input,marker\);return;/);
});

test('Enter registra e corrige texto e move para a próxima linha; vazio apenas move',()=>{
 const src=fn('function saveEditor(advance=true,insertLine=false){','function renderStickies(){');
 let calls={checkpoints:0,correct:[],advanced:[],saved:0},value='  Psicologia e uma ciencia  ';
 const mockPage={notes:[]},context={
  editing:{id:null,line:3},data:{font:'print',size:1,ink:'blue'},
  $:()=>({value}),checkpoint(){calls.checkpoints++},page:()=>mockPage,
  id:()=>String(calls.checkpoints),occupiedSpan:()=>2,makeRoom(){},
  materializePage(){},closeEditor(){},renderNotes(){},renderPageRail(){},
  save(){calls.saved++},status(){},fallbackBasic(text){return text},listInfo(){return null},normalizeNoteText(text){return text},correctNote(id,text){calls.correct.push({id,text})},
  advanceLine(i){calls.advanced.push(i)},
  reconcileInkMap:(before,colors,after,ink)=>Array(after.length).fill(ink),
  inkRunsFor:(text,colors,ink)=>[{start:0,end:text.length,ink}]
 };
 const saveEditor=vm.runInNewContext('('+src+')',context);
 saveEditor(true);
 assert.equal(mockPage.notes.length,1);
 assert.equal(mockPage.notes[0].text,'  Psicologia e uma ciencia','recuos digitados são mantidos');
 assert.equal(calls.correct.length,1);
 assert.equal(calls.advanced[0],4);
 assert.equal(calls.saved,1);
 value='   ';context.editing={id:null,line:7};
 saveEditor(true);
 assert.equal(mockPage.notes.length,1,'Enter vazio não cria nota');
 assert.equal(calls.correct.length,1,'Enter vazio não invoca IA');
 assert.equal(calls.advanced[1],8);
 context.editing={id:null,line:10};value='Teste';saveEditor(false);
 assert.equal(calls.advanced.length,2,'Salvar ao trocar de área não salta linha');
 const erasedId=mockPage.notes[0].id, savedBefore=calls.saved;
 context.editing={id:erasedId,line:3};value='';
 saveEditor(true);
 assert.equal(mockPage.notes.some(n=>n.id===erasedId),false,
  'Backspace em todo o conteúdo deve remover a anotação anterior');
 assert.equal(calls.saved,savedBefore+1,
  'Excluir uma anotação existente deve salvar a exclusão');
 assert.equal(calls.advanced.at(-1),4,
  'Enter após apagar tudo deve avançar para a próxima linha');
 assert.match(script,/root\.addEventListener\('focusout',event=>/);
 assert.match(script,/if\(editing===session&&\$\('nbEditorText'\)===input/);
 assert.match(script,/if\(!typed\.trim\(\)&&editing\.id\)\{/);

});
test('Páginas vazias finais não são salvas, mas o lado esquerdo vazio é preservado quando há escrita à direita',()=>{
 const def=script.match(/const hasPageContent=p=>([^\n]+);/);
 assert.ok(def);
 const hasPageContent=vm.runInNewContext('(p=>'+def[1]+')');
 assert.equal(!!hasPageContent({title:'',notes:[],strokes:[],stickies:[]}),false);
 assert.equal(!!hasPageContent({title:'Título',date:'2026-11-15',notes:[],strokes:[],stickies:[]}),true,'data escrita deve ser preservada');
 assert.equal(!!hasPageContent({notes:[{text:'Texto'}],strokes:[],stickies:[]}),true);
 assert.equal(!!hasPageContent({notes:[],strokes:[{points:[{x:1,y:1}]}],stickies:[]}),true);
 assert.equal(!!hasPageContent({notes:[],strokes:[],stickies:[{text:'Observação'}]}),true);
 assert.match(script,/target>data\.pages\.length/);
 assert.match(script,/while\(data\.pages\.length<data\.page\)data\.pages\.push\(emptyPage\(\)\)/);
 assert.match(script,/while\(cleaned\.length&&!hasPageContent\(cleaned\[cleaned\.length-1\]\)\)cleaned\.pop\(\)/);
 assert.match(script,/const cleaned=\(book\.pages\|\|\[\]\)\.slice\(\)/);
 assert.match(script,/Nova página ·/);
});
test('Galeria exibe 15 folhas em cinco colunas e transição respeita movimento reduzido',()=>{
 assert.match(script,/const cards=data\.pages\.slice\(from,from\+limit\)/);
 assert.match(script,/galleryOffset\*limit/);
 assert.match(script,/limit=15/);
 assert.match(style,/grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
 assert.match(style,/::view-transition-group\(nb-shared-sheet\)/);
 assert.match(style,/@media\(prefers-reduced-motion:reduce\)/);
 assert.match(script,/document\.startViewTransition/);
});
test('Post-its têm paleta e seleção, Ctrl+Z, Delete e menu contextual de acordo com tipo',()=>{
 for(const marker of ['nbStickyPalette','data-nb-tone','nbToolCursor','nb-context-menu','data-nb-context','deleteSelected','selectItem'])
  assert.ok(script.includes(marker),marker);
 assert.match(script,/event\.code==='KeyZ'/);
 assert.match(script,/event\.key==='Delete'/);
 assert.match(script,/selected\.type==='note'/);
 assert.match(script,/selected\.type==='stroke'/);
 assert.match(script,/selected\.type==='sticky'/);
 assert.match(script,/\['warp','⌁ Moldar desenho'\]/);
 assert.match(script,/\[\['fix','✧ Corrigir traço'\]\]/);
});
test('Trabalhos mantém Em breve, mas o Caderno público não tem marcador',()=>{
 assert.match(nav,/document\.querySelectorAll\('#nav \.nav-upcoming'\)\.forEach\(item=>/);
 assert.match(nav,/item\.querySelector\('\.nav-upcoming-tip'\)\?\.remove\(\)/);
 assert.match(nav,/badge\.className='nb-preview-label'/);
 assert.match(nav,/#navUpcomingFloatingTip\{display:none!important\}/);
});


test('Borracha remove trechos sem apagar os demais fragmentos e aceita traço inteiro',()=>{
 const start=script.indexOf('function pointSegmentDistance('),end=script.indexOf('function startMoveDrag(',start);
 assert.ok(start>=0&&end>start);
 const code=script.slice(start,end);
 const {pointNearStroke,cutStrokeAt}=vm.runInNewContext(
  '(()=>{'+code+';return {pointNearStroke,cutStrokeAt};})()',
  {clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
   id:(()=>{let n=1;return()=>String(n++);})()}
 );
 const stroke={id:'original',points:[{x:0,y:40},{x:120,y:40}],width:2.6,ink:'blue',corrected:true};
 assert.equal(pointNearStroke({x:61,y:40},stroke,10),true);
 assert.equal(pointNearStroke({x:61,y:90},stroke,10),false);
 const chunks=cutStrokeAt(stroke,{x:60,y:40},10);
 assert.equal(chunks.length,2);
 assert.ok(chunks[0].points.at(-1).x<60);
 assert.ok(chunks[1].points[0].x>60);
 assert.equal(chunks[0].corrected,false,'cortes não devem continuar sendo formas geométricas perfeitas');
 assert.match(script,/data\.eraserMode==='whole'/);
 assert.match(script,/checkpoint\(\);eraseDrag=/);
 assert.match(script,/case 'undo':undo\(\)/);
});
test('Selecionar move desenhos com coordenadas e texto entre linhas, mantendo Ctrl+Z',()=>{
 for(const part of ['startMoveDrag(','updateMoveDrag(','finishMoveDrag(','originLine','originX','originY',
  "drag.type==='note'","drag.type==='stroke'","drag.type==='sticky'"])
  assert.ok(script.includes(part),'seleção movível: '+part);
 assert.match(script,/Math\.round\(\(\(drag\.last\|\|drag\.start\)\.y-drag\.start\.y\)\/L\)/);
 assert.match(script,/item\.line=chosen/);
 assert.match(script,/page\(\)\.notes\.some\(n=>n\.id!==item\.id/);
 assert.match(script,/item\.points=drag\.originalPoints\.map/);
 assert.match(script,/if\(!drag\.moved\)\{checkpoint\(\)/);
 assert.match(style,/\.nb-sheet\[data-mode="select"\] \.nb-sticky\{touch-action:none/);
});
test('Exportar PDF usa canvas local, gera páginas A4, e não expõe dados fora do navegador',async()=>{
 const pdf=read('caderno-pdf.js');
 assert.match(html,/src="caderno-pdf\.js\?v=/);
 assert.match(script,/window\.uentzoulCadernoPDF\?\.exportBook\?\.\(activeBook\(\),status\)/);
 assert.doesNotMatch(script,/case 'export':downloadJSON\(\)/);
 assert.match(pdf,/canvas\.toDataURL\('image\/jpeg'/);
 assert.doesNotMatch(pdf,/\bfetch\(/);
 const start=pdf.indexOf('function assemblePdf(images){'),end=pdf.indexOf('async function exportBook(',start);
 assert.ok(start>=0&&end>start);
 const create=vm.runInNewContext('(()=>{const WIDTH=780,HEIGHT=1240,enc=new TextEncoder();'+
  pdf.slice(start,end)+';return assemblePdf;})()',{Blob,TextEncoder});
 const pdfBlob=create([new Uint8Array([0xff,0xd8,0xff,0xd9])]);
 assert.equal(pdfBlob.type,'application/pdf');
 const bytes=Buffer.from(await pdfBlob.arrayBuffer());
 assert.ok(bytes.subarray(0,8).toString('latin1').startsWith('%PDF-1.4'));
 assert.match(bytes.toString('latin1'),/\/Count 1/);
 assert.match(bytes.toString('latin1'),/xref\n0 6\n/);
 assert.match(bytes.toString('latin1'),/%%EOF/);
});


test('Traços ajustados preservam percurso original e reduzem tremores em curvas fluidas',()=>{
 const start=script.indexOf('function fluidStroke('),end=script.indexOf('function paintStroke(',start);
 assert.ok(start>0&&end>start);
 const factory=vm.runInNewContext('(()=>{const W=780,H=1240;'+script.slice(start,end)+';return fluidStroke})()',
  {clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)});
 const raw=Array.from({length:120},(_,i)=>({x:120+i*3,
  y:380+50*Math.sin(i/14)+(i%2===0?4:-4)}));
 const corrected=factory(raw);
 assert.equal(corrected.kind,'fluid');
 assert.ok(corrected.points.length>raw.length);
 assert.ok(Math.abs(corrected.points[0].x-raw[0].x)<.01);
 assert.ok(Math.abs(corrected.points.at(-1).y-raw.at(-1).y)<.01);
 const roughness=points=>{
  let total=0;
  for(let i=1;i<points.length-1;i++)total+=Math.abs(points[i-1].y-2*points[i].y+points[i+1].y);
  return total/Math.max(1,points.length-2);
 };
 assert.ok(roughness(corrected.points)<roughness(raw)/3,
  'A curva ajustada precisa ser muito menos tremida do que a original');
 assert.ok(Math.max(...corrected.points.map(p=>p.y))-Math.min(...corrected.points.map(p=>p.y))>70,
  'Não pode achatar o desenho em uma reta');
 assert.match(script,/data\.smooth\?smartStroke\(raw\)/);
});
test('Selecionar é padrão, ESC volta ao seletor e papel pode ser arrastado sem selecionar item',()=>{
 assert.match(script,/bookId:SUBJECT_BOOKS\[0\]\.id,page:0,mode:'none'/);
 assert.match(script,/data\.mode='none'; \/\/ Ao abrir, nenhuma ferramenta atua/);
 assert.match(script,/if\(event\.key==='Escape'\)\{/);
 assert.match(script,/selected=null;selectedStroke=-1;act\('none'\)/);
 assert.match(script,/function startPan\(event\)/);
 assert.match(script,/startPan\(event\);\}/);
 assert.match(script,/setPan\(panDrag\.x\+dx,panDrag\.y\+dy\)/,'arraste da folha não depende dos limites da barra de rolagem');
});
test('Oito alças redimensionam cantos e lados com limites para texto, desenho e post-it',()=>{
 const start=script.indexOf('function transformRect('),end=script.indexOf('function updateResize(',start);
 const transform=vm.runInNewContext('(()=>{'+script.slice(start,end)+'return transformRect})()',
  {W:780,H:1240,clamp:(v,a,b)=>Math.max(a,Math.min(b,v))});
 const box={x:100,y:100,w:200,h:100};
 const right=transform(box,'e',60,0);
 assert.equal(right.x,100);assert.equal(right.w,260);assert.equal(right.h,100);
 const bottomRight=transform(box,'se',40,30);
 assert.equal(bottomRight.w,240);assert.equal(bottomRight.h,130);
 const topLeft=transform(box,'nw',-20,-30);
 assert.equal(topLeft.x,80);assert.equal(topLeft.y,70);
 assert.equal(topLeft.w,220);assert.equal(topLeft.h,130);
 assert.match(script,/data-nb-handle/);
 assert.match(script,/resizeDrag&&resizeDrag\.pointerId/);
 assert.match(script,/item\.points=drag\.points\.map/);
});
test('A data sobe, os cadernos têm capas e as folhas têm uma aba lateral própria',()=>{
 assert.match(script,/class="nb-paper-date-group"/);
 assert.match(style,/\.nb-paper-date-group\{\s*top:30px/);
 assert.match(style,/font-size:16px/);
 assert.match(script,/id="nbPageRail"/);
 assert.match(script,/class="nb-rail-tab"/);
 assert.match(style,/\.nb-page-rail\{position:absolute/);
 assert.match(script,/class="nb-book-cover"/);
 assert.match(style,/\.nb-book-cover\[data-cover="5"\]/);
 assert.match(script,/window\.addEventListener\('popstate'/);
 assert.match(style,/html\[data-theme="dark"\] \.nb-sheet\{background-color:#fffdf8/);
});
test('Borracha exibe mira realmente centrada no ponto e remover post-it exige seleção',()=>{
 assert.match(script,/marker\.style\.left=event\.clientX\+'px'/);
 assert.match(script,/marker\.style\.top=event\.clientY\+'px'/);
 assert.match(style,/\.nb-tool-cursor\.nb-eraser-target\{/);
 assert.match(style,/transform:translate\(-50%,-50%\)/);
 assert.match(script,/selected\?\.type==='sticky'&&selected\.id===s\.id/);
 assert.match(style,/\.nb-sticky-head button\[hidden\]\{display:none!important\}/);
});


test('Título da aula desaparece e a data ocupa a segunda linha física',()=>{
 assert.doesNotMatch(script,/id="nbPaperTitle"/);
 assert.match(script,/START=28,ROWS=30,FIRST_LINE=3/);
 assert.match(style,/\.nb-paper-date-group\{[\s\S]*?top:30px/);
 assert.doesNotMatch(style,/\.nb-corner-back\{/,'a seta removida não deve voltar ao caderno');
 assert.doesNotMatch(script,/case 'prev':if\(data\.page===0\)backToBooks\(\)/);
});
test('Correção local protege o usuário mesmo sem resposta da IA',()=>{
 const basic=vm.runInNewContext('('+fn('function fallbackBasic(', 'function preserveTypedEnding(')+')');
 assert.equal(basic('boa tarde rapaziada'),'Boa tarde, rapaziada.');
 assert.equal(basic('oi pessoal'),'Oi pessoal.');
 assert.equal(basic('nao posso'),'Não posso.');
 assert.match(script,/const normalized=normalizeNoteText\(typed\)/);
 assert.match(script,/n\.text=normalizeNoteText\(original\)/);
 assert.match(script,/list\?list\.prefix\+fallbackBasic/);
 assert.match(script,/input\.value\.endsWith\(' '\)/);
});
test('Ao apagar item, zera seleção e controles; não redimensiona outros desenhos',()=>{
 assert.match(script,/selected=null;selectedStroke=-1;resizeDrag=null;moveDrag=null/);
 assert.match(script,/renderStickies\(\);drawCanvas\(\);renderSelectionHandles\(\);save\(\)/);
 assert.match(script,/if\(!inInput&&!event\.repeat&&\(event\.key==='Delete'/);
});
test('Canvas HiDPI mantém tamanho CSS e desenho exatamente sob a ponta do cursor',()=>{
 assert.match(style,/\.nb-drawing\{[^}]*width:780px;height:1240px/);
 assert.match(script,/const r=canvas\.getBoundingClientRect\(\)/);
 assert.match(script,/\(event\.clientX-r\.left\)\*W\/Math\.max\(1,r\.width\)/);
 assert.match(script,/\(event\.clientY-r\.top\)\*H\/Math\.max\(1,r\.height\)/);
 assert.match(script,/ctx\.setTransform\(dpr,0,0,dpr,0,0\)/);
 assert.match(script,/data\.mode==='draw'\|\|data\.mode==='warp'/);
});
test('Moldar diretamente a curva e os pontos intermediários, com botão de mover',()=>{
 assert.match(script,/\['warp','Moldar'\]/);
 assert.match(script,/data-nb-move-handle/);
 assert.doesNotMatch(script,/data-nb-mold-handle/);
 assert.match(script,/const hit=findStrokeNear\(p\)/);
 assert.match(script,/startWarpDrag\(event,hit\.stroke,hit\.index,hit\.anchor\)/);
 assert.match(script,/dist\(q,warpDrag\.center\)/);
 assert.match(script,/if\(existing&&host\.dataset\.selectionKey===key\)/);
 assert.match(script,/drawCanvas\(\);renderSelectionHandles\(\);event\.preventDefault\(\);return;/);
 assert.match(script,/if\(data\.mode!=='warp'&&selected\?\.type==='stroke'/);
 const first=script.indexOf('function closestPointOnStroke('),last=script.indexOf('function findStrokeNear(',first);
 const methods=vm.runInNewContext('(()=>{'+script.slice(first,last)+';return {closestPointOnStroke,denseWarpPoints};})()',
  {clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),dist:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)});
 const line={points:[{x:0,y:40},{x:120,y:40}]},near=methods.closestPointOnStroke({x:63,y:48},line);
 assert.equal(near.point.x,63);
 assert.equal(near.point.y,40);
 assert.equal(near.distance,8);
 assert.ok(methods.denseWarpPoints(line.points).length>20);
});
test('Capas dimensionam palavras inteiras e moldura ocupa altura do viewport',()=>{
 assert.match(script,/function fitCoverTitles\(\)/);
 assert.match(script,/ctx\.measureText\(word\)\.width/);
 assert.match(style,/hyphens:none!important/);
 assert.match(nav,/function fitNotebookHeight\(\)/);
 assert.match(nav,/Math\.max\(380,Math\.floor\(window\.innerHeight-top\)\)/);
 assert.match(nav,/frame\.style\.height=h\+'px'/);
});


test('Miniatura reutiliza letra, geometria, desenho, data e post-it da folha',()=>{
 assert.match(script,/function snapshotSheetMarkup\(p,index,withHover=false\)/);
 assert.match(script,/function snapshotSvg\(p\)/);
 assert.match(script,/snapshotSheetMarkup\(p,i\)/);
 assert.match(script,/snapshotSheetMarkup\(p,index\)/);
 assert.match(script,/noteMarkup\(n,false\)\.replace\(' data-nb-note="/);
 assert.match(script,/snapshotStickyMarkup\)/);
 assert.match(script,/refreshCurrentRailSnapshot\(\)/);
 assert.doesNotMatch(script,/class="nb-rail-text"/);
 assert.doesNotMatch(script,/class="nb-thumb-text"/);
 assert.match(style,/\.nb-snapshot-sheet\{[\s\S]*?transform:scale\(var\(--nb-snapshot-scale/);
 assert.match(style,/aspect-ratio:780 \/ 1240!important/);
});
test('Marca exibida é PsicoTeca e texto corrigido jamais reabre como rascunho',()=>{
 const pdf=read('caderno-pdf.js'),guide=read('README.md');
 assert.match(script,/nb-cover-foot">PSICOTECA/);
 assert.doesNotMatch(script,/>ESTUDOS UENTZOUL</);
 assert.match(pdf,/PsicoTeca\.pdf/);
 assert.match(guide,/# PsicoTeca/);
 assert.match(script,/draft:existing\?\.text\|\|\(data\.listStyle/);
 assert.doesNotMatch(script,/draft:existing\?\.original/);
 assert.match(script,/delete n\.original/);
 assert.match(script,/const \{original,\.\.\.corrected\}=n/);
});


test('Texto preserva passo fixo da pauta na edição, visualização e miniatura',()=>{
 assert.match(script,/--nb-note-row:/);
 assert.match(script,/--nb-note-size:/);
 assert.match(script,/--nb-note-size:/);
 assert.match(style,/\.nb-note \.nb-note-content\{display:block!important;position:static!important/);
 assert.match(style,/line-height:var\(--nb-note-row,34px\)!important/);
 assert.match(script,/function letterMarkup\(text\)/);
 assert.match(script,/String\(text\|\|''\)\)\.replace\(\/\\n\/g/);
 const pdf=read('caderno-pdf.js');
 assert.match(pdf,/const fontSize=26\+\(scale-1\)\*30/);
});
test('Barra compacta recolhe cores, fontes, alinhamento e listas sem perder ferramentas',()=>{
 for(const mode of ['none','text','select','erase','draw','sticky','warp'])
  assert.match(script,new RegExp('class="nb-tool nb-icon-tool" data-nb-action="'+mode+'"'));
 for(const menu of ['colors','fonts','alignment','lists']){
  assert.match(script,new RegExp('data-nb-menu-toggle="'+menu+'"'));
  assert.match(script,new RegExp('data-nb-format-menu="'+menu+'"'));
 }
 assert.match(script,/aria-label="Cores da caneta"/);
 assert.match(script,/id="nbAlignIcon" class="nb-align-bars/);
 assert.match(script,/function showFormatMenu\(/);
 assert.match(script,/function closeFormatMenus\(/);
 assert.match(script,/function applyTextAlign\(/);
 assert.match(script,/if\(editing&&event.target.closest\('\.nb-format-menu'\)\)event.preventDefault\(\)/);
 assert.match(style,/\.nb-format-panel\[hidden\]\{display:none!important\}/);
});

test('Três fontes com duas letras de forma e cursiva conectada',()=>{
 assert.match(script,/data-nb-action="print"[^>]*>Letra de forma 1/);
 assert.match(script,/data-nb-action="cursive"[^>]*>Letra de forma 2/);
 assert.match(script,/data-nb-action="joined"[^>]*>Letra cursiva/);
 assert.match(style,/family=Dancing\+Script/);
 assert.match(style,/\.nb-note\.joined/);
 assert.match(script,/notebookFont=value=>\['print','cursive','joined'\]\.includes\(value\)\?value:NOTEBOOK_DEFAULT_FONT/);
});
test('Esc deixa a folha neutra e voltar na primeira não abre o menu de cadernos',()=>{
 assert.match(script,/data\.mode='none'/);
 assert.match(script,/data-nb-action="none"/);
 assert.match(script,/act\('none'\)/);
 assert.match(script,/if\(inSheet&&\(event\.button===1 \|\|[\s\S]*?data\.mode\)\)/);
 assert.match(script,/case 'prev':if\(data\.page>0\)flip\(-1\)/);
 assert.match(style,/\.nb-sheet\[data-mode="none"\]/);
});
test('Livro aberto com duas folhas, zoom, clique para ativar e animação de virada',()=>{
 assert.match(script,/id="nbCompanionWrap"/);
 assert.match(script,/function activateCompanion\(event\)/);
 assert.match(script,/data\.layout==='book'/);
 assert.match(script,/function renderBookSpread\(\)/);
 assert.match(script,/case 'prev':if\(data\.page>0\)flip\(-1\)/);
 assert.match(script,/renderPage\(\);renderPageRail\(\);save\(\)/);
 assert.match(style,/\.nb-stage\.nb-double\{/);
 assert.match(style,/@keyframes nb-open-book-next/);
 assert.match(script,/id="nbLayout"/);
});
test('Galeria de folhas mantém proporção física vertical, não um quadrado',()=>{
 assert.match(style,/\.nb-gallery-paper\{aspect-ratio:780\/1240!important/);
 assert.match(style,/max-height:none!important/);
 assert.match(script,/snapshotSheetMarkup\(p,index\)/);
});


test('Estante inicial tem exatamente seis capas com matérias e cores distintas',()=>{
 assert.match(script,/const SUBJECT_BOOKS=SEMESTERS\[SEMESTER\]/);
 for(const id of ['materia-familia','materia-avaliacao','materia-tcc',
  'materia-social','materia-metapsicologia','materia-grupos'])assert.match(script,new RegExp(id));
 assert.match(script,/books:initialBooks\(\)/);
 assert.match(script,/id="nbShelf"/);
 assert.match(script,/function renderShelf\(\)/);
 assert.match(script,/data-nb-shelf-book/);
 assert.match(style,/\.nb-shelf-grid\{[^}]*grid-template-columns:repeat\(4/);
 assert.match(style,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(script,/#213f72/);
 assert.doesNotMatch(script,/#2559a4/);
 const pdf=read('caderno-pdf.js');
 assert.match(pdf,/#213f72/);
});
test('Migração guarda cópia de segurança local antes de substituir os antigos cadernos',()=>{
 assert.match(script,/psicomoodle:caderno:backup-antes-das-seis-materias/);
 assert.match(script,/if\(!stored\?\.curriculumSeeded\)/);
 assert.match(script,/localStorage\.setItem\(BACKUP_STORE,JSON\.stringify\(stored\)\)/);
 assert.match(script,/if\(backedUp\)/);
 assert.match(script,/curriculumSeeded:true/);
});
test('Somente leitura exige Editar antes de qualquer alteração',()=>{
 assert.match(script,/id="nbEditToggle"/);
 assert.match(script,/let shelfOpen=true,editEnabled=false/);
 assert.match(script,/function syncNotebookUI\(\)/);
 assert.match(script,/function setEditEnabled\(value\)/);
 assert.match(script,/if\(!editEnabled\|\|data\.mode!=='text'\|\|line<FIRST_LINE\)return/);
 assert.match(script,/if\(!editEnabled\|\|!selected\)return/);
 assert.match(script,/if\(!editEnabled\)return;\s+checkpoint\(\)/);
 assert.match(script,/if\(!editEnabled\)return;\s+const item=/);
 assert.match(script,/if\(shelfOpen\|\|!editEnabled&&!allowedReadOnly\.includes\(action\)\)/);
 assert.match(script,/root\.classList\.toggle\('nb-reading'/);
 assert.match(style,/\.nb-reading #nbTools/);
});
test('Voltar do mouse e navegador retorna à estante e permite voltar ao Meu Espaço',()=>{
 assert.match(script,/function navigateBackInside\(\)/);
 assert.match(script,/function sideBack\(event\)/);
 assert.match(script,/if\(event\.button!==3\)return false/);
 assert.match(script,/window\.addEventListener\('popstate'/);
 assert.match(script,/history\.pushState\(\{psicomoodleCaderno:'book',bookId\}/);
 assert.doesNotMatch(script,/psicomoodleCaderno:'protected'/);
 assert.match(script,/data-nb-action="backToWorkspace"/);
 assert.match(script,/function animateShelfTransition\(kind,change,from,to\)/);
 assert.match(style,/@keyframes nb-book-cover-open/);
 assert.match(style,/prefers-reduced-motion:reduce/);
});


test('Caderno permite computador e tablet, mas bloqueia telefone mesmo autenticado',()=>{
 assert.match(nav,/const loggedIn=\(\)=>!!account\(\)/);
 assert.match(nav,/if\(!loggedIn\(\)\)\{/);
 assert.match(nav,/window\.uentzoulAIAuth\?\.openLogin\?\.\(\)/);
 assert.match(nav,/button\.disabled=unavailable/);
 assert.match(nav,/const phone=isNotebookPhone\(\),locked=contestLocked\(\),unavailable=phone\|\|locked/);
 assert.match(nav,/if\(isNotebookPhone\(\)\)\{if\(renderOnly===true\)return false;return;\}/);
 assert.match(nav,/nb-phone-locked/);
 assert.match(script,/if\(isNotebookPhone\(\)\)\{/);
 assert.match(script,/Caderno indisponível no celular/);
 assert.match(script,/if\(user\?\.id&&user\.is_anonymous!==true\)userId=String\(user\.id\)/);
});

test('Caderno ainda intocado abre em Editar; caderno com conteúdo inicia em leitura',()=>{
 assert.match(script,/editEnabled=studyMode\|\|!activeBook\(\)\.pages\.some\(hasPageContent\)/);
 assert.match(script,/data\.mode=studyMode\?'text':'none'/);
 // O Modo Aula tem sua própria regra. Exercitar os dois caminhos com e sem conteúdo.
 const open=script.slice(script.indexOf('function openShelfBook('),script.indexOf('function persistNow('));
 for(const studyMode of [false,true])for(const used of [false,true]){
  const book={id:'a',pages:used?[{date:'hoje'}]:[]};
  const ctx={studyMode,data:{books:[book]},activeBook:()=>book,hasPageContent:p=>!!p.date,
   switchBook(){},refreshTools(){},syncNotebookUI(){},renderPageRail(){},requestAnimationFrame(){},view:{},shelfOpen:true};
  vm.runInNewContext(open+";openShelfBook('a',null,false)",ctx);
  assert.equal(ctx.editEnabled,studyMode||!used);
  assert.equal(ctx.data.mode,studyMode?'text':'none')
 }
 assert.match(script,/const hasPageContent=p=>!!\(String\(p\?\.date\|\|''\)\.trim\(\)/);
 assert.match(script,/refreshTools\(\);syncNotebookUI\(\)/);
});

test('Altura de letra tem somente uma pauta; notas antigas não são destruídas ao carregar',()=>{
 assert.doesNotMatch(script,/id="nbSize"/,'seletor 1, 2 e 3 linhas removido');
 assert.doesNotMatch(script,/event\.target\.id==='nbSize'/);
 assert.match(script,/data\.size=1; \/\/ O editor permite somente a altura de uma pauta/);
 assert.match(script,/const line=editing\.line,top=START\+line\*L-3,fsize=26/);
 assert.match(script,/const lineHeight=L;/);
 assert.match(script,/size:1,ink:initialInk/);
 assert.match(script,/item\.scaleY=1; \/\/ Arrastar uma alça não amplia/);
 assert.match(script,/const size=clamp\(Number\(n\.size\)\|\|1,1,3\)/,
  'notas antigas com letras maiores podem ser lidas sem alterar os dados salvos');
});

test('No caderno aberto linha vermelha e furos ficam juntos na lombada de cada folha',()=>{
 assert.match(script,/sheet\.classList\.toggle\('nb-left-page',book&&data\.page%2===0\)/);
 assert.match(script,/sheet\.classList\.toggle\('nb-right-page',book&&data\.page%2===1\)/);
 assert.match(style,/\.nb-stage\.nb-double \.nb-sheet\.nb-left-page:before\{left:auto!important;right:85px!important\}/);
 assert.match(style,/\.nb-stage\.nb-double \.nb-sheet\.nb-right-page:before\{right:auto!important;left:85px!important\}/);
 assert.match(style,/\.nb-stage\.nb-double \.nb-sheet\.nb-left-page \.nb-holes\{left:auto!important;right:22px!important\}/);
 assert.match(style,/\.nb-stage\.nb-double \.nb-sheet\.nb-right-page \.nb-holes\{right:auto!important;left:22px!important\}/);
 assert.match(script,/snapshotSheetMarkup\(other,index,true\)/);
 assert.match(script,/event\.button===0&&data\.layout==='book'&&event\.target\.closest\('#nbCompanionWrap'\)/,
  'folha oposta deve permitir arraste também em modo edição');
});


test('A estante segue o semestre do site, separando 7, 6 e 8 matérias e suas anotações',()=>{
 const a=script.indexOf('const SEMESTERS='),b=script.indexOf(';\nfunction selectedSemester()',a);
 assert.ok(a>=0&&b>a,'catálogos por semestre existem');
 const catalogs=vm.runInNewContext('('+script.slice(a+'const SEMESTERS='.length,b)+')',{});
 assert.deepEqual(Object.keys(catalogs),['2026/1','2026/2','2027/1']);
 assert.deepEqual(Object.values(catalogs).map(subjects=>subjects.length),[7,6,8]);
 for(const [semester,books] of Object.entries(catalogs)){
  assert.equal(new Set(books.map(b=>b.id)).size,books.length,semester+' sem IDs repetidos');
  assert.equal(new Set(books.map(b=>b.color)).size,books.length,semester+' com cores diferentes');
 }
 const allIds=Object.values(catalogs).flat().map(b=>b.id);
 assert.equal(new Set(allIds).size,allIds.length,'cadernos não reaproveitam IDs em outros semestres');
 assert.match(script,/const STORE=SEMESTER==='2026\/2'\?'uentzoul:caderno:alpha2:'/);
 assert.match(script,/'psicomoodle:caderno:'\+SEMESTER\+':alpha1:'/);
 assert.match(script,/if\(!stored&&SEMESTER==='2026\/2'\)/);
 assert.match(nav,/window\.uentzoulProfileBridge\?\.semester\?\.\(\)/);
 assert.match(nav,/encodeURIComponent\(selectedSemester\(\)\)/);
 assert.match(nav,/window\.addEventListener\('uentzoul:semester'/);
});

test('Dupla folha tem a mesma ferramenta ativa imediatamente em qualquer lado com zona morta na lombada',()=>{
 assert.match(script,/const W=780,H=1240,L=34,START=28,ROWS=30,FIRST_LINE=3,BINDER_SAFE=58/);
 assert.match(script,/function isInBinderZone\(event\)/);
 assert.match(script,/function beginOpposingLeafGesture\(event\)/);
 assert.match(script,/opposingStrokePointer=event\.pointerId/);
 assert.match(script,/if\(mode==='draw'\)drawPoints=\[pos\]/);
 assert.match(script,/if\(mode==='sticky'\)\{addSticky\(pos\);return true;\}/);
 assert.match(script,/if\(opposingStrokePointer===event\.pointerId\)/);
 assert.doesNotMatch(script,/recipient\.dispatchEvent\(copy\)/,'as ferramentas não dependem de evento artificial');
 assert.match(script,/event\.stopImmediatePropagation\(\)/);
 assert.match(script,/if\(isInBinderZone\(event\)\)\{event\.preventDefault\(\);event\.stopImmediatePropagation\(\);return;\}/);
 assert.match(script,/data\.mode==='none'/);
 assert.match(script,/const x=data\.layout==='book'&&editEnabled/);
 assert.match(script,/nb-binder-zone/);
 assert.match(style,/\.nb-stage\.nb-double \.nb-binder-zone/);
});

test('Caderno já está no HTML da navegação antes da autenticação, sem inserir novo botão visível',()=>{
 const index=read('index.html'),start=index.indexOf('<nav class="menu" id="nav">');
 assert.ok(start>=0);
 const workspace=index.indexOf('data-page="workspace"',start),notebook=index.indexOf('id="navCadernoPreview"',start),
  calendar=index.indexOf('data-page="calendar"',start),library=index.indexOf('id="navBookLibraryAdmin"',start);
 assert.ok(calendar<workspace&&workspace<library&&library<notebook,'Meu Espaço acima de Biblioteca; atalho legado do Caderno preservado');
 assert.equal((index.match(/id="navCadernoPreview"/g)||[]).length,1);
 assert.match(index,/id="navCadernoPreview" hidden aria-hidden="true" tabindex="-1" style="display:none!important"/);
 assert.match(nav,/button\.hidden=true/);
 assert.match(nav,/button\.style\.setProperty\('display','none','important'\)/);
 assert.doesNotMatch(index,/id="navCadernoPreview"\s+disabled/);
 assert.doesNotMatch(index,/<span class="nav-label">Caderno<\/span><span class="nb-preview-label">Em breve<\/span>/);
 assert.match(nav,/button\.dataset\.nbBound!=='true'/);
 assert.match(nav,/const loggedIn=\(\)=>!!account\(\)/);
});


test('Data isolada e destaque de escrita acompanham a folha física',()=>{
 // A data guarda apenas dia/mês/ano. Nenhum texto decorativo aparece junto dela.
 assert.match(script,/id="nbPaperDate" class="nb-paper-date" type="date" aria-label="Data da aula"/);
 assert.doesNotMatch(script,/<label class="nb-paper-date-label"/);
 assert.match(script,/id="nbPaperDateRead"/);
 assert.match(style,/\.nb-paper-date-group\{[\s\S]*?border:0!important;border-bottom:0!important/);
 assert.match(style,/\.nb-reading \.nb-paper-date-read:not\(\[hidden\]\)\{/);
 assert.match(style,/\.nb-snapshot-sheet \.nb-snapshot-date\{/);
 // Somente a folha oposta recebe um indicador próprio; não altera miniaturas comuns.
 assert.match(script,/snapshotSheetMarkup\(other,index,true\)/);
 assert.match(script,/withHover\?'<span class="nb-line-hover" id="nbCompanionLineHover"/);
 assert.match(script,/const onCompanion=data\.layout==='book'&&!!event\.target\.closest\('#nbCompanionWrap'\)/);
 assert.match(script,/const rect=\(onCompanion\?companion:sheet\)\.getBoundingClientRect\(\)/);
 assert.match(script,/const el=onCompanion\?companionHover:liveHover/);
 assert.match(style,/\.nb-companion-wrap \.nb-snapshot-sheet \.nb-line-hover\{/);
});

test('Tutorial guiado inicia na estante, percorre ferramentas e pode ser fechado',()=>{
 const tutorial=read('caderno-tutorial.js');
 assert.match(script,/data-nb-tour-start/);
 assert.match(tutorial,/steps=\[/);
 assert.match(tutorial,/if\(active&&event\.key==='Escape'\)/);
 assert.match(tutorial,/data-nb-tour-exit/);
 assert.match(tutorial,/data-nb-action="backToBooks"/);
 assert.match(html,/caderno-tutorial\.js/);
});

test('Revisão gramatical aceita texto antigo, botão manual e aplica IA sem perder formatação',async()=>{
 const start=script.indexOf('async function grammarError('),end=script.indexOf('function saveEditor(',start);
 assert.ok(start>=0&&end>start,'Implementação completa do corretor está disponível');
 const source=fn('function preserveTypedEnding(', 'function restoreTextTabs(')+'\n'+script.slice(start,end);
 const note={id:'note1',text:'psicologia e importante.',font:'cursive',ink:'blue',
  line:3,size:1,reviewed:false};
 const pageData={notes:[note]},calls={saved:0,shown:0,corrected:0};
 const context={
  data:{books:[{pages:[pageData]}]},grammarInFlight:new Set(),editing:null,
  GRAMMAR_REVIEW_VERSION:'20261116-grammar-v2',userId:'qa-user',
  page:()=>pageData,renderNotes:()=>calls.shown++,save:()=>calls.saved++,
  status:()=>{},occupiedSpan:()=>1,makeRoom:()=>{},
  listInfo:()=>null,fallbackBasic:t=>t,restoreTextTabs:(_,t)=>t,
  normalizeNoteText:t=>t,
  window:{parent:{uentzoulAIAuth:{
   user:()=>({id:'qa-user',is_anonymous:false}),
   client:()=>({functions:{invoke:async(_name,args)=>{
    assert.equal(args.body.text,'psicologia e importante.');
    calls.corrected++;
    return {data:{text:'Psicologia é importante.',reviewed:true},error:null};
   }}})
  }}}
 };
 const exec=vm.runInNewContext('(()=>{'+source+';return correctNote;})()',context);
 const result=await exec(note.id,note.text);
 assert.equal(result.ok,true);
 assert.equal(note.text,'Psicologia é importante.');
 assert.equal(note.grammarBefore,'psicologia e importante.');
 assert.equal(note.grammarReviewVersion,'20261116-grammar-v2');
 assert.equal(note.font,'cursive');assert.equal(note.ink,'blue');
 assert.equal(note.line,3);
 assert.equal(note.pending,false);
 assert.equal(calls.corrected,1);
 assert.ok(calls.saved>=1);
});
test('Erro de limite de revisões mantém o texto antigo e permite tentar novamente',async()=>{
 const start=script.indexOf('async function grammarError('),end=script.indexOf('function saveEditor(',start);
 const source=script.slice(start,end);
 const note={id:'old2',text:'texto sem revisao.',reviewed:false,original:'texto sem revisao.'};
 const pageData={notes:[note]};let lastStatus='';
 const context={
  data:{books:[{pages:[pageData]}]},grammarInFlight:new Set(),editing:null,
  GRAMMAR_REVIEW_VERSION:'20261116-grammar-v2',userId:'qa-user',
  page:()=>pageData,renderNotes:()=>{},save:()=>{},
  status:message=>lastStatus=message,occupiedSpan:()=>1,makeRoom:()=>{},
  listInfo:()=>null,fallbackBasic:t=>t,restoreTextTabs:(_,t)=>t,
  normalizeNoteText:t=>t,
  window:{parent:{uentzoulAIAuth:{
   user:()=>({id:'qa-user',is_anonymous:false}),
   client:()=>({functions:{invoke:async()=>({
    data:null,error:{message:'Edge Function returned a non-2xx status code',
     context:{status:429,json:async()=>({error:'Limite diário de revisões do caderno atingido.'})}}
   })}})
  }}}
 };
 const exec=vm.runInNewContext('(()=>{'+source+';return correctNote;})()',context);
 const result=await exec(note.id,note.text);
 assert.equal(result.ok,false);
 assert.equal(result.temporary,true);
 assert.match(result.reason,/Limite diário/);
 assert.match(lastStatus,/Limite diário/);
 assert.equal(note.text,'texto sem revisao.');
 assert.equal(note.reviewed,false);
 assert.equal(note.pending,false);
 assert.equal(note.grammarReviewVersion,undefined);
 assert.equal(note.original,undefined);
});
test('Correção retroativa só começa após sincronização e mantém backup próprio',()=>{
 assert.match(script,/setTimeout\(\(\)=>\{if\(cloudReady&&!grammarPaused\)void reviewHistoricalNotes\(\);\},700\)/);
 assert.match(script,/GRAMMAR_BACKUP_KEY/);
 assert.match(script,/backupGrammarTexts\(\)/);
 assert.match(script,/grammarReviewVersion!==GRAMMAR_REVIEW_VERSION/);
 assert.match(script,/grammarAttempted\.add\(item\.id\)/);
 assert.match(script,/grammarPaused=true/);
 assert.match(script,/data-nb-grammar-retry/);
});

test('Notas editadas depois da revisão voltam à fila sem perder o texto',()=>{
 assert.match(script,/delete n\.grammarReviewVersion/);
 assert.match(script,/delete note\.grammarReviewVersion/);
 assert.match(script,/delete target\.grammarReviewVersion/);
 assert.match(script,/grammarReviewVersion!==GRAMMAR_REVIEW_VERSION/);
});

test('Histórico do caderno tem uma única entrada por abertura e Voltar não encerra apenas a edição',()=>{
 const open=script.slice(script.indexOf('function openShelfBook('),script.indexOf('function persistNow('));
 assert.match(open,/switchBook\(bookId,true\)/);
 assert.equal((open.match(/history\.pushState/g)||[]).length,1);
 assert.doesNotMatch(script,/history\.pushState\(\{uentzoulNotebook:/);
 const back=script.slice(script.indexOf('function navigateBackInside()'),script.indexOf('// Uma entrada real por livro aberto'));
 assert.match(back,/backToBooks\(\)/);
 assert.doesNotMatch(back,/setEditEnabled|goRailPage|flip\(-1\)/);
 const exit=script.slice(script.indexOf('function backToBooks()'),script.indexOf('function navigateBackInside()'));
 assert.match(exit,/persistNow\(\)/);
});

test('Letra de forma 2 é padrão e somente uma escolha manual altera a preferência',()=>{
 assert.match(script,/const NOTEBOOK_DEFAULT_FONT='cursive'/);
 assert.match(script,/font:NOTEBOOK_DEFAULT_FONT,fontPreference:NOTEBOOK_DEFAULT_FONT/);
 assert.match(script,/data.fontPreference=notebookFont\(stored.fontPreference\)/);
 assert.match(script,/data.fontPreference=action;data.font=action/);
 assert.match(script,/data.font=notebookFont\(existing.font\)/);
 assert.match(script,/else \{data.font=notebookFont\(data.fontPreference\);editing.inkMap/);
 assert.match(script,/function closeEditor\(\)\{editing=null;previewText='';data.font=notebookFont\(data.fontPreference\)/);
 const helper=script.slice(script.indexOf("const NOTEBOOK_DEFAULT_FONT="),script.indexOf("const defaults="));
 const get=new Function(helper+';return notebookFont')();
 assert.equal(get(undefined),'cursive');assert.equal(get('invalid'),'cursive');
 assert.equal(get('print'),'print');assert.equal(get('joined'),'joined');
});

test('Personalização de cadernos exige conta e preserva as páginas e cores salvas',()=>{
 assert.ok(script.includes('color:bookColor(b)'));
 assert.ok(script.includes('return !!notebookClient()&&cloudReady'));
 assert.ok(script.includes('data-nb-create-book'));
 assert.ok(script.includes('data-nb-edit-book'));
 assert.ok(script.includes('current.name=cleanName.slice(0,70);current.color=cleanColor'));
 assert.ok(script.includes('data.books.push(created)'));
 assert.ok(script.includes('data.curriculumSeeded=true'));
 assert.ok(html.includes('caderno.css?v=20261203-personalizar-estante-v1'));
 assert.match(nav,/caderno\.html\?v=[a-z0-9-]+&semester=/);
});
