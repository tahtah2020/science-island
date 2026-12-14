/* الصف الأول الإعدادي · الدراسات الاجتماعية · الوحدة الأولى «الملامح الطبيعية لقارة إفريقيا وحضاراتها القديمة» · رسوم الأسئلة.
   الملف قائم بذاته (common.js يحمّل ملف art واحدًا لكل وحدة). لا شيء منقول من كتاب المدرسة: خريطة إفريقيا هنا رسم مبسط من نقاط طول وعرض تقريبية
   (تكفي لأن يجد الطفل بحرًا أو مضيقًا أو هضبة أو جبلًا، وليست خريطة مساحية).
   s6Photo   صور مولدة آليًا في studies/assets/sp1_*.webp: q.pic = { src: [...], label }
   خرائط الضغط (tap):
     afSeas    ids afMed · afRed · afAtl · afInd                       البحار والمحيطات حول القارة، لا اسم مكتوب
     afStraits ids afGib · afMandeb · afMoz · afSuez                   أربع دوائر حمراء مرقمة
     afLines   ids afEq · afCancer · afCapr                            ثلاث دوائر عرض بخطوط ملونة، لا اسم مكتوب
     afPlat    ids afPNorth · afPHab · afPLakes · afPSouth             أربع هضاب بألوان مختلفة
     afMounts  ids afAtlas · afRedMts · afKili · afDrak                أربعة أماكن جبلية بمثلثات بنية
     afNile    ids afVic · afBlueN · afWhiteN · afAtbara               حوض النيل: بحيرة كبيرة وثلاثة روافد بألوان مختلفة
     afCivs    ids afEgy · afKush · afAksum · afCarth                  أربعة دبابيس حمراء
   رسم فقط (fig): afMark  q.pic.mark = معرّف من FEAT أو 'egypt' أو 'madag' → علامة «؟» على مكان واحد؛ q.pic.show = طبقات إضافية ('nile','rivers','mts')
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
      const id = 'sp1p' + (++uid), x = gx * i + gx / 2 - size / 2, y = (h - size) / 2;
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
  const BLUE = [[32.5, 15.6], [33.6, 13.6], [35, 11.6], [36.5, 10.6], [37.4, 11.6]];
  const ATBARA = [[34, 17.6], [35.5, 15.6], [36.6, 13.8]];
  const SOBAT = [[31.6, 9.4], [33.4, 8.6], [34.6, 8.3]];
  const NIGER = [[-10, 10.5], [-4, 13.5], [0, 16.5], [4, 13], [6.5, 8], [6.2, 4.6]];
  const CONGO = [[25, -10], [25.5, 0], [20, 2], [16, 0], [15.5, -4.3], [12.3, -6]];
  const ZAMBEZI = [[23, -13], [25, -17.8], [30, -16], [35.7, -18.5]];
  const RIFT = [[40.5, 13.5], [39.5, 9.5], [37.5, 5.5], [36.2, 1.5], [35.7, -3], [35, -8], [34.4, -12.5]];
  const LINES = { afEq: [0, '#e0307a'], afCancer: [23.5, '#2e9e6b'], afCapr: [-23.5, '#6a4bc4'] };
  /* أماكن مسماة: [طول، عرض] */
  const FEAT = {
    afGib: [-5.6, 36], afMandeb: [43.4, 12.6], afMoz: [41, -17.5], afSuez: [32.4, 30.4],
    afMed: [16, 35.3], afRed: [38.3, 20.2], afAtl: [-11, -4], afInd: [49, -6],
    afEgy: [30.5, 27], afKush: [32.3, 18.6], afAksum: [38.7, 14.1], afCarth: [10.3, 36.8],
    afVic: [33, -1.1], afTana: [37.3, 12], afSiwa: [25.5, 29.2], afKili: [37.4, -3.1], afKenya: [37.3, -0.2],
    afUwein: [25, 22], afToubkal: [-7.9, 31.1], afShayeb: [33.4, 27.1], afMadag: [46.8, -19.5], afComoros: [43.5, -11.8],
    afSahara: [6, 23], afRift: [37.6, 5.4], afAden: [47, 13]
  };
  const NAME = {
    afMed: 'مسطح مائي في الشمال', afRed: 'مسطح مائي في الشمال الشرقي', afAtl: 'مسطح مائي في الغرب', afInd: 'مسطح مائي في الشرق',
    afGib: 'الدائرة رقم ١', afMandeb: 'الدائرة رقم ٢', afMoz: 'الدائرة رقم ٣', afSuez: 'الدائرة رقم ٤',
    afEq: 'الخط الأحمر', afCancer: 'الخط الأخضر', afCapr: 'الخط البنفسجي',
    afPNorth: 'المنطقة الصفراء', afPHab: 'المنطقة البرتقالية', afPLakes: 'المنطقة الوردية', afPSouth: 'المنطقة البنية',
    afAtlas: 'جبال الشمال الغربي', afRedMts: 'جبال الشمال الشرقي', afKili: 'جبل في الوسط الشرقي', afDrak: 'جبال الجنوب الشرقي',
    afVic: 'البحيرة الكبيرة', afBlueN: 'الرافد الأزرق', afWhiteN: 'الرافد الأبيض', afAtbara: 'الرافد البني',
    afEgy: 'الدبوس رقم ١', afKush: 'الدبوس رقم ٢', afAksum: 'الدبوس رقم ٣', afCarth: 'الدبوس رقم ٤'
  };
  const PLAT = {
    afPNorth: ['#f6d36b', [[-10, 31], [-13, 21], [-12, 16], [-2, 15], [8, 14], [20, 15], [30, 17], [33, 20], [32, 28], [25, 31], [15, 31], [5, 33], [-3, 34]]],
    afPHab: ['#f09a5c', [[35.5, 14], [36, 9], [37, 5.5], [40, 4.5], [43, 6], [42.5, 10], [40, 13.5], [37.5, 15]]],
    afPLakes: ['#e98fb0', [[29, 3], [29.5, -3], [31, -6], [35, -6], [37.5, -3], [37.3, 2], [34.5, 4]]],
    afPSouth: ['#c99a6b', [[15, -18], [20, -14], [27, -13], [33, -15], [34, -20], [31.5, -26], [29, -30], [22, -31], [17, -27]]]
  };
  const MTS = {
    afAtlas: [[-7.9, 31.1], [-5, 32.6], [-2, 33.8], [1.5, 35], [5, 35.6], [8.5, 35.6]],
    afRedMts: [[33.4, 27.1], [34.8, 24.5], [36.3, 21.5], [37.6, 18.5], [38.6, 16]],
    afKili: [[37.4, -3.1], [37.3, -0.2]],
    afDrak: [[28.5, -30], [29.6, -28.6], [30.6, -26.5]]
  };

  const SEA = '#cfe8f6', LAND = '#f4e2b3', OTHERC = '#e6e3d8';
  const NORTH = () => `<g transform="translate(${W - 26} 34)"><path d="M0 -14 L5 4 L0 0 L-5 4Z" fill="${INK}"/>${txt(0, 15, 'ش', { fs: 9 })}</g>`;
  function base(o = {}) {
    const cid = 'afClip' + (++uid);
    let s = `<defs><clipPath id="${cid}"><rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6"/></clipPath></defs>`;
    s += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6" fill="${SEA}" stroke="#3a5c75" stroke-width="2"/><g clip-path="url(#${cid})">`;
    OTHER.forEach(p => { s += `<path d="${P(p)}" fill="${OTHERC}" stroke="#cfcabb" stroke-width=".8" stroke-linejoin="round"/>`; });
    s += `<path d="${P(AFRICA)}" fill="${LAND}" stroke="#a9874a" stroke-width="1.4" stroke-linejoin="round"/>`;
    s += `<path d="${P(SINAI)}" fill="${o.egypt ? '#f7a35c' : LAND}" stroke="#a9874a" stroke-width="1.2" stroke-linejoin="round"/>`;
    s += `<path d="${P(MADAG)}" fill="${LAND}" stroke="#a9874a" stroke-width="1.2" stroke-linejoin="round"/>`;
    [[43.3, -11.7], [44.4, -12.2], [43.75, -12.3]].forEach(p => { const [x, y] = pt(p); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.6" fill="${LAND}" stroke="#a9874a" stroke-width=".7"/>`; });
    if (o.egypt) s += `<path d="${P(EGYPT)}" fill="#f7a35c" stroke="#c0622a" stroke-width="1.4" stroke-linejoin="round"/>`;
    s += o.under || '';
    if (o.rivers) [NIGER, CONGO, ZAMBEZI].forEach(r => { s += `<path d="${PL(r)}" fill="none" stroke="#3b8fd0" stroke-width="1.6" stroke-linecap="round"/>`; });
    if (o.nile !== false) {
      s += `<path d="${PL(NILE.concat(WHITE.slice(1)))}" fill="none" stroke="#3b8fd0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<path d="${PL(BLUE)}" fill="none" stroke="#3b8fd0" stroke-width="1.6" stroke-linecap="round"/>`;
      const [vx, vy] = pt(FEAT.afVic); s += `<ellipse cx="${f1(vx)}" cy="${f1(vy)}" rx="7" ry="6" fill="#7cc2ee" stroke="#3b8fd0"/>`;
      const [tx, ty] = pt(FEAT.afTana); s += `<circle cx="${f1(tx)}" cy="${f1(ty)}" r="2.6" fill="#7cc2ee" stroke="#3b8fd0"/>`;
    }
    if (o.lines) Object.entries(LINES).forEach(([id, [la, c]]) => { s += `<line x1="6" x2="${W - 6}" y1="${f1(my(la))}" y2="${f1(my(la))}" stroke="${c}" stroke-width="2" stroke-dasharray="6 4"/>`; });
    s += o.over || '';
    s += '</g>';
    /* سهم الشمال */
    if (!o.noNorth) s += NORTH();
    return s;
  }
  const tri = (lo, la, r = 5, c = '#8a5a2b') => { const [x, y] = pt([lo, la]); return `<path d="M${f1(x - r)} ${f1(y + r * .8)} L${f1(x)} ${f1(y - r)} L${f1(x + r)} ${f1(y + r * .8)}Z" fill="${c}" stroke="#5b3a1a" stroke-width=".8"/>`; };
  const pin = (lo, la, n) => { const [x, y] = pt([lo, la]); return `<path d="M${f1(x)} ${f1(y)} C${f1(x - 7)} ${f1(y - 9)} ${f1(x - 7)} ${f1(y - 18)} ${f1(x)} ${f1(y - 18)} C${f1(x + 7)} ${f1(y - 18)} ${f1(x + 7)} ${f1(y - 9)} ${f1(x)} ${f1(y)}Z" fill="#e0307a" stroke="#fff" stroke-width="1.2"/>` + (n ? txt(x, y - 9.5, n, { fs: 8.5, fill: '#fff' }).replace('stroke="#fff"', 'stroke="none"') : ''); };
  const mtsMarks = () => Object.values(MTS).map(arr => arr.map(p => tri(p[0], p[1])).join('')).join('');
  const num = (x, y, n) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="#fff" stroke="#e0307a" stroke-width="1.6"/>` + txt(x, y + 3.4, n, { fs: 9, fill: '#e0307a' }).replace('stroke="#fff"', 'stroke="none"');
  const AR = ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨'];
  const planeOf = q => !!(q && q.pic && q.pic.plain);
  const centroid = pts => { const xs = pts.map(pt); return [xs.reduce((a, p) => a + p[0], 0) / xs.length, xs.reduce((a, p) => a + p[1], 0) / xs.length]; };

  /* afNile مكبرة على حوض النيل: تحويل (Z) يطبق على الخريطة وحلقاتها */
  const ZS = 2.05, ZX = 160 - ZS * mx(32.5), ZY = 166 - ZS * my(13.5);
  const zp = ([x, y]) => [ZX + ZS * x, ZY + ZS * y];
  /* حلقات الضغط لكل خريطة: id → [cx, cy, rx, ry] (تستعملها أسئلة الضغط واللعبة) */
  function ringDefs(name) {
    const R = {};
    if (name === 'afSeas') ['afMed', 'afRed', 'afAtl', 'afInd'].forEach(id => { const [x, y] = pt(FEAT[id]); R[id] = id === 'afRed' ? [x, y, 10, 22] : [x, y, 26, 20]; });
    if (name === 'afStraits') ['afGib', 'afMandeb', 'afMoz', 'afSuez'].forEach(id => { const [x, y] = pt(FEAT[id]); R[id] = [x + 4, y - 4, 16, 16]; });
    if (name === 'afLines') Object.keys(LINES).forEach(id => { R[id] = [W / 2, my(LINES[id][0]), W / 2 - 10, 9]; });
    if (name === 'afPlat') Object.entries(PLAT).forEach(([id, [, p]]) => { const [x, y] = centroid(p); R[id] = id === 'afPNorth' ? [x, y, 70, 34] : id === 'afPSouth' ? [x, y, 30, 26] : [x, y, 16, 16]; });
    if (name === 'afMounts') Object.entries(MTS).forEach(([id, p]) => { const [x, y] = centroid(p); R[id] = id === 'afAtlas' ? [x, y, 34, 16] : id === 'afRedMts' ? [x, y, 16, 30] : [x, y, 14, 18]; });
    if (name === 'afNile') { const z = a => zp(pt(a)); R.afVic = [...z(FEAT.afVic), 26, 22]; R.afBlueN = [...z([35, 11.6]), 26, 20]; R.afWhiteN = [...z([31.9, 6]), 18, 34]; R.afAtbara = [...z([35.4, 15.8]), 20, 16]; }
    if (name === 'afCivs') ['afEgy', 'afKush', 'afAksum', 'afCarth'].forEach(id => { const [x, y] = pt(FEAT[id]); R[id] = [x, y - 9, 13, 13]; });
    return R;
  }
  const hots = name => Object.entries(ringDefs(name)).map(([id, r]) => hot(id, NAME[id], name === 'afLines' ? `<rect class="ring" x="8" y="${f1(r[1] - 9)}" width="${W - 16}" height="18" rx="9"/>` : ringEl(...r))).join('');

  function afSeas(q) {
    const plain = planeOf(q); let s = base();
    if (!plain) s += hots('afSeas');
    return wrap('خريطة قارة إفريقيا والمسطحات المائية حولها بلا أسماء', s, plain);
  }
  function afStraits(q) {
    const plain = planeOf(q); let s = base();
    ['afGib', 'afMandeb', 'afMoz', 'afSuez'].forEach((id, i) => { const [x, y] = pt(FEAT[id]); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="none" stroke="#e0307a" stroke-width="2"/>` + num(x + 10, y - 10, AR[i]); });
    if (!plain) s += hots('afStraits');
    return wrap('خريطة قارة إفريقيا عليها أربع دوائر حمراء مرقمة على ممرات مائية', s, plain);
  }
  function afLines(q) {
    const plain = planeOf(q); let s = base({ lines: true });
    if (!plain) s += hots('afLines');
    return wrap('خريطة قارة إفريقيا عليها ثلاثة خطوط عرض ملونة بلا أسماء', s, plain);
  }
  function afPlat(q) {
    const plain = planeOf(q);
    const under = Object.values(PLAT).map(([c, p]) => `<path d="${P(p)}" fill="${c}" opacity=".85" stroke="#fff" stroke-width="1"/>`).join('');
    let s = base({ under });
    if (!plain) s += hots('afPlat');
    return wrap('خريطة قارة إفريقيا عليها أربع هضاب بأربعة ألوان بلا أسماء', s, plain);
  }
  function afMounts(q) {
    const plain = planeOf(q); let s = base({ over: mtsMarks() });
    if (!plain) s += hots('afMounts');
    return wrap('خريطة قارة إفريقيا عليها أربعة أماكن جبلية بمثلثات بنية بلا أسماء', s, plain);
  }
  function afNile(q) {
    const plain = planeOf(q);
    let over = `<path d="${PL(BLUE)}" fill="none" stroke="#1f5fd6" stroke-width="3.2" stroke-linecap="round"/>`
      + `<path d="${PL(WHITE)}" fill="none" stroke="#9fb7c8" stroke-width="3.2" stroke-linecap="round"/>`
      + `<path d="${PL(ATBARA)}" fill="none" stroke="#a0662d" stroke-width="3" stroke-linecap="round"/>`
      + `<path d="${PL(SOBAT)}" fill="none" stroke="#3b8fd0" stroke-width="1.6" stroke-linecap="round"/>`;
    const [vx, vy] = pt(FEAT.afVic); over += `<ellipse cx="${f1(vx)}" cy="${f1(vy)}" rx="9" ry="7.5" fill="#7cc2ee" stroke="#1f5fd6" stroke-width="1.4"/>`;
    const cz = 'afZ' + (++uid);
    let s = `<defs><clipPath id="${cz}"><rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6"/></clipPath></defs><rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6" fill="${SEA}"/><g clip-path="url(#${cz})"><g transform="translate(${f1(ZX)} ${f1(ZY)}) scale(${ZS})">${base({ over, noNorth: true })}</g></g><rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6" fill="none" stroke="#3a5c75" stroke-width="2"/>` + NORTH();
    if (!plain) s += hots('afNile');
    return wrap('خريطة حوض نهر النيل عليها روافده بألوان مختلفة وبحيرة كبيرة في الجنوب', s, plain);
  }
  function afCivs(q) {
    const plain = planeOf(q); let s = base();
    ['afEgy', 'afKush', 'afAksum', 'afCarth'].forEach((id, i) => { s += pin(...FEAT[id], AR[i]); });
    if (!plain) s += hots('afCivs');
    return wrap('خريطة قارة إفريقيا عليها أربعة دبابيس حمراء مرقمة', s, plain);
  }
  /* afMark: علامة «؟» على مكان واحد. mark: معرّف من FEAT أو من MTS أو PLAT، أو 'egypt' (تُلوَّن مصر)، أو 'madag'. show: ['rivers','mts','lines'] */
  function afMark(q) {
    const pic = (q && q.pic) || {}, plain = !!pic.plain, m = pic.mark, show = pic.show || [];
    let over = show.includes('mts') ? mtsMarks() : '';
    let under = '';
    if (PLAT[m]) under += `<path d="${P(PLAT[m][1])}" fill="${PLAT[m][0]}" opacity=".9" stroke="#fff"/>`;
    let s0 = base({ egypt: m === 'egypt', rivers: show.includes('rivers'), lines: show.includes('lines'), under, over });
    let at = FEAT[m] ? pt(FEAT[m]) : MTS[m] ? centroid(MTS[m]) : PLAT[m] ? centroid(PLAT[m][1]) : m === 'egypt' ? pt([30, 27]) : m === 'madag' ? pt(FEAT.afMadag) : m === 'rift' ? pt(FEAT.afRift) : null;
    if (m === 'rift') s0 += `<path d="${PL(RIFT)}" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="5 3" stroke-linecap="round"/>`;
    if (MTS[m] && !show.includes('mts')) s0 += MTS[m].map(p => tri(p[0], p[1], 6)).join('');
    if (at) s0 += `<circle cx="${f1(at[0])}" cy="${f1(at[1])}" r="11" fill="none" stroke="#e0307a" stroke-width="2.4"/>` + `<circle cx="${f1(at[0] + 13)}" cy="${f1(at[1] - 13)}" r="8" fill="#e0307a"/>` + txt(at[0] + 13, at[1] - 9.6, '؟', { fs: 11, fill: '#fff' }).replace('stroke="#fff"', 'stroke="none"');
    return wrap(pic.label || 'خريطة قارة إفريقيا عليها علامة استفهام حمراء على مكان واحد', s0, plain);
  }
  /* afPlain: خريطة بلا أسئلة (للمشاهد في اللعبة) */
  function afPlain(q) { const pic = (q && q.pic) || {}; return wrap('خريطة قارة إفريقيا', base({ rivers: !!pic.rivers, over: pic.mts ? mtsMarks() : '' }), !!pic.plain); }

  window.AF1 = { W, H, ringDefs, NAME };
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { s6Photo, afSeas, afStraits, afLines, afPlat, afMounts, afNile, afCivs, afMark, afPlain });
})();
