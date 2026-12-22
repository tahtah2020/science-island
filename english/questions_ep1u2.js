/* English · Prep 1 · Term 1 · Unit 2 "Learning to Learn" · ministry book "English Preparatory Schools, Year One, Term 1" (Student's Book), 2026/2027 (book pages 27-40)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 My Learning Journey (pp 28-29) · 2 Learning Challenges and Solutions + can / can't + present continuous (pp 30-31) · 3 Benefits of Learning Together + spidergram (pp 32-33)
            4 Story Time: The Magic Classroom, Chapter Two "The Power of Unity" (pp 34-35) · 5 My Learning Plan + period and question mark (pp 36-37) · 6 Team-Project Roundtable (p 38) + Assessment Corner (p 39).
   Idea letters (one per lesson): G, H, I, J, K, L. Next free: M.  Boss ideas: G6, H8, I6, J7, K6, L6.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · timed = easy recall · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep1u2 on branch images), english/assets/p1l_*.webp; the spidergram is drawn in code (tap spider6, fig spiderMark).
   Review notes:
   - p 28 (Find Your Learning Style) is a personal survey and its colour key does not agree with the reading text of p 29: "say things out loud / talk with friends" is green (kinesthetic) and
     "take short breaks and move my body" is red (auditory), while p 29 gives the first to auditory and the second to kinesthetic learners. Only the text of p 29 is asked.
   - Listening is not asked: p 30 ex 3 (true/false) and ex 4 (Ahmed's talk) have only a QR code, no printed text. "All students have the same learning style" is asked because p 29 answers it
     ("Every person learns differently"). The definitions of p 30 ex 2 ARE printed, so they are asked.
   - Open tasks are not asked: p 29 ex 5, p 30 ex 1, p 31 ex 5, p 32 ex 1, p 33 question 5, ex 4 and ex 5, p 34 ex 1 question 2, p 35 ex 6 questions 2-3, p 36 Your Task, p 38 Activities 1-2 and the journal itself,
     p 39 section C; p 40 (My Self-Reflection) is a checklist.
   - p 31 ex 6-8 and p 39 ex 2: answers follow Tip 1 and Tip 2 (the book prints no key). p 39 item 4 "They ___ (do) their homework this evening": are doing, as the instruction says present continuous.
   - p 36 gaps: answers from the sense of the text: 1 sit, 2 write, 3 listen, 4 watch, 5 practicing, 6 talk. The wrong options never fit the gap.
   - p 37 Practice: answers follow the two printed rules and the capital-letter rules of Unit 1. */
(function () {
window.CHAPTER = { id: 'ep1u2', title: 'Learning to Learn' };
const LAB = {
  vis_map: 'A girl drawing at her desk', vis_pens: 'A boy writing in a notebook at a desk', aud_talk: 'Two boys on a school bench', aud_repeat: 'A boy standing in his room with a closed book', aud_teacher: 'A teacher in front of her class', aud_music: 'A girl studying at a desk',
  kin_lab: 'A boy in a white coat in a school lab', kin_model: 'A girl at a table with small sticks', kin_break: 'A boy standing beside his desk', tidy_desk: 'A desk near a window',
  revise_cards: 'A boy at a desk with small cards', layla_app: 'A girl holding a phone', distracted: 'A boy at a messy desk in a noisy room', focus: 'A boy reading at a desk', lab_group: 'Three students in white coats', piano: 'A girl at a piano',
  students_library: 'Four students at a library table', swim: 'A girl in a swimming pool', playground: 'Boys in a school playground', hard_q: 'A boy looking at a sheet of paper', sleep: 'A boy in bed at night', runner: 'A boy on a running track', puzzle_team: 'Three students around a table',
  group_talk: 'Four students sitting around a table', group_project: 'Four students working at a classroom table', friends_walk: 'Two boys in a school yard', leader: 'A girl standing in front of three students', creative: 'A boy with cardboard and wheels in his room', tablets_group: 'Three students looking at a tablet', present: 'A boy speaking in front of a class', tablet_apps: 'A tablet with coloured squares on its screen',
  gap: 'Three children in a glowing garden', bridge: 'Three children walking on something made of light', hesitate: 'Three children, one of them standing behind', door_closed: 'Three children standing with their backs to us', sing: 'Three children side by side', door_open: 'Three children in a bright golden light',
  front_seat: 'A girl in a classroom', write_home: 'A girl at a desk in the evening', watch_laptop: 'A boy with headphones at a desk', talk_girls: 'Two girls in a school yard', draw_group: 'Three students on the floor around a big sheet of paper', doctor: 'A man in a white coat with his daughter', little_boy: 'A big boy with a small boy',
  journal: 'An open decorated notebook', share_journal: 'A boy and three classmates around a table', girls_sing: 'Three girls on a school stage', math_girl: 'A girl at a desk with a ruler', evening_hw: 'Two children at a table in the evening', helper: 'A girl and a boy at one desk',
  street_friends: 'Two boys shaking hands on a quiet street', reading_girls: 'Two girls on a sofa', ahmed_email: 'A boy at a laptop beside a window', roundtable: 'Five students sitting around a round table'
};
const OLD = ['street_friends', 'reading_girls', 'ahmed_email', 'roundtable'];
const pic = f => ({ fig: 'photo', pic: { src: [(OLD.includes(f) ? 'p1d_' : 'p1l_') + f], label: LAB[f] || 'A picture for the question' } });
const spider = m => ({ fig: 'spiderMark', pic: { mark: m } });
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 };
const on = (...o) => Object.assign({}, ...o);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const match = (left, right, hint) => ({ type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const tap = (level, q, diagram, answer, hint, o) => Object.assign({ type: 'tap', mode: 'normal', level, q, diagram, answer, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint, poc) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: poc || 'Word', cols, items, answer, hint });
const order = (q, items, hint, o) => { const k = [2, 0, 3, 1].filter(i => i < items.length); const sh = k.map(i => items[i]); return Object.assign({ type: 'order', mode: 'normal', level: 'medium', q, items: sh, answer: items.map((_, i) => k.indexOf(i)), hint }, o); };
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });

const gridPic = (f, label) => ({ fig: 'photo', pic: { src: ['p1l_' + f], label } });

const IDEAS = [];

