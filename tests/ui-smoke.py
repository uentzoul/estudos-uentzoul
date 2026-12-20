"""Smoke test do PsicoMoodle: visitante, três semestres, desktop e celulares.
Executado no GitHub Actions com Chromium e WebKit (motor do Safari).
As capturas e o relatório ficam em qa-artifacts/. Não utiliza contas reais.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout
import json
import re
import sys
import time

BASE="http://127.0.0.1:8765/index.html"
OUT=Path("qa-artifacts")
OUT.mkdir(exist_ok=True)
SEMESTERS=("2026/1","2026/2","2027/1")
ERRORS=[]
RESULTS=[]

def record(device,semester,**details):
    RESULTS.append({"device":device,"semester":semester,**details})

def run_case(browser,device,settings,semester):
    issues=[]
    errors=[]
    ctx=browser.new_context(locale="pt-BR",timezone_id="America/Sao_Paulo",**settings)
    # QA: não registrar visitas automatizadas como pessoas reais no Supabase.
    ctx.add_init_script("window.PSICO_VISIT_PATH={status:()=>({qa:true,ready:false})};")
    page=ctx.new_page()
    page.on("pageerror",lambda error: errors.append(str(error)[:350]))
    page.on("console",lambda message: errors.append("Console: "+message.text[:250]) if message.type=="error" else None)
    prefix=device+"_"+semester.replace("/","-")
    subject_opened=False
    n_cards=0
    try:
        page.goto(BASE,wait_until="domcontentloaded",timeout=30000)
        try:
            page.locator(".course-card").first.wait_for(state="visible",timeout=25000)
        except PlaywrightTimeout:
            issues.append("Cartões de disciplinas não ficaram visíveis após carregar")
        # O início abre no terceiro semestre. Usar o seletor para testar a troca também no celular.
        if page.evaluate("window.uentzoulCurrentRoute().semester")!=semester:
            page.locator('#semesterCurrent').evaluate("(button) => button.click()")
            page.locator('#semesterDropdown [data-semester="'+semester+'"]').evaluate("(button) => button.click()")
            page.wait_for_function("s => window.uentzoulCurrentRoute().semester === s",arg=semester,timeout=8000)
        # Marca: medir o cabeçalho real sem interferir no layout nem nas sessões.
        brand=page.evaluate("""() => {
            const visible=e=>e&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0&&getComputedStyle(e).visibility!=='hidden';
            const box=[...document.querySelectorAll('.mobile-identity,#siteSidebar>.logo')].find(e=>visible(e)&&visible(e.querySelector('.psicoteca-brand-mark')));
            if(!box)return null;
            const mark=box.querySelector('.psicoteca-brand-mark'),name=box.querySelector('strong'),svg=mark.querySelector('svg');
            if(!svg||!name)return null;
            const m=mark.getBoundingClientRect(),s=svg.getBoundingClientRect(),n=name.getBoundingClientRect(),b=box.getBoundingClientRect();
            const range=document.createRange();range.selectNodeContents(name);const t=range.getBoundingClientRect();
            return {name:name.textContent,markWidth:m.width,markHeight:m.height,svgWidth:s.width,svgHeight:s.height,wordLeft:t.left,wordRight:t.right,markRight:m.right,containerRight:b.right,viewport:innerWidth,centerGap:Math.abs((m.top+m.bottom)/2-(n.top+n.bottom)/2)};
        }""")
        if not brand:
            issues.append("Marca PsicoTeca não encontrada no cabeçalho visível")
        elif brand["name"]!="PsicoTeca" or abs(brand["svgWidth"]-brand["svgHeight"])>1 or brand["wordLeft"]<brand["markRight"]-1 or brand["wordRight"]>min(brand["containerRight"],brand["viewport"])+1:
            issues.append("Marca cortada, sobreposta ou deformada: "+str(brand))
        # Início: mesmos painéis, com a rotina preenchida apenas no período atual.
        for selector in (".home-daily",".home-schedule",".home-reading",".home-daily .pt-news"):
            panel=page.locator(selector)
            if panel.count()!=1 or not panel.is_visible():
                issues.append("Painel ausente ou duplicado em "+semester+": "+selector)
        if semester!="2027/1":
            if page.locator('.home-daily[data-home-archive="true"]').count()!=1 or page.locator(".home-daily :is(.home-class-block,.home-time-plot,.home-reading-row,.home-reading-add)").count():
                issues.append("Semestre anterior com dados da rotina atual: "+semester)
        if page.locator('#nav [data-page="settings"]').count()!=1 or page.locator('#nav [data-page="help"]').count()!=1:
            issues.append("Configurações ou Ajuda ausente do menu")
        if page.locator('#nav [data-page="admin"]').count():
            issues.append("Admin Config apareceu no menu lateral")
        if page.locator(".slogan-hero .hero-status").count():
            issues.append("Progresso duplicado no cabeçalho")
        if page.locator("#profileSidebar").is_visible() or page.locator("#pmRightHandle").is_visible():
            issues.append("Barra direita apareceu fora de Mensagens")
        # Caderno somente dentro de Meu Espaço, nunca como atalho lateral.
        notebook=page.locator("#navCadernoPreview")
        if notebook.count() and not notebook.evaluate("(b) => b.hidden && getComputedStyle(b).display === 'none' && b.getAttribute('aria-hidden') === 'true'"):
            issues.append("Atalho legado do Caderno reapareceu no menu")
        if page.locator('#nav [data-page="workspace"]').count()!=1:
            issues.append("Meu Espaço ausente do menu")
        if device in ("android_chromium","iphone_webkit") and page.locator("#uentzoulCadernoFrame").count():
            issues.append("Caderno abriu no celular")
        n_cards=page.locator(".course-card").count()
        if n_cards<6:
            issues.append("Quantidade inesperada de cartões: "+str(n_cards))
        if page.evaluate("innerWidth>=1021") and n_cards:
            layout=page.evaluate("""() => {
                const grid=document.querySelector('#homeCourses .course-grid');
                if(!grid)return null;
                const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,right:r.right}};
                const main=grid.closest('main'),m=getComputedStyle(main);
                return {grid:rect(grid),main:rect(main),paddingLeft:parseFloat(m.paddingLeft),paddingRight:parseFloat(m.paddingRight),cards:[...grid.querySelectorAll(':scope > .course-card')].map(rect)};
            }""")
            if layout:
                cards=layout["cards"]
                g=layout["grid"]
                m=layout["main"]
                if abs(g["x"]-(m["x"]+layout["paddingLeft"]))>2 or abs(g["right"]-(m["right"]-layout["paddingRight"]))>2:
                    issues.append("Grade não ocupa toda a largura útil: "+str(layout))
                if cards:
                    for start in range(0,len(cards),4):
                        row=cards[start:start+4]
                        if max(c["y"] for c in row)-min(c["y"] for c in row)>2 or (start and row[0]["y"]<=cards[start-1]["y"]):
                            issues.append("Linha de disciplinas incorreta: "+str(cards))
                        if abs((row[0]["x"]+row[-1]["right"])/2-(g["x"]+g["right"])/2)>2:
                            issues.append("Linha de disciplinas não centralizada: "+str(cards))
                    if max(c["w"] for c in cards)-min(c["w"] for c in cards)>2:
                        issues.append("Cartões com larguras diferentes: "+str(cards))
        if page.locator(".course-toolbar").count():
            issues.append("Barra oval antiga voltou ao DOM")
        if page.locator("#libraryCourseSearch,#libraryCourseOrder,#libraryCourseMode").count():
            issues.append("Controles de busca/ordenação removidos reapareceram")
        dims=page.evaluate("""() => ({
            viewport:window.innerWidth,
            document:document.documentElement.scrollWidth,
            body:document.body.scrollWidth,
            main:document.querySelector('main')?.scrollWidth||0,
            height:document.documentElement.scrollHeight
        })""")
        if dims["document"]>dims["viewport"]+4:
            issues.append("Possível rolagem horizontal: "+str(dims))
        headings=page.locator("h1").all_text_contents()
        if not headings or not any("Psico" in h for h in headings):
            issues.append("Título principal ausente ou inesperado")
        buttons=page.get_by_role("button").all_text_contents()
        informal=re.compile(r"^\s*(?:Clica|Confere|Marca|Ouve|Revê|Lê|Faz|Escolhe)\b",re.IGNORECASE)
        for label in buttons:
            if informal.search(label):
                issues.append("Imperativo informal em botão: "+repr(label[:100]))
        page.screenshot(path=str(OUT/(prefix+"_home.png")),full_page=True,timeout=20000)
        # Valida a revisão pública com sessão realmente anônima (sem cookies nem login).
        if semester in ("2026/1","2026/2"):
            try:
                page.wait_for_function("Boolean(window.PSICO_VACATION_REVIEW?.show)",timeout=20000)
                # Testa o clique real no menu, não só uma chamada direta à função.
                review_nav=page.locator("#navVacationReview")
                # Navegação atual: gaveta lateral pelo botão do cabeçalho.
                # O antigo #mobileNavMoreToggle foi removido da interface móvel.
                mobile_toggle=page.locator("#pmMobileMenuToggle")
                if mobile_toggle.is_visible():
                    mobile_toggle.click(timeout=8000)
                    page.locator("body.pm-mobile-menu-open").wait_for(state="attached",timeout=5000)
                    if mobile_toggle.get_attribute("aria-expanded")!="true":
                        issues.append("Menu móvel não sinalizou abertura")
                if not review_nav.is_visible():
                    issues.append("Revisão de Férias não ficou visível na navegação")
                if not review_nav.is_enabled():
                    issues.append("Botão Revisão de Férias desativado")
                review_nav.click(timeout=8000)
                if mobile_toggle.is_visible() and mobile_toggle.get_attribute("aria-expanded")!="false":
                    issues.append("Menu móvel não fechou após abrir Revisão de Férias")
                cards=page.locator("#vr-root [data-vr-semester]")
                cards.first.wait_for(state="visible",timeout=10000)
                if cards.count()!=2:
                    issues.append("Seletor de revisões não mostra os dois semestres")
                cards.nth(0 if semester=="2026/1" else 1).click(timeout=8000)
                months=page.locator("#vr-root [data-vr-month]")
                months.first.wait_for(state="visible",timeout=20000)
                # O painel anterior não pode ocupar espaço sob a linha do tempo.
                leaked=page.locator("#main.vr-active > :not(#vr-root)").evaluate_all(
                    "els => els.filter(el => el.getClientRects().length).map(el => el.className)")
                if leaked:
                    issues.append("Painel anterior visível durante a revisão: "+str(leaked))
                expected_events=21 if semester=="2026/1" else 24
                real_events=page.locator("#vr-root [data-vr-event]").count()
                if real_events!=expected_events:
                    issues.append("Revisão pública incompleta: "+str(real_events)+"/"+str(expected_events))
                if months.count()!=4:
                    issues.append("Linha do tempo não mostra quatro meses")
                if page.locator("#vr-root .vr-axis-segment.is-expanded").count():
                    issues.append("A visão geral abriu com mês expandido")
                if device=="desktop_chromium":
                    scale=page.evaluate("""() => {const r=document.querySelector("#vr-root"),m=r.closest(".main"),s=getComputedStyle(m);return {root:r.clientWidth,available:m.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),axis:r.querySelector(".vr-axis-scroll").clientWidth}}""")
                    if scale["root"] < scale["available"]-12 or scale["axis"] < scale["root"]-12:
                        issues.append("Linha do tempo não ocupa a área útil do monitor: "+str(scale))
                    if not page.locator("#vr-root .vr-axis-anchor-caption strong").first.inner_text().strip():
                        issues.append("Marco inicial não mostra seu conteúdo")
                    page.screenshot(path=str(OUT/(prefix+"_revisao_visao_geral.png")),full_page=False,timeout=20000)
                    months.first.hover(timeout=8000)
                    # Uma rolagem de fundo durante o atraso de abertura não cancela a prévia.
                    page.evaluate("document.dispatchEvent(new Event('scroll'))")
                    page.locator("#vrAxisTooltip .vr-tt-month-list li").first.wait_for(state="visible",timeout=5000)
                    stable=page.evaluate("""async()=>{
                        const tip=document.querySelector('#vrAxisTooltip');
                        document.querySelector('#nav').dispatchEvent(new Event('scroll'));
                        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
                        return !!tip && tip.isConnected && tip===document.querySelector('#vrAxisTooltip');
                    }""")
                    if not stable:
                        issues.append("Prévia do mês piscou ao rolar a navegação")
                    page.screenshot(path=str(OUT/(prefix+"_revisao_previa_mes.png")),full_page=False,timeout=20000)
                months.nth(1).click(timeout=8000)
                if months.nth(1).get_attribute("aria-expanded")!="true":
                    issues.append("Clique no segundo mês não expandiu o capítulo")
                first_topic=page.locator("#vr-root .vr-axis-segment.is-expanded [data-vr-event]").first
                first_topic.wait_for(state="visible",timeout=8000)
                if not first_topic.locator(".vr-axis-event-label strong").inner_text().strip():
                    issues.append("Ponto expandido não mostra o título do conteúdo")
                if not first_topic.locator(".vr-axis-event-summary").inner_text().strip():
                    issues.append("Ponto expandido não mostra o resumo do conteúdo")
                page.screenshot(path=str(OUT/(prefix+"_revisao.png")),full_page=False,timeout=20000)
                if device=="desktop_chromium":
                    first_topic.hover(timeout=8000)
                    page.locator("#vrAxisTooltip .vr-tt-event-list li").first.wait_for(state="visible",timeout=5000)
                    page.screenshot(path=str(OUT/(prefix+"_revisao_previa_tema.png")),full_page=False,timeout=20000)
                first_topic.click(timeout=8000)
                page.locator("#vrAxisDetail .vr-card").wait_for(state="visible",timeout=8000)
                page.evaluate("() => window.PSICO_VACATION_REVIEW.close()")
                if device=="desktop_chromium":
                    for _ in range(3):
                        review_nav.click(timeout=8000)
                        card=page.locator("#vr-root [data-vr-semester]").first
                        card.wait_for(state="visible",timeout=8000)
                        if float(card.evaluate("(el) => getComputedStyle(el).opacity")) < .9:
                            issues.append("Cartão da revisão pisca ao retornar")
                        page.locator('#nav [data-page="home"]').click(timeout=8000)
                    review_nav.click(timeout=8000)
                    page.locator("#vr-root [data-vr-semester]").nth(0 if semester=="2026/1" else 1).click(timeout=8000)
                    page.locator("#vr-root .vr-months").wait_for(state="visible",timeout=8000)
                    if page.locator("#vr-root .vr-axis-loading").count():
                        issues.append("Carregamento visível ao reabrir uma revisão em cache")
                    page.evaluate("() => window.PSICO_VACATION_REVIEW.close()")
            except Exception as exc:
                issues.append("Revisão pública anônima não abriu: "+str(exc)[:300])
        if semester=="2027/1":
            page.wait_for_function("Boolean(window.PSICO_VACATION_REVIEW?.show)",timeout=20000)
            page.locator("#navVacationReview").evaluate("(el) => el.click()")
            page.locator("#vr-root").wait_for(state="visible",timeout=10000)
            cards=page.locator("#vr-root [data-vr-semester]")
            if cards.count()!=2:
                issues.append("Terceiro semestre não permite consultar as revisões anteriores")
            cards.first.click(timeout=8000)
            page.locator("#vr-root [data-vr-month]").first.wait_for(state="visible",timeout=20000)
            if page.evaluate("window.uentzoulCurrentRoute().semester")!="2027/1":
                issues.append("Abrir revisão anterior alterou o semestre acadêmico")
            page.evaluate("() => window.PSICO_VACATION_REVIEW.close()")
            # Simula somente o contexto de navegação, sem acessar conta real de Concursos.
            page.evaluate("() => document.documentElement.classList.add('pm-concurso-mode')")
            page.evaluate("() => window.PSICO_VACATION_REVIEW.show()")
            if page.locator("#vr-root").count() or page.locator("#navVacationReview").is_visible():
                issues.append("Revisão acadêmica apareceu no contexto de Concursos")
            page.evaluate("() => document.documentElement.classList.remove('pm-concurso-mode')")
        # Configurações e Ajuda: navegar em todos os semestres e testar o filtro.
        page.locator('#nav [data-page="settings"]').evaluate("(el) => el.click()")
        page.locator(".sh-page").wait_for(state="visible",timeout=10000)
        if page.locator(".sh-page h1").inner_text()!="Configurações":
            issues.append("Rota de Configurações incorreta")
        if page.locator('#settingsAdminSlot [data-page="admin"]').count():
            issues.append("Acesso administrativo exibido a visitante")
        page.screenshot(path=str(OUT/(prefix+"_settings.png")),full_page=True,timeout=20000)
        page.locator('#nav [data-page="help"]').evaluate("(el) => el.click()")
        page.locator("#helpSearch").wait_for(state="visible",timeout=10000)
        page.locator("#helpSearch").fill("senha")
        if page.locator(".sh-faq:visible").count()<1 or page.locator(".sh-faq:visible").count()>=page.locator(".sh-faq").count():
            issues.append("Busca da Ajuda não filtrou as perguntas")
        page.locator("#helpSearch").fill("xyzqnaoencontrado")
        if not page.locator("#helpEmpty").is_visible():
            issues.append("Estado vazio da busca não exibido")
        page.locator("#helpSearch").fill("")
        page.screenshot(path=str(OUT/(prefix+"_help.png")),full_page=True,timeout=20000)
        page.locator('#nav [data-page="home"]').evaluate("(el) => el.click()")
        page.locator(".course-card").first.wait_for(state="visible",timeout=10000)
        card=page.locator(".course-card button").first
        if card.count():
            try:
                card.click(timeout=8000)
                page.wait_for_timeout(300)
                subject_opened=page.locator(".course-detail-hero,.course-docs-page,.subject-hub,.subject-page,.course-subject").count()>0
                page.screenshot(path=str(OUT/(prefix+"_disciplina.png")),full_page=True,timeout=20000)
                if page.locator(".course-toolbar").count():
                    issues.append("Barra oval antiga apareceu na página de disciplina")
            except Exception as exc:
                issues.append("Não foi possível abrir a disciplina: "+str(exc)[:250])
    except Exception as exc:
        issues.append("Erro na navegação: "+str(exc)[:450])
    finally:
        record(device,semester,course_cards=n_cards,subject_opened=subject_opened,
               issues=issues,console_errors=errors[:12])
        ERRORS.extend({"device":device,"semester":semester,"problem":x} for x in issues)
        ctx.close()

def run_background_updates(browser):
    issues=[]
    ctx=browser.new_context(viewport={"width":1280,"height":800})
    pending=[]
    local="http://127.0.0.1:8765/"
    def handle(route):
        url=route.request.url
        if url==local+"notification-test.html":
            route.fulfill(content_type="text/html",body="""<!doctype html><input id="outside">
              <script>
               let id='test-one',offline=false;
               const c={rpc:async()=>({data:true}),from(){
                return {select(){return this},eq(){return this},order(){return this},limit(){return this},
                 then(ok){ok(offline?{error:'offline'}:{data:[]})}};
               }};
               window.uentzoulAIAuth={user:()=>({id}),client:()=>c};
              </script><script src="/psico-notifications.js"></script>""")
        elif url.startswith(local):
            route.continue_()
        elif url.startswith("https://commons.wikimedia.org/") and route.request.resource_type=="image":
            if "Main_Room" in url and "width=320" not in url and "width=480" not in url:
                pending.append(route)
            else:
                route.fulfill(content_type="image/svg+xml",body='<svg xmlns="http://www.w3.org/2000/svg" width="2200" height="1600"></svg>')
        else:
            route.abort()
    ctx.route("**/*",handle)
    page=ctx.new_page()
    page.set_default_timeout(6000)
    page.on("pageerror",lambda error: issues.append(str(error)[:180]))
    try:
        page.goto(local+"notification-test.html")
        page.locator("#psicoNotificationBell").click()
        page.locator("#psicoNotificationPanel summary").click()
        msg=page.locator("#pn-announcement-body")
        msg.fill("Comunicado em edição")
        page.evaluate("async()=>{offline=true;await window.PsicoNotifications.refresh()}")
        page.locator("#psicoNotificationPanel .pn-error").wait_for(state="visible")
        assert msg.evaluate("(el)=>document.activeElement===el"), "Foco saiu do comunicado"
        page.locator("#outside").click()
        assert page.locator("#outside").evaluate("(el)=>document.activeElement===el"), "Sino capturou o foco"
        page.locator("#psicoNotificationBell").click()
        assert msg.input_value()=="Comunicado em edição", "Rascunho perdido"
        page.evaluate("async()=>{offline=false;id='test-two';await window.PsicoNotifications.refresh()}")
        assert msg.input_value()=="", "O rascunho deveria ter sido encerrado com a troca de conta"

        page.goto(local+"concentracao.html",wait_until="domcontentloaded")
        page.locator('#photo.ready[data-scene="library"]').wait_for()
        page.locator("#play").click()
        page.locator("#sceneSelect").click()
        page.locator(".scene-card").filter(has_text="Biblioteca 2").click()
        page.wait_for_function("document.getElementById('sceneName').textContent==='Biblioteca 2'")
        assert page.locator('#photo.ready[data-scene="library"]').count()==1, "Fundo sumiu no carregamento"
        page.locator("#sceneSelect").click()
        page.locator(".scene-card").filter(has_text="Biblioteca 3").click()
        page.locator('#photo.ready[data-scene="library-3"]').wait_for()
        assert pending, "Não houve solicitação de foto em espera"
        for route in pending:
            try:
                route.abort()
            except Exception:
                pass  # O navegador pode já ter cancelado o pedido da foto anterior.
        page.locator("#play").click()
        assert page.locator('#photo[data-scene="library-3"]').count()==1, "Foto anterior reapareceu"
        assert page.locator('#play').inner_text()=="Retomar", "O relógio reiniciou com o ambiente"
        page.locator("#reset").click()
        assert page.locator('#play').inner_text()=="Começar"
    except Exception as exc:
        issues.append("Atualizações em segundo plano: "+str(exc)[:360])
    finally:
        record("desktop_stability","local",issues=issues)
        ERRORS.extend({"device":"desktop_stability","semester":"local","problem":x} for x in issues)
        ctx.close()

def run_mindmap(browser):
    issues=[]
    ctx=browser.new_context(viewport={"width":1280,"height":760},reduced_motion="no-preference")
    ctx.route("**/*",lambda route: route.continue_() if route.request.url.startswith(
        "http://127.0.0.1:8765/") else route.abort())
    ctx.add_init_script("window.uentzoulAIAuth={user:()=>({id:'qa-local-map'})};")
    page=ctx.new_page()
    page.set_default_timeout(6500)
    page.on("pageerror",lambda error: issues.append(str(error)[:200]))
    try:
        page.goto(BASE.replace("index.html","mapa-mental.html"))
        page.locator('[data-act="new"]').click()
        close=page.locator('[aria-label="Fechar tutorial"]')
        if close.is_visible():
            close.click()
        page.locator('[data-act="child"]').click()
        editor=page.locator('#nodes textarea')
        editor.fill("Conceito de teste")
        editor.press("Enter")
        page.locator('#nodes .node').filter(has_text="Conceito de teste").wait_for(state="visible")
        assert page.locator('#edges path[data-edge="0"]').count()>=1, "Ramo sem ligação"
        page.locator('[data-act="undo"]').click()
        page.locator('[data-act="undo"]').click()
        assert page.locator('#nodes .node').count()==1, "Desfazer não removeu o novo ramo"
        page.locator('[data-act="redo"]').click()
        page.locator('[data-act="redo"]').click()
        page.locator('#nodes .node').filter(has_text="Conceito de teste").wait_for(state="visible")
    except Exception as exc:
        issues.append("Mapa mental: "+str(exc)[:320])
    finally:
        record("desktop_mindmap","local",issues=issues)
        ERRORS.extend({"device":"desktop_mindmap","semester":"local","problem":x} for x in issues)
        ctx.close()

def run_native_extras(browser):
    """Simula uma sessão somente no servidor local de testes; nenhuma conta real."""
    ctx=browser.new_context(locale="pt-BR",timezone_id="America/Sao_Paulo",viewport={"width":1920,"height":1080})
    issues=[]
    ctx.add_init_script("window.PSICO_VISIT_PATH={status:()=>({qa:true,ready:false})};")
    page=ctx.new_page()
    try:
        page.goto(BASE,wait_until="domcontentloaded",timeout=30000)
        page.wait_for_function("Boolean(window.PSICO_EXTRAS_NATIVE?.mount && window.uentzoulAIAuth)",timeout=25000)
        page.evaluate("""() => {
            const user={id:'qa-local-extras',email:'qa@example.invalid'};
            const result={data:[],error:null};
            const query=()=>{const q={};for(const k of ['select','eq','order','limit','upsert'])q[k]=()=>q;q.then=(resolve,reject)=>Promise.resolve(result).then(resolve,reject);return q;};
            const client={auth:{},from:query,rpc:async()=>({data:false,error:null})};
            window.uentzoulAIAuth={...window.uentzoulAIAuth,user:()=>user,client:()=>client};
        }""")
        extras=page.locator('#nav [data-page="extras"],#navExtrasGames').first
        extras.click(timeout=8000)
        root=page.locator("#psicoExtrasNative")
        root.locator("#extrasApp").wait_for(state="visible",timeout=10000)
        if page.locator("#psicoExtrasFrame").count() or root.locator("iframe").count():
            issues.append("Extras ainda abre um documento separado")
        root.locator('[data-psico-key="A"]').click(timeout=8000)
        if "A" not in root.locator(".psico-cell.editable").all_text_contents():
            issues.append("Teclado nativo não atualizou a primeira letra")
        root.locator('[data-game="conexo"]').click()
        if root.locator(".conexo-tile").count()!=16:
            issues.append("Vínculo não mostra as 16 peças")
        root.locator('[data-game="contexto"]').click()
        root.locator("#contextGuess").wait_for(state="visible",timeout=5000)
        root.locator("#calendarToggle").click()
        root.locator("#calendarPopup").wait_for(state="visible",timeout=5000)
        root.locator("#calendarToggle").click()
        root.locator('[data-game="psico"]').click()
        root.evaluate("(el)=>el.dataset.qaNative='retained'")
        page.locator('#nav [data-page="home"]').click()
        extras.click()
        root.locator("#extrasApp").wait_for(state="visible",timeout=5000)
        if root.get_attribute("data-qa-native")!="retained":
            issues.append("Instância do Extras foi reconstruída ao retornar")
        if "A" not in root.locator(".psico-cell.editable").all_text_contents():
            issues.append("Rascunho de jogo não foi preservado")
        if root.locator("#adminAnswersToggle").is_visible():
            issues.append("Conta de teste comum recebeu acesso administrativo")
        page.screenshot(path=str(OUT/"extras_native_desktop.png"),full_page=False,timeout=20000)
    except Exception as exc:
        issues.append("Extras nativo: "+str(exc)[:400])
    finally:
        record("desktop_extras_native","2026/2",issues=issues)
        ERRORS.extend({"device":"desktop_extras_native","semester":"2026/2","problem":x} for x in issues)
        ctx.close()

with sync_playwright() as p:
    profiles=[
      ("desktop_chromium",p.chromium,dict(viewport={"width":1920,"height":1080},device_scale_factor=1)),
      ("android_chromium",p.chromium,dict(viewport={"width":393,"height":852},is_mobile=True,has_touch=True,device_scale_factor=2)),
      ("iphone_webkit",p.webkit,dict(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=2,user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"))
    ]
    for device,engine,settings in profiles:
        browser=engine.launch(headless=True)
        try:
            if device=="desktop_chromium":
                run_background_updates(browser)
                run_mindmap(browser)
                run_native_extras(browser)
            for semester in SEMESTERS:
                run_case(browser,device,settings,semester)
        finally:
            browser.close()

report={"total_scenarios":len(RESULTS),"failed_scenarios":len(set((e["device"],e["semester"]) for e in ERRORS)),
        "errors":ERRORS,"results":RESULTS}
(OUT/"qa-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print(json.dumps(report,ensure_ascii=False,indent=2))
if ERRORS:
    sys.exit(1)
