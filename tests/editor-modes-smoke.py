"""Browser checks for editor identities. Local fake account; no production data or cloud writes."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"
OUT = Path("qa-artifacts/editors")
OUT.mkdir(parents=True, exist_ok=True)
MODES = ["docs", "word", "canva", "powerpoint", "google"]
RESULTS = []
PARENT = """<!doctype html><html data-theme="light"><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0"><script>
window.uentzoulAIAuth={user:()=>({id:"qa-editors",is_anonymous:false}),client:()=>null};
</script><iframe name="editor" id="psicoWorkspaceFrame" style="width:100vw;height:100dvh;border:0" src="/meu-espaco.html"></iframe></body></html>"""

def local_page(ctx, theme):
    page = ctx.new_page()
    page.set_default_timeout(7000)
    page.route("**/__editor_audit__", lambda route: route.fulfill(
        status=200, content_type="text/html", body=PARENT.replace('data-theme="light"', 'data-theme="'+theme+'"')))
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(BASE + "/__editor_audit__", wait_until="domcontentloaded")
    page.frame_locator('iframe[name="editor"]').locator(".ws-studio").wait_for()
    frame = page.locator('iframe[name="editor"]').element_handle().content_frame()
    assert frame is not None
    frame.locator(".ws-studio").wait_for()
    return page, frame, errors

def click(f, selector):
    f.locator(selector).first.click()

def shown(f, selector):
    f.locator(selector).first.wait_for(state="visible")

def pick(f, selector, value):
    f.locator(selector).first.select_option(value)

def select_text(f, selector):
    f.locator(selector).first.evaluate("""el=>{el.focus();const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);document.dispatchEvent(new Event('selectionchange'))}""")

def switch(f, kind, mode):
    pick(f, 'select[data-ps-editor-ui="'+kind+'"]', mode)
    shown(f, ('#verso' if kind == 'doc' else '#deckStudio')+'[data-editor-ui="'+mode+'"]')

def screenshot(page, name):
    page.screenshot(path=str(OUT / (name+".png")), animations="disabled")

def geometry(f, selector):
    return f.locator(selector).first.evaluate("""el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,iw:innerWidth,ih:innerHeight}}""")

def check_visible_in_viewport(f, selector):
    g = geometry(f, selector)
    assert g["w"] > 0 and g["h"] > 0 and g["x"] >= -2 and g["x"]+g["w"] <= g["iw"]+2, (selector, g)

def close_dialog(f):
    if f.locator("#dialog[open]").count():
        f.locator("#dialog").press("Escape")
        f.locator("#dialog[open]").wait_for(state="hidden")

def docs_menu(f, tab, action=None):
    click(f, '.v-tabs [data-v-tab="'+tab+'"]')
    shown(f, "#vMenu")
    assert f.locator("#vMenu button, #vMenu summary, #vMenu select").count() > 0, tab
    if action:
        click(f, "#vMenu "+action)
    else:
        click(f, '.v-tabs [data-v-tab="'+tab+'"]')

def google_menu(f, tab, action=None):
    click(f, '[data-ps-deck-tab="'+tab+'"]')
    shown(f, "#psOfficeMenu")
    assert f.locator("#psOfficeMenu button").count() > 0, tab
    if action:
        click(f, "#psOfficeMenu "+action)
    else:
        f.locator("#psOfficeMenu button").first.press("Escape")

def phone_fixture(ctx, mode):
    # Use existing documents and presentations under the same local fake account.
    ctx.add_init_script("""(() => {
      if (location.pathname !== '/meu-espaco.html') return;
      const mode = """ + json.dumps(mode) + """;
      const kind = ['docs','word'].includes(mode) ? 'doc' : 'deck';
      localStorage.setItem('psico-editor-ui-v1:'+kind+':qa-editors', mode);
      const key='psicoteca_workspace_v1:qa-editors';
      if (localStorage.getItem(key)) return;
      const slides=['Aprendizagem','Memória'].map((text,i)=>({
        id:'s'+i,bg:'#ffffff',objects:[{kind:'text',id:'obj'+i,html:text,x:10,y:20,w:80,h:40,color:'#282139',size:6}]
      }));
      localStorage.setItem(key,JSON.stringify([{id:'fixture',kind,title:'Revisão de Psicologia',
        updated:Date.now(),slides:kind==='deck'?slides:[],html:kind==='doc'?'<p>Memória</p>':''}]));
    })()""")

def phone_checks(page, f, mode, device, report):
    for tool in ('notebook','study'):
        b=f.locator('[data-do="'+tool+'"]')
        assert b.is_disabled() and 'tablet' in b.inner_text().lower()
    report.append("Caderno e Modo Aula indicam a restrição de aparelho")
    key="localStorage.getItem('psicoteca_workspace_v1:qa-editors')"
    original=f.evaluate(key)
    assert original
    if mode in ('docs','word'):
        click(f, '[data-do="library-doc"]')
        click(f, '[data-open="fixture"]')
        shown(f, '#verso[data-editor-ui="'+mode+'"]')
        assert not f.locator('select[data-ps-editor-ui="doc"]').is_visible()
        click(f, '[data-v="phone-edit"]')
        shown(f, '#vRibbon')
        f.locator('#page').fill('Memória e atenção')
        select_text(f,'#page')
        click(f,'#vRibbon [data-cmd="bold"]')
        assert f.locator("#page b,#page strong,#page [style*='font-weight']").count()>0
        screenshot(page,device+"-"+mode)
        click(f,'[data-v="phone-done"]')
        shown(f,'[data-v="phone-edit"]')
        assert 'Memória e atenção' in f.locator('#page').inner_text()
        report.append("edição simples e negrito sem trocar a interface")
    else:
        click(f, '[data-do="library-deck"]')
        shown(f, '[data-open="fixture"]')
        assert f.locator('[data-do="new-deck"], #draftFromText').count()==0
        click(f, '[data-open="fixture"]')
        shown(f,'.ws-reader-slides')
        assert f.locator('.reader-frame').count()==2
        assert f.locator('#deckStudio,.ws-reader [contenteditable=true]').count()==0
        check_visible_in_viewport(f,'.reader-frame')
        assert 'Memória' in f.locator('.ws-reader-slides').inner_text()
        screenshot(page,device+"-"+mode)
        click(f,'[data-rh="open"]')
        shown(f,'#psRehearsal')
        click(f,'[data-rh="close"]')
        f.locator('#psRehearsal').wait_for(state='detached')
        click(f,'.ws-reader-header [data-do="library-deck"]')
        shown(f, '[data-open="fixture"]')
        assert f.evaluate(key)==original
        report.append("leitura e sala de ensaio sem gravação da apresentação")

def doc_checks(page, f, mode, device, report):
    click(f, '[data-do="library-doc"]')
    click(f, '[data-do="new-doc"]')
    shown(f, "#page")
    switch(f, "doc", mode)
    check_visible_in_viewport(f, 'select[data-ps-editor-ui="doc"]')
    f.locator("#page").fill("Auditoria Psicoteca")
    select_text(f, "#page")
    click(f, '#vRibbon [data-cmd="bold"]')
    assert f.locator("#page b,#page strong,#page [style*='font-weight']").count() > 0
    report.append("texto e negrito")
    initial = f.locator("#page").inner_html()
    switch(f, "doc", "word" if mode == "docs" else "docs")
    assert f.locator("#page").inner_html() == initial
    switch(f, "doc", mode)
    assert f.locator("#page").inner_html() == initial
    report.append("troca sem perder texto e formatação")
    select_text(f, "#page")
    click(f, '#vRibbon [data-v="comment"]')
    shown(f, "#psCommentText")
    f.locator("#psCommentText").fill("Comentário de teste")
    click(f, "#psSaveComment")
    assert f.locator('#page mark[data-v-comment="Comentário de teste"]').count() == 1
    report.append("comentário salvo no documento")
    if mode == "docs":
        for tab in ["file","home","view","insert","format","review","layout","help"]:
            docs_menu(f, tab)
        report.append("oito menus com comandos")
        docs_menu(f, "insert", '[data-v="table"]')
        shown(f, "#vTableRows")
        f.locator("#vTableRows").fill("2")
        f.locator("#vTableCols").fill("2")
        click(f, '#dialog [data-v="table-confirm"]')
        assert f.locator("#page table tr").count() == 2
        report.append("tabela 2×2")
        docs_menu(f, "review", '[data-v="count"]')
        shown(f, "#dialog[open]")
        close_dialog(f)
    else:
        for tab in ["home","insert","design","layout","review","view","help"]:
            click(f, '[data-v-tab="'+tab+'"].v-tab')
            assert f.locator("#vRibbon .ps-office-group").count() > 0, tab
            assert f.locator("#vRibbon button, #vRibbon select").count() > 0, tab
        report.append("sete faixas com comandos")
        click(f, '.v-tabs [data-v-tab="layout"]')
        click(f, '#vRibbon [data-v="landscape"]')
        assert "Paisagem" in f.locator("#vDimensions").inner_text()
        report.append("orientação da página")
        click(f, '.v-tabs [data-v-tab="insert"]')
        click(f, '#vRibbon [data-v="table"]')
        shown(f, "#vTableRows")
        click(f, '#dialog [data-v="table-confirm"]')
        assert f.locator("#page table").count() == 1
        report.append("inserção de tabela")
    screenshot(page, device+"-"+mode)
    f.locator("#page").evaluate("""el => { el.innerHTML = Array.from({length: 95}, (_, i) => '<p>Parágrafo '+(i+1)+': texto para testar a paginação automática.</p>').join(''); el.dispatchEvent(new InputEvent('input', {bubbles:true, inputType:'insertFromPaste'})); }""")
    f.wait_for_function("document.querySelectorAll('#page > .v-doc-page').length > 1")
    assert f.locator("#page > .v-doc-page").evaluate_all("els => els.every(el => Math.abs(el.offsetHeight - els[0].offsetHeight) <= 1)")
    assert "Parágrafo 95" in f.locator("#page").inner_text()
    f.locator("#page").fill("Texto curto")
    f.wait_for_function("document.querySelectorAll('#page > .v-doc-page').length === 1")
    report.append("paginação automática e remoção de folhas excedentes")

def deck_checks(page, f, mode, device, report):
    click(f, '[data-do="library-deck"]')
    click(f, '[data-do="new-deck"]')
    shown(f, "#slide")
    switch(f, "deck", mode)
    check_visible_in_viewport(f, 'select[data-ps-editor-ui="deck"]')
    txt = f.locator("#slide .objtext").first
    txt.fill("Psicologia")
    before = txt.inner_text()
    switch(f, "deck", "powerpoint" if mode == "canva" else "canva")
    assert f.locator("#slide .objtext").first.inner_text() == before
    switch(f, "deck", mode)
    assert f.locator("#slide .objtext").first.inner_text() == before
    report.append("troca sem perder conteúdo")
    if mode == "canva" and device == "desktop":
        click(f, '[data-do="add-slide"]')
        f.locator("#slide .objtext").first.fill("Memória e aprendizagem")
        # Switch within the debounce window, retaining existing thumbnails and edits.
        navigation = f.evaluate("""() => {
          const rail=document.getElementById('rail');
          const first=rail.querySelector('[data-slide="0"]');
          const second=rail.querySelector('[data-slide="1"]');
          const gap=rail.querySelector('.cv-rail-gap');
          const field=document.querySelector('#slide .objtext');
          field.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText'}));
          first.click();
          const firstText=document.querySelector('#slide .objtext').textContent;
          const selected=first.getAttribute('aria-current')==='true' &&
            second.getAttribute('aria-current')==='false';
          const preview=second.querySelector('.deck-mini').textContent;
          second.click();
          return {retained:first===rail.querySelector('[data-slide="0"]') &&
            second===rail.querySelector('[data-slide="1"]') &&
            gap===rail.querySelector('.cv-rail-gap'), selected, firstText, preview,
            secondText:document.querySelector('#slide .objtext').textContent,
            current:second.getAttribute('aria-current')};
        }""")
        assert navigation["retained"] and navigation["selected"], navigation
        assert navigation["firstText"] == "Psicologia", navigation
        assert "Memória e aprendizagem" in navigation["preview"], navigation
        assert navigation["secondText"] == "Memória e aprendizagem", navigation
        assert navigation["current"] == "true", navigation
        report.append("navegação reaproveita miniaturas e preserva alterações pendentes")
        click(f, '[data-rh="open"]')
        shown(f, "#psRehearsal")
        f.locator('input[name="rhMode"][value="manual"]').check()
        f.locator("#rhTarget").fill("3")
        click(f, '[data-rh="start"]')
        shown(f, "#rhTotal")
        shown(f, ".rh-room-art")
        f.locator(".rh-stage-top [data-rh=panel]").click()
        assert not f.locator("#rhPanel").is_visible()
        f.locator(".rh-stage-top [data-rh=panel]").click()
        assert f.locator("#rhPanel").is_visible()
        f.locator("#rhTranscript").fill("Psicologia, né.")
        click(f, '[data-rh="next"]')
        f.locator("#rhTranscript").fill("A memória ajuda a aprendizagem.")
        click(f, '[data-rh="pause"]')
        assert f.locator("#rhTimeState").inner_text() == "Pausado"
        click(f, '[data-rh="pause"]')
        click(f, '[data-rh="finish"]')
        shown(f, ".rh-report")
        assert "Observações sobre a fala" in f.locator(".rh-report").inner_text()
        assert "Correspondência" not in f.locator(".rh-report").inner_text()
        assert f.locator(".rh-metrics").count() == 0
        screenshot(page, device+"-ensaio-relatorio")
        click(f, '[data-rh="questions"]')
        shown(f, ".rh-question-title")
        f.locator("#rhTranscript").fill("A memória participa da aprendizagem.")
        click(f, '[data-rh="check-answer"]')
        shown(f, "#rhFeedback")
        click(f, '[data-rh="end"]')
        shown(f, ".rh-end")
        click(f, '[data-rh="report"]')
        click(f, '[data-rh="close"]')
        click(f, '[data-rh="discard"]')
        assert f.locator("#psRehearsal").count() == 0
        assert f.locator("#rail [data-slide]").count() == 2
        assert f.locator("#slide .objtext").first.inner_text() == "Memória e aprendizagem"
        report.append("ensaio completo, relatório, banca e preservação dos slides")
        f.evaluate("""() => {
          window.__rhVoice = [];
          window.SpeechRecognition = class {
            constructor(){window.__rhVoice.push(this)}
            start(){this.onstart?.()}
            abort(){this.aborted=true}
            emit(text){const r=[{transcript:text}];r.isFinal=true;this.onresult?.({resultIndex:0,results:[r]})}
          };
        }""")
        click(f, '[data-rh="open"]')
        f.locator('input[name="rhMode"][value="voice"]').check()
        click(f, '[data-rh="start"]')
        f.evaluate("window.__rhVoice.at(-1).emit('Primeira página')")
        assert "Primeira página" in f.locator("#rhTranscript").input_value()
        click(f, '[data-rh="next"]')
        assert f.evaluate("window.__rhVoice[0].aborted") is True
        f.evaluate("window.__rhVoice[0].emit('Não deve aparecer')")
        f.evaluate("window.__rhVoice.at(-1).emit('Segunda página')")
        assert f.locator("#rhTranscript").input_value() == "Segunda página"
        click(f, '[data-rh="finish"]')
        assert "Observações sobre a fala" in f.locator(".rh-report").inner_text()
        assert f.locator(".rh-metrics").count() == 0
        click(f, '[data-rh="close"]')
        click(f, '[data-rh="discard"]')
        report.append("reconhecimento simulado: separação por slide e encerramento do microfone")
    if mode == "canva":
        click(f, '[data-ps-canva-file]')
        shown(f, "#psOfficeMenu")
        click(f, '#psOfficeMenu [data-ps-deck-action="save"]')
        assert f.locator("#psOfficeMenu").count() == 0
        report.append("menu Arquivo e salvar")
        for pane in ["elements","text","uploads","tools","projects"]:
            click(f, '[data-cv-pane="'+pane+'"]')
            shown(f, "#cvPanel")
            assert f.locator("#cvPanel .cv-panel-body").inner_text().strip(), pane
            click(f, '[data-cv-pane-close]')
        report.append("cinco painéis")
        click(f, '[data-cv-pane="text"]')
        n = f.locator("#slide .slideobject").count()
        click(f, '[data-cv-text="title"]')
        assert f.locator("#slide .slideobject").count() == n+1
        click(f, '[data-cv-pane-close]')
        report.append("inserção de texto")
        click(f, '[data-cv-pane="tools"]')
        click(f, '#cvPanel [data-ps-deck-action="notes"]')
        shown(f, "#psSlideNotes")
        f.locator("#psSlideNotes").fill("Nota de teste")
        click(f, "#psSaveNotes")
        click(f, '#cvPanel [data-ps-deck-action="notes"]')
        assert f.locator("#psSlideNotes").input_value() == "Nota de teste"
        close_dialog(f)
        report.append("notas salvas e reabertas")
        click(f, '[data-cv-pane-close]')
        click(f, '[data-cv-pane="design"]')
    elif mode == "powerpoint":
        for tab in ["home","insert","design","transition","animation","present","review","view"]:
            click(f, '[data-ps-deck-tab="'+tab+'"]')
            assert f.locator("#deckRibbon .ps-office-group").count() > 0, tab
            assert f.locator("#deckRibbon button, #deckRibbon select").count() > 0, tab
        report.append("oito faixas com comandos")
        click(f, '[data-ps-deck-tab="transition"]')
        pick(f, '#deckRibbon [data-dm="effect"]', "fade")
        assert f.locator('#deckRibbon [data-dm="effect"]').input_value() == "fade"
        report.append("transição configurável")
        click(f, '[data-ps-deck-tab="home"]')
        click(f, '#deckRibbon [data-do="add-slide"]')
        assert f.locator("#rail [data-slide]").count() == 2
        report.append("novo slide")
        click(f, '[data-ps-deck-tab="design"]')
        click(f, '#deckRibbon [data-ps-deck-action="background"]')
        shown(f, "#psBgColor")
        click(f, '#dialog [data-ps-bg="#ece8fa"]')
        click(f, "#psBgApply")
        assert f.locator("#slide").evaluate("el=>getComputedStyle(el).backgroundColor") == "rgb(236, 232, 250)"
        report.append("cor de fundo aplicada")
        click(f, '#deckRibbon [data-ps-deck-action="design"]')
    else:
        for tab in ["file","edit","view","insert","slide","format","arrange","tools","help"]:
            google_menu(f, tab)
        report.append("nove menus com comandos")
        google_menu(f, "slide", '[data-do="add-slide"]')
        assert f.locator("#rail [data-slide]").count() == 2
        report.append("novo slide")
        google_menu(f, "slide", '[data-ps-deck-action="background"]')
        shown(f, "#psBgColor")
        click(f, '#dialog [data-ps-bg="#ece8fa"]')
        click(f, "#psBgApply")
        assert f.locator("#slide").evaluate("el=>getComputedStyle(el).backgroundColor") == "rgb(236, 232, 250)"
        report.append("cor de fundo aplicada")
        google_menu(f, "slide", '[data-ps-deck-action="design"]')
    shown(f, "#cvDesignGallery")
    assert f.locator("#cvCanvaCategory [data-cv-topic]").count() == 3
    shown(f, "#cvDesignResults .cv-design-pagination")
    f.locator("#dialog").evaluate("async el=>{await Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{})))}")
    g1=geometry(f,"#cvDesignResults .cv-design-pagination")
    f.locator(".cv-design-scroll").evaluate("el=>el.scrollTop=el.scrollHeight")
    g2=geometry(f,"#cvDesignResults .cv-design-pagination")
    assert abs(g1["y"]-g2["y"]) <= 1, (g1,g2)
    screenshot(page, device+"-"+mode+"-galeria")
    if mode=="canva" and device=="desktop":
        # Conferir a ligação visual sem solicitar arquivos de contas reais.
        shown(f, 'img[data-pt-static]')
        click(f, '[data-cv-topic=""]')
        seen=set()
        catalog=json.loads(Path("assets/canva-catalog/catalog.json").read_text())["items"]
        expected={x["id"]:x["preview"] for x in catalog if not x.get("duplicateOf") and x.get("preview")}
        for _ in range(len(catalog)+1):
            rows=f.evaluate("""()=>[...document.querySelectorAll('#cvDesignResults .pt-card')].map(n=>[
              n.querySelector('img').dataset.ptThumb,n.querySelector('img').getAttribute('src'),
              [...n.querySelectorAll('[data-pt-drive]')].map(b=>b.dataset.ptDrive)])""")
            assert rows
            for key,src,buttons in rows:
                assert key not in seen and buttons==[key,key]
                assert src.split('?')[0].endswith('/'+expected[key])
                seen.add(key)
            forward=f.locator('[data-pt-page="1"]')
            if forward.is_disabled():
                break
            forward.evaluate('el=>el.click()')
        assert seen==set(expected)
        report.append(f"{len(seen)} prévias associadas aos respectivos controles de importação")

    close_dialog(f)
    report.append("galeria compartilhada e paginação fora da rolagem")
    screenshot(page, device+"-"+mode)

def study_checks(browser):
    ctx=browser.new_context(viewport={"width":1440,"height":900})
    ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(BASE) or route.request.url.startswith(("data:", "blob:")) else route.abort())
    page=ctx.new_page()
    errors=[]
    page.on("pageerror",lambda err:errors.append(str(err)))
    page.route("**/__study_audit__",lambda route:route.fulfill(status=200,content_type="text/html",body="""<!doctype html><html data-theme="dark"><head><meta charset="utf-8"></head><body>
    <script>
    window.uentzoulAIAuth={user:()=>({id:'qa-study',is_anonymous:false}),client:()=>null};
    window.PSICO_ACADEMIC_ACCESS={verified:()=>false};window.PSICO_NOTEBOOK_IS_PHONE=()=>false;
    // PDF.js API fixture: checks layout and interactions, not decoding of a real PDF.
    window.pdfjsLib={GlobalWorkerOptions:{},getDocument:()=>({destroy(){},promise:Promise.resolve({numPages:3,destroy(){},getPage:async i=>({getTextContent:async()=>({items:[{str:i===2?"Memória de trabalho é um processo.":"Outra página."}]}),getViewport:({scale})=>({width:960*scale,height:540*scale}),render:({canvasContext})=>{canvasContext.fillStyle='#fafafa';canvasContext.fillRect(0,0,canvasContext.canvas.width,canvasContext.canvas.height);return {promise:Promise.resolve(),cancel(){}}}})})})};
    </script><script src="/psico-study.js"></script><script>
    PSICO_STUDY.configure({context:()=>({semester:'2026/2',subjects:{familia:'Psicologia da Família',tcc:'TCC'}}),materials:()=>[],resolve:async()=>{throw Error('no access')}});
    </script><button id="start" onclick="PSICO_STUDY.open('class')">Abrir aula</button><div id="lab"></div>
    </body></html>"""))
    report=[]
    try:
        page.goto(BASE+"/__study_audit__",wait_until="domcontentloaded")
        page.locator("#start").click()
        page.locator("#psStudyDialog[open]").wait_for()
        nb=page.frame_locator(".st-frame")
        nb.locator('[data-nb-shelf-book]').first.wait_for(state="visible")
        nb.get_by_role("button",name="Abrir Psicologia da Família",exact=True).click()
        nb.locator("#nbWorkspace").wait_for(state="visible")
        assert "Família" in nb.locator("#nbBookHeading").inner_text()
        assert page.locator("[data-st=subject]").is_enabled()
        page.locator("[data-st=subject]").select_option("familia")
        rail=nb.locator("#nbPageRail")
        rail_toggle=nb.locator('[data-nb-action="toggleRail"]')
        assert rail_toggle.get_attribute("aria-expanded")=="false"
        # A folha deve ter margem visível dos dois lados.
        nb.locator("#nbSheet").evaluate("""el=>new Promise((resolve,reject)=>{
          let count=0;const wait=()=>{const r=el.getBoundingClientRect(),v=el.closest('.nb-view').getBoundingClientRect();
            if(r.left-v.left>=16 && v.right-r.right>=16)resolve(true);
            else if(++count>100)reject(Error('Folha sem respiro: '+JSON.stringify([r.left-v.left,v.right-r.right])));
            else setTimeout(wait,40)};wait()})""")
        rail_toggle.click()
        assert rail_toggle.get_attribute("aria-expanded")=="true"
        assert "is-open" in rail.get_attribute("class")
        rail_toggle.click()
        assert rail_toggle.get_attribute("aria-expanded")=="false"
        report.append("estante e filtro independentes; folhas fechadas e margem visível no caderno")
        assert "Vincule" in page.locator("[data-st=material]").inner_text()
        report.append("caderno real da disciplina e materiais protegidos")
        page.locator('[data-st=file]').set_input_files({"name":"aula.pdf","mimeType":"application/pdf","buffer":b"%PDF-1.4"})
        page.locator(".st-paper canvas").wait_for()
        assert "1 de 3" in page.locator(".st-page").inner_text()
        slide=page.locator(".st-paper canvas").bounding_box()
        viewport=page.locator(".st-view").bounding_box()
        assert slide and viewport and slide["width"]<viewport["width"] and slide["height"]<viewport["height"]
        assert page.locator(".st-file-title").inner_text()=="aula.pdf"
        # Digitar numa folha real e folhear o material sem tirar o foco.
        nb.locator('[data-nb-action="text"]').click()
        sheet=nb.locator("#nbSheet")
        sheet.click(position={"x":sheet.bounding_box()["width"]*.35,"y":sheet.bounding_box()["height"]*.18})
        editor=nb.locator("#nbEditorText")
        editor.wait_for(state="visible")
        editor.fill("Anotação durante a aula")
        def chord(second):
            page.keyboard.down("ControlLeft")
            page.keyboard.down(second)
            page.keyboard.up(second)
            page.keyboard.up("ControlLeft")
        # Não muda de página ao pressionar, apenas depois de soltar o par.
        page.keyboard.down("ControlLeft")
        page.keyboard.down("AltLeft")
        assert "1 de 3" in page.locator(".st-page").inner_text()
        page.keyboard.up("AltLeft")
        assert "1 de 3" in page.locator(".st-page").inner_text()
        page.keyboard.up("ControlLeft")
        page.wait_for_function("document.querySelector('.st-page').textContent.includes('2 de 3')")
        assert editor.evaluate("el=>el===document.activeElement"), "atalho retirou o foco da escrita"
        assert editor.input_value()=="Anotação durante a aula", "atalho alterou a anotação"
        chord("MetaLeft")
        page.wait_for_function("document.querySelector('.st-page').textContent.includes('1 de 3')")
        assert editor.evaluate("el=>el===document.activeElement")
        # Terceira tecla cancela o acorde; Alt direito não é Alt esquerdo.
        page.keyboard.down("ControlLeft")
        page.keyboard.down("AltLeft")
        page.keyboard.down("ShiftLeft")
        page.keyboard.up("ShiftLeft")
        page.keyboard.up("AltLeft")
        page.keyboard.up("ControlLeft")
        assert "1 de 3" in page.locator(".st-page").inner_text()
        chord("AltRight")
        assert "1 de 3" in page.locator(".st-page").inner_text()
        assert editor.evaluate("el=>el===document.activeElement")
        assert editor.input_value()=="Anotação durante a aula"
        report.append("folhear durante a digitação sem alterar foco ou texto; terceira tecla e Alt direito ignorados")
        before_zoom=nb.locator("#nbZoomText").inner_text()
        nb.locator('[data-nb-action="zoomOut"]').click()
        custom_zoom=nb.locator("#nbZoomText").inner_text()
        assert custom_zoom!=before_zoom
        a=page.locator(".st-material").bounding_box()
        d=page.locator(".st-divider").bounding_box()
        n=page.locator(".st-notebook").bounding_box()
        assert a and d and n and a["x"]+a["width"]<=n["x"]
        assert a["height"]>300 and n["height"]>300
        page.mouse.move(d["x"]+d["width"]/2,d["y"]+d["height"]/2)
        page.mouse.down()
        page.mouse.move(d["x"]+120,d["y"]+d["height"]/2,steps=8)
        page.mouse.up()
        assert page.locator(".st-material").bounding_box()["width"]>a["width"]+50
        page.wait_for_timeout(350)
        assert nb.locator("#nbZoomText").inner_text()==custom_zoom,"redimensionamento restaurou o zoom manual"
        page.locator("[data-st=next]").click()
        page.wait_for_function("document.querySelector('.st-page').textContent.includes('2 de 3')")
        page.locator("[data-st=tools]").click()
        assert not page.locator(".st-material .st-toolbar").first.is_visible()
        assert not nb.locator("#nbTools").is_visible()
        page.locator("[data-st=tools]").click()
        page.locator("[data-st=focus]").click()
        assert not page.locator(".st-notebook").is_visible()
        page.locator("[data-st=focus]").click()
        assert not page.locator(".st-material").is_visible()
        page.locator("[data-st=focus]").click()
        assert page.locator(".st-material").is_visible() and page.locator(".st-notebook").is_visible()
        screenshot(page,"desktop-modo-aula-fixture")
        report.append("divisão redimensionável, zoom manual preservado, slides ajustados à área e controles de foco com leitor simulado")
        click(page,'.st-tabs[data-side=right] [data-study-tool=guide]')
        page.locator('#stQuestion').fill('O que é memória de trabalho?')
        page.locator('#stQuestion').press('Enter')
        click(page,'[data-guide-results] button')
        assert '2 de 3' in page.locator('.st-page').inner_text()
        page.locator('[data-guide-input]').fill('Anotações da aula. Memória e atenção.')
        click(page,'[data-outline]')
        assert 'Memória' in page.locator('[data-notes]').input_value()
        report.append("consulta por conceito e destaques da transcrição")
        assert page.locator('[data-st=close]').count()==2
        page.locator(".st-back[data-st=close]").click()
        page.locator("#psStudyDialog").wait_for(state="detached")
        page.evaluate("document.getElementById('lab').innerHTML=PSICO_STUDY.lab('familia','2026/2')")
        page.locator("[data-st-case-action=next]").click()
        page.wait_for_function("document.querySelectorAll('.st-dialogue .st-turn').length===1")
        page.locator("[data-st-case-action=all]").click()
        page.wait_for_function("document.querySelectorAll('.st-dialogue .st-turn').length===6")
        assert "não é uma transcrição" in page.locator(".st-case").inner_text(), page.locator(".st-case").inner_text()
        screenshot(page,"desktop-laboratorio")
        report.append("diálogo progressivo e aviso de reconstrução")
        assert not errors,errors
        RESULTS.append({"device":"desktop","mode":"study","status":"passed","checks":report,"error":None,"pageerrors":errors})
    except Exception as exc:
        screenshot(page,"desktop-modo-aula-falha")
        RESULTS.append({"device":"desktop","mode":"study","status":"failed","checks":report,"error":repr(exc),"pageerrors":errors})
    finally:
        print(json.dumps(RESULTS[-1],ensure_ascii=False),flush=True)
        ctx.close()

with sync_playwright() as p:
    configs = [
        ("desktop", p.chromium, {"viewport":{"width":1440,"height":900}}, "light"),
        ("android", p.chromium, {**p.devices["Pixel 7"]}, "dark"),
        ("iphone", p.webkit, {**p.devices["iPhone 13"]}, "light"),
    ]
    for device, engine, opts, theme in configs:
        browser=engine.launch(headless=True)
        for mode in MODES:
            ctx=browser.new_context(**opts)
            ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(BASE) or route.request.url.startswith(("data:", "blob:")) else route.abort())
            report=[]; errors=[]; page=None
            try:
                if device != "desktop":
                    phone_fixture(ctx,mode)
                page, frame, errors=local_page(ctx,theme)
                if device != "desktop":
                    phone_checks(page,frame,mode,device,report)
                elif mode in ("docs","word"):
                    doc_checks(page,frame,mode,device,report)
                else:
                    deck_checks(page,frame,mode,device,report)
                assert not errors, errors
                status="passed"
                problem=None
            except Exception as exc:
                status="failed"
                problem=str(exc)
                if page:
                    try: screenshot(page,device+"-"+mode+"-falha")
                    except Exception: pass
            finally:
                RESULTS.append({"device":device,"mode":mode,"status":status,"checks":report,"error":problem,"pageerrors":errors})
                print(json.dumps(RESULTS[-1],ensure_ascii=False),flush=True)
                ctx.close()
        if device=="desktop":
            study_checks(browser)
        browser.close()
(OUT/"resultado.json").write_text(json.dumps(RESULTS,ensure_ascii=False,indent=2),encoding="utf-8")
if any(r["status"]=="failed" for r in RESULTS):
    raise SystemExit(1)