/* ---------- Lesson 1 · My Learning Journey (pp 28-29) ---------- */
IDEAS.push(
  { id: 'G1', lesson: 1, concept: 'Words: visual, auditory, kinesthetic, mind maps, organize (p 29 ex 4)',
    explain: 'visual: related to sight and seeing. auditory: related to hearing things. kinesthetic: related to hands-on activities and physical action. mind maps: a visual tool used to organize information. organize: to arrange or put things in a particular order or a neat way.',
    variants: [
      term('easy', 'Related to sight and seeing.', 'visual', ['auditory', 'kinesthetic', 'organize'], 'Think of the word “video”: you watch it.', T),
      term('easy', 'Related to hearing things.', 'auditory', ['visual', 'kinesthetic', 'mind maps'], 'Think of the word “audio”.', T),
      term('easy', 'To arrange or put things in a particular order or a neat way.', 'organize', ['visual', 'explain', 'touch'], 'It is a verb. You do it to an untidy desk.', T),
      term('medium', 'Related to hands-on activities and physical action.', 'kinesthetic', ['visual', 'auditory', 'mental'], 'It is the longest of the three learning styles.'),
      mc('easy', 'What is this drawing called? It helps us to organize information.', 'a mind map', ['a story book', 'a science experiment', 'a photo album'], 'The main idea is in the middle, and lines go out of it.', on(gridPic('t_mindmap', 'A drawing of bubbles joined by lines'))),
      mc('medium', 'What are mind maps?', 'a visual tool used to organize information', ['a tool for hearing music', 'a map of the streets of a city', 'a game you play with your hands'], 'They help your eyes to see how ideas are joined.'),
      match(['visual', 'auditory', 'kinesthetic', 'organize'], ['related to sight and seeing', 'related to hearing things', 'related to hands-on activities and physical action', 'to put things in a neat way or in order'], 'Start with the word you know best.')
    ] },
  { id: 'G2', lesson: 1, concept: 'Different Ways People Learn: visual learners (p 29)',
    explain: 'Visual learners learn best by seeing information. They like to read books, look at pictures, and use colorful notes. They often make maps and charts to organize information.',
    variants: [
      fill('easy', 'Some people learn best by ___ information. These are visual learners.', 'seeing', ['hearing', 'touching'], 'Which part of the body do they use? Their eyes.', T),
      mc('easy', 'What do visual learners like to look at?', 'pictures', ['music', 'explanations', 'breaks'], 'You find them in books and on walls.', T),
      mc('medium', 'What do visual learners often make to organize information?', 'maps and charts', ['songs and stories', 'models and toys', 'phone calls'], 'You can draw both of them on paper.'),
      mc('medium', 'This student learns best this way. What is her learning style?', 'visual', ['auditory', 'kinesthetic'], 'She draws the ideas so that she can look at them.', pic('vis_map')),
      fill('medium', 'Visual learners like to read books and use colorful ___.', 'notes', ['sounds', 'breaks'], 'You write them in your notebook.', pic('vis_pens'))
    ] },
  { id: 'G3', lesson: 1, concept: 'Different Ways People Learn: auditory learners (p 29)',
    explain: 'Auditory learners learn best by hearing information. They like to listen to music while studying, discuss topics with friends, and hear explanations from teachers. They often repeat information out loud to remember it.',
    variants: [
      fill('easy', 'Auditory learners learn best by ___ information.', 'hearing', ['seeing', 'touching'], 'Which part of the body do they use? Their ears.', T),
      tf('easy', 'Auditory learners like to listen to music while studying.', true, 'Think of the sense that they use most.', T),
      mc('medium', 'Why do auditory learners repeat information out loud?', 'to remember it', ['to draw it', 'to forget it', 'to move around'], 'They want to keep it in their heads.', pic('aud_repeat')),
      mc('medium', 'What do auditory learners like to hear from their teachers?', 'explanations', ['charts', 'models', 'experiments'], 'The teacher speaks to make an idea clear.', pic('aud_teacher')),
      fill('medium', 'Auditory learners like to ___ topics with their friends.', 'discuss', ['paint', 'build'], 'They talk about them together.', pic('aud_talk'))
    ] },
  { id: 'G4', lesson: 1, concept: 'Different Ways People Learn: kinesthetic learners (p 29)',
    explain: 'Kinesthetic learners learn best by moving and touching. They like to do experiments, build models, and take breaks to move around. They often use their hands to help them think.',
    variants: [
      mc('easy', 'How do kinesthetic learners learn best?', 'by moving and touching', ['by looking at charts', 'by listening to music', 'by reading quietly'], 'They don’t like to sit still for a long time.', T),
      fill('easy', 'Kinesthetic learners often use their ___ to help them think.', 'hands', ['ears', 'eyes'], 'We touch and hold things with them.', T),
      fill('medium', 'Kinesthetic learners like to do ___ in the lab.', 'experiments', ['charts', 'explanations'], 'Scientists do them to test ideas.', pic('kin_lab')),
      mc('medium', 'This student learns best this way. What is her learning style?', 'kinesthetic', ['visual', 'auditory'], 'She makes things with her hands.', pic('kin_model')),
      mc('medium', 'Why do kinesthetic learners take breaks?', 'to move around', ['to listen to the teacher', 'to make a chart', 'to read a book'], 'Look at what the boy is doing beside his desk.', pic('kin_break'))
    ] },
  { id: 'G5', lesson: 1, concept: 'Main idea of the text and why your learning style matters (p 29 ex 3)',
    explain: 'Every person learns differently. The three learning styles are visual, auditory and kinesthetic. When you know how you learn best, you can choose the right methods for yourself. This makes learning easier and more enjoyable.',
    variants: [
      tf('easy', 'All students have the same learning style.', false, 'Remember the first sentence of the text: “Every person learns …”.', T),
      mc('easy', 'How many learning styles are there in the text?', 'three', ['two', 'four', 'five'], 'Count: one for the eyes, one for the ears, one for the hands.', T),
      mc('medium', 'What is the main idea of the text?', 'People learn in different ways.', ['Music is bad for studying.', 'Everyone should learn by reading.', 'Teachers make the best charts.'], 'Each paragraph tells you about another kind of learner.'),
      mc('medium', 'How can understanding your learning style help you?', 'You can choose the right methods for yourself.', ['You don’t need to study any more.', 'You can study without a teacher or books.', 'You can learn in the same way as everyone.'], 'It helps you study better in your own way.'),
      fill('medium', 'Knowing how you learn best makes learning easier and more ___.', 'enjoyable', ['difficult', 'boring'], 'It is a good feeling, like having fun.')
    ] },
  { id: 'G6', lesson: 1, boss: true, concept: 'Which learning style? (Boss)',
    explain: 'Visual learners use their eyes, auditory learners use their ears, and kinesthetic learners use their hands and move.',
    variants: [
      boss(table('Which learner likes each activity?', ['Visual', 'Auditory', 'Kinesthetic'], ['make charts', 'build models', 'hear explanations', 'use colorful notes'], [0, 2, 1, 0], 'Ask yourself: eyes, ears or hands?', 'Activity')),
      boss(multi('What do auditory learners like to do? Choose all the correct answers.', ['listen to music while studying', 'discuss topics with friends', 'repeat information out loud', 'make maps and charts'], [0, 1, 2], 'One of these activities is for the eyes.')),
      boss(mc('hard', 'Hany can’t remember a lesson until he builds something or tries it himself. What is the best advice for him?', 'Do an experiment about the lesson.', ['Read the lesson again quietly.', 'Listen to the lesson two times.', 'Look at a chart of the lesson.'], 'First find his learning style, then choose the activity.')),
      boss(mc('hard', 'Mona studies with colorful pens, but she forgets what she hears. Which sentence is true?', 'She is a visual learner.', ['She is an auditory learner.', 'She is a kinesthetic learner.', 'She doesn’t have a learning style.'], 'Which sense helps her, and which one doesn’t?')),
      boss(build('hard', ['When you know', 'how you learn best,', 'you can choose', 'the right methods.'], ['you can’t choose'], 'The sentence starts with “When”.'))
    ] }
);

