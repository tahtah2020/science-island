/* Offline play (11 Dec 2026): writes offline.json = the files each unit needs to be played without internet.
   sw.js downloads a unit's list once (per release) when the child opens that unit online, so a lost connection
   does not stop the game, its pictures, the quiz or the unit map.
   Run by tools/release.js (with the release stamp); by hand: node tools/make_offline.js [stamp]
   A unit's list = the core pages (index, chapters, map, quiz) + the unit's questions/art/game/adventure pages and map pictures
   + every local file those pages load (<script src>, <link href>, <img src>) + every picture in assets/ folders whose
   name appears in any of those files (questions, art, game, map SVG). Voice files are not included (Reesho is silent offline). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
global.window = {}; require(path.join(ROOT, 'chapters.js'));
const stamp = process.argv[2] || '';
const CORE = ['index.html', 'chapters.html', 'map.html', 'quiz.html', 'manifest.webmanifest'];
const exists = f => { try { return fs.statSync(path.join(ROOT, f)).isFile(); } catch (e) { return false; } };
const read = f => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { return ''; } };
const clean = u => String(u || '').split(/[?#]/)[0].replace(/^\.?\//, '');

/* local files an HTML page loads */
function pageRefs(page) {
  const out = new Set(), src = read(page);
  for (const m of src.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/g)) {
    const u = clean(m[1]);
    if (!u || /^(https?:|mailto:|tel:|data:|javascript:)/.test(m[1]) || u.endsWith('.html')) continue;
    if (exists(u)) out.add(u);
  }
  return out;
}

/* pictures in the asset folders, by base name (longest first so «a3_x_r» wins over «a3_x») */
const PIC = /\.(webp|jpe?g|png|svg|gif)$/i;
const assets = [];
for (const dir of ['assets', 'science/assets', 'math/assets', 'math/assets/g3', 'studies/assets', 'english/assets', 'arabic/assets', 'islamic/assets']) {
  let files = []; try { files = fs.readdirSync(path.join(ROOT, dir)); } catch (e) { continue; }
  files.filter(f => PIC.test(f)).forEach(f => assets.push({ file: dir + '/' + f, base: f.replace(PIC, '') }));
}
const byBase = new Map(); assets.forEach(a => { if (a.base.length >= 4) (byBase.get(a.base) || byBase.set(a.base, []).get(a.base)).push(a.file); });
const TOKEN = /[A-Za-z0-9_\-]{4,}/g;
function picsIn(text, files, dirs) {
  for (const m of text.match(TOKEN) || []) { const hit = byBase.get(m); if (hit) hit.forEach(f => files.add(f)); }
  /* explicit paths written in full (assets/parrot_wave.png, math/assets/g3/ic_apple.webp) */
  /* names built in code: 'a3_s_' + n, `ic_${name}` → every picture whose name starts with that prefix */
  if (dirs) for (const m of text.matchAll(/(?:['"`]([A-Za-z0-9]+_[A-Za-z0-9_]*?)['"`]\s*\+|([A-Za-z0-9]+_[A-Za-z0-9_]*?)\$\{)/g)) {
    const pre = m[1] || m[2];
    if (pre.length < 3) continue;
    const cand = assets.filter(a => a.base.startsWith(pre) && dirs.some(d => a.file.startsWith(d + '/assets/')));
    /* a short prefix («g6_» + word) covers a whole grade: keep only names whose rest is a quoted word of this file */
    const words = cand.length > 40 ? new Set([...text.matchAll(/['"`]([A-Za-z0-9_]{2,})['"`]/g)].map(w => w[1])) : null;
    cand.forEach(a => { if (!words || words.has(a.base.slice(pre.length))) files.add(a.file); });
  }
  for (const m of text.matchAll(/[\w\/\-]*assets\/[\w\/\-.]+\.(?:webp|jpe?g|png|svg|gif)/gi)) { const u = clean(m[0]); if (exists(u)) files.add(u); }
}

const coreFiles = new Set(CORE.filter(exists));
CORE.filter(f => f.endsWith('.html')).forEach(p => pageRefs(p).forEach(f => coreFiles.add(f)));
/* pictures the core pages and shared scripts name by full path (Reesho, banners, quiz background, island map) */
[...coreFiles].filter(f => /\.(html|css|js)$/.test(f) && f !== 'chapters.js').forEach(f => {
  for (const m of read(f).matchAll(/[\w\/\-]*assets\/[\w\/\-.]+\.(?:webp|jpe?g|png|svg|gif)/gi)) { const u = clean(m[0]); if (exists(u)) coreFiles.add(u); }
});
['assets/parrot_sad.png', 'assets/parrot_wave.png', 'assets/parrot_celebrate.png', 'assets/parrot_think.png', 'assets/parrot_point.png', 'assets/parrot_thumbs.png'].filter(exists).forEach(f => coreFiles.add(f));

const units = {};
let total = 0, biggest = 0;
for (const c of window.CHAPTERS || []) {
  if (!c.ready) continue;
  const files = new Set();
  const pages = [];
  [c.questions, c.questionsAr, c.art, c.map, c.cover, c.quizBg].forEach(f => { f = clean(typeof f === 'string' ? f : ''); if (f && exists(f)) files.add(f); });
  if (c.game && c.game.href && exists(clean(c.game.href))) pages.push(clean(c.game.href));
  (window.ADVENTURES || []).filter(a => a.ch === c.id && a.href && exists(clean(a.href))).forEach(a => { pages.push(clean(a.href)); if (a.img && exists(clean(a.img))) files.add(clean(a.img)); });
  /* a grade-wide art file (english/g6_art.js lists every Grade 6 picture) is not scanned: its pictures come in
     through the names the unit's own questions and game use */
  const shared = c.art && (window.CHAPTERS || []).filter(x => x.art === c.art).length > 1;
  const dirs = [c.subject || 'science'];
  for (const f of [...files]) if (/\.(js|svg)$/.test(f) && !(shared && f === clean(c.art))) picsIn(read(f), files, dirs);
  pages.forEach(p => { files.add(p); pageRefs(p).forEach(f => files.add(f)); picsIn(read(p), files, dirs); });
  [...files].forEach(f => { if (coreFiles.has(f)) files.delete(f); });
  units[c.id] = [...files].sort();
  const size = units[c.id].reduce((s, f) => s + fs.statSync(path.join(ROOT, f)).size, 0);
  total += size; biggest = Math.max(biggest, size);
}
const out = { v: stamp, core: [...coreFiles].sort(), units };
fs.writeFileSync(path.join(ROOT, 'offline.json'), JSON.stringify(out));
const coreSize = out.core.reduce((s, f) => s + fs.statSync(path.join(ROOT, f)).size, 0);
console.log(`✓ offline.json: ${Object.keys(units).length} units, core ${(coreSize / 1048576).toFixed(1)} MB, biggest unit ${(biggest / 1048576).toFixed(1)} MB, average ${(total / Object.keys(units).length / 1048576).toFixed(1)} MB`);
