/* English · Prep 2 · Term 1 · Unit 5 "Around the World" · ministry book "English Preparatory 2" (Student's Book), first term 2026/2027 (book pages 72-86)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Have You Ever Explored the World? (pp 73-74) · 2 A Tour around Cairo + comparatives and superlatives (pp 75-76)
            3 Around the World in Four Amazing Places (pp 77-78) · 4 Story Time: The Adventure of the Hidden Island, Chapter Two (pp 79-80)
            5 Let's Talk (pp 81-82) · 6 Come Explore with Us! (pp 83-84) + Assessment Corner (p 85); p 86 (My Self-Reflection) is a checklist, not asked.
   Idea ids: Z1-Z6 (lesson 1), then old letters go on with new numbers: A6-A11, B6-B11, C6-C9, D6-D10, E6-E10 (A1-A5 … F1-F5 belong to Unit 1).
   Boss ideas: Z6, A11, B11, C9, D10, E10.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · some timed (12-15 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, jobs ep2u5* on branch images), english/assets/p2w_*.webp; fig 'photo'.
   Review notes:
   - Listening is not asked: the audio of "A Tour around Cairo" (QR code, p 75) has no printed text, so p 75 ex 2 and 4 and p 76 ex 5 are not asked.
     The vocabulary match (p 75 ex 3) IS asked: its five meanings are printed.
   - Open tasks are not asked: p 73 ex 1 question 3, p 74 ex 7, p 75 ex 1, p 76 ex 6, p 77 ex 1, p 78 ex 3 question 4 and ex 6, p 79 ex 1, p 82 ex 3 (own role-play),
     p 84 Your Task, p 85 ex 4 (writing).
   - p 73 ex 3 question 2 (which city was quieter?) is an inference: Tokyo, because the energy in Marrakech's streets "was stronger".
   - p 76 ex 7-8, p 74 ex 5-6, p 78 ex 4-5, p 82 ex 4, p 83, p 85: answers are not printed; they follow the text, the Tip boxes and the word boxes.
     Checked on 25 Dec 2026 against the answer books of Gem (Al-Adwaa) and Bit by Bit, first term 2027.
   - p 80 ex 4 question 2 "What did Hany discover on the island?": the text names no discovery of Hany alone, so the site asks what THEY discovered.
   - p 80 ex 5 (Critical Thinking) question 1: safe on a new, unknown island (both outside books agree); question 2: last paragraph of the story.
   - p 79 words in bold: the book prints no meanings; the site asks them with the sense of the sentence.
   - p 82 / p 83 gaps: words from the box that could also make sense in a gap are never used as its wrong options.
   - "I saw / I have seen the Citadel" can both be right, so tenses are asked only where the time word or the Real Talk Tip decides. */
(function () {
window.CHAPTER = { id: 'ep2u5', title: 'Around the World' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });
const P = (src, label) => ({ fig: 'photo', pic: ph(src, label) });
const LAB = {
  blogger: 'A young woman with a backpack and a camera at an airport', tokyo: 'A clean modern street with tall towers and pink trees', tea: 'A low table with a teapot and bowls in a quiet room',
  marrakech: 'A busy market street with lamps, carpets and spices', tagine: 'A clay dish with a tall lid, full of hot food', fuji: 'A wide mountain with snow on its top above a lake',
  koutoubia: 'A tall square tower beside palm trees', oldcity: 'A boy taking a photo in an old stone street', wedding: 'Two golden chairs, flowers, lanterns and drums on a stage',
  cairo: 'A river and very many buildings seen from above', guide: 'A man talking to two boys in front of the pyramids', museum: 'A museum hall with glass cases and a golden coffin',
  hot: 'A boy drinking water in a sunny street', town: 'A calm street with low houses and green fields', meal: 'A big silver tray of food on a restaurant table', train: 'A boy resting in a big seat beside a window',
  salma: 'A girl holding a golden cup in a classroom', petra: 'An old building front in a red rock cliff', machu: 'Old stone walls on a green mountain with clouds', bluelagoon: 'Warm blue water between dark rocks',
  reykjavik: 'Colorful houses under a night sky with green lights', chefchaouen: 'A narrow street with painted walls and stairs', carving: 'A man working on a stone lion with a hammer', spices: 'Sacks of spices and rolls of cloth on a market table',
  album: 'An album of small pictures beside a camera', arrive: 'Four boys walking on a beach near a dark opening in the rocks', waterfall: 'Water falling into a pool with shells and stones in front',
  faris: 'Three boys walking in a line in a jungle', malik: 'A boy with a pencil and paper in a jungle', cave: 'A boy with a torch in front of an opening in the rocks', sit: 'Four boys sitting beside a pool and talking',
  friends: 'Two girls talking in a street with trees', colosseum: 'A huge round stone building with many arches', bigben: 'A tall clock tower beside a river', necklace: 'A small open box with a silver chain and a blue stone',
  citadel: 'A stone fortress on a hill', edfu: 'The front of a huge old temple', falcon: 'A small bird statue on a shop shelf', postcards: 'Four cards with pictures of a temple',
  khan: 'A boy and a girl walking in an old market', post: 'A boy typing on a phone at a desk', taller: 'A girl and a boy standing side by side', canada: 'A snowy land with a frozen lake', eid: 'A boy giving a wrapped box to a girl',
  airport: 'A family walking with suitcases in an airport', globe: 'A globe beside a suitcase, a camera and a hat', trail: 'A stony way going up between green mountains', glacier: 'Thick blue-white ice between dark mountains',
  lagoon: 'Calm green-blue water beside the sea', souvenirs: 'Small gifts on a shop table', treasure: 'An open chest of gold and jewels', mask: 'A colorful face cover with feathers on a table'
};
const pic = f => P(['p2w_' + f], LAB[f]);
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 }, B = { mode: 'boss' };
const pt = f => Object.assign({}, pic(f), T);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const match = (q, left, right, hint) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
const boss = o => Object.assign({}, o, B, { level: 'hard' });

const IDEAS = [];

