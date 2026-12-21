(function () {
  'use strict';

  window.PsicoLab.register('piaget', function (ctx) {
    const { root, signal, reduced } = ctx;
    ctx.styles(`
    .lab-piaget .pg-frame {
      display:grid; grid-template-columns:minmax(0,1.87fr) minmax(314px,1fr);
      align-items:stretch; overflow:hidden; background:#131e31;
      border:1px solid #c9e3ff26; border-radius:24px;
      box-shadow:0 15px 54px #03081555;
    }
    .lab-piaget .pg-scene {
      display:grid; place-content:center stretch; min-width:0; position:relative;
      background:#0a1323; isolation:isolate;
    }
    .lab-piaget canvas {
      display:block; width:100%; aspect-ratio:680/460; height:auto; touch-action:pan-y;
    }
    .lab-piaget .pg-handle {
      position:absolute; touch-action:none; cursor:ns-resize; -webkit-tap-highlight-color:transparent;
      transform:translate(-50%,-50%); min-height:44px; min-width:44px;
    }
    .lab-piaget .pg-handle.pg-horizontal { cursor:ew-resize }
    .lab-piaget .pg-info {
      padding:clamp(20px,2.4vw,34px); display:flex; flex-direction:column; justify-content:center;
      background:radial-gradient(ellipse at top left,#243b5144,transparent 80%);
      gap:18px; min-width:0
    }
    .lab-piaget .pg-status {
      display:flex; align-items:center; gap:9px; font-size:11px; font-weight:700;
      letter-spacing:.14em; color:var(--gold); text-transform:uppercase;
    }
    .lab-piaget .pg-track {display:flex; gap:5px; margin-left:auto}
    .lab-piaget .pg-track i {display:block; width:23px; height:3px; border-radius:4px; background:#f4c57e3b}
    .lab-piaget .pg-track i.pg-active {background:var(--gold)}
    .lab-piaget .pg-info h2 {
      color:var(--ink); font:normal clamp(28px,2.95vw,38px)/1.08 var(--serif);
      letter-spacing:-.025em; outline:none; text-wrap:balance;
    }
    .lab-piaget .pg-info p {
      margin-top:11px; color:#c6d3e3; font-size:15px; line-height:1.52; text-wrap:pretty;
    }
    .lab-piaget .pg-info strong {color:#ffdc9e; font-weight:600}
    .lab-piaget .pg-select {display:grid; gap:11px}
    .lab-piaget .pg-field {display:grid; gap:1px; cursor:pointer}
    .lab-piaget .pg-label {display:flex; align-items:center; font-size:14px; font-weight:550; color:var(--ink); justify-content:space-between; gap:6px}
    .lab-piaget .pg-label output {font-variant-numeric:tabular-nums; color:#ffda99; font-size:14px}
    .lab-piaget .pg-field input[type=range] {
      width:100%; margin:0; padding:0; height:34px; cursor:ew-resize; border:0;
      appearance:none; -webkit-appearance:none; background:transparent; touch-action:pan-y;
    }
    .lab-piaget .pg-field input[type=range]::-webkit-slider-runnable-track {
      height:5px; border-radius:8px; background:linear-gradient(90deg,#faaf68,#ffe199 var(--pct),#465269 var(--pct));
    }
    .lab-piaget .pg-field input[type=range]::-moz-range-track {
      height:5px; border-radius:8px; background:linear-gradient(90deg,#faaf68,#ffe199 var(--pct),#465269 var(--pct));
    }
    .lab-piaget .pg-field input[type=range]::-webkit-slider-thumb {
      appearance:none; width:22px; height:22px; border-radius:50%; background:#ffe0a6;
      border:3px solid #403731; box-shadow:0 0 0 1px #ffda99; margin-top:-8.5px
    }
    .lab-piaget .pg-field input[type=range]::-moz-range-thumb {
      width:17px; height:17px; border-radius:50%; background:#ffe0a6;
      border:3px solid #403731; box-shadow:0 0 0 1px #ffda99
    }
    .lab-piaget .pg-choices {display:grid; gap:10px}
    .lab-piaget .pg-info .lab-btn {width:100%; display:flex; gap:10px; align-items:center; justify-content:center; line-height:1.25; font-size:14px; min-height:46px}
    .lab-piaget .pg-info .lab-btn.secondary {background:#20324b75}
    .lab-piaget .pg-info .lab-btn.secondary:hover {background:#2e465e}
    .lab-piaget .pg-info .pg-note {font-size:14px; color:#b9c9df; border-left:2px solid #ffcd7a88; padding-left:12px; margin-top:14px}
    .lab-piaget .pg-info .pg-line {display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:14px; line-height:1.3; padding:9px 0; border-bottom:1px solid #ffffff24}
    .lab-piaget .pg-info .pg-stats {font-variant-numeric:tabular-nums}
    .lab-piaget .pg-info .pg-line b {font-weight:550; color:#9feeea}
    .lab-piaget .pg-info :focus-visible {outline:3px solid #95f5ff; outline-offset:4px; border-radius:6px}
    @media(max-width:830px) and (orientation:portrait), (max-width:660px) {
      .lab-piaget .pg-frame {grid-template-columns:1fr; border-radius:18px}
      .lab-piaget .pg-info {padding:17px 20px; gap:12px}
      .lab-piaget .pg-info h2 {font-size:27px}
      .lab-piaget .pg-info p {font-size:14px; margin-top:6px; line-height:1.4}
      .lab-piaget .pg-select {gap:5px}
      .lab-piaget .pg-info .pg-choices {gap:6px}
      .lab-piaget .pg-status {font-size:10px}
      .lab-piaget .pg-info .pg-note {margin-top:8px}
    }
    @media (max-width:500px) and (max-height:730px) {
      .lab-piaget .pg-info {padding:13px 16px; gap:10px}
      .lab-piaget .pg-info h2 {font-size:24px}
      .lab-piaget .pg-info p {font-size:13.5px}
      .lab-piaget .pg-field input[type=range] {height:31px}
    }
    @media (min-width:661px) and (max-height:530px) and (orientation:landscape) {
      .lab-piaget .pg-info {padding:12px 16px; gap:8px}
      .lab-piaget .pg-info h2 {font-size:23px}
      .lab-piaget .pg-info p {font-size:13px; line-height:1.4; margin-top:5px}
      .lab-piaget .pg-frame {grid-template-columns:1.4fr minmax(284px,1fr)}
      .lab-piaget .pg-select {gap:2px}
      .lab-piaget .pg-info .lab-btn {min-height:42px}
      .lab-piaget .pg-field input[type=range] {height:28px}
    }
    `);
    root.innerHTML = `
      <div class="pg-frame">
        <div class="pg-scene">
          <canvas width="1360" height="920" role="img"></canvas>
          <div class="pg-handle" aria-hidden="true" hidden></div>
          <div class="pg-handle pg-horizontal" aria-hidden="true" hidden></div>
        </div>
        <section class="pg-info" aria-label="Bancada de líquidos"></section>
      </div>`;
    const find = s => root.querySelector(s);
    const canvas = find('canvas');
    const panel = find('.pg-info');
    const handle = find('.pg-handle');
    const horizontal = find('.pg-horizontal');
    const W = 680, H = 460, floor = 366;
    const A = 112, B = 329, C = 556;
    const pi = Math.PI, tau = 2 * pi;
    const clamp = (x, low, high) => Math.max(low, Math.min(high, x));
    const ease = x => x * x * (3 - 2 * x);
    const fixed = x => x.toFixed(1).replace('.', ',');
    const times = (n, fn) => { for (let i = 0; i < n; i++) fn(i); };
    const mix = (a, b, t) => a + (b - a) * t;
    const back = document.createElement('canvas');
    back.width = canvas.width;
    back.height = canvas.height;
    let g = back.getContext('2d');
    g.scale(2, 2);
    const gradient = (grad, colors) => {
      colors.forEach((pair, index) => {
        if (typeof pair === 'string') grad.addColorStop(index / (colors.length - 1), pair);
        else grad.addColorStop(pair[0], pair[1]);
      });
      return grad;
    };
    const linear = (x, y, xx, yy, ...colors) => gradient(g.createLinearGradient(x, y, xx, yy), colors);
    const rect = (x, y, w, h, color) => {
      g.fillStyle = color;
      g.fillRect(x, y, w, h);
    };
    const line = (d, color, width = 1) => {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.stroke(new Path2D(d));
    };
    const shape = (d, color) => {
      g.fillStyle = color;
      g.fill(new Path2D(d));
    };
    function ellipse(x, y, rx, ry, fill, edge, width = 1) {
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, 0, tau);
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (edge) { g.lineWidth = width; g.strokeStyle = edge; g.stroke(); }
    }
    function halo(x, y, w, h, color) {
      g.save();
      g.translate(x, y);
      g.scale(w, h);
      const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      grad.addColorStop(0, color);
      grad.addColorStop(1, color.slice(0, 7) + '00');
      rect(-1, -1, 2, 2, grad);
      g.restore();
    }
    function sparkle(x, y, r, color) {
      g.save();
      g.translate(x, y);
      g.scale(r, r);
      shape('M0 -1 Q0 0 .76 0 Q0 0 0 1 Q0 0 -.76 0 Q0 0 0 -1', color);
      g.restore();
    }

    // Paint the moonlit conservatory once. The water and all glassware are separate layers.
    function observatory() {
      let seed = 1941;
      const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      rect(0, 0, W, H, linear(0, 0, 0, 353, '#0d1730', '#1b3850', '#377087', '#f6b176'));
      halo(215, 255, 420, 210, '#72d9cf65');
      times(115, () => {
        const x = random() * W, y = random() * 232, r = random() * 1.2;
        ellipse(x, y, r, r, '#ffffdba1');
      });
      [[60, 109], [251, 105], [420, 139], [361, 63], [445, 86], [301, 169], [563, 47], [638, 138]].forEach(([x, y]) => {
        halo(x, y, 13, 13, '#ffe2a53b');
        sparkle(x, y, 3 + random() * 4, '#ffefbc');
      });
      halo(127, 96, 99, 99, '#ffe5aa59');
      halo(127, 96, 43, 43, '#f5ca7b57');
      shape('M134 71 A26 26 0 1 0 153 104 A23 23 0 0 1 134 71', '#ffe3aa');
      // Distant wisps and two receding ridgelines.
      times(22, () => {
        const y = 120 + random() * 122;
        halo(random() * W, y, 40 + random() * 140, random() * 10, '#ffd79b1f');
      });
      times(3, j => {
        let ridge = 'M-5 356';
        for (let x = -5; x < W + 8; x += 4) {
          const y = 210 + 29 * j + 14 * Math.cos(x / 23 + 1.2 * j) - 23 * Math.sin(x / 78 + j * 2.1) + random() * 5;
          ridge += ' L' + x + ' ' + y;
        }
        shape(ridge + ' V356Z', ['#35576b', '#213f53', '#102941'][j]);
      });
      rect(0, 266, W, 90, linear(0, 266, 0, 353, '#2b5269', '#11233c'));
      times(120, () => {
        const x = random() * W, y = 267 + random() * 53;
        rect(x, y, 4 + random() * 73, .65, '#b0e4e526');
      });
      halo(127, 286, 79, 38, '#ffb86e38');
      times(44, () => rect(127 + (random() - .5) * 92, 267 + 44 * random(), 4 + 19 * random(), .8, '#ffdc9266'));
      const frame = 'M12 339V135 A108 108 0 0 1 228 135V339 M228 135A112 112 0 0 1 452 135V339 M452 135A108 108 0 0 1 668 135V339';
      line(frame, '#0918249f', 10);
      line(frame, '#c59b6440', 1.4);
      line('M18 331V135 A102 102 0 0 1 221 135V331 M235 331V135 A105 105 0 0 1 445 135V331 M459 331V135 A101 101 0 0 1 661 135V331', '#e6b46056', 1.25);
      [228, 452].forEach(x => {
        rect(x - 8, 0, 16, 338, linear(x - 8, 0, x + 8, 0, '#0a1728', '#233245', '#0a1827'));
        times(3, j => rect(x - 11, 122 + j * 4, 22, 1.8, '#c4986260'));
        shape(`M${x} 27l7 14 -7 14 -7 -14Z`, '#c498627a');
      });
      rect(0, 0, W, 338, linear(0, 100, 0, 338, '#08173100', '#06162aba', '#071428db'));
      // The silhouetted foliage is mirrored only in direction, never in detail.
      function fern(x, y, angle, length, color) {
        g.save();
        g.translate(x, y);
        g.rotate(angle);
        const s = length / 150;
        g.scale(s, s);
        line('M0 0 Q-8 -99 24 -150', color, 2.3);
        for (let i = 1; i <= 14; i++) {
          const t = i / 15, dx = 40 * t * t - 16 * t, dy = 48 * t * t - 198 * t;
          g.save();
          g.translate(dx, dy);
          g.rotate(.42 * t);
          g.scale((i % 2 === 0 ? -1 : 1) * (1.15 - .55 * t), 1.15 - .48 * t);
          shape('M0 0 Q4 -22 37 -29 Q31 -11 0 0', color);
          line('M0 0 Q11 -15 33 -26', '#e2f3be24', .7);
          g.restore();
        }
        g.restore();
      }
      [0, W].forEach((x, j) => {
        g.save();
        g.translate(x, 336);
        g.scale(j ? -1 : 1, 1);
        fern(-35, 6, .24, j ? 167 : 128, '#153544');
        fern(-63, 11, .08, j ? 199 : 229, '#0e2a36');
        fern(-11, 21, .48, 117, '#0b1e2a');
        fern(-22, 17, .04, 166, '#091b28');
        g.restore();
      });
      [0, W].forEach(x => halo(x, 116, 109, 293, '#030d1fb3'));
      rect(0, 331, W, 7, linear(0, 331, 0, 338, '#080f1c', '#826143', '#20283a'));
      rect(0, 338, W, H - 338, linear(0, 338, 0, H, '#23354c', '#182739', '#0c1825', '#0b1423'));
      times(110, () => {
        const x = random() * W, y = 338 + random() * 118, w = random() * 320;
        rect(x - w / 2, y, w, .3 + random() * .8, linear(x - w / 2, y, x + w / 2, y, '#d5b08000', '#c0cae112', '#d5b08000'));
      });
      // Fine paper grain, fixed between frames.
      times(26000, () => rect(random() * W, random() * H, .85, .85, random() > .5 ? '#ffffff10' : '#06071517'));
    }
    observatory();
    g = canvas.getContext('2d');
    g.scale(2, 2);
    g.lineJoin = 'round';
    g.lineCap = 'round';

    // Centimetres and millilitres. A, B and C are straight circular cylinders.
    const scale = 20;
    const refD = 6.6;
    const height = (ml, d) => ml / (pi * (d / 2) ** 2);
    const cupHeight = d => clamp(Math.round(height(330, d) * scale), 120, 276);
    const maxMark = d => Math.floor(cupHeight(d) / 2) / 10;
    let trial = 0, phase = 'predict', amount = 220, diameter = 5, mark = 6.4;
    let portion = 100, transferred = 0, results = [], frame, motion, drag;
    const target = () => Math.round(amount * portion / 100);
    const isResult = () => ['reveal', 'summary', 'free'].includes(phase);

    // A tilted cylinder drains when its free surface touches the low rim.
    // Integrate (h - k - (r - x) tan(theta)) over the wet part of the circular base.
    function retained(r, h, tangent, k) {
      const a = tangent ? clamp(1 - (h - k) / (r * tangent), -1, 1) : -1;
      const z = Math.sqrt(1 - a * a);
      return ((h - k - tangent * r) * (Math.acos(a) - a * z)
        + tangent * r * 2 * z * z * z / 3) * r * r / scale ** 3;
    }
    const solve = (max, test) => {
      let lo = 0, hi = max;
      times(21, () => {
        const mid = (lo + hi) / 2;
        if (test(mid)) lo = mid;
        else hi = mid;
      });
      return (lo + hi) / 2;
    };
    function tip(d, ml) {
      return ml <= .001 ? pi / 2 : solve(pi / 2, theta => retained(d * 10, cupHeight(d), Math.tan(theta), 0) > ml);
    }

    // Local coordinates start at the centre of the mouth. The whole glass,
    // including its highlights, rotates about the pouring lip.
    function water(r, h, d, ml, theta, ripple) {
      if (ml < .01) return;
      const t = Math.tan(theta);
      const k = theta ? solve(h, v => retained(r, h, t, v) > ml) : h - height(ml, d) * scale;
      const left = t ? Math.max(-r, r - (h - k) / t) : -r;
      const leftY = k + (r - left) * t;
      const rx = (r - left) / 2;
      const ry = Math.min(rx * .16, (h - k) * .48);
      const mx = left + rx, my = (leftY + k) / 2;
      g.save();
      g.beginPath();
      g.moveTo(left, leftY);
      g.lineTo(r, k);
      g.lineTo(r, h);
      // Trace only the visible, wetted fraction of the bottom.
      for (let i = 0; i <= 28; i++) {
        const x = mix(r, left, i / 28);
        g.lineTo(x, h + .16 * Math.sqrt(Math.max(0, r * r - x * x)));
      }
      g.closePath();
      g.clip();
      rect(-r, 0, 2 * r, h + r, linear(0, k, 0, h, '#68fbed', '#15bac9', '#087da6', '#0b538c', '#17689a'));
      rect(-r, 0, 2 * r, h + r, linear(-r, 0, r, 0, '#013569aa', '#56e7ec66', '#00508729', '#07366026', '#44efee55', '#073360c2'));
      halo(0, h, r * 1.02, 38, '#6dffe9a1');
      times(4, i => {
        const y = h - 10 * i;
        line(`M${-r} ${y}q${r / 2} -14 ${r} 2t${r} -3`, '#bafffa28', 1);
      });
      times(22, i => {
        const bx = Math.sin(i * 4.3) * r * .84, by = h - (h - k) * ((i * .614 + d) % 1);
        const s = 1 + .75 * Math.sin(i * 2);
        ellipse(bx, by, s, s, '#affeeb33', '#b6ffec88', .65);
      });
      g.restore();
      g.save();
      g.translate(mx, my);
      g.transform(1, -t, 0, 1, 0, 0);
      ellipse(0, 0, rx, ry, linear(0, -ry, 0, ry, '#3ac3ce', '#86fcef', '#36d7da'), '#affff5', 1.7);
      ellipse(0, 1, rx * .89, ry * .73, null, '#d3fff778', 1.1);
      halo(-rx * .35, 0, rx * .69, ry * 1.6, '#e3fff695');
      if (ripple) {
        times(3, i => ellipse(0, 0, rx * ripple * (.36 + i * .28), ry * ripple * (.36 + i * .28), null, '#f3ffffd0', 1.5));
      }
      g.restore();
    }

    function glass(x, d, ml, pose, ripple) {
      const r = d * 10, h = cupHeight(d), outside = r + 4, y = h + 8;
      g.save();
      if (pose) {
        g.translate(pose.x, pose.y);
        g.scale(pose.dir, 1);
        g.rotate(pose.theta);
        g.translate(-r, 0);
      } else g.translate(x, floor - h);
      const body = new Path2D(`M${-outside} 0 A${outside} ${outside * .16} 0 0 1 ${outside} 0 V${y} A${outside} ${outside * .16} 0 0 1 ${-outside} ${y} Z`);
      g.fillStyle = linear(-outside, 0, outside, 0, '#92c9dd72', '#b5e8f231', '#75bdd720', '#78cbdf1f', '#13334933', '#abd3e45e');
      g.fill(body);
      ellipse(0, y, outside, outside * .16, '#afd3ed3b', '#ceeffbd4', 1.5);
      ellipse(0, h, r, r * .16, '#5576928a', '#bde3f6ab', 1.8);
      water(r, h, d, ml, pose ? pose.theta : 0, ripple);
      g.save();
      g.clip(body);
      rect(-outside, -20, 2 * outside, y + 40, linear(-outside, 0, outside, 0,
        [0, '#f6ffee92'], [.035, '#aeffff2a'], [.08, '#0016313d'], [.107, '#ffffff48'],
        [.14, '#edffff24'], [.36, '#ffffff00'], [.82, '#ffffff00'], [.9, '#a5fff03b'], [.944, '#000b3534'], [1, '#d6faff5c']));
      rect(-r * .83, 8, r * .058, h * .8, linear(0, 0, 0, h * .82, '#fdfff3a8', '#ffffff49', '#c8f5ff00'));
      rect(-r * .71, 12, 1.35, h * .47, '#ffeacb6b');
      rect(r * .8, h * .19, 1.4, h * .68, '#f0fff88a');
      times(Math.floor(h / scale), i => {
        const yy = h - (i + 1) * scale + 7;
        rect(.37 * r, yy, i % 2 ? 15 : 8, 1.6, '#dbfbfd92');
      });
      g.restore();
      g.lineWidth = 1.7;
      g.strokeStyle = '#def6ffb5';
      g.stroke(body);
      ellipse(0, 0, outside + 1, outside * .16 + .8, '#96d7ff18', '#effffedb', 2.6);
      ellipse(0, 0, r - 1, r * .16 - 1, null, '#d5ecf89c', 1.35);
      line(`M${-r * .81} ${y + 5} Q0 ${y + .26 * r} ${r * .85} ${y + 4}`, '#caedffbc', 1.8);
      sparkle(-r * .88, -r * .09, 6.5, '#fff9d8');
      sparkle(r * .89, h + 10, 4, '#e6fff7');
      g.restore();
    }
    function coaster(x, d, ml) {
      const r = d * 10;
      halo(x, floor + 12, r * 1.56, 28, '#00060bfe');
      if (ml > 0) {
        halo(x, floor + 20, r * 1.55, 54, '#21e2ef73');
        halo(x, floor - 76, r * 1.72, 110, '#1dd4df34');
      }
      ellipse(x, floor + 12, r + 14, (r + 14) * .2, '#18263766', '#b6945f8a', 1.5);
      ellipse(x, floor + 12, r + 20, (r + 20) * .2, null, '#e8c38b4a', 1);
    }
    function label(x, letter, ml) {
      const measured = isResult();
      const y = 425, w = measured ? 90 : 26;
      const tag = new Path2D();
      tag.roundRect(x - w, y - 22, 2 * w, 44, 22);
      g.fillStyle = '#111f30';
      g.fill(tag);
      g.strokeStyle = '#c6a77d9e';
      g.lineWidth = 1.5;
      g.stroke(tag);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe4ad';
      g.font = 'bold 28px Georgia,serif';
      g.fillText(letter, x - (measured ? 59 : 0), y + 2);
      if (measured) {
        g.fillStyle = '#f3faff';
        g.font = 'bold 23px system-ui,sans-serif';
        g.fillText(ml + ' mL', x + 21, y);
      } else {
        line(`M${x - 70} ${y}h35 M${x + 35} ${y}h35`, '#c6a77d80');
        [-1, 1].forEach(s => sparkle(x + s * 77, y, 5.5, '#c6a77de8'));
      }
    }
    function controls() {
      const r = diameter * 10, y = floor - mark * scale, top = floor - cupHeight(diameter);
      if (phase === 'predict' || phase === 'free') {
        ellipse(C, top - 34, 25, 17, '#142234', '#f5c985', 1.7);
        line(`M${C - 12} ${top - 34}h24 m-6 -6 l6 6 -6 6 M${C - 6} ${top - 40}l-6 6 6 6`, '#ffdb99', 2.7);
      }
      if (!['predict', 'judge', 'reveal'].includes(phase)) return;
      g.save();
      g.setLineDash([7, 6]);
      line(`M${C - r - 9} ${y}h${2 * r + 18}`, '#422a13bb', 5.3);
      line(`M${C - r - 9} ${y}h${2 * r + 18}`, '#ffda8a', 3.2);
      g.restore();
      if (phase === 'predict') {
        halo(C, y, 52, 42, '#ffc77550');
        ellipse(C, y, 20, 20, '#ffda94', '#533b28', 2.4);
        line(`M${C - 6} ${y - 4}l6 -6 6 6 M${C - 6} ${y + 4}l6 6 6 -6`, '#3e341e', 3);
      }
    }
    function jet(x, y, xx, yy, rate, tick) {
      const dx = xx - x, dy = yy - y, w = 3 + rate * 8;
      const path = `M${x} ${y} q${dx} ${dy * .13} ${dx} ${dy}`;
      line(path, '#0babc7', w + 3);
      line(path, '#68ebe4', w);
      line(path, '#d5fff9df', w * .35);
      times(8, i => {
        const p = (tick * 4 + i * .31) % 1;
        ellipse(xx + Math.sin(i * 7.12) * 22 * p, yy - 62 * p * (1 - p) * rate, 1 + rate, 1 + 2 * rate, '#9cfff1fc');
      });
    }
    function paint(state) {
      const { lift = 0, backflow = false, stream = 0, tick = 0, pose } = state || {};
      const moved = backflow ? C : B;
      const dest = backflow ? B : C;
      const level = [amount, amount - transferred, transferred];
      const centers = [A, B, C], widths = [refD, refD, diameter];
      g.drawImage(back, 0, 0, W, H);
      g.save();
      // The virtual camera pulls back to keep the raised glass in frame.
      g.translate(W / 2, floor);
      g.scale(1 - .25 * lift, 1 - .25 * lift);
      g.translate(-W / 2, -floor);
      centers.forEach((x, i) => coaster(x, widths[i], pose && moved === x ? 0 : level[i]));
      if ((phase === 'summary' || (phase === 'predict' && !trial)) && !pose) {
        g.setLineDash([6, 5]);
        line(`M${A + 67} ${floor - height(amount, refD) * scale}H${B - 67}`, '#acfdfa9c', 1.7);
        g.setLineDash([]);
      }
      centers.forEach((x, i) => {
        if (pose && moved === x) return;
        glass(x, widths[i], level[i], null, dest === x ? stream : 0);
      });
      if (pose) {
        const d = backflow ? diameter : refD;
        glass(moved, d, backflow ? transferred : amount - transferred, pose);
        if (stream) {
          const stopY = floor - scale * height(backflow ? amount - transferred : transferred, backflow ? refD : diameter);
          jet(pose.x, pose.y, dest, stopY, stream, tick);
        }
      } else controls();
      if (phase === 'free') {
        const y = floor - height(amount, refD) * scale;
        g.setLineDash([7, 6]);
        line(`M${A + 67} ${y}H${C + diameter * 10 + 3}`, '#ffdc92dc', 2.6);
        g.setLineDash([]);
      }
      g.restore();
      centers.forEach((x, i) => label(x, 'ABC'[i], level[i]));
    }

    // Every frame partitions the same original amount between B and C.
    function pour(backflow, next) {
      const start = performance.now();
      const from = backflow ? C : B, to = backflow ? B : C;
      const d = backflow ? diameter : refD, destD = backflow ? refD : diameter;
      const dir = backflow ? -1 : 1;
      const before = backflow ? target() : 0, after = backflow ? 0 : target();
      const duration = 2620;
      motion = true;
      drag = null;
      handle.hidden = horizontal.hidden = true;
      phase = 'pour';
      const done = () => {
        transferred = after;
        motion = false;
        next();
      };
      if (reduced) return done();
      panel.innerHTML = `<div role="status" class="pg-status">${backflow ? 'De C para B' : 'De B para C'}</div>
        <h2>${backflow ? 'A água volta ao copo B.' : 'Acompanhe o nível da água.'}</h2>`;
      function animate(now) {
        if (signal.aborted) return;
        const t = (now - start) / duration;
        if (t >= 1) return done();
        const lift = ease(clamp(Math.min(t, 1 - t) / .26, 0, 1));
        const progress = clamp((t - .26) / .48, 0, 1);
        const stream = progress === 1 ? 0 : Math.sin(pi * progress);
        transferred = mix(before, after, ease(progress));
        const theta = lift * tip(d, backflow ? transferred : amount - transferred);
        const x = mix(from + dir * d * 10, to - dir * 18, lift * lift);
        const y = mix(floor - cupHeight(d), floor - cupHeight(destD) - (destD * 10 + 2), 1 - (1 - lift) ** 2);
        paint({ pose: { x, y, dir, theta }, backflow, lift, stream, tick: now / 1000 });
        frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    }

    const action = (id, text, secondary = false) =>
      `<button type="button" class="lab-btn${secondary ? ' secondary' : ''}" data-do="${id}">${text}</button>`;
    const question = (title, body) =>
      `<div><h2 tabindex="-1">${title}</h2><p>${body}</p></div>`;
    const field = (id, title, min, max, step, value) =>
      `<label class="pg-field"><span class="pg-label">${title}<output></output></span>
      <input type="range" aria-label="${title}" data-control="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
    const widthField = () => field('width', 'Diâmetro de C', 5, 9.2, .1, diameter);
    function updateInputs() {
      panel.querySelectorAll('input').forEach(input => {
        const kind = input.dataset.control;
        if (kind === 'mark') input.max = maxMark(diameter);
        const v = kind === 'width' ? diameter : kind === 'mark' ? mark : portion;
        const value = kind === 'portion' ? v + '%' : fixed(v) + ' cm';
        input.value = v;
        input.style.setProperty('--pct', 100 * (v - input.min) / (input.max - input.min) + '%');
        input.setAttribute('aria-valuetext', value);
        input.parentElement.querySelector('output').textContent = value;
      });
      if (phase === 'free') {
        const level = height(transferred, diameter), delta = level - height(amount, refD);
        const match = Math.abs(delta) < .06;
        find('[data-level]').textContent = fixed(level) + ' cm';
        find('[data-flow]').textContent = (amount - transferred) + ' + ' + transferred + ' = ' + amount + ' mL';
        find('[data-tip]').textContent = match
          ? (transferred === amount ? 'Níveis e quantidades iguais. Agora reduza a fração.' : 'Níveis quase idênticos, quantidades diferentes!')
          : portion < 58 ? 'Passe pelo menos 60% para alcançar a marca.' : delta > 0 ? 'Alargue C para baixar o nível.' : 'Estreite C ou passe mais água.';
      }
    }
    function positionControls() {
      handle.hidden = phase !== 'predict';
      horizontal.hidden = phase !== 'predict' && phase !== 'free';
      if (horizontal.hidden) return;
      const scaleY = canvas.offsetHeight / H;
      const place = (node, y, w) => {
        node.style.left = C / W * 100 + '%';
        node.style.top = canvas.offsetTop + y * scaleY + 'px';
        node.style.width = w / W * 100 + '%';
      };
      place(horizontal, floor - cupHeight(diameter) - 34, 80);
      place(handle, floor - mark * scale, 20 * diameter + 20);
    }
    function drawStable() {
      let description = `Copos cilíndricos. A e B têm diâmetro de 6,6 cm. C tem diâmetro de ${fixed(diameter)} cm. `;
      [amount, amount - transferred, transferred].forEach((ml, i) => {
        const cm = fixed(height(ml, i === 2 ? diameter : refD));
        description += 'ABC'[i] + (ml === 0 ? ' vazio. ' : ` com nível de ${cm} cm${isResult() ? ' e ' + ml + ' mL' : ''}. `);
      });
      canvas.setAttribute('aria-label', description);
      updateInputs();
      positionControls();
      paint();
    }
    function render(content, focus = true) {
      const label = phase === 'summary' ? 'Resultado' : phase === 'free' ? 'Exploração livre' : 'Rodada ' + (trial + 1) + ' de 2';
      panel.innerHTML = `<div class="pg-status">${label}<span class="pg-track" aria-hidden="true"><i class="pg-active"></i><i class="${trial ? 'pg-active' : ''}"></i></span></div>` + content;
      drawStable();
      if (focus) panel.querySelector('h2').focus({ preventScroll: true });
    }
    function predict(focus = true) {
      phase = 'predict';
      transferred = 0;
      portion = trial ? 75 : 100;
      mark = Math.min(maxMark(diameter), Math.round(height(amount, refD) * 10) / 10);
      const prompt = trial
        ? 'A e B voltaram a ficar iguais. Agora só três quartos da água de B vão para C. Preveja o nível.'
        : 'A e B têm a mesma quantidade. Ajuste a largura de C e marque até onde a água de B vai chegar.';
      render(question(trial ? 'E se sobrar água em B?' : 'Até onde a água vai?', prompt) +
        `<div class="pg-select">${widthField()}${field('mark', 'Sua marca em C', 0, maxMark(diameter), .1, mark)}</div>` +
        action('pour', trial ? 'Despejar ¾ de B em C' : 'Despejar tudo de B em C'), focus);
    }
    function judge() {
      phase = 'judge';
      render(question('Onde há mais água?', 'Compare apenas A e C. O traço dourado mostra sua previsão de altura.') +
        '<div class="pg-choices">' + action('a', 'Em A', true) + action('equal', 'A e C têm a mesma quantidade', true) + action('c', 'Em C', true) + '</div>');
    }
    function reveal(answer) {
      const correct = answer === (trial ? 'a' : 'equal');
      const actual = height(transferred, diameter);
      const error = +(mark - actual).toFixed(1);
      results.push({ correct, error });
      phase = 'reveal';
      const comparison = diameter === refD ? 'Os dois copos têm a mesma largura e o mesmo nível.'
        : diameter < refD ? 'A base menor de C faz a água subir mais.' : 'Na base maior de C, a água se espalha e o nível fica mais baixo.';
      const note = trial
        ? `Ficaram <strong>${amount - transferred} mL em B</strong>. C recebeu ${transferred} mL, e A manteve os ${amount} mL.` +
          (actual > height(amount, refD) ? ' Mesmo assim, o nível em C é mais alto.' : '')
        : `Toda a água passou de B para C. A e C têm <strong>${amount} mL cada</strong>. ${comparison}`;
      const feedback = error ? `Sua marca ficou ${fixed(Math.abs(error))} cm ${error > 0 ? 'acima' : 'abaixo'} do nível de C.` : 'Sua marca coincidiu com o nível de C.';
      const title = trial ? 'A tem mais água.' : 'As quantidades são iguais.';
      render(question(title, note) +
        `<div class="pg-stats"><div class="pg-line"><span>Você escolheu</span><b>${{ a: 'A', equal: 'Iguais', c: 'C' }[answer]}</b></div>
          <div class="pg-line"><span>Nível em C</span><b>${fixed(actual)} cm</b></div><p class="pg-note">${feedback}</p></div>` +
        action('return', trial ? 'Devolver a água e concluir' : 'Devolver a água ao copo B'));
    }
    function summary() {
      phase = 'summary';
      const hits = results.filter(r => r.correct).length;
      const error = (Math.abs(results[0].error) + Math.abs(results[1].error)) / 2;
      ctx.finish({ summary: hits + ' de 2 comparações · ' + fixed(error) + ' cm de desvio médio', data: { comparacoesCorretas: hits, desvioMedioCm: +error.toFixed(1) } });
      render(question('De volta ao mesmo nível', 'A e B voltaram a ter ' + amount + ' mL cada. Imaginar a água fazendo o caminho de volta é um exemplo de <strong>reversibilidade</strong>.') +
        `<div class="pg-stats"><div class="pg-line"><span>Comparações corretas</span><b>${hits} de 2</b></div>
        <div class="pg-line"><span>Desvio médio da marca</span><b>${fixed(error)} cm</b></div>
        <p class="pg-note">Conservar é entender que mudar de copo preserva a quantidade total. Esta atividade não identifica um estágio de desenvolvimento.</p></div>` +
        '<div class="pg-choices">' + action('free', 'Experimentar livremente') + action('retry', 'Repetir com outros copos', true) + '</div>');
    }
    function free() {
      phase = 'free';
      portion = 80;
      diameter = 5.3;
      transferred = target();
      render(question('Alinhe os níveis', 'Tente alcançar a marca de A (' + fixed(height(amount, refD)) + ' cm) com menos água em C. <span data-tip></span>') +
        `<div class="pg-select">${widthField()}${field('portion', 'Fração de B em C', 0, 100, 1, portion)}</div>
        <div class="pg-stats"><div class="pg-line"><span>Nível em C</span><b data-level></b></div>
        <div class="pg-line"><span>B + C</span><b data-flow></b></div></div>` + action('retry', 'Nova rodada'));
    }

    panel.addEventListener('click', event => {
      const button = event.target.closest('[data-do]');
      if (!button || motion) return;
      const id = button.dataset.do;
      if (id === 'pour') pour(false, judge);
      else if (id === 'return') pour(true, () => {
        if (trial) return summary();
        trial = 1;
        diameter = 5.3;
        predict();
      });
      else if (id === 'retry') {
        trial = 0;
        results = [];
        amount = amount === 220 ? 200 : 220;
        diameter = amount === 200 ? 8.8 : 5;
        predict();
      } else if (id === 'free') free();
      else if (phase === 'judge') reveal(id);
    }, { signal });
    function change(kind, value) {
      if (kind === 'width') {
        diameter = clamp(Math.round(value * 10) / 10, 5, 9.2);
        mark = Math.min(maxMark(diameter), mark);
      } else if (kind === 'mark') mark = clamp(Math.round(value * 10) / 10, 0, maxMark(diameter));
      else {
        portion = value;
        transferred = target();
      }
      drawStable();
    }
    panel.addEventListener('input', event => change(event.target.dataset.control, +event.target.value), { signal });
    [horizontal, handle].forEach(node => {
      node.addEventListener('pointerdown', event => {
        if (motion || drag || event.button !== 0) return;
        node.setPointerCapture(event.pointerId);
        // On small screens the two generous touch targets can overlap.
        const box = canvas.getBoundingClientRect();
        const y = (event.clientY - box.top) * H / box.height;
        const resize = handle.hidden || y < floor - (cupHeight(diameter) + 34 + mark * scale) / 2;
        drag = { id: event.pointerId, start: event.clientX, diameter, resize };
      }, { signal });
      node.addEventListener('pointermove', event => {
        if (!drag || event.pointerId !== drag.id) return;
        const box = canvas.getBoundingClientRect();
        if (drag.resize) change('width', drag.diameter + (event.clientX - drag.start) * W / box.width / scale);
        else change('mark', (floor - (event.clientY - box.top) * H / box.height) / scale);
      }, { signal });
      node.addEventListener('lostpointercapture', () => { drag = null; }, { signal });
    });
    const observer = new ResizeObserver(positionControls);
    observer.observe(canvas);
    observer.observe(find('.pg-scene'));
    predict(false);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  });
})();
