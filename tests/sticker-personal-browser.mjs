import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import path from 'node:path';
import {readFile} from 'node:fs/promises';
const root=path.resolve(import.meta.dirname,'..'),browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{
 const html=await readFile(path.join(root,'index.html'),'utf8');
 const trigger=html.match(/<button [^>]*data-pm-sticker-add[^>]*>.*?<\/button>/)?.[0];
 assert.ok(trigger,'Botão do painel de figurinhas ausente');
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(6000);
  await page.setContent('<!doctype html><html lang="pt-BR"><head></head><body><main class="dm-shell"><form><section id="pmStickerPanel"><header class="pm-sticker-head">'+trigger+'</header></section></form></main></body></html>');
  await page.addStyleTag({path:path.join(root,'chat-sticker-personal.css')});
  await page.evaluate(()=>{
   const user={id:'11111111-1111-4111-8111-111111111111',is_anonymous:false};
   const client={
    from(){return {select(){return this},eq(){return this},order(){return this},limit(){return Promise.resolve({data:[],error:null})}}},
    functions:{invoke:async(name,opts)=>{
     window.lastPack={name,body:opts.body};
     return {data:{id:'22222222-2222-4222-8222-222222222222',title:'Pacote de Teste',count:2,total:2},error:null};
    }}
   };
   window.uentzoulAIAuth={user:()=>user,client:()=>client};
   window.uentzoulStickerPacks={refresh:()=>{window.__refreshed=(window.__refreshed||0)+1}};
  });
  await page.addScriptTag({path:path.join(root,'chat-sticker-personal.js')});
  await page.getByRole('button',{name:'Adicionar pacote de figurinhas'}).click();
  const dialog=page.getByRole('dialog',{name:'Adicionar pacote'});
  assert.equal(await dialog.count(),1);
  assert.equal(await page.evaluate(()=>uentzoulStickerPersonal.codeFrom('https://sticker.ly/s/A3ZA4F')),'A3ZA4F');
  assert.equal(await page.evaluate(()=>uentzoulStickerPersonal.codeFrom('https://evil.example/s/A3ZA4F')),'');
  await dialog.locator('#pmPackCode').fill('https://sticker.ly/s/A3ZA4F');
  const add=dialog.getByRole('button',{name:'Adicionar pacote',exact:true});
  await add.click();
  await dialog.getByText('Confirme a autorização de uso das imagens.').waitFor({state:'visible'});
  assert.equal(await page.evaluate(()=>window.lastPack),undefined);
  await dialog.locator('#pmPackRights').check();
  await add.click();
  await dialog.getByText('Pacote Pacote de Teste adicionado: 2 figurinhas.').waitFor({state:'visible'});
  assert.ok((await page.evaluate(()=>window.__refreshed))>0);
  assert.deepEqual(await page.evaluate(()=>window.lastPack),{name:'stickerly-pack',body:{action:'import',code:'A3ZA4F',confirmedRights:true}});
  assert.equal(await dialog.locator('#pmPackRights').isChecked(),false);
  assert.equal(await dialog.locator('#pmPackCode').inputValue(),'');
  assert.equal(await dialog.locator('[data-pm-pack-upload]').count(),0);
  const box=await dialog.boundingBox();
  assert.ok(box&&box.x>=-1&&box.x+box.width<=width+1,'Modal fora da tela '+width);
  await page.keyboard.press('Escape');
  assert.equal(await dialog.count(),0);
  assert.equal(await page.evaluate(()=>document.activeElement.matches('[data-pm-sticker-add]')),true);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Pacotes pessoais: modal, link, permissões, imports e responsividade OK');
}finally{await browser.close();}
