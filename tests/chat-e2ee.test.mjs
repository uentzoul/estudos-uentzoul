import test from 'node:test';import assert from 'node:assert/strict';import {webcrypto,createHash} from 'node:crypto';
Object.defineProperty(globalThis,'crypto',{value:webcrypto,configurable:true});
await import('../chat-e2ee.js');const E=globalThis.PsicoE2EE;
const a='alice',b='bob',c='carol',d='dave',r={sender_id:a,recipient_id:b,body:'SYNTHETIC SECRET',kind:'text'};
let members=[a,b,c];const saved=[];
const derive=(s,d,r,ref)=>createHash('sha256').update(JSON.stringify([s,d||null,r||null,ref])).digest('base64url');
const client=uid=>({rpc:async(name,args)=>{
 if(name==='psico_chat_write_key'){if(args.p_sender!==uid||args.p_room&&!members.includes(uid))return{error:Error('denied')};return{data:derive(uid,args.p_recipient,args.p_room,args.p_path?'media:'+args.p_path:'message:'+args.p_id)}}
 if(name==='psico_chat_read_keys'){return{data:saved.filter(x=>(args.p_path?x.media_path===args.p_path:args.p_ids.includes(x.id))&&(x.recipient_id?[x.sender_id,x.recipient_id].includes(uid):members.includes(uid))).map(x=>({id:x.id,raw_key:derive(x.sender_id,x.recipient_id,x.room_id,args.p_path?'media:'+args.p_path:'message:'+x.id)}))}}
 throw Error('Unexpected RPC');
}});
const store=x=>{saved.push(x);return x};
test('recipient can read without prior device registration; unrelated account denied',async()=>{const x=store(await E.sealRow(client(a),a,r));assert.equal(x.encrypted_payload.v,3);assert.ok(!JSON.stringify(x).includes(r.body));assert.equal((await E.openRow(b,x,client(b))).body,r.body);assert.equal((await E.openRow(c,x,client(c))).e2ee_locked,true)});
test('tampering rejected',async()=>{const x=store(await E.sealRow(client(a),a,r));assert.equal((await E.openRow(b,{...x,id:'wrong'},client(b))).e2ee_locked,true);assert.equal((await E.openRow(b,{...x,encrypted_payload:{...x.encrypted_payload,ct:'AAAA'}},client(b))).e2ee_locked,true)});
test('share and reply encrypted',async()=>{const x=store(await E.sealRow(client(a),a,{...r,kind:'share',share_payload:{title:'SYNTHETIC TITLE'},reply_to:'synthetic-reply-id'}));assert.equal(x.share_payload,null);const opened=await E.openRow(b,x,client(b));assert.equal(opened.share_payload.title,'SYNTHETIC TITLE');assert.equal(opened.reply_to,'synthetic-reply-id');assert.ok(!JSON.stringify(x).includes('synthetic-reply-id'))});
test('file and row encrypted without device enrollment',async()=>{const path='dm/alice/bob/file.enc',file=new Blob(['synthetic image'],{type:'image/png'}),x=await E.sealFile(client(a),a,path,file);assert.equal(x.type,'application/octet-stream');assert.ok(!(await x.text()).includes('synthetic image'));const row=store(await E.sealRow(client(a),a,{...r,kind:'image',media_path:path}));assert.equal(await (await E.openFile(b,path,x,client(b))).text(),'synthetic image');await assert.rejects(E.openFile(c,path,x,client(c)));await assert.rejects(E.openFile(b,'dm/alice/bob/other.enc',x,client(b)));assert.equal((await E.openRow(b,row,client(b))).media_path,path)});
test('offline recipient can receive and read later',async()=>{const x=store(await E.sealRow(client(a),a,{...r,recipient_id:d}));assert.equal((await E.openRows(d,[x],client(d)))[0].body,r.body)});
test('group membership change excludes removed participant',async()=>{const g={sender_id:a,room_id:'room',body:'group secret',kind:'text'};const old=store(await E.sealRow(client(a),a,g));assert.equal((await E.openRow(c,old,client(c))).body,g.body);members=[a,b];const x=store(await E.sealRow(client(a),a,g));assert.equal((await E.openRow(b,x,client(b))).body,g.body);assert.equal((await E.openRow(c,x,client(c))).e2ee_locked,true)});
test('global unchanged',async()=>{const x={sender_id:a,room_id:'00000000-0000-4000-8000-000000000001',body:'public',kind:'text'};assert.deepEqual(await E.sealRow(client(a),a,x),x)});
test('keys available after reload through authorized session',async()=>{const x=store(await E.sealRow(client(a),a,r));E.clearMedia();assert.equal((await E.openRow(b,x,client(b))).body,r.body)});

