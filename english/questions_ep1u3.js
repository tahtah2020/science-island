/* English · Prep 1 · Term 1 · Unit 3 "Role Models" · ministry book "English Preparatory Schools, Year One, Term 1" (Student's Book), 2026/2027 (book pages 41-54)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 An Egyptian Hero: Dr. Samira Moussa (pp 42-43) · 2 Heroes and Role Models + past simple (pp 44-45) · 3 A Great Egyptian Thinker: Dr. Gamal Hemdan + suffixes and prefixes (pp 46-47)
            4 Story Time: The Magic Classroom, Chapter Three "The Greatest Lessons" (pp 48-49) · 5 A Hero Who Made a Difference: Dr. Mohamed Ghoniem + comma (pp 50-51) · 6 Team-Project Roundtable (p 52) + Assessment Corner (p 53).
   Idea letters (one per lesson): M, N, O, P, Q, R. S is used by Unit 1 (Start Smart). Next free: T.  Boss ideas: M6, N8, O7, P6, Q7, R6.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · timed = easy recall · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep1u3 on branch images), english/assets/p1r_*.webp. No real person is drawn (Dr. Samira Moussa, Dr. Gamal Hemdan, Dr. Mohamed Ghoniem, Ahmed El-Mansy): only places, things and ordinary people.
   Review notes:
   - Review 1 (pp 55-58) is NOT asked: owner's rule, the term review is added only after all the units of the term are live.
   - Listening is not asked: p 44 ex 3 (Noha's post, true/false) and ex 4 (Ahmed El-Mansy) have only a QR code, no printed text. The definitions of p 44 ex 2 ARE printed, so they are asked.
   - Open tasks are not asked: p 42 ex 1, p 43 ex 5, p 44 ex 1 and 5, p 46 ex 1, p 48 ex 1, p 49 ex 6, p 51 task 2, p 52 Activities 1-2 and the poster itself, p 53 section D; p 54 (My Self-Reflection) is a checklist.
   - p 45 ex 6-8 and p 53 ex 3: answers follow the two printed Tips (the book prints no key). Ex 7 item 4 "She isn't visiting her grandpa" is present continuous; in the past SIMPLE it is "She didn't visit her grandpa".
   - p 47 table: tourist, agreement, thinker = noun (powerful = adjective is printed). Ex 5: help + ful, pay + ment, sing + er; "helper" is also a word, so it is never a wrong option.
   - p 49 ex 5 question 2 (How did the children show honesty?): answered by Mr. Adam's words, "doing the right thing even when no one was watching".
   - p 50 gaps: 1 hero, 2 determined, 3 achievements, 4 community, 5 inspires, 6 difference, 7 healthier. The wrong options never fit the gap.
   - p 51 Practice: "I studied English, math, science, and had some rest." The comma before "and" follows the book's own example (bananas, and grapes). */
