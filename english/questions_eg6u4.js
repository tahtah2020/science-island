/* English · Grade 6 · Term 1 · Unit 4 "Resources Around Us" · ministry book "English Primary 6", first term 2026/2027 (book pages 54-68)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Egypt: Past and Present (pp 55-57) · 2 Let’s Use Energy Wisely! + must / mustn’t / should / shouldn’t (pp 58-61)
            3 Gifts from under the Ground + long /uː/ and short /ʊ/ (pp 62-64) · 4 Man-Made Resources (pp 65-66)
            5 Think and Create: The High Dam fact file + Quick Review (pp 67-68)
   Idea letters (one per lesson, running on from Units 1-3): Q, R, S, T, U.  Boss ideas: Q5, R6, S6, T4, U4.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the rule or the text, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a third timed (10-20 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job g6e_u4 on branch images), english/assets/g6_*.webp; tap pictures mat8, mine3, oo6; fig 'photo'.
   Review notes:
   - Listening is not asked from the audio (the book prints no listening text): p 56 ex 4-5 (Omar and Nour).
     Only answers the printed pages also give are asked: papyrus to write on, granite for statues, linen to wrap mummies (p 57 ex 7).
     Not asked: where Nour saw the papyrus, linen in hot weather, linen made from flax, stone still used today (only in the audio).
   - Open tasks are not asked: p 55 ex 1, p 57 ex 8 (describe), p 58 ex 1, p 59 ex 6, p 61 ex 2-3 (write your own sentences / advice),
     p 63 ex 6-7, p 65 ex 1, p 66 ex 2-5 ("new to you"), p 67 ex 2 (make a fact file).
     p 61 ex 3 is asked only as "which advice is good?" with one clearly right option.
   - p 59 ex 5-2 "Why turn off lights and fans?" is read from the text: energy is not endless and we must use it wisely.
   - p 63 ex 3 item 5 "Natural resources helps plants grow better": True (the soil contains minerals which help plants grow).
   - p 64: the /uː/ and /ʊ/ answers come from the words (spoon, moon, food, zoo, boot, group, tooth, school /uː/; good, foot, book, look, wood, hook /ʊ/).
     Picture 3 of ex 4 (a plate of pasta) is asked as "food" (the site shows beans, rice and bread).
   - p 66 ex 3 (the research checklist) is read from the Tip on p 66.
   - p 68 ex 2: where must and should both fit, the options offer only one of them. */
