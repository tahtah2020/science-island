/* Motafawek · shared helpers: storage, online progress + recovery code, player, chapters, XP levels, daily streak, sounds, Arabic voice, Champions board */
(function () {
  'use strict';
  const HOME = 'index.html', CHAPTERS_PAGE = 'chapters.html';
  /* the release stamp from <script src="common.js?v=..."> is added to every file this script loads,
     so after an update no phone mixes new pages with old cached files. Change it in every page on each release. */
  const VER = ((/[?&]v=([^&]+)/.exec((document.currentScript || {}).src || '') || [])[1]) || '';
  const vq = u => (VER ? u + (u.includes('?') ? '&' : '?') + 'v=' + VER : u);
  const KEY = 'si.v2';
  const store = {
    load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} },
    update(fn) { const s = this.load(); fn(s); this.save(s); return s; }
  };
  const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

  /* ---------- players (several children can share one device) ---------- */
  const players = () => store.load().players || {};
  const player = () => { const s = store.load(); return (s.players || {})[s.current] ? Object.assign({ id: s.current }, s.players[s.current]) : null; };
  function addPlayer(p) {
    const id = rid();
    store.update(s => { s.players = s.players || {}; s.players[id] = { name: p.name, grade: p.grade || 'g5', track: p.track || 'lang', g: p.g || '' }; s.current = id; });
    return player();
  }
  /* ---------- language: an Arabic-track player sees the site in Arabic, right to left ----------
     T(en, ar) picks the text for the current player; static HTML carries data-ar (inner HTML),
     data-ar-label (aria-label + title) and data-ar-ph (placeholder), swapped in by applyLang(). */
  const LANG_OVR = (/[#&]lang=(ar|en)\b/.exec(location.hash) || [])[1];   // owner preview links can force a language: #preview=M1.1&lang=ar
  /* a subject taught in Arabic on both tracks (Studies) is shown fully in Arabic, right to left, to the Languages track too */
  const arSubject = () => { try { const s = subjectById(subjectId()); return !!(s && s.lang && s.lang.lang === 'ar' && s.lang.ar === 'ar'); } catch (e) { return false; } };
  const enSubject = () => { try { const s = subjectById(subjectId()); return !!(s && s.lang && s.lang.lang === 'en' && s.lang.ar === 'en'); } catch (e) { return false; } };   // English: English only on both tracks
  const isAr = () => (LANG_OVR ? LANG_OVR === 'ar' : (enSubject() ? false : ((player() || {}).track === 'ar' || arSubject())));
  const T = (en, ar) => (isAr() && ar != null ? ar : en), T0 = T;
  const chTitle = c => (c ? (isAr() && c.titleAr) || c.title : '');
  const RTL_CSS = `
html[dir=rtl] body{font-family:"Cairo","Nunito",system-ui,-apple-system,"Segoe UI",sans-serif}
html[dir=rtl] .opt,html[dir=rtl] .choice,html[dir=rtl] .lvlbox,html[dir=rtl] .ch,html[dir=rtl] .coachCard{text-align:right}
html[dir=rtl] .opt .num{margin-left:0;margin-right:auto}
html[dir=rtl] .story{border-left:0;border-right:6px solid #9fdcc4}
html[dir=rtl] .badge,html[dir=rtl] .colhead,html[dir=rtl] .banner small,html[dir=rtl] .you{text-transform:none;letter-spacing:0}
html[dir=rtl] .float{right:auto;left:10px}
html[dir=rtl] .timer span{right:auto;left:8px}`;
  /* the owner signed in on admin.html on this device (kept 30 days): unlocks quiz.html#preview */
  const OWNER_KEY = 'si.owner';
  function isOwner() { try { return +localStorage.getItem(OWNER_KEY) > Date.now(); } catch (e) { return false; } }
  function setOwner(v) { try { if (v) { localStorage.setItem(OWNER_KEY, String(Date.now() + 30 * 864e5)); localStorage.setItem('si.notrack', '1'); } else localStorage.removeItem(OWNER_KEY); } catch (e) {} }   // the owner's device stays out of the statistics even after signing out
  function applyLang() {
    const h = document.documentElement;
    if (!isAr() || h.hasAttribute('data-bilingual')) return;   // the home page stays bilingual
    h.lang = 'ar'; h.dir = 'rtl'; h.classList.add('ar-track');
    if (!document.getElementById('rtlCss')) { const st = document.createElement('style'); st.id = 'rtlCss'; st.textContent = RTL_CSS; document.head.appendChild(st); }
    document.querySelectorAll('[data-ar]').forEach(e => { e.innerHTML = e.dataset.ar; });
    document.querySelectorAll('[data-ar-label]').forEach(e => { e.setAttribute('aria-label', e.dataset.arLabel); if (e.hasAttribute('title')) e.title = e.dataset.arLabel; });
    document.querySelectorAll('[data-ar-ph]').forEach(e => { e.placeholder = e.dataset.arPh; });
  }
  /* boy or girl: Reesho talks to each child the right way ("يا بطل" / "يا بطلة") */
  const gender = () => ((player() || {}).g || '');
  const G = (m, f) => (gender() === 'f' ? f : m);
  function setGender(g) { store.update(s => { const p = (s.players || {})[s.current]; if (p) p.g = g === 'f' ? 'f' : 'm'; }); }
  /* how long since this player was last here: decides Reesho's greeting */
  function visit() {
    const p = player(); if (!p) return { kind: 'hello', days: 0 };
    const t = today(), days = p.seen ? Math.max(0, dayDiff(p.seen, t)) : -1;
    store.update(s => { const q = (s.players || {})[s.current]; if (q) q.seen = t; });
    return { kind: days < 0 ? 'intro' : days === 0 ? 'hello' : days === 1 ? 'back' : days < 7 ? 'miss' : 'missbig', days };
  }
  /* ---------- guest play (4 Dec 2026): a visitor from a lesson page plays at once, without the sign-up steps ----------
     The guest is a normal player marked guest:1 and called «بطل» (Reesho says «أهلًا يا بطل»). No recovery code, no stars list
     until the child saves a name (saveGuest) at the end of the round or on the home page. */
  const GUEST_NAME = 'بطل';
  function guestFor(grade, track) {
    const s = store.load(), ps = s.players || {};
    const cur = ps[s.current];
    if (cur && (cur.grade || 'g5') === grade) return player();                       // the child who is already playing
    const same = Object.keys(ps).find(id => (ps[id].grade || 'g5') === grade && !ps[id].guest) || Object.keys(ps).find(id => (ps[id].grade || 'g5') === grade);
    if (same) return usePlayer(same);
    const id = rid();
    store.update(t => { t.players = t.players || {}; t.players[id] = { name: GUEST_NAME, grade, track: track || 'ar', g: '', guest: 1 }; t.current = id; });
    return player();
  }
  function saveGuest(raw, g, pid) {
    const st0 = store.load(), id0 = pid || st0.current, me = (st0.players || {})[id0];
    if (!me) return { ok: false, msg: '' };
    const r = checkName(raw); if (!r.ok) return r;
    if (Object.entries(players()).some(([id, q]) => id !== id0 && String(q.name || '').trim() === r.name)) return { ok: false, msg: 'Another player on this device already has this name. Add a letter or your family name.\nفيه لاعب تاني على الجهاز ده بنفس الاسم. زوّد حرف أو اسم العيلة' };
    store.update(s => {
      const q = (s.players || {})[id0]; if (!q) return;
      q.name = r.name; if (g) q.g = g === 'f' ? 'f' : 'm'; delete q.guest; q.dirty = 1; q.dv = (q.dv || 0) + 1;
      s.profiles = s.profiles || {}; const pr = s.profiles[id0] = s.profiles[id0] || {}; pr.nm = { n: r.name, at: Date.now() };
    });
    try { ga('guest_saved', {}); } catch (e) {}
    try { if (id0 === st0.current) { sync.dirty(); LB.submitWeek().catch(() => {}); } } catch (e) {}
    return { ok: true, name: r.name };
  }
  const isGuest = () => !!(player() || {}).guest;
  /* ---------- the name is a must (owner, 5 Dec 2026) ----------
     A guest plays ONE round of questions without a name (quiz.html asks for it at the end and shows nothing else until it is
     saved). Every other page (kit games, adventures, «اتحدى صاحبك» duel.html, champions, wardrobe, parent page…) asks for the
     name first, and once the guest has finished a round, every page asks (the home page has its own name step). */
  const GATE_FREE = ['index.html', 'admin.html', 'progress.html', 'reviews.html', 'contact.html', 'guide.html', 'subscribe.html'];
  const GATE_FIRST = ['chapters.html', 'map.html', 'quiz.html', 'play.html'];   // open to a guest until the first round ends
  function guestPlayed() { const pr = prof(); return (pr.xp || 0) > 0 || (pr.log || []).length > 0; }
  function guestGate() {
    const p = player(); if (!p || !p.guest) return;
    let page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (!/\.html$/.test(page)) page += '.html';   // Cloudflare serves /chapters without .html (owner, 19 Dec 2026)
    if (GATE_FREE.includes(page) || (GATE_FIRST.includes(page) && !guestPlayed())) return;
    if (document.getElementById('siGate')) return;
    codeCss();
    const o = document.createElement('div');
    o.id = 'siGate'; o.className = 'rt-ov'; o.style.zIndex = '9999'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    if (isAr()) o.dir = 'rtl';
    const back = true;   // «رجوع» always leaves to the home page, where the name can be written or another player chosen (owner, 19 Dec 2026)
    o.innerHTML = `<div class="rt-p" style="text-align:center"><img src="assets/parrot_wave.png" alt="" style="width:86px;height:auto">
      <h2 style="margin:4px 0 6px;font-size:20px">✍️ ${T('Write your name to go on', 'سجّل اسمك علشان تكمّل')}</h2>
      <p style="margin:6px 0 10px;line-height:1.6">${T('Your points stay with you. After that the games, Challenge a friend and Motafawek Stars are open.', 'نقاطك هتفضل معاك. بعد التسجيل الألعاب و«اتحدى صاحبك» ونجوم متفوّق هتفتح لك.')}</p>
      <div class="si-acts" style="justify-content:center"><button class="btn" type="button" data-gp="m">👦 ${T('Boy', 'ولد')}</button><button class="btn" type="button" data-gp="f">👧 ${T('Girl', 'بنت')}</button></div>
      <input class="rt-in" type="text" dir="auto" maxlength="14" autocomplete="given-name" placeholder="${T('First name', 'الاسم الأول')}" aria-label="${T('First name', 'الاسم الأول')}" style="margin-top:10px">
      <p class="si-nmsg" role="alert" style="min-height:1.4em;margin:8px 0;color:#c2410c;font-weight:800;white-space:pre-line"></p>
      <div class="si-acts" style="justify-content:center">${back ? `<a class="btn" href="${HOME}" data-k="back">${T('Back', 'رجوع')}</a>` : ''}<button class="btn primary" type="button" data-k="ok">${T('Save', 'احفظ')}</button></div></div>`;
    document.body.appendChild(o);
    let g = '';
    const inp = o.querySelector('input'), msg = o.querySelector('.si-nmsg');
    const err = m => { msg.textContent = isAr() ? (m.split('\n')[1] || m) : m.split('\n')[0]; sfx.tick(); };
    o.querySelectorAll('[data-gp]').forEach(b => b.onclick = () => { g = b.dataset.gp; sfx.tick(); o.querySelectorAll('[data-gp]').forEach(x => { x.setAttribute('aria-pressed', String(x === b)); x.classList.toggle('primary', x === b); }); inp.focus(); });
    const save = () => {
      if (!g) return err('Tap boy or girl first\nاختار ولد أو بنت الأول');
      const r = saveGuest(inp.value, g); if (!r.ok) return err(r.msg || '');
      try { ga('guest_gate_saved', { page }); } catch (e) {}
      o.remove(); location.reload();
    };
    o.querySelector('[data-k="ok"]').onclick = save;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') save(); });
    try { ga('guest_gate_shown', { page }); } catch (e) {}
  }
  function usePlayer(id) { store.update(s => { if ((s.players || {})[id]) s.current = id; }); return player(); }
  function requirePlayer() { const p = player(); if (!p || !p.name) { location.href = HOME; return null; } return p; }
  /* per-player progress shared by all chapters: xp, daily streak, the chapter being played (cur) */
  function prof() { const s = store.load(); return ((s.profiles || {})[s.current]) || {}; }
  function updateProf(fn) { store.update(s => { s.profiles = s.profiles || {}; const p = s.profiles[s.current] = s.profiles[s.current] || {}; fn(p); const q = (s.players || {})[s.current]; if (q) { q.dirty = q.dirty || 2; q.dv = (q.dv || 0) + 1; } }); return prof(); }

  /* ---------- chapters (the list lives in chapters.js) ----------
     Each chapter keeps its own progress in profile.ch[chapterId]:
     quest and game (best, stars, plays), cards (review schedule), lastVar (last phrasing), dailyLast */
  /* grades: a player belongs to one grade (chosen on the home page) and sees that grade's chapters and tests only.
     A chapter or test without `grade` in chapters.js belongs to Grade 5, the first grade the site had. */
  const GRADES = { g3: ['Grade 3', 'الصف الثالث'], g4: ['Grade 4', 'الصف الرابع'], g5: ['Grade 5', 'الصف الخامس'], g6: ['Grade 6', 'الصف السادس'], p1: ['Prep 1', 'الصف الأول الإعدادي'], p2: ['Prep 2', 'الصف الثاني الإعدادي'], p3: ['Prep 3', 'الصف الثالث الإعدادي'] };
  const grade = () => ((player() || {}).grade || 'g5');
  const chGrade = c => (c && c.grade) || 'g5';
  const gradeName = g => { const n = GRADES[g || grade()] || GRADES.g5; return T(n[0], n[1]); };
  /* the preparatory-stage books are made of units («الوحدة»), not chapters («الفصل»): the pages name them the way the book does.
     c = a chapter (its grade decides); without it the player's grade decides */
  const UNIT_GRADES = { p1: true, p2: true, p3: true };
  const isUnits = c => !!UNIT_GRADES[c ? chGrade(c) : grade()] || ['math', 'studies', 'english', 'arabic', 'islamic'].includes(c ? chSubject(c) : subjectId());   // the Math, Social Studies and English books are made of units («الوحدة») in every grade
  const chWord = c => (isUnits(c) ? T('Unit', 'الوحدة') : T('Chapter', 'الفصل'));
  const chWords = c => (isUnits(c) ? T('Units', 'الوحدات') : T('Chapters', 'الفصول'));
  /* c.review = the term review (all units of the term, owner 22 Dec 2026): a card after the last unit, never called «Unit 7» */
  const chLabel = c => (c && c.review ? T('Term Review', 'مراجعة الترم') : `${chWord(c)} ${c ? c.n || '' : ''}`);
  const questName = c => (c && c.review ? T('Review Quest', 'تحدي المراجعة') : isUnits(c) ? T('Unit Quest', 'تحدي الوحدة') : T('Chapter Quest', 'تحدي الفصل'));
  /* subjects (chapters.js: window.SUBJECTS). A chapter or test without `subject` belongs to Science, the first subject the site had.
     A subject's `lang` says which questions file each track reads: { lang: 'en', ar: 'ar' } (the default: Languages track English,
     Arabic track Arabic), { lang: 'ar', ar: 'ar' } for a subject taught in Arabic on both tracks, { lang: 'en', ar: 'en' } for English. */
  const subjects = () => (window.SUBJECTS || [{ id: 'science', title: 'Science', titleAr: 'العلوم', icon: '🔬' }]).filter(s => !s.hidden && (!s.grades || s.grades.includes(grade())));   // only the subjects the player's grade studies
  const subjectById = id => subjects().find(s => s.id === id) || (window.SUBJECTS || []).find(s => s.id === id) || null;
  const chSubject = c => (c && c.subject) || 'science';
  const FIRST_SUBJECT = { g3: 'math' };   // a grade whose first subject on the site is not Science opens on that subject
  const subjectId = () => { const id = prof().subj || (prof().cur ? chSubject(chapterById(prof().cur)) : FIRST_SUBJECT[grade()] || 'science');
    return subjects().some(s => s.id === id) ? id : (FIRST_SUBJECT[grade()] || (subjects()[0] || {}).id || 'science'); };   // a subject the grade does not study (e.g. Science in Grade 3) falls back
  const subject = () => subjectById(subjectId()) || subjects()[0];
  function setSubject(id) { if (subjectById(id)) updateProf(p => { p.subj = id; p.curAt = Date.now(); }); return subject(); }
  const subjectName = s => { s = s || subject(); return s ? T(s.title, s.titleAr) : ''; };
  /* the questions file this player reads for chapter c (null when there is none in that language) */
  const contentAr = c => { const L = (subjectById(chSubject(c)) || {}).lang; return L ? L[isAr() ? 'ar' : 'lang'] === 'ar' : isAr(); };
  const qFile = c => (c ? (sub.needs(c) ? null : c.vault ? (vault.has(c.id) ? 'vault:' + c.id : null) : (contentAr(c) ? c.questionsAr : c.questions) || null) : null);   // vault: a paid/closed review, open only on a device with a valid code
  const allChapters = () => window.CHAPTERS || [];
  const chapters = () => allChapters().filter(c => !c.examOnly && chGrade(c) === grade() && chSubject(c) === subjectId());   // examOnly = a monthly test's question bank, never shown as a unit
  const chapterById = id => allChapters().find(c => c.id === id) || null;
  const chapterId = () => prof().cur || null;
  const chapter = () => chapterById(chapterId());
  function setChapter(id) { const c = chapterById(id); if (c) updateProf(p => { p.cur = id; p.subj = chSubject(c); p.curAt = Date.now(); }); return chapter(); }
  /* pages inside a chapter call this; a game page passes its own chapter id */
  function requireChapter(id) {
    if (id) setChapter(id);
    const c = chapter();
    if (!chReady(c)) { location.href = CHAPTERS_PAGE; return null; }
    return c;
  }
  /* open for this player: marked ready, in the player's grade (the owner may look at every grade),
     and for the Arabic track it also needs its Arabic questions */
  function chReady(c) { return !!(c && c.ready && qFile(c) && (chGrade(c) === grade() || isOwner())); }   // a chapter opens only in a language it has questions for
  function chProf(id) { id = id || chapterId(); return ((prof().ch || {})[id]) || {}; }
  function updateChProf(fn, id) {
    id = id || chapterId(); if (!id) return {};
    updateProf(p => { p.ch = p.ch || {}; const c = p.ch[id] = p.ch[id] || {}; fn(c); });
    return chProf(id);
  }
  function chapterStars(id) {
    const c = chapterById(id) || {}, p = chProf(id);
    return { got: ((p.quest || {}).stars || 0) + ((p.game || {}).stars || 0), of: c.game ? 6 : 3 };
  }
  function applyTheme() {
    const c = chapter(); if (!c || !c.theme) return;
    Object.keys(c.theme).forEach(k => document.documentElement.style.setProperty('--' + k, c.theme[k]));
  }
  function loadQuestions() {
    const c = chapter();
    return new Promise((res, rej) => {
      const src = qFile(c);   // the file of the player's track (Arabic-track players get the Arabic file)
      if (!src) return rej(new Error('This chapter has no questions yet.'));
      window.IDEAS = undefined;
      if (c.vault) return loadIdeas(c).then(I => (I ? res(I) : rej(new Error('No questions in ' + src))), rej);
      const add = (file, ok, bad) => { const el = document.createElement('script'); el.src = vq(file); el.onload = ok; el.onerror = bad; document.head.appendChild(el); };
      const questions = () => add(src, () => (Array.isArray(window.IDEAS) ? res(window.IDEAS) : rej(new Error('No questions in ' + src))), () => rej(new Error('Could not load ' + src)));
      if (c.art && !window.CH_DIAGRAMS) add(c.art, questions, () => rej(new Error('Could not load ' + c.art)));   // the chapter's own tap pictures
      else questions();
    });
  }
  /* one chapter's ideas in the player's language (null when the chapter has no file for that language).
     Used by the Exam Hall, which mixes several chapters; the chapter's own drawings are loaded first. */
  const loaded = {};
  const addScript = file => new Promise((res, rej) => { const el = document.createElement('script'); el.src = vq(file); el.onload = res; el.onerror = () => rej(new Error('Could not load ' + file)); document.head.appendChild(el); });
  async function loadIdeas(c) {
    const src = qFile(c);
    if (!src) return null;
    if (c.art && !loaded[c.art]) { await addScript(c.art); loaded[c.art] = true; }
    window.IDEAS = undefined;
    if (c.vault) return (window.IDEAS = await vault.load(c.id));
    await addScript(src);
    return Array.isArray(window.IDEAS) ? window.IDEAS : null;
  }
  /* monthly tests (chapters.js: window.EXAMS). examParts: the chapters of a test that this player can be asked about */
  const exams = () => (window.EXAMS || []).filter(e => !e.off && (e.grade || 'g5') === grade() && chSubject(e) === subjectId());   // this grade's tests in the chosen subject
  /* a test opens for its own grade only (the owner may open every grade's test) */
  const examById = id => { const e = id ? (window.EXAMS || []).find(x => x.id === id && !x.off) : exams()[0]; return e && ((e.grade || 'g5') === grade() || isOwner()) ? e : null; };
  /* a part with track: 'ar' or 'lang' is used only for players of that track (the two tracks' monthly scopes can differ) */
  const examParts = ex => ((ex && ex.parts) || []).filter(p => !p.track || p.track === (((player() || {}).track) || 'lang')).map(p => Object.assign({}, p, { c: chapterById(p.ch) })).filter(p => p.c && qFile(p.c));
  /* what a test covers, for its card and its first page: "Chapters 1, 2, 3", or "Unit 1 · Lessons 1 to 3" for a test on part of one unit.
     Chapters the test only touches (max) are not named. */
  function examScope(ex, parts) {
    parts = (parts || examParts(ex)).filter(p => p.max == null);
    if (!parts.length) return '';
    if (ex.scope) return T(ex.scope, ex.scopeAr);
    if (parts.every(p => p.c.examOnly)) return T('The November syllabus', 'منهج شهر نوفمبر');   // a test's own question bank (not a unit): no unit number
    const c = parts[0].c;
    if (parts.length === 1 && parts[0].lessons) {
      const L = parts[0].lessons.slice().sort((a, b) => a - b), run = L.length > 1 && L[L.length - 1] - L[0] === L.length - 1;
      const span = run ? T(`Lessons ${L[0]} to ${L[L.length - 1]}`, `الدروس من ${L[0]} إلى ${L[L.length - 1]}`)
        : T(`Lesson${L.length > 1 ? 's' : ''} ${L.join(', ')}`, `${L.length > 1 ? 'الدروس' : 'الدرس'} ${L.join('، ')}`);
      return `${chLabel(c)} · ${span}`;
    }
    const names = parts.map(p => p.c.n).join(T(', ', '، '));
    return parts.length === 1 ? chLabel(c) : `${chWords(c)} ${names}`;
  }

  /* saves made before the site had several chapters all belong to Chapter 1: move them into ch.ch1 */
  (function migrate() {
    const s = store.load(); let changed = false;
    const best = (a, b) => { if (!a) return b; if (!b) return a; return Object.assign({}, a, b, { best: Math.max(a.best || 0, b.best || 0), stars: Math.max(a.stars || 0, b.stars || 0), plays: (a.plays || 0) + (b.plays || 0) }); };
    Object.keys(s.profiles || {}).forEach(k => {
      const p = s.profiles[k];
      if (!p || !(p.quest || p.arm || p.cards || p.lastVar || (p.daily && !p.ch))) return;
      p.ch = p.ch || {}; const c = p.ch.ch1 = p.ch.ch1 || {};
      if (p.quest) c.quest = best(c.quest, p.quest);
      if (p.arm) c.game = best(c.game, p.arm);
      if (p.cards) c.cards = Object.assign(c.cards || {}, p.cards);
      if (p.lastVar) c.lastVar = Object.assign(c.lastVar || {}, p.lastVar);
      if (p.daily && p.daily.last && !c.dailyLast) c.dailyLast = p.daily.last;
      delete p.quest; delete p.arm; delete p.cards; delete p.lastVar;
      if (!p.cur) p.cur = 'ch1';
      changed = true;
    });
    if (changed) store.save(s);
  })();

  /* names: first name or nickname, letters only, simple word filter */
  const BLOCK = ['stupid', 'idiot', 'dumb', 'fuck', 'shit', 'sex', 'kill', 'hate', 'حمار', 'غبي', 'غبية', 'كلب', 'زفت', 'وسخ', 'خول', 'شرموط', 'متخلف', 'حيوان', 'تافه'];
  function checkName(raw) {
    const n = String(raw || '').replace(/\s+/g, ' ').trim();
    if (n.length < 2) return { ok: false, msg: 'Write at least 2 letters.\nاكتب حرفين على الأقل' };
    if (n.length > 14) return { ok: false, msg: 'Use 14 letters or fewer.\nاستخدم 14 حرفًا أو أقل' };
    if (/[\p{N}]/u.test(n)) return { ok: false, digit: true, msg: 'No numbers in the name, letters only (e.g. Omar, not Omar2).\nمن غير أرقام في الاسم، حروف بس (مثلًا عمر مش عمر2)' };
    if (!/^[\p{L}\p{M} ]+$/u.test(n)) return { ok: false, msg: 'Use letters only.\nاستخدم الحروف فقط' };
    const low = n.toLowerCase();
    if (BLOCK.some(w => low.includes(w))) return { ok: false, msg: 'Please choose a kind name.\nاختر اسمًا لطيفًا' };
    return { ok: true, name: n };
  }
  /* 20 Nov 2026 (owner): a child may change the name later (e.g. a nickname → the real name). Points, levels and progress stay:
     everything is keyed by the player id / recovery code, never by the name, so two children called «خالد» never mix.
     The new name and its time go into the profile (nm: { n, at }) so the newest name wins on every device of the same code. */
  function renamePlayer(raw, pid) {   // pid: another player of this device (home page list); default the current one
    const r = checkName(raw); if (!r.ok) return r;
    const st0 = store.load(), id0 = pid || st0.current, me = (st0.players || {})[id0] ? Object.assign({ id: id0 }, st0.players[id0]) : null; if (!me) return { ok: false, msg: '' };
    if (r.name === me.name) return { ok: true, name: r.name, same: true };
    const clash = Object.entries(players()).some(([id, q]) => id !== me.id && String(q.name || '').trim() === r.name);
    if (clash) return { ok: false, msg: 'Another player on this device already has this name. Add a letter or your family name.\nفيه لاعب تاني على الجهاز ده بنفس الاسم. زوّد حرف أو اسم العيلة' };
    const old = me.name;
    store.update(s => {
      const q = (s.players || {})[id0]; if (!q) return;
      q.name = r.name; delete q.guest; q.dirty = 1; q.dv = (q.dv || 0) + 1;
      s.profiles = s.profiles || {}; const pr = s.profiles[id0] = s.profiles[id0] || {};
      pr.nm = { n: r.name, at: Date.now() };
      Object.values(s.board || {}).forEach(b => Object.values(b || {}).forEach(e => { if (e && e.name === old) e.name = r.name; }));   // this device's copy of the stars list
    });
    try { if (id0 === st0.current) sync.dirty(); } catch (e) {}   // another player's new name is sent when that player plays next
    try { ga('name_change', {}); } catch (e) {}
    return { ok: true, name: r.name };
  }

  /* ---------- XP and levels ---------- */
  /* level names are general on purpose: XP is shared by every chapter (and later every subject), so a name must fit them all.
     Arabic names come as [boy, girl]. */
  const LEVELS = [[0, 'Rookie'], [300, 'Explorer'], [800, 'Thinker'], [1500, 'Star'], [2500, 'Champion'], [4000, 'Legend']];
  const LEVELS_AR = [['مبتدئ', 'مبتدئة'], ['مستكشف', 'مستكشفة'], ['مفكّر', 'مفكّرة'], ['نجم', 'نجمة'], ['بطل', 'بطلة'], ['متفوّق', 'متفوّقة']];
  function levelInfo(xp) {
    let i = 0; LEVELS.forEach((l, k) => { if (xp >= l[0]) i = k; });
    const nxt = LEVELS[i + 1], nm = k => T(LEVELS[k][1], G(LEVELS_AR[k][0], LEVELS_AR[k][1]));
    return { n: i + 1, title: nm(i), xp, from: LEVELS[i][0], to: nxt ? nxt[0] : null, pct: nxt ? (xp - LEVELS[i][0]) / (nxt[0] - LEVELS[i][0]) : 1, next: nxt ? nm(i + 1) : null };
  }
  const xp = () => prof().xp || 0;
  /* points reach the profile and «نجوم متفوّق» AS THEY ARE WON (owner, 6 Nov 2026: points came only at the end, so a child who
     left in the middle saw nothing on the board). bankXP(n) adds n now; the board gets the new total a few seconds later
     (one write for a burst of answers) and at once when the page is hidden or closed. At the end the page calls
     addXP(total, banked): only total − banked is added, but the result (level up, gems, gained) covers the whole activity. */
  /* «نجوم متفوّق» extras (7 Nov 2026): points this week (wkK = week key, wkB = XP when the week started) and points per subject (sx) */
  function noteGain(p, n, before) {
    if (!n) return;
    const k = weekKey();
    if (p.wkK !== k) { p.wkK = k; p.wkB = before; p.wr = 0; }
    else if (p.wr == null) p.wr = Math.min(Math.max(0, before - (p.wkB || 0)), RACE_DAY * weekDaysIn());   // first gain after the 6 Dec change
    const d = today(); if (p.wrD !== d) { p.wrD = d; p.wrN = 0; p.dx = 0; }
    p.dx = (p.dx || 0) + n;   // all the points won today (11 Dec 2026: shown beside the race so the child sees points above the daily limit)
    const add = Math.max(0, raceOfDay(p.dx) - (p.wrN || 0)); p.wrN = (p.wrN || 0) + add; p.wr = (p.wr || 0) + add;   // 15 Dec 2026: points above RACE_DAY count less (RACE_TIERS)
    p.lx = today();   // the last day the player earned points (the aquarium: a fish eats only on days its student plays)
    let s = 'science'; try { s = subjectId() || 'science'; } catch (e) {}
    p.sx = p.sx || {}; p.sx[s] = (p.sx[s] || 0) + n;
  }
  const weekXP = () => { const p = prof(); return p.wkK === weekKey() ? Math.max(0, (p.xp || 0) - (p.wkB || 0)) : 0; };
  /* weekly race «أسبوع صفّي / أسبوع الكل» (owner, 6 Dec 2026: one child played a whole day and nobody could catch him):
     only RACE_DAY points a day count in the race (p.wr = this week's race points, p.wrN = race points today); the rest still
     goes to the child's total XP, level and the Hall of fame. Before the change a child's race points = this week's XP, at most
     RACE_DAY for each day of the week so far. */
  const RACE_DAY = 500;
  /* 15 Dec 2026 (owner): above RACE_DAY a point still counts in the race, but less and less, so fewer children tie on 500 and
     the gaps stay small: 0-500 full, 500-1000 half, 1000-2000 a fifth, 2000-2500 a tenth, then nothing (at most RACE_MAX a day).
     Each tier: [points won today where it ends, share of a point]. «⭐ نقاطي» always gets every point. */
  const RACE_TIERS = [[500, 1], [1000, .5], [2000, .2], [2500, .1]];
  function raceOfDay(dx) {
    let r = 0, from = 0; dx = Math.max(0, dx || 0);
    for (const [to, k] of RACE_TIERS) { if (dx <= from) break; r += (Math.min(dx, to) - from) * k; from = to; }
    return r;
  }
  const RACE_MAX = raceOfDay(1e9);
  const raceRate = dx => { for (const [to, k] of RACE_TIERS) if ((dx || 0) < to) return k; return 0; };
  const weekDaysIn = () => Math.floor((Date.now() - new Date(weekKey() + 'T00:00:00')) / 864e5) + 1;
  const raceXP = () => { const p = prof(); if (p.wkK !== weekKey()) return 0; return Math.floor(p.wr != null ? p.wr : Math.min(weekXP(), RACE_DAY * weekDaysIn())); };
  const raceToday = () => { const p = prof(); return p.wrD === today() ? Math.floor(p.wrN || 0) : 0; };
  const pointsToday = () => { const p = prof(); return p.wrD === today() ? Math.floor(Math.max(p.dx || 0, p.wrN || 0)) : 0; };
  /* the child's two scores with the same names on every page (owner, 11 Dec 2026): «⭐ نقاطي» = all points (level, Hall of fame),
     «🏁 سباق الأسبوع» = at most RACE_DAY a day; «📅 النهارده» shows how today's points split between the two */
  const rateTxt = (k, l) => l === 'en' ? ({ .5: 'half', .2: 'a fifth', .1: 'a tenth' }[k] || 'in full') : ({ .5: 'بنص قيمتها', .2: 'بخُمس قيمتها', .1: 'بعُشر قيمتها' }[k] || 'كاملة');
  function scoreLines() {
    const all = xp(), race = raceXP(), day = pointsToday(), dr = raceToday(), extra = Math.max(0, day - dr);
    return {
      mine: T(`⭐ My points: ${all}`, `⭐ نقاطي: ${all}`),
      race: T(`🏁 Week race: ${race}`, `🏁 سباق الأسبوع: ${race}`),
      today: !day ? T(`📅 Today: no points yet (the first ${RACE_DAY} count fully in the race)`, `📅 النهارده: لسه مفيش نقاط (أول ${RACE_DAY} بتتحسب كاملة في السباق)`)
        : day <= RACE_DAY ? T(`📅 Today: ${day} points, ${dr} of ${RACE_DAY} in the race`, `📅 النهارده: ${day} نقطة، ${dr} من ${RACE_DAY} في السباق`)
        : dr >= RACE_MAX ? T(`📅 Today: ${day} points, ${dr} in the race (today's most) + the rest in My points`, `📅 النهارده: ${day} نقطة، منها ${dr} في السباق (أقصى النهارده) والباقي في «⭐ نقاطي»`)
        : T(`📅 Today: ${day} points, ${dr} in the race (now each point counts ${rateTxt(raceRate(day), 'en')})`, `📅 النهارده: ${day} نقطة، منها ${dr} في السباق (النقطة دلوقتي بتتحسب ${rateTxt(raceRate(day), 'ar')})`)
    };
  }
  /* the race boards moved to a new key on 6 Dec 2026 (the Friday that ends the week, still a date for the Firestore rules), so
     the old uncapped scores of that week are not on them; the rules only let a score go up */
  function raceKey(date = new Date()) { const d = new Date(weekKey(date) + 'T00:00:00'); d.setDate(d.getDate() + 6); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  /* a Boss question answered right (quiz.html) → the «صيّاد التحديات» badge */
  function countBoss() { updateProf(p => { p.boss = (p.boss || 0) + 1; }); }
  /* «صديق متفوّق» (owner, 20 Dec 2026): a day counts when the child finishes an activity that gives points; 6 different days
     in the same week (Saturday to Friday) earn the badge. p.wd = the last dates played (a list: sync joins the lists of two devices). */
  function markDay(p) { const t = today(), l = Array.isArray(p.wd) ? p.wd : []; if (l.indexOf(t) < 0) { l.push(t); l.sort(); } p.wd = l.slice(-14); }
  const FRIEND_DAYS = 6;
  function daysThisWeek() { const w = weekKey(), l = prof().wd; return Array.isArray(l) ? l.filter(d => d >= w && d <= today()).length : 0; }
  /* badges shown under the name on «نجوم متفوّق»: "fire:5,sub:math,boss:12,adv:3,full:4" */
  function badges() {
    const p = prof(), out = [], st = dailyState().streak;
    if (daysThisWeek() >= FRIEND_DAYS) out.push('friend:' + Math.min(7, daysThisWeek()));
    if (st >= 2) out.push('fire:' + st);
    const sx = Object.entries(p.sx || {}).sort((a, b) => b[1] - a[1]); if (sx[0] && sx[0][1] >= 150) out.push('sub:' + sx[0][0]);
    if ((p.boss || 0) >= 5) out.push('boss:' + p.boss);
    const ch = p.ch || {};
    const adv = (window.ADVENTURES || []).filter(a => { const v = (ch[a.ch] || {})[a.id]; return v && ((v.stars || []).some(x => x > 0) || (v.best || 0) > 0); }).length;
    if (adv >= 2) out.push('adv:' + adv);
    const full = Object.values(ch).filter(c => ((c || {}).quest || {}).stars >= 3).length; if (full >= 2) out.push('full:' + full);
    return out.join(',').slice(0, 80);
  }
  let lbTimer = null;
  const lbFlush = () => { if (!lbTimer) return; clearTimeout(lbTimer); lbTimer = null; LB.submitWeek().catch(() => {}); };
  /* the same activity (page + mode + chapter) finished again on the same day gives fewer points (owner, 8 Nov 2026), so the
     total grows by learning, not by replaying one easy quiz: 1st and 2nd time full points, 3rd half, 4th and after a quarter.
     The count goes up in addXP (end of the activity); bankXP during play uses the same rate, so addXP's «total − banked» matches. */
  const actKey = () => { let c = ''; try { c = chapterId() || ''; } catch (e) {} return location.pathname.split('/').pop() + (location.hash.split(/[=&.]/)[0] || '') + ':' + c; };
  const playsToday = p => { const r = p.rp || {}; return r.d === today() ? (r.k || {})[actKey()] || 0 : 0; };
  /* 6 Dec 2026 (owner): 1st time full points, 2nd time half, 3rd and after a fifth. The play is counted at its FIRST point
     (bankXP) so leaving before the end and starting again does not reset it; addXP counts only plays that banked nothing. */
  const RATES = [1, .5, .2], sessRate = {};
  const repeatRate = (p = prof()) => { const k = actKey(); return sessRate[k] != null ? sessRate[k] : RATES[Math.min(playsToday(p), 2)]; };
  function countPlay(p) { const k = actKey(); if (sessRate[k] != null) return; sessRate[k] = RATES[Math.min(playsToday(p), 2)]; const r = p.rp && p.rp.d === today() ? p.rp : (p.rp = { d: today(), k: {} }); r.k[k] = (r.k[k] || 0) + 1; }
  function bankXP(n) {
    if (!n || n <= 0) return 0;
    let rate = 1; updateProf(p => { countPlay(p); rate = sessRate[actKey()]; });
    n = Math.max(0, Math.round(n * rate)); if (!n) return 0;
    updateProf(p => { const b = p.xp || 0; p.xp = b + n; noteGain(p, n, b); });
    clearTimeout(lbTimer); lbTimer = setTimeout(() => { lbTimer = null; LB.submitWeek().catch(() => {}); }, 4000);
    try { raceCapToast(); } catch (e) {}
    return n;
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') lbFlush(); });
  window.addEventListener('pagehide', lbFlush);
  /* ---------- for the parent page «متابعة ولي الأمر» (26 Nov 2026) ----------
     profile.log: the finished activities, newest last (at most LOG_MAX): { t, k, p, ch, sj, ex, m, of, ok, st, mis, x, w }
       k = quest | daily | review | mistakes | exam | game | play; p = page file; ch = chapter (null for a test); ex = test id;
       m/of = score or marks out of; ok = right first time; st = stars; mis = game mistakes; x = points; w = wrong items of a test ["ch:id.vi"].
     profile.miss: the questions answered wrong, { "ch:ideaId": { vi, n, ok, at, done, src, ex } }. A question is open while it has no
       `done` later than its last mistake (`at`); two right answers in a row (in any quiz, test or «راجع أخطائي») close it.
     Both travel inside the online progress file, so the parent page reads them with the recovery code. */
  const LOG_MAX = 150, MISS_MAX = 300;
  const pageFile = () => location.pathname.split('/').pop() || 'index.html';
  function logInto(p, e) {
    const c = e.ch ? chapterById(e.ch) : null;
    const out = Object.assign({ t: Date.now(), p: pageFile() }, e);
    if (!out.sj) out.sj = c ? chSubject(c) : e.ex ? chSubject((window.EXAMS || []).find(x => x.id === e.ex) || {}) : subjectId();
    Object.keys(out).forEach(k => { if (out[k] == null || out[k] === '') delete out[k]; });
    p.log = (p.log || []).concat(out).slice(-LOG_MAX);
    const cp = questPct(out); if (certLevel(cp)) { p.certs = p.certs || {}; const o = p.certs[out.ch]; if (!o || cp > (o.p || 0)) p.certs[out.ch] = { p: cp, t: out.t }; }
  }
  function noteAnswer(o) {
    if (!o || !o.ch || !o.id) return;
    const key = `${o.ch}:${String(o.id).split('.')[0]}`;
    updateProf(p => {
      const M = p.miss = p.miss || {}, m = M[key];
      if (!o.ok) {
        const x = M[key] = Object.assign({}, m || {}, { vi: o.vi || 0, n: ((m && m.n) || 0) + 1, ok: 0, at: Date.now(), src: o.src || 'quiz' });
        if (o.ex) x.ex = o.ex; else delete x.ex;
        const keys = Object.keys(M);
        if (keys.length > MISS_MAX) keys.sort((a, b) => (M[a].done ? 0 : 1) - (M[b].done ? 0 : 1) || (M[a].at || 0) - (M[b].at || 0)).slice(0, keys.length - MISS_MAX).forEach(k => delete M[k]);
      } else if (m && !(m.done > m.at)) {
        m.ok = (m.ok || 0) + 1;
        if (m.ok >= 2) m.done = Date.now();
      }
    });
  }
  /* the open mistakes of a profile (this player by default), newest first; filter(chapter, item) to narrow */
  function openMisses(pr, filter) {
    const M = (pr || prof()).miss || {};
    return Object.keys(M).filter(k => !(M[k].done > M[k].at)).map(k => Object.assign({ key: k, ch: k.split(':')[0], id: k.split(':')[1] }, M[k]))
      .filter(m => { const c = chapterById(m.ch); return c && (!filter || filter(c, m)); }).sort((a, b) => b.at - a.at);
  }
  const SITE = 'https://motafawek.com/';
  const parentLink = code => `${SITE}parent.html#c=${code}`;
  /* owner alert on Telegram (owner, 27 Nov 2026: tell me every time someone uses the parent service or a certificate).
     functions/api/notify.js sends it; live site only, never for the owner's own devices (trackingOff), once per kind+key per tab session. */
  function ownerPing(kind, o) {
    try {
      if (!/motafawek\.com$/.test(location.hostname) || trackingOff()) return;
      o = o || {}; const p = player() || {}, k = 'si.ping.' + kind + '.' + (o.key || '');
      try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
      fetch('/api/notify', { method: 'POST', headers: { 'content-type': 'application/json' }, keepalive: true,
        body: JSON.stringify({ kind, name: o.name || (prof().nm && prof().nm.n) || p.name || '', grade: o.grade || p.grade || '', info: o.info || '' }) }).catch(() => {});
    } catch (e) {}
  }
  function whatsapp(text) { const u = 'https://wa.me/?text=' + encodeURIComponent(text); try { window.open(u, '_blank', 'noopener'); } catch (e) { location.href = u; } }
  /* «أرسل تقريري لولي الأمر»: a ready WhatsApp message with the child's latest results and the parent page link (needs the recovery code) */
  function parentReport(extra) {
    const p = player() || {}, code = sync.code(); if (!code) return false;
    const girl = gender() === 'f', nm = (prof().nm && prof().nm.n) || p.name || '';
    const lines = [`📊 ${girl ? 'تقرير بنتك' : 'تقرير ابنك'} ${nm} على متفوّق`];
    if (extra) lines.push(extra);
    const open = openMisses(null, c => chGrade(c) === grade()).length;
    if (open) lines.push(`📝 أسئلة ${girl ? 'غلطت' : 'غلط'} فيها ومحتاجة مراجعة: ${open}`);
    lines.push(girl ? 'تابع نشاطها ونتائجها والأسئلة اللي غلطت فيها من هنا:' : 'تابع نشاطه ونتائجه والأسئلة اللي غلط فيها من هنا:', parentLink(code));
    whatsapp(lines.join('\n'));
    ga('parent_share', { from: pageFile() });
    ownerPing('parent_share', { info: extra, key: extra });
    try { localStorage.removeItem('si.lastExam.' + p.id); } catch (e) {}
    return true;
  }
  const formalPage = () => /\/quiz(\.html)?$/.test(location.pathname) && /^#exam\b/.test(location.hash);   // tests and the final review: formal Arabic only (owner, 22 Dec 2026)
  /* the button for a results panel: parentBtn(extraLine) in the panel, then wireParent(panel) */
  const parentBtn = extra => sync.code() ? `<button class="btn" type="button" data-parent="${esc(extra || '')}" style="background:#25d366;color:#fff;box-shadow:0 4px 0 #1a9e4b;margin:6px auto 2px">🟢 ${T('Send my results to my parent (WhatsApp)', formalPage() ? G('أرسل نتيجتك إلى والدك أو والدتك (واتساب)', 'أرسلي نتيجتك إلى والدك أو والدتك (واتساب)') : G('ابعت نتيجتك لبابا أو ماما (واتساب)', 'ابعتي نتيجتك لبابا أو ماما (واتساب)'))}</button>` : '';
  function wireParent(root) { root && root.querySelectorAll('[data-parent]').forEach(b => { b.onclick = () => { sfx.tick(); parentReport(b.dataset.parent || ''); }; }); }

  /* addXP(n, banked, info): info describes the finished activity for the parent page (log below); pages that pass none are logged as 'play' with the page name */
  function addXP(n, banked = 0, info) {
    banked = Math.max(0, Math.round(banked || 0));
    let rate = repeatRate(); if (!banked) updateProf(p => { countPlay(p); rate = sessRate[actKey()]; }); n = Math.max(0, Math.round((n || 0) * rate));
    let b = 0, a = 0; updateProf(p => {
      countPlay(p); if (n > 0) markDay(p); delete sessRate[actKey()]; a = p.xp || 0; const g = Math.max(0, n - banked); p.xp = a + g; noteGain(p, g, a); a = p.xp; b = Math.max(0, a - n);
      logInto(p, Object.assign({ k: 'play', ch: p.cur || null }, info || {}, { x: n })); });
    clearTimeout(lbTimer); lbTimer = null;
    sync.dirty(); LB.submitWeek().catch(() => {}).then(() => setTimeout(rankToast, 1200));
    if (rate < 1) setTimeout(() => repeatToast(rate), 300);
    setTimeout(() => { try { raceCapToast(); } catch (e) {} }, 900);
    return { before: levelInfo(b), after: levelInfo(a), gained: a - b, gems: Math.floor(a / GEM_XP) - Math.floor(b / GEM_XP), rate }; }


  /* the activity was played many times today: say why the points are fewer, and point to something new */
  function repeatToast(rate) {
    if (document.getElementById('si-rep')) return;
    const t = document.createElement('div'); t.id = 'si-rep';
    t.style.cssText = 'position:fixed;z-index:401;left:50%;transform:translateX(-50%);top:calc(14px + env(safe-area-inset-top,0px));max-width:min(92vw,460px);background:#fff8e6;color:#1f3d57;border:3px solid #f2b134;border-radius:18px;padding:10px 16px;font:800 14px/1.5 Cairo,Nunito,sans-serif;text-align:center;box-shadow:0 6px 18px rgba(31,61,87,.25);direction:' + (isAr() ? 'rtl' : 'ltr');
    t.textContent = T(`You already played this one today, so it gave ${rate === .5 ? 'half' : 'a fifth of'} the points. Try a new lesson or an adventure for full points! 🚀`,
      formalPage() ? G(`حللت هذا الاختبار من قبل اليوم، فحصلت على ${rate === .5 ? 'نصف' : 'خُمس'} النقاط فقط. جرّب درسًا جديدًا للحصول على النقاط كاملة! 🚀`, `حللتِ هذا الاختبار من قبل اليوم، فحصلتِ على ${rate === .5 ? 'نصف' : 'خُمس'} النقاط فقط. جرّبي درسًا جديدًا للحصول على النقاط كاملة! 🚀`) : G(`لعبت النشاط ده قبل كده النهارده، فأخدت ${rate === .5 ? 'نص' : 'خُمس'} النقاط بس. جرّب درس جديد أو مغامرة وخد النقاط كاملة! 🚀`, `لعبتي النشاط ده قبل كده النهارده، فأخدتي ${rate === .5 ? 'نص' : 'خُمس'} النقاط بس. جرّبي درس جديد أو مغامرة وخدي النقاط كاملة! 🚀`));
    document.body.appendChild(t); setTimeout(() => t.remove(), 7000);
  }  /* once a day, when the child reaches the race's daily limit: the points still count for the level and the Hall of fame */
  function raceCapToast() {
    const p = player(); if (!p || raceToday() < RACE_DAY) return;
    const k = 'si.racecap.' + p.id; try { if (localStorage.getItem(k) === today()) return; localStorage.setItem(k, today()); } catch (e) { return; }
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed;z-index:401;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));max-width:min(92vw,460px);background:#fff8e6;color:#1f3d57;border:3px solid #f2b134;border-radius:18px;padding:10px 16px;font:800 14px/1.5 Cairo,Nunito,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(31,61,87,.25)';
    t.textContent = T(`Great day! You reached today's ${RACE_DAY} race points 🎯 Keep playing: from now on each point counts half in the race, and fully in ⭐ My points.`,
      formalPage() ? G(`أحسنت! أكملت هدف اليوم: ${RACE_DAY} نقطة في السباق 🎯 تُحسب النقاط التالية في السباق بنصف قيمتها، وكاملة في «⭐ نقاطي».`, `أحسنتِ! أكملتِ هدف اليوم: ${RACE_DAY} نقطة في السباق 🎯 تُحسب النقاط التالية في السباق بنصف قيمتها، وكاملة في «⭐ نقاطي».`) : G(`برافو! كمّلت هدف النهارده: ${RACE_DAY} نقطة في السباق 🎯 كمّل لعب: النقط الجاية بتتحسب في السباق بنص قيمتها، وكاملة في «⭐ نقاطي».`, `برافو! كمّلتي هدف النهارده: ${RACE_DAY} نقطة في السباق 🎯 كمّلي لعب: النقط الجاية بتتحسب في السباق بنص قيمتها، وكاملة في «⭐ نقاطي».`));
    document.body.appendChild(t); setTimeout(() => t.remove(), 8000);
  }

  /* after any game that gives points: a small note with the child's place in «نجوم متفوّق», unless the page shows it itself (quiz, kit games) */
  async function rankToast() {
    try {
      if (document.getElementById('rank') || document.getElementById('kitRank') || document.getElementById('si-rank')) return;
      const m = await LB.me(); if (!m || !m.rank) return;
      const t = document.createElement('a'); t.id = 'si-rank'; t.href = 'champions.html';
      t.style.cssText = 'position:fixed;z-index:400;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom,0px));background:#1f3d57;color:#fff;border:3px solid #f2b134;border-radius:999px;padding:9px 18px;font:900 16px Cairo,Nunito,sans-serif;text-decoration:none;box-shadow:0 6px 18px rgba(31,61,87,.35);white-space:nowrap';
      t.innerHTML = T(`⭐ Motafawek Stars: you are #${m.rank}`, `⭐ ترتيبك في نجوم متفوّق: #${m.rank}`);
      document.body.appendChild(t); setTimeout(() => t.remove(), 7000);
    } catch (e) {}
  }
  /* ---------- gems «جواهر» and Reesho's wardrobe ----------
     One gem for every GEM_XP points of XP. XP only grows, so the balance is floor(xp / GEM_XP) - spent: nothing extra is stored
     while earning, every activity that calls addXP pays gems, and players who already have XP start with their gems.
     profile.wardrobe = { spent, owned: [item ids], worn: { slot: item id } }. Gems are free to earn and never bought with money. */
  const GEM_XP = 5;
  const wardrobe = () => { const w = prof().wardrobe || {}; return { spent: w.spent || 0, owned: w.owned || [], worn: w.worn || {} }; };
  const gems = () => Math.max(0, Math.floor(xp() / GEM_XP) - wardrobe().spent);
  /* buy an item: id and price come from wardrobe.html's list; returns true when bought */
  function buyItem(id, price) {
    let ok = false;
    updateProf(p => {
      const w = p.wardrobe = p.wardrobe || {}; w.owned = w.owned || []; w.worn = w.worn || {}; w.spent = w.spent || 0;
      if (w.owned.includes(id) || price < 0 || Math.floor((p.xp || 0) / GEM_XP) - w.spent < price) return;
      w.spent += price; w.owned.push(id); ok = true;
    });
    if (ok) sync.dirty();
    return ok;
  }
  /* wear an owned item in its slot, or take the slot off with id = null */
  function wearItem(slot, id) {
    updateProf(p => { const w = p.wardrobe = p.wardrobe || {}; w.owned = w.owned || []; w.worn = w.worn || {}; if (!id) delete w.worn[slot]; else if (w.owned.includes(id)) w.worn[slot] = id; });
    return wardrobe().worn;
  }

  /* ---------- daily challenge streak ----------
     One streak for the player (any chapter's Daily 5 keeps it alive); "done today" is per chapter. */
  const pad = n => String(n).padStart(2, '0');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const dayDiff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  function dailyState() {
    const d = prof().daily || {}, t = today();
    const alive = !!d.last && (d.last === t || dayDiff(d.last, t) === 1);
    return { done: chProf().dailyLast === t, streak: alive ? (d.streak || 0) : 0 };
  }
  function completeDaily() {
    let st = 0;
    updateProf(p => { const d = p.daily || {}, t = today(); if (d.last !== t) { d.streak = d.last && dayDiff(d.last, t) === 1 ? (d.streak || 0) + 1 : 1; d.last = t; } p.daily = d; st = d.streak; });
    updateChProf(c => { c.dailyLast = today(); });
    return st;
  }

  /* ---------- week key (older boards; «نجوم متفوّق» is never reset) ---------- */
  function weekKey(date = new Date()) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() - ((d.getDay() + 1) % 7));          // back to Saturday
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  function weekEndsIn() {
    const now = new Date(), start = new Date(weekKey(now) + 'T00:00:00');
    const end = new Date(start); end.setDate(end.getDate() + 7);
    return end - now;
  }

  /* ---------- sound engine: one AudioContext for the effects and for Reesho's voice ---------- */
  const isMuted = () => !!store.load().muted;
  let ac = null, fxOut = null, voiceOut = null, talking = null;
  function audio() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      ac = new AC();
      fxOut = ac.createGain(); fxOut.connect(ac.destination);      // effects: levels below are set so that effect + voice never clip
      voiceOut = ac.createGain(); voiceOut.gain.value = .8; voiceOut.connect(ac.destination);
    }
    if (ac.state === 'suspended') { try { const r = ac.resume(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
    return ac;
  }
  function hush() {
    try { if (talking) talking.stop(); } catch (e) {} talking = null;
    try { Object.keys(els).forEach(id => els[id].pause()); } catch (e) {}
    try { speechSynthesis.cancel(); } catch (e) {}
  }
  const setMuted = v => { store.update(s => { s.muted = !!v; }); if (v) hush(); };

  /* one soft note: quick attack, bell-like decay; options: at (delay), d (length), v (volume),
     type, parts ([multiple, level] overtones), to (slide to this pitch), lp (low-pass cut-off) */
  function note(f, o = {}) {
    if (isMuted()) return;
    try {
      const a = audio(); if (!a) return;
      const d = o.d || .25, t = a.currentTime + (o.at || 0), g = a.createGain();
      const v = o.v || .1;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(v * .03, t + d); g.gain.linearRampToValueAtTime(0, t + d + .03);
      if (o.lp) { const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = o.lp; g.connect(lp); lp.connect(fxOut); } else g.connect(fxOut);
      (o.parts || [[1, 1]]).forEach(([mul, amp]) => {
        const osc = a.createOscillator(), pg = a.createGain();
        osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f * mul, t);
        if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to * mul, t + d);
        pg.gain.value = amp; osc.connect(pg); pg.connect(g); osc.start(t); osc.stop(t + d + .06);
      });
    } catch (e) {}
  }
  const CHIME = [[1, 1], [2, .35], [3, .12]];                 // warm bell: the note plus two quiet overtones
  const SOFT = [[1, 1], [2, .4], [3, .15]];                   // rounder, so low notes still sound on phone speakers
  const sfx = {
    ok() { note(784, { d: .25, v: .16, parts: CHIME }); note(1046.5, { d: .45, v: .18, parts: CHIME, at: .09 }); },                 // G5 up to C6
    bad() { note(329.6, { d: .22, v: .2, parts: SOFT, to: 294 }); note(261.6, { d: .38, v: .2, parts: SOFT, to: 233, at: .17 }); },   // two soft falling notes, no buzzer
    win() { [523.25, 659.25, 784, 1046.5].forEach((f, i) => note(f, { d: .3, v: .14, parts: CHIME, at: i * .1 })); [1046.5, 1318.5, 1568].forEach(f => note(f, { d: .9, v: .06, parts: CHIME, at: .42 })); },
    tick() { note(1400, { d: .06, v: .1 }); },
    beep() { note(988, { d: .12, v: .13, parts: [[1, 1], [2, .2]] }); },
    boss() { note(110, { d: .5, v: .3, to: 55 }); [146.83, 174.61, 220, 293.66].forEach((f, i) => note(f, { d: .32, v: .13, type: 'sawtooth', lp: 900, at: .05 + i * .15 })); },
    level() { [523.25, 659.25, 784].forEach((f, i) => note(f, { d: .18, v: .14, parts: CHIME, at: i * .09 })); [1046.5, 1318.5, 1568].forEach(f => note(f, { d: .8, v: .07, parts: CHIME, at: .3 })); }
  };

  /* ---------- Reesho's Arabic voice ----------
     Recorded clips live in assets/voice/<id>.mp3 and play through the same AudioContext as the
     effects, so one tap unlocks them all (phones block sound that does not follow a tap).
     A clip that is missing falls back to the device's Arabic text-to-speech, or stays silent.
     The rating clips (rate, better, thanks) are only ever played in Reesho's own recorded voice. */
  const VOICE = {
    ok: ['ok1', 'ok2', 'ok3', 'ok4', 'ok5', 'ok6', 'ok7', 'ok8'], bad: ['bad1', 'bad2', 'bad3', 'bad4'], streak: ['streak'], boss: ['boss'],
    box: ['box'], finish: ['finish'], hello: ['hello'], level: ['level'], champion: ['champion'],
    rate: ['rate'], better: ['better'], thanks: ['thanks'],
    intro: ['intro'], back: ['back'], miss: ['miss'], missbig: ['missbig'], bye: ['bye']
  };
  const VOICE_TEXT = {
    ok1: 'رائع!', ok2: 'ممتاز!', ok3: 'أحسنت!', ok4: 'عظيم!', ok5: 'برافو عليك!', ok6: 'يا سلام عليك!', ok7: 'شاطر!', ok8: 'كده تمام!',
    bad1: 'حاول مرة تانية', bad2: 'قربت! جرّب تاني', bad3: 'ولا يهمك، جرّب تاني', bad4: 'فكّر تاني براحتك',
    streak: 'ما شاء الله! إنت نار!', boss: 'استعد للتحدي الكبير!', box: 'مفاجأة!',
    finish: 'أحسنت يا بطل! خلّصت المهمة', hello: 'أهلًا يا بطل!', level: 'مبروك! طلعت مستوى جديد', champion: 'إنت من نجوم متفوّق!',
    rate: 'استنى يا بطل! قولّي رأيك في اللعبة', better: 'ولا يهمك! قولّي نضيف إيه علشان تبقى أحلى؟', thanks: 'شكرًا يا بطل! رأيك مهم عندي',
    intro: 'أهلًا يا بطل! أنا ريشو، صاحبك في متفوّق. هنلعب ونتعلم سوا. مستعد للمغامرة؟',
    back: 'أهلًا بيك تاني يا بطل! يلا نكمل', miss: 'وحشتني يا بطل! يلا نكمّل اللي بدأناه',
    missbig: 'أخيرًا شوفتك! وحشتني أوي أوي! يلا بينا', bye: 'باي يا بطل! هستناك بكرة عشان نكمّل سوا',
    /* girls: the same phrase in the feminine (file name ends in _f). A phrase that is the same for both has no _f. */
    ok3_f: 'عاش يا بطلة!', ok5_f: 'برافو عليكي!', ok6_f: 'يا سلام عليكي!', ok7_f: 'شاطرة!',
    bad1_f: 'حاولي تاني', bad2_f: 'هانت! مرة كمان', bad3_f: 'ولا يهمّك، حاولي مرة كمان', bad4_f: 'فكّري تاني براحتك',
    streak_f: 'ما شاء الله عليكي!', finish_f: 'عاش يا بطلة! خلّصتي المهمة', hello_f: 'أهلًا يا بطلة!',
    level_f: 'مبروك! طلعتي مستوى أعلى', champion_f: 'إنتي من البطلات!',
    rate_f: 'استنّي يا بطلة! إيه رايك في اللعبة؟', better_f: 'ولا يهمّك! عايزانا نضيف إيه؟', thanks_f: 'شكرًا يا بطلة! رايك يهمّني أوي',
    intro_f: 'أهلًا يا بطلة! أنا ريشو، صاحبك في متفوّق. هنلعب ونتعلم سوا. مستعدة للمغامرة؟',
    back_f: 'أهلًا بيكي تاني يا بطلة! يلا نكمل', miss_f: 'وحشتيني يا بطلة! يلا نكمّل اللي بدأناه',
    missbig_f: 'أخيرًا شوفتك! وحشتيني أوي أوي! يلا بينا', bye_f: 'باي يا بطلة! هستناكي بكرة عشان نكمّل سوا'
  };
  const NO_ROBOT = { rate: 1, better: 1, thanks: 1, intro: 1, back: 1, miss: 1, missbig: 1, bye: 1 };   // silent until the recorded clip is uploaded
  Object.keys(VOICE_TEXT).forEach(id => { if (/_f$/.test(id)) NO_ROBOT[id] = 1; });   // a girl never hears the boy's phrase or the robot voice
  const LEAD = { finish: .45, box: .45, level: .35, boss: .7, rate: .3, thanks: .3 };   // seconds Reesho waits so the effect is heard first (default .12)
  const clipsFor = () => Object.keys(VOICE_TEXT).filter(id => (/_f$/.test(id) ? gender() === 'f' : !(gender() === 'f' && VOICE_TEXT[id + '_f'])));   // only this child's versions
  const raw = {}, decoded = {}, bufs = {}, els = {}, missing = {}, lastId = {};
  let noFetch = location.protocol === 'file:', lastVoiceAt = 0;
  function arabicVoice() {
    try { return (speechSynthesis.getVoices() || []).find(v => /^ar/i.test(v.lang)) || null; } catch (e) { return null; }
  }
  try { speechSynthesis && speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', arabicVoice); } catch (e) {}
  const robot = id => { if (!NO_ROBOT[id]) speak(VOICE_TEXT[id]); };
  function speak(text) {
    try {
      const v = arabicVoice(); if (!v || !text) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 1.05; u.pitch = 1.5; u.volume = 1;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function fetchClip(id) {
    if (noFetch) return Promise.resolve(null);
    return raw[id] || (raw[id] = fetch(vq(`assets/voice/${id}.mp3`)).then(
      r => { if (!r.ok) { missing[id] = true; return null; } return r.arrayBuffer(); },
      () => { noFetch = true; return null; }));               // page opened from a file, or offline: use <audio> instead
  }
  function clip(id) {
    if (bufs[id]) return Promise.resolve(bufs[id]);
    return fetchClip(id).then(data => {
      const a = audio(); if (!data || !a) return null;
      return decoded[id] || (decoded[id] = new Promise(res => {
        try { const p = a.decodeAudioData(data, b => res(bufs[id] = b), () => { missing[id] = true; res(null); }); if (p && p.catch) p.catch(() => {}); }
        catch (e) { missing[id] = true; res(null); }
      }));
    });
  }
  function playBuffer(buf, lead, asked) {
    const a = audio(); if (!a) return;
    const go = () => {
      if (isMuted() || Date.now() - asked > 1500) return;      // too late to make sense
      try { if (talking) talking.stop(); } catch (e) {}
      const s = a.createBufferSource(); s.buffer = buf; s.connect(voiceOut);
      s.onended = () => { if (talking === s) talking = null; };
      s.start(a.currentTime + lead); talking = s;
    };
    if (a.state === 'running') return go();
    try { const r = a.resume(); if (r && r.then) r.then(go, () => {}); else go(); } catch (e) {}
  }
  function playElement(id) {
    let a = els[id];
    if (!a) { a = els[id] = new Audio(vq(`assets/voice/${id}.mp3`)); a.preload = 'auto'; a.addEventListener('error', () => { missing[id] = true; }); }
    try { a.currentTime = 0; } catch (e) {}
    const p = a.play();
    if (p && p.catch) p.catch(e => { if (e && e.name === 'NotAllowedError') return; missing[id] = true; robot(id); });
  }
  function pick(kind) {                                        // never the same phrase twice in a row
    const list = VOICE[kind]; let id;
    do { id = list[Math.floor(Math.random() * list.length)]; } while (list.length > 1 && id === lastId[kind]);
    return (lastId[kind] = id);
  }
  function voice(kind) {
    if (isMuted() || !VOICE[kind]) return;
    const now = Date.now(); if (now - lastVoiceAt < 700) return; lastVoiceAt = now;   // never talk over itself
    let id = pick(kind); const lead = LEAD[kind] || .12;
    if (gender() === 'f' && VOICE_TEXT[id + '_f']) id += '_f';   // the girl's version of a gendered phrase
    if (missing[id]) return robot(id);
    if (noFetch) return playElement(id);
    audio();                                                   // unlock inside the tap
    clip(id).then(buf => {
      if (buf) return playBuffer(buf, lead, now);
      if (Date.now() - now > 1500 || isMuted()) return;
      if (missing[id]) return robot(id);
      playElement(id);
    });
  }
  /* fetch the clips while the page is idle, decode them on the first tap or key press */
  window.addEventListener('load', () => setTimeout(() => clipsFor().forEach(fetchClip), 400));
  const prime = () => { if (!isMuted() && audio()) clipsFor().forEach(clip); };
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, prime, { once: true, passive: true, capture: true }));

  /* ---------- Reesho says hello and goodbye ----------
     greet(): after the child taps their name (so the voice may play). Kind from visit(): intro (first time),
     hello (same day), back (yesterday), miss (2-6 days), missbig (a week or more).
     bye(): the 👋 button. Browsers do not let a page talk when the tab is being closed, so goodbye is a button. */
  function greetText(kind, days) {
    const n = esc((player() || {}).name || ''), ar = isAr();
    const A = {
      intro: G(`أهلًا يا <b>${n}</b>! 👋 أنا <b>ريشو</b>، صاحبك في متفوّق. هنلعب ونتعلم سوا، وكل إجابة صح هتكسبك نجوم ونقط. جاهز للمغامرة؟`,
               `أهلًا يا <b>${n}</b>! 👋 أنا <b>ريشو</b>، صاحبك في متفوّق. هنلعب ونتعلم سوا، وكل إجابة صح هتكسبك نجوم ونقط. جاهزة للمغامرة؟`),
      hello: G(`أهلًا يا <b>${n}</b>! جاهز نكمل؟`, `أهلًا يا <b>${n}</b>! جاهزة نكمل؟`),
      back: G(`أهلًا بيك تاني يا <b>${n}</b>! 😊 مبسوط إنك رجعت النهارده.`, `أهلًا بيكي تاني يا <b>${n}</b>! 😊 مبسوط إنك رجعتي النهارده.`),
      miss: G(`وحشتني يا <b>${n}</b>! 🥰 بقالك ${days} أيام مجيتش. يلا نكمّل اللي بدأناه!`, `وحشتيني يا <b>${n}</b>! 🥰 بقالك ${days} أيام مجيتيش. يلا نكمّل اللي بدأناه!`),
      missbig: G(`أخيرًا رجعت يا <b>${n}</b>! 🎉 وحشتني أوي أوي، وكنت مستنيك. يلا بينا!`, `أخيرًا رجعتي يا <b>${n}</b>! 🎉 وحشتيني أوي أوي، وكنت مستنيكي. يلا بينا!`)
    };
    const E = {
      intro: `Hi <b>${n}</b>! 👋 I’m <b>Reesho</b>, your friend on Motafawek. We’ll play and learn together, and every right answer wins you stars and points. Ready for an adventure?`,
      hello: `Hi <b>${n}</b>! Ready to carry on?`,
      back: `Welcome back, <b>${n}</b>! 😊 Great to see you again today.`,
      miss: `I missed you, <b>${n}</b>! 🥰 It’s been ${days} days. Let’s pick up where we left off!`,
      missbig: `You’re back, <b>${n}</b>! 🎉 I missed you so much. Let’s go!`
    };
    return ar ? A[kind] : E[kind];
  }
  function popup(html) {
    const o = document.createElement('div'); o.className = 'overlay'; o.innerHTML = `<div class="panel" role="dialog" aria-modal="true" dir="${isAr() ? 'rtl' : 'ltr'}" style="font-family:${isAr() ? 'Cairo,Nunito' : 'Nunito,Cairo'},sans-serif">${html}</div>`;
    document.body.appendChild(o); return o;
  }
  function greet(v) {
    v = v || visit();
    const big = v.kind === 'intro' || v.kind === 'missbig';
    return new Promise(res => {
      const o = popup(`<img src="assets/parrot_${big ? 'celebrate' : 'wave'}.png" alt="" style="height:${big ? 170 : 140}px;width:auto">
        <p style="font-size:19px">${greetText(v.kind, v.days)}</p>
        <div class="acts"><button class="btn primary big" type="button">${T('Let’s go ▸', 'يلا بينا ◂')}</button></div>`);
      voice(v.kind);
      const go = () => { if (o.isConnected) { o.remove(); res(); } };
      o.querySelector('button').onclick = () => { sfx.tick(); go(); };
      o.querySelector('button').focus();
    });
  }
  function bye(home) {
    const n = esc((player() || {}).name || ''), st = dailyState().streak, ar = isAr();
    const txt = ar
      ? G(`باي يا <b>${n}</b>! 👋 النهارده اتعلمت حاجات حلوة. ارجع بكرة علشان خماسية اليوم ونكمل سوا!`, `باي يا <b>${n}</b>! 👋 النهارده اتعلمتي حاجات حلوة. ارجعي بكرة علشان خماسية اليوم ونكمل سوا!`)
        + (st ? G(` متنساش سلسلتك 🔥 ${st} يوم!`, ` متنسيش سلسلتك 🔥 ${st} يوم!`) : '')
      : `Bye, <b>${n}</b>! 👋 You learned great things today. Come back tomorrow for your Daily 5 and we’ll carry on together!` + (st ? ` Don’t lose your 🔥 ${st} day streak!` : '');
    const o = popup(`<img src="assets/parrot_wave.png" alt="" style="height:150px;width:auto"><p style="font-size:19px">${txt}</p>
      <div class="acts"><button class="btn primary" type="button" data-k="go">${T('Bye 👋', 'باي 👋')}</button><button class="btn" type="button" data-k="stay">${T('I’ll play a bit more', G('هكمّل شوية', 'هكمّل شوية'))}</button></div>`);
    o.querySelector('[data-k="stay"]').onclick = () => { sfx.tick(); o.remove(); };
    o.querySelector('[data-k="go"]').onclick = e => {
      e.currentTarget.disabled = true; voice('bye'); news.bye();
      setTimeout(() => { location.href = home || HOME; }, isMuted() ? 200 : 3500);   // let Reesho finish saying goodbye (about 3 s)
    };
  }

  /* ---------- «نجوم متفوّق» board: Firebase when configured, this device otherwise ---------- */
  const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
  /* «نجوم متفوّق» (owner, 6 Nov 2026): ONE permanent board for every student of every grade, subject and track, ranked by
     total points (XP). It is NEVER reset (owner: the list must always have students in it). Board id `all-time`.
     Every page posts the player's total once per visit, so anyone who has played shows up. Score capped at 100000 (rules). */
  const LB = {
    _db: undefined, _fs: null, base: FB, CAP: 100000,
    async ready() {
      if (this._db !== undefined) return this._db;
      const cfg = window.FIREBASE_CONFIG;
      if (!cfg || !cfg.projectId) return (this._db = null);
      try {
        const app = await import(FB + 'firebase-app.js'), fs = await import(FB + 'firebase-firestore.js');
        this._fs = fs; this._db = fs.getFirestore(app.initializeApp(cfg));
      } catch (e) { console.warn('Stars board is offline:', e); this._db = null; }
      return this._db;
    },
    board() { return 'all-time'; },
    weekPoints() { return Math.round(prof().xp || 0); },
    counts() { const p = player(); return !!(p && p.name && !p.guest && p.name.toLowerCase() !== 'admin'); },   // a guest joins the stars list once a name is saved   // the owner's own student players count too (owner, 6 Nov 2026)
    localRows() {
      const b = (store.load().board || {})[this.board()] || {};
      return Object.entries(b).map(([id, v]) => Object.assign({ id }, v)).sort((a, c) => c.score - a.score);
    },
    /* one entry per child: the recovery-code document id when the child has a code (same on every device, and what the
       owner's backfill in admin.html writes), else the local player id */
    async myId() { const p = player() || {}; try { if (p.code && window.crypto && crypto.subtle) return await sync.docId(p.code); } catch (e) {} return p.id; },
    async submitWeek() {
      if (!this.counts()) return { saved: false };
      const p = player(), score = Math.min(this.CAP, this.weekPoints()); if (!score) return { saved: false };
      const id = await this.myId();
      store.update(s => {
        s.board = s.board || {}; const k = this.board(); Object.keys(s.board).filter(x => x !== k).forEach(x => delete s.board[x]);
        const b = s.board[k] = s.board[k] || {};
        if (!b[id] || b[id].score < score) b[id] = { name: p.name, score };
      });
      const db = await this.ready(); if (!db) return { saved: true, online: false };
      const fs = this._fs, ref = fs.doc(db, 'boards', this.board(), 'scores', id);
      try {
        const snap = await fs.getDoc(ref);
        if (!snap.exists() || snap.data().score < score) { await fs.setDoc(ref, { name: p.name, score, at: fs.serverTimestamp() }); this._actPatch(id, p.name, score); }
        await this.extras(id, p, score).catch(e => console.warn('Stars extras:', e));
        return { saved: true, online: true };
      } catch (e) { console.warn(e); return { saved: true, online: false }; }
    },
    submit() { return this.submitWeek(); },   // older callers
    /* 7 Nov 2026: the same total on the child's grade board (grades/{grade}/scores), this week's points on the week board
       (weeks/{weekKey}/scores) and a public card (cards/{id}: grade, gender, streak, level, badges). These collections need
       their own Firestore rules; until they are published the writes fail quietly and the page hides what has no data. */
    async extras(id, p, score) {
      const db = this._db, fs = this._fs; if (!db) return;
      const up = async (ref, sc) => { if (!sc) return; const sn = await fs.getDoc(ref); if (!sn.exists() || sn.data().score < sc) await fs.setDoc(ref, { name: p.name, score: sc, at: fs.serverTimestamp() }); };
      const g = p.grade || grade();
      await up(fs.doc(db, 'grades', g, 'scores', id), score).catch(e => console.warn(e));
      await up(fs.doc(db, 'weeks', raceKey(), 'scores', id), Math.min(this.CAP, raceXP())).catch(e => console.warn(e));
      await up(fs.doc(db, 'wgrades', raceKey() + '_' + g, 'scores', id), Math.min(this.CAP, raceXP())).catch(e => console.warn(e));   // 8 Nov 2026: this week, my grade only
      const card = { name: p.name, grade: g, g: p.g === 'f' ? 'f' : 'm', streak: dailyState().streak || 0, lvl: levelInfo(score).n, bdg: badges() };
      const key = 'si.card.' + id, js = JSON.stringify(card);
      let same = false; try { same = sessionStorage.getItem(key) === js; } catch (e) {}
      if (!same) { await fs.setDoc(fs.doc(db, 'cards', id), Object.assign(card, { at: fs.serverTimestamp() })); try { sessionStorage.setItem(key, js); } catch (e) {} }
    },
    /* which board: 'all' (never reset), 'grade' (the player's grade, total points), 'week' (points this week) */
    col(kind) {
      const db = this._db, fs = this._fs, p = player() || {};
      if (kind === 'grade') return fs.collection(db, 'grades', p.grade || grade(), 'scores');
      if (kind === 'week') return fs.collection(db, 'weeks', raceKey(), 'scores');
      if (kind === 'wgrade') return fs.collection(db, 'wgrades', raceKey() + '_' + (p.grade || grade()), 'scores');
      return fs.collection(db, 'boards', this.board(), 'scores');
    },
    /* «نجوم الأسبوع · صفّي» (owner, 8 Nov 2026): this week's points, my grade only. Until the wgrades rules are published (or
       while that board is still empty), it is built from the week board filtered by each child's public card grade. */
    async wgradeRows() {
      const db = await this.ready(); if (!db) return null;
      try {
        const fs = this._fs, ss = await fs.getDocs(fs.query(this.col('wgrade'), fs.orderBy('score', 'desc'), fs.limit(60)));
        if (ss.size) return { rows: ss.docs.map(d => Object.assign({ id: d.id }, d.data())) };
      } catch (e) { console.warn(e); }
      try {
        const fs = this._fs, ss = await fs.getDocs(fs.query(this.col('week'), fs.orderBy('score', 'desc'), fs.limit(80)));
        const rows = ss.docs.map(d => Object.assign({ id: d.id }, d.data())), cards = await this.cards(rows.map(r => r.id)), g = (player() || {}).grade || grade();
        return { rows: rows.filter(r => (cards[r.id] || {}).grade === g), fallback: true };
      } catch (e) { console.warn(e); return null; }
    },
    /* 15 Dec 2026 (owner's screenshot: «Bassil» and «Toti» twice): one child can have two entries, the old device id (before he
       got a recovery code, or a second device without a code) and the code id (32 hex). The rules forbid deleting, so the list
       hides them: a device-id row whose name matches a code-id row with at least its score, and a second row with the same name
       AND the same score. Equal scores: who reached it first ranks higher. */
    tidy(rows) {
      const ms = r => { const a = r.at; return a && a.toMillis ? a.toMillis() : a && a.seconds ? a.seconds * 1e3 : +a || 0; };
      const nm = r => String(r.name || '').trim().toLowerCase(), isCode = id => /^[0-9a-f]{32}$/.test(id || '');
      const out = [], best = {};
      rows.slice().sort((a, b) => b.score - a.score || ms(a) - ms(b)).forEach(r => { if (isCode(r.id)) best[nm(r)] = Math.max(best[nm(r)] || 0, r.score); });
      const seen = new Set();
      rows.slice().sort((a, b) => b.score - a.score || ms(a) - ms(b)).forEach(r => {
        const k = nm(r);
        if (!isCode(r.id) && best[k] != null && r.score <= best[k] && r.id !== this._myId) return;
        if (seen.has(k + '|' + r.score)) return;
        seen.add(k + '|' + r.score); out.push(r);
      });
      return out;
    },
    async topOf(kind = 'all', n = 10) {
      if (kind === 'all') return this.top(n);
      this._myId = await this.myId();
      if (kind === 'wgrade') { const r = await this.wgradeRows(); return r ? { online: true, rows: this.tidy(r.rows).slice(0, n), fallback: r.fallback } : { online: false, rows: [] }; }
      const db = await this.ready(); if (!db) return { online: false, rows: [] };
      try {
        const fs = this._fs, ss = await fs.getDocs(fs.query(this.col(kind), fs.orderBy('score', 'desc'), fs.limit(n + 15)));
        return { online: true, rows: this.tidy(ss.docs.map(d => Object.assign({ id: d.id }, d.data()))).slice(0, n) };
      } catch (e) { console.warn(e); return { online: true, rows: [], failed: true }; }
    },
    /* my place on a board, and the child just above me (to say how many points to pass him) */
    async meOf(kind = 'all') {
      const p = player(); if (!p || !this.counts()) return null;
      const db = await this.ready(); if (!db) return kind === 'all' ? this.me() : null;
      if (kind === 'all') { const m = await this.me(); return m ? Object.assign({ id: await this.myId() }, m) : null; }   // active students only (6 Dec 2026)
      if (kind === 'wgrade') {   // from the list (60 at most): rank, the two above and the two below me
        const r = await this.wgradeRows(), id = await this.myId(); if (!r) return null;
        const i = r.rows.findIndex(x => x.id === id); if (i < 0) return null;
        return { id, score: r.rows[i].score, rank: i + 1, above: r.rows[i - 1] || null, near: r.rows.slice(Math.max(0, i - 2), i + 3), online: true };
      }
      try {
        const fs = this._fs, col = this.col(kind), id = await this.myId();
        const snap = await fs.getDoc(fs.doc(col, id)); if (!snap.exists()) return null;
        const score = snap.data().score;
        const c = await fs.getCountFromServer(fs.query(col, fs.where('score', '>', score)));
        const ab = await fs.getDocs(fs.query(col, fs.where('score', '>', score), fs.orderBy('score', 'asc'), fs.limit(1)));
        const above = ab.docs[0] ? Object.assign({ id: ab.docs[0].id }, ab.docs[0].data()) : null;
        /* «منافسينك القريبين»: the two just above and the two just below me (8 Nov 2026) */
        let near = null;
        try {
          const up2 = await fs.getDocs(fs.query(col, fs.where('score', '>', score), fs.orderBy('score', 'asc'), fs.limit(2)));
          const dn2 = await fs.getDocs(fs.query(col, fs.where('score', '<', score), fs.orderBy('score', 'desc'), fs.limit(2)));
          const row = d => Object.assign({ id: d.id }, d.data());
          near = [...up2.docs.map(row).reverse(), Object.assign({ id }, snap.data()), ...dn2.docs.map(row)];
        } catch (e) { console.warn(e); }
        return { id, score, rank: c.data().count + 1, above, near, online: true };
      } catch (e) { console.warn(e); return kind === 'all' ? this.me() : null; }
    },
    /* students who earned points since `ms` (the board's `at` changes only when the score goes up), most points first */
    async activeSince(ms, n = 40) {
      const db = await this.ready(); if (!db) return { online: false, rows: this.localRows().slice(0, n) };
      try {
        const fs = this._fs, q = fs.query(fs.collection(db, 'boards', this.board(), 'scores'), fs.where('at', '>=', fs.Timestamp.fromMillis(ms)), fs.orderBy('at', 'desc'), fs.limit(n));
        const ss = await fs.getDocs(q);
        return { online: true, rows: ss.docs.map(d => Object.assign({ id: d.id }, d.data())).sort((a, b) => b.score - a.score) };
      } catch (e) { console.warn(e); return Object.assign(await this.top(n), { fallback: true }); }
    },
    async lastWeek() {
      const db = await this.ready(); if (!db) return null;
      try {
        const fs = this._fs, prev = new Date(Date.now() - 7 * 864e5), id = await this.myId();
        let s = await fs.getDoc(fs.doc(db, 'weeks', raceKey(prev), 'scores', id));
        if (!s.exists()) s = await fs.getDoc(fs.doc(db, 'weeks', weekKey(prev), 'scores', id));   // weeks before 6 Dec 2026
        return s.exists() ? s.data().score || 0 : 0;
      } catch (e) { console.warn(e); return null; }
    },
    async cards(ids) {
      const db = await this.ready(); if (!db) return {};
      const fs = this._fs, out = {};
      await Promise.all(ids.map(async id => { try { const s = await fs.getDoc(fs.doc(db, 'cards', id)); if (s.exists()) out[id] = s.data(); } catch (e) {} }));
      return out;
    },
    /* photos: a child's photo is shown to everybody only after the owner approves it in admin.html (status 'ok') */
    async photos(ids) {
      const db = await this.ready(); if (!db) return {};
      const fs = this._fs, out = {};
      await Promise.all(ids.map(async id => { try { const s = await fs.getDoc(fs.doc(db, 'photos', id)); const v = s.exists() && s.data(); if (v && v.status === 'ok' && /^data:image\/(jpeg|webp|png);base64,/.test(v.data || '')) out[id] = v.data; } catch (e) {} }));
      return out;
    },
    /* the child's own photo on this device (shown to him at once, before approval): localStorage si.photo.<player id> */
    myPhoto() { const p = player(); if (!p) return null; try { return JSON.parse(localStorage.getItem('si.photo.' + p.id)); } catch (e) { return null; } },
    async sendPhoto(data) {
      const p = player(); if (!p) return { ok: false };
      try { if (data) localStorage.setItem('si.photo.' + p.id, JSON.stringify({ data, st: 'pending' })); else localStorage.removeItem('si.photo.' + p.id); } catch (e) {}
      const db = await this.ready(); if (!db) return { ok: false };
      try {
        const fs = this._fs; await fs.setDoc(fs.doc(db, 'photos', await this.myId()), { name: p.name, data: data || '', status: 'pending', at: fs.serverTimestamp() });
        try { if (data) localStorage.setItem('si.photo.' + p.id, JSON.stringify({ data, st: 'pending', sent: 1 })); } catch (e) {}
        /* tell the owner on Telegram (Cloudflare Pages Function functions/api/notify.js; only on the live site) */
        if (data && /motafawek\.com$/.test(location.hostname)) fetch('/api/notify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: p.name }) }).catch(() => {});
        return { ok: true };
      }
      catch (e) { console.warn(e); return { ok: false, denied: e && e.code === 'permission-denied' }; }
    },
    /* a photo saved on the device while sending failed (e.g. before the rules were published) is sent again on the next page */
    async retryPhoto() { const m = this.myPhoto(); if (m && m.data && m.st === 'pending' && !m.sent) return this.sendPhoto(m.data); },
    /* after approval (ok) or refusal (no) the child can read the status of his own photo */
    async photoStatus() {
      const mine = this.myPhoto(); if (!mine || !mine.data) return null;
      const db = await this.ready(); if (!db) return mine.st;
      try {
        const fs = this._fs, s = await fs.getDoc(fs.doc(db, 'photos', await this.myId())), v = s.exists() && s.data();
        if (v && (v.status === 'ok' || v.status === 'no')) { mine.st = v.status; localStorage.setItem('si.photo.' + player().id, JSON.stringify(mine)); }
      } catch (e) {}   // pending documents are not readable: still waiting
      return mine.st;
    },
    /* everybody's points this week together (the team goal) */
    async weekTotal() {
      const db = await this.ready(); if (!db) return null;
      try { const fs = this._fs; const r = await fs.getAggregateFromServer(this.col('week'), { t: fs.sum('score') }); return r.data().t || 0; }
      catch (e) { console.warn(e); return null; }
    },
    badgeList(str, g) {
      const sub = id => { const s = (window.SUBJECTS || []).find(x => x.id === id); return s ? T(s.title, s.titleAr) : id; };
      return String(str || '').split(',').filter(Boolean).map(b => {
        const [k, v] = b.split(':'), n = +v || 0, f = g === 'f';
        if (k === 'fire') return { k, t: T(`🔥 ${n} days in a row`, n === 2 ? '🔥 يومين ورا بعض' : n <= 10 ? `🔥 ${n} أيام ورا بعض` : `🔥 ${n} يوم ورا بعض`) };
        if (k === 'friend') return { k, vip: 1, t: T('🤝 Motafawek Friend', f ? '🤝 صديقة متفوّق' : '🤝 صديق متفوّق') };
        if (k === 'sub') return { k, t: T(`🏆 ${sub(v)} champion`, `🏆 ${f ? 'بطلة' : 'بطل'} ${sub(v)}`) };
        if (k === 'boss') return { k, t: T('👑 Boss hunter', f ? '👑 صيّادة التحديات' : '👑 صيّاد التحديات') };
        if (k === 'adv') return { k, t: T(`🗺️ Adventurer ×${n}`, `🗺️ ${f ? 'مغامِرة' : 'مغامِر'} ×${n}`) };
        if (k === 'full') return { k, t: T(`⭐ 3 stars ×${n}`, `⭐ ٣ نجوم ×${n}`) };
        return null;
      }).filter(Boolean);
    },
    /* «لوحة الشرف» shows ACTIVE students only (owner, 6 Dec 2026: a leader who stopped playing a week ago discouraged the others):
       a student whose total has not gone up for ACTIVE_DAYS days leaves the list and «في القمة»; his points stay, and he comes
       back at once when he plays (`at` changes only when the score goes up). Ranks count active students only. */
    ACTIVE_DAYS: 3, _act: null,
    cutoff() { return Date.now() - this.ACTIVE_DAYS * 864e5; },
    /* 18 Dec 2026 (reads): one call reads up to 400 files and the memory cache died on every page change, so each home visit, map visit and
       finished game cost hundreds of reads (184,000 in 24 h against the free 50,000). The rows are now kept in localStorage and shared by all
       pages for `maxAge` (15 min by default; the Stars page asks for 5 min). A child's own new score is patched into the kept rows. */
    _actLoad(maxAge) {
      try {
        const c = JSON.parse(localStorage.getItem('si.act.v1') || 'null');
        if (c && c.b === this.board() && c.rows && Date.now() - c.t < maxAge) return c;
      } catch (e) {}
      return null;
    },
    _actSave(r) {
      try { localStorage.setItem('si.act.v1', JSON.stringify({ b: this.board(), t: Date.now(), rows: r.rows.map(x => ({ id: x.id, name: x.name, score: x.score, at: this._ms(x.at) })), full: r.full })); } catch (e) {}
    },
    _ms(a) { return a && a.toMillis ? a.toMillis() : a && a.seconds ? a.seconds * 1e3 : +a || 0; },
    _actPatch(id, name, score) {
      try {
        const c = JSON.parse(localStorage.getItem('si.act.v1') || 'null'); if (!c || !c.rows) return;
        const now = Date.now(), i = c.rows.findIndex(x => x.id === id);
        if (i >= 0) { c.rows[i].score = score; c.rows[i].at = now; c.rows[i].name = name; } else c.rows.push({ id, name, score, at: now });
        localStorage.setItem('si.act.v1', JSON.stringify(c));
      } catch (e) {}
      this._act = null;
    },
    async activeRows(maxAge = 15 * 60e3) {
      if (this._act && Date.now() - this._act.t < Math.min(maxAge, 120000)) return this._act.r;
      const kept = this._actLoad(maxAge);
      if (kept) { const r = { rows: kept.rows.slice().sort((a, b) => b.score - a.score), full: kept.full }; this._act = { t: kept.t, r }; return r; }
      const db = await this.ready(); if (!db) return null;
      try {
        const fs = this._fs, N = 400;
        const ss = await fs.getDocs(fs.query(fs.collection(db, 'boards', this.board(), 'scores'), fs.where('at', '>=', fs.Timestamp.fromMillis(this.cutoff())), fs.orderBy('at', 'desc'), fs.limit(N)));
        const r = { rows: ss.docs.map(d => Object.assign({ id: d.id }, d.data())).sort((a, b) => b.score - a.score), full: ss.size < N };
        this._act = { t: Date.now(), r }; this._actSave(r); return r;
      } catch (e) { console.warn(e); return null; }
    },
    /* the home page needs the leader only: the first few files by score, not the whole active list (5 reads instead of 400) */
    async leader() {
      const kept = this._actLoad(15 * 60e3);
      if (kept) { const t = this.tidy(kept.rows.slice().sort((a, b) => b.score - a.score)); return { online: true, rows: t.slice(0, 1) }; }
      const db = await this.ready(); if (!db) return { online: false, rows: [] };
      try {
        const fs = this._fs, ss = await fs.getDocs(fs.query(fs.collection(db, 'boards', this.board(), 'scores'), fs.orderBy('score', 'desc'), fs.limit(5)));
        const rows = ss.docs.map(d => Object.assign({ id: d.id }, d.data())), cut = this.cutoff();
        const act = rows.filter(r => this._ms(r.at) >= cut);
        return { online: true, rows: (act.length ? act : rows).slice(0, 1) };
      } catch (e) { console.warn(e); return { online: false, rows: [] }; }
    },
    async top(n = 10, maxAge) {
      const db = await this.ready();
      if (db) {
        this._myId = await this.myId();
        const a = await this.activeRows(maxAge); if (a) return { online: true, rows: this.tidy(a.rows).slice(0, n) };
        try {
          const fs = this._fs, q = fs.query(fs.collection(db, 'boards', this.board(), 'scores'), fs.orderBy('score', 'desc'), fs.limit(n + 15));
          const ss = await fs.getDocs(q);
          return { online: true, rows: this.tidy(ss.docs.map(d => Object.assign({ id: d.id }, d.data()))).slice(0, n) };
        } catch (e) { console.warn(e); }
      }
      return { online: false, rows: this.localRows().slice(0, n) };
    },
    async show(n = 10) { await this.submitWeek().catch(() => {}); return Object.assign(await this.top(n, 5 * 60e3), { last: false, myId: await this.myId() }); },   // post my total first, so I see myself
    async me() {
      const p = player(); if (!p || !this.counts()) return null;
      const db = await this.ready();
      if (db) {
        try {
          const fs = this._fs, col = fs.collection(db, 'boards', this.board(), 'scores');
          const snap = await fs.getDoc(fs.doc(col, await this.myId())); if (!snap.exists()) return null;
          const score = snap.data().score, at = snap.data().at, id = await this.myId();
          if (at && at.toMillis && at.toMillis() < this.cutoff()) return { score, rank: null, inactive: true, online: true };
          const a = await this.activeRows(), i = a ? a.rows.findIndex(r => r.id === id) : -1;
          if (i >= 0) return { score, rank: i + 1, online: true, above: a.rows[i - 1] || null, near: a.rows.slice(Math.max(0, i - 2), i + 3) };
          const c = await fs.getCountFromServer(fs.query(col, fs.where('score', '>', score)));
          return { score, rank: c.data().count + 1, online: true };
        } catch (e) { console.warn(e); }
      }
      const myId = await this.myId(), rows = this.localRows(), i = rows.findIndex(r => r.id === myId);
      return i < 0 ? null : { score: rows[i].score, rank: i + 1, online: false };
    }
  };
  /* every visit posts the player's total points once, so every student who has played is on the board */
  setTimeout(() => { try { if (sessionStorage.getItem('si.lbsent')) return; sessionStorage.setItem('si.lbsent', '1'); } catch (e) {} LB.submitWeek().catch(() => {}); }, 2500);
  setTimeout(() => { try { if (LB.counts()) LB.retryPhoto().catch(() => {}); } catch (e) {} }, 3500);


  /* ---------- progress saved online + recovery code «رمز الاستعادة» ----------
     The device save (localStorage si.v2) stays the main copy; each player is also mirrored to Firestore
     `progress/{id}`, where id = the first 32 hex letters of SHA-256("motafawek:" + code). The code
     (8 letters, shown as XXXX-XXXX) is the only key: rules allow `get` of one document, never `list`,
     so nobody can see another child's file without that child's code. The same code will open the
     parent page later (sync.fetch(code) reads a file without touching this device).
     Writes: once when a player gets a code, then once after each finished game, quest, Daily 5, review
     or exam (addXP marks the save dirty) and after a wardrobe purchase. A page opened with nothing new
     only reads, once per browser session, to pick up progress made on another device.
     Merge (local × server): numbers keep the higher value, lists are joined, dates keep the later one,
     Review cards keep the higher box, unfinished runs keep the newer one; XP adds what each side earned
     since the last sync. The current chapter/subject follow whichever side changed them last (curAt); worn items stay local.
     Any profile change marks the save to send: at once after a finished activity, otherwise on the next page
     opened or when the tab is hidden (so «Continue» on another device starts where the child stopped). */
  const CODE_ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';               // no 0/O, 1/I/L: easy to read aloud and copy
  const SYNC_SKIP_PAGES = /(^|\/)(admin|reviews|progress|parent)\.html$/;
  const sync = {
    _busy: null, _t: 0,
    enabled() {
      if (window.SI_SYNC_OFF) return false;
      if (window.SI_SYNC_FORCE) return true;
      return location.protocol === 'https:' && !/^(localhost|127\.)/.test(location.hostname) && !SYNC_SKIP_PAGES.test(location.pathname);
    },
    newCode() {
      const a = new Uint32Array(8); crypto.getRandomValues(a);
      return Array.from(a, n => CODE_ABC[n % CODE_ABC.length]).join('');
    },
    /* what a child types: spaces, dashes, lowercase and Arabic digits are fine */
    clean(raw) {
      return String(raw || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toUpperCase().replace(/[^0-9A-Z]/g, '');
    },
    valid(code) { return code.length === 8 && [...code].every(ch => CODE_ABC.includes(ch)); },
    show(code) { return code ? code.slice(0, 4) + '-' + code.slice(4) : ''; },
    async docId(code) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('motafawek:' + code));
      return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
    },
    async ref(code) {
      const db = await LB.ready(); if (!db || !(window.crypto && crypto.subtle)) return null;
      return LB._fs.doc(db, 'progress', await this.docId(code));
    },
    code() { return (player() || {}).code || ''; },
    /* ---- merge ---- */
    merge(L, S, baseXp) {
      L = L || {}; S = S || {};
      const out = mergeVal(L, S, '', '');
      const lx = L.xp || 0, sx = S.xp || 0, b = baseXp == null ? Math.min(lx, sx) : baseXp;
      out.xp = Math.max(lx, sx, sx + lx - b);
      pickWhere(out, L, S);
      return out;
    },
    pack(p, profile) { return { v: 1, name: (profile && profile.nm && profile.nm.n) || p.name, grade: p.grade || 'g5', track: p.track || 'lang', g: p.g || '', data: JSON.stringify(profile || {}) }; },
    unpack(d) { let prof = {}; try { prof = JSON.parse(d.data || '{}') || {}; } catch (e) {} return { name: d.name || '', grade: d.grade || 'g5', track: d.track || 'lang', g: d.g || '', prof }; },
    dirty() { store.update(s => { const p = (s.players || {})[s.current]; if (p) { p.dirty = 1; p.dv = (p.dv || 0) + 1; } }); this.soon(); },
    soon() { if (!this.enabled()) return; clearTimeout(this._t); this._t = setTimeout(() => this.run(), 400); },
    /* one sync of the current player: give a code if missing, read the server copy, merge, write only when something is new */
    run() {
      if (this._busy) return this._busy.then(() => this.run());
      const go = (async () => {
        const id = store.load().current, p = player();
        if (!p || !p.name || p.guest || p.name === 'Admin' || !this.enabled()) return { ok: false };   // a guest gets a code once a name is saved
        const db = await LB.ready(); if (!db || !(window.crypto && crypto.subtle)) return { ok: false };
        const fs = LB._fs, local = JSON.parse(JSON.stringify(prof())), dv0 = p.dv || 0;
        let code = p.code, merged = null, wrote = false;
        if (!code) {                                                  // first time: a new code and the whole device save
          for (let i = 0; i < 4 && !merged; i++) {
            const c = this.newCode(), r = await this.ref(c);
            await fs.runTransaction(db, async tx => {
              const snap = await tx.get(r); if (snap.exists()) return;   // taken (very unlikely): try another code
              tx.set(r, Object.assign(this.pack(p, local), { at: fs.serverTimestamp() }));
              merged = local; code = c; wrote = true;
            });
          }
          if (!merged) return { ok: false };
        } else {
          const r = await this.ref(code);
          await fs.runTransaction(db, async tx => {
            const snap = await tx.get(r);
            const server = snap.exists() ? this.unpack(snap.data()).prof : null;
            merged = server ? this.merge(local, server, p.sb) : local;
            const same = server && JSON.stringify(merged) === JSON.stringify(server) && snap.data().name === ((merged && merged.nm && merged.nm.n) || p.name) && snap.data().grade === (p.grade || 'g5') && snap.data().track === (p.track || 'lang') && (snap.data().g || '') === (p.g || '');
            wrote = !same;
            if (wrote) tx.set(r, Object.assign(this.pack(p, merged), { at: fs.serverTimestamp() }));
          });
        }
        /* back into the device save; anything earned while we were away is kept */
        store.update(s => {
          const q = (s.players || {})[id]; if (!q) return;
          s.profiles = s.profiles || {};
          const now = s.profiles[id] || {}, extra = (now.xp || 0) - (local.xp || 0);
          const next = mergeVal(now, merged, '', '');
          next.xp = (merged.xp || 0) + Math.max(0, extra);
          pickWhere(next, now, merged);
          s.profiles[id] = next;
          q.code = code; q.sb = merged.xp || 0; if ((q.dv || 0) === dv0) delete q.dirty;
          if (next.nm && next.nm.n && next.nm.n !== q.name) q.name = next.nm.n;   // renamed on another device
        });
        try { sessionStorage.setItem('si.synced.' + id, '1'); } catch (e) {}
        document.dispatchEvent(new CustomEvent('si-sync', { detail: { code, wrote } }));
        return { ok: true, code, wrote };
      })().catch(e => { console.warn('Progress sync:', e); return { ok: false }; });
      this._busy = go.finally(() => { this._busy = null; });
      return go;
    },
    /* on page open: sync when this player has no code yet, has unsent progress, or was not read in this browser session */
    auto() {
      if (!this.enabled()) return;
      const s = store.load(), p = (s.players || {})[s.current];
      if (!p || !p.name || p.guest || p.name === 'Admin') return;
      let seen = false; try { seen = sessionStorage.getItem('si.synced.' + s.current) === '1'; } catch (e) {}
      if (!p.code || p.dirty || !seen) setTimeout(() => this.run(), 1200);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { const q = player(); if (q && q.code && q.dirty) this.run(); } });
    },
    /* read a file by its code without changing this device (recovery screen now, parent page later) */
    async fetch(raw) {
      const code = this.clean(raw);
      if (!this.valid(code)) return { ok: false, why: 'format' };
      const r = await this.ref(code); if (!r) return { ok: false, why: 'offline' };
      try {
        const snap = await Promise.race([LB._fs.getDoc(r), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000))]);
        if (!snap.exists()) return { ok: false, why: 'unknown' };
        return Object.assign({ ok: true, code }, this.unpack(snap.data()));
      } catch (e) { console.warn(e); return { ok: false, why: 'offline' }; }
    },
    /* the owner's «الطلاب» list (admin.html) opens parent.html#id=<document id>: the same file read by its id (rules allow get by id) */
    async fetchId(id) {
      if (!/^[0-9a-f]{32}$/.test(id || '')) return { ok: false, why: 'format' };
      const db = await LB.ready(); if (!db) return { ok: false, why: 'offline' };
      try {
        const snap = await Promise.race([LB._fs.getDoc(LB._fs.doc(db, 'progress', id)), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000))]);
        if (!snap.exists()) return { ok: false, why: 'unknown' };
        return Object.assign({ ok: true, code: '', id }, this.unpack(snap.data()));
      } catch (e) { console.warn(e); return { ok: false, why: 'offline' }; }
    },
    /* the recovery code typed on a device: the child comes back with all progress, merged with what this device has */
    async restore(raw) {
      const f = await this.fetch(raw); if (!f.ok) return f;
      let id = Object.keys(players()).find(k => players()[k].code === f.code);
      store.update(s => {
        s.players = s.players || {}; s.profiles = s.profiles || {};
        if (!id) {                                                  // a returning child: Reesho says «welcome back», not his introduction
          const y = new Date(Date.now() - 864e5), seen = `${y.getFullYear()}-${pad(y.getMonth() + 1)}-${pad(y.getDate())}`;
          id = rid(); s.players[id] = { name: f.name, grade: f.grade, track: f.track, g: f.g, code: f.code, sb: f.prof.xp || 0, seen }; s.profiles[id] = f.prof;
        }
        else {
          const q = s.players[id];
          s.profiles[id] = this.merge(s.profiles[id] || {}, f.prof, q.sb);
          q.sb = f.prof.xp || 0; q.dirty = 1;
        }
        s.current = id;
      });
      if (players()[id].dirty) this.run();
      return Object.assign({ ok: true }, player());
    }
  };
  const SYNC_NEWER = new Set(['run', 'gameRun', 'nm', 'sub']);   // sub = the subscription code { c, g, until, at }; nm = the child's chosen name { n, at }: the newest wins                     // unfinished runs: the newer one
  const SYNC_LOCAL = new Set(['cur', 'subj', 'worn', 'lastVar']);    // this device's choices
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  /* where the child stopped (chapter + subject): the side that changed it last */
  function pickWhere(out, a, b) {
    const src = (b.curAt || 0) > (a.curAt || 0) ? b : a;
    ['cur', 'subj', 'curAt'].forEach(k => { if (src[k] !== undefined) out[k] = src[k]; });
  }
  function mergeVal(a, b, key, parent) {
    if (a === undefined) return b === undefined ? undefined : JSON.parse(JSON.stringify(b));
    if (b === undefined || b === null) return a;
    if (a === null) return SYNC_NEWER.has(key) ? null : JSON.parse(JSON.stringify(b));   // a run finished here stays finished
    if (SYNC_LOCAL.has(key)) return a;
    if (SYNC_NEWER.has(key)) return (b.at || 0) > (a.at || 0) ? b : a;
    if (key === 'daily' && typeof a === 'object') {
      const la = a.last || '', lb = b.last || '';
      return la > lb ? a : lb > la ? b : Object.assign({}, a, { streak: Math.max(a.streak || 0, b.streak || 0) });
    }
    if (parent === 'cards' && typeof a === 'object') return (b.box || 0) > (a.box || 0) ? b : a;   // Review: the higher box
    if (parent === 'certs' && typeof a === 'object') return (b.p || 0) > (a.p || 0) ? b : a;     // certificates: the better one, with its date
    if (key === 'log' && Array.isArray(a) && Array.isArray(b)) {   // activities of both devices, once each, oldest first
      const seen = new Set(), all = a.concat(b).filter(e => e && !seen.has(e.t + (e.k || '') + (e.p || '')) && seen.add(e.t + (e.k || '') + (e.p || '')));
      return JSON.parse(JSON.stringify(all.sort((x, y) => x.t - y.t).slice(-LOG_MAX)));
    }
    if (Array.isArray(a) && Array.isArray(b)) return Array.from(new Set(a.concat(b)));
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (typeof a === 'string' && typeof b === 'string') return DATE_RE.test(a) && DATE_RE.test(b) ? (a > b ? a : b) : a;
    if (typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      const o = {};
      new Set(Object.keys(a).concat(Object.keys(b))).forEach(k => { const v = mergeVal(a[k], b[k], k, key); if (v !== undefined) o[k] = v; });
      return o;
    }
    return a;
  }
  /* the code shown to the child: a small chip; tapping it explains what to do with it */
  const SYNC_CSS = `
.si-code{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:6px 12px;border:0;border-radius:999px;background:#e3f1f7;color:#1f3d57;font:800 13px "Nunito","Cairo",system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 6px rgba(31,61,87,.12)}
.si-code b{font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:1px;font-size:14px;direction:ltr;unicode-bidi:isolate}
.si-name{background:#fdf0dc;margin-inline-end:6px}
.si-code:focus-visible{outline:3px solid #f7b267;outline-offset:2px}
.si-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.si-codebig{font:900 30px ui-monospace,Menlo,Consolas,monospace;letter-spacing:3px;direction:ltr;margin:10px 0;color:#23799f;user-select:all}`;
  function codeCss() { if (!document.getElementById('siCodeCss')) { const st = document.createElement('style'); st.id = 'siCodeCss'; st.textContent = RATE_CSS + SYNC_CSS; document.head.appendChild(st); } }
  function codeChip(box) {
    if (!box) return;
    const paint = () => {
      const c = sync.code(); let b = box.querySelector('.si-code:not(.si-name)');
      if (!c) { if (b) b.remove(); return; }
      codeCss();
      if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'si-code'; box.appendChild(b); b.onclick = () => { sfx.tick(); codeInfo(); }; }
      b.innerHTML = `🔑 ${T('Recovery code', 'رمز الاستعادة')} <b>${esc(sync.show(c))}</b>`;
      b.setAttribute('aria-label', T('Recovery code ', 'رمز الاستعادة ') + sync.show(c));
    };
    paint(); document.addEventListener('si-sync', paint);
  }
  function codeInfo() {
    codeCss();
    const c = sync.show(sync.code()), o = document.createElement('div');
    o.className = 'rt-ov'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    if (isAr()) o.dir = 'rtl';
    o.innerHTML = `<div class="rt-p"><h2 style="margin:4px 0 6px;font-size:20px">🔑 ${T('Your recovery code', G('رمز الاستعادة بتاعك', 'رمز الاستعادة بتاعك'))}</h2>
      <div class="si-codebig">${esc(c)}</div>
      <p style="margin:6px 0 14px;line-height:1.6">${T('Your progress is saved online. Ask Mum or Dad to write this code down or take a photo of it. On a new phone, or if the browser is cleared, tap «I have a recovery code» on the first page and type it to get everything back.',
        'تقدّمك محفوظ على الإنترنت. خلّي بابا أو ماما يكتبوا الرمز ده أو يصوّروه. لو غيّرت الجهاز أو اتمسح المتصفح، اضغط «عندي رمز استعادة» في الصفحة الأولى واكتبه، وكل حاجة هترجع.')}</p>
      <div class="si-acts"><button class="btn" type="button" data-k="copy">📋 ${T('Copy', 'نسخ')}</button><button class="btn primary" type="button" data-k="ok">${T('OK', 'تمام')}</button></div></div>`;
    document.body.appendChild(o);
    const close = () => o.remove();
    o.querySelector('[data-k="ok"]').onclick = close;
    o.addEventListener('click', e => { if (e.target === o) close(); });
    o.querySelector('[data-k="copy"]').onclick = e => { try { navigator.clipboard.writeText(c); e.currentTarget.textContent = '✓ ' + T('Copied', 'اتنسخ'); } catch (er) {} };
    o.querySelector('[data-k="ok"]').focus({ preventScroll: true });
  }
  /* «✏️ غيّر اسمي»: a small chip beside the recovery code; the dialog keeps the points and says so */
  function nameChip(box) {
    if (!box || !player()) return;
    codeCss();
    const b = document.createElement('button'); b.type = 'button'; b.className = 'si-code si-name';
    b.innerHTML = '✏️ ' + T('Change my name', G('غيّر اسمي', 'غيّري اسمي'));
    b.onclick = () => { sfx.tick(); nameDialog(); };
    box.appendChild(b);
  }
  function nameDialog(done, pid) {
    codeCss();
    const st0 = store.load(), id0 = pid || st0.current, me = (st0.players || {})[id0]; if (!me) return;
    const Gp = (m, f) => (me.g === 'f' ? f : m);
    const o = document.createElement('div');
    o.className = 'rt-ov'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    if (isAr()) o.dir = 'rtl';
    o.innerHTML = `<div class="rt-p"><h2 style="margin:4px 0 6px;font-size:20px">✏️ ${T('Change my name', Gp('غيّر اسمك', 'غيّري اسمك'))}</h2>
      <p style="margin:6px 0 10px;line-height:1.6">${T('Your points, level and progress stay exactly the same. Only the name changes.', 'نقاطك ومستواك وكل تقدّمك هيفضلوا زي ما هم. الاسم بس هو اللي هيتغيّر.')}</p>
      <input class="rt-in" type="text" dir="auto" maxlength="14" autocomplete="given-name" value="${esc(me.name)}" aria-label="${T('New name', 'الاسم الجديد')}">
      <p class="si-nmsg" role="alert" style="min-height:1.4em;margin:8px 0;color:#c2410c;font-weight:800;white-space:pre-line"></p>
      <div class="si-acts"><button class="btn" type="button" data-k="no">${T('Cancel', 'إلغاء')}</button><button class="btn primary" type="button" data-k="ok">${T('Save', 'حفظ')}</button></div></div>`;
    document.body.appendChild(o);
    const inp = o.querySelector('input'), msg = o.querySelector('.si-nmsg'), close = () => o.remove();
    const save = () => {
      const r = renamePlayer(inp.value, id0);
      if (!r.ok) { msg.textContent = isAr() ? (r.msg.split('\n')[1] || r.msg) : r.msg.split('\n')[0]; sfx.tick(); return; }
      close(); if (done) done(r); else if (!r.same) location.reload();
    };
    o.querySelector('[data-k="ok"]').onclick = save;
    o.querySelector('[data-k="no"]').onclick = close;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') save(); });
    o.addEventListener('click', e => { if (e.target === o) close(); });
    inp.focus(); inp.select();
  }
  sync.chip = codeChip; sync.info = codeInfo;

  /* ---------- «مراجعة بكود» (27 Dec 2026): a review that opens only with a code made by the owner on admin.html ----------
     chapters.js: vault: true (and NO questions file: the repo is public, so the file must never be committed).
     Firestore: vault/{review} { q: the ideas as JSON text }, codes/{code} { rid, name, on, until, max, devs: { deviceId: time } },
     passes/{deviceId}/r/{review} { code }. The rules check the code, its end date (server clock), «on» and the devices; this page only shows why.
     Device id = an anonymous Firebase sign-in in its own app («vault»), so the owner's Google sign-in and the other saves are not touched.
     The questions stay in memory only: nothing of them is kept on the device or by the service worker. */
  const VKEY = 'si.vault', VDAY = 864e5;
  const vAll = () => { try { return JSON.parse(localStorage.getItem(VKEY)) || {}; } catch (e) { return {}; } };
  const vSet = (rid, v) => { const a = vAll(); if (v) a[rid] = v; else delete a[rid]; try { localStorage.setItem(VKEY, JSON.stringify(a)); } catch (e) {} };
  const vErr = why => Object.assign(new Error('vault: ' + why), { why });
  const vault = {
    _c: null, _mem: {},
    saved(rid) { return vAll()[rid] || null; },
    has(rid) { const v = this.saved(rid); return !!(v && v.open && v.until > Date.now()); },
    days(rid) { const v = this.saved(rid); return v ? Math.max(0, Math.ceil((v.until - Date.now()) / VDAY)) : 0; },
    clean(t) {
      return String(t || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toUpperCase().replace(/[^A-Z0-9]/g, '');
    },
    show(c) { return c ? c.slice(0, 2) + '-' + c.slice(2, 6) + '-' + c.slice(6) : ''; },
    connect() {
      return this._c || (this._c = (async () => {
        const cfg = window.FIREBASE_CONFIG; if (!cfg || !cfg.projectId) throw vErr('offline');
        const [app, fs, A] = await Promise.all(['app', 'firestore', 'auth'].map(m => import(FB + 'firebase-' + m + '.js')));
        const ap = app.initializeApp(cfg, 'vault'), auth = A.getAuth(ap);
        await auth.authStateReady();
        const u = auth.currentUser || (await A.signInAnonymously(auth)).user;
        return { fs, db: fs.getFirestore(ap), uid: u.uid };
      })().catch(e => { this._c = null; console.warn(e); throw e.why ? e : vErr(/network/.test(e.code || '') || !e.code ? 'offline' : 'setup'); }));
    },
    /* check a code and register this device under it */
    async open(rid, raw) {
      const code = this.clean(raw);
      if (/^[A-Z2-9]{8}$/.test(code) && !/^TR/.test(code)) throw vErr('recovery');
      if (!/^TR[A-Z2-9]{8}$/.test(code)) throw vErr('bad');
      const { fs, db, uid } = await this.connect(), ref = fs.doc(db, 'codes', code);
      let v;
      try { const d = await fs.getDocFromServer(ref); if (!d.exists()) { if ((this.saved(rid) || {}).code === code) vSet(rid, null); throw vErr('bad'); } v = d.data(); }
      catch (e) { throw e.why ? e : vErr(e.code === 'permission-denied' ? 'setup' : 'offline'); }
      const until = v.until.toMillis(), keep = open => vSet(rid, { code, until, open });
      if (v.rid !== rid) throw vErr('other');
      if (!v.on) { keep(false); throw vErr('stopped'); }
      if (until <= Date.now()) { keep(false); throw vErr('expired'); }
      const devs = v.devs || {};
      try {
        if (!devs[uid]) {
          if (Object.keys(devs).length >= v.max) { keep(false); throw vErr('full'); }
          await fs.updateDoc(ref, new fs.FieldPath('devs', uid), fs.serverTimestamp());
        }
        await fs.setDoc(fs.doc(db, 'passes', uid, 'r', rid), { code, at: fs.serverTimestamp() });
      } catch (e) { if (e.why) throw e; console.warn(e); throw vErr(e.code === 'permission-denied' ? 'full' : 'offline'); }   // refused here = another device took the last place at the same moment
      keep(true); if (/^pack_/.test(rid)) sub.note(rid, code, until);
      return { until, days: this.days(rid) };
    },
    async load(rid) {
      if (this._mem[rid]) return this._mem[rid];
      const { fs, db } = await this.connect(), get = () => fs.getDocFromServer(fs.doc(db, 'vault', rid));
      let d;
      try { d = await get(); }
      catch (e) {
        if (e.code !== 'permission-denied') throw vErr('offline');
        const s = this.saved(rid); if (!s) throw vErr('bad');
        await this.open(rid, s.code);        // says why (stopped, expired, full), or registers again after the owner cleared the devices
        try { d = await get(); } catch (x) { throw vErr(x.code === 'permission-denied' ? 'setup' : 'offline'); }
      }
      if (!d.exists()) throw vErr('empty');
      let I;
      if (d.data().k) {   // encrypted questions (28 Dec 2026, tools/lock.js): the file is public, its key comes only with a valid code
        let f; try { const r = await fetch(vq('locked/' + rid + '.json')); if (!r.ok) throw 0; f = await r.json(); } catch (e) { throw vErr('offline'); }
        try { I = JSON.parse(new TextDecoder().decode(await this.unseal(d.data().k, f.q))); } catch (e) { console.warn(e); throw vErr('empty'); }
      } else I = JSON.parse(d.data().q);
      if (!Array.isArray(I)) throw vErr('empty');
      return (this._mem[rid] = I);
    },
    /* a term exam (exam.html, 29 Dec 2026): locked/<id>.json is the whole page, sealed with the key of the grade's subscription (vault/pack_<grade>).
       The owner reads the key with his Google sign-in of admin.html, so he previews an exam without a code. */
    async exam(rid, id) {
      let d = null;
      if (isOwner()) try {
        const [app, fs, A] = await Promise.all(['app', 'firestore', 'auth'].map(m => import(FB + 'firebase-' + m + '.js')));
        const ap = app.getApps().find(x => x.name === '[DEFAULT]') || app.initializeApp(window.FIREBASE_CONFIG), auth = A.getAuth(ap);
        await auth.authStateReady();
        if (auth.currentUser) d = await fs.getDocFromServer(fs.doc(fs.getFirestore(ap), 'vault', rid));
      } catch (e) { console.warn(e); d = null; }
      if (!d) {
        const { fs, db } = await this.connect(), get = () => fs.getDocFromServer(fs.doc(db, 'vault', rid));
        try { d = await get(); }
        catch (e) {
          if (e.code !== 'permission-denied') throw vErr('offline');
          const s = this.saved(rid); if (!s) throw vErr('bad');
          await this.open(rid, s.code);
          try { d = await get(); } catch (x) { throw vErr(x.code === 'permission-denied' ? 'setup' : 'offline'); }
        }
      }
      if (!d.exists() || !d.data().k) throw vErr('empty');
      let f; try { const r = await fetch(vq('locked/' + id + '.json')); if (!r.ok) throw 0; f = await r.json(); } catch (e) { throw vErr('offline'); }
      try { return new TextDecoder().decode(await this.unseal(d.data().k, f.q)); } catch (e) { console.warn(e); throw vErr('empty'); }
    },
    /* open a sealed text { w, i, d } (tools/lock.js) with a private key (pkcs8, base64) */
    async unseal(key, x) {
      const un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), S = crypto.subtle, RSA = { name: 'RSA-OAEP', hash: 'SHA-256' };
      const raw = await S.decrypt(RSA, await S.importKey('pkcs8', un(key), RSA, false, ['decrypt']), un(x.w));
      return S.decrypt({ name: 'AES-GCM', iv: un(x.i) }, await S.importKey('raw', raw, 'AES-GCM', false, ['decrypt']), un(x.d));
    },
    /* formal Arabic (reviews); on an English page the Arabic line stays under the English one, for the parent */
    why(k, pack) {
      const W = {
        bad: ['This code is not correct. Check the letters and try again.', 'الكود غير صحيح. راجع الحروف والأرقام ثم حاول مرة أخرى.'],
        recovery: ['This looks like your recovery code. The review code starts with TR.', 'هذا يشبه رمز الاستعادة. كود المراجعة يبدأ بالحرفين TR.'],
        code: ['This review opens with a code.', 'هذه المراجعة تُفتح بكود.'],
        other: ['This code is for another review.', 'هذا الكود لمراجعة أخرى.'],
        stopped: ['This code has been stopped. Contact us.', 'تم إيقاف هذا الكود. تواصل معنا.'],
        expired: ['This code has ended. Contact us to renew it.', 'انتهت مدة هذا الكود. تواصل معنا لتجديده.'],
        full: ['This code is already used on the allowed number of devices. Contact us.', 'هذا الكود مستخدم على العدد المسموح من الأجهزة. تواصل معنا.'],
        offline: ['Could not connect. Check the internet and try again.', 'تعذّر الاتصال. تأكد من الإنترنت ثم حاول مرة أخرى.'],
        empty: ['The review is not ready yet.', 'المراجعة غير جاهزة الآن.'],
        setup: ['The review could not be opened now. Contact us.', 'تعذّر فتح المراجعة الآن. تواصل معنا.']
      }[k] || ['Something went wrong. Try again.', 'حدث خطأ. حاول مرة أخرى.'];
      const PK = { recovery: ['This looks like your recovery code. The subscription code starts with TR.', 'هذا يشبه رمز الاستعادة. كود الاشتراك يبدأ بالحرفين TR.'],
        code: sub.review() && !sub.soon() ? ['The final review and the term exams are part of the subscription. They open with a code.', 'المراجعة النهائية وامتحانات الترم ضمن الاشتراك، وتُفتح بكود.'] : ['The term exams are part of the subscription. They open with a code.', 'امتحانات الترم ضمن الاشتراك، وتُفتح بكود.'],
        other: ['This code is not for your grade.', 'هذا الكود ليس لصفك.'] };
      if (pack && PK[k]) return this.two(PK[k][0], PK[k][1]);
      return this.two(W[0], W[1]);
    },
    two(en, ar) { return isAr() ? ar : `${en}<br><span dir="rtl" lang="ar">${ar}</span>`; },
    ask(c, done) {
      codeCss();
      const mine = c.pack && prof().sub, s = this.saved(c.id) || (mine && 'pack_' + mine.g === c.id ? { code: mine.c, until: mine.until } : null), o = document.createElement('div');   // a second device of a subscriber: his code is already written
      o.className = 'rt-ov'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); if (isAr()) o.dir = 'rtl';
      const nm = T(c.title, c.titleAr);
      o.innerHTML = `<div class="rt-p" style="text-align:center"><h2 style="margin:4px 0 6px;font-size:20px">🔑 ${esc(nm)}</h2>
        <p style="margin:6px 0 10px;line-height:1.6">${c.pack ? this.two('One code opens the final review in all subjects, and the term exams. Write your code here.', 'كود واحد يفتح المراجعة النهائية وامتحانات الترم في كل المواد. اكتب الكود هنا.') : this.two('This review opens with a code. Write your code here.', 'هذه المراجعة تُفتح بكود. اكتب الكود هنا.')}</p>
        <input class="rt-in" type="text" dir="ltr" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="TR-____-____" value="${s ? esc(this.show(s.code)) : ''}" aria-label="${c.pack ? T('Subscription code', 'كود الاشتراك') : T('Review code', 'كود المراجعة')}" style="text-align:center;letter-spacing:1.5px">
        <p class="si-nmsg" role="alert" style="min-height:1.4em;margin:8px 0;color:#c2410c;font-weight:800;line-height:1.6">${s && !this.has(c.id) && s.until <= Date.now() ? this.why('expired', c.pack) : ''}</p>
        <div class="si-acts"><button class="btn" type="button" data-k="no">${T('Cancel', 'إلغاء')}</button><button class="btn primary" type="button" data-k="ok">${T('Open', 'فتح')}</button></div>
        <p style="margin:12px 0 0;font-size:14px;line-height:1.6">${this.two('No code?', 'ليس لديك كود؟')} <a href="${c.pack ? 'subscribe.html' : TG_URL}" ${c.pack ? '' : 'target="_blank" rel="noopener"'} data-tg="vault">${c.pack ? T('How to subscribe', 'طريقة الاشتراك') : T('Motafawek on Telegram', 'قناة متفوّق على تليجرام')}</a></p></div>`;
      document.body.appendChild(o);
      const inp = o.querySelector('input'), msg = o.querySelector('.si-nmsg'), ok = o.querySelector('[data-k="ok"]'), close = () => o.remove();
      const go = async () => {
        if (ok.disabled) return;
        ok.disabled = true; msg.innerHTML = '…';
        try { const r = await this.open(c.id, inp.value); ga('vault_open', { chapter: c.id, result: 'ok' }); close(); if (done) done(r); else location.reload(); }
        catch (e) { ga('vault_open', { chapter: c.id, result: e.why || 'error' }); msg.innerHTML = this.why(e.why, c.pack); ok.disabled = false; }
      };
      ok.onclick = () => { sfx.tick(); go(); };
      o.querySelector('[data-k="no"]').onclick = close;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); if (e.key === 'Escape') close(); });
      o.addEventListener('click', e => { if (e.target === o) close(); });
      inp.focus();
    },
    /* once a day in the last 3 days: ask the server first (the owner may have extended the code), then tell the child */
    async warn() {
      for (const c of chapters().filter(x => x.vault && this.has(x.id) && this.days(x.id) <= 3)) {
        const s = this.saved(c.id); if (s.warn === today()) continue;
        try { await this.open(c.id, s.code); } catch (e) { if (!this.has(c.id)) document.dispatchEvent(new CustomEvent('si-vault')); continue; }   // closed now: the page draws the locked card
        const d = this.days(c.id); vSet(c.id, Object.assign(this.saved(c.id), { warn: today() }));
        if (d > 3) { document.dispatchEvent(new CustomEvent('si-vault')); continue; }                          // extended: draw the new number of days
        const left = d === 1 ? 'يوم واحد' : d === 2 ? 'يومان' : `${d} أيام`;
        const o = popup(`<img src="assets/parrot_point.png" alt="" style="height:120px;width:auto"><p style="font-size:18px;line-height:1.7">${this.two(`Your code for <b>${esc(c.title)}</b> ends in ${d} day${d > 1 ? 's' : ''}.`, `باقٍ على انتهاء كود <b>${esc(c.titleAr)}</b>: ${left}.`)}</p><div class="acts"><button class="btn primary" type="button">${T('OK', 'حسنًا')}</button></div>`);
        o.querySelector('button').onclick = () => { sfx.tick(); o.remove(); };
      }
    }
  };

  /* ---------- the term subscription (28 Dec 2026; chapters.js: window.SUBSCRIPTION): one code for all the subjects of the grade ----------
     Same codes, devices and rules as SI.vault, with rid «pack_<grade>». The final review asks the units' own (public) questions, so its lock is in the
     page only. The code is also noted in the student's progress file (prof.sub), so parent.html knows that the student is a subscriber. */
  const SUBTEST = 'si.subtest';
  const sub = {
    cfg() { return window.SUBSCRIPTION || { on: false, grades: [] }; },
    /* the owner tries the locks on his own device before they are switched on (admin.html#locks) */
    test(v) { try { if (v !== undefined) { if (v) localStorage.setItem(SUBTEST, '1'); else localStorage.removeItem(SUBTEST); } return isOwner() && localStorage.getItem(SUBTEST) === '1'; } catch (e) { return false; } },
    on(g) { const c = this.cfg(); return (c.grades || []).includes(g || grade()) && (!!c.on || this.test()); },
    /* the sealed term exams are sold (SUBSCRIPTION.exams), also while the other locks are off */
    exams(g) { const c = this.cfg(); return (c.grades || []).includes(g || grade()) && (!!c.exams || this.on(g)); },
    /* the final review is for subscribers only (SUBSCRIPTION.review), also while the other locks are off */
    review(g) { const c = this.cfg(); return (c.grades || []).includes(g || grade()) && (!!c.review || this.on(g)); },
    shut(g) { return this.review(g) && !this.has(g); },
    /* the final review of this grade is «قريبًا» for everyone but the owner (chapters.js FINAL_SOON, 29 Dec 2026) */
    soon(g) { return (window.FINAL_SOON || []).includes(g || grade()) && !isOwner(); },
    id(g) { return 'pack_' + (g || grade()); },
    /* the subscription contact: the site's WhatsApp with a ready message */
    wa(text) { const n = this.cfg().wa; return n ? `https://wa.me/${n}?text=${encodeURIComponent(text || 'أريد الاشتراك في متفوّق بلس حتى نهاية الترم.')}` : TG_URL; },
    /* friend challenges a non-subscriber may still start today (per player on this device); Infinity = no limit */
    duels(use) {
      if (!this.locked() || !this.cfg().duels) return Infinity;
      const K = 'si.duelDay', me = (player() || {}).id || '-'; let m = {};
      try { m = JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) {}
      if (m.d !== today()) m = { d: today(), n: {} };
      if (use) { m.n[me] = (m.n[me] || 0) + 1; try { localStorage.setItem(K, JSON.stringify(m)); } catch (e) {} }
      return Math.max(0, this.cfg().duels - (m.n[me] || 0));
    },
    has(g) { return vault.has(this.id(g)); },
    locked(g) { return this.on(g) && !this.has(g); },
    days() { return vault.days(this.id()); },
    needs(c) { return !!(c && c.review && !c.vault && (this.soon(chGrade(c)) || this.shut(chGrade(c)))); },   // a term review that is a chapter of its own
    pack() { return { id: this.id(), pack: true, title: 'Term subscription', titleAr: 'اشتراك الترم' }; },
    ask(done) { vault.ask(this.pack(), done); },
    why() { const s = vault.saved(this.id()); return s && s.until <= Date.now() ? 'expired' : s && !s.open ? 'stopped' : 'code'; },
    note(rid, code, until) { const s = prof().sub || {}; if (s.c !== code || s.until !== until) updateProf(p => { p.sub = { c: code, g: rid.slice(5), until, at: Date.now() }; }); },
    /* at most once an hour: ask the server again, so a stopped or extended code shows; true = something changed. No internet = no change. */
    async check() {
      const id = this.id(), s = vault.saved(id); if (!this.exams() || !vault.has(id) || Date.now() - (s.chk || 0) < 36e5) return false;
      try { await Promise.race([vault.open(id, s.code), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 6000))]); }
      catch (e) { return !vault.has(id); }
      const n = vault.saved(id); vSet(id, Object.assign(n, { chk: Date.now(), warn: s.warn })); return n.until !== s.until;
    },
    async warn() {
      if (await this.check()) { document.dispatchEvent(new CustomEvent('si-vault')); return; }
      const id = this.id(), d = this.days(); if (!this.exams() || !this.has() || d > 3 || vault.saved(id).warn === today()) return;
      vSet(id, Object.assign(vault.saved(id), { warn: today() }));
      const o = popup(`<img src="assets/parrot_point.png" alt="" style="height:120px;width:auto"><p style="font-size:18px;line-height:1.7">${vault.two(`Your subscription ends in ${d} day${d > 1 ? 's' : ''}.`, `باقٍ على انتهاء اشتراكك: ${d === 1 ? 'يوم واحد' : d === 2 ? 'يومان' : d + ' أيام'}.`)}</p><div class="acts"><button class="btn primary" type="button">${T('OK', 'حسنًا')}</button></div>`);
      o.querySelector('button').onclick = () => { sfx.tick(); o.remove(); };
    },
    /* parent.html: may this parent see the report of the file f (sync.fetch)? { ok, paid?, free?: end time }. The free look starts at its first opening
       and is kept in the student's file (prof.pf), so another phone does not get a second one. A connection problem never closes the report. */
    async report(f) {
      if (!this.on(f.grade)) return { ok: true };
      const s = f.prof.sub, H = (this.cfg().freeHours || 24) * 36e5;
      if (s && s.c && s.g === f.grade) {
        let ok = s.until > Date.now();
        try { const { fs, db } = await vault.connect(), d = await fs.getDocFromServer(fs.doc(db, 'codes', s.c)), v = d.exists() ? d.data() : null; ok = !!(v && v.on && v.rid === this.id(f.grade) && v.until.toMillis() > Date.now()); } catch (e) { console.warn(e); }
        if (ok) return { ok: true, paid: true };
      }
      let t = f.prof.pf || 0;
      if (!t) try {
        const r = await sync.ref(f.code), F = LB._fs;
        await F.runTransaction(LB._db, async tx => {
          const d = await tx.get(r); if (!d.exists()) return;
          const x = d.data(), p = JSON.parse(x.data || '{}') || {}; t = p.pf || 0; if (t) return;
          t = p.pf = Date.now(); tx.set(r, Object.assign({}, x, { data: JSON.stringify(p), at: F.serverTimestamp() }));
        });
      } catch (e) { console.warn(e); return { ok: true }; }
      return t && Date.now() < t + H ? { ok: true, free: t + H } : t ? { ok: false } : { ok: true };
    }
  };

  /* ---------- small UI helpers ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  ['wave', 'think', 'celebrate', 'thumbs', 'sad', 'point'].forEach(p => { const i = new Image(); i.src = `assets/parrot_${p}.png`; });

  /* ---------- visitor statistics (Google Analytics 4) ----------
     Counts page views with approximate location (city) only. No player names, no codes and no typed text are
     sent, and the data is not used for advertising. Runs on the published site only, not on local copies.
     Every hit carries the player's grade, track, subject and the number of players on the device (user properties
     and event parameters), so the owner can split the numbers by grade or subject.
     The owner's own visits are NOT counted: a device signed in on admin.html, a player named «Admin», the owner
     pages, and any device opened once with ?notrack=1 (undo with ?notrack=0) send nothing.
     Events (SI.ga): question_answer (every question: chapter, idea id, lesson, correct first try 1/0, mode),
     quiz_start / quiz_complete (+ seconds), game_start / game_complete (+ seconds, mistakes), game_mistake. */
  const GA_ID = 'G-XP595P45PX';
  const NOTRACK_KEY = 'si.notrack';
  const OWNER_PAGES = /^(admin|reviews|progress)\.html$/;
  const PAGE_NAMES = { 'subscribe.html': "Subscribe", 'exam.html': "Term Exam", 'english-inventionlab.html': "The Invention Lab", 'english-storybook.html': "Reesho’s Storybook", 'islamic-responsibility.html': "Tree of Responsibility", 'english-backpack.html': "The Backpack Lab", 'english-timescale.html': "The Balance Scale", 'islamic-values.html': "Tower of Values", 'islamic-lanterns.html': "Road of Seven Lanterns", 'english-robotworkshop.html': "The Robot Workshop", 'english-bridge.html': "The Bridge of Words", 'english-identitymap.html': "My Identity Map", 'studies-newworldeco.html': "New World Ecosystem Rangers", 'studies-freedomvoices.html': "Voices of Freedom", 'studies-modernegypt.html': "Builders of Modern Egypt", 'studies-newworld.html': "New World Voyage", 'arabic-workshop.html': "Workshop of the Future", 'arabic-lighthouse.html': "Lighthouse of the Mind", 'arabic-morals.html': "Field of Morals", 'digteam.html': "Fossil Expedition", 'traitfarm.html': "Heredity Farm", 'elecworkshop.html': "Electricity and Magnetism Workshop", 'islamic-manners.html': "Path of Good Manners", 'islamic-salam.html': "Gate of Mercy and Peace", 'islamic-environment.html': "Path of a Clean Earth", 'arabic-transitive.html': "Fortress of Verbs", 'arabic-verbs.html': "Verb Workshop", 'arabic-certainty.html': "Scale of Doubt and Certainty", 'earthlab.html': "Earth Lab", 'leaflab.html': "Green Energy Lab", 'reactlab.html': "Reaction Lab", 'airstation.html': "Clean Air Station", 'skylab.html': "Sky Observatory", 'fieldlab.html': "Field Lab", 'islamic-piety.html': "Path of Piety", 'islamic-fellowship.html': "Path of Fellowship", 'islamic-mercy.html': "Path of Mercy", 'islamic-humility.html': "Path of Humility", 'islamic-light.html': "Path of Light", 'islamic-faith.html': "Path of Faith", 'islamic-peace.html': "Path of Peace", 'islamic-brotherhood.html': "Path of Brotherhood", 'islamic-generosity.html': "Path of Generosity", 'islamic-friends.html': "Path of Friendship", 'islamic-love.html': "Path of Love", 'islamic-trust.html': "Trust Path", 'islamic-madinah.html': "Gate of Madinah", 'islamic-tolerance.html': "Gate of Tolerance", 'islamic-tawhid.html': "Gate of Tawhid", 'studies-economy.html': "Treasures of the Arab Homeland", 'studies-africa.html': "Africa Explorer", 'studies-asia.html': "Asia and Europe Explorer", 'studies-civs.html': "Civilization Caravan", 'studies-ecozones.html': "Eco Explorer", 'studies-europe.html': "Europe Explorer", 'studies-pharaohs.html': "Journey Through the Ages of Egypt", 'studies-ecosystems.html': "Ecosystem Safari", 'studies-caravan.html': "The Light of Islam in Africa", 'studies-islamic.html': "Journey of the Islamic State", 'arabic-nature.html': "Friends of Nature", 'arabic-kindness.html': "The Precious Free Gift", 'arabic-dreams.html': "The Dream Box", 'arabic-words.html': "The Power of the Word", 'arabic-future.html': "The Future Lab", 'arabic-belonging.html': "Fortress of Belonging", 'arabic-environment.html': "Guardians of the Environment", 'arabic-knowledge.html': "Keepers of Knowledge", 'arabic-growth.html': "The Time Treasure", 'arabic-variety.html': "Garden of Differences", 'arabic-bridges.html': "Bridges of Communication", 'arabic-nile.html': "Guardians of the Nile", 'english-madeinegypt.html': "Made in Egypt Explorer", 'english-watersavers.html': "Water Savers", 'english-resources.html': "Resource Hunters", 'english-genalpha.html': "Gen Alpha Trail", 'english-footprint.html': "Digital Detectives Trail", 'english-challenges.html': "Challenge Climb", 'english-digitalday.html': "My Digital Day", 'english-learnstyles.html': "Learning Styles Trail",  'english-rolemodels.html': "Hall of Role Models", 'english-smartchoices.html': "Crossroads of Choices", 'english-dreamrocket.html': "Dream Rocket", 'english-planet.html': "Planet Guardians", 'english-art.html': "Art Studio Trail", 'english-worldtour.html': "World Tour Passport", 'english-builders.html': "Community Builders", 'english-wonders.html': "Egypt Wonders Trail", 'english-nature.html': "Nature Ranger", 'duel.html': "Challenge a Friend", 'metallab.html': "Metal Lab", 'litmuslab.html': "Litmus Lab", 'egyptchain.html': "Egypt Food Trail", 'foodchain.html': "Food Chain Trail", 'watertrek.html': "Water Trek", 'photolab.html': "Leaf Lab", 'arabic-hope.html': "Hope Trail", 'arabic-qualities.html': "Garden of Qualities", 'arabic-homeland.html': "Guardians of the Homeland", 'english-dream.html': "Dream Big", 'english-team.html': "Team Heroes", 'english-stories.html': "Story Time", 'english-explore.html': "Explorer Day", 'english-family.html': "My Family Album", 'english-hello.html': "Hello, Friends!", 'english-dresses.html': "Wanda's Hundred Dresses", 'english-jobs.html': "Job Helpers", 'english-egypt.html': "Egypt Tour Guide", 'english-animals.html': "Forest Park Guide", 'english-community.html': "Community Helpers", 'studies-egyptland.html': "Journey Across Egypt", 'soilstone.html': "Soil and Stone", 'rubber.html': "Rubber Band Racer", 'windcar.html': "Wind Car Race", 'sound.html': "Sound Workshop", 'light.html': "Light and Shadow Lab", 'math-bridge.html': "The Ants’ Bridge", 'math-hill.html': "Rounding Hill", 'math-ferry.html': "The Tilting Ferry", 'math-duel.html': "Fox Duel", 'math-train.html': "The Crate Train", 'math-anthill.html': "Save the Ant Colony", 'math-ladder.html': "The Kitten’s Ladder", 'math-cage.html': "Reesho’s Cage", 'math-bus.html': "Ali’s Bus Stops", 'math-reesho-bakery.html': "Reesho’s Bakery", 'math-reesho-train.html': "Reesho’s Train", 'math-reesho-rocket.html': "Number Line Rocket", 'math-reesho-ladder.html': "Rescue Ladder", 'math-city.html': "Reesho’s City", 'math-treasure.html': "Treasure Underground", 'math-adventure.html': "Decimal Adventure", 'math-bakery.html': "Market Bakery Packers", 'math-corniche.html': "Corniche Tilers", 'math-sinai.html': "Sinai Number Trail", 'studies-treasures.html': "Egypt’s Treasure Hunt", 'studies-civ.html': "Time Trip to Ancient Egypt", 'english-everglades.html': "Everglades Journey", 'english-resources.html': "Resource Rangers", 'english-town.html': "Town and Village Tour", 'waterlab.html': "Water Journey", 'weatherlab.html': "Weather Station", 'nursery.html': "Animal Nursery", 'english-weather.html': "Weather Watch", 'english-body.html': "Healthy Body Hero", 'english-nile.html': "Nile Explorer", 'growthpath.html': "Growth Path", 'flowerlab.html': "Flower Lab", 'growlab.html': "Growth Lab", 'bloodtrip.html': "Blood Express", 'math-climb.html': "Climb the Line", 'math-balance.html': "Keep It Level", 'math-signs.html': "Sign Patrol", 'math-park.html': "A Day at the Park", 'math-capsule.html': "The Time Capsule", 'math-seesaw.html': "Balance the Seesaw", 'math-boxes.html': "Food Bank Packers", 'studies-arab.html': "Arab Homeland Explorer", 'english-senses.html': "Senses Explorer", 'studies-city.html': "City Planner", 'studies-compass.html': 'Compass Trail', 'studies-egypt.html': 'Egypt Explorer', 'math-addsub.html': "Ant Colony Count", 'math-placevalue.html': "Place Value Nest", 'index.html': 'Home', 'chapters.html': 'Chapters', 'map.html': 'Island map', 'arm.html': 'Arm Mechanic', 'seasons.html': 'Season Explorer', 'seedlab.html': 'Seed Lab', 'flame.html': 'Flame Lab', 'breath.html': 'Breath Lab', 'foodtrip.html': 'Food Journey', 'habitat.html': 'Habitat Explorer', 'butterfly.html': 'Butterfly Garden', 'garden.html': 'My Little Garden', 'atomlab.html': 'Atom Lab', 'heatlab.html': 'Heat Lab', 'math-decimals.html': 'Decimal Dock', 'forcelab.html': 'Force Lab', 'celllab.html': 'Cell Lab', 'skywatch.html': 'Sky Watch', 'wardrobe.html': 'Reesho wardrobe', 'aquarium.html': 'Motafawek aquarium', 'champions.html': 'Champions', 'contact.html': 'Contact', 'guide.html': 'Parent and teacher guide', 'parent.html': 'Parent page', 'play.html': 'Lesson play', 'reviews.html': 'Owner page',
    'quiz.html': 'Chapter Quest', 'quiz.html#quest': 'Chapter Quest', 'quiz.html#daily': 'Daily 5', 'quiz.html#review': 'Review', 'quiz.html#exam=oct': 'Exam Hall', 'quiz.html#exam=eg4oct': 'Exam Hall', 'quiz.html#exam=eg5oct': 'Exam Hall', 'quiz.html#exam=ag3nov': 'Exam Hall', 'quiz.html#exam=ig5nov': 'Exam Hall', 'quiz.html#exam=eg3nov': 'Exam Hall', 'quiz.html#exam=eg4nov': 'Exam Hall', 'quiz.html#exam=eg5nov': 'Exam Hall', 'quiz.html#exam=g4m1': 'Exam Hall', 'quiz.html#exam=sg4oct': 'Exam Hall', 'quiz.html#exam=sg5oct': 'Exam Hall', 'quiz.html#exam=sg6oct': 'Exam Hall', 'quiz.html#exam=mg6oct': 'Exam Hall', 'quiz.html#exam=g6oct': 'Exam Hall', 'quiz.html#exam=g6m1': 'Exam Hall', 'quiz.html#exam=p1oct': 'Exam Hall', 'quiz.html#exam=p2oct': 'Exam Hall' };
  /* one lesson's round (quiz.html#lesson=N): the report names the subject, grade, lesson number and lesson name,
     e.g. «Lesson Quest · العلوم الصف الثاني الإعدادي · الدرس 3 · حالات المادة» (owner, 7 Dec 2026) */
  function lessonPageName() {
    const n = +((/^#lesson=(\d+)/.exec(location.hash) || [])[1] || 0);
    try {
      const c = chapterById(prof().cur);
      if (!c) return 'Lesson Quest · الدرس ' + n;
      const s = (window.SUBJECTS || []).find(x => x.id === chSubject(c)) || {};
      const gr = (GRADES[c.grade || 'g5'] || [])[1] || c.grade || '';
      const ln = (c.lessonsAr || c.lessons || [])[n - 1] || '';
      return ['Lesson Quest', ((s.titleAr || s.title || '') + ' ' + gr).trim(), 'الدرس ' + n, ln].filter(Boolean).join(' · ');
    } catch (e) { return 'Lesson Quest · الدرس ' + n; }
  }
  function pageName() {
    if (/^#lesson=/.test(location.hash)) return lessonPageName();
    const file = location.pathname.split('/').pop() || 'index.html';
    return PAGE_NAMES[file + location.hash] || PAGE_NAMES[file] || document.title;
  }
  function trackingOff() {
    try {
      if (/[?&]notrack=1\b/.test(location.search)) localStorage.setItem(NOTRACK_KEY, '1');
      if (/[?&]notrack=0\b/.test(location.search)) localStorage.removeItem(NOTRACK_KEY);
      const file = location.pathname.split('/').pop() || 'index.html';
      return localStorage.getItem(NOTRACK_KEY) === '1' || isOwner() || OWNER_PAGES.test(file) || /^admin$/i.test(((player() || {}).name || '').trim());
    } catch (e) { return false; }
  }
  /* what every hit says about the player (no name) */
  function gaContext() {
    const p = player() || {}, c = chapterById(prof().cur);
    return { grade: p.grade || 'none', track: p.track || 'none', gender: p.g || 'none', subject: p.grade ? (c ? chSubject(c) : subjectId()) : 'none',   // the chapter's own subject (the chosen tab could differ)
      chapter: (c && c.id) || 'none', players_on_device: String(Object.keys(players()).length), guest: p.guest ? '1' : '0' };
  }
  const GA_ON = (() => { try { return !!GA_ID && location.protocol === 'https:' && !/^(localhost|127\.)/.test(location.hostname) && !trackingOff(); } catch (e) { return false; } })();
  function ga(name, params) {
    try {
      if (!GA_ON || !window.gtag || trackingOff()) return;
      const x = gaContext();
      window.gtag('set', 'user_properties', { grade: x.grade, track: x.track, gender: x.gender, players_on_device: x.players_on_device });
      window.gtag('event', name, Object.assign(x, params || {}));
    } catch (e) {}
  }
  try {
    if (GA_ON) {
      const x = gaContext();
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
      window.gtag('js', new Date());
      window.gtag('set', 'user_properties', { grade: x.grade, track: x.track, gender: x.gender, players_on_device: x.players_on_device });
      window.gtag('config', GA_ID, Object.assign({ page_title: pageName(), allow_google_signals: false, allow_ad_personalization_signals: false }, x));
      const g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      document.head.appendChild(g);
    }
  } catch (e) {}

  /* ---------- "How was it?" : Reesho asks for a rating, once per chapter ----------
     Shown when the player leaves a results screen or leaves the chapter map (a browser cannot
     show a page of ours at the moment its tab is closed, so we ask at these moments instead).
     Reesho asks out loud (voice clips rate / better / thanks). The child picks one face and may add
     one line in Arabic or English. A low rating (1 or 2) always asks what to add or change: quick
     choices plus the line, and it is not sent without one of them. Skipping counts as asked.
     Answers go to Firestore `feedback/{random id}`: players can only write; the owner reads them,
     signed in, on reviews.html. An answer that could not be sent waits on the device (`fb` in the
     save) and is sent the next time a page opens. */
  const RATE_CHOICES = [
    { v: 1, face: '😕', en: 'Not fun', ar: 'مش ممتع', mood: 'sad', say: 'No worries! Tell me what to add.', sayAr: 'ولا يهمك! قولّي نضيف إيه؟' },
    { v: 2, face: '😐', en: 'It’s OK', ar: 'عادي', mood: 'think', say: 'Thanks! How can I make it better?', sayAr: 'شكرًا! أخليها أحلى إزاي؟' },
    { v: 3, face: '😊', en: 'I liked it', ar: 'أعجبني', mood: 'thumbs', say: 'Yay! Thank you!', sayAr: 'شكرًا ليك!' },
    { v: 4, face: '😍', en: 'Lovely', ar: 'جميل', mood: 'thumbs', say: 'That makes me so happy!', sayAr: 'فرّحتني أوي!' },
    { v: 5, face: '🤩', en: 'Amazing', ar: 'رائع', mood: 'celebrate', say: 'Woohoo! High five!', sayAr: 'يا سلام! كفّك!' }
  ];
  const RATE_WANTS = [                                              // quick answers to "what should Reesho add or change?"
    { k: 'games', i: '🎮', en: 'More games', ar: 'ألعاب أكتر' },
    { k: 'easier', i: '🙂', en: 'Easier questions', ar: 'أسئلة أسهل' },
    { k: 'harder', i: '💪', en: 'Harder questions', ar: 'أسئلة أصعب' },
    { k: 'time', i: '⏱️', en: 'More time', ar: 'وقت أطول' },
    { k: 'sound', i: '🔊', en: 'Better sounds', ar: 'أصوات أحلى' },
    { k: 'pictures', i: '🖼️', en: 'More pictures', ar: 'صور أكتر' }
  ];
  const RATE_LOW = 2;                                               // 1 and 2 are the low ratings
  const RATE_TEXT_MAX = 120;
  const RATE_CSS = `
.rt-ov{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;overscroll-behavior:contain;
  padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));
  background:rgba(31,61,87,.42);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);animation:rt-fade .2s;
  font-family:"Nunito","Cairo",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1f3d57}
.rt-ov *{box-sizing:border-box}
.rt-ov [hidden]{display:none!important}
.rt-p{background:#fff8ea;border-radius:28px;padding:18px 20px;width:100%;max-width:470px;max-height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;
  overscroll-behavior:contain;text-align:center;box-shadow:0 14px 40px rgba(31,61,87,.35);animation:rt-pop .28s cubic-bezier(.2,1.3,.5,1)}
.rt-ar{display:block;direction:rtl;unicode-bidi:isolate;font-family:"Cairo","Nunito",system-ui,sans-serif}
.rt-head{display:flex;align-items:flex-end;gap:10px;text-align:left}
.rt-head img{height:104px;width:auto;flex:none;transition:transform .2s}
.rt-head img.rt-hop{animation:rt-hop .45s}
.rt-bub{flex:1;min-width:0;background:#fff;border:3px solid #cfe3ee;border-radius:20px;padding:10px 14px;font-weight:800;font-size:16.5px;line-height:1.35}
.rt-bub b{font-weight:900}
.rt-bub .rt-ar{font-size:15.5px;text-align:right;color:#3a5c75}
.rt-q{margin:12px 0 8px;font-size:21px;font-weight:900;line-height:1.25}
.rt-q .rt-ar{font-size:18px;color:#3a5c75;text-align:center}
.rt-faces{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.rt-face{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;font:inherit;color:inherit;cursor:pointer;min-width:0;
  background:#fff;border:3px solid #cfe3ee;border-radius:16px;padding:8px 2px 7px;transition:transform .12s,border-color .12s,background .12s}
.rt-face i{font-style:normal;font-size:32px;line-height:1.15}
.rt-face span{font-size:12.5px;font-weight:900;line-height:1.2;overflow-wrap:anywhere}
.rt-face .rt-ar{font-size:13px;font-weight:800;color:#3a5c75}
.rt-face:hover{border-color:var(--primary,#23799f)}
.rt-face:focus-visible,.rt-in:focus-visible,.rt-btn:focus-visible,.rt-skip:focus-visible{outline:3px solid #f7b267;outline-offset:2px}
.rt-face[aria-pressed="true"]{border-color:var(--primary,#23799f);background:#e3f1f7;transform:translateY(-3px) scale(1.04);box-shadow:0 5px 0 var(--primary,#23799f)}
.rt-face[aria-pressed="true"] i{animation:rt-hop .45s}
.rt-lab{display:block;margin:14px 2px 5px;font-size:14.5px;font-weight:800;text-align:left;color:#3a5c75}
.rt-lab .rt-ar{text-align:right;font-size:14px}
.rt-in{display:block;width:100%;font:inherit;font-size:17px;font-weight:700;color:#1f3d57;background:#fff;border:3px solid #cfe3ee;border-radius:14px;padding:10px 14px}
.rt-in:focus{outline:none;border-color:var(--primary,#23799f)}
.rt-note{margin:5px 2px 0;font-size:12px;font-weight:700;color:#5d7a8f;text-align:left;line-height:1.3}
.rt-note .rt-ar{text-align:right}
.rt-wants{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.rt-want{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:0;min-height:58px;font:inherit;color:inherit;cursor:pointer;
  background:#fff;border:3px solid #cfe3ee;border-radius:14px;padding:6px 3px;font-size:12.5px;font-weight:900;line-height:1.2;transition:border-color .12s,background .12s}
.rt-want .rt-ar{font-size:13px;font-weight:800;color:#3a5c75}
.rt-want:hover{border-color:var(--primary,#23799f)}
.rt-want:focus-visible{outline:3px solid #f7b267;outline-offset:2px}
.rt-want[aria-pressed="true"]{border-color:var(--primary,#23799f);background:#e3f1f7;box-shadow:inset 0 0 0 1px var(--primary,#23799f)}
.rt-more.rt-nudge .rt-want{animation:rt-nudge .5s}
.rt-low .rt-head img{height:70px}
.rt-low .rt-q{font-size:18px;margin:8px 0 6px}.rt-low .rt-q .rt-ar{font-size:16px}
.rt-low .rt-lab{margin-top:9px}
/* the buttons stay in view while the pop-up scrolls inside itself */
.rt-acts{display:flex;flex-direction:column;align-items:center;gap:4px;position:sticky;bottom:-18px;z-index:1;
  margin:6px -20px -18px;padding:10px 20px 18px;background:linear-gradient(rgba(255,248,234,0),#fff8ea 10px)}
.rt-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:900;font-size:19px;border:0;border-radius:16px;padding:11px 30px;min-height:52px;min-width:200px;cursor:pointer;
  background:var(--primary,#23799f);color:#fff;box-shadow:0 4px 0 var(--primary-d,#1b6182);transition:transform .08s}
.rt-btn:active{transform:translateY(2px);box-shadow:0 2px 0 var(--primary-d,#1b6182)}
.rt-btn:disabled{opacity:.45;cursor:default}
.rt-skip{font:inherit;font-size:15px;font-weight:800;color:#3a5c75;background:none;border:0;padding:9px 14px;min-height:40px;cursor:pointer;text-decoration:underline}
.rt-done{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0 4px}
.rt-done img{height:150px;animation:rt-hop .6s}
.rt-done h2{margin:0;font-size:28px;font-weight:900}
.rt-done p{margin:0;font-size:17px;font-weight:800;color:#3a5c75}
@keyframes rt-fade{from{opacity:0}to{opacity:1}}
@keyframes rt-pop{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}
@keyframes rt-nudge{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
@keyframes rt-hop{0%,100%{transform:none}35%{transform:translateY(-9px) scale(1.12)}70%{transform:translateY(2px)}}
@media (max-width:520px){
  .rt-p{padding:14px 12px;border-radius:24px}
  .rt-head img{height:78px}
  .rt-bub{font-size:15px;padding:8px 11px}.rt-bub .rt-ar{font-size:14.5px}
  .rt-q{font-size:19px;margin:10px 0 7px}.rt-q .rt-ar{font-size:16.5px}
  .rt-faces{gap:4px}
  .rt-face{border-width:2px;border-radius:13px;padding:7px 1px 6px}
  .rt-face i{font-size:27px}
  .rt-face span{font-size:11px}.rt-face .rt-ar{font-size:11.5px}
  .rt-lab{margin-top:11px}
  .rt-want{border-width:2px;border-radius:12px;min-height:50px;font-size:11.5px}.rt-want .rt-ar{font-size:12px}
  .rt-low .rt-head img{height:56px}
  .rt-low .rt-q{font-size:16.5px;margin:6px 0 5px}.rt-low .rt-q .rt-ar{font-size:15px}
  .rt-low .rt-face{padding:5px 1px 4px}.rt-low .rt-face i{font-size:23px}
  .rt-acts{bottom:-14px;margin:4px -12px -14px;padding:8px 12px 14px}
  .rt-done img{height:120px}
}
@media (max-width:340px){ .rt-face span{font-size:10px}.rt-face .rt-ar{font-size:10.5px}.rt-face i{font-size:24px} }
@media (max-width:340px),(max-height:600px) and (orientation:portrait){
  .rt-p{padding:12px 10px}
  .rt-head img{height:60px}
  .rt-bub{font-size:14px;padding:6px 10px}.rt-bub .rt-ar{font-size:13.5px}
  .rt-q{font-size:16.5px;margin:8px 0 6px}.rt-q .rt-ar{font-size:15.5px}
  .rt-lab{margin:9px 2px 4px;font-size:13.5px}.rt-lab .rt-ar{font-size:13px}
  .rt-in{padding:8px 12px;font-size:16px}
  .rt-note{font-size:11px}
  .rt-want{min-height:46px;font-size:10.5px;padding:4px 2px}.rt-want .rt-ar{font-size:11px}
  .rt-acts{bottom:-12px;margin:2px -10px -12px;padding:6px 10px 12px;gap:0}
  .rt-btn{min-height:46px;padding:8px 24px;font-size:17px}
}
@media (max-height:520px) and (orientation:landscape){
  .rt-p{max-width:640px;padding:10px 16px}
  .rt-head img{height:54px}
  .rt-bub{font-size:14.5px;padding:6px 10px}.rt-bub .rt-ar{display:none}
  .rt-q{font-size:17px;margin:6px 0 5px}.rt-q .rt-ar{display:inline;font-size:16px;margin-left:8px}
  .rt-face{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:0 5px;padding:4px 2px}
  .rt-face i{font-size:22px}
  .rt-lab{margin:7px 2px 3px;display:flex;justify-content:space-between;gap:10px}
  .rt-in{padding:7px 12px;font-size:16px}
  .rt-note{display:none}
  .rt-wants{grid-template-columns:repeat(6,minmax(0,1fr))}
  .rt-want{min-height:44px;font-size:11px;padding:3px 2px}.rt-want .rt-ar{font-size:11.5px}
  .rt-acts{flex-direction:row;justify-content:center;gap:10px;bottom:-10px;margin:2px -16px -10px;padding:6px 16px 10px}
  .rt-btn{min-height:44px;padding:8px 26px;font-size:17px}
  .rt-done img{height:84px}
}
@media (prefers-reduced-motion:reduce){ .rt-ov,.rt-ov *{animation:none!important;transition:none!important} }`;

  const rateText = v => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, RATE_TEXT_MAX);
  function ratePlayed(id) {
    const c = chProf(id);
    return !!((c.quest || {}).plays || (c.game || {}).plays || c.dailyLast || Object.keys(c.cards || {}).length);
  }
  /* true when this player has finished something in the chapter and has not been asked yet */
  function rateDue(id) {
    id = id || chapterId(); const p = player();
    return !!(p && p.name && chapterById(id) && !chProf(id).rate && ratePlayed(id) && !rateRecent());
  }
  /* a player who was asked for his opinion (rated or skipped) in any unit is not asked again for 7 days (owner, 7 Dec 2026) */
  const RATE_GAP_DAYS = 7;
  function rateRecent() {
    const t = today(), ch = prof().ch || {};
    return Object.keys(ch).some(k => { const r = (ch[k] || {}).rate; return r && r.on && dayDiff(r.on, t) < RATE_GAP_DAYS; });
  }
  let rateSending = false;
  async function rateFlush() {
    if (rateSending || !(store.load().fb || []).length) return;
    rateSending = true;
    try {
      const db = await LB.ready(); if (!db) return;                 // no online board on this page: keep waiting
      const fs = LB._fs;
      for (const it of store.load().fb || []) {
        const data = Object.assign({}, it); delete data.id; data.at = fs.serverTimestamp();
        try {
          await Promise.race([fs.setDoc(fs.doc(db, 'feedback', it.id), data), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 8000))]);
          store.update(s => { s.fb = (s.fb || []).filter(x => x.id !== it.id); });
        } catch (e) { console.warn('Feedback is waiting on this device:', (e && e.code) || e); break; }
      }
    } catch (e) { console.warn(e); } finally { rateSending = false; }
  }
  function rateSave(choice, text, from, id, wants) {
    const p = player() || {};
    updateChProf(c => { c.rate = { v: choice ? choice.v : 0, on: today() }; }, id);   // v 0 = asked and skipped
    if (!choice) return;
    store.update(s => {
      s.fb = (s.fb || []).slice(-29);                                // the document id is random, so it cannot be guessed from the Champions board
      s.fb.push({ id: rid(), rating: choice.v, label: choice.en, text: rateText(text), wants: (wants || []).join(','), chapter: id, grade: p.grade || 'g5', track: p.track || 'lang', name: p.name || '', from: from || '' });
    });
    ga('chapter_rating', { rating: choice.v, rating_label: choice.en, chapter: id });   // number only, no name and no text
    rateFlush();
  }
  let rateOpen = null;
  /* shows the rating pop-up; the promise ends when the child has sent or skipped it */
  function rateAsk(from, id) {
    if (rateOpen) return rateOpen;
    id = id || chapterId();
    const ch = chapterById(id), p = player();
    if (!ch || !p) return Promise.resolve(false);
    if (!document.getElementById('rt-css')) { const st = document.createElement('style'); st.id = 'rt-css'; st.textContent = RATE_CSS; document.head.appendChild(st); }
    return (rateOpen = new Promise(res => {
      const back = document.activeElement;
      const o = document.createElement('div'); o.className = 'rt-ov';
      o.innerHTML = `<div class="rt-p" role="dialog" aria-modal="true" aria-labelledby="rt-q">
        <div class="rt-head">
          <img id="rt-koko" src="assets/parrot_wave.png" alt="">
          <div class="rt-bub" id="rt-bub" aria-live="polite">Wait, <b>${esc(p.name)}</b>! Can I ask you something?<span class="rt-ar">استنى يا بطل! ممكن أسألك سؤال؟</span></div>
        </div>
        <h2 class="rt-q" id="rt-q">How was <b>${esc(ch.title)}</b>?<span class="rt-ar">إيه رأيك في الفصل ده؟</span></h2>
        <div class="rt-faces" role="group" aria-label="Pick one">
          ${RATE_CHOICES.map(c => `<button type="button" class="rt-face" data-v="${c.v}" aria-pressed="false"><i aria-hidden="true">${c.face}</i><span>${c.en}</span><span class="rt-ar">${c.ar}</span></button>`).join('')}
        </div>
        <div class="rt-more" id="rt-more" hidden>
          <p class="rt-lab" id="rt-wl">What should Reesho add or change?<span class="rt-ar">نضيف إيه أو نغيّر إيه؟</span></p>
          <div class="rt-wants" role="group" aria-labelledby="rt-wl">
            ${RATE_WANTS.map(w => `<button type="button" class="rt-want" data-k="${w.k}" aria-pressed="false"><span>${w.i} ${w.en}</span><span class="rt-ar">${w.ar}</span></button>`).join('')}
          </div>
        </div>
        <label class="rt-lab" for="rt-in" id="rt-lab"></label>
        <input class="rt-in" id="rt-in" type="text" dir="auto" maxlength="${RATE_TEXT_MAX}" autocomplete="off" enterkeyhint="send" placeholder="I wish… · نفسي في…">
        <p class="rt-note">Please don’t write phone numbers or addresses.<span class="rt-ar">من فضلك لا تكتب أرقام تليفونات أو عناوين</span></p>
        <div class="rt-acts">
          <button type="button" class="rt-btn" id="rt-send" disabled>Send ▸</button>
          <button type="button" class="rt-skip" id="rt-skip">Not now · مش دلوقتي</button>
        </div>
      </div>`;
      document.body.appendChild(o);
      const q = s => o.querySelector(s), faces = [...o.querySelectorAll('.rt-face')], input = q('#rt-in'), send = q('#rt-send'), koko = q('#rt-koko');
      const more = q('#rt-more'), wantBtns = [...o.querySelectorAll('.rt-want')];
      const LAB = { free: 'Tell Reesho more, in one line (if you like)<span class="rt-ar">اكتب رأيك في سطر واحد (لو تحب)</span>',
        low: 'Or write your idea in one line<span class="rt-ar">أو اكتب فكرتك في سطر واحد</span>' };
      q('#rt-lab').innerHTML = LAB.free;
      const wanted = () => wantBtns.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.k);
      wantBtns.forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); sfx.tick(); });
      let pick = null, closed = false;
      const close = (sent) => {
        if (closed) return; closed = true;
        document.removeEventListener('keydown', onKey, true);
        o.remove(); rateOpen = null;
        try { if (back && back.focus && document.contains(back)) back.focus({ preventScroll: true }); } catch (e) {}
        if (sent && pick && pick.v >= 3 && tgDue()) tgAsk('rating').then(() => res(sent));   // after a good rating: a light invitation to the Telegram channel
        else res(sent);
      };
      const bub = (en, ar) => { q('#rt-bub').innerHTML = `${en}<span class="rt-ar">${ar}</span>`; };
      faces.forEach(b => b.onclick = () => {
        pick = RATE_CHOICES.find(c => c.v === +b.dataset.v);
        faces.forEach(x => x.setAttribute('aria-pressed', x === b));
        send.disabled = false; sfx.tick();
        koko.src = `assets/parrot_${pick.mood}.png`; koko.classList.remove('rt-hop'); void koko.offsetWidth; koko.classList.add('rt-hop');
        bub(pick.say, pick.sayAr);
        const low = pick.v <= RATE_LOW;                              // a low rating: Reesho must ask what to add or change
        if (low && more.hidden) voice('better');
        more.hidden = !low; q('.rt-p').classList.toggle('rt-low', low); q('#rt-lab').innerHTML = low ? LAB.low : LAB.free;
        input.placeholder = low ? 'I want… · عايز…' : 'I wish… · نفسي في…';
        if (low) setTimeout(() => { try { more.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }, 60);
      });
      const submit = () => {
        if (closed) return;
        if (!pick) { bub('First tap one of the faces!', 'اختار وش من الوشوش الأول'); koko.src = 'assets/parrot_point.png'; faces[2].focus(); return; }
        const low = pick.v <= RATE_LOW, wants = low ? wanted() : [];
        if (low && !wants.length && !rateText(input.value)) {
          bub('Pick one of these, or write your idea!', 'اختار حاجة من دول أو اكتب فكرتك'); koko.src = 'assets/parrot_point.png';
          more.classList.remove('rt-nudge'); void more.offsetWidth; more.classList.add('rt-nudge');
          try { more.scrollIntoView({ block: 'nearest' }); } catch (e) {}
          return;
        }
        rateSave(pick, input.value, from, id, wants);
        sfx.ok(); voice('thanks');
        q('.rt-p').innerHTML = `<div class="rt-done" role="status"><img src="assets/parrot_celebrate.png" alt="">
          <h2>Thank you, ${esc(p.name)}!</h2><p class="rt-ar">شكرًا يا بطل! رأيك وصل لريشو</p></div>`;
        const said = bufs.thanks ? (LEAD.thanks + bufs.thanks.duration) * 1000 + 250 : 0;   // wait for Reesho's whole "thank you" before moving on
        setTimeout(() => close(true), isMuted() ? 1500 : Math.max(1800, Math.min(said, 6000)));
      };
      send.onclick = submit;
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      input.addEventListener('focus', () => setTimeout(() => { try { input.scrollIntoView({ block: 'center' }); } catch (e) {} }, 350));   // stay above the phone keyboard
      q('#rt-skip').onclick = () => { rateSave(null, '', from, id); close(false); };
      function onKey(e) {
        if (closed) return;
        if (e.key === 'Escape') { e.preventDefault(); q('#rt-skip').click(); return; }
        if (e.key !== 'Tab') return;                                 // keep the keyboard inside the pop-up
        const f = [...o.querySelectorAll('button:not(:disabled), input')]; if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (!o.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      document.addEventListener('keydown', onKey, true);
      try { faces[faces.length - 1].focus({ preventScroll: true }); } catch (e) {}
      voice('rate');                                               // Reesho asks out loud (the pop-up always follows a tap, so phones allow the sound)
    }));
  }
  /* asks before the player follows one of the "leaving" links or buttons inside `root`, then lets the click go on */
  function rateGuard(root, selector, from) {
    let busy = false, asked = false;                                 // asked: at most once per page, even if the save failed
    root.addEventListener('click', e => {
      const a = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (!a || busy || asked || e.ctrlKey || e.metaKey || e.shiftKey || !rateDue()) return;
      e.preventDefault(); e.stopPropagation();
      busy = true;
      rateAsk(from).then(() => { asked = true; busy = false; a.click(); });
    }, true);
  }
  window.addEventListener('load', () => setTimeout(rateFlush, 2500));

  /* ---------- the Telegram channel: a light invitation to follow what is new on the site ----------
     The players are children, so Reesho talks to the child but the invitation is for a parent ("ask Mum or Dad").
     Kept for the whole device in store.tg: seen = the last day the pop-up was shown, no = the last "not now", go = the channel button was tapped.
     The pop-up comes at most once in 7 days, not for 30 days after "not now", and never again after the button was tapped.
     It never appears during play: only after a good rating, or when a child taps a chapter that is still closed (tgSoon).
     Any link with data-tg="place" counts as tapping the channel button; the place goes to the statistics (telegram_click). */
  const TG_URL = 'https://t.me/motafawek';
  /* Facebook page (owner, 5 Dec 2026): links carry data-fb="place" → GA facebook_click */
  const FB_URL = 'https://www.facebook.com/profile.php?id=61597109675268';
  const FB_ICON = '<svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true" class="fbI"><clipPath id="fbClip"><circle cx="24" cy="24" r="24"/></clipPath><circle cx="24" cy="24" r="24" fill="#1877f2"/><path clip-path="url(#fbClip)" fill="#fff" d="M26.9 48V29.2h5.6l.9-6.6h-6.5v-4.2c0-1.9.6-3.2 3.3-3.2h3.4V9.3c-.6-.1-2.6-.3-5-.3-5 0-8.3 3-8.3 8.6v5H14.7v6.6h5.6V48z"/></svg>';
  document.addEventListener('click', e => { const a = e.target && e.target.closest ? e.target.closest('a[data-fb]') : null; if (a) ga('facebook_click', { from: a.dataset.fb || '' }); }, true);
  const TG_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M21.9 4.3 18.7 19.6c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.5-.6-.2L6.2 13.3l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z"/></svg>';
  const TG_CSS = `
.tg-p{max-width:430px}
.tg-p .rt-head{align-items:center}
.tg-p[dir=rtl] .rt-head{text-align:right}
.tg-p .rt-bub{font-size:17px;line-height:1.5}
.tg-go{background:#229ed9!important;box-shadow:0 4px 0 #1b7fb0!important;text-decoration:none}
.tg-go:active{box-shadow:0 2px 0 #1b7fb0!important}
.tg-note{margin:10px 2px 0;font-size:13px;font-weight:700;color:#5d7a8f;line-height:1.4}`;
  const tgState = () => store.load().tg || {};
  const tgMark = k => store.update(s => { s.tg = s.tg || {}; s.tg[k] = today(); });
  const tgEvent = (name, from) => ga(name, { from: from || '' });
  const tgJoined = () => !!tgState().go;
  function tgDue() { const t = tgState(), d = today(); return !t.go && !(t.seen && dayDiff(t.seen, d) < 7) && !(t.no && dayDiff(t.no, d) < 30); }
  document.addEventListener('click', e => {
    const a = e.target && e.target.closest ? e.target.closest('a[data-tg]') : null;
    if (a) { tgMark('go'); tgEvent('telegram_click', a.dataset.tg); }
  }, true);
  let tgOpen = null;
  /* the pop-up. o.html: Reesho's words (otherwise the usual invitation); o.asked: the child asked for it (tgSoon), so closing it is not a "not now" */
  function tgAsk(from, o) {
    if (tgOpen) return tgOpen;
    o = o || {};
    [['rt-css', RATE_CSS], ['tg-css', TG_CSS]].forEach(([id, css]) => { if (!document.getElementById(id)) { const st = document.createElement('style'); st.id = id; st.textContent = css; document.head.appendChild(st); } });
    const joined = tgJoined() && !o.link;   // o.link: always show the channel button (a locked term review)
    tgMark('seen'); tgEvent('telegram_shown', from);
    return (tgOpen = new Promise(res => {
      const back = document.activeElement, ov = document.createElement('div'); ov.className = 'rt-ov';
      const words = o.html || T('Want to know when a new chapter or game arrives? Ask Mum or Dad to follow the <b>Motafawek</b> channel on Telegram.',
        G('عايز تعرف أول ما ينزل فصل جديد أو لعبة جديدة؟ خلّي بابا أو ماما يتابعوا قناة <b>متفوّق</b> على تليجرام.', 'عايزة تعرفي أول ما ينزل فصل جديد أو لعبة جديدة؟ خلّي بابا أو ماما يتابعوا قناة <b>متفوّق</b> على تليجرام.'));
      ov.innerHTML = `<div class="rt-p tg-p" role="dialog" aria-modal="true" aria-labelledby="tg-bub"${isAr() ? ' dir="rtl"' : ''}>
        <div class="rt-head"><img src="assets/parrot_point.png" alt=""><div class="rt-bub" id="tg-bub">${words}</div></div>
        ${joined ? '' : `<p class="tg-note">${T('The channel is for parents: only news about the site, no chat.', 'القناة لأولياء الأمور: أخبار الموقع فقط، بدون محادثات.')}</p>`}
        <div class="rt-acts">
          ${joined ? '' : `<a class="rt-btn tg-go" id="tg-go" href="${TG_URL}" target="_blank" rel="noopener" data-tg="${esc(from || '')}">${TG_ICON}<span>${T('Open the channel', 'افتح القناة')}</span></a>`}
          <button type="button" class="${joined ? 'rt-btn' : 'rt-skip'}" id="tg-no">${joined || o.asked ? T('OK', 'تمام') : T('Not now', 'مش دلوقتي')}</button>
        </div></div>`;
      document.body.appendChild(ov);
      let closed = false;
      const close = how => {
        if (closed) return; closed = true;
        document.removeEventListener('keydown', onKey, true);
        if (how === 'no' && !o.asked && !joined) { tgMark('no'); tgEvent('telegram_later', from); }
        ov.remove(); tgOpen = null;
        try { if (back && back.focus && document.contains(back)) back.focus({ preventScroll: true }); } catch (e) {}
        res(how === 'go');
      };
      const go = ov.querySelector('#tg-go'), no = ov.querySelector('#tg-no');
      if (go) go.addEventListener('click', () => setTimeout(() => close('go'), 0));   // the link opens in a new tab; the click is counted by the [data-tg] listener
      no.onclick = () => { sfx.tick(); close('no'); };
      function onKey(e) {
        if (closed) return;
        if (e.key === 'Escape') { e.preventDefault(); close('no'); return; }
        if (e.key !== 'Tab') return;                                 // keep the keyboard inside the pop-up
        const f = [go, no].filter(Boolean), first = f[0], last = f[f.length - 1];
        if (!ov.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      document.addEventListener('keydown', onKey, true);
      try { (go || no).focus({ preventScroll: true }); } catch (e) {}
    }));
  }
  /* a child tapped a chapter that is not open yet: Reesho says it is coming, and where the news will be */
  function tgSoon(title, review) {
    const t = `<b>${esc(title || '')}</b>`;
    if (review) return tgAsk('soon', { asked: true, link: true,   // a locked term review (owner, 25 Dec 2026): the lock and the channel link
      html: T(`🔒 ${t} is coming soon. We will announce its opening on the <b>Motafawek</b> channel on Telegram.`, `🔒 ${t} قريبًا. سنعلن عن موعد الفتح في قناة <b>متفوّق</b> على تليجرام.`) });
    return tgAsk('soon', { asked: true, html: tgJoined()
      ? T(`${t} is coming soon! I will announce it on the Telegram channel.`, `${t} جاي قريب! هنعلن عنه في قناة تليجرام.`)
      : T(`${t} is coming soon! Want to know as soon as it opens? Ask Mum or Dad to follow the <b>Motafawek</b> channel on Telegram.`,
        G(`${t} جاي قريب! عايز تعرف أول ما يتفتح؟ خلّي بابا أو ماما يتابعوا قناة <b>متفوّق</b> على تليجرام.`, `${t} جاي قريب! عايزة تعرفي أول ما يتفتح؟ خلّي بابا أو ماما يتابعوا قناة <b>متفوّق</b> على تليجرام.`)) });
  }
  const tg = { URL: TG_URL, ICON: TG_ICON, due: tgDue, ask: tgAsk, soon: tgSoon, joined: tgJoined };
  const rate = { due: rateDue, ask: rateAsk, guard: rateGuard, flush: rateFlush, CHOICES: RATE_CHOICES, WANTS: RATE_WANTS };


  /* ---------- «تنقّل» menu (owner, 6 Nov 2026: going back must be easy and clear) ----------
     A labeled button fixed at the bottom corner of every inside page opens one sheet with big, named buttons:
     home page, all units, this unit's map, adventures, Motafawek Stars. Not on the home page or the owner's pages. */
  function navMenu() {
    const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (/^(index|admin|reviews|progress|contact|parent)\.html$/.test(page) || page === '' || !player() || document.getElementById('si-nav')) return;
    const css = document.createElement('style');
    css.textContent = `#si-nav{display:inline-flex;align-items:center;gap:6px;flex:none;background:#f2b134;color:#1f3d57;border:3px solid #fff;border-radius:999px;padding:7px 16px;
      font:900 17px Cairo,Nunito,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(31,61,87,.35);white-space:nowrap;animation:siNavHi 1.2s ease 2}
      #si-nav.fixed{position:fixed;z-index:60;top:calc(10px + env(safe-area-inset-top,0px));left:10px}
      #si-nav:hover{filter:brightness(1.05)}#si-nav:focus-visible{outline:3px solid #1f3d57;outline-offset:2px}
      @keyframes siNavHi{50%{transform:scale(1.12)}}
      @media (prefers-reduced-motion:reduce){#si-nav{animation:none}}
      .si-navO{position:fixed;inset:0;z-index:200;background:rgba(20,40,60,.55);display:flex;align-items:flex-end;justify-content:center}
      .si-navO[hidden]{display:none}
      .si-navP{background:#fffaf0;width:min(520px,100%);border-radius:24px 24px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom,0px));display:grid;gap:10px;font-family:Cairo,Nunito,sans-serif;max-height:100%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box}
      .si-navP h2{margin:0 0 4px;font-size:20px;font-weight:900;color:#1f3d57;text-align:center}
      .si-navP a,.si-navP button{display:flex;align-items:center;gap:12px;text-decoration:none;color:#1f3d57;background:#fff;border:3px solid #cfe3ee;border-radius:16px;padding:12px 14px;font:800 18px Cairo,Nunito,sans-serif;text-align:start;cursor:pointer}
      .si-navP a .i{font-size:26px;flex:none}.si-navP a small{display:block;font-size:13px;font-weight:700;color:#3a5c75}
      .si-navP a.here{border-color:#2e9e6b;background:#e3f6ea}
      .si-navP button.x{justify-content:center;position:sticky;bottom:0;z-index:1;background:#eef3f7;border-color:#eef3f7}
      .si-navP a.fbrow{border-color:#c9dcfb;background:#f3f7ff}.si-navP a.fbrow .i{display:flex}.si-navP a.fbrow .i svg{width:26px;height:26px}
      .si-navP a.tgrow{border-color:#bfe3f5;background:#f2faff}.si-navP a.tgrow .i{color:#229ed9;display:flex}.si-navP a.tgrow .i svg{width:26px;height:26px}
      .si-tgfoot{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:22px auto 14px;padding:0 16px}
      .si-tgfoot a{display:inline-flex;align-items:center;gap:7px;color:#3a5c75;background:rgba(255,250,240,.85);border:2px solid #d6e9f3;border-radius:999px;padding:6px 14px;font:800 14px Cairo,Nunito,sans-serif;text-decoration:none}
      .si-tgfoot a svg{color:#229ed9;width:18px;height:18px;flex:none}.si-tgfoot a:hover{border-color:#229ed9}.si-tgfoot a.fb:hover{border-color:#1877f2}
      @media (max-width:420px){#si-nav{padding:6px 12px;font-size:15px}}
      @media (max-height:520px) and (orientation:landscape){#si-nav{padding:5px 12px;font-size:14px}.si-navP{gap:6px;padding:10px}.si-navP a{padding:7px 12px;font-size:16px}}`;
    document.head.appendChild(css);
    const ch = chapter(), items = [
      ['index.html', '🏠', T('Home page', 'الصفحة الرئيسية'), T('Change player', 'تغيير اللاعب')],
      ['chapters.html', '📚', T('All units and subjects', 'كل الوحدات والمواد'), ''],
      ['aquarium.html', '🐠', T('Motafawek aquarium', 'حوض متفوّق'), fishLine()],
      ['champions.html', '⭐', T('Motafawek Stars', 'نجوم متفوّق'), '']   // 15 Dec 2026 (owner): unit map, adventures and rules left the menu; they are reached from their pages
    ].filter(Boolean);
    const btn = document.createElement('button');
    btn.id = 'si-nav'; btn.type = 'button'; btn.innerHTML = `☰ <span>${T('Menu', 'القائمة')}</span>`;
    btn.setAttribute('aria-haspopup', 'dialog');
    const o = document.createElement('div');
    o.className = 'si-navO'; o.hidden = true; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', T('Go to', 'روح على'));
    o.innerHTML = `<div class="si-navP"><h2>${T('Where to?', G('تحب تروح فين؟', 'تحبي تروحي فين؟'))}</h2>${items.map(([h, i, t, sub]) =>
      `<a href="${h}"${h === page ? ' class="here" aria-current="page"' : ''}><span class="i" aria-hidden="true">${i}</span><span>${esc(t)}${sub ? `<small>${esc(sub)}</small>` : ''}</span></a>`).join('')}
      ${install.standalone() ? '' : `<button type="button" data-addhome><span style="font-size:26px;flex:none" aria-hidden="true">📲</span><span>${T('Add to Home Screen', 'إضافة إلى الشاشة الرئيسية')}</span></button>`}
      ${window.NEWS_SIGNUP && !trackingOff() ? `<button type="button" data-news><span style="font-size:26px;flex:none" aria-hidden="true">📣</span><span>${T('Sign up for our news', 'سجّل ليصلك الجديد')}<small style="display:block;font-size:13px;font-weight:700;color:#3a5c75">${T('For parents: WhatsApp and email', 'لأولياء الأمور: على واتساب والبريد')}</small></span></button>` : ''}
      <a class="tgrow" href="${TG_URL}" target="_blank" rel="noopener" data-tg="menu"><span class="i" aria-hidden="true">${TG_ICON}</span><span>${T('Motafawek channel on Telegram', 'قناة متفوّق على تليجرام')}<small>${T('For parents: news of new units and games', 'لأولياء الأمور: أخبار الوحدات والألعاب الجديدة')}</small></span></a>
      <a class="fbrow" href="${FB_URL}" target="_blank" rel="noopener" data-fb="menu"><span class="i" aria-hidden="true">${FB_ICON}</span><span>${T('Motafawek on Facebook', 'صفحة متفوّق على فيسبوك')}<small>${T('Tips, new games and news for parents', 'نصايح وألعاب جديدة وأخبار لأولياء الأمور')}</small></span></a>
      <button type="button" class="x">${T('Close', 'إغلاق')} ✕</button></div>`;
    const close = () => { o.hidden = true; btn.focus(); };
    btn.onclick = () => { o.hidden = false; const f = o.querySelector('a'); if (f) f.focus(); };
    const ah = o.querySelector('[data-addhome]'); if (ah) ah.onclick = () => { close(); install.go('menu'); };
    const nw = o.querySelector('[data-news]'); if (nw) nw.onclick = () => { close(); news.open('menu'); };
    o.addEventListener('click', e => { if (e.target === o || e.target.closest('.x')) close(); });
    o.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    document.body.append(o);
    /* a quiet Telegram line at the very end of the browse pages (never on quiz or game pages, never a pop-up) */
    if (/^(chapters|map|adventures|champions|wardrobe)\.html$/.test(page) && !document.querySelector('.si-tgfoot')) {
      const f = document.createElement('div'); f.className = 'si-tgfoot';
      f.innerHTML = `<a href="${TG_URL}" target="_blank" rel="noopener" data-tg="footer">${TG_ICON}<span>${T('New units are announced on our Telegram channel', 'الوحدات الجديدة بنعلن عنها في قناة تليجرام')}</span></a><a class="fb" href="${FB_URL}" target="_blank" rel="noopener" data-fb="footer">${FB_ICON}<span>${T('Follow us on Facebook', 'تابعنا على فيسبوك')}</span></a>`;
      (document.querySelector('main') || document.body).append(f);
    }
    /* the button goes at the top, in the page's header (first thing in its .hud, or beside its back link);
       game pages build their header a moment later, so wait for it, and stay pinned at the top corner until then */
    const place = () => {
      const hud = document.querySelector('header .hud'), back = document.querySelector('header a.home, header #back, a.home');
      if (hud) { btn.classList.remove('fixed'); hud.prepend(btn); return true; }
      if (back) { btn.classList.remove('fixed'); back.after(btn); return true; }
      return false;
    };
    if (!place()) {
      btn.classList.add('fixed'); document.body.append(btn);
      const mo = new MutationObserver(() => { if (place()) mo.disconnect(); });
      mo.observe(document.body, { childList: true, subtree: true });
      setTimeout(() => mo.disconnect(), 5000);
    }
  }
  /* «الشبكة» (owner, 10 Nov 2026): a student who earned no points for NET_DAYS days finds their fish caught in a net. Only the
     owner of the fish sees the net (aquarium.html); it stays there, whatever the days, until the student cuts its 5 strings in
     the rescue game (quiz.html#rescue: one string per right answer). Kept as p.net = { in: day caught, out: day freed }; two
     dates so the sync merge (later date wins) keeps a fish freed on one device free on the other. Eggs (< 100 XP) are never caught. */
  const NET_DAYS = 3, NET_STRINGS = 5, NET_MIN_XP = 100;
  const dayMs = s => { const [y, m, d] = String(s || '').split('-').map(Number); return y ? new Date(y, m - 1, d).getTime() : 0; };
  const daysAgo = s => { const t = dayMs(s); return t ? Math.round((dayMs(today()) - t) / 864e5) : null; };
  function inNet(p = prof()) { const n = p.net || {}; return !!n.in && !(n.out && n.out >= n.in); }
  function checkNet() {
    if (!player()) return false;
    const p = prof(), d = daysAgo(p.lx);
    if (!inNet(p) && d !== null && d >= NET_DAYS && (p.xp || 0) >= NET_MIN_XP) updateProf(q => { q.net = Object.assign({}, q.net, { in: today(), away: d }); });
    return inNet();
  }
  function freeNet() { updateProf(q => { q.net = Object.assign({}, q.net, { out: today() }); }); try { sync.dirty && sync.dirty(); } catch (e) {} }
  const fishState = () => { const p = prof(); return (p.xp || 0) < NET_MIN_XP ? 'egg' : inNet(p) ? 'net' : (p.lx || '') === today() ? 'fed' : 'hungry'; };
  const fishLine = () => ({ egg: T('Your egg is waiting 🥚', 'بيضتك مستنياك 🥚'), net: T('Your fish is in a net! 🕸', 'سمكتك في الشبكة! 🕸'),
    fed: T('Your fish ate today 🍤', 'سمكتك أكلت النهارده 🍤'), hungry: T('Your fish is hungry 😋', 'سمكتك جعانة 😋') })[fishState()];

  /* «شارك نتيجتك» (13 Nov 2026): a result card (picture) the child sends on WhatsApp. Each share brings a new visitor.
     Phones: the system share sheet with the picture + text; others: a wa.me link with the text. GA event share_result. */
  const SHARE_URL = 'https://motafawek.com/?utm_source=share&utm_medium=result&utm_campaign=share_result';
  function shareText({ stars = 0, score = 0, ch }) {
    const p = player() || {}, name = (p.name || '').trim(), t = chTitle(ch || chapterById(prof().cur)), st = '⭐'.repeat(stars);
    return T(`I${name ? ' (' + name + ')' : ''} finished “${t}” on Motafawek${st ? ' and got ' + st : ''} with ${score} points! Play and learn free with Reesho:`,
      `أنا${name ? ' ' + name : ''} خلّصت «${t}» في متفوّق${st ? ' وأخدت ' + st : ''} و${score} نقطة! العب وذاكر مجانًا مع ريشو:`);
  }
  async function shareCard({ stars = 0, score = 0, ch }) {
    const W = 1080, cv = document.createElement('canvas'); cv.width = cv.height = W;
    const x = cv.getContext('2d'), p = player() || {}, c = ch || chapterById(prof().cur), AR = isAr();
    try { await Promise.race([document.fonts.load('900 60px Cairo'), new Promise(r => setTimeout(r, 1500))]); } catch (e) {}
    const F = (w, n) => `${w} ${n}px Cairo, Nunito, sans-serif`;
    const bg = x.createLinearGradient(0, 0, 0, W); bg.addColorStop(0, '#bfe8d6'); bg.addColorStop(1, '#fff6e3');
    x.fillStyle = bg; x.fillRect(0, 0, W, W);
    x.fillStyle = 'rgba(255,250,240,.95)'; x.beginPath(); x.roundRect ? x.roundRect(60, 330, W - 120, 560, 48) : x.rect(60, 330, W - 120, 560); x.fill();
    x.direction = AR ? 'rtl' : 'ltr'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#1f3d57'; x.font = F(900, 64); x.fillText(T('Motafawek', 'متفوّق'), W / 2, 80);
    try {
      const img = new Image(); img.src = 'assets/parrot_celebrate.png';
      await new Promise((ok, no) => { img.onload = ok; img.onerror = no; setTimeout(no, 2500); });
      const h = 210, w = h * img.naturalWidth / img.naturalHeight; x.drawImage(img, W / 2 - w / 2, 120, w, h);
    } catch (e) {}
    const fit = (txt, size, y, col, wt = 900) => { let n = size; do { x.font = F(wt, n); n -= 2; } while (x.measureText(txt).width > W - 200 && n > 24); x.fillStyle = col; x.fillText(txt, W / 2, y); };
    fit(p.name ? T(`${p.name} did it!`, G(`${p.name} خلّص`, `${p.name} خلّصت`)) : T('Done!', 'خلّصت!'), 72, 420, '#1f3d57');
    fit(`«${chTitle(c)}»`, 56, 520, '#23799f');
    fit(`${subjectName ? subjectName() : ''} · ${gradeName(p.grade)}`, 38, 595, '#3a5c75', 700);
    x.font = F(400, 110); x.fillStyle = '#f2b134'; x.direction = 'ltr';
    x.fillText('★'.repeat(stars) + '☆'.repeat(Math.max(0, 3 - stars)), W / 2, 705);
    x.direction = AR ? 'rtl' : 'ltr';
    fit(T(`${score} points`, `${score} نقطة`), 50, 820, '#2e9e6b');
    fit(T('Play free: motafawek.com', 'العب مجانًا: motafawek.com'), 46, 970, '#e2603f');
    return new Promise(r => cv.toBlob(r, 'image/png'));
  }
  async function share(opts = {}) {
    const text = shareText(opts); let method = 'whatsapp_link';
    try {
      if (navigator.share) {
        let file = null;
        try { const b = await shareCard(opts); if (b) file = new File([b], 'motafawek.png', { type: 'image/png' }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) { method = 'native_image'; await navigator.share({ files: [file], text: text + ' ' + SHARE_URL }); }
        else { method = 'native_text'; await navigator.share({ text, url: SHARE_URL }); }
      } else window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + SHARE_URL), '_blank', 'noopener');
      ga('share_result', { method, stars: opts.stars || 0 });
      return method;
    } catch (e) { return e && e.name === 'AbortError' ? 'cancelled' : 'failed'; }
  }
  /* «شارك الموقع» (1 Dec 2026, owner): a child or a parent sends the site itself (home page, chapters page). GA event share_site */
  async function shareSite(from) {
    const url = 'https://motafawek.com/?utm_source=share&utm_medium=site&utm_campaign=share_site';
    const text = T('Motafawek: learn the Egyptian curriculum by playing with Reesho the parrot. Games and questions with answers, free:', 'متفوّق: ذاكر منهج مصر وإنت بتلعب مع البغبغان ريشو. ألعاب وأسئلة بالإجابات، مجانًا:');
    let method = 'whatsapp_link';
    try {
      if (navigator.share) { method = 'native'; await navigator.share({ text, url }); }
      else window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
      ga('share_site', { method, from: from || '' });
    } catch (e) {}
  }
  /* the button for a results panel: wireShare(panel, { stars, score }) after the panel is in the page */
  const shareBtn = () => `<button class="btn share" type="button" data-share style="background:#2e9e6b;color:#fff;box-shadow:0 4px 0 #1f7a50;margin:6px auto 2px">📤 ${T('Share your result', G('شارك نتيجتك', 'شاركي نتيجتك'))}</button>`;
  function wireShare(root, opts) { const b = root && root.querySelector('[data-share]'); if (b) b.onclick = () => share(opts); }

  /* «شهادة تقدير» (23 Nov 2026): a certificate the child shares after finishing a chapter's questions with 75% or more
     (right first time). 90% and above = gold «ممتاز», 75-89% = silver «جيد جدًّا». The templates (assets/cert/cert_<gold|silver>_<land|sq>.webp,
     made with ChatGPT, no text in them) get the text drawn on by canvas: landscape (A4, for printing) and square (for sharing). */
  const CERT_MIN = 75, CERT_GOLD = 90;
  const certLevel = pct => pct >= CERT_GOLD ? 'gold' : pct >= CERT_MIN ? 'silver' : null;
  const arDig = v => String(v).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  /* «شهاداتي» (9 Dec 2026): every certificate stays with the child. profile.certs = { chapterId: { p: percent, t: time } } (the best
     one per chapter; p 0 = gold from 3 quest stars, percent unknown). certsOf(profile) also finds the certificates earned before this
     existed: a quest in the activity log (from 26 Nov 2026) with 75% or more right first time, else a chapter with 3 quest stars (≥ 90%). */
  const lvOf = pct => (pct == null || pct === 0 ? 'gold' : certLevel(pct));
  const questPct = e => (e && e.k === 'quest' && e.ch && e.of ? Math.round((e.ok || 0) / e.of * 100) : 0);
  function certsOf(P) {
    P = P || {}; const out = {};
    const put = (ch, p, t) => { if (!chapterById(ch) || (p && !certLevel(p))) return; const o = out[ch]; if (!o || p > o.p || (p === o.p && !o.t && t)) out[ch] = { p, t: t || 0 }; };
    Object.keys(P.certs || {}).forEach(ch => put(ch, P.certs[ch].p || 0, P.certs[ch].t));
    (P.log || []).forEach(e => { const p = questPct(e); if (certLevel(p)) put(e.ch, p, e.t); });
    Object.keys(P.ch || {}).forEach(ch => { const q = P.ch[ch] && P.ch[ch].quest; if (q && q.stars >= 3) put(ch, 0, 0); });
    return Object.keys(out).map(ch => ({ ch, c: chapterById(ch), pct: out[ch].p || null, lv: lvOf(out[ch].p), t: out[ch].t || 0 })).sort((a, b) => (b.t || 0) - (a.t || 0));
  }
  /* copy what certsOf found into profile.certs, so it stays after the log drops old activities (changes the save only when needed) */
  function saveCerts() {
    const P = prof(), L = certsOf(P), C = P.certs || {};
    if (!L.some(x => !C[x.ch] || (x.pct || 0) > (C[x.ch].p || 0))) return L;
    updateProf(p => { p.certs = p.certs || {}; L.forEach(x => { const o = p.certs[x.ch]; if (!o || (x.pct || 0) > (o.p || 0)) p.certs[x.ch] = { p: x.pct || 0, t: x.t || 0 }; }); });
    return L;
  }
  /* fractions of the picture: ribbon centre, rows (y), the stamp circle, the date and the site name; below row .6 the text moves right of Reesho */
  const CERT_LAY = {
    land: { w: 1492, h: 1054, ribbon: [.5, .178, .44], y: { to: .335, name: .43, rule: .492, for: .552, ch: .62, sub: .68, grade: .765, foot: .838 }, wide: .6, wlow: .5, stamp: [.498, .9, .042] },
    sq: { w: 1254, h: 1254, ribbon: [.5, .185, .5], y: { to: .365, name: .455, rule: .52, for: .575, ch: .64, sub: .698, grade: .785, foot: .858 }, wide: .64, wlow: .5, stamp: [.5, .92, .042] }
  };
  let certFontsP;
  function certFonts() {
    if (!certFontsP) certFontsP = Promise.race([Promise.all([['CertDisplayAr', 'lalezar-ar.woff2', '400'], ['CertBodyAr', 'elmessiri-ar-700.woff2', '700'], ['CertDisplayEn', 'fredoka-600.woff2', '600'], ['CertBodyEn', 'nunito-800.woff2', '800']].map(([n, f, w]) => new FontFace(n, `url(assets/fonts/${f})`, { weight: w }).load().then(ff => document.fonts.add(ff)))), new Promise(r => setTimeout(r, 4000))]).catch(() => {});
    return certFontsP;
  }
  /* who = { name, grade, g } of another child (parent page); date = when it was earned (default today); pct null = gold from 3 stars */
  async function certCanvas({ ch, pct, kind = 'land', lang, who, date, train }) {
    const L = CERT_LAY[kind], lvl = lvOf(pct) || 'silver', AR = (lang || (isAr() ? 'ar' : 'en')) === 'ar', t = (en, ar) => (AR ? ar : en), p = who || player() || {}, c = ch || chapterById(prof().cur);
    const cv = document.createElement('canvas'); cv.width = L.w; cv.height = L.h; const x = cv.getContext('2d'), W = L.w, H = L.h, Y = L.y;
    await certFonts();
    const img = new Image(); img.src = `assets/cert/cert_${lvl}_${kind}.webp`;
    await new Promise((ok, no) => { img.onload = ok; img.onerror = no; setTimeout(no, 4000); });
    x.drawImage(img, 0, 0, W, H); x.textAlign = 'center'; x.textBaseline = 'middle';
    /* display (900): Lalezar / Fredoka; body (700, 800): El Messiri / Nunito */
    const F = (w, n, ar) => w >= 900 ? (ar ? `400 ${n}px CertDisplayAr, Cairo, sans-serif` : `600 ${n}px CertDisplayEn, Nunito, sans-serif`) : (ar ? `700 ${n}px CertBodyAr, Cairo, sans-serif` : `800 ${n}px CertBodyEn, Nunito, sans-serif`);
    const navy = '#1f3d57', soft = '#4a6b84', accent = lvl === 'gold' ? '#b4690e' : '#23799f', hasAr = v => /[\u0600-\u06FF]/.test(v);
    /* one centre axis (.5) for every line, so the block reads as a column; fit() shrinks long text to maxw of the width */
    const fit = (txt, size, y, maxw, col, wt = 900, cx = .5) => { const ar = AR || hasAr(txt); let n = size; do { x.direction = ar ? 'rtl' : 'ltr'; x.font = F(wt, n, ar); n -= 2; } while (x.measureText(txt).width > maxw * W && n > 18); x.fillStyle = col; x.fillText(txt, cx * W, y * H); return x.measureText(txt).width; };
    const rule = (y, wd) => { const g = x.createLinearGradient((.5 - wd / 2) * W, 0, (.5 + wd / 2) * W, 0); g.addColorStop(0, accent + '00'); g.addColorStop(.5, accent); g.addColorStop(1, accent + '00'); x.fillStyle = g; x.fillRect((.5 - wd / 2) * W, y * H - 2, wd * W, 4); x.fillStyle = accent; x.save(); x.translate(W / 2, y * H); x.rotate(Math.PI / 4); x.fillRect(-8, -8, 16, 16); x.restore(); };
    const gw = who ? who.g : gender(), g = (m, f) => (gw === 'f' ? f : m), pc = pct == null ? '★★★' : AR ? arDig(pct) + '٪' : pct + '%';
    const word = lvl === 'gold' ? t('Excellent', 'ممتاز') : t('Very good', 'جيد جدًّا');
    const GR = GRADES[p.grade || grade()] || GRADES.g5, sj = subjectById(chSubject(c)) || subject(), sjn = sj ? t(sj.title, sj.titleAr || sj.title) : '';
    const chTxt = AR ? (c.titleAr || c.title) : c.title, name = (p.name || '').trim();
    const [rx, ry, rw] = L.ribbon;
    fit(train ? t('Certificate of Completion', 'شهادة إتمام') : t('Certificate of Achievement', 'شهادة تقدير'), W * (AR ? .07 : .062), ry - .004, rw, navy, 900, rx);
    fit(t('This certificate is proudly awarded to', 'تُمنح هذه الشهادة بكل فخر إلى'), W * .028, Y.to, L.wide, soft, 700);
    fit(name || t('Our champion', 'بطلنا'), W * (AR ? .09 : .078), Y.name, L.wide, navy);
    rule(Y.rule, L.wlow * .8);
    fit(train ? t('for completing the practice for', g('لإتمامه التدريب على', 'لإتمامها التدريب على')) : t('for successfully completing the questions of', g('لإتمامه أسئلة', 'لإتمامها أسئلة')), W * .028, Y.for, L.wlow, soft, 700);
    fit(`«${chTxt}»`, W * .05, Y.ch, L.wlow, accent);
    fit(`${sjn}  ·  ${t(GR[0], GR[1])}`, W * .027, Y.sub, L.wlow, soft, 700);
    if (train) fit(t('Five exam models', 'خمسة نماذج للامتحان'), W * .036, Y.grade, L.wlow, navy);
    else fit(pct == null ? t(`with a grade of ${word}`, `${g('وحصل', 'وحصلت')} على تقدير ${word}`) : t(`with a grade of ${word} (${pc})`, `${g('وحصل', 'وحصلت')} على تقدير ${word} بنسبة ${pc}`), W * .036, Y.grade, L.wlow, navy);
    const [sx, sy, sr] = L.stamp; x.direction = 'ltr'; fit(train ? '✓' : pc, W * .03, sy, sr * 1.7, accent, 900, sx);
    const d = date ? new Date(date) : new Date(), ds = d.toLocaleDateString(AR ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
    fit(ds, W * .024, Y.foot, .2, soft, 700, .665);
    fit('motafawek.com', W * .024, Y.foot, .2, soft, 800, .335);
    return new Promise(r => cv.toBlob(r, 'image/png'));
  }
  /* the certificate of the five term-exam models (exam.html, chapters.html#cert=<exam id>); no mark on it: many of these exams give none */
  function trainCert(id) {
    const e = (window.TERM_EXAMS || []).find(x => x.id === id), p = player(); let m = {}; try { m = JSON.parse(localStorage.getItem('si.examDone') || '{}'); } catch (x) {}
    if (e && p && ((m[p.id] || {})[id] || []).length >= 5) certDialog({ ch: { id, subject: e.subject, grade: e.grade, title: 'Term exam', titleAr: 'امتحان الترم الأول' }, pct: null, train: true });
  }
  function certDialog({ ch, pct, who, date, train }) {
    if (!lvOf(pct)) return;
    const T = who ? (en, ar) => ar : T0;   // the parent page is Arabic
    const o = document.createElement('div'); o.setAttribute('role', 'dialog');
    o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(31,61,87,.6);display:grid;place-items:center;padding:12px;overflow:auto';
    o.innerHTML = `<div style="background:#fff8ea;border-radius:22px;padding:14px;max-width:560px;width:100%;box-shadow:0 12px 40px rgba(0,0,0,.35);text-align:center;font-family:Cairo,Nunito,sans-serif">
      <div style="display:flex;gap:6px;justify-content:center;margin-bottom:10px"><button class="btn" type="button" data-l="ar" style="padding:6px 16px">عربي</button><button class="btn" type="button" data-l="en" style="padding:6px 16px">English</button></div>
      <div id="si-cert-pic" style="min-height:120px;display:grid;place-items:center;color:#3a5c75;font-weight:800">${T('Preparing your certificate…', 'بنجهّز شهادتك…')}</div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
        <button class="btn" type="button" data-cs style="background:#2e9e6b;color:#fff;box-shadow:0 4px 0 #1f7a50" disabled>📤 ${T('Share', 'شارك الشهادة')}</button>
        <button class="btn" type="button" data-cd disabled>⬇️ ${T('Download to print', 'حمّلها للطباعة')}</button>
        <button class="btn" type="button" data-cx>${T('Close', 'إغلاق')}</button></div></div>`;
    document.body.appendChild(o);
    const close = () => o.remove(); o.querySelector('[data-cx]').onclick = close; o.addEventListener('click', e => { if (e.target === o) close(); });
    const nm = k => `motafawek-certificate-${k}.png`, download = (b, f) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); };
    let lang = who || isAr() ? 'ar' : 'en', land, sq, seq = 0;
    const bs = o.querySelector('[data-cs]'), bd = o.querySelector('[data-cd]'), pic = o.querySelector('#si-cert-pic');
    const mark = () => o.querySelectorAll('[data-l]').forEach(b => { const on = b.dataset.l === lang; b.style.background = on ? '#2e9e6b' : ''; b.style.color = on ? '#fff' : ''; });
    async function make() {
      const my = ++seq; mark(); bs.disabled = bd.disabled = true;
      try {
        const [l, q] = await Promise.all([certCanvas({ ch, pct, kind: 'land', lang, who, date, train }), certCanvas({ ch, pct, kind: 'sq', lang, who, date, train })]);
        if (my !== seq) return; land = l; sq = q;
        pic.innerHTML = ''; const im = new Image(); im.src = URL.createObjectURL(land); im.alt = T('Your certificate', 'شهادتك'); im.style.cssText = 'width:100%;border-radius:12px;display:block'; pic.appendChild(im); bs.disabled = bd.disabled = false;
      } catch (e) { pic.textContent = T('Sorry, the certificate could not be made. Try again.', 'معلش، مقدرناش نجهّز الشهادة. حاول تاني.'); }
    }
    o.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (lang !== b.dataset.l) { lang = b.dataset.l; make(); } });
    const certPing = () => { const cc = ch || chapterById(prof().cur) || {}; ownerPing('certificate', { key: cc.id || '', name: who && who.name, grade: who && who.grade, info: `${who ? '(من صفحة ولي الأمر) ' : ''}${train ? 'إتمام التدريب' : (lvOf(pct) === 'gold' ? 'ذهبية «ممتاز»' : 'فضية «جيد جدًّا»') + ' ' + pct + '%'} · ${cc.titleAr || cc.title || ''}` }); };
    bd.onclick = () => { if (land) { download(land, nm('print-' + lang)); ga('certificate', { method: 'download', level: lvOf(pct), pct: pct || 0, lang, from: who ? 'parent' : pageFile() }); certPing(); } };
    bs.onclick = async () => {
      if (!sq) return; const file = new File([sq], nm('share-' + lang), { type: 'image/png' }); let method = 'download';
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) { method = 'native_image'; await navigator.share({ files: [file], text: (train ? T('I finished the five term-exam practice models on Motafawek:', 'أتممت التدريب على خمسة نماذج لامتحان الترم في متفوّق:') : shareText({ ch })) + ' ' + SHARE_URL }); }
        else download(sq, nm('share-' + lang));
        ga('certificate', { method, level: lvOf(pct), pct: pct || 0, lang, from: who ? 'parent' : pageFile() });
        certPing();
      } catch (e) { if (!e || e.name !== 'AbortError') download(sq, nm('share-' + lang)); }
    };
    make();
  }
  /* the button for a results panel (empty under 75%): certBtn(pct) in the panel, then wireCert(panel, { ch, pct }) */
  const certBtn = pct => certLevel(pct) ? `<button class="btn cert" type="button" data-cert style="background:#f2b134;color:#1f3d57;box-shadow:0 4px 0 #c88a14;margin:6px auto 2px">🎓 ${T('Get your certificate', G('احصل على شهادتك', 'احصلي على شهادتك'))}</button>` : '';
  function wireCert(root, opts) { const b = root && root.querySelector('[data-cert]'); if (b) b.onclick = () => certDialog(opts); }
  /* «🎓 شهاداتي»: the list of a child's certificates; each opens certDialog to look at, share or download it again.
     list = certsOf(profile); who/AR for the parent page (another child, Arabic page) */
  function certsDialog(list, who) {
    list = list || saveCerts(); const ar = who ? true : isAr(), t = (en, a) => (ar ? a : en);
    const o = document.createElement('div'); o.setAttribute('role', 'dialog'); o.className = 'si-certs';
    o.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(31,61,87,.6);display:grid;place-items:center;padding:12px;overflow:auto';
    const day = tm => (tm ? new Date(tm).toLocaleDateString(ar ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
    const rows = list.map((x, i) => {
      const sj = subjectById(chSubject(x.c)) || {}, gold = x.lv === 'gold';
      return `<button type="button" data-i="${i}" style="display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:10px 12px;border:2px solid ${gold ? '#f2b134' : '#9cc9de'};border-radius:16px;background:${gold ? '#fff4d6' : '#eef7fb'};cursor:pointer;font:inherit;color:#1f3d57">
        <span style="font-size:30px;flex:none">${gold ? '🥇' : '🥈'}</span>
        <span style="flex:1;min-width:0"><b style="display:block;font-size:15px">${esc(ar ? (x.c.titleAr || x.c.title) : x.c.title)}</b>
        <small style="font-weight:700;color:#3a5c75">${esc(ar ? (sj.titleAr || sj.title || '') : (sj.title || ''))} · ${gold ? t('Excellent', 'ممتاز') : t('Very good', 'جيد جدًّا')}${x.pct ? ` ${t('', 'بنسبة')} <bdi>${ar ? arDig(x.pct) + '٪' : '(' + x.pct + '%)'}</bdi>` : ''}${x.t ? `<br>📅 <bdi>${day(x.t)}</bdi>` : ''}</small></span>
        <span style="flex:none;font-weight:900;color:#23799f">${t('Open', 'افتح')} ⬇️</span></button>`;
    }).join('');
    o.innerHTML = `<div style="background:#fff8ea;border-radius:22px;padding:16px;max-width:520px;width:100%;box-shadow:0 12px 40px rgba(0,0,0,.35);font-family:Cairo,Nunito,sans-serif" dir="${ar ? 'rtl' : 'ltr'}">
      <h2 style="margin:0 0 6px;font-size:20px;font-weight:900;color:#1f3d57">🎓 ${who ? t('Certificates', 'الشهادات') : t('My certificates', 'شهاداتي')}</h2>
      <p style="margin:0 0 10px;font-weight:700;color:#3a5c75;font-size:13.5px">${list.length ? t('Tap a certificate to see it, share it or download it again.', 'اضغط على أي شهادة علشان تشوفها أو تشاركها أو تحمّلها تاني.') : t('Finish a unit challenge with 75% or more right first time to earn a certificate.', 'خلّص تحدي أي وحدة بنسبة ٧٥٪ أو أكتر صح من أول مرة وخد شهادة.')}</p>
      <div style="display:flex;flex-direction:column;gap:8px">${rows}</div>
      <div style="text-align:center;margin-top:12px"><button class="btn" type="button" data-x>${t('Close', 'إغلاق')}</button></div></div>`;
    document.body.appendChild(o);
    const close = () => o.remove(); o.querySelector('[data-x]').onclick = close; o.addEventListener('click', e => { if (e.target === o) close(); });
    o.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const x = list[+b.dataset.i]; certDialog({ ch: x.c, pct: x.pct, who, date: x.t || null }); });
    return o;
  }
  /* ---------- «ثبّت متفوّق على موبايلك» (4 Dec 2026): the site as an app icon on the phone, so children come back ----------
     manifest.webmanifest + sw.js (caches nothing). Android/Chrome: the browser's own install prompt; iPhone: a popup that shows
     Share ⬆️ → «Add to Home Screen». Hidden when opened from the icon, when the browser cannot install, or for 7 days after «لاحقًا». */
  const install = (() => {
    let deferred = null;
    const standalone = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
    const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const hidden = () => { try { return +localStorage.getItem('si.pwaHide') > Date.now(); } catch (e) { return false; } };
    try {
      if (!document.querySelector('link[rel="manifest"]')) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = '/manifest.webmanifest'; document.head.appendChild(l); }
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || window.SI_SW_FORCE)) {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
        /* offline play (11 Dec 2026): ask sw.js to keep the files of the unit the child is in (once per release; not on data saver) */
        const keepUnit = () => { try {
          const ch = prof().cur;
          if (!ch || !player() || !navigator.onLine || (navigator.connection || {}).saveData) return;
          navigator.serviceWorker.ready.then(r => r.active && r.active.postMessage({ type: 'unit', ch, v: VER })).catch(() => {});
        } catch (e) {} };
        if (document.readyState === 'complete') setTimeout(keepUnit, 2500); else addEventListener('load', () => setTimeout(keepUnit, 2500));
      }
      addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; document.querySelectorAll('[data-install]').forEach(b => b.hidden = false); });
      addEventListener('appinstalled', () => { deferred = null; ga('app_installed', {}); document.querySelectorAll('[data-installbox]').forEach(b => b.remove()); });
      if (standalone() && !sessionStorage.getItem('si.appOpen')) { sessionStorage.setItem('si.appOpen', '1'); setTimeout(() => ga('app_open', {}), 0); }
    } catch (e) {}
    const can = () => !standalone() && !hidden() && (!!deferred || ios());
    /* a box with the button and «لاحقًا»; it stays hidden until the browser says it can install (Android) */
    const box = () => standalone() || hidden() ? '' : `<div class="si-install" data-installbox style="background:#eaf6fd;border:2px solid #23799f;border-radius:18px;padding:10px 12px;margin:10px 0;text-align:center"${can() ? '' : ' hidden data-install'}>
      <p style="margin:0 0 8px;font-weight:800;color:#1f3d57">📲 ${T('Put Motafawek on your phone like an app: one tap and you play!', G('خلّي متفوّق على موبايلك زي التطبيق: ضغطة واحدة وتلعب!', 'خلّي متفوّق على موبايلك زي التطبيق: ضغطة واحدة وتلعبي!'))}</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn primary" type="button" data-install-go>📲 ${T('Install Motafawek', G('ثبّت متفوّق على موبايلك', 'ثبّتي متفوّق على موبايلك'))}</button>
      <button class="btn" type="button" data-install-later>${T('Later', 'لاحقًا')}</button></div></div>`;
    function wire(root, from) {
      const b = (root || document).querySelector('[data-installbox]'); if (!b) return;
      if (can()) { b.hidden = false; ga('install_shown', { from }); }
      else addEventListener('beforeinstallprompt', () => { if (b.isConnected && !hidden()) { b.hidden = false; ga('install_shown', { from }); } }, { once: true });
      b.querySelector('[data-install-later]').onclick = () => { try { localStorage.setItem('si.pwaHide', String(Date.now() + 7 * 864e5)); } catch (e) {} sfx.tick(); ga('install_later', { from }); b.remove(); };
      b.querySelector('[data-install-go]').onclick = async () => { if (await go(from)) b.remove(); };
    }
    /* open the browser's own install prompt, or show the steps when the browser gives none; true = installed */
    async function go(from) {
      const tr = (e, a) => from === 'promo' ? a : T(e, a);   // the owner's picture is Arabic, so its steps are too
      sfx.tick(); ga('install_click', { from, how: deferred ? 'prompt' : ios() ? 'ios' : 'steps' });
      if (deferred) {
        const d = deferred; deferred = null;
        try { d.prompt(); const r = await d.userChoice; ga('install_choice', { from, outcome: r && r.outcome || '' }); return !!r && r.outcome === 'accepted'; } catch (e) { return false; }
      }
      const li = ios() ? `<li>${tr('Tap the Share button', 'اضغط زرار المشاركة')} <span style="display:inline-block;border:2px solid #23799f;border-radius:6px;padding:0 6px">⬆️</span> ${tr('at the bottom of Safari', 'تحت في سفاري')}</li>`
        : `<li>${tr('Open the browser menu', 'افتح قائمة المتصفح')} <span style="display:inline-block;border:2px solid #23799f;border-radius:6px;padding:0 9px">⋮</span></li>`;
      const o = popup(`<img src="assets/parrot_point.png" alt="" style="height:120px;width:auto">
        <p style="font-size:18px;font-weight:800">${ios() ? tr('On iPhone:', 'على الآيفون:') : tr('On your phone:', 'على موبايلك:')}</p>
        <ol style="text-align:start;font-size:17px;line-height:1.9;margin:0 auto;max-width:300px">${li}
          <li>${tr('Choose «Add to Home Screen»', 'اختار «إضافة إلى الشاشة الرئيسية»')} ➕</li>
          <li>${tr('Tap «Add»', 'اضغط «إضافة»')}</li></ol>
        ${ios() ? '' : `<p style="font-size:14px">${tr('Opened from Facebook? Open the site in Chrome first.', 'فاتح من فيسبوك؟ افتح الموقع في كروم الأول.')}</p>`}
        <div class="acts"><button class="btn primary" type="button">${tr('Got it', 'تمام')}</button></div>`);
      if (from === 'promo') o.querySelector('.panel').dir = 'rtl';
      o.querySelector('button').onclick = () => { sfx.tick(); o.remove(); };
      return false;
    }
    /* the owner's picture in a window for whoever opens the site (22 Dec 2026): home page and chapters.html only, never on the
       search pages in lessons/ (Google marks down pop-ups there), never inside the installed app, once every PROMO_DAYS days */
    const PROMO_DAYS = 7, PROMO_KEY = 'si.promoHide';
    function promo() {
      const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase().replace(/\.html$/, '');
      if (!/^(index|chapters)$/.test(page) || standalone()) return;
      if (window.AUTO_POPUPS === false) return;   // switched off by the owner (chapters.js)
      if (!player()) return;   // a new visitor chooses the grade first (owner, 22 Dec 2026); the window waits for chapters.html
      try { if (+localStorage.getItem(PROMO_KEY) > Date.now()) return; } catch (e) { return; }
      const im = new Image(); im.src = 'assets/install_promo.webp';
      im.onload = () => setTimeout(() => {
        if (document.querySelector('.overlay')) return;   // another window is open: next visit
        try { localStorage.setItem(PROMO_KEY, String(Date.now() + PROMO_DAYS * 864e5)); } catch (e) {}
        const o = popup(`<div data-promo style="text-align:left">
          <button type="button" data-x aria-label="إغلاق" style="width:44px;height:44px;margin-bottom:6px;border-radius:50%;border:0;background:#1f3d57;color:#fff;font:900 20px sans-serif;cursor:pointer">✕</button>
          <img src="assets/install_promo.webp" width="900" height="839" alt="ممكن تحفظ موقع متفوّق كتطبيق على موبايلك: اضغط تثبيت التطبيق تحت الصورة، وافق على التثبيت أو اتبع الخطوات، تم." style="display:block;margin:0 auto;width:auto;height:auto;max-width:100%;max-height:calc(100svh - 170px);border-radius:16px"></div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px"><button class="btn primary" type="button" data-go>📲 تثبيت التطبيق</button>
          <button class="btn" type="button" data-later>لاحقًا</button></div>`);
        const pn = o.querySelector('.panel'); pn.style.padding = '10px'; pn.dir = 'rtl';
        ga('install_shown', { from: 'promo' });
        const later = () => { ga('install_later', { from: 'promo' }); o.remove(); removeEventListener('keydown', esc1); };
        const esc1 = e => { if (e.key === 'Escape') later(); };
        addEventListener('keydown', esc1);
        o.addEventListener('click', e => { if (e.target === o) later(); });
        o.querySelector('[data-x]').onclick = o.querySelector('[data-later]').onclick = later;
        o.querySelector('[data-go]').onclick = () => { o.remove(); removeEventListener('keydown', esc1); go('promo'); };
        o.querySelector('[data-x]').focus({ preventScroll: true });
      }, 900);
    }
    return { can, box, wire, standalone, go, promo };
  })();
  /* ---------- «جديد متفوّق»: the sign-up window shown when the visitor is about to leave (owner, 1 Jan 2027) ----------
     Student's name, grade, parent's WhatsApp, e-mail (optional) → news of the mid-year holiday and the second term.
     Switch: window.NEWS_SIGNUP in chapters.js (its own switch, AUTO_POPUPS does not touch it). Look at it any time: index.html?news=1
     A page can never stop a tab from closing, so "about to leave" means: computer = the mouse goes out through the top of the page;
     phone and computer = coming back to the tab after NEWS_AWAY seconds away, or the 👋 button (the window then opens on the home page).
     The Back button is never touched. Browse pages only: never a quiz, a game, an exam, or the search pages in lessons/.
     Once per tab session, after NEWS_MIN seconds on the site; 7 days of rest after «not now», no more after 3 of them or after signing up.
     Saved in the private `messages` collection (only the owner reads it; no rules change): the first line of the text is NEWS_TAG,
     and reviews.html shows these rows in their own tab. No contact detail goes to GA, Telegram or this device's storage. */
  const news = (() => {
    const KEY = 'si.news', TAG = '📣 اشتراك جديد متفوّق', MIN = 40, AWAY = 15, REST = 7, MAX = 3;
    const PAGES = /^(index|chapters|map|champions|adventures|guide)$/;
    const GR = { g1: ['Primary 1', 'الأول الابتدائي'], g2: ['Primary 2', 'الثاني الابتدائي'], g3: ['Primary 3', 'الثالث الابتدائي'], g4: ['Primary 4', 'الرابع الابتدائي'], g5: ['Primary 5', 'الخامس الابتدائي'],
      g6: ['Primary 6', 'السادس الابتدائي'], p1: ['Prep 1', 'الأول الإعدادي'], p2: ['Prep 2', 'الثاني الإعدادي'], p3: ['Prep 3', 'الثالث الإعدادي'] };
    const CSS = `
.nw-p{max-width:460px;outline:none}
.nw-p .rt-head{align-items:center}
.nw-p[dir=rtl],.nw-p[dir=rtl] .rt-head,.nw-p[dir=rtl] .rt-lab{text-align:right}
.nw-p .rt-head img{height:84px}
.nw-p .rt-bub{font-size:16px;line-height:1.5}
.nw-p .rt-lab{margin:10px 2px 4px}
.nw-p .rt-lab small{font-weight:700;color:#5d7a8f}
.nw-p .rt-in{font-size:16px;padding:9px 12px;min-height:46px}
.nw-p .rt-in[aria-invalid=true]{border-color:#c2412d}
.nw-two{display:grid;grid-template-columns:1fr 1.25fr;gap:0 10px}
.nw-ok{display:flex;gap:10px;align-items:flex-start;margin:12px 2px 0;font-size:14.5px;font-weight:800;line-height:1.5;text-align:start;cursor:pointer}
.nw-ok input{width:24px;height:24px;flex:none;margin:0;accent-color:#23799f}
.nw-small{margin:8px 2px 0;font-size:13px;font-weight:700;color:#5d7a8f;line-height:1.5;text-align:start}
.nw-err{margin:8px 2px 0;min-height:1.4em;font-size:14.5px;font-weight:900;color:#b42318;text-align:start}
.nw-trap{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (max-width:520px){.nw-p .rt-head img{height:62px}.nw-p .rt-bub{font-size:14.5px}}
@media (max-height:520px) and (orientation:landscape){.nw-p .rt-head img{height:48px}.nw-p .rt-lab{display:block}}`;
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
    const save = o => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(load(), o))); } catch (e) {} };
    const ses = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; };
    const page = () => (location.pathname.split('/').pop() || 'index.html').toLowerCase().replace(/\.html$/, '');
    /* Arabic digits → 0-9; Egyptian (01…) and Saudi (05…) mobiles get their country code; anything else needs + or 00 */
    function phone(v) {
      let s = String(v || '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6f0).replace(/[\s().\-\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '');
      if (/^01[0125]\d{8}$/.test(s)) return '+2' + s;
      if (/^05\d{8}$/.test(s)) return '+966' + s.slice(1);
      s = s.replace(/^00/, '+'); if (/^201[0125]\d{8}$/.test(s)) s = '+' + s;
      if (/^\+20/.test(s)) return /^\+201[0125]\d{8}$/.test(s) ? s : '';
      return /^\+[1-9]\d{7,14}$/.test(s) ? s : '';
    }
    const mail = v => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v);
    const inside = () => /(^|\/)lessons\//.test(location.pathname) || !PAGES.test(page());
    function due() {
      if (!window.NEWS_SIGNUP || inside() || trackingOff()) return false;
      const s = load(); if (s.done || (s.no || 0) >= MAX || (s.at && dayDiff(s.at, today()) < REST)) return false;
      if (ses('si.news.shown')) return false;
      return Date.now() - (+ses('si.news.t0') || Date.now()) >= MIN * 1000;
    }
    const busy = () => {   // another window is open, or someone is typing
      const a = document.activeElement;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return true;
      return [...document.querySelectorAll('.overlay,.rt-ov,.veil,[role=dialog]')].some(x => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden');
    };
    function maybe(from) { if (due() && !busy() && document.visibilityState === 'visible') open(from); }

    let up = false;
    function open(from) {
      if (up) return; up = true;
      ses('si.news.shown', '1'); ga('news_shown', { from });
      [['rt-css', RATE_CSS], ['nw-css', CSS]].forEach(([id, css]) => { if (!document.getElementById(id)) { const st = document.createElement('style'); st.id = id; st.textContent = css; document.head.appendChild(st); } });
      const p = player() || {}, kid = p.guest || p.name === 'Admin' ? {} : p, back = document.activeElement, ov = document.createElement('div'); ov.className = 'rt-ov';
      ov.innerHTML = `<form class="rt-p nw-p" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="nw-bub" novalidate dir="${isAr() ? 'rtl' : 'ltr'}">
        <div class="rt-head"><img src="assets/parrot_wave.png" alt=""><div class="rt-bub" id="nw-bub">${from === 'menu' ? T('<b>For Mum or Dad:</b> sign up, and we will send you what is new on Motafawek in the mid-year holiday and the second term.',
          '<b>لولي الأمر:</b> سجّل ليصلكم جديد منصة متفوّق في إجازة نصف العام والترم الثاني.') : T('<b>Before you go!</b> Ask Mum or Dad to sign up, and we will send you what is new on Motafawek in the mid-year holiday and the second term.',
          '<b>لحظة قبل أن تذهب!</b> اطلب من بابا أو ماما التسجيل، ليصلكم جديد منصة متفوّق في إجازة نصف العام والترم الثاني.')}</div></div>
        <div class="nw-two">
          <div><label class="rt-lab" for="nw-name">${T('Student’s name', 'اسم الطالب')}</label><input class="rt-in" id="nw-name" maxlength="40" autocomplete="off" dir="auto" value="${esc(kid.name || '')}"></div>
          <div><label class="rt-lab" for="nw-grade">${T('Grade', 'الصف')}</label><select class="rt-in" id="nw-grade"><option value="">${T('Choose', 'اختر الصف')}</option>${Object.keys(GR).map(g => `<option value="${g}"${g === kid.grade ? ' selected' : ''}>${T(GR[g][0], GR[g][1])}</option>`).join('')}</select></div>
        </div>
        <label class="rt-lab" for="nw-wa">${T('Parent’s WhatsApp number', 'رقم واتساب ولي الأمر')}</label><input class="rt-in" id="nw-wa" type="tel" inputmode="tel" autocomplete="tel" maxlength="24" dir="ltr" placeholder="01xxxxxxxxx">
        <label class="rt-lab" for="nw-mail">${T('Parent’s email <small>(optional)</small>', 'البريد الإلكتروني لولي الأمر <small>(اختياري)</small>')}</label><input class="rt-in" id="nw-mail" type="email" inputmode="email" autocomplete="email" maxlength="100" dir="ltr" placeholder="name@example.com">
        <div class="nw-trap" aria-hidden="true"><label>Website <input id="nw-web" tabindex="-1" autocomplete="off"></label></div>
        <label class="nw-ok"><input type="checkbox" id="nw-ok"><span>${T('I am the parent, and I agree to receive Motafawek news on WhatsApp and email.', 'أنا ولي الأمر، وأوافق على استقبال أخبار متفوّق على واتساب والبريد الإلكتروني.')}</span></label>
        <p class="nw-small">${T('Used only for Motafawek news, and never shown to visitors. To stop or delete your details, <a href="contact.html">write to us</a>.', 'نستخدم البيانات لأخبار متفوّق فقط، ولا تظهر لأي زائر. لإيقاف الرسائل أو حذف بياناتك <a href="contact.html">راسلنا</a>.')}</p>
        <p class="nw-err" id="nw-err" role="alert"></p>
        <div class="rt-acts"><button class="rt-btn" type="submit" id="nw-go">${T('Sign up', 'سجّل الآن')}</button><button class="rt-skip" type="button" id="nw-no">${T('Not now', 'ليس الآن')}</button></div></form>`;
      document.body.appendChild(ov);
      const $ = s => ov.querySelector(s), err = $('#nw-err'); let sent = false, sending = false;
      const close = () => {
        document.removeEventListener('keydown', key, true); ov.remove(); up = false;
        if (!sent && from !== 'menu' && from !== 'preview') { save({ at: today(), no: (load().no || 0) + 1 }); ga('news_later', { from }); }
        try { if (back && back.focus && document.contains(back)) back.focus({ preventScroll: true }); } catch (e) {}
      };
      function key(e) {
        if (e.key === 'Escape') { e.preventDefault(); if (!sending) close(); return; }
        if (e.key !== 'Tab') return;
        const f = [...ov.querySelectorAll('input:not([tabindex="-1"]),select,button,a')].filter(x => x.getClientRects().length), a = f[0], z = f[f.length - 1];
        if (!ov.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
        else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
      document.addEventListener('keydown', key, true);
      $('#nw-no').onclick = () => { sfx.tick(); close(); };
      ov.addEventListener('input', e => { err.textContent = ''; e.target.removeAttribute('aria-invalid'); });
      const bad = (id, t) => { err.textContent = t; $(id).setAttribute('aria-invalid', 'true'); $(id).focus(); err.scrollIntoView({ block: 'nearest' }); };
      $('form').addEventListener('submit', async e => {
        e.preventDefault(); if (sending || $('#nw-web').value) return;
        const name = $('#nw-name').value.replace(/\s+/g, ' ').trim().slice(0, 40), g = $('#nw-grade').value, wa = phone($('#nw-wa').value), em = $('#nw-mail').value.trim();
        if (name.length < 2) return bad('#nw-name', T('Please write the student’s name.', 'اكتب اسم الطالب من فضلك.'));
        if (!GR[g]) return bad('#nw-grade', T('Please choose the grade.', 'اختر الصف من فضلك.'));
        if (!wa) return bad('#nw-wa', T('Check the WhatsApp number. Outside Egypt, start with + and the country code.', 'راجع رقم الواتساب. خارج مصر ابدأ بعلامة + ثم رمز الدولة.'));
        if (em && !mail(em)) return bad('#nw-mail', T('Check the email, or leave it empty.', 'راجع البريد الإلكتروني، أو اتركه فارغًا.'));
        if (!$('#nw-ok').checked) return bad('#nw-ok', T('A parent needs to tick the box first.', 'يلزم أن يضع ولي الأمر علامة الموافقة أولًا.'));
        sending = true; const b = $('#nw-go'), word = b.textContent; b.disabled = $('#nw-no').disabled = true; b.textContent = T('Sending…', 'جارٍ الإرسال…');
        try {
          const db = await LB.ready(); if (!db) throw new Error('offline');
          const fs = LB._fs;
          await Promise.race([
            fs.addDoc(fs.collection(db, 'messages'), { name, role: 'parent', contact: wa, text: `${TAG}\nالصف: ${g}\nالبريد: ${em}\nموافقة ولي الأمر: نعم`, at: fs.serverTimestamp() }),
            new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 12000))]);
          sent = true; sending = false; save({ done: today() }); ga('news_signup', { from }); ownerPing('news_signup', { name, grade: g });
          $('form').innerHTML = `<div class="rt-done"><img src="assets/parrot_thumbs.png" alt=""><h2 id="nw-bub" tabindex="-1">${T('Thank you!', 'تم التسجيل، شكرًا!')}</h2>
            <p>${T('Motafawek news will reach you in the holiday and the second term.', 'سيصلكم جديد متفوّق في الإجازة والترم الثاني.')}</p><button class="rt-btn" type="button" id="nw-end">${T('OK', 'تمام')}</button></div>`;
          $('#nw-end').onclick = () => { sfx.tick(); close(); }; $('#nw-end').focus();
        } catch (e2) {
          console.warn(e2); sending = false; b.disabled = $('#nw-no').disabled = false; b.textContent = word;
          err.textContent = T('It was not sent. Check the internet and try again.', 'تعذّر التسجيل. تأكد من الإنترنت ثم حاول مرة أخرى.');
        }
      });
      $('form').focus({ preventScroll: true });   // no keyboard jumping up on phones
    }

    function init() {
      if (/[?&]news=1\b/.test(location.search) && !inside()) { open('preview'); return; }
      if (!window.NEWS_SIGNUP) return;
      if (!ses('si.news.t0')) ses('si.news.t0', String(Date.now()));
      if (inside()) return;
      document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0) maybe('mouse'); });
      let left = 0;
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') { left = Date.now(); return; }
        if (left && Date.now() - left >= AWAY * 1000) setTimeout(() => maybe('return'), 600);
      });
      if (ses('si.news.bye') === '1') { ses('si.news.bye', '0'); setTimeout(() => maybe('bye'), 900); }
    }
    return { open, init, phone, TAG, GR, bye: () => ses('si.news.bye', '1') };
  })();
  window.SI = { HOME, CHAPTERS_PAGE, install, news, store, players, player, addPlayer, guestFor, saveGuest, isGuest, guestGate, GUEST_NAME, usePlayer, requirePlayer, prof, updateProf,
    subjects, subjectById, chSubject, subjectId, subject, setSubject, subjectName, contentAr, qFile,
    grade, gradeName, chGrade, isUnits, chWord, chWords, chLabel, questName, chapters, allChapters, chapterById, chapterId, chapter, setChapter, requireChapter, chProf, updateChProf, chapterStars, chReady, applyTheme, loadQuestions, loadIdeas, exams, examById, examParts, examScope, checkName, renamePlayer, nameChip, nameDialog, LEVELS, levelInfo, xp, addXP, bankXP, repeatRate, GEM_XP, gems, wardrobe, buyItem, wearItem, today, dailyState, completeDaily,
    weekKey, weekEndsIn, weekXP, raceXP, raceToday, pointsToday, scoreLines, RACE_DAY, RACE_MAX, RACE_TIERS, raceOfDay, countBoss, badges, isMuted, setMuted, sfx, voice, speak, LB, sync, rate, tg, esc, shareSite, NAME: 'Reesho', isAr, T, chTitle, applyLang, isOwner, setOwner, ga,
    vault, sub, noteAnswer, openMisses, parentLink, parentReport, parentBtn, wireParent, whatsapp, ownerPing, FB_URL, FB_ICON,
    gender, G, setGender, share, shareText, shareCard, shareBtn, wireShare, certLevel, certCanvas, certDialog, trainCert, certBtn, wireCert, certsOf, saveCerts, certsDialog, visit, greet, bye, VOICE_TEXT, navMenu, NET_DAYS, NET_STRINGS, inNet, checkNet, freeNet, fishState, fishLine };
  try { checkNet(); } catch (e) {}
  applyLang();
  sync.auto();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', navMenu); else navMenu();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guestGate); else guestGate();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install.promo); else install.promo();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', news.init); else news.init();
})();
