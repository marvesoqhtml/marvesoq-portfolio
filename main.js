// MARVESOQ® — HOME: interactive console.
// The WebGL canvas covers the window; the console is placed over #console-anchor, so layout changes happen in CSS.
// Screen states live in screens.js. Public hooks: window.MARVESOQ.
// Previous versions (with SD-card insertion, reused later for WORK): _archive/desktop-v2/, _archive/poster-v1/.
import { SCREENS, DEFAULT_SCREEN } from './screens.js';
import { createLoader } from './loader.js';
import { createPixelWordmark } from './wordmark.js';
import { createCursorTrail } from './cursor.js';
import { renderAbout, trackSections } from './about.js';
import { createWork } from './work.js';
import { fillWorkCount } from './projects.js';
import { createRouter } from './router.js';

renderAbout(document.getElementById('about'));
fillWorkCount();   // WORK [NN] labels from projects.js
trackSections({ home: document.getElementById('nav-home'), about: document.getElementById('nav-about'), work: document.getElementById('nav-work') });
// the 3D console only takes input / renders while HOME is (mostly) on screen
const homeInView = () => scrollY < innerHeight * 0.6;

const CONFIG = {
  consoleUrl: './models_live/console_glass.glb',
  yaw: -0.07, pitch: 0.05, roll: 0, fov: 20,          // near-frontal product view (radians)
  cursor: { yaw: 0.16, pitch: 0.09, ease: 3 },        // restrained pointer-follow rotation
  screen: { x: -0.163, y: 0.220, z: 0.098, w: 0.785, h: 0.605, radius: 0.035 },   // display plane (model coords)
  // Button hit areas (model coords: centre x/y, size w/h). The chrome is one mesh, so buttons are aligned hitboxes.
  buttons: {
    up:     { x: -0.647, y: -0.213, w: 0.09, h: 0.09 },
    down:   { x: -0.647, y: -0.383, w: 0.09, h: 0.09 },
    left:   { x: -0.733, y: -0.298, w: 0.09, h: 0.09 },
    right:  { x: -0.561, y: -0.298, w: 0.09, h: 0.09 },
    center: { x: -0.647, y: -0.298, w: 0.08, h: 0.08 },
    a:      { x:  0.365, y: -0.192, w: 0.18, h: 0.18 },
    b:      { x:  0.184, y: -0.308, w: 0.24, h: 0.24 },
    select: { x: -0.523, y: -0.532, w: 0.16, h: 0.08 },
    start:  { x: -0.331, y: -0.533, w: 0.16, h: 0.08 },
  },
  buttonZ: 0.15,                                      // front face of the buttons (model coords)
  press: { push: 0.035, kick: 0.05, attack: 0.05, decay: 10 },
  wordmark: { edge: 0.025, maxVh: 0.24 },
  led: { x: -0.163, lift: 0.07, inset: 0.05, w: 0.34, h: 0.026, color: 0x2400ff, core: 0x6f66ff, glow: 0.55, light: 0.14 },   // model coords
  reflect: { depth: 0.32, gap: 0.01 },
  // status LEDs on the circuit board (model coords; z just above the PCB): power · activity · lab · input
  status: { y: -0.17, z: -0.045, xs: [-0.34, -0.29, -0.24, -0.19], size: 0.016 },              // ground reflection: share of console height, gap below it (world units)
};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = id => document.getElementById(id);
const stage = $('stage'), canvas = $('scene'), anchorEl = $('console-anchor'), status = $('status');

/* ---------- boot screen: real progress from fonts, screen images and the console model ---------- */
const bootEl = $('boot');
if (document.documentElement.classList.contains('no-boot')) bootEl.hidden = true;
const boot = createLoader(bootEl, { logo: './images/logo-bitmap.png', minMs: 1800 });
boot.part('fonts', 0.1).part('images', 0.1).part('model', 0.8);
if (document.fonts) document.fonts.ready.then(() => boot.set('fonts', 1)); else boot.set('fonts', 1);