(function () {
window.CHAPTER = { id: 'eg6u4', title: 'Resources Around Us' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });

window.IDEAS = [
  /* ---------- Lesson 1 · Egypt: Past and Present (pp 55-57) ---------- */
  { id: 'Q1', lesson: 1, concept: 'Materials: granite, colored stones, gold, clay, papyrus, bricks, temple, amulet (p 55)',
    explain: 'Ancient Egyptians used granite, colored stones, gold, clay, papyrus and bricks. They built temples and wore amulets.',
    variants: [
      { type: 'tap', diagram: 'mat8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: gold.', answer: 'm6Gold', hint: 'Yellow and shiny.' },
      { type: 'tap', diagram: 'mat8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: bricks.', answer: 'm6Brick', hint: 'Red blocks for building.' },
      { type: 'tap', diagram: 'mat8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: clay.', answer: 'm6Clay', hint: 'Hands make a pot on a wheel.' },
      { type: 'tap', diagram: 'mat8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: colored stones.', answer: 'm6Stones', hint: 'Many small stones in many colors.' },
      { type: 'tap', diagram: 'mat8', mode: 'normal', level: 'easy', q: 'Tap: granite.', answer: 'm6Granite', hint: 'A gray block with small dots.' },
      { type: 'tap', diagram: 'mat8', mode: 'normal', level: 'easy', q: 'Tap: papyrus.', answer: 'm6Papyrus', hint: 'An old light-brown sheet.' },
      { type: 'tap', diagram: 'mat8', mode: 'normal', level: 'medium', q: 'Tap: temple.', answer: 'm6Temple', hint: 'Big old stone columns.' },
      { type: 'tap', diagram: 'mat8', mode: 'normal', level: 'medium', q: 'Tap: amulet.', answer: 'm6Amulet', hint: 'A small scarab on a gold chain.' }
    ] },
  { id: 'Q2', lesson: 1, concept: 'Words: material, survive, ancient, decorate, wrapped, modern (p 56 ex 3, p 57 ex 6)',
    explain: 'material: something used to make things. survive: to continue to exist for a long time. ancient: very old; from a long time ago. decorate: to make something look nice or beautiful. wrapped: covered something by putting material or cloth around it. modern: from recent times; not old.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: '___ means to make something look nice or beautiful.', options: ['Decorate', 'Ancient', 'Survive'], answer: 0, hint: 'We do it with flowers and colors.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'To ___ is to continue to exist for a long time.', options: ['survive', 'wrap', 'decorate'], answer: 0, hint: 'The pyramids still exist today.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: '___ is something used to make things.', options: ['Material', 'Modern', 'Ancient'], answer: 0, hint: 'Clay, gold, stone …' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Very old; from a long time ago.', answer: 'Ancient', choices: ['Modern', 'Material', 'Wrapped'], hint: '___ Egyptians.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'From recent times; not old.', answer: 'Modern', choices: ['Ancient', 'Huge', 'Wrapped'], hint: 'The opposite of ancient.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left: ['ancient', 'modern', 'wrapped', 'material'], right: ['very old; from a long time ago', 'from recent times; not old', 'covered by putting cloth around it', 'something used to make things'], answer: [0, 1, 2, 3], hint: 'ancient and modern are opposites.' }
    ] },
  { id: 'Q3', lesson: 1, concept: 'Complete from the box: linen, stones, granite, temples, papyrus (p 57 ex 7)',
    explain: 'Ancient Egyptians used linen to wrap mummies. We use colored stones to make beautiful jewelry. Ancient Egyptians carved huge statues from granite. In Egypt, we have many temples that we can visit. The Ancient Egyptians used papyrus to write on.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_papyrus', 'An old light-brown sheet'), mode: 'timed', seconds: 15, level: 'easy', q: 'The Ancient Egyptians used ___ to write on.', options: ['papyrus', 'granite', 'linen'], answer: 0, hint: 'An old kind of paper.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_stones', 'Shiny blue, green and red stones'), mode: 'timed', seconds: 15, level: 'easy', q: 'We use colored ___ to make beautiful jewelry.', options: ['stones', 'temples', 'papyrus'], answer: 0, hint: 'Look at the picture.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_statue', 'A huge stone statue of a pharaoh'), mode: 'normal', level: 'easy', q: 'Ancient Egyptians carved huge statues from ___.', options: ['granite', 'linen', 'papyrus'], answer: 0, hint: 'A very hard gray stone.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'In Egypt, we have many ___ that we can visit.', options: ['temples', 'stones', 'linen'], answer: 0, hint: 'Big old buildings like Karnak.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_mummy', 'A mummy wrapped in white cloth'), mode: 'normal', level: 'medium', q: 'Ancient Egyptians used ___ to wrap mummies.', options: ['linen', 'granite', 'stones'], answer: 0, hint: 'A kind of cloth.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which material did the Ancient Egyptians use for writing?', options: ['papyrus', 'linen', 'clay', 'stone'], answer: 0, hint: 'Read sentence 5 of exercise 7.' }
    ] },
  { id: 'Q4', lesson: 1, concept: 'Clay: a soft material; Ancient Egyptians made pots (p 57 ex 8)',
    explain: 'In Picture (1), it is clay. It is a soft material which contains tiny particles of grain. Ancient Egyptians used it to make pots.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_clay', 'Hands making a pot on a wheel'), mode: 'normal', level: 'easy', q: 'What did Ancient Egyptians make from clay?', options: ['pots', 'jewelry', 'statues'], answer: 0, hint: 'Look at the picture.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Clay is a ___ material which contains tiny particles of grain.', options: ['soft', 'hard', 'shiny'], answer: 0, hint: 'You can shape it with your hands.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_amulet', 'A small scarab on a gold chain'), mode: 'normal', level: 'medium', q: 'What is this?', options: ['an amulet', 'a brick', 'papyrus'], answer: 0, hint: 'People wore it around the neck.' }
    ] },
  { id: 'Q5', lesson: 1, boss: true, concept: 'Egypt: past and present (sentences)',
    explain: 'Ancient Egyptians used linen to wrap mummies, papyrus to write on and granite for statues.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Ancient Egyptians', 'carved huge statues', 'from granite.'], extra: ['carve'], hint: 'In the past: -ed.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Ancient Egyptians', 'used linen', 'to wrap', 'mummies.'], extra: ['uses'], hint: 'In the past: used.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'What was it used for?', poc: 'Material', cols: ['to write on', 'to wrap mummies', 'to carve statues'], items: ['papyrus', 'linen', 'granite'], answer: [0, 1, 2], hint: 'Read p 57 ex 7 again.' }
    ] },

  /* ---------- Lesson 2 · Let’s Use Energy Wisely! (pp 58-61) ---------- */
  { id: 'R1', lesson: 2, concept: 'Energy in Egypt; clean energy from the sun and wind (p 58)',
    explain: 'Energy is something we all need every day: to light our homes, cook, watch TV and charge our phones. In Egypt, we use electricity, gas and solar power. Energy is not endless, so we must use it wisely. The sun and wind are clean and don’t pollute. Egypt has lots of sunshine, so more solar panels save money and help the planet.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What types of energy do people use in Egypt? Choose all the correct answers.', options: ['electricity', 'gas', 'solar power', 'clay'], answer: [0, 1, 2], hint: 'Read the first paragraph.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_solar', 'Panels on a roof in the sun'), mode: 'timed', seconds: 15, level: 'easy', q: 'We use ___ to get energy from the sun.', options: ['solar panels', 'wind turbines', 'fridges', 'greenhouses'], answer: 0, hint: 'They catch the sun’s light on the roof.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Energy is endless, so we can use as much as we like.', answer: 1, hint: '"But energy is not …"' },
      { type: 'mc', fig: 'photo', pic: ph('g6_wind', 'White turbines turning in the wind'), mode: 'normal', level: 'medium', q: 'Why are the sun and wind good energy?', options: ['They are clean and don’t pollute.', 'They are very old.', 'They make the air dirty.'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why is using solar panels good for Egypt?', options: ['Egypt has lots of sunshine, so it saves money and helps the planet.', 'Egypt has lots of rain.', 'Solar panels make cars faster.'], answer: 0, hint: '"Egypt has lots of …"' }
    ] },
  { id: 'R2', lesson: 2, concept: 'How to save energy; climate change (p 58)',
    explain: 'Oil and gas can harm the Earth. We should save energy by turning off lights and devices when not in use, closing the fridge door quickly and using the right size pot for cooking. Cars and buses use fuel which pollutes the air; walking or biking short distances saves energy and keeps us healthy. Wasting energy causes climate change, which affects animals and their homes.',
    variants: [
      { type: 'multi', fig: 'photo', pic: ph('g6_lightoff', 'A hand on a light switch'), mode: 'normal', level: 'easy', q: 'How can we save electricity at home? Choose all the correct answers.', options: ['turn off lights and devices when not in use', 'close the fridge door quickly', 'use the right size pot for cooking', 'leave the TV on all night'], answer: [0, 1, 2], hint: 'Read the second paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_bikes', 'Children going to school on foot and on bikes'), mode: 'normal', level: 'easy', q: 'How can walking or riding a bike help?', options: ['It saves energy and keeps us healthy.', 'It pollutes the air.', 'It wastes fuel.'], answer: 0, hint: 'Read the end of the second paragraph.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_smoke', 'Cars and buses with gray smoke'), mode: 'normal', level: 'easy', q: 'Gases from cars and buses can ___ the air.', options: ['pollute', 'clean', 'charge', 'protect'], answer: 0, hint: 'The smoke makes the air dirty.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why should we turn off lights and fans when we don’t need them?', options: ['Energy is not endless, so we must use it wisely.', 'Lights are too bright.', 'Fans make the room hot.'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_polar', 'A polar bear on a small piece of ice'), mode: 'normal', level: 'medium', q: 'What does wasting energy cause?', options: ['climate change, which affects animals and their homes', 'more sunshine in Egypt', 'cleaner air'], answer: 0, hint: 'Read the last paragraph.' }
    ] },
  { id: 'R3', lesson: 2, concept: 'Words: pollute, protect, climate (p 59 ex 3-4)',
    explain: 'pollute: to make something dirty or unsafe, especially the air, water or land. protect: caring for something so you don’t make mistakes or cause harm. climate: the usual weather in a place over a long time. Don’t waste water when you brush your teeth. We must protect the Earth from pollution.',
    variants: [
      { type: 'term', mode: 'normal', level: 'easy', q: 'To make something dirty or unsafe, especially the air, water, or land.', answer: 'Pollute', choices: ['Protect', 'Survive', 'Decorate'], hint: 'Smoke does it to the air.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'The usual weather in a place over a long time.', answer: 'Climate', choices: ['Energy', 'Material', 'Weather'], hint: '___ change.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'To keep something safe from harm or damage.', answer: 'Protect', choices: ['Pollute', 'Harm', 'Waste'], hint: 'We must ___ our planet.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_tap', 'A boy brushing his teeth at a sink'), mode: 'timed', seconds: 15, level: 'easy', q: 'Don’t ___ water when you brush your teeth.', options: ['waste', 'use', 'harm', 'close'], answer: 0, hint: 'Close the tap!' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We must ___ the Earth from pollution.', options: ['protect', 'forget', 'use', 'leave'], answer: 0, hint: 'Keep it safe.' }
    ] },
  { id: 'R4', lesson: 2, concept: 'must / mustn’t: a rule; not allowed (p 60, p 61 ex 1)',
    explain: 'We use must + the infinitive to say something is very important or a rule: You must turn off the lights to save energy. We use mustn’t (must not) + the infinitive to say something is not allowed: You mustn’t throw rubbish on the ground.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_redlight', 'A red traffic light by a street'), mode: 'timed', seconds: 15, level: 'easy', q: 'You ___ cross the street when the light is red.', options: ['mustn’t', 'must'], answer: 0, hint: 'Red = stop.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'We ___ wear a uniform at school.', options: ['must', 'mustn’t'], answer: 0, hint: 'It is a school rule.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_wires', 'Electric wires and a plug'), mode: 'normal', level: 'easy', q: 'You ___ touch electrical wires.', options: ['mustn’t', 'must'], answer: 0, hint: 'It is dangerous.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'You ___ listen to the teacher carefully.', options: ['must', 'mustn’t'], answer: 0, hint: 'It is very important.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'You ___ throw rubbish on the ground.', options: ['mustn’t', 'must'], answer: 0, hint: 'It is not allowed.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'We use "must" to say something is …', options: ['very important or a rule', 'not a good idea', 'happening now'], answer: 0, hint: 'Read p 60.' }
    ] },
  { id: 'R5', lesson: 2, concept: 'should / shouldn’t: advice (p 60, p 61 ex 3)',
    explain: 'We use should + the infinitive to give advice or a good idea: You should walk to school if it’s close. We use shouldn’t + the infinitive to say something is not a good idea: You shouldn’t waste water when washing your hands.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'You ___ walk to school if it’s close.', options: ['should', 'shouldn’t'], answer: 0, hint: 'It is a good idea.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'You ___ waste water when washing your hands.', options: ['shouldn’t', 'should'], answer: 0, hint: 'Wasting is not a good idea.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Your brother leaves the lights on all night. What is good advice?', options: ['He should turn off the lights.', 'He should leave them on.', 'He shouldn’t sleep.'], answer: 0, hint: 'Save energy.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Your friend has a lot of homework. What is good advice?', options: ['She should start early and plan her time.', 'She shouldn’t do it.', 'She should watch TV all day.'], answer: 0, hint: 'A good idea helps her.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'We use "shouldn’t" to say something is …', options: ['not a good idea', 'a rule', 'very old'], answer: 0, hint: 'Read p 60.' }
    ] },
  { id: 'R6', lesson: 2, boss: true, concept: 'must, mustn’t, should, shouldn’t (p 68 ex 2)',
    explain: 'must = a rule; mustn’t = not allowed; should = good advice; shouldn’t = not a good idea. All are followed by the infinitive: You must turn off …, We shouldn’t waste …',
    variants: [
      { type: 'fill', mode: 'boss', level: 'hard', q: 'We ___ be quiet in the library.', options: ['must', 'mustn’t', 'shouldn’t'], answer: 0, hint: 'It is the library’s rule.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'You ___ eat too much junk food.', options: ['shouldn’t', 'should', 'must'], answer: 0, hint: 'It is not a good idea.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['You', 'must turn off', 'the lights', 'to save energy.'], extra: ['turns'], hint: 'must + verb (no -s).' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Rule or advice?', poc: 'Sentence', cols: ['must / mustn’t (rule)', 'should / shouldn’t (advice)'], items: ['You mustn’t touch electrical wires.', 'You should walk to school if it’s close.', 'We must wear a uniform at school.', 'You shouldn’t eat too much junk food.'], answer: [0, 1, 0, 1], hint: 'Look at the first word after You / We.' }
    ] },

  /* ---------- Lesson 3 · Gifts from under the Ground (pp 62-64) ---------- */
  { id: 'S1', lesson: 3, concept: 'Minerals under the ground: oil, natural gas, gold, iron, rocks (p 62)',
    explain: 'Egypt has many valuable things under the ground. We call these things minerals. Egypt has a lot of oil, rocks and metals. Oil is a black liquid found deep under the ground, especially in the Western Desert and Sinai. Egypt sells oil to other countries. Natural gas is used for cooking, heating and making electricity.',
    variants: [
      { type: 'tap', diagram: 'mine3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: gold.', answer: 'n6Gold', hint: 'Yellow and shiny bars.' },
      { type: 'tap', diagram: 'mine3', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: iron.', answer: 'n6Iron', hint: 'Long gray metal bars.' },
      { type: 'tap', diagram: 'mine3', mode: 'normal', level: 'easy', q: 'Tap: rock.', answer: 'n6Rock', hint: 'A big gray-brown stone.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What do we call the valuable things under the ground in Egypt?', options: ['minerals', 'temples', 'man-made resources'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_oilpump', 'A pump in the desert'), mode: 'normal', level: 'medium', q: 'Where do we find oil in Egypt?', options: ['deep under the ground, in the Western Desert and Sinai', 'in the air', 'in the Nile'], answer: 0, hint: 'Read the second paragraph.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Oil is a black ___.', options: ['liquid', 'metal', 'stone'], answer: 0, hint: 'It flows like water.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Oil is found in the air.', answer: 1, hint: 'Deep under the …' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Egypt sells oil to other countries.', answer: 0, hint: 'This brings money to Egypt.' },
      { type: 'tf', fig: 'photo', pic: ph('g6_gasstove', 'A blue flame on a stove'), mode: 'normal', level: 'easy', q: 'Natural gas helps heat food.', answer: 0, hint: 'We use it for cooking.' }
    ] },
  { id: 'S2', lesson: 3, concept: 'Gold, iron and steel; soil and natural resources (p 62)',
    explain: 'Gold is a beautiful, yellow, shiny metal. Long ago, Ancient Egyptians used gold to make jewelry for kings and queens. Today, Egypt still finds gold in the Eastern Desert. Iron is a strong metal in the Eastern Desert; we use it to make steel, and steel builds big buildings and cars. The soil contains minerals which help plants grow. Natural resources help Egypt grow and develop.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_jewelry', 'Old gold necklace and bracelets'), mode: 'timed', seconds: 15, level: 'easy', q: 'Ancient Egyptians used gold to make beautiful ___.', options: ['jewelry', 'steel', 'oil'], answer: 0, hint: 'For kings and queens.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'We use iron to make ___.', options: ['steel', 'gold', 'oil'], answer: 0, hint: 'A very strong metal for buildings.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'The Ancient Egyptians made jewelry from natural gas.', answer: 1, hint: 'Jewelry from gas or from gold?' },
      { type: 'tf', fig: 'photo', pic: ph('g6_steel', 'A tall building with metal frames'), mode: 'normal', level: 'easy', q: 'Steel is used for cars and buildings.', answer: 0, hint: 'Read about iron.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Natural resources help plants grow better.', answer: 0, hint: 'The soil has minerals that help plants.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where does Egypt find gold and iron today?', options: ['in the Eastern Desert', 'in the Western Desert', 'in the Nile'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How is the soil in Egypt?', options: ['It contains minerals which help plants grow big and strong.', 'It has no minerals.', 'It is made of gold.'], answer: 0, hint: 'Read about the soil.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why are natural resources important for Egypt?', options: ['They help Egypt grow and develop.', 'They make Egypt colder.', 'They stop the Nile.'], answer: 0, hint: 'Read the last paragraph.' }
    ] },
  { id: 'S3', lesson: 3, concept: 'What each mineral is used for (p 63 ex 5)',
    explain: 'Oil: making cars go. Natural gas: cooking and heating homes. Gold: making jewelry. Iron: making steel for buildings.',
    variants: [
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the mineral with what it is used for.', left: ['oil', 'natural gas', 'gold', 'iron'], right: ['making cars go', 'cooking and heating homes', 'making jewelry', 'making steel for buildings'], answer: [0, 1, 2, 3], hint: 'Start with gold: jewelry.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'We use natural gas for cooking and ___ homes.', options: ['heating', 'building', 'decorating'], answer: 0, hint: 'Keeping warm.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Oil is used for making ___ go.', options: ['cars', 'plants', 'jewelry'], answer: 0, hint: 'Which things need fuel to move on the road?' }
    ] },
  { id: 'S4', lesson: 3, concept: 'Long oo and short oo (p 64 ex 1-4)',
    explain: 'Long oo like spoon, moon, school, food. Short oo like wood, book, look, good, foot.',
    variants: [
      { type: 'tap', diagram: 'oo6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: spoon.', answer: 'o6Spoon', hint: 'You eat soup with it.' },
      { type: 'tap', diagram: 'oo6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: foot.', answer: 'o6Foot', hint: 'You walk on it.' },
      { type: 'tap', diagram: 'oo6', mode: 'normal', level: 'easy', q: 'Tap: wood.', answer: 'o6Wood', hint: 'Logs from trees.' },
      { type: 'tap', diagram: 'oo6', mode: 'normal', level: 'easy', q: 'Tap: moon.', answer: 'o6Moon', hint: 'You see it at night.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_spoon', 'A metal spoon'), mode: 'normal', level: 'easy', q: '“spoon”: long oo (like room) or short oo (like cook)?', options: ['long oo (like room)', 'short oo (like cook)'], answer: 0, hint: 'Like "moon".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_book', 'An open book'), mode: 'normal', level: 'easy', q: '“book”: long oo (like room) or short oo (like cook)?', options: ['short oo (like cook)', 'long oo (like room)'], answer: 0, hint: 'Like "look" and "good".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_food', 'Beans, rice and bread on a table'), mode: 'normal', level: 'medium', q: '“food”: long oo (like room) or short oo (like cook)?', options: ['long oo (like room)', 'short oo (like cook)'], answer: 0, hint: 'Like "school".' },
      { type: 'mc', fig: 'photo', pic: ph('g6_foot', 'A foot'), mode: 'normal', level: 'medium', q: '“foot”: long oo (like room) or short oo (like cook)?', options: ['short oo (like cook)', 'long oo (like room)'], answer: 0, hint: 'Like "good".' }
    ] },
  { id: 'S5', lesson: 3, concept: 'Circle the short oo or long oo word (p 64 ex 5-6)',
    explain: 'Short oo: good (zoo, boot), wood (group, moon), foot (moon, tooth). Long oo: food (foot, good), spoon (good, look), school (hook, book).',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which word has the short oo sound, like book?', options: ['good', 'zoo', 'boot'], answer: 0, hint: 'Like "book".' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which word has the short oo sound, like book?', options: ['wood', 'group', 'moon'], answer: 0, hint: 'Like "foot".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which word has the short oo sound, like book?', options: ['foot', 'moon', 'tooth'], answer: 0, hint: 'You walk on it.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which word has the long oo sound, like moon?', options: ['food', 'foot', 'good'], answer: 0, hint: 'Like "spoon".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which word has the long oo sound, like moon?', options: ['spoon', 'good', 'look'], answer: 0, hint: 'Like "moon".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which word has the long oo sound, like moon?', options: ['school', 'hook', 'book'], answer: 0, hint: 'Like "food".' }
    ] },
  { id: 'S6', lesson: 3, boss: true, concept: 'Minerals and the oo sounds',
    explain: 'Long oo: spoon, moon, food, school. Short oo: good, foot, book, look, wood. Gold → jewelry, iron → steel, natural gas → cooking, oil → cars.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Sort the words.', poc: 'Word', cols: ['long oo (like room)', 'short oo (like cook)'], items: ['spoon', 'good', 'moon', 'foot', 'book', 'look'], answer: [0, 1, 0, 1, 1, 1], hint: 'Say each word slowly.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'True or false?', poc: 'Sentence', cols: ['true', 'false'], items: ['Oil is found in the air.', 'Egypt sells oil to other countries.', 'The Ancient Egyptians made jewelry from natural gas.', 'Steel is used for cars and buildings.'], answer: [1, 0, 1, 0], hint: 'Read p 62 again.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['We use iron', 'to make steel', 'for buildings', 'and cars.'], extra: ['gold'], hint: 'Iron → steel.' }
    ] },

  /* ---------- Lesson 4 · Man-Made Resources (pp 65-66) ---------- */
  { id: 'T1', lesson: 4, concept: 'Omar’s research project (p 65)',
    explain: 'Omar is doing a research project about man-made resources for his English class. He started by reading a book and searching the internet with his dad. He wrote facts in his notebook and printed pictures. Research helped him understand new ideas, find accurate information and learn more about the world.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'What project did Omar work on?', options: ['a research project about man-made resources', 'a science project about the moon', 'a history project about temples'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'multi', mode: 'normal', level: 'easy', q: 'Where did Omar find information for his research? Choose all the correct answers.', options: ['in a book', 'on the internet with his dad', 'from a TV show'], answer: [0, 1], hint: '"I started by reading …"' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why is research important?', options: ['It helps us understand new ideas, find accurate information and learn more about the world.', 'It helps us copy other people’s work.', 'It is only for teachers.'], answer: 0, hint: 'Read the last paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What are man-made resources?', options: ['things people create using natural materials', 'things we find under the ground', 'animals and plants'], answer: 0, hint: 'Read the second paragraph.' }
    ] },
  { id: 'T2', lesson: 4, concept: 'Plastic, glass, bricks and paper: what they are made from and used for (p 65)',
    explain: 'Plastic is made from oil and used for bottles, toys and school supplies. Glass is made from sand and used in windows, mirrors and cups. Bricks are made by mixing clay and water, then dried or baked; they build houses, schools and walls. Paper is made from trees and processed in factories; people recycle paper to make notebooks and newspapers.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_plastic', 'Plastic bottles and toys'), mode: 'timed', seconds: 15, level: 'easy', q: 'Plastic is made from ___.', options: ['oil', 'sand', 'trees'], answer: 0, hint: 'The black liquid under the ground.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_glass', 'A window, a mirror and glass cups'), mode: 'timed', seconds: 15, level: 'easy', q: 'Glass is made from ___.', options: ['sand', 'oil', 'clay'], answer: 0, hint: 'You find it in the desert.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_bricks', 'Red blocks'), mode: 'normal', level: 'easy', q: 'Bricks are made by mixing ___ and water.', options: ['clay', 'sand', 'oil'], answer: 0, hint: 'A soft material for pots too.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_paper', 'A stack of white paper'), mode: 'normal', level: 'easy', q: 'Paper is made from ___.', options: ['trees', 'sand', 'oil'], answer: 0, hint: 'Wood.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the resource to what it is used for.', left: ['plastic', 'glass', 'bricks', 'recycled paper'], right: ['bottles, toys and school supplies', 'windows, mirrors and cups', 'houses, schools and walls', 'notebooks and newspapers'], answer: [0, 1, 2, 3], hint: 'Start with glass: windows.' },
      { type: 'multi', fig: 'photo', pic: ph('g6_clothbag', 'A cloth shopping bag'), mode: 'normal', level: 'medium', q: 'Which helpful tips did Omar share? Choose all the correct answers.', options: ['recycling plastic', 'reusing paper', 'using cloth bags instead of plastic ones', 'throwing paper away'], answer: [0, 1, 2], hint: 'Read the last paragraph.' }
    ] },
  { id: 'T3', lesson: 4, concept: 'Tips for doing research (p 66)',
    explain: 'Choose your topic. Ask simple questions (What is it? Where does it come from?). Use different sources: the school book, safe websites, or ask an adult. Write short notes in your own words. Organize your ideas. Add pictures or drawings. Check spelling, grammar and punctuation mistakes.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'Which steps should be in your research? Choose all the correct answers.', options: ['Choose your topic.', 'Ask simple questions.', 'Write in your own words.', 'Copy notes from the internet.'], answer: [0, 1, 2], hint: 'Use your own words, don’t copy.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Which steps should be in your research? Choose all the correct answers.', options: ['Organize your ideas.', 'Check spelling mistakes.', 'Add pictures or drawings.', 'Use only one resource.'], answer: [0, 1, 2], hint: 'Use different sources.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'In research, you should write long notes.', answer: 1, hint: 'Write short notes.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which is a good source for research?', options: ['the school book, safe websites, or an adult', 'any website at all', 'only your friend’s notebook'], answer: 0, hint: 'Read the Tip.' }
    ] },
  { id: 'T4', lesson: 4, boss: true, concept: 'Man-made resources (sentences)',
    explain: 'Plastic from oil; glass from sand; bricks from clay and water; paper from trees.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'What is it made from?', poc: 'Resource', cols: ['oil', 'sand', 'clay and water', 'trees'], items: ['plastic', 'glass', 'bricks', 'paper'], answer: [0, 1, 2, 3], hint: 'Read p 65 again.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Glass', 'is made', 'from sand.'], extra: ['make'], hint: 'Glass is made from …' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['People', 'recycle paper', 'to make', 'notebooks.'], extra: ['recycles'], hint: 'People = they.' }
    ] },

  /* ---------- Lesson 5 · Think and Create: The High Dam + Quick Review (pp 67-68) ---------- */
  { id: 'U1', lesson: 5, concept: 'The High Dam: what, why and when (p 67)',
    explain: 'The High Dam is a huge wall that crosses the Nile River in Aswan. It holds a large lake called Lake Nasser. It stops the river from flooding and keeps water for people during the year. Egyptians built it to solve problems with flooding and drought, give clean electricity and help farmers grow more crops. It was built between 1960 and 1970 (about ten years) and opened in 1970.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_dam', 'A long wall across a wide river'), mode: 'timed', seconds: 15, level: 'easy', q: 'Where is the High Dam?', options: ['in Aswan', 'in Alexandria', 'in Sinai'], answer: 0, hint: 'Read "What is the High Dam?".' },
      { type: 'fill', fig: 'photo', pic: ph('g6_lake', 'Calm blue water in the desert'), mode: 'normal', level: 'easy', q: 'The High Dam holds a large lake called Lake ___.', options: ['Nasser', 'Qarun', 'Rayan'], answer: 0, hint: 'Read "What is the High Dam?".' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'When was the High Dam completed?', options: ['in 1970', 'in 1960', 'in 1933'], answer: 0, hint: 'Read "When did Egyptians build it?".' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How long did it take to build the High Dam?', options: ['around ten years', 'one year', 'fifty years'], answer: 0, hint: '1960 to 1970.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Why did Egyptians build the High Dam? Choose all the correct answers.', options: ['to solve problems with flooding and drought', 'to give people clean electricity', 'to help farmers grow more crops', 'to make the Nile dirty'], answer: [0, 1, 2], hint: 'Read "Why did Egyptians build it?".' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A word in the text that means "very big".', answer: 'Huge', choices: ['Modern', 'Ancient', 'Low'], hint: '"a ___ wall"' }
    ] },
  { id: 'U2', lesson: 5, concept: 'How the High Dam helps people (p 67)',
    explain: 'Farmers use the water for irrigation, to grow vegetables, fruits and grains all year. The dam sends electricity to houses, schools, hospitals and factories. It protects cities from dangerous floods and makes sure people have water even when the river is low.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_irrigation', 'Water flowing through green fields'), mode: 'normal', level: 'easy', q: 'Farmers use the water for ___.', options: ['irrigation', 'electricity', 'flooding'], answer: 0, hint: 'Watering the fields.' },
      { type: 'multi', fig: 'photo', pic: ph('g6_pylons', 'Tall electricity towers and wires'), mode: 'normal', level: 'medium', q: 'Where does the dam send electricity? Choose all the correct answers.', options: ['houses', 'schools', 'hospitals and factories', 'the moon'], answer: [0, 1, 2], hint: 'Read the last box.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How does the High Dam help when the river is low?', options: ['It makes sure people still have water.', 'It makes floods.', 'It stops electricity.'], answer: 0, hint: 'Read the last sentence.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Which are steps for making a fact file? Choose all the correct answers.', options: ['Find key facts.', 'Write short sentences.', 'Add a title and sub-headings.', 'Never check spelling.'], answer: [0, 1, 2], hint: 'Read p 67 ex 2.' }
    ] },
  { id: 'U3', lesson: 5, concept: 'Quick Review: look and write; must, mustn’t, should, shouldn’t (p 68)',
    explain: 'clay, gold, granite, papyrus, colored stones, amulet. You must turn off the lights when you leave the room. We shouldn’t waste water when brushing our teeth. People should recycle plastic bottles. You mustn’t throw rubbish in the street. Students should study for their exams. We must help keep our school clean.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_granite', 'A gray block with small dots'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is this?', options: ['granite', 'gold', 'clay'], answer: 0, hint: 'A hard stone for statues.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_nuggets', 'Shiny yellow pieces'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is this?', options: ['gold', 'granite', 'papyrus'], answer: 0, hint: 'Yellow and shiny.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'You ___ turn off the lights when you leave the room.', options: ['must', 'mustn’t'], answer: 0, hint: 'Save energy.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'You ___ throw rubbish in the street.', options: ['mustn’t', 'must'], answer: 0, hint: 'Not allowed.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'People ___ recycle plastic bottles to protect the environment.', options: ['should', 'shouldn’t'], answer: 0, hint: 'A good idea.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Students ___ study for their exams.', options: ['should', 'shouldn’t'], answer: 0, hint: 'A good idea.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We ___ help keep our school clean.', options: ['must', 'mustn’t'], answer: 0, hint: 'Everyone has to.' }
    ] },
  { id: 'U4', lesson: 5, boss: true, concept: 'Unit 4 review',
    explain: 'Natural resources (oil, gas, gold, iron) and man-made resources (plastic, glass, bricks, paper). The High Dam in Aswan, opened in 1970.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Natural or man-made?', poc: 'Resource', cols: ['natural', 'man-made'], items: ['oil', 'plastic', 'gold', 'glass', 'iron', 'paper'], answer: [0, 1, 0, 1, 0, 1], hint: 'Man-made = people create it from natural materials.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['The High Dam', 'protects cities', 'from', 'dangerous floods.'], extra: ['protect'], hint: 'The High Dam = it → protects.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'We ___ waste water when brushing our teeth.', options: ['shouldn’t', 'should', 'must'], answer: 0, hint: 'Wasting is not a good idea.' }
    ] }
];
})();
