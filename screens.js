// MARVESOQ® — console screen states.
// Each state is self-contained, so its graphics can be replaced without touching the 3D scene:
//   image:    PNG drawn centred on black (replace the file in /images to change it)
//   pixel:    true → bitmap art: whole-number scaling, no smoothing;  scale: share of the screen height (default 0.5); zoom: extra factor on the whole-pixel size
//   draw:     (ctx, w, h, t) => void — custom canvas drawing, e.g. a future game; used instead of `image`
//   animated: true → redrawn every frame while active
//   onEnter:  (console) => void — called when the state becomes active
//   onButton: (id, console) => void — input while this state is active
//             ids: up · down · left · right · center · a · b · select · start
// Default: the running avatar. START launches the Reality Lab; B returns to the avatar. (The boot screen keeps the bitmap logo.)

import { createLab } from './lab.js';
import { createAvatar } from './avatar.js';

export const DEFAULT_SCREEN = 'avatar';
const avatar = createAvatar();   // running bitmap character
const lab = createLab();   // Reality Lab (generative visuals) — renders only while its screen is active

export const SCREENS = {
  avatar:  { animated: true, onEnter: () => avatar.enter(), draw: (ctx, w, h, t) => avatar.draw(ctx, w, h, t),
             onButton: (id, c) => { if (id === 'start') c.setScreen('lab'); else avatar.input(id); } },
  logo:    { image: './images/logo-bitmap.png', pixel: true, scale: 0.5, zoom: 1.2,
             onButton: (id, c) => { if (id === 'start') c.setScreen('lab'); } },
  lab:     { animated: true, onEnter: () => lab.enter(), draw: (ctx, w, h, t) => lab.draw(ctx, w, h, t),
             onButton: (id, c) => { if (id === 'b' || id === 'start') c.setScreen('avatar'); else lab.input(id); }, state: () => lab.state },
  loading: { image: './images/screen-loading.png' },
};