/* ---------- console API: screen states + button input ---------- */
const listeners = new Set();
const api = window.MARVESOQ = {
  config: CONFIG, screens: SCREENS, screen: DEFAULT_SCREEN,
  setScreen(name) { if (!SCREENS[name]) return console.warn('[MARVESOQ] unknown screen', name); api.screen = name; SCREENS[name].onEnter?.(api); api._draw?.(0); },
  registerScreen(name, def) { SCREENS[name] = def; },
  press(id) {                                       // physical feedback + route to the active screen
    api._press?.(id);
    SCREENS[api.screen]?.onButton?.(id, api);
    for (const fn of listeners) fn(id, api.screen);
  },
  onButton(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  loader: boot,                                     // the boot/transition component (loader.js)
};

/* keyboard mirrors the buttons */
const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'a', ' ': 'a', Backspace: 'b', Escape: 'b', Shift: 'select', s: 'start', S: 'start', Tab: null };
addEventListener('keydown', e => {
  const id = KEYS[e.key]; if (!id || e.repeat || !homeInView() || e.target.closest?.('a,input,textarea,summary')) return;
  e.preventDefault(); api.press(id);
});

/* ---------- greeting: terminal-style loop (type 110 ms/char · hold 2.2 s · delete 45 ms/char · next language) ---------- */
const GREETINGS = [['EN', 'HELLO, WORLD!', 'en'], ['ES', '¡HOLA, MUNDO!', 'es'], ['ZH-TW', '你好，世界！', 'zh-Hant']];
function typeGreeting() {
  const el = $('greet'); if (!el || el.dataset.typed) return; el.dataset.typed = 1;
  const tag = el.querySelector('.greet__tag'), txt = el.querySelector('.greet__txt');
  const show = (i, n) => { const [code, text, lang] = GREETINGS[i]; tag.textContent = `[${code}]`; txt.lang = lang; txt.textContent = [...text].slice(0, n).join(''); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {          // no typing: swap whole greetings, no blinking cursor
    txt.classList.remove('is-caret'); let i = 0; show(0, 99);
    setInterval(() => show(i = (i + 1) % GREETINGS.length, 99), 3500); return;
  }
  let i = 0, n = 0;
  const type = () => { const len = [...GREETINGS[i][1]].length; show(i, ++n); setTimeout(n < len ? type : del, n < len ? 110 : 2200); };
  const del = () => { show(i, --n); if (n > 0) setTimeout(del, 45); else { i = (i + 1) % GREETINGS.length; show(i, 0); setTimeout(type, 400); } };
  show(0, 0); setTimeout(type, 300);
}

/* ---------- wordmark: fit to the window width (capped by height) ---------- */
function fitWordmark() {
  const wm = $('wordmark'), avail = innerWidth * (1 - 2 * CONFIG.wordmark.edge);
  if (innerWidth <= 820) stage.style.removeProperty('--edge');
  wm.style.setProperty('--wm-size', '100px'); wm.style.width = 'max-content';
  const w = wm.getBoundingClientRect().width;
  const size = Math.min(100 * avail / w, innerHeight * CONFIG.wordmark.maxVh / 0.86);
  stage.style.setProperty('--wm-size', `${size.toFixed(2)}px`); wm.style.removeProperty('--wm-size'); wm.style.width = '';
}
fitWordmark();
document.fonts?.ready.then(fitWordmark);
addEventListener('resize', fitWordmark);
const trail = createCursorTrail($('trail'));             // cursor trail, updated from the render loop
const pixelMark = api.wordmark = createPixelWordmark($('wordmark'));   // 1-bit → smooth on reveal, light pixelation on hover

/* ---------- 3D scene ---------- */
async function initScene() {
  const THREE = await import('three');
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 820 ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;

  /* Studio environment: near-black dome + narrow strip lights → crisp line reflections on chrome and the clear casing
     (broad softboxes washed the casing out into a milky sheen) */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);   // opaque: transmission against a transparent clear colour read as milky white
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x101013, side: THREE.BackSide })));
  const softbox = (w, h, pos, v) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); env.add(m);
  };
  softbox(3, 20, [-11, 3, 10], 7);  softbox(2.4, 18, [12, 1, 8], 6);  softbox(22, 3, [0, 15, 4], 5);    // key / fill strips, top bar
  softbox(10, 6, [-6, 8, 13], 4.5); softbox(14, 4, [0, -8, 10], 0.35); softbox(5, 20, [-13, 1, -5], 8); softbox(5, 20, [13, 1, -5], 7); softbox(18, 3, [0, 12, -8], 4);   // front soft, floor bounce, soft rims L/R/top
  scene.environment = pmrem.fromScene(env, 0.02).texture;
  const key = new THREE.DirectionalLight(0xffffff, 0.8); key.position.set(-2, 3, 4); scene.add(key);

  /* Camera: world plane z = 0 maps 1 world unit to U CSS px; U is chosen so the console body fits #console-anchor */
  const camera = new THREE.PerspectiveCamera(CONFIG.fov, 1, 0.1, 80);
  let U = 200, vw = innerWidth, vh = innerHeight;
  const toWorld = (x, y, out = new THREE.Vector3()) => out.set((x - vw / 2) / U, (vh / 2 - y) / U, 0);
  const resize = () => { vw = innerWidth; vh = innerHeight; renderer.setSize(vw, vh, false); camera.aspect = vw / vh; };
  resize(); addEventListener('resize', resize);

  const pivot = new THREE.Group(); scene.add(pivot);
  pivot.rotation.set(CONFIG.pitch, CONFIG.yaw, CONFIG.roll);
  const pivotBase = new THREE.Vector3();
  const bodySize = new THREE.Vector3(1.6, 1.6, 1), bodyOffset = new THREE.Vector3();   // rotated casing bbox (charms excluded)
  const fill = () => parseFloat(getComputedStyle(stage).getPropertyValue('--fill')) || 0.82;

  function place() {   // every frame: a getBoundingClientRect keeps the scene glued to the layout
    const r = anchorEl.getBoundingClientRect(), f = fill();
    U = Math.max(40, Math.min(r.width * 0.86 / bodySize.x, r.height * f / bodySize.y));
    camera.position.set(0, 0, (vh / 2) / (U * Math.tan(THREE.MathUtils.degToRad(CONFIG.fov / 2))));
    camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
    toWorld(r.left + r.width / 2, r.top + r.height / 2, pivotBase).sub(bodyOffset);
  }

  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(CONFIG.consoleUrl, e => { const p = e.loaded / (e.total || e.loaded); boot.set('model', p * 0.95); status.textContent = `LOADING MODEL ${Math.round(p * 100)}%`; });

  /* Materials come from Blender: keep them, only tune the glass for WebGL transmission (unchanged from the previous version) */
  const model = gltf.scene;
  model.traverse(o => {
    if (!o.isMesh) return;
    const m = o.material;
    if (m.name === 'PC_Glass') {
      // casing (own mesh + material), approved semi-translucent milky polycarbonate: front faces only,
      // a little diffuse white + light internal blur, glossy clearcoat keeps the edge reflections
      Object.assign(m, { transmission: 0.97, thickness: 0.12, ior: 1.49, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.05, attenuationDistance: 6, envMapIntensity: 1.1, specularIntensity: 1, side: THREE.FrontSide });
      m.color.set(0xf7f7f8); m.specularColor.set(0xffffff); m.attenuationColor = new THREE.Color(1, 1, 1);   // clearer, no smoky tint
    } else {
      m.envMapIntensity = 1.1;
      if (m.name === 'Chrome') { m.roughness = 0.07; m.envMapIntensity = 1.6; }
      if (m.name === 'PCB_Dark') { m.color.multiplyScalar(2.4); m.roughness = 0.42; m.envMapIntensity = 1.4; }   // board reads through the casing
      if (m.name === 'Chip_Black') { m.color.multiplyScalar(1.8); m.roughness = 0.22; m.envMapIntensity = 1.5; }
    }
  });
  const c = new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3());
  model.position.sub(c);
  pivot.add(model); api.console = pivot;
  pivot.updateMatrixWorld(true);
  const body = model.getObjectByName('Console_PC_Glass') || model;
  const bb = new THREE.Box3().setFromObject(body); bb.getSize(bodySize); bb.getCenter(bodyOffset); bodyOffset.z = 0;

  /* Blue LED strip (separate geometry, not part of the GLB): core bar + additive glow + a short-range light for spill on chrome */
  const LED = CONFIG.led, lb = new THREE.Box3().setFromBufferAttribute(body.geometry.attributes.position);   // casing bbox, model coords
  const ledPos = new THREE.Vector3(LED.x, lb.min.y + LED.lift, lb.max.z - LED.inset).sub(c);
  const ledCore = new THREE.Mesh(new THREE.CapsuleGeometry(LED.h / 2, LED.w - LED.h, 4, 12), new THREE.MeshBasicMaterial({ color: LED.core, toneMapped: false }));
  ledCore.rotation.z = Math.PI / 2; ledCore.scale.z = 0.6; ledCore.position.copy(ledPos); model.add(ledCore);
  const glowTex = (() => {
    const g = document.createElement('canvas'); g.width = 256; g.height = 64; const x = g.getContext('2d');
    const gr = x.createRadialGradient(128, 32, 0, 128, 32, 128); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 256, 64); return new THREE.CanvasTexture(g);
  })();
  const ledGlow = new THREE.Mesh(new THREE.PlaneGeometry(LED.w * 2.6, LED.w * 0.62),
    new THREE.MeshBasicMaterial({ map: glowTex, color: LED.color, transparent: true, opacity: LED.glow, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  ledGlow.position.copy(ledPos).setZ(ledPos.z + 0.06); model.add(ledGlow);
  const ledLight = new THREE.PointLight(LED.color, LED.light, 0.9, 2); ledLight.position.copy(ledPos).setZ(ledPos.z + 0.08); model.add(ledLight);

  /* Status LEDs (separate tiny emissive meshes on the PCB): each has an on colour, a dim "off" level and a small halo */
  const ST = CONFIG.status, dotTex = (() => {
    const g = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), x = g.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(g);
  })();
  const statusLeds = [0xffffff, 0x3dff6e, 0x2400ff, 0xffa31a].map((col, i) => {
    const on = new THREE.Color(col);
    const dot = new THREE.Mesh(new THREE.BoxGeometry(ST.size, ST.size * 0.7, ST.size * 0.5), new THREE.MeshBasicMaterial({ color: on.clone(), toneMapped: false }));
    dot.position.set(ST.xs[i] - c.x, ST.y - c.y, ST.z - c.z); model.add(dot);
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(ST.size * 4, ST.size * 4),
      new THREE.MeshBasicMaterial({ map: dotTex, color: on.clone(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    halo.position.copy(dot.position).setZ(dot.position.z + 0.01); model.add(halo);
    return { on, dot, halo };
  });
  const setLed = (l, v) => { l.dot.material.color.copy(l.on).multiplyScalar(0.12 + 0.88 * v); l.halo.material.opacity = 0.35 * v; };
  let activity = 0, nextBlink = 0, inputT = 9;
  api.onButton(() => { inputT = 0; activity = 1; });
  function updateStatus(dt, tt) {
    inputT += dt;
    if (tt > nextBlink) {                       // irregular "processing" bursts; busier while the lab is running
      const busy = api.screen === 'lab';
      activity = Math.random() < (busy ? 0.75 : 0.35) ? 1 : 0;
      nextBlink = tt + (busy ? 0.05 + Math.random() * 0.12 : 0.08 + Math.random() * 0.9);
    }
    setLed(statusLeds[0], 0.85);                                  // power
    setLed(statusLeds[1], activity);                              // activity
    setLed(statusLeds[2], api.screen === 'lab' ? 1 : 0);          // reality lab active
    setLed(statusLeds[3], Math.max(0, 1 - inputT / 0.18));        // button input
  }

  /* Screen: canvas texture on a plane in front of the display; states from screens.js */
  const S = CONFIG.screen, PX = 1264, PY = Math.round(PX * S.h / S.w);
  const cv = document.createElement('canvas'); cv.width = PX; cv.height = PY;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(S.w, S.h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  screen.position.set(S.x - c.x, S.y - c.y, S.z - c.z); model.add(screen); api.screenMesh = screen;
  // cover glass: a faint diagonal sheen just in front of the display (additive, never darkens the content)
  const sheenTex = (() => {
    const g = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }), x = g.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 256, 256);
    gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.28, 'rgba(255,255,255,.12)'); gr.addColorStop(0.34, 'rgba(255,255,255,0)');
    gr.addColorStop(0.62, 'rgba(255,255,255,0)'); gr.addColorStop(0.7, 'rgba(255,255,255,.18)'); gr.addColorStop(0.76, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(g);
  })();
  const coverGlass = new THREE.Mesh(new THREE.PlaneGeometry(S.w, S.h),
    new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  coverGlass.position.copy(screen.position).setZ(screen.position.z + 0.003); model.add(coverGlass);

  /* Powered-on display look, applied after every screen draw: lifted charcoal black (#080808), restrained bloom,
     soft backlight at the edges, and a faint LCD pixel grid. Cached per canvas size. */
  const fx = {};
  function screenFX(g, W, H) {
    let f = fx[W];
    if (!f) {
      const cell = Math.max(4, Math.round(W / 128)), line = Math.max(1, Math.round(cell / 5));
      const pc = Object.assign(document.createElement('canvas'), { width: cell, height: cell }), px = pc.getContext('2d');
      px.fillStyle = 'rgba(0,0,0,.3)'; px.fillRect(0, cell - line, cell, line); px.fillRect(cell - line, 0, line, cell - line);
      const edge = Object.assign(document.createElement('canvas'), { width: W, height: H }), ex = edge.getContext('2d');
      ex.fillStyle = 'rgb(8,8,8)'; ex.fillRect(0, 0, W, H);
      const rg = ex.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.72);
      rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(26,26,30,1)');
      ex.fillStyle = rg; ex.fillRect(0, 0, W, H);
      const bc = Object.assign(document.createElement('canvas'), { width: W >> 3, height: H >> 3 });
      f = fx[W] = { grid: g.createPattern(pc, 'repeat'), edge, bc, bx: bc.getContext('2d', { willReadFrequently: true }) };
    }
    f.bx.clearRect(0, 0, f.bc.width, f.bc.height); f.bx.drawImage(g.canvas, 0, 0, f.bc.width, f.bc.height);
    g.save(); g.imageSmoothingEnabled = true; g.globalCompositeOperation = 'lighter';
    g.globalAlpha = 0.2; g.drawImage(f.bc, 0, 0, W, H);          // bloom: blurred copy, added back faintly
    g.globalAlpha = 1; g.drawImage(f.edge, 0, 0);                 // lifted black + edge backlight
    g.globalCompositeOperation = 'source-over'; g.fillStyle = f.grid; g.fillRect(0, 0, W, H);   // pixel grid
    g.restore();
  }

  const images = {};
  await Promise.all(Object.entries(SCREENS).filter(([, d]) => d.image).map(([k, d]) => new Promise(res => {
    const im = new Image(); im.onload = () => { images[k] = im; res(); }; im.onerror = () => { console.warn('[MARVESOQ] missing screen image', d.image); res(); }; im.src = d.image;
  })));
  boot.set('images', 1);
  // Animated screens (Reality Lab) draw into a half-resolution canvas with no mipmaps, re-uploaded every frame;
  // static screens keep the full-resolution, mipmapped texture.
  const LX = PX >> 1, LY = PY >> 1, lcv = Object.assign(document.createElement('canvas'), { width: LX, height: LY }), lctx = lcv.getContext('2d', { willReadFrequently: true });   // CPU-backed: cheaper per-frame texture upload
  const ltex = new THREE.CanvasTexture(lcv); Object.assign(ltex, { colorSpace: THREE.SRGBColorSpace, generateMipmaps: false, minFilter: THREE.LinearFilter });
  api._draw = t => {
    const def = SCREENS[api.screen] || {};
    if (def.animated) {
      if (screen.material.map !== ltex) { screen.material.map = ltex; screen.material.needsUpdate = true; }
      lctx.save(); lctx.beginPath(); lctx.roundRect(0, 0, LX, LY, S.radius / S.w * LX); lctx.clip();
      lctx.fillStyle = '#000'; lctx.fillRect(0, 0, LX, LY); def.draw(lctx, LX, LY, t); screenFX(lctx, LX, LY); lctx.restore();
      ltex.needsUpdate = true; return;
    }
    if (screen.material.map !== tex) { screen.material.map = tex; screen.material.needsUpdate = true; }
    ctx.clearRect(0, 0, PX, PY);
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, PX, PY, S.radius / S.w * PX); ctx.clip();
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, PX, PY);
    if (def.draw) def.draw(ctx, PX, PY, t);
    else { const im = images[api.screen] || (def.image && images[api.screen]);
      if (im && def.pixel) {   // bitmap art: whole-number scale, no smoothing → crisp pixel edges
        const k = Math.max(1, Math.floor(Math.min(PX, PY) * (def.scale || 0.5) / Math.max(im.width, im.height)) * (def.zoom || 1)), w = im.width * k, h = im.height * k;
        ctx.imageSmoothingEnabled = false; ctx.drawImage(im, Math.round((PX - w) / 2), Math.round((PY - h) / 2), w, h); ctx.imageSmoothingEnabled = true;
      } else if (im) { const k = Math.min(PX / im.width, PY / im.height), w = im.width * k, h = im.height * k; ctx.drawImage(im, (PX - w) / 2, (PY - h) / 2, w, h); } }
    screenFX(ctx, PX, PY); ctx.restore(); tex.needsUpdate = true;
  };
  api._draw(0);

  /* Buttons: invisible hitboxes (raycast) + a soft glint that pulses on press */
  const glintTex = (() => {
    const g = document.createElement('canvas'); g.width = g.height = 128; const x = g.getContext('2d');
    const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(g);
  })();
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const btns = {}, hits = [];
  for (const [id, b] of Object.entries(CONFIG.buttons)) {
    const hit = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, 0.08), hitMat);
    hit.position.set(b.x - c.x, b.y - c.y, CONFIG.buttonZ - c.z); hit.userData.id = id; model.add(hit); hits.push(hit);
    const glint = new THREE.Mesh(new THREE.PlaneGeometry(b.w * 1.5, b.h * 1.5),
      new THREE.MeshBasicMaterial({ map: glintTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    glint.position.copy(hit.position).setZ(hit.position.z + 0.045); model.add(glint);
    btns[id] = { hit, glint, t: 9, hover: 0 };
  }
  const pressEnv = t => t < CONFIG.press.attack ? t / CONFIG.press.attack : Math.exp(-(t - CONFIG.press.attack) * CONFIG.press.decay);
  let kick = { x: 0, y: 0, t: 9 };
  api._press = id => { const b = btns[id]; if (!b) return; b.t = 0; kick = { x: CONFIG.buttons[id].x, y: CONFIG.buttons[id].y, t: 0 }; };

  /* Pointer: cursor-follow target + button hover/press via raycasting (the canvas itself takes no pointer events) */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), look = { x: 0, y: 0, tx: 0, ty: 0 };
  let hovered = null;
  const pick = e => {
    ndc.set(e.clientX / vw * 2 - 1, -(e.clientY / vh) * 2 + 1); ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(hits, false)[0]?.object.userData.id || null;
  };
  addEventListener('pointermove', e => {
    look.tx = e.clientX / vw * 2 - 1; look.ty = e.clientY / vh * 2 - 1;
    if (e.pointerType === 'mouse') { hovered = e.target.closest?.('.about, .work') || !homeInView() ? null : pick(e); document.body.classList.toggle('is-btn', !!hovered); }
  }, { passive: true });
  addEventListener('pointerleave', () => { look.tx = look.ty = 0; hovered = null; });
  document.addEventListener('mouseleave', () => { look.tx = look.ty = 0; });
  addEventListener('pointerdown', e => {
    if (e.target.closest?.('a, .about, .work') || !homeInView()) return;
    const id = pick(e); if (id) { e.preventDefault(); api.press(id); }
  });

  place();
  stage.classList.add('has-model');
  const work = createWork({ THREE, loader, renderer, environment: scene.environment });   // WORK carousel: same renderer, own scene
  const router = createRouter({ work });               // ?project=<slug> pages + activation transition
  work.isBusy = () => router.busy;

  /* Ground reflection: the lower part of the rendered console, mirrored about a fixed floor line into a small 2D canvas
     (copied right after render, so no second 3D pass). Fades out via a CSS mask. */
  const rcv = $('reflect'), rctx = rcv.getContext('2d');
  function reflect() {
    const r = anchorEl.getBoundingClientRect(), pr = renderer.getPixelRatio();
    const w = bodySize.x * U * 1.5, h = bodySize.y * U * CONFIG.reflect.depth;
    const floor = r.top + r.height / 2 + bodySize.y * U / 2 + CONFIG.reflect.gap * U, x0 = r.left + r.width / 2 - w / 2;
    if (rcv.width !== Math.round(w * pr) || rcv.height !== Math.round(h * pr)) {
      rcv.width = Math.round(w * pr); rcv.height = Math.round(h * pr);
      Object.assign(rcv.style, { width: `${w}px`, height: `${h}px` });
    }
    rcv.style.transform = `translate(${x0}px, ${floor}px)`;
    rctx.setTransform(1, 0, 0, -1, 0, rcv.height); rctx.clearRect(0, 0, rcv.width, rcv.height);
    rctx.drawImage(canvas, x0 * pr, (floor - h) * pr, w * pr, h * pr, 0, 0, rcv.width, rcv.height);
  }

  /* render loop */
  const clock = new THREE.Clock();
  let booted = false;
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.1), tt = clock.elapsedTime, fl = REDUCED ? 0 : 1;
    place();
    const k = REDUCED ? 1 : Math.min(1, dt * CONFIG.cursor.ease);
    const cf = REDUCED ? 0.25 : 1;                  // reduced motion: a quarter of the cursor response, no easing
    look.x += (look.tx * cf - look.x) * k; look.y += (look.ty * cf - look.y) * k;
    kick.t += dt; const kp = pressEnv(kick.t) * (REDUCED ? 0.3 : 1);

    pivot.position.copy(pivotBase);
    pivot.position.y += fl * Math.sin(tt * 0.9) * 0.012;
    pivot.position.z -= kp * CONFIG.press.push;
    pivot.rotation.set(
      CONFIG.pitch + look.y * CONFIG.cursor.pitch + fl * Math.sin(tt * 0.6) * 0.006 - kp * kick.y * CONFIG.press.kick,
      CONFIG.yaw + look.x * CONFIG.cursor.yaw + fl * Math.sin(tt * 0.45) * 0.012 + kp * kick.x * CONFIG.press.kick,
      CONFIG.roll + fl * Math.sin(tt * 0.7) * 0.004);

    for (const [id, b] of Object.entries(btns)) {
      b.t += dt; b.hover += ((hovered === id ? 1 : 0) - b.hover) * Math.min(1, dt * 12);
      b.glint.material.opacity = 0.28 * pressEnv(b.t) + 0.07 * b.hover;
    }
    trail.update(dt);
    if (document.documentElement.classList.contains('in-project')) return;   // project page covers everything
    const onWork = booted && work.inView(); rcv.style.visibility = onWork ? 'hidden' : '';
    if (onWork) { work.render(dt, tt); return; }      // WORK on screen: draw the card carousel instead of the console
    if (booted && scrollY > innerHeight) return;   // HOME fully scrolled away: skip the 3D frame
    updateStatus(dt, tt);
    if (SCREENS[api.screen]?.animated) api._draw(tt);
    renderer.render(scene, camera);
    reflect();
    if (!booted) { booted = true; boot.finish().then(() => { pixelMark.reveal(); typeGreeting(); router.openFromUrl(); }); }   // reveal only after the first complete frame
  });
}

initScene().catch(err => {
  console.warn('[MARVESOQ] 3D scene not loaded:', err);
  status.textContent = location.protocol === 'file:' ? 'MODEL BLOCKED — OPEN VIA LOCAL SERVER' : 'MODEL NOT LOADED';
  boot.fail(status.textContent);
  setTimeout(() => pixelMark.reveal(), 2500);
});
