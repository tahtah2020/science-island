/* الصف الثاني الإعدادي · الدراسات الاجتماعية · الوحدة الثانية «الحضارات القديمة في قارة آسيا وعلاقتها بمصر» · رسوم الأسئلة.
   الملف قائم بذاته (common.js يحمّل ملف art واحدًا لكل وحدة). لا شيء منقول من كتاب المدرسة: الخرائط هنا رسوم مبسطة من نقاط تقريبية
   (تكفي لتحديد مكان حضارة أو مدينة، وليست خرائط مساحية).
   s6Photo   صور مولدة آليًا في studies/assets/sp2_*.webp: q.pic = { src: [...], label }
   خرائط الضغط (tap)، كلها بدوائر مرقمة بلا أسماء:
     acSites   ids acChina · acIndia · acMeso · acYemen · acPhoen          مراكز خمس حضارات على خريطة آسيا
     acIraq    ids acAshur · acAkkad · acBabylon · acUr                    مدن بلاد العراق القديم (رسم مبسط: النهران والخليج)
     acYemenM  ids acQarnaw · acMarib · acShabwa · acZafar · acAden        مدن اليمن القديم (رسم مبسط: البحر الأحمر وخليج عدن)
     acIslam   ids acMedina · acDamascus · acBaghdad · acAndalus           مراكز الحضارة الإسلامية على خريطة آسيا وأوروبا
   رسم فقط (fig): acMark  q.pic.mark = معرّف من FEAT → علامة «؟»؛ q.pic.show = ['silk'] (طريقا الحرير البري والبحري) أو ['rivers']
                  acPlain الخريطة بلا أسئلة (للمشاهد في اللعبة؛ q.pic.show نفسها)
   كل رسم يقبل q.pic.plain (الرسم الداخلي فقط للألعاب). الوصف الصوتي يصف الرسم ولا يذكر الإجابة. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const INK = '#1f3d57', FONT = 'Cairo, Nunito, sans-serif';
  const txt = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" direction="${o.dir || 'ltr'}" font-family="${FONT}" font-size="${o.fs || 10}" font-weight="${o.w || 800}" fill="${o.fill || INK}" stroke="${o.stroke || '#fff'}" stroke-width="${o.sw === undefined ? 2.6 : o.sw}" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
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
      const id = 'sp2p' + (++uid), x = gx * i + gx / 2 - size / 2, y = (h - size) / 2;
      defs += `<clipPath id="${id}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20"/></clipPath>`;
      s += `<image href="${IMG(f)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
        + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20" fill="none" stroke="#d8c9a6" stroke-width="2"/>`;
    });
    const inner = `<defs>${defs}</defs>${s}`;
    return (q && q.pic && q.pic.plain) ? inner
      : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((q && q.pic && q.pic.label) || 'صورة للسؤال')}">${inner}</svg>`;
  }

  /* ===== خريطة آسيا وأوروبا (388 × 190): خط طول -14..192، دائرة عرض 78..-16 ===== */
  const W = 388, H = 190, K = 1.8;
  const mx = lon => 8 + (lon + 14) * K, my = lat => 8 + (78 - lat) * K;
  const pt = ([lo, la]) => [mx(lo), my(la)];
  const P = pts => pts.map((p, i) => { const [x, y] = pt(p); return (i ? 'L' : 'M') + f1(x) + ' ' + f1(y); }).join('') + 'Z';
  const PL = pts => pts.map((p, i) => { const [x, y] = pt(p); return (i ? 'L' : 'M') + f1(x) + ' ' + f1(y); }).join('');
  const EURASIA = [[-5.6, 36], [-9, 37], [-9.5, 39], [-8.8, 42], [-9.2, 43.2], [-2, 43.5], [-1.2, 46], [-4.5, 48.4], [-1.5, 48.7], [1.5, 50.2], [4, 51.5], [4.5, 53], [8, 53.6], [8.6, 55.5],
    [8.2, 57], [10.5, 57.7], [10.5, 56], [9.8, 54.8], [12, 54.1], [14, 54], [18, 54.8], [21, 55.5], [21, 57], [24, 57.2], [24.5, 59.2], [29.5, 59.9], [28, 60.5], [23, 59.9], [21.5, 60.7],
    [21.5, 62], [25, 65], [22, 65.8], [17.5, 62.5], [18.5, 60.5], [16.5, 57.5], [14.5, 56], [12.5, 56], [11.5, 58.5], [8, 58.1], [5.5, 59], [5, 62], [11, 64.5], [14.5, 67.5], [20, 69.5],
    [26, 71], [31, 70.2], [34, 69.3], [41, 67.7], [40, 66.2], [34, 66.5], [33, 65], [37.5, 64.5], [40, 65.5], [44, 66.3], [44, 68.5], [54, 68.5], [60, 69.5], [67, 69], [68, 72], [72, 73.5],
    [76, 72], [80, 73.3], [86, 74.5], [95, 76], [104, 77.7], [110, 76.5], [113, 74], [120, 73.2], [130, 71.2], [140, 72.7], [150, 71.3], [160, 69.5], [170, 69.7], [180, 68.8], [188.5, 66.1],
    [189.5, 65], [186, 64.3], [180, 62.5], [177, 62.5], [173, 61], [170, 60], [164, 59.8], [162, 58], [162, 55.5], [158.5, 52.5], [156.7, 51], [155.8, 57], [156.3, 59.8], [150, 59.5], [143, 59.3],
    [138, 55], [140.5, 53], [141, 49], [138, 46], [135, 43.5], [131, 42.8], [129.7, 41], [128, 39.5], [129.3, 37], [129.4, 35.2], [126.5, 34.5], [126.3, 37], [125, 38], [124.5, 39.7], [121.5, 39],
    [122.2, 40.5], [121, 40.9], [118, 39], [119, 37.5], [122.5, 37.3], [120.5, 36.3], [119.3, 34.8], [121.7, 32], [122, 30], [121.5, 28.5], [120, 26], [118, 24.5], [115.5, 22.8], [110.5, 21.2],
    [108, 21.5], [106.7, 20], [105.8, 18.5], [108.8, 15.5], [109.3, 12], [107, 10.4], [104.8, 8.6], [105, 10], [102.5, 12.3], [100.5, 13.4], [100, 12.2], [99.2, 10], [100.2, 8.2], [100.5, 6.4],
    [102.5, 5.5], [103.5, 3], [104, 1.4], [101, 2.8], [100.4, 4.3], [98.5, 8], [98.3, 10], [98.8, 13.5], [97.7, 16.5], [95.5, 15.8], [94.5, 17.5], [94.3, 19], [92.2, 21], [91.8, 22.5],
    [89, 21.8], [87, 21.3], [86.5, 20], [84.5, 18.5], [82, 16.5], [80.3, 15.5], [80.2, 13], [79.8, 10.3], [78.2, 8.9], [77.5, 8], [76.5, 9.5], [75.4, 11.8], [74.2, 15], [73.2, 17.5],
    [72.8, 20], [72.5, 21.2], [70.5, 20.8], [68.8, 22.5], [70.5, 23.2], [67.5, 24], [66, 25.3], [61.5, 25.2], [58, 25.6], [57.2, 27], [56.5, 27.1], [54.5, 26.5], [51.5, 27.9], [50, 30],
    [48.5, 30], [48, 29.6], [50.2, 26.2], [51.5, 25.2], [51.6, 24.5], [54, 24.2], [56, 26.2], [56.5, 24.5], [58.5, 23.6], [59.8, 22.4], [58.6, 20.5], [57.7, 19], [55, 17], [52.2, 15.6],
    [49, 14.3], [45, 12.8], [43.4, 12.7], [42.8, 15.2], [41.5, 18.5], [39.2, 21.3], [37.8, 25], [35, 28.2], [34.9, 29.5], [34.2, 31.3], [35.1, 33.1], [35.8, 34.9], [36.2, 36.2], [35.8, 36.8],
    [34, 36.2], [32, 36.1], [30, 36.3], [28, 36.7], [27.3, 37.4], [26.5, 38.7], [26.3, 39.5], [26.2, 40.2], [24, 40.8], [22.9, 40.4], [23.5, 38.5], [24, 38], [23.2, 36.5], [21.5, 36.5],
    [21, 38.5], [19.5, 40], [19.2, 42], [16, 43.5], [13.5, 45.5], [12.4, 44.5], [16, 41.8], [18.5, 40.1], [17, 39], [16.5, 38], [15.7, 38], [15.5, 40], [12.5, 41.5], [10.5, 43], [8.5, 44.4],
    [7, 43.7], [4, 43.5], [3, 42.5], [0.5, 40.7], [-0.5, 38.5], [-2, 36.7]];
  /* حدّ أوروبا الشرقي (الأورال ثم نهر الأورال فالقوقاز فالمضايق التركية) + مساحة الغرب الكبيرة؛ أوروبا = EURASIA ∩ هذه المساحة */
  const EUROPE_REGION = [[66, 71], [66, 67], [63, 64], [60, 60], [59, 56], [59, 53], [56.5, 51.4], [53, 50.7], [51.5, 50], [51, 48], [50, 46.8], [47.5, 45.5], [47.5, 43.5], [45, 42.8], [42, 43.2], [39, 44.2],
    [37.5, 44.8], [33, 46], [29, 41.2], [26.2, 40.1], [25.5, 39], [25.8, 36], [25, 28], [-20, 28], [-20, 80], [66, 80]];
  const BRITAIN = [[-5.7, 50], [1.5, 51], [1.7, 52.7], [0, 53.7], [-2, 55.8], [-1.8, 57.5], [-3.5, 58.6], [-5, 58.6], [-6, 56.5], [-5, 54.8], [-3, 53.4], [-4.6, 52.5], [-5.2, 51.7], [-3, 51.4]];
  const IRELAND = [[-10, 52], [-6, 52.2], [-6, 54.5], [-8, 55.2], [-10, 54]];
  const ICELAND = [[-24, 64], [-22, 66.4], [-14, 66.4], [-13.5, 64.5], [-18, 63.4]];
  const EU_ISLANDS = [[[12.5, 38], [15.6, 38.2], [15, 36.7], [12.5, 37.6]], [[8.2, 41], [9.7, 41], [9.5, 39], [8.5, 39]], [[8.6, 42.9], [9.5, 42.9], [9.3, 41.4], [8.8, 41.6]],
    [[23.5, 35.4], [26.3, 35.3], [24, 35.1]], [[52, 71], [55, 73.5], [60, 76], [68, 77], [62, 75], [58, 73], [55.5, 71]]];
  const AS_ISLANDS = [
    [[130.2, 31.2], [131.6, 33.6], [133, 33.6], [135, 33.5], [137, 34.7], [139.8, 35], [141, 36.5], [141.2, 38.3], [142, 39.5], [141.6, 41.2], [140.3, 41.2], [139.8, 39], [137, 37], [135.5, 35.7], [133, 35.5], [131, 34.4], [130, 33.5]],
    [[140, 42], [141.2, 41.9], [143.2, 42], [145.5, 43.3], [144.2, 44.2], [142, 45.4], [141.6, 43.6], [140.3, 43.2]],
    [[142, 46], [143.5, 49], [143, 54], [142, 53.5], [141.8, 49.5]], [[120.2, 23], [121.5, 25.2], [121.9, 24.9], [120.9, 22]],
    [[120, 18.5], [122.2, 18.5], [122, 14.3], [120.8, 14.2]], [[122, 7.3], [126, 9.7], [126.6, 7], [125.5, 5.8], [123, 7]], [[122.5, 11], [125.5, 11.5], [124.5, 9.8], [123, 9.5]],
    [[95.3, 5.6], [98, 4], [103.5, 0.5], [106, -3], [105.8, -5.8], [102, -4], [97, 1.8]], [[105.3, -6.8], [108, -6.3], [112.7, -6.9], [114.4, -7.8], [110, -8.2], [106.5, -7.6]],
    [[109, 1.5], [111, 2], [114, 4.5], [117, 7], [119, 5], [118, 1], [116.5, -3.5], [114.5, -4], [111.5, -3], [110, -1.5]], [[119.5, -5.5], [121, -1], [125, 1.5], [123, 0], [121, -2], [122.7, -4.9], [120.5, -3]],
    [[123.5, -10.3], [127, -8.4], [125.5, -9.5]], [[131, -1], [141, -2.6], [150, -10.5], [141, -9], [138, -8], [134, -4]], [[79.8, 9.5], [81.8, 7.5], [81, 6], [80, 6.1], [79.8, 7.8]], [[32.3, 35.1], [34.5, 35.6], [33, 34.6]]];
  const AFRICA = [[-6, 35.9], [-10, 30], [-13, 27.5], [-17, 21], [-17.5, 14.5], [-16, 12], [-13, 8], [-8, 4.5], [-3, 5], [3, 6], [9, 4], [9.5, 1], [12, -5], [13, -12], [12, -17], [14, -22], [40.5, -22],
    [40.5, -10], [39, -5], [41.5, -1.5], [46, 2], [49, 6], [51.3, 11.8], [43.5, 11.6], [41, 14.5], [39, 16], [38.5, 18], [37.3, 21], [36.9, 22], [35.5, 24], [33.8, 27.2], [32.6, 29.9], [32.3, 31.3],
    [30, 31.5], [29, 30.9], [25, 31.6], [23, 32.6], [20, 32], [19, 30.3], [15.5, 31.5], [13, 32.9], [11, 33.2], [10, 34.5], [11, 37], [9.5, 37.3], [3, 36.8], [-1, 35.6], [-5.5, 35.9]];
  const SINAI = [[32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [34.3, 27.9], [33.8, 27.2], [32.6, 29.9]];
  const AUSTRALIA = [[113.5, -22], [114, -19], [117, -20], [122, -17.5], [126, -14], [128.5, -14.8], [129.8, -12.4], [132.5, -11.5], [136.8, -12.2], [136, -15], [140, -17.7], [141.5, -13.5], [142.4, -10.7],
    [143.8, -14], [146, -19], [150, -22], [150, -30], [113, -30]];
  const ALASKA = [[191.5, 65], [194, 66], [196, 71], [191.5, 68.5]];
  const BLACK = [[28, 41.2], [28.5, 43.5], [30, 45.5], [32, 46.6], [33.5, 46], [34, 45.1], [36.5, 45.3], [38, 46.5], [39, 47.1], [37.5, 44.8], [40, 43.5], [41.7, 42.2], [41.5, 41.5], [38, 40.9],
    [35.2, 42], [31, 41.2], [29, 41.2]];
  const CASPIAN = [[47, 45], [49, 46.5], [51, 47], [53, 45.5], [51, 44.5], [51, 41.5], [53, 40], [53.8, 37.2], [50.5, 37], [49, 38.5], [49, 40.5], [47.5, 42.3], [47.3, 43.5]];
  const RIVERS = {
    ob: [[60, 66.5], [66, 64], [69, 61], [73, 59], [78, 56], [82, 54.5]], yenisei: [[87, 51.7], [92, 56], [90, 63], [86, 67], [83, 71.5]], lena: [[108, 53.5], [115, 58], [125, 62], [128, 67], [127, 72]],
    amur: [[112, 53], [121, 53], [127, 50], [135, 48.5], [140, 52.8]], yangtze: [[91, 33], [97, 31.5], [101, 27.8], [105, 29], [111, 30.5], [114, 30.5], [119, 32], [121.7, 31.4]],
    huang: [[102, 35], [104, 37], [107, 40], [111, 40], [110.5, 35], [114.5, 34.8], [118.5, 37.7]], indus: [[76, 32.7], [73, 34], [72.5, 30], [69.5, 26], [68, 24]],
    ganges: [[78, 30.5], [80, 26.5], [84, 25.5], [88, 24.5], [90, 22.5]], tigris: [[41, 38.2], [43.2, 36.5], [44.4, 33.4], [47, 31], [48, 30]], euphrates: [[38.5, 37], [40.5, 34.5], [43.3, 33.2], [45, 31.5], [47.5, 30.6]],
    volga: [[34, 57], [40, 57.2], [44, 56.3], [46, 53], [44, 49], [46, 46.5]], danube: [[8.5, 48], [13, 48.4], [17, 48], [19, 47.5], [19, 45.5], [22, 44.7], [26, 44], [29.5, 45.2]]
  };
  const LINES = { euCircle: [66.5, '#e0307a'], euCancer: [23.5, '#2e9e6b'], euEq: [0, '#6a4bc4'] };
  const FEAT = {
    acChina: [112, 35.5], acIndia: [70.5, 28], acMeso: [44.5, 33], acYemen: [46, 16], acPhoen: [35.5, 34.2], acCarth: [10.3, 36.8],
    acMedina: [39.6, 24.5], acDamascus: [36.3, 33.5], acBaghdad: [44.4, 33.3], acAndalus: [-4.5, 37.4], acEgypt: [31, 27]
  };
  const NAME = { acChina: 'الدائرة رقم ١', acIndia: 'الدائرة رقم ٢', acMeso: 'الدائرة رقم ٣', acYemen: 'الدائرة رقم ٤', acPhoen: 'الدائرة رقم ٥',
    acAshur: 'الدائرة رقم ١', acAkkad: 'الدائرة رقم ٢', acBabylon: 'الدائرة رقم ٣', acUr: 'الدائرة رقم ٤',
    acQarnaw: 'الدائرة رقم ١', acMarib: 'الدائرة رقم ٢', acShabwa: 'الدائرة رقم ٣', acZafar: 'الدائرة رقم ٤', acAden: 'الدائرة رقم ٥',
    acMedina: 'الدائرة رقم ١', acDamascus: 'الدائرة رقم ٢', acBaghdad: 'الدائرة رقم ٣', acAndalus: 'الدائرة رقم ٤' };
  const SEA = '#cfe8f6', ASIA = '#f6cfd9', EUC = '#cfe6b8', OTHERC = '#e6e3d8';
  const NORTH = () => `<g transform="translate(22 30)"><path d="M0 -14 L5 4 L0 0 L-5 4Z" fill="${INK}"/>${txt(0, 15, 'ش', { fs: 9, dir: 'rtl' })}</g>`;
  const centroid = pts => { const xs = pts.map(pt); return [xs.reduce((a, p) => a + p[0], 0) / xs.length, xs.reduce((a, p) => a + p[1], 0) / xs.length]; };
  function base(o = {}) {
    const cid = 'euClip' + (++uid), rid = 'euReg' + uid;
    let s = `<defs><clipPath id="${cid}"><rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="6"/></clipPath><clipPath id="${rid}"><path d="${P(EUROPE_REGION)}"/></clipPath></defs>`;
    s += `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="6" fill="${SEA}" stroke="#3a5c75" stroke-width="2"/><g clip-path="url(#${cid})">`;
    const land = (poly, c, sw) => `<path d="${P(poly)}" fill="${c}" stroke="#b89aa4" stroke-width="${sw || 0.9}" stroke-linejoin="round"/>`;
    s += `<path d="${P(AFRICA)}" fill="${OTHERC}" stroke="#cfcabb" stroke-width=".8" stroke-linejoin="round"/>`;
    s += land(AUSTRALIA, OTHERC) + land(ALASKA, OTHERC);
    s += land(EURASIA, ASIA);
    AS_ISLANDS.forEach(p => { s += land(p, ASIA); });
    s += `<path d="${P(SINAI)}" fill="${ASIA}" stroke="#b89aa4" stroke-width=".9" stroke-linejoin="round"/>`;
    s += `<g clip-path="url(#${rid})"><path d="${P(EURASIA)}" fill="${EUC}" stroke="#8fae78" stroke-width=".9" stroke-linejoin="round"/></g>`;
    [BRITAIN, IRELAND, ICELAND].concat(EU_ISLANDS).forEach(p => { s += `<path d="${P(p)}" fill="${EUC}" stroke="#8fae78" stroke-width=".9" stroke-linejoin="round"/>`; });
    s += `<path d="${P(BLACK)}" fill="${SEA}" stroke="#a9c7da" stroke-width=".8"/><path d="${P(CASPIAN)}" fill="${SEA}" stroke="#a9c7da" stroke-width=".8"/>`;
    s += o.under || '';
    if (o.rivers) Object.values(RIVERS).forEach(r => { s += `<path d="${PL(r)}" fill="none" stroke="#3b8fd0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`; });
    if (o.lines) Object.entries(LINES).forEach(([id, [la, c]]) => { s += `<line x1="4" x2="${W - 4}" y1="${f1(my(la))}" y2="${f1(my(la))}" stroke="${c}" stroke-width="1.8" stroke-dasharray="6 4"/>`; });
    s += o.over || '';
    s += '</g>';
    if (!o.noNorth) s += NORTH();
    return s;
  }
  const tri = (lo, la, r = 4.5, c = '#8a5a2b') => { const [x, y] = pt([lo, la]); return `<path d="M${f1(x - r)} ${f1(y + r * .8)} L${f1(x)} ${f1(y - r)} L${f1(x + r)} ${f1(y + r * .8)}Z" fill="${c}" stroke="#5b3a1a" stroke-width=".8"/>`; };
  const mtsMarks = (ids) => (ids || Object.keys(MTS)).map(id => MTS[id].map(p => tri(p[0], p[1])).join('')).join('');
  const AR = ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨'];
  const num = (x, y, n) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="#fff" stroke="#e0307a" stroke-width="1.6"/>` + txt(x, y + 3.4, n, { fs: 9, fill: '#e0307a', sw: 0, dir: 'rtl' });
  const planeOf = q => !!(q && q.pic && q.pic.plain);

  const OFF = { acChina: [0, -10], acIndia: [0, -10], acMeso: [17, -9], acYemen: [14, 9], acPhoen: [-16, -8],
    acMedina: [-3, 15], acDamascus: [-15, -9], acBaghdad: [17, -8], acAndalus: [0, -10] };
  const pin = (x, y, n, o) => { o = o || [0, -10]; return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + o[0])}" y2="${f1(y + o[1])}" stroke="#e0307a" stroke-width="1"/><circle cx="${f1(x)}" cy="${f1(y)}" r="2.2" fill="#e0307a"/>` + num(x + o[0], y + o[1], AR[n]); };

  /* ---- طريقا الحرير على خريطة آسيا ---- */
  const SILK_LAND = [[109, 34.3], [104, 36], [98, 39.5], [90, 41.5], [80, 41], [75, 39.5], [68, 39], [60, 37], [52, 36], [45, 36], [40, 36.6], [36.2, 36.2]];
  const SILK_SEA = [[113.3, 23], [110, 18], [108, 10], [104, 5], [101, 3.3], [97, 6], [92, 8.5], [86, 8.5], [80, 6.5], [74, 9], [68, 14], [60, 16.5], [52, 14.5], [46, 12.8], [43, 14.5], [40, 20], [37, 25], [34, 28]];
  const silk = () => `<path d="${PL(SILK_LAND)}" fill="none" stroke="#d6336c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="${PL(SILK_SEA)}" fill="none" stroke="#7a4bd6" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const SITE_IDS = ['acChina', 'acIndia', 'acMeso', 'acYemen', 'acPhoen'], ISL_IDS = ['acMedina', 'acDamascus', 'acBaghdad', 'acAndalus'];
  const pins = ids => ids.map((id, i) => { const [x, y] = pt(FEAT[id]); return pin(x, y, i, OFF[id]); }).join('');

  /* ---- رسم مبسط لبلاد العراق القديم وبلاد اليمن القديم ---- */
  const IRAQ_P = { acAshur: [228, 36], acAkkad: [196, 78], acBabylon: [172, 100], acUr: [250, 150] };
  const YEM_P = { acQarnaw: [168, 36], acMarib: [214, 68], acShabwa: [284, 96], acZafar: [180, 124], acAden: [150, 158] };
  function iraqBase() {
    let s = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="6" fill="#efe3c4" stroke="#3a5c75" stroke-width="2"/>`;
    s += `<path d="M4 150 C90 140 150 170 230 178 L380 180 L380 186 L4 186Z" fill="${SEA}"/><path d="M300 120 C330 150 360 160 384 165 L384 120Z" fill="${SEA}" opacity=".0"/>`;
    s += `<path d="M230 186 C250 170 300 160 384 150 L384 186Z" fill="${SEA}"/>`;
    s += `<path d="M150 6 C170 40 190 70 210 100 C225 128 240 150 262 172" fill="none" stroke="#3b8fd0" stroke-width="3" stroke-linecap="round"/>`;
    s += `<path d="M262 6 C262 40 236 62 226 90 C216 116 232 140 262 172" fill="none" stroke="#3b8fd0" stroke-width="3" stroke-linecap="round"/>`;
    s += `<path d="M4 120 C40 110 70 90 110 60 L110 6 L4 6Z" fill="#e6d6ad" opacity=".7"/>`;
    return s;
  }
  function yemBase() {
    let s = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="6" fill="${SEA}" stroke="#3a5c75" stroke-width="2"/>`;
    s += `<path d="M120 6 L384 6 L384 128 C340 136 300 150 250 156 C210 160 180 168 140 180 L120 176 C130 140 110 110 100 80 C96 50 108 24 120 6Z" fill="#f2e6c2" stroke="#c4b283" stroke-width="1.5"/>`;
    s += `<path d="M150 36 C180 70 200 90 230 96" fill="none" stroke="#c9b27a" stroke-width="2" stroke-dasharray="3 3" opacity=".7"/>`;
    return s;
  }
  const customTap = (ids, P0, base0, label) => q => { const plain = planeOf(q); let s = base0(); s += ids.map((id, i) => pin(P0[id][0], P0[id][1], i)).join(''); if (!plain) s += ids.map(id => hot(id, NAME[id], ringEl(P0[id][0], P0[id][1] - 6, 11, 11))).join(''); return wrap(label, s, plain); };
  const acIraq = customTap(Object.keys(IRAQ_P), IRAQ_P, iraqBase, 'رسم مبسط لنهرين يجريان من الشمال إلى الخليج في الجنوب الشرقي وعليه أربع دوائر مرقمة');
  const acYemenM = customTap(Object.keys(YEM_P), YEM_P, yemBase, 'رسم مبسط لجنوب غرب شبه الجزيرة العربية بين بحر في الغرب وبحر في الجنوب وعليه خمس دوائر مرقمة');

  function ringDefs(name) {
    const R = {};
    const fromFeat = ids => ids.forEach((id, i) => { const [x, y] = pt(FEAT[id]), o = OFF[id]; R[id] = [x + o[0], y + o[1], 9, 9]; });
    if (name === 'acSites') fromFeat(SITE_IDS);
    if (name === 'acIslam') fromFeat(ISL_IDS);
    if (name === 'acIraq') Object.entries(IRAQ_P).forEach(([id, [x, y]]) => { R[id] = [x, y - 6, 11, 11]; });
    if (name === 'acYemenM') Object.entries(YEM_P).forEach(([id, [x, y]]) => { R[id] = [x, y - 6, 11, 11]; });
    return R;
  }
  const hots = name => { const R = ringDefs(name); return Object.keys(R).map(id => { const r = R[id]; return hot(id, NAME[id], ringEl(r[0], r[1], r[2], r[3])); }).join(''); };
  const mapTap = (name, ids, label, extra) => q => { const plain = planeOf(q); let s = base(Object.assign({ over: '' }, extra || {})); s += pins(ids); if (!plain) s += hots(name); return wrap(label, s, plain); };
  const acSites = mapTap('acSites', SITE_IDS, 'خريطة آسيا عليها خمس دوائر مرقمة عند مراكز حضارات قديمة');
  const acIslam = mapTap('acIslam', ISL_IDS, 'خريطة آسيا وأوروبا عليها أربع دوائر مرقمة عند مراكز الحضارة الإسلامية');

  function acMark(q) {
    const pic = (q && q.pic) || {}, plain = !!pic.plain, m = pic.mark, show = pic.show || [];
    let s = base({ rivers: show.includes('rivers'), over: show.includes('silk') ? silk() : '' });
    const at = FEAT[m] ? pt(FEAT[m]) : null;
    if (at) s += `<circle cx="${f1(at[0])}" cy="${f1(at[1])}" r="9" fill="none" stroke="#e0307a" stroke-width="2.2"/>` + `<circle cx="${f1(at[0] + 11)}" cy="${f1(at[1] - 11)}" r="7" fill="#e0307a"/>` + txt(at[0] + 11, at[1] - 7.6, '؟', { fs: 10, fill: '#fff', sw: 0, dir: 'rtl' });
    return wrap(pic.label || 'خريطة آسيا وأوروبا عليها علامة استفهام حمراء على مكان واحد', s, plain);
  }
  const acPlain = q => { const plain = planeOf(q); const pic = (q && q.pic) || {}; const show = pic.show || []; return wrap(pic.label || 'خريطة آسيا وأوروبا', base({ rivers: show.includes('rivers'), over: show.includes('silk') ? silk() : '' }), plain); };

  window.AC2 = { W, H, ringDefs, NAME };
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { s6Photo, acSites, acIraq, acYemenM, acIslam, acMark, acPlain });
})();
