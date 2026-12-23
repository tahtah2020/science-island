/* Prep 3 Science pictures (self-contained: common.js loads only this art file for the chapter).
   p3Photo: a generated picture (science/assets/p3r_*.webp, Cloudflare Workers AI, job p3u1 on branch images) for one question;
   q.pic = { src: ['p3r_mg'], label }. The label (screen readers) describes the picture, never the answer. No tap targets. */
(function () {
  'use strict';
  const T = (en, ar) => (window.SI && window.SI.T ? window.SI.T(en, ar) : ar);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let pid = 0;
  function p3Photo(q) {
    const f = (q && q.pic && q.pic.src && q.pic.src[0]) || '', w = 340, h = 210, size = 190, id = 'p3ph' + (++pid), x = (w - size) / 2, y = (h - size) / 2;
    const inner = `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="20"/></clipPath></defs><rect width="${w}" height="${h}" rx="14" fill="#eaf4fb"/>
      <image href="science/assets/${f}.webp" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="20" fill="none" stroke="#b5d3e6" stroke-width="2"/>`;
    return (q && q.pic && q.pic.plain) ? inner : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((q && q.pic && q.pic.label) || T('A picture for the question', 'صورة للسؤال'))}">${inner}</svg>`;
  }

  /* p3Fig: circuit drawings in code (Unit 2). q.pic = { kind, label }. No tap targets. */
  function p3Fig(q) {
    const k = (q && q.pic && q.pic.kind) || '', w = 340, h = 210, C = '#1f3d57', M = '#8b3fa3';
    const wire = d => `<path d="${d}" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    const txt = (x, y, s, z = 16, c = C) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" fill="${c}" text-anchor="middle" direction="ltr" font-family="Nunito,Cairo,sans-serif">${s}</text>`;
    const gap = (x, y, r) => `<rect x="${x - r}" y="${y - 14}" width="${2 * r}" height="28" fill="#f3ecfb"/>`;
    const line = (x1, y1, x2, y2, sw = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${M}" stroke-width="${sw}" stroke-linecap="round"/>`;
    /* one cell on a horizontal wire: long thin plate = +, short thick plate = - */
    const cell = (x, y, s = 1, sign = true) => gap(x, y, 5 * s) + line(x - 5 * s, y - 17 * s, x - 5 * s, y + 17 * s) + line(x + 5 * s, y - 9 * s, x + 5 * s, y + 9 * s, 6) + (sign ? txt(x - 17 * s, y - 9 * s, '+', 17, M) + txt(x + 18 * s, y - 9 * s, '−', 17, M) : '');
    const lamp = (x, y, r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff6c9" stroke="${M}" stroke-width="3"/>` + line(x - r * .7, y - r * .7, x + r * .7, y + r * .7) + line(x - r * .7, y + r * .7, x + r * .7, y - r * .7);
    const meter = (x, y, s) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${M}" stroke-width="3"/>` + txt(x, y + 6, s, 17, M);
    const res = (x, y, s = '') => `<rect x="${x - 24}" y="${y - 9}" width="48" height="18" fill="#fff" stroke="${M}" stroke-width="3"/>` + (s ? txt(x, y - 15, s, 15) : '');
    const sw = (x, y, open) => `<rect x="${x - 17}" y="${y - 14}" width="34" height="28" fill="#f3ecfb"/><circle cx="${x - 18}" cy="${y}" r="5" fill="#fff" stroke="${M}" stroke-width="3"/><circle cx="${x + 18}" cy="${y}" r="5" fill="#fff" stroke="${M}" stroke-width="3"/>` + (open ? line(x - 14, y - 3, x + 13, y - 22) : line(x - 13, y - 1, x + 13, y - 1));
    const zig = (x, y) => `<rect x="${x - 42}" y="${y - 6}" width="84" height="12" fill="#f3ecfb"/><path d="M${x - 42} ${y} l6 -13 l12 26 l12 -26 l12 26 l12 -26 l12 26 l12 -26 l6 13" fill="none" stroke="${M}" stroke-width="3.5" stroke-linejoin="round"/>`;
    const graph = (xs, x1, ys, slope) => { /* xs labels, one step = 44 px; ys 0.1 steps = 28 px */
      const ox = 62, oy = 172, sx = 44, sy = 28; let o = '';
      xs.forEach((v, i) => { const x = ox + sx * (i + 1); o += `<line x1="${x}" y1="${oy}" x2="${x}" y2="${oy - sy * 5}" stroke="#cdbbe0"/>` + txt(x, oy + 17, v, 13); });
      ys.forEach((v, i) => { const y = oy - sy * (i + 1); o += `<line x1="${ox}" y1="${y}" x2="${ox + sx * 5}" y2="${y}" stroke="#cdbbe0"/>` + txt(ox - 18, y + 5, v, 13); });
      return o + wire(`M${ox} 20 V${oy} H${ox + sx * 5 + 18}`) + `<line x1="${ox}" y1="${oy}" x2="${ox + sx * 5}" y2="${oy - sy * 5}" stroke="#e2603f" stroke-width="4"/>` + txt(ox - 8, oy + 16, '0', 13) + txt(ox + 32, 20, 'I (A)', 14) + txt(ox + sx * 5 + 34, oy - 9, 'V (V)', 14);
    };
    const loop = 'M60 45 H280 V165 H60 Z', sym = wire('M85 105 H255'), Y = ['0.1', '0.2', '0.3', '0.4', '0.5'];
    const K = {
      symCell: () => sym + cell(170, 105, 1.7), symLamp: () => sym + lamp(170, 105, 30), symRes: () => sym + zig(170, 105),
      symRheo: () => sym + zig(170, 105) + line(130, 145, 208, 66) + `<path d="M213 61 l-5 16 l-11 -11z" fill="${M}"/>`,
      symSwitch: () => sym + `<rect x="133" y="92" width="74" height="26" fill="#f3ecfb"/>` + line(138, 102, 196, 66, 4) + [133, 207].map(x => `<circle cx="${x}" cy="105" r="8" fill="#fff" stroke="${M}" stroke-width="3.5"/>`).join(''),
      symBatt: () => sym + cell(145, 105, 1.5, false) + cell(195, 105, 1.5, false) + txt(119, 88, '+', 22, M) + txt(222, 88, '−', 22, M),
      circA: () => wire(loop) + cell(110, 45) + sw(230, 45) + lamp(230, 165) + meter(110, 165, 'X'),
      circV: () => wire('M60 35 H280 V120 H60 Z') + wire('M120 120 V178 H220 V120') + cell(110, 35) + sw(230, 35) + lamp(170, 120) + meter(170, 178, 'X'),
      cellsS: () => wire(loop) + lamp(170, 45, 18) + [110, 170, 230].map(x => cell(x, 165)).join(''),
      cellsP: () => wire('M60 40 H280 V135 H60 Z') + wire('M110 135 V108 H230 V135 V170 H110 Z') + `<rect x="113" y="130" width="114" height="10" fill="#f3ecfb"/>` + lamp(170, 40, 18) + cell(170, 108) + cell(170, 170),
      resS: () => wire(loop) + cell(170, 45) + [105, 170, 235].map(x => res(x, 165, 'R')).join(''),
      resP: () => wire('M60 32 H280 V130 H60 Z') + wire('M100 84 H240 V176 H100 Z') + cell(170, 32) + [84, 130, 176].map(y => res(170, y, 'R')).join(''),
      lampsP: () => wire('M50 35 H290 M50 175 H290 M50 35 V175 M130 35 V175 M210 35 V175 M290 35 V175') + `<rect x="36" y="100" width="28" height="10" fill="#f3ecfb"/>` + line(33, 100, 67, 100) + line(41, 110, 59, 110, 6) + txt(26, 94, '+', 17, M) + txt(28, 126, '−', 17, M) + lamp(130, 105, 20) + lamp(290, 105, 20) + `<circle cx="210" cy="105" r="20" fill="#dfe3e8" stroke="#7c8894" stroke-width="3"/><path d="M190 85 L230 125 M230 85 L190 125" stroke="#e2603f" stroke-width="5" stroke-linecap="round"/>`,
      wires: () => [['R₁', 45, 14, 150], ['R₂', 105, 34, 150], ['R₃', 165, 14, 225]].map(([n, y, t, l]) => txt(48, y + 6, n, 20) + `<rect x="80" y="${y - t / 2}" width="${l}" height="${t}" rx="4" fill="#f3b8d8" stroke="${M}" stroke-width="2.5"/>`).join('') + '<path d="M80 18 V192 M230 18 V192" stroke="#1f3d57" stroke-width="1.5" stroke-dasharray="5 5"/>',
      graph10: () => graph(['1', '2', '3', '4', '5'], 5, Y), graph5: () => graph(['0.5', '1', '1.5', '2', '2.5'], 2.5, Y)
    };
    const inner = `<rect width="${w}" height="${h}" rx="14" fill="#f3ecfb"/>` + (K[k] ? K[k]() : '');
    return (q && q.pic && q.pic.plain) ? inner : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((q && q.pic && q.pic.label) || T('A drawing for the question', 'رسم للسؤال'))}">${inner}</svg>`;
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { p3Photo, p3Fig });
})();
