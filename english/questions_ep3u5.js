/* English · Prep 3 · Term 1 · Unit 5 "Design Thinking" · ministry book "English, Preparatory Schools, Year Three, Term 1" (Student's Book), 2026/2027 (book pages 72-84)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Think Like a Designer (pp 73-74) · 2 Dream It, Build It: sequence adverbs and imperatives (pp 75-76) · 3 See through Their Eyes (p 77)
            4 Story Time: The School Garden Project, Chapter Five "The Impact of Growth" (pp 78-79) · 5 Let's Talk (pp 80-81) · 6 Try, Learn, and Improve: writing about a design project (p 82) + Assessment Corner (p 83);
            p 72 (learning outcomes) and p 84 (Self-Reflection) are not asked. Review 1 is not asked: it waits until every unit of the term is live.
   Idea letters (one per lesson): Y, Z, then letters of earlier units with new numbers: A7-A12, C7-C13, D7-D12, E7-E12.  Boss ideas: Y7, Z8, A12, C13, D12, E12.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · distractors = real slips · no "correct the underlined word".
   Pictures: english/assets/p3d_*.webp (generated, job ep3u5 on branch images) and p3t_*.webp of Unit 4; fig 'photo', tap grid 'design6'.
   Review notes (the book prints no answer key):
   - Listening is not asked: p 75 ex 3 (a and b) rests on Sara's blog, and the book prints no text of it. The four words of ex 2 are asked, because the book prints the words and their meanings.
   - Open tasks are not asked: p 73 ex 1, p 74 ex 6, p 75 ex 1 and ex 5, p 77 ex 1 and question 6, p 78 ex 1, p 79 ex 6 questions 2-3 and the Life Skill question, p 80 warm-up and ex 2 question 3 as an opinion, p 82 Your task, p 83 ex 3.
   - p 76 ex 6: Next, Then, and After that all fit steps 2-4, so none of them is ever a wrong option for another. The book prints "brainstorm" before "define": the place of "define" is not asked. Only First and Finally are fixed.
   - p 76 ex 8 number 1: "phototypes" is corrected to "prototypes"; "Then" at the beginning may also be corrected to "First": it is not asked as a mistake. Number 3: Don't / Never; number 4: In the end / Finally / In conclusion; number 6: never / don't. The other right answer is never a wrong option.
   - p 79 ex 4 number 4 "Amal wasn't interested": the text says that she had almost quit, then became one of the most dedicated gardeners. The question names the end of the project.
   - p 82 gaps 2 and 3: Next, Then, and After that all fit. Only gaps 1 and 4 are asked with one answer.
   - p 77 question 2 prints the letter c twice; the question is asked with its four options.
   - The words curiosity, weight, confused, nervous, respect, limits, pretend, and feedback have no printed definition: their meanings come from the text. */
(function () {
window.CHAPTER = { id: 'ep3u5', title: 'Design Thinking' };
/* name -> [file, screen-reader label (never the answer)] */
const PIX = {
  designer: ['p3d_designer', 'A boy with a pencil and a large sheet of paper'], cardbag: ['p3d_cardbag', 'A brown bag on a desk beside scissors and tape'], plan: ['p3d_schedule', 'A board with colored squares above a desk'],
  chair: ['p3d_chair', 'A boy in an old armchair'], outfit: ['p3d_outfit', 'A girl in a long green coat'], station: ['p3d_station', 'A father and his son on a platform'], bag: ['p3d_bagboy', 'A boy walking with a bag'],
  talk: ['p3d_interview', 'A boy with a notebook and an old man at a table'], views: ['p3d_views', 'Two boys on two sides of a model house'], define: ['p3d_define', 'A girl beside a white board'], storm: ['p3d_brainstorm', 'Four boys around a table with colored papers'],
  build: ['p3d_build', 'Two hands with paper and glue'], test: ['p3d_test', 'Two boys and a brown bag'], win: ['p3d_coldwin', 'A boy beside a window'], cat: ['p3d_cat', 'A boy and a small cat'], cake: ['p3d_dessert', 'A boy behind a plate'],
  listen: ['p3d_listen', 'A teacher and a girl at a desk'], cup: ['p3d_success', 'A boy on a stage'], lazy: ['p3d_waste', 'A boy on a sofa beside a pile of books'], task: ['p3d_challenge', 'A teacher in front of her class'],
  karim: ['p3d_karim', 'A boy with a bag in a school yard'], pair: ['p3d_omarkarim', 'Two boys on a bench at school'], notes: ['p3d_notes', 'Three boys around a table with a notebook'], map: ['p3d_map', 'Two hands with a colored drawing'], corner: ['p3d_corner', 'Four boys on cushions'],
  zeina: ['p3d_zeina', 'A girl with a basket in a garden'], nancy: ['p3d_nancy', 'A girl beside a tomato plant'], noha: ['p3d_noha', 'A girl with a brush in a garden'], amal: ['p3d_amal', 'A girl in a garden at sunrise'], bin: ['p3d_bin', 'A boy in a school yard with a bottle'],
  truth: ['p3d_truth', 'Three girls in a garden'], farmer: ['p3d_farmer', 'A man in a green field'], quit: ['p3d_quit', 'A man with a box at an office door'], study: ['p3d_hwgirl', 'A girl at a desk'], amir: ['p3d_amir', 'Two boys beside a desk with models'],
  layla: ['p3d_layla', 'A girl and a boy at a table'], fix: ['p3d_fix', 'A boy with a tool and a small model'], back: ['p3d_feedback', 'A teacher and two boys around a desk'], chart: ['p3d_chart', 'A sheet with colored squares on a desk'], forgot: ['p3d_forgot', 'A boy and his school bag'],
  bike: ['p3d_bike', 'A boy beside a bicycle'], nile: ['p3d_nile', 'A boy in front of a wide river with boats'], mic: ['p3d_mic', 'A boy beside a stage'], tidy: ['p3d_savetime', 'A boy at a desk with a clock'], print: ['p3d_printer', 'A machine with colored sheets'],
  bench: ['p3t_bench', 'Two boys on a bench'], meal: ['p3t_meal', 'A family of four at a table'], write: ['p3t_write', 'A boy writing at a desk'], lesson: ['p3t_lesson', 'A teacher and students in a classroom']
};
const pic = f => ({ fig: 'photo', pic: { src: [PIX[f][0]], label: PIX[f][1] } });
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 };
const plus = (a, b) => Object.assign({}, a, b);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q: 'True or false? ' + q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, answer, hint) => ({ type: 'tap', diagram: 'design6', mode: 'timed', seconds: 15, level: 'easy', q, answer, hint });
const match = (left, right, hint, q) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
/* the right sequence is written first to last; the page gets it mixed */
const order = (mode, level, q, seq, hint) => ({ type: 'order', mode, level, q, items: [seq[1], seq[3], seq[0], seq[2]], answer: [2, 0, 3, 1], hint });
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });
const IDEAS = [];

