/* Owner tool (not part of the game): draws the maps and page backgrounds of Prep 1 from the drawing functions in p1_art.js (and the shared shapes of g4_art.js).
   Run from the site folder:  node science/tools/make_p1_maps.js   ->  science/assets/map_p1u1.svg, bg_p1u1.svg (and the next units as they are added)
   STOPS are the five stops in map pixels (1224 x 1285), the same as the other maps; keep them in step with map.stops in chapters.js (percent). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const ctx = { window: {} };
['g4_art.js', 'p1_art.js'].forEach(f => vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx));
const A = ctx.window.G4ART, P = ctx.window.P1ART, at = A.at;   // A: shared shapes (blob, sun…), P: the Prep 1 drawings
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

/* ---------- Unit 1 · The Matter: a science park of atoms, the periodic table and beakers ---------- */
(function () {
  seed = 17;
  let inside = `<ellipse cx="300" cy="1010" rx="260" ry="150" fill="#bfe3f3" opacity=".55"/><ellipse cx="920" cy="1010" rx="250" ry="150" fill="#d9e8c4" opacity=".6"/><ellipse cx="930" cy="330" rx="280" ry="200" fill="#dcd6f3" opacity=".55"/><ellipse cx="290" cy="320" rx="230" ry="160" fill="#c4e79f" opacity=".6"/>`;
  for (let i = 0; i < 40; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040));
  let s = island([[0, '#c3e6a6'], [.5, '#d4ecc2'], [1, '#dfe8f3']], ['#f3e6b8', '#ecebdc'], inside);
  /* 1 a big model of an atom (lithium: 2, 1) on a stand */
  s += `<g transform="translate(176 880)"><path d="M0 70v60" stroke="#8e98a3" stroke-width="10" stroke-linecap="round"/><ellipse cx="0" cy="134" rx="46" ry="12" fill="#8e98a3"/>${at(0, 0, 1.15, P.atom([2, 1], { p: 3, n: 4, b: 7, r0: 34, dr: 26, er: 6, spin: 30 }))}</g>`;
  /* 2 the periodic table, as a sign */
  s += board(1010, 880, 250, 150, at(-108, -58, .68, P.ptCells(0, 0, 18, { gap: 8 })));
  /* 3 the beakers: table salt in water and sand in water */
  s += bench(230, 640, 190) + at(180, 640, .8, P.beaker({ fill: '#a9dcf5' })) + at(280, 640, .8, P.beaker({ fill: '#c9d8c0', sand: true }));
  /* the A groups, as a sign */
  s += board(900, 300, 240, 120, P.GROUPS.map((g, i) => `<rect x="${-104 + i * 26}" y="-40" width="24" height="80" rx="5" fill="${P.GROUP_COL[i]}"/>`).join('') + P.GROUP_ROWS[1].map((e, i) => P.ltrText(-92 + i * 26, 6, e, { fs: 13 })).join(''));
  /* molecules floating around: oxygen, carbon dioxide-like pairs and water-like groups */
  [[560, 480, '#ef7d6b', '#ef7d6b', 20], [1080, 560, '#5aa6e0', '#5aa6e0', -30], [560, 905, '#ef7d6b', '#5aa6e0', 40], [660, 1170, '#ef7d6b', '#ef7d6b', -10], [1050, 1090, '#ef7d6b', '#5aa6e0', 70], [420, 420, '#5aa6e0', '#5aa6e0', 10]]
    .forEach(([x, y, a, b, r]) => { s += at(x, y, 2.2, P.diatomic(a, b, 8, r)); });
  s += at(1000, 680, 1.5, P.carbonGroup([[0, 0], [26, 0], [52, 0], [26, -26]], [[0, 1], [1, 2], [1, 3]]));
  s += tree(330, 850, .85) + tree(420, 1195, .8, ['#96d47c', '#5fae58']) + tree(800, 1190, .8) + tree(250, 330, .7) + tree(1060, 440, .8, ['#96d47c', '#5fae58']);
  s += sunAt(1090, 140, 2.2) + cloud(140, 110, .8, .85) + cloud(930, 70, .7, .85) + '</svg>';
  save('map_p1u1.svg', s);

  let b = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3e9f8"/><stop offset=".55" stop-color="#e8f1fb"/><stop offset=".56" stop-color="#d9e4ee"/><stop offset="1" stop-color="#c9d8e6"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#g)"/>
${cloud(260, 170, 1.5, .9)}${cloud(820, 110, 1.1, .8)}${cloud(1300, 200, 1, .7)}
<path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802V1000H0Z" fill="#d9b27c"/><path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802" fill="none" stroke="#a8834f" stroke-width="6" opacity=".5"/>`;
  b += at(220, 460, 2.4, P.atom([2, 8, 1], { p: 11, n: 12, b: 4, r0: 30, dr: 18, er: 5, spin: 10 }));
  b += `<g opacity=".9">${at(1180, 360, 1.6, P.ptCells(0, 0, 18, { gap: 8 }))}</g>`;
  b += at(560, 840, 1.6, P.beaker({ fill: '#a9dcf5' })) + at(740, 840, 1.6, P.beaker({ fill: '#c9d8c0', sand: true })) + at(960, 840, 1.4, P.beaker({ fill: '#f7c6d3', level: .4 }));
  [[700, 300, '#ef7d6b', '#ef7d6b', 20], [900, 420, '#5aa6e0', '#ef7d6b', -30], [1450, 760, '#ef7d6b', '#5aa6e0', 50], [420, 720, '#5aa6e0', '#5aa6e0', -20]].forEach(([x, y, a, c, r]) => { b += at(x, y, 3, P.diatomic(a, c, 8, r)); });
  b += at(1260, 900, 2, P.carbonGroup([[0, 0], [26, 0], [52, 0], [78, 0]], [[0, 1], [1, 2], [2, 3]])) + '</svg>';
  save('bg_p1u1.svg', b);
})();

