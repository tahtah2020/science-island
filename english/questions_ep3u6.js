/* English · Prep 3 · Term 1 · Unit 6 "Why Do We Like Stories?" · ministry book "English, Preparatory Schools, Year Three, Term 1" (Student's Book), 2026/2027 (book pages 85-99, audioscript pp 106-107)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 The Power of Stories (pp 86-87) · 2 The Story That Helped Me: listening (script pp 106-107) and reported statements (pp 88-89) · 3 Elements of A Story (pp 90-91)
            4 Story Time: The School Garden Project, Chapter Six "Looking Forward" (pp 92-93) · 5 Let's Talk (pp 94-95) · 6 My Own Story: writing a story (pp 96-97) + Assessment Corner (p 98);
            the learning outcomes page and p 99 (Self-Reflection) are not asked. Review 2 (pp 100-102) is not asked: it waits for the review of the whole term.
   Idea letters (one per lesson, letters of earlier units with new numbers): F7-F13, G7-G15, H8-H14, I7-I12, J7-J11, K7-K13.  Boss ideas: F13, G15, H14, I12, J11, K13.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · distractors = real slips · no "correct the underlined word".
   Pictures: english/assets/p3s_*.webp (generated, jobs ep3u6_t and ep3u6 on branch images) and pictures of Units 4 and 5 (p3t_*, p3d_*); fig 'photo', tap grid 'story6'.
   Review notes (the book prints no answer key):
   - Listening p 88 ex 3 IS asked, as reading questions: the book prints the talk of Ali and Omar on pp 106-107.
   - Open tasks are not asked: p 86 ex 1, p 87 ex 3 question 4 and ex 5, p 88 ex 1, p 90 ex 1, p 91 ex 4 (retelling) and ex 5 (own story), p 92 ex 1, p 93 ex 6 question 3, p 94 warm-up, p 95 ex 2 questions 2-3 and the microphone game, p 97 Your task.
   - p 89 ex 6 number 2: "I played football yesterday" becomes "had played ... the day before / the previous day". The Tip does not print the past perfect; Gem and Bit by Bit both give "had played". "played" is never a wrong option.
   - p 89 ex 6 number 4: "help me with my project" (told me) and "help you with your project" are both possible: only the verb (could) and the first pronoun (she) are asked.
   - p 89 ex 7 number 2: "I" must be "she"; "lived" may also become "had lived": only the pronoun is asked.
   - p 89 ex 8 number 1: the book prints "says" among the options; "Sama says Rody helped her" is also good English, so "says" is not an option here.
   - Time expressions: the day before = the previous day; the following day = the day after. One is never a wrong option for the other.
   - p 90: the crow is "he" in ex 2 and "she / her" in the story: the questions use "she". Folk stories and fables both teach lessons, and non-fiction and historical stories are both about real events: they are never options for each other without a word that decides (animals, the past).
   - p 91 ex 3: setting, characters, conflict and solution are derived from the story and Tip (2). The Learning Outcomes also name "climax": the lesson does not explain it, so it is not asked.
   - p 93 ex 6 number 1 prints "Zein's": it is Zeina.
   - p 94: reporting with "says" keeps the present tense in the talk; the Tip of p 89 covers "said" only, so no rule is asked about it.
   - p 98 ex 3 gaps 1-4 are open: they are asked with one line that fits and lines that clearly do not. */
(function () {
window.CHAPTER = { id: 'ep3u6', title: 'Why Do We Like Stories?' };
/* name -> [file, screen-reader label (never the answer)] */
const PIX = {
  imagine: ['p3s_imagine', 'A girl on a rug with an open book and a thought cloud'], read: ['p3s_read2', 'Two boys at a desk with one book'], care: ['p3s_empathy', 'Two boys in a park, one with his head down'], library: ['p3s_library', 'A boy in front of a bookcase'],
  wallet: ['p3s_wallet', 'A boy and a man with a wallet in a street'], think: ['p3t_write', 'A boy at a desk with a notebook'], views: ['p3d_views', 'Two boys on two sides of a model house'], argue: ['p3s_argue', 'Two boys in a school yard'],
  debate: ['p3s_debate', 'Two boys behind two stands in a classroom'], calm: ['p3s_calm', 'A boy behind a stand with a hand on his chest'], ali: ['p3s_omar_ali', 'Two boys in a corridor with a red book'], grandma: ['p3s_grandma', 'A girl and an old woman'],
  ball: ['p3t_ball', 'Boys with a ball in a park'], park: ['p3s_park', 'Three boys on a path with trees'], tennis: ['p3s_tennis', 'A boy with a racket'], project: ['p3d_layla', 'A girl and a boy at a table with a model'], shop: ['p3s_shopping', 'A girl with two bags in front of a shop'],
  dahab: ['p3s_dahab', 'Four boys in front of the sea'], lab: ['p3s_science', 'A girl at a table with a microscope'], bike: ['p3d_bike', 'A boy beside a bicycle'], mom: ['p3s_helpmom', 'A boy with plates and a woman in a kitchen'], bed: ['p3t_read_bed', 'A boy on his bed with a book'],
  want: ['p3s_fox_want', 'An animal with a thought cloud'], forest: ['p3s_forest', 'Tall trees and a path'], meet: ['p3s_fox_crow', 'A bird on a branch and an animal under the tree'], fall: ['p3s_cheese_fall', 'A bird on a branch, an animal on the grass, and something in the air'], run: ['p3s_fox_run', 'An animal on a forest path'], crow: ['p3s_crow_sad', 'A bird on a branch'],
  comic: ['p3s_comic', 'A boy in an armchair with a book'], trip: ['p3s_adventure', 'A boy with a big backpack high above the trees'], folk: ['p3s_folk', 'An old man and two boys beside a lantern'], dragon: ['p3s_dragon', 'A green animal with wings in the sky'], statue: ['p3t_museum_hall', 'Two visitors in a large hall'],
  zeina: ['p3t_leader', 'Three girls in a school garden'], basket: ['p3d_zeina', 'A girl with a basket in a garden'], paint: ['p3s_bench_paint', 'Two girls in a garden with brushes'], quiet: ['p3s_garden_read', 'A girl on a garden bench'], team: ['p3t_garden', 'Four girls in a garden'], truth: ['p3d_truth', 'Three girls in a garden'],
  mic: ['p3d_mic', 'A boy beside a stage'], seed: ['p3t_fertilizer', 'Two hands and a small plant'], sarah: ['p3s_sarah_amal', 'Two girls in a library'], teacher: ['p3d_listen', 'A teacher and a girl at a desk'], brother: ['p3s_brother', 'A young man and a girl on a sofa'], retell: ['p3s_retell', 'A girl in front of a class'],
  bone: ['p3s_dog_bone', 'A brown dog on the grass'], bridge: ['p3s_dog_bridge', 'A brown dog above the water'], water: ['p3s_dog_water', 'A brown dog with its head down'], bark: ['p3s_dog_bark', 'A brown dog above the water with its mouth open'], sad: ['p3s_dog_sad', 'A brown dog alone'],
  knight: ['p3s_knight', 'A person in armour in front of a castle'], night: ['p3s_knight_night', 'A person in armour with a lantern at night'], phone: ['p3s_phone_nervous', 'A girl with a phone at her ear'], history: ['p3s_history', 'A boy at a desk with a big book and a model ship'], laila: ['p3s_omar_laila', 'A boy and a girl at a library table'],
  laptop: ['p3t_laptop', 'A boy at a laptop'], book: ['p3s_openbook', 'An open book on a table']
};
const pic = f => ({ fig: 'photo', pic: { src: [PIX[f][0]], label: PIX[f][1] } });
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 };
const plus = (a, b) => Object.assign({}, a, b);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q: 'True or false? ' + q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, answer, hint) => ({ type: 'tap', diagram: 'story6', mode: 'timed', seconds: 15, level: 'easy', q, answer, hint });
const match = (left, right, hint, q) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint, o) => Object.assign({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint }, o);
const easyTable = { mode: 'normal', level: 'medium' };
/* the right sequence is written first to last; the page gets it mixed */
const order = (mode, level, q, seq, hint) => ({ type: 'order', mode, level, q, items: [seq[1], seq[3], seq[0], seq[2]], answer: [2, 0, 3, 1], hint });
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });
const IDEAS = [];