/* ---------- Lesson 1 · Have You Ever Explored the World? (pp 73-74) ---------- */
IDEAS.push(
  { id: 'Z1', lesson: 1, concept: 'Words: continent, capital, landmark, population, tradition (p 74 ex 5)',
    explain: 'continent: a group of countries on one large land area. capital: the main city of a country. landmark: a famous place or building people visit. population: the number of people living in a place. tradition: a custom that people do regularly.',
    variants: [
      term('easy', 'The main city of a country.', 'capital', ['continent', 'landmark', 'population'], 'Tokyo is this for Japan.', T),
      term('easy', 'A group of countries on one large land area.', 'continent', ['capital', 'population', 'tradition'], 'Asia and Africa are examples.', T),
      mc('easy', 'What is a landmark?', 'a famous place or building people visit', ['a custom that people do regularly', 'the number of people living in a place', 'the main city of a country'], 'Think of the Citadel or the pyramids.'),
      term('easy', 'The number of people living in a place.', 'population', ['tradition', 'continent', 'landmark'], 'Cairo has a large one: over 20 million.', T),
      mc('medium', 'What does “tradition” mean?', 'a custom that people do regularly', ['a famous place or building people visit', 'a group of countries on one large land area', 'the number of people living in a place'], 'A tea ceremony in Japan is an example.'),
      match('Match the words to their meanings.', ['continent', 'capital', 'landmark', 'population', 'tradition'],
        ['a group of countries on one large land area', 'the main city of a country', 'a famous place or building people visit', 'the number of people living in a place', 'a custom that people do regularly'], 'Start with the word that means a city.')
    ] },
  { id: 'Z2', lesson: 1, concept: 'Vocabulary in sentences: explored, population, culture, unforgettable, ceremony (p 74 ex 6)',
    explain: '1. We explored the old city and took many photos. 2. Cairo has a large population of over 20 million people. 3. Egyptian culture includes ancient history, music, and food. 4. The trip to Cairo was unforgettable because I saw the pyramids. 5. We watched a traditional wedding ceremony during the festival.',
    variants: [
      fill('easy', 'We ___ the old city and took many photos.', 'explored', ['culture', 'ceremony'], 'This gap needs an action.', pt('oldcity')),
      fill('easy', 'Cairo has a large ___ of over 20 million people.', 'population', ['ceremony', 'culture'], 'It tells how many people live in a place.', pt('cairo')),
      fill('medium', 'Egyptian ___ includes ancient history, music, and food.', 'culture', ['population', 'ceremony'], 'It is the whole way of life of a people.'),
      fill('medium', 'The trip to Cairo was ___ because I saw the pyramids.', 'unforgettable', ['explored', 'population'], 'I will always remember it.', pic('guide')),
      fill('easy', 'We watched a traditional wedding ___ during the festival.', 'ceremony', ['population', 'culture'], 'It is a special event with old customs.', pic('wedding'))
    ] },
  { id: 'Z3', lesson: 1, concept: 'Reading: Rokaya in Japan (p 73)',
    explain: 'Rokaya is a travel blogger. Last year she visited Japan in Asia and Morocco in Africa. In Japan she explored Tokyo, the capital city, joined a tea ceremony and saw Mount Fuji.',
    variants: [
      mc('easy', 'What is Rokaya’s job?', 'a travel blogger', ['a tour guide', 'a tea seller', 'a teacher'], 'Look at the line under the title of the text.', pt('blogger')),
      mc('easy', 'Which continent is Japan in?', 'Asia', ['Africa', 'Europe', 'Australia'], 'It is the largest continent.', T),
      mc('easy', 'What is the capital city of Japan?', 'Tokyo', ['Marrakech', 'Fuji', 'Kyoto'], 'Rokaya said it was very organized.', T),
      mc('easy', 'Rokaya said the people of Tokyo are ___.', 'respectful', ['noisy', 'impolite', 'lazy'], 'She also said they are polite.', pic('tokyo')),
      mc('medium', 'What beautiful tradition did Rokaya join in Japan?', 'a tea ceremony', ['a wedding party', 'a food market', 'a mountain race'], 'It shows calmness and kindness.'),
      mc('medium', 'What does the tradition Rokaya joined in Japan show?', 'calmness and kindness', ['energy and noise', 'speed and power', 'wealth and beauty'], 'Read the last sentence about Tokyo.', pic('tea'))
    ] },
  { id: 'Z4', lesson: 1, concept: 'Reading: Rokaya in Morocco (pp 73-74)',
    explain: 'In Morocco Rokaya stayed in Marrakech, a colorful city full of life. People speak Arabic and French. She visited old markets, ate tagine and visited the Koutoubia Mosque.',
    variants: [
      mc('easy', 'Which continent is Morocco in?', 'Africa', ['Asia', 'Europe', 'America'], 'Egypt is in the same continent.', T),
      mc('easy', 'Which city did Rokaya stay in when she went to Morocco?', 'Marrakech', ['Tokyo', 'Chefchaouen', 'Cairo'], 'It is a colorful city full of life.', pt('marrakech')),
      mc('easy', 'What traditional food did Rokaya have in Morocco?', 'tagine', ['sushi', 'ramen', 'pizza'], 'Sushi and ramen come from Japan.', pt('tagine')),
      mc('medium', 'Which languages do people speak in Marrakech?', 'Arabic and French', ['Arabic and Spanish', 'English and French', 'Arabic and Japanese'], 'The text names two languages after the streets’ energy.'),
      mc('medium', 'What is the Koutoubia?', 'a tall mosque in the city center', ['an old market in Tokyo', 'a quiet mountain in Japan', 'a traditional Moroccan dish'], 'Muslims pray in it.', pic('koutoubia')),
      mc('medium', 'Which city has a larger population?', 'Tokyo', ['Marrakech', 'They have the same population'], 'The text says one population is smaller than the other.')
    ] },
  { id: 'Z5', lesson: 1, concept: 'Reading tips: facts and opinions (p 74)',
    explain: 'A fact is stated directly in the text and you can point to the words: “Rokaya visited Japan.” An opinion is what someone thinks or feels: “Tokyo is one of the most organized places.”',
    variants: [
      mc('easy', 'What is an opinion?', 'what someone thinks or feels', ['what the text proves with numbers', 'the name of a place', 'the title of a text'], 'It often uses words of judgment or preference.'),
      mc('easy', '“Rokaya visited Japan.” Is this a fact or an opinion?', 'a fact', ['an opinion'], 'Can you point to the words in the text?', T),
      mc('medium', '“Tokyo is one of the most organized places.” Is this a fact or an opinion?', 'an opinion', ['a fact'], 'It is Rokaya’s personal view.', pic('tokyo')),
      mc('medium', 'Which sentence is a fact?', 'People in Marrakech speak Arabic and French.', ['Marrakech is the best city to visit.', 'Tagine is the most delicious food.', 'Mount Fuji is more impressive than other mountains.'], 'Leave out every sentence that judges something.'),
      mc('medium', 'Which sentence is an opinion?', 'Mount Fuji is more impressive than others.', ['Mount Fuji is a mountain in Japan.', 'Rokaya saw Mount Fuji in Japan last year.', 'Rokaya visited two countries last year.'], 'Which sentence shows a feeling?', pic('fuji'))
    ] },
  { id: 'Z6', boss: true, lesson: 1, concept: 'Boss: inference and comparison (pp 73-74)',
    explain: 'Inference means finding out something new from clues in the text and what you already know. Marrakech’s streets had stronger energy, so Tokyo was the quieter city.',
    variants: [
      boss(mc('hard', 'From the text, which city do you think was quieter?', 'Tokyo, because Marrakech’s streets had stronger energy', ['Marrakech, because its population was larger than Tokyo’s', 'Marrakech, because its people were calm and respectful', 'Tokyo, because only a few people live in the city'], 'Read the paragraph about Morocco again.')),
      boss(mc('hard', 'Rokaya calls Tokyo “organized” and its people “polite”. What can we infer about her?', 'She likes order and good manners.', ['She prefers noisy places.', 'She never travels alone.', 'She was born in Tokyo.'], 'Which things does she praise?')),
      boss(table('Japan or Morocco?', ['Japan', 'Morocco'], ['She joined a tea ceremony.', 'She ate tagine.', 'She saw Mount Fuji.', 'She visited the Koutoubia Mosque.'], [0, 1, 0, 1], 'Remember which city is in each country.')),
      boss(multi('What did the trip teach Rokaya? Choose all the correct answers.', ['Our world is big.', 'Our world is interesting.', 'We learn a lot when we are curious.', 'New traditions are dangerous.'], [0, 1, 2], 'Read the last sentence of the blog.')),
      boss(build('hard', ['Have you', 'ever explored', 'two countries', 'with different cultures?'], ['yesterday'], 'The question starts with the helping verb.'))
    ] }
);

