/* Página inicial • PsicoTeca. Desenho paramétrico do Prédio 11. */
(() => {
'use strict';
const arrow='<svg class="pt-arrow" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12H20M13 5L20 12L13 19"/></svg>';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const iconPaths={
 inteligencia:'M4 4H13V13H4ZM19 8.5A4.5 4.5 0 1 0 28 8.5A4.5 4.5 0 1 0 19 8.5M8.5 18L14 28H3ZM23.5 17.5L29 23L23.5 28.5L18 23Z',
 basesbiologicas:'M8 3C8 15 24 17 24 29M24 3C24 15 8 17 8 29M9 7H23M12 11H20M12 21H20M9 25H23',
 psicopatologia:'M10 28V24C7 22 5 19 5 14A10.5 10.5 0 0 1 26 14L29 19H25V24H20V28M9 15H12L14 10L17 19L19 14H22',
 observacao:'M7 21H5Q3 21 3 19V8Q3 6 5 6H26Q29 6 29 9V19Q29 21 26 21H15L8 27V21ZM8 13V15M12 10V18M16 12V16M20 9V19M24 13V15',
 grupos2:'M19.5 10A3.5 3.5 0 1 1 12.5 10A3.5 3.5 0 1 1 19.5 10M9 26V24A7 7 0 0 1 23 24V26ZM8 8A3 3 0 1 0 8 14M24 8A3 3 0 1 1 24 14M7 17Q2.5 18 2.5 23H5M25 17Q29.5 18 29.5 23H27',
 psiquismo:'M12 4H20M16 4V28M11 28H21M3 8Q6 8 6 11C6 24 26 24 26 11Q26 8 29 8M10 10C10 17 22 17 22 10',
 escolar:'M3 9Q9 7 16 11Q23 7 29 9V26Q22 24 16 28Q10 24 3 26ZM16 11V28M7 14Q10 14 12 15M7 18Q10 18 12 19M20 15Q22 14 25 14M20 19Q22 18 25 18M16 3V6M9 4L11 6M23 4L21 6',
 etica:'M16 4V27M9 28H23M4 9L16 7L28 9M8 9L3 19H13L8 9M24 9L19 19H29L24 9M3 19C4 24 12 24 13 19M19 19C20 24 28 24 29 19',
 familia:'M3 15L16 4L29 15M6 16V27H26V16M16 23C5 16 14 12 16 17C18 12 27 16 16 23Z',
 tcc:'M13 8L6 21M19 8L26 21M9 25H23M19.5 6A3.5 3.5 0 1 1 12.5 6A3.5 3.5 0 1 1 19.5 6M9 25A3.5 3.5 0 1 1 2 25A3.5 3.5 0 1 1 9 25M30 25A3.5 3.5 0 1 1 23 25A3.5 3.5 0 1 1 30 25',
 avaliacao:'M11 6H6V28H26V6H21M12 4H20V9H12ZM10 15L12 17L16 13M19 15H22M10 22H22',
 social:'M16 3A13 13 0 1 0 16 29A13 13 0 1 0 16 3M16 3C8 9 8 23 16 29C24 23 24 9 16 3M4 11H28M4 21H28',
 processos:'M2 16Q16 -2 30 16Q16 34 2 16ZM21 16A5 5 0 1 1 11 16A5 5 0 1 1 21 16',
 desenvolvimento:'M16 28V14Q16 4 28 4Q28 15 16 15M16 21Q5 21 4 10Q15 10 16 21M8 28H24',
 profissao:'M4 9H28V26H4ZM11 9V5H21V9M4 15L16 19L28 15M16 17V21',
 historia:'M6 9A13 13 0 1 1 4 19M5 3V10H12M16 9V16L21 19',
 epistemologia:'M20 25H12C12 20 6 19 6 13A10 10 0 0 1 26 13C26 19 20 20 20 25ZM13 29H19M16 24V15L12 12M16 15L20 12',
 sociocognitivas:'M20 15A8 8 0 1 0 4 15A8 8 0 1 0 20 15M28 15A8 8 0 1 0 12 15A8 8 0 1 0 28 15M16 24V28M12 28H20'
};
Object.assign(iconPaths,{meta:iconPaths.psiquismo,grupos:iconPaths.grupos2,direitos:iconPaths.etica});
function icon(id){return '<svg viewBox="0 0 32 32" aria-hidden="true" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" fill-opacity=".09" d="'+(iconPaths[id]||iconPaths.psiquismo)+'"/></svg>'}
const dateFmt=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'numeric',month:'long',weekday:'long'});
const timeFmt=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date());
const header=()=>'<div class="pt-welcome"><strong>'+dateFmt.format(new Date()).replace(' 1 de ',' 1º de ')+'</strong><time>'+timeFmt.format(new Date())+'</time></div>';
// Uma só geometria para todos os períodos. A luz e o céu mudam sem trocar a árvore SVG.
const defs=`<defs>
<linearGradient id="p11sky" x2="0" y2="1"><stop stop-color="var(--zen)"/><stop offset=".86" stop-color="var(--air)"/></linearGradient>
<linearGradient id="p11tower"><stop stop-color="var(--shade)"/><stop offset=".47" stop-color="var(--stone)"/><stop offset=".79" stop-color="var(--lit)"/><stop offset="1" stop-color="var(--stone)"/></linearGradient>
<linearGradient id="p11glass" x2=".18" y2="1"><stop stop-color="var(--deep)"/><stop offset="1" stop-color="var(--glass)"/></linearGradient>
<radialGradient id="p11halo"><stop stop-color="var(--sunlight)" stop-opacity=".67"/><stop offset="1" stop-color="var(--sunlight)" stop-opacity="0"/></radialGradient>
<pattern id="p11door" width="6" height="5" patternUnits="userSpaceOnUse"><rect width="6" height="5" fill="var(--deep)"/><path d="M0 5V0H6" stroke="var(--stone)" stroke-width=".8"/></pattern>
<g id="p11bay"><rect width="32" height="13" fill="var(--stone)"/><path d="M2 1H31V10H2Z" fill="url(#p11glass)"/><path d="M2 1H31V3H2Z" fill="var(--deep)"/><path d="M2 5H31M9 2V10M16 2V10M23 2V10" stroke="var(--deep)" stroke-width=".85"/><path d="M1 0V12H32" stroke="var(--lit)" stroke-width="1.4" fill="none"/><path d="M3 0V13" stroke="var(--shade)" stroke-width="1"/></g>
<g id="p11palm"><path d="M-3 0Q1-37-2-66Q4-46 2 0" fill="var(--bark)"/>
<g fill="var(--leaf)"><path d="M0-64Q-25-83-34-55Q-20-69 0-64M0-64Q15-87 32-64Q16-72 0-64M0-65Q-12-91-25-82Q-10-81 0-65M0-65Q-21-64-18-40Q-12-56 0-65M0-64Q21-70 24-47Q17-58 0-64M0-64Q-6-85 9-94Q2-80 0-64"/></g>
<path fill="var(--green)" d="M0-64Q14-84 24-79Q14-77 0-64M0-64Q6-59 6-41Q17-61 0-64M0-64Q-24-76-29-66Q-18-70 0-64"/></g>

</defs>`;
function draw(){
 const stars=repeat(36,i=>'<circle cx="'+(i*131%890)+'" cy="'+(4+i*53%81)+'" r="'+(.55+i%4*.2)+'"/>');
 const bays=repeat(7,y=>repeat(6,x=>'<g transform="translate('+x*32+' '+y*13+')"><use href="#p11bay"/>'+((x*5+y*3+x*y)%7<2?'<path fill="#ffda85" opacity="var(--windows)" d="M4 3H15V9H4ZM17 3H23V9H17Z"/>':'')+'</g>'));
 const wing='<path data-pt-trace="0" d="M0-5H192V120H0Z" fill="var(--shade)"/><path d="M0-5H192V0H0Z" fill="var(--lit)"/>'+bays+'<rect y="94" width="192" height="28" fill="url(#p11door)"/>'+repeat(7,i=>'<path d="M'+32*i+' 92v31" stroke="var(--stone)" stroke-width="4"/>');
 const holes=repeat(16,i=>{let a=(i-7.5)*.175;let x=520+65*Math.sin(a),y=10+16*(1-Math.cos(a));return '<path d="M'+x+' '+y+'v112" stroke="var(--shade)" stroke-width=".48" opacity=".52"/>'+repeat(14,j=>'<rect x="'+(x+4.1*Math.cos(a))+'" y="'+(y+4+j*7.4)+'" width="'+(2.65*Math.cos(a))+'" height="1.9" fill="var(--deep)" opacity=".83"/>')});
 const canopy=repeat(5,i=>'<path d="M'+(425+i*6)+' '+(121+i*5)+' Q520 '+(84+7*i)+' '+(615-i*6)+' '+(121+i*5)+'"/>');

 return `<div class="pt-pano" role="img" aria-label="Ilustração do Prédio 11 da PUCRS com a luz de Porto Alegre"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${defs}
 <path fill="url(#p11sky)" d="M-1400 -400H2200V210H-1400Z"/>
 <g fill="white" opacity="var(--stars)">${stars}</g>
 <g class="pt-orb"><circle r="109" fill="url(#p11halo)"/><circle r="23" fill="var(--sunlight)"/><path d="M8-21A23 23 0 1 1-20 11Q9 15 8-21" fill="var(--zen)" opacity="var(--stars)"/></g>
 <g class="pt-vapor" opacity=".33" fill="var(--haze)"><path d="M-5 43Q20 39 75 37Q86 20 110 30Q130 12 159 33Q181 33 187 38L248 43Z M615 25L690 19Q709 6 728 17Q745 10 761 20L832 25Z M249 75L300 72Q313 66 336 70L374 76Z"/></g>
 <path d="M-600 142L8 107Q88 78 211 117T442 109T703 118T917 85L1410 104V190H-600Z" fill="var(--glass)" opacity=".8"/>

 <g transform="matrix(1 -.17 -.11 1 269 65)">${wing}</g><g transform="matrix(-1 -.17 .11 1 771 65)">${wing}</g>
 <path fill="var(--deep)" d="M443 50L460 32H580L597 50V178H443Z"/>
 <path data-pt-trace="0" fill="url(#p11tower)" d="M455 31Q520-13 585 31V142H455Z"/>${holes}
 <path data-pt-trace="55" d="M455 57Q520 18 585 57M455 85Q520 47 585 85M455 112Q520 74 585 112" fill="none" stroke="var(--shade)" stroke-width=".7" opacity=".65"/>
 <path data-pt-trace="55" d="M515 7H525V114H515Z" fill="url(#p11glass)"/>${repeat(7,i=>'<path stroke="var(--stone)" stroke-width="1.6" d="M515 '+(17+i*13)+'h10"/>')}
 <path d="M443 131H597V174H443Z" fill="url(#p11door)"/><path d="M444 137V176M485 129V176M555 129V176M596 137V176" stroke="var(--stone)" stroke-width="6"/>
 <path data-pt-trace="135" d="M496 175V148H544V175" fill="var(--deep)" stroke="var(--stone)" stroke-width="2"/><path d="M520 148V175" stroke="var(--stone)" stroke-width="1.5"/>
 <path d="M456 86L425 121M584 86L615 121" stroke="var(--red)" stroke-width="1.5"/>
 <path data-pt-trace="90" d="M425 121Q520 84 615 121L589 144Q520 119 451 144Z" fill="var(--awning)"/>
 <g stroke="var(--red)" stroke-width="2.5" fill="none">${canopy}<path d="M425 121L450 143M615 121L590 143M520 103V131M468 108L482 135M572 108L558 135M442 115L459 139M598 115L581 139"/><path d="M425 121Q520 84 615 121" stroke-width="4"/></g>
 <path d="M-900 172H1600V212H-900Z" fill="var(--leaf)"/><path d="M429 172H607L677 184H360Z" fill="var(--stone)"/>
 <use href="#p11palm" transform="translate(312 173) scale(1.17)"/>

 <g fill="var(--shade)" stroke="var(--lit)" stroke-width="1"><path d="M304 164H409L417 173H302Z M631 164H731L736 173H622Z"/></g>
 <path fill="var(--green)" d="M307 164q18-8 44-4t54 4zm331 0q14-6 45-5t44 5Z"/>
 <path data-pt-trace="145" d="M437 172H604M424 175H618M413 178H632" stroke="var(--lit)" stroke-width="1.4"/>
 <path d="M168 50q7-1 12 5q3-7 11-7m-4-8q5-1 8 4q4-6 9-5M794 43q6-3 10 3q4-8 10-7" fill="none" stroke="var(--deep)" stroke-width="1.7" stroke-linecap="round"/>
 </svg></div>`;
}
const panorama=draw();
const colors='zen air stone lit shade deep glass bark leaf green red awning sunlight haze'.split(' ');
const night='11163e 665497 68698a 9294b0 3d4266 1a203c 403f67 171831 1c2640 29415c bd3747 ae8180 fffff2 615c99';
const noon='508ecd b2e5f3 e1d5c4 fff8e5 998b86 24364a 59748a 654841 255357 589967 d53235 fbe1ca fff7c0 ffffff';
const dusk='735d9f ffa077 d49e88 ffd2a0 7a6171 322e50 755779 422e40 233453 526064 cb3349 f4b28f ffe5a2 ffd3bc';
const morning='858fd3 ffc5ae d8bcb0 ffe5c8 957e88 2c3555 7284a1 473445 2b4454 688579 c63845 fddcc4 ffefd7 ffe6d8';
const afternoon='5683bd f4d5aa e5c9ab fff1c1 9f8583 363550 65728c 5c4647 2e4c4b 80915c d52d38 fbd0b0 fff1b4 fffcea';
function light(){
 const t=new Date(),hm=timeFmt.format(t),[h,m]=hm.split(':').map(Number),hour=h+m/60;
 // Aproximação do ciclo solar de Porto Alegre (-30°, -51°), em hora de Brasília.
 const day=Math.floor((Date.parse(today())-Date.UTC(+today().slice(0,4),0,0))/86400000);
 const angle=2*Math.PI*(day-81)/365,decl=.409*Math.sin(angle),span=12/Math.PI*Math.acos(.57735*Math.tan(decl)-.017);
 const midday=12.408-(9.87*Math.sin(2*angle)-7.53*Math.cos(angle)-1.5*Math.sin(angle))/60;
 const dawn=midday-span,set=midday+span;
 const seq=[[0,night,1],[dawn-.72,night,1],[dawn+.1,morning,.13],[dawn+1.8,noon,0],[midday+1.1,noon,0],[set-1.75,afternoon,0],[set-.17,dusk,.34],[set+.8,night,1],[24,night,1]];
 const j=seq.findIndex(s=>s[0]>hour),[a,p,u]=seq[j-1],[b,q,v]=seq[j],ratio=(hour-a)/(b-a),factor=ratio*ratio*(3-2*ratio),root=document.documentElement.style;
 const mix=(x,y)=>x+(y-x)*factor,amt=mix(u,v);
 const toRGB=s=>s.split(' ').map(c=>c.match(/../g).map(x=>parseInt(x,16)));
 const first=toRGB(p),last=toRGB(q);
 colors.forEach((name,i)=>root.setProperty('--p11-'+name,'rgb('+first[i].map((x,k)=>Math.round(mix(x,last[i][k]))).join(',')+')'));
 root.setProperty('--p11-stars',Math.max(0,(amt-.36)/.64));
 root.setProperty('--p11-windows',amt*.9);
 const f=Math.min(1,Math.max(0,(hour-dawn)/(set-dawn))),star=amt>.82;
 root.setProperty('--p11-x',(star?281:242+f*95)+'px');
 root.setProperty('--p11-y',(star?30:56-30*Math.sin(f*Math.PI))+'px');
 document.querySelectorAll('#main .pt-welcome time').forEach(el=>{if(el.textContent!==hm)el.textContent=hm});
}
const pdf='https://portal.pucrs.br/wp-content/uploads/2026/12/2026_12_08-calendario_academico-presencial-graduacao_e_pos-2027.pdf';
const portal='https://portal.pucrs.br/sou-aluno/',events='https://portal.pucrs.br/eventos/';
const entries=[
 ['2027-01-05','Até 5 jan','Graduação','Planeje sua grade para 2027/1','Ver orientações','https://portal.pucrs.br/noticias/ensino/planejamento-de-matricula/'],
 ['2027-01-08','6 a 8 jan','Graduação presencial','Matrículas para 2027/1','Consulte o calendário oficial',pdf],
 ['2027-02-22','22 fev','Calendário geral','Início das aulas da graduação presencial','Ver calendário da PUCRS',pdf],
 ['2027-03-12','22 fev a 12 mar','Matrícula','Complementação e recursos de matrícula','Consultar prazos da graduação',pdf],
 ['2027-05-21','4 a 21 mai','Graduação presencial','Avaliação da graduação','Ver calendário da PUCRS',pdf],
 ['2027-06-11','7 a 11 jun','Pesquisa e extensão','Salão de Iniciação Científica e Extensão','Conferir as datas oficiais',pdf],
 ['2027-06-23','23 jun','Graduação presencial','Prazo para trancamento e cancelamento de disciplinas','Consultar o calendário',pdf],
 ['2027-07-03','28 jun a 3 jul','Avaliações','Período das provas de G2','Ver calendário da graduação',pdf],
 ['2027-07-14','12 a 14 jul','Matrículas','Matrículas da graduação para 2027/2','Conferir o calendário',pdf+'#page=2'],
 ['2027-08-02','2 ago','Calendário geral','Início do segundo semestre letivo da graduação','Conferir a data',pdf+'#page=2'],
 ['2027-10-21','19 a 21 out','Vida acadêmica','Semana Acadêmica Integrada da PUCRS','Ver calendário da PUCRS',pdf+'#page=2'],
 ['9999','Agenda','Eventos','Palestras e encontros na PUCRS','Consultar a programação',events],
 ['9999','Portal','Vida acadêmica','Serviços e calendário do estudante','Acessar o portal',portal],
 ['9999','Campus','PUCRS','Notícias da Universidade','Explorar a Universidade','https://portal.pucrs.br/']
];
const cards=()=>entries.filter(item=>item[0]>=today());
// Fotos da matéria ou do acervo institucional para os avisos do calendário.
const campus='https://portal.pucrs.br/wp-content/uploads/';
const photos={
 grade:'2024/07/Planejamento-de-Matriculas-1.png',
 volta:'2026/03/Volta-as-aulas_2026_Giordano-Toldo_Bibiana-17.jpg',
 semana:'2025/11/Texturas-Planeta_Famecos_29-10-2025_Rafaela-Redin-16-scaled.jpg',
 pesquisa:'2026/06/PESQUISA_Abertura_Sic_Giordano-Toldo-14.jpg',
 alunos:'2026/02/Volta-as-aulas_Giordano-Toldo_-19.jpg',
 aula:'2026/08/Volta-as-aulas_Giordano-Toldo_-16.jpg',
 patio:'2026/08/Volta-as-aulas_Giordano-Toldo_-21.jpg'
};
const photoFor={
 '2027-01-05':'grade','2027-01-08':'alunos','2027-02-22':'volta','2027-03-12':'aula',
 '2027-05-21':'patio','2027-06-11':'pesquisa','2027-06-23':'alunos','2027-07-03':'aula',
 '2027-07-14':'grade','2027-08-02':'volta','2027-10-21':'semana',
 Agenda:'pesquisa',Portal:'alunos',Campus:'patio'
};
const credit=key=>'Foto: '+(key==='semana'?'Rafaela Redin':'Giordano Toldo')+' / PUCRS';
function photo(end,date,featured){
 const key=photoFor[end]||photoFor[date]||'volta';
 const path='assets/noticias/'+key+'-';
 const srcset=featured?'':' srcset="'+[108,144,324].map(w=>path+w+'.webp '+w+'w').join(', ')+'" sizes="(max-width: 1450px) 108px, 144px"';
 return '<span class="pt-photo"><img class="pt-news-art" alt="" aria-hidden="true" decoding="async" referrerpolicy="no-referrer"'+srcset+' src="'+campus+photos[key]+'" title="'+credit(key)+'">'+
  (featured?'<span class="pt-credit" aria-hidden="true">'+credit(key)+'</span>':'')+'</span>';
}
document.addEventListener('error',e=>{
 const img=e.target;
 if(!img.classList?.contains('pt-news-art'))return;
 if(img.hasAttribute('srcset')){img.removeAttribute('srcset');return}
 if(img.src===campus+photos.volta){img.parentElement.hidden=true;return}
 img.src=campus+photos.volta;
 img.title=credit('volta');
 if(img.nextElementSibling)img.nextElementSibling.textContent=img.title;
},true);
const external='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>';
function row([end,date,category,title,link,url],featured,index){
 const kind=/Calendário|Avaliações/.test(category)?'calendar':/Pesquisa|Eventos|Vida acadêmica/.test(category)?'campus':'study';
 const state=index==null?'':featured?(index?' inert':''):(index?'':' hidden');
 return '<a class="'+(featured?'pt-feature':'pt-news-row')+'" data-kind="'+kind+'" href="'+url+'" target="_blank" rel="noopener noreferrer" title="Abrir fonte oficial da PUCRS em nova aba"'+state+'>'+
  photo(end,date,featured)+'<span class="pt-story"><span class="pt-byline"><span>'+category+'</span><span>'+date+'</span></span><strong>'+title+'</strong>'+
  (featured?'<em>'+link+arrow+'</em>':'')+'</span>'+(featured?'':external)+'</a>';
}
function news(short=false){
 const list=cards().slice(0,3);
 const step=(dir,label)=>'<button type="button" data-news-step="'+dir+'" aria-label="'+label+'"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(dir<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'"/></svg></button>';
 return '<section class="pt-news'+(short?' pt-strip':'')+'" aria-label="Notícias da PUCRS"><div class="pt-news-header"><h2>Notícias da PUCRS</h2><button type="button" data-pt-news>Ver todas '+arrow+'</button></div>'+
  '<div class="pt-lead" role="group" aria-label="Destaques"><div class="pt-news-nav">'+step(-1,'Destaque anterior')+'<span>1 / '+list.length+'</span>'+step(1,'Próximo destaque')+'</div>'+
  '<div class="pt-slides" aria-live="polite" aria-atomic="true">'+list.map((n,i)=>row(n,true,i)).join('')+'</div></div>'+
  '<div class="pt-headlines">'+list.map((n,i)=>row(n,false,i)).join('')+'</div></section>';
}
function changeStory(panel,delta){
 const slides=[...panel.querySelectorAll('.pt-feature')];
 const next=(slides.findIndex(a=>!a.hasAttribute('inert'))+delta+slides.length)%slides.length;
 slides.forEach((a,i)=>a.toggleAttribute('inert',i!==next));
 panel.querySelectorAll('.pt-news-row').forEach((a,i)=>a.hidden=i===next);
 panel.querySelector('.pt-news-nav span').textContent=(next+1)+' / '+slides.length;
}
document.addEventListener('click',e=>{
 const step=e.target.closest('[data-news-step]');
 if(step)changeStory(step.closest('.pt-news'),Number(step.dataset.newsStep));
});
document.addEventListener('keydown',e=>{
 const nav=e.target.closest('.pt-news-nav');
 if(!nav||e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 changeStory(nav.closest('.pt-news'),e.key==='ArrowLeft'?-1:1);
});
function allNews(){
 const d=document.createElement('dialog');d.id='pt-news-dialog';d.setAttribute('aria-labelledby','ptNewsTitle');
 d.innerHTML='<div class="pt-news-header"><h2 id="ptNewsTitle">Notícias da PUCRS</h2><button type="button" aria-label="Fechar notícias">×</button></div><p>Datas da graduação presencial e oportunidades no campus. Cada item abre a fonte oficial em outra aba.</p>'+cards().map(x=>row(x,false)).join('');
 d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.onclose=()=>d.remove();document.body.appendChild(d);d.showModal();
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-pt-news],[data-pt-list]');if(!target)return;
 if(target.hasAttribute('data-pt-news')){allNews();return}
 const list=document.documentElement.classList.toggle('pt-list');target.setAttribute('aria-pressed',String(list));
});
function setupSubjects(){
 const fly=document.getElementById('ptSubjectFlyout'),btn=document.getElementById('ptSubjects');
 if(!fly||!btn)return;
 const native=typeof fly.hidePopover==='function';
 const open=()=>native?fly.matches(':popover-open'):fly.classList.contains('pt-open');
 const close=()=>{if(native){if(open())fly.hidePopover()}else{fly.classList.remove('pt-open');btn.setAttribute('aria-expanded','false')}};
 const place=()=>{
   const r=btn.getBoundingClientRect(),side=btn.closest('#siteSidebar').getBoundingClientRect();
   const w=fly.offsetWidth,h=fly.offsetHeight;
   fly.style.left=(side.right+12+w<=innerWidth-12?side.right+12:(innerWidth-w)/2)+'px';
   fly.style.top=Math.max(12,Math.min(r.top-12,innerHeight-h-12))+'px';
 };
 fly.addEventListener('beforetoggle',e=>{if(e.newState==='open')requestAnimationFrame(place)});
 fly.addEventListener('click',e=>{if(e.target.closest('[data-action]'))close()});
 window.addEventListener('uentzoul:route',close);
 window.addEventListener('resize',()=>{if(open())place()});
 if(!native){
   btn.setAttribute('aria-expanded','false');
   btn.addEventListener('click',()=>{if(open())return close();fly.classList.add('pt-open');btn.setAttribute('aria-expanded','true');place()});
   fly.querySelector('button').addEventListener('click',close);
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open()){close();btn.focus()}});
   document.addEventListener('click',e=>{if(open()&&!btn.contains(e.target)&&!fly.contains(e.target))close()});
 }
}
document.addEventListener('DOMContentLoaded',setupSubjects);
function start(){light();setInterval(()=>{if(!document.hidden&&document.querySelector('#main .pt-welcome'))light()},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)light()});window.addEventListener('uentzoul:route',()=>{if(document.querySelector('#main .pt-welcome'))light()})}
const listButton='<button class="pt-toggle" type="button" data-pt-list aria-label="Alternar entre lista e grade" aria-pressed="false"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M6 5H18M6 10H18M6 15H18M2 5H2.2M2 10H2.2M2 15H2.2"/></svg><span></span></button>';
window.PTInicio=Object.freeze({icon,header,news,panorama,arrow,
 get listButton(){
  return document.documentElement.classList.contains('pt-list')
   ?listButton.replace('aria-pressed="false"','aria-pressed="true"'):listButton;
 }
});start();
})();