/* ---------- Unit 2 · Force Fields: a field park with a horseshoe magnet, an electroscope, a lightning rod and a planet with its gravity lines ---------- */
(function () {
  seed = 29;
  const horse = (k) => `<g transform="scale(${k})"><path d="M-60 -70V20a60 60 0 0 0 120 0V-70" fill="none" stroke="#1f3d57" stroke-width="44" stroke-linecap="butt"/>
    <path d="M-60 -70V20a60 60 0 0 0 120 0V-70" fill="none" stroke="#e2483a" stroke-width="36" stroke-dasharray="1000" stroke-dashoffset="0"/>
    <path d="M-60 -70V-30M60 -70V-30" stroke="#f2f2f2" stroke-width="36"/><path d="M-60 -30V20a60 60 0 0 0 60 60" fill="none" stroke="#e2483a" stroke-width="36"/><path d="M0 80a60 60 0 0 0 60 -60V-30" fill="none" stroke="#3f7fd8" stroke-width="36"/></g>`;
  const scope = k => `<g transform="scale(${k})"><path d="M-60 0h120v110a14 14 0 0 1-14 14h-92a14 14 0 0 1-14-14z" fill="#dff3fb" stroke="#6aa9cc" stroke-width="5"/><rect x="-24" y="-16" width="48" height="20" rx="4" fill="#3b3f4a"/>
    <path d="M0 -44V66" stroke="#c98a3a" stroke-width="6"/><ellipse cx="0" cy="-46" rx="46" ry="10" fill="#e8873c" stroke="#a8561f" stroke-width="3"/><path d="M0 66l-22 36M0 66l22 36" stroke="#e6b422" stroke-width="8" stroke-linecap="round"/></g>`;
  const planet = k => { let p = `<g transform="scale(${k})"><circle r="60" fill="#6fb6e8" stroke="#2f7fb8" stroke-width="5"/><path d="M-40 -20q20 -24 40 -6t36 -4q6 30-20 40t-40 6z" fill="#7cc38b"/>`;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, x1 = Math.cos(a) * 110, y1 = Math.sin(a) * 110, x2 = Math.cos(a) * 74, y2 = Math.sin(a) * 74;
      p += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="#7a4fc4" stroke-width="5"/><path d="M${f(x2)} ${f(y2)}l${f(Math.cos(a + 2.6) * 14)} ${f(Math.sin(a + 2.6) * 14)}M${f(x2)} ${f(y2)}l${f(Math.cos(a - 2.6) * 14)} ${f(Math.sin(a - 2.6) * 14)}" stroke="#7a4fc4" stroke-width="5" stroke-linecap="round"/>`; }
    return p + '</g>'; };
  const bar = (k, r = 0) => `<g transform="scale(${k}) rotate(${r})"><rect x="-80" y="-22" width="80" height="44" rx="6" fill="#e2483a" stroke="#1f3d57" stroke-width="4"/><rect x="0" y="-22" width="80" height="44" rx="6" fill="#3f7fd8" stroke="#1f3d57" stroke-width="4"/></g>`;
  const charge = (x, y, plus) => `<circle cx="${x}" cy="${y}" r="26" fill="${plus ? '#ef6b57' : '#3f93db'}" stroke="#fff" stroke-width="5"/><path d="M${x - 13} ${y}h26${plus ? `M${x} ${y - 13}v26` : ''}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  let inside = `<ellipse cx="300" cy="1010" rx="260" ry="150" fill="#e3d8f6" opacity=".6"/><ellipse cx="920" cy="1010" rx="250" ry="150" fill="#d8eaf6" opacity=".6"/><ellipse cx="930" cy="330" rx="280" ry="200" fill="#efe1f7" opacity=".6"/><ellipse cx="290" cy="320" rx="230" ry="160" fill="#d6ecc4" opacity=".6"/>`;
  for (let i = 0; i < 40; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#8fb77a');
  let s = island([[0, '#cfe7b5'], [.5, '#dde9cf'], [1, '#e6def4']], ['#f3e6b8', '#ecebdc'], inside);
  s += at(170, 900, 1, horse(1.05));                         // 1 the horseshoe magnet
  s += at(1010, 860, 1, scope(1.15));                        // 2 the electroscope
  s += at(250, 640, 1, `<path d="M-50 90h100V-40h-100z" fill="#f3e3c9" stroke="#a8834f" stroke-width="5"/><path d="M0 -40V-110" stroke="#5b6472" stroke-width="7"/><path d="M-10 -108l10 -22 10 22z" fill="#5b6472"/>
    <path d="M-26 -10h16v16h-16zM10 -10h16v16h-16zM-26 30h16v16h-16zM10 30h16v16h-16z" fill="#a9dcf5"/>`);   // a building with its lightning rod
  s += at(930, 320, 1, planet(1.05));                        // the planet and its gravity field lines
  s += at(560, 470, 1, bar(1.1, -20)) + at(1060, 590, 1, bar(.9, 30));
  s += charge(600, 900, true) + charge(700, 1160, false) + charge(400, 420, false) + charge(1080, 1090, true);
  s += tree(330, 850, .85) + tree(420, 1195, .8, ['#96d47c', '#5fae58']) + tree(800, 1190, .8) + tree(250, 330, .7);
  s += at(150, 150, 1, `<g fill="#9aa3b5"><ellipse cx="0" cy="0" rx="70" ry="26"/><ellipse cx="-30" cy="-18" rx="36" ry="26"/><ellipse cx="26" cy="-24" rx="40" ry="30"/></g><path d="M-6 24l-18 40h20l-14 40" fill="none" stroke="#f2c230" stroke-width="7" stroke-linejoin="round"/>`);
  s += at(1090, 140, 1, `<circle r="46" fill="#e9e6dc" stroke="#c8c3b2" stroke-width="4"/><circle cx="-14" cy="-10" r="9" fill="#d3cebd"/><circle cx="16" cy="14" r="7" fill="#d3cebd"/>`) + cloud(930, 70, .7, .85) + '</svg>';
  save('map_p1u2.svg', s);

  let b = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2d8f6"/><stop offset=".55" stop-color="#efeaf9"/><stop offset=".56" stop-color="#e2dcee"/><stop offset="1" stop-color="#d4cce4"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#g)"/>
${cloud(260, 170, 1.5, .9)}${cloud(820, 110, 1.1, .8)}${cloud(1300, 200, 1, .7)}
<path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802V1000H0Z" fill="#c9b6e2"/><path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802" fill="none" stroke="#9b7fd6" stroke-width="6" opacity=".5"/>`;
  b += at(230, 520, 1, horse(1.6)) + at(1300, 420, 1, planet(1.5)) + at(760, 600, 1, scope(1.5));
  b += at(520, 300, 1, bar(1.4, -15)) + at(1050, 780, 1, bar(1.2, 10)) + charge(980, 300, true) + charge(420, 760, false) + charge(1460, 780, false) + '</svg>';
  save('bg_p1u2.svg', b);
})();

/* ---------- Unit 3 · Living Organisms: a garden with a giant cell, a microscope, a sunflower, bean plants and a yogurt stand ---------- */
(function () {
  seed = 41;
  const cell = k => `<g transform="scale(${k})"><rect x="-80" y="-70" width="160" height="140" rx="22" fill="#cfeec0" stroke="#4f9a3a" stroke-width="7"/><rect x="-30" y="-10" width="80" height="56" rx="24" fill="#cfe9f7" stroke="#6aa9cc" stroke-width="3"/>
    <circle cx="-38" cy="-30" r="20" fill="#9a7fd6" stroke="#5e45a3" stroke-width="3"/><ellipse cx="40" cy="-42" rx="16" ry="9" fill="#3fa34d"/><ellipse cx="-52" cy="34" rx="16" ry="9" fill="#3fa34d"/></g>`;
  const scope = k => `<g transform="scale(${k})"><rect x="-50" y="80" width="100" height="18" rx="6" fill="#5b6472"/><path d="M20 80V-10" stroke="#5b6472" stroke-width="14"/><rect x="-30" y="30" width="70" height="10" rx="4" fill="#5b6472"/>
    <g transform="rotate(-25)"><rect x="-26" y="-90" width="30" height="80" rx="8" fill="#e9eef5" stroke="#5b6472" stroke-width="5"/><rect x="-22" y="-104" width="22" height="18" rx="4" fill="#5b6472"/></g></g>`;
  const sunflower = k => `<g transform="scale(${k})"><path d="M0 0V120" stroke="#3d8b3d" stroke-width="9"/><ellipse cx="-24" cy="70" rx="26" ry="11" fill="#5cb85c" transform="rotate(-30 -24 70)"/>
    ${[...Array(12)].map((_, i) => `<ellipse cx="0" cy="-34" rx="11" ry="24" fill="#f7c948" transform="rotate(${i * 30})"/>`).join('')}<circle r="22" fill="#8a5a2b"/></g>`;
  const cup = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-22 -26h44l-6 52h-32z" fill="#ffffff" stroke="#9aa7b5" stroke-width="4"/><ellipse cx="0" cy="-26" rx="22" ry="6" fill="#f6f2e8" stroke="#9aa7b5" stroke-width="3"/></g>`;
  const microbe = (x, y, c, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-26" y="-11" width="52" height="22" rx="11" fill="${c}" stroke="#fff" stroke-width="4"/></g>`;
  let inside = `<ellipse cx="300" cy="1010" rx="260" ry="150" fill="#d6efc8" opacity=".65"/><ellipse cx="920" cy="1010" rx="250" ry="150" fill="#f6e6c8" opacity=".6"/><ellipse cx="930" cy="330" rx="280" ry="200" fill="#e0f1d4" opacity=".6"/><ellipse cx="290" cy="320" rx="230" ry="160" fill="#cfe8d8" opacity=".6"/>`;
  for (let i = 0; i < 50; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#6fb46a');
  let s = island([[0, '#bfe3a6'], [.5, '#cfeab8'], [1, '#e2efcf']], ['#f3e6b8', '#ecebdc'], inside);
  s += at(180, 900, 1, cell(1.05)) + at(1010, 860, 1, scope(1.15)) + at(250, 600, 1, sunflower(1.1)) + at(930, 300, 1, cell(.8));
  s += bench(560, 470, 200) + cup(520, 450) + cup(600, 450);
  s += microbe(600, 900, '#9a7fd6', 20) + microbe(700, 1160, '#f08a5d', -30) + microbe(400, 420, '#5cb85c', 60) + microbe(1080, 1090, '#4fa3e0', 10) + microbe(1060, 590, '#f48fb1', -50);
  s += tree(330, 850, .85) + tree(420, 1195, .8, ['#96d47c', '#5fae58']) + tree(800, 1190, .8) + tree(250, 330, .7) + tree(1060, 440, .8, ['#96d47c', '#5fae58']);
  s += sunAt(1090, 140, 2.2) + cloud(140, 110, .8, .85) + cloud(930, 70, .7, .85) + '</svg>';
  save('map_p1u3.svg', s);

  let b = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9f0d0"/><stop offset=".55" stop-color="#eef8e8"/><stop offset=".56" stop-color="#dcebcf"/><stop offset="1" stop-color="#cbe0bb"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#g)"/>
${cloud(260, 170, 1.5, .9)}${cloud(820, 110, 1.1, .8)}${cloud(1300, 200, 1, .7)}
<path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802V1000H0Z" fill="#b5d89a"/><path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802" fill="none" stroke="#6fb46a" stroke-width="6" opacity=".5"/>`;
  b += at(230, 500, 1, cell(1.6)) + at(1300, 520, 1, scope(1.6)) + at(780, 640, 1, sunflower(1.6));
  b += microbe(520, 300, '#9a7fd6', 20) + microbe(1050, 300, '#f08a5d', -30) + microbe(420, 760, '#4fa3e0', 50) + microbe(1460, 800, '#f48fb1', -10) + '</svg>';
  save('bg_p1u3.svg', b);
})();

/* ---------- Unit 4 · The (Earth - Sun - Moon) System: an observatory hill with a domed observatory, a sundial, planet models and the phases of the Moon ---------- */
(function () {
  seed = 59;
  const planet = (x, y, r, c, ring) => `<g transform="translate(${x} ${y})"><path d="M0 ${r}v34" stroke="#8e98a3" stroke-width="7"/><ellipse cx="0" cy="${r + 36}" rx="26" ry="8" fill="#8e98a3"/><circle r="${r}" fill="${c}" stroke="#fff" stroke-width="4"/>${ring ? `<ellipse rx="${r * 1.7}" ry="${r * .45}" fill="none" stroke="#e9d9a6" stroke-width="6" transform="rotate(-15)"/>` : ''}</g>`;
  const dome = k => `<g transform="scale(${k})"><rect x="-90" y="0" width="180" height="90" rx="10" fill="#e9eef5" stroke="#8e98a3" stroke-width="5"/><path d="M-96 4A96 96 0 0 1 96 4Z" fill="#cfd8e6" stroke="#8e98a3" stroke-width="5"/>
    <path d="M-14 -88L14 -88L14 4L-14 4Z" fill="#46597a"/><g transform="rotate(-30)"><rect x="-10" y="-150" width="22" height="80" rx="6" fill="#f6f8fb" stroke="#5b6472" stroke-width="4"/></g><rect x="-24" y="34" width="48" height="56" rx="8" fill="#a8834f"/></g>`;
  const sundial = k => `<g transform="scale(${k})"><rect x="-22" y="0" width="44" height="70" rx="6" fill="#cbbf9f" stroke="#9b8c69" stroke-width="4"/><ellipse cx="0" cy="0" rx="60" ry="20" fill="#e6dcc0" stroke="#9b8c69" stroke-width="4"/><path d="M0 0L30 -46L30 0Z" fill="#8e98a3"/><path d="M0 0L-52 10" stroke="#6b6b6b" stroke-width="5" opacity=".5"/></g>`;
  let mid = 0;
  const moonPhase = (x, y, r, lit) => { const id = 'mp' + (++mid), dx = f(2 * r * lit); return `<g transform="translate(${x} ${y})"><defs><clipPath id="${id}"><circle r="${r}"/></clipPath></defs><circle r="${r}" fill="#f4f1e6"/><circle cx="${dx}" r="${r}" fill="#46506a" clip-path="url(#${id})"/><circle r="${r}" fill="none" stroke="#a8834f" stroke-width="3"/></g>`; };
  let inside = `<ellipse cx="300" cy="1010" rx="260" ry="150" fill="#cfe0f3" opacity=".6"/><ellipse cx="920" cy="1010" rx="250" ry="150" fill="#e8e2c8" opacity=".6"/><ellipse cx="930" cy="330" rx="280" ry="200" fill="#d6dcf3" opacity=".6"/><ellipse cx="290" cy="320" rx="230" ry="160" fill="#d4ecc8" opacity=".6"/>`;
  for (let i = 0; i < 40; i++) inside += tuft(f(90 + rnd() * 1040), f(140 + rnd() * 1040), '#7aa96a');
  let s = island([[0, '#c9e3b6'], [.5, '#d8e8d0'], [1, '#dde3f3']], ['#f3e6b8', '#ecebdc'], inside);
  s += at(180, 860, 1, dome(1)) + at(1000, 880, 1, sundial(1.3));
  s += planet(240, 560, 34, '#f0a35a', false) + planet(1000, 560, 30, '#e9cf8a', true) + planet(330, 330, 26, '#3f93db', false) + planet(920, 300, 22, '#d9603b', false);
  s += board(600, 470, 260, 110, [[-90, .35], [-30, .7], [30, 1.2], [90, 0]].map(([x, l]) => moonPhase(x, 0, 24, l)).join(''));
  s += tree(420, 1195, .8, ['#96d47c', '#5fae58']) + tree(800, 1190, .8) + tree(1060, 440, .8, ['#96d47c', '#5fae58']) + tree(150, 640, .7);
  s += sunAt(1090, 140, 2.2) + cloud(140, 110, .8, .85) + cloud(930, 70, .7, .85) + '</svg>';
  save('map_p1u4.svg', s);

  let b = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4def3"/><stop offset=".55" stop-color="#eef2fb"/><stop offset=".56" stop-color="#dfe8d4"/><stop offset="1" stop-color="#cfdcbf"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#g)"/>
${cloud(260, 170, 1.5, .9)}${cloud(820, 110, 1.1, .8)}${cloud(1300, 200, 1, .7)}
<path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802V1000H0Z" fill="#bcd6a4"/><path d="M0 820C300 790 620 840 900 812C1180 784 1400 810 1600 802" fill="none" stroke="#7aa96a" stroke-width="6" opacity=".5"/>`;
  b += at(260, 560, 1, dome(1.5)) + at(1320, 640, 1, sundial(1.6));
  b += planet(760, 540, 50, '#f0a35a', false) + planet(1060, 360, 36, '#e9cf8a', true) + planet(520, 300, 30, '#3f93db', false) + '</svg>';
  save('bg_p1u4.svg', b);
})();
