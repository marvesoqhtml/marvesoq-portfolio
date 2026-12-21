import { PIXEL } from './about.js';
// MARVESOQ® — project metadata, the single source for the WORK carousel, the WORK [NN] labels and future case-study pages.
// Order = carousel order; numbering and the project count are derived from this list.
// `status` is optional (shown as a small tag); `slug` is reserved for case-study URLs.
// SKYTHREAD technical schematic (section 03.1), drawn as inline SVG
const MYTH_FLOW = '<svg viewBox="0 0 1200 198" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sky-arw2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2400FF"/></marker></defs><rect x="2" y="4" width="200" height="92" class="b"/><text x="102" y="20" class="t3">PLAYER 01</text><text x="102" y="38" class="t1">DEFENDER</text><text x="102" y="56" class="t2">Mongolian-inspired character</text><text x="102" y="70" class="t2">Visual clues</text><text x="102" y="84" class="t2">Sight-based ability</text><rect x="2" y="102" width="200" height="92" class="b"/><text x="102" y="118" class="t3">PLAYER 02</text><text x="102" y="136" class="t1">ATTACKER</text><text x="102" y="154" class="t2">Belizean-inspired character</text><text x="102" y="168" class="t2">Auditory clues</text><text x="102" y="182" class="t2">Whispers of the night</text><path d="M202 50H224M202 148H224M224 50V148" class="l"/><path d="M224 99H242" class="l a"/><rect x="246" y="74" width="120" height="50" class="b"/><text x="306" y="95" class="t1">SCAN</text><text x="306" y="111" class="t1">QR CODE</text><path d="M366 99H392" class="l a"/><rect x="396" y="44" width="180" height="110" class="b"/><text x="486" y="62" class="t3">STAGE 01</text><text x="486" y="82" class="t1">FORGOTTEN LIBRARY</text><text x="486" y="104" class="t2">Complementary visual</text><text x="486" y="119" class="t2">and auditory clues</text><path d="M576 99H602" class="l a"/><rect x="606" y="44" width="180" height="110" class="b"/><text x="696" y="62" class="t3">STAGE 02</text><text x="696" y="82" class="t1">LAKE OF TEARS</text><text x="696" y="104" class="t2">Uncovering the story</text><text x="696" y="119" class="t2">through collaborative</text><text x="696" y="134" class="t2">questions</text><path d="M786 99H812" class="l a"/><rect x="816" y="44" width="180" height="110" class="b"/><text x="906" y="62" class="t3">STAGE 03</text><text x="906" y="82" class="t1">TRUTH</text><text x="906" y="104" class="t2">Cooperation → competition</text><text x="906" y="119" class="t2">Hide-and-seek mechanics</text><text x="906" y="134" class="t2">Different perspectives</text><path d="M996 99H1020M1020 72V126" class="l"/><path d="M1020 72H1046M1020 126H1046" class="l a"/><text x="1124" y="40" class="t3">TWO POSSIBLE ENDINGS</text><rect x="1050" y="52" width="148" height="40" class="b"/><text x="1124" y="77" class="t1">ENDING 01</text><rect x="1050" y="106" width="148" height="40" class="b"/><text x="1124" y="131" class="t1">ENDING 02</text></svg>';
const LUM_SYSTEM = '<svg viewBox="0 0 1200 198" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sky-arw2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2400FF"/></marker></defs><rect x="2" y="10" width="196" height="52" class="b"/><text x="100" y="31" class="t1">MICROPHONE</text><text x="100" y="47" class="t2">Keyword activation</text><path d="M198 36H249" class="l a"/><rect x="253" y="10" width="196" height="52" class="b"/><text x="351" y="31" class="t1">VOICE RECORDING</text><path d="M449 36H500" class="l a"/><rect x="504" y="10" width="196" height="52" class="b"/><text x="602" y="31" class="t1">PYTHON</text><text x="602" y="47" class="t2">Processing</text><path d="M700 36H751" class="l a"/><rect x="755" y="10" width="196" height="52" class="b"/><text x="853" y="31" class="t1">WAV2VEC2</text><text x="853" y="47" class="t2">Emotion recognition</text><path d="M951 36H1002" class="l a"/><rect x="1006" y="10" width="196" height="52" class="b"/><text x="1104" y="31" class="t1">POEM ASSEMBLY</text><text x="1104" y="47" class="t2">Emotion-based</text><rect x="253" y="92" width="196" height="46" class="b"/><text x="351" y="113" class="t1">GESTURE REVEAL</text><text x="351" y="129" class="t2">Poem uncovered</text><rect x="504" y="92" width="196" height="46" class="b"/><text x="602" y="113" class="t1">TOUCHDESIGNER</text><text x="602" y="129" class="t2">Generative visuals</text><path d="M504 115H453" class="l a"/><rect x="755" y="92" width="196" height="46" class="b"/><text x="853" y="113" class="t1">POEM.TXT</text><text x="853" y="129" class="t2">Output file</text><path d="M755 115H704" class="l a"/><path d="M1104 115H955" class="l a"/><text x="1110" y="108" class="t3" text-anchor="start" style="text-anchor:start">VISUAL</text><path d="M253 115H202" class="l a"/><rect x="253" y="144" width="196" height="46" class="b"/><text x="351" y="165" class="t1">NEOPIXEL LIGHTING</text><text x="351" y="181" class="t2">White / yellow</text><rect x="504" y="144" width="196" height="46" class="b"/><text x="602" y="165" class="t1">MICROCONTROLLER</text><path d="M504 167H453" class="l a"/><rect x="755" y="144" width="196" height="46" class="b"/><text x="853" y="165" class="t1">PYTHON SERIAL</text><text x="853" y="181" class="t2">Commands</text><path d="M755 167H704" class="l a"/><path d="M1104 167H955" class="l a"/><text x="1110" y="160" class="t3" text-anchor="start" style="text-anchor:start">PHYSICAL</text><path d="M253 167H202" class="l a"/><path d="M1104 62V167" class="l"/><rect x="2" y="92" width="196" height="96" class="bn"/><text x="100" y="109" class="t3">RETURN STATE</text><text x="100" y="126" class="t1">CALM LISTENING</text><rect x="18" y="140" width="10" height="10" fill="#ffffff"/><text x="36" y="143" class="t2" text-anchor="start" style="text-anchor:start">WHITE — Listening / Recording</text><rect x="18" y="156" width="10" height="10" fill="#ffd400"/><text x="36" y="165" class="t2" text-anchor="start" style="text-anchor:start">YELLOW — Poem delivered</text><path d="M100 92V66" class="n a"/></svg>';
// 1-bit node icons for POPPI_WORKFLOW ('#' = lit, 3 units per pixel); Figma comes from ABOUT's bitmap set
const POP_ICON = {
  doc: ['########...', '#......##..', '#......#.#.', '#......####', '#.........#', '#.#######.#', '#.........#', '#.#######.#', '#.........#', '#.#####...#', '#.........#', '#.#######.#', '#.........#', '###########'],
  android: ['..#........#..', '...#......#...', '....######....', '..##########..', '.############.', '.###.####.###.', '.############.', '##############', '##############'],
  kotlin: ['############', '###########.', '##########..', '#########...', '########....', '#######.....', '#######.....', '########....', '#########...', '##########..', '###########.', '############'],
  phone: ['#########', '#.......#', '#.#####.#', '#.#####.#', '#.#####.#', '#.#####.#', '#.#####.#', '#.#####.#', '#.#####.#', '#.#####.#', '#.......#', '#...#...#', '#.......#', '#########'],
  db: ['..########..', '.##########.', '############', '.##########.', '#..######..#', '##........##', '############', '.##########.', '#..######..#', '##........##', '############', '.##########.', '..########..'],
};
// icons centred as a group on x; each centred vertically in the 42-unit band from y
const popIcons = (x, y, ...sets) => {
  const U = 3, G = 14, ws = sets.map(r => Math.max(...r.map(l => l.length)) * U), tot = ws.reduce((a, b) => a + b, 0) + G * (sets.length - 1);
  let ox = x - tot / 2;
  return `<g fill="#fff" shape-rendering="crispEdges">${sets.map((rows, k) => { const oy = y + (42 - rows.length * U) / 2, gx = ox; ox += ws[k] + G;
    return rows.flatMap((r, ry) => [...r].map((c, rx) => c === '#' ? `<rect x="${gx + rx * U}" y="${oy + ry * U}" width="${U}" height="${U}"/>` : '')).join(''); }).join('')}</g>`;
};
// ISOHEART node icons (same 1-bit treatment as POP_ICON)
const ISO_ICON = {
  heart: ['.###...###.', '#####.#####', '###########', '###########', '###########', '.#########.', '..#######..', '...#####...', '....###....', '.....#.....'],
  watch: ['..#####..', '..#####..', '.#######.', '##.....##', '#.......#', '#.......#', '#.......#', '#.......#', '##.....##', '.#######.', '..#####..', '..#####..'],
  audio: ['...######...', '..#......#..', '.#........#.', '#..........#', '#..........#', '###......###', '###......###', '###......###', '###......###', '.##......##.'],
  chip: ['..#.#.#.#..', '.#########.', '##.......##', '.#.......#.', '##..###..##', '.#..###..#.', '##..###..##', '.#.......#.', '##.......##', '.#########.', '..#.#.#.#..'],
};
// node: box (dashed .bn = proposed, solid .b = implemented) with icon band, name and sub-label
const isoNode = (x, y, cls, ic, t1, t2) => `<rect x="${x}" y="${y}" width="194" height="114" class="${cls}"/>${popIcons(x + 97, y + 16, ...ic)}<text x="${x + 97}" y="${y + 82}" class="t1">${t1}</text><text x="${x + 97}" y="${y + 100}" class="t2">${t2}</text>`;
const ISO_SYSTEM = `<svg viewBox="0 0 1200 360" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sky-arw2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2400FF"/></marker></defs>`
  + `<text x="2" y="12" class="t3" text-anchor="start" style="text-anchor:start">PROPOSED PRODUCT ECOSYSTEM</text>`
  + isoNode(2, 56, 'bn', [ISO_ICON.heart], 'PULSE SENSOR', 'Physiological sensing')
  + `<path d="M99 56V36H1103" stroke-dasharray="5 4" class="l"/><path d="M601 36V52M852 36V52M1103 36V52" stroke-dasharray="5 4" class="l a"/>`
  + isoNode(504, 56, 'bn', [ISO_ICON.watch], 'WEARABLE DISPLAY', 'Visual feedback')
  + isoNode(755, 56, 'bn', [ISO_ICON.audio], 'AUDIO DEVICE', 'Auditory feedback')
  + isoNode(1006, 56, 'bn', [POP_ICON.phone], 'MOBILE APPLICATION', 'Monitoring interface')
  + `<text x="2" y="200" class="t2" text-anchor="start" style="text-anchor:start">SOLID — WORKING   ·   DASHED — PROPOSED / PARTIAL</text><path d="M2 212H1200" class="n"/>`
  + `<text x="2" y="232" class="t3" text-anchor="start" style="text-anchor:start">IMPLEMENTED PROOF OF CONCEPT</text>`
  + isoNode(2, 242, 'b', [ISO_ICON.heart], 'PULSE SENSOR', 'Readings')
  + `<path d="M196 299H249" class="l a"/>`
  + isoNode(253, 242, 'b', [ISO_ICON.chip], 'ESP32', 'Microcontroller')
  + `<path d="M447 299H500" class="l a"/>`
  + isoNode(504, 242, 'b', [POP_ICON.db], 'FIREBASE', 'Cloud database')
  + `<path d="M698 299H1103V174" stroke-dasharray="5 4" class="l a"/><text x="900" y="290" class="t3">PARTIAL IMPLEMENTATION</text></svg>`;
