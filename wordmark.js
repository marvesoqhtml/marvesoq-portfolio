// MARVESOQ® — pixel wordmark. Draws the DOM wordmark as 1-bit pixels on a canvas, then resolves to the real text.
//   reveal(): coarse pixels → smooth type in stepped stages (once, on homepage reveal)
//   hover:    a light pixelation while the pointer is over the wordmark, back to smooth on leave
// Cell sizes are fractions of the font size, so the effect scales with the fitted wordmark.
// The real text stays in the DOM (accessible, crisp); the canvas only covers it during the effect.

const REVEAL = [1 / 8, 1 / 11, 1 / 15, 1 / 21, 1 / 30, 1 / 44, 1 / 64];   // × font size, then smooth
const HOVER = [1 / 90, 1 / 55];
const STEP_MS = 95, HOVER_MS = 60;

export function createPixelWordmark(h1, { color = '#f2f2f0' } = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const runs = [...h1.children].filter(el => !el.classList.contains('wordmark__label'));                      // e.g. <span>PORTFOLIO</span> (+ optional <sup>)
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const off = document.createElement('canvas'), o = off.getContext('2d', { willReadFrequently: true });
  cv.className = 'wordmark__px'; cv.setAttribute('aria-hidden', 'true'); h1.appendChild(cv);
  const [R, G, B] = color.match(/\w\w/g).map(h => parseInt(h, 16));
  let cell = 0, timer = 0, revealed = reduced, hovering = false;

  function draw(c) {                                  // c: cell size in CSS px (0 = smooth DOM text)
    cell = c;
    h1.classList.toggle('is-pixel', c > 0);
    if (!c) { ctx.clearRect(0, 0, cv.width, cv.height); cv.style.width = cv.style.height = '0px'; return; }   // collapse: a stale size would overflow after a window resize
    const r = h1.getBoundingClientRect(), F = parseFloat(getComputedStyle(h1).fontSize), pad = Math.ceil(F * 0.15);
    const W = r.width + pad * 2, H = r.height + pad * 2, dpr = Math.min(devicePixelRatio, 2);
    Object.assign(cv.style, { left: `${-pad}px`, top: `${-pad}px`, width: `${W}px`, height: `${H}px` });
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const w = Math.ceil(W / c), h = Math.ceil(H / c);
    off.width = w; off.height = h;
    o.setTransform(1 / c, 0, 0, 1 / c, 0, 0);
    for (const el of runs) {                          // same font, size and position as each DOM run
      const cs = getComputedStyle(el), b = el.getBoundingClientRect();
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      o.fontStretch = cs.fontStretch === '125%' ? 'expanded' : 'normal';
      o.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      o.textBaseline = 'alphabetic'; o.fillStyle = '#fff';
      const m = o.measureText(el.textContent);
      o.fillText(el.textContent, b.left - r.left + pad, b.top - r.top + pad + m.fontBoundingBoxAscent);
    }
    const img = o.getImageData(0, 0, w, h), a = img.data;
    for (let i = 0; i < a.length; i += 4) { a[i] = R; a[i + 1] = G; a[i + 2] = B; a[i + 3] = a[i + 3] > 127 ? 255 : 0; }   // 1-bit
    o.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false; ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(off, 0, 0, w * c * dpr, h * c * dpr);
  }

  const fs = () => parseFloat(getComputedStyle(h1).fontSize);
  function play(fracs, ms, done) {                    // stepped sequence of cell sizes, ending in `done`
    clearTimeout(timer);
    let i = 0;
    const next = () => { if (i < fracs.length) { draw(Math.max(2, Math.round(fs() * fracs[i++]))); timer = setTimeout(next, ms); } else done?.(); };
    next();
  }

  if (!reduced) {
    draw(Math.round(fs() * REVEAL[0]));               // start coarse: the boot screen fades out onto pixels
    document.fonts?.ready.then(() => { if (!revealed) draw(Math.round(fs() * REVEAL[0])); });
    addEventListener('resize', () => { if (cell) draw(cell); });
    addEventListener('pointermove', e => {
      if (!revealed) return;
      const r = h1.getBoundingClientRect();
      const on = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (on === hovering) return;
      hovering = on;
      if (on) play(HOVER, HOVER_MS);
      else play([...HOVER].reverse(), HOVER_MS, () => draw(0));
    }, { passive: true });
    document.addEventListener('mouseleave', () => { if (hovering) { hovering = false; play([HOVER[0]], HOVER_MS, () => draw(0)); } });
  }

  return {
    _draw: draw,                                     // dev: draw(cellPx) / draw(0)
    reveal() {
      if (revealed) return Promise.resolve();
      return new Promise(res => play(REVEAL, STEP_MS, () => { draw(0); revealed = true; res(); }));
    },
  };
}
