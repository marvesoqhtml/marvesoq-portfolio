// MARVESOQ® — project activation transition (reusable). A full-screen 1-bit dissolve (8×8 ordered dither, opening from
// the centre, with a thin electric-blue dither band at its edge), a boot-style memory-reading frame, then the dissolve
// runs backwards to reveal whatever was opened underneath. Reuses the boot screen's frame/bar/corner styles.
//
//   const act = createActivation();
//   await act.run({ id: '07', title: "L'ATELIER", total: '10' }, () => showProjectPage());   // reveal callback runs while covered

const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21].map(v => (v + 0.5) / 64);
const CELL = 8;                                   // CSS px per bitmap pixel
// Activation timeline (ms) — the one place to tune pacing. charge = card light ramp (work.js + router.js),
// cover = bitmap takeover, read = memory-reading hold, reveal = bitmap reveal of the project page. Total ≈ 3000 ms.
export const TIMING = { charge: 400, cover: 800, read: 1300, reveal: 500, uiIn: 0.7, fillEnd: 0.78 };
const T = TIMING;

export function createActivation() {
  const el = document.createElement('div');
  el.className = 'activate mono'; el.hidden = true; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.innerHTML = `<canvas class="activate__px" aria-hidden="true"></canvas>
    <div class="activate__ui">
      <i class="reg boot__reg tl"></i><i class="reg boot__reg tr"></i><i class="reg boot__reg bl"></i><i class="reg boot__reg br"></i>
      <p class="boot__corner boot__corner--tl">MARVESOQ® SYS</p><p class="boot__corner boot__corner--tr">MEMORY CARD READER</p>
      <div class="boot__frame activate__frame">
        <p class="activate__id"></p><p class="activate__title"></p>
        <p class="boot__msg activate__msg">READING MEMORY CARD...</p>
        <div class="boot__bar"><i class="boot__fill"></i></div>
        <p class="boot__meta"><span class="activate__addr"></span><span class="boot__pct">000%</span></p>
      </div>
      <p class="boot__corner boot__corner--bl">PROJECT ARCHIVE</p><p class="boot__corner boot__corner--br">{LOADING FILE};</p>
    </div>`;
  document.body.appendChild(el);
  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), ui = el.querySelector('.activate__ui');
  const fill = el.querySelector('.boot__fill'), pct = el.querySelector('.boot__pct'), msg = el.querySelector('.activate__msg');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let img = null, W = 0, H = 0, running = false;

  const size = () => {
    W = Math.ceil(innerWidth / CELL); H = Math.ceil(innerHeight / CELL);
    cv.width = W; cv.height = H; img = ctx.createImageData(W, H);
  };
  // p ∈ [0,1]: share of the screen covered. Threshold = ordered dither mixed with distance from the centre (iris).
  const paint = p => {
    const d = img.data, cx = W / 2, cy = H / 2, R = Math.hypot(cx, cy), band = 0.09;
    for (let y = 0, j = 0; y < H; y++) for (let x = 0; x < W; x++, j += 4) {
      const th = BAYER[(y & 7) * 8 + (x & 7)] * 0.45 + Math.hypot(x - cx, (y - cy) * 1.2) / R * 0.55;
      const e = p * (1 + band * 2) - th;
      if (e > band) { d[j] = d[j + 1] = d[j + 2] = 0; d[j + 3] = 255; }                       // covered: black
      else if (e > 0) { d[j] = 36; d[j + 1] = 0; d[j + 2] = 255; d[j + 3] = 255; }             // edge: electric blue
      else d[j + 3] = 0;
    }
    ctx.putImageData(img, 0, 0);
  };
  const tween = (ms, fn) => new Promise(res => {
    const t0 = performance.now();
    const f = now => { const k = Math.min(1, (now - t0) / ms); fn(k); k < 1 ? requestAnimationFrame(f) : res(); };
    requestAnimationFrame(f);
  });
  const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const easeCover = k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;   // slow start, decisive middle, soft landing
  const easeOut = k => 1 - Math.pow(1 - k, 3);

  return {
    get running() { return running; },
    async run(p, reveal) {
      if (running) return; running = true;
      el.querySelector('.activate__id').textContent = `FILE_${p.id}`;
      el.querySelector('.activate__title').textContent = p.title;
      el.querySelector('.activate__addr').textContent = `CARD ${p.id} / ${p.total}`;
      msg.textContent = 'READING MEMORY CARD...'; fill.style.transform = 'scaleX(0)'; pct.textContent = '000%';
      el.hidden = false; el.classList.remove('is-reading'); size();
      const rm = reduced();
      if (rm) { paint(1); el.classList.add('is-reading'); fill.style.transform = 'scaleX(1)'; pct.textContent = '100%'; msg.textContent = 'FILE READY_'; await tween(450, () => {}); }
      else {
        // the frame fades in over the last part of the takeover, so there is never an empty black frame
        await tween(T.cover, k => { paint(easeCover(k)); if (k >= T.uiIn) el.classList.add('is-reading'); });
        el.classList.add('is-reading');
        await tween(T.read, k => {                                         // stepped, block-wise fill like a disk read, then a short hold
          const s = Math.floor(ease(Math.min(1, k / T.fillEnd)) * 16) / 16;
          fill.style.transform = `scaleX(${s})`; pct.textContent = `${String(Math.round(s * 100)).padStart(3, '0')}%`;
          if (k >= T.fillEnd) msg.textContent = 'FILE READY_';
        });
      }
      reveal?.();
      el.classList.remove('is-reading');                                   // frame fades while the bitmap starts to open
      if (rm) paint(0); else await tween(T.reveal, k => paint(1 - easeOut(k)));
      el.hidden = true; running = false;
    },
  };
}
