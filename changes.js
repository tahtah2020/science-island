/* What changed on the site, newest first. Shown on admin.html under "آخر التعديلات".
   Each item: text (Arabic), and optional links [{label, href}] that open the change directly.
   Preview links: quiz.html#preview=ID.n&lang=ar|en  ·  game stages: arm.html#stage2 / #stage3, seasons.html#stage2 / #stage3
   A link can name its chapter (ch: 'ch2'); without it the chapter chosen in the list on admin.html is used. */
window.CHANGES = [
  { date: '2026-12-22', title: 'لوحة الأدمن: زر «تنزيل نسخة احتياطية»',
    items: [
      { text: 'ينزّل ملفًا واحدًا فيه تقدّم الطلاب والنقاط والتقييمات والرسائل والصور', links: [{ label: 'لوحة الأدمن', href: 'admin.html' }] }
    ] },
  { date: '2026-12-22', title: 'عربي أولى إعدادي: فتح الوحدة 3 «مواقف إنسانية»',
    items: [
      { text: '257 سؤالًا في 4 دروس' },
      { text: 'لعبة «ميزان الظن واليقين»' }
    ] },
  { date: '2026-12-22', title: 'عربي أولى إعدادي: إصلاح جولة السرعة في لعبتي الوحدتين 1 و2',
    items: [
      { text: 'الجولة تعرض 12 جملة بدل جملة واحدة' },
      { text: 'تصحيح: تفتّحت الوردة' }
    ] },
  { date: '2026-12-22', title: 'عربي أولى إعدادي: الوحدة 3 «مواقف إنسانية» (مقفولة للمراجعة)',
    items: [
      { text: '257 سؤالًا في 4 دروس وتلميح لكل سؤال' },
      { text: 'لعبة «ميزان الظن واليقين» بـ 32 صورة' }
    ] },
  { date: '2026-12-21', title: 'عربي أولى إعدادي: الوحدة 2 «أصنع مستقبلي»',
    items: [
      { text: '191 سؤالًا في 4 دروس وتلميح لكل سؤال' },
      { text: 'لعبة «ورشة الأفعال» بـ 32 صورة' }
    ] },
  { date: '2026-12-21', title: 'الصف الأول الإعدادي: عربي، الوحدة الأولى «أنا مصري»',
    items: [
      { text: '174 سؤالًا في 4 دروس مع تلميح لكل سؤال' },
      { text: 'لعبة «حصن الأفعال»: الفعل اللازم والمتعدي' }
    ] },
  { date: '2026-12-20', title: 'أسئلة جديدة للتربية الإسلامية للصف الثالث (من تقييمات الأسابيع)',
    items: [
      { text: '١٣ سؤالًا جديدًا في الوحدات الثلاث: إكمال آية الجمعة ٩، والثقة بالله في كل وقت، ومعاملة الكافرين في الغاشية والطارق، وشكر النعم، والصداقة' }
    ] },
  { date: '2026-12-20', title: 'Islamic Education Prep 2 · Unit 3: Monotheism',
    items: [
      { text: 'New unit «التوحيد» (7 lessons, 283 questions) with the game «درب التوحيد» and new pictures', links: [{ label: 'Gate of Tawhid', href: 'islamic-tawhid.html', ch: 'ip2u3' }] }
    ] },
  { date: '2026-12-20', title: 'Islamic Education Prep 2: unit 2 «العفة والتسامح»',
    items: [
      { text: 'New unit: 35 ideas, 202 questions on belief in qadar, Surat Al-Jumuah, idhhar and idgham, prayers with causes, citizenship in Madinah, Lady Aisha and the chaste tongue' },
      { text: 'New game «درب العفة» with pictures', links: [{ label: 'التربية الإسلامية الصف الثاني الإعدادي', href: 'chapters.html', ch: 'ip2u2' }] }
    ] },
  { date: '2026-12-20', title: 'Badge: Motafawek Friend · شارة صديق متفوّق',
    items: [
      { text: 'New gold badge «صديق متفوّق»: a student who finishes an activity that gives points on 6 different days of the same week (Saturday to Friday) gets it on the Stars board.' }
    ] },
  { date: '2026-12-19', title: 'Fix: Back button on the name window',
    items: [
      { text: 'The «رجوع» button of the «سجّل اسمك» window now leaves to the home page (before, it came back to the same window).' }
    ] },
  { date: '2026-12-19', title: 'تحسين صور وتلميحات وحدة بناء المجتمع المسلم',
    items: [
      { text: 'إصلاح ١٠ تلميحات كانت تكشف الإجابة' },
      { text: 'تعديل صورتين في لعبة درب المدينة' }
    ] },
  { date: '2026-12-19', title: 'Photo notice wording',
    items: [
      { text: 'Clearer sentence: choose the photo or drawing you like' }
    ] },
  { date: '2026-12-19', title: 'التربية الإسلامية للصف الثاني الإعدادي: الوحدة الأولى «بناء المجتمع المسلم»',
    items: [
      { text: '٢٩٧ سؤالًا في ٧ دروس بتلميح لكل سؤال' },
      { text: 'لعبة «درب المدينة»', links: [{ label: 'التربية الإسلامية الصف الثاني الإعدادي', href: 'chapters.html', ch: 'ip2u1' }] }
    ] },
  { date: '2026-12-19', title: 'Photo notice',
    items: [
      { text: 'A one-time notice tells each child how to add a photo on the Stars page', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-12-19', title: 'English Prep 2 · question wording fixes',
    items: [
      { text: 'Fixed question wording in units 1, 3 and 4 (no layout or picture changes)' }
    ] },
  { date: '2026-12-19', title: 'English Prep 2 · Unit 4 · Art and Expression',
    items: [
      { text: 'New unit: 32 ideas / 169 questions with generated pictures' },
      { text: 'New game: Art Studio Trail', links: [{ label: 'Art and Expression', href: 'map.html', ch: 'ep2u4' }] }
    ] },
  { date: '2026-12-19', title: 'Prep 2 English Unit 3: Facing Challenges',
    items: [
      { text: 'New unit: Facing Challenges (33 ideas, 205 questions) with the game Challenge Climb', links: [{ label: 'Challenge Climb', href: 'english-challenges.html', ch: 'ch' }] }
    ] },
  { date: '2026-12-18', title: 'Prep 2 Studies: new tablet, Indus seal and library pictures',
    items: [
      { text: 'صور جديدة: لوح طين بعلامات مسمارية وقلم قصب، ختم السند المربع، ومكتبة الإسكندرية بلفائف البردي' }
    ] },
  { date: '2026-12-18', title: 'Prep 2 Studies: small review fixes',
    items: [
      { text: 'صورة الإناء الصيني في قافلة الحضارات، وإعادة صياغة سؤال سد مأرب، وتصحيح «تنتج» في سؤال الفحم' }
    ] },
  { date: '2026-12-18', title: 'Civilization Caravan: ziggurat and cedar pictures',
    items: [
      { text: 'سؤالا الزقورة والأرز في قافلة الحضارات بقى فيهم صورة بدل الخريطة' }
    ] },
  { date: '2026-12-18', title: 'Prep 2 Studies: Marib dam wording per the book',
    items: [
      { text: 'سد مأرب: انهيار السد وتحول طرق التجارة سببان لضعف سبأ (ص ٣٧)' }
    ] },
  { date: '2026-12-18', title: 'Prep 2 Studies: titanium share fixed',
    items: [
      { text: 'تصحيح نسبة إنتاج آسيا من التيتانيوم إلى خُمسي (٤٠٪) حسب الكتاب' }
    ] },
  { date: '2026-12-18', title: 'English Prep 2 · Unit 2 My Digital Footprint',
    items: [
      { text: 'New unit: My Digital Footprint (6 lessons + Assessment Corner), 235 questions, game Digital Detectives Trail with generated pictures', links: [{ label: 'English Prep 2 · My Digital Footprint', href: 'map.html', ch: 'ep2u2' }] }
    ] },
  { date: '2026-12-18', title: 'تقليل قراءات قاعدة البيانات (Firestore)',
    items: [
      { text: 'قائمة النشطين تُحفظ في الجهاز ١٥ دقيقة وتُشارَك بين الصفحات بدل قراءة ٤٠٠ ملف في كل صفحة، والصفحة الرئيسية تقرأ ٥ ملفات فقط لعرض الأول' },
      { text: 'صفحة الإدارة، قسم الطلاب: خيار «اليوم» لعرض من لعبوا يوماً واحداً (آخر يوم أو يوم محدد)، وترقيم بجوار كل اسم' }
    ] },
  { date: '2026-12-18', title: 'English Prep 2 · Unit 1 Gen Alpha',
    items: [
      { text: 'New unit: Gen Alpha (6 lessons + Start Smart), 169 questions, game Gen Alpha Trail with generated pictures', links: [{ label: 'English Prep 2 · Gen Alpha', href: 'map.html', ch: 'ep2u1' }] }
    ] },
  { date: '2026-12-18', title: 'Arabic Prep 2 · listening texts added to units 1 and 2',
    items: [
      { text: 'Unit 1: Amna Dahshan and Zainab Kafrawi listening questions (A6, A7)' },
      { text: 'Unit 2: the printed listening texts (E7, E8)', links: [{ label: 'Arabic Prep 2 · Unit 2', href: 'arabic-environment.html', ch: 'ap2u2' }] }
    ] },
  { date: '2026-12-18', title: 'Arabic Prep 2 · Unit 3 «علم وقيم»',
    items: [
      { text: '42 ideas, 313 questions' },
      { text: 'Game: Keepers of Knowledge (حرّاس العلم)', links: [{ label: 'Arabic Prep 2 · Unit 3', href: 'arabic-knowledge.html', ch: 'ap2u3' }] }
    ] },
  { date: '2026-12-18', title: 'الوحدة الثانية من العربي للصف الثاني الإعدادي: بيئتي مسئوليتي',
    items: [
      { text: '٤٨ فكرة و٣٣٤ صيغة وتلميح لكل سؤال' },
      { text: 'لعبة حرّاس البيئة بـ٣٦ صورة', links: [{ label: 'حرّاس البيئة', href: 'arabic-environment.html', ch: 'ap2u2' }] }
    ] },
  { date: '2026-12-18', title: 'اللغة العربية للصف الثاني الإعدادي: الوحدة الأولى «انتماء قوي»',
    items: [
      { text: 'لعبة حصن الانتماء و٢٣٨ سؤالًا في ٤ دروس (آمنة دهشان، العبور إلى المستقبل، محمد مبروك، مصر التي في خاطري)' },
      { text: '٣٧ صورة مولّدة للأسئلة واللعبة' }
    ] },
  { date: '2026-12-18', title: 'الوحدة الرابعة للصف الثاني الإعدادي: الحضارات القديمة في قارة أوروبا',
    items: [
      { text: 'لعبة رحلة حضارات أوروبا وأسئلة الحضارة اليونانية والرومانية والحقبة القبطية (٢٦٣ صيغة)' }
    ] },
  { date: '2026-12-18', title: 'الوحدة ٣ للصف الثاني الإعدادي: النظم البيئية في آسيا وأوروبا',
    items: [
      { text: 'لعبة رحلة النظم البيئية و٣٣١ سؤالًا' },
      { text: 'إصلاح قصّ الصور في ألعاب الدراسات للصف الثاني الإعدادي' }
    ] },
  { date: '2026-12-18', title: 'الدراسات الاجتماعية: الصف الثاني الإعدادي، الوحدة 2 (الحضارات القديمة في آسيا)',
    items: [
      { text: 'لعبة قافلة الحضارات و347 سؤالًا في 4 دروس' }
    ] },
  { date: '2026-12-18', title: 'Prep 2 Social Studies: Asia and Europe unit 1',
    items: [
      { text: 'New unit: Natural Features of Asia and Europe (location, landforms, minerals and energy), 357 questions' },
      { text: 'New game: Asia and Europe Explorer' }
    ] },
  { date: '2026-12-18', title: 'الدراسات الاجتماعية للصف الأول الإعدادي: الوحدة الرابعة',
    items: [
      { text: 'لعبة «قافلة النور إلى إفريقيا»: الضغط على المعابر ومدن الفتح والدول على الخريطة، وسبع مهمات، وجولة سرعة', links: [{ label: 'قافلة النور إلى إفريقيا', href: 'studies-caravan.html', ch: 'sp1u4' }] },
      { text: 'وحدة «علاقة مصر بإفريقيا خلال العصور الوسطى»: ٢٠٣ أسئلة بتلميح لكل سؤال، و٢١ صورة جديدة بلا أشخاص، وثلاث خرائط تضغط عليها' }
    ] },
  { date: '2026-12-18', title: 'مراجعة نهائية علوم تانية إعدادي',
    items: [
      { text: 'صفحة مراجعة نهائية على المنهج كله: ٨٤ سؤالًا بالإجابات ونموذج امتحان للطباعة' }
    ] },
  { date: '2026-12-18', title: 'الدراسات الاجتماعية للصف الأول الإعدادي: الوحدة الثالثة',
    items: [
      { text: 'لعبة «سفاري النظم البيئية»: الضغط على النظم البيئية والنطاقات على خريطة إفريقيا، وست مهمات، وجولة سرعة', links: [{ label: 'سفاري النظم البيئية', href: 'studies-ecosystems.html', ch: 'sp1u3' }] },
      { text: 'وحدة «النظم البيئية في قارة إفريقيا»: ٢٨٦ سؤالًا بتلميح لكل سؤال، و٤٣ صورة جديدة، وخمس خرائط تضغط عليها' }
    ] },
  { date: '2026-12-15', title: 'Final review opens again',
    items: [
      { text: 'Final review and Exam Hall tests stopped after the start button since 12 Dec (EX is not defined in playExam); playExam now gets the test' }
    ] },
  { date: '2026-12-14', title: 'Prep 1 Studies unit 2: picture fixes',
    items: [
      { text: 'Remade 4 pictures (Memphis, Megiddo, Hawara, the Great Pyramid) and added 3 neutral ones so no picture shows its answer', links: [{ label: 'رحلة عبر عصور مصر', href: 'studies-pharaohs.html', ch: 'sp1u2' }] }
    ] },
  { date: '2026-12-14', title: 'الدراسات الاجتماعية للصف الأول الإعدادي: الوحدة الثانية',
    items: [
      { text: 'وحدة «الحضارة المصرية القديمة وعلاقتها بحضارات إفريقيا»: 220 سؤالًا بتلميح لكل سؤال، وخط زمني للعصور وأشكال المقابر تضغط عليها' },
      { text: 'لعبة «رحلة عبر عصور مصر»: العصور، والمقابر، وملوك الدولة القديمة والوسطى والحديثة، والهكسوس، وعلاقة مصر بإفريقيا', links: [{ label: 'رحلة عبر عصور مصر', href: 'studies-pharaohs.html', ch: 'sp1u2' }] }
    ] },
  { date: '2026-12-14', title: 'مراجعة وحدة إفريقيا للصف الأول الإعدادي',
    items: [
      { text: 'إصلاح ٢٠ تلميحًا كانت تكشف الإجابة في الأسئلة واللعبة', links: [{ label: 'مستكشف إفريقيا', href: 'studies-africa.html', ch: 'sp1u1' }] }
    ] },
  { date: '2026-12-14', title: 'الدراسات الاجتماعية للصف الأول الإعدادي: الوحدة الأولى',
    items: [
      { text: 'وحدة «الملامح الطبيعية لقارة إفريقيا وحضاراتها القديمة»: 268 سؤالًا بتلميح لكل سؤال، وخرائط لإفريقيا تضغط عليها' },
      { text: 'لعبة «مستكشف إفريقيا»: البحار والمضايق، والمستكشفون، والهضاب والجبال، ومنابع النيل، والحضارات القديمة', links: [{ label: 'مستكشف إفريقيا', href: 'studies-africa.html', ch: 'sp1u1' }] }
    ] },
  { date: '2026-12-14', title: 'القائمة أبسط',
    items: [
      { text: 'اتشالت من «☰ القائمة»: خريطة الوحدة، مغامرات ريشو، قواعد النقاط والسباق (موجودين في أماكنهم)' }
    ] },
  { date: '2026-12-14', title: 'قواعد اللعب: إيه اللي بيحصل لو غبت',
    items: [
      { text: 'سطرين في سباق الأسبوع: يوم الغياب ما بيتحسبش ومينفعش يتعوّض كله في يوم، والغياب ما بيمسحش النقاط ولا المستوى ولا الشهادات', links: [{ label: 'قواعد اللعب', href: 'champions.html#rules' }] }
    ] },
  { date: '2026-12-14', title: 'سباق الأسبوع: النقاط بعد ٥٠٠ بتتحسب بقيمة أقل، والتعادل والتكرار في نجوم متفوّق',
    items: [
      { text: 'أول ٥٠٠ نقطة في اليوم كاملة، بعدها النص لحد ١٠٠٠، الخُمس لحد ٢٠٠٠، العُشر لحد ٢٥٠٠ (أقصى ١٠٠٠ نقطة سباق في اليوم)' },
      { text: 'المتساويين في النقاط بياخدوا نفس المركز ومكتوب «متعادل»، والفرق بيتكتب حقيقي' },
      { text: 'الطالب اللي له سجلين (قبل وبعد رمز الاستعادة) بيظهر مرة واحدة', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-12-12', title: 'Prep 2 Science units 2-4 · علوم تانية إعدادي الوحدات ٢-٤',
    items: [
      { text: 'Unit 2 Matter and Chemical Reactions, Arabic and English, 132 phrasings, game Reaction Lab · الوحدة الثانية المادة والتفاعلات الكيميائية، عربي ولغات، ١٣٢ صيغة، لعبة معمل التفاعلات' },
      { text: 'Unit 3 Photosynthesis and Cellular Respiration, Arabic and English, 87 phrasings, game Green Energy Lab · الوحدة الثالثة البناء الضوئي والتنفس الخلوي، ٨٧ صيغة، لعبة معمل الطاقة الخضراء' },
      { text: 'Unit 4 Geological Processes, Arabic and English, 79 phrasings, game Earth Lab · الوحدة الرابعة العمليات الجيولوجية، ٧٩ صيغة، لعبة معمل الأرض' }
    ] },
  { date: '2026-12-12', title: 'صفحات دروس علوم أولى إعدادي للوحدات ٢-٤',
    items: [
      { text: '٩ صفحات دروس و٣ صفحات اختبار للوحدات مجالات القوى، الكائنات الحية، نظام الأرض والشمس والقمر' },
      { text: 'روابطها أضيفت لصفحة علوم أولى إعدادي' }
    ] },
  { date: '2026-12-12', title: 'تصحيح صورة المجموعة الشمسية',
    items: [
      { text: 'صورة جديدة مرسومة: الشمس في المركز ولكل كوكب من الثمانية مداره بالترتيب' },
      { text: 'سؤال أكبر كوكب بصورة لا تكشف الإجابة', links: [{ label: 'مرصد السماء', href: 'skylab.html', ch: 'p1u4' }] }
    ] },
  { date: '2026-12-12', title: 'مراجعة صور وأسئلة علوم أولى إعدادي',
    items: [
      { text: 'تصحيح رسم أطوار القمر في مرصد السماء ليطابق الكتاب' },
      { text: 'صور جديدة: المجموعة الشمسية، المزولة، المستحية، التزلج على الرمال، القمر الصناعي' },
      { text: 'تصحيح سؤال ترتيب المواد في السلسلة الكهروستاتيكية (الوحدة الثانية)' }
    ] },
  { date: '2026-12-12', title: 'علوم أولى إعدادي لغات: الوحدات ٢ و٣ و٤',
    items: [
      { text: 'أسئلة الوحدة ٢ مجالات القوى بالإنجليزي (١٣١ صيغة) من كتاب اللغات' },
      { text: 'أسئلة الوحدة ٣ الكائنات الحية بالإنجليزي (١١٢ صيغة)' },
      { text: 'أسئلة الوحدة ٤ نظام الأرض والشمس والقمر بالإنجليزي (١٢٦ صيغة)' },
      { text: 'مصطلحات إنجليزي في لعبتي معمل الحياة ومرصد السماء زي الكتاب' }
    ] },
  { date: '2026-12-12', title: 'Prep 1 Science Unit 4: The (Earth - Sun - Moon) System',
    items: [
      { text: 'Unit 4 «نظام (الأرض - الشمس - القمر)»: 126 questions from the Arabic book (pages 80-93), a hint on every one' },
      { text: 'New game «مرصد السماء» (skylab.html): planets, shadows, seasons, Moon phases and eclipse' },
      { text: '27 generated pictures, each checked against its question', links: [{ label: 'مرصد السماء', href: 'skylab.html', ch: 'p1u4' }] }
    ] },
  { date: '2026-12-12', title: 'استراحات جديدة في تحدي الوحدة',
    items: [
      { text: 'الاستراحة بعد كل ٥ أسئلة بقت بتتغير: البالونات، امسح الضباب، فرقع الفشار، لوّن الصورة (بدون نقاط)' }
    ] },
  { date: '2026-12-12', title: 'استراحة البالونات بدون نقاط',
    items: [
      { text: 'لعبة البالونات في تحدي الوحدة بقت استراحة بس: العداد بيعد البالونات، ومفيش نقاط بتتضاف' }
    ] },
  { date: '2026-12-12', title: 'تصحيح صورة الدعاء عند الإفطار',
    items: [
      { text: 'تربية إسلامية خامسة، لعبة الوحدة الثالثة: صورة «الدعاء عند الإفطار» بقت إيدين مفتوحتين للسماء (هيئة الدعاء الصحيحة) وتمر بني بدل الفاكهة الحمرا' }
    ] },
  { date: '2026-12-12', title: 'استراحة البالونات في تحدي الوحدة',
    items: [
      { text: 'في تحدي الوحدة لكل المواد: بعد كل ٥ أسئلة لعبة صغيرة ١٥ ثانية (فرقع البالونات) فيها نقاط، وبعدها نكمّل الأسئلة' }
    ] },
  { date: '2026-12-12', title: 'محاولتين في المراجعة النهائية',
    items: [
      { text: 'كل سؤال في اختبارات المراجعة النهائية له محاولتين، والإجابة الصح في المحاولة التانية تاخد الدرجة كاملة' },
      { text: 'باقي الاختبارات زي ما هي: محاولة واحدة' }
    ] },
  { date: '2026-12-12', title: 'إصلاح أسئلة الأرقام في الاختبارات',
    items: [
      { text: 'سؤال كتابة الرقم في الاختبار صار له محاولة واحدة زي باقي الأسئلة (كان بياخد محاولتين)' },
      { text: 'لما الإجابة تبقى غلط، المربع بيعرض رقم الطالب مشطوب وتحته الإجابة الصح، عشان يبان إيه اللي اتحسب غلط' }
    ] },
  { date: '2026-12-12', title: 'مراجعة علوم تانية إعدادي – الوحدة الأولى',
    items: [
      { text: 'تلميح في كل سؤال (٢٠٥ سؤالًا في كل مسار)' },
      { text: 'سؤال جديد من الكتاب: متوسط طاقة حركة الجزيئات في الكوبين' },
      { text: 'صورة لكل جملة في جولة السرعة في معمل الحرارة', links: [{ label: 'معمل الحرارة', href: 'heatlab.html', ch: 'p2u1' }] }
    ] },
  { date: '2026-12-12', title: 'علوم أولى إعدادي: الوحدة الثالثة «الكائنات الحية تركيبها وعملياتها» (عربي)',
    items: [
      { text: '١١٢ سؤالًا من الكتاب بالترتيب، وكل سؤال له تلميح' },
      { text: 'لعبة «معمل الحياة»: الخلايا والبناء الضوئي والتنفس والميكروبات النافعة والضارة', links: [{ label: 'معمل الحياة', href: 'celllab.html', ch: 'p1u3' }] }
    ] },
  { date: '2026-12-12', title: 'المراجعة النهائية + أسئلة جديدة للدراسات السادس',
    items: [
      { text: 'إخفاء امتحانات شهر نوفمبر في كل الصفوف' },
      { text: 'المراجعة النهائية: اختبارات قصيرة (١٠ درجات) لكل وحدة وللمنهج كله في كل الصفوف والمواد' },
      { text: 'دراسات الصف السادس: ٩ أسئلة جديدة من مقارنة ملخص أ. سارة بيصار (ذي المجاز، أبو لؤلؤة، فتح الفتوح، ابن ملجم، البحرية، السند، الطوب الحراري…)' }
    ] },
  { date: '2026-12-12', title: 'علوم أولى إعدادي: الوحدة الثانية «مجالات القوى» (عربي)',
    items: [
      { text: '١٣١ سؤالًا من الكتاب بالترتيب، وكل سؤال له تلميح' },
      { text: 'لعبة «معمل المجالات»: المغناطيسات والشحن بالدلك والمجال الكهربي والوزن على الأرض والقمر', links: [{ label: 'معمل المجالات', href: 'fieldlab.html', ch: 'p1u2' }] }
    ] },
  { date: '2026-12-11', title: 'مراجعة علوم أولى إعدادي – الوحدة الأولى «المادة»',
    items: [
      { text: 'تلميح في كل سؤال من أسئلة الوحدة (٢٠٠ سؤال في كل مسار)' },
      { text: '١٥ سؤالًا جديدًا من أسئلة تقييم الكتاب' },
      { text: 'معمل الذرة: علامات شحنة الأيونات تظهر بعد الإجابة، وتصحيح عرض «(2n², n = 1)» على الموبايل', links: [{ label: 'معمل الذرة', href: 'atomlab.html', ch: 'p1u1' }] }
    ] },
  { date: '2026-12-11', title: 'جولة السرعة + صور درب الإخاء',
    items: [
      { text: 'جولة السرعة: صورة السؤال تفضل ظاهرة وقت الإجابة بدل تكرار صورة المرحلة' },
      { text: 'قطوفها دانية: صورة جديدة فيها عناقيد عنب قريبة من الأرض' },
      { text: '٤ صور كانت بتكشف الإجابة اتغيرت', links: [{ label: 'درب الإخاء', href: 'islamic-fellowship.html', ch: 'ig6u2' }] }
    ] },
  { date: '2026-12-11', title: 'اللعب بدون إنترنت',
    items: [
      { text: 'لو النت فصل أثناء اللعب، الطالب بيكمّل لعب الوحدة اللي فاتحها كلها: اللعبة وصورها والتحدي والخريطة، والملفات بتتحفظ مرة واحدة على الجهاز مع كل نسخة جديدة' }
    ] },
  { date: '2026-12-11', title: 'تصحيح أسئلة وصور التربية الإسلامية للصف الخامس',
    items: [
      { text: 'تصحيح صياغة ٩ أسئلة (المدثر، الإظهار الحلقي، خيبر، مخارج الحروف، حروف المد، الاختيار المتعدد، الصوم)' },
      { text: '٤ صور جديدة في درب التواضع: السحور، الضحك على صديق يقع، تخطي الطابور، رفض الجلوس مع زميل فقير' },
      { text: 'صورتان جديدتان في درب النور (الفجر، جبل وغار) وصورة المصحف لسؤال سلسبيلا', links: [{ label: 'درب التواضع', href: 'islamic-humility.html', ch: 'ig5u3' }] }
    ] },
  { date: '2026-12-11', title: 'صفحات جوجل للتربية الإسلامية وعلوم سادسة',
    items: [
      { text: 'صفحات دروس التربية الإسلامية للصفوف الرابع والخامس والسادس (٩ وحدات)' },
      { text: 'صفحات فصلي السلسلة الغذائية والسلاسل الغذائية في مصر لعلوم سادسة' }
    ] },
  { date: '2026-12-11', title: 'تصحيح صور درب الرحمة (تربية دينية سادسة)',
    items: [
      { text: 'صور التسخين كانت بتكشف الإجابة: اتغيرت' },
      { text: 'صور لا علاقة لها بالسؤال اتغيرت، وحذف صورة المصلين', links: [{ label: 'درب الرحمة', href: 'islamic-mercy.html', ch: 'ig6u1' }] }
    ] },
  { date: '2026-12-11', title: 'صور جديدة للعبة كنوز مصر',
    items: [
      { text: '٣١ صورة بدل البطاقات المكتوبة في أسئلة اللعبة', links: [{ label: 'رحلة كنوز مصر', href: 'studies-treasures.html', ch: 'sg5u3' }] }
    ] },
  { date: '2026-12-11', title: 'تصحيح لعبة كنوز مصر (دراسات خامسة)',
    items: [
      { text: 'حذف الوجه من صورة الشمس وصورة القطار' },
      { text: 'سؤال البطاقات صار: البطاقة دي عن أي معدن؟', links: [{ label: 'رحلة كنوز مصر', href: 'studies-treasures.html', ch: 'sg5u3' }] }
    ] },
  { date: '2026-12-11', title: 'التربية الإسلامية للصف السادس: الوحدة الثالثة «التقوى والعمل الصالح»',
    items: [
      { text: 'أسئلة الوحدة الثالثة بدروسها الستة: الحساب والجزاء، سورة القلم، آداب الحج، غزوة تبوك، الإمام مالك، التقوى' },
      { text: 'لعبة جديدة «درب التقوى» بصور مرسومة لكل سؤال' }
    ] },
  { date: '2026-12-11', title: 'التربية الإسلامية للصف السادس: الوحدة الثانية «الأخوة في الدين»',
    items: [
      { text: 'أسئلة الوحدة الثانية بدروسها السبعة: البعث والنشور، سورة الحاقة، أحكام الميم الساكنة، أركان الحج، حصار الطائف، الإمام أبو حنيفة، الاجتهاد في العلم' },
      { text: 'لعبة جديدة «درب الإخاء» بصور مرسومة لكل سؤال' }
    ] },
  { date: '2026-12-11', title: 'التربية الإسلامية للصف السادس: الوحدة الأولى «الرحمة والرفق»',
    items: [
      { text: '١٨٣ سؤالًا من كتاب الوزارة (ص ٦–٣٨): اليوم الآخر، سورة المعارج، الاستعاذة والبسملة، الحج، غزوة حنين، أبو هريرة، الرفق بالحيوان' },
      { text: 'لعبة «درب الرحمة» بصور لكل سؤال، وجولة سرعة «رفق أم قسوة؟»' },
      { text: 'علامة نهاية الآية ۝ كانت تظهر مربعًا؛ استُبدل بها رقم الآية' }
    ] },
  { date: '2026-12-11', title: 'الوحدة الثالثة «الدين والتواضع» للصف الخامس (تربية إسلامية)',
    items: [
      { text: '٣٩ فكرة و٢١٤ سؤالًا من كتاب الوزارة (ص ٦٨–٩٥): نزول القرآن، سورة المدثر، شروط الصوم وآدابه، غزوة خيبر، سعد بن أبي وقاص، التواضع' },
      { text: 'لعبة «درب التواضع»: تسخين على آداب الصيام بالصور، ومهمات لكل درس، وجولة سرعة «تواضع أم تكبّر؟»' }
    ] },
  { date: '2026-12-11', title: 'الوحدة الثانية «طريق الإيمان» للصف الخامس (تربية إسلامية)',
    items: [
      { text: '٤٥ فكرة و٢٨٤ سؤالًا من كتاب الوزارة (ص ٣٨–٦٧): القرآن آخر الكتب، سورة القيامة، مخارج الحروف، الصوم، رسائل النبي إلى الملوك، زيد بن ثابت، طلب العلم' },
      { text: 'لعبة «درب النور» بصور لكل سؤال، وجولة سرعة «من سلوك طالب العلم؟»' },
      { text: 'تصحيح لفظ «إن العلماء هم ورثة الأنبياء» في بنك امتحان نوفمبر' }
    ] },
  { date: '2026-12-11', title: 'التربية الدينية للصف الخامس: الوحدة الأولى «الإيمان والسلام»',
    items: [
      { text: '٧ دروس: الكتب السماوية، سورة الإنسان، أحكام النون الساكنة والتنوين، رمضان، صلح الحديبية، أبو ذر الغفاري، حق الجار' },
      { text: 'لعبة «درب الإيمان» بصورة لكل سؤال', links: [{ label: 'الوحدة الأولى', href: 'map.html', ch: 'ig5u1' }] }
    ] },
  { date: '2026-12-11', title: 'صور جولة السرعة أكبر',
    items: [
      { text: 'صورة جولة السرعة صارت كبيرة وتملأ المساحة، والجملة والأزرار ظاهرة' },
      { text: 'صور بدون عيون زائدة: رفوف البقالة بلا وجوه، وثلاثة خيول وثلاثة جمال بدل الزحام' }
    ] },
  { date: '2026-12-10', title: 'علامة «✅ خلّصتها» على الوحدات المنتهية',
    items: [
      { text: 'الوحدة التي أنهى الطالب أسئلتها ولعبتها تظهر بعلامة خضراء «✅ خلّصتها» بدل «كمّل»، وريشو يهنئه ويدله على الوحدة التالية' },
      { text: 'التربية الإسلامية واللغة العربية: «الوحدة» بدل «الفصل» كما في الكتاب' }
    ] },
  { date: '2026-12-10', title: 'تصحيحات التربية الإسلامية',
    items: [
      { text: 'الصف الخامس: حديث «للصائم فرحتان» بلفظ كتاب الوزارة، و١٤ سؤالًا جديدًا من أنشطة الكتاب' },
      { text: 'الصف الرابع: استبدال صورة الادخار (كانت حصالة على شكل خنزير) بكيس نقود وصندوق' }
    ] },
  { date: '2026-12-10', title: 'ترتيب «آخر نشاط» في لوحة الطلاب',
    items: [
      { text: 'تاريخ من جهاز ساعته خاطئة لم يعد يضع الطالب أول القائمة' }
    ] },
  { date: '2026-12-10', title: 'التربية الإسلامية للصف الرابع: الوحدة الثالثة «الدين وقبول الآخر»',
    items: [
      { text: '٧ دروس، ٢٢٠ سؤالًا بتلميحات: النبوة والرسالة، سورة عبس، مراجعة التجويد، أنواع الزكاة، وثيقة المدينة، عثمان بن عفان، السخاء' },
      { text: 'لعبة «درب السلام»: آيات عبس بالصور، ٧ مهمات، وجولة سرعة «سخاء أم بخل؟»', links: [{ label: 'درب السلام', href: 'islamic-peace.html', ch: 'ig4u3' }] }
    ] },
  { date: '2026-12-10', title: 'التربية الإسلامية للصف الرابع: الوحدة الثانية «الأخوة في الدين»',
    items: [
      { text: '٧ دروس، ٢٣٩ سؤالًا بتلميحات: وظيفة الرسل، سورة التكوير، الإظهار الحلقي، شروط الزكاة، المؤاخاة، عبد الرحمن بن عوف، الاعتماد على النفس' },
      { text: 'لعبة «درب الأخوة»: آيات التكوير بالصور، ٧ مهمات، وجولة سرعة عن الاعتماد على النفس', links: [{ label: 'درب الأخوة', href: 'islamic-brotherhood.html', ch: 'ig4u2' }] }
    ] },
  { date: '2026-12-10', title: 'Two scores side by side',
    items: [
      { text: 'Chapters page and Stars page show ⭐ My points, 🏁 Week race and how today\'s points split (race up to 500 + the rest to My points)' }
    ] },
  { date: '2026-12-10', title: 'التربية الإسلامية للصف الرابع: الوحدة الأولى «الدين والكرم»',
    items: [
      { text: '٧ دروس، ٢٤٣ سؤالًا بتلميحات، من الإيمان بالرسل إلى إكرام الضيف' },
      { text: 'لعبة «درب الكرم»: اللام الشمسية والقمرية، ٧ مهمات، وجولة سرعة عن إكرام الضيف', links: [{ label: 'درب الكرم', href: 'islamic-generosity.html', ch: 'ig4u1' }] }
    ] },
  { date: '2026-12-09', title: 'Certificates kept: «My certificates», parent page and owner student list',
    items: [
      { text: 'Every certificate is saved with the child (synced); older ones are found from the activity log or 3 quest stars' },
      { text: 'Chapters page: «🎓 شهاداتي» button lists the certificates to view, share or download again' },
      { text: 'Parent page: «🎓 الشهادات» section with view and download' },
      { text: 'Admin: «👨‍🎓 الطلاب» table of every child (level, points, last activity, certificates, mistakes) with a link to the full report' }
    ] },
  { date: '2026-12-08', title: 'بطولة الأصحاب',
    items: [
      { text: 'تحدي جديد لعدة أصحاب: العب ٦٠ ثانية وابعت اللينك، وكل صاحب يلعب نفس الأسئلة في الوقت اللي يناسبه ويسابق ظلّك' },
      { text: 'ترتيب البطولة يعرض أفضل ٥، واللينك مفتوح ٧ أيام', links: [{ label: 'بطولة الأصحاب', href: 'duel.html#new' }] }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: easier chapter 3',
    items: [
      { text: 'Chapter 3 has fewer hard questions; more medium questions come first' }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: microscope names as in the book',
    items: [
      { text: 'Chapter 9 uses the book names: reflector (العاكس) and stage (المنضدة)' }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: ch5 fruit question matches the book',
    items: [
      { text: 'The swelling at the base of the flower becomes the fruit (as in the book)' }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: hints in chapters 7, 8 and 9',
    items: [
      { text: 'Every Grade 5 Science question now has a hint (Arabic and English)' }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: hints in chapters 5 and 6',
    items: [
      { text: 'Every question in ch5 and ch6 now has a hint (Arabic and English)' }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: hints in chapters 3 and 4',
    items: [
      { text: 'Every question in ch3 and ch4 now has a hint (Arabic and English)' }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: hints in chapters 1 and 2',
    items: [
      { text: 'Every question in ch1 and ch2 now has a hint (Arabic and English)' }
    ] },
  { date: '2026-12-08', title: 'Grade 5 Science: fixes and new pictures',
    items: [
      { text: 'Fixed 7 mistakes in questions and pictures (ch3, ch4, ch6, ch7, ch9)' },
      { text: '21 questions in ch1, ch2, ch7, ch8, ch9 now show a picture' }
    ] },
  { date: '2026-12-08', title: 'العمامة البيضاء',
    items: [
      { text: 'عمامة الشيخ في صورتي «ما معنى الإيمان بالله؟» والندوة أصبحت بيضاء بالكامل' }
    ] },
  { date: '2026-12-08', title: 'العمامة الأزهرية',
    items: [
      { text: 'الشيخ في صورتي «ما معنى الإيمان بالله؟» (التربية الإسلامية للصف الثالث) والندوة (اللغة العربية للصف السادس) يلبس الآن العمامة الأزهرية' }
    ] },
  { date: '2026-12-08', title: 'رجوع عناوين صفحات الدروس للصيغة الكاملة',
    items: [
      { text: 'العنوان يبدأ بالسؤال ثم «أسئلة درس … الصف … الابتدائي» كاملة' }
    ] },
  { date: '2026-12-08', title: 'لوحة المتابعة تظهر كاملة',
    items: [
      { text: 'جدول المواد يتسع في الشاشة بدون أن يُقص العمود الأخير' },
      { text: 'على الموبايل: عمود الصف ثابت وتنبيه «اسحب لليسار»' }
    ] },
  { date: '2026-12-07', title: 'عناوين صفحات الدروس من بحث جوجل',
    items: [
      { text: 'أسئلة يبحث عنها الطلاب في ٦ صفحات دروس (الأماكن الخدمية، الظل، البطالمة والرومان، تجميع الضوء، الشمس والاتجاهات، العضلات)' },
      { text: 'عناوين أقصر ووصف يدعو لفتح الصفحة' }
    ] },
  { date: '2026-12-07', title: 'التربية الإسلامية للصف الثالث: الوحدة الثالثة «الإيمان والصداقة»',
    items: [
      { text: '١٧٢ سؤالًا على الدروس الستة بترتيب الكتاب، مع تلميح لكل سؤال' },
      { text: 'لعبة «درب الصداقة»: آيات سورة الطارق، وست مهمات، وجولة سرعة: هل هذا السلوك يعكس الإيمان بالله؟ وصورة لكل سؤال', links: [{ label: 'درب الصداقة', href: 'islamic-friends.html', ch: 'ig3u3' }] }
    ] },
  { date: '2026-12-07', title: 'أسئلة سريعة في صفحات الدروس',
    items: [
      { text: '٣ أسئلة تفاعلية في كل صفحة درس وصفحة مادة، ثم «كمّل مع ريشو»' },
      { text: 'زر «الدرس اللي بعده» في آخر صفحة الدرس' },
      { text: 'قياس: mini_quiz_answer و mini_quiz_done و play_click' }
    ] },
  { date: '2026-12-07', title: 'التربية الإسلامية للصف الثالث: الوحدة الثانية «الإيمان والمحبة»',
    items: [
      { text: '١٧٥ سؤالًا على الدروس الستة بترتيب الكتاب، مع تلميح لكل سؤال' },
      { text: 'لعبة «درب المحبة»: آيات سورة الأعلى، وست مهمات، وجولة سرعة: ركن إسلام أم ركن إيمان؟ وصورة لكل سؤال', links: [{ label: 'درب المحبة', href: 'islamic-love.html', ch: 'ig3u2' }] }
    ] },
  { date: '2026-12-07', title: 'الحجاب في كل الصور يغطي الشعر كله',
    items: [
      { text: 'راجعنا صور الموقع كلها، وعدّلنا ١٥ صورة في اللغة العربية والإنجليزية كان الشعر ظاهرًا فيها من تحت الحجاب' }
    ] },
  { date: '2026-12-07', title: 'صورتان بالحجاب الكامل في وحدة «الثقة بالله»',
    items: [
      { text: 'أُعيدت صورة البنت التي تدعو وصورة البنت في ليلة العاصفة بحجاب يغطي الشعر كله' }
    ] },
  { date: '2026-12-07', title: 'التربية الدينية الإسلامية للصف الثالث: الوحدة الأولى «الثقة بالله»',
    items: [
      { text: 'مادة التربية الدينية الإسلامية تظهر الآن للصف الثالث، والوحدة الأولى كاملة: ٢٠٠ سؤال من دروسها الستة بترتيب الكتاب، مع تلميح لكل سؤال' },
      { text: 'لعبة «درب الثقة»: إكمال آيات سورة الغاشية، وست مهمات، وجولة سرعة عن آداب صلاة الجمعة، وصورة لكل سؤال', links: [{ label: 'درب الثقة', href: 'islamic-trust.html', ch: 'ig3u1' }] }
    ] },
  { date: '2026-12-07', title: 'رأي الطالب مرة كل أسبوع',
    items: [
      { text: 'ريشو لا يسأل الطالب عن رأيه مرة أخرى قبل مرور أسبوع' }
    ] },
  { date: '2026-12-07', title: 'التقييمات: الصف بجانب كل طالب',
    items: [
      { text: 'صفحة التقييمات تعرض صف الطالب والمادة بجانب الوحدة' }
    ] },
  { date: '2026-12-07', title: 'Clearer lesson names in statistics',
    items: [
      { text: 'Google Analytics now names the lesson played (subject, grade, lesson number and name) instead of just «Lesson Quest»' }
    ] },
  { date: '2026-12-06', title: 'هدف الفريق 50000 نقطة',
    items: [
      { text: 'هدف الفريق الأسبوعي صار 50000 نقطة بدل 5000 (قبعة ريشو وصندوق الحوض)', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-12-06', title: 'قواعد اللعب منشورة',
    items: [
      { text: 'زر «📜 قواعد اللعب» في صفحة نجوم متفوّق يشرح النقاط والسباق ولوحة الشرف' },
      { text: 'سطر «قواعد النقاط والسباق» في القائمة ☰', links: [{ label: 'قواعد اللعب', href: 'champions.html#rules' }] }
    ] },
  { date: '2026-12-06', title: 'لوحة الشرف للطلاب النشطين',
    items: [
      { text: 'الطالب اللي ما لعبش ٣ أيام يختفي اسمه من القائمة ومن «في القمة»، ونقاطه محفوظة ويرجع أول ما يلعب', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-12-06', title: 'سباق أسبوعي أعدل في نجوم متفوّق',
    items: [
      { text: 'يُحسب في سباق الأسبوع ٥٠٠ نقطة في اليوم كحد أقصى، والباقي يزيد المستوى ولوحة الشرف' },
      { text: 'تكرار نفس النشاط في نفس اليوم: المرة الثانية نصف النقاط، ثم الخُمس', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-12-06', title: 'إصلاح شريط أولياء الأمور',
    items: [
      { text: 'الأزرار تنزل تحت العنوان بدل ما تضغط النص في عمود ضيق', links: [{ label: 'الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-12-06', title: 'البريد على صفحة تواصل معنا',
    items: [
      { text: 'بطاقة «راسلونا بالبريد» بعنوان info@motafawek.com في صفحة تواصل معنا', links: [{ label: 'تواصل معنا', href: 'contact.html' }] }
    ] },
  { date: '2026-12-06', title: 'وطننا العربي والتنمية الاقتصادية',
    items: [
      { text: 'الصف السادس · الدراسات: الوحدة الثالثة كاملة بأسئلتها ولعبة «كنوز الوطن العربي»', links: [{ label: 'ادخل الوحدة', href: 'studies-economy.html', ch: 'sg6u3' }] }
    ] },
  { date: '2026-12-06', title: 'الدولة الإسلامية من النشأة إلى العالمية',
    items: [
      { text: 'الصف السادس · الدراسات: الوحدة الثانية كاملة بأسئلتها ولعبة «رحلة الدولة الإسلامية»', links: [{ label: 'ادخل الوحدة', href: 'studies-islamic.html', ch: 'sg6u2' }] }
    ] },
  { date: '2026-12-06', title: 'اللغة العربية للصف الرابع: الوحدة الثالثة «رسالة من أطفال مصر»',
    items: [
      { text: 'الوحدة الثالثة: ٣١ فكرة و٢١٤ صيغة بترتيب الكتاب، وتلميح لكل سؤال' },
      { text: 'لعبة «أصدقاء الطبيعة»: حروف تنطق ولا تكتب، وخمس مهمات، وجولة سرعة: الألف أم الواو' },
      { text: '٣٤ صورة مولدة وروجعت كل صورة مع سؤالها', links: [{ label: 'أسئلة الوحدة', href: 'quiz.html#quest', ch: 'ag4u3' }] }
    ] },
  { date: '2026-12-05', title: 'اللغة العربية للصف الرابع: الوحدة الثانية «أخلاقي.. حياتي»',
    items: [
      { text: 'الوحدة الثانية: ٣٨ فكرة و٢٤٨ صيغة بترتيب الكتاب، وتلميح لكل سؤال' },
      { text: 'لعبة «الغالي المجاني»: الضمائر بالصور، وخمس مهمات، وجولة سرعة: مبتدأ أم خبر' },
      { text: '٤١ صورة مولدة وروجعت كل صورة مع سؤالها', links: [{ label: 'أسئلة الوحدة', href: 'quiz.html#quest', ch: 'ag4u2' }] }
    ] },
  { date: '2026-12-05', title: 'اللغة العربية للصف الرابع: الوحدة الأولى «أنا وحلمي»',
    items: [
      { text: 'الوحدة الأولى من كتاب اللغة العربية للصف الرابع (كتاب واحد للمسارين): ٣٩ فكرة و٢٧٣ صيغة بترتيب الكتاب، وتلميح لكل سؤال' },
      { text: 'لعبة «صندوق الأحلام»: كتابة اللام والباء والكاف مع (ال)، وخمس مهمات، وجولة سرعة: اسم أم فعل أم حرف' },
      { text: '٤٣ صورة مولدة وروجعت كل صورة مع سؤالها', links: [{ label: 'أسئلة الوحدة', href: 'quiz.html#quest', ch: 'ag4u1' }] }
    ] },
  { date: '2026-12-05', title: 'صفحة متفوّق على فيسبوك',
    items: [
      { text: 'زر فيسبوك في الصفحة الرئيسية وفي القائمة وأسفل الصفحات وصفحة التواصل وصفحات الدروس' }
    ] },
  { date: '2026-12-05', title: 'التسجيل بالاسم إجباري بعد أول جولة',
    items: [
      { text: 'الضيف يلعب جولة أسئلة واحدة، وفي آخرها لازم يكتب اسمه قبل ما تظهر باقي الأزرار' },
      { text: 'أي لعبة أو مغامرة أو «اتحدى صاحبك» أو نجوم متفوّق تطلب من الضيف تسجيل اسمه الأول' }
    ] },
  { date: '2026-12-05', title: 'اللغة العربية للصف السادس: الوحدات الثلاث للترم الأول',
    items: [
      { text: '821 سؤالًا من كتاب الوزارة مع تلميح لكل سؤال' },
      { text: 'ثلاث ألعاب جديدة وكل سؤال فيها له صورة', links: [{ label: 'كنز الوقت', href: 'arabic-growth.html', ch: 'ag6u1' }, { label: 'قوة الكلمة', href: 'arabic-words.html', ch: 'ag6u2' }, { label: 'مختبر المستقبل', href: 'arabic-future.html', ch: 'ag6u3' }] }
    ] },
  { date: '2026-12-04', title: 'اللغة العربية للصف الخامس: الوحدة الثالثة «جمال الاختلاف»',
    items: [
      { text: '185 سؤالًا من كتاب الوزارة في 6 دروس، مع تلميح لكل سؤال' },
      { text: 'لعبة «حديقة الاختلاف»: الهمزة على الألف، 5 مهمات، وجولة سرعة ظرف الزمان والمكان' },
      { text: '30 صورة جديدة، كل سؤال في اللعبة له صورة', links: [{ label: 'حديقة الاختلاف', href: 'arabic-variety.html', ch: 'ag5u3' }] }
    ] },
  { date: '2026-12-04', title: 'اللغة العربية للصف الخامس: الوحدة الثانية «فن التواصل»',
    items: [
      { text: '197 سؤالًا من كتاب الوزارة في 6 دروس، مع تلميح لكل سؤال' },
      { text: 'لعبة «جسور التواصل»: الهمزة المتطرفة، 5 مهمات، وجولة سرعة علامة نصب المفعول به (الكسرة أو الياء)' },
      { text: '32 صورة جديدة، كل سؤال في اللعبة له صورة', links: [{ label: 'جسور التواصل', href: 'arabic-bridges.html', ch: 'ag5u2' }] }
    ] },
  { date: '2026-12-04', title: 'صورة ريشو في آراء الأبطال',
    items: [
      { text: 'كل رأي في الصفحة الرئيسية بجانبه صورة ريشو بدل الوجه', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-12-04', title: 'اللغة العربية للصف الخامس: الوحدة الأولى «نيلنا أمانة»',
    items: [
      { text: '208 سؤالًا من كتاب الوزارة في 6 دروس، مع تلميح لكل سؤال' },
      { text: 'لعبة «حراس النيل»: همزة القطع وألف الوصل، 5 مهمات، وجولة سرعة الفاعل والمفعول به' },
      { text: '32 صورة جديدة، كل سؤال في اللعبة له صورة', links: [{ label: 'حراس النيل', href: 'arabic-nile.html', ch: 'ag5u1' }] }
    ] },
  { date: '2026-12-04', title: 'آراء الأبطال: 10 آراء تتقلب',
    items: [
      { text: 'الصفحة الرئيسية تعرض لحد 10 آراء مختلفة، تتغير كل زيارة' },
      { text: 'تتقلب لوحدها كل 5 ثواني، والطالب يقدر يسحبها بالعرض', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-12-04', title: 'ثبّت متفوّق على موبايلك',
    items: [
      { text: 'زرار يحط متفوّق على شاشة الموبايل زي التطبيق' },
      { text: 'على الآيفون: شرح خطوة بخطوة بالصور', links: [{ label: 'صفحة الفصول', href: 'chapters.html' }] }
    ] },
  { date: '2026-12-04', title: 'البداية من غير تسجيل',
    items: [
      { text: 'أول زيارة: اختيار الصف أعلى الصفحة، ثم اللعب فورًا بدون كتابة الاسم' },
      { text: 'الاسم يُطلب في آخر أول جولة لحفظ النقاط', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-12-04', title: 'زرار العب في صفحات المواد والوحدات',
    items: [
      { text: 'صفحة كل مادة فيها زرار «🎮 العب» جنب كل درس، يفتح الأسئلة فورًا بدون تسجيل' },
      { text: 'صفحة اختبار كل وحدة تفتح أسئلة الوحدة فورًا', links: [{ label: 'صفحة علوم الخامس', href: 'lessons/science-g5.html', ch: 'ch1' }] }
    ] },
  { date: '2026-12-04', title: 'English Grade 6: owner\'s review and new pictures',
    items: [
      { text: 'Corrections in units 1, 4, 5 and 6; American spelling; hints that give the rule only' },
      { text: '40 pictures remade without faces on objects (food, temple, tilapia, brochure, foot …)' },
      { text: 'English lessons now have search pages (lessons/english-…); the adventures page points to the unit games' }
    ] },
  { date: '2026-12-04', title: 'لعب أسئلة الدرس بدون تسجيل',
    items: [
      { text: 'زرار «العب أسئلة الدرس ده دلوقتي» في كل صفحة درس يفتح الأسئلة فورًا بدون تسجيل' },
      { text: 'في آخر الجولة يكتب الطالب اسمه ليحفظ نقاطه', links: [{ label: 'جرّب درس', href: 'lessons/science-g5-ch7-l3.html', ch: 'ch7' }] }
    ] },
  { date: '2026-12-04', title: 'English Grade 6: owner\'s corrections',
    items: [
      { text: 'Unit 6: Mr. Youssef helped fix the sink is now True; Unit 5: yesterday morning; Unit 4: Natural resources help, new meaning of protect' },
      { text: 'Unit 1: weave the wool on looms; Unit 3: the soft petals question no longer gives its answer' },
      { text: 'About 45 hints rewritten in all six units: they give the rule, never the answer word' }
    ] },
  { date: '2026-12-04', title: 'English Grade 6: Units 5 and 6',
    items: [
      { text: 'Unit 5 «Made in Egypt»: 157 questions in 5 lessons and the game «Made in Egypt Explorer»' },
      { text: 'Unit 6 «The Water Savers»: 101 questions in 4 lessons and the game «Water Savers»', links: [{ label: 'Unit 5 game', href: 'english-madeinegypt.html', ch: 'eg6u5' }, { label: 'Unit 6 game', href: 'english-watersavers.html', ch: 'eg6u6' }] }
    ] },
  { date: '2026-12-04', title: 'English Grade 6: Units 3 and 4',
    items: [
      { text: 'Unit 3 «Community Builders» with Review 1: 33 ideas, 160 questions, game Community Builders', links: [{ label: 'Unit 3', href: 'english-builders.html', ch: 'eg6u3' }] },
      { text: 'Unit 4 «Resources Around Us»: 25 ideas, 130 questions, game Resource Hunters', links: [{ label: 'Unit 4', href: 'english-resources.html', ch: 'eg6u4' }] },
      { text: 'About 75 new generated pictures, each checked against its question' }
    ] },
  { date: '2026-12-03', title: 'English Grade 6: Units 1 and 2',
    items: [
      { text: 'Unit 1 «Amazing Places in Egypt»: 27 ideas, 152 questions, game Egypt Wonders Trail', links: [{ label: 'Unit 1', href: 'english-wonders.html', ch: 'eg6u1' }] },
      { text: 'Unit 2 «Our Nature»: 25 ideas, 135 questions, game Nature Ranger', links: [{ label: 'Unit 2', href: 'english-nature.html', ch: 'eg6u2' }] },
      { text: '81 generated pictures, a hint on every question; units 3-6 listed as coming soon' }
    ] },
  { date: '2026-12-02', title: 'رابط قناة تليجرام في صفحات الدروس',
    items: [
      { text: 'مربع «اشترك في قناة متفوّق على تليجرام» لولي الأمر بعد السؤال الثالث وفي آخر كل صفحة درس، مع قياس الضغطات في GA4 (telegram_click)' }
    ] },
  { date: '2026-12-01', title: 'Challenge a friend v4: every case',
    items: [
      { text: 'Choose in three taps: my unit, everything so far, or pick units (lessons optional)' },
      { text: 'Play against Reesho when no friend is there' },
      { text: 'A friend with an account taps his name, no typing' },
      { text: 'Online/offline dot; start only when the friend is online; a friend who leaves is shown at once' },
      { text: 'A third phone or a late link sees the room is full or the final score; «⚔️ اتحدى صاحبك» on the units page' }
    ] },
  { date: '2026-12-01', title: 'Challenge a friend v3',
    items: [
      { text: 'Same start time on both phones; a closed or new tab keeps its place' },
      { text: 'Wrong answer −5; number questions; generated practice items so small units do not repeat' },
      { text: 'No questions that need a missing picture or table' },
      { text: 'XP only when both finish (5 duels a day); a friend who leaves is shown as «left»' },
      { text: 'Unit 2: «best subset» says «the smallest set it belongs to»' }
    ] },
  { date: '2026-12-01', title: 'Challenge a friend v2',
    items: [
      { text: 'Fixed: each phone now sees the friend\'s real points (both used to see «you won» against 0)' },
      { text: 'The inviter chooses the subject, one or more units, and the lessons' },
      { text: 'New name: «اتحدى صاحبك»' }
    ] },
  { date: '2026-12-01', title: 'Challenge a friend + share the site',
    items: [
      { text: 'New: «⚔️ تحدّي صاحبك» on every unit map: a 60-second live duel, same questions, both scores on screen, the higher score wins, rematch' },
      { text: 'New: «📤 شارك» button on the home page and «شارك متفوّق مع صحابك» on the units page', links: [{ label: 'Challenge', href: 'duel.html' }] }
    ] },
  { date: '2026-12-01', title: 'Math G6: tester\'s final notes',
    items: [
      { text: 'Explanation: when the idea\'s example uses other numbers, the rule and THIS question\'s own sum are shown' },
      { text: 'Exam intro: a question worth more than 1 mark gets a second try for 1 mark' },
      { text: 'The «1 / 12» counter is hidden until the first question' },
      { text: 'Unit 2 E3: Mohamed ate his 5 packs and 3 of Hoda\'s' },
      { text: 'Unit 6: new time-capsule picture (no treasure chest)' }
    ] },
  { date: '2026-12-01', title: 'Time Capsule game: «Asking one friend»',
    items: [
      { text: 'The game\'s «Do you like the color red?» now says it is asked to ONE friend, like the questions bank' }
    ] },
  { date: '2026-12-01', title: 'Math G6 unit 5: second review',
    items: [
      { text: 'Z2: the joke options replaced by park options' },
      { text: 'Z15: «which of these rules», the explanation names y = x × x too' }
    ] },
  { date: '2026-12-01', title: 'Shorter explanation: only this question\'s worked example',
    items: [
      { text: 'When an explanation lists several worked examples, only the one of the question shown appears; the rest stays behind «📖 الشرح كامل»' }
    ] },
  { date: '2026-12-01', title: 'Math G6 unit 7: review notes',
    items: [
      { text: 'Outlier and mean question: the «only a tiny bit» option removed (it was arguable)' }
    ] },
  { date: '2026-12-01', title: 'Math G6 unit 6: review notes',
    items: [
      { text: 'Fixed key: 12 students (not 14) have an arm span of 150 cm or more' },
      { text: 'Statistical question wording: asking ONE friend «Do you like red?»' },
      { text: 'Tree explanation names the dogwood too' }
    ] },
  { date: '2026-12-01', title: 'Math G6 unit 5: review notes',
    items: [
      { text: 'Z11: popcorn and kofta prices in the question' },
      { text: 'Z2: joke examples replaced by tickets and food-stand dependencies' },
      { text: 'Z12: trail mix question replaced by an input/output one' },
      { text: 'Swing and Scrambler questions show the rides table (the price was only in the table)' }
    ] },
  { date: '2026-12-01', title: 'Math G6 units 3-4: review notes',
    items: [
      { text: 'Unit 3: P4 asks the FIRST step by the order of operations; x × x instead of xx; L4 and L6 made unambiguous; shorter arcade story in L5' },
      { text: 'Unit 4: X4 distractors made serious' }
    ] },
  { date: '2026-12-01', title: 'Math G6 units 1-2: review notes',
    items: [
      { text: 'Shorter explanation after each answer: the sentence that fits the question, the whole explanation behind a button' },
      { text: 'Unit 1: LCM word problem replaces a plain division one; game first question uses 114 (ending in 0 no longer a correct rule)' },
      { text: 'Unit 2: natural numbers note, fish question option, money owed wording; sets circles labels' },
      { text: 'Name box: clear message for numbers; timed questions at least 18 s in English Maths/Science' }
    ] },
  { date: '2026-12-01', title: 'صور الوحدة السابعة للصف السادس',
    items: [
      { text: 'صور جديدة لأسئلة الوسط الحسابي ونقطة التوازن والمدى (عربي وإنجليزي)', links: [{ label: 'الوحدة السابعة', href: 'chapters.html', ch: 'mg6u7' }] }
    ] },
  { date: '2026-12-01', title: 'الرياضيات للصف السادس: الوحدة السابعة بالعربي',
    items: [
      { text: 'أسئلة الوحدة السابعة «مقاييس النزعة المركزية والانتشار» للمسار العربي', links: [{ label: 'الوحدة السابعة', href: 'chapters.html', ch: 'mg6u7' }] }
    ] },
  { date: '2026-12-01', title: 'الرياضيات للصف السادس: الوحدة السادسة بالعربي',
    items: [
      { text: 'أسئلة الوحدة السادسة «توزيع البيانات» للمسار العربي', links: [{ label: 'الوحدة السادسة', href: 'chapters.html', ch: 'mg6u6' }] }
    ] },
  { date: '2026-11-30', title: 'الرياضيات للصف السادس: الوحدة الخامسة بالعربي',
    items: [
      { text: 'أسئلة الوحدة الخامسة «المتغيرات التابعة والمستقلة» للمسار العربي', links: [{ label: 'الوحدة الخامسة', href: 'chapters.html', ch: 'mg6u5' }] }
    ] },
  { date: '2026-11-30', title: 'الرياضيات للصف السادس: الوحدة الرابعة بالعربي',
    items: [
      { text: 'أسئلة الوحدة الرابعة «المعادلات والمتباينات» للمسار العربي', links: [{ label: 'الوحدة الرابعة', href: 'chapters.html', ch: 'mg6u4' }] }
    ] },
  { date: '2026-11-30', title: 'رياضيات الصف السادس: الوحدة الثالثة للمسار العربي',
    items: [
      { text: 'الوحدة الثالثة «المقادير الجبرية» صارت متاحة لطلاب المسار العربي: ١٨٠ سؤالًا بالعربي بنفس صور ولعبة «خلّي الميزان متزن»', links: [{ label: 'الوحدة الثالثة', href: 'map.html', ch: 'mg6u3' }] }
    ] },
  { date: '2026-11-30', title: 'رياضيات الصف السادس لغات: الوحدة السابعة',
    items: [
      { text: 'الوحدة السابعة «مقاييس النزعة المركزية والانتشار»: ٧٧ سؤالًا في ٤ دروس بتمثيلات مرسومة وتلميحات، ولعبة «وازن الأرجوحة»', links: [{ label: 'Unit 7', href: 'map.html', ch: 'mg6u7' }] }
    ] },
  { date: '2026-11-30', title: 'رياضيات الصف السادس لغات: الوحدة السادسة',
    items: [
      { text: 'الوحدة السادسة «توزيع البيانات» (Data Distributions): ١٠٧ أسئلة في ٥ دروس بتمثيلات بيانية مرسومة وتلميحات، ولعبة «كبسولة الزمن»', links: [{ label: 'Unit 6', href: 'map.html', ch: 'mg6u6' }] }
    ] },
  { date: '2026-11-30', title: 'رياضيات الصف السادس لغات: الوحدة الخامسة',
    items: [
      { text: 'الوحدة الخامسة «المتغيرات التابعة والمستقلة» (Dependent and Independent Variables): ٨٨ سؤالًا في ٤ دروس بتلميحات وصور، ولعبة «يوم في الملاهي»', links: [{ label: 'Unit 5', href: 'map.html', ch: 'mg6u5' }] }
    ] },
  { date: '2026-11-29', title: 'رياضيات الصف السادس لغات: الوحدة الرابعة',
    items: [
      { text: 'الوحدة الرابعة «المعادلات والمتباينات» (Equations and Inequalities): ٦٨ سؤالًا في ٣ دروس بتلميحات وصور، ولعبة «دورية الإشارات»', links: [{ label: 'Unit 4', href: 'map.html', ch: 'mg6u4' }] }
    ] },
  { date: '2026-11-29', title: 'رياضيات الصف السادس لغات: الوحدة الثالثة',
    items: [
      { text: 'الوحدة الثالثة «المقادير الجبرية» (Algebraic Expressions): ١٨٠ سؤالًا في ٧ دروس بتلميحات وصور، ولعبة «خلّي الميزان متزن»', links: [{ label: 'Unit 3', href: 'map.html', ch: 'mg6u3' }] }
    ] },
  { date: '2026-11-29', title: 'علوم الصف السادس: الفصلان ٩ و١٠ للمسار العربي',
    items: [
      { text: 'أسئلة عربية للفصل ٩ «خصائص المحاليل» (١٤ فكرة، ٧٣ صيغة) من الكتاب العربي' },
      { text: 'أسئلة عربية للفصل ١٠ «تفاعل المحاليل مع الفلزات» (١٦ فكرة، ٧٥ صيغة)' },
      { text: 'لعبتا معمل ورقة عباد الشمس ومعمل الفلزات بالعربية، ورسومات الأنابيب والأطباق بحروف أ ب ج', links: [{ label: 'الفصل ٩', href: 'quiz.html#quest', ch: 'g6c9' }, { label: 'الفصل ١٠', href: 'quiz.html#quest', ch: 'g6c10' }] }
    ] },
  { date: '2026-11-27', title: 'Hints on every question of Social Studies G5 unit 1',
    items: [
      { text: 'sg5u1: a hint on all 318 questions' }
    ] },
  { date: '2026-11-27', title: 'Hints on every question of English G4 unit 1',
    items: [
      { text: 'eg4u1: a hint on all 156 questions' }
    ] },
  { date: '2026-11-27', title: 'Hints on every question of Science G4 chapter 3',
    items: [
      { text: 'g4c3: a hint on all 97 questions, Arabic and English' }
    ] },
  { date: '2026-11-27', title: 'Hints on every question of Science G4 chapter 4',
    items: [
      { text: 'g4c4: a hint on all 95 questions, Arabic and English' }
    ] },
  { date: '2026-11-27', title: 'Hints on the hardest questions (from statistics)',
    items: [
      { text: 'Hints added: eg4u1 C5 A3, g4c3 A1 F5, g4c4 I4 I5, sg5u1 A9' },
      { text: 'Clearer wording: eg4u1 C5 true/false (Goha kept his coins), eg3u4 N4 linking-word blanks now give the story context' }
    ] },
  { date: '2026-11-27', title: 'Statistics: correct subject on every event',
    items: [
      { text: 'GA events now carry the chapter\'s own subject, not the chosen tab' }
    ] },
  { date: '2026-11-27', title: 'تنبيه لصاحب الموقع وزر ولي الأمر أوضح',
    items: [
      { text: 'بعد الامتحان يظهر زر «ابعت نتيجتك لبابا أو ماما» تحت الدرجة مباشرة، وفي صفحة الوحدات كارت كبير حتى يُرسل التقرير' }
    ] },
  { date: '2026-11-27', title: 'امتحان نوفمبر: رياضيات الصف السادس لغات',
    items: [
      { text: 'امتحان نوفمبر لرياضيات الصف السادس (مسار اللغات) من نماذج المعاصر: اختر ٣ وأجب ٤ — ١٥ درجة', links: [{ label: 'Start the test', href: 'quiz.html#exam=mg6nov', ch: 'mg6e' }] }
    ] },
  { date: '2026-11-27', title: 'اختبار شهر نوفمبر: دراسات الصف السادس',
    items: [
      { text: 'امتحان نوفمبر للدراسات الاجتماعية (التاريخ الإسلامي) من مراجعة سندباد: أكمل، اختر، صواب أو خطأ، ما تشير إليه، بم تفسر، أجب — ٢٥ درجة', links: [{ label: 'ادخل الامتحان', href: 'quiz.html#exam=sg6nov', ch: 'sg6b' }] }
    ] },
  { date: '2026-11-27', title: 'Grade 6 Math November test',
    items: [
      { text: 'New test mg6nov «امتحان شهر نوفمبر» for Grade 6 Math (Arabic track): units 3 to 6 (algebraic expressions, exponents and order of operations, equations, inequalities, dependent and independent variables, data, histograms and box plots), shaped like the «سندباد» «اختبارات مراجعة منهج شهر نوفمبر»: choose 10, complete 10, answer 5 = 25 marks' },
      { text: 'Units 3-6 are not on the site yet, so the test has its own bank mg6b (136 questions in 15 ideas from the review and its model answers, each with a hint)' },
      { text: 'Progress page: a November test whose bank is a test-only bank now shows as ready', links: [{ label: 'Grade 6 Math November test', href: 'quiz.html#exam=mg6nov', ch: 'mg6u2' }] }
    ] },
  { date: '2026-11-27', title: 'Grade 6 Science November test: Languages track',
    items: [
      { text: 'g6nov for the Languages track now follows the El-Moasser November models: chapters 5 to 7 only, 3 questions of 5 marks (complete, give reasons, function; scientific term, what happens if; true or false, what is meant by) = 15 marks; the Arabic track keeps its paper (chapters 4-7)' },
      { text: 'Exam parts can be limited to one track (part.track) and a test can have its own paper for the Languages track (exam.lang)' },
      { text: '34 new phrasings in 4 ideas from the models (starch and iodine, stomata and the plastic bag, coloured water, energy in the food chain), English and Arabic, each with a hint', links: [{ label: 'Grade 6 Science November test', href: 'quiz.html#exam=g6nov', ch: 'g6c5' }] }
    ] },
  { date: '2026-11-27', title: 'Grade 6 Science November test',
    items: [
      { text: 'New test g6nov «امتحان شهر نوفمبر» for Grade 6 Science (both tracks): chapters 4 to 7 (+ the breathing chest item in about half the papers), shaped like the «سندباد» November review tests: 3 questions, each (A) 2 short items and (B) 3 longer items = 15 marks' },
      { text: '73 new guide phrasings in 9 ideas from the review (pulse and exercise, kidneys and bladder, starch test and ethanol, gas exchange day and night, stomata, transpiration, coloured water, food chains), English and Arabic, each with a hint', links: [{ label: 'Grade 6 Science November test', href: 'quiz.html#exam=g6nov', ch: 'g6c4' }] }
    ] },
  { date: '2026-11-27', title: 'Grade 4 Social Studies November test',
    items: [
      { text: 'New test sg4nov «امتحان شهر نوفمبر» for Grade 4 Social Studies (one book, both tracks): unit 2 «مدينتنا وحياتنا اليومية», shaped like the «سندباد» November review: complete 4, choose 4, true or false 4 (1 mark), explain why 2, answer 2 (2 marks) = 20 marks' },
      { text: '79 new guide phrasings in 8 ideas from the review (Red Sea and desert cities, Suez «city of steadfastness», Rod El-Farag axis, «100 Million Healthy Lives», El-Gabal El-Asfar station, Akhetaten, future cities, governorates and capitals), each with a hint', links: [{ label: 'Grade 4 Studies November test', href: 'quiz.html#exam=sg4nov', ch: 'sg4u2' }] }
    ] },
  { date: '2026-11-27', title: 'التربية الدينية: إصلاح صور امتحان نوفمبر',
    items: [
      { text: 'صور أسئلة امتحان نوفمبر للتربية الدينية (الصف الخامس) أصبحت مدمجة في ملف الرسوم، فلا تظهر مكسورة', links: [{ label: 'امتحان نوفمبر', href: 'quiz.html#exam=ig5nov', ch: 'ig5b' }] }
    ] },
  { date: '2026-11-27', title: 'التربية الدينية الإسلامية: امتحان شهر نوفمبر للصف الخامس',
    items: [
      { text: 'مادة جديدة للصف الخامس: التربية الدينية الإسلامية (امتحان نوفمبر فقط)' },
      { text: 'امتحان ٢٠ درجة: أكمل الآيات (سورة القيامة) · أكمل الأحاديث · صح أو خطأ · اختر' },
      { text: '١١٨ صيغة سؤال بتلميحات، والآيات مراجعة كلمة كلمة', links: [{ label: 'امتحان نوفمبر', href: 'quiz.html#exam=ig5nov', ch: 'ig5b' }] }
    ] },
  { date: '2026-11-27', title: 'سيو امتحانات شهر نوفمبر',
    items: [
      { text: 'صفحات «امتحان شهر نوفمبر» بالإجابات للصفوف الثالث إلى السادس الابتدائي، وصفحة لكل صف تجمع مواده، وصفحة عامة لامتحانات نوفمبر' },
      { text: 'روابط داخلية لها من الصفحة الرئيسية وفهرس الدروس وصفحات الدروس، وإضافتها إلى خريطة الموقع', links: [{ label: 'امتحانات نوفمبر', href: 'lessons/november.html' }] }
    ] },
  { date: '2026-11-26', title: 'Grade 4 Math November test',
    items: [
      { text: 'New test mg4nov «امتحان شهر نوفمبر» for Grade 4 Math (both tracks): units 4 to 7, shaped like the «سندباد» «اختبار لمراجعة منهج شهر نوفمبر»: choose 10, complete 10, answer 5 problems (2 marks each) = 30 marks', links: [{ label: 'Grade 4 Math November test', href: 'quiz.html#exam=mg4nov', ch: 'mg4u4' }] }
    ] },
  { date: '2026-11-26', title: 'Arabic Grade 3 November test like the school assessment',
    items: [
      { text: 'New November test for Grade 3 Arabic (units 1-2): listening text, reading paragraph, poem, grammar, spelling; 20 marks, a new paper each visit', links: [{ label: 'Arabic test', href: 'quiz.html#exam=ag3nov', ch: 'ag3u1' }] }
    ] },
  { date: '2026-11-26', title: 'Grade 4 Science November test',
    items: [
      { text: 'New test g4nov «امتحان شهر نوفمبر» for Grade 4 Science (both tracks): chapter 4 Light and chapter 5 Sound (+ plant parts in about half the papers), shaped like the «سندباد» November review tests: 3 questions, each (A) 2 short items and (B) 3 longer items (what happens, give reasons, answer) = 15 marks' },
      { text: '58 new guide phrasings in 12 ideas from the review tests (reflection kinds, burning paper, lens safety, shadows at noon and morning, sunny and shady ground, infrared thermometer, sound and vibration, string telephone), English and Arabic, each with a hint', links: [{ label: 'Grade 4 Science November test', href: 'quiz.html#exam=g4nov', ch: 'g4c4' }] }
    ] },
  { date: '2026-11-26', title: 'Cache stamp fixed',
    items: [
      { text: 'Every page now loads files with a unique stamp per release (date + time); the old one-letter stamp had run past «z» and left «{» characters in the links' }
    ] },
  { date: '2026-11-26', title: 'Grade 3 Math November test',
    items: [
      { text: 'New test mg3nov «امتحان شهر نوفمبر» for Grade 3 Math (Arabic track): units 4 to 8 lesson 4, shaped like the «المعاصر» November models the owner sent: Q1 choose (3 × 1.5), Q2 answer (column sum or difference 3, data or map 2.5, mental maths 2.5, division word problem with a remainder 2.5) = 15 marks', links: [{ label: 'Grade 3 Math November test', href: 'quiz.html#exam=mg3nov', ch: 'mg3u4' }] }
    ] },
  { date: '2026-11-26', title: 'English November tests: clearer explanations',
    items: [
      { text: 'Every \'correct form\' question now explains its own answer (next to, between, under, -er, -est, at/on/in)' }
    ] },
  { date: '2026-11-26', title: 'November tests board: Grade 3 added',
    items: [
      { text: 'progress.html: the November tests table now shows Grade 3 too (Grades 3, 4, 5, 6)', links: [{ label: 'Progress page', href: 'progress.html' }] }
    ] },
  { date: '2026-11-26', title: 'November tests board on the progress page',
    items: [
      { text: 'progress.html: new table «امتحانات شهر نوفمبر» for Grades 4, 5, 6: each subject, Languages and Arabic tracks, ready / partly ready / missing, totals per track; a cell opens the test', links: [{ label: 'Progress page', href: 'progress.html' }] }
    ] },
  { date: '2026-11-26', title: 'Parent follow-up page · متابعة ولي الأمر',
    items: [
      { text: 'parent.html: the parent types the child\'s recovery code (or opens the WhatsApp link) and sees activity days, monthly tests, every quest, review and game, the questions the child got wrong with the right answer, and the stars of each chapter' },
      { text: '«راجع أخطائي» (quiz.html#mistakes): the questions the child got wrong in another phrasing; two right answers close a mistake' },
      { text: 'WhatsApp button «ابعت نتيجتك لبابا أو ماما» after monthly tests, quests and mistakes practice, and on the chapters page; «تابع ابنك» on the home page', links: [{ label: 'Parent page', href: 'parent.html' }] }
    ] },
  { date: '2026-11-26', title: 'English November tests like the school paper',
    items: [
      { text: 'Grades 3, 4 and 5 English November tests now follow the directorate\'s paper: choose, correct form, complete from the box, word order, punctuate' },
      { text: 'New paper-style practice items in Grade 3 units 4-5, Grade 4 units 3-5, Grade 5 units 3-5', links: [{ label: 'Grade 3 test', href: 'quiz.html#exam=eg3nov', ch: 'eg3u4' }] }
    ] },
  { date: '2026-11-26', title: 'November test like the school models · Grade 5 Science',
    items: [
      { text: 'The November Science test now follows the directorate\'s model papers: 3 questions, 17 marks (Complete, Who am I, Give reasons, Mention · Choose, scientific terms · True/False, Explain or Calculate, What happens if)' },
      { text: '30 new ideas from the 8 November models in chapters 4, 5, 6 (and the bean cotyledons in chapter 3), English and Arabic, every phrasing with a hint', links: [{ label: 'November test', href: 'quiz.html#exam=nov', ch: 'ch5' }] }
    ] },
  { date: '2026-11-25', title: 'Grade 6 Science: Food Chains in Egypt in Arabic',
    items: [
      { text: 'Arabic track: Food Chains in Egypt unit (Nile and desert chains + enrichment corner, 58 questions with hints) from the Arabic book, same pictures and game' }
    ] },
  { date: '2026-11-25', title: 'Map icons redrawn',
    items: [
      { text: 'Map stops: drawn icons instead of emoji, a different icon for Quest and Stars, clearer stop numbers and star labels' }
    ] },
  { date: '2026-11-25', title: 'Grade 6 Science: Food Chain in Arabic',
    items: [
      { text: 'Arabic track: Food Chain unit (2 lessons, 60 questions with hints) from the Arabic book, same pictures and Food Chain Trail game' }
    ] },
  { date: '2026-11-25', title: 'Grade 6 Science: Transportation of Water in Plants in Arabic',
    items: [
      { text: 'Arabic track: Transportation of Water in Plants unit (2 lessons + Nile enrichment corner, 68 questions with hints) from the Arabic book, same pictures and Water Trek game' }
    ] },
  { date: '2026-11-25', title: 'Cleaner chapter map + Start here',
    items: [
      { text: 'Map: a «Start here / ابدأ من هنا» tag points at the first stop (then «Next / التالي»)' },
      { text: 'Metal Lab map: bottles removed, pale beach so it no longer looks like a second road' }
    ] },
  { date: '2026-11-25', title: 'Grade 6 Science: Photosynthesis in Arabic',
    items: [
      { text: 'Arabic track: Photosynthesis unit (2 lessons, 77 questions with hints) from the Arabic book, same pictures and Leaf Lab game' }
    ] },
  { date: '2026-11-25', title: 'Grade 6 Science: Reaction between Solutions and Metals',
    items: [
      { text: 'New unit (Languages): Reaction between Solutions and Metals, 2 lessons, 75 questions with drawings of test tubes and metals' },
      { text: 'New game: Metal Lab (dilute hydrochloric acid on aluminum and iron, evaporating, the white solid)', links: [{ label: 'Open the game', href: 'metallab.html', ch: 'g6c10' }] }
    ] },
  { date: '2026-11-25', title: 'Grade 5 Math November test: owner review fixes',
    items: [
      { text: 'Clearer wording: greatest ticket price, greatest number of plates, choose two common factors/multiples, empty shared part of the Venn diagram' },
      { text: 'Removed references to games and cards that are not in the test; introduced the steamship and Mazen before using them' },
      { text: 'Arabic: no English words left (m, and, only, a.m./p.m.); «جزءان من ألف»' }
    ] },
  { date: '2026-11-24', title: 'Grade 5 Math November test now includes unit 2',
    items: [
      { text: 'Math November test (units 2 to 5, unit 5 up to lesson 6) now draws questions from unit 2 as well' }
    ] },
  { date: '2026-11-24', title: 'مراجعة امتحان رياضيات نوفمبر (الصف الخامس)',
    items: [
      { text: 'تصحيح صياغة أسئلة وصور في الوحدات 3 و4 و5 (عربي وإنجليزي) بعد مراجعة كل الأسئلة' }
    ] },
  { date: '2026-11-24', title: 'الصف السادس علوم: خصائص المحاليل',
    items: [
      { text: 'وحدة جديدة: خصائص المحاليل (لغات) مع لعبة معمل ورقة عباد الشمس', links: [{ label: 'افتح الوحدة', href: 'chapter.html?c=g6c9', ch: 'g6c9' }] }
    ] },
  { date: '2026-11-23', title: 'Exam papers now rise in difficulty',
    items: [
      { text: 'Every monthly test starts with easy questions, goes to medium, and has only one hard question, at the end' },
      { text: 'Letter-tile fix questions are no longer used in tests' }
    ] },
  { date: '2026-11-23', title: 'الصف السادس علوم: السلاسل الغذائية في مصر',
    items: [
      { text: 'وحدة جديدة: السلاسل الغذائية في مصر (لغات) مع لعبة درب السلاسل الغذائية في مصر', links: [{ label: 'افتح الوحدة', href: 'chapter.html?c=g6c8', ch: 'g6c8' }] }
    ] },
  { date: '2026-11-23', title: 'اختبار شهر نوفمبر',
    items: [
      { text: 'اختبار شهر نوفمبر للصف الخامس (علوم، رياضيات، دراسات، إنجليزي) على مقررات المدرسة، وإخفاء اختبارات أكتوبر', links: [{ label: 'افتح الاختبار', href: 'chapters.html' }] }
    ] },
  { date: '2026-11-23', title: 'الصف السادس علوم: السلسلة الغذائية',
    items: [
      { text: 'وحدة جديدة: السلسلة الغذائية (لغات) مع لعبة درب السلسلة الغذائية', links: [{ label: 'افتح الوحدة', href: 'chapter.html?c=g6c7', ch: 'g6c7' }] }
    ] },
  { date: '2026-11-23', title: 'Grade 6 Science: Chapter 6 Transportation of Water in Plants',
    items: [
      { text: 'New unit with 68 questions, the Water Trek game and 7 pictures (English, Languages track)', links: [{ label: 'Open the unit', href: 'chapters.html', ch: 'g6c6' }] }
    ] },
  { date: '2026-11-23', title: 'Certificate: language choice and cleaner layout',
    items: [
      { text: 'The certificate can be made in Arabic or English (buttons above the picture), and the text is laid out on one centre axis with a divider under the name and a clear size order' }
    ] },
  { date: '2026-11-23', title: 'Certificate Arabic names',
    items: [
      { text: 'A student name written in Arabic letters on an English certificate now uses the Arabic display font' }
    ] },
  { date: '2026-11-23', title: 'Certificate fonts',
    items: [
      { text: 'Certificate text now uses Lalezar and El Messiri (Arabic) and Fredoka and Nunito (English), self-hosted in assets/fonts' }
    ] },
  { date: '2026-11-23', title: 'Certificate of achievement',
    items: [
      { text: 'After a chapter\'s Quest with 75% or more right first time, the results panel offers a certificate: silver for 75-89% («جيد جدًّا»), gold for 90% and above («ممتاز»). Share it (square) or download it to print (landscape)' }
    ] },
  { date: '2026-11-23', title: 'Easier letter-tile questions; Chapter 5 fix question changed',
    items: [
      { text: 'Correct-the-word questions: the letters of each word share one colour and there are no spare letters; Grade 6 Chapter 5 no longer uses this type' }
    ] },
  { date: '2026-11-23', title: 'Grade 6 Science: Chapter 5 Photosynthesis (Languages)',
    items: [
      { text: 'New chapter: Photosynthesis, 15 ideas / 77 questions with hints (Sunlight and Starch, Gas Exchange)', links: [{ label: 'Leaf Lab', href: 'photolab.html', ch: 'g6c5' }] },
      { text: 'New game Leaf Lab: leaves A, B and C, the starch test, day and night gases, the plant in the bag' }
    ] },
  { date: '2026-11-20', title: 'Change my name on the home page',
    items: [
      { text: '«✏️ تعديل الاسم» now sits beside each name in «مين بيلعب؟» on the home page (moved from the chapters page)' }
    ] },
  { date: '2026-11-20', title: 'Change my name',
    items: [
      { text: '«✏️ غيّر اسمي» on the chapters page: a child can change the name, points and progress stay; the newest name wins on every device of the same recovery code' }
    ] },
  { date: '2026-11-20', title: 'Arabic G3 Unit 3: a picture for every game question',
    items: [
      { text: '«حراس الوطن»: every question now shows a picture (warm-up words, all missions, each speed-round sentence)' },
      { text: 'Egypt\'s flag fixed: the golden eagle is back in the picture, the game drawing and the unit map', links: [{ label: 'حراس الوطن', href: 'arabic-homeland.html', ch: 'ag3u3' }] }
    ] },
  { date: '2026-11-20', title: 'Arabic G3 Unit 3: pictures',
    items: [
      { text: '18 new pictures for «أحب بلدي»: 29 story questions and 7 game questions now show a picture that fits the question without showing its answer', links: [{ label: 'أسئلة الوحدة', href: 'quiz.html#quest', ch: 'ag3u3' }, { label: 'حراس الوطن', href: 'arabic-homeland.html', ch: 'ag3u3' }] }
    ] },
  { date: '2026-11-20', title: 'عربي الصف الثالث: الوحدة الثالثة «أحب بلدي»',
    items: [
      { text: '266 سؤالًا من الدروس الستة (العصفور الجريء، صندوق الابتكار، ورقة من التاريخ، نشيد وطني، أنا حائرة، الأسد المميز)' },
      { text: 'لعبة جديدة: حراس الوطن (التاء والهاء، المهمات الخمس، جولة ثمّ أو فـ)', links: [{ label: 'أحب بلدي', href: 'map.html', ch: 'ag3u3' }, { label: 'حراس الوطن', href: 'arabic-homeland.html', ch: 'ag3u3' }] }
    ] },
  { date: '2026-11-20', title: 'Hope Trail: demonstrative pictures',
    items: [
      { text: 'صورتا هؤلاء وأولئك من صاحب الموقع بدل الرسم (طفلان فقط كانا مثنى لا جمعًا)', links: [{ label: 'رحلة الأمل', href: 'arabic-hope.html', ch: 'ag3u1' }] }
    ] },
  { date: '2026-11-19', title: 'Garden of Qualities: mission 4 pictures',
    items: [
      { text: 'المهمة ٤: صور بدل المشهد الفارغ والشجرة المرسومة (صورة بلا شمس لأن الشمس هي الإجابة)', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Flower pictures match the question',
    items: [
      { text: 'أسئلة مشاعر الزهرة: صورة الزهرة المغرورة ثم المندهشة ثم النادمة بحسب كلامها', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: more pictures',
    items: [
      { text: '30 سؤالًا من أسئلة القصص صارت لها صورة لا تكشف الإجابة' },
      { text: 'المهمة ٣ في حديقة الصفات: سؤال جديد لا تكشفه الصورة', links: [{ label: 'صفاتي الجميلة', href: 'map.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Garden of Qualities fixes',
    items: [
      { text: 'صور بدل المشهد الفارغ في المهمات ٢ و٣ و٥ وجولة السرعة' },
      { text: 'أسئلة الزهرة تذكر الزهرة صراحة، وتلميح «بادرت» لم يعد يكشف الإجابة' },
      { text: 'عبارات البنات (انظري، اختاري، تجوّلي)', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: last pictures',
    items: [
      { text: 'The last two pictures of the unit: Amir sitting alone and the lesson 6 teacher' }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: Adam\'s letter pictures',
    items: [
      { text: 'Two pictures for the bonus lesson: Adam finds the note and invites his classmate' }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: more pictures',
    items: [
      { text: 'Twelve new pictures: Marwan\'s plane, four good and bad morals, Amir at play and with his teacher, four feeling faces' },
      { text: 'Eight new picture questions; the game\'s morals and feelings missions use the pictures', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: lesson 6 picture',
    items: [
      { text: 'A picture question about the teacher\'s small notes in the bonus lesson' }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: classroom pictures',
    items: [
      { text: 'Four classroom pictures (silent class, raised hand, Iman at the board, proud teacher) with the students facing the board' },
      { text: 'Three new picture questions and a new picture in Mission 3', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: Egyptian-setting pictures',
    items: [
      { text: 'New versions of the neighbour, grandmother and loud TV pictures with an Egyptian street and windows', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: Iman at the board',
    items: [
      { text: 'New picture of Iman at the blackboard and a better proud flower' },
      { text: 'Two new picture questions and Mission 3 shows the picture', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-19', title: 'Arabic G3 Unit 2: owner pictures',
    items: [
      { text: 'Nine pictures added to Unit 2: the flower, the cactus and the bird, helping at home and in the street, the loud TV and the neighbourhood activity' },
      { text: '8 new «look at the picture» questions and 3 new picture missions in Garden of Qualities', links: [{ label: 'حديقة الصفات', href: 'arabic-qualities.html', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-17', title: 'Arabic G3 Unit 2: game scenes',
    items: [
      { text: 'حذف مشاهد الأشخاص المرسومة بالكود من لعبة حديقة الصفات إلى أن تصل صور صاحب الموقع' }
    ] },
  { date: '2026-11-17', title: 'Arabic G3 Unit 2: My Beautiful Qualities',
    items: [
      { text: 'الوحدة الثانية «صفاتي الجميلة» (٦ دروس، ٢٢٨ سؤالًا بتلميح لكل سؤال) مفتوحة لمسار اللغات والمسار العربي' },
      { text: 'لعبة جديدة: حديقة الصفات، وصور مرسومة بالكود لأسئلة المفرد والمثنى والجمع والمشاعر', links: [{ label: 'جرّب الوحدة', href: 'quiz.html#preview=ag3u2.1&lang=ar', ch: 'ag3u2' }] }
    ] },
  { date: '2026-11-16', title: 'مراجعة وحدة العمل والأمل',
    items: [
      { text: 'تصحيح نص «محاولاتك» وتلميح صورة الطفل في أسئلة الوحدة' },
      { text: 'لعبة رحلة الأمل: فصحى بدل العامية، ومشاهد من صور الوحدة تطابق القصة' }
    ] },
  { date: '2026-11-16', title: 'Arabic G3 Unit 1: 4 more pictures (lessons 5-6)',
    items: [
      { text: 'الدرسان الخامس والسادس في العربي للصف الثالث: 4 صور جديدة (التنمر، تشجيع الزميل، الطائرة الورقية) على 4 أسئلة' }
    ] },
  { date: '2026-11-16', title: 'Arabic G3 Unit 1: 13 pictures',
    items: [
      { text: 'الوحدة الأولى في العربي للصف الثالث: 13 صورة جديدة على 11 سؤالاً (النبتة، قصة هبة، البطل الخفي، صفات الناجح)' }
    ] },
  { date: '2026-11-15', title: 'Arabic Grade 3 · Unit 1 «العمل والأمل» + game «رحلة الأمل»',
    items: [
      { text: 'First Arabic unit on the site: 23 ideas, 141 phrasings, one Arabic book for both tracks' },
      { text: 'New game Hope Trail (رحلة الأمل), island map and background', links: [{ label: 'رحلة الأمل', href: 'arabic-hope.html', ch: 'ag3u1' }] }
    ] },
  { date: '2026-11-13', title: 'زر «شارك نتيجتك»',
    items: [
      { text: 'بعد كل لعبة أو تحدٍّ أو مراجعة يظهر زر أخضر يصنع بطاقة نتيجة فيها ريشو واسم الطفل والنجوم والنقاط ورابط الموقع، ويفتح المشاركة على واتساب' }
    ] },
  { date: '2026-11-13', title: 'صفحات الدروس: أسئلة يبحث عنها الطلاب',
    items: [
      { text: 'أربع صفحات دروس تبدأ الآن بالسؤال الذي يكتبه الطلاب في جوجل وإجابته من الكتاب: تجميع الضوء (علوم ٤)، الشمس والاتجاهات (دراسات ٤)، العضلات (علوم ٥)، وظيفة اللعاب (علوم ٦)' }
    ] },
  { date: '2026-11-13', title: 'English Grade 3 · Unit 6 «Dare to Dream» — the whole term-1 book is on the site',
    items: [
      { text: '26 ideas, 124 questions with hints: goals and dreams, five stories, present continuous, spr spl str scr, and the review of Units 4-6' },
      { text: 'Owner\'s pictures in every lesson; new game Dream Big', links: [{ label: 'Dream Big', href: 'english-dream.html', ch: 'eg3u6' }] }
    ] },
  { date: '2026-11-13', title: 'English Grade 3 · Unit 5 «Together Is Better»',
    items: [
      { text: '23 ideas, 103 questions with hints: chores and teamwork, four stories, action verbs, hard and soft g, helping the community' },
      { text: 'Owner\'s pictures in every lesson; new game Team Heroes; new garden and football scenes in Story Time', links: [{ label: 'Team Heroes', href: 'english-team.html', ch: 'eg3u5' }] }
    ] },
  { date: '2026-11-13', title: 'English Grade 3 · Unit 4 «Let’s Tell Stories!»',
    items: [
      { text: '22 ideas, 111 questions with hints: feelings, three stories, linking words, the past tense, hard and soft c' },
      { text: 'Owner\'s pictures in every lesson; new game Story Time', links: [{ label: 'Story Time', href: 'english-stories.html', ch: 'eg3u4' }] }
    ] },
  { date: '2026-11-13', title: 'English Grade 3 · Units 2 and 3',
    items: [
      { text: 'Unit 2 «My Family and I»: 25 ideas, 108 questions with hints, owner\'s pictures, game My Family Album' },
      { text: 'Unit 3 «New Adventures» with the review of Units 1-3: 25 ideas, 134 questions, ball-and-box pictures for prepositions, game Explorer Day', links: [{ label: 'My Family Album', href: 'english-family.html', ch: 'eg3u2' }, { label: 'Explorer Day', href: 'english-explore.html', ch: 'eg3u3' }] }
    ] },
  { date: '2026-11-12', title: 'English Grade 3 · Unit 1 «Let’s Learn Together!»',
    items: [
      { text: '32 ideas, 164 questions with a hint each: greetings, classroom rules, wh, describing people, to be, daily routines and present simple' },
      { text: 'Owner\'s pictures in every lesson; new game Hello, Friends!', links: [{ label: 'Hello, Friends!', href: 'english-hello.html', ch: 'eg3u1' }] }
    ] },
  { date: '2026-11-11', title: 'English Grade 4 · Units 5 and 6 are open (all of term 1)',
    items: [
      { text: 'Unit 5 A Day at Work: 28 ideas / 138 questions, game Job Helpers' },
      { text: 'Unit 6 The Hundred Dresses + Review 2: 25 ideas / 99 questions, game Wanda’s Hundred Dresses' },
      { text: 'Pictures made by the owner with Gemini', links: [{ label: 'Job Helpers', href: 'english-jobs.html', ch: 'eg4u5' }, { label: 'Wanda’s Hundred Dresses', href: 'english-dresses.html', ch: 'eg4u6' }] }
    ] },
  { date: '2026-11-11', title: 'English Grade 4 · Units 3 and 4 are open',
    items: [
      { text: 'Unit 3 Animals in Our World: 28 ideas / 131 questions, game Forest Park Guide' },
      { text: 'Unit 4 Egypt: My Homeland: 26 ideas / 122 questions, game Egypt Tour Guide' },
      { text: 'Pictures made by the owner with Gemini; prepositions and big numbers drawn in code', links: [{ label: 'Forest Park Guide', href: 'english-animals.html', ch: 'eg4u3' }, { label: 'Egypt Tour Guide', href: 'english-egypt.html', ch: 'eg4u4' }] }
    ] },
  { date: '2026-11-11', title: 'English Grade 4 · Unit 2 My Community is open',
    items: [
      { text: 'Lesson 1 completed from book pages 24-25 (Helping Hands): 29 ideas, 143 questions with a hint each', links: [{ label: 'Unit 2 game', href: 'english-community.html', ch: 'eg4u2' }] }
    ] },
  { date: '2026-11-10', title: 'English Grade 4 · Unit 2 My Community (not open yet)',
    items: [
      { text: '27 ideas / 132 questions with a hint each, lessons 2-5 complete; lesson 1 waits for book pages 23-25' },
      { text: 'New game Community Helpers (english-community.html) and two tap pictures drawn in code' }
    ] },
  { date: '2026-11-10', title: 'حوض متفوّق: الشبكة يراها الجميع',
    items: [
      { text: 'سمكة أي طالب غاب 3 أيام تظهر في الشبكة لكل الطلاب حتى يرجع', links: [{ label: 'حوض متفوّق', href: 'aquarium.html' }] }
    ] },
  { date: '2026-11-10', title: 'إصلاح «أين سمكتي؟»',
    items: [
      { text: 'سمكة أو بيضة اللاعب تظهر دائمًا في الحوض حتى لو نقاطه صفر' },
      { text: 'بطاقة البيضة فوق الرمل حتى لا تغطيها', links: [{ label: 'حوض متفوّق', href: 'aquarium.html' }] }
    ] },
  { date: '2026-11-10', title: 'محطات أتوبيس علي',
    items: [
      { text: 'مغامرة جديدة للوحدة السادسة رياضيات الصف الخامس: يسوق الطفل الأتوبيس محطة محطة، يختار العملية اللي عليها الدور ويحسبها — 6 مراحل متدرجة من الضرب والجمع حتى الأقواس والكسور العشرية', links: [{ label: 'العب', href: 'math-bus.html', ch: 'm5c6' }] }
    ] },
  { date: '2026-11-10', title: 'حوض متفوّق: الشبكة ولعبة قطع الخيوط',
    items: [
      { text: 'بعد 3 أيام غياب تقع السمكة في شبكة يراها صاحبها فقط' },
      { text: 'لعبة «حرّر سمكتك»: كل إجابة صح تقطع خيطًا من 5' },
      { text: 'زر «أين سمكتي؟» ظاهر دائمًا ويعرض حالة السمكة أو البيضة', links: [{ label: 'حوض متفوّق', href: 'aquarium.html' }] }
    ] },
  { date: '2026-11-10', title: 'رياضيات الصف الخامس: الوحدة السادسة «التعبيرات العددية والأنماط»',
    items: [
      { text: 'وحدة جديدة للمسارين: ترتيب العمليات، والأقواس، وكتابة تعبير عددي لمسألة، والأنماط العددية — 22 فكرة و113 سؤالًا، ولكل سؤال تلميح', links: [{ label: 'الوحدة 6', href: 'map.html', ch: 'm5c6' }] },
      { text: 'صور جديدة مرسومة بالكود: بطاقات التعبيرات، ومحطات أتوبيس علي، وبلاط ياسين، وجداول المُدخل والمُخرج، ومدخرات كامل، وزهريات هدى، ودراجة منير' }
    ] },
  { date: '2026-11-10', title: 'مواد الصف الثالث',
    items: [
      { text: 'الصف الثالث يرى فقط: الرياضيات، اللغة الإنجليزية، اكتشف (قريبًا)' },
      { text: 'العلوم والدراسات لا تظهر للصف الثالث' }
    ] },
  { date: '2026-11-09', title: 'Fix: comparison questions in Arabic',
    items: [
      { text: 'Sign choices (< = >) in quizzes no longer show mirrored; comparisons like 29.9 ___ 30.2 now show in the right order (Grade 4, 5 and 6 math), and number blanks sit in the right place.' }
    ] },
  { date: '2026-11-09', title: 'Fix: comparison sign buttons in Arabic',
    items: [
      { text: 'The < and > buttons showed reversed in Arabic (the browser mirrored them); signs now stay left to right in all comparison games, and Speed Round pairs keep their order.' }
    ] },
  { date: '2026-11-08', title: 'نجوم متفوّق: سباق كل أسبوع',
    items: [
      { text: 'القائمة الأولى بقت نقاط الأسبوع لطلاب نفس الصف، وتبدأ من جديد كل سبت' },
      { text: 'لوحة الشرف بتحفظ كل النقاط من أول يوم' },
      { text: 'منافسينك القريبين: اللي فوقك واللي تحتك بكام نقطة' },
      { text: 'مقارنة بالأسبوع اللي فات' },
      { text: 'تكرار نفس النشاط أكتر من مرتين في اليوم بيدي نقاط أقل', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-08', title: 'حوض متفوّق: حوض دائري واسع',
    items: [
      { text: 'اسحب الحوض يمين وشمال ويلف معاك بلا نهاية' },
      { text: 'كل صف له مكان في الحوض، والسمك ما بقاش فوق بعضه' },
      { text: 'زر «أين سمكتي؟» وخريطة صغيرة تحت الحوض' },
      { text: 'الطالب تحت ١٠٠ نقطة سمكته بيضة بتفقس عند ١٠٠', links: [{ label: 'حوض متفوّق', href: 'aquarium.html' }] }
    ] },
  { date: '2026-11-07', title: 'حوض متفوّق في القائمة',
    items: [
      { text: 'سطر حوض متفوّق في القائمة بين مغامرات ريشو ونجوم متفوّق، ومعه حالة السمكة اليوم' }
    ] },
  { date: '2026-11-07', title: 'حوض متفوّق بجانب مغامرات ريشو',
    items: [
      { text: 'في صفحة الوحدات: بطاقة حوض متفوّق بجانب مغامرات ريشو، وتقول للطالب هل أكلت سمكته اليوم أم هي جعانة', links: [{ label: 'الوحدات', href: 'chapters.html' }] }
    ] },
  { date: '2026-11-07', title: 'السمكة لازم تاكل كل يوم',
    items: [
      { text: 'السمكة تاكل فقط في الأيام اللي الطالب يكسب فيها نقط؛ لو غاب تجوع ثم تصغر يومًا بعد يوم، وبعد 7 أيام تخرج من الحوض، وترجع بحجمها أول ما يلعب', links: [{ label: 'حوض متفوّق', href: 'aquarium.html' }] }
    ] },
  { date: '2026-11-07', title: 'حوض متفوّق بصور جديدة وإطعام السمك',
    items: [
      { text: 'خلفية حوض وشعاب، والسمكة تتحول لنوع سمك جديد مع كل مستوى، وسلحفاة وأخطبوط وقلعة وسفينة وكنز وريشو الغطاس' },
      { text: 'اضغط في الماء فتنزل حبات طعام وتسبح الأسماك لتأكلها', links: [{ label: 'حوض متفوّق', href: 'aquarium.html' }] }
    ] },
  { date: '2026-11-07', title: 'حوض متفوّق في صفحة مستقلة',
    items: [
      { text: 'الحوض صار في صفحة خاصة، وفي الصفحة الرئيسية بطاقة حوض متفوّق تفتحه', links: [{ label: 'حوض متفوّق', href: 'aquarium.html' }] }
    ] },
  { date: '2026-11-07', title: 'حوض متفوّق',
    items: [
      { text: 'حوض سمك في الصفحة الرئيسية: كل طالب سمكة بلون مختلف تكبر مع نقاطه، وسمكة الطالب مميزة باسمه، ورسالة تشجعه يلعب أكتر', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-11-07', title: 'رجوع منصة التتويج',
    items: [
      { text: 'منصة التتويج بدل الهرم لأنها أنسب للهاتف، مع ريشو المستكشف والتاج وطيرانه للطالب الذي صعد', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-07', title: 'تنويه مراجعة الصور',
    items: [
      { text: 'الطالب يعرف أن صورته تُراجع ويوافق عليها خلال 24 ساعة', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-07', title: 'تنبيه تليجرام عند رفع صورة',
    items: [
      { text: 'رسالة على تليجرام لصاحب الموقع عند وصول صورة طالب جديدة للموافقة' }
    ] },
  { date: '2026-11-07', title: 'الصفحة الرئيسية: المغامرات والنجوم فوق',
    items: [
      { text: 'مغامرات ريشو ونجوم متفوّق فوق بطاقة مين بيلعب، وبطاقة النجوم تعرض صورة الطالب الأول بتاج', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-11-07', title: 'تصميم جديد للصفحة الرئيسية',
    items: [
      { text: 'شريط أولياء الأمور تحت البانر مباشرة (راسلنا وتليجرام)' },
      { text: 'الأقسام بطاقات صغيرة بدل أشرطة طويلة، واختيار الصف شبكة من ثلاثة أعمدة، ونبذة الموقع مطوية' },
      { text: 'إصلاح عناوين صفحات دروس الصف الثالث (كانت تظهر undefined)', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-11-07', title: 'زر نجوم متفوّق في الصفحة الرئيسية',
    items: [
      { text: 'زر نجوم متفوّق تحت مغامرات ريشو، يظهر لمن عنده لاعب على الجهاز، ومكتوب عليه من في القمة', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-11-07', title: 'ريشو يطير بالتاج',
    items: [
      { text: 'عندما يصعد الطالب في الترتيب يطير ريشو بالتاج من قمة الهرم إلى حجره (أو إلى صورته في شريط مكانك) ثم يعود', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-07', title: 'ريشو المستكشف فوق الهرم',
    items: [
      { text: 'ريشو بقبعة المستكشف يطير بالتاج بجانب قمة الهرم، ويظهر في احتفال صعود الترتيب', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-07', title: 'الهرم الذهبي بصورة جديدة',
    items: [
      { text: 'صورة هرم جديدة مرسومة بجيميناي في صفحة نجوم متفوّق، وترتيب أوضح على الهاتف', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-07', title: 'نجوم متفوّق: الهرم الذهبي',
    items: [
      { text: 'العشرة الأوائل على هرم من الحجارة، والأول فوق القمة الذهبية بالتاج، والضغط على أي طالب يعرض تفاصيله وأوسمته', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-07', title: 'إعادة إرسال صور الطلاب',
    items: [
      { text: 'الصور التي حُفظت على جهاز الطالب قبل نشر القواعد تُرسل تلقائيًا للموافقة عند فتح أي صفحة' }
    ] },
  { date: '2026-11-07', title: 'لعبة جديدة للصف الثالث: سلم الإنقاذ',
    items: [
      { text: 'مغامرة «سلم الإنقاذ»: يختار الطالب عدد قطع السلم لينقذ ريشو القطة؛ ١ م = ١٠٠ سم والمتر والسنتيمتر (الوحدة ٥)، والضرب في العشرات (الوحدة ١)، والضرب الرأسي (الوحدة ١٠)؛ ٦ مهمات كل مهمة خطوة صغيرة جديدة', links: [{ label: 'اللعبة', href: 'math-reesho-ladder.html', ch: 'mg3u5' }] },
      { text: 'صور جديدة من جيميناي: ريشو رجل المطافي، والقطة، وقطعة السلم، وعربية المطافي، وخلفية الشارع' }
    ] },
  { date: '2026-11-07', title: 'نجوم متفوّق بشكل جديد',
    items: [
      { text: 'منصة تتويج للثلاثة الأوائل، وتبويبات: كل الطلاب، نجوم صفّي، الأكثر تقدّمًا هذا الأسبوع' },
      { text: 'أوسمة تحت الاسم، وإطار ملوّن حسب المستوى، وهدف الفريق الأسبوعي، واحتفال عند صعود الترتيب' },
      { text: 'شريط مكانك أسفل الصفحة، ورفع صورة الطالب تظهر للجميع بعد موافقة الإدارة', links: [{ label: 'نجوم متفوّق', href: 'champions.html' }] }
    ] },
  { date: '2026-11-07', title: 'Grade 3 Math: keychain picture',
    items: [
      { text: 'Owner\'s keychain icon in unit 10 (both tracks)' }
    ] },
  { date: '2026-11-07', title: 'Grade 3 Math: English unit 10',
    items: [
      { text: 'Vertical Multiplication (Part 1) now open on the Languages track: all 10 units in English' }
    ] },
  { date: '2026-11-07', title: 'Grade 3 Math: English units 7-9',
    items: [
      { text: 'Mental Math, Division with Remainders and Numbers Bigger than 10,000 now open on the Languages track' },
      { text: 'Place-value table and big numbers written like the English book (865,000)' }
    ] },
  { date: '2026-11-07', title: 'Grade 3 Math: new pictures for units 4 and 6',
    items: [
      { text: 'Owner icons in the word problems (teddy, stationery set, soccer ball, meal, sneakers, handbag, cow) and the fruit tally (peach, grape)' },
      { text: 'English column sums: the sign on the left like the English book' }
    ] },
  { date: '2026-11-07', title: 'Grade 3 Math: English units 4-6',
    items: [
      { text: 'Addition and Subtraction, Length and Organizing Data now open on the Languages track (English book wording and numbers)' },
      { text: 'Tally tables read left to right in English' }
    ] },
  { date: '2026-11-06', title: 'لعبة جديدة للصف الثالث: صاروخ خط الأعداد',
    items: [
      { text: 'مغامرة «صاروخ خط الأعداد»: يضغط الطالب على خط الأعداد وينطلق صاروخ ريشو وينزّل الطرد على القرية؛ الأعداد الكبيرة على الخط وبالحروف والصيغة الممتدة، والمقارنة، والضرب في ١٠ والقسمة على ١٠ (الوحدة ٩)، والقفز بزيادة أو نقص ألوف؛ ٦ مهمات كل مهمة خطوة صغيرة جديدة', links: [{ label: 'اللعبة', href: 'math-reesho-rocket.html', ch: 'mg3u9' }] },
      { text: 'صور جديدة من جيميناي: ريشو في الصاروخ، والطرد والمظلة، والقرية، وخلفية الوادي' }
    ] },
  { date: '2026-11-06', title: 'قطار ريشو: ريشو يركب القطار',
    items: [
      { text: 'عند الإجابة الصحيحة يمشي ريشو لباب العربة ويركب، ويظهر في الشباك والقطار ماشي، والرصيف يفضى بعده', links: [{ label: 'اللعبة', href: 'math-reesho-train.html', ch: 'mg3u2' }] }
    ] },
  { date: '2026-11-06', title: 'لعبة جديدة للصف الثالث: قطار ريشو',
    items: [
      { text: 'مغامرة «قطار ريشو»: يلفّ الطالب عقارب الساعة ليلحق ريشو القطار؛ الوقت قبل وبعد ومع تغيّر الساعة، والمدة المنقضية، و٦٠ دقيقة = ساعة (الوحدة ٢)، وجمع الدقائق وطرحها ذهنيًا (الوحدة ٧)؛ ٦ رحلات كل رحلة خطوة صغيرة جديدة', links: [{ label: 'اللعبة', href: 'math-reesho-train.html', ch: 'mg3u2' }] },
      { text: 'صور جديدة من جيميناي: ريشو المسافر، والقطار، والأتوبيس، ووجه الساعة، وخلفيتا المحطة والشارع' }
    ] },
  { date: '2026-11-06', title: 'الأول في نجوم متفوّق',
    items: [
      { text: 'الطالب في المركز الأول: اسمه أكبر وبجانبه كأس 🏆، في صفحة نجوم متفوّق وفي لوحة النجوم بصفحة الوحدات', links: [{ label: 'نجوم متفوّق', href: 'champions.html', ch: 'mg3u3' }] }
    ] },
  { date: '2026-11-06', title: 'زر الصف الثالث في صفحة المغامرات',
    items: [
      { text: 'صفحة مغامرات ريشو فيها الآن زر «الصف الثالث»، فتظهر لعبة «مخبز ريشو» لكل من يختار الصف', links: [{ label: 'المغامرات', href: 'adventures.html?grade=g3&subject=math', ch: 'mg3u3' }] },
      { text: 'بطاقة مخبز ريشو: الدروس ١-٢ من الوحدة ٣' }
    ] },
  { date: '2026-11-06', title: 'لعبة جديدة للصف الثالث: مخبز ريشو',
    items: [
      { text: 'مغامرة «مخبز ريشو»: القسمة بالتوزيع والمجموعات (الوحدة ٣)، والقسمة مع الباقي والتحقق بالضرب (الوحدة ٨)، والضرب في الفرن؛ ٦ أيام كل يوم خطوة صغيرة جديدة', links: [{ label: 'اللعبة', href: 'math-reesho-bakery.html', ch: 'mg3u3' }] },
      { text: 'صور جديدة من جيميناي: ريشو الخباز، والزبائن، والحلويات، والعلب، والفرن، وخلفية المخبز' }
    ] },
  { date: '2026-11-06', title: 'النقاط تُضاف فورًا لنجوم متفوّق',
    items: [
      { text: 'كل إجابة صحيحة تُضاف نقاطها لرصيد الطالب في نفس اللحظة، بدل ما كانت تُضاف في آخر التحدي فقط' },
      { text: 'لوحة نجوم متفوّق تتحدّث أثناء اللعب (كل بضع ثوانٍ) وفورًا لما الطالب يقفل الصفحة أو يخرج' },
      { text: 'الطالب اللي يخرج في نص التحدي أو اللعبة بيحتفظ بكل النقاط اللي كسبها، وبدون احتساب مزدوج لما يكمّل' }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث بالإنجليزي: الوحدات ١-٣',
    items: [
      { text: 'الوحدة ١ قواعد الضرب بالإنجليزي (مسار اللغات)، بنفس أسئلة العربي وصورها', links: [{ label: 'معاينة', href: 'quiz.html#preview=A1.1&lang=en', ch: 'mg3u1' }] },
      { text: 'الوحدة ٢ الوقت والمدة الزمنية بالإنجليزي، وصور الأتوبيس والقطار الجديدة', links: [{ label: 'معاينة', href: 'quiz.html#preview=G6.1&lang=en', ch: 'mg3u2' }] },
      { text: 'الوحدة ٣ القسمة بالإنجليزي، وصور المكعبات والبودنج والجيلي', links: [{ label: 'معاينة', href: 'quiz.html#preview=L3.5&lang=en', ch: 'mg3u3' }] },
      { text: 'علامة السؤال والكلمات داخل الرسومات تظهر بالإنجليزي في المسار الإنجليزي' }
    ] },
  { date: '2026-11-06', title: 'رابط تليجرام أعلى الصفحة الرئيسية',
    items: [
      { text: 'شريط أزرق «قناة متفوّق على تليجرام» تحت صورة ريشو مباشرة بدل أسفل الصفحة' }
    ] },
  { date: '2026-11-06', title: 'رابط قناة تليجرام في كل الصفحات',
    items: [
      { text: 'زر «قناة متفوّق على تليجرام» في قائمة التنقّل بكل الصفحات (يظهر فقط لما الطفل يفتح القائمة)' },
      { text: 'سطر هادئ في آخر صفحات الوحدات والخريطة والمغامرات والنجوم وخزانة الملابس؛ لا يظهر أثناء اللعب أو الأسئلة' }
    ] },
  { date: '2026-11-06', title: 'صور للأسئلة بلا صور، وترتيب النجوم بعد كل لعبة',
    items: [
      { text: 'مخطط المدينة: صور لأسئلة المدن الجديدة والألواح الشمسية والتعاون والعاصمة الإدارية' },
      { text: 'البوصلة: صورة لسؤال الإسطرلاب' },
      { text: 'بعد كل لعبة يظهر ترتيب الطالب في نجوم متفوّق وزر للقائمة' }
    ] },
  { date: '2026-11-06', title: 'Math Grade 3: unit 10 — all first-term units ready',
    items: [
      { text: 'الوحدة ١٠ «الضرب الرأسي»: الضرب في العشرات والمئات، الضرب الرأسي بصورة الكتاب خطوة بخطوة، الضرب بطرق ذكية، ومسائل الشراء' },
      { text: 'كل مسألة شراء مصوّرة: الأشياء وعددها وثمن الواحدة' },
      { text: 'صور جديدة من المالك: ١٦ أيقونة وصورة الدكان' }
    ] },
  { date: '2026-11-06', title: 'زر «القائمة» في أعلى الصفحة',
    items: [
      { text: 'الزر أصبح ذهبيًا وأكبر، في أعلى كل صفحة بجانب النقاط' }
    ] },
  { date: '2026-11-06', title: 'زر «القائمة» للتنقّل في كل الصفحات',
    items: [
      { text: 'زر واضح أسفل كل صفحة يفتح قائمة: الصفحة الرئيسية، كل الوحدات، خريطة الوحدة، المغامرات، نجوم متفوّق' },
      { text: 'أيقونة البيت التي كانت تفتح الخريطة أصبحت أيقونة خريطة' }
    ] },
  { date: '2026-11-06', title: 'Math Grade 3: units 7, 8 and 9',
    items: [
      { text: 'الوحدة ٧ «الحساب الذهني»: الجمع والطرح ذهنيًا بخطوتي الكتاب، مع صورة القفزات على خط الأعداد' },
      { text: 'الوحدة ٨ «القسمة مع الباقي»: كل مسألة مصوّرة (الأشياء وعددها والأشخاص أو الأكياس أو الصناديق)، والأطباق مع الباقي مثل الكتاب' },
      { text: 'الوحدة ٩ «أعداد أكبر من ١٠٠٠٠»: جدول القيمة المكانية، بطاقات المجموعات، خط الأعداد، المقارنة، الضرب في ١٠ و١٠٠' },
      { text: 'صور جديدة من المالك: ٢٤ أيقونة (أشياء وأطفال) وصورتا السوق والملعب' }
    ] },
  { date: '2026-11-06', title: 'نجوم متفوّق داخل الموقع',
    items: [
      { text: 'القائمة في صفحة الوحدات للطالب الذي له نقاط، وليست في الصفحة الرئيسية' }
    ] },
  { date: '2026-11-06', title: 'نجوم متفوّق: النقاط القديمة',
    items: [
      { text: 'زر في لوحة الأدمن يضيف كل الطلاب بنقاطهم القديمة إلى القائمة' },
      { text: 'الطالب له مكان واحد في القائمة على كل أجهزته' }
    ] },
  { date: '2026-11-06', title: 'نجوم متفوّق: لاعبو المالك يظهرون',
    items: [
      { text: 'أي طالب يسجّل من أي جهاز يظهر في القائمة، ويرى نفسه فورًا' }
    ] },
  { date: '2026-11-06', title: '«نجوم متفوّق»: قائمة دائمة لا تُصفَّر',
    items: [
      { text: 'قائمة واحدة لكل الطلاب بمجموع نقاطهم، ولا تُصفَّر أبدًا' },
      { text: 'كل طالب لعب من قبل يدخل القائمة بمجرد فتح الموقع' }
    ] },
  { date: '2026-11-06', title: 'نجوم الأسبوع بلا حد ١٥٠٠',
    items: [
      { text: 'الحد الأقصى لنقاط الأسبوع أصبح ١٠٠٠٠٠' }
    ] },
  { date: '2026-11-06', title: '«نجوم الأسبوع» بدل لوحة الأبطال',
    items: [
      { text: 'لوحة واحدة لكل الطلاب، والترتيب بنقاط الأسبوع من كل الأنشطة' },
      { text: 'اللوحة في الصفحة الرئيسية، ونجوم الأسبوع الماضي تظهر حتى يبدأ اللعب' }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث: صور المقياس والأعمدة',
    items: [
      { text: 'كل أسئلة المقياس وارتفاع الأعمدة في الدرس الثالث أصبح معها رسم' },
      { text: 'سؤالا العنوان والوحدة يظهر معهما الرسم ومكان الإجابة' }
    ] },
  { date: '2026-11-06', title: 'زر «محتاج مساعدة؟» تحت ريشو، وسؤال «أخرى» أوضح',
    items: [
      { text: 'زر التلميح أصبح «محتاج مساعدة؟» تحت ريشو، ويختفي بعد الإجابة' },
      { text: 'رياضيات الصف الثالث، تنظيم البيانات: الصفوف التي تُجمع في «أخرى» ملوّنة بالأصفر، ومعها صف «أخرى» في الجدول' }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث: صور للمسائل الكلامية',
    items: [
      { text: 'كل مسألة كلامية في الوحدات ١–٤ أصبحت مصوّرة: الأشياء وعددها والأشخاص الذين توزَّع عليهم' },
      { text: 'ساعات وخطوط زمنية لمسائل الوقت، وشرائط مقسومة لمسائل الأطوال' }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث (عربي): الوحدة السادسة «تنظيم البيانات»',
    items: [
      { text: 'الوحدة السادسة: 4 دروس من السهل إلى الصعب، مع تلميح لكل سؤال' },
      { text: 'صور المالك: أيقونات الفاكهة والمركبات والحيوانات والكتب والمواد، ومشهدا الجسر والفصل' },
      { text: 'علامات العدّ والجداول والأعمدة البيانية مرسومة بدقة', links: [{ label: 'افتح الوحدة', href: 'map.html', ch: 'mg3u6' }] }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث: التفكيك برسم الكتاب',
    items: [
      { text: 'أسئلة التفكيك في الدرس الثاني تُعرض بالرسم نفسه في الكتاب: العدد المفكّك ملوّن، وسطران منفصلان، ثم المجموع' },
      { text: 'لا توجد عمليتا ضرب وجمع في سطر واحد (الدرسان ٢ و٣)' },
      { text: 'التفكيك بالعدد ٥ أولًا كما في الكتاب' }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث (عربي): الوحدة الخامسة «الطول»',
    items: [
      { text: 'الوحدة الخامسة: درسان من السهل إلى الصعب، مع تلميح لكل سؤال' },
      { text: 'صور جديدة: شريط القياس وعليه سهم، وخريطة فيها الطريق وأقصر مسافة', links: [{ label: 'افتح الوحدة', href: 'map.html', ch: 'mg3u5' }] }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث (عربي): الوحدة الرابعة «الجمع والطرح»',
    items: [
      { text: 'الوحدة الرابعة: 4 دروس من السهل إلى الصعب، مع تلميح لكل سؤال' },
      { text: 'صورة جديدة: العملية الرأسية مثل الكتاب (أسماء الخانات وصف ناتج فارغ)', links: [{ label: 'افتح الوحدة', href: 'map.html', ch: 'mg3u4' }] }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث (عربي): الوحدة الثالثة «القسمة»',
    items: [
      { text: 'الوحدة الثالثة: 4 دروس من السهل إلى الصعب، مع تلميح لكل سؤال' },
      { text: 'صور جديدة مرسومة: أطفال وأطباق للتوزيع بالتساوي، والشريطان للمقارنة (كم ضِعفًا)', links: [{ label: 'افتح الوحدة', href: 'map.html', ch: 'mg3u3' }] }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث (عربي): الوحدة الثانية «الوقت والمدة الزمنية»',
    items: [
      { text: 'الوحدة الثانية: 18 فكرة و83 صياغة من السهل إلى الصعب، مع تلميح لكل سؤال' },
      { text: 'صور جديدة مرسومة: ساعة حائط، وخط الأعداد الزمني، وساعة إيقاف بعقرب ورقمية', links: [{ label: 'افتح الوحدة', href: 'map.html', ch: 'mg3u2' }] }
    ] },
  { date: '2026-11-06', title: 'رياضيات الصف الثالث (عربي): الوحدة الأولى «قواعد الضرب»',
    items: [
      { text: 'إضافة الصف الثالث للموقع، وعناوين الوحدات العشر لكتاب الرياضيات' },
      { text: 'الوحدة الأولى: 25 فكرة و108 صياغات من السهل إلى الصعب، مع تلميح لكل سؤال' },
      { text: 'زر «محتاج تلميح؟» في الأسئلة، ولوحة أرقام بالأرقام العربية للصف الثالث', links: [{ label: 'افتح الوحدة', href: 'map.html', ch: 'mg3u1' }] }
    ] },
  { date: '2026-11-05', title: 'دراسات الصف الرابع: الوحدة الثالثة «مصر وطننا»',
    items: [
      { text: 'أسئلة الدروس الخمسة بترتيب الكتاب (197 صيغة)' },
      { text: 'لعبة «رحلة في ربوع مصر» بمهمة لكل درس وجولة سرعة' },
      { text: 'صور العلم والخريطتين مرسومة، وصور المعالم والثروات من صورك', links: [{ label: 'رحلة في ربوع مصر', href: 'studies-egyptland.html', ch: 'sg4u3' }] }
    ] },
  { date: '2026-11-02', title: 'شرح خاص لكل سؤال في رياضيات الصف الرابع (الوحدات 5-8)',
    items: [
      { text: 'الشرح تحت كل سؤال صار عن السؤال نفسه: حل خطوة بخطوة للمسائل، وقاعدة قصيرة لأسئلة الاختيار' }
    ] },
  { date: '2026-11-02', title: 'رياضيات الصف الرابع: الوحدتان السابعة والثامنة (المساران)',
    items: [
      { text: 'الوحدة السابعة «عمليتا الضرب والقسمة»: 11 درسًا، 30 فكرة، 143 صيغة' },
      { text: 'الوحدة الثامنة «ترتيب العمليات»: درسان، 5 أفكار، 33 صيغة، مع صور جديدة للنيل والأهرامات' }
    ] },
  { date: '2026-11-02', title: 'رياضيات الصف الرابع: الوحدتان الخامسة والسادسة للمسار العربي',
    items: [
      { text: 'الوحدة الخامسة «عملية الضرب كعلاقة» والوحدة السادسة «العوامل والمضاعفات» من الكتاب العربي: 45 فكرة و218 صيغة بنفس صور وسائل النقل' }
    ] },
  { date: '2026-11-02', title: 'رياضيات الصف الرابع: الوحدتان الخامسة والسادسة (لغات)',
    items: [
      { text: 'الوحدة الخامسة «الضرب كعلاقة»: 7 دروس، 24 فكرة، 119 صيغة، مع صور وسائل المواصلات', links: [{ label: 'مراجعة', href: 'quiz.html#preview=mg4u5.1', ch: 'mg4u5' }] },
      { text: 'الوحدة السادسة «العوامل والمضاعفات»: 6 دروس، 21 فكرة، 99 صيغة، مع خلفية محطة الحافلة', links: [{ label: 'مراجعة', href: 'quiz.html#preview=mg4u6.1', ch: 'mg4u6' }] }
    ] },
  { date: '2026-11-01', title: 'Math Grade 4: Units 3 and 4',
    items: [
      { text: 'Unit 3 Concepts of Measurement: length, mass, capacity, time, elapsed time and story problems (7 lessons, both tracks)', links: [{ label: 'Unit 3', href: 'map.html', ch: 'mg4u3' }] },
      { text: 'Unit 4 Area and Perimeter: perimeter, area, missing sides and complex shapes with drawn shapes (4 lessons, both tracks)', links: [{ label: 'Unit 4', href: 'map.html', ch: 'mg4u4' }] }
    ] },
  { date: '2026-11-01', title: 'Grade 4 Science: Chapters 7 and 8',
    items: [
      { text: 'Chapter 7 The Force of Rubber: 9 ideas + 3 bonus, game Rubber Band Racer (rubber.html)' },
      { text: 'Chapter 8 Soil, Water, and Life in Egypt: 10 ideas + 4 bonus, game Soil and Stone (soilstone.html)' },
      { text: '5 new tap pictures drawn in code, English and Arabic', links: [{ label: 'Rubber Band Racer', href: 'rubber.html', ch: 'g4c7' }, { label: 'Soil and Stone', href: 'soilstone.html', ch: 'g4c8' }] }
    ] },
  { date: '2026-11-01', title: 'Grade 4 Science: Chapters 4, 5 and 6',
    items: [
      { text: 'Chapter 4 Properties of Light: 26 ideas + 3 bonus, game Light and Shadow Lab (light.html)' },
      { text: 'Chapter 5 Properties of Sound: 17 ideas, game Sound Workshop (sound.html)' },
      { text: 'Chapter 6 The Force of Wind: 10 ideas, game Wind Car Race (windcar.html)' },
      { text: '13 new tap pictures drawn in code, English and Arabic', links: [{ label: 'Light and Shadow Lab', href: 'light.html', ch: 'g4c4' }, { label: 'Sound Workshop', href: 'sound.html', ch: 'g4c5' }, { label: 'Wind Car Race', href: 'windcar.html', ch: 'g4c6' }] }
    ] },
  { date: '2026-10-30', title: 'The Ants’ Bridge made clearer',
    items: [
      { text: 'The Ants’ Bridge: each pillar shows its number, one tap puts a plank on the glowing pillar, bigger numbered pillars on the bridge, the ants walk on the bank', links: [{ label: 'The Ants’ Bridge', href: 'math-bridge.html', ch: 'mg4u2' }] }
    ] },
  { date: '2026-10-29', title: 'The Ants’ Bridge (Grade 4 math adventure)',
    items: [
      { text: 'Math Grade 4 Unit 2 lesson 1: pair number planks into whole tens on each pillar (commutative, associative, adding zero), watch the fox\'s swaps keep the sum, and fix his brackets on a subtraction bridge', links: [{ label: 'The Ants’ Bridge', href: 'math-bridge.html', ch: 'mg4u2' }] }
    ] },
  { date: '2026-10-28', title: 'Gradual levels in the ant and train games',
    items: [
      { text: 'Save the Ant Colony and The Crate Train: each level adds only one small new thing (owner\'s rule), with a little more time', links: [{ label: 'Save the Ant Colony', href: 'math-anthill.html', ch: 'mg4u1' }, { label: 'The Crate Train', href: 'math-train.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'Rounding Hill made easier',
    items: [
      { text: 'Rounding Hill: tap the valley instead of turning wheels, more time per boulder, rounds grow one small step at a time (tens → hundreds → thousands → … → milliards); the giant boulder: tap each rounded value', links: [{ label: 'Rounding Hill', href: 'math-hill.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'Rounding Hill (Grade 4 math adventure)',
    items: [
      { text: 'Math Grade 4 Unit 1 lesson 8: circle the deciding digit, round the boulder\'s number on the hill (valleys and midpoint) and catch it before it hits the village; the giant boulder: estimate a sum by rounding and beat the fox\'s first-digit estimate', links: [{ label: 'Rounding Hill', href: 'math-hill.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'The Tilting Ferry (Grade 4 math adventure)',
    items: [
      { text: 'Math Grade 4 Unit 1 lesson 7: load trucks onto the ferry in ascending or descending order (numbers in standard form, words or expanded form), and fix the fox\'s swapped trucks before the storm floods the dock', links: [{ label: 'The Tilting Ferry', href: 'math-ferry.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'Fox Duel (Grade 4 math adventure)',
    items: [
      { text: 'Math Grade 4 Unit 1 lessons 5-6: build the bigger number card by card, then compare it with the fox\'s number in standard, expanded or word form (>, <, =); the places light up from the left to the first different one', links: [{ label: 'Fox Duel', href: 'math-duel.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'The Crate Train (Grade 4 math adventure)',
    items: [
      { text: 'Math Grade 4 Unit 1 lessons 3-4: load orders written in words, expanded form or groups, unload a train into expanded form; race the fox\'s train to the city', links: [{ label: 'The Crate Train', href: 'math-train.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'Save the Ant Colony (Grade 4 math adventure)',
    items: [
      { text: 'Math Grade 4 Unit 1 lessons 1-2: send every ant to its chamber, move ants ×10 / ×100, the book\'s 10 and 100 anthills; anteater, sand timer and pebble attack, with the owner\'s pictures' },
      { text: 'Arabic text: «أنهي» replaced by standard Arabic («أي / أيها / أيهما») across the site', links: [{ label: 'Save the Ant Colony', href: 'math-anthill.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'Save the Ant Colony (Grade 4 math adventure, prototype)',
    items: [
      { text: 'Math Grade 4 Unit 1 lessons 1-2: send every ant to its chamber (value or place in words), move ants ×10 / ×100, the book\'s 10 and 100 anthills; anteater, sand timer and pebble attack', links: [{ label: 'Save the Ant Colony', href: 'math-anthill.html', ch: 'mg4u1' }] }
    ] },
  { date: '2026-10-28', title: 'Reesho’s Adventures page',
    items: [
      { text: 'Adventures moved to their own page (button on the home page, slim strip above the units and on the unit map); each card shows its unit, lessons and concept', links: [{ label: 'Reesho’s Adventures', href: 'adventures.html', ch: 'm5c1' }] },
      { text: 'The active subject button is now navy with a gold edge and a tick' },
      { text: 'Adventure games: ordinary digits (3, not ٣) and the book’s spelling «مائة»' }
    ] },
  { date: '2026-10-28', title: 'Treasure Underground: the owner\'s pictures',
    items: [
      { text: 'Miner Reesho, the fox with his map, chests, scorpion, water spring and the underground background; the shaft goes deeper with each layer', links: [{ label: 'Treasure Underground', href: 'math-treasure.html', ch: 'm5c1' }] }
    ] },
  { date: '2026-10-28', title: 'New adventure: Treasure Underground',
    items: [
      { text: 'Math Grade 5 Unit 1: dig layer by layer (tenths, hundredths, thousandths) to the treasure in the fox’s note; 6 maps × 3 treasures', links: [{ label: 'Treasure Underground', href: 'math-treasure.html', ch: 'm5c1' }] }
    ] },
  { date: '2026-10-27', title: 'Math Grade 5: new adventure «The Kitten’s Ladder»',
    items: [
      { text: 'Unit 1 lessons 6-11: add decimal ladder pieces to reach the roof exactly, then cut the last piece (subtraction)', links: [{ label: 'The Kitten’s Ladder', href: 'math-ladder.html', ch: 'm5c1' }] }
    ] },
  { date: '2026-10-27', title: 'New adventure: Reesho’s City',
    items: [
      { text: 'Math Grade 5 Unit 1: colour the land of each order exactly (tenths, hundredths, thousandths); 6 districts × 3 orders', links: [{ label: 'Reesho’s City', href: 'math-city.html', ch: 'm5c1' }] }
    ] },
  { date: '2026-10-27', title: 'Reesho’s Cage: one clue for each wheel',
    items: [
      { text: 'Every lock now has as many clues as digit wheels (3 wheels = 3 clues)' }
    ] },
  { date: '2026-10-27', title: 'Reesho’s Cage: decimal point fix',
    items: [
      { text: 'The decimal point on the lock now sits between the ones and the tenths digits' }
    ] },
  { date: '2026-10-27', title: 'Math Grade 5: new adventure «Reesho’s Cage»',
    items: [
      { text: 'Unit 1 adventure: crack the decimal lock before the fox arrives (6 locks, clues made at random, music)' },
      { text: 'New adventure cards on the units page and the unit map', links: [{ label: 'Reesho’s Cage', href: 'math-cage.html', ch: 'm5c1' }] }
    ] },
  { date: '2026-10-26', title: 'تغيير اسم لعبة الوحدة 5 في رياضيات الصف الخامس',
    items: [
      { text: 'لعبة الوحدة 5 أصبح اسمها «مغامرة الكسور العشرية» بدل «نسّاجو خان الخليلي»، بمشهد جديد (طريق مغامرة) وخريطة جديدة، والأسئلة كما هي', links: [{ label: 'اللعبة', href: 'math-adventure.html', ch: 'm5c5' }] }
    ] },
  { date: '2026-10-26', title: 'رياضيات الصف الخامس · الوحدة 5 عمليتا الضرب والقسمة مع الكسور العشرية (المساران)',
    items: [
      { text: 'فتح الوحدة 5: 13 درسًا و47 فكرة و236 صياغة بالعربي والإنجليزي (الأفكار Z11-Z134)، بترتيب الكتاب وعلامة الدرس على كل سؤال', links: [{ label: 'الأسئلة', href: 'quiz.html#preview=m5c5.1', ch: 'm5c5' }] },
      { text: 'لعبة جديدة «مغامرة الكسور العشرية»: تحريك العلامة العشرية، وشبكة الأجزاء من مائة، وملء نموذج المساحة العشري، والتحويل المتري، والقسمة على الكسور العشرية، وجولة سرعة: أكبر أم أصغر؟', links: [{ label: 'اللعبة', href: 'math-adventure.html', ch: 'm5c5' }] },
      { text: 'رسوم جديدة: شبكة 10 × 10، والقفزات على خط الأعداد، وخانات القيمة المكانية؛ والعلامة العشرية في القسمة المطوّلة' }
    ] },
  { date: '2026-10-26', title: 'رياضيات الصف الخامس · الوحدة 4 القسمة على أعداد صحيحة (المساران)',
    items: [
      { text: 'فتح الوحدة 4: 5 دروس و23 فكرة و100 صياغة بالعربي والإنجليزي (الأفكار Y11-Y55)، بترتيب الكتاب وعلامة الدرس على كل سؤال', links: [{ label: 'الأسئلة', href: 'quiz.html#preview=m5c4.1', ch: 'm5c4' }] },
      { text: 'لعبة جديدة «مُعبّئو مخبز السوق»: القسمة بالأجزاء في نموذج المساحة، والخوارزمية، وخطأ أيمن، والتحقق بالضرب، ومعنى الباقي، وجولة سرعة لعدد أرقام خارج القسمة', links: [{ label: 'اللعبة', href: 'math-bakery.html', ch: 'm5c4' }] },
      { text: 'رسوم جديدة: نموذج مساحة المستطيل للقسمة، والقسمة المطوّلة' }
    ] },
  { date: '2026-10-26', title: 'رياضيات الصف الخامس · الوحدة 3 ضرب الأعداد الصحيحة (المساران)',
    items: [
      { text: 'فتح الوحدة 3: 5 دروس و28 فكرة و141 صياغة بالعربي والإنجليزي (الأفكار T-X)، بترتيب الكتاب وعلامة الدرس على كل سؤال', links: [{ label: 'الأسئلة', href: 'quiz.html#preview=m5c3.1', ch: 'm5c3' }] },
      { text: 'لعبة جديدة «مبلّطو الكورنيش»: ملء نموذج المساحة بلاطة بلاطة، وخطأ بدير وخطأ أشرف، والخوارزمية، وجولة سرعة للتقدير', links: [{ label: 'اللعبة', href: 'math-corniche.html', ch: 'm5c3' }] },
      { text: 'رسوم جديدة: نموذج مساحة المستطيل، وشبكة مربعات الوحدة، والضرب الرأسي' }
    ] },
  { date: '2026-10-26', title: 'رياضيات الصف الخامس: الوحدة الثانية «العلاقات بين الأعداد»',
    items: [
      { text: 'الوحدة الثانية كاملة باللغتين: 8 دروس، 35 فكرة، 207 سؤال' },
      { text: 'لعبة جديدة: درب أرقام سيناء' },
      { text: 'رسومات جديدة: النموذج الشريطي وشجرة العوامل ومخطط فن للمضاعفات' },
      { text: 'الوحدات من 3 إلى 6 ظاهرة في القائمة كوحدات قادمة', links: [{ label: 'العب درب أرقام سيناء', href: 'math-sinai.html', ch: 'm5c2' }] }
    ] },
  { date: '2026-10-25', title: 'دراسات الصف الخامس: الوحدة الثالثة «كنوز مصر»',
    items: [
      { text: 'الوحدة الثالثة كاملة: الثروة المعدنية ومصادر الطاقة، موارد المياه، المشروعات القومية (53 فكرة / 210 صياغة)' },
      { text: 'لعبة جديدة «رحلة كنوز مصر» بصور صاحب الموقع', links: [{ label: 'رحلة كنوز مصر', href: 'studies-treasures.html', ch: 'sg5u3' }] }
    ] },
  { date: '2026-10-25', title: 'Social Studies Grade 5: Unit 2 The Ancient Egyptian Civilization',
    items: [
      { text: '42 ideas in four lessons, from the factors of the civilization to the Ptolemies and the Romans' },
      { text: 'Game Time Trip to Ancient Egypt' },
      { text: 'The owner\'s 12 pictures in the tap pictures and the game', links: [{ label: 'Time Trip to Ancient Egypt', href: 'studies-civ.html', ch: 'sg5u2' }] }
    ] },
  { date: '2026-10-25', title: 'English Grade 5: Units 4, 5 and 6',
    items: [
      { text: 'Unit 4 My Community: 22 ideas, game Town and Village Tour' },
      { text: 'Unit 5 Our World, Our Resources: 26 ideas, game Resource Rangers' },
      { text: 'Unit 6 The Talking Earth: 15 ideas, game Everglades Journey' },
      { text: 'The owner\'s 30 pictures in the tap pictures and the games', links: [{ label: 'Town and Village Tour', href: 'english-town.html', ch: 'eg5u4' }, { label: 'Resource Rangers', href: 'english-resources.html', ch: 'eg5u5' }, { label: 'Everglades Journey', href: 'english-everglades.html', ch: 'eg5u6' }] }
    ] },
  { date: '2026-10-25', title: 'الفصل التاسع «دورة الماء» بالعربي',
    items: [
      { text: 'أسئلة الفصل التاسع للمسار العربي بكلمات الكتاب: ٣٠ فكرة' },
      { text: 'نص لعبة «رحلة قطرة الماء» بمصطلحات الكتاب العربي', links: [{ label: 'رحلة قطرة الماء', href: 'waterlab.html', ch: 'ch9' }] }
    ] },
  { date: '2026-10-25', title: 'الفصل التاسع «دورة الماء» للصف الخامس',
    items: [
      { text: 'أسئلة الفصل التاسع بالإنجليزية: ٤ دروس و٣٠ فكرة' },
      { text: 'لعبة «رحلة قطرة الماء» بصور المالك', links: [{ label: 'رحلة قطرة الماء', href: 'waterlab.html', ch: 'ch9' }] }
    ] },
  { date: '2026-10-25', title: 'Scientific term questions are now multiple choice',
    items: [
      { text: 'Every «write the scientific term» question shows the right term and 3 wrong ones to choose from (all subjects, both languages)', links: [{ label: 'Chapter Quest', href: 'map.html', ch: 'ch1' }] }
    ] },
  { date: '2026-10-25', title: 'Weather Station fix',
    items: [
      { text: 'Mission 2: the 15-minute question now shows the reference point and clouds instead of the palm tree', links: [{ label: 'Weather Station', href: 'weatherlab.html?m=2', ch: 'ch8' }] }
    ] },
  { date: '2026-10-25', title: 'الفصل ٨ تغيرات الطقس بالعربي',
    items: [
      { text: 'أسئلة الفصل ٨ بالعربي بلغة كتاب الوزارة (٧٦ سؤالًا)' },
      { text: 'لعبة محطة الطقس بمصطلحات الكتاب العربي', links: [{ label: 'تغيرات الطقس', href: 'quiz.html?ch=ch8', ch: 'ch8' }] }
    ] },
  { date: '2026-10-25', title: 'Grade 5 Science · Chapter 8 Changes in Weather',
    items: [
      { text: 'New chapter 8 (English track): 19 ideas from pages 80-88 plus 5 enrichment ideas from Let\'s Expand and the Column, with the owner\'s 12 pictures' },
      { text: 'New game Weather Station (weatherlab.html)', links: [{ label: 'Weather Station', href: 'weatherlab.html', ch: 'ch8' }] }
    ] },
  { date: '2026-10-25', title: 'Grade 5 Science · Chapter 7 for the Arabic track',
    items: [
      { text: 'Chapter 7 «نمو الحيوانات وتكاثرها» now opens for the Arabic track: 20 ideas from the Arabic book, pages 72-79' },
      { text: 'The game «حضانة الحيوانات» uses the Arabic book\'s terms (حليب الأم، قيد الحياة، محمية الواحات البيضاء الوطنية)', links: [{ label: 'حضانة الحيوانات', href: 'nursery.html', ch: 'ch7' }] }
    ] },
  { date: '2026-10-25', title: 'Grade 5 Science · Chapter 7 Animal Growth and Reproduction',
    items: [
      { text: 'New chapter 7 (English track): 20 ideas from pages 72-79 with the owner\'s 12 animal pictures' },
      { text: 'New game Animal Nursery (nursery.html)', links: [{ label: 'Animal Nursery', href: 'nursery.html', ch: 'ch7' }] }
    ] },
  { date: '2026-10-25', title: 'Real statistics, owner excluded',
    items: [
      { text: 'Every visit now carries grade, track, subject and chapter, so the numbers split by grade and subject' },
      { text: 'Every question sends right/wrong on the first try (most common mistakes); quizzes and games send their duration' },
      { text: 'The owner\'s visits are no longer counted (admin sign-in, Admin player, or ?notrack=1)' }
    ] },
  { date: '2026-10-25', title: '«أكمل» يبدأ من آخر مكان توقف فيه الطفل',
    items: [
      { text: 'مكان التوقف (الفصل والسؤال) يُحفظ على الخادم عند الانتقال لصفحة أخرى أو إغلاق الصفحة، فيكمل الطفل من نفس المكان على أي جهاز' }
    ] },
  { date: '2026-10-25', title: 'حفظ التقدم على الإنترنت ورمز الاستعادة',
    items: [
      { text: 'كل طفل له رمز استعادة من ٨ حروف وأرقام يظهر في صفحة الفصول', links: [{ label: 'صفحة الفصول', href: 'chapters.html' }] },
      { text: 'زر «عندي رمز استعادة» في الصفحة الأولى يعيد كل التقدم على أي جهاز', links: [{ label: 'الصفحة الأولى', href: 'index.html' }] },
      { text: 'دمج ذكي بين نسخة الجهاز ونسخة الخادم يحتفظ بالأعلى في كل وحدة' }
    ] },
  { date: '2026-10-25', title: 'Weather Watch fixes',
    items: [
      { text: 'Sorting games: a wrong first answer now gives a second try' },
      { text: 'Reesho asks a fresh question for every card' },
      { text: 'Ancient Egypt flood card: modern car picture removed' }
    ] },
  { date: '2026-10-25', title: 'English Grade 5 Unit 3: the owner’s pictures',
    items: [
      { text: 'The weather tap picture uses the owner’s pictures (thunderstorm, sandstorm, flood, drought, wildfire, heat wave), cropped without their captions', links: [{ label: 'K2', href: 'quiz.html#preview=K2.1&lang=en', ch: 'eg5u3' }] },
      { text: 'New tap picture: pond, well, fly, frog, boat, mud-brick house. New idea M8 (page 48 «Read, look, and number») and new tap questions in L4 and M5', links: [{ label: 'M8', href: 'quiz.html#preview=M8.1&lang=en', ch: 'eg5u3' }] },
      { text: 'Weather Watch shows the pictures in missions 1, 2, 4 and 5', links: [{ label: 'Missions', href: 'english-weather.html#stage2', ch: 'eg5u3' }] }
    ] },
  { date: '2026-10-24', title: 'English Grade 5 Unit 2: real pictures',
    items: [
      { text: 'Healthy Body Hero and the body tap picture use the real pictures (heart, lungs, muscle, fist, vessels, football, apple, pillow, bones, dumbbell, toothbrush, water)' }
    ] },
  { date: '2026-10-24', title: 'English Grade 5: check link',
    items: [
      { text: 'Games open from a chosen mission with ?m=N' }
    ] },
  { date: '2026-10-24', title: 'English Grade 5: Nile pictures',
    items: [
      { text: 'The Nile tap picture uses the real pictures for the crocodile, water weeds, insect and river' }
    ] },
  { date: '2026-10-24', title: 'English Grade 5: Nile photos',
    items: [
      { text: 'Nile Explorer shows the Nile pictures (water weeds, river, insects, crocodile hunting) in its questions' }
    ] },
  { date: '2026-10-24', title: 'English Grade 5: picture fixes',
    items: [
      { text: 'English Grade 5 games: a drawn Koshari bowl and Giving Tree, each mission shows its own picture, and no picture gives away the answer' }
    ] },
  { date: '2026-10-24', title: 'English Grade 5: Units 1-3',
    items: [
      { text: 'Grade 5 English (both tracks): Food, Nature, and Culture, My Healthy Body and When Nature Changes, with three games and the October test' }
    ] },
  { date: '2026-10-24', title: 'الصف الخامس علوم بالعربي: الفصول ٤ و٥ و٦',
    items: [
      { text: 'أسئلة عربية من الكتاب للفصل ٤ (شروط النمو)، ٥ (من الزهرة للثمرة)، ٦ (نمو الإنسان والتكاثر)' },
      { text: 'توحيد مصطلحات الألعاب مع الكتاب (المجهر، الكربلة) وحروف (أ) و(ب)' }
    ] },
  { date: '2026-10-24', title: 'Chapter 4 game: picture-book screens',
    items: [
      { text: 'Growth Lab now opens with a cover, Key Concepts with pictures, and experiment step cards' },
      { text: 'Check What You Know with picture questions, and a Great Job summary' }
    ] },
  { date: '2026-10-24', title: 'Grade 5 Science: Chapters 4, 5 and 6',
    items: [
      { text: 'Chapter 4 Conditions for Growth: Growth Lab game, 13 ideas (English)' },
      { text: 'Chapter 5 From Flower to Fruit: Flower Lab game with the microscope, 18 ideas (English)' },
      { text: 'Chapter 6 Human Growth and Reproduction: Growth Path game, 15 ideas (English)' }
    ] },
  { date: '2026-10-22', title: 'رياضيات الصف السادس (عربي): الوحدتان الأولى والثانية',
    items: [
      { text: 'أسئلة الوحدة الأولى «قابلية القسمة والعوامل والمضاعفات» من الكتاب العربي (32 فكرة، 202 صيغة)', links: [{ label: 'معاينة الأسئلة', href: 'quiz.html#preview=A1.1&lang=ar', ch: 'mg6u1' }] },
      { text: 'أسئلة الوحدة الثانية «الأعداد النسبية» من الكتاب العربي (38 فكرة، 227 صيغة)، والحروف على خط الأعداد عربية (أ ب ج د هـ)', links: [{ label: 'معاينة الأسئلة', href: 'quiz.html#preview=E1.1&lang=ar', ch: 'mg6u2' }] },
      { text: 'امتحان أكتوبر للصف السادس يفتح الآن للمسار العربي أيضًا، والوحدات 3 إلى 7 مضافة بأسمائها (لم تبدأ بعد)' }
    ] },
  { date: '2026-10-22', title: 'لوحة المتابعة',
    items: [
      { text: 'صفحة جديدة تعرض كل المواد والصفوف والوحدات للمسارين (اللغات والعربي): المنشور، قيد العمل، الناقص، وما لم يبدأ', links: [{ label: 'لوحة المتابعة', href: 'progress.html' }] }
    ] },
  { date: '2026-10-22', title: 'Grade 6 Science (Arabic): Chapter 4 Blood Circulation and Excretion',
    items: [
      { text: 'Arabic questions from the Arabic book, Arabic game, the October test now opens in Arabic too' }
    ] },
  { date: '2026-10-21', title: 'Grade 6 Science (English): Chapter 4 Blood Circulation and Excretion',
    items: [
      { text: '150 questions with pictures, the game Blood Express, October test' }
    ] },
  { date: '2026-10-21', title: 'Grade 6 Math (English): Units 1 and 2',
    items: [
      { text: 'Divisibility, Factors and Multiples and Rational Numbers: 429 questions with pictures, two games, October test' }
    ] },
  { date: '2026-10-21', title: 'دراسات الصف السادس: الوحدة الأولى «وطننا العربي (خصائص وتحديات)»',
    items: [
      { text: 'أسئلة الدروس الأربعة بترتيب الكتاب (55 فكرة، 282 صيغة) مع شارة الدرس على كل سؤال', links: [{ label: 'معاينة الأسئلة', href: 'quiz.html#preview', ch: 'sg6u1' }] },
      { text: 'لعبة «مستكشف الوطن العربي»: الجناحان والحدود والممرات المائية والتضاريس والأقاليم المناخية والتحديات البيئية', links: [{ label: 'اللعبة', href: 'studies-arab.html', ch: 'sg6u1' }] },
      { text: 'امتحان شهر أكتوبر للصف السادس (sg6oct) على الدروس 1 إلى 3', links: [{ label: 'الامتحان', href: 'quiz.html#exam=sg6oct', ch: 'sg6u1' }] }
    ] },
  { date: '2026-10-20', title: 'اختبارات أكتوبر حسب مقرر المدرسة',
    items: [
      { text: 'علوم الصف الرابع: الدرس الأول من الفصل الثالث فقط' },
      { text: 'دراسات الصف الخامس: الدروس 1 إلى 3' },
      { text: 'دراسات الصف الرابع: اختبار أكتوبر الوحدة الأولى' }
    ] },
  { date: '2026-10-17', title: 'English Grade 4: units 2-6 listed',
    items: [
      { text: 'The other five English units appear as locked \'Soon\' cards' }
    ] },
  { date: '2026-10-17', title: 'English is shown in English only',
    items: [
      { text: 'The English subject now stays in English for the Arabic track too' }
    ] },
  { date: '2026-10-17', title: 'English Grade 4 · Unit 1: The Five Senses',
    items: [
      { text: 'New English subject: Unit 1 with 29 ideas, the Senses Explorer game and the October Monthly Test', links: [{ label: 'English', href: 'chapters.html', ch: 'eg4u1' }] }
    ] },
  { date: '2026-10-17', title: 'Social Studies shown fully in Arabic',
    items: [
      { text: 'Languages track sees Social Studies in Arabic, right to left, same as the Arabic track' }
    ] },
  { date: '2026-10-17', title: 'Social Studies, Grade 4, Unit 2',
    items: [
      { text: 'Unit 2 «مدينتنا وحياتنا اليومية»: 36 ideas, one game (City Planner), for both tracks' }
    ] },
  { date: '2026-10-17', title: 'Social Studies, Grade 4, Unit 1',
    items: [
      { text: 'Social Studies opens with Unit 1 «اتجاهاتنا ترسم خطواتنا»: 30 ideas, one game (Compass Trail), for both tracks' }
    ] },
  { date: '2026-10-16', title: 'الرياضيات للصف الرابع: النسخة الإنجليزية للوحدتين',
    items: [
      { text: 'ملفا الأسئلة الإنجليزيان للوحدتين الأولى والثانية من الكتاب الإنجليزي، فتفتح الوحدتان لمسار اللغات' }
    ] },
  { date: '2026-10-16', title: 'الرياضيات للصف الرابع: الوحدتان الأولى والثانية',
    items: [
      { text: 'الوحدة الأولى: القيمة المكانية — لعبة عش القيمة المكانية و٢٤ فكرة سؤال' },
      { text: 'الوحدة الثانية: إستراتيجيات الجمع والطرح — لعبة مستعمرة النمل الحسابية و١٦ فكرة سؤال' }
    ] },
  { date: '2026-10-16', title: 'الصفحة الرئيسية أسرع',
    items: [
      { text: 'دمج خطوتي «بطل ولا بطلة» والاسم في شاشة واحدة، فصارت خطوات اللاعب الجديد ٣ بدل ٤.' },
      { text: 'زر «أكمل» للاعب العائد يفتح آخر فصل لعبه.' },
      { text: 'إحصاءات (Google Analytics): onboarding_grade وonboarding_track وonboarding_name وonboarding_done وcontinue_click لمعرفة أين يتوقف الزوار.' }
    ] },
  { date: '2026-10-16', title: 'إحصاءات الاختبارات',
    items: [
      { text: 'الإحصاءات (Google Analytics): quiz_start (بدء اختبار)، quiz_complete (إنهاء اختبار) مع النوع (quest أو daily أو review أو exam) ورقم الفصل والصف. بدون أي اسم.' }
    ] },
  { date: '2026-10-15', title: 'Math: Grade 5 Unit 1 now also on the Arabic track',
    items: [
      { text: 'The Arabic version of the decimals unit is open: 40 ideas and 185 questions worded like the Arabic school book.' }
    ] },
  { date: '2026-10-15', title: 'Math: Grade 5 Unit 1 (Languages track)',
    items: [
      { text: 'Math is open for Grade 5: Unit 1 Place Value of Decimals and Operations, with the Decimal Dock game and 40 question ideas.' },
      { text: 'A new question type: write the number on a number pad.' }
    ] },
  { date: '2026-10-15', title: 'جواهر وخزانة ريشو',
    items: [
      { text: 'كل ٥ نقاط خبرة بتديك جوهرة 💎، والجواهر بتتصرف في خزانة ريشو على قبعات ونظارات وأوشحة وعباءات. ظهور الجواهر في لوحة النتيجة وفي صفحتي الفصول والخريطة.', links: [{ label: 'خزانة ريشو', href: 'wardrobe.html' }] }
    ] },
  { date: '2026-10-14', title: 'الموقع بقى «متفوّق» لكل المواد: اختيار المادة، والعلوم في مجلدها',
    items: [
      { text: 'صفحة الفصول فيها أزرار المواد فوق: «العلوم» مفتوحة، و«الرياضيات» عليها «قريبًا» وبتعرض دعوة قناة التليجرام. اختيار المادة بيتحفظ لكل لاعب، والنقاط والمستوى وأيام السلسلة مشتركة بين كل المواد.', links: [{ label: 'صفحة الفصول', href: 'chapters.html' }] },
      { text: 'اسم الموقع في العناوين بقى «متفوّق» بدل «جزيرة العلوم».' },
      { text: 'من جوه: ملفات أسئلة العلوم ورسوماتها وخرايطها اتنقلت لمجلد science، وصفحات الألعاب فضلت زي ما هي فكل الروابط القديمة شغالة، وتقدم الطلاب المحفوظ زي ما هو.' }
    ] },
  { date: '2026-10-13', title: 'إيقاف شرح ريشو وصوته مؤقتًا',
    items: [
      { text: 'زرار «ليه إجابتي غلط؟» وشرح ريشو المكتوب وصوته اتوقفوا مؤقتًا، لأن الشرح كان فيه أخطاء علمية (زي إن ثعلب الفنك مالوش فرو في باطن قدميه) والنطق لسه مش مظبوط. الطالب لسه بيشوف الشرح الثابت تحت السؤال وبيحاول تاني. أصوات ريشو القصيرة المسجلة (برافو، حاول تاني…) شغالة زي ما هي.', links: [{ label: 'جرّب سؤال ثعلب الفنك', href: 'quiz.html#preview=D5.1&lang=ar', ch: 'g4c1' }] }
    ] },
  { date: '2026-10-13', title: 'الصف الثاني الإعدادي: الوحدة الأولى «المادة والطاقة» للمسار اللغات (الكتاب الإنجليزي)',
    items: [
      { text: 'ملف أسئلة إنجليزي جديد للوحدة الأولى من كتاب «Discover and Learn» الإنجليزي (صفحات ٢–٣٨): نفس الـ٣٦ فكرة ونفس الـ٢٠٤ صياغة ونفس الإجابات زي الملف العربي، لكن كل جملة بكلمات الكتاب الإنجليزي. الوحدة بقت مفتوحة لطلاب اللغات، وامتحان أكتوبر بقى يشتغل لهم كمان.', links: [{ label: 'أول سؤال بالإنجليزي', href: 'quiz.html#preview=S1.1&lang=en', ch: 'p2u1' }, { label: 'سؤال الترموجراف', href: 'quiz.html#preview=H6.3&lang=en', ch: 'p2u1' }] },
      { text: 'أسماء الدروس للمسار اللغات زي الكتاب: الدرس التاني اسمه «Changes in the States of Matter».' },
      { text: 'لعبة «معمل الحرارة» بالإنجليزي اتجربت لآخرها، واتعدلت جملتين على كلام الكتاب («occupies space» و«thermographic camera»).', links: [{ label: 'افتح اللعبة', href: 'heatlab.html', ch: 'p2u1' }] },
      { text: 'خانات الحروف في أسئلة «اكتب المصطلح» بقت أضيق شوية لما الكلمة تكون طويلة (١٢ حرف أو أكتر زي Compressibility) عشان تيجي في شاشة الموبايل.' },
      { text: 'ملاحظة للمراجعة العلمية: سؤال الجدول في الفكرة S11 اتغيرت أعمدته في الإنجليزي لـ «No mass / Solid / Gas / Liquid» عشان تيجي في الموبايل، ونفس الإجابات.' }
    ] },
  { date: '2026-10-13', title: 'الصف الثاني الإعدادي: أسئلة الكتاب الناقصة في الدرس الرابع',
    items: [
      { text: 'فكرة جديدة H8 «الحرارة ودرجة الحرارة، والخلط حتى الاتزان» بأربع صياغات: علّل اختلاف الحرارة عن درجة الحرارة، واختيار الرسم البياني عند خلط ماء ٤٠ درجة مع ماء ٥ درجات (صورة جديدة بأربعة رسوم)، وأي الجسمين (X) و(Y) متوسط طاقة حركة جسيماته أكبر. كلها من أسئلة الكتاب صفحتي ٣٦ و٣٨.', links: [{ label: 'الرسوم الأربعة', href: 'quiz.html#preview=H8.2&lang=ar', ch: 'p2u1' }, { label: 'علّل', href: 'quiz.html#preview=H8.1&lang=ar', ch: 'p2u1' }] }
    ] },
  { date: '2026-10-13', title: 'الصف الثاني الإعدادي: الوحدة الأولى «المادة والطاقة» (عربي) + امتحان شهر أكتوبر',
    items: [
      { text: 'زرار «الصف الثاني الإعدادي» في الصفحة الرئيسية. زي أولى إعدادي، الموقع بيقول «الوحدة» و«تحدي الوحدة». الوحدة الأولى مفتوحة للمسار العربي، والوحدات ٢ و٣ و٤ «قريبًا».', links: [{ label: 'الرئيسية', href: 'index.html' }] },
      { text: 'الوحدة الأولى «المادة والطاقة»: ٣٥ فكرة من كتاب «اكتشف وتعلم» العربي (الدروس الأربعة: حالات المادة، تغير حالات المادة، الطاقة الداخلية ودرجة الحرارة، طرق انتقال الحرارة، صفحات ٢–٣٨) بـ ٢٠٠ صياغة. التحدي الواحد بيسأل ٢٤ فكرة من كل الدروس.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'p2u1' }, { label: 'كل الصياغات', href: 'quiz.html#preview&lang=ar', ch: 'p2u1' }] },
      { text: 'المسار اللغات: الوحدة لسه «قريبًا» لحد ما الكتاب الإنجليزي يتضاف. الموقع بقى يفتح أي وحدة بس باللغة اللي ليها أسئلة.' },
      { text: 'لعبة «معمل الحرارة»: جسيمات الصلب والسائل والغاز، ثم تسخين ثلج من −٢٠ لحد الغليان والمنحنى بيترسم قدام الطالب (ثابت عند صفر وعند ١٠٠)، ثم «نظام مفتوح ولا مغلق ولا معزول؟»، ثم سباق الحرارة (ماء أقل وماء أكثر، زيت وماء، ليه الماء في الرادياتير)، ثم إناء على النار: التوصيل والحمل والإشعاع، ثم جولة سرعة «توصيل، حمل، أم إشعاع؟».', links: [{ label: 'اللعبة', href: 'heatlab.html', ch: 'p2u1' }, { label: 'المرحلة ٢', href: 'heatlab.html#stage2', ch: 'p2u1' }, { label: 'المرحلة ٣', href: 'heatlab.html#stage3', ch: 'p2u1' }] },
      { text: '«لجنة ريشو»: امتحان شهر أكتوبر من ٢٠ درجة على الوحدة الأولى (الدروس ١ و٢ و٣، زي أولى إعدادي).', links: [{ label: 'افتح اللجنة', href: 'quiz.html#exam=p2oct', ch: 'p2u1' }] },
      { text: '٧ صور ضغط جديدة مرسومة بالكود: جسيمات الحالات الثلاث، المحاقن الثلاثة، أسهم تحولات المادة، منحنى تسخين الماء، الأنظمة الثلاثة، الملاعق الثلاث، الإناء على النار. مفيش أي صورة منقولة من الكتاب.', links: [{ label: 'تحولات المادة', href: 'quiz.html#preview=C1.1&lang=ar', ch: 'p2u1' }, { label: 'منحنى التسخين', href: 'quiz.html#preview=C2.1&lang=ar', ch: 'p2u1' }, { label: 'الإناء على النار', href: 'quiz.html#preview=H7.1&lang=ar', ch: 'p2u1' }] },
      { text: 'ملاحظة للمراجعة العلمية: الكتاب مابيكتبش نتيجة نشاط ساقي الحديد والنحاس (صفحة ٣٣)، فمفيش سؤال بيسأل أي ساق دبابيسها تقع الأول. سؤال النحاس والزجاج مأخوذ من تقييم الدرس صفحة ٣٨.' }
    ] },
  { date: '2026-10-12', title: 'الصف الأول الإعدادي: الوحدة الأولى «المادة» عربي ولغات + امتحان شهر أكتوبر',
    items: [
      { text: 'زرار «الصف الأول الإعدادي» في الصفحة الرئيسية. كتاب الإعدادي مقسَّم وحدات، فالموقع بيقول «الوحدة» و«تحدي الوحدة» و«اختر الوحدة» بدل «الفصل». الوحدة الأولى مفتوحة والوحدات ٢ و٣ و٤ «قريبًا».', links: [{ label: 'الرئيسية', href: 'index.html' }] },
      { text: 'الوحدة الأولى «المادة»: ٣٣ فكرة من كتاب «اكتشف وتعلم» (الدروس الأربعة: تركيب الذرة، الجدول الدوري، المادة وخصائصها، الروابط الكيميائية، صفحات ٢–٣١) بـ ١٨٥ صياغة، وفكرتان إثرائيتان (رذرفورد ومندليف). عربي وإنجليزي. التحدي الواحد بيسأل ٢٤ فكرة من كل الدروس.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'p1u1' }, { label: 'كل الصياغات عربي', href: 'quiz.html#preview&lang=ar', ch: 'p1u1' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'p1u1' }] },
      { text: 'لعبة «معمل الذرة»: بناء ذرة صوديوم (النواة، العدد الذري والكتلي، النيوترونات، ملء المستويات K و L و M)، ثم مكان Na و Cl و Ne في الجدول الدوري من التوزيع الإلكتروني، ثم الترابط الأيوني في كلوريد الصوديوم والتساهمي في كلوريد الهيدروجين و O=O و N≡N، ثم «خاصية فيزيائية ولا كيميائية؟»، ثم جولة سرعة «عنصر، مركب، أم مخلوط؟».', links: [{ label: 'اللعبة', href: 'atomlab.html', ch: 'p1u1' }, { label: 'المرحلة ٢', href: 'atomlab.html#stage2', ch: 'p1u1' }, { label: 'المرحلة ٣', href: 'atomlab.html#stage3', ch: 'p1u1' }] },
      { text: '«لجنة ريشو»: امتحان شهر أكتوبر من ٢٠ درجة على الوحدة الأولى (الدروس ١ و٢ و٣).', links: [{ label: 'افتح اللجنة', href: 'quiz.html#exam=p1oct', ch: 'p1u1' }] },
      { text: '٨ صور ضغط جديدة مرسومة بالكود: الذرة، مستويات الطاقة، فئات الجدول الدوري، المجموعات، صناديق الجزيئات، الكأسان، تمثيل لويس للروابط، سلاسل الكربون. مفيش أي صورة منقولة من الكتاب.', links: [{ label: 'الذرة', href: 'quiz.html#preview=A3.1&lang=ar', ch: 'p1u1' }, { label: 'الروابط', href: 'quiz.html#preview=B3.3&lang=ar', ch: 'p1u1' }] },
      { text: 'ملاحظة للمراجعة العلمية: الكتاب بيذكر فيتامين «د» ضمن جزيئات فيها آلاف الذرات (الحقيقي حوالي ٧٠ ذرة)، فالسؤال ده اتكتب بالبلاستيك والهيموجلوبين بس.' }
    ] },
  { date: '2026-10-12', title: 'الصف السادس: الفصلان الثاني «التنفس» والثالث «الهضم» عربي وإنجليزي + امتحان الشهر',
    items: [
      { text: 'الفصل الثاني «التنفس»: ١٥ فكرة من كتاب الوزارة ٢٠٢٦/٢٠٢٧ (الدرسان ٢-١ و٢-٢، صفحات ١٨–٢٣) بـ ٧٨ صياغة. الفصل ليس فيه «هيَّا نتوسَّع»، فلا توجد أفكار إثرائية.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'g6c2' }, { label: 'كل الصياغات عربي', href: 'quiz.html#preview&lang=ar', ch: 'g6c2' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'g6c2' }] },
      { text: 'لعبة «معمل التنفس»: كيسان (هواء الزفير وهواء الغرفة) مع ماء الجير، ثم مسار الهواء إلى الرئتين، ثم تبادل الغازات في صورة مكبَّرة، ثم الزفير وخياشيم الأسماك، ثم جولة سرعة «الأكسجين أم ثاني أكسيد الكربون؟».', links: [{ label: 'اللعبة', href: 'breath.html', ch: 'g6c2' }, { label: 'المرحلة ٢', href: 'breath.html#stage2', ch: 'g6c2' }, { label: 'المرحلة ٣', href: 'breath.html#stage3', ch: 'g6c2' }] },
      { text: 'الفصل الثالث «الهضم»: ٢٠ فكرة (الدروس ٣-١ إلى ٣-٣، صفحات ٢٤–٣٣) بـ ١٢٠ صياغة، و٣ أفكار إثرائية عن الكبد من «هيَّا نتوسَّع».', links: [{ label: 'الخريطة', href: 'map.html', ch: 'g6c3' }, { label: 'كل الصياغات عربي', href: 'quiz.html#preview&lang=ar', ch: 'g6c3' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'g6c3' }] },
      { text: 'لعبة «رحلة الطعام»: لقمة خبز من الفم إلى فتحة الشرج، ثم تجربة اللعاب والنشا (٤٠ درجة مئوية ومحلول اليود)، ثم المنشفة والخملات، ثم أين تذهب العناصر الغذائية (الدم والكبد)، ثم جولة سرعة «أي عضو؟».', links: [{ label: 'اللعبة', href: 'foodtrip.html', ch: 'g6c3' }, { label: 'المرحلة ٢', href: 'foodtrip.html#stage2', ch: 'g6c3' }, { label: 'المرحلة ٣', href: 'foodtrip.html#stage3', ch: 'g6c3' }] },
      { text: '«لجنة ريشو» للصف السادس: امتحان الشهر من ٢٠ درجة على الفصول ١ و٢ و٣.', links: [{ label: 'افتح اللجنة', href: 'quiz.html#exam=g6m1', ch: 'g6c1' }] },
      { text: '٧ صور ضغط جديدة مرسومة بالكود (الكيسان وماء الجير، الرئتان والقصبة الهوائية، تبادل الغازات، القناة الهضمية، أنبوبتا اللعاب، جدار الأمعاء بالخملات، المنشفة). مفيش أي صورة منقولة من الكتاب.', links: [{ label: 'القناة الهضمية', href: 'quiz.html#preview=D3.1&lang=ar', ch: 'g6c3' }, { label: 'تبادل الغازات', href: 'quiz.html#preview=L3.6&lang=ar', ch: 'g6c2' }] },
      { text: 'ملاحظات للمراجعة العلمية: (١) الكتاب مابيكتبش نتيجة كيس هواء الغرفة، فسؤال الصورة بيقول «الكيس الذي به كمية أقل من ثاني أكسيد الكربون». (٢) «هواء الزفير فيه أكسجين أقل» مأخوذة من «للحصول على الأكسجين» وتدريب صفحة ٢٣. (٣) الكتاب الإنجليزي بيقول الكبد يفتِّت المواد الضارة «لتخرج مع البول»، والعربي مابيذكرش البول، فالسؤال بالجزء المشترك بس. (٤) أنبوبتا تجربة اللعاب: «أ» (نشا + ماء) و«ب» (نشا + لعاب) زي الكتاب العربي.' }
    ] },
  { date: '2026-10-12', title: 'دعوة خفيفة لمتابعة قناة «متفوّق» على تليجرام',
    items: [
      { text: 'الفصول اللي لسه «قريبًا» بقت بتتضغط: ريشو بيقول إن الفصل جاي قريب، وإن الإعلان عنه هيكون في قناة تليجرام (t.me/motafawek). الكلام للطفل، والدعوة لبابا أو ماما.', links: [{ label: 'فصول الصف السادس', href: 'chapters.html', ch: 'g6c1' }] },
      { text: 'بعد ما الطفل يقيّم الفصل تقييم كويس (٣ وشوش فأكتر) ريشو بيعرض القناة مرة واحدة. التقييم الضعيف مابيظهرش بعده حاجة.' },
      { text: 'القواعد: الدعوة ماتظهرش أكتر من مرة في الأسبوع، ولو الطفل ضغط «مش دلوقتي» تختفي ٣٠ يوم، ولو ضغط «افتح القناة» ماتظهرش تاني على الجهاز ده. مفيش نقط ولا نجوم مقابل الاشتراك، ومابتظهرش وسط اللعب.' },
      { text: 'زرار ثابت للقناة أسفل الصفحة الرئيسية، وكارت «تابعوا الجديد على تليجرام» في صفحة «تواصل معنا».', links: [{ label: 'الرئيسية', href: 'index.html' }, { label: 'تواصل معنا', href: 'contact.html' }] },
      { text: 'الإحصاءات (Google Analytics): telegram_shown (الدعوة ظهرت)، telegram_click (ضغط على القناة)، telegram_later (مش دلوقتي)، ومع كل واحد المكان: soon أو rating أو home أو contact.' },
    ] },
  { date: '2026-10-12', title: 'الصف السادس: الفصل الأول «شروط الاحتراق» عربي وإنجليزي',
    items: [
      { text: 'زرار «الصف السادس» في الصفحة الرئيسية اتفتح، وقائمة فصوله العشرة ظاهرة (الفصل الأول مفتوح والباقي «قريبًا»).', links: [{ label: 'الرئيسية', href: 'index.html' }] },
      { text: 'الفصل الأول «شروط الاحتراق»: ١٨ فكرة من كتاب الوزارة ٢٠٢٦/٢٠٢٧ (الدروس ١-١ إلى ١-٣، صفحات ٦–١٤) بـ ١٠٣ صياغات، و٤ أفكار إثرائية من «هيَّا نتوسَّع» والعمود الإثرائي. عربي وإنجليزي.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'g6c1' }, { label: 'كل الصياغات عربي', href: 'quiz.html#preview&lang=ar', ch: 'g6c1' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'g6c1' }] },
      { text: 'لعبة «معمل اللهب»: الشمعة داخل الوعاء الزجاجي (بغطاء، ثم بفتحة في الأسفل، ثم بفتحتين في الأعلى والأسفل)، ثم نسب غازات الهواء، ثم شمعة مشتعلة في أوعية النيتروجين والأكسجين وثاني أكسيد الكربون، ثم تجربة ماء الجير، ثم جولة سرعة «أي غاز هذا؟». المعلِّم بس هو اللي بيشعل الشمعة زي الكتاب.', links: [{ label: 'اللعبة', href: 'flame.html', ch: 'g6c1' }, { label: 'المرحلة ٢', href: 'flame.html#stage2', ch: 'g6c1' }, { label: 'المرحلة ٣', href: 'flame.html#stage3', ch: 'g6c1' }] },
      { text: '٤ صور ضغط جديدة مرسومة بالكود: الأوعية الثلاثة والشمعة، شريط غازات الهواء، أوعية الغازات، ووعاءا ماء الجير.', links: [{ label: 'الأوعية', href: 'quiz.html#preview=A3.3&lang=ar', ch: 'g6c1' }, { label: 'شريط الغازات', href: 'quiz.html#preview=O2.4&lang=ar', ch: 'g6c1' }, { label: 'ماء الجير', href: 'quiz.html#preview=B4.5&lang=ar', ch: 'g6c1' }] },
      { text: 'ملاحظات للمراجعة العلمية: (١) الكتاب بيسأل في النشاط «ماذا يحدث عند صنع فتحة في الأسفل؟» (والغطاء موجود) ومابيكتبش النتيجة. اللعبة بتعرض إن اللهب ينطفئ برضه؛ لأن الهواء لا يتجدد إلا لو دخل وخرج، ودي النتيجة المعروفة للتجربة. السؤال ده في اللعبة فقط ومش في أسئلة التحدي. (٢) العمود الإثرائي صفحة ١٦ مختلف بين الكتابين (فقرة الإضاءة عند المصريين القدماء)، فالأسئلة الإثرائية أخدت المشترك بس: المنفاخ وصهر الذهب، والاحتباس الحراري، ومحطة بنبان. (٣) تدريب الفجوتين صفحة ١١ في الكتاب العربي فيه اختيار ثالث «يقل تدريجيًّا وينطفئ»، واتضاف في النسختين.' }
    ] },
  { date: '2026-10-11', title: 'الصف الرابع: الفصول ١ و٢ و٣ عربي وإنجليزي',
    items: [
      { text: 'زرار «الصف الرابع» في الصفحة الرئيسية اتفتح. كل لاعب بيشوف فصول صفه وامتحان صفه بس، والتقدم ولوحة الأبطال منفصلين عن الصف الخامس.', links: [{ label: 'الرئيسية', href: 'index.html' }] },
      { text: 'الفصل الأول «الطبيعة من حولنا»: ٢٢ فكرة من كتاب الوزارة ٢٠٢٦/٢٠٢٧ (الدروس ١-١ إلى ١-٥، صفحات ٦–٢٣) بـ ١١٠ صياغة، و٤ أفكار إثرائية من «هيَّا نتوسَّع» وعمود الجعران. عربي وإنجليزي.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'g4c1' }, { label: 'كل الصياغات عربي', href: 'quiz.html#preview&lang=ar', ch: 'g4c1' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'g4c1' }] },
      { text: 'لعبة «مستكشف المَواطن»: البحث عن الكائنات الحية (بين الحشائش، أسفل الحجر، فوق الصخرة)، ثم تصنيف كائنات ضفاف نهر النيل والصحراء، ثم أسرار ثعلب الفنك واليربوع والليل والنهار في الصحراء، ثم جولة سرعة.', links: [{ label: 'اللعبة', href: 'habitat.html', ch: 'g4c1' }, { label: 'المرحلة ٢', href: 'habitat.html#stage2', ch: 'g4c1' }, { label: 'المرحلة ٣', href: 'habitat.html#stage3', ch: 'g4c1' }] },
      { text: 'الفصل الثاني «كيف تنمو الحشرات؟»: ١٤ فكرة (الدروس ٢-١ إلى ٢-٣، صفحات ٢٦–٣٤) بـ ٧٩ صياغة، وفكرتان إثرائيتان عن تربية الفراشات. النسخة العربية بكلمات الكتاب العربي: اليرقة، الانسلاخ، الشرنقة، الحشرة البالغة، قرون الاستشعار.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'g4c2' }, { label: 'كل الصياغات عربي', href: 'quiz.html#preview&lang=ar', ch: 'g4c2' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'g4c2' }] },
      { text: 'لعبة «حديقة الفراشات»: تربية فراشة من البيضة على ظهر الورقة لحد الحشرة البالغة (اليرقة بتاكل وتنسلخ، ثم الشرنقة، ثم الأجنحة المجعَّدة تنبسط)، ثم أجزاء جسم الحشرة، ثم «هل هو حشرة؟»، ثم جولة سرعة.', links: [{ label: 'اللعبة', href: 'butterfly.html', ch: 'g4c2' }, { label: 'المرحلة ٢', href: 'butterfly.html#stage2', ch: 'g4c2' }, { label: 'المرحلة ٣', href: 'butterfly.html#stage3', ch: 'g4c2' }] },
      { text: 'الفصل الثالث «كيف تنمو النباتات؟»: ١٩ فكرة (الدروس ٣-١ إلى ٣-٤، صفحات ٣٦–٤٩) بـ ٩٧ صياغة، وفكرتان إثرائيتان.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'g4c3' }, { label: 'كل الصياغات عربي', href: 'quiz.html#preview&lang=ar', ch: 'g4c3' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'g4c3' }] },
      { text: 'لعبة «حديقتي الصغيرة»: زراعة بذرة عبَّاد الشمس (حفرة ١ سم، تغطية برفق، ماء)، الأوراق البذرية والحقيقية، قياس ارتفاع النبات بالمسطرة، من البرعم إلى الزهرة إلى الثمرة إلى البذور الجديدة، وأجزاء النبات، ثم جولة سرعة.', links: [{ label: 'اللعبة', href: 'garden.html', ch: 'g4c3' }, { label: 'المرحلة ٢', href: 'garden.html#stage2', ch: 'g4c3' }, { label: 'المرحلة ٣', href: 'garden.html#stage3', ch: 'g4c3' }] },
      { text: '«لجنة ريشو» للصف الرابع: امتحان الشهر من ٢٠ درجة على الفصول ١ و٢ و٣.', links: [{ label: 'افتح اللجنة', href: 'quiz.html#exam=g4m1', ch: 'g4c1' }] },
      { text: '١٣ صورة ضغط جديدة مرسومة بالكود (أماكن الاختباء، النيل والصحراء، ثعلب الفنك، مراحل الفراشة، جسم الحشرة، البذور، عمق الحفرة، أجزاء النبات…). مفيش أي صورة منقولة من الكتاب.', links: [{ label: 'ثعلب الفنك', href: 'quiz.html#preview=D1.2&lang=ar', ch: 'g4c1' }, { label: 'مراحل الفراشة', href: 'quiz.html#preview=P1.3&lang=ar', ch: 'g4c2' }, { label: 'عمق الحفرة', href: 'quiz.html#preview=W3.5&lang=ar', ch: 'g4c3' }] },
      { text: 'ملاحظتان للمراجعة العلمية: (١) الكتاب العربي بيقول «ينشق الغلاف الخارجي أولًا» والإنجليزي «the back splits open»، وكل نسخة ماشية على كتابها. (٢) تعريف ارتفاع النبات في «تعلَّم» هو «إلى أعلى نقطة في النبات» وإجابة «تدرَّب» هي «إلى قاعدة أعلى ورقة»؛ الأسئلة بتستخدم الصيغتين كل واحدة في مكانها زي الكتاب.' }
    ] },
  { date: '2026-10-11', title: 'الفصل الثالث بالعربي + مراجعة الفصلين الأول والثاني على كتاب الوزارة العربي',
    items: [
      { text: 'الفصل الثالث «شروط الإنبات» اتفتح لمسار «عربي»: نفس الـ ٢٨ فكرة (١١٠ صياغة) بلغة كتاب الوزارة العربي صفحات ٢٨–٤٣ و٥٠ (الإنبات، الفلقة، الجنين، محلول اليود، الأزرق الداكن، الشرط الذي نغيّره، التعرُّض للهواء، درجة حرارة مناسبة…).', links: [{ label: 'الخريطة', href: 'map.html', ch: 'ch3' }, { label: 'كل الأسئلة بالعربي', href: 'quiz.html#preview&lang=ar', ch: 'ch3' }] },
      { text: 'لعبة «معمل البذور» بقت بالعربي كلها (كلام ريشو للولد والبنت، والمهمات الثلاث، وجولة السرعة). الكوبان اسمهم (أ) و(ب)، والكوب (أ) على اليمين زي الكتاب.', links: [{ label: 'اللعبة', href: 'seedlab.html' }, { label: 'المرحلة ٢', href: 'seedlab.html#stage2' }, { label: 'المرحلة ٣', href: 'seedlab.html#stage3' }] },
      { text: '«لجنة ريشو» بقت تسأل اللاعب العربي من الفصول ١ و٢ و٣.', links: [{ label: 'افتح اللجنة', href: 'quiz.html#exam=oct' }] },
      { text: 'مراجعة الفصل الأول على الكتاب العربي: عدد العظام بقى «حوالي ٢٠٠ عظمة» زي صفحة ١٢ (والشرح بيقول إن العدد بالتحديد ٢٠٦)، وكلمة «مصطفة» بدل «مصفوفة»، وشرح العمود الفقري بنص الكتاب. النسخة الإنجليزية زي كتابها (٢٠٦).', links: [{ label: 'عدد العظام', href: 'quiz.html#preview=S2.1&lang=ar', ch: 'ch1' }] },
      { text: 'سؤال الضلوع بقى «اختر إجابتين صحيحتين» زي سؤال الكتاب صفحة ١٦ (عربي وإنجليزي).', links: [{ label: 'عربي', href: 'quiz.html#preview=S4.4&lang=ar', ch: 'ch1' }, { label: 'English', href: 'quiz.html#preview=S4.4&lang=en', ch: 'ch1' }] },
      { text: 'الفصل الثاني اتراجع على صفحات ٢٠–٢٧ وصياغته مطابقة للكتاب (تعديل كلمة واحدة: «يبقى»). وجدول «ضروري للإنبات / ليس ضروريًّا للإنبات» في الفصل الثالث بقى أوضح في النسختين.', links: [{ label: 'الجدول', href: 'quiz.html#preview=G3.4&lang=ar', ch: 'ch3' }] }
    ] },
  { date: '2026-10-11', title: 'أسماء المستويات بقت عامة',
    items: [
      { text: 'أسماء المستويات كانت كلها من فصل العظام والعضلات (مستكشف المفاصل، محرّك العضلات…) وبتظهر في كل الفصول. دلوقتي الأسماء عامة تناسب أي فصل وأي مادة: مبتدئ، مستكشف، مفكّر، نجم، بطل، متفوّق (وللبنات: مبتدئة، مستكشفة…). النقاط والمستوى نفسه زي ما هم.', links: [{ label: 'صفحة الفصول', href: 'chapters.html' }] },
      { text: 'رقم الـ XP مبقاش بيتقسم على سطرين في بطاقة المستوى.' }
    ] },
  { date: '2026-10-11', title: 'جدول المقارنة بقى أسهل',
    items: [
      { text: 'سؤال «قارن بين» كان بيلخبط (اضغط على البطاقة ثم على العمود). دلوقتي بطاقة واحدة بتظهر فوق الجدول، والطالب يضغط على العمود مرة واحدة فتنزل فيه وتيجي اللي بعدها لوحدها. وبعد ما يخلّص يقدر يضغط على أي بطاقة علشان ينقلها.', links: [{ label: 'عربي', href: 'quiz.html#preview=T3.4&lang=ar', ch: 'ch2' }, { label: 'English', href: 'quiz.html#preview=B6.4&lang=en', ch: 'ch1' }] }
    ] },
  { date: '2026-10-11', title: 'لجنة ريشو (امتحان الشهر) + الفصل الثالث + أسئلة على طريقة الامتحان',
    items: [
      { text: '«لجنة ريشو»: بطاقة جديدة في صفحة الفصول. امتحان من ٢٠ درجة على الفصول ١ و٢ و٣ بنفس شكل امتحان الشهر (٤ أسئلة × ٥ درجات)، وكل مرة ورقة جديدة. الأخطاء بتروح مراجعة الفصل بتاعها.', links: [{ label: 'افتح اللجنة', href: 'quiz.html#exam=oct' }] },
      { text: '٥ أنواع أسئلة جديدة بتدرّب على الكتابة: جدول المقارنة، علّل وماذا يحدث (تكوين الإجابة من بطاقات)، المصطلح العلمي وصوّب ما تحته خط (بحروف)، واختر كل الإجابات الصحيحة.', links: [{ label: 'جدول', href: 'quiz.html#preview=B6.4&lang=en', ch: 'ch1' }, { label: 'علّل', href: 'quiz.html#preview=M4.4&lang=en', ch: 'ch1' }, { label: 'مصطلح', href: 'quiz.html#preview=B4.4&lang=en', ch: 'ch1' }, { label: 'صوّب', href: 'quiz.html#preview=S4.5&lang=en', ch: 'ch1' }, { label: 'اختر الكل', href: 'quiz.html#preview=X1.1&lang=en', ch: 'ch1' }, { label: 'علّل بالعربي', href: 'quiz.html#preview=M4.4&lang=ar', ch: 'ch1' }] },
      { text: 'الفصل الثالث «شروط الإنبات» اتفتح لمسار اللغات: ٢٢ فكرة من كتاب الوزارة (الدروس ٣-١ إلى ٣-٥) بـ ٩٤ صياغة، و٣ أفكار إثرائية، و٣ أفكار إضافية للامتحان من الكتاب الخارجي.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'ch3' }, { label: 'كل الأسئلة', href: 'quiz.html#preview&lang=en', ch: 'ch3' }] },
      { text: 'لعبة الفصل «معمل البذور»: فتح البذرة وكشف النشا باليود، ثم ٣ تجارب (الماء والهواء والحرارة) الطالب بيغيّر فيها شرط واحد بس، ثم جولة سرعة «تنبت ولا لأ؟».', links: [{ label: 'اللعبة', href: 'seedlab.html' }, { label: 'المرحلة ٢', href: 'seedlab.html#stage2' }, { label: 'المرحلة ٣', href: 'seedlab.html#stage3' }] },
      { text: 'الفصل الأول والثاني: ٣٧ صياغة جديدة على طريقة الامتحان (عربي وإنجليزي)، منها ٤ أفكار إضافية من الكتاب الخارجي: مفاصل الاتجاه الواحد، الهجرة، مقارنة الطيور والسحالي، وسبب تسمية الدورة السنوية.', links: [{ label: 'الهجرة', href: 'quiz.html#preview=Y1.1&lang=en', ch: 'ch2' }, { label: 'المفاصل', href: 'quiz.html#preview=X1.2&lang=en', ch: 'ch1' }, { label: 'ماذا يحدث', href: 'quiz.html#preview=T7.4&lang=en', ch: 'ch2' }] },
      { text: 'بداية الفصل الرابع «شروط النمو»: ٧ أفكار من كتاب الوزارة جاهزة للمراجعة هنا. الفصل لسه مقفول للاعبين (ناقصه اللعبة والخريطة)، وسؤال منه بيظهر أحيانًا في اللجنة.', links: [{ label: 'أسئلة الفصل الرابع', href: 'quiz.html#preview&lang=en', ch: 'ch4' }] }
    ] },
  { date: '2026-10-11', title: 'الفصل الثاني: التغيرات في الفصول (عربي وإنجليزي)',
    items: [
      { text: 'الفصل الثاني اتفتح للمسارين: ١٥ فكرة من كتاب الوزارة (درس ٢-١ ودرس ٢-٢) بـ ٥٠ صياغة، و٣ أفكار إضافية من العمود الإثرائي «حكمة الصحراء».', links: [{ label: 'كل الأسئلة بالعربي', href: 'quiz.html#preview&lang=ar', ch: 'ch2' }, { label: 'English', href: 'quiz.html#preview&lang=en', ch: 'ch2' }] },
      { text: 'لعبة الفصل «مستكشف الفصول»: الطالب بيحرّك السنة ويشوف نبات اللوف والسحلية بيتغيروا مع درجة الحرارة. ٣ مراحل.', links: [{ label: 'اللعبة', href: 'seasons.html' }, { label: 'المرحلة ٢', href: 'seasons.html#stage2' }, { label: 'المرحلة ٣', href: 'seasons.html#stage3' }] },
      { text: 'أسئلة «اضغط على الصورة» جديدة: صور النبات خلال السنة، ومكان السحلية في الصيف وفي الشتاء.', links: [{ label: 'صور النبات', href: 'quiz.html#preview=P4.2&lang=ar', ch: 'ch2' }, { label: 'السحلية في الشتاء', href: 'quiz.html#preview=T4.2&lang=ar', ch: 'ch2' }, { label: 'السحلية في الصيف', href: 'quiz.html#preview=T2.4&lang=ar', ch: 'ch2' }] },
      { text: 'خريطة جديدة للفصل الثاني (جزيرة الصيف والشتاء) وخلفية خاصة بيه.', links: [{ label: 'الخريطة', href: 'map.html', ch: 'ch2' }] }
    ] },
  { date: '2026-10-10', title: 'واجهة الصفحة الرئيسية الجديدة',
    items: [
      { text: 'صورة «متفوّق» الجديدة مع ريشو بدل العنوان القديم، بنسخة أصغر للموبايل علشان تفتح بسرعة.', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-10-10', title: 'ريشو بيكلم الولد والبنت صح، وبيرحّب ويودّع',
    items: [
      { text: 'سؤال «بطل ولا بطلة؟» عند تسجيل لاعب جديد، واللاعب القديم بيتسأل مرة واحدة لما يدوس على اسمه.', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] },
      { text: 'كلام ريشو بالعربي بقى بيتغيّر حسب الولد والبنت (يا بطل / يا بطلة، جرّب / جرّبي…).' },
      { text: 'ترحيب بعد ما الطالب يختار اسمه: تعريف بريشو أول مرة، و«أهلًا بيك تاني»، و«وحشتني» بعد كام يوم، وترحيب كبير بعد أسبوع.' },
      { text: 'زرار 👋 في صفحة الفصول والخريطة: ريشو يودّع الطالب ويشجعه يرجع بكرة.' },
      { text: 'صوت ريشو: ٢٦ جملة جديدة اتسجّلت ورُكّبت (الترحيب، وحشتني، الوداع، ونسخ البنات من كل الجمل).' }
    ] },
  { date: '2026-10-10', title: 'أداة المعاينة وصفحة الأدمن',
    items: [
      { text: 'صفحة الأدمن دي بتفتح بحساب جوجل بتاع صاحب الموقع بس: آخر التعديلات، وكل الأسئلة بالعربي والإنجليزي جنب بعض، والجديد والمعدّل بيتعلّم لوحده.' },
      { text: 'معاينة أي سؤال من غير ما تلعب من الأول (بتشتغل بعد الدخول هنا، لمدة ٣٠ يوم على نفس الجهاز).', links: [{ label: 'افتح المعاينة', href: 'quiz.html#preview' }] },
      { text: 'لعبة الذراع تفتح من المرحلة ٢ أو ٣ على طول.', links: [{ label: 'المرحلة ٢', href: 'arm.html#stage2' }, { label: 'المرحلة ٣', href: 'arm.html#stage3' }] }
    ] },
  { date: '2026-10-10', title: 'تغطية الفصل الأول كاملة + أسئلة الجمل',
    items: [
      { text: 'مفاصل الرجل: الخصر والركبتان والكاحلان (B7.4).', links: [{ label: 'عربي', href: 'quiz.html#preview=B7.4&lang=ar' }, { label: 'English', href: 'quiz.html#preview=B7.4&lang=en' }] },
      { text: 'الضلوع تحمي القلب والرئتين (S4.4).', links: [{ label: 'عربي', href: 'quiz.html#preview=S4.4&lang=ar' }, { label: 'English', href: 'quiz.html#preview=S4.4&lang=en' }] },
      { text: 'المس ظهرك: العمود الفقري (S5.4).', links: [{ label: 'عربي', href: 'quiz.html#preview=S5.4&lang=ar' }, { label: 'English', href: 'quiz.html#preview=S5.4&lang=en' }] },
      { text: 'أسئلة إضافية من العمود الإثرائي «الجمل» (C1–C3)، سؤال واحد منها بعد التحدي الكبير.', links: [{ label: 'عربي', href: 'quiz.html#preview=C1.1&lang=ar' }, { label: 'English', href: 'quiz.html#preview=C1.1&lang=en' }] }
    ] },
  { date: '2026-10-10', title: 'الهوية الجديدة',
    items: [
      { text: 'اسم الموقع «متفوّق» وجملة «يلا نكتشفها سوا!» في الصفحة الرئيسية، والبغبغان اسمه «ريشو».', links: [{ label: 'الصفحة الرئيسية', href: 'index.html' }] }
    ] },
  { date: '2026-10-10', title: 'العلوم بالعربي (الفصل الأول)',
    items: [
      { text: 'مسار «عربي»: الموقع كله بالعربي ومن اليمين للشمال، وأسئلة الفصل الأول بلغة كتاب الوزارة العربي.', links: [{ label: 'كل الأسئلة بالعربي', href: 'quiz.html#preview&lang=ar' }] },
      { text: 'درس ١-٤ «أجسام الحيوانات» اتضاف للنسختين (A1–A3).', links: [{ label: 'عربي', href: 'quiz.html#preview=A1.1&lang=ar' }, { label: 'English', href: 'quiz.html#preview=A1.1&lang=en' }] }
    ] }
];
