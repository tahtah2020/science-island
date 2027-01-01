#!/usr/bin/env node
/* Static lesson pages for search engines (SEO + GEO).
   Reads chapters.js and each ready chapter's Arabic questions file, writes:
     lessons/<subject>-<grade>-<chapter>-l<N>.html   one page per lesson (title, key ideas, sample Q&A, FAQPage schema)
     lessons/<subject>-<grade>.html                  hub per grade and subject
     lessons/index.html                              hub of everything
     sitemap.xml, llms.txt
   Run from the repo root:  node tools/make_seo_pages.js
   Safe to re-run: the lessons/ folder is rebuilt from scratch. Only chapters marked ready: true are used.
   The pages hold our own practice questions and the concept names, never the textbook's text. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://motafawek.com';
const TODAY = new Date().toISOString().slice(0, 10);
const MAX_Q = 8;

function load(file) {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), ctx, { filename: file });
  return ctx.window;
}

const W = load('chapters.js');
const SUBJECTS = W.SUBJECTS || [];
const CHAPTERS = W.CHAPTERS || [];
const GRADES = { g1: 'الصف الأول الابتدائي', g2: 'الصف الثاني الابتدائي', g3: 'الصف الثالث الابتدائي', g4: 'الصف الرابع الابتدائي', g5: 'الصف الخامس الابتدائي', g6: 'الصف السادس الابتدائي', p1: 'الصف الأول الإعدادي', p2: 'الصف الثاني الإعدادي', p3: 'الصف الثالث الإعدادي' };
const GRADE_ORDER = ['g3', 'g4', 'g5', 'g6', 'p1', 'p2', 'p3'];
const UNIT_GRADES = { p1: true, p2: true, p3: true };
const subj = c => c.subject || 'science';
const grade = c => c.grade || 'g5';
/* people search "علوم الصف الخامس" (no «ال»), so titles use the subject the way a search is written */
const SUBJ_SEARCH = { science: 'علوم', math: 'رياضيات', studies: 'دراسات اجتماعية', arabic: 'لغة عربية', english: 'لغة إنجليزية' };
const subjAr = id => SUBJ_SEARCH[id] || ((SUBJECTS.find(s => s.id === id) || {}).titleAr) || id;
const isUnits = c => !!UNIT_GRADES[grade(c)] || ['math', 'studies', 'english', 'arabic'].includes(subj(c));
const unitWord = c => (isUnits(c) ? 'الوحدة' : 'الفصل');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = o => JSON.stringify(o).replace(/</g, '\\u003c');
const hash = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h; };
function shuffled(arr, seed) {
  const a = arr.map((v, i) => [v, i]); let h = hash(seed);
  /* 18 Dec 2026: Math.imul + the high bits. The old plain product lost its low bits, so the right answer of 4 options always came last. */
  for (let i = a.length - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = (h >>> 16) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- choose the practice questions of one lesson ---------- */
const PICTURE = /الصورة|الشكل|الرسم|المخطط|الخريطة|الجدول/;
function plainOk(v) {
  if (!v || v.pic || v.fig || v.diagram || v.img || v.image) return false;
  if (PICTURE.test(v.q || '')) return false;
  if (typeof v.answer !== 'number' && v.type !== 'term') return false;
  if (v.type === 'mc') return Array.isArray(v.options) && v.options.length >= 2 && v.answer >= 0 && v.answer < v.options.length;
  if (v.type === 'fill') return Array.isArray(v.options) && /___/.test(v.q) && v.answer >= 0 && v.answer < v.options.length;
  if (v.type === 'tf') return v.answer === 0 || (v.answer === 1 && !!v.explain);
  if (v.type === 'term') return typeof v.answer === 'string' && v.answer.length > 0 && v.answer.length <= 40;
  return false;
}
const RANK = { mc: 0, fill: 1, term: 2, tf: 3 };
function pick(idea) {
  const c = (idea.variants || []).filter(plainOk);
  if (!c.length) return null;
  c.sort((a, b) => (a.style ? 1 : 0) - (b.style ? 1 : 0) || (a.mode === 'timed' ? 1 : 0) - (b.mode === 'timed' ? 1 : 0) || RANK[a.type] - RANK[b.type]);
  return c[0];
}
function qa(v, seed, en) {
  if (en) {   // English subject: English prompts and answers (the page shows them left to right)
    if (v.type === 'mc') return { q: v.q, options: shuffled(v.options, seed).map(([t]) => t), a: v.options[v.answer], why: v.explain || '' };
    if (v.type === 'fill') return { q: 'Complete: ' + v.q, a: v.options[v.answer], why: v.explain || '', filled: v.q.replace('___', v.options[v.answer]) };
    if (v.type === 'term') return { q: v.q + ' What is the word?', a: v.answer, why: v.explain || '' };
    return { q: 'True or false? ' + v.q, a: v.answer === 0 ? 'True' : 'False', why: v.explain || '' };
  }
  if (v.type === 'mc') {
    const opts = shuffled(v.options, seed).map(([t]) => t);
    return { q: v.q, options: opts, a: v.options[v.answer], why: v.explain || '' };
  }
  if (v.type === 'fill') return { q: 'أكمل: ' + v.q, a: v.options[v.answer], why: v.explain || '', filled: v.q.replace('___', v.options[v.answer]) };
  if (v.type === 'term') return { q: v.q + ' ما المصطلح العلمي؟', a: v.answer, why: v.explain || '' };
  return { q: 'صح أم خطأ؟ ' + v.q, a: v.answer === 0 ? 'صحيحة' : 'خاطئة', why: v.explain || '' };
}

/* ---------- page shell ---------- */
const CSS = `:root{--navy:#17364f;--ink:#33566e;--primary:#1f7aa3;--mint:#bfe8d6;--coral:#e2603f;--gold:#f2b134;--bg:#f3faf7;--card:#fff;--line:#d6e9e2;--head:"El Messiri","Cairo",Tahoma,sans-serif}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:linear-gradient(180deg,#e6f5ee 0,var(--bg) 260px);color:var(--ink);font:500 18px/1.95 Cairo,Tahoma,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
a{color:var(--primary);font-weight:700}
.wrap{max-width:780px;margin:0 auto;padding:18px}
header.top{background:var(--navy);color:#fff;box-shadow:0 2px 10px rgba(23,54,79,.25)}header.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-block:12px}
header.top a{color:#fff;text-decoration:none;font-weight:800;font-size:17px}header.top a:first-child{font-family:var(--head);font-size:22px;letter-spacing:.2px}
nav.crumbs{font-size:14px;margin:10px 0;color:#6b8798}nav.crumbs a{text-decoration:none;font-weight:600}
h1{font-family:var(--head);color:var(--navy);font-size:31px;font-weight:700;line-height:1.55;margin:.35em 0 .5em;padding-inline-start:14px;border-inline-start:6px solid var(--coral)}
h2{font-family:var(--head);color:var(--navy);font-size:24px;font-weight:700;line-height:1.5;margin:1.6em 0 .5em}
h2::after{content:"";display:block;width:54px;height:4px;border-radius:4px;background:var(--gold);margin-top:6px}
.lead{background:var(--card);border-radius:18px;padding:16px 20px;border:1px solid var(--line);box-shadow:0 4px 16px rgba(31,122,163,.08);font-size:18.5px;font-weight:600}
.cta{display:inline-block;background:linear-gradient(180deg,#ec7352,#d9542f);color:#fff!important;text-decoration:none;font-weight:800;font-size:18px;padding:13px 28px;border-radius:999px;margin:14px 0;box-shadow:0 5px 0 #b3401f,0 8px 16px rgba(226,96,63,.3)}
.links .pl{display:inline-block;margin-inline-start:8px;padding:2px 10px;border-radius:999px;background:#e2603f;color:#fff!important;font-size:14px;font-weight:800;text-decoration:none;white-space:nowrap}
.mq{background:#fff;border:2px solid var(--mint);border-radius:18px;padding:6px 16px 14px;margin:18px 0;box-shadow:0 3px 12px rgba(23,54,79,.06)}.mq h2{margin-top:.4em}.mq-sub{margin:-4px 0 6px;font-size:14.5px;color:#4b6a7f;font-weight:600}
.mqi{border-top:1px dashed var(--line);padding:8px 0}.mqi:first-of-type{border-top:0}.mqq{margin:4px 0 8px;font-weight:800;color:var(--navy)}
.mqo{display:flex;flex-wrap:wrap;gap:8px}.mqo button{font:700 16.5px/1.6 Cairo,Tahoma,sans-serif;color:var(--navy);background:#f3faf7;border:2px solid #cfe5dc;border-radius:14px;padding:8px 16px;cursor:pointer;min-height:46px}
.mqo button:hover{border-color:var(--primary)}.mqo button.ok{background:#d9f3e6;border-color:#2e9e6b}.mqo button.no{background:#fde3dc;border-color:var(--coral)}.mqo button:disabled{cursor:default;opacity:1}
.mqh{font-size:15px;margin-top:6px;color:#4b6a7f}.mqh summary{cursor:pointer;font-weight:700;color:var(--primary)}.mqf{margin:6px 0 0;font-weight:700}.mqf.ok{color:#2e9e6b}.mqf.no{color:#b3401f}
.mqr{text-align:center;border-top:2px solid var(--mint);margin-top:8px;padding-top:8px}.mqs{font-size:19px;font-weight:800;color:var(--navy);margin:4px 0}
p.next{margin:18px 0}p.next a{display:block;text-align:center;background:#e8f5fc;border:2px solid #b9dff2;border-radius:16px;padding:10px 14px;text-decoration:none}
.cta-note{margin:-6px 0 10px;font-size:14px;color:#3a5c75;font-weight:600}
.cta:active{transform:translateY(2px);box-shadow:0 3px 0 #b3401f}
.q{background:var(--card);border-radius:18px;padding:14px 20px 16px;margin:16px 0;border:1px solid var(--line);box-shadow:0 3px 12px rgba(23,54,79,.06)}
.q h3{margin:0 0 8px;font-size:19.5px;font-weight:800;line-height:1.8;color:var(--navy)}
.q ol{margin:.4em 0;padding-inline-start:1.6em;font-weight:600}.q li{margin:.15em 0}
.ans{background:#e4f6ec;border-inline-start:5px solid #2e9d6b;border-radius:10px;padding:8px 14px;margin:10px 0 4px;font-weight:800;color:#17624a}
.why{font-size:16px;margin:6px 0 0;color:#4b6a7f}
ul.links{padding-inline-start:1.3em}ul.links li{margin:.35em 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;padding:0;list-style:none}
.grid a{display:block;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 16px;text-decoration:none;font-weight:800;color:var(--navy);box-shadow:0 2px 8px rgba(23,54,79,.05);transition:transform .15s,box-shadow .15s}
.grid a:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(31,122,163,.16)}
footer{font-size:14.5px;margin:34px 0 14px;color:#5d7a8d;border-top:1px solid var(--line);padding-top:14px}
.tg{display:flex;align-items:center;gap:12px;background:#e8f5fc;border:1px solid #b9dff2;border-inline-start:6px solid #229ed9;border-radius:16px;padding:12px 16px;margin:18px 0;text-decoration:none;color:var(--navy)!important}
.tg .ic{flex:none;width:44px;height:44px;border-radius:50%;background:#229ed9;color:#fff;display:grid;place-items:center}
.tg .t{flex:1 1 0;min-width:0}.tg b{display:block;font-size:17.5px;line-height:1.6}.tg small{display:block;font-size:14.5px;font-weight:600;color:#4b6a7f;line-height:1.6}
.tg .go{flex:none;margin-inline-start:auto;background:#229ed9;color:#fff;border-radius:999px;padding:7px 16px;font-weight:800;font-size:15px;box-shadow:0 3px 0 #1b7fb0}
@media(max-width:520px){.tg{flex-wrap:wrap}.tg .t{flex-basis:calc(100% - 60px)}.tg .go{margin-inline-start:56px}}
.fbl{text-align:center;margin:10px 0}.fbl a{display:inline-flex;align-items:center;gap:8px;color:#1f3d57;background:#f3f7ff;border:2px solid #c9dcfb;border-radius:999px;padding:7px 16px;font-weight:800;text-decoration:none}.fbl a:hover{border-color:#1877f2}
@media(max-width:520px){body{font-size:17px}h1{font-size:26px}h2{font-size:21px}.q h3{font-size:18px}}`;


/* Telegram channel box (owner, 2 Dec 2026): a parent-facing invitation on every lesson page; data-tg = place for telegram_click in GA */
const TG_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M21.9 4.3 18.7 19.6c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.5-.6-.2L6.2 13.3l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z"/></svg>';
const tgBox = place => `<a class="tg" href="https://t.me/motafawek" target="_blank" rel="noopener" data-tg="${place}"><span class="ic">${TG_ICON}</span><span class="t"><b>اشترك في قناة متفوّق على تليجرام</b><small>لولي الأمر: أسئلة مراجعة جديدة وتنبيه بكل وحدة ولعبة جديدة قبل الامتحانات</small></span><span class="go">اشترك</span></a>`;
/* insert the box after the 3rd question (or at the end when fewer) */
const withTg = (html, place) => { const parts = html.split('\n</section>'); if (parts.length > 4) { parts[2] += '\n</section>\n' + tgBox(place) + '\n<!--x-->'; return parts.join('\n</section>').replace('\n</section>\n<!--x-->', ''); } return html + '\n' + tgBox(place); };
/* 23 Dec 2026, trial on the Prep 2 Science pages only: the same consent line as common.js. Without it Analytics starts a new session with
   no source («Unassigned») when a visitor goes from a lesson page to play.html. Compare after a week, then all pages or none (ask the owner). */
const CONSENT_PILOT = "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});";
function shell({ title, desc, url, body, schema }) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#23799f">
<meta property="og:type" content="article">
<meta property="og:site_name" content="متفوّق · Motafawek">
<meta property="og:locale" content="ar_EG">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/assets/banner.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${jsonLd({ '@context': 'https://schema.org', '@graph': schema })}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=El+Messiri:wght@600;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
<header class="top"><div class="wrap"><a href="/">متفوّق · Motafawek</a><a href="/lessons/">كل الدروس</a></div></header>
<main class="wrap">
${body}
${tgBox('lesson_footer')}
<p class="fbl"><a href="https://www.facebook.com/profile.php?id=61597109675268" target="_blank" rel="noopener" data-fb="lesson_footer"><svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><clipPath id="fbClip"><circle cx="24" cy="24" r="24"/></clipPath><circle cx="24" cy="24" r="24" fill="#1877f2"/><path clip-path="url(#fbClip)" fill="#fff" d="M26.9 48V29.2h5.6l.9-6.6h-6.5v-4.2c0-1.9.6-3.2 3.3-3.2h3.4V9.3c-.6-.1-2.6-.3-5-.3-5 0-8.3 3-8.3 8.6v5H14.7v6.6h5.6V48z"/></svg><span>تابع صفحة متفوّق على فيسبوك</span></a></p>
<footer>متفوّق موقع للتعلم باللعب لطلاب المنهج المصري. هذه أسئلة تدريبية من إعدادنا مرتبطة بدروس الكتاب المدرسي، وليست نصوص الكتاب.</footer>
</main>
<script>
(function(){try{if(location.protocol!=='https:'||/^(localhost|127\\.)/.test(location.hostname))return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};${/science-p2/.test(url) ? CONSENT_PILOT : ''}gtag('js',new Date());
gtag('config','G-XP595P45PX',{allow_google_signals:false,allow_ad_personalization_signals:false});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-tg]');if(a)gtag('event','telegram_click',{from:a.dataset.tg,page:location.pathname})},true);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="/play.html"]');if(a)gtag('event','play_click',{pos:a.dataset.pos||'other',page:location.pathname})},true);
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-XP595P45PX';document.head.appendChild(s)}catch(e){}})();
</script>
<script>
(function(){var box=document.querySelector('.mq');if(!box)return;var en=box.lang==='en',done=0,right=0,n=+box.dataset.n;
function ga(e,p){try{if(window.gtag){p.page=location.pathname;gtag('event',e,p)}}catch(x){}}
box.addEventListener('click',function(e){var b=e.target.closest('.mqo button');if(!b)return;var it=b.closest('.mqi');if(it.dataset.done)return;it.dataset.done=1;
var ok=!!b.dataset.ok,i=[].indexOf.call(box.querySelectorAll('.mqi'),it)+1,f=it.querySelector('.mqf'),good=it.querySelector('[data-ok]');
[].forEach.call(it.querySelectorAll('button'),function(x){x.disabled=true});b.classList.add(ok?'ok':'no');good.classList.add('ok');
f.hidden=false;f.className='mqf '+(ok?'ok':'no');f.textContent=ok?(en?'✔️ Correct!':'✔️ إجابة صحيحة!'):(en?'The right answer: ':'الإجابة الصحيحة: ')+(ok?'':good.textContent);
done++;if(ok)right++;ga('mini_quiz_answer',{n:i,correct:ok?1:0});
if(done===n){var r=box.querySelector('.mqr');r.hidden=false;box.querySelector('.mqs').textContent=(en?'You got '+right+' of '+n+' right'+(right===n?' 🌟':''):'جاوبت '+right+' من '+n+' صح'+(right===n?' 🌟 برافو!':' 💪 كمّل وهتتحسن'));ga('mini_quiz_done',{score:right});}
});})();
</script>
</body>
</html>
`;
}

const ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: 'متفوّق · Motafawek', url: SITE + '/', logo: SITE + '/assets/parrot_wave.png', sameAs: ['https://t.me/motafawek', 'https://www.facebook.com/profile.php?id=61597109675268'] };
const EDU = { educationalUse: 'practice', learningResourceType: 'أسئلة تدريبية بالإجابات', audience: { '@type': 'EducationalAudience', educationalRole: 'student' }, isAccessibleForFree: true, publisher: { '@id': SITE + '/#org' }, educationalAlignment: { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: 'المنهج المصري - الترم الأول 2026/2027' } };
const crumbs = list => '<nav class="crumbs" aria-label="مسار التصفح">' + list.map(([n, u]) => (u ? `<a href="${u}">${esc(n)}</a>` : esc(n))).join(' › ') + '</nav>';
const breadcrumbSchema = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + (u || '') })).filter(x => x.item !== SITE) });

/* ---------- build ---------- */
const out = path.join(ROOT, 'lessons');
/* November pages are live in Google: keep the published files when their tests are switched off (off: true), instead of deleting them */
const KEEP = (fs.existsSync(out) ? fs.readdirSync(out) : []).filter(f => /^november(-g\d)?\.html$|-review-\w*nov\.html$/.test(f)).map(f => [f, fs.readFileSync(path.join(out, f))]);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const [f, buf] of KEEP) fs.writeFileSync(path.join(out, f), buf);

const FULL = [];             // every page's Q&A, written to llms-full.txt

/* ---------- questions students actually type (Search Console, 13 Nov 2026) ----------
   slug -> { title, faq: [[question as searched, answer from the book's own text]] }.
   The searched question goes first in the title and at the top of the page; answers are the book's words only. */
const SEARCHED = {
  'science-g4-g4c4-l2': {
    title: 'ماذا يحدث عند تجميع ضوء الشمس بعدسة مكبرة؟ أسئلة درس تجميع الضوء علوم الصف الرابع الابتدائي | متفوّق',
    faq: [
      ['ماذا يحدث عند تجميع ضوء الشمس بعدسة مكبرة في نقطة صغيرة على ورقة سوداء؟', 'تصبح نقطة الضوء أكثر سطوعًا وأكثر حرارة، وبعد فترة يخرج دخان من المكان الذي يسقط عليه الضوء، وقد تبدأ الورقة في الاحتراق.'],
      ['ماذا يحدث لشدة الإضاءة والحرارة عند تجميع ضوء الشمس بعدسة مكبرة؟', 'تزداد شدة الإضاءة (السطوع) وتزداد الحرارة؛ وكلما صغرت نقطة الضوء المجمَّعة ارتفعت درجة الحرارة أكثر.'],
      ['ماذا يحدث إذا صغرت نقطة ضوء الشمس المجمعة بالعدسة المكبرة؟', 'كلما صغرت النقطة أصبحت أكثر سطوعًا وأكثر حرارة.'],
      ['ما المقصود بتجميع الضوء؟', 'باستخدام العدسة المكبرة يمكن تجميع ضوء الشمس القادم من مساحة واسعة في نقطة واحدة.'],
      ['كلما صغرت نقطة الضوء المجمَّعة أصبحت ...', 'أكثر سطوعًا وأكثر حرارة.'],
      ['عندما نجمع ضوء الشمس في نقطة واحدة يصبح ذلك المكان ...', 'أكثر سطوعًا (شدة إضاءة أكبر) وأكثر حرارة.'],
      ['علل: يمكن حرق ورقة بضوء الشمس باستخدام عدسة مكبرة.', 'لأن العدسة المكبرة تجمع ضوء الشمس القادم من مساحة واسعة في نقطة واحدة صغيرة، فتصبح النقطة شديدة السطوع والحرارة، وبعد فترة يخرج دخان وقد تبدأ الورقة في الاحتراق.'],
      ['علل: يجب ألا ننظر مباشرة إلى الشمس باستخدام العدسة المكبرة.', 'لأن ذلك سيؤذي العين.'],
      ['اذكر شيئين يجب عدم القيام بهما عند أداء تجربة تجميع الضوء.', 'لا تنظر مباشرة إلى الشمس باستخدام عدسة مكبرة لأن ذلك سيؤذي عينيك، ولا تركز ضوء الشمس على أجسام الناس أو ملابسهم أو الكائنات الحية فقد يسبب ذلك حروقًا أو حريقًا. ولا تنظر إلى نقطة الضوء المجمَّعة لفترة طويلة.']
    ]
  },
  'studies-g4-sg4u1-l1': {
    title: 'ما العلاقة بين الشمس والاتجاهات؟ أسئلة درس الأماكن والاتجاهات دراسات الصف الرابع الابتدائي | متفوّق',
    faq: [
      ['ما العلاقة بين الشمس والاتجاهات؟', 'تشرق الشمس كل صباح من الشرق؛ فعندما نقف مواجهين للشمس عند شروقها نكون متجهين نحو الشرق، ويكون الغرب خلفنا، والجنوب على يميننا، والشمال على يسارنا.'],
      ['كيف نحدد الاتجاهات الأصلية باستخدام الشمس؟', 'نقف مواجهين للشمس عند شروقها: أمامنا الشرق، وخلفنا الغرب، وعلى يميننا الجنوب، وعلى يسارنا الشمال.'],
      ['ما الاتجاه الذي يكون على يمينك إذا واجهت الشمس وقت شروقها؟', 'الجنوب. فعندما نقف مواجهين للشمس عند شروقها يكون الشرق أمامنا، والغرب خلفنا، والجنوب على يميننا، والشمال على يسارنا.'],
      ['ما الاتجاهات الأصلية؟', 'أربعة اتجاهات: الشمال والجنوب والشرق والغرب.'],
      ['ما الاتجاه الفرعي الذي يقع بين الشمال والشرق؟', 'الشمال الشرقي. يوجد بين كل اتجاهين أصليين اتجاه فرعي، والاتجاهات الفرعية هي: الشمال الشرقي والشمال الغربي والجنوب الشرقي والجنوب الغربي.'],
      ['ما العلاقة بين المخطط ووصف الأماكن؟', 'المخطط رسم مصغر لمكان ما كما نراه من الأعلى، وهو يساعدنا على معرفة تفاصيل المكان بطريقة أوضح من وصفه بالكلمات.']
    ]
  },
  'science-g5-ch1-l1': {
    title: 'ماذا تفعل العضلة بالعظم عندما تنقبض؟ أسئلة درس العظام والعضلات علوم الصف الخامس الابتدائي | متفوّق',
    faq: [
      ['ماذا تفعل العضلة بالعظم المرتبط بها عندما تنقبض؟', 'العضلة المنقبضة تشد (تسحب) العظمة فتتحرك.'],
      ['لماذا يستطيع جسم الإنسان أن يتحرك؟', 'لأن العضلات تنقبض وتنبسط، والعضلة المنقبضة تشد العظمة.'],
      ['ماذا يحدث عندما تنقبض العضلة؟', 'تصبح العضلة أقصر وأكثر سُمكًا وصلابة، وتشد العظمة المرتبطة بها.'],
      ['هل تدفع العضلة العظمة؟', 'لا. العضلة تستطيع أن تشد فقط ولا تدفع العظام أبدًا؛ لذلك تعمل العضلات بالتبادل: عند ثني الذراع تنقبض العضلة الأمامية وتنبسط الخلفية، وعند فرد الذراع تنقبض العضلة الخلفية وتنبسط الأمامية.']
    ]
  },
  'math-g6-mg6u1-l2': {
    title: 'تحليل العدد إلى عوامله الأولية للصف السادس الابتدائي: شجرة العوامل وأسئلة بالإجابات | متفوّق',
    faq: [
      ['كيف نحلل العدد 40 إلى عوامله الأولية؟', 'نستخدم شجرة العوامل: 40 = 4 × 10، و4 = 2 × 2، و10 = 2 × 5، إذن تحليل 40 إلى عوامله الأولية هو 2 × 2 × 2 × 5.'],
      ['ما تحليل العدد 12 إلى عوامله الأولية؟', '12 = 2 × 2 × 3.'],
      ['ما تحليل العدد 18 إلى عوامله الأولية؟', '18 = 2 × 3 × 3.'],
      ['ما العوامل الأولية المشتركة بين 12 و18؟', 'العاملان الأوليان المشتركان هما 2 و3.']
    ]
  },
  'studies-g5-sg5u1-l1': {
    title: 'ما هو موقع مصر الفلكي؟ أسئلة درس موقع مصر الفلكي دراسات الصف الخامس الابتدائي | متفوّق',
    faq: [
      ['ما المقصود بالموقع الفلكي؟', 'الموقع الفلكي هو الموقع بالنسبة لخطوط الطول ودوائر العرض.'],
      ['ما موقع مصر الفلكي؟', 'تقع مصر بين دائرتي عرض 22° و31°36′ شمال دائرة الاستواء، أي في نصف الكرة الشمالي، وبين خطي طول 25° و37° شرق خط جرينتش، أي في النصف الشرقي من الكرة الأرضية. ويمر مدار السرطان بجنوب مصر.']
    ]
  },
  'studies-g4-sg4u2-l3': {
    title: 'ما المقصود بالأماكن الخدمية؟ أسئلة درس الأماكن الخدمية في مدينتنا دراسات الصف الرابع الابتدائي | متفوّق',
    faq: [
      ['ما المقصود بالأماكن الخدمية؟', 'الأماكن الخدمية منشآت مخصصة لتقديم الخدمات المتنوعة للناس، مثل الخدمات التعليمية والصحية والأمنية والتجارية وغيرها، لتسهيل حياتهم اليومية وتلبية احتياجاتهم الأساسية.'],
      ['ما أنواع الخدمات التي تقدمها الأماكن الخدمية؟', 'المدرسة والمكتبة تقدمان خدمات تعليمية، والمستشفى يقدم خدمات صحية، وقسم الشرطة ومركز الحماية المدنية يقدمان خدمات أمنية، والسوق يقدم خدمات تجارية.'],
      ['يوفر لنا مركز الحماية المدنية الخدمات ...', 'الأمنية. فهو يخمد الحرائق بمختلف أنواعها، وينقذ الأشخاص المحاصرين في حوادث الطرق وانهيارات المباني، ويقدم الدعم للمتضررين من الكوارث الطبيعية مثل الزلازل.'],
      ['ما الخدمات التي تقدمها الشرطة؟', 'تقدم الشرطة خدمات أمنية، منها حفظ الأمن والنظام وضبط المخالفين والخارجين عن القانون، بالإضافة إلى تنظيم المرور والنجدة وإصدار الوثائق الرسمية.']
    ]
  },
  'science-g4-g4c4-l4': {
    title: 'ماذا يحدث للظل عندما تتحرك الشمس من الشرق إلى الغرب؟ أسئلة درس الظلال والشمس علوم الصف الرابع الابتدائي | متفوّق',
    faq: [
      ['ماذا يحدث لاتجاه الظل عندما تتحرك الشمس من الشرق إلى الغرب؟', 'يتغير اتجاه الظل؛ لأن الظل يتكوّن دائمًا في الجهة المقابلة للشمس، فيتحرك هو أيضًا. تبدو الشمس كأنها تشرق من الشرق، وتمر عبر الجنوب، ثم تغرب في الغرب.'],
      ['عندما تتحرك الشمس يتكوّن الظل في ...', 'الجهة المقابلة للشمس؛ لذلك يتغير موضع الظل أيضًا.'],
      ['في الصباح الباكر تكون الشمس في الشرق. إلى أين يتجه ظل العصا؟', 'إلى الغرب، أي في الجهة المقابلة للشمس.'],
      ['متى يكون الظل قصيرًا ومتى يكون طويلًا؟', 'عندما تكون الشمس مرتفعة في السماء (وقت الظهيرة تقريبًا) يكون الظل قصيرًا، وعندما تكون منخفضة (في الصباح أو المساء) يكون الظل طويلًا.'],
      ['ما الساعة الشمسية؟', 'أداة تُستخدم لمعرفة الوقت بالاعتماد على أن الظلال تتحرك بطريقة منتظمة وثابتة.']
    ]
  },
  'studies-g5-sg5u2-l4': {
    title: 'بم تفسر اهتمام الرومان بزراعة القمح في مصر؟ أسئلة درس مصر في عصري البطالمة والرومان دراسات الصف الخامس الابتدائي | متفوّق',
    faq: [
      ['بم تفسر اهتمام الرومان بزراعة القمح في مصر؟', 'لأن مصر كانت مصدرًا للغذاء والثروة للإمبراطورية الرومانية؛ فاستغل الرومان موارد مصر الاقتصادية وخاصة القمح لتزويد روما به.'],
      ['دلل تاريخيًا على اهتمام البطالمة في مصر بالصناعة.', 'اهتم البطالمة بصناعة الزيوت والمنسوجات والزجاج.'],
      ['دلل: ازدهرت الزراعة في عصر البطالمة.', 'إدخال البطالمة للسواقي واهتمامهم بحفر الترع.'],
      ['ما الصناعات التي اهتم بها الرومان في مصر؟', 'صناعة ورق البردي والزيوت.'],
      ['لماذا أنشأ البطالمة منارة الإسكندرية؟', 'لإرشاد السفن ليلًا، فترتب على ذلك ازدهار التجارة.']
    ]
  },
  'science-g6-g6c3-l2': {
    title: 'ما وظيفة اللعاب في الفم؟ أسئلة درس وظيفة اللعاب علوم الصف السادس الابتدائي | متفوّق',
    faq: [
      ['ما وظيفة اللعاب في الفم؟', 'يكسِّر اللعاب النشا الموجود في بعض أنواع الطعام (كالأرز أو الخبز)، ويحوِّله إلى مادة أخرى يسهل على الجسم هضمها.']
    ]
  }
};
/* ---------- «جرّب ٣ أسئلة سريعة»: 3 tap questions inside the page (7 Dec 2026) ----------
   GA4 (28 days to 6 Dec): most search visitors land on lesson and subject pages, read and leave.
   The child answers 3 easy questions in the page, sees the score, then gets «كمّل مع ريشو» (play.html).
   Events: mini_quiz_answer (n, correct), mini_quiz_done (score); clicks on play links: play_click (pos). */
const MQ_TYPES = { mc: 1, fill: 1, tf: 1 };
function miniItems(ideas, en, seed) {
  const out = [];
  for (const idea of ideas) {
    if (out.length >= 3) break;
    if (idea.bonus) continue;
    const vs = (idea.variants || []).filter(v => MQ_TYPES[v.type] && v.mode !== 'boss' && plainOk(v));
    if (!vs.length) continue;
    vs.sort((a, b) => (a.level === 'easy' ? 0 : 1) - (b.level === 'easy' ? 0 : 1) || (a.style ? 1 : 0) - (b.style ? 1 : 0));
    const v = vs[0];
    let q = v.q, opts, ok;
    if (v.type === 'tf') { q = (en ? 'True or false? ' : 'صح أم خطأ؟ ') + v.q; opts = en ? ['True', 'False'] : ['صح', 'خطأ']; ok = v.answer === 0 ? 0 : 1; }
    else {
      const sh = shuffled(v.options, seed + idea.id);
      opts = sh.map(([t]) => t); ok = sh.findIndex(([, i]) => i === v.answer);
      if (v.type === 'fill') q = (en ? 'Complete: ' : 'أكمل: ') + v.q.replace('___', '……');
    }
    out.push({ q, opts, ok, hint: v.hint || '', lesson: idea.lesson, v });
  }
  /* a lesson with fewer than 3 usable ideas: take a second phrasing of the same ideas */
  for (const idea of ideas) {
    if (out.length >= 3) break;
    if (idea.bonus) continue;
    for (const v of (idea.variants || []).filter(v => MQ_TYPES[v.type] && v.mode !== 'boss' && plainOk(v))) {
      if (out.length >= 3 || out.some(x => x.v === v || x.v.q === v.q)) continue;
      out.push(...miniItems([{ ...idea, variants: [v] }], en, seed + out.length));
      break;
    }
  }
  return out.slice(0, 3);
}
function miniQuiz(list, play, en, heading) {
  if (list.length < 3) return '';
  const T = (e, a) => (en ? e : a);
  return `<section class="mq"${en ? ' dir="ltr" lang="en"' : ''} data-n="${list.length}">
