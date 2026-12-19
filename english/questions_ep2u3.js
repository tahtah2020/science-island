/* English · Prep 2 · Term 1 · Unit 3 "Facing Challenges" · ministry book "English Preparatory 2" (Student's Book), first term 2026/2027 (book pages 41-54)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Overcoming Challenges (pp 42-43) · 2 Advice for Facing Challenges + past simple and past continuous (pp 44-45)
            3 Facing Traffic Challenges (pp 46-47) · 4 Story Time: The Little Inventor, Chapter Three "Inspiring Success" (pp 48-49)
            5 Let's Talk (pp 50-51) · 6 The Power of Facing Challenges (p 52) + Assessment Corner (p 53); p 54 (My Self-Reflection) is a checklist, not asked.
   Idea letters (one per lesson): M, N, O, P, Q, R (Unit 1 used A-F and S, Unit 2 used G-L).  Boss ideas: M6, N6, O5, P4, Q6, R6.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a fifth timed (12-15 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep2u3 on branch images), english/assets/p2g_*.webp; tap picture ch6; fig 'photo'.
   Review notes:
   - Listening is not asked: Laila's story (QR code, p 44 ex 2-4) has no printed text. Open tasks are not asked: p 42 ex 1, 2 and 4 question 1-3 (asked only
     from the text), p 43 ex 7 (pairs speaking, only its printed phrases are asked), p 44 ex 1, p 45 ex 5 and ex 8, p 46 ex 1 and ex 4 question 2,
     p 48 ex 1 and ex 6 (opinions), p 49 ex 5 (answered from the text), p 50 ex 2 question 4, p 51 ex 3 (role-play: only its printed lines are asked),
     p 52 Writing and Your Task (writing 90-100 words), p 53 section A answers are asked from the text.
   - p 45 ex 6 and ex 7: the book's answers are not printed; they follow the Tip box (past simple = finished action; past continuous = was / were + verb-ing,
     the action in progress; an interrupting action is in the past simple). Ex 7 item 1 "As I ... to school, it ... to rain" is answered "was walking / began".
   - p 51 ex 4: the four gaps are answered from the sense of the dialog (To be honest / Really / I don't expect that / I agree).
   - Connectors because / so / although (p 50 Conversation Tip, p 51 Real Talk Tip): only the printed example is quoted; the other items are derived from the Tip and
     the learning outcomes.
   - p 53 section C prints only items 1 and 2 (the rest of the exercise is not in the book file); they are asked.
   - Review 1 (pp 55-57) revises Units 1 and 2 and is not part of this unit. Only Review 1 Lesson 2 ex 2 (six past simple / past continuous items, p 56) belongs to the
     grammar of this unit: it is asked in idea N5 with the book's own options. The Review "Story" items belong to Unit 1-2 and are not asked here.
   - p 49 ex 2 box has "honest"; the vocabulary match (ex 7) and the text use "honestly" and "honesty": all three forms are asked. */