// Activity ordering is shared by private and group chats; the directory is search-only.
test('conversation ordering follows latest activity and excludes unstarted contacts',async()=>{
 const {readFileSync}=await import('node:fs');const {runInNewContext}=await import('node:vm');
 const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const direct=source.match(/function dmConversations\(\)\{[\s\S]*?\n\}/)[0];
 const start=source.indexOf('const dmWOpenedPeers=new Map();');
 const end=source.indexOf('function dmWPreview',start);
 assert.ok(start>=0&&end>start);
 const rows=source.slice(start,end);
 const at=n=>new Date(n*1000).toISOString();
 const dm={owner:'me',people:[{user_id:'me'},{user_id:'alice'},{user_id:'bob'},{user_id:'zoe'}],messages:[{sender_id:'me',recipient_id:'alice',created_at:at(1)},{sender_id:'bob',recipient_id:'me',created_at:at(3)},{sender_id:'alice',recipient_id:'me',created_at:at(5)}],rooms:[{id:'group',kind:'group',name:'Grupo',created_at:at(2)}],roomMessages:[{room_id:'group',created_at:at(1),sender_id:'alice'},{room_id:'group',created_at:at(4),sender_id:'me'}],search:''};
 const saved=new Map(),localStorage={getItem:key=>saved.get(key)??null,setItem:(key,value)=>saved.set(key,value)};
 const onlineUser={id:'me'};
 const context={dm,dmW:{reads:[]},dmValid:id=>typeof id==='string'&&!!id,dmPrettyPerson:id=>({display_name:id}),onlineUser,localStorage,concursoHiddenIds:new Set(),window:{PSICO_COMMUNICATION:{denied:()=>false,blocked:()=>false}}};
 const execute=code=>runInNewContext(direct+'\n'+rows+'\n'+code,{...context});
 assert.equal(execute('dmWRows().map(x=>x.id).join(",")'),'alice,group,bob');
 assert.equal(execute('dmWRows(true).map(x=>x.id).join(",")'),'alice,group,bob,zoe');
 dm.roomMessages.push({room_id:'group',created_at:at(6),sender_id:'bob'});
 assert.equal(execute('dmWRows().map(x=>x.id).join(",")'),'group,alice,bob');
 dm.messages=[];dm.rooms=[];dm.roomMessages=[];
 assert.equal(execute('dmWRows().length'),0);
 assert.equal(execute('dmWRows(true).length'),3);
 dm.search='zoe';
 assert.equal(execute('dmWRememberPeer("zoe");dmWRows().map(x=>x.id).join(",")'),'zoe');
 assert.equal(dm.search,'');
 assert.equal(execute('dmWRows().map(x=>x.id).join(",")'),'zoe','opened chat persists on reload');
 dm.owner='other';onlineUser.id='other';
 assert.equal(execute('dmWRows().length'),0,'opened chats are isolated per account');
 assert.ok(source.includes("return rows+'<div class=\"dm-contact pm-maintenance-contact"));
 assert.ok(source.includes('dmWRows(Boolean(term)).filter'));
 assert.ok(source.includes('dmWRememberPeer(id);dmW.reply'));
 assert.ok(source.includes("if(type==='private'&&id)dmWRememberPeer(id);"));
});
