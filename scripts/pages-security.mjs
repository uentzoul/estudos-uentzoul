// Run after Pages has finished stamping versioned URLs. No network or dependencies.
import { Script } from 'node:vm';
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
// O mesmo HTML é entregue pelo Pages e pelo domínio principal. Só o domínio
// antigo navega. O destino é fixo, inclusive para caminhos iniciados por //.
export function withSiteHead(html) {
  const script = `<script id="psico-canonical-host">if(location.hostname==="estudospsico.com.br"||location.hostname==="www.estudospsico.com.br"){
  location.replace("https://psicoteca.com"+location.pathname+location.search+location.hash);
}</script>`;
  const icons = `<link rel="icon" href="/favicon.ico?v=20261220-marca1" type="image/x-icon" sizes="16x16 32x32 48x48 64x64">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=20261220-marca1">`;
  return html.replace(/<head(?:\s[^>]*)?>/i,head=>head+'\n'+script+'\n'+icons+'\n');
}

export function protect(html, name) {
  // Use only for these first-party static templates, never for user HTML.
  let page = withSiteHead(html.replace(/\r\n?/g,'\n'));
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
// O HTML de origem continua autocontido para leitura local. No Pages, os
// simulados em texto só precisam ser baixados quando o modo de leitura é usado.
export function splitReadingMode(html) {
  const start = html.indexOf('<section id="staticFallback"');
  const end = html.indexOf('<div class="app">', start);
  const css = html.match(/<style id="reading-mode-css">([\s\S]*?)<\/style>/)?.[1];
  if (start < 0 || end <= start || !css) throw Error('Modo de leitura não encontrado');
  const content = html.slice(start, end).trim();
  if (!content.endsWith('</section>') || /<script\b/i.test(content)) throw Error('Limites do modo de leitura inválidos');
  const reading = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>PsicoTeca · Modo de leitura</title>
<style>body{margin:0;background:#f7f9fc}*{box-sizing:border-box}
${css}
.offline-mark svg{display:block;width:34px;height:34px;color:white}</style>
</head><body>${content}</body></html>`;
  const link = '<section id="staticFallback" class="static-fallback"><a href="modo-leitura.html">Abrir a PsicoTeca em modo de leitura</a></section>\n';
  const index = html.slice(0, start).replace('</head>',
    '<noscript><meta http-equiv="refresh" content="0;url=modo-leitura.html"></noscript>\n</head>') + link + html.slice(end);
  return {index, reading};
}

// Só a publicação agrupa recursos locais. A capa continua autônoma e o HTML
// de desenvolvimento continua funcionando diretamente a partir do repositório.
export function packStartup(html, read, write) {
  const start = html.indexOf('<script src="chat-e2ee.js?');
  const end = html.indexOf('<section id="staticFallback"',start);
  if (start < 0 || end <= start) throw Error('Bloco de inicialização não encontrado');
  const css = [], js = [];
  // A ordem dos estilos internos e externos determina a cascata. Incluir apenas
  // scripts clássicos síncronos, mantendo os módulos defer nas posições originais.
  const tags = /<style(?: id="[\w-]+")?>([\s\S]*?)<\/style>|<link(?: id="([\w-]+)")? rel="stylesheet" href="([^"]+)">|<script(?: id="([\w-]+)")? src="([^"]+)"><\/script>/g;
  const rest = html.slice(start,end).replace(tags, (tag,inline,linkId,href,scriptId,src) => {
    const url = src || href;
    if (inline !== undefined) {
      css.push(inline);
      return '';
    }
    if (!/^(?:\.\/)?[\w-]+\.(?:js|css)(?:\?v=[\w.-]+)?$/.test(url)) throw Error('URL inesperada na inicialização');
    const file = url.split('?')[0];
    const code = read(file);
    if (src && /\bdocument\.currentScript\b/.test(code)) throw Error('Script depende da própria URL: '+file);
    (src ? js : css).push('/* '+file+' */\n'+code);
    // O carregador de compatibilidade usa esses IDs para evitar inclusões duplicadas.
    const id = scriptId || linkId;
    return id ? '<template id="'+id+'" data-source="'+url+'"></template>' : '';
  });
  if (!js.length || !css.length) throw Error('Pacote de inicialização vazio');
  const script = js.join('\n;\n');
  new Script(script,{filename:'psicoteca-inicio.js'});
  function bundle(ext, content) {
    const file = 'psicoteca-inicio.'+ext;
    write(file,content);
    return file+'?v='+createHash('sha256').update(content).digest('hex').slice(0,16);
  }
  const styles = bundle('css',css.join('\n'));
  const logic = bundle('js',script);
  // O navegador já pode baixar o código enquanto recebe os dados no HTML.
  const preloads = ['<link rel="preload" as="style" fetchpriority="high" href="'+styles+'">'];
  const critical = /<script [^>]*src="((?:mobile-drawer|psicoteca-navigation|settings-help|library-content-analyzer|library-manager|admin-config|site-version)\.js\?v=[\w.-]+)"/g;
  for (const url of [logic,...Array.from(html.matchAll(critical),m=>m[1])]) {
    preloads.push('<link rel="preload" as="script" href="'+url+'">');
  }
  const head = html.slice(0,start).replace('</head>',preloads.join('\n')+'\n</head>');
  return head+'<link rel="stylesheet" href="'+styles+'">\n<script src="'+logic+'"></script>\n'+rest+html.slice(end);
}

export function stage(src, dest) {
  if (existsSync(dest) || dest.startsWith(src + sep)) throw Error('Use um destino novo, fora do repositório');
  const otherPages = [];
  cpSync(src,dest,{recursive:true,filter(file) {
    const path = relative(src,file);
    if (!path) return true;
    if (!isPublic(path)) return false;
    const stat = lstatSync(file);
    if (stat.isFile() && /\.html$/i.test(path) && !routes.has(path)) otherPages.push(path);
    if (stat.isSymbolicLink()) throw Error('Link simbólico no pacote: ' + path);
    if (stat.isFile() && /\.(?:[cm]?js|html?|json|css|txt|xml|svg|webmanifest)$/i.test(path))
      checkBundle(readFileSync(file,'utf8'),path);
    return true;
  }});
  for (const name of otherPages) {
    const path = resolve(dest,name);
    writeFileSync(path,withSiteHead(readFileSync(path,'utf8')));
  }
  for (const name of routes) {
    const path = resolve(dest,name);
    if (!existsSync(path) && name !== 'index.html') continue;
    let page = readFileSync(path,'utf8');
    if (name === 'index.html') {
      const {index, reading} = splitReadingMode(page);
      writeFileSync(resolve(dest,'modo-leitura.html'),protect(reading,'modo-leitura.html'));
      page = packStartup(index,
        file => readFileSync(resolve(dest,file),'utf8'),
        (file,content) => writeFileSync(resolve(dest,file),content));
    }
    writeFileSync(path,protect(page,name));
  }
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  stage(process.cwd(),resolve(process.argv[2]));
}