/* ---------- Lesson 1 · Think Like a Designer (pp 73-74) ---------- */
IDEAS.push(
  { id: 'Y1', lesson: 1, concept: 'Words: stylish, creativity, schedule (p 74 ex 4)',
    explain: 'stylish: attractive in a fashionable way. creativity: the ability to make new ideas. schedule: a list of planned activities.',
    variants: [
      term('easy', 'Attractive in a fashionable way.', 'stylish', ['heavy', 'useful', 'simple'], 'Think of modern clothes that look good.', plus(pic('outfit'), T)),
      term('easy', 'The ability to make new ideas.', 'creativity', ['safety', 'weight', 'comfort'], 'Artists and inventors need it.', T),
      term('easy', 'A list of planned activities.', 'schedule', ['prototype', 'solution', 'backpack'], 'It tells you what to do each day and when.', plus(pic('plan'), T)),
      fill('medium', 'My weekly ___ shows that I have sports practice on Monday.', 'schedule', ['creativity', 'comfort'], 'It is about days and times.', pic('plan')),
      fill('medium', 'She always thinks of new ideas. Her teacher praises her ___.', 'creativity', ['schedule', 'weight'], 'Which word is about new ideas?')
    ] },
  { id: 'Y2', lesson: 1, concept: 'Words: point of view, prototype, solution (p 74 ex 4)',
    explain: 'point of view: a way of looking at something. prototype: a simple model of a design. solution: a way to solve a problem.',
    variants: [
      term('easy', 'A simple model of a design.', 'prototype', ['schedule', 'outfit', 'problem'], 'Designers make it first and then test it.', plus(pic('build'), T)),
      term('easy', 'A way to solve a problem.', 'solution', ['question', 'function', 'style'], 'You are happy when you find it.', T),
      term('medium', 'A way of looking at something.', 'point of view', ['daily schedule', 'phone app', 'simple model'], 'Two people may have different ones.', pic('views')),
      fill('medium', 'Before making the real bag, we made a ___ from cardboard.', 'prototype', ['schedule', 'relationship'], 'It is not the final bag. It is only for testing.'),
      match(['stylish', 'prototype', 'solution', 'schedule'], ['attractive in a fashionable way', 'a simple model of a design', 'a way to solve a problem', 'a list of planned activities'], 'Only one of the words is an adjective. Start with it.')
    ] },
  { id: 'Y3', lesson: 1, concept: 'Complete: relationship, comfort, schedule, stylish (p 74 ex 5)',
    explain: 'I value a strong relationship with my family. We need to check the train schedule before we leave. The old chair offered surprising comfort. Her new outfit was very stylish and comfortable.',
    variants: [
      fill('easy', 'I value a strong ___ with my family.', 'relationship', ['schedule', 'prototype'], 'It is the connection between people.', plus(pic('meal'), T)),
      fill('easy', 'We need to check the train ___ before we leave.', 'schedule', ['comfort', 'relationship'], 'When does the train arrive?', plus(pic('station'), T)),
      fill('easy', 'Her new outfit was very ___ and comfortable.', 'stylish', ['curious', 'daily'], 'The outfit looks modern and attractive.', plus(pic('outfit'), T)),
      fill('medium', 'The old chair offered surprising ___.', 'comfort', ['schedule', 'relationship'], 'How does the boy feel in the chair?', pic('chair')),
      mc('medium', 'Talking and eating together makes our family ___ stronger.', 'relationship', ['backpack', 'schedule', 'safety'], 'It is about how close people are.', pic('meal'))
    ] },
  { id: 'Y4', lesson: 1, concept: 'Reading: what designers do and ask (p 73 ex 2, p 74 ex 3 question 1)',
    explain: 'Designers are everyday problem-solvers. They create things that are useful, easy to understand, and fun to use, such as a building, a phone app, or a daily schedule. They ask: Who will use it? What do they need? How can I make it better?',
    variants: [
      mc('easy', 'What are designers, according to the text?', 'everyday problem-solvers', ['famous singers on TV', 'drivers of fast trains', 'owners of big shops'], 'Read the first sentence of the text.', plus(pic('designer'), T)),
      mc('easy', 'Designers create things that are useful, easy to understand, and ___ to use.', 'fun', ['hard', 'boring', 'dangerous'], 'It is a good feeling.', T),
      mc('medium', 'Which question does a designer ask?', 'Who will use it?', ['Who will break it?', 'Why is it so old?', 'When can I sell my phone?'], 'A designer thinks about people first.'),
      mc('medium', 'Which list has the three things in the text that a designer can create?', 'a building, a phone app, a schedule', ['a river, a tree, a mountain', 'a cat, a bird, a fish', 'the sun, the rain, the wind'], 'People make these things; they are not from nature.'),
      tf('medium', 'Designers only draw pictures and make stylish objects.', false, 'Read the first line of the second paragraph.')
    ] },
  { id: 'Y5', lesson: 1, concept: 'Reading: skills, points of view, and prototypes (p 73 ex 2, p 74 ex 3 questions 2-3)',
    explain: 'Designers explore ideas from different points of view and test simple models called prototypes. Creativity, listening, and curiosity are important skills in design.',
    variants: [
      mc('easy', 'What are the simple models that designers test called?', 'prototypes', ['schedules', 'outfits', 'functions'], 'The word comes after “simple models called”.', plus(pic('cardbag'), T)),
      tf('easy', 'Listening is an important skill in design.', true, 'Find the sentence that lists three skills.', plus(pic('talk'), T)),
      mc('medium', 'How can designers explore ideas?', 'from different points of view', ['by copying one old design', 'without asking other people', 'only by drawing nice pictures'], 'They don’t look at things in only one way.', pic('views')),
      fill('medium', 'Creativity, listening, and ___ are important skills in design.', 'curiosity', ['weight', 'traffic'], 'A person who has it asks many questions.'),
      mc('medium', 'Designers think about the function of things. What does “function” mean here?', 'what a thing does', ['what a thing costs', 'who bought a thing', 'where a thing was lost'], 'Ask yourself: what is it used for?')
    ] },
  { id: 'Y6', lesson: 1, concept: 'Reading: the school backpack and the meaning of design thinking (p 73 ex 2, p 74 ex 3 question 4)',
    explain: 'Designing a school backpack is not just about style. It’s about comfort, weight, space, and safety. Design thinking means caring about people and imagining better solutions. Anyone can be a designer.',
    variants: [
      mc('easy', 'Besides style, what is important when designing a backpack?', 'comfort and weight', ['music and games', 'food and drinks', 'songs and stories'], 'Think of your shoulders when you carry it.', plus(pic('bag'), T)),
      tf('easy', 'Only famous people can be designers.', false, 'Read the last sentence of the text.', T),
      mc('medium', 'The books don’t fit in the backpack. What must the designer improve?', 'the space', ['the color', 'the style', 'the price'], 'The bag needs more room inside.'),
      mc('medium', 'What does design thinking mean?', 'caring about people and imagining better solutions', ['drawing stylish pictures and selling them quickly', 'buying new things and forgetting the old ones', 'working alone and never changing your ideas'], 'Look for an answer that is about others, not only about style.'),
      fill('medium', 'All you need is a ___ mind and a need to improve the world around you.', 'creative', ['heavy', 'daily'], 'This kind of mind makes new ideas.')
    ] },
  { id: 'Y7', lesson: 1, boss: true, concept: 'Boss: think like a designer (pp 73-74)',
    explain: 'A designer cares about people, listens, explores different points of view, makes a prototype, and tests it. Style alone is not enough.',
    variants: [
      multi('Which of these are important skills in design? Choose all the correct answers.', ['creativity', 'listening', 'curiosity', 'copying'], [0, 1, 2], 'The text names three skills in one sentence.'),
      table('Is it about style or about safety?', ['style', 'safety'], ['The bag has modern colors.', 'The bag shines at night, so drivers see you.', 'The bag looks fashionable.', 'The bag has a strong lock.'], [0, 1, 0, 1], 'Ask: does it make the bag look better, or does it protect you?'),
      boss(mc('hard', 'A backpack looks great, but it hurts the students’ shoulders. What did the designer forget?', 'comfort', ['style', 'color', 'fashion'], 'How do the students feel when they carry it?')),
      boss(build('hard', ['Design thinking', 'means caring', 'about people', 'and imagining better solutions.'], ['and imagine better solutions.'], 'The two verbs after “means” have the same form.')),
      boss(mc('hard', 'What does “a designer for life” do in the text?', 'helps people organize their time', ['draws only school backpacks', 'sells stylish clothes to people', 'works in the same office forever'], 'Read the last sentence of the third paragraph.'))
    ] }
);

