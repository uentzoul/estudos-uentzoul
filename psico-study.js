/* Psicoteca — Modo Aula. Sem dados privados no catálogo. */
(function(){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cases=[
 {id:'family-bowen',semester:'2026/2',subject:'familia',title:'Quando o cuidado se mistura ao controle',topic:'Triangulação e diferenciação do self',authors:'Qiu Yuan Zhang, Hong Yi Wang, Yan Hong Liu e Hui Yan',year:2025,journal:'Frontiers in Psychiatry',article:'Case Report: An integrative approach to psychotherapy for the mother of a daughter with bulimia nervosa',doi:'10.3389/fpsyt.2025.1595758',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12401911/',license:'CC BY',section:'4.2.2.1–4.2.2.2; declaração de ética',context:'O artigo descreve psicoterapia individual de uma cuidadora, com foco nas relações familiares e na diferenciação entre as necessidades próprias e as da filha.',dialogue:[['Pessoa atendida','Quando penso nas dificuldades da minha filha, fico preocupada e tento interferir nas decisões dela.'],['Psicóloga','Como essa preocupação aparece nas relações da família?'],['Pessoa atendida','Às vezes acabo levando para a relação com ela tensões que também existem no meu casamento.'],['Psicóloga','Podemos pensar no que pertence à relação conjugal e no que pertence à relação com sua filha?'],['Pessoa atendida','Quero conseguir cuidar dela sem decidir tudo por ela.'],['Psicóloga','Que formas de apoio respeitariam a autonomia dela e as suas próprias necessidades?']],notes:['A hipótese sistêmica considera as interações, não atribui a doença a um único familiar.','Observe a triangulação e a diferenciação do self.','A fala é uma reconstrução didática; o artigo não registra este diálogo literalmente.'],question:'Que diferenças existem entre oferecer apoio e assumir responsabilidade pelas escolhas de outra pessoa?'},
 {id:'cbt-social-anxiety',semester:'2026/2',subject:'tcc',title:'O ciclo da evitação',topic:'Conceitualização cognitivo-comportamental e ansiedade social',authors:'Feifei Xu e Hang Zhang',year:2025,journal:'Frontiers in Psychology',article:'A case report of cognitive behavioral therapy for social anxiety',doi:'10.3389/fpsyg.2025.1520581',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12149179/',license:'CC BY',section:'2.2.3.3–2.2.3.5; declaração de ética',context:'O estudo descreve uma intervenção que relaciona antecipação de avaliações negativas, ansiedade e esquiva. As informações pessoais foram omitidas nesta adaptação.',dialogue:[['Pessoa atendida','Quando preciso conversar com outras pessoas, penso que vão me julgar. Prefiro evitar.'],['Psicóloga','O que acontece com a ansiedade quando você evita a situação?'],['Pessoa atendida','Ela diminui naquele momento, mas na próxima vez a preocupação volta.'],['Psicóloga','Como poderíamos observar essa relação entre o que você prevê, o que sente e o que faz?'],['Pessoa atendida','Talvez eu consiga perceber melhor o que realmente aconteceu, em vez de assumir que vai dar errado.'],['Psicóloga','Podemos pensar juntos em uma situação pequena que você considere possível explorar.']],notes:['Observe a relação entre pensamentos, emoções e comportamentos.','A esquiva pode produzir alívio imediato e manter o ciclo de ansiedade.','O diálogo é uma reconstrução didática, não uma transcrição ou protocolo clínico.'],question:'Como uma formulação colaborativa pode ajudar a compreender a função da esquiva?'}
];
const css = `#psStudyDialog .st-guide{overflow:auto;padding:clamp(14px,3vw,32px);line-height:1.55;font-size:14px;overflow-wrap:anywhere}
#psStudyDialog .st-guide :is(h2,h3){margin:0 0 6px;letter-spacing:-.025em}
#psStudyDialog .st-guide h3{margin-top:24px;border-top:1px solid var(--st-line);padding-top:20px}
#psStudyDialog .st-guide p{color:var(--st-muted);margin:4px 0 14px}
#psStudyDialog .st-guide :is(input,textarea){box-sizing:border-box;display:block;width:100%;min-width:0;background:var(--st-bg);color:var(--st-ink);border:1px solid var(--st-line);padding:11px;border-radius:10px;font:inherit;resize:vertical}
#psStudyDialog .st-guide textarea{margin:12px 0}
#psStudyDialog .st-guide-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px}
#psStudyDialog .st-guide-row input{flex:1 1 185px}
#psStudyDialog .st-guide .st-btn{height:auto;min-height:42px;padding:8px 12px}
#psStudyDialog .st-voice{margin:14px 0}
#psStudyDialog .st-voice summary{cursor:pointer;font-weight:600}
#psStudyDialog .st-voice label{display:block;margin:12px 0}
#psStudyDialog .st-voice input[type=checkbox]{display:inline;width:auto}
#psStudyDialog .st-guide article{margin-top:12px;padding:14px;background:var(--st-bg);border-radius:10px}
#psStudyDialog .st-guide article button{display:block;margin-top:10px}
#psStudyDialog .st-guide label{font-weight:600}
#psStudyDialog .st-guide input[type=file]{margin-top:6px;font-weight:400}
#psStudyDialog{position:fixed;inset:0;margin:0;width:100%;max-width:none;height:100%;max-height:none;border:0;padding:0;color:var(--st-ink);background:var(--st-bg);overflow:hidden;--st-bg:#f5f2ec;--st-card:#fffdf9;--st-ink:#272d2b;--st-muted:#65716b;--st-line:#d9ddd5;--st-accent:#416b5c}html[data-theme=dark] #psStudyDialog{--st-bg:#1b2422;--st-card:#25302d;--st-ink:#e9eee7;--st-muted:#b5c3b9;--st-line:#41504a;--st-accent:#a8cdb8}#psStudyDialog[open]{display:flex;flex-direction:column;animation:stEnter .3s ease-out}#psStudyDialog *{box-sizing:border-box}#psStudyDialog::backdrop{background:#172321b8}.st-head{display:flex;align-items:center;gap:12px;padding:11px clamp(12px,2vw,26px);border-bottom:1px solid var(--st-line);flex-wrap:wrap}.st-brand{display:flex;align-items:center;gap:10px;min-width:0;flex:1}.st-brand svg{width:32px;height:32px;flex:none}.st-brand strong{display:block;font-size:17px;line-height:1.2;letter-spacing:-.04em}.st-brand small{display:block;color:var(--st-muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;max-width:40vw;white-space:nowrap}.st-btn,.st-select{background:var(--st-card);color:var(--st-ink);border:1px solid var(--st-line);border-radius:8px;padding:8px 11px;font:inherit;min-height:36px;max-width:100%}.st-btn{cursor:pointer;transition:background .18s,transform .18s}.st-btn:hover{transform:translateY(-1px);background:var(--st-bg)}.st-btn:disabled{opacity:.45;cursor:not-allowed}.st-btn:focus-visible,.st-select:focus-visible{outline:2px solid var(--st-accent);outline-offset:2px}.st-main{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,var(--st-split,52fr)) 9px minmax(0,var(--st-other,48fr));overflow:hidden}.st-pane{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.st-divider{background:var(--st-line);cursor:col-resize;touch-action:none;position:relative;outline:none}.st-divider:after{content:"";position:absolute;inset:45% 3px;border-left:2px dotted var(--st-muted)}.st-divider:focus-visible{background:var(--st-accent)}.st-toolbar{display:flex;align-items:center;gap:6px;padding:9px 10px;border-bottom:1px solid var(--st-line);flex-wrap:wrap}.st-toolbar select{flex:1;min-width:100px;max-width:100%}.st-toolbar label{font-size:12px}.st-toolbar .st-page{font-size:12px;color:var(--st-muted);font-variant-numeric:tabular-nums}.st-view{flex:1;min-height:0;overflow:auto;padding:16px;display:block;background:var(--st-bg)}.st-paper{margin:0 auto;width:max-content;max-width:none;box-shadow:0 6px 24px #0c171c25;line-height:0}.st-paper canvas{display:block;background:#fff}.st-blank{min-height:100%;display:grid;place-content:center;text-align:center;padding:20px;gap:12px;color:var(--st-muted)}.st-blank svg{width:140px;max-width:70%;margin:auto;color:var(--st-accent)}.st-blank h2{font:400 28px/1.2 Georgia,serif;color:var(--st-ink);margin:0}.st-blank p{max-width:330px;margin:0;line-height:1.6}.st-key-hint{font-size:11px;color:var(--st-muted);padding:5px 12px;margin:0;border-top:1px solid var(--st-line)}.st-note{font-size:12px;color:var(--st-muted);padding:6px 12px;margin:0;border-top:1px solid var(--st-line)}.st-frame{flex:1;min-height:0;width:100%;border:0;background:var(--st-card)}.st-main[data-focus=material]{grid-template-columns:minmax(0,1fr)}.st-main[data-focus=notebook]{grid-template-columns:minmax(0,1fr)}.st-main[data-focus=material] .st-notebook,.st-main[data-focus=notebook] .st-material,.st-main:not([data-focus=both]) .st-divider{display:none}.st-hidden-tools .st-toolbar{display:none}.st-lab{--lab-ink:var(--text,#283331);--lab-accent:#548075;max-width:1050px;margin:0 auto;animation:stEnter .3s ease-out}.st-lab-intro{display:grid;grid-template-columns:1fr minmax(100px,210px);gap:22px;align-items:center;border-bottom:1px solid var(--line,#cad0cb);padding:24px 0}.st-lab-intro h2{font:400 clamp(28px,4vw,44px)/1.1 Georgia,serif;margin:8px 0}.st-lab-intro p{max-width:650px;line-height:1.65}.st-lab-art{width:100%;color:var(--lab-accent)}.st-case{border:1px solid var(--line,#cad0cb);border-radius:16px;padding:clamp(16px,3vw,28px);margin:18px 0;background:var(--panel,transparent)}.st-case h3{font-size:22px;margin:6px 0}.st-case p{line-height:1.65}.st-case-tag{font-size:12px;color:var(--lab-accent);font-weight:650}.st-dialogue{display:grid;gap:14px;padding:20px 0}.st-turn{border:1px solid var(--line,#cad0cb);border-radius:14px;padding:12px 16px;width:84%;line-height:1.55;animation:stEnter .3s ease-out}.st-turn[data-role=therapist]{justify-self:end;border-left:3px solid var(--lab-accent)}.st-turn small{font-size:11px;font-weight:700;color:var(--lab-accent);display:block;margin-bottom:4px}.st-lab-actions{display:flex;flex-wrap:wrap;gap:8px}.st-lab-actions button{padding:8px 14px;border:1px solid var(--line,#cad0cb);border-radius:8px;background:transparent;color:inherit;cursor:pointer}.st-case details{margin:14px 0;line-height:1.6}.st-case summary{cursor:pointer;font-weight:600}.st-case a{overflow-wrap:anywhere}.st-empty{padding:22px;border:1px dashed var(--line,#cad0cb);border-radius:14px}.st-callout{margin:12px 0;font-size:12px;line-height:1.6;opacity:.85}.st-hub-tools{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}.st-hub-tools button{padding:12px 16px;border:1px solid var(--line,#cad0cb);border-radius:12px;color:inherit;background:transparent;font:inherit;cursor:pointer}.st-hub-tools button:hover{border-color:var(--subject-accent,#548075)}@keyframes stEnter{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media(max-width:760px){.st-main[data-focus=both]{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) minmax(0,1fr)}.st-divider{display:none}.st-head{gap:6px}.st-brand small{max-width:55vw}.st-btn,.st-select{font-size:12px;padding:7px}.st-lab-intro{grid-template-columns:1fr}.st-lab-art{max-width:120px}.st-turn{width:94%}}@media(prefers-reduced-motion:reduce){#psStudyDialog,.st-lab,.st-turn{animation:none!important}.st-btn{transition:none!important}}`;
const style=document.createElement('style');style.textContent=css+`/* Modo Aula: superfície, contraste e ritmo do Meu Espaço. */
#psStudyDialog{--st-bg:var(--bg,#f6f7fa);--st-card:var(--paper,#fff);--st-ink:var(--ink,#1a2634);--st-muted:var(--muted,#637286);--st-line:var(--line,#e4e9f0);--st-accent:#64877a;--st-surface:color-mix(in srgb,var(--st-card) 90%,var(--st-accent));font-family:inherit;font-size:13px}
html[data-theme=dark] #psStudyDialog{--st-bg:var(--bg,#141827);--st-card:var(--paper,#202638);--st-ink:var(--ink,#e9edf6);--st-muted:var(--muted,#a7b3c6);--st-line:var(--line,#303b4e);--st-accent:#a4c6b8}
#psStudyDialog .st-head{padding:10px 20px;gap:8px;background:var(--st-card)}
#psStudyDialog .st-brand svg{width:36px;height:36px;color:var(--st-accent)}
#psStudyDialog .st-brand strong{font-size:18px;font-weight:720;letter-spacing:-.025em}
#psStudyDialog .st-head .st-btn{min-height:34px;background:transparent}
#psStudyDialog .st-head [data-st=close]{margin-left:4px}
#psStudyDialog .st-main{padding:12px;gap:0;grid-template-columns:minmax(0,var(--st-split,50fr)) 14px minmax(0,var(--st-other,50fr))}
#psStudyDialog .st-main:not([data-focus=both]){grid-template-columns:minmax(0,1fr)}
#psStudyDialog .st-pane{border:1px solid var(--st-line);border-radius:15px;background:var(--st-card);box-shadow:0 3px 14px #00000009}
#psStudyDialog .st-divider{background:transparent;display:grid;place-items:center}
#psStudyDialog .st-divider:after{inset:auto;width:4px;height:48px;border:0;border-radius:6px;background:var(--st-line)}
#psStudyDialog .st-divider:hover:after,#psStudyDialog .st-divider:focus-visible:after{background:var(--st-accent)}
#psStudyDialog .st-main:not([data-focus=both]) .st-divider{display:none}
#psStudyDialog .st-material .st-toolbar{border:none;padding:0;gap:9px}
#psStudyDialog .st-material-head{display:grid;gap:12px;padding:15px 16px 13px;border-bottom:1px solid var(--st-line)}
#psStudyDialog .st-file-head{display:flex;align-items:center;gap:11px;min-width:0}
#psStudyDialog .st-file-icon{display:grid;place-items:center;width:38px;height:38px;flex:none;border-radius:11px;background:color-mix(in srgb,var(--st-card) 83%,var(--st-accent));color:var(--st-accent)}
#psStudyDialog .st-file-icon svg,#psStudyDialog .st-btn svg{width:18px;height:18px;flex:none;stroke-width:1.7}
#psStudyDialog .st-file-copy{flex:1;min-width:0}
#psStudyDialog .st-overline{display:block;color:var(--st-muted);font-size:10px;font-weight:750;letter-spacing:.095em;text-transform:uppercase;line-height:1.4}
#psStudyDialog .st-file-title{display:block;font-size:14px;font-weight:680;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#psStudyDialog .st-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:12px;font-weight:600;min-height:34px;padding:6px 10px;border-radius:9px;white-space:nowrap;background:transparent}
#psStudyDialog .st-btn:hover:not(:disabled){transform:none;background:color-mix(in srgb,var(--st-card) 90%,var(--st-accent));border-color:var(--st-accent)}
#psStudyDialog .st-primary{background:color-mix(in srgb,var(--st-card) 79%,var(--st-accent));border-color:transparent}
#psStudyDialog .st-source{display:grid!important;grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);align-items:end}
#psStudyDialog .st-source label{display:grid;gap:4px;min-width:0;color:var(--st-muted);font-size:11px;font-weight:600}
#psStudyDialog .st-source .st-select{width:100%;min-width:0;min-height:35px;border-radius:9px;background:var(--st-bg);font-size:12px;padding:7px}
#psStudyDialog .st-view{padding:24px;overscroll-behavior:contain;background:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--st-bg) 93%,var(--st-accent)),transparent 74%),var(--st-bg);scrollbar-width:thin}
#psStudyDialog .st-view[data-loaded=true]{display:flex;align-items:safe center;justify-content:safe center}
#psStudyDialog .st-paper{flex:none;margin:0;box-shadow:0 4px 24px #00000026;line-height:0;overflow:hidden;border-radius:2px}
#psStudyDialog .st-paper.st-page-in{animation:stPageIn .18s ease-out}
@keyframes stPageIn{from{opacity:.6;transform:translateY(3px)}to{opacity:1;transform:none}}
#psStudyDialog .st-blank{gap:14px;padding:14px;min-height:100%;width:100%;align-content:center}
#psStudyDialog .st-empty-art{width:150px;max-width:75%;height:auto;margin:auto;filter:drop-shadow(0 9px 13px #00000012)}
#psStudyDialog .st-blank h2{font-family:inherit;font-size:21px;font-weight:680;letter-spacing:-.035em;line-height:1.25}
#psStudyDialog .st-blank p{font-size:12px;max-width:290px}
#psStudyDialog .st-blank .st-btn{justify-self:center}
#psStudyDialog .st-reader-footer{border-top:1px solid var(--st-line);padding:9px 13px 10px;display:grid;gap:7px}
#psStudyDialog .st-reader-footer .st-toolbar{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
#psStudyDialog .st-control-group{display:flex;align-items:center;gap:4px;min-width:0}
#psStudyDialog .st-control-group .st-btn{width:33px;padding:5px;min-height:33px}
#psStudyDialog .st-control-group [data-st=fit]{width:auto;padding:5px 9px}
#psStudyDialog .st-page{font-size:12px;font-variant-numeric:tabular-nums;min-width:100px;text-align:center;color:var(--st-ink);font-weight:600}
#psStudyDialog .st-progress{height:3px;border-radius:4px;background:var(--st-line);overflow:hidden}
#psStudyDialog .st-progress span{display:block;height:100%;width:0;background:var(--st-accent);transition:width .18s}
#psStudyDialog .st-reader-meta{display:flex;gap:8px;justify-content:space-between;align-items:center;min-width:0;flex-wrap:wrap}
#psStudyDialog .st-key-hint,#psStudyDialog .st-note{border:0;padding:0;color:var(--st-muted);font-size:10px;line-height:1.45;margin:0;min-width:0;overflow-wrap:anywhere}
#psStudyDialog .st-note{white-space:normal}
#psStudyDialog .st-zoom-value{font-size:11px;color:var(--st-muted);min-width:36px;text-align:center;font-variant-numeric:tabular-nums}
#psStudyDialog.st-hidden-tools .st-material-head,#psStudyDialog.st-hidden-tools .st-reader-footer{display:none}
#psStudyDialog [hidden]{display:none!important}
@media(max-width:1050px){#psStudyDialog .st-main{padding:8px;grid-template-columns:minmax(0,var(--st-split,50fr)) 10px minmax(0,var(--st-other,50fr))}#psStudyDialog .st-material-head{padding:10px}#psStudyDialog .st-source{grid-template-columns:minmax(0,1fr)}#psStudyDialog .st-view{padding:16px}#psStudyDialog .st-reader-footer{padding:8px}#psStudyDialog .st-btn{font-size:11px}}
@media(max-width:760px){#psStudyDialog .st-main[data-focus=both]{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:8px}#psStudyDialog .st-divider{display:none!important}#psStudyDialog .st-head{padding:8px}#psStudyDialog .st-source{grid-template-columns:repeat(2,minmax(0,1fr))}#psStudyDialog .st-file-icon{display:none}#psStudyDialog .st-material-head{gap:6px}#psStudyDialog .st-reader-meta{display:none}}
@media(prefers-reduced-motion:reduce){#psStudyDialog .st-paper.st-page-in{animation:none}#psStudyDialog .st-progress span{transition:none}}

/* Integrated two-column classroom */
#psStudyDialog .st-main{padding:0;gap:0;grid-template-columns:minmax(0,var(--st-split,50fr)) 5px minmax(0,var(--st-other,50fr));grid-template-rows:auto minmax(0,1fr);background:var(--st-card)}
#psStudyDialog .st-pane{border:0;border-radius:0;box-shadow:none;grid-row:2;min-width:0;min-height:0}
#psStudyDialog .st-divider{grid-column:2;grid-row:1/3;background:var(--st-line);width:5px}
#psStudyDialog .st-divider:after{width:3px;height:44px;background:var(--st-muted)}
#psStudyDialog .st-tabs{grid-row:1;display:flex;min-width:0;align-items:stretch;overflow-x:auto;scrollbar-width:thin;border-bottom:1px solid var(--st-line);background:var(--st-card);padding:0 4px}
#psStudyDialog [data-side=left]{grid-column:1}
#psStudyDialog [data-side=right]{grid-column:3}
#psStudyDialog .st-tab{flex:1 0 auto;display:flex;align-items:center;justify-content:center;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--st-muted);font:600 11px/1.2 system-ui;white-space:nowrap;padding:11px 7px;cursor:pointer}
#psStudyDialog .st-tab:hover,#psStudyDialog .st-tab:focus-visible{background:var(--st-bg);color:var(--st-ink)}
#psStudyDialog .st-tab[aria-pressed=true]{color:var(--st-ink);border-bottom-color:var(--st-accent);background:color-mix(in srgb,var(--st-card) 92%,var(--st-accent))}
#psStudyDialog .st-tab select{color:inherit;font:inherit;background:transparent;border:0;max-width:100%;cursor:pointer;padding:0}
#psStudyDialog .st-tab select option{background:var(--st-card);color:var(--st-ink)}
#psStudyDialog .st-tool-frame{display:block;width:100%;height:100%;flex:1;min-height:0;min-width:0;border:0;background:var(--st-card)}
#psStudyDialog .st-main[data-focus=left],#psStudyDialog .st-main[data-focus=right]{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
#psStudyDialog .st-main[data-focus=left] [data-side=right],#psStudyDialog .st-main[data-focus=right] [data-side=left]{display:none!important}
#psStudyDialog .st-main[data-focus=left] [data-side=left],#psStudyDialog .st-main[data-focus=right] [data-side=right]{grid-column:1}
#psStudyDialog .st-main:not([data-focus=both]) .st-divider{display:none!important}
#psStudyDialog .st-view{padding:12px}
#psStudyDialog .st-material-head{padding:10px 12px}
#psStudyDialog .st-save-state{font-size:10px;color:var(--st-muted);white-space:nowrap}
@media(max-width:1050px){#psStudyDialog .st-main[data-focus=both]{grid-template-columns:minmax(0,var(--st-split,50fr)) 5px minmax(0,var(--st-other,50fr));grid-template-rows:auto minmax(0,1fr);gap:0}#psStudyDialog .st-tab{padding:10px 6px}#psStudyDialog .st-main[data-focus=both] .st-divider{display:block!important}}
@media(max-width:760px){#psStudyDialog .st-save-state{display:none}}

/* Importação pessoal de materiais baixados do Moodle. */
#psStudyDialog .st-material{position:relative}
#psStudyDialog .st-import-help{font-size:11px;line-height:1.4;color:var(--st-muted);margin:0;overflow-wrap:anywhere}
#psStudyDialog .st-import-drop{display:grid;gap:7px;justify-items:center;border:1px dashed var(--st-line);border-radius:12px;padding:18px 12px;margin-top:4px;background:var(--st-card)}
#psStudyDialog .st-import-drop small{color:var(--st-muted);font-size:11px}
#psStudyDialog .st-import-overlay{position:absolute;inset:8px;z-index:10;display:grid;place-content:center;gap:8px;text-align:center;border:2px dashed var(--st-accent);border-radius:12px;padding:16px;background:color-mix(in srgb,var(--st-card) 94%,var(--st-accent));color:var(--st-ink);pointer-events:none}
#psStudyDialog .st-import-overlay strong{font-size:17px}
#psStudyDialog .st-import-overlay small{font-size:12px;color:var(--st-muted)}
#psStudyDialog .st-import-error{padding:8px 12px;font-size:12px;line-height:1.4;color:var(--st-ink);border-bottom:1px solid var(--st-line);background:var(--st-bg)}
@media(max-width:600px){#psStudyDialog .st-file-head{flex-wrap:wrap}#psStudyDialog .st-file-head .st-primary{flex:0 1 auto}#psStudyDialog .st-import-drop{padding:12px 8px}}

#psStudyDialog .st-editor-picker{position:relative;min-width:116px;padding:0;border-inline:1px solid var(--st-line)}
#psStudyDialog .st-editor-picker select{appearance:none;width:100%;height:100%;min-height:42px;padding:9px 27px 9px 10px;cursor:pointer;color:var(--st-ink);font:600 11px/1.25 system-ui;border:0;background:transparent}
#psStudyDialog .st-editor-picker svg{position:absolute;right:7px;top:50%;width:18px;height:18px;transform:translateY(-50%);pointer-events:none;color:var(--st-accent)}
#psStudyDialog .st-editor-picker:focus-within{outline:2px solid var(--st-accent);outline-offset:-2px}

/* Cabeçalho seguindo o padrão de navegação do Meu Espaço. */
#psStudyDialog .st-head{display:flex;justify-content:space-between;align-items:center;flex:0 0 auto;flex-wrap:nowrap;min-height:60px;padding:8px clamp(12px,2vw,24px);gap:14px;background:var(--paper,var(--st-card));color:var(--ink,var(--st-ink));border-bottom:1px solid var(--line,var(--st-line))}
#psStudyDialog .st-head-left,#psStudyDialog .st-head-right,#psStudyDialog .st-head-actions{display:flex;align-items:center;gap:10px;min-width:0}
#psStudyDialog .st-head-left{flex:1 1 auto}
#psStudyDialog .st-head-right{flex:0 0 auto;gap:16px}
#psStudyDialog .st-back{display:grid;place-items:center;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:var(--muted,var(--st-muted));cursor:pointer;flex:none}
#psStudyDialog .st-back svg{width:20px;height:20px}
#psStudyDialog .st-head-separator{height:28px;width:1px;background:var(--line,var(--st-line));flex:none}
#psStudyDialog .st-brand{flex:0 1 auto;display:flex;align-items:center;gap:10px;min-width:0;padding:4px 7px;border:0;border-radius:8px;background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit}
#psStudyDialog .st-brand-symbol{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:8px;color:var(--st-accent);background:color-mix(in srgb,var(--st-accent) 12%,transparent)}
#psStudyDialog .st-brand-symbol svg{width:25px;height:25px;color:inherit}
#psStudyDialog .st-brand-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
#psStudyDialog .st-brand-copy small{font-size:10px;line-height:1.15;color:var(--muted,var(--st-muted));font-weight:500}
#psStudyDialog .st-brand-copy strong{font-size:18px;line-height:1.15;font-weight:650;letter-spacing:-.035em;white-space:nowrap}
#psStudyDialog .st-head-actions{gap:6px}
#psStudyDialog .st-head .st-btn{min-height:36px;padding:7px 10px;color:inherit;border-color:var(--line,var(--st-line));border-radius:8px;gap:7px}
#psStudyDialog .st-head .st-btn svg{width:17px;height:17px;color:var(--muted,var(--st-muted))}
#psStudyDialog .st-back:hover,#psStudyDialog .st-brand:hover{background:color-mix(in srgb,var(--st-accent) 10%,transparent)}
#psStudyDialog .st-head button:focus-visible{outline:2px solid var(--st-accent);outline-offset:2px}
#psStudyDialog .st-head [data-st=close]{margin-left:0}
#psStudyDialog .st-save-state{font-size:11px}
#psStudyDialog .st-head [data-st=tools][aria-pressed=true]{background:color-mix(in srgb,var(--st-accent) 13%,transparent)}
@media(max-width:760px){#psStudyDialog .st-head{padding:6px 8px;min-height:50px;gap:6px}#psStudyDialog .st-head-left,#psStudyDialog .st-head-right{gap:4px}#psStudyDialog .st-head-separator{display:none}#psStudyDialog .st-brand{gap:5px;padding:3px}#psStudyDialog .st-brand-copy strong{font-size:15px}#psStudyDialog .st-head .st-btn{padding:6px 7px}#psStudyDialog .st-head .st-btn [data-st-label]{font-size:10px}}
@media(max-width:460px){#psStudyDialog .st-head .st-btn [data-st-label]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#psStudyDialog .st-brand-symbol{width:30px;height:30px}}
`;document.head.append(style);
const art='<svg viewBox="0 0 220 130" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 27h91v68H12zM117 18c29-9 54-2 91 10v86c-37-12-62-19-91-10-29-9-54-2-91 10"/><path d="M117 18v86M23 38h69M25 47h44M25 57h51M136 39c18-3 35 2 52 8M136 52c18-3 35 2 52 8M136 65c18-3 35 2 52 8"/><circle cx="83" cy="75" r="9"/><path d="M10 120h200" stroke-dasharray="3 5"/></svg>';
const labArt='<svg class="st-lab-art" viewBox="0 0 220 140" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M26 123V65a84 84 0 0 1 168 0v58M46 123V66a64 64 0 0 1 128 0v57"/><path d="M56 95h45v-23a13 13 0 0 0-26 0v23M67 95v24m23-24v24M119 95h45v-23a13 13 0 0 0-26 0v23M130 95v24m23-24v24M98 112h24M110 112v18"/><path d="M70 31q16-15 33 0v13H91l-7 7v-7H70zM119 37q15-15 31 0v13h-11l-7 7v-7h-13z"/></svg>';
let config=null,session=null,libPromise=null;
function user(){const u=window.uentzoulAIAuth?.user?.();return u?.id&&u.is_anonymous!==true?String(u.id):null}
function access(){return window.PSICO_ACADEMIC_ACCESS?.verified?.()===true}
function renderLab(subject,semester){const found=cases.filter(c=>c.subject===subject&&c.semester===semester);return '<section class="st-lab"><div class="st-lab-intro"><div><span class="st-case-tag">LABORATÓRIO DE PSICOLOGIA</span><h2>Da teoria ao encontro.</h2><p>Observe situações documentadas na literatura científica e reflita sobre a prática. Os diálogos são adaptações explicitamente identificadas, sem simular prontuários ou atribuir falas inventadas a pessoas reais.</p></div>'+labArt+'</div>'+(found.length?found.map(c=>'<article class="st-case" data-st-case="'+c.id+'"><span class="st-case-tag">CASO PUBLICADO · RECONSTRUÇÃO DIDÁTICA</span><h3>'+esc(c.title)+'</h3><p><strong>'+esc(c.topic)+'</strong></p><p>'+esc(c.context)+'</p><p class="st-callout">O artigo declara consentimento para publicação e licença '+c.license+'. O diálogo abaixo foi criado para estudo, não é uma transcrição. Detalhes identificáveis foram omitidos. Não constitui supervisão ou orientação clínica.</p><div class="st-dialogue" aria-live="polite"></div><div class="st-lab-actions"><button type="button" data-st-case-action="next">Iniciar diálogo</button><button type="button" data-st-case-action="all">Ler diálogo completo</button></div><details><summary>O que observar nesta situação</summary>'+c.notes.map(n=>'<p>'+esc(n)+'</p>').join('')+'<p><strong>Para refletir:</strong> '+esc(c.question)+'</p></details><details><summary>Fonte científica e permissão de uso</summary><p>'+esc(c.authors)+' ('+c.year+'). '+esc(c.article)+'. '+esc(c.journal)+'. DOI: '+esc(c.doi)+'. Seções: '+esc(c.section)+'.</p><p><a href="'+c.url+'" target="_blank" rel="noopener noreferrer">Ler artigo original e declaração ética ↗</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">Licença CC BY</a></p><p>Adaptação em português pela Psicoteca; não reproduz texto literal.</p></details></article>').join(''):'<div class="st-empty"><h3>Casos em curadoria</h3><p>Esta disciplina ainda não possui casos com fonte, consentimento e permissão de reprodução conferidos. Nenhuma conversa será apresentada como real sem documentação.</p></div>')+'</section>'}
function caseAction(button){const el=button.closest('[data-st-case]'),c=cases.find(x=>x.id===el?.dataset.stCase);if(!c)return;const body=el.querySelector('.st-dialogue'),next=el.querySelector('[data-st-case-action=next]');let count=body.children.length;if(button.dataset.stCaseAction==='all')count=c.dialogue.length;else count=count===c.dialogue.length?0:count+1;if(count<body.children.length)body.replaceChildren();body.insertAdjacentHTML('beforeend',c.dialogue.slice(body.children.length,count).map((t,i)=>'<div class="st-turn" data-role="'+((i+body.children.length)%2?'therapist':'person')+'"><small>'+esc(t[0])+'</small>'+esc(t[1])+'</div>').join(''));next.textContent=count===0?'Iniciar diálogo':count===c.dialogue.length?'Reler desde o início':'Continuar conversa'}
function getPDF(){if(window.pdfjsLib?.getDocument){window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';return Promise.resolve(window.pdfjsLib)}if(!libPromise)libPromise=new Promise((resolve,reject)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';sc.onload=()=>{if(!window.pdfjsLib){reject(Error('Leitor indisponível.'));return}window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';resolve(window.pdfjsLib)};sc.onerror=()=>reject(Error('Leitor indisponível. Confira a conexão.'));document.head.append(sc)}).catch(e=>{libPromise=null;throw e});return libPromise}
/* Acordes de modificadores: não interceptar keydown ou atalhos de três teclas.
   Só reconhecer um par físico esquerdo, isolado, depois de ambas as liberações. */
const chordLabel='Ctrl + Windows: anterior · Ctrl + Alt: próximo';
function chooseShortcuts(used=[]){
 const codes=Array.isArray(used)?used:[];
 const conflict=(modifier,names)=>codes.some(code=>names.some(name=>code==='key:Control+'+modifier+'+'+name));
 return {prev:!conflict('Meta',['ControlLeft','Control','MetaLeft','Meta']),next:!conflict('Alt',['ControlLeft','Control','AltLeft','Alt']),label:chordLabel};
}
function createMaterialChord(){
 const held=new Set();let armed=0,cancelled=false;
 const reset=()=>{held.clear();armed=0;cancelled=false};
 const feed=e=>{
  const code=e.code||'',isDown=e.type==='keydown',isUp=e.type==='keyup';
  if(!isDown&&!isUp)return 0;
  if(e.isComposing||e.getModifierState?.('AltGraph')){reset();return 0}
  if(isDown){
   if(e.repeat)return 0;
   if(held.has(code))return 0;
   held.add(code);
   if(armed||!['ControlLeft','AltLeft','MetaLeft'].includes(code)||held.size>2||e.shiftKey){cancelled=true;armed=0;return 0}
   if(held.size===2&&!cancelled&&held.has('ControlLeft')&&e.ctrlKey){
    if(held.has('MetaLeft')&&e.metaKey&&!e.altKey)armed=-1;
    else if(held.has('AltLeft')&&e.altKey&&!e.metaKey)armed=1;
    else cancelled=true;
   }else if(held.size===1&&((code==='ControlLeft'&&(e.altKey||e.metaKey))||(code==='AltLeft'&&(e.ctrlKey||e.metaKey))||(code==='MetaLeft'&&(e.ctrlKey||e.altKey))))cancelled=true;
   return 0;
  }
  if(!held.has(code)){if(armed){armed=0;cancelled=true}return 0}
  held.delete(code);
  if(held.size)return 0;
  const step=cancelled?0:armed;reset();
  // Se outro modificador ainda estiver pressionado, não foi um par isolado.
  return e.ctrlKey||e.altKey||e.metaKey||e.shiftKey?0:step;
 };
 return {feed,reset};
}
function resetMaterialKeys(frame=null){const s=session;if(!s)return;if(frame&&s.el.querySelector('.st-frame').contentWindow!==frame)return;s.chord.reset()}
function syncShortcuts(used,frame){const s=session;if(!s||s.el.querySelector('.st-frame').contentWindow!==frame)return null;s.chord.reset();s.keys=chooseShortcuts(used);const hint=s.el.querySelector('.st-key-hint');if(hint)hint.textContent=s.keys.label+(!s.keys.prev||!s.keys.next?' · atalho em conflito desativado; use as setas':' · solte as duas teclas para folhear');return s.keys}
function handleMaterialKey(e,frame=null){
 const s=session;if(!s)return false;
 const notebook=s.el.querySelector('.st-frame');
 if(frame&&notebook.contentWindow!==frame)return false;
 if(!frame&&!s.el.contains(e.target)){s.chord.reset();return false}
 let notebookOpen=false;try{notebookOpen=notebook.contentWindow.PSICO_NOTEBOOK_STUDY?.isOpen()===true}catch(_){}
 if(!s.el.open||!s.doc||!notebookOpen||s.panes?.material.hidden||s.panes?.notebook.hidden||s.el.querySelector('.st-main').dataset.focus!=='both'||e.isComposing||e.defaultPrevented){s.chord.reset();return false}
 const step=s.chord.feed(e);
 if(!step||!(step<0?s.keys.prev:s.keys.next))return false;
 e.preventDefault();e.stopImmediatePropagation();
 const next=Math.max(1,Math.min(s.doc.numPages,s.page+step));
 if(next!==s.page){s.page=next;controls(s);void draw(s)}
 return true;
}
for(const event of ['keydown','keyup'])document.addEventListener(event,e=>handleMaterialKey(e),true);
document.addEventListener('pointerdown',()=>resetMaterialKeys(),true);
document.addEventListener('visibilitychange',()=>resetMaterialKeys());
window.addEventListener?.('blur',()=>resetMaterialKeys());
function noteFrame(s,subject){const frame=s.el.querySelector('.st-frame');frame.addEventListener('load',()=>{try{frame.contentWindow.PSICO_NOTEBOOK_STUDY?.tools(s.el.classList.contains('st-hidden-tools'));frame.contentWindow.PSICO_NOTEBOOK_STUDY?.syncKeys()}catch(_){}},{once:true});frame.src='caderno.html?v=20261215-fluid-v1&study=1&semester='+encodeURIComponent(s.semester)+(subject?'&subject='+encodeURIComponent(subject):'');}
function close(){const s=session;if(!s||s.closing)return;s.closing=true;s.voiceRequest?.abort();try{s.el.querySelector('.st-frame').contentWindow.PSICO_NOTEBOOK_STUDY?.commit()}catch(_){}session=null;clearInterval(s.guard);s.resize?.disconnect();s.task?.cancel?.();s.loading?.destroy?.();s.doc?.destroy?.();for(const pane of Object.values(s.panes||{})){try{pane.querySelector('.st-tool-frame')?.contentWindow?.PSICO_STUDY_EDITOR?.commit?.()}catch(_){}}s.el.close();s.el.remove();s.trigger?.focus?.()}
function status(s,msg){s.el.querySelector('.st-note').textContent=msg}
function blank(s,title,text,action=false){const view=s.el.querySelector('.st-view');view.dataset.loaded='false';view.innerHTML='<div class="st-blank"><svg class="st-empty-art" viewBox="0 0 176 124" fill="none" aria-hidden="true"><rect x="8" y="24" width="130" height="83" rx="10" stroke="currentColor" opacity=".12" fill="currentColor"/><rect x="26" y="9" width="142" height="93" rx="9" fill="var(--st-card)" stroke="var(--st-line)"/><path d="M39 23h114v65H39z" fill="var(--st-surface)"/><path d="M50 72l23-19 17 13 24-29 26 35" stroke="var(--st-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="66" cy="39" r="6" fill="var(--st-accent)" opacity=".55"/><path d="M89 102v13m-20 0h40" stroke="var(--st-accent)" stroke-width="2" stroke-linecap="round"/></svg><h2>'+esc(title)+'</h2><p>'+esc(text)+'</p>'+(action?'<div class="st-import-drop"><button type="button" class="st-btn st-primary" data-st="local">Importar material do computador</button><small>Ou arraste o PDF baixado do Moodle para cá.</small><small>PDF · até 100 MB · arquivo privado, aberto no dispositivo</small></div>':'')+'</div>'}
function localPDFError(file){
 if(!file||typeof file.name!=='string'||!(/\.pdf$/i.test(file.name)||file.type==='application/pdf'))return 'Selecione um arquivo PDF. Se os slides estiverem em PowerPoint, exporte como PDF primeiro.';
 if(!Number.isFinite(file.size)||file.size<=0)return 'O arquivo está vazio ou não está disponível.';
 if(file.size>100*1024*1024)return 'Selecione um PDF de até 100 MB.';
 return '';
}
function importLocal(s,files){
 if(session!==s||user()!==s.user)return;
 const error=s.el.querySelector('.st-import-error');
 const file=files?.[0];
 const message=files?.length>1?'Importe um material por vez.':localPDFError(file);
 error.hidden=!message;error.textContent=message;
 if(message)return;
 s.el.querySelector('[data-st=material]').value='';
 void load(s,file);
}
function installLocalImport(s){
 const pane=s.panes.material,overlay=pane.querySelector('.st-import-overlay');
 let depth=0;
 const isFile=e=>Array.from(e.dataTransfer?.types||[]).includes('Files');
 pane.addEventListener('dragenter',e=>{if(!isFile(e))return;e.preventDefault();depth++;overlay.hidden=false});
 pane.addEventListener('dragover',e=>{if(!isFile(e))return;e.preventDefault();e.dataTransfer.dropEffect='copy';overlay.hidden=false});
 pane.addEventListener('dragleave',e=>{if(!isFile(e))return;depth=Math.max(0,depth-1);if(!depth)overlay.hidden=true});
 pane.addEventListener('drop',e=>{if(!isFile(e))return;e.preventDefault();e.stopPropagation();depth=0;overlay.hidden=true;importLocal(s,e.dataTransfer.files)});
 s.el.addEventListener('dragover',e=>{if(isFile(e))e.preventDefault()});
 s.el.addEventListener('drop',e=>{if(isFile(e)){e.preventDefault();depth=0;overlay.hidden=true}});
}
function controls(s){const d=s.doc;s.el.querySelector('[data-st=prev]').disabled=!d||s.page<=1;s.el.querySelector('[data-st=next]').disabled=!d||s.page>=d.numPages;s.el.querySelector('.st-page').textContent=d?'Página '+s.page+' de '+d.numPages:'Sem documento';s.el.querySelector('.st-progress span').style.width=d?(s.page/d.numPages*100)+'%':'0%';s.el.querySelector('.st-zoom-value').textContent=Math.round(s.zoom*100)+'%';for(const a of ['minus','fit','plus'])s.el.querySelector('[data-st='+a+']').disabled=!d;const title=s.el.querySelector('.st-file-title');title.textContent=d?s.title:'Nenhum material aberto';title.title=d?s.title:'';s.el.querySelector('.st-overline').textContent=d?(s.restricted?'Material da disciplina':'Material pessoal · PDF'):'Material de aula'}
async function draw(s){if(session!==s||!s.doc)return;const view=s.el.querySelector('.st-view');if(!view.clientWidth||!view.clientHeight)return;const seq=++s.renderSeq,pageNumber=s.page;s.task?.cancel?.();try{const p=await s.doc.getPage(pageNumber);if(session!==s||seq!==s.renderSeq)return;const base=p.getViewport({scale:1}),pad=parseFloat(getComputedStyle(view).paddingLeft)||0,padY=parseFloat(getComputedStyle(view).paddingTop)||0,width=Math.max(70,view.clientWidth-2*pad-2),height=Math.max(70,view.clientHeight-2*padY-2);const fit=base.width>base.height?Math.min(width/base.width,height/base.height):width/base.width,scale=fit*s.zoom,dpr=Math.min(window.PsicoQuality?.effective?.()==='performance'?1.5:2.5,window.devicePixelRatio||1,Math.sqrt(18000000/Math.max(1,base.width*base.height*scale*scale))),vp=p.getViewport({scale:scale*dpr}),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.floor(vp.width));canvas.height=Math.max(1,Math.floor(vp.height));canvas.style.width=Math.max(1,Math.floor(vp.width/dpr))+'px';canvas.style.height=Math.max(1,Math.floor(vp.height/dpr))+'px';const paper=document.createElement('div');paper.className='st-paper';paper.append(canvas);s.task=p.render({canvasContext:canvas.getContext('2d'),viewport:vp});await s.task.promise;if(session!==s||seq!==s.renderSeq)return;const changed=s.drawnPage!==pageNumber;view.dataset.loaded='true';if(changed)paper.classList.add('st-page-in');const oldX=view.scrollLeft,oldY=view.scrollTop;view.replaceChildren(paper);view.scrollLeft=changed?0:oldX;view.scrollTop=changed?0:oldY;s.drawnPage=pageNumber;controls(s);status(s,'PDF · '+(base.width>base.height?'Ajuste à tela':'Ajuste à largura'))}catch(e){if(e?.name!=='RenderingCancelledException'&&session===s&&seq===s.renderSeq)status(s,'Não foi possível renderizar esta página. Tente novamente.')}}
async function load(s,source){guideReset(s);s.chord.reset();const seq=++s.loadSeq;s.renderSeq++;s.task?.cancel?.();s.loading?.destroy?.();s.doc?.destroy?.();s.doc=null;s.drawnPage=null;s.el.querySelector('.st-import-error').hidden=true;controls(s);blank(s,'Abrindo material','Preparando a visualização em alta resolução.');try{let bytes,title;if(source instanceof File){const error=localPDFError(source);if(error)throw Error(error);bytes=new Uint8Array(await source.arrayBuffer());title=source.name;s.restricted=false}else{if(!access()||user()!==s.user)throw Error('Vincule o e-mail acadêmico para acessar os materiais da disciplina.');s.restricted=true;const material=s.materials[Number(source)];if(!material)throw Error('Selecione um material.');title=material.title;const url=await config.resolve(material.key);if(!access()||user()!==s.user)throw Error('Acesso acadêmico indisponível.');const res=await fetch(url,{credentials:'omit'});if(!res.ok)throw Error('Material indisponível.');bytes=new Uint8Array(await res.arrayBuffer())}if(session!==s||seq!==s.loadSeq)return;const lib=await getPDF();if(session!==s||seq!==s.loadSeq)return;s.loading=lib.getDocument({data:bytes,isEvalSupported:false});const doc=await s.loading.promise;if(session!==s||seq!==s.loadSeq){doc.destroy();return}s.doc=doc;s.page=1;s.zoom=1;s.title=title;controls(s);await draw(s)}catch(e){if(session===s&&seq===s.loadSeq){blank(s,'Material não aberto',e?.message||'Confira o arquivo e a conexão.',true);status(s,'Escolha outro PDF para continuar.')}}}
function setSplit(s,value){const n=Math.min(75,Math.max(25,value));s.split=n;s.el.querySelector('.st-main').style.setProperty('--st-split',n+'fr');s.el.querySelector('.st-main').style.setProperty('--st-other',(100-n)+'fr');s.el.querySelector('.st-divider').setAttribute('aria-valuenow',String(Math.round(n)))}

const studyTools=['material','notebook','guide','doc','deck','library','focus','extras'];
const studyNames={material:'Material',guide:'Revisão',notebook:'Caderno',doc:'PsicoDocs',deck:'Psico Slides',library:'Biblioteca',focus:'Concentração',extras:'Extras'};
const studyPrimary=['material','notebook','guide','doc','library','focus','extras'];
const studyPrefKey='psicoteca_study_layout_v1';
function normalizeStudy(v){
 const migrate=tool=>tool==='mindmap'?'library':tool;
 const first=migrate(v?.left),second=migrate(v?.right);
 const left=studyTools.includes(first)?first:'material';
 const right=studyTools.includes(second)&&second!==left?second:left==='notebook'?'material':'notebook';
 return {left,right,split:Number.isFinite(v?.split)?Math.max(25,Math.min(75,v.split)):50,updated:Number(v?.updated)||0};
}
function readStudy(who){
 let cached=null;try{cached=JSON.parse(localStorage.getItem(studyPrefKey+':'+who)||'null')}catch(_){}
 const cloud=window.uentzoulAIAuth?.user?.()?.user_metadata?.[studyPrefKey];
 return normalizeStudy((cached?.updated||0)>(cloud?.updated||0)?cached:cloud);
}
let studySaveQueue=Promise.resolve();
function saveStudy(s){
 if(user()!==s.user)return;
 const value=normalizeStudy({...s.layout,split:s.split,updated:Date.now()});s.layout=value;
 try{localStorage.setItem(studyPrefKey+':'+s.user,JSON.stringify(value))}catch(_){}
 const indicator=s.el.querySelector('.st-save-state');if(indicator)indicator.textContent='Salvando…';
 studySaveQueue=studySaveQueue.catch(()=>{}).then(async()=>{
  if(user()!==s.user)return;
  const client=window.uentzoulAIAuth?.client?.();
  if(!client?.auth?.updateUser){if(indicator)indicator.textContent='Salvo neste dispositivo';return}
  try{const {error}=await client.auth.updateUser({data:{[studyPrefKey]:value}});if(error)throw error;if(indicator&&s.layout.updated===value.updated)indicator.textContent='Configuração salva'}
  catch(_){if(indicator&&s.layout.updated===value.updated)indicator.textContent='Salvo neste dispositivo'}
 });
}
function studyTabbar(side){
 const nav=document.createElement('nav');nav.className='st-tabs';nav.dataset.side=side;nav.setAttribute('aria-label','Ferramentas do lado '+(side==='left'?'esquerdo':'direito'));
 nav.innerHTML=studyPrimary.map(tool=>tool==='doc'?'<div class="st-tab st-editor-picker" data-editor-group><select aria-label="Escolher entre PsicoDocs e Psico Slides" data-study-editor><option value="" disabled>PsicoDocs / Slides</option><option value="doc">PsicoDocs</option><option value="deck">Psico Slides</option></select><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></div>':'<button type="button" class="st-tab" data-study-tool="'+tool+'" aria-pressed="false">'+studyNames[tool]+'</button>').join('');
 return nav;
}
// Consulta local. O índice pertence ao documento aberto e é descartado com ele.
function guideWords(text){
 return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]{3,}/g)?.filter(w=>!['para','como','que','uma','das','dos','com','por','qual','quais','sobre','explique','significa','entre','esse','essa','isso','aula','foi','sao','tem','mais','esta','seu','sua','muito','tambem','pode','quando','ser','nos','nas','vamos','gente','entao','porque','cada','este','essa','pelo','pela','exemplo'].includes(w))||[]
}
function guideHighlights(text){
 const chunks=text.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(Boolean);
 const counts=new Map();
 for(const w of guideWords(text))counts.set(w,(counts.get(w)||0)+1);
 const terms=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,6).map(([w])=>w);
 const ranked=chunks.map((line,i)=>{
  const words=new Set(guideWords(line));
  return {line,i,score:terms.reduce((n,w)=>n+Number(words.has(w)),0)}
 });
 const selected=[...new Map(ranked.map(x=>[x.line,x])).values()].sort((a,b)=>b.score-a.score).slice(0,6).sort((a,b)=>a.i-b.i);
 return selected.map(x=>'• '+x.line).join('\n\n')
}
function guideReset(s){
 s.guideRun=(s.guideRun||0)+1;s.guidePages=new Map();
 s.el.querySelector('[data-guide-results]')?.replaceChildren()
}
function mountGuide(s,pane){
 pane.innerHTML=`<div class="st-guide">
 <h2>Revisão da aula</h2>
 <p>Consulte o PDF aberto em Material. A busca usa o texto do arquivo neste dispositivo.</p>
 <form><label for="stQuestion">O que você quer entender?</label>
 <div class="st-guide-row"><input id="stQuestion" maxlength="160" required placeholder="O que é memória de trabalho?"><button class="st-btn">Consultar PDF</button></div></form>
 <div data-guide-results aria-live="polite"></div>
 <h3>Notas da aula</h3>
 <p>Cole a transcrição ou importe TXT, SRT ou VTT. Os trechos ficam nesta sessão até fechar o Modo Aula.</p>
 <label class="st-guide-file">Importar transcrição<input type="file" accept=".txt,.srt,.vtt" data-transcript></label>
 <details class="st-voice"><summary>Transcrever trecho de áudio</summary>
 <p>Até 90 segundos e 10 MB por trecho. O áudio será enviado ao serviço de ditado da Psicoteca. Use apenas gravações autorizadas, sem dados sensíveis.</p>
 <input type="file" data-audio aria-label="Trecho de áudio" accept="audio/webm,audio/ogg,audio/mp4,.m4a">
 <label><input type="checkbox" data-consent> Tenho autorização para enviar este áudio.</label>
 <button type="button" class="st-btn" data-send>Enviar e transcrever</button><p aria-live="polite" data-audio-msg></p></details>
 <textarea data-guide-input maxlength="120000" rows="5" aria-label="Transcrição ou anotações" placeholder="Cole aqui as anotações da aula"></textarea>
 <div class="st-guide-row"><button type="button" class="st-btn" data-outline>Destacar trechos</button><button type="button" class="st-btn" data-download>Baixar notas</button></div>
 <p role="status"></p><textarea hidden data-notes rows="9" aria-label="Trechos selecionados para editar"></textarea>
 </div>`;
 const el=sel=>pane.querySelector(sel),out=el('[data-guide-results]'),input=el('[data-guide-input]'),notes=el('[data-notes]'),msg=el('[role=status]');
 guideReset(s);
 el('form').onsubmit=async e=>{
  e.preventDefault();
  const doc=s.doc,run=++s.guideRun,query=[...new Set(guideWords(el('input').value))];
  const valid=()=>session===s&&s.doc===doc&&run===s.guideRun&&user()===s.user&&(!s.restricted||access());
  if(!doc){out.textContent='Abra um PDF em Material e repita a consulta.';return}
  if(!query.length){out.textContent='Inclua o nome de um conceito.';return}
  const hits=[];let readable=false;
  try{
   for(let i=1;i<=doc.numPages&&valid();i++){
    if(!s.guidePages.has(i)){
     out.textContent='Lendo página '+i+' de '+doc.numPages+'…';
     const page=await doc.getPage(i);if(!valid())return;
     const content=await page.getTextContent();if(!valid())return;
     const text=content.items.map(x=>x.str).join(' ').replace(/\s+/g,' ').trim();
     s.guidePages.set(i,text);
     if(i%5===0)await new Promise(r=>setTimeout(r,0))
    }
    if(!valid())return;
    const text=s.guidePages.get(i);if(text)readable=true;
    let best=0,excerpt='';
    for(const sentence of text.split(/(?<=[.!?])\s+/)){
     const words=new Set(guideWords(sentence)),matches=query.filter(w=>words.has(w));
     if(!matches.length)continue;
     const score=matches.length+(/\b(significa|define|consiste|refere)\b| é /i.test(sentence) ? .25 : 0);
     if(score>best){
      best=score;
      const pos=sentence.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().indexOf(matches[0]);
      const start=Math.max(0,pos-140);
      excerpt=(start?'…':'')+sentence.slice(start,start+480)+(sentence.length>start+480?'…':'')
     }
    }
    if(best)hits.push({i,best,excerpt});
    if(i%20===0)await new Promise(r=>setTimeout(r,0))
   }
   if(!valid())return;
   out.textContent=hits.length?'Trechos de '+s.title:readable?'Nenhum trecho encontrado. Tente outro termo.':'Este PDF não tem texto pesquisável.';
   for(const hit of hits.sort((a,b)=>b.best-a.best).slice(0,4)){
    const block=document.createElement('article'),button=document.createElement('button');
    block.textContent=hit.excerpt;button.type='button';button.className='st-btn';button.textContent='Abrir página '+hit.i;
    button.onclick=()=>{
     if(!valid())return;
     const other=pane.dataset.side==='left'?'right':'left';
     s.page=hit.i;s.el.querySelector('.st-main').dataset.focus='both';
     if(s.layout[other]!=='material')switchStudy(s,other,'material');else void draw(s);
     const focus=s.el.querySelector('[data-st=focus] [data-st-label]');if(focus){focus.textContent='Só esquerda';focus.closest('button').setAttribute('aria-label','Mostrar somente painel esquerdo')}
    };
    block.append(button);out.append(block)
   }
  }catch(_){if(valid())out.textContent='Não foi possível ler o texto deste PDF. Tente outro arquivo.'}
 };
 // Envio explícito de um trecho pelo mesmo serviço autenticado do ditado.
 const audioFile=el('[data-audio]'),send=el('[data-send]'),audioMsg=el('[data-audio-msg]');
 send.onclick=async()=>{
  const file=audioFile.files[0];
  const type=file?.type.split(';')[0].replace('audio/x-m4a','audio/mp4');
  const ext=({'audio/webm':'webm','audio/ogg':'ogg','audio/mp4':'mp4'})[type];
  if(!file||!ext||!file.size||file.size>10*1024*1024){audioMsg.textContent='Selecione um áudio WebM, OGG ou M4A de até 10 MB.';return}
  if(!el('[data-consent]').checked){audioMsg.textContent='Confirme a autorização de envio antes de continuar.';return}
  const valid=()=>session===s&&s.user===user()&&!s.closing;
  const audio=document.createElement('audio'),url=URL.createObjectURL(file);
  const controller=s.voiceRequest=new AbortController();
  send.disabled=true;audioFile.disabled=true;audioMsg.textContent='Verificando trecho…';
  let timer=setTimeout(()=>controller.abort(),60000);
  try{
   await new Promise((resolve,reject)=>{
    audio.onloadedmetadata=resolve;audio.onerror=reject;
    controller.signal.addEventListener('abort',reject,{once:true});
    audio.preload='metadata';audio.src=url
   });
   if(!Number.isFinite(audio.duration)||audio.duration<=0||audio.duration>90.1){
    audioMsg.textContent='Use um arquivo com duração identificável de até 90 segundos. Para aulas longas, importe a transcrição.';return
   }
   const auth=await window.uentzoulAIAuth?.getSession?.();
   if(!valid()||!auth?.access_token||!el('[data-consent]').checked)throw Error();
   const cfg=JSON.parse(document.getElementById('uentzoul-auth-config').textContent);
   const form=new FormData();form.append('audio',new File([file],'aula.'+ext,{type}));
   audioMsg.textContent='Transcrevendo trecho…';
   const response=await fetch(cfg.url+'/functions/v1/ditado-voz',{method:'POST',signal:controller.signal,headers:{Authorization:'Bearer '+auth.access_token,apikey:cfg.publishableKey},body:form});
   if(!response.ok)throw Error();
   const text=String((await response.json()).text||'').trim();
   if(!text||!valid())throw Error();
   if(input.value.length+text.length+1>input.maxLength){audioMsg.textContent='Sem espaço nas notas. Transcrição: '+text;return}
   input.value=(input.value+'\n'+text).trim();audioMsg.textContent='Trecho adicionado. Revise a transcrição.';audioFile.value=''
  }catch(_){if(valid())audioMsg.textContent='Não foi possível transcrever. Confira o arquivo e a conexão ou importe o texto.'}
  finally{
   clearTimeout(timer);URL.revokeObjectURL(url);s.voiceRequest=null;
   send.disabled=false;audioFile.disabled=false;el('[data-consent]').checked=false
  }
 };
 el('[data-transcript]').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;e.target.value='';
  if(!/\.(txt|srt|vtt)$/i.test(file.name)||file.size>1000000){msg.textContent='Use TXT, SRT ou VTT de até 1 MB.';return}
  try{
   const raw=(await file.text()).replace(/\r/g,'').split('\n').filter(x=>!/^\s*(WEBVTT|\d+\s*$|.*-->)/.test(x)).join('\n').trim();
   if(!raw||raw.length+input.value.length+1>input.maxLength){msg.textContent='Importe um trecho com texto, até 120 mil caracteres no total.';return}
   input.value=(input.value+'\n'+raw).trim();msg.textContent='Transcrição adicionada.'
  }catch(_){msg.textContent='Não foi possível abrir a transcrição.'}
 };
 el('[data-outline]').onclick=()=>{
  if(!input.value.trim()){msg.textContent='Adicione a transcrição ou as anotações.';return}
  const next=guideHighlights(input.value);
  if(notes.value&&notes.value!==next&&!confirm('Substituir os trechos editados?'))return;
  notes.hidden=false;notes.value=next;msg.textContent='Trechos selecionados por palavras recorrentes. Revise e edite antes de baixar.';notes.focus()
 };
 el('[data-download]').onclick=()=>{
  const text=[notes.value,input.value].filter(Boolean).join('\n\n———\n\n');
  if(!text.trim()){msg.textContent='Adicione anotações antes de baixar.';return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='Notas-da-aula.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
}
function studyPane(s,tool){
 if(s.panes[tool])return s.panes[tool];
 const pane=document.createElement('section');pane.className='st-pane';pane.setAttribute('aria-label',studyNames[tool]);pane.hidden=true;
 if(tool==='guide'){mountGuide(s,pane);s.el.querySelector('.st-main').append(pane);s.panes.guide=pane;return pane}
 const frame=document.createElement('iframe');frame.className='st-tool-frame';frame.title=studyNames[tool];frame.referrerPolicy='same-origin';frame.allow='fullscreen';
 const urls={doc:'meu-espaco.html?v=20261215-fluid-v1&studyTool=doc',deck:'meu-espaco.html?v=20261215-fluid-v1&studyTool=deck',library:'biblioteca-modo-aula.html?v=20261207-books-v1',focus:'concentracao.html?v=20261215-fluid-v1',extras:'extras.html?v=20261207-study&study=1'};
 pane.append(frame);s.el.querySelector('.st-main').append(pane);frame.src=urls[tool];s.panes[tool]=pane;return pane;
}
function applyStudy(s){
 s.chord.reset();
 for(const pane of Object.values(s.panes)){pane.hidden=true;delete pane.dataset.side}
 for(const side of ['left','right']){
  const tool=s.layout[side],pane=studyPane(s,tool);pane.hidden=false;pane.dataset.side=side;
  const nav=s.el.querySelector('.st-tabs[data-side='+side+']');
  for(const b of nav.querySelectorAll('[data-study-tool]'))b.setAttribute('aria-pressed',String(b.dataset.studyTool===tool));
  const editor=nav.querySelector('[data-study-editor]'),group=editor.parentElement;
  editor.value=['doc','deck'].includes(tool)?tool:'';group.setAttribute('aria-pressed',String(tool==='doc'||tool==='deck'));
 }
 if(s.doc)requestAnimationFrame(()=>{if(session===s)void draw(s)});
}
function switchStudy(s,side,tool){
 if(!studyTools.includes(tool)||s.layout[side]===tool)return;
 const other=side==='left'?'right':'left';
 if(s.layout[other]===tool)s.layout[other]=s.layout[side];
 s.layout[side]=tool;applyStudy(s);saveStudy(s);
}
function setupStudy(s){
 const main=s.el.querySelector('.st-main');
 s.panes={material:main.querySelector('.st-material'),notebook:main.querySelector('.st-notebook')};
 for(const side of ['left','right']){
  const nav=studyTabbar(side);main.append(nav);
  nav.addEventListener('click',e=>{const b=e.target.closest('[data-study-tool]');if(b)switchStudy(s,side,b.dataset.studyTool)});
  nav.addEventListener('change',e=>{if(e.target.matches('[data-study-editor]'))switchStudy(s,side,e.target.value)});
 }
 s.layout=readStudy(s.user);setSplit(s,s.layout.split);applyStudy(s);
}
function open(_mode='class',subject=null){
 if(!config)return;if(session){close();return}if(!user()){window.uentzoulAIAuth?.openLogin?.();return}if(window.PSICO_NOTEBOOK_IS_PHONE?.()){config.notify?.('O Modo Aula está disponível em computadores e tablets.');return}
 const context=config.context(),sem=context.semester,subjects=context.subjects,initial=subject&&subjects[subject]?subject:'',el=document.createElement('dialog');el.id='psStudyDialog';el.setAttribute('aria-label','Modo Aula');
 const s=session={el,mode:'class',semester:sem,user:user(),trigger:document.activeElement,materials:[],doc:null,page:1,zoom:1,split:50,loadSeq:0,renderSeq:0,restricted:false,subject:initial,keys:chooseShortcuts(),chord:createMaterialChord()};
 const svg=(name)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',upload:'<path d="M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4"/>',left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',fit:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>'}[name]||'')+'</svg>';
 el.innerHTML='<header class="st-head"><div class="st-head-left"><button type="button" class="st-back" data-st="close" aria-label="Voltar ao Meu Espaço" title="Voltar ao Meu Espaço"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button><span class="st-head-separator" aria-hidden="true"></span><button type="button" class="st-brand" data-st="close" title="Voltar ao Meu Espaço" aria-label="Modo Aula — voltar ao Meu Espaço"><span class="st-brand-symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="9" height="14" rx="1"/><rect x="13" y="5" width="9" height="14" rx="1"/><path d="M15 9h5m-5 3h5m-5 3h3"/></svg></span><span class="st-brand-copy"><small>Meu Espaço</small><strong>Modo Aula</strong></span></button></div><div class="st-head-right"><span class="st-save-state" role="status">Configuração pessoal</span><div class="st-head-actions" role="group" aria-label="Visualização do Modo Aula"><button class="st-btn" data-st="focus" type="button" title="Alternar entre os painéis"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/></svg><span data-st-label>Só esquerda</span></button><button class="st-btn" data-st="tools" type="button" aria-pressed="false" aria-label="Ocultar ferramentas"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18M8 4v6m8-1v6M8 14v6"/></svg><span data-st-label>Ocultar ferramentas</span></button></div></div></header><div class="st-main" data-focus="both"><section class="st-pane st-material" aria-label="Leitor de material"><div class="st-material-head"><div class="st-file-head"><span class="st-file-icon">'+svg('file')+'</span><div class="st-file-copy"><span class="st-overline">Material de aula</span><strong class="st-file-title">Nenhum material aberto</strong></div><button class="st-btn st-primary" data-st="local" type="button" title="Importar material pessoal em PDF">'+svg('upload')+'<span>Importar PDF</span></button><input type="file" accept="application/pdf,.pdf" hidden data-st="file"></div><div class="st-toolbar st-source"><label>Disciplina<select class="st-select" data-st="subject" aria-label="Disciplina do material"><option value="">Todas as disciplinas</option>'+Object.entries(subjects).map(([k,n])=>'<option value="'+esc(k)+'" '+(k===initial?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label><label>Material da disciplina<select class="st-select" data-st="material" aria-label="Material PDF"></select></label></div><p class="st-import-help">O professor ainda não disponibilizou o material aqui? Importe o PDF baixado do Moodle, sem precisar vincular o e-mail acadêmico.</p></div><div class="st-import-error" role="alert" hidden></div><div class="st-import-overlay" aria-hidden="true" hidden><strong>Solte seu material aqui</strong><small>PDF · até 100 MB</small></div><div class="st-view" data-loaded="false"></div><footer class="st-reader-footer"><div class="st-toolbar"><div class="st-control-group"><button class="st-btn" data-st="prev" type="button" aria-label="Página anterior">'+svg('left')+'</button><span class="st-page" aria-live="polite">Sem documento</span><button class="st-btn" data-st="next" type="button" aria-label="Próxima página">'+svg('right')+'</button></div><div class="st-control-group"><button class="st-btn" data-st="minus" type="button" aria-label="Reduzir zoom">'+svg('minus')+'</button><span class="st-zoom-value">100%</span><button class="st-btn" data-st="plus" type="button" aria-label="Ampliar zoom">'+svg('plus')+'</button><button class="st-btn" data-st="fit" type="button" aria-label="Ajustar material à tela" title="Ajustar material à tela">'+svg('fit')+'</button></div></div><div class="st-progress" aria-hidden="true"><span></span></div><div class="st-reader-meta"><p class="st-key-hint" aria-live="polite">'+chordLabel+'</p><p class="st-note" role="status">Escolha um material.</p></div></footer></section><div class="st-divider" role="separator" tabindex="0" aria-label="Proporção do material" aria-orientation="vertical" aria-valuemin="25" aria-valuemax="75" aria-valuenow="50"></div><section class="st-pane st-notebook" aria-label="Caderno"><iframe class="st-frame" title="Caderno pessoal de anotações" referrerpolicy="same-origin"></iframe></section></div>';
 document.body.append(el);el.showModal();setupStudy(s);installLocalImport(s);noteFrame(s,initial);blank(s,'Abra seu material de aula','Escolha um material da disciplina ou importe o PDF que você baixou do Moodle. Continue usando qualquer ferramenta no outro painel.',true);controls(s);
 const list=()=>{s.materials=access()?config.materials(s.subject):[];el.querySelector('[data-st=material]').innerHTML='<option value="">'+(access()?'Escolha um PDF da disciplina':'Vincule o e-mail acadêmico para materiais')+'</option>'+s.materials.map((m,i)=>'<option value="'+i+'">'+esc(m.title)+'</option>').join('');};list();
 el.addEventListener('change',e=>{const a=e.target.dataset.st;if(a==='subject'){s.subject=e.target.value;list()}if(a==='material'&&e.target.value!=='')void load(s,e.target.value);if(a==='file'&&e.target.files?.[0]){const files=Array.from(e.target.files);e.target.value='';importLocal(s,files)}});
 el.addEventListener('click',e=>{const b=e.target.closest('button[data-st]');if(!b)return;const a=b.dataset.st;if(a==='close'){close();return}if(a==='local'){el.querySelector('[data-st=file]').click();return}if(a==='focus'){const main=el.querySelector('.st-main'),next=main.dataset.focus==='both'?'left':main.dataset.focus==='left'?'right':'both';s.chord.reset();main.dataset.focus=next;b.querySelector('[data-st-label]').textContent=next==='both'?'Só esquerda':next==='left'?'Só direita':'Dividir tela';b.setAttribute('aria-label',next==='both'?'Mostrar somente painel esquerdo':next==='left'?'Mostrar somente painel direito':'Mostrar os dois painéis');return}if(a==='tools'){const hidden=el.classList.toggle('st-hidden-tools');b.querySelector('[data-st-label]').textContent=hidden?'Mostrar ferramentas':'Ocultar ferramentas';b.setAttribute('aria-pressed',String(hidden));b.setAttribute('aria-label',hidden?'Mostrar ferramentas':'Ocultar ferramentas');try{el.querySelector('.st-frame').contentWindow.PSICO_NOTEBOOK_STUDY?.tools(hidden)}catch(_){}return}if(!s.doc)return;if(a==='prev')s.page=Math.max(1,s.page-1);if(a==='next')s.page=Math.min(s.doc.numPages,s.page+1);if(a==='minus')s.zoom=Math.max(.5,s.zoom-.15);if(a==='plus')s.zoom=Math.min(3,s.zoom+.15);if(a==='fit')s.zoom=1;void draw(s)});
 el.addEventListener('cancel',e=>{e.preventDefault();close()});
 const divider=el.querySelector('.st-divider'),main=el.querySelector('.st-main');divider.addEventListener('pointerdown',e=>{divider.setPointerCapture(e.pointerId);e.preventDefault()});divider.addEventListener('pointermove',e=>{if(divider.hasPointerCapture(e.pointerId)){const r=main.getBoundingClientRect(),padding=parseFloat(getComputedStyle(main).paddingLeft)||0,available=Math.max(1,r.width-2*padding-divider.offsetWidth);setSplit(s,(e.clientX-r.left-padding-divider.offsetWidth/2)/available*100)}});divider.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setSplit(s,s.split+(e.key==='ArrowRight'?3:-3));saveStudy(s)}});
 divider.addEventListener('lostpointercapture',()=>saveStudy(s));let timer=0;s.resize=new ResizeObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>{if(session===s&&s.doc&&!s.panes.material.hidden)void draw(s)},130)});s.resize.observe(el.querySelector('.st-view'));
 s.guard=setInterval(()=>{if(user()!==s.user){close();return}if(s.restricted&&!access()){guideReset(s);s.loadSeq++;s.renderSeq++;s.task?.cancel?.();s.loading?.destroy?.();s.doc?.destroy?.();s.doc=null;s.restricted=false;list();controls(s);blank(s,'Acesso acadêmico encerrado','Vincule novamente seu e-mail para abrir materiais da disciplina.')}},1200);
}
window.PSICO_STUDY={configure(c){config=c},open,close,lab:renderLab,cases,syncShortcuts,handleMaterialKey,chooseShortcuts,createMaterialChord,resetMaterialKeys,normalizeStudy,localPDFError};
document.addEventListener('click',e=>{const b=e.target.closest('[data-st-case-action]');if(b){caseAction(b);return}},true);
})();