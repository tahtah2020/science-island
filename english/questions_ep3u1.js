/* English · Prep 3 · Term 1 · Unit 1 "Personal Identity" · ministry book "English, Preparatory Schools, Year Three, Term 1" (Student's Book), 2026/2027 (book pages 11-26)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Beyond My Looks (pp 14-15) · 2 Self-Discovery: present perfect active and passive, since / for (pp 16-17) · 3 The Mirror Moment (pp 18-19)
            4 Story Time: The School Garden Project, Chapter One (pp 20-21) · 5 Let's Talk (pp 22-23) · 6 This Is Me: descriptive paragraph (p 24) + Assessment Corner (p 25);
            p 26 (Self-Reflection) is a checklist, not asked. Start Smart (pp 11-12) = S ideas, bonus (never counted).
   Idea letters (one per lesson): A, B, C, D, E, F, and S for Start Smart.  Boss ideas: A6, B7, C6, D6, E6, F6.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · distractors = real slips · no "correct the underlined word".
   Pictures: english/assets/p3i_*.webp (generated, job ep3u1 on branch images) and earlier pictures of Prep 1 and Prep 2; fig 'photo', tap grid 'feel6'.
   Review notes (the book prints no answer key):
   - Listening is not asked: p 16 ex 2-4 (Leila's interview) and ex 5 (Dr. Magdi Yacoub) are QR audio with no printed text.
   - Open tasks are not asked: p 14 ex 1, p 15 ex 6, p 16 ex 1, p 17 ex 5, p 18 ex 1, p 19 ex 3b question 4, p 20 ex 1, p 21 ex 4 question 6 and ex 6 question 2,
     p 22 ex 1, p 23 questions 3-4 and ex 3 (role-play), p 24 Your Task, p 25 ex 3, p 12 ex 5 (writing).
   - p 17 ex 7 item 6 "Have you ... (never be) to Aswan?": the printed words give "never been"; it is asked as "He ... (never be) to Aswan" so only one form fits.
   - p 17 ex 7 item 7 "The window has ... (broken)": passive, "been broken".
   - p 17 ex 8 (find the mistakes) is asked as "which sentence is correct?".
   - p 21 ex 4 question 1 says Zeina felt sad; the text only describes the playground (empty, gray, trash), so the question asks what the playground was like.
   - p 23 ex 4: the gaps are free answers in the book; here each gap has one reply that fits the lines around it. */
(function () {
window.CHAPTER = { id: 'ep3u1', title: 'Personal Identity' };
const LAB = {
  ahmed_mirror: 'A boy standing in front of a tall mirror', ahmed_phone: 'A boy sitting on his bed with a phone in his hand', ahmed_family: 'A family at home fixing a chair and bringing food',
  ahmed_listen: 'Two boys sitting on a bench, one is speaking', goals: 'A football player with his arms raised', scientist: 'A man in a white coat in a laboratory',
  nour_adjust: 'A girl in front of a mirror with her hands on her blazer', nour_sketch: 'A girl with glasses sitting alone with a sketchbook', nour_panic: 'A girl at a desk looking at an empty paper',
  nour_board: 'A girl standing before her class beside a big board', nour_clap: 'Students at their desks clapping', nour_teacher: 'A teacher talking to a girl in a classroom', new_school: 'Students with backpacks walking into a school',
  playground: 'A large school yard with high walls and old benches', zeina_nancy: 'Two girls sitting on a bench in a school yard', zeina_pot: 'A girl showing a small pot to her friend', garden: 'Students having lunch outdoors at school',
  hala_omar: 'A girl and a boy talking in a school corridor', nodding: 'Two boys sitting face to face and talking', mariam_salma: 'Two girls talking in a school yard', teacher_talk: 'A teacher and a student talking at a table',
  write: 'A boy writing at his desk', notes: 'A boy giving his notebook to a friend', trusted: 'A boy standing among his friends', journalist: 'A man with a microphone in a market', programmer: 'A woman working on a laptop while others clap',
  phone_broken: 'A girl looking at the phone in her hand', falafel: 'A plate of food with bread and salad', window: 'A house window and a ball on the ground', museum: 'People walking around a museum hall', visitors: 'People waving to a man at his door',
  alex: 'A long road beside the sea', snow: 'Small houses in cold weather', kitchen_raw: 'Vegetables and a pot on a kitchen counter', market: 'A man and a boy walking into a market', work_done: 'A girl stretching at a tidy desk', hw_done: 'An exercise book and a pencil on a desk',
  science_proj: 'Three students beside a model', city: 'A view of a city street from a balcony', horse: 'A boy on a horse', new_job: 'A woman arriving at an office with a box', tasks: 'A clipboard with a list on a desk', lesson: 'A teacher standing beside a board in class',
  english_girl: 'A little girl with a picture book', help_class: 'Three students around open books', sahara: 'Sand dunes under a blue sky', bedouin: 'A man walking with camels in the desert', park_ball: 'Boys playing in a park'
};
const P = (src, label) => ({ fig: 'photo', pic: { src: [].concat(src), label } });
const pic = f => P('p3i_' + f, LAB[f]);
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 };
const plus = (a, b) => Object.assign({}, a, b);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q: 'True or false? ' + q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, answer, hint) => ({ type: 'tap', diagram: 'feel6', mode: 'timed', seconds: 15, level: 'easy', q, answer, hint });
const match = (left, right, hint) => ({ type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
/* the right sequence is written first to last; the page gets it mixed */
const order = (mode, level, q, seq, hint) => ({ type: 'order', mode, level, q, items: [seq[1], seq[3], seq[0], seq[2]], answer: [2, 0, 3, 1], hint });
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });
const IDEAS = [];

