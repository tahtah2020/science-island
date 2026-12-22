/* الصف الأول الإعدادي · التربية الدينية الإسلامية · الوحدة الثالثة «من الآداب الإسلامية» · رسوم الأسئلة.
   الملف قائم بذاته (common.js يحمّل ملف art واحدًا لكل وحدة).
   ip1cPhoto: صور مولّدة (Cloudflare Workers AI، FLUX klein) في islamic/assets/ip1c_*.webp؛ لا يُرسم النبي ولا الصحابة ولا الأنبياء ولا أي صحابي ولا ملك ولا الملائكة: q.pic = { src: [...], label }؛ الوصف الصوتي label يصف الصورة ولا يذكر الإجابة أبدًا.
   كل رسم يقبل q.pic.plain (الرسم الداخلي فقط للألعاب). */
(function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  /* ip1cPhoto: صورة أو صورتان لسؤال واحد؛ q.pic = { src: ['i3_camels'], label } والوصف لا يذكر الإجابة */
  const IMG = id => `islamic/assets/${id}.webp`;
  let pid = 0;
  function ip1cPhoto(q) {
    const src = (q && q.pic && q.pic.src) || [], n = Math.max(1, src.length);
    const w = 340, h = n === 1 ? 210 : 170, size = n === 1 ? 190 : 156, gx = w / n;
    let defs = '', s = `<rect width="${w}" height="${h}" rx="14" fill="#fbf6e6"/>`;
    src.forEach((f, i) => {
      const id = 'ip1u3p' + (++pid), x = gx * i + gx / 2 - size / 2, y = (h - size) / 2;
      defs += `<clipPath id="${id}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20"/></clipPath>`;
      s += `<image href="${IMG(f)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
        + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="20" fill="none" stroke="#d8c9a6" stroke-width="2"/>`;
    });
    const inner = `<defs>${defs}</defs>${s}`;
    return (q && q.pic && q.pic.plain) ? inner
      : `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((q && q.pic && q.pic.label) || 'صورة للسؤال')}">${inner}</svg>`;
  }

  /* ip1Tongue: الفم من الأمام كما في رسم الكتاب (ص 73): أقصى اللسان في الأعلى وطرفه في الأسفل، وحافتاه على الجانبين.
     أهداف الضغط: tgBack أقصى · tgMid وسط · tgTip طرف · tgSide حافة. window.IP1T يعطي اللعبة الرسم والحلقات. */
  const TW = 340, TH = 262;
  const RING = {
    tgBack: '<ellipse class="ring" cx="170" cy="99" rx="40" ry="17"/>',
    tgMid: '<ellipse class="ring" cx="170" cy="144" rx="40" ry="20"/>',
    tgTip: '<ellipse class="ring" cx="170" cy="203" rx="38" ry="21"/>',
    tgSide: '<ellipse class="ring" cx="110" cy="147" rx="13" ry="40"/><ellipse class="ring" cx="230" cy="147" rx="13" ry="40"/>'
  };
  const TNAME = { tgBack: 'المنطقة العليا في الرسم', tgMid: 'المنطقة الوسطى في الرسم', tgTip: 'المنطقة السفلى في الرسم', tgSide: 'الجانبان في الرسم' };
  const teeth = [-72, -48, -24, 0, 24, 48].map((x, i) => `<rect x="${170 + x}" y="${[46, 38, 34, 34, 38, 46][i]}" width="24" height="${[20, 24, 28, 28, 24, 20][i]}" rx="7" fill="#fff" stroke="#cdbfae" stroke-width="1.5"/>`).join('');
  const tongueInner = `<ellipse cx="170" cy="132" rx="122" ry="124" fill="#d9695f"/><ellipse cx="170" cy="132" rx="104" ry="108" fill="#6b2430"/>${teeth}`
    + `<path d="M98 112C98 84 130 72 170 72S242 84 242 112C246 160 228 236 170 236S94 160 98 112Z" fill="#f29a9a" stroke="#c9666a" stroke-width="3"/>`
    + `<path d="M170 84V214" stroke="#d97f82" stroke-width="3" stroke-linecap="round"/>`
    + `<text x="170" y="22" text-anchor="middle" font-family="Cairo,sans-serif" font-weight="800" font-size="13" fill="#fff">الثنايا العليا</text>`;
  function ip1Tongue(q) {
    if (q && q.pic && q.pic.plain) return tongueInner;
    const hots = Object.keys(RING).map(id => `<g class="hot" data-id="${id}" role="button" tabindex="0" aria-label="${TNAME[id]}">${RING[id]}</g>`).join('');
    return `<svg class="diagram" viewBox="0 0 ${TW} ${TH}" role="img" aria-label="فم مفتوح يظهر فيه اللسان والأسنان العليا"><rect width="${TW}" height="${TH}" rx="14" fill="#fbf6e6"/>${tongueInner}${hots}</svg>`;
  }
  window.IP1T = { inner: tongueInner, RING, TNAME };

  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { ip1cPhoto, ip1Tongue });
})();
