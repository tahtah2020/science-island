/* Motafawek · Math · Grade 6 · drawings made in code (SVG). Self-contained (common.js loads only the chapter's one art file).
   Shared by the unit games (math-boxes.html, math-climb.html), the question pages (quiz.html) and the maps (math/tools/make_m_maps.js).
   Nothing here is copied from the school book: the lines, the circles, the boxes and the fruit bags are drawn with simple shapes.
   window.CH_DIAGRAMS gets the pictures a question can show (q.fig + q.pic) or tap (q.diagram + q.pic):
     Unit 1: vennGCF    (vnL | vnM | vnR)         two circles with the prime factors of two numbers, q.pic = { a: 12, b: 18, blank: 'M' | null }
             factorTree (picture only)            q.pic = { tree: { v: 40, c: [{ v: 4, c: [{ v: 2 }, { v: 2 }] }, { v: 10, c: [{ v: 2 }, { v: 5 }] }] } }, a node with q: true shows "?"
             boxPack    (picture only)            q.pic = { boxes: 4, g: 3, c: 2 }  boxes of grain bags (g) and cheese packs (c)
             bagFrac    (picture only)            q.pic = { bags: [{ n: 4, k: 3, name: 'Persimmons', col: '#f2a24a' }] }  a bag of n pieces, k of them left
     Unit 2: numLine6   (lnA … lnF)               q.pic = { min: -10, max: 10, pts: [{ v: -3, l: 'A', show: true }], arcs: [{ a: 0, b: -2, t: '2' }], vertical: true, lab: 2 }
                                                  pt.t = the letter drawn (Arabic أ ب ج د هـ), the tap id stays 'ln' + pt.l
             setsCircles (stRat | stInt | stNat | stCnt)   rational ⊃ integers ⊃ natural ⊃ counting numbers, q.pic = { samples: true }
     Unit 3: table6     (picture only)            q.pic = { head: ['x', '3(2x + 1)'], rows: [['1', '?']], w: [90, 120] }  a table; a cell '?' is drawn as a coral box to fill
             scale6     (picture only)            q.pic = { l: '3(2x + 1)', r: '6x + 3', tilt: 0 | -1 | 1 | null }  a balance; null = level, no answer shown (pans drawn level with '?')
             m6Photo    (picture only)            q.pic = { img: 'm6_hen', label: 'A hen on her nest' }  a generated picture from math/assets/<img>.webp
     Unit 4: pan6       (picture only)            q.pic = { l: { x: 4, ones: 0 }, r: { x: 0, ones: 16 } }  the book's pan balance with x blocks and 1 blocks
             ineq6      (picture only)            q.pic = { min: -8, max: 5, v: -1, dir: 1 | -1, closed: true, dots: true, eq: '' }  an inequality on a number line (ray, open/closed circle, integer dots)
             sign6      (picture only)            q.pic = { kind: 'speed', n: 40 } | { kind: 'sale', price: '150.99' } | { kind: 'weight' }  the book's signs, drawn again
     Unit 5: graph6     (picture only)            q.pic = { pts: [[1, 1.5], [2, 3]], xmax: 6, ymax: 9, ystep: 1.5, xl: 'x', yl: 'y', line: true }  points of a relationship on a coordinate plane
     Unit 6: dot6       (picture only)            q.pic = { min: 0, max: 11, n: { 0: 4, 1: 6 }, title: '', xl: '', lab: 1 }  (lab: label every lab-th tick; dots shrink for long lines)  a dot plot (one dot per data value)
             bars6      (picture only)            q.pic = { cats: ['0', '1'], vals: [3, 6], ymax: 8, step: 1, hist: false, title: '', xl: '', yl: '' }  a bar graph (gaps) or histogram (hist: bars touch)
             box6       (picture only)            q.pic = { five: [0, 2.5, 11, 14, 18], min: 0, max: 20, step: 2, show: true | false, tags: ['A','B','C','D','E'] }  a box plot over a number line
   Numbers stay left to right, also for an Arabic player. Names read by screen readers describe what is drawn, never the answer. */