<h2>${heading}</h2>
<p class="mq-sub">${T('Tap your answer. No sign-up.', 'اضغط على الإجابة، من غير تسجيل.')}</p>
${list.map((it, i) => `<div class="mqi">
<p class="mqq">${i + 1}. ${esc(it.q)}</p>
<div class="mqo">${it.opts.map((o, j) => `<button type="button"${j === it.ok ? ' data-ok="1"' : ''}>${esc(o)}</button>`).join('')}</div>
${it.hint ? `<details class="mqh"><summary>💡 ${T('Need a hint?', 'محتاج تلميح؟')}</summary>${esc(it.hint)}</details>` : ''}
<p class="mqf" hidden></p>
</div>`).join('\n')}
<div class="mqr" hidden><p class="mqs"></p><a class="cta" data-pos="mini" href="${play}">🎮 ${T('Keep going with Reesho', 'كمّل باقي الأسئلة مع ريشو')}</a></div>
</section>`;
}
Object.assign(SEARCHED, require('./seo_searched_p3.js'), require('./seo_searched_p3b.js'), require('./seo_searched_p1b.js'));
/* English questions (no Arabic letters) are shown left to right with an English answer label */
const isLatin = t => !/[\u0600-\u06FF]/.test(t);
const searchedHtml = (f, head) => `<h2>${head || 'أسئلة يبحث عنها الطلاب عن هذا الدرس'}</h2>\n` + f.map(([q, a]) => `<section class="q"${isLatin(q) ? ' dir="ltr" lang="en"' : ''}>\n<h3>${esc(q)}</h3>\n<div class="ans">${isLatin(q) ? 'Answer' : 'الإجابة'}: ${esc(a)}</div>\n</section>`).join('\n');

const pages = [];            // { url, priority }
const hubs = {};             // 'subject-grade' -> { subject, grade, units: [...] }
let skipped = [];
const ideasByCh = {};        // chapter id -> its Arabic ideas (used by unit and monthly-test pages)

for (const c of CHAPTERS) {
  /* English has one English questions file for both tracks (no questionsAr): its pages show the questions left to right (4 Dec 2026) */
  const qFile = c.questionsAr || (subj(c) === 'english' ? c.questions : null);
  if (!c.ready || !qFile) continue;
  let IDEAS;
  try { IDEAS = load(qFile).IDEAS || []; } catch (e) { skipped.push(c.id + ' (' + e.message + ')'); continue; }
  ideasByCh[c.id] = IDEAS;
  if (c.examOnly || c.review) continue;   // a monthly test's own question bank (Islamic G5): used by the test page only, no unit or lesson pages
  const lessons = c.lessonsAr || [];
  const g = grade(c), s = subj(c);
  const key = s + '-' + g;
  const hub = hubs[key] || (hubs[key] = { s, g, units: [] });
  const unit = { c, lessons: [] };
  hub.units.push(unit);

  lessons.forEach((lessonName, li) => {
    const n = li + 1;
    const ideas = IDEAS.filter(i => !i.bonus && i.lesson === n);
    const items = [];
    for (const idea of ideas) {
      const v = pick(idea); if (!v) continue;
      items.push(qa(v, c.id + idea.id, s === 'english'));
      if (items.length >= MAX_Q) break;
    }
    /* a lesson made mostly of picture or tap questions: take more plain phrasings from its ideas */
    for (const idea of ideas) {
      if (items.length >= 3) break;
      for (const v of (idea.variants || []).filter(plainOk)) {
        if (items.length >= 3) break;
        const it = qa(v, c.id + idea.id + items.length, s === 'english');
        if (!items.some(x => x.q === it.q)) items.push(it);
      }
    }
    if (items.length < 3) { skipped.push(`${c.id} lesson ${n}: only ${items.length} usable questions`); return; }
    const concepts = ideas.map(i => i.concept).filter(Boolean);
    const slug = `${s}-${g}-${c.id}-l${n}`;
    const url = `/lessons/${slug}.html`;
    unit.lessons.push({ n, name: lessonName, url });

    const gradeAr = GRADES[g], subAr = subjAr(s), uw = unitWord(c);
    const S = SEARCHED[slug];
    const title = S ? S.title : `أسئلة على درس ${lessonName} ${subAr} ${gradeAr} ترم أول 2027 بالإجابات | متفوّق`;
    /* lead the description with a real question + its answer: people search the question text, and the snippet can answer it */
    const quick = items[0] ? (items[0].filled || (items[0].q + ' الإجابة: ' + items[0].a)).replace(/\s+/g, ' ').replace(/[.。\s]+$/, '').trim() : '';
    const quickShort = quick.length > 110 ? '' : quick;
    /* searched pages: start of the answer only, then why to open the page (a full answer in the snippet left people with no reason to click; Search Console 7 Dec 2026) */
    const cut = t => (t.length > 70 ? t.slice(0, t.lastIndexOf(' ', 70)) + '…' : t);
    const lead1 = S ? (S.faq[0][0] + ' ' + cut(S.faq[0][1]) + ' الإجابة كاملة في الصفحة، مع أسئلة أخرى بالإجابات و٣ أسئلة تفاعلية مع ريشو.') : '';
    const desc = S ? `${lead1} درس ${lessonName}، ${subAr} ${gradeAr}.` : `${quickShort ? quickShort + '. ' : ''}أسئلة تدريبية بالإجابات على درس ${lessonName} من ${uw} ${c.titleAr} في ${subAr} ${gradeAr} (المنهج المصري، الترم الأول)، ثم العب واختبر نفسك مع ريشو.`;
    const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], [`${subAr} ${gradeAr}`, `/lessons/${key}.html`], [lessonName, null]];

    const qHtml = items.map((it, i) => `<section class="q"${s === 'english' ? ' dir="ltr" lang="en"' : ''}>
