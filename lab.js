// MARVESOQ® — REALITY LAB: generative visuals for the console screen (plain Canvas 2D, no libraries).
// Each algorithm is a small module { name, reset(s), step(b, s, t, dt) } drawing into a low-res buffer (BW×BH),
// which the screen scales up. Add an algorithm by appending to ALGOS.
// Controls (routed from screens.js): select = next mode · up/down = density · left/right = distortion · a = mutate.

const BW = 632, BH = 488;
const CPU = { willReadFrequently: true };
const WHITE = '#f2f2f0', ACCENT = '#2400ff', ACCENT_LIT = '#4a3cff';

const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
// smooth pseudo-noise field (sum of sines; cheap and organic enough for flow)
const field = (x, y, t, k) => Math.sin(x * 1.7 * k + t * 0.6) * Math.cos(y * 1.3 - t * 0.45) + Math.sin((x + y) * 0.9 * k + t) * 0.6 + Math.cos(x * 0.4 - y * 2.1 * k - t * 0.3) * 0.4;

/* 1 · PARTICLE FIELD — point cloud advected through a turbulent flow field, with trails */
const particles = {
  name: 'PARTICLE FIELD',
  reset(s) { const r = rng(s.seed); s.p = { k: 0.7 + r() * 0.8, xs: new Float32Array(0), ys: null, r }; },
  step(b, s, t, dt) {
    const P = s.p, n = 420 * s.density;
    if (P.xs.length !== n) { P.xs = new Float32Array(n); P.ys = new Float32Array(n); for (let i = 0; i < n; i++) { P.xs[i] = P.r() * BW; P.ys[i] = P.r() * BH; } }
    b.fillStyle = 'rgba(0,0,0,0.09)'; b.fillRect(0, 0, BW, BH);
    const turb = 1 + s.distort * 0.55, sp = 38 * dt * (0.6 + s.distort * 0.12), sc = 0.006;
    b.fillStyle = '#fff';
    for (let i = 0; i < n; i++) {
      let x = P.xs[i], y = P.ys[i];
      const a = field(x * sc, y * sc, t, P.k) * Math.PI * turb;
      x += Math.cos(a) * sp * 6; y += Math.sin(a) * sp * 6;
      if (x < 0) x += BW; else if (x >= BW) x -= BW;
      if (y < 0) y += BH; else if (y >= BH) y -= BH;
      P.xs[i] = x; P.ys[i] = y;
      if (i % 61 === 0) { b.fillStyle = ACCENT_LIT; b.fillRect(x, y, 2.5, 2.5); b.fillStyle = '#fff'; } else b.fillRect(x, y, i % 9 ? 1.6 : 2.4, i % 9 ? 1.6 : 2.4);
    }
  },
};

