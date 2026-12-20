// MARVESOQ® — cursor trail: 6 outlined squares following the pointer with staggered easing, plus an X/Y readout.
// Purely decorative: pointer-events none, native cursor kept. Hidden over links and console buttons.
// update(dt) is driven by the 3D render loop (main.js). Reduced motion: one box snapped to the cursor, no trail.

const COUNT = 6;

export function createCursorTrail(root) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = reduced ? 1 : COUNT;
  const boxes = Array.from({ length: n }, (_, i) => {
    const el = document.createElement('i'); el.className = 'trail__box';
    el.style.opacity = (0.75 * (1 - i / COUNT) + 0.08).toFixed(2);
    root.appendChild(el); return { el, x: -99, y: -99 };
  });
  const xy = document.createElement('span'); xy.className = 'trail__xy'; root.appendChild(xy);
  const p = { x: -99, y: -99, seen: false, hidden: true };
  const nav = document.querySelector('.nav');

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    p.x = e.clientX; p.y = e.clientY;
    if (!p.seen) { p.seen = true; for (const b of boxes) { b.x = p.x; b.y = p.y; } }
    p.hidden = !!e.target.closest?.('a, button') || (nav && p.y < nav.getBoundingClientRect().bottom);   // nav has no pointer events itself, so test its band
  }, { passive: true });
  document.addEventListener('mouseleave', () => { p.hidden = true; });

  return {
    update(dt) {
      root.classList.toggle('is-off', p.hidden || !p.seen || document.body.classList.contains('is-btn'));   // is-btn: over a console button
      if (!p.seen) return;
      let tx = p.x, ty = p.y;
      boxes.forEach((b, i) => {                       // each box eases toward the one ahead of it
        const k = reduced ? 1 : 1 - Math.exp(-dt * (26 - i * 3));
        b.x += (tx - b.x) * k; b.y += (ty - b.y) * k;
        b.el.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px)`;
        tx = b.x; ty = b.y;
      });
      xy.style.transform = `translate(${p.x + 14}px, ${p.y + 10}px)`;
      xy.textContent = `X${String(Math.round(p.x)).padStart(4, '0')} Y${String(Math.round(p.y)).padStart(4, '0')}`;
    },
  };
}
