/* Hero: a ribbon of real reels flying along an easing curve, in 3D, behind the big words.
   One video (hero/reel.mp4) holds all 12 reels in a 4 x 3 grid, so the browser only decodes one file.
   Path, speed and timing are in the SETTINGS block. */
const Hero = (() => {
  /* ---------- SETTINGS ---------- */
  const COLS = 4, ROWS = 3;
  const ORDER = ['footballs', 'motion10', 'ps5', 'air', 'oil', 'switch2', 'toast', 'motion02', 'victus', 'lamp', 'expl00', 'omnibook']; // grid order, left to right
  const DRIFT = .62, FOV = 35 * Math.PI / 180, CAM = 14, SEG = 10;
  const TITLE = { wide: ['Check out', 'my portfolio'], tall: ['Check', 'out my', 'portfolio'], size: [.8, .9] };   // the big 3D words, and how much of the screen width they fill
  // points are [x (in half screens), y, z]; z towards you is positive
  const WIDE = { h: 2.75, gap: .2, pts: [[-2.8, -4.9, 2], [-1.35, -3.55, 4.8], [-.52, -2.5, 4.2], [-.06, -.95, -.6], [.6, 1.5, -5.2], [1.7, 3.3, -8], [3, 4.2, -10]] };
  const TALL = { h: 2.5, gap: .18, pts: [[-3.4, -5.4, 1], [-1.5, -3.5, 3.4], [.1, -2.35, 3.6], [.75, -.2, -.8], [-.1, 2.6, -4.2], [-1.5, 4.4, -6], [-4, 5.6, -8]] };

  const VS = `#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec2 q; layout(location=2) in vec4 cell; layout(location=3) in vec4 m;
  uniform mat4 pv; out vec2 uv; out vec4 c; out vec4 k; void main(){ uv=q; c=cell; k=m; gl_Position = m.x>2.5 ? vec4(p,1.) : pv*vec4(p,1.); }`;
  // m = kind (0 panel, 1 letter, 2 backdrop+, 3 door), light, alpha, blur/aspect
  const FS = `#version 300 es
  precision highp float; in vec2 uv; in vec4 c; in vec4 k; out vec4 o;
  uniform sampler2D reel, type, door; uniform float t, vel, asp; uniform vec2 mouse, res;
  float box(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return min(max(q.x,q.y),0.)+length(max(q,0.))-r; }
  float rnd(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  void main(){
    if(k.x>3.5){                                   // backdrop
      vec2 s=(uv-.5)*vec2(asp,1.); vec2 m=mouse*.08;
      vec3 col=vec3(.075,.018,.047);
      col+=vec3(.235,.045,.13)*exp(-3.2*dot(s-m-vec2(.1*asp,.12),s-m-vec2(.1*asp,.12)));
      col+=vec3(.30,.13,.07)*.55*exp(-7.*dot(s-vec2(-.34*asp,-.42),s-vec2(-.34*asp,-.42)));
      col+=(rnd(gl_FragCoord.xy+fract(t)*61.)-.5)*.018;
      o=vec4(col,1.); return; }
    if(k.x>2.5){ vec2 l=(c.xy-.5)*vec2(k.y,1.); float d=box(l,vec2(k.y,1.)*.5,.05*(1.-k.w)), w=fwidth(d);
      float a=smoothstep(w,-w,d)*k.z; o=vec4(texture(door,uv).rgb*a,a); return; }
    if(k.x>.5){                                    // letter
      float a=texture(type,c.xy+uv*c.zw).r*k.z; if(a<.004) discard;
      float sweep=smoothstep(.22,0.,abs(k.w+uv.y*.12-fract(t*.075)*3.2+.5));
      vec3 col=mix(vec3(.93,.80,.76),vec3(1.,.985,.972),smoothstep(.1,.75,uv.y))*k.y;
      col=mix(col,vec3(1.,.80,.52),sweep*.55); o=vec4(col*a,a); return; }
    vec2 half_=vec2(.5625,1.)*.5, s=(uv-.5)*vec2(.5625,1.);
    float d=box(s,half_,.052), w=fwidth(d)+1e-5, a=smoothstep(w*.5,-w*.5,d)*k.z; if(a<.004) discard;
    vec2 u=gl_FrontFacing?uv:vec2(1.-uv.x,uv.y); u=clamp(u,.006,.994);
    float ca=clamp(vel*.0014,-.011,.011);
    vec3 col=vec3(texture(reel,c.xy+clamp(u+vec2(ca,0.),.006,.994)*c.zw).r, texture(reel,c.xy+u*c.zw).g, texture(reel,c.xy+clamp(u-vec2(ca,0.),.006,.994)*c.zw).b);
    col*=k.y; col+=vec3(1.,.86,.72)*smoothstep(.012,.0,-d)*.38*k.y;                       // lit edge
    col+=vec3(1.,.9,.8)*.10*smoothstep(.35,0.,abs(uv.x+uv.y*.35-k.w));                      // moving sheen
    vec3 fog=vec3(.12,.028,.072); col=mix(col,fog,clamp((gl_FragCoord.z/gl_FragCoord.w-13.)/19.,0.,.72));
    o=vec4(col*a,a);
  }`;

  const out4 = t => 1 - (1 - t) ** 4, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const io = t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2;
  const back = t => { const s = 1.4; return 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };

  let gl, cv, prog, U = {}, vbo, tex = {}, vid, onPlay = () => {};
  let W, H, hw, hh, cfg, path, len, letters = [], ready = false, t0 = 0, off = 0, last = 0, seen = -1, dead = false;
  let mx = 0, my = 0, tx = 0, ty = 0, hot = -1, lift = {}, polys = [], prevP = 0, vel = 0, still = false, videoOn = false;
  let nextUp = 0, doorSize = [720, 1280];

  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
  const mkTex = (unit, mip) => {
    const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([40, 10, 24, 255]));
    return x;
  };
  const upload = (unit, src, mip) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); if (mip) gl.generateMipmap(gl.TEXTURE_2D);
  };
  const blobUrl = u => fetch(u).then(r => { if (!r.ok) throw Error(u); return r.blob(); }).then(b => URL.createObjectURL(b));
  const image = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });

  /* ---------- Name: every letter gets its own cell and its own 3D plane ---------- */
  const fontOk = () => { const x = document.createElement('canvas').getContext('2d'); x.font = 'semi-expanded 600 100px Archivo, monospace'; const a = x.measureText('Anuj Gupta').width; x.font = '800 100px monospace'; return Math.abs(a - x.measureText('Anuj Gupta').width) > 1; };
  const waitFont = (tries = 60) => { if (fontOk()) { if (gl && W) buildName(); } else if (tries) setTimeout(() => waitFont(tries - 1), 250); };   // the web font can arrive late: draw the name again when it does
  const buildName = () => {
    const tall = W / H < .85, rows = tall ? TITLE.tall : TITLE.wide, S = 300, font = `semi-expanded 600 ${S}px Archivo, Arial, sans-serif`;
    const c = document.createElement('canvas'), A = c.width = c.height = 2048;
    const x = c.getContext('2d'); x.font = font; if ('letterSpacing' in x) x.letterSpacing = `${-S * .045}px`;
    const list = [], cells = {}, cw = 340, ch = 430; let cx = 0, cy = 0;
    x.fillStyle = '#000'; x.fillRect(0, 0, A, A); x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
    const unit = 2 * hw * TITLE.size[tall ? 1 : 0] / Math.max(...rows.map(r => x.measureText(r).width)), left = -hw * (tall ? .9 : .925);
    rows.forEach((r, ri) => [...r].forEach((g, i) => {
      if (g === ' ') return;
      if (!cells[g]) {                                              // each different letter is drawn once
        if (cx + cw > A) { cx = 0; cy += ch; }
        x.save(); x.beginPath(); x.rect(cx, cy, cw, ch); x.clip(); x.fillText(g, cx + 40, cy + 310); x.restore();
        cells[g] = [cx / A, 1 - (cy + ch) / A, cw / A, ch / A]; cx += cw;
      }
      const base = (((rows.length - 1) / 2 - ri) * .9 - .34) * S * unit;
      list.push({ x: left + (x.measureText(r.slice(0, i)).width - 40 + cw / 2) * unit, y: base + (310 - ch / 2) * unit + (tall ? .9 : .75), w: cw * unit, h: ch * unit, cell: cells[g], r: Math.sin(list.length * 12.99) });
    }));
    letters = list; upload(1, c, true);
  };

  const buildPath = () => {
    cfg = W / H < .85 ? TALL : WIDE;
    const P = cfg.pts.map(([x, y, z]) => [x * hw, y, z]), n = P.length - 1, S = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < 60; j++) {
      const u = j / 60, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)];
      S.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)));
    }
    let L = 0; path = S.map((p, i) => { if (i) L += Math.hypot(...p.map((v, k) => v - S[i - 1][k])); return [...p, L]; }); len = L;
  };
  const at = s => {                                               // point on the path at distance s
    s = cl(s, 0, len - .001); let a = 0, b = path.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; path[m][3] <= s ? a = m : b = m; }
    const u = (s - path[a][3]) / (path[b][3] - path[a][3] || 1); return [0, 1, 2].map(k => mix(path[a][k], path[b][k], u));
  };

  const size = () => {
    if (!gl) return;
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    const d = Math.min(devicePixelRatio || 1, W < 700 ? 1.75 : 1.6); cv.width = w * d; cv.height = h * d;
    const same = W === w && Math.abs(H - h) < 120; W = w; H = h;
    hh = CAM * Math.tan(FOV / 2); hw = hh * W / H; buildPath(); if (!same || !letters.length) buildName();
  };

  /* ---------- Draw ---------- */
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const view = (ex, ey, ez) => {
    const f = 1 / Math.tan(FOV / 2), n = .1, r = 60, P = [f * H / W, 0, 0, 0, 0, f, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0];
    const z = norm([ex, ey, 18]), x = norm(cross([0, 1, 0], z)), y = cross(z, x), e = [ex, ey, ez], D = v => -(v[0] * e[0] + v[1] * e[1] + v[2] * e[2]);
    return mul(P, [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, D(x), D(y), D(z), 1]);
  };
  const proj = (m, p) => { const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; return [(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w, (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w, w]; };

  const draw = (now, p) => {                                      // p = 0..1, how far the visitor has scrolled out of the hero
    if (!ready || dead) return false;
    if (p >= 1) { if (seen !== 1) { cv.style.visibility = 'hidden'; vid.pause(); seen = 1; prevP = 1; } return true; }
    if (seen === 1 || seen < 0) { cv.style.visibility = 'visible'; if (!still) vid.play().catch(() => {}); if (seen < 0) t0 = last = now; seen = 0; }
    const dt = Math.min(.05, (now - last) / 1000); last = now; const T = still ? 9 : (now - t0) / 1000;
    if (videoOn && vid.readyState > 1 && now > nextUp) { try { upload(0, vid, true); } catch { videoOn = false; } nextUp = now + 30; }

    const dp = p - prevP; prevP = p;
    const intro = still ? 0 : 1 - out4(cl(T / 2.9)), e = io(p), slow = hot >= 0 ? .25 : 1;
    vel += (dp * 900 + intro * 26 - vel) * Math.min(1, dt * 7);
    if (!still) off += dt * DRIFT * slow + dp * 26;
    mx += (tx - mx) * Math.min(1, dt * 3.5); my += (ty - my) * Math.min(1, dt * 3.5);
    const M = view(mx * 1.25, my * .7, mix(CAM, 1.8, e ** 1.35));

    const verts = [], items = [], words = []; polys = [];
    const push = (a, u, v, cell, m) => verts.push(a[0], a[1], a[2], u, v, ...cell, ...m);
    const quad = (A, B, C, D, cell, m) => { push(A, 0, 0, cell, m); push(B, 1, 0, cell, m); push(C, 1, 1, cell, m); push(A, 0, 0, cell, m); push(C, 1, 1, cell, m); push(D, 0, 1, cell, m); };

    quad([-1, -1, .999], [1, -1, .999], [1, 1, .999], [-1, 1, .999], [0, 0, 1, 1], [4, 1, 1, 0]);

    // ribbon of reels
    const h = cfg.h, w = h * 9 / 16, step = w + cfg.gap, n = Math.ceil(len / step) + 1, start = off - intro * 30, first = Math.floor(start / step);
    for (let i = 0; i < n; i++) {
      const id = i - first, s0 = (i * step + (start - first * step)) - step; if (s0 + w < 0 || s0 > len) continue;
      const cellI = ((id % 12) + 12) % 12, col = cellI % COLS, row = Math.floor(cellI / COLS), cell = [col / COLS, 1 - (row + 1) / ROWS, 1 / COLS, 1 / ROWS];
      lift[id] = mix(lift[id] || 0, hot === id ? 1 : 0, Math.min(1, dt * 9));
      const fade = cl(Math.min(s0 / 2, (len - s0 - w) / 3)) * cl((.86 - p) * 5), L = lift[id], sc = 1 + L * .07, mid = at(s0 + w / 2), st = verts.length / 13, ring = [];
      for (let j = 0; j <= SEG; j++) {
        const s = s0 + w / 2 + (j / SEG - .5) * w * sc, c = at(s), a = at(s - .12), b = at(s + .12), tan = norm(b.map((v, k) => v - a[k]));
        const twist = .16 * Math.sin(s * .33 + T * .35), side = norm(cross(tan, [Math.sin(twist) * .6, 1, .12])), up = norm(cross(side, tan));
        const li = .72 + .42 * Math.abs(side[2]) + .1 * tan[1] + L * .15, bob = still ? 0 : Math.sin(T * .8 + s * .5) * .05;
        const q = k => c.map((v, x) => v + up[x] * k * h * sc / 2 + side[x] * L * .35 + (x === 1 ? bob : 0));
        ring.push([q(-1), q(1), li]);
      }
      const sheen = fractional(T * .12 + id * .37) * 3 - 1;
      for (let j = 0; j < SEG; j++) {
        const [a, d, l1] = ring[j], [b, c, l2] = ring[j + 1], u = j / SEG, u2 = (j + 1) / SEG;
        const m1 = [0, l1, fade, sheen], m2 = [0, l2, fade, sheen];
        push(a, u, 0, cell, m1); push(b, u2, 0, cell, m2); push(c, u2, 1, cell, m2); push(a, u, 0, cell, m1); push(c, u2, 1, cell, m2); push(d, u, 1, cell, m1);
      }
      const v = proj(M, mid); items.push([v[2], st, SEG * 6]);
      const poly = [ring[0][0], ring[SEG][0], ring[SEG][1], ring[0][1]].map(x => proj(M, x)); if (poly.every(x => x[2] > .2) && fade > .5) polys.push([v[2], id, poly, ORDER[cellI]]);
    }

    // letters
    letters.forEach((g, i) => {
      const d = cl((T - .3 - i * .05) / 1.1), k = still ? 1 : back(d), a = still ? 1 : cl((T - .3 - i * .05) / .3), px = g.x / hw;
      const near = Math.exp(-(((mx - px) * 2.2) ** 2)), rx = (1 - k) * -1.9 + my * .1 * near + e * g.r * .9, ry = mx * .16 + (mx - px) * .22 * near + e * (px * 1.5);
      const ox = g.x * (1 + e * 1.7), oy = g.y - (1 - k) * 2.6 + e * g.r * 2.4 + (still ? 0 : Math.sin(T * .7 + i * .6) * .035), oz = near * .3 + e * (2 + Math.abs(g.r) * 5);
      const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      const P = (u, v) => { const x = u * g.w / 2, y = v * g.h / 2, y1 = y * cx, z1 = y * sx; return [ox + x * cy + z1 * sy, oy + y1, oz - x * sy + z1 * cy]; };
      const st = verts.length / 13, al = a * cl((.62 - p) * 6);
      quad(P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), g.cell, [1, .8 + .2 * Math.abs(cx), al, px + 1]);
      words.push([st, 6]);
    });

    gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.DEPTH_BUFFER_BIT);
    items.sort((a, b) => b[0] - a[0]);

    // a panel in the colour of the first project opens up and takes over the screen
    const g = io(cl((p - .3) / .62)); let doorAt = -1;
    if (g > 0) {
      const fw = 1, sx = mix(.02, fw, g), sy = mix(.03, 1, g), ar = (sx * W) / (sy * H), ia = doorSize[0] / doorSize[1], z = 1.02;
      let uw = 1, uh = 1; ar > ia ? uh = ia / ar : uw = ar / ia; uw /= z; uh /= z;
      doorAt = verts.length / 13; const m = [3, ar, cl(g * 8), g], D = (a, b) => push([a * sx, b * sy, 0], .5 + a * uw / 2, .5 + b * uh / 2, [a / 2 + .5, b / 2 + .5, 1, 1], m);
      D(-1, -1); D(1, -1); D(1, 1); D(-1, -1); D(1, 1); D(-1, 1);
    }

    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);
    gl.uniformMatrix4fv(U.pv, false, M); gl.uniform1f(U.t, T); gl.uniform1f(U.vel, vel); gl.uniform1f(U.asp, W / H); gl.uniform2f(U.mouse, mx, my);
    gl.disable(gl.DEPTH_TEST); gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.enable(gl.DEPTH_TEST); items.forEach(([, s, c]) => gl.drawArrays(gl.TRIANGLES, s, c));
    gl.disable(gl.DEPTH_TEST); words.forEach(([s, c]) => gl.drawArrays(gl.TRIANGLES, s, c));   // the words stay in front, so they can always be read
    if (doorAt >= 0) { gl.disable(gl.DEPTH_TEST); gl.drawArrays(gl.TRIANGLES, doorAt, 6); }
    cv.style.opacity = cl((1 - p) / .1);
    return true;
  };
  const fractional = v => v - Math.floor(v);

  const inside = (x, y, q) => { let c = false; for (let i = 0, j = 3; i < 4; j = i++) if ((q[i][1] > y) !== (q[j][1] > y) && x < (q[j][0] - q[i][0]) * (y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) c = !c; return c; };
  const pick = (x, y) => polys.filter(p => inside(x, y, p[2])).sort((a, b) => a[0] - b[0])[0];

  const start = async (canvas, opt) => {
    cv = canvas; still = opt.still; onPlay = opt.onPlay;
    try {
      gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!gl) throw Error('no webgl');
      prog = gl.createProgram(); gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
      gl.useProgram(prog); ['pv', 't', 'vel', 'asp', 'mouse', 'reel', 'type', 'door'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
      vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      [[3, 0], [2, 12], [4, 20], [4, 36]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 52, o); });
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL);
      tex = [mkTex(0, true), mkTex(1, true), mkTex(2, false)]; gl.uniform1i(U.reel, 0); gl.uniform1i(U.type, 1); gl.uniform1i(U.door, 2);
      cv.addEventListener('webglcontextlost', () => { dead = true; opt.onFail(); });

      const [poster, door] = await Promise.all([blobUrl('hero/reel.jpg').then(image), opt.door, document.fonts.load('semi-expanded 600 100px Archivo', 'Check out my portfolio').catch(() => {})]);
      upload(0, poster, true); upload(2, door, false); doorSize = [door.width, door.height];
      size(); ready = true; opt.onReady(); waitFont(); document.fonts.addEventListener?.('loadingdone', () => { if (W) buildName(); });

      vid = document.createElement('video'); Object.assign(vid, { muted: true, loop: true, playsInline: true, preload: 'auto' });
      vid.onplaying = () => { videoOn = true; };
      blobUrl('hero/reel.mp4').then(u => { vid.src = u; if (!still && seen !== 1) vid.play().catch(() => {}); }).catch(() => {});
    } catch (err) { console.warn('Hero fell back to plain text:', err.message); dead = true; opt.onFail(); return; }

    const stage = opt.stage, ndc = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2]; };
    stage.addEventListener('pointermove', ev => { if (seen !== 0 || still) return; const [x, y] = ndc(ev); if (ev.pointerType === 'mouse') { tx = x; ty = y; } const q = prevP < .1 && ev.pointerType === 'mouse' && pick(x, y); hot = q ? q[1] : -1; stage.style.cursor = q ? 'pointer' : ''; });
    stage.addEventListener('pointerleave', () => { tx = ty = 0; hot = -1; });
    stage.addEventListener('click', ev => { if (seen !== 0 || prevP > .1) return; const q = pick(...ndc(ev)); if (q) onPlay(q[3]); });
  };
  return { start, draw, size, again() { seen = -1; }, get live() { return ready && !dead; } };
})();
