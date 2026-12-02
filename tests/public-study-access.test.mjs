import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Visitante pode consultar estudo dirigido embutido sem login',()=>{
 const w={addEventListener(){},uentzoulAIAuth:{user:()=>null,client:()=>null},PSICO_GUIDES:{avaliacao:[{id:'avaliacao-p3-teste',status:'original',title:'P3 roteiro',questions:[{n:1,question:'Enunciado de teste',explanation:'Resposta de teste'}]}]}};
 vm.runInNewContext(read('estudos-dirigidos.js'),{window:w,document:{addEventListener(){},querySelectorAll:()=>[]},setInterval(){},setTimeout(){},console});
 const html=w.renderStudyGuide('avaliacao');
 assert.match(html,/Enunciado de teste/);
 assert.match(html,/Resposta de teste/);
 assert.doesNotMatch(html,/data-complete|Entre na sua conta/);
});
test('Materiais exigem vínculo acadêmico; revisões autorais continuam abertas e audiobooks fechados',()=>{
 assert.ok(read('library-manager.js').includes('PSICO_ACADEMIC_ACCESS?.verified?.()'));
 assert.ok(read('index.html').includes("client.rpc('psico_has_pucrs_access')"));
 assert.ok(read('index.html').includes('restrictedAcademicPage()&&!window.PSICO_ACADEMIC_ACCESS.verified()'));
 assert.doesNotMatch(read('revisao-ferias.js'),/if\(!user\)\{fileFeedback\('Entre na sua conta/);
 assert.match(read('index.html'),/if\(page==='audiobooks'\)return/);
 assert.match(read('index.html'),/if\(!onlineUser\)return '<section class="dm-login-panel"/);
});

test('Resposta direta aparece sem rótulo redundante e explicação extra fica recolhida',()=>{
 const w={addEventListener(){},uentzoulAIAuth:{user:()=>null,client:()=>null},PSICO_GUIDES:{avaliacao:[{id:'official-2026-2-avaliacao-p3',status:'original',title:'P3 roteiro',questions:[{n:1,question:'Enunciado de teste',explanation:'Resposta-modelo (não gabarito docente): Texto completo.'}]}]}};
 vm.runInNewContext(read('estudos-dirigidos.js'),{window:w,document:{addEventListener(){},querySelectorAll:()=>[]},setInterval(){},setTimeout(){},console});
 const html=w.renderStudyGuide('avaliacao');
 assert.match(html,/sd-direct-answer"><p>Comece pelos pontos positivos/);
 assert.match(html,/<details class="sd-more"><summary>Ver explicação completa/);
 assert.match(html,/Texto completo/);
 assert.doesNotMatch(html,/Resposta-modelo/);
});

test('A abertura padrão do roteiro não impede atualizar dados do professor',()=>{
 const src=read('estudos-dirigidos.js');
 assert.ok(src.includes("querySelector('.sd-answer-toggle[open],input:focus,textarea:focus')"));
});