/* 2 · GEOMETRY — morphing parametric sphere (spherical harmonics–like displacement), wireframe */
const geometry = {
  name: 'GEOMETRY',
  reset(s) { const r = rng(s.seed); s.g = { k1: 2 + Math.floor(r() * 6), k2: 1 + Math.floor(r() * 5), ph: r() * 6 }; },
  step(b, s, t) {
    const G = s.g, res = 6 + s.density * 3, amp = s.distort * 0.07;
    b.fillStyle = 'rgba(0,0,0,0.3)'; b.fillRect(0, 0, BW, BH);
    const ry = t * 0.35, rx = 0.5 + Math.sin(t * 0.2) * 0.3, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const R = BH * 0.42, cxp = BW / 2, cyp = BH / 2;
    const pt = (th, ph) => {
      const r = 1 + amp * Math.sin(G.k1 * th + t * 0.9 + G.ph) * Math.sin(G.k2 * ph - t * 0.6);
      let x = r * Math.sin(ph) * Math.cos(th), y = r * Math.cos(ph), z = r * Math.sin(ph) * Math.sin(th);
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
      const f = 3 / (3 + z2);
      return [cxp + x1 * R * f, cyp + y1 * R * f];
    };
    b.lineWidth = 1.2; b.strokeStyle = 'rgba(255,255,255,0.92)';
    const seg = res * 2;
    b.beginPath();
    for (let i = 1; i < res; i++) {                         // latitudes
      const ph = i / res * Math.PI;
      for (let j = 0; j <= seg; j++) { const [x, y] = pt(j / seg * Math.PI * 2, ph); j ? b.lineTo(x, y) : b.moveTo(x, y); }
    }
    for (let j = 0; j < seg; j++) {                         // longitudes
      const th = j / seg * Math.PI * 2;
      for (let i = 0; i <= res; i++) { const [x, y] = pt(th, i / res * Math.PI); i ? b.lineTo(x, y) : b.moveTo(x, y); }
    }
    b.stroke();
    b.fillStyle = '#fff';                                     // vertex points
    for (let i = 1; i < res; i++) for (let j = 0; j < seg; j += 2) { const [x, y] = pt(j / seg * Math.PI * 2, i / res * Math.PI); b.fillRect(x - 1.5, y - 1.5, 3, 3); }
    b.strokeStyle = ACCENT_LIT; b.lineWidth = 2; b.beginPath();   // one accent ring (equator)
    for (let j = 0; j <= seg; j++) { const [x, y] = pt(j / seg * Math.PI * 2, Math.PI / 2); j ? b.lineTo(x, y) : b.moveTo(x, y); }
    b.stroke();
  },
};

/* 3 · FEEDBACK — the previous frame re-drawn slightly zoomed and rotated (video feedback loop) + a seed shape */
const feedback = {
  name: 'FEEDBACK',
  reset(s) { const r = rng(s.seed); s.f = { shape: Math.floor(r() * 3), k: 2 + Math.floor(r() * 5), tmp: s.f?.tmp || Object.assign(document.createElement('canvas'), { width: BW, height: BH }) }; },
  step(b, s, t) {
    const F = s.f, tc = F.tmp.getContext('2d', CPU);
    tc.clearRect(0, 0, BW, BH); tc.drawImage(b.canvas, 0, 0);
    b.fillStyle = '#000'; b.fillRect(0, 0, BW, BH);
    b.save(); b.globalAlpha = 0.95;
    b.translate(BW / 2 + Math.sin(t * 0.7) * s.distort * 0.8, BH / 2 + Math.cos(t * 0.5) * s.distort * 0.6);
    b.rotate(0.006 * s.distort * Math.sin(t * 0.25 + 1)); b.scale(1.01 + s.distort * 0.0035, 1.01 + s.distort * 0.0035);
    b.drawImage(F.tmp, -BW / 2, -BH / 2); b.restore();
    const n = s.density * 4, R = BH * 0.27;
    b.strokeStyle = WHITE; b.fillStyle = WHITE; b.lineWidth = 2; b.beginPath();
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + t * 0.5, r = R * (1 + 0.35 * Math.sin(t * 1.3 + i * F.k));
      const x = BW / 2 + Math.cos(a) * r, y = BH / 2 + Math.sin(a) * r * 0.8;
      if (F.shape === 0) b.rect(x - 2.5, y - 2.5, 5, 5);
      else if (F.shape === 1) { b.moveTo(BW / 2, BH / 2); b.lineTo(x, y); }
      else { i ? b.lineTo(x, y) : b.moveTo(x, y); }
    }
    F.shape === 0 ? b.fill() : (F.shape === 2 && b.closePath(), b.stroke());
    if (Math.sin(t * 0.8) > 0.97) { b.fillStyle = ACCENT_LIT; b.fillRect(BW / 2 - 2, BH / 2 - 2, 4, 4); }   // rare accent pulse
  },
};

