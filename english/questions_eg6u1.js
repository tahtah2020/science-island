/* English · Grade 6 · Term 1 · Unit 1 "Amazing Places in Egypt" · ministry book "English Primary 6", first term 2026/2027 (book pages 7-19)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 A Day in Egypt (pp 8-9) · 2 Ras Mohamed National Park + the present simple (pp 10-13)
            3 Around Egypt + the /er/ sound (pp 14-15) · 4 A Day in My School: an informal email (pp 16-17)
            5 Think and Create: a poster about daily life in a governorate + Quick Review (pp 18-19)
   Idea letters (one per lesson): A, B, C, D, E.  Boss ideas: A4, B8, C6, D5, E4.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the rule or the text, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a third timed (10-20 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job g6e_u1 on branch images, 3 Dec 2026), english/assets/g6_*.webp; tap pictures day6, reef3, vlg6, er6, school4; fig 'photo'.
   Review notes:
   - Listening (p 8 ex 4, p 9 ex 5-6, p 14 ex 3 "Who lives in each village?", p 15 ex 2 as listening) is not asked from the audio: the book prints no listening text.
     The four villages and their governorates are asked from the printed captions of p 14 (Bashandi in the New Valley, Ezbet el Borg in Damietta, Qutur in Gharbia, Shakhlouba in Kafr El Sheikh).
   - Open tasks are not asked: p 8 ex 1, p 14 ex 1 and 5, p 16 ex 1 (your own routine), p 17 ex 6 (write an email), p 18 ex 3 (design a poster), p 19 ex 3 (write about your village).
   - p 15: the /er/ answers come from the words themselves (bear, stare, square, scared, wear, airport; hare, there, pear; Where, nightmare, scared).
   - p 17 ex 5 (what Fady includes in his email) prints no answer; it is read from the email on p 16: addresses, subject, "Hi Mark", body, I'm / That's, "Bye for now", "Fady", I / my.
     He does NOT write a date, a home address or formal words, and he ends with a question ("What about you?").
   - p 18 ex 2 (order of the poster parts) prints no answer; the site asks only what the poster's main header is and what a good poster has (the rating list of p 18).
   - p 13 ex 1 item 5 "Tourists (go / going) diving": go.  p 19 ex 2 item 1 needs two gaps: "What time do you usually go to bed".
   - p 16 "When does Fady leave school?": the email says the school day ends at 1:30 p.m. */