<h3>${i + 1}. ${esc(it.q)}</h3>
${it.options ? '<ol>' + it.options.map(o => `<li>${esc(o)}</li>`).join('') + '</ol>' : ''}
<div class="ans">${s === 'english' ? 'Answer' : 'الإجابة'}: ${esc(it.a)}</div>
${it.why ? `<p class="why">${esc(it.why)}</p>` : ''}
</section>`).join('\n');

    const sib = unit.lessons; // filled progressively; final nav added after the loop
    const body = `${crumbs(bc)}
<h1>أسئلة على درس ${esc(lessonName)} ${esc(subAr)} ${esc(gradeAr)} – ترم أول</h1>
<p class="lead">هذه الصفحة للطالب وولي الأمر: أسئلة تدريبية بإجاباتها على درس <strong>${esc(lessonName)}</strong> من ${uw} «${esc(c.titleAr)}» في ${esc(subAr)} ${esc(gradeAr)}، للمنهج المصري. جرّب أن تجيب أولًا ثم اقرأ الإجابة.</p>
<a class="cta" data-pos="top" href="/play.html?ch=${c.id}&amp;l=${n}">🎮 العب أسئلة الدرس ده دلوقتي</a>
<p class="cta-note">بدون تسجيل: تبدأ الأسئلة فورًا، وتكتب اسمك في الآخر لو حابب تحفظ نقاطك.</p>
${S ? searchedHtml(S.faq, S.head) : ''}
${!S && items.length ? `<p class="lead"><strong>الخلاصة:</strong> ${esc(items[0].filled || (items[0].q + ' الإجابة: ' + items[0].a))}.</p>` : ''}
${miniQuiz(miniItems(ideas, s === 'english', slug), `/play.html?ch=${c.id}&amp;l=${n}&amp;from=mini`, s === 'english', s === 'english' ? '🎯 Try 3 quick questions' : '🎯 جرّب ٣ أسئلة سريعة على الدرس')}
${concepts.length ? `<h2>أهم ما يغطيه الدرس</h2>\n<ul class="links">${concepts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
<h2>أسئلة تدريبية بالإجابات</h2>
${withTg(qHtml, 'lesson')}
<a class="cta" data-pos="bottom" href="/play.html?ch=${c.id}&amp;l=${n}">🎮 اختبر نفسك في الدرس ده كلعبة</a>
<!--LESSON_NAV-->`;

    const schema = [
      { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } }, ORG,
      breadcrumbSchema(bc),
      { '@type': 'WebPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' }, dateModified: TODAY, about: `${lessonName} - ${subAr} - ${gradeAr}`, ...EDU, educationalLevel: gradeAr, teaches: concepts },
      { '@type': 'FAQPage', mainEntity: (S ? S.faq.map(([q, a]) => ({ q, a })) : []).concat(items).map(it => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a + (it.why ? ' — ' + it.why : '') } })) }
    ];
    fs.writeFileSync(path.join(out, slug + '.html'), shell({ title, desc, url, body, schema }));
    pages.push({ url, priority: '0.7' });
    FULL.push({ title, url, items });
  });
}