/* 4 · ORGANIC SYSTEM — Gray–Scott reaction–diffusion on a coarse grid, shown as hard pixels */
const GW = 158, GH = 122;
const organic = {
  name: 'ORGANIC SYSTEM',
  reset(s) {
    const r = rng(s.seed), N = GW * GH;
    const O = s.o = { u: new Float32Array(N).fill(1), v: new Float32Array(N), nu: new Float32Array(N), nv: new Float32Array(N),
      cv: Object.assign(document.createElement('canvas'), { width: GW, height: GH }) };
    O.img = O.cv.getContext('2d', CPU).createImageData(GW, GH);
    for (let k = 0; k < 14; k++) {                          // seed patches
      const cx = 8 + Math.floor(r() * (GW - 16)), cy = 8 + Math.floor(r() * (GH - 16)), rad = 2 + Math.floor(r() * 4);
      for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) { const i = (cy + y) * GW + cx + x; O.u[i] = 0.5; O.v[i] = 0.25 + r() * 0.1; }
    }
  },
  step(b, s) {
    const O = s.o, Fd = 0.026 + s.density * 0.0022, Kd = 0.056 + s.distort * 0.00075;   // kept inside the pattern-forming region
    let { u, v, nu, nv } = O;
    for (let it = 0; it < 10; it++) {
      for (let y = 0; y < GH; y++) {
        const ym = (y ? y - 1 : GH - 1) * GW, y0 = y * GW, yp = (y < GH - 1 ? y + 1 : 0) * GW;
        for (let x = 0; x < GW; x++) {
          const xm = x ? x - 1 : GW - 1, xp = x < GW - 1 ? x + 1 : 0, i = y0 + x;
          const lu = 0.2 * (u[ym + x] + u[yp + x] + u[y0 + xm] + u[y0 + xp]) + 0.05 * (u[ym + xm] + u[ym + xp] + u[yp + xm] + u[yp + xp]) - u[i];
          const lv = 0.2 * (v[ym + x] + v[yp + x] + v[y0 + xm] + v[y0 + xp]) + 0.05 * (v[ym + xm] + v[ym + xp] + v[yp + xm] + v[yp + xp]) - v[i];
          const uvv = u[i] * v[i] * v[i];
          nu[i] = u[i] + (1.0 * lu - uvv + Fd * (1 - u[i]));
          nv[i] = v[i] + (0.5 * lv + uvv - (Fd + Kd) * v[i]);
        }
      }
      [u, nu] = [nu, u]; [v, nv] = [nv, v];
    }
    Object.assign(O, { u, v, nu, nv });
    const d = O.img.data;
    for (let i = 0, j = 0; i < v.length; i++, j += 4) {
      const val = v[i];
      if (val > 0.3) { d[j] = d[j + 1] = d[j + 2] = 255; }
      else if (val > 0.25) { d[j] = 36; d[j + 1] = 0; d[j + 2] = 255; }   // thin blue membrane at the edges
      else { d[j] = d[j + 1] = d[j + 2] = 0; }
      d[j + 3] = 255;
    }
    O.cv.getContext('2d', CPU).putImageData(O.img, 0, 0);
    b.imageSmoothingEnabled = false; b.drawImage(O.cv, 0, 0, BW, BH);
  },
};

const ALGOS = [particles, geometry, feedback, organic];

