/* English · Prep 3 · Term 1 · Unit 3 "Artificial Intelligence" · ministry book "English, Preparatory Schools, Year Three, Term 1" (Student's Book), 2026/2027 (book pages 41-54)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Artificial Intelligence (pp 42-43) · 2 AI Technology: the future simple passive (pp 44-45) · 3 A Robot Teacher (pp 46-47)
            4 Story Time: The School Garden Project, Chapter Three "Facing Problems with Determination" (pp 48-49) · 5 Let's Talk (pp 50-51) · 6 Smart Robots: an email (p 52) + Assessment Corner (p 53);
            p 41 (learning outcomes) and p 54 (Self-Reflection) are not asked. Review 1 (pp 55-58) is not asked: it waits until every unit of the term is live.
   Idea letters (one per lesson): M, N, O, P, Q, R.  Boss ideas: M6, N7, O6, P6, Q6, R6.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · distractors = real slips · no "correct the underlined word".
   Pictures: english/assets/p3a_*.webp (generated, job ep3u3 on branch images) and earlier pictures of Prep 3; fig 'photo', tap grid 'ai6'. Robots have no face and no eyes.
   Review notes (the book prints no answer key):
   - Listening is not asked: p 44 ex 3 and ex 4 are QR audio with no printed text. The three words of ex 2 (innovation, compose, creative) are asked, because the book prints the words and their meanings.
   - Open tasks are not asked: p 42 ex 1, p 43 ex 5, p 44 ex 1, p 45 ex 5, p 46 ex 1, p 47 questions 6-7 and ex 4, p 48 ex 1, p 49 ex 6, p 50 warm-up and ex 2 question 4, p 52 Your task, p 53 ex 3.
   - p 45 ex 8 (find and correct the mistake) is asked as "which sentence is correct?" and as a gap.
   - p 45 ex 6 number 5: "Father is going to fix / is fixing his car tomorrow" is also good English, so neither is ever a wrong option.
   - p 51: "it ___ (improve) a lot" can take the active "will improve" or the passive "will be improved", so it is not asked.
   - p 49 ex 4 number 1: the text says that Zeina showed initiative (asking for donations) and determination (not giving up); only "initiative" is in the book's options, and "determination" is never a wrong option for it. */
(function () {
window.CHAPTER = { id: 'ep3u3', title: 'Artificial Intelligence' };
const LAB = {
  vacuum: 'A round machine on a carpet', dog: 'A boy and a machine with four legs in a park', factory: 'A machine arm and bottles in a factory', hospital: 'A robot with a tray beside a man in bed', surgery: 'Two people in green gowns in a hospital room',
  car: 'A white car in a street', drone: 'A flying machine with a box near a house', sad_boy: 'A boy on a sofa and a robot', engineers: 'Two men with a laptop and a robot', shop: 'A man in front of a shop window with a robot',
  compose: 'A boy at a piano with a laptop', exam_check: 'A teacher with a pile of papers', essays: 'A teacher giving a paper to a boy', fix_car: 'A man beside a car with an open hood', engineer: 'A man with a helmet beside a big machine',
  event: 'Students walking into a hall with paper flags', clean_room: 'A bedroom with clothes on the floor', lunch: 'A table with food and plates', post_letter: 'A hand with an envelope beside a red box', manager: 'A man typing at an office desk',
  sara_door: 'A girl at a classroom door', confused: 'Students at their desks', sara_tablet: 'A girl writing at a desk with a tablet', nader_math: 'A boy with a tablet', homework: 'A robot with a notebook and a boy', tired: 'A girl at her desk in a classroom', teacher_back: 'A man and students in a classroom',
  donations: 'A girl with a wooden box talking to a shopkeeper', rain_garden: 'Rain on a school garden', amal_upset: 'Two girls in a muddy garden', plant_book: 'Two girls with a big book', watering: 'Garden boxes with thin pipes', proud_garden: 'Four girls in front of a garden',
  eman_ali: 'A girl and a boy talking in a corridor', home_robot: 'A robot in a kitchen', control: 'A man with a remote control and a robot', future_class: 'A classroom with a teacher and a robot', safe_laptop: 'A laptop with a padlock', medicines: 'Bottles on a laboratory table',
  nader_email: 'A boy typing on a laptop', nader_airport: 'A boy with a suitcase', rules: 'Men around a meeting table'
};
const P = (src, label) => ({ fig: 'photo', pic: { src: [].concat(src), label } });
const pic = f => P('p3a_' + f, LAB[f]);
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 };
const plus = (a, b) => Object.assign({}, a, b);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q: 'True or false? ' + q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, answer, hint) => ({ type: 'tap', diagram: 'ai6', mode: 'timed', seconds: 15, level: 'easy', q, answer, hint });
const match = (left, right, hint, q) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
/* the right sequence is written first to last; the page gets it mixed */
const order = (mode, level, q, seq, hint) => ({ type: 'order', mode, level, q, items: [seq[1], seq[3], seq[0], seq[2]], answer: [2, 0, 3, 1], hint });
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });
const IDEAS = [];

