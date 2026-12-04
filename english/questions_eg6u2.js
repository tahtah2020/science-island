/* English · Grade 6 · Term 1 · Unit 2 "Our Nature" · ministry book "English Primary 6", first term 2026/2027 (book pages 20-35)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Caring for Plants (pp 21-23) · 2 How’s the Weather in Your City? + the present continuous (pp 24-26)
            3 The Wonderful Nile River + the /e/ and /ɪ/ sounds (pp 27-30) · 4 Unforgettable Trip to Wadi El Rayan (pp 31-33)
            5 Think and Create: My Egyptian Wildlife Snapshot + Quick Review (pp 34-35)
   Idea letters (one per lesson): F, G, H, I, J.  Boss ideas: F4, G6, H6, I5, J4.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the rule or the text, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a third timed (10-20 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job g6e_u2 on branch images, 3 Dec 2026), english/assets/g6_*.webp; tap pictures plants4, care3, nile3, ei6, rayan4; fig 'photo'.
   Review notes:
   - Listening is not asked from the audio (the book prints no listening text): p 22 ex 4-5 and p 23 ex 9 (Laila and her grandpa).
     Only what the printed pages also say is asked: herbs like basil are used in cooking (p 22 ex 7), Grandpa grows herbs like mint and parsley (p 30 ex 3).
   - Open tasks are not asked: p 21 ex 1, p 23 ex 8 (describe with a partner), p 24 ex 1, p 25 ex 6, p 29 ex 4, p 31 ex 1, p 33 ex 3 (write a story), p 34 (make a fact card).
   - p 22 ex 6 item 2 "care / grow for the plants": care.  p 22 ex 7: oil, water, herbs, grow.
   - p 25 ex 5: "Why are some students doing their homework outdoors?" and "Why do farmers water plants early in the morning?" are not printed as answers;
     they are read from the text (Cairo is warm and sunny; in Aswan it is hot and the sun is very strong). Asked as choices.
   - p 26 ex 2 item 3 "Yes, we’re playing tennis…" is turned into the question "Are you playing tennis at the club with your friends?".
   - p 30: the /e/ and /ɪ/ answers come from the words (pin, gift, hill /ɪ/; desk, net, shelf /e/; window, milk, village; swim, insects, mint /ɪ/; fence /e/).
     Picture 6 of ex 1 (a girl picking apples) has no clear single word, so it is not asked.
   - p 33 ex 2 item 2 "What animals did the students see near the lake?": the story names no animal near the lake (camels were seen on the way), so it is not asked.
   - p 35 ex 2 box: trip, waterfalls, ancient, history (celebrate is the extra word). Ex 3 "What does a good story have?" is answered from the Tip on p 33. */
