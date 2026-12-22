/* English · Prep 1 · Term 1 · Unit 6 "Global Citizens" · ministry book "English Preparatory Schools, Year One, Term 1" (Student's Book), 2026/2027 (book pages 87-100, audioscript p 107, glossary pp 108-111)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Being a Global Citizen (pp 88-89) · 2 Global Citizen Talk + must / mustn't + review of tenses (pp 90-91) · 3 Ocean Circle + connectors (pp 92-93)
            4 Story Time: The Dream Team, Chapter Three "A Team of Tomorrow" (pp 94-95) · 5 Let's Make a Difference + social media post + punctuation (pp 96-97) · 6 Team-Project Roundtable (p 98) + Assessment Corner (p 99).
   Idea ids: lesson letter (A-F) + unit number + idea number: A61 … F66.  Boss ideas: A67, B69, C69, D67, E67, F66.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · timed = easy recall · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep1u6 on branch images), english/assets/p1g_*.webp, and a few of Units 1-5.
   Review notes:
   - Listening of lesson 2 (p 90 ex 2-4, p 91 ex 5) IS asked: the owner's PDF has the audioscript (p 107). The short parts needed are told in our own words. The exercise page writes "Ziad", the script "Zaid": we use Ziad.
   - Open tasks are not asked: p 88 ex 1, p 89 ex 5, p 90 ex 1, p 91 ex 6-7, p 92 ex 1, p 94 ex 1, p 95 ex 6.2, p 97 "Your task", p 98 presentation, p 99 section C; p 100 (My Self-Reflection) is a checklist.
   - The book prints no key. must / mustn't and tenses follow Tips 1-2 (p 91), connectors the Word Tip (p 93), reading answers the texts.
   - p 91 ex 9.5: "are going to travel" is asked ("are travelling" is also right for a plan, so it is never offered). ex 9.7: "collected" is asked ("had collected" is also right, never offered).
   - p 96 gap 1: "world" is asked (planet / community / environment also fit, never offered).
   - p 93 ex 5 has four words for three gaps; "But" is the extra one.
   - Review 2 (pp 101-103) is NOT asked here: it belongs to the term review, after all six units are live. */
