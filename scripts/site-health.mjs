// Auditoria de layout na versão publicada. Somente leitura; nenhuma conta ou dado é alterado.
import {chromium,webkit,devices} from 'playwright';
import fs from 'node:fs/promises';
const legacy='https://uentzoul.github.io/estudos-uentzoul/';
const url=process.env.SITE_URL&&process.env.SITE_URL!==legacy?process.env.SITE_URL:'https://estudospsico.com.br/';
// O log público identifica a etapa e o tipo de recurso, sem imprimir textos de conta ou parâmetros.
function resource(source){
 try{
  const u=new URL(source);
  if(u.origin===new URL(url).origin&&/^\/[a-z0-9_./-]+\.(?:html|css|js|woff2?|png|jpg|webp|svg|json|ico)$/i.test(u.pathname))return u.pathname;
  if(u.hostname.endsWith('.supabase.co'))return 'supabase.co';
  return u.protocol==='https:'||u.protocol==='http:'?u.hostname:u.protocol;
 }catch{return 'página'}
}
function consoleKind(message){
 const kind=message.match(/\b(?:CORS|Content Security Policy|CSP|ERR_[A-Z_]+|Failed to fetch|Failed to load resource|[45]\d\d|TypeError|ReferenceError|SyntaxError|WebSocket|favicon|font|blocked|timeout)\b/i);
 return kind?.[0]||'mensagem de erro';
}
const results=[]; const errors=[];
await fs.mkdir('site-health-artifacts',{recursive:true});
const chromiumBrowser=await chromium.launch({headless:true});
const webkitBrowser=await webkit.launch({headless:true});
const profiles=[
  {name:'desktop',viewport:{width:1440,height:900}},
  {name:'tablet',viewport:{width:768,height:1024},isMobile:true,hasTouch:true},
  {name:'iphone',engine:'webkit',...devices['iPhone 13']},
  {name:'android',...devices['Pixel 7']}
];
for(const profile of profiles){
 const {name,engine,...settings}=profile;
 const browser=engine==='webkit'?webkitBrowser:chromiumBrowser;
 const ctx=await browser.newContext({...settings,serviceWorkers:'block'});
 const page=await ctx.newPage();
 // Marca exclusivamente os navegadores desta auditoria antes dos scripts do site.
 // O LOG consulta a execução confirmada pelo GitHub, em vez de contar um visitante.
 await page.addInitScript(() => {
  Object.defineProperty(window,'__uentzoulSiteHealthAudit',{value:true,configurable:false});
 });
 const row={device:name,url,status:'unknown',checks:[],warnings:[],errors:[]};
 page.on('pageerror',err=>row.errors.push('JavaScript: '+String(err.message).slice(0,250)));
 let step='início';
 const signals=new Set();
 page.on('console',msg=>{
  if(msg.type()!=='error')return;
  row.warnings.push('Console: '+msg.text().slice(0,220));
  signals.add(step+' • '+consoleKind(msg.text())+' • '+resource(msg.location().url));
 });
 page.on('requestfailed',req=>{
  const reason=req.failure()?.errorText||'';
  if(/ABORT|cancel/i.test(reason))return;
  signals.add(step+' • '+req.resourceType()+' • '+consoleKind(reason)+' • '+resource(req.url()));
 });
 page.on('response',res=>{
  if(res.status()<400)return;
  signals.add(step+' • HTTP '+res.status()+' • '+res.request().resourceType()+' • '+resource(res.url()));
  if(new URL(res.url()).origin===new URL(url).origin)row.warnings.push('HTTP '+res.status()+': '+resource(res.url()));
 });
 try{
  const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
  await page.locator('html.app-ready #homeCourses').waitFor({state:'visible',timeout:15000});
  row.http=res?.status()||null;
  if(!res?.ok())row.errors.push('Página principal retornou HTTP '+row.http);
  const layout=await page.evaluate(()=>{
   const vw=document.documentElement.clientWidth;
   const root=document.documentElement;
   const shown=el=>{
     // Os controles da gaveta móvel fechada não são conteúdo fora da tela.
     if(el.closest('[hidden],[inert],[aria-hidden="true"]'))return false;
     for(let parent=el;parent;parent=parent.parentElement){
       const s=getComputedStyle(parent);
       if(s.display==='none'||s.visibility==='hidden')return false;
     }
     const r=el.getBoundingClientRect();return r.width>0&&r.height>0;
   };
   const offenders=[...document.querySelectorAll('main,nav,header,section,article,button,input,textarea,select,[role="textbox"],.panel,.modal,.card')].filter(shown).filter(el=>{const r=el.getBoundingClientRect();return r.right>vw+8||r.left< -8}).slice(0,12).map(el=>({tag:el.tagName,id:el.id||'',className:String(el.className||'').slice(0,70),left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right)}));
   const inputs=[...document.querySelectorAll('textarea,input,[contenteditable="true"]')].filter(shown).map(el=>{const r=el.getBoundingClientRect();return {tag:el.tagName,width:Math.round(r.width),right:Math.round(r.right),left:Math.round(r.left)}});
   return {title:document.title,viewport:vw,scrollWidth:root.scrollWidth,bodyWidth:document.body.scrollWidth,hasMain:!!document.querySelector('main,#main'),offenders,inputs};
  });
  row.layout=layout;
  if(!layout.hasMain)row.errors.push('Área principal ausente');
  if(layout.scrollWidth>layout.viewport+10)row.errors.push('Rolagem horizontal: '+layout.scrollWidth+'px / '+layout.viewport+'px');
  if(layout.offenders.length)row.warnings.push('Elementos fora do viewport: '+JSON.stringify(layout.offenders));
  if(!layout.title)row.warnings.push('Título da página ausente');
  // O botão legado só serve ao roteamento interno; nunca aparece no menu.
  const notebook=page.locator('#navCadernoPreview');
  if(await notebook.count()){
    const hidden=await notebook.evaluate(el=>el.hidden&&getComputedStyle(el).display==='none'&&el.getAttribute('aria-hidden')==='true');
    if(!hidden)row.errors.push('Atalho legado do Caderno reapareceu na navegação '+name);
    if((name==='iphone'||name==='android')&&await page.locator('#uentzoulCadernoFrame').count())row.errors.push('Caderno aberto no celular');
  }
  if(!await page.locator('#nav [data-page="workspace"]').count())row.errors.push('Meu Espaço ausente da navegação');
  row.checks.push('notebook-hidden');
  // A auditoria deve testar a gaveta real no celular, não pular as abas ocultas.
  // Nenhum destes cliques envia formulário ou altera dados de usuários.
  // Conferir a primeira abertura do menu e o retorno real ao Início depois da Ajuda.
  const sections=['home','books','calendar','workspace','messages','settings','help','home'];
  const mobileMenu=page.locator('#pmMobileMenuToggle');
  const mobile=await mobileMenu.count()>0&&await mobileMenu.isVisible();
  for(const section of sections){
    const el=page.locator('#nav [data-page="'+section+'"]');
    step=section;
    if(!await el.count()){row.warnings.push('Aba '+section+' ausente na navegação');continue}
    let action='abrir menu';
    try{
      if(mobile){
        await mobileMenu.click({timeout:3500});
        action='exibir menu';
        await page.locator('body.pm-mobile-menu-open').waitFor({state:'attached',timeout:3500});
      }
      if(!await el.first().isVisible()){
        row.warnings.push('Aba '+section+' não ficou visível na navegação');
        continue;
      }
      action='selecionar aba';
      await el.first().click({timeout:3500});
      action='mostrar destino';
      await page.locator('html[data-pm-route="'+section+'"] #main').waitFor({state:'visible',timeout:4500});
      if(section==='home')await page.locator('#homeCourses .course-card').first().waitFor({state:'visible',timeout:4500});
      if(section==='workspace')await page.locator('#psicoWorkspaceFrame').waitFor({state:'visible',timeout:4500});
      await page.waitForTimeout(300);
      const h=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth}));
      if(h.scroll>h.width+10)row.warnings.push('Rolagem horizontal em '+section+': '+h.scroll+'/'+h.width);
      if(mobile&&await page.locator('body.pm-mobile-menu-open').count())
        row.warnings.push('Menu não fechou ao selecionar '+section);
      row.checks.push(section);
    }catch(e){
      row.warnings.push('Não foi possível abrir '+section+' ao tentar '+action+': '+String(e.message).slice(0,120));
    }finally{
      if(mobile&&await page.locator('body.pm-mobile-menu-open').count())
        await mobileMenu.click({timeout:1500}).catch(()=>{});
    }
  }
  if(!row.checks.length)row.errors.push('Nenhuma aba pública foi verificada pela navegação');
  row.status=row.errors.length?'critical':row.warnings.length?'warning':'ok';
  await page.screenshot({path:'site-health-artifacts/'+name+'.png',fullPage:true,timeout:15000}).catch(()=>{});
 }catch(err){row.status='critical';row.errors.push(String(err.message).slice(0,400))}
 const layoutWarnings=row.warnings.filter(s=>!s.startsWith('Console:')&&!s.startsWith('HTTP ')).map(s=>s.split(': ')[0]);
 const offenders=(row.layout?.offenders||[]).map(o=>[o.tag,o.className.replace(/[^a-zA-Z0-9 _-]/g,''),o.left,o.right]);
 console.log(JSON.stringify({device:name,status:row.status,checks:row.checks,layoutWarnings,offenders,signals:[...signals].slice(0,18)}));
 results.push(row); await ctx.close();
}
await chromiumBrowser.close();
await webkitBrowser.close();
const report={checkedAt:new Date().toISOString(),url,profiles:results,summary:{critical:results.filter(x=>x.status==='critical').length,warning:results.filter(x=>x.status==='warning').length,ok:results.filter(x=>x.status==='ok').length}};
await fs.writeFile('site-health-artifacts/report.json',JSON.stringify(report,null,2));
await fs.writeFile('site-health-artifacts/summary.md','# Saúde do Site\n\n'+results.map(r=>'- '+r.device+': '+r.status+' — '+[...r.errors,...r.warnings].slice(0,4).join(' | ')).join('\n')+'\n');
console.log(JSON.stringify(report.summary));
if(report.summary.critical)process.exitCode=1;