/* ---------- Lesson 2 · Dream It, Build It (pp 75-76) ---------- */
IDEAS.push(
  { id: 'Z1', lesson: 2, concept: 'Words: practical, sprint, crazy, ideation (p 75 ex 2)',
    explain: 'practical: effective or suitable. sprint: a process of solving complex problems. crazy: very unusual. ideation: brainstorming or coming up with ideas.',
    variants: [
      term('easy', 'Very unusual.', 'crazy', ['practical', 'careful', 'daily'], 'An idea like a flying school bag.', T),
      term('easy', 'Effective or suitable.', 'practical', ['crazy', 'confused', 'lazy'], 'It works well in real life.', T),
      term('medium', 'Brainstorming or coming up with ideas.', 'ideation', ['attention', 'relation', 'education'], 'The beginning of this word looks like “idea”.', pic('storm')),
      term('medium', 'A process of solving complex problems.', 'sprint', ['schedule', 'outfit', 'comfort'], 'In sport, this word means a short and fast race.'),
      match(['practical', 'sprint', 'crazy', 'ideation'], ['effective or suitable', 'a process of solving complex problems', 'very unusual', 'coming up with ideas'], 'Two of the words are adjectives. Start with them.')
    ] },
  { id: 'Z2', lesson: 2, concept: 'Sequence adverbs: the beginning and the end (p 75 Tip 1)',
    explain: 'Sequence adverbs help us organize the steps in a process. To begin: First, Firstly. To continue: Next, Then, After that. To end: Finally, Lastly, In conclusion.',
    variants: [
      mc('easy', 'Which word begins the steps of a process?', 'First', ['Finally', 'Lastly', 'Then'], 'It comes from the number one.', T12),
      mc('easy', 'Which word shows the last step?', 'Finally', ['First', 'Next', 'Then'], 'It is used to end.', T12),
      mc('easy', 'What do sequence adverbs help us to do?', 'organize the steps', ['describe colors', 'count people', 'name places'], 'Read the first line of Tip 1.', T),
      mc('medium', 'Which word has the same use as “Finally”?', 'Lastly', ['Firstly', 'Next', 'After that'], 'It also ends the steps.'),
      table('Do we use it to begin or to end?', ['begin', 'end'], ['First', 'Lastly', 'Firstly', 'In conclusion'], [0, 1, 0, 1], 'Look at Tip 1 in the book.')
    ].map((v, i) => i === 4 ? Object.assign(v, { mode: 'normal', level: 'medium' }) : v) },
  { id: 'Z3', lesson: 2, concept: 'Sequence adverbs in the design thinking steps (p 76 ex 6)',
    explain: 'First, identify the problem by talking to users. Then, Next, and After that are used for the middle steps. Finally, test the prototype with real users.',
    variants: [
      fill('easy', '___, identify the problem by talking to users. This is the beginning.', 'First', ['Finally', 'Lastly'], 'Nothing comes before this step.', plus(pic('talk'), T)),
      fill('easy', '___, test the prototype with real users. This is the last step.', 'Finally', ['First', 'Firstly'], 'No step comes after it.', plus(pic('test'), T)),
      fill('medium', 'First, identify the problem. ___, brainstorm many different solutions. Finally, test one of them.', 'Next', ['Firstly', 'Lastly'], 'This step is in the middle.', pic('storm')),
      mc('medium', 'What do designers do to identify the problem?', 'They talk to users.', ['They print a chart.', 'They sell a prototype.', 'They close the window.'], 'Read number 1 in exercise 6.', pic('talk')),
      order('normal', 'medium', 'Put the design thinking steps in order.', ['First, identify the problem.', 'Next, brainstorm many solutions.', 'After that, build a prototype.', 'Finally, test the prototype.'], 'Look at the sequence adverbs.')
    ] },
  { id: 'Z4', lesson: 2, concept: 'Design steps in pictures (p 76 ex 6)',
    explain: 'Talk to users, brainstorm ideas, build a simple prototype, and test it with real users.',
    variants: [
      tap('Tap the picture of students who brainstorm ideas.', 'dsIdeas', 'Many people share ideas on small colored papers.'),
      tap('Tap the picture of building a prototype.', 'dsBuild', 'Someone uses glue and paper.'),
      tap('Tap the picture of testing a prototype.', 'dsTest', 'A student tries a bag made of cardboard.'),
      tap('Tap the picture of talking to a user.', 'dsTalk', 'One person speaks, and the other writes.'),
      tap('Tap the picture of a student who fixes a model.', 'dsFix', 'He has a tool in his hand.')
    ] },
  { id: 'Z5', lesson: 2, concept: 'Positive imperatives (p 76 Tip 2)',
    explain: 'Positive imperatives tell someone to do something. We use the infinitive without “to” and without a subject: Brainstorm as many ideas as possible.',
    variants: [
      mc('easy', '___ as many ideas as possible.', 'Brainstorm', ['Brainstorms', 'Brainstorming', 'To brainstorm'], 'Use the infinitive without any addition.', plus(pic('storm'), T)),
      mc('easy', 'What do positive imperatives tell someone?', 'to do something', ['to forget something', 'not to do something', 'what happened yesterday'], 'Read the first point of Tip 2.', T),
      fill('easy', '___ carefully to your teacher.', 'Listen', ['Listens', 'Listening'], 'An imperative has no -s and no -ing.', plus(pic('listen'), T)),
      mc('medium', 'Which sentence is an imperative?', 'Build a simple model.', ['She builds a simple model.', 'They built a simple model.', 'Is he building a model?'], 'It begins with a verb and has no subject.', pic('build')),
      build('medium', ['Test', 'the prototype', 'with', 'real users.'], ['Tests'], 'Begin with the infinitive.', pic('test'))
    ] },
  { id: 'Z6', lesson: 2, concept: 'Negative imperatives: Don’t and Never (p 76 Tip 2 and ex 7)',
    explain: 'Negative imperatives tell someone not to do something: Don’t judge ideas during brainstorming. We use “Never” for a powerful form of prohibition: Never waste your time. After both, use the infinitive without “to”.',
    variants: [
      mc('easy', '___ open the window. It’s very cold outside.', 'Don’t', ['Do', 'Isn’t', 'Haven’t'], 'The speaker doesn’t want an open window.', plus(pic('win'), T)),
      mc('easy', 'Never ___ smoking. It’s harmful.', 'try', ['tries', 'trying', 'tried'], 'After “never” in an imperative, use the infinitive.', T),
      mc('easy', 'Don’t ___ afraid of cats. They’re cute.', 'be', ['being', 'been', 'is'], 'Use the infinitive of “am, is, are”.', plus(pic('cat'), T)),
      fill('medium', '___ judge ideas during brainstorming.', 'Don’t', ['Doesn’t', 'Isn’t'], 'All ideas are welcome at this time.', pic('storm')),
      mc('medium', 'Which sentence is a powerful form of prohibition?', 'Never waste your time.', ['Use your time well.', 'He never wastes his time.', 'You have a lot of time.'], 'It gives an order and has a very strong negative word.', pic('lazy'))
    ] },
  { id: 'Z7', lesson: 2, concept: 'Find the correct sentence (p 76 ex 8)',
    explain: 'Please, modify your prototypes. Don’t explore ideas from only one person or point of view. In the end, hard work leads to true success. Eman, listen carefully to what I say. Please, never offer me any.',
    variants: [
      mc('easy', 'Eman, ___ carefully to what I say.', 'listen', ['listens', 'listened', 'listening'], 'The speaker calls Eman and gives an instruction.', plus(pic('listen'), T)),
      mc('easy', 'Please, ___ your prototypes.', 'modify', ['to modify', 'modifying', 'modifies'], 'After “Please”, the imperative has no “to”.', T),
      mc('medium', '___ explore ideas from only one person or point of view.', 'Don’t', ['Didn’t', 'Doesn’t', 'Not'], 'It is a negative instruction, not the past.', pic('views')),
      mc('medium', '___, hard work leads to true success.', 'In the end', ['In end', 'At end', 'On the end'], 'The expression needs a small word before “end”.', pic('cup')),
      mc('medium', 'Dessert is bad for me. Please, ___ offer me any.', 'never', ['ever', 'always', 'not'], 'The speaker doesn’t want dessert at all.', pic('cake'))
    ] },
  { id: 'Z8', lesson: 2, boss: true, concept: 'Boss: steps and instructions together (pp 75-76)',
    explain: 'Use a sequence adverb to order the steps and an imperative to give the instruction: First, talk to users. Then, brainstorm. Don’t judge ideas.',
    variants: [
      table('Is the instruction correct or wrong?', ['correct', 'wrong'], ['Don’t judge ideas.', 'Never to waste time.', 'Listen carefully.', 'Don’t being late.'], [0, 1, 0, 1], 'Look at the form of the verb in every sentence.'),
      boss(mc('hard', '___, talk to the users. ___, test your idea with them. These are the beginning and the end.', 'First … Finally', ['Finally … First', 'Lastly … Firstly', 'Then … First'], 'One adverb begins, and the other ends.')),
      boss(mc('hard', 'Which sentence has no mistakes?', 'Next, test the prototypes.', ['Next, tests the prototypes.', 'Next, test the phototypes.', 'Next, to test the prototypes.'], 'Check the verb first, then the spelling of the last word.')),
      boss(build('hard', ['Never explore', 'ideas', 'from only one', 'point of view.'], ['Never exploring'], 'After “Never”, use the infinitive.')),
      boss(mc('hard', 'Change into a strong prohibition: “You shouldn’t be late for the sprint.”', 'Never be late for the sprint.', ['Never being late for the sprint.', 'Always be late for the sprint.', 'You are never late for the sprint.'], 'It must have no subject.'))
    ] }
);

