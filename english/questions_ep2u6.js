/* English · Prep 2 · Term 1 · Unit 6 "Young Innovators" · ministry book "English Preparatory 2" (Student's Book), first term 2026/2027 (book pages 87-98)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Making Your Ideas Happen (pp 88-89) · 2 Inspiring Innovators + first and second conditionals (pp 90-91)
            3 A Man of Impact (p 92) · 4 Story Time: The Adventure of the Hidden Island, Chapter Three (pp 93-94)
            5 Let's Talk (pp 95-96) · 6 A biography about Ahmed Idris (p 97) + Assessment Corner (p 98).
   Idea ids: old letters go on with new numbers: F6-F11, G7-G12, H8-H12, I6-I9, J6-J10, K7-K12.
   Boss ideas: F11, G12, H12, I9, J10, K12.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · some timed (12-15 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, jobs ep2u6* on branch images), english/assets/p2i_*.webp; fig 'photo'. No real person (Zewail, Hany Azer, Ahmed Idris) is drawn.
   Review notes:
   - Listening is not asked: the audio of Zewail's biography (QR code, p 90, ex 2-4) has no printed text in the unit's pages. The Listening Tip and the vocabulary (p 91 ex 5) ARE asked.
   - Open tasks are not asked: "Before you start" questions, p 89 ex 6-7, p 91 ex 6, p 94 ex 5 question 3, p 95 question 4 (opinion), p 96 ex 3 (own role-play), p 97 Your Task, p 98 C.
   - p 94 ex 5 question 2 "Why do group names make people kinder?" is not asked: the story gives no answer (owner agreed, 25 Dec 2026).
   - Answers of p 88-89, 91, 92, 94, 96, 97, 98 are not printed; they follow the texts, the Tip box and the word boxes, and were compared (25 Dec 2026)
     with the answer files of Gem (Al-Adwaa) and Bit by Bit, first term 2027: no contradiction.
   - Two right answers: "If I were / was a bird" (was is never a wrong option) · "If I had a car, I would drive" / "If I have a car, I will drive" (the if-part is given)
     · p 96 gaps 1 and 4 (solar-powered / water saving are never wrong options of each other) · p 98 A4 (solution is never a wrong option of impact).
   - p 98 B1 prints "(wins)" in brackets: the site writes the verb as "win". */