/* ---------- unit tests and monthly reviews: pages that match how people search ("اختبار على الفصل الأول", "مراجعة شهر أكتوبر") ---------- */
const MAX_BIG = 15;
const ORD_M = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
const ORD_F = ['', 'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة'];

function gatherItems(parts, max) {
  const per = [];
  for (const p of parts) {
    const ideas = ideasByCh[p.ch], ch = CHAPTERS.find(x => x.id === p.ch);
    if (!ideas || !ch) continue;
    const only = p.lessons ? new Set(p.lessons) : null;
    for (let n = 1; n <= (ch.lessonsAr || []).length; n++) {
      if (only && !only.has(n)) continue;
      const list = [];
      for (const idea of ideas.filter(i => !i.bonus && i.lesson === n)) { const v = pick(idea); if (v) list.push(qa(v, p.ch + idea.id)); }
      if (list.length) per.push(list);
    }
  }
  const out = [];
  for (let r = 0; out.length < max; r++) {
    let any = false;
    for (const l of per) { if (r < l.length) { out.push(l[r]); any = true; if (out.length >= max) break; } }
    if (!any) break;
  }
  return out;
}
const renderQs = items => items.map((it, i) => `<section class="q">
<h3>${i + 1}. ${esc(it.q)}</h3>
${it.options ? '<ol>' + it.options.map(o => `<li>${esc(o)}</li>`).join('') + '</ol>' : ''}
<div class="ans">الإجابة: ${esc(it.a)}</div>
${it.why ? `<p class="why">${esc(it.why)}</p>` : ''}
</section>`).join('\n');
function writeBigPage({ slug, title, desc, h1, lead, bc, items, extra, about, priority, faq, play }) {
  const url = `/lessons/${slug}.html`;
  const body = `${crumbs(bc)}
<h1>${esc(h1)}</h1>
<p class="lead">${lead}</p>
${play ? `<a class="cta" href="${play}">🎮 العب أسئلة ${play.includes('&amp;l=') ? 'الدرس' : 'الوحدة'} دلوقتي</a>
<p class="cta-note">بدون تسجيل: تبدأ الأسئلة فورًا، وتكتب اسمك في الآخر لو حابب تحفظ نقاطك.</p>` : `<a class="cta" href="/index.html">العب واختبر نفسك مع ريشو</a>`}
<h2>أسئلة تدريبية بالإجابات</h2>
${withTg(renderQs(items), 'lesson_review')}
${play ? `<a class="cta" href="${play}">🎮 اختبر نفسك كلعبة</a>` : `<a class="cta" href="/index.html">أكمل التدريب باللعب: أسئلة يومية ومراجعة وامتحان شهري</a>`}
${extra || ''}`;
  const schema = [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } }, ORG,
    breadcrumbSchema(bc),
    { '@type': 'WebPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' }, dateModified: TODAY, about, ...EDU },
    { '@type': 'FAQPage', mainEntity: (faq || []).concat(items).map(it => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a + (it.why ? ' — ' + it.why : '') } })) }
  ];
  fs.writeFileSync(path.join(out, slug + '.html'), shell({ title, desc, url, body, schema }));
  pages.push({ url, priority: priority || '0.8' });
  FULL.push({ title, url, items });
  return url;
}

