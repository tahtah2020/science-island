/* English · Prep 1 · Term 1 · Unit 4 "Smart Choices" · ministry book "English Preparatory Schools, Year One, Term 1" (Student's Book), 2026/2027 (book pages 60-72)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Think Before You Choose (pp 60-61) · 2 Decisions and Consequences + first conditional + should / shouldn't (pp 62-63) · 3 An Interview with an Athlete + synonyms and antonyms (pp 64-65)
            4 Story Time: The Dream Team, Chapter One "Never Give Up" (pp 66-67) · 5 Asking for and Giving Advice + exclamation point (pp 68-69) · 6 Team-Project Roundtable (p 70) + Assessment Corner (p 71).
   Idea letters (one per lesson): T, U, V, W, X, Y. S is used by Unit 1. Next free: Z, then check reuse.  Boss ideas: T7, U8, V8, W7, X7, Y6.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · timed = easy recall · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep1u4 on branch images), english/assets/p1s_*.webp.
   Review notes:
   - Listening (p 62): ex 4 (Akmal's blog post) is NOT asked, it has only a QR code and no printed text. The definitions of ex 2 ARE printed. The statements of ex 3 are general truths; their answers are derived from the printed pages (p 71 "Every action has a consequence", p 64 "a wise decision … a better future", p 60 responsible friends finished their homework).
   - Open tasks are not asked: p 60 ex 1, p 61 ex 6, p 62 ex 1, p 63 ex 5, p 64 ex 1, p 66 ex 1, p 67 ex 7, p 69 blog task, p 70 Activities 1-2 and the poster itself, p 71 section C; p 72 (My Self-Reflection) is a checklist.
   - The book prints no key. p 63 ex 6-8 and p 71 ex 3 follow the two printed Tips. p 63 ex 8 item 1: "doesn't" (present simple after if).
   - pp 68-69 situations are open; they are asked as "the best advice" with options that are clearly wrong.
   - p 69 Practice: item 3 is "Wow! That's a big dog!"; "Which sentence shows surprise" accepts no other option. "My brother has two cats": "!" is not offered as an option. */
