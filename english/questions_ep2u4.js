/* English · Prep 2 · Term 1 · Unit 4 "Art and Expression" · ministry book "English Preparatory 2" (Student's Book), first term 2026/2027 (book pages 59-71)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 A Journey Through Art! (pp 59-60) · 2 Exploring Art: Listen up! + connectors because / so / but / although (pp 61-62)
            3 An article about an Artist: Mahmoud Mokhtar (pp 63-64) · 4 Story Time: The Adventure of the Hidden Island, Chapter One (pp 65-66)
            5 Let's Talk (pp 67-68) · 6 My Performance Review (p 69) + Assessment Corner (p 70); p 71 (My Self-Reflection) is a checklist, not asked.
   Idea letters (one per lesson): T, U, V, W, X, Y (Unit 1 used A-F and S, Unit 2 G-L, Unit 3 M-R).  Boss ideas: T6, U6, V5, W5, X5, Y5.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a fifth timed (12-15 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job ep2u4 on branch images), english/assets/p2a_*.webp; fig 'photo'.
   Review notes:
   - Listening is not asked: Youssef's interview (QR code, p 61 ex 1-3) has no printed text, so the true/false items (ex 3) and the "challenging materials" question (ex 1)
     are not asked. The vocabulary match (ex 2) IS asked: its six definitions are printed.
   - Open tasks are not asked: p 59 ex 1 and ex 7 (opinions, pairs), p 61 "Before you start", p 62 ex 4 (speaking), p 63 ex 1, p 65 ex 1-2, p 66 ex 6 (Critical Thinking),
     p 67 "Before you read", ex 2 question 4, p 68 ex 3 (role-play), p 69 Your Task (email of 90-100 words), p 70 ex 4 (writing).
   - p 59 ex 2 "Where can you see different artworks?": answered from the text (in a gallery). p 63 ex 2 "When did Mahmoud Mokhtar die?": 1934, from the text.
   - p 62 ex 5 and ex 7: the book's answers are not printed; they follow the Connectors Tip box (cause = because, result = so, contrast = but / although)
     and the sense of each sentence. Ex 7 has four sentences and the box has four words, so each word is used once: 1 so, 2 but (or Although), 3 because, 4 Although (or but);
     the two contrast items are asked with the sentence start printed so only one word fits.
   - p 65 ex 3 "What did the friend find one sunny morning?": an old map (from the text).
   - p 66 ex 4 answers: sea, work, drawing, respected (from the text).
   - p 68 ex 4 (dialog gaps): (1) amazing, (2) materials, (3) fabric, (4) original, (5) creativity, (6) deserves, (7) recognition, from the sense of the dialog and the box.
   - p 69 email: only gaps with one clear answer are asked: (3) artist, (6) actress. Gaps (1)/(2) creativity and imagination are interchangeable, (4)/(7) amazing and original
     and (5) star or symbol are ambiguous, so they are not asked as gaps; the facts of the email are asked instead.
   - p 70 section A and B items are asked as printed; section B ex 3 answers (but, so, because, Although) follow the Connectors Tip.
   - The book's photo of the sculpture of Nahdat Misr is not used; no real artwork is drawn (pictures are generic scenes). */
