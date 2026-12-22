/* English · Prep 1 · Term 1 · TERM REVIEW (all six units) · ministry book "English Preparatory Schools, Year One, Term 1" (Student's Book), 2026/2027
   Built on 22 Dec 2026, after all six units were live (owner's rule: the review comes last and covers every unit).
   One English book for both tracks, so there is no _ar file. `lesson` = the unit (1-6); 7 = the texts of the book's Review 1 and Review 2.
   Idea ids: unit letter (A-F, G = the book's reviews) + 7 + number: A71 … G77. Boss ideas: A76 B76 C76 D76 E76 F76 G77.
   New phrasings (not copies of the units' questions), in the units' order, easy first; every phrasing has a hint.
   Sources: units 1-6 (pp 11-99) and Review 2 (pp 101-103); the audioscripts of Review 1 (p 105-106: The Cairo Monorail Project, digital learning) and Review 2 (p 107: New Alamein, planning a career).
   Review notes:
   - The exercise pages of Review 1 (about pp 55-59) are NOT in the owner's PDFs: only its two audioscripts are used. Our own questions on them; add the printed exercises when the pages arrive.
   - Review 2: p 101 ex 1-3, p 102 ex 1-2 and ex 1 of lesson 2, p 103 ex 3-4 are asked. Not asked: writing tasks (p 102 ex 4, p 103 ex 5).
   - p 103 ex 3 gap 1 ("That's …!") accepts many words: we ask it with one word that fits and two that cannot.
   - The listening texts are told in the question in our own words; the pupil does not need the audio. */
(function () {
window.CHAPTER = { id: 'ep1rev', title: 'Term Review' };
const pic = (f, label) => ({ fig: 'photo', pic: { src: [f], label } });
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
const multi2 = (...a) => Object.assign(multi(...a), { mode: 'normal', level: 'medium' });
const table = (q, cols, items, answer, hint, poc) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: poc || 'Word', cols, items, answer, hint });
const order = (q, items, hint, o) => { const k = [2, 0, 3, 1].filter(i => i < items.length); const sh = k.map(i => items[i]); return Object.assign({ type: 'order', mode: 'normal', level: 'medium', q, items: sh, answer: items.map((_, i) => k.indexOf(i)), hint }, o); };
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });

const IDEAS = [];

/* ---------- Unit 1 · Life in a Digital World ---------- */
IDEAS.push(
  { id: 'A71', lesson: 1, concept: 'Unit 1 words: digital devices and what they do',
    explain: 'keyboard: typing. printer: printing on paper. webcam: video calls. microphone: recording your voice. smartboard: an interactive board in classrooms. ebook: a book you read on a screen.',
    variants: [
      mc('easy', 'I want my homework on paper. Which device do I need?', 'a printer', ['a webcam', 'a mouse', 'a microphone'], 'A sheet of paper comes out of it.', on(pic('p1d_joury_print', 'A girl beside a white device'), T)),
      mc('easy', 'Grandma wants to see your face when you call her. Which device do you use?', 'a webcam', ['a printer', 'a keyboard', 'a speaker'], 'It is a small camera.', T),
      term('easy', 'A book that you read on a screen.', 'ebook', ['website', 'smartboard', 'laptop'], 'It is a short word: “electronic” becomes one letter.', T),
      mc('medium', 'Which one is NOT a digital device?', 'a notebook made of paper', ['a tablet', 'a laptop', 'a smartboard'], 'Which one doesn’t need electricity?'),
      match(['keyboard', 'microphone', 'headphones', 'printer'], ['typing words', 'recording your voice', 'listening to music', 'putting text on paper'], 'Think of the part of the body you use: fingers, mouth or ears.')
    ] },
  { id: 'A72', lesson: 1, concept: 'Adverbs of frequency: meaning and place',
    explain: 'always 100%, usually 90%, often 70%, sometimes 50%, rarely 10%, never 0%. The adverb comes before the main verb but after the verb be.',
    variants: [
      mc('easy', 'Which adverb means 0%?', 'never', ['rarely', 'sometimes', 'often'], 'Not even one time!', T12),
      fill('easy', 'She does it every day, 100%. She ___ checks her emails.', 'always', ['rarely', 'never'], 'There isn’t one day without it.', T),
      mc('medium', 'Which sentence is correct?', 'Omar is usually early.', ['Omar usually is early.', 'Omar is early usually always.', 'Usually Omar early is.'], 'With the verb “be”, the adverb comes second.'),
      mc('medium', 'Which sentence is correct?', 'We often play online games.', ['We play often online games.', 'We often are play online games.', 'We plays often online games.'], 'Put the adverb before the main verb.'),
      build('medium', ['My father', 'rarely', 'uses', 'his tablet', 'at night.'], ['use'], 'Person, how often, then the verb with “-s”.')
    ] },
  { id: 'A73', lesson: 1, concept: 'Present simple: form, negative and questions',
    explain: 'We use the present simple for facts, habits and routines. he / she / it + verb + s. After do, does, don’t and doesn’t the verb has no -s.',
    variants: [
      fill('easy', 'My brother ___ to school by bus every day.', 'goes', ['go', 'going'], 'One person, and it is a habit.', on(pic('p1s_bus_wait', 'Children beside a bus'), T)),
      fill('easy', '___ you like computer games?', 'Do', ['Does', 'Are'], 'The helping verb for “you”.', T12),
      fill('medium', 'Salma doesn’t ___ a lot of time online.', 'spend', ['spends', 'spending'], '“Doesn’t” already has the “-s”.'),
      mc('medium', 'Which question is correct?', 'Does your sister use a laptop?', ['Do your sister use a laptop?', 'Does your sister uses a laptop?', 'Is your sister use a laptop?'], 'One sister = she. Then the verb without any ending.'),
      fill('medium', 'The children ___ watch TV in the morning. They are at school.', 'don’t', ['doesn’t', 'isn’t'], 'Many children = they.')
    ] },
  { id: 'A74', lesson: 1, concept: 'Tarek, Joury and Ahmed: a digital day',
    explain: 'Tarek checks his phone in the morning, does his homework first after school, and uses night mode before bedtime. Joury writes about her digital devices.',
    variants: [
      mc('easy', 'How does Tarek start his morning?', 'by checking his phone', ['by playing football', 'by washing the car', 'by cooking lunch'], 'Look at his hand.', on(pic('p1d_tarek_phone', 'A boy in his room in the morning'), T)),
      mc('medium', 'Why does Tarek use night mode before bedtime?', 'so that the screen doesn’t hurt his eyes', ['so that the tablet works faster', 'so that his friends can see him', 'so that he can print a page'], 'The room is dark. What does a very bright light do to us?', pic('p1d_tarek_night', 'A boy in bed with a tablet')),
      mc('medium', 'What does Tarek learn about technology?', 'to use it wisely', ['to use it all night', 'to hate it', 'to sell it'], 'He takes breaks from the screen.'),
      term('medium', 'The time you spend using phones or computers.', 'screen time', ['social media', 'night mode', 'website'], 'Two words. The first one is the flat part you look at.')
    ] },
  { id: 'A75', lesson: 1, concept: 'The Magic Classroom, Chapter One + capital letters',
    explain: 'The children solved the locked box by working as a team. Capital letters: the start of a sentence, names, days, months, languages, “I”.',
    variants: [
      mc('easy', 'How did the children open the locked box?', 'They shared their ideas.', ['They broke it.', 'They called the police.', 'They waited for a year.'], 'They collaborated.', on(pic('p1d_locked_box', 'Children around a box'), T)),
      term('medium', 'To work with other people as a group.', 'collaborate', ['compete', 'remind', 'type'], 'It starts with “co-”, like “cooperate”.'),
      mc('medium', 'Which word needs a capital letter?', 'monday', ['summer', 'teacher', 'morning'], 'Days need it, but seasons don’t.', T),
      mc('medium', 'my friend lives in aswan\nWhich one is correct?', 'My friend lives in Aswan.', ['my friend lives in Aswan.', 'My Friend lives in aswan.', 'My friend lives in aswan.'], 'Check the first word and the name of the city.')
    ] },
  { id: 'A76', lesson: 1, boss: true, concept: 'Unit 1 check (Boss)',
    explain: 'Adverbs of frequency, the present simple and digital devices together.',
    variants: [
      boss(table('Do or Does?', ['Do', 'Does'], ['… your parents use social media?', '… Hana type fast?', '… the printer work?', '… we need a laptop?'], [0, 1, 1, 0], 'Change each person to he, she, it, we or they.', 'Question')),
      boss(mc('hard', 'Ali ___ late, and he ___ his homework first.', 'is never – always does', ['never is – does always', 'is never – always do', 'never – always does'], 'One gap has “be” and the other has a main verb.')),
      boss(multi('Which words need a capital letter in English? Choose all the correct answers.', ['names of cities', 'months', 'languages', 'seasons'], [0, 1, 2], 'We write “in spring” with a small letter.')),
      boss(build('hard', ['Does', 'your teacher', 'usually', 'use', 'the smartboard?'], ['uses'], 'A question: helping verb, person, how often, verb.'))
    ] }
);