/* ---------- Lesson 1 · The Power of Stories (pp 86-87) ---------- */
IDEAS.push(
  { id: 'F7', lesson: 1, concept: 'Words: aware, spark, moral (p 87 ex 4)',
    explain: 'aware: knowing or noticing something. spark: to start or cause something to happen. moral: related to what is right or wrong in behavior.',
    variants: [
      term('easy', 'Knowing or noticing something.', 'aware', ['angry', 'greedy', 'unfair'], 'It is an adjective that begins with the letter a.', T),
      term('easy', 'To start or cause something to happen.', 'spark', ['stop', 'forget', 'finish'], 'It is also a tiny piece of fire.', T),
      term('medium', 'Related to what is right or wrong in behavior.', 'moral', ['funny', 'various', 'physical'], 'Giving a lost wallet back is a good example.', pic('wallet')),
      fill('medium', 'Reading makes us more ___ of the world around us.', 'aware', ['greedy', 'unfair'], 'We know and notice more things.', pic('read')),
      fill('medium', 'Good stories ___ our imagination.', 'spark', ['respond', 'agree'], 'They make it start working.', pic('imagine'))
    ] },
  { id: 'F8', lesson: 1, concept: 'Words: critically, empathy, various (p 87 ex 4)',
    explain: 'critically: in a careful and thoughtful way. empathy: the ability to understand and share someone else’s feelings. various: different kinds or types; many and not the same.',
    variants: [
      term('easy', 'The ability to understand and share someone else’s feelings.', 'empathy', ['ambition', 'conflict', 'schedule'], 'A kind friend shows it when you are sad.', plus(pic('care'), T)),
      term('easy', 'Different kinds or types; many and not the same.', 'various', ['single', 'similar', 'equal'], 'Look at the books in the picture.', plus(pic('library'), T)),
      term('medium', 'In a careful and thoughtful way; not just accepting things as they are.', 'critically', ['quickly', 'angrily', 'loudly'], 'It is an adverb about how we think.', pic('think')),
      fill('medium', 'Before you believe the news, think ___ about it.', 'critically', ['greedily', 'nervously'], 'Ask questions and check first.'),
      match(['aware', 'spark', 'empathy', 'various'], ['knowing or noticing something', 'to start or cause something', 'sharing someone else’s feelings', 'many different kinds'], 'Start with the only noun.')
    ] },
  { id: 'F9', lesson: 1, concept: 'Words from the text: mentally, conflict, point of view, emotional (p 86, glossary pp 108-110)',
    explain: 'mentally: related to the mind. conflict: the problem in a story. point of view: a specific way of looking at or thinking about something. Emotional problems are about feelings.',
    variants: [
      term('easy', 'The problem in a story.', 'conflict', ['solution', 'setting', 'title'], 'Two people who disagree have one too.', plus(pic('argue'), T)),
      term('easy', 'A specific way of looking at or thinking about something.', 'point of view', ['piece of cheese', 'type of story', 'class debate'], 'Each boy sees the house from his own side.', plus(pic('views'), T)),
      term('medium', 'Related to the mind.', 'mentally', ['physically', 'quickly', 'honestly'], 'The opposite word is about the body.'),
      fill('medium', 'Reading stories helps us grow ___ and emotionally.', 'mentally', ['unfairly', 'nervously'], 'The mind grows, and the feelings grow.', pic('read')),
      mc('medium', 'Which problem is an emotional problem?', 'feeling sad and alone', ['losing a train ticket', 'having a slow computer', 'breaking a window'], 'It hurts the heart, not the pocket or the house.')
    ] },
  { id: 'F10', lesson: 1, concept: 'Reading: characters, problems, and points of view (p 86 ex 2)',
    explain: 'Through stories, we enter the minds of different characters, face their challenges, and see how they respond to difficult situations. We explore emotional, social, or moral problems without going through them ourselves.',
    variants: [
      tf('easy', 'Reading stories can improve the way we think.', true, 'Read the first sentence of the text.', plus(pic('read'), T)),
      mc('easy', 'Through stories, whose minds do we enter?', 'the characters’', ['the shopkeepers’', 'the drivers’', 'the doctors’'], 'Who lives inside a story?', T),
      mc('medium', 'Which three types of problems does the text name?', 'emotional, social, and moral', ['easy, medium, and hard', 'old, new, and strange', 'home, school, and street'], 'Read the end of the first paragraph.'),
      tf('medium', 'We must live through a problem ourselves before a story can teach us about it.', false, 'Look at the words after “without” in the first paragraph.'),
      mc('medium', 'What do stories introduce us to?', 'new cultures and lifestyles', ['new phones and computers', 'famous shops and markets', 'fast cars and trains'], 'Read the first line of the second paragraph.', pic('library'))
    ] },
  { id: 'F11', lesson: 1, concept: 'Reading: empathy, solutions, and learning (p 86 ex 2)',
    explain: 'As we read, we develop empathy and learn that problems can have more than one solution. We often remember lessons better when they are part of a story.',
    variants: [
      tf('easy', 'Every problem has only one solution.', false, 'Read the second sentence of the second paragraph.', T),
      fill('easy', 'Stories entertain us and teach us important life ___.', 'skills', ['phones', 'prizes'], 'We need them every day, such as solving problems.', T),
      mc('medium', 'When do we often remember lessons better?', 'when they are part of a story', ['when they are very long', 'when we read them only once', 'when nobody explains them'], 'Read the third paragraph.', pic('imagine')),
      mc('medium', 'What helps us think about our own lives?', 'seeing how characters solve conflicts', ['buying many expensive books', 'reading only the last page', 'copying the title of the story'], 'It is something that we watch the people in the story do.', pic('think')),
      fill('medium', 'As we read, we begin to develop ___ for other people.', 'empathy', ['conflict', 'greed'], 'We begin to feel what they feel.', pic('care'))
    ] },
  { id: 'F12', lesson: 1, concept: 'Reading questions (p 87 ex 3)',
    explain: 'Stories improve our thinking, teach life skills, entertain us, and show us other cultures and points of view, so we become wiser and more aware of the world.',
    variants: [
      mc('easy', 'Why do many people love reading stories?', 'They are entertaining and useful.', ['They are short and cheap.', 'They have no problems.', 'They are always true.'], 'Think of two things: fun and learning.', plus(pic('comic'), T)),
      tf('easy', 'Reading stories is just for fun.', false, 'Read the last sentence of the text.', plus(pic('read'), T)),
      mc('medium', 'How do stories increase our awareness?', 'They show us different points of view.', ['They give us the same idea every time.', 'They tell us to stay away from people.', 'They help us sleep early every night.'], 'We see the world through other people’s eyes.', pic('views')),
      mc('medium', 'How does reading help us understand other people?', 'We see their feelings and challenges.', ['We learn their names and addresses.', 'We count the pages of their books.', 'We forget our own friends.'], 'Think about the meaning of empathy.', pic('care')),
      fill('medium', 'Reading is a powerful way to become ___ and more aware of the world.', 'wiser', ['greedier', 'angrier'], 'It is a good change in the mind.')
    ] },
  { id: 'F13', lesson: 1, boss: true, concept: 'Boss: how stories shape our thinking (pp 86-87)',
    explain: 'Stories spark our imagination, develop empathy, show us various points of view, and help us think critically about our choices.',
    variants: [
      multi('What can stories do for us, according to the text? Choose all the correct answers.', ['spark our imagination', 'help us develop empathy', 'make learning more enjoyable', 'solve our problems for us'], [0, 1, 2], 'One of them is something that we must do ourselves.'),
      table('Is it empathy or critical thinking?', ['empathy', 'critical thinking'], ['I feel what the sad boy feels.', 'I ask if the news is really true.', 'I share my friend’s happiness.', 'I compare two solutions before I choose.'], [0, 1, 0, 1], 'Ask: is it about sharing a feeling or about careful thought?'),
      boss(mc('hard', 'Nada read about a new student. Now she understands how lonely he feels. What did the story develop in her?', 'empathy', ['ambition', 'conflict', 'weakness'], 'She shares his feelings.', pic('read'))),
      boss(build('hard', ['Seeing how characters', 'solve conflicts', 'helps us think', 'about our own lives.'], ['help us thinks'], 'The subject “seeing” is singular.')),
      boss(mc('hard', 'What does the text mean by “stories shape our thinking”?', 'They change the way we see and understand things.', ['They teach us how to draw shapes in a notebook.', 'They make all people think in exactly the same way.', 'They tell us not to think about difficult situations.'], 'Think of the verb “shape” as “form” or “influence”.'))
    ] }
);

