"""Regressão: materiais chegam depois da navegação e não podem sumir no acervo.
Executa com documentos fictícios, sem login, sem alterar o Supabase ou dados reais.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json

BASE="http://127.0.0.1:8765/index.html"
OUT=Path("qa-artifacts")
OUT.mkdir(exist_ok=True)
RESULTS=[]
with sync_playwright() as p:
    profiles=[
        ("desktop",p.chromium,dict(viewport={"width":1440,"height":900})),
        ("android",p.chromium,dict(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=2)),
        ("iphone",p.webkit,dict(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=2)),
    ]
    for name,engine,options in profiles:
        browser=engine.launch(headless=True)
        context=browser.new_context(locale="pt-BR",timezone_id="America/Sao_Paulo",**options)
        context.add_init_script("window.PSICO_VISIT_PATH={status:()=>({qa:true,ready:false})};")
        context.route("**/*",lambda route: route.continue_() if route.request.url.startswith("http://127.0.0.1:8765/") else route.abort())
        page=context.new_page()
        try:
            page.goto(BASE,wait_until="domcontentloaded",timeout=30000)
            page.wait_for_function("typeof window.uentzoulLibraryApp?.applyRows === 'function'",timeout=20000)
            page.locator('#semesterCurrent').evaluate("el=>el.click()")
            page.locator('#semesterDropdown [data-semester="2026/2"]').evaluate("el=>el.click()")
            page.locator('#homeCourses [data-action="subject:tcc"]').click(timeout=8000)
            page.locator('#main [data-action="subjectArea:docs"]').click(timeout=8000)
            # Uma visita sem vínculo deve encontrar a barreira normal antes da simulação.
            assert page.locator('#main #docs').count()==0
            page.evaluate("""() => {
                const user={id:'11111111-1111-4111-8111-111111111111'};
                const client={rpc:async name=>({data:name==='psico_has_pucrs_access',error:null})};
                window.uentzoulAIAuth={...window.uentzoulAIAuth,user:()=>user,client:()=>client};
                window.dispatchEvent(new Event('focus'));
            }""")
            page.locator('#docs [data-pm-material-tab="general"]').click(timeout=8000)
            page.wait_for_selector('#docs [data-pm-material-tab="general"][aria-selected="true"]',timeout=8000)
            state=page.evaluate("""() => {
                const first=[...document.querySelectorAll('#docs .docname')].map(e=>e.textContent.trim());
                // Emula a resposta de uma busca que termina depois que a pessoa abriu a aba.
                const fake=[
                  {resource_key:'qa::cronograma-novo',file_subject:'tcc',display_title:'CRONOGRAMA TURMA 357',filename:'CRONOGRAMA TCC.pdf',
                   storage_path:'materials/qa-cronograma.pdf',updated_at:'2026-11-18T15:00:00Z',
                   exam_scope:false,publish_at:null,library_public:true},
                  {resource_key:'qa::plano',file_subject:'tcc',display_title:'Plano de Ensino TCC 2026',filename:'Plano de Ensino.pdf',
                   storage_path:'materials/qa-plano.pdf',updated_at:'2026-11-18T15:00:00Z',
                   exam_scope:false,publish_at:null,library_public:true},
                  {resource_key:'qa::aula',file_subject:'tcc',display_title:'Aula de validação de materiais',filename:'Aula de validação.pdf',
                   storage_path:'materials/qa-aula.pdf',updated_at:'2026-11-18T15:00:00Z',
                   exam_scope:false,publish_at:null,library_public:true}
                ];
                window.__qaStartingReplacements=window.PSICO_LIBRARY_RENDER_DIAGNOSTICS?.().replacements||0;
                window.__qaMaterialHero=document.querySelector('.subject-hub-hero');
                window.__qaMaterialMain=document.getElementById('main');
                window.__qaMaterialRows=fake;
                window.uentzoulLibraryApp.applyRows(fake);
                // Simula outras notificações do banco no mesmo carregamento.
                for(let i=0;i<8;i++)
                    window.dispatchEvent(new Event('uentzoul:material-placements-updated'));
                return {before:first};
            }""")
            page.wait_for_function("""() =>
              [...document.querySelectorAll('#docs .docname')].some(e =>
                 e.textContent.trim()==='Aula de validação de materiais')""",timeout=15000)
            state=page.evaluate("""() => {
                const after=[...document.querySelectorAll('#docs .docname')].map(e=>e.textContent.trim());
                const plan=document.querySelector('#docs [data-pm-group="plans"] > .doclist');
                const firstCard=plan?.querySelector('.doc-compact');
                const width=plan&&firstCard?{
                  list:plan.getBoundingClientRect().width,
                  card:firstCard.getBoundingClientRect().width,
                  grid:getComputedStyle(plan).gridTemplateColumns
                }:null;
                return {after,width,stillDocs:!!document.querySelector('#docs'),
                        heroPreserved:window.__qaMaterialHero===document.querySelector('.subject-hub-hero'),
                        mainPreserved:window.__qaMaterialMain===document.getElementById('main'),
                        replacements:(window.PSICO_LIBRARY_RENDER_DIAGNOSTICS?.().replacements||0)-(window.__qaStartingReplacements||0)};
            }""")
            assert state["heroPreserved"] and state["mainPreserved"],(
                f"{name}: a sincronização desmontou a tela inteira: {state}")
            assert state["replacements"]==1,(
                f"{name}: notificações repetidas reconstruíram os materiais: {state}")
            assert state["stillDocs"],f"{name}: saiu da aba após carregar registros: {state}"
            assert "Cronograma" in state["after"],f"{name}: cronograma não visível: {state}"
            assert "Plano de ensino" in state["after"],f"{name}: plano não visível: {state}"
            assert "Aula de validação de materiais" in state["after"],f"{name}: aula não carregou: {state}"
            assert state["after"].count("Cronograma")==1,f"{name}: cronogramas duplicados: {state}"
            assert state["width"] and state["width"]["card"]>=state["width"]["list"]-5,(
                f"{name}: cartão do cronograma ocupa apenas meia linha: {state}")
            page.screenshot(path=str(OUT/("material_load_"+name+".png")),full_page=True)
            # A organização por semanas não pode esconder arquivos públicos fora da prova.
            page.evaluate("""() => {
                const button=document.querySelector('#docs [data-pm-material-tab="weeks"]');
                if(!button)throw Error('Aba Por semanas não encontrada');
                button.click();
            }""")
            page.wait_for_function("Boolean(document.querySelector('#docs .pm-weeks-intro'))",timeout=8000)
            page.locator('#docs [data-pm-week-tile="pending"]').click(timeout=8000)
            page.locator('#docs [data-pm-week-panel="pending"] .docname').first.wait_for(state='visible',timeout=8000)
            week=page.evaluate("""() => ({
                isWeeks:!!document.querySelector('#docs .pm-weeks-intro'),
                titles:[...document.querySelectorAll('#docs [data-pm-week-panel="pending"] .docname')]
                    .map(e=>e.textContent.trim())
            })""")
            assert week["isWeeks"],f"{name}: a aba Por semanas não abriu: {week}"
            assert "Aula de validação de materiais" in week["titles"],(
                f"{name}: material público fora da prova sumiu em Por semanas: {week}")
            # Uma atualização real deve manter a seção aberta e o foco no mesmo controle.
            page.locator('#docs [data-pm-week-tile="pending"]').focus()
            page.evaluate("""() => {
                const rows=window.__qaMaterialRows;
                const extra={...rows[2],resource_key:'qa::extra',display_title:'Aula adicional',
                             filename:'Aula adicional.pdf',storage_path:'materials/qa-extra.pdf'};
                window.uentzoulLibraryApp.applyRows([...rows,extra]);
                for(let i=0;i<8;i++)window.dispatchEvent(new Event('uentzoul:material-placements-updated'));
            }""")
            page.locator('#docs [data-pm-week-panel="pending"] .docname').filter(
                has_text="Aula adicional").first.wait_for(state="visible",timeout=8000)
            assert page.evaluate("""() => document.activeElement.matches(
                '#docs [data-pm-week-tile="pending"][aria-expanded="true"]')"""), (
                f"{name}: a atualização perdeu o foco ou fechou a semana")
            RESULTS.append({"device":name,"visible":state["after"],"width":state["width"],"week":week})
        finally:
            context.close()
            browser.close()
print(json.dumps({"success":True,"results":RESULTS},ensure_ascii=False))