/* ---------- Lesson 1 · Beyond My Looks (pp 14-15) ---------- */
IDEAS.push(
  { id: 'A1', lesson: 1, concept: 'Words: background, identity, self-discovery, value (p 15 ex 4)',
    explain: 'background: where someone comes from. identity: who a person is. self-discovery: learning more about who you are. value: have a high opinion of someone or something.',
    variants: [
      term('easy', 'Who a person is.', 'identity', ['background', 'self-discovery', 'popularity'], 'It is the subject of the whole unit.', T),
      term('easy', 'Where someone comes from.', 'background', ['identity', 'strength', 'self-respect'], 'Ahmed’s is simple: he comes from a family in Giza.', T),
      term('easy', 'Learning more about who you are.', 'self-discovery', ['background', 'social media', 'self-respect'], 'It has two parts, and the second part means “finding”.', T),
      fill('medium', 'To ___ someone means to have a high opinion of them.', 'value', ['stress', 'change'], 'Ahmed’s family does this with hard work and kindness.'),
      match(['background', 'identity', 'self-discovery', 'value'], ['where someone comes from', 'who a person is', 'learning more about who you are', 'have a high opinion of someone or something'], 'Only one of the four words is used here as a verb.')
    ] },
  { id: 'A2', lesson: 1, concept: 'Vocabulary in sentences: strength, stressed, confidence, value (p 15 ex 5)',
    explain: 'Strength helps you overcome life’s challenges. So much homework usually makes students feel stressed. His confidence grew after he scored three goals in the final match. People usually value those who do something useful like scientists.',
    variants: [
      tap('Tap the student who feels stressed.', 'flStress', 'Too much work makes someone feel this way.'),
      fill('easy', 'So much homework usually makes students feel ___.', 'stressed', ['confidence', 'strength'], 'You need an adjective for a worried, tired feeling.', T),
      fill('easy', '___ helps you overcome life’s challenges.', 'Strength', ['Stressed', 'Popular'], 'You need a noun: the power to go on when things are hard.'),
      fill('medium', 'His ___ grew after he scored three goals in the final match.', 'confidence', ['stressed', 'background'], 'After this success he believed in himself more.', pic('goals')),
      fill('medium', 'People usually ___ those who do something useful like scientists.', 'value', ['confidence', 'stressed'], 'You need a verb here: they think highly of them.', pic('scientist'))
    ] },
  { id: 'A3', lesson: 1, concept: 'Reading: Who I Am Beyond My Looks: Ahmed and his family (p 14 ex 2)',
    explain: 'Ahmed is 15 years old and lives in Giza. He comes from a family that values hard work and kindness. These beliefs shape his character and help him know what’s right. He may not be the loudest person in class, but listening is one of his strengths.',
    variants: [
      mc('easy', 'Where does Ahmed live?', 'in Giza', ['in Aswan', 'in Alexandria', 'in Cairo'], 'Scan the second paragraph for a city.', T),
      mc('easy', 'How old is Ahmed?', '15', ['12', '14', '18'], 'He says it right after his name.', T12),
      mc('easy', 'What does Ahmed’s family value?', 'hard work and kindness', ['money and fame', 'nice clothes and phones', 'loud voices and jokes'], 'Read the sentence that begins “My background is simple”.', pic('ahmed_family')),
      mc('medium', 'What does Ahmed believe is one of his strengths?', 'listening', ['singing', 'dressing well', 'speaking loudly'], 'He says he may not be the loudest person in class.'),
      mc('medium', 'What do Ahmed’s beliefs help him to do?', 'know what’s right', ['look like others', 'become popular', 'buy new clothes'], 'Read the sentence that begins “These beliefs”.')
    ] },
  { id: 'A4', lesson: 1, concept: 'Reading: social media, confidence and Ahmed’s message (p 15 ex 3)',
    explain: 'Sometimes Ahmed feels stressed from social media to change how he acts or dresses, but he reminds himself that being real is more important than being popular. Through self-discovery he has found more confidence. His message: identity is who you really are inside, not what others see.',
    variants: [
      mc('easy', 'How does social media sometimes make Ahmed feel?', 'stressed', ['bored', 'proud', 'sleepy'], 'Read the first sentence of the third paragraph.', plus(pic('ahmed_phone'), T)),
      mc('medium', 'What does Ahmed remind himself of?', 'Being real is more important than being popular.', ['Being popular is more important than being real.', 'Being the loudest is the way to make friends.', 'Changing his clothes is the way to be happy.'], 'He compares two things: one is about himself, one is about other people.'),
      mc('medium', 'What helped Ahmed find more confidence?', 'self-discovery', ['new clothes', 'social media', 'a football match'], 'The last paragraph begins with “Through …”.'),
      mc('medium', 'What message is Ahmed trying to give?', 'Your identity is who you really are inside.', ['Your identity is what others see.', 'Your identity is the way you dress.', 'You must act like others to fit in.'], 'Read the title and the first paragraph again.', pic('ahmed_mirror')),
      tf('medium', 'Many students think they must look or act a certain way to fit in.', true, 'It is the first sentence of the text.')
    ] },
  { id: 'A5', lesson: 1, concept: 'Words in the text: unique, beliefs, strengths, self-respect (p 14)',
    explain: 'Being unique doesn’t mean being strange; it means being real. Beliefs shape our character and help us know what’s right. With strength and self-respect, Ahmed can grow into the person he wants to be.',
    variants: [
      fill('easy', 'Being ___ doesn’t mean being strange. It means being real.', 'unique', ['stressed', 'popular'], 'There is only one person like you in the world.', T),
      fill('easy', 'Our ___ shape our character and help us know what’s right.', 'beliefs', ['looks', 'clothes'], 'They are ideas you think are true.'),
      fill('medium', 'With strength and self-___, I can grow into the person I want to be.', 'respect', ['stress', 'media'], 'You think well of yourself.'),
      tf('medium', 'Ahmed says that being unique means being strange.', false, 'Look for “doesn’t mean” in the last paragraph.'),
      fill('medium', 'I may not be the loudest person in class, but listening is one of my ___.', 'strengths', ['weaknesses', 'challenges'], 'He is good at listening.', pic('ahmed_listen'))
    ] },
  { id: 'A6', lesson: 1, boss: true, concept: 'Beyond My Looks (Boss)',
    explain: 'Ahmed’s identity isn’t about what others see; it’s about who he really is inside. His family values hard work and kindness. Being unique means being real, not being strange.',
    variants: [
      multi('Which sentences are true about Ahmed? Choose all the correct answers.', ['His family values kindness.', 'He thinks being real is important.', 'He is good at listening.', 'He is the loudest person in class.'], [0, 1, 2], 'Three sentences are true. Check the second paragraph.'),
      table('Is it about Ahmed inside, or about how he looks to others?', ['inside', 'how he looks'], ['his clothes', 'his beliefs', 'his character', 'his hair'], [1, 0, 0, 1], 'Can other people see it with their eyes?'),
      boss(build('hard', ['Being real', 'is more important', 'than', 'being popular.'], ['as'], 'It is a comparison: use the word that goes with “more”.')),
      boss(mc('hard', 'In which sentence is “value” a verb?', 'I value honest friends.', ['Kindness is an important value.', 'What is the value of this ring?', 'Respect is a great value.'], 'Find the sentence where someone does something.')),
      boss(fill('hard', 'My identity isn’t about what others see. It’s about who I really am ___.', 'inside', ['outside', 'online'], 'It is the opposite of how you look.'))
    ] }
);

