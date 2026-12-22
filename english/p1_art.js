/* English · Prep 1 pictures (CH_DIAGRAMS). Nothing is copied from the school book.
   Unit 1 "Life in a Digital World" (22 Dec 2026): pictures generated with Workers AI (job ep1u1 on branch images), reviewed, saved as english/assets/p1d_*.webp (560 px).
     pdev6, pdev4  tap pictures of digital devices
     freq6         tap chart of the adverbs of frequency (100, 90, 70, 50, 10, 0 %), drawn in code; the words are never written on it
     freqMark      the same chart with "?" over one bar (q.pic.mark = 'fqU')
     photo         (q.pic.src = ['p1d_…'], one to three pictures side by side)
   Every fig honours q.pic.plain (inner markup only, for the game scene). Screen-reader names describe the picture, never the word the question asks for. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const INK = '#1f3d57', FONT = 'Nunito, Cairo, sans-serif';
  const hot = (id, name, inner) => `<g class="hot" data-id="${id}" role="button" tabindex="0" aria-label="${esc(name)}">${inner}</g>`;
  const ringEl = (cx, cy, rx, ry) => `<ellipse class="ring" cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`;
  const wrap = (w, h, label, inner, plain) => (plain ? inner : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`);
  const IMG = f => `english/assets/${f}.webp`;
  let clipN = 0;
  function tile(file, x, y, s) {
    const id = 'p1c' + (++clipN), r = s * .18, x0 = x - s / 2, y0 = y - s / 2;
    return `<clipPath id="${id}"><rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}"/></clipPath>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="#fff"/>`
      + `<image href="${IMG(file)}" x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="#fff" stroke-width="3"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="${INK}" stroke-opacity=".18" stroke-width="1.2"/>`;
  }
  /* id -> [file, screen-reader name] */
  const PH = {
    pdKey: ['p1d_t_keyboard', 'a long flat board with many small blank buttons'], pdMouse: ['p1d_t_mouse', 'a small oval thing with two buttons and a wheel'],
    pdHead: ['p1d_t_headphones', 'two ear cups joined by a band'], pdCam: ['p1d_t_webcam', 'a small round lens on top of a computer'],
    pdMic: ['p1d_t_microphone', 'a silver round head on a small stand'], pdPrint: ['p1d_t_printer', 'a white box with a sheet of paper coming out'],
    pdBoard: ['p1d_t_smartboard', 'a very wide white screen on a classroom wall'], pdSpeak: ['p1d_t_speakers', 'two black boxes with round cones'],
    pdLap: ['p2e_laptop', 'an open computer that folds'], pdTab: ['p2e_tablet', 'a flat screen lying on a table']
  };
  function photoGrid(q, ids, w, h, cols, s, label) {
    const pic = (q && q.pic) || {}, plain = !!pic.plain, only = pic.only || ids, n = only.length, c = pic.cols || Math.min(cols, n), rows = Math.ceil(n / c);
    const gx = w / c, gy = h / rows, pos = {};
    only.forEach((id, i) => { const row = Math.floor(i / c), inRow = row === rows - 1 ? n - row * c : c, x0 = (w - inRow * gx) / 2; pos[id] = [x0 + gx * (i % c) + gx / 2, gy * row + gy / 2]; });
    let out = plain ? '' : `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    only.forEach(id => { const [x, y] = pos[id]; out += tile(PH[id][0], x, y, s); });
    if (!plain) only.forEach(id => { const [x, y] = pos[id]; out += hot(id, PH[id][1], ringEl(x, y, s * .52, s * .52)); });
    return { svg: wrap(w, h, label, out, plain), pos };
  }
  const gridFig = (ids, w, h, cols, s, label) => {
    const fn = q => photoGrid(q, ids, w, h, cols, s, label).svg;
    fn.rings = q => { const { pos } = photoGrid(q, ids, w, h, cols, s, ''); const o = {}, r = s * .52; Object.keys(pos).forEach(id => { o[id] = [pos[id][0] - r, pos[id][1] - r, 2 * r, 2 * r]; }); return o; };
    return fn;
  };
  const pdev6 = gridFig(['pdKey', 'pdMouse', 'pdHead', 'pdCam', 'pdMic', 'pdPrint'], 340, 240, 3, 100, 'Six pictures of digital devices');
  const pdev4 = gridFig(['pdBoard', 'pdLap', 'pdSpeak', 'pdTab'], 340, 260, 2, 118, 'Four pictures of digital devices');

  /* the book's chart of frequency, drawn in code (exact heights) */
  const FQ = [['fqA', 100], ['fqU', 90], ['fqO', 70], ['fqS', 50], ['fqR', 10], ['fqN', 0]];
  const FX = i => 35 + i * 54, FB = 176, FH = 1.35;
  function chart(mark, plain, label, hots) {
    let s = plain ? '' : '<rect width="340" height="215" rx="14" fill="#fbf6e6"/>';
    FQ.forEach(([id, v], i) => {
      const x = FX(i), h = v * FH;
      if (v) s += `<rect x="${x - 19}" y="${f1(FB - h)}" width="38" height="${f1(h)}" rx="5" fill="${mark === id ? '#f2b134' : '#46bd8a'}"/>`;
      s += `<text x="${x}" y="${FB + 20}" text-anchor="middle" direction="ltr" font-family="${FONT}" font-size="14" font-weight="800" fill="${INK}">${v}%</text>`;
      if (mark === id) s += `<text x="${x}" y="${f1(FB - h - 8)}" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="900" fill="#e2603f">?</text>`;
    });
    s += `<path d="M10 ${FB}H330" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
    if (hots) FQ.forEach(([id, v], i) => { s += hot(id, v ? 'a bar at ' + v + ' percent' : 'an empty place at 0 percent', fqRing(i, 0)); });
    return wrap(340, 215, label, s, plain);
  }
  const fqRing = (i, dy) => { const h = Math.max(FQ[i][1] * FH, 34); return `<rect class="ring" x="${FX(i) - 25}" y="${f1(FB - h - 6 + dy)}" width="50" height="${f1(h + 34)}" rx="12"/>`; };
  const freq6 = q => chart(null, q && q.pic && q.pic.plain, 'A chart of six percentages, from the tallest bar to an empty place', !(q && q.pic && q.pic.plain));
  const freqMark = q => chart(q && q.pic && q.pic.mark, q && q.pic && q.pic.plain, 'A chart of six percentages with a question mark over one bar', false);

  function photo(q) {   // one to three pictures side by side for a single question
    const pic = (q && q.pic) || {}, src = pic.src || [], n = src.length || 1, w = 340, h = 160, gx = w / n, s = n === 1 ? 148 : 136;
    let out = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => { out += tile(f, gx * i + gx / 2, h / 2, s); });
    return wrap(w, h, pic.label || 'A picture for the question', out, pic.plain);
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { pdev6, pdev4, freq6, freqMark, photo });
  window.EP1ART = { FQ, fqRing, PH, tile, photoGrid, ringEl, hot, f1, esc, INK, FONT, IMG };
})();
