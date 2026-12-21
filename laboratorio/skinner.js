(function () {
  'use strict';

  const names = ['Razão fixa', 'Razão variável', 'Intervalo fixo'];
  const noteNames = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si', 'Dó'];
  const tune = [0, 2, 4, 7, 6, 4, 5, 3, 2, 1, 4, 0];
  const pitch = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];
  // Truncate the live clock so a tap just before the threshold never looks eligible.
  const seconds = ms => (Math.floor(ms / 100) / 10).toFixed(1).replace('.', ',');
  const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
  const icon = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10 2h2c0 5 9 4 7 12-1-4-5-4-7-6v10c0 5-10 6-10 1 0-3 4-5 8-4Z"/></svg>';

  function shuffle(values) {
    const copy = values.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Same definition for the live mechanism and for replaying the user's taps under other rules.
  function response(rule, marks, count, time) {
    if (marks.length === 4) return false;
    const last = marks[marks.length - 1] || { count: 0, time: 0 };
    const taps = count - last.count;
    const delay = time - last.time;
    if (rule.id === 2 ? delay < rule.wait : taps < rule.steps[marks.length]) return false;
    marks.push({ count, time, taps, delay });
    return true;
  }

  function gear(x, y, scale, teeth, reverse) {
    return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="sk-wheel${reverse ? ' sk-reverse' : ''}">
      <g fill="url(#sk-gold)" stroke="#753d1b" stroke-width="0.8">
        ${repeat(teeth, i => `<path d="M-4 -28L-3 -35H3L4 -28Z" transform="rotate(${360 * i / teeth})"/>`)}
        <circle r="29" fill="#251b21" stroke="url(#sk-gold)" stroke-width="5"/>
        ${repeat(6, i => `<path d="M-4 0L-2 -27H2L4 0Z" transform="rotate(${60 * i})"/>`)}
        <circle r="10"/><circle r="5" fill="url(#sk-ball)"/>
      </g></g></g>`;
  }

  function machine() {
    // The bird, bearing, escapement, bell jar and case each have independent highlights.
    return `<svg class="sk-machine" viewBox="0 0 470 390" aria-hidden="true">
    <defs>
      <linearGradient id="sk-gold" x2=".22" y2="1">
        <stop stop-color="#ffefb5"/><stop offset=".24" stop-color="#e7a64f"/><stop offset=".41" stop-color="#ffd388"/>
        <stop offset=".75" stop-color="#ba622c"/><stop offset="1" stop-color="#7b401e"/>
      </linearGradient>
      <linearGradient id="sk-rim">
        <stop stop-color="#62361d"/><stop offset=".12" stop-color="#efac69"/><stop offset=".24" stop-color="#ffe9a1"/>
        <stop offset=".38" stop-color="#b57134"/><stop offset=".63" stop-color="#8d4921"/><stop offset=".87" stop-color="#eda554"/><stop offset="1" stop-color="#542718"/>
      </linearGradient>
      <linearGradient id="sk-case">
        <stop stop-color="#140e12"/><stop offset=".17" stop-color="#853f23"/><stop offset=".46" stop-color="#3f211f"/>
        <stop offset=".81" stop-color="#281517"/><stop offset=".95" stop-color="#673520"/><stop offset="1" stop-color="#110d11"/>
      </linearGradient>
      <linearGradient id="sk-feather" x2=".1" y2="1">
        <stop stop-color="#f6f3db"/><stop offset=".46" stop-color="#cbccbd"/><stop offset=".76" stop-color="#84a8ac"/><stop offset="1" stop-color="#355169"/>
      </linearGradient>
      <linearGradient id="sk-teal" x2=".5" y2="1">
        <stop stop-color="#a2f9da"/><stop offset=".29" stop-color="#389492"/><stop offset=".62" stop-color="#175969"/><stop offset="1" stop-color="#273859"/>
      </linearGradient>
      <radialGradient id="sk-ball" cx=".29" cy=".21" r=".85">
        <stop stop-color="#fffdd9"/><stop offset=".31" stop-color="#efaf55"/><stop offset=".77" stop-color="#994624"/><stop offset="1" stop-color="#47201a"/>
      </radialGradient>
      <radialGradient id="sk-glass" r=".62">
        <stop stop-color="#97fff9" stop-opacity=".04"/><stop offset=".72" stop-color="#71dacf" stop-opacity=".08"/>
        <stop offset=".82" stop-color="#7edddc" stop-opacity=".19"/><stop offset="1" stop-color="#a8ecea" stop-opacity=".04"/>
      </radialGradient>
      <radialGradient id="sk-light">
        <stop stop-color="#ffffce"/><stop offset=".32" stop-color="#ffda66"/><stop offset="1" stop-color="#ffad28" stop-opacity="0"/>
      </radialGradient>
      <path id="sk-star" d="M0 -9 Q1 -1 7 0 Q1 1 0 9 Q-1 1 -7 0 Q-1 -1 0 -9" fill="#ffe798"/>
      <path id="sk-note" d="M0 0V-23q14 4 9 12q0-4-7-6V1a7 4 -20 1 1-2-1Z" fill="#ffdf85"/>
    </defs>
    <g fill="none" stroke="#dcba78">
      <circle cx="235" cy="200" r="186" opacity=".21"/>
      <circle cx="235" cy="200" r="196" opacity=".32" stroke-dasharray="1 9.26" stroke-width="7"/>
      <circle cx="235" cy="200" r="175" opacity=".28" stroke-dasharray="119 7 11 7 119 12"/>
      ${repeat(12, i => `<path d="M235 8v14m-4-8l4-6 4 6-4 6Z" transform="rotate(${30 * i} 235 200)" opacity=".55"/>`)}
    </g>
    <g class="sk-dust">
      ${repeat(46, i => `<circle cx="${33 + i * 113 % 414}" cy="${34 + i * 197 % 281}" r="${i % 3 === 0 ? 1.6 : .8}" fill="#e4dcab" opacity="${.23 + i % 5 / 9}"/>`)}
      <use href="#sk-star" x="65" y="129"/><use href="#sk-star" x="417" y="195"/>
      <use href="#sk-star" x="355" y="77"/><use href="#sk-star" x="133" y="214"/>
    </g>
    <ellipse cx="235" cy="362" rx="209" ry="21" opacity=".36"/>
    <path d="M79 317V194a156 156 0 1 1 312 0v123Z" fill="url(#sk-glass)" stroke="#a1e8df" stroke-opacity=".65" stroke-width="1.8"/>
    <path d="M85 311V194a150 150 0 1 1 300 0v117" fill="none" stroke="#caefdd" opacity=".2"/>
    <g fill="url(#sk-rim)" stroke="#d3974e" stroke-width=".7">
      <circle cx="235" cy="18" r="12" fill="none" stroke-width="4" stroke="url(#sk-gold)"/>
      <path d="M209 40q26-7 20-12h12q-6 5 20 12Z"/><rect x="209" y="39" width="52" height="4" rx="2"/>
      <path d="M225 325v-44h20v44Z"/><path d="M207 323v-4q19 0 14-30h28q-5 30 14 30v4Z"/>
      <rect x="164" y="274" width="142" height="11" rx="5" fill="url(#sk-gold)"/>
      <circle cx="164" cy="279" r="8" fill="url(#sk-ball)"/><circle cx="306" cy="279" r="8" fill="url(#sk-ball)"/>
    </g>
    <g stroke="url(#sk-gold)" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M230 235l-8 21 15 18-4 6m-11-24-14 16m49-39-5 23 15 18-4 6m-11-24-14 17"/>
    </g>
    <g fill="url(#sk-ball)"><circle cx="222" cy="256" r="6"/><circle cx="252" cy="256" r="6"/></g>
    <g class="sk-bird">
      <path d="M214 202l-92 32q-11 6 2 13l66-6-48 10q-6 9 9 10l89-26Z" fill="url(#sk-teal)" stroke="#edb46e" stroke-width="1.8"/>
      <path d="M128 244l70-18m-43 29 39-11m-54-13 6 13m17-20 7 16" stroke="#84ccc3" fill="none"/>
      <path d="M162 202c39-12 62-35 73-63l52-7c6 30 45 61 4 99-35 32-86 22-129-29Z" fill="url(#sk-feather)" stroke="#d5984b" stroke-width="2"/>
      <path d="M241 149q52 0 56 18-8 32-49 29l-30-27Z" fill="url(#sk-gold)"/>
      <path d="M218 167q19-16 15-42-8-41 29-45 29-3 37 25l-8 19q-8 16 6 39-15 29-47 27Z" fill="url(#sk-teal)" stroke="#83dcc8" stroke-width="1.6"/>
      <path d="M240 124q29 19 49 4m-46 4q21 19 45 5m-36 8q22 16 37 1m-28 12q13 8 29-1m-21 15 11-3" fill="none" stroke="#78d3b5" stroke-width="2" opacity=".75"/>
      <path d="M237 113q2-24 23-26" stroke="#b3f7d7" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M295 105q23 4 27 16l-32-5Z" fill="url(#sk-gold)" stroke="#a96535"/>
      <path class="sk-beak" d="M290 116l29 5-27 5Z" fill="#d3883b" stroke="#69321d"/>
      <g class="sk-eye">
        <circle cx="275" cy="105" r="11" fill="url(#sk-gold)" stroke="#f6db94"/>
        <circle cx="276" cy="105" r="7.6" fill="#0b1520"/><circle cx="279" cy="102" r="3" fill="#fffde7"/>
      </g>
      <g class="sk-wing">
        <path d="M264 193q-12-40-55-29l-86 49q-13 10 0 14 165 31 141-34Z" fill="url(#sk-teal)" stroke="#f9cc86" stroke-width="2"/>
        ${repeat(5, i => `<path d="M${127 + i * 9} ${220 - i * 8}q5 ${16 - i * 2} ${92 - i * 9} ${4 - i * 7}l19 -33Z" fill="url(#sk-feather)" stroke="#466472" stroke-width="1.4"/>`)}
        <path d="M168 196q15-35 54-36 55-2 39 50-19 26-58 6-7 1-15-8-10 0-20-12Z" fill="url(#sk-teal)" stroke="url(#sk-gold)" stroke-width="2.7"/>
        <path d="M185 194l35-20m-27 29 26-15m-14 22 15-9" stroke="#b0dbb5" stroke-width="2" stroke-linecap="round"/>
        ${gear(236, 194, .83, 13, false)}
        ${gear(268, 211, .33, 9, true)}
      </g>
      <path d="M293 182q16 34-30 52" fill="none" stroke="#fffbe1" stroke-width="3" opacity=".67"/>
    </g>
    <g fill="#edfff7">
      <path d="M97 203Q90 80 206 50Q110 89 115 181Z" opacity=".19"/>
      <path d="M99 154Q112 93 173 64Q117 101 99 154Z" opacity=".74"/>
      <path d="M98 216l8-8-1 74-7 19Z" opacity=".22"/>
      <path d="M363 139q18 19 11 159l-9-8Z" opacity=".14"/>
    </g>
    <g class="sk-song" opacity="0">
      <use href="#sk-note" x="339" y="102"/><use href="#sk-star" x="323" y="85"/><use href="#sk-star" x="352" y="115"/>
    </g>
    <g fill="url(#sk-rim)" stroke="#582c20">
      <rect x="84" y="346" width="39" height="23" rx="7"/><rect x="347" y="346" width="39" height="23" rx="7"/>
      <rect x="63" y="312" width="344" height="43" rx="9" fill="url(#sk-case)"/>
      <rect x="66" y="307" width="338" height="10" rx="5"/><rect x="54" y="350" width="362" height="10" rx="5"/>
      <path d="M73 309h325M62 351h344" stroke="#ffda92"/>
      <rect x="84" y="321" width="302" height="25" rx="12" stroke="#d6934d" fill="none"/>
      <rect x="165" y="317" width="140" height="33" rx="16" fill="#121e27" stroke="url(#sk-gold)" stroke-width="3"/>
      ${repeat(4, i => `<g transform="translate(${187 + i * 32} 334)"><circle r="10" fill="url(#sk-gold)"/><circle r="7" fill="#213543"/><g class="sk-bulb"><circle r="16" fill="url(#sk-light)"/><circle r="6" fill="#ffe185"/><circle cx="-2" cy="-2" r="3" fill="#fffed7"/></g></g>`)}
      <g fill="url(#sk-ball)"><circle cx="98" cy="334" r="6"/><circle cx="372" cy="334" r="6"/></g>
      ${repeat(2, i => `<path transform="translate(${i ? 470 : 0} 0) scale(${i ? -1 : 1} 1)" d="M114 334q23-12 40 0-17 12-40 0Zm7 0 22 0" fill="none" stroke="#e9ae63"/>`)}
    </g></svg>`;
  }

  const css = `
    .lab-skinner .sk-stage {
      display:grid;grid-template-columns:1.06fr 1fr;align-items:center;gap:10px 3%;
      overflow:hidden;position:relative;isolation:isolate;
      padding:clamp(16px,3.5vw,48px);min-height:clamp(460px,68svh,610px);
      background:radial-gradient(ellipse 38% 77% at 25% 46%,#225356 0%,#112c39 53%,transparent 100%),
        linear-gradient(125deg,#122632,#151e31 58%,#151b2b);
      border:1px solid #87aeac42;border-radius:26px;
    }
    .lab-skinner .sk-scene {grid-row:1/3;display:grid;justify-items:center;align-content:center;gap:4px;min-width:0}
    .lab-skinner .sk-machine {display:block;width:100%;height:clamp(288px,45svh,426px);overflow:visible}
    .lab-skinner .sk-top {display:flex;gap:8px;justify-content:space-between;align-items:center;align-self:end}
    .lab-skinner .sk-main {align-self:start;display:grid;gap:16px;min-width:0}
    .lab-skinner .sk-heading {font:normal clamp(28px,3.1vw,40px)/1.1 var(--serif);letter-spacing:-.025em;text-wrap:balance}
    .lab-skinner .sk-heading:focus {outline:none}
    .lab-skinner .sk-copy {color:#c1ccdc;line-height:1.5;font-size:clamp(15px,1.45vw,17px);text-wrap:pretty}
    .lab-skinner .sk-copy b {color:#edfaf4}
    .lab-skinner .sk-small {font-size:14px;line-height:1.45;color:var(--muted)}
    .lab-skinner .sk-link {display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;
      background:none;border:0;color:#c7d7dd;font-size:14px;padding:0 6px;justify-self:start}
    .lab-skinner .sk-link:hover {color:white;text-decoration:underline;text-underline-offset:4px}
    .lab-skinner .sk-push {display:flex;align-items:center;justify-content:center;gap:12px;border-radius:24px;
      cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;
      min-width:174px;min-height:56px;padding:9px 25px;margin-bottom:10px;
      font-weight:800;font-size:17px;color:#431e0f;letter-spacing:.015em;
      border:2px solid #ffcd94;background:linear-gradient(#ffd899,#efa762 50%,#e28a45);
      box-shadow:inset 0 2px 1px #ffefb7,0 5px #924523,0 7px #4b2515,0 0 0 5px #0b1722,0 4px 0 7px #cb8950,0 15px 18px #03151eb5}
    .lab-skinner .sk-push::before,.lab-skinner .sk-push::after {content:'';width:7px;height:7px;transform:rotate(45deg);background:#864019}
    .lab-skinner .sk-push:hover {filter:brightness(1.07)}
    .lab-skinner .sk-push:active {transform:translateY(4px);box-shadow:inset 0 1px 6px #7c351c,0 3px #4b2515,0 0 0 5px #0b1722,0 0 0 7px #cb8950}
    .lab-skinner .sk-legend {font-size:13px;color:#c1d1d4;margin-top:10px}
    .lab-skinner .sk-table {width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;
      background:#07152380;border:1px solid #d1eaff22;border-radius:14px;overflow:hidden;
      text-align:center;font-size:16px;font-variant-numeric:tabular-nums}
    .lab-skinner .sk-table th,.lab-skinner .sk-table td {padding:7px 1px;font-weight:500;overflow-wrap:anywhere}
    .lab-skinner .sk-table thead {font-size:14px}
    .lab-skinner .sk-table thead th {border-bottom:1px solid #d1eaff22}
    .lab-skinner .sk-table th:first-child {width:24%;text-align:left;padding-left:13px;font-size:14px;color:#c1ccdc}
    .lab-skinner .sk-table tr:last-child td,.lab-skinner .sk-table tr:last-child th {padding-bottom:10px}
    .lab-skinner .sk-off {color:#97a7bd}
    .lab-skinner .sk-now {background:#ffc07219;color:#ffd99f}
    .lab-skinner .sk-done {background:#84f7d40b;color:#9ff1d7}
    .lab-skinner .sk-table svg {vertical-align:-3px;width:14px}
    .lab-skinner .sk-tools {display:flex;align-items:center;justify-content:space-between;gap:8px}
    .lab-skinner .sk-tip {border-left:2px solid var(--gold);padding-left:12px;font-size:15px;color:#ffe3b2;line-height:1.45}
    .lab-skinner .sk-choices {display:grid;gap:8px}
    .lab-skinner .sk-choice {display:flex;align-items:center;text-align:left;gap:12px;border-radius:14px;
      background:#ffffff06;border:1px solid #ffffff32;padding:10px 14px;font-size:15px;line-height:1.3;min-height:46px}
    .lab-skinner .sk-choice:hover {background:#f4c57e17;border-color:#f4c57ecc}
    .lab-skinner .sk-choice b {color:var(--gold);font-weight:600}
    .lab-skinner .sk-tag {color:#a0e6d4;font-size:15px;line-height:1.4}
    .lab-skinner .sk-next {justify-self:start}
    .lab-skinner .sk-row {display:flex;gap:10px;flex-wrap:wrap;align-items:center}
    .lab-skinner .sk-results {max-width:860px;display:grid;gap:18px;margin:auto;padding:clamp(18px,3.5vw,40px);
      background:radial-gradient(ellipse at top left,#1a4148,transparent 65%),#151f32}
    .lab-skinner .sk-compare {display:grid;gap:14px;border:1px solid #ffffff20;background:#0813218f;padding:18px;border-radius:17px}
    .lab-skinner .sk-compare h3 {font:normal clamp(21px,3vw,27px)/1.1 var(--serif)}
    .lab-skinner .sk-picks {display:flex;gap:6px;flex-wrap:wrap}
    .lab-skinner .sk-picks button {border:1px solid #ffffff40;background:none;border-radius:18px;min-height:44px;font-size:14px;padding:5px 14px}
    .lab-skinner .sk-picks button[aria-pressed=true] {background:#97e3c9;border-color:#97e3c9;color:#0b251e}
    .lab-skinner .sk-plots {display:grid;gap:10px;font-size:14px}
    .lab-skinner .sk-track {display:grid;grid-template-columns:124px minmax(0,1fr) 36px;align-items:center;gap:10px}
    .lab-skinner .sk-track svg {width:100%;height:36px;background:linear-gradient(0deg,#5ee2d228,#5ee2d204);border-bottom:1px solid #aadcd7aa}
    .lab-skinner .sk-track b {font-weight:500;color:var(--gold);text-align:right}
    .lab-skinner .sk-keys {display:grid;grid-template-columns:repeat(12,1fr);gap:3px;padding:4px 0}
    .lab-skinner .sk-keys span {padding:8px 0;border-bottom:3px solid #996b34;background:#272b37;color:var(--gold);text-align:center;border-radius:5px;font-size:14px}
    .lab-skinner .sk-keys span:nth-child(4n+1):not(:first-child) {margin-left:5px}
    .lab-skinner .sk-keys .sk-lit {background:#ffdb90;color:#382b20}
    .lab-skinner .sk-bulb {opacity:0;stroke:none}
    .lab-skinner .sk-bulb.sk-lit {opacity:1}
    .lab-skinner .sk-wheel {transform:rotate(var(--sk-turn,0deg));transition:transform 140ms ease-out}
    .lab-skinner .sk-reverse {transform:rotate(var(--sk-return,0deg))}
    .lab-skinner .sk-eye {transform-origin:275px 105px;animation:skinnerBlink 5s ease infinite}
    .lab-skinner .sk-dust {animation:skinnerFlicker 3s ease-in-out alternate infinite}
    .lab-skinner .sk-bird {transform-origin:235px 255px}
    .lab-skinner .sk-beak {transform-origin:291px 118px}
    .lab-skinner .sk-wing {transform-origin:249px 189px}
    @keyframes skinnerBlink {0%,46%,49%,100% {transform:scaleY(1)} 47.5% {transform:scaleY(.08)}}
    @keyframes skinnerFlicker {from {opacity:.6} to {opacity:1}}
    @media (prefers-reduced-motion: reduce) {
      .lab-skinner .sk-machine * {animation:none;transition:none}
    }
    @media (max-width:760px) and (orientation:portrait), (max-width:620px) {
      .lab-skinner .sk-stage {grid-template-columns:100%;padding:8px 16px 14px;gap:8px;
        background:radial-gradient(ellipse 75% 44% at 50% 26%,#225356 0%,#112c39 55%,transparent 100%),#151e31}
      .lab-skinner .sk-scene {grid-row:2;gap:0}
      .lab-skinner .sk-main {gap:10px}
      .lab-skinner .sk-heading {font-size:clamp(23px,6.7vw,30px)}
      .lab-skinner .sk-machine {height:clamp(145px,calc(100svh - 548px),302px)}
      .lab-skinner .sk-push {min-height:46px;font-size:16px;min-width:154px}
      .lab-skinner .sk-legend {display:none}
      .lab-skinner .sk-table {font-size:14px}
      .lab-skinner .sk-table th,.lab-skinner .sk-table td {padding:5px 0}
      .lab-skinner .sk-table th:first-child {font-size:13px;padding-left:9px}
      .lab-skinner .sk-copy {font-size:15px;line-height:1.38}
      .lab-skinner .sk-small {font-size:13px}
      .lab-skinner .sk-stage.sk-check .sk-machine {height:clamp(90px,calc(100svh - 603px),215px)}
      .lab-skinner .sk-results {gap:14px;padding:15px}
      .lab-skinner .sk-compare {padding:12px}
      .lab-skinner .sk-track {grid-template-columns:91px minmax(0,1fr) 28px;font-size:12px;gap:5px}
      .lab-skinner .sk-keys span {font-size:11px}
      .lab-skinner .sk-picks button {padding:4px 8px;font-size:13px}
    }
    @media (max-height:630px) and (max-width:620px) {
      .lab-skinner .sk-machine {height:125px}
      .lab-skinner .sk-main {gap:6px}
      .lab-skinner .sk-table th,.lab-skinner .sk-table td {padding-block:3px}
    }
    @media (max-height:510px) and (min-width:621px) {
      .lab-skinner .sk-stage {padding:8px 14px 14px;min-height:unset;gap:2px 3%;grid-template-columns:38% 59%}
      .lab-skinner .sk-machine {height:clamp(128px,calc(100svh - 226px),250px)}
      .lab-skinner .sk-main {gap:6px}
      .lab-skinner .sk-heading {font-size:22px}
      .lab-skinner .sk-copy {font-size:14px;line-height:1.3}
      .lab-skinner .sk-legend {display:none}
      .lab-skinner .sk-table th,.lab-skinner .sk-table td {padding:3px 0;font-size:14px}
      .lab-skinner .sk-push {min-height:44px}
      .lab-skinner .sk-choice {min-height:44px;padding:7px 12px}
    }`;

  window.PsicoLab.register('skinner', function (ctx) {
    const { root, signal } = ctx;
    const get = selector => root.querySelector(selector);
    const all = selector => Array.from(root.querySelectorAll(selector));
    let sound = true, audio = null, clock = 0, playback = 0, pausedAt = null;
    let rules, order, index, round, rounds, average, wait, phase;
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    ctx.styles(css);

    function soundButton() {
      const button = get('.sk-sound');
      if (!button) return;
      button.setAttribute('aria-pressed', String(sound));
      button.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="${sound ? 'M15 8q4 4 0 8m3-11q7 7 0 14' : 'M16 9l6 6m0-6-6 6'}"/></svg>
        ${sound ? 'Com som' : 'Sem som'}`;
    }

    function silence() {
      if (audio) audio.close().catch(() => {});
      audio = null;
    }

    function audioUnavailable() {
      sound = false;
      silence();
      const button = get('.sk-sound');
      if (button) {
        button.textContent = 'Som indisponível';
        button.setAttribute('aria-pressed', 'false');
        button.disabled = true;
      }
    }

    // A soft struck tine with a damped, slightly inharmonic overtone.
    function playNote(number) {
      if (!sound || !AudioEngine) return;
      try {
        if (!audio) audio = new AudioEngine();
        const engine = audio;
        if (engine.state === 'suspended') engine.resume().catch(() => {
          if (audio === engine) audioUnavailable();
        });
        const start = engine.currentTime;
        [1, 2, 3.02].forEach((harmonic, i) => {
          const oscillator = engine.createOscillator();
          const gain = engine.createGain();
          oscillator.frequency.value = pitch[tune[number]] * harmonic;
          const end = start + [1.05, .43, .19][i];
          gain.gain.setValueAtTime(0, start);
          gain.gain.linearRampToValueAtTime([.15, .043, .016][i], start + .013);
          gain.gain.exponentialRampToValueAtTime(.0001, end);
          oscillator.connect(gain).connect(engine.destination);
          oscillator.start(start);
          oscillator.stop(end + .02);
        });
      } catch (_) { audioUnavailable(); }
    }

    function animatePart(selector, frames, duration) {
      const part = get(selector);
      if (ctx.reduced || !part || !part.animate) return;
      part.getAnimations().forEach(animation => animation.cancel());
      part.animate(frames, { duration, easing: 'ease-out' });
    }

    function moveBird(sings) {
      const machine = get('.sk-machine');
      machine.style.setProperty('--sk-turn', (round.times.length * 29) + 'deg');
      machine.style.setProperty('--sk-return', (-round.times.length * 42) + 'deg');
      animatePart('.sk-bird', { transform: ['rotate(0)', sings ? 'rotate(-7deg)' : 'rotate(3deg)', 'rotate(0)'] }, sings ? 380 : 170);
      if (sings) {
        all('.sk-bulb')[round.marks.length - 1].classList.add('sk-lit');
        animatePart('.sk-beak', { transform: ['rotate(0)', 'rotate(23deg)', 'rotate(0)'] }, 410);
        animatePart('.sk-wing', { transform: ['rotate(0)', 'rotate(22deg)', 'rotate(0)'] }, 470);
        animatePart('.sk-song', { opacity: [0, 1, 1, 0], transform: ['translate(-9px,9px)', 'translate(1px,-5px)', 'translate(18px,-16px)', 'translate(30px,-40px)'] }, 720);
      }
    }

    function reset(again) {
      clearInterval(clock);
      clearTimeout(playback);
      average = !again || average === 5 ? 4 : 5;
      wait = average === 4 ? 2000 : 1500;
      rules = [
        { id: 0, steps: Array(4).fill(average) },
        { id: 1, steps: shuffle([-2, -1, 1, 2].map(offset => average + offset)) },
        { id: 2, wait }
      ];
      order = again ? shuffle([0, 1, 2]) : [0, ...shuffle([1, 2])];
      rounds = [];
      index = 0;
      startRound(again);
    }

    function focusHeading(scroll) {
      get('.sk-heading').focus({ preventScroll: true });
      if (scroll && root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start', behavior: 'instant' });
    }

    function startRound(focus) {
      phase = 'play';
      pausedAt = null;
      round = { rule: rules[order[index]], marks: [], times: [], start: 0 };
      root.innerHTML = `<section class="sk-stage">
        <div class="sk-top">
          <span class="lab-eyebrow">Rodada ${index + 1} de 3</span>
          <button type="button" class="sk-link sk-sound" aria-label="Som das notas"></button>
        </div>
        <div class="sk-scene">
          ${machine()}
          <button type="button" class="sk-push" aria-describedby="sk-instructions">Apertar</button>
          <span class="sk-legend">Você também pode usar a barra de espaço</span>
        </div>
        <div class="sk-main">
          <h2 class="sk-heading" tabindex="-1">${index ? 'A regra mudou' : 'Faça o pombo cantar'}</h2>
          <p class="sk-copy" id="sk-instructions">Aperte em ritmos diferentes até acender as <b>4 luzes</b>. O que faz sair cada nota?</p>
          <table class="sk-table" aria-label="Toques e tempo para cada nota">
            <thead><tr><th scope="col">Nota</th>${repeat(4, i => `<th scope="col" class="sk-off">${icon}${noteNames[tune[index * 4 + i]]}</th>`)}</tr></thead>
            <tbody>
              <tr><th scope="row">Toques</th>${repeat(4, () => '<td class="sk-off">–</td>')}</tr>
              <tr><th scope="row">Tempo</th>${repeat(4, () => '<td class="sk-off">–</td>')}</tr>
            </tbody>
          </table>
          <div class="sk-tools">
            <span class="sk-small" role="status">0 de 4 notas</span>
            <button type="button" class="sk-link sk-hint" aria-expanded="false" aria-controls="sk-tip">Ver pista</button>
          </div>
          <p class="sk-tip" id="sk-tip" hidden>${[
            'Conte os toques entre duas notas. Repita mais devagar. A contagem mudou?',
            'Experimente tocar bem rápido. Compare quantos toques foram necessários para cada nota.',
            `Depois do primeiro toque, espere ${seconds(wait)} s e toque uma vez. Repita a pausa antes de cada toque.`
          ][round.rule.id]}</p>
        </div>
      </section>`;
      if (AudioEngine) soundButton();
      else audioUnavailable();
      round.cells = [all('.sk-table th[scope=col]').slice(1), ...all('.sk-table tbody tr').map(tr => Array.from(tr.querySelectorAll('td')))];
      showProgress(0);
      if (focus) focusHeading(true);
    }

    function showProgress(elapsed) {
      const n = round.marks.length;
      const previous = round.marks[n - 1];
      if (previous) {
        round.cells.forEach(row => { row[n - 1].className = 'sk-done'; });
        round.cells[1][n - 1].textContent = previous.taps;
        round.cells[2][n - 1].textContent = seconds(previous.delay) + ' s';
      }
      if (n < 4) {
        round.cells.forEach(row => { row[n].className = 'sk-now'; });
        round.cells[1][n].textContent = round.times.length - (previous ? previous.count : 0);
        round.cells[2][n].textContent = seconds(elapsed - (previous ? previous.time : 0)) + ' s';
      }
    }

    function push() {
      if (phase !== 'play' || pausedAt !== null) return;
      const now = performance.now();
      if (!round.times.length) {
        round.start = now;
        clock = setInterval(() => {
          if (pausedAt !== null) return;
          const last = round.marks[round.marks.length - 1];
          const elapsed = performance.now() - round.start - (last ? last.time : 0);
          round.cells[2][round.marks.length].textContent = seconds(elapsed) + ' s';
        }, 100);
      }
      const elapsed = now - round.start;
      round.times.push(elapsed);
      const sings = response(round.rule, round.marks, round.times.length, elapsed);
      moveBird(sings);
      showProgress(elapsed);
      if (!sings) return;
      const n = round.marks.length;
      playNote(index * 4 + n - 1);
      get('[role=status]').textContent = `${n} de 4 notas · ${noteNames[tune[index * 4 + n - 1]]}`;
      if (n === 4) ask();
    }

    function ask() {
      phase = 'question';
      clearInterval(clock);
      get('.sk-stage').classList.add('sk-check');
      get('.sk-push').remove();
      get('.sk-legend').remove();
      get('#sk-instructions').remove();
      get('.sk-tools').remove();
      get('#sk-tip').remove();
      get('.sk-heading').textContent = 'O que liberou cada nota?';
      const choices = [
        `Sempre ${average} toques`,
        `Uma contagem variável, de ${average - 2} a ${average + 2} toques`,
        `O primeiro toque após ${seconds(wait)} s`
      ];
      get('.sk-main').insertAdjacentHTML('beforeend', `
        <div class="sk-choices">
          ${choices.map((text, id) => `<button type="button" class="sk-choice" data-guess="${id}"><b>${'ABC'[id]}</b> ${text}</button>`).join('')}
        </div>`);
      focusHeading(false);
    }

    function reveal(guess) {
      if (phase !== 'question') return;
      phase = 'feedback';
      const correct = guess === round.rule.id;
      const id = round.rule.id;
      const feedback = [
        `Cada grupo de <b>${average} toques</b> liberou uma nota. Você podia fazer uma pausa no meio sem perder a contagem.`,
        `A máquina exigiu <b>${rules[1].steps.slice(0, 3).join(', ')} e ${rules[1].steps[3]} toques</b>, nessa ordem. A média foi de ${average} por nota, igual à da razão fixa.`,
        `O primeiro toque iniciou o relógio. Depois de <b>${seconds(wait)} s</b>, o próximo toque liberou a nota e reiniciou a espera. Tocar antes disso não encurtou o intervalo.`
      ];
      rounds.push({ rule: round.rule, marks: round.marks, times: round.times, correct });
      get('.sk-heading').textContent = names[id];
      get('.sk-choices').remove();
      get('.sk-main').insertAdjacentHTML('beforeend', `
        <p class="sk-tag">${correct ? 'Você descobriu a regra.' : 'Sua hipótese foi ' + names[guess].toLowerCase() + '.'}</p>
        <p class="sk-copy">${feedback[id]}</p>
        <button type="button" class="lab-btn sk-next">${index < 2 ? 'Próxima rodada' : 'Comparar as três regras'}</button>`);
      focusHeading(false);
    }

    function compare(selected) {
      all('.sk-picks button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
      const replay = rounds[selected];
      const times = replay.times;
      const duration = times[times.length - 1];
      const x = time => (5 + time * 390 / Math.max(1, duration)).toFixed(2);
      const ticks = times.map(time => `M${x(time)} 28v-11`).join('');
      const tracks = rules.map(rule => {
        const marks = [];
        times.forEach((time, i) => response(rule, marks, i + 1, time));
        const events = marks.map(mark => `M${x(mark.time)} 4l4 7 -4 7 -4 -7Z`).join('');
        return `<div class="sk-track">
          <span>${names[rule.id]}</span>
          <svg viewBox="0 0 400 32" preserveAspectRatio="none" aria-hidden="true">
            <path d="${ticks}" stroke="#85dbd6" vector-effect="non-scaling-stroke" stroke-width="1.6"/>
            <path d="${events}" fill="#ffcc77" stroke="#ffcc77" vector-effect="non-scaling-stroke" stroke-width="2.4"/>
          </svg>
          <b aria-label="${marks.length} de 4 notas">${marks.length}/4</b>
        </div>`;
      }).join('');
      get('.sk-plots').innerHTML = `<div class="sk-tag">Você deu ${times.length} toques em ${seconds(duration)} s · ${names[replay.rule.id]}</div>
        ${tracks}
        <p class="sk-small">Cada traço marca um toque. Os losangos dourados mostram quando cada regra liberaria uma nota, até o limite de quatro.</p>`;
    }

    function results() {
      phase = 'results';
      const score = rounds.filter(r => r.correct).length;
      const total = rounds.reduce((sum, r) => sum + r.times.length, 0);
      const early = rounds.find(r => r.rule.id === 2).times.length - 4;
      root.innerHTML = `<section class="lab-panel sk-results">
        <span class="lab-eyebrow">Você identificou ${score} de 3 regras</span>
        <h2 class="sk-heading" tabindex="-1">${total} toques, uma melodia</h2>
        <p class="sk-copy">Nas duas regras de razão, você deu <b>${average * 4} toques</b> por rodada. A distribuição dos toques entre as notas mudou. No intervalo fixo, ${early === 1 ? '<b>1 toque</b> veio' : '<b>' + early + ' toques</b> vieram'} antes de a nota ficar disponível.</p>
        <div class="sk-keys" aria-hidden="true">${tune.map(i => `<span>${noteNames[i]}</span>`).join('')}</div>
        <div class="sk-row">
          <button type="button" class="lab-btn sk-listen">${icon}${AudioEngine ? 'Ouvir as 12 notas' : 'Rever as 12 notas'}</button>
          <button type="button" class="lab-btn secondary sk-new">Mudar as regras e jogar</button>
        </div>
        <div class="sk-compare">
          <h3>E se a regra fosse outra?</h3>
          <p class="sk-small">Escolha uma rodada para testar seus toques nas três regras.</p>
          <div class="sk-picks">${repeat(3, i => `<button type="button" data-pick="${i}">Rodada ${i + 1}</button>`)}</div>
          <div class="sk-plots" aria-live="polite"></div>
        </div>
        <p class="sk-copy"><b>As notas funcionaram como reforço?</b> Para saber, seria preciso investigar se receber uma nota aumentou a chance de você voltar a apertar em condições parecidas. Estas três rodadas mostram como a consequência foi programada.</p>
        <button type="button" class="sk-link sk-study">Conhecer o estudo de Ferster e Skinner</button>
      </section>`;
      compare(rounds.findIndex(r => r.rule.id === 0));
      focusHeading(true);
      ctx.finish({ summary: `${score} de 3 regras · ${total} toques`, data: { acertos: score, toques: total, razao: average, intervaloMs: wait } });
    }

    function listen() {
      const button = get('.sk-listen');
      const keys = all('.sk-keys span');
      function end() {
        clearTimeout(playback);
        playback = 0;
        keys.forEach(key => key.classList.remove('sk-lit'));
        button.innerHTML = icon + (sound ? 'Ouvir de novo' : 'Rever as 12 notas');
      }
      if (playback) {
        silence();
        return end();
      }
      sound = Boolean(AudioEngine);
      let position = 0;
      button.textContent = 'Parar melodia';
      function next() {
        if (position === tune.length) return end();
        keys.forEach((key, i) => key.classList.toggle('sk-lit', i === position));
        playNote(position++);
        playback = setTimeout(next, position % 4 ? 320 : 530);
      }
      next();
    }

    // Reading the study or switching apps should not count as waiting in the experiment.
    function pause() {
      if (phase === 'play' && round.times.length && pausedAt === null) pausedAt = performance.now();
      if (playback) get('.sk-listen').click();
    }

    function resume() {
      if (pausedAt === null || document.hidden || document.querySelector('dialog[open]')) return;
      round.start += performance.now() - pausedAt;
      pausedAt = null;
    }

    root.addEventListener('labpause', pause, { signal });
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume(), { signal });
    document.addEventListener('close', resume, { capture: true, signal });

    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || !root.contains(button)) return;
      if (button.matches('.sk-push')) push();
      else if (button.matches('.sk-sound')) {
        sound = !sound;
        if (!sound) silence();
        soundButton();
      } else if (button.matches('.sk-hint')) {
        const tip = get('#sk-tip');
        tip.hidden = !tip.hidden;
        button.setAttribute('aria-expanded', String(!tip.hidden));
        button.textContent = tip.hidden ? 'Ver pista' : 'Ocultar pista';
      } else if (button.hasAttribute('data-guess')) reveal(Number(button.dataset.guess));
      else if (button.matches('.sk-next') && phase === 'feedback') {
        if (++index === 3) results();
        else startRound(true);
      } else if (button.matches('.sk-new')) reset(true);
      else if (button.hasAttribute('data-pick')) compare(Number(button.dataset.pick));
      else if (button.matches('.sk-listen')) listen();
      else if (button.matches('.sk-study')) ctx.sources();
    }, { signal });

    document.addEventListener('keydown', event => {
      if (phase !== 'play' || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.code === 'Enter' && event.repeat && event.target === get('.sk-push')) event.preventDefault();
      if (event.code !== 'Space' || document.querySelector('dialog[open]')) return;
      if (event.target !== document.body && !root.closest('.lab-run')?.contains(event.target) && !root.contains(event.target)) return;
      if (event.target.closest('button:not(.sk-push),a,input,select,textarea,[contenteditable]')) return;
      event.preventDefault();
      if (!event.repeat) push();
    }, { signal });

    reset(false);
    return function () {
      phase = 'closed';
      clearInterval(clock);
      clearTimeout(playback);
      silence();
    };
  });
})();
