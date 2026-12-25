/* English · Prep 3 · Term 1 · Unit 2 "Communication with Family and Friends" · ministry book "English, Preparatory Schools, Year Three, Term 1" (Student's Book), 2026/2027 (book pages 27-40)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Stay Connected (pp 28-29) · 2 Communication, Challenges and Solutions: the third conditional (pp 30-31) · 3 The Silent Dinner (pp 32-33)
            4 Story Time: The School Garden Project, Chapter Two (pp 34-35) · 5 Let's Talk (pp 36-37) · 6 Staying Close: opinion paragraph (p 38) + Assessment Corner (p 39);
            p 27 (learning outcomes) and p 40 (Self-Reflection) are not asked.
   Idea letters (one per lesson): G, H, I, J, K, L.  Boss ideas: G6, H7, I6, J6, K6, L6.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · distractors = real slips · no "correct the underlined word".
   Pictures: english/assets/p3c_*.webp (generated, job ep3u2 on branch images) and earlier pictures of Prep 1-3; fig 'photo', tap grid 'comm6'.
   Review notes (the book prints no answer key):
   - Listening is not asked: p 30 ex 3 and ex 4 (Mariam) are QR audio with no printed text. The three words of ex 2 (misunderstanding, face-to-face, calm) are asked, because other pages print them.
   - Open tasks are not asked: p 28 ex 1, p 29 ex 5, p 30 ex 1 and 5, p 32 ex 1, p 34 ex 1, p 35 ex 6, p 36 warm-up and ex 2 question 4, p 37 ex 4 (role-play practice), p 38 Your Task, p 39 ex 4.
   - p 31 ex 6 (correct the mistake) is asked as "which sentence is correct?" and as a gap.
   - p 31 ex 8 and p 39 ex 3 have free endings in the book: here the child chooses the only ending that has the third conditional form.
   - "could have + past participle" is also right in the result part (the model on p 38 uses it), so it is never a wrong option.
   - p 36 ex 2 question 1: the cause is not told directly; the answer comes from "if we had communicated better, we wouldn't have argued at all".
   - p 37 ex 3: "For sure" (no doubt) and "Absolutely" (yes, I agree) are close in meaning, so neither is a wrong option for the other. */
(function () {
window.CHAPTER = { id: 'ep3u2', title: 'Communication with Family and Friends' };
const LAB = {
  family_table: 'A family sitting at a table with food', siblings: 'Four children sitting on a sofa', bench_talk: 'Two boys on a bench in a school yard', handshake: 'Two boys standing together in a park', calm_talk: 'Two boys on chairs with a toy plane between them',
  train_leave: 'A girl on a railway platform and a train far away', lost_map: 'Three boys with backpacks at a crossing of country roads', bus_leave: 'Two boys running in a street behind a bus', car_bump: 'A man beside his car next to a lamp post',
  wrong_shelf: 'A girl with a screwdriver beside a bookshelf', lost_match: 'Three footballers walking on a pitch', heavy_boxes: 'A boy carrying two boxes up the stairs', hungry_class: 'A girl at her school desk thinking of bread',
  omar_silent: 'A boy and his parents at the dinner table', omar_speaks: 'A boy talking at the dinner table', omar_mother: 'A mother and her son at a table', omar_laugh: 'A boy and his parents at dinner', family_busy: 'A father, a mother and a son in a living room',
  awkward: 'Two boys at the two ends of a sofa', frustrated: 'A boy with knotted headphone wires', gesture: 'A girl moving her hands', quiet_lib: 'A library room with a long table',
  zeina_research: 'A girl with glasses at a desk with a laptop', zeina_council: 'A girl with glasses standing before students with a folder', zeina_laughed: 'Three boys at desks and a girl with a folder', zeina_hoda: 'A teacher and a girl with glasses in a corridor',
  nancy_tools: 'A girl beside a wooden box and a toolbox', noha_paint: 'A girl in front of a school wall', amal_strong: 'A girl with a sack in a school yard', sarah_list: 'A girl with a clipboard beside plant pots', garden_team: 'Girls in a school yard with wooden boxes',
  mona_naglaa: 'Two girls sitting on a wall in a school yard', cousins_upset: 'Two girls standing back to back in a living room', cousins_ok: 'Two girls on a sofa', sisters_upset: 'Two sisters sitting on their beds', say_sorry: 'Two boys in a school yard'
};
const P = (src, label) => ({ fig: 'photo', pic: { src: [].concat(src), label } });
const pic = f => P('p3c_' + f, LAB[f]);
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 };
const plus = (a, b) => Object.assign({}, a, b);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q: 'True or false? ' + q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, answer, hint) => ({ type: 'tap', diagram: 'comm6', mode: 'timed', seconds: 15, level: 'easy', q, answer, hint });
const match = (left, right, hint, q) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
/* the right sequence is written first to last; the page gets it mixed */
const order = (mode, level, q, seq, hint) => ({ type: 'order', mode, level, q, items: [seq[1], seq[3], seq[0], seq[2]], answer: [2, 0, 3, 1], hint });
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });
const IDEAS = [];