/* ---------- Lesson 2 · The Story That Helped Me (pp 88-89, script pp 106-107) ---------- */
IDEAS.push(
  { id: 'G7', lesson: 2, concept: 'Words: honestly, unfair, stuck (p 88 ex 2)',
    explain: 'honestly: in a truthful and sincere way. unfair: not treating people in an equal way. stuck: not able to continue because something is too difficult.',
    variants: [
      term('easy', 'Not treating people in an equal way.', 'unfair', ['honest', 'calm', 'aware'], 'It begins with the prefix un-.', T),
      term('easy', 'In a truthful and sincere way.', 'honestly', ['unfairly', 'nervously', 'loudly'], 'You do it when you do not lie.', T),
      term('medium', 'Not able to continue because something is too difficult.', 'stuck', ['proud', 'greedy', 'various'], 'You feel like this in front of a very hard question.'),
      fill('medium', 'I am ___ on question five. Can you help me, please?', 'stuck', ['honest', 'unfair'], 'I can’t go on.', pic('think')),
      fill('medium', 'It is ___ to give one team more time than the other.', 'unfair', ['calm', 'respectful'], 'The two teams must be treated in the same way.')
    ] },
  { id: 'G8', lesson: 2, concept: 'Words: debate, recommendations, calm, respectful (p 88 ex 2, glossary)',
    explain: 'debate: a formal discussion with differing opinions. recommendations: suggestions that something is good or suitable. calm: relaxed and not angry. respectful: showing care and regard for others.',
    variants: [
      term('easy', 'A formal discussion with differing opinions.', 'debate', ['story', 'recipe', 'schedule'], 'Two students speak for and against an idea.', plus(pic('debate'), T)),
      term('easy', 'Relaxed and not angry or upset.', 'calm', ['nervous', 'greedy', 'unfair'], 'You feel like this after a deep breath.', plus(pic('calm'), T)),
      term('medium', 'Suggestions that something is good or suitable.', 'recommendations', ['conflicts', 'debates', 'arguments'], 'You ask a friend for them before you choose a book.'),
      mc('medium', 'I want to read a good story. Do you have any ___?', 'recommendations', ['debates', 'conflicts', 'arguments'], 'I want you to suggest something.', pic('ali')),
      match(['debate', 'unfair', 'calm', 'honestly'], ['a discussion with differing opinions', 'not treating people equally', 'relaxed and not angry', 'in a truthful way'], 'Only one of the words is a noun. Start with it.')
    ] },
  { id: 'G9', lesson: 2, concept: 'Ali and Omar’s talk: true or false (p 88 ex 3 a, script pp 106-107)',
    explain: 'Ali was nervous at first. Someone strongly disagreed with him, but he took a deep breath and responded calmly. The story was about a character who stayed calm and respectful. In the end, Omar wanted to read more.',
    variants: [
      tf('easy', 'Ali felt confident during the class debate from the beginning.', false, 'Read Ali’s first words in the script on page 106.', plus(pic('debate'), T)),
      tf('easy', 'The story Ali read affected how he reacted.', true, 'Did he remember it during the debate?', plus(pic('ali'), T)),
      tf('medium', 'Ali got angry when someone disagreed with him.', false, 'What did he do after the deep breath?'),
      tf('medium', 'The story was about a man who shouted to win arguments.', false, 'How did the main character behave when people were unfair?'),
      tf('medium', 'Omar was interested in reading after the conversation.', true, 'Read Omar’s last words on page 107.', pic('ali'))
    ] },
  { id: 'G10', lesson: 2, concept: 'Ali and Omar’s talk: how the story helped (p 88 ex 3 b, script pp 106-107)',
    explain: 'A story he had read helped Ali stay calm. He learned to stay calm and respectful, because that can make an argument stronger.',
    variants: [
      mc('easy', 'What helped Ali stay calm during the debate?', 'a story he read', ['his teacher’s advice', 'his friend’s support', 'practice at home'], 'He remembered it from last month.', plus(pic('calm'), T)),
      mc('easy', 'How did Ali feel at first?', 'nervous', ['bored', 'greedy', 'proud'], 'He was worried about speaking up.', plus(pic('debate'), T)),
      mc('medium', 'What lesson did Ali learn from the story?', 'to stay calm and respectful', ['to ignore other people', 'to avoid speaking in class', 'to shout louder in arguments'], 'It is about good behavior with people who disagree.'),
      mc('medium', 'What did Ali do before he responded?', 'He took a deep breath.', ['He left the classroom.', 'He called his teacher.', 'He opened his book.'], 'Look at the hand on his chest.', pic('calm')),
      fill('medium', 'Staying respectful and calm can make your ___ stronger.', 'argument', ['breath', 'homework'], 'It is what you say to support your opinion.')
    ] },
  { id: 'G11', lesson: 2, concept: 'Reported statements: verbs and pronouns (p 89 Tip and ex 5)',
    explain: 'In reported speech, present verbs change into the past: “I play tennis” → He said that he played tennis. Pronouns change too: Nour said that she was happy.',
    variants: [
      fill('easy', '“I play tennis.” → He said that he ___ tennis.', 'played', ['plays', 'playing'], 'We change the present into the past.', plus(pic('tennis'), T)),
      fill('easy', '“I love reading stories.” → She said that she ___ reading stories.', 'loved', ['loves', 'loving'], 'The verb goes one step back in time.', plus(pic('quiet'), T)),
      fill('medium', 'Omar said that you ___ really calm during the class debate that day.', 'looked', ['look', 'looking'], 'The reporting verb is “said”.', pic('calm')),
      fill('medium', 'Ali told Omar that someone had strongly disagreed with ___.', 'him', ['me', 'he'], 'Ali speaks about himself, and we report his words.', pic('debate')),
      fill('medium', 'Omar said he guessed he ___ to read more.', 'needed', ['needs', 'needing'], 'Both verbs after “said” have the same tense.', pic('ali'))
    ] },
  { id: 'G12', lesson: 2, concept: 'Reported statements: time and place words (p 89 Tip)',
    explain: 'today → that day; yesterday → the day before / the previous day; tomorrow → the following day / the day after; now → then; here → there.',
    variants: [
      mc('easy', 'In reported speech, “now” becomes …', 'then', ['here', 'today', 'soon'], 'It rhymes with “ten”.', T12),
      mc('easy', 'In reported speech, “here” becomes …', 'there', ['then', 'now', 'where'], 'It is a place that is not near.', T12),
      mc('easy', 'In reported speech, “today” becomes …', 'that day', ['this day', 'every day', 'one day'], '“This” changes too when we report.', T12),
      mc('medium', 'Which one do we use for “yesterday”?', 'the previous day', ['the following day', 'the same day', 'every day'], 'It is one day earlier.'),
      match(['tomorrow', 'yesterday', 'today', 'now'], ['the following day', 'the day before', 'that day', 'then'], 'Start with the one that is later.', 'Match the time words to their reported form.')
    ] },
  { id: 'G13', lesson: 2, concept: 'Change into reported speech (p 89 ex 6)',
    explain: 'Sara said that she would visit her grandmother the following day. Omar said that he had played football the day before. My friend said that they were going to the park that day. Malak said that she could help.',
    variants: [
      fill('easy', '“I will visit my grandmother tomorrow.” → Sara said that she ___ visit her grandmother the following day.', 'would', ['will', 'can'], 'It is the past of “will”.', pic('grandma')),
      fill('medium', '“I can help you with your project.” → Malak said that she ___ help.', 'could', ['can', 'will'], 'It is the past of “can”.', pic('project')),
      fill('medium', '“We are going to the park today.” → My friend said that they ___ going to the park that day.', 'were', ['are', 'was'], 'The subject “they” is plural, and the verb is in the past.', pic('park')),
      fill('medium', '“I played football yesterday,” said Omar. → Omar said that he had played football the day ___.', 'before', ['after', 'following'], '“Yesterday” is earlier, not later.', pic('ball')),
      build('medium', ['Sara said that', 'she would visit', 'her grandmother', 'the following day.'], ['tomorrow.'], 'Look at the Tip: how do we report the time word?', pic('grandma'))
    ] },
  { id: 'G14', lesson: 2, concept: 'said or told; choose and correct (p 89 ex 7 and ex 8)',
    explain: 'told + person: Ayman told Rodayna she could go shopping. said + (that) + sentence: Sama said Rody helped her. Pronouns and verbs change: The students said they would go; Hana said that she was studying science then.',
    variants: [
      fill('easy', 'Ayman ___ Rodayna she could go shopping.', 'told', ['said', 'talked'], 'A person’s name comes directly after the verb.', plus(pic('shop'), T)),
      fill('easy', '“___ can help you, mom,” said Ahmed.', 'I', ['Me', 'My'], 'These are Ahmed’s own words, and it is the subject.', plus(pic('mom'), T)),
      fill('medium', 'The students said they ___ go on a journey to Dahab in Sinai.', 'would', ['will', 'shall'], 'After “said”, the verb goes one step back.', pic('dahab')),
      fill('medium', 'Hana said that she ___ studying science then.', 'was', ['is', 'were'], '“Then” shows that the time is in the past.', pic('lab')),
      fill('medium', 'Abdulrahman said his father would buy a bike for ___.', 'him', ['he', 'his'], 'After “for” we use an object pronoun.')
    ] },
  { id: 'G15', lesson: 2, boss: true, concept: 'Boss: report what people said (pp 88-89)',
    explain: 'Change the pronoun, the verb, and the time word. Use told + person, and said without a person.',
    variants: [
      boss(mc('hard', 'Dr. Salwa: “I live in Sohag.” Which sentence reports her words correctly?', 'Dr. Salwa said she lived in Sohag.', ['Dr. Salwa said I lived in Sohag.', 'Dr. Salwa told she lived in Sohag.', 'Dr. Salwa said she live in Sohag.'], 'Check three things: the reporting verb, the pronoun, and the tense.')),
      table('Which verb completes the sentence?', ['said', 'told'], ['Sama ___ that Rody had helped her.', 'Ali ___ Omar about the debate.', 'Hana ___ she was studying.', 'Malak ___ me that she could help.'], [0, 1, 0, 1], 'Is there a person directly after the gap?'),
      boss(build('hard', ['My friend said', 'that they were going', 'to the park', 'that day.'], ['that we are going'], 'The pronoun and the verb both change.', pic('park'))),
      multi('Which changes are correct in reported speech? Choose all the correct answers.', ['will → would', 'now → then', 'can → could', 'tomorrow → the day before'], [0, 1, 2], 'One of the time words goes in the wrong direction.'),
      boss(mc('hard', 'Hana: “I am studying science now.” Which sentence is correct?', 'Hana said that she was studying science then.', ['Hana said that she is studying science then.', 'Hana said that I was studying science now.', 'Hana told that she was studying science now.'], 'Three words change: the pronoun, the verb, and the time word.', pic('lab')))
    ] }
);

