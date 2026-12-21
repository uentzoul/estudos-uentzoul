(function () {
  'use strict';

  // Alcance do último nível do painel. Cada dupla vem da sua própria série.
  // Milgram, 1965, Human Relations 18, pp. 62, 65–66, e JPSP 1, tabela 1.
  const pairs = [
    {
      name: 'Proximidade', variant: 'near',
      labels: ['Salas separadas', 'Mesma sala'], counts: [25, 16],
      note: [
        'O participante ouvia pela porta os protestos do aluno, que ficava na sala ao lado.',
        'O aluno ficava ao lado do participante, que podia ouvir e ver seus protestos.'
      ],
      insight: 'Com o aluno à vista, mais pessoas interromperam a tarefa. Também mudou a forma dos protestos, que passaram de uma gravação para uma atuação ao vivo.'
    },
    {
      name: 'Autoridade', variant: 'phone',
      labels: ['Na sala', 'Por telefone'], counts: [26, 9],
      note: [
        'O pesquisador dava as instruções pessoalmente, a poucos passos do participante.',
        'O pesquisador saía da sala e passava a dar as instruções por telefone.'
      ],
      insight: 'À distância, alguns participantes diziam seguir as ordens, mas usavam níveis menores. O aparelho registrava a diferença.'
    },
    {
      name: 'Colegas', variant: 'peers',
      labels: ['Sem colegas', 'Colegas param'], counts: [26, 4],
      note: [
        'O participante fazia a tarefa sem colegas, sob a orientação do pesquisador.',
        'Dois atores no papel de colegas se recusavam a continuar, um de cada vez.'
      ],
      insight: 'Com dois exemplos de recusa, 36 dos 40 pararam antes do fim. Ver alguém dizer “não” pode ter tornado essa opção mais fácil de imaginar.'
    }
  ];
  const icons = {
    near: '<path d="M3 12h18m-5-5 5 5-5 5M8 7l-5 5 5 5"/>',
    phone: '<path d="M5 3h3l2 5-2 3q2 4 5 5l3-2 5 2v3q-1 3-5 2Q5 17 3 7q-1-4 2-4Z"/><path d="M14 3q6 1 7 7m-7-3q2 0 3 3"/>',
    peers: '<circle cx="12" cy="7" r="3"/><path d="M6 20v-2a6 6 0 0 1 12 0v2M4 6a3 3 0 1 1 0 6m-3 7v-2q0-3 4-3M20 6a3 3 0 1 0 0 6m3 7v-2q0-3-4-3"/>',
    done: '<path d="m4 12 6 6L20 6"/>',
    next: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    retry: '<path d="M3 4v6h6M3 10a9 9 0 1 1 1 8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/>'
  };
  function icon(id) {
    return `<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[id]}</svg>`;
  }
  const repeat = (n, render) => Array.from({length: n}, (_, i) => render(i)).join('');

  // Original cutaway illustration. Each object that changes between A and B
  // stays in the same SVG, so a switch also shows what stayed in place.
  function pendant(x, y) {
    return `<g transform="translate(${x} ${y})">
      <path d="M0-70V-21" stroke="#181f2c" stroke-width="4"/>
      <g class="mg-illumination">
        <path d="M-31 0 31 0 122 240H-122Z" fill="url(#mgBeam)"/>
        <ellipse cy="50" rx="123" ry="125" fill="url(#mgLight)"/>
      </g>
      <path d="M-31 2Q-30-13-6-17V-24H6V-17Q30-13 31 2" fill="url(#mgMetal)"/>
      <path d="M-33 0H33" stroke="#242d38" stroke-width="5"/>
      <ellipse cy="3" rx="31" ry="4" fill="#ffd878"/>
      <ellipse cy="4" rx="21" ry="3.5" fill="#fff9ca"/>
    </g>`;
  }

  function head(x, y, hair, skin, glasses) {
    return `<g transform="translate(${x} ${y})">
      <path d="M-11-22-11 0 6 4 7-17Z" fill="#b76c51"/>
      <path d="M-11-11Q-19-18-17-34Q-15-50 4-46Q20-45 18-28L22-21L18-19Q18-7 13-6L3-7Z" fill="${skin}"/>
      <path d="M-14-9Q-24-22-20-37Q-19-44-11-44Q5-57 21-45Q24-39 17-35L11-38Q6-31-3-32L-4-19L-9-19L-10-11Z" fill="${hair}"/>
      <path d="M-18-39Q-5-46 12-46L1-43-10-39Z" fill="#ffeaaf" opacity=".3"/>
      <ellipse cx="-8" cy="-22" rx="4" ry="5" fill="${skin}"/>
      <path d="M9-30 15-30M12-15h5" fill="none" stroke="#663a2e" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="13" cy="-25" r="1.6" fill="#242435"/>
      ${glasses ? '<path d="M-6-26 6-27M6-28H19V-23Q18-19 13-19Q7-19 6-24Z" stroke="#1d3041" stroke-width="2" fill="none"/>' : ''}
    </g>`;
  }

  function seated(x, y, direction, coat, hair, skin) {
    return `<g transform="translate(${x} ${y}) scale(${direction} 1)">
      <ellipse cx="6" cy="2" rx="69" ry="8" fill="#121c32" opacity=".62"/>
      <path d="M-28-118V1M19-57 22 1" stroke="#202937" stroke-width="7"/>
      <rect x="-37" y="-119" rx="5" width="13" height="45" fill="#8f583c"/>
      <rect x="-32" y="-62" rx="4" width="61" height="9" fill="#ad6942"/>
      <path d="M-19-70Q-20-58 23-58Q12-25 11-6H27L46-44V-66Z" fill="#182637"/>
      <path d="M-19-78Q-22-59-6-59H38L41-7H57L61-55Q61-70 51-72L14-83Z" fill="#2f3943"/>
      <path d="M9-10H27L39-3V1H8ZM39-9H59L72-3V1H39Z" fill="#141f2a"/>
      ${head(0,-122,hair,skin,false)}
      <path d="M-14-128Q-26-123-25-103L-24-74Q-5-78 17-72L18-103L8-122Z" fill="${coat}"/>
      <path d="M-9-126 2-116 9-123 5-129Z" fill="#fff0c4"/>
      <path d="M-15-117-21-89Q-21-78-8-79L30-84 30-94-5-95-6-113Z" fill="#1b1727" opacity=".25"/>
      <path d="M26-90Q37-95 47-90L48-85L26-84Z" fill="${skin}"/>
      <path d="M-12-115Q-9-120-4-111L0-94L29-93V-82L-5-82Q-12-82-14-89Z" fill="${coat}"/>
      <path d="M-11-117Q-5-120-3-109L1-94 28-93" stroke="#ffdc94" opacity=".55" fill="none" stroke-width="2"/>
    </g>`;
  }

  function labRoom() {
    return `<svg class="mg-room" viewBox="0 0 720 348" role="img" aria-label="Maquete do laboratório de Yale nos anos 1960">
      <defs>
        <linearGradient id="mgWall" x2="0" y2="1">
          <stop stop-color="#29404c"/><stop offset=".55" stop-color="#627873"/><stop offset="1" stop-color="#454d51"/>
        </linearGradient>
        <linearGradient id="mgWood" x2="0" y2="1">
          <stop stop-color="#b97645"/><stop offset="1" stop-color="#533536"/>
        </linearGradient>
        <linearGradient id="mgFloor" x2="0" y2="1">
          <stop stop-color="#2f3f46"/><stop offset=".45" stop-color="#505554"/><stop offset="1" stop-color="#232f42"/>
        </linearGradient>
        <linearGradient id="mgMetal">
          <stop stop-color="#112634"/><stop offset=".4" stop-color="#537075"/><stop offset=".53" stop-color="#23434a"/><stop offset="1" stop-color="#0c2230"/>
        </linearGradient>
        <linearGradient id="mgBeam" x2="0" y2="1">
          <stop stop-color="#ffe6a3" stop-opacity=".45"/><stop offset="1" stop-color="#ffe6a3" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="mgLight">
          <stop stop-color="#ffdb88" stop-opacity=".55"/><stop offset="1" stop-color="#ffcd78" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="mgShade" r=".69">
          <stop offset=".48" stop-color="#111d34" stop-opacity="0"/><stop offset="1" stop-color="#050c21" stop-opacity=".68"/>
        </radialGradient>
        <linearGradient id="mgSky" x2="0" y2="1">
          <stop stop-color="#143657"/><stop offset=".62" stop-color="#4f8895"/><stop offset="1" stop-color="#f5bd75"/>
        </linearGradient>
        <pattern id="mgPanel" width="35" height="100" patternUnits="userSpaceOnUse">
          <rect width="35" height="100" fill="#294343"/>
          <path d="M0 0V100" stroke="#0f2835" stroke-width="5"/>
          <path d="M4 0V100" stroke="#7f9d89" stroke-opacity=".45" stroke-width="1.5"/>
        </pattern>
      </defs>
      <rect width="720" height="348" fill="url(#mgWall)"/>
      <path d="M0 143H720V245H0Z" fill="url(#mgPanel)"/>
      <path d="M0 142H720M0 240H720" stroke="#152b35" stroke-width="11"/>
      <path d="M0 137H720M0 235H720" stroke="#ada06c" stroke-width="2.5"/>
      <path d="M0 245H720V348H0Z" fill="url(#mgFloor)"/>
      <g stroke="#192638" stroke-width="1.5" opacity=".6">
        ${repeat(15,i=>`<path d="M${10+i*50} 245L${-415+i*111} 348"/>`)}
        <path d="M0 259H720M0 279H720M0 305H720"/>
      </g>
      <g transform="translate(25 48)">
        <rect x="-9" y="-10" width="112" height="196" fill="#192c33"/>
        <rect x="-4" y="-4" width="102" height="188" fill="#23363e" stroke="#925c3d" stroke-width="6"/>
        ${repeat(4,i=>`<g transform="translate(1 ${i*45})">
          ${repeat(8,j=>`<g transform="translate(${j*11} 37) scale(1 ${.7+((i+2*j)%4)/10})">
            <rect y="-36" width="10" height="36" rx="1" fill="${['#9f6a3f','#6d917d','#b97144','#93504a','#3e6264','#bb9662'][(j+i*3)%6]}"/>
            <path d="M1-30H9M1-25H9M1-5H9" stroke="#f6d797" stroke-width="1.5"/>
          </g>`)}
          <rect x="-3" y="37" width="99" height="7" fill="#734531"/>
          <path d="M-3 37H96" stroke="#bd8853" stroke-width="2"/>
        </g>`)}
      </g>
      <g transform="translate(227 16)">
        <rect x="-7" y="-7" width="196" height="128" fill="#152432"/>
        <rect width="182" height="114" fill="url(#mgSky)"/>
        ${repeat(17,i=>`<circle cx="${(i*47+23)%179}" cy="${(i*29+6)%70}" r="${i%3?1:1.6}" fill="#edebd0"/>`)}
        <circle cx="138" cy="30" r="11" fill="#fff2c9"/>
        <path fill="#29435b" d="M0 84 16 74 33 82V66H48V48L53 33 58 48V66H70V79H100V85H124V77H137V64L149 53 159 64V78H182V114H0Z"/>
        ${repeat(18,i=>`<rect x="${i*10+3}" y="${i%4===0?95:87}" width="4" height="7" fill="#ffc778" opacity="${i%3===0?.3:.9}"/>`)}
        <path stroke="#1a303a" stroke-width="5" d="M0 58H182M60 0V114M122 0V114"/>
        <path stroke="#af8964" stroke-width="5" d="M-11 120H193"/>
      </g>
      <g transform="translate(449 66)">
        <circle r="27" fill="#162836"/><circle r="22.5" fill="#ecd6a8"/>
        ${repeat(12,i=>`<path transform="rotate(${i*30})" d="M0-21v4" stroke="#464337" stroke-width="2"/>`)}
        <path d="M-10-4 0 0 7-16" fill="none" stroke="#263442" stroke-width="3" stroke-linecap="round"/>
        <circle r="2" fill="#bf6139"/>
      </g>
      <g transform="translate(632 27)">
        <rect width="58" height="86" fill="#c9b789" stroke="#463a34" stroke-width="7"/>
        <circle cx="29" cy="31" r="17" stroke="#575344" fill="none"/>
        <path d="M12 31H46M29 14V48M9 58H50M9 65H50M9 72H37" stroke="#575344" stroke-width="2"/>
      </g>
      <g transform="translate(643 165)">
        <rect width="80" height="98" fill="url(#mgWood)"/>
        ${repeat(3,i=>`<g transform="translate(4 ${3+i*30})"><rect width="67" height="27" fill="#8e5836" stroke="#593933" stroke-width="2"/><rect x="23" y="8" width="20" height="9" fill="#daba75"/><path d="M26 12H40" stroke="#815334" stroke-width="2"/></g>`)}
        <path d="M-4 0H82" stroke="#d99552" stroke-width="6"/>
        <path d="M15-39H51L45-4H21Z" fill="#c57651"/>
        <path d="M33-39Q17-54 1-47Q7-29 33-39Q8-83 14-79Q43-69 33-39Q23-82 53-87Q52-57 33-39Q47-79 75-66Q62-44 33-39" fill="#346c53"/>
      </g>
      ${pendant(174,34)}${pendant(554,35)}
      <g class="mg-divider">
        <path fill="#111c29" opacity=".52" d="M466 0H519V245L531 300H474Z"/>
        <path fill="#564939" d="M484 0H502V300H484Z"/>
        <path fill="#223339" d="M502 0H511V289L502 300Z"/>
        <path fill="#bea375" d="M484 0H488V300H484Z"/>
        <path fill="#896c50" d="M496 0H499V300H496Z"/>
      </g>
      <g class="mg-researcher">
        <ellipse cx="130" cy="278" rx="57" ry="7" fill="#111d2b" opacity=".6"/>
        <path d="M103 185 105 268H120L128 205 132 268H149L153 185Z" fill="#183141"/>
        <path d="M104 264H120L135 274V278H102ZM133 264H149L162 274V278H132Z" fill="#152230"/>
        ${head(128,117,'#342e2d','#eab47b',true)}
        <path d="M114 112 132 115Q158 122 157 147L155 213 98 211 99 139Q98 119 114 112Z" fill="#d2cdba"/>
        <path d="M114 112 133 163 134 115 130 124Z" fill="#6a8a8c"/>
        <path d="M115 111 128 118 133 151 134 119 136 114 142 117 139 130 146 135 133 166 109 133 112 128 105 125Z" fill="#fff1cf"/>
        <path d="M132 161V210M102 174H120V191H102" stroke="#919e93" stroke-width="1.7" fill="none"/>
        <path d="M137 160 145 129 179 131 166 170Z" fill="#643a2a"/>
        <path d="M140 159 148 131 175 133 164 166Z" fill="#f3d7a0"/>
        <path d="M155 129 169 130 167 135 154 134Z" fill="#414850"/>
        <path d="M107 127Q98 129 101 154L106 167Q114 175 142 161L139 151 120 153 118 135Z" fill="#f0e0bf"/>
        <path d="M139 153 151 147 155 151 150 159 141 161M167 161 176 152 179 158 170 169 164 168Z" fill="#dea66e"/>
      </g>
      <g class="mg-telephone" transform="translate(109 189)">
        <path d="M-44 8H49L42 85H-38Z" fill="url(#mgWood)"/>
        <path d="M-50 7H53" stroke="#d19d5f" stroke-width="7"/>
        <path d="M-31 3-21-26H25L35 3Z" fill="#162536"/>
        <path d="M-32-25V-35Q-28-42-9-41H12Q34-41 35-30L34-24H20L16-30H-15L-17-24Z" fill="#15212a"/>
        <ellipse cy="-11" rx="13" ry="10" fill="#091526" stroke="#dfb373" stroke-width="3" stroke-dasharray="3 3"/>
        <path d="M-33-30Q-53-22-38 13T-49 53" stroke="#192638" stroke-width="3" fill="none"/>
        <path class="mg-tells" d="M-41-28Q-46-44-30-50M-52-28Q-58-51-34-60M43-28Q48-44 32-50M54-28Q60-51 36-60" stroke="#ffe392" stroke-width="4" stroke-linecap="round" fill="none"/>
      </g>
      <g class="mg-peers">
        <g transform="translate(204 266) scale(.82)">${seated(0,0,1,'#979bcd','#2b2431','#bb7356')}</g>
        <g transform="translate(254 279) scale(.86)">${seated(0,0,1,'#7a9eb6','#645248','#ffcc8f')}</g>
        <path d="M191 108Q188 92 201 93H254Q265 93 264 106L263 116Q262 121 253 121L253 130 241 121H211L201 130V121Q191 121 191 108Z" fill="#ece1cb"/>
        <text x="227" y="114" text-anchor="middle" fill="#25384a" font-size="21" font-weight="700">Não</text>
      </g>
      <g class="mg-learner">
        ${seated(591,285,-1,'#4dafa1','#4b3632','#dda070')}
      </g>
      ${seated(328,291,1,'#e29143','#392f2b','#edb584')}
      <g transform="translate(391 204)">
        <path d="M-25 0H69V87H60V27H-15V87H-25Z" fill="#653e30"/>
        <path d="M-25 0H69V21H-25Z" fill="url(#mgWood)"/>
        <path d="M-31 0H75" stroke="#e0a664" stroke-width="6"/>
        <path d="M-7-4-4-53H61L65-4Z" fill="#152c39" stroke="#0d1b26" stroke-width="2"/>
        <rect x="0" y="-49" width="58" height="39" rx="1" fill="#84908b"/>
        <path d="M3-45H25V-29H3Z" fill="#f3d096" stroke="#324551" stroke-width="2"/>
        <path d="M14-30 19-42" stroke="#5d3f30" stroke-width="2"/>
        <circle cx="46" cy="-38" r="6" fill="#23333b"/>
        <path d="M46-37 48-42" stroke="#e7cf9e" stroke-width="2"/>
        ${repeat(10,i=>`<path d="M${5+i*5.4}-24v10" stroke="#1a2d38" stroke-width="3"/>`)}
        <path d="M60-19Q85-12 81 42T96 78" fill="none" stroke="#182e3a" stroke-width="3"/>
      </g>
      <rect width="720" height="348" fill="url(#mgShade)"/>
      <path d="M0 302H720V348H0Z" fill="#101c2d"/>
      <path d="M0 302H720" stroke="#b79e70" stroke-width="1.5" opacity=".7"/>
      <g font-size="23" font-family="system-ui,sans-serif" font-weight="600" text-anchor="middle">
        <text x="112" y="333" fill="#eee0c4">Pesquisador</text>
        <text x="337" y="333" fill="#ffc06c">Participante</text>
        <text x="594" y="333" fill="#82e6cd">Aluno</text>
      </g>
    </svg>`;
  }

  const css = `
    .lab-milgram .mg-tabs,.lab-milgram .mg-choice{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px}
    .lab-milgram .mg-tabs button,.lab-milgram .mg-choice button{
      background:#151e30;border:1px solid var(--line);border-radius:11px;padding:8px 4px;min-height:44px;
      display:flex;align-items:center;justify-content:center;gap:9px;color:#ced7ea;font-size:15px;font-weight:600;
      transition:background-color .2s,border-color .2s;
    }
    .lab-milgram .mg-tabs button:hover,.lab-milgram .mg-choice button:hover{background-color:#233149}
    .lab-milgram .mg-tabs button[aria-pressed=true]{color:#ffdb99;background:#372e29;border-color:#dba867b3}
    .lab-milgram .mg-tabs [data-answered] svg{color:#88ead2}
    .lab-milgram .mg-intro{font-size:clamp(14px,1.55cqw,16px);margin:15px 0 16px;color:#d2ddec;text-align:center}
    .lab-milgram .mg-layout{display:grid;grid-template-columns:minmax(0,1.57fr) minmax(328px,1fr);gap:clamp(15px,2.2cqw,26px);align-items:start}
    .lab-milgram .mg-room{display:block;width:100%;height:auto;aspect-ratio:720 / 348;border-radius:19px;background:#101c2d;box-shadow:0 8px 22px #0002,inset 0 0 0 1px var(--line);overflow:hidden}
    .lab-milgram .mg-researcher,.lab-milgram .mg-learner,.lab-milgram .mg-divider,.lab-milgram .mg-peers,.lab-milgram .mg-telephone{
      transition:transform .68s cubic-bezier(.2,.83,.22,1),opacity .42s;
    }
    .lab-milgram .mg-peers{opacity:0;transform:translateY(20px)}
    .lab-milgram .mg-telephone{opacity:0}
    .lab-milgram [data-scene=near] .mg-learner{transform:translateX(-80px)}
    .lab-milgram [data-scene=near] .mg-divider{transform:translateY(-310px);opacity:0}
    .lab-milgram [data-scene=phone] .mg-researcher{transform:translateX(-205px);opacity:0}
    .lab-milgram [data-scene=phone] .mg-telephone{opacity:1;transition-delay:.22s}
    .lab-milgram [data-scene=phone] .mg-tells{animation:mg-sound .9s .5s 3}
    .lab-milgram [data-scene=peers] .mg-peers{transform:translateY(0);opacity:1}
    .lab-milgram .mg-illumination{animation:mg-glow 1.2s ease-out}
    @keyframes mg-glow{from{opacity:.08}}
    @keyframes mg-sound{50%{opacity:.15}}
    .lab-milgram .mg-choice{margin:15px 0 12px}
    .lab-milgram .mg-choice button{font-size:14px}
    .lab-milgram .mg-choice button b{display:grid;place-items:center;width:23px;height:23px;border-radius:6px;font-size:13px;background:#303d55}
    .lab-milgram .mg-choice button[aria-pressed=true]{border-color:#79d3c1a6;background:#163339;color:#a3f6dc}
    .lab-milgram .mg-choice button[aria-pressed=true] b{background:#94e7cb;color:#142e33}
    .lab-milgram .mg-note{font-size:16px;line-height:1.45;color:#e3e7ed;padding-inline:3px;text-wrap:pretty}
    .lab-milgram .mg-panel{display:grid;padding:clamp(17px,2.4cqw,29px);gap:15px;align-self:stretch;align-content:space-between;background:linear-gradient(145deg,#202b41,#131d31);font-variant-numeric:tabular-nums}
    .lab-milgram .mg-panel .lab-title{font-size:clamp(27px,3.1cqw,36px);margin-top:6px}
    .lab-milgram .mg-panel .lab-copy,.lab-milgram .mg-end .lab-copy{font-size:clamp(14px,1.56cqw,16px);line-height:1.48;color:#c3cfe2}
    .lab-milgram .mg-panel strong,.lab-milgram .mg-end strong{font-weight:650;color:var(--ink)}
    .lab-milgram .mg-tally{display:grid;grid-template-columns:repeat(20,1fr);gap:5px;color:#ffcc7f;padding:4px 0}
    .lab-milgram .mg-tally svg{display:block;width:100%;height:auto}
    .lab-milgram .mg-tally svg:not(.mg-on){color:#718099}
    .lab-milgram .mg-tally .mg-on{filter:drop-shadow(0 0 3px #efb7693a)}
    .lab-milgram .mg-forecast{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px;font-size:15px;font-weight:600}
    .lab-milgram .mg-forecast span{color:var(--gold);font-size:20px}
    .lab-milgram .mg-dial{display:grid;grid-template-columns:44px 1fr 44px;gap:12px;align-items:center;margin-top:9px}
    .lab-milgram .mg-dial button{border:1px solid #beceed5c;background:#2b374d;color:#fff;font-size:24px;font-weight:400;line-height:1;padding:0;border-radius:50%;height:44px}
    .lab-milgram .mg-dial button:not(:disabled):hover{background:#3e4d66}
    .lab-milgram .mg-dial button:disabled{opacity:.45}
    .lab-milgram .mg-dial input{display:block;width:100%;padding:0;margin:0;min-width:0;height:44px;accent-color:var(--gold);cursor:pointer;touch-action:pan-y}
    .lab-milgram .mg-bar{display:grid;gap:6px;font-size:14px;color:#e2e8f4;margin-bottom:10px}
    .lab-milgram .mg-bar:last-child{margin:0}
    .lab-milgram .mg-bar div{display:flex;align-items:baseline;justify-content:space-between;gap:6px}
    .lab-milgram .mg-bar i{background:#37435b;border-radius:8px;overflow:hidden;display:block}
    .lab-milgram .mg-bar i span{display:block;height:8px;border-radius:8px;background:#a9b8d6;transform-origin:left;animation:mg-bar .55s ease-out}
    .lab-milgram .mg-bar:nth-child(2) i span{background:#91e5ce}
    .lab-milgram .mg-bar:nth-child(3) i span{background:var(--gold)}
    @keyframes mg-bar{from{transform:scaleX(0)}}
    .lab-milgram .mg-end{margin-top:24px;padding:clamp(18px,3cqw,34px);scroll-margin-top:96px}
    .lab-milgram .mg-end .lab-title{margin:8px 0 16px}
    .lab-milgram .mg-ledger{border-top:1px solid var(--line);display:grid;gap:18px;grid-template-columns:repeat(3,1fr);border-bottom:1px solid var(--line);padding-block:20px;margin-bottom:18px;font-variant-numeric:tabular-nums}
    .lab-milgram .mg-ledger h4{font-size:16px;color:#99ead1;margin-bottom:8px}
    .lab-milgram .mg-ledger div div{display:flex;justify-content:space-between;align-items:center;gap:4px;color:#d5dfeb;font-size:14px;line-height:1.8}
    .lab-milgram .mg-ledger div div:last-child,.lab-milgram .mg-ledger div div:last-child strong{color:var(--gold)}
    .lab-milgram .mg-actions{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-top:16px}
    .lab-milgram .mg-ethics{display:flex;align-items:flex-start;color:var(--muted);font-size:14px;gap:10px;margin-top:18px;line-height:1.5}
    .lab-milgram .mg-ethics svg{flex:none;color:var(--gold);margin-top:2px}
    .lab-milgram .mg-tabs{scroll-margin-top:90px}
    .lab-milgram .mg-panel{scroll-margin-top:75px}
    .lab-milgram[data-motion=off] *{animation:none!important;transition:none!important}
    @container labpage (max-width:745px){
      .lab-milgram .mg-layout{grid-template-columns:minmax(0,1fr);gap:12px}
      .lab-milgram .mg-panel{gap:12px}
      .lab-milgram .mg-tabs button{font-size:14px;gap:6px}
      .lab-milgram .mg-note{font-size:14px}
      .lab-milgram .mg-choice{margin:10px 0 7px}
      .lab-milgram .mg-intro{margin:10px auto;text-align:left}
      .lab-milgram .mg-tally{max-width:365px;margin:auto}
      .lab-milgram .mg-ledger{grid-template-columns:1fr;gap:12px}
      .lab-milgram .mg-ledger h4{margin-bottom:1px}
      .lab-milgram .mg-panel .lab-copy{font-size:15px}
    }
    @container labpage (max-width:500px){
      .lab-milgram .mg-tabs,.lab-milgram .mg-choice{gap:5px}
      .lab-milgram .mg-tabs button,.lab-milgram .mg-choice button{font-size:clamp(12px,3.6cqw,14px);min-height:41px;gap:5px}
      .lab-milgram .mg-tabs button:not([data-answered]) svg{display:none}
      .lab-milgram .mg-tabs button[data-answered] svg{width:14px;flex:none}
      .lab-milgram .mg-choice button b{height:20px;width:20px;font-size:12px;flex:none}
      .lab-milgram .mg-room{border-radius:13px}
      .lab-milgram .mg-panel{padding:15px;border-radius:16px;gap:9px}
      .lab-milgram .mg-panel .lab-title{font-size:clamp(23px,6.55cqw,28px);margin-top:2px}
      .lab-milgram .mg-panel .lab-copy,.lab-milgram .mg-note,.lab-milgram .mg-intro{font-size:14px;line-height:1.36}
      .lab-milgram .mg-forecast{font-size:14px;margin-bottom:2px}
      .lab-milgram .mg-forecast span{font-size:18px}
      .lab-milgram .mg-tally{gap:4px}
      .lab-milgram .mg-dial{margin-top:4px}
      .lab-milgram .mg-ethics{font-size:13px}
    }
    @media(max-height:800px){
      @container labpage (max-width:500px){
        .lab-milgram .mg-layout,.lab-milgram .mg-panel{gap:7px}
        .lab-milgram .mg-panel{padding:11px 13px}
        .lab-milgram .mg-intro,.lab-milgram .mg-choice{margin:6px 0}
        .lab-milgram .mg-tally{display:none}
        .lab-milgram .mg-panel .lab-copy,.lab-milgram .mg-intro,.lab-milgram .mg-note{font-size:13px}
      }
    }
    @media(orientation:landscape) and (max-height:670px){
      @container labpage (min-width:570px){
        .lab-milgram .mg-layout{grid-template-columns:minmax(0,1.4fr) minmax(265px,1fr);gap:12px}
        .lab-milgram .mg-model{width:100%;max-width:clamp(320px,86svh,590px);margin:auto}
        .lab-milgram .mg-panel{gap:7px;padding:12px 15px;align-self:center}
        .lab-milgram .mg-panel .lab-title{font-size:23px;margin-top:1px}
        .lab-milgram .mg-note,.lab-milgram .mg-panel .lab-copy,.lab-milgram .mg-intro{font-size:13px;line-height:1.35}
        .lab-milgram .mg-intro{margin:7px 0;text-align:center}
        .lab-milgram .mg-choice{margin:7px 0 5px}
        .lab-milgram .mg-choice button,.lab-milgram .mg-tabs button{font-size:13px;gap:5px;padding:5px;min-height:40px}
        .lab-milgram .mg-dial,.lab-milgram .mg-forecast{margin:0}
        .lab-milgram .mg-tally{display:none}
        .lab-milgram .mg-ledger{grid-template-columns:repeat(3,1fr)}
      }
    }
    @media(orientation:landscape) and (max-height:450px){
      @container labpage (min-width:570px){
        .lab-milgram .mg-intro{margin:4px 0}
        .lab-milgram .mg-panel{align-self:start;gap:5px;padding:10px 13px}
      }
    }
  `;

  window.PsicoLab.register('milgram', function (ctx) {
    const { root, signal } = ctx;
    const find = s => root.querySelector(s);
    let current = 0;
    const predictions = pairs.map(() => 20);
    const answered = pairs.map(() => false);
    ctx.styles(css);
    root.dataset.motion = ctx.reduced ? 'off' : 'on';
    root.innerHTML = `
      <div class="mg-tabs" role="group" aria-label="O que muda entre os grupos?">
        ${pairs.map((p,i)=>`<button type="button" data-pair="${i}">${icon(p.variant)}${p.name}</button>`).join('')}
      </div>
      <p class="mg-intro">O pesquisador pedia choques mais fortes a cada erro. O aluno era ator e não recebia choques.</p>
      <div class="mg-layout">
        <figure class="mg-model" data-scene="near">
          ${labRoom()}
          <figcaption>
            <div class="mg-choice" role="group" aria-label="Alternar a cena da maquete">
              <button type="button" data-version="0"></button>
              <button type="button" data-version="1"></button>
            </div>
            <p class="mg-note" aria-live="polite"></p>
          </figcaption>
        </figure>
        <section class="lab-panel mg-panel" aria-labelledby="mg-title"></section>
      </div>
      <section class="mg-end lab-panel" hidden aria-labelledby="mg-summary"></section>
      <p class="mg-ethics">${icon('info')}<span>O estudo envolveu engano e pressão para continuar. Alguns participantes demonstraram forte tensão. O consentimento precisa incluir a liberdade de parar a qualquer momento.</span></p>`;

    const model = find('.mg-model');
    const panel = find('.mg-panel');
    const end = find('.mg-end');
    const tabs = Array.from(root.querySelectorAll('[data-pair]'));
    const choices = Array.from(root.querySelectorAll('[data-version]'));
    const pct = value => (value * 2.5).toString().replace('.', ',') + '%';
    const nextPair = () => answered.findIndex(value => !value);

    function showScene(version) {
      const pair = pairs[current];
      model.dataset.scene = version ? pair.variant : 'base';
      choices.forEach((button, n) => button.setAttribute('aria-pressed', String(n === version)));
      find('.mg-note').textContent = pair.note[version];
      find('.mg-room').setAttribute('aria-label', 'Maquete do laboratório. ' + pair.labels[version] + '.');
    }

    function updateDial(value) {
      const n = Math.min(40,Math.max(0,value));
      predictions[current] = n;
      const slider = find('#mg-slider');
      slider.value = n;
      slider.setAttribute('aria-valuetext', n + ' de 40 participantes');
      find('.mg-number').textContent = n + ' de 40';
      find('[data-move="-1"]').disabled = n === 0;
      find('[data-move="1"]').disabled = n === 40;
      panel.querySelectorAll('.mg-tally svg').forEach((node,i) => node.classList.toggle('mg-on',i<n));
    }

    function ask(pair) {
      panel.innerHTML = `
        <div><p class="lab-eyebrow">Previsão para B · ${pair.labels[1]}</p>
        <h3 class="lab-title" id="mg-title">Quantos foram até o fim?</h3></div>
        <p class="lab-copy">Em A, <strong>${pair.counts[0]} de 40</strong> chegaram ao último nível do painel. E no grupo B?</p>
        <div>
          <label class="mg-forecast" for="mg-slider">Sua previsão <span class="mg-number" aria-hidden="true"></span></label>
          <div class="mg-tally" aria-hidden="true">${repeat(40,()=>`<svg viewBox="0 0 12 17"><circle cx="6" cy="4.1" r="3.6" fill="currentColor"/><path d="M.5 16V13Q.5 9 6 9T11.5 13V16Z" fill="currentColor"/></svg>`)}</div>
          <div class="mg-dial">
            <button type="button" data-move="-1" aria-label="Diminuir previsão em uma pessoa">−</button>
            <input id="mg-slider" type="range" min="0" max="40" step="1" aria-labelledby="mg-title" value="${predictions[current]}">
            <button type="button" data-move="1" aria-label="Aumentar previsão em uma pessoa">+</button>
          </div>
        </div>
        <button type="button" class="lab-btn" data-action="reveal">Revelar resultado ${icon('next')}</button>`;
      updateDial(predictions[current]);
    }

    function result(pair) {
      const next = nextPair();
      const [a,b] = pair.counts;
      const prediction = predictions[current];
      const bar = (title,n) => `<div class="mg-bar">
        <div><span>${title}</span><strong>${n} de 40 · ${pct(n)}</strong></div>
        <i aria-hidden="true"><span style="width:${n * 2.5}%"></span></i>
      </div>`;
      panel.innerHTML = `
        <div><p class="lab-eyebrow">Grupo B · ${pair.labels[1]}</p>
          <h3 class="lab-title" id="mg-title" tabindex="-1">${b} de 40 foram até o fim</h3></div>
        <div>${bar('A · ' + pair.labels[0],a)}${bar('B · ' + pair.labels[1],b)}${bar('Sua previsão para B',prediction)}</div>
        <p class="lab-copy">${pair.insight}</p>
        <button type="button" class="lab-btn" data-action="next">${next === -1 ? 'Comparar os três resultados' : 'Próxima cena · ' + pairs[next].name}${icon('next')}</button>`;
    }

    function openPair(i) {
      current = i;
      const pair = pairs[i];
      tabs.forEach((node,n) => {
        node.setAttribute('aria-pressed',String(n===i));
        node.toggleAttribute('data-answered',answered[n]);
        node.setAttribute('aria-label',pairs[n].name + (answered[n] ? ', resultado revelado' : ''));
        node.innerHTML = icon(answered[n] ? 'done' : pairs[n].variant) + pairs[n].name;
      });
      choices.forEach((node,n) => {
        node.innerHTML = `<b>${n ? 'B' : 'A'}</b>${pair.labels[n]}`;
      });
      showScene(1);
      if (answered[i]) result(pair);
      else ask(pair);
    }

    function finish() {
      end.hidden = false;
      end.innerHTML = `
        <p class="lab-eyebrow">Yale · Estudos publicados em 1965</p>
        <h3 class="lab-title" id="mg-summary" tabindex="-1">Quem chegou ao último nível?</h3>
        <div class="mg-ledger">${pairs.map((pair,i)=>`
          <div><h4>${pair.name}</h4>
            ${pair.labels.map((label,j)=>`<div>${j?'B':'A'} · ${label}<strong>${pair.counts[j]} de 40</strong></div>`).join('')}
            <div>Sua previsão para B<strong>${predictions[i]} de 40</strong></div>
          </div>`).join('')}
        </div>
        <p class="lab-copy"><strong>A maior diferença entre os grupos apareceu quando dois colegas se recusaram a continuar.</strong> Cada comparação usa a referência da sua própria série. Os grupos tinham pessoas diferentes. Os dados descrevem o que elas fizeram naquele contexto, sem revelar suas motivações ou prever o que você faria.</p>
        <div class="mg-actions">
          <button type="button" class="lab-btn" data-action="reset">${icon('retry')} Refazer previsões</button>
          <button type="button" class="lab-btn secondary" data-action="sources">Método e fontes</button>
        </div>`;
      ctx.finish({summary:'Previsões · ' + predictions[0] + ', ' + predictions[1] + ' e ' + predictions[2] + ' de 40',data:{proximidade:predictions[0],autoridade:predictions[1],colegas:predictions[2]}});
    }

    function focusArea(area, target) {
      target.focus({preventScroll:true});
      area.scrollIntoView({block:'nearest',behavior:ctx.reduced ? 'instant' : 'smooth'});
    }

    root.addEventListener('input',ev => {
      if (ev.target.id === 'mg-slider') updateDial(Number(ev.target.value));
    },{signal});
    root.addEventListener('click',ev => {
      const button = ev.target.closest('button');
      if (!button || !root.contains(button)) return;
      const {pair,version,move,action} = button.dataset;
      if (pair !== undefined) openPair(Number(pair));
      else if (version !== undefined) showScene(Number(version));
      else if (move) updateDial(predictions[current]+Number(move));
      else if (action === 'reveal' && !answered[current]) {
        answered[current] = true;
        openPair(current);
        if (nextPair() === -1) finish();
        focusArea(panel,find('#mg-title'));
      } else if (action === 'next' || action === 'reset') {
        if (action === 'reset') {
          answered.fill(false);
          predictions.fill(20);
          end.hidden = true;
          end.innerHTML = '';
        }
        const next = nextPair();
        if (next === -1) focusArea(end,find('#mg-summary'));
        else {
          openPair(next);
          focusArea(find('.mg-tabs'),tabs[next]);
        }
      } else if (action === 'sources') ctx.sources();
    },{signal});
    openPair(0);
    return function () { delete root.dataset.motion; };
  });
})();