/* ---------- Lesson 1 · Stay Connected (pp 28-29) ---------- */
IDEAS.push(
  { id: 'G1', lesson: 1, concept: 'Words: communicate, siblings, bond, misunderstanding (p 29 ex 4)',
    explain: 'communicate: share thoughts, feelings, or ideas. siblings: brothers and sisters. bond: a strong connection between people. misunderstanding: failure to understand correctly.',
    variants: [
      fill('easy', 'I have three ___: two brothers and a sister.', 'siblings', ['parents', 'classmates'], 'One word for brothers and sisters together.', plus(pic('siblings'), T)),
      term('easy', 'A strong connection between people.', 'bond', ['conflict', 'message', 'distance'], 'It has four letters, and being honest makes it stronger.', T),
      term('easy', 'To share thoughts, feelings, or ideas.', 'communicate', ['resolve', 'forgive', 'argue'], 'It is the verb of the unit title.', T),
      mc('medium', '___ is failure to understand correctly.', 'Misunderstanding', ['Communication', 'Connection'], 'The first part of the word, “mis-”, means “wrongly”.'),
      match(['siblings', 'bond', 'misunderstanding', 'communicate'], ['brothers and sisters', 'a strong connection between people', 'failure to understand correctly', 'share thoughts, feelings, or ideas'], 'Start with the only verb.')
    ] },
  { id: 'G2', lesson: 1, concept: 'Words: supportive, respectful, resolve (p 29 ex 4)',
    explain: 'supportive: giving help or encouragement. respectful: showing care and regard for others. resolve: find a solution to a problem or conflict.',
    variants: [
      fill('easy', 'To be ___ means giving help or encouragement.', 'supportive', ['stressed', 'distant'], 'A good friend stands beside you when you are sad.', plus(P('p1r_encourage', 'Two girls standing together'), T)),
      fill('easy', 'To ___ is to find a solution to a problem or conflict.', 'resolve', ['misunderstand', 'argue'], 'You need the verb that ends a problem.', T),
      fill('medium', 'Showing care and regard for others means you are ___.', 'respectful', ['upset', 'misunderstood'], 'You treat other people well and think about their feelings.'),
      mc('medium', 'Which word is a verb?', 'resolve', ['respectful', 'supportive', 'siblings'], 'Put “to” before each word and see which one works.', T12),
      match(['supportive', 'respectful', 'resolve'], ['giving help or encouragement', 'showing care and regard for others', 'find a solution to a problem'], 'Two of the words are adjectives and one is a verb.')
    ] },
  { id: 'G3', lesson: 1, concept: 'Reading: what communication includes (p 28 ex 2)',
    explain: 'Good communication is the key to strong relationships. It isn’t only about words: it includes your tone of voice, facial expressions, and body language. Even a simple smile or a text message can show someone you care.',
    variants: [
      mc('easy', 'What is the key to strong relationships?', 'good communication', ['expensive presents', 'social media', 'long messages'], 'Read the first sentence of the text.', T),
      tf('easy', 'Communication is only about words.', false, 'Your voice, your face and your body say something too.', T),
      mc('easy', 'What can show someone you care?', 'a simple smile', ['a loud voice', 'a new phone', 'a long silence'], 'Read the last sentence of the first paragraph.'),
      mc('medium', 'Which of these is part of body language?', 'nodding your head', ['sending a text message', 'writing a long letter', 'choosing kind words'], 'Which one do you do without using any words?', pic('bench_talk')),
      fill('medium', 'The way you talk and listen affects your ___ with others.', 'connection', ['homework', 'silence'], 'It is another word for the link between people.')
    ] },
  { id: 'G4', lesson: 1, concept: 'Reading: miscommunication and conflict (pp 28-29 ex 3)',
    explain: 'Many young people find it hard to make time for meaningful conversations. Social media and texting make it easy to stay in touch, but sometimes messages are misunderstood. Miscommunication can lead to conflict or distance between people.',
    variants: [
      mc('easy', 'What do social media and texting make easy?', 'staying in touch', ['solving conflicts', 'listening carefully', 'making real friends'], 'Read the second sentence of the second paragraph.', plus(P('p2e_emoji_chat', 'A boy on a sofa with a phone'), T)),
      mc('medium', 'What can cause conflict between people?', 'miscommunication', ['active listening', 'kind words', 'honest discussion'], 'It happens when a message is not understood correctly.'),
      mc('medium', 'Sometimes text messages are ___.', 'misunderstood', ['misunderstand', 'misunderstanding'], 'After “are” use the past participle: the passive.', P('p2f_unkind_post', 'A girl reading something on her phone')),
      mc('medium', 'What do many young people find hard today?', 'making time for meaningful conversations', ['writing short messages to their friends', 'using social media to stay in touch', 'learning how to use a new phone'], 'Read the sentence that begins “In today’s fast world”.'),
      tf('medium', 'Miscommunication can lead to distance between people.', true, 'Read the end of the second paragraph.')
    ] },
  { id: 'G5', lesson: 1, concept: 'Reading: solving problems and the main idea (pp 28-29 ex 2-3)',
    explain: 'Open and respectful conversations help to solve problems and build trust. The best way to resolve conflicts is through calm, honest discussion. When people feel heard and respected, they are more likely to forgive and move forward. Strong communication creates stronger relationships.',
    variants: [
      mc('easy', 'What does strong communication create?', 'stronger relationships', ['more conflicts', 'longer text messages', 'more distance'], 'Read the sentence that begins “To sum up”.', T),
      mc('medium', 'According to the passage, what is a good way to solve problems in relationships?', 'calm, honest discussion', ['waiting in silence', 'sending many texts', 'speaking loudly'], 'Read the paragraph about conflicts in close relationships.', pic('calm_talk')),
      mc('medium', 'When are people more likely to forgive?', 'when they feel heard and respected', ['when they win a long argument', 'when they stop talking for days', 'when they get a nice present'], 'Look for the word “forgive” in the fourth paragraph.', pic('handshake')),
      mc('medium', 'What can help if you are feeling stressed or upset?', 'talking to a friend or a family member', ['hiding your feelings from everyone', 'staying alone until the next day', 'spending more time on social media'], 'Read the sentence that begins “If you’re feeling stressed or upset”.'),
      mc('medium', 'What is the main idea of the passage?', 'Good communication builds strong relationships.', ['Social media is the best way to make friends.', 'Families should have dinner together every day.', 'Conflicts never happen in close relationships.'], 'Which sentence covers the whole text? Read the first and the last paragraphs.', pic('family_table'))
    ] },
  { id: 'G6', lesson: 1, boss: true, concept: 'Stay Connected (Boss)',
    explain: 'We create stronger relationships through kind words, active listening, and thoughtful messages. Communication is not just about speaking: it’s about listening and caring, too.',
    variants: [
      multi('How can you stay connected with others? Choose all the correct answers.', ['kind words', 'active listening', 'thoughtful messages', 'loud arguments'], [0, 1, 2], 'Three of them are in the last paragraph of the text.'),
      table('Does it help a relationship or hurt it?', ['helps', 'hurts'], ['trying to understand the other person', 'miscommunication', 'being honest and supportive', 'refusing to listen'], [0, 1, 0, 1], 'Ask yourself: would you feel closer to this person?'),
      boss(build('hard', ['Communication is', 'not just about speaking', '– it’s about', 'listening and caring, too.'], ['only'], 'Start with the subject; the word “too” ends the sentence.')),
      boss(mc('hard', 'Your friend is angry about a message you sent. What does the passage advise you to do?', 'Talk calmly and try to see her point of view.', ['Send her the same message again and again.', 'Wait until she forgets it, and say nothing.', 'Show her that you are right and she is wrong.'], 'Think of the paragraph about open and respectful conversations.')),
      boss(fill('hard', 'Being honest and supportive helps to ___ the bond between people.', 'strengthen', ['strong', 'strength'], 'After “helps to” you need a verb.'))
    ] }
);

