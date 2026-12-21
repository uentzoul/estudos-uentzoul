(function () {
  'use strict';

  // Bento's study. All movement is local to the illustration.
  const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 456" class="pv-art" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="pv-wall" x2=".15" y2="1"><stop stop-color="#182439"/><stop offset=".68" stop-color="#355269"/><stop offset="1" stop-color="#314256"/></linearGradient>
    <linearGradient id="pv-floor" x2=".1" y2="1"><stop stop-color="#5f4241"/><stop offset=".35" stop-color="#906053"/><stop offset="1" stop-color="#51353c"/></linearGradient>
    <linearGradient id="pv-sky" x2=".22" y2="1"><stop stop-color="#182747"/><stop offset=".4" stop-color="#345885"/><stop offset=".82" stop-color="#c79a9a"/><stop offset="1" stop-color="#edb894"/></linearGradient>
    <radialGradient id="pv-halo"><stop stop-color="#bcecff" stop-opacity=".42"/><stop offset="1" stop-color="#8fbeff" stop-opacity="0"/></radialGradient>
    <radialGradient id="pv-light"><stop stop-color="#fffab8" stop-opacity=".89"/><stop offset=".42" stop-color="#ffbf57" stop-opacity=".45"/><stop offset="1" stop-color="#ffc455" stop-opacity="0"/></radialGradient>
    <linearGradient id="pv-brass"><stop stop-color="#aa6128"/><stop offset=".15" stop-color="#ffc864"/><stop offset=".28" stop-color="#fff2ad"/><stop offset=".5" stop-color="#ffbf53"/><stop offset=".9" stop-color="#b05a28"/><stop offset="1" stop-color="#ffd681"/></linearGradient>
    <linearGradient id="pv-pot" x2="1" y2=".25"><stop stop-color="#153340"/><stop offset=".5" stop-color="#277170"/><stop offset="1" stop-color="#6ab4a1"/></linearGradient>
    <linearGradient id="pv-dish" x2=".8" y2=".17"><stop stop-color="#348485"/><stop offset=".24" stop-color="#86dfc9"/><stop offset=".42" stop-color="#55c3b4"/><stop offset=".95" stop-color="#1a6170"/><stop offset="1" stop-color="#348989"/></linearGradient>
    <linearGradient id="pv-fur" x2=".26" y2="1"><stop stop-color="#f8b64d"/><stop offset=".5" stop-color="#dd7f29"/><stop offset="1" stop-color="#963f23"/></linearGradient>
    <linearGradient id="pv-face" x2=".21" y2="1"><stop stop-color="#ffd471"/><stop offset=".52" stop-color="#f8a341"/><stop offset="1" stop-color="#ca5f24"/></linearGradient>
    <linearGradient id="pv-ear" x2="0" y2="1"><stop stop-color="#df7730"/><stop offset=".53" stop-color="#ae4c26"/><stop offset="1" stop-color="#773125"/></linearGradient>
    <linearGradient id="pv-cream" x2="0" y2="1"><stop stop-color="#fff9de"/><stop offset=".62" stop-color="#ffe5b5"/><stop offset="1" stop-color="#eab37a"/></linearGradient>
    <linearGradient id="pv-nose" x2=".17" y2="1"><stop stop-color="#56373c"/><stop offset=".65" stop-color="#2c1d2b"/><stop offset="1" stop-color="#181722"/></linearGradient>
    <linearGradient id="pv-eye" x2=".2" y2="1"><stop stop-color="#1c1b29"/><stop offset=".69" stop-color="#361d24"/><stop offset="1" stop-color="#a05222"/></linearGradient>
    <pattern id="pv-paper" width="46" height="46" patternUnits="userSpaceOnUse">
      <path d="M5 0v46M8 0v46M26 9q-3 11-8 14 6 3 8 14 2-11 8-14-5-3-8-14Z" fill="none" stroke="#78b6c1" stroke-opacity=".1"/>
      <path d="m26 16 3 7-3 7-3-7Z" fill="#78b6c1" opacity=".09"/>
    </pattern>
    <clipPath id="pv-window"><path d="M69 252V96a112 112 0 0 1 224 0v156Z"/></clipPath>
    <path id="pv-leaf" d="M0 0Q-30-7-25-52-3-46 0 0" fill="url(#pv-pot)"/>
    <path id="pv-star" d="M0-6Q0 0 5 0 0 0 0 6 0 0-5 0 0 0 0-6" fill="#fff5c6"/>
    <path id="pv-drop" d="M0 0C0 5-7 10-7 15A7 7 0 0 0 7 15C7 10 0 5 0 0Z" fill="#6edff8" stroke="#d8fbff" stroke-width="2"/>
    <g id="pv-kibble"><path d="M-7 0a7 6 0 1 1 14 0A7 6 0 0 1-7 0" fill="#a94b28" stroke="#69312b" stroke-width="1.5"/><path d="M-5-1Q-4-5 2-4" stroke="#ffbb61" stroke-linecap="round" stroke-width="3"/></g>
  </defs>
  <path fill="url(#pv-wall)" d="M0 0h640v456H0z"/><path fill="url(#pv-paper)" d="M0 0h640v275H0z"/>
  <path d="M0 257h640v63H0z" fill="#193145"/><path d="M0 259h640M0 306h640" stroke="#546376" stroke-width="3"/>
  <path d="M0 267h640M0 317h640" stroke="#142234" stroke-width="6"/>
  <path d="M0 320h640v136H0z" fill="url(#pv-floor)"/>
  <path d="M0 338h640M0 369h640M0 417h640M75 320 0 383m180-63L56 456m205-136-25 136m100-136 25 136m49-136 111 136m-20-136L640 437m-36-117 36 28" stroke="#312337" stroke-width="2" opacity=".5"/>
  <path d="M0 340h640M0 371h640M0 419h640M533 355h71m-53 4h42M16 437h92m-19 4h59m406-10h60" stroke="#f4ae76" opacity=".28"/>
  <!-- Moonlit hillside -->
  <path d="M69 252V96a112 112 0 0 1 224 0v156Z" stroke="#172539" stroke-width="29"/>
  <path d="M69 252V96a112 112 0 0 1 224 0v156Z" stroke="#7b7171" stroke-width="10"/>
  <g clip-path="url(#pv-window)">
    <path d="M69 0h225v253H69Z" fill="url(#pv-sky)"/>
    <circle cx="133" cy="91" r="88" fill="url(#pv-halo)"/>
    <path fill="#fff5ca" d="M140 64a26 26 0 1 0 19 40 24 24 0 0 1-19-40"/>
    <g fill="#ffe7c0">
      <use href="#pv-star" x="103" y="77"/><use href="#pv-star" x="228" y="44"/><use href="#pv-star" x="208" y="109"/>
      <use href="#pv-star" x="152" y="124"/><use href="#pv-star" x="90" y="139"/><use href="#pv-star" x="156" y="31"/>
      <circle cx="157" cy="86" r="1.5"/><circle cx="96" cy="102" r="1.2"/><circle cx="242" cy="83" r="2"/><circle cx="204" cy="29" r="1.5"/>
      <circle cx="115" cy="56" r="1"/><circle cx="217" cy="78" r="1.4"/><circle cx="125" cy="139" r="1.8"/><circle cx="264" cy="95" r="1"/>
    </g>
    <path d="M55 141q27-1 32-7 17-2 26 7zm148-52q24-1 30-5 15-2 26 5zM94 160q37-8 40-6l37 6" fill="#f6d2c6" opacity=".35"/>
    <path d="M63 203 134 146l44 35 56-47 64 75v46H63Z" fill="#68668b"/>
    <path d="M61 154q134 56 246 58v50H61z" fill="#404f75"/>
    <path d="M66 223q55-33 122-30l144-52v118H62Z" fill="#203554"/>
    <path d="M83 219v-19l10-9 10 9v20m14 0v-30l14-14 14 14v30" fill="#2b3c5e"/>
    <path d="M89 203h7v7h-7zm32-10h6v9h-6zm11 0h5v9h-5z" fill="#ffe0a4"/>
    <path d="M68 216h224v40H68Z" fill="#192d47"/>
    <path d="M69 147h225M183 0v253" stroke="#1d2a40" stroke-width="9"/>
    <path d="M69 142h225M188 0v253" stroke="#bc9685" stroke-width="2"/>
  </g>
  <path d="M50 243h265v15H50z" fill="#222b3a"/><path d="M47 240h268v6H47z" fill="#865f50"/><path d="M49 240h263" stroke="#d8a57a" stroke-width="2"/>
  <!-- A little pile of books on the sill -->
  <path d="M94 222h78v17H94a8 8 0 0 1 0-17" fill="#a05141"/><path d="M95 210h67v12H95Z" fill="#265454"/>
  <path d="M130 225h42v11h-42zm-25-13h57v7h-57Z" fill="#e7bc83"/><path d="M98 225v11m11-11v11" stroke="#ffcc71" stroke-width="2"/>
  <g transform="translate(53 274)">
    <ellipse cy="54" rx="56" ry="8" fill="#1d2438" opacity=".5"/>
    <path d="M-9 4Q-33-50-25-91M4 4Q-1-67 22-119M11 0Q18-46 48-70" stroke="#418c7e" stroke-width="4" fill="none"/>
    <use href="#pv-leaf" transform="translate(-8 -60) rotate(3)"/><use href="#pv-leaf" transform="translate(6 -74) rotate(52)"/>
    <use href="#pv-leaf" transform="translate(1 -60) rotate(86)"/><use href="#pv-leaf" transform="translate(-13 -33) rotate(-39)"/>
    <use href="#pv-leaf" transform="translate(16 -20) rotate(82)"/><use href="#pv-leaf" transform="translate(1 -12) rotate(-10)"/>
    <use href="#pv-leaf" transform="translate(15 -9) rotate(110)"/><use href="#pv-leaf" transform="translate(-9 -8) rotate(-61)"/>
    <use href="#pv-leaf" transform="translate(13 -6) rotate(29)"/>
    <path d="m-32-12 9 58q22 9 46 0l9-58Z" fill="#b16042"/><path d="m-15-10 4 59q20 3 33-3l10-56Z" fill="#e18a5b"/>
    <rect x="-36" y="-17" width="72" height="13" fill="#edab72" rx="4"/><path d="M-30 9q31 6 60 0m-59 6q31 6 58 0" fill="none" stroke="#ffc68d" stroke-width="3"/>
  </g>
  <path d="M157 0h147L460 320H216Z" fill="#abcaf0" opacity=".055"/>
  <path d="M0 0h640v17H0Z" fill="#132338"/><path d="M0 17h640" stroke="#956c51" stroke-width="3"/>
  <!-- Oval woven rug -->
  <ellipse cx="316" cy="391" rx="273" ry="57" fill="#362433" opacity=".6"/>
  <ellipse cx="316" cy="385" rx="275" ry="57" fill="#963f42"/>
  <ellipse cx="316" cy="385" rx="267" ry="54" fill="#bd5e47" stroke="#f3b569" stroke-width="2"/>
  <ellipse cx="316" cy="385" rx="249" ry="48" fill="#994543" stroke="#f2b969" stroke-width="6" stroke-dasharray="2 12"/>
  <ellipse cx="316" cy="385" rx="225" ry="42" fill="#bb5e49" stroke="#e7a467" stroke-width="2"/>
  <!-- Signal apparatus -->
  <path d="M442 36h109" fill="none" stroke="#131f33" stroke-width="9" stroke-linecap="round"/>
  <path d="M441 36h108" stroke="#be8351" stroke-width="4" stroke-linecap="round"/>
  <circle cx="490" cy="36" r="8" fill="url(#pv-brass)"/>
  <path d="M435 38v28m114-28v28" stroke="#93644c" stroke-width="5"/>
  <g class="pv-bell">
    <circle cx="435" cy="69" r="8" stroke="#ecb055" stroke-width="5" fill="none"/>
    <path d="M415 96q2-23 20-23t20 23q1 13 10 17h-60q9-5 10-17" fill="url(#pv-brass)"/>
    <path d="M415 97q20-4 40 0m-41 4q21-3 42 0" fill="none" stroke="#ab6025" stroke-width="2"/>
    <ellipse cx="435" cy="114" rx="32" ry="6" fill="#6f3421" stroke="#ffd880" stroke-width="4"/>
    <circle cx="435" cy="119" r="7" fill="url(#pv-brass)"/>
  </g>
  <g class="pv-ring" fill="none" stroke="#ffe096" stroke-width="4" stroke-linecap="round">
    <path d="M391 80q-10 15-3 25m-9-34q-14 18-8 36m105-27q10 15 3 25m9-34q14 18 8 36"/>
  </g>
  <g class="pv-lamp">
    <circle cx="549" cy="99" r="169" fill="url(#pv-light)" class="pv-glow"/>
    <path d="M535 81v-16q14-9 28 0v16Z" fill="url(#pv-brass)"/>
    <path d="M535 69h28m-28 6h28" stroke="#7b432a" stroke-width="2"/>
    <path class="pv-bulb" d="M535 81h28q1 7 6 12a26 26 0 1 1-40 0q5-5 6-12Z" fill="#82b6b9" fill-opacity=".45" stroke="#a8e9de" stroke-width="2.5"/>
    <path d="M543 83v20q6 12 12 0V83" fill="none" stroke="#ffdfa6" stroke-width="2"/>
    <path d="M533 100q-7 14 5 21" fill="none" stroke="#f7ffed" stroke-width="4" stroke-linecap="round"/>
    <path class="pv-glow" d="M549 145v13m-29-24-10 10m68-10 10 10m-1-39h12m-100 0h12" stroke="#fff1ac" stroke-width="5" stroke-linecap="round"/>
  </g>
  <!-- Bento -->
  <g transform="translate(-14 0)">
  <ellipse cx="264" cy="377" rx="175" ry="26" fill="#411e2b" opacity=".57"/>
  <g class="pv-tail">
    <path d="M194 356Q131 389 101 333q-25-48 3-87 3 26 18 36l-3-20q13 25 32 39 10 16 43 16Z" fill="url(#pv-face)"/>
    <path d="M97 323q-18-47 7-77 3 26 18 36l-3-20q11 20 24 32l-21-1 8 11-24 1 8 10Z" fill="url(#pv-cream)"/>
  </g>
  <path d="M197 363q-31-47 8-97l31-54 104-3q40 44 33 103-1 58-56 59Z" fill="url(#pv-fur)"/>
  <path d="M206 356q-15-55 37-104l12 27-12-6q-16 27-8 56l12 29Z" fill="#ffc666"/>
  <path d="M225 320q21-30 46 0 23 37 53 18l14-37q14-29 34-2 16 29 7 53l-15 15H249Z" fill="#974427"/>
  <path d="M268 217q-36 38 2 95l14-9-3 23 16-5 18 30q4-17 14-22l8 7 3-23 10 7q28-57-3-107Z" fill="url(#pv-cream)"/>
  <path d="M180 368q-42-36-15-79 27-29 59 2 18 23 7 61l31 13q9 17-24 19-34 3-58-16Z" fill="url(#pv-fur)"/>
  <path d="M186 289q32-8 40 27" fill="none" stroke="#f69940" stroke-width="6" stroke-linecap="round"/>
  <path d="M203 379q8-33 43-22l17 17q-1 11-32 10Z" fill="#f6cd98"/>
  <path d="M233 282q-6 31 8 81l55 6-13-89q-8-38-35-30-10 4-15 32m101 0 4 81 46-3q-2-47-17-81-22-40-33 3" fill="url(#pv-face)"/>
  <path d="M239 346q7 12-3 19-10 25 29 25 57 0 33-27l-11-22-6 11-9-7q-11 10-33 1Zm98-3q7 13-1 21-7 22 31 21 43-1 21-26l-8-22-5 9-10-5q-10 10-28 2Z" fill="url(#pv-cream)"/>
  <path d="M264 388q-1-9 5-14m13 13q2-10-3-13m83 9q-1-8 4-13m12 12q1-8-4-12m-138 10q-1-7 3-11" fill="none" stroke="#bd7954" stroke-width="3" stroke-linecap="round"/>
  <path d="M218 213q68 41 138 5l-2 24q-61 39-134-4Z" fill="#076060" stroke="#543133" stroke-width="3"/>
  <path d="M221 226q75 38 133 4" fill="none" stroke="#32af9e" stroke-width="10"/>
  <circle cx="311" cy="251" r="8" fill="none" stroke="#ffe087" stroke-width="4"/>
  <circle cx="311" cy="266" r="15" fill="url(#pv-brass)" stroke="#ab592b" stroke-width="2"/>
  <path d="m311 256 3 7 8 1-6 5 1 7-6-4-6 4 1-7-6-5 8-1Z" fill="#b56a27"/>
  <g class="pv-head">
    <g class="pv-breathe">
      <path d="M340 83q43-24 67 16 37 71-11 93-35 9-55-53Z" fill="url(#pv-ear)" stroke="#60272a" stroke-width="3"/>
      <path d="M193 148q2-67 66-83l-10-16q19 2 32 9 19-16 39-11l-13 14q76 4 83 76l9 29-7-2q14 50-52 66-102 26-153-30l8-3q-13-23-11-39l9 6Z" fill="url(#pv-face)"/>
      <path d="M213 109q24-34 63-35l-16-17 23 9q8-9 26-14l-10 12q23 4 32 11-34-8-56 5z" fill="#ffe19a" opacity=".78"/>
      <path d="M223 179q-8 56 69 59 95 11 97-60-15-31-37-25-30 12-40-46-9 43-34 48-33 0-55 24Z" fill="url(#pv-cream)"/>
      <g class="pv-ear">
        <path d="M236 87q-35-36-68 11-33 48-18 94 14 36 48 14 25-16 30-72l15-31" fill="url(#pv-ear)" stroke="#803921" stroke-width="3"/>
        <path d="M218 79q-47 2-58 75 18-33 31-34l-7 12q25-17 34-53Z" fill="#f7a148" opacity=".74"/>
        <path d="M170 203q32 6 45-53-26 41-45 53" fill="#742927" opacity=".46"/>
      </g>
      <path class="pv-brows" d="M250 119q7-12 22-8m70-3q13-4 20 6" fill="none" stroke="#fff2c9" stroke-width="8" stroke-linecap="round"/>
      <g class="pv-open">
        <g class="pv-blink">
          <ellipse cx="268" cy="146" rx="20" ry="23" fill="#fff6dc"/>
          <ellipse cx="357" cy="142" rx="17" ry="21" fill="#fff6dc"/>
          <g class="pv-gaze">
            <ellipse cx="271" cy="146" rx="17" ry="21" fill="url(#pv-eye)"/><ellipse cx="359" cy="142" rx="15" ry="19" fill="url(#pv-eye)"/>
            <ellipse cx="272" cy="145" rx="12" ry="16" fill="#171626"/><ellipse cx="360" cy="141" rx="11" ry="15" fill="#171626"/>
            <circle cx="264" cy="136" r="6" fill="#fffef2"/><circle cx="354" cy="133" r="5" fill="#fffef2"/>
            <circle cx="278" cy="151" r="3" fill="#fffef2"/><circle cx="366" cy="148" r="3" fill="#fffef2"/>
          </g>
        </g>
      </g>
      <path class="pv-happy" d="M251 149q17-24 32-2m60-2q14-21 29-1" stroke="#40202a" stroke-width="7" stroke-linecap="round" fill="none"/>
      <g opacity=".55" fill="#f48962"><ellipse cx="242" cy="170" rx="13" ry="6"/><ellipse cx="379" cy="163" rx="10" ry="6"/></g>
      <path d="M282 189q22 55 58 5l-17-13Z" fill="#561f2b"/>
      <g class="pv-tongue">
        <path d="M299 198q-3 26 14 26 17-1 13-26Z" fill="#f67d7a"/><path d="M314 199v13" stroke="#c64f55" stroke-width="3" stroke-linecap="round"/>
      </g>
      <path d="M315 175q41-34 42 3 0 32-42 11-45 24-45-8 0-32 45-6" fill="#fff5da"/>
      <path d="M315 177v12q-17 17-33 0m33 0q17 17 31-1" fill="none" stroke="#552633" stroke-width="4" stroke-linecap="round"/>
      <path d="M294 166q-3-13 23-13 24-1 19 14-6 12-20 13-11 0-22-14" fill="url(#pv-nose)"/>
      <path d="M302 160q5-3 13-2" stroke="#b89c97" stroke-width="4" stroke-linecap="round"/>
      <path d="M278 180h.1m11 2h.1m-5-8h.1m58 4h.1m5-6h.1m3 9h.1" stroke="#b57b55" stroke-width="3" stroke-linecap="round"/>
      <g class="pv-drops">
        <use class="pv-drop1" href="#pv-drop" x="346" y="190"/>
        <use class="pv-drop2" href="#pv-drop" x="341" y="194"/>
        <use class="pv-drop3" href="#pv-drop" x="344" y="191"/>
      </g>
    </g>
  </g>
  </g>
  <!-- Enamel bowl -->
  <ellipse cx="485" cy="384" rx="89" ry="17" fill="#381f2e" opacity=".6"/>
  <ellipse cx="482" cy="339" rx="64" ry="14" fill="#133546" stroke="#b3f2d8" stroke-width="5"/>
  <ellipse cx="482" cy="343" rx="53" ry="8" fill="#256171"/>
  <g class="pv-food">
    ${[[440,338],[455,338],[470,338],[485,338],[500,338],[515,338],[528,338],[449,329],[464,329],[478,328],[490,327],[505,329],[518,329],[459,320],[473,318],[486,317],[500,320],[509,323],[473,308],[487,308],[478,300],[447,345],[461,345],[475,345],[489,345],[503,344],[516,345],[464,333],[480,338],[494,332]].map(([x,y])=>`<use href="#pv-kibble" x="${x}" y="${y}"/>`).join('')}
    <path d="M448 310q-14-9-3-25m64 14q14-9 3-24m-46 11q-8-8-3-15" stroke="#ffedbb" fill="none" stroke-width="4" stroke-linecap="round"/>
  </g>
  <path d="M418 339q64 25 128 0l14 39q-71 29-156 0Z" fill="url(#pv-dish)" stroke="#13414e" stroke-width="3"/>
  <path d="M418 339q64 25 128 0" fill="none" stroke="#d4ffe0" stroke-width="6" stroke-linecap="round"/>
  <path d="M406 375q79 25 153 0" stroke="#1d5965" stroke-width="5" fill="none"/>
  <path d="M468 369a5 5 0 1 1 7-6h16a5 5 0 1 1 7 6 5 5 0 1 1-7 5h-16a5 5 0 1 1-7-5Z" fill="#f7ffdf"/>
  </svg>`;

  const styles = `
    .lab-pavlov{--pv-green:#7be4d3;--pv-blue:#91e3ff;}
    .lab-pavlov [hidden]{display:none!important}
    .pv-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(334px,1fr);gap:clamp(16px,3cqw,40px);max-width:1100px;margin:auto;align-items:center}
    .pv-stage{border-radius:22px;overflow:hidden;background:#1b263b;border:1px solid var(--line);box-shadow:0 16px 32px #06081130}
    .pv-room{position:relative}
    .pv-art{width:100%;display:block;aspect-ratio:640/456}
    .pv-step,.pv-sound{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:32px;border:1px solid #fff3cf47;background:#11192ee0;top:12px;left:12px;padding:6px 12px;gap:8px;font-size:12px;font-weight:650;color:#fff3cd;font-variant-numeric:tabular-nums}
    #lab-root .pv-sound{left:auto;right:8px;bottom:7px;top:auto;min-height:44px;min-width:44px;color:var(--ink);background:#121c31ca;padding:4px}
    .pv-sound svg,.pv-meter svg,.pv-tools svg{width:20px;height:20px;flex:none}
    .pv-meter{display:flex;gap:12px;align-items:center;padding:14px 18px;font-size:14px;color:#e4ecff;font-weight:550;line-height:1.24}
    .pv-meter svg{color:var(--pv-blue)}
    .pv-meter b{font-variant-numeric:tabular-nums;color:var(--pv-blue);min-width:3ch;text-align:right}
    .pv-track{height:8px;background:#0e1728;min-width:28px;border-radius:10px;flex:1;overflow:hidden}
    .pv-fill{display:block;height:100%;background:linear-gradient(90deg,#3d95c8,var(--pv-blue));border-radius:inherit;transition:width .32s}
    .pv-console{display:grid;gap:18px}
    .pv-intro{display:grid;gap:8px;align-content:start;min-height:104px}
    .pv-intro h2{font:400 clamp(23px,2.65cqw,31px)/1.12 var(--serif);color:var(--ink);letter-spacing:-.028em;text-wrap:balance}
    .pv-intro p,.pv-note p{font-size:15px;color:#c2cde2;line-height:1.48;text-wrap:pretty}
    .pv-tools,.pv-select,.pv-review,.pv-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    .pv-tools .lab-btn,.pv-review .lab-btn{padding:10px 6px;line-height:1.2}
    .pv-select,.pv-do,.pv-nav,.pv-redo,.pv-new,.pv-detail{grid-column:1/-1}
    .pv-select{padding:4px;background:#192237;border-radius:26px;gap:3px}
    .pv-select button{display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:600;background:transparent;border-radius:22px;border:1px solid transparent;min-height:40px;color:#c7d1e1}
    .pv-select [aria-pressed=true]{color:var(--gold);background:#f5c47e1a;border-color:#f5c47e6e}
    .pv-select [data-cue=light][aria-pressed=true]{color:var(--pv-green);background:#63ddc61f;border-color:#63ddc685}
    .pv-tools [aria-disabled=true]{cursor:wait;opacity:.66}
    .pv-tools [data-playing=true]{opacity:1;box-shadow:0 0 0 3px #f5d49542}
    .pv-chart{padding-top:13px;border-top:1px solid var(--line)}
    .pv-legend,.pv-key,.pv-detail{display:flex;gap:8px;justify-content:space-between;align-items:center;font-size:13px}
    .pv-legend{flex-wrap:wrap;line-height:1.4;font-weight:600;margin-bottom:10px}
    .pv-key{gap:12px;font-variant-numeric:tabular-nums}
    .pv-key span{display:inline-flex;align-items:center;gap:5px;color:var(--gold)}
    .pv-key span+span{color:var(--pv-green)}
    .pv-key span:before{content:'';width:8px;height:8px;border-radius:100%;background:currentColor}
    .pv-key span+span:before{border-radius:1px;transform:rotate(45deg)}
    .pv-graph{display:block;width:100%;overflow:visible}
    .pv-nav{grid-template-columns:auto 1fr auto;align-items:center;text-align:center;gap:6px}
    .pv-nav button.lab-btn{min-width:44px}
    .pv-detail{justify-content:center;gap:5px;text-align:center;color:#c8d5e9}
    .pv-detail b{color:var(--pv-blue)}
    .pv-note{max-width:1100px;margin:18px auto;color:var(--muted);padding:0 2px}
    .pv-note summary{cursor:pointer;min-height:44px;padding-block:10px;font-size:14px;color:#c4cfe3}
    .pv-note p{max-width:78ch;margin:0 0 10px}
    .pv-table{border-collapse:collapse;width:min(640px,100%);font-size:14px;text-align:left}
    .pv-table :is(td,th){padding:7px 4px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums;vertical-align:top}
    .pv-table th{color:var(--ink)}
    .pv-table :is(td,th):last-child{text-align:right}
    .pv-table caption{text-align:left;font-weight:650;color:#f5cb84;margin:1em 0 4px}
    .pv-tail{transform-origin:186px 345px;animation:pv-wag 2.3s ease-in-out infinite}
    .pv-blink{transform-origin:285px 145px;animation:pv-blink 4.1s linear infinite}
    .pv-head{transform-origin:286px 237px;transition:transform .32s cubic-bezier(.3,.84,.45,1.15)}
    .pv-breathe{animation:pv-breathe 2.4s ease-in-out infinite}
    .pv-gaze,.pv-brows,.pv-happy,.pv-open,.pv-tongue,.pv-ear,.pv-glow,.pv-food{transition:transform .18s ease-out,opacity .1s}
    .pv-ear{transform-origin:228px 97px}
    .pv-bell{transform-origin:435px 66px}
    .pv-happy,.pv-food,.pv-drops,.pv-glow,.pv-ring{opacity:0}
    .pv-food{transform:translateY(-22px)}
    .pv-tongue{transform-origin:312px 196px}
    .pv-room[data-phase=bell] .pv-bell{animation:pv-ding .36s ease-in-out infinite}
    .pv-room[data-phase=bell] .pv-ring{opacity:1;animation:pv-soundwaves .5s ease-in-out infinite}
    .pv-room[data-phase=light] .pv-bulb{fill:#fffabc;fill-opacity:1;stroke:#fffde9}
    .pv-room[data-phase=light] .pv-glow{opacity:1}
    .pv-room:is([data-phase=bell],[data-phase=light]) .pv-head{transform:translateY(-5px) rotate(-9deg)}
    .pv-room:is([data-phase=bell],[data-phase=light]) .pv-ear{transform:rotate(15deg)}
    .pv-room:is([data-phase=bell],[data-phase=light]) .pv-gaze{transform:translate(3px,-3px)}
    .pv-room:is([data-phase=bell],[data-phase=light]) .pv-brows{transform:translateY(-8px)}
    .pv-room[data-phase=food] .pv-head{transform:translate(48px,48px) rotate(21deg)}
    .pv-room[data-phase=food] .pv-food,.pv-room[data-phase=food] .pv-happy{opacity:1;transform:none}
    .pv-room[data-phase=food] .pv-open{opacity:0}
    .pv-room[data-phase=food] .pv-tongue{transform:scaleY(1.3)}
    .pv-room[data-wet]:not([data-wet="0"]) .pv-tail{animation-duration:.41s}
    .pv-room[data-wet]:not([data-wet="0"]) .pv-drops{opacity:1}
    .pv-room[data-wet]:not([data-wet="0"]) .pv-drops use{animation:pv-drop .6s ease-in infinite both}
    .pv-room[data-wet]:not([data-wet="0"]) .pv-drops .pv-drop2{animation-delay:.2s}
    .pv-room[data-wet]:not([data-wet="0"]) .pv-drops .pv-drop3{animation-delay:.4s}
    .pv-room:is([data-wet="1"],[data-wet="2"]) .pv-drop3,.pv-room[data-wet="1"] .pv-drop2{display:none}
    @keyframes pv-wag{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(17deg)}}
    @keyframes pv-breathe{50%{transform:translateY(-4px)}}
    @keyframes pv-blink{0%,91%,97%,100%{transform:scaleY(1)}94%{transform:scaleY(.05)}}
    @keyframes pv-ding{0%,100%{transform:rotate(20deg)}50%{transform:rotate(-20deg)}}
    @keyframes pv-soundwaves{50%{opacity:.35}}
    @keyframes pv-drop{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(66px);opacity:0}}
    @media(hover:hover){.lab-pavlov button:not(:disabled):not([aria-disabled=true]):hover{filter:brightness(1.1);box-shadow:0 0 0 2px #ffffff36}}
    @container labpage (max-width:900px){
      .pv-layout{grid-template-columns:minmax(0,1.35fr) minmax(288px,1fr);gap:16px}
      .pv-console{gap:12px}
      .pv-intro{min-height:90px}
      .pv-intro p{font-size:14px}
      .pv-tools,.pv-review{gap:8px}
      .pv-tools .lab-btn,.pv-review .lab-btn{font-size:13px}
      .pv-chart{padding-top:10px}
      .pv-legend,.pv-key{font-size:12px}
    }
    @container labpage (max-width:680px){
      .pv-layout{max-width:455px;margin:auto;grid-template-columns:minmax(0,1fr);gap:14px}
      .pv-stage{border-radius:18px}
      .pv-art{max-height:clamp(193px,34svh,322px);aspect-ratio:1.5;min-height:min(59cqw,275px)}
      .pv-step{font-size:11px;padding:4px 8px;top:7px;left:7px}
      #lab-root .pv-sound{bottom:3px;right:3px}
      .pv-meter{font-size:13px;gap:8px;padding:10px 12px}
      .pv-intro{min-height:0;gap:4px}
      .pv-intro h2{font-size:23px}
      .pv-intro p{line-height:1.38}
      .pv-note{max-width:455px;margin-top:6px}
      .pv-table{font-size:12px}
    }
    @container labpage (max-width:310px){
      .pv-layout,.pv-console{gap:10px}
      .pv-tools,.pv-review{gap:6px}
      .pv-legend{gap:4px}
      .pv-tools .lab-btn{font-size:12px;gap:5px}
      .pv-meter{font-size:12px;gap:5px}
      .pv-intro h2{font-size:21px}
      .pv-intro p{font-size:13px}
      .pv-table{font-size:11px}
      .pv-table :is(th,td){padding-inline:2px}
    }
    @media(max-height:455px) and (orientation:landscape){
      @container labpage (min-width:501px){
        .pv-layout{max-width:790px;grid-template-columns:minmax(0,1.15fr) minmax(240px,1fr);gap:10px;align-items:start}
        .pv-stage{position:sticky;top:5px}
        .pv-art{aspect-ratio:1.62;min-height:0;max-height:none}
        .pv-meter{padding:7px;font-size:11px;gap:5px}
        .pv-intro{min-height:0;gap:3px}
        .pv-intro h2{font-size:20px}
        .pv-intro p{font-size:12px}
        .pv-console{gap:8px}
        .pv-tools .lab-btn{font-size:12px;gap:4px}
      }
    }
    .pv-layout.pv-quiet *{animation:none!important;transition:none!important}
  `;

  const icons = {
    bell: '<path d="M4 18h16l-2-4V9a6 6 0 0 0-12 0v5Zm6 3q2 2 4 0M12 3V1"/>',
    light:'<path d="M9 17h6c0-4 4-4 4-9a7 7 0 1 0-14 0c0 5 4 5 4 9Zm0 3h6m-4 2h2"/>',
    food:'<path d="M5 11h14l3 8H2Zm1-1q0-4 3-4 2-6 6 0 3-1 3 4M3 16h18"/>',
    wet:'<path d="M12 2Q9 7 6 11a7 7 0 1 0 12 0Q15 7 12 2ZM8 15q0 3 3 3"/>',
    sound:'<path d="M3 9h4l6-5v16l-6-5H3ZM16 9q3 3 0 6m3-9q6 6 0 12"/>',
    mute:'<path d="M3 9h4l6-5v16l-6-5H3Zm14 1 5 5m0-5-5 5"/>',
    play:'<path d="m6 4 13 8-13 8Z" fill="currentColor"/>',
    reset:'<path d="M4 11a8 8 0 1 1 1 5M3 4v8h7"/>',
    prev:'<path d="m15 5-7 7 7 7"/>',
    next:'<path d="m9 5 7 7-7 7"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  const total = 10;
  const cues = {
    bell: { name: 'Sino', article: 'o sino', at: 'Ao sino', color: '#f4c57e' },
    light: { name: 'Luz', article: 'a luz', at: 'À luz', color:'#7be4d3' }
  };
  const choice = row => row.cue ? (row.fed ? cues[row.cue].name + ' → comida' : 'Só ' + cues[row.cue].article) : 'Só comida';

  // Single-cue Rescorla–Wagner. Prediction precedes the outcome. No context cue.
  function trial(cue, fed, before) {
    const after = { ...before };
    if (cue) after[cue] += .4 * ((fed ? 100 : 0) - before[cue]);
    const response = cue ? Math.round(before[cue]) : null;
    return { cue, fed, before, after, response };
  }

  function chart(records, selected) {
    const points = [{ bell: 0, light: 0 }, ...records.map(r => r.after)];
    const x = i => 36 + 29 * i;
    const y = v => 82 - v * .72;
    const grid = [0,50,100].map(v => `
      <text x="26" y="${y(v)+4}" text-anchor="end">${v}</text>
      <path d="M36 ${y(v)}H326" stroke="#c7daff33" stroke-dasharray="${v===50?'4 4':'none'}"/>`).join('');
    const labels = Array.from({ length: total + 1 }, (_,i) =>
      `<text x="${x(i)}" y="103" text-anchor="middle" fill="${i === selected ? '#fff3cb':'#afbbd3'}">${i}</text>`).join('');
    const paths = Object.entries(cues).map(([cue, { color }]) => {
      const bell = cue === 'bell';
      const line = points.map((p,i) => x(i)+','+y(p[cue])).join(' ');
      const dots = points.map((p,i) => {
        const s = selected === i ? 5 : 3.5;
        return bell
          ? `<circle cx="${x(i)}" cy="${y(p[cue])}" r="${s+1.4}" stroke="${color}" fill="#101b2e" stroke-width="2"/>`
          : `<path d="M${x(i)} ${y(p[cue])-s}l${s} ${s} -${s} ${s} -${s} -${s}Z" fill="${color}"/>`;
      }).join('');
      return `<polyline points="${line}" fill="none" stroke="${color}" stroke-width="${bell?3.5:2.5}" stroke-dasharray="${bell?'none':'5 4'}"/>${dots}`;
    }).join('');
    return `<svg class="pv-graph" viewBox="0 0 338 108" aria-hidden="true" fill="#b3bed4" font-size="12">${grid}
      <path d="M${x(selected)} 1V88" stroke="#fff6db40" stroke-width="12" stroke-linecap="round" opacity=".5"/>
      ${paths}${labels}</svg>`;
  }

  window.PsicoLab.register('pavlov', function (ctx) {
    const { root, signal } = ctx;
    const $ = selector => root.querySelector(selector);
    ctx.styles(styles);
    root.innerHTML = `
      <div class="pv-layout${ctx.reduced?' pv-quiet':''}">
        <figure class="pv-stage" aria-label="Bento, o cão virtual, observa um sino, uma lâmpada e uma tigela.">
          <div class="pv-room" data-phase="idle" data-wet="0">
            ${art}
            <span class="pv-step"></span>
            <button type="button" class="pv-sound" title="Ativar som do sino" aria-label="Som do sino" aria-pressed="false">${icon('mute')}</button>
          </div>
          <figcaption class="pv-meter">
            ${icon('wet')}<span class="pv-label"></span>
            <span class="pv-track"><span class="pv-fill"></span></span>
            <b></b>
          </figcaption>
        </figure>
        <div class="pv-console">
          <div class="pv-intro" role="status" aria-atomic="true"><h2></h2><p></p></div>
          <div class="pv-tools">
            <div class="pv-select" role="group" aria-label="Escolha o sinal">
              <button type="button" data-cue="bell" aria-pressed="true">${icon('bell')}Sino</button>
              <button type="button" data-cue="light" aria-pressed="false">${icon('light')}Luz</button>
            </div>
            <button type="button" class="lab-btn pv-do" data-action="pair"></button>
            <button type="button" class="lab-btn secondary pv-cue" data-action="alone"></button>
            <button type="button" class="lab-btn secondary" data-action="food">${icon('food')}Só comida</button>
          </div>
          <div class="pv-review" hidden>
            <div class="pv-nav">
              <button type="button" class="lab-btn secondary" data-action="prev" aria-label="Ensaio anterior">${icon('prev')}</button>
              <span></span>
              <button type="button" class="lab-btn secondary" data-action="next" aria-label="Próximo ensaio">${icon('next')}</button>
            </div>
            <div class="pv-detail"></div>
            <button type="button" class="lab-btn secondary pv-redo" data-action="replay">${icon('play')}Rever ensaio</button>
            <button type="button" class="lab-btn pv-new" data-action="new">${icon('reset')}Começar de novo</button>
          </div>
          <figure class="pv-chart">
            <figcaption class="pv-legend"><span class="pv-predict">Salivação prevista</span>
              <span class="pv-key"><span>Sino <b></b></span><span>Luz <b></b></span></span>
            </figcaption>
            <div class="pv-plot"></div>
          </figure>
        </div>
      </div>
      <details class="pv-note">
        <summary>Como funciona a simulação</summary>
        <p>O gráfico mostra a salivação prevista para a próxima vez que cada sinal aparecer. O eixo horizontal conta os ensaios. As duas curvas começam em zero e usam uma escala de 0 a 100. São valores didáticos, sem unidade física.</p>
        <p>Antes da comida, a reação ao sinal reflete o que Bento aprendeu nos ensaios anteriores. Depois, a previsão para esse sinal percorre 40% da distância até 100 se houve comida ou até zero se não houve. Por exemplo, dois pareamentos seguidos levam a previsão de 0 para 40 e depois para 64.</p>
        <p>A comida sozinha provoca salivação sem treino. Aqui, essa resposta incondicionada sempre vale 100 e não muda as curvas. O modelo simplificado de Rescorla e Wagner trata os sinais separadamente e deixa de fora o contexto e a recuperação espontânea da resposta após uma pausa.</p>
        <table class="pv-table" hidden>
          <caption>Registro da simulação</caption>
          <thead><tr><th scope="col">Ensaio</th><th scope="col">Estímulos</th><th scope="col">Ao sinal</th><th scope="col">Sino depois</th><th scope="col">Luz depois</th></tr></thead>
          <tbody></tbody>
        </table>
      </details>`;

    const room = $('.pv-room');
    const sound = $('.pv-sound');
    const tools = $('.pv-tools');
    const review = $('.pv-review');
    const start = { bell: 0, light: 0 };
    let current = 'bell', rows = [], cursor = 0;
    let audio, soundOn = false, playing = false, timer;
    function chime() {
      if (!soundOn || !audio) return;
      const t = audio.currentTime;
      [[660,.064,.69],[1329,.023,.38],[1936,.008,.27]].forEach(([hz,vol,duration]) => {
        const tone = audio.createOscillator(), gain = audio.createGain();
        tone.frequency.value = hz;
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.exponentialRampToValueAtTime(vol,t+.01);
        gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
        tone.connect(gain).connect(audio.destination);
        tone.start(t);
        tone.stop(t+duration);
      });
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) sound.hidden = true;
    sound.addEventListener('click', () => {
      soundOn = !soundOn;
      if (soundOn) {
        try {
          if (!audio) audio = new Audio();
          if (audio.state === 'suspended') audio.resume().catch(()=>{ sound.hidden = true; });
        } catch { soundOn = false; sound.hidden = true; }
      } else if (audio) audio.suspend().catch(()=>{});
      sound.setAttribute('aria-pressed', String(soundOn));
      sound.title = (soundOn ? 'Silenciar' : 'Ativar') + ' som do sino';
      sound.innerHTML = icon(soundOn ? 'sound':'mute');
    }, {signal});

    function meter(label, n) {
      $('.pv-label').textContent = label;
      $('.pv-meter b').textContent = n === null ? '—' : n + '/100';
      $('.pv-fill').style.width = (n || 0) + '%';
    }
    function feedback(head, copy) {
      $('.pv-intro h2').textContent = head;
      $('.pv-intro p').textContent = copy;
    }
    function guide(row) {
      const { name, article } = cues[current];
      const stimulus = current === 'bell' ? 'ouvir o sino' : 'ver a luz';
      const value = Math.round((rows.length ? rows[rows.length-1].after : start)[current]);
      if (!row) {
        if (value === 0 && !rows.some(r => r.cue === current && r.fed)) {
          feedback(current === 'bell' ? 'Só o sino dá água na boca?' : 'E se a luz anunciar a comida?',
            (current === 'bell' ? 'Toque o sino' : 'Acenda a luz') + ' e dê comida ao Bento. Faça isso três vezes e depois teste só ' + article + '.');
        } else if (value > 70) {
          feedback('Teste sem comida', 'Agora apresente só ' + article + '. Observe a salivação do Bento antes de ele ver a tigela cheia.');
        } else {
          feedback(name + ' em foco', 'A resposta prevista para ' + article + ' é ' + value + ' de 100. Escolha se a comida vai aparecer em seguida.');
        }
        return;
      }
      if (!row.cue) {
        feedback('Um reflexo natural', 'A comida faz o Bento salivar mesmo sem treino. Sem sinal, as duas previsões continuam iguais.');
      } else if (row.fed && !row.response) {
        feedback('A comida veio depois', 'Bento ainda não salivou ao ' + stimulus + '. Repita a sequência e observe a reação antes de a comida aparecer.');
      } else if (row.fed && value >= 75) {
        feedback('Bento já se antecipa', 'No último ensaio, a salivação chegou a ' + row.response + ' antes da comida. E se você apresentar só ' + article + '?');
      } else if (row.fed) {
        feedback('A associação ganhou força', 'Ao ' + stimulus + ', Bento já salivou ' + row.response + ' de 100. Repita a sequência e depois teste sem comida.');
      } else if (!row.response) {
        feedback('Sem salivação ao sinal', 'Agora apresente ' + article + ' e depois dê comida. O que você espera na próxima vez que o sinal aparecer?');
      } else if (value > 18) {
        feedback('Mesmo sem comida!', 'Ao ' + stimulus + ', Bento salivou ' + row.response + ' de 100. Repita o sinal sozinho para ver como a resposta muda.');
      } else {
        feedback('A resposta está diminuindo', 'É o processo de extinção. A previsão caiu para ' + value + ' de 100. Experimente voltar a oferecer comida após o sinal.');
      }
    }
    function select(cue) {
      current = cue;
      root.querySelectorAll('[data-cue]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cue === cue)));
      $('.pv-do').innerHTML = icon(cue) + cues[cue].name + ' e depois comida';
      $('.pv-cue').innerHTML = icon(cue) + 'Só ' + cues[cue].article;
      guide(null);
    }
    function plot(index) {
      const v = index ? rows[index - 1].after : start;
      $('.pv-key span:first-child b').textContent = Math.round(v.bell);
      $('.pv-key span:last-child b').textContent = Math.round(v.light);
      $('.pv-plot').innerHTML = chart(rows, index);
      $('.pv-predict').textContent = rows.length === total ? 'Após o ensaio ' + index : 'Salivação prevista';
      $('.pv-table').hidden = !rows.length;
      $('.pv-table tbody').innerHTML = rows.map((r,i) =>
        `<tr><th scope="row">${i+1}</th><td>${choice(r)}</td><td>${r.response ?? '—'}</td><td>${Math.round(r.after.bell)}</td><td>${Math.round(r.after.light)}</td></tr>`).join('');
    }
    function preview(index) {
      cursor = index;
      const row = rows[index-1];
      $('.pv-step').textContent = 'Revisão · ' + index + ' de ' + total;
      $('.pv-nav span').textContent = 'Ensaio ' + index + ' de ' + total;
      $('[data-action=prev]').disabled = index <= 1;
      $('[data-action=next]').disabled = index >= total;
      $('.pv-detail').innerHTML = choice(row) + ' · <b>' + (row.cue ? row.response + ' ao sinal' : '100 com a comida') + '</b>';
      plot(index);
      lastReading(row);
    }
    function conclude() {
      const last = rows[total - 1].after;
      const bell = Math.round(last.bell), light = Math.round(last.light);
      const maxResponse = Math.max(...rows.map(r => r.response ?? 0));
      const tested = rows.filter(r => r.cue && !r.fed && r.response).sort((a,b)=>b.response-a.response)[0];
      if (tested) {
        const k = tested.cue;
        const low = Math.min(...rows.slice(rows.indexOf(tested)).map(r => Math.round(r.after[k])));
        feedback('O sinal já bastava', 'Com apenas ' + cues[k].article + ', a salivação chegou a ' + tested.response + '. Sem comida, a previsão caiu até ' + low + '. Essa queda ilustra a extinção.');
      } else if (maxResponse) {
        feedback('Antes da primeira mordida', 'A salivação ao sinal chegou a ' + maxResponse + ' de 100 antes da comida. Em outra rodada, teste o mesmo sinal sozinho depois de três pareamentos.');
      } else if (bell || light) {
        feedback('Faltou testar a previsão', 'Você apresentou o sinal antes da comida. Para observar a resposta aprendida, apresente o mesmo sinal de novo em outra rodada.');
      } else {
        feedback('Nenhum sinal previu comida', 'As duas previsões ficaram em zero. Na próxima rodada, apresente o sino seguido de comida e depois teste só o sino.');
      }
      tools.hidden = true;
      review.hidden = false;
      preview(total);
      $('.pv-redo').focus({preventScroll:true});
      ctx.finish({ summary: '10 ensaios · Sino ' + bell + ' · Luz ' + light, data: { sino:bell, luz:light, pico:maxResponse } });
    }
    function lastReading(row) {
      if (row.cue) meter('Salivação ' + cues[row.cue].at.toLowerCase(), row.response);
      else meter('Salivação com a comida', 100);
    }
    function phase(what, value) {
      room.dataset.phase = what;
      room.dataset.wet = String(Math.ceil(value / 34));
      if (what === 'food') meter('Com a comida', 100);
      else if (what !== 'idle') meter('Salivação ' + cues[what].at.toLowerCase(), value);
      if (what === 'bell') chime();
    }
    function busy(active, action) {
      playing = active;
      root.querySelectorAll('.pv-tools button,.pv-review button').forEach(button => {
        if (active) button.setAttribute('aria-disabled', 'true');
        else button.removeAttribute('aria-disabled');
        button.dataset.playing = String(active && button.dataset.action === action);
      });
    }
    function perform(action) {
      const replay = action === 'replay';
      const row = replay ? rows[cursor-1] : trial(action === 'food' ? null : current, action !== 'alone', rows.length ? rows[rows.length-1].after : start);
      busy(true,action);
      const duration = ctx.reduced ? 480 : 900;
      function done() {
        if (signal.aborted) return;
        phase('idle', 0);
        busy(false);
        lastReading(row);
        if (replay) return;
        rows.push(row);
        if (rows.length === total) {
          conclude();
        } else {
          $('.pv-step').textContent = 'Ensaio ' + (rows.length + 1) + ' de ' + total;
          plot(rows.length);
          guide(row);
        }
      }
      function feed() {
        phase('food', 100);
        timer = setTimeout(done, duration);
      }
      if (!row.cue) feed();
      else {
        phase(row.cue, row.response);
        timer = setTimeout(row.fed ? feed : done, duration);
      }
    }
    function fresh() {
      rows = [];
      tools.hidden = false;
      review.hidden = true;
      $('.pv-step').textContent = 'Ensaio 1 de ' + total;
      select('bell');
      plot(0);
      meter('Salivação simulada', null);
    }
    root.addEventListener('click', event => {
      if (playing) return;
      const button = event.target.closest('button');
      if (!button) return;
      const {cue,action} = button.dataset;
      if (cue) select(cue);
      if (action === 'new') {
        fresh();
        $('.pv-do').focus({preventScroll:true});
      } else if (action === 'prev' || action === 'next') {
        preview(cursor + (action === 'prev' ? -1 : 1));
      } else if (action) perform(action);
    }, {signal});
    fresh();
    return () => {
      clearTimeout(timer);
      if (audio && audio.state !== 'closed') audio.close().catch(()=>{});
    };
  });
})();