(function () {
window.CHAPTER = { id: 'ep1u6', title: 'Global Citizens' };
const LAB = {
  t_bottle: 'A steel bottle and a cloth bag', t_gloves: 'Two yellow things for the hands', t_bin: 'A green plastic container with a lid', t_sapling: 'A small green thing in a pot', t_trophy: 'A golden cup', t_clothes: 'A cardboard box with folded things',
  plant_school: 'Two children in a school yard with a small tree', clean_yard: 'Three students working in a school yard', tap_waste: 'A boy in a bathroom with the tap on', light_off: 'A boy at a classroom door', food_waste: 'A boy with a plate in a kitchen', kind: 'A girl and a boy in a playground', unfair: 'Three children and some balls', cultures: 'Four children in different clothes', animals: 'A boy and a cat in the street',
  talk_project: 'A girl and a boy talking', park_clean: 'A girl and a boy in a park', park_flowers: 'Two children beside a flower bed', hani_tree: 'A boy and a man in a street', hani_clothes: 'A boy at home with a box', street_ball: 'Boys with a ball and a car in the street', aswan: 'A family in a sailing boat',
  sea_dirty: 'A beach with things on the sand', sea_clean: 'Fish and plants under the water', turtle: 'A turtle under the water', beach_team: 'Children with bags on a beach', shop_bag: 'A boy at a vegetable stall', grandpa_sea: 'Three people looking at the sea', teach_ocean: 'A boy in front of his classmates', rain_ball: 'Boys with a ball in the rain', fever_boy: 'A boy in bed', sandwich: 'A boy in a kitchen', cold_window: 'Two boys beside a window',
  fair_day: 'Tents and visitors', fair_explain: 'Children, a machine and two men', fair_judges: 'Three men at a table', fair_other: 'Boys with a cup and two children clapping', fair_teacher: 'A man and children', fair_hands: 'Children standing in a row', team_help: 'Children and an old man in a street',
  hospital: 'A boy and a man in a corridor', red_light: 'A car and an old man in a street', post_write: 'A boy at a laptop', picture_wow: 'Two children in front of a painting', poster_ocean: 'Two children holding a big paper', share_food: 'Two boys on a bench', recycle: 'A boy with three bins', noisy_lib: 'A boy with a phone in a library',
  litter: 'A boy in a park', litter_bin: 'A boy in a classroom', students_library: 'Students at a library table', group_talk: 'Children talking around a table', poster_make: 'Two children at a table with paper', encourage: 'Two girls talking', street_friends: 'Two boys in the street', group_project: 'Students around a model', science_read: 'A girl at a desk', bus_wait: 'Children beside a bus', cinema: 'Three children in red seats', paint_girl: 'A girl with a brush', sleep: 'A boy in bed at night', omar_tired: 'A boy with many books in the evening', study_hard: 'A girl at a desk in the evening', girl_puppy: 'A girl with a puppy', m_proud: 'Three happy children beside a machine', help_bags: 'A boy and an old man', sick: 'A girl in bed', friends: 'Five children standing together', roundtable: 'Children around a table', t_globe: 'A blue and green ball on a stand', plane: 'A plane above the sea', solve: 'Children with a puzzle'
};
const OLD = { litter: 'p1r_', litter_bin: 'p1s_', students_library: 'p1l_', group_talk: 'p1l_', poster_make: 'p1r_', encourage: 'p1r_', street_friends: 'p1d_', group_project: 'p1l_', science_read: 'p1j_', bus_wait: 'p1s_', cinema: 'p1s_', paint_girl: 'p1j_', sleep: 'p1l_', omar_tired: 'p1j_', study_hard: 'p1s_', girl_puppy: 'p1j_', m_proud: 'p1j_', help_bags: 'p1r_', sick: 'p1r_', friends: 'p1s_', roundtable: 'p1d_', t_globe: 'p1r_', plane: 'p1r_', solve: 'p1r_' };
const pic = f => ({ fig: 'photo', pic: { src: [(OLD[f] || 'p1g_') + f], label: LAB[f] || 'A picture for the question' } });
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

/* ---------- Lesson 1 · Being a Global Citizen (pp 88-89) ---------- */
IDEAS.push(
  { id: 'A61', lesson: 1, concept: 'The School Handbook: main facts (p 88)',
    explain: 'The text is from a School Handbook. Every student is part of a community and a citizen of the world. We follow rules to keep everyone safe and happy.',
    variants: [
      mc('easy', 'Where is the text “Being a Global Citizen” from?', 'a school handbook', ['a cooking book', 'a sports magazine', 'a train ticket'], 'It tells students the rules of the place where they learn.', T),
      fill('easy', 'Every student is part of a ___ and is a citizen of the world.', 'community', ['competition', 'machine'], 'It is a group of people living in the same place.', on(pic('friends'), T)),
      mc('medium', 'Why must we follow each rule and law?', 'to keep everyone safe and happy', ['to win a prize', 'to finish school early', 'to travel for free'], 'Rules help all of us, not only one person.', pic('street_friends')),
      mc('medium', 'What is the text about?', 'how to be good to people and to the planet', ['how to pass an exam', 'how to travel around the world', 'how to build a school'], 'Think of two parts: kindness and nature.'),
      mc('medium', '“You are not just a student.” What else are you?', 'a young leader', ['a famous singer', 'a new teacher', 'a tourist'], 'This person can change the world by making good choices.')
    ] },
  { id: 'A62', lesson: 1, concept: 'What we must do and mustn’t do at school (p 88, p 89 ex 3.1)',
    explain: 'We must keep our school clean and save water and electricity. We mustn’t waste food, throw rubbish on the ground or be unkind or unfair to others.',
    variants: [
      mc('easy', 'What must we save?', 'water and electricity', ['rubbish and noise', 'old tickets', 'problems'], 'One comes from the tap, and one makes the lamps work.', on(pic('light_off'), T)),
      mc('easy', 'What mustn’t we throw on the ground?', 'rubbish', ['seeds', 'water for plants', 'a ball in a game'], 'It makes the place dirty.', on(pic('litter'), T)),
      mc('medium', 'Look at the picture. Which rule does the boy break?', 'We mustn’t waste food.', ['We must plant trees.', 'We mustn’t be late.', 'We must listen to others.'], 'Is the plate empty or full?', pic('food_waste')),
      mc('medium', 'Look at the picture. Which rule do the students follow?', 'We must keep our school clean.', ['We must save electricity.', 'We mustn’t waste food.', 'We must respect different languages.'], 'Look at what they are holding.', pic('clean_yard')),
      mc('medium', 'Which of these is something you must do as a global citizen?', 'follow the rules', ['be unkind', 'waste water', 'laugh at other people'], 'Three of them hurt people or the planet.')
    ] },
  { id: 'A63', lesson: 1, concept: 'Meaning from the text: encourage, the antonym of waste (p 89 ex 3)',
    explain: 'The antonym of waste is save. To encourage students means to give them support to do something.',
    variants: [
      mc('easy', 'Which word from the text is the antonym of “waste”?', 'save', ['throw', 'follow', 'share'], 'We do it with water when we close the tap.', on(pic('tap_waste'), T)),
      mc('easy', 'We must encourage students to volunteer.\nWhat does “encourage” mean here?', 'give them support to do something', ['make them feel bad', 'ask them politely to leave', 'do the work for them'], 'It has “courage” inside it.', pic('encourage')),
      mc('medium', 'Which sentence shows that Hala encourages her friend?', 'Hala says, “You can do it! Try again.”', ['Hala says, “This is too hard for you.”', 'Hala laughs at her friend.', 'Hala goes home without her.'], 'After which words does the friend feel stronger?', pic('encourage')),
      mc('medium', 'What is the opposite of “kind”?', 'unkind', ['kindness', 'kindly', 'kinder'], 'Add the small part that means “not”.', T)
    ] },
  { id: 'A64', lesson: 1, concept: 'Words: global citizen, encourage, protect, unfair (p 89 ex 4)',
    explain: 'global citizen: a person who is fair to people from different countries and cultures. encourage: to help people do good things. protect: to look after or save. unfair: not treating people in an equal way.',
    variants: [
      term('easy', 'Not treating people in an equal way.', 'unfair', ['kind', 'global', 'safe'], 'One boy has all the balls!', on(pic('unfair'), T)),
      term('easy', 'To look after something and keep it safe.', 'protect', ['waste', 'throw', 'forget'], 'We do it for animals and nature.', on(pic('animals'), T)),
      term('medium', 'A person who respects people from different countries.', 'global citizen', ['tourist', 'visitor', 'winner'], 'Two words. The first one comes from “globe”.', pic('cultures')),
      match(['global citizen', 'encourage', 'protect', 'unfair'], ['a person who respects all cultures', 'to help people do good things', 'to look after or save', 'not treating people equally'], 'Two of them are verbs: their meanings start with “to”.'),
      fill('medium', 'It is ___ to give all the balls to one child.', 'unfair', ['equal', 'helpful'], 'The other children have nothing.', pic('unfair'))
    ] },
  { id: 'A65', lesson: 1, concept: 'Respect for people and cultures (p 88)',
    explain: 'A good global citizen shows respect to everyone, listens to others and works together in peace. It is important to respect different cultures, languages and traditions.',
    variants: [
      fill('easy', 'It is important to ___ different cultures.', 'respect', ['waste', 'throw'], 'We show care and honor for them.', on(pic('cultures'), T)),
      mc('easy', 'How do global citizens work together?', 'in peace', ['in danger', 'in anger', 'in the dark'], 'There are no fights.', on(pic('group_project'), T)),
      mc('medium', '“We treat all people with care, no matter where they come from.” What does it mean?', 'We care about people from every country.', ['We care only about our neighbors.', 'We ask people to go back home.', 'We don’t need other people.'], '“No matter” means “it isn’t important”.', pic('cultures')),
      mc('medium', 'A new student speaks a different language. What does a global citizen do?', 'says hello and helps him', ['laughs at his words', 'leaves him alone', 'tells him to be quiet'], 'How would you like others to treat you?'),
      mc('medium', 'Which one shows respect when a friend is talking?', 'listening to him', ['shouting', 'looking at your phone', 'walking away'], 'Use your ears!', pic('group_talk'))
    ] },
  { id: 'A66', lesson: 1, concept: 'Small actions make a big difference (p 88)',
    explain: 'Even small actions can make a big difference. We can plant trees, share with others and keep our community safe and clean. Improve means make better.',
    variants: [
      fill('easy', 'Even small ___ can make a big difference.', 'actions', ['shoes', 'problems'], 'They are the things that we do.', T),
      mc('easy', 'What are the children doing to help?', 'planting a tree', ['watching a match', 'buying books', 'painting a wall'], 'It is small now, but it will grow.', on(pic('plant_school'), T)),
      mc('medium', 'We think about how we can improve our world.\nWhat does “improve” mean?', 'make better', ['make smaller', 'look at', 'go around'], 'After we improve something, are we happier with it?'),
      mc('medium', 'Look at the picture. Which small action is it?', 'sharing with others', ['saving electricity', 'planting trees', 'cleaning the street'], 'How many boys are eating from one sandwich?', pic('share_food')),
      build('medium', ['Small actions', 'can make', 'a big', 'difference.'], ['can makes'], 'After “can” the verb has no ending.')
    ] },
  { id: 'A67', lesson: 1, boss: true, concept: 'Being a Global Citizen (Boss)',
    explain: 'Global citizens follow rules, protect the planet, respect everyone and know that small actions count.',
    variants: [
      boss(table('Is it good for the world?', ['good', 'bad'], ['save electricity', 'be unfair', 'encourage a friend', 'waste food'], [0, 1, 0, 1], 'Which actions would make you happy if someone did them to you or your home?', 'Action')),
      boss(multi('What does a global citizen do? Choose all the correct answers.', ['respects other traditions', 'protects animals and nature', 'solves problems with others', 'throws rubbish on the ground'], [0, 1, 2], 'One of them breaks a rule of the handbook.')),
      boss(mc('hard', 'We must ___ students to volunteer and ___ nature.', 'encourage – protect', ['waste – save', 'protect – throw', 'improve – waste'], 'First: give support. Second: keep safe.')),
      boss(mc('hard', 'Why does the handbook call every student “a young leader”?', 'because students can change the world by good choices', ['because students give orders to teachers', 'because students are older than others', 'because students win every game'], 'The reason is in the last line of the text, after “by”.')),
      boss(build('hard', ['We must', 'treat', 'all people', 'with care.'], ['treating'], 'Rule word first, then the infinitive.'))
    ] }
);

/* ---------- Lesson 2 · Global Citizen Talk + must / mustn't (pp 90-91) ---------- */
IDEAS.push(
  { id: 'B61', lesson: 2, concept: 'Words: volunteer, responsibility, environment (p 90 ex 2)',
    explain: 'volunteer: to give your time to help others without being paid. responsibility: to do your duty and take care of something. environment: the world around us, like land, air and water.',
    variants: [
      term('easy', 'The world around us, like land, air and water.', 'environment', ['community', 'project', 'culture'], 'Trees, rivers and animals are part of it.', on(pic('park_flowers'), T)),
      term('easy', 'To give your time to help others without being paid.', 'volunteer', ['waste', 'win', 'travel'], 'No money! They do it because they want to help.', on(pic('park_clean'), T)),
      term('medium', 'To do your duty and take care of something.', 'responsibility', ['environment', 'tradition', 'prize'], 'It is a long noun that ends in “-ity”.'),
      match(['volunteer', 'responsibility', 'environment'], ['to help others without being paid', 'your duty to take care of something', 'land, air and water around us'], 'Start with the nature words.'),
      mc('medium', 'I feed the cat every day. It is my ___.', 'responsibility', ['environment', 'volunteer'], 'It is a duty. No one else does it.', pic('animals'))
    ] },
  { id: 'B62', lesson: 2, concept: 'Mariam and Ziad: the project (p 90 ex 3-4, audioscript p 107)',
    explain: 'Mariam and Ziad are planning to clean the park and plant flowers. They will also make posters about keeping places clean.',
    variants: [
      mc('easy', 'What are Mariam and Ziad planning to do for their project?', 'clean the park and plant flowers', ['visit a museum', 'collect old clothes', 'paint a classroom'], 'They need a green place and some seeds.', on(pic('talk_project'), T)),
      mc('medium', 'What will their posters be about?', 'keeping places clean', ['a new film', 'a school party', 'a football match'], 'The topic of the posters helps the project.', pic('poster_make')),
      mc('easy', 'Who is the project for?', 'their community', ['a famous actor', 'a sports shop', 'only themselves'], 'Many people visit the park.', on(pic('talk_project'), T)),
      mc('medium', 'What is the main idea of their conversation?', 'a school project to help the community', ['a problem between two friends', 'a trip to another country', 'a difficult exam'], 'Think of the whole talk, not one detail.')
    ] },
  { id: 'B63', lesson: 2, concept: 'Mariam and Ziad: why and when (p 90 ex 3-4, audioscript p 107)',
    explain: 'The project is important because it teaches them about global citizenship. They will do it on Saturday morning. Mariam asks Ziad not to forget his gloves.',
    variants: [
      mc('easy', 'What did Mariam ask Ziad not to forget?', 'his gloves', ['his phone', 'his lunch', 'his homework'], 'He needs them for his hands when he picks up rubbish.', T),
      mc('easy', 'When are they doing the project?', 'on Saturday morning', ['on Monday evening', 'at midnight', 'next year'], 'It is on the weekend, and early in the day.', on(pic('park_clean'), T)),
      mc('medium', 'Why does Mariam say the project is important?', 'It teaches them about global citizenship.', ['It helps them win a prize.', 'It’s a new school rule.', 'It’s part of a science experiment.'], 'It is the topic they are learning about in this unit.', pic('talk_project')),
      mc('medium', 'How can they show respect in the project, according to Mariam?', 'by working together kindly', ['by finishing first', 'by working alone', 'by speaking loudly'], 'It is about the way they treat each other.')
    ] },
  { id: 'B64', lesson: 2, concept: 'Hani, a great global citizen (p 91 ex 5, audioscript p 107)',
    explain: 'Hani joined a community project to plant trees in his town. He collects clothes to give to people in need. He respects people from all cultures.',
    variants: [
      mc('easy', 'What does Hani collect to help others?', 'clothes', ['stamps', 'toys', 'books'], 'Look inside the box.', on(pic('hani_clothes'), T)),
      mc('easy', 'What community project did Hani join?', 'planting trees in his town', ['cleaning a beach', 'building a hospital', 'painting a bridge'], 'Look at what the two people hold.', on(pic('hani_tree'), T)),
      mc('medium', 'Who does Hani give the clothes to?', 'people in need', ['his brothers', 'a clothes shop', 'the winners'], 'They don’t have enough.', pic('hani_clothes')),
      mc('medium', 'Why do we say that Hani is a good citizen?', 'He cares for others and the environment.', ['He wins every game.', 'He has many new clothes.', 'He never leaves his house.'], 'Think of the two things he does: one for people and one for nature.', pic('hani_tree'))
    ] },
  { id: 'B65', lesson: 2, concept: 'When do we use must and mustn’t? (p 91 Tip 1)',
    explain: 'We use must to talk about things that are necessary to do. We use mustn’t to talk about things that you are not allowed to do. After must / mustn’t we use the infinitive.',
    variants: [
      mc('easy', 'We use “must” for things that are ___.', 'necessary to do', ['not allowed', 'finished yesterday', 'not important'], 'Think of “We ___ follow the rules.”', T),
      mc('easy', 'We use “mustn’t” for things that you are ___.', 'not allowed to do', ['happy to do', 'ready to do', 'free to choose'], 'It has “not” inside it.', T),
      mc('medium', 'What comes after “must”?', 'the infinitive', ['the verb with “-ing”', 'the verb with “-s”', 'the verb with “to”'], 'Look: “We must save water.” Does “save” have an ending?'),
      mc('medium', 'Which sentence is correct?', 'He must listen to others.', ['He musts listen to others.', 'He must listens to others.', 'He must to listen to others.'], 'Nothing changes after “he”, and nothing comes between the two verbs.', pic('group_talk')),
      mc('medium', '“You are not allowed to use your phone here.” It means:', 'You mustn’t use your phone here.', ['You must use your phone here.', 'You can use your phone here.', 'You use your phone here.'], 'Look at the boy and the two students.', pic('noisy_lib'))
    ] },
  { id: 'B66', lesson: 2, concept: 'Fill in with must / mustn’t (p 91 ex 8)',
    explain: 'We must be kind to each other. We must respect different cultures. We mustn’t waste water or electricity. We must plant trees. We mustn’t throw rubbish on the ground.',
    variants: [
      fill('easy', 'We ___ be kind to each other every day.', 'must', ['mustn’t', 'must to'], 'Is it a good thing to do?', on(pic('kind'), T12)),
      fill('easy', 'We ___ waste water or electricity.', 'mustn’t', ['must', 'must not to'], 'Look at the sink!', on(pic('tap_waste'), T12)),
      fill('easy', 'We ___ throw rubbish on the ground.', 'mustn’t', ['must', 'mustn’t to'], 'Is the park clean after that?', on(pic('litter'), T12)),
      fill('medium', 'We ___ respect different cultures.', 'must', ['mustn’t', 'musts'], 'It is necessary for a global citizen.', pic('cultures')),
      fill('medium', 'We ___ plant trees to help the environment.', 'must', ['mustn’t', 'must to'], 'The end of the sentence gives a good reason.', pic('plant_school')),
      fill('medium', 'You ___ play football in the street. It is dangerous.', 'mustn’t', ['must', 'mustn’t to'], 'Read the second sentence.', pic('street_ball'))
    ] },
  { id: 'B67', lesson: 2, concept: 'Review of tenses: which tense? (p 91 Tip 2)',
    explain: 'Present simple: My uncle lives in the U.S.A. Present continuous: She is drawing a picture now. Past simple: They traveled to Aswan last winter.',
    variants: [
      fill('easy', 'My uncle ___ in the U.S.A.', 'lives', ['live', 'living'], 'One person, and it is a fact.', on(pic('plane'), T)),
      fill('easy', 'She ___ a picture now.', 'is drawing', ['drew', 'draw'], 'Look at the time word at the end.', on(pic('paint_girl'), T)),
      fill('easy', 'They ___ to Aswan last winter.', 'traveled', ['travel', 'are traveling'], '“Last winter” is finished.', on(pic('aswan'), T)),
      mc('medium', 'Which word tells us to use the present continuous?', 'now', ['yesterday', 'always', 'last week'], 'The action is happening while we speak.'),
      mc('medium', 'Which word tells us to use the past simple?', 'yesterday', ['at the moment', 'every day', 'tomorrow'], 'The day before today.')
    ] },
  { id: 'B68', lesson: 2, concept: 'Correct form of the verb (p 91 ex 9)',
    explain: 'He always goes to school by bus. Yesterday, she was at the cinema. Marwa is reading at the moment. They must play. They are going to travel. He didn’t go yesterday. We collected information before we started.',
    variants: [
      fill('easy', 'He always ___ to school by bus.', 'goes', ['go', 'is going'], '“Always” = a habit. One person: he.', on(pic('bus_wait'), T)),
      fill('easy', 'Yesterday, she ___ at the cinema with her sister.', 'was', ['is', 'were'], 'The past of “be” for one person.', on(pic('cinema'), T)),
      fill('medium', 'Marwa ___ an interesting book at the moment.', 'is reading', ['reads', 'read'], '“At the moment” = now.', pic('science_read')),
      fill('medium', 'They must ___ football in the club.', 'play', ['playing', 'plays'], 'Look at the word before the gap: what comes after it?'),
      fill('medium', 'They ___ in a tour around the world. It’s their plan.', 'are going to travel', ['traveled', 'travels'], 'A plan for the future needs three parts.', pic('plane')),
      fill('medium', 'He ___ to school yesterday.', 'didn’t go', ['doesn’t go', 'didn’t went'], 'Negative in the past: helping verb + infinitive.', pic('fever_boy')),
      fill('medium', 'We ___ information before we started the project.', 'collected', ['collect', 'are collecting'], '“Started” is in the past, so this action is, too.', pic('group_project'))
    ] },
  { id: 'B69', lesson: 2, boss: true, concept: 'Global Citizen Talk + must / mustn’t (Boss)',
    explain: 'must = necessary, mustn’t = not allowed, both with the infinitive. The time word shows the tense.',
    variants: [
      boss(table('must or mustn’t?', ['must', 'mustn’t'], ['We ___ help people in need.', 'We ___ be unfair.', 'You ___ wear a seat belt.', 'You ___ cut the trees of the park.'], [0, 1, 0, 1], 'Ask: is it necessary, or is it not allowed?', 'Sentence')),
      boss(mc('hard', 'She ___ at home now, but yesterday she ___ at school.', 'is – was', ['was – is', 'are – were', 'is – were'], 'One gap for “now” and one for “yesterday”.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['We must respect others.', 'She mustn’t shout.', 'He is reading now.', 'They must to help.'], [0, 1, 2], 'Check the word after “must”.')),
      boss(mc('hard', 'Ziad says, “We are volunteering.” What does he mean?', 'We help without taking money.', ['We help to get a prize.', 'We work for a company.', 'We watch others work.'], 'Remember the meaning of the word in the vocabulary table.')),
      boss(build('hard', ['You', 'mustn’t', 'waste', 'electricity', 'at home.'], ['to waste'], 'Person, rule word, infinitive, thing, place.'))
    ] }
);

/* ---------- Lesson 3 · Ocean Circle + connectors (pp 92-93) ---------- */
IDEAS.push(
  { id: 'C61', lesson: 3, concept: 'A Global Responsibility: the problem (p 92, p 93 ex 3)',
    explain: 'The main problem is that our oceans are in danger because of rubbish and plastic. We mustn’t throw rubbish into the sea or leave plastic on the beach.',
    variants: [
      mc('easy', 'What is the main problem in the text?', 'Our oceans are in danger.', ['The beach is too far.', 'Swimming is difficult.', 'There are too many fish.'], 'Look at the sand. What will happen to the animals of the sea?', on(pic('sea_dirty'), T)),
      mc('easy', 'What mustn’t we leave on the beach?', 'plastic', ['shells', 'sand', 'footprints'], 'Bottles and bags are made of it.', T),
      mc('medium', 'Why mustn’t we throw rubbish into the sea?', 'It has a terrible impact on sea life and water.', ['It makes the water warm.', 'It helps the fish to eat.', 'It makes the beach bigger.'], 'Think about the turtle.', pic('turtle')),
      mc('medium', 'What can we use instead of plastic bags?', 'reusable bags', ['more plastic bags', 'two plastic bags', 'old plastic cups'], 'You can use them again and again.', pic('shop_bag')),
      mc('medium', 'Which one mustn’t we do every day, according to the text?', 'use plastic bottles and bags', ['help sea animals', 'teach others', 'share the sea'], 'It is about the things we buy and throw away.')
    ] },
  { id: 'C62', lesson: 3, concept: 'A Global Responsibility: people and the sea (p 92)',
    explain: 'All people have the right to clean water and beaches. Oceans connect people from many cultures and countries. We all share the sea, so it is our duty to keep it safe.',
    variants: [
      mc('easy', 'What do oceans connect?', 'people from many countries', ['schools and shops', 'the sun and the moon', 'trees and houses'], 'Ships travel from one land to another.', T),
      mc('medium', 'What do all people have the right to have?', 'clean water and beaches', ['a private island', 'free boats', 'big fish'], 'It is something we need to drink, wash and swim.', pic('sea_clean')),
      mc('medium', 'Why is it our duty to keep the sea safe?', 'because we all share it', ['because it is small', 'because it is new', 'because it is far away'], 'The reason comes before “so it is our duty”.'),
      multi2('Which actions help the oceans? Choose all the correct answers.', ['join a beach clean-up', 'teach others', 'reduce waste', 'leave bottles on the sand'], [0, 1, 2], 'One of them makes the beach dirty.')
    ] },
  { id: 'C63', lesson: 3, concept: 'Purpose and kind of text, “in danger” (p 93 ex 3 b)',
    explain: '“In danger” means not safe. The text is a message that tries to convince readers to take action and protect the oceans.',
    variants: [
      mc('easy', 'Our oceans are in danger.\nWhat does “in danger” mean?', 'not safe', ['very good', 'clean', 'quiet'], 'Is the turtle happy near the plastic?', on(pic('turtle'), T)),
      mc('medium', 'What is the main purpose of this text?', 'to convince readers to protect the oceans', ['to entertain readers with funny facts', 'to teach the names of sea animals', 'to describe a day at the beach'], 'The writer says “we must act now”.', pic('sea_dirty')),
      mc('medium', 'What kind of text is “A Global Responsibility”?', 'a message that tries to convince you', ['a funny story', 'a science book with diagrams', 'a list of swimming rules'], 'The writer wants you to do something after you read.'),
      mc('medium', 'What does the writer say about every small action?', 'It makes a difference.', ['It is a waste of time.', 'It is too late.', 'It is only for adults.'], 'The handbook in lesson 1 says the same idea.', T)
    ] },
  { id: 'C64', lesson: 3, concept: 'Words: danger, impact, reusable, reduce (p 92, p 93 ex 3)',
    explain: 'danger: the possibility of harm. impact: a strong effect. reusable: able to be used again. reduce: to make something smaller or less; it is the opposite of increase.',
    variants: [
      mc('easy', 'Which word is the opposite of “increase”?', 'reduce', ['protect', 'share', 'connect'], 'It means “make less”.', T),
      term('easy', 'Able to be used again.', 'reusable', ['terrible', 'global', 'dirty'], '“Re-” means “again”.', on(pic('t_bottle'), T)),
      term('medium', 'A strong effect.', 'impact', ['duty', 'item', 'beach'], 'Plastic has a terrible one on sea life.', pic('turtle')),
      term('medium', 'The possibility of harm or injury.', 'danger', ['diversity', 'duty', 'respect'], 'We see this word on red signs.'),
      fill('medium', 'We must ___ the plastic we use at home.', 'reduce', ['increase', 'participate'], 'We want less plastic, not more.', pic('recycle'))
    ] },
  { id: 'C65', lesson: 3, concept: 'Words: diversity, participate, clean-ups, generations, creature (p 92)',
    explain: 'diversity: variety, being different. participate: to take part in something. clean-ups: the act of cleaning a specific area. generations: people born and living at the same time. creature: an animal.',
    variants: [
      fill('easy', 'The children participate in a beach ___.', 'clean-up', ['party', 'match'], 'Look at the bags and the gloves.', on(pic('beach_team'), T)),
      term('easy', 'To take part in something.', 'participate', ['protect', 'reduce', 'connect'], 'The word “part” is hidden inside it.', on(pic('beach_team'), T)),
      term('medium', 'Variety: people or things are different from each other.', 'diversity', ['danger', 'waste', 'unity'], 'It begins like the word “different”.', pic('cultures')),
      fill('medium', 'We protect the oceans for future ___.', 'generations', ['creatures', 'clean-ups'], 'Grandfathers, fathers and sons are three of them.', pic('grandpa_sea')),
      match(['participate', 'diversity', 'generations', 'creature'], ['to take part', 'variety', 'people living at the same time', 'an animal'], 'One of them is a verb. Start with it.')
    ] },
  { id: 'C66', lesson: 3, concept: 'Connectors: because, so, although (p 93 Word Tip)',
    explain: 'because shows cause, so shows result, although shows contrast.',
    variants: [
      mc('easy', 'Which connector shows the cause (the reason)?', 'because', ['so', 'although', 'but'], 'We use it to answer “Why?”', T12),
      mc('easy', 'Which connector shows the result?', 'so', ['because', 'although', 'when'], 'I worked hard, ___ I came first.', T12),
      mc('easy', 'Which connector shows contrast (two opposite ideas)?', 'although', ['because', 'so', 'and'], 'It is the longest of the three.', T12),
      mc('medium', 'I didn’t give up because I believe in myself.\nWhat comes after “because”?', 'the reason', ['the result', 'a question', 'a different story'], 'Ask: “Why didn’t you give up?”'),
      mc('medium', 'Although I was sick, I went to school.\nWhy do we use “Although”?', 'The two ideas are opposite.', ['The second idea is the reason.', 'It is a question.', 'It is a list.'], 'Sick people usually stay in bed.')
    ] },
  { id: 'C67', lesson: 3, concept: 'Choose the connector (p 93 ex 4-5)',
    explain: 'I was tired, so I went to bed early. Although it was raining, we played football. He stayed home because he had a fever. She studied hard, so she passed. He was hungry, so he made a sandwich. We didn’t go out because it was very cold. Although I was tired, I kept working.',
    variants: [
      fill('easy', 'I was tired, ___ I went to bed early.', 'so', ['because', 'although'], 'Going to bed is the result.', on(pic('sleep'), T)),
      fill('easy', 'He stayed home ___ he had a fever.', 'because', ['so', 'although'], 'Why did he stay home?', on(pic('fever_boy'), T)),
      fill('easy', 'He was hungry, ___ he made a sandwich.', 'so', ['because', 'although'], 'Which one happened second?', on(pic('sandwich'), T)),
      fill('medium', '___ it was raining, we played football.', 'Although', ['Because', 'So'], 'Do people usually play in the rain?', pic('rain_ball')),
      fill('medium', 'She studied hard, ___ she passed the exam.', 'so', ['although', 'because'], 'Passing is the result.', pic('study_hard')),
      fill('medium', 'We didn’t go out ___ it was very cold.', 'because', ['so', 'although'], 'The cold is the reason.', pic('cold_window')),
      fill('medium', '___ I was tired, I kept working.', 'Although', ['So', 'Because'], 'Tired people usually stop. This one didn’t.', pic('omar_tired'))
    ] },
  { id: 'C68', lesson: 3, concept: 'Join ideas about the oceans with connectors (pp 92-93)',
    explain: 'We mustn’t throw plastic because it hurts sea animals. We all share the sea, so we must keep it clean.',
    variants: [
      fill('easy', 'We mustn’t throw plastic into the sea ___ it hurts the turtles.', 'because', ['so', 'although'], 'The second part tells us why.', on(pic('turtle'), T)),
      fill('medium', 'We all share the sea, ___ we must keep it clean.', 'so', ['because', 'although'], 'First the fact, then the result.', pic('grandpa_sea')),
      fill('medium', '___ the beach was very dirty, the children cleaned all of it.', 'Although', ['So', 'Because of'], 'It was hard, but they did it.', pic('beach_team')),
      build('medium', ['He uses', 'a cloth bag', 'because', 'it is', 'reusable.'], ['so'], 'What he does comes first, then the reason.', pic('shop_bag'))
    ] },
  { id: 'C69', lesson: 3, boss: true, concept: 'Ocean Circle + connectors (Boss)',
    explain: 'Oceans are in danger. We must protect them for future generations. because = cause, so = result, although = contrast.',
    variants: [
      boss(table('Which connector do we need?', ['because', 'so', 'although'], ['I was late, ___ I ran.', 'She smiled ___ she won.', '___ he is young, he helps a lot.', 'It was hot, ___ we swam.'], [1, 0, 2, 1], 'Look for a reason, a result or an opposite idea.', 'Sentence')),
      boss(multi('What does the text ask us to do? Choose all the correct answers.', ['use reusable items', 'participate in clean-ups', 'reduce waste at home', 'buy more plastic bottles'], [0, 1, 2], 'One of them makes the problem bigger.')),
      boss(mc('hard', 'If we ___ waste, the ___ on the sea will be better.', 'reduce – impact', ['increase – danger', 'reduce – creature', 'leave – impact'], 'Less rubbish. Then: another word for “effect”.')),
      boss(mc('hard', 'Which sentence has the same meaning as “He was ill, so he didn’t come”?', 'He didn’t come because he was ill.', ['He was ill because he didn’t come.', 'Although he was ill, he came.', 'He didn’t come, so he was ill.'], 'Find the reason first: what happened before?')),
      boss(build('hard', ['Although', 'the sea is big,', 'plastic', 'can hurt', 'every creature.'], ['Because'], 'Start with the word of contrast. The comma ends the first part.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Dream Team, Chapter Three (pp 94-95) ---------- */
IDEAS.push(
  { id: 'D61', lesson: 4, concept: 'The day of the Invention Fair (p 94, p 95 ex 3)',
    explain: 'On the day of the Invention Fair, the school playground was filled with colorful tents and curious visitors. Sara and her team explained their project, the Water-Saving Machine, clearly and confidently.',
    variants: [
      fill('easy', 'The school playground was filled with colorful ___.', 'tents', ['boxes', 'tools'], 'They are like small houses made of cloth.', on(pic('fair_day'), T)),
      mc('easy', 'What was Sara and her team’s project?', 'a Water-Saving Machine', ['a flying car', 'a solar lamp', 'a talking robot'], 'Remember the first two chapters: they wanted to help the plants and the village.', T),
      mc('medium', 'Where was the Invention Fair?', 'in the school playground', ['in a hospital', 'at the beach', 'in a museum'], 'Students play there every day.'),
      mc('medium', 'How did Sara and her team explain their project?', 'clearly and confidently', ['quietly and shyly', 'slowly and sadly', 'quickly and angrily'], 'Everyone understood them, and they were sure of their ideas.', pic('fair_explain')),
      mc('medium', 'The visitors were curious. What does “curious” mean?', 'interested in learning something', ['tired and hungry', 'afraid of noise', 'late for the bus'], 'Curious people ask many questions.')
    ] },
  { id: 'D62', lesson: 4, concept: 'The judges (p 94, p 95 ex 5)',
    explain: 'The judges asked, “Why did you choose this project?” Sara said they wanted to create something with a purpose to help their village. The judges were impressed by the machine, the teamwork and the respect.',
    variants: [
      mc('easy', 'Who asked, “Why did you choose this project?”', 'the judges', ['the parents', 'the other team', 'the farmers'], 'They decide the winner.', on(pic('fair_judges'), T)),
      mc('medium', 'Why did the team choose this project?', 'to help their village', ['to become rich', 'to travel abroad', 'to finish quickly'], 'Sara spoke about the place where they live.', pic('fair_explain')),
      mc('medium', 'Who was impressed by the project?', 'the judges', ['the bus driver', 'the doctors', 'no one'], 'They nodded after Sara’s answer.', T),
      mc('medium', 'What impressed the judges besides the machine?', 'the teamwork and respect of the group', ['the color of the tents', 'the expensive tools', 'the loud music'], 'It is about the way the children treated each other.', pic('fair_judges')),
      mc('medium', 'What does it mean when the judges “nodded”?', 'They moved their heads to say yes.', ['They closed their eyes.', 'They walked away.', 'They shouted.'], 'We do it with the head, up and down.')
    ] },
  { id: 'D63', lesson: 4, concept: 'The prize and the teacher’s words (p 94)',
    explain: 'Another team won first prize, but Sara and her friends didn’t feel sad. Their teacher clapped proudly and said, “You are the real winners.” They showed honesty, cooperation and teamwork.',
    variants: [
      mc('easy', 'Who won first prize?', 'another team', ['Sara’s team', 'the judges', 'the visitors'], 'Look at who is holding the cup.', on(pic('fair_other'), T)),
      fill('easy', 'The teacher said, “You are the real ___.”', 'winners', ['visitors', 'judges'], 'He thinks they are number one.', on(pic('fair_teacher'), T)),
      mc('medium', 'Why did the teacher clap proudly for the team?', 'They showed honesty, cooperation and teamwork.', ['They won the trophy.', 'They finished first.', 'They sold their machine.'], 'He spoke about their values.', pic('fair_teacher')),
      mc('medium', 'What is more important than any trophy, according to the teacher?', 'good values', ['a lot of money', 'a big tent', 'new clothes'], 'Honesty and cooperation are examples.'),
      mc('medium', 'How did Sara and her friends feel when the other team won?', 'They weren’t sad.', ['They were angry.', 'They cried.', 'They were jealous.'], 'Look at their hands and faces.', pic('fair_other'))
    ] },
  { id: 'D64', lesson: 4, concept: 'After the competition: the promise and the name (pp 94-95)',
    explain: 'The children promised to carry these values into the future and help others with kindness, respect and courage. They became known as “The Dream Team” in their village.',
    variants: [
      fill('easy', 'After the competition, the team became known as “The ___ Team”.', 'Dream', ['Winning', 'Invention'], 'It is the title of the story.', on(pic('fair_hands'), T)),
      mc('easy', 'What did the children do at the end of the fair?', 'smiled and held hands', ['cried and went home', 'broke the machine', 'ran away'], 'Look at the row of friends.', on(pic('fair_hands'), T)),
      mc('medium', 'What did the children promise?', 'to help others with kindness, respect and courage', ['to win first prize next year', 'to stop making machines', 'to leave their village'], 'It is a promise about good values.', pic('team_help')),
      mc('medium', 'Where did people call them “The Dream Team”?', 'in their village', ['in a big city abroad', 'on television', 'at the airport'], 'It is the place that the machine helps.', T),
      mc('medium', 'Who are “The Dream Team”?', 'Sara and her friends', ['the judges', 'the team that won first prize', 'the teachers of the school'], 'They made the Water-Saving Machine.', pic('m_proud'))
    ] },
  { id: 'D65', lesson: 4, concept: 'Words: trophy, purpose, unity, honesty, courage (pp 94-95, glossary)',
    explain: 'trophy: a prize given to a winner. purpose: the reason something is done. unity: being joined together as one. honesty: being truthful. courage: being confident and not afraid.',
    variants: [
      mc('easy', 'What does the word “trophy” mean?', 'a prize awarded', ['a title', 'a competition', 'a machine'], 'The winner lifts it up.', on(pic('t_trophy'), T)),
      tap('easy', 'The winner gets a trophy. Tap it.', 'pglob6', 'pgTro', 'It shines like gold.', T),
      term('medium', 'The quality of being truthful.', 'honesty', ['unity', 'purpose', 'courage'], 'A person with it never tells lies.'),
      term('medium', 'Being joined together as one.', 'unity', ['honesty', 'trophy', 'purpose'], '“Uni-” means “one”.', pic('fair_hands')),
      term('medium', 'The reason something is done.', 'purpose', ['trophy', 'unity', 'visitor'], 'Ask “What is it for?”'),
      match(['trophy', 'judges', 'courage', 'honesty'], ['a prize given to a winner', 'people who decide the winner', 'being confident and not afraid', 'being truthful'], 'Which word is about people?')
    ] },
  { id: 'D66', lesson: 4, concept: 'Order of events and the lesson (p 95 ex 4, ex 6)',
    explain: 'Another team won first prize. The teacher called them the “real winners”. The children promised to carry the values into the future. The team became known as “The Dream Team”.',
    variants: [
      order('Put the events in the correct order.', ['Another team won first prize.', 'The teacher called them the “real winners”.', 'The children promised to carry the values into the future.', 'The team became known as “The Dream Team”.'], 'The teacher spoke after the prize, and the new name came last.', {}),
      mc('easy', 'What happened first?', 'The team explained their machine.', ['The teacher clapped.', 'The children held hands.', 'The village gave them a name.'], 'The judges needed to understand the project first.', T),
      mc('medium', 'Why weren’t Sara and her team sad when they lost?', 'They had created something meaningful for their community.', ['They didn’t like prizes.', 'They wanted to go home early.', 'They had won last year.'], 'Think of what they knew about their work.', pic('fair_other')),
      build('medium', ['These values', 'are', 'more important', 'than', 'any trophy.'], ['most important'], 'We compare two things here.')
    ] },
  { id: 'D67', lesson: 4, boss: true, concept: 'The Dream Team, Chapter Three (Boss)',
    explain: 'The team lost the prize but won respect. Values are more important than a trophy.',
    variants: [
      boss(table('Who did it?', ['the judges', 'the teacher', 'Sara’s team'], ['clapped proudly', 'asked a question and nodded', 'made a promise', 'explained the machine'], [1, 0, 2, 2], 'Think of the fair from the beginning to the end.', 'What')),
      boss(multi('Which values did the team show? Choose all the correct answers.', ['honesty', 'cooperation', 'respect', 'jealousy'], [0, 1, 2], 'One of them is not a good value.')),
      boss(mc('hard', 'Though another team won first prize, Sara and her friends didn’t feel sad.\nWhich word can we use in place of “Though”?', 'Although', ['Because', 'So', 'Then'], 'Remember the connectors of lesson 3: this one shows contrast.')),
      boss(mc('hard', 'What does the story teach us?', 'Good values are the best prize.', ['Only first place is important.', 'Machines are better than friends.', 'Never join a competition.'], 'Think of the teacher’s words.')),
      boss(mc('hard', 'They were “a team with heart, purpose, and ___”: they worked as one.', 'unity', ['trophy', 'danger', 'waste'], 'The end of the sentence explains the word.'))
    ] }
);

/* ---------- Lesson 5 · Let's Make a Difference (pp 96-97) ---------- */
IDEAS.push(
  { id: 'E61', lesson: 5, concept: 'Target language for the post (p 96)',
    explain: 'A global citizen must show respect to others. Last month, my school started a project. I want to keep doing more to help the environment.',
    variants: [
      fill('easy', 'A global citizen must ___ respect to others.', 'show', ['shows', 'showing'], 'The infinitive comes after “must”.', on(pic('group_talk'), T)),
      fill('easy', 'Last month, my school ___ a project.', 'started', ['starts', 'is starting'], 'Look at the time words.', on(pic('clean_yard'), T)),
      fill('medium', 'I want to keep ___ more to help the environment.', 'doing', ['do', 'did'], 'After “keep” the verb takes “-ing”.', pic('park_flowers')),
      build('medium', ['Last month,', 'my school', 'started', 'a project.'], ['start'], 'Time, then who, then the verb in the past.', pic('clean_yard'))
    ] },
  { id: 'E62', lesson: 5, concept: 'Complete the post “Are You a Global Citizen?” (p 96)',
    explain: 'Being a global citizen means caring about others and helping the world. I felt proud to help my community. We all share one planet, and small actions can make a big difference. A global citizen must show respect.',
    variants: [
      fill('easy', 'Being a global citizen means caring about others and helping the ___.', 'world', ['poster', 'proud'], 'It is all the countries together.', on(pic('t_globe'), T)),
      fill('easy', 'I felt ___ to help my community.', 'proud', ['project', 'respect'], 'It is a good feeling after good work.', on(pic('park_clean'), T)),
      fill('medium', 'We all ___ one planet.', 'share', ['actions', 'proud'], 'We need a verb: we live on it together.', pic('t_globe')),
      fill('medium', 'Small ___ can make a big difference.', 'actions', ['share', 'proud'], 'Planting a flower is one of them.', pic('park_flowers')),
      fill('medium', 'A global citizen must show ___ and help others.', 'respect', ['poster', 'proud'], 'It is a noun: care and honor for people.', pic('street_friends'))
    ] },
  { id: 'E63', lesson: 5, concept: 'Understand the post (p 96)',
    explain: 'The project was “Clean Up the Park”. Students and teachers picked up trash and planted flowers. They made posters to teach people about recycling.',
    variants: [
      mc('easy', 'What was the name of the school project?', '“Clean Up the Park”', ['“Paint the School”', '“Save the Animals”', '“Read a Book”'], 'It is about a green place in the town.', T),
      mc('medium', 'What did the students and teachers do in the project?', 'picked up trash and planted flowers', ['sold flowers in a shop', 'played a match', 'built a new bridge'], 'They did two things: they cleaned, and they made the place beautiful.', pic('park_flowers')),
      mc('medium', 'What did the posters teach people about?', 'recycling', ['swimming', 'cooking', 'traveling'], 'It means using old things to make new things.', pic('poster_make')),
      mc('medium', 'What kind of world does the writer want to build?', 'a world where everyone feels included', ['a world without schools', 'a world for winners only', 'a world without parks'], 'No one is left alone in it.', pic('cultures'))
    ] },
  { id: 'E64', lesson: 5, concept: 'How to write a social media post (p 96 Tip)',
    explain: 'Start with a catchy intro. Use clear and short sentences. Use emojis, but not too many. Be positive and kind. Check your post.',
    variants: [
      mc('easy', 'How do you start a social media post?', 'with a catchy intro', ['with a long list', 'with the date of birth', 'with an angry word'], 'People must want to read more after the first line.', on(pic('post_write'), T)),
      mc('easy', 'Which sentences are best for a post?', 'clear and short sentences', ['very long sentences', 'sentences without verbs', 'sentences in capital letters'], 'People read posts quickly.', T),
      mc('medium', 'What is the right way to use emojis?', 'Use some, but not too many.', ['Use fifty in every line.', 'Use only emojis.', 'Never use them.'], 'They add fun and feeling. Is more always better?'),
      mc('medium', 'What must you check before you post?', 'spelling and grammar', ['the weather', 'your bag', 'the number of your friends'], 'It is about the words and the sentences.', pic('post_write')),
      mc('medium', 'Which is the best first line for a post about the planet?', 'Can one small bottle change the ocean? 🌊', ['This is a post.', 'I have to write 80 words.', 'Goodbye, everyone.'], 'Which one makes you want to read more?'),
      order('Put the steps in order.', ['Write a catchy intro.', 'Write your ideas in short sentences.', 'Check your post.', 'Share it.'], 'Checking comes before other people can see it.', {})
    ] },
  { id: 'E65', lesson: 5, concept: 'Punctuation: question mark, exclamation point, full stop (p 97)',
    explain: 'Do you have a pet? What a wonderful picture! I studied English, Arabic and history.',
    variants: [
      mc('easy', 'Do you have a pet ___\nWhich mark is missing?', '?  question mark', ['!  exclamation point', '.  full stop', ',  comma'], 'The sentence asks about something.', on(pic('girl_puppy'), T12)),
      mc('easy', 'What a wonderful picture ___\nWhich mark is missing?', '!  exclamation point', ['?  question mark', ',  comma', '’  apostrophe'], 'Look at their faces: it is a strong feeling.', on(pic('picture_wow'), T12)),
      mc('medium', 'do you have a pet\nWhich one is correct?', 'Do you have a pet?', ['do you have a pet?', 'Do you have a pet!', 'Do you have a pet.'], 'Check the first letter and the last mark.', pic('girl_puppy')),
      mc('medium', 'what a wonderful picture\nWhich one is correct?', 'What a wonderful picture!', ['What a wonderful picture?', 'what a wonderful picture!', 'What, a wonderful picture'], '“What” is not a question here.', pic('picture_wow')),
      mc('medium', 'We planted ten trees ___\nWhich mark do we need for this fact?', '.  full stop', ['?  question mark', ',  comma', '’  apostrophe'], 'It is a normal sentence that gives information.', on(pic('plant_school'), T12))
    ] },
  { id: 'E66', lesson: 5, concept: 'Punctuation: capital letters, comma, apostrophe (p 97)',
    explain: 'I studied English, Arabic and history. Let’s build a better world for the future. “I” and the names of languages start with a capital letter. A comma goes between things in a list.',
    variants: [
      mc('easy', 'Let s build a better world.\nWhich mark is missing in “Let s”?', '’  apostrophe', [',  comma', '.  full stop', '?  question mark'], 'It is the short form of “Let us”.', on(pic('cultures'), T12)),
      mc('easy', 'Which word always has a capital letter?', 'Arabic', ['history', 'book', 'picture'], 'It is the name of a language.', T12),
      mc('medium', 'I studied English ___ Arabic and history.\nWhich mark is missing?', ',  comma', ['’  apostrophe', '?  question mark', '!  exclamation point'], 'It goes between the things in a list.', pic('study_hard')),
      mc('medium', 'i studied english arabic and history\nWhich one is correct?', 'I studied English, Arabic and history.', ['I studied english, arabic and history.', 'i studied English, Arabic and history.', 'I studied English Arabic, and History?'], 'Check “I”, the languages, the list and the end.', pic('study_hard')),
      mc('medium', 'let s build a better world for the future\nWhich one is correct?', 'Let’s build a better world for the future.', ['Lets’ build a better world for the future.', 'let’s build a better world for the future.', 'Let’s build a better world for the future?'], 'First letter, short form, last mark.', pic('cultures'))
    ] },
  { id: 'E67', lesson: 5, boss: true, concept: 'Let’s Make a Difference (Boss)',
    explain: 'A good post is catchy, short, kind and checked. Capital letters and punctuation make it clear.',
    variants: [
      boss(table('Which mark ends the sentence?', ['.', '?', '!'], ['Are you a global citizen', 'We cleaned the park', 'What a beautiful beach', 'Who made this poster'], [1, 0, 2, 1], 'A question, a fact or a strong feeling?', 'Sentence')),
      boss(multi('What makes a good social media post? Choose all the correct answers.', ['a catchy intro', 'short sentences', 'kind words', 'many spelling mistakes'], [0, 1, 2], 'Remember the five points of the Tip.')),
      boss(mc('hard', 'Which sentence is correct?', 'Let’s help Mona, Ali and Sara!', ['Lets help Mona, Ali and Sara!', 'Let’s help mona, ali and sara!', 'Let’s help Mona Ali, and Sara?'], 'Three checks: the short form, the names and the list.')),
      boss(mc('hard', 'A friend writes an unkind comment on your post. What does a good global citizen do?', 'stays respectful and thinks before answering', ['writes something worse', 'laughs at him online', 'sends it to everyone'], 'Point 4 of the Tip: be positive and kind.')),
      boss(build('hard', ['I want', 'to keep', 'helping', 'people', 'in need.'], ['help'], 'After “keep” the verb takes “-ing”.'))
    ] }
);

/* ---------- Lesson 6 · Team-Project Roundtable + Assessment Corner (pp 98-99) ---------- */
IDEAS.push(
  { id: 'F61', lesson: 6, concept: 'Make a poster: Do’s and Don’ts of a Global Citizen (p 98)',
    explain: 'Choose a global problem, think of a short, strong message, decide the pictures and colors, and divide the poster into two parts: You must / You mustn’t, with at least three sentences for each side.',
    variants: [
      mc('easy', 'What are the two parts of the poster?', '“You must” and “You mustn’t”', ['“Yesterday” and “Today”', '“Boys” and “Girls”', '“Questions” and “Answers”'], 'One part for the do’s and one for the don’ts.', on(pic('poster_make'), T)),
      mc('easy', 'How many sentences do you write for each side?', 'at least three', ['only one', 'more than twenty', 'none'], 'More than two.', T),
      mc('medium', 'Which one is a short, strong message for a poster?', 'Save the Ocean!', ['I went to the sea last summer with my uncle.', 'What time is it?', 'The sea is blue and it has water.'], 'It has few words, and it asks people to act.', pic('poster_ocean')),
      mc('medium', 'Which one is a global problem for your poster?', 'pollution', ['my lost pencil', 'my favorite color', 'my birthday'], 'It hurts all the countries of the world.', pic('sea_dirty')),
      order('Put the steps of the poster in order.', ['Choose a global problem.', 'Think of a short, strong message.', 'Write and draw the poster.', 'Present it to your class.'], 'You can’t show it before you make it.', {})
    ] },
  { id: 'F62', lesson: 6, concept: 'Assessment: vocabulary (p 99 section A)',
    explain: 'volunteer: to do something helpful without being paid. respect: to show care or honor. rules: a set of instructions people must follow. impact: the effect something has on others. responsibility: a duty or something you must do.',
    variants: [
      term('easy', 'A set of instructions people must follow.', 'rules', ['tents', 'cultures', 'prizes'], 'Every class and every game has them.', on(pic('red_light'), T)),
      term('easy', 'To show care or honor for someone or something.', 'respect', ['reduce', 'waste', 'win'], 'We do it when we listen to our grandparents.', on(pic('help_bags'), T)),
      match(['volunteer', 'rules', 'impact', 'responsibility'], ['to help without being paid', 'instructions people must follow', 'the effect on others', 'a duty'], 'Only one meaning starts with “to”: it is the verb.'),
      fill('medium', 'His ___ on the local community was very positive. Many people changed because of him.', 'impact', ['rule', 'duty'], 'It is another word for “effect”.', pic('hani_tree')),
      fill('medium', 'Players must follow the ___ of the game.', 'rules', ['impact', 'environment'], 'They tell us what we must and mustn’t do.')
    ] },
  { id: 'F63', lesson: 6, concept: 'Assessment: must / mustn’t (p 99 section B)',
    explain: 'Students must be quiet in the library. You mustn’t shout in the hospital. Drivers must stop at a red light. We must wear gloves when we clean the park.',
    variants: [
      fill('easy', 'Students ___ be quiet in the library.', 'must', ['mustn’t', 'must to'], 'Other students are reading.', on(pic('students_library'), T12)),
      fill('easy', 'You ___ shout in the hospital.', 'mustn’t', ['must', 'mustn’t to'], 'Look at the man’s finger.', on(pic('hospital'), T12)),
      fill('easy', 'Drivers ___ stop at a red light.', 'must', ['mustn’t', 'musts'], 'Look at the old man in front of the car.', on(pic('red_light'), T12)),
      tap('easy', 'We must wear these when we clean the park. Tap them.', 'pglob6', 'pgGlo', 'They go on your hands.', T),
      fill('medium', 'We ___ wear gloves when we clean the park.', 'must', ['mustn’t', 'must to'], 'We want to keep our hands safe.', pic('park_clean')),
      build('medium', ['You', 'mustn’t', 'shout', 'in the hospital.'], ['shouting'], 'After the rule word use the infinitive.', pic('hospital'))
    ] },
  { id: 'F64', lesson: 6, concept: 'Read a picture: do’s and don’ts (pp 88-98)',
    explain: 'Look at the action, then decide: is it a do (we must) or a don’t (we mustn’t)?',
    variants: [
      mc('easy', 'Look at the picture. Which sentence is right?', 'We must turn off the lights.', ['We mustn’t turn off the lights.', 'We must leave the lights on.', 'We mustn’t save electricity.'], 'The classroom is empty.', on(pic('light_off'), T)),
      mc('easy', 'Look at the picture. Which sentence is right?', 'We mustn’t talk loudly in the library.', ['We must talk loudly in the library.', 'We mustn’t read in the library.', 'We must run in the library.'], 'Are the other students happy?', on(pic('noisy_lib'), T)),
      mc('medium', 'Look at the picture. Which rule does the boy follow?', 'We must throw rubbish in the bin.', ['We mustn’t throw rubbish in the bin.', 'We must throw rubbish on the floor.', 'We mustn’t clean the class.'], 'Where does the paper go?', pic('litter_bin')),
      mc('medium', 'Look at the picture. Which rule can we write for it?', 'We mustn’t play in the street.', ['We must play in the street.', 'We mustn’t play in the club.', 'We must stop the cars with a ball.'], 'Is it a safe place?', pic('street_ball'))
    ] },
  { id: 'F65', lesson: 6, concept: 'Looking back at the unit: global citizens (pp 88-98)',
    explain: 'The handbook, Mariam and Ziad, Hani, the ocean text and the Dream Team all teach us to respect others, protect the planet and work together.',
    variants: [
      mc('easy', 'What do Hani, Mariam and Ziad do?', 'They volunteer to help others.', ['They sell old things.', 'They act in films.', 'They drive buses.'], 'They don’t take money for their work.', T),
      mc('medium', 'What do the handbook and the ocean text both say?', 'Small actions make a difference.', ['Only adults can help.', 'The sea is dangerous for fishermen.', 'Schools must close early.'], 'Remember the last lines of the two texts.'),
      mc('medium', 'What do the Dream Team and the park volunteers have in common?', 'They work together to help their community.', ['They won first prize.', 'They work alone.', 'They live near the sea.'], 'Think of teamwork.', pic('team_help')),
      mc('medium', 'Which slogan is best for this unit?', 'Kindness is global!', ['Sleep all day!', 'Winners only!', 'Buy more plastic!'], 'It must speak to all the people of the world.', pic('cultures'))
    ] },
  { id: 'F66', lesson: 6, boss: true, concept: 'Team-Project Roundtable (Boss)',
    explain: 'We use must / mustn’t for the do’s and don’ts of a global citizen, and the words of the unit to explain why.',
    variants: [
      boss(table('Where does it go on the poster?', ['You must', 'You mustn’t'], ['… recycle paper.', '… hurt animals.', '… help new students.', '… leave plastic on the beach.'], [0, 1, 0, 1], 'Is it a do or a don’t?', 'Rule')),
      boss(mc('hard', 'We must protect the ___ because it is our ___.', 'environment – responsibility', ['danger – impact', 'trophy – rule', 'plastic – volunteer'], 'First: land, air and water. Second: a duty.')),
      boss(mc('hard', 'You ___ throw plastic into the sea, ___ it hurts sea animals.', 'mustn’t – because', ['must – because', 'mustn’t – so', 'must – although'], 'First: allowed or not allowed? Then: a reason or a result?')),
      boss(multi('Which sentences can we write under “You must”? Choose all the correct answers.', ['save water', 'respect other cultures', 'encourage your friends', 'be unfair'], [0, 1, 2], 'One of them belongs to the other side.')),
      boss(build('hard', ['A global citizen', 'must', 'take', 'responsibility', 'and help others.'], ['takes'], 'Even with one person, the verb after the rule word has no “-s”.'))
    ] }
);

window.IDEAS = IDEAS;
})();
