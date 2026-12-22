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
  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { p3Photo });
})();
