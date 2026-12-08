/* الصف الخامس · العلوم · الفصل الأول: العظام والعضلات · صور فوق الأسئلة (ch1Photo، يستخدم q.p).
   الرسوم التي يُضغط عليها (الذراع، الهيكل العظمي) ما زالت في quiz.html. الصور مولَّدة آليًّا: science/assets/g5_c1_*.webp */
(function () {
  'use strict';
  const T = (en, ar) => (window.SI ? window.SI.T(en, ar) : en);

  /* ch1Photo: one picture above the question (q.p = id). Screen-reader names describe the picture, never the answer. */
  const PHOTOS = {
    c1bag: ['g5_c1_bag.webp', 'A boy lifting a heavy school bag', 'ولد يرفع حقيبة مدرسية ثقيلة'],
    c1dog: ['g5_c1_dog.webp', 'A dog standing on the grass', 'كلب واقف على العشب'],
    c1rabbit: ['g5_c1_rabbit.webp', 'A rabbit jumping on the grass', 'أرنب يقفز على العشب'],
    c1camel: ['g5_c1_camel.webp', 'A camel kneeling on the ground', 'جمل باركٌ على الأرض']
  };
  function ch1Photo(q) {
    const id = (q && q.p) || Object.keys(PHOTOS)[0], plain = !!(q && q.pic && q.pic.plain), P = PHOTOS[id];
    const k = 'ch1ph' + (++PUID), nm = String(T(P[1], P[2])).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const inner = (plain ? '' : '<rect width="340" height="190" rx="14" fill="#f7f4ea"/>')
      + `<clipPath id="${k}"><rect x="85" y="10" width="170" height="170" rx="16"/></clipPath><rect x="81" y="6" width="178" height="178" rx="19" fill="#fff"/>`
      + `<image href="science/assets/${P[0]}" x="85" y="10" width="170" height="170" preserveAspectRatio="xMidYMid slice" clip-path="url(#${k})"/>`;
    return plain ? inner : `<svg class="diagram" viewBox="0 0 340 190" role="img" aria-label="${nm}">${inner}</svg>`;
  }
  let PUID = 0;

  window.CH_DIAGRAMS = Object.assign(window.CH_DIAGRAMS || {}, { ch1Photo });
})();
