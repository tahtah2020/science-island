/* English · Grade 6 pictures (CH_DIAGRAMS). Nothing is copied from the school book.
   Units 1 "Amazing Places in Egypt" and 2 "Our Nature" (3 Dec 2026): pictures generated with Workers AI (jobs g6e_u1, g6e_u2 on branch images),
   reviewed one by one, saved as english/assets/g6_*.webp (560 px).
     Tap pictures (rounded tiles, pictures clipped inside): day6, reef3, vlg6, er6, school4 (unit 1); plants4, care3, nile3, ei6, rayan4 (unit 2).
     photo  (q.pic.src = ['g6_bear', …], one to three pictures side by side for a single question; never a picture that shows the answer in words)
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
    const id = 'g6c' + (++clipN), r = s * .18, x0 = x - s / 2, y0 = y - s / 2;
    return `<clipPath id="${id}"><rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}"/></clipPath>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="#fff"/>`
      + `<image href="${IMG(file)}" x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="#fff" stroke-width="3"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="${INK}" stroke-opacity=".18" stroke-width="1.2"/>`;
  }
  /* id -> [file, screen-reader name] */
  const PH = {
    plSouv: ['g6_souvenirs', 'a boy at a market stall with coloured plates'], plFurn: ['g6_furniture', 'a man working with wood'], plMusic: ['g6_music', 'a girl with a violin'],
    plMus6: ['g6_museum', 'a boy in a hall with old statues'], plSites: ['g6_sites', 'a tourist between big stone columns'], plPhotos: ['g6_photos', 'a boy with a camera'],
    rfCoral: ['g6_coral', 'colourful rocks and fish under water'], rfSnorkel: ['g6_snorkel', 'a boy in the sea with a mask and a tube'], rfLand: ['g6_landscape', 'mountains and a wide plain'],
    vgFish: ['g6_fishermen', 'two men in a boat'], vgNet: ['g6_net', 'rope and string on a boat'], vgHarvest: ['g6_harvest', 'farmers in a wheat field'],
    vgLoom: ['g6_loom', 'a woman at a big wooden machine'], vgDye: ['g6_dye', 'wool and pots of coloured liquid'], vgWalk: ['g6_accompany', 'a girl and her grandfather on a road'],
    erBear: ['g6_bear', 'a big brown animal'], erStare: ['g6_stare', 'a boy with wide open eyes'], erSquare: ['g6_square', 'a big open place in a city at night'],
    erScared: ['g6_scared', 'a boy with his hands up'], erWear: ['g6_wear', 'hands on shirt buttons'], erAir: ['g6_airport', 'a plane and a tower'],
    scBooks: ['g6_books', 'children at desks in a classroom'], scFlag: ['g6_flag', 'children in a line in the school yard'], scPack: ['g6_pack', 'a girl with a school bag'],
    scPlay: ['g6_playground', 'boys running outside'],
    ptFert: ['g6_fertilizer', 'dark soil in two hands'], ptWeeds: ['g6_weeds', 'a plant in a crack'], ptHib: ['g6_hibiscus', 'dark red dry flowers in a spoon'], ptBasil: ['g6_basil', 'a green plant in a pot'],
    cpPull: ['g6_pullout', 'a hand in the grass'], cpPlant: ['g6_plant', 'gloves and a small tree'], cpWater: ['g6_water', 'a hose and flowers'],
    nlKing: ['g6_kingfisher', 'a blue and orange bird on a branch'], nlCroc: ['g6_crocodile', 'a big animal on a river bank'], nlTil: ['g6_tilapia', 'a fish on a plate'],
    eiPin: ['g6_pin', 'a small green thing with a point'], eiDesk: ['g6_desk', 'a wooden table with drawers'], eiNet: ['g6_bnet', 'a net with a red handle'],
    eiGift: ['g6_gift', 'a box with a ribbon'], eiShelf: ['g6_shelf', 'a board on a wall'], eiHill: ['g6_hill', 'green land under a blue sky'],
    ryFall: ['g6_waterfall', 'white water falling'], ryLake: ['g6_lake', 'calm blue water in the desert'], rySkel: ['g6_skeleton', 'long old bones in the sand'], ryDunes: ['g6_dunes', 'sand hills and camels']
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
  const day6 = gridFig(['plSouv', 'plFurn', 'plMusic', 'plMus6', 'plSites', 'plPhotos'], 340, 240, 3, 100, 'Six pictures of things people do in Egypt');
  const reef3 = gridFig(['rfCoral', 'rfSnorkel', 'rfLand'], 340, 130, 3, 100, 'Three pictures from Ras Mohamed');
  const vlg6 = gridFig(['vgFish', 'vgNet', 'vgHarvest', 'vgLoom', 'vgDye', 'vgWalk'], 340, 240, 3, 100, 'Six pictures of village life');
  const er6 = gridFig(['erBear', 'erStare', 'erSquare', 'erScared', 'erWear', 'erAir'], 340, 240, 3, 100, 'Six pictures');
  const school4 = gridFig(['scBooks', 'scFlag', 'scPack', 'scPlay'], 340, 240, 2, 106, 'Four pictures of a school day');
  const plants4 = gridFig(['ptFert', 'ptWeeds', 'ptHib', 'ptBasil'], 340, 240, 2, 106, 'Four pictures of plants');
  const care3 = gridFig(['cpPull', 'cpPlant', 'cpWater'], 340, 130, 3, 100, 'Three pictures of a garden');
  const nile3 = gridFig(['nlKing', 'nlCroc', 'nlTil'], 340, 130, 3, 100, 'Three animals of the Nile');
  const ei6 = gridFig(['eiPin', 'eiDesk', 'eiNet', 'eiGift', 'eiShelf', 'eiHill'], 340, 240, 3, 100, 'Six pictures');
  const rayan4 = gridFig(['ryFall', 'ryLake', 'rySkel', 'ryDunes'], 340, 240, 2, 106, 'Four pictures from Fayoum');

  function photo(q) {   // one to three pictures side by side for a single question
    const pic = (q && q.pic) || {}, src = pic.src || [], n = src.length || 1, w = 340, h = 160, gx = w / n, s = n === 1 ? 148 : 136;
    let out = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => { out += tile(f, gx * i + gx / 2, h / 2, s); });
    return wrap(w, h, pic.label || 'A picture for the question', out, pic.plain);
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { day6, reef3, vlg6, er6, school4, plants4, care3, nile3, ei6, rayan4, photo });
  window.E6ART = { PH, tile, photoGrid, ringEl, hot, f1, esc, INK, FONT, IMG };
})();
