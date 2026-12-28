/* Checks the lesson-page questions file given (default seo_searched_p1b.js). Prints problems only.
   1) every verse between ﴿ ﴾ against the Quran text, word by word, letters and vowel marks (npm package quran-json, installed outside the repo)
   2) 5 questions per lesson, no empty or repeated text, sizes
   Usage: QURAN=/path/node_modules/quran-json/dist/quran.json node tools/check_seo_verses.js [file] */
const path = require('path');
const D = require(path.resolve(process.argv[2] || path.join(__dirname, 'seo_searched_p1b.js')));
const Q = require(process.env.QURAN);
/* only spelling signs of the two printed systems are unified (mushaf sukun and tanween shapes, madda sign, pause marks, small alef = alef, ءا = آ, silent alef); all other marks are compared */
const norm = t => t.replace(/\u0653/g, '').normalize('NFC').replace(/\u06E1/g, '\u0652').replace(/\u064F\u06E2/g, '\u064C').replace(/\u064E\u06E2/g, '\u064B').replace(/\u0650\u06E2/g, '\u064D')
  .replace(/\u0657/g, '\u064B').replace(/\u065E/g, '\u064C').replace(/\u0656/g, '\u064D').replace(/[\u06D6-\u06E0\u06E2-\u06ED\u0653\u0640\u200f\u200e]/g, '')
  .replace(/\u0671/g, 'ا').replace(/ا\u0652/g, 'ا').replace(/ى\u0670/g, 'ى').replace(/\u0670/g, 'ا').replace(/ءَا/g, 'آ').replace(/يَا (?=[أا])/g, 'يَا').replace(/\s+/g, ' ').trim();
const strict = w => w.replace(/([\u064B-\u0650\u0652])\u0651/g, '\u0651$1');
const names = {}; Q.forEach(s => (names[s.name.replace(/[\u064B-\u0652\u0670]/g, '')] = s));
const dig = t => +t.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
let bad = 0, verses = 0; const say = m => { bad++; console.log(m); }; const seen = {};
for (const [k, v] of Object.entries(D)) {
  if (v.faq.length !== 5) say(`${k}: ${v.faq.length} questions`);
  for (const [q, a] of v.faq) {
    if (!q || !a) say(`${k}: empty`);
    if (seen[q]) say(`${k}: repeated question (${seen[q]}): ${q}`); seen[q] = k;
    if (a.length > 330) say(`${k}: long answer ${a.length}: ${q}`);
    for (const t of [q, a]) for (const m of t.matchAll(/﴿([^﴾]+)﴾\s*(?:\(([^)]+?) ([٠-٩]+)\))?/g)) {
      verses++;
      if (!m[2]) { say(`${k}: verse without a reference: ${m[1]}`); continue; }
      const s = names[m[2]] || Q.find(x => x.name.replace(/[أإآٱ]/g, 'ا') === m[2].replace(/[أإآٱ]/g, 'ا'));
      if (!s) { say(`${k}: unknown sura ${m[2]}`); continue; }
      const ay = strict(norm(s.verses[dig(m[3]) - 1].text)).split(' '), w = strict(norm(m[1])).split(' ');
      let ok = false, best = [1e9];
      for (let i = 0; i + w.length <= ay.length; i++) { const d = w.map((x, j) => [x, ay[i + j]]).filter(p => p[0] !== p[1]); if (d.length < best[0]) best = [d.length, d]; if (!d.length) ok = true; }
      if (!ok) say(`${k}: ${m[2]} ${m[3]}: ${(best[1] || []).map(p => p.join(' / ')).join(' ; ') || 'not found'}`);
    }
  }
}
console.log(`${Object.keys(D).length} lessons, ${verses} verses, ${bad} problems`);
