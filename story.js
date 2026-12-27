/* Opening film: who I am, what I make, how I make it. Everything is drawn from one clock, T (seconds),
   so any moment can be shown by calling Story.draw(T). Words and timing are in SETTINGS. */
const Story = (() => {
  /* ---------- SETTINGS ---------- */
  const MAKE = [                                                  // words, preview films (one, or two stacked), background, text colour
    ['Motion<br>graphics', ['vec_trip'], '#4b1029', '#fbf8f6'],
    ['2D animation', ['motion10'], '#1f0611', '#fbf8f6'],
    ['Explainer<br>videos', ['intro-ex1'], '#7d1f3c', '#fbf8f6'],
    ['Character<br>animation', ['intro-ch1'], '#edb878', '#2b0c18'],
    ['Reels', ['ps5'], '#2b0716', '#fbf8f6']
  ];
  const HOW = [
    ['Script', 'One idea, in', 'plain words.'],
    ['Storyboard', 'Every shot planned', 'before it moves.'],
    ['Design', 'Type, colour and', 'light, set by hand.'],
    ['Animate', 'Timing and weight,', 'shaped on the curve.'],
    ['Sound', 'Every hit lands', 'on the beat.']
  ];
  const WHO = 3.0, WHAT = 7.5, EACH = .95, HOWAT = WHAT + MAKE.length * EACH, STEP = 1.02, OUT = HOWAT + .5 + HOW.length * STEP, END = OUT + 1.15;
  const OUTLINE = 'M64.9 675.0L64.7 672.4L64.8 668.9L65.4 666.0L66.5 663.0L68.8 658.0L69.5 656.0L70.0 653.0L69.9 650.0L69.5 648.0L67.0 640.0L66.3 636.0L66.2 631.0L66.6 627.0L67.6 623.0L68.7 620.0L70.1 617.0L75.7 607.0L77.3 603.0L78.4 599.0L80.4 589.0L81.0 584.0L81.0 580.0L80.3 572.0L80.3 567.0L80.6 564.0L82.1 557.0L84.9 548.0L85.5 545.0L85.9 541.0L86.1 535.0L86.5 531.0L87.4 526.0L88.9 521.0L93.3 511.0L95.0 506.0L95.9 500.0L96.5 488.0L97.4 483.0L104.7 459.0L106.7 454.0L108.7 450.0L115.4 438.0L118.6 431.0L120.1 426.0L122.6 415.0L123.8 411.0L125.7 406.0L127.8 402.0L131.7 396.0L140.5 385.1L145.1 380.7L149.0 377.8L152.0 376.0L157.0 373.5L186.0 360.6L205.0 352.8L218.0 348.0L231.0 342.1L248.0 334.8L267.0 327.3L270.0 325.9L272.9 324.2L277.7 320.5L281.1 316.9L290.0 305.0L298.7 292.2L301.0 289.5L303.4 287.1L306.8 284.2L309.5 281.2L310.7 278.7L310.9 276.8L310.4 274.0L305.0 259.0L303.5 254.0L301.2 244.1L300.0 241.2L298.8 239.3L295.8 235.8L290.9 230.7L289.5 228.8L287.2 225.0L286.4 223.0L285.0 217.0L283.4 205.0L279.8 188.0L279.3 184.0L279.3 179.0L279.6 176.0L280.3 172.0L281.2 169.1L282.0 167.1L283.6 164.3L287.7 159.2L289.5 156.6L290.5 154.7L291.5 150.9L291.6 148.0L291.2 144.0L289.9 138.0L286.8 129.0L286.0 126.0L285.5 122.0L285.5 119.0L286.5 112.0L289.0 99.0L291.7 90.0L293.7 84.0L296.7 77.0L299.7 72.0L307.7 60.0L309.9 57.1L315.1 51.7L329.0 39.8L335.0 35.0L339.0 32.3L345.0 29.0L348.0 27.8L352.0 26.6L362.0 24.9L376.0 23.5L388.0 21.6L392.0 21.6L397.0 22.4L403.0 24.1L412.0 27.1L420.0 28.9L429.0 30.3L440.0 30.6L442.0 31.0L445.0 32.1L449.0 34.3L455.0 38.1L461.0 40.7L465.0 42.1L468.0 43.6L469.9 44.9L473.5 48.2L476.4 52.0L478.1 55.0L480.2 60.0L482.6 68.0L483.4 73.0L483.7 77.0L483.7 80.0L482.4 91.0L482.1 96.0L482.1 103.0L482.7 116.0L482.1 123.0L481.2 128.0L480.4 131.0L475.8 143.0L474.7 148.0L474.2 152.0L473.9 157.0L474.1 162.0L475.3 167.0L477.8 174.0L478.6 178.0L479.0 184.0L479.0 191.0L478.4 199.0L476.4 211.0L475.1 221.0L473.3 231.0L471.6 235.9L464.6 247.1L455.3 267.0L449.8 278.0L444.9 287.0L443.7 290.0L443.3 292.0L443.2 294.0L443.5 296.0L445.2 300.0L447.3 303.0L456.1 314.0L465.7 328.0L470.4 333.5L474.1 336.6L478.0 339.1L484.0 342.1L499.0 349.1L510.0 353.9L526.0 361.6L546.0 369.9L553.0 373.5L557.0 376.0L565.0 381.6L574.0 388.4L579.6 393.5L582.8 397.2L585.3 401.0L587.7 406.0L593.1 419.0L598.6 434.0L602.2 445.0L607.1 463.0L608.8 472.0L613.0 489.0L616.3 506.0L617.3 512.0L618.0 521.0L618.0 538.0L617.6 546.0L617.6 552.0L618.1 557.0L619.8 568.0L620.4 574.0L620.9 581.0L621.2 591.0L622.2 600.0L623.2 605.0L625.4 613.0L626.4 618.0L627.4 628.0L627.8 630.0L629.5 635.0L633.2 643.0L634.3 646.0L636.0 652.0L636.5 655.0L636.8 661.0L636.4 665.0L634.3 675.0';

  const root = $('#story'), seg = (t, a, b) => clamp((t - a) / (b - a)), pop = t => { const s = 1.7; return t <= 0 ? 0 : t >= 1 ? 1 : 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2; };
  const wd = (el, v) => { el.style.fontStretch = `${v.toFixed(1)}%`; }, op = (el, v) => { el.style.opacity = v; el.style.visibility = v > .001 ? 'visible' : 'hidden'; };
  const SP = 640, YS = i => i % 2 ? 470 : 590;

  /* small drawings above each step; every line draws itself on */
  const L = d => `<path pathLength="1" d="${d}"/>`;
  const ART = [
    L('M-90 -150H90V-10H-90Z') + L('M-66 -118H40') + L('M-66 -92H62') + L('M-66 -66H20') + L('M-66 -40H48'),
    L('M-150 -130H-62V-30H-150Z') + L('M-44 -130H44V-30H-44Z') + L('M62 -130H150V-30H62Z') + L('M-138 -42L-112 -84L-90 -56L-78 -70') + L('M-22 -80A22 22 0 1 0 22 -80A22 22 0 1 0 -22 -80') + L('M78 -50H134M106 -108V-50'),
    L('M-110 -30C-110 -150 -10 -170 0 -90S110 -30 110 -150') + L('M-110 -30V-110') + L('M110 -150V-60') + L('M-118 -38h16v16h-16z') + L('M102 -158h16v16h-16z') + L('M-8 -98h16v16h-16z'),
    L('M-140 -30H140') + L('M-120 -52A22 22 0 1 0 -119 -52') + L('M-70 -70A22 22 0 1 0 -69 -70') + L('M10 -112A22 22 0 1 0 11 -112') + L('M104 -128A26 26 0 1 0 105 -128') + L('M-140 -30C-20 -30 0 -150 120 -150'),
    [...Array(15)].map((_, i) => { const h = [14, 30, 52, 26, 70, 44, 18, 60, 74, 36, 54, 22, 46, 28, 12][i]; return L(`M${(i - 7) * 20} ${-80 - h}V${-80 + h}`); }).join('')
  ];

  const ECHO = [[5, '#edb878'], [4, '#d98a6a'], [3, '#b8485a'], [2, '#7d1f3c'], [1, '#4b0f28']];   // shadows of the portrait, like neighbouring frames: step, colour
  root.innerHTML = `
    <div class="pl" id="sNight"><i class="gridl"></i>
      <div class="hello"><span class="hw"><b>${[...'Hello'].map(c => `<s>${c}</s>`).join('')}</b><u></u><em class="bx"><i></i><i></i><i></i><i></i></em></span><i class="caret"></i></div>
      <svg class="cur" viewBox="0 0 24 28" aria-hidden="true"><path d="M2 2l19 13-9 1.6L7.6 25z"/></svg></div>
    <div class="pl" id="sWho">
      <p class="im">I’m Anuj.</p><p class="yrs">8+ years of experience as a senior visual designer, motion graphics designer and video editor.</p>
      <svg class="tr" viewBox="0 0 700 670" aria-hidden="true"><defs><path id="me" d="${OUTLINE}V720H64Z"/></defs>
        ${ECHO.map(([n, col]) => [-1, 1].map(d => `<g class="ec" data-d="${d * n}"><use href="#me" fill="${col}" style="--s:${d * 3}px;animation-delay:${-n * .55}s"/></g>`).join('')).join('')}
        <path class="fill" d="${OUTLINE}Z"/><g class="pts"></g><path class="ln" pathLength="1" d="${OUTLINE}"/></svg>
      <div class="ph"></div><i class="sc"></i>
      <p class="role"><span>Senior</span> <span>visual</span> <span>designer</span><br><span>Motion</span> <span>graphics</span> <span>designer</span><br><span>Video</span> <span>editor</span><u></u></p>
    </div>
    ${MAKE.map(([w, ids, bg, fg]) => `<div class="pl mk" style="background:${bg};color:${fg}"><div class="mkt"><p class="imk">I make</p><p class="mw">${w}</p></div><div class="mcs n${ids.length}">${ids.map(id => { const own = id.startsWith('intro-'); return `<div class="mc ${own || FILMS[id].ar ? 'land' : ''}"><video muted loop playsinline preload="auto" poster="work/${id}.jpg" src="work/${id}${own ? '' : '-loop'}.mp4" ${own ? '' : `style="${zoom(id)}"`}></video></div>`; }).join('')}</div></div>`).join('')}
    <div class="pl" id="sHow"><i class="gridl"></i><p class="hh">How I make it</p>
      <svg class="road" aria-hidden="true"><defs><clipPath id="rc"><rect id="rcr" x="-4000" y="-900" width="0" height="3000"/></clipPath></defs><g id="world">
        <path class="rd0" d=""/><path class="rd1" clip-path="url(#rc)" d=""/>
        ${HOW.map(([n, a, b], i) => `<g class="st" transform="translate(${i * SP} ${YS(i)})"><g class="art">${ART[i]}</g><rect class="kd" x="-11" y="-11" width="22" height="22" transform="rotate(45)"/><text class="t1" y="86">${n}</text><text class="t2" y="128"><tspan x="0">${a}</tspan><tspan x="0" dy="34">${b}</tspan></text></g>`).join('')}
        <circle id="spark" r="13"/></g></svg></div>
    <div class="pl" id="sFlash"></div>`;

  const q = s => $(s, root), qq = s => $$(s, root);
  const night = q('#sNight'), hw = q('.hw'), hb = q('.hw b'), chars = qq('.hw s'), dot = q('.hw u'), bx = q('.bx'), caret = q('.caret'), curs = q('.cur');
  const who = q('#sWho'), im = q('.im'), yrs = q('.yrs'), roles = qq('.role'), ln = q('.ln'), fill = q('.fill'), ph = q('.ph'), echo = qq('.ec'), pts = q('.pts'), dots2 = qq('.role u');
  const mks = qq('.mk'), how = q('#sHow'), hh = q('.hh'), world = q('#world'), sts = qq('.st'), spark = q('#spark'), rcr = q('#rcr'), flash = q('#sFlash');
  const anchors = OUTLINE.slice(1).split('L').filter((_, i) => i % 5 === 0).map(p => p.split(' ').map(Number));
  pts.innerHTML = anchors.map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8"/>`).join('');
  const marks = $$('rect', pts), vids = qq('.mk video');
  const road = HOW.map((_, i) => i ? `C${(i - 1) * SP + SP * .55} ${YS(i - 1)} ${i * SP - SP * .55} ${YS(i)} ${i * SP} ${YS(i)}` : `M-900 ${YS(1)}C-500 ${YS(1)} -300 ${YS(0)} 0 ${YS(0)}`).join('');
  q('.rd0').setAttribute('d', road); q('.rd1').setAttribute('d', road);

  const mid = el => { const r = el.getBoundingClientRect(), o = root.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; };
  const iris = (el, t, [x, y]) => { const r = Math.hypot(Math.max(x, root.clientWidth - x), Math.max(y, root.clientHeight - y)) * 1.02; el.style.clipPath = t >= 1 ? 'none' : `circle(${(t * r).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`; };
  let from1 = [0, 0], from2 = [0, 0], from3 = [0, 0];

  const draw = T => {
    const W = root.clientWidth, H = root.clientHeight, small = W < 821;

    /* 1. Hello: typed, then stretched by its handle */
    op(night, T < WHO + .75 ? 1 : 0);
    if (T < WHO + .8) {
      const typed = (T - .35) / .13; chars.forEach((c, i) => { c.style.display = i < typed ? 'inline' : 'none'; });
      op(caret, T < 1.5 && (typed < 6 || Math.floor(T * 3) % 2) ? 1 : 0);
      const drag = inOut(seg(T, 1.95, 2.55)); wd(hb, lerp(68, 122, drag));
      const d = pop(seg(T, 1.1, 1.5)); dot.style.transform = `scale(${d})`;
      op(bx, Math.min(seg(T, 1.45, 1.6), 1 - seg(T, 2.7, 2.85))); bx.style.clipPath = `inset(-14px calc(${(1 - out(seg(T, 1.45, 1.8))) * 100}% - 14px) -14px -14px)`;
      const o = root.getBoundingClientRect(), b = bx.getBoundingClientRect(), cin = out(seg(T, 1.4, 1.92)), cout = seg(T, 2.7, 3);
      curs.style.transform = `translate(${lerp(W * .9, b.right - o.left - 3, cin) + cout * 60}px,${lerp(H * .92, b.top - o.top + b.height / 2 - 2, cin) + cout * 90}px)`; op(curs, Math.min(cin * 4, 1 - cout));
      if (T < WHO - .15) from1 = mid(dot);
    }

    /* 2. The portrait: pen line, solid shape, then the person */
    const e2 = inOut(seg(T, WHO - .2, WHO + .55)); op(who, e2 > 0 && T < WHAT + .3 ? 1 : 0);
    if (e2 > 0 && T < WHAT + .3) {
      iris(who, e2, from1);
      const t = T - WHO, pen = inOut(seg(t, .3, 1.65)); ln.style.strokeDashoffset = 1 - pen; op(ln, 1 - seg(t, 2.0, 2.4));
      echo.forEach(g => { const d = +g.dataset.d, n = Math.abs(d), e = out(seg(t, 2.1 + n * .07, 3.2 + n * .07)); g.setAttribute('transform', `translate(${(d * (24 * e + 3 * seg(t, 2.6, 4.8))).toFixed(2)} 0)`); g.style.opacity = e > 0 ? 1 : 0; });
      marks.forEach((m, i) => { const at = i / marks.length; m.style.opacity = pen > at ? 1 - seg(t, 1.7, 2) : 0; });
      fill.style.transform = `translateY(${(1 - out(seg(t, 1.55, 2.1))) * 100}%)`; op(fill, t > 1.55 ? 1 : 0);
      ph.style.clipPath = `inset(0 0 ${(1 - inOut(seg(t, 2.0, 2.75))) * 100}% 0)`; op(ph, t > 2 ? 1 : 0);
      const i1 = out(seg(t, 1.25, 1.95)); op(im, seg(t, 1.25, 1.45)); wd(im, lerp(62, 112, i1)); im.style.transform = `translateX(${(1 - i1) * -8}vw)`;
      const i2 = out(seg(t, 2.6, 3.2)); op(yrs, i2); yrs.style.transform = `translateY(${(1 - i2) * 30}px)`;
      roles.forEach(r => { [...r.children].filter(c => c.tagName !== 'BR').forEach((s, k) => {
        if (s.tagName === 'U') { s.style.transform = `scale(${pop(seg(t, 3.05, 3.4))})`; return; }
        const r1 = out(seg(t, 1.95 + k * .08, 2.65 + k * .08)); s.style.transform = `translateY(${(1 - r1) * 60}%)`; s.style.opacity = seg(t, 1.95 + k * .08, 2.1 + k * .08); wd(s, lerp(62, small ? 100 : 108, r1)); }); });
      if (T < WHAT - .1) from2 = mid(dots2[0]);
    }

    /* 3. What I make: five full-screen cards */
    mks.forEach((m, i) => {
      const a = WHAT + i * EACH, t = T - a, on = t > -.25 && t < EACH + .4; op(m, on ? 1 : 0); if (!on) return;
      const e = inOut(seg(t, -.25, .3));
      if (!i) iris(m, e, from2); else m.style.clipPath = i % 2 ? `inset(${(1 - e) * 100}% 0 0 0)` : `inset(0 0 0 ${(1 - e) * 100}%)`;
      const w = q2(m, '.mw'), cs = m.cs || (m.cs = $$('.mc', m)), k = out(seg(t, -.02, .5)), g = seg(t, EACH - .3, EACH + .2);
      wd(w, lerp(62, small ? 92 : 108, k)); w.style.transform = `translateY(${(1 - k) * 50}%)`; q2(m, '.mkt').style.transform = `translateY(${-g * g * 6}vh)`;   // on the way out both lines move together
      cs.forEach((c, j) => { const kj = j ? out(seg(t, .08, .58)) : k, d = j ? -1 : 1;    // a second card comes in from the other side
        c.style.transform = `perspective(1400px) translateY(${((1 - kj) * 46 - g * g * 14).toFixed(2)}vh) rotateY(${((1 - kj) * -26 - (cs.length > 1 ? 5 : 7)).toFixed(2)}deg) rotateZ(${(((1 - kj) * 9 - (cs.length > 1 ? 1.4 : 2)) * d).toFixed(2)}deg)`; });
    });

    /* 4. How I make it: a spark runs along the curve */
    const e4 = inOut(seg(T, HOWAT - .3, HOWAT + .3)); op(how, e4 > 0 && T < OUT + .7 ? 1 : 0);
    if (e4 > 0 && T < OUT + .7) {
      how.style.clipPath = e4 < 1 ? `inset(${(1 - e4) * 100}% 0 0 0)` : 'none';
      const t = T - HOWAT - .15, s = H / 900, raw = clamp(t / STEP, 0, HOW.length - 1 + .001), n = Math.floor(raw), u = n + inOut(seg(raw - n, .42, 1));
      const first = out(seg(t, -.2, .5)), i = Math.min(Math.floor(u), HOW.length - 2), f = u - i;
      const B = (a, b, c, d) => (1 - f) ** 3 * a + 3 * (1 - f) ** 2 * f * b + 3 * (1 - f) * f * f * c + f ** 3 * d;
      const x = B(i * SP, i * SP + SP * .55, (i + 1) * SP - SP * .55, (i + 1) * SP) - (1 - first) * 500, y = B(YS(i), YS(i), YS(i + 1), YS(i + 1)) - 0;
      const cam = small ? .5 : lerp(.36, .6, u / (HOW.length - 1));
      world.setAttribute('transform', `translate(${(W * cam - x * s).toFixed(1)} ${(H * .5 - 470 * s).toFixed(1)}) scale(${s.toFixed(4)})`);
      spark.setAttribute('cx', x); spark.setAttribute('cy', y); spark.setAttribute('r', 13 + 5 * Math.sin(T * 9)); rcr.setAttribute('width', Math.max(0, x + 4000));
      const h1 = out(seg(t, -.1, .5)); op(hh, h1); wd(hh, lerp(62, 108, h1));
      sts.forEach((g, k) => { const l = clamp((u - k + .42) / .42), a = $('.art', g); g.style.opacity = lerp(.22, 1, l); $$('path', a).forEach((p, j) => { p.style.strokeDashoffset = 1 - inOut(clamp(l * 1.9 - j * .06)); }); $('.kd', g).style.fill = l > .9 ? 'var(--champ)' : 'var(--night)'; });
      if (T < OUT) from3 = mid(spark);
    }

    /* 5. The spark fills the screen, then lifts to show the reels */
    const e5 = inOut(seg(T, OUT - .05, OUT + .5)); op(flash, e5); if (e5) iris(flash, e5, from3);
    const lift = inOut(seg(T, OUT + .5, END)); root.style.clipPath = lift ? `inset(0 0 ${(lift * 100).toFixed(2)}% 0)` : 'none';
  };
  // Called on every frame, also while the scroll rests, so the clips always run. Each clip starts from its first frame.
  const roll = T => mks.forEach((m, i) => { const near = !calm && T > WHAT + i * EACH - .35 && T < WHAT + (i + 1) * EACH + .4;
    $$('video', m).forEach(v => { if (near) { if (!v.near) v.currentTime = 0; if (v.paused && !v.wait) { v.wait = true; v.play().catch(() => {}).finally(() => { v.wait = false; }); } } else if (!v.paused) v.pause(); v.near = near; }); });
  const q2 = (m, s) => m[s] || (m[s] = $(s, m));
  const stop = () => { root.style.visibility = 'hidden'; root.style.clipPath = 'inset(0 0 100% 0)'; qq('.pl').forEach(p => { p.style.visibility = 'hidden'; }); vids.forEach(v => { v.pause(); v.near = false; }); };
  const show = () => { root.style.visibility = 'visible'; };
  const prime = () => [WHO - .2, WHAT - .15, OUT - .05].forEach(draw);   // measures where each scene opens from
  return { draw, roll, stop, show, prime, END, WHAT, HOWAT, OUT, REVEAL: OUT + .5, light: T => (T > WHAT + 3 * EACH + .05 && T < WHAT + 4 * EACH - .05) || (T > OUT + .4 && T < OUT + .95) };
})();
