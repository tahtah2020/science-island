/* الصف الأول الإعدادي · الدراسات الاجتماعية · الوحدة الثالثة «النظم البيئية في قارة إفريقيا» · رسوم الأسئلة.
   الملف قائم بذاته (common.js يحمّل ملف art واحدًا لكل وحدة). لا شيء منقول من كتاب المدرسة: خريطة إفريقيا رسم مبسط من نقاط طول وعرض تقريبية، ومناطق النظم رسم تقريبي
   يكفي لأن يعرف الطفل أين ينتشر كل نظام (وليست خريطة مساحية). لا أسماء مكتوبة على الخرائط إلا قيم دوائر العرض في ecoBands.
   s6Photo   صور مولدة آليًا في studies/assets/sp1c_*.webp: q.pic = { src: [...], label }
   خرائط الضغط (tap):
     ecoZones  ids ezRain · ezSav · ezDes · ezMed · ezSteppe     خمس مناطق بألوان مختلفة: الغابات المدارية المطيرة، السافانا، الصحاري الحارة، غابات البحر المتوسط، الاستبس
     ecoBands  ids bdEq · bdSavN · bdSavS · bdDesN · bdDesS      نطاقات بين دوائر العرض ±10° و±18° و±30° (قيم الدوائر مكتوبة على الحافة)
     aqRivers  ids aqNile · aqCongo · aqNiger · aqZambezi        أربعة أنهار بألوان مختلفة
     aqLakes   ids aqVic · aqTang · aqChad                       ثلاث بحيرات زرقاء
     aqCoast   ids aqWest · aqRed · aqEast · aqMadag             أربعة دبابيس مرقمة على السواحل (مصر ملونة)
   رسم فقط (fig): ecoPlain  q.pic.show = ['zones'] أو ['rivers'] ... خريطة بلا أسئلة للمشاهد في اللعبة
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
  const NILE = [[31.2, 31.4], [31.1, 30.1], [30.8, 28.5], [31.1, 27.2], [32.8, 25.6], [32.9, 24.1], [31.6, 22.2], [30.6, 20.6], [31.5, 18.5], [33.4, 17.7], [32.5, 15.6]];
  const WHITE = [[32.5, 15.6], [32.6, 10.8], [31.5, 9.3], [31.7, 5.5], [32.3, 3.5], [32.9, 1.6], [33.2, 0.4]];
  const NIGER = [[-10, 10.5], [-4, 13.5], [0, 16.5], [4, 13], [6.5, 8], [6.2, 4.6]];
  const CONGO = [[25, -10], [25.5, 0], [20, 2], [16, 0], [15.5, -4.3], [12.3, -6]];
  const ZAMBEZI = [[23, -13], [25, -17.8], [30, -16], [35.7, -18.5]];
  const LAKES = {
    aqVic: [33, -1.1, 8, 7],        /* مركز، نصف قطر بالبكسل */
    aqChad: [14, 13.2, 5.5, 4.5]
  };
  const TANG = [[29.2, -3.4], [29.6, -5], [30.1, -6.8], [30.6, -8.8], [31, -8.5], [30.7, -6.5], [30.3, -4.5], [29.7, -3.2]];
  /* مناطق النظم البيئية (رسم تقريبي): كل منطقة قائمة من المضلعات */
  const ZONES = {
    ezRain: ['#e98fb0', [
      [[9.5, 4.2], [12, 2.8], [17, 4], [22, 4.8], [27, 4.2], [30, 2], [30.5, -2.5], [28, -5.5], [23.5, -5.5], [19, -4.5], [16, -6], [12.5, -5.5], [11, -3], [9.5, 0]],
      [[-13, 8], [-8, 5], [-3, 4.8], [2, 6], [5, 5.8], [8, 4.8], [9.5, 4.2], [8.2, 6.6], [3, 7.6], [-3, 7.6], [-9, 8.6]],
      [[49.3, -12.5], [50.3, -15.5], [49.6, -17.8], [48.5, -21], [47.6, -24.4], [48.3, -21], [48.9, -17], [48.7, -14]]]],
    ezSav: ['#f6d36b', [
      [[-17, 15.2], [-8, 15.5], [0, 15], [10, 14], [20, 13.6], [30, 14], [36, 13], [38, 10], [34, 8], [28, 5.6], [24, 5.2], [18, 4.6], [12, 3.6], [9.5, 6], [3, 8.2], [-3, 8.2], [-9, 9], [-14, 10.5]],
      [[12.5, -5.8], [16, -6.2], [19, -4.8], [24, -5.8], [28, -6], [30.5, -3], [34, -4], [39, -5], [40.2, -10], [38, -17], [33, -21], [28, -22], [22, -20], [17, -18], [13, -14]]]],
    ezDes: ['#f09a5c', [
      [[-17, 21], [-13, 27.5], [-10, 30], [-5, 30.5], [0, 31], [9, 32], [11, 33], [15, 32], [20, 31], [25, 31.5], [32, 31], [34, 29], [37, 22], [36, 18], [30, 16.5], [20, 15.8], [10, 15.2], [0, 15.6], [-10, 16], [-17, 16.5]],
      [[12, -17], [14, -22], [15, -27], [17.5, -29], [20, -27], [24, -24], [25.5, -20], [21, -18], [16, -17.4]]]],
    ezMed: ['#4fb39a', [
      [[-9.5, 32.5], [-6, 35.7], [-1, 35.5], [3, 36.7], [9.5, 37.2], [10.2, 35.6], [7, 35.2], [3, 34.2], [-3, 34.4], [-7.5, 33.2]],
      [[18.2, -33.4], [20, -34.6], [23.5, -34], [20.5, -32.4]]]],
    ezSteppe: ['#c9b6e4', [
      [[25.8, -28.5], [29.2, -28.2], [30.2, -30], [27.4, -31.6], [24.2, -30]]]]
  };
  const ZNAME = { ezRain: 'المنطقة الوردية', ezSav: 'المنطقة الصفراء', ezDes: 'المنطقة البرتقالية', ezMed: 'المنطقة الفيروزية', ezSteppe: 'المنطقة البنفسجية' };
  const BANDS = { bdEq: [-10, 10, '#e98fb0'], bdSavN: [10, 18, '#f6d36b'], bdSavS: [-18, -10, '#f6d36b'], bdDesN: [18, 30, '#f09a5c'], bdDesS: [-30, -18, '#f09a5c'] };
  const BNAME = { bdEq: 'النطاق الوردي في الوسط', bdSavN: 'النطاق الأصفر الشمالي', bdSavS: 'النطاق الأصفر الجنوبي', bdDesN: 'النطاق البرتقالي الشمالي', bdDesS: 'النطاق البرتقالي الجنوبي' };
  const RNAME = { aqNile: 'النهر الأزرق الغامق', aqCongo: 'النهر البنفسجي', aqNiger: 'النهر البرتقالي', aqZambezi: 'النهر الأخضر' };
  const LNAME = { aqVic: 'البحيرة رقم ١', aqTang: 'البحيرة رقم ٢', aqChad: 'البحيرة رقم ٣' };
  const CNAME = { aqWest: 'الدبوس رقم ١', aqRed: 'الدبوس رقم ٢', aqEast: 'الدبوس رقم ٣', aqMadag: 'الدبوس رقم ٤' };
  const COAST = { aqWest: [-13.5, 8.8], aqRed: [35.2, 23.2], aqEast: [40.2, -7], aqMadag: [49.4, -17] };
  const RCOL = { aqNile: '#1f5fd6', aqCongo: '#8a4bd0', aqNiger: '#e07a1f', aqZambezi: '#2e9e6b' };
  const RLINE = { aqNile: NILE.concat(WHITE.slice(1)), aqCongo: CONGO, aqNiger: NIGER, aqZambezi: ZAMBEZI };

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
  const zonesLayer = ids => ids.map(id => ZONES[id][1].map(p => `<path d="${P(p)}" fill="${ZONES[id][0]}" opacity=".92" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>`).join('')).join('');
  const riversLayer = ids => ids.map(id => `<path d="${PL(RLINE[id])}" fill="none" stroke="${RCOL[id]}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const lakesLayer = (o = {}) => {
    let s = '';
    ['aqVic', 'aqChad'].forEach(id => { const [lo, la, rx, ry] = LAKES[id]; const [x, y] = pt([lo, la]); s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="#4aa3e8" stroke="#1f5fd6" stroke-width="1.4"/>`; });
    s += `<path d="${P(TANG)}" fill="#4aa3e8" stroke="#1f5fd6" stroke-width="1.4" stroke-linejoin="round"/>`;
    return s;
  };
  const pin = (lo, la, n) => { const [x, y] = pt([lo, la]); return `<path d="M${f1(x)} ${f1(y)} C${f1(x - 7)} ${f1(y - 9)} ${f1(x - 7)} ${f1(y - 18)} ${f1(x)} ${f1(y - 18)} C${f1(x + 7)} ${f1(y - 18)} ${f1(x + 7)} ${f1(y - 9)} ${f1(x)} ${f1(y)}Z" fill="#e0307a" stroke="#fff" stroke-width="1.2"/>` + (n ? txt(x, y - 9.5, n, { fs: 8.5, fill: '#fff' }).replace('stroke="#fff"', 'stroke="none"') : ''); };
  const AR = ['١', '٢', '٣', '٤'];
  const planeOf = q => !!(q && q.pic && q.pic.plain);
  const centroid = pts => { const xs = pts.map(pt); return [xs.reduce((a, p) => a + p[0], 0) / xs.length, xs.reduce((a, p) => a + p[1], 0) / xs.length]; };

  /* حلقات الضغط لكل خريطة: id → قائمة من [cx, cy, rx, ry] أو ['r', x, y, w, h] للمستطيلات (تستعملها أسئلة الضغط واللعبة) */
  function ringDefs(name) {
    const R = {};
    if (name === 'ecoZones') {
      R.ezRain = [[...pt([20, 0]), 36, 24]];
      R.ezSav = [[...pt([8, 12]), 70, 14], [...pt([33, -12]), 22, 40]];
      R.ezDes = [[...pt([8, 24]), 70, 24]];
      R.ezMed = [[...pt([-1, 35]), 36, 12]];
      R.ezSteppe = [[...pt([27.5, -29.6]), 15, 12]];
    }
    if (name === 'ecoBands') Object.entries(BANDS).forEach(([id, [a, b]]) => { R[id] = [['r', 8, my(b), W - 16, my(a) - my(b)]]; });
    if (name === 'aqRivers') {
      R.aqNile = [[...pt([32, 22]), 12, 38]]; R.aqCongo = [[...pt([19, -3]), 28, 26]];
      R.aqNiger = [[...pt([-2, 11.5]), 30, 20]]; R.aqZambezi = [[...pt([29, -16.5]), 28, 14]];
    }
    if (name === 'aqLakes') { R.aqVic = [[...pt([33, -1.1]), 14, 13]]; R.aqTang = [[...pt([30.2, -6.1]), 10, 22]]; R.aqChad = [[...pt([14, 13.2]), 11, 10]]; }
    if (name === 'aqCoast') Object.entries(COAST).forEach(([id, [lo, la]]) => { const [x, y] = pt([lo, la]); R[id] = [[x, y - 9, 13, 13]]; });
    return R;
  }
  const RN = { ecoZones: ZNAME, ecoBands: BNAME, aqRivers: RNAME, aqLakes: LNAME, aqCoast: CNAME };
  const ringShape = r => r[0] === 'r' ? `<rect class="ring" x="${f1(r[1])}" y="${f1(r[2])}" width="${f1(r[3])}" height="${f1(r[4])}" rx="8"/>` : ringEl(...r);
  const hots = name => Object.entries(ringDefs(name)).map(([id, rs]) => hot(id, RN[name][id], rs.map(ringShape).join(''))).join('');

  function ecoZones(q) {
    const plain = planeOf(q); let s = base({ under: zonesLayer(Object.keys(ZONES)) });
    if (!plain) s += hots('ecoZones');
    return wrap('خريطة قارة إفريقيا عليها خمس مناطق بخمسة ألوان مختلفة بلا أسماء', s, plain);
  }
  function ecoBands(q) {
    const plain = planeOf(q);
    let under = Object.entries(BANDS).map(([id, [a, b, c]]) => `<rect x="6" y="${f1(my(b))}" width="${W - 12}" height="${f1(my(a) - my(b))}" fill="${c}" opacity=".42"/>`).join('');
    let over = [-30, -18, -10, 10, 18, 30].map(la => `<line x1="6" x2="${W - 6}" y1="${f1(my(la))}" y2="${f1(my(la))}" stroke="#3a5c75" stroke-width="1.2" stroke-dasharray="5 4"/>`).join('');
    over += [-30, -18, -10, 10, 18, 30].map(la => txt(28, my(la) - 2, `${String(Math.abs(la)).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])}° ${la > 0 ? 'ش' : 'ج'}`, { fs: 8.5 })).join('');
    let s = base({ under, over });
    if (!plain) s += hots('ecoBands');
    return wrap('خريطة قارة إفريقيا مقسمة إلى نطاقات أفقية بين دوائر العرض المكتوبة قيمها', s, plain);
  }
  function aqRivers(q) {
    const plain = planeOf(q); let s = base({ over: riversLayer(['aqNile', 'aqCongo', 'aqNiger', 'aqZambezi']) });
    if (!plain) s += hots('aqRivers');
    return wrap('خريطة قارة إفريقيا عليها أربعة أنهار بأربعة ألوان بلا أسماء', s, plain);
  }
  function aqLakes(q) {
    const plain = planeOf(q); let s = base({ over: lakesLayer() });
    if (!plain) s += hots('aqLakes');
    return wrap('خريطة قارة إفريقيا عليها ثلاث بحيرات زرقاء بلا أسماء', s, plain);
  }
  function aqCoast(q) {
    const plain = planeOf(q); let s = base({ egypt: true });
    Object.entries(COAST).forEach(([id, [lo, la]], i) => { s += pin(lo, la, AR[i]); });
    if (!plain) s += hots('aqCoast');
    return wrap('خريطة قارة إفريقيا عليها أربعة دبابيس حمراء مرقمة على السواحل ومصر ملونة بالبرتقالي', s, plain);
  }
  /* ecoPlain: خريطة بلا أسئلة للمشاهد في اللعبة. show: ['zones','rivers','lakes'] */
  function ecoPlain(q) {
    const pic = (q && q.pic) || {}, show = pic.show || [];
    const under = show.includes('zones') ? zonesLayer(Object.keys(ZONES)) : '';
    const over = (show.includes('rivers') ? riversLayer(['aqNile', 'aqCongo', 'aqNiger', 'aqZambezi']) : '') + (show.includes('lakes') ? lakesLayer() : '');
    return wrap('خريطة قارة إفريقيا', base({ under, over }), !!pic.plain);
  }

  window.AF3 = { W, H, ringDefs, RN };
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { s6Photo, ecoZones, ecoBands, aqRivers, aqLakes, aqCoast, ecoPlain });
})();
