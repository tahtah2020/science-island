/* الصف الأول الإعدادي · الدراسات الاجتماعية · الوحدة الرابعة «علاقة مصر بإفريقيا خلال العصور الوسطى» · رسوم الأسئلة.
   الملف قائم بذاته (common.js يحمّل ملف art واحدًا لكل وحدة). خريطة إفريقيا رسم مبسط من نقاط طول وعرض تقريبية. لا أسماء مكتوبة على الخرائط (الدبابيس مرقمة بأرقام عربية).
   s6Photo   صور مولدة آليًا في studies/assets/sp1d_*.webp: q.pic = { src: [...], label }
   خرائط الضغط (tap):
     isEntry     ids enBab · enSinai · enRed · enHabasha    أربعة دبابيس مرقمة على خريطة إفريقيا: مضيق باب المندب (ومعه المحيط الهندي)، شبه جزيرة سيناء، البحر الأحمر، بلاد الحبشة
     isConquest  ids cqBab · cqAlex · cqBarqa · cqTripoli · cqSbeitla   خريطة مكبرة لشمال إفريقيا عليها خمسة دبابيس مرقمة من الشرق للغرب: بابليون (مصر)، الإسكندرية، برقة، طرابلس، سبيطلة (إفريقية/تونس)
     isCountries ids ctMaur · ctMali · ctNig · ctEth · ctSom · ctSud   خريطة إفريقيا عليها ست نقاط بلا أسماء: موريتانيا، مالي، نيجيريا، إثيوبيا، الصومال، السودان
   رسم فقط: isPlain  q.pic.show = ['entry'] | ['conquest'] | ['countries']   الخريطة نفسها بلا أسئلة للمشاهد في اللعبة
   كل رسم يقبل q.pic.plain (الرسم الداخلي فقط للألعاب). الوصف الصوتي يصف الرسم ولا يذكر الإجابة. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const INK = '#1f3d57', FONT = 'Cairo, Nunito, sans-serif';
  const txt = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" direction="ltr" font-family="${FONT}" font-size="${o.fs || 10}" font-weight="${o.w || 800}" fill="${o.fill || INK}" stroke="#fff" stroke-width="2.6" paint-order="stroke" stroke-linejoin="round">${esc(s)}</text>`;
  const hot = (id, name, inner) => `<g class="hot" data-id="${id}" role="button" tabindex="0" aria-label="${esc(name)}">${inner}</g>`;
  const ringEl = (cx, cy, rx, ry) => `<ellipse class="ring" cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`;
  const wrap = (label, inner, plain) => (plain ? inner : `<svg class="diagram" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${inner}</svg>`);
  let uid = 0;

  /* ===== s6Photo ===== */
  const IMG = id => `studies/assets/${id}.webp`;
  function s6Photo(q) {
    const src = (q && q.pic && q.pic.src) || [], n = Math.max(1, src.length);
    const w = 340, h = n === 1 ? 210 : 170, size = n === 1 ? 190 : 156, gx = w / n;
    let defs = '', s = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => {
      const id = 'sp1c' + (++uid), x = gx * i + gx / 2 - size / 2, y = (h - size) / 2;
      defs += `<clipPath id="${id}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20"/></clipPath>`;
      s += `<image href="${IMG(f)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
        + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20" fill="none" stroke="#d8c9a6" stroke-width="2"/>`;
    });
    const inner = `<defs>${defs}</defs>${s}`;
    return (q && q.pic && q.pic.plain) ? inner
      : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((q && q.pic && q.pic.label) || 'صورة للسؤال')}">${inner}</svg>`;
  }

  /* ===== خريطة إفريقيا (320 × 320): خط طول -20..55، دائرة عرض 40..-37 ===== */
  const W = 320, H = 320, K = 3.9;
  const mx = lon => 12 + (lon + 20) * K, my = lat => 16 + (40 - lat) * K;
  const pt = ([lo, la]) => [mx(lo), my(la)];
  const P = pts => pts.map((p, i) => { const [x, y] = pt(p); return (i ? 'L' : 'M') + f1(x) + ' ' + f1(y); }).join('') + 'Z';
  const PL = pts => pts.map((p, i) => { const [x, y] = pt(p); return (i ? 'L' : 'M') + f1(x) + ' ' + f1(y); }).join('');
  const AFRICA = [[-6, 35.9], [-10, 30], [-13, 27.5], [-17, 21], [-17.5, 14.5], [-16, 12], [-13, 8], [-8, 4.5], [-3, 5], [3, 6], [9, 4], [9.5, 1], [12, -5], [13, -12], [12, -17],
    [14, -22], [15, -27], [17, -29.5], [18.4, -34], [20, -34.8], [22, -34], [25.5, -34], [28, -33], [30.5, -31], [32.5, -28.5], [32.9, -26], [35.5, -24], [35.5, -22], [34.8, -20],
    [36.5, -18.5], [39, -17], [40.5, -15], [40.5, -10], [39, -5], [41.5, -1.5], [46, 2], [49, 6], [51.3, 11.8], [43.5, 11.6], [41, 14.5], [39, 16], [38.5, 18], [37.3, 21], [36.9, 22],
    [35.5, 24], [33.8, 27.2], [32.6, 29.9], [32.3, 31.3], [30, 31.5], [29, 30.9], [25, 31.6], [23, 32.6], [20, 32], [19, 30.3], [15.5, 31.5], [13, 32.9], [11, 33.2], [10, 34.5],
    [11, 37], [9.5, 37.3], [3, 36.8], [-1, 35.6], [-5.5, 35.9]];
  const MADAG = [[49.3, -12], [50.4, -15.5], [49.8, -17], [48.5, -20], [47.2, -24.9], [45, -25.5], [43.7, -23], [43.3, -21.5], [44.4, -19], [44, -16.5], [46.3, -15.6], [47.9, -13.6]];
  const SINAI = [[32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [34.3, 27.9], [33.8, 27.2], [32.6, 29.9]];
  const EGYPT = [[25, 31.6], [29, 30.9], [30, 31.5], [32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [34.3, 27.9], [33.8, 27.2], [35.5, 24], [36.9, 22], [25, 22]];
  const OTHER = [
    [[-20, 40], [-9.5, 39], [-9, 37], [-6.3, 36.8], [-5.6, 36.1], [-2, 36.7], [0, 38.7], [3.5, 40]],
    [[12, 40], [15.6, 38], [16.2, 38.9], [17.2, 40]], [[20.5, 40], [21, 37], [22.5, 36.5], [24, 39], [24.5, 40]],
    [[26, 40], [26, 38], [28, 36.7], [32, 36.1], [36, 36.7], [36.2, 36.2], [35.8, 35], [35.1, 33.1], [34.2, 31.3], [34.9, 29.5], [35, 29.45], [36.5, 26], [39, 21.5], [42.8, 16.4],
      [43.4, 12.7], [45, 12.8], [49, 14], [52.2, 15.6], [55.5, 17.5], [56, 40]]
  ];
  const SEA = '#cfe8f6', LAND = '#f4e2b3', OTHERC = '#e6e3d8';
  const NORTH = () => `<g transform="translate(${W - 26} 34)"><path d="M0 -14 L5 4 L0 0 L-5 4Z" fill="${INK}"/>${txt(0, 15, 'ش', { fs: 9 })}</g>`;
  function base(o = {}) {
    const cid = 'ecClip' + (++uid);
    let s = `<defs><clipPath id="${cid}"><rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6"/></clipPath></defs>`;
    s += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6" fill="${SEA}" stroke="#3a5c75" stroke-width="2"/><g clip-path="url(#${cid})">`;
    OTHER.forEach(p => { s += `<path d="${P(p)}" fill="${OTHERC}" stroke="#cfcabb" stroke-width=".8" stroke-linejoin="round"/>`; });
    s += `<path d="${P(AFRICA)}" fill="${LAND}" stroke="#a9874a" stroke-width="1.4" stroke-linejoin="round"/>`;
    s += `<path d="${P(SINAI)}" fill="${o.egypt ? '#f7a35c' : LAND}" stroke="#a9874a" stroke-width="1.2" stroke-linejoin="round"/>`;
    s += `<path d="${P(MADAG)}" fill="${LAND}" stroke="#a9874a" stroke-width="1.2" stroke-linejoin="round"/>`;
    if (o.egypt) s += `<path d="${P(EGYPT)}" fill="#f7a35c" stroke="#c0622a" stroke-width="1.4" stroke-linejoin="round"/>`;
    s += o.under || '';
    s += o.over || '';
    s += '</g>';
    if (!o.noNorth) s += NORTH();
    return s;
  }
  const pin = (lo, la, n) => { const [x, y] = pt([lo, la]); return `<path d="M${f1(x)} ${f1(y)} C${f1(x - 7)} ${f1(y - 9)} ${f1(x - 7)} ${f1(y - 18)} ${f1(x)} ${f1(y - 18)} C${f1(x + 7)} ${f1(y - 18)} ${f1(x + 7)} ${f1(y - 9)} ${f1(x)} ${f1(y)}Z" fill="#e0307a" stroke="#fff" stroke-width="1.2"/>` + (n ? txt(x, y - 9.5, n, { fs: 8.5, fill: '#fff' }).replace('stroke="#fff"', 'stroke="none"') : ''); };
  const AR = ['١', '٢', '٣', '٤'];
  const planeOf = q => !!(q && q.pic && q.pic.plain);
  const centroid = pts => { const xs = pts.map(pt); return [xs.reduce((a, p) => a + p[0], 0) / xs.length, xs.reduce((a, p) => a + p[1], 0) / xs.length]; };

  /* ===== مواقع الدبابيس (طول، عرض) ===== */
  const ENTRY = { enBab: [43.3, 12.7], enSinai: [33.9, 29.0], enRed: [37.6, 20.5], enHabasha: [38.6, 10.8] };
  const CONQ = { cqBab: [31.4, 29.6], cqAlex: [29.6, 31.4], cqBarqa: [20.7, 32.5], cqTripoli: [13.2, 32.9], cqSbeitla: [9.1, 35.2] };
  const CTRY = { ctMaur: [-10.5, 19.8], ctMali: [-3.5, 16.5], ctNig: [8.5, 12.0], ctEth: [39.5, 8.5], ctSom: [46, 5.2], ctSud: [30, 15.5] };
  const NAME_E = { enBab: 'الدبوس رقم ١', enSinai: 'الدبوس رقم ٢', enRed: 'الدبوس رقم ٣', enHabasha: 'الدبوس رقم ٤' };
  const NAME_Q = { cqBab: 'الدبوس رقم ١', cqAlex: 'الدبوس رقم ٢', cqBarqa: 'الدبوس رقم ٣', cqTripoli: 'الدبوس رقم ٤', cqSbeitla: 'الدبوس رقم ٥' };
  const NAME_C = { ctMaur: 'النقطة الغربية في الصحراء', ctMali: 'النقطة جنوب موريتانيا', ctNig: 'النقطة الجنوبية الغربية', ctEth: 'النقطة في الشرق', ctSom: 'النقطة في أقصى الشرق', ctSud: 'النقطة جنوب مصر' };
  const AR5 = ['١', '٢', '٣', '٤', '٥'];

  /* خريطة مكبرة لشمال إفريقيا: نفس الرسم داخل مجموعة مكبّرة (S مرة) حول مركز ثابت */
  const ZQ = { c: [20.5, 30.5], s: 2.7 }, ZE = { c: [38, 20], s: 2.0 };
  const zt = ([lo, la], Z) => { const [x, y] = pt([lo, la]), [cx, cy] = pt(Z.c); return [160 + (x - cx) * Z.s, 160 + (y - cy) * Z.s]; };
  function zbase(o = {}, Z = ZQ) {
    const ZS = Z.s, cid = 'ecClip' + (++uid), [cx, cy] = pt(Z.c);
    let s = `<defs><clipPath id="${cid}"><rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6"/></clipPath></defs>`;
    s += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6" fill="${SEA}" stroke="#3a5c75" stroke-width="2"/><g clip-path="url(#${cid})">`;
    s += `<g transform="translate(${f1(160 - cx * ZS)} ${f1(160 - cy * ZS)}) scale(${ZS})">`;
    OTHER.forEach(p => { s += `<path d="${P(p)}" fill="${OTHERC}" stroke="#cfcabb" stroke-width=".4" stroke-linejoin="round"/>`; });
    s += `<path d="${P(AFRICA)}" fill="${LAND}" stroke="#a9874a" stroke-width=".6" stroke-linejoin="round"/>`;
    s += `<path d="${P(SINAI)}" fill="#f7a35c" stroke="#a9874a" stroke-width=".5" stroke-linejoin="round"/>`;
    s += `<path d="${P(EGYPT)}" fill="#f7a35c" stroke="#c0622a" stroke-width=".6" stroke-linejoin="round"/>`;
    s += '</g>' + (o.over || '') + '</g>' + NORTH();
    return s;
  }
  const pinAt = (x, y, n) => `<path d="M${f1(x)} ${f1(y)} C${f1(x - 7)} ${f1(y - 9)} ${f1(x - 7)} ${f1(y - 18)} ${f1(x)} ${f1(y - 18)} C${f1(x + 7)} ${f1(y - 18)} ${f1(x + 7)} ${f1(y - 9)} ${f1(x)} ${f1(y)}Z" fill="#e0307a" stroke="#fff" stroke-width="1.2"/>` + (n ? txt(x, y - 9.5, n, { fs: 8.5, fill: '#fff' }).replace('stroke="#fff"', 'stroke="none"') : '');
  const dotAt = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="5.2" fill="#e0307a" stroke="#fff" stroke-width="1.6"/>`;

  /* حلقات الضغط: id → [cx, cy, rx, ry] */
  function ringDefs(name) {
    const R = {};
    if (name === 'isEntry') Object.entries(ENTRY).forEach(([id, p]) => { const [x, y] = zt(p, ZE); R[id] = [[x, y - 9, 13, 13]]; });
    if (name === 'isConquest') Object.entries(CONQ).forEach(([id, p]) => { const [x, y] = zt(p, ZQ); R[id] = [[x, y - 9, 13, 13]]; });
    if (name === 'isCountries') Object.entries(CTRY).forEach(([id, p]) => { const [x, y] = pt(p); R[id] = [[x, y, 12, 12]]; });
    return R;
  }
  const RN = { isEntry: NAME_E, isConquest: NAME_Q, isCountries: NAME_C };
  const hots = name => Object.entries(ringDefs(name)).map(([id, rs]) => hot(id, RN[name][id], rs.map(r => ringEl(...r)).join(''))).join('');

  function isEntry(q) {
    const plain = planeOf(q);
    let s = zbase({ over: Object.entries(ENTRY).map(([id, p], i) => { const [x, y] = zt(p, ZE); return pinAt(x, y, AR5[i]); }).join('') }, ZE);
    if (!plain) s += hots('isEntry');
    return wrap('خريطة قارة إفريقيا وبجوارها شبه الجزيرة العربية عليها أربعة دبابيس حمراء مرقمة ومصر ملونة بالبرتقالي', s, plain);
  }
  function isConquest(q) {
    const plain = planeOf(q);
    let over = Object.entries(CONQ).map(([id, p], i) => { const [x, y] = zt(p, ZQ); return pinAt(x, y, AR5[i]); }).join('');
    let s = zbase({ over }, ZQ);
    if (!plain) s += hots('isConquest');
    return wrap('خريطة مكبرة لشمال إفريقيا ومصر عليها خمسة دبابيس حمراء مرقمة من الشرق إلى الغرب', s, plain);
  }
  function isCountries(q) {
    const plain = planeOf(q); let s = base({ egypt: true });
    Object.values(CTRY).forEach(p => { const [x, y] = pt(p); s += dotAt(x, y); });
    if (!plain) s += hots('isCountries');
    return wrap('خريطة قارة إفريقيا عليها ست نقاط حمراء بلا أسماء ومصر ملونة بالبرتقالي', s, plain);
  }
  /* isPlain: الخرائط بلا أسئلة للمشاهد في اللعبة. show: ['entry'] | ['conquest'] | ['countries'] */
  function isPlain(q) {
    const pic = (q && q.pic) || {}, show = pic.show || [];
    if (show.includes('conquest')) return isConquest({ pic: { plain: !!pic.plain } });
    if (show.includes('entry')) return isEntry({ pic: { plain: !!pic.plain } });
    if (show.includes('countries')) return isCountries({ pic: { plain: !!pic.plain } });
    return wrap('خريطة قارة إفريقيا', base({ egypt: true }), !!pic.plain);
  }

  window.AF4 = { W, H, ringDefs, RN };
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { s6Photo, isEntry, isConquest, isCountries, isPlain });
})();
