/* English · Prep 2 · Term 1 · Unit 2 "My Digital Footprint" · ministry book "English Preparatory 2" (Student's Book), first term 2026/2027 (book pages 28-40)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Protecting Your Privacy in the Digital Age (pp 28-29) · 2 Staying Safe Online + present simple passive and modal passive (pp 30-31)
            3 Managing Your Online Data (pp 32-33) · 4 Story Time: The Little Inventor, Chapter Two "Never Stop Trying" (pp 34-35)
            5 Let's Talk (pp 36-37) · 6 Digital Detectives (p 38) + Assessment Corner (p 39); p 40 (My Self-Reflection) is a checklist, not asked.
   Idea letters (one per lesson): G, H, I, J, K, L (Unit 1 used A-F and S).  Boss ideas: G6, H7, I5, J5, K6, L8.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a fifth timed (12-15 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep2u2 on branch images), english/assets/p2f_*.webp; tap picture sec6; fig 'photo'.
   Review notes:
   - Listening is not asked: the podcast of lesson 2 (QR code, p 30 ex 2-4) has no printed text, so "what should you do if you feel uncomfortable?"
     (ex 2) and ex 4 item 3 are not asked. Ex 4 items 1, 2 and 4 are asked from the reading text of lesson 1 (be careful, keep passwords private,
     a password is a secret word); the ex 1 question "What should you do before posting?" is answered with the printed speech bubble (p 30).
   - Open tasks are not asked: p 28 ex 1 and ex 5, p 29 ex 5 (Think-Pair-Share), p 30 ex 1 and ex 5 (asked only from the lesson 1 text),
     p 32 ex 1, ex 2 and ex 3 pairs question 2 (asked as "who might look at your posts?", answered from the text), p 33 ex 7 (synonyms and antonyms
     from online dictionaries: the answers are not printed), p 34 ex 1, ex 2 and ex 5 (critical thinking, opinions), p 36 ex 1 and ex 2 (questions 2-3 are
     opinions), p 37 ex 3 (role-play, only its printed lines are asked), p 38 Writing and Your Task (writing 5-7 tips) and p 39 section D (write 3 tips).
   - p 33 ex 6 uses the names Rodayna and Ashraf. p 37 ex 4 has nine words for eight gaps: "trace" is not used (it is a distractor).
   - p 31 ex 7: the book's own answers are not printed; the passive sentences follow the Tip box (object + am/is/are + p.p. and object + modal + be + p.p.)
     and keep "by + agent" only where the active sentence has a clear doer (teachers, students).
   - p 35 ex 4 and p 33 ex 3 questions are answered from the printed texts. "What can happen if you post something unkind or unsafe?" is answered from the
     sentence "People ... might look at your posts and get an idea of who you are". */
(function () {
window.CHAPTER = { id: 'ep2u2', title: 'My Digital Footprint' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });
const P = (src, label) => ({ fig: 'photo', pic: ph(src, label) });
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 }, B = { mode: 'boss' };
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, id, hint, o) => Object.assign({ type: 'tap', diagram: 'sec6', mode: 'normal', level: 'easy', q, answer: id, hint }, o);
const match = (q, left, right, hint) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => Object.assign({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols: ['correct', 'wrong'], items, answer, hint });
const boss = o => Object.assign({}, o, B, { level: 'hard' });

const IDEAS = [];