(function () {
window.CHAPTER = { id: 'ep2u3', title: 'Facing Challenges' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });
const P = (src, label) => ({ fig: 'photo', pic: ph(src, label) });
const LAB = {
  soha_hard: 'A girl frowning at a grammar notebook and a pile of books', soha_quiz: 'A girl with her head down over a test paper', soha_study: 'Two girls practising together with notebooks and a laptop',
  soha_posters: 'A girl pinning colourful posters on her bedroom wall', soha_proud: 'A smiling girl holding up a test paper', courage: 'A girl climbing a rope wall at school',
  late_school: 'A boy running toward a school gate', walk_friend: 'A boy walking to school who sees his friend waving', dinner_phone: 'A family at dinner with a phone ringing on the table',
  rain_walk: 'A boy walking to school as the first raindrops fall', flat_tire: 'A father looking at a flat tire on his car', class_quiet: 'Students working quietly while the teacher opens the door',
  lights_out: 'Two friends at computers in a suddenly dark room', fall_run: 'A girl falling on a running track', arm_bike: 'A boy falling off his bicycle in a park',
  pollution: 'A busy road with grey smoke rising from the cars', metro: 'A metro train arriving at a platform', bridge: 'A long cable bridge over a river at sunset',
  bus_bike: 'A street with a bus, a bicycle and a train', amal_fair: 'Two girls beside a small green robot at a school fair', amal_robot: 'A small green robot with a speech bubble',
  clapping: 'Children clapping in a decorated hall', teacher_smile: 'A teacher smiling at a girl at her desk in a classroom', amal_proud: 'A girl standing with her green robot among smiling children',
  inspire: 'Children working on projects together', fair_tables: 'A school fair hall with project tables', hany_speech: 'A boy giving a speech in front of his class',
  nervous: 'A boy at the front of a classroom with clasped hands', deep_breath: 'A boy taking a deep breath with his eyes closed', research: 'A boy reading books and a laptop at a library table',
  father_daughter: 'A father talking kindly to his daughter on a sofa', samy_hany: 'Two boys talking in the school yard', amina_dry: 'A girl looking at dry soil in a garden bed', quiz_paper: 'A school desk with a test paper marked with red circles',
  amina_water: 'A girl watering small plants', amina_leaves: 'A girl smiling at small green leaves in the soil', writing: 'A student writing in a notebook at a desk'
};
const pic = f => P(['p2g_' + f], LAB[f]);
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 }, B = { mode: 'boss' };
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, id, hint, o) => Object.assign({ type: 'tap', diagram: 'ch6', mode: 'normal', level: 'easy', q, answer: id, hint }, o);
const match = (q, left, right, hint) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => Object.assign({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
const boss = o => Object.assign({}, o, B, { level: 'hard' });

const IDEAS = [];

/* ---------- Lesson 1 · Overcoming Challenges (pp 42-43) ---------- */
IDEAS.push(
  { id: 'M1', lesson: 1, concept: 'Words: challenge, courage, determination, obstacle (p 43 ex 6)',
    explain: 'challenge: a difficult situation or task. courage: being brave when facing difficulties. determination: not giving up easily. obstacle: something that blocks your path.',
    variants: [
      tap('Tap: obstacle.', 'chObstacle', 'Something that blocks your path.', T),
      term('easy', 'A difficult situation or task.', 'challenge', ['courage', 'obstacle', 'determination'], 'Soha faced a new one in her English class.', T),
      term('easy', 'Being brave when facing difficulties.', 'courage', ['determination', 'challenge', 'obstacle'], 'You need it when you feel afraid.', T),
      fill('easy', 'Something that blocks your path is an ___.', 'obstacle', ['challenge', 'courage'], 'It can stop you from moving forward.', T),
      term('medium', 'Not giving up easily.', 'determination', ['courage', 'challenge', 'obstacle'], 'Soha showed it when she watched videos and practiced.'),
      mc('easy', 'What does “determination” mean?', 'not giving up easily', ['being afraid of difficulties', 'a difficult situation or task', 'something that blocks your path'], 'Think about a person who keeps trying.'),
      match('Match the words to their meanings.', ['courage', 'challenge', 'determination', 'obstacle'],
        ['being brave when facing difficulties', 'a difficult situation or task', 'not giving up easily', 'something that blocks your path'], 'Start with the word you know best.')
    ] },
  { id: 'M2', lesson: 1, concept: 'Words in context: discouraged, keep going, give up, step by step (p 42 ex 3)',
    explain: 'After failing a quiz, Soha felt discouraged. Instead of giving up, she showed determination. Her teacher said: “Take it step by step. Focus on one rule at a time.” “It takes courage to keep going.”',
    variants: [
      fill('easy', 'After failing a quiz, Soha felt ___.', 'discouraged', ['proud', 'excited'], 'Think about how you feel when a test goes badly.', Object.assign({}, pic('quiz_paper'), T)),
      mc('easy', 'Which phrase means “do not stop”?', 'keep going', ['give up', 'take a break', 'make a mistake'], 'Soha did this, even when it was difficult.', T),
      mc('easy', 'Which phrase means “stop trying”?', 'give up', ['keep going', 'do more research', 'face a challenge'], 'Soha did not do this.'),
      mc('medium', 'What does “discouraged” mean?', 'feeling that you want to stop trying', ['feeling very proud of yourself', 'feeling very brave', 'feeling very hungry'], 'Soha felt it after failing, then she kept going.'),
      mc('medium', 'Soha’s teacher said: “Take it ___.”', 'step by step', ['all at once', 'without help', 'in a hurry'], 'She told her to focus on one rule at a time.')
    ] },
  { id: 'M3', lesson: 1, concept: 'Reading: Soha and the grammar challenge (p 42 ex 3-4, p 43 ex 5)',
    explain: 'Soha always enjoyed English, but this year she faced a new challenge: grammar lessons became very difficult. She especially struggled with the passive voice. After failing a quiz, she felt discouraged. She watched videos, practiced with a friend and made grammar posters. She passed her next quiz and felt proud of herself. “It takes courage to keep going, even when something feels difficult.”',
    variants: [
      mc('easy', 'What was the main problem Soha faced?', 'Understanding grammar rules', ['Speaking English with others', 'Finding English videos', 'Remembering vocabulary'], 'Read the second sentence of the text.', pic('soha_hard')),
      mc('easy', 'Which word best describes Soha’s feeling after passing the quiz?', 'Proud', ['Lazy', 'Determined', 'Sorry'], 'Read the sentence after she passed her next quiz.'),
      mc('easy', 'Which part of grammar was especially difficult for Soha?', 'the passive voice', ['the alphabet', 'spelling', 'the numbers'], 'Look for the word “especially”.'),
      tf('easy', 'Soha gave up after failing the quiz.', false, 'Read what she did after saying “This is too hard.”', T),
      tf('easy', 'Soha passed her next quiz.', true, 'Read the second-to-last paragraph.', T),
      mc('easy', 'Who said, “Take it step by step”?', 'Soha’s teacher', ['Soha’s friend', 'Soha’s mother', 'Soha herself'], 'The person who noticed her struggle.'),
      mc('medium', 'What helped Soha overcome her challenge?', 'Practicing regularly and asking for help', ['Giving up on English', 'Copying her friend’s answers', 'Changing subjects'], 'Think about what she did after her teacher spoke.'),
      fill('medium', 'Soha’s teacher said, “Focus on ___ rule at a time.”', 'one', ['two', 'every'], 'She wanted Soha to take small steps.'),
      mc('medium', 'What lesson can we learn from Soha’s experience?', 'It takes courage to keep going, even when something feels difficult.',
        ['It is better to stop when a lesson is hard.', 'Only perfect students pass quizzes.', 'Friends should do your work for you.'], 'Read Soha’s last words.')
    ] },
  { id: 'M4', lesson: 1, concept: 'Time expressions: after that, then, finally (Tip, p 42)',
    explain: 'Time expressions like (after that, then, finally) help you understand the order of events in a story. First Soha failed a quiz. After that she practiced with a friend. Finally she passed her next quiz.',
    variants: [
      mc('easy', 'What do time expressions like “after that, then, finally” help you understand?', 'the order of events in a story', ['the title of a text', 'the number of paragraphs', 'the meaning of every word'], 'Read the Tip box.', T),
      mc('easy', 'Which time expression shows the LAST event in a story?', 'finally', ['then', 'after that', 'at first'], 'Think about the end of the story.', T),
      fill('easy', 'Soha failed a quiz. ___, she practiced with a friend.', 'After that', ['Although', 'Because'], 'It shows what came next.'),
      build('medium', ['After that,', 'Soha', 'worked harder.'], ['Because'], 'The time expression comes first.'),
      mc('medium', 'Put Soha’s story in order: 1 She felt proud. 2 She failed a quiz. 3 She practiced with a friend.', '2, 3, 1', ['1, 2, 3', '3, 2, 1', '2, 1, 3'], 'Start with the problem and end with the result.')
    ] },
  { id: 'M5', lesson: 1, concept: 'Speaking: expressing problems and suggesting solutions (p 43 ex 7)',
    explain: 'Expressing Problems: “It’s difficult to...”, “I have trouble with...”, “The problem is...”. Suggesting Solutions / Making Recommendations: “It might be a good idea to...”, “How about...?”, “Maybe we should...”, “I suggest...”. “I’m always late for school.” “You should go to bed early.”',
    variants: [
      mc('easy', 'Which phrase expresses a problem?', 'I have trouble with...', ['How about...?', 'I suggest...', 'Maybe we should...'], 'Does it tell about a difficulty or offer advice?', T),
      mc('easy', 'Which phrase suggests a solution?', 'It might be a good idea to...', ['It’s difficult to...', 'The problem is...', 'I have trouble with...'], 'Does it tell about a difficulty or offer advice?', T),
      mc('easy', '“I’m always late for school.” Which is the best advice?', 'You should go to bed early.', ['You should stay up late.', 'You should watch more TV.', 'You should skip school.'], 'Which advice fixes the problem?', pic('late_school')),
      fill('medium', '“___ going to bed earlier?”', 'How about', ['I have trouble with', 'The problem is'], 'It is a question that offers an idea.'),
      fill('medium', '“___ is that I don’t have enough time.”', 'The problem', ['Maybe we should', 'How about'], 'It starts to explain a difficulty.'),
      fill('medium', '“___ ask the teacher for help.”', 'Maybe we should', ['It’s difficult to', 'I have trouble with'], 'It offers an idea to a group.')
    ] },
  { id: 'M6', lesson: 1, boss: true, concept: 'Overcoming challenges (Boss)',
    explain: 'Soha watched videos, practiced with a friend and made grammar posters. “It takes courage to keep going, even when something feels difficult.” “I have trouble with...” expresses a problem; “How about...?” suggests a solution.',
    variants: [
      boss(multi('What did Soha do to overcome her challenge? Choose all the correct answers.', ['She watched videos.', 'She practiced with a friend.', 'She made grammar posters for her room.', 'She changed her class.'], [0, 1, 2], 'Read the paragraph that starts “With determination”.')),
      boss(table('Does the sentence express a problem or suggest a solution?', ['problem', 'solution'], ['I have trouble with grammar.', 'How about practicing with a friend?', 'The problem is my homework.', 'I suggest asking the teacher.'], [0, 1, 0, 1], 'A problem tells about a difficulty; a solution gives advice.')),
      boss(fill('hard', 'It takes ___ to keep going, even when something feels difficult.', 'courage', ['obstacle', 'challenge'], 'Read Soha’s last words.')),
      boss(build('hard', ['It takes', 'courage', 'to keep going,', 'even when', 'something feels difficult.'], ['obstacle'], 'Start with “It takes”.')),
      boss(mc('hard', 'Which word describes Soha when she did not stop trying?', 'determined', ['discouraged', 'careless', 'lazy'], 'Think about the way she kept working.'))
    ] }
);

/* ---------- Lesson 2 · Advice for Facing Challenges (pp 44-45) ---------- */
IDEAS.push(
  { id: 'N1', lesson: 2, concept: 'Past simple (Tip, p 45 ex 7)',
    explain: 'We use the Past Simple Tense to talk about actions that started and finished in the past. Example: She fell during the race. They played football yesterday. Zein watched a movie last night. Irregular verbs: break → broke, see → saw.',
    variants: [
      mc('easy', 'When do we use the past simple?', 'for actions that started and finished in the past', ['for actions happening now', 'for plans for tomorrow', 'for habits in the future'], 'Read the Tip: Past Simple Tense.', T),
      fill('easy', 'She ___ during the race.', 'fell', ['was falling', 'falls'], 'The action started and finished.', Object.assign({}, pic('fall_run'), T)),
      fill('easy', 'They ___ football yesterday.', 'played', ['were playing', 'play'], 'Yesterday = it is finished.', T),
      fill('easy', 'Zein ___ a movie last night.', 'watched', ['was watching', 'watches'], 'Last night = it is finished.', T),
      mc('easy', 'What is the past simple of “break”?', 'broke', ['broken', 'breaked', 'breaking'], 'It is an irregular verb.'),
      mc('easy', 'What is the past simple of “see”?', 'saw', ['seen', 'seeing', 'sawed'], 'It is an irregular verb.'),
      mc('medium', 'Which sentence is in the past simple?', 'Zein watched a movie last night.', ['Zein is watching a movie.', 'Zein will watch a movie tonight.', 'Zein watches a movie every night.'], 'Look for a verb that shows a finished action.'),
      build('medium', ['They', 'played', 'football', 'yesterday.'], ['playing'], 'A finished action: use the past simple.')
    ] },
  { id: 'N2', lesson: 2, concept: 'Past continuous: was / were + verb-ing (Tip, p 45; target language p 52)',
    explain: 'We use the Past Continuous to describe an action that was in progress at a specific moment in the past. Example: I was reading a story at 10:00 yesterday. Basma was watching TV at 6 yesterday. They were playing online games.',
    variants: [
      mc('easy', 'When do we use the past continuous?', 'for an action that was in progress at a specific moment in the past', ['for an action in the future', 'for a daily habit now', 'for a finished action only'], 'Read the Tip about 10:00 yesterday.'),
      fill('easy', 'Basma ___ watching TV at 6 yesterday.', 'was', ['were', 'is'], 'Basma = she. Which helping verb fits one person?', T),
      fill('easy', 'They ___ playing online games.', 'were', ['was', 'is'], 'They = more than one person.', Object.assign({}, pic('lights_out'), T)),
      fill('easy', 'I ___ reading a story at 10:00 yesterday.', 'was', ['were', 'am'], 'Which helping verb goes with “I” in the past?'),
      mc('medium', 'How do we form the past continuous?', 'was / were + verb-ing', ['did + verb', 'have / has + past participle', 'am / is / are + verb-ing'], 'Look at the examples in the Tip box.'),
      mc('medium', 'Which sentence is in the past continuous?', 'Basma was watching TV at 6 yesterday.', ['Samir bought a bicycle yesterday.', 'Basma watches TV every day.', 'Basma will watch TV at 6.'], 'Look for was / were and a verb ending in -ing.'),
      build('medium', ['Basma', 'was watching', 'TV', 'at 6 yesterday.'], ['is watching'], 'was + verb-ing.')
    ] },
  { id: 'N3', lesson: 2, concept: 'Choose the verb form: past simple or past continuous (p 45 ex 6)',
    explain: '1. While I was walking to school, I saw my friend. 2. We were eating dinner when the phone rang. 3. My brother arrived while I was doing my homework. 4. It was raining when we left the house. 5. The students were working quietly when the teacher came in.',
    variants: [
      fill('easy', 'While I ___ to school, I saw my friend.', 'was walking', ['walked', 'am walking'], 'A longer action was in progress when the other happened.', pic('walk_friend')),
      fill('easy', 'While I was walking to school, I ___ my friend.', 'saw', ['was seeing', 'see'], 'A short action that interrupted.'),
      fill('easy', 'We ___ dinner when the phone rang.', 'were eating', ['ate', 'was eating'], 'We = more than one person; the action was in progress.', pic('dinner_phone')),
      fill('medium', 'We were eating dinner when the phone ___.', 'rang', ['was ringing', 'rings'], 'A short action that interrupted the dinner.'),
      fill('medium', 'My brother ___ while I was doing my homework.', 'arrived', ['was arriving', 'arrives'], 'A short action that interrupted.'),
      fill('medium', 'My brother arrived while I ___ my homework.', 'was doing', ['did', 'were doing'], 'My homework was in progress when he arrived.'),
      fill('medium', 'It ___ when we left the house.', 'was raining', ['rained', 'is raining'], 'The rain was already in progress.', pic('rain_walk')),
      fill('medium', 'The students ___ quietly when the teacher came in.', 'were working', ['worked', 'was working'], 'Students = plural; the work was in progress.', pic('class_quiet')),
      fill('medium', 'The students were working quietly when the teacher ___ in.', 'came', ['was coming', 'comes'], 'A short action that interrupted.')
    ] },
  { id: 'N4', lesson: 2, concept: 'Fill in the correct form (p 45 ex 7)',
    explain: '1. As I was walking to school, it began to rain. 2. She was cooking dinner when the phone rang. 3. They played football yesterday. 4. I broke my arm while I was riding my bike. 5. My dad was driving to work when he had a flat tire. 6. Zein watched a movie last night.',
    variants: [
      fill('easy', 'As I ___ to school, it began to rain.', 'was walking', ['walked', 'am walking'], 'The walking was in progress when the rain began.', pic('rain_walk')),
      fill('easy', 'As I was walking to school, it ___ to rain.', 'began', ['was beginning', 'begins'], 'A short action that interrupted the walk.'),
      fill('easy', 'She ___ dinner when the phone rang.', 'was cooking', ['cooked', 'were cooking'], 'The cooking was in progress.'),
      fill('medium', 'I ___ my arm while I was riding my bike.', 'broke', ['was breaking', 'breaked'], 'A short action: the irregular past of “break”.', pic('arm_bike')),
      fill('medium', 'I broke my arm while I ___ my bike.', 'was riding', ['rode', 'were riding'], 'The riding was in progress.'),
      fill('medium', 'My dad ___ to work when he had a flat tire.', 'was driving', ['drove', 'were driving'], 'The driving was in progress.', pic('flat_tire')),
      fill('medium', 'My dad was driving to work when he ___ a flat tire.', 'had', ['was having', 'has'], 'A short action that interrupted.')
    ] },
  { id: 'N5', lesson: 2, concept: 'Review 1 Lesson 2 ex 2: past simple and past continuous (p 56)',
    explain: '1. While I was running, I fell down. 2. They were playing football when it started to rain. 3. She broke her leg while she was skating. 4. When the teacher arrived, we were talking loudly. 5. I heard a strange noise while I was trying to sleep. 6. The students were studying when the fire alarm went off.',
    variants: [
      mc('easy', 'While I ___, I fell down.', 'was running', ['run', 'am running', 'ran'], 'The running was in progress when I fell.'),
      mc('easy', 'They ___ football when it started to rain.', 'were playing', ['played', 'are playing', 'play'], 'The playing was in progress.'),
      mc('medium', 'She ___ her leg while she ___.', 'broke / was skating', ['broke / skated', 'was breaking / skated', 'breaks / is skating'], 'First a short action, then an action in progress.'),
      mc('medium', 'When the teacher arrived, we ___ loudly.', 'were talking', ['talks', 'talk', 'are talking'], 'The talking was in progress when she arrived.', pic('class_quiet')),
      mc('medium', 'I ___ a strange noise while I ___ to sleep.', 'heard / was trying', ['hear / am trying', 'was hearing / tried', 'heard / tried'], 'The noise was a short action; trying to sleep was in progress.'),
      mc('medium', 'The students ___ when the fire alarm ___.', 'were studying / went off', ['studied / was going off', 'studied / went off', 'study / goes off'], 'One action was in progress; the other interrupted it.')
    ] },
  { id: 'N6', lesson: 2, boss: true, concept: 'Past simple and past continuous (Boss)',
    explain: 'She was running when she fell. While she was running, she fell down. While they were playing online games, the lights went out. I was reading a story at 10:00 yesterday.',
    variants: [
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['While she was running, she fell down.', 'She was running when she fell.', 'She was fell when she ran.', 'While she ran, she was falling down.'], [0, 1], 'The longer action uses was / were + verb-ing; the interruption is a past simple verb.')),
      boss(table('Which tense is the verb in bold?', ['past simple', 'past continuous'], ['She fell during the race.', 'I was reading a story at 10:00.', 'They played football yesterday.', 'They were playing online games.'], [0, 1, 0, 1], 'Was / were + verb-ing is the past continuous.')),
      boss(build('hard', ['While they', 'were playing', 'online games,', 'the lights', 'went out.'], ['played'], 'The longer action comes after “While”.')),
      boss(fill('hard', 'While they ___ online games, the lights went out.', 'were playing', ['played', 'was playing'], 'The game was in progress; the lights interrupted it.', pic('lights_out'))),
      boss(mc('hard', 'Which sentence is correct?', 'I was reading a story when my friend called me.', ['I read a story when my friend was calling me.', 'I was read a story when my friend called me.', 'I reading a story when my friend called me.'], 'The action in progress uses was + verb-ing; the interruption is simple.'))
    ] }
);

