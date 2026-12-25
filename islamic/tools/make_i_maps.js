/* Owner tool (not part of the game): draws the map and page background of the Islamic Education units with the shared shapes of science/g4_art.js.
   Run from the site folder:  node islamic/tools/make_i_maps.js   ->  islamic/assets/map_ig3u1.svg, bg_ig3u1.svg
   STOPS are the five stops in map pixels (1224 x 1285); keep them in step with map.stops in chapters.js (percent). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'science/g4_art.js'), 'utf8'), ctx);
const A = ctx.window.G4ART, at = A.at;
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const f = n => Math.round(n * 10) / 10;
function curve(pts) { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`; } return d; }
const W = 1224, H = 1285;
const SHORE = [[612, 58], [850, 84], [1050, 170], [1156, 350], [1170, 580], [1140, 820], [1096, 1030], [950, 1170], [740, 1226], [500, 1222], [290, 1170], [128, 1030], [66, 810], [58, 570], [96, 340], [260, 150]];
const LAND = SHORE.map(([x, y]) => [612 + (x - 612) * .93, 642 + (y - 642) * .935]);
/* percent in chapters.js: [25,82] [62,70] [34,53] [65,37] [46,16] */
const STOPS = [[306, 1054], [759, 900], [416, 681], [796, 476], [563, 206]];
const TR = [[190, 1150], STOPS[0], [540, 1030], STOPS[1], [640, 780], STOPS[2], [590, 560], STOPS[3], [720, 310], STOPS[4], [470, 120]];
const tuft = (x, y, c = '#6fb46a') => `<path d="M${x - 8} ${y}q2 -14 6 -16M${x} ${y}q0 -18 2 -22M${x + 8} ${y}q-1 -12 -6 -16" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
const cloud = (x, y, k, o = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="60" ry="22"/><ellipse cx="-26" cy="-16" rx="30" ry="22"/><ellipse cx="22" cy="-22" rx="34" ry="26"/></g>`;
function island(land, sand, inside, trail = ['#dcc48a', '#fbf0cf', '#e6cf96']) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6ecf8"/><stop offset="1" stop-color="#8fd3ee"/></linearGradient>
  <linearGradient id="land" x1=".1" y1=".95" x2=".9" y2=".05">${land.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>
  <linearGradient id="sand" x1=".1" y1=".95" x2=".9" y2=".05"><stop offset="0" stop-color="${sand[0]}"/><stop offset="1" stop-color="${sand[1]}"/></linearGradient>
  <clipPath id="landClip"><path d="${A.blob(LAND)}"/></clipPath>
</defs>
<rect width="${W}" height="${H}" fill="url(#sea)"/>
<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6">`;
  [[90, 150], [1060, 1190], [1130, 90], [60, 1215], [200, 1250], [1010, 60], [30, 720], [1195, 700]].forEach(([x, y]) => { s += `<path d="M${x - 22} ${y}q11 -10 22 0t22 0"/>`; });
  s += `</g>
<path d="${A.blob(SHORE.map(([x, y]) => [612 + (x - 612) * 1.035, 642 + (y - 642) * 1.03]))}" fill="#fff" opacity=".55"/>
<path d="${A.blob(SHORE)}" fill="url(#sand)" stroke="#e3cf9b" stroke-width="4"/>
<path d="${A.blob(LAND)}" fill="url(#land)"/>
<g clip-path="url(#landClip)">${inside}</g>
<path d="${curve(TR)}" fill="none" stroke="${trail[0]}" stroke-width="44" stroke-linecap="round"/><path d="${curve(TR)}" fill="none" stroke="${trail[1]}" stroke-width="34" stroke-linecap="round"/>
<path d="${curve(TR)}" fill="none" stroke="${trail[2]}" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 22"/>`;
  STOPS.forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y + 6}" rx="62" ry="40" fill="${trail[1]}" stroke="${trail[0]}" stroke-width="5"/>`; });
  return s;
}
function save(name, s) { s = s.replace(/\n\s+/g, '\n'); fs.writeFileSync(path.join(ROOT, 'islamic/assets', name), s); console.log(name, (s.length / 1024).toFixed(1) + ' KB'); }