/* ---------- Lesson 2 · Communication, Challenges and Solutions (pp 30-31) ---------- */
IDEAS.push(
  { id: 'H1', lesson: 2, concept: 'Words: misunderstanding, face-to-face, calm (p 30 ex 2)',
    explain: 'misunderstanding: when someone does not understand something correctly. face-to-face: being together in the same place and looking at each other. calm: quiet and not angry or worried.',
    variants: [
      tap('Tap the friends who have a face-to-face talk.', 'cmFace', 'They are together, and they look at each other.'),
      fill('easy', 'They sat together and had a ___ talk, not a chat on the phone.', 'face-to-face', ['long-distance', 'silent'], 'They could see each other.', plus(P('p3i_nodding', 'Two boys at a table'), T)),
      term('easy', 'Quiet and not angry or worried.', 'calm', ['upset', 'awkward', 'frustrated'], 'It is a good way to be when you discuss a problem.', T),
      mc('medium', 'I thought she was angry, but she was only tired. It was a ___.', 'misunderstanding', ['solution', 'conversation'], 'I got the wrong idea about her feelings.'),
      mc('medium', 'Which one is a face-to-face conversation?', 'talking to your friend on a bench', ['sending your friend a text message', 'writing a comment on a photo', 'calling your cousin on the phone'], 'In which one are the two people in the same place?')
    ] },
  { id: 'H2', lesson: 2, concept: 'The third conditional: what it means (p 31 Tip)',
    explain: 'The third conditional is used to talk about unreal situations in the past. It shows an imaginary situation and a different result that could have happened, but didn’t. We use it to express regret, missed chances and excuses.',
    variants: [
      mc('easy', 'What does the third conditional talk about?', 'unreal situations in the past', ['facts that are always true', 'plans for next week', 'habits in the present'], 'Think: “If they had scored one more goal …” Can they change it now?', T),
      mc('medium', '“If they had scored one more goal, they wouldn’t have lost the match.” What really happened?', 'They lost the match.', ['They won the match.', 'They scored one more goal.', 'They didn’t play.'], 'The sentence is imaginary, so the real result was different.'),
      mc('medium', '“If I had gone, I would have met her.” What really happened?', 'I didn’t go.', ['I met her.', 'I went early.', 'I will go tomorrow.'], 'The part after “if” is not real.'),
      mc('medium', '“If he had told me, I would have helped.” What is the speaker doing?', 'giving an excuse', ['making a plan', 'giving an order', 'asking a question'], 'He is telling us why he didn’t help.', pic('heavy_boxes')),
      tf('medium', '“If we had left earlier, we would have caught the bus.” They caught the bus.', false, 'The third conditional tells us about something that didn’t happen.')
    ] },
  { id: 'H3', lesson: 2, concept: 'The if-part: had + past participle (p 31 ex 6-7, 9)',
    explain: 'If + past perfect (had + past participle). If I had studied hard, I’d have passed the exam. If Ahmed had studied more, he would have passed the exam. If she had read the instructions, she wouldn’t have done it incorrectly.',
    variants: [
      fill('easy', 'If I ___ studied hard, I’d have passed the exam.', 'had', ['have', 'has'], 'The part after “if” needs the past perfect.', plus(P('p2g_exam_desk', 'An empty classroom with desks'), T)),
      mc('easy', 'If Ahmed ___ (study) more, he would have passed the exam.', 'had studied', ['has studied', 'studied', 'would study'], 'The result is “would have passed”, so use the past perfect after “if”.', P('p1s_last_minute', 'A tired boy working at night')),
      mc('medium', 'If she ___ the instructions, she wouldn’t have done it incorrectly.', 'had read', ['hadn’t done', 'reads', 'read'], 'What should she do before she starts?', pic('wrong_shelf')),
      mc('medium', 'If we ___ the map, we wouldn’t have gotten lost.', 'had brought', ['have brought', 'had bring', 'bring'], 'bring – brought – …? Use it after “had”.', pic('lost_map')),
      fill('medium', 'If she had ___ early, she would have caught the train.', 'left', ['leave', 'leaving'], 'After “had” use the past participle of “leave”.', pic('train_leave'))
    ] },
  { id: 'H4', lesson: 2, concept: 'The result part: would have + past participle (p 31 ex 6-7, 9)',
    explain: 'Result: would have + past participle. If she had left early, she would have caught the train. If he had driven carefully, he would have avoided the accident. If we had gone to the museum, we would have seen the new exhibition.',
    variants: [
      fill('easy', 'If she had left early, she would have ___ the train.', 'caught', ['catch', 'catching'], 'After “would have” use the past participle.', plus(pic('train_leave'), T)),
      mc('easy', 'If he had driven carefully, he ___ the accident.', 'would have avoided', ['would avoid', 'had avoided', 'will avoid'], 'The if-part has “had driven”: this is the third conditional.', pic('car_bump')),
      mc('medium', 'If we had gone to the museum, we ___ the new exhibition.', 'would have seen', ['would see', 'saw', 'see'], 'The result needs three words.', P('p3i_museum', 'People walking in a museum hall')),
      mc('medium', 'If we had left earlier, we ___ (catch) the bus.', 'would have caught', ['would have catch', 'would caught', 'will have caught'], 'Use “would”, then “have”, then the third form of “catch”.', pic('bus_leave')),
      mc('medium', 'If he had told me, I ___ (help).', 'would have helped', ['will have helped', 'would help', 'had helped'], 'The if-part is in the past perfect.')
    ] },
  { id: 'H5', lesson: 2, concept: 'Negative results: wouldn’t have + past participle (p 31 ex 6-7)',
    explain: 'If I had brought my umbrella, I wouldn’t have gotten wet. If it had rained, we wouldn’t have gone out. If we had brought the map, we wouldn’t have gotten lost.',
    variants: [
      mc('easy', 'If I had brought my umbrella, I ___ (not / get) wet.', 'wouldn’t have gotten', ['won’t have gotten', 'wouldn’t get', 'didn’t get'], 'The if-part is in the past perfect, so this is the third conditional.', P('p2a_s_wet', 'A boy in the rain')),
      mc('medium', 'If it had rained, we ___ (not / go) out.', 'wouldn’t have gone', ['wouldn’t have went', 'won’t have gone', 'hadn’t gone'], 'go – went – …? Use the third form.', P('p3i_park_ball', 'Boys playing in a park')),
      fill('medium', 'If we had brought the map, we ___ have gotten lost.', 'wouldn’t', ['won’t', 'didn’t'], 'In the third conditional we use the past of “will”.', pic('lost_map')),
      mc('medium', 'If they had scored one more goal, they ___ the match.', 'wouldn’t have lost', ['wouldn’t lose', 'won’t have lost', 'hadn’t lost'], 'lose – lost – lost. Think of the result part.', pic('lost_match')),
      mc('medium', 'If I had been careful, I ___ (not / break) the glass.', 'wouldn’t have broken', ['wouldn’t have broke', 'won’t break', 'hadn’t broken'], 'break – broke – …?')
    ] },
  { id: 'H6', lesson: 2, concept: 'Complete the sentences and find the correct one (p 31 ex 6, 8)',
    explain: 'If + had + past participle, would have + past participle. If I had woken up earlier, I wouldn’t have missed the bus. If we had studied together, we would have passed the test. If she had listened to her parents, she wouldn’t have been sad.',
    variants: [
      mc('easy', 'If I had woken up earlier, I ___.', 'wouldn’t have been late', ['won’t have been late', 'won’t be late', 'wasn’t late'], 'It is about yesterday, and it is not real. Choose the third conditional ending.', plus(P('p2g_late_school', 'A boy running to a school gate'), T)),
      mc('medium', 'If we had studied together, we ___.', 'would have done better', ['will have done better', 'will do better', 'had done better'], 'The if-part is finished. Choose a result in the right form.', P('p1r_study_eng', 'A boy writing alone at a desk')),
      mc('medium', 'If she had listened to her parents, she ___.', 'would have made a better choice', ['will make a better choice', 'makes a better choice', 'made a better choice'], 'The if-part has “had listened”. Which ending goes with it?'),
      mc('medium', 'Which sentence is correct?', 'If she had left early, she would have caught the train.', ['If she had left early, she would have catch the train.', 'If she has left early, she would have caught the train.', 'If she had leave early, she would have caught the train.'], 'Check three places: after “if”, after “had”, and after “would have”.'),
      build('medium', ['If I', 'had gone,', 'I', 'would have met her.'], ['have gone,'], 'Begin with “If”; the comma ends the first part.')
    ] },
  { id: 'H7', lesson: 2, boss: true, concept: 'The third conditional (Boss)',
    explain: 'If + had + past participle, would have + past participle. The situation is imaginary: the real past was different.',
    variants: [
      table('Is the sentence correct or wrong?', ['correct', 'wrong'], ['If he had told me, I would have helped.', 'If I have studied, I would have passed.', 'If it had rained, we wouldn’t have gone out.', 'If we had left earlier, we will catch the bus.'], [0, 1, 0, 1], 'Look for “had” after “if”, and “would have” in the result.'),
      boss(build('hard', ['If we', 'had brought the map,', 'we', 'wouldn’t have gotten lost.'], ['won’t have gotten lost.'], 'The first part has the past perfect.')),
      boss(mc('hard', 'He didn’t drive carefully, so he had an accident. Which sentence has the same meaning?', 'If he had driven carefully, he wouldn’t have had an accident.', ['If he drives carefully, he won’t have an accident.', 'If he hadn’t driven carefully, he wouldn’t have had an accident.', 'If he had driven carefully, he would have had an accident.'], 'Change both real facts into their opposites.')),
      multi('“If I had gone, I would have met her.” Choose all the true sentences.', ['The speaker didn’t go.', 'The speaker didn’t meet her.', 'It is about the past.', 'The speaker met her yesterday.'], [0, 1, 2], 'The third conditional is about something that is not real.'),
      boss(mc('hard', 'I didn’t study hard, so I didn’t pass. If I ___ hard, I ___.', 'had studied … would have passed', ['studied … would have passed', 'had studied … would pass', 'hadn’t studied … would have passed'], 'Both parts are about the past, and both are the opposite of the facts.', P('p2a_s_failed_test', 'A boy holding a test paper')))
    ] }
);

