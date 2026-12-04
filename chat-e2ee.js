/* PsicoTeca: v3 server-managed encryption at rest; v1/v2 retained for reading legacy history. */
(function(root){
'use strict';
const GLOBAL='00000000-0000-4000-8000-000000000001',LOCKED='Mensagem criptografada indisponível neste dispositivo.',PLACEHOLDER='[Mensagem criptografada]',PREFIX='psico-e2ee-v1:';
const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true}),C=()=>root.crypto,fail=m=>{throw Error(m)};
function b64(a){let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function un64(s){if(typeof s!=='string'||!/^[A-Za-z0-9_-]+$/.test(s))fail('Chave ou mensagem inválida.');return Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))}
function cryptoReady(){if(!C()?.subtle||!C()?.getRandomValues)fail('Este navegador não oferece criptografia segura.')}
async function hash(s){cryptoReady();return b64(new Uint8Array(await C().subtle.digest('SHA-256',typeof s==='string'?enc.encode(s):s)))}
function conversation(r){return r.recipient_id?'dm:'+([r.sender_id,r.recipient_id].sort().join(':')):'room:'+r.room_id}
function protectedRow(r){return !!r.recipient_id||!!r.room_id&&r.room_id!==GLOBAL}
function pathRow(path){const p=String(path).split('/');return p[0]==='dm'?{sender_id:p[1],recipient_id:p[2]}:p[0]==='room'?{room_id:p[1],sender_id:p[2]}:null}
function protectedPath(path){const r=pathRow(path);return !!r&&protectedRow(r)}
function encryptedPath(path){return protectedPath(path)&&/\.enc$/.test(path)}
function preparePath(path){return protectedPath(path)?path.replace(/\.[a-z0-9]+$/i,'.enc'):path}
function name(uid,conv){return PREFIX+uid+':'+conv}
function load(uid,conv){let s;try{s=root.localStorage.getItem(name(uid,conv))}catch(_){fail('Chaves locais indisponíveis.')}if(!s)return {keys:{},active:{}};try{const x=JSON.parse(s);if(x&&typeof x.keys==='object'&&typeof x.active==='object')return x}catch(_){}return fail('Chaves locais inválidas.')}
function save(uid,conv,x){try{root.localStorage.setItem(name(uid,conv),JSON.stringify(x))}catch(_){fail('Não foi possível guardar a chave neste navegador.')}}
function parseKey(s){const raw=un64(String(s).trim());if(raw.length!==32||b64(raw)!==String(s).trim())fail('Use a chave de 43 caracteres gerada pelo aplicativo.');return raw}
function newKey(){cryptoReady();return b64(C().getRandomValues(new Uint8Array(32)))}
const ALG={name:'RSA-OAEP',modulusLength:3072,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'};
const devicePromises=new Map(),registerPromises=new Map();
function db(){return new Promise((resolve,reject)=>{if(!root.indexedDB)return reject(Error('Armazenamento seguro indisponível neste navegador.'));const req=root.indexedDB.open('psicoteca-crypto-v2',1);req.onupgradeneeded=()=>req.result.createObjectStore('devices');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function identity(uid){
 if(!uid)fail('Conta inválida.');
 if(devicePromises.has(uid))return devicePromises.get(uid);
 const p=(async()=>{cryptoReady();const d=await db();
 try{
 const old=await new Promise((resolve,reject)=>{const q=d.transaction('devices','readonly').objectStore('devices').get(uid);q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)});
 if(old)return old;
 const pair=await C().subtle.generateKey(ALG,false,['encrypt','decrypt']);
 const pub=b64(new Uint8Array(await C().subtle.exportKey('spki',pair.publicKey))),id=await hash(un64(pub));
 const entry={id,pub,privateKey:pair.privateKey};
 // add is atomic across tabs; if another tab wins, use its existing identity.
 return await new Promise((resolve,reject)=>{const tx=d.transaction('devices','readwrite'),store=tx.objectStore('devices'),q=store.get(uid);let result;
 q.onsuccess=()=>{result=q.result||entry;if(!q.result)store.add(entry,uid)};
 tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)});
 }finally{d.close()}
 })();devicePromises.set(uid,p);try{return await p}catch(e){devicePromises.delete(uid);throw e}
}
async function register(client,uid){
 if(!client||!uid)fail('Conta inválida.');
 if(registerPromises.has(uid))return registerPromises.get(uid);
 const p=(async()=>{const d=await identity(uid);const res=await client.from('psico_chat_devices').upsert({user_id:uid,device_id:d.id,public_key:d.pub},{onConflict:'user_id,device_id',ignoreDuplicates:true});if(res.error)throw Error('Não foi possível ativar a criptografia automática. Tente novamente.');
 const q=await client.from('psico_chat_devices').select('public_key').eq('user_id',uid).eq('device_id',d.id).single();if(q.error||q.data?.public_key!==d.pub)fail('Identidade criptográfica não confirmada.');return d})();
 registerPromises.set(uid,p);try{return await p}catch(e){registerPromises.delete(uid);throw e}
}
async function recipients(client,uid,r){
 const conv=conversation(r);let members;
 if(r.recipient_id)members=[r.sender_id,r.recipient_id].sort();
 else{if(!r.room_id||r.room_id===GLOBAL)fail('Conversa inválida.');const res=await client.from('uentzoul_chat_members').select('user_id',{count:'exact'}).eq('room_id',r.room_id).order('user_id').limit(1000);if(res.error||!Array.isArray(res.data)||res.count!==res.data.length)fail('Não foi possível verificar os membros do grupo.');members=[...new Set(res.data.map(x=>x.user_id))].sort()}
 if(!members.includes(uid)||uid!==r.sender_id)fail('Conta inválida.');
 const epoch=r.recipient_id?conv:conv+':'+await hash(members.join(','));
 const q=await client.from('psico_chat_devices').select('user_id,device_id,public_key',{count:'exact'}).in('user_id',members).order('device_id').limit(1000);
 if(q.error||!Array.isArray(q.data)||q.count!==q.data.length)fail('Não foi possível verificar os dispositivos da conversa.');
 if(members.some(m=>!q.data.some(x=>x.user_id===m))){const error=Error('Ainda há participantes sem chave de criptografia. O envio será possível quando eles acessarem a Psicoteca.');error.code='CHAT_KEYS_PENDING';throw error}
 const devices=[];
 for(const x of q.data){if(!members.includes(x.user_id)||await hash(un64(x.public_key))!==x.device_id)fail('Dispositivo inválido.');const key=await C().subtle.importKey('spki',un64(x.public_key),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);devices.push({...x,key})}
 return {epoch,devices,signature:JSON.stringify(devices.map(x=>[x.user_id,x.device_id]))};
}
function wrapLabel(epoch,id){return enc.encode(JSON.stringify(['psico-wrap-v2',epoch,id]))}
async function active(client,uid,r){await register(client,uid);const roster=await recipients(client,uid,r),raw=C().getRandomValues(new Uint8Array(32)),id=await hash(raw),keys={};for(const d of roster.devices){keys[d.user_id+':'+d.device_id]=b64(new Uint8Array(await C().subtle.encrypt({name:'RSA-OAEP',label:wrapLabel(roster.epoch,id)},d.key,raw)))}return {...roster,id,raw,keys}}
async function configure(client,uid,r){return !!(client&&uid&&protectedRow(r))}
async function find(uid,r,e){
 if(e.v===1){const entry=load(uid,conversation(r)).keys[e.k];if(!entry)fail('Chave anterior indisponível.');const raw=parseKey(entry.raw);if(await hash(raw)!==e.k)fail('Chave inválida.');return raw}
 if(e.v!==2||typeof e.e!=='string'||!e.keys||typeof e.k!=='string')fail('Versão desconhecida.');
 const device=await identity(uid),wrapped=e.keys[uid+':'+device.id];if(typeof wrapped!=='string')fail('Mensagem não destinada a este dispositivo.');
 const raw=new Uint8Array(await C().subtle.decrypt({name:'RSA-OAEP',label:wrapLabel(e.e,e.k)},device.privateKey,un64(wrapped)));
 if(raw.length!==32||await hash(raw)!==e.k)fail('Chave inválida.');return raw;
}
async function seal(raw,plain,aad){cryptoReady();const iv=C().getRandomValues(new Uint8Array(12)),key=await C().subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt']);const ct=new Uint8Array(await C().subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(aad),tagLength:128},key,plain));return {iv:b64(iv),ct}}
async function open(raw,iv,ct,aad){cryptoReady();const nonce=un64(iv);if(nonce.length!==12)fail('Mensagem inválida.');const key=await C().subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);return new Uint8Array(await C().subtle.decrypt({name:'AES-GCM',iv:nonce,additionalData:enc.encode(aad),tagLength:128},key,ct))}
function aad(r){return JSON.stringify(['psico-message-v1',conversation(r),r.id,r.sender_id,r.recipient_id||r.room_id,r.media_path||null])}
const preparedMedia=new Map();
async function storageWriteKey(client,uid,r,path=null){if(!client||!uid||r.sender_id!==uid)fail('Conta inválida.');const result=await client.rpc('psico_chat_write_key',{p_sender:uid,p_recipient:r.recipient_id||null,p_room:r.room_id||null,p_id:path?null:r.id,p_path:path});if(result.error)throw result.error;return parseKey(result.data)}
async function storageReadKeys(client,ids,path=null){if(!client)fail('Sessão indisponível.');const result=await client.rpc('psico_chat_read_keys',{p_ids:ids,p_path:path});if(result.error)throw result.error;return new Map((result.data||[]).map(r=>[r.id,parseKey(r.raw_key)]))}
async function sealRow(client,uid,row){if(!protectedRow(row))return row;const r={...row,id:row.id||C().randomUUID()};if(r.media_path&&!encryptedPath(r.media_path))fail('Anexo privado sem criptografia recusado.');const raw=await storageWriteKey(client,uid,r);const p={body:r.body,kind:r.kind,share_payload:r.share_payload||null,forwarded:!!r.forwarded,reply_to:r.reply_to||null};const {iv,ct}=await seal(raw,enc.encode(JSON.stringify(p)),aad(r));return {...r,body:PLACEHOLDER,kind:r.kind==='share'?'text':r.kind,share_payload:null,forwarded:false,reply_to:null,encrypted_payload:{v:3,iv,ct:b64(ct)}}}
async function openRow(uid,row,client,keys){if(!row.encrypted_payload)return row;try{const e=row.encrypted_payload;const raw=e.v===3?(keys||await storageReadKeys(client,[row.id])).get(row.id):await find(uid,row,e);if(!raw)fail('Mensagem indisponível.');const p=JSON.parse(dec.decode(await open(raw,e.iv,un64(e.ct),aad(row))));if(typeof p.body!=='string'||!['text','image','audio','video','gif','sticker','share'].includes(p.kind))fail('Conteúdo inválido.');return {...row,body:p.body,kind:p.kind,share_payload:p.share_payload||null,forwarded:!!p.forwarded,reply_to:p.reply_to||null,e2ee_locked:false}}catch(_){return {...row,body:LOCKED,kind:'text',media_path:null,share_payload:null,forwarded:false,e2ee_locked:true}}}
async function openRows(uid,rows,client){const all=rows||[],ids=all.filter(r=>r.encrypted_payload?.v===3).map(r=>r.id),keys=new Map();for(let i=0;i<ids.length;i+=300){const part=await storageReadKeys(client,ids.slice(i,i+300));for(const [id,key] of part)keys.set(id,key)}return Promise.all(all.map(r=>openRow(uid,r,client,keys)))}
async function insert(client,uid,table,rows,returnId=false){let data;if(Array.isArray(rows)){data=[];for(const row of rows)data.push(await sealRow(client,uid,row))}else data=await sealRow(client,uid,rows);let q=client.from(table).insert(data);if(returnId)q=q.select('id').single();const result=await q;if(!result.error)for(const row of Array.isArray(data)?data:[data])if(row.media_path)preparedMedia.delete(row.media_path);return result}
async function sealFile(client,uid,path,file){const r=pathRow(path);if(!encryptedPath(path)||!r)fail('Anexo inválido.');const raw=await storageWriteKey(client,uid,r,path),mime=String(file.type);if(!/^(image|audio|video)\//.test(mime))fail('Tipo de anexo inválido.');const header=enc.encode(mime+'\n'),data=new Uint8Array(await file.arrayBuffer()),combined=new Uint8Array(header.length+data.length);combined.set(header);combined.set(data,header.length);const {iv,ct}=await seal(raw,combined,JSON.stringify(['psico-file-v1',path]));return new Blob([enc.encode('PSE3.'+iv+'\n'),ct],{type:'application/octet-stream'})}
async function openFile(uid,path,blob,client){const bytes=new Uint8Array(await blob.arrayBuffer()),end=bytes.subarray(0,1000000).indexOf(10);if(end<0)fail('Anexo cifrado inválido.');const header=dec.decode(bytes.subarray(0,end));let e;
 if(header.startsWith('PSE3.'))e={v:3,iv:header.slice(5)};
 else if(header.startsWith('PSE2.'))e=JSON.parse(dec.decode(un64(header.slice(5))));
 else{const [magic,k,iv]=header.split('.');if(magic!=='PSE1'||!k||!iv)fail('Anexo cifrado inválido.');e={v:1,k,iv}}
 const raw=e.v===3?[...(await storageReadKeys(client,[],path)).values()][0]:await find(uid,pathRow(path),e),p=await open(raw,e.iv,bytes.subarray(end+1),JSON.stringify(['psico-file-v1',path])),sep=p.subarray(0,150).indexOf(10);if(sep<0)fail('Tipo de anexo inválido.');const mime=dec.decode(p.subarray(0,sep));if(!/^(image|audio|video)\/[a-z0-9.+-]+$/i.test(mime))fail('Tipo de anexo inválido.');return new Blob([p.subarray(sep+1)],{type:mime})}
async function upload(client,uid,path,file){const data=encryptedPath(path)?await sealFile(client,uid,path,file):file;if(protectedPath(path)&&!encryptedPath(path))fail('Anexo privado sem criptografia recusado.');if(data.size>20971520)fail('Anexo acima do limite após criptografia.');return client.storage.from('uentzoul-chat-media').upload(path,data,{contentType:data.type,upsert:false})}
const urls=new Set();async function mediaUrl(client,uid,path,seconds=1800){const result=await client.storage.from('uentzoul-chat-media').createSignedUrl(path,seconds);if(result.error||!result.data?.signedUrl)throw result.error||Error('Anexo indisponível.');if(!encryptedPath(path))return result;const response=await root.fetch(result.data.signedUrl);if(!response.ok)fail('Anexo indisponível.');const blob=await openFile(uid,path,await response.blob(),client),url=root.URL.createObjectURL(blob);urls.add(url);return {data:{signedUrl:url},error:null}}
function clearMedia(){preparedMedia.clear();registerPromises.clear();devicePromises.clear();for(const url of urls)root.URL.revokeObjectURL(url);urls.clear()}
root.PsicoE2EE=Object.freeze({register,configure,insert,openRows,preparePath,upload,mediaUrl,clearMedia,protectedRow,sealRow,openRow,sealFile,openFile,newKey,hash});
})(globalThis);