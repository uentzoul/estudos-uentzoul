"""Percurso completo do tutorial: iPhone Safari, Android e tela pequena.
Não cria usuários, não grava visitas e não altera dados do site.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import sys

BASE = "http://127.0.0.1:8765/index.html"
OUT = Path("qa-artifacts")
OUT.mkdir(exist_ok=True)
RESULTS = []
FAILURES = []

def run(browser, name, settings):
    ctx = browser.new_context(locale="pt-BR", timezone_id="America/Sao_Paulo", **settings)
    ctx.add_init_script("window.PSICO_VISIT_PATH={status:()=>({qa:true,ready:false})};")
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)[:280]))
    screenshots = {0, 2, 7, 12, 13, 15, 17, 27}
    examples = {"story", "videos", "exams"}
    seen = set()
    issues = []
    step_count = 0
    try:
        page.goto(BASE, wait_until="domcontentloaded", timeout=30000)
        page.locator("#pmTourLaunch").wait_for(state="visible", timeout=25000)
        page.evaluate("""() => {
            window.__pmTourScrollCalls = [];
            const native = window.scrollTo.bind(window);
            window.scrollTo = function(...args) {
                if (args[0] && typeof args[0] === 'object' && args[0].behavior === 'smooth' &&
                    document.documentElement.classList.contains('pm-tour-running')) {
                    window.__pmTourScrollCalls.push({
                        stage: document.querySelector('.pm-spotlight-counter')?.textContent,
                        top: args[0].top
                    });
                }
                return native(...args);
            };
        }""")
        current = page.locator('.semester-option[aria-current="true"]')
        origin = current.get_attribute("data-semester")
        page.locator("#pmTourLaunch").click()
        page.locator(".pm-spotlight-popover").wait_for(state="visible", timeout=15000)
        step_count = int(page.locator(".pm-spotlight-counter").inner_text().split("/")[-1].strip())
        if page.locator(".pm-spotlight-jump option").count() != step_count:
            issues.append("O menu de etapas não corresponde ao percurso")
        if step_count != 32:
            issues.append(f"Visitante móvel deveria ter 32 etapas, encontrou {step_count}")
        for step in range(step_count):
            page.wait_for_timeout(650)
            # Os dados da revisão chegam pela rede. Não confundir um recorte oculto
            # durante a preparação com a geometria final da etapa.
            preparing_review = page.locator('html[data-pm-tour-scene^="vacation-"][data-pm-tour-preparing="true"]')
            if preparing_review.locator(".pm-spotlight-ring:visible").count():
                issues.append(f"Etapa {step+1}: recorte visível antes de a revisão estar pronta")
            preparing_review.wait_for(state="detached", timeout=6000)
            state = page.evaluate("""() => {
                const p=document.querySelector('.pm-spotlight-popover');
                const a=p?.querySelector('.pm-spotlight-actions');
                const b=p?.getBoundingClientRect();
                const ab=a?.getBoundingClientRect();
                const scene=document.documentElement.dataset.pmTourScene;
                const ring=document.querySelector('.pm-spotlight-ring').getBoundingClientRect();
                const framed=selector=>Array.from(document.querySelectorAll(selector),el=>el.getBoundingClientRect())
                  .filter(r=>r.width>0 && r.height>0 && r.left>=ring.left-1 && r.right<=ring.right+1 && r.top>=ring.top-1 && r.bottom<=ring.bottom+1).length;
                const reviewProblems=[];
                if(scene==='vacation-months' && framed('#vr-root .vr-semester-card')!==2)
                    reviewProblems.push('Os dois cartões precisam caber na moldura');
                if(scene==='vacation-materials'){
                    const s='#vr-root .vr-axis-segment.is-expanded ';
                    if(!framed(s+'.vr-axis-month') || framed(s+'.vr-axis-event-label strong')<2)
                        reviewProblems.push('A revisão deve mostrar o mês e ao menos dois assuntos inteiros. Geometria '+JSON.stringify([ring, ...Array.from(document.querySelectorAll(s+'.vr-axis-month,'+s+'.vr-axis-event-label strong'),el=>el.getBoundingClientRect()).slice(0,3)]));
                }
                if(scene?.startsWith('vacation') && b && b.top-ring.bottom<6)
                    reviewProblems.push('Balão encostado na moldura da revisão');
                return {
                    reviewProblems,
                    title:document.querySelector('#pmSpotlightTitle')?.textContent,
                    scene:document.documentElement.dataset.pmTourScene,
                    semester:document.querySelector('.semester-option[aria-current="true"]')?.dataset.semester,
                    selected:p?.querySelector('.pm-spotlight-jump')?.selectedIndex,
                    counter:document.querySelector('.pm-spotlight-counter')?.textContent,
                    panel:b?{top:b.top,bottom:b.bottom,height:b.height}:null,
                    actions:ab?{top:ab.top,bottom:ab.bottom,left:ab.left,right:ab.right}:null,
                    vw:innerWidth,vh:innerHeight,
                    scrollWidth:document.documentElement.scrollWidth,
                    smoothCalls:window.__pmTourScrollCalls||[],
                    vacationLoading:document.documentElement.dataset.pmTourScene?.startsWith('vacation') &&
                        !document.querySelector(document.documentElement.dataset.pmTourScene==='vacation-months'?'#main #vr-root .vr-semester-grid':'#main #vr-root .vr-months'),
                    ringVisible:getComputedStyle(document.querySelector('.pm-spotlight-ring')).display!=='none'
                };
            }""")
            issues.extend(state["reviewProblems"])
            scene = state["scene"]
            if scene in seen or state["selected"] != step:
                issues.append(f"Etapa {step+1}: menu fora de sincronia ou etapa repetida")
            seen.add(scene)
            expected = "2026/2" if scene in examples else "2027/1"
            if state["semester"] != expected:
                issues.append(f"Etapa {step+1}: deveria mostrar {expected}")
            if not state["title"]:
                issues.append(f"Etapa {step+1}: título ausente")
            panel = state["panel"]
            actions = state["actions"]
            if not panel or panel["top"] < -3 or panel["bottom"] > state["vh"]+3:
                issues.append(f"Etapa {step+1}: painel fora da área visível: {panel}")
            if not actions or actions["top"] < (panel or {}).get("top",0)-3 or actions["bottom"] > (panel or {}).get("bottom",0)+3:
                issues.append(f"Etapa {step+1}: ações fora do painel: {actions}")
            if actions and (actions["left"] < -3 or actions["right"] > state["vw"]+3):
                issues.append(f"Etapa {step+1}: ações cortadas lateralmente")
            if state["vacationLoading"] and state["ringVisible"]:
                issues.append(f"Etapa {step+1}: recorte falso sobre o carregamento da revisão")
            if state["scrollWidth"] > state["vw"]+5:
                issues.append(f"Etapa {step+1}: rolagem horizontal inesperada")
            calls = [c for c in state["smoothCalls"] if c["stage"] == state["counter"]]
            if len(calls) > 1:
                issues.append(f"Etapa {step+1}: {len(calls)} movimentos suaves no mesmo passo")
            if step in screenshots:
                page.screenshot(path=str(OUT/f"{name}_tutorial_{step+1:02}.png"), timeout=20000)
            if step < step_count-1:
                page.locator(".pm-spotlight-next").click(timeout=15000)
        page.locator(".pm-spotlight-next").click(timeout=15000)
        page.wait_for_timeout(200)
        if not examples.issubset(seen):
            issues.append("Faltou um exemplo de Metapsicologia")
        if current.get_attribute("data-semester") != origin:
            issues.append("O tutorial não restaurou o semestre de origem")
        if page.locator("html.pm-tour-running").count():
            issues.append("O bloqueio de rolagem permaneceu após o tutorial")
    except Exception as e:
        issues.append("Falha no percurso: "+str(e)[:400])
    finally:
        RESULTS.append({"device":name,"steps":step_count,"issues":issues,"javascript_errors":errors[:5]})
        FAILURES.extend({"device":name,"problem":x} for x in issues)
        ctx.close()

with sync_playwright() as p:
    configurations = [
        ("iphone_webkit",p.webkit,dict(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=3)),
        ("android_chromium",p.chromium,dict(viewport={"width":393,"height":852},is_mobile=True,has_touch=True,device_scale_factor=2)),
        ("android_small",p.chromium,dict(viewport={"width":320,"height":700},is_mobile=True,has_touch=True,device_scale_factor=2))
    ]
    for name,engine,settings in configurations:
        browser=engine.launch(headless=True)
        try:
            run(browser,name,settings)
        finally:
            browser.close()

report={"results":RESULTS,"errors":FAILURES}
(OUT/"tutorial-mobile-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print(json.dumps(report,ensure_ascii=False,indent=2))
if FAILURES:
    sys.exit(1)
