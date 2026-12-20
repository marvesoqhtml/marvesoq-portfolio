// MARVESOQ® — full-screen boot / loading component.
// Reusable: bind it to any element with the .boot markup (see index.html) and feed it real progress.
//   const l = createLoader(el, { logo, minMs });
//   l.part('model', 0.8)        → declare a weighted task;   l.set('model', 0..1) → report its progress
//   await l.finish()            → plays out to 100 %, shows SYSTEM ONLINE_, fades away
//   l.fail('MODEL NOT LOADED')  → error state, then reveals the page
//   l.show()                    → reset and show again (e.g. future SD card → project transitions)
// The logo is rebuilt at 8 → 16 → 32 → 64 px with nearest-neighbour scaling.

const MESSAGES = [
  [0,    'INITIALIZING SYSTEM...'],
  [0.25, 'LOADING ASSETS...'],
  [0.6,  'RECONSTRUCTING REALITY...'],
  [1,    'SYSTEM ONLINE_'],
];
const STEPS = [8, 16, 32, 64];

export function createLoader(el, { logo, minMs = 1800 } = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = s => el.querySelector(s);
  const cv = q('.boot__logo'), ctx = cv.getContext('2d'), msg = q('.boot__msg'), fill = q('.boot__fill'), pct = q('.boot__pct');
  const off = document.createElement('canvas'), octx = off.getContext('2d', { willReadFrequently: true });
  const parts = {}, img = new Image();
  let shown = 0, t0 = performance.now(), last = t0, raf = 0, step = -1, finishing = null, failed = false, active = !el.hidden;
  if (logo) img.src = logo;
  if (reduced) minMs = Math.min(minMs, 500);

  const real = () => {
    const v = Object.values(parts); if (!v.length) return 0;
    const w = v.reduce((s, p) => s + p.w, 0);
    return v.reduce((s, p) => s + p.w * p.v, 0) / w;
  };

  function drawLogo(n) {          // downsample to n×n, threshold to 1-bit alpha, scale up with no smoothing
    if (!img.complete || !img.naturalWidth) return;
    off.width = off.height = n;
    octx.imageSmoothingEnabled = true; octx.clearRect(0, 0, n, n); octx.drawImage(img, 0, 0, n, n);
    const d = octx.getImageData(0, 0, n, n), a = d.data;
    for (let i = 0; i < a.length; i += 4) { const on = a[i + 3] > 110; a[i] = a[i + 1] = a[i + 2] = 255; a[i + 3] = on ? 255 : 0; }
    octx.putImageData(d, 0, 0);
    ctx.imageSmoothingEnabled = false; ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(off, 0, 0, cv.width, cv.height);
  }

  function render(p) {
    const s = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
    if (s !== step) { step = s; drawLogo(STEPS[s]); }
    let m = MESSAGES[0][1]; for (const [at, t] of MESSAGES) if (p >= at) m = t;
    if (msg.textContent !== m) msg.textContent = m;
    el.classList.toggle('is-online', p >= 1);
    fill.style.transform = `scaleX(${p})`;
    pct.textContent = `${String(Math.round(p * 100)).padStart(3, '0')}%`;
  }

  function tick(now) {
    if (failed) return;
    // shown progress follows real progress, but never runs ahead of the minimum duration (so every stage is seen)
    const cap = Math.min(1, (now - t0) / minMs), target = Math.min(real(), finishing ? 1 : 0.99, cap);
    const dt = Math.min(0.25, (now - last) / 1000); last = now;   // time-based easing: same pace at any frame rate
    shown += (target - shown) * (reduced ? 1 : 1 - Math.exp(-dt * 9));
    if (target - shown < 0.002) shown = target;
    render(shown);
    if (finishing && shown >= 1) { const r = finishing; finishing = null; setTimeout(() => hide().then(r), reduced ? 150 : 450); return; }
    raf = requestAnimationFrame(tick);
  }

  function hide() {
    return new Promise(res => {
      el.classList.add('is-done'); document.documentElement.classList.remove('is-booting');
      setTimeout(() => { el.hidden = true; active = false; res(); }, reduced ? 0 : 700);
    });
  }

  const api = {
    get active() { return active; },
    part(name, weight = 1) { parts[name] = { w: weight, v: 0 }; return api; },
    set(name, v) { if (parts[name]) parts[name].v = Math.max(parts[name].v, Math.min(1, v)); },
    finish() {
      if (!active) return Promise.resolve();
      for (const p of Object.values(parts)) p.v = 1;
      return new Promise(r => { finishing = r; });
    },
    fail(text = 'LOAD FAILED') {
      if (!active) return;
      failed = true; cancelAnimationFrame(raf);
      el.classList.add('is-error'); msg.textContent = `SYSTEM ERROR — ${text}`;
      setTimeout(hide, 1800);
    },
    show() {
      Object.keys(parts).forEach(k => delete parts[k]);
      shown = 0; step = -1; failed = false; finishing = null; t0 = last = performance.now(); active = true;
      el.hidden = false; el.classList.remove('is-done', 'is-error', 'is-online');
      cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    },
  };
  if (active) { img.onload = () => { step = -1; }; raf = requestAnimationFrame(tick); }
  return api;
}
