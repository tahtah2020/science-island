/* Term-exam specification pages (owner, 31 Dec 2026: «اعمل صفحات دروس لامتحانات الترم والمراجعة النهائية المتاحة،
   فيها المواصفات الرئيسية من وثائق المواصفات الرسمية، وروابط لصفحات الاشتراك المدفوع»).
   One page per grade and subject that has a sealed term exam or a paid final review (grades in SUBSCRIPTION.grades),
   plus one page per grade. Every number below was read from the official specification files of term 1, 2026/2027
   (National Center for Examinations and Educational Evaluation), saved in the owner's Google Drive:
   Arabic_1_2_3_4_5_6.pdf (tables 4-6, pp 13-15), Math_prim_1_2_3_4_5_6.pdf (pp 14, 16, 18), Science_prim_4_5_6.pdf (pp 3-8),
   Social_studies_prim_4_5_6.pdf (pp 3-6), Islamic_prim_3_4_5_6.pdf (pp 5-7), English_1_2_3_4_5_6.pdf (pp 8-13).
   No exam question is written here: the exams stay sealed in locked/. Change a number only from those files. */
'use strict';

const LV4 = (a, b, c, d, names) => ({ levels: (names || ['تذكر', 'فهم', 'تطبيق', 'مستويات عليا']).map((n, i) => [n, [a, b, c, d][i]]) });

