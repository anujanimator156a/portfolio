{
/* Content lists (films, work, services, jobs) and the player live in data.js */
/* ---------- Render lists ---------- */
$('#jobs').innerHTML = [...JOBS].reverse().map(j => `<article><header><h4>${j.full || j.co}</h4><p class="wh">${j.when}</p></header><div><h4>${j.role}</h4><p>${j.sum}</p><ul>${j.did.map(d => `<li>${d}</li>`).join('')}</ul>${j.best ? `<button class="best" type="button" data-best="${j.best}">Best project: ${(FILMS[j.best] || DESIGNS[j.best]).name}</button>` : ''}</div></article>`).join('');
$('#jobs').onclick = e => { const b = e.target.closest('[data-best]'); if (b) FILMS[b.dataset.best] ? play(b.dataset.best) : show(b.dataset.best); };
const slide = (v, i) => {                                          // one service: its name, what it is, one piece of work
  const id = v.pick[0], film = !!FILMS[id], ar = film ? shape(id) : DESIGNS[id].ar, all = `See all ${count(v)}`;
  const box = `class="shot" style="--ar:${ar.toFixed(4)}"`;
  return `<article class="proj ${ar > 1.2 ? 'land' : ar > .9 ? 'sq' : ''}" style="--bg:${v.bg};--fg:${v.fg};z-index:${i + 1}"><div class="in">
    <div><h2>${v.name.split(' ').map(w => `<span>${w}</span>`).join(' ')}</h2><p class="d">${v.intro}</p>
    <div class="acts"><a class="btn" href="${v.slug}.html">${all}</a>${film ? `<button class="btn ghost" type="button" data-play="${id}"><svg viewBox="0 0 14 16" aria-hidden="true"><path d="M0 0l14 8-14 8z"/></svg>Watch this one</button>` : ''}</div></div>
    ${film ? `<button ${box} type="button" data-play="${id}" aria-label="Watch ${FILMS[id].name}"><video muted loop playsinline preload="none" poster="work/${id}.jpg" data-src="work/${id}-loop.mp4" style="${fit(id)}"></video></button>`
    : `<a ${box} href="${v.slug}.html" aria-label="${all}, ${v.name}">${v.pick.map((d, k) => `<img src="img/design/${d}.webp" alt=""${k ? '' : ' class="was"'}>`).join('')}</a>`}
  </div></article>`;
};
$('#room').innerHTML = SERVICES.map(slide).join('') + `<div class="dots">${SERVICES.map((v, i) => `<button type="button" data-go="${i}" aria-label="${v.name}"><i></i></button>`).join('')}</div>`;
if (!calm) setInterval(() => {                                    // still designs change every two seconds
  const s = $('.proj.live a.shot'); if (!s || document.hidden) return;
  const im = [...s.children], on = Math.max(0, im.findIndex(e => e.classList.contains('cur')));
  im.forEach((e, k) => e.className = k === on ? 'was' : k === (on + 1) % im.length ? 'cur' : '');
}, 2200);
$('.work').style.height = `${SERVICES.length * 105 + 30}vh`;

let W, H, dirty = true;

/* ---------- Timeline curve under the opening film ---------- */
const track = $('#track'), tp = $('#tpath'), td = $('#tdone'), th = $('#thead');
let tlen = 0;
const buildTrack = () => {
  const w = track.clientWidth, n = 5, y = i => i % 2 ? 12 : 52, x = i => i * w / n;
  let d = `M0 ${y(0)}`, k = '';
  for (let i = 0; i <= n; i++) {
    if (i) { const m = (x(i) - x(i - 1)) * .55; d += `C${x(i - 1) + m} ${y(i - 1)} ${x(i) - m} ${y(i)} ${x(i)} ${y(i)}`; }
    k += `<rect x="-5" y="-5" width="10" height="10" transform="translate(${x(i)} ${y(i)}) rotate(45)"/>`;
  }
  tp.setAttribute('d', d); td.setAttribute('d', d); $('#tkeys').innerHTML = k;
  tlen = td.getTotalLength(); td.style.strokeDasharray = tlen;
};

const size = () => {
  W = innerWidth; H = innerHeight;
  buildTrack(); Hero.size(); if (INTRO) Story.prime(); dirty = true;
};

/* ---------- Scroll loop ---------- */
const film = $('#film'), title = $('#title'), heroCv = $('#hero'), HERO = 1.4, work = $('#services'), projs = $$('.proj'), dots = $$('.dots button'), dotBox = $('.dots');
const big = $('#big'), years = $('#years');
const pos = el => { const r = el.getBoundingClientRect(); return -r.top / (r.height - H); };
const roomEl = $('#room');
const nav = $('.nav'), secs = $$('main > section');
let top = 0, navCol = '', lastY = 0;
const hud = $('.hud');
let cur = scrollY, then = performance.now(), wp = -1;

const room = p => {
  const n = SERVICES.length, P = p * (n - 1 + .25), on = clamp(Math.round(P), 0, n - 1);
  projs.forEach((el, i) => {
    const t = i ? inOut(clamp((P - i + .5) / .5)) : 1, under = i < n - 1 ? inOut(clamp((P - i - .5) / .5)) : 0;
    if (t > .96) top = i;
    const vis = t > 0 && under < 1; el.style.visibility = vis ? 'visible' : 'hidden';
    const v = $('video', el), near = p > -.6 && Math.abs(P - i) < 1.4;
    el.classList.toggle('live', near && vis);
    if (v) {
    if (near && !v.src) v.src = v.dataset.src;
    if (near && vis && p < 1.2 && !calm && !player.open) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause();
    }
    if (!vis) return;
    el.style.clipPath = t < 1 ? `inset(${((1 - t) * 100).toFixed(2)}% 0 0 0)` : 'none';
    $('.in', el).style.transform = `translate3d(0,${((1 - t) * 34 - under * 22).toFixed(2)}vh,0)`;
    $('h2', el).style.fontStretch = `${lerp(62, 112, i ? out(clamp((P - i + .34) / .5)) : 1).toFixed(1)}%`;
  });
  dots.forEach((b, i) => b.classList.toggle('on', i === on));
  dotBox.style.color = SERVICES[on].fg;
};

const tick = now => {
  const dt = Math.min(.05, (now - then) / 1000); then = now;
  cur = calm ? scrollY : lerp(cur, scrollY, 1 - Math.exp(-dt * 9)); if (Math.abs(cur - scrollY) < .3) cur = scrollY;
  const lag = cur - scrollY;                                      // eased offset for scrubbed sections

  const raw = -film.getBoundingClientRect().top + lag, px = raw - H * INTRO, hh = clamp(px / (H * HERO)), hp = hh > .995 ? 1 : hh;   // intro first, then the hero
  if (fontsIn && hello < HOLD) hello = Math.min(HOLD, hello + dt);  // "Hello." types itself, the scroll plays the rest
  const T = INTRO ? Math.max(hello, sceneTime(raw / H)) : Story.END, now1 = T < Story.END;
  if (now1 !== telling) { telling = now1; $('#title').inert = telling; skip.textContent = telling ? 'Skip intro' : 'Replay intro'; if (telling) Story.show(); else { Story.stop(); dirty = true; } }
  if (telling && (T !== clock || dirty)) {
    Story.draw(T); dirty = false;
    const k = clamp(T / Story.REVEAL), pt = tp.getPointAtLength(tlen * k); td.style.strokeDashoffset = tlen * (1 - k); th.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(45)`);
    $('#tc').textContent = `00:${String(Math.floor(T)).padStart(2, '0')}:${String(Math.floor(T % 1 * 24)).padStart(2, '0')}`;
  }
  if (telling) Story.roll(T);
  clock = T; cue.classList.toggle('on', telling && hello >= HOLD && T < HOLD + .25);
  const open = !telling || clock >= Story.REVEAL;                 // the reels start as the intro lifts
  if (open && !shown) { shown = true; shownAt = now; Hero.again(); } else if (!open) shown = false;
  heroCv.style.pointerEvents = open ? '' : 'none';
  const drawn = open && Hero.draw(now, hp), come = calm ? 1 : clamp((now - shownAt) / 1000 - 1.1);
  title.style.opacity = open ? come * (1 - clamp(hp * (drawn ? 6 : 1.6))) : 0;
  title.style.visibility = open && hp < .5 ? 'visible' : 'hidden'; hud.classList.toggle('early', !telling);
  film.style.visibility = hp === 1 ? 'hidden' : '';               // the work section already waits underneath
  roomEl.style.transform = hp > .8 && hp < 1 ? `translateY(${Math.min(0, scrollY - work.offsetTop)}px)` : '';   // and holds still while the hero fades
  const lit = telling && Story.light(clock); hud.classList.toggle('lt', lit && clock < Story.REVEAL + .12);
  skip.style.opacity = hp > .06 ? 0 : 1; skip.style.visibility = hp > .06 ? 'hidden' : 'visible';
  const r = work.getBoundingClientRect(), w = (-r.top + lag) / (r.height - H);
  if (w > -.6 && w < 1.3 && w !== wp) { room(clamp(w, -.5, 1.25)); wp = w; }
  else if (w <= -.6 || w >= 1.3) { if (wp !== -9) $$('video', work).forEach(v => v.pause()); wp = -9; }

  const pb = Prin.box.getBoundingClientRect(); if (pb.top < H && pb.bottom > 0) Prin.roll((-pb.top + lag) / (pb.height - H));
  const yb = years.getBoundingClientRect(); if (yb.top < H && yb.bottom > 0) career(clamp((-yb.top + lag) / (yb.height - H)), now);

  const br = big.getBoundingClientRect();
  if (br.top < H && br.bottom > 0) big.style.fontStretch = `${lerp(62, 118, out(clamp((H - br.top) / (H * .8)))).toFixed(1)}%`;

  // nav takes the text colour of whatever sits under it
  const at = secs.findLast(e => e.getBoundingClientRect().top <= 30) || secs[0];
  const col = at === work ? SERVICES[top].fg : at.matches('.about') && $('.cv').getBoundingClientRect().top <= 30 || lit ? '#2b0c18' : '#fbf8f6';
  if (col !== navCol) nav.style.color = navCol = col;
  if (Math.abs(scrollY - lastY) > 6) { nav.classList.toggle('off', scrollY > lastY && at !== film && at !== work && at !== years && at !== Prin.box); lastY = scrollY; }

  lane(now, dt);
  requestAnimationFrame(tick);
};

/* ---------- Eight years: one shape that turns into whatever I was making ---------- */
const SHAPES = {                                                  // width, height (of 100), corner radius, tilt
  book: [50, 70, 3, -5], post: [68, 68, 7, 3], square: [74, 74, 5, -2], chart: [100, 62, 5, 0], wide: [104, 59, 4, 0], laptop: [100, 62, 6, 0], phone: [45, 80, 6, 4]
};
const DRAWN = {                                                   // l = line, k = gold line, c = gold fill, f = rose fill, go = draws itself, mv = floats
  book: '<svg viewBox="0 0 100 140"><path d="M12 0V140" class="l"/><path d="M26 34H82M26 48H66" class="k"/><circle cx="54" cy="92" r="20" class="c"/><path d="M34 92C46 70 62 114 74 92" class="l"/></svg>',
  post: '<svg viewBox="0 0 100 100"><circle cx="16" cy="15" r="6" class="c"/><path d="M28 15H58" class="k"/><path d="M8 30H92V76H8Z" class="l"/><path d="M8 70L34 46L52 62L66 50L92 72" class="l"/><path d="M10 88H46" class="k"/><path d="M80 83c-4-5-10 0-5 5l5 5 5-5c5-5-1-10-5-5" class="c"/></svg>',
  square: '<svg viewBox="0 0 100 100"><path d="M14 100C14 78 28 70 44 70S74 78 74 100Z" class="f"/><g class="mv"><circle cx="44" cy="44" r="19" class="l w"/><path d="M25 42C24 20 64 18 63 42C56 38 54 32 50 30C44 36 34 38 25 42Z" class="c"/><path d="M37 46V48M52 46V48M38 54C42 58 48 58 51 54" class="l"/></g><path d="M66 8H94V28H80L73 35V28H66Z" class="l"/><path d="M73 16H88M73 22H82" class="l"/></svg>',
  chart: '<svg viewBox="0 0 160 100"><path d="M20 84H142" class="l"/><g class="bars"><path d="M36 84V62"/><path d="M62 84V48"/><path d="M88 84V56"/><path d="M114 84V26"/></g><path d="M30 50C60 50 70 18 126 12" pathLength="1" class="k go"/></svg>',
  wide: '<svg viewBox="0 0 178 100"><path d="M18 88H98M22 80H94M26 40H90L58 16ZM34 46V76M50 46V76M66 46V76M82 46V76" class="l"/><g class="mv"><circle cx="138" cy="34" r="19" class="c"/><path d="M131 26H146M131 32H146M133 26C146 26 146 38 133 38L143 46" class="l" style="stroke:var(--wine)"/></g><path d="M112 88C126 88 130 66 142 72S158 66 166 60" pathLength="1" class="k go"/></svg>',
  laptop: '<svg viewBox="0 0 160 100"><path d="M8 6H152V62H8Z" class="l"/><path d="M70 22L94 34L70 46Z" class="c"/><path d="M8 78H152M8 92H152" class="l"/><path d="M20 78H64" class="k"/><path d="M52 92H124" pathLength="1" class="k go"/></svg>',
  phone: '<svg viewBox="0 0 90 160"><path d="M32 4H58" class="l"/><circle cx="42" cy="70" r="24" class="f"/><path d="M35 57L56 70L35 83Z" class="c"/><path d="M80 92c-4-5-10 0-5 5l5 5 5-5c5-5-1-10-5-5" class="c mv"/><path d="M75 116H85M75 122H85" class="l"/><path d="M4 128H52M4 140H36" class="k"/><path d="M4 156H86" class="l"/><path d="M4 156H86" pathLength="1" class="k go"/></svg>'
};
const morph = $('#morph'), yinfo = $('#yinfo'), ytl = $('#ytl'), yr = $('#yr');
morph.innerHTML = JOBS.map(j => `<div class="ly">${DRAWN[j.shape]}</div>`).join('');
yinfo.innerHTML = JOBS.map(j => `<article><p class="made">${j.made}</p><p class="ro">${j.role}</p><p>${j.full || j.co}, ${j.when}</p></article>`).join('');
const MON = 'JanFebMarAprMayJunJulAugSepOctNovDec', mon = t => { const [m, y] = t.split(' '); return y * 12 + MON.indexOf(m) / 3; };
const spent = w => { const [a, b] = w.split(' – '); if (b === 'Present') return 'Current job'; const n = mon(b) - mon(a) + 1, y = Math.floor(n / 12), m = n % 12; return [y && `${y} year${y > 1 ? 's' : ''}`, m && `${m} month${m > 1 ? 's' : ''}`].filter(Boolean).join(' '); };
const span = w => { const [a, b] = w.split(' – ').map(t => t.split(' ').pop()); return b === 'Present' ? `<b>${a}</b><em> – now</em>` : a === b ? `<b>${a}</b>` : `<b>${a}</b><em> – ${b}</em>`; };
ytl.innerHTML = '<div class="ln0"><i></i></div>' + JOBS.map((j, k) => `<button type="button" data-k="${k}" aria-label="${j.full || j.co}, ${j.when}"><u></u><span class="sy">${span(j.when)}</span><span class="sc0">${j.co}</span><span class="sd">${spent(j.when)}</span></button>`).join('');
const lys = $$('.ly', morph), arts = $$('article', yinfo), stops = $$('button', ytl), run = $('.ln0 i', ytl);
ytl.onclick = e => { const t = e.target.closest('button'); if (t) scrollTo({ top: years.offsetTop + (years.offsetHeight - innerHeight) * ((+t.dataset.k + .4) / JOBS.length / 1.04), behavior: calm ? 'auto' : 'smooth' }); };
const career = (p, now) => {
  const n = JOBS.length, u = clamp(p * 1.04, 0, 1) * n, i = Math.min(n - 1, Math.floor(u)), f = clamp(u - i), J = JOBS[i], N = JOBS[Math.min(n - 1, i + 1)];
  const go = i < n - 1 ? inOut(clamp((f - .78) / .22)) : 0, year = lerp(lerp(J.from, J.to, clamp(f / .78)), N.from, go), a = SHAPES[J.shape], b = SHAPES[N.shape], S = a.map((v, k) => lerp(v, b[k], go));
  const sq = Math.sin(go * Math.PI), float = calm ? 0 : Math.sin(now / 1100) * 1.2, act = go > .5 ? i + 1 : i;
  morph.style.width = `${S[0]}%`; morph.style.height = `${S[1]}%`; morph.style.borderRadius = `${S[2] * .22}em`; morph.style.transform = `translate(-50%,-50%) translateY(${float.toFixed(2)}%) rotate(${(S[3] + sq * 14).toFixed(2)}deg) scale(${1 - sq * .16},${1 + sq * .05})`;
  lys.forEach((l, k) => { const v = k === i ? 1 - clamp(go * 2.2) : k === i + 1 ? clamp(go * 2.2 - 1.2) : 0; l.style.opacity = v; });
  arts.forEach((x, k) => { const on = k === act, q = on ? (k === i ? 1 - clamp(go * 2) : clamp(go * 2 - 1)) : 0, m = $('.made', x); x.style.opacity = q; x.style.visibility = q ? 'visible' : 'hidden'; m.style.fontStretch = `${lerp(62, 104, out(q)).toFixed(1)}%`; x.style.transform = `translateY(${((1 - q) * (k === i ? -24 : 24)).toFixed(1)}px)`; });
  stops.forEach((t, k) => { t.classList.toggle('on', k === act); t.classList.toggle('past', k < act); });
  run.style.transform = `scaleX(${((i + (i < n - 1 ? clamp(f / .89) : clamp(f / .6))) / n).toFixed(4)})`; yr.textContent = Math.min(2026, Math.floor(year));
};

/* ---------- Curve playground ---------- */
const PRE = { Linear: [.25, .25, .75, .75], Smooth: [.65, 0, .35, 1], Snap: [.1, .9, .2, 1], Heavy: [.9, 0, .25, 1], Overshoot: [.3, 0, .3, 1.45] };
let c = [...PRE.Heavy], phase = 0;
const G = (x, y) => [50 + x * 300, 350 - y * 300];
const bez = (a, b, t) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
const ease = x => { let lo = 0, hi = 1, t = x; for (let i = 0; i < 22; i++) { t = (lo + hi) / 2; bez(c[0], c[2], t) < x ? lo = t : hi = t; } return bez(c[1], c[3], t); };
$('#presets').innerHTML = Object.keys(PRE).map(k => `<button type="button">${k}</button>`).join('');
const GHOSTS = 11, laneEl = $('#lane');
laneEl.innerHTML = '<i></i>'.repeat(GHOSTS) + '<img src="img/lane.jpg" alt="">';
const ghosts = $$('i', laneEl), phone = $('img', laneEl), H1 = $('#h1'), H2 = $('#h2');
const laneX = v => { const g = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5; return lerp(g, laneEl.clientWidth - phone.offsetWidth - g, .1 + v * .8); };
const drawCurve = () => {
  const [ax, ay] = G(c[0], c[1]), [bx, by] = G(c[2], c[3]);
  $('#ease').setAttribute('d', `M50 350C${ax} ${ay} ${bx} ${by} 350 50`);
  $('#arm1').setAttribute('d', `M50 350L${ax} ${ay}`); $('#arm2').setAttribute('d', `M350 50L${bx} ${by}`);
  H1.setAttribute('transform', `translate(${ax} ${ay})`); H2.setAttribute('transform', `translate(${bx} ${by})`);
  H1.setAttribute('aria-valuenow', Math.round(c[0] * 100)); H2.setAttribute('aria-valuenow', Math.round(c[2] * 100));
  H1.setAttribute('aria-valuetext', `x ${c[0].toFixed(2)}, y ${c[1].toFixed(2)}`); H2.setAttribute('aria-valuetext', `x ${c[2].toFixed(2)}, y ${c[3].toFixed(2)}`);
  $$('#presets button').forEach(b => b.setAttribute('aria-pressed', PRE[b.textContent].every((v, i) => Math.abs(v - c[i]) < .005)));
  ghosts.forEach((g, i) => g.style.transform = `translate3d(${laneX(ease(i / (GHOSTS - 1)))}px,0,0)`);
};
const place = x => {
  const v = ease(x), [dx, dy] = G(x, v);
  $('#dot').setAttribute('cx', dx); $('#dot').setAttribute('cy', dy);
  phone.style.transform = `translate3d(${laneX(v)}px,0,0)`;
};
const lane = (now, dt) => {
  const r = laneEl.getBoundingClientRect(); if (r.top - H * .9 > H || r.bottom < 0) return;
  if (calm) return;
  phase = (phase + dt / 3.6) % 1;                                 // out, hold, back, hold
  const q = phase * 2, half = q % 1, m = clamp(half / .72);
  place(q < 1 ? m : 1 - m);
};
$('#presets').onclick = e => {
  const to = PRE[e.target.textContent]; if (!to) return;
  const from = [...c], t0 = performance.now(); phase = 0;
  const go = n => { const t = calm ? 1 : clamp((n - t0) / 450); c = from.map((v, i) => lerp(v, to[i], out(t))); if (t === 1) c = [...to]; drawCurve(); if (t < 1) requestAnimationFrame(go); };
  requestAnimationFrame(go);
};
[[H1, 0], [H2, 2]].forEach(([h, o]) => {
  const set = (x, y) => { c[o] = clamp(x); c[o + 1] = clamp(y, -.35, 1.45); drawCurve(); if (calm) place(1); };
  h.onpointerdown = e => { h.setPointerCapture(e.pointerId); e.preventDefault(); h.focus({ preventScroll: true }); };
  h.onpointermove = e => {
    if (!h.hasPointerCapture(e.pointerId)) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($('#graph').getScreenCTM().inverse());
    set((p.x - 50) / 300, (350 - p.y) / 300);
  };
  h.onkeydown = e => {
    const d = { ArrowLeft: [-.05, 0], ArrowRight: [.05, 0], ArrowUp: [0, .05], ArrowDown: [0, -.05] }[e.key];
    if (d) { e.preventDefault(); set(c[o] + d[0], c[o + 1] + d[1]); }
  };
});

/* ---------- Player, jumps ---------- */
$('#room').addEventListener('click', e => {
  const p = e.target.closest('[data-play]'), g = e.target.closest('[data-go]');
  if (p) { play(p.dataset.play); $$('video', work).forEach(v => v.pause()); }
  if (g) scrollTo({ top: work.offsetTop + (work.offsetHeight - H) * (+g.dataset.go / (SERVICES.length - 1 + .25)), behavior: calm ? 'auto' : 'smooth' });
});
player.addEventListener('close', () => { wp = -1; });

/* ---------- Opening film: the scroll is its playhead ---------- */
const skip = $('#skip'), cue = $('#cue'), HOLD = 2.62;            // HOLD = where "Hello." waits for the first scroll
const BEATS = calm ? [[0, 0]] : [[0, HOLD], [2, Story.WHAT - .3], [6.5, Story.HOWAT - .3], [9.6, Story.OUT - .05], [10.5, Story.END]];   // [screens scrolled, seconds of film]
const INTRO = BEATS[BEATS.length - 1][0];
const sceneTime = v => { const i = BEATS.findIndex(b => b[0] > v); if (i < 0) return Story.END; if (!i) return 0; const [a, s] = BEATS[i - 1], [b, e] = BEATS[i]; return v <= 0 ? 0 : lerp(s, e, (v - a) / (b - a)); };
let telling = null, clock = -1, hello = scrollY > 60 ? HOLD : 0, shown = false, shownAt = -1e6, fontsIn = false;
film.style.setProperty('--len', INTRO + HERO + 1);
const door = Object.assign(document.createElement('canvas'), { width: 8, height: 8 }); { const c = door.getContext('2d'); c.fillStyle = SERVICES[0].bg; c.fillRect(0, 0, 8, 8); }
const jump = y => { scrollTo({ top: y, behavior: 'instant' }); cur = scrollY; };
skip.onclick = () => { if (telling) jump(film.offsetTop + H * INTRO + 1); else { hello = 0; jump(0); } };
Promise.race([document.fonts.load('800 100px Archivo').catch(() => {}), new Promise(r => setTimeout(r, 1800))]).then(() => { fontsIn = true; if (INTRO) { Story.prime(); dirty = true; } });
if (location.hash.length > 1) $(location.hash)?.scrollIntoView();  // the page just grew: go to the linked section again

const ro = new ResizeObserver(() => { size(); drawCurve(); }); ro.observe(document.documentElement);
size(); drawCurve(); place(calm ? 1 : 0);
document.fonts?.ready.then(() => { dirty = true; });
Hero.start(heroCv, { stage: $('.film .stage'), door, still: calm, onPlay: play, onReady: () => film.classList.add('gl'), onFail: () => { film.classList.remove('gl'); heroCv.hidden = true; } });
requestAnimationFrame(tick);
}

/* The sun and rings behind the About photo open when they come into view. */
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }, { threshold: .35 }).observe($('.me'));
