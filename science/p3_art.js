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
  /* p3Gen: heredity and selection drawings in code (Unit 3). q.pic = { kind, label, … }. No tap targets. '?' = the asked place. */
  function p3Gen(q) {
    /* English track: English words, and the father, the first plant, the fast rabbits and RR stand on the left (the Arabic drawing is the mirror). */
    const EN = T(true, false), S = (l, r) => EN ? l : r;
    const p = (q && q.pic) || {}, w = 340, h = 210, C = '#1f3d57', AR = 'Cairo,Nunito,sans-serif';
    const tx = (x, y, s, z = 16, c = C) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" fill="${c}" text-anchor="middle" direction="ltr" font-family="Nunito,Cairo,sans-serif">${esc(s)}</text>`;
    const ar = (x, y, s, z = 14, c = C) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" fill="${c}" text-anchor="middle" font-family="${AR}">${esc(s)}</text>`;
    const ask = (x, y, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#e2603f" stroke-width="3"/>` + tx(x, y + r * .42, T('?', '؟'), r * 1.25, '#e2603f');
    const pea = (x, y, r, col, wr) => { const f = col === 'yellow' ? ['#f6cf45', '#b98a1c'] : ['#8cc63f', '#55801f'];
      if (!wr) return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f[0]}" stroke="${f[1]}" stroke-width="2.5"/><ellipse cx="${x - r * .35}" cy="${y - r * .4}" rx="${r * .25}" ry="${r * .15}" fill="#fff" opacity=".6"/>`;
      let d = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * Math.PI, b = a + Math.PI / 10, R = r * 1.02, Q = r * 1.22; d += (i ? 'L' : 'M') + (x + R * Math.cos(a)).toFixed(1) + ' ' + (y + R * Math.sin(a)).toFixed(1) + 'Q' + (x + Q * Math.cos(b)).toFixed(1) + ' ' + (y + Q * Math.sin(b)).toFixed(1) + ' ' + (x + R * Math.cos(b + Math.PI / 10)).toFixed(1) + ' ' + (y + R * Math.sin(b + Math.PI / 10)).toFixed(1); }
      return `<path d="${d}Z" fill="${f[0]}" stroke="${f[1]}" stroke-width="2.5"/><path d="M${x - r * .6} ${y - r * .2}q${r * .3} ${-r * .4} ${r * .6} 0t${r * .55} 0M${x - r * .5} ${y + r * .35}q${r * .3} ${-r * .4} ${r * .5} 0t${r * .5} 0" fill="none" stroke="${f[1]}" stroke-width="2"/>`; };
    const eye = (x, y, col) => `<path d="M${x - 46} ${y}Q${x} ${y - 40} ${x + 46} ${y}Q${x} ${y + 40} ${x - 46} ${y}Z" fill="#fff" stroke="${C}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="18" fill="${{ brown: '#8a5a2b', blue: '#4d9ad8' }[col]}" stroke="${C}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="8" fill="#16202a"/><circle cx="${x + 6}" cy="${y - 6}" r="3.5" fill="#fff"/>`;
    const flower = (x, y, c, e) => `<path d="M${x} ${y + 12}V${y + 62}" stroke="#4f9a45" stroke-width="5"/><ellipse cx="${x - 20}" cy="${y - 10}" rx="24" ry="28" fill="${c}" stroke="${e}" stroke-width="2.5"/><ellipse cx="${x + 20}" cy="${y - 10}" rx="24" ry="28" fill="${c}" stroke="${e}" stroke-width="2.5"/><path d="M${x - 15} ${y}Q${x} ${y + 34} ${x + 15} ${y}Q${x} ${y - 14} ${x - 15} ${y}Z" fill="${c}" stroke="${e}" stroke-width="2.5"/>`;
    const pod = (x, y, c, e) => `<path d="M${x - 58} ${y - 8}Q${x} ${y - 34} ${x + 58} ${y - 6}Q${x + 10} ${y + 32} ${x - 58} ${y - 8}Z" fill="${c}" stroke="${e}" stroke-width="3"/><path d="M${x - 58} ${y - 8}q-10 -4 -14 -14" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>${[-28, -4, 20].map(a => `<circle cx="${x + a}" cy="${y - 3}" r="9" fill="none" stroke="${e}" stroke-width="2" opacity=".6"/>`).join('')}`;
    const plant = (x, y, H) => { let s = `<path d="M${x} ${y}V${y - H}" stroke="#4f9a45" stroke-width="5" stroke-linecap="round"/>`; for (let a = 16, i = 0; a < H; a += 22, i++) { const k = i % 2 ? 1 : -1; s += `<ellipse cx="${x + k * 17}" cy="${y - a - 4}" rx="16" ry="8" transform="rotate(${-k * 24} ${x + k * 17} ${y - a - 4})" fill="#8ccf6e" stroke="#4f9a45" stroke-width="2"/>`; } return s; };
    const curve = 'M52 168C96 164 112 138 142 96S196 44 236 44H318', axes = `<path d="M52 18V170H322" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>` + ar(190, 196, T('Time', 'الزمن'), 14) + `<g transform="translate(30 96) rotate(-90)">${ar(0, 0, T('Population size', 'عدد الأفراد'), 14)}</g>`;
    const K = {
      cellDna: () => { const m = p.mark;
        let s = `<circle cx="66" cy="78" r="54" fill="#cdeaf6" stroke="#5aa3c4" stroke-width="3"/><circle cx="66" cy="78" r="25" fill="#7fc4df" stroke="#2f7fa3" stroke-width="3"/><path d="M57 70l8 14M65 70l-8 14M71 74l7 11M78 74l-7 11" stroke="#d98a1c" stroke-width="3.5" stroke-linecap="round"/><path d="M124 78H150" stroke="${C}" stroke-width="4"/><path d="M160 78l-12 -7v14z" fill="${C}"/>`;
        s += `<g fill="none" stroke="#e8a52b" stroke-width="13" stroke-linecap="round"><path d="M186 40Q206 78 186 118M220 40Q200 78 220 118"/></g><circle cx="203" cy="78" r="7" fill="#d5483a"/><path d="M228 118Q258 150 214 160Q150 172 110 172" fill="none" stroke="#b9c4cd" stroke-width="3" stroke-dasharray="5 5"/>`;
        let a = '', b = '', r = ''; for (let x = 60; x <= 316; x += 4) { const t = (x - 60) / 21; a += (a ? 'L' : 'M') + x + ' ' + (180 + 14 * Math.sin(t)).toFixed(1); b += (b ? 'L' : 'M') + x + ' ' + (180 - 14 * Math.sin(t)).toFixed(1); if ((x - 60) % 12 === 0) r += `M${x} ${(180 + 14 * Math.sin(t)).toFixed(1)}V${(180 - 14 * Math.sin(t)).toFixed(1)}`; }
        s += (m === 'gene' ? '<rect x="196" y="160" width="76" height="40" rx="8" fill="#ffe3da" stroke="#e2603f" stroke-width="2.5" stroke-dasharray="6 4"/>' : '') + `<path d="${r}" stroke="#4fae7c" stroke-width="3"/><path d="${a}" fill="none" stroke="#d5483a" stroke-width="4"/><path d="${b}" fill="none" stroke="#e8a52b" stroke-width="4"/>`;
        if (m === 'nucleus') s += `<path d="M80 60L112 28" stroke="#e2603f" stroke-width="3"/>` + ask(124, 22); if (m === 'chrom') s += `<path d="M226 60L262 48" stroke="#e2603f" stroke-width="3"/>` + ask(280, 44); if (m === 'gene') s += `<path d="M234 160V140" stroke="#e2603f" stroke-width="3"/>` + ask(234, 124); else s += tx(36, 186, 'DNA', 15);
        return s; },
      eyes: () => ar(S(84, 256), 34, T('Copy from father', 'نسخة من الأب')) + ar(S(256, 84), 34, T('Copy from mother', 'نسخة من الأم')) + eye(S(84, 256), 78, p.a) + eye(S(256, 84), 78, p.b) + tx(170, 88, '+', 32) + `<path d="M170 112V130" stroke="${C}" stroke-width="4"/><path d="M170 142l-8 -14h16z" fill="${C}"/>` + ask(170, 168, 22),
      pair: () => ({ seedShape: () => pea(100, 105, 44, 'yellow') + pea(240, 105, 42, 'yellow', 1), flower: () => flower(100, 90, '#a35cc4', '#6b2f8a') + flower(240, 90, '#ffffff', '#8a97a3'),
        pod: () => pod(100, 105, '#8cc63f', '#55801f') + pod(244, 105, '#f6cf45', '#b98a1c'), stem: () => `<rect x="30" y="178" width="280" height="12" rx="6" fill="#c9a36b"/>` + plant(110, 178, 150) + plant(230, 178, 62),
        both: () => pea(60, 105, 30, 'yellow') + pea(134, 105, 30, 'green') + pea(208, 105, 28, 'yellow', 1) + pea(282, 105, 28, 'green', 1) })[p.t](),
      cross: () => pea(S(84, 256), 62, 32, 'yellow') + pea(S(256, 84), 62, 32, p.b === 'yellow' ? 'yellow' : 'green', p.b === 'greenW') + tx(S(84, 256), 118, p.la, 19) + tx(S(256, 84), 118, p.lb, 19) + tx(170, 74, '×', 36, '#e2603f') + `<path d="M170 98V134" stroke="${C}" stroke-width="4"/><path d="M170 146l-8 -14h16z" fill="${C}"/>` + ask(170, 172, 23),
      punnett: () => { const X = i => 142 + i * 76, Y = i => 86 + i * 66, big = g => /[A-Z]/.test(g);
        let s = `<rect x="104" y="53" width="152" height="132" fill="#fff" stroke="#c0392b" stroke-width="3"/><path d="M180 53V185M104 119H256" stroke="#c0392b" stroke-width="3"/>`;
        const gam = (x, y, g) => g === '?' ? ask(x, y, 16) : `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="#9fb3c4" stroke-width="2.5"/>` + tx(x, y + 7, g, 20, big(g) ? '#23599f' : '#2e8b57');
        p.top.forEach((g, i) => { s += gam(X(i), 30, g); }); p.side.forEach((g, i) => { s += gam(80, Y(i), g); });
        p.cells.forEach((g, i) => { const x = X(i % 2), y = Y(i >> 1); if (g === '?') s += ask(x, y, 18); else if (g) s += tx(x, y + 8, g, 23); }); return s; },
      carrier: () => { const al = (x, y, g) => [...g].map((c, i) => `<circle cx="${x - 13 + i * 26}" cy="${y}" r="13" fill="${c === 'R' ? '#4d9ad8' : '#e0559a'}" stroke="#fff" stroke-width="2"/>` + tx(x - 13 + i * 26, y + 6, c, 16, '#fff')).join('');
        return ar(S(104, 236), 26, T('Father', 'أب')) + ar(S(236, 104), 26, T('Mother', 'أم')) + al(236, 46, 'Rr') + al(104, 46, 'Rr') + tx(170, 54, '×', 28, '#e2603f') + `<path d="M170 68V88M46 88H294M46 88V112M129 88V112M211 88V112M294 88V112" fill="none" stroke="${C}" stroke-width="3"/>` + S(['RR', 'Rr', 'Rr', 'rr'], ['rr', 'Rr', 'Rr', 'RR']).map((g, i) => `<rect x="${[46, 129, 211, 294][i] - 34}" y="112" width="68" height="62" rx="12" fill="#fff" stroke="#b5d3e6" stroke-width="2.5"/>` + al([46, 129, 211, 294][i], 143, g)).join('') + ar(170, 198, T('Possible offspring', 'الأبناء المحتملون')); },
      curve: () => `<rect x="${[52, 92, 160, 226][p.mark - 1]}" y="24" width="${[40, 68, 66, 92][p.mark - 1]}" height="146" fill="#ffe3b8"/>` + axes + [92, 160, 226].map(x => `<path d="M${x} 24V170" stroke="#9fb3c4" stroke-width="2" stroke-dasharray="6 5"/>`).join('') + `<path d="${curve}" fill="none" stroke="#d6338a" stroke-width="5" stroke-linecap="round"/>` + ask([72, 126, 193, 274][p.mark - 1], [120, 34, 100, 84][p.mark - 1], 15),
      curveXYZ: () => axes + `<path d="M52 42H318" stroke="#e8a52b" stroke-width="3" stroke-dasharray="7 5"/>` + (p.mark === 'K' ? ask(96, 40, 15) : ar(118, 32, T('Carrying capacity', 'السعة التحملية'), 13)) + `<path d="M52 168C96 164 112 138 142 100S196 46 240 46H318" fill="none" stroke="#d6338a" stroke-width="5"/>` + (p.mark === 'K' ? '' : [['X', 100, 151], ['Y', 157, 79], ['Z', 240, 46]].map(([n, x, y]) => `<path d="M${x} ${y}V170" stroke="#9fb3c4" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${x}" cy="${y}" r="6" fill="${C}"/>` + tx(x - 14, y + (n === 'Z' ? 24 : -4), n, 18)).join('')),
      double: () => { const col = (x, n, gap) => Array.from({ length: n }, (_, i) => `<circle cx="${x}" cy="${88 + (i - (n - 1) / 2) * gap}" r="8.5" fill="#d6338a" stroke="#8f1f5a" stroke-width="2"/>`).join(''); return [[52, 2, 80], [126, 4, 40], [200, 8, 20]].map(a => col(...a) + tx(a[0], 196, String(a[1]), 20)).join('') + [89, 163, 238].map(x => `<path d="M${x - 14} 88h20" stroke="${C}" stroke-width="3.5"/><path d="M${x + 16} 88l-11 -7v14z" fill="${C}"/>`).join('') + ask(290, 88, 26); },
      survive: () => { const bar = (x, v, c) => `<rect x="${x}" y="${162 - v * 1.9}" width="42" height="${v * 1.9}" rx="5" fill="${c}" stroke="${C}" stroke-width="2"/>` + tx(x + 21, 154 - v * 1.9, String(v), 17); return `<path d="M20 163H320" stroke="${C}" stroke-width="3"/>` + bar(S(50, 270), 60, '#f0a05a') + bar(S(104, 216), 50, '#f0a05a') + bar(S(216, 104), 40, '#a87fc8') + bar(S(270, 50), 10, '#a87fc8') + S([[71, 'Before'], [125, 'After'], [237, 'Before'], [291, 'After']], [[291, 'قبل'], [237, 'بعد'], [125, 'قبل'], [71, 'بعد']]).map(([x, s]) => ar(x, 179, s, 12)).join('') + ar(S(98, 264), 200, T('Fast rabbits', 'أرانب سريعة'), 14) + ar(S(264, 98), 200, T('Slow rabbits', 'أرانب بطيئة'), 14); }
    };
    const inner = `<rect width="${w}" height="${h}" rx="14" fill="#eef7ea"/>` + (K[p.kind] ? K[p.kind]() : '');
    return p.plain ? inner : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(p.label || T('A drawing for the question', 'رسم للسؤال'))}">${inner}</svg>`;
  }
  /* Small fossils drawn in code for p3Geo. Each one is centred on 0,0 and about 40 wide. */
  const FOS = {
    amm: '<g fill="#d9a066" stroke="#5a3a22" stroke-width="2"><circle r="17"/><path d="M0 0C4 -5 9 1 5 6C-1 12 -10 6 -9 -2C-8 -12 6 -14 11 -6" fill="none" stroke-width="2.4"/><path d="M-16 -4L-9 -3M-13 -11L-7 -7M-5 -16L-3 -9M4 -16L4 -10M12 -12L8 -7M-15 6L-9 3M-9 14L-6 8M1 17L1 10M10 14L6 8" fill="none"/></g>',
    tri: '<g fill="#a9713f" stroke="#4a2d18" stroke-width="2"><ellipse rx="19" ry="13"/><path d="M-19 -4H19M-19 4H19" fill="none"/><path d="M-9 -12V12M-3 -13V13M3 -13V13M9 -12V12" fill="none" stroke-width="1.6"/></g>',
    shell: '<g fill="#fff3e0" stroke="#8a5a3a" stroke-width="2"><path d="M0 14C-20 6 -20 -12 -8 -14Q0 -18 8 -14C20 -12 20 6 0 14Z"/><path d="M0 14L-11 -12M0 14L-4 -15M0 14L4 -15M0 14L11 -12" fill="none"/></g>',
    fish: '<g fill="none" stroke="#5a4632" stroke-width="2.6" stroke-linecap="round"><path d="M-16 0H14M-8 -8V8M-2 -9V9M4 -7V7M14 0L22 -8M14 0L22 8"/><path d="M-26 0L-16 -8V8Z" fill="#fff8e8"/></g>',
    bone: '<g fill="#fffaf0" stroke="#7a6a55" stroke-width="2"><path d="M-14 -4H14C14 -12 24 -11 22 -3C26 0 24 9 18 8C15 10 14 6 14 4H-14C-14 12 -24 11 -22 3C-26 0 -24 -9 -18 -8C-15 -10 -14 -6 -14 -4Z"/></g>',
    leaf: '<g fill="#7a8f4a" stroke="#3f4d22" stroke-width="2"><path d="M-20 0Q0 -18 20 0Q0 18 -20 0Z"/><path d="M-24 0H18M-8 0L-2 -7M-8 0L-2 7M2 0L8 -6M2 0L8 6" fill="none"/></g>',
    drop: '<path d="M0 -14C8 -4 10 2 10 6A10 10 0 0 1 -10 6C-10 2 -8 -4 0 -14Z" fill="#b8405a" stroke="#6d1f33" stroke-width="2"/>',
    seed: '<path d="M0 -12C9 -8 9 8 0 12C-9 8 -9 -8 0 -12ZM0 -12V12" fill="#8a4a22" stroke="#4a2410" stroke-width="2"/>'
  };
  /* p3Geo: rock layers, two far cliffs, half-life squares and time units (Unit 4). q.pic = { kind, label, … }. No tap targets.
     English track: English words and question mark, and time runs from left to right (S = [English, Arabic] place). */
  function p3Geo(q) {
    const S = (l, r) => T(true, false) ? l : r;
    const p = (q && q.pic) || {}, w = 340, h = 210, C = '#1f3d57';
    const tx = (x, y, s, z = 18, c = C) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" fill="${c}" text-anchor="middle" font-family="Cairo,Nunito,sans-serif">${esc(s)}</text>`;
    const put = (f, x, y, k = 1) => f ? `<g transform="translate(${x} ${y}) scale(${k})">${FOS[f]}</g>` : '';
    const tag = (x, y, s, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${C}" stroke-width="2.5"/>` + tx(x, y + (r < 14 ? 5 : 6), s, r < 14 ? 14 : 17);
    const K = {
      strata: () => { const n = p.rows.length, H = 184 / n, k = Math.min(1, H / 36); let s = '';
        p.rows.forEach(([c, f, t], i) => { const y = 13 + i * H, a = 96 - i * 5, b = 270 + i * 4;
          s += `<path d="M${a} ${y}Q${(a + b) / 2} ${y + 5} ${b} ${y}L${b + 4} ${y + H}Q${(a + b) / 2} ${y + H + 5} ${a - 5} ${y + H}Z" fill="${c}" stroke="#6b4a33" stroke-width="2"/>` + [150, 200, 250].map(x => put(f, x, y + H / 2 + 2, k)).join('');
          if (t) s += `<path d="M${a - 2} ${y + H / 2}H56" stroke="${C}" stroke-width="2.5"/>` + tag(42, y + H / 2, t, H < 30 ? 11 : 14); });   // thin layers: smaller circles, so two neighbours do not touch
        return s; },
      cliffs: () => { let s = ''; const col = (x, wd, rows, y0, H) => rows.forEach(([c, f, t], i) => { const y = y0 + i * H, l = x < 100;
          s += `<path d="M${l ? x : x - i * 4} ${y}H${l ? x + wd + i * 4 : x + wd}L${l ? x + wd + i * 4 + 4 : x + wd} ${y + H}H${l ? x : x - i * 4 - 4}Z" fill="${c}" stroke="#6b4a33" stroke-width="1.8"/>`;
          if (f) s += put(f, x + wd * (t && l ? .62 : .35), y + H / 2, .72) + (t ? '' : put(f, x + wd * .72, y + H / 2, .72));
          if (t) s += tag(l ? x + 18 : x + wd - 18, y + H / 2, t); });
        col(12, 84, [['#b5533a', '', ''], ['#eab0b0', 'drop', 'A'], ['#7d9a3c', '', ''], ['#7d5a96', '', ''], ['#e58a3c', 'seed', ''], ['#f3cf5b', '', ''], ['#5b9bd5', '', 'B']], 14, 26);
        col(244, 84, [['#eab0b0', 'drop', ''], ['#7d9a3c', '', 'C'], ['#7d5a96', '', ''], ['#d9bd85', '', ''], ['#e58a3c', 'seed', 'D'], ['#5b9bd5', '', '']], 14, 30);
        return s + `<path d="M104 53L140 44M200 38L238 30M124 131L144 126M196 134L222 146" stroke="${C}" stroke-width="2" stroke-dasharray="4 4"/>` + tag(170, 42, 'X') + tag(170, 130, 'Y'); },
      decay: () => p.left.map((n, j) => { const x0 = j ? S(206, 26) : S(26, 206); let s = ''; for (let i = 0; i < 16; i++) s += `<rect x="${x0 + (i % 4) * 27}" y="${48 + (i >> 2) * 27}" width="24" height="24" rx="5" fill="${i < n ? '#f08a3c' : '#c9d3da'}" stroke="${i < n ? '#9a4a14' : '#8a97a3'}" stroke-width="2"/>`; return s + tx(x0 + 53, 34, j ? T('Later', 'بعد زمن') : T('At first', 'في البداية'), 16); }).join('') + S(`<path d="M148 102H184" stroke="${C}" stroke-width="4"/><path d="M196 102l-14 -8v16z" fill="${C}"/>`, `<path d="M192 102H156" stroke="${C}" stroke-width="4"/><path d="M144 102l14 -8v16z" fill="${C}"/>`) + `<rect x="${S(40, 66)}" y="172" width="18" height="18" rx="4" fill="#f08a3c" stroke="#9a4a14" stroke-width="2"/>` + tx(S(106, 116), 187, T('radioactive', 'مشع'), 14) + `<rect x="186" y="172" width="18" height="18" rx="4" fill="#c9d3da" stroke="#8a97a3" stroke-width="2"/>` + tx(S(262, 250), 187, T('stable product', 'ناتج مستقر'), 14),
      units: () => [T('Eon', 'دهر'), T('Era', 'حقبة'), T('Period', 'عصر'), T('Epoch', 'زمن')].map((t, i) => { const W = 312 - i * 76, x = S(w - 14 - i * 14 - W, 14 + i * 14), y = 14 + i * 14, H = 182 - i * 28, q1 = i === p.at; return `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="14" fill="${['#cfe3f5', '#d9f0cc', '#fff0c2', '#ffd9cc'][i]}" stroke="${q1 ? '#e2603f' : C}" stroke-width="${q1 ? 4 : 2.5}"/>` + tx(S(i === 3 ? x + W / 2 : x + 31, x + W - 36), 111, q1 ? T('?', '؟') : t, q1 ? 30 : S(15, 18), q1 ? '#e2603f' : C); }).join('')
    };
    const inner = `<rect width="${w}" height="${h}" rx="14" fill="#fdf3e0"/>` + (K[p.kind] ? K[p.kind]() : '');
    return p.plain ? inner : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(p.label || T('A drawing for the question', 'رسم للسؤال'))}">${inner}</svg>`;
  }
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { p3Photo, p3Fig, p3Gen, p3Geo });
})();