const POPPI_WORKFLOW = `<svg viewBox="0 0 1200 240" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sky-arw2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2400FF"/></marker><marker id="pop-arw-s" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="#2400FF"/></marker></defs><rect x="2" y="20" width="194" height="180" class="b"/>${popIcons(99, 46, POP_ICON.doc)}<text x="99" y="114" class="t3">STEP 01</text><text x="99" y="138" class="t1">RESEARCH &amp; PLANNING</text><text x="99" y="160" class="t2">Feature planning</text><path d="M196 110H249" class="l a"/><rect x="253" y="20" width="194" height="180" class="b"/>${popIcons(350, 46, PIXEL.Figma)}<text x="350" y="114" class="t3">STEP 02</text><text x="350" y="138" class="t1">FIGMA</text><text x="350" y="160" class="t2">UI/UX design</text><path d="M447 110H500" class="l a"/><rect x="504" y="20" width="194" height="180" class="b"/>${popIcons(601, 46, POP_ICON.android, POP_ICON.kotlin)}<text x="601" y="114" class="t3">STEP 03</text><text x="601" y="138" class="t1">ANDROID STUDIO</text><text x="601" y="160" class="t2">Kotlin programming</text><path d="M698 110H751" class="l a"/><rect x="755" y="20" width="194" height="180" class="b"/>${popIcons(852, 46, POP_ICON.phone)}<text x="852" y="114" class="t3">STEP 04</text><text x="852" y="138" class="t1">ANDROID APPLICATION</text><text x="852" y="160" class="t2">Functional app</text><path d="M955 110H1002" class="l a" marker-start="url(#pop-arw-s)"/><rect x="1006" y="20" width="194" height="180" class="b"/>${popIcons(1103, 46, POP_ICON.db)}<text x="1103" y="114" class="t3">DATA</text><text x="1103" y="138" class="t1">BACKEND</text><text x="1103" y="160" class="t2">Data integration</text><text x="978" y="228" class="t3">SYNC</text></svg>`;
const SKY_SCHEMATIC = '<svg viewBox="0 0 1200 400" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sky-arw2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2400FF"/></marker></defs><rect x="10" y="152" width="190" height="96" class="b"/><text x="105.0" y="195" class="t1">UNITY VR ENVIRONMENT</text><text x="105.0" y="213" class="t2">Location-based triggers</text><path d="M200 200H256" class="l a"/><rect x="260" y="152" width="170" height="96" class="b"/><text x="345.0" y="195" class="t1">ARDUINO</text><text x="345.0" y="213" class="t2">Hardware communication</text><path d="M430 200H455M455 80V320" class="l"/><path d="M455 80H486" class="l a"/><path d="M455 200H486" class="l a"/><path d="M455 320H486" class="l a"/><rect x="490" y="40" width="200" height="80" class="b"/><text x="590.0" y="66" class="t3">UNIT 01</text><text x="590.0" y="84" class="t1">MONGOLIA</text><text x="590.0" y="102" class="t2">Sandalwood</text><rect x="490" y="160" width="200" height="80" class="b"/><text x="590.0" y="186" class="t3">UNIT 02</text><text x="590.0" y="204" class="t1">TÜRKİYE</text><text x="590.0" y="222" class="t2">Turkish Rose</text><rect x="490" y="280" width="200" height="80" class="b"/><text x="590.0" y="306" class="t3">UNIT 03</text><text x="590.0" y="324" class="t1">BELIZE</text><text x="590.0" y="342" class="t2">Ocean Mist</text><path d="M690 80H715M690 200H715M690 320H715M715 80V320" class="l"/><path d="M715 200H746" class="l a"/><rect x="750" y="152" width="190" height="96" class="b"/><text x="845.0" y="195" class="t1">FAN / SCENT DELIVERY</text><text x="845.0" y="213" class="t2">Directs scented mist</text><path d="M940 200H996" class="l a"/><rect x="1000" y="164" width="190" height="72" class="b"/><text x="1095.0" y="204" class="t1">VR PASSENGER</text><text x="590" y="390" class="t3">ULTRASONIC MIST UNITS ×3</text><path d="M845 248V300" class="n"/><rect x="750" y="300" width="190" height="72" class="bn"/><text x="845" y="324" class="t3">NOTE / AIR PURIFIER</text><text x="845" y="344" class="t2">Manages lingering scent</text><text x="845" y="360" class="t2">between experiences</text></svg>';

