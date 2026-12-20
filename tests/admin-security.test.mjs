import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {test} from 'node:test';
import assert from 'node:assert/strict';

const code=readFileSync('admin-config.js','utf8').split('// Segurança da conta administrativa.')[1].split('\n').slice(1).join('\n');
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function fixture(member=true,enrolled=false){
 const app={uid:'fixture',state:{member,verified:false,enrolled,events:[]},reload:0,calls:[],events:{}};
 class Tag{
  constructor(tag){this.tag=tag;this.children=[];this.refs={};}
  setAttribute(){} focus(){} showModal(){} close(){} remove(){this.removed=true;}
  append(...items){this.children.push(...items);for(const item of items)if(item.tag)app[item.tag]=item;}
  replaceChildren(){this.children=[];}
  querySelector(key){return this.refs[key]??=new Tag(key);}
 }
 const client={
  async rpc(name){app.calls.push(name);return {data:{...app.state}};},
  auth:{mfa:{
   async listFactors(){return {data:{totp:enrolled?[{id:'device',status:'verified'}]:[]}};},
   async enroll(){app.calls.push('enroll');return {data:{id:'device',totp:{qr_code:'data:image/svg+xml,test'}}};},
   async challengeAndVerify({factorId,code}){
    app.calls.push('verify');assert.equal(factorId,'device');
    if(code!=='000000')return {error:true};
    if(!app.deny)app.state.verified=true;
    return {data:{}};
   }
  }}
 };
 const document={body:new Tag('body'),head:new Tag('head'),createElement:t=>new Tag(t),querySelectorAll:()=>[],addEventListener(){}};
 const window={uentzoulAIAuth:{user:()=>app.uid?{id:app.uid}:null,client:()=>client},addEventListener:(name,fn)=>{app.events[name]=fn;}};
 runInNewContext(code,{window,document,location:{reload(){app.reload++;}},setInterval(){},setTimeout(){},clearTimeout(){}});
 app.open=()=>app.aside.querySelector('[data-open]').onclick();
 app.submit=async value=>{
   const input=app.form.querySelector('input');input.value=value;
   await app.form.onsubmit({preventDefault(){}});
   assert.equal(input.value,'');
 };
 return app;
}
test('conta comum não recebe painel ou QR',async()=>{
 const app=fixture(false);await flush();assert.equal(app.aside,undefined);assert.deepEqual(app.calls,['psico_security_status']);
});
test('cadastro explícito e verificação do servidor',async()=>{
 const app=fixture();await flush();await app.open();
 assert.ok(!app.calls.includes('enroll'));
 await app.dialog.querySelector('[data-body]').querySelector('button').onclick();
 assert.ok(app.img.src.startsWith('data:image/'));
 await app.submit('999999');assert.equal(app.reload,0);
 await app.submit('000000');assert.equal(app.reload,1);assert.ok(app.dialog.removed);
});
test('não libera se a autorização do servidor não chegou',async()=>{
 const app=fixture(true,true);app.deny=true;await flush();await app.open();
 assert.ok(!app.calls.includes('enroll'));await app.submit('000000');assert.equal(app.reload,0);
});
test('sair da conta fecha a tela e invalida o formulário antigo',async()=>{
 const app=fixture(true,true);await flush();await app.open();app.uid=null;app.events['uentzoul:auth']();
 assert.ok(app.dialog.removed);await app.form.onsubmit({preventDefault(){}});assert.ok(!app.calls.includes('verify'));
});
test('alertas são exibidos apenas após a verificação',async()=>{
 const app=fixture(true,true);app.state.verified=true;app.state.events=[{kind:'limit_account',at:'2026-12-19T20:00:00Z',unread:true}];await flush();await app.open();
 assert.match(app.li.children[0],/Limite de gravações/);assert.equal(app.form,undefined);
 await app.button.onclick();assert.ok(app.calls.includes('psico_security_ack'));
});