/* ---------- Lesson 3 · Facing Traffic Challenges (pp 46-47) ---------- */
IDEAS.push(
  { id: 'O1', lesson: 3, concept: 'Words: flyover, monorail, move around, stressed, traffic jam, tunnel (p 47 ex 5)',
    explain: 'flyover: a road that passes over another road on a bridge. monorail: a train that runs on a single rail, usually above the ground. move around: to travel or go from place to place. stressed: feeling worried, nervous, or under pressure. traffic jam: long lines of cars that cannot move or are moving very slowly. tunnel: a passage built under the ground or through a mountain.',
    variants: [
      tap('Tap: flyover.', 'chFlyover', 'A road that passes over another road on a bridge.', T),
      tap('Tap: monorail.', 'chMonorail', 'A train that runs on a single rail above the ground.', T),
      tap('Tap: tunnel.', 'chTunnel', 'A passage built through a mountain.', T),
      tap('Tap: traffic jam.', 'chJam', 'Long lines of cars that cannot move.', T),
      tap('Tap: stressed.', 'chStress', 'Feeling worried or under pressure.'),
      term('easy', 'Long lines of cars that cannot move or are moving very slowly.', 'traffic jam', ['flyover', 'tunnel', 'monorail'], 'You can see it on a busy road.'),
      match('Match the words to their meanings.', ['flyover', 'monorail', 'move around', 'stressed', 'traffic jam', 'tunnel'],
        ['a road that passes over another road on a bridge', 'a train that runs on a single rail, usually above the ground', 'to travel or go from place to place', 'feeling worried, nervous, or under pressure', 'long lines of cars that cannot move or are moving very slowly', 'a passage built under the ground or through a mountain'], 'Start with the word you know best.')
    ] },
  { id: 'O2', lesson: 3, concept: 'Fill in the spaces with the words in the box (p 47 ex 6)',
    explain: '1. I was late for school because we got stuck in a traffic jam. 2. The train went through a dark tunnel under the mountain. 3. A new flyover was built to help cars cross the busy road below. 4. The city uses a monorail to help people travel faster above the streets. 5. During exams, I often feel very stressed. 6. In big cities, it’s easier to move around using buses, bikes, or trains.',
    variants: [
      fill('easy', 'I was late for school because we got stuck in a ___.', 'traffic jam', ['tunnel', 'flyover'], 'Many cars were not moving.', T),
      fill('easy', 'The train went through a dark ___ under the mountain.', 'tunnel', ['monorail', 'traffic jam'], 'A passage through a mountain.', T),
      fill('medium', 'A new ___ was built to help cars cross the busy road below.', 'flyover', ['tunnel', 'monorail'], 'The cars cross above the road below.'),
      fill('medium', 'The city uses a ___ to help people travel faster above the streets.', 'monorail', ['flyover', 'traffic jam'], 'It is a train on one rail.', pic('bus_bike')),
      fill('easy', 'During exams, I often feel very ___.', 'stressed', ['tunnel', 'monorail'], 'Feeling worried or under pressure.', T),
      fill('medium', 'In big cities, it’s easier to ___ using buses, bikes, or trains.', 'move around', ['stressed', 'traffic jam'], 'To travel from place to place.')
    ] },
  { id: 'O3', lesson: 3, concept: 'Reading: Traffic problems in Cairo (p 46 ex 2-3)',
    explain: 'Cairo is a very busy city. Every day, there is a big traffic jam on streets and highways. Many people drive cars, and roads get blocked. This causes pollution, making the air dirty. It also makes people feel stressed and tired from waiting.',
    variants: [
      mc('easy', 'What is one result of traffic jams in Cairo?', 'Pollution', ['Clean air', 'Less travel', 'Empty streets'], 'Read the first paragraph.'),
      fill('easy', 'Traffic jams cause ___, making the air dirty.', 'pollution', ['flyovers', 'tunnels'], 'The air is not clean.', T),
      tf('easy', 'Traffic jams make people feel stressed and tired.', true, 'Read the last sentence of the first paragraph.', T),
      tf('easy', 'Cairo is a quiet city with few cars.', false, 'Read the first sentence.', T),
      mc('medium', 'Why do roads get blocked in Cairo?', 'Many people drive cars.', ['Few people use buses.', 'The metro is too fast.', 'There are no roads.'], 'Read the sentence before “This causes pollution”.'),
      mc('medium', 'How do traffic jams make people feel?', 'stressed and tired', ['happy and rested', 'proud and excited', 'brave and strong'], 'Read the last sentence of the first paragraph.')
    ] },
  { id: 'O4', lesson: 3, concept: 'Reading: Egypt’s solutions (p 46 ex 3-4)',
    explain: 'Egypt is working to solve this problem. New metro lines like Line 3 and Line 4 were built. Projects such as Tahya Misr Bridge and 6th of October Bridge help cars move faster. The country is building an electric train and a monorail. Egypt also made flyovers and tunnels. Now, traffic is a little better. People use public transportation more. Egypt wants to build more roads, bridges, and train lines in the future. This will help Cairo become cleaner and easier to move around.',
    variants: [
      mc('easy', 'Which one of these bridges helps solve traffic problems?', 'Tahya Misr Bridge', ['Nile River Bridge', 'Peace Bridge', 'Freedom Bridge'], 'Read the second paragraph.', pic('bridge')),
      mc('easy', 'What public transport projects are being built in Egypt now?', 'Electric train and monorail', ['New airports', 'More taxis', 'Highway cameras'], 'Read the second paragraph.'),
      mc('easy', 'Which new metro lines were built?', 'Line 3 and Line 4', ['Line 1 and Line 2', 'Line 5 and Line 6', 'Line 7 and Line 8'], 'Read the first sentence about the metro.', pic('metro')),
      mc('medium', 'Why does Egypt want more metro lines and roads?', 'To make travel easier and cleaner', ['To sell more cars', 'To reduce walking', 'To stop people from driving'], 'Read the last sentence of the text.'),
      mc('medium', 'How do bridges and flyovers help solve traffic problems?', 'They help cars move faster.', ['They stop cars from moving.', 'They make roads longer.', 'They bring more cars.'], 'Read the sentence with the two named bridges.'),
      tf('medium', 'Now, people use public transportation less.', false, 'Read the sentence after “Now, traffic is a little better”.'),
      mc('medium', 'What does Egypt want to build in the future?', 'More roads, bridges and train lines', ['More airports', 'More car factories', 'More parking only'], 'Read the last paragraph.')
    ] },
  { id: 'O5', lesson: 3, boss: true, concept: 'Traffic problems and solutions (Boss)',
    explain: 'Problems: traffic jams, pollution, stressed and tired people. Solutions: new metro lines, Tahya Misr Bridge, 6th of October Bridge, an electric train, a monorail, flyovers and tunnels.',
    variants: [
      boss(multi('What did Egypt build or plan to solve traffic problems? Choose all the correct answers.', ['Metro lines 3 and 4', 'Tahya Misr Bridge', 'A monorail', 'A new airport'], [0, 1, 2], 'Read the second paragraph.')),
      boss(table('Is it a problem or a solution?', ['problem', 'solution'], ['pollution', 'people stressed and tired from waiting', 'new metro lines', 'flyovers and tunnels'], [0, 0, 1, 1], 'A problem makes life harder; a solution helps.')),
      boss(build('hard', ['Egypt', 'also made', 'flyovers', 'and tunnels.'], ['sells'], 'Start with “Egypt”.')),
      boss(fill('hard', 'People use public ___ more now.', 'transportation', ['pollution', 'tunnels'], 'Metro, buses and trains are examples.')),
      boss(mc('hard', 'What will help Cairo become cleaner and easier to move around?', 'More roads, bridges and train lines', ['More cars and more traffic', 'Fewer metro lines', 'Closing all tunnels'], 'Read the last sentence.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Little Inventor, Chapter Three (pp 48-49) ---------- */
IDEAS.push(
  { id: 'P1', lesson: 4, concept: 'Words: creativity, display, honestly, inspire, determination (p 48 ex 2, p 49 ex 7)',
    explain: 'creativity: coming up with new and original ideas. display: to show something so others can see it. honestly: in a trustful way; not lying or deceiving. inspire: to be a role model for others in doing good things. determination: not giving up, even when there are difficulties.',
    variants: [
      term('easy', 'To show something so others can see it.', 'display', ['inspire', 'creativity', 'honestly'], 'The children did this with their work at the fair.', T),
      term('easy', 'Coming up with new and original ideas.', 'creativity', ['determination', 'display', 'inspire'], 'Amal’s robot shows it.', T),
      term('medium', 'To be a role model for others in doing good things.', 'inspire', ['display', 'creativity', 'honestly'], 'Amal did this from that day on.'),
      term('medium', 'In a trustful way; not lying or deceiving.', 'honestly', ['creativity', 'display', 'inspire'], 'Amal expressed herself this way.'),
      fill('easy', 'On the day of the fair, all the children ___ their work.', 'displayed', ['inspired', 'admired'], 'They showed it to the visitors.'),
      match('Match the words to their meanings.', ['creativity', 'display', 'honestly', 'inspire', 'determination'],
        ['coming up with new and original ideas', 'to show something so others can see it', 'in a trustful way; not lying or deceiving', 'to be a role model for others in doing good things', 'not giving up, even when there are difficulties'], 'Start with the word you know best.')
    ] },
  { id: 'P2', lesson: 4, concept: 'Reading: Amal at the Creative Fair (p 48 ex 3, p 49 ex 4)',
    explain: 'On the day of the fair, all the children displayed their work. Amal stood proudly with her robot. When she presented it, the robot spoke: “Be yourself. Never give up!” Everyone clapped. The children who once laughed at her now admired Amal’s hard work and creativity. The teacher said, “Amal, you showed determination and honesty.”',
    variants: [
      mc('easy', 'When Amal presented her robot, the robot ___.', 'spoke', ['sang a song', 'made a noise', 'fell over'], 'Read the first paragraph.', pic('amal_fair')),
      mc('easy', 'The children who once laughed at Amal now ___ her hard work and creativity.', 'admired', ['ignored', 'questioned', 'criticized'], 'Read the second paragraph.'),
      mc('medium', 'The teacher told Amal she showed determination and ___.', 'honesty', ['a bad attitude', 'sadness', 'great humor'], 'Read the teacher’s words.', pic('teacher_smile')),
      mc('medium', 'Amal felt proud because she had expressed herself honestly, used digital tools responsibly, and showed ___ to others.', 'empathy', ['anger', 'indifference', 'fear'], 'Read the third paragraph.'),
      tf('easy', 'Everyone clapped after Amal’s presentation.', true, 'Read the second paragraph.', T),
      tf('easy', 'The children who once laughed at Amal still laughed at her.', false, 'Read what they did now.', T),
      mc('medium', 'Who said, “You showed determination and honesty”?', 'The teacher', ['Yara', 'Amal’s mother', 'The robot'], 'Read the second paragraph of the text.')
    ] },
  { id: 'P3', lesson: 4, concept: 'Reading: the message of the robot and why Amal was proud (p 48 ex 3, p 49 ex 5)',
    explain: 'The robot spoke: “Be yourself. Never give up!” Everyone clapped. Amal felt proud, not because she won a prize, but because she had expressed herself honestly, used digital tools responsibly, and showed empathy to others. From that day on, Amal inspired others to follow their dreams, express themselves, and help one another.',
    variants: [
      mc('easy', 'What message did Amal’s robot give at the fair?', 'Be yourself. Never give up!', ['Win the prize!', 'Always work alone.', 'Hello, I am a robot.'], 'Read what the robot said when she presented it.', pic('amal_robot')),
      mc('easy', 'How did the children who once laughed at Amal react to her presentation?', 'They clapped and admired her work.', ['They laughed again.', 'They left the fair.', 'They ignored her robot.'], 'Read the second paragraph.'),
      mc('medium', 'Why did Amal feel proud at the end of the fair?', 'She had expressed herself honestly.', ['She won a prize.', 'Her robot was the biggest.', 'She finished first.'], 'Read the sentence that says “not because”.', pic('amal_proud')),
      mc('medium', 'How did Amal inspire others?', 'She inspired them to follow their dreams and help one another.', ['She gave them money.', 'She told them to stop trying.', 'She showed them a prize.'], 'Read the last paragraph.'),
      fill('medium', 'From that day on, Amal ___ others to follow their dreams.', 'inspired', ['displayed', 'admired'], 'She was a role model for them.')
    ] },
  { id: 'P4', lesson: 4, boss: true, concept: 'The Little Inventor, Chapter Three (Boss)',
    explain: 'Amal felt proud because she had expressed herself honestly, used digital tools responsibly, and showed empathy to others. The robot said: “Be yourself. Never give up!” From that day on, Amal inspired others.',
    variants: [
      boss(multi('Why did Amal feel proud? Choose all the correct answers.', ['She expressed herself honestly.', 'She used digital tools responsibly.', 'She showed empathy to others.', 'She won the first prize.'], [0, 1, 2], 'Read the sentence that says “not because she won a prize”.')),
      boss(table('Is the sentence true or false?', ['true', 'false'], ['The robot spoke at the fair.', 'The children never changed their opinion of Amal.', 'The teacher praised Amal’s determination.', 'Amal inspired others to follow their dreams.'], [0, 1, 0, 0], 'Check each sentence in the text.')),
      boss(build('hard', ['Amal', 'inspired', 'others', 'to follow their dreams.'], ['displayed'], 'Start with the name of the girl.')),
      boss(fill('hard', 'The robot said, “Be yourself. Never ___ up!”', 'give', ['keep', 'make'], 'It is the opposite of “keep going”.')),
      boss(mc('hard', 'Which word means “coming up with new and original ideas”?', 'creativity', ['honesty', 'determination', 'empathy'], 'Amal’s robot is a good example.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 50-51) ---------- */
IDEAS.push(
  { id: 'Q1', lesson: 5, concept: 'Words: made a mistake, keep going, give up, do more research, honesty (p 50)',
    explain: 'Hany felt discouraged because he made a mistake while he was speaking. “How did you keep going?” “You didn’t give up.” “I said that I am not sure of the answer, so I will do more research.” “With honesty and determination, you can get through it.”',
    variants: [
      mc('easy', 'What does “make a mistake” mean?', 'to do something wrong', ['to win a prize', 'to learn something new', 'to give a speech'], 'Hany did this while he was speaking.', T),
      mc('easy', 'What does “do more research” mean?', 'to look for more information', ['to give a speech', 'to stay calm', 'to make a mistake'], 'Hany said it when he was not sure of the answer.', T),
      mc('medium', 'Which phrase means “not stop trying”?', 'keep going', ['do more research', 'make a mistake', 'feel nervous'], 'Samy asked Hany how he did this.'),
      fill('medium', 'Hany felt ___ because he made a mistake while he was speaking.', 'discouraged', ['proud', 'honest'], 'He felt less hopeful.'),
      fill('medium', 'With honesty and ___, you can get through it.', 'determination', ['research', 'mistake'], 'Not giving up easily.')
    ] },
  { id: 'Q2', lesson: 5, concept: 'Reading: When Things Get Hard, Samy and Hany (p 50 ex 1-2)',
    explain: 'Samy: Hi Hany, you looked really happy at school today. Hany: I gave a short speech to my class about facing problems. It was a big challenge, but I’m glad I did it. I was very nervous at first. I even felt discouraged because I made a mistake while I was speaking. I just told myself to stay calm. I was sure I could do it. Another challenge was when I was asked a question I was not sure of. I said that I am not sure of the answer, so I will do more research.',
    variants: [
      mc('easy', 'What was Hany’s challenge?', 'He gave a short speech to his class about facing problems.', ['He lost his school bag.', 'He failed an exam.', 'He missed the bus.'], 'Read Hany’s first answer.'),
      mc('easy', 'Why did Hany feel discouraged while giving his speech?', 'He made a mistake.', ['He forgot his homework.', 'His friend was late.', 'The class was empty.'], 'Read Hany’s second line.'),
      mc('medium', 'How did Hany handle his nervousness?', 'He told himself to stay calm.', ['He stopped the speech.', 'He asked the class to leave.', 'He did not speak at all.'], 'Read what he said when Samy asked how he kept going.'),
      mc('medium', 'What did Hany do when he was asked a question he was not sure of?', 'He said he was not sure and would do more research.', ['He guessed the answer.', 'He left the room.', 'He copied from a book.'], 'Read his answer to “Oh my, what did you do?”.'),
      tf('easy', 'Hany felt nervous at first.', true, 'Read Hany’s second line.', T),
      tf('easy', 'Hany gave up after making a mistake.', false, 'Samy said, “You didn’t give up.”', T),
      mc('medium', 'What did Samy think of Hany’s answer when he was not sure?', 'It was very brave and took courage.', ['It was funny.', 'It was careless.', 'It was lazy.'], 'Read Samy’s answer after Hany talked about research.'),
      fill('medium', 'Hany said, “Sometimes, an ___ can surprise you, but with honesty and determination, you can get through it.”', 'obstacle', ['honesty', 'mistake'], 'Something that blocks your path.', pic('samy_hany'))
    ] },
  { id: 'Q3', lesson: 5, concept: 'Talking about experiences: Really? To be honest, That’s great, I didn’t expect that (p 51 ex 3, Real Talk Tip)',
    explain: 'When talking about personal experiences, try using phrases like “To be honest...” and “I didn’t expect that, but...”. These expressions make your story feel real and help others understand your feelings. Student B: “Really? Did you feel discouraged at any point?” Student A: “To be honest, I forgot what to say! But I was determined to keep going.” Student B: “That’s great. It takes courage to stay calm like that.”',
    variants: [
      mc('easy', 'Which phrase can you use when you talk about a personal experience?', 'To be honest...', ['Never mind...', 'Maybe later...', 'Don’t ask...'], 'Read the Real Talk Tip.', T),
      mc('easy', 'Which phrase can show that something surprised you?', 'I didn’t expect that, but...', ['That’s my homework...', 'I suggest...', 'I have trouble with...'], 'Read the Real Talk Tip.'),
      fill('medium', 'I ___ that to happen because I knew my part very well.', 'didn’t expect', ['didn’t expected', 'wasn’t expect'], 'After “didn’t” we use the simple verb.'),
      fill('medium', 'Student B: “___? Did you feel discouraged at any point?”', 'Really', ['To be honest', 'I agree'], 'A word that shows surprise and interest.'),
      fill('medium', 'Student A: “To be honest, I ___ what to say!”', 'forgot', ['was forgetting', 'forget'], 'The action is finished: the past simple.')
    ] },
  { id: 'Q4', lesson: 5, concept: 'Target Vocabulary: Mr. Shaker and Fatma (p 51 ex 4)',
    explain: 'Fatma: To be honest, Dad. I have to stand in front of the whole class tomorrow, and I’m really nervous. Mr. Shaker: Really? Just take a deep breath and try to relax. You’ve prepared well. Fatma: What if I make a mistake or forget what to say? Mr. Shaker: I don’t expect that. But anyway, the important thing is not to be scared. Fatma: But this week has been so hard... Mr. Shaker: I agree, that’s not easy. But I’m proud of how you’re handling everything.',
    variants: [
      fill('easy', 'Fatma: “___, Dad. I have to stand in front of the whole class tomorrow, and I’m really nervous.”', 'To be honest', ['Really', 'I agree'], 'She tells her real feeling.', pic('father_daughter')),
      fill('easy', 'Mr. Shaker: “___? Just take a deep breath and try to relax.”', 'Really', ['To be honest', 'I agree'], 'He is surprised and asks.'),
      fill('medium', 'Mr. Shaker: “___. But anyway, the important thing is not to be scared.”', 'I don’t expect that', ['I agree', 'Really'], 'He says he does not think she will make a mistake.'),
      fill('medium', 'Mr. Shaker: “___, that’s not easy. But I’m proud of how you’re handling everything.”', 'I agree', ['To be honest', 'Really'], 'He accepts that she is right.'),
      mc('medium', 'Why was Fatma nervous?', 'She had to stand in front of the whole class tomorrow.', ['She lost her science project.', 'She was late for school.', 'She had no homework.'], 'Read her first line.')
    ] },
  { id: 'Q5', lesson: 5, concept: 'Connectors: because, so, although (Conversation Tip, p 50)',
    explain: 'Use connectors like because, so, and although to explain ideas clearly. Example: I felt discouraged because I made a mistake. because = a reason. so = a result. although = a surprising contrast.',
    variants: [
      mc('easy', 'Which connector gives a reason?', 'because', ['so', 'although', 'then'], 'It answers “why?”.', T),
      fill('easy', 'I felt discouraged ___ I made a mistake.', 'because', ['so', 'although'], 'It gives the reason.', T),
      fill('medium', 'Hany made a mistake, ___ he felt discouraged.', 'so', ['because', 'although'], 'It shows a result.'),
      fill('medium', '___ Hany was nervous, he finished his speech.', 'Although', ['Because', 'So'], 'It shows a surprising contrast.', pic('hany_speech')),
      mc('medium', 'Which sentence is correct?', 'Soha felt proud because she passed her quiz.', ['Soha felt proud so she passed her quiz.', 'Soha felt proud although she passed her quiz.', 'Soha because felt proud she passed her quiz.'], 'Which part gives the reason?')
    ] },
  { id: 'Q6', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'Hany gave a speech, felt discouraged because he made a mistake, told himself to stay calm, and said he would do more research. “That was very brave of you. It takes a lot of courage to say that.”',
    variants: [
      boss(multi('What did Hany do to keep going? Choose all the correct answers.', ['He told himself to stay calm.', 'He said he would do more research.', 'He stopped the speech.', 'He asked Samy to answer.'], [0, 1], 'Read Hany’s answers to Samy’s questions.')),
      boss(table('Which word or phrase is it?', ['gives a reason', 'shows a result'], ['because', 'so', 'since the reason is that', 'as a result'], [0, 1, 0, 1], 'A reason answers “why?”; a result tells what happened next.')),
      boss(build('hard', ['I felt', 'discouraged', 'because', 'I made a mistake.'], ['although'], 'The reason comes after “because”.')),
      boss(fill('hard', '“It takes a lot of ___ to say that.”', 'courage', ['obstacle', 'research'], 'Samy said Hany was very brave.')),
      boss(mc('hard', 'Which sentence uses “although” correctly?', 'Although I was nervous, I kept going.', ['Although I was nervous, so I kept going.', 'I was nervous although because I kept going.', 'Although I kept going because nervous.'], 'The contrast is in the first part.'))
    ] }
);

/* ---------- Lesson 6 · The Power of Facing Challenges (p 52) + Assessment Corner (p 53) ---------- */
IDEAS.push(
  { id: 'R1', lesson: 6, concept: 'Target language: past simple and past continuous (p 52)',
    explain: 'Samir bought a bicycle yesterday. Basma was watching TV at 6 yesterday. While they were playing online games, the lights went out.',
    variants: [
      fill('easy', 'Samir ___ a bicycle yesterday.', 'bought', ['was buying', 'buys'], 'Yesterday = it is finished.', T),
      fill('easy', 'Basma ___ TV at 6 yesterday.', 'was watching', ['watched', 'were watching'], 'At 6 = the action was in progress.', T),
      fill('medium', 'While they were playing online games, the lights ___.', 'went out', ['were going out', 'go out'], 'A short action that interrupted.', pic('lights_out')),
      mc('medium', 'Which sentence has an action in progress?', 'Basma was watching TV at 6 yesterday.', ['Samir bought a bicycle yesterday.', 'The lights went out.', 'Samir buys a bicycle.'], 'Look for was / were + verb-ing.')
    ] },
  { id: 'R2', lesson: 6, concept: 'Target vocabulary: challenge, courage, discouraged, determination, obstacle, stressed, creativity, inspired (p 52)',
    explain: 'challenge - courage - discouraged - determination - obstacle - stressed - creativity - inspired. Try to include at least 6 of these words in your paragraph.',
    variants: [
      fill('easy', 'Every ___ teaches us something useful.', 'challenge', ['creativity', 'obstacle'], 'A difficult situation or task.', T),
      fill('easy', 'During exams, I often feel very ___.', 'stressed', ['inspired', 'proud'], 'Feeling worried or under pressure.', T),
      fill('medium', 'Amal’s hard work and ___ made the children admire her.', 'creativity', ['obstacle', 'stress'], 'New and original ideas.'),
      fill('medium', 'Amal’s story ___ others to follow their dreams.', 'inspired', ['discouraged', 'stressed'], 'It made them want to do good things.'),
      fill('medium', 'A big rock was an ___ on the path.', 'obstacle', ['courage', 'creativity'], 'It blocks the way.'),
      fill('medium', 'After failing the test, he felt ___, but he did not stop.', 'discouraged', ['inspired', 'proud'], 'He felt like giving up for a moment.'),
      mc('medium', 'Which word is NOT in the target vocabulary box?', 'passive', ['courage', 'stressed', 'inspired'], 'Check the list of eight words.')
    ] },
  { id: 'R3', lesson: 6, concept: 'Writing a paragraph: topic sentence, supporting sentences, concluding sentence (p 52)',
    explain: 'Facing challenges helps us grow stronger and more confident. When we deal with problems, we learn new skills. Each challenge also teaches us something useful about ourselves and the world. Even when it feels hard, not giving up makes us braver. In the end, facing challenges makes us better prepared for the future. Writing tip: 1 Topic Sentence tells the reader what the paragraph is about. 2 Supporting Sentences (2-4) give more information, details or examples. Use linking words like because, for example, then, or also. 3 Concluding Sentence summarizes the idea or shares the writer’s opinion or feeling.',
    variants: [
      mc('easy', 'What is the topic sentence of the paragraph?', 'Facing challenges helps us grow stronger and more confident.', ['When we deal with problems, we learn new skills.', 'Even when it feels hard, not giving up makes us braver.', 'In the end, facing challenges makes us better prepared for the future.'], 'It is the first sentence.', pic('writing')),
      mc('easy', 'What is the concluding sentence?', 'In the end, facing challenges makes us better prepared for the future.', ['Facing challenges helps us grow stronger and more confident.', 'When we deal with problems, we learn new skills.', 'Each challenge also teaches us something useful about ourselves and the world.'], 'It is the last sentence.'),
      mc('easy', 'What does a topic sentence do?', 'It tells the reader what the paragraph is about.', ['It ends the paragraph.', 'It checks the spelling.', 'It gives only examples.'], 'Read Writing Tip 1.', T),
      mc('medium', 'What does a concluding sentence do?', 'It summarizes the idea or shares the writer’s opinion or feeling.', ['It starts the paragraph.', 'It gives the title.', 'It lists the target words.'], 'Read Writing Tip 3.'),
      mc('medium', 'How many supporting sentences does the tip say a paragraph can have?', '2 to 4', ['10 to 12', 'None', '6 to 8'], 'Read Writing Tip 2.'),
      mc('medium', 'Which words are linking words from the Writing Tip?', 'because, for example, then, also', ['challenge, courage, obstacle', 'yesterday, tomorrow, today', 'passive, active, modal'], 'They connect your ideas.'),
      mc('medium', 'How long should your paragraph be?', '90 to 100 words', ['20 to 30 words', '200 to 250 words', '500 words'], 'Read “Your Task”.'),
      mc('medium', 'How many of the target words should you try to include?', 'at least 6', ['only 1', 'exactly 2', 'all 20'], 'Read the Target Vocabulary box.')
    ] },
  { id: 'R4', lesson: 6, concept: 'Assessment Corner A: Reading, Amina’s garden (p 53 ex 1)',
    explain: 'Amina wanted to grow a small vegetable garden, but the soil in her yard was very dry. At first, the seeds did not grow, and she felt disappointed. However, Amina decided not to give up. Every day, she watered the soil and moved the plants to a sunnier place. After a few weeks, small green leaves began to appear. Amina felt proud because she learned that hard work and patience can help her overcome challenges.',
    variants: [
      mc('easy', 'What did Amina want to do?', 'Grow a small vegetable garden.', ['Build a small house.', 'Paint a picture.', 'Buy a new bicycle.'], 'Read the first sentence.'),
      mc('easy', 'What problem did she face first?', 'The soil in her yard was very dry, and the seeds did not grow.', ['She had no yard.', 'The plants were too big.', 'She lost her seeds.'], 'Read the first two sentences.'),
      mc('medium', 'What did Amina do to solve the problem?', 'She watered the soil every day and moved the plants to a sunnier place.', ['She gave up and bought vegetables.', 'She stopped watering the plants.', 'She moved to a new house.'], 'Read the sentences after “decided not to give up”.'),
      mc('medium', 'What lesson did Amina learn in the end?', 'Hard work and patience can help us overcome challenges.', ['Seeds always grow quickly.', 'It is better to give up early.', 'Dry soil is the best soil.'], 'Read the last sentence.', pic('amina_leaves')),
      fill('easy', 'At first, the seeds did not grow, and Amina felt ___.', 'disappointed', ['proud', 'excited'], 'The plan did not work yet.', T),
      tf('easy', 'After a few weeks, small green leaves began to appear.', true, 'Read the sentence before the last one.', T),
      tf('easy', 'Amina gave up when the seeds did not grow.', false, 'Read the sentence that starts “However”.', T)
    ] },
  { id: 'R5', lesson: 6, concept: 'Assessment Corner B and C: Vocabulary and Language (p 53 ex 2-3)',
    explain: 'B. The company announced that they would open a new office next year. Many people experience a feeling of fear when they stand on a very high place. After practicing a lot, she felt confident about giving her presentation. She was facing a big challenge. C. While I was walking to school, I saw an accident. I was reading a book when my friend called me.',
    variants: [
      mc('easy', 'The company ___ that they would open a new office next year.', 'announced', ['guessed', 'whispered', 'hid'], 'A company tells everybody its plans.'),
      mc('easy', 'Many people experience a feeling of ___ when they stand on a very high place.', 'fear', ['hunger', 'thirst', 'boredom'], 'Think about how you feel up high.'),
      mc('medium', 'After practicing a lot, she felt ___ about giving her presentation.', 'confident', ['nervous', 'confused', 'shy'], 'Practice makes you feel sure.'),
      mc('medium', 'She was ___ a big challenge.', 'facing', ['listening', 'reading', 'looking'], 'We say “___ a challenge” when we deal with it.'),
      fill('medium', 'While I ___ to school, I saw an accident.', 'was walking', ['walked', 'am walking'], 'The walking was in progress when I saw it.'),
      fill('medium', 'While I was walking to school, I ___ an accident.', 'saw', ['was seeing', 'see'], 'A short action that interrupted.'),
      fill('medium', 'I ___ a book when my friend called me.', 'was reading', ['read', 'were reading'], 'The reading was in progress.'),
      fill('medium', 'I was reading a book when my friend ___ me.', 'called', ['was calling', 'calls'], 'A short action that interrupted.')
    ] },
  { id: 'R6', lesson: 6, boss: true, concept: 'The Power of Facing Challenges (Boss)',
    explain: 'Facing challenges helps us grow stronger and more confident. Supporting sentences: When we deal with problems, we learn new skills. Each challenge also teaches us something useful about ourselves and the world. Even when it feels hard, not giving up makes us braver. Amina watered the soil every day and moved the plants to a sunnier place.',
    variants: [
      boss(multi('Which are supporting sentences in the paragraph “Facing Challenges”? Choose all the correct answers.', ['When we deal with problems, we learn new skills.', 'Each challenge also teaches us something useful about ourselves and the world.', 'Even when it feels hard, not giving up makes us braver.', 'In the end, facing challenges makes us better prepared for the future.'], [0, 1, 2], 'The first sentence is the topic sentence and the last one is the concluding sentence.')),
      boss(table('Which part of the paragraph is it?', ['topic sentence', 'concluding sentence'], ['Facing challenges helps us grow stronger and more confident.', 'In the end, facing challenges makes us better prepared for the future.', 'Start with a clear sentence that tells the reader what the paragraph is about.', 'End with a sentence that summarizes the idea.'], [0, 1, 0, 1], 'The topic sentence starts; the concluding sentence ends.')),
      boss(build('hard', ['Every day,', 'Amina', 'watered the soil', 'and moved the plants', 'to a sunnier place.'], ['gave up'], 'Start with “Every day,”.')),
      boss(fill('hard', 'In the end, facing challenges makes us better ___ for the future.', 'prepared', ['discouraged', 'stressed'], 'It is the concluding sentence of the paragraph.')),
      boss(mc('hard', 'Which sentence is correct?', 'While Amina was watering the plants, the sun came out.', ['While Amina watered the plants, the sun was coming out.', 'While Amina was water the plants, the sun came out.', 'While Amina watering the plants, the sun came out.'], 'The watering was in progress; the sun interrupted it.'))
    ] }
);

window.IDEAS = IDEAS;
})();