/* ---------- Lesson 2 · A Tour around Cairo (pp 75-76) ---------- */
IDEAS.push(
  { id: 'A6', lesson: 2, concept: 'Words: treasure, souvenirs, mysterious, mummies, mask (p 75 ex 3)',
    explain: 'treasure: a collection of valuable things like gold, silver, or jewels. souvenirs: small things people buy or keep to remember a place or trip. mysterious: strange or unknown, so it makes you curious. mummies: dead bodies preserved for a long time, especially in ancient Egypt. mask: a cover for the face.',
    variants: [
      term('easy', 'A cover for the face, often used in celebrations, shows, or for protection.', 'mask', ['treasure', 'mummies', 'souvenirs'], 'You wear it.', T),
      term('easy', 'Small things people buy or keep to remember a place or trip.', 'souvenirs', ['mummies', 'mask', 'treasure'], 'Tourists take them home.', T),
      term('easy', 'A collection of valuable things like gold, silver, or jewels.', 'treasure', ['mask', 'souvenirs', 'mummies'], 'Many stories tell of a chest full of it.', T),
      mc('medium', 'What does “mysterious” describe?', 'something strange or unknown', ['something cheap and small', 'something new and clean', 'something loud and funny'], 'It makes you curious.'),
      mc('medium', 'What are mummies?', 'dead bodies preserved for a long time', ['covers for the face used in celebrations', 'small gifts people buy on a trip', 'boxes full of gold and jewels'], 'They are famous in ancient Egypt.'),
      match('Match the words to their meanings.', ['treasure', 'souvenirs', 'mysterious', 'mummies', 'mask'],
        ['a collection of valuable things like gold, silver, or jewels', 'small things people buy or keep to remember a place or trip', 'strange or unknown, and it makes you curious', 'dead bodies preserved for a long time', 'a cover for the face'], 'Start with the thing you can wear.')
    ] },
  { id: 'A7', lesson: 2, concept: 'Tip box: when to use the comparative and the superlative (p 76)',
    explain: 'Comparative: adj + er + than, or more + adj + than. It compares two things. Superlative: the + adj + est, or the most + adj. It shows that something is the best or least among three or more.',
    variants: [
      mc('easy', 'We use the comparative to compare ___.', 'two things', ['one thing only', 'three or more things', 'no things'], 'Think of “A is bigger than B”.', T),
      mc('easy', 'We use the superlative with ___.', 'three or more things', ['two things only', 'one thing only', 'no things'], 'Think of “the best in the class”.', T),
      fill('easy', 'We put the word ___ after a comparative adjective.', 'than', ['the', 'most'], 'Tokyo is larger ___ Marrakech.'),
      fill('easy', 'We put the word ___ before a superlative adjective.', 'the', ['than', 'more'], 'Cairo is ___ biggest city in Egypt.'),
      mc('medium', 'Which word is a superlative?', 'biggest', ['bigger', 'big', 'more'], 'Look at the last three letters.', T),
      mc('medium', 'What is the comparative of “big”?', 'bigger', ['biger', 'more big', 'biggest'], 'It is a short word: double its last letter.')
    ] },
  { id: 'A8', lesson: 2, concept: 'Choose: comparative or superlative (p 76 ex 7)',
    explain: '1. The population in Marrakech is smaller than Tokyo’s. 2. Tokyo is one of the most organized places I’ve ever seen. 3. Cairo is the biggest city in Egypt. 4. Mount Fuji is more impressive than any mountain I’ve visited before. 5. Salma is the most intelligent girl in the class.',
    variants: [
      fill('easy', 'The population in Marrakech is ___ than Tokyo’s.', 'smaller', ['the smallest', 'small'], 'The word “than” compares two cities.', pic('marrakech')),
      fill('easy', 'Cairo is the ___ city in Egypt.', 'biggest', ['bigger', 'big'], 'It is compared with all the cities.', pt('cairo')),
      fill('medium', 'Tokyo is one of the ___ organized places I’ve ever seen.', 'most', ['more', 'much'], '“One of the” comes before a superlative.', pic('tokyo')),
      fill('medium', 'Mount Fuji is ___ impressive than any mountain I’ve visited before.', 'more', ['the most', 'most'], 'Look for the small word after “impressive”.', pic('fuji')),
      fill('medium', 'Salma is ___ intelligent girl in the class.', 'the most', ['more', 'the more'], 'She is compared with every girl in the class.', pic('salma'))
    ] },
  { id: 'A9', lesson: 2, concept: 'Correct form of the adjective (p 76 ex 8)',
    explain: '1. much more interesting than … 2. the hottest month 3. quieter than Cairo 4. the most expensive meal I’ve ever had 5. more comfortable than flying.',
    variants: [
      mc('easy', 'July is usually the ___ month of the year in Egypt. (hot)', 'hottest', ['hotter', 'most hot', 'hot'], 'It is compared with all twelve months.', pt('hot')),
      mc('easy', 'My hometown is ___ than Cairo. (quiet)', 'quieter', ['quietest', 'the quietest', 'quiet'], 'The word “than” compares two places.', pic('town')),
      mc('medium', 'This museum is much ___ than the one we visited last week. (interesting)', 'more interesting', ['most interesting', 'interestinger', 'the most interesting'], 'It is a long adjective, and we compare two museums.', pic('museum')),
      mc('medium', 'That was the ___ meal I’ve ever had on a trip! (expensive)', 'most expensive', ['more expensive', 'expensivest', 'expensive'], '“The … I’ve ever had” compares all the meals.', pic('meal')),
      mc('medium', 'I think traveling by train is ___ than flying. (comfortable)', 'more comfortable', ['most comfortable', 'comfortabler', 'the most comfortable'], 'It is a long adjective, and we compare two ways to travel.', pic('train'))
    ] },
  { id: 'A10', lesson: 2, concept: 'Order the words of a comparison',
    explain: 'Comparative: A is … than B. Superlative: A is the … in / of the group.',
    variants: [
      build('easy', ['Marrakech', 'is smaller', 'than', 'Tokyo.'], ['the'], 'Start with the smaller city.'),
      build('medium', ['Cairo', 'is', 'the biggest', 'city in Egypt.'], ['bigger'], 'Start with the name of the city.'),
      build('medium', ['A train', 'is more comfortable', 'than', 'a bus.'], ['most'], 'The word “than” comes before the second thing.'),
      mc('medium', 'Which sentence is correct?', 'Luxor is hotter than Alexandria.', ['Luxor is hottest than Alexandria.', 'Luxor is more hot than Alexandria.', 'Luxor is the hotter than Alexandria.'], '“Hot” is a short adjective, and we compare two cities.'),
      mc('medium', 'Which sentence is correct?', 'This is the most beautiful place in the city.', ['This is the more beautiful place in the city.', 'This is most beautiful than the city.', 'This is the beautifulest place in the city.'], '“Beautiful” is a long adjective, and we compare many places.')
    ] },
  { id: 'A11', boss: true, lesson: 2, concept: 'Boss: comparatives and superlatives together (p 76)',
    explain: 'Use than with a comparative and the with a superlative. Never use more or most together with -er or -est.',
    variants: [
      boss(table('Which form does the sentence need?', ['comparative', 'superlative'], ['My bag is … than yours.', 'It is the … building in the city.', 'This book is … than that one.', 'She is the … student of all.'], [0, 1, 0, 1], 'Look for “than” or “the”.')),
      boss(multi('Which sentences are correct? Choose all the correct answers.', ['Asia is larger than Africa.', 'Asia is the largest continent.', 'Africa is smaller than Asia.', 'Asia is the most largest continent.'], [0, 1, 2], 'One sentence uses two superlative forms together.')),
      boss(mc('hard', 'Ali is 150 cm, Omar is 155 cm and Adam is 160 cm. Which sentence is true?', 'Omar is taller than Ali, and Adam is the tallest.', ['Ali is taller than Omar, and Adam is the tallest.', 'Omar is the tallest, and Ali is the shortest.', 'Adam is shorter than Omar, and Ali is the tallest.'], 'Put the three numbers in order first.')),
      boss(mc('hard', '“No mountain is higher than Everest.” What does this mean?', 'Everest is the highest mountain.', ['Everest is higher than one mountain only.', 'Everest is lower than some mountains.', 'All mountains are as high as Everest.'], 'Is there any mountain above it?')),
      boss(build('hard', ['That was', 'the most expensive', 'meal', 'I’ve ever had.'], ['than'], 'The adjective comes before the noun.'))
    ] }
);