const LIST = [
  { slug: 'the-myth-of-the-night',  title: 'THE MYTH OF THE NIGHT',
    caseStudy: {   // all media pending: add type ('image' | 'video') and src to each media slot when supplied
      intro: 'A two-player AR geocaching game inspired by La Llorona, a legend from my childhood in Belize, combining original character illustrations, asymmetric gameplay and location-based storytelling across the Taipei Tech campus.',
      hero: { type: 'image', src: 'images/MYTH OF THE NIGHT/COVER-wide.jpg', alt: 'The Myth of the Night cover: two illustrated faces framing three game cards', ratio: 16 / 9, banner: true, position: '50% 50%', trim: '8vw - 92px', caption: 'HERO IMAGE' },   // two-line title
      meta: { role: 'Character Design, Visual Storytelling & Game Design', tools: 'Procreate, Adobe Aero, Figma', duration: 'FEB — JUN 2024 (112-2)',
              type: 'AR Geocaching Game', team: 'Marquisha & Munguntsooj' },
      challenge: {
        question: 'How can a childhood legend become a shared interactive experience?',
        text: 'Growing up in Belize, I was familiar with the legend of La Llorona. During my first year at Taipei Tech, I drew upon this cultural memory to develop an interactive narrative with my teammate, exploring how character design, storytelling and gameplay could transform familiar physical spaces into an immersive experience.',
        ratio: '16 / 9',   // landscape slides shown whole
        media: [ { type: 'image', src: 'images/MYTH OF THE NIGHT/stages.png', zoom: true, alt: 'The Myth of the Night game stages', caption: 'GAME STAGES' },
                 { type: 'image', src: 'images/MYTH OF THE NIGHT/flowchart.png', zoom: true, alt: 'The Myth of the Night gameplay flowchart', caption: 'GAMEPLAY FLOW' } ],
      },
      process: {
        title: 'Bringing folklore to life through interactive storytelling.',
        align: 'rows',
        ratio: '16 / 9',   // landscape presentation slides shown whole
        reserve: 1,   // three cards; A07 stays reserved so later archive numbers are unchanged
        items: [
          { label: 'CHARACTER DESIGN', title: 'Designing two identities', caption: 'CHARACTER DESIGN', media: { type: 'image', src: 'images/MYTH OF THE NIGHT/two identies.png', zoom: true, alt: 'Character design: two playable identities' },
            text: 'I created original character illustrations inspired by Mongolian and Belizean cultural identities, using visual storytelling to communicate their distinct roles and personalities.' },
          { label: 'ASYMMETRIC GAMEPLAY', title: 'Two different perspectives', caption: 'ASYMMETRIC GAMEPLAY', media: { type: 'image', src: 'images/MYTH OF THE NIGHT/two different perspectives.png', zoom: true, alt: 'Asymmetric gameplay: two different perspectives' },
            text: 'We developed complementary player roles, where the defender discovers visual clues while the attacker receives auditory information, encouraging collaboration through different sensory experiences.' },
          { label: 'SPATIAL NARRATIVE', title: 'Turning spaces into stories', caption: 'SPATIAL NARRATIVE', media: { type: 'image', src: 'images/MYTH OF THE NIGHT/spatial image.png', zoom: true, alt: 'Spatial narrative across campus spaces' },
            text: 'We adapted the legend of La Llorona into a location-based narrative, transforming familiar campus spaces into stages of discovery, collaboration and competition. Munguntsooj led the game system and AR implementation.' },
        ],
      },
      technical: {   // 03.1 — game experience
        name: 'GAME EXPERIENCE',
        title: 'One legend. Two perspectives.',
        text: 'The game uses asymmetric interaction to give each player different abilities, information and perspectives. Players initially cooperate to uncover the legend before competing toward one of two possible endings.',
        svg: MYTH_FLOW, aspect: '1200 / 250', mediaTrim: '3vw - 43px', caption: 'GAMEPLAY DIAGRAM',
        alt: 'Player 01, the Defender: Mongolian-inspired character with visual clues and a sight-based ability. Player 02, the Attacker: Belizean-inspired character with auditory clues, the whispers of the night. Both scan a QR code, then play Stage 01 The Forgotten Library, Stage 02 Lake of Tears and Stage 03 Truth, leading to one of two possible endings.',
        mediaFirst: true, mediaRatio: '16 / 9',
        media: [ { type: 'image', src: 'images/MYTH OF THE NIGHT/defender.png', zoom: true, alt: 'Defender character sheet with visual clues', caption: 'DEFENDER / VISUAL CLUES' },
                 { type: 'image', src: 'images/MYTH OF THE NIGHT/attacker.png', zoom: true, alt: 'Attacker character sheet with auditory clues', caption: 'ATTACKER / AUDITORY CLUES' } ],
      },
      outcome: {
        title: 'From childhood folklore to shared experience.',
        text: 'The final AR game reimagines La Llorona through original illustrations, asymmetric gameplay and location-based storytelling. Playtested by two interaction design students, the experience received positive feedback on its auditory interactions and hide-and-seek mechanics.',
        media: [ { caption: 'FINAL GAMEPLAY' }, { caption: 'ILLUSTRATION & CARD DESIGN' }, { caption: 'PLAYTEST DOCUMENTATION' } ],
        trim: '50px',   // four-column record below the frame
        record: { title: 'PROJECT RECORD', fields: [['COURSE', 'Fundamental Design II'], ['YEAR', '2023–2024'], ['ACADEMIC LEVEL', 'First Year'], ['DEVELOPMENT', 'Collaborative Project'], ['EVALUATION', 'Two Participant Playtest']] },
        evidence: [],
      },
    } },
  { slug: 'isoheart',               title: 'ISOHEART',
    caseStudy: {   // all media pending: add type ('image' | 'video') and src to each media slot when supplied
      intro: 'An IoT-based equestrian monitoring concept exploring how connected wearable devices and digital interfaces could make real-time heart rate information accessible to riders.',
      hero: { type: 'image', src: 'images/ISOHEART/COVERPAGE NEW/PROJECT NAME/HIGH CONCEPT.png', ratio: 16 / 9, banner: true, position: '50% 48%', alt: 'ISOHEART wordmark and “Race with us” tagline over the poster and ESP32 proof of concept', caption: 'HERO IMAGE' },   // 4:3 cover fills the banner; position centres the wordmark and tagline
      meta: { role: 'UX Research, Product & Media Design', tools: 'Blender, Figma, Arduino, ESP32, Firebase', duration: 'SEP 2024 — JAN 2025',
              type: 'IoT & Connected Product Design', team: 'Marquisha & Munguntsooj' },
      challenge: {
        question: 'How can riders better understand their horse’s physical condition?',
        text: 'Growing up in Belize, I was familiar with competitive horse racing. This inspired me to explore how wearable technology could make heart rate information more accessible to riders and trainers during equestrian activities.',
        ratio: '4 / 3',   // landscape drawings shown whole
        media: [ { type: 'image', src: 'images/ISOHEART/DESIGN ONE_ DESIGN DRAWING.png', zoom: true, alt: 'ISOHEART design drawing: equestrian context', caption: 'EQUESTRIAN CONTEXT' },
                 { type: 'image', src: 'images/ISOHEART/DESIGN ONE_ DESIGN DRAWING 2.png', zoom: true, alt: 'ISOHEART design drawing: monitoring concept', caption: 'MONITORING CONCEPT' } ],
      },
      process: {
        title: 'Translating user needs into a connected product.',
        align: 'rows',
        ratio: '4 / 3',   // landscape cards, images shown whole
        reserve: 1,       // three cards: A07 stays reserved so later asset numbers don't shift
        items: [
          { label: 'USER RESEARCH', title: 'Understanding the rider', caption: 'USER RESEARCH',
            media: { type: 'image', src: 'images/ISOHEART/TARGET AUDIENCE 2.png', zoom: true, alt: 'ISOHEART target audience research', caption: 'USER RESEARCH' },
            text: 'Together with my teammate, I researched target users and their needs to inform the design of an equestrian monitoring system.' },
          { label: 'PRODUCT DESIGN', title: 'From sketches to 3D', caption: 'PRODUCT DESIGN',
            media: { type: 'image', src: 'images/ISOHEART/3D MODELS.png', zoom: true, alt: 'ISOHEART wearable device 3D models made in Blender', caption: 'PRODUCT DESIGN' },
            text: 'I translated my original design drawings into 3D product models using Blender, visualizing the proposed wearable devices.' },
          { label: 'MEDIA DESIGN', title: 'Communicating the concept', caption: 'MEDIA DESIGN',
            media: { type: 'image', src: 'images/ISOHEART/POSTER MEDIA DESIGN.png', zoom: true, alt: 'ISOHEART promotional poster and media design', caption: 'MEDIA DESIGN' },
            text: 'I designed promotional media to communicate the product’s purpose, functionality and visual identity.' },
        ],
      },
      technical: {   // 03.1 — product ecosystem
        name: 'PRODUCT ECOSYSTEM',
        title: 'Connecting the horse, rider and digital interface.',
        text: 'We conducted user research collaboratively, with my teammate leading the overall project and technical development. My contribution focused on translating research insights into product concepts and exploring how the proposed monitoring system could be realized as a physical proof of concept. Together, we demonstrated pulse sensor data transmission through ESP32 and Firebase, while the mobile application remained partially developed.',
        svg: ISO_SYSTEM, aspect: '1200 / 406', caption: 'PRODUCT ECOSYSTEM',
        alt: 'Proposed product ecosystem: a pulse sensor feeding a wearable display, an audio device and a mobile application. Implemented proof of concept: pulse sensor to ESP32 to Firebase, with a partial, dashed connection from Firebase to the mobile application.',
        textOnly: true,   // no media pair; A08–A09 stay reserved so the outcome keeps its numbers
        media: [ { caption: 'PRODUCT SYSTEM DESIGN' }, { caption: 'PHYSICAL PROOF OF CONCEPT' } ],
      },
      outcome: {
        title: 'From user research to connected product design.',
        text: 'Developed for Creative Design I, ISOHEART translates collaborative user research into a connected product concept and working hardware proof of concept. The project received the highest score in the class. My individual contributions included design drawings, 3D modeling, poster design and promotional video production.',
        media: [   // 3:2 photos fill the 16:9 frame (cover, positioned per photo), then the promotional video with sound
          { type: 'image', src: 'images/ISOHEART/poc poster with esp32.jpeg', fit: 'cover', position: '50% 55%', alt: 'ISOHEART poster beside the ESP32 pulse sensor proof of concept', caption: 'PHYSICAL PROOF OF CONCEPT' },
          { type: 'image', src: 'images/ISOHEART/picture with professor.jpeg', fit: 'cover', position: '50% 72%', alt: 'ISOHEART project presented with the course professor', caption: 'PROJECT RECOGNITION' },
          { type: 'video', src: 'images/ISOHEART/isoheart final VIDEO-web.mp4', alt: 'ISOHEART promotional video', caption: 'PROMOTIONAL VIDEO' },
        ],
        wide: true,   // slideshow at ~86% width, record below; section may exceed one screen
        record: { title: 'PROJECT RECORD', fields: [['COURSE', 'Creative Design I'], ['SEMESTER', '113-1'], ['DEVELOPMENT', 'Collaborative Project'], ['STATUS', 'Hardware Proof of Concept'], ['RECOGNITION', 'Highest Project Score in Class']] },
        evidence: [],
      },
    } },
  { slug: 'poppi',                  title: 'POPPI',
    caseStudy: {   // all media pending: add type ('image' | 'video') and src to each media slot when supplied
      intro: 'A mobile application designed for collectible figure enthusiasts to discover, trade and showcase their collections through a dedicated community platform.',
      hero: { type: 'image', src: 'images/POPPI/POPPI HERO IMAGE-wide.jpg', ratio: 3320 / 1080, banner: true, position: '50% 50%', trim: '6.25vw - 125px', caption: 'HERO IMAGE',
              alt: 'POPPI app screens on two phones beside the POPPI wordmark' },   // -wide.jpg: the original with its own edge colour extended 700px each side, so cover centres it at full height
      meta: { role: 'UI/UX Design & Mobile App Development', tools: 'Figma, Android Studio, Kotlin', duration: 'FEB — JUN 2025 (113-2)',
              type: 'Mobile Application', team: 'Individual Project' },
      challenge: {
        question: 'How can collecting become a more connected experience?',
        text: 'Blind-box collecting introduces challenges such as duplicate figures, fragmented trading communities and difficulty managing personal collections. Through market research, competitor analysis and persona development, I explored how a dedicated mobile platform could make collecting and trading more organized, transparent and socially engaging.',
        textOnly: true,   // text-only section; A02–A03 stay reserved so later asset numbers don't shift
        media: [ { caption: 'COLLECTING CULTURE' }, { caption: 'USER PAIN POINTS' } ],
      },
      process: {
        title: 'Designing around the collector’s journey.',
        align: 'rows',   // cards share rows: every heading row is as tall as the longest heading
        phone: true,     // portrait phone recordings, play on hover/focus
        reserve: 1,      // removed COLLECTION card keeps A07, so 03.1 and outcome numbers don't shift
        items: [
          { label: 'DISCOVERY', title: 'Personalized exploration', caption: 'DISCOVERY',
            media: { type: 'video', src: 'images/POPPI/HOMEPAGECLIP-phone.mp4', poster: 'images/POPPI/HOMEPAGECLIP-phone.jpg', caption: 'DISCOVERY', alt: 'POPPI homepage recording' },
            text: 'I designed a visual-first homepage and tag-based exploration system to help collectors discover figures through their interests and preferred brands.' },
          { label: 'TRADING', title: 'Simplifying figure trading', caption: 'TRADING',
            media: { type: 'video', src: 'images/POPPI/FIGURETRADINGCLIP-phone.mp4', poster: 'images/POPPI/FIGURETRADINGCLIP-phone.jpg', caption: 'TRADING', alt: 'POPPI figure listing and trade offer recording' },
            text: 'I developed a structured listing interface with photographs, condition details, tags and trade status to support clearer trading interactions.' },
          { label: 'COMMUNICATION', title: 'Building trust', caption: 'COMMUNICATION',
            media: { type: 'video', src: 'images/POPPI/CHATCLIP-phone.mp4', poster: 'images/POPPI/CHATCLIP-phone.jpg', caption: 'COMMUNICATION', alt: 'POPPI chat recording' },
            text: 'I designed a chat system with conversation filters, image sharing and structured trade offers to support communication between collectors.' },
        ],
      },
      technical: {
        title: 'From interface design to functional application.',
        text: 'I independently managed the entire development process, from initial research and feature planning to UI/UX design in Figma, Kotlin programming in Android Studio and backend integration supporting the application’s core functionality.',
        svg: POPPI_WORKFLOW, aspect: '1200 / 291', caption: 'DEVELOPMENT WORKFLOW',
        alt: 'Workflow: research and planning, Figma UI/UX design, Android Studio and Kotlin, functional Android application, connected both ways to backend data integration',
        textOnly: true,   // no media pair; A08–A09 stay reserved so the outcome keeps A10
        media: [ { caption: 'FIGMA DEVELOPMENT' }, { caption: 'ANDROID DEVELOPMENT' } ],
      },
      outcome: {
        title: 'From concept to a connected collecting platform.',
        text: ['The final POPPI application integrates figure discovery, trading interactions and collection management within a backend-connected Android application. Developed independently, the project demonstrates my ability to translate a product concept into a functional digital experience through both design and programming.',
               'Future development would focus on usability testing with collectible figure enthusiasts to evaluate and refine the experience.'],
        media: [   // 16:9 presentation slides shown whole, then the prototype recording
          { type: 'image', src: 'images/POPPI/CONCEPT PIC 1.png', alt: 'POPPI application concept slide', caption: 'APPLICATION CONCEPT' },
          { type: 'image', src: 'images/POPPI/CONCEPT PIC 2.png', alt: 'POPPI product identity slide', caption: 'PRODUCT IDENTITY' },
          { type: 'image', src: 'images/POPPI/CONCEPT PIC 3.png', alt: 'POPPI interface showcase slide', caption: 'INTERFACE SHOWCASE' },
          { type: 'image', src: 'images/POPPI/CONCEPT PIC 4.png', alt: 'POPPI feature concept slide', caption: 'FEATURE CONCEPT' },
          { type: 'video', src: 'images/POPPI/APP_PROTOTYPE-web.mp4', alt: 'POPPI functional application prototype recording', caption: 'FUNCTIONAL APPLICATION' },
        ],
        trim: '104px',   // two paragraphs + slide navigation: shorter frame keeps the section on one screen
        record: { title: 'PROJECT RECORD', fields: [['COURSE', 'Mobile App Design and Development'], ['SEMESTER', '113-2'], ['YEAR', '2025'], ['DEVELOPMENT', 'Individual Project']] },
        evidence: [],
      },
    } },
  { slug: 'luminaria',              title: 'LUMINARIA',
    caseStudy: {   // all media pending: add type ('image' | 'video') and src to each media slot when supplied
      intro: 'An interactive new media art installation exploring emotional connection through a listening flower that responds to human whispers with light, poetry and generative visuals.',
      hero: { type: 'image', src: 'images/LUMINARIA/luminaria hero image.png', ratio: 1440 / 1024, banner: true, position: '50% 46%', alt: 'LUMINARIA wordmark over the glowing flower installation', caption: 'HERO IMAGE' },   // position keeps the wordmark centred in the banner
      meta: { pending: true, role: 'Creative Direction & Interaction Development', tools: 'TouchDesigner, Python, Arduino, Hugging Face', duration: null,
              type: 'Interactive New Media Art', team: null },
      challenge: {
        question: 'What if a flower could listen and respond emotionally?',
        text: 'Rather than designing technology as a functional tool, LUMINARIA explores how interactive systems can create a sense of emotional presence. Inspired by the glowing flower in Tangled, the installation translates human expression into a quiet exchange of light, poetry and visual feedback.',
        fit: 'cover',
        media: [ { type: 'image', src: 'images/LUMINARIA/ARTISTIC INSPIRATION.png', alt: 'Concept sketch of a glowing flower under a glass dome', caption: 'ARTISTIC INSPIRATION' }, { type: 'image', src: 'images/LUMINARIA/CONCEPT DEVELOPMENT-crop.jpg', alt: 'Physical flower prototype with hanging crystals', caption: 'CONCEPT DEVELOPMENT' } ],
      },
      process: {
        title: 'Designing a language beyond words.',
        align: 'rows',
        items: [
          { label: 'LIGHT LANGUAGE', media: { type: 'video', src: 'images/LUMINARIA/LED TEST.mp4' }, title: 'Light as language', caption: 'LIGHT LANGUAGE',
            text: 'White light communicates active listening, while yellow light marks the delivery of a poetic response.' },
          { label: 'GENERATIVE VISUALS', media: { type: 'video', src: 'images/LUMINARIA/generative visual.mp4' }, title: 'Visualizing presence', caption: 'GENERATIVE VISUALS',
            text: 'Particle systems and ink-bleed effects in TouchDesigner create a living visual atmosphere that shifts between calm and response states.' },
          { label: 'EMOTION RECOGNITION', media: { type: 'video', src: 'images/LUMINARIA/listening through ai.mp4' }, title: 'Listening through AI', caption: 'EMOTION RECOGNITION',
            text: 'Python and an AI emotion recognition model interpret recorded speech to assemble an emotion-based poetic response.' },
          { label: 'GESTURE INTERACTION', media: { type: 'video', src: 'images/LUMINARIA/reveal through hand.mp4' }, title: 'Revealing through gesture', caption: 'GESTURE INTERACTION',
            text: 'Hand-tracking interactions allow visitors to gradually uncover the poem, transforming reading into a participatory experience.' },
        ],
      },
      technical: {
        title: 'Translating human expression into light and poetry.',
        text: 'LUMINARIA connects voice recognition, AI emotion detection, Python processing, TouchDesigner and physical lighting into a continuous interaction loop. The system translates recorded speech into an emotion-based poetic response, coordinating digital visuals with physical feedback.',
        svg: LUM_SYSTEM, aspect: '1200 / 250', mediaTrim: '3vw - 41px', mediaRatio: '16 / 9',   // landscape slide previews caption: 'SYSTEM DIAGRAM',
        alt: 'Microphone keyword activation, voice recording, Python processing, Wav2Vec2 emotion recognition and poem assembly; a visual branch (poem.txt, TouchDesigner, gesture-based poem reveal) and a physical branch (Python serial commands, microcontroller, NeoPixel lighting), both returning to the calm listening state. White light: listening and recording. Yellow light: poem delivered.',
        media: [ { type: 'image', src: 'images/LUMINARIA/touchdesignerscript.png', zoom: true, alt: 'TouchDesigner network for POEM_REVEAL.TOE with colour-coded operator groups', caption: 'TOUCHDESIGNER NETWORK' }, { type: 'image', src: 'images/LUMINARIA/hardwaredesign.png', zoom: true, bg: '#fff', alt: 'Circuit sketch: ESP32 wired to a NeoPixel ring, beside the flower-in-dome concept sketch', caption: 'HARDWARE & CIRCUIT DESIGN' } ],
      },
      outcome: {
        title: 'A quiet exchange between human and machine.',
        text: 'LUMINARIA explores how artificial intelligence, physical computing and generative visuals can transform human expression into a poetic interactive experience. Through voice, light and gesture, the artwork investigates a more contemplative relationship between people and technology.',
        media: [
          { type: 'video', src: 'images/LUMINARIA/DEMO VIDEO-web.mp4', caption: 'FINAL DEMONSTRATION' },
          { type: 'video', src: 'images/LUMINARIA/SHORT DEMO.mp4', caption: 'INTERACTION DEMONSTRATION' },
          { type: 'image', src: 'images/LUMINARIA/EXHIBITION IMAGE.jpeg', zoom: true, alt: 'LUMINARIA installation at the exhibition: monitor, flower and interaction setup', caption: 'EXHIBITION DOCUMENTATION' },
        ],
        record: { title: 'PROJECT RECORD', fields: [['COURSE', null], ['SEMESTER', null], ['DATE', null], ['LOCATION', null]] },
        evidence: [],
      },
    } },
  { slug: 'ghost-festival',         title: 'GHOST FESTIVAL',
    caseStudy: {   // all media pending: add type ('image' | 'video') and src to each media slot when supplied
      intro: 'A mixed reality ritual experience connecting the physical and spiritual worlds through the ceremonial act of offering light.',
      hero: { type: 'image', src: 'images/GHOST FESTIVAL/HERO IMAGE.png', ratio: 1920 / 819, banner: true, fit: 'contain', position: '50% 50%', caption: 'HERO IMAGE',
              alt: 'Floating Ghost Festival environment with incense burner, temple, ghosts and character' },
      meta: { role: 'MR Development & Interaction Programming', tools: 'Unity 6, Meta Quest 3', duration: 'SEP 2025 — JAN 2026 (114-1)',
              type: 'Mixed Reality Experience', team: 'Marquisha, Berra & Jasmine' },
      challenge: {
        question: 'How can mixed reality preserve the meaning of a cultural ritual?',
        text: 'Inspired by Ghost Festival traditions, the project explores how spiritual offerings can be translated into an interactive mixed reality experience without losing their ceremonial significance. Rather than approaching ghosts through fear, the experience focuses on empathy, connection and helping a lost spirit find peace.',
        fit: 'cover',
        media: [
          { type: 'image', src: 'images/GHOST FESTIVAL/VISUAL REFERENCE ONE.jfif', caption: 'CULTURAL REFERENCE', alt: 'Traditional altar and spiritual offering rituals' },
          { type: 'image', src: 'images/GHOST FESTIVAL/VISUAL REFERENCE two.jfif', caption: 'VISUAL REFERENCE', alt: 'Lantern release symbolizing the act of guiding spirits home' },
        ],
      },
      process: {
        title: 'Designing interaction as a ceremonial gesture.',
        items: [
          { label: 'MR IMPLEMENTATION', title: 'Bridging two worlds', caption: 'MR IMPLEMENTATION', media: { type: 'video', src: 'images/GHOST FESTIVAL/BRIDGING TWO WORLDS.mp4' },
            text: 'I configured the mixed reality system in Unity, integrating team-created 3D assets and virtual spiritual elements into the physical environment.' },
          { label: 'HAND TRACKING', title: 'From controllers to hands', caption: 'HAND TRACKING', media: { type: 'video', src: 'images/GHOST FESTIVAL/HAND VIDEO.mp4' },
            text: 'During development, I shifted from controller-based interaction to hand tracking, allowing the offering gestures to feel more natural, expressive and ceremonial.' },
          { label: 'RITUAL SEQUENCING', title: 'Choreographing the ritual', caption: 'RITUAL SEQUENCING', media: { type: 'video', src: 'images/GHOST FESTIVAL/ceremonial part.mp4' },
            text: 'I integrated 3D assets, animations and event-driven interactions in Unity to maintain a cohesive sequence throughout the ceremonial experience.' },
          { label: 'SENSORY FEEDBACK', title: 'Creating spiritual presence', caption: 'SENSORY FEEDBACK', media: { type: 'image', src: 'images/GHOST FESTIVAL/ceremonial presence.png' },
            text: 'Smoke, particle effects, audio and animated responses support the emotional atmosphere of the ritual.' },
        ],
      },
      outcome: {
        title: 'An offering beyond the physical world.',
        text: 'The final mixed reality prototype reimagines Ghost Festival rituals through hand tracking, spatial storytelling and audiovisual feedback. Presented during a classroom exhibition, the experience explores how natural gestures can bring digital interaction closer to the ceremonial act of offering light.',
        media: [ { type: 'video', src: 'images/GHOST FESTIVAL/Headset view gameplay.mp4', caption: 'FINAL EXPERIENCE', alt: 'Headset-view mixed reality gameplay' } ],   // add slides here later
        exhibition: { name: 'Classroom Exhibition', date: 'DEC 2025', location: ['Taipei Tech', 'Guanghua Building, Room 400'] },
        evidence: [],
      },
    } },
  { slug: 'skythread',              title: 'SKYTHREAD',
    caseStudy: {   // all media pending: add type ('image' | 'video') and src to each media slot when supplied
      title: 'SKYTHREAD AIRLINES',
      intro: 'A multisensory VR travel experience exploring how cinematic journeys, interactive cultural environments and scene-specific scents can promote cultural tourism.',
      hero: { type: 'image', src: 'images/SKYTHREAD/SKYTHREAD HERO IMAGE.png', ratio: 16 / 9, banner: true, position: '50% 50%', alt: 'SKYTHREAD Airlines installation', trim: '11.5vw - 150px', caption: 'HERO IMAGE' },   // trim: height taken off the banner (two-line title at wide screens)
      meta: { role: 'Unity Development & Hardware Integration', tools: 'Unity, Arduino', duration: 'SEP 2025 — JAN 2026 (114-1)',
              type: 'Multisensory VR Experience', team: 'Marquisha, Berra & Jasmin' },
      challenge: {
        question: 'What if virtual travel could be experienced through smell?',
        text: 'Virtual reality primarily relies on visual and auditory feedback, leaving smell relatively unexplored in cultural storytelling. SKYTHREAD investigates how scene-specific scents can complement virtual environments to evoke memory, emotion and a stronger sense of presence.',
        items: [
          { kicker: 'DESTINATION_01 / MONGOLIA', title: 'Mongolian Yurt',    note: 'OLFACTORY PROFILE: Sandalwood',   caption: 'MONGOLIA', media: { type: 'image', src: 'images/SKYTHREAD/monoglian YURT-crop.jpg', caption: 'MONGOLIA' } },
          { kicker: 'DESTINATION_02 / TÜRKİYE',  title: 'Ephesus',           note: 'OLFACTORY PROFILE: Turkish Rose', caption: 'TÜRKİYE', media: { type: 'image', src: 'images/SKYTHREAD/Ephesus-crop.jpg', caption: 'TÜRKİYE' } },
          { kicker: 'DESTINATION_03 / BELIZE',   title: 'Golf Caye Island',  note: 'OLFACTORY PROFILE: Ocean Mist',   caption: 'BELIZE', media: { type: 'image', src: 'images/SKYTHREAD/golf caye island-crop.jpg', caption: 'BELIZE' } },
        ],
      },
      process: {
        title: 'Connecting virtual environments with physical sensations.',
        items: [
          { label: 'FLIGHT SYSTEM', title: 'Cinematic transitions', caption: 'FLIGHT SYSTEM', media: { type: 'video', src: 'images/SKYTHREAD/CINEMATIC TRANSITIONS.mp4', caption: 'FLIGHT SYSTEM' },
            text: 'Passive flight sequences connect cultural destinations into a continuous travel experience, allowing visitors to travel as passengers between immersive environments.' },
          { label: 'INTERACTION', title: 'Guided exploration', caption: 'INTERACTION', media: { type: 'video', src: 'images/SKYTHREAD/GUIDED EXPLORATIONS.mp4', caption: 'INTERACTION' },
            text: 'Guide avatars, directional cues and interactive objects encourage visitors to explore each destination through sound, visuals and interactive actions.' },
          { label: 'SCENT SYSTEM', title: 'Olfactory integration', caption: 'SCENT SYSTEM', media: { type: 'video', src: 'images/SKYTHREAD/OLFACTORY INTEGRATION.mp4', caption: 'SCENT SYSTEM' },
            text: 'I programmed the communication between Unity and Arduino, enabling location-based activation of three ultrasonic mist units associated with the virtual destinations.' },
          { label: 'SENSORY FEEDBACK', title: 'Physical atmosphere', caption: 'SENSORY FEEDBACK', media: { type: 'image', src: 'images/SKYTHREAD/physical atmosphere.jpeg', caption: 'SENSORY FEEDBACK', alt: 'Fan and scent hardware setup' },
            text: 'A fan directs scented mist toward the visitor, while an air purifier helps manage lingering scent between experiences.' },
        ],
      },
      technical: {   // optional subsection 03.1 between PROCESS and OUTCOME
        title: 'From virtual triggers to physical feedback.',
        text: 'I programmed the communication between Unity and Arduino to activate location-specific scent units as visitors entered different cultural environments, connecting virtual events with physical sensory feedback.',
        svg: SKY_SCHEMATIC, caption: 'SYSTEM DIAGRAM',
        alt: 'Unity VR environment location-based triggers, to Arduino hardware communication, to three ultrasonic mist units (Mongolia sandalwood, Türkiye Turkish rose, Belize ocean mist), to fan scent delivery, to the VR passenger. An air purifier manages lingering scent.',
      },
      outcome: {
        title: 'Bringing virtual destinations to life.',
        text: 'The final prototype combines cinematic travel, interactive cultural environments and physical scent delivery into a multisensory VR experience. Interviews with four students highlighted the importance of environmental detail, cultural representation and sensory balance, informing potential applications in virtual tourism and cultural education.',
        media: [
          { type: 'video', src: 'images/SKYTHREAD/snippet of game.mp4', caption: 'FINAL EXPERIENCE', alt: 'SKYTHREAD gameplay' },
          { type: 'video', src: 'images/SKYTHREAD/PROTOTYPE VIDEO.mp4', caption: 'PHYSICAL PROTOTYPE', alt: 'SKYTHREAD physical scent prototype' },
        ],
        trim: '20px + 2vw',   // the four-column record and longer description wrap taller, so the slideshow gives up a little height
        exhibition: { name: ['PAUSE → ECHO → LOOP', 'Final Exhibition'], date: '08 JAN 2026', time: '10:00 — 15:00',
                      location: ['NTUT, Guanghua Building', '4F, Room 400'] },
        evidence: [],
      },
    } },
  { slug: 'latelier',               title: "L'ATELIER",              status: 'AWARD-WINNING',
    caseStudy: {
      badge: 'BEST ART DESIGN — 2026',   // hero label; the WORK carousel keeps AWARD-WINNING
      intro: 'An immersive VR experience inspired by Wassily Kandinsky, transforming abstract art into an interactive world of color, shape and movement.',
      hero: { type: 'image', src: 'images/L’ATELIER/LAATLIERHEROIMAGE.png', ratio: 16 / 9, banner: true, position: '50% 78%', caption: 'HERO', alt: "L'ATELIER" },
      meta: { role: 'Unity Programming & Interaction Design', tools: 'Unity', duration: 'FEB — JUN 2026 (114-2)',
              type: 'VR Experience', team: 'Marquisha, Berra, Jasmine & Aiana' },
      challenge: {
        question: 'What if you could step inside a painting and become part of its creation?',
        text: 'Inspired by Wassily Kandinsky’s abstract compositions, L’ATELIER explores how virtual reality can transform art from something we observe into something we actively experience. Through drawing, exploration and interaction, visitors participate in an unfinished world shaped by color, geometry and emotion.',
        fit: 'cover',   // fill both square frames edge to edge
        media: [   // left: margin-trimmed copy of REFERENCE.png (original untouched); right: Blender render
          { type: 'image', src: 'images/L’ATELIER/REFERENCE-crop.jpg', caption: 'ARTISTIC INSPIRATION', alt: 'Kandinsky reference artwork' },
          { type: 'image', src: 'images/L’ATELIER/Blender env.png', caption: 'SPATIAL INTERPRETATION', alt: 'L’ATELIER Blender environment render' },
        ],
      },
      process: {   // videos fill their squares (cropped, never stretched) and play together while the section is on screen
        title: 'Four decisions shaped the experience.', label: 'DESIGN DECISION',
        items: [
          { title: 'Narrative & Exploration', caption: 'EXPLORATION', media: { type: 'video', src: 'images/L’ATELIER/ENVIRONMENT.mp4', caption: 'EXPLORATION' },
            text: 'Environmental storytelling and avatar guidance encourage exploration within a living painting.' },
          { title: 'Intuitive Interaction', caption: 'INTERACTION', media: { type: 'video', src: 'images/L’ATELIER/DRAWING FUNCTION 2.mp4', caption: 'INTERACTION' },
            text: 'Drawing serves as the primary interaction mechanic, allowing visitors to actively participate in the virtual world rather than simply observe it.' },
          { title: 'Visual Feedback & Discovery', caption: 'FEEDBACK', media: { type: 'video', src: 'images/L’ATELIER/OBJECT REVEAL.mp4', caption: 'FEEDBACK' },
            text: 'Interactive objects, glowing effects and revealed models communicate progress in response to the visitor’s drawing actions.' },
          { title: 'Accessibility & Comfort', caption: 'GUIDANCE', media: { type: 'video', src: 'images/L’ATELIER/AVATAR GUIDE.mp4', caption: 'GUIDANCE' },
            text: 'Avatar instructions, environmental clues and clear objectives guide visitors through the experience without overwhelming them.' },
        ],
      },
      outcome: {
        title: 'From abstract painting to immersive reality.',
        text: 'L’ATELIER transforms abstract art into an interactive VR experience where visitors explore, draw and discover a world shaped by color and geometry. The project received the Best Art Design award at the 2026 VRAD Final Exhibition.',
        media: [
          { type: 'video', src: 'images/L’ATELIER/Latelier DEMO-web.mp4', caption: 'FINAL EXPERIENCE', alt: 'L’ATELIER final VR demo' },
          { type: 'image', src: 'images/L’ATELIER/GROUP PHOTO.jpeg', caption: 'AWARD RECOGNITION', alt: 'L’ATELIER team with award' },
        ],
        exhibition: { pending: true, name: 'VRAD Final Exhibition', date: '14 JUN 2026', location: ['Taipei Tech', 'Guanghua Building, Room 400'], award: 'Best Art Design' },
        evidence: [],
      },
    } },
  { slug: 'the-world-was-brighter', title: 'THE WORLD WAS BRIGHTER', cardLogo: 'images/WWB LOGO.png',   // logo on the SD card face
    // PILOT case study. Every null / empty field renders as a clearly labelled placeholder — fill in real content only.
    caseStudy: {
      intro: 'An interactive installation exploring childhood memories and the fading vibrancy of adulthood through real-time visuals, color and audience interaction.',                                                // short introduction (1–3 sentences)
      // hero: { type: 'image' | 'video', src, alt, poster?, caption? }  or the rotating panel row below (type: 'cycle')
      hero: { type: 'cycle', panels: 5, interval: 1000, stagger: 90, label: 'MEMORY', alt: 'Childhood image',
        ratios: [1.12, .9, 1.02, .86, 1.1],
        images: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'].map(n => `images/wwb/kids/kid ${n}.png`) },
      artifacts: [null, null, null, null],                        // supporting panels beside the hero, any number; give media a ratio
      meta: { role: 'Interaction Programming & Real-Time Visuals', tools: 'TouchDesigner, Arduino', duration: 'FEB — JUN 2026 (114-2)',
              type: 'Interactive Installation', team: 'Marquisha, Berra & Jasmine' },   // year | duration, team optional
      challenge: { question: 'What if growing up meant losing color?',
        text: 'Childhood is often remembered through vivid colors, curiosity and a sense of wonder. As we grow older, everyday experiences can become increasingly routine and muted. The installation transforms memories into glowing digital landscapes, exploring this emotional contrast.',
        media: [                                                  // media optional: one item, or an array → square panels side by side
          { type: 'video', src: 'images/wwb/videos/garden.mp4', caption: 'CHILDHOOD', alt: 'Garden scene, childhood' },
          { type: 'video', src: 'images/wwb/videos/office.mp4', caption: 'ADULTHOOD', alt: 'Office scene, adulthood' },
        ] },
      outcome: { title: 'Making memories visible.',
        text: 'The final interactive prototype translates the emotional contrast between childhood and adulthood into a real-time visual experience. Through TouchDesigner and audience interaction, the installation explores how memories can be experienced rather than simply observed.',
        media: [                                                  // one item, or an array → slideshow in one 16:9 frame
          { type: 'video', src: 'images/wwb/videos/prototypevideo1.mp4', caption: 'PROTOTYPE — VIDEO 01', alt: 'Prototype demonstration video 1' },
          { type: 'video', src: 'images/wwb/videos/prototypevideo2.mp4', caption: 'PROTOTYPE — VIDEO 02', alt: 'Prototype demonstration video 2' },
          { type: 'image', src: 'images/wwb/videos/prototypeimage.png', caption: 'PROTOTYPE — STILL', alt: 'Prototype still' },
        ],
        exhibition: { name: ['Final Semester Exhibition', '114-2 / Class 112'], date: '25 JUN 2026',   // arrays = line breaks
                      location: ['Taipei Tech', 'Guanghua Building, Room 400'] },
        evidence: [] },                                           // evidence: [{ label, value }] — results / recognition, only if real
      // process: an array of modules (kind: text | media | split | gallery), or columns: { title, label, items }
      process: { title: 'Three decisions shaped the experience.', label: 'DESIGN DECISION', items: [
        { title: 'Fragments as memory',
          text: 'We used point cloud aesthetics to give familiar imagery a fragile, dreamlike quality.',
          media: { type: 'image', src: 'images/wwb/fragment cloud.png', caption: 'FRAGMENT CLOUD', alt: 'Point cloud fragment of a memory image' } },
        { title: 'Visuals in real time',
          text: 'We used TouchDesigner to dynamically manipulate color, movement, and visual effects, integrating Arduino sensor data to make the visuals responsive to audience interaction.',
          media: { type: 'video', src: 'images/wwb/LIVE VISUAL.mp4', caption: 'LIVE VISUAL', alt: 'Real-time TouchDesigner visuals' } },
        { title: 'Audience participation',
          text: "I connected an ultrasonic sensor to Arduino to measure the distance of a visitor's hand, using proximity-based input to create a connection between the audience and the real-time visuals.",
          media: { type: 'image', src: 'images/wwb/ARDUINO.jfif', caption: 'ARDUINO', alt: 'Arduino with ultrasonic sensor' } },
      ] },
    } },
  { slug: 'graduation-project',     title: 'GRADUATION PROJECT',     status: 'IN DEVELOPMENT',   // WORK label + SD card unchanged; case-study title below
    // Graduation project, ongoing development branching from FILE_08. Media from images/wwb27 (A01–A12).
    caseStudy: {
      title: 'THE WORLD WAS BRIGHTER / 27',
      intro: 'An experimental VR narrative exploring childhood memory through immersive point-cloud environments, spatial storytelling and real-time visual transformations.',
      hero: { type: 'image', src: 'images/wwb27/hero image.png', ratio: 16 / 9, banner: true, fit: 'contain', bg: '#000', position: '50% 50%', caption: 'HERO IMAGE', alt: 'Grayscale 3D figure of a child seated on a chair against black' },   // A01, contain keeps the whole figure
      meta: { role: 'Interaction Design & Technical Development', tools: 'Unity 6, C#, HLSL, Meta Quest 3', duration: '2026 — 2027',
              type: 'Experimental VR Narrative', status: 'IN DEVELOPMENT' },
      challenge: { question: 'What if we could step inside a memory rather than simply observe it?',
        text: 'Building upon the original interactive installation, this graduation project investigates how childhood memories can be experienced as immersive three-dimensional environments. By bringing PLY-based point clouds into virtual reality, the project explores how fragmented geometry, color and spatial transformations can communicate the emotional qualities of remembering.',
        link: { slug: 'the-world-was-brighter', label: 'PREVIOUS ITERATION — FILE_08 THE WORLD WAS BRIGHTER →' },
        ratio: '16 / 9',                                          // landscape pair (16:9 sources)
        media: [                                                  // A02, A03
          { type: 'video', src: 'images/wwb27/ON SCREEN CLIP-web.mp4', caption: 'OBSERVING MEMORY — ORIGINAL 2026 INSTALLATION', alt: 'Original screen-based installation' },
          { type: 'video', src: 'images/wwb27/INHABITING MEMORY-web.mp4', caption: 'INHABITING MEMORY — 2027 VR DEVELOPMENT', alt: 'VR point-cloud environment in development' },
        ] },
      process: { title: 'Designing memory as an inhabitable space.', align: 'rows', items: [   // A04–A07
        { label: 'SPATIAL REPRESENTATION', media: { type: 'video', src: 'images/wwb27/PLY ENVIRONMENT-web.mp4', caption: 'SPATIAL REPRESENTATION', alt: 'PLY point-cloud environment' }, title: 'From pixels to space',
          text: 'Exploring PLY-based point clouds as immersive environments rather than screen-based visual representations.' },
        { label: 'SHADER DEVELOPMENT', media: { type: 'video', src: 'images/wwb27/reconstructing-web.mp4', sequence: ['images/wwb27/reconstructing-web.mp4', 'images/wwb27/reconstructing 2-web.mp4'], caption: 'SHADER DEVELOPMENT', alt: 'Point clouds dissolving and reconstructing' }, title: 'Recon\u00ADstructing memory',   // soft hyphen: breaks only if the column is too narrow
          text: 'Developing visual transitions that allow point clouds and conventional 3D objects to dissolve and reconstruct.' },
        { label: 'EMBODIED INTERACTION', media: { type: 'video', src: 'images/wwb27/INTERACTING FROM WITHIN-web.mp4', caption: 'EMBODIED INTERACTION', alt: 'Hand-driven interaction in VR' }, title: 'Interacting from within',
          text: 'Exploring hand-driven interactions that allow viewers to influence the visual state of fragmented memories.' },
        { label: 'SPATIAL STORYTELLING', media: { type: 'video', src: 'images/wwb27/MOVEMENT WITHOUT LOCOMOTION-web.mp4', caption: 'SPATIAL STORYTELLING', alt: 'Environment transforming around a stationary viewer' }, title: 'Movement without locomotion',
          text: 'Investigating cinematic transitions through environmental transformations around a stationary viewer.' },
      ] },
      technical: { name: 'TECHNICAL EXPLORATION', title: 'Rendering memory in virtual reality.',
        text: 'The project investigates a hybrid rendering approach combining PLY point clouds, conventional 3D models, custom shaders and cinematic sequencing within a real-time VR environment.',
        caption: 'CURRENT TECHNICAL EXPLORATION', aspect: '1200 / 210', alt: 'PLY point clouds and OBJ/FBX models, Unity 6 URP, PCX rendering and custom HLSL shaders, C# interaction and Unity Timeline, OpenXR on Meta Quest 3',
        svg: '<svg viewBox="0 0 1200 150" xmlns="http://www.w3.org/2000/svg"><defs><marker id="sky-arw2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2400FF"/></marker></defs><text x="2" y="12" class="t3" text-anchor="start" style="text-anchor:start">CURRENT TECHNICAL EXPLORATION — IN DEVELOPMENT, NOT YET VALIDATED</text><rect x="2" y="34" width="196" height="96" class="bn"/><text x="100" y="62" class="t3">INPUT</text><text x="100" y="86" class="t1">PLY POINT CLOUDS</text><text x="100" y="106" class="t2">+ OBJ / FBX MODELS</text><path d="M198 82H249" class="l a"/><rect x="253" y="34" width="196" height="96" class="bn"/><text x="351" y="62" class="t3">ENGINE</text><text x="351" y="86" class="t1">UNITY 6</text><text x="351" y="106" class="t2">URP</text><path d="M449 82H500" class="l a"/><rect x="504" y="34" width="196" height="96" class="bn"/><text x="602" y="62" class="t3">RENDERING</text><text x="602" y="86" class="t1">PCX RENDERING</text><text x="602" y="106" class="t2">+ CUSTOM HLSL SHADERS</text><path d="M700 82H751" class="l a"/><rect x="755" y="34" width="196" height="96" class="bn"/><text x="853" y="62" class="t3">LOGIC</text><text x="853" y="86" class="t1">C# INTERACTION</text><text x="853" y="106" class="t2">+ UNITY TIMELINE</text><path d="M951 82H1002" class="l a"/><rect x="1006" y="34" width="196" height="96" class="bn"/><text x="1104" y="62" class="t3">OUTPUT</text><text x="1104" y="86" class="t1">OPENXR</text><text x="1104" y="106" class="t2">META QUEST 3</text></svg>' },
      narrative: { name: 'NARRATIVE EXPERIENCE', title: 'A journey through fragmented childhood memories.', note: 'PLANNED NARRATIVE SEQUENCE — IN DEVELOPMENT',
        items: [                                                  // A08–A10
          { kicker: 'CHAPTER 01 / THE VENDING MACHINE', media: { type: 'video', src: 'images/wwb27/vending machine-web.mp4', caption: 'PLANNED — CHAPTER 01', alt: 'Vending machine memory scene in development' },
            text: 'Familiar childhood objects dissolve and reconstruct as the viewer enters a fragmented memory.' },
          { kicker: 'CHAPTER 02 / THE FERRIS WHEEL', media: { type: 'video', src: 'images/wwb27/THE FERRIS WHEEL-web.mp4', caption: 'PLANNED — CHAPTER 02', alt: 'Ferris wheel memory scene in development' },
            text: 'Sequential illumination reveals a remembered encounter before the surrounding environment transforms.' },
          { kicker: 'CHAPTER 03 / THE CAROUSEL', media: { type: 'image', src: 'images/wwb27/carasoul td version.png', caption: 'TD VISUAL STUDY — NOT VR GAMEPLAY', alt: 'TouchDesigner point-cloud study of a carousel at night' },
            text: 'Points and light gradually reconstruct another childhood memory.' },
        ] },
      outcome: { name: 'CURRENT DEVELOPMENT', title: 'From observing memories to inhabiting them.',
        text: 'Currently in development, the project investigates how point-cloud rendering, custom visual effects and spatial storytelling can transform childhood memories into immersive VR environments. Ongoing development focuses on memory reconstruction, viewer interaction, cinematic transitions and real-time rendering performance.',
        media: [                                                  // A11–A13 slideshow
          { type: 'video', src: 'images/wwb27/current deveolopment clip 1-web.mp4', caption: 'CURRENT DEVELOPMENT — CLIP 01', alt: 'Current VR development, clip 1' },
          { type: 'video', src: 'images/wwb27/current development 2-web.mp4', caption: 'CURRENT DEVELOPMENT — CLIP 02', alt: 'Current VR development, clip 2' },
          { type: 'video', src: 'images/wwb27/current develop sound development-web.mp4', caption: 'SOUND & NARRATIVE DEVELOPMENT', alt: 'Sound and narrative development, with audio' },
        ],
        record: { title: 'PROJECT RECORD', fields: [['PROJECT', 'Graduation Project'], ['PERIOD', '2026–2027'], ['INSTITUTION', 'Taipei Tech'],
          ['STATUS', 'IN DEVELOPMENT'], ['PREVIOUS ITERATION', 'FILE_08 — THE WORLD WAS BRIGHTER']] },
        evidence: [] },
    } },
];
// Withdrawn from the active archive (not shown anywhere); its assets are kept. Move it back into LIST to restore it.
export const ARCHIVED = [
  { slug: 'project-art',            title: 'PROJECT ART',            status: 'PERSONAL PROJECT' },
];
const pad = n => String(n).padStart(2, '0');
export const PROJECTS = LIST.map((p, i) => ({ id: pad(i + 1), ...p }));
export const PROJECT_COUNT = pad(PROJECTS.length);
// fills every [data-work-count] element (nav, headings, counters) with the current project count
export const fillWorkCount = (root = document) => root.querySelectorAll('[data-work-count]').forEach(el => { el.textContent = PROJECT_COUNT; });