(function () {
window.CHAPTER = { id: 'ep1u4', title: 'Smart Choices' };
const LAB = {
  t_sign: 'A wooden post with two arrows', study_eng: 'A boy at a desk with books', t_target: 'A red and white target with an arrow', t_bandage: 'A white box and a roll of white cloth', t_pipes: 'Metal pipes and a tap',
  careless: 'A boy walking away from a messy desk', responsible: 'A boy giving a notebook to his teacher', party_ask: 'Three boys in a school yard', youssef_think: 'A boy thinking on his bed', explain: 'A boy talking to two boys', party: 'Children around a cake', train: 'A girl running on a track',
  study_hard: 'A girl at a desk in the evening', cross_phone: 'A boy in the street with a phone', cross_safe: 'Two students beside a street', pass_test: 'A boy jumping in a classroom', angry_teacher: 'A teacher and a boy with an empty notebook', wake_early: 'A boy in bed in the early morning', healthy: 'A girl eating at a table', coach: 'A man talking to three boys on a field', games_night: 'A boy on the floor at night',
  interview: 'Two boys on chairs, one with a microphone', adam_line: 'A boy standing on a running track', adam_rest: 'A boy lying on a sofa', adam_gold: 'A happy boy on a running track', ask_parents_h: 'A girl with her parents on a sofa',
  zain_design: 'A boy drawing on a big paper', omar_lead: 'Three boys in a village square', lily_left: 'A girl standing alone', lily_eco: 'A girl with a basket', karim_flow: 'A boy beside a tap', sara_list_r: 'A girl beside a table with tools', try_again: 'Children beside a machine and water', sara_fair: 'A girl talking to a boy and a girl', friends: 'Five children standing together',
  ask_teacher: 'A teacher beside a boy at a desk', nervous: 'A girl with many books', roqia_games: 'A girl on a sofa, a school bag on the floor', money: 'A boy with coins and a wooden box', last_minute: 'A boy at a messy table at night', hobbies: 'A boy with a guitar, paints and a ball', online: 'A boy with a laptop', cinema: 'Three children in red seats', wet_floor: 'A boy in front of a shiny floor', pencil: 'A boy looking under a desk', two_cats: 'Two animals on a rug', sweets: 'Food on a table', big_dog: 'A small boy and an animal in a park',
  hand_up: 'A girl in a classroom', talk_class: 'Two boys at the back of a classroom', litter_bin: 'A boy beside a blue bin', climb: 'A boy on a rocky hill', sleep: 'A child in bed', candy_sick: 'A girl on a sofa with sweets around her', bus_wait: 'Students beside a white bus'
};
const OLD = { online: 'p1r_', study_eng: 'p1r_', climb: 'p1r_', sleep: 'p1l_' };
const pic = f => ({ fig: 'photo', pic: { src: [(OLD[f] || 'p1s_') + f], label: LAB[f] || 'A picture for the question' } });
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

/* ---------- Lesson 1 · Think Before You Choose (pp 60-61) ---------- */
IDEAS.push(
  { id: 'T1', lesson: 1, concept: 'Words: decision, evaluate, positive, negative, responsible, careless (p 61 ex 5)',
    explain: 'decision: a choice you can make. evaluate: to think carefully before deciding. positive: good or hopeful. negative: bad or harmful. responsible: acting with care and thinking of others. careless: not caring about your actions.',
    variants: [
      term('easy', 'Good or hopeful.', 'positive', ['negative', 'careless', 'uncomfortable'], 'Think of the sign “+” in math.', T),
      term('easy', 'Bad or harmful.', 'negative', ['positive', 'responsible', 'proud'], 'Think of the sign “–” in math.', T),
      term('medium', 'A choice you can make.', 'decision', ['mistake', 'party', 'surprise'], 'It is a noun that ends in “-sion”.', pic('t_sign')),
      term('medium', 'Not caring about your actions.', 'careless', ['responsible', 'polite', 'positive'], 'Look at the ending: “-less” means “without”.', pic('careless')),
      term('medium', 'To think carefully before deciding.', 'evaluate', ['invite', 'encourage', 'promise'], 'It is a verb. You do it when you look at the good and the bad sides.'),
      match(['decision', 'positive', 'negative', 'careless'], ['a choice you can make', 'good or hopeful', 'bad or harmful', 'not caring about your actions'], 'Start with the two words that are opposites.')
    ] },
  { id: 'T2', lesson: 1, concept: 'Youssef’s party: the details (p 60)',
    explain: 'Youssef was excited about his birthday and planned a small party after school. He invited eight close friends who had been responsible in class and finished their homework.',
    variants: [
      mc('easy', 'What was Youssef excited about?', 'his birthday', ['his new school', 'a football match', 'a trip to Luxor'], 'People give you presents on this day.', T),
      mc('easy', 'How many close friends did Youssef invite?', 'eight', ['two', 'five', 'ten'], 'With the two classmates, they would be ten.', T),
      mc('easy', 'When was the party?', 'after school', ['before school', 'during a lesson', 'late at night'], 'The students finish their lessons first.', T),
      fill('medium', 'He planned a ___ party for close friends only.', 'small', ['huge', 'sad'], 'There were not many people.'),
      mc('medium', 'What had the eight friends done?', 'They had finished their homework.', ['They had been careless in class.', 'They had made the cake.', 'They had missed school.'], 'They had been responsible in class. What does a responsible student do?', pic('responsible'))
    ] },
  { id: 'T3', lesson: 1, concept: 'Youssef’s problem (p 60, p 61 ex 3)',
    explain: 'A day before the party, two classmates asked to join. They weren’t very close to Youssef, and one had been careless in class. If he let them come, the party might become too big. If he said no, they might feel left out.',
    variants: [
      mc('easy', 'How many classmates asked to join the party?', 'two', ['one', 'four', 'eight'], 'Count the boys who are talking to Youssef.', on(pic('party_ask'), T)),
      mc('easy', 'When did the classmates ask to join?', 'a day before the party', ['a week after the party', 'during the party', 'a month before the party'], 'There was only a little time left.', T),
      mc('medium', 'What was wrong with one of the two classmates?', 'He had been careless in class.', ['He had been sick for a week.', 'He didn’t like birthdays.', 'He lived very far away.'], 'Think about how he behaved in lessons.'),
      mc('medium', 'What may happen if Youssef lets them come?', 'The party may become too big.', ['The party may be at night.', 'The cake may be cheaper.', 'The teacher may be proud.'], 'Think about the number of people.', pic('youssef_think')),
      mc('medium', 'What may happen if Youssef says no?', 'The two boys may feel left out.', ['His close friends may go home.', 'The party may become too big.', 'He may lose his homework.'], 'Think about their feelings, not about the cake.', pic('youssef_think')),
      mc('medium', 'Your friends play without you and you feel sad. You feel “left ___”.', 'out', ['up', 'over', 'on'], 'It is the opposite of “in”.')
    ] },
  { id: 'T4', lesson: 1, concept: 'Youssef’s decision and its result (pp 60-61)',
    explain: 'Youssef thought about the positive and negative sides of each choice. He made a responsible and polite decision: he explained that the party was only for close friends who had behaved well. The boys understood and respected his decision, and one promised to improve.',
    variants: [
      mc('easy', 'What did Youssef think about before he decided?', 'the positive and negative sides', ['the color of the balloons', 'the price of the cake', 'the names of his teachers'], 'He looked at the good and the bad.', T),
      fill('easy', 'The two boys understood and ___ his decision.', 'respected', ['forgot', 'broke'], 'They were not angry with him.', on(pic('explain'), T)),
      mc('medium', 'What did Youssef decide?', 'He kept the party for close friends only.', ['He invited the whole class.', 'He had no party at all.', 'He had two parties.'], 'What did he explain to the boys?', pic('explain')),
      mc('medium', 'What did one of the boys promise?', 'to improve', ['to buy a present', 'to change his school', 'to have a bigger party'], 'He had been careless, and he wants to become better.'),
      mc('medium', 'How did Youssef feel at the end?', 'proud', ['angry', 'left out', 'nervous'], 'The party was a success.', pic('party')),
      tf('easy', 'Youssef was polite when he talked to the two boys.', true, 'Look at how he talks to them.', on(pic('explain'), T))
    ] },
  { id: 'T5', lesson: 1, concept: 'The main idea of the text (p 61 ex 3)',
    explain: 'The main idea: think carefully about the positive and negative sides before you make a decision. Youssef said, “If everyone thinks well before taking a decision, they won’t make mistakes.”',
    variants: [
      mc('easy', 'What is the best title for the text?', 'Think Before You Choose', ['How to Make a Cake', 'My Favorite Teacher', 'A Trip After School'], 'What did Youssef do for a long time?', pic('youssef_think')),
      mc('medium', 'What is the main idea of the text?', 'We should think well before we decide.', ['We should invite everyone to parties.', 'We should have parties after school.', 'We should never say no.'], 'Read Youssef’s last sentence again.'),
      fill('medium', '“If everyone thinks well before taking a decision, they won’t make ___.”', 'mistakes', ['friends', 'cakes'], 'They are wrong things that we do.'),
      mc('medium', 'Which is a detail, not the main idea?', 'Youssef invited eight friends.', ['Think before you decide.', 'Look at both sides of a choice.', 'Good decisions need thinking.'], 'A detail is one small piece of information, like a number.')
    ] },
  { id: 'T6', lesson: 1, concept: 'Use the new words (pp 60-61)',
    explain: 'A responsible student finishes the homework. A careless student leaves things on the floor. We evaluate our options before we make a decision.',
    variants: [
      fill('easy', 'He always finishes his homework on time. He is ___.', 'responsible', ['careless', 'negative'], 'He acts with care.', on(pic('responsible'), T)),
      fill('easy', 'He left his things on the floor and walked away. He is ___.', 'careless', ['responsible', 'polite'], 'He doesn’t care about what he did.', on(pic('careless'), T)),
      fill('medium', 'She has two roads. She has to make a ___.', 'decision', ['party', 'mistake'], 'She must choose one of them.', pic('t_sign')),
      fill('medium', 'Sport has a ___ effect on your health. It is good for you.', 'positive', ['negative', 'careless'], 'The second sentence tells you.', pic('train')),
      fill('medium', 'Let’s ___ our options before we choose.', 'evaluate', ['ignore', 'lose'], 'We need to think carefully about them.')
    ] },
  { id: 'T7', lesson: 1, boss: true, concept: 'Think Before You Choose (Boss)',
    explain: 'Youssef faced a difficult decision, looked at the positive and negative sides, decided politely, and the boys respected his decision.',
    variants: [
      boss(order('Put the story of Youssef in order.', ['He planned a small party.', 'Two classmates asked to join.', 'He thought about both sides.', 'He explained his decision politely.'], 'He made the plan before anyone asked him.', {})),
      boss(table('Which word describes each person?', ['responsible', 'careless'], ['Ali puts his books in order every night.', 'Hany forgets his bag on the bus.', 'Mona helps clean the classroom.', 'Samy runs into the street without looking.'], [0, 1, 0, 1], 'Does the person think before acting?', 'Person')),
      boss(multi('What is true about Youssef? Choose all the correct answers.', ['He faced a difficult decision.', 'He thought about both sides.', 'He was polite to the boys.', 'He invited the two classmates.'], [0, 1, 2], 'Who came to the party in the end?')),
      boss(mc('hard', 'Why was Youssef’s decision responsible?', 'He thought carefully and explained it kindly.', ['He decided quickly without thinking.', 'He asked his friends to decide for him.', 'He didn’t answer the two boys.'], 'Remember the meaning of “responsible”: care, and thinking of others.')),
      boss(build('hard', ['If everyone', 'thinks well,', 'they', 'won’t make', 'mistakes.'], ['won’t making'], 'Start with the condition.'))
    ] }
);

/* ---------- Lesson 2 · Decisions and Consequences (pp 62-63) ---------- */
IDEAS.push(
  { id: 'U1', lesson: 2, concept: 'Words: goal, consequence, benefit (p 62 ex 2)',
    explain: 'goal: something you want to achieve. consequence: the result or effect of an action. benefit: to be useful to someone.',
    variants: [
      term('easy', 'Something you want to achieve.', 'goal', ['risk', 'mistake', 'party'], 'Football players want it, too!', on(pic('t_target'), T)),
      term('easy', 'The result or effect of an action.', 'consequence', ['goal', 'coach', 'option'], 'It is in the title of the lesson, in the plural.', T),
      term('medium', 'To be useful to someone.', 'benefit', ['ignore', 'injure', 'waste'], 'It is a verb that starts like “best”.'),
      fill('medium', 'My ___ is to become a doctor.', 'goal', ['consequence', 'mistake'], 'It is something I want to achieve.', pic('study_hard')),
      match(['goal', 'consequence', 'benefit'], ['something you want to achieve', 'the result or effect of an action', 'to be useful to someone'], 'One of them is a verb: its meaning starts with “to”.')
    ] },
  { id: 'U2', lesson: 2, concept: 'Choices have consequences (p 62 ex 3)',
    explain: 'If you think carefully before you decide, you will avoid problems. All choices have consequences, and our decisions affect our future. Finishing homework before playing is a good decision.',
    variants: [
      tf('easy', 'All choices have consequences.', true, 'Does anything happen after you choose?', T),
      tf('easy', 'Finishing homework before playing isn’t a good decision.', false, 'Read the word “isn’t” again. What does a responsible student do first?', T),
      tf('easy', 'Our decisions affect our future.', true, 'Think of a student who studies hard every day.', on(pic('study_hard'), T)),
      fill('medium', 'If you think carefully before you decide, you will ___ problems.', 'avoid', ['make', 'love'], 'It means “stay away from”.'),
      mc('medium', 'He walks and looks at his phone in the street. What may be the consequence?', 'He may have an accident.', ['He may pass a test.', 'He may win a medal.', 'He may save water.'], 'Look at the car.', pic('cross_phone')),
      mc('medium', 'Which one is a smart choice?', 'studying before the test', ['sleeping very late before the test', 'playing all night', 'leaving your homework at home'], 'Which choice has a good result?')
    ] },
  { id: 'U3', lesson: 2, concept: 'The first conditional: if + present simple, will + infinitive (p 63 Tip 1)',
    explain: 'We use the first conditional to talk about the probable result of an action: if / when + present simple, will + infinitive. If you study hard, you’ll pass the test.',
    variants: [
      mc('easy', 'What do we use the first conditional for?', 'the probable result of an action', ['an action that ended yesterday', 'the name of a person', 'things we were doing'], 'Think: “If I do this, that will happen.”', T),
      fill('easy', 'If you study hard, you ___ pass the test.', 'will', ['did', 'were'], 'It is the word for the future.', on(pic('study_hard'), T)),
      mc('medium', 'After “if” we use the ___.', 'present simple', ['past simple', 'present continuous', 'infinitive with “to”'], 'Look at the verb: “If you study hard …”.'),
      mc('medium', 'After “will” we use the ___.', 'infinitive', ['verb with “-ed”', 'verb with “-ing”', 'verb with “-s”'], 'Look at the verb: “you’ll pass”. Does it have an ending?'),
      build('medium', ['You', 'will pass', 'the test', 'if you', 'study hard.'], ['studied'], 'This time the result comes first.', pic('pass_test'))
    ] },
  { id: 'U4', lesson: 2, concept: 'The first conditional: negative (p 63 Tip 1)',
    explain: 'If you don’t study hard, you won’t pass the test. I / you / we / they don’t; he / she / it doesn’t. won’t = will not.',
    variants: [
      fill('easy', 'If you don’t study hard, you ___ pass the test.', 'won’t', ['aren’t', 'didn’t'], 'It is the short form of “will not”.', T),
      fill('easy', 'If you ___ eat well, you won’t be strong.', 'don’t', ['doesn’t', 'isn’t'], 'Which negative goes with “you”?', T),
      fill('medium', 'If he ___ do his homework, his teacher will be angry.', 'doesn’t', ['didn’t', 'don’t'], 'he + present simple negative.', pic('angry_teacher')),
      mc('medium', '“Won’t” means ___.', 'will not', ['want to', 'do not', 'was not'], 'It is a short form of two words, and one of them is “not”.', T12),
      mc('medium', 'Which sentence is correct?', 'If she doesn’t train, she won’t win.', ['If she don’t train, she won’t win.', 'If she doesn’t train, she won’t wins.', 'If she won’t train, she doesn’t win.'], 'she + doesn’t in the “if” part, and won’t + infinitive in the result.')
    ] },
  { id: 'U5', lesson: 2, concept: 'Complete with the correct form (p 63 ex 6)',
    explain: 'If I have a school trip, I will get up very early. You’ll win the competition if you train well. You should listen to your teacher carefully. If he doesn’t do his homework, his teacher will be angry. What should I do to stay healthy?',
    variants: [
      fill('easy', 'If I have a school trip, I ___ get up very early.', 'will', ['would', 'am'], 'The result in the first conditional needs this word.', on(pic('wake_early'), T)),
      fill('medium', 'You’ll ___ the competition if you train well.', 'win', ['won', 'winning'], 'You’ll = you will. What comes after “will”?', pic('train')),
      fill('easy', 'You ___ listen to your teacher carefully.', 'should', ['shouldn’t', 'won’t'], 'Is it good advice or bad advice?', T),
      fill('medium', 'What should I ___ to stay healthy?', 'do', ['did', 'doing'], 'After “should” the verb has no ending.', pic('healthy')),
      mc('medium', 'You’ll win the competition ___ you train well.', 'if', ['but', 'or'], 'This word starts the condition.', pic('train'))
    ] },
  { id: 'U6', lesson: 2, concept: 'Should / shouldn’t for advice (p 63 Tip 2, ex 7)',
    explain: 'We use should / shouldn’t for advice: You should study hard. You shouldn’t waste your time. After should and shouldn’t we use the infinitive.',
    variants: [
      fill('easy', 'You ___ waste your time.', 'shouldn’t', ['should', 'must'], 'Is wasting time good or bad?', T),
      mc('easy', 'We use “should” and “shouldn’t” for ___.', 'advice', ['the past', 'numbers', 'surprise'], 'A good friend gives it to you when you have a problem.', T),
      mc('medium', 'Listen to the coach to avoid injury.\nRewrite it with should.', 'You should listen to the coach to avoid injury.', ['You should listening to the coach to avoid injury.', 'You shouldn’t listen to the coach to avoid injury.', 'You should listened to the coach to avoid injury.'], 'should + infinitive, and the meaning stays the same.', pic('coach')),
      mc('medium', 'Eat healthy food to feel strong.\nRewrite it with should.', 'You should eat healthy food to feel strong.', ['You should to eat healthy food to feel strong.', 'You should eating healthy food to feel strong.', 'You shouldn’t eat healthy food to feel strong.'], 'There is no “to” after “should”.', pic('healthy')),
      mc('medium', 'Don’t waste time on computer games.\nRewrite it with shouldn’t.', 'You shouldn’t waste time on computer games.', ['You shouldn’t wasting time on computer games.', 'You should waste time on computer games.', 'You shouldn’t to waste time on computer games.'], 'The word “don’t” goes away, and the verb keeps no ending.', pic('games_night')),
      build('medium', ['You', 'should', 'listen', 'to your', 'teacher.'], ['listens'], 'Person, advice word, verb.')
    ] },
  { id: 'U7', lesson: 2, concept: 'Find the mistake (p 63 ex 8)',
    explain: 'If Nawal doesn’t get to school early, she’ll skip the first lesson. We shouldn’t be careless when we cross the road. If you eat less sugar, you will be healthy and strong.',
    variants: [
      mc('easy', 'We should be careless when we cross the road.\nWhich word is wrong?', 'should', ['We', 'cross', 'road'], 'Is this good advice?', pic('cross_safe')),
      fill('easy', 'We ___ be careless when we cross the road.', 'shouldn’t', ['should', 'will'], 'It is dangerous to be careless there.', on(pic('cross_safe'), T)),
      mc('medium', 'If Nawal didn’t get to school early, she’ll skip the first lesson.\nWhich word is wrong?', 'didn’t', ['early', 'she’ll', 'first'], 'After “if” we need the present simple.'),
      fill('medium', 'If Nawal ___ get to school early, she’ll skip the first lesson.', 'doesn’t', ['didn’t', 'don’t'], 'Nawal = she, in the present.'),
      mc('medium', 'If you eat less sugar, you will being healthy and strong.\nWhich word is wrong?', 'being', ['eat', 'less', 'strong'], 'Look at the word after “will”.', pic('healthy')),
      fill('medium', 'If you eat less sugar, you will ___ healthy and strong.', 'be', ['being', 'are'], 'will + infinitive. The infinitive of “am, is, are” is …')
    ] },
  { id: 'U8', lesson: 2, boss: true, concept: 'Decisions and Consequences (Boss)',
    explain: 'if + present simple, will / won’t + infinitive. should / shouldn’t + infinitive for advice.',
    variants: [
      boss(mc('hard', 'If you ___ your homework first, you ___ time to play.', 'finish – will have', ['will finish – have', 'finished – will have', 'finish – had'], 'First gap: present simple. Second gap: will + infinitive.')),
      boss(table('Good advice or bad advice?', ['should', 'shouldn’t'], ['listen to your teacher', 'waste your time', 'eat healthy food', 'be careless on the road'], [0, 1, 0, 1], 'Say each one to a friend. Is it good for him?', 'You …')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['If I rest, I will feel better.', 'You will win if you train.', 'She shouldn’t eat many sweets.', 'If he will come, I will be happy.'], [0, 1, 2], 'We don’t use “will” after “if”.')),
      boss(mc('hard', 'He sleeps late every night. What is the best sentence?', 'If he sleeps late, he will be tired at school.', ['If he slept late, he will be tired at school.', 'If he sleeps late, he is be tired at school.', 'If he will sleep late, he tired at school.'], 'Check the verb after “if” first, then the result.')),
      boss(build('hard', ['If she', 'doesn’t study,', 'she', 'won’t pass', 'the test.'], ['won’t passes'], 'The condition comes first, and it ends with a comma.'))
    ] }
);

/* ---------- Lesson 3 · An Interview with an Athlete (pp 64-65) ---------- */
IDEAS.push(
  { id: 'V1', lesson: 3, concept: 'Adam’s problem (p 64)',
    explain: 'Adam is a young athlete. Last year, he injured his foot during training before a big race. He had to choose between taking a risk and running, or resting and missing the race.',
    variants: [
      mc('easy', 'What is the name of the athlete?', 'Adam', ['Youssef', 'Omar', 'Akmal'], 'Look for his name in the dialog “A Wise Decision”.', on(pic('interview'), T)),
      mc('easy', 'What did Adam injure?', 'his foot', ['his hand', 'his head', 'his back'], 'Runners need this part of the body the most.', on(pic('interview'), T)),
      mc('medium', 'When did he get injured?', 'during training', ['during the big race', 'on the way to school', 'after he won the medal'], 'It was before the race.'),
      mc('medium', 'What were Adam’s two options?', 'run in the race or rest and miss it', ['change his coach or his school', 'run in the race or play football', 'buy new shoes or sell his medal'], 'He was injured, and the race was near.', pic('adam_line')),
      fill('medium', 'He could take a ___ and run with a bad foot.', 'risk', ['medal', 'rest'], 'Something bad may happen if he runs.', pic('adam_line'))
    ] },
  { id: 'V2', lesson: 3, concept: 'Adam’s decision (p 64, p 65 ex 2)',
    explain: 'Adam used problem-solving skills and talked to his coach. He thought: “If I run, it will make the injury worse. And if I rest, I will recover fully for the next race.” He decided he shouldn’t run.',
    variants: [
      mc('easy', 'Who did Adam talk to?', 'his coach', ['his doctor', 'his brother', 'his classmate'], 'This person helps him in training.', on(pic('adam_line'), T)),
      fill('easy', 'His coach had a big ___ on him.', 'influence', ['injury', 'race'], 'It means that his words can change what Adam thinks.', T),
      mc('medium', 'Why did the athlete choose not to run the race?', 'Running would make his injury worse.', ['He didn’t like his coach.', 'He was late for the race.', 'He had a test on that day.'], 'Think about his foot.', pic('adam_line')),
      fill('medium', '“If I rest, I will ___ fully for the next race.”', 'recover', ['injure', 'miss'], 'It means “get well again”.', pic('adam_rest')),
      fill('medium', '“If I run, it will ___ the injury worse.”', 'make', ['made', 'makes'], 'What is the form after “will”?'),
      mc('medium', 'What skills did Adam use?', 'problem-solving skills', ['cooking skills', 'drawing skills', 'computer skills'], 'He was in a difficult situation and he found an answer.')
    ] },
  { id: 'V3', lesson: 3, concept: 'The result and Adam’s advice (p 64)',
    explain: 'It was a wise choice. The impact was positive because he recovered and won a gold medal in the next race. His advice: think carefully and ask for advice before taking a risk.',
    variants: [
      mc('easy', 'What did Adam win in the next race?', 'a gold medal', ['a new car', 'a school trip', 'a silver cup'], 'It is a prize for the first place.', T),
      fill('easy', 'The impact of his choice was ___.', 'positive', ['negative', 'careless'], 'He recovered, and then he won.', on(pic('adam_gold'), T)),
      mc('medium', 'What advice does Adam give to young athletes?', 'Think carefully before taking a risk.', ['Run when you are injured.', 'Never talk to your coach.', 'Take a risk every day.'], 'How did he make his own choice?', pic('interview')),
      fill('medium', '“If you make a wise decision, you ___ a better future in sports.”', 'will have', ['had', 'having'], 'It is the result part of the first conditional.'),
      tf('easy', 'Adam won the medal in the race that he missed.', false, 'Which race was it: the big race or the next one?', T)
    ] },
  { id: 'V4', lesson: 3, concept: 'Main idea and type of text (p 65)',
    explain: 'The text is an interview: one person asks and the other answers. The main idea: a young athlete made a wise decision after thinking and asking for advice.',
    variants: [
      mc('easy', 'This text is ___.', 'an interview', ['a personal letter', 'a newspaper article', 'a social media post'], 'One person asks questions, and the other answers.', T),
      mc('medium', 'What is the main idea of the text?', 'Adam made a wise decision before a race.', ['Adam bought new sports shoes.', 'Adam became a famous coach.', 'Adam stopped playing sports.'], 'Read the title of the dialog again.'),
      mc('medium', 'The person who asks the questions is the ___.', 'interviewer', ['athlete', 'coach', 'patient'], 'The name comes from the type of the text.'),
      mc('medium', 'Which question can the interviewer ask Adam?', 'What did you decide?', ['What did you decided?', 'What you decide?', 'What do you decided?'], 'After “did” use the infinitive.', pic('interview'))
    ] },
  { id: 'V5', lesson: 3, concept: 'Words: decision, injury, recover, influence, impact, risk (p 65 ex 3)',
    explain: 'Last summer, I had to make a big decision. My father’s advice had a great influence on my decision. I had a bad injury. I couldn’t take a risk and play, but I got a rest, which helped me to recover. This accident had a great impact on my way of taking decisions.',
    variants: [
      fill('easy', 'Last summer, I had to make a big ___.', 'decision', ['injury', 'recover'], 'The verb “make” goes with this word.', on(pic('t_sign'), T)),
      fill('easy', 'Before I started training, I had a bad ___.', 'injury', ['decision', 'advice'], 'Part of my body was hurt.', on(pic('t_bandage'), T)),
      fill('medium', 'I couldn’t take a ___ and play.', 'risk', ['recover', 'injury'], 'The verb “take” goes with this word. Something bad may happen.'),
      fill('medium', 'I got a rest, which helped me to ___.', 'recover', ['influence', 'decision'], 'You need a verb here. It means “get better”.', pic('adam_rest')),
      fill('medium', 'This accident had a great ___ on my way of taking decisions.', 'impact', ['recover', 'injury'], 'It is a short word for “effect”.'),
      fill('medium', 'My father’s advice had a great ___ on my decision.', 'influence', ['risk', 'injury'], 'His words changed the way I think.', pic('ask_parents_h'))
    ] },
  { id: 'V6', lesson: 3, concept: 'Synonyms (p 65 Tip, ex 4)',
    explain: 'Synonym = a word with the same meaning: big → large, consequence → result, decision → choice.',
    variants: [
      mc('easy', 'What is a synonym?', 'a word with the same meaning', ['a word with an opposite meaning', 'a word with one letter', 'a word that ends in “-ed”'], '“big” and “large” are synonyms.', T),
      mc('easy', 'What is a synonym of “consequence”?', 'result', ['cause', 'rule', 'source'], 'It comes after the action, not before it.', T),
      mc('easy', 'What is a synonym of “decision”?', 'choice', ['question', 'risk', 'cause'], 'You find this word in the title of the unit.', on(pic('t_sign'), T)),
      mc('medium', 'Which two words are synonyms?', 'big – large', ['hot – cold', 'wise – foolish', 'positive – negative'], 'Which pair has the same meaning?'),
      mc('medium', 'The impact was positive. “Impact” means ___.', 'effect', ['race', 'reason', 'advice'], 'It is what happens because of something.')
    ] },
  { id: 'V7', lesson: 3, concept: 'Antonyms (p 65 Tip, ex 4)',
    explain: 'Antonym = a word with an opposite meaning: hot → cold, wise → foolish, positive → negative, responsible → careless.',
    variants: [
      mc('easy', 'What is an antonym?', 'a word with an opposite meaning', ['a word with the same meaning', 'a word that ends in “-ing”', 'a word for a person'], '“hot” and “cold” are antonyms.', T),
      mc('easy', 'His project has a positive impact on us.\nWhat is an antonym of “positive”?', 'negative', ['helpful', 'fair', 'careful'], 'In math it is the sign “–”.', T),
      mc('medium', 'Mr. Nader is a wise man.\nWhat is an antonym of “wise”?', 'foolish', ['sensible', 'lazy', 'clever'], 'This person makes bad decisions because he doesn’t think.'),
      mc('medium', 'You should be responsible for your decisions.\nWhat is an antonym of “responsible”?', 'careless', ['careful', 'smart', 'important'], 'Look for the ending that means “without”.'),
      mc('medium', 'Which two words are antonyms?', 'hot – cold', ['big – large', 'decision – choice', 'consequence – result'], 'Which pair has opposite meanings?')
    ] },
  { id: 'V8', lesson: 3, boss: true, concept: 'An Interview with an Athlete (Boss)',
    explain: 'Adam injured his foot, talked to his coach, rested, recovered and won a gold medal in the next race.',
    variants: [
      boss(order('Put Adam’s story in order.', ['He injured his foot.', 'He talked to his coach.', 'He rested and recovered.', 'He won a gold medal.'], 'Start with the problem and end with the prize.', {})),
      boss(table('Synonyms or antonyms?', ['synonyms', 'antonyms'], ['decision – choice', 'wise – foolish', 'consequence – result', 'positive – negative'], [0, 1, 0, 1], 'Same meaning or opposite meaning?', 'Words')),
      boss(multi('What helped Adam to decide? Choose all the correct answers.', ['He talked to his coach.', 'He used problem-solving skills.', 'He thought about the consequences.', 'He watched a film.'], [0, 1, 2], 'One of them is not in the interview.')),
      boss(mc('hard', 'What was the risk if Adam ran the race?', 'His injury would get worse.', ['He would get a new coach.', 'He would recover faster.', 'He would miss the race.'], 'A risk is the chance of something bad.')),
      boss(build('hard', ['If you', 'make', 'a wise decision,', 'you will have', 'a better future.'], ['you had'], 'The condition comes first.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Dream Team, Chapter One "Never Give Up" (pp 66-67) ---------- */
IDEAS.push(
  { id: 'W1', lesson: 4, concept: 'Words: create, ignore, honesty, give up (p 67 ex 3)',
    explain: 'create: to make or invent something new. ignore: not to listen or give attention to someone or something. honesty: being honest and having strong moral principles. give up: to stop.',
    variants: [
      term('easy', 'To make or invent something new.', 'create', ['ignore', 'give up', 'test'], 'The children want to do this for the fair.', on(pic('zain_design'), T)),
      term('easy', 'To stop.', 'give up', ['create', 'lead', 'respect'], 'It has two words, and it is in the title of the chapter.', T),
      term('medium', 'Not to listen or give attention to someone.', 'ignore', ['create', 'improve', 'agree'], 'It happened to Lily’s ideas.'),
      term('medium', 'Being honest and having strong moral principles.', 'honesty', ['curiosity', 'friendship', 'invention'], 'It is a noun that ends in “-ty”.'),
      match(['create', 'ignore', 'honesty', 'give up'], ['to make or invent something new', 'not to listen or give attention', 'having strong moral principles', 'to stop'], 'Only one of them is not a verb.')
    ] },
  { id: 'W2', lesson: 4, concept: 'The invention fair and the team (p 66)',
    explain: 'In the cheerful village, there is an annual invention fair. Sara, Omar, Zain, and two new friends, Lily and Karim, decided to build a Water-Saving Machine.',
    variants: [
      mc('easy', 'What is there every year in the village?', 'an invention fair', ['a science exam', 'a football match', 'a swimming race'], 'Children show useful things that they made.', T),
      tf('easy', 'There was a science exam in the cheerful village.', false, 'Were the children excited or nervous?', T),
      mc('medium', 'What did the children decide to build?', 'a Water-Saving Machine', ['a flying car', 'a new school', 'a talking robot'], 'Look at the pipes and the tap.', pic('t_pipes')),
      mc('medium', 'Who are the two new friends?', 'Lily and Karim', ['Sara and Omar', 'Zain and Sara', 'Omar and Zain'], 'Three of the children were friends before: Sara, Omar and Zain.'),
      fill('medium', 'An annual fair happens once every ___.', 'year', ['week', 'day'], 'Your birthday also comes once in this time.')
    ] },
  { id: 'W3', lesson: 4, concept: 'The problem in the first meeting (p 66, p 67 ex 4 and 6)',
    explain: 'In their first meeting, Omar wanted to finish quickly and take the lead. Lily felt left out because her ideas were ignored.',
    variants: [
      tf('easy', 'Omar wanted to take the lead and finish quickly.', true, 'Look at the boy in front.', on(pic('omar_lead'), T)),
      mc('easy', 'How did Lily feel in the first meeting?', 'left out', ['proud', 'excited', 'bored'], 'She stands alone, and nobody listens to her.', on(pic('lily_left'), T)),
      mc('medium', 'Why did Lily feel left out?', 'Her ideas were ignored.', ['She came late.', 'She lost her notebook.', 'She didn’t like water.'], 'Did the others listen to her?', pic('lily_left')),
      mc('medium', 'What did Omar want in the first meeting?', 'to finish quickly and lead the team', ['to go home and sleep', 'to listen to everyone', 'to give up'], 'He was in a hurry.', pic('omar_lead')),
      fill('medium', 'To “take the lead” means to be the ___ of the group.', 'leader', ['guest', 'visitor'], 'The others follow this person.')
    ] },
  { id: 'W4', lesson: 4, concept: 'Who said it? (p 66, p 67 ex 5)',
    explain: 'Sara said, “We need to be fair. Everyone’s ideas matter.” Karim said, “We must have honesty. Let’s make honest choices and think carefully.” Sara reminded them, “Determination! We can’t give up.”',
    variants: [
      mc('easy', '“We need to be fair. Everyone’s ideas matter.”\nWho said it?', 'Sara', ['Omar', 'Zain', 'Lily'], 'She stopped and said it gently.', T),
      mc('medium', '“We must have honesty. Let’s make honest choices and think carefully.”\nWho said it?', 'Karim', ['Sara', 'Omar', 'Lily'], 'He is one of the two new friends.'),
      mc('medium', '“Determination! We can’t give up.”\nWho reminded the team?', 'Sara', ['Karim', 'Zain', 'Omar'], 'The same person also spoke about being fair.'),
      tf('easy', 'Karim told the group to give up after the first idea failed.', false, 'What is the title of the chapter?', T),
      fill('medium', 'Give everyone the same chance. Be ___.', 'fair', ['careless', 'late'], 'Sara used this word when Lily was sad.')
    ] },
  { id: 'W5', lesson: 4, concept: 'Each member has a role (p 67)',
    explain: 'Zain designed the model. Omar fixed the pipes. Lily suggested eco-friendly materials. Karim tested the water flow, and Sara kept everyone organized.',
    variants: [
      mc('easy', 'What role did Omar have in the team?', 'He fixed the pipes.', ['He designed the model.', 'He tested the water flow.', 'He kept everyone organized.'], 'He worked with a tool in his hand.', T),
      mc('medium', 'What did Zain do?', 'He designed the model.', ['He fixed the pipes.', 'He suggested materials.', 'He tested the water flow.'], 'He needed paper and a pencil.'),
      mc('medium', 'What did Lily suggest?', 'eco-friendly materials', ['a bigger village', 'a new leader', 'a shorter name'], 'She cares about the environment.', pic('lily_eco')),
      mc('medium', 'Look at the picture. What is Karim testing?', 'the water flow', ['the weather', 'the food', 'the car'], 'What is coming out of the tap?', pic('karim_flow')),
      mc('medium', 'What did Sara do for the team?', 'She kept everyone organized.', ['She fixed the pipes.', 'She designed the model.', 'She bought the pipes.'], 'Look at the tools on the table: are they in order?', pic('sara_list_r'))
    ] },
  { id: 'W6', lesson: 4, concept: 'Never give up: teamwork (pp 66-67)',
    explain: 'They agreed to respect each other and give everyone a chance to speak. Even when their ideas failed at first, they kept trying. The more they worked together, the stronger their friendship became.',
    variants: [
      mc('easy', 'What did the children do when their ideas failed?', 'They kept trying.', ['They went home.', 'They stopped the project.', 'They had a fight.'], 'Read the title of the chapter again.', on(pic('try_again'), T)),
      fill('easy', 'They agreed to ___ each other.', 'respect', ['ignore', 'forget'], 'They want to be kind and fair.', T),
      mc('medium', 'What did all the children agree to do?', 'give everyone a chance to speak', ['let Omar decide everything', 'work alone at home', 'finish without testing'], 'Now nobody’s ideas are ignored.', pic('sara_fair')),
      fill('medium', 'The more they worked together, the ___ their friendship became.', 'stronger', ['weaker', 'smaller'], 'Look at how they stand.', pic('friends')),
      fill('medium', 'They used their curiosity and good ___ to improve the machine.', 'judgment', ['weather', 'holiday'], 'It helps you make the right decision.'),
      tf('easy', 'The children improved the machine step by step.', true, 'Did they work slowly and together, or all at once?', T)
    ] },
  { id: 'W7', lesson: 4, boss: true, concept: 'Never Give Up (Boss)',
    explain: 'The team had a problem, spoke honestly, respected each other, tried again and improved the machine.',
    variants: [
      boss(order('Put the story in order.', ['The children chose their project.', 'Lily felt left out.', 'Sara said, “We need to be fair.”', 'They improved the machine together.'], 'Sara spoke because someone was sad.', {})),
      boss(table('Who did it?', ['Omar', 'Zain', 'Lily', 'Karim'], ['fixed the pipes', 'tested the water flow', 'suggested eco-friendly materials', 'designed the model'], [0, 3, 2, 1], 'Which tool or thing did each person need?', 'Work')),
      boss(multi('What helped the team? Choose all the correct answers.', ['fairness', 'honesty', 'determination', 'ignoring ideas'], [0, 1, 2], 'One of them made Lily sad.')),
      boss(mc('hard', 'What is the lesson of the chapter?', 'A team succeeds when everyone is heard and nobody gives up.', ['A team needs only one person to think.', 'It is better to finish quickly.', 'New friends shouldn’t join a team.'], 'What changed after Sara and Karim spoke?')),
      boss(build('hard', ['Even when', 'their ideas', 'failed at first,', 'they', 'kept trying.'], ['kept try'], 'Start with the problem.'))
    ] }
);

/* ---------- Lesson 5 · Asking for and Giving Advice (pp 68-69) ---------- */
IDEAS.push(
  { id: 'X1', lesson: 5, concept: 'Give advice with should / shouldn’t (p 68)',
    explain: 'You should ask your teacher for help. You shouldn’t waste your time on video games. should / shouldn’t + infinitive.',
    variants: [
      fill('easy', 'You ___ ask your teacher for help.', 'should', ['shouldn’t', 'don’t'], 'Is it a good idea when a lesson is difficult?', on(pic('ask_teacher'), T)),
      fill('easy', 'You ___ waste your time on video games.', 'shouldn’t', ['should', 'will'], 'Look at the boy: is this good for him?', on(pic('games_night'), T)),
      fill('medium', 'You should ___ your teacher for help.', 'ask', ['asking', 'asks'], 'The verb after “should” has no ending.', pic('ask_teacher')),
      mc('medium', 'Which one is advice?', 'You should sleep early.', ['She slept early yesterday.', 'Is he sleeping now?', 'They were asleep.'], 'Look for the advice word.'),
      mc('medium', 'How do you ask for advice?', 'What should I do?', ['What did I do?', 'What I should do?', 'What should I doing?'], 'Question word + should + I + infinitive.')
    ] },
  { id: 'X2', lesson: 5, concept: 'What is the best advice? (p 68, situations 1-2)',
    explain: 'Rodina is nervous about a test: she should make a study plan. Roqia spends a lot of time playing video games: she should do her schoolwork first.',
    variants: [
      mc('easy', 'Rodina is nervous about a big test. She doesn’t know how to study. What is the best advice?', 'You should make a study plan.', ['You should stop studying.', 'You shouldn’t open your books.', 'You should play all night.'], 'Which one helps her before the test?', pic('nervous')),
      mc('medium', 'Rodina is still worried. What else can you say?', 'If you study a little every day, you will feel ready.', ['If you don’t study, you will feel ready.', 'If you studied, you feel ready.', 'If you sleep in class, you will understand.'], 'Check the meaning and the grammar.', pic('nervous')),
      mc('easy', 'Roqia spends a lot of time playing video games. What is the best advice?', 'You should finish your schoolwork first.', ['You should buy more games.', 'You should play until midnight.', 'You shouldn’t go to school.'], 'Look at her bag and books.', pic('roqia_games')),
      fill('medium', 'Roqia, you ___ play video games all day.', 'shouldn’t', ['should', 'won’t to'], 'It is bad for her schoolwork.', pic('roqia_games')),
      mc('medium', 'What is the consequence if Roqia plays all day?', 'She won’t do well at school.', ['She will get better grades.', 'She will finish her homework early.', 'She will read more books.'], 'She has no time for her books.')
    ] },
  { id: 'X3', lesson: 5, concept: 'What is the best advice? (pp 68-69, situations 3-5)',
    explain: 'Save birthday money for something bigger. Start school projects early. Try different hobbies to find the one you like.',
    variants: [
      mc('easy', 'Your friend wants to buy something big later. What should he do with his birthday money?', 'He should save it.', ['He should lose it.', 'He should spend it all today.', 'He should forget it at school.'], 'If he buys small things today, what will be left for the big one?', T),
      mc('medium', 'Your friend always leaves school projects until the last minute. What is the best advice?', 'You should start early and do a little every day.', ['You should start on the last night.', 'You shouldn’t do your projects.', 'You should work without a plan.'], 'He is tired and stressed. Why?', pic('last_minute')),
      mc('medium', 'Your friend wants a new hobby but doesn’t know where to start. What is the best advice?', 'You should try different activities.', ['You shouldn’t try anything new.', 'You should sleep in your free time.', 'You should do only homework.'], 'There are a few things in front of him.', pic('hobbies')),
      fill('medium', 'If you start your project early, you ___ be stressed.', 'won’t', ['didn’t', 'aren’t'], 'It is the result, it is negative, and it is about the future.', pic('last_minute')),
      fill('medium', 'If he ___ his money, he will buy a bike.', 'saves', ['saved', 'will save'], 'After “if”: present simple with “he”.', pic('money'))
    ] },
  { id: 'X4', lesson: 5, concept: 'How to write a blog post (p 69 Tip)',
    explain: 'To write a blog post: start with a title that gets people interested, give details about the topic, use images related to the topic, and end with a call to action.',
    variants: [
      mc('easy', 'What do you start a blog post with?', 'an interesting title', ['a call to action', 'your phone number', 'a full stop'], 'Readers see it first.', on(pic('online'), T)),
      mc('easy', 'What kind of images do you use in a blog post?', 'images related to the topic', ['any images you find', 'images of numbers only', 'images without a topic'], 'A post about sport needs sport pictures.', T),
      mc('medium', 'How do you end a blog post?', 'with a call to action', ['with a title', 'with a new problem', 'with a shopping list'], 'You ask your readers to do something.'),
      mc('medium', 'Which sentence is a call to action?', 'Write your advice in the comments!', ['My name is Hany.', 'It was a sunny day.', 'I had a problem last week.'], 'Which one asks the reader to do something?'),
      order('Put the steps of a blog post in order.', ['Write an interesting title.', 'Give details about the topic.', 'End with a call to action.'], 'The title is at the top.', {})
    ] },
  { id: 'X5', lesson: 5, concept: 'Exclamation point (p 69)',
    explain: 'We use the exclamation point (!) at the end of a sentence to express strong emotion or emphasis, such as surprise, excitement, anger, or joy: That movie was fantastic!',
    variants: [
      mc('easy', 'What do we use the exclamation point for?', 'strong emotion', ['asking questions', 'joining two words', 'writing numbers'], 'Think of surprise, anger, or joy.', T),
      mc('easy', 'That movie was fantastic\nWhich mark do we add?', '!', ['?', ',', ':'], 'Look at their faces. They are very excited.', on(pic('cinema'), T)),
      mc('medium', 'Be careful. The floor is wet\nWhich mark shows strong emotion here?', '!', ['?', ',', ':'], 'You want to stop someone quickly.', pic('wet_floor')),
      mc('medium', 'Where do we put the exclamation point?', 'at the end of the sentence', ['at the start of the sentence', 'after every word', 'before the verb'], 'It is in the same place as the period.'),
      mc('medium', 'Which sentence needs an exclamation point?', 'What a great surprise', ['Where do you live', 'What time is it', 'Do you like tea'], 'Three of them are questions.')
    ] },
  { id: 'X6', lesson: 5, concept: 'Add the correct punctuation (p 69 Practice)',
    explain: 'I like pizza, ice cream, and cake. Where is my pencil? Wow! That’s a big dog! My brother has two cats. Do you like to play football?',
    variants: [
      mc('easy', 'Where is my pencil\nWhich mark do we add?', '?', ['!', '.', ','], 'It starts with a question word.', on(pic('pencil'), T)),
      mc('easy', 'My brother has two cats\nWhich mark do we add?', '.', ['?', ',', ':'], 'It is a normal sentence, and it gives information.', on(pic('two_cats'), T)),
      mc('easy', 'Do you like to play football\nWhich mark do we add?', '?', ['.', ',', ':'], 'You wait for the answer “yes” or “no”.', T),
      mc('medium', 'Which sentence is correct?', 'I like pizza, ice cream, and cake.', ['I like pizza ice cream and cake?', 'I, like pizza ice cream, and cake.', 'I like, pizza ice cream and cake.'], 'Put a comma between the things in the list.', pic('sweets')),
      mc('medium', 'Which sentence shows surprise?', 'Wow! That’s a big dog!', ['Wow? That’s a big dog?', 'Wow, that’s a big dog,', 'Wow: that’s a big dog.'], 'Look for the mark of strong emotion.', pic('big_dog'))
    ] },
  { id: 'X7', lesson: 5, boss: true, concept: 'Asking for and Giving Advice (Boss)',
    explain: 'Use should / shouldn’t for advice, the first conditional for the result, and the correct mark at the end of each sentence.',
    variants: [
      boss(table('Which mark does each sentence need?', ['?', '.', '!'], ['What should I do', 'I have a brother', 'Wow, that is amazing', 'Can you help me'], [0, 1, 2, 0], 'Question, information, or strong emotion?', 'Sentence')),
      boss(mc('hard', 'A: I am always late for school. What ___ I do?  B: You ___ sleep early.', 'should – should', ['should – shouldn’t', 'did – should', 'will – shouldn’t'], 'A asks for advice, and B gives good advice.')),
      boss(multi('Which are good advice for a student before a test? Choose all the correct answers.', ['You should sleep early.', 'You should make a study plan.', 'You shouldn’t waste your time.', 'You should study only on the last night.'], [0, 1, 2], 'One of them makes the student stressed.')),
      boss(mc('hard', 'Which sentence is correct?', 'You should ask for advice if you have a problem.', ['You should asked for advice if you have a problem.', 'You should to ask for advice if you have a problem.', 'You should ask for advice if you will have a problem.'], 'Check the verb after “should”, then the verb after “if”.')),
      boss(build('hard', ['You shouldn’t', 'leave', 'your projects', 'until', 'the last minute.'], ['leaving'], 'Start with the advice word.'))
    ] }
);

/* ---------- Lesson 6 · Team-Project Roundtable + Assessment Corner (pp 70-71) ---------- */
IDEAS.push(
  { id: 'Y1', lesson: 6, concept: 'Classroom rules: should / shouldn’t (p 70)',
    explain: 'The poster has at least 6 rules: 3 with should and 3 with shouldn’t. It has drawings or pictures, and it is colorful and easy to read.',
    variants: [
      fill('easy', 'You ___ raise your hand before you speak.', 'should', ['shouldn’t', 'won’t'], 'Look at the girl in the front.', on(pic('hand_up'), T)),
      fill('easy', 'You ___ talk when the teacher is explaining.', 'shouldn’t', ['should', 'will'], 'Can the two boys hear the teacher?', on(pic('talk_class'), T)),
      fill('medium', 'You should ___ the classroom clean.', 'keep', ['keeping', 'kept'], 'Infinitive after “should”.', pic('litter_bin')),
      mc('easy', 'How many rules does the poster need?', 'at least 6', ['only 1', 'at least 20', 'only 2'], 'There are 3 with “should” and 3 with “shouldn’t”.', T),
      mc('medium', 'How should the poster look?', 'colorful and easy to read', ['dark and full of long texts', 'very small and empty', 'difficult to read'], 'The whole class will read it on the wall.')
    ] },
  { id: 'Y2', lesson: 6, concept: 'Assessment: vocabulary meanings (p 71 section A ex 1)',
    explain: 'decision: a choice you make. consequence: the result of an action. risk: the chance of something bad happening. responsible: doing the right thing.',
    variants: [
      term('easy', 'The result of an action.', 'consequence', ['decision', 'risk', 'benefit'], 'It comes after you do something.', T),
      term('easy', 'The chance of something bad happening.', 'risk', ['goal', 'decision', 'honesty'], 'It has four letters. You “take” it.', on(pic('cross_phone'), T)),
      term('medium', 'Doing the right thing.', 'responsible', ['careless', 'negative', 'foolish'], 'It is the opposite of “careless”.', pic('litter_bin')),
      match(['decision', 'consequence', 'risk', 'responsible'], ['a choice you make', 'the result of an action', 'the chance of something bad', 'doing the right thing'], 'Three of them are nouns, and one is an adjective.')
    ] },
  { id: 'Y3', lesson: 6, concept: 'Assessment: complete with the words (p 71 section A ex 2)',
    explain: 'Omar is very responsible. Climbing the mountain without a guide is a big risk. Every action has a consequence. He made a good decision to study before the test.',
    variants: [
      fill('easy', 'Omar is very ___. He always finishes his homework on time.', 'responsible', ['risk', 'careless'], 'He does the right thing.', on(pic('responsible'), T)),
      fill('easy', 'Climbing the mountain without a guide is a big ___.', 'risk', ['responsible', 'goal'], 'He may fall or lose his way.', on(pic('climb'), T)),
      fill('medium', 'Every action has a ___, so think before you act.', 'consequence', ['responsible', 'guide'], 'Something happens after every action.'),
      fill('medium', 'He made a good ___ to study before the test.', 'decision', ['risk', 'consequence'], 'The verb “make” goes with it.', pic('study_eng'))
    ] },
  { id: 'Y4', lesson: 6, concept: 'Assessment: language (p 71 section B)',
    explain: 'If I study hard, I will get good grades. You should go to bed early before the test. If she eats too much candy, she will feel sick. You should ask your parents for advice. If she is late, the teacher will be angry. If he doesn’t come, we’ll leave without him.',
    variants: [
      fill('easy', 'If I study hard, I ___ good grades.', 'will get', ['got', 'getting'], 'It is the result part of the first conditional.', on(pic('pass_test'), T)),
      fill('easy', 'You should ___ to bed early before the test.', 'go', ['goes', 'going'], 'After “should” the verb has no ending.', on(pic('sleep'), T)),
      fill('medium', 'If she eats too much candy, she ___ sick.', 'will feel', ['felt', 'feeling'], 'It is the result of eating too much candy.', pic('candy_sick')),
      fill('medium', 'You should ___ your parents for advice.', 'ask', ['asking', 'asked'], 'Use the infinitive.', pic('ask_parents_h')),
      fill('medium', 'If she ___ late, the teacher will be angry.', 'is', ['will be', 'was'], 'After “if” we use the present simple.'),
      fill('medium', 'If he ___, we’ll leave without him.', 'doesn’t come', ['won’t come', 'didn’t come'], 'Present simple negative with “he”.', pic('bus_wait'))
    ] },
  { id: 'Y5', lesson: 6, concept: 'Looking back at the unit: smart choices (pp 60-70)',
    explain: 'A smart choice needs thinking, advice and looking at the consequences. If we don’t think carefully, we may make mistakes.',
    variants: [
      mc('easy', 'What does it mean to make a smart choice?', 'to think about the results before you choose', ['to choose the first thing you see', 'to let others choose for you', 'to choose very quickly'], 'Remember Youssef and Adam.', T),
      mc('medium', 'What can happen if we don’t think carefully before making a choice?', 'We may make mistakes.', ['We will always win.', 'We will have no problems.', 'We will be more responsible.'], 'Remember Youssef’s last sentence at the party.'),
      mc('medium', 'What did Youssef and Adam both do?', 'They thought before they decided.', ['They won a gold medal.', 'They had a birthday party.', 'They built a machine.'], 'Look for something that is in both texts.'),
      mc('medium', 'Who can you ask for advice when you have a problem?', 'your parents or your teacher', ['a careless person', 'nobody at all', 'a stranger online'], 'These people know you and care about you.')
    ] },
  { id: 'Y6', lesson: 6, boss: true, concept: 'Unit check: Smart Choices (Boss)',
    explain: 'Words: decision, consequence, risk, responsible. Grammar: first conditional and should / shouldn’t.',
    variants: [
      boss(table('Match each person to the text.', ['Youssef', 'Adam', 'Sara'], ['won a gold medal', 'planned a birthday party', 'said “We need to be fair.”', 'injured his foot'], [1, 0, 2, 1], 'One is an athlete, one had a party, and one is in the Dream Team.', 'What')),
      boss(mc('hard', 'You ___ take a big risk. If you ___ careful, you will be safe.', 'shouldn’t – are', ['should – are', 'shouldn’t – will be', 'should – were'], 'First: good advice. Second: the present simple after “if”.')),
      boss(multi('What do you do before a big decision? Choose all the correct answers.', ['evaluate your options', 'ask for advice', 'think about the consequences', 'decide without thinking'], [0, 1, 2], 'One of them is careless.')),
      boss(mc('hard', 'Which sentence is correct?', 'If you make a good decision, the impact will be positive.', ['If you will make a good decision, the impact is positive.', 'If you made a good decision, the impact will positive.', 'If you make a good decision, the impact will being positive.'], 'Check the verb after “if” and the verb after “will”.')),
      boss(build('hard', ['We should', 'think carefully', 'before', 'we make', 'a decision.'], ['we making'], 'Start with the advice.'))
    ] }
);

window.IDEAS = IDEAS;
})();