/* ---------- Lesson 3 · Around the World in Four Amazing Places (pp 77-78) ---------- */
IDEAS.push(
  { id: 'B6', lesson: 3, concept: 'Vocabulary in sentences: destinations, memories, Lagoon, carved, trading (p 78 ex 4)',
    explain: '1. Paris and Tokyo are popular travel destinations. 2. My trip to the mountains gave me great memories that I will never forget. 3. Tourists enjoy the Blue Lagoon in Iceland. 4. The ancient statue was carved from a single piece of stone. 5. Long ago, this city became rich by trading spices and silk.',
    variants: [
      fill('easy', 'Tourists enjoy the Blue ___ in Iceland.', 'Lagoon', ['trading', 'memories'], 'It is a warm, blue pool.', pt('bluelagoon')),
      fill('easy', 'My trip to the mountains gave me great ___ that I will never forget.', 'memories', ['Lagoon', 'carved'], 'You keep them in your mind.', pt('album')),
      fill('medium', 'Paris and Tokyo are popular travel ___ for tourists around the world.', 'destinations', ['memories', 'trading'], 'They are places people travel to.', pic('airport')),
      fill('medium', 'The ancient statue was ___ from a single piece of stone.', 'carved', ['trading', 'destinations'], 'An artist cut the stone to make it.', pic('carving')),
      fill('medium', 'Long ago, this city became rich by ___ spices and silk.', 'trading', ['carved', 'memories'], 'It means buying and selling.', pic('spices'))
    ] },
  { id: 'B7', lesson: 3, concept: 'Words: trail, lagoon, charm, glacier (p 78 ex 5)',
    explain: 'trail: a path or way for walking. lagoon: a small lake near the sea. charm: a special beauty or attraction. glacier: a large mass of ice that moves slowly.',
    variants: [
      term('easy', 'A path or way for walking.', 'trail', ['lagoon', 'glacier', 'charm'], 'People hike on it.', T),
      term('easy', 'A large mass of ice that moves slowly.', 'glacier', ['trail', 'lagoon', 'volcano'], 'You can see it in Iceland.', T),
      mc('easy', 'What is a lagoon?', 'a small lake near the sea', ['a path or way for walking', 'a large mass of ice', 'a special beauty'], 'It has water in it.', T),
      mc('medium', 'What does “charm” mean?', 'a special beauty or attraction', ['a small lake near the sea', 'a large mass of ice', 'a way for walking'], 'Chefchaouen is full of it.'),
      match('Match the words to their meanings.', ['trail', 'lagoon', 'charm', 'glacier'], ['a path or way for walking', 'a small lake near the sea', 'a special beauty or attraction', 'a large mass of ice that moves slowly'], 'Start with the word about ice.')
    ] },
  { id: 'B8', lesson: 3, concept: 'Reading: Petra and Machu Picchu (p 77)',
    explain: 'Petra, Jordan: an ancient city carved into red rocks, over 2,000 years old, once a rich trading city; its most famous building is the Treasury. Machu Picchu, Peru: an old Inca city, over 500 years old, high in the Andes; you get there by train or by hiking the Inca Trail.',
    variants: [
      mc('easy', 'Which country is Petra in?', 'Jordan', ['Peru', 'Morocco', 'Iceland'], 'It is an Arab country in Asia.', pt('petra')),
      mc('easy', 'What is the most famous building in Petra?', 'the Treasury', ['the Inca Trail', 'the Blue Lagoon', 'the Koutoubia Mosque'], 'You may know it from movies.', T),
      mc('easy', 'Where is Machu Picchu?', 'in Peru', ['in Jordan', 'in Iceland', 'in Japan'], 'It sits high in the Andes.', pt('machu')),
      mc('medium', 'How can visitors reach Machu Picchu?', 'by train or by hiking the Inca Trail', ['by boat or by hiking the Blue Lagoon', 'by plane only', 'by camel from the Treasury'], 'The text gives two ways.'),
      mc('medium', 'How old is Petra?', 'over 2,000 years old', ['over 500 years old', 'over 20,000 years old', 'about 200 years old'], 'It is older than Machu Picchu.'),
      tf('medium', 'Petra is one of the New Seven Wonders of the World.', true, 'Read the last sentence about Petra.')
    ] },
  { id: 'B9', lesson: 3, concept: 'Reading: Reykjavik and Chefchaouen (p 77)',
    explain: 'Reykjavik is the capital of Iceland, the northernmost capital in the world; from it you can visit the Blue Lagoon and see volcanoes, glaciers and maybe the Northern Lights in winter. Chefchaouen is a small city in the north of Morocco, famous for its blue streets and houses.',
    variants: [
      mc('easy', 'What is the capital of Iceland?', 'Reykjavik', ['Chefchaouen', 'Petra', 'Tokyo'], 'It is the home of amazing nature.', pt('reykjavik')),
      mc('easy', 'What color are the streets and houses of Chefchaouen?', 'blue', ['red', 'green', 'white'], 'It is the color of the sky.', T12),
      mc('medium', 'Why is the city of Chefchaouen special?', 'It is famous for its blue streets and houses.', ['It is the northernmost capital in the world.', 'It is carved into red rocks.', 'It has the warmest geothermal pool.'], 'Walking there feels like being inside a painting.', pic('chefchaouen')),
      mc('medium', 'What was the color blue believed to bring?', 'peace and happiness', ['rain and snow', 'gold and silver', 'power and speed'], 'Think of good feelings.'),
      mc('medium', 'When can you maybe see the Northern Lights in Iceland?', 'in winter', ['in summer', 'at noon', 'in spring'], 'It is the coldest season.', pic('reykjavik')),
      tf('medium', 'Reykjavik is the northernmost capital in the world.', true, 'No other capital is farther north, the text says.')
    ] },
  { id: 'B10', lesson: 3, concept: 'Main idea and the right place (pp 77-78)',
    explain: 'The passage is a travel guide to four amazing places around the world: Petra, Machu Picchu, Reykjavik and Chefchaouen.',
    variants: [
      mc('medium', 'What is the main idea of the passage?', 'a guide to four amazing places around the world', ['the history of trains in Peru', 'how to take photos of mountains', 'the best food in Morocco and Jordan'], 'Look at the title of the lesson.', pic('globe')),
      mc('easy', 'How many destinations does the guide describe?', 'four', ['two', 'three', 'seven'], 'Count the numbered paragraphs.', T12),
      mc('medium', 'Which place “feels like a lost city in the clouds”?', 'Machu Picchu', ['Petra', 'Reykjavik', 'Chefchaouen'], 'It sits high in the mountains of Peru.'),
      mc('medium', 'Which place was once a rich trading city?', 'Petra', ['Chefchaouen', 'Machu Picchu', 'Reykjavik'], 'It is carved into red rocks.', pic('spices')),
      mc('medium', 'You want to swim in warm, blue geothermal water. Which country do you visit?', 'Iceland', ['Peru', 'Jordan', 'Morocco'], 'Its capital is Reykjavik.', pic('bluelagoon'))
    ] },
  { id: 'B11', boss: true, lesson: 3, concept: 'Boss: compare the four places (p 77)',
    explain: 'Petra is over 2,000 years old and Machu Picchu over 500, so Petra is older. Petra and Machu Picchu are ancient cities; Reykjavik is a capital; Chefchaouen is the blue city of Morocco.',
    variants: [
      boss(mc('hard', 'Which sentence is true?', 'Petra is older than Machu Picchu.', ['Machu Picchu is older than Petra.', 'Petra is as old as Machu Picchu.', 'Machu Picchu is 2,000 years old.'], 'Compare the two ages in the text.')),
      boss(table('Which place is it?', ['Petra', 'Machu Picchu'], ['It is carved into red rocks.', 'It sits high in the Andes.', 'Its famous building is the Treasury.', 'You can hike the Inca Trail to it.'], [0, 1, 0, 1], 'One place is in Jordan, the other is in Peru.')),
      boss(multi('What can you see or visit from Reykjavik? Choose all the correct answers.', ['the Blue Lagoon', 'volcanoes', 'glaciers', 'the Inca Trail'], [0, 1, 2], 'One of them is in Peru.')),
      boss(mc('hard', 'What do Petra and Machu Picchu have in common?', 'Both are ancient cities.', ['Both are capitals.', 'Both are in Africa.', 'Both are beside the sea.'], 'Think about their age.')),
      boss(build('hard', ['Reykjavik is', 'the northernmost', 'capital', 'in the world.'], ['than'], 'Start with the name of the city.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The Adventure of the Hidden Island, Chapter Two (pp 79-80) ---------- */
IDEAS.push(
  { id: 'C6', lesson: 4, concept: 'Story: what the friends found (pp 79-80)',
    explain: 'On the Hidden Island the friends found strange plants, colorful birds and mysterious caves. They discovered beautiful shells, shiny stones and a waterfall.',
    variants: [
      mc('easy', 'Where did the friends find strange plants and mysterious caves?', 'on the Hidden Island', ['in an old museum', 'in the Western Desert', 'on a high mountain'], 'They sailed to it in Chapter One.', pt('arrive')),
      mc('easy', 'They found strange plants, colorful birds, and mysterious ___.', 'caves', ['houses', 'cars', 'schools'], 'They are dark openings in the rocks.', T),
      mc('medium', 'What did the friends discover on the island?', 'shells, shiny stones and a waterfall', ['gold, jewels and an old ship', 'houses, cars and a school', 'snow, ice and a volcano'], 'All of them are found in nature.', pic('waterfall')),
      mc('easy', 'Hany told them to stay close and ___.', 'safe', ['quiet', 'fast', 'noisy'], 'He didn’t want anyone to get hurt.', T),
      mc('medium', 'What did Hany suggest doing?', 'splitting into pairs to explore', ['going back home at once', 'sleeping in the cave', 'swimming to another island'], 'Read his words in the first paragraph.', pic('arrive')),
      mc('medium', 'What did the friends do when they felt tired?', 'They sat by the water and shared stories.', ['They got in the boat and sailed back home.', 'They slept inside the hidden cave.', 'They argued about the maps of the island.'], 'They rested and talked together.')
    ] },
  { id: 'C7', lesson: 4, concept: 'Story: who did what (pp 79-80)',
    explain: 'Hany suggested splitting into pairs. Faris led his group carefully. Malik drew maps of the island. Sami shared his discovery of a hidden cave and felt free to be himself.',
    variants: [
      mc('easy', 'Who drew maps of the island?', 'Malik', ['Sami', 'Hany', 'Faris'], 'He is the creative friend who loves drawing.', pt('malik')),
      mc('easy', 'Who shared his discovery of a hidden cave?', 'Sami', ['Malik', 'Faris', 'Hany'], 'He also said, “I appreciate this day.”', pic('cave')),
      mc('medium', 'Who led his group carefully?', 'Faris', ['Sami', 'Malik', 'Hany'], 'He made sure no one got hurt.', pic('faris')),
      mc('medium', 'Malik used his creativity to ___ maps of the island.', 'draw', ['buy', 'tear', 'read'], 'He used a pencil and paper.', T),
      mc('medium', 'Sami said he felt free to ___.', 'be himself', ['leave the group', 'argue', 'eat more'], 'He wasn’t shy with his friends any more.', pic('sit'))
    ] },
  { id: 'C8', lesson: 4, concept: 'Story words: strange, mysterious, split, shiny, waterfall (p 79)',
    explain: 'strange: unusual. mysterious: hard to explain or not known. split: divide into parts. shiny: bright. waterfall: water that falls from a high place.',
    variants: [
      mc('easy', 'What is a waterfall?', 'water falling from a high place', ['a small quiet lake near the sea', 'a path between two mountains', 'a boat with a big white sail'], 'Look at the two parts of the word.', T),
      mc('easy', '“Let’s split into pairs.” What does “split” mean here?', 'divide', ['run', 'hide', 'sleep'], 'Four friends become two and two.'),
      mc('medium', 'The opposite of “strange” is ___.', 'ordinary', ['unknown', 'unusual', 'mysterious'], 'You see it every day.'),
      fill('easy', 'The stones were ___ in the sunlight.', 'shiny', ['split', 'tired'], 'They were bright.', pt('waterfall')),
      mc('medium', 'Which word means nearly the same as “mysterious”?', 'unknown', ['famous', 'crowded', 'ordinary'], 'Nobody can explain it.')
    ] },
  { id: 'C9', boss: true, lesson: 4, concept: 'Boss: the meaning of freedom (pp 79-80)',
    explain: 'The friends learned that freedom isn’t about doing anything they want. It is about respecting one another, listening, and working together.',
    variants: [
      boss(mc('hard', 'What lesson did the friends learn at the end?', 'Freedom means respecting one another and working together.', ['Freedom means doing anything you want at any time.', 'Freedom means traveling to new places without friends.', 'Freedom means finding the most treasure on an island.'], 'Read the last sentence of the story.')),
      boss(mc('hard', 'Why do you think Hany asked the group to stay close and safe?', 'The island was new and unknown to them.', ['He wanted to keep the shells for himself.', 'He was angry with Sami.', 'He had lived there for years.'], 'Had they ever been there before?')),
      boss(mc('hard', 'Why did the friends smile when Sami said he felt free to be himself?', 'They knew that freedom is about respect and listening.', ['They thought that he was joking about the island.', 'They knew that he had found gold in the cave.', 'They wanted him to stop talking and go home.'], 'Read what they knew in the last paragraph.')),
      boss(table('Who is it?', ['Faris', 'Malik'], ['He led his group carefully.', 'He used his creativity.', 'He made sure no one got hurt.', 'He drew maps.'], [0, 1, 0, 1], 'One friend leads, the other is an artist.')),
      boss(multi('What is freedom about in the story? Choose all the correct answers.', ['respecting one another', 'listening', 'working together', 'doing anything you want'], [0, 1, 2], 'One of them is what freedom “wasn’t about”.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 81-82) ---------- */
IDEAS.push(
  { id: 'D6', lesson: 5, concept: 'Conversation: Nada and Noura (p 81)',
    explain: 'Noura has been to Europe. She visited Italy last summer and saw the Colosseum. Nada has visited London; she thinks Big Ben is more impressive, and she bought a necklace.',
    variants: [
      mc('easy', 'What continent has Noura visited?', 'Europe', ['Africa', 'Asia', 'America'], 'Italy is in this continent.', T),
      mc('easy', 'Which country did Noura visit last summer?', 'Italy', ['England', 'Japan', 'Morocco'], 'The Colosseum is there.', T),
      mc('easy', 'What did Nada buy as a souvenir?', 'a necklace', ['a mask', 'a postcard', 'a small statue'], 'You wear it around your neck.', T),
      mc('medium', 'What is the most impressive landmark Noura has seen?', 'the Colosseum', ['Big Ben', 'the Citadel', 'Mount Fuji'], 'She said it is one of the oldest landmarks she has ever seen.', pic('friends')),
      mc('medium', 'Which landmark did Nada find more impressive than the Colosseum?', 'Big Ben', ['the Treasury', 'Mount Fuji', 'the Koutoubia Mosque'], 'She saw it in London.'),
      mc('medium', 'When did Nada last see Noura?', 'when they were in Prep 1', ['when they were in Italy', 'when they were in London', 'when they were at the airport'], 'Read Nada’s first line.', pic('friends'))
    ] },
  { id: 'D7', lesson: 5, concept: 'Real Talk Tip: present perfect for experiences, past simple for details (p 82)',
    explain: 'Use the present perfect to talk about experiences: I’ve seen the Citadel. Use the past simple to talk about specific details or history: It was built in 1176.',
    variants: [
      mc('easy', 'We use the ___ to talk about experiences.', 'present perfect', ['past simple', 'present continuous', 'future simple'], 'An example is “I’ve seen the Citadel”.'),
      mc('easy', '“It was built in 1176.” Which tense is this?', 'past simple', ['present perfect', 'present simple', 'present continuous'], 'It is a historical fact with a date.', pic('citadel')),
      fill('medium', 'I ___ Italy last summer.', 'visited', ['have visited', 'visit'], 'The words “last summer” name a finished time.', pic('colosseum')),
      fill('medium', '___ you ever seen a famous landmark?', 'Have', ['Did', 'Are'], '“Seen” is a past participle.'),
      fill('medium', 'I ___ been there yet.', 'haven’t', ['didn’t', 'wasn’t'], 'The word “yet” goes with the present perfect.', pic('bigben')),
      mc('medium', 'Which sentence talks about an experience?', 'I’ve been to Europe.', ['It was built in 1176.', 'She visited Italy last summer.', 'They bought it yesterday.'], 'It gives no date and no finished time.')
    ] },
  { id: 'D8', lesson: 5, concept: 'Dialog: the Temple of Horus in Edfu (p 82 ex 4)',
    explain: '(1) impressive (2) carved (3) a while (4) souvenir (5) local (6) colorful (7) peace (8) memory.',
    variants: [
      fill('easy', 'I bought a small statue of Horus as a ___.', 'souvenir', ['a while', 'peace'], 'It reminds you of your visit.', pt('falcon')),
      fill('easy', 'I got some postcards. They were so ___.', 'colorful', ['a while', 'peace'], 'They showed the temple at sunset.', pt('postcards')),
      fill('medium', 'The temple has beautifully ___ statues of ancient Egyptian kings.', 'carved', ['local', 'peace'], 'Artists cut them from stone.', pic('edfu')),
      fill('medium', 'We stayed for ___. There was so much to see.', 'a while', ['memory', 'local'], 'It means some time.'),
      fill('medium', 'It’s made by a ___ artist from Edfu.', 'local', ['memory', 'peace'], 'He lives in the same area.'),
      fill('medium', 'I had a sense of ___. It was so calm and quiet inside.', 'peace', ['carved', 'souvenir'], 'The next sentence describes this feeling.', pic('edfu'))
    ] },
  { id: 'D9', lesson: 5, concept: 'Role-play: the Citadel in Cairo; souvenirs and local (pp 81-82)',
    explain: 'The Citadel in Cairo was built in 1176 by Salah El Din to protect Cairo from attacks. People bring souvenirs to remember a place or trip.',
    variants: [
      mc('easy', 'Who built the Citadel in Cairo?', 'Salah El Din', ['Tutankhamun', 'Mahmoud Mokhtar', 'Khufu'], 'He was a famous Muslim leader.', pt('citadel')),
      mc('medium', 'Why was the Citadel built?', 'to protect Cairo from attacks', ['to sell souvenirs to tourists', 'to keep ancient mummies', 'to hold wedding ceremonies'], 'It has strong walls.', pic('citadel')),
      mc('easy', 'When was the Citadel built?', 'in 1176', ['in 1928', 'in 1716', 'in 1976'], 'Read Student B’s third line.', T),
      mc('medium', 'Why do people bring souvenirs from their travels?', 'to remember the places they visited', ['to make their bags heavier', 'to learn a new language', 'to forget their trip'], 'Think about the meaning of the word.', pic('souvenirs')),
      mc('medium', 'What are “local traditions”?', 'the customs of one area or place', ['the rules of an airport', 'the names of all countries', 'the prices in a shop'], '“Local” is about where you are, not about the whole world.')
    ] },
  { id: 'D10', boss: true, lesson: 5, concept: 'Boss: talking about places and experiences (pp 81-82)',
    explain: 'Use comparatives and superlatives to compare places or experiences. Use the present perfect for experiences and the past simple for details.',
    variants: [
      boss(mc('hard', 'How is travel helpful for learning about different cultures?', 'We see how other people live and learn their traditions.', ['We stay at home and away from all new things.', 'We buy the most expensive souvenirs in the shops.', 'We visit only the places that we know very well.'], 'Think of what Noura did in Italy.')),
      boss(table('Which tense is it?', ['present perfect', 'past simple'], ['I’ve been to Europe.', 'I bought a necklace.', 'I haven’t seen you since Prep 1.', 'It was built in 1176.'], [0, 1, 0, 1], 'Look for “have” or “haven’t”.')),
      boss(multi('Which sentences are true about Nada? Choose all the correct answers.', ['She has visited London.', 'She bought a necklace.', 'She has always wanted to see the Colosseum.', 'She visited Italy last summer.'], [0, 1, 2], 'One of these sentences is about Noura.')),
      boss(build('hard', ['It’s', 'the most beautiful', 'souvenir', 'I’ve ever had.'], ['than'], 'The adjective comes before the noun.')),
      boss(fill('hard', 'I think this trip gave us the best ___ we’ll keep forever.', 'memory', ['a while', 'local'], 'It stays in your mind.'))
    ] }
);

/* ---------- Lesson 6 · Come Explore with Us! (pp 83-84) + Assessment Corner (p 85) ---------- */
IDEAS.push(
  { id: 'E6', lesson: 6, concept: 'Complete the social media post (p 83)',
    explain: '(1) organized (2) culture (3) ceremony (4) souvenirs (5) treasures.',
    variants: [
      fill('easy', 'The best part was buying some ___ to take home.', 'souvenirs', ['ceremony', 'culture'], 'They help you remember the trip.', pt('khan')),
      fill('easy', 'I even watched a beautiful marriage ___ during my stay.', 'ceremony', ['population', 'landmark'], 'It is a special event with old customs.', pic('wedding')),
      fill('medium', 'My trip was well ___ by a local travel agency.', 'organized', ['curious', 'traditional'], 'Everything was planned.', pic('airport')),
      fill('medium', 'I learned about the rich history and lively ___ of the country.', 'culture', ['landmark', 'organized'], 'It includes music, food and traditions.'),
      fill('medium', 'I’m leaving with amazing memories of Egypt’s hidden ___.', 'treasures', ['population', 'ceremony'], 'They are valuable things.'),
      mc('easy', 'What was the first landmark the writer visited?', 'the Giza Pyramids', ['the Citadel', 'Khan El-Khalili', 'the Temple of Horus'], 'They are among the oldest landmarks in the world.', T)
    ] },
  { id: 'E7', lesson: 6, concept: 'Tip: how to write a social media post (p 84)',
    explain: 'A social media post is a short message people share online. Start with a catchy intro, use clear and short sentences, use a few emojis, be positive and kind, and check your post.',
    variants: [
      mc('easy', 'What is a social media post?', 'a short message people share online', ['a long book about the history of a city', 'a letter people send by train', 'a map people use on a trip'], 'It can have words, emojis and pictures.', pt('post')),
      mc('easy', 'How do you start a social media post?', 'with a catchy intro', ['with your phone number', 'with a long story', 'with a list of rules'], 'Say something interesting to get attention.', T),
      mc('medium', 'Which sentences are best for a post?', 'clear and short ones', ['long and difficult ones', 'sad and angry ones', 'old and secret ones'], 'Readers should understand them quickly.'),
      tf('medium', 'It is good to use as many emojis as you can.', false, 'The tip says emojis add fun, “but …”.'),
      mc('medium', 'What should you do before you share your post?', 'check your spelling and grammar', ['add your home address', 'delete the first line', 'write it in capital letters'], 'It is the last step in the list.', pic('post')),
      mc('medium', 'What does “Be positive and kind” ask you to do?', 'Be respectful and think before you post.', ['Post every photo you have.', 'Laugh at other people’s posts.', 'Write about yourself only.'], 'Imagine how your readers will feel.')
    ] },
  { id: 'E8', lesson: 6, concept: 'Assessment A: reading about traveling (p 85 ex 1)',
    explain: 'Traveling lets you see famous landmarks, try traditional foods and hear new languages. Some people visit new countries; others return to places they love.',
    variants: [
      tf('easy', 'Traveling helps you learn about other cultures.', true, 'Many people dream of exactly this.', pt('globe')),
      tf('medium', 'Most people travel only to places they know.', false, 'Some people visit countries for the first time.'),
      tf('easy', 'You can hear new languages when you travel.', true, 'Read the second sentence of the text.', T),
      tf('easy', 'Traveling can help you understand people better.', true, 'The last sentence is about how people live.', T),
      mc('medium', 'Why do some people return to the same places?', 'They love them.', ['They forgot them.', 'They live there.', 'They are free of cost.'], 'The text says “Others return to places …”.', pic('airport'))
    ] },
  { id: 'E9', lesson: 6, concept: 'Assessment B: vocabulary (p 85 ex 2)',
    explain: '1. Cairo is the capital city of Egypt. 2. Asia is the largest continent in the world. 3. We want to explore different countries and cultures. 4. Giving gifts at Eid is an important tradition in many countries. 5. The population of China is more than one billion people.',
    variants: [
      fill('easy', 'Cairo is the ___ city of Egypt.', 'capital', ['continent', 'tradition'], 'It is the main city.', pt('cairo')),
      fill('easy', 'Asia is the largest ___ in the world.', 'continent', ['capital', 'population'], 'Africa and Europe are others.', T),
      fill('easy', 'We want to ___ different countries and cultures.', 'explore', ['population', 'capital'], 'This gap needs an action.', pic('globe')),
      fill('medium', 'Giving gifts at Eid is an important ___ in many countries.', 'tradition', ['capital', 'continent'], 'People do it every year.', pic('eid')),
      fill('medium', 'The ___ of China is more than one billion people.', 'population', ['tradition', 'continent'], 'It is a number of people.')
    ] },
  { id: 'E10', boss: true, lesson: 6, concept: 'Boss: comparative or superlative? (pp 83, 85 ex 3)',
    explain: 'Comparative: bigger than, taller, colder than, more crowded than. Superlative: largest, the biggest, the most intelligent.',
    variants: [
      boss(table('Comparative or superlative?', ['comparative', 'superlative'], ['Alexandria is bigger than Tanta.', 'Cairo is Africa’s largest city.', 'Canada is colder than Mexico.', 'This is the biggest museum in the city.'], [0, 1, 0, 1], 'Look at the ending of each adjective.')),
      boss(Object.assign(mc('hard', '“Sama is tall, but Ahmed is taller.” Which sentence has the same meaning?', 'Ahmed is taller than Sama.', ['Sama is taller than Ahmed.', 'Sama is the tallest.', 'Ahmed is as tall as Sama.'], 'Who has the word with “-er”?'), pic('taller'))),
      boss(Object.assign(mc('hard', 'Which sentence compares two countries correctly?', 'Canada is colder than Mexico.', ['Canada is coldest than Mexico.', 'Canada is more cold than Mexico.', 'Canada is the colder than Mexico.'], '“Cold” is a short adjective.'), pic('canada'))),
      boss(multi('Which sentences use a superlative? Choose all the correct answers.', ['Mona is the most intelligent girl in her classroom.', 'Cairo is Africa’s largest city.', 'This is the biggest museum in the city.', 'Cairo is more crowded than Tanta.'], [0, 1, 2], 'A superlative never needs “than”.')),
      boss(build('hard', ['Cairo is', 'more crowded', 'than', 'Tanta.'], ['the most'], 'Start with the more crowded city.'))
    ] }
);

window.IDEAS = IDEAS;
})();
