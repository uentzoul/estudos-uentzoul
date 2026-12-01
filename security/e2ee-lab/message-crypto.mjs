import * as pgp from 'openpgp';
const PROTOCOL = 'psicoteca-openpgp-pilot-v1';
const valid = x => typeof x === 'string' && x.length > 0 && x.length <= 256;
const canonical = a => [...new Set(a)].sort();
function need(condition, message){if(!condition)throw Error(message)}
function contextOf(c){
  need(c && valid(c.messageId) && valid(c.conversationId) && valid(c.senderId) && Array.isArray(c.recipientIds) && c.recipientIds.length > 0 && c.recipientIds.every(valid), 'Invalid message context');
  const recipients=canonical(c.recipientIds);
  need(recipients.includes(c.senderId),'Sender must be a recipient');
  return {messageId:c.messageId,conversationId:c.conversationId,senderId:c.senderId,recipientIds:recipients};
}
async function verifiedKey(record){
  need(record && valid(record.userId) && valid(record.deviceId) && typeof record.publicKey === 'string' && typeof record.verifiedFingerprint === 'string','Device not verified');
  const key=await pgp.readKey({armoredKey:record.publicKey});
  need(!key.isPrivate(),'Private key prohibited in public directory');
  need(key.getFingerprint()===record.verifiedFingerprint.toLowerCase(),'Verified fingerprint mismatch');
  return key;
}
// Passphrase and private key must never be transmitted to Supabase.
// The caller must obtain the verified fingerprint independently of the directory.
export async function createDevice(userId,deviceId,passphrase){
  need(valid(userId)&&valid(deviceId)&&typeof passphrase==='string'&&passphrase.length>=16,'Use a strong private recovery passphrase');
  const {privateKey,publicKey}=await pgp.generateKey({type:'ecc',curve:'curve25519',userIDs:[{name:deviceId}],passphrase,format:'armored'});
  return {userId,deviceId,privateKey,publicKey,fingerprint:(await pgp.readKey({armoredKey:publicKey})).getFingerprint()};
}
export async function unlockDevice(armoredKey,passphrase){
  return pgp.decryptKey({privateKey:await pgp.readPrivateKey({armoredKey}),passphrase});
}
export async function sealMessage({context,payload,devices,senderDeviceId,signingKey}){
  const c=contextOf(context);
  need(Array.isArray(devices)&&devices.length>0&&devices.length<=200,'Invalid recipient devices');
  need(signingKey?.isPrivate()&&signingKey.isDecrypted(),'Unlock sender key first');
  need(payload && typeof payload==='object'&&!Array.isArray(payload),'Invalid payload');
  const seen=new Set(),keys=[];
  for(const d of devices){
    need(c.recipientIds.includes(d.userId)&&!seen.has(d.deviceId),'Unexpected or duplicate recipient device');
    seen.add(d.deviceId);keys.push(await verifiedKey(d));
  }
  for(const id of c.recipientIds)need(devices.some(d=>d.userId===id),'A recipient has no verified device');
  const own=devices.find(d=>d.userId===c.senderId&&d.deviceId===senderDeviceId);
  need(own&&own.verifiedFingerprint.toLowerCase()===signingKey.getFingerprint(),'Sender identity mismatch');
  const message=await pgp.createMessage({text:JSON.stringify({protocol:PROTOCOL,context:c,senderDeviceId,payload})});
  return pgp.encrypt({message,encryptionKeys:keys,signingKeys:signingKey,format:'armored'});
}
export async function openMessage({ciphertext,context,senderDevice,recipientDeviceId,recipientUserId,decryptionKey}){
  const c=contextOf(context);
  need(c.recipientIds.includes(recipientUserId)&&valid(recipientDeviceId),'Not a recipient');
  need(senderDevice?.userId===c.senderId,'Unexpected sender');
  const verificationKey=await verifiedKey(senderDevice);
  const result=await pgp.decrypt({message:await pgp.readMessage({armoredMessage:ciphertext}),decryptionKeys:decryptionKey,verificationKeys:verificationKey,expectSigned:true,format:'utf8'});
  need(result.signatures.length>0,'Missing signature');
  await Promise.all(result.signatures.map(s=>s.verified));
  const decoded=JSON.parse(result.data);
  need(decoded.protocol===PROTOCOL&&JSON.stringify(contextOf(decoded.context))===JSON.stringify(c)&&decoded.senderDeviceId===senderDevice.deviceId,'Authenticated context mismatch');
  need(decoded.payload&&typeof decoded.payload==='object'&&!Array.isArray(decoded.payload),'Invalid decrypted payload');
  return decoded.payload;
}
