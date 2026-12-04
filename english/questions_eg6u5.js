/* English · Grade 6 · Term 1 · Unit 5 "Made in Egypt" · ministry book "English Primary 6", first term 2026/2027 (book pages 69-83)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 A Trip Through Time (pp 70-72) · 2 A Dream Comes True + past simple (pp 73-75)
            3 The Bundle of Sticks + pronunciation of -ed /t/ /d/ /ɪd/ (pp 76-78) · 4 Egypt Goes Green (pp 79-80)
            5 Think and Create: a display board + Quick Review (pp 81-82)
   Idea letters (one per lesson, running on from Units 1-4): V, W, X, Y, Z (Z1-Z9; Unit 6 uses Z11 and up).  Boss ideas: V6, W7, X6, Y4, Z5.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the rule or the text, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a third timed (10-20 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job g6e_u56 on branch images), english/assets/g6_*.webp; tap pictures trv8, verb4; fig 'photo'.
   Review notes:
   - Listening IS asked: the book prints the audio scripts on p 105 (The Grand Egyptian Museum, p 71 ex 4-5) and p 106 (The Bundle of Sticks, p 77 ex 4-7).
   - p 70 ex 1 (where is Tutankhamun’s mask?) is not asked: no printed answer.
   - p 74 ex 5 blank 2 ("From the ___, people can see …") is skipped: the only box word left is "center", which does not fit (book slip).
   - p 74 ex 6-1 "When did the government start building Al Galala?" → 2015 is read from "a national plan devised in 2015" (derived).
   - p 74 ex 4-1: False — the city is near Ain Sokhna, on the Red Sea (p 74 ex 5 says "near the Red Sea").
   - p 75 ex 8-5 has a book slip "(finished)": asked as "Did you ___ the report?" → finish.
   - p 81 ex 2: the order title → picture → paragraph is derived from how a display board is built (title at the top).
   - Open tasks are not asked: p 72 ex 9, p 74 ex 7, p 77 ex 7-3, p 79 ex 1 (agree/disagree), p 80 ex 6, p 81 ex 3, p 82 ex 4.
   - Glossary words of "Made in Egypt" and "Writing" (pp 108-109: fact, opinion, reason, factory, produce) are asked in lesson 4. */