const SPEC = {
  arabic: g => ({
    marks: '30 درجة تُضرب في 2 لتصبح من 60', time: 'ساعتان ونصف', count: '18 سؤالًا',
    split: '9 أسئلة موضوعية (9 درجات) و9 أسئلة مقالية (21 درجة)',
    ...LV4(4, 9, 12, 5),
    head: ['فرع المادة', 'الدرجة', 'الأسئلة'],
    rows: [
      ['الاستماع', '3', '3 أسئلة: سؤالان موضوعيان وسؤال مقالي'],
      ['الإملاء', '3', 'سؤال مقالي واحد'],
      ['القراءة: النص الأدبي', '5', 'سؤال موضوعي وسؤالان مقاليان (أحدهما مستويات عليا)'],
      ['القراءة: النص المعلوماتي', '4', 'سؤالان موضوعيان وسؤال مقالي'],
      ['الأناشيد', '3', 'سؤال مقالي (حفظ) وسؤال موضوعي'],
      ['النحو', '5', 'سؤال مقالي (درجتان) وثلاثة أسئلة موضوعية'],
      ['الخط', '2', 'سؤال مقالي'],
      ['التعبير الكتابي', '5', 'سؤال مقالي']
    ],
    notes: [
      { g4: 'التعبير الكتابي من 50 إلى 100 كلمة: رسالة شخصية أو مناقشة فكرة.', g5: 'التعبير الكتابي من 100 إلى 120 كلمة: رسالة رسمية أو مذكرات يومية.', g6: 'التعبير الكتابي من 80 إلى 120 كلمة: نص وظيفي أو معلوماتي مثل تقرير أو نشرة.' }[g],
      { g4: 'نص الأناشيد 3 أبيات، والخط بخط النسخ.', g5: 'نص الأناشيد 4 أبيات، والخط بخطي النسخ والرقعة.', g6: 'نص الأناشيد 4 أبيات، والخط بخط الرقعة.' }[g],
      'يأتي النحو تطبيقيًا داخل نص، وليس بحفظ التعريفات.'
    ]
  }),
  math: g => ({
    marks: '30 درجة تُضرب في 2 لتصبح من 60', time: 'ساعة ونصف', count: '16 مفردة في مجموعتين',
    split: 'المجموعة الأولى 9 مفردات اختيار من متعدد (درجة لكل مفردة)، والثانية 7 مفردات مقالية (3 درجات لكل مفردة)',
    levels: { g4: [['التذكر', 5], ['التبرير البسيط', 19], ['التبرير الممتد والمركب', 6]], g5: [['التذكر', 5], ['التبرير البسيط', 19], ['التبرير الممتد والمركب', 6]], g6: [['التذكر', 4], ['التبرير البسيط', 20], ['التبرير الممتد والمركب', 6]] }[g],
    head: ['المجال', 'الدرجة', 'اختيار من متعدد', 'مقالي'],
    rows: {
      g4: [['الأعداد والعمليات عليها (70%)', '21', '6', '5'], ['القياس (30%)', '9', '3', '2']],
      g5: [['الأعداد والعمليات (80%)', '24', '6', '6'], ['الجبر: الرموز والأنماط العددية (20%)', '6', '3', '1']],
      g6: [['الحس العددي والعمليات (30%)', '9', '3', '2'], ['الجبر (40%)', '12', '3', '3'], ['الإحصاء وتحليل البيانات (30%)', '9', '3', '2']]
    }[g],
    notes: ['المواصفة تحدد المجالات ولا تحدد درجات كل وحدة.', 'نموذج الإجابة يوزّع درجات السؤال المقالي على خطوات الحل.']
  }),
  science: g => ({
    marks: '20 درجة تُضرب في 3 لتصبح من 60', time: 'ساعة ونصف شاملة وقت المراجعة', count: '4 أسئلة إجبارية، لكل سؤال 5 درجات',
    split: '6 مفردات موضوعية و14 مفردة مقال قصير (30% موضوعي و70% مقالي)',
    levels: [['الفهم', 10], ['التطبيق', 8], ['المستويات العليا', 2]],
    head: ['الفصل', 'الدرجة'],
    rows: {
      g4: [['الطبيعة من حولنا', 4], ['كيف تنمو الحشرات؟', 2], ['كيف تنمو النباتات؟', 3], ['خصائص الضوء', 4], ['خصائص الصوت', 2], ['قوة الرياح', 1], ['قوة المطاط', 2], ['التربة والماء والحياة في مصر', 2]],
      g5: [['التغيرات في الفصول', 3], ['العظام والعضلات', 2], ['تغيرات الطقس', 3], ['دورة الماء', 2], ['شروط الإنبات', 2], ['شروط النمو', 2], ['من الزهرة إلى الثمرة', 2], ['نمو الإنسان والتكاثر', 2], ['نمو الحيوانات وتكاثرها', 2]],
      g6: [['شروط الاحتراق', 3], ['التنفس', 1], ['الهضم', 2], ['الدورة الدموية والإخراج', 3], ['البناء الضوئي', 2], ['انتقال الماء في النبات', 2], ['السلسلة الغذائية', 1], ['السلاسل الغذائية في مصر', 2], ['خصائص المحاليل', 2], ['تفاعل المحاليل مع الفلزات', 2]]
    }[g].map(([a, b]) => [a, String(b)]),
    notes: ['كل سؤال يجمع أكثر من فصل، ولا تتكرر فكرة داخل الامتحان، ولكل مفردة إجابة واحدة محددة.', 'الأسئلة الموضوعية: اختيار من متعدد، إكمال مقيد، مزاوجة، صح وخطأ، إعادة ترتيب.', 'الأسئلة المقالية: الشرح، الوصف، التفسير، اذكر السبب، ماذا يحدث لو، المقارنة، التصنيف، المصطلح العلمي، التعليل.', 'طلاب مدارس اللغات تُوضع لهم الأسئلة من الكتاب المترجم بالأسلوب نفسه، ولا يُترجم الامتحان حرفيًا.']
  }),
  studies: g => ({
    marks: '30 درجة', time: 'ساعة ونصف', count: '4 أسئلة إجبارية (8 + 7 + 8 + 7 درجات)',
    split: 'كل سؤال فيه جزء (أ) موضوعي وجزء (ب) مقالي',
    ...LV4(4, 12, 10, 4),
    head: ['الوحدة', 'الوزن', 'الدرجة'],
    rows: {
      g4: [['الأولى: اتجاهاتنا ترسم خطواتنا', '30%', '9'], ['الثانية: مدينتنا وحياتنا اليومية', '33%', '10'], ['الثالثة: مصر وطننا', '37%', '11']],
      g5: [['الأولى: مصر موقع متميز وطبيعة متنوعة', '40%', '12'], ['الثانية: الحضارة المصرية القديمة', '32%', '10'], ['الثالثة: كنوز مصر', '28%', '8']],
      g6: [['الأولى: وطننا العربي (خصائص وتحديات)', '36%', '11'], ['الثانية: الدولة الإسلامية من النشأة إلى العالمية', '33%', '10'], ['الثالثة: وطننا العربي والتنمية الاقتصادية', '31%', '9']]
    }[g],
    notes: ['تتضمن الورقة أسئلة لقياس مهارة قراءة الخريطة.', 'المعلومة الإثرائية لا تدخل في أسئلة الامتحان.', 'الأرقام والإحصائيات والتواريخ ليست أهدافًا اختبارية.']
  }),
  islamic: g => ({
    marks: '30 درجة تُضرب في 2 لتصبح من 60', time: 'ساعة ونصف', count: '5 أسئلة فيها 20 بندًا',
    split: 'أسئلة مقالية وموضوعية في كل فرع',
    ...LV4(15, 9, 4, 2),
    head: ['السؤال', 'الفرع', 'الدرجة'],
    rows: [['الأول', 'العقائد', '5'], ['الثاني', 'القرآن الكريم', '8'], ['الثالث', 'العبادات', '5'], ['الرابع', 'السيرة والشخصيات', '7'], ['الخامس', 'القيم والأخلاق', '5']],
    notes: ['يُمتحن التلاميذ في حفظ الآيات والأحاديث المقررة والمشروحة.', 'أسئلة القرآن الكريم لها أكبر درجة في الورقة (8 درجات).']
  }),
  english: g => ({
    marks: '30 درجة', time: 'ساعة ونصف', count: { g4: '7 أسئلة', g5: '8 أسئلة', g6: '8 أسئلة' }[g],
    split: { g4: 'Listening 2 + Reading 13 + Writing 15', g5: 'Listening 2 + Reading 11 + Writing 17', g6: 'Listening 2 + Reading 11 + Writing 17' }[g],
    levels: null,
    head: ['السؤال', 'المطلوب', 'الدرجة'],
    rows: {
      g4: [
        ['1. Listening', 'نص استماع نحو 50 كلمة وبعده 4 جمل صح أو خطأ', '2'],
        ['2. Choose', '6 أسئلة اختيار من متعدد (3 مفردات و3 تراكيب)', '3'],
        ['3. Complete the text', 'نص من 40 إلى 50 كلمة فيه 4 فراغات و5 كلمات', '2'],
        ['4. Read and answer', 'نص من 70 إلى 80 كلمة: سؤالا اختيار و3 أسئلة مفتوحة', '8'],
        ['5. Correct form', '4 جمل يكتب فيها التلميذ الصيغة الصحيحة للكلمة', '4'],
        ['6. Punctuate', 'جملتان (جملة وسؤال) في كل منهما علامتا ترقيم ناقصتان', '4'],
        ['7. Write a paragraph', '4 جمل لا تقل عن 20 كلمة باستخدام 3 كلمات مساعدة', '7']
      ],
      g5: [
        ['1. Listening', 'نص استماع نحو 60 كلمة وبعده 4 جمل صح أو خطأ', '2'],
        ['2. Choose', '4 أسئلة اختيار من متعدد (مفردتان وتركيبان)', '2'],
        ['3. Complete the text', 'نص من 50 إلى 60 كلمة فيه 4 فراغات و5 كلمات', '2'],
        ['4. Read and answer', 'نص من 80 إلى 90 كلمة: سؤالا اختيار و3 أسئلة مفتوحة', '7'],
        ['5. Correct form', 'جملتان يكتب فيهما التلميذ الصيغة الصحيحة', '4'],
        ['6. Order the words', 'جملتان مبعثرتان لا تقل كل منهما عن 6 كلمات', '2'],
        ['7. Punctuate', 'جملتان (جملة وسؤال) في كل منهما علامتا ترقيم ناقصتان', '4'],
        ['8. Write', 'نص لا يقل عن 40 كلمة باستخدام 3 عناصر مساعدة', '7']
      ],
      g6: [
        ['1. Listening', 'نص استماع نحو 70 كلمة وبعده 4 جمل صح أو خطأ', '2'],
        ['2. Choose', '4 أسئلة اختيار من متعدد (مفردتان وتركيبان)', '2'],
        ['3. Complete the text', 'نص من 60 إلى 70 كلمة فيه 4 فراغات و5 كلمات', '2'],
        ['4. Read and answer', 'نص من 90 إلى 100 كلمة: سؤالا اختيار و3 أسئلة مفتوحة', '7'],
        ['5. Correct form', 'جملتان يكتب فيهما التلميذ الصيغة الصحيحة', '4'],
        ['6. Order the words', 'جملتان مبعثرتان لا تقل كل منهما عن 6 كلمات', '2'],
        ['7. Punctuate', 'جملتان (جملة وسؤال) في كل منهما علامتا ترقيم ناقصتان', '4'],
        ['8. Write', 'نص لا يقل عن 60 كلمة باستخدام عنصرين مساعدين', '7']
      ]
    }[g],
    notes: [
      'درجة الكتابة الحرة: 2 للأفكار، 2 للمفردات، 1 للقواعد، 1 للإملاء، 1 لعلامات الترقيم.',
      { g4: 'أشكال الكتابة: فقرة، رسالة لصديق، بريد إلكتروني، فقرة سردية، تدوينة، بطاقة بريدية.', g5: 'أشكال الكتابة: فقرة، قصة أو نص سردي، بريد إلكتروني رسمي، دعوة بالبريد الإلكتروني، نص وصفي.', g6: 'أشكال الكتابة: بريد إلكتروني رسمي أو غير رسمي، فقرة، قصة، سيرة، فقرة وصفية، تدوينة.' }[g],
      'نصوص القراءة في الامتحان نصوص لم يرها التلميذ من قبل، بمستوى الصف.',
      'هذه مواصفة اللغة الإنجليزية العامة، وليست مواصفة المستوى الرفيع.'
    ]
  })
};