/* ---------- Lesson 1 · Artificial Intelligence (pp 42-43) ---------- */
IDEAS.push(
  { id: 'M1', lesson: 1, concept: 'Words: tasks, humans, emotions (p 43 ex 4)',
    explain: 'tasks: jobs or actions that need to be done. humans: people; men, women, and children. emotions: feelings like happiness, sadness, anger, or fear.',
    variants: [
      term('easy', 'Feelings like happiness, sadness, anger, or fear.', 'emotions', ['tasks', 'limits', 'orders'], 'A robot can’t truly understand them.', plus(pic('sad_boy'), T)),
      term('easy', 'Jobs or actions that need to be done.', 'tasks', ['emotions', 'humans', 'limits'], 'A robot is a machine that can move and do them.', T),
      term('easy', 'People; men, women, and children.', 'humans', ['robots', 'machines', 'tasks'], 'You are one of them.', T12),
      fill('medium', 'Happiness and fear are ___.', 'emotions', ['tasks', 'decisions'], 'You feel them inside you.'),
      fill('medium', 'Robots often need ___ to help or program them.', 'humans', ['emotions', 'bottles'], 'Who writes the programs?', pic('engineers'))
    ] },
  { id: 'M2', lesson: 1, concept: 'Words: advanced, behavior, limit (p 43 ex 4)',
    explain: 'advanced: very modern, developed, or complex; not basic. behavior: the way someone or something acts or responds. limit: the point where something stops or cannot go further.',
    variants: [
      term('easy', 'Very modern, developed, or complex; not basic.', 'advanced', ['simple', 'expensive', 'shiny'], 'Robot dogs that walk and run are like this.', T),
      term('easy', 'The way someone or something acts or responds.', 'behavior', ['emotion', 'decision', 'task'], 'With AI, a robot can learn from actions and change it.', T),
      term('medium', 'The point where something stops or cannot go further.', 'limit', ['task', 'order', 'field'], 'On a road, a sign shows the speed ___.'),
      mc('medium', 'What is the opposite of “advanced”?', 'basic', ['modern', 'complex', 'smart'], 'The definition in the book says “not …”.', T12),
      match(['tasks', 'behavior', 'advanced', 'limit'], ['jobs that need to be done', 'the way someone acts', 'very modern or complex', 'the point where something stops'], 'Only one of the four words is an adjective.')
    ] },
  { id: 'M3', lesson: 1, concept: 'Reading: a robot and AI are different (p 42 ex 2, p 43 ex 3)',
    explain: 'Many people think robots and AI are the same, but they are different. A robot is a machine that can move and do tasks. AI is the “brain” that can go inside a robot: it allows the robot to make decisions, learn from actions, and change its behavior.',
    variants: [
      tf('easy', 'Robots and Artificial Intelligence are the same.', false, 'Read the first sentence of the text to the end.', T),
      mc('easy', 'What is a robot?', 'a machine that can move and do tasks', ['a brain that makes decisions', 'a person who works in a factory', 'a program that has real feelings'], 'You can see and touch it.'),
      fill('easy', 'AI is the “___” that can go inside a robot.', 'brain', ['hand', 'battery'], 'It is the part of the body that thinks.', T),
      mc('medium', 'What is the difference between a robot and AI?', 'A robot is a machine; AI is the “brain” inside it.', ['A robot is the “brain”; AI is a moving machine.', 'A robot is smart; AI can only follow basic orders.', 'A robot is new; AI is a very old factory machine.'], 'Which one moves, and which one thinks?'),
      mc('medium', 'What can a robot do without AI?', 'only follow basic orders', ['learn from its actions', 'make its own decisions', 'change its behavior'], 'Read the last sentence of the second paragraph.', pic('factory'))
    ] },
  { id: 'M4', lesson: 1, concept: 'Reading: examples of robots (p 42 ex 2, p 43 ex 3)',
    explain: 'A machine in a factory that puts bottles in a box is a very simple robot. Robot dogs can walk, run, and play with people. A robot vacuum cleaner with AI can learn the shape of your room. In hospitals, robots bring medicine or help during surgery. In schools, they help students learn new languages or solve math problems.',
    variants: [
      tap('Tap the robot that can learn the shape of your room.', 'aiVac', 'It works on the floor of your house.'),
      tap('Tap the robot that can walk, run, and play with people.', 'aiDog', 'It has four legs.'),
      mc('easy', 'What does the simple machine in the factory do?', 'It puts bottles in a box.', ['It plays with people.', 'It learns new languages.', 'It cleans the rooms.'], 'Look at the first paragraph of the text.', plus(pic('factory'), T)),
      mc('medium', 'How can robots with AI help in hospitals?', 'by bringing medicine to patients', ['by feeling sad with patients', 'by playing music to doctors', 'by building new hospitals'], 'Read the third paragraph.', P('p3a_surgery', LAB.surgery)),
      mc('medium', 'How can robots help students in schools?', 'by solving math problems with them', ['by doing surgery on them', 'by putting their books in boxes', 'by choosing their friends'], 'The text gives two examples: languages and …')
    ] },
  { id: 'M5', lesson: 1, concept: 'Reading: limits and the main idea (p 42 ex 2, p 43 ex 3)',
    explain: 'Robots and AI have limits: they can’t truly understand emotions, they often need humans to help or program them, and making smart robots can be very expensive. Not all AI is in robots, and not all robots are smart.',
    variants: [
      tf('easy', 'Robots can truly understand emotions.', false, 'Read the sentence after “robots and AI have limits”.', plus(pic('sad_boy'), T)),
      mc('easy', 'Making smart robots can be very ___.', 'expensive', ['cheap', 'boring'], 'The man in the picture looks at his wallet.', pic('shop')),
      mc('medium', 'Which of these is a limit of robots and AI?', 'They often need humans to program them.', ['They can bring medicine to patients.', 'They can help students with languages.', 'They can clean a room better each time.'], 'Three of the sentences tell you what robots can do.', pic('engineers')),
      tf('medium', 'All robots are smart.', false, 'Read the last sentence of the text.'),
      mc('medium', 'What is the main idea of the text?', 'AI and robots are different; they help us, but they have limits.', ['Robots will soon do all the work of doctors and teachers.', 'A robot vacuum cleaner is the best machine for every house.', 'All machines in factories can think and feel like people.'], 'Choose the sentence that covers all the paragraphs, not one example.')
    ] },
  { id: 'M6', lesson: 1, boss: true, concept: 'Artificial Intelligence (Boss)',
    explain: 'AI allows a robot to make decisions, learn from actions, and change its behavior. Without AI, a robot can only follow basic orders. Robots and AI have limits.',
    variants: [
      multi('What does AI allow a robot to do? Choose all the correct answers.', ['make decisions', 'learn from actions', 'change its behavior', 'truly understand emotions'], [0, 1, 2], 'One of them is a limit of AI.'),
      table('Is it a benefit or a limit of robots and AI?', ['benefit', 'limit'], ['They can help during surgery.', 'They can’t truly understand emotions.', 'They help students learn languages.', 'Smart robots can be very expensive.'], [0, 1, 0, 1], 'A benefit is a good thing; a limit is a point where it stops.'),
      boss(mc('hard', 'A machine cleans your room in the same way every day and never gets better. What does it need?', 'AI', ['more emotions', 'a bigger room', 'more bottles'], 'It can’t learn. What is the “brain” of a robot?', pic('vacuum'))),
      boss(build('hard', ['Not all AI', 'is in robots,', 'and not all robots', 'are smart.'], ['is smart.'], 'Two short sentences are joined by “and”. Start with AI.')),
      boss(mc('hard', 'Which sentence is true according to the text?', 'A machine can be a robot even if it isn’t smart.', ['A machine is a robot only if it has AI inside it.', 'AI is always found inside a machine that can move.', 'A smart robot never needs any help from humans.'], 'Think of the machine that puts bottles in a box.'))
    ] }
);

