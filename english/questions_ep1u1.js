/* English · Prep 1 · Term 1 · Unit 1 "Life in a Digital World" · ministry book "English Preparatory Schools, Year One, Term 1" (Student's Book), 2026/2027 (book pages 11-26)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 A Day in My Digital Life (pp 14-15) · 2 How We Use Technology + adverbs of frequency with the present simple (pp 16-17) · 3 Digital Devices + word families (pp 18-19)
            4 Story Time: The Magic Classroom, Chapter One (pp 20-21) · 5 An Email to a Friend + capital letters (pp 22-23) · 6 Team-Project Roundtable (p 24) + Assessment Corner (p 25).
   Start Smart (pp 11-12) = bonus ideas S1-S4.
   Idea letters (one per lesson): A, B, C, D, E, F (+ S). Next free: G.  Boss ideas: A7, B7, C6, D6, E6, F5.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a fifth timed (12-15 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep1u1 on branch images), english/assets/p1d_*.webp; the frequency chart is drawn in code (fig freqMark, tap freq6).
   Review notes:
   - Listening is not asked: Ayman's talk (p 16 ex 3, true/false), the Hybrid Bus post (p 16 ex 4) and Mona (p 12 ex 4) have only a QR code, no printed text.
     The definitions of p 16 ex 2 ARE printed, so they are asked.
   - Open tasks are not asked: "Before you start" / "Think and discuss" (pp 14, 16, 18, 20), speaking (pp 15, 17), p 15 ex 3 question 2, p 17 ex 8, p 19 question 6 and ex 5,
     p 21 ex 6 (Critical Thinking), p 23 Your Task, p 24 Activity 2 and the poster itself, p 25 sections B and C, p 12 ex 6; p 26 (My Self-Reflection) is a checklist.
   - p 18 ex 2 "How many digital devices does Joury use?": not asked, the count depends on whether the computer and the teacher's smartboard are counted.
   - p 15 ex 3 "main idea of the blog": derived from the title and the first sentence (how Tarek uses technology during his day).
   - p 19 ex 4 (word families of phone and web): the answers are not printed (online dictionary task); only words that this unit itself prints are asked: headphones, microphone, website, webcam.
   - p 22 email gaps: answers from the sense of the email and the word box: 1 digital, 2 phone, 3 messages, 4 tablet, 5 smartboard, 6 websites, 7 online, 8 ebooks.
   - p 23 Practice answers follow the five printed rules (Alexandria, June; Ahmed, Nahas Street; "I", London, but spring).
   - p 11 dialog answers: from the replies that follow each gap. */
