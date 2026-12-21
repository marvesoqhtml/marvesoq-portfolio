// MARVESOQ® — ABOUT section ("character profile"). All About content lives in ABOUT below: edit text here, not in index.html.
// Rendered into <section id="about">. Toggles are native <details> or buttons with aria-expanded (keyboard accessible).

export const ABOUT = {
  profile: {
    name: 'MARQUISHA NOVELO',
    role: 'INTERACTION DESIGNER / CREATIVE DEVELOPER',
    origin: 'BELIZEAN — BASED IN TAIPEI, TAIWAN',
    bio: "I'm a Belizean interaction designer and creative developer. From graphic design to creative technology, I explore design through code, immersive experiences and experimentation — always learning through making.",
  },
  // spoken languages as character stats: segments lit out of 10 (a visual level, not a measured score)
  languages: [['ENGLISH', 'NATIVE', 10], ['ESPAÑOL', 'FLUENT', 8], ['中文', 'ELEMENTARY', 3]],
  // tools: [short glyph, full name]. Glyphs are temporary text icons until accurate pixel logos are supplied.
  toolkit: [
    ['VISUAL DESIGN', [['Ps', 'Adobe Photoshop'], ['Ai', 'Adobe Illustrator'], ['Id', 'Adobe InDesign'], ['Pr', 'Adobe Premiere Pro'], ['Fg', 'Figma']]],
    ['DEVELOPMENT', [['C#', 'C#'], ['Py', 'Python'], ['Jv', 'Java'], ['</>', 'HTML']]],
    ['XR & IMMERSIVE MEDIA', [['Un', 'Unity'], ['UE', 'Unreal Engine'], ['Bl', 'Blender'], ['Aero', 'Adobe Aero']]],
    ['CREATIVE TECHNOLOGY', [['TD', 'TouchDesigner'], ['Ar', 'Arduino']]],
  ],
  toolkitQuick: ['Ps', 'Ai', 'Fg', 'C#', 'Py', 'Un', 'UE', 'Ar'],   // compact default selection
  education: [
    { school: 'NATIONAL TAIPEI UNIVERSITY OF TECHNOLOGY', years: '2023–2027', degree: 'Bachelor of Science (B.Sc.) — Expected 2027', program: 'Interaction Design and Innovation',
      stats: [['4.00', 'CURRENT CGPA'], ['#01', 'CLASS RANK', true]] },
    { school: "ST. JOHN'S COLLEGE JUNIOR COLLEGE", years: '2021–2023', program: 'Associate in Arts — Commercial Graphic Design',
      stats: [['3.94', 'CGPA']], note: 'Highest in Humanities Department' },
  ],
  // academic record & awards, newest first
  record: [
    ['2025–2026', ['Best VR Design — Exhibition Award', 'MOFA Academic Achievement Award']],
    ['2024–2025 · AY 113', ['NTUT Book Award (國立臺北科技大學書卷獎獎狀) — Semesters 1 & 2', 'Certificate of Merit (獎狀) — Semester 1']],
    ['2023–2024 · AY 112', ['NTUT Book Award (國立臺北科技大學書卷獎獎狀)', 'Best Fine Arts — IxDisk Exhibition', 'Certificate of Merit (獎狀) — Semester 1']],
    ['2023', ["Highest Academic Achievement — Humanities Department, St. John's College Junior College"]],
    ['2016–2021', ['Muffles College High School — Business Program', 'CGPA 4.00 / 4.00 — Valedictorian']],
  ],
  experience: [
    ['DESIGN & DEVELOPMENT', 'Freelance design, VR development and graduation project team coordination.'],
    ['MEDIA & CULTURE', "Belizean Embassy media design and photography, Belizean artists' exhibition, embassy magazine competition and International Student Association media support."],
    ['EDUCATION & LEADERSHIP', 'IoT camp instructor teaching AI and Arduino in English to young students in Taiwan, class representative, IxDisk exhibition organization and curation support.'],
  ],
  // character hotspots: box in % of the image (left, top, width, height) — the boxes move with the image, so they stay aligned
  character: {
    src: './images/about-character.png', w: 1086, h: 1448, alt: 'Pixel-art illustration of Marquisha holding a laptop',
    spots: [
      { id: 'head',       exe: 'creative.exe',  box: [38, 13, 29, 20], text: 'Creative thinking, experimentation and curiosity.' },
      { id: 'headphones', exe: 'media.exe',     box: [44, 33.5, 22, 12], text: 'Audiovisual media, photography and new media.' },
      { id: 'laptop',     exe: 'developer.exe', box: [60, 37, 27, 23], text: 'Creative coding, XR development and interactive systems.' },
      { id: 'hands',      exe: 'design.exe',    box: [44, 47, 14, 9], text: 'Visual design, illustration and digital craftsmanship.' },
      { id: 'shoes',      exe: 'journey.exe',   box: [28, 66, 36, 22], text: 'From Belize to Taiwan, from graphic design to creative technology.' },
    ],
  },
  contact: { status: 'OPEN TO OPPORTUNITIES', email: 'marquishanovelo04@gmail.com', instagram: 'marvesoq_' },
};

