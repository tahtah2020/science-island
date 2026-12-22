/* English · Prep 1 · Term 1 · Unit 5 "Future Dreams" · ministry book "English Preparatory Schools, Year One, Term 1" (Student's Book), 2026/2027 (book pages 73-86)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Discover Your Future! (pp 74-75) · 2 An Interview with a Scientist + (be) + going to (pp 76-77) · 3 My plan for a future career + collocations (pp 78-79)
            4 Story Time: The Dream Team, Chapter Two "Does Lily feel shy now?" (pp 80-81) · 5 My Dream Job! + writing a review + apostrophe (pp 82-83) · 6 Team-Project Roundtable (p 84) + Assessment Corner (p 85).
   Idea ids: units 1-4 used the letters A-Y, so from here an id = lesson letter (A-F) + unit number + idea number: A51 … F56. Unit 6 can use A61 …  Boss ideas: A57, B58, C57, D57, E57, F56.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · timed = easy recall · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep1u5 on branch images), english/assets/p1j_*.webp.
   Review notes:
   - Listening (p 76): ex 3 (Malek's post) and ex 4 (the interview with Dr. Farouq El-Baz) are NOT asked, they have only a QR code and no printed text. The three definitions of ex 2 ARE printed (goal, talent, effort).
   - Open tasks are not asked: p 74 ex 1, p 75 ex 6, p 76 ex 1, p 77 ex 5, p 78 ex 1, p 79 ex 2.6 ("Do you think …") and ex 4 (own sentences), p 80 ex 1, p 81 ex 6.1, p 82 review task, p 84 Activities 1-3, p 85 section C; p 86 (My Self-Reflection) is a checklist.
   - The book prints no key. Grammar answers follow the Tip on p 77; reading answers are in the texts; p 83 answers follow "Learn" on the same page.
   - p 77 ex 6 item 5: "aren't" is the answer asked ("are not" is also right; it is never a wrong option).
   - p 85 dialog gap 3: "is" is asked; "about" / "'s" would be right too, so they are never offered. */
