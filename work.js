// MARVESOQ® — WORK: looping 3D SD-card carousel. Shares the HOME renderer + environment map; drawn only while
// the WORK section is on screen. One GLB is loaded once; the cards are clones that share its geometry and materials.
// Clicking the active card dispatches `marvesoq:project-open` on window (detail: { index, project }) — the
// project transition is not implemented yet.

import { PROJECTS } from './projects.js';
import { TIMING } from './activate.js';   // project metadata lives in projects.js
export { PROJECTS };

const CFG = {
  url: './models_live/sd-card_glass.glb',
  spacing: 1.55,      // x distance between neighbouring cards (in card heights scaled units)
  depth: 1.1,         // how far each step recedes
  turn: 0.62,         // max yaw of side cards (rad)
  fill: 0.62,         // active card height as a share of the stage height
  visible: 3.3,       // cards further than this many steps are hidden
  ease: 7,            // carousel follow speed
};

export function createWork({ THREE, loader, renderer, environment }) {
  const section = document.getElementById('work'), stage = document.getElementById('work-stage');
  const numEl = document.getElementById('work-num'), nameEl = document.getElementById('work-name'), statusEl = document.getElementById('work-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = PROJECTS.length;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  scene.environment = environment;
  const key = new THREE.DirectionalLight(0xffffff, 0.8); key.position.set(-2, 3, 4); scene.add(key);
  const blue = new THREE.PointLight(0x2400ff, 0, 4, 1.5); scene.add(blue);         // illuminates the active card only
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const rig = new THREE.Group(); scene.add(rig);                                  // whole carousel; tilts with the cursor

  const cards = [];
  let ready = false;
  loader.loadAsync(CFG.url).then(g => {
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      const m = o.material;
      if (m.name === 'PC_Glass') {   // same clear polycarbonate as the HOME console casing
        Object.assign(m, { transmission: 0.97, thickness: 0.12, ior: 1.49, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.05, attenuationDistance: 6, envMapIntensity: 1.1, specularIntensity: 1, side: THREE.FrontSide });
        m.color.set(0xf7f7f8);
      } else if (m.name === 'Pad_Silver') { Object.assign(m, { metalness: 1, roughness: 0.08, envMapIntensity: 1.6 }); }
      else m.envMapIntensity = 1.1;
    });
    const box = new THREE.Box3().setFromObject(g.scene);
    g.scene.position.sub(box.getCenter(new THREE.Vector3()));
    for (let i = 0; i < N; i++) {
      const holder = new THREE.Group(), inst = g.scene.clone(true);   // clone shares geometry + materials
      holder.add(inst); holder.userData.index = i; rig.add(holder); cards.push(holder);
      inst.traverse(o => { if (!o.isMesh) return; const n = o.material.name; if (n === 'PC_Glass') holder.userData.glass = o.material = o.material.clone(); else if (n === 'Pad_Silver') holder.userData.chrome = o.material = o.material.clone(); });   // own casing/chrome copies: reflections fade per card
      addSticker(inst, PROJECTS[i]);   // front sticker artwork; it carries its own branding, so no separate logo layer
    }
    ready = true;
  }).catch(e => console.warn('[MARVESOQ] SD card model failed to load', e));

  // project logo on the card face: a flat transparent layer just in front of the dark inner plate (model untouched).
  // Plate front in model space: x −0.542…0.538, y −0.679…0.400, z 0.098 → centred square, 78% of the plate.
  function addLogo(inst, src) {
    new THREE.TextureLoader().load(encodeURI(src), tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.magFilter = THREE.NearestFilter;                         // crisp bitmap pixels when magnified
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const a = tex.image.width / tex.image.height, s = 1.08 * 0.78;
      const logo = new THREE.Mesh(new THREE.PlaneGeometry(a >= 1 ? s : s * a, a >= 1 ? s / a : s),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
      logo.position.set(-0.002, -0.1395, 0.0985);
      logo.raycast = () => {};                                     // clicks still resolve to the card
      inst.add(logo);
    }, undefined, e => console.warn('[MARVESOQ] card logo failed to load', src, e));
  }

  // front sticker: cropped derivative of the supplied 3000px PNG (images/sd card design/<slug>-crop.webp), kept at its own
  // proportions and fitted to the dark plate's height (plate centre −0.002, −0.1395; front z 0.098), just in front of it.
  // Falls back to the project's cardLogo when no sticker exists.
  function addSticker(inst, p) {
    const src = `images/sd card design/${p.slug}-crop.webp`;
    new THREE.TextureLoader().load(encodeURI(src), tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const h = 1.04, w = h * tex.image.width / tex.image.height;
      const sticker = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
      sticker.position.set(-0.002, -0.1395, 0.0985);
      sticker.renderOrder = 1;
      sticker.raycast = () => {};                                  // clicks still resolve to the card
      inst.add(sticker);
    }, undefined, () => { if (p.cardLogo) addLogo(inst, p.cardLogo); });
  }

  // carousel state: pos follows target (both unbounded floats → seamless looping)
  let pos = 0, target = 0, active = -1, charge = -1;   // charge: activation light ramp 0 → 1 over TIMING.charge (-1 = idle)
  const api = { isBusy: () => false };
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  const wrap = d => ((d % N) + N + N / 2) % N - N / 2;           // signed distance on the loop, in [-N/2, N/2)
  const mod = i => ((i % N) + N) % N;
  const go = step => { target = Math.round(target) + step; };
  const setActive = i => {
    if (i === active) return; active = i;
    numEl.textContent = PROJECTS[i].id; nameEl.textContent = PROJECTS[i].title;
    statusEl.textContent = PROJECTS[i].status || ''; statusEl.hidden = !PROJECTS[i].status;
  };
  setActive(0);

  document.getElementById('work-prev').addEventListener('click', () => go(-1));
  document.getElementById('work-next').addEventListener('click', () => go(1));
  const inView = () => { const r = section.getBoundingClientRect(); return r.top < innerHeight * 0.98 && r.bottom > innerHeight * 0.02; };
  addEventListener('keydown', e => {
    if (!inView() || api.isBusy() || e.target.closest?.('input,textarea')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'Enter' && document.activeElement === stage) open();
  });

  // drag (pointer) + click-to-open on the active card
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let drag = null, U = 200;
  const pxPerStep = () => CFG.spacing * U;
  stage.addEventListener('pointerdown', e => {
    drag = { x: e.clientX, pos, moved: 0, t: performance.now(), lastX: e.clientX, v: 0 };
    stage.setPointerCapture(e.pointerId); stage.classList.add('is-drag');
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx));
    const now = performance.now(); drag.v = (e.clientX - drag.lastX) / Math.max(1, now - drag.t); drag.t = now; drag.lastX = e.clientX;
    target = pos = drag.pos - dx / pxPerStep();
  });
  const end = e => {
    if (!drag) return;
    stage.classList.remove('is-drag');
    if (drag.moved < 5) { if (pickActive(e)) open(); }
    else target = Math.round(pos - Math.max(-1, Math.min(1, drag.v * 120 / pxPerStep())));   // ≤1 card of momentum, then snap
    drag = null;
  };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', () => { drag = null; stage.classList.remove('is-drag'); });
  addEventListener('pointermove', e => { look.tx = e.clientX / innerWidth * 2 - 1; look.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  function pickActive(e) {
    if (!ready) return false;
    ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(cards, true)[0];
    let o = hit?.object; while (o && o.userData.index === undefined) o = o.parent;
    return o && o.userData.index === active;
  }
  function open() {   // flash the active card, then hand over to the router (router.js plays the transition)
    if (api.isBusy()) return;
    charge = 0;
    window.dispatchEvent(new CustomEvent('marvesoq:project-open', { detail: { index: active, project: PROJECTS[active] } }));
  }

  // frame: camera maps the world plane z=0 to CSS pixels (like HOME), sized from the stage box
  function render(dt, t) {
    if (!ready) return false;
    const r = stage.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    U = (r.height * CFG.fill) / 1.9;                                    // card is 1.9 units tall
    camera.aspect = vw / vh; camera.fov = 30;
    camera.position.set(0, 0, (vh / 2) / (U * Math.tan(THREE.MathUtils.degToRad(15))));
    camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
    rig.position.set((r.left + r.width / 2 - vw / 2) / U, (vh / 2 - (r.top + r.height / 2)) / U, 0);

    if (!drag) pos += (target - pos) * Math.min(1, dt * (reduced ? 30 : CFG.ease));
    setActive(mod(Math.round(pos)));
    look.x += (look.tx - look.x) * Math.min(1, dt * 3); look.y += (look.ty - look.y) * Math.min(1, dt * 3);
    rig.rotation.set(look.y * 0.06, look.x * 0.12, 0);

    const fl = reduced ? 0 : 1;
    for (const c of cards) {
      const d = wrap(c.userData.index - pos), a = Math.abs(d);
      c.visible = a < CFG.visible;
      if (!c.visible) continue;
      const s = Math.sign(d), k = Math.min(a, 1);
      // centre card flat; neighbours slide out, turn towards the centre and recede
      c.position.set(s * (k * CFG.spacing + Math.max(0, a - 1) * CFG.spacing * 0.62), Math.sin(t * 0.9 + c.userData.index) * 0.03 * fl, -a * CFG.depth);
      c.rotation.set(0, -s * k * CFG.turn, 0);
      c.scale.setScalar(1 - Math.min(a, 3) * 0.06);
      const g = c.userData.glass;   // centre card: lighter glare so the sticker reads; neighbours: softer white reflections
      if (g) { g.envMapIntensity = 0.9 - 0.45 * k; g.clearcoat = 1 - 0.6 * k; g.specularIntensity = 0.85 - 0.4 * k; }
      if (c.userData.chrome) c.userData.chrome.envMapIntensity = 1.6 - 0.6 * k;
    }
    const ac = cards[active];
    blue.position.set(ac.position.x, ac.position.y - 1.15, ac.position.z + 1.1);   // low and in front: a soft wash, not a hotspot
    if (charge >= 0) charge = Math.min(1, charge + dt * 1000 / TIMING.charge);
    const glow = charge > 0 ? charge * charge * (3 - 2 * charge) : 0;                 // smoothstep ramp, held until the page covers it
    blue.intensity += ((Math.abs(wrap(active - pos)) < 0.3 ? 1.6 + glow * 9 : 0) - blue.intensity) * Math.min(1, dt * (charge >= 0 ? 24 : 6));
    renderer.render(scene, camera);
    return true;
  }

  // jump straight to card i (used when returning from a project page)
  api.select = i => { const k = Math.round(pos), d = wrap(i - k); pos = target = k + d; setActive(mod(i)); charge = -1; };
  api.inView = inView; api.render = render;
  Object.defineProperty(api, 'active', { get: () => active });
  return api;
}