/* ---------- Lesson 3 · Elements of A Story (pp 90-91) ---------- */
IDEAS.push(
  { id: 'H8', lesson: 3, concept: 'Types of stories: comic, adventure, folk, fables (p 90 Tip 1)',
    explain: 'Comic stories are funny and full of humor. Adventure stories are exciting journeys by brave characters. Folk stories are traditional stories with lessons. Fables are short tales that teach a moral, often with talking animals.',
    variants: [
      term('easy', 'Funny stories full of humor.', 'comic stories', ['historical stories', 'adventure stories', 'folk stories'], 'They make you laugh.', plus(pic('comic'), T)),
      term('easy', 'Exciting journeys by brave characters.', 'adventure stories', ['comic stories', 'folk stories', 'historical stories'], 'The boy in the picture is on a dangerous trip.', plus(pic('trip'), T)),
      term('medium', 'Short tales that teach a moral, often with talking animals.', 'fables', ['comic stories', 'historical stories', 'non-fiction'], 'A fox and a crow speak in one of them.', pic('meet')),
      term('medium', 'Traditional stories with lessons that people have told for a long time.', 'folk stories', ['comic stories', 'non-fiction', 'adventure stories'], 'Grandparents know many of them.', pic('folk')),
      match(['comic stories', 'adventure stories', 'fables', 'historical stories'], ['funny and full of humor', 'exciting journeys', 'short tales with talking animals', 'real events from the past'], 'Start with the type that makes you laugh.', 'Match the types of stories to their meanings.')
    ] },
  { id: 'H9', lesson: 3, concept: 'Types of stories: fiction, non-fiction, historical (p 90 Tip 1)',
    explain: 'Fiction: stories made up with imaginary characters. Non-fiction: true stories based on real events and characters. Historical stories are based on real events from the past.',
    variants: [
      term('easy', 'Stories made up with imaginary characters.', 'fiction', ['non-fiction', 'history', 'science'], 'Think of a dragon in the sky.', plus(pic('dragon'), T)),
      term('easy', 'True stories based on real events and characters.', 'non-fiction', ['fiction', 'fables', 'comic stories'], 'The word begins with a prefix that means “not”.', T),
      mc('medium', 'A story tells what really happened in Egypt thousands of years ago. What type is it?', 'a historical story', ['a comic story', 'a fable', 'a made-up story'], 'It is real, and it is from the past.', pic('statue')),
      tf('medium', 'A story about a flying dragon is non-fiction.', false, 'Are dragons real?', pic('dragon')),
      table('Is it made up or true?', ['fiction', 'non-fiction'], ['A crow talks to a fox.', 'The real life of a famous doctor.', 'A boy flies on a dragon.', 'How engineers built a real bridge.'], [0, 1, 0, 1], 'Ask: did it really happen?', easyTable)
    ] },
  { id: 'H10', lesson: 3, concept: 'The Clever Fox: the beginning (p 90 ex 2)',
    explain: 'Once upon a time, a clever fox lived in a far away forest. He saw a crow with a piece of cheese in her beak. He wanted the cheese very much.',
    variants: [
      mc('easy', 'Where did the fox live?', 'in a far away forest', ['in a small village', 'near the blue sea', 'on a high mountain'], 'Read the first sentence of the story.', T),
      mc('easy', 'What did the crow have in her beak?', 'a piece of cheese', ['a red apple', 'a small fish', 'a white bone'], 'It is yellow in the picture.', plus(pic('meet'), T)),
      tap('Tap the picture: the crow holds the cheese, and the fox looks up.', 'stMeet', 'The food is still in the beak.'),
      mc('medium', 'Why did the fox speak kindly to the crow?', 'He wanted her food.', ['He was lost at night.', 'He was her old friend.', 'He felt sorry for her.'], 'Read the last sentence of the first paragraph.', pic('meet')),
      fill('medium', 'The fox smiled and said, “Good morning, ___ bird!”', 'beautiful', ['ugly', 'greedy'], 'He used nice words to please her.')
    ] },
  { id: 'H11', lesson: 3, concept: 'The Clever Fox: the end (p 90 ex 2)',
    explain: 'The fox asked the crow to sing. As soon as she opened her beak, the cheese fell down. The fox quickly caught it and ran away.',
    variants: [
      mc('easy', 'What did the fox ask the crow to do?', 'to sing a song', ['to fly away', 'to share her nest', 'to close her eyes'], 'He said that her voice must be sweet.', T),
      tap('Tap the picture: the crow sings, and the cheese falls.', 'stFall', 'Something yellow is in the air.'),
      tap('Tap the picture: the fox runs away with the cheese.', 'stRun', 'There is no bird in this picture.'),
      fill('medium', 'As soon as she opened her beak, the cheese ___ down.', 'fell', ['fall', 'fallen'], 'It is the past simple of an irregular verb.', pic('fall')),
      order('normal', 'medium', 'Put the events of the story in order.', ['The fox saw a crow with cheese.', 'The fox asked her to sing.', 'The cheese fell down.', 'The fox ran away with it.'], 'What did the fox see at the beginning?')
    ] },
  { id: 'H12', lesson: 3, concept: 'Story elements: setting, characters, conflict, solution (p 91 ex 3 and Tip 2)',
    explain: 'Setting: where and when the story happens. Characters: people or animals in a story. Conflict: the problem in the story. Solution: how the problem ends.',
    variants: [
      term('easy', 'Where and when the story happens.', 'setting', ['conflict', 'solution', 'characters'], 'A far away forest is an example.', plus(pic('forest'), T)),
      term('easy', 'People or animals in a story.', 'characters', ['setting', 'solution', 'conflict'], 'The fox and the crow are examples.', plus(pic('meet'), T)),
      term('medium', 'How the problem ends.', 'solution', ['setting', 'characters', 'conflict'], 'It comes near the end of the story.', pic('run')),
      mc('medium', '“The fox wanted the cheese very much.” Which element does this sentence show?', 'conflict', ['setting', 'solution', 'title'], 'He wants something that is not his: this is the problem.', pic('want')),
      match(['setting', 'characters', 'conflict', 'solution'], ['a far away forest', 'a fox and a crow', 'the fox wants the cheese', 'the fox catches the cheese'], 'Start with the place.', 'Match the elements to the story “The Clever Fox”.')
    ] },
  { id: 'H13', lesson: 3, concept: 'Sequence words and the story map (p 91 ex 4 and ex 5)',
    explain: 'We retell a story with sequence words: First, Next, Then, After that, Finally. A story map has a beginning, a middle, and an end.',
    variants: [
      mc('easy', 'Which sequence word starts the story?', 'First', ['Finally', 'Then', 'After that'], 'Nothing comes before it.', plus(pic('retell'), T12)),
      mc('easy', 'Which sequence word goes with the last event?', 'Finally', ['First', 'Next', 'Then'], 'No event comes after it.', T12),
      mc('medium', 'Which list has the three parts of a story map?', 'beginning, middle, end', ['who, where, when', 'red, yellow, green', 'title, page, cover'], 'Think of the order of the events.'),
      fill('medium', 'First, the fox saw the crow. ___, he asked her to sing. Finally, he ran away.', 'Then', ['Finally', 'Firstly'], 'It is an event in the middle.', pic('meet')),
      mc('medium', 'Which question asks about the setting in a story map?', 'Where?', ['Who?', 'How did it end?', 'What is the title?'], 'The setting is about the place.')
    ] },
  { id: 'H14', lesson: 3, boss: true, concept: 'Boss: understand a story (pp 90-91)',
    explain: 'The fox used sweet words to get the cheese. A fable teaches a moral with talking animals. Its elements are setting, characters, conflict, and solution.',
    variants: [
      boss(mc('hard', 'What can we learn from “The Clever Fox”?', 'Don’t trust everyone who uses sweet words.', ['Never sing when you are in a forest.', 'Always give your food to other animals.', 'Foxes are better singers than birds.'], 'Why did the fox say nice things to the crow?', pic('fall'))),
      table('Is it the setting or the conflict?', ['setting', 'conflict'], ['once upon a time', 'A dog wants another dog’s bone.', 'in a far away forest', 'Two friends disagree about the prize.'], [0, 1, 0, 1], 'Ask: is it a time or place, or is it a problem?'),
      boss(mc('hard', 'Why is “The Clever Fox” a fable?', 'Its animals talk, and it teaches a moral.', ['It is about real people from the past.', 'It is a long journey by a brave man.', 'It gives true facts about birds and foxes.'], 'Read the last line of Tip (1).', pic('meet'))),
      multi('Which of these are true about the crow? Choose all the correct answers.', ['She was happy with the fox’s words.', 'She opened her beak to sing.', 'She lost her food.', 'She gave the cheese to the fox as a present.'], [0, 1, 2], 'Did she want the fox to have it?'),
      boss(build('hard', ['As soon as', 'the crow opened her beak,', 'the cheese', 'fell down.'], ['falls down.'], 'All the verbs of the story are in the past.', pic('fall')))
    ] }
);

