/* One service page. What it shows comes from SERVICES, FILMS and DESIGNS in data.js */
{
const at = SERVICES.findIndex(s => s.slug === document.body.dataset.slug), S = SERVICES[at], N = SERVICES[(at + 1) % SERVICES.length];
const items = [...S.films.map(id => ({ id, film: true, ...FILMS[id], ar: shape(id) })), ...S.images.map(id => ({ id, ar: DESIGNS[id].ar, ...DESIGNS[id] }))];
const media = (m, big) => m.film
  ? `<video muted loop playsinline preload="none" poster="work/${m.id}.jpg" data-src="work/${m.id}-loop.mp4" style="${fit(m.id)}"></video>`
  : `<img src="img/design/${m.id}.webp" alt="${big ? '' : m.name + ', ' + m.who}" loading="${big ? 'eager' : 'lazy'}">`;

/* ---------- Fan: five pieces that open out as you scroll ---------- */
const fan = $('#fan'), same = items.filter(m => Math.abs(m.ar - items[0].ar) < .1), pool = same.length > 4 ? same : items;
const five = [3, 1, 0, 2, 4].map(i => pool[i % pool.length]);
fan.innerHTML = five.map(m => `<div style="--ar:${m.ar}">${media(m, true)}</div>`).join('');
const blades = $$('div', fan);

/* ---------- Wall: rows that always fill the width ---------- */
$('#wall').innerHTML = items.map(m => `<button type="button" data-id="${m.id}" style="--ar:${m.ar}" aria-label="${m.film ? 'Watch' : 'Open'} ${m.name}, ${m.who}"><span class="pic">${media(m)}</span><span class="cap2"><b>${m.name}</b><i>${m.who}</i></span></button>`).join('');
$('#wall').onclick = e => { const b = e.target.closest('[data-id]'); if (!b) return; const id = b.dataset.id; FILMS[id] ? play(id) : show(id); $$('video', document.querySelector('main')).forEach(v => v.pause()); };

/* justified rows: fit whole pieces in each row, then stretch the row to the full width */
const wall = $('#wall'), tiles = $$('button', wall), GAP = 14;
const lay = () => {
  const w = wall.clientWidth - parseFloat(getComputedStyle(wall).paddingLeft) * 2, small = w < 700;
  const want = small ? w * .82 : clamp(innerHeight * .74, 420, 680);
  let row = [], sum = 0; const rows = [];
  items.forEach((m, i) => { if (small && row.length && (m.ar > 1.2 || sum > 1.2)) { rows.push([row, sum]); row = []; sum = 0; } row.push(i); sum += m.ar; if (sum * want + GAP * (row.length - 1) >= w) { rows.push([row, sum]); row = []; sum = 0; } });
  if (row.length) {                                               // leftover pieces: share them with the row before
    const last = rows.pop();
    if (last && (sum * want < w * .62)) { const all = [...last[0], ...row], t = all.reduce((a, i) => a + items[i].ar, 0); let cut = 0, acc = 0; if (t * want * .62 > w) { while (acc + items[all[cut]].ar / 2 < t / 2) acc += items[all[cut++]].ar; rows.push([all.slice(0, cut), acc], [all.slice(cut), t - acc]); } else rows.push([all, t]); }
    else { if (last) rows.push(last); rows.push([row, sum]); }
  }
  rows.forEach(([r, s]) => { const h = Math.min((w - GAP * (r.length - 1)) / s, small ? 1e4 : want * 1.5); r.forEach(i => { tiles[i].style.width = `${Math.floor(h * items[i].ar * 10) / 10 - .1}px`; }); });
};
new ResizeObserver(lay).observe(wall); lay();

/* ---------- Next service ---------- */
const next = $('#next'); next.href = `${N.slug}.html`; next.style.cssText = `--bg:${N.bg};--fg:${N.fg}`;
next.innerHTML = `<span>Next</span><b>${N.name}</b>`;

/* ---------- Play only what is on screen ---------- */
const eye = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on) { if (!v.src) v.src = v.dataset.src; if (!calm && !player.open) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '120px' });
$$('main video').forEach(v => eye.observe(v));
player.addEventListener('close', () => $$('main video').forEach(v => { const r = v.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight && !calm) v.play().catch(() => {}); }));

/* ---------- Motion ---------- */
const h1 = $('h1'), words = $$('span', h1), nav = $('.nav'), big = $('b', next), t0 = performance.now();
let cur = scrollY, lastY = scrollY, then = t0;
const tick = now => {
  const dt = Math.min(.05, (now - then) / 1000); then = now; cur = calm ? scrollY : lerp(cur, scrollY, 1 - Math.exp(-dt * 9));
  const H = innerHeight, W = innerWidth, T = calm ? 9 : (now - t0) / 1000, small = W < 700;
  words.forEach((w, i) => { const e = out(clamp((T - .1 - i * .12) / 1.1)); w.style.transform = `translate3d(${(1 - e) * -8}vw,${(1 - e) * 60}%,0)`; w.style.opacity = clamp((T - .1 - i * .12) * 4); w.style.fontStretch = `${lerp(62, small ? 88 : 112, e).toFixed(1)}%`; });
  if (T > 2.4 || calm) h1.dataset.done = 1;
  const p = calm ? .6 : clamp((cur + H * .1) / (fan.offsetTop + fan.offsetHeight * .4)), op = inOut(p);
  const wide = blades.map(b => b.offsetWidth);
  blades.forEach((b, i) => {
    const d = i - 2, mid = pos => { let x = 0; for (let k = Math.min(2, pos); k < Math.max(2, pos); k++) x += (wide[k] + wide[k + 1]) / 2 + 22; return pos < 2 ? -x : x; }, e = calm ? 1 : out(clamp((T - .45 - Math.abs(d) * .1) / 1.3)), x = mid(i) * lerp(.74, 1, op);
    b.style.transform = `translate(-50%,0) translate3d(${(x * e).toFixed(1)}px,${((1 - e) * 60 - Math.sin(d * .9) * lerp(5, 0, op)).toFixed(2)}vh,${(-Math.abs(d) * lerp(190, 0, op)).toFixed(0)}px) rotateY(${(-d * lerp(24, 0, op) * e).toFixed(2)}deg) rotateZ(${(d * lerp(3.4, 0, op)).toFixed(2)}deg)`;
    b.style.opacity = e; b.style.zIndex = 9 - Math.abs(d);
  });
  const r = next.getBoundingClientRect(); if (r.top < H && r.bottom > 0) big.style.fontStretch = `${lerp(62, small ? 90 : 116, out(clamp((H - r.top) / (H * .8)))).toFixed(1)}%`;
  nav.style.color = r.top <= 30 ? (r.bottom <= 30 ? 'var(--ivory)' : N.fg) : S.fg;
  if (Math.abs(scrollY - lastY) > 6) { nav.classList.toggle('off', scrollY > lastY && scrollY > 80); lastY = scrollY; }
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
}
