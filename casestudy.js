// MARVESOQ® — reusable case-study template. renderCaseStudy(project, nav) returns the page HTML from projects.js data.
// Sections: 01 HERO · 02 CHALLENGE · 03 PROCESS · 03.1 TECHNICAL · 03.2 NARRATIVE (optional) · 04 OUTCOME (name overridable) · navigation.
// Every missing field renders as a labelled placeholder, so nothing is invented. Media keeps its original colours.

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const phText = label => `<p class="cs-ph-text mono">[ PLACEHOLDER — ${esc(label)} ]</p>`;
const text = (v, label) => v ? (Array.isArray(v) ? v : [v]).map(t => `<p>${esc(t)}</p>`).join('') : phText(label);

// media: { type: 'image' | 'video', src, alt, poster?, caption?, ratio? (width / height, used in the hero row) }   ratio: CSS aspect-ratio used for the placeholder
export function media(m, label, ratio = '16 / 9', ref = '', grow = 0) {
  const inner = mediaInner(m, label, ratio);
  // in the hero composition, a panel's width follows its media's own proportions (m.ratio = width / height), so
  // portrait, square and wide assets can be mixed freely; `grow` is the fallback used for placeholders
  const flex = grow ? ` style="flex:${m?.ratio || grow} 1 0"` : '';
  // m.zoom: populated image opens full size in the lightbox (mountZoom); an expand icon joins the label strip
  const zoom = m?.zoom && m.src ? ` data-zoom="${esc(m.src)}" tabindex="0" role="button" aria-label="Expand ${esc(m.caption || label)}"` : '';
  return `<figure class="cs-panel${zoom ? ' cs-panel--zoom' : ''}"${flex}${zoom}><figcaption class="cs-panel__bar mono"><span>${esc(ref || 'ASSET')}</span><span>${esc(m?.caption || label)}${zoom ? ' <i class="cs-zoom-ic" aria-hidden="true">⤢</i>' : ''}</span></figcaption>${inner}</figure>`;
}
function mediaInner(m, label, ratio) {
  if (m?.type === 'svg') return `<div class="cs-media cs-diagram" role="img" aria-label="${esc(m.alt || label)}">${m.svg}</div>`;   // inline diagram (trusted markup from projects.js)
  if (m && !m.src) return `<div class="cs-ph cs-ph--pending" style="aspect-ratio:${ratio}"><span class="mono">MEDIA PENDING</span></div>`;   // slot known, asset not yet supplied
  if (!m) return `<div class="cs-ph" style="aspect-ratio:${ratio}"><i></i><i></i><i></i><i></i><span class="mono">[ PLACEHOLDER ]<br>${esc(label)}</span></div>`;
  // m.sequence: several clips in one frame, played back to back and repeated (mountVideos)
  if (m.type === 'video') return `<video class="cs-media" src="${esc(m.src)}" poster="${esc(posterOf(m))}"${m.sequence ? ` data-seq="${esc(m.sequence.join('|'))}"` : ''} muted ${m.sequence ? '' : 'loop '}playsinline preload="auto" aria-label="${esc(m.alt || label)}"></video>`;
  const st = (m.fit ? `object-fit:${m.fit};` : '') + (m.position ? `object-position:${m.position};` : '') + (m.bg ? `background:${m.bg};` : '');   // optional per-image fit / crop / fill
  return `<img class="cs-media" src="${esc(m.src)}" alt="${esc(m.alt || '')}"${st ? ` style="${esc(st)}"` : ''} loading="lazy">`;
}

// poster frame for a video: explicit m.poster, else the generated <video name>.poster.webp beside it
const posterOf = m => m.poster || m.src.replace(/\.mp4$/i, '.poster.webp');

let FILE = '';                                    // archive id of the page being rendered, e.g. FILE_08
const section = (n, name, body, cls = '') =>
  `<section class="cs-sec ${cls}"><h2 class="cs-sys mono"><span>0${n} / ${name}</span><span>${FILE}.SEC_0${n}</span></h2>${body}</section>`;
let nAsset = 0; const ref = () => `${FILE}.A${String(++nAsset).padStart(2, '0')}`;