/* ---------- Lesson 2 · AI Technology (pp 44-45) ---------- */
IDEAS.push(
  { id: 'N1', lesson: 2, concept: 'Words: innovation, compose, creative (p 44 ex 2)',
    explain: 'innovation: invention and improvement. compose: create or produce. creative: producing or using unusual ideas.',
    variants: [
      term('easy', 'Create or produce.', 'compose', ['check', 'protect', 'replace'], 'You can do it with music.', plus(pic('compose'), T)),
      term('easy', 'Producing or using unusual ideas.', 'creative', ['confused', 'basic', 'honest'], 'It is an adjective for a person with new ideas.', T),
      term('medium', 'Invention and improvement.', 'innovation', ['emotion', 'donation', 'connection'], 'It is a noun; it has the idea of something new.'),
      fill('medium', 'My brother is very ___. He always has unusual ideas.', 'creative', ['create', 'creation'], 'After “very” use an adjective.'),
      match(['innovation', 'compose', 'creative'], ['invention and improvement', 'create or produce', 'producing or using unusual ideas'], 'One is a noun, one is a verb and one is an adjective.')
    ] },
  { id: 'N2', lesson: 2, concept: 'The future simple passive: meaning and form (p 45 Tip)',
    explain: 'The future simple passive describes actions that will be done in the future: will be + past participle. Active: We will finish this project next Friday. Passive: This project will be finished next Friday.',
    variants: [
      mc('easy', 'What does the future simple passive describe?', 'actions that will be done in the future', ['actions that were done yesterday', 'actions that we do every day', 'actions that are happening now'], 'The name of the tense tells you the time.', T),
      mc('easy', 'How do we form the future simple passive?', 'will + be + past participle', ['will + past participle', 'will + be + verb + -ing', 'was + past participle'], 'Look at the model: “This project will be finished”.', T),
      fill('easy', 'This project will ___ finished next Friday.', 'be', ['is', 'been'], 'After “will” use the infinitive.', plus(P('p3i_science_proj', 'Two children with a model house'), T12)),
      mc('medium', 'Which sentence is passive?', 'This project will be finished next Friday.', ['We will finish this project next Friday.', 'We will be at school next Friday.', 'We finished this project last Friday.'], 'In the passive, the subject doesn’t do the action.'),
      fill('medium', 'The exam papers will be ___ tomorrow.', 'checked', ['check', 'checking'], 'After “will be” in the passive use the past participle.', pic('exam_check'))
    ] },
  { id: 'N3', lesson: 2, concept: 'Complete with the correct form (p 45 ex 6)',
    explain: 'The exam papers will be checked by the teacher. Our essays will be returned next week. We will use driverless cars. The homework will be corrected. Father will fix his car tomorrow.',
    variants: [
      mc('easy', 'The exam papers will ___ (check) by the teacher.', 'be checked', ['check', 'be checking'], 'Do the papers check, or does the teacher check them?', plus(pic('exam_check'), T)),
      mc('easy', 'We will ___ (use) driverless cars.', 'use', ['used', 'be used'], '“We” do the action, so the sentence is active.', pic('car')),
      mc('medium', 'Our essays will ___ (return) next week.', 'be returned', ['returned', 'be returning'], 'The essays don’t walk home alone! Somebody gives them back.', pic('essays')),
      mc('medium', 'The homework ___ (correct).', 'will be corrected', ['will correct', 'will corrected', 'will be correcting'], 'The homework doesn’t do the action. You need three words.'),
      mc('medium', 'Father ___ (fix) his car tomorrow.', 'will fix', ['will be fixed', 'will fixed', 'fixed'], 'Who does the action? Father. Is the sentence active or passive?', pic('fix_car'))
    ] },
  { id: 'N4', lesson: 2, concept: 'Form sentences in the future simple passive (p 45 ex 7)',
    explain: 'The problem will be solved by the engineer. All students will be invited to the event. The room will be cleaned by my sister. Lunch will be served at 1 p.m.',
    variants: [
      build('easy', ['Lunch', 'will be', 'served', 'at 1 p.m.'], ['serve'], 'Start with the food and end with the time.', pic('lunch')),
      mc('medium', 'problem / will / solved / the engineer', 'The problem will be solved by the engineer.', ['The problem will solve by the engineer.', 'The problem will be solved the engineer.', 'The problem will be solving by the engineer.'], 'You need “be” before the verb, and “by” before the person.', pic('engineer')),
      build('medium', ['All students', 'will be', 'invited', 'to the event.'], ['invite'], 'Start with the people who get the invitation.', pic('event')),
      build('medium', ['The room', 'will be cleaned', 'by', 'my sister.'], ['with'], 'The person who does the action comes last.', pic('clean_room')),
      mc('medium', 'all students / invite / to / the event', 'All students will be invited to the event.', ['All students will invited to the event.', 'All students will be invite to the event.', 'All students will be inviting to the event.'], 'Check two places: the word after “will”, and the form of the verb.')
    ] },
  { id: 'N5', lesson: 2, concept: 'Find the correct sentence (p 45 ex 8)',
    explain: 'The test will be corrected by the teacher. The letter will be sent next week. The report will be prepared by the manager.',
    variants: [
      fill('easy', 'The letter will be ___ next week.', 'sent', ['send', 'sending'], 'It is an irregular verb: say its third form.', plus(pic('post_letter'), T)),
      mc('easy', 'The report will be ___ by the manager.', 'prepared', ['preparing', 'prepare', 'prepares'], 'The word “by” tells you that the sentence is passive.', pic('manager')),
      mc('medium', 'Which sentence is correct?', 'The test will be corrected by the teacher.', ['The test will corrected by the teacher.', 'The test will be correct by the teacher.', 'The test will be correcting by the teacher.'], 'Count: will + one small word + past participle.'),
      mc('medium', '“The letter will be send next week.” Which word is wrong?', 'send', ['will', 'be', 'week'], 'Look at the form of the main verb.'),
      mc('medium', '“The test will corrected by the teacher.” Which word is missing?', 'be', ['is', 'been', 'have'], 'It comes between “will” and the past participle.', T12)
    ] },
  { id: 'N6', lesson: 2, concept: 'From active to passive (p 45 Tip)',
    explain: 'The object of the active sentence becomes the subject of the passive sentence: We will finish this project next Friday. → This project will be finished next Friday.',
    variants: [
      mc('easy', 'In “We will finish this project next Friday”, which words start the passive sentence?', 'This project', ['We', 'Next', 'Finish'], 'What will be finished?', T),
      mc('medium', 'My sister will clean the room. (passive)', 'The room will be cleaned by my sister.', ['My sister will be cleaned by the room.', 'The room will clean my sister.', 'The room was cleaned by my sister.'], 'Start with the thing, keep the future, and end with the person.', pic('clean_room')),
      mc('medium', 'The engineer will solve the problem. (passive)', 'The problem will be solved by the engineer.', ['The problem is solved by the engineer.', 'The problem will be solve by the engineer.', 'The engineer will be solved by the problem.'], 'Keep the same time: the future.', pic('engineer')),
      mc('medium', 'The report will be prepared by the manager. (active)', 'The manager will prepare the report.', ['The manager will be prepared the report.', 'The manager prepared the report.', 'The report will prepare the manager.'], 'Now the person comes first and does the action.', pic('manager')),
      build('medium', ['This project', 'will be', 'finished', 'next Friday.'], ['finish'], 'Start with the thing, and end with the time.', P('p3i_science_proj', 'Two children with a model house'))
    ] },
  { id: 'N7', lesson: 2, boss: true, concept: 'The future simple passive (Boss)',
    explain: 'Active: subject + will + infinitive. Passive: subject + will be + past participle (+ by …). Ask: does the subject do the action?',
    variants: [
      table('Is the sentence correct or wrong?', ['correct', 'wrong'], ['The letter will be sent next week.', 'The test will corrected by the teacher.', 'Lunch will be served at 1 p.m.', 'The report will be preparing by the manager.'], [0, 1, 0, 1], 'Look for “be” and for the past participle.'),
      boss(mc('hard', 'We ___ driverless cars, and the cars ___ by computers.', 'will use … will be driven', ['will be used … will drive', 'will use … will drive', 'will be used … will be driven'], 'Ask of each subject: does it do the action?', pic('car'))),
      multi('Which sentences are in the future simple passive? Choose all the correct answers.', ['The homework will be corrected.', 'Our essays will be returned next week.', 'All students will be invited to the event.', 'Father will fix his car tomorrow.'], [0, 1, 2], 'In one sentence the subject does the action.'),
      boss(build('hard', ['The exam papers', 'will be checked', 'by the teacher', 'tomorrow.'], ['will check'], 'The time word is at the end.')),
      boss(mc('hard', 'Which question is correct?', 'Will the problem be solved by the engineer?', ['Will the problem solved by the engineer?', 'Will be the problem solved by the engineer?', 'Will the problem be solve by the engineer?'], 'In a question only “will” moves to the front.'))
    ] }
);

