/* English · Prep 1 pictures (CH_DIAGRAMS). Nothing is copied from the school book.
   Unit 1 "Life in a Digital World" (22 Dec 2026): pictures generated with Workers AI (job ep1u1 on branch images), reviewed, saved as english/assets/p1d_*.webp (560 px).
     pdev6, pdev4  tap pictures of digital devices
     freq6         tap chart of the adverbs of frequency (100, 90, 70, 50, 10, 0 %), drawn in code; the words are never written on it
     freqMark      the same chart with "?" over one bar (q.pic.mark = 'fqU')
     photo         (q.pic.src = ['p1d_…'], one to three pictures side by side)
   Unit 2 "Learning to Learn" (22 Dec 2026): pictures english/assets/p1l_*.webp (job ep1u2).
     pstudy6       tap picture of six study tools and activities
     spider6       tap spidergram (main idea in the middle, five legs), drawn in code; no words on it
     spiderMark    the same spidergram with "?" on one part (q.pic.mark = 'spMid', 'spDev'…)
   Unit 3 "Role Models" (22 Dec 2026): pictures english/assets/p1r_*.webp (job ep1u3).
     prole6        tap picture of six things from the lives of role models
   Unit 4 "Smart Choices" (22 Dec 2026): pictures english/assets/p1s_*.webp (job ep1u4).
     psmart6       tap picture of six things from the unit
   Unit 5 "Future Dreams" (22 Dec 2026): pictures english/assets/p1j_*.webp (job ep1u5).
     pfut6         tap picture of six things that belong to jobs
   Unit 6 "Global Citizens" (22 Dec 2026): pictures english/assets/p1g_*.webp (job ep1u6).
     pglob6        tap picture of six things that help people and the planet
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
    psMap: ['p1l_t_mindmap', 'bubbles joined by coloured lines on paper'], psChart: ['p1l_t_chart', 'coloured bars and a circle on paper'], psNotes: ['p1l_t_notes', 'an open notebook with small coloured papers'],
    psExp: ['p1l_t_experiment', 'glass bottles with coloured liquids'], psModel: ['p1l_t_model', 'a small house made of sticks'], psBooks: ['p1l_t_books', 'a pile of closed covers'],
    prMicro: ['p1r_t_microscope', 'a metal tool with a tube to look through'], prGlobe: ['p1r_t_globe', 'a blue and green ball on a wooden stand'], prMedal: ['p1r_t_medal', 'a round golden thing on a red ribbon'],
    prMed: ['p1r_t_medicine', 'a bottle, a spoon and small white pieces'], prBooks: ['p1r_t_books', 'thick closed covers and a pen'], prUni: ['p1r_t_university', 'a big stone building with columns'],
    pcCake: ['p1s_t_cake', 'a round thing with lit candles'], pcSign: ['p1s_t_sign', 'a wooden post with two blank arrows'], pcTarget: ['p1s_t_target', 'red and white circles with an arrow in the middle'],
    pcAid: ['p1s_t_bandage', 'a white box and a roll of white cloth'], pcPipe: ['p1s_t_pipes', 'grey metal tubes with a tap'], pcWet: ['p1s_t_wet', 'a yellow stand on a shiny floor'],
    pjStet: ['p1j_t_stetho', 'a black tube with a round silver end'], pjHelm: ['p1j_t_helmet', 'a yellow hard hat'], pjDes: ['p1j_t_design', 'coloured pencils, scissors and pieces of cloth'],
    pjBoard: ['p1j_t_board', 'a green board on a wooden stand'], pjCat: ['p1j_t_catpaw', 'a small animal with a white bandage'], pjCap: ['p1j_t_gradcap', 'a black square cap and a rolled paper'],
    pgBot: ['p1g_t_bottle', 'a steel bottle and a cloth bag'], pgGlo: ['p1g_t_gloves', 'two yellow things for the hands'], pgBin: ['p1g_t_bin', 'a green plastic container with a lid and wheels'],
    pgSap: ['p1g_t_sapling', 'a small green plant in a pot'], pgTro: ['p1g_t_trophy', 'a golden cup with two handles'], pgClo: ['p1g_t_clothes', 'a cardboard box with folded things'],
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

  const pstudy6 = gridFig(['psMap', 'psChart', 'psNotes', 'psExp', 'psModel', 'psBooks'], 340, 240, 3, 100, 'Six pictures of study tools and activities');

  const prole6 = gridFig(['prMicro', 'prGlobe', 'prMedal', 'prMed', 'prBooks', 'prUni'], 340, 240, 3, 100, 'Six pictures from the lives of role models');

  const psmart6 = gridFig(['pcCake', 'pcSign', 'pcTarget', 'pcAid', 'pcPipe', 'pcWet'], 340, 240, 3, 100, 'Six pictures of things from the unit');

  const pfut6 = gridFig(['pjStet', 'pjHelm', 'pjDes', 'pjBoard', 'pjCat', 'pjCap'], 340, 240, 3, 100, 'Six pictures of things that belong to jobs');

  const pglob6 = gridFig(['pgBot', 'pgGlo', 'pgBin', 'pgSap', 'pgTro', 'pgClo'], 340, 240, 3, 100, 'Six pictures of things that help people and the planet');

  /* the spidergram of Unit 2 lesson 3, drawn in code */
  const SP = [['spMid', 170, 108, 40, 40, 'the circle in the middle'], ['spBen', 170, 25, 46, 17, 'the box at the top'], ['spDev', 282, 66, 46, 17, 'the upper box on the right'], ['spApp', 282, 160, 46, 17, 'the lower box on the right'], ['spStu', 58, 160, 46, 17, 'the lower box on the left'], ['spMed', 58, 66, 46, 17, 'the upper box on the left']];
  const spRing = i => ringEl(SP[i][1], SP[i][2], SP[i][3] + 6, SP[i][4] + 6);
  function spiderSvg(mark, plain, label, hots) {
    let s = plain ? '' : '<rect width="340" height="215" rx="14" fill="#fbf6e6"/>';
    SP.slice(1).forEach(([, x, y]) => { s += `<path d="M170 108L${x} ${y}" stroke="#46bd8a" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"/>`; });
    SP.forEach(([id, x, y, rx, ry], i) => {
      const m = mark === id;
      s += i ? `<rect x="${x - rx}" y="${y - ry}" width="${2 * rx}" height="${2 * ry}" rx="17" fill="${m ? '#fdeab8' : '#fff'}" stroke="#46bd8a" stroke-width="3"/>` : `<circle cx="${x}" cy="${y}" r="${rx}" fill="${m ? '#fdeab8' : '#d8f1e4'}" stroke="#46bd8a" stroke-width="4"/>`;
      if (m) s += `<text x="${x}" y="${y + 9}" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="900" fill="#e2603f">?</text>`;
    });
    if (hots) SP.forEach((p, i) => { s += hot(p[0], p[5], spRing(i)); });
    return wrap(340, 215, label, s, plain);
  }
  const spider6 = q => { const pl = !!(q && q.pic && q.pic.plain); return spiderSvg(null, pl, 'A diagram: a circle joined to five boxes', !pl); };
  const spiderMark = q => spiderSvg(q && q.pic && q.pic.mark, q && q.pic && q.pic.plain, 'A diagram: a circle joined to five boxes, with a question mark on one part', false);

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
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { pdev6, pdev4, freq6, freqMark, pstudy6, prole6, psmart6, pfut6, pglob6, spider6, spiderMark, photo });
  window.EP1ART = { FQ, fqRing, SP, spRing, PH, tile, photoGrid, ringEl, hot, f1, esc, INK, FONT, IMG };
})();