const PROCESS = {   // process module kinds — add new kinds here
  text:    (m, n) => `<div class="cs-mod cs-mod--text">${head(m, n)}<div class="cs-prose">${text(m.text, m.label + ' TEXT')}</div></div>`,
  media:   (m, n) => `<div class="cs-mod cs-mod--media">${head(m, n)}${media(m.media, m.label + ' — IMAGE OR VIDEO', '16 / 9', ref())}${m.text !== undefined ? `<div class="cs-prose cs-caption">${text(m.text, m.label + ' CAPTION')}</div>` : ''}</div>`,
  split:   (m, n) => `<div class="cs-mod cs-mod--split">${head(m, n)}<div class="cs-split"><div class="cs-prose">${text(m.text, m.label + ' TEXT')}</div>${media(m.media, m.label + ' — IMAGE OR VIDEO', '4 / 3', ref())}</div></div>`,
  gallery: (m, n) => `<div class="cs-mod cs-mod--gallery">${head(m, n)}<div class="cs-gallery">${(m.items || []).map((it, i) => media(it, `${m.label} — IMAGE ${i + 1}`, '4 / 5', ref())).join('')}</div></div>`,
};
const head = (m, n) => `<header class="cs-mod__head"><p class="cs-mod__num mono">03.${n}</p><p class="cs-mod__label mono">${esc(m.label)}</p>${m.title ? `<h3 class="cs-mod__title">${esc(m.title)}</h3>` : ''}</header>`;