/* one test page per unit */
for (const hub of Object.values(hubs)) {
  const gradeAr = GRADES[hub.g], subAr = subjAr(hub.s), key = hub.s + '-' + hub.g;
  hub.exams = [];
  for (const unit of hub.units) {
    const c = unit.c;
    const items = gatherItems([{ ch: c.id }], MAX_BIG);
    if (items.length < 8 || !unit.lessons.length) continue;
    const uw = unitWord(c), ord = (uw === 'الوحدة' ? ORD_F : ORD_M)[c.n] || String(c.n);
    const name = `اختبار على ${uw} ${ord} ${subAr} ${gradeAr}`;
    const title = `${name} ترم أول 2027 بالإجابات | متفوّق`;
    const desc = `${name} (المنهج المصري، الترم الأول) بأسئلة وإجابات على كل دروس ${uw} «${c.titleAr}»، مع ألعاب للمراجعة.`;
    const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], [`${subAr} ${gradeAr}`, `/lessons/${key}.html`], [`${uw} ${ord}`, null]];
    const url = writeBigPage({
      slug: `${key}-${c.id}`, title, desc, h1: `${name} – ترم أول`, bc, items, play: `/play.html?ch=${c.id}&amp;from=unit`,
      lead: `اختبار تدريبي بالإجابات على ${uw} ${ord} «${esc(c.titleAr)}» في ${esc(subAr)} ${esc(gradeAr)}، يغطي دروس ${uw === 'الوحدة' ? 'الوحدة' : 'الفصل'} كلها. جرّب أن تجيب أولًا ثم اقرأ الإجابة.`,
      extra: `<h2>دروس ${uw} «${esc(c.titleAr)}»</h2>\n<ul class="links">${unit.lessons.map(x => `<li><a href="${x.url}">${esc(x.name)}</a> <a class="pl" href="/play.html?ch=${c.id}&amp;l=${x.n}&amp;from=unit">🎮 العب</a></li>`).join('')}</ul>`,
      about: `${c.titleAr} - ${subAr} - ${gradeAr}`
    });
    unit.page = { url, name: `${name} – ترم أول` };
  }
}

/* one monthly-review page per monthly test */
/* SEO-only November reviews for grades with no November test in the app yet (scope = the chapters after the October test, in book order) */
const SEO_ONLY_EXAMS = [
  { id: 'g6nov', subject: 'science', grade: 'g6', titleAr: 'امتحان شهر نوفمبر', parts: [{ ch: 'g6c5' }, { ch: 'g6c6' }], guessed: true }
];
const NOV = {};               // grade -> [{ s, url, name, covered: [text], items }]
const examLessons = {};       // chapter id -> [{ url, name, lessons: Set|null }] (links from lesson pages)
for (const e of (W.EXAMS || []).filter(x => !x.off && !x.final).concat(SEO_ONLY_EXAMS.filter(x => !(W.EXAMS || []).some(y => (y.subject || 'science') === x.subject && y.grade === x.grade && /نوفمبر/.test(y.titleAr))))) {
  const s = e.subject || 'science', g = e.grade || 'g5';
  if (s === 'english') continue;
  const hub = hubs[s + '-' + g]; if (!hub) continue;
  const parts = (e.parts || []).filter(p => ideasByCh[p.ch]);
  const isNov = /نوفمبر/.test(e.titleAr);
  const items = gatherItems(parts, isNov ? 20 : MAX_BIG);
  if (items.length < 8) { skipped.push(`exam ${e.id}: only ${items.length} usable questions`); continue; }
  const gradeAr = GRADES[g], subAr = subjAr(s), key = s + '-' + g;
  const label = /أكتوبر/.test(e.titleAr) ? 'مراجعة شهر أكتوبر' : 'مراجعة ' + e.titleAr;
  const coveredTxt = parts.map(p => { const ch = CHAPTERS.find(x => x.id === p.ch); const ls = (ch.lessonsAr || []).filter((_, i) => !p.lessons || p.lessons.includes(i + 1)); return `${unitWord(ch)} «${ch.titleAr}»${p.lessons ? ' (' + ls.join('، ') + ')' : ''}`; });
  const covered = parts.map(p => { const ch = CHAPTERS.find(x => x.id === p.ch); const ls = (ch.lessonsAr || []).filter((_, i) => !p.lessons || p.lessons.includes(i + 1)); return `<li>${unitWord(ch)} «${esc(ch.titleAr)}»: ${ls.map(esc).join('، ')}</li>`; }).join('');
  let name, title, desc, h1, lead, faq = [];
  if (isNov) {
    /* people search «امتحان شهر نوفمبر رياضيات الصف الثالث الابتدائي» / «اختبار نوفمبر …»: put those words first */
    name = `امتحان شهر نوفمبر ${subAr} ${gradeAr}`;
    title = `${name} 2026 بالإجابات | متفوّق`;
    const shortTxt = parts.map(p => '«' + CHAPTERS.find(x => x.id === p.ch).titleAr + '»').join(' و');
    desc = `مراجعة امتحان شهر نوفمبر ${subAr} ${gradeAr} 2026 الترم الأول: ${items.length} سؤالًا بالإجابات على ${shortTxt}، واختبر نفسك مجانًا.`;
    h1 = `${name} 2026 بالإجابات – مراجعة`;
    lead = `مراجعة شاملة بالإجابات قبل امتحان (اختبار) شهر نوفمبر في ${esc(subAr)} ${esc(gradeAr)}، الترم الأول 2026/2027. الأسئلة من إعدادنا وليست الامتحان الرسمي، ${e.guessed ? 'والمقرر هنا هو ما يلي امتحان أكتوبر حسب ترتيب الكتاب، ' : ''}والمقرر الرسمي تحدده مدرستك.`;
    faq = [{ q: `ما مقرر امتحان شهر نوفمبر ${subAr} ${gradeAr}؟`, a: (e.guessed ? 'حسب ترتيب الكتاب بعد مقرر أكتوبر: ' : 'تغطي هذه المراجعة: ') + coveredTxt.join('، ') + '. والمقرر الرسمي تحدده مدرستك.' }];
  } else {
    name = `${label} ${subAr} ${gradeAr}`;
    title = `${name} ترم أول 2027 بالإجابات | متفوّق`;
    desc = `${name} (المنهج المصري، الترم الأول): أسئلة تدريبية بالإجابات على المقرر، ثم العب واختبر نفسك قبل امتحان الشهر.`;
    h1 = `${name} – ترم أول`;
    lead = `مراجعة تدريبية بالإجابات للمقرر في ${esc(subAr)} ${esc(gradeAr)}. هذه أسئلة من إعدادنا وليست الامتحان الرسمي، والمقرر الرسمي تحدده مدرستك.`;
  }
  const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], ...(isNov ? [[`امتحانات نوفمبر ${gradeAr}`, `/lessons/november-${g}.html`]] : [[`${subAr} ${gradeAr}`, `/lessons/${key}.html`]]), [isNov ? `امتحان نوفمبر ${subAr}` : label, null]];
  const url = writeBigPage({
    slug: `${key}-review-${e.id}`, title, desc, h1, bc, items, faq,
    lead,
    extra: `<h2>${isNov ? `مقرر امتحان شهر نوفمبر ${esc(subAr)} ${esc(gradeAr)}` : 'ما تغطيه هذه المراجعة'}</h2>\n<ul class="links">${covered}</ul>` +
      (isNov ? `\n<p><a href="/lessons/november-${g}.html">امتحانات شهر نوفمبر ${esc(gradeAr)} في كل المواد</a> · <a href="/lessons/${key}.html">كل دروس ${esc(subAr)} ${esc(gradeAr)}</a></p>` : ''),
    about: `${isNov ? 'امتحان شهر نوفمبر' : label} - ${subAr} - ${gradeAr}`, priority: '0.9'
  });
  hub.exams.push({ url, name: isNov ? `${name} 2026 بالإجابات` : `${label} – ${subAr} ${gradeAr}` });
  if (isNov) {
    (NOV[g] = NOV[g] || []).push({ s, url, name, covered, faq, items });
    for (const p of parts) (examLessons[p.ch] = examLessons[p.ch] || []).push({ url, name: `مراجعة ${name} بالإجابات`, lessons: p.lessons ? new Set(p.lessons) : null });
  }
}