(function () {
window.CHAPTER = { id: 'ep2u6', title: 'Young Innovators' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });
const LAB = {
  drip_tap: 'A boy looking at a kitchen tap', plan_draw: 'A boy with a pencil and a big sheet of paper', build_model: 'A boy with cardboard, sticks and glue', test_model: 'A boy watching a small toy car on the ground',
  fix_model: 'A boy with a screwdriver and a small machine', show_model: 'Three boys around a table with a small windmill', t_model: 'A small cardboard windmill on a table', t_plan: 'A drawing of a machine on a desk',
  t_solar: 'A big blue panel on a stand in the sun', t_medal: 'A gold medal in a box', t_hourglass: 'Sand falling in a glass beside papers', lab: 'A table with a microscope and glass flasks', study_hard: 'A boy with books under a lamp at night',
  rain_home: 'A boy on a sofa beside a wet window', picnic_rain: 'A basket on the grass in the rain', wings: 'A boy high above the clouds', red_car: 'A small red car in front of a school', exam_happy: 'A smiling boy at a school desk',
  wake_early: 'A boy sitting on his bed in the morning', run_late: 'A boy running to a school gate', race_win: 'A boy running through a ribbon', help_clean: 'Two boys tidying a room', time_machine: 'A strange round cabin with gears',
  video_game: 'A boy on a sofa with a controller', bird_watch: 'A boy looking up at the sky in a street', station: 'A huge hall with a glass roof and two trains', bridge_plan: 'A helmet, a rolled paper and a small bridge on a desk',
  sensor_arm: 'An arm on a clinic table with a small device', old_ear: 'An old man with a hand behind his ear', young_inv: 'Three boys working at a table with tools', sail_home2: 'Four boys in a sailing boat', leave_island: 'Four boys on a beach beside a boat',
  village4: 'Four boys talking to children in a village', t_backpack: 'A school bag with a dark panel on it', drip_farm: 'Rows of young plants with thin pipes', asmaa_father: 'A girl and her father at a table', asmaa_design: 'A girl drawing at a desk',
  teacher_feedback: 'A teacher and a girl beside a small machine', dry_farm: 'A field with cracked brown soil', brainstorm: 'Four students around a table with colored notes', fair_team: 'Two boys behind a table at a school fair',
  field_radio: 'An old green radio in the desert', camp: 'Tents in the desert', t_star: 'A golden star in a box', notebook: 'An open notebook and a pen', team_cup: 'Five boys in red shirts with a cup',
  girl_mistake: 'A sad girl with a paper', team_clock: 'Two boys working beside a clock', water_filter: 'Two jars of water joined by a machine', rocket_model: 'A girl beside a cardboard rocket', zeina_lina: 'Two girls talking at a table with a blue bag', pump_farm: 'A panel and a pump beside young plants',
  p1r_plane: 'A plane above the sea', p2g_exam_desk: 'Empty desks in a classroom', p2w_sit: 'Four boys sitting beside a waterfall', p3d_farmer: 'A farmer in a green field'
};
const pic = f => ({ fig: 'photo', pic: ph(/^p\d/.test(f) ? f : 'p2i_' + f, LAB[f]) });
const T = { mode: 'timed', seconds: 15 }, B = { mode: 'boss' };
const pt = f => Object.assign({}, pic(f), T);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const match = (q, left, right, hint) => ({ type: 'match', mode: 'normal', level: 'medium', q, left, right, answer: left.map((_, i) => i), hint });
const order = (level, q, items, answer, hint) => ({ type: 'order', mode: 'normal', level, q, items, answer, hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
const boss = o => Object.assign({}, o, B, { level: 'hard' });

const IDEAS = [];

/* ---------- Lesson 1 · Making Your Ideas Happen (pp 88-89) ---------- */
IDEAS.push(
  { id: 'F6', lesson: 1, concept: 'Words: complex, impact, step, thought, version (p 89 ex 5)',
    explain: 'impact: a strong effect that something has on someone or something. step: an action in a series that is part of a process. thought: an idea or opinion that comes to your mind. complex: having many parts and maybe difficult to understand. version: a particular form of something that is different from others of the same type.',
    variants: [
      term('easy', 'An idea, opinion, or something that comes to your mind.', 'thought', ['step', 'version', 'impact'], 'Many inventions start with a simple one.', T),
      term('easy', 'An action in a series that is part of a process.', 'step', ['thought', 'impact', 'version'], 'You climb the stairs one at a time.', T),
      mc('easy', 'What does “complex” mean?', 'having many parts and maybe difficult to understand', ['small, cheap and very easy to use every day', 'coming to your mind quickly', 'different from others of the same type'], 'It is the opposite of “simple”.'),
      term('medium', 'A strong effect that something has on someone or something.', 'impact', ['step', 'thought', 'version'], 'Useful inventions have a good one on people.'),
      mc('medium', 'What is a “version” of something?', 'a particular form of it, different from others of the same type', ['a strong effect that it has on someone or on something else', 'an action in a series that is part of a process', 'an opinion about it'], 'Think of last year’s phone and this year’s phone.'),
      match('Match the words to their meanings.', ['complex', 'impact', 'step', 'thought', 'version'],
        ['having many parts and maybe difficult to understand', 'a strong effect on someone or something', 'an action in a series that is part of a process', 'an idea or opinion that comes to your mind', 'a particular form of something'], 'Start with the word that means an idea.')
    ] },
  { id: 'F7', lesson: 1, concept: 'Reading: the first step (p 88)',
    explain: 'First, you need to find a problem. Inventors look at the world and ask, “What could be better?” Once they find a problem, they start thinking of ways to solve it.',
    variants: [
      mc('easy', 'The first step in turning an idea into an invention is ___.', 'finding a problem', ['building a model', 'making a plan', 'showing it to other people'], 'Look for the sentence that begins with “First”.', pic('drip_tap')),
      mc('easy', 'What do many inventions start with?', 'a simple thought', ['a lot of money', 'a big factory', 'a famous engineer'], 'Read the second sentence of the text.', T),
      mc('easy', 'What do inventors ask when they look at the world?', 'What could be better?', ['Who is the richest?', 'Where can I sell it?', 'Why is it so far?'], 'They want to improve things.'),
      mc('medium', 'What do inventors do after they find a problem?', 'They think of ways to solve it.', ['They sell it to other people.', 'They look for a bigger problem.', 'They forget it and start again.'], 'A problem needs an answer.', pic('drip_tap')),
      mc('medium', 'How do inventors start to think of ways to solve a problem?', 'They look at the world and ask what could be better.', ['They build a big and complex machine first.', 'They wait until another person solves it.', 'They show other people the final version.'], 'Read the first paragraph again.')
    ] },
  { id: 'F8', lesson: 1, concept: 'Reading: plan, model and test (p 88)',
    explain: 'Next, you make a plan: draw pictures, list the things you need, and decide how your invention will work. Then you build a model using simple stuff. After that, you test it. If it doesn’t work, you change it and test it again.',
    variants: [
      mc('easy', 'What might you do when you make a plan?', 'draw pictures and list the things you need', ['sell the invention to other people', 'test the model again and again', 'forget the problem and take a rest'], 'It is before you build anything. Look at the pencil and the paper.', pic('plan_draw')),
      mc('easy', 'What do you use to build a model of your idea?', 'simple stuff', ['gold and silver', 'a real factory', 'complex machines'], 'Look at the things on the table.', pic('build_model')),
      mc('medium', 'A “model” of an idea is used for ___.', 'testing if the idea works', ['selling the invention', 'finding a problem to solve', 'drawing a picture of the invention'], 'Read the paragraph after “you build a model”.', pic('t_model')),
      mc('medium', 'Which question do you ask when you test your model?', 'Is it safe?', ['Is it expensive to paint?', 'Who is taller?', 'When is the holiday?'], 'Think of the people who will use it.', pic('test_model')),
      mc('easy', 'What do you do if your model doesn’t work?', 'change it and test it again', ['throw it away and stop', 'sell it at once', 'say that it works'], 'Inventors are patient.', pic('fix_model')),
      mc('medium', 'Why is it important to test your model and make changes?', 'to make sure it works well and is safe', ['to make it as big as possible', 'to finish without making a plan', 'to keep other people away from it'], 'Think of the questions inventors ask in the test.')
    ] },
  { id: 'F9', lesson: 1, concept: 'Reading: the final step and the impact (p 88)',
    explain: 'Finally, you might show your invention to other people, build a real version, or even try to sell it. Inventions don’t have to be big or complex. What’s important is the impact: how your invention helps people or solves a problem.',
    variants: [
      mc('easy', 'The final step mentioned in the text is ___.', 'showing or selling the invention', ['thinking of ways to solve the problem', 'testing the model', 'making a plan'], 'Look for the sentence that begins with “Finally”.'),
      mc('easy', 'The most important thing about an invention is ___.', 'the impact it has on people', ['how big it is', 'how difficult it is', 'the people who make it'], 'How does it help?'),
      tf('easy', 'Inventions have to be big and complex.', false, 'Read the last paragraph of the text.', T),
      tf('easy', 'Anyone can turn a simple idea into something that makes a difference.', true, 'Read the last sentence of the text.', T),
      mc('medium', 'What do you need to turn a simple idea into something useful?', 'imagination, patience, and effort', ['luck, money, and fame', 'a big house and a car', 'a complex machine and a factory'], 'The three things come from you, not from a shop.', pic('build_model'))
    ] },
  { id: 'F10', lesson: 1, concept: 'The new words in sentences (p 89 ex 6)',
    explain: 'Her speech made a strong impact on the audience. A complex machine has many parts. The first step is to find a problem.',
    variants: [
      fill('easy', 'Her speech made a strong ___ on the audience.', 'impact', ['step', 'version'], 'The people still think about her words.'),
      fill('easy', 'The first ___ is to find a problem.', 'step', ['version', 'impact'], 'It is one action in a series.', T),
      fill('easy', 'This machine has many parts. It is very ___.', 'complex', ['impact', 'simple'], 'It is difficult to understand.'),
      fill('medium', 'The new ___ of the model works better than the old one.', 'version', ['thought', 'step'], 'It is another form of the same thing.', pic('fix_model')),
      fill('medium', 'A great ___ came to my mind this morning.', 'thought', ['version', 'step'], 'It is an idea.')
    ] },
  { id: 'F11', boss: true, lesson: 1, concept: 'Boss: from an idea to an invention (pp 88-89)',
    explain: 'The steps: find a problem → make a plan → build a model → test the model → show or sell the invention.',
    variants: [
      boss(order('hard', 'Put the steps of an invention in order.', ['Test the model.', 'Find a problem.', 'Show the invention to other people.', 'Make a plan.', 'Build a model.'], [1, 3, 4, 0, 2], 'You can’t test a thing before you build it.')),
      boss(multi('What can you do in the plan step? Choose all the correct answers.', ['draw pictures', 'list the things you need', 'decide how your invention will work', 'sell the invention'], [0, 1, 2], 'One of these comes at the very end.')),
      boss(mc('hard', 'Omar’s model broke in the first test. What should he do now, as the text says?', 'change the model, then test it again', ['build a real version and sell it', 'choose a bigger and more complex idea', 'show it to people without changes'], 'What do inventors do when a model doesn’t work?')),
      boss(mc('hard', 'Mona made a small, simple tool that helps her blind neighbor every day. What would the writer say?', 'It is a good invention because it has an impact.', ['It is too small to be an invention.', 'It must be more complex to be useful.', 'It isn’t an invention until it is sold.'], 'What is important about an invention?')),
      boss(mc('hard', 'What is the writer’s attitude to young inventors?', 'He encourages them to try.', ['He thinks they are too young.', 'He wants them to buy inventions.', 'He is afraid of new ideas.'], 'Read the last sentence: who can make a difference?'))
    ] }
);

/* ---------- Lesson 2 · Inspiring Innovators (pp 90-91) ---------- */
IDEAS.push(
  { id: 'G7', lesson: 2, concept: 'Vocabulary: scientific, work hard, success, inventors (p 91 ex 5)',
    explain: '1. Zewail’s discovery opened the door for new scientific research. 2. He always advised young people to work hard. 3. If students work hard like Zewail, they will achieve great success. 4. Zewail inspired a lot of young scientists and inventors.',
    variants: [
      fill('easy', 'Zewail’s discovery opened the door for new ___ research.', 'scientific', ['success', 'inventors'], 'This word describes the research.', pt('lab')),
      fill('easy', 'He always advised young people to ___.', 'work hard', ['success', 'scientific'], 'After “to” we need an action.', pic('study_hard')),
      fill('medium', 'If students work hard like Zewail, they will achieve great ___.', 'success', ['scientific', 'inventors'], 'It is what you feel proud of at the end.'),
      fill('medium', 'Zewail inspired a lot of young scientists and ___.', 'inventors', ['success', 'scientific'], 'It is a word for people.', pic('young_inv')),
      mc('easy', 'What did Zewail advise young people to do?', 'to work hard', ['to stay at home', 'to travel to the sea', 'to buy new phones'], 'It is the way to success.', T)
    ] },
  { id: 'G8', lesson: 2, concept: 'Listening Tip: the speaker’s tone (p 90)',
    explain: 'Identifying the speaker’s tone means recognizing how someone feels from the emotions in their voice, not just the words they say. The speaker might feel happy, bored, excited, cheerful, hopeful, etc.',
    variants: [
      mc('easy', 'What does a speaker’s tone show us?', 'how the speaker feels', ['how tall the speaker is', 'where the speaker lives', 'how old the speaker is'], 'Happy, bored and excited are examples.', T),
      mc('medium', 'To know the speaker’s tone, we listen to ___.', 'the emotions in the voice', ['the number of words only', 'the noise in the street', 'the name of the speaker'], 'The words alone are not enough.'),
      mc('easy', 'Which word describes a speaker’s feeling?', 'hopeful', ['chemistry', 'research', 'chief'], 'The other three are not feelings.', T),
      tf('easy', 'We know the speaker’s tone only from the words he says.', false, 'The voice helps us too.')
    ] },
  { id: 'G9', lesson: 2, concept: 'Tip box: when and how we use the two conditionals (p 91)',
    explain: 'First conditional: If + present simple, will + infinitive (real or possible situations in the future). Second conditional: If + past simple, would + infinitive (unreal or imaginary situations in the present or future).',
    variants: [
      mc('easy', '“If it rains, we will stay home.” This situation is ___.', 'possible in the future', ['impossible', 'imaginary', 'finished in the past'], 'Can it really rain tomorrow?', pt('rain_home')),
      mc('easy', '“If I had wings, I would fly.” This situation is ___.', 'imaginary', ['real', 'possible tomorrow', 'finished in the past'], 'Do people have wings?', pt('wings')),
      mc('easy', 'First conditional: If + present simple, ___ + infinitive.', 'will', ['would', 'had'], '“If it rains, we … stay home.”', T),
      mc('easy', 'Second conditional: If + past simple, ___ + infinitive.', 'would', ['will', 'can'], '“If I had wings, I … fly.”', T),
      mc('medium', 'After “if” in the second conditional, the verb is in the ___.', 'past simple', ['present simple', 'future with will', 'infinitive with to'], 'Look at the verb in “If I had wings”.'),
      mc('medium', 'After “if” in the first conditional, the verb is in the ___.', 'present simple', ['past simple', 'future with will', 'infinitive with to'], 'Look at the verb in “If it rains”.')
    ] },
  { id: 'G10', lesson: 2, concept: 'The correct form of the verb (p 91 ex 7)',
    explain: '1. would stay 2. had 3. will pass 4. got 5. will finish 6. will play 7. were. A past verb after “if” goes with would; a present verb after “if” goes with will.',
    variants: [
      mc('easy', 'If you study, you ___ the test. (pass)', 'will pass', ['would pass', 'passed', 'passing'], 'The verb after “if” is in the present.', pic('exam_happy')),
      mc('easy', 'If you help me, I ___ faster. (finish)', 'will finish', ['would finish', 'finished', 'finishing'], 'The verb after “if” is in the present.', pic('help_clean')),
      mc('easy', 'If I finish my homework, I ___ video games. (play)', 'will play', ['would play', 'played', 'playing'], 'It is a real plan for today.', pic('video_game')),
      mc('medium', 'If it rained tomorrow, we ___ at home. (stay)', 'would stay', ['will stay', 'stayed', 'stay'], 'The verb after “if” is “rained”.', pic('rain_home')),
      mc('medium', 'If I ___ a plane, I would fly around the world. (have)', 'had', ['have', 'will have', 'has'], 'The other part has “would”.', pic('p1r_plane')),
      mc('medium', 'If I ___ up early, I would not be late. (get)', 'got', ['get', 'will get', 'gets'], 'The other part has “would”.', pic('run_late')),
      mc('medium', 'If I ___ a bird, I would fly to school. (be)', 'were', ['am', 'will be', 'be'], 'It is imaginary: we need the past of “be”.', pic('bird_watch'))
    ] },
  { id: 'G11', lesson: 2, concept: 'Find the correct sentence (p 91 ex 8)',
    explain: '1. If it rains tomorrow, we will cancel the picnic. 2. If I had a car, I would drive to school. 3. If she studies hard, she’ll pass the exam. 4. If I win the race, I will be happy.',
    variants: [
      mc('easy', 'Which sentence is correct?', 'If it rains tomorrow, we will cancel the picnic.', ['If it will rain tomorrow, we will cancel the picnic.', 'If it rains tomorrow, we cancelled the picnic.', 'If it rain tomorrow, we will cancel the picnic.'], 'We don’t put “will” after “if”, and “it” needs -s.', pic('picnic_rain')),
      mc('medium', 'Complete the sentence: If I had a car, ___.', 'I would drive to school', ['I will drive to school', 'I drive to school', 'I am driving to school'], '“Had” comes after “if”.', pic('red_car')),
      mc('medium', 'Which sentence is correct?', 'If she studies hard, she’ll pass the exam.', ['If she study hard, she’ll pass the exam.', 'If she will study hard, she’ll pass the exam.', 'If she studying hard, she’ll pass the exam.'], '“She” is one person: look at the end of the verb.'),
      mc('medium', 'Which sentence is correct?', 'If I win the race, I will be happy.', ['If I wins the race, I will be happy.', 'If I will win the race, I will be happy.', 'If I winning the race, I will be happy.'], 'With “I”, the present verb has no -s.', pic('race_win')),
      build('medium', ['If it rains,', 'we', 'will', 'stay home.'], ['would'], 'It is a real situation. Start with “If”.'),
      build('medium', ['If I had wings,', 'I', 'would', 'fly.'], ['will'], 'It is an imaginary situation. Start with “If”.')
    ] },
  { id: 'G12', boss: true, lesson: 2, concept: 'Boss: real or imaginary? (p 91)',
    explain: 'Real or possible: If + present, will. Imaginary: If + past, would. Never mix the two halves.',
    variants: [
      boss(table('Real or imaginary?', ['real / possible', 'imaginary'], ['If you study, you will pass the test.', 'If I had a plane, I would fly around the world.', 'If I finish my homework, I will play video games.', 'If I were a bird, I would fly to school.'], [0, 1, 0, 1], 'Look for “will” or “would”.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['If you help me, I will finish faster.', 'If I got up early, I would not be late.', 'If she studies hard, she will pass.', 'If I had a car, I will drive to school.'], [0, 1, 2], 'One sentence mixes the two conditionals.')),
      boss(mc('hard', 'Ali doesn’t have a time machine. What does he say?', 'If I had a time machine, I would visit the past.', ['If I have a time machine, I would visit the past.', 'If I had a time machine, I will visit the past.', 'If I will have a time machine, I visit the past.'], 'It is imaginary: check both halves.', pic('time_machine'))),
      boss(mc('hard', '“If I had wings, I would fly.” What do we understand?', 'The speaker has no wings and can’t fly.', ['The speaker has wings and flies every day.', 'The speaker will get wings tomorrow.', 'The speaker flew with wings last year.'], 'The second conditional is about unreal situations.')),
      boss(build('hard', ['If I', 'had', 'a plane,', 'I would fly', 'around the world.'], ['have'], 'The second half has “would”, so choose the past verb.'))
    ] }
);

/* ---------- Lesson 3 · A Man of Impact (p 92) ---------- */
IDEAS.push(
  { id: 'H8', lesson: 3, concept: 'Reading: who is Hany Azer? (p 92)',
    explain: 'Hany Azer is a famous Egyptian engineer. He was born in Tanta, Egypt, and later moved to Germany. He worked as the chief engineer for the Berlin Main Station, one of the largest train stations in Europe.',
    variants: [
      mc('easy', 'What is Hany Azer’s job?', 'an engineer', ['a doctor', 'a teacher', 'a painter'], 'He works in the world of building.', pt('bridge_plan')),
      mc('easy', 'Where was Hany Azer born?', 'in Tanta', ['in Berlin', 'in Damanhur', 'in Giza'], 'It is a city in the Nile Delta.', T),
      mc('easy', 'Which country did Hany Azer move to?', 'Germany', ['France', 'Italy', 'Japan'], 'Berlin is its capital.', T),
      mc('medium', 'What big project did Hany Azer work on in Germany?', 'the Berlin Main Station', ['the Berlin Airport', 'the Cairo Metro', 'a hospital in Tanta'], 'People take trains there.'),
      tf('medium', 'The Berlin Main Station is one of the largest train stations in Europe.', true, 'Read the end of the first paragraph.', pic('station')),
      mc('medium', 'In which field did Hany Azer make a great impact?', 'civil engineering', ['chemistry', 'medicine', 'space science'], 'It is about stations, bridges and roads.', pic('bridge_plan'))
    ] },
  { id: 'H9', lesson: 3, concept: 'Reading: biomedical engineers and sensors (p 92)',
    explain: 'Hany Azer has a relative who works as a biomedical engineer. Biomedical engineers use special tools like sensors to help patients. Sensors can help people with problems such as poor hearing or movement difficulties.',
    variants: [
      mc('easy', 'What does Hany Azer’s relative work as?', 'a biomedical engineer', ['a chief teacher', 'a train driver', 'a history writer'], 'This job helps patients with technology.', T),
      mc('easy', 'What special tools do biomedical engineers use?', 'sensors', ['hammers', 'cameras', 'brushes'], 'They are small and can feel changes in the body.', pt('sensor_arm')),
      mc('medium', 'Sensors can help people who have ___.', 'poor hearing or movement difficulties', ['no money or no home', 'long hair or short hair', 'big houses or big cars'], 'They are for patients.', pic('old_ear')),
      mc('medium', 'What do Hany Azer and his relative believe in?', 'using science and technology to help people', ['building the tallest towers in the world', 'keeping new tools for rich people', 'working without any help from science'], 'They want people to live better lives.'),
      tf('easy', 'Technology can change lives and support those in need.', true, 'Read the end of the second paragraph.', T)
    ] },
  { id: 'H10', lesson: 3, concept: 'Complete with: chief, biomedical, engineer, sensors, inventors (p 92)',
    explain: '1. Hany Azer is a famous Egyptian engineer. 2. He worked as the chief engineer for the Berlin Main Station. 3. His relative is a biomedical engineer. 4. Biomedical engineers use tools like sensors to help patients. 5. He is a role model because he supports young inventors.',
    variants: [
      fill('easy', 'Hany Azer is a famous Egyptian ___.', 'engineer', ['sensors', 'biomedical'], 'It is his job.', T),
      fill('medium', 'He worked as the ___ engineer for the Berlin Main Station.', 'chief', ['sensors', 'inventors'], 'He was the head of all the others.', pic('station')),
      fill('medium', 'His relative is a ___ engineer who helps patients.', 'biomedical', ['sensors', 'inventors'], 'The first part “bio” is about life.'),
      fill('easy', 'Biomedical engineers use tools like ___ to help patients.', 'sensors', ['chief', 'inventors'], 'We need a word for things, not people.', pic('sensor_arm')),
      fill('easy', 'Hany Azer is a role model because he supports young ___.', 'inventors', ['sensors', 'chief'], 'They make new things.', pic('young_inv'))
    ] },
  { id: 'H11', lesson: 3, concept: 'Role model and context clues (p 92)',
    explain: 'Hany Azer is known for his buildings and for his support of science and young inventors, so he is a role model for many students. Context clues: you can guess the meaning of an unknown word by reading the sentences before and after it.',
    variants: [
      mc('medium', 'Why is Hany Azer considered a role model?', 'He supports science and young inventors.', ['He has the largest house in Berlin.', 'He sells trains in Egypt and Germany.', 'He never moved away from Tanta.'], 'It is not only for his buildings.'),
      mc('easy', 'What is a role model?', 'a person others want to be like', ['a small copy of a building', 'a tool that helps patients', 'a plan for a new station'], 'Zewail and Hany Azer are examples.', T),
      mc('medium', 'How can context clues help you?', 'You guess a word from the sentences around it.', ['You skip all the difficult words in the text.', 'You count the words in each sentence.', 'You read only the title of the text.'], 'Read the Tip box: look before and after.'),
      mc('medium', '“He was the chief engineer; all the other engineers followed his plans.” What does “chief” mean?', 'most important', ['youngest', 'newest', 'weakest'], 'Who did the others follow?')
    ] },
  { id: 'H12', boss: true, lesson: 3, concept: 'Boss: a man of impact (p 92)',
    explain: 'Hany Azer’s impact: a great station in Berlin, using science to help people, and support for young inventors in Egypt and around the world.',
    variants: [
      boss(multi('What is true about Hany Azer? Choose all the correct answers.', ['He was born in Egypt.', 'He was a chief engineer in Germany.', 'He supports young inventors.', 'He is a biomedical engineer.'], [0, 1, 2], 'One sentence is about his relative.')),
      boss(table('Hany Azer or his relative?', ['Hany Azer', 'his relative'], ['was the chief engineer of a big station', 'works as a biomedical engineer', 'was born in Tanta', 'has a job in the field of helping patients'], [0, 1, 0, 1], 'Who works with stations? Who works with patients?')),
      boss(mc('hard', 'What is the main idea of the text?', 'An Egyptian engineer whose work and support help many people.', ['A train station that has many problems in Europe.', 'A list of the tools that doctors use in hospitals.', 'A trip that a student made from Tanta to Berlin.'], 'Which answer covers the whole text, not one part?')),
      boss(mc('hard', 'Which sentence is a correct second conditional about sensors?', 'If my grandfather had a sensor, he would hear better.', ['If my grandfather has a sensor, he would hear better.', 'If my grandfather had a sensor, he will hear better.', 'If my grandfather would have a sensor, he heard better.'], 'Past after “if”; what goes in the other half?', pic('old_ear'))),
      boss(build('hard', ['He worked as', 'the chief engineer', 'for', 'the Berlin Main Station.'], ['sensors'], 'Start with the person and the verb.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Adventure of the Hidden Island, Chapter Three: Teamwork (pp 93-94) ---------- */
IDEAS.push(
  { id: 'I6', lesson: 4, concept: 'Story: leaving the island (pp 93-94)',
    explain: 'As the sun set, the children gathered to leave the island. They agreed that their friendship grew stronger. They sailed back home under the pink sky, their hearts full of joy and appreciation.',
    variants: [
      mc('easy', 'When did the children gather to leave the island?', 'as the sun set', ['at midnight', 'early in the morning', 'at noon'], 'Read the first words of the chapter.'),
      mc('easy', 'The children agreed that their ___ grew stronger.', 'friendship', ['boat', 'hunger', 'map'], 'It is what joins good friends.', pic('leave_island')),
      mc('easy', 'They sailed back home under the ___ sky.', 'pink', ['dark', 'gray', 'cloudy'], 'It is the color of the sky at sunset in the story.', T),
      mc('medium', 'What were their hearts full of on the way home?', 'joy and appreciation', ['fear and anger', 'hunger and thirst', 'sadness and pain'], 'They loved the adventure.', pic('sail_home2')),
      mc('medium', 'What did the children agree on as they prepared to leave?', 'Their friendship grew stronger.', ['The island was too dangerous.', 'They must never come back.', 'Their boat was too small.'], 'It is about them, not about the island.')
    ] },
  { id: 'I7', lesson: 4, concept: 'Story: what Hany and Malik said (pp 93-94)',
    explain: 'Hany said, “Leadership isn’t about being the loudest, it’s about caring for others and helping them shine.” Malik added, “And creativity makes every adventure more fun!”',
    variants: [
      mc('easy', 'Who said, “Creativity makes every adventure more fun!”?', 'Malik', ['Hany', 'Sami', 'Faris'], 'He drew the maps in Chapter Two.', T),
      mc('easy', 'Who talked about leadership?', 'Hany', ['Malik', 'Sami', 'Faris'], 'He told his friends to stay close and safe in Chapter Two.', T),
      mc('easy', 'Leadership is about caring for others and helping them ___.', 'shine', ['disappear', 'cry', 'hide'], 'A good leader wants his friends to do their best.'),
      tf('medium', 'Hany said that a leader must be the loudest person.', false, 'Read his words again: “Leadership isn’t about …”.'),
      mc('medium', 'What does creativity do, as Malik said?', 'It makes adventures more fun.', ['It makes people the loudest.', 'It makes the sky pink.', 'It makes the boat faster.'], 'He was happy when he said it.', pic('p2w_sit')),
      mc('medium', 'Why is helping others important in leadership?', 'It helps everyone do their best.', ['It makes the leader the loudest.', 'It lets the leader work alone.', 'It keeps the others quiet.'], 'Think of the word “shine”.')
    ] },
  { id: 'I8', lesson: 4, concept: 'Story: back in the village (pp 93-94)',
    explain: 'Back in the village, they shared their story, inspiring other children to explore, create, and lead with kindness, respect, and teamwork. The four friends became known as “The Island Explorers.”',
    variants: [
      mc('easy', 'What did the four friends become known as?', 'The Island Explorers', ['The Island Teachers', 'The Island Chiefs', 'The Island Builders'], 'They discovered new places.', T),
      mc('easy', 'What did the friends do back in the village?', 'They shared their story.', ['They sold their boat.', 'They hid their story.', 'They built a school.'], 'Look at the children who are listening.', pic('village4')),
      mc('medium', 'How did the friends inspire other children in the village?', 'by telling them about their adventure', ['by giving them money and presents', 'by taking them to a big city', 'by being louder than all of them'], 'Look at the picture: what are the four boys doing?', pic('village4')),
      mc('medium', 'What important lesson did the friends share?', 'to lead with kindness, respect, and teamwork', ['to travel alone and trust nobody', 'to be the loudest in the group', 'to stay at home and never explore'], 'It is about how we treat others.'),
      mc('medium', 'What did “The Island Explorers” always remind others to do?', 'appreciate freedom and show respect', ['forget the past and stay alone', 'follow the loudest person', 'keep their creativity secret'], 'Read the last paragraph of the story.')
    ] },
  { id: 'I9', boss: true, lesson: 4, concept: 'Boss: the whole chapter (pp 93-94)',
    explain: 'They gathered to leave → sailed home under the pink sky → shared their story in the village → became known as “The Island Explorers.”',
    variants: [
      boss(order('hard', 'Put the events of Chapter Three in order.', ['They sailed back home under the pink sky.', 'They became known as “The Island Explorers.”', 'They gathered to leave the island.', 'They shared their story in the village.'], [2, 0, 3, 1], 'First they were still on the island.')),
      boss(multi('What did the friends teach other children? Choose all the correct answers.', ['kindness', 'respect', 'teamwork', 'being the loudest'], [0, 1, 2], 'Hany said that leadership isn’t about one of these.')),
      boss(mc('hard', 'Who is a good leader, as Hany described?', 'Omar, who listens to his team and helps each one do well.', ['Ali, who shouts so that everyone hears only him.', 'Samy, who does all the work alone and thanks nobody.', 'Tarek, who hides the mistakes and blames his friends.'], 'Look for caring, not a loud voice.')),
      boss(mc('hard', 'What is the best title for this chapter?', 'Teamwork', ['A Storm at Sea', 'The Lost Treasure', 'A Fight between Friends'], 'What made the friends stronger together?')),
      boss(build('hard', ['Creativity', 'makes', 'every adventure', 'more fun.'], ['most'], 'Malik’s sentence starts with his favorite thing.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 95-96) ---------- */
IDEAS.push(
  { id: 'J6', lesson: 5, concept: 'Dialog: Zeina and Lina (p 95)',
    explain: 'Zeina and Lina talk about a student competition for young inventors. Last year, a student created a water-saving device that made a big impact on her town. Lina would design a solar-powered backpack.',
    variants: [
      mc('easy', 'What do Zeina and Lina talk about?', 'a competition for young inventors', ['a trip to an island with friends', 'a football match at school', 'a birthday party for a friend'], 'Read Zeina’s first question.', pic('zeina_lina')),
      mc('easy', 'What did a student create last year?', 'a water-saving device', ['a solar-powered backpack', 'a train station', 'a talking robot'], 'It helped her town use less of something important.', T),
      mc('easy', 'What would Lina design if she had more time?', 'a solar-powered backpack', ['a water-saving device', 'a flying car', 'a new phone'], 'She could wear it to school.'),
      mc('medium', 'Why does Lina say it’s important to brainstorm?', 'They might come up with a great idea.', ['They could finish without a plan.', 'They might win without any work.', 'They would forget the competition.'], 'Their teacher told them to do it together.', pic('brainstorm')),
      mc('medium', 'What kind of innovation helped a town in the past?', 'a device that saves water', ['a bag that uses the sun', 'a machine that makes toys', 'a phone with a map'], 'Zeina says a student made it last year.')
    ] },
  { id: 'J7', lesson: 5, concept: 'Dialog: feedback and improving (p 95)',
    explain: 'If they built a simple model, they could test how it works. If they get honest feedback, they will know how to improve it. Innovations don’t have to be perfect at first; they need to solve a real problem.',
    variants: [
      mc('easy', 'What could the girls do if they built a simple model?', 'test how it works', ['sell it to the teacher', 'hide it from the class', 'stop the competition'], 'It is the step after building.', pic('t_model')),
      mc('medium', 'Why is feedback important when testing a model?', 'It shows us how to improve the model.', ['It makes the model bigger.', 'It tells us to stop trying.', 'It helps us copy another model.'], 'Read what Lina says about honest feedback.', pic('teacher_feedback')),
      tf('easy', 'Innovations have to be perfect at first.', false, 'Zeina says they just need to solve a real problem.', T),
      mc('medium', 'What do innovations need to do, as Zeina says?', 'solve a real problem', ['be perfect at first', 'cost a lot of money', 'look beautiful'], 'Think of the first step of every invention.'),
      mc('medium', 'What might happen if the girls keep trying?', 'They might make something useful for lots of people.', ['They might miss the competition every year.', 'They might make the problem bigger for people.', 'They might forget how to work together.'], 'Read Lina’s last words.', pic('zeina_lina'))
    ] },
  { id: 'J8', lesson: 5, concept: 'Words of the lesson: brainstorm, feedback, deadline, come up with (pp 95-96)',
    explain: 'brainstorm: think of many ideas together. feedback: what people tell you about your work to help you improve. deadline: the last time to finish something. come up with: think of a new idea or design.',
    variants: [
      mc('easy', 'What does “brainstorm” mean?', 'think of many ideas together', ['walk home in heavy rain', 'finish the work alone', 'forget an old idea'], 'Look at the students and the notes.', pic('brainstorm')),
      mc('easy', 'What is a “deadline”?', 'the last time to finish something', ['the first idea in a new plan', 'a straight line in a drawing', 'a prize for the best student'], 'Look at the sand in the glass.', pic('t_hourglass')),
      mc('easy', 'What is “feedback”?', 'opinions that help you improve your work', ['food that you give to animals', 'money that you get for your work', 'a road that takes you back home'], 'A teacher gives it to you after your work.', pic('teacher_feedback')),
      mc('medium', '“Come up with an idea” means ___.', 'think of a new idea', ['throw an old idea away', 'climb up to see an idea', 'sell an idea to a shop'], 'You use your mind to do it.', T),
      match('Match the words to their meanings.', ['brainstorm', 'feedback', 'deadline', 'solar-powered'], ['think of many ideas together', 'opinions that help you improve', 'the last time to finish something', 'using the energy of the sun'], 'Start with the word that is about the sun.')
    ] },
  { id: 'J9', lesson: 5, concept: 'Dialog: Mr. Nasser and Asmaa (p 96 ex 4)',
    explain: '(1) a solar-powered water pump (2) come up with a good design (3) make a difference (4) the water saving system (5) feedback (6) the deadline.',
    variants: [
      fill('easy', 'Asmaa: I’m designing a ___ water pump for farms in dry areas.', 'solar-powered', ['deadline', 'feedback'], 'It takes its energy from the sky.', pic('asmaa_design')),
      fill('medium', 'Mr. Nasser: If you ___ a good design, it can really help poor communities.', 'come up with', ['make a difference', 'deadline'], 'We need a verb that means “think of”.', pic('asmaa_father')),
      fill('medium', 'Asmaa: I want to ___ by saving both water and energy.', 'make a difference', ['come up with', 'feedback'], 'She wants to change people’s lives for the better.', pic('dry_farm')),
      fill('easy', 'Mr. Nasser: Did you test the ___ system?', 'water saving', ['deadline', 'come up with'], 'It uses only the drops that the plants need.', pic('drip_farm')),
      fill('easy', 'Asmaa: I still need to get some ___ from my science teacher.', 'feedback', ['deadline', 'solar-powered'], 'The teacher will tell her what he thinks.', pic('teacher_feedback')),
      fill('easy', 'Mr. Nasser: If you don’t manage your time carefully, you may miss the ___.', 'deadline', ['feedback', 'water saving'], 'It is about time.', pic('t_hourglass')),
      mc('medium', 'Who does Asmaa want to help with her water pump?', 'farms in dry areas', ['ships in the sea', 'schools in big cities', 'trains in Germany'], 'These places don’t have much water.', pic('dry_farm'))
    ] },
  { id: 'J10', boss: true, lesson: 5, concept: 'Boss: “if” sentences to share ideas (pp 95-96)',
    explain: 'Use “if” sentences to share ideas clearly. If we had more time, we could test more ideas. If we get honest feedback, we will know how to improve it. If your model works, we could show it at school.',
    variants: [
      boss(mc('hard', 'Lina has no time now. What does she say?', 'If I had more time, I would design a backpack.', ['If I have more time, I would design a backpack.', 'If I had more time, I will design a backpack.', 'If I will have more time, I design a backpack.'], 'It is imaginary: check both halves.', pic('t_backpack'))),
      boss(mc('hard', 'If we ___ honest feedback, we will know how to improve it.', 'get', ['got', 'will get', 'would get'], 'The other half has “will”.', pic('teacher_feedback'))),
      boss(mc('hard', 'If we ___ a simple model, we could test how it works.', 'built', ['builds', 'will build', 'building'], '“Could” goes with the past after “if”.', pic('t_model'))),
      boss(multi('What does the dialog say about good innovations? Choose all the correct answers.', ['They solve a real problem.', 'Honest feedback helps to improve them.', 'A simple model helps to test them.', 'They are always perfect at first.'], [0, 1, 2], 'Zeina says that innovations don’t have to be one of these.')),
      boss(order('hard', 'Put the lines of the dialog in order.', ['No. I still need to get some feedback.', 'Asmaa, what is your new project about?', 'I’m designing a water pump for dry areas.', 'That sounds impressive! Did you test it?'], [1, 2, 3, 0], 'Mr. Nasser asks first. His second question gets the answer “No”.')),
      boss(build('hard', ['If we had', 'more time,', 'we could test', 'more ideas.'], ['can'], 'Start with “If”. The past goes with “could”.'))
    ] }
);

/* ---------- Lesson 6 · A biography about Ahmed Idris (p 97) + Assessment Corner (p 98) ---------- */
IDEAS.push(
  { id: 'K7', lesson: 6, concept: 'What is a biography? (p 97)',
    explain: 'A biography is the story of a person’s life. It tells us who they are, what they did, and why they are important.',
    variants: [
      mc('easy', 'What is a biography?', 'the story of a person’s life', ['a list of new English words', 'a plan for a long trip', 'a letter to an old friend'], 'You can read one about Zewail or Ahmed Idris.', T),
      mc('easy', 'What does a biography tell us about a person?', 'what they did and why they are important', ['how to cook their favorite food', 'the price of their house and car', 'the names of all their neighbors'], 'Read the Tip box beside the text.', pic('notebook')),
      mc('medium', 'Which sentence can start a biography?', 'Ahmed Idris was a brave Nubian soldier.', ['Dear Ahmed, how are you today?', 'Mix the eggs, then add the milk.', 'Turn left at the next street.'], 'It should say who the person is.'),
      tf('easy', 'A biography tells us why a person is important.', true, 'Read the Tip box: it tells us three things.', T)
    ] },
  { id: 'K8', lesson: 6, concept: 'Complete the biography of Ahmed Idris (p 97)',
    explain: '(1) the Egyptian army (2) His idea was very smart (3) The enemy could not understand it (4) sent messages safely and secretly (5) officially honored Idris (6) his great role in the victory.',
    variants: [
      fill('easy', 'Ahmed Idris was a brave Nubian soldier in the Egyptian ___.', 'army', ['enemy', 'victory'], 'All the soldiers of a country are in it.', pic('camp')),
      fill('easy', 'His idea was very ___ because only Nubian people knew the language.', 'smart', ['enemy', 'secretly'], 'It means clever.'),
      fill('easy', 'The ___ could not understand the messages.', 'enemy', ['smart', 'honored'], 'It is the other side in a war.', pic('field_radio')),
      fill('medium', 'The Egyptian army sent messages safely and ___.', 'secretly', ['victory', 'enemy'], 'No one else knew. The word tells us how.', pic('field_radio')),
      fill('medium', 'In 2017, Idris was officially ___ with the Order of the Sinai Star.', 'honored', ['army', 'secretly'], 'He got it as a “thank you” for his work.', pic('t_star')),
      fill('medium', 'He got the Order of the Sinai Star for his great role in the ___.', 'victory', ['enemy', 'smart'], 'It means winning the war.', pic('t_star'))
    ] },
  { id: 'K9', lesson: 6, concept: 'Reading: Ahmed Idris’s smart idea (p 97)',
    explain: 'In 1973, before the October War, Ahmed Idris suggested using the Nubian language as a secret code for the army. The language was not written and was only known by Nubian people, so the enemy could not understand it.',
    variants: [
      mc('easy', 'What did Ahmed Idris suggest using as a secret code?', 'the Nubian language', ['a new alphabet', 'a map of Sinai', 'the French language'], 'Ahmed Idris spoke it with his own people.', pic('field_radio')),
      mc('easy', 'When did Ahmed Idris suggest his idea?', 'in 1973, before the October War', ['in 2017, after the October War', 'in 1960, before he was a soldier', 'in 1990, in a competition'], 'It was in the same year as the war.', T),
      mc('medium', 'Where did Ahmed Idris serve during the 1970s?', 'in the Border Guard', ['in a train station', 'in a hospital', 'in a school'], 'He protected the edges of the country.', pic('camp')),
      mc('medium', 'Why couldn’t the enemy understand the messages?', 'The language was only known by Nubian people.', ['The messages were written in very small letters.', 'The messages were sent only at night.', 'The soldiers forgot to send the messages.'], 'It was not written in any book.'),
      mc('medium', 'What happened to Idris in 2017?', 'He received the Order of the Sinai Star.', ['He joined the Border Guard in Egypt.', 'He suggested the secret code to the army.', 'He wrote a long book in Nubian.'], 'It was many years after the war.')
    ] },
  { id: 'K10', lesson: 6, concept: 'Assessment A: vocabulary (p 98)',
    explain: '1. We need to test the model before making the final product. 2. An innovator is someone who creates new ideas, products, or ways of doing things. 3. To improve something means to make it better. 4. The impact of Yasmine’s invention was that it cleaned water and produced biofuel.',
    variants: [
      mc('easy', 'We need to ___ the model before making the final product.', 'test', ['present', 'impact', 'think'], 'Find out if it works.', pic('test_model')),
      mc('easy', '___ is someone who creates new ideas, products, or ways of doing things.', 'An innovator', ['A scientist', 'A teacher', 'A doctor'], 'Look at the title of the unit.', T),
      mc('easy', 'To ___ something means to make it better or more effective.', 'improve', ['explain', 'decide', 'break'], 'Honest feedback helps us do it.', T),
      mc('medium', 'The ___ of Yasmine’s invention was that it cleaned water and produced biofuel.', 'impact', ['challenge', 'risk', 'step'], 'It is the good effect on people.', pic('water_filter')),
      mc('medium', 'What did Yasmine’s invention do?', 'It cleaned water and produced biofuel.', ['It sent secret messages to the army.', 'It carried heavy school books.', 'It helped old people hear better.'], 'It did two useful things at the same time.')
    ] },
  { id: 'K11', lesson: 6, concept: 'Assessment B: first and second conditional (p 98)',
    explain: '1. If we win the championship, we will take part in the FIFA World Cup. 2. If Hala studied more carefully, she would make fewer mistakes. 3. If they had more time, they would finish the project. 4. If you combine effort with creativity, you will make something amazing.',
    variants: [
      mc('easy', 'If we ___ the championship, we will take part in the FIFA World Cup. (win)', 'win', ['won', 'wins', 'will win'], 'The other half has “will”; the subject is “we”.', pic('team_cup')),
      mc('medium', 'If Hala studied more carefully, she ___ fewer mistakes. (make)', 'would make', ['will make', 'makes', 'made'], 'The verb after “if” is “studied”.', pic('girl_mistake')),
      mc('medium', 'If they ___ more time, they would finish the project. (have)', 'had', ['have', 'has', 'will have'], 'The other half has “would”.', pic('team_clock')),
      mc('easy', 'If you combine effort with creativity, you ___ something amazing. (make)', 'will make', ['would make', 'made', 'making'], 'The verb after “if” is in the present.', pic('rocket_model')),
      build('medium', ['If you study,', 'you', 'will', 'pass.'], ['would'], 'It is a real situation. Start with “If”.')
    ] },
  { id: 'K12', boss: true, lesson: 6, concept: 'Boss: young innovators (pp 87-98)',
    explain: 'An innovator finds a problem, works hard and makes an impact. First conditional: present + will. Second conditional: past + would.',
    variants: [
      boss(table('First or second conditional?', ['first conditional', 'second conditional'], ['If we win, we will take part in the World Cup.', 'If Hala studied more, she would make fewer mistakes.', 'If you work hard, you will make something amazing.', 'If they had more time, they would finish.'], [0, 1, 0, 1], 'Look at the verb after “if”.')),
      boss(multi('Why was Ahmed Idris’s idea smart? Choose all the correct answers.', ['The Nubian language was not written.', 'Only Nubian people knew it.', 'The enemy could not understand it.', 'The enemy learned it at school.'], [0, 1, 2], 'One sentence would make the code useless.')),
      boss(order('hard', 'Put the events of Ahmed Idris’s life in order.', ['He was honored with the Order of the Sinai Star.', 'He suggested the Nubian language as a code.', 'The army used his code in the war.'], [1, 2, 0], 'He was honored many years after the war.')),
      boss(mc('hard', '“They don’t have more time, so they won’t finish the project.” Which sentence has the same meaning?', 'If they had more time, they would finish the project.', ['If they have more time, they would finish the project.', 'If they had more time, they will finish the project.', 'If they had more time, they wouldn’t finish the project.'], 'It is unreal: past, then “would”.', pic('team_clock'))),
      boss(build('hard', ['If Hala', 'studied more,', 'she would make', 'fewer mistakes.'], ['will'], 'Start with “If” and the girl’s name.'))
    ] }
);

window.IDEAS = IDEAS;
})();