/* ---------- Lesson 4 · Story Time: The School Garden Project, Chapter Six "Looking Forward" (pp 92-93) ---------- */
IDEAS.push(
  { id: 'I7', lesson: 4, concept: 'Words: ambition, special, symbol, courage (p 93 ex 3)',
    explain: 'ambition: a strong desire to achieve something big. special: valuable in a different way. symbol: a sign of something. courage: bravery to do something new or scary.',
    variants: [
      term('easy', 'A strong desire to achieve something big.', 'ambition', ['conflict', 'weakness', 'debate'], 'A person who has it wants to reach a high goal.', T),
      term('easy', 'Bravery to do something new or scary.', 'courage', ['fear', 'greed', 'symbol'], 'The boy needs it to go on the stage.', plus(pic('mic'), T)),
      term('medium', 'A sign of something.', 'symbol', ['leader', 'garden', 'bench'], 'A heart is one: it stands for love.'),
      term('medium', 'Valuable in a different way.', 'special', ['ordinary', 'unfair', 'nervous'], 'Zeina says that everyone has something like this to offer.'),
      match(['ambition', 'special', 'symbol', 'courage'], ['a strong desire to achieve something big', 'valuable in a different way', 'a sign of something', 'bravery to do something new or scary'], 'Start with the only adjective.')
    ] },
  { id: 'I8', lesson: 4, concept: 'Words in the story: determination, honest, strength (p 92)',
    explain: 'determination: a strong decision to achieve something; not giving up. strength: the ability to recover from difficulty. A real leader helps others and is honest when things are hard.',
    variants: [
      term('easy', 'Not giving up until you achieve a goal.', 'determination', ['imagination', 'recommendation', 'conversation'], 'A runner who falls and continues has it.', T),
      fill('easy', 'She always tells the truth. She is ___.', 'honest', ['greedy', 'unfair'], 'She never lies.', plus(pic('truth'), T)),
      fill('medium', 'People need courage to try something new and ___ when things go wrong.', 'strength', ['weakness', 'greed'], 'It is the opposite of being weak.'),
      fill('medium', '“When we work together with respect and ___, we can solve any problem.”', 'determination', ['conflict', 'silence'], 'It means that we don’t give up.', pic('team')),
      mc('medium', 'What is the opposite of “strength”?', 'weakness', ['courage', 'ambition', 'growth'], 'It is lack of energy.')
    ] },
  { id: 'I9', lesson: 4, concept: 'Zeina’s story: true or false (p 93 ex 4)',
    explain: 'The next year, Zeina was chosen president of the student council. She wanted to help students believe they could change their school. Students added plants, painted benches, and created quiet spaces for reading. Growth also happens in people.',
    variants: [
      tf('easy', 'Zeina was chosen student council president the next year.', true, 'Read the first sentence of the chapter.', plus(pic('zeina'), T)),
      tf('easy', 'The students added swings and toys to the garden.', false, 'Read the paragraph that begins with “The garden continued to grow.”', T),
      tf('medium', 'Zeina wanted to help students believe they could change their school.', true, 'Read the second paragraph.', pic('zeina')),
      tf('medium', 'Zeina learned that growth happens only in plants, not in people.', false, 'Look for the word “also”.', pic('seed')),
      tf('medium', 'Zeina felt that she had nothing more to learn.', false, 'Read the sentence that begins with “She knew”.')
    ] },
  { id: 'I10', lesson: 4, concept: 'Zeina’s story: questions (p 93 ex 5)',
    explain: 'Zeina became president of the student council. Real leadership meant helping others and being honest when things were hard. The garden grew: students added more plants, painted benches, and created quiet spaces for reading.',
    variants: [
      mc('easy', 'What new role did Zeina take on at school?', 'president of the student council', ['teacher of the science class', 'manager of the school shop', 'driver of the school bus'], 'Others chose her to lead them.', plus(pic('basket'), T)),
      mc('easy', 'What did the students paint in the garden?', 'benches', ['trees', 'doors', 'cars'], 'You sit on them.', plus(pic('paint'), T)),
      mc('medium', 'How did Zeina describe real leadership?', 'helping others and being honest', ['doing everything alone', 'giving orders to everyone', 'being the best at sports'], 'Read the last sentence of the first paragraph.', pic('truth')),
      mc('medium', 'What did the students create for reading?', 'quiet spaces', ['noisy corners', 'new classrooms', 'long queues'], 'Readers need calm places.', pic('quiet')),
      mc('medium', 'What happens when a leader helps others feel strong and valuable?', 'They work together and solve problems.', ['They stop sharing their ideas.', 'They wait for the leader to do everything.', 'They become afraid of new things.'], 'Read what Zeina told the new students.', pic('team'))
    ] },
  { id: 'I11', lesson: 4, concept: 'The garden as a symbol and the message of the story (pp 92-93, ex 6)',
    explain: 'The garden became a symbol of what students could do together. Small ideas can lead to big changes when people believe in them.',
    variants: [
      mc('easy', 'Small ideas can lead to big …', 'changes', ['boxes', 'mistakes', 'schools'], 'Read the last sentence of the chapter.', plus(pic('seed'), T)),
      fill('easy', 'The garden became a ___ of what students could do together.', 'symbol', ['conflict', 'problem'], 'It is a sign of something else.', plus(pic('team'), T)),
      mc('medium', 'When do small ideas lead to big changes?', 'when people believe in them', ['when people forget them', 'when they cost a lot of money', 'when one person does everything'], 'It is the last part of the last sentence.'),
      mc('medium', 'What does the garden symbolize in the story?', 'the power of teamwork', ['the price of vegetables', 'the end of the school year', 'the beauty of old buildings'], 'Nobody made the garden alone.', pic('team')),
      mc('medium', 'Why did Zeina’s leadership help other students?', 'She made them believe in themselves.', ['She did their homework for them.', 'She gave them prizes every day.', 'She told them to work alone.'], 'Everyone has something special to offer, she said.', pic('zeina'))
    ] },
  { id: 'I12', lesson: 4, boss: true, concept: 'Boss: a real leader (pp 92-93)',
    explain: 'A real leader helps others, is honest, and works with the team. People grow when they show courage and strength.',
    variants: [
      multi('What does a real leader do, according to Zeina’s story? Choose all the correct answers.', ['helps others', 'is honest when things are hard', 'works with others with respect', 'does everything alone'], [0, 1, 2], 'Read the first paragraph again: one of them is what leadership did NOT mean.'),
      table('Is it courage or strength?', ['courage', 'strength'], ['She tries something new for the first time.', 'He continues after things go wrong.', 'She speaks on a stage although she is afraid.', 'He recovers after a difficult year.'], [0, 1, 0, 1], 'Read: “... to try something new and ... when things go wrong”.'),
      boss(mc('hard', 'How do people “grow” in the last part of the story?', 'They become braver and stronger.', ['They become taller every year.', 'They plant more trees at home.', 'They get higher marks in science.'], 'This growth is not about the body.', pic('seed'))),
      boss(build('hard', ['Small ideas', 'can lead to', 'big changes', 'when people believe in them.'], ['can leads to'], 'After “can” use the infinitive.')),
      boss(mc('hard', 'Zeina’s ambition was “bigger than just a garden”. What does this mean?', 'She wanted to change the school too.', ['She wanted a larger garden with trees.', 'She did not like the garden any more.', 'She wanted to sell the vegetables.'], 'Read the sentence after it.', pic('zeina')))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 94-95) ---------- */
IDEAS.push(
  { id: 'J7', lesson: 5, concept: 'Sarah and Amal’s talk: the first part (p 94, p 95 ex 2 question 1)',
    explain: 'Sarah’s teacher says that stories help us see the world from various points of view. Amal read that stories often teach a moral or a life lesson. Every good story has conflicts and a clear solution.',
    variants: [
      mc('easy', 'Who did Sarah ask about stories?', 'her teacher', ['her doctor', 'her neighbor', 'her cousin'], 'Read Sarah’s first line.', plus(pic('sarah'), T)),
      fill('easy', 'Stories help us see the world from various points of ___.', 'view', ['cheese', 'time'], 'It is about how we look at things.', plus(pic('views'), T)),
      mc('medium', 'What did Sarah’s teacher say about stories?', 'They show us various points of view.', ['They are only for small children.', 'They are too long for students.', 'They must have a sad ending.'], 'Read the third line of the talk.', pic('teacher')),
      mc('medium', 'What do stories often teach, as Amal read?', 'a moral or a life lesson', ['a new song or a dance', 'a sport or a game', 'a recipe or a plan'], 'Read Amal’s second line.', pic('sarah')),
      mc('medium', 'What does every good story have, as Sarah’s brother told her?', 'conflicts and a clear solution', ['animals and a green forest', 'songs and funny pictures', 'a king and a big castle'], 'They are two of the story elements in Lesson 3.', pic('brother'))
    ] },
  { id: 'J8', lesson: 5, concept: 'Sarah and Amal’s talk: the second part (p 94)',
    explain: 'Reading stories helps people think more critically about choices and actions. Even fun or fictional stories can carry deep messages. Stories are powerful because they stay with us and help us grow.',
    variants: [
      tf('easy', 'Fun or fictional stories can carry deep messages.', true, 'Read Amal’s last line.', T),
      tf('easy', 'We can only understand people who live like us.', false, 'Read what the classmate mentioned.', T),
      mc('medium', 'Why are stories powerful?', 'They stay with us and help us grow.', ['They are always short and easy.', 'They have many colored pictures.', 'They never have any problems.'], 'Read the last line of the talk.', pic('sarah')),
      fill('medium', 'Reading stories helps people think more ___ about choices and actions.', 'critically', ['greedily', 'nervously'], 'They think carefully before they choose.', pic('think')),
      fill('medium', 'Our teacher ___ us that even fun stories can carry deep messages.', 'reminds', ['forgets', 'hides'], 'She helps us remember it.', pic('teacher'))
    ] },
  { id: 'J9', lesson: 5, concept: 'Who said it? (p 94)',
    explain: 'The teacher: stories help us see the world from various points of view. The older brother: every good story has conflicts and a clear solution. The friend: reading stories helps people think more critically.',
    variants: [
      mc('easy', 'Who told Sarah that every good story has conflicts?', 'her older brother', ['her grandmother', 'her best friend', 'the school principal'], 'He is in her family.', plus(pic('brother'), T)),
      mc('easy', 'What are Sarah and Amal talking about?', 'the power of stories', ['the school garden', 'a football match', 'a trip to Dahab'], 'Read the title of the talk.', plus(pic('sarah'), T)),
      mc('medium', 'Who says that stories help us see various points of view?', 'the teacher', ['the brother', 'the classmate', 'the writer'], 'Sarah asked her a question.'),
      mc('medium', 'Who says that reading helps people think more critically?', 'Amal’s friend', ['Sarah’s mother', 'Amal’s sister', 'Sarah’s doctor'], 'Read Amal’s third line.'),
      match(['Sarah’s teacher', 'Sarah’s brother', 'Amal’s friend'], ['We see various points of view.', 'A good story has a clear solution.', 'We think more critically.'], 'Read the talk again and look for “says” and “has told me”.', 'Match the people to what they say.')
    ] },
  { id: 'J10', lesson: 5, concept: 'Conversation Tip and Real Talk Tip (p 95)',
    explain: 'When discussing stories or ideas, share personal experiences or examples. When someone shares a story, listen carefully to understand their points of view.',
    variants: [
      mc('easy', 'What should you do when someone shares a story?', 'listen carefully', ['look at your phone', 'leave the room', 'talk to others'], 'Read the Real Talk Tip.', plus(pic('retell'), T)),
      tf('easy', 'Sharing personal examples makes a conversation more exciting.', true, 'Read the Conversation Tip.', plus(pic('laila'), T)),
      mc('medium', 'What can you share when you discuss a story?', 'your personal experiences', ['your secret password', 'your friend’s secrets', 'your home address'], 'It is about things that happened to you, and they are safe to tell.'),
      mc('medium', 'Why do we listen carefully to a person’s story?', 'to understand their point of view', ['to find all their mistakes', 'to finish the talk quickly', 'to tell a better story'], 'It is how real connections are made.', pic('brother')),
      fill('medium', 'Careful listening is how real ___ are made between people.', 'connections', ['conflicts', 'recipes'], 'They are strong links between people.')
    ] },
  { id: 'J11', lesson: 5, boss: true, concept: 'Boss: why stories are powerful (pp 94-95)',
    explain: 'Stories let us understand someone else’s point of view, even if we have never lived like them. They carry messages, stay with us, and help us grow.',
    variants: [
      multi('Which ideas are in Sarah and Amal’s talk? Choose all the correct answers.', ['Stories teach a life lesson.', 'Stories have conflicts and a solution.', 'Stories can carry deep messages.', 'Stories must always be true.'], [0, 1, 2], 'What do they say about fictional stories?'),
      boss(mc('hard', 'I have never lived in the desert, but a story helped me feel like a Bedouin boy. Which idea from the talk is this?', 'Stories let us understand another point of view.', ['Every good story has a clear and happy solution.', 'Only people from the desert can read this story.', 'Stories are powerful because they are short.'], 'Read the line that has “even if”.')),
      boss(build('hard', ['Stories are powerful', 'because they stay', 'with us', 'and help us grow.'], ['and helps us grow.'], 'The subject “they” is plural.', pic('book'))),
      boss(mc('hard', 'What does “carry deep messages” mean?', 'have important meanings', ['send letters by post', 'use very long words', 'talk about the deep sea'], 'Here “deep” is not about water.')),
      table('Is it good or bad in a conversation?', ['good', 'bad'], ['You give an example from your life.', 'You speak while others are speaking.', 'You listen to understand.', 'You laugh at a different opinion.'], [0, 1, 0, 1], 'Remember the two tips on page 95.')
    ] }
);

/* ---------- Lesson 6 · My Own Story (pp 96-97) + Assessment Corner (p 98) ---------- */
IDEAS.push(
  { id: 'K7', lesson: 6, concept: 'The Dog and his Shadow: bone, mouth, bridge (p 96)',
    explain: 'One sunny afternoon, a hungry dog was lucky to find a tasty bone. He proudly carried it in his mouth as he was walking across a wooden bridge.',
    variants: [
      fill('easy', 'A hungry dog was lucky to find a tasty ___.', 'bone', ['bridge', 'stream'], 'Dogs love it, and it is white.', plus(pic('bone'), T)),
      fill('easy', 'He proudly carried it in his ___.', 'mouth', ['stream', 'bridge'], 'He has no hands. Where does he hold it?', T),
      fill('easy', 'He was walking across a wooden ___.', 'bridge', ['bone', 'mouth'], 'It goes over the water.', plus(pic('bridge'), T)),
      tap('Tap the picture: the dog walks across the bridge with his bone.', 'stBridge', 'His head is up, and he is not looking at the water.'),
      mc('medium', 'What does “tasty” tell us about the bone?', 'It is good to eat.', ['It is very heavy.', 'It is hard to find.', 'It is very old.'], 'It is an adjective about food.', pic('bone'))
    ] },
  { id: 'K8', lesson: 6, concept: 'The Dog and his Shadow: stream, greedy, barked (p 96)',
    explain: 'The bridge was over a sparkling stream. Being greedy, the dog wanted the other bone. He barked to frighten the other dog.',
    variants: [
      fill('easy', 'The wooden bridge was over a sparkling ___.', 'stream', ['bone', 'mouth'], 'It is a small river.', plus(pic('bridge'), T)),
      fill('easy', 'He ___ to frighten the other dog.', 'barked', ['sang', 'smiled'], 'It is the loud sound of a dog.', T),
      tap('Tap the picture: the dog looks down into the water.', 'stWater', 'His head is down, and the bone is still in his mouth.'),
      fill('medium', 'Being ___, he wanted the other bone too.', 'greedy', ['calm', 'honest'], 'He always wants more than he needs.', pic('water')),
      mc('medium', 'Which word describes someone who always wants more?', 'greedy', ['generous', 'respectful', 'brave'], 'The opposite is a person who gives a lot.')
    ] },
  { id: 'K9', lesson: 6, concept: 'The Dog and his Shadow: events and lesson (p 96)',
    explain: 'The dog saw himself in the water and thought it was another dog with a bigger bone. When he barked, his bone fell into the stream. He was sad.',
    variants: [
      mc('easy', 'How did the dog feel at the end?', 'sad', ['proud', 'lucky', 'calm'], 'Look at his ears and his head.', plus(pic('sad'), T)),
      tap('Tap the picture: the dog barks, and the bone falls.', 'stBark', 'Something white is in the air.'),
      mc('medium', 'Who was the “other dog” in the water?', 'the dog himself', ['his little brother', 'a dog from the farm', 'a very big fish'], 'What do you see when you look into clear water?', pic('water')),
      mc('medium', 'Why did the bone fall into the stream?', 'He opened his mouth to bark.', ['The bridge broke under him.', 'Another dog pushed him.', 'He gave it to a fish.'], 'Where was the bone before it fell?', pic('bark')),
      order('normal', 'medium', 'Put the events of the story in order.', ['The dog found a bone.', 'He walked across a bridge.', 'He saw a dog in the water.', 'He barked and lost the bone.'], 'The story begins with a lucky event.')
    ] },
  { id: 'K10', lesson: 6, concept: 'Tips for writing a story (p 96 Tip)',
    explain: 'Choose an interesting title and plan the story. Beginning: introduce the setting and characters. Middle: show the problem or exciting events. Ending: solve the problem. Use sequence words, add a lesson, and check your writing.',
    variants: [
      mc('easy', 'What do we introduce at the beginning of a story?', 'the setting and characters', ['the solution and the lesson', 'the last event', 'the spelling mistakes'], 'The reader needs to know where, when, and who.', plus(pic('book'), T)),
      mc('easy', 'Which sentence is a good beginning for a story?', 'Once upon a time, there was a king.', ['Finally, everything changed.', 'After that, he went home.', 'In the end, they were happy.'], 'Read the first line in “You can use” on page 97.', T),
      mc('medium', 'What do we show in the middle of a story?', 'the problem or exciting events', ['the title and the writer’s name', 'only the place and the time', 'the final solution'], 'It comes after we meet the characters.'),
      mc('medium', 'What do we check after we finish writing?', 'spelling and grammar', ['the price of the book', 'the color of the pen', 'the size of the desk'], 'Read the last tip.', pic('think')),
      order('normal', 'medium', 'Put the steps of writing a story in order.', ['Choose a title and plan.', 'Introduce the characters.', 'Show the problem.', 'Solve the problem.'], 'Beginning, middle, and ending come after the plan.')
    ] },
  { id: 'K11', lesson: 6, concept: 'Assessment: conflicts, sparked, aware, responded (p 98 ex 1)',
    explain: 'The story sparked his interest in studying history. I called Salma, but she responded nervously. Young people should be aware of how technology is important. My dad advised me to avoid conflicts with my classmates.',
    variants: [
      fill('easy', 'The story ___ his interest in studying history.', 'sparked', ['responded', 'avoided'], 'It made his interest start.', plus(pic('history'), T)),
      fill('easy', 'I called Salma, but she ___ nervously.', 'responded', ['sparked', 'painted'], 'It means “answered”.', plus(pic('phone'), T)),
      fill('medium', 'Young people should be ___ of how technology is important.', 'aware', ['greedy', 'sparked'], 'They should know about it.', pic('laptop')),
      fill('medium', 'My dad advised me to avoid ___ with my classmates.', 'conflicts', ['morals', 'solutions'], 'He doesn’t want us to fight.', pic('argue')),
      mc('medium', 'Which word means nearly the same as “responded”?', 'answered', ['asked', 'started', 'noticed'], 'You do it after a question.')
    ] },
  { id: 'K12', lesson: 6, concept: 'Assessment: the past simple in stories (p 98 ex 2)',
    explain: 'We tell stories in the past simple: Once upon a time, there was a brave knight. Every night, he checked the castle walls. One day, he saw a dragon flying over the hills.',
    variants: [
      fill('easy', 'Once upon a time, there ___ a brave knight.', 'was', ['is', 'were'], 'One person, in the past.', plus(pic('knight'), T)),
      fill('easy', 'Every night, he ___ the castle walls.', 'checked', ['check', 'checking'], 'It is a regular verb in the past simple.', plus(pic('night'), T)),
      fill('medium', 'One day, he ___ a dragon flying over the hills.', 'saw', ['seen', 'sees'], 'It is the past simple of an irregular verb.', pic('dragon')),
      mc('medium', 'Which tense do we use to tell what happened in a story?', 'past simple', ['future simple', 'present simple', 'present continuous'], 'Look at the title of exercise 2 on page 98.', pic('knight')),
      build('medium', ['One day,', 'he saw a dragon', 'flying', 'over the hills.'], ['flies'], 'After “saw a dragon” use the -ing form.', pic('dragon'))
    ] },
  { id: 'K13', lesson: 6, boss: true, concept: 'Boss: tell a story and talk about its benefits (pp 96-98)',
    explain: 'Good stories teach something: the greedy dog lost his own bone. In a dialog, each line must fit the line before and the line after it.',
    variants: [
      boss(mc('hard', 'What lesson does “The Dog and his Shadow” teach us?', 'Greedy people may lose what they have.', ['Dogs must never walk across a bridge.', 'It is good to frighten other animals.', 'Bones are not healthy food for dogs.'], 'He wanted two bones. How many does he have now?', pic('sad'))),
      boss(mc('hard', 'Laila: Stories are fun, and they have many benefits. Omar: ___ Laila: First, they teach us important morals.', 'What are these benefits?', ['Where do you buy stories?', 'I don’t like reading.', 'When did you read them?'], 'Laila’s next line begins with “First”.', pic('laila'))),
      boss(mc('hard', 'Laila: Can you tell me a benefit of reading stories? Omar: ___', 'They improve our imagination.', ['Yes, I read one yesterday.', 'The library opens at nine.', 'No, thank you. I am busy.'], 'His answer must name something useful.', pic('laila'))),
      table('Is it in the beginning or in the ending?', ['beginning', 'ending'], ['Once upon a time, there was a dog.', 'Finally, everything changed.', 'He lived in a small village.', 'The problem was solved, and all were happy.'], [0, 1, 0, 1], 'Ask: do we meet the characters, or is the problem over?'),
      boss(build('hard', ['The dog was sad', 'when he discovered', 'that it was himself', 'and not another dog.'], ['when he discover'], 'The story is told in the past.', pic('sad')))
    ] }
);
window.IDEAS = IDEAS;
})();