/* ---------- Lesson 2 · Self-Discovery: language in use (pp 16-17) ---------- */
IDEAS.push(
  { id: 'B1', lesson: 2, concept: 'Present perfect active: have / has + past participle (p 17 Tip, ex 7)',
    explain: 'We use have / has + the past participle (p.p.) for actions at an unspecified time in the past, actions that started in the past and continue up till now, and recently completed actions. My sister has broken her phone again! We have read three chapters already.',
    variants: [
      fill('easy', 'She ___ finished her work.', 'has', ['have', 'is'], 'The subject is “she”.', plus(pic('work_done'), T12)),
      fill('easy', 'We ___ read three chapters already.', 'have', ['has', 'are'], 'The subject is “we”.', T12),
      mc('easy', 'My sister ___ (break) her phone again!', 'has broken', ['have broken', 'has broke', 'has break'], 'break – broke – …? Use the third form after the helping verb.', pic('phone_broken')),
      mc('medium', 'I ___ (not see) that movie yet.', 'haven’t seen', ['hasn’t seen', 'haven’t saw', 'didn’t saw'], 'see – saw – …? The subject is “I”.'),
      mc('medium', '___ you ever ___ (eat) falafel?', 'Have … eaten', ['Has … eaten', 'Have … ate', 'Did … eaten'], 'eat – ate – …? The subject is “you”.', pic('falafel')),
      mc('medium', 'She ___ (study) English since she was a child.', 'has studied', ['have studied', 'is studying', 'studies'], 'It started in the past and is still true now.', pic('english_girl'))
    ] },
  { id: 'B2', lesson: 2, concept: 'Present perfect passive: have / has + been + past participle (p 17 Tip)',
    explain: 'In the passive we use have / has + been + the past participle. The homework has been done. The Pyramids have been visited.',
    variants: [
      fill('easy', 'The homework has ___ done.', 'been', ['be', 'being'], 'The homework did not do itself: this is the passive.', plus(pic('hw_done'), T)),
      fill('easy', 'The Pyramids ___ been visited.', 'have', ['has', 'are'], 'The subject is plural.', T),
      mc('medium', 'The window has ___ (break).', 'been broken', ['broken been', 'being broken', 'been broke'], 'Somebody else did this to it. Use three words with “has”.', pic('window')),
      mc('medium', 'What is the form of the present perfect passive?', 'have / has + been + past participle', ['have / has + past participle', 'am / is / are + past participle', 'have / has + being + verb + ing'], 'It has one more helping word than the active form.'),
      build('medium', ['The homework', 'has', 'been', 'done.'], ['have'], 'The subject is singular.')
    ] },
  { id: 'B3', lesson: 2, concept: 'Active or passive? Choose the correct form (p 17 ex 6)',
    explain: 'I have studied English since I was six. The lesson has been explained. The visitors have just left. The museum has been visited by many tourists. They have never been to Alexandria.',
    variants: [
      mc('easy', 'I ___ English since I was six.', 'have studied', ['studied', 'has studied'], 'The word “since” tells you it is still true now.', T),
      mc('medium', 'The lesson ___.', 'has been explained', ['has explained', 'have been explained'], 'A lesson cannot explain anything: someone explains it.', pic('lesson')),
      mc('medium', 'The visitors have just ___.', 'left', ['been left', 'leave'], 'They did the action themselves.', pic('visitors')),
      mc('medium', 'The museum ___ by many tourists.', 'has been visited', ['has visited', 'have been visited'], 'The word “by” shows who did the action.', pic('museum')),
      mc('medium', 'They ___ to Alexandria. They want to go there one day.', 'have never been', ['were never', 'has never been'], 'It is about their whole life up till now.', pic('alex'))
    ] },
  { id: 'B4', lesson: 2, concept: 'since + point of time, for + period of time (p 17 Tip)',
    explain: 'since + a point of time: I’ve spoken English since 1992. for + a period of time: I’ve spoken English for 20 years.',
    variants: [
      fill('easy', 'I’ve spoken English ___ 1992.', 'since', ['for', 'ago'], '1992 is a point of time.', T),
      fill('easy', 'I’ve spoken English ___ 20 years.', 'for', ['since', 'ago'], '20 years is a period of time.', T),
      fill('medium', 'She has lived in Giza ___ three months.', 'for', ['since', 'at'], 'Count: one, two, three. Is it a point or a period?'),
      fill('medium', 'He has played football ___ he was seven.', 'since', ['for', 'yet'], '“He was seven” is the moment when he started.'),
      mc('medium', 'Which word group goes after “since”?', '2017, Monday, last week', ['two days, a week, a month', 'ten years, an hour, a day', 'a long time, three weeks'], 'Look for points of time, not periods.'),
      build('medium', ['We', 'have lived', 'in this city', 'since 2017.'], ['for'], 'Subject, verb, place, then time.')
    ] },
  { id: 'B5', lesson: 2, concept: 'already, just, never, ever, yet with the present perfect (p 17)',
    explain: 'I have already done my homework. The visitors have just left. I haven’t seen that movie yet. Have you ever eaten falafel? He has never been to Aswan.',
    variants: [
      fill('easy', 'I haven’t seen that movie ___.', 'yet', ['already', 'just'], 'The sentence is negative and the word comes at the end.', T),
      fill('easy', 'Have you ___ eaten falafel?', 'ever', ['yet', 'since'], 'The question means “at any time in your life”.', T),
      mc('medium', 'He ___ (never be) to Aswan. He wants to go there one day.', 'has never been', ['never has be', 'has never be', 'have never been'], 'be – was / were – …? The subject is “he”.', P('p1g_aswan', 'A sailing boat on the Nile')),
      mc('medium', 'I have ___ done my homework, so I can play now.', 'already', ['yet', 'ever'], 'The homework is finished before now.'),
      build('medium', ['The visitors', 'have', 'just', 'left.'], ['yet'], 'The small time word comes between the helping verb and the main verb.')
    ] },
  { id: 'B6', lesson: 2, concept: 'Find the mistakes: which sentence is correct? (p 17 ex 8)',
    explain: '1. The movie has been watched. 2. He has never seen snow. 3. Lunch hasn’t been cooked yet. 4. We have gone to the market. 5. She has just finished her work. 6. She has been supported by her friends.',
    variants: [
      mc('easy', 'Which sentence is correct?', 'We have gone to the market.', ['We has gone to the market.', 'We have went to the market.', 'We have go to the market.'], 'Check the helping verb with “we”, then the third form of “go”.', pic('market')),
      mc('easy', 'Which sentence is correct?', 'She has just finished her work.', ['She have just finished her work.', 'She has just finish her work.', 'She just has finish her work.'], 'Check the helping verb with “she”.', pic('work_done')),
      mc('medium', 'Which sentence is correct?', 'He has never seen snow.', ['He has never saw snow.', 'He have never seen snow.', 'He never has see snow.'], 'see – saw – …? Use the third form.', pic('snow')),
      mc('medium', 'Which sentence is correct?', 'The movie has been watched.', ['The movie have been watched.', 'The movie has been watch.', 'The movie has being watched.'], '“The movie” is singular, and people watch it.', P('p1s_cinema', 'Three children in red cinema seats')),
      mc('medium', 'Which sentence is correct?', 'Lunch hasn’t been cooked yet.', ['Lunch hasn’t cooked yet.', 'Lunch haven’t been cooked yet.', 'Lunch hasn’t been cook yet.'], 'Lunch cannot cook: someone cooks it.', pic('kitchen_raw')),
      mc('medium', 'Which sentence is correct?', 'She has been supported by her friends.', ['She has supported by her friends.', 'She have been supported by her friends.', 'She has been support by her friends.'], 'Her friends do the action, so she receives it.', P('p1r_encourage', 'A girl with her hand on her friend’s shoulder'))
    ] },
  { id: 'B7', lesson: 2, boss: true, concept: 'Present perfect active and passive (Boss)',
    explain: 'Active: have / has + past participle (She has finished her work). Passive: have / has + been + past participle (The homework has been done). since + point of time; for + period of time.',
    variants: [
      table('Is the sentence active or passive?', ['active', 'passive'], ['She has finished her work.', 'The visitors have just left.', 'The Pyramids have been visited.', 'The lesson has been explained.'], [0, 0, 1, 1], 'Look for the extra helping word in two of them.'),
      table('since or for?', ['since', 'for'], ['___ 20 years', '___ she was a child', '___ a long time', '___ 1992'], [1, 0, 1, 0], 'A point of time or a period of time?'),
      multi('Which sentences are correct? Choose all the correct answers.', ['He has never seen snow.', 'The homework has been done.', 'I have lived here for two years.', 'The museum has visited by tourists.'], [0, 1, 2], 'One passive sentence has lost a word.'),
      boss(mc('hard', 'Change into passive: “They have cleaned the classroom.”', 'The classroom has been cleaned.', ['The classroom have been cleaned.', 'The classroom has cleaned.', 'The classroom is been cleaned.'], 'The new subject is singular; then add the passive form.')),
      boss(build('hard', ['The museum', 'has', 'been visited', 'by many tourists.'], ['have'], 'Start with the thing, not with the people.'))
    ] }
);

