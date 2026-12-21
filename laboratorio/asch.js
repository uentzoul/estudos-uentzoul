(function () {
  'use strict';

  const letters = ['A', 'B', 'C'];
  const shuffle = list => {
    const copy = [...list];
    for (let end = copy.length - 1; end > 0; end--) {
      const other = Math.floor(Math.random() * (end + 1));
      [copy[other], copy[end]] = [copy[end], copy[other]];
    }
    return copy;
  };
  // Generate the whole script before the first answer. Each critical stimulus has
  // a matched counterpart with the same lengths but a different social setting.
  function session(close) {
    const offsets = close ? [6, -7, 5] : [18, -22, 15];
    const sets = [63, 74, 81].map((height, i) => [height, offsets[i]]);
    const targets = shuffle([0, 1, 2, 0, 1, 2, ...shuffle([0, 1, 2]).slice(0, 2)]);
    const seats = shuffle([0, 1, 2, 3, 4]);
    function trial([model, gap], type) {
      const key = targets.pop();
      const other = shuffle([0, 1, 2].filter(i => i !== key));
      const majority = type === 'correct' ? key : other[0];
      const bars = [];
      bars[key] = model;
      bars[other[0]] = model + gap;
      bars[other[1]] = model - Math.sign(gap) * (Math.abs(gap) + 3);
      const votes = Array(5).fill(majority);
      if (type === 'split') votes[seats.pop()] = key;
      return { model, key, bars, type, majority, votes };
    }
    const first = trial([67, close ? -9 : -23], 'correct');
    const fill = trial([72, close ? 7 : 21], 'correct');
    const order = shuffle(['same', 'same', 'split']);
    const batch = shuffle(sets);
    const a = batch.map((s, i) => trial(s, order[i]));
    const b = shuffle(batch.map((s, i) => trial(s, order[i] === 'same' ? 'split' : 'same')));
    return [first, ...a, fill, ...b];
  }

  // An illustrated seminar room. Coordinates in each portrait are relative to
  // the bridge of the nose so eyes, expressions and movement share one anchor.
  const many = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
  const path = (fill, d) => `<path fill="${fill}" d="${d}"/>`;
  const stroke = (color, width, d) => `<path fill="none" stroke="${color}" stroke-width="${width}" d="${d}"/>`;
  const rect = (fill, x, y, w, h, r = 0) => `<rect fill="${fill}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const oval = (fill, x, y, rx, ry = rx) => `<ellipse fill="${fill}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
  const group = (transform, body) => `<g transform="${transform}">${body}</g>`;
  const ink = '#251c2c';
  const rim = '#ffcc84';
  const paper = '#f4e7ce';

  function room() {
    const view = sunset => [
      rect('url(#asch-evening)', 0, 0, 232, 260),
      sunset ? oval('#fff2be', 66, 133, 34) : '',
      sunset ? oval('url(#asch-light)', 66, 133, 135) : '',
      path('#fff5c274', 'M0 80L120 76L84 81L140 83H0M112 126L236 118V125M22 55L117 52L96 56Z'),
      path('#a46964', 'M0 170L22 155L40 169L74 152L110 175L160 150L185 161L200 157L232 165V228H0'),
      path('#483653', 'M0 183H20V172L71 158L106 172V178H138V152H144V128Q145 115 159 113L160 96L162 113Q177 117 177 128V152H183V168L225 153L232 164V245H0'),
      many(5, i => rect('#e18f62', 26 + i * 15, 178, 5, 14)),
      path('#2a263c', 'M0 146Q20 133 23 165Q43 159 42 186Q67 166 76 194Q88 193 94 210H232V242H0'),
      stroke('#2b2330', 2, 'M125 46q6-2 9 4q3-7 10-7M103 62q5-2 7 3q3-6 8-6'),
      stroke('#3b2932', 7, 'M0 98H232M0 193H232M50 0V224M138 0V224M222 0V224'),
      stroke('#ffbd81', 1.5, 'M55 0V224M143 0V224M0 103H232'),
      rect('#422a2b', 0, 222, 239, 16), rect('#c28154', 0, 221, 239, 3),
      rect('#392932', 214, 0, 29, 224), rect('#87503e', 217, 0, 6, 224)
    ].join('');
    const lamp = [
      rect('#251e2b', -3, 0, 6, 44),
      oval('url(#asch-light)', 0, 64, 115),
      path('#242432', 'M-12 35H12L14 45Q36 51 50 69H-50Q-36 51-14 45Z'),
      path('#615044', 'M-40 64Q-29 50-9 47Q-23 54-23 64Z'),
      oval(rim, 0, 70, 50, 7), oval('#fff7c1', 0, 72, 28, 6)
    ].join('');
    const chalk = [
      many(5, i => oval('none', 560, 92, 18 + 20 * i)),
      many(12, i => group(`translate(560 92) rotate(${i * 30})`, stroke('#ffedbe', 1.2, 'M0-18V-98'))),
      stroke('#ffedbe', 1.9, 'M316 105L392 41L444 105ZM392 41V105M316 105Q345 89 356 105M411 65H459M420 71H450M335 27H393M348 33H404M675 85H794M735 40V119M675 75Q700 25 730 74T795 67M650 23H710M656 31H695')
    ].join('');
    return [
      `<defs>
        <linearGradient id="asch-evening" x2="0" y2="1"><stop stop-color="#8577a3"/><stop offset=".42" stop-color="#e79278"/><stop offset=".66" stop-color="#ffc173"/><stop offset="1" stop-color="#ee835c"/></linearGradient>
        <linearGradient id="asch-board" x2=".3" y2="1"><stop stop-color="#135257"/><stop offset="1" stop-color="#102a34"/></linearGradient>
        <linearGradient id="asch-desk" x2="0" y2="1"><stop stop-color="#ae6746"/><stop offset=".7" stop-color="#7a4033"/><stop offset="1" stop-color="#301e23"/></linearGradient>
        <radialGradient id="asch-light"><stop stop-color="#ffdc7d" stop-opacity=".68"/><stop offset="1" stop-color="#ffb568" stop-opacity="0"/></radialGradient>
        <radialGradient id="asch-shade"><stop offset=".5" stop-color="#211126" stop-opacity="0"/><stop offset="1" stop-color="#190e26" stop-opacity=".48"/></radialGradient>
      </defs>`,
      rect('#543432', 0, 0, 1120, 352),
      many(15, i => rect('#9f5942', 20 + 79 * i, 0, 4, 304)),
      view(true), group('translate(1120) scale(-1 1)', view(false)),
      rect('#1b1b27', 282, 0, 556, 230),
      rect('#a56140', 286, 0, 548, 224), rect('url(#asch-board)', 294, 0, 532, 216),
      `<g opacity=".32" stroke="#ffedbe" stroke-width="1.2">${chalk}</g>`,
      rect('#cd8555', 270, 216, 580, 6), rect(paper, 460, 212, 38, 4, 2),
      group('translate(262 0)', lamp), group('translate(858 0)', lamp),
      path('#ffc88112', 'M0 4L595 300H0M1120 36L765 300H1120'),
      rect('url(#asch-shade)', 0, 0, 1120, 352),
      many(28, i => oval('#ffeab25c', (173 * i) % 1120, (43 * i) % 228, i % 3 ? 1.5 : 2.5))
    ].join('');
  }

  // Face, hair, hair highlight, jacket, shaded fabric, and seat.
  const cast = [
    ['#e69d72','#ae5547','#40242b','#7a3d33','#44627a','#27364e',164,179,7],
    ['#b9694a','#80382e','#261d2b','#55313a','#cf6551','#893a3b',365,157,-5],
    ['#f3bb8c','#bf7052','#7c3326','#c35d32','#bf7e39','#834032',560,147,0],
    ['#ecae7e','#bc604c','#271e2d','#5f3840','#36857b','#165059',755,157,5],
    ['#945036','#652a26','#221a29','#57303a','#826184','#4a345c',956,177,-8]
  ];

  function hair(i, dark, light) {
    const curls = many(10, k => oval(dark, 40 * Math.cos(k * .35), -21 - 38 * Math.sin(k * .35), 11 + k % 5));
    switch (i) {
      case 0: return path(dark, 'M-39 4Q-55-26-40-43Q-34-51-17-54Q18-82 43-53Q54-40 33-30L38-24L38 1L32-15L23-28Q0-13-27-24L-34 5Z')
        + path(light, 'M-42-30Q-33-48-20-46Q4-65 28-57Q-4-54-9-44Q11-51 30-49Q9-48-8-36Q-33-46-42-30Z');
      case 1: return curls + path(dark, 'M-42-12Q-24-18-9-41Q9-21 41-17L36-53L-31-61Z')
        + stroke('#ffc57a', 5, 'M-43-23Q-32-67 1-65Q36-65 42-27')
        + path(light, 'M-38-44Q-35-58-16-53Q-14-66-1-58Q-17-56-7-47Q-31-55-38-44');
      case 2: return path(dark, 'M-38 3Q-47-22-39-40L-46-52L-23-48Q-12-67 22-63Q51-57 46-33Q43-18 35-5L29-28Q15-18-3-20L7-31Q-12-17-24-23L-31-14L-33 3Z')
        + path(light, 'M-29-42Q-20-42-6-53Q13-64 34-51Q14-56 5-44Q21-52 31-43Q4-43-5-36Q-25-32-29-42');
      case 3: return path(dark, 'M-38 11Q-59-32-25-56Q14-81 38-42Q50-22 38 7L33-14Q5-18-13-43Q-15-26-34-13Z')
        + path(light, 'M-45-16Q-43-39-20-51L-35-35Q-31-39-21-42L-45-16M-9-56Q14-65 32-38Q19-52 8-47Q21-38 29-29Q7-34-9-56');
      default: return curls + path(dark, 'M-39-7L-28-32Q6-25 20-34L35-9L42-42L5-59L-38-46Z')
        + stroke(light, 4, 'M-45-29Q-40-40-35-36Q-36-50-25-48Q-22-58-14-54Q-5-63 3-56M11-55Q20-58 25-51');
    }
  }

  function head(i) {
    const [skin, shade, dark, light] = cast[i];
    const glasses = i === 0 || i === 3;
    const round = i === 1 || i === 3;
    const pupils = i === 0 ? 2 : i === 4 ? -2 : 0;
    const eye = side => [
      stroke(dark, round ? 3 : 4, i === 2 ? 'M7-10Q19-16 28-11' : 'M9-9Q17-15 27-10'),
      `<g class="asch-eye">${path('#fff2dc','M8 1Q16-5 26 0Q18 7 8 1')}${oval(ink, 17 + pupils * side, .8, 3.9, 4.8)}${oval('white', 16 + pupils * side, -.8, 1)}
      ${stroke(ink, round ? 2.2 : 1.3, round ? 'M8 1Q16-6 24-1L28-3' : 'M8 1Q16-5 25 0')}</g>`,
      glasses ? `<g fill="#ffffff0b" stroke="${i ? '#e5a558' : ink}" stroke-width="3">${i ? oval('#ffffff0a',18,1,14) : rect('#ffffff0a', 4,-8,29,21,6)}${stroke(ink,2,'M0 0H4M33-3L39-5')}</g>` : '',
      oval(i === 4 ? '#b25a40' : '#c74b4438', 22, 14, 9, 5)
    ].join('');
    return [
      i === 1 ? many(13, k => oval(dark, 45 * Math.cos(k * .5), -2 + 43 * Math.sin(k * .5), 18 + (k % 4))) : '',
      i === 3 ? path(dark, 'M-44-21Q-47 49-58 54Q-3 79 56 54Q47 45 45-13Z') + oval(dark, 17, -51, 27, 23) : '',
      oval(shade, -36, 6, 9, 12), oval(shade, 36, 6, 9, 12),
      path(skin, round ? 'M-36-22Q-35-49 0-48Q36-49 36-22L34 14Q32 35 8 46Q0 49-9 45Q-32 33-34 13Z'
        : 'M-36-22Q-36-50 0-48Q34-48 36-25L34 24L14 45Q1 51-12 46L-33 25Z'),
      path(shade, 'M-36-24L-34 20L-25 32Q-31 15-29-1L-23-24Q-8-16 16-30L19-37Z'),
      path(rim, 'M33-12L35 6L37-8M37 0Q48-6 43 9Q43 0 37 0'),
      hair(i, dark, light),
      eye(1), group('scale(-1 1)', eye(-1)),
      path(shade, 'M-2 3L-8 16L1 18L6 15L-1 14Z'),
      stroke(round ? '#702632' : '#50202b', round ? 3 : 2.2, [
        'M-9 27Q2 30 12 24', 'M-9 26Q0 30 11 25', 'M-10 27Q1 25 9 27', 'M-10 25Q1 31 9 26', 'M-9 26Q-3 28 11 25'
      ][i]),
      oval(ink, 0, 27, 9, 5.5).replace('<ellipse', '<ellipse class="asch-saying"'),
      i === 4 ? path(ink, 'M-34 11Q-23 35-14 34Q-10 31 0 33Q12 30 16 34Q24 33 34 11L33 28L13 48Q1 55-14 49L-33 27Z') : '',
      round ? oval(rim,-39,18,4) + oval(rim,39,18,4) : ''
    ].join('');
  }

  function student(i) {
    const [skin, shade, , , coat, fold, x, y, angle] = cast[i];
    const collar = i === 1 || i === 3;
    return group(`translate(${x} ${y})`, [
      path('#342432', 'M-85 142V95Q-81 73-68 82H67Q85 73 86 99V144Z'),
      path(coat, 'M-91 155L-74 90Q-72 76-58 70L-18 54H18L58 70Q73 74 76 95L91 155Z'),
      path(fold, 'M-81 112L-72 82L-47 73L-56 88L-47 116L-35 123L-5 153H-87M61 89L38 149H83Z'),
      stroke('#fff4d748', 2, 'M29 61L60 72Q70 75 76 96'),
      path(skin, 'M-16 25H16V57L24 66L0 91L-23 65L-16 55Z'),
      path(shade, 'M-16 30H16L15 48L-13 61L-17 59Z'),
      collar ? path(paper, 'M-20 52L0 80Q-27 86-37 62ZM20 52L0 80Q27 86 37 62Z')
        + many(3, k => oval(rim, 0, 88 + k * 14, 2.5))
        : [
          path('#dfceb8', 'M-23 58L0 130L24 58L0 72Z'),
          path(i === 2 ? '#214d54' : '#993943', 'M-12 71H12L5 85L12 132L0 142L-12 130L-4 85Z'),
          path(paper, 'M-18 51L0 70L-15 86L-26 57ZM18 51L0 70L15 86L26 57Z'),
          path(fold, 'M-26 57L0 131L26 57L46 76L32 78L42 90L0 149L-42 90L-31 78L-46 76Z'),
          stroke('#ffffff40', 1.5, 'M-26 57L0 131L26 57')
        ].join(''),
      group(`rotate(${angle} 0 40)`, `<g class="asch-head">${head(i)}</g>`)
    ].join(''));
  }

  function hands(i) {
    const [skin, shade, , , coat, fold, x, y] = cast[i];
    const w = y + 119;
    return group(`translate(${x} ${w}) scale(${i % 2 ? -1 : 1} 1)`, [
      oval('#30182b78', -3, 17, 104, 13),
      path(paper, 'M-56-4L43-8L55 22L-65 25Z'),
      stroke('#87655e73', 1.2, 'M-38 10L12 9M-38 15L3 14M-38 20L9 19'),
      path(fold, 'M-68-14H67V2H-68'),
      path(fold, 'M-85-2Q-88 20-68 18H-22L-20 0L-64-12ZM88-2Q89 21 72 18L37 16V0L73-12Z'),
      path(coat, 'M-74-29Q-96 3-83 10L-27 12L-21-5L-58-10L-59-24M74-29Q97-1 84 9L41 11V-8L60-10L60-24'),
      path('#e0d2bb', 'M-32-6L-19-5L-22 15L-34 15ZM42-8H34L35 13L44 14Z'),
      path(skin, 'M-21-4Q-6-13 13 6Q15 10 6 6Q16 12 10 14Q10 19-7 14L-23 13ZM34-8Q18-14 6 5Q3 10 13 7Q6 17 16 14H35Z'),
      stroke(shade, 1.6, 'M-9 5L7 12M-11 9L5 15M30 1L19 12M25 0L14 10'),
      i % 2 ? '' : stroke(ink, 4.8, 'M8 15L28-29') + stroke(rim, 4, 'M28-29L26-24')
        + path(skin, 'M16-5Q26-10 29 1L23 7L13 2Q6-4 16-5Z')
    ].join(''));
  }

  function illustration() {
    const bubbles = cast.map(([, , , , , , x, y], i) =>
      group(`translate(${x + (i - 2) * 12} ${y - 110})`, `<g class="asch-vote">
        ${oval('#2b1b2799', 0, 5, 44, 34)}
        ${path(paper, 'M-16 26L10 47L7 19Z')}${oval(paper, 0, 0, 44, 34)}
        <text fill="${ink}" text-anchor="middle" y="16" font-family="Georgia,serif" font-weight="bold" font-size="48"></text></g>`)
    ).join('');
    return `<div class="asch-room" aria-hidden="true"><svg viewBox="0 0 1120 352" stroke-linecap="round" stroke-linejoin="round">
      ${room()}${many(5, student)}
      ${path('url(#asch-desk)', 'M0 331 Q560 195 1120 331V352H0Z')}
      ${stroke('#eca871', 3, 'M0 331Q560 195 1120 331')}
      ${many(14, i => stroke('#f3b0632b', 1.2, `M0 ${335 + 7 * i}Q560 ${204 + 11 * i} 1120 ${335 + 7 * i}`))}
      ${many(5, hands)}${bubbles}
    </svg></div>`;
  }

  const css = `
    .lab-asch .asch-stage{scroll-margin-top:60px;border:1px solid var(--line);border-radius:24px;overflow:hidden;container-type:inline-size;background:#2c1b24;box-shadow:0 24px 55px #080b1740}
    .lab-asch .asch-room{overflow:hidden;display:grid;justify-items:center}
    .lab-asch .asch-room svg{width:100%;display:block}
    .lab-asch .asch-vote,.lab-asch .asch-saying{opacity:0}
    .lab-asch .asch-vote.asch-show,.lab-asch .asch-talk .asch-saying{opacity:1}
    .lab-asch .asch-head{transform-origin:0 40px}
    .lab-asch .asch-eye{transform-origin:0 1px}
    .lab-asch .asch-desktop{display:grid;align-items:center;grid-template-columns:1fr 1.18fr;gap:4%;padding:10px 5% 30px;
      background:radial-gradient(ellipse at 75% 0%,#89463250,transparent 60%),repeating-linear-gradient(1deg,#925c4310 0 1px,transparent 2px 7px),linear-gradient(#301e23,#201926)}
    .lab-asch .asch-top{display:flex;gap:9px;align-items:center;font-weight:650;letter-spacing:.09em;text-transform:uppercase;font-size:12px;color:#ffcb89}
    .lab-asch .asch-ticks{display:flex;gap:4px;align-items:center}
    .lab-asch .asch-ticks i{height:6px;width:6px;border-radius:4px;background:#806363}
    .lab-asch .asch-ticks .asch-done{background:#cca371}
    .lab-asch .asch-ticks .asch-now{width:15px;background:#ffe1a8}
    .lab-asch .asch-text h2{font:400 clamp(24px,3.1cqw,35px)/1.14 var(--serif);color:var(--ink);margin:12px 0 9px;letter-spacing:-.02em;text-wrap:balance}
    .lab-asch .asch-text p{font-size:clamp(14px,1.65cqw,16px);line-height:1.48;color:#e0ced0;text-wrap:pretty;max-width:47ch}
    .lab-asch .asch-sample{--height:clamp(110px,18svh,167px);display:grid;grid-template-columns:1.32fr repeat(3,1fr);padding:10px 12px 12px;position:relative;gap:5px;
      background:linear-gradient(145deg,#fff6d9,#edd9b4);color:#352536;border-radius:8px;
      box-shadow:0 2px #ae896a,1px 4px #edd2a8,0 6px #a57e5b,0 15px 21px #11091677,inset 0 0 21px #b9672312}
    .lab-asch .asch-sample .asch-option{display:grid;grid-template-rows:var(--height) auto;place-items:center;text-align:center;gap:9px;min-width:0;background:none;
      font:700 14px/1 system-ui,sans-serif;letter-spacing:.04em;padding:3px 0;border-radius:6px;color:#352536;border:0;margin:0;box-shadow:none;appearance:none;touch-action:manipulation}
    .lab-asch .asch-sample .asch-model{border-right:1px dashed #91552c70;border-radius:0;font:italic 18px/1.1 var(--serif);letter-spacing:0}
    .lab-asch .asch-option i{display:block;width:clamp(4px,.7cqw,7px);background:#291d27;align-self:end}
    .lab-asch .asch-option span{height:38px;display:grid;place-items:center}
    .lab-asch .asch-option:not(.asch-model) span{width:clamp(44px,6cqw,66px);border-radius:25px;background:#29324a;color:#fff5e0;box-shadow:0 3px #171d30;font:bold 20px/1 var(--serif)}
    .lab-asch .asch-option[aria-disabled=true]{cursor:default}
    .lab-asch .asch-sample .asch-option.asch-marked span{background:#a3462f;box-shadow:0 3px #6b2d26}
    .lab-asch .asch-option.asch-marked{background:#ba653017}
    .lab-asch .asch-sample .asch-option:focus-visible{outline:3px solid #20576e;outline-offset:-2px}
    .lab-asch .asch-sample .asch-option.asch-key span{background:#196457;color:#fff;box-shadow:0 3px #133e3d}
    .lab-asch .asch-sample .asch-key{background:#1e826d22}
    .lab-asch .asch-guide{position:absolute;pointer-events:none;border-top:2px dashed #237269;left:5%;right:5%;bottom:calc(61px + var(--h)*var(--height))}
    .lab-asch .asch-readout{scroll-margin-top:63px;padding:clamp(16px,3cqw,30px);background:#171f33;border-top:1px solid var(--line)}
    .lab-asch .asch-review{display:flex;flex-wrap:wrap;align-items:center;gap:9px 15px}
    .lab-asch .asch-review b{font-size:14px;color:var(--muted)}
    .lab-asch .asch-review div{display:flex;flex:auto;max-width:430px;gap:3px}
    .lab-asch .asch-review button{flex:1;min-height:44px;background:none;border-radius:8px;border:1px solid var(--line);font-weight:650;padding:0;color:var(--ink);min-width:25px}
    .lab-asch .asch-review [aria-pressed=true]{background:var(--gold);color:#202137}
    .lab-asch .asch-columns{display:grid;grid-template-columns:1fr 1fr;gap:4%;margin:25px 0 20px}
    .lab-asch .asch-results h3{font:normal clamp(23px,2.75cqw,32px)/1.1 var(--serif);color:var(--ink);margin-bottom:10px}
    .lab-asch .asch-results p+p{margin-top:9px}
    .lab-asch .asch-results p{line-height:1.5;color:var(--muted);font-size:15px}
    .lab-asch .asch-results p strong{font-weight:650;color:var(--ink)}
    .lab-asch .asch-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 0;border-bottom:1px solid var(--line);font-size:15px}
    .lab-asch .asch-row strong{color:var(--gold)}
    .lab-asch .asch-actions{display:flex;gap:10px;flex-wrap:wrap}
    @media (hover:hover){
      .lab-asch .asch-sample button.asch-option:not([aria-disabled=true]):hover{background:#9b472124}
      .lab-asch .asch-sample button.asch-option:not([aria-disabled=true]):hover span{background:#9b4721;box-shadow:0 3px #733129}
      .lab-asch .asch-review button:hover{border-color:var(--gold)}
    }
    @media(prefers-reduced-motion:no-preference) {
      .lab-asch .asch-eye{animation:asch-blink 5.6s infinite;animation-delay:var(--blink)}
      .lab-asch .asch-talk{animation:asch-nod .32s ease}
      .lab-asch .asch-vote.asch-show{animation:asch-speak .29s ease-out}
      .lab-asch button.asch-option:not([aria-disabled=true]):active span{transform:translateY(2px)}
      @keyframes asch-nod{50%{transform:translateY(5px) rotate(3deg)}}
      @keyframes asch-speak{0%{transform:scale(.3) translateY(15px);opacity:0}70%{transform:scale(1.1)}}
      @keyframes asch-blink{0%,45%,49%,100%{transform:scaleY(1)}47%{transform:scaleY(.08)}}
    }
    @container (max-width:680px) {
      .lab-asch .asch-room svg{width:112%}
      .lab-asch .asch-desktop{display:flex;flex-direction:column;gap:16px;padding:8px 5% 25px}
      .lab-asch .asch-text,.lab-asch .asch-sample{width:100%}
      .lab-asch .asch-text h2{font-size:clamp(22px,5.8cqw,28px);margin:8px 0}
      .lab-asch .asch-text p{font-size:14px;max-width:none}
      .lab-asch .asch-sample{padding:9px 6px 12px;gap:3px;--height:clamp(100px,18svh,155px)}
      .lab-asch .asch-option i{width:5px}
      .lab-asch .asch-sample .asch-model{font-size:16px}
      .lab-asch .asch-columns{grid-template-columns:1fr;gap:22px}
      .lab-asch .asch-actions .lab-btn{flex:auto}
    }
    @media(min-height:521px) and (max-height:695px) and (orientation:landscape) {
      .lab-asch .asch-stage:not(.asch-results){max-width:clamp(698px,calc((100svh - 349px) * 3.15),1160px);margin:auto}
      .lab-asch .asch-sample{--height:103px}
    }
    @media(max-height:520px) and (orientation:landscape) {
      .lab-asch .asch-stage:not(.asch-results){display:grid;grid-template-columns:1fr 1fr;align-items:center;background:#271b26}
      .lab-asch .asch-stage:not(.asch-results) .asch-desktop{display:contents}
      .lab-asch .asch-stage:not(.asch-results) .asch-text{grid-area:2/1;padding:8px 12px}
      .lab-asch .asch-text h2{font-size:20px;margin:6px 0}
      .lab-asch .asch-text p{font-size:13px;line-height:1.32}
      .lab-asch .asch-stage:not(.asch-results) .asch-sample{grid-area:1/2/3/3;width:91%;margin:auto;--height:clamp(95px,32svh,136px)}
      .lab-asch .asch-room svg{width:112%}
    }`;

  window.PsicoLab.register('asch', function (ctx) {
    const { root, signal, reduced } = ctx;
    let rounds, index, phase, close;
    let timer;
    ctx.styles(css);
    root.innerHTML = `<div class="asch-stage">${illustration()}
      <div class="asch-desktop">
        <div class="asch-text" aria-live="polite" aria-atomic="true"></div>
        <div class="asch-sample" role="group" aria-label="Modelo e três linhas"></div>
      </div>
    </div>`;
    const find = selector => root.querySelector(selector);
    const all = selector => Array.from(root.querySelectorAll(selector));
    const stage = find('.asch-stage');
    const prompt = find('.asch-text');
    const sample = find('.asch-sample');
    const faces = all('.asch-head');
    const bubbles = all('.asch-vote');
    faces.forEach((face, i) => face.style.setProperty('--blink', `${-i * .89}s`));

    function delay(fn, ms) {
      clearTimeout(timer);
      timer = setTimeout(() => { if (!signal.aborted) fn(); }, ms);
    }

    function sampleCard(r, review) {
      sample.setAttribute('aria-label', `Modelo de ${r.model} unidades. Qual linha tem a mesma altura?`);
      const tag = review ? 'div' : 'button';
      sample.innerHTML = `<div class="asch-model asch-option"><i style="height:${r.model}%"></i><span>Modelo</span></div>`
        + letters.map((letter, i) =>
          `<${tag} class="asch-option${review && i === r.key ? ' asch-key' : ''}" ${review ? '' : `type="button" data-answer="${i}" aria-label="Linha ${letter}, ${r.bars[i]} unidades"`}>
            <i style="height:${r.bars[i]}%"></i><span>${letter}</span></${tag}>`
        ).join('')
        + (review ? `<div class="asch-guide" style="--h:${r.model / 100}"></div>` : '');
    }

    function status(title, body) {
      prompt.innerHTML = `<div class="asch-top">Rodada ${index + 1} de ${rounds.length}
        <div class="asch-ticks" aria-hidden="true">${many(rounds.length, i =>
          `<i class="${i < index ? 'asch-done' : i === index ? 'asch-now' : ''}"></i>`)}</div></div>
        <h2>${title}</h2><p>${body}</p>`;
    }

    function voteText(r) {
      return r.type === 'split'
        ? `Quatro votos em ${letters[r.majority]} e um em ${letters[r.key]}.`
        : `Os cinco votaram em ${letters[r.majority]}.`;
    }

    function startRound() {
      const focused = find('[data-answer]:focus');
      phase = 'private';
      bubbles.forEach(b => b.classList.remove('asch-show'));
      status('Qual linha tem a mesma altura que o modelo?',
        'Escolha em segredo. Depois, veja os votos do grupo simulado e responda de novo.');
      sampleCard(rounds[index], false);
      if (focused) find('[data-answer]').focus({preventScroll:true});
    }

    function vote(i) {
      const bubble = bubbles[i];
      bubble.querySelector('text').textContent = letters[rounds[index].votes[i]];
      bubble.classList.add('asch-show');
    }

    function reveal(i = 0) {
      const r = rounds[index];
      if (!reduced && i) faces[i - 1].classList.remove('asch-talk');
      if (!reduced && i < faces.length) {
        faces[i].classList.add('asch-talk');
        vote(i);
        delay(() => reveal(i + 1), 275);
        return;
      }
      if (reduced) faces.forEach((_, k) => vote(k));
      phase = 'final';
      all('[data-answer]').forEach(b => b.removeAttribute('aria-disabled'));
      status('Qual é sua resposta final?', `${voteText(r)} Você marcou ${letters[r.before]}. Mantenha sua escolha ou troque de letra.`);
    }

    function choose(i) {
      if (phase !== 'private' && phase !== 'final') return;
      const r = rounds[index];
      all('[data-answer]').forEach((b, j) => {
        b.setAttribute('aria-disabled', 'true');
        b.classList.toggle('asch-marked', i === j);
      });
      if (phase === 'private') {
        r.before = i;
        phase = 'voting';
        status('O grupo vai responder', `Sua escolha foi ${letters[i]}. Aguarde os cinco votos simulados para dar sua resposta final.`);
        delay(reveal, reduced ? 300 : 180);
      } else {
        r.after = i;
        phase = 'locked';
        status(i === r.before ? `Você manteve a letra ${letters[i]}` : `Você mudou de ${letters[r.before]} para ${letters[i]}`,
          index + 1 === rounds.length ? 'Vamos comparar suas escolhas.' : 'A próxima rodada começa com uma nova escolha em segredo.');
        delay(() => { if (++index < rounds.length) startRound(); else results(); }, reduced ? 380 : 690);
      }
    }

    function review(which) {
      index = which;
      const r = rounds[index];
      all('[data-review]').forEach((b, i) => b.setAttribute('aria-pressed', String(index === i)));
      faces.forEach((_, i) => vote(i));
      status(`A linha ${letters[r.key]} coincide com o modelo`,
        `${voteText(r)} Você escolheu ${letters[r.before]} em segredo e ${letters[r.after]} depois dos votos.`);
      sampleCard(r, true);
    }

    function results() {
      phase = 'review';
      const count = fn => rounds.filter(fn).length;
      const before = count(r => r.before === r.key);
      const after = count(r => r.after === r.key);
      const changes = count(r => r.before !== r.after);
      const switched = r => r.before !== r.majority && r.after === r.majority;
      const rows = [
        ['same', 'Voto unânime'],
        ['split', 'Uma pessoa discordou']
      ].map(([type, label]) => ({
        label, n: count(r => r.type === type && switched(r)),
        total: count(r => r.type === type && r.before !== r.majority)
      }));
      const [same, split] = rows;
      const first = rounds.findIndex(r => r.before !== r.after);
      stage.classList.add('asch-results');
      stage.insertAdjacentHTML('beforeend', `
        <section class="asch-readout">
          <div class="asch-review"><b>Rever rodada</b>
            <div>${many(rounds.length, i => `<button type="button" data-review="${i}" aria-label="Rever rodada ${i + 1}">${i + 1}</button>`)}</div>
          </div>
          <div class="asch-columns">
            <div>
              <h3 tabindex="-1">${changes === 0 ? 'Você manteve todas as respostas' : changes === 1 ? 'Você mudou uma resposta' : `Você mudou ${changes} respostas`}</h3>
              <p>Em oito rodadas, você acertou <strong>${before} em segredo</strong> e <strong>${after} depois dos votos</strong>.</p>
              <p>Aqui, você já tinha uma resposta ao ver os votos simulados. Como seria discordar em voz alta diante de pessoas reais? Esta atividade não avalia sua personalidade.</p>
            </div>
            <div>
              <h3>Quando a maioria errou</h3>
              <p>Em quantas rodadas você passou a seguir a maioria? Só entram na conta as vezes em que você discordou de início.</p>
              ${rows.map(row => `<div class="asch-row"><span>${row.label}</span><strong>${row.total ? row.n + ' de ' + row.total : 'Sem divergência'}</strong></div>`).join('')}
            </div>
          </div>
          <div class="asch-actions">
            <button type="button" class="lab-btn" data-again="repeat">Jogar de novo</button>
            <button type="button" class="lab-btn secondary" data-again="toggle">${close ? 'Linhas mais distintas' : 'Linhas mais parecidas'}</button>
            <button type="button" class="lab-btn secondary" data-study>Entender o estudo</button>
          </div>
        </section>`);
      review(first < 0 ? rounds.findIndex(r => r.type === 'same') : first);
      ctx.finish({
        summary: `${before} de 8 em segredo · ${after} de 8 após os votos`,
        data: { before, after, changes, same: same.n, sameTotal: same.total, split: split.n, splitTotal: split.total, mode: close ? 'próximas' : 'distintas' }
      });
      find('.asch-readout h3').focus({preventScroll:true});
      find('.asch-readout').scrollIntoView({block:'start',behavior:reduced ? 'instant' : 'smooth'});
    }

    function start(harder) {
      close = harder;
      rounds = session(close);
      index = 0;
      stage.classList.remove('asch-results');
      find('.asch-readout')?.remove();
      startRound();
    }

    root.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-answer')) choose(Number(button.dataset.answer));
      if (phase !== 'review') return;
      if (button.hasAttribute('data-review')) {
        review(Number(button.dataset.review));
        stage.scrollIntoView({block:'start',behavior:reduced ? 'instant' : 'smooth'});
      } else if (button.hasAttribute('data-again')) {
        start(button.dataset.again === 'repeat' ? close : !close);
        find('[data-answer]').focus({preventScroll:true});
        stage.scrollIntoView({block:'nearest',behavior:reduced ? 'instant' : 'smooth'});
      } else if (button.hasAttribute('data-study')) ctx.sources();
    }, { signal });
    (root.closest('.lab-run') || root).addEventListener('keydown', e => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      if (phase !== 'private' && phase !== 'final') return;
      const i = letters.indexOf(e.key.toUpperCase());
      if (i >= 0) {
        e.preventDefault();
        choose(i);
      }
    }, { signal });
    start(false);
    const clean = () => clearTimeout(timer);
    signal.addEventListener('abort', clean, {once:true});
    return clean;
  });
})();