/* ---------- Lesson 3 · A Robot Teacher (pp 46-47) ---------- */
IDEAS.push(
  { id: 'O1', lesson: 3, concept: 'Words: customize, connection, instantly, confused, notice (p 47 ex 3)',
    explain: 'customize: to change something to make it the way you want. connection: a link between people, things or ideas. instantly: without any delay. confused: feeling unsure or puzzled. notice: to see or become aware of something.',
    variants: [
      term('easy', 'Feeling unsure or puzzled.', 'confused', ['proud', 'shiny', 'honest'], 'The students felt like this when the robot spoke to them.', plus(pic('confused'), T)),
      term('easy', 'Without any delay.', 'instantly', ['slowly', 'completely', 'carefully'], 'It is an adverb: nobody had to wait.', T),
      term('medium', 'To see or become aware of something.', 'notice', ['replace', 'customize', 'explain'], 'The robot didn’t do this when students felt sad.'),
      term('medium', 'A link between people, things or ideas.', 'connection', ['innovation', 'donation', 'behavior'], 'It is a noun, and it ends in “-ion”. A real teacher has it with students.'),
      match(['customize', 'connection', 'instantly', 'notice'], ['to change something to the way you want', 'a link between people or ideas', 'without any delay', 'to become aware of something'], 'Find the noun and the adverb first; then you have two verbs.')
    ] },
  { id: 'O2', lesson: 3, concept: 'Words in use: surprising, shiny, feedback, customized (p 46 ex 2)',
    explain: 'Sara saw something surprising: a shiny robot at the front of the room. The lessons will be customized for each student. All homework was checked instantly, and no one had to wait long for feedback.',
    variants: [
      mc('easy', 'Sara saw something ___ in the classroom.', 'surprising', ['ordinary', 'dangerous', 'normal'], 'Look at her eyes in the picture.', plus(pic('sara_door'), T)),
      fill('easy', 'The robot’s metal body was clean and bright. It was ___.', 'shiny', ['rainy', 'confused'], 'Light comes back from it, like a new coin.', T),
      fill('medium', 'The teacher read my essay and gave me useful ___.', 'feedback', ['homework', 'delay'], 'It tells you what is good and what you can make better.', pic('essays')),
      mc('medium', '“Your lessons will be customized just for you” means that ___.', 'each student will get what he or she needs', ['all students will have the same lesson', 'the lessons will be longer than before', 'there will be no lessons this week'], 'Think of the words “in a special way”.'),
      fill('medium', 'The app answered me ___. I didn’t wait at all.', 'instantly', ['instant', 'surprising'], 'You need an adverb to describe the verb “answered”.')
    ] },
  { id: 'O3', lesson: 3, concept: 'Reading: the first day with the robot (p 46, p 47 question 4)',
    explain: 'One rainy morning, Sara walked into her classroom. Her teacher wasn’t there. A shiny robot stood at the front of the room and said that it would be their AI teacher that week. The students were confused.',
    variants: [
      mc('easy', 'What was the weather like that morning?', 'It was rainy.', ['It was sunny.', 'It was snowy.', 'It was windy.'], 'Read the first three words of the story.', T),
      mc('easy', 'Who stood at the front of the room?', 'a robot teacher', ['Sara’s teacher', 'Nader', 'a new student'], 'It said: “Good morning, students.”', T),
      mc('medium', 'Why were the students confused?', 'They found a robot instead of their teacher.', ['They had a very difficult math exam.', 'They came to the wrong classroom.', 'They lost all their homework in the rain.'], 'What was different in the classroom that morning?', pic('confused')),
      mc('medium', 'How long will the robot be their teacher?', 'for a week', ['for a day', 'for a month', 'for a year'], 'Read what the robot says about itself.'),
      fill('medium', 'Her teacher wasn’t there. ___, a robot stood at the front of the room.', 'Instead', ['Because', 'Although'], 'The word means “in the place of somebody or something”.')
    ] },
  { id: 'O4', lesson: 3, concept: 'Reading: how the robot helped (p 46)',
    explain: 'The robot teacher knew what each student needed. It gave Sara extra grammar practice, and Nader was given fun math games. All homework was checked instantly.',
    variants: [
      mc('easy', 'What did the robot give Sara?', 'extra grammar practice', ['fun math games', 'a new tablet', 'a long story'], 'Read the paragraph that begins “The robot teacher knew”.', plus(pic('sara_tablet'), T)),
      mc('easy', 'What was Nader given?', 'fun math games', ['extra grammar practice', 'a science project', 'a robot dog'], 'He enjoyed working with numbers.', plus(pic('nader_math'), T)),
      tf('medium', 'The students waited a long time for feedback.', false, 'How was all homework checked?', pic('homework')),
      mc('medium', 'Why did the robot give Sara and Nader different work?', 'because it knew what each student needed', ['because it didn’t know their names', 'because Nader didn’t do his homework', 'because Sara asked for a different teacher'], 'Read the sentence before “It gave Sara …”.'),
      fill('medium', '“You will be ___ so much by Friday,” the robot teacher said.', 'taught', ['teach', 'teaching'], 'It is the passive: use the third form of “teach”.')
    ] },
  { id: 'O5', lesson: 3, concept: 'Reading: what the students missed and learned (p 46, p 47 questions 2, 3 and 5)',
    explain: 'After a few days, Sara missed her real teacher. The robot didn’t smile or notice when students felt tired or sad. Technology can help, but it cannot replace the care and connection of a real teacher.',
    variants: [
      mc('easy', 'Sara and her classmates ___ their real teacher.', 'missed', ['lost', 'hated', 'congratulated'], 'They wanted to see their teacher again.', T),
      mc('easy', 'We understand from the story that AI can’t ___ humans.', 'replace', ['benefit', 'help', 'wait'], 'It can’t take their place.', T),
      mc('medium', 'What didn’t the robot teacher do?', 'It didn’t smile.', ['It didn’t check the homework.', 'It didn’t give Nader any games.', 'It didn’t help the students.'], 'Read the sentence that begins “The robot teacher was helpful, but”.', pic('tired')),
      mc('medium', 'What is the difference between technology and humans?', 'Humans care about others; technology doesn’t.', ['Technology gets tired; humans don’t.', 'Humans work instantly; technology is slow.', 'Technology has feelings; humans don’t.'], 'Think of what the robot didn’t notice.'),
      tf('medium', 'When their human teacher returned, everyone had improved.', true, 'Read the sentence that begins “By the time”.', pic('teacher_back'))
    ] },
  { id: 'O6', lesson: 3, boss: true, concept: 'A Robot Teacher (Boss)',
    explain: 'In the future, AI will be used in many classrooms, but it will not replace real teachers completely.',
    variants: [
      order('boss', 'hard', 'Put the events of the story in order.', ['Sara found a robot at the front of the room.', 'The robot gave each student special practice.', 'Sara missed her real teacher.', 'The human teacher returned.'], 'Look for: one rainy morning, then the lessons, then “after a few days”, then “by the time”.'),
      table('Who is it: the robot teacher or a real teacher?', ['robot', 'real'], ['checked all homework instantly', 'gives care and connection', 'didn’t notice when students felt sad', 'came back at the end of the story'], [0, 1, 0, 1], 'One of them was the teacher for only one week.'),
      boss(mc('hard', 'What is the message of the story?', 'Technology can help, but people still need the care of people.', ['Schools should close their doors to all kinds of technology.', 'Robots are better than teachers because they are never late.', 'Students learn nothing when a robot gives them the lesson.'], 'Everyone improved, but they learned something else that was important.', pic('teacher_back'))),
      boss(build('hard', ['In the future,', 'AI', 'will be used', 'in many classrooms.'], ['will use'], 'AI doesn’t do the action: people do it.')),
      boss(mc('hard', 'AI ___ in many classrooms, but it ___ real teachers completely.', 'will be used … will not replace', ['will use … will not replace', 'will be used … will not be replaced', 'will use … will not be replaced'], 'One verb is passive and the other is active.', pic('future_class')))
    ] }
);