/* ---------- Lesson 3 · The Mirror Moment (pp 18-19) ---------- */
IDEAS.push(
  { id: 'C1', lesson: 3, concept: 'Words: curious, values, adjusting, confident (p 19 ex 4)',
    explain: 'curious: interested in discovering new things. values: the beliefs and principles that guide how we live. adjusting: changing something a little to make it better. confident: feeling sure about your abilities, qualities or decisions.',
    variants: [
      tap('Tap the child who is curious.', 'flCurious', 'Who wants to discover how something works?'),
      tap('Tap the girl who is adjusting her blazer.', 'flAdjust', 'She is making a small change to her clothes.'),
      term('easy', 'Interested in discovering new things.', 'curious', ['confident', 'quiet', 'proud'], 'This person always asks questions.', T),
      term('medium', 'Feeling sure about your abilities, qualities or decisions.', 'confident', ['curious', 'confused', 'stressed'], 'The opposite of “shy and unsure”.'),
      term('medium', 'The beliefs and principles that guide how we live.', 'values', ['sketches', 'portraits', 'projects'], 'Honesty and kindness are two of them.'),
      match(['curious', 'values', 'adjusting', 'confident'], ['interested in discovering new things', 'the beliefs and principles that guide how we live', 'changing something a little to make it better', 'feeling sure about your abilities, qualities or decisions'], 'Two are adjectives, one is a plural noun and one ends in -ing.')
    ] },
  { id: 'C2', lesson: 3, concept: 'Vocabulary in sentences: strong, adjust, curious (p 19 ex 5)',
    explain: 'The child was curious about how the toys work. After failing the exam, she stayed strong and studied harder. New students should adjust to their new school quickly.',
    variants: [
      fill('easy', 'The child was ___ about how the toys work.', 'curious', ['strong', 'adjust'], 'He wanted to know more.', T),
      fill('easy', 'After failing the exam, she stayed ___ and studied harder.', 'strong', ['adjust', 'curious'], 'She did not give up.', P('p1s_study_hard', 'A girl at her desk at night')),
      fill('medium', 'New students should ___ to their new school quickly.', 'adjust', ['curious', 'strong'], 'After “should” you need a verb.', pic('new_school')),
      mc('medium', 'What does “adjust to a new school” mean?', 'get used to it', ['run away from it', 'draw a map of it', 'complain about it'], 'You change a little until you feel comfortable there.')
    ] },
  { id: 'C3', lesson: 3, concept: 'Reading: Nour on the first day of Grade 9 (p 18, p 19 ex 3)',
    explain: 'On the first day of Grade 9, Nour stood in front of the mirror, adjusting her blazer for the fifth time. At school she stayed quiet and kept to herself, finding comfort only in her sketchbook. She loved drawing faces, not perfect ones, but real ones.',
    variants: [
      mc('easy', 'Nour stood in front of the mirror because she was trying to ___.', 'have a look at herself', ['draw her face', 'talk to herself', 'practice for a play'], 'She was adjusting her blazer.', pic('nour_adjust')),
      mc('easy', 'Nour loved drawing ___.', 'real faces', ['perfect faces', 'animals', 'flowers'], 'Read: “not … ones, but … ones”.', T),
      mc('easy', 'What does Nour like to do in her free time?', 'draw in her sketchbook', ['play football', 'watch films', 'cook with her mother'], 'It was the only thing that gave her comfort.'),
      mc('medium', 'How was Nour at school?', 'quiet, and she kept to herself', ['confident, and very outgoing', 'loud, and always telling jokes', 'angry, and rude to everyone'], 'The text says she was “unlike” the students around her.', pic('nour_sketch')),
      mc('medium', 'What did Nour think about her glasses?', 'They felt too big.', ['They were too small.', 'They were very beautiful.', 'They were broken.'], 'Read the second sentence of the text.'),
      tf('medium', 'Nour was adjusting her blazer for the first time that morning.', false, 'Look for a number in the first sentence.')
    ] },
  { id: 'C4', lesson: 3, concept: 'Reading: the Identity Map project (p 19 ex 3)',
    explain: 'Ms. Hanan introduced a project: “Create your Identity Map. Show us who you are: your dreams, values, and challenges.” Nour panicked: “Who am I?” That night, going through her old sketches, something clicked, and she began drawing herself.',
    variants: [
      mc('easy', 'What assignment did Ms. Hanan give the class?', 'to create an Identity Map', ['to write a story about Egypt', 'to draw a map of the school', 'to buy a new sketchbook'], 'Read what Ms. Hanan said between the quotation marks.'),
      mc('medium', 'When Ms. Hanan introduced the project, Nour felt ___.', 'confused', ['angry', 'happy but ashamed', 'proud of herself'], 'She panicked and asked, “Who am I?”', pic('nour_panic')),
      mc('medium', 'What should the Identity Map show?', 'dreams, values and challenges', ['streets, squares and shops', 'colors, clothes and shoes', 'marks, exams and books'], 'Ms. Hanan names three things.'),
      mc('medium', 'What gave Nour her idea that night?', 'looking through her old sketches', ['watching a film', 'calling Leila', 'reading her science book'], 'Read what she was doing when “something clicked”.')
    ] },
  { id: 'C5', lesson: 3, concept: 'Reading: Nour’s portraits and what the others thought (pp 18-19)',
    explain: 'Nour stood before the class with a board of hand-drawn portraits. At the center was her own face, glasses and curls included. Around it she wrote: Strong. Creative. Curious. The class clapped, and Leila gave her a thumbs-up. Ms. Hanan said that being different is her strength.',
    variants: [
      mc('easy', 'What was at the center of Nour’s board?', 'her own face', ['a map of Egypt', 'Ms. Hanan’s face', 'a colorful poster'], 'Glasses and curls were included.', T),
      mc('medium', 'What does Leila think of Nour’s portraits?', 'She likes them.', ['She thinks they are bad.', 'She is angry about them.', 'She doesn’t look at them.'], 'Leila gave her a thumbs-up.'),
      mc('medium', 'Which three words did Nour write around her face?', 'Strong. Creative. Curious.', ['Perfect. Popular. Rich.', 'Quiet. Sad. Lonely.', 'Kind. Funny. Fast.'], 'They are good words about her character.', pic('nour_board')),
      mc('medium', 'What did Ms. Hanan say about being different?', 'It is Nour’s strength.', ['It is Nour’s mistake.', 'It is a big problem.', 'It is only for artists.'], 'Read the last paragraph.', pic('nour_teacher')),
      tf('medium', 'The class clapped when Nour finished.', true, 'Read what happened “when she finished”.')
    ] },
  { id: 'C6', lesson: 3, boss: true, concept: 'The Mirror Moment (Boss)',
    explain: 'Nour adjusted her blazer, was given the Identity Map project, looked through her old sketches, and then showed her portraits to the class. Being different is her strength.',
    variants: [
      order('boss', 'hard', 'Put the events of the story in order.', ['Nour looked in the mirror.', 'Ms. Hanan introduced the project.', 'Nour drew her own face.', 'The class clapped for Nour.'], 'The story starts at home on the first day of school.'),
      table('At the start or at the end of the story?', ['start', 'end'], ['“Why can’t I just fit in?”', 'She shows her portraits.', 'She blends into the background.', 'She believes she is strong.'], [0, 1, 0, 1], 'At first she wanted to hide.'),
      multi('What did Nour write about herself? Choose all the correct answers.', ['Strong', 'Creative', 'Curious', 'Perfect'], [0, 1, 2], 'She loved real faces, so one of these words does not suit her.'),
      boss(mc('hard', 'What is the lesson of the story?', 'Being yourself makes you strong.', ['Looking like others makes you happy.', 'Only outgoing students succeed.', 'Drawing is better than speaking.'], 'Think about Ms. Hanan’s last words to Nour.')),
      boss(build('hard', ['You showed us', 'that being different', 'is', 'your strength.'], ['are'], 'These are close to the teacher’s last words.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The School Garden Project, Chapter One (pp 20-21) ---------- */
IDEAS.push(
  { id: 'D1', lesson: 4, concept: 'Words: worth, proud, depressing, honest (p 21 ex 3)',
    explain: 'worth: good enough to deserve the time, effort, or money. proud: feeling good about success. depressing: something that makes you feel sad. honest: always telling the truth.',
    variants: [
      tap('Tap the girl who feels proud.', 'flProud', 'She has just won something.'),
      tap('Tap the boy who is honest.', 'flHonest', 'He gives back something that is not his.'),
      term('easy', 'Always telling the truth.', 'honest', ['proud', 'curious', 'depressing'], 'Nancy was like this about how she felt.', T),
      term('easy', 'Something that makes you feel sad.', 'depressing', ['honest', 'worth', 'proud'], 'Nancy used this word for the gray playground.', T),
      fill('medium', 'The trip was long, but it was ___ it. We had a great day.', 'worth', ['proud', 'honest'], 'The day deserved the time and the effort.'),
      match(['worth', 'proud', 'depressing', 'honest'], ['good enough to deserve the time, effort, or money', 'feeling good about success', 'something that makes you feel sad', 'always telling the truth'], 'Two of them can describe a person’s good side.')
    ] },
  { id: 'D2', lesson: 4, concept: 'Reading: the school playground (p 20, p 21 ex 4)',
    explain: 'Zeina was a new student. She was always curious and liked to notice everything around her. The school playground was large but empty and gray. The ground was all concrete, there were just a few old benches, and students threw their trash on the ground.',
    variants: [
      mc('easy', 'What was the school playground like?', 'large but empty and gray', ['small and full of flowers', 'green and clean', 'new and colorful'], 'Read the fourth sentence of the story.', pic('playground')),
      mc('easy', 'Where did students throw their trash?', 'on the ground', ['in the bins', 'in the classroom', 'in the garden'], 'No one seemed to care about the place.', T),
      mc('medium', 'What kind of student was Zeina?', 'curious; she noticed everything', ['lazy; she never helped', 'angry; she had no friends', 'careless; she threw trash'], 'Read the second sentence of the story.'),
      mc('medium', 'What was the ground of the playground made of?', 'concrete', ['grass', 'sand', 'wood'], 'It is hard and gray, and plants cannot grow in it.'),
      tf('easy', 'Zeina felt that the school playground was full of life.', false, 'It was empty and gray.', T)
    ] },
  { id: 'D3', lesson: 4, concept: 'Reading: Zeina’s idea and Nancy’s answer (p 21 ex 4)',
    explain: 'Zeina’s idea was to plant a garden. She didn’t know if anyone would listen to a new student. Nancy looked surprised and asked, “Do you know how to grow plants?” Zeina showed honesty: “Not really. But I want to learn. We could learn together.”',
    variants: [
      mc('easy', 'What idea did Zeina have?', 'to plant a garden', ['to buy new benches', 'to paint the walls', 'to change her school'], 'She asked Nancy, “What if we …?”', T),
      mc('medium', 'Why wasn’t Zeina sure anyone would listen to her?', 'She was a new student.', ['She was very young.', 'She spoke too quietly.', 'She was often absent.'], 'It was her first day at this school.'),
      mc('medium', 'How did Nancy look when she heard the garden idea?', 'surprised', ['angry', 'bored', 'sleepy'], 'She asked, “A garden? Do you know how to grow plants?”', pic('zeina_nancy')),
      mc('medium', 'How did Zeina show honesty?', 'She said she didn’t really know how to grow plants.', ['She said she was the best at growing plants.', 'She said the garden was Nancy’s idea.', 'She said the playground was beautiful.'], 'Read what she said when Nancy asked her about plants.', pic('zeina_pot')),
      tf('medium', 'Zeina wanted to plant a garden although she didn’t know much about planting.', true, 'She said, “But I want to learn.”')
    ] },
  { id: 'D4', lesson: 4, concept: 'Reading: why the idea isn’t easy but is worth it (p 20 ex 2, p 21 ex 5-6)',
    explain: 'Zeina knew the idea wasn’t easy. It would need time, hard work, help, and even money maybe. But something inside her said it was worth it. The garden could be a way to bring the school together.',
    variants: [
      mc('easy', 'Why wouldn’t Zeina’s idea be easy?', 'It would need time, hard work and help.', ['It would make the school too noisy.', 'It would stop the lessons.', 'It would need a new teacher.'], 'Read the paragraph that begins “She knew”.'),
      mc('medium', 'What did Zeina imagine students doing in the garden?', 'eating lunch among flowers', ['throwing trash', 'playing football on concrete', 'sleeping on old benches'], 'Read the paragraph that begins “The idea stayed”.'),
      tf('medium', 'Zeina believed that the garden could bring the school community together.', true, 'Read the last sentence of the chapter.'),
      mc('medium', 'She imagined students being ___ of the place.', 'proud', ['afraid', 'tired'], 'They would feel good about what they did.', pic('garden')),
      mc('medium', 'Why did Zeina want to improve the playground?', 'She thought it could be much better.', ['Her teacher asked her to.', 'She wanted to win a prize.', 'She wanted to leave the school.'], 'Read what she says to herself when she sees the place.')
    ] },
  { id: 'D5', lesson: 4, concept: 'Reading: Nancy, the honest friend (pp 20-21)',
    explain: 'Nancy was kind and always honest about how she felt. She said, “I don’t like this area. It’s a little depressing.”',
    variants: [
      tf('easy', 'Nancy was a dishonest person.', false, 'She always said how she really felt.', T),
      fill('easy', 'Nancy was kind and always ___ about how she felt.', 'honest', ['worth', 'depressing'], 'She told the truth.'),
      fill('medium', '“I don’t like this area,” Nancy said. “It’s a little ___.”', 'depressing', ['proud', 'honest'], 'The empty gray place made her feel sad.'),
      mc('medium', 'When did Zeina and Nancy talk about the playground?', 'at lunch', ['before school', 'at night', 'in the English lesson'], 'Read the sentence “she sat with her new friend Nancy”.'),
      mc('medium', 'What is the opposite of “honest”?', 'dishonest', ['unhonest', 'imhonest', 'honestless'], 'Exercise 5 on page 21 uses it.')
    ] },
  { id: 'D6', lesson: 4, boss: true, concept: 'The School Garden Project, Chapter One (Boss)',
    explain: 'Zeina saw an empty gray playground, talked to Nancy at lunch, and shared the idea of planting a garden. It would need time, hard work, help and maybe money, but it was worth it.',
    variants: [
      order('boss', 'hard', 'Put the events of the story in order.', ['Zeina looked around the playground.', 'She sat with Nancy at lunch.', 'She asked, “What if we planted a garden?”', 'The idea stayed in her mind all day.'], 'It starts on her first day at the school.'),
      multi('What would the garden need? Choose all the correct answers.', ['time', 'hard work', 'help', 'a new school'], [0, 1, 2], 'The text gives four needs; the last one is “even money maybe”.'),
      table('Who is it, Zeina or Nancy?', ['Zeina', 'Nancy'], ['She says the area is depressing.', 'She is a new student.', 'She has the garden idea.', 'She looks surprised.'], [1, 0, 0, 1], 'One girl gives the idea and the other hears it.'),
      boss(build('hard', ['This garden', 'could be', 'more than', 'just a place.'], ['most'], 'It is a comparison near the end of the chapter.')),
      boss(mc('hard', 'What does “It was worth it” mean in the story?', 'The idea deserved the effort.', ['The idea cost no money.', 'The idea was very easy.', 'The idea was impossible.'], 'She knew it was not easy, but something inside her said yes.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 22-23) ---------- */
IDEAS.push(
  { id: 'E1', lesson: 5, concept: 'Dialog: Respecting Personal Identity (p 22 ex 2 question 1)',
    explain: 'Hala and Omar have learned that everyone is different and special in their own way. Hala has gone through a lot of self-discovery, and it has helped her feel more confident. Omar’s self-respect has improved because he has learned to accept himself.',
    variants: [
      mc('easy', 'What are Hala and Omar talking about?', 'personal identity', ['a football match', 'a school trip', 'the weather'], 'Read Hala’s first question.', plus(pic('hala_omar'), T)),
      mc('medium', 'What has Omar learned about personal identity?', 'Everyone is different and special.', ['Everyone should be the same.', 'Only a few people are special.', 'Nobody can change.'], 'Read his first answer.'),
      mc('medium', 'Why has Omar’s self-respect improved?', 'He has learned to accept himself.', ['He has bought new clothes.', 'He has become popular.', 'He has changed his school.'], 'Look for the word “because” in the dialog.'),
      fill('medium', 'Hala has gone through a lot of ___ this year.', 'self-discovery', ['confidence', 'weakness'], 'She has learned more about who she is.'),
      tf('easy', 'Hala feels more confident now.', true, 'Read what helped her this year.')
    ] },
  { id: 'E2', lesson: 5, concept: 'Dialog: support, honesty and confidence (p 22)',
    explain: 'People who have faced challenges in a positive way have shown a lot of strength. Many students have been helped by teachers who support them. When someone has stayed true to who they are, people respect them. When people feel accepted, their confidence grows.',
    variants: [
      mc('easy', 'Who has helped many students?', 'teachers who support them', ['famous actors on TV', 'visitors from other cities', 'nobody at the school'], 'Read the line that begins “Yes, and many students”.', P('p1s_ask_teacher', 'A man and a boy looking at a book')),
      mc('medium', 'What happens when people feel accepted?', 'Their confidence grows.', ['They become lazy.', 'They stop talking.', 'They feel stressed.'], 'Read Hala’s last line.'),
      fill('medium', 'It’s important to always be kind and ___.', 'supportive', ['indifferent', 'dishonest'], 'You help other people and stand beside them.'),
      fill('medium', 'It is important to act with ___: tell the truth and stay true to who you are.', 'honesty', ['weakness', 'popularity'], 'It is the noun of “honest”.'),
      mc('medium', 'What does respecting personal identity mean to Omar?', 'We all have different experiences.', ['We must all agree every time.', 'We should copy each other.', 'We should never talk about ourselves.'], 'Read the line that begins “That’s true”.')
    ] },
  { id: 'E3', lesson: 5, concept: 'Conversation Tip: positive body language (p 22)',
    explain: 'Use positive body language, like eye contact and nodding, to show respect and interest when someone is sharing something personal. This helps the other person feel heard, seen and valued.',
    variants: [
      mc('easy', 'Which of these is positive body language?', 'eye contact', ['looking at your phone', 'turning your back', 'yawning'], 'The other person can see that you are interested.', T),
      mc('easy', 'Your friend is telling you something personal. What should you do?', 'nod and listen', ['look at your watch', 'laugh at him', 'walk away'], 'Read the Conversation Tip on page 22.', pic('nodding')),
      mc('medium', 'How does positive body language help the other person feel?', 'heard, seen and valued', ['tired, bored and sad', 'stressed and confused', 'late and hungry'], 'The Tip ends with three good words.'),
      tf('medium', 'Nodding shows interest when someone is talking.', true, 'It is one of the two examples in the Tip.')
    ] },
  { id: 'E4', lesson: 5, concept: 'Real-Talk Tip: friendly phrases; the role-play (p 23 ex 3)',
    explain: 'When you’re talking with friends, use friendly phrases like “That’s cool!”, “I can see that.” and “I’m super happy for you!”',
    variants: [
      mc('easy', 'Your friend says, “I won the race!” What do you say?', 'I’m super happy for you!', ['I don’t care.', 'What time is it?', 'I’m sorry to hear that.'], 'It is good news, so share the feeling.', T),
      mc('easy', 'Which one is a friendly phrase?', 'That’s cool!', ['Go away!', 'That’s boring!', 'Be quiet!'], 'Read the Real-Talk Tip on page 23.', T),
      mc('medium', 'A: “I’ve learned something new about myself.”\nB: “That’s cool! ___”', 'What did you learn?', ['Where do you live?', 'How old are you?', 'Did you eat lunch?'], 'B wants to know more about A’s news.'),
      fill('medium', '“I know how to be different and strong.” – “That’s great. You’ve shown a lot of ___.”', 'strength', ['strong', 'weakness'], 'After “a lot of” use the noun.'),
      mc('medium', 'A: “Thank you! I feel more confident now.”\nB: “___”', 'I can see that.', ['Never mind the bus.', 'No, thanks.', 'See you yesterday.'], 'B has noticed the change in A.')
    ] },
  { id: 'E5', lesson: 5, concept: 'Complete the dialog between Mariam and Salma (p 23 ex 4)',
    explain: 'We talked about personal identity. – What did you learn? – I learned that it’s okay to be different. – True. We should be ourselves. – Exactly! – Did she give you any advice? – Yes. She said I should focus on my strengths and accept my weaknesses.',
    variants: [
      mc('easy', 'Mariam: “What did you talk about?”\nSalma: “___”\nMariam: “Personal identity! That sounds interesting.”', 'We talked about personal identity.', ['We talked about a football match.', 'We talked in the school library.', 'We talked for more than an hour.'], 'Mariam repeats the topic in her next line.', pic('mariam_salma')),
      mc('medium', 'Mariam: “___”\nSalma: “I learned that it’s okay to be different.”', 'What did you learn?', ['Where did you learn?', 'When do you learn?', 'Who did you learn with?'], 'Salma’s answer gives the thing, not the place or the time.'),
      mc('medium', 'Mariam: “True. ___”\nSalma: “Exactly! Being yourself is more important than trying to copy others.”', 'We should be ourselves.', ['We should copy others.', 'We should be the same.', 'We should be popular.'], 'Salma agrees with Mariam and says why.'),
      mc('medium', 'Mariam: “___”\nSalma: “Yes. She said I should focus on my strengths and accept my weaknesses.”', 'Did she give you any advice?', ['What did she wear?', 'Why were you late?', 'Did she go home early?'], 'The answer begins with “Yes” and has “should” in it.', pic('teacher_talk')),
      mc('medium', 'What was the teacher’s advice to Salma?', 'Focus on your strengths and accept your weaknesses.', ['Copy the best student and forget your ideas.', 'Hide your weaknesses from your classmates.', 'Think about what other people say of you.'], 'Read Salma’s last line.')
    ] },
  { id: 'E6', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'Everyone is different and special in their own way. Eye contact and nodding show respect. When people feel accepted, their confidence grows.',
    variants: [
      multi('What shows respect when someone is talking? Choose all the correct answers.', ['eye contact', 'nodding', 'listening', 'interrupting'], [0, 1, 2], 'One of these stops the other person from speaking.'),
      order('boss', 'hard', 'Put the conversation in order.', ['Hi! You look happy today.', 'Yes! I’ve learned something new about myself.', 'That’s cool! What did you learn?', 'I know how to be different and strong.'], 'It starts with a greeting, and a question comes before its answer.'),
      table('Friendly or unfriendly?', ['friendly', 'unfriendly'], ['That’s cool!', 'I’m super happy for you!', 'I don’t care.', 'That’s a silly idea.'], [0, 0, 1, 1], 'How would your friend feel?'),
      boss(build('hard', ['Many students', 'have been helped', 'by', 'their teachers.'], ['from'], 'It is a passive sentence: who did the action comes last.')),
      boss(mc('hard', 'Which sentence from the dialog is passive?', 'A lot of good changes have been made in our school.', ['I’ve learned that everyone is different.', 'It has helped me feel more confident.', 'I’ve also started to feel more confident.'], 'Look for “have” with one more helping word before the main verb.'))
    ] }
);

/* ---------- Lesson 6 · This Is Me + Assessment Corner (pp 24-25) ---------- */
IDEAS.push(
  { id: 'F1', lesson: 6, concept: 'The parts of a descriptive paragraph (p 24 Tip)',
    explain: 'Topic Sentence: a clear sentence about what you are describing. Explanation: more details about the topic. Evidence / Example: adjectives and the senses to describe and give examples. Ending Sentence: refers back to your topic or shows your feelings.',
    variants: [
      mc('easy', 'Which part comes first in a descriptive paragraph?', 'the topic sentence', ['the ending sentence', 'the example', 'the explanation'], 'It tells the reader what you are describing.', T),
      mc('easy', 'Which part comes last?', 'the ending sentence', ['the topic sentence', 'the explanation', 'the example'], 'It shows your feelings or goes back to your topic.', T),
      mc('medium', 'What does the explanation do?', 'It gives more details about the topic.', ['It says goodbye to the reader.', 'It writes the title again.', 'It asks the reader a question.'], 'It comes after the first sentence and helps the reader understand.'),
      mc('medium', '“For example, I have helped my classmates with their work.” Which part is this?', 'evidence / example', ['topic sentence', 'ending sentence', 'title'], 'Look at the first two words.'),
      order('normal', 'medium', 'Put the parts of a descriptive paragraph in order.', ['Topic sentence', 'Explanation', 'Evidence / Example', 'Ending sentence'], 'Say what it is about, explain it, prove it, then close.')
    ] },
  { id: 'F2', lesson: 6, concept: 'The model paragraph: What I Stand For (p 24)',
    explain: 'I stand for kindness, honesty, and responsibility. I have helped my classmates with their work, and I have shared my notes with friends who have been absent. I have been trusted by my teachers because I have always completed my tasks honestly.',
    variants: [
      mc('easy', 'What does the writer stand for?', 'kindness, honesty and responsibility', ['popularity, money and fashion', 'strength, speed and good luck', 'computer games, films and music'], 'Read the topic sentence.', pic('write')),
      mc('medium', 'What has the writer shared with friends who have been absent?', 'notes', ['lunch', 'money', 'clothes'], 'Absent friends need to know what they missed.', T),
      mc('medium', 'Why has the writer been trusted by the teachers?', 'The tasks were always completed honestly.', ['The homework was always late.', 'The writer is the loudest in class.', 'The writer is new at the school.'], 'Look for “because” in the example part.'),
      mc('medium', 'What have many experiences taught the writer?', 'Being brave and kind can make a difference.', ['Being popular is the most important thing.', 'Being alone is better than having friends.', 'Being rich makes people happy.'], 'Read the last sentence of the example part.', P('p1r_help_bags', 'A boy walking with an old man in the street')),
      fill('medium', 'These values have ___ my personal identity.', 'shaped', ['shape', 'shaping'], 'After “have” use the past participle.')
    ] },
  { id: 'F3', lesson: 6, concept: 'Target language: active, passive and linking words (p 24)',
    explain: 'Active: I have helped many people. Passive: I have been trusted by my friends. Linking words connect ideas: and, because, so, also.',
    variants: [
      mc('easy', 'I ___ many people.', 'have helped', ['have been helped', 'has helped'], 'The writer does the action.', plus(pic('help_class'), T)),
      mc('medium', 'I ___ by my friends.', 'have been trusted', ['have trusted', 'has been trusted'], 'The friends do the action; look at “by”.', pic('trusted')),
      fill('easy', 'My teachers trust me ___ I always tell the truth.', 'because', ['so', 'also'], 'The second part gives the reason.'),
      fill('easy', 'I value honesty, ___ I always tell the truth.', 'so', ['because', 'also'], 'The second part is the result.'),
      mc('medium', 'I help my classmates. I ___ share my notes with them.', 'also', ['because', 'so'], 'You add one more idea in the middle of the sentence.', pic('notes'))
    ] },
  { id: 'F4', lesson: 6, concept: 'Assessment Corner: vocabulary (p 25 ex 1)',
    explain: '1. A journalist needs to be curious to look for new news. 2. Sama’s strength helps her overcome different situations. 3. Being a talented programmer, Rodina soon became popular in the world of digital technology.',
    variants: [
      mc('easy', 'A journalist needs to be ___ to look for new news.', 'curious', ['indifferent', 'kind', 'lazy'], 'He always wants to know what is happening.', pic('journalist')),
      mc('medium', 'Sama’s ___ helps her overcome different situations.', 'strength', ['weakness', 'curiosity', 'popularity'], 'It helps her when things are difficult.'),
      mc('medium', 'Being a talented programmer, Rodina soon became ___ in the world of digital technology.', 'popular', ['self-respect', 'unpopular', 'unknown'], 'Many people know her and like her work. You need an adjective.', pic('programmer')),
      mc('medium', 'What is the opposite of “strength”?', 'weakness', ['confidence', 'honesty', 'curiosity'], 'Salma’s teacher said she should accept these.'),
      mc('medium', 'Which word means “not interested”?', 'indifferent', ['curious', 'confident', 'supportive'], 'It is the opposite of the word for someone who wants to discover things.')
    ] },
  { id: 'F5', lesson: 6, concept: 'Assessment Corner: language (p 25 ex 2)',
    explain: '1. They have just finished the science project. 2. We have lived in this city since 2017. 3. Have you ever ridden a horse? 4. Ahmed hasn’t seen that movie yet. 5. Has she started her new job yet? 6. The task has been carried out already.',
    variants: [
      mc('easy', 'They ___ (just finish) the science project.', 'have just finished', ['has just finished', 'have just finish', 'just have finish'], 'The subject is “they”.', pic('science_proj')),
      mc('easy', 'We ___ (live) in this city since 2017.', 'have lived', ['has lived', 'are living', 'live'], 'It started in 2017 and it is still true.', pic('city')),
      mc('medium', '___ you ever ___ (ride) a horse?', 'Have … ridden', ['Has … ridden', 'Have … rode', 'Did … ridden'], 'ride – rode – …?', pic('horse')),
      mc('medium', 'Ahmed ___ (not see) that movie yet.', 'hasn’t seen', ['haven’t seen', 'hasn’t saw', 'didn’t seen'], 'The subject is “Ahmed” = he.'),
      mc('medium', '___ she ___ (start) her new job yet?', 'Has … started', ['Have … started', 'Has … start', 'Did … started'], 'The subject is “she”.', pic('new_job')),
      mc('medium', 'The task ___ (carry) out already.', 'has been carried', ['has carried', 'have been carried', 'has been carry'], 'A task cannot do itself, so use the passive.', pic('tasks'))
    ] },
  { id: 'F6', lesson: 6, boss: true, concept: 'This Is Me (Boss)',
    explain: 'A descriptive paragraph has a topic sentence, an explanation, evidence or an example, and an ending sentence. Use the present perfect active and passive and linking words.',
    variants: [
      order('boss', 'hard', 'Put the sentences in order to make a paragraph.', ['I stand for kindness.', 'I believe being caring builds trust.', 'For example, I have helped my classmates.', 'So kindness is a strong part of my identity.'], 'Topic, explanation, example, ending.'),
      table('Which part of the paragraph is it?', ['topic sentence', 'example'], ['For example, I have shared my notes.', 'My values have shaped who I am.', 'Last week, I helped a new student.', 'I stand for honesty.'], [1, 0, 1, 0], 'A topic is general; an example is one real action.'),
      multi('Which are linking words? Choose all the correct answers.', ['and', 'because', 'so', 'been'], [0, 1, 2], 'One of these is part of a passive verb.'),
      boss(build('hard', ['I', 'have been trusted', 'by', 'my teachers.'], ['has'], 'It is passive, and the subject is “I”.')),
      boss(mc('hard', 'Which is the best ending sentence for “What I Stand For”?', 'My choices have shown that honesty is part of my identity.', ['For example, I have helped my friend with his science homework.', 'Hello, my name is Ali and I am going to talk to you now.', 'My brother has bought a new phone, and it has a big screen.'], 'It goes back to the topic; it does not give an example.'))
    ] }
);

/* ---------- Start Smart (pp 11-12): a review of earlier years, bonus only ---------- */
IDEAS.push(
  { id: 'S1', lesson: 1, bonus: true, concept: 'Start Smart: The Sahara Desert (pp 11-12 ex 2)',
    explain: 'The Sahara Desert is the largest hot desert in the world. It covers most of North Africa. Camels can survive (live) in the desert because they can go for days without water. The people who live there are called Bedouins. Tourists visit the Sahara to see the beautiful sand dunes and experience desert life.',
    variants: [
      mc('easy', 'The Sahara Desert is located in ___ Africa.', 'North', ['South', 'East', 'West'], 'Read the second sentence of the text.', pic('sahara')),
      mc('easy', '“Camels can survive in the desert.” What does “survive” mean?', 'live', ['die', 'visit', 'leave'], 'The camels stay there and nothing bad happens to them.', T),
      mc('medium', 'What helps camels survive in the desert?', 'They can go for days without water.', ['They drink a lot of water.', 'They eat many plants.', 'They sleep all day.'], 'Read the sentence that has the word “because”.'),
      mc('medium', '“Some people live in the desert. They are called Bedouins.” Who does “They” refer to?', 'some people', ['camels', 'tourists', 'plants'], 'Look at the sentence before it.', pic('bedouin')),
      mc('medium', 'Why do tourists visit the Sahara?', 'to see the dunes and experience desert life', ['to buy camels and sell them', 'to look for water and plants', 'to live there with their animals'], 'Read the last sentence of the text.'),
      mc('medium', 'What is the main idea of the passage?', 'life and nature in the Sahara Desert', ['how to ride a camel in the desert', 'the long history of North Africa', 'why rain is important for plants'], 'Which one covers the whole text, not one sentence?')
    ] },
  { id: 'S2', lesson: 1, bonus: true, concept: 'Start Smart: choose the correct answer (p 12 ex 3)',
    explain: '1 doctor, 2 listening, 3 Can, 4 animals, 5 between, 6 yet, 7 sad, 8 brush, 9 do, 10 playing.',
    variants: [
      mc('easy', 'My sister wants to be a ___ when she grows up.', 'doctor', ['job', 'work', 'career'], 'You need the name of one person’s job.', T),
      mc('easy', 'I always enjoy ___ to music in my free time.', 'listening', ['listen', 'listens', 'listened'], 'After “enjoy” the verb takes -ing.', T),
      mc('easy', '___ you help me with my homework?', 'Can', ['Have', 'Are', 'Does'], 'You are asking for help.', T),
      mc('easy', 'There are many ___ in the zoo.', 'animals', ['animal', 'an animal', 'the animals'], 'After “many” use a plural noun.', T),
      mc('easy', 'The book is ___ the table and the chair.', 'between', ['in', 'on', 'under'], 'There is one thing on each side of the book.', T),
      mc('medium', 'I haven’t finished my project ___.', 'yet', ['already', 'just', 'since'], 'It goes at the end of a negative sentence.'),
      mc('easy', 'The opposite of “happy” is “___”.', 'sad', ['funny', 'tired', 'busy'], 'How do you feel when you lose something?', T12),
      mc('easy', 'We should ___ our teeth twice a day.', 'brush', ['point', 'hurt', 'ask'], 'You do it in the morning and before bed.', T12),
      mc('easy', 'Where ___ you live?', 'do', ['does', 'are', 'is'], 'The subject is “you” and the main verb is “live”.', T12),
      mc('medium', 'My brother is very good at ___ football.', 'playing', ['play', 'plays', 'played'], 'After “at” the verb takes -ing.')
    ] },
  { id: 'S3', lesson: 1, bonus: true, concept: 'Start Smart: correct form of the words in brackets (p 12 ex 4)',
    explain: 'She didn’t visit her grandparents last weekend. If it is sunny tomorrow, we will go to the beach. He studies for his exam every evening. I have just finished my homework.',
    variants: [
      mc('easy', 'She ___ (not / visit) her grandparents last weekend.', 'didn’t visit', ['doesn’t visit', 'didn’t visited', 'hasn’t visited'], 'Last weekend is in the past simple.'),
      mc('medium', 'If it ___ (be) sunny tomorrow, we will go to the beach.', 'is', ['will be', 'was', 'were'], 'After “if” in this kind of sentence use the present simple.'),
      mc('easy', 'He ___ (study) for his exam every evening.', 'studies', ['study', 'studys', 'is studying'], 'It is a habit, and the subject is “he”.', T),
      mc('medium', 'I have ___ (just finish) my homework.', 'just finished', ['just finish', 'finished yet', 'just finishing'], 'After “have” use the past participle.')
    ] },
  { id: 'S4', lesson: 1, bonus: true, concept: 'Start Smart: complete the dialog about the weekend (p 11 ex 1)',
    explain: 'How was your weekend? – It was great. What did you do on Saturday? – I went to the park. What did you do there? – I played football with my friends in the park. Did you win the match? – Yes, we did. Did you have anything to eat? – Yes, we had pizza and cola after the game.',
    variants: [
      mc('easy', 'Laila: “Hi Hany, how was your weekend?”\nHany: “___”', 'It was great, thanks.', ['I am fourteen.', 'On Saturday.', 'Yes, I do.'], 'She asks “how”, so describe it.', T),
      mc('easy', 'Laila: “___”\nHany: “I played football with my friends in the park.”', 'What did you do there?', ['Where do you live?', 'When was the match?', 'How are your friends?'], 'The answer tells us an action.', pic('park_ball')),
      mc('easy', 'Laila: “Did you win the match?”\nHany: “___”', 'Yes, we did.', ['Yes, we do.', 'No, we don’t.', 'Yes, we are.'], 'Use the same helping verb as the question.', T),
      mc('medium', 'Laila: “___”\nHany: “Yes, we had pizza and cola after the game.”', 'Did you eat anything?', ['What did you eat?', 'Where did you eat?', 'Who did you eat with?'], 'The answer begins with “Yes”.')
    ] }
);

window.IDEAS = IDEAS;
})();
