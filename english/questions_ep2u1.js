/* English · Prep 2 · Term 1 · Unit 1 "Gen Alpha" · ministry book "English Preparatory 2" (Student's Book), first term 2026/2027 (book pages 11-26)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Meet Gen Alpha (pp 14-15) · 2 Gen Alpha's Digital Life + present continuous (pp 16-17) · 3 The Digital Bridge (pp 18-19)
            4 Story Time: The Little Inventor, Chapter One (pp 20-21) · 5 Let's Talk (pp 22-23) · 6 Expressing Identity Online + Assessment Corner (pp 24-25)
   Start Smart (pp 11-12, a revision of last year) is asked as bonus ideas S1-S3 under lesson 1 (bonus never counts in the stars or in Daily 5).
   Idea letters (one per lesson): A, B, C, D, E, F (Start Smart: S).  Boss ideas: A5, B5, C5, D5, E5, F5.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a third timed (10-15 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep2u1 on branch images), english/assets/p2e_*.webp; tap picture dev6; fig 'photo'.
   Review notes:
   - Listening is not asked: the audio of lesson 2 (QR code, p 16 ex 2-3) has no printed text, so its true/false statements are not asked.
   - Open tasks are not asked: p 14 ex 1 and ex 5, p 15 (Think-Pair-Share), p 16 ex 1 and ex 5, p 17 ex 8 is asked only as word order,
     p 19 ex 5, p 20 ex 1, p 21 ex 5-6 and 5-8 (opinions), p 22 ex 2 (speaking), p 23 ex 3 (role-play), p 24 "Your Task" (write a blog),
     p 25 ex 1b (opinion), p 11 ex 1 (open dialog) and p 12 ex 5 (paragraph).
   - p 14 ex 2 "What does Gen Alpha rarely do?" is read from the text (rarely spends a day without using technology).
   - p 20 ex 2 "Why do children call Amal strange?" is read from the story: she loved to build things and her room was full of old toys, wires and machines.
   - p 21 ex 5-7 "Why did Amal ask for permission?" is read from the text: she wanted to use the internet safely (her digital responsibility).
   - p 23 ex 4: the three expressions (I get it, but / I understand, but / That's true, but) can fit gaps 1, 4 and 6 in any order,
     so only gaps 2, 3, 5, 7, 8 and 9 are asked.
   - p 12 ex 3 item 8 (the opposite of cheap: expensive and costly) has "a & b" as its answer, so it is not asked.
   - p 17 ex 9 (find the mistakes) is asked as "which sentence is correct?"; "plays ... next week" is wrong only because the book
     practises the present continuous for arrangements. */