(function () {
window.CHAPTER = { id: 'ep1u5', title: 'Future Dreams' };
const LAB = {
  t_gradcap: 'A black square cap and a rolled paper', poster: 'A boy looking at a big poster with a rocket', robot: 'A boy with metal pieces and four wheels', workshop: 'A man showing tools to four students', designer: 'A man at a desk with paper and coloured cloth', graduate: 'A young man in a black gown', plan: 'A girl beside a row of coloured papers', travel: 'A boy with a suitcase at a big window', dream_doc: 'A boy on a bed with a thought cloud', paint_girl: 'A girl in front of a canvas',
  tickets: 'A boy with two small papers', ask_ball: 'Two boys talking in the street, one with a ball', zoo: 'Three children in front of a big gate', no_homework: 'Two boys running out of a door with a ball', visit: 'A boy in front of a house door', cookies: 'A woman and a boy at a kitchen table', basket: 'Three children in sports shirts', suitcase: 'A girl beside an open suitcase', twins: 'Two girls who look the same', clouds: 'A boy looking up in the street', club: 'Two children with sports bags', skeleton: 'Two young men in white coats', train_st: 'A family on a platform', pizza: 'A boy at a dinner table',
  omar_think: 'A boy with a laptop, thinking', omar_help: 'A boy and an old man in the street', training: 'Three men in white coats beside a bed', omar_tired: 'A boy with many books in the evening', goal_ball: 'A boy kicking a ball', paint_boy: 'A boy with a brush and a friend', chef: 'A man with a white hat beside an oven',
  m_leak: 'Three boys around a machine', m_sara: 'A girl talking to two boys', m_omar: 'A boy beside a machine', m_lily: 'A girl talking to her friends', m_late: 'Three children working at night', m_karim: 'Three children and a pipe', m_works: 'A machine, plants and a stone path', m_proud: 'Three happy children beside a machine',
  vet: 'A man, a dog and a girl', vet_cat: 'A man holding a cat', vet_three: 'A man with three animals', girl_puppy: 'A girl with a puppy', engineer: 'A young man with a yellow helmet', model_house: 'A boy building with paper', noha_book: 'A girl with a red book', teachers: 'Three men at a long table', girls_bags: 'Three bags on a bench', amir_phone: 'A boy with a phone', wait_gate: 'Two boys at a gate', ali_sara: 'A boy and a girl talking', science_read: 'A girl reading at a desk',
  friends: 'Five children standing together', study_hard: 'A girl at a desk in the evening', piano: 'A girl at a piano', t_university: 'A big stone building with columns', t_mindmap: 'Bubbles joined by coloured lines', roundtable: 'Children around a table', t_target: 'A red and white target with an arrow', train: 'A girl running on a track', doctor: 'A man in a white coat and a girl'
};
const OLD = { friends: 'p1s_', study_hard: 'p1s_', t_target: 'p1s_', train: 'p1s_', piano: 'p1l_', t_mindmap: 'p1l_', doctor: 'p1l_', t_university: 'p1r_', roundtable: 'p1d_' };
const pic = f => ({ fig: 'photo', pic: { src: [(OLD[f] || 'p1j_') + f], label: LAB[f] || 'A picture for the question' } });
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

/* ---------- Lesson 1 · Discover Your Future! (pp 74-75) ---------- */
IDEAS.push(
  { id: 'A51', lesson: 1, concept: 'The advertisement: details (p 74, p 75 ex 3-4)',
    explain: 'Future Career Path helps you find your ambition and develop every skill you need to succeed. The advertisement mentions doctors, designers and teachers.',
    variants: [
      mc('easy', 'What is the name of the place in the advertisement?', 'Future Career Path', ['Happy Travel Path', 'Old Jobs Museum', 'Future Sports Club'], 'The advertisement is about jobs. Which name is about jobs, too?', T),
      mc('easy', 'What kind of text is it?', 'an advertisement', ['a recipe', 'a letter to a friend', 'a poem'], 'It says “Contact us now!”. It wants people to come.', on(pic('poster'), T)),
      mc('medium', 'Which two professions are in the advertisement?', 'doctors and teachers', ['pilots and cooks', 'farmers and drivers', 'singers and nurses'], 'One works in a hospital and one works in a school.'),
      mc('medium', 'How does Future Career Path help you?', 'It helps you find your ambition and develop your skills.', ['It gives you money to buy a car.', 'It does your homework for you.', 'It sells you tickets to travel.'], 'Read the third line of the advertisement again.', pic('workshop')),
      fill('medium', 'You will find your path if you work hard and ___ in yourself.', 'believe', ['forget', 'contact'], 'Say to yourself: “I can do it!”')
    ] },
  { id: 'A52', lesson: 1, concept: 'The purpose of the advertisement (p 75 ex 4)',
    explain: 'The purpose is to encourage readers to join a career workshop: “If you join our workshop, you will discover your passion.”',
    variants: [
      mc('easy', 'What is the purpose of the advertisement?', 'to encourage readers to join a career workshop', ['to give information about job history', 'to tell a story about a famous worker', 'to teach readers how to cook'], 'What does it ask the readers to do?', pic('poster')),
      fill('easy', 'If you ___ our workshop, you will discover your passion.', 'join', ['leave', 'miss'], 'You become one of the group.', on(pic('workshop'), T)),
      mc('medium', 'Which sentence tells the readers to act quickly?', 'Don’t wait!!!', ['Some want to become doctors.', 'You need every skill.', 'Others want to be teachers.'], 'Look for a short sentence with strong emotion.'),
      mc('medium', 'When does your future start, in the advertisement?', 'right now', ['next year', 'after ten years', 'when you are old'], 'Read the last line of the advertisement.', T)
    ] },
  { id: 'A53', lesson: 1, concept: 'Meaning from context: path, unsure, the opposite of fail (p 75 ex 4)',
    explain: 'In this text, path means a way to your dream or future. The opposite of fail is succeed. Unsure means not sure.',
    variants: [
      mc('easy', 'You will find your path if you work hard.\nWhat does “path” mean here?', 'a way to your dream or future', ['a road or street', 'a rule to follow', 'a place to park'], 'The text is about jobs, not about walking.'),
      mc('easy', 'Which word is the opposite of “fail”?', 'succeed', ['wait', 'explore', 'start'], 'It happens when you work hard and reach your dream.', T),
      mc('medium', 'Maybe you are still unsure.\nWhat does “unsure” mean?', 'You don’t know what to choose.', ['You are very happy.', 'You have finished your plan.', 'You are ready to start.'], '“un-” means “not”.'),
      mc('medium', 'What does “explore your options” mean?', 'look at the different choices', ['travel to another country', 'forget your choices', 'choose without thinking'], 'Options are the things you can choose from.')
    ] },
  { id: 'A54', lesson: 1, concept: 'Words: job, dream, plan, designer, opportunity (p 75 ex 5)',
    explain: 'I want to find a good job after I graduate. My dream is to become a doctor and help people. We need to plan our next steps carefully. He has the dream to travel abroad one day. We need a skillful designer for our project. This workshop is a great opportunity to learn about different careers.',
    variants: [
      fill('easy', 'I want to find a good ___ after I graduate.', 'job', ['passion', 'designer'], 'You work and you get money.', on(pic('graduate'), T)),
      fill('easy', 'My ___ is to become a doctor and help people.', 'dream', ['designer', 'path'], 'Look at the cloud above the boy.', on(pic('dream_doc'), T)),
      fill('medium', 'We need to ___ our next steps carefully.', 'plan', ['passion', 'graduate'], 'We need a verb here: decide what to do first, second and third.', pic('plan')),
      fill('medium', 'He has the ___ to travel abroad one day.', 'dream', ['designer', 'job'], 'He thinks about it all the time, and he hopes it will come true.', pic('travel')),
      fill('medium', 'We need a skillful ___ for our project.', 'designer', ['opportunity', 'dream'], 'It is a person, and he draws new things.', pic('designer')),
      fill('medium', 'This workshop is a great ___ to learn about different careers.', 'opportunity', ['designer', 'job'], 'It is a good chance. Don’t miss it!', pic('workshop'))
    ] },
  { id: 'A55', lesson: 1, concept: 'Words: ambition, passion, profession, develop, explore (p 74)',
    explain: 'ambition: something you strongly want to do or become. passion: something you love very much. profession: a job that needs special training. develop: make better. explore: look for and discover new things.',
    variants: [
      term('easy', 'A job that needs special training, like a doctor or a teacher.', 'profession', ['passion', 'future', 'path'], 'It has the same ending as “decision”.', on(pic('doctor'), T)),
      term('medium', 'Something you love doing very much.', 'passion', ['profession', 'plan', 'option'], 'Look at the girl’s face while she paints.', pic('paint_girl')),
      term('medium', 'To make a skill better.', 'develop', ['wait', 'contact', 'choose'], 'You do it when you practice every day.'),
      match(['ambition', 'passion', 'profession', 'explore'], ['something you strongly want to become', 'something you love doing', 'a job that needs training', 'to discover new things'], 'One of them is a verb: its meaning starts with “to”.'),
      mc('medium', 'He builds small machines every day and never gets bored. Building machines is his ___.', 'passion', ['homework', 'problem', 'mistake'], 'He loves it very much.', pic('robot'))
    ] },
  { id: 'A56', lesson: 1, concept: 'Main idea and supporting details (p 74)',
    explain: 'Main idea: start planning today and you will find your dream profession. Details: the workshop, developing skills, exploring options.',
    variants: [
      mc('easy', 'What is the advertisement about?', 'choosing your dream profession', ['buying a new house', 'learning to swim', 'a trip to the zoo'], 'Remember the title of the advertisement: “Discover Your …”.', on(pic('poster'), T)),
      mc('medium', 'What is the main idea?', 'Start planning today for the job you want.', ['Doctors are better than teachers.', 'Workshops are always long.', 'Only famous people have dreams.'], 'Look at the title and the last line together.'),
      mc('medium', 'Which one is a detail that supports the main idea?', 'You will discover your passion in the workshop.', ['The weather is nice today.', 'The bus is always late.', 'My sister likes music.'], 'A detail must be about the same topic.'),
      build('medium', ['Your future', 'starts', 'right now,', 'right here!'], ['start'], 'The person or thing comes first, then the verb with “-s”.')
    ] },
  { id: 'A57', lesson: 1, boss: true, concept: 'Discover Your Future (Boss)',
    explain: 'The advertisement encourages you to join a workshop, develop your skills and plan your dream profession.',
    variants: [
      boss(multi('What will you do with Future Career Path? Choose all the correct answers.', ['develop your skills', 'find your ambition', 'explore your options', 'forget your plan'], [0, 1, 2], 'One of them doesn’t help your future.')),
      boss(table('A person or a thing we have in mind?', ['a person', 'an idea'], ['designer', 'ambition', 'teacher', 'passion'], [0, 1, 0, 1], 'Can you shake hands with it?', 'Word')),
      boss(mc('hard', 'This ___ is an opportunity to find your ___.', 'workshop – ambition', ['designer – workshop', 'ambition – fail', 'path – teacher'], 'First: a place where you learn. Second: something you want to become.')),
      boss(mc('hard', 'Why does the writer ask, “Are you dreaming of a bright future?”', 'to make the reader interested', ['to test the reader’s English', 'to end the advertisement', 'to give a phone number'], 'It is the first line. What does a good first line do?')),
      boss(build('hard', ['If you', 'join our workshop,', 'you', 'will discover', 'your passion.'], ['will discovers'], 'The condition comes first, and it ends with a comma.'))
    ] }
);

/* ---------- Lesson 2 · An Interview with a Scientist + going to (pp 76-77) ---------- */
IDEAS.push(
  { id: 'B51', lesson: 2, concept: 'Words: goal, talent, effort (p 76 ex 2)',
    explain: 'goal: something you want to achieve. talent: natural skill or ability. effort: trying hard to do something.',
    variants: [
      mc('easy', 'What does “goal” mean?', 'something you want to achieve', ['a dream you forget', 'a school subject', 'a type of work'], 'You work for it until you reach it.', on(pic('t_target'), T)),
      mc('easy', 'What does “talent” mean?', 'natural skill or ability', ['something you do when you’re bored', 'something you copy from others', 'a place you visit'], 'Some people sing or draw very well from a young age.', on(pic('piano'), T)),
      mc('easy', 'What does “effort” mean?', 'trying hard to do something', ['a gift from a teacher', 'help from a friend', 'writing a list of things'], 'Look at how the girl runs.', on(pic('train'), T)),
      fill('medium', 'He learned to draw without a teacher. He has a natural ___.', 'talent', ['effort', 'goal'], 'He was born with it.', pic('paint_boy')),
      fill('medium', 'Learning English well needs time and ___. You must work hard.', 'effort', ['talents', 'goals'], 'The second sentence explains it.', pic('study_hard'))
    ] },
  { id: 'B52', lesson: 2, concept: 'The form: (be) + going to + infinitive (p 77 Tip)',
    explain: 'We use (be) + going to + infinitive: I am going to, he / she / it is going to, we / you / they are going to.',
    variants: [
      fill('easy', 'I ___ going to watch a movie tonight.', 'am', ['is', 'are'], 'Which form of “be” goes with “I”?', on(pic('tickets'), T12)),
      fill('easy', 'We ___ going to buy a car next month.', 'are', ['is', 'am'], '“We” is more than one person.', T12),
      fill('easy', 'He ___ going to have a party next week.', 'is', ['are', 'am'], '“He” is one person.', T12),
      mc('medium', 'What comes after “going to”?', 'the infinitive', ['the verb with “-ing”', 'the verb with “-ed”', 'the verb with “-s”'], 'Look: “We are going to buy”. Does “buy” have an ending?'),
      build('medium', ['We', 'are going', 'to go', 'to the club', 'in the evening.'], ['is going'], 'Person, then “be”, then the verb, then the place and the time.', pic('club'))
    ] },
  { id: 'B53', lesson: 2, concept: 'When do we use going to? Plans, intentions, prediction with evidence (p 77 Tip)',
    explain: 'We use going to for future plans (We are going to buy a car next month), future intentions (I am going to watch a movie tonight) and prediction with evidence (Look at the clouds! It’s going to rain).',
    variants: [
      mc('easy', 'Look at the clouds! It’s ___.', 'going to rain', ['going to raining', 'go to rain', 'going rain'], 'Use the three parts: be + going to + infinitive.', on(pic('clouds'), T)),
      mc('easy', '“Going to” talks about ___.', 'the future', ['yesterday', 'last year', 'every day'], 'Look at the time words: tonight, next week, next month.', T),
      mc('medium', 'Look at the clouds! It’s going to rain.\nWhat is this?', 'a prediction with evidence', ['an action in the past', 'a daily habit', 'a piece of advice'], 'We can see something now, so we know what will happen.', pic('clouds')),
      mc('medium', 'We are going to buy a car next month.\nWhat is this?', 'a future plan', ['a prediction from clouds', 'a past action', 'a rule'], 'The family thought about it and chose the time.'),
      mc('medium', 'Which sentence is a prediction with evidence?', 'Look at that boy! He’s going to fall.', ['We are going to visit Luxor in May.', 'I am going to study tonight.', 'She is going to call her friend.'], 'In which one do we see something happening now?')
    ] },
  { id: 'B54', lesson: 2, concept: 'Find and correct the mistake (p 77 ex 6)',
    explain: 'He is going to watch a movie. I am going to visit my friend. Are you going to play football? We are going to visit the zoo. They aren’t going to do their homework.',
    variants: [
      mc('easy', 'He going to watch a movie.\nWhich word is missing?', 'is', ['are', 'to', 'does'], 'The form of “be” for “he”.', on(pic('tickets'), T)),
      mc('easy', 'We is going to visit the zoo.\nWhich word is wrong?', 'is', ['We', 'visit', 'zoo'], 'Does this form of “be” go with “we”?', on(pic('zoo'), T)),
      mc('medium', 'I am going visit my friend.\nWhich word is missing?', 'to', ['be', 'is', 'for'], 'It comes between “going” and the verb.', pic('visit')),
      mc('medium', 'Are you going to plays football?\nWhich word is wrong?', 'plays', ['Are', 'going', 'football'], 'The infinitive has no ending.', pic('ask_ball')),
      fill('medium', 'They ___ going to do their homework now. They are going to play.', 'aren’t', ['isn’t', 'don’t'], 'Use the negative of “are”.', pic('no_homework')),
      mc('medium', 'Which question is correct?', 'Are you going to play football?', ['Do you going to play football?', 'Are you going to playing football?', 'You are going play football?'], 'The question starts with “be”, and the verb has no ending.', pic('ask_ball'))
    ] },
  { id: 'B55', lesson: 2, concept: 'Complete with (be) + going to (p 77 ex 7)',
    explain: 'I am going to visit my uncle this weekend. Mom is going to bake delicious cookies for us. They are going to join the basketball team. Hana is going to travel to Paris next month. The twins are going to participate in the art competition.',
    variants: [
      fill('easy', 'I ___ my uncle this weekend.', 'am going to visit', ['is going to visit', 'going to visit'], 'Start with the form of “be” for “I”.', on(pic('visit'), T)),
      fill('easy', 'Mom ___ delicious cookies for us.', 'is going to bake', ['are going to bake', 'is going to baking'], 'Mom = she.', on(pic('cookies'), T)),
      fill('medium', 'They ___ the basketball team.', 'are going to join', ['is going to join', 'are going to joined'], 'Check “be” first, then the ending of the verb.', pic('basket')),
      fill('medium', 'Hana ___ to Paris next month.', 'is going to travel', ['are going to travel', 'is going travel'], 'Hana = she. Don’t forget the small word before the verb.', pic('suitcase')),
      fill('medium', 'The twins ___ in the art competition.', 'are going to participate', ['is going to participate', 'are going to participates'], 'How many people are twins?', pic('twins'))
    ] },
  { id: 'B56', lesson: 2, concept: 'Rewrite with going to (p 77 ex 8)',
    explain: 'I’m going to visit my grandmother. They are going to study medicine. We’re going to travel to Luxor. He is going to eat pizza for dinner.',
    variants: [
      mc('easy', 'I’m visiting my grandmother.\nRewrite it with “going to”.', 'I’m going to visit my grandmother.', ['I’m going to visiting my grandmother.', 'I going to visit my grandmother.', 'I’m go to visit my grandmother.'], 'Keep “I’m” and use the infinitive.'),
      mc('medium', 'They study medicine.\nRewrite it with “going to”.', 'They are going to study medicine.', ['They is going to study medicine.', 'They are going study medicine.', 'They are going to studying medicine.'], 'Add the right form of “be” first.', pic('skeleton')),
      mc('medium', 'We’ll travel to Luxor.\nRewrite it with “going to”.', 'We’re going to travel to Luxor.', ['We’ll going to travel to Luxor.', 'We’re going to travels to Luxor.', 'We going to travel to Luxor.'], '“’ll” goes away, and “be” takes its place.', pic('train_st')),
      mc('medium', 'He eats pizza for dinner.\nRewrite it with “going to”.', 'He is going to eat pizza for dinner.', ['He is going to eats pizza for dinner.', 'He are going to eat pizza for dinner.', 'He going to eat pizza for dinner.'], 'The “-s” of the verb goes away.', pic('pizza')),
      build('medium', ['They', 'are', 'going to', 'study', 'medicine.'], ['studies'], 'Person, “be”, “going to”, infinitive.', pic('skeleton'))
    ] },
  { id: 'B57', lesson: 2, concept: 'Negative and questions with going to (p 77)',
    explain: 'Negative: be + not + going to: They aren’t going to do their homework. Question: be + person + going to: Are you going to play football?',
    variants: [
      fill('easy', '___ you going to play football?', 'Are', ['Is', 'Do'], '“You” takes this form of “be”.', on(pic('ask_ball'), T)),
      fill('easy', 'She ___ going to travel this week. She is sick.', 'isn’t', ['aren’t', 'doesn’t'], 'One girl, and the meaning is negative.', T),
      mc('medium', 'Where do we put “not”?', 'after “be”', ['before “be”', 'after “to”', 'at the start of the sentence'], 'Look: “They are not going to …”.'),
      mc('medium', '“Are you going to join the team?” What is the right short answer?', 'Yes, I am.', ['Yes, I do.', 'Yes, I going.', 'Yes, I will be.'], 'The question starts with “be”, so the answer uses “be”, too.', pic('basket')),
      build('medium', ['Is', 'Hana', 'going to', 'travel', 'next month?'], ['travels'], 'A question starts with “be”.', pic('suitcase'))
    ] },
  { id: 'B58', lesson: 2, boss: true, concept: 'An Interview with a Scientist + going to (Boss)',
    explain: 'am / is / are + going to + infinitive for plans, intentions and predictions with evidence.',
    variants: [
      boss(table('Which form of “be” do we need?', ['is', 'are'], ['My brother ___ going to study.', 'My friends ___ going to travel.', 'It ___ going to rain.', 'You and Ali ___ going to play.'], [0, 1, 0, 1], 'Change each person to he, she, it, you or they.', 'Sentence')),
      boss(mc('hard', 'My sisters ___ going to ___ a cake.', 'are – make', ['is – make', 'are – making', 'is – makes'], 'How many sisters? Then: infinitive.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['I’m going to learn English.', 'She isn’t going to come.', 'Are they going to help us?', 'He is going to studies.'], [0, 1, 2], 'Look at the last word of each verb.')),
      boss(mc('hard', 'The sky is dark and the wind is strong. What is the best sentence?', 'It is going to rain.', ['It rained yesterday.', 'It is going to raining.', 'It are going to rain.'], 'It is a prediction with evidence. Check the grammar, too.')),
      boss(build('hard', ['The twins', 'aren’t', 'going to', 'participate', 'this year.'], ['isn’t'], 'Twins are two people, and “not” goes with “be”.'))
    ] }
);

/* ---------- Lesson 3 · My plan for a future career (pp 78-79) ---------- */
IDEAS.push(
  { id: 'C51', lesson: 3, concept: 'Omar and his dream (p 78, p 79 ex 2)',
    explain: 'Omar is 11 years old. He wishes to find a profession that matches his talent and makes him happy. He loves helping people, so he wants to become a doctor.',
    variants: [
      mc('easy', 'How old is Omar?', '11 years old', ['9 years old', '15 years old', '20 years old'], 'He is about your age. Read the first line of the text.', on(pic('omar_think'), T)),
      mc('easy', 'What does Omar always think about?', 'his future career', ['his new phone', 'his summer clothes', 'his football team'], 'He is not thinking about today. He is thinking about the job he will have.', on(pic('omar_think'), T)),
      fill('easy', 'Omar wishes to find a ___ that matches his talent.', 'profession', ['prize', 'game'], 'It is another word for “job”.', T),
      mc('medium', 'Why does Omar want to become a doctor?', 'because he loves helping people', ['because he likes white coats', 'because his friend told him', 'because he hates school'], 'Read the sentence with “so I want to become a doctor”. The reason comes before “so”.', pic('omar_think')),
      mc('medium', 'What is Omar’s biggest dream?', 'to help people feel better and make them smile', ['to travel to Paris', 'to win a football match', 'to build a big hospital'], 'It is about other people, not about himself.')
    ] },
  { id: 'C52', lesson: 3, concept: 'Omar’s plan: education, university, training (p 78, p 79 ex 2)',
    explain: 'Omar needs a good education. After school he will go to university to study medicine. He also needs training in hospitals to learn how to look after patients.',
    variants: [
      fill('easy', 'Omar wants to study ___ at university.', 'medicine', ['art', 'engineering'], 'What do doctors study?', T),
      mc('easy', 'Where will Omar go after school to study?', 'to university', ['to a sports club', 'to a shop', 'to a cinema'], 'It is a place for higher study.', on(pic('omar_think'), T)),
      mc('medium', 'Where will Omar do his training?', 'in hospitals', ['in restaurants', 'in factories', 'in airports'], 'Where are the patients?'),
      mc('medium', 'What will Omar learn in his training?', 'how to look after patients', ['how to sell medicine', 'how to drive a car', 'how to write stories'], 'Look at the people around the bed.', pic('training')),
      order('Put Omar’s plan in order.', ['He goes to school.', 'He studies medicine at university.', 'He trains in hospitals.', 'He becomes a good doctor.'], 'He starts with the thing he does now.', {})
    ] },
  { id: 'C53', lesson: 3, concept: 'Working hard to achieve goals (p 78, p 79 ex 2)',
    explain: 'Working hard helps Omar achieve his goals. Sometimes he feels tired of studying, but he remembers that he is working for his future.',
    variants: [
      fill('easy', 'Working hard helps Omar ___ his goals.', 'achieve', ['forget', 'read'], 'It means “reach”.', T),
      mc('easy', 'How does Omar sometimes feel when he studies?', 'tired', ['angry', 'shy', 'afraid'], 'Look at his eyes.', on(pic('omar_tired'), T)),
      mc('medium', 'What does Omar remember when he feels tired?', 'that he is working for his future', ['that he has a new game', 'that his friends are sleeping', 'that school is over'], 'It gives him the power to continue.', pic('omar_tired')),
      mc('medium', 'How can Omar reach his dream?', 'by studying well and practicing a lot', ['by waiting for luck', 'by sleeping all day', 'by buying a white coat'], 'He believes in hard work.', pic('omar_think')),
      tf('easy', 'Omar thinks the way to his dream is very short.', false, 'Read the last lines: “This is a very … way”.', T)
    ] },
  { id: 'C54', lesson: 3, concept: 'Word meanings: achieve, wish, talent, university, education (p 79 ex 3)',
    explain: 'achieve: to reach something you worked for. wish: a strong hope for something. talent: a natural ability you have. university: a place for higher study. education: learning at school or university.',
    variants: [
      term('easy', 'A place for higher study.', 'university', ['hospital', 'workshop', 'talent'], 'Students go there after they finish school.', on(pic('t_university'), T)),
      term('easy', 'A natural ability you have.', 'talent', ['training', 'wish', 'success'], 'Listen to this girl. She plays very well!', on(pic('piano'), T)),
      term('medium', 'To reach something you worked for.', 'achieve', ['wish', 'match', 'remember'], 'It is a verb. We say “… my goals”.'),
      term('medium', 'A strong hope for something.', 'wish', ['skill', 'training', 'patient'], 'You make one before you blow out the candles.'),
      match(['education', 'university', 'talent', 'achieve'], ['learning at school', 'a place for higher study', 'a natural ability', 'to reach something you worked for'], 'Find the verb first.')
    ] },
  { id: 'C55', lesson: 3, concept: 'Collocations: words that go together (p 79 Word Tip, ex 4)',
    explain: 'Collocations are words that often go together naturally: score goals, have a job, match a talent, build a machine, digital life, critical thinking. They can be verb + noun or adjective + noun.',
    variants: [
      mc('easy', 'What are “collocations”?', 'words that often go together naturally', ['words with the same meaning', 'words with opposite meanings', 'words in another language'], 'Think of “score goals”. The two words are friends.', T),
      fill('easy', 'Our team is going to ___ goals.', 'score', ['build', 'have'], 'The ball goes into the net.', on(pic('goal_ball'), T)),
      fill('easy', 'The children want to ___ a machine.', 'build', ['score', 'match'], 'They need tools and pieces.', on(pic('m_late'), T)),
      mc('medium', 'Which one is adjective + noun?', 'digital life', ['score goals', 'build a machine', 'have a job'], 'The first word must describe the second word.'),
      fill('medium', 'Think well and ask questions. You need ___ thinking.', 'critical', ['digital', 'score'], 'It is in the table with “digital life”.', pic('study_hard')),
      match(['score', 'have', 'match', 'build'], ['goals', 'a job', 'a talent', 'a machine'], 'Start with football, then with tools.')
    ] },
  { id: 'C56', lesson: 3, concept: 'Complete with the correct collocation (p 79 ex 5)',
    explain: 'I want to study hard so that I can have a good job. You need to train regularly to have the skills of teamwork and communication. I hope I can get a job that makes me happy. He chose painting because it matches his talent.',
    variants: [
      fill('easy', 'I want to study hard so that I can ___ a good job.', 'have', ['matches', 'skills'], 'After “can” we need an infinitive.', on(pic('study_hard'), T)),
      fill('easy', 'I hope I can get a job that ___ me happy.', 'makes', ['skills', 'have'], 'Look at the man’s smile. “… me happy”.', on(pic('chef'), T)),
      fill('medium', 'He chose painting because it ___ his talent.', 'matches', ['have', 'skills'], 'Painting is the right thing for him. The two go together.', pic('paint_boy')),
      fill('medium', 'You need to train regularly to have the ___ of teamwork and communication.', 'skills', ['makes', 'matches'], 'After “the” we need a noun.', pic('friends')),
      mc('medium', 'Which sentence is correct?', 'I hope to have a job that makes me happy.', ['I hope to score a job that makes me happy.', 'I hope to have a job that does me happy.', 'I hope to build a job that matches me happy.'], 'Which verb goes with “job”? Which verb goes with “me happy”?')
    ] },
  { id: 'C57', lesson: 3, boss: true, concept: 'My plan for a future career (Boss)',
    explain: 'Omar needs education, university, training and hard work to become a doctor.',
    variants: [
      boss(multi('What does Omar need to become a doctor? Choose all the correct answers.', ['a good education', 'training in hospitals', 'hard work', 'a lot of luck'], [0, 1, 2], 'One of them is not in the text.')),
      boss(table('Verb + noun or adjective + noun?', ['verb + noun', 'adj. + noun'], ['score goals', 'digital life', 'build a machine', 'critical thinking'], [0, 1, 0, 1], 'Is the first word an action?', 'Words')),
      boss(mc('hard', 'Good ___ helps you have the ___ you need for success.', 'training – skills', ['skills – trains', 'patients – talent', 'success – university'], 'First: something you do in a hospital or a club. Second: things you can do well.')),
      boss(mc('hard', 'What does Omar’s text tell us?', 'Dreams need a plan and hard work.', ['Dreams come true without study.', 'Only doctors are happy.', 'Tired students should stop.'], 'What does he do when he is tired?')),
      boss(build('hard', ['If I', 'study well,', 'I', 'will become', 'a good doctor.'], ['will became'], 'The condition comes first. After “will”: infinitive.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Dream Team, Chapter Two (pp 80-81) ---------- */
IDEAS.push(
  { id: 'D51', lesson: 4, concept: 'The problem of the team (p 80, p 81 ex 3, 5)',
    explain: 'The Water-Saving Machine started to take shape, but it did not work perfectly. Some members felt discouraged.',
    variants: [
      mc('easy', 'What is the name of the machine?', 'the Water-Saving Machine', ['the Cookie Machine', 'the Flying Machine', 'the Washing Machine'], 'The village doesn’t want to lose any water.', T),
      mc('easy', 'What was the problem that faced the team?', 'The machine didn’t work perfectly.', ['The machine was stolen.', 'They had no tools.', 'The competition was over.'], 'Read the third sentence of the story: “The machine …, but not …”.', pic('friends')),
      fill('easy', 'Some members of the team felt ___ when they faced another problem.', 'discouraged', ['excited', 'proud'], 'Look at their faces.', on(pic('m_leak'), T)),
      mc('medium', 'What does “discouraged” mean here?', 'They began to lose hope.', ['They were full of energy.', 'They were very hungry.', 'They won the competition.'], '“dis-” makes the opposite. Remember “encouraged”.'),
      mc('medium', 'The machine worked, but not perfectly.\nWhat does it mean?', 'It had some mistakes.', ['It had no mistakes.', 'It never started.', 'It was very expensive.'], '“Perfect” means “without mistakes”. Now read “not”.')
    ] },
  { id: 'D52', lesson: 4, concept: 'Sara and Omar: purpose and aspiration (p 80, p 81 ex 4)',
    explain: 'Sara reminded her friends of their purpose: not just to win the competition, but to help people. Their aspiration was to save water for their village.',
    variants: [
      mc('easy', 'What did Sara tell her friends?', 'not to lose hope', ['to go home', 'to buy a new machine', 'to stop working'], 'She gathered them and smiled.', on(pic('m_sara'), T)),
      fill('medium', 'Sara reminded her friends of their ___.', 'purpose', ['mistakes', 'homework'], 'It answers the question “Why are we doing this?”', pic('m_sara')),
      mc('medium', 'What was the main purpose of the team?', 'to help people', ['to become famous', 'to get money', 'to miss school'], 'Winning is not the most important thing for Sara.'),
      mc('medium', 'What was their aspiration?', 'to save water for their village', ['to sell water', 'to swim in the river', 'to lose the competition'], 'It is in the name of the machine.', pic('m_omar')),
      mc('medium', 'What does “aspiration” mean here?', 'a big hope or goal', ['a small problem', 'a kind of pipe', 'a funny story'], 'Omar said it when he wanted to continue.')
    ] },
  { id: 'D53', lesson: 4, concept: 'Lily finds her voice (p 80)',
    explain: 'Lily felt shy before, but now she found her voice. She said: “We can make it better if we test it again and again.”',
    variants: [
      mc('easy', 'Who felt shy before?', 'Lily', ['Sara', 'Omar', 'Karim'], 'Her name is in the title of the chapter.', on(pic('m_lily'), T)),
      mc('easy', 'Does Lily feel shy now?', 'No, she shares her idea with the team.', ['Yes, she hides behind a tree.', 'Yes, she never talks.', 'No, she left the team.'], 'Look at Lily and her friends.', pic('m_lily')),
      mc('medium', 'Lily “found her voice”.\nWhat does it mean?', 'She was brave and spoke.', ['She lost her phone.', 'She sang a song.', 'She was sick.'], 'She was quiet before.'),
      fill('medium', 'Lily: “We can make it better if we ___ it again and again.”', 'test', ['break', 'forget'], 'They want to know if the machine works well.', pic('m_lily')),
      mc('medium', 'What is the opposite of “shy”?', 'confident', ['quiet', 'tired', 'unique'], 'This person talks to others without fear.', T)
    ] },
  { id: 'D54', lesson: 4, concept: 'Teamwork and Karim’s mistake (p 80, p 81 ex 3-5)',
    explain: 'The team worked late, respected every idea and organized the work. When Karim made a mistake, no one blamed him. They helped him fix it.',
    variants: [
      fill('easy', 'When Karim made a mistake, no one ___ him.', 'blamed', ['helped', 'noticed'], 'Nobody said, “It’s your fault!”', on(pic('m_karim'), T)),
      mc('easy', 'What happened when Karim made a mistake?', 'The team helped him fix it.', ['The team laughed at him.', 'The team sent him home.', 'The team stopped working.'], 'No one said, “It’s your fault!” What do good friends do?', pic('m_late')),
      mc('medium', 'How did the team work?', 'They respected every idea.', ['Only Omar talked.', 'They didn’t share the tasks.', 'Everyone worked alone.'], 'Good teamwork needs everyone.', pic('m_late')),
      mc('medium', 'The team offered help ___.', 'when Karim made a mistake', ['when Karim won a prize', 'to lose the competition', 'before they met Karim'], 'When does a friend need help?', pic('friends')),
      fill('medium', 'They organized the work and ___ the tasks.', 'divided', ['ignored', 'lost'], 'Every member took a part of the work.')
    ] },
  { id: 'D55', lesson: 4, concept: 'The machine is ready (p 80, p 81 ex 3, 5)',
    explain: 'The machine used rainwater to water plants and clean small pathways. It wasn’t perfect, but it was unique and full of heart.',
    variants: [
      fill('easy', 'The machine used ___ to water plants.', 'rainwater', ['salty water', 'wastewater'], 'It falls from the clouds.', T),
      mc('easy', 'How was the machine useful?', 'It watered plants and cleaned small pathways.', ['It made cold drinks.', 'It washed cars and clothes.', 'It gave light at night.'], 'Read what it did with the rainwater. There are two things.', pic('m_omar')),
      mc('medium', 'The machine was “unique”.\nWhat does “unique” mean?', 'different from all others', ['the same as others', 'very old', 'very heavy'], '“Uni-” means “one”. There is only one like it.'),
      fill('medium', 'The machine wasn’t ___, but it was full of heart.', 'perfect', ['ready', 'useful'], 'It still had small mistakes.', pic('m_works')),
      mc('medium', 'What does “full of heart” mean?', 'made with love and care', ['made of red paper', 'very expensive', 'very noisy'], 'Remember how the friends worked.')
    ] },
  { id: 'D56', lesson: 4, concept: 'What were they proud of? Who said it? (pp 80-81)',
    explain: 'The team were proud of the machine and of the friendship they shared. Sara: “Our purpose isn’t just to win the competition, it’s to help people.” Lily: “We can make it better if we test it again and again.”',
    variants: [
      mc('easy', 'What was the team proud of?', 'the machine and their friendship', ['only the prize', 'the late night', 'the rain'], 'There are two things in the last lines of the story.', on(pic('m_late'), T)),
      mc('medium', 'Who said, “Our purpose isn’t just to win the competition, it’s to help people”?', 'Sara', ['Lily', 'Karim', 'Zain'], 'She gathered the team when they felt sad.'),
      mc('medium', 'Who said, “We can make it better if we test it again and again”?', 'Lily', ['Sara', 'Omar', 'Karim'], 'This person was shy before.'),
      mc('medium', 'Who said, “We have an aspiration—to save water for our village”?', 'Omar', ['Lily', 'Sara', 'Karim'], 'He nodded first, then he spoke.'),
      order('Put the story in order.', ['The machine didn’t work perfectly.', 'Sara gave them hope.', 'They tested the machine again and again.', 'The machine was ready.'], 'Start with the problem and end with the success.', {})
    ] },
  { id: 'D57', lesson: 4, boss: true, concept: 'The Dream Team, Chapter Two (Boss)',
    explain: 'The team faced a problem, supported each other, built a unique machine and shared a strong friendship.',
    variants: [
      boss(table('Who is it?', ['Sara', 'Lily', 'Karim'], ['was shy before', 'made a mistake', 'said “Let’s not lose hope.”', 'said “Test it again and again.”'], [1, 2, 0, 1], 'One gives hope, one finds her voice, and one gets help.', 'What')),
      boss(multi('What made the team succeed? Choose all the correct answers.', ['They respected every idea.', 'They helped each other.', 'They tested the machine again.', 'They blamed Karim.'], [0, 1, 2], 'One of them never happened in the story.')),
      boss(mc('hard', 'What does the story teach us?', 'Working together makes us stronger.', ['Winning is the only thing.', 'Mistakes mean we should stop.', 'Shy people have no ideas.'], 'Think of the last line of the story.')),
      boss(mc('hard', 'They felt ___ at first, but they were ___ at the end.', 'discouraged – proud', ['proud – discouraged', 'unique – shy', 'excited – sad'], 'First the problem, then the success.')),
      boss(build('hard', ['It wasn’t', 'perfect,', 'but it was', 'unique and', 'full of heart.'], ['so it was'], 'Two different ideas: use the word for contrast.'))
    ] }
);

/* ---------- Lesson 5 · My Dream Job! (pp 82-83) ---------- */
IDEAS.push(
  { id: 'E51', lesson: 5, concept: 'Target language: plans for a dream job (p 82)',
    explain: 'I am going to study engineering. I’m going to learn how to design buildings.',
    variants: [
      fill('easy', 'I am ___ study engineering.', 'going to', ['go to', 'going'], 'It is about a plan for the future.', on(pic('engineer'), T)),
      fill('easy', 'I’m going to ___ how to design buildings.', 'learn', ['learning', 'learned'], 'Use the infinitive.', on(pic('model_house'), T)),
      mc('medium', 'He is going to learn how to design buildings. What is he going to study?', 'engineering', ['medicine', 'music', 'cooking'], 'Look at the helmet and the building site.', pic('engineer')),
      build('medium', ['I', 'am going', 'to study', 'engineering.'], ['studying'], 'Person, “be going”, “to” + infinitive.', pic('model_house'))
    ] },
  { id: 'E52', lesson: 5, concept: 'The review about a vet: complete it (p 82)',
    explain: 'A vet is a doctor who treats animals. The good side is caring for sick animals. Vets need to study hard for many years. Helping animals makes a difference to them and their owners.',
    variants: [
      fill('easy', 'A vet is a doctor who ___ animals.', 'treats', ['study', 'difference'], 'He gives them medicine and makes them better.', on(pic('vet'), T)),
      fill('easy', 'Vets need to ___ hard for many years.', 'study', ['treats', 'caring'], 'After “need to” we use the infinitive.', T),
      fill('medium', 'The good side is ___ for sick animals.', 'caring', ['study', 'treats'], 'It means “looking after”, and it ends in “-ing”.', pic('vet_cat')),
      fill('medium', '___ animals makes a difference to them.', 'Helping', ['Treats', 'Study'], 'The sentence starts with an “-ing” word.', pic('vet')),
      fill('medium', 'Helping animals makes a ___ to them and their owners.', 'difference', ['caring', 'study'], 'After “a” we need a noun.', pic('girl_puppy'))
    ] },
  { id: 'E53', lesson: 5, concept: 'The review about a vet: understand it (p 82)',
    explain: 'The writer loves animals and wants to be a vet. Good sides: caring for sick animals and working with many different animals. Hard sides: animals don’t speak and vets study for many years.',
    variants: [
      mc('easy', 'Why does the writer want this job?', 'The writer loves animals.', ['The writer likes long holidays.', 'The writer wants to travel.', 'The writer doesn’t like school.'], 'The reason comes before “so I think this job is good for me”.', on(pic('vet'), T)),
      mc('medium', 'Why is it hard to help animals?', 'because they don’t speak', ['because they are always big', 'because they don’t eat', 'because they live in water'], 'A person can say, “My leg hurts.” Can a dog say it?', pic('vet')),
      mc('medium', 'Which one is a hard side of the job?', 'studying for many years', ['making animals feel better', 'working with different animals', 'helping the owners'], 'Which one takes a lot of time and effort?'),
      mc('medium', 'Which one is fun and exciting in the job?', 'working with many different animals', ['animals that don’t speak', 'studying for many years', 'seeing sick animals'], 'One day a cat, the next day a horse. It is never boring!', pic('vet_cat')),
      mc('medium', 'What does the writer hope?', 'to become a great vet one day', ['to have a pet shop', 'to work in a zoo ticket office', 'to be a famous writer'], 'Read the last sentence of the review.')
    ] },
  { id: 'E54', lesson: 5, concept: 'How to write a review (p 82 Tip)',
    explain: 'To write a review: describe what you are writing about, write the good and bad sides, and write what you think of it.',
    variants: [
      mc('easy', 'What do you do first in a review?', 'describe what you are writing about', ['write only the bad sides', 'say goodbye', 'draw a map'], 'The reader needs to know the topic.', T),
      mc('easy', 'Which sides do you write in a review?', 'the good and the bad sides', ['only the good sides', 'only the bad sides', 'no sides at all'], 'A fair review shows everything.', T),
      mc('medium', 'Which sentence gives an opinion?', 'In my opinion, this job is very important.', ['A vet is a doctor who treats animals.', 'Vets study for many years.', 'Animals don’t speak.'], 'Look for words that mean “I think”.'),
      fill('medium', 'Vets work with many animals, which is fun. ___, there are some hard sides.', 'However', ['Also', 'Because'], 'We move from the good side to the opposite side.'),
      order('Put the steps of a review in order.', ['Describe the topic.', 'Write the good and bad sides.', 'Write what you think of it.'], 'Your opinion comes after the facts.', {})
    ] },
  { id: 'E55', lesson: 5, concept: 'Apostrophe for possession (p 83)',
    explain: 'An apostrophe shows that something belongs to someone: Noha’s book. If the noun is plural and ends in “s”, add the apostrophe after the “s”: the teachers’ room.',
    variants: [
      mc('easy', 'The book belongs to Noha. This is ___.', 'Noha’s book', ['Nohas book', 'Nohas’ book', 'Noha book’s'], 'One person: add the mark, then “s”.', on(pic('noha_book'), T)),
      mc('medium', 'It is the room of many teachers. It is the ___ room.', 'teachers’', ['teacher’s', 'teachers', 'teachers’s'], 'Many people: the word already ends in “s”.', pic('teachers')),
      mc('medium', 'The girls bags are over there.\nHow do we write it for many girls?', 'The girls’ bags are over there.', ['The girl’s bags are over there.', 'The girls bag’s are over there.', 'The girls bags’ are over there.'], 'Many girls: the word already ends in “s”, so where does the mark go?', pic('girls_bags')),
      mc('medium', 'This is Amir s mobile phone.\nWhich one is correct?', 'This is Amir’s mobile phone.', ['This is Amirs mobile phone.', 'This is Amirs’ mobile phone.', 'This is Amir mobile phone’s.'], 'The phone belongs to one boy.', pic('amir_phone')),
      mc('easy', 'What does the apostrophe show in “Noha’s book”?', 'The book belongs to Noha.', ['Noha is a book.', 'There are many books.', 'Noha lost the book.'], 'It answers the question “Whose book is it?”', T)
    ] },
  { id: 'E56', lesson: 5, concept: 'Apostrophe in contractions (p 83)',
    explain: 'We use an apostrophe to make short forms: I am = I’m, He is = He’s, do not = don’t, She will = She’ll.',
    variants: [
      mc('easy', 'What is the short form of “I am”?', 'I’m', ['Im’', 'I’am', 'Iam'], 'The mark takes the place of the letter “a”.', T12),
      mc('easy', 'What is the short form of “do not”?', 'don’t', ['do’nt', 'dont’', 'don’ot'], 'The mark takes the place of the second “o”.', T12),
      mc('easy', 'What is the short form of “He is”?', 'He’s', ['Hes’', 'H’es', 'He’is'], 'The mark takes the place of the letter “i”.', T12),
      mc('medium', 'She ll come soon.\nWhich one is correct?', 'She’ll come soon.', ['Shell’ come soon.', 'She’will come soon.', 'Sh’ell come soon.'], 'She will = she + mark + ll.', pic('wait_gate')),
      mc('medium', 'In which sentence does the apostrophe make a short form?', 'He’s a good student.', ['This is Noha’s book.', 'The teachers’ room is big.', 'I like Amir’s phone.'], 'In which one can you put “is” in place of the mark and the “s”?')
    ] },
  { id: 'E57', lesson: 5, boss: true, concept: 'My Dream Job (Boss)',
    explain: 'A review describes the job, gives the good and hard sides and an opinion. The apostrophe shows possession or a short form.',
    variants: [
      boss(table('What does the apostrophe show?', ['it belongs to', 'short form'], ['Sara’s bag', 'I’m happy', 'the boys’ team', 'We don’t know'], [0, 1, 0, 1], 'Ask “Whose?” If there is an answer, it is the first one.', 'Words')),
      boss(table('Good side or hard side of a vet’s job?', ['good side', 'hard side'], ['caring for sick animals', 'animals don’t speak', 'working with different animals', 'studying for many years'], [0, 1, 0, 1], 'What does the writer say after “However”?', 'Side')),
      boss(mc('hard', 'Which sentence is correct?', 'My sister’s going to study engineering.', ['My sisters’ going to study engineering.', 'My sister’s going to studying engineering.', 'My sister going to study engineering.'], 'Here ’s = is. Then check the verb.')),
      boss(multi('What do we find in a good review? Choose all the correct answers.', ['a description of the topic', 'the good and bad sides', 'the writer’s opinion', 'only one word'], [0, 1, 2], 'Remember the three points of the Tip.')),
      boss(build('hard', ['I’m', 'going to', 'learn', 'how to', 'design buildings.'], ['learning'], 'Start with the short form of “I am”.'))
    ] }
);

/* ---------- Lesson 6 · Team-Project Roundtable + Assessment Corner (pp 84-85) ---------- */
IDEAS.push(
  { id: 'F51', lesson: 6, concept: 'My Dream Job mind map (p 84)',
    explain: 'Write your dream job in the center. Draw branches for Plans, Predictions/Wants, Skills and Talents, and Ambitions. Write at least three sentences with “going to”.',
    variants: [
      mc('easy', 'Where do you write your dream job in the mind map?', 'in the center of the page', ['at the bottom', 'on the back', 'in a corner'], 'All the branches start from it.', T),
      mc('easy', 'How many sentences with “going to” do you write?', 'at least three', ['only one', 'at least twenty', 'none'], 'It is more than two.', T),
      mc('medium', '“I am good at biology.” Which branch is it?', 'Skills and Talents', ['Plans', 'Ambitions', 'Predictions/Wants'], 'It tells us what the student can do well.'),
      mc('medium', '“I am going to study animal science.” Which branch is it?', 'Plans', ['Skills and Talents', 'Ambitions', 'Predictions/Wants'], 'Look at the grammar: when do we use “going to”?'),
      mc('medium', '“I want to help animals.” Which branch is it?', 'Ambitions', ['Skills and Talents', 'Plans'], 'It is the big thing the student wants to do in life.', pic('girl_puppy'))
    ] },
  { id: 'F52', lesson: 6, concept: 'Assessment: vocabulary (p 85 section A)',
    explain: 'I have a strong ambition to become a doctor. She has a special talent for music. It’s important to make a good plan for your future. You will succeed if you work hard and stay focused.',
    variants: [
      fill('easy', 'She has a special ___ for music.', 'talent', ['career', 'plan'], 'She plays very well. It is a natural ability.', on(pic('piano'), T)),
      fill('easy', 'It’s important to make a good ___ for your future.', 'plan', ['talent', 'succeed'], 'You write the steps one after another.', on(pic('plan'), T)),
      fill('medium', 'I have a strong ___ to become a doctor.', 'ambition', ['succeed', 'career'], 'It is something you want very much.', pic('dream_doc')),
      fill('medium', 'You will ___ if you work hard and stay focused.', 'succeed', ['career', 'ambition'], 'After “will” we need a verb.', pic('t_gradcap'))
    ] },
  { id: 'F53', lesson: 6, concept: 'Assessment: the dialog of Ali and Sara (p 85 section B)',
    explain: 'Sara is going to be a doctor. It’s her dream job. “How are you going to achieve your future goal?” “What is your dream job?” Ali is going to be an engineer. “We’re going to work hard to reach our goals.”',
    variants: [
      fill('easy', 'Sara: “I’m going to be a doctor. It’s my dream ___.”', 'job', ['jobs', 'school'], 'A doctor is an example of it.', on(pic('ali_sara'), T)),
      fill('medium', 'Ali: “___ are you going to achieve your future goal?”\nSara: “I’m going to study hard.”', 'How', ['Who', 'Where'], 'Sara answers with the way to do it.', pic('ali_sara')),
      fill('medium', 'Sara: “What ___ your dream job?”\nAli: “I’m going to be an engineer.”', 'is', ['are', 'do'], '“Your dream job” is one thing.', pic('ali_sara')),
      fill('medium', 'Sara: “We’re going to stay positive to reach our ___.”', 'goals', ['talent', 'problems'], 'They are the things we want to achieve.', pic('t_target'))
    ] },
  { id: 'F54', lesson: 6, concept: 'Ali’s and Sara’s plans (p 85 section B)',
    explain: 'Sara is going to study hard, read more about science and keep practicing every day. Ali is going to improve his math skills and learn new things. They are going to help and encourage each other.',
    variants: [
      mc('easy', 'What is Ali going to be?', 'an engineer', ['a doctor', 'a vet', 'a teacher'], 'He is going to improve his math skills.', T),
      mc('medium', 'What is Sara going to read more about?', 'science', ['football', 'cooking', 'fashion'], 'She wants to be a doctor. Which school subject helps her?', pic('ali_sara')),
      mc('medium', 'What is Ali going to improve?', 'his math skills', ['his handwriting', 'his singing', 'his running'], 'Engineers use numbers every day.'),
      mc('medium', 'What are Ali and Sara going to do together?', 'help and encourage each other', ['buy a new house', 'forget their goals', 'study music'], 'Good friends do this.', pic('ali_sara'))
    ] },
  { id: 'F55', lesson: 6, concept: 'Looking back at the unit: dreams need plans (pp 74-84)',
    explain: 'To reach your dream: know your talent, make a plan, work hard, and don’t lose hope.',
    variants: [
      mc('easy', 'Which question asks about your plan?', 'What are you going to do to reach this goal?', ['Who is your best friend?', 'What did you eat yesterday?', 'Where is your bag?'], 'Look for the grammar of the unit.', T),
      mc('medium', 'What do Omar’s text and the story of the Dream Team both teach us?', 'Work hard and don’t give up.', ['Work alone.', 'Choose the easy way.', 'Stop when you are tired.'], 'Omar was tired and the machine had a problem. What did they do?'),
      mc('medium', 'You want to be a designer. What is a good first step?', 'practice drawing every day', ['wait for ten years', 'throw away your pencils', 'hide your ideas'], 'Which one develops the skill you need?', pic('designer')),
      mc('medium', 'Who treats animals?', 'a vet', ['a designer', 'an engineer', 'a teacher'], 'It is a short word with three letters.', on(pic('vet_three'), T))
    ] },
  { id: 'F56', lesson: 6, boss: true, concept: 'Unit check: Future Dreams (Boss)',
    explain: 'Words: ambition, talent, effort, plan, succeed. Grammar: (be) + going to + infinitive.',
    variants: [
      boss(table('Match each person to the job.', ['doctor', 'engineer', 'vet'], ['Hana treats sick cats.', 'Ali designs buildings.', 'Sara helps patients in a hospital.', 'Adel looks after farm animals.'], [2, 1, 0, 2], 'Look at the last words of each sentence.', 'Person')),
      boss(mc('hard', 'She has a ___ for drawing, so she ___ going to be a designer.', 'talent – is', ['talent – are', 'succeed – is', 'plans – am'], 'First: a noun for a natural ability. Second: “she”.')),
      boss(multi('Which are good steps to achieve a goal? Choose all the correct answers.', ['make a plan', 'develop your skills', 'work hard', 'lose hope'], [0, 1, 2], 'Sara said, “Let’s not …”.')),
      boss(mc('hard', 'Which sentence is correct?', 'My friends are going to help me succeed.', ['My friends is going to help me succeed.', 'My friends are going to helping me succeed.', 'My friend’s are going to help me succeed.'], 'Check three things: the noun, “be” and the verb.')),
      boss(build('hard', ['We’re', 'going to', 'work hard', 'to reach', 'our goals.'], ['reaching'], 'Start with the short form of “We are”.'))
    ] }
);

window.IDEAS = IDEAS;
})();
