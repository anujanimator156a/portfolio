/* ============================================================
   Design principles: one small poster, fixed one rule at a time.
   The scroll plays each step. The round handle, or the arrow keys, plays it by hand.
   ============================================================ */
const PRINCIPLES = [
  { name: 'Hierarchy', h: 'Say one thing first.', p: 'When every line is the same size, nobody knows where to look. Let the name grow and the rest step back.' },
  { name: 'Alignment', h: 'Find the line.', p: 'Things that start in different places look like a mistake. One shared edge looks like a plan.' },
  { name: 'Contrast', h: 'Turn it up.', p: 'Pale on pale gets scrolled past. Dark on light gets read, even on a small phone in the sun.' },
  { name: 'Space', h: 'Leave some air.', p: 'Empty space is not wasted. It shows which things belong together and gives each one room.' },
  { name: 'Balance', h: 'Even the weight.', p: 'A title at the top left needs something heavy at the bottom right. Now the eye travels through the whole poster.' }
];
const Prin = (() => {
  const box = document.querySelector('#principles'), svg = box.querySelector('svg'), q = s => svg.querySelector(s), n = PRINCIPLES.length;
  const L = 60, R = 340, TOP = 10, BOT = 383;                     // the poster's edges inside the drawing
  /* where everything sits after each step: [x, y, size]. m = margin, k = 0 pale colours, 1 full contrast */
  const POSES = [
    { t: [124, 56, 17], s: [76, 84, 16], d: [146, 112, 16], b: [98, 128, 1.1], a: [156, 186, .95], m: 12, k: 0 },
    { t: [96, 80, 58], s: [76, 102, 13], d: [118, 121, 11], b: [86, 134, 1], a: [156, 186, 1], m: 12, k: 0 },
    { t: [72, 80, 58], s: [72, 102, 13], d: [72, 121, 11], b: [72, 134, 1], a: [72, 186, 1], m: 12, k: 0 },
    { t: [72, 80, 58], s: [72, 102, 13], d: [72, 121, 11], b: [72, 134, 1], a: [72, 186, 1], m: 12, k: 1 },
    { t: [88, 92, 58], s: [88, 118, 13], d: [88, 137, 11], b: [88, 327, 1], a: [88, 164, .8], m: 28, k: 1 },
    { t: [88, 92, 58], s: [88, 118, 13], d: [88, 137, 11], b: [88, 327, 1], a: [180, 196, 1.1], m: 28, k: 1 }
  ];
  const INK = { bg: ['#8f5a62', '#fbf8f6'], t: ['#d6adb1', '#3d0a1f'], s: ['#d0a5aa', '#6b3347'], b: ['#a06c74', '#9a2c4a'], bt: ['#d0a5aa', '#fbf8f6'], a1: ['#a3727a', '#9a2c4a'], a2: ['#b0828a', '#f1cdc6'], sun: ['#c1969b', '#edb878'], hill: ['#97636b', '#3d0a1f'] };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (k, v) => rgb(INK[k][0]).map((c, i) => Math.round(lerp(c, rgb(INK[k][1])[i], v)));
  const css = c => `rgb(${c})`, lum = c => { const [r, g, b] = c.map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, r) => r - p); return (x + .05) / (y + .05); };

  svg.innerHTML = `<g class="grid"><path d="M0 10H400M0 103H400M0 196.500H400M0 290H400M0 383H400M20 -8V400M110 -8V400M200 -8V400M290 -8V400M380 -8V400"/></g>
    <clipPath id="pclip"><rect x="${L}" y="${TOP}" width="${R - L}" height="${BOT - TOP}" rx="5"/></clipPath>
    <clipPath id="aclip"><path d="M14 170V62A46 46 0 0 1 106 62V170Z"/></clipPath>
    <g clip-path="url(#pclip)"><rect id="pbg" x="${L}" y="${TOP}" width="${R - L}" height="${BOT - TOP}"/>
      <g id="pa"><path data-c="a1" d="M0 170V60A60 60 0 0 1 120 60V170Z"/><path data-c="a2" d="M14 170V62A46 46 0 0 1 106 62V170Z"/><g clip-path="url(#aclip)"><circle data-c="sun" cx="60" cy="92" r="27"/><path data-c="hill" d="M0 138C30 112 52 116 72 132S104 132 124 116V172H0Z"/></g></g>
      <text id="pt" class="x8" data-c="t">Jaipur</text><text id="ps" class="x6" data-c="s">Golden hour in the pink city</text><text id="pd" class="x6" data-c="s">1 Nov to 28 Feb</text>
      <g id="pb"><rect data-c="b" width="86" height="28" rx="6"/><text class="x7" data-c="bt" x="43" y="18.500" text-anchor="middle">Plan a trip</text></g></g>
    <g class="guide">${[1, 2, 3].map(i => `<g class="ord"><circle r="12"/><text y="5" text-anchor="middle">${i}</text></g>`).join('')}</g>
    <g class="guide"><path id="gline"/></g><g class="guide"></g><g class="guide"><path id="gair" fill-rule="evenodd"/></g>
    <g class="guide"><path id="gbal"/><rect id="gb1" class="key" x="-6" y="-6" width="12" height="12"/><rect id="gb2" class="key" x="-6" y="-6" width="12" height="12"/></g>
    <path class="arm" d="M${L} 424H${R}"/><path class="ease" id="pfill"/>
    <rect class="key" x="${L - 7}" y="417" width="14" height="14" transform="rotate(45 ${L} 424)"/><rect class="key" x="${R - 7}" y="417" width="14" height="14" transform="rotate(45 ${R} 424)"/>
    <text class="lab" x="${L}" y="460" text-anchor="middle">Before</text><text class="lab" x="${R}" y="460" text-anchor="middle">After</text><text class="lab read" id="pread" x="200" y="460" text-anchor="middle"></text>
    <g class="h" id="ph" tabindex="0" role="slider" aria-label="Before and after" aria-valuemin="0" aria-valuemax="100"><circle r="26"/><circle r="11"/></g>`;
  const words = box.querySelector('.pwords'), tabs = box.querySelector('.presets');
  words.innerHTML = PRINCIPLES.map(s => `<article><p class="who">${s.name}</p><h2>${s.h}</h2><p>${s.p}</p></article>`).join('');
  tabs.innerHTML = PRINCIPLES.map(s => `<button type="button">${s.name}</button>`).join('');
  box.style.height = `${n * 105 + 100}vh`;
  const arts = [...words.children], btns = [...tabs.children], guides = [...svg.querySelectorAll('.guide')], paint = [...svg.querySelectorAll('[data-c]')], h = q('#ph');
  const set = (el, [x, y, s]) => el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`);
  let step = 0, val = 0, hand = null, last = -1, drawn = '';

  const draw = (i, v, fade) => {                                  // step, how far it has played, how visible its words are
    const key = [i, v.toFixed(4), fade.toFixed(3)].join(); if (key === drawn) return; drawn = key; step = i; val = v;
    const A = POSES[i], B = POSES[i + 1], at = k => A[k].map((x, j) => lerp(x, B[k][j], v)), k = lerp(A.k, B.k, v), m = lerp(A.m, B.m, v);
    const t = at('t'), s = at('s'), d = at('d'), b = at('b'), a = at('a');
    [['#pt', t], ['#ps', s], ['#pd', d]].forEach(([id, p]) => set(q(id), [p[0], p[1], p[2] / 100])); set(q('#pb'), b); set(q('#pa'), a);
    q('#pbg').style.fill = css(mix('bg', k)); paint.forEach(e => e.style.fill = css(mix(e.dataset.c, k)));
    const g = clamp(v * 3) * fade; guides.forEach((e, j) => e.style.opacity = j !== i ? 0 : j === n - 1 ? Math.sin(v * Math.PI) * fade : g);   // the last guide leaves, so the finished poster stays clean
    svg.querySelectorAll('.ord').forEach((e, j) => e.setAttribute('transform', `translate(34 ${[t[1] - t[2] * .34, s[1] - 1, b[1] + 14][j].toFixed(1)}) scale(${out(clamp(v * 3 - j * .6)).toFixed(3)})`));
    q('#gline').setAttribute('d', `M${B.t[0] - 5} ${lerp(BOT, -6, v)}V398`);
    q('#gair').setAttribute('d', `M${L} ${TOP}H${R}V${BOT}H${L}ZM${L + m} ${TOP + m}H${R - m}V${BOT - m}H${L + m}Z`);
    const p1 = [150, 72], p2 = [a[0] + 60 * a[2], a[1] + 92 * a[2]]; q('#gbal').setAttribute('d', `M${p1}L${p2}`);
    q('#gb1').setAttribute('transform', `translate(${p1}) rotate(45)`); q('#gb2').setAttribute('transform', `translate(${p2}) rotate(45)`);
    q('#pfill').setAttribute('d', `M${L} 424H${lerp(L, R, v)}`); h.setAttribute('transform', `translate(${lerp(L, R, v)} 424)`);
    const edges = new Set([t, s, d, b, a].map(p => Math.round(p[0]))).size;
    const read = [`Title size ${Math.round(t[2])}`, `${edges} left edge${edges > 1 ? 's' : ''}`, `Contrast ${ratio(mix('bg', k), mix('t', k)).toFixed(1)} to 1`, `Margin ${Math.round(m)}`, `${Math.round((R - a[0] - 120 * a[2]) / (R - L) * 100)}% empty on the right`][i];
    q('#pread').textContent = read; h.setAttribute('aria-valuenow', Math.round(v * 100)); h.setAttribute('aria-valuetext', `${PRINCIPLES[i].name}: ${read}`);
    arts.forEach((e, j) => { const on = j === i; e.style.opacity = on ? fade : 0; e.style.visibility = on && fade > 0 ? 'visible' : 'hidden'; if (on) e.querySelector('h2').style.fontStretch = `${lerp(62, 108, out(fade)).toFixed(1)}%`; });
    btns.forEach((e, j) => e.setAttribute('aria-pressed', j === i));
  };
  const roll = p => {
    const u = clamp(p) * n, i = Math.min(n - 1, Math.floor(u)), f = clamp(u - i);
    if (Math.abs(p - last) > .004) { hand = null; last = p; }     // scrolling takes over again
    const fade = calm ? 1 : Math.min(i ? clamp(f / .12) : 1, i < n - 1 ? clamp((1 - f) / .1) : 1);
    draw(i, hand ?? (calm ? 1 : inOut(clamp((f - .2) / .5))), fade);
  };
  const by = v => { hand = clamp(v); draw(step, hand, 1); };
  h.onpointerdown = e => { h.setPointerCapture(e.pointerId); e.preventDefault(); h.focus({ preventScroll: true }); };
  h.onpointermove = e => { if (h.hasPointerCapture(e.pointerId)) by((new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()).x - L) / (R - L)); };
  h.onkeydown = e => { const d = { ArrowLeft: -.05, ArrowDown: -.05, ArrowRight: .05, ArrowUp: .05, Home: -1, End: 1 }[e.key]; if (d) { e.preventDefault(); by(val + d); } };
  tabs.onclick = e => { const i = btns.indexOf(e.target); if (i >= 0) scrollTo({ top: box.offsetTop + (box.offsetHeight - innerHeight) * (i + .8) / n, behavior: calm ? 'auto' : 'smooth' }); };
  roll(0);
  return { box, roll };
})();
