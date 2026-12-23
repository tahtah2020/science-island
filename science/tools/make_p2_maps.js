/* Owner tool (not part of the game): draws the maps and page backgrounds of Prep 2 from the drawing functions in p2_art.js (and the shared shapes of g4_art.js).
   Run from the site folder:  node science/tools/make_p2_maps.js   ->  science/assets/map_p2u1.svg, bg_p2u1.svg (and the next units as they are added)
   STOPS are the five stops in map pixels (1224 x 1285), the same as the other maps; keep them in step with map.stops in chapters.js (percent). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const ctx = { window: {} };
['g4_art.js', 'p2_art.js'].forEach(f => vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx));
const A = ctx.window.G4ART, P = ctx.window.P2ART, at = A.at;   // A: shared shapes (blob, sun…), P: the Prep 2 drawings
let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const f = n => (Math.round(n * 10) / 10);
function curve(pts) { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`; } return d; }

const W = 1224, H = 1285;
const SHORE = [[612, 58], [850, 84], [1050, 170], [1156, 350], [1170, 580], [1140, 820], [1096, 1030], [950, 1170], [740, 1226], [500, 1222], [290, 1170], [128, 1030], [66, 810], [58, 570], [96, 340], [214, 170], [400, 86]];
const LAND = SHORE.map(([x, y]) => [612 + (x - 612) * .93, 642 + (y - 642) * .935]);
const STOPS = [[300, 1060], [760, 900], [420, 680], [800, 470], [560, 200]];
const TR = [[190, 1150], STOPS[0], [540, 1030], STOPS[1], [640, 780], STOPS[2], [590, 560], STOPS[3], [720, 310], STOPS[4], [470, 120]];

const tuft = (x, y, c = '#6fb46a') => `<path d="M${x - 8} ${y}q2 -14 6 -16M${x} ${y}q0 -18 2 -22M${x + 8} ${y}q-1 -12 -6 -16" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
const cloud = (x, y, k, o = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="60" ry="22"/><ellipse cx="-26" cy="-16" rx="30" ry="22"/><ellipse cx="20" cy="-22" rx="36" ry="27"/></g>`;
const tree = (x, y, k, cols = ['#7cc86e', '#4f9f52']) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="4" rx="34" ry="9" fill="#000" opacity=".1"/><rect x="-7" y="-46" width="14" height="50" rx="5" fill="#9a7446"/>
  <g fill="${cols[0]}" stroke="${cols[1]}" stroke-width="3"><circle cx="-24" cy="-62" r="27"/><circle cx="24" cy="-62" r="27"/><circle cx="0" cy="-88" r="32"/></g><circle cx="-10" cy="-96" r="9" fill="#fff" opacity=".22"/></g>`;
const bench = (x, y, w) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="34" rx="${w / 2 + 6}" ry="9" fill="#000" opacity=".08"/><rect x="${-w / 2}" y="0" width="${w}" height="14" rx="5" fill="#d9b27c" stroke="#a8834f" stroke-width="3"/><path d="M${-w / 2 + 14} 14v20M${w / 2 - 14} 14v20" stroke="#a8834f" stroke-width="7" stroke-linecap="round"/></g>`;
const board = (x, y, w, h, inner) => `<g transform="translate(${x} ${y})"><path d="M${-w / 2 + 20} ${h / 2}v46M${w / 2 - 20} ${h / 2}v46" stroke="#a8834f" stroke-width="8" stroke-linecap="round"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="#fff8ea" stroke="#a8834f" stroke-width="5"/>${inner}</g>`;
const sunAt = (x, y, k) => at(x, y, k, A.sun(26));

/* the island every map starts from: sea, shore, land (its own colours), the trail and the five stops. inside = drawn on the land, under the trail */
function island(land, sand, inside, trail = ['#dcc48a', '#fbf0cf', '#e6cf96']) {
  const blob = A.blob;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6ecf8"/><stop offset="1" stop-color="#8fd3ee"/></linearGradient>
  <linearGradient id="land" x1=".1" y1=".95" x2=".9" y2=".05">${land.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>
  <linearGradient id="sand" x1=".1" y1=".95" x2=".9" y2=".05"><stop offset="0" stop-color="${sand[0]}"/><stop offset="1" stop-color="${sand[1]}"/></linearGradient>
  <clipPath id="landClip"><path d="${blob(LAND)}"/></clipPath>
</defs>
<rect width="${W}" height="${H}" fill="url(#sea)"/>
<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6">`;
  [[90, 150], [1060, 1190], [1130, 90], [60, 1215], [200, 1250], [1010, 60], [30, 720], [1195, 700]].forEach(([x, y]) => { s += `<path d="M${x - 22} ${y}q11 -10 22 0t22 0"/>`; });
  s += `</g>
<path d="${blob(SHORE.map(([x, y]) => [612 + (x - 612) * 1.035, 642 + (y - 642) * 1.03]))}" fill="#fff" opacity=".55"/>
<path d="${blob(SHORE)}" fill="url(#sand)" stroke="#e3cf9b" stroke-width="4"/>
<path d="${blob(LAND)}" fill="url(#land)"/>
<g clip-path="url(#landClip)">${inside}</g>
<path d="${curve(TR)}" fill="none" stroke="${trail[0]}" stroke-width="44" stroke-linecap="round"/><path d="${curve(TR)}" fill="none" stroke="${trail[1]}" stroke-width="34" stroke-linecap="round"/>
<path d="${curve(TR)}" fill="none" stroke="${trail[2]}" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 22"/>`;
  STOPS.forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y + 6}" rx="62" ry="40" fill="${trail[1]}" stroke="${trail[0]}" stroke-width="5"/>`; });
  return s;
}
function save(name, s) { s = s.replace(/\n\s+/g, '\n'); fs.writeFileSync(path.join(ROOT, 'assets', name), s); console.log(name, (s.length / 1024).toFixed(1) + ' KB'); }

