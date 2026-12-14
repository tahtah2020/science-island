/* الصف الأول الإعدادي · الدراسات الاجتماعية · الوحدة الثانية «الحضارة المصرية القديمة وعلاقتها بحضارات إفريقيا» · رسوم الأسئلة.
   الملف قائم بذاته (common.js يحمّل ملف art واحدًا لكل وحدة). لا شيء منقول من كتاب المدرسة.
   s6Photo   صور مولدة آليًا في studies/assets/sp1b_*.webp: q.pic = { src: [...], label }
   tombShapes (tap) ids tsMastaba · tsStep · tsPyr        ثلاثة أشكال للمقابر من الجانب، بلا أسماء
   eraLine    (tap) ids erArch · erOld · erFirst · erMid · erSecond · erNew   خط زمني من ستة أجزاء ملونة مرقمة من الأقدم إلى الأحدث، بلا أسماء
   كل رسم يقبل q.pic.plain (الرسم الداخلي فقط للألعاب). الوصف الصوتي يصف الرسم ولا يذكر الإجابة. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const INK = '#1f3d57', FONT = 'Cairo, Nunito, sans-serif';
  const txt = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" direction="ltr" font-family="${FONT}" font-size="${o.fs || 11}" font-weight="${o.w || 800}" fill="${o.fill || INK}">${esc(s)}</text>`;
  const hot = (id, name, inner) => `<g class="hot" data-id="${id}" role="button" tabindex="0" aria-label="${esc(name)}">${inner}</g>`;
  let uid = 0;

  const IMG = id => `studies/assets/${id}.webp`;
  function s6Photo(q) {
    const src = (q && q.pic && q.pic.src) || [], n = Math.max(1, src.length);
    const w = 340, h = n === 1 ? 210 : 170, size = n === 1 ? 190 : 156, gx = w / n;
    let defs = '', s = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => {
      const id = 'sp1b' + (++uid), x = gx * i + gx / 2 - size / 2, y = (h - size) / 2;
      defs += `<clipPath id="${id}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20"/></clipPath>`;
      s += `<image href="${IMG(f)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
        + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20" fill="none" stroke="#d8c9a6" stroke-width="2"/>`;
    });
    const inner = `<defs>${defs}</defs>${s}`;
    return (q && q.pic && q.pic.plain) ? inner
      : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((q && q.pic && q.pic.label) || 'صورة للسؤال')}">${inner}</svg>`;
  }

  /* ===== tombShapes (340 × 170): مصطبة · هرم مدرج · هرم كامل، على أرض رملية. ترتيب الأشكال يتغير مع q.pic.order ===== */
  const TS = {
    tsMastaba: x => `<path d="M${x - 46} 140 L${x - 38} 112 L${x + 38} 112 L${x + 46} 140Z" fill="#e8b866" stroke="#a8763a" stroke-width="2" stroke-linejoin="round"/>`,
    tsStep: x => [0, 1, 2, 3, 4, 5].map(i => { const w = 92 - i * 14, y = 140 - (i + 1) * 13; return `<rect x="${f1(x - w / 2)}" y="${y}" width="${w}" height="13" fill="${i % 2 ? '#f0c06c' : '#e8b866'}" stroke="#a8763a" stroke-width="1.6"/>`; }).join(''),
    tsPyr: x => `<path d="M${x - 50} 140 L${x} 54 L${x + 50} 140Z" fill="#f0c06c" stroke="#a8763a" stroke-width="2" stroke-linejoin="round"/><path d="M${x} 54 L${x + 50} 140 L${x + 12} 140Z" fill="#d9a24f"/>`
  };
  const TS_NAME = { tsMastaba: 'شكل منخفض مسطح القمة', tsStep: 'شكل من درجات فوق بعضها', tsPyr: 'شكل مثلث أملس الجوانب' };
  function tombShapes(q) {
    const pic = (q && q.pic) || {}, plain = !!pic.plain, order = pic.order || ['tsPyr', 'tsStep', 'tsMastaba'];
    let s = `<rect width="340" height="170" rx="14" fill="#fdf3dc"/><rect x="0" y="140" width="340" height="30" fill="#f1d9a0"/>`;
    const X = [62, 170, 278];
    order.forEach((id, i) => { s += TS[id](X[i]); s += `<circle cx="${X[i]}" cy="158" r="9" fill="#fff" stroke="#e0307a" stroke-width="1.6"/>` + txt(X[i], 162, ['١', '٢', '٣'][i], { fs: 11, fill: '#e0307a' }); });
    if (!plain) s += order.map((id, i) => hot(id, TS_NAME[id], `<rect class="ring" x="${X[i] - 54}" y="44" width="108" height="108" rx="14"/>`)).join('');
    return plain ? s : `<svg class="diagram" viewBox="0 0 340 170" role="img" aria-label="ثلاثة أشكال لمقابر قديمة مرقمة على أرض رملية">${s}</svg>`;
  }

  /* ===== eraLine (340 × 150): ستة أجزاء ملونة من الأقدم (يسارًا) إلى الأحدث (يمينًا) ===== */
  const ERAS = [['erArch', 62, '#f6d36b'], ['erOld', 70, '#f09a5c'], ['erFirst', 32, '#b9c4cc'], ['erMid', 62, '#7cc2a0'], ['erSecond', 32, '#c9b6e4'], ['erNew', 62, '#6fa8dc']];
  const ER_NAME = { erArch: 'الجزء رقم ١', erOld: 'الجزء رقم ٢', erFirst: 'الجزء رقم ٣', erMid: 'الجزء رقم ٤', erSecond: 'الجزء رقم ٥', erNew: 'الجزء رقم ٦' };
  function eraRects() { let x = 10; return ERAS.map(([id, w, c]) => { const r = { id, x, w, c }; x += w + 2; return r; }); }
  function eraLine(q) {
    const plain = !!(q && q.pic && q.pic.plain);
    let s = `<rect width="340" height="150" rx="14" fill="#fffaf0"/>`;
    s += `<path d="M12 112 H322" stroke="${INK}" stroke-width="2.4"/><path d="M322 112 l-10 -6 v12z" fill="${INK}"/>`;
    s += txt(36, 134, 'الأقدم', { fs: 12 }) + txt(300, 134, 'الأحدث', { fs: 12 });
    eraRects().forEach((r, i) => { s += `<rect x="${r.x}" y="40" width="${r.w}" height="56" rx="8" fill="${r.c}" stroke="#fff" stroke-width="2"/>` + txt(r.x + r.w / 2, 74, ['١', '٢', '٣', '٤', '٥', '٦'][i], { fs: 16, w: 900 }); });
    if (!plain) s += eraRects().map(r => hot(r.id, ER_NAME[r.id], `<rect class="ring" x="${r.x - 2}" y="34" width="${r.w + 4}" height="68" rx="10"/>`)).join('');
    return plain ? s : `<svg class="diagram" viewBox="0 0 340 150" role="img" aria-label="خط زمني من ستة أجزاء ملونة مرقمة من الأقدم إلى الأحدث بلا أسماء">${s}</svg>`;
  }

  window.SP1B = { eraRects, TS_NAME, ER_NAME };
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { s6Photo, tombShapes, eraLine });
})();
