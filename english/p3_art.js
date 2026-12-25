/* English · Prep 3 pictures (CH_DIAGRAMS). Nothing is copied from the school book.
   Unit 1 "Personal Identity" (25 Dec 2026): pictures generated with Workers AI (job ep3u1 on branch images), reviewed, saved as english/assets/p3i_*.webp (560 px);
   a few pictures of Prep 1 and Prep 2 are used again (p1r_*, p1s_*, p1g_*, p2g_*).
     Unit 2 "Communication with Family and Friends" (25 Dec 2026): p3c_*.webp (job ep3u2).
     Unit 3 "Artificial Intelligence" (25 Dec 2026): p3a_*.webp (job ep3u3); robots have no face and no eyes.
     Unit 4 "Screen Time" (25 Dec 2026): p3t_*.webp (job ep3u4); phones have no face and no eyes.
     Unit 5 "Design Thinking" (25 Dec 2026): p3d_*.webp (job ep3u5); objects have no face and no eyes.
     Unit 6 "Why Do We Like Stories?" (25 Dec 2026): p3s_*.webp (jobs ep3u6_t, ep3u6).
     Tap pictures: story6 (Unit 6), design6 (Unit 5), feel6 (Unit 1), comm6 (Unit 2), ai6 (Unit 3), time6 (Unit 4).   photo: q.pic.src = ['p3i_museum', …], one to three pictures side by side for a single question.
   Every fig honours q.pic.plain (inner markup only, for the game scene) and q.pic.only = [ids]. Screen-reader names describe the picture, never the answer. */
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
    const id = 'p3c' + (++clipN), r = s * .18, x0 = x - s / 2, y0 = y - s / 2;
    return `<clipPath id="${id}"><rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}"/></clipPath>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="#fff"/>`
      + `<image href="${IMG(file)}" x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="#fff" stroke-width="3"/>`
      + `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(r)}" fill="none" stroke="${INK}" stroke-opacity=".18" stroke-width="1.2"/>`;
  }
  /* id -> [file, screen-reader name] */
  const PH = {
    flStress: ['p2g_t_stressed', 'a boy at a desk full of books holding his head'], flProud: ['p3i_proud_medal', 'a girl holding up a gold medal'],
    flCurious: ['p3i_curious_toy', 'a child with a magnifying glass looking inside a toy car'], flAdjust: ['p3i_nour_adjust', 'a girl in front of a mirror with her hands on her blazer'],
    flHonest: ['p1r_wallet', 'a boy giving a wallet to a man in the street'], flSupport: ['p1r_encourage', 'a girl with her hand on her friend’s shoulder'],
    /* Unit 2 */
    cmFace: ['p3c_bench_talk', 'two boys on a bench looking at each other'], cmFrus: ['p3c_frustrated', 'a boy pulling at knotted headphone wires'],
    cmAwk: ['p3c_awkward', 'two boys at the two ends of a sofa looking away'], cmGest: ['p3c_gesture', 'a girl waving with her thumb up'],
    cmDist: ['p1l_distracted', 'a boy looking at a television while his book is open'], cmText: ['p2e_emoji_chat', 'a boy alone on a sofa with a phone'],
    /* Unit 3 */
    aiVac: ['p3a_vacuum', 'a round machine on a carpet'], aiDog: ['p3a_dog', 'a boy and a machine with four legs in a park'], aiFactory: ['p3a_factory', 'a machine arm above bottles'],
    aiHospital: ['p3a_hospital', 'a robot with a tray beside a bed'], aiCar: ['p3a_car', 'a white car in a street'], aiDrone: ['p3a_drone', 'a machine with propellers and a box'],
    /* Unit 4 */
    tmGame: ['p3t_game_sofa', 'a boy on a sofa in front of a television'], tmTalk: ['p3t_bench', 'two boys on a bench looking at each other'], tmBell: ['p3t_bell_phone', 'a phone with small bubbles beside a notebook'],
    tmBall: ['p3t_ball', 'boys with a ball in a park'], tmRead: ['p3t_read_bed', 'a boy in bed under a lamp'], tmBed: ['p3t_phone_bed', 'a boy lying in bed in a dark room'],
    /* Unit 5 */
    dsTalk: ['p3d_interview', 'a boy with a notebook and an old man at a table'], dsIdeas: ['p3d_brainstorm', 'four boys around a table with coloured papers'], dsBuild: ['p3d_build', 'two hands with paper and glue'],
    dsTest: ['p3d_test', 'two boys and a brown bag'], dsFix: ['p3d_fix', 'a boy with a tool and a small model'], dsDraw: ['p3d_designer', 'a boy with a pencil and a large sheet of paper'],
    /* Unit 6 */
    stMeet: ['p3s_fox_crow', 'a black bird on a branch and an orange animal under it'], stFall: ['p3s_cheese_fall', 'a black bird with its beak open and an orange animal on the grass'], stRun: ['p3s_fox_run', 'an orange animal on a forest path'],
    stBridge: ['p3s_dog_bridge', 'a brown dog on a wooden bridge with its head up'], stWater: ['p3s_dog_water', 'a brown dog on a wooden bridge with its head down'], stBark: ['p3s_dog_bark', 'a brown dog on a wooden bridge with its mouth open']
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
  const feel6 = gridFig(['flStress', 'flProud', 'flCurious', 'flAdjust', 'flHonest', 'flSupport'], 340, 240, 3, 100, 'Six pictures of people');
  const comm6 = gridFig(['cmFace', 'cmFrus', 'cmAwk', 'cmGest', 'cmDist', 'cmText'], 340, 240, 3, 100, 'Six pictures of people');
  const ai6 = gridFig(['aiVac', 'aiDog', 'aiFactory', 'aiHospital', 'aiCar', 'aiDrone'], 340, 240, 3, 100, 'Six pictures of machines');
  const time6 = gridFig(['tmGame', 'tmTalk', 'tmBell', 'tmBall', 'tmRead', 'tmBed'], 340, 240, 3, 100, 'Six pictures of a day');
  const design6 = gridFig(['dsTalk', 'dsIdeas', 'dsBuild', 'dsTest', 'dsFix', 'dsDraw'], 340, 240, 3, 100, 'Six pictures of designers at work');
  const story6 = gridFig(['stMeet', 'stBridge', 'stFall', 'stWater', 'stRun', 'stBark'], 340, 240, 3, 100, 'Six pictures from two stories');

  function photo(q) {   // one to three pictures side by side for a single question
    const pic = (q && q.pic) || {}, src = pic.src || [], n = src.length || 1, w = 340, h = 160, gx = w / n, s = n === 1 ? 148 : 136;
    let out = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => { out += tile(f, gx * i + gx / 2, h / 2, s); });
    return wrap(w, h, pic.label || 'A picture for the question', out, pic.plain);
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { feel6, comm6, ai6, time6, design6, story6, photo });
  window.EP3ART = { PH, tile, photoGrid, ringEl, hot, f1, esc, INK, FONT, IMG };
})();