/* ---------- Unit 1 · Matter and Energy: a frozen shore with icebergs, a lab of flames and thermometers, and a warm sunny beach ---------- */
(function () {
  seed = 29;
  const iceberg = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-70 0L-46 -60L-18 -86L8 -70L30 -104L58 -40L76 0Z" fill="#f4fbff" stroke="#9cd2ea" stroke-width="4" stroke-linejoin="round"/><path d="M-18 -86L-8 -30L-30 0M30 -104L22 -40L40 0" fill="none" stroke="#cdeaf6" stroke-width="4"/><path d="M-82 2H88" stroke="#8fd3ee" stroke-width="6" stroke-linecap="round"/></g>`;
  const flake = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#ffffff" stroke-width="3" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -10V10" transform="rotate(${a})"/>`).join('')}</g>`;
  const wave = (x, y, k, col = '#e5533d') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0c6 -6 12 6 18 0s12 6 18 0s12 6 18 0" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/><path d="M54 0l-9 -6m9 6l-9 6" stroke="${col}" stroke-width="4" stroke-linecap="round"/></g>`;
  let inside = `<ellipse cx="300" cy="1010" rx="270" ry="160" fill="#e9f6fc" opacity=".85"/><ellipse cx="930" cy="1000" rx="250" ry="150" fill="#ffe2c4" opacity=".7"/><ellipse cx="930" cy="320" rx="280" ry="200" fill="#fde9b8" opacity=".6"/><ellipse cx="300" cy="330" rx="230" ry="160" fill="#d6ecf7" opacity=".7"/>`;
  for (let i = 0; i < 34; i++) { const x = f(90 + rnd() * 1040), y = f(140 + rnd() * 1040); inside += x < 560 && y > 800 ? flake(x, y, .9) : tuft(x, y); }
  let s = island([[0, '#cfe9f5'], [.5, '#dff0d0'], [1, '#f6e3bd']], ['#f3e6b8', '#ecebdc'], inside);
  /* 1 icebergs and ice cubes by the cold shore */
  s += iceberg(150, 960, 1.05) + iceberg(420, 1180, .7);
  [[250, 1150, 10], [300, 1170, -8], [270, 1190, 20]].forEach(([x, y, r]) => { s += `<rect x="${x - 18}" y="${y - 18}" width="36" height="36" rx="7" transform="rotate(${r} ${x} ${y})" fill="#f4fbff" stroke="#9cd2ea" stroke-width="4"/>`; });
  /* 2 a beaker of boiling water on a burner, with a big thermometer */
  s += at(1000, 950, 1.9, P.burner(true)) + at(1000, 956, 1.9, P.beaker({ fill: '#a9dcf5', level: .55, bubbles: 8, steam: 3 })) + at(1110, 960, 1.5, P.thermometer(100, { min: -20, max: 120, len: 130 }));
  /* 3 the three states, as a sign */
  s += board(200, 560, 260, 110, ['solid', 'liquid', 'gas'].map((k, i) => at(-96 + i * 96, -6, 1, P.lens(k, 38, { r: 4.2, k: 'm' + i }))).join(''));
  /* 4 a pot on a campfire (conduction, convection, radiation) */
  s += at(1000, 400, 1.15, P.potOnFire());
  /* the warm sun sends its rays (radiation) */
  s += sunAt(1090, 140, 2.2) + wave(980, 170, 1.4, '#f0a43a') + wave(1010, 230, 1.4, '#f0a43a');
  /* a kettle-like pot of steam and a thermos near the trail */
  s += at(590, 1170, 1.1, P.thermos()) + at(440, 450, 1, P.boilingPot());
  s += tree(820, 1190, .8, ['#96d47c', '#5fae58']) + tree(330, 330, .7, ['#9fd6c9', '#5aa697']) + tree(470, 830, .75);
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p2u1.svg', s);

  let b = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d6ecf8"/><stop offset=".5" stop-color="#eef4fb"/><stop offset="1" stop-color="#fbe9d6"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#g)"/>
${cloud(260, 170, 1.5, .9)}${cloud(820, 110, 1.1, .8)}${cloud(1300, 200, 1, .7)}
<path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802V1000H0Z" fill="#d9b27c"/><path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802" fill="none" stroke="#a8834f" stroke-width="6" opacity=".5"/>`;
  b += iceberg(200, 830, 1.8);
  b += at(560, 840, 2, P.beaker({ fill: '#a9dcf5', level: .4, ice: true })) + at(780, 840, 2, P.beaker({ fill: '#a9dcf5', level: .6 })) + at(1000, 840, 2, P.beaker({ fill: '#a9dcf5', level: .5, bubbles: 7, steam: 3 }));
  b += at(1220, 600, 2.4, P.lens('gas', 60, { r: 6, k: 'bg1' })) + at(380, 420, 1.8, P.lens('solid', 60, { r: 6, k: 'bg2' }));
  b += sunAt(1450, 150, 2.6) + wave(1300, 180, 1.8, '#f0a43a') + '</svg>';
  save('bg_p2u1.svg', b);
})();

