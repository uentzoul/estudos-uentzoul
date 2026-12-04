import test from 'node:test';import assert from 'node:assert/strict';import {webcrypto} from 'node:crypto';
Object.defineProperty(globalThis,'crypto',{value:webcrypto,configurable:true});
const stores=new Map();
globalThis.indexedDB={open(){const req={result:{createObjectStore(){},close(){},transaction(){const tx={objectStore(){return{get(key){const q={};queueMicrotask(()=>{q.result=stores.get(key);q.onsuccess?.();queueMicrotask(()=>tx.oncomplete?.())});return q},add(value,key){stores.set(key,value)}}}};return tx}}};queueMicrotask(()=>req.onsuccess());return req}};
globalThis.localStorage={getItem:()=>null};
globalThis.prompt=()=>{throw Error('Manual prompt prohibited')};
await import('../chat-e2ee.js');const E=globalThis.PsicoE2EE;
const a='alice',b='bob',c='carol',d='dave',r={sender_id:a,recipient_id:b,body:'SYNTHETIC SECRET',kind:'text'};
let members=[a,b,c];const devices=[];
const client={from(table){return {
 upsert:async row=>{if(!devices.some(x=>x.user_id===row.user_id&&x.device_id===row.device_id))devices.push(row);return{}},
 select(){let rows=table==='psico_chat_devices'?devices.slice():members.map(user_id=>({user_id}));const q={eq(k,v){if(k!=='room_id')rows=rows.filter(x=>x[k]===v);return q},in(k,v){rows=rows.filter(x=>v.includes(x[k]));return q},order(k){rows.sort((a,b)=>String(a[k]).localeCompare(String(b[k])));return q},limit:async()=>({data:rows,count:rows.length}),single:async()=>({data:rows[0]})};return q}
}}};
await Promise.all([E.register(client,a),E.register(client,b),E.register(client,c)]);
test('automatic keys and two endpoints only',async()=>{const x=await E.sealRow(client,a,r);assert.equal(x.encrypted_payload.v,2);assert.ok(!JSON.stringify(x).includes(r.body));assert.equal((await E.openRow(a,x)).body,r.body);assert.equal((await E.openRow(b,x)).body,r.body);assert.equal((await E.openRow(c,x)).e2ee_locked,true);assert.ok(devices.every(x=>!('privateKey' in x)))});
test('tampering rejected',async()=>{const x=await E.sealRow(client,a,r);assert.equal((await E.openRow(b,{...x,id:'wrong'})).e2ee_locked,true);assert.equal((await E.openRow(b,{...x,encrypted_payload:{...x.encrypted_payload,ct:'AAAA'}})).e2ee_locked,true)});
test('share and reply encrypted',async()=>{const x=await E.sealRow(client,a,{...r,kind:'share',share_payload:{title:'SYNTHETIC TITLE'},reply_to:'synthetic-reply-id'});assert.equal(x.share_payload,null);assert.equal((await E.openRow(b,x)).share_payload.title,'SYNTHETIC TITLE');assert.equal((await E.openRow(b,x)).reply_to,'synthetic-reply-id');assert.ok(!JSON.stringify(x).includes('synthetic-reply-id'))});
test('file and associated row encrypted',async()=>{const path='dm/alice/bob/file.enc',file=new Blob(['synthetic image'],{type:'image/png'}),x=await E.sealFile(client,a,path,file);assert.equal(x.type,'application/octet-stream');assert.ok(!(await x.text()).includes('synthetic image'));assert.equal(await (await E.openFile(b,path,x)).text(),'synthetic image');await assert.rejects(E.openFile(c,path,x));await assert.rejects(E.openFile(b,'dm/alice/bob/other.enc',x));const row=await E.sealRow(client,a,{...r,kind:'image',media_path:path});assert.equal((await E.openRow(b,row)).media_path,path)});
test('unregistered recipient blocks plaintext fallback',async()=>{await assert.rejects(E.sealRow(client,a,{...r,recipient_id:d}),{code:'CHAT_KEYS_PENDING'});await E.register(client,d);const row=await E.sealRow(client,a,{...r,recipient_id:d});assert.equal((await E.openRow(d,row)).body,r.body);});
test('group membership change automatically excludes removed participant',async()=>{const g={sender_id:a,room_id:'room',body:'group secret',kind:'text'};const old=await E.sealRow(client,a,g);assert.equal((await E.openRow(c,old)).body,g.body);members=[a,b];const x=await E.sealRow(client,a,g);assert.equal((await E.openRow(b,x)).body,g.body);assert.equal((await E.openRow(c,x)).e2ee_locked,true)});
test('global unchanged',async()=>{const x={sender_id:a,room_id:'00000000-0000-4000-8000-000000000001',body:'public',kind:'text'};assert.deepEqual(await E.sealRow(client,a,x),x)});
test('private key survives reload without prompts',async()=>{const x=await E.sealRow(client,a,r);E.clearMedia();await E.register(client,b);assert.equal((await E.openRow(b,x)).body,r.body)});

// Activity ordering is shared by private and group chats.
test('conversation ordering follows latest activity',async()=>{
 const {readFileSync}=await import('node:fs');const {runInNewContext}=await import('node:vm');
 const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const direct=source.match(/function dmConversations\(\)\{[\s\S]*?\n\}/)[0];
 const rows=source.match(/function dmWRows\(\)\{[\s\S]*?\n\}/)[0];
 const at=n=>new Date(n*1000).toISOString();
 const dm={owner:'me',people:[{user_id:'me'},{user_id:'alice'},{user_id:'bob'},{user_id:'zoe'}],messages:[{sender_id:'me',recipient_id:'alice',created_at:at(1)},{sender_id:'bob',recipient_id:'me',created_at:at(3)},{sender_id:'alice',recipient_id:'me',created_at:at(5)}],rooms:[{id:'group',kind:'group',name:'Grupo',created_at:at(2)}],roomMessages:[{room_id:'group',created_at:at(1),sender_id:'alice'},{room_id:'group',created_at:at(4),sender_id:'me'}]};
 const context={dm,dmW:{reads:[]},dmValid:()=>true,dmPrettyPerson:id=>({display_name:id})};
 assert.equal(runInNewContext(direct+'\n'+rows+'\ndmWRows().map(x=>x.id).join(",")',context),'alice,group,bob,zoe');
 dm.roomMessages.push({room_id:'group',created_at:at(6),sender_id:'bob'});
 assert.equal(runInNewContext(direct+'\n'+rows+'\ndmWRows().map(x=>x.id).join(",")',context),'group,alice,bob,zoe');
 assert.ok(source.includes("return rows+'<div class=\"dm-contact pm-maintenance-contact"));
});