/* ---------- Lesson 1 · Protecting Your Privacy in the Digital Age (pp 28-29) ---------- */
IDEAS.push(
  { id: 'G1', lesson: 1, concept: 'Words: digital footprint, privacy, secure, password (p 29 ex 4)',
    explain: 'digital footprint: the path or history of your activities online. privacy: the state of being free from public attention. secure: free from danger or risk. password: a secret word or phrase used to access personal information.',
    variants: [
      tap('Tap: password.', 'scPass', 'You type it to open your account.', T),
      tap('Tap: secure.', 'scLock', 'A closed lock keeps things safe.', T),
      term('easy', 'The path or history of your activities online.', 'digital footprint', ['password', 'privacy', 'data'], 'It is a path you leave behind when you go online.', T),
      fill('easy', 'A ___ is a secret word or phrase used to access personal information.', 'password', ['privacy', 'trace'], 'You must keep it to yourself.', T),
      term('medium', 'The state of being free from public attention.', 'privacy', ['secure', 'password', 'trace'], 'Nobody is watching you.'),
      mc('easy', 'What does “secure” mean?', 'free from danger or risk', ['a mark left by something', 'information stored by a computer', 'a secret word'], 'Think about a locked, safe place.'),
      match('Match the words to their meanings.', ['digital footprint', 'privacy', 'secure', 'password'],
        ['the path or history of your activities online', 'the state of being free from public attention', 'free from danger or risk', 'a secret word or phrase used to access personal information'], 'Start with the word you know best.')
    ] },
  { id: 'G2', lesson: 1, concept: 'Words: data, trace, setting (p 29 ex 4) and the text (p 28)',
    explain: 'data: information processed or stored by a computer. trace: a mark or impression left by something. setting: the environment in which something is set. The text: “Everything you do online leaves a trace, like a footprint.” and “Most websites and apps have settings to help you control who sees your information.”',
    variants: [
      tap('Tap: trace.', 'scSteps', 'Footprints are marks left behind.', T),
      tap('Tap: settings.', 'scGear', 'You open them to change how an app works.', T),
      tap('Tap: data.', 'scCloud', 'Information such as photos and documents.'),
      fill('easy', 'Everything you do online leaves a ___, like a footprint.', 'trace', ['password', 'setting'], 'A mark left behind.', T),
      term('easy', 'Information processed or stored by a computer.', 'data', ['trace', 'privacy', 'setting'], 'Photos, messages and files are examples.'),
      mc('medium', 'What is a “trace”?', 'a mark or impression left by something', ['a secret word or phrase', 'free from danger or risk', 'a person who is fully grown up'], 'A footprint on the sand is one.'),
      fill('medium', 'Most websites and apps have ___ to help you control who sees your information.', 'settings', ['traces', 'passwords'], 'You can open them and change them.'),
      match('Match the words to their meanings.', ['data', 'trace', 'setting'], ['information processed or stored by a computer', 'a mark or impression left by something', 'the environment in which something is set'], 'Start with “data”.')
    ] },
  { id: 'G3', lesson: 1, concept: 'Reading: Protecting your privacy (p 28 ex 2-3)',
    explain: 'The internet is a big part of our lives. Everything you do online leaves a trace, like a footprint: the websites you visit and the things you post. Be careful about what you post because it can be hard to remove later. A strong password has letters, numbers and symbols. Your actions can have real effects.',
    variants: [
      mc('easy', 'What is the main idea of this text?', 'How to protect your privacy and stay safe online.', ['How to make friends online.', 'Why children should not use the internet.', 'How to build a website.'], 'Read the first paragraph and the last one.'),
      tf('easy', 'Everything you do online leaves a trace.', true, 'Read the second paragraph.', T),
      tf('easy', 'The websites you visit are part of your digital footprint.', true, 'Read what the second paragraph includes.', T),
      mc('easy', 'What is a digital footprint?', 'The trace you leave online, such as the websites you visit and the things you post.', ['A picture of your foot on a computer.', 'A strong password.', 'A setting in an app.'], 'Look at the second paragraph.'),
      mc('medium', 'Why is it important to have a strong password?', 'To keep your information safe.', ['To make it easy to remember.', 'To share it with friends.', 'To change your name.'], 'Read the first sentence of the third paragraph.'),
      mc('medium', 'Find a word from the text that is the antonym of “careless”.', 'careful', ['secure', 'strong', 'easy'], 'Look at the sentence that begins “Be …” in the second paragraph.'),
      mc('medium', 'How can your actions online affect your life?', 'They can have real effects.', ['They cannot affect it.', 'They disappear at once.', 'They only affect strangers.'], 'Read the last sentence.')
    ] },
  { id: 'G4', lesson: 1, concept: 'Tips: passwords, settings and personal data (p 28)',
    explain: 'A strong password has letters, numbers and symbols. Don’t use easy words like your name. Change your passwords every now and then and don’t share them with anyone. Check your settings to control who sees your information. Don’t share personal data like your address or phone number. Think before you share photos or updates.',
    variants: [
      mc('easy', 'What does a strong password have?', 'letters, numbers, and symbols', ['only your name', 'only letters', 'only numbers'], 'Read the third paragraph.', T),
      tf('easy', 'It is fine to share your passwords with a friend.', false, 'Read the end of the third paragraph.', T),
      tf('easy', 'A strong password has only letters.', false, 'Count the kinds of characters in the text.'),
      tf('easy', 'You should change your passwords every now and then.', true, 'Read the third paragraph.'),
      mc('medium', 'Which password follows the tips of the text?', 'Tr9#kL!8w', ['Ahmed', 'nour', '12345678'], 'It needs letters, numbers and symbols.', P('p2f_typing_lock', 'A boy typing on a laptop')),
      mc('medium', 'What do settings help you do?', 'control who sees your information', ['make passwords longer', 'find new friends', 'send emojis'], 'Read the fourth paragraph.', P('p2f_toggles', 'A girl with a tablet that shows sliding switches')),
      mc('medium', 'What might happen if you don’t check your settings?', 'Your data might be seen by people you don’t know.', ['Your phone will turn off.', 'Your password will change.', 'Nothing can ever happen.'], 'Read the fourth paragraph.'),
      fill('medium', 'You shouldn’t share personal data like your address or phone ___.', 'number', ['password', 'setting'], 'The digits you dial to call someone.'),
      mc('medium', 'What should you do before you share photos or updates online?', 'Think about them first.', ['Ask a stranger.', 'Change your name.', 'Post them quickly.'], 'Read the fifth paragraph.')
    ] },
  { id: 'G5', lesson: 1, concept: 'Word Tip: synonym and antonym (p 28)',
    explain: 'An antonym is a word that has the opposite meaning of another word. For example: strong ≠ weak. A synonym is a word that has the same meaning as another word.',
    variants: [
      mc('easy', 'What is an antonym?', 'a word that has the opposite meaning of another word', ['a word that has the same meaning as another word', 'a word that is hard to spell', 'a word with a prefix'], 'Look at the Word Tip box.', T),
      mc('easy', 'What is a synonym?', 'a word that has the same meaning as another word', ['a word that has the opposite meaning of another word', 'a word that rhymes', 'a very long word'], 'Look at the Word Tip box.', T),
      mc('medium', 'Which pair are antonyms?', 'strong – weak', ['strong – powerful', 'big – large', 'happy – glad'], 'The words must be different in meaning.'),
      mc('medium', 'Which pair are synonyms?', 'big – large', ['strong – weak', 'hot – cold', 'happy – sad'], 'The words mean almost the same.')
    ] },
  { id: 'G6', lesson: 1, boss: true, concept: 'Protecting your privacy (Boss)',
    explain: 'Don’t share passwords, your address or your phone number. If you don’t want a stranger to know something, don’t post it. Everything you do online leaves a trace.',
    variants: [
      boss(multi('Which things should you NOT share online? Choose all the correct answers.', ['your passwords', 'your address', 'your phone number', 'a smile emoji'], [0, 1, 2], 'Read the third and the fifth paragraphs.')),
      boss(build('hard', ['Everything', 'you do online', 'leaves', 'a trace.'], ['a password'], 'Start with “Everything”.')),
      boss(fill('hard', 'If you don’t want a stranger to know something, ___ post it.', 'don’t', ['do', 'always'], 'Give a tip about what not to do.')),
      boss(mc('hard', 'Which sentence gives the best tip for a strong password?', 'Use letters, numbers, and symbols, and don’t share it.', ['Use your name and share it.', 'Use only your birthday.', 'Use one easy word.'], 'Choose the tip that keeps your information safe.')),
      boss(tf('hard', 'The text says that your actions online can have real effects.', true, 'Read the last sentence.'))
    ] }
);