/* shared page background of Units 2-4: sky, ground and a few drawings on it */
function bg(name, sky, ground, extra) {
  const b = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".5" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#g)"/>
${cloud(260, 170, 1.5, .9)}${cloud(820, 110, 1.1, .8)}${cloud(1300, 200, 1, .7)}
<path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802V1000H0Z" fill="${ground}"/>${extra}</svg>`;
  save(name, b);
}
const crystal = (x, y, k, c, e) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 0V-46L0 -64L14 -46V0Z" fill="${c}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/><path d="M-30 0V-30L-21 -42L-12 -30V0ZM12 0V-34L22 -48L32 -34V0Z" fill="${c}" stroke="${e}" stroke-width="3" stroke-linejoin="round" opacity=".85"/></g>`;
const mountain = (x, y, k, snow = true) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-120 0L-40 -120L-10 -90L30 -150L120 0Z" fill="#9c8a74" stroke="#6d5c48" stroke-width="5" stroke-linejoin="round"/>${snow ? '<path d="M-40 -120L-24 -96L-10 -104L-6 -90L-10 -90ZM30 -150L54 -110L38 -116L26 -102L12 -118Z" fill="#ffffff"/>' : ''}</g>`;
const volcano = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-110 0L-24 -110H24L110 0Z" fill="#8a6f5a" stroke="#5c4636" stroke-width="5" stroke-linejoin="round"/><path d="M-24 -110L-12 -80L0 -100L12 -78L24 -110Z" fill="#e8743b"/><ellipse cx="0" cy="-140" rx="30" ry="16" fill="#cfcfcf" opacity=".8"/><ellipse cx="22" cy="-166" rx="24" ry="13" fill="#dedede" opacity=".7"/></g>`;
const leafAt = (x, y, k, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M0 0C30 -40 90 -40 120 0C90 40 30 40 0 0Z" fill="#6fbf5a" stroke="#2f7d3a" stroke-width="4"/><path d="M4 0H112" stroke="#2f7d3a" stroke-width="3"/></g>`;

/* ---------- Unit 2 · Chemical Reactions: a lab shore of beakers, flames and food ---------- */
(function () {
  seed = 41;
  let inside = `<ellipse cx="320" cy="1000" rx="260" ry="150" fill="#fde6f0" opacity=".7"/><ellipse cx="920" cy="360" rx="270" ry="190" fill="#e6f0fd" opacity=".7"/>`;
  for (let i = 0; i < 30; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#7cbf8a');
  let s = island([[0, '#f3dff0'], [.5, '#e3f0dc'], [1, '#e2ecfb']], ['#f3e6b8', '#ecebdc'], inside);
  s += at(170, 980, 1.8, P.burner(true)) + at(170, 986, 1.8, P.beaker({ fill: '#f6b0c8', level: .5, bubbles: 6, steam: 2 }));
  s += at(1010, 960, 1.9, P.beaker({ fill: '#b8e6a8', level: .6, bubbles: 5 })) + at(1120, 980, 1.4, P.beaker({ fill: '#f9e08a', level: .45 }));
  s += board(200, 560, 260, 110, `<text x="0" y="12" text-anchor="middle" font-family="Nunito, Arial" font-weight="900" font-size="27" fill="#7a3d6b">2H₂ + O₂ → 2H₂O</text>`);
  s += at(1000, 414, 1.7, P.burner(true)) + at(1000, 420, 1.7, P.beaker({ fill: '#c9b6f2', level: .55, bubbles: 7, steam: 3 }));
  s += tree(820, 1190, .8, ['#96d47c', '#5fae58']) + tree(330, 330, .7, ['#f4b6c8', '#d97a96']) + tree(470, 830, .75);
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p2u2.svg', s);
  bg('bg_p2u2.svg', ['#f6e1ee', '#f2f2fb', '#e1ecfb'], '#d9c3e6',
    at(380, 840, 2, P.beaker({ fill: '#f6b0c8', level: .5, bubbles: 6 })) + at(700, 840, 2, P.beaker({ fill: '#b8e6a8', level: .6, bubbles: 4 })) + at(1020, 840, 2, P.burner(true)) + at(1020, 846, 2, P.beaker({ fill: '#c9b6f2', level: .45, bubbles: 7, steam: 3 })));
})();

/* ---------- Unit 3 · Energy flow: a green island of leaves under a bright sun ---------- */
(function () {
  seed = 53;
  let inside = `<ellipse cx="900" cy="330" rx="300" ry="200" fill="#fff3c4" opacity=".7"/><ellipse cx="330" cy="1000" rx="280" ry="160" fill="#d6f2c8" opacity=".8"/>`;
  for (let i = 0; i < 40; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#5aa64a');
  let s = island([[0, '#cdeec0'], [.5, '#e4f5d2'], [1, '#fbf2c8']], ['#f3e6b8', '#e8efd2'], inside, ['#c9d79a', '#f4f8e2', '#b4c47e']);
  s += sunAt(1060, 200, 2.6) + leafAt(150, 990, 1.4, -20) + leafAt(980, 980, 1.3, 15) + leafAt(260, 560, 1.2, -35);
  s += tree(1050, 520, 1, ['#7cc86e', '#4f9f52']) + tree(160, 760, .9) + tree(820, 1190, .8, ['#96d47c', '#5fae58']) + tree(330, 330, .7) + tree(470, 830, .75);
  s += at(620, 1180, 1.3, P.beaker({ fill: '#9fd88a', level: .55 }));
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p2u3.svg', s);
  bg('bg_p2u3.svg', ['#e3f4dc', '#f2f9e8', '#fff4cf'], '#b9dc9a', sunAt(1420, 160, 2.6) + leafAt(260, 820, 2, -20) + leafAt(1100, 820, 1.8, 10) + tree(700, 830, 1.6));
})();

/* ---------- Unit 4 · Geological processes: mountains, a volcano and crystals ---------- */
(function () {
  seed = 67;
  let inside = `<ellipse cx="900" cy="330" rx="300" ry="200" fill="#efe2cf" opacity=".8"/><ellipse cx="330" cy="1000" rx="280" ry="160" fill="#e8dcc8" opacity=".8"/>`;
  for (let i = 0; i < 26; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#8fb46a');
  let s = island([[0, '#e8d8bf'], [.5, '#e6ecd6'], [1, '#dfe7f4']], ['#f3e6b8', '#e9e2cf'], inside, ['#cdb48a', '#f8efdc', '#b89d6e']);
  s += mountain(880, 400, 1.4) + mountain(1010, 430, .9) + volcano(190, 1020, 1.2);
  s += crystal(1000, 1010, 1.6, '#d9c3f2', '#8a62b8') + crystal(1110, 1000, 1.1, '#fff27a', '#b8a020') + crystal(250, 640, 1.3, '#f6d0dc', '#c06a88');
  s += at(470, 820, .8, A.palm()) + tree(820, 1190, .8, ['#96d47c', '#5fae58']) + tree(330, 330, .7);
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p2u4.svg', s);
  bg('bg_p2u4.svg', ['#dfe9f8', '#eef2f8', '#f6ead8'], '#cdb48a', mountain(300, 820, 2.2) + volcano(1250, 820, 2) + crystal(760, 830, 2, '#d9c3f2', '#8a62b8'));
})();

/* ---------- Prep 3 · Unit 1 · Chemical reactions and the environment: a clean-air shore, a small factory with a filter, lab beakers ---------- */
(function () {
  seed = 83;
  const factory = (x, y, k) => at(x, y, k, `<ellipse cx="0" cy="4" rx="96" ry="12" fill="#000" opacity=".08"/><rect x="24" y="-150" width="20" height="100" fill="#d98a6a" stroke="#a85f43" stroke-width="3"/><rect x="24" y="-150" width="20" height="14" fill="#fff"/><rect x="56" y="-128" width="20" height="80" fill="#d98a6a" stroke="#a85f43" stroke-width="3"/><rect x="56" y="-128" width="20" height="14" fill="#fff"/>
    <path d="M-86 0V-66L-54 -86V-66L-22 -86V-66L10 -86V-66H86V0Z" fill="#cfdbe6" stroke="#7d8996" stroke-width="3"/><g fill="#fff4c4" stroke="#7d8996" stroke-width="2"><rect x="-70" y="-44" width="22" height="20"/><rect x="-36" y="-44" width="22" height="20"/><rect x="-2" y="-44" width="22" height="20"/><rect x="36" y="-36" width="28" height="36" fill="#8fb4d6"/></g>`);
  const mill = (x, y, k) => at(x, y, k, `<path d="M-5 0L-2 -120H2L5 0Z" fill="#fff" stroke="#9fb2c2" stroke-width="2.5"/>${[0, 120, 240].map(r => `<g transform="translate(0 -120) rotate(${r})"><path d="M-3 0Q-11 -34 0 -72Q7 -34 3 0Z" fill="#fff" stroke="#9fb2c2" stroke-width="2.5"/></g>`).join('')}<circle cy="-120" r="6" fill="#9fb2c2"/>`);
  let inside = `<ellipse cx="900" cy="330" rx="300" ry="200" fill="#dff1fb" opacity=".8"/><ellipse cx="330" cy="1000" rx="280" ry="160" fill="#e9f6da" opacity=".8"/>`;
  for (let i = 0; i < 34; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#6fb46a');
  let s = island([[0, '#d4efc9'], [.5, '#e2f3e0'], [1, '#dcecfb']], ['#f3e6b8', '#e6eede'], inside);
  s += factory(1010, 420, 1.25) + mill(1090, 640, 1.1) + mill(1010, 690, .8);
  s += at(170, 980, 1.8, P.burner(true)) + at(170, 986, 1.8, P.beaker({ fill: '#8fbff0', level: .55, bubbles: 6 }));
  s += at(1010, 970, 1.9, P.beaker({ fill: '#7fcf86', level: .6 })) + at(1115, 985, 1.4, P.beaker({ fill: '#b79be8', level: .5 }));
  s += board(200, 560, 260, 110, `<text x="0" y="12" text-anchor="middle" font-family="Nunito, Arial" font-weight="900" font-size="26" fill="#1f5d86">2Mg + O₂ → 2MgO</text>`);
  s += tree(820, 1190, .8, ['#96d47c', '#5fae58']) + tree(330, 330, .8) + tree(250, 360, .6) + tree(470, 830, .75);
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p3u1.svg', s);
  bg('bg_p3u1.svg', ['#d3ecfb', '#e8f6f2', '#e4f3d8'], '#a9d59a', factory(300, 830, 1.8) + mill(620, 830, 1.8) + tree(860, 830, 1.5) + at(1120, 835, 2, P.beaker({ fill: '#7fcf86', level: .6 })) + mill(1420, 830, 1.4));
})();

/* ---------- Prep 3 · Unit 2 · Electricity and magnetism: pylons, wind mills, a battery, a big magnet and lamps ---------- */
(function () {
  seed = 97;
  const pylon = (x, y, k) => at(x, y, k, `<path d="M-26 0L-6 -150H6L26 0M-20 -44L14 -92M20 -44L-14 -92M-14 -92L9 -128M14 -92L-9 -128M-44 -128H44M-34 -100H34" fill="none" stroke="#6f7a92" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${[-44, 44].map(a => `<circle cx="${a}" cy="-119" r="5" fill="#8b3fa3"/>`).join('')}`);
  const mill = (x, y, k) => at(x, y, k, `<path d="M-5 0L-2 -120H2L5 0Z" fill="#fff" stroke="#9fb2c2" stroke-width="2.5"/>${[0, 120, 240].map(r => `<g transform="translate(0 -120) rotate(${r})"><path d="M-3 0Q-11 -34 0 -72Q7 -34 3 0Z" fill="#fff" stroke="#9fb2c2" stroke-width="2.5"/></g>`).join('')}<circle cy="-120" r="6" fill="#9fb2c2"/>`);
  const lampB = (x, y, k) => at(x, y, k, `<circle cy="-62" r="58" fill="#ffe27a" opacity=".4"/><path d="M-16 -22C-16 -38 -36 -44 -36 -70A36 36 0 0 1 36 -70C36 -44 16 -38 16 -22Z" fill="#fff3b0" stroke="#b98a1c" stroke-width="4"/><path d="M-10 -24L-13 -64L0 -54L13 -64L10 -24" fill="none" stroke="#f08a1d" stroke-width="4"/><rect x="-18" y="-24" width="36" height="24" rx="5" fill="#aeb9c2" stroke="#5b6976" stroke-width="3"/>`);
  const magnet = (x, y, k) => at(x, y, k, `<path d="M-46 0V-46A46 46 0 0 1 46 -46V0H20V-44A20 20 0 0 0 -20 -44V0Z" fill="#e2603f" stroke="#8f2f1c" stroke-width="4"/><path d="M-46 0V-20H-20V0ZM20 0V-20H46V0Z" fill="#e6ebf0" stroke="#5b6976" stroke-width="4"/>`);
  const batt = (x, y, k) => at(x, y, k, `<ellipse cy="3" rx="40" ry="8" fill="#000" opacity=".08"/><rect x="-28" y="-92" width="56" height="92" rx="9" fill="#39434c" stroke="#1f2a33" stroke-width="4"/><rect x="-28" y="-92" width="56" height="32" rx="9" fill="#e0a43c" stroke="#1f2a33" stroke-width="4"/><rect x="-9" y="-102" width="18" height="11" rx="3" fill="#aeb9c2" stroke="#1f2a33" stroke-width="3"/><path d="M4 -52L-12 -26H0L-5 -8L13 -36H1Z" fill="#ffd84a"/>`);
  let inside = `<ellipse cx="900" cy="330" rx="300" ry="200" fill="#eadff8" opacity=".85"/><ellipse cx="330" cy="1000" rx="280" ry="160" fill="#fff1c9" opacity=".7"/>`;
  for (let i = 0; i < 32; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#86b26a');
  let s = island([[0, '#e3dbf6'], [.5, '#e4f1dd'], [1, '#fbf0cf']], ['#f3e6b8', '#ebe2f2'], inside);
  s += pylon(1000, 460, 1.35) + pylon(1115, 560, 1) + mill(880, 330, 1.05) + mill(320, 350, .9);
  s += batt(160, 1000, 1.5) + lampB(1030, 990, 1.4) + magnet(1115, 830, 1) + magnet(250, 640, 1.1);
  s += tree(820, 1190, .8, ['#96d47c', '#5fae58']) + tree(200, 420, .7) + tree(470, 830, .75);
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p3u2.svg', s);
  bg('bg_p3u2.svg', ['#e3d9f6', '#f0ecfa', '#fdf3da'], '#b9d39a', pylon(260, 830, 2) + pylon(620, 830, 1.5) + mill(860, 830, 1.8) + lampB(1120, 835, 1.7) + mill(1420, 830, 1.4));
})();

/* ---------- Prep 3 · Unit 3 · Diversity of traits: pea plants, a DNA ribbon, seeds, rabbits' meadow, a barn ---------- */
(function () {
  seed = 113;
  const peaPlant = (x, y, k, c = '#a35cc4') => at(x, y, k, `<ellipse cy="3" rx="34" ry="7" fill="#000" opacity=".08"/><path d="M0 0V-120" stroke="#4f9a45" stroke-width="6" stroke-linecap="round"/>${[14, 38, 62, 86].map((a, i) => { const s = i % 2 ? 1 : -1; return `<ellipse cx="${s * 21}" cy="${-a - 6}" rx="20" ry="10" transform="rotate(${-s * 24} ${s * 21} ${-a - 6})" fill="#8ccf6e" stroke="#4f9a45" stroke-width="2.5"/>`; }).join('')}<g fill="${c}" stroke="#6b2f8a" stroke-width="2.5"><ellipse cx="-11" cy="-126" rx="13" ry="16"/><ellipse cx="11" cy="-126" rx="13" ry="16"/><path d="M-9 -120Q0 -98 9 -120Q0 -130 -9 -120Z"/></g>`);
  const dna = (x, y, k) => { let a = '', b = '', r = ''; for (let i = 0; i <= 160; i += 5) { const u = 24 * Math.sin(i / 25), v = -i; a += (i ? 'L' : 'M') + f(u) + ' ' + v; b += (i ? 'L' : 'M') + f(-u) + ' ' + v; if (i % 10 === 5) r += `M${f(u)} ${v}H${f(-u)}`; } return at(x, y, k, `<path d="${r}" stroke="#4fae7c" stroke-width="4"/><path d="${a}" fill="none" stroke="#e2603f" stroke-width="7" stroke-linecap="round"/><path d="${b}" fill="none" stroke="#f2b134" stroke-width="7" stroke-linecap="round"/>`); };
  const seedB = (x, y, k, c, e) => at(x, y, k, `<ellipse cy="26" rx="26" ry="6" fill="#000" opacity=".08"/><circle r="26" fill="${c}" stroke="${e}" stroke-width="4"/><ellipse cx="-9" cy="-10" rx="7" ry="4" fill="#fff" opacity=".6"/>`);
  const barn = (x, y, k) => at(x, y, k, `<ellipse cy="4" rx="90" ry="11" fill="#000" opacity=".08"/><rect x="-70" y="-80" width="140" height="80" fill="#d9694f" stroke="#8f3a24" stroke-width="4"/><path d="M-84 -78L-50 -124H50L84 -78Z" fill="#a9523f" stroke="#6d2f22" stroke-width="4"/><rect x="-26" y="-52" width="52" height="52" fill="#fff3dc" stroke="#8f3a24" stroke-width="4"/><path d="M-26 -52L26 0M26 -52L-26 0" stroke="#8f3a24" stroke-width="4"/>`);
  let inside = `<ellipse cx="900" cy="330" rx="300" ry="200" fill="#d8f0c4" opacity=".9"/><ellipse cx="330" cy="1000" rx="280" ry="160" fill="#fbf0c4" opacity=".7"/>`;
  for (let i = 0; i < 36; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#6fb46a');
  let s = island([[0, '#cdebb9'], [.5, '#dff2cf'], [1, '#f6efc9']], ['#f3e6b8', '#dcecc8'], inside);
  s += barn(1010, 430, 1.35) + dna(250, 640, 1.05) + dna(1100, 830, .95) + peaPlant(150, 1000, 1.2) + peaPlant(230, 1030, .95, '#ffffff') + peaPlant(1010, 1010, 1.1) + peaPlant(1090, 1020, .9, '#ffffff');
  s += seedB(880, 330, .9, '#f6cf45', '#b98a1c') + seedB(830, 350, .75, '#8cc63f', '#55801f') + tree(820, 1190, .8, ['#96d47c', '#5fae58']) + tree(200, 420, .7) + tree(330, 330, .8) + tree(470, 830, .75);
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p3u3.svg', s);
  bg('bg_p3u3.svg', ['#d3ecfb', '#e9f6e0', '#f6f0cf'], '#a9d59a', peaPlant(200, 830, 1.9) + peaPlant(330, 830, 1.5, '#ffffff') + dna(620, 830, 1.5) + barn(960, 830, 1.8) + peaPlant(1240, 830, 1.7) + tree(1430, 830, 1.5));
})();

/* ---------- Prep 3 · Unit 4 · History of planet Earth: layered cliffs, ammonites, bones, a volcano and a dig tent ---------- */
(function () {
  seed = 131;
  const cliff = (x, y, k) => at(x, y, k, `<ellipse cy="4" rx="96" ry="11" fill="#000" opacity=".08"/>${[['#8f5a44', 92], ['#c9674b', 86], ['#e9c07a', 78], ['#b98a6a', 70], ['#f0dcae', 60]].map((r, i) => `<path d="M${-r[1]} ${-i * 28}L${-r[1] + 7} ${-i * 28 - 28}H${r[1] - 7}L${r[1]} ${-i * 28}Z" fill="${r[0]}" stroke="#6b4a33" stroke-width="4" stroke-linejoin="round"/>`).join('')}`);
  const amm = (x, y, k) => at(x, y, k, `<ellipse cy="32" rx="30" ry="6" fill="#000" opacity=".08"/><circle r="32" fill="#d9a066" stroke="#5a3a22" stroke-width="4"/><path d="M0 0C8 -9 17 2 9 11C-2 22 -19 11 -17 -4C-15 -22 11 -26 21 -11" fill="none" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/>`);
  const bone = (x, y, k) => at(x, y, k, `<path d="M-34 -10H34C34 -28 56 -26 52 -8C62 0 58 20 44 18C36 24 34 14 34 10H-34C-34 28 -56 26 -52 8C-62 0 -58 -20 -44 -18C-36 -24 -34 -14 -34 -10Z" fill="#fffaf0" stroke="#7a6a55" stroke-width="4"/>`);
  const volc = (x, y, k) => at(x, y, k, `<ellipse cy="4" rx="104" ry="11" fill="#000" opacity=".08"/><path d="M-100 0L-30 -128H30L100 0Z" fill="#8a6a5a" stroke="#4f3a30" stroke-width="4" stroke-linejoin="round"/><path d="M-30 -128H30L40 -108L22 -84L10 -104L-6 -70L-20 -100L-40 -108Z" fill="#f08a3c" stroke="#b5482a" stroke-width="3"/><circle cx="-10" cy="-156" r="20" fill="#c9c3c0"/><circle cx="16" cy="-172" r="26" fill="#d8d3d0"/>`);
  const tent = (x, y, k) => at(x, y, k, `<ellipse cy="3" rx="76" ry="9" fill="#000" opacity=".08"/><path d="M-70 0L0 -92L70 0Z" fill="#7fc3b0" stroke="#2f6f60" stroke-width="4" stroke-linejoin="round"/><path d="M-20 0L0 -60L20 0Z" fill="#2f6f60"/>`);
  let inside = `<ellipse cx="900" cy="330" rx="300" ry="200" fill="#f3d9ad" opacity=".85"/><ellipse cx="330" cy="1000" rx="280" ry="160" fill="#fbeccb" opacity=".8"/>`;
  for (let i = 0; i < 24; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#b9a05a');
  let s = island([[0, '#f6e0b5'], [.5, '#f3ead0'], [1, '#e6efcf']], ['#f3e6b8', '#efdcb8'], inside);
  s += cliff(960, 440, 1.1) + volc(300, 380, .95) + amm(1030, 520, .9) + tent(180, 960, 1.2) + bone(330, 850, .75) + cliff(1040, 850, .85) + amm(960, 1010, 1.1) + bone(1060, 1010, .8) + bone(250, 660, .9) + amm(170, 600, .8);
  s += tree(820, 1190, .8, ['#a9cf74', '#6fa558']) + tree(470, 830, .75);
  s += cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_p3u4.svg', s);
  bg('bg_p3u4.svg', ['#d3ecfb', '#fbf0d8', '#f6e0b5'], '#dcb983', cliff(260, 830, 2) + volc(640, 830, 1.5) + amm(880, 800, 1.6) + tent(1090, 830, 1.5) + cliff(1400, 830, 1.6));
})();