export function renderCaseStudy(p, { prev, next, total }) {
  const theme = p.caseStudy.theme ? ` cs--${p.caseStudy.theme}` : '';
  const c = p.caseStudy, M = c.meta || {};
  FILE = `FILE_${p.id}`; nAsset = 0;
  // hero mode 'single': one dominant image or video at its own proportions (hero.ratio = width / height), no supporting panels
  const single = c.hero && c.hero.type !== 'cycle' && !(c.artifacts || []).length;
  // record fields: ROLE, TOOLS, PROJECT TYPE always shown (placeholder if empty); YEAR shown unless DURATION is given;
  // DURATION and TEAM are optional and appear only when filled in. Columns adapt to the number of fields.
  const fields = [['ROLE', M.role], ['TOOLS', M.tools], M.duration || 'duration' in M ? ['DURATION', M.duration] : ['YEAR', M.year], ['PROJECT TYPE', M.type],
    ...('team' in M ? [['TEAM', M.team]] : []), ...('status' in M ? [['STATUS', M.status]] : [])];   // STATUS optional   // a key set to null shows as PENDING
  const cells = (list, ph = k => k) => list
    .map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v ? (Array.isArray(v) ? v.map(esc).join('<br>') : esc(v)) : `<span class="cs-ph-inline mono">[ ${ph(k)} ]</span>`}</dd></div>`).join('');
  const metaRow = cells(fields, k => M.pending ? 'PENDING' : k);
  // exhibition record (optional): shown when outcome.exhibition exists; empty fields stay labelled placeholders
  const X = c.outcome?.exhibition;
  // AWARD is an optional fourth column (present when exhibition has an `award` key); `pending: true` labels empty fields PENDING
  const xf = [['EXHIBITION', X?.name], ['DATE', X?.date], ...(X && 'time' in X ? [['TIME', X.time]] : []), ['LOCATION', X?.location], ...(X && 'award' in X ? [['AWARD', X.award]] : [])];
  const R = c.outcome?.record;   // optional generic record: { title, fields: [[KEY, value], ...] } (e.g. course work with no exhibition)
  const exhibit = R ? `<dl class="cs-meta cs-exhibit" style="grid-template-columns:repeat(${R.fields.length},1fr)"><p class="cs-meta__id mono">${esc(R.title || 'PROJECT RECORD')}</p>${cells(R.fields, () => 'PENDING')}</dl>`
    : X ? `<dl class="cs-meta cs-exhibit" style="grid-template-columns:repeat(${xf.length},1fr)"><p class="cs-meta__id mono">${'award' in X ? 'EXHIBITION &amp; AWARD RECORD' : 'EXHIBITION RECORD'}</p>${
    cells(xf, k => X.pending ? 'PENDING' : ({ EXHIBITION: 'EXHIBITION NAME', DATE: 'EXHIBITION DATE', TIME: 'EXHIBITION TIME', LOCATION: 'BUILDING AND ROOM NUMBER', AWARD: 'AWARD' })[k])}</dl>` : '';
  // optional numeric evidence strip: outcome.stats = [{ value: '03', label: 'Cultural destinations' }, …]
  const stats = c.outcome?.stats?.length ? `<dl class="cs-stats" style="grid-template-columns:repeat(${c.outcome.stats.length},1fr)">${
    c.outcome.stats.map(t => `<div><dt class="cs-stats__n">${esc(t.value)}</dt><dd class="mono">${esc(t.label)}</dd></div>`).join('')}</dl>` : '';
  const ev = c.outcome?.evidence?.length
    ? `<dl class="cs-evidence">${c.outcome.evidence.map(e => `<div><dt class="mono">${esc(e.label)}</dt><dd>${esc(e.value)}</dd></div>`).join('')}</dl>`
    : phText('RESULTS / RECOGNITION — ONLY IF AVAILABLE');

  return `
    <article class="cs${theme}">
      ${section(1, 'HERO', `
        <div class="cs-hero">
          <p class="pj-id mono">FILE_${p.id}${c.badge || p.status ? ` <span class="wk-status">${esc(c.badge || p.status)}</span>` : ''}</p>
          <h1 class="pj-title cs-title">${esc(c.title || p.title)}</h1>
          <div class="cs-hero__intro cs-prose">${text(c.intro, 'PROJECT INTRODUCTION')}</div>
        </div>
        <div class="cs-compo${single ? ' cs-compo--single' : ''}${single && c.hero.banner ? ' cs-compo--banner' : ''}${single && c.hero.fit === 'contain' ? ' cs-compo--contain' : ''}"${single ? ` style="--r:${c.hero.ratio || 16 / 9};--pos:${c.hero.position || '50% 50%'};--bt:calc(${c.hero.trim || '0px'})${c.hero.bg ? `;--hbg:${c.hero.bg}` : ''}"` : ''}>${c.hero?.type === 'cycle' ? cyclePanels(c.hero) : single ? media(c.hero, 'HERO IMAGE OR VIDEO', c.hero.banner && !c.hero.src ? '16 / 9' : 'auto', ref()) : [media(c.hero, 'HERO IMAGE OR VIDEO', 'auto', ref(), 2.6),
          ...(c.artifacts || []).map((a, i) => media(a, `SUPPORTING ARTIFACT ${i + 1}`, 'auto', ref(), [1, .72, 1.15, .86][i % 4]))].join('')}</div>
        <dl class="cs-meta" style="grid-template-columns:repeat(${fields.length},1fr)"><p class="cs-meta__id mono">RECORD ${FILE}</p>${metaRow}</dl>`, 'cs-sec--hero')}

      ${section(2, 'CHALLENGE', `
        <div class="cs-two">
          <p class="cs-question">${c.challenge?.question ? esc(c.challenge.question) : `<span class="cs-ph-inline mono">[ PLACEHOLDER — CENTRAL DESIGN QUESTION ]</span>`}</p>
          <div class="cs-prose">${text(c.challenge?.text, 'SUPPORTING EXPLANATION')}${c.challenge?.link ? xlink(c.challenge.link, prev) : ''}</div>
        </div>
        ${c.challenge?.textOnly ? ((c.challenge.media || []).forEach(ref), '') : c.challenge?.items ? columns({ ...c.challenge, title: '' }, 'cs-cols--challenge') : !c.challenge || !('media' in c.challenge) ? '' : Array.isArray(c.challenge.media)
          ? `<div class="cs-wide cs-pair${c.challenge.fit === 'cover' ? ' cs-pair--cover' : ''}${c.challenge.ratio ? ` cs-pair--land" style="--pr:${c.challenge.ratio}` : ''}">${c.challenge.media.map(m => media(m, 'SUPPORTING VISUAL', c.challenge.ratio || '1 / 1', ref())).join('')}</div>`   // challenge.ratio: landscape pair, e.g. '4 / 3'
          : `<div class="cs-wide">${media(c.challenge.media, 'SUPPORTING VISUAL (OPTIONAL)', '21 / 9', ref())}</div>`}`, c.challenge?.textOnly ? 'cs-sec--text' : '')}

      ${section(3, 'PROCESS', Array.isArray(c.process) || !c.process ? (c.process || []).map((m, i) => (PROCESS[m.kind] || PROCESS.text)(m, i + 1)).join('') : columns(c.process))}

      ${c.technical ? section('3.1', c.technical.name || 'TECHNICAL IMPLEMENTATION', `
        <div class="cs-two">
          <p class="cs-question">${esc(c.technical.title)}</p>
          <div class="cs-prose">${text(c.technical.text, 'DESCRIPTION')}</div>
        </div>
        ${c.technical.items ? columns({ ...c.technical, title: '' }, 'cs-cols--compare') : (c.technical.mediaFirst ? `<div class="cs-wide cs-pair cs-pair--tech cs-pair--wide cs-pair--first">${c.technical.media.map(m => media(m, 'SUPPORTING VISUAL', c.technical.mediaRatio || '16 / 9', ref())).join('')}</div>` : '') + `<figure class="cs-panel cs-wide cs-schematic"><figcaption class="cs-panel__bar mono"><span>${FILE}.SCHEMATIC</span><span>${esc(c.technical.caption || '')}</span></figcaption>
          <div class="cs-diagram cs-diagram--wide" role="img" aria-label="${esc(c.technical.alt || '')}"${c.technical.aspect ? ` style="aspect-ratio:${c.technical.aspect}"` : ''}>${c.technical.svg}</div></figure>${
          c.technical.mediaFirst ? ''   // technical.mediaFirst: pair rendered above the schematic
          : c.technical.textOnly ? ((c.technical.media || []).forEach(ref), '')   // no media pair; its asset numbers stay reserved
          : c.technical.media ? `<div class="cs-wide cs-pair cs-pair--tech${c.technical.mediaRatio ? ' cs-pair--wide' : ''}"${c.technical.mediaTrim ? ` style="--mt:calc(${c.technical.mediaTrim})"` : ''}>${c.technical.media.map(m => media(m, 'SUPPORTING VISUAL', c.technical.mediaRatio || '1 / 1', ref())).join('')}</div>` : ''}`}`, `cs-sec--tech${c.technical.textOnly ? ' cs-sec--text' : ''}`) : ''}

      ${c.narrative ? section('3.2', c.narrative.name || 'NARRATIVE', `
        <div class="cs-two">
          <p class="cs-question">${esc(c.narrative.title)}</p>
          <div class="cs-prose">${c.narrative.note ? `<p class="cs-col__note mono">${esc(c.narrative.note)}</p>` : ''}</div>
        </div>
        ${columns({ ...c.narrative, title: '' })}`) : ''}

      ${section(4, c.outcome?.name || 'OUTCOME & EVIDENCE', `
        <div class="cs-two">
          <p class="cs-question">${c.outcome?.title ? esc(c.outcome.title) : `<span class="cs-ph-inline mono">[ PLACEHOLDER — OUTCOME HEADING ]</span>`}</p>
          <div class="cs-prose">${text(c.outcome?.text, 'FINAL EXPERIENCE DESCRIPTION')}</div>
        </div>
        <div class="cs-wide cs-outcome-media"${c.outcome?.trim ? ` style="--ot:calc(${c.outcome.trim})"` : ''}>${Array.isArray(c.outcome?.media) ? slideshow(c.outcome.media) : media(c.outcome?.media, 'FINAL EXPERIENCE / PROTOTYPE — IMAGE OR VIDEO', '16 / 9', ref())}${stats}${exhibit}</div>
        ${(X || R) && !c.outcome?.evidence?.length ? '' : `<div class="cs-evidence-row">${ev}</div>`}`, c.outcome?.wide ? 'cs-sec--outwide' : '')}   <!-- outcome.wide: large slideshow, section scrolls freely -->

      <nav class="cs-nav mono" aria-label="Project navigation">
        <button type="button" class="cs-nav__link" data-go="${prev.index}"><span>← PREV / ${prev.id}</span><b>${esc(prev.title)}</b></button>
        <button type="button" class="cs-nav__back" data-back>BACK TO WORK [${total}]</button>
        <button type="button" class="cs-nav__link cs-nav__link--next" data-go="${next.index}"><span>NEXT / ${next.id} →</span><b>${esc(next.title)}</b></button>
      </nav>
    </article>`;
}

// link to another case study by slug, e.g. a previous iteration; uses the in-page swap when it is the previous project
const xlink = (l, prev) => `<p class="cs-col__note mono"><a class="cs-xlink" href="?project=${esc(l.slug)}"${prev?.slug === l.slug ? ` data-go="${prev.index}"` : ''} style="color:inherit;text-decoration:none">${esc(l.label)}</a></p>`;

// ── hero mode 'cycle': N fixed panels that rotate through a larger image set (no duplicates on screen at once).
// hero: { type: 'cycle', images: [src…], panels: 5, interval: 1000, stagger: 90, ratios: [w/h per panel], caption }
// panel label follows the image on display: <label>_01 … <label>_09 (label defaults to IMAGE)
const label = (h, i) => `${esc(h.label || 'IMAGE')}_${String(i + 1).padStart(2, '0')}`;
const cyclePanels = h => {
  const n = Math.min(h.panels || 5, h.images.length), R = h.ratios || [];
  return Array.from({ length: n }, (_, i) => `<figure class="cs-panel cs-cycle" style="flex:${R[i] || 1} 1 0">
      <figcaption class="cs-panel__bar mono"><span class="cs-cycle__label">${label(h, i)}</span></figcaption>
      <div class="cs-cycle__frame"><img class="cs-cycle__img" src="${encodeURI(h.images[i])}" alt="${esc(h.alt || '')}" decoding="async"></div>
    </figure>`).join('');
};

// call after the page HTML is in the DOM; returns a stop() function
export function mountCaseStudy(root, p) {
  // cross-links to another case study: plain click swaps in place (router's [data-go]); modified clicks open the permanent URL natively
  root.querySelectorAll('a.cs-xlink[data-go]').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) e.stopImmediatePropagation(); else e.preventDefault();
  }));
  const stopVideo = mountVideos(root), stopCycle = mountCycle(root, p), stopPhones = mountPhones(root);
  mountSlides(root);
  const stopZoom = mountZoom(root), stopSettle = mountSettle(root), stopReveal = mountReveal(root);
  return () => { stopVideo(); stopCycle(); stopZoom(); stopPhones(); stopSettle(); stopReveal(); root.querySelectorAll('.cs-slide video').forEach(v => v.pause()); };
}

// Scroll reveal: below the hero, each section's heading, description and media group fade up once per visit,
// 70ms apart. Classes are added here, so without JS (or with reduced motion) everything is simply visible.
// Transforms and opacity only: no layout shift, and videos keep their own autoplay. A scroll check also reveals
// anything a fast scroll skipped past, so nothing is ever left hidden above the viewport.
function mountReveal(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return () => {};
  const scroller = root.closest('.project') || root, items = [];
  root.querySelectorAll('.cs-sec:not(.cs-sec--hero)').forEach(sec => {
    const group = [...sec.children].flatMap(c => c.matches('.cs-sys') ? [] : c.matches('.cs-two') ? [...c.children] : [c]);
    group.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--rv-d', `${Math.min(i, 3) * 70}ms`); items.push(el); });
  });
  const show = el => { el.classList.add('is-in'); io.unobserve(el); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) show(e.target); }),
    { root: scroller, rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => io.observe(el));
  let raf = 0;
  const sweep = () => { raf = 0; const lim = scroller.clientHeight; items.forEach(el => { if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < lim) show(el); }); };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep); };
  scroller.addEventListener('scroll', onScroll, { passive: true });
  return () => { io.disconnect(); cancelAnimationFrame(raf); scroller.removeEventListener('scroll', onScroll); };
}

// Gentle section alignment (desktop): replaces CSS proximity snapping, which pulled small wheel and trackpad
// movements back to the section start. Only when scrolling has fully stopped within SETTLE px of a section's
// top does the page ease onto it; anywhere else it stays exactly where the reader left it. Off for touch
// screens (mobile.css has no snapping) and for reduced motion.
const SETTLE = 56;
function mountSettle(root) {
  const scroller = root.closest('.project') || root;
  const desk = matchMedia('(min-width: 761px) and (pointer: fine)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let timer = 0, busy = false, down = false;
  const settle = () => {
    if (busy || down || !desk.matches || calm.matches || scroller.style.overflow === 'hidden') return;
    const head = parseFloat(getComputedStyle(scroller).scrollPaddingTop) || 0, y = scroller.scrollTop;
    const max = scroller.scrollHeight - scroller.clientHeight;
    let best = null;
    root.querySelectorAll('.cs-sec').forEach(sec => {
      if (getComputedStyle(sec).scrollSnapAlign === 'none') return;   // sections marked free-scrolling stay free
      const t = Math.min(max, sec.getBoundingClientRect().top - scroller.getBoundingClientRect().top + y - head);
      if (Math.abs(t - y) <= SETTLE && (best === null || Math.abs(t - y) < Math.abs(best - y))) best = t;
    });
    if (best === null || Math.abs(best - y) < 2) return;
    busy = true; scroller.scrollTo({ top: best, behavior: 'smooth' });
    setTimeout(() => { busy = false; }, 600);
  };
  const onScroll = () => { clearTimeout(timer); if (!busy) timer = setTimeout(settle, 220); };
  const onDown = () => { down = true; clearTimeout(timer); }, onUp = () => { down = false; };
  scroller.addEventListener('scroll', onScroll, { passive: true });
  scroller.addEventListener('pointerdown', onDown); addEventListener('pointerup', onUp);
  return () => { clearTimeout(timer); scroller.removeEventListener('scroll', onScroll); scroller.removeEventListener('pointerdown', onDown); removeEventListener('pointerup', onUp); };
}

// videos in the page play muted and looped only while on screen; videos in one group (.cs-pair) start together.
// Reduced motion: no autoplay, native controls instead.
function mountVideos(root) {
  const vids = [...root.querySelectorAll('video.cs-media')];
  if (!vids.length) return () => {};
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { vids.forEach(v => { v.controls = true; }); return () => {}; }
  vids.filter(v => v.dataset.seq).forEach(v => {   // sequence: next clip on end, wrapping around
    const list = v.dataset.seq.split('|'); let i = 0;
    v.addEventListener('ended', () => { i = (i + 1) % list.length; v.src = list[i]; v.play().catch(() => {}); });
  });
  const group = v => { const g = v.closest('.cs-pair, .cs-cols'); return g ? [...g.querySelectorAll('video')] : [v]; };   // a pair or process row plays together
  const io = new IntersectionObserver(es => es.forEach(e => group(e.target).forEach(v => {
    if (e.isIntersecting) { if (v.paused) v.play().catch(() => {}); } else v.pause();
  })), { root, threshold: 0.25 });
  vids.forEach(v => io.observe(v));
  return () => { io.disconnect(); vids.forEach(v => v.pause()); };
}

// phone previews: one plays at a time while hovered or focused (Enter/Space toggles); leaving pauses and returns to the poster
function mountPhones(root) {
  const boxes = [...root.querySelectorAll('.cs-phone')];
  if (!boxes.length) return () => {};
  const vid = b => b.querySelector('video');
  const stop = b => { const v = vid(b); v.pause(); v.currentTime = 0; b.classList.remove('is-playing'); };
  const play = b => { boxes.forEach(o => o !== b && stop(o)); b.classList.add('is-playing'); vid(b).play().catch(() => {}); };
  boxes.forEach(b => {
    b.addEventListener('mouseenter', () => play(b));
    b.addEventListener('mouseleave', () => stop(b));
    b.addEventListener('focus', () => play(b));
    b.addEventListener('blur', () => stop(b));
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.classList.contains('is-playing') ? stop(b) : play(b); } });
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) stop(e.target); }), { root, threshold: 0.1 });
  boxes.forEach(b => io.observe(b));
  return () => { io.disconnect(); boxes.forEach(stop); };
}

function mountCycle(root, p) {
  const h = p.caseStudy?.hero;
  if (h?.type !== 'cycle') return () => {};
  const labels = [...root.querySelectorAll('.cs-cycle__label')];
  const imgs = [...root.querySelectorAll('.cs-cycle__img')], row = root.querySelector('.cs-compo');
  const srcs = h.images.map(s => encodeURI(s));
  const shown = imgs.map((_, i) => i);                       // image index in each panel
  const pool = srcs.map((_, i) => i).slice(imgs.length);     // images waiting off-screen (FIFO)
  const cache = srcs.map(s => { const im = new Image(); im.src = s; return im; });   // preload all
  let paused = false, timers = [], wave = 0;
  row.addEventListener('pointerenter', () => { paused = true; });
  row.addEventListener('pointerleave', () => { paused = false; });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !pool.length) return () => {};
  const step = () => {
    if (!root.isConnected) return stop();
    if (!paused && !document.hidden) {
      const order = imgs.map((_, i) => i);
      order.forEach((k, j) => timers.push(setTimeout(() => {   // slight left-to-right stagger
        if (paused) return;
        pool.push(shown[k]); shown[k] = pool.shift();
        imgs[k].src = srcs[shown[k]]; labels[k].textContent = label(h, shown[k]);
      }, j * (h.stagger ?? 90))));
      wave++;
    }
    timers.push(setTimeout(step, h.interval || 1000));
  };
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  Promise.all(cache.map(im => im.decode().catch(() => {}))).then(() => timers.push(setTimeout(step, h.interval || 1000)));
  return stop;
}

// ── slideshow: several assets in ONE 16:9 frame, one at a time, manual navigation only (videos are never interrupted).
// items: [{ type: 'image' | 'video', src, alt, caption }]
const slideshow = items => {
  const n = items.length, pad = i => String(i + 1).padStart(2, '0'), ids = items.map(() => ref());
  return `<figure class="cs-panel cs-slides" data-ids="${ids.join(',')}">
    <figcaption class="cs-panel__bar mono"><span class="cs-slides__id">${ids[0]}</span><span class="cs-slides__cap">${esc(items[0].caption || '')}</span></figcaption>
    <div class="cs-slides__stage">${items.map((m, i) => `<div class="cs-slide${i ? '' : ' is-on'}${m.zoom && m.src && m.type !== 'video' ? ' cs-slide--zoom" data-zoom="' + esc(m.src) + '" tabindex="0" role="button" aria-label="Expand ' + esc(m.caption || 'image') : ''}" data-cap="${esc(m.caption || '')}" ${i ? 'aria-hidden="true"' : ''}>${
      !m.src
        ? `<div class="cs-ph cs-slide__media" style="aspect-ratio:auto"><span class="mono">MEDIA PENDING</span></div>`
        : m.type === 'video'
        ? `<video class="cs-slide__media" src="${esc(m.src)}" poster="${esc(posterOf(m))}" controls playsinline preload="${i ? 'none' : 'metadata'}" aria-label="${esc(m.alt || m.caption || '')}"></video>`
        : `<img class="cs-slide__media" src="${esc(m.src)}" alt="${esc(m.alt || '')}"${m.fit || m.position ? ` style="${m.fit ? `object-fit:${esc(m.fit)};` : ''}${m.position ? `object-position:${esc(m.position)}` : ''}"` : ''} loading="lazy">`}</div>`).join('')}</div>   <!-- optional per-slide fit / position -->
    <div class="cs-slides__nav mono"${n > 1 ? '' : ' hidden'}>   <!-- one asset: no navigation -->
      <button type="button" class="cs-slides__btn" data-step="-1" aria-label="Previous">← PREV</button>
      <span class="cs-slides__dots">${items.map((_, i) => `<button type="button" class="cs-slides__dot${i ? '' : ' is-on'}" data-to="${i}" aria-label="Show ${pad(i)}"></button>`).join('')}</span>
      <span class="cs-slides__count" aria-live="polite"><b>01</b> / ${pad(n - 1)}</span>
      <button type="button" class="cs-slides__btn" data-step="1" aria-label="Next">NEXT →</button>
    </div>
  </figure>`;
};
// lightbox for [data-zoom] panels: full image as large as the viewport allows; closes on ✕, Escape or backdrop.
// The page scroller (.project) is locked while open and its scroll position restored on close.
function mountZoom(root) {
  const figs = [...root.querySelectorAll('[data-zoom]')];
  if (!figs.length) return () => {};
  let lb = null, back = null, top = 0, from = null;
  const scroller = root.closest('.project') || root;
  const close = () => {
    if (!lb) return;
    lb.remove(); lb = null; document.removeEventListener('keydown', onKey, true);
    scroller.style.overflow = ''; scroller.scrollTop = top; from?.focus({ preventScroll: true });
  };
  const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const open = f => {
    if (lb) return;   // one lightbox at a time
    from = f; top = scroller.scrollTop; scroller.style.overflow = 'hidden';
    lb = document.createElement('div');
    lb.className = 'cs-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `<img class="cs-lb__img" src="${f.dataset.zoom}" alt=""><button type="button" class="cs-lb__x mono" aria-label="Close">✕ CLOSE</button>`;
    const img = lb.querySelector('.cs-lb__img');
    lb.addEventListener('click', e => { if (e.target !== img) close(); });   // backdrop or ✕
    document.body.appendChild(lb); document.addEventListener('keydown', onKey, true);
    lb.querySelector('.cs-lb__x').focus({ preventScroll: true });
  };
  const handlers = figs.map(f => {
    const h = e => { if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(f); } };
    f.addEventListener('click', h); f.addEventListener('keydown', h); return [f, h];
  });
  return () => { close(); handlers.forEach(([f, h]) => { f.removeEventListener('click', h); f.removeEventListener('keydown', h); }); };
}
function mountSlides(root) {
  root.querySelectorAll('.cs-slides').forEach(box => {
    const slides = [...box.querySelectorAll('.cs-slide')], dots = [...box.querySelectorAll('.cs-slides__dot')], ids = box.dataset.ids.split(',');
    let cur = 0;
    const go = i => {
      i = (i + slides.length) % slides.length; if (i === cur) return;
      slides[cur].querySelector('video')?.pause();                       // pause on leave
      slides[cur].classList.remove('is-on'); slides[cur].setAttribute('aria-hidden', 'true'); dots[cur].classList.remove('is-on');
      cur = i;
      const v = slides[cur].querySelector('video'); if (v && v.preload === 'none') v.preload = 'metadata';
      slides[cur].classList.add('is-on'); slides[cur].removeAttribute('aria-hidden'); dots[cur].classList.add('is-on');
      box.querySelector('.cs-slides__id').textContent = ids[cur];
      box.querySelector('.cs-slides__cap').textContent = slides[cur].dataset.cap;
      box.querySelector('.cs-slides__count b').textContent = String(cur + 1).padStart(2, '0');
    };
    box.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => go(cur + +b.dataset.step)));
    dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.to)));
    // pause any slide video once the slideshow scrolls out of view
    new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) box.querySelectorAll('video').forEach(v => v.pause()); }), { threshold: 0.1 }).observe(box);
    box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { if (e.target.tagName === 'VIDEO') return; go(cur + (e.key === 'ArrowRight' ? 1 : -1)); } });
  });
}

// ── process as columns: { title, label, items: [{ title, text, media }] } → heading + equal columns, each with a
// square media frame (label strip beneath) and its own heading / text. Videos follow mountVideos (muted loop, in view only).
const columns = (pr, cls = '') => `
  ${pr.title ? `<div class="cs-two"><p class="cs-question">${esc(pr.title)}</p></div>` : ''}
  <div class="cs-cols cs-cols--${pr.items.length}${pr.align === 'rows' ? ' cs-cols--rows' : ''}${pr.phone ? ' cs-cols--phone' : ''}${pr.ratio ? ' cs-cols--land' : ''} ${cls}" style="--n:${pr.items.length}${pr.ratio ? `;--pr:${pr.ratio}` : ''}">${pr.items.map((it, i) => { const z = it.media?.zoom && it.media.src && it.media.type !== 'video'; return `
    <div class="cs-col">
      <figure class="cs-panel cs-col__fig${z ? ' cs-panel--zoom' : ''}"${z ? ` data-zoom="${esc(it.media.src)}" tabindex="0" role="button" aria-label="Expand ${esc(it.media.caption || it.title || 'image')}"` : ''}>${pr.phone && it.media?.src ? phone(it.media, it.title) : it.media ? mediaInner(it.media, '', pr.ratio || '1 / 1')
        : `<div class="cs-ph cs-ph--pending" style="aspect-ratio:${pr.ratio || '1 / 1'}"><span class="mono">MEDIA PENDING</span></div>`}
        <figcaption class="cs-panel__bar mono"><span>${ref()}</span><span>${esc(it.media?.caption || it.caption || '')}${z ? ' <i class="cs-zoom-ic" aria-hidden="true">⤢</i>' : ''}</span></figcaption></figure>
      <p class="cs-col__num mono">${esc(it.kicker || `${String(i + 1).padStart(2, '0')} / ${it.label || pr.label || 'STEP'}`)}</p>
      ${it.title ? `<h3 class="cs-mod__title cs-col__title">${esc(it.title)}</h3>` : ''}
      ${it.note ? `<p class="cs-col__note mono">${esc(it.note)}</p>` : ''}
      ${it.note && !it.text ? '' : `<div class="cs-col__text">${text(it.text, 'DESCRIPTION')}</div>`}
    </div>`; }).join('')}</div>${(Array.from({ length: pr.reserve || 0 }, ref), '')}`;   // pr.reserve: skip asset numbers of removed cards so later numbers don't shift
// pr.phone: portrait phone recording, still poster until hovered or focused (mountPhones)
const phone = (m, title) => `<div class="cs-phone" tabindex="0" role="button" aria-label="Play ${esc(m.alt || title || m.caption || 'recording')}">
        <video class="cs-phone__vid" src="${esc(m.src)}" muted loop playsinline preload="metadata" disablepictureinpicture></video>
        <img class="cs-phone__poster" src="${esc(m.poster)}" alt="" decoding="async"></div>
        <span class="cs-phone__hint mono" aria-hidden="true">▶ HOVER TO PLAY</span>`;