module.exports = function buildTermExamPages(ctx) {
  const { W, GRADES, SITE, TODAY, out, pages, FULL, esc, shell, crumbs, breadcrumbSchema, ORG, subjAr, fs, path } = ctx;
  const SUB = W.SUBSCRIPTION || {};
  const grades = (SUB.grades || []).filter(g => GRADES[g]).sort();
  if (!SUB.exams && !SUB.review) return [];
  const ORDER = ['arabic', 'math', 'science', 'studies', 'english', 'islamic'];
  const NAME = { arabic: 'اللغة العربية', math: 'الرياضيات', science: 'العلوم', studies: 'الدراسات الاجتماعية', english: 'اللغة الإنجليزية', islamic: 'التربية الإسلامية' };
  const SHORT = { arabic: 'عربي', math: 'رياضيات', science: 'علوم', studies: 'دراسات', english: 'إنجليزي', islamic: 'دين' };
  const TRACK = { ar: 'المسار العربي', lang: 'مدارس اللغات' };
  const SPEC_SRC = 'وثائق مواصفات الورقة الامتحانية للفصل الدراسي الأول 2026/2027، الصادرة عن المركز القومي للامتحانات والتقويم التربوي';
  const SUB_CSS = `<style>.spec{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;margin:10px 0;font-size:16.5px;box-shadow:0 3px 12px rgba(23,54,79,.06)}.spec th,.spec td{border:1px solid var(--line);padding:8px 10px;text-align:start;vertical-align:top}.spec th{background:#eaf6f0;color:var(--navy);font-weight:800}.spec td:last-child,.spec th:last-child{text-align:center;white-space:nowrap}.spec td[dir=ltr]{text-align:left;white-space:nowrap;font-size:15px}
dl.facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin:12px 0}dl.facts div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 14px}dl.facts dt{font-size:14.5px;color:#5d7a8d;font-weight:700}dl.facts dd{margin:0;font-weight:800;color:var(--navy);line-height:1.7}
.plus{background:linear-gradient(180deg,#fff8ea,#fff);border:2px solid var(--gold);border-radius:18px;padding:8px 20px 14px;margin:20px 0}.plus h2{margin-top:.5em}.plus ul{padding-inline-start:1.3em;font-weight:600}.plus li{margin:.3em 0}
.src{font-size:14.5px;color:#5d7a8d}.tbl{overflow-x:auto}</style>`;
  const subLink = (pos, text) => `<a class="cta" data-sub="${pos}" href="/subscribe.html">${text}</a>`;
  const SUB_JS = `<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-sub]');if(a&&window.gtag)gtag('event','subscribe_click',{pos:a.dataset.sub,page:location.pathname})},true);</script>`;
  const site = { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'متفوّق · Motafawek', inLanguage: 'ar', publisher: { '@id': SITE + '/#org' } };
  const made = [];

  for (const g of grades) {
    const gradeAr = GRADES[g], list = [];
    for (const s of ORDER) {
      const exams = (W.TERM_EXAMS || []).filter(t => t.grade === g && t.subject === s && t.id && t.href);
      const finals = SUB.review ? (W.EXAMS || []).filter(e => e.final && e.grade === g && (e.subject || 'science') === s && !e.off) : [];
      if (!exams.length && !finals.length) continue;
      const sp = SPEC[s] && SPEC[s](g); if (!sp) continue;
      const slug = `term-exam-${s}-${g}`, url = `/lessons/${slug}.html`, name = NAME[s];
      const tracks = exams.map(t => t.track).filter(Boolean);
      const examLine = !exams.length ? '' : tracks.length > 1 ? `5 نماذج امتحان لكل مسار (${tracks.map(t => TRACK[t]).join(' و')})` : '5 نماذج امتحان';
      const title = `مواصفات امتحان ${subjAr(s)} ${gradeAr} الترم الأول 2027${exams.length ? ' + نماذج امتحانات بالإجابات' : ''} | متفوّق`;
      const desc = `مواصفات امتحان ${name} ${gradeAr} الترم الأول 2026/2027 من الوثيقة الرسمية: ${sp.marks}، الزمن ${sp.time}، ${sp.count}. ${exams.length ? 'تدرّب على نماذج امتحانات بنفس المواصفات بالإجابات النموذجية.' : 'ومراجعة نهائية على المنهج كله.'}`;
      const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], [`امتحانات ${gradeAr}`, `/lessons/term-exams-${g}.html`], [`امتحان ${subjAr(s)}`, null]];
      const facts = [['الدرجة', sp.marks], ['الزمن', sp.time], ['عدد الأسئلة', sp.count], ['نوع الأسئلة', sp.split]];
      const factsHtml = `<dl class="facts">${facts.map(([a, b]) => `<div><dt>${a}</dt><dd${/^[A-Za-z]/.test(b) ? ' dir="ltr"' : ''}>${esc(b)}</dd></div>`).join('')}</dl>`;
      const ltr = s === 'english';
      const table = `<div class="tbl"><table class="spec"><thead><tr>${sp.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${sp.rows.map(r => `<tr>${r.map((c, i) => `<td${ltr && i === 0 ? ' dir="ltr"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      const tableHead = { arabic: 'توزيع الدرجات على فروع المادة', math: 'توزيع الدرجات على المجالات', science: 'توزيع الدرجات على فصول الكتاب', studies: 'توزيع الدرجات على الوحدات', islamic: 'توزيع الدرجات على الأسئلة', english: 'أسئلة الامتحان ودرجاتها' }[s];
      const lv = sp.levels ? `<h2>المستويات المعرفية</h2>\n<ul>${sp.levels.map(([n, m]) => `<li>${esc(n)}: ${m} ${m > 10 ? 'درجة' : m > 2 ? 'درجات' : m === 2 ? 'درجتان' : 'درجة واحدة'}</li>`).join('')}</ul>` : '';
      const unitTests = finals.filter(e => !/^fr_g\d[a-z]+$/.test(e.id)).length, whole = finals.some(e => /^fr_g\d[a-z]+$/.test(e.id));
      const offer = [];
      if (exams.length) offer.push(`${examLine} بنفس مواصفات الوزارة، لكل نموذج وضع امتحان ووضع تدريب.`, 'في وضع التدريب: تلميح لكل سؤال وزر يعرض الإجابة النموذجية.', 'طباعة ورقة الامتحان والإجابات النموذجية.');
      else offer.push('نماذج امتحان الترم لهذه المادة قيد الإعداد، وتُضاف للمشتركين عند جاهزيتها.');
      if (finals.length) offer.push(`المراجعة النهائية: ${unitTests ? `${unitTests} ${unitTests > 10 ? 'اختبارًا قصيرًا' : 'اختبارات قصيرة'} على الوحدات` : ''}${unitTests && whole ? ' و' : ''}${whole ? 'اختبار على المنهج كله' : ''}، وكل اختبار من 10 درجات بمحاولتين لكل سؤال.`);
      const faq = [
        { q: `كم درجة امتحان ${name} ${gradeAr} الترم الأول؟`, a: sp.marks + '.' },
        { q: `ما زمن امتحان ${name} ${gradeAr}؟`, a: sp.time + '.' },
        { q: `كم عدد أسئلة امتحان ${name} ${gradeAr}؟`, a: `${sp.count}. ${sp.split}.` }
      ];
      const body = `${SUB_CSS}${crumbs(bc)}
<h1>مواصفات امتحان ${esc(name)} ${esc(gradeAr)} الترم الأول 2027</h1>
<p class="lead">هذه المواصفات الرئيسية لامتحان ${esc(name)} ${esc(gradeAr)} في الفصل الدراسي الأول 2026/2027، منقولة من وثيقة المواصفات الرسمية. اعرف شكل الورقة قبل الامتحان، ثم تدرّب عليها.</p>
${subLink('top', exams.length ? '📝 تدرّب على نماذج الامتحان' : '🏁 ابدأ المراجعة النهائية')}
<p class="cta-note">متاح باشتراك متفوّق بلس.</p>
<h2>المواصفات الرئيسية للامتحان</h2>
${factsHtml}
<h2>${tableHead}</h2>
${table}
${lv}
<h2>ملاحظات من وثيقة المواصفات</h2>
<ul>${sp.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
<p class="src">المصدر: ${SPEC_SRC}. وموعد الامتحان والمقرر النهائي تحددهما مدرستك أو إدارتك التعليمية.</p>
<section class="plus">
<h2>تدرّب على امتحان ${esc(name)} مع متفوّق بلس</h2>
<ul>${offer.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
${subLink('bottom', '⭐ اعرف تفاصيل الاشتراك')}
<p class="cta-note">بعد الاشتراك تصلك أكواد تفتح الامتحانات والمراجعة النهائية لـ${esc(gradeAr)}.</p>
</section>
<h2>مذاكرة مجانية قبل الامتحان</h2>
<ul class="links"><li><a href="/lessons/${s}-${g}.html">أسئلة ${esc(subjAr(s))} ${esc(gradeAr)} بالإجابات على كل درس</a></li><li><a href="/lessons/term-exams-${g}.html">مواصفات امتحانات كل مواد ${esc(gradeAr)}</a></li></ul>
${SUB_JS}`;
      const schema = [site, ORG, breadcrumbSchema(bc),
        { '@type': 'WebPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' }, dateModified: TODAY, about: `مواصفات امتحان - ${name} - ${gradeAr}` },
        { '@type': 'FAQPage', mainEntity: faq.map(it => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })) }];
      fs.writeFileSync(path.join(out, slug + '.html'), shell({ title, desc, url, body, schema }));
      pages.push({ url, priority: '0.8' });
      FULL.push({ title, url, items: faq });
      made.push(url);
      list.push({ s, url, name, sp, exams: exams.length, finals: finals.length });
    }
    if (!list.length) continue;
    /* one page per grade */
    const slug = `term-exams-${g}`, url = `/lessons/${slug}.html`;
    const title = `مواصفات امتحانات ${gradeAr} الترم الأول 2027 لكل المواد | متفوّق`;
    const desc = `مواصفات امتحانات ${gradeAr} الترم الأول 2026/2027 من الوثائق الرسمية: ${list.map(x => SHORT[x.s]).join(' و')}. الدرجة والزمن وعدد الأسئلة وتوزيع الدرجات، مع نماذج امتحانات للتدريب.`;
    const bc = [['الرئيسية', '/'], ['الدروس', '/lessons/'], [`امتحانات ${gradeAr}`, null]];
    const rows = list.map(x => `<tr><td><a href="${x.url}">${esc(x.name)}</a></td><td>${esc(x.sp.marks.replace(/ تُضرب.*/, ''))}</td><td>${esc(x.sp.time.replace(/ شاملة.*/, ''))}</td></tr>`).join('');
    const body = `${SUB_CSS}${crumbs(bc)}
<h1>مواصفات امتحانات ${esc(gradeAr)} الترم الأول 2027</h1>
<p class="lead">اختر المادة لتعرف مواصفات امتحانها من الوثيقة الرسمية: الدرجة، والزمن، وعدد الأسئلة، وتوزيع الدرجات. كل امتحان في الابتدائي من 60 درجة من 100 درجة للمادة في الترم.</p>
<div class="tbl"><table class="spec"><thead><tr><th>المادة</th><th>درجة الورقة</th><th>الزمن</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="src">العلوم تُصحح من 20 وتُضرب في 3، والعربي والرياضيات والتربية الإسلامية تُصحح من 30 وتُضرب في 2. المصدر: ${SPEC_SRC}.</p>
<h2>توزيع درجات المادة في الترم</h2>
<ul><li>امتحان آخر الترم: 60 درجة.</li><li>الاختبارات الشهرية: 15 درجة.</li><li>التقييمات الأسبوعية: 10 درجات.</li><li>كراسة الحصة: 5 درجات.</li><li>الواجب المنزلي: 5 درجات.</li><li>السلوك والمواظبة: 5 درجات.</li></ul>
<section class="plus">
<h2>نماذج امتحانات ${esc(gradeAr)} والمراجعة النهائية</h2>
<ul>${list.map(x => `<li>${esc(x.name)}: ${x.exams ? (x.exams > 1 ? `${x.exams * 5} نماذج امتحان (5 لكل مسار)` : '5 نماذج امتحان') + (x.finals ? ' ومراجعة نهائية' : '') : 'المراجعة النهائية، والنماذج قيد الإعداد'}.</li>`).join('')}</ul>
${subLink('hub', '⭐ اعرف تفاصيل اشتراك متفوّق بلس')}
</section>
${SUB_JS}`;
    const schema = [site, ORG, breadcrumbSchema(bc),
      { '@type': 'CollectionPage', '@id': SITE + url, url: SITE + url, name: title, description: desc, inLanguage: 'ar-EG', isPartOf: { '@id': SITE + '/#site' }, dateModified: TODAY }];
    fs.writeFileSync(path.join(out, slug + '.html'), shell({ title, desc, url, body, schema }));
    pages.push({ url, priority: '0.8' });
    made.push(url);
  }
  console.log(`term-exam spec pages: ${made.length}`);
  return made;
};
