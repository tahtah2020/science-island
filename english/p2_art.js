/* English · Prep 2 pictures (CH_DIAGRAMS). Nothing is copied from the school book.
   Unit 1 "Gen Alpha" (18 Dec 2026): pictures generated with Workers AI (job ep2u1 on branch images), reviewed one by one,
   saved as english/assets/p2e_*.webp (560 px).
     Tap pictures (rounded tiles, pictures clipped inside): dev6 (Unit 1), sec6 (Unit 2 "My Digital Footprint", pictures p2f_t_*).
     ch6 (Unit 3 "Facing Challenges", pictures p2g_t_*)
     photo  (q.pic.src = ['p2e_balance', …], one to three pictures side by side for a single question; never a picture that shows the answer in words)
   Every fig honours q.pic.plain (inner markup only, for the game scene) and q.pic.only = [ids] (draws only those tiles).
   Screen-reader names describe the picture, never the word the question asks for. */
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
    const id = 'p2c' + (++clipN), r = s * .18, x0 = x - s / 2, y0 = y - s / 2;
    return `<clipPath id="${id}"><rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}"/></clipPath>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="#fff"/>`
      + `<image href="${IMG(file)}" x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="#fff" stroke-width="3"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="${INK}" stroke-opacity=".18" stroke-width="1.2"/>`;
  }
  /* id -> [file, screen-reader name] */
  const PH = {
    dvPhone: ['p2e_smartphone', 'a small screen with colored squares, held upright'], dvTablet: ['p2e_tablet', 'a flat screen lying on a table'],
    dvLaptop: ['p2e_laptop', 'an open computer with a keyboard'], dvHead: ['p2e_headphones', 'two ear cups joined by a band'],
    dvEmoji: ['p2e_emojis', 'round yellow faces on a screen'], dvGame: ['p2e_controller', 'a handheld pad with two sticks and four buttons'],
    scLock: ['p2f_t_lock', 'a closed golden lock'], scSteps: ['p2f_t_steps', 'four blue footprints on a floor'],
    scPass: ['p2f_t_pass', 'a small box with a row of dots and an eye symbol'], scGear: ['p2f_t_gear', 'a big grey gear wheel and a small blue one'],
    scCloud: ['p2f_t_cloud', 'a blue cloud with a folder, a photo and a document'], scUpdate: ['p2f_t_update', 'a phone with a circular arrow and a progress bar'],
    chJam: ['p2g_t_jam', 'a road packed with cars standing close together'], chFlyover: ['p2g_t_flyover', 'a curved road bridge above a street'],
    chMonorail: ['p2g_t_monorail', 'a white train on a single raised rail'], chTunnel: ['p2g_t_tunnel', 'an arched dark opening in a hillside with cars going in'],
    chObstacle: ['p2g_t_obstacle', 'a big grey rock lying across a path'], chStress: ['p2g_t_stressed', 'a boy at a desk full of books holding his head']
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
  const dev6 = gridFig(['dvPhone', 'dvTablet', 'dvLaptop', 'dvHead', 'dvEmoji', 'dvGame'], 340, 240, 3, 100, 'Six pictures of things people use online');
  const sec6 = gridFig(['scLock', 'scSteps', 'scPass', 'scGear', 'scCloud', 'scUpdate'], 340, 240, 3, 100, 'Six pictures of things used to stay safe online');
  const ch6 = gridFig(['chJam', 'chFlyover', 'chMonorail', 'chTunnel', 'chObstacle', 'chStress'], 340, 240, 3, 100, 'Six pictures from the city and from school');

  function photo(q) {   // one to three pictures side by side for a single question
    const pic = (q && q.pic) || {}, src = pic.src || [], n = src.length || 1, w = 340, h = 160, gx = w / n, s = n === 1 ? 148 : 136;
    let out = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => { out += tile(f, gx * i + gx / 2, h / 2, s); });
    return wrap(w, h, pic.label || 'A picture for the question', out, pic.plain);
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { dev6, sec6, ch6, photo });
  window.EP2ART = { PH, tile, photoGrid, ringEl, hot, f1, esc, INK, FONT, IMG };
})();
