// MARVESOQ® — running bitmap avatar (default console screen).
// Sprite sheet: images/avatar-run.png, 4 columns × 2 rows, read left→right, top→bottom. Every frame shares one crop
// box (normalised when the sheet was made), so the character never jitters. Drawn at a whole-number scale with no smoothing.
// Controls: left/right = direction · up/down = speed · a = jump. START is handled by screens.js (→ Reality Lab).

const SHEET = { url: './images/avatar-run.png', cols: 4, rows: 2, border: 0 };   // border: px of grid line around each cell, if any
const FPS = [6, 8, 11, 14, 18];                                                      // speed levels (default 11 fps)

export function createAvatar() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = new Image(); img.src = SHEET.url;
  const s = { dir: 1, speed: 2, frame: 0, acc: 0, jumpT: -1, scroll: 0, last: null };
  const cell = () => ({ w: img.naturalWidth / SHEET.cols, h: img.naturalHeight / SHEET.rows });

  return {
    enter() { s.last = null; },
    input(id) {
      if (id === 'left') s.dir = -1;
      else if (id === 'right') s.dir = 1;
      else if (id === 'up') s.speed = Math.min(FPS.length - 1, s.speed + 1);
      else if (id === 'down') s.speed = Math.max(0, s.speed - 1);
      else if ((id === 'a' || id === 'center') && s.jumpT < 0) s.jumpT = 0;
    },
    draw(ctx, w, h, t) {
      const dt = s.last == null ? 0 : Math.min(0.1, t - s.last); s.last = t;
      if (!img.complete || !img.naturalWidth) return;
      const fps = reduced ? 6 : FPS[s.speed];
      s.acc += dt * fps; while (s.acc >= 1) { s.acc -= 1; s.frame = (s.frame + 1) % (SHEET.cols * SHEET.rows); }
      let lift = 0;
      if (s.jumpT >= 0) { s.jumpT += dt; const k = s.jumpT / 0.55; if (k >= 1) s.jumpT = -1; else lift = Math.sin(Math.PI * k); }

      const c = cell(), b = SHEET.border, fw = c.w - b * 2, fh = c.h - b * 2;
      const k = Math.max(1, Math.floor(h * 0.6 / fh)), dw = fw * k, dh = fh * k;
      const ground = Math.round(h * 0.73), x = Math.round((w - dw) / 2), y = ground - dh - Math.round(lift * h * 0.16);
      const f = s.jumpT >= 0 ? 2 : s.frame, sx = (f % SHEET.cols) * c.w + b, sy = Math.floor(f / SHEET.cols) * c.h + b;

      ctx.imageSmoothingEnabled = false;
      ctx.save();
      if (s.dir < 0) { ctx.translate(w, 0); ctx.scale(-1, 1); }      // mirror for running left
      ctx.drawImage(img, sx, sy, fw, fh, s.dir < 0 ? w - x - dw : x, y, dw, dh);
      ctx.restore();

      // ground: dashes scrolling against the running direction (speed-linked)
      s.scroll = (s.scroll + dt * fps * k * 2.2 * s.dir) % (k * 8);
      ctx.fillStyle = 'rgba(242,242,240,.55)';
      for (let gx = -k * 8 - s.scroll; gx < w; gx += k * 8) ctx.fillRect(Math.round(gx), ground + k, k * 4, k);

      // PRESS START (blinks once per second; steady under reduced motion)
      if (reduced || Math.floor(t * 1.6) % 2 === 0) {
        const fs = Math.round(h * 0.062);
        ctx.font = `500 ${fs}px "JetBrains Mono", ui-monospace, monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillStyle = '#f2f2f0'; ctx.fillText('PRESS START', w / 2, ground + k * 4 + fs * 0.6);
      }
      ctx.imageSmoothingEnabled = true;
    },
  };
}