(function () {
window.CHAPTER = { id: 'eg6u1', title: 'Amazing Places in Egypt' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });

window.IDEAS = [
  /* ---------- Lesson 1 · A Day in Egypt (pp 8-9) ---------- */
  { id: 'A1', lesson: 1, concept: 'Things to do in Egypt: buy souvenirs, make furniture, play music, walk to a small museum, visit ancient sites, take photos (p 8)',
    explain: 'In one day in Egypt, people can buy souvenirs, make furniture, play music, walk to a small museum, visit ancient sites and take photos.',
    variants: [
      { type: 'tap', diagram: 'day6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: buy souvenirs.', answer: 'plSouv', hint: 'Look for colorful plates at a market.' },
      { type: 'tap', diagram: 'day6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: make furniture.', answer: 'plFurn', hint: 'Look for a wooden chair and tools.' },
      { type: 'tap', diagram: 'day6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: play music.', answer: 'plMusic', hint: 'Look for a violin.' },
      { type: 'tap', diagram: 'day6', mode: 'normal', level: 'easy', q: 'Tap: walk to a small museum.', answer: 'plMus6', hint: 'Look for old statues in a quiet hall.' },
      { type: 'tap', diagram: 'day6', mode: 'normal', level: 'easy', q: 'Tap: visit ancient sites.', answer: 'plSites', hint: 'Look for very big old stone columns.' },
      { type: 'tap', diagram: 'day6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: take photos.', answer: 'plPhotos', hint: 'Look for a camera.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_furniture', 'A man in a workshop with wood'), mode: 'normal', level: 'easy', q: 'What is he doing?', options: ['He is making furniture.', 'He is playing music.', 'He is buying souvenirs.'], answer: 0, hint: 'Look at the wood in his hands.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_sites', 'A tourist between big stone columns'), mode: 'normal', level: 'easy', q: 'What is the tourist doing?', options: ['visiting ancient sites', 'taking photos', 'making furniture'], answer: 0, hint: 'The columns are very old.' }
    ] },
  { id: 'A2', lesson: 1, concept: 'Complete from the box: visit, make, buy (p 8 ex 3)',
    explain: 'We buy souvenirs from Khan El Khalili. Tourists come to Egypt to visit the ancient sites. Carpenters make furniture in Damietta.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'We ___ souvenirs from Khan El Khalili.', options: ['buy', 'make', 'visit'], answer: 0, hint: 'You pay money for souvenirs.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Tourists come to Egypt to ___ the ancient sites.', options: ['visit', 'buy', 'make'], answer: 0, hint: 'They go to see the old places.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Carpenters ___ furniture in Damietta.', options: ['make', 'visit', 'buy'], answer: 0, hint: 'A carpenter works with wood.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where do carpenters make furniture?', options: ['in Damietta', 'in Khan El Khalili', 'in Aswan'], answer: 0, hint: 'Read sentence 3 of exercise 3.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where do we buy souvenirs?', options: ['from Khan El Khalili', 'from Damietta', 'from the ancient sites'], answer: 0, hint: 'It is a famous old market in Cairo.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A person who makes furniture from wood.', answer: 'Carpenter', choices: ['Tourist', 'Fisherman', 'Farmer'], hint: 'He works in Damietta.' }
    ] },
  { id: 'A3', lesson: 1, concept: 'Verb + word: buy souvenirs, make furniture, play music, walk to a small museum, visit ancient sites, take photos (p 19 ex 1)',
    explain: 'buy souvenirs · make furniture · play music · walk to a small museum · visit ancient sites · take photos.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_photos', 'A boy with a camera'), mode: 'timed', seconds: 15, level: 'easy', q: 'take ___', options: ['photos', 'music', 'furniture'], answer: 0, hint: 'He uses a camera.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_music', 'A girl with a violin'), mode: 'timed', seconds: 15, level: 'easy', q: 'play ___', options: ['music', 'photos', 'souvenirs'], answer: 0, hint: 'You hear it.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_souvenirs', 'A boy at a market stall'), mode: 'normal', level: 'easy', q: 'buy ___', options: ['souvenirs', 'music', 'ancient sites'], answer: 0, hint: 'Small things tourists take home.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_museum', 'A boy in a hall with old statues'), mode: 'normal', level: 'medium', q: 'walk to a small ___', options: ['museum', 'souvenir', 'furniture'], answer: 0, hint: 'A place with old things to see.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the verb to the right word.', left: ['buy', 'make', 'play', 'take'], right: ['souvenirs', 'furniture', 'music', 'photos'], answer: [0, 1, 2, 3], hint: 'Start with "take": you use a camera.' }
    ] },
  { id: 'A4', lesson: 1, boss: true, concept: 'A day in Egypt: sentences',
    explain: 'We buy souvenirs from Khan El Khalili. Tourists come to Egypt to visit the ancient sites. Carpenters make furniture in Damietta.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Carpenters', 'make', 'furniture', 'in Damietta.'], extra: ['makes'], hint: 'Carpenters (many) + make.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['We', 'buy souvenirs', 'from', 'Khan El Khalili.'], extra: ['buys'], hint: 'We + buy (no -s).' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Tourists', 'come to Egypt', 'to visit', 'the ancient sites.'], extra: ['visits'], hint: 'After "to" the verb has no -s.' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'Which phrases are correct? Choose all the correct answers.', options: ['take photos', 'play music', 'make furniture', 'play photos'], answer: [0, 1, 2], hint: 'You take photos, you play music.' }
    ] },

  /* ---------- Lesson 2 · Ras Mohamed National Park (pp 10-13) ---------- */
  { id: 'B1', lesson: 2, concept: 'Words: coral reefs, snorkel, landscape (p 11 ex 1)',
    explain: 'Coral reefs are colorful living rocks under the sea. To snorkel is to swim at the top of the water with a mask and a tube. A landscape is everything you can see in a wide area of land.',
    variants: [
      { type: 'tap', diagram: 'reef3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: coral reefs.', answer: 'rfCoral', hint: 'Colorful rocks and fish under the sea.' },
      { type: 'tap', diagram: 'reef3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: snorkel.', answer: 'rfSnorkel', hint: 'Look for a mask and a tube.' },
      { type: 'tap', diagram: 'reef3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: landscape.', answer: 'rfLand', hint: 'Mountains and land, no sea.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_snorkel', 'A boy in the sea with a mask'), mode: 'normal', level: 'easy', q: 'What is the boy doing?', options: ['He is snorkeling.', 'He is taking photos.', 'He is playing music.'], answer: 0, hint: 'Look at the tube near his mouth.' }
    ] },
  { id: 'B2', lesson: 2, concept: 'Ras Mohamed: where it is and what you see there (p 11)',
    explain: 'Ras Mohamed is a famous national park in the south of Sinai, Egypt. It is known for its beautiful coral reefs, colorful fish and clear blue sea. You can see sea turtles, dolphins and many types of birds. There are also mountains and mangrove trees near the beach.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Ras Mohamed is a famous national park in the ___ of Sinai.', options: ['south', 'north', 'east'], answer: 0, hint: 'Read the first line of the text.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Where is Ras Mohamed National Park?', options: ['in the south of Sinai', 'in the north of Sinai', 'in Aswan', 'in Damietta'], answer: 0, hint: 'Read the first sentence.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Ras Mohamed is known for its … Choose all the correct answers.', options: ['beautiful coral reefs', 'colorful fish', 'clear blue sea', 'tall buildings'], answer: [0, 1, 2], hint: 'Read the first paragraph.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Which animals can you see at Ras Mohamed? Choose all the correct answers.', options: ['sea turtles', 'dolphins', 'many types of birds', 'crocodiles'], answer: [0, 1, 2], hint: 'Read the second paragraph.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_mangrove', 'Green trees in shallow water'), mode: 'normal', level: 'medium', q: 'There are also mountains and ___ trees near the beach.', options: ['mangrove', 'palm', 'olive'], answer: 0, hint: 'These trees grow in sea water.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The nature in Ras Mohamed National Park is amazing.', answer: 0, hint: 'Read the start of the second paragraph.' }
    ] },
  { id: 'B3', lesson: 2, concept: 'A protected area: people must take care of it (p 11)',
    explain: 'Ras Mohamed is a protected area. This means that people must take care of the land, sea and animals. It is important to follow the rules to keep the park clean and safe.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Ras Mohamed is a ___ area, so people must care for it.', options: ['protected', 'dangerous', 'busy'], answer: 0, hint: 'People must take care of it.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'It’s important to keep the park ___.', options: ['clean and safe', 'dirty and busy', 'hot and dry'], answer: 0, hint: 'We follow the rules for this.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What does "a protected area" mean?', options: ['People must take care of the land, sea and animals.', 'Nobody can visit it.', 'It is a dangerous place.'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Ras Mohamed is a dangerous area.', answer: 1, hint: 'It is a protected area.' }
    ] },
  { id: 'B4', lesson: 2, concept: 'Visitors, the Bedouins and peaceful landscapes (p 11)',
    explain: 'People from all over the world visit Ras Mohamed to swim, snorkel and dive. Visitors learn about nature, marine life and how to protect the environment. They also learn about the culture of the local Bedouins who live nearby. Ras Mohamed is a great place for anyone who loves the sea, animals and peaceful landscapes.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What can visitors do at Ras Mohamed? Choose all the correct answers.', options: ['swim', 'snorkel', 'dive', 'make furniture'], answer: [0, 1, 2], hint: 'Read the end of the first paragraph.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Who are the people living near Ras Mohamed?', options: ['the local Bedouins', 'the carpenters of Damietta', 'the fishermen of Aswan'], answer: 0, hint: 'Read the fourth paragraph.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Visitors can learn about the ___ of the local people.', options: ['culture', 'coral reefs', 'landscapes'], answer: 0, hint: 'Their way of life.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_landscape', 'Mountains and a wide plain'), mode: 'normal', level: 'medium', q: 'People enjoy the quiet and beautiful ___ in Ras Mohamed National Park.', options: ['landscapes', 'culture', 'coral reefs'], answer: 0, hint: 'What you see on the land around you.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Ras Mohamed is full of animals, plants, and colorful ___ under its sea.', options: ['coral reefs', 'landscapes', 'culture'], answer: 0, hint: 'They are under the sea.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'All the animals and plants that live in the sea.', answer: 'Marine life', choices: ['Landscape', 'Culture', 'Coral reefs'], hint: 'Think of fish, coral and turtles all together.' }
    ] },
  { id: 'B5', lesson: 2, concept: 'True or false: Ras Mohamed (p 12 ex 3)',
    explain: 'Ras Mohamed is in the south of Sinai. You can see mountains there. Visitors can snorkel and dive in the blue sea. It is a protected area, not a dangerous one. The nature there is amazing.',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Ras Mohamed is in the north of Sinai.', answer: 1, hint: 'North or south? Read the first line.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'You can’t see any mountains in Ras Mohamed National Park.', answer: 1, hint: 'Read about the beach.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Visitors can snorkel and dive in the blue sea in Ras Mohamed.', answer: 0, hint: 'Read the first paragraph.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Visitors learn how to protect the environment.', answer: 0, hint: 'Read the fourth paragraph.' }
    ] },
  { id: 'B6', lesson: 2, concept: 'The present simple: habits and routines; he / she / it + -s (p 13)',
    explain: 'We use the present simple to talk about habits and routines. With he, she, it (one person or thing) the verb takes -s: the park has, she takes, the Red Sea contains. With I, you, we, they (many) no -s: Bedouins live, tourists go.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'The park ___ many kinds of animals and plants.', options: ['has', 'have', 'having'], answer: 0, hint: 'The park = it. The verb "have" changes with he / she / it.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'She always ___ photos of nature.', options: ['takes', 'take', 'taking'], answer: 0, hint: 'She → verb + s.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Bedouins ___ near Ras Mohamed.', options: ['live', 'lives', 'living'], answer: 0, hint: 'Bedouins = they → no -s.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'The Red Sea ___ many colorful fish.', options: ['contains', 'contain', 'containing'], answer: 0, hint: 'The Red Sea = it → verb + s.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Tourists ___ diving and swimming in Ras Mohamed.', options: ['go', 'going', 'goes'], answer: 0, hint: 'Tourists = they → no -s, no -ing.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'People from all over the world ___ Ras Mohamed every year.', options: ['visit', 'visits', 'visiting'], answer: 0, hint: 'People = they.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'We use the present simple to talk about …', options: ['habits and routines', 'things happening now', 'things that happened yesterday'], answer: 0, hint: 'Things we do every day or every year.' }
    ] },
  { id: 'B7', lesson: 2, concept: 'The present simple: do / does, don’t / doesn’t (p 13 ex 2)',
    explain: 'My uncle travels to a different country every year. Do Basil and Nader go to work by car? She doesn’t study in the afternoon. How does Omar get ready for the exam? Does Ayman enjoy diving in the sea?',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'My uncle ___ to a different country every year.', options: ['travels', 'travel', 'traveling'], answer: 0, hint: 'My uncle = he → verb + s.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: '___ Basil and Nader go to work by car?', options: ['Do', 'Does', 'Are'], answer: 0, hint: 'Basil and Nader = they. I / you / we / they → do; he / she / it → does.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'She ___ study in the afternoon.', options: ['doesn’t', 'don’t', 'isn’t'], answer: 0, hint: 'I / you / we / they → don’t; he / she / it → doesn’t.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'How ___ Omar get ready for the exam?', options: ['does', 'do', 'is'], answer: 0, hint: 'Omar = he. I / you / we / they → do; he / she / it → does.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: '___ Ayman enjoy diving in the sea?', options: ['Does', 'Do', 'Is'], answer: 0, hint: 'Ayman = he. I / you / we / they → do; he / she / it → does.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'He ___ always interested in peaceful landscapes.', options: ['is', 'are', 'am'], answer: 0, hint: 'I → am; he / she / it → is; you / we / they → are.' }
    ] },
  { id: 'B8', lesson: 2, boss: true, concept: 'Put the words in order (p 13 ex 3)',
    explain: 'People visit Ras Mohamed every year. Ras Mohamed is a famous National Park. The sea is full of colorful fish. She is always happy and active. Does the park help protect nature?',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['People', 'visit', 'Ras Mohamed', 'every year.'], extra: ['visits'], hint: 'People = they → no -s.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Ras Mohamed', 'is', 'a famous', 'National Park.'], extra: ['are'], hint: 'Start with the name.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['The sea', 'is full', 'of', 'colorful fish.'], extra: ['are'], hint: 'The sea is full of …' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['She', 'is always', 'happy', 'and active.'], extra: ['are'], hint: 'She is always …' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Does', 'the park', 'help', 'protect nature?'], extra: ['helps'], hint: 'After Does the verb has no -s.' }
    ] },

  /* ---------- Lesson 3 · Around Egypt (pp 14-15) ---------- */
  { id: 'C1', lesson: 3, concept: 'Words: accompany, looms, fishing net, dye (p 14 ex 2)',
    explain: 'accompany: to go somewhere with another person. looms: machines for making cloth or carpets. fishing net: a tool made of rope or string used to catch fish. dye: to color cloth or wool using a special liquid.',
    variants: [
      { type: 'tap', diagram: 'vlg6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: a fishing net.', answer: 'vgNet', hint: 'Rope and string on a boat.' },
      { type: 'tap', diagram: 'vlg6', mode: 'normal', level: 'easy', q: 'Tap: a loom.', answer: 'vgLoom', hint: 'A big wooden machine for carpets.' },
      { type: 'tap', diagram: 'vlg6', mode: 'normal', level: 'easy', q: 'Tap: dye.', answer: 'vgDye', hint: 'Look for pots of colored liquid.' },
      { type: 'tap', diagram: 'vlg6', mode: 'normal', level: 'medium', q: 'Tap: accompany.', answer: 'vgWalk', hint: 'Two people go somewhere together.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their definitions.', left: ['accompany', 'looms', 'fishing net', 'dye'], right: ['to go somewhere with another person', 'machines for making cloth or carpets', 'a tool made of rope or string used to catch fish', 'to color cloth or wool using a special liquid'], answer: [0, 1, 2, 3], hint: 'Start with the easy one: a fishing net catches fish.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Machines for making cloth or carpets.', answer: 'Looms', choices: ['Fishing nets', 'Dyes', 'Souvenirs'], hint: 'Hassan’s family weaves wool on them.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'To color cloth or wool using a special liquid.', answer: 'Dye', choices: ['Spin', 'Harvest', 'Accompany'], hint: 'Red, blue or yellow wool.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'To go somewhere with another person.', answer: 'Accompany', choices: ['Visit', 'Harvest', 'Dye'], hint: 'She goes with her grandfather.' }
    ] },
  { id: 'C2', lesson: 3, concept: 'Villages of Egypt and their governorates (p 14 ex 3)',
    explain: 'Bashandi is in the New Valley. Ezbet el Borg is in Damietta. Qutur is in Gharbia. Shakhlouba is in Kafr El Sheikh.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Ezbet el Borg is in ___.', options: ['Damietta', 'the New Valley', 'Gharbia'], answer: 0, hint: 'The fishing boats picture on p 14.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Bashandi is in ___.', options: ['the New Valley', 'Damietta', 'Kafr El Sheikh'], answer: 0, hint: 'An oasis village in the desert.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Qutur is in ___.', options: ['Gharbia', 'Damietta', 'the New Valley'], answer: 0, hint: 'Read the captions on p 14.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Shakhlouba is in ___.', options: ['Kafr El Sheikh', 'Gharbia', 'Damietta'], answer: 0, hint: 'Read the last caption on p 14.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match each village to its governorate.', left: ['Bashandi', 'Ezbet el Borg', 'Qutur', 'Shakhlouba'], right: ['the New Valley', 'Damietta', 'Gharbia', 'Kafr El Sheikh'], answer: [0, 1, 2, 3], hint: 'Ezbet el Borg is by the sea in Damietta.' }
    ] },
  { id: 'C3', lesson: 3, concept: 'Village jobs: fishermen, fishing nets, harvest, spins (p 14 ex 4)',
    explain: 'In Amina’s village, people are fishermen. In Omar’s village, people fish using small fishing nets. Farmers in Salma’s village harvest the crops. Hassan’s family spins wool and weaves it on looms.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_fishermen', 'Two men in a boat with a net'), mode: 'timed', seconds: 15, level: 'easy', q: 'In Amina’s village, people are ___.', options: ['fishermen', 'harvest', 'spins'], answer: 0, hint: 'After "are" we need people.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'In Omar’s village, people fish using small ___.', options: ['fishing nets', 'fishermen', 'looms'], answer: 0, hint: 'A tool to catch fish.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_harvest', 'Farmers in a wheat field'), mode: 'normal', level: 'easy', q: 'Farmers in Salma’s village ___ the crops.', options: ['harvest', 'spins', 'fishermen'], answer: 0, hint: 'Farmers + verb (no -s).' },
      { type: 'fill', fig: 'photo', pic: ph('g6_loom', 'A woman at a big wooden machine'), mode: 'normal', level: 'medium', q: 'Hassan’s family ___ wool and weaves it on looms.', options: ['spins', 'harvest', 'fishermen'], answer: 0, hint: 'His family = it → verb + s.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What does Hassan’s family weave the wool on?', options: ['on looms', 'on fishing nets', 'on boats'], answer: 0, hint: 'Machines for making cloth or carpets.' }
    ] },
  { id: 'C4', lesson: 3, concept: 'The /er/ sound: bear, stare, square, scared, wear, airport (p 15 ex 1)',
    explain: 'To say the /er/ sound, open your mouth slightly, say "eh", then add the /r/ sound. It is one sound, like in "wear" or "stare". It can be written ear (bear, wear), are (stare, square, scared) or air (airport).',
    variants: [
      { type: 'tap', diagram: 'er6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: bear.', answer: 'erBear', hint: 'A big brown animal.' },
      { type: 'tap', diagram: 'er6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: airport.', answer: 'erAir', hint: 'Look for a plane.' },
      { type: 'tap', diagram: 'er6', mode: 'normal', level: 'easy', q: 'Tap: scared.', answer: 'erScared', hint: 'His hands are up and his mouth is open.' },
      { type: 'tap', diagram: 'er6', mode: 'normal', level: 'medium', q: 'Tap: square.', answer: 'erSquare', hint: 'A big open place in a city.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_bear', 'A big brown animal on the grass'), mode: 'normal', level: 'easy', q: 'Complete the word: b___', options: ['ear', 'ar', 'ir'], answer: 0, hint: 'It sounds like "wear".' },
      { type: 'fill', fig: 'photo', pic: ph('g6_airport', 'A plane and a tower'), mode: 'normal', level: 'medium', q: 'Complete the word: ___port', options: ['air', 'ear', 'are'], answer: 0, hint: 'Planes fly in the ___.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_square', 'A big open place at night'), mode: 'normal', level: 'medium', q: 'Complete the word: squ___', options: ['are', 'air', 'ear'], answer: 0, hint: 'It rhymes with "stare".' },
      { type: 'fill', fig: 'photo', pic: ph('g6_scared', 'A boy with his hands up'), mode: 'normal', level: 'medium', q: 'Complete the word: sc___d', options: ['are', 'air', 'ear'], answer: 0, hint: 'It rhymes with "stared".' }
    ] },
  { id: 'C5', lesson: 3, concept: 'Which word has the /er/ sound? (p 15 ex 2-3)',
    explain: 'hare, there and pear end with the /er/ sound; ladder, hammer, here, near, purse and nurse do not. In "Where did your aunt go last week?" the /er/ word is Where. In "I had a nightmare last night that scared me." the /er/ words are nightmare and scared.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which word ends with the /er/ sound, like in bear?', options: ['hare', 'ladder', 'hammer'], answer: 0, hint: 'It rhymes with "wear".' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which word ends with the /er/ sound, like in bear?', options: ['there', 'here', 'near'], answer: 0, hint: 'It rhymes with "where".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which word ends with the /er/ sound, like in bear?', options: ['pear', 'purse', 'nurse'], answer: 0, hint: 'It is a fruit.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“Where did your aunt go last week?” Which word has the /er/ sound, like in bear?', options: ['Where', 'aunt', 'week'], answer: 0, hint: 'A question word.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: '“I had a nightmare last night that scared me.” Which words have the /er/ sound, like in bear? Choose all the correct answers.', options: ['nightmare', 'scared', 'night', 'had'], answer: [0, 1], hint: 'Look for -are.' }
    ] },
  { id: 'C6', lesson: 3, boss: true, concept: 'Around Egypt: words and the /er/ sound',
    explain: 'Words with /er/: bear, stare, square, scared, wear, airport, hare, there, pear, where, nightmare. accompany, looms, fishing net, dye.',
    variants: [
      { type: 'multi', mode: 'boss', level: 'hard', q: 'Which words have the /er/ sound, like in bear? Choose all the correct answers.', options: ['wear', 'stare', 'airport', 'near'], answer: [0, 1, 2], hint: '"near" sounds like "here".' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'Which words have the /er/ sound, like in bear? Choose all the correct answers.', options: ['square', 'there', 'pear', 'nurse'], answer: [0, 1, 2], hint: '"nurse" sounds like "purse".' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Does the word have the /er/ sound, like in bear?', poc: 'Word', cols: ['/er/', 'not /er/'], items: ['bear', 'here', 'scared', 'hammer'], answer: [0, 1, 0, 1], hint: 'Say each word slowly: "eh" + r.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Hassan’s family', 'spins wool', 'and weaves it', 'on looms.'], extra: ['spin'], hint: 'His family = it → spins.' }
    ] },

  /* ---------- Lesson 4 · A Day in My School (pp 16-17) ---------- */
  { id: 'D1', lesson: 4, concept: 'School routine: take out books, salute the flag, pack schoolbag, play in the playground (p 16 ex 1)',
    explain: 'At school we take out books, salute the flag, pack our schoolbag and play in the playground.',
    variants: [
      { type: 'tap', diagram: 'school4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: salute the flag.', answer: 'scFlag', hint: 'Children stand in a line by the flag.' },
      { type: 'tap', diagram: 'school4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: take out books.', answer: 'scBooks', hint: 'Children at their desks with books.' },
      { type: 'tap', diagram: 'school4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: pack schoolbag.', answer: 'scPack', hint: 'She puts a notebook in her bag.' },
      { type: 'tap', diagram: 'school4', mode: 'normal', level: 'easy', q: 'Tap: play in the playground.', answer: 'scPlay', hint: 'Boys running outside.' }
    ] },
  { id: 'D2', lesson: 4, concept: 'Fady’s email: his typical day at school (p 16)',
    explain: 'Fady wakes up around 6:30 a.m. and has a quick breakfast: bread, cheese and fruit. The school day begins at 7:30: standing in line, saluting the flag and singing the national anthem. The first subject is usually Arabic. At around 10:15 there is a short break: he eats a sandwich, plays, chats and laughs. His favorite subject is P.E. The school day ends at 1:30 p.m. He feels a bit tired but happy. At home he eats lunch, rests and does his homework.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'In the morning, students sing the national ___.', options: ['anthem', 'song', 'poem', 'line'], answer: 0, hint: 'They sing it after saluting the flag.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Fady’s first subject is usually ___.', options: ['Arabic', 'English', 'math', 'science'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_break', 'A boy with a sandwich and two friends'), mode: 'normal', level: 'easy', q: 'At 10:15, students have a short ___.', options: ['break', 'lesson', 'class', 'walk'], answer: 0, hint: 'They eat and play.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Fady usually feels a bit ___ after school.', options: ['tired', 'relaxed', 'quiet', 'worried'], answer: 0, hint: 'Read the sixth paragraph.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'When does Fady leave school?', options: ['at 1:30 p.m.', 'at 7:30 a.m.', 'at 10:15 a.m.', 'at 6:30 a.m.'], answer: 0, hint: 'When does the school day end?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What time does Fady wake up?', options: ['around 6:30 a.m.', 'at 7:30 a.m.', 'at 10:15 a.m.'], answer: 0, hint: '"My day starts early."' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What does Fady usually have for breakfast? Choose all the correct answers.', options: ['bread', 'cheese', 'fruit', 'rice'], answer: [0, 1, 2], hint: 'Read the second paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is Fady’s favorite subject?', options: ['P.E.', 'computer', 'Arabic', 'math'], answer: 0, hint: '"However, my favorite subject is …"' },
      { type: 'mc', fig: 'photo', pic: ph('g6_computer', 'Children at computers in a classroom'), mode: 'normal', level: 'medium', q: 'What does Fady enjoy learning in class?', options: ['how to use the computer', 'how to make furniture', 'how to play music'], answer: 0, hint: 'Read the fifth paragraph.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'After school, Fady goes home, eats lunch, rests a little and then does his homework.', answer: 0, hint: 'Read the sixth paragraph.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A word in the email that means "a bit difficult".', answer: 'Tricky', choices: ['Typical', 'Tired', 'Quick'], hint: '"Some topics are a bit …"' }
    ] },
  { id: 'D3', lesson: 4, concept: 'Informal and formal words: Hi / Hello, typical / normal, chat / talk, try my best / work hard (p 17 ex 4)',
    explain: 'You can send an informal email to a friend or someone you know very well. Informal → formal: Hi → Hello, typical → normal, chat → talk, try my best → work hard.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Hi = ___', options: ['Hello', 'talk', 'normal'], answer: 0, hint: 'A greeting.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'chat = ___', options: ['talk', 'work hard', 'normal'], answer: 0, hint: 'Friends do it at break.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'typical = ___', options: ['normal', 'tricky', 'talk'], answer: 0, hint: '"a typical day" = a usual day.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'try my best = ___', options: ['work hard', 'talk', 'Hello'], answer: 0, hint: 'You do everything you can.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the informal words to their formal meaning.', left: ['Hi', 'typical', 'chat', 'try my best'], right: ['Hello', 'normal', 'talk', 'work hard'], answer: [0, 1, 2, 3], hint: 'Start with the greeting.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Who do we send an informal email to?', options: ['a friend or someone we know very well', 'a company we don’t know', 'the head of a ministry'], answer: 0, hint: 'Fady writes to his friend Mark.' }
    ] },
  { id: 'D4', lesson: 4, concept: 'What Fady’s informal email includes (p 17 ex 5, read from the email)',
    explain: 'Fady’s email has the receiver’s and the sender’s email addresses, a subject, an informal greeting (Hi Mark), the main body with details, contractions (I’m, That’s), first-person words (I, my), a friendly closing (Bye for now) and his name. It has no date, no home address and no formal words, and it ends with a question: "What about you?"',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What is the informal greeting in Fady’s email?', options: ['Hi Mark,', 'Bye for now,', 'Daily School Life in Egypt'], answer: 0, hint: 'It is at the start of the email.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What is the subject of Fady’s email?', options: ['Daily School Life in Egypt', 'Hi Mark', 'mark@gmail.com'], answer: 0, hint: 'Look at the line "Subject:".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which closing does Fady use?', options: ['Bye for now,', 'Hello,', 'Dear Sir,'], answer: 0, hint: 'It is just before his name.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Fady writes his home address in the email.', answer: 1, hint: 'Look again: there are only email addresses.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Fady uses contractions like "I’m" and "That’s".', answer: 0, hint: 'Read the first and the last lines.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Fady ends his email without a question.', answer: 1, hint: 'Read the line before "Bye for now".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which tense do we use to talk about a routine or a typical day?', options: ['the present simple', 'the present continuous', 'the past simple'], answer: 0, hint: 'Read the Tip on p 17.' }
    ] },
  { id: 'D5', lesson: 4, boss: true, concept: 'An informal email about a school day',
    explain: 'An informal email: email addresses, a subject, an informal greeting, the main body in the present simple, contractions, a friendly closing and your name.',
    variants: [
      { type: 'multi', mode: 'boss', level: 'hard', q: 'What does Fady include in his informal email? Choose all the correct answers.', options: ['the receiver’s email address', 'an informal greeting', 'closing in a friendly tone', 'the email’s sending date'], answer: [0, 1, 2], hint: 'Look at the top of the email: is there a date?' },
      { type: 'multi', mode: 'boss', level: 'hard', q: 'What does Fady include in his informal email? Choose all the correct answers.', options: ['the sender’s signature', 'the main body with details', 'the subject of the email', 'formal words and expressions'], answer: [0, 1, 2], hint: 'He writes to a friend.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['The school day', 'begins', 'at 7:30.'], extra: ['begin'], hint: 'The school day = it → begins.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Our first subject', 'is usually', 'Arabic.'], extra: ['are'], hint: 'Subject + is usually …' }
    ] },

  /* ---------- Lesson 5 · Think and Create + Quick Review (pp 18-19) ---------- */
  { id: 'E1', lesson: 5, concept: 'The poster: daily life in Beni Suef (p 18)',
    explain: 'Explore the Daily Life in Beni Suef: People wake up early, clean the house and prepare breakfast. Many people work on farms; they grow cotton, beans and vegetables. Some people work in factories; they make cement and clothes. At noon, families eat lunch together: rice, bread and vegetables.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'What is the main header of the poster?', options: ['Explore the Daily Life in Beni Suef', 'At noon, families eat lunch together.', 'Many people work on farms.'], answer: 0, hint: 'The big title at the top.' },
      { type: 'multi', fig: 'photo', pic: ph('g6_cotton', 'People picking white plants in a field'), mode: 'normal', level: 'easy', q: 'What do farmers in Beni Suef grow? Choose all the correct answers.', options: ['cotton', 'beans', 'vegetables', 'cement'], answer: [0, 1, 2], hint: 'Picture 2 of the poster.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_factory', 'Workers in yellow hats in a factory'), mode: 'normal', level: 'easy', q: 'What do people make in the factories of Beni Suef?', options: ['cement and clothes', 'furniture', 'souvenirs'], answer: 0, hint: 'Picture 3 of the poster.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'At noon, families eat ___ together.', options: ['lunch', 'breakfast', 'dinner'], answer: 0, hint: 'Noon = the middle of the day.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'People wake up early, clean the house and ___ breakfast.', options: ['prepare', 'prepares', 'preparing'], answer: 0, hint: 'People = they → no -s.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'A good poster has … Choose all the correct answers.', options: ['a clear and attractive title', 'detailed sentences', 'expressive pictures or drawings', 'no pictures at all'], answer: [0, 1, 2], hint: 'Read "Rate your poster".' }
    ] },
  { id: 'E2', lesson: 5, concept: 'Quick Review: the present simple of visit, do, not like, play, go, read, cook (p 19 ex 2)',
    explain: 'What time do you usually go to bed on school nights? We visit the library every Friday to borrow books. My sister plays volleyball with her school team. Ahmed doesn’t like vegetables, but he eats fruit. Their grandmother always cooks dinner for the whole family. Do they read the newspaper every morning?',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'We ___ the library every Friday to borrow books.', options: ['visit', 'visits', 'visiting'], answer: 0, hint: 'We → no -s.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'My sister ___ volleyball with her school team.', options: ['plays', 'play', 'playing'], answer: 0, hint: 'My sister = she → verb + s.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Their grandmother always ___ dinner for the whole family.', options: ['cooks', 'cook', 'cooking'], answer: 0, hint: 'Grandmother = she → verb + s.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Ahmed ___ vegetables, but he eats fruit.', options: ['doesn’t like', 'don’t like', 'not like'], answer: 0, hint: 'Ahmed = he. I / you / we / they → don’t; he / she / it → doesn’t.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Do they ___ the newspaper every morning?', options: ['read', 'reads', 'reading'], answer: 0, hint: 'After Do the verb has no -s.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'What time ___ you usually go to bed on school nights?', options: ['do', 'does', 'are'], answer: 0, hint: 'I / you / we / they → do; he / she / it → does.' }
    ] },
  { id: 'E3', lesson: 5, concept: 'Daily life words in the unit (review)',
    explain: 'buy souvenirs, make furniture, play music, take photos, coral reefs, snorkel, landscape, fishermen, harvest, loom, salute the flag, national anthem.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_flag', 'Children standing in a line in a school yard'), mode: 'normal', level: 'easy', q: 'Which sentence matches the picture?', options: ['The students salute the flag.', 'The students pack their schoolbags.', 'The students take out their books.'], answer: 0, hint: 'Look at their hands.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_lunch', 'A family at a table with food'), mode: 'normal', level: 'easy', q: 'Which sentence matches the picture?', options: ['The family eats lunch together.', 'The family works in a factory.', 'The family grows cotton.'], answer: 0, hint: 'Look at the table.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_coral', 'Colorful rocks and fish under water'), mode: 'normal', level: 'medium', q: 'Which words match the picture?', options: ['coral reefs', 'landscape', 'fishing net'], answer: 0, hint: 'It is under the sea.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_tired', 'A boy yawning at a door with his bag'), mode: 'normal', level: 'medium', q: 'Which sentence matches the picture?', options: ['He feels a bit tired after school.', 'He wakes up at 6:30 a.m.', 'He plays in the playground.'], answer: 0, hint: 'Look at his face.' }
    ] },
  { id: 'E4', lesson: 5, boss: true, concept: 'Unit 1 review: the present simple',
    explain: 'Present simple: I / you / we / they + verb; he / she / it + verb-s. Questions: Do / Does + subject + verb? Negative: don’t / doesn’t + verb.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Do they', 'read', 'the newspaper', 'every morning?'], extra: ['reads'], hint: 'After Do the verb has no -s.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Ahmed', 'doesn’t like', 'vegetables,', 'but he eats fruit.'], extra: ['don’t like'], hint: 'Ahmed = he → doesn’t.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Many people', 'work', 'on farms.'], extra: ['works'], hint: 'Many people = they.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Is the verb correct?', poc: 'Sentence', cols: ['correct', 'wrong'], items: ['She takes photos of nature.', 'Bedouins lives near Ras Mohamed.', 'The park has many plants.', 'My uncle travel every year.'], answer: [0, 1, 0, 1], hint: 'he / she / it → -s; they → no -s.' }
    ] }
];
})();