/* ---------- Lesson 2 · Staying Safe Online (pp 30-31) ---------- */
IDEAS.push(
  { id: 'H1', lesson: 2, concept: 'Words: private, trusted, experience, adult (p 30 ex 3)',
    explain: 'private: something that is personal and not meant to be shared with everyone. trusted: believed to be honest. experience: the knowledge or skill that you get from doing, seeing or feeling things. adult: a person who is fully grown up.',
    variants: [
      term('easy', 'Something that is personal and not meant to be shared with everyone.', 'private', ['trusted', 'adult', 'experience'], 'Your passwords should be this.', T),
      term('easy', 'Believed to be honest.', 'trusted', ['private', 'adult', 'secure'], 'You can rely on this person.', T),
      mc('easy', 'A person who is fully grown up is an ___.', 'adult', ['experience', 'account', 'update'], 'Not a child any more.', T),
      fill('easy', 'You learn from doing, seeing or feeling things. This gives you ___.', 'experience', ['privacy', 'data'], 'The knowledge or skill you get over time.'),
      fill('medium', 'A ___ friend is a friend you believe to be honest.', 'trusted', ['private', 'careless'], 'You can believe him.'),
      mc('medium', 'Which word means “personal and not meant to be shared with everyone”?', 'private', ['trusted', 'adult', 'secure'], 'It is the opposite of public.'),
      match('Match the words to their meanings.', ['private', 'experience', 'adult', 'trusted'],
        ['something that is personal and not meant to be shared with everyone', 'the knowledge or skill that you get from doing, seeing or feeling things', 'a person who is fully grown up', 'believed to be honest'], 'Start with “adult”.')
    ] },
  { id: 'H2', lesson: 2, concept: 'Listening Tip and before you post (p 30 ex 1, ex 4)',
    explain: 'Listening Tip: focus on the big picture. When listening to audio, concentrate on understanding the overall message rather than getting stuck on individual words or phrases you might not know. Before posting, make sure it is respectful and won’t hurt anyone.',
    variants: [
      fill('easy', 'When you listen, focus on the ___ picture.', 'big', ['small', 'next'], 'Look at the Listening Tip.', T),
      tf('easy', 'When you listen, you should stop at every word you don’t know.', false, 'The tip says to understand the overall message.', T),
      mc('easy', 'What does the Listening Tip tell you to do?', 'Understand the overall message.', ['Write every word.', 'Stop the audio many times.', 'Only listen to the first word.'], 'Look at the purple box.'),
      mc('medium', 'What should you do before posting something online?', 'Make sure it is respectful and won’t hurt anyone.', ['Post it quickly.', 'Ask a stranger.', 'Share your password.'], 'Read the speech bubble of the boy on the right.', P('p2f_think_post', 'A boy with a phone, thinking')),
      tf('medium', 'You should think carelessly before posting personal information online.', false, 'The text of lesson 1 says to be careful.'),
      tf('medium', 'It’s important to keep our passwords private.', true, 'Remember what you read about sharing passwords.'),
      tf('medium', 'A strong password is like a secret code.', true, 'A password is a secret word or phrase.')
    ] },
  { id: 'H3', lesson: 2, concept: 'Speaking questions answered from the text (p 30 ex 1, ex 5)',
    explain: 'A strong password has letters, numbers and symbols. Don’t use easy words like your name. Privacy settings allow you to control who sees your information.',
    variants: [
      mc('easy', 'What should your strong password include?', 'letters, numbers and symbols', ['only your name', 'only a short word', 'your phone number'], 'Remember lesson 1.'),
      mc('medium', 'What are some ways to create a strong password?', 'Use letters, numbers and symbols, and don’t use easy words like your name.', ['Use your name and your birth year.', 'Use one short word.', 'Share it with a friend.'], 'Think about what a strong password has.'),
      mc('medium', 'What do privacy settings allow you to do?', 'control who sees your information', ['make your phone faster', 'delete your account', 'stop all updates'], 'Remember the fourth paragraph of lesson 1.'),
      fill('medium', 'Don’t use easy words like your ___ in a password.', 'name', ['book', 'school'], 'The word your friends call you.')
    ] },
  { id: 'H4', lesson: 2, concept: 'Present simple passive and modal passive (p 31 ex 6 and Tip)',
    explain: 'Present Simple Passive: object + am, is, are + p.p. People share photos online (active). Photos are shared online (passive). Modal Passive: object + modal + be + p.p. You should keep your passwords secret (active). Your passwords should be kept secret (passive). People create a digital trail (active). A digital trail is created by people (passive).',
    variants: [
      fill('easy', 'A digital trail ___ created by people.', 'is', ['are', 'be'], 'A digital trail = it.', T),
      fill('easy', 'Photos ___ shared online.', 'are', ['is', 'be'], 'Photos = they.', T),
      mc('easy', 'Which sentence is passive?', 'A digital trail is created by people.', ['People create a digital trail.', 'People are creating a digital trail.', 'People will create a digital trail.'], 'In the passive, the thing is the subject.'),
      mc('easy', 'Which sentence is active?', 'People create a digital trail.', ['A digital trail is created by people.', 'A digital trail was created by people.', 'A digital trail should be created.'], 'In the active, the doer comes first.'),
      fill('medium', 'People share photos online. → Photos ___ online.', 'are shared', ['share', 'is shared'], 'Present simple passive: are + p.p.'),
      tf('medium', 'Present simple passive = object + am / is / are + past participle.', true, 'Look at the Tip box.'),
      fill('medium', 'Modal passive: object + modal + ___ + past participle.', 'be', ['is', 'are'], 'Look at the Tip box.'),
      mc('medium', 'Choose the passive form of “You should limit the use of social media.”', 'The use of social media should be limited.', ['The use of social media should limit.', 'You should be limited social media.', 'Social media is limit.'], 'Modal + be + past participle.'),
      build('medium', ['A digital trail', 'is created', 'by people.'], ['create'], 'is + past participle.')
    ] },
  { id: 'H5', lesson: 2, concept: 'Change the sentences from active to passive (p 31 ex 7)',
    explain: '1. Videos are uploaded on social media. 2. Your privacy should be protected on the internet. 3. The rules of behavior are explained by teachers in the classroom. 4. Strong passwords are used to protect our data. 5. The school rules should be followed by students.',
    variants: [
      build('easy', ['Videos', 'are uploaded', 'on social media.'], ['upload'], 'People upload videos → Videos + are + p.p.', P('p2f_videos_upload', 'A girl films herself with a smartphone')),
      mc('easy', 'Change to passive: “People upload videos on social media.”', 'Videos are uploaded on social media.', ['Videos upload on social media.', 'Videos is uploaded on social media.', 'Videos are upload on social media.'], 'Videos = they, so use “are”.'),
      build('medium', ['Your privacy', 'should be protected', 'on the internet.'], ['protect'], 'You should protect → should be + p.p.', P('p2f_privacy_shield', 'A girl behind a laptop with a shield on the screen')),
      build('medium', ['The rules of behavior', 'are explained', 'by teachers', 'in the classroom.'], ['explain'], 'Teachers explain the rules → the rules are explained.', P('p2f_teacher_rules', 'A teacher beside an empty board talking to a class')),
      build('medium', ['Strong passwords', 'are used', 'to protect our data.'], ['use'], 'We use strong passwords → Strong passwords are used.'),
      mc('medium', 'Change to passive: “We use strong passwords to protect our data.”', 'Strong passwords are used to protect our data.', ['Strong passwords use to protect our data.', 'Strong passwords is used to protect our data.', 'Strong passwords should use to protect our data.'], 'Strong passwords = they.'),
      build('medium', ['The school rules', 'should be followed', 'by students.'], ['follow'], 'Students should follow → should be followed.', P('p2f_school_line', 'Children walking in a tidy line through a school gate')),
      mc('medium', 'Change to passive: “Students should follow the school rules.”', 'The school rules should be followed by students.', ['The school rules should follow by students.', 'The school rules are should followed.', 'The school rules follow by students.'], 'Modal + be + past participle.')
    ] },
  { id: 'H6', lesson: 2, concept: 'Choose the correct answer (p 31 ex 8)',
    explain: 'Passwords should be changed by users often. Important data is saved by the system every hour. Online profiles should be designed carefully. Personal photos should not be shared without permission.',
    variants: [
      mc('easy', 'Passwords ___ by users often.', 'should be changed', ['should change', 'are changing', 'change'], 'Passwords do not change themselves: passive.'),
      mc('easy', 'Important data ___ by the system every hour.', 'is saved', ['are saving', 'be saved', 'saves'], '“data” is used here as one thing.', P('p2f_autosave', 'A laptop with a green check mark and a small clock')),
      mc('medium', 'Online profiles ___ carefully.', 'should be designed', ['should design', 'are design', 'designed'], 'Modal + be + p.p.', P('p2f_profile_design', 'A girl designs an online profile on a laptop')),
      mc('medium', 'Personal photos ___ without permission.', 'should not be shared', ['have not shared', 'should not share', 'not shared'], 'Modal + not + be + p.p.', P('p2f_photo_permission', 'A girl takes a photo of her friend who raises a hand')),
      fill('medium', 'Passwords should ___ kept secret.', 'be', ['is', 'are'], 'After a modal, the passive uses one short word.')
    ] },
  { id: 'H7', lesson: 2, boss: true, concept: 'Present simple passive and modal passive (Boss)',
    explain: 'Photos are shared online. Your passwords should be kept secret. Strong passwords should be used to protect our data.',
    variants: [
      boss(table('Is the sentence correct?', ['Photos are shared online.', 'Photos is shared online.', 'Passwords should be kept secret.', 'Passwords should keep secret.'], [0, 1, 0, 1], 'are for plural things · modal + be + past participle.')),
      boss(multi('Which sentences are passive? Choose all the correct answers.', ['Your passwords should be kept secret.', 'Photos are shared online.', 'People share photos online.', 'You should keep your passwords secret.'], [0, 1], 'Look for “be” or “am/is/are” + past participle.')),
      boss(build('hard', ['Your passwords', 'should be kept', 'secret.'], ['keep', 'are kept'], 'You should keep → should be kept.')),
      boss(fill('hard', 'Strong passwords should ___ used to protect our data.', 'be', ['is', 'are'], 'Modal + ___ + past participle.')),
      boss(mc('hard', 'Which sentence is correct?', 'The use of social media should be limited.', ['The use of social media should limited.', 'The use of social media is should limit.', 'The use of social media should be limit.'], 'Modal + be + past participle.'))
    ] }
);