/* ---------- Lesson 4 · Story Time: The School Garden Project, Chapter Three (pp 48-49) ---------- */
IDEAS.push(
  { id: 'P1', lesson: 4, concept: 'Words: initiative, donations, quit, climate, disappointed (p 49 ex 3)',
    explain: 'initiative: taking action without waiting for others. donations: money or gifts given to help a project. quit: to stop doing something because it’s too hard. climate: the usual weather in a place. disappointed: feeling sad when something doesn’t work out.',
    variants: [
      term('easy', 'The usual weather in a place.', 'climate', ['garden', 'rain', 'soil'], 'In Egypt it is hot and dry in summer.', T),
      term('easy', 'Money or gifts given to help a project.', 'donations', ['tools', 'seeds', 'problems'], 'Zeina asked the local community for them.', plus(pic('donations'), T)),
      term('easy', 'To stop doing something because it’s too hard.', 'quit', ['start', 'protect', 'research'], 'It has four letters, and Amal wanted to do it.', T12),
      term('medium', 'Taking action without waiting for others.', 'initiative', ['climate', 'emotion', 'feedback'], 'Zeina showed it when the project needed money.'),
      match(['initiative', 'quit', 'climate', 'disappointed'], ['taking action without waiting for others', 'to stop doing something because it’s too hard', 'the usual weather in a place', 'feeling sad when something doesn’t work out'], 'There is one verb and one adjective. Start with them.')
    ] },
  { id: 'P2', lesson: 4, concept: 'Words in use (p 49 ex 4)',
    explain: 'Zeina showed initiative. Some members wanted to quit, but Zeina encouraged them to go on. The students considered which plants suit their climate best.',
    variants: [
      mc('easy', 'Some members wanted to ___, but Zeina encouraged them to go on.', 'quit', ['compose', 'create', 'innovate'], 'It is the opposite of “go on”.', T),
      mc('easy', 'The students considered which plants suit their ___ best.', 'climate', ['behavior', 'emotion', 'limit'], 'Plants need the right sun, rain and heat.', plus(pic('plant_book'), T)),
      mc('medium', 'When the project ran into trouble, Zeina showed ___.', 'initiative', ['donation', 'climate', 'sadness'], 'She did something and didn’t wait for others.'),
      fill('medium', 'Zeina always told the truth about the money. She was ___.', 'honest', ['upset', 'frustrated'], 'It describes a person who doesn’t lie.'),
      fill('medium', 'I felt ___ when our plan didn’t work out.', 'disappointed', ['shiny', 'creative'], 'The feeling is sad, and it begins with “dis-”.')
    ] },
  { id: 'P3', lesson: 4, concept: 'The story: the problems (p 48, p 49 ex 5 questions 1-3)',
    explain: 'First, they needed money to buy seeds, tools, and soil. Zeina asked the local community for donations. Then it rained for two weeks, and some of their first plants died.',
    variants: [
      mc('easy', 'What problem did the team face first?', 'They needed money.', ['Their plants died.', 'They had no students.', 'The school was closed.'], 'Read the sentence that begins with “First”.', T),
      mc('easy', 'What did they need to buy?', 'seeds, tools, and soil', ['books, pens, and paper', 'chairs, tables, and lamps', 'food, water, and clothes'], 'What do you need to make a garden?', T),
      mc('medium', 'How did Zeina try to get money for the project?', 'She asked the local community for donations.', ['She sold her books to her classmates.', 'She worked in a shop after school.', 'She waited for the student council to pay.'], 'Look at the wooden box in her hands.', pic('donations')),
      mc('medium', 'What happened after it rained for two weeks?', 'Some of their first plants died.', ['The garden became full of flowers.', 'The team found a lot of money.', 'All the tools disappeared.'], 'Think of a garden that is full of water for many days.'),
      tf('medium', 'Zeina hid how the money would be used.', false, 'What does the word “honest” tell you about her?')
    ] },
  { id: 'P4', lesson: 4, concept: 'The story: Amal and Zeina’s reactions (p 48, p 49 ex 5 question 4)',
    explain: 'Amal was upset and said, “Maybe we should just quit.” Zeina felt disappointed, too, but instead of giving up, she showed determination. She spoke kindly: “We’re doing something good for the school. We can’t stop now.”',
    variants: [
      mc('easy', 'Who said, “This is too hard”?', 'Amal', ['Zeina', 'the teacher', 'Sara'], 'She was upset about the plants.', T),
      tf('easy', 'Zeina felt disappointed, too.', true, 'Read the sentence after Amal’s words.', T),
      mc('medium', 'What was Amal’s reaction when the plants died?', 'She was upset and wanted to quit.', ['She was happy and wanted to dance.', 'She was calm and made a new plan.', 'She was angry with the shopkeeper.'], 'Read her words: “Maybe we should …”.', pic('amal_upset')),
      mc('medium', 'What was Zeina’s reaction?', 'She showed determination and didn’t give up.', ['She agreed with Amal and went home.', 'She asked another team to do the work.', 'She laughed at Amal’s sad words.'], 'Read the sentence with “instead of giving up”.'),
      mc('medium', 'How did Zeina speak to Amal?', 'kindly', ['angrily', 'loudly', 'rudely'], 'She said, “I understand you’re frustrated.”', T12)
    ] },
  { id: 'P5', lesson: 4, concept: 'The story: solving the problem together (p 48, p 49 ex 5 question 5)',
    explain: 'The team changed their plan. They researched which plants grow best in their climate and how to protect them from too much rain. They also built a better watering system and learned how to care for different kinds of plants. The team felt proud.',
    variants: [
      mc('easy', 'What did the team build?', 'a better watering system', ['a new science classroom', 'a tall fence', 'a small flower shop'], 'It brings water to the plants.', T),
      mc('easy', 'How did the team feel at the end?', 'proud', ['frustrated', 'disappointed', 'upset'], 'They had solved the problems together.', T),
      mc('medium', 'What did the team research?', 'which plants grow best in their climate', ['how to sell their plants in the market', 'which school has the biggest garden', 'how to stop the rain in winter'], 'They wanted plants that don’t die.', pic('plant_book')),
      mc('medium', 'How did the team solve the plant problem?', 'They changed their plan and worked together.', ['They bought plastic plants for the garden.', 'They asked Amal to do all the work alone.', 'They waited for two weeks and did nothing.'], 'Read the paragraph after Zeina’s words “We can’t stop now”.', pic('watering')),
      mc('medium', 'They researched how to protect the plants from ___.', 'too much rain', ['too many visitors', 'strong sunlight', 'cold snow'], 'What killed their first plants?')
    ] },
  { id: 'P6', lesson: 4, boss: true, concept: 'The School Garden Project, Chapter Three (Boss)',
    explain: 'The chapter is called “Facing Problems with Determination”: the team faced problems, changed their plan, worked together, and felt proud.',
    variants: [
      order('boss', 'hard', 'Put the events of the story in order.', ['Zeina asked for donations.', 'It rained for two weeks.', 'The team changed their plan.', 'The garden started to look better.'], 'Money first; then the weather; then the solution.'),
      multi('What did the team do to solve the problems? Choose all the correct answers.', ['They changed their plan.', 'They researched the right plants.', 'They built a better watering system.', 'They stopped the project.'], [0, 1, 2], 'One of them is what Amal said at first.'),
      boss(mc('hard', 'What does the chapter teach us?', 'When a plan fails, change the plan and keep working together.', ['When a plan fails, it is better to stop and find an easy hobby.', 'When it rains, a school should never have a garden project.', 'When you need money, you should always wait for other people.'], 'Think of the title: “Facing Problems with Determination”.', pic('proud_garden'))),
      table('Problem or solution?', ['problem', 'solution'], ['They didn’t have money.', 'They asked for donations.', 'The rain killed some plants.', 'They built a watering system.'], [0, 1, 0, 1], 'A solution is something the team did.'),
      boss(build('hard', ['Instead of', 'giving up,', 'Zeina', 'showed determination.'], ['give up,'], 'After “of” use the verb with “-ing”.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 50-51) ---------- */
IDEAS.push(
  { id: 'Q1', lesson: 5, concept: 'Conversation: how AI will be used (p 50 ex 1-2)',
    explain: 'Ali and Eman say that robots with AI will be customized to help people, that many jobs will be changed by AI, and that AI will be used in schools, hospitals, and even at home to make life easier.',
    variants: [
      mc('easy', 'What are Eman and Ali talking about?', 'AI', ['a football match', 'a school trip', 'the weather'], 'Read the title of the conversation.', plus(pic('eman_ali'), T)),
      mc('easy', 'Where will AI be used, according to Ali?', 'in schools, hospitals, and at home', ['only in factories and shops', 'only in space and under the sea', 'in no place outside the school'], 'Read Ali’s words after “True”.', T),
      mc('medium', 'Why will AI be used at home?', 'to make life easier', ['to make houses bigger', 'to make people sad', 'to stop people from working'], 'Read the end of Ali’s sentence about home.', pic('home_robot')),
      mc('medium', 'What does Eman believe about many jobs?', 'They will be changed by AI.', ['They will stay the same.', 'They will be forgotten by people.', 'They will be done at night.'], 'Look for the word “innovation” in her words.'),
      mc('medium', 'What do Eman and Ali agree about?', 'The future with AI will be interesting.', ['AI understands feelings very well.', 'People should never use robots.', 'AI has no limits at all.'], 'Read the last two lines of the conversation.')
    ] },
  { id: 'Q2', lesson: 5, concept: 'Conversation: AI’s limits and safety (p 50 ex 1-2)',
    explain: 'Ali isn’t sure that AI will ever understand emotions like humans: it is one of its limits, but maybe it will be improved to recognize emotions better. AI will be controlled by humans to keep everyone safe.',
    variants: [
      tf('easy', 'Ali is sure that AI will understand emotions like humans.', false, 'Read what he says after “Hmm”.', T),
      mc('easy', 'Who will control AI, according to Ali?', 'humans', ['robots', 'computers', 'nobody'], 'Read the sentence with “to keep everyone safe”.', T),
      mc('medium', 'How do they feel about AI being able to understand emotions?', 'They are not sure about it.', ['They are certain it will happen soon.', 'They are angry about it.', 'They think it has already happened.'], 'Eman asks a question, and Ali’s answer begins with “Hmm”.'),
      mc('medium', 'What does Eman hope people will always do?', 'use AI carefully', ['buy more robots', 'forget AI’s limits', 'stop learning'], 'Read the sentence that begins “I hope”.'),
      fill('medium', 'Even though AI is powerful, it will be ___ by humans.', 'controlled', ['control', 'controlling'], '“will be … by” is the passive.', pic('control'))
    ] },
  { id: 'Q3', lesson: 5, concept: 'Meaning from the conversation (p 50 ex 2 question 3)',
    explain: '“AI will be customized” means that it will be changed to do what each person needs. “I can’t wait to see …” means that the speaker is very excited. “Definitely!” shows strong agreement.',
    variants: [
      mc('easy', 'What does “AI will be customized” mean?', 'It will be changed to suit people’s needs.', ['It will be sold in every shop.', 'It will be the same for everybody.', 'It will be stopped by people.'], 'Remember the lessons that the robot teacher made for each student.', T),
      mc('easy', '“I can’t wait to see what kind of robots will be created next!” How does Eman feel?', 'excited', ['bored', 'frightened', 'tired'], 'She wants the time to pass quickly.', T),
      mc('medium', '“Definitely!” What does Ali mean?', 'He agrees strongly.', ['He doesn’t agree.', 'He doesn’t understand.', 'He wants to leave.'], 'He says it after Eman’s good advice.'),
      mc('medium', '“AI is becoming really advanced” means that AI is becoming ___.', 'more modern and complex', ['simpler and slower', 'cheaper and smaller', 'older and weaker'], 'Remember the definition in Lesson 1: “not basic”.'),
      fill('medium', '“AI will be improved to ___ emotions better.”', 'recognize', ['compose', 'quit'], 'It means to know what something is when you see it.')
    ] },
  { id: 'Q4', lesson: 5, concept: 'Conversation Tip and Real-Talk-Tip (pp 50-51)',
    explain: 'Ask open-ended questions (how, why, what) to keep the conversation going. Fluency: focus on flow and ease of communication. Accuracy: focus on using correct grammar, vocabulary and sentence structure.',
    variants: [
      mc('easy', 'Which question is open-ended?', 'How do you think AI will help us in the future?', ['Do you think AI will help us?', 'Is this the first time you use AI?', 'Can a robot dog run faster than you?'], 'You can’t answer it with only “yes” or “no”.', T),
      mc('easy', 'Which word can begin an open-ended question?', 'Why', ['Is', 'Do', 'Can'], 'Its answer usually begins with “because”.', T12),
      mc('medium', 'Why do we ask open-ended questions?', 'to keep the conversation going', ['to finish the conversation quickly', 'to get a “yes” or “no” answer', 'to test the other person’s grammar'], 'They help people share more ideas.'),
      mc('medium', 'What does “fluency” focus on?', 'flow and ease of communication', ['correct grammar and vocabulary', 'the number of pages you read', 'the color of your handwriting'], 'A fluent speaker talks smoothly, like a river.'),
      mc('medium', 'What does “accuracy” focus on?', 'using correct grammar and vocabulary', ['speaking as fast as you can', 'speaking with a loud voice', 'using only “yes” and “no”'], '“Accurate” means “without mistakes”.')
    ] },
  { id: 'Q5', lesson: 5, concept: 'Role-play: AI and the Future (p 51 ex 3)',
    explain: 'AI will change our lives. Smart robots will be customized to help. AI will be more advanced soon. Do you think AI will learn to understand feelings? It will improve a lot. AI will be controlled by people. People and technology will grow closer. AI will create many new chances.',
    variants: [
      mc('easy', 'Have you thought about how AI ___ (change) our lives in the future?', 'will change', ['changed', 'will be changed', 'will changing'], 'AI does the action, and “our lives” is the object.', T),
      mc('easy', 'AI ___ (be) more advanced soon and do many jobs.', 'will be', ['was', 'will been', 'will being'], 'Use the future simple of “be”.', T),
      mc('medium', 'I think smart robots ___ (customize) to help in homes and schools.', 'will be customized', ['will customized', 'will be customize', 'will be customizing'], 'People change the robots, so the sentence is passive.', pic('home_robot')),
      mc('medium', 'AI ___ (control) by people to keep us safe.', 'will be controlled', ['will control', 'will controlled', 'will be controlling'], 'The word “by” shows who does the action.', pic('control')),
      mc('medium', 'AI ___ (create) many new chances for everyone.', 'will create', ['will be created', 'will created', 'will creating'], 'There is an object after the gap: “many new chances”.')
    ] },
  { id: 'Q6', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'Active or passive? Look at the subject and at the words after the gap: “by” points to the passive; an object after the verb points to the active.',
    variants: [
      table('Active or passive?', ['active', 'passive'], ['AI will learn to understand feelings.', 'Many jobs will be changed by AI.', 'People and technology will grow closer.', 'Robots will be customized to help people.'], [0, 1, 0, 1], 'Look for “be” + past participle.'),
      boss(mc('hard', 'People and technology ___ (grow) closer, and AI ___ (control) by people.', 'will grow … will be controlled', ['will be grown … will control', 'will grow … will control', 'will be grown … will be controlled'], 'Only one of the two verbs has “by” after it.')),
      boss(mc('hard', 'Eman says: “Do you like robots?” How can she make it an open-ended question?', 'What do you think about robots?', ['Do you really like robots?', 'Is it true that you like robots?', 'Don’t you like robots?'], 'The new question must not have a “yes” or “no” answer.', pic('eman_ali'))),
      multi('Which sentences are true about the conversation? Choose all the correct answers.', ['AI will be controlled by humans.', 'Understanding feelings is one of AI’s limits.', 'Many jobs will be changed by AI.', 'People can forget AI’s limits.'], [0, 1, 2], 'Eman hopes that people will NOT do one of them.'),
      boss(build('hard', ['It', 'will be controlled', 'by humans', 'to keep everyone safe.'], ['will control'], 'The reason is the last part of the sentence.'))
    ] }
);

/* ---------- Lesson 6 · Smart Robots (p 52) + Assessment Corner (p 53) ---------- */
IDEAS.push(
  { id: 'R1', lesson: 6, concept: 'Target language and vocabulary (p 52)',
    explain: 'In the future robots will be used in many fields of life. Schoolwork will be checked by teacher robots. Target vocabulary: Artificial Intelligence, robots, care, check, programs, instant, surgeries, assist, creativity, humans, technology.',
    variants: [
      mc('easy', 'In the future robots will ___ in many fields of life.', 'be used', ['use', 'used', 'be using'], 'People use the robots.', T),
      mc('easy', 'Schoolwork will be ___ by teacher robots.', 'checked', ['check', 'checking', 'checks'], '“will be … by” is the passive.', plus(pic('homework'), T)),
      mc('medium', 'Robots can ___ doctors during surgeries.', 'assist', ['compose', 'quit', 'worry'], 'It is another word for “help”.', pic('surgery')),
      mc('medium', 'With AI, we get ___ answers. We don’t have to wait.', 'instant', ['instantly', 'slow', 'late'], 'Before the noun “answers” use an adjective.'),
      mc('medium', 'What is the noun of “creative”?', 'creativity', ['create', 'creatively', 'created'], 'It ends in “-ity”.', T12)
    ] },
  { id: 'R2', lesson: 6, concept: 'Nader’s email: complete with the future passive (p 52)',
    explain: 'Cars will be driven by computers. Deliveries will be made by drones. New medicines will be discovered by AI, and information will be protected by special programs. Rules will be created, so AI is used safely.',
    variants: [
      mc('easy', 'Cars will ___ (drive) by computers.', 'be driven', ['drive', 'be drove', 'be driving'], 'drive – drove – …? Use the third form.', plus(pic('car'), T)),
      mc('easy', 'Information will ___ (protect) by special programs.', 'be protected', ['protect', 'protected', 'be protecting'], 'The programs do the action.', pic('safe_laptop')),
      mc('medium', 'New medicines will ___ (discover) by AI.', 'be discovered', ['discover', 'discovered', 'be discover'], 'You need “be” and the past participle.', pic('medicines')),
      mc('medium', 'Rules will ___ (create), so AI is used safely.', 'be created', ['create', 'be creating', 'created'], 'Somebody will write the rules.', pic('rules')),
      fill('medium', 'Deliveries will be ___ by drones.', 'made', ['make', 'making'], 'It is an irregular verb: say its third form.')
    ] },
  { id: 'R3', lesson: 6, concept: 'Nader’s email: understanding (p 52)',
    explain: 'Nader writes to Sandy about the future use of AI. Deliveries will be made by drones. Some people are worried: they think mistakes will be made if humans are not involved. AI must be controlled by humans’ creativity.',
    variants: [
      tap('Tap what will make deliveries in the future, according to Nader’s email.', 'aiDrone', 'It flies.'),
      mc('easy', 'Who writes the email?', 'Nader', ['Sandy', 'Ali', 'Sara'], 'Read the line “From”.', plus(pic('nader_email'), T)),
      mc('easy', 'What is the email about?', 'the future use of AI', ['a trip to London', 'the school garden', 'a robot dog'], 'Read the line “Subject”.', T),
      mc('medium', 'Why are some people worried?', 'They think mistakes will be made without humans.', ['They think drones will be too expensive.', 'They think cars will be too slow.', 'They think medicines will disappear.'], 'Read the sentence after “Some people are worried”.'),
      mc('medium', 'What does Nader think about AI?', 'It will help us, but humans must control it.', ['It will make life worse, so we must stop it.', 'It will help us, and it doesn’t need humans.', 'It will never be used outside schools.'], 'Read the sentence that begins “I think AI”.')
    ] },
  { id: 'R4', lesson: 6, concept: 'Helpful Hints: how to write an email (p 52)',
    explain: 'Start your email with “Hi [friend’s name]”. Say why you are writing. Use short and simple sentences. Finish with a closing sentence like “Write back soon!” or “Talk to you later!”.',
    variants: [
      mc('easy', 'How do you start an email to a friend?', 'Hi Sandy,', ['Best wishes,', 'Talk to you later!', 'Write back soon!'], 'You greet your friend first.', T),
      mc('easy', 'Which sentence is a good closing?', 'Write back soon!', ['How are you?', 'Hi Nader,', 'I’m pleased to write to you.'], 'You ask your friend for an answer.', T),
      mc('medium', 'What kind of sentences should you use in the email?', 'short and simple', ['long and difficult', 'only questions', 'only one word'], 'Read the third hint.'),
      mc('medium', 'What should you say near the beginning of the email?', 'why you are writing', ['goodbye to your friend', 'how much your phone costs', 'the names of your classmates'], 'Your friend wants to know the reason.', P('p3i_write', 'A boy writing at a desk')),
      order('normal', 'medium', 'Put the parts of the email in order.', ['Hi Sandy,', 'I am writing to tell you about AI.', 'New medicines will be discovered by AI.', 'Write back soon!'], 'Greeting, reason, a fact, closing.')
    ] },
  { id: 'R5', lesson: 6, concept: 'Assessment Corner: vocabulary and language (p 53 ex 1-2)',
    explain: 'limits: the point where something stops or cannot go further. Robots can’t truly understand emotions. AI can compose music and write poetry. Driverless cars will be used everywhere. Nader will travel to London next week. Robots will be developed. New technology will be improved.',
    variants: [
      mc('easy', 'AI can ___ music and write poetry.', 'compose', ['do', 'feel', 'imagine'], 'We use this verb for making a new piece of music.', plus(pic('compose'), T)),
      mc('easy', 'Robots can’t truly understand ___.', 'emotions', ['orders', 'technology', 'music'], 'Happiness and anger are two of them.', T),
      mc('medium', 'Driverless cars will ___ (use) everywhere.', 'be used', ['use', 'used', 'be using'], 'The cars don’t do the action.'),
      mc('medium', 'Nader will ___ (travel) to London next week.', 'travel', ['traveled', 'be traveled', 'traveling'], 'Nader does the action, so the sentence is active.', pic('nader_airport')),
      mc('medium', 'Robots will ___ (be) developed to do important tasks.', 'be', ['being', 'been', 'are'], 'What comes after “will”?', T12),
      mc('medium', 'How do you think new technology will be ___ (improve)?', 'improved', ['improve', 'improving', 'improves'], '“will be” + past participle.')
    ] },
  { id: 'R6', lesson: 6, boss: true, concept: 'Smart Robots (Boss)',
    explain: 'A good email has a greeting, a reason, short facts and a closing. The future simple passive (will be + past participle) helps you write about what will be done.',
    variants: [
      table('Is the verb form correct or wrong?', ['correct', 'wrong'], ['Cars will be driven by computers.', 'Information will protected by programs.', 'Nader will travel to London.', 'New medicines will be discover by AI.'], [0, 1, 0, 1], 'First ask: active or passive? Then check the form.'),
      multi('Which sentences are benefits of AI? Choose all the correct answers.', ['New medicines will be discovered.', 'Doctors will be assisted in surgeries.', 'Information will be protected.', 'Mistakes will be made without humans.'], [0, 1, 2], 'One sentence is something that people worry about.'),
      boss(mc('hard', 'Drones will make deliveries. Write it in the passive.', 'Deliveries will be made by drones.', ['Deliveries will make by drones.', 'Drones will be made by deliveries.', 'Deliveries are made by drones.'], 'Keep the future, and begin with the object.', pic('drone'))),
      boss(build('hard', ['Information', 'will be protected', 'by', 'special programs.'], ['will protect'], 'The programs come at the end.')),
      boss(mc('hard', 'Sandy ___ an answer tomorrow, and it ___ by email.', 'will write … will be sent', ['will be written … will send', 'will write … will send', 'will be written … will be sent'], 'Sandy does the first action. Does “it” do the second one?'))
    ] }
);

window.IDEAS = IDEAS;
})();
