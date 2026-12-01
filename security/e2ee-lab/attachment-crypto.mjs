// Isolated proof of concept. Not wired into chat. Transport the file key only
// INSIDE an authenticated end-to-end encrypted MLS application message.
const VERSION = 'psico-file-v1';
const utf8 = new TextEncoder();
function aad(context) {
  if (!context || typeof context.roomId !== 'string' || !context.roomId || typeof context.messageId !== 'string' || !context.messageId) throw new TypeError('Missing conversation/message binding');
  return utf8.encode(JSON.stringify([VERSION, context.roomId, context.messageId]));
}
export async function encryptAttachment(bytes, context, crypto = globalThis.crypto) {
  const additionalData = aad(context);
  const key = await crypto.subtle.generateKey({name:'AES-GCM',length:256}, true, ['encrypt','decrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData,tagLength:128},key,bytes));
  return {ciphertext, iv, keyBytes:new Uint8Array(await crypto.subtle.exportKey('raw',key))};
}
export async function decryptAttachment({ciphertext,iv,keyBytes}, context, crypto = globalThis.crypto) {
  if (!(iv instanceof Uint8Array) || iv.length !== 12 || !(keyBytes instanceof Uint8Array) || keyBytes.length !== 32) throw new TypeError('Invalid attachment envelope');
  const additionalData = aad(context);
  const key = await crypto.subtle.importKey('raw',keyBytes,{name:'AES-GCM'},false,['decrypt']);
  return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData,tagLength:128},key,ciphertext));
}