(function () {
window.CHAPTER = { id: 'ep1u1', title: 'Life in a Digital World' };
const LAB = {
  tarek_phone: 'A boy sitting on his bed in the morning with a phone in his hands', tarek_breakfast: 'A boy at a kitchen table with food and a flat screen beside his plate',
  space_class: 'Students in class looking at a planet on a big board', computer_class: 'Students typing in a computer room', tarek_laptop: 'A boy studying at a tidy desk',
  tarek_games: 'A boy on a sofa in the evening, laughing with a headset on', tarek_night: 'A boy in bed at night reading from a dim screen', dad_reminds: 'A father talking to his son and pointing to the sunny window',
  outdoor: 'Boys playing with a ball in a green park', cycle: 'A girl with a school bag riding on a city street', early_school: 'A boy walking calmly through a school gate in the early morning',
  tablet_homework: 'A boy writing in a notebook beside a screen', phone_home: 'A boy leaving his room while something stays on the table', videos_phone: 'A girl on a sofa laughing at a small screen',
  joury_type: 'A girl working at a computer', joury_music: 'A girl enjoying music with closed eyes', joury_call: 'A girl waving at her friend on a screen', joury_record: 'A girl speaking and holding a sheet of paper', joury_print: 'A girl holding a sheet of paper beside a machine',
  adam_class: 'A teacher speaking to children in a small village school', magic_door: 'Children walking towards a glowing light', magic_room: 'A classroom full of sparkles with things floating in the air', omar_shy: 'Two boys side by side, one with his hand on the other’s shoulder',
  locked_box: 'Three children thinking around a table', open_box: 'Three children around a box full of bright light', ahmed_email: 'A boy typing on a laptop beside a window',
  sunrise: 'The sun over the river Nile with palm trees', street_friends: 'Two boys shaking hands on a quiet street', reading_girls: 'Two girls reading on a sofa', roundtable: 'Five students sitting around a round table', poster: 'Hands colouring a big sheet of paper'
};
const pic = f => ({ fig: 'photo', pic: { src: ['p1d_' + f], label: LAB[f] || 'A picture for the question' } });
const bar = m => ({ fig: 'freqMark', pic: { mark: m } });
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

const IDEAS = [];

/* ---------- Lesson 1 · A Day in My Digital Life (pp 14-15) ---------- */
IDEAS.push(
  { id: 'A1', lesson: 1, concept: 'Words: screen, ebook, laptop, night mode, smartboard, website (p 15 ex 5)',
    explain: 'screen: a flat surface on which pictures or words are shown. ebook: an electronic book you can read on a screen instead of on paper. laptop: a portable computer. night mode: a darker screen setting to protect your eyes in low light. smartboard: an interactive board used in classrooms. website: a page on the internet that gives information or lets you do things online.',
    variants: [
      term('easy', 'A portable computer.', 'laptop', ['screen', 'website', 'smartboard'], 'Portable means you can carry it with you.', T),
      term('easy', 'An electronic book you can read on a screen instead of on paper.', 'ebook', ['website', 'laptop', 'night mode'], 'The first letter is short for “electronic”.', T),
      term('easy', 'A flat surface on which pictures or words are shown.', 'screen', ['ebook', 'website', 'night mode'], 'Phones, tablets and laptops all have one.', T),
      mc('easy', 'What is a smartboard?', 'an interactive board used in classrooms for teaching lessons', ['a portable computer', 'a page on the internet', 'a darker screen setting'], 'Teachers use it in front of the class.'),
      mc('medium', 'What is “night mode”?', 'a darker screen setting to protect your eyes in low light', ['a game you play in the evening', 'an electronic book about the night', 'a brighter screen setting for sunny days'], 'Think about what your eyes need when the room is dark.'),
      term('medium', 'A page on the internet that gives information or lets you do things online.', 'website', ['smartboard', 'ebook', 'laptop'], 'You open it with a link.'),
      match(['screen', 'ebook', 'laptop', 'night mode'], ['a flat surface on which pictures or words are shown', 'an electronic book you can read on a screen', 'a portable computer', 'a darker screen setting to protect your eyes'], 'Start with the word you know best.')
    ] },
  { id: 'A2', lesson: 1, concept: 'Tarek’s blog: the morning (p 14)',
    explain: 'Tarek always starts his morning by checking his phone. He usually has three or four messages from his school friends. Sometimes, his cousin from Alexandria sends him funny pictures. At breakfast he often uses his tablet to search for news.',
    variants: [
      mc('easy', 'How does Tarek always start his morning?', 'by checking his phone', ['by doing his homework', 'by playing online games', 'by reading an ebook'], 'Read the sentence that begins with “I always start my morning”.', T),
      fill('easy', 'At breakfast, Tarek often uses his ___ to search for news.', 'tablet', ['smartboard', 'printer'], 'It is flat, light and has a touch screen.', T),
      mc('easy', 'Who sends Tarek funny pictures?', 'his cousin from Alexandria', ['his science teacher', 'his parents', 'his school friends'], 'It is someone from his family who lives in another city.'),
      mc('medium', 'How many messages does Tarek usually have in the morning?', 'three or four', ['one or two', 'twenty-five', 'none'], 'They come from his school friends.', pic('tarek_phone')),
      mc('medium', 'What does Tarek’s favorite app show him?', 'interesting facts about animals and space', ['funny pictures of his cousin', 'the news of his school', 'adventure stories'], 'Read the breakfast paragraph.', pic('tarek_breakfast')),
      tf('medium', 'Tarek thinks that looking at a screen while eating is a good habit.', false, 'Read what he says after “I know …”.')
    ] },
  { id: 'A3', lesson: 1, concept: 'Tarek’s blog: at school and after school (p 14)',
    explain: 'At school they sometimes use the smartboard in science class. They use computers in the computer class twice a week, and Tarek can type 25 words per minute. After school he always does his homework first, and he usually searches for information on his laptop.',
    variants: [
      fill('easy', 'At school, they sometimes use the ___ in the science class.', 'smartboard', ['webcam', 'printer'], 'The teacher shows videos on it.', T),
      mc('easy', 'What does Tarek always do first after school?', 'his homework', ['play online games', 'check his emails', 'read ebooks'], 'It is schoolwork that you do at home.', T),
      mc('medium', 'What are the teacher’s amazing videos about?', 'planets and animals', ['football and music', 'computers and phones', 'cities and cars'], 'The videos are shown in the science class.'),
      mc('medium', 'How often do they use computers in the computer class?', 'twice a week', ['once a week', 'every day', 'twice a month'], 'It is more than one time in seven days.', pic('computer_class')),
      fill('medium', 'Tarek is learning to type faster. He can type 25 words per ___.', 'minute', ['hour', 'day'], 'It is sixty seconds.', pic('computer_class')),
      fill('medium', 'Tarek usually searches for information on his ___ when he needs help with his projects.', 'laptop', ['phone', 'smartboard'], 'It is a portable computer.')
    ] },
  { id: 'A4', lesson: 1, concept: 'Tarek’s blog: evening and bedtime (p 14)',
    explain: 'In the evening Tarek sometimes plays online games with his friends for one hour, then they stop. His parents always remind him to take breaks from the screen. Before bedtime he often reads ebooks on his tablet, and he always uses night mode so the screen doesn’t hurt his eyes.',
    variants: [
      mc('easy', 'Why does Tarek use the night mode?', 'so the screen doesn’t hurt his eyes', ['so his tablet works faster', 'so his friends can’t see him', 'so he can hear the story'], 'Think about reading from a bright screen in a dark room.', pic('tarek_night')),
      mc('easy', 'What kind of stories does Tarek love?', 'adventure stories', ['sad stories', 'history stories', 'animal stories'], 'These stories are full of danger and excitement.', T),
      fill('easy', 'They usually play online games for one ___, then they stop.', 'hour', ['minute', 'day'], 'It is sixty minutes.', T),
      mc('medium', 'What do Tarek’s parents always remind him to do?', 'to take breaks from the screen', ['to buy a new laptop', 'to answer his messages', 'to play for a longer time'], 'They want him to rest his eyes.'),
      mc('medium', 'What are the two things Tarek does with his tablet?', 'He searches for news and reads ebooks.', ['He makes video calls and prints homework.', 'He types letters and records songs.', 'He watches planets and plays music.'], 'One is at breakfast and the other is before bedtime.'),
      tf('medium', 'Tarek plays online games with his friends every evening.', false, 'Look for the adverb of frequency in “In the evening, I … play”.', pic('tarek_games'))
    ] },
  { id: 'A5', lesson: 1, concept: 'Parts of speech: noun, verb, adjective (p 15 ex 4 and Tip)',
    explain: 'A noun names a person, thing, animal or place (screen, website). A verb shows an action (remind, search). An adjective describes nouns (digital, amazing).',
    variants: [
      mc('easy', 'A word that names a person, thing, animal or place is …', 'a noun', ['a verb', 'an adjective', 'an adverb'], '“Tarek”, “cat” and “school” are examples.', T12),
      mc('easy', 'A word that shows an action is …', 'a verb', ['a noun', 'an adjective', 'a pronoun'], '“play”, “type” and “read” are examples.', T12),
      mc('easy', 'An adjective is a word that …', 'describes nouns', ['shows an action', 'names a place', 'joins two sentences'], 'Think of “funny” in “funny pictures”.'),
      mc('medium', 'Which word is a noun?', 'website', ['remind', 'amazing', 'digital'], 'You can put “a” before it: a ___.'),
      mc('medium', 'Which word is a verb?', 'remind', ['screen', 'amazing', 'website'], 'My parents always ___ me to take breaks.'),
      mc('medium', 'Which word is an adjective?', 'amazing', ['remind', 'screen', 'website'], 'It can describe the noun “videos”.'),
      mc('medium', 'In “I want to share my digital day with you”, the word “digital” is …', 'an adjective', ['a noun', 'a verb', 'a pronoun'], 'It tells us what kind of day it is.')
    ] },
  { id: 'A6', lesson: 1, concept: 'The blog: main idea and Tarek’s opinion (pp 14-15)',
    explain: 'The blog is about how Tarek uses technology during his day. He thinks technology is amazing, but he is learning to use it wisely.',
    variants: [
      mc('easy', 'What is the title of Tarek’s blog post?', 'A Day in My Digital Life', ['My Favorite Animals', 'The Magic Classroom', 'How to Buy a Tablet'], 'It is written in quotation marks at the top of the blog.', T),
      mc('medium', 'What is the main idea of the blog?', 'how Tarek uses technology during his day', ['why Tarek doesn’t like technology', 'how to make a website', 'a trip to Alexandria'], 'The main idea is what all the paragraphs talk about.'),
      mc('medium', 'What does Tarek think about technology?', 'It is amazing, but he is learning to use it wisely.', ['It is boring and he never uses it.', 'It is bad for all students.', 'It is only for teachers.'], 'Read the last paragraph.'),
      fill('medium', '“I’m learning to use technology ___”, says Tarek.', 'wisely', ['badly', 'never'], 'In a clever and careful way.')
    ] },
  { id: 'A7', lesson: 1, boss: true, concept: 'A Day in My Digital Life (Boss)',
    explain: 'Morning: phone. Breakfast: tablet. Science class: smartboard. After school: homework, then the laptop. Evening: online games. Bedtime: ebooks with night mode. Nouns: screen, website. Verbs: remind, search. Adjectives: digital, amazing.',
    variants: [
      boss(table('What part of speech is each word?', ['Noun', 'Verb', 'Adjective'], ['screen', 'remind', 'digital', 'website', 'search', 'amazing'], [0, 1, 2, 0, 1, 2], 'There are two words in each column.')),
      boss(order('Put Tarek’s digital day in order.', ['He checks his phone.', 'He watches videos on the smartboard.', 'He does his homework.', 'He reads ebooks in night mode.'], 'Follow the blog from morning to bedtime.')),
      boss(multi('Which things does Tarek do at school? Choose all the correct answers.', ['He uses the smartboard in science.', 'He uses computers in the computer class.', 'He watches videos about planets.', 'He plays online games for one hour.'], [0, 1, 2], 'One of these happens in the evening.')),
      boss(mc('hard', 'Which sentence is NOT true about Tarek?', 'He never looks at a screen while he is eating.', ['He always does his homework first.', 'He often reads ebooks before bedtime.', 'He can type 25 words per minute.'], 'Read the breakfast paragraph carefully: “I never eat without …”.')),
      boss(mc('hard', '“I never eat without looking at something on my screen” means that Tarek …', 'always looks at a screen when he eats', ['never looks at a screen when he eats', 'eats only at school', 'never eats breakfast'], '“never” and “without” are two negative ideas together.'))
    ] }
);

/* ---------- Lesson 2 · How We Use Technology (pp 16-17) ---------- */
IDEAS.push(
  { id: 'B1', lesson: 2, concept: 'Words: digital, screen time, social media (p 16 ex 2)',
    explain: 'digital: using computer technology or electronic devices. screen time: the time you spend using devices like phones or computers. social media: online platforms where people connect and share content.',
    variants: [
      term('easy', 'The time you spend using devices like phones or computers.', 'screen time', ['social media', 'night mode', 'digital'], 'It is two words. We count it in hours and minutes.', T),
      term('easy', 'Online platforms where people connect and share content.', 'social media', ['screen time', 'night mode', 'smartboard'], 'People post pictures and comments there.', T),
      mc('medium', 'What does “digital” mean?', 'using computer technology or electronic devices', ['made of paper', 'playing outdoors', 'very old'], 'Phones, tablets and laptops are examples of these devices.'),
      match(['digital', 'screen time', 'social media'], ['using computer technology or electronic devices', 'the time you spend using devices like phones or computers', 'online platforms where people connect and share content'], 'Look for “time” and “platforms” in the meanings.')
    ] },
  { id: 'B2', lesson: 2, concept: 'Adverbs of frequency: how often? (p 17 chart)',
    explain: 'always 100%, usually 90%, often 70%, sometimes 50%, rarely 10%, never 0%. They tell us how often something happens.',
    variants: [
      tap('easy', 'Tap the bar that means “always”.', 'freq6', 'fqA', 'It happens every time, so it is the tallest.', T),
      tap('easy', 'Tap the place that means “never”.', 'freq6', 'fqN', 'It does not happen at all, so there is no bar.', T),
      tap('medium', 'Tap the bar that means “sometimes”.', 'freq6', 'fqS', 'It is exactly half of the tallest bar.'),
      tap('medium', 'Tap the bar that means “rarely”.', 'freq6', 'fqR', 'It almost never happens, but it is not zero.'),
      mc('easy', 'What do adverbs of frequency tell us?', 'how often something happens', ['where something happens', 'who does something', 'what color something is'], 'Think of the question about computers in the book: “How ___ do you use …?”'),
      mc('medium', 'Which adverb does the bar with “?” show?', 'usually', ['often', 'sometimes', 'rarely'], 'It is 90%, only a little less than “always”.', bar('fqU')),
      mc('medium', 'Which adverb does the bar with “?” show?', 'often', ['always', 'sometimes', 'never'], 'It is 70%: more than half, but less than “usually”.', bar('fqO'))
    ] },
  { id: 'B3', lesson: 2, concept: 'Adverbs of frequency in sentences (p 17 ex 6 and 7)',
    explain: 'I sometimes (50%) use the computer in my science class. He often (70%) uses his tablet for homework. I always (100%) check my emails in the morning. Ali is never (0%) late for school. I usually (90%) watch videos on my phone.',
    variants: [
      fill('easy', 'I ___ (100%) check my emails in the morning.', 'always', ['sometimes', 'never'], 'It happens every morning.', T),
      fill('easy', 'Ali is ___ (0%) late for school.', 'never', ['always', 'usually'], 'He comes on time every day.', T),
      fill('easy', 'I ___ (0%) take my mobile phone to school.', 'never', ['often', 'always'], 'The phone stays at home every day.', pic('phone_home')),
      fill('medium', 'I ___ (50%) use the computer in my science class.', 'sometimes', ['usually', 'rarely'], 'Half of the time.'),
      fill('medium', 'He ___ (70%) uses his tablet for homework.', 'often', ['rarely', 'sometimes'], 'More than half of the time.', pic('tablet_homework')),
      fill('medium', 'I ___ (90%) watch videos on my phone.', 'usually', ['often', 'sometimes'], 'Almost every time, but not 100%.', pic('videos_phone'))
    ] },
  { id: 'B4', lesson: 2, concept: 'Where do we put the adverb? Before the main verb, after be (p 17 rule 2)',
    explain: 'Put adverbs of frequency before the main verb (She usually cycles to school) but after the verb be (Ali is never late for school).',
    variants: [
      mc('easy', 'We put adverbs of frequency ___ the main verb.', 'before', ['after', 'far from', 'under'], 'Look at “I always check my phone”.', T),
      mc('easy', 'We put adverbs of frequency ___ the verb “be”.', 'after', ['before', 'far from', 'without'], 'Look at “Ali is never late”.', T),
      mc('medium', 'Which sentence is correct?', 'She usually cycles to school.', ['She cycles usually to school.', 'She usually cycle to school.', 'She cycle usually to school.'], 'The adverb comes before the verb, and “she” needs -s.', pic('cycle')),
      mc('medium', 'Which sentence is correct?', 'Ali is never late for school.', ['Ali never is late for school.', 'Ali late is never for school.', 'Ali is late never for school.'], 'The main verb here is “be”.', pic('early_school')),
      build('medium', ['I', 'always', 'check', 'my mobile phone.'], ['checks'], 'Person, adverb, verb, then the thing.'),
      build('medium', ['Ali', 'is', 'never', 'late', 'for school.'], ['are'], 'With “be”, the adverb comes second.'),
      build('medium', ['Teachers', 'usually', 'use', 'a smartboard.'], ['uses'], '“Teachers” is plural, so the verb has no -s.')
    ] },
  { id: 'B5', lesson: 2, concept: 'The present simple: form and use (p 17 Tip)',
    explain: 'We use the present simple to express facts, habits and daily routine. I run, he runs. She usually cycles to school.',
    variants: [
      fill('easy', 'I run, but he ___.', 'runs', ['run', 'running'], 'With he, she and it, the verb gets an ending.', T12),
      fill('easy', 'She usually ___ to school.', 'cycles', ['cycle', 'cycling'], '“She” is one person.', on(pic('cycle'), T)),
      mc('easy', 'We use the present simple to express …', 'facts, habits and daily routine', ['things happening now only', 'things that happened yesterday', 'plans for next year'], 'Think of “I always check my phone”.'),
      fill('medium', 'My favorite website ___ lots of useful information.', 'has', ['have', 'having'], 'A website is “it”.'),
      fill('medium', 'My parents always ___ me to take breaks.', 'remind', ['reminds', 'reminding'], '“My parents” = they.', pic('dad_reminds')),
      fill('medium', 'Tarek often ___ ebooks before bedtime.', 'reads', ['read', 'reading'], '“Tarek” = he.')
    ] },
  { id: 'B6', lesson: 2, concept: 'The present simple: negatives and questions with do / does (p 17 Tip)',
    explain: 'I don’t ride bikes. Does Noha speak English? Do you enjoy your routine? After do, does, don’t and doesn’t the verb has no -s.',
    variants: [
      fill('easy', '___ you enjoy your routine?', 'Do', ['Does', 'Are'], '“you” takes the same helper as “I”, “we” and “they”.', T),
      fill('easy', '___ Noha speak English?', 'Does', ['Do', 'Is'], '“Noha” = she.', T),
      fill('medium', 'Does Noha ___ English?', 'speak', ['speaks', 'speaking'], 'The -s is already in the helper at the beginning.'),
      fill('medium', 'I ___ ride bikes.', 'don’t', ['doesn’t', 'am not'], 'The negative helper for “I”.'),
      fill('medium', 'The screen ___ hurt my eyes in night mode.', 'doesn’t', ['don’t', 'isn’t'], '“The screen” = it.', pic('tarek_night')),
      fill('medium', 'How often ___ you use the computer in your school?', 'do', ['does', 'are'], 'Look at the word after the gap.')
    ] },
  { id: 'B7', lesson: 2, boss: true, concept: 'Adverbs of frequency and the present simple (Boss)',
    explain: 'always 100% > usually 90% > often 70% > sometimes 50% > rarely 10% > never 0%. The adverb goes before the main verb but after be.',
    variants: [
      boss(order('Put the adverbs in order from 100% down.', ['always', 'usually', 'sometimes', 'rarely'], 'The first one happens every time.')),
      boss(table('Before or after the verb? Where does the adverb go?', ['before the verb', 'after the verb'], ['check (always)', 'is late (never)', 'uses his tablet (often)', 'are happy (usually)'], [0, 1, 0, 1], 'Look for the verb “be”: is / are.', 'Verb (adverb)')),
      boss(mc('hard', 'Ali uses the computer 5 days out of 10. Which sentence is right?', 'Ali sometimes uses the computer.', ['Ali never uses the computer.', 'Ali always uses the computer.', 'Ali uses sometimes the computer.'], 'Change 5 out of 10 to a percentage, then check the word order.')),
      boss(mc('hard', 'Which question is correct?', 'Does he often use his tablet?', ['Does he often uses his tablet?', 'Do he often use his tablet?', 'Does often he use his tablet?'], 'Helper + person + adverb + verb without -s.')),
      boss(build('hard', ['She', 'doesn’t', 'usually', 'watch', 'videos.'], ['watches'], 'After the negative helper, the verb has no -s.'))
    ] }
);

/* ---------- Lesson 3 · Digital Devices (pp 18-19) ---------- */
IDEAS.push(
  { id: 'C1', lesson: 3, concept: 'Names of digital devices (p 18)',
    explain: 'Devices in Joury’s email: keyboard, mouse, headphones, speakers, webcam, microphone, smartboard, printer.',
    variants: [
      tap('easy', 'Tap the keyboard.', 'pdev6', 'pdKey', 'You press its buttons with your fingers to type.', T),
      tap('easy', 'Tap the printer.', 'pdev6', 'pdPrint', 'Paper comes out of it.', T),
      tap('easy', 'Tap the microphone.', 'pdev6', 'pdMic', 'You speak or sing into it.', T),
      tap('easy', 'Tap the webcam.', 'pdev6', 'pdCam', 'It is a very small camera on top of a computer.'),
      tap('easy', 'Tap the headphones.', 'pdev6', 'pdHead', 'You wear them on your ears.'),
      tap('easy', 'Tap the mouse.', 'pdev6', 'pdMouse', 'Your hand moves it on the desk, then you click.'),
      tap('medium', 'Tap the device that people in the whole room can hear.', 'pdev4', 'pdSpeak', 'Music comes out of its round cones.')
    ] },
  { id: 'C2', lesson: 3, concept: 'What is each device used for? (p 18 email, p 19 questions 1-3)',
    explain: 'keyboard: writing and typing. mouse: moving around the screen and clicking. headphones or speakers: videos and music. webcam: video calls. microphone: recording a presentation. printer: printing homework. smartboard: showing pictures, videos and notes.',
    variants: [
      mc('easy', 'What digital device does Joury use to write her assignments?', 'keyboard', ['printer', 'mouse', 'webcam'], 'It is used for typing.', T),
      mc('easy', 'Which device is used to make video calls?', 'webcam', ['headphones', 'smartboard', 'printer'], 'Your friends can see you with it.', T),
      mc('easy', 'Why does Joury use a microphone?', 'To record class presentations.', ['To talk to friends online.', 'To write her homework.', 'To listen to music.'], 'Read the sentence that begins with “Sometimes, I have to …”.'),
      fill('easy', 'I use the ___ to move around the screen and click on things.', 'mouse', ['microphone', 'printer'], 'It has the same name as a small animal.'),
      fill('medium', 'When I listen to music, I use my headphones or ___.', 'speakers', ['webcam', 'keyboard'], 'Everyone in the room can hear them.'),
      fill('medium', 'At the end of the day, I ___ my homework.', 'print', ['click', 'record'], 'The homework goes from the screen to paper.'),
      mc('medium', 'What does the teacher show on the smartboard?', 'pictures, videos, and notes', ['only video calls', 'printed homework', 'board games'], 'Read the sentence “At school, my teacher uses …”.', pic('space_class'))
    ] },
  { id: 'C3', lesson: 3, concept: 'Joury’s email: details (pp 18-19)',
    explain: 'Joury writes to Talia about the digital devices she uses every day to achieve her tasks. She says the printer is super helpful.',
    variants: [
      mc('easy', 'Who does Joury write to?', 'Talia', ['Tarek', 'Ayman', 'Sara'], 'Look at the “To” line of the email.', T),
      mc('easy', 'What is the subject of Joury’s email?', 'Digital Devices', ['My Digital Day', 'A New Friend', 'My Homework'], 'It is the line above “Hi Talia”.', on(pic('joury_type'), T)),
      mc('medium', 'What does Joury say about the printer?', 'It is very helpful.', ['It helps her watch videos.', 'It is used to write notes.', 'It is used to talk online.'], 'She uses the word “super” before the adjective.'),
      mc('medium', 'How often does Joury use the digital devices?', 'every day', ['once a week', 'only at school', 'twice a month'], 'Read the first sentence after “How are you?”.', pic('joury_type')),
      mc('medium', 'What does Joury ask Talia to do at the end?', 'to write soon and tell her about her devices', ['to buy a new printer', 'to make a video call', 'to visit her school'], 'Read the last sentence before “Love”.'),
      tf('medium', 'Joury always does her homework on the computer.', true, 'Read the sentence that begins with “First”.')
    ] },
  { id: 'C4', lesson: 3, concept: 'Choose the right device for the situation (p 18)',
    explain: 'Choose the device by its job: hear music, print paper, record your voice, call friends with video, type words.',
    variants: [
      mc('easy', 'Joury wants to listen to music without disturbing her family. She needs …', 'headphones', ['speakers', 'a printer', 'a mouse'], 'Only she can hear the music.'),
      mc('easy', 'Talia wants her homework on paper. She needs …', 'a printer', ['a webcam', 'a keyboard', 'headphones'], 'The end of Joury’s day.', T),
      mc('medium', 'Joury and her friend want to see each other online. They need …', 'webcams', ['printers', 'smartboards', 'speakers'], 'It is a kind of small camera.'),
      mc('medium', 'What is Joury doing in the picture?', 'recording a presentation', ['printing her homework', 'making a video call', 'typing an assignment'], 'She is speaking, and there is no friend on a screen.', pic('joury_record')),
      mc('medium', 'What is Joury doing in the picture?', 'printing her homework', ['recording a presentation', 'listening to music', 'making a video call'], 'Look at what comes out of the machine.', pic('joury_print')),
      mc('medium', 'What is Joury doing in the picture?', 'making a video call', ['listening to music', 'printing her homework', 'playing a board game'], 'Look at the face on the screen and at her hand.', pic('joury_call'))
    ] },
  { id: 'C5', lesson: 3, concept: 'Word families: board, work, phone, web (p 19)',
    explain: 'Words that come from the same root word make a word family. board: keyboard, smartboard, noticeboard, board game. work: worker, homework, workbook, schoolwork.',
    variants: [
      mc('easy', 'Which word belongs to the family of “board”?', 'noticeboard', ['worker', 'website', 'homework'], 'Look for the root word inside the long word.', T),
      mc('easy', 'Which word belongs to the family of “work”?', 'schoolwork', ['keyboard', 'webcam', 'noticeboard'], 'Look for the root word inside the long word.', T),
      mc('medium', 'keyboard, smartboard, noticeboard: what is the root word?', 'board', ['key', 'smart', 'notice'], 'Find the part that is in all three words.'),
      mc('medium', 'worker, workbook, homework: what is the root word?', 'work', ['book', 'home', 'worker'], 'Find the part that is in all three words.'),
      mc('medium', 'Which word does NOT belong to the family of “work”?', 'keyboard', ['worker', 'workbook', 'homework'], 'Three of the words share a root. One does not.'),
      mc('medium', 'Which word from this unit belongs to the family of “web”?', 'website', ['headphones', 'keyboard', 'workbook'], 'Look for the root word inside the long word.'),
      mc('medium', 'Which word from this unit belongs to the family of “phone”?', 'headphones', ['webcam', 'schoolwork', 'smartboard'], 'Look for the root word inside the long word.')
    ] },
  { id: 'C6', lesson: 3, boss: true, concept: 'Digital Devices (Boss)',
    explain: 'Each device has a job: keyboard (type), mouse (click), webcam (video call), microphone (record), headphones and speakers (hear), printer (print). Word families share a root word.',
    variants: [
      boss(table('Which word family?', ['board', 'work'], ['noticeboard', 'schoolwork', 'keyboard', 'worker', 'smartboard', 'workbook'], [0, 1, 0, 1, 0, 1], 'Find the root word inside each word.')),
      boss(multi('Which devices let you hear music? Choose all the correct answers.', ['headphones', 'speakers', 'a mouse', 'a printer'], [0, 1], 'Joury joins them with the word “or”.')),
      boss(mc('hard', 'Joury must send her teacher a recorded presentation with her voice. Which two devices help her most?', 'a computer and a microphone', ['a printer and a mouse', 'a smartboard and a printer', 'headphones and speakers'], 'One device takes her voice and the other saves it.')),
      boss(mc('hard', 'What does “to achieve my tasks” mean in Joury’s email?', 'to finish the things I have to do', ['to forget my homework', 'to buy new devices', 'to play all day'], 'Look at the examples she gives: homework, a presentation, printing.')),
      boss(match(['keyboard', 'webcam', 'microphone', 'printer'], ['used for writing and typing', 'used to make a video call', 'used to record a presentation', 'used to put homework on paper'], 'Go back to Joury’s email and find each device.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Magic Classroom, Chapter One (pp 20-21) ---------- */
IDEAS.push(
  { id: 'D1', lesson: 4, concept: 'Story words: cheerful, curious, collaborate, challenge (p 21 ex 3)',
    explain: 'cheerful: happy and positive. curious: feeling interested in learning and knowing. collaborate: to work with another person or a group of people. challenge: something that is difficult and tests someone’s ability.',
    variants: [
      term('easy', 'Happy and positive.', 'cheerful', ['curious', 'nervous', 'locked'], 'The village school in the story is like this.', T),
      term('easy', 'To work with another person or a group of people.', 'collaborate', ['challenge', 'announce', 'unlock'], 'It is a verb. The message on the wall uses it.', T),
      term('easy', 'Feeling interested in learning and knowing.', 'curious', ['cheerful', 'shy', 'calm'], 'A person like this asks many questions.', T),
      mc('medium', 'What is a “challenge”?', 'something that is difficult and tests someone’s ability', ['a happy and positive person', 'a room full of books', 'a letter to a friend'], 'The locked box was the first one.'),
      match(['cheerful', 'curious', 'collaborate', 'challenge'], ['happy and positive', 'feeling interested in learning and knowing', 'to work with another person or a group', 'something difficult that tests your ability'], 'Two words are adjectives, one is a verb and one is a noun.')
    ] },
  { id: 'D2', lesson: 4, concept: 'The characters: Mr. Adam, Sara, Omar and Zain (pp 20-21)',
    explain: 'Mr. Adam is the teacher who made the announcement. Sara is always eager to learn. Omar sometimes feels shy and looked nervous. Zain is calm and kind and encouraged Omar.',
    variants: [
      mc('easy', 'Who made the announcement?', 'Mr. Adam', ['Sara', 'Omar', 'Zain'], 'He is not one of the children.', T),
      mc('easy', 'Who was always eager to learn?', 'Sara', ['Omar', 'Zain', 'Mr. Adam'], 'She said, “Let’s think carefully and help each other.”', T),
      fill('easy', 'Omar felt ___ at the beginning.', 'nervous', ['sad', 'happy'], 'He sometimes felt shy.'),
      mc('medium', 'Who encouraged Omar?', 'Zain', ['Sara', 'Mr. Adam', 'nobody'], 'This boy was calm and kind.'),
      mc('medium', 'What did Zain say to Omar?', '“We’ll do it together.”', ['“You must do it alone.”', '“Let’s go home.”', '“Next week, we will enter.”'], 'His words show that nobody is alone.', pic('omar_shy')),
      mc('medium', 'Which words describe Zain?', 'calm and kind', ['shy and nervous', 'angry and loud', 'lazy and sad'], 'Think of how he helped his friend.')
    ] },
  { id: 'D3', lesson: 4, concept: 'Into the Magic Classroom (p 20)',
    explain: 'The children loved discovering new things. They walked through a glowing door into a room filled with floating puzzles, shining books and magical clues. The message on the wall: only those who collaborate and stay curious can unlock the mysteries.',
    variants: [
      mc('easy', 'What did the children love doing in the village school?', 'discovering new things', ['playing online games', 'sending emails', 'printing pictures'], 'Read the first sentence of the story.', T),
      mc('easy', 'How did the children enter the Magic Classroom?', 'through a glowing door', ['through a small window', 'by bus', 'through a dark tunnel'], 'It was full of light.'),
      mc('medium', 'When would the children enter the Magic Classroom?', 'the next week', ['the same day', 'the next month', 'after a year'], 'Read the first words of Mr. Adam’s announcement.', pic('adam_class')),
      mc('medium', 'What did they find in the Magic Classroom?', 'floating puzzles, shining books and magical clues', ['computers and printers', 'trees and animals', 'old maps and boats'], 'Everything in the room was unusual.'),
      fill('medium', '“Only those who collaborate and stay ___ can unlock the mysteries.”', 'curious', ['nervous', 'angry'], 'They want to learn and know more.', pic('magic_room')),
      mc('medium', 'Where was the message?', 'on the wall', ['on the door', 'in the box', 'in a book'], 'Read the words before “a message read”.')
    ] },
  { id: 'D4', lesson: 4, concept: 'The first challenge: the locked box (pp 20-21)',
    explain: 'The first challenge was a locked box. The children shared ideas and solved it by working as a team. The box clicked open, a bright light appeared, and a new challenge was waiting. They smiled.',
    variants: [
      mc('easy', 'What was the first challenge?', 'a locked box', ['a long race', 'a difficult book', 'a broken door'], 'They wanted to open it.', T),
      mc('easy', 'How did the children manage to solve the first challenge?', 'They shared ideas.', ['They fought together.', 'They helped other teams.', 'They made a map.'], 'Each child said what he or she was thinking.', pic('locked_box')),
      fill('easy', 'The children felt ___ after they opened the box.', 'happy', ['angry', 'scared'], 'The story says, “They smiled”.'),
      mc('medium', 'What appeared when the box clicked open?', 'a bright light', ['a shining book', 'Mr. Adam', 'a glowing door'], 'Something that you can see but cannot hold.'),
      mc('medium', 'What was waiting for them after the box opened?', 'a new challenge', ['their parents', 'a long holiday', 'a school bus'], 'The story does not end here: this is only Chapter One.', pic('open_box')),
      tf('medium', 'One child opened the box alone.', false, 'Read the words after “solved the challenge by”.')
    ] },
  { id: 'D5', lesson: 4, concept: 'Mr. Adam’s advice and the words of the story (pp 20-21)',
    explain: 'Mr. Adam said: To succeed, you need to show responsibility and work together.',
    variants: [
      mc('easy', 'What was Mr. Adam’s advice?', 'Show responsibility and work together.', ['Work alone and be quick.', 'Never ask questions.', 'Stay at home.'], 'He began with “To succeed, you need to …”.'),
      fill('easy', 'Mr. Adam made an exciting ___ to the class.', 'announcement', ['challenge', 'mystery'], 'It is news that you tell many people.', on(pic('adam_class'), T)),
      mc('medium', 'To succeed, you need to show ___ and work together.', 'responsibility', ['announcement', 'shyness', 'mysteries'], 'It means doing your duty well.'),
      fill('medium', 'They solved the challenge by working as a ___.', 'team', ['door', 'clue'], 'A group of people who do something together.'),
      mc('medium', 'In the story, “mysteries” are …', 'things that are difficult to understand or explain', ['happy songs', 'school rules', 'names of children'], 'You need clues to unlock them.'),
      order('Put the events of the story in order.', ['Mr. Adam made an announcement.', 'The children walked through a glowing door.', 'They shared ideas about the locked box.', 'A bright light appeared.'], 'Start in the village school and finish with the open box.')
    ] },
  { id: 'D6', lesson: 4, boss: true, concept: 'The Magic Classroom (Boss)',
    explain: 'The children succeeded because they were curious, shared ideas and worked as a team. Zain encouraged Omar, and Sara asked them to think carefully.',
    variants: [
      boss(table('Who is it?', ['Sara', 'Omar', 'Zain'], ['was always eager to learn', 'sometimes felt shy', 'was calm and kind', 'said, “Let’s think carefully”', 'looked nervous', 'said, “We’ll do it together”'], [0, 1, 2, 0, 1, 2], 'There are two sentences for each child.', 'Sentence')),
      boss(multi('Which things were in the Magic Classroom? Choose all the correct answers.', ['floating puzzles', 'shining books', 'magical clues', 'a computer printer'], [0, 1, 2], 'One of these belongs to Joury’s email.')),
      boss(mc('hard', 'What is the lesson of Chapter One?', 'Teamwork helps us solve problems.', ['Shy children can’t learn.', 'It is better to work alone.', 'Challenges are always bad.'], 'Think about how the box opened.')),
      boss(mc('hard', '“Eager to learn” means that Sara …', 'wanted to learn very much', ['was afraid to learn', 'finished learning', 'forgot her lesson'], 'Her words show that she was excited to begin.')),
      boss(build('hard', ['Only those who', 'collaborate', 'and stay curious', 'can unlock', 'the mysteries.'], ['nervous'], 'It is the message on the wall. It begins with a capital letter.'))
    ] }
);

/* ---------- Lesson 5 · An Email to a Friend (pp 22-23) ---------- */
IDEAS.push(
  { id: 'E1', lesson: 5, concept: 'How to write an email to a friend (p 22 Helpful Hints)',
    explain: 'Start with “Hi [friend’s name],”. Say why you are writing. Use short and simple sentences. Finish with a closing phrase like “Write back soon!” or “Talk to you later!”.',
    variants: [
      mc('easy', 'How do you start an email to your friend Ayman?', 'Hi Ayman,', ['Write back soon!', 'Talk to you later!', 'Yours, Ayman'], 'Say hello first.', T),
      mc('easy', 'Which one is a closing phrase?', 'Talk to you later!', ['Hi Ayman,', 'How are you?', 'Subject: My Digital Day'], 'You say it when you finish.', T),
      mc('medium', 'What kind of sentences should you use in an email to a friend?', 'short and simple sentences', ['long and difficult sentences', 'only questions', 'only one word'], 'Your friend should understand them quickly.', pic('ahmed_email')),
      mc('medium', 'What should you say after the greeting?', 'why you are writing', ['goodbye', 'your password', 'the date of your birthday'], 'Ahmed did it with “I want to tell you about …”.'),
      order('Put the parts of the email in order.', ['Hi Ayman,', 'I want to tell you about my digital day.', 'Write back and tell me about your digital day.', 'Yours, Ahmed'], 'Hello, reason, closing sentence, then the name.')
    ] },
  { id: 'E2', lesson: 5, concept: 'Ahmed’s email: complete the words, part 1 (p 22 gaps 1-5)',
    explain: 'I want to tell you about my digital day. When I get up, I always check my phone. I read messages from my friends. I use my tablet to search for the latest news. Teachers usually use a smartboard to help us learn well.',
    variants: [
      fill('easy', 'I want to tell you about my ___ day.', 'digital', ['messages', 'search'], 'It is an adjective, and it is in the subject of the email.', T),
      fill('easy', 'When I get up, I always check my ___.', 'phone', ['smartboard', 'tool'], 'It is small and you carry it in your pocket.', T),
      fill('easy', 'I read ___ from my friends and reply to them.', 'messages', ['screens', 'cameras'], 'Friends write them and send them to you.'),
      fill('medium', 'I have breakfast while I use my ___ to search for the latest news.', 'tablet', ['smartboard', 'messages'], 'Tarek does the same at breakfast.'),
      fill('medium', 'At school, teachers usually use a ___ to help us learn well.', 'smartboard', ['phone', 'message'], 'It is on the classroom wall.')
    ] },
  { id: 'E3', lesson: 5, concept: 'Ahmed’s email: complete the words, part 2, and details (p 22 gaps 6-8)',
    explain: 'Ahmed always takes information from the websites he trusts. In the evening he sometimes plays online games. He never reads ebooks on his tablet because he thinks they are boring. His mother says reading is better than playing online games.',
    variants: [
      fill('easy', 'In the evening, I sometimes play ___ games with my friends.', 'online', ['screen', 'website'], 'They play together on the internet.', T),
      fill('medium', 'I always take information from the ___ I trust.', 'websites', ['games', 'cameras'], 'They are pages on the internet.'),
      fill('medium', 'I never read ___ on my tablet. I think they are boring.', 'ebooks', ['games', 'cameras'], 'You read them on a screen instead of paper.'),
      mc('easy', 'Who does Ahmed write to?', 'Ayman', ['Tarek', 'Talia', 'Omar'], 'Look at the “To” line and the greeting.', on(pic('ahmed_email'), T)),
      mc('medium', 'What does Ahmed’s mother always say?', 'Reading is better than playing online games.', ['Online games are better than reading.', 'Never use a tablet.', 'Ebooks are boring.'], 'Find the words between quotation marks.'),
      mc('medium', 'Where do they always use computers?', 'in the ICT class', ['in the science class', 'at breakfast', 'in the library'], 'It is a class about technology.', pic('computer_class')),
      tf('medium', 'Ahmed and Tarek both love reading ebooks.', false, 'Read what each boy says about ebooks.')
    ] },
  { id: 'E4', lesson: 5, concept: 'Capital letters: the five rules (p 23)',
    explain: 'Use capital letters: at the beginning of a sentence; for proper nouns (Maha, Aswan, Cairo Tower); with days, months and holidays but not seasons; for languages and nationalities; with the pronoun “I”.',
    variants: [
      mc('easy', 'Which word always has a capital letter?', 'Monday', ['Spring', 'Tablet', 'School'], 'It is the name of a day.', T),
      mc('easy', 'Which one is written correctly?', 'Rana and I love to read books.', ['Rana and i love to read books.', 'rana and I love to read books.', 'rana and i love to read books.'], 'Check the name and the pronoun.', pic('reading_girls')),
      mc('easy', 'Which one is written correctly?', 'The sun rises early in the morning.', ['the sun rises early in the morning.', 'the Sun rises early in the morning.', 'the sun rises early in the Morning.'], 'Look at the very first letter.', pic('sunrise')),
      mc('medium', 'Which of these does NOT take a capital letter?', 'a season, like spring', ['a month, like January', 'a language, like Arabic', 'a country, like Egypt'], 'Rule 3 has a “but not”.'),
      mc('medium', 'Why does “Spanish” start with a capital letter?', 'It is a language or nationality.', ['It is a season.', 'It is a verb.', 'It is a day.'], '“Egyptian”, “English” and “Arabic” follow the same rule.'),
      mc('medium', 'Which one is written correctly?', 'Cairo Tower', ['cairo Tower', 'Cairo tower', 'cairo tower'], 'It is a proper noun with two words.')
    ] },
  { id: 'E5', lesson: 5, concept: 'Capital letters: rewrite the sentences (p 23 Practice)',
    explain: 'I went to Alexandria last June. My friend Ahmed lives on Nahas Street. She said, “I love to visit London in spring.”',
    variants: [
      mc('easy', 'Which sentence is correct?', 'I went to Alexandria last June.', ['i went to Alexandria last June.', 'I went to alexandria last June.', 'I went to Alexandria last june.'], 'Check three words: the pronoun, the city and the month.'),
      mc('medium', 'Which sentence is correct?', 'My friend Ahmed lives on Nahas Street.', ['My friend ahmed lives on Nahas Street.', 'my friend Ahmed lives on Nahas Street.', 'My friend Ahmed lives on nahas street.'], 'Check the first word, the boy’s name and the place.', pic('street_friends')),
      mc('medium', 'Which sentence is correct?', 'She said, “I love to visit London in spring.”', ['She said, “i love to visit London in spring.”', 'She said, “I love to visit london in spring.”', 'She said, “I love to visit London in Spring.”'], 'Seasons are different from cities.'),
      mc('medium', 'How many capital letters does this sentence need?\ni went to alexandria last june.', 'three', ['one', 'two', 'four'], 'Look for a pronoun, a city and a month.'),
      mc('medium', 'Which words need capital letters?\nmy friend ahmed lives on nahas street.', 'my, ahmed, nahas, street', ['ahmed only', 'my, friend, lives', 'friend, street'], 'The first word, a name, and the two words of the place.')
    ] },
  { id: 'E6', lesson: 5, boss: true, concept: 'An Email to a Friend and capital letters (Boss)',
    explain: 'Greeting, reason, short sentences, closing. Capital letters for names, places, days, months, holidays, languages, nationalities and “I”, but not for seasons.',
    variants: [
      boss(table('Does it need a capital letter?', ['Capital letter', 'Small letter'], ['january', 'spring', 'arabic', 'fall', 'aswan', 'christmas'], [0, 1, 0, 1, 0, 0], 'Two of these words are seasons.')),
      boss(multi('Which words always need a capital letter? Choose all the correct answers.', ['egypt', 'monday', 'english', 'spring'], [0, 1, 2], 'Seasons do not follow the rule of days and months.')),
      boss(mc('hard', 'Which sentence is correct?', 'On Monday, Maha and I speak English.', ['On monday, Maha and I speak English.', 'On Monday, Maha and i speak English.', 'On Monday, Maha and I speak english.'], 'Check the day, the name, the pronoun and the language.')),
      boss(mc('hard', 'Which email to a friend is best?', 'Hi Ayman, I want to tell you about my digital day. … Write back soon!', ['Write back soon! … Hi Ayman, I want to tell you about my digital day.', 'My digital day. … Ayman.', 'Hi, … Hi, … Hi Ayman!'], 'Greeting first, reason second, closing last.')),
      boss(build('hard', ['Teachers', 'usually use', 'a smartboard', 'to help us', 'learn well.'], ['usually uses'], 'Who? How often and what do they do? What for?'))
    ] }
);

/* ---------- Lesson 6 · Team-Project Roundtable + Assessment Corner (pp 24-25) ---------- */
IDEAS.push(
  { id: 'F1', lesson: 6, concept: 'Roundtable rules (p 24)',
    explain: 'Everyone gets a chance to speak. Listen carefully to your classmates. Be kind and respectful. Try to speak in full sentences.',
    variants: [
      mc('easy', 'Your classmate is speaking. What should you do?', 'listen carefully', ['speak at the same time', 'play on your phone', 'leave the group'], 'Use your ears, not your mouth.', on(pic('roundtable'), T)),
      fill('easy', 'Everyone gets a chance to ___.', 'speak', ['sleep', 'print'], 'In a roundtable, all the students share their ideas.', T),
      fill('medium', 'Be kind and ___ to your classmates.', 'respectful', ['nervous', 'angry'], 'It means polite.'),
      mc('medium', 'Which sentence follows the rule “Try to speak in full sentences”?', 'I think smartboards help us learn.', ['Smartboards. Good.', 'Help us.', 'Yes. Smartboards.'], 'A full sentence has a person or thing and a verb.'),
      mc('medium', 'Which one breaks the roundtable rules?', 'Only one student speaks all the time.', ['Everyone gets a chance to speak.', 'We listen to each other.', 'We are kind and respectful.'], 'Think about fairness.')
    ] },
  { id: 'F2', lesson: 6, concept: 'Circle Sharing: the steps (p 24 Activity 1)',
    explain: 'Write one word, phrase or idea you learned; pass the paper to the next person; read what is written and add your own; keep passing until everyone has written; talk about the ideas; share your favorite ideas with the whole class.',
    variants: [
      mc('easy', 'What do you write first in Circle Sharing?', 'one word, phrase, or idea from this unit', ['your home address', 'a long story', 'your friend’s homework'], 'It is something you learned or liked.'),
      fill('easy', '___ the paper to the next person in the circle.', 'Pass', ['Hide', 'Print'], 'Give it to the person beside you.', T),
      mc('medium', 'When do you stop passing the paper?', 'when everyone has written their ideas', ['after one student writes', 'when the paper is lost', 'before you read it'], 'No student should be left out.', pic('roundtable')),
      mc('medium', 'What do you do before you add your own word?', 'read what is already written', ['hide the paper', 'share it with the whole class', 'draw a poster'], 'You do not want to write the same idea again.'),
      order('Put the steps of Circle Sharing in order.', ['Write one word or idea.', 'Pass the paper to the next person.', 'Talk about the words in your group’s paper.', 'Share your favorite ideas with the whole class.'], 'The whole class comes last.')
    ] },
  { id: 'F3', lesson: 6, concept: 'The Digital Safety poster (p 24 Activity 3)',
    explain: 'The poster teaches others how to stay safe online: at least 5 safety tips, digital vocabulary, drawings or pictures, colorful and easy to read. Slogans: “Think Before You Click!”, “Stay Smart Online!”.',
    variants: [
      mc('easy', 'What does the poster teach others?', 'how to stay safe online', ['how to play football', 'how to cook', 'how to draw animals'], 'Read the name of Activity 3.', T),
      mc('easy', 'What do you need to make the poster?', 'paper, pens, and markers', ['a printer and a webcam', 'headphones and speakers', 'a locked box'], 'Read the “What You Need” box.'),
      mc('medium', 'How many safety tips should you include?', 'at least 5', ['only 1', 'exactly 2', 'no tips'], 'Read the first instruction. One hand can help you count.', pic('poster')),
      mc('medium', 'Which one is a good slogan for a digital safety poster?', 'Think Before You Click!', ['Click Before You Think!', 'Share Everything Online!', 'Never Take Breaks!'], 'Use your mind before your mouse.'),
      mc('medium', 'What should the poster look like?', 'colorful and easy to read', ['black and very small', 'long and difficult', 'empty'], 'It must catch people’s eyes.')
    ] },
  { id: 'F4', lesson: 6, concept: 'Assessment Corner: printer, speaker, keyboard (p 25 section A)',
    explain: 'A speaker produces sound from a computer, phone, or music player. A keyboard is used to type letters, numbers, and commands into a computer. A printer is used for printing text or images on paper.',
    variants: [
      fill('easy', 'A ___ is a device used for putting text or images on paper.', 'printer', ['speaker', 'keyboard', 'microphone'], 'Joury uses it at the end of the day.', T),
      fill('easy', 'A ___ is a device used to type letters, numbers, and commands into a computer.', 'keyboard', ['printer', 'speaker', 'microphone'], 'It has many buttons.', T),
      fill('medium', 'A ___ is a device that produces sound from a computer, phone, or music player.', 'speaker', ['microphone', 'keyboard', 'printer'], 'The sound comes out of it. It does not go in.'),
      mc('medium', 'What is the difference between a microphone and a speaker?', 'Sound goes into a microphone and comes out of a speaker.', ['Sound goes into a speaker and comes out of a microphone.', 'They both print on paper.', 'They both show pictures.'], 'You talk to one of them and you listen to the other.')
    ] },
  { id: 'F5', lesson: 6, boss: true, concept: 'Unit check: Life in a Digital World (Boss)',
    explain: 'Use the words of the unit, the adverbs of frequency in the right place, and stay safe online.',
    variants: [
      boss(multi('Which are roundtable rules? Choose all the correct answers.', ['Listen carefully to your classmates.', 'Be kind and respectful.', 'Try to speak in full sentences.', 'Speak only if you are the best student.'], [0, 1, 2], 'One of them is not fair.')),
      boss(table('Input or output? Does sound or text go in or come out?', ['goes in', 'comes out'], ['keyboard', 'speaker', 'microphone', 'printer'], [0, 1, 0, 1], 'Think: do you give something to the device, or does it give something to you?', 'Device')),
      boss(mc('hard', 'Which sentence is correct?', 'I am never rude online.', ['I never am rude online.', 'I am rude never online.', 'I never rude online.'], 'The adverb comes after the verb “be”.')),
      boss(build('hard', ['A keyboard', 'is used', 'to type', 'letters and numbers', 'into a computer.'], ['print'], 'Start with the name of the device.')),
      boss(mc('hard', 'Which student uses technology wisely?', 'Tarek stops after one hour and takes breaks from the screen.', ['Ali plays all night and doesn’t sleep.', 'Hany believes everything on every website.', 'Omar shares his password with everyone.'], 'Look for the student who thinks about time and health.'))
    ] }
);

/* ---------- Start Smart (pp 11-12) · bonus ---------- */
IDEAS.push(
  { id: 'S1', lesson: 1, bonus: true, concept: 'Start Smart: finish the dialog (p 11 ex 1)',
    explain: 'How are you? / What did you have this morning? / Do you have any classes this afternoon?',
    variants: [
      mc('easy', 'Nada: I’m fine, thank you. ___?\nHana: I’m very well, thanks.', 'And you', ['Where are you', 'Who are you', 'What time is it'], 'Nada asks Hana the same question.', T),
      mc('medium', 'Nada: ___ this morning?\nHana: I had cereal and juice.', 'What did you have', ['What do you have', 'Where did you go', 'When did you have'], 'Hana answers with food and a past verb.'),
      mc('medium', 'Nada: ___ this afternoon?\nHana: Yes, I do. I have English class at 2 o’clock.', 'Do you have any classes', ['Did you have any classes', 'Are you have any classes', 'What classes do you have'], 'The answer is “Yes, I do”.')
    ] },
  { id: 'S2', lesson: 1, bonus: true, concept: 'Start Smart: choose the correct answer (p 11 ex 2)',
    explain: 'He goes to school every day. The opposite of hot is cold. I would like some apple juice. A book is something you read. She is sitting on the chair.',
    variants: [
      mc('easy', 'He ___ to school every day.', 'goes', ['go', 'going', 'gone'], '“every day” = present simple with “he”.', T),
      mc('easy', 'The opposite of “hot” is ___.', 'cold', ['warm', 'cool', 'wet'], 'Think of ice.', T),
      mc('easy', 'Which word means “something you read”?', 'book', ['pen', 'chair', 'car'], 'It has pages.', T),
      mc('medium', 'I would like ___ apple juice, please.', 'some', ['a', 'an', 'the'], 'We can’t count juice.'),
      mc('medium', 'She is sitting ___ the chair.', 'on', ['from', 'at', 'under'], 'The chair is below her.')
    ] },
  { id: 'S3', lesson: 1, bonus: true, concept: 'Start Smart: fill in the blanks (p 11 ex 3)',
    explain: 'I would like some water. She reads a book every evening. It’s very cold in winter. The cat is sitting on the table. He goes to school by bus.',
    variants: [
      fill('easy', 'It’s very ___ in winter.', 'cold', ['on', 'goes'], 'We wear heavy clothes.', T),
      fill('easy', 'She reads a ___ every evening.', 'book', ['some', 'cold'], 'A noun: a thing with pages.', T),
      fill('medium', 'I would like ___ water, please.', 'some', ['on', 'book'], 'We use it with things we can’t count.'),
      fill('medium', 'He ___ to school by bus.', 'goes', ['go', 'some'], 'It is the verb of the sentence.'),
      fill('medium', 'The cat is sitting ___ the table.', 'on', ['goes', 'some'], 'It tells us where the cat is.')
    ] },
  { id: 'S4', lesson: 1, bonus: true, concept: 'Start Smart: reorder the words (p 12 ex 5)',
    explain: 'She goes to school every day. I would like some orange juice. They are playing football in the park. What time do you wake up?',
    variants: [
      build('easy', ['She', 'goes', 'to school', 'every day.'], ['go'], 'Person, verb, place, time.'),
      build('easy', ['I', 'would like', 'some', 'orange juice.'], ['a'], 'It is a polite way to ask for a drink.'),
      build('medium', ['They', 'are playing', 'football', 'in the park.'], ['is playing'], 'Person, verb, game, place.', pic('outdoor')),
      build('medium', ['What time', 'do', 'you', 'wake up?'], ['does'], 'It is a question: question words, helper, person, verb.')
    ] }
);

window.IDEAS = IDEAS;
})();
