(function () {
  'use strict';

  const DURATION = 20;
  const TAU = 2 * Math.PI;

  // Each bird flies monotonically through x = 0.5 exactly once, at t = cross.
  // Playback, the answer and the markers all use this same timeline.
  function schedule(total, light) {
    let t = 0;
    const times = [0];
    for (let i = 1; i < total; i++) times.push(t += .55 + Math.random() * .9);
    const from = 1.35 + Math.random() * .55;
    const span = DURATION - from - 1.3 - Math.random() * .55;
    return times.map(offset => ({
      cross: Math.round((from + offset * span / t) * 100) / 100,
      light,
      dir: Math.random() < .5 ? -1 : 1,
      phase: Math.random() * TAU,
      period: 3.3 + Math.random() * 1.65,
      size: .88 + .19 * Math.random()
    }));
  }

  function flight(light, previous) {
    const targets = schedule(16 + Math.floor(Math.random() * 5), light);
    const others = schedule(22 + Math.floor(Math.random() * 5), !light);
    // Keep near-simultaneous crossings in separate lanes, including distractors.
    const all = targets.concat(others).sort((a, b) => a.cross - b.cross);
    all.forEach((bird, i) => {
      const recent = all.slice(Math.max(0, i - 3), i);
      const free = [.155, .295, .435, .575, .705].filter(y => !recent.some(b => b.y === y));
      bird.y = free[Math.floor(Math.random() * free.length)];
    });
    return {
      light, targets, others,
      moment: Math.round((9.1 + Math.random() * 3.6) * 10) / 10,
      direction: Math.random() < .5 ? -1 : 1,
      guest: previous == null ? 0 : (previous + 1 + Math.floor(Math.random() * 2)) % 3
    };
  }

  function path(g, d, fill, stroke, width = 1) {
    const shape = typeof d === 'string' ? new Path2D(d) : d;
    if (fill) {
      g.fillStyle = fill;
      g.fill(shape);
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      g.stroke(shape);
    }
  }

  function circle(g, x, y, r, color) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }

  function fade(gradient, stops) {
    for (const [offset, color] of stops) gradient.addColorStop(offset, color);
    return gradient;
  }

  // The static layer is painted only when the stage is resized.
  function landscape(g, w, h) {
    let seed = 10742;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const scale = Math.min(w * .73, h);
    const horizon = h * .805;
    const mx = w * .767, my = h * .52, radius = scale * .163;
    g.fillStyle = fade(g.createLinearGradient(0, 0, 0, horizon), [
      [0, '#162449'], [.22, '#434677'], [.48, '#8f7099'], [.76, '#e28e8d'], [1, '#ffd18f']
    ]);
    g.fillRect(0, 0, w, h);
    g.fillStyle = fade(g.createRadialGradient(mx, my, 0, mx, my, radius * 3.3), [
      [0, '#ffc693c9'], [.45, '#ffad8056'], [1, '#ff928100']
    ]);
    g.fillRect(0, 0, w, horizon);
    for (let i = 0; i < w * h / 1080; i++) {
      const x = rnd() * w, y = rnd() * .53 * h;
      circle(g, x, y, .22 + rnd() * .85, 'rgba(255,239,204,' + (1 - y * 1.8 / h) * rnd() + ')');
    }
    for (const [x, y, r] of [[.26,.12,4],[.86,.215,4],[.63,.27,3],[.09,.36,3],[.365,.355,2.6],[.935,.075,2.6]]) {
      g.save();
      g.translate(x * w, y * h);
      g.scale(r, r);
      path(g, 'M0 -1.5Q.04 -.1 1.2 0Q.04 .1 0 1.5Q-.04 .1 -1.2 0Q-.04 -.1 0 -1.5', '#ffedc5');
      g.restore();
    }
    for (const k of [1.08, 1.19, 1.34]) {
      g.beginPath();
      g.arc(mx, my, radius * k, 0, TAU);
      g.strokeStyle = '#fff2cd42';
      g.lineWidth = .7;
      g.stroke();
    }
    circle(g, mx, my, radius, fade(g.createLinearGradient(mx, my - radius, mx, my + radius), [
      [0, '#fff7ce'], [.59, '#ffe2ac'], [1, '#ffbe89']
    ]));
    for (let i = 0; i < 85; i++) {
      const a = rnd() * TAU, d = Math.sqrt(rnd()) * .87 * radius;
      circle(g, mx + Math.cos(a) * d, my + Math.sin(a) * d, radius * (.012 + Math.pow(rnd(), 3) * .11), '#dfa27d19');
    }
    // Long thin wisps at the edges of the sky.
    for (const [x, y, length, depth] of [
      [-.07,.30,.35,.018],[.04,.33,.16,.009],[.22,.49,.21,.016],[.40,.46,.16,.007],
      [.845,.31,.29,.012],[.66,.57,.30,.015],[.70,.60,.13,.006],[-.08,.53,.42,.016]
    ]) {
      g.save();
      g.translate(w * x, h * y);
      g.scale(length * w, h * depth);
      path(g, 'M0 0Q.07 -.1 .23 -.6T.57 -.85Q.62 -1.04 .67 -.5L1 -.18L.43 .17L.75 .5L.14 .24Z', '#ffd7ae48');
      path(g, 'M.09 -.22L.44 -.82L.83 -.38L.68 -.4L.47 -.52Z', '#ffe4ce45');
      g.restore();
    }

    // Build craggy ridges with the same seed on every redraw.
    function ridge(vertices, color, rough, strokes) {
      const points = [];
      function divide(x1, y1, x2, y2, spread) {
        if (x2 - x1 < 4) {
          points.push([x1, y1]);
          return;
        }
        const x = (x1 + x2) / 2;
        const y = (y1 + y2) / 2 + (rnd() - .5) * spread;
        divide(x1, y1, x, y, spread * .64);
        divide(x, y, x2, y2, spread * .64);
      }
      for (let i = 1; i < vertices.length; i++) {
        const [a, b] = vertices[i - 1], [c, d] = vertices[i];
        divide(w * a, h * b, w * c, h * d, h * rough);
      }
      points.push([w, h * vertices[vertices.length - 1][1]]);
      const edge = new Path2D();
      edge.moveTo(0, h);
      for (const [x,y] of points) edge.lineTo(x, y);
      edge.lineTo(w, h);
      path(g, edge, color);
      if (strokes) {
        g.save();
        g.clip(edge);
        for (const [x,y] of points) {
          if (rnd() < .35) continue;
          const dx = h * (.015 + rnd() * .07);
          const dy = h * (.015 + rnd() * .1);
          path(g, `M${x} ${y}l${dx * .42} ${dy * .59}l${dx * .58} ${dy * .41}l${-dx * .6} ${-dy * .36}Z`, '#ffe6bf27');
        }
        g.restore();
      }
    }
    ridge([[0,.56],[.16,.685],[.25,.58],[.32,.653],[.39,.60],[.46,.685],[.55,.65],[.63,.57],[.70,.645],[.79,.70],[.94,.555],[1,.61]], '#976481', .053, true);
    ridge([[0,.64],[.1,.71],[.24,.64],[.34,.72],[.44,.68],[.52,.74],[.65,.67],[.8,.765],[.9,.673],[1,.63]], '#604e75', .043, true);
    ridge([[0,.56],[.16,.67],[.35,.772],[.50,.74],[.68,.797],[.825,.765],[1,.67]], '#353d62', .028);
    g.fillStyle = fade(g.createLinearGradient(0, horizon, 0, h), [
      [0,'#ce8f90'], [.28,'#6e6a91'], [1,'#203856']
    ]);
    g.fillRect(0, horizon, w, h - horizon);
    for (let i = 0; i < .58 * w; i++) {
      const v = rnd();
      g.fillStyle = i % 3 ? '#1e355633' : '#ffe5bd45';
      g.fillRect(w * rnd(), horizon + v * (h - horizon), rnd() * w * .055, .5 + v);
    }
    for (let i = 0; i < 145; i++) {
      const v = rnd();
      g.fillStyle = 'rgba(255,211,149,' + (.7 - v * .61) + ')';
      g.fillRect(mx + (rnd() - .62) * radius * (1.16 + .6 * v), horizon + v * (h - horizon), radius * (.08 + rnd() * .45), .45 + rnd() * 1.6);
    }
    function pine(x, y, size, color) {
      const tree = new Path2D();
      tree.moveTo(x, y - size);
      for (let side = 1; side >= -1; side -= 2) {
        for (let i = 1; i <= 8; i++) {
          const u = side === 1 ? i : 9 - i;
          const a = size * u / 9;
          const tip = x + (rnd() * .09 + .135) * a * side;
          const base = x + a * .072 * side;
          if (side > 0) tree.lineTo(tip, y - size + a);
          tree.lineTo(base, y - size + a * .93);
          if (side < 0) tree.lineTo(tip, y - size + a);
        }
        if (side > 0) tree.lineTo(x, y);
      }
      path(g, tree, color);
      g.fillStyle = color;
      g.fillRect(x - .016 * size, y - size * .47, .032 * size, .49 * size);
    }
    function shore(right, depth, reach, elevation, color, trees) {
      g.save();
      if (right) {
        g.translate(w, 0);
        g.scale(-1, 1);
      }
      const slope = new Path2D();
      slope.moveTo(0, h * depth);
      for (let i = 0; i <= trees; i++) {
        const u = i / trees;
        const x = reach * w * u;
        const y = h * (depth - (1 - u) * (elevation + .012 * Math.sin(18 * u) + rnd() * .027));
        pine(x, y, scale * (.014 + rnd() * .1) * (1 - u), color);
        slope.lineTo(x, y - .5);
      }
      path(g, slope, color);
      g.restore();
    }
    shore(false, .856, .555, .15, '#203755', 160);
    shore(true, .859, .30, .135, '#1a314d', 122);
    // An observatory on the bluff.
    const ox = w * .15, oy = h * .753;
    g.save();
    g.translate(ox, oy);
    g.scale(scale * .00335, scale * .00335);
    path(g,'M-14 0V-19H14V0M-18 -19H18V-22H-18ZM-15 -23A15 15 0 0 1 15 -23Z','#192941');
    path(g,'M-2 -37Q7 -37 10 -24H14Q13 -36 -2 -37M14 -18H12V0H14Z','#e19a76');
    path(g,'M0 -32L17 -44L20 -40L6 -29Z','#1a2d46');
    path(g,'M-9 -13h3v7h-3zM-2 -13H1V-6H-2ZM5 -13H8V-6H5Z','#ffca79');
    g.restore();
    shore(false, .919, .36, .203, '#122c44', 106);
    shore(true, .965, .226, .193, '#102b43', 92);
    ridge([[0,.855],[.094,.92],[.19,.94],[.28,.988],[.42,1.02],[.79,1.05],[.91,.974],[1,.88]], '#0c2036', .027);
    for (let i = 0; i < 29; i++) {
      const k = rnd();
      pine(k * .192 * w, h * (.89 + k * .11), scale * (.11 + .28 * rnd()) * (1 - k), '#0c2036');
      pine((1 - k * .12) * w, h * (.91 + k * .12), scale * (.11 + .24 * rnd()) * (1 - k), '#0c2036');
    }
    // Soft stippling, kept off the animation layer.
    for (let i = 0; i < w * h / 14; i++) {
      g.fillStyle = i % 2 ? '#fff1c715' : '#0b21321a';
      g.fillRect(rnd() * w, rnd() * h, .77, .77);
    }
    g.save();
    g.translate(w / 2, 0);
    const top = .07 * h, bottom = h * .86;
    g.setLineDash([6, 6]);
    const line = `M0 ${top}V${bottom}`;
    path(g, line, null, '#6f443c55', 3.5);
    path(g, line, null, '#ffe396', 1.8);
    g.setLineDash([]);
    for (const y of [top, bottom]) {
      g.save();
      g.translate(0, y);
      path(g, 'M0 -9L6 0L0 9L-6 0Z', '#43344c', '#ffdc91', 1.3);
      path(g, 'M0 -5L3 0L0 5L-3 0Z', '#ffdc91');
      g.restore();
    }
    g.restore();
  }

  function swallow(g, x, y, size, dir, angle, flap, light) {
    const tone = light ? '#fffbed' : '#111d3d';
    const shade = light ? '#e0c8bb' : '#27345a';
    const edge = light ? '#ad7468' : '#a5a7c8';
    g.save();
    g.translate(x, y);
    g.scale(dir * size / 100, size / 100);
    g.rotate(angle);
    // A foreshortened far wing and a swept, jointed near wing.
    g.save();
    g.scale(1, .63 - flap * .32);
    path(g,'M-12 4Q-29 4 -51 35Q-18 29 9 5Z',shade,edge,1);
    g.restore();
    path(g,'M-14 3L-55 -5Q-42 3 -29 6L-52 22L-15 10Q8 17 24 6Q31 1 37 -2L48 -4L37 -7Q31 -17 16 -10Q-2 -9 -14 3Z',tone,edge,1.3);
    path(g,'M-16 9Q10 14 25 1Q23 8 11 10Q0 13 -16 9Z',shade);
    path(g,'M26 1Q34 -5 36 -2L29 2L26 5Z',light?'#dd8e5d':'#aa614e');
    circle(g,31,-7,1.8,light?'#182443':'#ffde9a');
    g.save();
    g.translate(3,-1);
    g.transform(1, 0, flap * .17, .40 + flap * .65, 0, 0);
    path(g,'M-20 3Q-24 -25 -46 -52Q-2 -44 12 -6L12 0',tone,edge,1.45);
    path(g,'M-21 0Q-25 -26 -42 -48Q-22 -32 -14 -5L-17 -5Q-14 -6 -15 -1Z',shade);
    path(g,'M-14 -8L-31 -38M-8 -15L-25 -36',null,light?'#e9d9ce':'#353f67',1.35);
    g.restore();
    g.restore();
  }

  function whale(g, t) {
    const bend = Math.sin(t * 3.7);
    const y = -15 + bend * 12;
    const skin = '#263659';
    const trim = '#8088a7';
    g.save();
    g.translate(-68, y);
    g.rotate(.22 * bend);
    path(g,'M5 5Q-18 4 -36 -21Q-16 -24 -7 -12Q-3 -26 14 -30Q15 -13 -1 -4Z',skin,trim,.65);
    g.restore();
    path(g,`M-70 ${y-3}Q-54 6 -40 -11Q-19 -22 9 -21Q24 -23 60 -24Q94 -26 96 -12Q98 13 56 23Q15 36 -26 10Q-55 5 -70 ${y+4}Z`,skin,trim,.68);
    path(g,'M-39 -8Q-40 -12 -46 -14Q-40 -17 -26 -14Z',skin);
    path(g,'M-25 -11Q6 -22 61 -23Q93 -26 95 -13Q85 -20 66 -19Q10 -19 -25 -11Z','#445179');
    path(g,'M15 9Q60 8 95 -8C89 22 37 35 -5 22L-20 14Q-8 17 15 9Z','#9295af');
    for (let i = 0; i < 5; i++) {
      path(g,`M${-6+i*7} ${14 + i * 2}Q${49 + i * 6} ${14 + i*4} ${92-i} ${-6 + i*2}`,null,'#4b5677',.85);
    }
    path(g,'M41 8Q75 5 96 -10',null,'#121d3f',1.4);
    circle(g,37,4,2.4,'#0b162e');
    circle(g,37.5,3.6,.82,'#ffdfad');
    g.save();
    g.translate(14,6);
    g.rotate(.16 * bend);
    path(g,'M8 -2C6 9 -31 39 -64 36Q-61 33 -48 27Q-23 2 1 -4','#374669','#1d3055',1.2);
    path(g,'M2 4Q-20 26 -59 35Q-20 22 2 4Z','#8b91ae');
    g.restore();
    for (const [x,v,r] of [[-23,-4,1],[-16,0,1.3],[-9,-8,1],[4,-1,.88],[14,-9,1.36],[18,-7,.8],[24,-11,.6],[65,-16,.75],[72,-12,1.15]]) circle(g,x,v,r,'#8892b4');
  }

  function airship(g, t) {
    path(g, 'M-59 -8L-96 -34L-79 -3L-95 25L-57 12Z','#343756','#cc98a1');
    path(g, 'M-36 14L-19 27H17L29 17M-19 27V36H17V27Z','#252f50','#383654',1.4);
    for (let x = -14; x < 17; x += 8) circle(g,x,31,1.7,'#ffd68f');
    path(g, 'M-84 -3C-69 -40 77 -50 87 -7C94 31 -58 35 -84 -3Z','#343956','#ae8caa');
    path(g, 'M-83 -3C-56 -35 70 -44 86 -7C62 -29 -53 -19 -83 -3Z','#a07389');
    path(g, 'M-83 -3Q-3 -16 86 -7Q-8 2 -83 -3Z','#725b7b');
    path(g, 'M-83 -3Q-7 39 86 -7Q-9 21 -83 -3Z','#80607c');
    path(g, 'M-80 -4Q-72 -4 -46 0Q-61 5 -80 4Z','#192d48');
    path(g, `M-87 ${-3 + 10 * Math.sin(t * 17)}V${-3 - 10 * Math.sin(t * 17)}`,null,'#202947',2);
  }

  function jelly(g, t) {
    for (let i = -3; i <= 3; i++) {
      const v = Math.cos(4*t+i*.63) * 17;
      const x = i * 12;
      path(g,`M${x} -11q${v} 13 -5 27t-13 24t-14 ${19-Math.abs(i)*7}`,null,i%2?'#2b3556':'#484570',i%2?2:4);
    }
    g.save();
    g.scale(1+.06*Math.sin(t*4), 1-.05*Math.sin(t*4));
    path(g, 'M-56 -3C-56 -72 56 -72 56 -3Q47 7 37 -2Q28 10 19 0Q8 12 -1 1Q-11 10 -19 0Q-26 8 -37 -2Q-46 6 -56 -3Z','#333854','#ad8fba');
    path(g, 'M-54 -7C-46 -70 50 -64 54 -7C41 -37 -35 -42 -54 -7Z','#60557e');
    path(g,'M-37 -5Q-32 -47 0 -51Q-16 -39 -15 -2M37 -5Q32 -47 0 -51Q16 -39 15 -2',null,'#967ba1',1.4);
    for (let x = -42; x <= 42; x += 7) circle(g,x,-7-x*x*.002,1.7,'#c49aaa');
    g.restore();
  }

  const guests = [
    {label:'Uma baleia', name:'a baleia', draw:whale},
    {label:'Um dirigível', name:'o dirigível', draw:airship},
    {label:'Uma água-viva', name:'a água-viva', draw:jelly}
  ];

  function visitors(g, w, h, run, t, reduced) {
    const u = (t - run.moment) / 4.8;
    if (Math.abs(u) >= .75) return;
    const scale = Math.min(w * .00186, h * .00335);
    g.save();
    g.translate(w * (.5 + run.direction * u), h * (.445 - .043 * Math.cos(u * 7)));
    g.scale(scale * run.direction, scale);
    if (!reduced) g.rotate(.065 * Math.sin(7 * u));
    guests[run.guest].draw(g, reduced ? 0 : t);
    g.restore();
  }

  function flyer(g, w, h, unit, bird, t, reduced) {
    const u = (t - bird.cross) / bird.period;
    if (Math.abs(u) > .59) return;
    const a = bird.phase + t * 2;
    const y = h * (bird.y + .026 * Math.sin(a) + u * Math.cos(bird.phase) * .062);
    swallow(g, w * (.5 + bird.dir * u), y, unit * bird.size, bird.dir,
      reduced ? -.06 : .182 * Math.cos(a) - .06, reduced ? .72 : Math.sin(bird.phase + t * 12.5), bird.light);
  }

  const icon = d => `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="currentColor"><path d="${d}"/></svg>`;
  const play = icon('M4 3Q4 1 6 2L18 9Q20 10 18 11L6 18Q4 19 4 17Z');
  const stop = icon('M4 3H8V17H4ZM12 3H16V17H12Z');
  const back = icon('M6 2V5A8 8 0 1 1 2 11H4A6 6 0 1 0 7 7L10 10H2V2Z');

  window.PsicoLab.register('atencao', function (ctx) {
    const {root, signal} = ctx;
    ctx.styles(`
      .lab-atencao .at-frame{position:relative;overflow:hidden;height:clamp(254px,min(53svh,51cqw),540px);background:#293355;border-radius:21px 21px 0 0;isolation:isolate}
      .lab-atencao .at-frame canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
      .lab-atencao .at-inner{padding:clamp(18px,2.4cqw,31px)}
      .lab-atencao .at-head{display:flex;gap:18px;align-items:center;justify-content:space-between}
      .lab-atencao .lab-title{font-size:clamp(25px,3cqw,36px);margin:5px 0 7px}
      .lab-atencao .lab-title:focus{outline:none}
      .lab-atencao .lab-copy{font-size:clamp(14px,1.5cqw,16px);line-height:1.47;text-wrap:pretty;max-width:71ch}
      .lab-atencao .at-start{min-width:148px;min-height:49px}
      .lab-atencao .at-clock,.lab-atencao .at-stats{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:14px;font-variant-numeric:tabular-nums}
      .lab-atencao .at-clock{position:relative;min-height:80px;padding:16px clamp(12px,2cqw,26px)}
      .lab-atencao .at-clock strong{margin-right:auto;font-weight:600;color:var(--ink)}
      .lab-atencao .at-clock i{position:absolute;top:0;left:0;width:100%;height:3px;background:var(--gold);transform-origin:left}
      .lab-atencao:not([data-phase=replay]) .at-cover:not(:empty){position:absolute;inset:0;display:grid;place-content:center;background:#0c112d80;padding:10px;text-align:center}
      .lab-atencao .at-cover .at-ready{padding:13px 25px;font:400 clamp(33px,6cqw,60px)/1.2 var(--serif);color:var(--ink);background:#101831e8;border-radius:20px}
      .lab-atencao .at-step{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;margin-top:19px}
      .lab-atencao .at-question{border:1px solid var(--line);background:#111a30f7;padding:clamp(16px,3.2cqw,36px);border-radius:20px;width:min(570px,86cqw);box-shadow:0 20px 60px #0d15273d}
      .lab-atencao .at-question .lab-title{font-size:clamp(23px,3.2cqw,35px)}
      .lab-atencao .at-question .lab-copy{margin-top:10px}
      .lab-atencao .at-question .lab-btn{padding:11px 17px}
      .lab-atencao .at-question input{background:#0f1524;color:var(--ink);border:1px solid #707f9f;border-radius:12px;font-size:24px;height:48px;text-align:center;width:87px;padding:0 5px;font-variant-numeric:tabular-nums}
      .lab-atencao .at-chips{display:flex;gap:10px;flex-wrap:wrap}
      .lab-atencao .at-head .at-chips{flex:none}
      .lab-atencao .at-stat{position:absolute;left:12px;bottom:12px;border-radius:999px;padding:6px 13px;font-size:13px;background:#0c1327e8;font-weight:600;color:#fff6d4;font-variant-numeric:tabular-nums}
      .lab-atencao .at-review{border-bottom:1px solid var(--line);display:flex;gap:12px;align-items:center;padding:14px clamp(14px,2cqw,27px)}
      .lab-atencao .at-review .lab-btn{padding:8px 15px;flex:none;font-size:13px;min-width:62px}
      .lab-atencao .at-review .at-round{min-width:44px;padding:0}
      .lab-atencao .at-review small{font-variant-numeric:tabular-nums;font-size:13px;color:var(--muted);width:43px;white-space:nowrap;text-align:right}
      .lab-atencao .at-track{position:relative;flex:1;display:flex;align-items:center;min-width:72px}
      .lab-atencao .at-track input{cursor:pointer;width:100%;height:40px;margin:0;accent-color:var(--gold)}
      .lab-atencao .at-marks{height:5px;position:absolute;inset:auto 8px 1px;pointer-events:none}
      .lab-atencao .at-marks i{position:absolute;top:0;height:5px;width:2px;background:#99b8d5}
      .lab-atencao .at-outcome{display:grid;grid-template-columns:1fr minmax(200px,auto);gap:22px 34px;align-items:start}
      .lab-atencao .at-outcome .lab-copy{max-width:72ch}
      .lab-atencao .at-outcome strong{color:var(--ink);font-weight:600}
      .lab-atencao .at-stats{justify-content:space-between;gap:16px;margin-bottom:16px}
      .lab-atencao .at-stats b{display:block;color:var(--gold);font:400 34px/1.12 var(--serif)}
      .lab-atencao .at-stats span{font-size:13px}
      .lab-atencao .at-stats div+div{padding-left:24px;border-left:1px solid var(--line)}
      .lab-atencao .at-new{width:100%}
      .lab-atencao .at-note{font-size:13px;color:var(--muted);margin:14px 8px 0;text-align:center}
      .lab-atencao[data-phase=q] .at-frame{height:auto;min-height:360px;border-radius:21px;display:grid}
      .lab-atencao[data-phase=q] .at-cover:not(:empty){position:relative}
      .lab-atencao[data-phase=replay] .at-frame{height:clamp(230px,min(43svh,47cqw),470px)}
      @container labpage (max-width:760px) {
        .lab-atencao .at-frame{height:clamp(218px,min(46svh,94cqw),390px)}
        .lab-atencao[data-phase=replay] .at-frame{height:clamp(208px,min(38svh,81cqw),350px)}
        .lab-atencao .at-head{align-items:stretch;flex-direction:column;gap:16px}
        .lab-atencao .at-chips .lab-btn{flex:1}
        .lab-atencao .at-outcome{grid-template-columns:auto;gap:16px}
        .lab-atencao .at-outcome>div:last-child{display:flex;align-items:center;gap:16px;justify-content:space-between}
        .lab-atencao .at-stats{margin:0;gap:12px}
        .lab-atencao .at-stats div+div{padding-left:12px}
        .lab-atencao .at-new{width:auto}
        .lab-atencao .at-clock{min-height:70px;padding:12px;gap:8px;font-size:13px}
        .lab-atencao .at-clock .lab-btn{padding:10px 13px}
        .lab-atencao .at-review{display:grid;grid-template-columns:44px 44px 56px 1fr 44px;gap:7px;padding:6px 12px 12px}
        .lab-atencao .at-track{grid-area:1/1/2/5}
        .lab-atencao .at-review small{grid-area:1/5}
        .lab-atencao .at-review .lab-btn:not(.at-round){min-width:0;padding-inline:5px}
        .lab-atencao .at-review .at-guest{grid-area:2/4/3/6}
        .lab-atencao .at-stat{bottom:7px;left:7px;font-size:12px}
      }
      @container labpage (max-width:380px) {
        .lab-atencao .at-outcome>div:last-child{display:block}
        .lab-atencao .at-new{width:100%;margin-top:14px}
        .lab-atencao .at-stats{justify-content:space-around}
        .lab-atencao .at-step{gap:7px}
        .lab-atencao .at-step .lab-btn{padding:9px 13px}
        .lab-atencao .at-chips .lab-btn{padding:11px 13px;min-width:103px}
      }
      @media(max-height:630px) and (orientation:portrait) {
        .lab-atencao[data-phase=preview] .at-frame{height:clamp(186px,calc(100svh - 360px),266px)}
        .lab-atencao .at-head .lab-title{font-size:22px}
        .lab-atencao .at-head{gap:12px}
      }
      @media(max-height:510px) and (orientation:landscape){
        .lab-atencao .at-frame{height:clamp(152px,calc(100svh - 234px),270px)}
        .lab-atencao .at-head{flex-direction:row;align-items:center}
        .lab-atencao .at-head .at-chips{flex-direction:column}
        .lab-atencao .at-head .lab-title{font-size:22px;margin:0 0 3px}
        .lab-atencao .at-head .lab-copy{font-size:13px}
        .lab-atencao .at-head .lab-eyebrow{display:none}
        .lab-atencao .at-clock,.lab-atencao .at-inner{padding:8px 16px;min-height:60px}
        .lab-atencao[data-phase=q] .at-frame{min-height:264px}
      }
    `);

    root.innerHTML = `<div class="lab-panel">
      <div class="at-frame">
        <canvas aria-hidden="true"></canvas>
        <canvas role="img" aria-label="Andorinhas claras e escuras voam sobre as montanhas. Uma linha dourada divide a cena ao meio."></canvas>
        <div class="at-cover"></div>
      </div>
      <div class="at-info"></div>
    </div><div class="at-extra"></div>`;

    const find = q => root.querySelector(q);
    const stage = find('.at-frame'), info = find('.at-info'), cover = find('.at-cover');
    const extra = find('.at-extra');
    const [sky, birds] = root.querySelectorAll('canvas');
    const g = birds.getContext('2d');
    const gameLabel = birds.getAttribute('aria-label');
    let run, time = 0, raf = null, last = null, speed = 1;
    let paused = true, guess, notice;
    let w = 0, h = 0;
    let ui = {};
    const lastGuest = ctx.history?.[0]?.data?.guest;
    let previous = Number.isInteger(lastGuest) && guests[lastGuest] ? lastGuest : null;
    let phase;

    function setPhase(name) {
      phase = name;
      root.dataset.phase = name;
      ui = {};
      cover.replaceChildren();
      info.replaceChildren();
      extra.replaceChildren();
    }

    function paint() {
      g.clearRect(0, 0, w, h);
      if (phase === 'q') return;
      const size = Math.min(.108 * w, .159 * h);
      if (phase === 'preview') {
        for (const [x,y,s,dir,a,f,l] of [
          [.118,.336,1.01,1,-.15,.98,false],[.223,.516,1.05,1,.12,.72,true],
          [.315,.218,1.17,1,-.14,.99,true],[.389,.377,.88,1,.11,.15,false],
          [.573,.48,1.03,-1,-.04,.70,true],[.66,.234,.86,-1,.10,.26,false],
          [.78,.535,.95,-1,-.09,1,false],[.889,.318,1.03,-1,-.21,.75,true]
        ]) swallow(g, w*x, h*y, size*s, dir, a, f, l);
        return;
      }
      if (phase === 'live' && (paused || time < 0)) {
        const label = paused ? 'Em pausa' : String(Math.min(3,Math.ceil(-time / .72)));
        if (cover.textContent !== label) cover.innerHTML = `<div class="at-ready">${label}</div>`;
        return;
      }
      if (phase === 'live' && cover.firstChild) cover.replaceChildren();
      visitors(g, w, h, run, time, ctx.reduced);
      for (const b of run.others) flyer(g, w, h, size, b, time, ctx.reduced);
      for (const b of run.targets) flyer(g, w, h, size, b, time, ctx.reduced);
      if (phase === 'live') {
        ui.bar.style.transform = 'scaleX(' + Math.max(0, time / DURATION) + ')';
        const label = Math.max(0, Math.ceil(DURATION - time)) + ' s';
        if (ui.remaining.textContent !== label) ui.remaining.textContent = label;
      }
      if (phase === 'replay') {
        const crossed = run.targets.filter(b => b.cross <= time);
        const recent = crossed[crossed.length - 1];
        if (recent && time - recent.cross < .42) {
          const y = h * (recent.y + .026 * Math.sin(recent.phase + 2 * recent.cross));
          const r = Math.max(11, Math.min(16, size * .285));
          const badgeY = y + r + .042 * h;
          circle(g, w/2, badgeY, r, '#ffe2a2');
          g.fillStyle = '#141a2c';
          g.font = 'bold ' + Math.round(r*1.13) + 'px system-ui';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(String(crossed.length), w/2, badgeY);
        }
        ui.stat.textContent = crossed.length + ' de ' + run.targets.length + ' ' + color();
        ui.scrub.value = String(time);
        const label = seconds(time) + ' s';
        ui.stamp.textContent = label;
        ui.scrub.setAttribute('aria-valuetext', label + ' · ' + ui.stat.textContent);
      }
    }

    function layout() {
      w = stage.clientWidth;
      h = stage.clientHeight;
      if (!w || !h) return;
      const dpi = Math.min(window.devicePixelRatio || 1, 2);
      for (const layer of [sky, birds]) {
        layer.width = Math.round(w * dpi);
        layer.height = Math.round(h * dpi);
        layer.getContext('2d').scale(dpi, dpi);
      }
      landscape(sky.getContext('2d'), w, h);
      paint();
    }

    function seconds(value) {
      return value.toFixed(1).replace('.', ',');
    }

    function color() {
      return run.light ? 'claras' : 'escuras';
    }

    function focusHeading() {
      const heading = find('.lab-title');
      heading.focus({preventScroll:true});
      stage.scrollIntoView({block:'nearest', behavior:'instant'});
    }

    function preview(light = true, refocus = false) {
      freeze();
      setPhase('preview');
      run = flight(light, previous);
      birds.setAttribute('aria-label', gameLabel);
      info.innerHTML = `<div class="at-inner at-head">
        <div>
          <p class="lab-eyebrow">Voo de 20 segundos</p>
          <h2 class="lab-title" tabindex="-1">Conte só as andorinhas ${color()}</h2>
          <p class="lab-copy">Conte cada passagem pela linha dourada, nos dois sentidos. Guarde o total para o final.</p>
        </div>
        <div class="at-chips">
          ${previous != null ? `<button type="button" class="lab-btn secondary" data-at="swap">Contar ${light ? 'escuras' : 'claras'}</button>` : ''}
          <button type="button" class="lab-btn at-start" data-at="start">${play} Começar</button>
        </div>
      </div>`;
      if (refocus) focusHeading();
      paint();
    }

    function start() {
      setPhase('live');
      time = -3 * .72;
      speed = 1;
      info.innerHTML = `<div class="at-clock"><i></i><strong>Conte só as ${color()}</strong><span>20 s</span>
        <button type="button" class="lab-btn secondary" data-at="pause"></button></div>`;
      ui = {bar:find('.at-clock i'), remaining:find('.at-clock span'), toggle:find('[data-at="pause"]')};
      ui.bar.style.transform = 'scaleX(0)';
      resume();
      ui.toggle.focus({preventScroll:true});
      stage.scrollIntoView({block:'nearest', behavior:'instant'});
    }

    function tick(now) {
      if (paused || signal.aborted) return;
      if (document.hidden || document.querySelector('.lab-dialog[open]')) {
        freeze();
        return;
      }
      // Avoid skipping crossings on a stalled device.
      if (last != null) time = Math.min(DURATION, time + Math.min(.095, (now-last)/1000) * speed);
      last = now;
      if (time >= DURATION) {
        freeze();
        if (phase === 'live') ask('count');
        return;
      }
      paint();
      raf = requestAnimationFrame(tick);
    }

    function controls() {
      if (phase === 'live') {
        ui.toggle.innerHTML = paused ? play + ' Retomar' : stop + ' Pausar';
      } else if (phase === 'replay') {
        const label = paused ? time === DURATION ? 'Rever do início' : 'Reproduzir' : 'Pausar';
        ui.toggle.innerHTML = paused ? time === DURATION ? back : play : stop;
        ui.toggle.setAttribute('aria-label', label);
        ui.toggle.title = label;
      }
      paint();
    }

    function freeze() {
      if (paused) return;
      paused = true;
      cancelAnimationFrame(raf);
      controls();
    }

    function resume() {
      if (!paused || signal.aborted) return;
      if (time === DURATION) time = 0;
      paused = false;
      last = null;
      controls();
      raf = requestAnimationFrame(tick);
    }

    function ask(step) {
      setPhase('q');
      paint();
      birds.setAttribute('aria-label', 'Paisagem ao anoitecer');
      let title, help = '', inputs;
      if (step === 'count') {
        title = `Quantas andorinhas ${color()} cruzaram a linha?`;
        inputs = `<form class="at-step"><input type="number" min="0" max="999" step="1" inputmode="numeric" required aria-label="Sua contagem" autocomplete="off">
          <button class="lab-btn" type="submit">Continuar</button></form>`;
      } else if (step === 'notice') {
        title = 'Enquanto contava, você percebeu algo fora do comum?';
        inputs = '<div class="at-step">' + ['Sim','Não','Fiquei em dúvida'].map((label, i) =>
          `<button type="button" class="lab-btn secondary" data-at="notice" data-id="${i}">${label}</button>`).join('') + '</div>';
      } else {
        title = 'O que você viu no céu?';
        help = 'Escolha a opção que mais combina com a sua lembrança.';
        inputs = '<div class="at-step">' + guests.map((guest, i) =>
          `<button type="button" class="lab-btn secondary" data-at="choose" data-id="${i}">${guest.label}</button>`).join('') +
          '<button type="button" class="lab-btn secondary" data-at="choose" data-id="-1">Outro ou não sei</button></div>';
      }
      cover.innerHTML = `<div class="at-question">
        <p class="lab-eyebrow">Fim do voo</p>
        <h2 class="lab-title" tabindex="-1">${title}</h2>
        ${help ? `<p class="lab-copy">${help}</p>` : ''}
        ${inputs}
      </div>`;
      focusHeading();
    }

    function replay(choice) {
      const guest = guests[run.guest];
      const total = run.targets.length;
      const identified = choice === run.guest;
      const later = previous != null;
      previous = run.guest;
      setPhase('replay');
      const outcome = notice === 1 ? 'Você disse que não percebeu nada fora do comum.' :
        identified ? (notice === 2 ? 'Mesmo em dúvida, você escolheu a figura que apareceu.' : `Você reconheceu ${guest.name} enquanto contava.`) :
        notice === 2 ? 'Você ficou em dúvida sobre o que apareceu.' : 'Você percebeu algo diferente e marcou outra opção.';
      time = run.moment;
      birds.setAttribute('aria-label', `Revisão da cena com ${guest.name} e ${total} andorinhas ${color()} cruzando a linha.`);
      cover.innerHTML = '<span class="at-stat"></span>';
      info.innerHTML = `<div class="at-review">
          <button class="lab-btn at-round" type="button" data-at="pause"></button>
          <button class="lab-btn secondary at-round" type="button" data-at="begin" title="Rever do início" aria-label="Rever do início">${back}</button>
          <div class="at-track"><input aria-label="Percorrer o voo" type="range" min="0" max="${DURATION}" step=".01">
            <div class="at-marks" aria-hidden="true">${run.targets.map(b=>`<i style="left:${100*b.cross/DURATION}%"></i>`).join('')}</div>
          </div>
          <small></small>
          <button class="lab-btn secondary" type="button" data-at="speed" aria-label="Velocidade de reprodução" title="Alternar velocidade">1×</button>
          <button class="lab-btn secondary at-guest" type="button" data-at="moment">Ver ${guest.name}</button>
        </div>
        <div class="at-inner at-outcome">
          <div>
            <p class="lab-eyebrow">Atenção seletiva</p>
            <h2 class="lab-title" tabindex="-1">${guest.label} cruzou o céu</h2>
            <p class="lab-copy">${outcome} Ao focar na contagem, podemos deixar de notar até uma figura grande e inesperada. Esse efeito se chama <strong>cegueira por desatenção</strong>.</p>
          </div>
          <div>
            <div class="at-stats">
              <div><b>${guess}</b><span>Sua contagem</span></div>
              <div><b>${total}</b><span>Aves ${color()}</span></div>
            </div>
            <button class="lab-btn at-new" type="button" data-at="new">Novo voo</button>
          </div>
        </div>`;
      extra.innerHTML = `<p class="at-note">${later ? 'Nesta repetição, você já podia esperar uma surpresa.' : 'Depois do primeiro voo, você já pode esperar uma surpresa.'} A experiência não mede sua capacidade de atenção.</p>`;
      ui = {
        toggle:find('[data-at="pause"]'), stat:find('.at-stat'), stamp:find('.at-review small'),
        scrub:find('.at-track input')
      };
      controls();
      focusHeading();
      ctx.finish({
        summary: `Você contou ${guess} · Passaram ${total} ${color()}`,
        data: {guess, total, light:run.light, notice, choice, guest:run.guest}
      });
    }

    root.addEventListener('submit', event => {
      if (phase !== 'q' || !event.target.matches('form.at-step')) return;
      event.preventDefault();
      guess = event.target.querySelector('input').valueAsNumber;
      ask('notice');
    }, {signal});

    root.addEventListener('click', event => {
      const button = event.target.closest('[data-at]');
      if (!button || !root.contains(button)) return;
      switch (button.dataset.at) {
        case 'start': start(); break;
        case 'swap': preview(!run.light, true); break;
        case 'new': preview(run.light, true); break;
        case 'pause': paused ? resume() : freeze(); break;
        case 'notice':
          notice = Number(button.dataset.id);
          if (notice === 1) replay(null);
          else ask('choose');
          break;
        case 'choose': replay(Number(button.dataset.id)); break;
        case 'speed':
          speed = speed === 1 ? .5 : 1;
          button.textContent = speed === 1 ? '1×' : '0,5×';
          button.setAttribute('aria-label', speed === 1 ? 'Velocidade normal' : 'Metade da velocidade');
          break;
        case 'moment':
          freeze();
          time = run.moment - 3.3;
          resume();
          break;
        case 'begin':
          freeze();
          time = 0;
          resume();
          break;
      }
    }, {signal});

    root.addEventListener('input', event => {
      if (phase !== 'replay' || event.target !== ui.scrub) return;
      const next = event.target.valueAsNumber;
      freeze();
      time = next;
      controls();
    }, {signal});
    root.addEventListener('labpause', freeze, {signal});
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) freeze();
    }, {signal});

    preview();
    const resize = new ResizeObserver(layout);
    resize.observe(stage);
    layout();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(raf);
    };
  });
})();