/* ---------- Unit 2 · Learning to Learn ---------- */
IDEAS.push(
  { id: 'B71', lesson: 2, concept: 'Learning styles: visual, auditory, kinesthetic',
    explain: 'Visual learners learn by seeing, auditory learners by hearing, kinesthetic learners by moving and touching.',
    variants: [
      mc('easy', 'Hady builds models to understand the lesson. What kind of learner is he?', 'kinesthetic', ['auditory', 'visual', 'digital'], 'He learns with his hands.', on(pic('p1l_kin_model', 'A child making something with the hands'), T)),
      mc('easy', 'Nour remembers a lesson when she hears it. What kind of learner is she?', 'auditory', ['kinesthetic', 'visual', 'careless'], 'It begins like “audio”.', T),
      mc('medium', 'Which activity is best for a visual learner?', 'drawing a colorful mind map', ['listening to a song', 'running in the playground', 'repeating words out loud'], 'It is about seeing.', pic('p1l_vis_map', 'A student with a big paper')),
      mc('medium', 'Why should you know your learning style?', 'to choose the right way to study', ['to stop studying', 'to get a new teacher', 'to finish school in one day'], 'Learning becomes easier and more enjoyable.'),
      match(['visual', 'auditory', 'kinesthetic'], ['charts and pictures', 'songs and discussions', 'experiments and models'], 'Eyes, ears, hands.')
    ] },
  { id: 'B72', lesson: 2, concept: 'can / can’t',
    explain: 'can + infinitive: able to do. can’t + infinitive: not able to do.',
    variants: [
      fill('easy', 'A fish ___ swim, but it can’t walk.', 'can', ['can’t', 'is'], 'It lives in the water.', T12),
      fill('easy', 'I ___ hear you. It is very noisy here.', 'can’t', ['can', 'don’t can'], 'Is noise helpful or not?', T12),
      mc('medium', 'Which sentence is correct?', 'She can speak English well.', ['She cans speak English well.', 'She can speaks English well.', 'She can to speak English well.'], 'No “-s” and no “to”.'),
      fill('medium', 'We can ___ better when we get enough sleep.', 'learn', ['learning', 'learns'], 'What form comes after “can”?', pic('p1l_sleep', 'A boy in bed at night'))
    ] },
  { id: 'B73', lesson: 2, concept: 'Present continuous',
    explain: 'am / is / are + verb-ing for actions happening now: now, right now, at the moment, Look!, Listen!',
    variants: [
      fill('easy', 'Listen! The girls ___.', 'are singing', ['sing', 'is singing'], 'It is happening now, and they are many.', on(pic('p1l_girls_sing', 'Three girls on a stage'), T)),
      fill('easy', 'I ___ an email at the moment.', 'am writing', ['write', 'is writing'], '“At the moment” = now. Which “be” goes with “I”?', T),
      fill('medium', 'What ___ you ___ right now?', 'are – doing', ['do – do', 'are – do'], 'Two parts: “be” before the person, “-ing” after.'),
      mc('medium', 'Which word goes with the present continuous?', 'now', ['yesterday', 'every day', 'last week'], 'The action isn’t finished yet.', T12),
      mc('medium', 'Which sentence is correct?', 'They aren’t playing now.', ['They don’t playing now.', 'They isn’t playing now.', 'They aren’t play now.'], '“Not” goes with “be”, and the verb has “-ing”.')
    ] },
  { id: 'B74', lesson: 2, concept: 'Learning together + words of the unit',
    explain: 'In groups students share opinions, solve problems and make friends. improve: make better. regularly: often at the same times. confident: sure of yourself.',
    variants: [
      mc('easy', 'What is a benefit of learning in groups?', 'You share ideas and make friends.', ['You never speak.', 'You do nothing.', 'You always lose.'], 'Two or more heads are better than one!', on(pic('p1l_group_talk', 'Children talking around a table'), T)),
      term('medium', 'Doing something often at the same times.', 'regularly', ['rarely', 'slowly', 'suddenly'], 'It ends in “-ly”, and it is about a good habit.'),
      fill('medium', 'I practice every day to ___ my English.', 'improve', ['ignore', 'hesitate'], 'I want it to be better.'),
      mc('medium', 'What is in the middle of a spidergram?', 'the main idea', ['the last detail', 'a real spider', 'the date'], 'All the legs come out of it.')
    ] },
  { id: 'B75', lesson: 2, concept: 'The Magic Classroom, Chapter Two + period and question mark',
    explain: 'Only those with respect, ambition and courage can cross the invisible bridge. The children opened the golden door by singing together: unity is the key.',
    variants: [
      mc('easy', 'What was special about the bridge?', 'It was invisible.', ['It was made of gold.', 'It was very short.', 'It was full of cars.'], 'The children couldn’t see it.', on(pic('p1l_bridge', 'Children walking high above the ground'), T)),
      mc('medium', 'How did the golden door open?', 'The children sang together.', ['The children pushed it hard.', 'Mr. Adam gave them a key.', 'It opened by itself at night.'], 'Omar had an idea about unity.', pic('p1l_door_open', 'A golden door')),
      term('medium', 'To stop for a moment because you are not sure.', 'hesitate', ['cheer', 'review', 'organize'], 'Omar did this on the bridge.'),
      mc('medium', 'Where is my pencil ___\nWhich mark is missing?', '?  question mark', ['.  period', ',  comma', '’  apostrophe'], 'Look at the first word of the sentence.', T12)
    ] },
  { id: 'B76', lesson: 2, boss: true, concept: 'Unit 2 check (Boss)',
    explain: 'Present simple for habits, present continuous for now, can for ability.',
    variants: [
      boss(table('Which learner is it?', ['visual', 'auditory', 'kinesthetic'], ['looks at pictures', 'does experiments', 'listens to explanations', 'uses colorful notes'], [0, 2, 1, 0], 'Seeing, hearing or doing?', 'What')),
      boss(mc('hard', 'She usually ___ tea, but now she ___ milk.', 'drinks – is drinking', ['is drinking – drinks', 'drink – is drinking', 'drinks – drinks'], 'One gap is a habit and one is happening now.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['He can swim.', 'We are reading now.', 'I can’t see it.', 'She is study now.'], [0, 1, 2], 'Look for a missing “-ing”.')),
      boss(build('hard', ['The students', 'are', 'doing', 'an experiment', 'at the moment.'], ['is'], 'Many students, so choose the right “be”.', pic('p1l_lab_group', 'Students at a table with glass bottles')))
    ] }
);

/* ---------- Unit 3 · Role Models ---------- */
IDEAS.push(
  { id: 'C71', lesson: 3, concept: 'Three Egyptian role models',
    explain: 'Dr. Samira Moussa: physics, cancer treatment. Dr. Gamal Hemdan: geography, “The Personality of Egypt”. Dr. Mohamed Ghoniem: kidney diseases.',
    variants: [
      mc('easy', 'What did Dr. Samira Moussa study?', 'physics', ['music', 'cooking', 'sports'], 'It is a science about atoms and energy.', on(pic('p1r_lab', 'A science room'), T)),
      mc('easy', 'What kind of doctor is Dr. Mohamed Ghoniem?', 'He helps people with kidney diseases.', ['He helps animals.', 'He fixes teeth.', 'He makes glasses.'], 'He developed new methods for transplants.', T),
      mc('medium', 'Who wrote “The Personality of Egypt”?', 'Dr. Gamal Hemdan', ['Dr. Samira Moussa', 'Dr. Mohamed Ghoniem', 'Dr. Farouq El-Baz'], 'He was a geographer.', pic('p1r_nile_land', 'A river between green and yellow land')),
      mc('medium', 'What was Dr. Samira Moussa’s wish?', 'to make cancer treatment as cheap as aspirin', ['to become a film star', 'to build a new city', 'to write a book about the Nile'], 'She wanted sick people to pay very little.'),
      match(['Dr. Samira Moussa', 'Dr. Gamal Hemdan', 'Dr. Mohamed Ghoniem'], ['science and peace', 'geography of Egypt', 'medicine and patients'], 'Start with the one who wrote about Egypt’s land.')
    ] },
  { id: 'C72', lesson: 3, concept: 'Past simple: be, regular and irregular verbs',
    explain: 'was / were. Regular: visit → visited, help → helped. Irregular: go → went, buy → bought, get → got, do → did, spend → spent.',
    variants: [
      fill('easy', 'We ___ at the park last Friday.', 'were', ['was', 'are'], 'More than one person, in the past.', on(pic('p1r_park', 'A family on the grass'), T12)),
      fill('easy', 'He ___ his mother in the kitchen yesterday.', 'helped', ['helps', 'help'], '“Yesterday” + a regular verb.', on(pic('p1r_kitchen', 'Two people in a kitchen'), T)),
      fill('medium', 'They ___ a new car last month.', 'bought', ['buyed', 'buy'], 'It is an irregular verb.', pic('p1r_new_car', 'A family beside a car')),
      mc('medium', 'What is the past of “go”?', 'went', ['goed', 'gone to', 'goes'], 'It looks like a different word!', T12),
      fill('medium', 'She ___ two hours on her project last night.', 'spent', ['spended', 'spends'], 'The last letter “d” changes.')
    ] },
  { id: 'C73', lesson: 3, concept: 'Past simple: negative and questions',
    explain: 'didn’t + infinitive. Did + person + infinitive? wasn’t / weren’t.',
    variants: [
      fill('easy', 'Nada didn’t ___ to school yesterday.', 'go', ['went', 'goes'], '“Didn’t” already shows the past.', on(pic('p1r_absent', 'An empty chair in a classroom'), T)),
      fill('medium', 'Where ___ you ___ last summer?', 'did – go', ['did – went', 'do – went'], 'Only one word shows the past.'),
      fill('medium', 'He ___ late for school. He came early.', 'wasn’t', ['didn’t', 'weren’t'], '“Late” isn’t a verb, so use “be”.', pic('p1r_early', 'A boy at a school gate')),
      mc('medium', 'Which question is correct?', 'Did your dad travel last week?', ['Did your dad traveled last week?', 'Was your dad travel last week?', 'Does your dad traveled last week?'], 'After the helping verb, use the infinitive.')
    ] },
  { id: 'C74', lesson: 3, concept: 'Prefixes and suffixes',
    explain: 'Suffixes: -ful, -er, -ist, -ment. Prefixes for opposites: un-, dis-, in-, ir-.',
    variants: [
      mc('easy', 'What is the opposite of “happy”?', 'unhappy', ['dishappy', 'inhappy', 'happyless'], 'Add two letters at the beginning.', T12),
      fill('easy', 'A person who sings is a ___.', 'singer', ['singment', 'singful'], 'We use the same ending in “teacher”.', T12),
      fill('medium', 'Thank you! You are very ___.', 'helpful', ['helpment', 'helper'], 'We need an adjective: full of help.'),
      mc('medium', 'What is the opposite of “regular”?', 'irregular', ['unregular', 'disregular', 'inregular'], 'The word starts with “r”, so the prefix ends with “r”.'),
      mc('medium', 'Which word is a noun made with “-ment”?', 'agreement', ['agreeful', 'disagree', 'agreed'], 'Look at the last four letters.')
    ] },
  { id: 'C75', lesson: 3, concept: 'The final chapter of the Magic Classroom + comma',
    explain: 'The real magic is in the values: responsibility, curiosity, teamwork, respect, determination, courage and honesty. A comma goes between items in a list and after the name of the person we speak to.',
    variants: [
      mc('easy', 'What did the children find in the final room?', 'a glowing book', ['a big cake', 'a school bus', 'a sleeping lion'], 'It was on a crystal stand.', on(pic('p1r_final_room', 'A shining room'), T)),
      mc('medium', 'Where is the real magic, according to Mr. Adam?', 'in the values the children showed', ['in the puzzles', 'in the golden key', 'in the lights'], 'Think of respect, honesty and teamwork.'),
      term('medium', 'Continuing to try, even when things are hard.', 'determination', ['curiosity', 'honesty', 'announcement'], 'People who have it never give up.'),
      mc('medium', 'Which sentence is correct?', 'I bought apples, oranges and milk.', ['I bought, apples oranges and milk.', 'I bought apples oranges, and, milk.', 'I, bought apples oranges and milk.'], 'The mark goes between the things in the list.', T)
    ] },
  { id: 'C76', lesson: 3, boss: true, concept: 'Unit 3 check (Boss)',
    explain: 'Past simple, word building and role models together.',
    variants: [
      boss(table('Regular or irregular verb?', ['regular', 'irregular'], ['help', 'buy', 'move', 'go'], [0, 1, 0, 1], 'Can you just add “-ed” or “-d”?', 'Verb')),
      boss(mc('hard', 'She ___ to the club yesterday because she ___ sick.', 'didn’t go – was', ['didn’t went – was', 'didn’t go – were', 'wasn’t go – was'], 'First: helping verb + infinitive. Second: “be” for one person.')),
      boss(multi('Which qualities make a role model? Choose all the correct answers.', ['kindness', 'determination', 'hard work', 'carelessness'], [0, 1, 2], 'One of them causes mistakes.')),
      boss(build('hard', ['What', 'did', 'your brother', 'buy', 'last week?'], ['bought'], 'Question word, helping verb, person, infinitive.'))
    ] }
);

/* ---------- Unit 4 · Smart Choices ---------- */
IDEAS.push(
  { id: 'D71', lesson: 4, concept: 'Unit 4 words: decision, consequence, risk, careless …',
    explain: 'decision: a choice you make. consequence: the result of an action. risk: the chance that something bad may happen. careless: not caring about your actions. recover: return to normal health.',
    variants: [
      term('easy', 'A choice you make.', 'decision', ['injury', 'benefit', 'habit'], 'The verb is “decide”.', T),
      fill('easy', 'It’s important to think about the ___ of your actions before you choose.', 'consequences', ['injuries', 'invitations'], 'They are the results.', T),
      fill('medium', 'He received an ___ while playing football yesterday.', 'injury', ['impact', 'ambition'], 'Now his leg hurts.'),
      fill('medium', 'Don’t ___ the advice of your parents; they know what’s best.', 'ignore', ['follow', 'evaluate'], 'It means “not pay attention to”.', pic('p1s_ask_parents_h', 'A boy talking to his parents')),
      mc('medium', 'Which student is careless?', 'He leaves his books on the floor.', ['He checks his answers twice.', 'He finishes his homework early.', 'He asks before he decides.'], 'He doesn’t care about his things.', pic('p1s_careless', 'A boy in a room'))
    ] },
  { id: 'D72', lesson: 4, concept: 'The first conditional',
    explain: 'If + present simple, will + infinitive: If it rains tomorrow, we will stay indoors.',
    variants: [
      fill('easy', 'If it rains tomorrow, we ___ indoors.', 'will stay', ['stay', 'stayed'], 'It is the result in the future.', on(pic('p1g_cold_window', 'Two boys beside a window'), T)),
      fill('easy', 'If you ___ hard, you will pass the exam.', 'study', ['will study', 'studies'], 'After “If” use the present simple.', on(pic('p1s_study_hard', 'A girl at a desk in the evening'), T)),
      fill('medium', 'If she ___ early, she will miss the bus.', 'doesn’t leave', ['won’t leave', 'don’t leave'], 'Negative present simple for “she”.', pic('p1s_bus_wait', 'Children beside a bus')),
      mc('medium', 'Which sentence is correct?', 'If you eat too much candy, you will feel sick.', ['If you will eat too much candy, you feel sick.', 'If you eats too much candy, you will feel sick.', 'If you eat too much candy, you will feeling sick.'], '“Will” is in the result part only.', pic('p1s_candy_sick', 'A child and sweets')),
      build('medium', ['If', 'he trains well,', 'he', 'will win', 'the race.'], ['wins'], 'The condition first, then the result with “will”.')
    ] },
  { id: 'D73', lesson: 4, concept: 'should / shouldn’t: giving advice',
    explain: 'should / shouldn’t + infinitive for advice.',
    variants: [
      fill('easy', 'You look tired. You ___ go to bed early.', 'should', ['shouldn’t', 'should to'], 'Is it good advice?', T12),
      fill('easy', 'You ___ play video games all night.', 'shouldn’t', ['should', 'shouldn’t to'], 'Look at the time!', on(pic('p1s_games_night', 'A child with a game at night'), T12)),
      mc('medium', '“I have a test tomorrow and I’m nervous.” What is the best advice?', 'You should review your notes and sleep well.', ['You should forget the test.', 'You shouldn’t open your book.', 'You should play all night.'], 'Which one helps her to pass?', pic('p1s_nervous', 'A student at a desk')),
      mc('medium', 'Which sentence is correct?', 'He should ask his teacher.', ['He shoulds ask his teacher.', 'He should asks his teacher.', 'He should to ask his teacher.'], 'Nothing changes after “he”.')
    ] },
  { id: 'D74', lesson: 4, concept: 'Youssef and Adam: smart decisions',
    explain: 'Youssef invited only close, responsible friends and explained his decision politely. Adam rested after his injury, recovered, and won the next race.',
    variants: [
      mc('easy', 'Why didn’t Adam run in the big race?', 'His foot was injured.', ['He lost his shoes.', 'He was late.', 'He didn’t like running.'], 'Something happened to him in training.', on(pic('p1s_adam_rest', 'A boy resting'), T)),
      mc('easy', 'What was the result of Adam’s wise choice?', 'He won a gold medal in the next race.', ['He stopped sports.', 'He lost his friends.', 'He moved to another city.'], 'First he recovered, and then …', T),
      mc('medium', 'What was Youssef’s problem?', 'Two classmates asked to join his small party.', ['He forgot his birthday.', 'His cake fell down.', 'No one came to his party.'], 'He had invited only eight close friends.', pic('p1s_youssef_think', 'A boy thinking')),
      mc('medium', 'What do Youssef and Adam both do before they decide?', 'They think about the good and bad sides.', ['They choose quickly.', 'They ask no one and wait.', 'They follow the crowd.'], 'They “evaluate” their choices.')
    ] },
  { id: 'D75', lesson: 4, concept: 'Synonyms, antonyms, the Dream Team (Chapter One), exclamation point',
    explain: 'Synonym = same meaning (decision – choice). Antonym = opposite meaning (positive – negative). Each member of the Dream Team has a role.',
    variants: [
      mc('easy', 'What is the antonym of “positive”?', 'negative', ['hopeful', 'good', 'possible'], 'It is the word for the bad side.', T12),
      mc('easy', 'What is the synonym of “consequence”?', 'result', ['reason', 'question', 'beginning'], 'It comes after the action.', T12),
      mc('medium', 'What did the team decide to build?', 'a Water-Saving Machine', ['a car', 'a school', 'a boat'], 'They wanted to help their village.', pic('p1s_omar_pipes', 'A boy with metal pipes')),
      mc('medium', 'Why did Lily feel left out in the first meeting?', 'Her ideas were ignored.', ['She came late.', 'She lost her bag.', 'She didn’t like machines.'], 'No one listened to her.', pic('p1s_lily_left', 'A girl standing alone')),
      mc('medium', 'Wow! That’s a big dog ___\nWhich mark is missing?', '!  exclamation point', ['?  question mark', ',  comma', '’  apostrophe'], 'The first word shows a strong emotion.', on(pic('p1s_big_dog', 'A child and a dog'), T12))
    ] },
  { id: 'D76', lesson: 4, boss: true, concept: 'Unit 4 check (Boss)',
    explain: 'First conditional, advice and the words of decisions together.',
    variants: [
      boss(table('Is it a condition or a result?', ['condition', 'result'], ['If you waste water', 'you will feel better', 'If he asks for help', 'we will be late'], [0, 1, 0, 1], 'Look for “If” and “will”.', 'Part')),
      boss(mc('hard', 'If you ___ tired, you ___ rest.', 'are – should', ['will be – should', 'are – should to', 'were – shouldn’t'], 'First: present simple of “be”. Second: good advice.')),
      boss(multi('Which steps help you make a smart choice? Choose all the correct answers.', ['think about the consequences', 'ask for advice', 'compare your options', 'decide without thinking'], [0, 1, 2], 'One of them leads to mistakes.')),
      boss(build('hard', ['If', 'you don’t', 'ask for advice,', 'you may', 'make a mistake.'], ['doesn’t'], 'Condition with “you”, then the result.'))
    ] }
);

/* ---------- Unit 5 · Future Dreams ---------- */
IDEAS.push(
  { id: 'E71', lesson: 5, concept: 'Unit 5 words: ambition, passion, opportunity, talent, effort …',
    explain: 'ambition: something you strongly want to achieve. passion: something you love very much. talent: natural ability. opportunity: a good chance. profession: a job that needs special training.',
    variants: [
      fill('easy', 'She has a real ___ for art; she paints every day.', 'passion', ['injury', 'risk'], 'She loves it very much.', on(pic('p1j_paint_girl', 'A girl with a brush'), T)),
      term('easy', 'A natural ability to do something well.', 'talent', ['effort', 'plan', 'mistake'], 'You are born with it.', on(pic('p1l_piano', 'A girl at a piano'), T)),
      fill('medium', 'Learning new skills can open up many ___.', 'opportunities', ['injuries', 'problems'], 'They are good chances.'),
      term('medium', 'A job that needs special training.', 'profession', ['passion', 'ambition', 'dream'], 'A doctor and an engineer each have one.'),
      match(['ambition', 'talent', 'effort', 'opportunity'], ['something you strongly want', 'a natural ability', 'trying hard', 'a good chance'], 'Start with the one about hard work.')
    ] },
  { id: 'E72', lesson: 5, concept: 'be + going to: future plans',
    explain: 'am / is / are + going to + infinitive for plans, intentions and predictions with evidence.',
    variants: [
      fill('easy', 'They ___ their grandparents next month.', 'are going to visit', ['visit', 'is going to visit'], 'It is a plan. How many people?', on(pic('p1j_visit', 'A boy in front of a house door'), T)),
      fill('easy', 'Look at the clouds! It ___ rain.', 'is going to', ['are going to', 'going to'], 'It = one thing.', on(pic('p1j_clouds', 'A boy looking up in the street'), T)),
      mc('medium', 'What is the negative of “I am going to travel”?', 'I’m not going to travel.', ['I don’t going to travel.', 'I’m going not travel.', 'I amn’t go to travel.'], '“Not” comes after “be”.'),
      fill('medium', '___ Hana going to study medicine?', 'Is', ['Does', 'Are'], 'The question starts with “be” for one girl.', T12),
      build('medium', ['We', 'are', 'going to', 'join', 'the club.'], ['joining'], 'Person, “be”, “going to”, infinitive.', pic('p1j_club', 'Two children with sports bags'))
    ] },
  { id: 'E73', lesson: 5, concept: 'Omar’s plan and the vet',
    explain: 'Omar loves helping people, so he wants to become a doctor: university, medicine, training in hospitals. A vet treats animals.',
    variants: [
      mc('easy', 'What does Omar want to become?', 'a doctor', ['a pilot', 'a cook', 'a singer'], 'He wants to study medicine.', T),
      mc('easy', 'What does a vet do?', 'treats sick animals', ['builds houses', 'drives a train', 'writes songs'], 'Look at who is with the man.', on(pic('p1j_vet_cat', 'A man holding a cat'), T)),
      order('Put the steps to become a doctor in order.', ['Finish school.', 'Study medicine at university.', 'Train in a hospital.', 'Look after your own patients.'], 'Your own patients come at the end.', {}),
      mc('medium', 'What does Omar remember when he is tired of studying?', 'He is working for his future.', ['He has a new phone.', 'He can sleep all day.', 'His friends are playing.'], 'It helps him to continue.', pic('p1j_omar_tired', 'A boy with many books'))
    ] },
  { id: 'E74', lesson: 5, concept: 'Collocations + apostrophe',
    explain: 'score goals, have a job, build a machine, match a talent. Apostrophe: Noha’s book, the teachers’ room, I’m, don’t.',
    variants: [
      fill('easy', 'He can ___ goals in every match.', 'score', ['build', 'make a'], 'We say it in football.', on(pic('p1j_goal_ball', 'A boy and a ball'), T12)),
      fill('easy', 'They want to ___ a new machine.', 'build', ['score', 'have a job'], 'They need tools and pipes.', T12),
      mc('medium', 'The bag belongs to Ali. It is ___.', 'Ali’s bag', ['Alis bag', 'Alis’ bag', 'Ali bag’s'], 'One person: mark, then “s”.', T),
      mc('medium', 'What is the short form of “She will”?', 'She’ll', ['She’wll', 'Shell’', 'Sh’ll'], 'The mark takes the place of two letters.')
    ] },
  { id: 'E75', lesson: 5, concept: 'The Dream Team, Chapter Two',
    explain: 'The machine didn’t work at first. Sara reminded the team of their purpose, Lily found her voice, and no one blamed Karim for his mistake. The machine uses rainwater.',
    variants: [
      mc('easy', 'What did the machine use to water the plants?', 'rainwater', ['salty water', 'juice', 'hot water'], 'It falls from the clouds.', on(pic('p1j_m_works', 'A machine and plants'), T)),
      mc('medium', 'What did the team do when Karim made a mistake?', 'They helped him fix it.', ['They blamed him.', 'They left him alone.', 'They stopped the project.'], 'Good friends support each other.', pic('p1j_m_karim', 'Three children and a pipe')),
      mc('medium', 'How did Lily change?', 'She was shy, but she found her voice.', ['She was happy, but she left the team.', 'She was tall, but she became short.', 'She was a judge, but she became a teacher.'], 'Now she speaks in front of everyone.', pic('p1j_m_lily', 'A girl talking to her friends')),
      mc('medium', 'What was the real purpose of the machine?', 'to save water and help people', ['to make noise', 'to get rich', 'to win at any price'], 'Remember the name of the machine.')
    ] },
  { id: 'E76', lesson: 5, boss: true, concept: 'Unit 5 check (Boss)',
    explain: 'going to, collocations and dreams together.',
    variants: [
      boss(table('am, is or are?', ['am', 'is', 'are'], ['I ___ going to help.', 'My friends ___ going to win.', 'Sara ___ going to paint.', 'It ___ going to fall.'], [0, 2, 1, 1], 'Change each person to I, he, she, it or they.', 'Sentence')),
      boss(mc('hard', 'She is good at math, so she ___ going to ___ engineering.', 'is – study', ['is – studying', 'are – study', 'does – study'], 'Right “be”, then infinitive.')),
      boss(multi('Which are correct collocations? Choose all the correct answers.', ['score a goal', 'have a job', 'build a machine', 'score a talent'], [0, 1, 2], 'One verb doesn’t go with its noun.')),
      boss(build('hard', ['Are', 'the twins', 'going to', 'participate', 'in the competition?'], ['participating'], 'A question starts with “be”.', pic('p1j_twins', 'Two girls who look the same')))
    ] }
);

/* ---------- Unit 6 · Global Citizens ---------- */
IDEAS.push(
  { id: 'F71', lesson: 6, concept: 'Unit 6 words: volunteer, responsibility, environment, reduce, impact …',
    explain: 'volunteer: help without being paid. environment: the natural world around us. reduce: make less. impact: a strong effect. reusable: able to be used again.',
    variants: [
      fill('easy', 'We need to ___ the amount of waste we produce.', 'reduce', ['increase', 'forget'], 'Less waste is better.', on(pic('p1g_recycle', 'A boy with three bins'), T)),
      term('easy', 'The natural world around us.', 'environment', ['competition', 'education', 'decision'], 'Air, land and water.', on(pic('p1g_sea_clean', 'Fish and plants under the water'), T)),
      fill('medium', 'His ___ on the local community was very positive.', 'impact', ['injury', 'danger'], 'It means “strong effect”.', pic('p1g_hani_tree', 'A boy and a man in a street')),
      mc('medium', 'Which item is reusable?', 'a cloth bag', ['a used tissue', 'a burnt match', 'an eaten apple'], 'You can use it again tomorrow.', pic('p1g_shop_bag', 'A boy at a vegetable stall')),
      match(['volunteer', 'reduce', 'protect', 'participate'], ['help without being paid', 'make less', 'keep safe', 'take part'], 'All four are verbs. Start with the easy one: “part”.')
    ] },
  { id: 'F72', lesson: 6, concept: 'must / mustn’t',
    explain: 'must = necessary. mustn’t = not allowed. Both take the infinitive.',
    variants: [
      fill('easy', 'You ___ forget your passport if you want to travel.', 'mustn’t', ['must', 'mustn’t to'], 'Can you travel without it?', on(pic('p1j_travel', 'A boy with a suitcase'), T12)),
      fill('easy', 'You ___ make noise in the library.', 'mustn’t', ['must', 'musts'], 'Other people are reading.', on(pic('p1g_noisy_lib', 'A boy with a phone in a library'), T12)),
      fill('easy', 'You ___ wear a seat belt in the car.', 'must', ['mustn’t', 'must to'], 'It keeps you safe.', T12),
      mc('medium', '“It is necessary to save water.” Which sentence has the same meaning?', 'We must save water.', ['We mustn’t save water.', 'We saved water.', 'We are saving water.'], 'Which small word means “necessary”?'),
      mc('medium', 'Which sentence is correct?', 'She must be on time.', ['She must to be on time.', 'She musts be on time.', 'She must is on time.'], 'The infinitive of “is” comes after the rule word.')
    ] },
  { id: 'F73', lesson: 6, concept: 'Connectors: because, so, although',
    explain: 'because = cause, so = result, although = contrast.',
    variants: [
      fill('easy', 'I drank some water ___ I was thirsty.', 'because', ['so', 'although'], 'Why did I drink?', T12),
      fill('easy', 'It was very hot, ___ we opened the window.', 'so', ['because', 'although'], 'Opening the window is the result.', T12),
      fill('medium', '___ the exam was difficult, she got high marks.', 'Although', ['Because', 'So'], 'We didn’t expect it: two opposite ideas.', pic('p1s_study_hard', 'A girl at a desk in the evening')),
      fill('medium', 'The turtle is in danger ___ people throw plastic into the sea.', 'because', ['so', 'although'], 'The second part is the reason.', pic('p1g_turtle', 'A turtle under the water'))
    ] },
  { id: 'F74', lesson: 6, concept: 'Global citizens: Hani, Mariam and Ziad, the oceans',
    explain: 'Global citizens respect all cultures, volunteer, and protect the planet. Small actions make a big difference.',
    variants: [
      mc('easy', 'What do global citizens do?', 'respect people from all cultures', ['speak only to their friends', 'throw rubbish into the sea', 'laugh at other languages'], 'Look at the four friends.', on(pic('p1g_cultures', 'Four children in different clothes'), T)),
      mc('medium', 'How do Mariam and Ziad help their community?', 'They clean the park and plant flowers.', ['They sell ice cream.', 'They build a bridge.', 'They teach swimming.'], 'They need gloves for this work.', pic('p1g_park_clean', 'A girl and a boy in a park')),
      mc('medium', 'Why are our oceans in danger?', 'because of rubbish and plastic', ['because of the moon', 'because of the fish', 'because of small boats'], 'Look at the sand.', pic('p1g_sea_dirty', 'A beach with things on the sand')),
      mc('medium', 'What can we say about small actions?', 'They can make a big difference.', ['They are useless.', 'They are only for adults.', 'They hurt the planet.'], 'One bottle, one tree, one kind word …', T)
    ] },
  { id: 'F75', lesson: 6, concept: 'The Dream Team, Chapter Three + capital letters and marks',
    explain: 'Another team won first prize, but the teacher called Sara’s team “the real winners”: honesty, cooperation and teamwork are more important than a trophy.',
    variants: [
      mc('easy', 'What did the teacher call Sara and her friends?', '“the real winners”', ['“the late team”', '“the quiet students”', '“the lucky visitors”'], 'He was very proud of them.', on(pic('p1g_fair_teacher', 'A man and children'), T)),
      mc('medium', 'What is more important than a trophy?', 'values like honesty and teamwork', ['a bigger trophy', 'expensive clothes', 'a famous name'], 'It is something in the heart, not in the hand.', pic('p1g_t_trophy', 'A golden cup')),
      mc('medium', 'let s help the planet\nWhich one is correct?', 'Let’s help the planet!', ['Lets help the planet!', 'let’s help the planet!', 'Let’s help the planet?'], 'Three checks: first letter, short form, last mark.'),
      mc('medium', 'Which is a good first line for a social media post?', 'Do you want to save our planet?', ['This is my homework.', 'The end.', 'I don’t know what to write.'], 'Which one speaks to the reader?', T)
    ] },
  { id: 'F76', lesson: 6, boss: true, concept: 'Unit 6 check (Boss)',
    explain: 'must / mustn’t, connectors and citizenship together.',
    variants: [
      boss(table('must or mustn’t?', ['must', 'mustn’t'], ['… respect old people.', '… waste food.', '… protect animals.', '… be unfair.'], [0, 1, 0, 1], 'Necessary, or not allowed?', 'We …')),
      boss(mc('hard', '___ it was late, he helped his neighbor ___ he is kind.', 'Although – because', ['Because – although', 'So – because', 'Although – so'], 'First: contrast. Second: reason.')),
      boss(multi('How can we protect the oceans? Choose all the correct answers.', ['use reusable bottles', 'join beach clean-ups', 'teach other people', 'leave bags on the beach'], [0, 1, 2], 'One of them makes the problem bigger.')),
      boss(build('hard', ['We', 'mustn’t', 'throw plastic', 'because', 'it hurts sea animals.'], ['although'], 'Rule first, then the reason.', pic('p1g_turtle', 'A turtle under the water')))
    ] }
);

/* ---------- The texts of the book's Review 1 and Review 2 ---------- */
IDEAS.push(
  { id: 'G71', lesson: 7, concept: 'Review 1 text: The Cairo Monorail (audioscript p 105)',
    explain: 'The Cairo Monorail helps solve traffic problems. It runs above the ground on a single rail, uses electricity, and connects downtown Cairo with Giza and the New Administrative Capital.',
    variants: [
      mc('easy', 'The Cairo Monorail runs above the ground on a single rail.\nHow many rails does it use?', 'one', ['two', 'three', 'four'], '“Mono-” and “single” have the same meaning.', on(pic('p1v_monorail', 'A train high above a street'), T)),
      mc('medium', 'The monorail runs above the ground, so it ___.', 'doesn’t get stuck in traffic', ['needs a lot of fuel', 'stops at every red light', 'goes under the river'], 'Where are the cars, and where is the train?', pic('p1v_monorail', 'A train high above a street')),
      mc('medium', 'The monorail uses electricity instead of fuel.\nWhat is the benefit?', 'It reduces pollution.', ['It makes more noise.', 'It is slower.', 'It costs more time.'], 'Think of the air of the city.'),
      mc('medium', 'One goal of the project is to encourage people to use public transportation.\nWhat is public transportation?', 'trains and buses for everyone', ['private cars', 'bikes for children', 'boats for tourists only'], '“Public” means “for all the people”.')
    ] },
  { id: 'G72', lesson: 7, concept: 'Review 1 text: digital learning (audioscript p 106)',
    explain: 'With tablets, smartboards and smartphones students can learn anywhere. Online learning needs focus and motivation. Teachers and community support are still very important.',
    variants: [
      mc('easy', 'With digital devices, where can students learn?', 'anywhere', ['only at school', 'only in a library', 'nowhere'], 'They can carry a tablet with them.', on(pic('p1l_tablets_group', 'Students with flat screens'), T)),
      mc('medium', 'What does a student need for online learning?', 'focus and motivation', ['a loud TV', 'a new school bag', 'a big garden'], 'No one sits beside him to remind him.'),
      mc('medium', '“Technology alone isn’t enough.” What does it mean?', 'We still need teachers.', ['We don’t need schools.', 'We must buy more phones.', 'Devices are always bad.'], 'Who explains, helps and encourages?')
    ] },
  { id: 'G73', lesson: 7, concept: 'Review 2 text: New Alamein City (p 101 ex 1, audioscript p 107)',
    explain: 'New Alamein is a fourth-generation city on the North Coast of Egypt. It has sandy beaches, luxury resorts, international restaurants, culture centers and universities. It can compete with famous tourist destinations.',
    variants: [
      mc('easy', 'New Alamein is on the North Coast of Egypt.\nWhat can visitors enjoy there?', 'sandy beaches', ['snowy mountains', 'a space station', 'a rainforest'], 'It is a city beside the sea.', on(pic('p1v_alamein', 'Tall buildings beside the sea'), T)),
      mc('medium', 'New Alamein has advanced technology and smart planning. How is it described?', 'a fourth-generation city', ['a third-generation city', 'a historical town', 'a small coastal village'], 'It is one of the newest cities. Choose the bigger number.'),
      fill('medium', 'The city aims to ___ with the most famous tourist destinations.', 'compete', ['lose', 'forget'], 'It wants to be as good as them, or better.', pic('p1v_alamein', 'Tall buildings beside the sea')),
      mc('medium', 'New Alamein has culture centers. What do they show visitors?', 'Egypt’s rich history', ['the price of cars', 'football results', 'the weather on the moon'], '“Culture” is about people, art and the past.'),
      mc('medium', 'Thousands of people visit New Alamein every year. What is the effect?', 'It helps tourism and the economy.', ['It closes the hotels.', 'It makes the sea salty.', 'It stops the trains.'], 'Visitors stay, eat and shop there.')
    ] },
  { id: 'G74', lesson: 7, concept: 'Review 2 passage: Sara’s hard decision (pp 101-102 ex 3)',
    explain: 'Sara had to choose between a beach clean-up and relaxing at home. She wanted to be responsible, so she joined. She felt proud and made new friends.',
    variants: [
      mc('easy', 'Sara can join a beach clean-up or stay home to relax. What is her problem?', 'choosing between two things', ['losing her bag', 'missing the bus', 'failing an exam'], 'She has to make a decision.', on(pic('p1v_sofa', 'A girl on a sofa, thinking'), T)),
      mc('medium', 'Sara wanted to be responsible and do something positive. What did she choose?', 'to join the clean-up', ['to stay home', 'to go shopping', 'to watch a film'], 'Which choice helps other people?', pic('p1v_sofa', 'A girl on a sofa, thinking')),
      mc('medium', 'What was the result of Sara’s choice?', 'She felt proud and made new friends.', ['She felt sad and went home.', 'She made no impact.', 'She lost her friends.'], 'Look at the group on the beach.', pic('p1g_beach_team', 'Children with bags on a beach')),
      mc('medium', 'What lesson can we learn from Sara’s story?', 'A small action can make a big impact.', ['Relaxing is always better.', 'Never go to the beach.', 'Friends decide for us.'], 'It is the same idea as in Unit 6.')
    ] },
  { id: 'G75', lesson: 7, concept: 'Review 2: smart decisions and the dialog of Maya and Samir (pp 102-103)',
    explain: 'To make a smart choice, study the options carefully, look at the positive and negative sides, and ask an adult for help. Every smart choice has an impact on your life.',
    variants: [
      fill('easy', 'If you can’t ___ a decision on your own, ask an adult for help.', 'make', ['do', 'score'], 'Which verb goes with “a decision”?', T),
      fill('medium', 'Keep in mind that every smart choice has an ___ on your life.', 'impact', ['injury', 'option'], 'It means “effect”.'),
      fill('medium', 'Look at the positive and the ___ side of every option.', 'negative', ['smart', 'happy'], 'It is the opposite of “positive”.', pic('p1s_t_sign', 'A post with two arrows')),
      fill('medium', 'Samir: “I’m going to volunteer in the project.”\nMaya: “That’s ___! I’d love to be a part of it, too.”', 'great', ['terrible', 'careless'], 'Maya likes the idea.', pic('p1v_dialog', 'A girl and a boy talking')),
      fill('medium', 'Maya: “If we don’t act now, the consequences will be negative.”\nSamir: “You’re right. We ___ start now.”', 'must', ['mustn’t', 'must to'], 'It is necessary.', pic('p1v_dialog', 'A girl and a boy talking'))
    ] },
  { id: 'G76', lesson: 7, concept: 'Review 2: the grammar of the term (p 103 ex 4)',
    explain: 'Six grammar points: present simple, present continuous, past simple, first conditional, going to, must.',
    variants: [
      fill('easy', 'What ___ right now?', 'are you doing', ['do you do', 'did you do'], '“Right now” = this minute.', T),
      mc('medium', 'If you ___ hard, you will pass the exam.', 'study', ['studies', 'studied', 'will study'], 'Condition with “you”: present simple.', T),
      mc('medium', 'Which time word goes with “They are going to visit …”?', 'next month', ['last month', 'yesterday', 'two days ago'], '“Going to” is for the future.', T),
      mc('medium', 'Which sentence is about a habit?', 'He plays tennis every Friday.', ['He is playing tennis now.', 'He played tennis yesterday.', 'He is going to play tennis tomorrow.'], 'It happens again and again.')
    ] },
  { id: 'G77', lesson: 7, boss: true, concept: 'The whole term (Boss)',
    explain: 'All the tenses of the term: present simple (habits), present continuous (now), past simple (finished), going to (plans).',
    variants: [
      boss(table('Now, past or future?', ['now', 'past', 'future'], ['She is reading.', 'We went to Aswan.', 'I am going to travel.', 'They bought a house.'], [0, 1, 2, 1], 'Look at the form of each verb.', 'Sentence')),
      boss(mc('hard', 'Yesterday I ___ my room, and now I ___ a book.', 'cleaned – am reading', ['clean – am reading', 'cleaned – read', 'am cleaning – read'], 'Match each verb with its time word.')),
      boss(multi('Being a global citizen means … Choose all the correct answers.', ['respecting others', 'thinking about how your actions affect the world', 'helping with global problems', 'caring only about yourself'], [0, 1, 2], 'One of them forgets the rest of the world.')),
      boss(mc('hard', 'Planning your future career starts with ___.', 'knowing your talents and interests', ['buying new clothes', 'copying your friend', 'waiting for luck'], 'Look inside yourself first.')),
      boss(build('hard', ['If', 'we all', 'help,', 'the world', 'will be', 'a better place.'], ['was'], 'First conditional: condition, then “will”.', pic('p1g_cultures', 'Four children in different clothes')))
    ] }
);

window.IDEAS = IDEAS;
})();