(function () {
window.CHAPTER = { id: 'eg6u2', title: 'Our Nature' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });

window.IDEAS = [
  /* ---------- Lesson 1 · Caring for Plants (pp 21-23) ---------- */
  { id: 'F1', lesson: 1, concept: 'Words: natural fertilizer, weeds, hibiscus, basil (p 21 ex 2)',
    explain: 'Natural fertilizer helps plants grow. Weeds are wild plants that grow where we do not want them. Hibiscus is a red flower; we make a tasty drink from it. Basil is a green herb.',
    variants: [
      { type: 'tap', diagram: 'plants4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: natural fertilizer.', answer: 'ptFert', hint: 'Dark brown soil in two hands.' },
      { type: 'tap', diagram: 'plants4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: weeds.', answer: 'ptWeeds', hint: 'A wild plant in a crack.' },
      { type: 'tap', diagram: 'plants4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: hibiscus.', answer: 'ptHib', hint: 'Dark red dry flowers.' },
      { type: 'tap', diagram: 'plants4', mode: 'normal', level: 'easy', q: 'Tap: basil.', answer: 'ptBasil', hint: 'A green herb in a pot.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_basil', 'A green plant in a pot'), mode: 'normal', level: 'easy', q: 'What is this?', options: ['basil', 'hibiscus', 'weeds'], answer: 0, hint: 'People use it in cooking.' }
    ] },
  { id: 'F2', lesson: 1, concept: 'Caring for plants: pull out, plant, water; check for insects (p 21 ex 3, p 22 ex 6)',
    explain: 'We pull out the weeds, plant new trees and water the plants. We help Grandpa care for the plants and check for insects on the plants every morning. Pulling out weeds is important because they can be harmful to the plants.',
    variants: [
      { type: 'tap', diagram: 'care3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: pull out.', answer: 'cpPull', hint: 'A hand takes the roots out of the grass.' },
      { type: 'tap', diagram: 'care3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: plant.', answer: 'cpPlant', hint: 'Gloves put a small tree in the soil.' },
      { type: 'tap', diagram: 'care3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: water.', answer: 'cpWater', hint: 'Look for a hose.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'I ___ out the weeds from the garden every morning.', options: ['pull', 'check', 'grow'], answer: 0, hint: 'You take the weeds out with your hand.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We help my grandpa ___ for the plants in his garden.', options: ['care', 'grow', 'pull'], answer: 0, hint: 'to ___ for = to look after.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Every morning, I ___ for insects on the plants.', options: ['check', 'take', 'pull'], answer: 0, hint: 'You look carefully.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_pullout', 'A hand in the grass'), mode: 'normal', level: 'medium', q: 'Why is pulling out weeds important?', options: ['They can be harmful to the plants.', 'They make the garden smell nice.', 'They give the plants water.'], answer: 0, hint: 'Read the example on p 23.' }
    ] },
  { id: 'F3', lesson: 1, concept: 'Complete from the box: oil, grow, herbs, water (p 22 ex 7)',
    explain: 'Since ancient times, people used olives to make oil. My brother and I have a plant; we water it every day. In Egypt, people use herbs like basil in cooking. Farmers grow fruits like guavas and figs.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_olives', 'Olives and a bottle'), mode: 'timed', seconds: 15, level: 'easy', q: 'Since ancient times, people used olives to make ___.', options: ['oil', 'herbs', 'water'], answer: 0, hint: 'Look at the golden bottle.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'My brother and I have a plant. We ___ it every day.', options: ['water', 'oil', 'herbs'], answer: 0, hint: 'Plants need it to live.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'In Egypt, people use ___ like basil in cooking.', options: ['herbs', 'oil', 'weeds'], answer: 0, hint: 'Basil and mint are …' },
      { type: 'fill', fig: 'photo', pic: ph('g6_guava', 'A farmer picking fruit'), mode: 'normal', level: 'medium', q: 'Farmers ___ fruits like guavas and figs.', options: ['grow', 'water', 'oil'], answer: 0, hint: 'Farmers + verb (no -s).' },
      { type: 'multi', fig: 'photo', pic: ph('g6_mint', 'Green leaves in a garden bed'), mode: 'normal', level: 'medium', q: 'Which are herbs? Choose all the correct answers.', options: ['basil', 'mint', 'parsley', 'guava'], answer: [0, 1, 2], hint: 'A guava is a fruit.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_hibiscus', 'Dark red dry flowers in a spoon'), mode: 'normal', level: 'medium', q: 'What do we make from hibiscus?', options: ['a tasty drink', 'oil', 'fertilizer'], answer: 0, hint: 'It is red and we drink it.' }
    ] },
  { id: 'F4', lesson: 1, boss: true, concept: 'Caring for plants: sentences',
    explain: 'I pull out the weeds every morning. We help Grandpa care for the plants. Farmers grow fruits like guavas and figs. People use herbs like basil in cooking.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['I pull out', 'the weeds', 'from the garden', 'every morning.'], extra: ['pulls'], hint: 'I + pull (no -s).' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Farmers', 'grow fruits', 'like guavas', 'and figs.'], extra: ['grows'], hint: 'Farmers = they.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['In Egypt,', 'people use herbs', 'like basil', 'in cooking.'], extra: ['weeds'], hint: 'Basil is a herb.' },
      { type: 'match', mode: 'boss', level: 'hard', q: 'Match the words.', left: ['pull out', 'check for', 'care for', 'make oil from'], right: ['weeds', 'insects', 'the plants', 'olives'], answer: [0, 1, 2, 3], hint: 'Start with "make oil from".' }
    ] },

  /* ---------- Lesson 2 · How’s the Weather in Your City? (pp 24-26) ---------- */
  { id: 'G1', lesson: 2, concept: 'Youssef’s email: the weather in Alexandria, Cairo and Aswan (p 24)',
    explain: 'In Alexandria, it’s windy and rainy; the sky is full of dark clouds, the waves are high, it’s cold and the streets are wet. In Cairo, the weather is warm and sunny; people walk in the streets and children play in the parks. In Aswan, it is hot; the sun is very strong and the sky is clear.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_alex', 'A city by the sea with dark clouds'), mode: 'timed', seconds: 15, level: 'easy', q: 'Look at the picture of Alexandria. What is the weather like?', options: ['windy and rainy', 'warm and sunny', 'hot and clear'], answer: 0, hint: 'Look at the clouds and the umbrella.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_cairo', 'Children in a park on a bright day'), mode: 'timed', seconds: 15, level: 'easy', q: 'Look at the picture of Cairo. What is the weather like?', options: ['warm and sunny', 'windy and rainy', 'cold and dark'], answer: 0, hint: 'Children are playing in the parks.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_aswan', 'People in hats in the shade by a river'), mode: 'normal', level: 'easy', q: 'Look at the picture of Aswan. What is the weather like?', options: ['hot, with a very strong sun', 'windy and rainy', 'cold and cloudy'], answer: 0, hint: 'They wear hats and sunglasses.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The weather is rainy and windy in Cairo.', answer: 1, hint: 'Which city is rainy?' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'It’s cold and the sky is dark in Aswan.', answer: 1, hint: 'Aswan is hot and the sky is clear.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The streets are wet in Alexandria.', answer: 0, hint: 'It is raining there.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Who wrote the email?', options: ['Youssef', 'John', 'Fady'], answer: 0, hint: 'Look at "From:" and the name at the end.' }
    ] },
  { id: 'G2', lesson: 2, concept: 'Weather words: shade, wet, protect, weather, outdoors (p 25 ex 4)',
    explain: 'When it’s hot, people drink water and rest in the shade. The streets are wet because it is raining heavily. We wear hats to protect ourselves from the sun. Some people check the weather before they go outdoors.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'When it’s hot, people drink water and rest in the ___.', options: ['shade', 'street', 'heat', 'dust'], answer: 0, hint: 'A cool place out of the sun.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_wet', 'A street with puddles'), mode: 'timed', seconds: 15, level: 'easy', q: 'The streets are ___ because it is raining heavily.', options: ['wet', 'dry', 'dusty', 'hot'], answer: 0, hint: 'Rain makes things …' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'We wear hats to ___ ourselves from the sun.', options: ['protect', 'heat', 'clean', 'grow'], answer: 0, hint: 'To keep safe.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Some people like to check the ___ before they go outdoors to know if it’s hot or cold.', options: ['weather', 'shops', 'beach', 'plants'], answer: 0, hint: 'Hot, cold, rainy, sunny …' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Outside, not in a building.', answer: 'Outdoors', choices: ['Indoors', 'Shade', 'Weather'], hint: 'In Cairo some students do homework there.' }
    ] },
  { id: 'G3', lesson: 2, concept: 'Read, think and answer: why? (p 25 ex 5)',
    explain: 'In Alexandria people stay indoors because it’s cold and the streets are wet. In Cairo the weather is warm and sunny, so some students do their homework outdoors. In Aswan the sun is very strong, so farmers water their plants early in the morning. Egyptians check the weather to take care of their homes and plants.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Why are people in Alexandria staying indoors?', options: ['because it’s cold and the streets are wet', 'because it’s very hot', 'because the shops are open'], answer: 0, hint: 'Read the Alexandria paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why are some students in Cairo doing their homework outdoors?', options: ['because the weather is warm and sunny', 'because it is raining', 'because the sun is very strong'], answer: 0, hint: 'Read the Cairo paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_earlywater', 'A farmer watering plants'), mode: 'normal', level: 'medium', q: 'Why do farmers in Aswan water their plants early in the morning?', options: ['because later the sun is very strong and it is hot', 'because it rains in the morning', 'because the streets are wet'], answer: 0, hint: 'Read the Aswan paragraph.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'How do people in Aswan protect themselves from the sun? Choose all the correct answers.', options: ['They drink lots of water.', 'They wear hats and sunglasses.', 'They sit in the shade.', 'They stay in the rain.'], answer: [0, 1, 2], hint: 'Read the Aswan paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why are Egyptians checking the weather?', options: ['to help people take care of their homes and plants', 'to close the shops', 'to go to the beach'], answer: 0, hint: 'Read the paragraph before "Write back soon".' }
    ] },
  { id: 'G4', lesson: 2, concept: 'The present continuous: am / is / are + verb-ing (p 26)',
    explain: 'We use the present continuous for actions happening now: am / is / are + verb-ing. Ahmed is playing football now. We are visiting grandma. Negative: subject + am / is / are + not + verb-ing: They are not playing in the garden.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_tennis', 'A boy with a racket'), mode: 'timed', seconds: 15, level: 'easy', q: 'Maged ___ tennis in the club now.', options: ['is playing', 'play', 'are playing'], answer: 0, hint: 'Happening now: am / is / are + verb-ing. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'My friend and I ___ London now.', options: ['are visiting', 'is visiting', 'visits'], answer: 0, hint: 'My friend and I = we. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'I ___ my jacket. It’s hot.', options: ['am not wearing', 'is not wearing', 'not wear'], answer: 0, hint: 'Negative now: am / is / are + not + verb-ing. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'They ___ in the garden.', options: ['are not playing', 'is not playing', 'not playing'], answer: 0, hint: 'Negative now: am / is / are + not + verb-ing. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'In Cairo, children ___ in the parks.', options: ['are playing', 'is playing', 'plays'], answer: 0, hint: 'children = they. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'We use the present continuous for …', options: ['actions happening now', 'habits and routines', 'things that happened last week'], answer: 0, hint: 'Look at the word "now".' }
    ] },
  { id: 'G5', lesson: 2, concept: 'Present continuous questions (p 26 ex 2)',
    explain: 'Question: am / is / are + subject + verb-ing? Are you eating your lunch at the moment? Is Malik watching a football match now? What is he doing now? He is eating lunch.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_eatlunch', 'A boy at a table with a plate'), mode: 'normal', level: 'easy', q: '___ you eating your lunch at the moment?', options: ['Are', 'Is', 'Do'], answer: 0, hint: 'I → am; he / she / it → is; you / we / they → are.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“Malik is watching a football match now.” Make it a question.', options: ['Is Malik watching a football match now?', 'Does Malik watching a football match now?', 'Malik is watching a football match now?'], answer: 0, hint: 'In a question the verb to be comes first. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_dogpark', 'A girl and a small dog in a park'), mode: 'normal', level: 'medium', q: '“She is playing with her dog in the park at the moment.” Make it a question.', options: ['Is she playing with her dog in the park at the moment?', 'Are she playing with her dog in the park at the moment?', 'Does she playing with her dog in the park at the moment?'], answer: 0, hint: 'In a question the verb to be comes first. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'The answer is “Yes, we’re playing tennis at the club with our friends.” What is the question?', options: ['Are you playing tennis at the club with your friends?', 'Is you playing tennis at the club with your friends?', 'Do you playing tennis at the club with your friends?'], answer: 0, hint: 'They answered with we, so the question uses you. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'What ___ he doing now? He is eating lunch.', options: ['is', 'are', 'does'], answer: 0, hint: 'I → am; he / she / it → is; you / we / they → are.' }
    ] },
  { id: 'G6', lesson: 2, boss: true, concept: 'The present continuous: sentences and questions',
    explain: 'Am / is / are + subject + verb-ing? Subject + am / is / are (+ not) + verb-ing.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Make the question.', parts: ['Is', 'Malik', 'watching', 'a football match now?'], extra: ['Does'], hint: 'Is + Malik + verb-ing?' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Make the question.', parts: ['Are', 'you', 'eating', 'your lunch?'], extra: ['Is'], hint: 'Are + you + verb-ing?' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['People', 'are staying', 'indoors', 'because it’s cold.'], extra: ['is staying'], hint: 'People = they → are.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'am, is or are?', poc: 'Sentence', cols: ['am', 'is', 'are'], items: ['I ___ not wearing my jacket.', 'Maged ___ playing tennis.', 'We ___ visiting grandma.', 'She ___ playing with her dog.'], answer: [0, 1, 2, 1], hint: 'I am; one person is; many are.' }
    ] },

  /* ---------- Lesson 3 · The Wonderful Nile River (pp 27-30) ---------- */
  { id: 'H1', lesson: 3, concept: 'Words: kingfisher, crocodile, tilapia (p 28 ex 1)',
    explain: 'A kingfisher is a colorful bird that catches fish. A crocodile is a dangerous animal that lives in the river. Tilapia is a fish that swims in the Nile.',
    variants: [
      { type: 'tap', diagram: 'nile3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: kingfisher.', answer: 'nlKing', hint: 'A blue and orange bird.' },
      { type: 'tap', diagram: 'nile3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: crocodile.', answer: 'nlCroc', hint: 'A big animal on the sand.' },
      { type: 'tap', diagram: 'nile3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: tilapia.', answer: 'nlTil', hint: 'A fish swimming in the river.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which birds can you see near the Nile?', options: ['kingfishers, herons and ducks', 'eagles and owls', 'penguins and parrots'], answer: 0, hint: 'Read the second paragraph.' }
    ] },
  { id: 'H2', lesson: 3, concept: 'The Nile: the longest river in the world (p 28)',
    explain: 'The Nile is the longest river in the world. It is about 6,650 kilometers long. It flows through Egypt from south to north. It goes through the desert and brings life to the country. Big fish like Nile perch and tilapia swim in the water. Crocodiles live in the river too; they are dangerous animals.',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The Nile is the longest river in the world.', answer: 0, hint: 'Read the first sentence.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The Nile flows from north to east.', answer: 1, hint: 'It flows from south to north.' },
      { type: 'tf', fig: 'photo', pic: ph('g6_crocodile', 'A big animal on a river bank'), mode: 'normal', level: 'easy', q: 'Crocodiles live in the Nile.', answer: 0, hint: 'Read the second paragraph.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How long is the Nile River?', options: ['about 6,650 kilometers', 'about 665 kilometers', 'about 66,500 kilometers'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'The Nile ___ through Egypt from south to north.', options: ['flows', 'flow', 'flowing'], answer: 0, hint: 'The Nile = it → verb + s.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Name two fish that live in the Nile. Choose all the correct answers.', options: ['Nile perch', 'tilapia', 'dolphin'], answer: [0, 1], hint: 'A dolphin lives in the sea.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: '___ live in the Nile and they are very dangerous.', options: ['Crocodiles', 'Temples', 'Kingfishers'], answer: 0, hint: 'A dangerous animal.' }
    ] },
  { id: 'H3', lesson: 3, concept: 'Why the Nile is important: good soil, water, boats, temples (p 28)',
    explain: 'In the past, the river flooded and brought good soil. Farmers used this soil to grow food like wheat and vegetables. The Nile provides people and animals with water to drink. People also use the river to travel in boats. The Ancient Egyptians built temples near the river. Today, many people still depend on the Nile for their jobs and food.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_flood', 'Water over green fields'), mode: 'timed', seconds: 15, level: 'easy', q: 'The river ___ every year and brought good soil.', options: ['flooded', 'flows', 'food'], answer: 0, hint: 'A past verb: -ed.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Farmers grow ___ like wheat and vegetables.', options: ['food', 'temples', 'crocodiles'], answer: 0, hint: 'We eat it.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_temple', 'Big old stone columns and a gate'), mode: 'normal', level: 'easy', q: 'In the past, Ancient Egyptians built ___ near the river.', options: ['temples', 'food', 'floods'], answer: 0, hint: 'Big old stone buildings.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'The ___ is very important for our lives.', options: ['Nile', 'desert', 'crocodile'], answer: 0, hint: 'It brings life to Egypt.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'The Nile never flooded in the past.', answer: 1, hint: 'Read the third paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why is the Nile important for farmers?', options: ['It flooded and brought good soil to grow food.', 'It has dangerous crocodiles.', 'It flows from south to north.'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'How does the Nile help people? Choose all the correct answers.', options: ['It gives water to drink.', 'People travel in boats on it.', 'People depend on it for jobs and food.', 'It makes the desert bigger.'], answer: [0, 1, 2], hint: 'The Nile brings life.' }
    ] },
  { id: 'H4', lesson: 3, concept: 'The /e/ sound and the /ɪ/ sound (p 30 ex 1)',
    explain: 'The /e/ sound: open your mouth slightly, tongue low-mid and front, like ten, hen, bed, desk, net, shelf. The short /ɪ/ sound: tongue high, relaxed lips, like sit, bit, in, pin, gift, hill.',
    variants: [
      { type: 'tap', diagram: 'ei6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: desk.', answer: 'eiDesk', hint: 'A table with drawers.' },
      { type: 'tap', diagram: 'ei6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: gift.', answer: 'eiGift', hint: 'A box with a bow.' },
      { type: 'tap', diagram: 'ei6', mode: 'normal', level: 'easy', q: 'Tap: shelf.', answer: 'eiShelf', hint: 'A board on the wall.' },
      { type: 'tap', diagram: 'ei6', mode: 'normal', level: 'easy', q: 'Tap: hill.', answer: 'eiHill', hint: 'Green and round, outside.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_pin', 'A small green thing with a sharp point'), mode: 'normal', level: 'easy', q: '“pin”: which sound is in it?', options: ['/ɪ/', '/e/'], answer: 0, hint: 'Like "sit" and "in".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_bnet', 'A net with a red handle'), mode: 'normal', level: 'medium', q: '“net”: which sound is in it?', options: ['/e/', '/ɪ/'], answer: 0, hint: 'Like "ten" and "hen".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_desk', 'A wooden table with drawers'), mode: 'normal', level: 'medium', q: '“desk”: which sound is in it?', options: ['/e/', '/ɪ/'], answer: 0, hint: 'Like "bed".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_gift', 'A box with a ribbon'), mode: 'normal', level: 'medium', q: '“gift”: which sound is in it?', options: ['/ɪ/', '/e/'], answer: 0, hint: 'Like "bit".' }
    ] },
  { id: 'H5', lesson: 3, concept: 'Find the /ɪ/ words (p 30 ex 2-3)',
    explain: 'window, milk and village have the /ɪ/ sound; shelf, clever, red, bed, fence and desk have /e/. In ex 3: swim /ɪ/, insects /ɪ/, mint /ɪ/, fence /e/.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which word has the /ɪ/ sound?', options: ['milk', 'red', 'bed'], answer: 0, hint: 'Like "sit".' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which word has the /ɪ/ sound?', options: ['window', 'shelf', 'clever'], answer: 0, hint: 'Listen to the first vowel: w-i-n.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which word has the /ɪ/ sound?', options: ['village', 'fence', 'desk'], answer: 0, hint: 'v-i-ll.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_swim', 'A sea turtle in the water'), mode: 'normal', level: 'medium', q: '“Sea turtles swim in the warm Red Sea.” Which sound is in "swim"?', options: ['/ɪ/', '/e/'], answer: 0, hint: 'Like "in".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_fence', 'Red flowers by a white fence'), mode: 'normal', level: 'medium', q: '“Hibiscus flowers grow near the fence.” Which sound is in "fence"?', options: ['/e/', '/ɪ/'], answer: 0, hint: 'Like "ten".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_insects', 'A white bird in the grass'), mode: 'normal', level: 'medium', q: '“The ibis eats small animals like insects and fish.” Which sound is in "insects"?', options: ['/ɪ/', '/e/'], answer: 0, hint: 'Say the first part: in-.' }
    ] },
  { id: 'H6', lesson: 3, boss: true, concept: 'The Nile and the /e/ and /ɪ/ sounds',
    explain: 'The Nile is about 6,650 km long, flows from south to north, flooded and brought good soil. /e/: desk, net, shelf, fence. /ɪ/: pin, gift, hill, milk, window, village, swim, mint.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Sort the words by their sound.', poc: 'Word', cols: ['/e/', '/ɪ/'], items: ['desk', 'pin', 'shelf', 'hill', 'net', 'gift'], answer: [0, 1, 0, 1, 0, 1], hint: 'Say each word slowly.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Sort the words by their sound.', poc: 'Word', cols: ['/e/', '/ɪ/'], items: ['fence', 'mint', 'red', 'milk', 'bed', 'window'], answer: [0, 1, 0, 1, 0, 1], hint: 'Like "ten" or like "sit"?' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['The Nile', 'flows through Egypt', 'from south', 'to north.'], extra: ['flow'], hint: 'The Nile = it → flows.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'True or false?', poc: 'Sentence', cols: ['true', 'false'], items: ['The Nile is about 6,650 km long.', 'The Nile flows from north to south.', 'Ancient Egyptians built temples near the river.', 'Crocodiles are friendly animals.'], answer: [0, 1, 0, 1], hint: 'Read p 28 again.' }
    ] },

  /* ---------- Lesson 4 · Unforgettable Trip to Wadi El Rayan (pp 31-33) ---------- */
  { id: 'I1', lesson: 4, concept: 'Words: waterfall, lake, fossils, skeleton, sand dunes (pp 31-32)',
    explain: 'A waterfall is water falling from a high place. A lake is a large area of water with land all around it. Fossils and skeletons are the old bones of animals that lived long ago. Sand dunes are hills of sand in the desert.',
    variants: [
      { type: 'tap', diagram: 'rayan4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: waterfall.', answer: 'ryFall', hint: 'White water falling down.' },
      { type: 'tap', diagram: 'rayan4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: lake.', answer: 'ryLake', hint: 'Calm blue water.' },
      { type: 'tap', diagram: 'rayan4', mode: 'normal', level: 'easy', q: 'Tap: skeleton.', answer: 'rySkel', hint: 'Long old bones in the sand.' },
      { type: 'tap', diagram: 'rayan4', mode: 'normal', level: 'medium', q: 'Tap: sand dunes.', answer: 'ryDunes', hint: 'Hills of sand and camels.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Not common; very few of them live in the world.', answer: 'Rare', choices: ['Ancient', 'Kind', 'Real'], hint: 'Wadi El Rayan protects ___ animals and plants.' }
    ] },
  { id: 'I2', lesson: 4, concept: 'The trip to Wadi El Rayan (p 31)',
    explain: 'Last Thursday, the school organized a trip to Wadi El Rayan National Park in Fayoum. Miss Salma (the class teacher) and Mr. Ahmed (the science teacher) came with them. They rode the bus for two hours. On the way, they saw green farms, sand dunes and camels. A kind guide named Mr. Tarek showed them the lakes, the waterfalls and the palm trees. Wadi El Rayan is not only beautiful; it also protects rare animals and plants.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Where did the students go on their school trip?', options: ['to Wadi El Rayan National Park in Fayoum', 'to Ras Mohamed in Sinai', 'to Khan El Khalili in Cairo'], answer: 0, hint: 'Read the first sentence.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'When was the trip?', options: ['last Thursday', 'last Friday', 'yesterday'], answer: 0, hint: 'Read the first words of the story.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_bus', 'Children and teachers at a bus'), mode: 'normal', level: 'easy', q: 'How long did they ride the bus?', options: ['for two hours', 'for ten minutes', 'for two days'], answer: 0, hint: 'Read the end of the first paragraph.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What did they see on the way? Choose all the correct answers.', options: ['green farms', 'sand dunes', 'camels', 'the sea'], answer: [0, 1, 2], hint: 'Read "On the way, we saw …".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_guide', 'A man with a cap and a group of children'), mode: 'normal', level: 'medium', q: 'Who showed them the lakes, the waterfalls and the palm trees?', options: ['Mr. Tarek, a kind guide', 'Miss Salma, the class teacher', 'Mr. Ahmed, the science teacher'], answer: 0, hint: 'Read the second paragraph.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Who came with the class? Choose all the correct answers.', options: ['Miss Salma', 'Mr. Ahmed', 'Mr. Tarek'], answer: [0, 1], hint: 'Mr. Tarek was the guide at the park.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Wadi El Rayan is not only beautiful, but it also protects ___ animals and plants.', options: ['rare', 'dangerous', 'ancient'], answer: 0, hint: 'Not common.' }
    ] },
  { id: 'I3', lesson: 4, concept: 'Wadi El-Hitan, the Valley of the Whales, and the lost camera (p 31)',
    explain: 'After lunch, they went to Wadi El-Hitan, the Valley of the Whales. This place was covered by sea. Scientists found the skeletons of ancient whales there. They saw real whale bones in the sand and a fossil museum. The writer wanted to take a picture but the camera wasn’t with him. Mr. Ahmed found it tucked under a wooden bench outside the exhibit.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'What does Wadi El-Hitan mean?', options: ['the Valley of the Whales', 'the Valley of the Kings', 'the Lake of the Fish'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Scientists found the ___ of ancient whales there.', options: ['skeletons', 'waterfalls', 'camels'], answer: 0, hint: 'Old bones.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'Long ago, Wadi El-Hitan was covered by sea.', answer: 0, hint: 'Whales lived there.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What was the problem in the story?', options: ['The writer could not find his camera.', 'The bus broke down.', 'It was raining.'], answer: 0, hint: 'Read the fourth paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_camera', 'A wooden bench in the desert'), mode: 'normal', level: 'medium', q: 'Who found the camera?', options: ['Mr. Ahmed', 'Mr. Tarek', 'Miss Salma'], answer: 0, hint: '"Thankfully, … found it".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where was the camera?', options: ['under a wooden bench outside the exhibit', 'on the bus', 'in the lake'], answer: 0, hint: 'Read the fourth paragraph.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'The trip was full of … Choose all the correct answers.', options: ['nature', 'history', 'fun with friends', 'rain'], answer: [0, 1, 2], hint: 'Read the last sentence.' }
    ] },
  { id: 'I4', lesson: 4, concept: 'Writing a story; skimming (pp 32-33 Tips)',
    explain: 'Skimming a text means reading quickly to get the main idea. Steps for writing a story: tell when and where it takes place, say who is in it, write what happens using first, next and finally, include a problem and a solution, use the past simple, add interesting details, finish with an ending.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Skimming a text means …', options: ['reading quickly to get the main idea', 'reading every word slowly', 'writing a new text'], answer: 0, hint: 'Read the Tip on p 32.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which tense do we use to write a story?', options: ['the past simple', 'the present continuous', 'the present simple'], answer: 0, hint: 'The story happened before: went, saw, found.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Which words show what happens in a story? Choose all the correct answers.', options: ['first', 'next', 'finally', 'because'], answer: [0, 1, 2], hint: 'They show the order.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'In the Wadi El Rayan story, what is the solution?', options: ['Mr. Ahmed found the camera under a bench.', 'They rode the bus for two hours.', 'They saw camels.'], answer: 0, hint: 'The problem was the lost camera.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'In the Wadi El Rayan story, when and where does it take place?', options: ['last Thursday, in Fayoum', 'last week, in Sinai', 'every day, at school'], answer: 0, hint: 'Read the first sentence.' }
    ] },
  { id: 'I5', lesson: 4, boss: true, concept: 'The trip to Wadi El Rayan: sentences',
    explain: 'Last Thursday, our school organized a trip to Wadi El Rayan. A kind guide named Mr. Tarek showed us the lakes. Scientists found the skeletons of ancient whales.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Last Thursday,', 'our school', 'organized a trip', 'to Wadi El Rayan.'], extra: ['organizes'], hint: 'Last Thursday = the past: -ed.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Scientists', 'found', 'the skeletons', 'of ancient whales.'], extra: ['find'], hint: 'It happened in the past.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Mr. Ahmed', 'found the camera', 'under', 'a wooden bench.'], extra: ['finds'], hint: 'A story: past simple.' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'A good story has … Choose all the correct answers.', options: ['when and where it takes place', 'who is in the story', 'a problem and a solution', 'no ending'], answer: [0, 1, 2], hint: 'Read the Tip on p 33.' }
    ] },

  /* ---------- Lesson 5 · Think and Create + Quick Review (pp 34-35) ---------- */
  { id: 'J1', lesson: 5, concept: 'My Egyptian Wildlife Snapshot: a fact card (p 34)',
    explain: 'Choose one animal or plant from Egypt and make a small fact card about it. Find or draw a picture. Write 3 easy facts: where does it live? (desert, sea, river); what is the weather like there? (hot, dry, sunny); one special thing about it (what does it eat? is it dangerous or not?). Make your card, color it and share it with the class.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'Which facts go on the fact card? Choose all the correct answers.', options: ['where it lives', 'what the weather is like there', 'one special thing about it', 'your home address'], answer: [0, 1, 2], hint: 'Read step 3.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How many easy facts do you write on the card?', options: ['3', '1', '10'], answer: 0, hint: 'Count the facts in the steps on p 34.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where does the Nile crocodile live?', options: ['in the river', 'in the sea', 'in the desert'], answer: 0, hint: 'Its name tells you.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the last step?', options: ['Share it with the class.', 'Choose one animal.', 'Write 3 easy facts.'], answer: 0, hint: 'Step 5.' }
    ] },
  { id: 'J2', lesson: 5, concept: 'Quick Review: look and write (p 35 ex 1)',
    explain: 'natural fertilizer, hibiscus, weeds, basil, pull out, plant.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_fertilizer', 'Dark soil in two hands'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is this?', options: ['natural fertilizer', 'hibiscus', 'basil'], answer: 0, hint: 'It helps plants grow.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_weeds', 'A plant in a crack'), mode: 'timed', seconds: 15, level: 'easy', q: 'What are these?', options: ['weeds', 'herbs', 'flowers'], answer: 0, hint: 'We pull them out.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_plant', 'Gloves and a small tree in the soil'), mode: 'normal', level: 'easy', q: 'What is the person doing?', options: ['planting a tree', 'pulling out weeds', 'watering the plants'], answer: 0, hint: 'A young tree goes into the soil.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_water', 'A hose and plants'), mode: 'normal', level: 'easy', q: 'What is the gardener doing?', options: ['watering the plants', 'planting a tree', 'pulling out weeds'], answer: 0, hint: 'Look at the hose.' }
    ] },
  { id: 'J3', lesson: 5, concept: 'Quick Review: complete the story; the Nile (p 35 ex 2-3)',
    explain: 'Last Thursday, our class went on a school trip to Wadi El Rayan in Fayoum. We saw lakes, waterfalls and desert animals. Later, we visited Wadi El-Hitan and saw ancient whale skeletons. The trip was full of learning and fun, and history. The Nile is important for Egypt: it gives water and good soil for food. Kingfishers, herons and ducks live near the Nile.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Last Thursday, our class went on a school ___ to Wadi El Rayan in Fayoum.', options: ['trip', 'history', 'celebrate'], answer: 0, hint: 'A school ___ = a visit with your class.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_waterfall', 'Water falling between lakes'), mode: 'normal', level: 'easy', q: 'We saw lakes, ___, and desert animals.', options: ['waterfalls', 'ancient', 'celebrate'], answer: 0, hint: 'Look at the picture.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We visited Wadi El-Hitan and saw ___ whale skeletons in the sand.', options: ['ancient', 'trip', 'waterfalls'], answer: 0, hint: 'Very, very old.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'The trip was full of learning and fun, and ___.', options: ['history', 'celebrate', 'trip'], answer: 0, hint: 'Things from the past.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Name two kinds of birds you can see near the Nile. Choose all the correct answers.', options: ['kingfishers', 'herons', 'penguins'], answer: [0, 1], hint: 'Penguins live in very cold places.' }
    ] },
  { id: 'J4', lesson: 5, boss: true, concept: 'Unit 2 review: present simple or present continuous',
    explain: 'Present simple (habits): Farmers grow fruits. The Nile flows from south to north. Present continuous (now): People are staying indoors. Maged is playing tennis now.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Habit or happening now?', poc: 'Sentence', cols: ['present simple', 'present continuous'], items: ['Farmers grow fruits like guavas.', 'Maged is playing tennis now.', 'I check for insects every morning.', 'Children are playing in the parks.'], answer: [0, 1, 0, 1], hint: 'am / is / are + -ing = now.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'Every morning, I ___ for insects on the plants.', options: ['check', 'am checking', 'checks'], answer: 0, hint: 'Every morning = a habit.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'Look! The children ___ in the park.', options: ['are playing', 'play', 'plays'], answer: 0, hint: 'Look! = it is happening now.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Some shops', 'are closing', 'early', 'today.'], extra: ['is closing'], hint: 'Some shops = they → are.' }
    ] }
];
})();