/* November hub per grade + one page for all grades: «امتحانات شهر نوفمبر الصف الثالث الابتدائي» */
const SUBJ_ORDER = ['arabic', 'math', 'science', 'studies'];
const novGrades = GRADE_ORDER.filter(g => NOV[g]);
for (const g of novGrades) {
  const list = NOV[g].sort((a, b) => SUBJ_ORDER.indexOf(a.s) - SUBJ_ORDER.indexOf(b.s));
  const gradeAr = GRADES[g], url = `/lessons/november-${g}.html`;
  const subs = list.map(x => subjAr(x.s));
  const title = `امتحانات شهر نوفمبر ${gradeAr} 2026 بالإجابات – ${subs.join(' و')} | متفوّق`;
  const desc = `مراجعة امتحانات شهر نوفمبر ${gradeAr} الترم الأول 2026/2027: ${subs.join(' و')}، أسئلة بالإجابات على مقرر كل مادة واختبار تفاعلي مجاني.`;
  const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], ['امتحانات نوفمبر', '/lessons/november.html'], [gradeAr, null]];
  const sample = list.flatMap(x => x.items.slice(0, 3));
  const body = `${crumbs(bc)}
<h1>امتحانات شهر نوفمبر ${esc(gradeAr)} 2026 بالإجابات</h1>
<p class="lead">اختر المادة لتجد مراجعة اختبار شهر نوفمبر بالإجابات حسب مقرر الترم الأول. الأسئلة من إعدادنا وليست الامتحان الرسمي، والمقرر الرسمي تحدده مدرستك.</p>
<ul class="grid">${list.map(x => `<li><a href="${x.url}">امتحان نوفمبر ${esc(subjAr(x.s))}</a></li>`).join('')}</ul>
${list.map(x => `<h2>${esc(x.name)}</h2>\n<ul class="links">${x.covered}</ul>\n<p><a href="${x.url}">${x.items.length} سؤالًا بالإجابات: ${esc(x.name)}</a></p>`).join('\n')}
<a class="cta" href="/index.html">اختبر نفسك قبل امتحان نوفمبر مع ريشو</a>
<h2>نماذج من الأسئلة</h2>
${renderQs(sample)}
<p><a href="/lessons/november.html">امتحانات شهر نوفمبر لكل الصفوف</a></p>`;
  const faqAll = list.flatMap(x => x.faq).concat(sample);
  const schema = [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } }, ORG, breadcrumbSchema(bc),
    { '@type': 'CollectionPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' }, dateModified: TODAY, about: `امتحان شهر نوفمبر - ${gradeAr}`, ...EDU, educationalLevel: gradeAr },
    { '@type': 'FAQPage', mainEntity: faqAll.map(it => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a + (it.why ? ' — ' + it.why : '') } })) }];
  fs.writeFileSync(path.join(out, `november-${g}.html`), shell({ title, desc, url, body, schema }));
  pages.push({ url, priority: '0.9' });
}
if (novGrades.length) {
  const url = '/lessons/november.html', bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], ['امتحانات نوفمبر', null]];
  const names = novGrades.map(g => GRADES[g].replace('الصف ', '').replace(' الابتدائي', '').replace(' الإعدادي', ''));
  const title = `امتحانات شهر نوفمبر 2026 للصف ${names.join(' و')} الابتدائي بالإجابات | متفوّق`;
  const desc = `مراجعة امتحانات شهر نوفمبر 2026 الترم الأول بالإجابات للصف ${names.join(' و')} الابتدائي: رياضيات وعلوم ولغة عربية ودراسات، مع اختبار تفاعلي مجاني.`;
  const body = `${crumbs(bc)}
<h1>امتحانات شهر نوفمبر 2026 بالإجابات – المرحلة الابتدائية</h1>
<p class="lead">مراجعات اختبار شهر نوفمبر للترم الأول 2026/2027 مرتبة حسب الصف والمادة، بأسئلة من إعدادنا وإجاباتها.</p>
${novGrades.map(g => `<h2><a href="/lessons/november-${g}.html">امتحانات شهر نوفمبر ${esc(GRADES[g])}</a></h2>\n<ul class="links">${NOV[g].map(x => `<li><a href="${x.url}">${esc(x.name)} 2026 بالإجابات</a></li>`).join('')}</ul>`).join('\n')}
<a class="cta" href="/index.html">ابدأ المراجعة باللعب</a>`;
  const schema = [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } }, ORG, breadcrumbSchema(bc),
    { '@type': 'CollectionPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' }, dateModified: TODAY }];
  fs.writeFileSync(path.join(out, 'november.html'), shell({ title, desc, url, body, schema }));
  pages.push({ url, priority: '0.9' });
}


/* the corrected sentence of the false statements used on the final-review pages (from the ideas' own explanations) */
const CORRECTION = {
  'المادة الصلبة لها القدرة على الانسياب (التدفق).': 'السوائل والغازات (الموائع) هي التي لها القدرة على الانسياب.',
  'يمكن تقليل حجم الرمل الناعم في محقن مغلق بالضغط على المكبس.': 'الرمل مادة صلبة، والمادة الصلبة لا يمكن ضغطها. الغاز هو الذي يتميز بقابلية الانضغاط.',
  'في الحركة البراونية تتحرك الدقائق في اتجاه واحد فقط.': 'تتحرك الدقائق حركة عشوائية في جميع الجهات.',
  'أثناء انصهار الثلج ترتفع درجة حرارته باستمرار.': 'تظل درجة حرارة الثلج ثابتة أثناء انصهاره رغم استمرار التسخين.',
  'إذابة السكر في الماء ترفع درجة تجمده عن درجة تجمد الماء النقي.': 'إذابة السكر في الماء تخفض درجة تجمده عن درجة تجمد الماء النقي.',
  'الرمز \u2066(l)\u2069 يعني أن المادة مذابة في الماء.': 'الرمز \u2066(l)\u2069 يعني سائل، أما المذابة في الماء فرمزها \u2066(aq)\u2069.',
  'العامل الحفاز يُستهلك في التفاعل الكيميائي.': 'العامل الحفاز يسرع التفاعل الكيميائي ولا يُستهلك فيه.',
  'محلول اليود لونه الأصلي أزرق داكن.': 'محلول اليود لونه أصفر مائل للبني، ويتحول إلى الأزرق الداكن مع النشا.',
  'استنتج فان هلمونت أن نمو النبات يأتي أساسًا من التربة.': 'استنتج فان هلمونت أن الماء هو العامل الرئيسي في زيادة كتلة النبات.',
  'يسمح محلول الكلوروفيل بمرور الضوء الأحمر.': 'يمتص الكلوروفيل الضوء الأحمر والأزرق.',
  'للنبات جهاز تنفسي خاص مثل الإنسان.': 'ليس للنبات جهاز تنفسي خاص، ويدخل الأكسجين من الثغور.',
  'الغشاء الخارجي للميتوكوندريا كثير الانثناءات.': 'الغشاء الداخلي هو كثير الانثناءات، وتسمى انثناءاته الأعراف.',
  'استطاع فيجنر أن يفسر كيف تحركت القارات.': 'لم يستطع فيجنر أن يفسر كيف تحركت القارات.',
  'حركة الصفائح التكتونية سريعة ونلاحظها بسهولة كل يوم.': 'حركة الصفائح التكتونية بطيئة جدًا فلا نلاحظها.',
  'تكوّن البحر الأحمر من تقارب صفيحتين محيطيتين.': 'تكوّن البحر الأحمر من تباعد صفيحتين قاريتين.',
  'كل الزلازل قوية ونشعر بها.': 'ليست كل الزلازل قوية، فمنها ما لا نشعر به.',
  'توزيع الزلازل والبراكين على سطح الأرض عشوائي.': 'تتركز الزلازل والبراكين على امتداد حدود الصفائح.'
};
/* ---------- final review of the term: one page per grade and subject (18 Dec 2026, owner: «ابدأ») ----------
   Add { s, g } to FINAL_PAGES for the next page. Built only from our own questions: per unit the terms, the «علل» questions, choices and
   false statements, then a model exam whose questions are not used above it, with its answers at the end. The CTA opens the site's own
   final-review test (fr_<grade><subject>) through play.html?ch=..&exam=.. ; the print button lets pupils save the page as a PDF. */
