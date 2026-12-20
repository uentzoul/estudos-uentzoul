// Run after Pages has finished stamping versioned URLs. No network or dependencies.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, readFileSync, writeFileSync, lstatSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const routes = new Set(['index.html','caderno.html','meu-espaco.html','mapa-mental.html',
  'concentracao.html','extras.html','tetriszoul.html','privacidade.html','metapsicologia-p2.html']);
const tools = new Set(['scripts','tests','test','tools','node_modules','supabase','migrations','backups','coverage','test-results','playwright-report']);
const jsdelivr = 'https://cdn.jsdelivr.net/npm/';
const cdnjs = 'https://cdnjs.cloudflare.com/ajax/libs/';
const accounts = jsdelivr + '@supabase/supabase-js@2/dist/umd/supabase.min.js';
const libraries = [
  accounts, 'https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js',
  ...['emoji-picker-element@1.29.1/','html2canvas@1.4.1/dist/html2canvas.min.js',
    'jszip@3.10.1/dist/jszip.min.js','pptxgenjs@3.12.0/dist/pptxgen.bundle.js',
    'tus-js-client@4.3.1/dist/tus.min.js'].map(path => jsdelivr + path),
  ...['jspdf/4.2.1/jspdf.umd.min.js','jszip/3.10.1/jszip.min.js',
    'mammoth/1.6.0/mammoth.browser.min.js','pdf-lib/1.17.1/pdf-lib.min.js',
    'pdf.js/3.11.174/pdf.min.js','pdf.js/3.11.174/pdf.worker.min.js'].map(path => cdnjs + path)
];
export function isPublic(path) {
  const parts = path.toLowerCase().split(/[\\/]/);
  const name = parts.at(-1);
  if (tools.has(parts[0]) || parts.some(part => part.startsWith('.') && part !== '.well-known')) return false;
  if (/^(?:package(?:-lock)?\.json|yarn\.lock|pnpm-lock\.yaml|credentials\.json|service[-_]?account.*\.json|id_(?:rsa|ed25519))$/.test(name)) return false;
  return !/\.(?:sql|dump|sqlite3?|db|env|pem|key|p12|pfx|bak|old|log|map|sh|ps1|py|yml|yaml)(?:\.(?:gz|zip))?$|~$/.test(name);
}
export function checkBundle(source, name) {
  // Never include the match in CI logs. The Supabase public client key is intentional.
  if (/-----BEGIN (?:RSA |EC |OPENSSH |ENCRYPTED )?PRIVATE KEY-----|sb_secret_[\w-]{20,}|github_pat_[\w]{40,}|gh[pousr]_[a-zA-Z0-9]{36,}/.test(source))
    throw Error('Possível segredo no pacote: ' + name);
  for (const [,body] of source.matchAll(/\beyJ[\w-]{6,}\.([\w-]{8,4096})\.[\w-]{16,}/g)) {
    let role;
    try { role = JSON.parse(Buffer.from(body,'base64url').toString()).role; } catch { continue; }
    if (role === 'service_role' || role === 'supabase_admin') throw Error('Credencial privilegiada no pacote: ' + name);
  }
}
export function protect(html, name) {
  // Use only for these first-party static templates, never for user HTML.
  let page = html.replace(/\r\n?/g,'\n');
  if (!/<head>/i.test(page) || /<meta[^>]+Content-Security-Policy/i.test(page)) throw Error('Cabeçalho inesperado: ' + name);
  const hashes = new Set();
  const blocks = [...page.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  if (blocks.length !== (page.match(/<script\b/gi)||[]).length ||
      blocks.length !== (page.match(/<\/script\s*>/gi)||[]).length) throw Error('Scripts ambíguos: ' + name);
  for (const [,attrs,code] of blocks) {
    const src = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
    if (src) {
      if (/^(?:[a-z]+:|\/\/)/i.test(src) && !libraries.includes(src)) throw Error('Origem de script sem aprovação: ' + name);
      continue;
    }
    if (!code.trim() || /\btype\s*=\s*["']application\/json["']/i.test(attrs)) continue;
    hashes.add("'sha256-" + createHash('sha256').update(code).digest('base64') + "'");
  }
  const external = ['extras.html','tetriszoul.html'].includes(name) ? [accounts] :
    ['index.html','caderno.html','meu-espaco.html','mapa-mental.html','concentracao.html'].includes(name) ? libraries : [];
  const policy = ["base-uri 'none'", "object-src 'none'", "form-action 'self'", "script-src-attr 'none'",
    ["script-src 'self'",...external,...hashes].join(' '), "worker-src 'self' blob:", "upgrade-insecure-requests"].join('; ');
  const meta = '<meta charset="utf-8">\n<meta name="referrer" content="strict-origin">\n' +
    '<meta http-equiv="Content-Security-Policy" content="' + policy + '">';
  page = page.replace(/<meta\s+charset=["']?utf-8["']?\s*\/?>/i,'').replace(/<head>/i, h => h + '\n' + meta);
  if (page.indexOf('Content-Security-Policy') > page.search(/<script\b/i) && blocks.length) throw Error('Política tardia');
  console.log(name + ': ' + hashes.size + ' scripts internos, ' + Buffer.byteLength(meta) + ' bytes de política');
  return page;
}
export function stage(src, dest) {
  if (existsSync(dest) || dest.startsWith(src + sep)) throw Error('Use um destino novo, fora do repositório');
  cpSync(src,dest,{recursive:true,filter(file) {
    const path = relative(src,file);
    if (!path) return true;
    if (!isPublic(path)) return false;
    const stat = lstatSync(file);
    if (stat.isSymbolicLink()) throw Error('Link simbólico no pacote: ' + path);
    if (stat.isFile() && /\.(?:[cm]?js|html?|json|css|txt|xml|svg|webmanifest)$/i.test(path))
      checkBundle(readFileSync(file,'utf8'),path);
    return true;
  }});
  for (const name of routes) {
    const path = resolve(dest,name);
    if (!existsSync(path) && name !== 'index.html') continue;
    writeFileSync(path,protect(readFileSync(path,'utf8'),name));
  }
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  stage(process.cwd(),resolve(process.argv[2]));
}