(function () {
  'use strict';
  const T = (en, ar) => (window.SI ? window.SI.T(en, ar) : en);
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const COL = { ink: '#1f3d57', line: '#9db3c4', paper: '#fffaf0', blue: '#bcd9f2', blueD: '#7fb0dc', yellow: '#fbe38c', yellowD: '#e0b93a', green: '#c3e6cf', greenD: '#5aa77f', coral: '#e2603f', pink: '#f5d3c2', purple: '#e3d6f4', purpleD: '#9a7fc4', brown: '#c98b4a', brownD: '#8a5a28' };
  const fmt = v => String(v).replace('-', '−');
  const num = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.anchor || 'middle'}" direction="ltr" unicode-bidi="embed" font-size="${o.fs || 13}" font-weight="${o.fw || 900}" fill="${o.fill || COL.ink}">${esc(s)}</text>`;
  const lab = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.anchor || 'middle'}" direction="ltr" unicode-bidi="embed" font-size="${o.fs || 11}" font-weight="${o.fw || 800}" fill="${o.fill || COL.ink}">${esc(s)}</text>`;
  const hot = (id, name, inner) => `<g class="hot" data-id="${id}" role="button" tabindex="0" aria-label="${esc(name)}">${inner}</g>`;
  const svgOpen = (w, h, name) => `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(name)}"><rect width="${w}" height="${h}" rx="14" fill="${COL.paper}"/>`;
  const isTap = q => !!(q && q.type === 'tap');
  /* q.pic.plain: the drawing only (no svg wrapper, no background, no tap rings) so a game can draw it inside its own scene */
  const PL = q => !!(q && q.pic && q.pic.plain);
  const open_ = (q, w, h, name) => (PL(q) ? '' : svgOpen(w, h, name));
  const close_ = q => (PL(q) ? '' : '</svg>');

  /* ================= a number line (horizontal or vertical) with lettered points ================= */
  function numLine6(q) {
    const p = (q && q.pic) || { min: -5, max: 5, pts: [] }, min = p.min, max = p.max, pts = p.pts || [], arcs = p.arcs || [], tap = isTap(q);
    const span = max - min, step = p.step || 1, lab_ = p.lab || (span <= 10 ? 1 : span <= 20 ? 2 : 5), vert = !!p.vertical;
    const name = T('A number line from ' + fmt(min) + ' to ' + fmt(max) + (pts.length ? ' with some lettered points' : ''), 'خط أعداد من ' + fmt(min) + ' إلى ' + fmt(max) + (pts.length ? ' عليه نقاط مرمّزة بحروف' : ''));
    const lead = (k) => { const v = Math.round((min + k * step) * 1000) / 1000; return v; };
    const N = Math.round(span / step);
    if (!vert) {
      const showV = pts.some(pt => pt.show), H = (arcs.length ? 130 : 108) + (showV ? 14 : 0), X0 = 22, W = 296, Y = arcs.length ? 78 : 62, X = v => X0 + (v - min) / span * W;
      let s = open_(q, 340, H, name);
      s += `<path d="M10 ${Y}H330" stroke="${COL.ink}" stroke-width="3" stroke-linecap="round"/><path d="M18 ${Y - 7}L8 ${Y}L18 ${Y + 7}M322 ${Y - 7}L332 ${Y}L322 ${Y + 7}" fill="none" stroke="${COL.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
      for (let k = 0; k <= N; k++) {
        const v = lead(k), x = X(v), big = Math.abs(v % lab_) < 1e-9 || Math.abs(Math.abs(v % lab_) - lab_) < 1e-9;
        s += `<path d="M${f1(x)} ${Y - (big ? 8 : 5)}V${Y + (big ? 8 : 5)}" stroke="${COL.ink}" stroke-width="${big ? 2.6 : 1.8}"/>`;
        if (big) s += num(x, Y + 26, fmt(v), { fs: 12 });
      }
      arcs.forEach(a => {
        const xa = X(a.a), xb = X(a.b), top = Y - 36;
        s += `<path d="M${f1(xa)} ${Y - 10}V${top}H${f1(xb)}V${Y - 10}" fill="none" stroke="${a.c || COL.blueD}" stroke-width="3" stroke-linejoin="round"/>` + num((xa + xb) / 2, top - 6, a.t, { fs: 13 });
      });
      pts.forEach(pt => {
        const x = X(pt.v), dy = pt.dy != null ? pt.dy : 0, body = `<circle cx="${f1(x)}" cy="${Y}" r="6.5" fill="${pt.c || COL.coral}" stroke="${COL.ink}" stroke-width="2"/>`
          + (pt.l ? num(x, Y - 16 + dy, pt.t || pt.l, { fs: 14 }) : '') + (pt.show ? num(x, Y + 44, fmt(pt.show === true ? pt.v : pt.show), { fs: 11, fill: COL.coral }) : '');
        s += tap ? hot('ln' + pt.l, T('Point ' + pt.l, 'النقطة ' + (pt.t || pt.l)), body + `<circle class="ring" cx="${f1(x)}" cy="${Y}" r="15"/>`) : body;
      });
      return s + close_(q);
    }
    /* vertical: the smallest number at the bottom */
    const H = 330, Y0 = 318, Hh = 300, X = 150, Yv = v => Y0 - (v - min) / span * Hh;
    let s = open_(q, 340, H, name);
    s += `<path d="M${X} ${Y0 + 8}V10" stroke="${COL.ink}" stroke-width="3" stroke-linecap="round"/><path d="M${X - 7} 20L${X} 8L${X + 7} 20M${X - 7} ${Y0 - 2}L${X} ${Y0 + 10}L${X + 7} ${Y0 - 2}" fill="none" stroke="${COL.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (let k = 0; k <= N; k++) {
      const v = lead(k), y = Yv(v), big = Math.abs(v % lab_) < 1e-9 || Math.abs(Math.abs(v % lab_) - lab_) < 1e-9;
      s += `<path d="M${X - (big ? 8 : 5)} ${f1(y)}H${X + (big ? 8 : 5)}" stroke="${COL.ink}" stroke-width="${big ? 2.6 : 1.8}"/>`;
      if (big) s += num(X - 14, y + 4.5, fmt(v), { fs: 12, anchor: 'end' });
    }
    pts.forEach(pt => {
      const y = Yv(pt.v), body = `<circle cx="${X}" cy="${f1(y)}" r="6.5" fill="${pt.c || COL.coral}" stroke="${COL.ink}" stroke-width="2"/>` + (pt.l ? num(X + 22, y + 5, pt.t || pt.l, { fs: 14, anchor: 'start' }) : '') + (pt.show ? num(X + 46, y + 5, fmt(pt.show === true ? pt.v : pt.show), { fs: 11, fill: COL.coral, anchor: 'start' }) : '');
      s += tap ? hot('ln' + pt.l, T('Point ' + pt.l, 'النقطة ' + (pt.t || pt.l)), body + `<circle class="ring" cx="${X}" cy="${f1(y)}" r="15"/>`) : body;
    });
    return s + close_(q);
  }

  /* ================= two circles with the prime factors of two numbers ================= */
  function primeFactors(n) { const out = []; for (let d = 2; n > 1; d++) while (n % d === 0) { out.push(d); n /= d; } return out; }
  function vennParts(a, b) {
    const A = primeFactors(a), B = primeFactors(b).slice(), M = [], L = [];
    A.forEach(x => { const i = B.indexOf(x); if (i >= 0) { M.push(x); B.splice(i, 1); } else L.push(x); });
    return { L, M, R: B };
  }
  function vennGCF(q) {
    const p = (q && q.pic) || { a: 12, b: 18 }, parts = vennParts(p.a, p.b), tap = isTap(q), H = 186;
    let s = open_(q, 340, H, T('A Venn diagram with the prime factors of ' + p.a + ' and ' + p.b, 'شكل فن بالعوامل الأولية للعددين ' + p.a + ' و' + p.b));
    s += `<circle cx="128" cy="108" r="64" fill="${COL.yellow}" fill-opacity=".75" stroke="${COL.yellowD}" stroke-width="3"/><circle cx="212" cy="108" r="64" fill="${COL.blue}" fill-opacity=".75" stroke="${COL.blueD}" stroke-width="3"/>`;
    s += lab(96, 24, T('Prime factors of', 'العوامل الأولية للعدد'), { fs: 9.5 }) + num(96, 38, String(p.a), { fs: 15 }) + lab(170, 20, T('Common', 'المشتركة'), { fs: 9.5 }) + lab(244, 24, T('Prime factors of', 'العوامل الأولية للعدد'), { fs: 9.5 }) + num(244, 38, String(p.b), { fs: 15 });
    const put = (list, cx, key) => {
      const vals = p.blank === key ? ['?'] : list, gap = 24, y0 = 108 - (vals.length - 1) * gap / 2 + 6;
      return vals.map((v, i) => num(cx, y0 + i * gap, String(v), { fs: 20 })).join('');
    };
    s += put(parts.L, 92, 'L') + put(parts.M, 170, 'M') + put(parts.R, 248, 'R');
    if (tap) {
      s += hot('vnL', T('Left circle only', 'الدائرة اليسرى فقط'), '<rect class="ring" x="58" y="60" width="64" height="100" rx="14"/>')
        + hot('vnM', T('Where the circles overlap', 'منطقة تقاطع الدائرتين'), '<rect class="ring" x="138" y="60" width="64" height="100" rx="14"/>')
        + hot('vnR', T('Right circle only', 'الدائرة اليمنى فقط'), '<rect class="ring" x="218" y="60" width="64" height="100" rx="14"/>');
    }
    return s + close_(q);
  }

  /* ================= a factor tree ================= */
  function factorTree(q) {
    const root = ((q && q.pic) || { tree: { v: 40, c: [{ v: 4, c: [{ v: 2 }, { v: 2 }] }, { v: 10, c: [{ v: 2 }, { v: 5 }] }] } }).tree;
    let leaves = 0, depth = 0;
    (function walk(n, d) { depth = Math.max(depth, d); if (!n.c) { n.i = leaves++; } else n.c.forEach(c => walk(c, d + 1)); })(root, 0);
    const W = 340, gapX = Math.min(70, 300 / leaves), x0 = (W - (leaves - 1) * gapX) / 2, dy = 58, H = 40 + depth * dy + 30;
    (function place(n, d) { n.d = d; if (n.c) { n.c.forEach(c => place(c, d + 1)); n.x = n.c.reduce((a, c) => a + c.x, 0) / n.c.length; } else n.x = x0 + n.i * gapX; })(root, 0);
    let lines = '', nodes = '';
    (function draw(n) {
      const y = 36 + n.d * dy;
      if (n.c) n.c.forEach(c => { lines += `<path d="M${f1(n.x)} ${y + 14}L${f1(c.x)} ${36 + c.d * dy - 14}" stroke="${COL.purpleD}" stroke-width="2.6" stroke-linecap="round"/>`; draw(c); });
      const t = n.q ? '?' : String(n.v);
      if (n.d === 0) nodes += `<rect x="${f1(n.x - 24)}" y="${y - 16}" width="48" height="32" rx="7" fill="#fff" stroke="${COL.blueD}" stroke-width="3"/>` + num(n.x, y + 6, t, { fs: 18 });
      else if (!n.c) nodes += `<circle cx="${f1(n.x)}" cy="${y}" r="16" fill="${COL.paper}" stroke="${COL.coral}" stroke-width="3"/>` + num(n.x, y + 6, t, { fs: 17, fill: COL.coral });
      else nodes += num(n.x, y + 6, t, { fs: 18 });
    })(root);
    return open_(q, W, H, T('A factor tree', 'شجرة عوامل')) + lines + nodes + close_(q);
  }

  /* ================= donation boxes with grain bags (g) and cheese packs (c) ================= */
  function boxPack(q) {
    const p = (q && q.pic) || { boxes: 4, g: 3, c: 2 }, perRow = Math.min(p.boxes, 4), rows = Math.ceil(p.boxes / perRow), bw = 62, bh = 84, gap = 10;
    const W = 340, H = rows * (bh + gap) + 14, x0 = (W - (perRow * bw + (perRow - 1) * gap)) / 2;
    let s = open_(q, W, H, T('Donation boxes with grain bags and cheese packs', 'صناديق تبرعات فيها أكياس حبوب وعبوات جبن'));
    for (let b = 0; b < p.boxes; b++) {
      const bx = x0 + (b % perRow) * (bw + gap), by = 8 + Math.floor(b / perRow) * (bh + gap);
      s += `<rect x="${f1(bx)}" y="${by}" width="${bw}" height="${bh}" rx="9" fill="#f3dfb6" stroke="${COL.brownD}" stroke-width="3"/>`;
      const cols = 3, cell = 17, ix = bx + (bw - cols * cell) / 2 + cell / 2;
      for (let i = 0; i < p.g; i++) s += `<rect x="${f1(ix + (i % cols) * cell - 6)}" y="${by + 8 + Math.floor(i / cols) * 17}" width="12" height="13" rx="4" fill="${COL.brown}" stroke="${COL.brownD}" stroke-width="1.5"/>`;
      const gRows = Math.ceil(p.g / cols);
      for (let i = 0; i < p.c; i++) s += `<path d="M${f1(ix + (i % cols) * cell - 6)} ${by + 8 + gRows * 17 + Math.floor(i / cols) * 17 + 13}h12l-3 -12z" fill="${COL.yellow}" stroke="${COL.yellowD}" stroke-width="1.5" stroke-linejoin="round"/>`;
    }
    return s + close_(q);
  }

  /* ================= bags of fruit: n pieces in a full bag, k pieces left ================= */
  function bagFrac(q) {
    const p = (q && q.pic) || { bags: [{ n: 4, k: 3, name: 'Persimmons' }] }, bags = p.bags, per = Math.min(bags.length, 4), rows = Math.ceil(bags.length / per), bw = 74, bh = 96, gap = 12;
    const W = 340, H = rows * (bh + 52) + 10, x0 = (W - (per * bw + (per - 1) * gap)) / 2;
    let s = open_(q, W, H, T('Bags of fruit with some pieces left', 'أكياس فاكهة بقي فيها بعض القطع'));
    bags.forEach((b, i) => {
      const bx = x0 + (i % per) * (bw + gap), by = 22 + Math.floor(i / per) * (bh + 52), col = b.col || '#f2a24a', cols = b.n <= 8 ? 2 : 4, nr = Math.ceil(b.n / cols), cw = (bw - 14) / cols, ch = Math.min(cw, (bh - 14) / nr), r = Math.min(cw, ch) / 2 - 1.5;
      s += `<path d="M${f1(bx + bw / 2)} ${by - 2}l-12 -12h24z" fill="${COL.coral}" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/>`;
      s += `<rect x="${f1(bx)}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="#fff" stroke="${COL.ink}" stroke-width="3"/>`;
      for (let j = 0; j < b.n; j++) {
        const cx = bx + 7 + cw / 2 + (j % cols) * cw, cy = by + 7 + ch / 2 + Math.floor(j / cols) * ch, on = j < b.k;
        s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${on ? col : 'none'}" stroke="${on ? COL.ink : COL.line}" stroke-width="${on ? 2 : 1.6}" ${on ? '' : 'stroke-dasharray="3 3"'}/>`;
      }
      s += lab(bx + bw / 2, by + bh + 17, b.name || '', { fs: 11 });
      if (b.show) s += num(bx + bw / 2, by + bh + 34, b.show, { fs: 13, fill: COL.coral });
    });
    return s + close_(q);
  }

  /* ================= the sets of numbers: rational ⊃ integers ⊃ natural ⊃ counting ================= */
  function setsCircles(q) {
    const p = (q && q.pic) || {}, tap = isTap(q), cx = 170, cy = 116, R = [110, 84, 60, 30];
    const ring = (id, name, ro, ri) => {
      const d = `M${cx + ro} ${cy}A${ro} ${ro} 0 1 0 ${cx - ro} ${cy}A${ro} ${ro} 0 1 0 ${cx + ro} ${cy}Z` + (ri ? `M${cx + ri} ${cy}A${ri} ${ri} 0 1 1 ${cx - ri} ${cy}A${ri} ${ri} 0 1 1 ${cx + ri} ${cy}Z` : '');
      return hot(id, name, `<path class="ring" fill-rule="evenodd" d="${d}"/>`);
    };
    let s = open_(q, 340, 232, T('Circles inside circles: rational numbers, integers, natural numbers and counting numbers', 'دوائر داخل دوائر: الأعداد النسبية والصحيحة والطبيعية والعدّية'));
    [[R[0], COL.purple, COL.purpleD], [R[1], COL.green, COL.greenD], [R[2], COL.yellow, COL.yellowD], [R[3], COL.blue, COL.blueD]].forEach(([r, f, st]) => { s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${st}" stroke-width="3"/>`; });
    /* 1 Dec 2026: labels sit inside their own band, drawn after the tap rings so the dashed outlines never cross them; «Natural Numbers» on two lines (it was cut at the band's edge) */
    let L = lab(cx, cy - R[0] + 16, T('Rational Numbers', 'الأعداد النسبية'), { fs: 10.5 }) + lab(cx, cy - R[1] + 15, T('Integers', 'الأعداد الصحيحة'), { fs: 10 })
      + lab(cx, cy - R[2] + 11, T('Natural', 'الأعداد'), { fs: 9 }) + lab(cx, cy - R[2] + 21, T('Numbers', 'الطبيعية'), { fs: 9 }) + lab(cx, cy - 6, T('Counting', 'أعداد'), { fs: 8.6 }) + lab(cx, cy + 6, T('Numbers', 'العدّ'), { fs: 8.6 });
    if (p.samples) L += num(cx, cy + 22, '1  2  3', { fs: 10 }) + num(cx, cy - R[2] + 32, '0', { fs: 10 }) + num(cx - 66, cy + 6, '−3', { fs: 11 }) + num(cx + 66, cy + 6, '−7', { fs: 11 }) + num(cx - 92, cy + 30, '0.02', { fs: 11 }) + num(cx + 92, cy + 30, '10.5', { fs: 11 });
    if (tap) s += ring('stRat', T('Rational numbers ring', 'حلقة الأعداد النسبية'), R[0], R[1]) + ring('stInt', T('Integers ring', 'حلقة الأعداد الصحيحة'), R[1], R[2]) + ring('stNat', T('Natural numbers ring', 'حلقة الأعداد الطبيعية'), R[2], R[3]) + ring('stCnt', T('Counting numbers circle', 'دائرة أعداد العدّ'), R[3], 0);
    s += `<g pointer-events="none">${L}</g>`;
    return s + close_(q);
  }

  window.G6MATH = { primeFactors, vennParts, fmt };

  /* ================= Unit 3: a table, a balance scale, a photo ================= */
  function table6(q) {
    const p = (q && q.pic) || { head: [], rows: [] }, head = p.head || [], rows = p.rows || [], nc = Math.max(head.length, ...rows.map(r => r.length));
    const w = p.w || Array(nc).fill(Math.min(150, Math.floor(320 / nc))), W = w.reduce((a, b) => a + b, 0) + 20, rh = 30, H = 20 + rh * (rows.length + (head.length ? 1 : 0));
    const name = T('A table with ' + rows.length + ' rows', 'جدول فيه ' + rows.length + ' صفوف');
    let s = open_(q, W, H, name), y = 10;
    const row = (cells, hd) => {
      let x = 10;
      cells.forEach((c, i) => {
        const ask = c === '?';
        s += `<rect x="${x}" y="${y}" width="${w[i]}" height="${rh}" fill="${hd ? COL.purple : ask ? '#fde3da' : '#fff'}" stroke="${COL.line}" stroke-width="1.5"/>`;
        s += num(x + w[i] / 2, y + rh / 2 + 5, esc(c), { fs: hd ? 12 : 13, fill: ask ? COL.coral : COL.ink, fw: hd ? 900 : 800 });
        x += w[i];
      });
      y += rh;
    };
    if (head.length) row(head, true);
    rows.forEach(r => row(r, false));
    return s + close_(q);
  }
  function scale6(q) {
    const p = (q && q.pic) || {}, t = p.tilt == null ? 0 : p.tilt, a = t * 9, W = 340, H = 222;
    const name = T('A balance scale with an expression on each pan', 'ميزان ذو كفتين على كل كفة مقدار');
    const cx = 170, cy = 40, rad = a * Math.PI / 180, L = 100, lx = cx - L * Math.cos(rad), ly = cy - L * Math.sin(rad), rx = cx + L * Math.cos(rad), ry = cy + L * Math.sin(rad);
    const pan = (x, y, txt) => `<path d="M${f1(x)} ${f1(y)}L${f1(x - 44)} ${f1(y + 62)}M${f1(x)} ${f1(y)}L${f1(x + 44)} ${f1(y + 62)}" stroke="${COL.line}" stroke-width="2"/><path d="M${f1(x - 56)} ${f1(y + 62)}H${f1(x + 56)}Q${f1(x)} ${f1(y + 92)} ${f1(x - 56)} ${f1(y + 62)}Z" fill="${COL.yellow}" stroke="${COL.yellowD}" stroke-width="2.5"/>` + `<rect x="${f1(x - 66)}" y="${f1(y + 98)}" width="132" height="30" rx="9" fill="#fff" stroke="${COL.ink}" stroke-width="2"/>` + num(x, y + 119, esc(txt), { fs: 14 });
    let s = open_(q, W, H, name);
    s += `<path d="M${cx} ${cy}V150M126 152H214" stroke="${COL.ink}" stroke-width="6" stroke-linecap="round"/><path d="M${f1(lx)} ${f1(ly)}L${f1(rx)} ${f1(ry)}" stroke="${COL.ink}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="${COL.yellowD}"/>`;
    s += pan(lx, ly, p.l || '') + pan(rx, ry, p.r || '');
    if (p.tilt === null) s += num(cx, 24, '?', { fs: 20, fill: COL.coral });
    return s + close_(q);
  }
  function m6Photo(q) {
    const p = (q && q.pic) || {}, label = p.label || T('A picture', 'صورة');
    const img = `<defs><clipPath id="m6c_${esc(p.img)}"><rect x="10" y="10" width="300" height="300" rx="18"/></clipPath></defs><image href="math/assets/${esc(p.img)}.webp" x="10" y="10" width="300" height="300" clip-path="url(#m6c_${esc(p.img)})" preserveAspectRatio="xMidYMid slice"/>`;
    return open_(q, 320, 320, label) + img + close_(q);
  }

  /* ================= Unit 4: pan balance, inequality on a number line, signs ================= */
  function pan6(q) {
    const p = (q && q.pic) || {}, W = 340, H = 210, name = T('A pan balance with x blocks and 1 blocks', 'ميزان ذو كفتين عليه قطع x وقطع 1');
    const side = (cx, o) => {
      o = o || {}; let s = '', y = 118;
      for (let i = 0; i < (o.x || 0); i++) { s += `<rect x="${cx - 46}" y="${y - 16}" width="92" height="16" rx="3" fill="#f6a54b" stroke="#c46f1c" stroke-width="1.5"/>` + lab(cx, y - 4, 'x', { fs: 11, fill: '#fff' }); y -= 17; }
      const n = o.ones || 0, per = 5, rows = Math.ceil(n / per);
      for (let i = 0; i < n; i++) { const r = Math.floor(i / per), c = i % per, w = Math.min(per, n - r * per), x0 = cx - w * 9; s += `<rect x="${x0 + c * 18}" y="${y - 17 - r * 17}" width="16" height="16" rx="2" fill="#7a5cc4" stroke="#4f3896" stroke-width="1"/>` + lab(x0 + c * 18 + 8, y - 5 - r * 17, '1', { fs: 9, fill: '#fff' }); }
      return s;
    };
    let s = open_(q, W, H, name);
    s += `<rect x="40" y="170" width="260" height="22" rx="6" fill="#cfd8df" stroke="${COL.ink}" stroke-width="2"/><rect x="160" y="130" width="20" height="42" fill="#cfd8df" stroke="${COL.ink}" stroke-width="2"/><circle cx="170" cy="138" r="12" fill="#e9eef2" stroke="${COL.ink}" stroke-width="2"/>`;
    s += `<rect x="30" y="120" width="120" height="10" rx="4" fill="#b9c4cc" stroke="${COL.ink}" stroke-width="2"/><rect x="190" y="120" width="120" height="10" rx="4" fill="#b9c4cc" stroke="${COL.ink}" stroke-width="2"/>`;
    s += side(90, p.l) + side(250, p.r);
    return s + close_(q);
  }
  function ineq6(q) {
    const p = (q && q.pic) || {}, min = p.min == null ? -8 : p.min, max = p.max == null ? 5 : p.max, span = max - min, X0 = 24, W = 292, Y = 74, X = v => X0 + (v - min) / span * W;
    const name = T('An inequality drawn on a number line', 'متباينة مرسومة على خط الأعداد');
    let s = open_(q, 340, 110, name);
    s += `<path d="M10 ${Y}H330" stroke="${COL.ink}" stroke-width="2.5"/><path d="M18 ${Y - 6}L8 ${Y}L18 ${Y + 6}M322 ${Y - 6}L332 ${Y}L322 ${Y + 6}" fill="none" stroke="${COL.ink}" stroke-width="2.5"/>`;
    for (let v = min; v <= max; v++) s += `<path d="M${f1(X(v))} ${Y - 6}V${Y + 6}" stroke="${COL.ink}" stroke-width="2"/>` + num(X(v), Y + 24, fmt(v), { fs: 11 });
    if (p.v != null) {
      const xv = X(p.v), end = p.dir > 0 ? 326 : 14;
      s += `<path d="M${f1(xv)} ${Y - 10}V${Y - 26}H${f1(end)}" fill="none" stroke="${COL.ink}" stroke-width="2.5"/><path d="M${f1(end - 8 * p.dir)} ${Y - 32}L${f1(end)} ${Y - 26}L${f1(end - 8 * p.dir)} ${Y - 20}" fill="none" stroke="${COL.ink}" stroke-width="2.5"/>`;
      if (p.dots) for (let v = Math.ceil(min); v <= max; v++) if ((p.dir > 0 ? v > p.v : v < p.v)) s += `<circle cx="${f1(X(v))}" cy="${Y}" r="6" fill="${COL.purpleD}"/>`;
      s += `<circle cx="${f1(xv)}" cy="${Y}" r="7" fill="${p.closed ? COL.purpleD : '#fff'}" stroke="${COL.purpleD}" stroke-width="3"/>`;
      if (p.eq) s += num(170, 18, p.eq, { fs: 15 });
    }
    return s + close_(q);
  }
  function sign6(q) {
    const p = (q && q.pic) || {}, kind = p.kind || 'speed';
    if (kind === 'speed') {
      const name = T('A round speed-limit sign', 'علامة دائرية لحد السرعة');
      return open_(q, 200, 200, name) + `<rect x="94" y="150" width="12" height="46" fill="#8a96a0"/><circle cx="100" cy="86" r="70" fill="#fff" stroke="#d8342c" stroke-width="16"/>` + num(100, 108, esc(p.n || 40), { fs: 56 }) + close_(q);
    }
    if (kind === 'sale') {
      const name = T('A yellow sale sign', 'لافتة تخفيضات صفراء');
      return open_(q, 220, 200, name) + `<rect x="30" y="18" width="160" height="164" rx="10" fill="#fbe14b" stroke="#c9a40e" stroke-width="4"/>` + num(110, 66, T('SALE', '\u2067الخصم\u2069'), { fs: 34 }) + num(110, 108, T('Starting at', '\u2067أسعار تبدأ من\u2069'), { fs: 18, fw: 800 }) + num(110, 148, T((p.price || '150.99') + ' LE', '\u2067' + (p.price || '150.99') + ' جنيهًا\u2069'), { fs: 24 }) + close_(q);
    }
    const name = T('A caution sign with weight limits', 'لافتة تحذير بحدود الوزن');
    return open_(q, 340, 190, name) + `<rect x="12" y="12" width="316" height="166" rx="10" fill="#fff" stroke="#d8342c" stroke-width="3"/><rect x="12" y="12" width="316" height="34" rx="10" fill="#d8342c"/>` + num(170, 36, T('CAUTION', '\u2067تحذير\u2069'), { fs: 18, fill: '#fff' }) + num(170, 72, T('Weight Restrictions', '\u2067القيود المرتبطة بالكتلة\u2069'), { fs: 15 })
      + num(170, 104, T('Vehicles stowed on the ramp (total):', '\u2067كتلة المركبات التي تقف على المنحدر:\u2069'), { fs: 12, fw: 800 }) + num(170, 122, T('not more than 47,000 kg', '\u2067لا تتجاوز 47,000 كجم\u2069'), { fs: 13 }) + num(170, 150, T('Vehicles crossing the ramp:', '\u2067كتلة المركبات التي تنتقل عبر المنحدر:\u2069'), { fs: 12, fw: 800 }) + num(170, 168, T('not more than 24,500 kg', '\u2067لا تتجاوز 24,500 كجم\u2069'), { fs: 13 }) + close_(q);
  }

  /* ================= Unit 5: a relationship on the coordinate plane ================= */
  function graph6(q) {
    const p = (q && q.pic) || {}, xmax = p.xmax || 6, ymax = p.ymax || 10, ys = p.ystep || 1, X0 = 46, Y0 = 196, GW = 260, GH = 170;
    const X = v => X0 + v / xmax * GW, Y = v => Y0 - v / ymax * GH;
    const name = T('A graph of points on a coordinate plane', 'تمثيل بياني لنقاط على المستوى الإحداثي');
    let s = open_(q, 330, 240, name);
    for (let v = 0; v <= xmax; v++) s += `<path d="M${f1(X(v))} ${Y0}V${f1(Y(ymax))}" stroke="#dfe7ee" stroke-width="1"/>` + num(X(v), Y0 + 16, fmt(v), { fs: 11 });
    for (let v = 0; v <= ymax + 1e-9; v += ys) s += `<path d="M${X0} ${f1(Y(v))}H${f1(X(xmax))}" stroke="#dfe7ee" stroke-width="1"/>` + num(X0 - 6, Y(v) + 4, fmt(Math.round(v * 100) / 100), { fs: 10, anchor: 'end' });
    s += `<path d="M${X0} ${Y0}H${f1(X(xmax) + 10)}M${X0} ${Y0}V${f1(Y(ymax) - 10)}" stroke="${COL.ink}" stroke-width="2.5"/>`;
    s += num(X(xmax) + 14, Y0 + 4, esc(p.xl || 'x'), { fs: 13, anchor: 'start' }) + num(X0, Y(ymax) - 16, esc(p.yl || 'y'), { fs: 13 });
    const pts = p.pts || [];
    if (p.line && pts.length > 1) s += `<path d="M${pts.map(([a, b]) => f1(X(a)) + ' ' + f1(Y(b))).join('L')}" fill="none" stroke="${COL.purple}" stroke-width="2" stroke-dasharray="5 4"/>`;
    pts.forEach(([a, b]) => { s += `<circle cx="${f1(X(a))}" cy="${f1(Y(b))}" r="5.5" fill="${COL.coral}" stroke="#fff" stroke-width="1.5"/>`; });
    return s + close_(q);
  }

  /* ================= Unit 6: dot plot, bar graph / histogram, box plot ================= */
  function dot6(q) {
    const p = (q && q.pic) || {}, min = p.min || 0, max = p.max == null ? 10 : p.max, n = p.n || {}, X0 = 26, W = 290, Y = 176, X = v => X0 + (v - min) / (max - min) * W;
    const name = T('A dot plot', 'تمثيل بالنقاط');
    let s = open_(q, 340, 226, name);
    if (p.title) s += num(170, 18, p.title, { fs: 13 });
    s += `<path d="M14 ${Y}H328" stroke="${COL.ink}" stroke-width="2"/>`;
    const lab = p.lab || 1, r = Math.max(3.2, Math.min(6, 200 / (max - min)));
    for (let v = min; v <= max; v++) s += `<path d="M${f1(X(v))} ${Y - (v % lab ? 3 : 5)}V${Y + (v % lab ? 3 : 5)}" stroke="${COL.ink}" stroke-width="1.5"/>` + (v % lab ? '' : num(X(v), Y + 19, fmt(v), { fs: 11 }));
    Object.keys(n).forEach(k => { for (let i = 0; i < n[k]; i++) s += `<circle cx="${f1(X(+k))}" cy="${f1(Y - 8 - r - i * (2 * r + 2.5))}" r="${f1(r)}" fill="${COL.purpleD}"/>`; });
    if (p.xl) s += num(170, Y + 40, p.xl, { fs: 12 });
    return s + close_(q);
  }
  function bars6(q) {
    const p = (q && q.pic) || {}, cats = p.cats || [], vals = p.vals || [], ymax = p.ymax || 10, step = p.step || 1, X0 = 50, Y0 = 186, GW = 270, GH = 150;
    const bw = GW / cats.length, Y = v => Y0 - v / ymax * GH, pal = ['#f0a33a', '#3aa0c8', '#2e9e6b', '#e2603f', '#8a6cc7', '#f2b134', '#5fb7a6', '#c86f9a'];
    const name = T(p.hist ? 'A histogram' : 'A bar graph', p.hist ? 'مدرج تكراري' : 'تمثيل بالأعمدة');
    let s = open_(q, 340, 246, name);
    if (p.title) s += num(190, 18, p.title, { fs: 13 });
    for (let v = 0; v <= ymax + 1e-9; v += step) s += `<path d="M${X0} ${f1(Y(v))}H${X0 + GW}" stroke="#dfe7ee" stroke-width="1"/>` + num(X0 - 6, Y(v) + 4, fmt(v), { fs: 10, anchor: 'end' });
    cats.forEach((c, i) => {
      const gap = p.hist ? 0 : bw * .22, x = X0 + i * bw + gap / 2, w = bw - gap, v = vals[i] || 0;
      if (v) s += `<rect x="${f1(x)}" y="${f1(Y(v))}" width="${f1(w)}" height="${f1(Y0 - Y(v))}" fill="${p.hist ? '#3aa0c8' : pal[i % pal.length]}" stroke="${COL.ink}" stroke-width="1.5"/>`;
      s += num(X0 + i * bw + bw / 2, Y0 + 15, c, { fs: cats.length > 6 ? 7.5 : 10 });
    });
    s += `<path d="M${X0} ${Y0 - GH - 6}V${Y0}H${X0 + GW + 6}" fill="none" stroke="${COL.ink}" stroke-width="2"/>`;
    if (p.xl) s += num(X0 + GW / 2, Y0 + 34, p.xl, { fs: 11 });
    if (p.yl) s += `<text x="14" y="${Y0 - GH / 2}" transform="rotate(-90 14 ${Y0 - GH / 2})" text-anchor="middle" font-size="10" font-weight="900" fill="${COL.ink}">${esc(p.yl)}</text>`;
    return s + close_(q);
  }
  function box6(q) {
    const p = (q && q.pic) || {}, f = p.five || [0, 2, 5, 8, 10], min = p.min == null ? 0 : p.min, max = p.max == null ? 20 : p.max, step = p.step || 2;
    const X0 = 22, W = 296, X = v => X0 + (v - min) / (max - min) * W, Yb = 70, Yl = 150;
    const name = T('A box plot over a number line', 'مخطط صندوقي فوق خط أعداد');
    let s = open_(q, 340, 186, name);
    s += `<path d="M${f1(X(f[0]))} ${Yb}H${f1(X(f[1]))}M${f1(X(f[3]))} ${Yb}H${f1(X(f[4]))}" stroke="${COL.purpleD}" stroke-width="2.5"/>`;
    s += `<rect x="${f1(X(f[1]))}" y="${Yb - 22}" width="${f1(X(f[3]) - X(f[1]))}" height="44" fill="#efe9fb" stroke="${COL.purpleD}" stroke-width="2.5"/><path d="M${f1(X(f[2]))} ${Yb - 22}V${Yb + 22}" stroke="${COL.purpleD}" stroke-width="2.5"/>`;
    s += `<circle cx="${f1(X(f[0]))}" cy="${Yb}" r="4.5" fill="${COL.purpleD}"/><circle cx="${f1(X(f[4]))}" cy="${Yb}" r="4.5" fill="${COL.purpleD}"/>`;
    if (p.show) [0, 1, 2, 3, 4].forEach(i => { s += num(X(f[i]), i === 0 || i === 4 ? Yb - 12 : Yb - 30, fmt(f[i]), { fs: 11 }); });
    if (p.tags) p.tags.forEach((t, i) => { const dx = (p.tagdx || [])[i] || 0; if (t) s += `<rect x="${f1(X(f[i]) + dx - 10)}" y="${i % 2 ? 2 : 14}" width="20" height="20" rx="4" fill="#fff" stroke="${COL.ink}" stroke-width="1.5"/>` + num(X(f[i]) + dx, (i % 2 ? 2 : 14) + 15, t, { fs: 12 }) + `<path d="M${f1(X(f[i]) + dx)} ${(i % 2 ? 22 : 34)}L${f1(X(f[i]))} ${Yb - (i === 0 || i === 4 ? 6 : 24)}" stroke="${COL.ink}" stroke-width="1.2"/>`; });
    s += `<path d="M10 ${Yl}H330" stroke="${COL.ink}" stroke-width="2"/>`;
    for (let v = min; v <= max + 1e-9; v += step) s += `<path d="M${f1(X(v))} ${Yl - 5}V${Yl + 5}" stroke="${COL.ink}" stroke-width="1.5"/>` + num(X(v), Yl + 19, fmt(v), { fs: 10 });
    return s + close_(q);
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { numLine6, vennGCF, factorTree, boxPack, bagFrac, setsCircles, table6, scale6, m6Photo, pan6, ineq6, sign6, graph6, dot6, bars6, box6 });
})();