// 1-bit pixel marks for tools whose logo reduces cleanly to a few pixels ('#' = lit). Tools not listed keep a text glyph.
export const PIXEL = {
  Figma: ['.###.###.', '####.####', '####.####', '.###.###.', '.........', '.###..##.', '####.####', '####.####', '.###..##.', '.........', '.###.....', '####.....', '####.....', '.###.....'],
  Arduino: ['..####....####..', '.#....#..#....#.', '#......##..#...#', '#.###..##.###..#', '#......##..#...#', '.#....#..#....#.', '..####....####..'],
  Java: ['...#..#.....', '..#..#......', '...#..#.....', '............', '#########...', '#.......####', '#.......#..#', '#.......####', '.#.....#....', '..#####.....', '###########.'],
  'Unreal Engine': ['...######...', '.##......##.', '.#........#.', '#..##..##..#', '#..##..##..#', '#..##..##..#', '#..##..##..#', '#..######..#', '.#..####..#.', '.##......##.', '...######...'],
  Unity: ['.....##.....', '...##..##...', '.##......##.', '#..##..##..#', '#....##....#', '#....##....#', '#....##....#', '#....##....#', '.##..##..##.', '...##..##...', '.....##.....'],
  HTML: ['############', '#..........#', '#..######..#', '#..#.......#', '#..######..#', '#.......#..#', '#.......#..#', '#..######..#', '.#........#.', '..#......#..', '...######...'],
};
const pixelSvg = rows => {
  const w = Math.max(...rows.map(r => r.length)), h = rows.length, s = Math.max(w, h), ox = (s - w) / 2, oy = (s - h) / 2;
  const px = rows.flatMap((r, y) => [...r].map((c, x) => c === '#' ? `<rect x="${x + ox}" y="${y + oy}" width="1" height="1"/>` : '')).join('');
  return `<svg viewBox="0 0 ${s} ${s}" aria-hidden="true">${px}</svg>`;
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const block = (n, title, body, cls = '') =>
  `<section class="ab-block ${cls}" aria-labelledby="ab-${n}"><h3 class="ab-label mono" id="ab-${n}"><span>${String(n).padStart(2, '0')}</span>${title}</h3>${body}</section>`;
const icon = ([g, name]) => `<li class="ab-icon" tabindex="0" aria-label="${esc(name)}" data-name="${esc(name)}">${PIXEL[name] ? pixelSvg(PIXEL[name]) : `<span aria-hidden="true">${esc(g)}</span>`}</li>`;

export function renderAbout(root) {
  const A = ABOUT, P = A.profile, C = A.contact;
  const allTools = A.toolkit.flatMap(([, t]) => t);

  const center = [
    block(1, 'PROFILE', `<p class="ab-name">${esc(P.name)}</p><p class="ab-meta mono">${esc(P.role)}</p><p class="ab-meta ab-meta--dim mono">${esc(P.origin)}</p><p class="ab-bio">${esc(P.bio)}</p>`),
    block(2, 'SPOKEN LANGUAGES', `<ul class="ab-stats">${A.languages.map(([l, lv, n]) =>
      `<li><span class="ab-stat__lang">${esc(l)}</span><span class="ab-bar" role="img" aria-label="${esc(l)}: ${esc(lv)}">${
        Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}" style="--i:${i}"></i>`).join('')}</span><span class="ab-stat__lv mono">${esc(lv)}</span></li>`).join('')}</ul>`, 'ab-block--stats'),
    block(3, 'TECHNICAL TOOLKIT', `<ul class="ab-icons ab-icons--quick">${A.toolkitQuick.map(g => icon(allTools.find(t => t[0] === g))).join('')}</ul>
      <details class="ab-more ab-more--tools"><summary class="mono" data-open="[ HIDE TOOLS − ]">[ VIEW ALL TOOLS + ]</summary>
      ${A.toolkit.map(([cat, tools]) => `<div class="ab-cat"><p class="ab-cat__name mono">${esc(cat)}</p><ul class="ab-icons">${tools.map(icon).join('')}</ul></div>`).join('')}</details>`),
  ].join('');

  const right = [
    block(4, 'EDUCATION', A.education.map(e => `<div class="ab-edu">
      <div class="ab-edu__head"><p class="ab-strong mono">${esc(e.school)}</p><p class="ab-years mono">${esc(e.years)}</p></div>
      ${e.degree ? `<p class="ab-edu__prog">${esc(e.degree)}</p>` : ''}<p class="ab-edu__prog">${esc(e.program)}</p>
      <div class="ab-edu__stats">${e.stats.map(([v, l, hi]) => `<p class="ab-num${hi ? ' is-hi' : ''}"><b>${esc(v)}</b><span class="mono">${esc(l)}</span></p>`).join('')}</div>
      ${e.note ? `<p class="ab-note mono">${esc(e.note)}</p>` : ''}</div>`).join('')
      + `<details class="ab-more"><summary class="mono" data-open="[ ACADEMIC RECORD & AWARDS − ]">[ ACADEMIC RECORD & AWARDS + ]</summary>
        <dl class="ab-record">${A.record.map(([y, items]) => `<dt class="mono">${esc(y)}</dt><dd><ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></dd>`).join('')}</dl></details>`),
    block(5, 'EXPERIENCE', `<ul class="ab-exp" id="ab-exp">${A.experience.map(([k, v]) => `<li><p class="ab-exp__k mono">${esc(k)}</p><p class="ab-exp__v">${esc(v)}</p></li>`).join('')}</ul>
      <button class="ab-toggle mono" type="button" aria-expanded="false" aria-controls="ab-exp">[ VIEW EXPERIENCE + ]</button>`),
  ].join('');

  root.innerHTML = `
    <header class="ab-head">
      <p class="ab-sub mono">&lt;USER_PROFILE&gt;</p>
      <h2 class="ab-title">ABOUT (ME)</h2>
    </header>
    <div class="ab-grid">
      <div class="ab-col ab-col--l"><div class="ab-visual"><i></i><i></i><i></i><i></i>
        <div class="ab-char" style="aspect-ratio:${A.character.w} / ${A.character.h}">
          <img src="${A.character.src}" alt="${esc(A.character.alt)}" draggable="false">
          ${A.character.spots.map((s, i) => `<button class="ab-spot" type="button" data-i="${i}" style="left:${s.box[0]}%;top:${s.box[1]}%;width:${s.box[2]}%;height:${s.box[3]}%" aria-label="${esc(s.exe)}: ${esc(s.text)}"><span class="ab-spot__tag mono">${esc(s.exe)}</span></button>`).join('')}
        </div>
        <svg class="ab-wire" aria-hidden="true"><line/></svg>
        <div class="ab-panel" aria-hidden="true"><p class="ab-panel__exe mono"></p><p class="ab-panel__txt"></p></div>
      </div></div>
      <div class="ab-col ab-col--c">${center}</div>
      <div class="ab-col ab-col--r">${right}</div>
    </div>
    <footer class="ab-contact mono">
      <span class="ab-contact__status"><i class="nav__sq" aria-hidden="true"></i>${esc(C.status)}</span>
      <a class="ab-link" href="mailto:${esc(C.email)}"><span>EMAIL —</span> ${esc(C.email)}</a>
      <a class="ab-link" href="https://www.instagram.com/${esc(C.instagram)}/" target="_blank" rel="noopener"><span>INSTAGRAM —</span> @${esc(C.instagram)}</a>
      <a class="ab-contact__next ab-link" href="#work">BACK / WORK [<span data-work-count>09</span>] ↑</a>
    </footer>`;

  initCharacter(root.querySelector('.ab-visual'), A.character.spots);

  // [+]/[−] labels for details summaries
  root.querySelectorAll('.ab-more').forEach(d => {
    const s = d.querySelector('summary'), closed = s.textContent;
    d.addEventListener('toggle', () => { s.textContent = d.open ? s.dataset.open : closed; });
  });
  const tg = root.querySelector('.ab-toggle'), exp = root.querySelector('#ab-exp');
  tg.addEventListener('click', () => {
    const open = tg.getAttribute('aria-expanded') !== 'true';
    tg.setAttribute('aria-expanded', open); exp.classList.toggle('is-open', open);
    tg.textContent = open ? '[ HIDE EXPERIENCE − ]' : '[ VIEW EXPERIENCE + ]';
  });

  // minimal entrance: each block fades up once (stat bars fill segment by segment); CSS skips it under reduced motion
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  root.querySelectorAll('.ab-head, .ab-block, .ab-visual, .ab-contact').forEach(el => io.observe(el));
}

/* Character detection boxes: idle = one faint scanning box at a time; hover/focus = solid box + tag, a thin wire to an
   info panel placed in the frame corner opposite the box. Floating pauses while a box is active. */
function initCharacter(frame, spots) {
  const btns = [...frame.querySelectorAll('.ab-spot')], panel = frame.querySelector('.ab-panel'), line = frame.querySelector('.ab-wire line');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = null, scan = 0;
  const show = b => {
    active = b; frame.classList.add('is-active'); btns.forEach(x => x.classList.toggle('is-on', x === b));
    const s = spots[b.dataset.i]; panel.querySelector('.ab-panel__exe').textContent = s.exe; panel.querySelector('.ab-panel__txt').textContent = s.text;
    const F = frame.getBoundingClientRect(), r = b.getBoundingClientRect();
    const cx = (r.left + r.width / 2 - F.left) / F.width, cy = (r.top + r.height / 2 - F.top) / F.height;
    panel.dataset.x = cx < 0.5 ? 'r' : 'l'; panel.dataset.y = cy < 0.5 ? 'b' : 't';
    panel.classList.add('is-on');
    const P = panel.getBoundingClientRect();
    const bx = cx < 0.5 ? r.right : r.left, by = cy < 0.5 ? r.bottom : r.top;          // box corner facing the panel
    const px = cx < 0.5 ? P.left : P.right, py = cy < 0.5 ? P.top : P.bottom;           // panel corner facing the box
    line.setAttribute('x1', bx - F.left); line.setAttribute('y1', by - F.top); line.setAttribute('x2', px - F.left); line.setAttribute('y2', py - F.top);
    frame.querySelector('.ab-wire').classList.add('is-on');
  };
  const hide = () => {
    active = null; frame.classList.remove('is-active'); btns.forEach(x => x.classList.remove('is-on'));
    panel.classList.remove('is-on'); frame.querySelector('.ab-wire').classList.remove('is-on');
  };
  btns.forEach(b => {
    b.addEventListener('pointerenter', () => show(b)); b.addEventListener('pointerleave', () => { if (document.activeElement !== b) hide(); });
    b.addEventListener('focus', () => show(b)); b.addEventListener('blur', hide);
  });
  if (!reduced) setInterval(() => {                       // idle scan: one faint box at a time
    btns.forEach(x => x.classList.remove('is-scan'));
    if (!active) btns[scan = (scan + 1) % btns.length].classList.add('is-scan');
  }, 2400);
}

// nav: HOME / WORK / ABOUT active state follows the section in view
export function trackSections(links) {
  const order = ['home', 'work', 'about'].filter(k => links[k]);
  const update = () => {
    let cur = 'home';
    for (const k of order.slice(1)) { const el = document.getElementById(k); if (el && el.getBoundingClientRect().top < innerHeight * 0.5) cur = k; }
    order.forEach(k => k === cur ? links[k].setAttribute('aria-current', 'page') : links[k].removeAttribute('aria-current'));
  };
  addEventListener('scroll', update, { passive: true }); update();
}