(function () {
window.CHAPTER = { id: 'ep2u4', title: 'Art and Expression' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });
const P = (src, label) => ({ fig: 'photo', pic: ph(src, label) });
const LAB = {
  gallery: 'People walking through a bright gallery with paintings on the walls', sculptor: 'A sculptor shaping a clay figure in a studio',
  boys_sailing: 'Four boys on a small sailing boat holding an old map', boy_sketching: 'A boy sitting on a boat drawing the sea in a notebook',
  shy_boy: 'A shy boy speaking while three friends listen kindly', compass_pack: 'Backpacks, bottles of water, notebooks and a compass on a wooden table',
  guide_tourist: 'A museum guide talking with a boy tourist in front of modern art', modern_sculpt: 'A modern sculpture in a museum hall',
  hungry: 'A boy making a sandwich in the kitchen', tired_bed: 'A tired girl going to bed early', rainy: 'A boy looking out of the window at the rain',
  nervous_stage: 'A nervous girl standing on a school stage before an audience', email_laptop: 'A boy writing an email on a laptop at his desk',
  film_set: 'A film set with a camera and bright lights', theatre: 'A theatre stage with red curtains', painter: 'A painter adding bright colours to a canvas', art_class: 'Children painting together in an art class'
};
const pic = f => P(['p2a_' + f], LAB[f]);
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 }, B = { mode: 'boss' };
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const match = (q, left, right, hint) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => Object.assign({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
const boss = o => Object.assign({}, o, B, { level: 'hard' });

const IDEAS = [];

/* ---------- Lesson 1 · A Journey Through Art! (pp 59-60) ---------- */
IDEAS.push(
  { id: 'T1', lesson: 1, concept: 'Words: artwork, sculpture, special, valuable, original (p 60 ex 5)',
    explain: 'artwork: a piece of creative work. sculpture: an object made by shaping materials like stone or wood. special: more important than usual. valuable: worth a lot of money. original: the first copy of its kind.',
    variants: [
      term('easy', 'A piece of creative work.', 'artwork', ['sculpture', 'gallery', 'original'], 'An artist makes it to show ideas and feelings.', T),
      term('easy', 'An object made by shaping materials like stone or wood.', 'sculpture', ['artwork', 'material', 'special'], 'It can be made of smooth stone or shiny metal.', T),
      fill('easy', 'Something worth a lot of money is ___.', 'valuable', ['original', 'special'], 'Think about a very expensive painting.', T),
      fill('easy', 'Something more important than usual is ___.', 'special', ['valuable', 'original'], 'Each piece shows the artist’s ___ touch.'),
      mc('medium', 'What does “original” mean?', 'the first copy of its kind', ['worth a lot of money', 'more important than usual', 'a piece of creative work'], 'It is not like anything made before.'),
      match('Match the words to their meanings.', ['artwork', 'sculpture', 'special', 'valuable', 'original'],
        ['a piece of creative work', 'an object made by shaping materials like stone, wood, etc.', 'more important than usual', 'worth a lot of money', 'the first copy of its kind'], 'Do the two longest meanings last.')
    ] },
  { id: 'T2', lesson: 1, concept: 'Vocabulary in sentences: amazing, materials, gallery, imagination (p 60 ex 6)',
    explain: '1. The painting is so amazing and colorful. 2. Artists can use different materials in their artwork. 3. We went to the art gallery to see the new paintings. 4. With a little imagination, you can change simple ideas into amazing works of art.',
    variants: [
      fill('easy', 'The painting is so ___ and colorful.', 'amazing', ['gallery', 'materials'], 'It describes how wonderful the painting is.', Object.assign({}, pic('painter'), T)),
      fill('easy', 'Artists can use different ___ in their artwork.', 'materials', ['imagination', 'amazing'], 'Stone and metal are examples.'),
      fill('easy', 'We went to the art ___ to see the new paintings.', 'gallery', ['imagination', 'materials'], 'It is a place where paintings are shown.', Object.assign({}, pic('gallery'), T)),
      fill('medium', 'With a little ___, you can change simple ideas into amazing works of art.', 'imagination', ['gallery', 'materials'], 'It is the power of thinking of new things in your mind.'),
      mc('medium', 'Which word is a place where artworks are shown?', 'gallery', ['material', 'imagination', 'sculpture'], 'You go there to see new paintings.')
    ] },
  { id: 'T3', lesson: 1, concept: 'Reading: A World of Imagination! (p 59 ex 2-3)',
    explain: 'An artwork is anything an artist makes to express their ideas and emotions. There are bright, colorful paintings and amazing sculptures made from different materials like smooth stone or shiny metal. Each piece shows the artist’s special touch. You can see many artworks in a gallery.',
    variants: [
      mc('easy', 'According to the text, an artwork is anything an artist makes to ___.', 'express their ideas and emotions', ['copy famous artists', 'match the colors in a room', 'follow old traditions'], 'Read the first sentence of the text again.'),
      mc('easy', 'Where can you see many different artworks?', 'in a gallery', ['in a kitchen', 'in a bank', 'in a garage'], 'Scan the third paragraph for the place.', T),
      mc('medium', 'Which of the following best describes the main goal of an artwork?', 'To express personal thoughts and feelings', ['To match the colors in a room', 'To follow artistic traditions and styles', 'To copy other famous artists’ works'], 'Artists make art to show what they think and feel.'),
      mc('medium', 'Sculptures can be made from materials like ___.', 'smooth stone or shiny metal', ['water or air', 'only paper', 'only paint'], 'The text gives two materials.'),
      tf('medium', 'True or false? Each piece of art shows the artist’s special touch.', true, 'Look at the end of the first paragraph.')
    ] },
  { id: 'T4', lesson: 1, concept: 'Reading: creativity as a life skill (p 59 ex 2, p 60 ex 4)',
    explain: 'Creativity is not only important for art, it is also a valuable life skill. It helps us solve problems, think in new and original ways, and express ourselves. Creativity can also be a source of joy and personal growth.',
    variants: [
      mc('easy', 'Creativity is a valuable ___.', 'life skill', ['holiday', 'painting', 'gallery'], 'The text says it is useful outside art too.'),
      mc('medium', 'Why is creativity considered an important life skill?', 'It helps us solve problems and express ourselves.', ['It makes paintings cost less.', 'It helps artists copy others.', 'It is only useful in a gallery.'], 'Read the second paragraph, sentence three.'),
      mc('medium', 'What is creativity also a source of?', 'joy and personal growth', ['money and fame', 'fear and worry', 'noise and dust'], 'It is the last thing the paragraph says about creativity.'),
      fill('medium', 'Creativity helps us think in new and ___ ways.', 'original', ['valuable', 'expensive'], 'Not a copy of anything else.'),
      tf('medium', 'True or false? Creativity is important only for art.', false, 'The text says it is “not only” for art.')
    ] },
  { id: 'T5', lesson: 1, concept: 'Reading: places, hidden stories, world language (p 59, p 60 ex 4 and bubbles)',
    explain: 'Some galleries are full of amazing paintings, and there are also lively places with exciting performances. Every artwork has a special message from the artist, like a hidden story or a strong feeling. Art is a world language because it expresses feelings and ideas that everyone can understand without words.',
    variants: [
      mc('easy', 'Besides paintings, what can you see in lively places?', 'exciting performances', ['empty shelves', 'old newspapers', 'plain walls'], 'The text says the places are “lively”.'),
      mc('medium', 'What message does the passage suggest every artwork carries?', 'A hidden story or emotional meaning', ['A copy of the artist’s previous work', 'Instructions on how to make artwork', 'A historical fact or date'], 'Read the last paragraph: what does every artwork have?'),
      mc('medium', 'What can you discover when you look closely at a piece of art?', 'a hidden story or a strong feeling', ['the price of the frame', 'the name of the shop', 'the weather outside'], 'Look at the sentence after “special message”.'),
      mc('medium', 'Why is art considered a world language?', 'It expresses feelings and ideas everyone can understand without words.', ['It uses only English words.', 'It is taught in every school.', 'It is always very expensive.'], 'Read the speech bubble on page 60.', pic('art_class'))
    ] },
  { id: 'T6', lesson: 1, boss: true, concept: 'A Journey Through Art! (Boss)',
    explain: 'An artwork shows the artist’s special touch. Creativity is a valuable life skill that helps us solve problems and think in original ways. Art is a world language because everyone can understand it without words.',
    variants: [
      boss(multi('Which of these does the text say about creativity? Choose all the correct answers.', ['It helps us solve problems.', 'It helps us express ourselves.', 'It can be a source of joy.', 'It is important only for painters.'], [0, 1, 2], 'The text says creativity is “not only important for art”.')),
      boss(table('Is the word a thing, a place or an idea?', ['thing or place', 'idea'], ['gallery', 'imagination', 'sculpture', 'creativity'], [0, 1, 0, 1], 'You can visit a place and touch a thing, but you only think of an idea.')),
      boss(build('hard', ['Creativity', 'helps us', 'think in new', 'and original ways.'], ['copies'], 'It starts with the skill.')),
      boss(fill('hard', 'Every artwork has a special ___ from the artist, like a hidden story or a strong feeling.', 'message', ['material', 'gallery'], 'The artist wants to tell us something.')),
      boss(mc('hard', 'Which sentence uses “valuable” correctly?', 'Creativity is a valuable life skill.', ['The gallery was valuable of paintings.', 'She valuable her paintings.', 'He painted very valuable.'], 'It is an adjective: it describes a noun.'))
    ] }
);

/* ---------- Lesson 2 · Exploring Art: Listen up! (pp 61-62) ---------- */
IDEAS.push(
  { id: 'U1', lesson: 2, concept: 'Words from the interview: colorful, clay, engage with, incredible, interactive, message (p 61 ex 2)',
    explain: 'colorful: made up of many bright or different colors. clay: a material used for making pottery and sculptures. engage with: to take part in something or become involved. incredible: very hard to believe; amazing. interactive: allowing people to take part or respond directly. message: information that you send to or receive from someone.',
    variants: [
      term('easy', 'A material used for making pottery and sculptures.', 'clay', ['message', 'colorful', 'incredible'], 'It is soft and can be shaped with your hands.', T),
      term('easy', 'Made up of many bright or different colors.', 'colorful', ['interactive', 'incredible', 'clay'], 'A painting full of red, blue and yellow is this.', T),
      term('easy', 'Information that you send to or receive from someone.', 'message', ['clay', 'colorful', 'interactive'], 'You can write one in an email.', T),
      mc('medium', 'What does “incredible” mean?', 'very hard to believe; amazing', ['made of many colors', 'allowing people to respond', 'a material for pottery'], 'It is another way to say something is wonderful.'),
      mc('medium', 'What does “engage with” mean?', 'to take part in something or become involved', ['to stay away from something', 'to make something from clay', 'to send an email'], 'Think about joining in an activity.'),
      match('Match the words to their definitions.', ['colorful', 'clay', 'engage with', 'incredible', 'interactive', 'message'],
        ['made up of many bright or different colors', 'a material used for making pottery and sculptures', 'to take part in something or become involved', 'very hard to believe; amazing', 'allowing people to take part or respond directly', 'information that you send to or receive from someone'], 'Match the easiest words first.')
    ] },
  { id: 'U2', lesson: 2, concept: 'Word in use: interactive',
    explain: 'interactive: allowing people to take part or respond directly. An interactive exhibit lets visitors touch it, move it or answer it.',
    variants: [
      mc('medium', 'Which artwork is interactive?', 'One that visitors can touch and change.', ['One that is behind glass.', 'One that is in a locked room.', 'One that nobody can see.'], 'Interactive means people take part.'),
      fill('medium', 'The museum has an ___ exhibit: visitors can add their own colors.', 'interactive', ['incredible', 'colorful'], 'The visitors take part in it directly.'),
      fill('medium', 'The children love to ___ with art by painting and building.', 'engage', ['clay', 'message'], 'They get involved in the activity.')
    ] },
  { id: 'U3', lesson: 2, concept: 'Connectors: because (cause) and so (result) (p 62 Tip, ex 5-6)',
    explain: 'Use connectors to show cause, result or contrast. Cause: because (I didn’t give up because I believed in myself). Result: so (I worked hard, so I improved my skills).',
    variants: [
      fill('easy', 'I was nervous ___ it was my first time on stage.', 'because', ['so', 'although'], 'The second part gives the reason.', Object.assign({}, pic('nervous_stage'), T)),
      fill('easy', 'He showed great effort, ___ the teacher was proud of him.', 'so', ['because', 'but'], 'The teacher’s pride is the result.', T),
      mc('easy', 'I felt tired ___ I went to bed early.', 'so', ['but', 'although', 'because'], 'Going to bed is the result of feeling tired.', pic('tired_bed')),
      mc('medium', 'Omar didn’t study, ___ he failed the test.', 'so', ['because', 'but', 'although'], 'Failing is the result of not studying.'),
      mc('medium', 'Which connector shows a cause?', 'because', ['so', 'but', 'although'], 'It answers the question “why?”.'),
      mc('medium', 'Which connector shows a result?', 'so', ['because', 'but', 'although'], 'It tells you what happened after.')
    ] },
  { id: 'U4', lesson: 2, concept: 'Connectors: but and although (contrast) (p 62 Tip, ex 5-6)',
    explain: 'Contrast: but / although. I was tired, but I kept trying. Although I was tired, I kept trying. I kept trying although I was tired.',
    variants: [
      fill('easy', 'I failed my first test, ___ I didn’t give up.', 'but', ['so', 'because'], 'The two ideas are opposite.', T),
      fill('medium', '___ he was afraid of speaking, he still gave the presentation.', 'Although', ['Because', 'So'], 'It starts the sentence and shows contrast.'),
      fill('medium', 'She got high marks ___ the exam was difficult.', 'although', ['because', 'so'], 'Difficult exams usually give low marks, so this is a surprise.'),
      mc('medium', 'Rahma was smiling ___ she wasn’t feeling well.', 'although', ['so', 'because', 'and'], 'Smiling and not feeling well do not go together.'),
      mc('medium', 'Malik wanted to go out ___ it was raining.', 'although', ['so', 'because', 'and'], 'Rain usually stops you from going out.', pic('rainy')),
      mc('medium', 'Which two connectors show contrast?', 'but and although', ['because and so', 'so and because', 'because and but'], 'Both say “this is a surprise”.')
    ] },
  { id: 'U5', lesson: 2, concept: 'Joining sentences with because, so, but, although (p 62 ex 7)',
    explain: 'I was hungry, so I made a sandwich. Although Basem felt sick, he went to school (or Basem felt sick, but he went to school). Rodayna stayed home because she was unwell. They were nervous, but they behaved quietly (or Although they were nervous, they behaved quietly).',
    variants: [
      mc('easy', 'I was hungry. I made a sandwich. Join the sentences.', 'I was hungry, so I made a sandwich.', ['I was hungry, but I made a sandwich.', 'I was hungry although I made a sandwich.', 'I was hungry because so I made a sandwich.'], 'Making a sandwich is the result.', pic('hungry')),
      mc('medium', 'Rodayna stayed home. She was unwell. Join the sentences.', 'Rodayna stayed home because she was unwell.', ['Rodayna stayed home although she was unwell.', 'Rodayna stayed home so she was unwell.', 'Rodayna stayed home but because she was unwell.'], 'Being unwell is the reason.'),
      build('medium', ['Basem felt sick,', 'but', 'he went to school.'], ['so'], 'The two actions are opposite.'),
      build('medium', ['Although', 'they were nervous,', 'they behaved quietly.'], ['because'], 'The sentence starts with the contrast word.'),
      build('medium', ['I was hungry,', 'so', 'I made a sandwich.'], ['although'], 'The second action is the result of the first.')
    ] },
  { id: 'U6', lesson: 2, boss: true, concept: 'Connectors (Boss)',
    explain: 'because = cause, so = result, but / although = contrast. Although I was tired, I kept trying. I kept trying although I was tired. I worked hard, so I improved my skills.',
    variants: [
      boss(table('Which job does the connector do?', ['cause or result', 'contrast'], ['because', 'so', 'but', 'although'], [0, 0, 1, 1], 'Contrast means “opposite or surprising”.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['I was tired, but I kept trying.', 'Although I was tired, I kept trying.', 'I kept trying although I was tired.', 'I was tired, although I kept trying because.'], [0, 1, 2], 'Check that each connector fits its meaning.')),
      boss(mc('hard', 'Which sentence is correct?', 'Although it was difficult, she finished the painting.', ['Although it was difficult, but she finished the painting.', 'Because it was difficult, but she finished the painting.', 'It was difficult so, she finished the painting.'], 'Do not use two connectors for one idea.')),
      boss(fill('hard', 'He didn’t finish the sculpture ___ he ran out of time.', 'because', ['so', 'although'], 'The second part explains why.')),
      boss(build('hard', ['Although', 'the painting is creative,', 'some people', 'don’t like it.'], ['so'], 'The sentence starts with the contrast word.'))
    ] }
);

/* ---------- Lesson 3 · An article about an Artist (pp 63-64) ---------- */
IDEAS.push(
  { id: 'V1', lesson: 3, concept: 'Words: national, sculptor, participate, recognition, promote (p 64 ex 5)',
    explain: 'The museum held a national art competition. The sculptor used clay to create a statue. Many students participate in the school’s art fair. The artist received recognition for his work. The school organized an exhibition to promote creativity and teamwork.',
    variants: [
      fill('easy', 'The museum held a ___ art competition to celebrate young artists from across the country.', 'national', ['sculptor', 'promote'], 'It is for the whole country.', T),
      fill('easy', 'The ___ used clay to create a statue that showed the life of ordinary people.', 'sculptor', ['recognition', 'participate'], 'A person who makes statues.', T),
      fill('easy', 'Many students ___ in the school’s art fair by painting, drawing and showing their creative projects.', 'participate', ['national', 'promote'], 'The students take part.'),
      fill('medium', 'The artist received ___ for his work after it was displayed in a famous gallery.', 'recognition', ['sculptor', 'national'], 'People noticed and praised his work.'),
      fill('medium', 'The school organized an exhibition to ___ creativity and teamwork among students.', 'promote', ['participate', 'sculptor'], 'It wants to help the ideas grow and be known.'),
      mc('medium', 'What does “participate” mean?', 'take part', ['stay away', 'make a statue', 'win a prize'], 'It is the same as “engage with”.')
    ] },
  { id: 'V2', lesson: 3, concept: 'Reading: Mahmoud Mokhtar — his life (p 63 ex 2, p 64 ex 4)',
    explain: 'Mahmoud Mokhtar (born in 1891) was a very important national artist and one of the famous Egyptian sculptors. He mixed old Egyptian art with new European styles. He learned to sculpt as a child. He later went to art schools in Egypt and Paris. He died in 1934.',
    variants: [
      mc('easy', 'When was Mahmoud Mokhtar born?', '1891', ['1991', '1881', '1189'], 'It is in brackets after his name.', T),
      mc('easy', 'Where did Mahmoud Mokhtar go to art schools?', 'in Egypt and Paris', ['in London and Rome', 'in Berlin and Madrid', 'in Tokyo and Cairo'], 'Read the second paragraph: “He later went to…”.'),
      mc('easy', 'When did Mahmoud Mokhtar die?', '1934', ['1928', '1891', '1991'], 'Scan the text for the last date.', T),
      mc('medium', 'What kind of art did Mokhtar mix together?', 'Ancient Egyptian and modern European art', ['Old Roman and Greek art', 'African and Asian art', 'Only modern European art'], 'Read the first paragraph.'),
      mc('medium', 'When did Mokhtar learn to sculpt?', 'as a child', ['at the age of fifty', 'after he died', 'in a museum in Cairo'], 'It is in the second paragraph.'),
      tf('medium', 'True or false? Mokhtar was one of the famous Egyptian sculptors.', true, 'Read the first paragraph.')
    ] },
  { id: 'V3', lesson: 3, concept: 'Reading: his famous works (p 63, p 64 ex 3-4)',
    explain: 'His most famous work is Nahdat Misr Statue. It shows a woman and a Sphinx, symbolizing Egypt’s history and agriculture. It was put in a public square in Cairo in 1928. His piece, al-Khamaseen, shows a peasant woman battling sandstorms.',
    variants: [
      mc('easy', 'What is Mokhtar’s most famous work?', 'Nahdat Misr Statue', ['al-Khamaseen', 'a museum in Paris', 'an art school'], 'It is in the third paragraph.'),
      mc('medium', 'Where was Nahdat Misr Statue put in 1928?', 'in a public square in Cairo', ['in a school in Paris', 'in a museum in London', 'in a gallery in Aswan'], 'Look for the year 1928.'),
      mc('medium', 'What does al-Khamaseen sculpture show?', 'A woman and a storm', ['His trip to Paris', 'The opening of the art school', 'Meeting a famous singer'], 'It is the last sentence of the fifth paragraph.'),
      mc('medium', 'What does Nahdat Misr Statue show?', 'a woman and a Sphinx', ['a farmer and a horse', 'a king and a boat', 'two children and a tree'], 'Read the third paragraph again.'),
      mc('hard', 'What does Nahdat Misr Statue symbolize?', 'Egypt’s history and agriculture', ['Egypt’s cities and factories', 'Europe’s art and music', 'the school system'], 'It is what the woman and the Sphinx stand for.')
    ] },
  { id: 'V4', lesson: 3, concept: 'Reading: why his art mattered (p 63, p 64 ex 3)',
    explain: 'Mokhtar participated in the art movement, using his art to promote Egyptian identity. He wrote articles to encourage art appreciation. He gained international recognition by exhibiting in Paris. After he died, a museum was opened in Cairo to show his art. He is still known as Egypt’s most famous sculptor.',
    variants: [
      mc('easy', 'Where did Mokhtar exhibit his work to gain international recognition?', 'in Paris', ['in Cairo', 'in Aswan', 'in London'], 'The text says “exhibiting his work in…”.'),
      mc('medium', 'Why was Mokhtar’s art important to Egypt?', 'It promoted Egyptian identity.', ['It copied European artists.', 'It was very cheap.', 'It was hidden from the public.'], 'Read the fourth paragraph.'),
      mc('medium', 'Why did Mokhtar write articles?', 'to encourage art appreciation', ['to sell his statues', 'to learn to sculpt', 'to open a museum'], 'The text says what the articles were meant to do.'),
      mc('medium', 'What was opened in Cairo after he died?', 'a museum to show his art', ['a school for painters', 'a film studio', 'a public square'], 'Look at the last paragraph.'),
      tf('medium', 'True or false? Mokhtar is still known as Egypt’s most famous sculptor.', true, 'Read the last sentence.')
    ] },
  { id: 'V5', lesson: 3, boss: true, concept: 'An article about an Artist (Boss)',
    explain: 'Mahmoud Mokhtar (1891–1934) mixed old Egyptian art with new European styles. His famous works are Nahdat Misr Statue (a woman and a Sphinx, put in a public square in Cairo in 1928) and al-Khamaseen. He promoted Egyptian identity and gained international recognition in Paris.',
    variants: [
      boss(multi('Which sentences about Mokhtar are true? Choose all the correct answers.', ['He was born in 1891.', 'He studied in Egypt and Paris.', 'He mixed Egyptian art with European styles.', 'He died in 1991.'], [0, 1, 2], 'The dates are in the text; check each one.')),
      boss(table('Which work is it?', ['Nahdat Misr Statue', 'al-Khamaseen'], ['It shows a woman and a Sphinx.', 'It shows a peasant woman battling sandstorms.', 'It was put in a public square in Cairo in 1928.', 'It was shown in Paris.'], [0, 1, 0, 1], 'Read the paragraph about his famous works.')),
      boss(build('hard', ['Mokhtar used his art', 'to promote', 'Egyptian identity.'], ['to forget'], 'It begins with the artist’s name.')),
      boss(fill('hard', 'He gained international ___ , exhibiting his work in Paris.', 'recognition', ['participate', 'sculptor'], 'People around the world noticed his work.')),
      boss(mc('hard', 'Which word means “to help something grow and become known”?', 'promote', ['participate', 'sculpt', 'exhibit'], 'The school organized an exhibition to ___ creativity.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Adventure of the Hidden Island (pp 65-66) ---------- */
IDEAS.push(
  { id: 'W1', lesson: 4, concept: 'Words: appreciate, explore, freedom, compass, sketched, shy, thoughts (p 65)',
    explain: 'explore: to travel to find out about a place. freedom: the power to do what you want. compass: a tool that shows direction. appreciate: to enjoy something and understand how good it is. sketched: drew quickly. shy: nervous about speaking to people. thoughts: ideas in your mind.',
    variants: [
      term('easy', 'A tool that shows direction.', 'compass', ['freedom', 'thoughts', 'sketched'], 'The friends packed it with their food and water.', T),
      term('easy', 'To travel to find out about a place.', 'explore', ['appreciate', 'sketch', 'respect'], 'The friends loved to do this.', T),
      fill('easy', 'Malik loved drawing, so he ___ the scenery.', 'sketched', ['appreciated', 'packed'], 'He drew what he saw.'),
      fill('medium', 'Sami was ___, but he felt free to share his ideas.', 'shy', ['brave', 'bossy'], 'He was nervous about speaking before.'),
      mc('medium', 'What does “appreciate” mean?', 'to enjoy something and see how good it is', ['to draw quickly', 'to be afraid of something', 'to find a map'], 'They did it to the beauty of the sea and the birds.'),
      mc('medium', 'What does “freedom” mean?', 'the power to do what you want', ['a tool that shows direction', 'a very old map', 'a small boat'], 'Faris said they had it to explore.')
    ] },
  { id: 'W2', lesson: 4, concept: 'Reading: who and what (p 65 ex 3, p 66 ex 5)',
    explain: 'In a quiet coastal town, four friends — Hany, Faris, Malik and Sami — loved to explore. One sunny morning they found an old map that showed a “Hidden Island” across the sea. Hany, the bravest, said, “Let’s go on an adventure!”',
    variants: [
      mc('easy', 'What did the group of friends find one sunny morning?', 'an old map', ['a boat', 'a compass', 'a treasure box'], 'Read the first paragraph.', Object.assign({}, pic('boys_sailing'), T)),
      mc('easy', 'Who was the bravest friend who suggested going on an adventure?', 'Hany', ['Faris', 'Malik', 'Sami'], 'He is the first friend who speaks after they find the map.', T),
      mc('easy', 'The friends found an old map that showed a “Hidden Island” across the ___.', 'sea', ['mountain', 'forest', 'river'], 'They went there by boat.'),
      mc('medium', 'How many friends are in the story?', 'four', ['two', 'three', 'five'], 'Count the names in the first sentence.'),
      mc('medium', 'Who said, “We have the freedom to explore, but we must respect nature and each other”?', 'Faris', ['Hany', 'Malik', 'Sami'], 'He “added” after Hany.')
    ] },
  { id: 'W3', lesson: 4, concept: 'Reading: the rule and the journey (p 65, p 66 ex 4)',
    explain: 'They packed food, water, a compass and notebooks. They agreed on one rule: “No one is the boss. We work together and listen to everyone’s ideas.” As they sailed, they sang songs and appreciated the beauty of the sea, the birds and the fresh air.',
    variants: [
      mc('easy', 'Before they left, the friends agreed that no one was the boss, and they would ___ together.', 'work', ['argue', 'eat', 'race'], 'Look at the rule in the text.'),
      mc('easy', 'What did they pack?', 'food, water, a compass and notebooks', ['a tent and a radio', 'only food', 'paints and canvases'], 'It is in the sentence that starts with “They packed”.', pic('compass_pack')),
      mc('medium', 'What was their one rule?', 'No one is the boss.', ['The bravest is the boss.', 'The oldest is the boss.', 'Only one person speaks.'], 'They agreed on it before they sailed.'),
      mc('medium', 'What did they do as they sailed?', 'They sang songs and appreciated the beauty.', ['They argued about the map.', 'They slept all day.', 'They went back home.'], 'Read the paragraph that starts “As they sailed”.'),
      tf('medium', 'True or false? They took notebooks to draw what they discovered.', true, 'Check the list of things they packed.')
    ] },
  { id: 'W4', lesson: 4, concept: 'Reading: Malik, Sami and respect (p 65 ex 3, p 66 ex 4-5)',
    explain: 'Malik, who loved drawing, sketched the scenery. Sami, who was shy, felt free to share his ideas for the first time. They were all different, but they respected each other’s thoughts.',
    variants: [
      mc('easy', 'Malik enjoyed ___ the scenery as they sailed to the island.', 'drawing', ['singing', 'eating', 'sleeping'], 'He loved this hobby.', Object.assign({}, pic('boy_sketching'), T)),
      mc('easy', 'Although they were all different, the friends ___ each other’s thoughts.', 'respected', ['ignored', 'criticized', 'forgot'], 'The last sentence of the text tells you.'),
      mc('medium', 'How did Sami feel when he shared his ideas for the first time?', 'He felt free.', ['He felt angry.', 'He felt bored.', 'He felt lost.'], 'Look at the sentence about his ideas for the first time.', pic('shy_boy')),
      mc('medium', 'Which friend was shy?', 'Sami', ['Hany', 'Faris', 'Malik'], 'He shared his ideas for the first time.'),
      mc('medium', 'Which friend loved drawing?', 'Malik', ['Hany', 'Faris', 'Sami'], 'He sketched the scenery.'),
      mc('medium', 'Which connector fits? They were all different, ___ they respected each other.', 'but', ['so', 'because'], 'The two ideas are opposite.')
    ] },
  { id: 'W5', lesson: 4, boss: true, concept: 'The Adventure of the Hidden Island (Boss)',
    explain: 'Four friends — Hany, Faris, Malik and Sami — found an old map of a Hidden Island across the sea. They agreed that no one was the boss, and they respected each other’s thoughts, although they were all different.',
    variants: [
      boss(multi('Which sentences are true about the friends? Choose all the correct answers.', ['They found an old map.', 'They agreed that no one was the boss.', 'They respected each other’s thoughts.', 'Sami never shared his ideas.'], [0, 1, 2], 'Sami felt free to speak.')),
      boss(table('Which friend does the sentence describe?', ['Hany', 'Malik'], ['He was the bravest and suggested the adventure.', 'He sketched the scenery.', 'He said, “Let’s go on an adventure!”', 'He loved drawing.'], [0, 1, 0, 1], 'Look for the name that belongs to each action.')),
      boss(build('hard', ['No one', 'is the boss.', 'We work together', 'and listen to', 'everyone’s ideas.'], ['against'], 'It is the friends’ one rule.')),
      boss(fill('hard', '___ they were all different, the friends respected each other’s thoughts.', 'Although', ['Because', 'So'], 'Different people usually argue; the story is a surprise.')),
      boss(mc('hard', 'Which sentence is correct?', 'Sami was shy, but he shared his ideas.', ['Sami was shy, so but he shared his ideas.', 'Sami was shy because he shared his ideas.', 'Sami was shy although so he shared his ideas.'], 'The two ideas are in contrast.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 67-68) ---------- */
IDEAS.push(
  { id: 'X1', lesson: 5, concept: 'Words: materials, special, creativity, recognition, message, meaningful, perfect (p 67)',
    explain: 'materials: things you make art from. special: very good and unusual. creativity: using imagination to make new things. recognition: attention and praise for your work. meaningful: full of meaning. message: what the artist wants to tell. perfect: without any mistakes.',
    variants: [
      fill('easy', 'Many artists use different ___ to create something original.', 'materials', ['recognition', 'message'], 'Paper and metal are examples.', T),
      fill('easy', 'It looked so ___ — I’ve never seen anything like it.', 'special', ['perfect', 'meaningful'], 'The student could not compare it to anything else.'),
      fill('medium', 'It is a great example of ___.', 'creativity', ['recognition', 'materials'], 'The artist used imagination to express ideas in new ways.'),
      fill('medium', 'Sometimes ___ comes much later, because it can take time for people to connect with an artist’s style.', 'recognition', ['creativity', 'message'], 'It means attention and praise.'),
      fill('medium', 'Even simple art can have a powerful ___.', 'message', ['materials', 'recognition'], 'The artist wants to tell people something.')
    ] },
  { id: 'X2', lesson: 5, concept: 'Reading: the museum dialog (p 67 ex 1)',
    explain: 'A student walked through the modern art section of a museum. He saw one sculpture made from paper and metal. The art teacher said that artists use their imagination to express ideas and emotions in new ways.',
    variants: [
      mc('easy', 'What kind of materials did the artist use to make the special sculpture?', 'paper and metal', ['stone and wood', 'clay and glass', 'plastic and paint'], 'Read the student’s second line.', Object.assign({}, pic('guide_tourist'), T)),
      mc('easy', 'Where is the student?', 'in the modern art section of a museum', ['in a classroom', 'on a boat', 'in a cinema'], 'The first line says where he just walked.'),
      mc('medium', 'Why does the student say the sculpture looked special?', 'He had never seen anything like it.', ['It was very big.', 'It was very cheap.', 'It was made of gold.'], 'Read the line after “paper and metal”.'),
      mc('medium', 'What do artists use to express ideas and emotions in new ways?', 'their imagination', ['their cameras', 'their money', 'their maps'], 'The art teacher asks if the student knows.'),
      tf('medium', 'True or false? The student thinks some of the work might not be famous yet, but it is still beautiful.', true, 'Look at the student’s third speech.')
    ] },
  { id: 'X3', lesson: 5, concept: 'Reading: recognition and simple art (p 67 ex 2)',
    explain: 'Sometimes recognition comes much later because it can take time for people to connect with an artist’s style. Even simple art can have a powerful message. Every piece is original in its own way, even if it isn’t perfect.',
    variants: [
      mc('medium', 'Why doesn’t all art receive recognition immediately?', 'It can take time for people to connect with an artist’s style.', ['Artists never show their work.', 'People do not like art.', 'It is always too expensive.'], 'Read the art teacher’s fourth speech.'),
      mc('medium', 'What does the student believe about simple art?', 'It can have a powerful message.', ['It has no meaning.', 'It is always famous.', 'It is not original.'], 'Read the student’s last speech.'),
      mc('medium', 'What makes art so special, according to the art teacher?', 'Every piece is original in its own way.', ['Every piece is perfect.', 'Every piece is expensive.', 'Every piece is famous.'], 'Read the last line of the dialog.'),
      tf('medium', 'True or false? The art teacher says art must be perfect to be special.', false, 'The text says “even if it isn’t perfect”.'),
      mc('hard', 'What is a good way to keep a conversation interesting, according to the Conversation Tip?', 'Share your opinion and ask what the other person thinks.', ['Speak without stopping.', 'Never ask questions.', 'Only agree with everything.'], 'Look at the example phrase in the tip box.')
    ] },
  { id: 'X4', lesson: 5, concept: 'Target vocabulary: the museum dialog with gaps (p 68 ex 4)',
    explain: 'Tourist: This painting is so amazing. Tour Guide: The artist used different materials like fabric and metal. His work is original. Yes, he used a lot of imagination and creativity. Tourist: He’s not very famous yet, but I think he deserves more recognition.',
    variants: [
      fill('easy', 'Wow! This painting is so ___ . I love its bright colors.', 'amazing', ['fabric', 'deserves'], 'It describes how wonderful the painting is.', T),
      fill('easy', 'The artist used different ___ like fabric and metal.', 'materials', ['original', 'recognition'], 'Things you make art from.'),
      fill('medium', 'The artist used different materials like ___ and metal.', 'fabric', ['creativity', 'amazing'], 'It is soft cloth.'),
      fill('medium', 'The tour guide says his work is ___ .', 'original', ['fabric', 'deserves'], 'It is not a copy of other art.'),
      fill('medium', 'He used a lot of imagination and ___ .', 'creativity', ['fabric', 'recognition'], 'It goes together with imagination.'),
      fill('medium', 'He’s not very famous yet, but I think he ___ more recognition.', 'deserves', ['creativity', 'original'], 'It is a verb: he should get it.'),
      fill('medium', 'He’s not very famous yet, but I think he deserves more ___ .', 'recognition', ['materials', 'amazing'], 'It means attention and praise for his work.')
    ] },
  { id: 'X5', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'In the museum, the student and the art teacher talk about modern art. Artists use different materials to create something original. Recognition can come much later. Even simple art can have a powerful message.',
    variants: [
      boss(multi('Which sentences are true about the museum dialog? Choose all the correct answers.', ['The student saw a sculpture made from paper and metal.', 'The art teacher says artists use imagination to express ideas.', 'The student thinks simple art can have a powerful message.', 'The art teacher says only perfect art is special.'], [0, 1, 2], 'The art teacher says “even if it isn’t perfect”.')),
      boss(table('Who says it?', ['Student', 'Art teacher'], ['I saw one sculpture made from paper and metal.', 'Every piece is original in its own way.', 'I think even simple art can have a powerful message.', 'Recognition comes much later sometimes.'], [0, 1, 0, 1], 'The student describes what he saw; the teacher explains.')),
      boss(build('hard', ['This piece', 'is so special.', 'Do you like', 'this style of art?'], ['hate'], 'It is the example from the Conversation Tip.')),
      boss(fill('hard', 'He’s not very famous yet, but I think he ___ more recognition.', 'deserves', ['deserve', 'deserving'], 'The subject is “he”, so the verb ends in -s.')),
      boss(mc('hard', 'Which sentence is correct?', 'That makes sense.', ['That make sense.', 'That makes senses.', 'That is makes sense.'], 'The subject is “that”, one thing.'))
    ] }
);

/* ---------- Lesson 6 · My Performance Review (pp 69-70) ---------- */
IDEAS.push(
  { id: 'Y1', lesson: 6, concept: 'Target language: the four example sentences (p 69)',
    explain: 'The exam was so easy, so all students succeeded. I didn’t go out because I was studying my lessons. Although Omar is rich, he’s wearing old clothes. It’s too hot, but I’ll spend the day out.',
    variants: [
      fill('easy', 'The exam was so easy, ___ all students succeeded.', 'so', ['because', 'although'], 'Succeeding is the result.', T),
      fill('easy', 'I didn’t go out ___ I was studying my lessons.', 'because', ['so', 'but'], 'Studying is the reason.', T),
      fill('medium', '___ Omar is rich, he’s wearing old clothes.', 'Although', ['Because', 'So'], 'Rich people do not usually wear old clothes: a surprise.'),
      fill('medium', 'It’s too hot, ___ I’ll spend the day out.', 'but', ['so', 'because'], 'The two ideas are opposite.'),
      mc('medium', 'Which connector shows a result?', 'so', ['although', 'but', 'because'], 'Look at the first example sentence.')
    ] },
  { id: 'Y2', lesson: 6, concept: 'The email “Does Art Only Mean Painting?” (p 69)',
    explain: 'Ayman writes to Eyad: “Art is much more than just painting. It is a way to express creativity and imagination. An artist can be a painter, a musician, a writer, or even an actor. In Egypt, one famous movie star is Omar Sharif… Another great star is Amina Rizk, a famous Egyptian actress known for her strong roles in theater and movies.”',
    variants: [
      mc('easy', 'Who writes the email, and who gets it?', 'Ayman writes to Eyad.', ['Eyad writes to Ayman.', 'Omar writes to Amina.', 'Amina writes to Eyad.'], 'Look at the “To” and “From” lines.', pic('email_laptop')),
      mc('easy', 'What is the subject of the email?', 'Does Art Only Mean Painting?', ['My Favorite Movie', 'A Trip to Paris', 'How to Write an Email'], 'It is the line after “Subject”.'),
      fill('medium', 'An ___ can be a painter, a musician, a writer, or even an actor.', 'artist', ['actress', 'symbol'], 'It is the word for a person who creates art.'),
      fill('medium', 'Amina Rizk is a famous Egyptian ___ known for her strong roles in theater and movies.', 'actress', ['artist', 'imagination'], 'A woman who acts.', pic('theatre')),
      mc('medium', 'According to the email, art is ___.', 'much more than just painting', ['only painting', 'only music', 'only acting'], 'Read the first sentence about art.'),
      mc('medium', 'What kind of roles was Amina Rizk known for?', 'strong roles in theater and movies', ['funny roles in cartoons', 'only music roles', 'roles in advertisements'], 'Read the sentence about the second star.', pic('film_set'))
    ] },
  { id: 'Y3', lesson: 6, concept: 'Assessment Corner: vocabulary (p 70 section A)',
    explain: 'The clever students make a plan for the school project. Rodyna can express her thoughts through writing stories. Children have strong imagination to create stories. Their creativity allows them to invent new things.',
    variants: [
      mc('easy', 'The clever students ___ a plan for the school project.', 'make', ['throw', 'point', 'neglect'], 'You do this with a plan.', T),
      mc('easy', 'Rodyna can ___ her thoughts through writing stories.', 'express', ['finish', 'paint', 'damage'], 'Show your ideas and feelings.', T),
      mc('medium', 'Children have strong ___ to create stories.', 'imagination', ['bag', 'pencil', 'picture'], 'It lets you think of things that are not real.'),
      mc('medium', 'Their ___ allows them to invent new things.', 'creativity', ['model', 'routine', 'laziness'], 'It is the power to think in original ways.')
    ] },
  { id: 'Y4', lesson: 6, concept: 'Assessment Corner: adjectives and connectors (p 70 sections B)',
    explain: 'The painting was so amazing that everyone loved it. The gallery was full of creative artwork. She used bright red and blue to make her painting colorful. Connectors: but, so, because, although.',
    variants: [
      mc('easy', 'The painting was so ___ that everyone loved it.', 'amazing', ['boring'], 'Everyone loved it, so it was wonderful.', T),
      mc('easy', 'The gallery was full of ___ artwork.', 'creative', ['heavy'], 'Artwork is made with imagination.', T),
      mc('medium', 'I love how the artist used bright red and blue to make her painting ___ .', 'colorful', ['quiet'], 'Bright red and blue make it full of color.'),
      fill('medium', 'The painting was colorful, ___ it didn’t win the competition.', 'but', ['so', 'because'], 'The two ideas are opposite.'),
      fill('medium', 'She loves drawing, ___ she takes an art class every week.', 'so', ['although', 'but'], 'Taking a class is the result of loving drawing.'),
      fill('medium', 'He didn’t finish the sculpture ___ he ran out of time.', 'because', ['so', 'although'], 'Running out of time is the reason.'),
      fill('medium', '___ the painting is creative, some people don’t like it.', 'Although', ['Because', 'So'], 'The sentence starts with a contrast word.')
    ] },
  { id: 'Y5', lesson: 6, boss: true, concept: 'My Performance Review (Boss)',
    explain: 'In the email, an artist can be a painter, a musician, a writer or an actor. Omar Sharif is a famous Egyptian movie star; Amina Rizk is a famous Egyptian actress. Use because, so, but and although to join ideas.',
    variants: [
      boss(multi('Which are kinds of artists named in the email? Choose all the correct answers.', ['a painter', 'a musician', 'a writer', 'a teacher'], [0, 1, 2], 'The fourth kind is “an actor”, not a teacher.')),
      boss(table('Which connector fits?', ['so', 'although'], ['The exam was easy, ___ all students succeeded.', '___ Omar is rich, he wears old clothes.', 'She worked hard, ___ she improved her skills.', '___ I was tired, I kept trying.'], [0, 1, 0, 1], 'A result uses “so”; a surprise uses “although”.')),
      boss(build('hard', ['Art is', 'much more than', 'just painting.'], ['only'], 'The email starts with this idea.')),
      boss(fill('hard', 'An artist can be a painter, a musician, a writer, or even an ___ .', 'actor', ['actress', 'artwork'], 'It is a person who acts in movies; the word is for a man.')),
      boss(mc('hard', 'Which sentence is correct?', 'Although the painting is creative, some people don’t like it.', ['Although the painting is creative, but some people don’t like it.', 'Because the painting is creative, but some people don’t like it.', 'The painting is creative so, some people don’t like it.'], 'Do not use two connectors together.'))
    ] }
);

window.IDEAS = IDEAS;
})();