(function () {
window.CHAPTER = { id: 'eg6u5', title: 'Made in Egypt' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });

window.IDEAS = [
  /* ---------- Lesson 1 · A Trip Through Time (pp 70-72) ---------- */
  { id: 'V1', lesson: 1, concept: 'Travel words: passport, luggage, souvenir, brochure, exhibition, travel plan, information desk, guided tour (p 70)',
    explain: 'passport, luggage, souvenir, brochure, exhibition, travel plan, information desk, guided tour.',
    variants: [
      { type: 'tap', diagram: 'trv8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: luggage.', answer: 't5Lugg', hint: 'Bags you take on a trip.' },
      { type: 'tap', diagram: 'trv8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: passport.', answer: 't5Pass', hint: 'A small book you need to travel to another country.' },
      { type: 'tap', diagram: 'trv8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: souvenir.', answer: 't5Souv', hint: 'Something you buy to remember a trip.' },
      { type: 'tap', diagram: 'trv8', mode: 'normal', level: 'easy', q: 'Tap: brochure.', answer: 't5Broch', hint: 'A small paper with pictures of places.' },
      { type: 'tap', diagram: 'trv8', mode: 'normal', level: 'easy', q: 'Tap: travel plan.', answer: 't5Plan', hint: 'A map in her hands.' },
      { type: 'tap', diagram: 'trv8', mode: 'normal', level: 'medium', q: 'Tap: exhibition.', answer: 't5Exhib', hint: 'A room with glass cases of old things.' },
      { type: 'tap', diagram: 'trv8', mode: 'normal', level: 'medium', q: 'Tap: information desk.', answer: 't5Desk', hint: 'A place where visitors ask for help.' },
      { type: 'tap', diagram: 'trv8', mode: 'normal', level: 'medium', q: 'Tap: guided tour.', answer: 't5Tour', hint: 'A man leads a group of tourists.' }
    ] },
  { id: 'V2', lesson: 1, concept: 'Travel verbs: fly, pack, book, board (p 70 ex 3)',
    explain: 'Hello! I’d like to book a hotel room, please. They will fly to Aswan next year. Do you have the ticket to board the plane? Let’s pack our clothes in these suitcases.',
    variants: [
      { type: 'tap', diagram: 'verb4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: fly.', answer: 'v5Fly', hint: 'A plane in the sky.' },
      { type: 'tap', diagram: 'verb4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: pack.', answer: 'v5Pack', hint: 'Clothes go into a suitcase.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_booking', 'A man and a woman at a hotel desk'), mode: 'normal', level: 'easy', q: 'Hello! I’d like to ___ a hotel room, please.', options: ['book', 'fly', 'board'], answer: 0, hint: 'You ask for a room before your trip.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_fly', 'A plane in a blue sky'), mode: 'normal', level: 'easy', q: 'They will ___ to Aswan next year.', options: ['fly', 'pack', 'book'], answer: 0, hint: 'They go by plane.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_boarding', 'A family walking to a plane'), mode: 'normal', level: 'medium', q: 'Do you have the ticket to ___ the plane?', options: ['board', 'pack', 'book'], answer: 0, hint: 'To get on the plane.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_packing', 'A man with clothes and an open suitcase'), mode: 'normal', level: 'medium', q: 'Let’s ___ our clothes in these suitcases.', options: ['pack', 'board', 'fly'], answer: 0, hint: 'Put things in a bag.' }
    ] },
  { id: 'V3', lesson: 1, concept: 'Choose the correct word and sentence (p 71 ex 6, p 72 ex 7-8)',
    explain: 'You must have a passport to enter a different country. A brochure tells you about the museum. An exhibition shows old and special items. I bought a small pyramid as a souvenir from the gift shop. We saw a mummy in the new exhibition at the museum. Our teacher gave us a travel plan with times and places for the trip. I went to the information desk when I didn’t know where to go.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_souvenirs', 'A boy at a market stall with colored plates'), mode: 'timed', seconds: 15, level: 'easy', q: 'I bought a small pyramid as a ___ from the gift shop.', options: ['souvenir', 'color', 'sport', 'painting'], answer: 0, hint: 'You keep it to remember the trip.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'We saw a mummy in the new ___ at the museum.', options: ['exhibition', 'class', 'playground', 'hospital'], answer: 0, hint: 'A room that shows old and special items.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Our teacher gave us a ___ with times and places for the trip.', options: ['travel plan', 'test paper', 'storybook', 'math sheet'], answer: 0, hint: 'It tells you where to go and when.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_infodesk', 'A woman behind a desk gives a paper to a visitor'), mode: 'normal', level: 'easy', q: 'I went to the ___ when I didn’t know where to go.', options: ['information desk', 'toy shop', 'swimming pool', 'bedroom'], answer: 0, hint: 'People there help visitors.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which sentence is correct?', options: ['You must have a passport to enter a different country.', 'You must have a passport to enter a museum.'], answer: 0, hint: 'You show it at the airport.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which sentence is correct?', options: ['A brochure tells you about the museum.', 'A brochure is something you eat on a trip.'], answer: 0, hint: 'It is a small paper with pictures.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which sentence is correct?', options: ['An exhibition shows old and special items.', 'An exhibition is a place where people sleep.'], answer: 0, hint: 'Think of a museum.' }
    ] },
  { id: 'V4', lesson: 1, concept: 'The Grand Egyptian Museum: why tourists visit, its special place, how long it took (listening p 71, audio p 105)',
    explain: 'Egypt is one of the oldest countries in the world. Each year tourists come to explore the wonders of this unusual land: pyramids, ancient temples, strong pharaohs and amazing stories. Work on the Grand Egyptian Museum (GEM) took almost 20 years. It stands near the Pyramids in Giza, so visitors can enjoy both ancient and modern Egypt in one trip.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Where is the Grand Egyptian Museum?', options: ['near the Pyramids in Giza', 'in Aswan', 'in Alexandria'], answer: 0, hint: 'It stands near very old buildings.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_gem', 'A big modern building with a glass front'), mode: 'normal', level: 'easy', q: 'How long did it take to finish the museum?', options: ['almost 20 years', 'one year', 'about 5 years'], answer: 0, hint: '"Work on the museum took almost …"' },
      { type: 'mc', fig: 'photo', pic: ph('g6_pyramid', 'A very old stone building in the desert'), mode: 'normal', level: 'medium', q: 'Why is the location of the museum special?', options: ['Visitors can enjoy both ancient and modern Egypt in one trip.', 'It is in the middle of the sea.', 'It is far from all old places.'], answer: 0, hint: 'It is near the Pyramids.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why do tourists visit Egypt?', options: ['to explore the wonders of this unusual land', 'to see snow', 'to buy cars'], answer: 0, hint: 'Pyramids, temples and pharaohs.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Egypt is one of the oldest countries in the world.', answer: 0, hint: 'Read the first sentence.' }
    ] },
  { id: 'V5', lesson: 1, concept: 'Inside the museum: statues, golden jewelry, mummies, the Solar Boat; the information desk; smart screens (audio p 105)',
    explain: 'Visitors can see statues, golden jewelry, tools, real mummies and even the Solar Boat that belonged to King Khufu. The objects tell the story of Egypt from the beginning to the end of the time of the pharaohs. At the entrance there is an information desk where visitors can ask questions or get help. The museum uses modern technology, like smart screens and amazing shows.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What can visitors see inside the museum? Choose all the correct answers.', options: ['statues', 'golden jewelry', 'real mummies', 'live lions'], answer: [0, 1, 2], hint: 'Things from Ancient Egypt.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_solarboat', 'A long old wooden boat in a big hall'), mode: 'normal', level: 'easy', q: 'Visitors can see the Solar Boat that belonged to King ___.', options: ['Khufu', 'Tutankhamun', 'Ramses'], answer: 0, hint: 'The king of the Great Pyramid.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Where can visitors ask for help?', options: ['at the information desk', 'at the gift shop', 'in the car park'], answer: 0, hint: 'It is at the entrance.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How does the museum help people learn in a fun way?', options: ['It uses smart screens and amazing shows.', 'It closes at night.', 'It gives free souvenirs.'], answer: 0, hint: 'Modern technology.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'The Solar Boat belonged to King Tutankhamun.', answer: 1, hint: 'Which king? Read again.' }
    ] },
  { id: 'V6', lesson: 1, boss: true, concept: 'A trip through time (sentences)',
    explain: 'book a room, fly to Aswan, board the plane, pack clothes. The GEM is near the Pyramids; it took almost 20 years.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Which word goes with each phrase?', poc: 'Phrase', cols: ['book', 'board', 'pack'], items: ['___ a hotel room', '___ the plane', '___ our clothes'], answer: [0, 1, 2], hint: 'Read p 70 ex 3 again.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Visitors can see', 'statues and', 'real mummies.'], extra: ['sees'], hint: 'can + verb (no -s).' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['The museum', 'stands near', 'the Pyramids', 'in Giza.'], extra: ['stand'], hint: 'The museum = it → stands.' }
    ] },

  /* ---------- Lesson 2 · A Dream Comes True (pp 73-75) ---------- */
  { id: 'W1', lesson: 2, concept: 'Label the picture: sea, beach, cable car, mountain (p 73 ex 1)',
    explain: 'sea, beach, cable car and mountain in Al Galala City.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_cablecar', 'A red cabin hanging on cables'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is this?', options: ['a cable car', 'a bus', 'a boat'], answer: 0, hint: 'It hangs on cables in the air.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_beach', 'Sand, sun umbrellas and blue water'), mode: 'timed', seconds: 15, level: 'easy', q: 'Where are the sun umbrellas?', options: ['on the beach', 'on the mountain', 'in the cable car'], answer: 0, hint: 'The sand by the sea.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_galala', 'A city high above blue water'), mode: 'normal', level: 'easy', q: 'The cable car goes from the ___ to the sea.', options: ['mountain', 'beach', 'school'], answer: 0, hint: 'The high brown land.' }
    ] },
  { id: 'W2', lesson: 2, concept: 'Al Galala City: where, when, why (p 73 text, ex 3-4)',
    explain: 'Al Galala City is a modern city built on the Al Galala Plateau near Ain Sokhna. It was part of a national plan devised in 2015 to reduce crowding in older cities. Today it is one of Egypt’s leading smart cities with clean air and sea views.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_galala', 'A city high above blue water'), mode: 'timed', seconds: 15, level: 'easy', q: 'Where is Al Galala City built?', options: ['on the Al Galala Plateau near Ain Sokhna', 'near the Pyramids', 'in the Western Desert'], answer: 0, hint: 'Read the first sentence.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'In which year was the national plan for Al Galala made?', options: ['2015', '2018', '2010'], answer: 0, hint: '"a national plan devised in …"' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why did Egypt build Al Galala City?', options: ['to reduce crowding in older cities', 'to build more factories', 'to close the beaches'], answer: 0, hint: 'Old cities have too many people.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Al Galala City is located on the Mediterranean Sea.', answer: 1, hint: 'It is near Ain Sokhna, on the Red Sea.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'Al Galala is a smart city with clean air and sea views.', answer: 0, hint: 'Read the first paragraph.' }
    ] },
  { id: 'W3', lesson: 2, concept: 'Things to do and learn in Al Galala; past and now (p 73 text, ex 4, ex 6)',
    explain: 'The city has luxury hotels, beaches, a water park and a famous cable car with great views from the mountain to the sea. Galala University welcomes students from Egypt and abroad to study medicine, engineering and more. In the past the area was empty, but now it is full of life. People work in hotels, teach or run businesses. More families are moving in to enjoy its peaceful environment.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What can visitors enjoy in Al Galala? Choose all the correct answers.', options: ['beaches', 'a water park', 'a famous cable car', 'snowy mountains'], answer: [0, 1, 2], hint: 'Read the second paragraph.' },
      { type: 'tf', fig: 'photo', pic: ph('g6_cablecar', 'A red cabin hanging on cables'), mode: 'timed', seconds: 10, level: 'easy', q: 'The cable car is one of the main attractions in Al Galala City.', answer: 0, hint: '"a famous cable car"' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'Only Egyptians are allowed to study in Galala University.', answer: 1, hint: 'Students come from Egypt and abroad.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'Al Galala Plateau was an empty place in the past.', answer: 0, hint: 'Read the third paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How was Al Galala Plateau different in the past?', options: ['It was empty, but now it is full of life.', 'It was full of factories, but now it is empty.', 'It was under the sea.'], answer: 0, hint: '"In the past, the area was …"' },
      { type: 'mc', fig: 'photo', pic: ph('g6_movingin', 'A family carrying boxes into a building'), mode: 'normal', level: 'medium', q: 'Why are more families moving to Al Galala?', options: ['to enjoy its peaceful environment', 'because it is crowded', 'to work in old factories'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What can students study at Galala University? Choose all the correct answers.', options: ['medicine', 'engineering', 'how to drive a cable car'], answer: [0, 1], hint: '"to study medicine, engineering, and more"' }
    ] },
  { id: 'W4', lesson: 2, concept: 'Words: plateau, smart city, luxury, peaceful, vision, sustainable, overcrowded, moving (p 73, p 74 ex 5); which paragraph (ex 3)',
    explain: 'The future plan: more homes, parks and transportation links. Al Galala is a great example of Egypt’s vision for smart, sustainable cities. It helps people move away from big and overcrowded cities. Many families are moving to Al Galala. Paragraph 1: when the city was built; 2: what students study; 3: how the place looked in the past; 4: the government’s plan.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_crowded', 'A very busy street with many cars'), mode: 'timed', seconds: 15, level: 'easy', q: 'Al Galala helps people move away from big and ___ cities.', options: ['overcrowded', 'sustainable', 'peaceful'], answer: 0, hint: 'Too many people.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_movingin', 'A family carrying boxes into a building'), mode: 'normal', level: 'easy', q: 'Many families are ___ to Al Galala to enjoy a better life.', options: ['moving', 'sustainable', 'crowding'], answer: 0, hint: 'They go to live there.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'It is part of Egypt’s plan to build ___ cities for the future.', options: ['sustainable', 'overcrowded', 'empty'], answer: 0, hint: 'Cities that protect nature for a long time.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What does the government plan to build in Al Galala?', options: ['more homes, parks and transportation links', 'more factories and roads in the sea', 'nothing more'], answer: 0, hint: 'Read the last paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'In which paragraph can you find what students study at Galala University?', options: ['paragraph 2', 'paragraph 1', 'paragraph 4'], answer: 0, hint: 'The paragraph about education and science.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'In which paragraph can you find how the place looked in the past?', options: ['paragraph 3', 'paragraph 1', 'paragraph 2'], answer: 0, hint: '"In the past, the area was empty …"' }
    ] },
  { id: 'W5', lesson: 2, concept: 'Past simple: regular verbs (-ed, -d, -ied) and irregular verbs (p 75)',
    explain: 'We use the past simple for actions that started and finished in the past, actions one after another, and habits in the past. Regular verbs add -ed, -d or -ied: play → played, smile → smiled, cry → cried. Irregular verbs change: go → went, eat → ate, buy → bought.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'play → ___', options: ['played', 'plaied', 'playd'], answer: 0, hint: 'Add -ed.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'smile → ___', options: ['smiled', 'smileed', 'smilied'], answer: 0, hint: 'The verb ends in e: add -d.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'cry → ___', options: ['cried', 'cryed', 'cryd'], answer: 0, hint: 'y → i, then add -ed.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'go → ___', options: ['went', 'goed', 'gone'], answer: 0, hint: 'An irregular verb.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'buy → ___', options: ['bought', 'buyed', 'brought'], answer: 0, hint: 'An irregular verb.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_bake', 'A girl with a chocolate cake'), mode: 'normal', level: 'medium', q: 'She ___ a delicious cake yesterday.', options: ['baked', 'bakes', 'is baking'], answer: 0, hint: '"yesterday" = past.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We entered the museum, took photos, and ___ souvenirs.', options: ['bought', 'buy', 'buys'], answer: 0, hint: 'Actions one after another in the past.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'They ___ outside after school every day.', options: ['played', 'plays', 'play'], answer: 0, hint: 'A habit in the past.' }
    ] },
  { id: 'W6', lesson: 2, concept: 'Past simple: negative, questions, was / were (p 75, ex 8)',
    explain: 'Negative: subject + did not (didn’t) + infinitive: Noha didn’t clean the house last night. Question: Did + subject + main verb? Did you travel last summer? – Yes, I did. Verb to be: was / were, wasn’t / weren’t; we don’t use did with verb to be: Was Maher at home yesterday? – No, he wasn’t.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_cleanshoes', 'A boy with a brush and white shoes'), mode: 'timed', seconds: 15, level: 'easy', q: 'He ___ his new shoes yesterday morning.', options: ['cleaned', 'cleans', 'clean'], answer: 0, hint: 'Past: add -ed.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_dinner', 'A family at a table in the evening'), mode: 'normal', level: 'easy', q: 'They ___ dinner an hour ago.', options: ['had', 'haved', 'has'], answer: 0, hint: 'have is irregular.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Noha ___ clean the house last night.', options: ['didn’t', 'doesn’t', 'wasn’t'], answer: 0, hint: 'Negative past: did not.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'The teacher ___ at the library yesterday.', options: ['wasn’t', 'didn’t', 'weren’t'], answer: 0, hint: 'Verb to be, one person, negative.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: '___ you enjoy the trip last week?', options: ['Did', 'Do', 'Was'], answer: 0, hint: 'A past question with a main verb.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Did you ___ the report yesterday?', options: ['finish', 'finished', 'finishes'], answer: 0, hint: 'After did: the infinitive.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_emptyland', 'Brown rocky land high above the sea'), mode: 'normal', level: 'medium', q: 'In the past, Al Galala Plateau ___ empty.', options: ['was', 'were', 'did'], answer: 0, hint: 'Verb to be in the past, one place.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Was Maher at home yesterday?', options: ['No, he wasn’t.', 'No, he didn’t.', 'No, he doesn’t.'], answer: 0, hint: 'Answer with the same verb: was.' }
    ] },
  { id: 'W7', lesson: 2, boss: true, concept: 'Past simple (sentences and questions)',
    explain: 'Did + subject + verb? Did you travel last summer? – Yes, I did. Where did he go yesterday? – He went to the club.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Did you', 'travel', 'last summer?'], extra: ['traveled'], hint: 'After did: the infinitive.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['He', 'went to', 'the club.'], extra: ['goed'], hint: 'go is irregular.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Regular or irregular?', poc: 'Past form', cols: ['regular (-ed)', 'irregular'], items: ['played', 'went', 'smiled', 'ate', 'cried', 'bought'], answer: [0, 1, 0, 1, 0, 1], hint: 'Regular verbs end in -ed.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'There ___ no homes or roads in Al Galala in the past.', options: ['were', 'was', 'did'], answer: 0, hint: 'homes and roads = more than one.' }
    ] },

  /* ---------- Lesson 3 · The Bundle of Sticks + Pronunciation (pp 76-78) ---------- */
  { id: 'X1', lesson: 3, concept: 'Words: argue, bundle, strength, wisdom, unite (p 76 ex 2)',
    explain: 'argue: gave reasons for or against something. bundle: a group of things tied together. strength: being strong. wisdom: using your knowledge to make good decisions. unite: to come together.',
    variants: [
      { type: 'term', fig: 'photo', pic: ph('g6_bundle', 'Sticks with a rope around them'), mode: 'timed', seconds: 15, level: 'easy', q: 'A group of things tied together.', answer: 'Bundle', choices: ['Strength', 'Wisdom', 'Unite'], hint: 'Look at the picture.' },
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'Being strong.', answer: 'Strength', choices: ['Wisdom', 'Bundle', 'Argue'], hint: 'strong → stren…' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'To come together.', answer: 'Unite', choices: ['Argue', 'Break', 'Fight'], hint: 'United Arab Emirates.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Using your knowledge to make good decisions.', answer: 'Wisdom', choices: ['Strength', 'Bundle', 'Unite'], hint: 'A wise person has it.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left: ['argue', 'bundle', 'strength', 'unite'], right: ['gave reasons for or against something', 'a group of things tied together', 'being strong', 'to come together'], answer: [0, 1, 2, 3], hint: 'strength comes from strong.' }
    ] },
  { id: 'X2', lesson: 3, concept: 'Story elements: setting, characters, beginning, middle, end, moral (p 76 ex 3)',
    explain: 'setting: the place and time of a story. middle: where the problem or main event happens. characters: the people or animals in a story. end: where a story ends. moral: the lesson we learn from a story. beginning: where a story starts.',
    variants: [
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'The people or animals in a story.', answer: 'Characters', choices: ['Setting', 'Moral', 'Ending'], hint: 'Who is in the story?' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'The place and time of a story.', answer: 'Setting', choices: ['Characters', 'Moral', 'Middle'], hint: 'Where and when?' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'The lesson we learn from a story.', answer: 'Moral', choices: ['Setting', 'Beginning', 'Characters'], hint: 'What does the story teach us?' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'This is where the problem or main event happens.', answer: 'Middle', choices: ['Beginning', 'End', 'Setting'], hint: 'Between the start and the end.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where does a story start?', options: ['the beginning', 'the end', 'the moral'], answer: 0, hint: 'begin = start.' }
    ] },
  { id: 'X3', lesson: 3, concept: 'The Bundle of Sticks: the farmer, his sons and the bundle (listening p 77, audio p 106)',
    explain: 'A long time ago, in a small village along the Nile River, there lived an old farmer with his three sons. The sons were always fighting; they argued about who would water the crops, feed the animals, and who worked the hardest. This made their father very worried. He showed them a bundle of sticks; nobody could break it. Then he gave them single sticks and they broke them easily. "Together, you are strong. Unity gives strength."',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_bundle', 'Sticks with a rope around them'), mode: 'timed', seconds: 15, level: 'easy', q: 'The father was a ___.', options: ['farmer', 'fisherman', 'fighter'], answer: 0, hint: 'He grew crops on his land.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'The old man was very ___ about his sons.', options: ['worried', 'happy', 'excited'], answer: 0, hint: 'His sons were always fighting.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_oldfarmer', 'An old man in a green field by a river'), mode: 'normal', level: 'easy', q: 'The bundle of sticks was ___ to break.', options: ['hard', 'easy', 'soft'], answer: 0, hint: 'Each son tried, but they failed.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'The moral of the story is to ___.', options: ['work together', 'fight', 'work alone'], answer: 0, hint: 'Unity gives strength.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Where did the old man live?', options: ['in a small village along the Nile River', 'in a big city', 'in the desert'], answer: 0, hint: 'Read the first sentence.' },
      { type: 'multi', fig: 'photo', pic: ph('g6_sonsargue', 'Three young men pointing at each other'), mode: 'normal', level: 'medium', q: 'What did the three sons argue about? Choose all the correct answers.', options: ['who would water the crops', 'who would feed the animals', 'who worked the hardest', 'who would go to school'], answer: [0, 1, 2], hint: 'Read the first paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_trybreak', 'A young man pushing sticks against his knee'), mode: 'normal', level: 'medium', q: 'Why does the old man use the bundle?', options: ['to show his sons that together they are strong', 'to make a fire', 'to build a house'], answer: 0, hint: '"These sticks are just like you."' }
    ] },
  { id: 'X4', lesson: 3, concept: 'Order the events; beginning, middle, end (p 77 ex 6, ex 8)',
    explain: '1 The father asked his sons to stop fighting and work together. 2 The old man showed his sons a bundle of sticks. 3 The sons could not break the bundle. 4 The father gave them single sticks, and they broke them easily. 5 The sons understood the lesson and started working together. Beginning: the sons always argued. Middle: the father gave them a bundle of sticks. End: the sons learned the lesson.',
    variants: [
      { type: 'order', fig: 'photo', pic: ph('g6_singlestick', 'Young men with thin sticks'), mode: 'normal', level: 'medium', q: 'Put the story events in the correct order.', items: ['The father asked his sons to stop fighting.', 'The old man showed his sons a bundle of sticks.', 'The sons could not break the bundle.', 'The father gave them single sticks.', 'The sons started working together.'], answer: [0, 1, 2, 3, 4], hint: 'Start with "stop fighting".' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What happened when the father gave them single sticks?', options: ['They broke them easily.', 'They couldn’t break them.', 'They threw them away.'], answer: 0, hint: 'One stick alone is weak.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What happened at the end of the story?', options: ['The sons learned the lesson and worked together.', 'The sons kept fighting.', 'The father sold the farm.'], answer: 0, hint: 'From that day on …' },
      { type: 'table', fig: 'photo', pic: ph('g6_worktogether', 'Three brothers in a field'), mode: 'normal', level: 'medium', q: 'Beginning, middle or end?', poc: 'Event', cols: ['beginning', 'middle', 'end'], items: ['The sons always argued.', 'The father gave his sons a bundle of sticks.', 'The sons learned the lesson.'], answer: [0, 1, 2], hint: 'Problem → main event → lesson learned.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the setting of the story?', options: ['a small village near the Nile, a long time ago', 'a school, today', 'a museum, last week'], answer: 0, hint: 'Setting = place and time.' }
    ] },
  { id: 'X5', lesson: 3, concept: 'Pronunciation of -ed: /t/, /d/, /ɪd/ (p 78)',
    explain: '/t/ after voiceless sounds p, k, f, s, ch, sh: liked, watched, kissed, cooked, washed, jumped, helped, laughed. /d/ after vowels and voiced sounds: played, cleaned, called, loved. /ɪd/ after t or d: wanted, needed, visited, painted, started.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_v_cook', 'A woman with a pot on a stove'), mode: 'timed', seconds: 15, level: 'easy', q: '“cooked”: which sound?', options: ['/t/', '/d/', '/ɪd/'], answer: 0, hint: 'cook ends in k.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_v_play', 'Two boys with a ball'), mode: 'timed', seconds: 15, level: 'easy', q: '“played”: which sound?', options: ['/d/', '/t/', '/ɪd/'], answer: 0, hint: 'play ends in a vowel sound.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_v_paint', 'A girl at an easel'), mode: 'timed', seconds: 15, level: 'easy', q: '“painted”: which sound?', options: ['/ɪd/', '/t/', '/d/'], answer: 0, hint: 'paint ends in t.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: '“needed”: which sound?', options: ['/ɪd/', '/d/', '/t/'], answer: 0, hint: 'need ends in d.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_v_wash', 'A boy with soap at a sink'), mode: 'normal', level: 'easy', q: '“washed”: which sound?', options: ['/t/', '/d/', '/ɪd/'], answer: 0, hint: 'wash ends in sh.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_v_call', 'A girl on a mobile phone'), mode: 'normal', level: 'medium', q: '“called”: which sound?', options: ['/d/', '/t/', '/ɪd/'], answer: 0, hint: 'call ends in l, a voiced sound.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_v_start', 'Children at the start of a race'), mode: 'normal', level: 'medium', q: '“started”: which sound?', options: ['/ɪd/', '/t/', '/d/'], answer: 0, hint: 'start ends in t.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_v_help', 'A boy carrying bags for an old woman'), mode: 'normal', level: 'medium', q: '“helped”: which sound?', options: ['/t/', '/d/', '/ɪd/'], answer: 0, hint: 'help ends in p.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which verb ends with the /ɪd/ sound?', options: ['visited', 'loved', 'jumped'], answer: 0, hint: 'visit ends in t.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which verb ends with the /t/ sound?', options: ['kissed', 'cleaned', 'wanted'], answer: 0, hint: 'kiss ends in s.' }
    ] },
  { id: 'X6', lesson: 3, boss: true, concept: 'The bundle of sticks and the -ed sounds',
    explain: '/t/: cooked, washed, jumped, watched, laughed. /d/: loved, played, cleaned. /ɪd/: visited, painted, needed, wanted.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Write each word in the correct column.', poc: 'Word', cols: ['/t/', '/d/', '/ɪd/'], items: ['cooked', 'visited', 'loved', 'washed', 'played', 'needed'], answer: [0, 2, 1, 0, 1, 2], hint: 'Look at the last sound of the verb.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Find the sound of each verb in the paragraph.', poc: 'Verb', cols: ['/t/', '/d/', '/ɪd/'], items: ['watched', 'laughed', 'cleaned', 'wanted'], answer: [0, 0, 1, 2], hint: 'laugh ends in an f sound.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Together,', 'you are', 'strong.'], extra: ['alone,'], hint: 'What did the father say?' }
    ] },

  /* ---------- Lesson 4 · Egypt Goes Green (pp 79-80) ---------- */
  { id: 'Y1', lesson: 4, concept: 'Benban Solar Park: facts (p 79, ex 3)',
    explain: 'Egypt is a sunny country, ideal for solar energy. Benban Solar Park near Aswan is one of the world’s largest solar stations. Built between 2018 and 2019, it has over 6 million panels and gives electricity to homes, schools, hospitals and factories.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Solar energy comes from the ___.', options: ['sun', 'wind', 'water'], answer: 0, hint: 'Look up at the sky in the daytime.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Benban Solar Park is located near ___.', options: ['Aswan', 'Luxor', 'Cairo'], answer: 0, hint: 'In Upper Egypt, in the south.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'The park has over ___ million solar panels.', options: ['6', '3', '9'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_benban', 'Rows and rows of dark panels in the desert'), mode: 'normal', level: 'medium', q: 'When was Benban Solar Park built?', options: ['between 2018 and 2019', 'in 2015', 'between 1960 and 1970'], answer: 0, hint: '"Built between …"' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Where does Benban send electricity? Choose all the correct answers.', options: ['homes', 'schools', 'hospitals and factories', 'the moon'], answer: [0, 1, 2], hint: 'Read the end of the first paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why is Egypt ideal for solar energy?', options: ['It is a sunny country.', 'It is a rainy country.', 'It has a lot of snow.'], answer: 0, hint: 'Read the first sentence.' }
    ] },
  { id: 'Y2', lesson: 4, concept: 'Why Benban is important: clean energy, jobs, money, new skills (p 79, ex 3)',
    explain: 'Benban uses clean, sustainable energy, reducing pollution and keeping the air safe. It creates thousands of jobs for engineers, builders and people from nearby villages. It saves money by using sunlight instead of expensive fuel. Some workers need training, so they learn new skills. The writer feels proud of the project.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'The project created thousands of ___.', options: ['jobs', 'machines', 'robots'], answer: 0, hint: 'Work for engineers and builders.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'The writer feels ___ of the project.', options: ['proud', 'bored', 'tired'], answer: 0, hint: 'Read how the writer feels at the end of the text.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Benban Solar Park helps reduce pollution.', answer: 0, hint: 'Clean energy.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_solarworker', 'Two workers with white helmets and a panel'), mode: 'normal', level: 'medium', q: 'How does Benban save money?', options: ['It uses sunlight instead of expensive fuel.', 'It sells sunlight.', 'It closes at night.'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Who got jobs at Benban?', options: ['engineers, builders and people from nearby villages', 'only tourists', 'only children'], answer: 0, hint: 'Read the second paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is Mariam’s opinion about Benban?', options: ['It is a smart and valuable project for Egypt.', 'It is a waste of money.', 'It pollutes the air.'], answer: 0, hint: 'Read the last paragraph.' }
    ] },
  { id: 'Y3', lesson: 4, concept: 'Fact or opinion; features of opinion writing (p 80 ex 4-5, Tip; glossary pp 108-109)',
    explain: 'A fact is something that is true and can be proven. An opinion is what someone believes or feels about something. When you write about what you think or how you feel, it is called opinion writing. Features: opinion starter (I think …), supporting reasons, use of examples, strong adjectives (smart, important, proud), sequence words (First …, In conclusion …), writer’s voice using 1st person pronouns (I feel proud …).',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: '“The park opened in November 2019.” Fact or opinion?', options: ['fact', 'opinion'], answer: 0, hint: 'You can check it is true.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: '“I think Benban Solar Park is a very important and smart project for Egypt.” Fact or opinion?', options: ['opinion', 'fact'], answer: 0, hint: '"I think …"' },
      { type: 'mc', mode: 'normal', level: 'easy', q: '“Benban Solar Park helps reduce pollution.” Fact or opinion?', options: ['fact', 'opinion'], answer: 0, hint: 'It is true for everyone.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: '“I believe Benban Solar Park is a great idea for Egypt and the world.” Fact or opinion?', options: ['opinion', 'fact'], answer: 0, hint: '"I believe …"' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Something that is true and can be proven.', answer: 'Fact', choices: ['Opinion', 'Reason', 'Moral'], hint: 'Not what someone feels.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'What someone believes or feels about something.', answer: 'Opinion', choices: ['Fact', 'Reason', 'Setting'], hint: 'I think … / I believe …' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“smart, important, great, cleaner, proud” are …', options: ['strong adjectives', 'sequence words', 'opinion starters'], answer: 0, hint: 'They describe things.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“First …, Second …, As a result …, In conclusion …” are …', options: ['sequence words', 'strong adjectives', 'supporting reasons'], answer: 0, hint: 'They show the order.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“I feel proud of this project.” shows the …', options: ['writer’s voice using 1st person pronouns', 'use of examples', 'sequence words'], answer: 0, hint: 'Look at the word "I".' }
    ] },
  { id: 'Y4', lesson: 4, boss: true, concept: 'Egypt goes green (fact, opinion, sentences)',
    explain: 'Facts can be proven; opinions start with I think / I believe / In my opinion.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Fact or opinion?', poc: 'Sentence', cols: ['fact', 'opinion'], items: ['The park has over 6 million panels.', 'I think Benban is very important.', 'Benban is near Aswan.', 'I believe it is a great idea.'], answer: [0, 1, 0, 1], hint: 'Opinions say what the writer thinks.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Benban uses', 'clean energy', 'from the sun.'], extra: ['use'], hint: 'Benban = it → uses.' },
      { type: 'match', mode: 'boss', level: 'hard', q: 'Match the example to the feature of opinion writing.', left: ['I think Benban is important.', 'It saves money and protects the environment.', 'homes, schools, hospitals and factories'], right: ['opinion starter', 'supporting reasons', 'use of examples'], answer: [0, 1, 2], hint: '"I think" starts an opinion.' }
    ] },

  /* ---------- Lesson 5 · Think and Create: a display board + Quick Review (pp 81-82) ---------- */
  { id: 'Z1', lesson: 5, concept: 'The Lotus Chalice display board (p 81 ex 1)',
    explain: 'This chalice is made of alabaster. It looks like a white lotus flower with two handles. It was found in King Tutankhamun’s tomb. Now it is in the Grand Egyptian Museum. It was used in special ceremonies like funeral rituals. It is a symbol of eternal life and beauty. People believed it helped the king live forever in the afterlife.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_chalice', 'A white old cup on a stand'), mode: 'timed', seconds: 15, level: 'easy', q: 'The Lotus Chalice is made of ___.', options: ['alabaster', 'gold', 'clay'], answer: 0, hint: 'A white stone.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'It looks like a white ___ flower with two handles.', options: ['lotus', 'rose', 'jasmine'], answer: 0, hint: 'Look at the picture.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Where was the chalice found?', options: ['in King Tutankhamun’s tomb', 'in Benban', 'in Al Galala'], answer: 0, hint: 'Read the third sentence.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where is the Lotus Chalice now?', options: ['in the Grand Egyptian Museum', 'in a gift shop', 'in the king’s tomb'], answer: 0, hint: '"Now, it is in …"' },
      { type: 'mc', fig: 'photo', pic: ph('g6_lotus', 'A white and pink flower on water'), mode: 'normal', level: 'medium', q: 'What is the chalice a symbol of?', options: ['eternal life and beauty', 'war and strength', 'sport and games'], answer: 0, hint: 'Read the sixth sentence.' }
    ] },
  { id: 'Z2', lesson: 5, concept: 'Steps to make a display board (p 81 ex 2-3; glossary p 107)',
    explain: 'Write the title (the name of the object at the top). Add a picture (a clear photo or drawing). Write a short paragraph with simple sentences: what the object is, what it looks like, where it was found, where it is now, what it was used for and what it means. title: the name of a book, story or display. paragraph: a group of sentences that share a topic. neat: clean and orderly. organized: arranged in a clear and tidy way.',
    variants: [
      { type: 'order', fig: 'photo', pic: ph('g6_displayboard', 'Two children putting a picture on a board'), mode: 'normal', level: 'medium', q: 'Put the steps to make a display board in order.', items: ['Write the title.', 'Add a picture.', 'Write a short paragraph.'], answer: [0, 1, 2], hint: 'The title goes at the top.' },
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What should a good display board have? Choose all the correct answers.', options: ['a title', 'a good picture or drawing', 'an informative paragraph', 'no information'], answer: [0, 1, 2], hint: 'Read p 81 ex 3.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What can you write about in the paragraph? Choose all the correct answers.', options: ['what the object looks like', 'where it was found', 'what it was used for', 'your favorite football team'], answer: [0, 1, 2], hint: 'Information about the object.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'The name of a book, story, or display.', answer: 'Title', choices: ['Paragraph', 'Label', 'Setting'], hint: 'It goes at the top.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A group of sentences that share a topic.', answer: 'Paragraph', choices: ['Title', 'Label', 'Brochure'], hint: 'Many sentences together.' }
    ] },
  { id: 'Z3', lesson: 5, concept: 'Quick Review: choose; match opinions (p 82 ex 1-2)',
    explain: 'We saw a special exhibition at the museum. People use a souvenir to remember their trips. I read a travel brochure to learn about Al Galala City. I think Al Galala City is amazing because it has clean beaches and smart services. In my opinion, museums are great places to learn about history. I believe we should visit a new city like Al Galala.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'We saw a special ___ at the museum.', options: ['exhibition', 'street', 'playground', 'hospital'], answer: 0, hint: 'Old things in glass cases.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'People use a ___ to remember their trips.', options: ['souvenir', 'recipe', 'magazine', 'bicycle'], answer: 0, hint: 'A small gift from the trip.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_brochure', 'A folded paper with pictures and lines'), mode: 'normal', level: 'easy', q: 'I ___ a travel brochure to learn about Al Galala City.', options: ['read', 'cooked', 'watched', 'wrote'], answer: 0, hint: 'What do you do with a brochure?' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the sentences to express opinions.', left: ['I think Al Galala City is amazing', 'In my opinion, museums are', 'I believe we should visit'], right: ['because it has clean beaches and smart services.', 'great places to learn about history.', 'a new city like Al Galala.'], answer: [0, 1, 2], hint: '"because" gives a reason.' }
    ] },
  { id: 'Z4', lesson: 5, concept: 'Quick Review: past simple in a paragraph (p 82 ex 3)',
    explain: 'Last weekend, Omar and his friend were at the new science museum. They watched a show about space. Omar didn’t understand some parts of it. His friend explained everything to him. They took photos of the rockets and stars. At the end, the guide asked Omar if he enjoyed the show. Omar smiled and said, "Yes, it was amazing!"',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_space', 'Children under a dark dome with stars'), mode: 'timed', seconds: 15, level: 'easy', q: 'They ___ a show about space.', options: ['watched', 'watch', 'watches'], answer: 0, hint: 'Last weekend = past.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Last weekend, Omar and his friend ___ at the new science museum.', options: ['were', 'was', 'are'], answer: 0, hint: 'Two people, verb to be, past.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Omar ___ some parts of it.', options: ['didn’t understand', 'didn’t understood', 'not understood'], answer: 0, hint: 'didn’t + infinitive.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'They ___ photos of the rockets and stars.', options: ['took', 'taked', 'take'], answer: 0, hint: 'take is irregular.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'His friend ___ everything to him.', options: ['explained', 'explain', 'explainied'], answer: 0, hint: 'Add -ed.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Omar ___ and said, "Yes, it was amazing!"', options: ['smiled', 'smileed', 'smiles'], answer: 0, hint: 'smile ends in e: add -d.' }
    ] },
  { id: 'Z5', lesson: 5, boss: true, concept: 'Unit 5 review',
    explain: 'The GEM near the Pyramids, Al Galala on the plateau, Benban near Aswan; the past simple; facts and opinions.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Where is it?', poc: 'Place', cols: ['near the Pyramids in Giza', 'near Ain Sokhna', 'near Aswan'], items: ['the Grand Egyptian Museum', 'Al Galala City', 'Benban Solar Park'], answer: [0, 1, 2], hint: 'Museum, smart city, solar park.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Omar', 'enjoyed', 'the light show', 'at the museum.'], extra: ['enjoy'], hint: 'Past simple: regular verbs add -ed.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'The chalice ___ found in King Tutankhamun’s tomb.', options: ['was', 'were', 'did'], answer: 0, hint: 'One object, in the past: singular or plural?' }
    ] }
];
})();