export function createLab() {
  // CPU-backed canvases throughout: the result is uploaded to WebGL every frame, so avoiding GPU readbacks matters more than raster speed
  const buf = Object.assign(document.createElement('canvas'), { width: BW, height: BH }), b = buf.getContext('2d', CPU);
  const s = { mode: 0, density: 5, distort: 4, seed: 7, last: null, hint: 0 };
  const clear = () => { b.fillStyle = '#000'; b.fillRect(0, 0, BW, BH); };
  const reset = () => { clear(); ALGOS[s.mode].reset(s); };
  const clamp = v => Math.max(1, Math.min(9, v));

  function hud(ctx, w, h) {
    const m = Math.round(w * 0.045), fs = Math.round(h * 0.068), name = `0${s.mode + 1} ${ALGOS[s.mode].name}`;
    ctx.textBaseline = 'top'; ctx.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
    const tw = ctx.measureText(name).width;
    ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(m - fs * 0.3, m - fs * 0.25, tw + fs * 0.6, fs * 1.4);   // tight plate, only behind the label
    ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(name, m, m);
    // parameters: two thin meters, top right (density · distortion)
    const bw = w * 0.16, bh = Math.max(2, Math.round(h * 0.012)), bx = w - m - bw;
    [[s.density, 'D', 0], [s.distort, 'X', 1]].forEach(([v, l, i]) => {
      const y = m + fs * 0.2 + i * fs * 0.75;
      ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(bx - fs * 0.9, y - fs * 0.2, bw + fs * 1.1, fs * 0.7);
      ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(bx, y + fs * 0.12, bw, bh);
      ctx.fillStyle = i ? ACCENT_LIT : '#fff'; ctx.fillRect(bx, y + fs * 0.12, bw * v / 9, bh);
      ctx.font = `500 ${Math.round(fs * 0.55)}px "JetBrains Mono", ui-monospace, monospace`; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillText(l, bx - fs * 0.7, y);
    });
    // control hint: fades away a few seconds after the last input
    const ha = Math.max(0, Math.min(1, s.hint));
    if (ha > 0.01) {
      ctx.textBaseline = 'alphabetic'; ctx.font = `500 ${Math.round(fs * 0.62)}px "JetBrains Mono", ui-monospace, monospace`;
      const hint = 'SEL MODE · ↕ DENSITY · ↔ DISTORT · A MUTATE · B EXIT', hw = ctx.measureText(hint).width;
      ctx.fillStyle = `rgba(0,0,0,${0.75 * ha})`; ctx.fillRect(m - fs * 0.3, h - m - fs * 0.75, hw + fs * 0.6, fs * 1.05);
      ctx.fillStyle = `rgba(255,255,255,${0.85 * ha})`; ctx.fillText(hint, m, h - m);
    }
  }

  return {
    enter() { s.last = null; s.hint = 1.6; reset(); },
    input(id) {
      s.hint = 1;
      if (id === 'select') { s.mode = (s.mode + 1) % ALGOS.length; ALGOS[s.mode].reset(s); s.xfade = 1; }
      else if (id === 'up') s.density = clamp(s.density + 1);
      else if (id === 'down') s.density = clamp(s.density - 1);
      else if (id === 'right') s.distort = clamp(s.distort + 1);
      else if (id === 'left') s.distort = clamp(s.distort - 1);
      else if (id === 'a' || id === 'center') { s.seed = (s.seed * 9301 + 49297) % 233280 + 1; ALGOS[s.mode].reset(s); }
    },
    draw(ctx, w, h, t) {                                   // called every frame while the lab screen is active
      const dt = s.last == null ? 1 / 60 : Math.min(0.05, t - s.last); s.last = t;
      if (s.xfade > 0) { s.snap ??= Object.assign(document.createElement('canvas'), { width: BW, height: BH }); if (s.xfade === 1) s.snap.getContext('2d', CPU).drawImage(buf, 0, 0); }
      ALGOS[s.mode].step(b, s, t, dt);
      if (s.xfade > 0) { s.xfade = Math.max(0, s.xfade - dt * 1.6); b.save(); b.globalAlpha = s.xfade * s.xfade; b.drawImage(s.snap, 0, 0); b.restore(); }   // ~0.6 s dissolve between systems
      s.hint -= dt * 0.22;
      ctx.imageSmoothingEnabled = true; ctx.drawImage(buf, 0, 0, w, h);
      hud(ctx, w, h);
    },
    get state() { return { mode: ALGOS[s.mode].name, density: s.density, distort: s.distort, seed: s.seed }; },
  };
}