const FINAL_PAGES = [{ s: 'science', g: 'p2' }];
/* statements left out of the model exams: debatable out of their lesson (magnesium oxide is only slightly soluble in water) */
const FINAL_SKIP = ['مسحوق أكسيد الماغنسيوم الأبيض يذوب في الماء.'];
const PRINT_CSS = `<style>.tools+.cta-note{margin-top:10px}.tools{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.pr{font:800 16.5px/1.6 Cairo,Tahoma,sans-serif;color:var(--navy);background:#fff;border:2px solid #b9dff2;border-radius:999px;padding:9px 20px;cursor:pointer}
.toc{background:#fff;border:1px solid var(--line);border-radius:16px;padding:8px 18px;margin:16px 0}.toc ul{margin:4px 0;padding-inline-start:1.2em}
h3.kind{font-family:var(--head);color:var(--primary);font-size:20px;margin:1.3em 0 .3em}.q h4{margin:0 0 6px;font-size:18.5px;font-weight:800;line-height:1.8;color:var(--navy)}
.exam{background:#fff;border:2px solid var(--gold);border-radius:18px;padding:6px 20px 16px;margin:16px 0}.exam li{margin:.5em 0;font-weight:700;color:var(--navy)}.exam li ol{list-style:arabic-indic;font-weight:600;color:var(--ink)}.exam li ol li{margin:.1em 0;font-weight:600;color:var(--ink)}
@media print{header.top,nav.crumbs,.cta,.cta-note,.tg,.fbl,.pr,.mq,.toc,.noprint{display:none!important}body{background:#fff;font-size:13px;line-height:1.6}.wrap{max-width:none;padding:0}h1{font-size:21px}h2{font-size:17px}h3.kind{font-size:15px}.q{box-shadow:none;margin:6px 0;padding:6px 12px;break-inside:avoid}.q h4{font-size:13.5px}.why{font-size:12px}#exam,#answers{break-before:page}h2,h3.kind{break-after:avoid;margin:.6em 0 .2em}.q{border-radius:8px;margin:4px 0!important;padding:3px 10px!important}.q h4{margin:0}.q ol,.exam li ol{display:grid;grid-template-columns:1fr 1fr;margin:0}.ans{padding:0 8px;margin:2px 0;font-size:12.5px}.exam{padding:2px 14px}.exam li{margin:.2em 0}.lead{padding:6px 12px;font-size:13px;box-shadow:none}}</style>`;
for (const F of FINAL_PAGES) {
  const key = F.s + '-' + F.g, hub = hubs[key]; if (!hub) continue;
  const gradeAr = GRADES[F.g], subAr = subjAr(F.s), units = hub.units.filter(u => u.lessons.length), used = new Set(FINAL_SKIP);
  const uw = unitWord(units[0].c), all = [], secs = [];
  /* take up to max phrasings, one lesson after the other, one per idea, never one already on the page */
  const take = (c, ok, conv, max) => {
    const per = {}, res = [];
    for (const idea of ideasByCh[c.id].filter(i => !i.bonus)) (per[idea.lesson] = per[idea.lesson] || []).push(idea);
    const queues = Object.keys(per).sort().map(l => per[l].slice());
    while (res.length < max && queues.some(q => q.length)) for (const q of queues) {
      let hit = null;
      while (q.length && !hit) { const idea = q.shift(), v = (idea.variants || []).find(x => !used.has(x.q) && !x.fig && !x.pic && !x.diagram && !PICTURE.test(x.q || '') && ok(x, idea)); if (v) hit = [v, idea]; }
      if (hit && res.length < max) { used.add(hit[0].q); res.push(conv(hit[0], c.id + hit[1].id)); }
    }
    return res;
  };
  const isWhy = v => (v.type === 'build' && v.style === 'why') || (v.type === 'mc' && /لماذا/.test(v.q));
  const why = v => (v.type === 'build' ? { q: 'علل: ' + v.q, a: v.parts.join(' '), why: '' } : { q: v.q, a: v.options[v.answer], why: v.explain || '' });
  const isMc = v => v.type === 'mc' && !/___/.test(v.q) && !/لماذا/.test(v.q) && plainOk(v);
  const isTerm = v => v.type === 'term' && plainOk(v), isFalse = v => v.type === 'tf' && v.answer === 1 && !!CORRECTION[v.q], isTrue = v => v.type === 'tf' && v.answer === 0;
  const tfQ = v => ({ q: v.q, a: v.answer === 0 ? 'صح' : 'خطأ', why: v.answer ? 'الصواب: ' + CORRECTION[v.q] : '' });
  /* the model exam is picked first, so its questions never appear solved in the review above it */
  const from = (ok, conv, n) => units.flatMap(u => take(u.c, ok, conv, n));
  const exam = [
['السؤال الأول: اختر الإجابة الصحيحة', units.flatMap(u => [...take(u.c, v => isMc(v) && v.level === 'easy', qa, 1), ...take(u.c, v => isMc(v) && v.level === 'hard', qa, 1)])],
    ['السؤال الثاني: اكتب المصطلح العلمي', from(isTerm, (v) => ({ q: v.q, a: v.answer, why: '' }), 1)],
    ['السؤال الثالث: ضع علامة (صح) أو (خطأ) وصوّب الخطأ', units.flatMap((u, i) => { const t = take(u.c, isTrue, tfQ, 1), f = take(u.c, isFalse, tfQ, 1); return i % 2 ? [...t, ...f] : [...f, ...t]; })],
    ['السؤال الرابع: علل لما يأتي', from(isWhy, why, 1)]
  ];
  for (const u of units) {
    const ord = (uw === 'الوحدة' ? ORD_F : ORD_M)[u.c.n], kinds = [
      ['المصطلحات العلمية', take(u.c, isTerm, (v) => ({ q: v.q + ' ما المصطلح العلمي؟', a: v.answer, why: v.explain || '' }), 6)],
      ['علل (أسئلة التفسير)', take(u.c, isWhy, why, 6)],
      ['اختر الإجابة الصحيحة', take(u.c, v => isMc(v) && v.level !== 'easy', qa, 6).concat(take(u.c, isMc, qa, 2))],
      ['صح أم خطأ؟ مع التصويب', take(u.c, isFalse, v => ({ ...tfQ(v), q: 'صح أم خطأ؟ ' + v.q }), 3)]
    ].filter(k => k[1].length);
    kinds.forEach(k => all.push(...k[1]));
    secs.push({ u, ord, kinds });
  }
  const count = all.length, examN = exam.reduce((s, e) => s + e[1].length, 0);
  const name = `مراجعة نهائية ${subAr} ${gradeAr}`, slug = `${key}-review-final`, url = `/lessons/${slug}.html`;
  const title = `${name} الترم الأول 2027 بالإجابات + نموذج امتحان | متفوّق`;
  const desc = `${name} الترم الأول 2027: ${count} سؤالًا بالإجابات على المنهج كله (مصطلحات، علل، اختر، صح وخطأ) ونموذج امتحان بالحل، للطباعة أو الحفظ PDF مجانًا.`;
  const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], [`${subAr} ${gradeAr}`, `/lessons/${key}.html`], ['مراجعة نهائية', null]];
  const play = `/play.html?ch=${units[0].c.id}&amp;exam=fr_${F.g}${F.s}&amp;from=final`;
  const scope = { q: `ما منهج ${subAr} ${gradeAr} الترم الأول؟`, a: `${units.map((u, i) => `${uw} ${(uw === 'الوحدة' ? ORD_F : ORD_M)[u.c.n]} «${u.c.titleAr}» (${u.lessons.map(l => u.c.lessonsAr[l.n - 1]).join('، ')})`).join('، ')}. والمقرر الرسمي للامتحان تحدده مدرستك أو إدارتك.` };
  const sec = it => `<section class="q">\n<h4>${esc(it.q)}</h4>\n${it.options ? '<ol>' + it.options.map(o => `<li>${esc(o)}</li>`).join('') + '</ol>\n' : ''}<div class="ans">الإجابة: ${esc(it.a)}</div>\n${it.why ? `<p class="why">${esc(it.why)}</p>\n` : ''}</section>`;
  const body = `${PRINT_CSS}${crumbs(bc)}
<h1>${esc(name)} – الترم الأول 2027 بالإجابات</h1>
<p class="lead">${count} سؤالًا بالإجابات على المنهج كله: المصطلحات العلمية، والتعليل، والاختيار من متعدد، وصح وخطأ، ثم نموذج امتحان من ${examN} سؤالًا بإجاباته. الأسئلة من إعدادنا وليست الامتحان الرسمي.</p>
<div class="tools"><a class="cta" data-pos="top" href="${play}">🏁 جرّب اختبار المراجعة النهائية</a><button type="button" class="pr" onclick="window.print()">🖨️ اطبع أو احفظ PDF</button></div>
<p class="cta-note">١٠ أسئلة على المنهج كله، بدون تسجيل، ومحاولتان لكل سؤال.</p>
<nav class="toc" aria-label="محتويات المراجعة"><ul>${secs.map(x => `<li><a href="#u${x.u.c.n}">${uw} ${x.ord}: ${esc(x.u.c.titleAr)}</a></li>`).join('')}<li><a href="#exam">نموذج امتحان ${esc(subAr)} ${esc(gradeAr)}</a></li><li><a href="#answers">إجابات نموذج الامتحان</a></li></ul></nav>
${secs.map((x, i) => `<h2 id="u${x.u.c.n}">مراجعة ${uw} ${x.ord}: ${esc(x.u.c.titleAr)}</h2>\n${x.kinds.map(([n, l]) => `<h3 class="kind">${n}</h3>\n${l.map(sec).join('\n')}`).join('\n')}\n<p class="noprint"><a class="pl" href="/play.html?ch=${x.u.c.id}&amp;from=final">🎮 العب أسئلة ${uw} ${x.ord}</a> · <a href="${x.u.page ? x.u.page.url : x.u.lessons[0].url}">${x.u.page ? esc(x.u.page.name) : esc(x.u.lessons[0].name)}</a></p>${i === 0 ? '\n' + tgBox('lesson_review') : ''}`).join('\n')}
<h2 id="exam">نموذج امتحان ${esc(subAr)} ${esc(gradeAr)} الترم الأول 2027</h2>
<p>نموذج تدريبي من إعدادنا على المنهج كله، وليس الامتحان الرسمي. حلّه في ورقة أولًا، ثم راجع الإجابات تحته.</p>
<div class="exam">
${exam.map(([n, l]) => `<h3 class="kind">${n}</h3>\n<ol>${l.map(it => `<li>${esc(it.q.replace(/^علل: /, ''))}${it.options ? '<ol>' + it.options.map(o => `<li>${esc(o)}</li>`).join('') + '</ol>' : ''}</li>`).join('')}</ol>`).join('\n')}
</div>
<h2 id="answers">إجابات نموذج الامتحان</h2>
<div class="exam">
${exam.map(([n, l]) => `<h3 class="kind">${n.split(':')[0]}</h3>\n<ol>${l.map(it => `<li>${esc(it.a)}${it.why ? `<p class="why">${esc(it.why)}</p>` : ''}</li>`).join('')}</ol>`).join('\n')}
</div>
<a class="cta" data-pos="bottom" href="${play}">🏁 اختبر نفسك على المنهج كله</a>
<h2 class="noprint">${esc(scope.q)}</h2>
<ul class="links noprint">${units.map((u, i) => `<li>${uw} ${(uw === 'الوحدة' ? ORD_F : ORD_M)[u.c.n]} «${esc(u.c.titleAr)}»: ${u.lessons.map(l => `<a href="${l.url}">${esc(u.c.lessonsAr[l.n - 1])}</a>`).join('، ')}</li>`).join('')}</ul>
<p class="noprint">والمقرر الرسمي للامتحان تحدده مدرستك أو إدارتك. <a href="/lessons/${key}.html">كل دروس ${esc(subAr)} ${esc(gradeAr)}</a></p>`;
  const schema = [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } }, ORG, breadcrumbSchema(bc),
    { '@type': 'WebPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' }, dateModified: TODAY, about: `مراجعة نهائية - ${subAr} - ${gradeAr}`, ...EDU },
    { '@type': 'FAQPage', mainEntity: [scope].concat(all).map(it => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a + (it.why ? ' — ' + it.why : '') } })) }
  ];
  fs.writeFileSync(path.join(out, slug + '.html'), shell({ title, desc, url, body, schema }));
  pages.push({ url, priority: '0.9' });
  FULL.push({ title, url, items: all });
  hub.exams.unshift({ url, name: `${name} الترم الأول 2027 بالإجابات + نموذج امتحان` });
  console.log(`final review ${key}: ${count} questions + model exam of ${examN} (${exam.map(e => e[1].length).join(', ')})`);
}

/* term-exam specification pages with links to the paid subscription (owner, 31 Dec 2026): tools/seo_term_exams.js */
const TERM_PAGES = require('./seo_term_exams.js')({ W, GRADES, SITE, TODAY, out, pages, FULL, esc, shell, crumbs, breadcrumbSchema, ORG, subjAr, fs, path });

/* previous / next links inside each unit, written after all lessons of the unit exist */
for (const hub of Object.values(hubs)) {
  for (const unit of hub.units) {
    for (const l of unit.lessons) {
      const file = path.join(out, l.url.split('/').pop());
      const novL = (examLessons[unit.c.id] || []).filter(x => !x.lessons || x.lessons.has(l.n));
      const nx = unit.lessons.find(x => x.n === l.n + 1);
      const nextBtn = nx ? `<p class="next"><a href="${nx.url}" data-pos="next">الدرس اللي بعده: ${esc(nx.name)} ←</a></p>\n` : '';
      const nav = nextBtn + `${novL.map(x => `<p><a href="${x.url}"><strong>${esc(x.name)}</strong></a></p>\n`).join('')}${unit.page ? `<p><a href="${unit.page.url}">${esc(unit.page.name)}</a></p>\n` : ''}<h2>دروس ${unitWord(unit.c)} «${esc(unit.c.titleAr)}»</h2>\n<ul class="links">${unit.lessons.map(x => `<li>${x.n === l.n ? '<strong>' + esc(x.name) + '</strong>' : `<a href="${x.url}">${esc(x.name)}</a>`}</li>`).join('')}</ul>\n<p><a href="/lessons/${hub.s}-${hub.g}.html">كل دروس ${esc(subjAr(hub.s))} ${esc(GRADES[hub.g])}</a></p>`;
      fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('<!--LESSON_NAV-->', nav));
    }
  }
}

/* hubs */
const hubKeys = Object.keys(hubs).filter(k => hubs[k].units.some(u => u.lessons.length))
  .sort((a, b) => GRADE_ORDER.indexOf(hubs[a].g) - GRADE_ORDER.indexOf(hubs[b].g) || a.localeCompare(b));