(function () {
window.CHAPTER = { id: 'ep1u3', title: 'Role Models' };
const LAB = {
  t_microscope: 'A tool from a science lab', t_medal: 'A round gold thing on a ribbon', t_university: 'A big stone building with columns', t_globe: 'A round ball on a wooden stand', t_books: 'Closed books and a pen',
  lab: 'An old laboratory in the evening', stars_girl: 'A girl on a roof in the evening', firefighter: 'A man in a yellow helmet carrying a boy', help_bags: 'A boy and an old man on a street', climb: 'A boy on a rocky hill', girls_hope: 'Three girls in white coats at a window', plane: 'A plane over the sea', ward: 'A doctor beside an old man in bed', class_science: 'A man in front of a class',
  look_up: 'A boy and a man on a sports field', encourage: 'Two girls together', study_eng: 'A boy at a desk with books', new_car: 'A family beside a car', grandma: 'A girl and an old woman', absent: 'A classroom with one empty chair', moving: 'A family with boxes and a truck', sick: 'A girl in bed in the daytime', beach: 'Children on a beach', dad_travel: 'A man with a suitcase', brother_hw: 'Two brothers at a table', grandpa: 'A girl and an old man on a sofa', late: 'A boy running with a school bag', early: 'A boy at a school gate', kitchen: 'A boy and his mother in a kitchen', trip_bus: 'Children in a bus', new_job: 'A man and a woman in an office', park: 'A family on the grass',
  map_desk: 'A desk with a map and a compass', writer_desk: 'A desk with papers at night', canal: 'A ship between two sandy banks', nile_land: 'Green land and a river from above', award: 'A frame and a gold medal on a cushion', thinker: 'A boy sitting at a window', tourist: 'A man with a camera in a market', singer: 'A girl on a stage', pay: 'Two hands and some coins', sad_boy: 'A boy sitting alone', litter: 'A boy in a park with a can',
  final_room: 'Three children in a magical room', glow_close: 'Something bright in a dark room', mr_adam: 'A man and three children in a golden light', solve: 'Three children on the floor of a magical room', grin: 'A boy in a red T-shirt', proud: 'Three children walking into a classroom', wallet: 'A boy and a man on a street', online: 'A boy with a laptop',
  surgeon: 'Doctors in green clothes in a hospital', listen_patient: 'A doctor and an old man', young_doctors: 'Four people in white coats', street_happy: 'People in a clean green street', fruit: 'A shopping basket', ask_help: 'A boy and a girl at a desk', unsure: 'Two boys and a bicycle', rest: 'A boy on a sofa and some books', poster_make: 'A girl and a boy with a big paper board', swim_small: 'A small girl at a swimming pool', swim_win: 'A girl beside a swimming pool', swim_school: 'Children and a coach at a pool', family_cheer: 'People in the seats beside a pool', team_win: 'Five boys on a football field', canal_flag: 'A flag beside a canal',
  leader: 'A girl standing in front of three students', aud_teacher: 'A teacher in front of her class', roundtable: 'Five students sitting around a round table'
};
const OLD = { leader: 'p1l_', aud_teacher: 'p1l_', roundtable: 'p1d_' };
const pic = f => ({ fig: 'photo', pic: { src: [(OLD[f] || 'p1r_') + f], label: LAB[f] || 'A picture for the question' } });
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

/* ---------- Lesson 1 · An Egyptian Hero (pp 42-43) ---------- */
IDEAS.push(
  { id: 'M1', lesson: 1, concept: 'Words: hero, kind, determined, achievement (p 43 ex 4)',
    explain: 'hero: a person who does great things for others. kind: friendly and caring. determined: not giving up easily. achievement: success in reaching a goal.',
    variants: [
      term('easy', 'A person who does great things for others.', 'hero', ['wish', 'research', 'aspirin'], 'The title of Lesson 1 calls Dr. Samira Moussa an Egyptian …', T),
      term('easy', 'Friendly and caring.', 'kind', ['sad', 'afraid', 'famous'], 'It has only four letters. You say it about a person who helps you.', T),
      term('medium', 'Not giving up easily.', 'determined', ['kind', 'cheap', 'young'], 'It is an adjective that ends in “-ed”.', pic('climb')),
      term('medium', 'Success in reaching a goal.', 'achievement', ['accident', 'community', 'hero'], 'It is a noun that ends in “-ment”.'),
      match(['hero', 'kind', 'determined', 'achievement'], ['a person who does great things for others', 'friendly and caring', 'not giving up easily', 'success in reaching a goal'], 'Start with the word you know best.')
    ] },
  { id: 'M2', lesson: 1, concept: 'Dr. Samira Moussa: her early life and studies (p 42)',
    explain: 'Dr. Samira Moussa was born in Egypt in 1917. She showed a great love for science from a young age. She was determined to study physics and became one of the first Egyptian women to get a PhD in Atomic Radiation.',
    variants: [
      mc('easy', 'Where was Dr. Samira Moussa born?', 'in Egypt', ['in the United States', 'in England', 'in France'], 'The lesson is called “An Egyptian Hero”.', T),
      mc('easy', 'What did Samira Moussa love from a young age?', 'science', ['music', 'sport', 'cooking'], 'Think of the tools in this room.', on(pic('lab'), T)),
      mc('medium', 'When was Dr. Samira Moussa born?', 'in 1917', ['in 1952', 'in 1928', 'in 1986'], 'It was in the first twenty years of the twentieth century.'),
      fill('medium', 'She was determined to study ___.', 'physics', ['history', 'geography'], 'This science is about energy, light and atoms.', pic('lab')),
      mc('medium', 'What did she get a PhD in?', 'Atomic Radiation', ['Egyptian History', 'Modern Music', 'Sea Animals'], 'It is a part of physics.')
    ] },
  { id: 'M3', lesson: 1, concept: 'Dr. Samira Moussa: her wish and her community (pp 42-43 ex 3)',
    explain: 'Samira was kind and always wanted to help her community. She believed that science should be used for peace and to improve people’s lives. Her wish was for cancer treatment to be as cheap as aspirin. She worked hard in research and taught students at Cairo University.',
    variants: [
      fill('easy', 'Samira was kind and always wanted to ___ her community.', 'help', ['leave', 'forget'], 'Look at what the boy is doing for the old man.', on(pic('help_bags'), T)),
      fill('easy', 'She believed that science should be used for ___.', 'peace', ['war', 'money'], 'It is the opposite of fighting.', T),
      mc('medium', 'What was Samira Moussa’s wish?', 'to make cancer treatment as cheap as aspirin', ['to open a factory for aspirin', 'to stop using medicine', 'to make treatment only for rich people'], 'She wanted every sick person to be able to pay for it.', pic('ward')),
      mc('medium', 'Where did Samira Moussa teach students?', 'at Cairo University', ['at a primary school', 'at a hospital in England', 'at a sports club'], 'Students go there after secondary school.', pic('t_university')),
      mc('medium', '“As cheap as aspirin” means that the treatment ___.', 'does not cost much money', ['costs a lot of money', 'tastes like aspirin', 'is as small as aspirin'], 'Is aspirin expensive in the pharmacy?')
    ] },
  { id: 'M4', lesson: 1, concept: 'Dr. Samira Moussa: a symbol of hope (p 42 ex 2, p 43 ex 3)',
    explain: 'She traveled to the United States to continue her research and to share knowledge with other scientists. Her achievement in science and her moving spirit made her a symbol of hope for many Egyptian girls. Her story teaches us to be brave, caring, and determined in helping our community.',
    variants: [
      mc('easy', 'Which country did Samira Moussa travel to?', 'the United States', ['Italy', 'Japan', 'Sudan'], 'You cross the ocean to get there.', on(pic('plane'), T)),
      fill('easy', 'She was a symbol of ___ for many Egyptian girls.', 'hope', ['fear', 'sadness'], 'How do these girls feel about the future?', on(pic('girls_hope'), T)),
      mc('medium', 'Why did she travel to the United States?', 'to continue her research and share knowledge', ['to stop working and have a rest', 'to learn how to fly planes', 'to sell medicine to people'], 'She was a scientist, and she wanted to work with other scientists.', pic('plane')),
      mc('medium', 'What made her an inspiring woman for many girls?', 'her achievement in science and her spirit', ['her big house and her car', 'her songs and her films', 'her sports medals'], 'Remember what she studied and how she worked.'),
      mc('medium', 'What does her story teach us?', 'to be brave, caring and determined', ['to give up when work is hard', 'to keep our knowledge to ourselves', 'to work alone all the time'], 'The last sentence of the text has three good qualities.'),
      tf('easy', 'The work of Dr. Samira Moussa still inspires scientists around the world.', true, 'Read the last part of the text again.', T)
    ] },
  { id: 'M5', lesson: 1, concept: 'Use the new words: inspire, hero, kind, determined, achievement (pp 42-43)',
    explain: 'Heroes inspire us. They are kind to others and determined to reach their goals. Their success is a great achievement.',
    variants: [
      fill('easy', 'He saved the little boy from the fire. He is a true ___.', 'hero', ['wish', 'student'], 'He did something great for another person.', on(pic('firefighter'), T)),
      fill('easy', 'The boy carries the bags for the old man. He is very ___.', 'kind', ['lazy', 'angry'], 'He is friendly and he cares about people.', pic('help_bags')),
      fill('medium', 'The hill is high, but he doesn’t stop. He is ___.', 'determined', ['cheap', 'late'], 'He doesn’t give up easily.', pic('climb')),
      fill('medium', 'Good scientists ___ young people to study science.', 'inspire', ['forget', 'stop'], 'They make them want to do something good.', pic('girls_hope')),
      fill('medium', 'She got her PhD after years of hard work. It was a great ___.', 'achievement', ['accident', 'problem'], 'She reached her goal.')
    ] },
  { id: 'M6', lesson: 1, boss: true, concept: 'An Egyptian Hero (Boss)',
    explain: 'Dr. Samira Moussa was born in 1917, got a PhD in Atomic Radiation, taught at Cairo University and traveled to the United States. She was kind, brave and determined.',
    variants: [
      boss(multi('What is true about Dr. Samira Moussa? Choose all the correct answers.', ['She studied physics.', 'She taught at Cairo University.', 'She wanted science to be used for peace.', 'She was born in the United States.'], [0, 1, 2], 'One sentence is about the wrong country.')),
      boss(mc('hard', 'Why did Samira Moussa want cancer treatment to be cheap?', 'She cared about people and wanted all of them to get it.', ['She wanted to sell more of it.', 'She thought that aspirin was too expensive.', 'She didn’t like research.'], 'Think of the word that describes her in the second paragraph.')),
      boss(table('Which word describes each person?', ['kind', 'determined'], ['Ali tries again after every mistake.', 'Mona listens to her sad friend.', 'Omar trains every day to reach his goal.', 'Sara shares her food with others.'], [1, 0, 1, 0], 'Is the person helping others or not giving up?', 'Person')),
      boss(order('Put the sentences about Dr. Samira Moussa in order.', ['She was born in Egypt.', 'She loved science as a child.', 'She got a PhD.', 'She became a symbol of hope.'], 'Start with the beginning of her life.', {})),
      boss(build('hard', ['Science', 'should be used', 'for peace', 'and to improve', 'people’s lives.'], ['for war'], 'Start with the subject she loved.'))
    ] }
);

/* ---------- Lesson 2 · Heroes and Role Models (pp 44-45) ---------- */
IDEAS.push(
  { id: 'N1', lesson: 2, concept: 'Words: inspire, respect, role model (p 44 ex 2)',
    explain: 'inspire: to motivate or encourage. respect: to feel admiration for someone. role model: someone you admire and try to be like.',
    variants: [
      term('easy', 'Someone you admire and try to be like.', 'role model', ['patient', 'stranger', 'tourist'], 'It is the title of the unit, and it has two words.', on(pic('look_up'), T)),
      term('easy', 'To motivate or encourage.', 'inspire', ['respect', 'spend', 'forget'], 'It is a verb. Heroes do this to us.', T),
      term('medium', 'To feel admiration for someone.', 'respect', ['inspire', 'visit', 'move'], 'It is a verb. We feel it for our parents and teachers.'),
      fill('medium', 'I want to be like my coach. He is my ___.', 'role model', ['brother', 'neighbor'], 'The boy admires him and tries to be like him.', pic('look_up')),
      match(['inspire', 'respect', 'role model'], ['to motivate or encourage', 'to feel admiration for someone', 'someone you admire and try to be like'], 'Two of them are verbs, and one is a person.')
    ] },
  { id: 'N2', lesson: 2, concept: 'Verb to be in the past: was / were (p 45 Tip)',
    explain: 'I / he / she / it → was. We / you / they → were.',
    variants: [
      fill('easy', 'Dr. Samira Moussa ___ a hero.', 'was', ['were', 'are'], 'She = one person, in the past.', T),
      fill('easy', 'We ___ happy because my brother bought a new car.', 'were', ['was', 'is'], 'Which form goes with “we”?', on(pic('new_car'), T)),
      fill('easy', 'My friend ___ absent yesterday.', 'was', ['were', 'is'], 'One friend, and the time word is “yesterday”.', on(pic('absent'), T)),
      fill('medium', 'They ___ at the park last week.', 'were', ['was', 'are'], '“last week” is the past, and “they” is plural.', pic('park')),
      mc('medium', '___ Adel late for school yesterday?', 'Was', ['Were', 'Is', 'Did'], 'Adel = he.', pic('late')),
      mc('medium', 'Which group goes with “were”?', 'we, you, they', ['I, he, she', 'he, she, it', 'I, it, she'], 'Look at Tip 2 in the book: which words are plural?')
    ] },
  { id: 'N3', lesson: 2, concept: 'Past simple: regular verbs with -ed (p 45 Tip)',
    explain: 'We use the past simple to talk about actions that started and ended in the past. We add “-ed” to regular verbs: visit → visited, move → moved, help → helped.',
    variants: [
      mc('easy', 'When do we use the past simple?', 'for actions that started and ended in the past', ['for actions that are happening now', 'for things we are able to do', 'for plans for tomorrow'], 'Think of the word “yesterday”.', T),
      fill('easy', 'She ___ her grandma two days ago.', 'visited', ['visits', 'is visiting'], '“two days ago” = finished. The verb is regular.', on(pic('grandma'), T)),
      fill('medium', 'We ___ to Luxor three years ago.', 'moved', ['move', 'moveed'], 'The verb already ends in “e”, so what do you add?', pic('moving')),
      mc('medium', 'What do we add to regular verbs in the past simple?', '-ed', ['-ing', '-s', '-er'], 'Look at the end of “visited” and “helped”.', T12),
      fill('medium', 'I ___ my brother with his homework yesterday.', 'helped', ['help', 'helping'], 'It is a regular verb, and the time is past.', pic('brother_hw'))
    ] },
  { id: 'N4', lesson: 2, concept: 'Past simple: irregular verbs (p 45 Tip, ex 6)',
    explain: 'Irregular verbs aren’t formed by adding “-ed” to the infinitive form: spend → spent, buy → bought, get → got, go → went, do → did.',
    variants: [
      fill('easy', 'I ___ two hours studying English yesterday.', 'spent', ['spend', 'spended'], 'It is irregular: only the last letter changes.', on(pic('study_eng'), T)),
      fill('easy', 'My brother ___ a new car last week.', 'bought', ['buyed', 'buys'], 'It is irregular. It sounds like “thought”.', pic('new_car')),
      mc('medium', 'What is the past simple of “go”?', 'went', ['goed', 'gone', 'going'], 'It looks very different from the infinitive.', T12),
      fill('medium', 'Last year, my dad ___ a new job and moved to Dubai.', 'got', ['get', 'getted'], 'It is irregular: one vowel changes.', pic('new_job')),
      match(['spend', 'buy', 'get', 'go'], ['spent', 'bought', 'got', 'went'], 'Read each pair out loud. Start with the easiest one.'),
      tf('easy', 'We make the past of irregular verbs by adding “-ed”.', false, 'Think of “buy” and “go”: what happens to them?', T)
    ] },
  { id: 'N5', lesson: 2, concept: 'Past simple: negative and questions with did (p 45 Tip, ex 6)',
    explain: 'Nada didn’t go to school yesterday. Where did you go last summer? What did you do last Friday? After did and didn’t we use the infinitive.',
    variants: [
      fill('easy', 'What ___ you do last Friday?', 'did', ['do', 'are'], '“last Friday” is the past.', T),
      fill('easy', 'Nada ___ go to school yesterday.', 'didn’t', ['don’t', 'isn’t'], 'She stayed in bed. The time word is “yesterday”.', on(pic('sick'), T)),
      fill('medium', 'Where did you ___ last summer?', 'go', ['went', 'going'], 'After “did” the verb is in the infinitive.', pic('beach')),
      fill('medium', 'He didn’t ___ when he faced problems.', 'stop', ['stopped', 'stops'], 'After “didn’t” the verb has no ending.', pic('climb')),
      build('medium', ['Where', 'did', 'you', 'go', 'last summer?'], ['went'], 'Question word, helping verb, person, verb, time.', pic('beach')),
      mc('medium', 'Which sentence is correct?', 'Nada didn’t go to school yesterday.', ['Nada didn’t went to school yesterday.', 'Nada don’t go to school yesterday.', 'Nada didn’t goes to school yesterday.'], 'Check the verb after “didn’t”.', pic('sick'))
    ] },
  { id: 'N6', lesson: 2, concept: 'Rewrite in the past simple (p 45 ex 7)',
    explain: 'When did your dad travel for work? Where did Aziz go on vacation? I helped my brother with his homework. She didn’t visit her grandpa. He wasn’t late for school.',
    variants: [
      mc('easy', 'I help my brother with his homework. (past)', 'I helped my brother with his homework.', ['I helping my brother with his homework.', 'I was help my brother with his homework.', 'I helps my brother with his homework.'], 'Add the regular ending to the verb.', pic('brother_hw')),
      mc('medium', 'When does your dad travel for work? (past)', 'When did your dad travel for work?', ['When did your dad traveled for work?', 'When was your dad travel for work?', 'When do your dad travel for work?'], '“does” changes, but the main verb doesn’t.', pic('dad_travel')),
      mc('medium', 'Where does Aziz go on vacation? (past)', 'Where did Aziz go on vacation?', ['Where did Aziz went on vacation?', 'Where did Aziz goes on vacation?', 'Where was Aziz go on vacation?'], 'Only one word in the question is in the past.', pic('beach')),
      mc('medium', 'She isn’t visiting her grandpa. (past simple)', 'She didn’t visit her grandpa.', ['She didn’t visited her grandpa.', 'She doesn’t visit her grandpa.', 'She wasn’t visit her grandpa.'], 'Past simple negative = didn’t + infinitive.'),
      mc('medium', 'He isn’t late for school. (past)', 'He wasn’t late for school.', ['He weren’t late for school.', 'He didn’t late for school.', 'He don’t late for school.'], '“is” is verb to be. What is its past with “he”?', pic('early'))
    ] },
  { id: 'N7', lesson: 2, concept: 'Find the mistake (p 45 ex 8)',
    explain: 'I helped my mom in the kitchen yesterday. They didn’t go on a trip last week. Last year, my dad got a new job and moved to Dubai. They were at the park last week. Was Adel late for school yesterday?',
    variants: [
      mc('easy', 'I help my mom in the kitchen yesterday.\nWhich word is wrong?', 'help', ['mom', 'kitchen', 'yesterday'], 'The time is past, so the verb needs an ending.', pic('kitchen')),
      mc('medium', 'They don’t go on a trip last week.\nWhich word is wrong?', 'don’t', ['They', 'trip', 'week'], '“last week” is the past. Look at the helping verb.'),
      fill('medium', 'They ___ go on a trip last week.', 'didn’t', ['don’t', 'aren’t'], 'It is a negative sentence in the past.'),
      mc('medium', 'They are at the park last week.\nWhich word is wrong?', 'are', ['They', 'park', 'last'], 'Verb to be must be in the past.', pic('park')),
      mc('medium', 'Were Adel late for school yesterday?\nWhich word is wrong?', 'Were', ['Adel', 'late', 'yesterday'], 'Adel is one person.', pic('late'))
    ] },
  { id: 'N8', lesson: 2, boss: true, concept: 'The past simple (Boss)',
    explain: 'Regular verbs take -ed, irregular verbs change. After did and didn’t use the infinitive. Verb to be: was / were.',
    variants: [
      boss(table('Regular or irregular?', ['regular', 'irregular'], ['visited', 'bought', 'moved', 'spent'], [0, 1, 0, 1], 'Take away “-ed”. Is there a verb left?', 'Verb')),
      boss(mc('hard', 'We ___ happy because my brother ___ a new car last week.', 'were – bought', ['was – bought', 'were – buyed', 'are – buys'], 'First gap: verb to be with “we”. Second gap: an irregular verb.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['She visited her grandma.', 'They were at the park.', 'He didn’t go to school.', 'Did you went to the club?'], [0, 1, 2], 'Look at the verb after “did” and “didn’t”.')),
      boss(mc('hard', 'A: Where ___ you ___ last summer?  B: I went to Aswan.', 'did – go', ['did – went', 'were – go', 'do – went'], 'The past is in one word only.')),
      boss(build('hard', ['My dad', 'got', 'a new job', 'and moved', 'to Dubai.'], ['and moves'], 'Both verbs are in the past.'))
    ] }
);

/* ---------- Lesson 3 · A Great Egyptian Thinker (pp 46-47) ---------- */
IDEAS.push(
  { id: 'O1', lesson: 3, concept: 'Dr. Gamal Hemdan: his life and studies (p 46)',
    explain: 'Dr. Gamal Hemdan was a famous Egyptian geographer and writer. He was born in 1928 in Qalyubia, Egypt. He studied geography at Cairo University and later got his PhD from a university in England.',
    variants: [
      mc('easy', 'Dr. Gamal Hemdan was interested in ___.', 'geography', ['music', 'arts', 'acting'], 'This subject is about countries, rivers and maps.', on(pic('map_desk'), T)),
      mc('easy', 'Where was Dr. Gamal Hemdan born?', 'in Qalyubia', ['in Aswan', 'in Alexandria', 'in England'], 'It is a governorate just north of Cairo.', T),
      mc('medium', 'When was Dr. Gamal Hemdan born?', 'in 1928', ['in 1917', 'in 1986', 'in 1993'], 'He was eleven years younger than Dr. Samira Moussa.'),
      mc('medium', 'Where did he get his PhD?', 'from a university in England', ['from a university in Japan', 'from a school in Dubai', 'from a hospital in Cairo'], 'He traveled to Europe for it.', pic('plane')),
      fill('medium', 'Dr. Hemdan was a famous Egyptian geographer and ___.', 'writer', ['singer', 'athlete'], 'Look at the desk. What job did he do here?', pic('writer_desk'))
    ] },
  { id: 'O2', lesson: 3, concept: 'Dr. Gamal Hemdan: his books and ideas (p 46)',
    explain: 'He combined geography, history, and politics to explain why Egypt is a very special country. His most famous book is “The Personality of Egypt”, where he wrote about Egypt’s land, its people, and its important role in history. He also wrote books about the Suez Canal.',
    variants: [
      mc('easy', 'What is his most famous book?', '“The Personality of Egypt”', ['“The Magic Classroom”', '“The Little Inventor”', '“The History of Music”'], 'The name of our country is in the title.', T),
      fill('easy', 'Dr. Hemdan also wrote books about the Suez ___.', 'Canal', ['Museum', 'Airport'], 'Ships travel through it.', on(pic('canal'), T)),
      mc('medium', 'What did he write about in his most famous book?', 'Egypt’s land, people and role in history', ['cancer treatment and medicine', 'how to win gold medals', 'games for children'], 'Look at the picture: it shows one part of the answer.', pic('nile_land')),
      mc('medium', 'Which three subjects did Dr. Hemdan combine?', 'geography, history and politics', ['music, arts and acting', 'physics, math and sport', 'medicine, cooking and English'], 'They help us understand a country.'),
      mc('medium', 'Why did he combine these subjects?', 'to explain why Egypt is a very special country', ['to learn how to act in films', 'to help people cross the canal', 'to finish his studies quickly'], 'All his books are about one place.')
    ] },
  { id: 'O3', lesson: 3, concept: 'Dr. Gamal Hemdan: awards and importance (pp 46-47)',
    explain: 'Dr. Hemdan was not only a scientist, but also a deep thinker. He won the State Appreciation Award in 1986. He believed Egypt’s location makes it powerful. His works still help students and scientists understand Egypt better.',
    variants: [
      fill('easy', 'Dr. Gamal Hemdan ___ the State Appreciation Award in 1986.', 'won', ['sent', 'lost'], 'He was given it because he was great.', on(pic('award'), T)),
      mc('easy', 'Dr. Hemdan was not only a scientist but also a ___.', 'thinker', ['geologist', 'actor', 'doctor'], 'He had deep and strong ideas.', T),
      mc('medium', 'He believed that Egypt’s ___ made it strong and powerful.', 'location', ['climate', 'people', 'awards'], 'It means the place of the country on the map.', pic('map_desk')),
      mc('medium', 'Why do many people see Dr. Hemdan as a role model?', 'His books still help us understand Egypt.', ['He lived in England all his life.', 'He won a sports medal.', 'He didn’t like to write.'], 'Read the last paragraph of the text.'),
      tf('medium', 'Dr. Hemdan’s books are not important today.', false, 'Do students and scientists still read them?'),
      mc('medium', 'What was Dr. Gamal Hemdan famous for?', 'his books about Egypt and his strong ideas', ['his songs about the Nile', 'his cheap medicine', 'his trips by ship'], 'Think of the things on this desk.', pic('writer_desk'))
    ] },
  { id: 'O4', lesson: 3, concept: 'Suffixes: -ful, -ist, -ment, -er (p 47)',
    explain: 'A suffix is a letter or a group of letters that you add to the end of a word to make a new word: power → powerful (adjective), tour → tourist (noun), agree → agreement (noun), think → thinker (noun).',
    variants: [
      mc('easy', 'Where do we add a suffix?', 'to the end of a word', ['to the beginning of a word', 'to the middle of a word', 'to the end of a sentence'], 'Look at “-er” in “thinker”.', T),
      fill('easy', 'think + er = ___', 'thinker', ['rethink', 'thinking'], 'Join the two parts.', on(pic('thinker'), T)),
      mc('easy', 'He visits other countries and takes photos. tour + ist = ___', 'tourist', ['tourment', 'tourful', 'tourer'], 'Join the two parts and read the word.', pic('tourist')),
      mc('medium', '“Powerful” is ___.', 'an adjective', ['a noun', 'a verb', 'a prefix'], 'We say “a powerful country”: it describes the country.'),
      mc('medium', 'What kind of words are “tourist”, “agreement” and “thinker”?', 'nouns', ['verbs', 'adjectives', 'prefixes'], 'They are names of people or things.'),
      mc('medium', 'What is the noun of “agree”?', 'agreement', ['agreeful', 'agreeist', 'disagree'], 'It ends like “achievement”.')
    ] },
  { id: 'O5', lesson: 3, concept: 'Prefixes and opposites: un-, dis-, ir-, in- (p 47)',
    explain: 'A prefix is a group of letters we add to the beginning of a word to change its meaning. The root is the base word. Opposites: afraid – unafraid, correct – incorrect, like – dislike, regular – irregular.',
    variants: [
      mc('easy', 'Where do we add a prefix?', 'to the beginning of a word', ['to the end of a word', 'to the middle of a word', 'after a comma'], 'Look at “un-” in “unhappy”.', T),
      mc('easy', 'What is the opposite of “like”?', 'dislike', ['unlikely', 'inlike', 'likely'], 'The prefix has three letters.', T),
      mc('medium', 'What is the opposite of “regular”?', 'irregular', ['unregular', 'disregular', 'inregular'], 'The word starts with “r”, and the prefix ends with “r” too.'),
      match(['afraid', 'correct', 'like', 'regular'], ['unafraid', 'incorrect', 'dislike', 'irregular'], 'Find the root inside each long word.'),
      mc('medium', 'What is the root of the word “unhappy”?', 'happy', ['un', 'unhap', 'happily'], 'Take away the prefix.', pic('sad_boy')),
      mc('medium', 'What is the opposite of “afraid”?', 'unafraid', ['disafraid', 'irafraid', 'inafraid'], 'Use the same prefix as in “unhappy”.')
    ] },
  { id: 'O6', lesson: 3, concept: 'Make new words (p 47 ex 5)',
    explain: 'help + ful = helpful, pay + ment = payment, un + happy = unhappy, in + correct = incorrect, sing + er = singer, ir + responsible = irresponsible, dis + like = dislike, un + usual = unusual.',
    variants: [
      fill('easy', 'She sings very well. She is a great ___.', 'singer', ['singist', 'singment'], 'Use the suffix in “thinker”.', on(pic('singer'), T)),
      fill('easy', 'He is alone and sad. He is ___.', 'unhappy', ['inhappy', 'dishappy'], 'Choose the prefix that makes the opposite of “happy”.', on(pic('sad_boy'), T)),
      fill('medium', 'He gave the shopkeeper the money. The ___ is done.', 'payment', ['payful', 'payist'], 'Use the suffix in “agreement”.', pic('pay')),
      mc('medium', 'He throws litter in the park. He is ___.', 'irresponsible', ['unresponsible', 'disresponsible'], 'The root starts with “r”, like “regular”.', pic('litter')),
      fill('medium', 'The answer 5 + 5 = 12 is ___.', 'incorrect', ['uncorrect', 'ircorrect'], 'The prefix has two letters and starts with “i”.'),
      fill('medium', 'Snow in Cairo is very ___.', 'unusual', ['disusual', 'irusual'], 'Use the same prefix as in “unhappy”.')
    ] },
  { id: 'O7', lesson: 3, boss: true, concept: 'Dr. Gamal Hemdan and word building (Boss)',
    explain: 'Prefixes come at the beginning of a word and suffixes at the end. Dr. Hemdan was a geographer, writer and thinker who explained why Egypt is special.',
    variants: [
      boss(table('Does the word have a prefix or a suffix?', ['prefix', 'suffix'], ['irregular', 'helpful', 'dislike', 'payment'], [0, 1, 0, 1], 'Find the root first. Is the extra part before it or after it?', 'Word')),
      boss(multi('What is true about Dr. Gamal Hemdan? Choose all the correct answers.', ['He studied geography.', 'He wrote about the Suez Canal.', 'He won an award in 1986.', 'He was a famous doctor.'], [0, 1, 2], 'Think of his job.')),
      boss(mc('hard', 'Dr. Hemdan was a deep ___, and he showed that Egypt is a ___ country.', 'thinker – powerful', ['thinkist – powerful', 'thinker – powerment', 'thinkful – powerist'], 'First gap: a person. Second gap: an adjective.')),
      boss(mc('hard', 'Which word has the suffix that makes a person?', 'singer', ['payment', 'helpful', 'unusual'], 'Who does the action?')),
      boss(build('hard', ['His works', 'still help', 'students', 'understand', 'Egypt better.'], ['understood'], 'Start with the things that he wrote.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Greatest Lessons (pp 48-49) ---------- */
IDEAS.push(
  { id: 'P1', lesson: 4, concept: 'Words: nod, grin, curious, determination (p 49 ex 3)',
    explain: 'Nod means to move the head up and down to show agreement. Grin is to smile. To be keen to learn or know more about something means curious. Determination means not giving up, even when things are hard.',
    variants: [
      term('easy', 'To smile.', 'grin', ['nod', 'open', 'promise'], 'Look at Omar’s face.', on(pic('grin'), T)),
      term('easy', 'To move the head up and down to show agreement.', 'nod', ['grin', 'learn', 'return'], 'You do it when you mean “yes”.', T),
      term('medium', 'Not giving up, even when things are hard.', 'determination', ['happiness', 'curiosity', 'magic'], 'You know its adjective from Lesson 1.', pic('climb')),
      term('medium', 'Keen to learn or know more about something.', 'curious', ['proud', 'warm', 'final'], 'This person asks a lot of questions.', pic('stars_girl')),
      match(['nod', 'grin', 'curious', 'determination'], ['to move the head up and down to show agreement', 'to smile', 'keen to learn or know more', 'not giving up, even when things are hard'], 'Two of them are actions of the head and face.')
    ] },
  { id: 'P2', lesson: 4, concept: 'Inside the final room (pp 48-49)',
    explain: 'Inside the final room, the children found a glowing book on a crystal stand. Mr. Adam appeared with a warm smile. He said that the real magic is not in the puzzles, it is in the values they showed.',
    variants: [
      mc('easy', 'What did the children find in the final room?', 'a glowing book', ['a magic world', 'a locked door', 'a treasure box'], 'You can read it, and it gives light.', T),
      mc('easy', 'Who did the children see in the final room?', 'Mr. Adam', ['their parents', 'a doctor', 'a famous singer'], 'He is their teacher, and he smiled at them.', on(pic('mr_adam'), T)),
      mc('medium', 'Where was the glowing book?', 'on a crystal stand', ['under the window', 'inside a school bag', 'on the teacher’s chair'], 'Look at what is under the light.', pic('glow_close')),
      fill('medium', 'Mr. Adam said, “The real magic is in the ___ you showed.”', 'values', ['puzzles', 'pictures'], 'Respect and courage are two of them.', pic('mr_adam')),
      fill('medium', 'Mr. Adam appeared with a warm ___.', 'smile', ['coat', 'drink'], 'He was happy to see the children.')
    ] },
  { id: 'P3', lesson: 4, concept: 'What the children said (pp 48-49)',
    explain: 'Sara: “We solved every problem by working together.” Zain: “We respected each other and stayed curious.” Omar: “I had courage because my friends believed in me.”',
    variants: [
      mc('easy', 'Sara said that they ___ so they solved every problem.', 'worked together', ['left the room', 'stayed inside', 'asked the teacher'], 'It is another way to say “teamwork”.', on(pic('solve'), T)),
      mc('medium', 'Why did Omar have courage?', 'because his friends believed in him', ['because he was the oldest boy', 'because he was alone', 'because he had a magic pen'], 'Think of the people who helped him on the bridge.', pic('grin')),
      fill('medium', 'Zain said, “We ___ each other and stayed curious.”', 'respected', ['forgot', 'pushed'], 'We do this when we listen to people kindly.'),
      mc('medium', 'Who said, “We solved every problem by working together”?', 'Sara', ['Omar', 'Zain', 'Mr. Adam'], 'She is the only girl in the story.', T),
      fill('medium', 'Omar said, “I had ___ because my friends believed in me.”', 'courage', ['fear', 'sleep'], 'Brave people have it.')
    ] },
  { id: 'P4', lesson: 4, concept: 'The values: honesty, curiosity, teamwork, respect, courage, responsibility (p 48)',
    explain: 'The glowing words were: Responsibility, Curiosity, Teamwork, Respect, Determination, Courage. Mr. Adam added honesty: doing the right thing even when no one was watching.',
    variants: [
      mc('easy', 'What is honesty?', 'doing the right thing even when no one is watching', ['doing the right thing only for a prize', 'winning every game', 'asking a lot of questions'], 'Mr. Adam explained it to the children.', T),
      mc('medium', 'This boy found a wallet and gave it back. What did he show?', 'honesty', ['magic', 'fear', 'curiosity'], 'He did the right thing.', pic('wallet')),
      mc('medium', 'The children pushed the puzzle pieces together. What value is this?', 'teamwork', ['honesty', 'fear', 'sadness'], 'They did it as one group.', pic('solve')),
      mc('medium', 'This girl wants to know more about the stars. What value is this?', 'curiosity', ['courage', 'honesty', 'respect'], 'Its adjective is “curious”.', pic('stars_girl')),
      mc('medium', 'Which word did NOT appear in the magical book?', 'laziness', ['courage', 'respect', 'teamwork'], 'The book showed good values only.')
    ] },
  { id: 'P5', lesson: 4, concept: 'The promise and the greatest lessons (pp 48-49)',
    explain: 'The children returned to their classroom, their hearts full of pride and happiness. They promised to use these values in everything they did: at school, at home, and online. The greatest lessons were about kindness, respect, and never giving up.',
    variants: [
      mc('easy', 'What did the children promise to do after leaving the room?', 'use the values they learned in life', ['play more games', 'stop being curious', 'forget the final lesson'], 'Mr. Adam taught them something for every day.', T),
      fill('easy', 'The children returned to their classroom, their hearts full of ___ and happiness.', 'pride', ['anger', 'fear'], 'They felt good about what they did.', on(pic('proud'), T)),
      mc('medium', 'Where did they promise to use these values?', 'at school, at home, and online', ['only in the magic room', 'only at school', 'only with their teacher'], 'In everything they do.', pic('online')),
      mc('medium', 'What were the greatest lessons about?', 'kindness, respect and never giving up', ['magic, puzzles and doors', 'books, pens and bags', 'games, prizes and toys'], 'Read the last paragraph: “not about magic, but about …”.'),
      tf('easy', 'The greatest lessons the children learned were about magic.', false, 'Read the last paragraph of the story.', T)
    ] },
  { id: 'P6', lesson: 4, boss: true, concept: 'The Greatest Lessons (Boss)',
    explain: 'The children found the glowing book, Mr. Adam opened it, the children talked about the values, and then they returned to their classroom.',
    variants: [
      boss(order('Put the events of the story in order.', ['The children found a glowing book.', 'Mr. Adam opened the book.', 'The children talked about what they learned.', 'They returned to their classroom.'], 'First they enter the final room.', {})),
      boss(table('Which value is it?', ['honesty', 'teamwork', 'courage'], ['We solve the problem together.', 'I am scared, but I try.', 'I tell the truth about my mistake.', 'We share the work in our group.'], [1, 2, 0, 1], 'Ask: together, brave or true?', 'Sentence')),
      boss(mc('hard', 'What did Mr. Adam mean by “the real magic is not in the puzzles”?', 'Good values are more important than the games.', ['The puzzles were too easy.', 'The book was not real.', 'The children should buy new puzzles.'], 'Read what he said next: “it is in the …”.')),
      boss(multi('Which actions show the values of the story? Choose all the correct answers.', ['listening to your friends', 'trying again after a mistake', 'being kind online', 'laughing at a scared friend'], [0, 1, 2], 'What did Omar’s friends do when he was scared?')),
      boss(build('hard', ['We', 'solved', 'every problem', 'by', 'working together.'], ['worked together'], 'After “by” the verb ends in “-ing”.'))
    ] }
);

/* ---------- Lesson 5 · A Hero Who Made a Difference (pp 50-51) ---------- */
IDEAS.push(
  { id: 'Q1', lesson: 5, concept: 'Dr. Mohamed Ghoniem: a famous Egyptian doctor (p 50, gaps 1-4)',
    explain: 'Dr. Mohamed Ghoniem is a famous Egyptian doctor and a hero to many people. He is a determined doctor who worked hard to help people with kidney diseases. His achievements are many, as he developed new methods for kidney transplants and helped many patients in his community.',
    variants: [
      fill('easy', 'Dr. Mohamed Ghoniem is a famous Egyptian doctor and a ___ to many people.', 'hero', ['patient', 'tourist'], 'It is the first word of the title of the lesson after “A”.', T),
      mc('easy', 'What is Dr. Mohamed Ghoniem’s job?', 'a doctor', ['a teacher', 'a geographer', 'a soldier'], 'He works in a place like this.', on(pic('surgeon'), T)),
      mc('medium', 'Who did he work hard to help?', 'people with kidney diseases', ['people with broken cars', 'young swimmers', 'lost tourists'], 'They are patients in a hospital.'),
      fill('medium', 'His ___ are many, as he developed new methods for kidney transplants.', 'achievements', ['accidents', 'puzzles'], 'They are the great things he succeeded in.', pic('surgeon')),
      fill('medium', 'He helped many patients in his ___.', 'community', ['holiday', 'notebook'], 'It means the people who live around him.')
    ] },
  { id: 'Q2', lesson: 5, concept: 'Dr. Mohamed Ghoniem: he makes a difference (p 50, gaps 5-7)',
    explain: 'He is kind to his patients, always taking time to listen to them. Dr. Ghoniem inspires young doctors to become better doctors. One person can make a big difference. True heroes make their communities stronger and healthier.',
    variants: [
      mc('easy', 'How does Dr. Ghoniem show that he is kind to his patients?', 'He takes time to listen to them.', ['He gives them homework.', 'He asks them to work.', 'He tells them to wait outside.'], 'What is the doctor doing with his ears?', on(pic('listen_patient'), T)),
      fill('medium', 'Dr. Ghoniem ___ young doctors to become better doctors.', 'inspires', ['stops', 'forgets'], 'He motivates and encourages them.', pic('young_doctors')),
      fill('medium', 'One person can make a big ___ when they care about their work.', 'difference', ['noise', 'mistake'], 'It is in the title of the lesson.'),
      fill('medium', 'True heroes make their communities stronger and ___.', 'healthier', ['poorer', 'weaker'], 'He is a doctor. What does he do for people’s bodies?', pic('street_happy')),
      mc('medium', 'Why is Dr. Ghoniem brave?', 'He worked in difficult situations and did not stop.', ['He traveled by plane every week.', 'He never had any problems.', 'He won many swimming medals.'], 'Read the start of the second paragraph.')
    ] },
  { id: 'Q3', lesson: 5, concept: 'Write a role model biography: past simple and tips (p 50)',
    explain: 'Start by saying who your role model is and why you chose them. Describe what they did using the past simple tense (helped, worked, became, inspired). Mention the qualities that make them famous (brave, kind, determined).',
    variants: [
      mc('easy', 'What should you write first in a role model biography?', 'who your role model is', ['your favorite food', 'the end of the story', 'your phone number'], 'The reader wants to know about which person you write.', T),
      mc('easy', 'Which tense do we use to describe what a role model did?', 'the past simple', ['the present continuous', 'the future', 'the present simple'], 'Think of “helped”, “worked” and “became”.', T),
      fill('medium', 'He ___ many patients in his community.', 'helped', ['helping', 'help'], 'Describe a finished action of your role model.', pic('ward')),
      fill('medium', 'He ___ stop when he faced problems.', 'didn’t', ['wasn’t', 'isn’t'], 'It is a negative sentence in the past, with a main verb after the gap.', pic('climb')),
      mc('medium', 'Which words describe the qualities of a role model?', 'brave, kind, determined', ['helped, worked, became', 'comma, period, question', 'apples, oranges, bananas'], 'We need adjectives, not verbs.'),
      order('Put the parts of a role model biography in order.', ['Say who your role model is and why you chose them.', 'Describe what they did.', 'Mention the qualities that make them famous.'], 'Follow Tips 1, 2 and 3 of the book.')
    ] },
  { id: 'Q4', lesson: 5, concept: 'Comma: when do we use it? (p 51)',
    explain: 'We use a comma when: listing items (I bought apples, oranges, bananas, and grapes.), joining clauses with linking words (I wanted to help, but I didn’t know how.), addressing people (Soha, could you help me?).',
    variants: [
      mc('easy', 'What is this mark called?  ( , )', 'a comma', ['a period', 'a question mark', 'a capital letter'], 'It is a short stop inside the sentence.', T),
      mc('easy', 'Which sentence uses commas correctly?', 'I bought apples, oranges, and grapes.', ['I, bought apples oranges and grapes.', 'I bought, apples oranges and grapes.', 'I bought apples oranges and, grapes.'], 'Put it between the things in the list.', pic('fruit')),
      mc('medium', '“Soha, could you help me?”\nWhy do we use a comma here?', 'to address a person', ['to list items', 'to end the sentence', 'to join two numbers'], 'The speaker calls a girl by her name.', pic('ask_help')),
      mc('medium', '“I wanted to help, but I didn’t know how.”\nWhy do we use a comma here?', 'to join clauses with a linking word', ['to list items', 'to address a person', 'to ask a question'], 'Look at the word after the comma.', pic('unsure')),
      mc('medium', '“I bought apples, oranges, bananas, and grapes.”\nWhy do we use commas here?', 'to list items', ['to address a person', 'to join two questions', 'to show that he is happy'], 'How many things did he buy?', pic('fruit'))
    ] },
  { id: 'Q5', lesson: 5, concept: 'Punctuate the sentences (p 51 Practice)',
    explain: 'I studied English, math, science, and had some rest. Nada, would you help me with my project?',
    variants: [
      mc('easy', 'nada would you help me with my project\nWhere does the comma go?', 'after “Nada”', ['after “would”', 'after “help”', 'after “project”'], 'The speaker calls her first, then asks.', pic('ask_help')),
      mc('medium', 'Choose the correct sentence.', 'Nada, would you help me with my project?', ['nada would you help me with my project?', 'Nada would, you help me with my project.', 'nada, would you help me with my project.'], 'Check the capital letter, the comma, and the mark at the end.', pic('ask_help')),
      mc('medium', 'Choose the correct sentence.', 'I studied English, math, science, and had some rest.', ['i studied English, math, science, and had some rest.', 'I studied english math science, and had some rest.', 'I, studied English math science and had some rest'], 'Check “I”, the names of languages, and the commas in the list.', pic('rest')),
      fill('medium', 'Omar ___ can you open the window?', ',', ['.', '?'], 'The speaker calls Omar by his name.'),
      mc('medium', 'Which mark comes at the end?\nNada, would you help me with my project___', '?', ['.', ','], 'The boy is asking for something.', on(pic('ask_help'), T))
    ] },
  { id: 'Q6', lesson: 5, concept: 'Target vocabulary for a biography (p 50)',
    explain: 'hero, inspire, brave, determined, caring, leader, community, achievement, admire, dedication, overcome, challenges.',
    variants: [
      fill('easy', 'She guides her team well. She is a good ___.', 'leader', ['patient', 'tourist'], 'The others follow her.', on(pic('leader'), T)),
      fill('easy', 'I ___ my coach. I want to be like him.', 'admire', ['forget', 'lose'], 'We feel this about a role model.', on(pic('look_up'), T)),
      fill('medium', 'She listens to her sad friend. She is a ___ girl.', 'caring', ['careless', 'noisy'], 'It is another word for “kind”.', pic('encourage')),
      mc('medium', 'He faced many challenges. “Challenges” are ___.', 'difficult things', ['easy games', 'old friends', 'cheap medicines'], 'A determined person doesn’t stop in front of them.', pic('climb')),
      mc('medium', 'She had a big problem, but she worked hard and solved it. She ___ the problem.', 'overcame', ['bought', 'visited', 'admired'], 'Think of the word in the box that starts with “over”.')
    ] },
  { id: 'Q7', lesson: 5, boss: true, concept: 'A Hero Who Made a Difference (Boss)',
    explain: 'Dr. Mohamed Ghoniem is a determined, brave and kind doctor who helped people with kidney diseases. We use commas in lists, before linking words, and after the name of the person we talk to.',
    variants: [
      boss(table('Why do we use the comma?', ['list items', 'join clauses', 'address people'], ['Ali, are you ready?', 'We saw lions, birds, and fish.', 'I was tired, but I studied.', 'Mom, I am here.'], [2, 0, 1, 2], 'Look for a name, a list, or a linking word.', 'Sentence')),
      boss(multi('What is true about Dr. Mohamed Ghoniem? Choose all the correct answers.', ['He helped people with kidney diseases.', 'He is kind to his patients.', 'His work is important around the world.', 'He stopped when he faced problems.'], [0, 1, 2], 'A determined person doesn’t give up.')),
      boss(mc('hard', 'Dr. Ghoniem ___ hard and ___ new methods for kidney transplants.', 'worked – developed', ['worked – develops', 'working – developed', 'work – developing'], 'Both actions are in the past simple.')),
      boss(mc('hard', 'Which sentence has all the correct marks?', 'Mona, did you buy apples, oranges, and grapes?', ['Mona did you buy apples oranges and grapes?', 'Mona, did you buy apples oranges, and grapes.', 'mona, did you buy, apples, oranges and grapes?'], 'You need a comma after the name and commas in the list.')),
      boss(build('hard', ['I wanted', 'to help,', 'but', 'I didn’t know', 'how.'], ['I didn’t knew'], 'The linking word comes after the comma.'))
    ] }
);

/* ---------- Lesson 6 · Team-Project Roundtable + Assessment Corner (pp 52-53) ---------- */
IDEAS.push(
  { id: 'R1', lesson: 6, concept: 'My role model poster (p 52)',
    explain: 'Choose a famous person or someone in your family or community. Write their name at the top and add a picture. Write 3-5 interesting facts about their life and achievements and 3-4 good qualities. Add one sentence explaining how they inspire you.',
    variants: [
      mc('easy', 'Where do you write the name of your role model on the poster?', 'at the top', ['on the back', 'inside the picture', 'under the table'], 'It is the first thing people should read.', on(pic('poster_make'), T)),
      mc('easy', 'How many interesting facts do you write about their life?', '3 to 5', ['only 1', '10 to 12', '20'], 'Not one, and not a long list.', T),
      mc('medium', 'What do you add beside the name of the person?', 'a picture', ['a price', 'a map of the school', 'a shopping list'], 'It can be drawn or printed.'),
      mc('medium', 'What does the last sentence on the poster explain?', 'how the person inspires you', ['how you travel to school', 'how much the poster costs', 'how many pages you read'], 'The poster is about a role model.'),
      mc('medium', 'Who do you present your poster to first?', 'your group', ['the whole class', 'the whole school', 'your neighbors'], 'You start with the small number of people.', pic('roundtable'))
    ] },
  { id: 'R2', lesson: 6, concept: 'Reading: Malak the swimmer (p 53 section A)',
    explain: 'Malak is a young swimmer from Egypt. She started swimming when she was five. At 17, she went to the Olympics. People admire her because she works hard and never gives up. She inspires young girls to follow their dreams.',
    variants: [
      mc('easy', 'When did Malak start swimming?', 'when she was five', ['when she was ten', 'when she was seventeen', 'when she was twenty'], 'She was a small child.', on(pic('swim_small'), T)),
      mc('medium', 'Why do people admire Malak?', 'because she works hard and never gives up', ['because she has a famous family', 'because she lives near the sea', 'because she is very tall'], 'Think of the qualities of a role model.', pic('swim_win')),
      mc('medium', 'Who does Malak inspire?', 'young girls', ['old doctors', 'English teachers', 'taxi drivers'], 'She tells them to follow their dreams.'),
      mc('medium', 'What does Malak hope to open in Egypt?', 'a swimming school', ['a restaurant', 'a hospital', 'a bookshop'], 'She wants to help children learn her sport.'),
      mc('medium', 'Where did Malak go when she was 17?', 'to the Olympics', ['to university in England', 'to a magic classroom', 'to the Suez Canal'], 'The best players in the world meet there.'),
      mc('medium', 'What does Malak say is the first step to success?', 'believing in yourself', ['winning a medal', 'having a lot of money', 'sleeping all day'], 'It starts inside you, before any prize.', pic('family_cheer'))
    ] },
  { id: 'R3', lesson: 6, concept: 'Assessment: vocabulary (p 53 section B)',
    explain: 'Patients feel better after taking the treatment regularly. My teacher is my role model because she works hard and always encourages her students. We all admire Malak. Winning the gold medal was a big achievement for our team.',
    variants: [
      mc('easy', 'My teacher is my ___ because she works hard and always encourages her students.', 'role model', ['achievement', 'thinker', 'medal'], 'You want to be like her.', on(pic('aud_teacher'), T)),
      mc('easy', 'We all ___ Malak for working hard and never giving up on her goals.', 'admire', ['determine', 'agree', 'appear'], 'We think that she is great.', on(pic('swim_win'), T)),
      mc('medium', 'Patients feel better after taking the ___ regularly.', 'treatment', ['knowledge', 'accidents', 'researches'], 'The doctor gives it to them.', pic('ward')),
      mc('medium', 'Winning the gold medal was a big ___ for our team.', 'achievement', ['example', 'heart', 'community'], 'The team reached its goal.', pic('team_win')),
      mc('medium', 'Malak works hard and never ___.', 'gives up', ['wakes up', 'gets up', 'grows up'], 'It means “stops trying”.')
    ] },
  { id: 'R4', lesson: 6, concept: 'Assessment: past simple (p 53 section C)',
    explain: 'The soldiers fought bravely to protect their country in 1973. She was a great leader in the project last year. They had a big dream. We learned about role models in class last week.',
    variants: [
      fill('easy', 'She ___ a great leader in the project last year.', 'was', ['were', 'is'], 'One girl, and the time is “last year”.', on(pic('leader'), T)),
      fill('easy', 'We ___ about role models in class last week.', 'learned', ['learn', 'learning'], 'It is a regular verb in the past.', on(pic('aud_teacher'), T)),
      fill('medium', 'The soldiers ___ bravely to protect their country in 1973.', 'fought', ['fighted', 'fight'], 'It is irregular. It sounds like “bought”.', pic('canal_flag')),
      fill('medium', 'They ___ a big dream.', 'had', ['haved', 'has'], 'It is the past of “have”.', pic('girls_hope')),
      mc('medium', 'What is the past simple of “fight”?', 'fought', ['fighted', 'fighting', 'fights'], 'It is an irregular verb like “buy”.', T12)
    ] },
  { id: 'R5', lesson: 6, concept: 'Looking back at the unit: our role models (pp 42-53)',
    explain: 'Dr. Samira Moussa: science and cancer treatment. Dr. Gamal Hemdan: geography and books about Egypt. Dr. Mohamed Ghoniem: medicine and kidney diseases.',
    variants: [
      match(['Dr. Samira Moussa', 'Dr. Gamal Hemdan', 'Dr. Mohamed Ghoniem'], ['She got a PhD in Atomic Radiation.', 'He wrote “The Personality of Egypt”.', 'He helped people with kidney diseases.'], 'Start with “She”.'),
      mc('easy', 'Who wrote about Egypt’s land and people?', 'Dr. Gamal Hemdan', ['Dr. Samira Moussa', 'Dr. Mohamed Ghoniem', 'Malak'], 'He was a geographer.', on(pic('nile_land'), T)),
      mc('medium', 'What did Dr. Samira Moussa and Dr. Mohamed Ghoniem both want?', 'to help sick people', ['to win gold medals', 'to write about canals', 'to open a swimming school'], 'Think of cancer treatment and kidney diseases.', pic('ward')),
      mc('medium', 'What is the same about all the role models in this unit?', 'They worked hard and helped others.', ['They were all swimmers.', 'They all lived in England.', 'They all gave up.'], 'Remember the meaning of the word “hero”.')
    ] },
  { id: 'R6', lesson: 6, boss: true, concept: 'Unit check: Role Models (Boss)',
    explain: 'Use the words of the unit, the past simple, prefixes and suffixes, and commas.',
    variants: [
      boss(mc('hard', 'Dr. Hemdan ___ many books, and his ideas still ___ students today.', 'wrote – inspire', ['writed – inspire', 'wrote – inspired', 'writes – inspiring'], 'First gap: the past. Second gap: “still … today”.')),
      boss(table('Which role model is it?', ['Dr. Moussa', 'Dr. Hemdan', 'Dr. Ghoniem'], ['kidney transplants', 'geography', 'Atomic Radiation', 'the Suez Canal'], [2, 1, 0, 1], 'Think of each person’s work.', 'Work')),
      boss(multi('Which are qualities of a role model? Choose all the correct answers.', ['kind', 'determined', 'brave', 'irresponsible'], [0, 1, 2], 'One of these words has a prefix that makes it negative.')),
      boss(mc('hard', 'Which sentence is correct?', 'My role model didn’t give up, and he helped others.', ['My role model didn’t gave up, and he helped others.', 'My role model don’t give up, and he helped others.', 'My role model didn’t give up, and he helping others.'], 'Check both verbs.')),
      boss(build('hard', ['I admire', 'my teacher', 'because', 'she helped', 'her students.'], ['she helping'], 'Start with how you feel about the person.'))
    ] }
);

window.IDEAS = IDEAS;
})();