(function () {
window.CHAPTER = { id: 'ep2u1', title: 'Gen Alpha' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });

window.IDEAS = [
  /* ---------- Lesson 1 · Meet Gen Alpha (pp 14-15) ---------- */
  { id: 'A1', lesson: 1, concept: 'Words: generation, screen time, emojis, trends (p 15 ex 4)',
    explain: 'generation: a group of people born around the same time. screen time: the amount of time spent looking at a screen. emojis: small digital images or icons used to express ideas or emotions in electronic communication. trends: popular new developments, often seen in digital content or social behavior.',
    variants: [
      { type: 'tap', diagram: 'dev6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: emojis.', answer: 'dvEmoji', hint: 'Small round faces that show feelings.' },
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'A group of people born around the same time.', answer: 'generation', choices: ['trend', 'balance', 'emoji'], hint: 'Gen Alpha is one of these.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: '___ is the amount of time spent looking at a screen.', options: ['Screen time', 'Balance', 'A trend'], answer: 0, hint: 'Time + the thing you look at.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Small digital images used to express emotions are called ___.', options: ['emojis', 'trends', 'generations'], answer: 0, hint: 'You send them in a chat.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Popular new developments, often seen in digital content.', answer: 'trends', choices: ['emojis', 'balance', 'screen time'], hint: 'Many people follow them for a short time.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left: ['generation', 'screen time', 'emojis', 'trends'], right: ['a group of people born around the same time', 'the amount of time spent looking at a screen', 'small images used to show feelings', 'popular new developments'], answer: [0, 1, 2, 3], hint: 'Start with the word you know best.' }
    ] },
  { id: 'A2', lesson: 1, concept: 'Words: digital natives, balance (p 15 ex 4)',
    explain: 'digital natives: individuals who have grown up with technology, such as computers, the internet, and mobile devices. balance: a situation in which different things are of equal or proper weight or amount.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which word means “people who have grown up with technology”?', options: ['digital natives', 'trends', 'emojis', 'generations'], answer: 0, hint: 'They are “native” to the world of devices.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_balance', 'A level scale with a phone on one side and a ball on the other'), mode: 'normal', level: 'easy', q: 'Try to find a ___ between online activities and real life.', options: ['balance', 'trend', 'generation'], answer: 0, hint: 'Both sides are equal.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A situation in which different things are of equal or proper weight or amount.', answer: 'balance', choices: ['trends', 'emojis', 'generation'], hint: 'A scale that does not lean.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_kids_tech', 'Two children on a rug, each holding a tablet'), mode: 'normal', level: 'medium', q: 'Gen Alpha are ___ because they grow up using technology.', options: ['digital natives', 'screen times', 'balances'], answer: 0, hint: 'They learn to use it from a very young age.' }
    ] },
  { id: 'A3', lesson: 1, concept: 'Reading: Gen Alpha, the young digital natives (p 14 ex 2)',
    explain: 'Gen Alpha were born from around 2010 to the mid-2020s. They learn to use technology before they can read, create short videos, share memes and send emojis. Gen Alpha rarely spends a day without using technology.',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'Gen Alpha were born from around 2010 to the mid-2020s.', answer: 0, hint: 'Read the first sentence of the text.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'Gen Alpha usually learn to use technology after they can read.', answer: 1, hint: 'Read the sentence about digital natives.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What does Gen Alpha rarely do?', options: ['spend a day without using technology', 'use social media', 'create short videos', 'share memes'], answer: 0, hint: 'Find the word “rarely” in paragraph 3.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Why do Gen Alpha children use social media?', options: ['To learn about the world and connect with others.', 'To limit their screen time.', 'To stop sending emojis.', 'To avoid their friends.'], answer: 0, hint: 'Read the first sentence of paragraph 2.' },
      { type: 'mc', fig: 'photo', pic: ph('p2e_emoji_chat', 'A boy with a phone and small floating faces'), mode: 'normal', level: 'medium', q: 'How does Gen Alpha express their feelings online?', options: ['They share memes and send emojis.', 'They write long letters.', 'They draw on paper.', 'They phone their friends.'], answer: 0, hint: 'Find “instead of words” in paragraph 2.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'According to the passage, why is Gen Alpha called “digital natives”?', options: ['They learn to use technology before they can read.', 'They live in a digital country.', 'They were born in the year 2020.', 'They make new devices.'], answer: 0, hint: 'Look at the sentence after “because”.' },
      { type: 'mc', fig: 'photo', pic: ph('p2e_screen_time', 'A boy with a tablet and his mother beside him'), mode: 'normal', level: 'medium', q: 'What are parents currently trying to balance for Gen Alpha regarding technology?', options: ['Limiting screen time while encouraging useful digital skills.', 'Buying more devices while keeping them cheap.', 'Stopping all technology forever.', 'Teaching only reading and writing.'], answer: 0, hint: 'Read paragraph 3, the sentence with “while also”.' }
    ] },
  { id: 'A4', lesson: 1, concept: 'Main idea and the Reading Tip (p 14)',
    explain: 'Reading Tips: to identify the main idea of a text, read fast, look for big clues and pay attention to the title, headings, and the first and last sentences of paragraphs.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What is the main idea of the text “Gen Alpha: The Young Digital Natives”?', options: ['Gen Alpha is a young digital generation that is changing how we live and communicate.', 'Parents must stop children from using social media.', 'Memes are better than emojis.', 'Gen Alpha was born before the year 2000.'], answer: 0, hint: 'Which sentence matches the title?' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which tip helps you find the main idea of a text?', options: ['Pay attention to the title, headings, and the first and last sentences.', 'Count all the words in the text.', 'Look only at the pictures.', 'Read only the middle of the text.'], answer: 0, hint: 'Look at the “Reading Tips” box.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'To find the main idea, read the title and the first and ___ sentences of the paragraphs.', options: ['last', 'longest', 'middle'], answer: 0, hint: 'The first and the other end.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'To identify the main idea, look for big ___ and read fast.', options: ['clues', 'words', 'pictures'], answer: 0, hint: 'Think of a detective.' }
    ] },
  { id: 'A5', lesson: 1, boss: true, concept: 'Gen Alpha (Boss)',
    explain: 'Gen Alpha create short videos, share memes, send emojis and use digital tools to create their identity. They always look for new ways to express themselves.',
    variants: [
      { type: 'multi', mode: 'boss', level: 'hard', q: 'Which things does Gen Alpha do online? Choose all the correct answers.', options: ['create short videos', 'share memes', 'send emojis', 'write letters with a pen'], answer: [0, 1, 2], hint: 'Read paragraphs 1 and 2.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Gen Alpha', 'rarely spends', 'a day', 'without technology.'], extra: ['often spends'], hint: 'rarely = almost never.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'Gen Alpha always looks for new ways to ___ themselves.', options: ['express', 'limit', 'balance'], answer: 0, hint: 'Show who you are.' },
      { type: 'tf', mode: 'boss', level: 'hard', q: 'Gen Alpha uses digital tools to create their identity in the modern world.', answer: 0, hint: 'Read the last paragraph.' }
    ] },

  /* ---------- Lesson 2 · Gen Alpha's Digital Life (pp 16-17) ---------- */
  { id: 'B1', lesson: 2, concept: 'Complete with balance, limit, emojis (p 16 ex 4) and talking about screen time (p 16)',
    explain: 'Leila tries hard to balance her work with her personal life. You should limit your screen time. Some emojis express our feelings.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Some ___ express our feelings.', options: ['emojis', 'balance', 'limit'], answer: 0, hint: 'Little faces in a chat.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'You should ___ your screen time. It’s good for you.', options: ['limit', 'emojis', 'balance'], answer: 0, hint: 'Keep it small.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Leila tries hard to ___ her work with her personal life.', options: ['balance', 'limit', 'emojis'], answer: 0, hint: 'Work on one side and life on the other, equal.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which answer fits the question “How much screen time do you usually have each day?”', options: ['I spend more than 8 hours using technology devices.', 'I have a smartphone.', 'I like watching videos.', 'I use it for my homework.'], answer: 0, hint: 'The question is about “how much time”.' }
    ] },
  { id: 'B2', lesson: 2, concept: 'The present continuous form (p 17 ex 6-7)',
    explain: 'Subject + am/is/are + verb + ing. I am not watching TV now. The baby is sleeping. The students are studying now. Look! The birds are flying in the sky. He is writing his posts in English now. Now, they are doing a new project. Many children are reading in the library. Nader is volunteering to help his classmates today.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('p2e_baby_sleep', 'A baby in a cot'), mode: 'timed', seconds: 15, level: 'easy', q: 'The baby is ___.', options: ['sleeping', 'sleep', 'sleeps'], answer: 0, hint: 'After “is” we use verb + ing.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_birds_fly', 'Birds in a blue sky'), mode: 'timed', seconds: 15, level: 'easy', q: 'Look! The birds ___ in the sky.', options: ['are flying', 'is flying', 'flies'], answer: 0, hint: 'Many birds: are + verb + ing.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_students_study', 'Students at their desks in a classroom'), mode: 'normal', level: 'easy', q: 'The students ___ now.', options: ['are studying', 'is studying', 'studies'], answer: 0, hint: '“now” = happening right now.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'I am not ___ TV now.', options: ['watching', 'watch', 'watches'], answer: 0, hint: 'am not + verb + ing.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_kids_read', 'Children at tables in a library'), mode: 'normal', level: 'medium', q: 'Look! Many children ___ in the library.', options: ['are reading', 'is reading', 'reads'], answer: 0, hint: 'Many children = they.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'He ___ his posts in English now.', options: ['is writing', 'writes', 'are writing'], answer: 0, hint: 'He + is + verb + ing.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Now, they ___ a new project on how to use the internet safely.', options: ['are doing', 'is doing', 'does'], answer: 0, hint: 'they + are + verb + ing.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_volunteer', 'A boy helps a classmate carry books'), mode: 'normal', level: 'medium', q: 'Nader ___ to help his classmates today.', options: ['is volunteering', 'volunteers', 'are volunteering'], answer: 0, hint: 'Nader = he; “today” = a temporary action.' }
    ] },
  { id: 'B3', lesson: 2, concept: 'Uses of the present continuous: now, temporary, future arrangements (p 17 Tip)',
    explain: 'We use the present continuous to talk about actions happening right now, temporary actions and future arrangements. Rule: Subject + am/is/are + verb + ing + future time expression. Example: I am traveling to Luxor tomorrow at 9 p.m. Time adverbs: now, at the moment, today, this week, right now, next (month).',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which time word goes with the present continuous?', options: ['now', 'yesterday', 'last week', 'ago'], answer: 0, hint: 'The action is happening at this moment.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Rule: Subject + am/is/are + verb + ___.', options: ['ing', 'ed', 's'], answer: 0, hint: 'sleep → sleeping.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“I am traveling to Luxor tomorrow at 9 p.m.” talks about …', options: ['a future arrangement', 'an action happening now', 'a daily habit', 'a past action'], answer: 0, hint: 'Look at the time expression “tomorrow”.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which time expression shows a future arrangement?', options: ['next Monday', 'right now', 'at the moment', 'now'], answer: 0, hint: 'The other three mean “this moment”.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_ship_sail', 'A big white ship on the Nile'), mode: 'normal', level: 'medium', q: 'The ship ___ on Monday next week. It is arranged.', options: ['is sailing', 'sailed', 'sail'], answer: 0, hint: 'An arranged plan: is + verb + ing.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Which time words go with the present continuous? Choose all the correct answers.', options: ['now', 'at the moment', 'right now', 'yesterday'], answer: [0, 1, 2], hint: 'Look at the list of time adverbs in the Tip.' }
    ] },
  { id: 'B4', lesson: 2, concept: 'Write sentences using the correct tense (p 17 ex 8)',
    explain: 'They are going to school now. I am not watching TV at the moment. He is playing football next Friday. We are studying English this week. Are you eating breakfast now?',
    variants: [
      { type: 'build', style: 'sentence', mode: 'normal', level: 'easy', q: 'Put the words in order.', parts: ['They', 'are going', 'to school', 'now.'], extra: ['goes'], hint: 'They + are + verb + ing.' },
      { type: 'build', style: 'sentence', mode: 'normal', level: 'medium', q: 'Put the words in order.', parts: ['I', 'am not', 'watching TV', 'at the moment.'], extra: ['do not'], hint: 'I + am not + verb + ing.' },
      { type: 'build', style: 'sentence', mode: 'normal', level: 'medium', q: 'Put the words in order.', parts: ['We', 'are studying', 'English', 'this week.'], extra: ['studies'], hint: 'We + are + verb + ing.' },
      { type: 'build', style: 'sentence', mode: 'normal', level: 'medium', q: 'Put the words in order.', parts: ['He', 'is playing', 'football', 'next Friday.'], extra: ['plays'], hint: 'He + is + verb + ing; “next Friday” is an arrangement.' },
      { type: 'build', style: 'sentence', mode: 'normal', level: 'medium', q: 'Put the words in order.', parts: ['Are', 'you', 'eating', 'breakfast', 'now?'], extra: ['do'], hint: 'A question: Are + you + verb + ing.' }
    ] },
  { id: 'B5', lesson: 2, boss: true, concept: 'Present continuous: now or arrangement (Boss; p 17 ex 9, p 25 ex 3)',
    explain: 'He is playing online games next week. Rahma is eating apples at the moment. Ali isn’t visiting his cousins at this moment. Listen! The children are singing in their room. Heba is using social media now. Right now, Ahmed is watching short videos. Look! They are sharing memes. I am doing my homework online at the moment. I am visiting my grandma next Monday.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Which sentence uses the present continuous for a future arrangement?', options: ['He is playing online games next week.', 'He plays online games next week.', 'He playing online games next week.', 'He are playing online games next week.'], answer: 0, hint: 'An arrangement: is + verb + ing + next week.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Rahma ___ apples at the moment.', options: ['is eating', 'eats', 'eat', 'are eating'], answer: 0, hint: 'Look at “at the moment”.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Ali ___ his cousins at this moment.', options: ['isn’t visiting', 'doesn’t visit', 'don’t visit', 'aren’t visiting'], answer: 0, hint: 'Ali = he; “at this moment” = now.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Listen! The children ___ in their room.', options: ['are singing', 'sing', 'is singing', 'sings'], answer: 0, hint: 'Listen! = it is happening now.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Heba ___ social media now.', options: ['is using', 'used', 'uses'], answer: 0, hint: 'Look at the time word “now”.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'I ___ my grandma next Monday.', options: ['am visiting', 'visit', 'visited'], answer: 0, hint: 'next Monday = an arrangement; I + am.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Is the verb correct?', poc: 'Sentence', cols: ['correct', 'wrong'], items: ['She is reading now.', 'They is sleeping now.', 'I am not watching TV.', 'He are writing a post.'], answer: [0, 1, 0, 1], hint: 'I → am · he/she → is · they/we/you → are.' }
    ] },

  /* ---------- Lesson 3 · The Digital Bridge (pp 18-19) ---------- */
  { id: 'C1', lesson: 3, concept: 'Words: connect, include, in common, far apart, smartphones (p 18-19 ex 4)',
    explain: 'connect: to join or link with someone or something. include: to be part of something. in common: having similar ideas and interests. far apart: being in distant places.',
    variants: [
      { type: 'tap', diagram: 'dev6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: smartphone.', answer: 'dvPhone', hint: 'A small screen you hold in your hand to call and chat.' },
      { type: 'tap', diagram: 'dev6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: laptop.', answer: 'dvLaptop', hint: 'A computer you can carry; it opens like a book.' },
      { type: 'tap', diagram: 'dev6', mode: 'normal', level: 'easy', q: 'Tap: tablet.', answer: 'dvTablet', hint: 'A flat screen bigger than a phone.' },
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'To join or link with someone or something.', answer: 'connect', choices: ['include', 'limit', 'balance'], hint: 'Social media helps us do this with friends.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'To ___ is to be part of something.', options: ['include', 'connect', 'limit'], answer: 0, hint: 'Gen Z ___ people born between 1997 and 2012.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Having similar ideas and interests.', answer: 'in common', choices: ['far apart', 'in order', 'on time'], hint: 'Two generations that “share” things.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Being in distant places.', answer: 'far apart', choices: ['in common', 'close by', 'in front'], hint: 'Two cities on opposite sides.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left: ['connect', 'include', 'in common', 'far apart'], right: ['to join or link with someone', 'to be part of something', 'having similar ideas and interests', 'being in distant places'], answer: [0, 1, 2, 3], hint: 'Start with “connect”.' }
    ] },
  { id: 'C2', lesson: 3, concept: 'Reading: the Gen Z-Alpha bridge (p 18 ex 3)',
    explain: 'Gen Z includes people born between 1997 and 2012. Gen Alpha includes children born from 2010 till now. They both use smartphones, tablets and computers every day. They like watching videos on YouTube, using apps and playing online games.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'When were Gen Z people born?', options: ['1997 to 2012', '2000 to 2020', '1990 to 2000', '2010 to 2025'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('p2e_family_devices', 'A teenage boy and a younger girl with a laptop, a tablet and a phone'), mode: 'normal', level: 'easy', q: 'What do Gen Z and Gen Alpha both enjoy?', options: ['Using digital devices and apps', 'Riding bikes', 'Reading newspapers', 'Playing only board games'], answer: 0, hint: 'Read paragraph 2.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the passage mostly about?', options: ['Digital trends connecting Gen Z and Gen Alpha', 'Playing sports', 'Traveling to different countries', 'How to use a computer'], answer: 0, hint: 'Look at the title.' },
      { type: 'mc', fig: 'photo', pic: ph('p2e_recycle', 'Three children put bottles into a recycling bin'), mode: 'normal', level: 'medium', q: 'What do these generations care about?', options: ['The environment and fairness', 'Only video games', 'Pets and animals', 'Nothing at all'], answer: 0, hint: 'Read paragraph 3.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Both generations use smartphones, tablets, and ___ every day.', options: ['computers', 'newspapers', 'bikes'], answer: 0, hint: 'Read the first sentence of paragraph 2.' }
    ] },
  { id: 'C3', lesson: 3, concept: 'Reading details: connect, trends, understand each other (p 18)',
    explain: 'Social media and online games help them connect, learn, and have fun with others, even if they live far apart. Short videos, emojis, and memes are popular with both groups. Technology helps them understand each other.',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'Gen Z is older than Gen Alpha.', answer: 0, hint: 'Compare the years of birth.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'Gen Z and Gen Alpha speak the same digital language.', answer: 0, hint: 'Read the last paragraph.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_video_call', 'A girl waves at a laptop screen that shows her friend'), mode: 'normal', level: 'medium', q: 'Social media helps them ___ with others, even if they live far apart.', options: ['connect', 'include', 'limit'], answer: 0, hint: 'Join or link.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_online_game', 'Two children with game controllers on a sofa'), mode: 'normal', level: 'medium', q: 'They like watching videos, using apps and playing online ___.', options: ['games', 'sports', 'books'], answer: 0, hint: 'Read paragraph 2.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What helps Gen Z and Gen Alpha understand each other?', options: ['Technology', 'Newspapers', 'Long distances', 'Different languages'], answer: 0, hint: 'Read the last sentence.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which digital trends are popular with both groups?', options: ['Short videos, emojis and memes', 'Letters and postcards', 'Radio and newspapers', 'Board games'], answer: 0, hint: 'Read the first sentence of paragraph 3.' }
    ] },
  { id: 'C4', lesson: 3, concept: 'Gen Z and Gen Alpha: things in common',
    explain: 'They are different ages but have some important things in common: they are growing up in a digital world. Technology helps them work together to make the world a better place.',
    variants: [
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Gen Z and Gen Alpha have nothing in common.', answer: 1, hint: 'Read “Even though they are different ages …”.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Both generations are growing up in a digital world.', answer: 0, hint: 'Read the end of paragraph 1.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which sentence is true?', options: ['Gen Alpha includes children born from 2010 till now.', 'Gen Alpha includes people born between 1997 and 2012.', 'Gen Z includes children born from 2010 till now.', 'Gen Z and Gen Alpha were born in the same year.'], answer: 0, hint: 'Check the years in paragraph 1.' }
    ] },
  { id: 'C5', lesson: 3, boss: true, concept: 'The Digital Bridge (Boss)',
    explain: 'Gen Z includes people born between 1997 and 2012. Both generations use the same digital language. They like videos, apps and online games. Many of them care about the environment, being kind and treating people with fairness.',
    variants: [
      { type: 'multi', mode: 'boss', level: 'hard', q: 'What do both generations like? Choose all the correct answers.', options: ['watching videos on YouTube', 'using apps', 'playing online games', 'reading newspapers'], answer: [0, 1, 2], hint: 'Read the second sentence of paragraph 2.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'Gen Z ___ people born between 1997 and 2012.', options: ['includes', 'include', 'including'], answer: 0, hint: 'Gen Z = it (one generation).' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Both generations', 'speak', 'the same', 'digital language.'], extra: ['speaks'], hint: 'Both generations = they.' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'What do many Gen Z and Gen Alpha kids care about? Choose all the correct answers.', options: ['the environment', 'being kind', 'treating people with fairness', 'being far apart'], answer: [0, 1, 2], hint: 'Read paragraph 3.' }
    ] },

  /* ---------- Lesson 4 · Story Time: The Little Inventor (pp 20-21) ---------- */
  { id: 'D1', lesson: 4, concept: 'Words: identity, passionate, permission, curious, fair, special (p 21 ex 3)',
    explain: 'identity: this is who you are. passionate: very strong feeling or excitement about something. permission: being allowed to do something. curious: wanting to know or learn something. fair: an event when people gather to show something. special: different from others in a good way.',
    variants: [
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'Wanting to know or learn something.', answer: 'curious', choices: ['special', 'fair', 'passionate'], hint: 'Amal was this kind of girl.' },
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'Being allowed to do something.', answer: 'permission', choices: ['identity', 'passionate', 'curious'], hint: 'Amal asked for it before downloading.' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'This is who you are.', answer: 'identity', choices: ['permission', 'fair', 'special'], hint: 'What makes you you.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'An event when people gather to show something.', answer: 'fair', choices: ['identity', 'permission', 'curious'], hint: 'The “Creative” one in the story.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Very strong feeling or excitement about something.', answer: 'passionate', choices: ['special', 'curious', 'annoyed'], hint: 'Each child presented something they felt like this about.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left: ['identity', 'passionate', 'permission', 'curious', 'fair', 'special'], right: ['this is who you are', 'very strong feeling about something', 'being allowed to do something', 'wanting to know or learn something', 'an event to show things', 'different from others in a good way'], answer: [0, 1, 2, 3, 4, 5], hint: 'Do the easiest word first.' }
    ] },
  { id: 'D2', lesson: 4, concept: 'Story Chapter One: Amal and the children (p 20 ex 2, p 21 ex 5-1)',
    explain: 'In a village, there lived a curious girl named Amal. Amal loved to build things. Her room was full of old toys, wires, and little machines she had created. Sometimes, the other children annoyed her and said, “You are strange.”',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('p2e_amal_build', 'A girl builds a small machine in a room full of toys and wires'), mode: 'normal', level: 'easy', q: 'Amal was ___.', options: ['curious', 'lazy', 'shy', 'weak'], answer: 0, hint: 'Read the first sentence of the story.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What kind of things did Amal like to build?', options: ['Toys, wires and little machines', 'Houses and bridges', 'Cars and ships', 'Cakes and sandwiches'], answer: 0, hint: 'Read about her room.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why do the children call Amal “strange”?', options: ['She loves building things and her room is full of old toys, wires and machines.', 'She is lazy at school.', 'She never talks to anybody.', 'She is afraid of the fair.'], answer: 0, hint: 'Read paragraph 1 again.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What did Amal’s parents always tell her?', options: ['Your identity is what makes you special. Never be afraid to express who you are.', 'Stay in your room all day.', 'Do not build anything.', 'Be like the other children.'], answer: 0, hint: 'Read paragraph 2.' }
    ] },
  { id: 'D3', lesson: 4, concept: 'The Creative Fair and the talking robot (p 20)',
    explain: 'One day, the teacher announced a “Creative Fair”. Each child had to present something they were passionate about. Amal decided to build a talking robot! She was excited but also worried. Her best friend, Yara, encouraged her.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('p2e_fair', 'A school hall with tables of handmade projects'), mode: 'normal', level: 'easy', q: 'What was the “Creative Fair” about?', options: ['Each child presented something they were passionate about.', 'Children played football.', 'Children took a spelling test.', 'The teacher sold books.'], answer: 0, hint: 'Read paragraph 3.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_robot', 'A small toy robot on a workbench'), mode: 'normal', level: 'easy', q: 'Amal decided to build a talking ___.', options: ['robot', 'house', 'cake'], answer: 0, hint: 'A machine that can speak.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How did Amal feel when she thought other children laughed at her?', options: ['Worried', 'Angry', 'Bored', 'Sleepy'], answer: 0, hint: 'Find her thought: “What if others laugh at me again?”' },
      { type: 'mc', fig: 'photo', pic: ph('p2e_yara', 'A girl gives a thumbs up to her friend who holds a small robot'), mode: 'normal', level: 'medium', q: 'How did Yara help Amal feel better?', options: ['She encouraged her to be herself.', 'She laughed at her.', 'She built the robot for her.', 'She told the teacher.'], answer: 0, hint: 'Read what Yara said.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which is Amal’s best friend?', options: ['Yara', 'Heba', 'Nour', 'Salma'], answer: 0, hint: 'Read paragraph 4.' }
    ] },
  { id: 'D4', lesson: 4, concept: 'Choose the correct answer (p 21 ex 4) and staying safe online',
    explain: 'Amal was curious. Amal’s parents always advised her to express herself. Yara encouraged Amal to be herself. Amal asked for permission before downloading anything. She used the internet safely, remembering her digital responsibility, and never shared her personal information.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Yara ___ Amal to be herself.', options: ['encouraged', 'shared', 'warned', 'believed'], answer: 0, hint: 'She gave Amal courage.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Amal’s parents always advised her to ___ herself.', options: ['express', 'tease', 'punish', 'face'], answer: 0, hint: 'Show who you are.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Amal asked ___ permission before downloading anything.', options: ['for', 'on', 'in', 'at'], answer: 0, hint: 'We “ask for” something.' },
      { type: 'mc', fig: 'photo', pic: ph('p2e_permission', 'A girl at a laptop looks at her father beside her'), mode: 'normal', level: 'medium', q: 'Why did Amal ask for permission before downloading anything?', options: ['To use the internet safely.', 'Because she was lazy.', 'Because she had no computer.', 'To win the fair.'], answer: 0, hint: 'Read the last paragraph: her digital responsibility.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What steps did Amal take to stay safe online? Choose all the correct answers.', options: ['She asked for permission before downloading anything.', 'She never shared her personal information.', 'She shared her address with new friends.', 'She downloaded anything she liked.'], answer: [0, 1], hint: 'Read the last paragraph.' }
    ] },
  { id: 'D5', lesson: 4, boss: true, concept: 'The Little Inventor (Boss)',
    explain: 'Amal was curious and loved to build things. Her best friend Yara encouraged her. She used the internet safely.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Amal', 'asked for permission', 'before', 'downloading anything.'], extra: ['asks'], hint: 'Amal + asked …' },
      { type: 'tf', mode: 'boss', level: 'hard', q: 'Amal was excited but also worried about the Creative Fair.', answer: 0, hint: 'Read paragraph 3.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Which words describe Amal best?', options: ['curious and creative', 'lazy and shy', 'angry and weak', 'bored and sleepy'], answer: 0, hint: 'Think about what she loved to do.' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'What did the other children do? Choose all the correct answers.', options: ['They annoyed Amal.', 'They called her strange.', 'They built the robot.', 'They asked for permission.'], answer: [0, 1], hint: 'Read paragraph 1.' }
    ] },

  /* ---------- Lesson 5 · Let's Talk (pp 22-23) ---------- */
  { id: 'E1', lesson: 5, concept: 'Finding Balance, an interview about digital habits (p 22 ex 1)',
    explain: 'Saja is a 14-year-old student. She has around 5 to 6 hours of screen time, including homework. She uses her smartphone for doing homework, researching, chatting, and sometimes watching memes or short videos.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('p2e_podcast', 'A girl and a woman with microphones in a studio'), mode: 'normal', level: 'easy', q: 'How old is Saja?', options: ['14', '10', '12', '16'], answer: 0, hint: 'Read what the host says.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How does Saja describe her daily screen time?', options: ['Around 5 to 6 hours, including homework.', 'Less than one hour.', 'More than 10 hours.', 'No screen time at all.'], answer: 0, hint: 'Read Saja’s first long answer.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_homework', 'A girl does homework on a tablet at her desk'), mode: 'normal', level: 'easy', q: 'Saja uses her smartphone for doing her homework and ___.', options: ['researching', 'driving', 'cooking'], answer: 0, hint: 'Finding information.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What does Saja think about emojis and memes?', options: ['They can be funny and creative.', 'They are boring.', 'They are dangerous.', 'They are not important.'], answer: 0, hint: 'Read her answer to the host’s fourth question.' }
    ] },
  { id: 'E2', lesson: 5, concept: 'Saja’s tips to find a balance (p 22 ex 1)',
    explain: 'Saja puts her phone away during meals. She thinks we should limit screen time before bed. She also tries to spend more time outside with friends or do sports. Her tip: “Just be careful! It’s okay to enjoy your screen, but don’t let it control you.”',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('p2e_phone_away', 'A family eats lunch; a phone lies face down in a basket'), mode: 'timed', seconds: 15, level: 'easy', q: 'Saja puts her phone away during ___.', options: ['meals', 'sports', 'lessons'], answer: 0, hint: 'Breakfast, lunch and dinner.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Saja thinks we should limit screen time before ___.', options: ['bed', 'school', 'lunch'], answer: 0, hint: 'Night time.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_football', 'Boys play football on a field'), mode: 'normal', level: 'medium', q: 'Saja tries to spend more time outside with friends or do ___.', options: ['sports', 'homework', 'shopping'], answer: 0, hint: 'Things like football.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is Saja’s final tip for other students?', options: ['Enjoy your screen, but don’t let it control you.', 'Never use a screen.', 'Use your phone all day.', 'Delete all your apps.'], answer: 0, hint: 'Read her last answer.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which is one of Saja’s ways to find a balance?', options: ['She puts her phone away during meals.', 'She watches memes at night.', 'She plays on her phone at school.', 'She stays inside all day.'], answer: 0, hint: 'Read her answer about balance.' }
    ] },
  { id: 'E3', lesson: 5, concept: 'Giving opinions and polite disagreement (p 22 Conversation Tip, p 23 Real Talk Tip)',
    explain: 'Use expressions like “In my opinion,” “I think,” and “For example” to explain your ideas clearly. Use polite disagreement: “I think …”, “That’s true, but in my opinion …”, “I understand, but I prefer …”.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which expression gives an example?', options: ['For example', 'In my opinion', 'I think', 'But'], answer: 0, hint: 'Example: “For example, I stop using my phone one hour before I sleep.”' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'In my ___, we should limit screen time before bed.', options: ['opinion', 'balance', 'trend'], answer: 0, hint: 'Your idea or view.' },
      { type: 'mc', fig: 'photo', pic: ph('p2e_debate', 'Two friends talk on a bench; one raises a hand'), mode: 'normal', level: 'medium', q: 'Which phrase is a polite disagreement?', options: ['That’s true, but in my opinion …', 'You are wrong!', 'I don’t care.', 'Be quiet.'], answer: 0, hint: 'Look at the “Real Talk Tip”.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Student B: That’s true, ___ too much time on smartphones can be unhealthy.', options: ['but', 'so', 'because'], answer: 0, hint: 'It shows a different idea.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Student A says, “I think our screen time is fine.” Which reply is polite?', options: ['I understand, but I prefer to enjoy life offline too.', 'That is silly.', 'No way!', 'Stop talking.'], answer: 0, hint: 'Choose the reply that listens first.' }
    ] },
  { id: 'E4', lesson: 5, concept: 'Target Vocabulary dialog: smartphone, generation, balance, connect, digital habits, trends (p 23 ex 4)',
    explain: 'Zeinab: … don’t you think that’s too much use of your smartphone? Lujain: Our generation grew up with phones and tablets. Zeinab: … we still need balance. Lujain: … it’s also how I connect with people. Zeinab: I just think we should build better digital habits. Lujain: Some trends online are fun.',
    variants: [
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Don’t you think that’s too much use of your ___?', options: ['smartphone', 'balance', 'trends'], answer: 0, hint: 'Lujain uses it to watch videos and send memes.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'We’re digital natives. Our ___ grew up with phones and tablets.', options: ['generation', 'balance', 'habit'], answer: 0, hint: 'A group born around the same time.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We still need ___. Too much screen time isn’t good for our health.', options: ['balance', 'trends', 'smartphone'], answer: 0, hint: 'Not too much, not too little.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'It’s also how I ___ with people. I don’t want to feel left out.', options: ['connect', 'balance', 'limit'], answer: 0, hint: 'Join or link.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We should build better ___, like putting the phone away during meals.', options: ['digital habits', 'trends', 'generations'], answer: 0, hint: 'Things we do again and again with devices.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Some ___ online are fun, but we also need real-life time together.', options: ['trends', 'balances', 'generation'], answer: 0, hint: 'Popular new things.' }
    ] },
  { id: 'E5', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'Saja talks about her screen time, her smartphone use and how she finds a balance. Use polite disagreement to give your opinion.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', q: 'What does Saja use her smartphone for?', options: ['Homework, researching, chatting and watching memes or short videos', 'Only playing games', 'Only making phone calls', 'Driving a car'], answer: 0, hint: 'Read her second answer.' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'How does Saja try to find a balance? Choose all the correct answers.', options: ['She puts her phone away during meals.', 'She limits screen time before bed.', 'She spends more time outside with friends or does sports.', 'She uses her phone all night.'], answer: [0, 1, 2], hint: 'Read her answer about balance.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['I understand,', 'but', 'I prefer', 'to enjoy life offline.'], extra: ['and'], hint: 'A polite disagreement starts with “I understand”.' },
      { type: 'tf', mode: 'boss', level: 'hard', q: 'Saja says that we should never enjoy our screens.', answer: 1, hint: 'Read her last sentence.' }
    ] },

  /* ---------- Lesson 6 · Expressing Identity Online (pp 24-25) ---------- */
  { id: 'F1', lesson: 6, concept: 'Blog: complete with a suitable word (p 24 Writing, gaps 1-5)',
    explain: 'How wonderful the generation of today is! Gen Alpha refers to children born around 2010. They are true digital natives because they grow up using technology from a very young age. They follow the latest trends like watching short videos, using emojis, and playing online games. They spend a lot of screen time on their smartphones, tablets, and computers.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'They are true ___ natives because they grow up using technology.', options: ['digital', 'screen', 'balance'], answer: 0, hint: 'Technology = ___.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_trend_video', 'A girl films a short video with a phone on a tripod'), mode: 'timed', seconds: 15, level: 'easy', q: 'They follow the latest ___ like watching short videos.', options: ['trends', 'balance', 'screen time'], answer: 0, hint: 'Popular new things.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'They like watching short videos, using ___, and playing online games.', options: ['emojis', 'balance', 'generation'], answer: 0, hint: 'Little faces in chats.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'They spend a lot of ___ on their smartphones, tablets, and computers.', options: ['screen time', 'trends', 'balance'], answer: 0, hint: 'The hours they look at screens.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'They spend a lot of screen time on their ___, tablets, and computers.', options: ['smartphones', 'emojis', 'trends'], answer: 0, hint: 'A phone that works like a small computer.' }
    ] },
  { id: 'F2', lesson: 6, concept: 'Blog: complete with a suitable word (p 24 Writing, gaps 6-9)',
    explain: 'This makes them connect with others and learn new things. Many Gen Alpha kids have things in common with Generation Z, like caring about the environment and using technology in daily life. They are learning to find a balance between using screens and enjoying real-world activities.',
    variants: [
      { type: 'fill', mode: 'normal', level: 'easy', q: 'This makes them ___ with others and learn new things.', options: ['connect', 'include', 'balance'], answer: 0, hint: 'After “makes them” we use the base verb.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Many Gen Alpha kids have things ___ with Generation Z.', options: ['in common', 'far apart', 'in order'], answer: 0, hint: 'Similar ideas and interests.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_balance', 'A level scale with a phone on one side and a ball on the other'), mode: 'normal', level: 'medium', q: 'They are learning to find a ___ between using screens and enjoying real-world activities.', options: ['balance', 'trend', 'emoji'], answer: 0, hint: 'Both sides are equal.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Gen Alpha and Generation Z have nothing in common.', answer: 1, hint: 'Read the sentence with “in common”.' }
    ] },
  { id: 'F3', lesson: 6, concept: 'What is a blog? (p 24 Tip)',
    explain: 'A blog is like an online journal or website where someone writes regularly about a topic. A person who writes a blog is called a blogger. Blogs often include photos, links, and even videos.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('p2e_blogger', 'A girl types on a laptop at a tidy desk'), mode: 'timed', seconds: 15, level: 'easy', q: 'A person who writes a blog is called a ___.', options: ['blogger', 'reader', 'teacher'], answer: 0, hint: 'blog + -er.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'A blog is like an online journal.', answer: 0, hint: 'Read the Tip.' },
      { type: 'fill', fig: 'photo', pic: ph('p2e_blog_page', 'A laptop showing a web page with a big photo box and grey bars'), mode: 'normal', level: 'medium', q: 'Blogs often include photos, links, and even ___.', options: ['videos', 'recipes', 'shoes'], answer: 0, hint: 'Moving pictures.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which sentence about blogs is true?', options: ['Someone writes on a blog regularly about a topic.', 'A blog is written only once.', 'A blog never has photos.', 'Only teachers write blogs.'], answer: 0, hint: 'Read the Tip again.' }
    ] },
  { id: 'F4', lesson: 6, concept: 'Assessment Corner: reading, vocabulary and language (p 25)',
    explain: 'Gen Alpha spends a lot of time online. They like watching videos, creating content, and chatting with friends. digital native: someone who grows up using technology. trend: a popular new idea or style. emoji: a small icon or image to show feelings online. connect: join or link with someone. screen time: the amount of time spent using a device.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What things does Gen Alpha like doing online? Choose all the correct answers.', options: ['watching videos', 'creating content', 'chatting with friends', 'climbing mountains'], answer: [0, 1, 2], hint: 'Read the second sentence of the text.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Heba ___ social media now.', options: ['is using', 'used', 'uses'], answer: 0, hint: 'Look at the time word “now”.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Right now, Ahmed ___ short videos.', options: ['is watching', 'watches', 'watched'], answer: 0, hint: 'Look at “Right now”.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Look! They ___ memes with their friends.', options: ['are sharing', 'share', 'is sharing'], answer: 0, hint: 'Look! = now.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'I ___ my homework online at the moment.', options: ['am doing', 'do', 'does'], answer: 0, hint: 'I + am + verb + ing.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left: ['digital native', 'trend', 'emoji', 'connect', 'screen time'], right: ['someone who grows up using technology', 'a popular new idea or style', 'a small icon to show feelings online', 'join or link with someone', 'the amount of time spent using a device'], answer: [0, 1, 2, 3, 4], hint: 'Start with “connect”.' }
    ] },
  { id: 'F5', lesson: 6, boss: true, concept: 'Expressing Identity Online (Boss)',
    explain: 'Target language: Today’s young generation is changing the way we live and communicate. Gen Alpha rarely spends a day without using technology.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Today’s', 'young generation', 'is changing', 'the way we live.'], extra: ['are changing'], hint: 'young generation = it.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'Gen Alpha rarely ___ a day without using technology.', options: ['spends', 'spend', 'spending'], answer: 0, hint: 'Gen Alpha = it (one generation).' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'Which things do blogs often include? Choose all the correct answers.', options: ['photos', 'links', 'videos', 'rain'], answer: [0, 1, 2], hint: 'Read the Tip.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Which sentence from a blog about Gen Alpha is correct?', options: ['They are learning to find a balance between screens and real life.', 'They is learning to find a balance between screens and real life.', 'They learning to find a balance between screens and real life.', 'They are learn to find a balance between screens and real life.'], answer: 0, hint: 'They + are + verb + ing.' }
    ] },

  /* ---------- Start Smart (pp 11-12), bonus: last year’s revision ---------- */
  { id: 'S1', lesson: 1, bonus: true, concept: 'Start Smart: The Nile River (p 11 ex 2)',
    explain: 'The Nile River is one of the longest rivers in the world. People have lived near the Nile for thousands of years because it provides water for drinking, farming, and fishing. Ancient Egyptians used the Nile for transportation and trade.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'The pronoun “it” in “because it provides water” refers to …', options: ['the Nile', 'Africa', 'Egypt', 'transportation'], answer: 0, hint: 'What provides water for drinking, farming and fishing?' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'The word “provides” means …', options: ['gives', 'removes', 'sells', 'buys'], answer: 0, hint: 'The Nile ___ water to people.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which of the following is TRUE according to the passage?', options: ['People have lived near the Nile for thousands of years.', 'The Nile is the shortest river in the world.', 'Only Egyptians use the Nile.', 'The Nile is useful for Uganda only.'], answer: 0, hint: 'Read the second sentence.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How did the ancient Egyptians use the Nile?', options: ['For transportation and trade', 'For flying planes', 'For making paper only', 'For building cars'], answer: 0, hint: 'Read the sentence about the ancient Egyptians.' }
    ] },
  { id: 'S2', lesson: 1, bonus: true, concept: 'Start Smart: choose the correct answer (p 12 ex 3)',
    explain: 'My brother wants to be a doctor. I always enjoy reading books. Where did you go last summer? We should protect our environment by recycling rubbish. She does her homework every day. Rodiyna is looking for her lost keys. I bought a new pen yesterday. He plays football very well. I haven’t finished my project yet.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'My brother wants to be a ___ when he grows up.', options: ['doctor', 'medicine', 'clinic', 'medical'], answer: 0, hint: 'A person who treats patients.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'He plays football very ___.', options: ['well', 'good', 'nice', 'fine'], answer: 0, hint: 'An adverb of the verb “plays”.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'I always enjoy ___ books in my free time.', options: ['reading', 'read', 'reads', 'to reading'], answer: 0, hint: 'After “enjoy” we use verb + ing.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where ___ you go last summer?', options: ['did', 'do', 'does', 'doing'], answer: 0, hint: '“last summer” = past.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'She ___ her homework every day after school.', options: ['does', 'do', 'done', 'doing'], answer: 0, hint: 'She + present simple.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Rodiyna is looking ___ her lost keys.', options: ['for', 'in', 'at', 'after'], answer: 0, hint: 'She wants to find them.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'I ___ a new pen yesterday.', options: ['bought', 'buy', 'have bought', 'will buy'], answer: 0, hint: '“yesterday” = past simple.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'I haven’t finished my project ___.', options: ['yet', 'already', 'just', 'ever'], answer: 0, hint: 'Used in negative sentences with the present perfect.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'We should protect our environment by recycling ___.', options: ['rubbish', 'money', 'food', 'books'], answer: 0, hint: 'We put it in a bin.' }
    ] },
  { id: 'S3', lesson: 1, bonus: true, concept: 'Start Smart: correct form of the word (p 12 ex 4)',
    explain: 'I haven’t seen my uncle since last year. If it rains, we will stay at home. She studies English every day. They went to the zoo and saw many animals.',
    variants: [
      { type: 'fill', mode: 'normal', level: 'easy', q: 'She ___ English every day.', options: ['studies', 'study', 'studying'], answer: 0, hint: 'She + present simple (y → ies).' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'They went to the zoo and ___ many animals.', options: ['saw', 'see', 'seen'], answer: 0, hint: '“went” = past, so the second verb is past too.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'If it ___, we will stay at home.', options: ['rains', 'will rain', 'rained'], answer: 0, hint: 'After “If” we use the present simple.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'I ___ seen my uncle since last year.', options: ['haven’t', 'hasn’t', 'didn’t'], answer: 0, hint: 'I + have.' }
    ] }
];
})();