for (const k of hubKeys) {
  const { s, g, units } = hubs[k];
  const gradeAr = GRADES[g], subAr = subjAr(s), url = `/lessons/${k}.html`;
  const title = `أسئلة ${subAr} ${gradeAr} الترم الأول بالإجابات – كل الدروس | متفوّق`;
  const desc = `أسئلة تدريبية بالإجابات على دروس ${subAr} ${gradeAr} (المنهج المصري، الترم الأول) مرتبة حسب الكتاب المدرسي، مع ألعاب وامتحان شهري.`;
  const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], [`${subAr} ${gradeAr}`, null]];
  const exams = hubs[k].exams || [];
  const examHtml = exams.length ? `<h2>مراجعة قبل الامتحان</h2>\n<ul class="links">${exams.map(x => `<li><a href="${x.url}">${esc(x.name)}</a></li>`).join('')}</ul>\n` : '';
  const list = examHtml + units.filter(u => u.lessons.length).map(u => `<h2>${unitWord(u.c)} ${u.c.n}: ${esc(u.c.titleAr)}</h2>\n<ul class="links">${u.page ? `<li><a href="${u.page.url}"><strong>${esc(u.page.name)}</strong></a></li>` : ''}${u.lessons.map(l => `<li><a href="${l.url}">${esc(l.name)}</a> <a class="pl" data-pos="list" href="/play.html?ch=${u.c.id}&amp;l=${l.n}&amp;from=hub">🎮 العب</a></li>`).join('')}</ul>`).join('\n');
  const u1 = units.find(u => u.lessons.length);
  /* the 3 quick questions come from the newest unit on the site (what pupils study now), its first lesson */
  const uN = units.filter(u => u.lessons.length).pop();
  const enH = s === 'english';
  const mqL = uN.lessons[0].n;
  const mq = miniQuiz(miniItems((ideasByCh[uN.c.id] || []).filter(i => i.lesson === mqL), enH, k), `/play.html?ch=${uN.c.id}&amp;l=${mqL}&amp;from=mini`, enH,
    enH ? `🎯 Try 3 quick questions: ${esc(uN.c.title || uN.c.titleAr)}` : `🎯 جرّب ٣ أسئلة سريعة من ${unitWord(uN.c)} «${esc(uN.c.titleAr)}»`);
  const body = `${crumbs(bc)}\n<h1>أسئلة ${esc(subAr)} ${esc(gradeAr)} بالإجابات</h1>\n<p class="lead">اختر الدرس لتجد أسئلة تدريبية بإجاباتها، ثم العب واختبر نفسك مع ريشو.</p>\n<a class="cta" data-pos="top" href="/play.html?ch=${u1.c.id}&amp;l=${u1.lessons[0].n}&amp;from=hub">🎮 العب أول درس دلوقتي</a>\n<p class="cta-note">بدون تسجيل. أو اضغط «🎮 العب» جنب أي درس تحت.</p>\n${mq}\n${list}`;
  const schema = [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } }, ORG, breadcrumbSchema(bc),
    { '@type': 'CollectionPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' } }];
  fs.writeFileSync(path.join(out, k + '.html'), shell({ title, desc, url, body, schema }));
  pages.push({ url, priority: '0.8' });
}

/* the November pages stay linked after their tests are switched off (off: true) */
const novLinked = GRADE_ORDER.filter(g => fs.existsSync(path.join(out, `november-${g}.html`)));
{
  const url = '/lessons/', bc = [['الرئيسية', '/'], ['الدروس', null]];
  const title = 'أسئلة وألعاب لكل دروس المنهج المصري: علوم ورياضيات ودراسات | متفوّق';
  const desc = 'اختر صفك ومادتك لتجد أسئلة تدريبية بالإجابات على كل درس في المنهج المصري من الصف الثالث الابتدائي إلى الثاني الإعدادي.';
  const byGrade = GRADE_ORDER.map(g => {
    const ks = hubKeys.filter(k => hubs[k].g === g); if (!ks.length) return '';
    return `<h2>${esc(GRADES[g])}</h2>\n<ul class="grid">${ks.map(k => `<li><a href="/lessons/${k}.html">${esc(subjAr(hubs[k].s))} – ${esc(GRADES[g])}</a></li>`).join('')}</ul>`;
  }).join('\n');
  const termG = TERM_PAGES.map(u => (u.match(/term-exams-(g\d)\.html/) || [])[1]).filter(Boolean);
  const termBox = termG.length ? `<h2>امتحانات الترم الأول 2027: المواصفات والنماذج</h2>\n` + termG.map(g => `<h3>${esc(GRADES[g])}</h3>\n<ul class="grid"><li><a href="/lessons/term-exams-${g}.html">كل المواد – ${esc(GRADES[g])}</a></li>${TERM_PAGES.filter(u => new RegExp('term-exam-\\w+-' + g + '\\.html').test(u)).map(u => `<li><a href="${u}">امتحان ${esc(subjAr(u.match(/term-exam-(\w+)-/)[1]))} – ${esc(GRADES[g])}</a></li>`).join('')}</ul>\n`).join('') : '';
  const novBox = novLinked.length ? `<h2>امتحانات شهر نوفمبر 2026 بالإجابات</h2>\n<ul class="grid">${novLinked.map(g => `<li><a href="/lessons/november-${g}.html">امتحانات نوفمبر ${esc(GRADES[g])}</a></li>`).join('')}</ul>\n` : '';
  const body = `${crumbs(bc)}\n<h1>أسئلة وألعاب لكل دروس المنهج المصري</h1>\n<p class="lead">متفوّق موقع للتعلم باللعب. اختر صفك ومادتك لتصل إلى أسئلة كل درس بالإجابات.</p>\n${termBox}${byGrade}\n${novBox}`;
  const schema = [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } }, ORG, breadcrumbSchema(bc),
    { '@type': 'CollectionPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' } }];
  fs.writeFileSync(path.join(out, 'index.html'), shell({ title, desc, url, body, schema }));
  pages.push({ url, priority: '0.9' });
}

/* sitemap.xml */
for (const [f] of KEEP) if (!pages.some(p => p.url === '/lessons/' + f)) pages.push({ url: '/lessons/' + f, priority: '0.5' });
const urls = [{ url: '/', priority: '1.0', freq: 'weekly' }, ...pages.map(p => ({ ...p, freq: 'monthly' })), { url: '/contact.html', priority: '0.3', freq: 'yearly' }, { url: '/guide.html', priority: '0.3', freq: 'yearly' }];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${SITE}${u.url}</loc><lastmod>${TODAY}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.priority}</priority></url>`).join('\n') + '\n</urlset>\n');

/* llms.txt: a plain summary for AI assistants */
fs.writeFileSync(path.join(ROOT, 'llms.txt'), `# متفوّق · Motafawek

> موقع للتعلم باللعب لطلاب المنهج المصري من الصف الثالث الابتدائي إلى الثاني الإعدادي: ألعاب وأسئلة تفاعلية في العلوم والرياضيات والدراسات الاجتماعية، مع ريشو البغبغان.

## امتحانات شهر نوفمبر 2026 بالإجابات
- [امتحانات نوفمبر لكل الصفوف](${SITE}/lessons/november.html)
${novGrades.map(g => `- [امتحانات شهر نوفمبر ${GRADES[g]}](${SITE}/lessons/november-${g}.html)`).join('\n')}

${TERM_PAGES.length ? `## مواصفات امتحانات الترم الأول 2027\n${TERM_PAGES.filter(u => /term-exams-/.test(u)).map(u => `- [مواصفات امتحانات ${GRADES[u.match(/(g\d)\.html/)[1]]}](${SITE}${u})`).join('\n')}\n\n` : ''}## الدروس والأسئلة التدريبية بالإجابات
- [كل الدروس](${SITE}/lessons/)
${hubKeys.map(k => `- [${subjAr(hubs[k].s)} ${GRADES[hubs[k].g]}](${SITE}/lessons/${k}.html)`).join('\n')}

## الموقع
- [الصفحة الرئيسية](${SITE}/)
- [أولياء الأمور والمعلمون](${SITE}/contact.html)

## نسخة كاملة
- [كل الأسئلة بالإجابات كنص واحد](${SITE}/llms-full.txt)
`);

/* llms-full.txt: every practice question with its answer, as plain text for AI assistants */
fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), `# متفوّق · Motafawek: الأسئلة التدريبية بالإجابات (المنهج المصري، الترم الأول 2026/2027)\n\n> أسئلة تدريبية من إعدادنا مرتبطة بدروس الكتاب المدرسي. المصدر: ${SITE}/lessons/\n\n` +
  FULL.map(f => `## ${f.title.replace(/ \| متفوّق$/, '')}\n${SITE}${f.url}\n\n` + f.items.map((it, i) => `${i + 1}. ${it.q}${it.options ? '\n   الاختيارات: ' + it.options.join(' / ') : ''}\n   الإجابة: ${it.a}${it.why ? '\n   التوضيح: ' + it.why : ''}`).join('\n')).join('\n\n') + '\n');

/* home page: crawlable links to every grade/subject hub (between the SEO_LINKS markers in index.html) */
{
  const f = path.join(ROOT, 'index.html'), h = fs.readFileSync(f, 'utf8');
  const termG = TERM_PAGES.map(u => (u.match(/term-exams-(g\d)\.html/) || [])[1]).filter(Boolean);
  const block = `<!--SEO_LINKS-->
${termG.length ? `    <h3>امتحانات الترم الأول 2027: المواصفات والنماذج</h3>
    <ul>
${termG.map(g => `      <li><a href="/lessons/term-exams-${g}.html">مواصفات امتحانات ${esc(GRADES[g])} الترم الأول لكل المواد</a></li>`).join('\n')}
    </ul>
` : ''}    <h3>أسئلة بالإجابات على كل درس</h3>
    <ul>
      <li><a href="/lessons/">كل الدروس والأسئلة التدريبية بالإجابات</a></li>
${hubKeys.map(k => `      <li><a href="/lessons/${k}.html">${esc(subjAr(hubs[k].s))} ${esc(GRADES[hubs[k].g])}</a></li>`).join('\n')}
${fs.existsSync(path.join(out, 'november.html')) ? `      <li><a href="/lessons/november.html">امتحانات شهر نوفمبر لكل الصفوف</a></li>\n` : ''}    </ul>
    <!--/SEO_LINKS-->`;
  const re = /<!--SEO_LINKS-->[\s\S]*?<!--\/SEO_LINKS-->/;
  if (re.test(h)) fs.writeFileSync(f, h.replace(re, () => block));
  else console.log('index.html: SEO_LINKS markers missing, home links not written');
}

console.log(`lesson pages: ${pages.filter(p => p.priority === '0.7').length}, hubs: ${hubKeys.length} + index, sitemap urls: ${urls.length}`);
if (skipped.length) console.log('skipped:\n  ' + skipped.join('\n  '));