/* ---------- Lesson 3 · Managing Your Online Data (pp 32-33) ---------- */
IDEAS.push(
  { id: 'I1', lesson: 3, concept: 'Words: clue, collect, forever, online identity (p 33 ex 5)',
    explain: 'clue: a small piece of information that helps you solve a problem. collect: to gather items, usually over time. forever: for all time; always. online identity: the way a person presents themselves on the internet.',
    variants: [
      term('easy', 'For all time; always.', 'forever', ['clue', 'collect', 'active'], 'It never ends.', T),
      term('easy', 'A small piece of information that helps you solve a problem.', 'clue', ['collect', 'forever', 'trace'], 'A detective looks for one.', T),
      mc('easy', 'Which word means “to gather items, usually over time”?', 'collect', ['clue', 'forever', 'private'], 'Think of stamps or coins.', T),
      mc('medium', 'Which word means “the way a person presents themselves on the internet”?', 'online identity', ['digital footprint', 'password', 'privacy'], 'It is about who you are on the internet.'),
      match('Match the words to their meanings.', ['clue', 'collect', 'forever', 'online identity'],
        ['a small piece of information that helps you solve a problem', 'to gather items, usually over time', 'for all time; always', 'the way a person presents themselves on the internet'], 'Start with the word you know best.')
    ] },
  { id: 'I2', lesson: 3, concept: 'Fill in the spaces: collect, active, forever, clue, online identity (p 33 ex 6)',
    explain: 'It’s important to stay active by doing sports or going for walks. The officer found a clue that helped identify the thief. Rodayna likes to collect coins and stamps. Ashraf thinks the internet will last forever. You should protect your online identity and never share personal details online.',
    variants: [
      fill('easy', 'It’s important to stay ___ by doing sports or going for walks.', 'active', ['forever', 'clue'], 'Moving a lot.', P('p2f_walking', 'Two teenagers walking in a park')),
      fill('easy', 'The officer found a ___ that helped identify the thief.', 'clue', ['collect', 'forever'], 'A small piece of information.', P('p2f_magnifier_clue', 'A magnifying glass over a muddy footprint')),
      fill('easy', 'Rodayna likes to ___ coins and stamps.', 'collect', ['active', 'clue'], 'A verb: gather things over time.', P('p2f_coins_stamps', 'A girl with a tray of old coins and a stamp album')),
      fill('medium', 'Ashraf thinks the internet will last ___.', 'forever', ['active', 'collect'], 'For all time.'),
      fill('medium', 'You should protect your ___ and never share personal details online.', 'online identity', ['clue', 'forever'], 'The way you show yourself on the internet.', P('p2f_profile_design', 'A girl designs an online profile on a laptop'))
    ] },
  { id: 'I3', lesson: 3, concept: 'Reading: Social Media and Your Digital Footprint (p 32 ex 2-3)',
    explain: 'When you use social media you leave behind clues about what you like, what you think and who you are. These clues make up your digital footprint. Active footprints happen when you choose to share something online. Passive footprints happen without your knowing, like when websites collect information about what you look for. Everything you do online helps build your online identity. Friends, teachers or even future schools might look at your posts and get an idea of who you are.',
    variants: [
      mc('easy', 'What do you leave behind when you post pictures, write comments or like videos?', 'clues about what you like, what you think, and who you are', ['a new password', 'a strong setting', 'nothing at all'], 'Read the first sentence.', P('p2f_social_likes', 'A girl on a sofa with floating hearts and thumbs-up icons')),
      fill('easy', 'These clues make up your digital ___.', 'footprint', ['identity', 'password'], 'Read the second sentence.', T),
      mc('medium', 'What is the difference between active and passive footprints?', 'Active footprints happen when you choose to share something; passive footprints happen without your knowing.', ['Active footprints happen without your knowing; passive footprints happen when you choose to share.', 'Active footprints are good; passive footprints are bad.', 'There is no difference.'], 'Read the text after the words “two types”.'),
      mc('medium', 'Which one is an active footprint?', 'You post a photo.', ['A website collects information about what you look for.', 'A website learns what you search for.', 'A company keeps a list of the sites you visit.'], 'An active footprint is something you choose to share.'),
      mc('medium', 'Which one is a passive footprint?', 'A website collects information about what you look for.', ['You post a photo.', 'You write a comment.', 'You choose to share a video.'], 'A passive footprint happens without your knowing.'),
      mc('medium', 'Who might look at your posts?', 'friends, teachers, or even future schools', ['only your family', 'nobody', 'only your pets'], 'Read the sentence that begins “People …”.'),
      mc('medium', 'What does everything you do online help build?', 'your online identity', ['your computer', 'your passwords', 'your school'], 'Read the sentence after the two types.'),
      mc('medium', 'Why is your digital footprint important?', 'People might look at your posts and get an idea of who you are.', ['It makes your internet faster.', 'It changes your password.', 'It is not important.'], 'Read the sentence that starts “That’s why …” and the one before it.'),
      mc('medium', 'What can happen if you post something unkind or unsafe online?', 'People who look at your posts may get a bad idea of who you are.', ['Your post will be deleted at once.', 'Nothing can happen.', 'Your friends will love it.'], 'Think about who sees what you share.', P('p2f_unkind_post', 'A girl looks sad while reading her phone')),
      fill('medium', 'Social media is fun and exciting, but it’s also ___.', 'forever', ['active', 'secure'], 'Read the last sentences.'),
      fill('medium', 'Be smart, be kind, and be ___ with what you post!', 'careful', ['careless', 'secure'], 'The opposite of careless.')
    ] },
  { id: 'I4', lesson: 3, concept: 'True or False about the text (p 32 ex 4)',
    explain: '1. Your digital footprint does not only happen when you post something online (False). 2. Social media can show others who you are (True). 3. It is not safe to post anything online because it can stay there forever (False).',
    variants: [
      tf('easy', 'Your digital footprint only happens when you post something online.', false, 'Remember the passive footprints.', T12),
      tf('easy', 'Social media can show others who you are.', true, 'Read what people can get from your posts.', T12),
      tf('easy', 'It’s safe to post anything online because it disappears quickly.', false, 'The text says social media is forever.', T12),
      tf('medium', 'Passive footprints happen when you choose to share something online.', false, 'Read the text after the word “Passive”.'),
      tf('medium', 'Websites can collect information about what you look for.', true, 'This is an example of a passive footprint.')
    ] },
  { id: 'I5', lesson: 3, boss: true, concept: 'Managing your online data (Boss)',
    explain: 'Clues, active and passive footprints, online identity. Think before you share, because social media is forever.',
    variants: [
      boss(multi('Which of these leave clues in your digital footprint? Choose all the correct answers.', ['posting pictures', 'writing comments', 'liking videos', 'reading a paper book at home'], [0, 1, 2], 'Read the first sentence of the text.')),
      boss(build('hard', ['Everything you do online', 'helps build', 'your online identity.'], ['forever'], 'The things you do online build who you are.')),
      boss(tf('hard', 'Active footprints happen without your knowing.', false, 'Active = you choose.')),
      boss(mc('hard', 'Why is it super important to think before you share?', 'Friends, teachers or future schools might look at your posts.', ['Because posts always disappear.', 'Because only strangers see them.', 'Because friends never look.'], 'Read the sentence before “That’s why”.')),
      boss(fill('hard', 'An example of a ___ footprint is when websites collect information about what you look for.', 'passive', ['active', 'strong'], 'It happens without your knowing.'))
    ] }
);