/* ---- small hand-drawn things for the Arabic island (flat soft pastel, thick outlines) ---- */
const K = '#1f3d57';
const g = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
const shadow = '<ellipse cy="30" rx="48" ry="12" fill="#000" opacity=".08"/>';
const pot = (x, y, k) => g(x, y, k, `${shadow}<path d="M-26 0h52l-8 34h-36z" fill="#e2603f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="-30" y="-8" width="60" height="12" rx="4" fill="#ee7a57" stroke="${K}" stroke-width="3"/><path d="M0 -8v-44" stroke="#3f8f4c" stroke-width="5" stroke-linecap="round"/><path d="M0 -34q-30 -4 -32 -28q28 -2 32 28zM0 -46q30 -4 32 -28q-28 -2 -32 28z" fill="#7cc86e" stroke="#3f8f4c" stroke-width="3" stroke-linejoin="round"/>`);
const book = (x, y, k) => g(x, y, k, `${shadow}<path d="M-46 -26q23 -10 46 4q23 -14 46 -4v52q-23 -10 -46 4q-23 -14 -46 -4z" fill="#fffaf0" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M0 -22v52" stroke="${K}" stroke-width="3"/><path d="M-36 -10q14 -5 28 2M-36 2q14 -5 28 2M-36 14q14 -5 28 2M8 -6q14 -7 28 -2M8 6q14 -7 28 -2M8 18q14 -7 28 -2" fill="none" stroke="#9fb7c6" stroke-width="2.6" stroke-linecap="round"/>`);
const pencil = (x, y, k) => g(x, y, k, `<ellipse cy="34" rx="40" ry="9" fill="#000" opacity=".08"/><g transform="rotate(-35)"><rect x="-9" y="-48" width="18" height="70" fill="#f2b134" stroke="${K}" stroke-width="3"/><path d="M-9 22h18l-9 22z" fill="#fde0bd" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-3.5 36h7l-3.5 8z" fill="${K}"/><rect x="-9" y="-60" width="18" height="14" rx="3" fill="#ee7a57" stroke="${K}" stroke-width="3"/></g>`);
const trophy = (x, y, k) => g(x, y, k, `${shadow}<path d="M-24 -40h48v22q0 22 -24 26q-24 -4 -24 -26z" fill="#f2b134" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-24 -34q-18 0 -16 14q2 12 18 14M24 -34q18 0 16 14q-2 12 -18 14" fill="none" stroke="${K}" stroke-width="3.4" stroke-linecap="round"/><rect x="-6" y="8" width="12" height="14" fill="#f2b134" stroke="${K}" stroke-width="3"/><rect x="-20" y="22" width="40" height="10" rx="3" fill="#d99a12" stroke="${K}" stroke-width="3"/><path d="M0 -32l5 10l11 1.6l-8 7.6l2 11l-10 -5.4l-10 5.4l2 -11l-8 -7.6l11 -1.6z" fill="#fff4d6"/>`);
const hive = (x, y, k) => g(x, y, k, `${shadow}<path d="M-34 24q-6 -52 34 -62q40 10 34 62z" fill="#f6c453" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-30 4h60M-33 -14h66" stroke="#d99a12" stroke-width="3.4"/><ellipse cx="0" cy="14" rx="9" ry="11" fill="${K}"/>`);
const tree = (x, y, k) => g(x, y, k, `${shadow}<rect x="-6" y="-8" width="12" height="38" rx="3" fill="#a8834f" stroke="${K}" stroke-width="3"/><circle cy="-24" r="30" fill="#8dcf7a" stroke="#3f8f4c" stroke-width="3.4"/><circle cx="-16" cy="-12" r="18" fill="#7cc86e" stroke="#3f8f4c" stroke-width="3"/><circle cx="18" cy="-14" r="16" fill="#9bd987" stroke="#3f8f4c" stroke-width="3"/>`);
const gate = (x, y, k) => g(x, y, k, `${shadow}<rect x="-44" y="-30" width="88" height="56" rx="6" fill="#fde0bd" stroke="${K}" stroke-width="3.4"/><path d="M-52 -30l52 -26l52 26z" fill="#e2603f" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-14 26v-18a14 14 0 0 1 28 0v18z" fill="#7cc86e" stroke="${K}" stroke-width="3"/><rect x="-36" y="-18" width="14" height="14" fill="#cfe8f6" stroke="${K}" stroke-width="2.6"/><rect x="22" y="-18" width="14" height="14" fill="#cfe8f6" stroke="${K}" stroke-width="2.6"/>`);
const flower = (x, y, k) => g(x, y, k, `<path d="M0 0v30" stroke="#3f8f4c" stroke-width="4" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-13" rx="7" ry="11" transform="rotate(${a})" fill="#ff9fb2" stroke="#d96a82" stroke-width="2"/>`).join('')}<circle r="7" fill="#f2b134"/>`);
const pyramid = (x, y, k) => g(x, y, k, `${shadow}<path d="M-56 26l56 -78l56 78z" fill="#f2c96b" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M0 -52l20 78h36z" fill="#d9a441" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-36 0h50M-24 -18h34" stroke="#c99a3c" stroke-width="2.5"/>`);
const flag = (x, y, k) => g(x, y, k, `${shadow}<path d="M-24 30v-92" stroke="${K}" stroke-width="5" stroke-linecap="round"/><rect x="-22" y="-60" width="66" height="14" fill="#e2603f" stroke="${K}" stroke-width="2.5"/><rect x="-22" y="-46" width="66" height="14" fill="#fff" stroke="${K}" stroke-width="2.5"/><rect x="-22" y="-32" width="66" height="14" fill="#2a2a2a" stroke="${K}" stroke-width="2.5"/><g transform="translate(11 -39) scale(.55)" fill="#d4a72c" stroke="#8a6a1a" stroke-width=".8" stroke-linejoin="round"><path d="M-1.5 -3q-6 -5 -10 -3q2 4 4 5q-3 1 -5 0q2 4 7 4z"/><path d="M1.5 -3q6 -5 10 -3q-2 4 -4 5q3 1 5 0q-2 4 -7 4z"/><path d="M-3 -3h6v6l-3 3l-3 -3z"/><circle cy="-6" r="2.4"/><path d="M-4 6l4 3l4 -3z"/></g>`);   // the golden eagle of the Egyptian flag
const nest = (x, y, k) => g(x, y, k, `${shadow}<ellipse cy="6" rx="40" ry="18" fill="#c99a5b" stroke="${K}" stroke-width="3.4"/><path d="M-34 0q34 16 68 0M-30 10q30 12 60 0" fill="none" stroke="#8a6a3a" stroke-width="2.5"/><ellipse cx="-12" cy="-6" rx="10" ry="12" fill="#fffaf0" stroke="${K}" stroke-width="2.5"/><ellipse cx="10" cy="-6" rx="10" ry="12" fill="#e8f6fc" stroke="${K}" stroke-width="2.5"/>`);
function build(id, deco, bgdeco) {
  seed = 41;
  let inside = `<ellipse cx="300" cy="1010" rx="270" ry="160" fill="#d8efd0" opacity=".8"/><ellipse cx="930" cy="1000" rx="250" ry="150" fill="#fbe9c8" opacity=".7"/><ellipse cx="930" cy="320" rx="280" ry="200" fill="#e6f2c8" opacity=".7"/><ellipse cx="300" cy="360" rx="240" ry="170" fill="#fbe3e3" opacity=".6"/>`;
  for (let i = 0; i < 26; i++) { const x = f(90 + rnd() * 1040), y = f(140 + rnd() * 1040); inside += tuft(x, y); }
  let s = island([[0, '#e1f1c8'], [.5, '#f0f6d4'], [1, '#f7e8c4']], ['#f3e6b8', '#f6efd2'], inside);
  s += deco;
  s += tree(470, 900, 1.2) + tree(880, 820, 1.3) + flower(560, 400, 1) + flower(620, 420, .9) + flower(180, 700, 1) + flower(1060, 640, 1);
  s += at(1090, 140, 2.2, A.sun(26)) + cloud(140, 110, .8, .85) + cloud(560, 70, .7, .85) + '</svg>';
  save('map_' + id + '.svg', s);
  const b = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6ecf8"/><stop offset=".6" stop-color="#fdf3dc"/><stop offset="1" stop-color="#e4f1c8"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#g)"/>
${cloud(260, 170, 1.5, .9)}${cloud(820, 110, 1.1, .8)}${cloud(1300, 200, 1, .7)}
<path d="M0 780C300 750 620 810 900 780C1180 750 1400 780 1600 770V1000H0Z" fill="#bfe3a0"/><path d="M0 840C300 820 620 870 900 840C1180 820 1400 845 1600 835V1000H0Z" fill="#a9d68a" opacity=".7"/>
<path d="M0 900C400 860 900 940 1600 880V1000H0Z" fill="#8fd3ee" opacity=".7"/>
${bgdeco}
${at(1300, 150, 2.4, A.sun(26))}</svg>`;
  save('bg_' + id + '.svg', b);
}

/* ---- Islamic shapes: a lantern (فانوس), a crescent with a star, a small mosque, a palm ---- */
const lantern = (x, y, k) => g(x, y, k, `${shadow}<path d="M0 -70v12" stroke="${K}" stroke-width="3"/><circle cy="-74" r="5" fill="none" stroke="${K}" stroke-width="3"/><path d="M-18 -58h36l-6 10h-24z" fill="#e2603f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-20 -48h40l-6 56h-28z" fill="#ffe08a" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-8 -40v40M8 -40v40" stroke="#e2a12f" stroke-width="2.5"/><path d="M-16 8h32l-6 14h-20z" fill="#e2603f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`);
const crescent = (x, y, k) => g(x, y, k, `<path d="M0 -40A40 40 0 1 0 0 40A24 40 0 0 1 0 -40Z" fill="#f2b134" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M34 -22l4 9l10 1l-7 7l2 10l-9 -5l-9 5l2 -10l-7 -7l10 -1z" fill="#ffe08a" stroke="${K}" stroke-width="2"/>`);
const mosque = (x, y, k) => g(x, y, k, `${shadow}<rect x="-42" y="-10" width="70" height="38" fill="#fffaf0" stroke="${K}" stroke-width="3.4"/><path d="M-30 -10q23 -40 46 0z" fill="#8fd3c0" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-7 -36v-8" stroke="${K}" stroke-width="3"/><rect x="34" y="-56" width="14" height="84" fill="#fffaf0" stroke="${K}" stroke-width="3.4"/><path d="M34 -56l7 -14l7 14z" fill="#8fd3c0" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-14 28v-16q7 -10 14 0v16" fill="#d9a441" stroke="${K}" stroke-width="3"/>`);
const palm = (x, y, k) => g(x, y, k, `${shadow}<path d="M0 30q-6 -40 4 -74" fill="none" stroke="#a8834f" stroke-width="9" stroke-linecap="round"/>${[-150, -110, -70, -30, 10].map(a => `<path d="M4 -44q30 -10 46 8" transform="rotate(${a + 60} 4 -44)" fill="none" stroke="#3f8f4c" stroke-width="7" stroke-linecap="round"/>`).join('')}`);

/* Grade 3 · Unit 1 «الثقة بالله»: lanterns, a crescent, a mosque (Friday prayer), palms (the desert of the Year of Sorrow), a book (the Quran) */
build('ig3u1', mosque(160, 930, 1.9) + lantern(470, 1170, 1.1) + crescent(1000, 300, 1.6) + book(250, 340, 1.5) + lantern(660, 1150, 1.3) + palm(1060, 520, 1.5) + palm(130, 590, 1.3),
  `${mosque(300, 770, 2.4)}${lantern(600, 760, 2)}${palm(900, 770, 2.2)}${crescent(1180, 740, 2)}`);

/* Grade 3 · Unit 2 «الإيمان والمحبة»: hearts (love), palms with dates (Isa's palm), a mosque (Eid prayer), lanterns, a crescent */
const heart = (x, y, k) => g(x, y, k, `${shadow}<path d="M0 26c-30 -22 -46 -36 -46 -54c0 -14 11 -24 24 -24c10 0 17 6 22 14c5 -8 12 -14 22 -14c13 0 24 10 24 24c0 18 -16 32 -46 54z" fill="#f28da0" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-26 -36q-8 4 -8 14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`);
build('ig3u2', heart(170, 960, 1.6) + palm(470, 1180, 1.2) + crescent(1000, 300, 1.5) + mosque(230, 360, 1.7) + lantern(660, 1150, 1.2) + heart(1060, 560, 1.3) + palm(120, 600, 1.3),
  `${heart(300, 760, 2.2)}${mosque(600, 770, 2.2)}${palm(900, 770, 2.2)}${lantern(1180, 760, 2)}`);

/* Grade 3 · Unit 3 «الإيمان والصداقة»: stars and a crescent (At-Tariq, Al-Isra), a mosque (prayer), hearts (friendship), palms, lanterns */
build('ig3u3', crescent(180, 380, 1.6) + mosque(160, 960, 1.8) + heart(1050, 560, 1.3) + palm(470, 1180, 1.2) + lantern(660, 1150, 1.2) + palm(1060, 900, 1.3) + book(1000, 280, 1.3),
  `${mosque(300, 770, 2.2)}${crescent(600, 740, 2)}${heart(900, 760, 2.2)}${lantern(1180, 760, 2)}`);

/* Grade 4 · Unit 1 «الدين والكرم»: a mosque (the Prophet's Mosque), palms (Madinah), a book (the Quran), lanterns, a crescent, a heart (generosity) */
build('ig4u1', mosque(170, 950, 1.9) + palm(470, 1180, 1.2) + book(1000, 290, 1.4) + crescent(190, 370, 1.5) + lantern(660, 1150, 1.2) + heart(1060, 580, 1.3) + palm(1070, 900, 1.3),
  `${mosque(300, 770, 2.4)}${palm(600, 770, 2.2)}${heart(900, 760, 2.2)}${lantern(1180, 760, 2)}`);

/* Grade 4 · Unit 2 «الأخوة في الدين»: hearts (brotherhood), palms (Madinah), a crescent and a book (At-Takwir), a mosque, lanterns */
build('ig4u2', heart(180, 950, 1.6) + palm(470, 1180, 1.2) + crescent(1000, 300, 1.5) + book(230, 360, 1.4) + lantern(660, 1150, 1.2) + mosque(1050, 600, 1.4) + heart(1060, 920, 1.2),
  `${heart(300, 760, 2.2)}${palm(600, 770, 2.2)}${mosque(900, 770, 2.2)}${crescent(1180, 740, 2)}`);

/* Grade 4 · Unit 3 «الدين وقبول الآخر»: palms and a crescent (Abasa's gardens), a book (the Charter and the Mushaf), a mosque, hearts (generosity), lanterns */
build('ig4u3', palm(170, 950, 1.6) + book(470, 1170, 1.2) + crescent(1000, 300, 1.5) + mosque(230, 370, 1.6) + heart(660, 1150, 1.1) + palm(1060, 600, 1.4) + lantern(1060, 930, 1.2),
  `${palm(300, 770, 2.2)}${book(600, 760, 2)}${mosque(900, 770, 2.2)}${heart(1180, 760, 2)}`);

/* Grade 5 · Unit 1 «الإيمان والسلام»: a book (the revealed books), lanterns and a crescent (Ramadan), a palm (Hudaybiyyah, Abu Dharr), a mosque, a heart (the neighbour) */
build('ig5u1', book(180, 950, 1.5) + lantern(470, 1170, 1.2) + crescent(1000, 300, 1.6) + mosque(230, 370, 1.6) + heart(660, 1150, 1.1) + palm(1060, 600, 1.4) + lantern(1060, 930, 1.2),
  `${book(300, 760, 2)}${lantern(600, 760, 2)}${crescent(900, 740, 2)}${mosque(1180, 770, 2.2)}`);
build('ig5u2', lantern(170, 950, 1.6) + book(470, 1170, 1.2) + crescent(1000, 300, 1.5) + mosque(230, 370, 1.6) + book(660, 1150, 1.1) + palm(1060, 600, 1.4) + lantern(1060, 930, 1.2),
  `${lantern(300, 770, 2.2)}${book(600, 760, 2)}${mosque(900, 770, 2.2)}${crescent(1180, 760, 2)}`);
build('ig5u3', mosque(170, 950, 1.6) + heart(470, 1170, 1.2) + crescent(1000, 300, 1.5) + palm(230, 370, 1.6) + book(660, 1150, 1.1) + lantern(1060, 600, 1.4) + heart(1060, 930, 1.2),
  `${heart(300, 770, 2.2)}${mosque(600, 760, 2)}${palm(900, 770, 2.2)}${lantern(1180, 760, 2)}`);
build('ig6u1', heart(170, 950, 1.6) + lantern(470, 1170, 1.2) + crescent(1000, 300, 1.5) + mosque(230, 370, 1.6) + palm(660, 1150, 1.1) + book(1060, 600, 1.4) + heart(1060, 930, 1.2),
  `${mosque(300, 770, 2.2)}${heart(600, 760, 2)}${lantern(900, 770, 2.2)}${palm(1180, 760, 2)}`);
build('ig6u2', book(170, 950, 1.6) + crescent(470, 1170, 1.2) + lantern(1000, 300, 1.5) + palm(230, 370, 1.6) + mosque(660, 1150, 1.1) + heart(1060, 600, 1.4) + book(1060, 930, 1.2),
  `${book(300, 770, 2.2)}${crescent(600, 760, 2)}${mosque(900, 770, 2.2)}${heart(1180, 760, 2)}`);
build('ig6u3', lantern(170, 950, 1.6) + heart(470, 1170, 1.2) + mosque(1000, 300, 1.1) + crescent(230, 370, 1.3) + palm(660, 1150, 1.5) + book(1060, 600, 1.4) + lantern(1060, 930, 1.2),
  `${crescent(300, 770, 2)}${mosque(600, 770, 2.2)}${palm(900, 760, 2)}${book(1180, 770, 2.2)}`);

/* Prep 2 · Unit 1 «بناء المجتمع المسلم»: a mosque (Madinah), a heart (brotherhood), a book (the Charter, tajweed), a palm, a crescent, lanterns */
build('ip2u1', mosque(170, 950, 1.6) + heart(470, 1170, 1.2) + book(1000, 300, 1.4) + palm(230, 370, 1.5) + crescent(660, 1150, 1.2) + lantern(1060, 600, 1.4) + heart(1060, 930, 1.2),
  `${mosque(300, 770, 2.2)}${heart(600, 760, 2)}${book(900, 770, 2)}${palm(1180, 760, 2)}`);

/* Prep 2 · Unit 2 «العفة والتسامح»: a heart (tolerance), a book (Al-Jumuah), a crescent (prayers with causes), a mosque (Madinah), lanterns */
build('ip2u2', heart(170, 950, 1.5) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + mosque(230, 370, 1.4) + lantern(660, 1150, 1.3) + palm(1060, 600, 1.4) + heart(1060, 930, 1.2),
  `${heart(300, 770, 2)}${book(600, 760, 2)}${crescent(900, 770, 2)}${mosque(1180, 760, 2.2)}`);

/* Prep 2 · Unit 3 «التوحيد»: a lantern (one light), a book (Al-Jumuah), a crescent (fasting), a mosque, a palm, a heart (tolerance) */
build('ip2u3', lantern(170, 950, 1.5) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + mosque(230, 370, 1.4) + heart(660, 1150, 1.3) + palm(1060, 600, 1.4) + lantern(1060, 930, 1.2),
  `${lantern(300, 770, 2)}${book(600, 760, 2)}${crescent(900, 770, 2)}${mosque(1180, 760, 2.2)}`);

/* Prep 1 · Unit 1 «الإسلام دين الرحمة والسلام»: hearts (mercy), a book (At-Tahrim, tajweed), a crescent and a mosque, a palm, lanterns (the revelation) */
build('ip1u1', heart(170, 950, 1.5) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + mosque(230, 370, 1.4) + lantern(660, 1150, 1.3) + palm(1060, 600, 1.4) + heart(1060, 930, 1.2),
  `${heart(300, 770, 2)}${book(600, 760, 2)}${lantern(900, 770, 2)}${mosque(1180, 760, 2.2)}`);

/* Prep 1 · Unit 2 «الحفاظ على البيئة والنظافة»: palms (planting, Yathrib), a book (At-Tahrim, tajweed), a heart (generosity), a crescent (the night of Aqabah), a mosque, a lantern */
build('ip1u2', palm(170, 950, 1.6) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + palm(230, 370, 1.5) + mosque(660, 1150, 1.2) + heart(1060, 600, 1.4) + palm(1060, 930, 1.3),
  `${palm(300, 770, 2.2)}${book(600, 760, 2)}${palm(900, 770, 2.2)}${mosque(1180, 760, 2.2)}`);

/* Prep 1 · Unit 3 «من الآداب الإسلامية»: hearts (manners), a book (At-Talaq), a crescent and mosques (prayer, the state), a palm (Madinah), a lantern (the cave) */
build('ip1u3', mosque(170, 950, 1.4) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + lantern(230, 370, 1.4) + heart(660, 1150, 1.3) + palm(1060, 600, 1.4) + heart(1060, 930, 1.2),
  `${mosque(300, 770, 2)}${book(600, 760, 2)}${heart(900, 770, 2)}${palm(1180, 760, 2.2)}`);

/* Prep 3 · Unit 1 «قيم الإسلام في بناء الفرد والمجتمع»: lanterns, a book (Al-Hashr, the madd), palms (Madinah), a heart (Al-Ghafur), a mosque (Kufa), a crescent */
build('ip3u1', heart(170, 950, 1.5) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + palm(230, 370, 1.5) + lantern(660, 1150, 1.3) + mosque(1060, 600, 1.3) + book(1060, 930, 1.2),
  `${mosque(300, 770, 2)}${lantern(600, 760, 2)}${palm(900, 770, 2.2)}${book(1180, 760, 2)}`);

/* Prep 3 · Unit 2 «الإسلام دين وحياة»: lanterns (the game), books (Al-Hashr, the Muwatta), mosque (prayer times), palms (Madinah), a crescent, a heart (trust in Allah) */
build('ip3u2', lantern(170, 950, 1.4) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + palm(230, 370, 1.5) + mosque(660, 1150, 1.2) + lantern(1060, 600, 1.4) + heart(1060, 930, 1.3),
  `${lantern(300, 770, 2)}${palm(600, 770, 2.2)}${mosque(900, 770, 2)}${lantern(1180, 760, 2)}`);

/* Prep 3 · Unit 3 «تحمل المسئولية في الإسلام»: palms (the tree game), books (Al-Mujadila, Al-Risala), a crescent and a lantern (fasting), a mosque, a heart (mercy) */
build('ip3u3', palm(170, 950, 1.5) + book(470, 1170, 1.3) + crescent(1000, 300, 1.3) + lantern(230, 370, 1.4) + heart(660, 1150, 1.4) + mosque(1060, 600, 1.2) + palm(1060, 930, 1.4),
  `${palm(300, 770, 2.2)}${mosque(600, 770, 2)}${book(900, 770, 2)}${palm(1180, 760, 2.2)}`);

/* Prep 3 · term review: a sign of each unit (book, crescent, scales of words: lantern, palm, heart) round the mosque */
build('ip3rev', book(190, 1000, 1.5) + lantern(1000, 290, 1.5) + palm(240, 340, 1.4) + heart(660, 1150, 1.4) + mosque(1060, 520, 1.3) + crescent(1010, 980, 1.4),
  `${book(300, 770, 2)}${mosque(620, 770, 2.2)}${lantern(910, 760, 2)}${palm(1180, 760, 2.2)}`);