/* ---------- Lesson 3 · See through Their Eyes (p 77) ---------- */
IDEAS.push(
  { id: 'A7', lesson: 3, concept: 'Words from the text: confused, nervous, newcomer, buddy (p 77 ex 2)',
    explain: 'confused: you don’t understand what to do. nervous: worried and not relaxed. newcomer: a person who has just arrived. buddy: a friend who helps you.',
    variants: [
      mc('easy', 'A newcomer is a person who ___.', 'has just arrived', ['is very old', 'never talks', 'teaches a class'], 'Look at the first part of the word: new.', T),
      mc('easy', 'A “Welcome Buddy” is a ___ who helps a new student.', 'friend', ['map', 'corner', 'doctor'], 'It is a person of the same school.', plus(pic('pair'), T)),
      fill('easy', 'Karim didn’t know where to sit or what to do. He was ___.', 'confused', ['stylish', 'relaxed'], 'He doesn’t understand what to do.', plus(pic('karim'), T)),
      mc('medium', 'What is the opposite of “nervous”?', 'relaxed', ['worried', 'confused', 'sorry'], 'You feel this way when you are calm.'),
      mc('medium', 'To see through someone’s eyes means to ___.', 'understand how they feel', ['buy them new glasses', 'look at their photos', 'draw their eyes well'], 'The teacher explained it: “You need to …”.')
    ] },
  { id: 'A8', lesson: 3, concept: 'Reading: the challenge and the teacher’s advice (p 77 question 1)',
    explain: 'The challenge was: “How can we make life easier for new students at school?” The teacher told Omar to see through their eyes first and to understand how they feel.',
    variants: [
      mc('easy', 'What was Omar’s challenge?', 'to help new students feel welcome', ['to make the break time longer', 'to draw a school map', 'to ask new students questions'], 'Read the teacher’s question in the first lines.', plus(pic('task'), T)),
      mc('easy', 'Who gave the class the challenge?', 'the teacher', ['Karim', 'Omar’s father', 'the headmaster'], 'Read the second sentence of the text.', plus(pic('task'), T)),
      tf('easy', 'Omar loved designing things.', true, 'Read the first sentence of the text.', T),
      mc('medium', 'Omar had a few ideas. Why did the teacher stop him?', 'He needed to understand the new students first.', ['The class didn’t have any paper or pencils.', 'She didn’t like the ideas of her students.', 'It was time for the students to go home.'], 'Read what she said after “First”.'),
      fill('medium', '“How can we make life ___ for new students at school?”', 'easier', ['harder', 'longer'], 'The class wants to help them.')
    ] },
  { id: 'A9', lesson: 3, concept: 'Reading: a day with Karim (p 77 questions 2, 3, 5)',
    explain: 'Omar spent a day with a new student named Karim and watched him closely. Karim didn’t talk much. He looked confused and nervous. Omar felt sorry and remembered how hard it was when he was new.',
    variants: [
      mc('easy', 'What did Omar do first?', 'He spent time with a new student.', ['He started designing solutions.', 'He asked the teacher.', 'He started talking to his friends.'], 'Read the sentence that begins with “So Omar”.', T),
      mc('easy', 'How did Karim feel?', 'nervous and confused', ['excited', 'confident', 'angry and curious'], 'Look at his face.', plus(pic('karim'), T)),
      mc('medium', 'What did Omar do to understand Karim better?', 'He watched him closely.', ['He gave him a long test.', 'He asked him to leave.', 'He wrote to his parents.'], 'He used his eyes for a whole day.', pic('pair')),
      mc('medium', 'Why did Omar feel sorry for Karim?', 'He remembered his own first days.', ['He lost Karim’s school bag.', 'He was late for the lesson.', 'He broke Karim’s model.'], 'Omar was a new student in the past, too.'),
      fill('medium', 'Omar ___ how hard it was when he was new.', 'remembered', ['designed', 'tested'], 'It is about the past in his mind.')
    ] },
  { id: 'A10', lesson: 3, concept: 'Reading: the group’s ideas (p 77 ex 2)',
    explain: 'Omar and his group wrote down everything they noticed. Then they brainstormed ideas. They created a “Welcome Buddy” plan, a school map for new students, and a break-time corner for newcomers.',
    variants: [
      mc('easy', 'What did Omar’s group write down?', 'everything they noticed', ['the names of all teachers', 'a story about a garden', 'the price of a map'], 'They had watched carefully before writing.', plus(pic('notes'), T)),
      mc('easy', 'What did the group do after writing their notes?', 'They brainstormed ideas.', ['They went to the museum.', 'They closed the school.', 'They bought backpacks.'], 'Read the sentence that begins with “Then”.', T),
      mc('medium', 'A new student can’t find the library. Which idea helps him?', 'the school map', ['the break-time corner', 'the train schedule', 'the football match'], 'It shows where the rooms are.'),
      mc('medium', 'The “break-time corner” was a place for ___.', 'newcomers', ['teachers', 'parents', 'designers'], 'The idea is for students who have just arrived.', pic('corner')),
      tf('medium', 'The group created only one idea for new students.', false, 'Count: a plan, a map, and a corner.')
    ] },
  { id: 'A11', lesson: 3, concept: 'Reading: the test, the lesson, and the main idea (p 77 ex 2 and question 4)',
    explain: 'When they tested the idea, the new students smiled and felt more relaxed. Omar learned that good design starts with real people and real feelings.',
    variants: [
      mc('easy', 'How did the new students feel when the idea was tested?', 'more relaxed', ['more nervous', 'very angry', 'more confused'], 'They smiled.', plus(pic('corner'), T)),
      mc('easy', 'What did Omar learn at the end?', 'Good design starts with real people.', ['Design is hard for some people.', 'People don’t want help.', 'We can’t design solutions.'], 'Read the last sentence of the text.', T),
      mc('medium', 'What’s the main idea of the text?', 'Understand people’s feelings before you design.', ['Every school needs a bigger playground.', 'New students must learn to draw maps.', 'Break time is better than lessons.'], 'Think of the teacher’s advice and the last sentence.'),
      fill('medium', 'Good design starts with real people and real ___.', 'feelings', ['buildings', 'schedules'], 'Nervous, sorry, and relaxed are examples.'),
      order('normal', 'medium', 'Put the events in order.', ['The teacher gave a challenge.', 'Omar spent a day with Karim.', 'The group brainstormed ideas.', 'The new students smiled.'], 'The smile came when they tested the idea.')
    ] },
  { id: 'A12', lesson: 3, boss: true, concept: 'Boss: from feelings to a solution (p 77)',
    explain: 'Omar’s group followed the steps of design thinking: they understood the user, wrote notes, brainstormed, created a plan, and tested it.',
    variants: [
      table('Before the test or after the test?', ['before', 'after'], ['Karim looked nervous.', 'The new students smiled.', 'The group wrote notes.', 'The new students felt relaxed.'], [0, 1, 0, 1], 'The good feelings came at the end.'),
      multi('What did the group create for new students? Choose all the correct answers.', ['a “Welcome Buddy” plan', 'a school map', 'a break-time corner', 'a longer break'], [0, 1, 2], 'The text names three things after “They created”.'),
      boss(mc('hard', 'Which design thinking step is “Omar spent a day with Karim”?', 'understanding the user', ['testing the prototype', 'building a model', 'printing the final design'], 'It happened before any ideas or models.', pic('pair'))),
      boss(mc('hard', 'What would happen if Omar designed without watching Karim?', 'His ideas might not fit real needs.', ['Karim would become a teacher.', 'The class would have no break.', 'The school would be much bigger.'], 'Why did the teacher stop him at the beginning?')),
      boss(build('hard', ['Good design', 'starts with', 'real people', 'and real feelings.'], ['start with'], '“Good design” is singular.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The School Garden Project, Chapter Five "The Impact of Growth" (pp 78-79) ---------- */
IDEAS.push(
  { id: 'C7', lesson: 4, concept: 'Words: agriculture, quit, dedicated, trust (p 79 ex 3)',
    explain: 'agriculture: the work of growing food on farms. quit: to leave or stop doing something. dedicated: working hard because you care. trust: to believe that someone is honest and good.',
    variants: [
      mc('easy', 'Farmers work in the field of ___ to grow food.', 'agriculture', ['industry', 'trade', 'design'], 'It is about plants and land.', plus(pic('farmer'), T)),
      mc('easy', 'After a long day’s work, he decided to ___ the job and find another one.', 'quit', ['join', 'enjoy', 'build'], 'He doesn’t want this job any more.', plus(pic('quit'), T)),
      mc('easy', 'She is ___ to her studies and does her homework on time.', 'dedicated', ['lazy', 'late', 'angry'], 'She works hard because she cares.', plus(pic('study'), T)),
      mc('easy', 'I ___ my friends. I always ask them for advice.', 'trust', ['teach', 'copy', 'blame'], 'You believe what they say.', plus(pic('bench'), T)),
      match(['agriculture', 'quit', 'dedicated', 'trust'], ['growing food on farms', 'to stop doing something', 'working hard because you care', 'to believe someone is honest'], 'Only one of the words is an adjective.')
    ] },
  { id: 'C8', lesson: 4, concept: 'Reading: the garden at the end of the year (p 78 ex 2, p 79 ex 4 numbers 1-2)',
    explain: 'At the end of the school year, the garden was a real space, full of green plants, colors, and life. It had started with just an idea. But the biggest change was in the students.',
    variants: [
      mc('easy', 'How did the garden project start?', 'with just an idea', ['with a big prize', 'with a new building', 'with a school trip'], 'Read the second sentence of the chapter.', T),
      mc('easy', 'How was the garden at the end of the year?', 'full of green plants and colors', ['empty, dry, and without flowers', 'closed to all the students', 'full of trash and old boxes'], 'Look at the picture.', plus(pic('zeina'), T)),
      tf('easy', 'Zeina smiled because the garden was full of green plants and colors.', true, 'She looked around the garden and smiled.', T),
      tf('medium', 'The biggest change happened only in the garden.', false, 'Read the last sentence of the first paragraph.'),
      mc('medium', 'Where was the biggest change?', 'in the students', ['in the flowers', 'in the walls', 'in the weather'], 'It wasn’t in the garden.')
    ] },
  { id: 'C9', lesson: 4, concept: 'Reading: changes at the school (p 79 ex 4 number 3, ex 5 question 1)',
    explain: 'Students were more careful with the school. They threw less trash on the ground and showed more respect for the environment.',
    variants: [
      tf('easy', 'Students became more respectful to the environment.', true, 'Read the second paragraph.', plus(pic('bin'), T)),
      fill('easy', 'Students threw ___ trash on the ground.', 'less', ['more', 'many'], 'The school became cleaner.', plus(pic('bin'), T)),
      mc('medium', 'What changed at the school because of the garden?', 'Students took better care of it.', ['Students stopped going to lessons.', 'Students threw more things away.', 'Students moved to a new school.'], 'Think of the trash and the environment.'),
      fill('medium', 'Students showed more ___ for the environment.', 'respect', ['trash', 'weight'], 'It means care and good treatment.'),
      mc('medium', 'The project changed the way people treated their school and ___.', 'each other', ['the weather', 'their phones', 'the museum'], 'It is about people.')
    ] },
  { id: 'C10', lesson: 4, concept: 'Reading: Nancy and Noha (p 79 ex 5 question 2)',
    explain: 'Nancy discovered a love for growing food and wanted to study agriculture. Noha’s signs and drawings made the garden beautiful and inspired others to add art around the school.',
    variants: [
      mc('easy', 'What did Nancy discover?', 'a love for growing food', ['a new app for her phone', 'an old stone statue', 'a talent for football'], 'Look at what she does in the picture.', plus(pic('nancy'), T)),
      mc('easy', 'What did Noha make for the garden?', 'signs and drawings', ['fences and doors', 'phones and tablets', 'chairs and tables'], 'She uses a brush and paint.', plus(pic('noha'), T)),
      mc('medium', 'What did Nancy want to study?', 'agriculture', ['medicine', 'history', 'music'], 'This subject is about farms.'),
      mc('medium', 'What did Noha’s work inspire others to do?', 'to add art around the school', ['to throw away the signs', 'to leave the garden project', 'to buy vegetables from a shop'], 'They wanted to make other places beautiful, too.', pic('noha')),
      tf('medium', 'Noha’s signs made the garden beautiful.', true, 'Read the last sentence of the second paragraph.')
    ] },
  { id: 'C11', lesson: 4, concept: 'Reading: Amal (p 79 ex 4 number 4, ex 5 question 2)',
    explain: 'Amal had almost quit, but she became one of the most dedicated gardeners. She even came early to water the plants.',
    variants: [
      mc('easy', 'What did Amal come early to do?', 'to water the plants', ['to paint the walls', 'to play football', 'to sell the flowers'], 'Look at what she holds.', plus(pic('amal'), T)),
      tf('easy', 'Amal became one of the most dedicated gardeners.', true, 'Read the third paragraph.', T),
      mc('medium', 'What had Amal almost done before?', 'left the project', ['broken the gate', 'won a prize', 'studied agriculture'], 'What does the word “quit” mean?'),
      tf('medium', 'At the end of the project, Amal wasn’t interested in the garden.', false, 'Would she come early to water the plants?'),
      fill('medium', 'Amal had almost ___, but she stayed and worked hard.', 'quit', ['trusted', 'grown'], 'She thought about leaving.')
    ] },
  { id: 'C12', lesson: 4, concept: 'Reading: honesty, trust, and leadership (p 79 ex 5 questions 3-4, Value)',
    explain: 'Zeina realized that being honest with others and with yourself helps people trust you. She talked about her limits and didn’t pretend to be perfect. That made her a better leader.',
    variants: [
      mc('easy', 'What helps people trust you?', 'being honest', ['being late', 'being angry', 'being perfect'], 'Zeina realized this important thing.', plus(pic('truth'), T)),
      tf('easy', 'Zeina pretended to be perfect.', false, 'Read the fourth paragraph.', T),
      mc('medium', 'What did Zeina always talk about?', 'her limits', ['her prizes', 'her clothes', 'her marks'], 'She told the team what she couldn’t do well.', pic('truth')),
      mc('medium', 'How did Zeina’s limits help her become a better leader?', 'She was open about them, so people trusted her.', ['She hid them, so nobody knew about them at all.', 'She blamed the team for them every single day.', 'She left the project because of them.'], 'Think of the word “honest”.'),
      mc('medium', 'What is self-awareness in the Life Skill box?', 'understanding your strengths and weaknesses', ['knowing the names of all your classmates', 'thinking that you are always better', 'asking others to do your work for you'], 'The word “self” means that it is about you.')
    ] },
  { id: 'C13', lesson: 4, boss: true, concept: 'Boss: the impact of growth (pp 78-79, ex 6 question 1)',
    explain: 'The chapter is called “The Impact of Growth” because the plants grew and the students grew, too: not just as learners, but as people.',
    variants: [
      boss(mc('hard', 'Why was this chapter called “The Impact of Growth”?', 'The plants and the students both grew.', ['The school building became much taller.', 'The garden was sold to a big farm.', 'The vegetables were too heavy to carry.'], 'Read the last sentence of the chapter: the title has two meanings.', pic('zeina'))),
      table('Who is it?', ['Nancy', 'Noha'], ['wanted to study agriculture', 'made signs and drawings', 'loved growing food', 'inspired others to add art'], [0, 1, 0, 1], 'One of them loves farms; the other loves painting.'),
      multi('What changed because of the garden project? Choose all the correct answers.', ['Students threw less trash.', 'Students respected the environment.', 'Amal became dedicated.', 'Nancy hated growing food.'], [0, 1, 2], 'One sentence says the opposite of the text.'),
      boss(build('hard', ['It had helped', 'students grow', 'not just as learners,', 'but as people.'], ['so as people.'], '“not just …” needs one certain word after it.')),
      boss(order('boss', 'hard', 'Put the ideas of the story in order.', ['It started with just an idea.', 'Amal almost quit.', 'Amal became a dedicated gardener.', 'Zeina looked around the garden and smiled.'], 'The smile is at the end of the school year.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 80-81) ---------- */
IDEAS.push(
  { id: 'D7', lesson: 5, concept: 'Words: come up with, make sense, perfect, process (p 81 ex 4)',
    explain: 'come up with: to invent or think of an idea or plan. make sense: logically correct; easy to understand. perfect: as good as possible; ideal. process: a series of steps or actions taken to achieve something.',
    variants: [
      term('easy', 'As good as possible; ideal.', 'perfect', ['confused', 'crazy', 'simple'], 'It has no mistakes at all.', T),
      term('easy', 'A series of steps or actions taken to achieve something.', 'process', ['perfect', 'outfit', 'corner'], 'First this, then that, and finally the result.', T),
      fill('medium', 'We need to ___ a new idea for the project.', 'come up with', ['make sense', 'look like'], 'It means to think of an idea or plan.', pic('storm')),
      fill('medium', 'Your explanation is clear. It ___.', 'makes sense', ['comes up with', 'takes notes'], 'It is logical and easy to understand.'),
      match(['come up with', 'make sense', 'perfect', 'process'], ['to think of an idea or plan', 'logically correct', 'as good as possible', 'a series of steps'], 'Find the word that needs many steps first.')
    ] },
  { id: 'D8', lesson: 5, concept: 'Reading: Amir explains the first steps (p 80 ex 1 and ex 2 question 1)',
    explain: 'Design thinking is a way to solve problems by doing some steps. First, understand the users and what they need. Next, think of many ideas: be creative and don’t worry about being perfect.',
    variants: [
      mc('easy', 'What is the first step in the design thinking process?', 'understanding the users', ['making a prototype', 'testing the first idea', 'fixing the old model'], 'Read what Amir says after “First”.', plus(pic('talk'), T)),
      mc('easy', 'What is design thinking?', 'a way to solve problems', ['a kind of sport', 'a school subject about maps', 'a phone game'], 'Read Amir’s answer to “What is it?”.', plus(pic('amir'), T)),
      tf('easy', 'Understanding the users might take some time.', true, 'Amir says it before “but it’s important”.', T),
      mc('medium', 'What does Amir say about thinking of many ideas?', 'Be creative.', ['Be perfect.', 'Be quiet.', 'Be careful with money.'], 'He also says: don’t worry.', pic('storm')),
      fill('medium', 'Be creative and don’t ___ about being perfect.', 'worry', ['worrying', 'worried'], 'After “don’t”, use the infinitive.')
    ] },
  { id: 'D9', lesson: 5, concept: 'Reading: prototype, test, improve (p 80 ex 1 and ex 2 questions 2-3)',
    explain: 'Then, make a simple model or drawing called a prototype. It doesn’t have to be perfect. Finally, test it, ask people what they think, fix it, and make it better. Keep it practical and useful.',
    variants: [
      mc('easy', 'What is a prototype in the dialog?', 'a simple model or drawing', ['a finished product', 'a list of students', 'an expensive machine'], 'Read what Amir says after “Then”.', T),
      tf('easy', 'A prototype must be perfect the first time.', false, 'Magdy asks: “Is it okay if it’s not perfect?”', T),
      mc('medium', 'What happens after making the prototype?', 'You test it and ask people.', ['You throw it away.', 'You hide it from everyone.', 'You start a new project.'], 'Read the sentence that begins with “Finally”.', pic('test')),
      mc('medium', 'After people tell you what they think, you ___ the prototype and make it better.', 'fix', ['forget', 'sell', 'copy'], 'The boy in the picture is doing it.', pic('fix')),
      order('normal', 'medium', 'Magdy sums up the steps. Put them in order.', ['Understand the users.', 'Brainstorm ideas.', 'Make a prototype.', 'Keep improving it.'], 'Read Magdy’s last sentence.')
    ] },
  { id: 'D10', lesson: 5, concept: 'Reading: Layla and Omar (p 81 ex 3)',
    explain: 'Layla says: first, understand the people who will use your idea. Then brainstorm, which means coming up with many creative ideas. After that, build a simple prototype and test it. If it doesn’t work, try again till it gets better.',
    variants: [
      mc('easy', 'What does “brainstorm” mean in the dialog?', 'coming up with many ideas', ['watching the rain', 'sleeping for a long time', 'copying one idea'], 'Read what Layla says after “which means”.', plus(pic('storm'), T)),
      mc('easy', 'What do you do after building a prototype?', 'test it', ['paint it', 'forget it', 'hide it'], 'Read the sentence that begins with “After that”.', plus(pic('layla'), T)),
      mc('medium', 'What does Layla say if the prototype doesn’t work?', 'Try again till it gets better.', ['Stop working and go home.', 'Ask another team to finish it.', 'Buy a new one from a shop.'], 'The process can be improved.', pic('layla')),
      fill('medium', 'The process can be ___, so you try again.', 'improved', ['improve', 'improving'], 'After “can be”, use the past participle.'),
      mc('medium', 'How does Omar end the talk?', 'Keep it practical and useful.', ['Make it big and expensive.', 'Never show it to people.', 'Do it alone and quickly.'], 'Read the last line of the dialog.')
    ] },
  { id: 'D11', lesson: 5, concept: 'Conversation tips: ask questions and repeat key words (pp 80-81)',
    explain: 'Ask questions like “What’s next?” or “Is it okay if…?” to keep the conversation clear and active. Repeat key words to show that you are listening and learning.',
    variants: [
      mc('easy', 'You are learning something new. Which question keeps the talk active?', 'What’s next?', ['Are you still here?', 'Can we stop now?', 'Why do you talk so much?'], 'It shows that you want to know more.', T),
      mc('easy', 'Why do we repeat key words in a talk?', 'to show we are listening', ['to end the talk', 'to change the topic', 'to speak louder'], 'Read the title of the Real Talk Tip.', plus(pic('bench'), T)),
      mc('medium', 'A: “We start by building a prototype.” What should B say?', 'Oh, so the prototype is like a test model, right?', ['Oh, I have a new blue jacket at home, you know.', 'No, thanks. I don’t like tea or coffee.', 'Yes, the weather is very cold today, right?'], 'B repeats the important word.'),
      mc('medium', 'Amir: “Next, think of many ideas.” Which answer shows that Magdy is following?', 'Got it. Then?', ['I’m hungry.', 'Goodbye, Amir.', 'It’s your mistake.'], 'He understands and asks for the next step.', pic('amir')),
      mc('medium', '“___ it’s not perfect?” Choose the words to ask politely.', 'Is it okay if', ['You must if', 'It is never', 'Why don’t you'], 'The Conversation Tip gives this example.')
    ] },
  { id: 'D12', lesson: 5, boss: true, concept: 'Boss: explain design thinking to a friend (pp 80-81)',
    explain: 'Understand, brainstorm, make a prototype, test, and improve. A practical design works well in real life and is useful for people.',
    variants: [
      table('Is it a question or an answer in the dialog?', ['question', 'answer'], ['Do you know what design thinking is?', 'Yes, it’s about solving problems.', 'What happens if it doesn’t work?', 'You try again.'], [0, 1, 0, 1], 'Look at the first word and the last mark.'),
      boss(mc('hard', 'A: “___” B: “You make a simple model called a prototype.”', 'What do you do after thinking of ideas?', ['Who built the biggest prototype at school?', 'When did you learn about prototypes?', 'Is a prototype better than a schedule?'], 'The answer tells us a step, not a time or a person.', pic('amir'))),
      boss(mc('hard', 'Why is being practical important when designing something?', 'The design must work well in real life.', ['The design must look strange to people.', 'The design must cost a lot of money.', 'The design must be finished in one hour.'], 'Remember the meaning of “practical” in Lesson 2.')),
      boss(build('hard', ['Design thinking is a process', 'where you improve', 'your prototype', 'many times.'], ['many time.'], 'More than one time needs a plural.')),
      multi('Which sentences are true about a prototype? Choose all the correct answers.', ['It is simple.', 'You can test it.', 'You can improve it.', 'It must be perfect.'], [0, 1, 2], 'Magdy asked about one of them.')
    ] }
);

/* ---------- Lesson 6 · Try, Learn, and Improve (p 82) + Assessment Corner (p 83) ---------- */
IDEAS.push(
  { id: 'E7', lesson: 6, concept: 'Target language: First, Next, Finally in a story (p 82)',
    explain: 'First, I tried to solve the problem, but it was difficult. Next, I asked my friend for help. Finally, I improved my skills and felt more confident.',
    variants: [
      fill('easy', '___, I tried to solve the problem, but it was difficult. This was the beginning.', 'First', ['Finally', 'Lastly'], 'It is the opening of the story.', T),
      fill('easy', '___, I improved my skills and felt more confident. This was the end.', 'Finally', ['First', 'Firstly'], 'It is the result at the end of the story.', T),
      mc('easy', 'Next, I asked my friend for ___.', 'help', ['trash', 'weight', 'traffic'], 'The problem was difficult.', plus(pic('bench'), T)),
      mc('medium', 'First, I ___ to solve the problem, but it was difficult.', 'tried', ['try', 'tries', 'trying'], 'The story is in the past.'),
      order('normal', 'medium', 'Put the story in order.', ['First, I had a difficult problem.', 'Next, I asked my friend for help.', 'After that, we practiced together.', 'Finally, I felt more confident.'], 'Look at the word at the beginning of each sentence.')
    ] },
  { id: 'E8', lesson: 6, concept: 'Reading: Helping Students Remember Homework (p 82)',
    explain: 'The group wants to solve the problem of students forgetting their homework. The idea is a colorful homework reminder chart. They will test it with a group of students for one week and ask for feedback from the students and teachers.',
    variants: [
      mc('easy', 'What problem does the group want to solve?', 'Students forget their homework.', ['Students don’t like lunch.', 'Students lose their phones.', 'Students are afraid of cats.'], 'Read the title of the text.', plus(pic('forgot'), T)),
      mc('easy', 'What is the group’s idea?', 'a colorful reminder chart', ['a new and faster school bus', 'a longer school day', 'a robot for homework'], 'Students can keep it in their desks.', plus(pic('chart'), T)),
      mc('easy', 'How long will the students use the chart in the test?', 'one week', ['one hour', 'one month', 'one year'], 'It is seven days.', T),
      mc('medium', 'Who will give feedback about the chart?', 'the students and teachers', ['the drivers of the buses', 'the shop owners', 'the visitors of a museum'], 'These people are at school every day.', pic('back')),
      mc('medium', 'What will the group do if students like the chart?', 'print more charts', ['change the design', 'stop the project', 'add space for notes'], 'Everyone in the school will want one.')
    ] },
  { id: 'E9', lesson: 6, concept: 'Complete with sequence adverbs (p 82 gaps 1 and 4)',
    explain: 'First, our group wants to solve the problem. Next, Then, or After that: we will test the chart; we will ask for feedback. Finally, if they don’t like it, we can change the design.',
    variants: [
      fill('easy', '___, our group wants to solve the problem of students forgetting their homework.', 'First', ['Finally', 'Lastly'], 'This sentence opens the text.', plus(pic('forgot'), T)),
      fill('medium', 'The last sentence of the text: “___, if they don’t, we can change the design.”', 'Finally', ['First', 'Firstly'], 'Which word is used to end?'),
      mc('medium', 'The group has an idea and will test it now. Which word fits: “___, we will test it”?', 'Next', ['Firstly', 'In conclusion', 'Lastly'], 'It is a middle step.', pic('chart')),
      mc('medium', 'Which two words can both fill a middle step?', 'Then and After that', ['First and Firstly', 'Finally and Lastly', 'First and Finally'], 'Look at the second group in Tip 1.'),
      order('normal', 'medium', 'Put the group’s plan in order.', ['choose the problem', 'make a reminder chart', 'test it for one week', 'ask for feedback'], 'People can’t give an opinion before they use the chart.')
    ] },
  { id: 'E10', lesson: 6, concept: 'How to write about a problem-solving process (p 82 Tip)',
    explain: 'Start with the problem. State your idea: “Our idea is to …” or “We decided …”. Explain how you will test it: “We will test by …”. Tell the feedback, then describe how you will improve it.',
    variants: [
      mc('easy', 'You write about your group’s design project. What do you start with?', 'the problem', ['the feedback', 'the test', 'the ending'], 'Read the first point of the Tip.', plus(pic('write'), T)),
      mc('easy', 'Which phrase tells the reader about your solution?', 'Our idea is to …', ['We will test by …', 'If they don’t like it, …', 'My name is …'], 'It is in the second point of the Tip.', T),
      mc('medium', 'We will test by ___ the chart to a group of students.', 'giving', ['give', 'gave', 'gives'], 'After “by”, the verb ends in -ing.', pic('chart')),
      mc('medium', 'Which sentence describes how you will improve the design?', 'If they don’t like it, we can change the colors.', ['First, our group wants to solve a problem.', 'Our idea is to make a reminder chart.', 'We decided to work in a team of four.'], 'It tells what you will do after the feedback.'),
      mc('medium', 'What is feedback?', 'what people think of your idea', ['food for the garden', 'a list of school rules', 'the first drawing of a design'], 'You ask students and teachers for it.', pic('back'))
    ] },
  { id: 'E11', lesson: 6, concept: 'Assessment Corner: view, practical, define; Don’t, Save, died (p 83 ex 1-2)',
    explain: 'In my point of view, Egypt is the best. Ali’s solutions were practical. To define means to clearly state the problem. Don’t hesitate. Save your time and effort. My grandpa died aged 82.',
    variants: [
      fill('easy', 'In my point of ___, Egypt is the best.', 'view', ['define', 'practical'], 'This expression means “in my opinion”.', plus(pic('nile'), T)),
      fill('easy', 'Ali’s solutions were ___. He could solve the problem.', 'practical', ['view', 'define'], 'They worked well in real life.', plus(pic('bike'), T)),
      fill('medium', 'To ___ means to clearly state the problem you want to solve.', 'define', ['view', 'practical'], 'The gap needs a verb.', pic('define')),
      mc('medium', '___ hesitate. Trust your abilities.', 'Don’t', ['Aren’t', 'Doesn’t', 'Isn’t'], 'It is an instruction to be brave.', pic('mic')),
      mc('medium', '___ your time and effort.', 'Save', ['Saving', 'To save', 'Saves'], 'An imperative begins with the infinitive.', pic('tidy')),
      mc('medium', 'My grandpa ___ aged 82.', 'died', ['die', 'dies', 'dying'], 'It happened in the past.')
    ] },
  { id: 'E12', lesson: 6, boss: true, concept: 'Boss: a design project from the problem to the improvement (pp 82-83)',
    explain: 'A good review has the problem, the idea, the test, the feedback, and the improvement, with sequence adverbs.',
    variants: [
      boss(order('boss', 'hard', 'Put the parts of the review in order.', ['We want to solve a problem.', 'Our idea is to make a chart.', 'We will test it for a week.', 'If they don’t like it, we can change it.'], 'Follow the points of the Tip.')),
      table('Is it the idea or the test?', ['idea', 'test'], ['Our idea is to make a map.', 'Students will use it for one week.', 'We decided to build a corner.', 'We will test by giving it to a group.'], [0, 1, 0, 1], 'Look for the phrases of the Tip.'),
      boss(mc('hard', 'The feedback says: “Parents need space for their notes.” What should the group do?', 'change the design of the chart', ['print more of the same chart', 'forget about the parents', 'choose a new problem'], 'The group must listen and make it better.', pic('back'))),
      boss(mc('hard', '___ the problem first. ___ judge ideas while you brainstorm.', 'Define … Don’t', ['Defines … Don’t', 'Define … Doesn’t', 'To define … Not'], 'Both sentences are instructions.', pic('define'))),
      boss(build('hard', ['If students', 'like the chart,', 'we will print', 'more charts.'], ['we printed'], 'The first part is in the present, so the result is in the future.', pic('print')))
    ] }
);

window.IDEAS = IDEAS;
})();
