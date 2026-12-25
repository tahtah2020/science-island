/* الصف الثالث الإعدادي · التربية الدينية الإسلامية · الوحدة الثالثة «تحمل المسئولية في الإسلام» · رسوم الأسئلة.
   الملف قائم بذاته (common.js يحمّل ملف art واحدًا لكل وحدة).
   ip3cPhoto: صور مولّدة (Cloudflare Workers AI، FLUX klein) في islamic/assets/ip3c_*.webp ومعها صور الوحدات السابقة؛ لا يُرسم النبي ولا الصحابة ولا الأنبياء ولا أي صحابي ولا الإمام الشافعي: q.pic = { src: [...], label }؛ الوصف الصوتي label يصف الصورة ولا يذكر الإجابة أبدًا.
   كل رسم يقبل q.pic.plain (الرسم الداخلي فقط للألعاب). */
(function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  /* ip3cPhoto: صورة أو صورتان لسؤال واحد؛ q.pic = { src: ['i3_camels'], label } والوصف لا يذكر الإجابة */
  const IMG = id => `islamic/assets/${id}.webp`;
  let pid = 0;
  function ip3cPhoto(q) {
    const src = (q && q.pic && q.pic.src) || [], n = Math.max(1, src.length);
    const w = 340, h = n === 1 ? 210 : 170, size = n === 1 ? 190 : 156, gx = w / n;
    let defs = '', s = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => {
      const id = 'ip3u3p' + (++pid), x = gx * i + gx / 2 - size / 2, y = (h - size) / 2;
      defs += `<clipPath id="${id}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20"/></clipPath>`;
      s += `<image href="${IMG(f)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
        + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20" fill="none" stroke="#d8c9a6" stroke-width="2"/>`;
    });
    const inner = `<defs>${defs}</defs>${s}`;
    return (q && q.pic && q.pic.plain) ? inner
      : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((q && q.pic && q.pic.label) || 'صورة للسؤال')}">${inner}</svg>`;
  }

  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { ip3cPhoto });
})();
