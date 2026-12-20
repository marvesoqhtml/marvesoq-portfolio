// MARVESOQ® — project routing. URL: ?project=<slug> (History API, so the browser Back button works).
// Opening from the carousel plays the activation transition; opening from a URL (reload / shared link) shows the page directly.
// Closing (BACK, Esc or browser Back) restores the WORK section with the same card active.
// The project page is a placeholder for now: ID, title and status come from projects.js — no invented content.

import { PROJECTS, PROJECT_COUNT } from './projects.js';
import { createActivation, TIMING } from './activate.js';
import { renderCaseStudy, mountCaseStudy } from './casestudy.js';

export function createRouter({ work }) {
  const page = document.createElement('section');
  page.className = 'project'; page.id = 'project'; page.hidden = true; page.setAttribute('aria-label', 'Project');
  document.body.appendChild(page);
  const act = createActivation();
  let stopMedia = () => {};
  let current = null, pending = false;                   // open project index (or null); activation in progress

  const bySlug = slug => PROJECTS.findIndex(p => p.slug === slug);
  const render = i => {
    const p = PROJECTS[i], N = PROJECTS.length;
    const nav = { total: PROJECT_COUNT, prev: { index: (i + N - 1) % N, ...PROJECTS[(i + N - 1) % N] }, next: { index: (i + 1) % N, ...PROJECTS[(i + 1) % N] } };
    const bar = `<header class="pj-bar mono">
        <button class="pj-back" type="button">← BACK TO WORK</button>
        <span class="pj-path">MARVESOQ® / WORK [${PROJECT_COUNT}] / ${p.id}</span>
      </header>`;
    page.innerHTML = bar + (p.caseStudy ? renderCaseStudy(p, nav) : `      <div class="pj-head">
        <p class="pj-id mono">FILE_${p.id}${p.status ? ` <span class="wk-status">${p.status}</span>` : ''}</p>
        <h1 class="pj-title">${p.title}</h1>
      </div>
      <div class="pj-body mono"><p>CASE STUDY IN PREPARATION.</p></div>`);
    stopMedia(); stopMedia = mountCaseStudy(page, p);
    page.querySelector('.pj-back').addEventListener('click', back);
    page.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', back));
    page.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(+b.dataset.go)));
  };
  const show = i => {
    render(i); current = i; page.hidden = false; page.scrollTop = 0;
    document.documentElement.classList.add('in-project');
    work.select(i);                                      // keep the carousel on this card for the way back
    page.querySelector('.pj-back').focus({ preventScroll: true });
  };
  const hide = () => {
    if (current === null) return;
    const i = current; current = null; page.hidden = true; stopMedia();
    document.documentElement.classList.remove('in-project');
    work.select(i);
    document.getElementById('work').scrollIntoView({ behavior: 'instant' });
    document.getElementById('work-stage').focus({ preventScroll: true });
  };
  function back() {
    const d = history.state?.depth;                      // project pages pushed since leaving WORK
    if (d) history.go(-d);                               // → popstate → hide
    else { history.replaceState(null, '', location.pathname + '#work'); hide(); }
  }

  // carousel click / Enter on the active card
  addEventListener('marvesoq:project-open', async e => {
    if (pending || act.running || current !== null) return;   // no double activation
    pending = true;
    const i = e.detail.index, p = PROJECTS[i];
    await new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : TIMING.charge));   // card light charges up (work.js)
    await act.run({ id: p.id, title: p.title, total: PROJECT_COUNT }, () => {
      history.pushState({ project: p.slug, depth: 1 }, '', `${location.pathname}?project=${p.slug}`);
      show(i);
    });
    pending = false;
  });
  // previous / next project from a case study: direct swap (the SD-card transition is for entering from WORK)
  function go(i) {
    if (act.running) return;
    const p = PROJECTS[i], d = history.state?.depth;
    if (d) history.pushState({ project: p.slug, depth: d + 1 }, '', `${location.pathname}?project=${p.slug}`);
    else history.replaceState(null, '', `${location.pathname}?project=${p.slug}`);      // deep link: keep Back = WORK
    show(i);
  }
  addEventListener('popstate', () => {
    const i = bySlug(new URLSearchParams(location.search).get('project'));
    if (i >= 0) show(i); else hide();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && current !== null && !act.running) back(); });

  return {
    get busy() { return pending || act.running || current !== null; },
    openFromUrl() {                                       // deep link: show the page directly, Back returns to WORK
      const i = bySlug(new URLSearchParams(location.search).get('project'));
      if (i >= 0) show(i);
    },
  };
}