window.IDEAS = IDEAS;

/* ---------- Lesson 4 · Story Time: The Little Inventor, Chapter Two (pp 34-35) ---------- */
IDEAS.push(
  { id: 'J1', lesson: 4, concept: 'Words in the story: came closer, giving up, persevere, empathy, trustworthy, blinked (p 34 ex 2)',
    explain: 'As the fair day came closer (came nearer), Amal felt like giving up (stopping), but she decided to persevere (to keep trying). Yara showed empathy (understanding how someone feels). Amal checked her sources to make sure they were trustworthy (honest, able to be trusted). The robot blinked its eyes (closed and opened them quickly).',
    variants: [
      term('easy', 'To keep trying and not stop, even when it is difficult.', 'persevere', ['blink', 'giving up', 'copy'], 'The chapter is called “Never Stop Trying”.', T),
      fill('easy', 'Amal felt like ___, but she kept trying.', 'giving up', ['blinking', 'copying'], 'She wanted to stop.', Object.assign({}, T, P('p2f_amal_frustrated', 'A girl sits at a workbench with her head in her hands'))),
      fill('easy', 'The robot ___ its eyes and said, “Hello!”', 'blinked', ['copied', 'persevered'], 'It closed and opened its eyes quickly.', T),
      mc('easy', 'What does “came closer” mean in “As the fair day came closer”?', 'came nearer', ['went away', 'was cancelled', 'was long ago'], 'The fair was only a few days away.'),
      mc('medium', 'What does “empathy” mean?', 'understanding how someone else feels', ['being angry with someone', 'copying someone’s work', 'being afraid of a robot'], 'Yara understood Amal when she felt frustrated.'),
      mc('medium', 'What does “trustworthy” mean?', 'honest and able to be trusted', ['very dangerous', 'new and expensive', 'hard to read'], 'Amal checked that her sources were safe.'),
      match('Match the words to their meanings.', ['persevere', 'empathy', 'trustworthy', 'blinked'],
        ['to keep trying and not give up', 'understanding how someone feels', 'honest and able to be trusted', 'closed and opened the eyes quickly'], 'Start with “blinked”.')
    ] },
  { id: 'J2', lesson: 4, concept: 'Choose the correct answer (p 35 ex 3)',
    explain: 'The robot wouldn’t talk and the wires kept breaking. Amal remembered her parents’ words and decided to persevere. Yara helped Amal by giving ideas, and she showed empathy when Amal felt frustrated. Amal never copied others’ work without permission.',
    variants: [
      mc('easy', 'Amal faced many problems as the fair day came closer, such as the robot didn’t talk and the wires ___.', 'kept breaking', ['changed colors', 'kept warm', 'got shorter'], 'Read the first paragraph.', P('p2f_amal_wires', 'Two girls work at a table with a small green robot and loose wires')),
      mc('easy', 'When Amal felt like giving up, she remembered her parents’ words and decided to ___.', 'persevere', ['go home', 'hide', 'cry'], 'Read the second paragraph.'),
      mc('easy', 'Yara helped Amal by giving ideas, and she showed ___ when she felt frustrated.', 'empathy', ['anger', 'surprise', 'confusion'], 'Read the third paragraph.', P('p2f_yara_help', 'A girl puts a hand on her friend’s shoulder at a workbench')),
      mc('medium', 'Amal made sure she never copied others’ work without ___.', 'permission', ['thinking', 'trying', 'asking a question'], 'Read the paragraph about her values.')
    ] },
  { id: 'J3', lesson: 4, concept: 'Answer the following questions (p 35 ex 4)',
    explain: '1. The robot wouldn’t talk, the wires kept breaking, and some children laughed behind her back. 2. Yara helped Amal. 3. Amal decided not to give up because she remembered her parents’ words.',
    variants: [
      mc('easy', 'What problems did Amal face as the fair day came closer?', 'The robot wouldn’t talk, the wires kept breaking, and some children laughed behind her back.', ['The fair was cancelled and her parents were angry.', 'She lost the robot and her tools.', 'Her friend left and the robot broke.'], 'Read the first paragraph.', P('p2f_children_laugh', 'Four children whisper behind a girl who works on a robot')),
      mc('easy', 'Who helped Amal when she felt frustrated?', 'Yara', ['her teacher', 'her father', 'the robot'], 'Read the third paragraph.'),
      mc('medium', 'Why did Amal decide not to give up?', 'She remembered her parents’ words.', ['The robot began to talk.', 'The children asked her to stop.', 'The fair was cancelled.'], 'Read the second paragraph.')
    ] },
  { id: 'J4', lesson: 4, concept: 'Details of the story (p 34)',
    explain: 'Yara told Amal: “It’s okay to make mistakes. You can do it.” Amal said: “I won’t give up. I will fix this.” Amal checked her sources online to make sure she was learning from safe, trustworthy places. She stayed true to her values. On the night before the fair, the robot blinked its eyes and said “Hello!”',
    variants: [
      tf('easy', 'The robot said “Hello!” on the night before the fair.', true, 'Read the last paragraph.', T),
      tf('easy', 'Amal never checked her sources online.', false, 'Read the fourth paragraph.', T),
      tf('easy', 'Some children laughed behind Amal’s back.', true, 'Read the first paragraph.', T12),
      mc('medium', 'What did Yara say to Amal?', '“It’s okay to make mistakes. You can do it.”', ['“Give up. The robot is too hard.”', '“Copy the other children’s work.”', '“Don’t come to the fair.”'], 'Read what Yara tells Amal in the third paragraph.'),
      mc('medium', 'What did Amal say when she decided to continue?', '“I won’t give up. I will fix this.”', ['“I want to go home.”', '“The robot is perfect.”', '“I will copy Yara’s robot.”'], 'Read the second paragraph.'),
      mc('medium', 'Why did Amal check her sources online?', 'To make sure she was learning from safe, trustworthy places.', ['To copy other children’s work.', 'To find a new friend.', 'To buy new wires.'], 'Read the fourth paragraph.', P('p2f_online_check', 'A girl reads a website on a laptop with a green check mark beside it')),
      mc('medium', 'What did Amal stay true to?', 'her values', ['the wires', 'the children', 'the fair day'], 'Read the end of the fourth paragraph.'),
      mc('medium', 'What did the robot do on the night before the fair?', 'It blinked its eyes and said “Hello!”', ['It broke again.', 'It walked home alone.', 'It sang a song.'], 'Read the last paragraph.', P('p2f_robot_blink', 'A small green robot with glowing eyes and two girls cheering')),
      mc('easy', 'What is the title of Chapter Two?', 'Never Stop Trying', ['Never Stop Playing', 'Always Give Up', 'The Creative Fair'], 'Look at the top right of the page.'),
      mc('medium', 'What is the main message of this part of the story?', 'Keep trying and be honest when you face problems.', ['Stop when something is hard.', 'Copy your friends’ work.', 'Laugh at others.'], 'Think about the chapter title.')
    ] },
  { id: 'J5', lesson: 4, boss: true, concept: 'The Little Inventor, Chapter Two (Boss)',
    explain: 'Amal faced problems, but she persevered. Yara showed empathy. Amal checked her sources, stayed true to her values and never copied others’ work without permission.',
    variants: [
      boss(multi('Which problems did Amal face? Choose all the correct answers.', ['The robot wouldn’t talk.', 'The wires kept breaking.', 'Some children laughed behind her back.', 'She lost the robot.'], [0, 1, 2], 'Read the first paragraph.')),
      boss(build('hard', ['Amal', 'decided', 'to persevere.'], ['to hide'], 'She did not stop trying.')),
      boss(fill('hard', 'Yara showed ___ when Amal felt frustrated.', 'empathy', ['permission', 'anger'], 'Understanding how someone feels.')),
      boss(tf('hard', 'Amal copied other children’s work without permission.', false, 'Read the fourth paragraph.')),
      boss(mc('hard', 'Which sentence shows that Amal was careful online?', 'She checked her sources online to make sure she was learning from safe, trustworthy places.', ['The robot wouldn’t talk.', 'Some children laughed behind her back.', 'Yara helped her by giving ideas.'], 'Look for the sentence about where she learned from.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 36-37) ---------- */
IDEAS.push(
  { id: 'K1', lesson: 5, concept: 'Words in the dialog: mark, account, hacked, scary, risk, steal (p 36 ex 1)',
    explain: 'mark: a trace left behind. account: a personal page on a website or app. hacked: someone got in without permission. scary: frightening. risk: danger. steal: to take something that is not yours.',
    variants: [
      fill('easy', 'Everything we do online leaves a ___. It can all be traced.', 'mark', ['password', 'risk'], 'It is like a footprint.', T),
      fill('easy', 'My cousin’s ___ was hacked last year.', 'account', ['mark', 'risk'], 'A personal page on a website or app.', Object.assign({}, T, P('p2f_hacked', 'A laptop with a red warning triangle'))),
      fill('easy', 'Oh no! That’s ___.', 'scary', ['secure', 'simple'], 'It makes you feel afraid.', T),
      fill('medium', 'Without updates, your device can be at ___.', 'risk', ['mark', 'steal'], 'In danger.'),
      fill('medium', 'Old software can be used to ___ your data.', 'steal', ['share', 'update'], 'To take something that is not yours.', P('p2f_old_software', 'An old dusty monitor beside a slim modern laptop')),
      mc('medium', 'What does “hacked” mean in “My cousin’s account was hacked”?', 'Someone got into it without permission.', ['It was closed on purpose.', 'It was updated.', 'It was shared with friends.'], 'Her passwords were too simple.'),
      match('Match the words to their meanings.', ['account', 'hacked', 'scary', 'steal'],
        ['a personal page on a website or app', 'got into without permission', 'making you feel afraid', 'to take something that is not yours'], 'Start with “scary”.')
    ] },
  { id: 'K2', lesson: 5, concept: 'Reading the dialog: Staying Safe Online (p 36 ex 1-2)',
    explain: 'Hana uses strong passwords and doesn’t share her personal data online. Salma checks her privacy settings regularly and makes sure her apps have the latest updates. Hana’s cousin’s account was hacked last year because her passwords were too simple. Old software can be used to steal your data. Even things we posted years ago can be found and traced. Hana always says: think before you post. Once it’s online, it stays online forever.',
    variants: [
      mc('easy', 'What does Hana say about using the internet safely?', 'She uses strong passwords and doesn’t share her personal data online.', ['She shares her passwords with friends.', 'She never uses the internet.', 'She posts her address.'], 'Read what Hana says after “Exactly”.', P('p2f_hana_salma', 'Two girls talking seriously on a bench')),
      mc('easy', 'What does Salma check regularly?', 'her privacy settings', ['her old posts', 'her friends’ passwords', 'her cousin’s account'], 'Read Salma’s second turn.'),
      tf('easy', 'Old software can be used to steal your data.', true, 'Read Hana’s fourth turn.', T),
      tf('easy', 'Even things we posted years ago can be found and traced.', true, 'Read Salma’s last long turn.', T),
      tf('easy', 'Salma doesn’t check her privacy settings.', false, 'Read Salma’s second turn.'),
      mc('medium', 'Why was Hana’s cousin’s account hacked?', 'Her passwords were too simple.', ['She had the latest updates.', 'She did not use the internet.', 'Her settings were perfect.'], 'Read Hana’s third turn.'),
      mc('medium', 'Why does Salma make sure her apps have the latest updates?', 'Without them, a device can be at risk.', ['Updates make passwords shorter.', 'Updates delete old posts.', 'Updates are free gifts.'], 'Read Salma’s fourth turn.'),
      mc('medium', 'What does Hana always say?', 'Think before you post.', ['Post it first.', 'Never use passwords.', 'Delete your account.'], 'Read Hana’s last turn.'),
      mc('medium', 'What happens once something is online?', 'It stays online forever.', ['It disappears the next day.', 'Only friends can see it.', 'The app deletes it.'], 'Read Hana’s last turn.'),
      mc('medium', 'How does Salma feel about the hacked account?', 'It is scary.', ['It is funny.', 'It is boring.', 'It is secure.'], 'Read Salma’s fourth turn.')
    ] },
  { id: 'K3', lesson: 5, concept: 'Conversation Tip: giving strong advice (p 36)',
    explain: 'To give strong advice or opinion about online habits, use expressions like: “It’s important to …”, “We should ….” Example: I believe we should always check our privacy settings.',
    variants: [
      fill('easy', 'I believe we should always check our privacy ___.', 'settings', ['marks', 'risks'], 'Read the example in the Conversation Tip.', T),
      mc('easy', 'Which expression gives strong advice?', 'It’s important to …', ['I don’t know …', 'Maybe never …', 'Who cares …'], 'Look at the Conversation Tip.'),
      fill('easy', 'It’s ___ to use strong passwords.', 'important', ['careless', 'simple'], 'It matters a lot.'),
      mc('medium', 'Which sentence gives advice?', 'We should use strong passwords.', ['I ate lunch.', 'The robot is green.', 'He went home.'], 'Look for “should”.'),
      build('medium', ['I believe', 'we should', 'always check', 'our privacy settings.'], ['don’t'], 'Start with the opinion words.')
    ] },
  { id: 'K4', lesson: 5, concept: 'Role-play lines (p 37 ex 3)',
    explain: 'Student A: I don’t worry much about my digital footprint. I just have fun online. Student B: That’s true, I have fun, too. But I think we should all take care. Our data can be traced and used by others. Student A: I only use a few simple passwords. Student B: You should make them strong and always check your privacy settings.',
    variants: [
      fill('easy', 'Student B: You should make them strong and always check your ___ settings.', 'privacy', ['password', 'secure'], 'Read the last line.', T),
      mc('easy', 'What does Student A only use?', 'a few simple passwords', ['strong passwords', 'no passwords', 'long symbols'], 'Read the third line.'),
      tf('easy', 'Student A worries a lot about his digital footprint.', false, 'Read the first line.'),
      mc('medium', 'What does Student B think we should all do?', 'take care', ['stop using the internet', 'have fun only', 'share passwords'], 'Read Student B’s first turn.'),
      mc('medium', 'What can happen to our data, according to Student B?', 'It can be traced and used by others.', ['It always disappears.', 'It is always private.', 'It cannot be found.'], 'Read Student B’s first turn.')
    ] },
  { id: 'K5', lesson: 5, concept: 'Target Vocabulary: the dialog of Mr. Aziz and Rody (p 37 ex 4)',
    explain: 'account - scary - hack - it is important - password - secure - privacy - I believe (“trace” is not used). Mr. Aziz talks about digital identity. Rody uses his name and birth year as a password; it is very easy to guess.',
    variants: [
      fill('easy', 'It’s the information people can see about me online, like my social media ___ and what I post.', 'account', ['trace', 'privacy'], 'A page you sign in to.', P('p2f_aziz_rody', 'A teacher and a boy talking at a desk with a laptop')),
      fill('easy', 'That sounds a bit ___, sir. Can people really find things I posted years ago?', 'scary', ['secure', 'trace'], 'It makes you feel afraid.'),
      fill('easy', 'You mean like trying to ___ into my account?', 'hack', ['trace', 'scary'], 'Getting into an account without permission.'),
      fill('medium', 'That’s why we always say ___ to use strong, special passwords.', 'it is important', ['I believe', 'privacy'], 'Advice with a strong expression.'),
      fill('medium', 'I usually use my name and birth year as my ___. Is that OK?', 'password', ['account', 'privacy'], 'A secret word you type.'),
      fill('medium', 'Try something more complex to keep your account ___.', 'secure', ['scary', 'trace'], 'Free from danger.'),
      fill('medium', 'Also, always check your account’s ___ settings.', 'privacy', ['password', 'scary'], 'They control who sees your information.'),
      fill('medium', 'I understand. ___ we should think twice before posting or clicking anything online.', 'I believe', ['hack', 'account'], 'An expression that begins an opinion.'),
      mc('easy', 'What is Mr. Aziz talking to Rody about?', 'digital identity', ['a school trip', 'a football match', 'a new robot'], 'Read the first line of the dialog.'),
      mc('medium', 'What does Rody use as his password?', 'his name and birth year', ['a long mix of symbols', 'his phone number', 'his school name'], 'Read Rody’s fourth turn.'),
      mc('medium', 'Why is Rody’s password a bad idea?', 'It is very easy to guess.', ['It is too long.', 'It has symbols.', 'It is secret.'], 'Read what Mr. Aziz answers.'),
      tf('medium', 'Mr. Aziz tells Rody to use a more complex password.', true, 'Read Mr. Aziz’s last turn.')
    ] },
  { id: 'K6', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'Salma checks her privacy settings and makes sure her apps have the latest updates. Hana says: think before you post. Once it’s online, it stays online forever. Hana’s cousin’s passwords were too simple.',
    variants: [
      boss(multi('What does Salma do to stay safe online? Choose all the correct answers.', ['She checks her privacy settings regularly.', 'She makes sure her apps have the latest updates.', 'She shares her passwords.', 'She never thinks before posting.'], [0, 1], 'Read Salma’s turns.')),
      boss(build('hard', ['Once it’s online,', 'it stays', 'online', 'forever.'], ['never'], 'Read Hana’s last turn.')),
      boss(fill('hard', 'Hana always says: think ___ you post.', 'before', ['after', 'while'], 'First think, then post.')),
      boss(tf('hard', 'Hana’s cousin’s passwords were too simple.', true, 'Read Hana’s third turn.')),
      boss(mc('hard', 'What does Mr. Aziz suggest instead of a name and birth year?', 'something more complex', ['something shorter', 'a phone number', 'nothing'], 'Read what Mr. Aziz says about guessing.'))
    ] }
);

/* ---------- Lesson 6 · Digital Detectives (p 38) + Assessment Corner (p 39) ---------- */
IDEAS.push(
  { id: 'L1', lesson: 6, concept: 'Target language: the passive (p 38)',
    explain: 'My homework is done every evening by using the computer. Passwords should be changed often.',
    variants: [
      fill('easy', 'My homework ___ every evening by using the computer.', 'is done', ['does', 'are done'], 'My homework = it.', T),
      fill('easy', 'Passwords should ___ changed often.', 'be', ['is', 'are'], 'After a modal, the passive uses one short word.', T),
      mc('easy', 'Which sentence is passive?', 'Passwords should be changed often.', ['We change passwords often.', 'Change your passwords often.', 'Passwords change often.'], 'Look for “be” + past participle.'),
      mc('medium', 'Passwords ___ often.', 'should be changed', ['should change', 'are changing', 'change'], 'Modal + be + past participle.'),
      build('medium', ['Passwords', 'should be changed', 'often.'], ['change'], 'Modal + be + past participle.'),
      build('medium', ['My homework', 'is done', 'every evening', 'by using the computer.'], ['does'], 'My homework = it → is + past participle.')
    ] },
  { id: 'L2', lesson: 6, concept: 'Target vocabulary: data, trace, trusted, adult, updates, experience, settings (p 38)',
    explain: 'Target vocabulary: privacy – password – data – trace – share – trusted – secure – settings – adult – footprint – updates – experience.',
    variants: [
      fill('easy', 'Think before you share your personal ___ online.', 'data', ['updates', 'adult'], 'Information stored by a computer.', T),
      fill('easy', 'Install the latest ___ to keep your device safe.', 'updates', ['traces', 'adults'], 'New versions of an app.', T),
      fill('easy', 'A ___ adult can help you when something feels wrong.', 'trusted', ['secure', 'trace'], 'An adult you believe to be honest.', P('p2f_trusted_adult', 'A boy shows his phone to his father')),
      fill('medium', 'You learn from every online ___.', 'experience', ['setting', 'update'], 'The knowledge you get from doing things.'),
      fill('medium', 'Open the ___ of your app to choose who sees your photos.', 'settings', ['updates', 'data'], 'You can change how an app works there.'),
      fill('medium', 'Everything you do online leaves a ___ that can be found.', 'trace', ['adult', 'update'], 'A mark left behind.')
    ] },
  { id: 'L3', lesson: 6, concept: 'Writing Tips and Your Task (p 38)',
    explain: 'Writing Tips: know your purpose of writing; plan before you write; keep your tips simple and clear; give examples; check your grammar and spelling. Try to use at least 6 of the target words. Write 5-7 tips to protect your online privacy. Example: Full name, address or school shouldn’t be shared online.',
    variants: [
      tf('easy', 'Keep your tips simple and clear.', true, 'Look at the Writing Tips box.', T),
      tf('easy', 'You should plan before you write.', true, 'Look at the Writing Tips box.', T),
      mc('easy', 'Which of these is a writing tip?', 'Plan before you write.', ['Write without thinking.', 'Don’t check your spelling.', 'Use very long sentences.'], 'Look at the Writing Tips box.', P('p2f_writing_tips', 'A girl writes in a notebook at a tidy desk')),
      mc('easy', 'How many of the target words should you try to use in your writing task?', 'at least 6', ['only 1', 'at least 2', 'none'], 'Look at “Target Vocabulary”.'),
      mc('easy', 'How many tips should you write in Your Task?', '5-7', ['1-2', '10-12', '20'], 'Look at “Your Task”, number 1.'),
      fill('medium', 'Check your grammar and ___.', 'spelling', ['pictures', 'colors'], 'Look at the last tip.'),
      fill('medium', 'Know your ___ of writing.', 'purpose', ['pencil', 'picture'], 'Look at the first tip.'),
      fill('medium', 'Full name, address or school ___ be shared online.', 'shouldn’t', ['should', 'are'], 'It is a tip about what NOT to do.')
    ] },
  { id: 'L4', lesson: 6, concept: 'Dangers and tips to stay safe (p 38; tips from lessons 1 and 5)',
    explain: 'A simple password: use letters, numbers and symbols. Old software or apps: keep your apps updated. Unchecked settings: check your privacy settings regularly. Sharing personal data: don’t share your address or phone number.',
    variants: [
      match('Match each danger with a tip to stay safe.', ['a simple password', 'old software', 'unchecked settings', 'sharing personal data'],
        ['use letters, numbers and symbols', 'keep your apps updated', 'check your privacy settings regularly', 'don’t share your address or phone number'], 'Think about each danger and its opposite.'),
      mc('medium', 'Which tip protects you from a simple password?', 'Use letters, numbers and symbols.', ['Share it with your friends.', 'Use your name.', 'Never change it.'], 'Remember the third paragraph of lesson 1.'),
      mc('medium', 'Which tip protects you from old software?', 'Make sure your apps have the latest updates.', ['Keep your old apps forever.', 'Post more photos.', 'Use a simple password.'], 'Remember what Salma does.')
    ] },
  { id: 'L5', lesson: 6, concept: 'Assessment Corner A: Reading (p 39 ex 1)',
    explain: 'Everything you post online becomes part of your digital footprint. Photos, comments and personal information can be seen by strangers. If you share something not good, it might affect your future, like getting a job or entering college. Once something is online, it is difficult to remove. That’s why it’s important to think carefully before you post anything on the internet.',
    variants: [
      tf('easy', 'You can always delete what you post online.', false, 'Read the fourth sentence.', T),
      tf('easy', 'Digital footprints can affect your future.', true, 'Read the third sentence.', T),
      tf('easy', 'It is safe to share personal information with strangers.', false, 'Read the second sentence.'),
      tf('easy', 'Thinking before you post is important.', true, 'Read the last sentence.'),
      mc('medium', 'What becomes part of your digital footprint?', 'Everything you post online', ['Only your name', 'Only your passwords', 'Nothing'], 'Read the first sentence.'),
      mc('medium', 'What is difficult once something is online?', 'to remove it', ['to post it', 'to read it', 'to share it'], 'Read the fourth sentence.')
    ] },
  { id: 'L6', lesson: 6, concept: 'Assessment Corner B: Vocabulary (p 39 ex 2)',
    explain: 'Always keep your accounts secure by using strong passwords. Never share personal information with strangers. Your digital footprint shows what you do online. Good privacy settings help you protect your information. Use a strong password to protect your social media accounts.',
    variants: [
      fill('easy', 'Always keep your accounts ___ by using strong passwords.', 'secure', ['footprint', 'share'], 'Free from danger or risk.', T),
      fill('easy', 'Never ___ personal information with strangers.', 'share', ['secure', 'privacy'], 'A verb: give to others.', T),
      fill('easy', 'Your digital ___ shows what you do online.', 'footprint', ['password', 'privacy'], 'The path of your activities online.'),
      fill('medium', 'Good ___ settings help you protect your information.', 'privacy', ['footprint', 'share'], 'Being free from public attention.'),
      fill('medium', 'Use a strong ___ to protect your social media accounts.', 'password', ['secure', 'footprint'], 'A secret word or phrase.')
    ] },
  { id: 'L7', lesson: 6, concept: 'Assessment Corner C: Language, find the mistake (p 39 ex 3)',
    explain: '1. Emails are sent to my friends every day. 2. Passwords should be chosen well. 3. These trees are cut to build a new road. 4. Screen time should be limited by teenagers. 5. Is breakfast prepared by your mom every morning?',
    variants: [
      mc('easy', 'Find the mistake and correct it: “Emails sent to my friends every day.”', 'Emails are sent to my friends every day.', ['Emails sending to my friends every day.', 'Emails is sent to my friends every day.', 'Emails should sent to my friends every day.'], 'The present simple passive needs am / is / are.'),
      mc('easy', 'Find the mistake and correct it: “Passwords should been chosen well.”', 'Passwords should be chosen well.', ['Passwords should is chosen well.', 'Passwords should been choose well.', 'Passwords are should chosen well.'], 'Modal + be + past participle.'),
      mc('medium', 'Find the mistake and correct it: “These trees are cutting to build a new road.”', 'These trees are cut to build a new road.', ['These trees cut to build a new road.', 'These trees is cut to build a new road.', 'These trees are cutted to build a new road.'], 'The trees do not cut anything: passive.'),
      mc('medium', 'Find the mistake and correct it: “Screen time should limit by teenagers.”', 'Screen time should be limited by teenagers.', ['Screen time should be limit by teenagers.', 'Screen time is should limited by teenagers.', 'Screen time limited by teenagers.'], 'Modal + be + past participle.'),
      mc('medium', 'Find the mistake and correct it: “Does breakfast prepared by your mom every morning?”', 'Is breakfast prepared by your mom every morning?', ['Does breakfast be prepared by your mom every morning?', 'Do breakfast prepared by your mom every morning?', 'Is breakfast prepare by your mom every morning?'], 'A passive question starts with am / is / are.'),
      build('medium', ['Emails', 'are sent', 'to my friends', 'every day.'], ['send'], 'are + past participle.'),
      build('medium', ['Screen time', 'should be limited', 'by teenagers.'], ['limit'], 'should be + past participle.')
    ] },
  { id: 'L8', lesson: 6, boss: true, concept: 'The passive in the Assessment Corner (Boss)',
    explain: 'Emails are sent to my friends every day. Passwords should be chosen well. These trees are cut to build a new road. Screen time should be limited by teenagers. Is breakfast prepared by your mom every morning?',
    variants: [
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['Emails are sent to my friends every day.', 'Is breakfast prepared by your mom every morning?', 'Passwords should been chosen well.', 'Screen time should limit by teenagers.'], [0, 1], 'Check every verb after the modal and after is / are.')),
      boss(table('Is the sentence correct?', ['These trees are cut to build a new road.', 'Passwords should been chosen well.', 'Screen time should be limited by teenagers.', 'Emails sent to my friends every day.'], [0, 1, 0, 1], 'The passive: am / is / are or modal + be + past participle.')),
      boss(build('hard', ['Is breakfast', 'prepared', 'by your mom', 'every morning?'], ['Does'], 'A passive question starts with “is”.')),
      boss(fill('hard', 'These trees are ___ to build a new road.', 'cut', ['cutting', 'cuts'], 'Passive: are + past participle.')),
      boss(mc('hard', 'Which tip is written correctly in the passive?', 'Personal data should be kept private.', ['Personal data should keep private.', 'Personal data are should kept.', 'Personal data keep private.'], 'Modal + be + past participle.'))
    ] }
);
})();