/* ---------- Lesson 2 · Learning Challenges and Solutions (pp 30-31) ---------- */
IDEAS.push(
  { id: 'H1', lesson: 2, concept: 'Words: techniques, review, regularly, improve, successful (p 30 ex 2)',
    explain: 'techniques: special methods or ways of doing something. review: looking at something again to remember it. regularly: doing something often at the same times. improve: to make something better. successful: achieving what you wanted to do.',
    variants: [
      term('easy', 'To make something better.', 'improve', ['review', 'regularly', 'techniques'], 'It is a verb. “I want to … my English.”', T),
      term('easy', 'Looking at something again to remember it.', 'review', ['improve', 'successful', 'techniques'], 'The first two letters “re-” mean “again”.', T),
      term('easy', 'Achieving what you wanted to do.', 'successful', ['regularly', 'review', 'distracted'], 'It is an adjective for a person who reaches the goal.', T),
      term('medium', 'Special methods or ways of doing something.', 'techniques', ['reviews', 'goals', 'breaks'], 'It is a plural noun.'),
      term('medium', 'Doing something often at the same times.', 'regularly', ['successful', 'improve', 'suddenly'], 'It is an adverb: it ends in “-ly”.'),
      match(['techniques', 'review', 'improve', 'successful'], ['special methods or ways of doing something', 'looking at something again to remember it', 'to make something better', 'achieving what you wanted to do'], 'Start with the word you know best.')
    ] },
  { id: 'H2', lesson: 2, concept: 'Use the new words in sentences (p 30)',
    explain: 'Good learners review their lessons regularly and use good techniques to improve and be successful.',
    variants: [
      fill('easy', 'I ___ my notes before the test to remember them.', 'review', ['lose', 'forget'], 'You look at them again.', on(T)),
      fill('easy', 'She practices the piano every day to ___ her playing.', 'improve', ['stop', 'forget'], 'She wants to play better and better.', pic('piano')),
      mc('medium', 'Ali studies every day at five o’clock. He studies ___.', 'regularly', ['never', 'suddenly', 'rarely'], 'He does it often and at the same time.'),
      mc('medium', 'Nada wanted to win the competition, and she won. She is ___.', 'successful', ['distracted', 'lazy', 'late'], 'She did what she wanted to do.'),
      mc('medium', 'Mind maps and colorful notes are good study ___.', 'techniques', ['mistakes', 'distractions', 'problems'], 'They are ways of studying.')
    ] },
  { id: 'H3', lesson: 2, concept: 'can and can’t (p 31 Tip 1)',
    explain: 'We use can + infinitive to say what we are able to do: We can remember well when we get enough sleep. We use can’t (cannot) + infinitive to say what we are not able to do: I can’t answer the question because it’s difficult.',
    variants: [
      mc('easy', 'We use “can” to say what we ___.', 'are able to do', ['did yesterday', 'are not able to do', 'are doing now'], 'Think of “I can swim”.', T),
      fill('easy', 'I ___ answer the question because it’s difficult.', 'can’t', ['can', 'am'], 'Read the reason after “because”.', on(pic('hard_q'), T)),
      fill('easy', 'We ___ remember well when we get enough sleep.', 'can', ['can’t', 'are'], 'Is sleep good or bad for your memory?', on(pic('sleep'), T)),
      fill('medium', 'We ___ focus better when we have a goal.', 'can', ['can’t', 'aren’t'], 'A goal helps us.', pic('focus')),
      fill('medium', 'We ___ understand well when we are distracted.', 'can’t', ['can', 'are'], 'Look at the boy: is he thinking about his book?', pic('distracted')),
      mc('medium', 'Which sentence is correct?', 'She can swim very well.', ['She can swims very well.', 'She can swimming very well.', 'She can to swim very well.'], 'After “can” we use the verb without any addition.', pic('swim'))
    ] },
  { id: 'H4', lesson: 2, concept: 'Present continuous: the form am / is / are + -ing (p 31 Tip 2)',
    explain: 'To form the present continuous we use the verb to be (am, is, are) and the -ing form of the main verb: I am reading. He is practicing. We’re trying.',
    variants: [
      fill('easy', 'I ___ reading short stories at the moment.', 'am', ['is', 'are'], 'Which form of “be” goes with “I”?', T),
      fill('easy', 'He ___ practicing hard to get ready for the competition.', 'is', ['am', 'are'], 'Which form of “be” goes with “he”?', on(pic('runner'), T)),
      fill('easy', 'We ___ trying to solve the problem together.', 'are', ['is', 'am'], 'Which form of “be” goes with “we”?', on(pic('puzzle_team'), T)),
      mc('medium', 'How do we form the present continuous?', 'am / is / are + verb + -ing', ['can + verb', 'was / were + verb', 'verb + -s'], 'It has two parts: a form of “be” and a main verb.'),
      mc('medium', 'When do we use the present continuous?', 'to talk about actions that are happening now', ['to talk about what we are able to do', 'to talk about actions that finished yesterday', 'to talk about things that never happen'], 'Look for the time words “right now” and “at the moment”.'),
      mc('medium', 'What is the -ing form of “practice”?', 'practicing', ['practiceing', 'practiing', 'practicking'], 'The final “e” goes away before “-ing”.', T12)
    ] },
  { id: 'H5', lesson: 2, concept: 'Complete with the present continuous (p 31 ex 6)',
    explain: 'I am revising my vocabulary notes right now. Layla is using an app to learn words at the moment.',
    variants: [
      fill('easy', 'I ___ my vocabulary notes right now.', 'am revising', ['revise', 'is revising'], '“right now” = present continuous. The subject is “I”.', pic('revise_cards')),
      fill('easy', 'Layla ___ an app to learn words at the moment.', 'is using', ['uses', 'are using'], 'The subject is one girl, and the action is happening now.', pic('layla_app')),
      mc('medium', 'Which time words go with the present continuous?', 'at the moment', ['every day', 'yesterday', 'twice a week'], 'Which words mean “now”?', T),
      mc('medium', 'Which sentence tells us about an action happening now?', 'Layla is using an app.', ['Layla uses an app every day.', 'Layla can use an app.', 'Layla used an app last week.'], 'Look for two parts: “be” and “-ing”.'),
      build('medium', ['I', 'am revising', 'my notes', 'right now.'], ['revise'], 'Person, be + -ing, thing, time.', pic('revise_cards'))
    ] },
  { id: 'H6', lesson: 2, concept: 'Rewrite in the present continuous (p 31 ex 7)',
    explain: 'We are doing experiments in the lab. I am getting better step by step. The students are revising for the exams. He is researching information on the internet.',
    variants: [
      mc('easy', 'We do experiments in the lab. (now)', 'We are doing experiments in the lab.', ['We is doing experiments in the lab.', 'We doing experiments in the lab.', 'We are do experiments in the lab.'], 'You need “be” and “-ing”. “We” goes with …', pic('lab_group')),
      mc('medium', 'I get better step by step. (now)', 'I am getting better step by step.', ['I am geting better step by step.', 'I getting better step by step.', 'I am get better step by step.'], 'Double the last letter of “get” before “-ing”.', pic('piano')),
      mc('medium', 'The students revise for the exams. (now)', 'The students are revising for the exams.', ['The students is revising for the exams.', 'The students are revise for the exams.', 'The students revising for the exams.'], '“The students” = they.', pic('students_library')),
      mc('medium', 'He researches information on the internet. (now)', 'He is researching information on the internet.', ['He is researches information on the internet.', 'He are researching information on the internet.', 'He researching information on the internet.'], 'Take away “-es” first, then add “-ing”.', pic('ahmed_email')),
      build('medium', ['The students', 'are revising', 'for', 'the exams.'], ['is revising'], 'The subject is plural.', pic('students_library'))
    ] },
  { id: 'H7', lesson: 2, concept: 'Find the mistake (p 31 ex 8)',
    explain: 'I’m learning new vocabulary for the English class at the moment. She can swim very well. They are playing football in the playground right now. My favorite subject is English; I can speak it very well.',
    variants: [
      mc('easy', 'I’m learn new vocabulary at the moment.\nWhich word is wrong?', 'learn', ['new', 'vocabulary', 'moment'], 'After “I’m” the main verb needs an ending.'),
      mc('medium', 'They were playing football in the playground right now.\nWhich word is wrong?', 'were', ['playing', 'football', 'playground'], '“right now” is the present, not the past.', pic('playground')),
      fill('medium', 'They ___ playing football in the playground right now.', 'are', ['were', 'is'], 'The action is in the present, and the subject is plural.', on(pic('playground'), T)),
      mc('medium', 'My favorite subject is English; I can’t speak it very well.\nWhich word is wrong?', 'can’t', ['favorite', 'subject', 'speak'], 'The student loves English and is good at it.'),
      mc('medium', 'Choose the correct sentence.', 'I’m learning new vocabulary for the English class.', ['I’m learn new vocabulary for the English class.', 'I learning new vocabulary for the English class.', 'I’m learns new vocabulary for the English class.'], 'be + verb + -ing.')
    ] },
  { id: 'H8', lesson: 2, boss: true, concept: 'can, can’t and the present continuous (Boss)',
    explain: 'After can and can’t use the infinitive. For actions happening now use am / is / are + -ing.',
    variants: [
      boss(mc('hard', 'Be quiet, please! The students ___ for the exams, and they can’t ___ with this noise.', 'are revising – focus', ['revise – focusing', 'are revising – focusing', 'is revising – focus'], 'First gap: an action now. Second gap: the verb after “can’t”.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['He can solve the problem.', 'We’re trying to solve the problem.', 'I am solving the problem now.', 'She can solves the problem.'], [0, 1, 2], 'Check the verb after “can” in every sentence.')),
      boss(table('Which word completes each sentence?', ['am', 'is', 'are'], ['We ___ studying now.', 'I ___ studying now.', 'Layla ___ studying now.', 'The students ___ studying now.'], [2, 0, 1, 2], 'Change the names to “he”, “she” or “they” first.', 'Sentence')),
      boss(build('hard', ['We', 'can’t', 'understand', 'well', 'when we are distracted.'], ['understanding'], 'The verb after “can’t” has no ending.')),
      boss(mc('hard', 'Sara can type fast, and now she ___ an email.', 'is typing', ['can types', 'types', 'typing'], 'The word “now” tells you the tense.'))
    ] }
);

/* ---------- Lesson 3 · Benefits of Learning Together (pp 32-33) ---------- */
IDEAS.push(
  { id: 'I1', lesson: 3, concept: 'Learning in groups: what students do (p 32)',
    explain: 'Learning in groups has more benefits than learning alone. When students work in large or small groups, they share opinions, discuss problems, and find solutions to them.',
    variants: [
      tf('easy', 'Learning in groups has more benefits than learning alone.', true, 'Think of the title: “Benefits of Learning Together”.', T),
      fill('easy', 'When students work in groups, they ___ opinions.', 'share', ['hide', 'lose'], 'Each student gives an opinion to the others.', on(pic('group_talk'), T)),
      mc('medium', 'What do students find when they discuss problems together?', 'solutions', ['mistakes', 'advertisements', 'smartphones'], 'It is the opposite of “problems”.', pic('puzzle_team')),
      mc('medium', 'The text is about ___.', 'the many benefits of learning with others', ['why studying alone is better than groups', 'how technology makes school easier', 'using apps for every lesson'], 'The writer tells you good things. Are they about one student or about a team?'),
      fill('medium', 'Learning in groups has more ___ than learning alone.', 'benefits', ['problems', 'exams'], 'They are good things that help you.')
    ] },
  { id: 'I2', lesson: 3, concept: 'Teamwork and skills: confident, communicate, creative, leadership, cooperation (p 32)',
    explain: 'Teamwork helps students develop their skills and be confident. It helps them know how to communicate with others and understand them. It teaches students cooperation and leadership, and it helps them to be creative thinkers.',
    variants: [
      mc('easy', 'What life skills can students learn from working in teams?', 'cooperation and leadership', ['cooking and cleaning', 'drawing and painting', 'swimming and running'], 'One is working together, and the other is guiding the team.', T),
      fill('easy', 'Teamwork helps students to be ___. They are not afraid to speak.', 'confident', ['shy', 'nervous'], 'They believe in themselves.', on(pic('present'), T)),
      mc('medium', 'This girl guides her team and helps everyone. What skill does she have?', 'leadership', ['dictation', 'distraction', 'pronunciation'], 'She is the head of the team.', pic('leader')),
      mc('medium', 'What does “communicate with others” mean?', 'share ideas and information with them', ['work far away from them', 'take tests before them', 'be better than them'], 'You do it when you speak or write to people.'),
      fill('medium', 'Teamwork helps students to be ___ thinkers. They have new ideas.', 'creative', ['quiet', 'simple'], 'They make new and unusual things.', pic('creative')),
      match(['cooperation', 'leadership', 'confident', 'develop'], ['working together', 'guiding a team', 'believing in yourself', 'to make a skill grow'], 'Start with the word you know best.')
    ] },
  { id: 'I3', lesson: 3, concept: 'Friends and expressing yourself (p 32)',
    explain: 'When a student shares their opinion about a topic, they learn how to express themselves freely using their own words. Learning with others also helps students to make new friends because they spend much time with each other doing projects, solving problems, and doing experiments.',
    variants: [
      mc('easy', 'According to the text, how does group learning help students?', 'It helps them make new friends.', ['They watch videos together.', 'They use smartphones.', 'They take tests together.'], 'They spend much time with each other.', on(pic('group_talk'), T)),
      mc('medium', 'Why do students make new friends when they learn with others?', 'because they spend much time with each other', ['because they study alone', 'because they stay at home', 'because they take the same exam'], 'Think of the hours they work on projects.', pic('friends_walk')),
      fill('medium', 'Students learn how to express themselves freely using their own ___.', 'words', ['phones', 'books'], 'We say them when we speak.'),
      mc('medium', 'Which of these do groups do together in the text?', 'They do projects and solve problems.', ['They cook meals and clean rooms.', 'They play football and swim.', 'They buy devices and sell them.'], 'Think of the work of a team at school.', pic('group_project')),
      build('medium', ['Learning with others', 'helps students', 'to make', 'new friends.'], ['makes'], 'After “to” use the verb without any ending.')
    ] },
  { id: 'I4', lesson: 3, concept: 'Technology and group learning (pp 32-33)',
    explain: 'Modern technology makes group learning very enjoyable. Students can use apps and websites on the internet to find information about their work. Using digital devices creates powerful learning experiences. Apps are computer programs.',
    variants: [
      mc('easy', 'What can students use to find information about their work?', 'apps and websites', ['paints and brushes', 'chairs and desks', 'food and drinks'], 'You open both of them on a phone or a computer.', on(pic('tablets_group'), T)),
      mc('medium', 'The word “apps” most likely means ___.', 'computer programs', ['tools and devices', 'food and drinks', 'advertisements'], 'You download them. You can’t hold them in your hand.', pic('tablet_apps')),
      fill('medium', 'Modern technology makes group learning very ___.', 'enjoyable', ['boring', 'dangerous'], 'Students like it and have fun.'),
      fill('medium', 'Using digital ___ creates powerful learning experiences.', 'devices', ['friends', 'opinions'], 'Phones, tablets and laptops are examples.'),
      mc('medium', 'How can students use technology to work together?', 'They can find information on the internet for their project.', ['They can hide the information from their team.', 'They can play alone during the project.', 'They can stop talking to each other.'], 'It must help the whole team.')
    ] },
  { id: 'I5', lesson: 3, concept: 'The spidergram (p 33 Tip)',
    explain: 'A spidergram is a diagram that helps us organize ideas. It looks like a spider with legs. The main idea is in the middle. The “legs” show supporting details, ideas or examples.',
    variants: [
      tap('easy', 'Tap the place of the main idea in the spidergram.', 'spider6', 'spMid', 'It is the body of the spider.'),
      mc('easy', 'What is a spidergram?', 'a diagram that helps us organize ideas', ['a game about insects', 'a website for students', 'a kind of digital device'], 'It is something you draw.', T),
      mc('medium', 'What goes in the place marked “?”', 'the main idea', ['an example', 'a supporting detail', 'the name of the writer'], 'All the legs come out of it.', spider('spMid')),
      mc('medium', 'What goes in the place marked “?”', 'a supporting detail', ['the main idea', 'the title of the book', 'the date'], 'It is one of the legs, not the body.', spider('spDev')),
      mc('medium', 'The main idea is “Digital Learning Tools”. Which word can be on a leg?', 'Devices', ['Breakfast', 'Football', 'Weather'], 'It must be about learning with technology.'),
      fill('medium', 'The “legs” of a spidergram show supporting details, ideas or ___.', 'examples', ['titles', 'exams'], 'They come after the words “such as”.')
    ] },
  { id: 'I6', lesson: 3, boss: true, concept: 'Learning together (Boss)',
    explain: 'Teamwork gives students skills, confidence, new ideas and new friends, and technology makes it enjoyable.',
    variants: [
      boss(multi('What are the benefits of learning in groups? Choose all the correct answers.', ['Students make new friends.', 'Students develop their skills.', 'Students learn cooperation.', 'Students don’t need to do any work.'], [0, 1, 2], 'A team shares the work. It doesn’t cancel it.')),
      boss(mc('hard', 'You draw a spidergram about “My Favorite Learning App”. Which word should NOT be on a leg?', 'winter clothes', ['new words', 'games to practice', 'short videos'], 'Every leg must be about the main idea.', spider('spApp'))),
      boss(mc('hard', 'Why can working in a team make a shy student more confident?', 'The student shares opinions and learns to speak freely.', ['The student listens and never speaks.', 'The student does every project alone.', 'The student uses a phone and forgets the team.'], 'Think of what the student practices with the team.')),
      boss(table('Is it from working alone or from working in a team?', ['alone', 'in a team'], ['cooperation', 'You find every solution by yourself.', 'You hear many opinions.', 'You have nobody to discuss with.'], [1, 0, 1, 0], 'Count the people: one or many?', 'Sentence')),
      boss(build('hard', ['Teamwork', 'helps students', 'develop', 'their skills', 'and be confident.'], ['developing'], 'After “helps students” use the verb without any ending.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Magic Classroom, Chapter Two (pp 34-35) ---------- */
IDEAS.push(
  { id: 'J1', lesson: 4, concept: 'Story words: invisible, respect, courage, ambition (p 35 ex 3)',
    explain: 'invisible: cannot be seen. respect: showing care and kindness to others. courage: being confident, not afraid. ambition: a strong desire to achieve.',
    variants: [
      term('easy', 'Something that cannot be seen.', 'invisible', ['golden', 'difficult', 'brave'], '“in-” means “not”. Think of the word “visual”.', T),
      term('easy', 'Being confident, not afraid.', 'courage', ['ambition', 'respect', 'unity'], 'Brave people have it.', T),
      term('medium', 'A strong desire to achieve.', 'ambition', ['respect', 'courage', 'kindness'], 'You have it when you want to reach a big goal.'),
      term('medium', 'Showing care and kindness to others.', 'respect', ['ambition', 'courage', 'determination'], 'We show it to our parents, teachers and friends.'),
      match(['invisible', 'respect', 'courage', 'ambition'], ['cannot be seen', 'showing care and kindness to others', 'being confident, not afraid', 'a strong desire to achieve'], 'Start with the word you know best.')
    ] },
  { id: 'J2', lesson: 4, concept: 'More story words: unity, determination, hesitate, beneath (pp 34-35)',
    explain: 'unity: being together as one team. determination: never giving up. hesitate: to stop for a moment because you are not sure. beneath: under.',
    variants: [
      mc('easy', 'The bridge appeared beneath their feet. “Beneath” means ___.', 'under', ['above', 'behind', 'far from'], 'Where is the bridge when you walk on it?', T),
      mc('medium', 'The message says: “… opens every door. Never give up.” Which word is missing?', 'Determination', ['Hesitation', 'Distraction', 'Kindness'], 'It is the quality of people who don’t stop trying.'),
      mc('medium', 'When Omar hesitated, he ___.', 'stopped because he was not sure', ['ran very fast', 'sang a song', 'opened the door'], 'His friends had to cheer him on.', pic('hesitate')),
      mc('medium', '“Unity” means ___.', 'being together as one team', ['being alone', 'being the first', 'being angry'], '“uni-” means “one”.')
    ] },
  { id: 'J3', lesson: 4, concept: 'The invisible bridge and its sign (p 34)',
    explain: 'The next time the students entered, the Magic Classroom was more difficult. In front of the children was an invisible bridge. A glowing sign read: “Only those with respect, ambition, and courage can cross.”',
    variants: [
      mc('easy', 'What was in front of the children?', 'an invisible bridge', ['a locked box', 'a high wall', 'a wild animal'], 'They had to cross it, but they couldn’t see it.', on(pic('gap'), T)),
      tf('easy', 'This time, the Magic Classroom was easier than before.', false, 'Remember: a bridge that nobody can see!', T),
      tf('medium', 'The sign for the bridge listed “kindness” as a required quality.', false, 'The three words of the sign are in the list of vocabulary: r…, a…, c….'),
      mc('medium', 'Which three qualities did the sign ask for?', 'respect, ambition and courage', ['respect, kindness and money', 'speed, ambition and beauty', 'courage, silence and strength'], 'Sara, Zain and Omar each explained one of them.'),
      fill('medium', 'The sign read: “Only those with respect, ambition, and courage can ___.”', 'cross', ['sing', 'sleep'], 'You do it to go from one side to the other.')
    ] },
  { id: 'J4', lesson: 4, concept: 'What Sara, Zain and Omar said (p 34)',
    explain: 'Sara: “Respect means we listen and care for each other.” Zain: “Ambition means we believe in our success.” Omar: “Courage means we try even when we are scared.”',
    variants: [
      mc('easy', 'What did Sara think about respect?', 'It means we listen and care for each other.', ['It means we believe in our success.', 'It means we try when we are scared.', 'It means we win every game.'], 'Think of how good friends behave.', T),
      mc('medium', 'Zain said, “___ means we believe in our success.”', 'Ambition', ['Respect', 'Courage', 'Unity'], 'It is about the goals you want to reach.'),
      mc('medium', 'Who said, “Courage means we try even when we are scared”?', 'Omar', ['Sara', 'Zain', 'Mr. Adam'], 'He took a deep breath first.'),
      match(['respect', 'ambition', 'courage'], ['We listen and care for each other.', 'We believe in our success.', 'We try even when we are scared.'], 'Sara explained the first one, then Zain, then Omar.')
    ] },
  { id: 'J5', lesson: 4, concept: 'Crossing the bridge (p 34)',
    explain: 'They stepped onto the invisible bridge, holding hands and encouraging one another. Every kind word they spoke and every brave step they took made the bridge appear slowly beneath their feet. When Omar hesitated, his friends cheered him on, reminding him he wasn’t alone.',
    variants: [
      mc('easy', 'Who hesitated on the bridge?', 'Omar', ['Sara', 'Zain', 'Mr. Adam'], 'He is the shy boy from Chapter One.', T),
      tf('easy', 'The children crossed the bridge holding hands.', true, 'Look at the picture.', on(pic('bridge'), T)),
      tf('medium', 'The bridge appeared instantly as they stepped on it.', false, 'Did it need one step or many brave steps?'),
      mc('medium', 'How did the kind words help the children?', 'They made the bridge appear.', ['They made the bridge disappear.', 'They opened the locked box.', 'They made the children tired.'], 'Something happened beneath their feet.'),
      mc('medium', 'What did Omar’s friends do when he hesitated?', 'They cheered him on.', ['They laughed at him.', 'They left him alone.', 'They went back home.'], 'They wanted him to know that he wasn’t alone.')
    ] },
  { id: 'J6', lesson: 4, concept: 'The golden door (p 35)',
    explain: 'At the end of the bridge, a golden door appeared with a message: “Determination opens every door. Never give up.” The team tried many ideas but nothing worked. Finally Omar whispered, “Let’s sing together. Maybe unity is the key.” They sang, and slowly the golden door opened. They clapped and laughed, proud of their teamwork.',
    variants: [
      mc('easy', 'What did they find at the end of the bridge?', 'a golden door', ['a wooden box', 'a glowing book', 'a small boat'], 'It had a message about never giving up.', T),
      mc('easy', 'Who had the idea to sing together?', 'Omar', ['Sara', 'Zain', 'the teacher'], 'He whispered it. He is not shy any more.', T),
      mc('medium', 'What did the children do to open the golden door?', 'They sang together.', ['They used a big key.', 'They pushed it hard.', 'They went to sleep.'], 'They used their voices.', pic('door_closed')),
      tf('medium', 'Unity can’t help them open the golden door.', false, 'Remember Omar’s words about the key.'),
      mc('medium', 'How did the children feel at the end?', 'proud of their teamwork', ['angry with each other', 'sad and tired', 'afraid of the door'], 'They clapped and laughed.'),
      order('Put the events of Chapter Two in order.', ['They saw an invisible bridge.', 'They crossed it holding hands.', 'They found a golden door.', 'They sang and the door opened.'], 'The bridge comes before the door.')
    ] },
  { id: 'J7', lesson: 4, boss: true, concept: 'The Power of Unity (Boss)',
    explain: 'To succeed in life, you should have ambition and courage. Never give up; determination opens every door.',
    variants: [
      boss(mc('hard', 'Hours passed and nothing worked, but they refused to quit. Which quality did they show?', 'determination', ['hesitation', 'fear', 'distraction'], 'Which quality was in the message on the door?')),
      boss(multi('What do you need to succeed in life, as the story says? Choose all the correct answers.', ['ambition', 'courage', 'determination', 'fear'], [0, 1, 2], 'One of them stops you from trying.')),
      boss(table('Who said it?', ['Sara', 'Zain', 'Omar'], ['Respect means we care for each other.', 'Maybe unity is the key.', 'Ambition means we believe in our success.', 'Courage means we try when we are scared.'], [0, 2, 1, 2], 'One of the three children said two of these sentences.', 'Sentence')),
      boss(mc('hard', 'Your friend wants to stop learning English because it is hard. Which sentence from the story can help?', 'Never give up.', ['Hours passed.', 'Nothing worked.', 'The classroom was more difficult.'], 'Choose a sentence that gives advice.')),
      boss(build('hard', ['Every kind word', 'made', 'the bridge', 'appear', 'slowly.'], ['appears'], 'After “made the bridge” use the verb without any ending.'))
    ] }
);

/* ---------- Lesson 5 · My Learning Plan (pp 36-37) ---------- */
IDEAS.push(
  { id: 'K1', lesson: 5, concept: 'My Learning Plan: in class and at home (p 36)',
    explain: 'In English class, I try to sit at the front to see the board clearly. To practice writing, I write 3-5 sentences each day about what I did. I can record my voice to listen and know the correct pronunciation of words.',
    variants: [
      fill('easy', 'In English class, I try to ___ at the front to see the board clearly.', 'sit', ['sleep', 'eat'], 'You do it on a chair.', on(pic('front_seat'), T)),
      fill('easy', 'To practice writing, I ___ 3 to 5 sentences each day.', 'write', ['cook', 'sing'], 'You do it with a pen.', on(pic('write_home'), T)),
      fill('medium', 'I can record my voice to ___ and know the correct pronunciation of words.', 'listen', ['draw', 'paint'], 'You use your ears after you record.'),
      mc('medium', 'Why does the student sit at the front?', 'to see the board clearly', ['to talk to friends', 'to leave the class early', 'to sleep a little'], 'The teacher writes something, and the student wants to read it.'),
      mc('medium', 'What does the student write about every day?', 'what he or she did', ['the weather in winter', 'the names of the teachers', 'the rules of football'], 'It is like a diary.')
    ] },
  { id: 'K2', lesson: 5, concept: 'My Learning Plan: videos, vocabulary and friends (p 36)',
    explain: 'Sometimes, I can watch videos to help me, as I can learn better when I listen and see at the same time. Now, I am practicing vocabulary anywhere. I always talk to my friends in English. We like to draw diagrams to remind us.',
    variants: [
      fill('easy', 'Sometimes, I can ___ videos to help me.', 'watch', ['read', 'write'], 'You use your eyes and your ears.', on(pic('watch_laptop'), T)),
      fill('easy', 'I always ___ to my friends in English.', 'talk', ['watch', 'draw'], 'You use your voice.', on(pic('talk_girls'), T)),
      mc('medium', 'Now, I am ___ vocabulary anywhere.', 'practicing', ['practice', 'practiced', 'practices'], 'After “am” the verb needs “-ing”.'),
      mc('medium', 'Why do videos help this student?', 'The student listens and sees at the same time.', ['The student doesn’t need English.', 'The student can sleep during the video.', 'The student hears nothing.'], 'A video has pictures and sound.'),
      mc('medium', 'What do the friends like to draw to remind them?', 'diagrams', ['houses', 'animals', 'flowers'], 'Spidergrams and mind maps are examples.', pic('draw_group'))
    ] },
  { id: 'K3', lesson: 5, concept: 'Target language and vocabulary for writing (p 36)',
    explain: 'I can make videos. I am practicing vocabulary right now. Useful words: improve, ideas, practice, try, visual, mistakes, mind maps, organize. Start with a topic sentence, use describing details, and stick to one place or one event.',
    variants: [
      fill('easy', 'I use mind maps to ___ my ideas.', 'organize', ['forget', 'break'], 'You put the ideas in order.', T),
      fill('medium', 'I am not afraid to make ___. I learn from them.', 'mistakes', ['noise', 'tea'], 'They are wrong answers.'),
      mc('medium', 'You are writing a paragraph. What should you start with?', 'a topic sentence', ['a question mark', 'the last idea', 'a long list of names'], 'It tells the reader what the paragraph is about.'),
      mc('medium', 'Which sentence is about an ability?', 'I can make videos.', ['I am making a video now.', 'I made a video yesterday.', 'I like this video.'], 'Look for the word that means “able to”.'),
      mc('medium', 'Which is a good topic sentence for “My learning habits”?', 'I have some good habits that help me learn.', ['My brother is eight years old.', 'The weather is cold today.', 'Football is played with a ball.'], 'It must be about the title.')
    ] },
  { id: 'K4', lesson: 5, concept: 'Period and question mark (p 37)',
    explain: 'We use a period (.) at the end of a statement (a normal sentence): He plays football. We use a question mark (?) at the end of a question: What are you doing?',
    variants: [
      mc('easy', 'We use a question mark at the end of ___.', 'a question', ['a statement', 'a name', 'every word'], 'The sentence asks for an answer.', T12),
      mc('easy', 'We are friends___\nWhich mark is missing?', 'a period (.)', ['a question mark (?)', 'a comma (,)'], 'Does this sentence ask for an answer?', T),
      mc('easy', 'What are you doing___\nWhich mark is missing?', 'a question mark (?)', ['a period (.)', 'a comma (,)'], 'Look at the first word of the sentence.', T),
      mc('medium', 'Have you ever been to Luxor___\nWhich mark is missing?', 'a question mark (?)', ['a period (.)', 'a comma (,)'], 'The helper “have” comes before “you”.'),
      mc('medium', 'He plays football___\nWhich mark is missing?', 'a period (.)', ['a question mark (?)', 'a comma (,)'], 'It gives information. It doesn’t ask.'),
      build('medium', ['What', 'are', 'you', 'doing?'], ['doing.'], 'It is a question, so look for the right mark at the end.')
    ] },
  { id: 'K5', lesson: 5, concept: 'Rewrite with correct punctuation (p 37 Practice)',
    explain: 'How are you feeling today? Can you help me with this problem? My brother Adel is 8 years old. I live in Tahrir Street. Nada’s father is a doctor.',
    variants: [
      mc('easy', 'Which one is written correctly?\n“how are you feeling today”', 'How are you feeling today?', ['How are you feeling today.', 'how are you feeling today?', 'how are you feeling today.'], 'Check two things: the first letter and the mark at the end.'),
      mc('medium', 'Which one is written correctly?\n“can you help me with this problem”', 'Can you help me with this problem?', ['Can you help me with this problem.', 'can you help me with this problem?', 'can you Help me with this problem.'], 'Somebody is asking for help.', pic('helper')),
      mc('medium', 'Which one is written correctly?\n“my brother adel is 8 years old”', 'My brother Adel is 8 years old.', ['My brother adel is 8 years old.', 'my brother Adel is 8 years old.', 'My brother Adel is 8 years old?'], 'There is a person’s name in the middle.', pic('little_boy')),
      mc('medium', 'Which one is written correctly?\n“i live in tahrir street”', 'I live in Tahrir Street.', ['I live in tahrir street.', 'i live in Tahrir Street.', 'I live in Tahrir Street?'], 'The name of a place needs capital letters.', pic('street_friends')),
      mc('medium', 'Which one is written correctly?\n“nada’s father is a doctor”', 'Nada’s father is a doctor.', ['nada’s father is a doctor.', 'Nada’s Father is a Doctor.', 'Nada’s father is a doctor?'], 'Only the name of the girl is special here.', pic('doctor'))
    ] },
  { id: 'K6', lesson: 5, boss: true, concept: 'Plan, write and check (Boss)',
    explain: 'A good paragraph starts with a topic sentence, uses correct verbs, capital letters and punctuation marks.',
    variants: [
      boss(mc('hard', 'How many mistakes are there in this sentence?\nmy friend omar is practicing now?', 'three', ['one', 'two', 'none'], 'Check the first word, the name and the last mark.')),
      boss(multi('Which sentences have correct punctuation? Choose all the correct answers.', ['Can you swim?', 'I can make videos.', 'Where do you live?', 'She is reading now?'], [0, 1, 2], 'Look at the order of the words: does it ask or tell?')),
      boss(table('Which mark ends each sentence?', ['.', '?'], ['Do you study alone', 'I am studying now', 'Why are you late', 'We draw diagrams'], [1, 0, 1, 0], 'Does it need an answer?', 'Sentence')),
      boss(mc('hard', 'Which sentence is completely correct?', 'Now, Mona is watching a video in English.', ['Now, mona is watching a video in English.', 'Now, Mona is watch a video in English.', 'Now, Mona is watching a video in English?'], 'Check the name, the verb and the mark.')),
      boss(build('hard', ['I', 'can learn', 'better', 'when I listen and see', 'at the same time.'], ['can learning'], 'Start with the person and the ability.'))
    ] }
);

/* ---------- Lesson 6 · Team-Project Roundtable (p 38) + Assessment Corner (p 39) ---------- */
IDEAS.push(
  { id: 'L1', lesson: 6, concept: 'My Learning Journal (p 38)',
    explain: 'Create a journal to reflect on your learning and plan how to become a better learner: describe how you learn best, write about something you are proud of, set at least one goal, list the steps to reach it, and make the journal creative with drawings, colors, or pictures.',
    variants: [
      mc('easy', 'Why do students create a learning journal?', 'to think about their learning and plan to be better', ['to write the names of their friends', 'to copy the school book', 'to play a game'], 'A journal is about you as a learner.', on(pic('journal'), T)),
      mc('easy', 'How can you make your journal creative?', 'with drawings, colors, or pictures', ['with empty pages', 'with no colors at all', 'with your friend’s answers'], 'Look at the notebook.', pic('journal')),
      fill('medium', 'Set at least one ___ to become a better learner.', 'goal', ['page', 'chair'], 'It is something that you want to reach.'),
      mc('medium', 'After you set a goal, what do you list?', 'the steps to reach it', ['the names of your teachers', 'the days of the week', 'the colors you like'], 'You climb them one by one.'),
      mc('medium', 'Who do you share your journal with first?', 'your group', ['the whole school', 'your neighbors', 'nobody'], 'A few students, and then the whole class.', pic('share_journal'))
    ] },
  { id: 'L2', lesson: 6, concept: 'Speaking Tip: sentence starters (p 38)',
    explain: 'I learned that… because… / One problem I had… but I solved it by… / I think it’s good to… / I learn best when I… so I like to… / I think it’s important to… / My advice for a new learner is to…',
    variants: [
      mc('easy', 'You want to give advice. Which sentence starter do you use?', 'My advice for a new learner is to…', ['One problem I had…', 'I learned that…', 'I learn best when I…'], 'You are speaking to a person who is starting.'),
      mc('medium', 'One problem I had was the noise, ___ I solved it by using a quiet room.', 'but', ['because', 'or', 'if'], 'The second part is the opposite of the problem.'),
      mc('medium', 'I learn best when I listen, ___ I like to record the lesson.', 'so', ['but', 'because', 'or'], 'The second part is the result.'),
      mc('medium', 'I learned that breaks are useful ___ they help me focus.', 'because', ['but', 'so', 'or'], 'The second part is the reason.'),
      mc('medium', 'Complete: “I think it’s important to ___ our lessons.”', 'review', ['reviewing', 'reviews', 'reviewed'], 'After “to” use the verb without any ending.', on(T))
    ] },
  { id: 'L3', lesson: 6, concept: 'Assessment: vocabulary (p 39 ex 1)',
    explain: 'Visual learners learn best when they watch videos. Teachers have strong leadership skills. Communication is exchanging information. To think creatively means to think in a new and unusual way. You should organize your time to succeed.',
    variants: [
      mc('easy', '___ learners learn best when they watch videos.', 'Visual', ['Auditory', 'Mental', 'Kinesthetic'], 'You watch with your eyes.', T),
      mc('easy', 'You should ___ your time to succeed.', 'organize', ['waste', 'develop', 'dry'], 'Put your day in order.', T),
      mc('medium', 'To think ___ means to think in a new and unusual way.', 'creatively', ['simply', 'quietly', 'loudly'], 'Artists and inventors think like this.'),
      mc('medium', '___ is exchanging information through speaking, writing, or using other signals.', 'Communication', ['Dictation', 'Distraction', 'Leadership'], 'People do it when they talk or send messages.'),
      mc('medium', 'Teachers have strong ___ skills to organize work in classrooms.', 'leadership', ['art', 'digital', 'science'], 'They guide the whole class.')
    ] },
  { id: 'L4', lesson: 6, concept: 'Assessment: present continuous (p 39 ex 2)',
    explain: 'Listen! The girls are singing. She is studying for her math test right now. We are practicing pronunciation in the class at the moment. They are doing their homework this evening.',
    variants: [
      fill('easy', 'Listen! The girls ___.', 'are singing', ['is singing', 'sing'], '“The girls” = they.', on(pic('girls_sing'), T)),
      fill('easy', 'She ___ for her math test right now.', 'is studying', ['are studying', 'studies'], '“right now” tells you the tense.', on(pic('math_girl'), T)),
      fill('medium', 'We ___ pronunciation in the class at the moment.', 'are practicing', ['practice', 'is practicing'], '“at the moment” = now.'),
      fill('medium', 'They ___ their homework this evening.', 'are doing', ['does', 'is doing'], 'Which form of “be” goes with “they”?', pic('evening_hw')),
      mc('medium', 'What is the -ing form of “study”?', 'studying', ['studing', 'studiing', 'studyeing'], 'Keep all the letters of the verb.', T12)
    ] },
  { id: 'L5', lesson: 6, concept: 'Working at the roundtable: words of the unit (pp 28-38)',
    explain: 'A good team shares ideas, listens, and helps every learner in a different way.',
    variants: [
      mc('easy', 'Our group is looking back at the unit. Who helps the team?', 'the student who shares ideas and listens', ['the student who wastes time', 'the student who laughs at others', 'the student who never speaks'], 'Think of cooperation.', on(pic('roundtable'), T)),
      mc('medium', 'Your friend is an auditory learner. What can you do to help?', 'explain the lesson to him out loud', ['give him colorful pens', 'draw him a chart', 'build him a model'], 'He learns best with his ears.'),
      mc('medium', 'Your friend is a visual learner. What can you do to help?', 'make her a mind map with colors', ['sing her the lesson', 'tell her to close her eyes', 'play music for her'], 'She learns best with her eyes.'),
      fill('medium', 'We cooperate and share the work. We are a good ___.', 'team', ['app', 'chart'], 'It is a group with one goal.', pic('group_project'))
    ] },
  { id: 'L6', lesson: 6, boss: true, concept: 'Unit check: Learning to Learn (Boss)',
    explain: 'Use the learning styles, can and can’t, the present continuous and good punctuation.',
    variants: [
      boss(mc('hard', 'Tarek ___ a model right now. He is a ___ learner.', 'is building – kinesthetic', ['builds – visual', 'is building – auditory', 'are building – kinesthetic'], 'First the tense, then the learning style.')),
      boss(multi('Which are good learning habits? Choose all the correct answers.', ['Review your lessons regularly.', 'Organize your study time.', 'Set a goal.', 'Give up when a lesson is hard.'], [0, 1, 2], 'Remember the message on the golden door.')),
      boss(table('Which word is it?', ['person’s quality', 'study tool'], ['courage', 'mind map', 'ambition', 'chart'], [0, 1, 0, 1], 'Can you draw it on paper?', 'Word')),
      boss(mc('hard', 'Which sentence is correct?', 'We can’t focus when we are distracted.', ['We can’t focusing when we are distracted.', 'We can’t to focus when we are distracted.', 'We can’t focuses when we are distracted.'], 'Check the verb after “can’t”.')),
      boss(build('hard', ['My advice', 'for a new learner', 'is', 'to set', 'a goal.'], ['setting'], 'Start with what you want to give.'))
    ] }
);

window.IDEAS = IDEAS;
})();