/* ---------- Lesson 3 · The Silent Dinner (pp 32-33) ---------- */
IDEAS.push(
  { id: 'I1', lesson: 3, concept: 'Words: silence, frustrated, gesture, distraction (p 33 ex 4)',
    explain: 'silence: the absence of sound. frustrated: feeling annoyed or upset. gesture: a movement or action that shows emotion. distraction: something that stops you from paying attention.',
    variants: [
      tap('Tap the boy who feels frustrated.', 'cmFrus', 'He is annoyed because something doesn’t work.'),
      term('easy', 'The absence of sound.', 'silence', ['laughter', 'speech', 'gesture'], 'You find it in an empty library.', plus(pic('quiet_lib'), T)),
      term('easy', 'Something that stops you from paying attention.', 'distraction', ['communication', 'determination', 'connection'], 'Your phone can be one while you study.', plus(P('p1l_distracted', 'A boy at a desk with a phone and a television'), T)),
      term('medium', 'A movement or action that shows emotion.', 'gesture', ['silence', 'sentence', 'argument'], 'A wave or a hand on a shoulder is an example.', pic('gesture')),
      match(['silence', 'distraction', 'gesture', 'frustrated'], ['the absence of sound', 'something that stops you from paying attention', 'a movement or action that shows emotion', 'feeling annoyed or upset'], 'Only one of the four words is an adjective.')
    ] },
  { id: 'I2', lesson: 3, concept: 'Words: meaningful, reconnect, awkward (p 33 ex 4, p 32)',
    explain: 'meaningful: having a purpose or deep importance. reconnect: build a relationship again after distance. awkward: uncomfortable or strange.',
    variants: [
      tap('Tap the friends who feel awkward.', 'cmAwk', 'They are uncomfortable and don’t know what to say.'),
      term('easy', 'To build a relationship again after distance.', 'reconnect', ['distract', 'disappear', 'argue'], 'The first two letters, “re-”, mean “again”.', T),
      term('medium', 'Having a purpose or deep importance.', 'meaningful', ['frustrated', 'awkward', 'simple'], 'The word “mean” is hidden inside it.'),
      fill('medium', 'The room was filled with silence that made everything feel ___.', 'awkward', ['cheerful', 'respectful'], 'Nobody was comfortable at that dinner.', pic('omar_silent')),
      fill('medium', 'Talking honestly helped the family to ___.', 'reconnect', ['distraction', 'frustrated'], 'After “to” you need a verb.')
    ] },
  { id: 'I3', lesson: 3, concept: 'Reading: the silence at dinner (pp 32-33 ex 2-3)',
    explain: 'Omar sat at the dinner table, pushing his food around with a fork. The room was filled with a strange, heavy silence. A year ago, Omar and his parents used to laugh together at dinner. Due to school stress, phone distractions, and arguments over small things, communication had almost disappeared.',
    variants: [
      mc('easy', 'What was Omar doing with his food?', 'pushing it around with a fork', ['eating it very quickly', 'giving it to his father', 'cooking it with his mother'], 'Read the first sentence of the story.', plus(pic('omar_silent'), T)),
      mc('easy', 'What did Omar and his parents use to do at dinner a year ago?', 'laugh together', ['watch films', 'read books', 'eat in silence'], 'Look for the words “A year ago”.', T),
      mc('medium', 'How did the silence at dinner feel to Omar?', 'strange and heavy', ['calm and restful', 'short and funny', 'warm and happy'], 'Look at the two adjectives in the third sentence.'),
      mc('medium', 'Why did Omar and his parents become distant?', 'They were busy and distracted.', ['They moved to a new house.', 'They were spending too much money.', 'They didn’t enjoy meals anymore.'], 'Think of the school stress and the phones.', pic('family_busy')),
      tf('medium', 'Everyone seemed frustrated, but no one said why.', true, 'Read the last sentence of the second paragraph.')
    ] },
  { id: 'I4', lesson: 3, concept: 'Reading: Omar speaks (pp 32-33 ex 2-3)',
    explain: 'That night, Omar decided to try something different. Instead of eating quietly, he spoke: “I miss how we used to talk.” His words surprised his parents. His mother put down her fork and said softly, “You’re right.” His father nodded his head: “Let’s fix that.”',
    variants: [
      mc('easy', 'What did Omar do instead of eating quietly?', 'He spoke.', ['He left the room.', 'He used his phone.', 'He wrote a letter.'], 'That night he tried something different.', T),
      mc('medium', 'What was Omar’s small act of communication?', 'He told his parents he missed their talks.', ['He sent his parents a very long message.', 'He asked his parents to buy him a phone.', 'He told his parents that he hated dinner.'], 'Read the words Omar said while he was looking at his plate.', pic('omar_speaks')),
      mc('medium', 'What helped Omar’s family start talking again?', 'an honest and simple sentence', ['a big family meeting', 'a written letter', 'a holiday trip'], 'There were no big speeches that night.'),
      mc('medium', 'What did Omar’s father say?', '“Let’s fix that.”', ['“You’re wrong.”', '“Eat your food.”', '“Not now, Omar.”'], 'He nodded his head first, so did he agree or disagree?'),
      mc('medium', 'What reason did Omar’s mother give for the silence?', 'They had been too busy or tired to talk.', ['They had been angry with their neighbors.', 'They had been away from home for a year.', 'They had been unhappy with Omar’s marks.'], 'Read what she said softly after “You’re right”.', pic('omar_mother'))
    ] },
  { id: 'I5', lesson: 3, concept: 'Reading: the title and the lesson of the story (pp 32-33 ex 3)',
    explain: 'The best title is “Reconnecting”. A few honest words and a meaningful gesture broke the silence. That small act of communication helped them reconnect, not through shouting or long messages, but by simply choosing to speak and listen.',
    variants: [
      mc('easy', 'What filled the family’s dinners after that night?', 'laughter', ['silence', 'arguments', 'homework'], 'Read the last sentence of the story.', plus(pic('omar_laugh'), T)),
      mc('medium', 'What is the best title of the passage?', 'Reconnecting', ['School stress', 'Food traditions', 'Family discipline'], 'The title must cover the end of the story too, not only one detail.'),
      mc('medium', 'What lesson does this story teach us?', 'A few honest words can bring people closer.', ['Long messages are better than talking.', 'Families should eat dinner in silence.', 'Children should not speak to their parents.'], 'What changed after Omar spoke?'),
      fill('medium', 'They reconnected by simply choosing to speak and ___.', 'listen', ['shout', 'leave'], 'It is the other half of a good conversation.'),
      mc('medium', '“At that moment, the silence broke.” What does it mean?', 'The family started to talk.', ['A plate fell on the floor.', 'The room became quiet.', 'Omar left the table.'], 'What is the opposite of silence?')
    ] },
  { id: 'I6', lesson: 3, boss: true, concept: 'The Silent Dinner (Boss)',
    explain: 'The family used to laugh, then became distant because of stress, phones and arguments. Omar spoke honestly, his parents agreed, and their dinners slowly became filled with laughter again.',
    variants: [
      order('boss', 'hard', 'Put the events in order.', ['The family used to laugh together.', 'Communication almost disappeared.', 'Omar said that he missed their talks.', 'Dinners became filled with laughter again.'], 'Start with “a year ago” and finish with what happened after that night.'),
      multi('Why had communication almost disappeared? Choose all the correct answers.', ['school stress', 'phone distractions', 'arguments over small things', 'a long holiday trip'], [0, 1, 2], 'Look for the sentence that begins “Due to”.'),
      boss(mc('hard', '“I feel like we’ve all been strangers lately.” What does Omar mean?', 'They live together but don’t really talk.', ['They have just met for the first time.', 'They have moved to a different city.', 'They have visitors in their house.'], 'Strangers are people who don’t know each other. Are they a new family?')),
      boss(mc('hard', 'If Omar ___ that night, the silence would have continued.', 'hadn’t spoken', ['had spoken', 'didn’t speak', 'hasn’t spoken'], 'In fact he spoke, so the if-part says the opposite.')),
      boss(build('hard', ['They reconnected', 'not through shouting,', 'but by choosing', 'to speak and listen.'], ['spoke'], 'The pattern is “not through …, but by …”.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The School Garden Project, Chapter Two (pp 34-35) ---------- */
IDEAS.push(
  { id: 'J1', lesson: 4, concept: 'Words: proposal, research, determination, courage (p 35 ex 3)',
    explain: 'proposal: a plan or suggestion for others to consider. research: look for information about something. determination: not giving up until achieving something. courage: the ability to do something when you are not afraid.',
    variants: [
      fill('easy', 'A plan or suggestion for others to consider is a ___.', 'proposal', ['talent', 'comment'], 'Zeina wrote a simple one about her garden.', T),
      fill('easy', 'Looking for information about something means to ___.', 'research', ['deserve', 'ignore'], 'Zeina did this online before she wrote her plan.', plus(pic('zeina_research'), T)),
      fill('medium', 'Not giving up until achieving something means ___.', 'determination', ['suggestion', 'distraction'], 'Ms. Hoda liked this quality in Zeina.'),
      fill('medium', 'She showed ___ by speaking in front of everyone.', 'courage', ['weakness', 'silence'], 'Her hands were shaking, but she still did it.', pic('zeina_council')),
      match(['proposal', 'research', 'determination', 'courage'], ['a plan for others to consider', 'look for information', 'not giving up', 'doing something without being afraid'], 'Find the verb first.')
    ] },
  { id: 'J2', lesson: 4, concept: 'Words: talent, shared, deserves (p 35 ex 3)',
    explain: 'talent: a natural ability to do something well. shared: given or used by more than one person. deserve: be worthy of something because of what you did.',
    variants: [
      term('easy', 'A natural ability to do something well.', 'talent', ['comment', 'proposal', 'courage'], 'Painting and singing can be examples.', plus(pic('noha_paint'), T)),
      fill('easy', 'Given or used by more than one person means ___.', 'shared', ['hidden', 'ignored'], 'The garden became this kind of project.', T),
      term('medium', 'To be worthy of something because of what you did.', 'deserve', ['research', 'laugh', 'explain'], 'You worked hard, so you … a prize.'),
      fill('medium', 'Everyone ___ a nice place to learn and enjoy breaks.', 'deserves', ['deserve', 'deserving'], '“Everyone” takes a singular verb.'),
      match(['talent', 'shared', 'deserve'], ['a natural ability', 'used by more than one person', 'be worthy of something'], 'One is a noun, one is an adjective and one is a verb.')
    ] },
  { id: 'J3', lesson: 4, concept: 'Reading: Zeina prepares her idea (pp 34-35 ex 4-5)',
    explain: 'Zeina decided to take responsibility for her idea. She researched school gardens online and wrote a simple proposal. She explained both the good and the difficult sides.',
    variants: [
      tf('easy', 'Zeina wrote a simple proposal about her idea.', true, 'Read the second sentence of the chapter.', T),
      mc('easy', 'What did Zeina research online?', 'school gardens', ['new schools', 'famous painters', 'healthy lunches'], 'What is her project about?', plus(pic('zeina_research'), T)),
      mc('medium', 'How did Zeina prepare to share her idea?', 'She did research and wrote a proposal.', ['She painted a picture of the school.', 'She asked her father to talk for her.', 'She bought plants and tools herself.'], 'She did two things before the meeting.'),
      tf('medium', 'Zeina explained only the good side of her idea.', false, 'Look for the word “both” in the first paragraph.'),
      mc('medium', 'Where did Zeina want to create the garden?', 'behind the school', ['on the school roof', 'near her house', 'in front of the cafeteria'], 'Read her first words at the meeting.')
    ] },
  { id: 'J4', lesson: 4, concept: 'Reading: the student council meeting (pp 34-35 ex 4-5)',
    explain: 'Zeina showed courage by speaking at the student council meeting. Her hands were shaking, but she believed in her plan. Some students laughed. Zeina felt hurt, but she ignored the comment: “This is my school too.”',
    variants: [
      mc('easy', 'What were Zeina’s hands doing at the meeting?', 'shaking', ['clapping', 'waving', 'writing'], 'She was nervous.', plus(pic('zeina_council'), T)),
      tf('easy', 'Zeina showed weakness when she spoke at the student council meeting.', false, 'She was nervous, but did she stop?'),
      mc('medium', 'What happened at the student council meeting?', 'Some students laughed at Zeina’s idea.', ['Everyone agreed with Zeina at once.', 'The teacher asked Zeina to sit down.', 'Zeina forgot what she wanted to say.'], 'Read the short sentence after Zeina asked for help.'),
      mc('medium', 'How did Zeina react when students laughed at her?', 'She felt hurt, but she ignored the comment.', ['She got angry and shouted at the students.', 'She cried and left the meeting at once.', 'She laughed and forgot about her idea.'], 'Read what comes after “Why should we listen to you?”', pic('zeina_laughed')),
      mc('medium', 'What could the students grow in the garden for the cafeteria?', 'vegetables', ['flowers', 'trees', 'rice'], 'Zeina wants something to eat at lunch.')
    ] },
  { id: 'J5', lesson: 4, concept: 'Reading: Ms. Hoda and the team (p 35 ex 4-5)',
    explain: 'Ms. Hoda, the biology teacher, liked Zeina’s determination and helped her speak to different students. Nancy was good with tools, Noha loved painting, Amal was strong, and Sarah was very organized. The garden became their shared project.',
    variants: [
      mc('easy', 'What does Ms. Hoda teach?', 'biology', ['English', 'art', 'math'], 'It is the science of living things, like plants.', plus(pic('zeina_hoda'), T)),
      tf('easy', 'Ms. Hoda liked Zeina’s determination.', true, 'Read the first sentence on page 35.', T),
      mc('medium', 'Who was very organized?', 'Sarah', ['Nancy', 'Noha', 'Amal'], 'She is the last student in the list of talents.', pic('sarah_list')),
      mc('medium', 'What role did Ms. Hoda play?', 'She helped Zeina speak to different students.', ['She wrote the proposal instead of Zeina.', 'She stopped the project before it started.', 'She planted all the vegetables by herself.'], 'Read the second sentence about her.'),
      mc('medium', 'Who was good with tools?', 'Nancy', ['Noha', 'Amal', 'Sarah'], 'She is the first student in the list of talents.', pic('nancy_tools')),
      mc('medium', 'Who was strong?', 'Amal', ['Sarah', 'Nancy', 'Noha'], 'She is the third student in the list of talents.', pic('amal_strong')),
      match(['Nancy', 'Noha', 'Amal', 'Sarah'], ['good with tools', 'loved painting', 'strong', 'very organized'], 'Read the second paragraph on page 35.', 'Match each student to her talent.')
    ] },
  { id: 'J6', lesson: 4, boss: true, concept: 'The School Garden Project, Chapter Two (Boss)',
    explain: 'Zeina took responsibility, did research, spoke with courage, and built a team in which everyone felt confident about her talent. The garden became a shared project.',
    variants: [
      order('boss', 'hard', 'Put the events in order.', ['Zeina wrote a simple proposal.', 'She spoke at the student council meeting.', 'Ms. Hoda helped her speak to students.', 'The garden became a shared project.'], 'First she prepared, then she spoke, then a teacher helped.'),
      multi('What did Zeina do to build her team? Choose all the correct answers.', ['She spoke to different students.', 'She found their special talents.', 'She helped them feel confident.', 'She did all the work alone.'], [0, 1, 2], 'A team means many people.'),
      boss(mc('hard', 'Why is teamwork important in a school project?', 'Each person brings a different talent.', ['Nobody has to work very hard.', 'One person can make all the choices.', 'The project never has a difficult side.'], 'Think of Nancy, Noha, Amal and Sarah.', pic('garden_team'))),
      boss(mc('hard', 'If Zeina ___ the comment, she would have given up.', 'hadn’t ignored', ['had ignored', 'didn’t ignore', 'hasn’t ignored'], 'In fact she ignored it. Say the opposite after “if”.')),
      boss(build('hard', ['The garden was', 'no longer', 'just her idea', '– it became their shared project.'], ['any longer'], 'The two words that mean “not any more” come after the verb “was”.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 36-37) ---------- */
IDEAS.push(
  { id: 'K1', lesson: 5, concept: 'Dialog: Naglaa and her cousin (p 36 ex 1-2)',
    explain: 'Naglaa seemed sad yesterday. She had a little misunderstanding with her cousin, Noha, last weekend. If they had communicated better, they wouldn’t have argued at all. They talked, and it helped them solve everything.',
    variants: [
      mc('easy', 'Who is Noha?', 'Naglaa’s cousin', ['Mona’s sister', 'Naglaa’s teacher', 'Mona’s friend'], 'Read Naglaa’s first answer.', T),
      mc('easy', 'How did Naglaa seem yesterday?', 'sad', ['excited', 'proud', 'bored'], 'Read Mona’s first line.', plus(pic('mona_naglaa'), T)),
      mc('medium', 'What caused the misunderstanding between Naglaa and her cousin?', 'They didn’t communicate well.', ['They lost something important.', 'They were in different schools.', 'They forgot a birthday party.'], 'Naglaa says, “If we had … better, we wouldn’t have argued at all.”', pic('cousins_upset')),
      mc('medium', 'What helped Naglaa and Noha solve the problem?', 'They talked about it.', ['They waited a month.', 'They asked the teacher.', 'They wrote an email.'], 'Read what they did yesterday.', pic('cousins_ok')),
      tf('medium', 'Naglaa feels that she and Noha have finally reconnected.', true, 'Look for the word “finally” in the dialog.')
    ] },
  { id: 'K2', lesson: 5, concept: 'Dialog: honesty, listening and good relations (p 36 ex 1-2, Tip)',
    explain: 'If Mona had been more honest with her sister, they wouldn’t have ended up upset with each other. Once people talk openly, it’s easier to rebuild the bond. Listen first, then talk: people will talk more when they feel you listen.',
    variants: [
      mc('easy', 'What is the conversation tip?', 'Listen first, then talk.', ['Talk first, then listen.', 'Talk more, listen less.', 'Answer before you listen.'], 'What shows the other person that you care?', plus(P('p3i_ahmed_listen', 'Two boys on a school bench'), T)),
      mc('medium', 'What could Mona have done differently with her sister?', 'She could have been more honest.', ['She could have bought her a present.', 'She could have stopped talking to her.', 'She could have asked Naglaa to help.'], 'Read what Mona says after “I totally agree”.', pic('sisters_upset')),
      mc('medium', 'Why is being honest important in communication?', 'It builds trust and stops misunderstandings.', ['It makes your conversations much longer.', 'It helps you win every argument quickly.', 'It lets you keep your feelings secret.'], 'What happens when we “just say what we’re feeling”?'),
      mc('medium', 'What happens once people talk openly?', 'It’s easier to rebuild the bond.', ['It’s harder to be friends again.', 'One small thing becomes a big deal.', 'They argue about everything.'], 'Mona says it after “That’s good to hear”.'),
      mc('medium', 'What can listening carefully do to a problem?', 'stop it from getting bigger', ['make it last much longer', 'turn it into a big deal', 'hide it from your family'], 'Read the Conversation Tip.')
    ] },
  { id: 'K3', lesson: 5, concept: 'Chatty phrases and their meanings (p 37 ex 3)',
    explain: 'That’s cool! = that’s nice. I totally get that = I completely understand. For sure = no doubt. Honestly = to be real. Right? = don’t you agree? Absolutely = yes, I agree.',
    variants: [
      mc('easy', 'What does “That’s cool!” mean?', 'that’s nice', ['it’s cold', 'to be real', 'don’t you agree?'], 'It is not about the weather.', T),
      mc('easy', 'What does “I totally get that” mean?', 'I completely understand', ['I will buy it for you', 'that’s nice', 'don’t you agree?'], 'Here “get” is about an idea, not a thing.', T),
      mc('medium', 'What does “Honestly” mean?', 'to be real', ['that’s nice', 'I completely understand', 'don’t you agree?'], 'You say it before you tell the truth.'),
      mc('medium', 'You say something and want your friend to agree. What do you add at the end?', 'Right?', ['For sure.', 'That’s cool!', 'I totally get that.'], 'You need a question.'),
      match(['That’s cool!', 'I totally get that', 'Right?', 'Absolutely'], ['that’s nice', 'I completely understand', 'don’t you agree?', 'yes, I agree'], 'Start with the only question.', 'Match the phrases to their meanings.')
    ] },
  { id: 'K4', lesson: 5, concept: 'Complete the conversation (pp 36-37)',
    explain: 'Role A: Honestly, if we had communicated better, it wouldn’t have happened. Role B: I totally get that. Sometimes things just get mixed up. Role A: I really want to resolve this. Role B: That’s cool! I want that too. Let’s work on it together.',
    variants: [
      mc('easy', 'Mona: “You seemed sad yesterday. Everything okay?”\nNaglaa: “___”', 'Yes, I’m all right now.', ['Yes, it is yesterday.', 'No, I don’t.', 'She is my cousin.'], 'Mona asks how Naglaa is.', T),
      mc('easy', 'A: “I really want to resolve this.”\nB: “___ Let’s work on it together.”', 'That’s cool! I want that too.', ['Go away! I am busy now.', 'No, I never want that.', 'What is your name?'], 'B is friendly and wants the same thing.', pic('handshake')),
      mc('medium', 'Mona: “___”\nNaglaa: “We did. We talked yesterday.”', 'Did you solve the problem?', ['Do you solve the problem?', 'When did you solve it?', 'Why did you argue?'], 'The answer has “did”, and it is like a “yes”.'),
      mc('medium', 'A: “I’ve been thinking about our fight. If we had communicated better, it wouldn’t have happened.”\nB: “___”', 'I totally get that. Things just get mixed up.', ['I don’t care. It is not my problem at all.', 'I am fine, thanks. How old is your brother?', 'You are welcome. Here is your new phone.'], 'B understands A’s feelings.', pic('calm_talk')),
      mc('medium', 'A: “Talking helps a lot, right?”\nB: “___ Thanks for listening.”', 'Right!', ['Sorry!', 'Never!', 'Hello!'], 'B agrees with A.', T12)
    ] },
  { id: 'K5', lesson: 5, concept: 'The third conditional in the dialog (pp 36-37)',
    explain: 'If we had communicated better, we wouldn’t have argued at all. If I had been more honest with my sister last week, we wouldn’t have ended up upset with each other.',
    variants: [
      mc('easy', 'If we had ___ better, we wouldn’t have argued at all.', 'communicated', ['communicate', 'communicating'], 'After “had” use the past participle.', plus(pic('cousins_upset'), T)),
      mc('easy', 'If we had communicated better, we ___ at all.', 'wouldn’t have argued', ['won’t have argued', 'wouldn’t argue', 'didn’t argue'], 'Naglaa is talking about last weekend, not about the future.'),
      mc('medium', 'If I ___ more honest with my sister, we wouldn’t have ended up upset.', 'had been', ['have been', 'was', 'would be'], 'Use the past perfect of “be”.', pic('sisters_upset')),
      mc('medium', 'Naglaa: “If we had communicated better, we wouldn’t have argued.” What is she expressing?', 'regret', ['a plan', 'an order', 'an invitation'], 'She is sorry about something in the past.'),
      build('medium', ['If we', 'had communicated better,', 'it', 'wouldn’t have happened.'], ['won’t have happened.'], 'Start with the if-part; the comma ends it.')
    ] },
  { id: 'K6', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'Listen first, talk openly and honestly, and use friendly phrases: I totally get that, For sure, Absolutely.',
    variants: [
      order('boss', 'hard', 'Put the conversation in order.', ['You seemed sad yesterday. Everything okay?', 'I’m all right now. I had a misunderstanding with my cousin.', 'Oh, that’s tough. Did you solve the problem?', 'We did. We talked, and it helped.'], 'A question comes before its answer.'),
      multi('Which phrases show that you agree or understand? Choose all the correct answers.', ['Absolutely.', 'For sure.', 'I totally get that.', 'I don’t think so.'], [0, 1, 2], 'One phrase shows that you do not agree.'),
      boss(mc('hard', '“It’s like one small thing turns into a big deal.” What does Naglaa mean?', 'A little problem can become a serious one.', ['A small present can be very expensive.', 'A good deal can save a lot of money.', 'A short talk can become a long friendship.'], 'She is talking about arguments.')),
      boss(mc('hard', 'Mona wasn’t honest with her sister, so they were upset. Which sentence has the same meaning?', 'If Mona had been honest, they wouldn’t have been upset.', ['If Mona had been honest, they would have been upset.', 'If Mona is honest, they won’t be upset.', 'If Mona hadn’t been honest, they wouldn’t have been upset.'], 'Change both facts into their opposites.')),
      table('Is it good or bad for a conversation?', ['good', 'bad'], ['answering before you listen', 'saying what you’re feeling', 'talking openly', 'keeping the problem secret'], [1, 0, 0, 1], 'Remember: “Listen first, then talk.”')
    ] }
);

/* ---------- Lesson 6 · Staying Close + Assessment Corner (pp 38-39) ---------- */
IDEAS.push(
  { id: 'L1', lesson: 6, concept: 'The parts of a learning-from-experience paragraph (p 38 Helpful Hints)',
    explain: 'Introduction: start with the experience or topic you’re giving your opinion on. Briefly explain what happened. Share how you felt. Explain what you learned. Closing sentence: show why this experience is important.',
    variants: [
      mc('easy', 'What comes first in the paragraph?', 'the introduction', ['the closing sentence', 'the lesson learned', 'your feelings'], 'It opens the paragraph.', T),
      mc('easy', 'Which part ends the paragraph?', 'the closing sentence', ['the opening sentence', 'what happened', 'the topic'], 'It shows why this experience is important.', T),
      mc('medium', '“I felt sad when we stopped talking.” Which part of the paragraph is this?', 'personal feelings', ['introduction', 'lesson learned', 'closing sentence'], 'Look at the verb and the adjective.', P('p1r_sad_boy', 'A boy sitting on a step')),
      mc('medium', '“This experience taught me to listen first.” Which part is this?', 'lesson learned', ['what happened', 'opening sentence', 'personal feelings'], 'The word “taught” helps you.'),
      order('normal', 'medium', 'Put the parts of the paragraph in order.', ['Introduction', 'What happened', 'Personal feelings', 'Closing sentence'], 'Say the topic, tell the story, say how you felt, then close.')
    ] },
  { id: 'L2', lesson: 6, concept: 'The model paragraph: Staying Close (p 38)',
    explain: 'Staying close to others needs good communication and a strong connection. If we had talked face to face, we could have avoided any misunderstanding. It takes courage to say sorry or to share true feelings. If we had stayed close to family and friends, life would have been more meaningful and happier.',
    variants: [
      mc('easy', 'What does staying close to others need?', 'good communication', ['a lot of money', 'a new phone', 'a big house'], 'Read the first sentence of the paragraph.', plus(pic('family_table'), T)),
      mc('medium', 'What takes courage?', 'saying sorry', ['sending a text', 'staying distant', 'being silent'], 'Look for the sentence with the word “courage”.', pic('say_sorry')),
      mc('medium', 'What could we have avoided if we had talked face to face?', 'misunderstanding', ['friendship', 'honesty', 'connection'], 'It is something bad that happens between people.'),
      mc('medium', 'What could we have done if we had been more supportive?', 'resolved problems', ['become distant', 'lost our friends', 'avoided our family'], 'Read the sentence about people who become distant.'),
      fill('medium', 'If we had stayed close to family and friends, life would have been more ___ and happier.', 'meaningful', ['distant', 'awkward'], 'It means “full of importance”.')
    ] },
  { id: 'L3', lesson: 6, concept: 'Target language and vocabulary (p 38)',
    explain: 'If she had eaten her breakfast, she wouldn’t have been hungry. Target words: communication, connection, face-to-face, calm, misunderstand, honest, distant, supportive, resolve, courage, meaningful, determination.',
    variants: [
      mc('easy', 'If she had eaten her breakfast, she ___ hungry.', 'wouldn’t have been', ['won’t have been', 'wouldn’t be', 'wasn’t'], 'The if-part has “had eaten”.', pic('hungry_class')),
      fill('easy', 'If she had ___ her breakfast, she wouldn’t have been hungry.', 'eaten', ['ate', 'eat'], 'eat – ate – …?', T),
      fill('medium', 'We don’t talk or meet anymore. We have become ___.', 'distant', ['supportive', 'honest'], 'It is the opposite of “close”.', pic('awkward')),
      fill('medium', 'Always tell the truth. Be ___.', 'honest', ['distant', 'awkward'], 'Mona wished she had been like this with her sister.', T12),
      fill('medium', 'Let’s talk quietly and ___ this problem.', 'resolve', ['courage', 'calm'], 'You need a verb that means “find a solution”.', pic('calm_talk'))
    ] },
  { id: 'L4', lesson: 6, concept: 'Assessment Corner: vocabulary (p 39 ex 1)',
    explain: 'awkward: feeling uncomfortable or strange. gesture: a sign or action that shows feeling or intent. reconnect: to build a relationship again. frustrated: feeling upset due to difficulty. meaningful: full of importance or feeling.',
    variants: [
      tap('Tap the picture of a friendly gesture.', 'cmGest', 'The hands say something without words.'),
      mc('easy', 'Which word means “feeling uncomfortable or strange”?', 'awkward', ['meaningful', 'calm', 'supportive'], 'Two people sit together and nobody knows what to say.', T),
      mc('medium', 'Which word means “feeling upset due to difficulty”?', 'frustrated', ['respectful', 'meaningful', 'calm'], 'You try many times and it still doesn’t work.', pic('frustrated')),
      mc('medium', 'Which word means “full of importance or feeling”?', 'meaningful', ['awkward', 'distant', 'frustrated'], 'It ends with “-ful”.'),
      match(['awkward', 'gesture', 'reconnect', 'meaningful'], ['feeling uncomfortable or strange', 'a sign or action that shows feeling', 'to build a relationship again', 'full of importance or feeling'], 'One of the four words is a verb and one is a noun.')
    ] },
  { id: 'L5', lesson: 6, concept: 'Assessment Corner: language (p 39 ex 2-3)',
    explain: 'If I had done my homework, the teacher wouldn’t have been angry. If she had known about the test, she would have studied harder. They would have won the game if they had practiced more. If we had brought a map, we wouldn’t have gotten lost.',
    variants: [
      mc('easy', 'If I ___ (do) my homework, the teacher ___ (not be) angry.', 'had done … wouldn’t have been', ['have done … wouldn’t have been', 'had done … won’t be', 'did … wouldn’t have been'], 'Use the past perfect, then “would not have” + the past participle.', P('p1s_angry_teacher', 'A teacher and a boy with a paper')),
      mc('medium', 'If she ___ (know) about the test, she ___ (study) harder.', 'had known … would have studied', ['had knew … would have studied', 'knew … would have studied', 'had known … would study'], 'know – knew – …?'),
      mc('medium', 'They ___ (win) the game if they ___ (practice) more.', 'would have won … had practiced', ['had won … would have practiced', 'would win … had practiced', 'would have won … practiced'], 'Here the result comes first and the if-part comes second.', pic('lost_match')),
      mc('medium', 'If we ___ (bring) a map, we ___ (not get) lost.', 'had brought … wouldn’t have gotten', ['had brought … won’t have gotten', 'have brought … wouldn’t have gotten', 'had bring … wouldn’t have gotten'], 'bring – brought – brought. Then think about the result.', pic('lost_map')),
      mc('medium', 'If he had gone to the party, he ___.', 'would have had fun', ['will have fun', 'has fun', 'had had fun'], 'Choose the ending in the third conditional.', P('p2e_party', 'A room with balloons and a cake')),
      mc('medium', 'If it had rained during our school trip, ___.', 'we would have gone home early', ['we will have gone home early', 'we will go home early', 'we had gone home early'], 'It didn’t rain. Choose the imaginary result.', P('p1r_trip_bus', 'A yellow bus full of children'))
    ] },
  { id: 'L6', lesson: 6, boss: true, concept: 'Staying Close (Boss)',
    explain: 'A good opinion paragraph opens with the topic, tells what happened, shares feelings and the lesson learned, and closes with why it matters. The third conditional helps you write about what you learned.',
    variants: [
      order('boss', 'hard', 'Put the sentences in order to make a paragraph.', ['Communication is very important in friendships.', 'Last month, my friend misunderstood my message.', 'I felt sad because we stopped talking.', 'So I always talk face to face now to keep my friends.'], 'Topic, what happened, feelings, closing.'),
      multi('Which sentences are third conditional? Choose all the correct answers.', ['If we had talked, we would have solved it.', 'They would have won if they had practiced.', 'If I had known, I would have come.', 'If you talk to him, he will listen.'], [0, 1, 2], 'One sentence is about the future.'),
      boss(mc('hard', 'You ___ late if you had missed the school bus last week.', 'would have been', ['will have been', 'had been', 'would be'], 'Find the if-part first: it is at the end.', P('p1s_bus_wait', 'Children beside a white bus'))),
      boss(mc('hard', 'Which is the best closing sentence for a paragraph about communication?', 'That day showed me that honest words keep friends close.', ['Last week, my friend Ali sent me a message about our match.', 'I am going to write about communication in this paragraph.', 'My phone is new, and it has a very good camera.'], 'It shows why the experience is important; it does not start the story.')),
      boss(build('hard', ['They', 'would have won the game', 'if they', 'had practiced more.'], ['practiced more.'], 'The result comes first, so there is no comma.'))
    ] }
);

window.IDEAS = IDEAS;
})();
