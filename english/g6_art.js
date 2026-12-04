/* English · Grade 6 pictures (CH_DIAGRAMS). Nothing is copied from the school book.
   Units 1 "Amazing Places in Egypt" and 2 "Our Nature" (3 Dec 2026): pictures generated with Workers AI (jobs g6e_u1, g6e_u2 on branch images),
   reviewed one by one, saved as english/assets/g6_*.webp (560 px).
     Tap pictures (rounded tiles, pictures clipped inside): day6, reef3, vlg6, er6, school4 (unit 1); plants4, care3, nile3, ei6, rayan4 (unit 2); work8, rose4, syl6 (unit 3); mat8, mine3, oo6 (unit 4); trv8, verb4 (unit 5); wat9 (unit 6).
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
    plSouv: ['g6_souvenirs', 'a boy at a market stall with colored plates'], plFurn: ['g6_furniture', 'a man working with wood'], plMusic: ['g6_music', 'a girl with a violin'],
    plMus6: ['g6_museum', 'a boy in a hall with old statues'], plSites: ['g6_sites', 'a tourist between big stone columns'], plPhotos: ['g6_photos', 'a boy with a camera'],
    rfCoral: ['g6_coral', 'colorful rocks and fish under water'], rfSnorkel: ['g6_snorkel', 'a boy in the sea with a mask and a tube'], rfLand: ['g6_landscape', 'mountains and a wide plain'],
    vgFish: ['g6_fishermen', 'two men in a boat'], vgNet: ['g6_net', 'rope and string on a boat'], vgHarvest: ['g6_harvest', 'farmers in a wheat field'],
    vgLoom: ['g6_loom', 'a woman at a big wooden machine'], vgDye: ['g6_dye', 'wool and pots of colored liquid'], vgWalk: ['g6_accompany', 'a girl and her grandfather on a road'],
    erBear: ['g6_bear', 'a big brown animal'], erStare: ['g6_stare', 'a boy with wide open eyes'], erSquare: ['g6_square', 'a big open place in a city at night'],
    erScared: ['g6_scared', 'a boy with his hands up'], erWear: ['g6_wear', 'hands on shirt buttons'], erAir: ['g6_airport', 'a plane and a tower'],
    scBooks: ['g6_books', 'children at desks in a classroom'], scFlag: ['g6_flag', 'children in a line in the school yard'], scPack: ['g6_pack', 'a girl with a school bag'],
    scPlay: ['g6_playground', 'boys running outside'],
    ptFert: ['g6_fertilizer', 'dark soil in two hands'], ptWeeds: ['g6_weeds', 'a plant in a crack'], ptHib: ['g6_hibiscus', 'dark red dry flowers in a spoon'], ptBasil: ['g6_basil', 'a green plant in a pot'],
    cpPull: ['g6_pullout', 'a hand in the grass'], cpPlant: ['g6_plant', 'gloves and a small tree'], cpWater: ['g6_water', 'a hose and flowers'],
    nlKing: ['g6_kingfisher', 'a blue and orange bird on a branch'], nlCroc: ['g6_crocodile', 'a big animal on a river bank'], nlTil: ['g6_tilapia', 'a fish swimming in a river'],
    eiPin: ['g6_pin', 'a small green thing with a point'], eiDesk: ['g6_desk', 'a wooden table with drawers'], eiNet: ['g6_bnet', 'a net with a red handle'],
    eiGift: ['g6_gift', 'a box with a ribbon'], eiShelf: ['g6_shelf', 'a board on a wall'], eiHill: ['g6_hill', 'green land under a blue sky'],
    ryFall: ['g6_waterfall', 'white water falling'], ryLake: ['g6_lake', 'calm blue water in the desert'], rySkel: ['g6_skeleton', 'long old bones in the sand'], ryDunes: ['g6_dunes', 'sand hills and camels'],
    j6Para: ['g6_paramedic', 'two people in an ambulance'], j6Arch: ['g6_architect', 'a woman with a white helmet and rolled papers'], j6Eng: ['g6_wengineer', 'a worker by big water pipes'],
    j6Mech: ['g6_mechanic', 'hands in a car engine'], j6Tailor: ['g6_tailor', 'a young man with a tape measure'], j6Deliv: ['g6_delivery', 'a man on a motorbike with a box'],
    j6Clean: ['g6_cleaner', 'a man with a broom in the street'], j6Traffic: ['g6_trafficoff', 'a man in a yellow vest on a road'],
    r6Peck: ['g6_peck', 'a bird on a branch'], r6Thorn: ['g6_thorns', 'a cactus close up'], r6Trash: ['g6_trash', 'a full rubbish bin'], r6Petal: ['g6_petals', 'a yellow flower'],
    s6Tailor: ['g6_tailor', 'a young man with a tape measure'], s6Mech: ['g6_mechanic', 'hands in a car engine'], s6Veh: ['g6_car', 'a car on a road'],
    s6Arch: ['g6_architect', 'a woman with a white helmet and rolled papers'], s6Traffic: ['g6_traffic', 'many cars on a road'], s6Officer: ['g6_officer', 'a policeman with a helmet'],
    m6Granite: ['g6_granite', 'a gray block with small dots'], m6Stones: ['g6_stones', 'shiny blue, green and red stones'], m6Gold: ['g6_nuggets', 'shiny yellow pieces'],
    m6Clay: ['g6_clay', 'hands making a pot on a wheel'], m6Papyrus: ['g6_papyrus', 'an old light-brown sheet'], m6Brick: ['g6_bricks', 'red blocks'],
    m6Temple: ['g6_temple', 'big old stone columns and a gate'], m6Amulet: ['g6_amulet', 'a small scarab on a gold chain'],
    n6Gold: ['g6_goldbar', 'yellow shiny bars'], n6Iron: ['g6_iron', 'long gray metal bars'], n6Rock: ['g6_rock', 'a big gray-brown stone'],
    o6Spoon: ['g6_spoon', 'a metal spoon'], o6Moon: ['g6_moon', 'a round gray thing in the night sky'], o6Food: ['g6_food', 'beans, rice and bread on a table'],
    o6Wood: ['g6_wood', 'logs'], o6Book: ['g6_book', 'an open book'], o6Foot: ['g6_foot', 'a foot'],
    t5Pass: ['g6_passport', 'a small green booklet'], t5Lugg: ['g6_luggage', 'two yellow cases'], t5Souv: ['g6_souvenirs', 'a boy at a market stall with colored plates'],
    t5Broch: ['g6_brochure', 'a folded paper with pictures and lines'], t5Exhib: ['g6_exhibition', 'a room with glass cases of old golden things'], t5Plan: ['g6_travelplan', 'a woman with a big map in a street'],
    t5Desk: ['g6_infodesk', 'a woman behind a desk gives a paper to a visitor'], t5Tour: ['g6_guidedtour', 'a man with his hand up and a group by big columns'],
    v5Fly: ['g6_fly', 'a plane in a blue sky'], v5Pack: ['g6_packing', 'a man with clothes and an open suitcase'], v5Book: ['g6_booking', 'a man and a woman at a hotel desk'], v5Board: ['g6_boarding', 'a family walking to a plane'],
    w6Drip: ['g6_drip', 'water falls from a tap into a sink'], w6Over: ['g6_overflow', 'water from a jug into a full glass'], w6Pudd: ['g6_puddle', 'water on a path in a field'],
    w6Leak: ['g6_leak', 'water sprays from a pipe'], w6Hall: ['g6_hallway', 'a long empty place with doors'], w6Hose: ['g6_hose', 'a hand with a green tube spraying water'],
    w6Tap: ['g6_gardentap', 'a metal thing on a post in a garden with water'], w6Pipe: ['g6_pipe', 'white tubes on a wall'], w6Drop: ['g6_drop', 'one blue round shape']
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
  const work8 = gridFig(['j6Para', 'j6Arch', 'j6Eng', 'j6Mech', 'j6Tailor', 'j6Deliv', 'j6Clean', 'j6Traffic'], 340, 180, 4, 76, 'Eight people at work');
  const rose4 = gridFig(['r6Peck', 'r6Thorn', 'r6Trash', 'r6Petal'], 340, 240, 2, 106, 'Four pictures');
  const syl6 = gridFig(['s6Tailor', 's6Mech', 's6Veh', 's6Arch', 's6Traffic', 's6Officer'], 340, 240, 3, 100, 'Six pictures');
  const mat8 = gridFig(['m6Granite', 'm6Stones', 'm6Gold', 'm6Clay', 'm6Papyrus', 'm6Brick', 'm6Temple', 'm6Amulet'], 340, 180, 4, 76, 'Eight materials');
  const mine3 = gridFig(['n6Gold', 'n6Iron', 'n6Rock'], 340, 130, 3, 100, 'Three things from under the ground');
  const oo6 = gridFig(['o6Spoon', 'o6Moon', 'o6Food', 'o6Wood', 'o6Book', 'o6Foot'], 340, 240, 3, 100, 'Six pictures');
  const trv8 = gridFig(['t5Pass', 't5Lugg', 't5Souv', 't5Broch', 't5Exhib', 't5Plan', 't5Desk', 't5Tour'], 340, 180, 4, 76, 'Eight travel pictures');
  const verb4 = gridFig(['v5Fly', 'v5Pack', 'v5Book', 'v5Board'], 340, 100, 4, 76, 'Four travel actions');
  const wat9 = gridFig(['w6Drip', 'w6Over', 'w6Pudd', 'w6Leak', 'w6Hall', 'w6Hose', 'w6Tap', 'w6Pipe', 'w6Drop'], 340, 246, 3, 74, 'Nine water pictures');
  const rayan4 = gridFig(['ryFall', 'ryLake', 'rySkel', 'ryDunes'], 340, 240, 2, 106, 'Four pictures from Fayoum');

  function photo(q) {   // one to three pictures side by side for a single question
    const pic = (q && q.pic) || {}, src = pic.src || [], n = src.length || 1, w = 340, h = 160, gx = w / n, s = n === 1 ? 148 : 136;
    let out = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => { out += tile(f, gx * i + gx / 2, h / 2, s); });
    return wrap(w, h, pic.label || 'A picture for the question', out, pic.plain);
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { day6, reef3, vlg6, er6, school4, plants4, care3, nile3, ei6, rayan4, work8, rose4, syl6, mat8, mine3, oo6, trv8, verb4, wat9, photo });
  window.E6ART = { PH, tile, photoGrid, ringEl, hot, f1, esc, INK, FONT, IMG };
})();
