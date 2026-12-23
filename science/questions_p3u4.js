/* Prep 3 Science (Languages) · Unit 4: Dating Planet Earth
   From the ministry's English book 2026/2027, first term (pages 84-102): the text, activities, "Check Your Understanding" and the assessments of the two lessons.
   Lessons: 1 The Fossil Record (pp. 85-94) · 2 Geologic Time (pp. 95-102)
   Ideas: I = lesson 1, J = lesson 2. Same ids, phrasings and answer order as questions_p3u4_ar.js; the wording follows the English book.
   Hard questions only in the Boss ideas (I23, J17). Bonus: I24 (Geological Museum p. 89), J18 (zircon p. 101).
   Different from the Arabic file, because the English book is different:
   - I11 (p. 90): the English book says "approximately 75% of all species"; the Arabic book says more than 75%. The number is in the explanation only.
   - I15.3 (p. 91): the English book says natural selection may be gradual or, in some cases, relatively rapid.
   - J4 (p. 96): the eras are Paleozoic, Mesozoic and Cenozoic; these names do not show their order as the Arabic ones do, so the hints differ.
   - Spelling of the book: mold (not mould), behavior, geographical isolation, humid.
   Review notes (answers worked out from the book's text, not printed word for word):
   - Activity 3 p. 100: B, D, C, A, from the places of index fossils X and Y in Figure (7).
   - Question 6 p. 102: N, M, L, K from the figure; the more evolved organisms are in K.
   - 25% left, grams and years (J15, J17): worked out from the definition of the half-life p. 100.
   - Why fossils of soft-bodied organisms are rare (question 3 p. 94): from the need for protection from decomposition p. 86.
   - Evolution and common ancestors (also the human arm and the whale flipper): in the quiz only and in the book's wording (site owner, 23 Dec 2026).
   Not asked: the numbers and names of eons in Figure (3) p. 97 (printed "For Reference Only") and the Activity 1 table built on it, the footprints activity p. 86
   (no printed answer), the exhibition project p. 88, "when must scientists use relative dating" p. 100, the general "Cross-Cutting Concepts" sentences.
   The term review is not added before the site owner decides. */
(function () {
/* The right answer is always the first option (the page shuffles). mc normal, t = timed, z = Boss */
const mc = (level, q, options, hint) => ({ type: 'mc', mode: 'normal', level, q, options, answer: 0, hint });
const t = (seconds, q, options, hint) => ({ type: 'mc', mode: 'timed', seconds, level: 'easy', q, options, answer: 0, hint });
const tf = (q, ok, hint) => ({ type: 'tf', mode: 'timed', seconds: 14, level: 'easy', q, answer: ok ? 0 : 1, hint });
const fill = (level, q, options, hint) => ({ type: 'fill', mode: 'normal', level, q, options, answer: 0, hint });
const term = (q, answer, choices, hint) => ({ type: 'term', mode: 'normal', level: 'easy', q, answer, choices, hint });
const multi = (level, q, right, wrong, hint) => ({ type: 'multi', mode: 'normal', level, q: q + ' Choose ALL the correct answers.', options: right.concat(wrong), answer: right.map((_, i) => i), hint });
const table = (level, q, cols, rows, hint) => ({ type: 'table', mode: 'normal', level, q, cols, items: rows.map(r => r[0]), answer: rows.map(r => r[1]), hint });
const match = (level, q, pairs, hint) => ({ type: 'match', mode: 'normal', level, q, left: pairs.map(p => p[0]), right: pairs.map(p => p[1]), answer: pairs.map((_, i) => i), hint });
const order = (level, q, items, hint) => ({ type: 'order', mode: 'normal', level, q, items, answer: items.map((_, i) => i), hint });
const why = (level, q, parts, extra, hint) => ({ type: 'build', style: 'why', mode: 'normal', level, q, parts, extra, hint });
const z = v => Object.assign(v, { mode: 'boss', level: 'hard' });

window.CHAPTER = { id: 'p3-lang-u4', title: 'Dating Planet Earth', grade: 'Prep 3', track: 'Languages' };
/* Drawn in code (science/p3_art.js, p3Geo): pic = { kind, … }. The label never states the answer. */
const F = (pic, v, label) => Object.assign(v, { fig: 'p3Geo', pic: Object.assign({ label }, pic) });
/* rock layers from top to bottom: [colour, fossil, letter] */
const ST = (...rows) => ({ kind: 'strata', rows });

window.IDEAS = [
  /* ---------- Lesson 1 · The Fossil Record (pages 85-94) ---------- */
  { id: 'I1', lesson: 1, concept: 'What fossils are',
    explain: 'Fossils are the remains or traces of organisms, such as plants, animals and microorganisms, that lived in ancient geologic times. They were preserved because of special environmental conditions after the organism died.',
    variants: [
      term('The remains or traces of organisms that lived in ancient geologic times.', 'Fossils', ['Minerals', 'Sediments', 'Radioactive isotopes'], 'Scientists study them to learn the history of life.'),
      mc('easy', 'What is a fossil?', ['Preserved remains of organisms that lived in the distant past', 'The remains of an organism that lived only a short time ago', 'Layers of sedimentary rock', 'Minerals found beneath Earth\'s surface'], 'Are we talking about a living thing or a rock? And when did it live?'),
      multi('easy', 'Which of the following can leave fossils?', ['Plants', 'Animals', 'Microorganisms'], ['Mineral salts'], 'Look for everything that was once alive.'),
      tf('Every organism that dies turns into a fossil.', false, 'Does it happen under any conditions?'),
      tf('A fossil may be a trace left by an organism, not a part of its body.', true, 'Think of what feet leave behind in mud.')
    ] },
  { id: 'I2', lesson: 1, concept: 'How a fossil forms',
    explain: 'Fossils usually form when an organism is rapidly buried after its death in a suitable medium that protects it from decomposition. In rare cases, an entire organism is preserved intact.',
    variants: [
      mc('easy', 'What helps a fossil form after an organism dies?', ['Rapid burial in a suitable medium', 'Staying uncovered in the open air', 'Long exposure to strong sunlight', 'Being eaten by other animals'], 'What keeps the body away from the causes of decomposition?'),
      mc('easy', 'Why must an organism be buried rapidly after its death for a fossil to form?', ['To protect it from decomposition', 'To make its body grow larger', 'To bring it back to life again', 'To change its body into crude oil'], 'What happens to a dead body that is left uncovered?'),
      t(14, 'How often is an entire organism preserved intact?', ['In rare cases', 'In all cases', 'It never happens'], 'Most fossils are only parts or traces.'),
      order('medium', 'Arrange the steps of forming a fossil in sediments.', ['The organism dies', 'It is rapidly buried in clay or sand', 'It is protected from decomposition', 'The fossil is discovered after a very long time'], 'Start with what happens to the organism itself.'),
      why('medium', 'Fossils of soft-bodied organisms are rare.', ['Because their bodies', 'have no hard parts,', 'so they decompose quickly', 'before they are preserved'], ['because they live longer'], 'Compare a jellyfish with a seashell: which one lasts longer?')
    ] },
  { id: 'I3', lesson: 1, concept: 'Media that preserve fossils',
    explain: 'Media that protect an organism from decomposition include sediments (fragments of clay, sand or limestone), permafrost (a frozen layer of ground), natural tar (a form of crude oil) and amber (formed by the hardening of resin).',
    variants: [
      match('easy', 'Match each medium with its description.', [['Sediments', 'Fragments of clay or sand'], ['Permafrost', 'Ground that stays frozen for prolonged periods'], ['Natural tar', 'A form of crude oil'], ['Amber', 'Hardened tree resin']], 'Start with the coldest medium.'),
      term('A material formed by the hardening of resin secreted by some trees.', 'Amber', ['Tar', 'Permafrost', 'Limestone'], 'It is golden and clear, and we may find an insect inside it.'),
      t(14, 'What is natural tar?', ['A form of crude oil', 'A type of ice', 'A tree secretion', 'An igneous rock'], 'It is a black, sticky substance.'),
      mc('easy', 'What is resin?', ['A sticky substance secreted by some trees', 'Small fragments of sand and clay in water', 'A layer of ground that is always frozen', 'The remains of very old animal bones'], 'When it hardens, we get amber.'),
      mc('medium', 'Look at the picture. In which medium was this organism preserved?', ['Ice', 'Tar', 'Amber', 'Sediments'], 'Notice the colour of the material around it. Is the place hot or cold?'),
      tf('The sediments in which fossils are preserved may be clay or sand.', true, 'Think of the bed of a river or a sea.')
    ] },
  { id: 'I4', lesson: 1, concept: 'Body fossils',
    explain: 'Body fossils include parts of an organism\'s body, such as bones, teeth, shells, tree trunks and leaves, or the whole organism, such as insects trapped in amber and mammoths preserved in ice.',
    variants: [
      multi('easy', 'Which of the following are body fossils?', ['Teeth', 'Bones', 'Plant leaves'], ['Footprints'], 'Is it a part of the organism, or something it left behind?'),
      mc('easy', 'A whole insect is trapped in amber. What type of fossil is this?', ['Body fossil', 'Trace fossil', 'Mold fossil', 'Cast fossil'], 'Is the insect itself still there, or only its shape?'),
      mc('medium', 'Which fossil is the best choice for obtaining an intact soft-tissue sample from an extinct organism?', ['An entire organism preserved in ice', 'A mold fossil in limestone rock', 'A footprint fossil in hardened mud', 'A petrified fossil of the organism'], 'In which case did the tissues themselves stay, with no minerals replacing them?'),
      t(14, 'A mammoth fossil in ice is an example of:', ['Body fossils', 'Trace fossils', 'Cast fossils'], 'Did we find the mammoth itself?'),
      table('medium', 'Classify each fossil.', ['Body fossil', 'Trace fossil'], [['A shark tooth', 0], ['A worm burrow', 1], ['A seashell', 0], ['A coprolite (fossil dung)', 1]], 'Ask: was this a part of the organism?')
    ] },
  { id: 'I5', lesson: 1, concept: 'Trace fossils',
    explain: 'Trace fossils include footprints, tracks, burrows or coprolites (fossil dung). They indicate an organism\'s behavior or its feeding habits.',
    variants: [
      mc('easy', 'Look at the picture. What type of fossil is this?', ['Trace fossil', 'Whole-body fossil', 'Cast fossil', 'Petrified fossil'], 'Can you see a part of the organism\'s body here?'),
      mc('easy', 'What do trace fossils indicate?', ['The organism\'s behavior or feeding habits', 'The colour of the organism\'s skin or eyes', 'The number of bones in the organism\'s body', 'The sound that the organism used to make'], 'What can we learn from a line of footprints or from dung?'),
      t(15, 'Which of the following is a trace fossil?', ['A burrow', 'A tooth', 'A shell', 'A tree trunk'], 'It is a place that the organism dug to live in.'),
      mc('medium', 'A scientist found dinosaur coprolites (fossil dung). What can be concluded directly from them?', ['What it fed on', 'Its eye colour', 'Its age in years', 'How many teeth it had'], 'Where does dung come from?'),
      tf('Worm burrows in rock are trace fossils.', true, 'Is a burrow a part of the worm\'s body?')
    ] },
  { id: 'I6', lesson: 1, concept: 'Mold and cast fossils',
    explain: 'A mold is an impression of the organism\'s external surface preserved in rock. A cast represents the shape of the internal cavity of an organism\'s shell. It forms when the cavity is filled with mineral solutions, such as silica or calcite, or with sand and clay sediments that become consolidated over time.',
    variants: [
      term('An impression of the organism\'s external surface preserved in rock.', 'Mold', ['Cast', 'Burrow', 'Amber'], 'It is like a stamp pressed into clay.'),
      term('A fossil that represents the shape of the internal cavity of an organism\'s shell.', 'Cast', ['Mold', 'Footprint', 'Index fossil'], 'It forms when a cavity is filled with a material that hardens.'),
      mc('easy', 'How does a cast fossil form?', ['Minerals or sediments fill the cavity and harden', 'The whole organism freezes in a layer of ground', 'The organism walks across an area of soft mud', 'The organism is trapped in the resin of a tree'], 'Remember pouring plaster into the empty space.'),
      table('medium', 'Which description fits a mold and which fits a cast?', ['Mold', 'Cast'], [['An impression of the external surface', 0], ['A filling of the internal cavity', 1], ['Silica or calcite takes part in forming it', 1]], 'One is pressed from the outside; in the other, a material filled the inside.'),
      t(15, 'We find both mold and cast fossils of this marine organism in rocks:', ['Ammonites', 'Mammoths', 'Mosquitoes'], 'It had a spiral shell.'),
      mc('medium', 'Look at the picture: a shell-shaped hollow in the rock, with no shell in it. What type of fossil is it?', ['Mold', 'Cast', 'Whole body', 'Coprolite'], 'Is the shape sunk into the rock, or is it a solid object that stands out?')
    ] },
  { id: 'I7', lesson: 1, concept: 'Activity: designing a fossil model',
    explain: 'Pressing a shell into clay and then removing it gives a model of a mold fossil. Pouring plaster into the cavity, leaving it to harden and then removing it gives a model of a cast fossil.',
    variants: [
      order('easy', 'Arrange the steps of making a fossil model.', ['Spread the clay', 'Press the shell', 'Remove the shell', 'Pour the plaster'], 'You cannot pour plaster before there is an empty cavity.'),
      mc('easy', 'Mariam pressed a shell into clay and then removed it. Which type of fossil does the shape represent?', ['Mold fossil', 'Cast fossil', 'Petrified fossil', 'Fossil in amber'], 'An impression of the external surface is left.'),
      mc('easy', 'Youssef poured plaster into the cavity in the clay and removed it after it hardened. Which type of fossil does the plaster represent?', ['Cast fossil', 'Mold fossil', 'Trace fossil', 'Fossil in ice'], 'The material filled the cavity and took its shape.'),
      mc('medium', 'What does the liquid plaster represent in this activity?', ['Mineral solutions or sediments that fill the cavity', 'The living organism itself before it was buried', 'The resin that is secreted by some trees', 'The permafrost that covers the organism'], 'In nature, what enters the buried shell and then hardens?'),
      t(15, 'Why do we remove the shell from the clay carefully?', ['To preserve the impression', 'To make the plaster dry', 'To make the clay softer'], 'What happens to soft clay if you move roughly?')
    ] },
  { id: 'I8', lesson: 1, concept: 'Petrified fossils',
    explain: 'When an organism remains buried in sediments for millions of years, some minerals, such as silica or calcium carbonate, gradually replace the organic matter in its tissues, and its remains become a solid petrified fossil. Example: the Petrified Forest in Cairo Governorate.',
    variants: [
      mc('easy', 'What replaces the organic matter in a petrified fossil?', ['Minerals such as silica', 'Salty water from the sea', 'Resin from the trees', 'Air from the atmosphere'], 'It makes the remains as solid as rock.'),
      t(14, 'In which governorate is the Petrified Forest located?', ['Cairo', 'Aswan', 'Alexandria', 'Matrouh'], 'It is the capital of Egypt.'),
      multi('medium', 'Which materials may replace the organic matter in the tissues of a buried organism?', ['Silica', 'Calcium carbonate'], ['Resin', 'Tar'], 'Look for the minerals.'),
      fill('easy', 'Minerals replace the organic matter ___.', ['gradually over millions of years', 'suddenly within a few minutes', 'completely in one single day', 'slowly over about one week'], 'Does a tree turn into stone quickly?'),
      mc('medium', 'Why are the tree trunks in the picture as solid as rock?', ['Minerals replaced their organic matter', 'They froze because of the severe cold', 'They are still alive and still growing', 'They were completely covered with resin'], 'They are no longer made of the original wood.')
    ] },
  { id: 'I9', lesson: 1, concept: 'The fossil record',
    explain: 'The fossil record is the collection of all fossils that have been naturally preserved in rock layers, or in other media such as ice, tar or amber, and then have been discovered.',
    variants: [
      term('The collection of all fossils that have been naturally preserved in rock layers or other media and then discovered.', 'Fossil record', ['Rock record', 'Geologic time scale', 'Comparative anatomy'], 'Think of a book whose pages are the remains of organisms.'),
      tf('The fossil record includes fossils discovered in amber and ice.', true, 'Is rock the only medium?'),
      multi('medium', 'Which of the following are benefits of studying the fossil record?', ['Finding links between ancient and recent organisms', 'Inferring ancient environmental conditions', 'Identifying mass extinctions'], ['Forecasting tomorrow\'s weather'], 'The record tells us about the past.'),
      t(15, 'A fossil is still buried and nobody knows about it. Is it part of the fossil record?', ['No, it has not been discovered', 'Yes, just like all the others'], 'Check the end of the definition.')
    ] },
  { id: 'I10', lesson: 1, concept: 'Tracing the appearance of life in rock layers',
    explain: 'In an undisturbed rock sequence, the deep layers are older than the surface layers, so organisms whose fossils are in deeper layers appeared earlier. Fossils of invertebrates were found in deeper layers than those of vertebrates, which indicates that most invertebrates appeared before vertebrates.',
    variants: [
      F(ST(['#f3d58e', 'fish', 'A'], ['#b9c98a', 'amm', 'B'], ['#d9705c', 'shell', 'C'], ['#8fb7ad', 'tri', 'D']), mc('easy', 'These layers are undisturbed. Which organisms appeared on Earth first?', ['The organisms of layer (D)', 'The organisms of layer (A)', 'The organisms of layer (B)', 'The organisms of layer (C)'], 'Which layer was deposited first?'), 'Four rock layers from top to bottom: A, B, C, D, each with a fossil'),
      F(ST(['#f3d58e', 'bone', 'P'], ['#d9705c', '', ''], ['#8fb7ad', 'tri', 'Q']), t(15, 'This sequence is undisturbed. Which layer is younger?', ['Layer (P)', 'Layer (Q)'], 'New layers are deposited over old ones.'), 'Three rock layers: the top one is P and the bottom one is Q'),
      mc('easy', 'Fossils of invertebrates are found in deeper layers than fossils of vertebrates. What does this indicate?', ['Most invertebrates appeared first', 'Most vertebrates appeared first', 'Both groups appeared together', 'Invertebrates leave no fossils'], 'The deeper, the older.'),
      fill('easy', 'In an undisturbed rock sequence, the deep layers are ___ the surface layers.', ['older than', 'younger than', 'the same age as'], 'Imagine books that you put one on top of the other.'),
      tf('As we go up in a rock sequence, we find fossils of more evolved organisms.', true, 'The lower layers are older and their organisms are simpler.'),
      mc('medium', 'Why do scientists need the rock sequence to be undisturbed?', ['Disturbance may change the order of the layers', 'Disturbance increases the number of the fossils', 'Disturbance changes the colour of all the rocks', 'Disturbance happens only at the bottom of the sea'], 'Imagine a pile of books that was turned upside down.')
    ] },
  { id: 'I11', lesson: 1, concept: 'Mass extinction',
    explain: 'In a mass extinction, a huge number of species die out in a relatively short period of time. For example, the mass extinction that happened about 66 million years ago wiped out approximately 75% of all species on Earth, including most dinosaur species.',
    variants: [
      term('The dying out of a huge number of species in a relatively short period of time.', 'Mass extinction', ['Natural selection', 'Geographical isolation', 'Adaptation'], 'It happened to the dinosaurs and to many other species with them.'),
      mc('easy', 'How did scientists discover that mass extinctions had happened?', ['By studying the fossil record', 'By reading ancient human books', 'By watching the stars at night', 'By measuring today\'s temperature'], 'Where do organisms appear and then disappear?'),
      t(15, 'Most species of which organisms died out about 66 million years ago?', ['Dinosaurs', 'Insects', 'Fish'], 'Huge reptiles whose skeletons we see in museums.'),
      why('medium', 'Scientists inferred from rock layers that a mass extinction had occurred.', ['Because fossils of many organisms', 'are found in particular layers,', 'then they disappear completely', 'from the higher layers'], ['then they increase'], 'Follow the layers from bottom to top.'),
      tf('A mass extinction takes a very long time, and only one species dies out.', false, 'Think about the word "mass".')
    ] },
  { id: 'I12', lesson: 1, concept: 'Hypotheses about the causes of mass extinction',
    explain: 'Hypotheses that explain mass extinctions include cosmic catastrophes such as meteorite impacts, severe climate changes and shifts in atmospheric composition, massive volcanic activity, and changes in sea level and the shaping of continents.',
    variants: [
      multi('easy', 'Which of the following are possible causes of mass extinction?', ['Meteorite impacts', 'Massive volcanic activity', 'Severe climate changes'], ['Abundant food'], 'Look for the catastrophes.'),
      mc('easy', 'Which of the following factors may lead to mass extinction?', ['Severe environmental changes', 'Geographical isolation', 'Abundant food supply', 'Increased biodiversity'], 'What is too hard for many organisms to survive?'),
      tf('Geographical isolation is one of the main causes of mass extinction.', false, 'When groups are separated, do species disappear or do new ones appear?'),
      t(15, 'A meteorite impact is an example of:', ['Cosmic catastrophes', 'Volcanic activity', 'Changes in sea level'], 'Where does a meteorite come from?'),
      match('medium', 'Match each hypothesis with an example.', [['Cosmic catastrophe', 'A huge meteorite hits Earth'], ['Massive volcanic activity', 'Lava and thick ash come out'], ['Shift in atmospheric composition', 'The percentages of gases change']], 'Read each example and look for its source.')
    ] },
  { id: 'I13', lesson: 1, concept: 'Evolutionary relationships',
    explain: 'Palaeontology works together with anatomy and genetics to identify the links between ancient organisms and those living today. The book\'s example: the modern Asian elephant is the closest relative to the extinct mammoth, as they both share a common ancestor that lived in ancient times.',
    variants: [
      mc('easy', 'Which animal living today is the closest relative to the extinct mammoth?', ['The Asian elephant', 'The rhinoceros', 'The hippopotamus', 'The Arabian horse'], 'It has a trunk and tusks.'),
      multi('medium', 'Which sciences work together to identify the links between ancient and recent organisms?', ['Palaeontology', 'Anatomy', 'Genetics'], ['Astronomy'], 'Look for the sciences that study organisms.'),
      tf('The fossil record denies any evolutionary link between the Asian elephant and the extinct mammoth.', false, 'What does the book say these two animals share?'),
      t(14, 'According to the book, what do the Asian elephant and the mammoth share?', ['A common ancestor', 'A time of extinction', 'A life in the sea'], 'What links cousins to each other?')
    ] },
  { id: 'I14', lesson: 1, concept: 'Inferring ancient environments',
    explain: 'Fossil skeletons of primitive whales in Wadi Al-Hitan in Fayoum indicate that the region was once covered by an ancient sea. The Petrified Forest in Cairo indicates that the region was once a humid forest, and that its climate has changed from humid to dry.',
    variants: [
      mc('easy', 'What do the whale skeletons in Wadi Al-Hitan in Fayoum indicate?', ['The region was once covered by an ancient sea', 'The region was once a high mountain of ice', 'The region was once a very active volcano', 'The region has always been a dry desert'], 'Where do whales live?'),
      mc('easy', 'Petrified tree trunks were found in a dry desert region. Which climate change occurred there?', ['From humid to dry', 'From dry to humid', 'From cold to frozen', 'There was no change'], 'What do thick forests need to grow?'),
      t(14, 'In which governorate is Wadi Al-Hitan?', ['Fayoum', 'Luxor', 'Damietta', 'Cairo'], 'Lake Qarun is in this governorate.'),
      match('medium', 'Match each place with what it was in the past.', [['Wadi Al-Hitan', 'An ancient sea'], ['The Petrified Forest', 'A humid forest']], 'Which fossils are found in each place?'),
      why('medium', 'The Petrified Forest east of Maadi helps conclude climate change in that region.', ['Because the petrified trunks', 'indicate a humid forest in the past,', 'while the region is dry today,', 'so the climate has changed'], ['so the climate is constant'], 'Compare the past with the present.')
    ] },
  { id: 'I15', lesson: 1, concept: 'Causes of the diversity of life forms',
    explain: 'Scientists explain the diversity of organisms and the emergence of new species by several causes, including adaptation to new and different environments, natural selection, accumulated genetic mutations and geographical isolation.',
    variants: [
      multi('easy', 'Which of the following are causes of the diversity of life forms over time?', ['Adaptation to new environments', 'Accumulated genetic mutations', 'Geographical isolation'], ['Meteorite impacts'], 'Leave out the one that makes organisms disappear.'),
      mc('easy', 'What results when organisms adapt to different environments, such as the deep sea, forests and deserts?', ['Different species evolve', 'All species disappear', 'Reproduction stops', 'All organisms look alike'], 'Each environment suits special traits.'),
      tf('Natural selection may occur gradually over long periods of time.', true, 'Do species usually change in one day?'),
      table('medium', 'Classify each factor: does it lead to diversity or to mass extinction?', ['Diversity of life', 'Mass extinction'], [['Natural selection', 0], ['Massive volcanic activity', 1], ['Genetic mutations', 0], ['A huge meteorite impact', 1]], 'Does the factor add species or remove them?'),
      t(15, 'Which of the following is a cause of the emergence of new species?', ['Genetic mutations', 'Cosmic catastrophes', 'Natural tar'], 'They are changes in the DNA.')
    ] },
  { id: 'I16', lesson: 1, concept: 'Geographical isolation',
    explain: 'Geographical isolation is the separation of a group of organisms from the rest of their species by a natural barrier, such as a mountain range, a wide river or a deep valley. Over time, this may produce different species from a single species.',
    variants: [
      term('The separation of a group of organisms from the rest of their species by a natural barrier.', 'Geographical isolation', ['Mass extinction', 'Natural selection', 'Comparative anatomy'], 'Think of a wide river that divides one herd into two.'),
      multi('easy', 'Which of the following are natural barriers that cause geographical isolation?', ['A wide river', 'A mountain range', 'A deep valley'], ['A garden wall'], 'Leave out what humans built.'),
      order('medium', 'Arrange the steps by which a new species emerges after geographical isolation.', ['Interruption of gene flow', 'Accumulation of independent mutations', 'Natural selection and adaptation', 'Emergence of a new species'], 'The first thing that stops is mating between the two groups.'),
      mc('medium', 'What does the interruption of gene flow between two groups mean?', ['Mating and gene transfer between them stop', 'All the individuals of the two groups die', 'Mating between the two groups increases', 'The two groups become completely alike'], 'The barrier does not let them meet.'),
      t(16, 'If the differences between two isolated groups increase greatly, mating between them:', ['may become impossible', 'becomes much easier', 'is not affected at all'], 'By then, each group is a different species.')
    ] },
  { id: 'I17', lesson: 1, concept: 'Comparative anatomy',
    explain: 'Comparative anatomy is studying the similarities and differences in the body structures of different species. It helps scientists conclude evolutionary relationships among organisms.',
    variants: [
      term('Studying the similarities and differences in the body structures of different species.', 'Comparative anatomy', ['Absolute dating', 'Artificial selection', 'Rock record'], 'We put two skeletons side by side and look at the bones.'),
      mc('easy', 'What does comparative anatomy help scientists do?', ['Conclude evolutionary relationships', 'Find the age of a rock in years', 'Measure the heat inside the Earth', 'Predict when earthquakes will occur'], 'Here we compare bodies.'),
      tf('The more similar the internal structures of two species are, the closer their evolutionary relationship.', true, 'Who are more alike: close relatives or distant ones?'),
      t(15, 'Which similarity matters most to scientists when they decide how closely two species are related?', ['Internal structure', 'Body colour', 'Place of living'], 'Distant organisms may look alike only from the outside.')
    ] },
  { id: 'I18', lesson: 1, concept: 'Homologous structures',
    explain: 'Homologous structures are organs that share the same basic structure, though their functions may differ, such as the human arm, the bat wing and the whale flipper. The book says this similarity is evidence that helps scientists classify these organisms as mammals.',
    variants: [
      term('Organs that share the same basic structure, although their functions may differ.', 'Homologous structures', ['Analogous structures', 'Transitional fossils', 'Index fossils'], 'The bones are arranged in the same way, but the job is different.'),
      mc('easy', 'Which of the following is an example of homologous structures?', ['A whale flipper and a human arm', 'A butterfly wing and a bird wing', 'A bat wing and an insect wing', 'A fish fin and a bat wing'], 'Look for the limbs of two mammals.'),
      mc('medium', 'Why do the bat wing and the whale flipper have different functions although their bones are similar?', ['Each is adapted to a different environment', 'The whale belongs to the class of fish', 'The bat belongs to the class of birds', 'Their bones are made of two materials'], 'One of them flies and the other swims.'),
      why('medium', 'According to the book, the structural similarity between a whale\'s forelimb and a human arm is evidence of a common ancestor.', ['Because the overall bone structure', 'is similar in both,', 'despite the difference in', 'the function of each limb'], ['the colour of each limb'], 'Compare the bones first, then the job.'),
      t(15, 'To which class do both the whale and the bat belong?', ['Mammals', 'Fish', 'Birds', 'Insects'], 'They feed their young on milk.')
    ] },
  { id: 'I19', lesson: 1, concept: 'Analogous structures',
    explain: 'Analogous structures are similar in function but not in structure, such as the wings of the pterosaur, the bat and the butterfly. The presence of a wing does not indicate a shared evolutionary origin; rather, it indicates adaptation to similar environments.',
    variants: [
      term('Structures that are similar in function but not in structure.', 'Analogous structures', ['Homologous structures', 'Trace fossils', 'Genetic mutations'], 'Such as the wing of a butterfly and the wing of a bat.'),
      table('medium', 'Compare the two types of structures.', ['Homologous', 'Analogous'], [['Same basic structure', 0], ['Similar in function only', 1], ['Butterfly wing and bat wing', 1], ['Bat wing and whale flipper', 0]], 'Start by asking: are the bones similar?'),
      mc('medium', 'Two flying organisms have wings. One wing is supported by bones, and the other is an extension of the exoskeleton. What can be inferred?', ['They do not share a recent common ancestor', 'They have very strong evolutionary links', 'They are one species isolated geographically', 'They are one species changed by mutations'], 'The internal structure is completely different.'),
      tf('The presence of wings in the bat and the butterfly indicates a shared evolutionary origin.', false, 'Compare what supports each wing from the inside.'),
      t(15, 'What does a similar wing function in organisms with different structures indicate?', ['Adaptation to similar environments', 'Belonging to one single species', 'Living at exactly the same time'], 'All of them needed to fly.')
    ] },
  { id: 'I20', lesson: 1, concept: 'The structure of three wings',
    explain: 'The wing of a pterosaur is supported by a single long finger attached to a skin membrane, and a bat wing is supported by four long spread fingers. In insects, the wing is an extension of the body\'s exoskeleton. It contains no bones or muscles and is moved by thoracic muscles.',
    variants: [
      match('medium', 'Match each organism with what supports its wing.', [['Pterosaur', 'A single long finger'], ['Bat', 'Four long spread fingers'], ['Butterfly', 'An extension of the exoskeleton']], 'Start with the insect: it has no bones.'),
      mc('easy', 'What moves the wing of an insect?', ['Thoracic muscles', 'Muscles inside the wing', 'Finger bones', 'Tail muscles'], 'The wing itself contains no muscles.'),
      t(14, 'How many fingers support the wing of a pterosaur?', ['One', 'Two', 'Four', 'Five'], 'Fewer than the fingers in a bat wing.'),
      t(14, 'To which group did the extinct pterosaur belong?', ['Reptiles', 'Mammals', 'Insects', 'Fish'], 'It is the group of lizards.'),
      tf('There are bones inside a butterfly wing that support it.', false, 'Do insects have bones?')
    ] },
  { id: 'I21', lesson: 1, concept: 'Importance of comparative anatomy',
    explain: 'Comparative anatomy helps in identifying common ancestors (modern birds and theropods), understanding the evolutionary pathways of organs (jaw bones in reptiles and middle-ear bones in mammals) and reconstructing extinct organisms (Archaeopteryx).',
    variants: [
      multi('easy', 'Which of the following are benefits of the anatomical comparison between ancient and recent organisms?', ['Identifying common ancestors', 'Understanding the evolutionary pathways of organs', 'Reconstructing extinct organisms'], ['Finding the age of rocks in years'], 'Leave out the one that needs radioactive elements.'),
      multi('medium', 'Which traits do modern birds share with the dinosaurs called theropods?', ['Hollow bones', 'Body posture', 'Feathers'], ['Living in the sea'], 'Think of traits that you see in birds.'),
      mc('medium', 'According to the book, what did jaw bones in reptiles evolve into in mammals?', ['Middle-ear bones', 'Tail bones', 'Chest ribs', 'Wing bones'], 'They are tiny and help us hear.'),
      mc('easy', 'How do scientists visualize what an extinct animal looked like?', ['By comparing its skeleton with those of living animals', 'By asking the people who once saw the animal alive', 'By looking at old photographs taken of the animal', 'By looking only at the colour of the rock around it'], 'What is left of it?'),
      t(15, 'What did the dinosaurs called theropods feed on?', ['Meat', 'Grass', 'Fruits'], 'The book describes them as carnivorous.')
    ] },
  { id: 'I22', lesson: 1, concept: 'Transitional fossils',
    explain: 'A transitional fossil shows structures shared by two groups of organisms, such as Archaeopteryx: it had teeth and a bony tail like reptiles, and feathered wings like birds. This supports the concept of a gradual evolutionary transition.',
    variants: [
      mc('easy', 'Scientists discovered a fossilized organism with both reptile-like and bird-like traits. What is this type of fossil called?', ['Transitional fossil', 'Index fossil', 'Trace fossil', 'Cast fossil'], 'It is like a middle stage between two groups.'),
      table('medium', 'Traits of Archaeopteryx: which are like reptiles and which are like birds?', ['Reptiles', 'Birds'], [['Teeth', 0], ['Feathered wings', 1], ['A bony tail', 0]], 'Have you ever seen a sparrow with teeth?'),
      t(14, 'An example of a transitional fossil is:', ['Archaeopteryx', 'A trilobite', 'A mammoth'], 'It had both feathers and teeth.'),
      mc('medium', 'What does the Archaeopteryx fossil support?', ['A gradual transition between reptiles and birds', 'The hypothesis that a meteorite hit the Earth', 'The law of superposition in the rock layers', 'The way in which the half-life is calculated'], 'Which two groups do its traits come from?'),
      tf('Archaeopteryx had teeth like reptiles.', true, 'Its traits come from two groups.')
    ] },
  { id: 'I23', lesson: 1, boss: true, concept: 'The fossil record challenge',
    explain: 'Link the type of fossil and how it was preserved with its place in the layers and the environment in which the organism lived.',
    variants: [
      z(mc('hard', 'Fish fossils were found in a layer, and above it is a layer with petrified tree trunks. The layers are undisturbed. How did the region change?', ['From a water environment to a forest', 'From a forest to a water environment', 'From a dry desert to a deep sea', 'The environment did not change'], 'Start reading from the lower layer.')),
      z(mc('hard', 'We have an insect preserved in amber and a footprint in mud. Why does the insect tell us more about the tissues of the organism?', ['Its body itself is preserved', 'It is much larger in size', 'It is always the younger one', 'Amber is a radioactive mineral'], 'What is left of the organism in each case?')),
      z(mc('hard', 'A wide river separated a herd into two groups for a very long time. Then the river dried up and the groups met, but they could not mate. What is the explanation?', ['They have become two different species', 'A mass extinction happened to them both', 'No genetic mutations happened in them', 'Gene flow continued between the groups'], 'What accumulated in each group during the separation?')),
      z(mc('hard', 'Two organisms have limbs with similar bones: one digs and the other swims. What type of structures are these, and what do they indicate?', ['Homologous; they indicate an evolutionary link', 'Analogous; they indicate an evolutionary link', 'Homologous; they do not indicate any link', 'Analogous; they do not indicate any link'], 'Compare the structure first, then the function.')),
      z(multi('hard', 'What can we conclude from whale skeletons in a desert?', ['The region was once a sea', 'The environment of the region has changed'], ['Whales walked in the desert', 'Earth\'s surface has not changed'], 'Where does a whale live, and where was it found?'))
    ] },
  { id: 'I24', lesson: 1, bonus: true, concept: 'Enrichment: the Geological Museum in Cairo',
    explain: 'The Egyptian Geological Museum contains samples of igneous, metamorphic and sedimentary rocks, and fossils of animals and plants. Its exhibits include a complete skeleton of an ancient whale, a Moon-rock sample and a meteorite from Mars.',
    variants: [
      multi('easy', 'Which of the following are exhibits of the Geological Museum in Cairo?', ['A skeleton of an ancient whale', 'A Moon-rock sample', 'A meteorite from Mars'], ['A spaceship'], 'The museum shows rocks and fossils.'),
      match('medium', 'Match each exhibit with the place it came from.', [['A rare meteorite', 'Mars'], ['A sample of rock', 'The Moon'], ['The whale skeleton', 'An ancient sea']], 'Where do whales live?')
    ] },

  /* ---------- Lesson 2 · Geologic Time (pages 95-102) ---------- */
  { id: 'J1', lesson: 2, concept: 'The rock record',
    explain: 'The rock record is all rock layers and formations in Earth\'s crust. Together, the rock record and the fossil record help scientists infer past environmental and climatic changes and organize major geologic events.',
    variants: [
      term('All rock layers and formations in Earth\'s crust.', 'Rock record', ['Fossil record', 'Absolute age', 'Radioactivity'], 'The definition is about layers, not about remains of organisms.'),
      table('easy', 'To which record does each of the following belong?', ['Fossil record', 'Rock record'], [['A discovered dinosaur tooth', 0], ['A layer of limestone', 1], ['An insect in amber', 0], ['A sequence of coloured layers', 1]], 'Is it the remains of an organism, or is it rock?'),
      tf('The rock record helps scientists infer past climatic changes on Earth.', true, 'Each layer formed under special conditions.'),
      t(15, 'How did scientists learn about events that occurred before humans existed?', ['By studying rocks and fossils', 'By reading very old books', 'By taking photographs'], 'What is left from those times?')
    ] },
  { id: 'J2', lesson: 2, concept: 'The geologic time scale',
    explain: 'Scientists have divided Earth\'s history into time units based on rock and fossil evidence. This division is known as the geologic time scale. It helps us understand the sequence of major events, such as geologic changes, the appearance of different organisms and major mass extinctions.',
    variants: [
      mc('easy', 'What is meant by the geologic time scale?', ['A division of Earth\'s history into time periods', 'A device used to measure time in the past', 'A method for determining the density of rocks', 'A table showing the order of minerals'], 'The idea is like years, months and days.'),
      multi('medium', 'Which events does the geologic time scale help us put in order?', ['The appearance of different living organisms', 'Major mass extinctions', 'Changes that occurred over millions of years'], ['Train timetables'], 'Look for events in Earth\'s history.'),
      mc('easy', 'On what basis did scientists divide Earth\'s history into time units?', ['Rock and fossil evidence', 'The movement of the Moon', 'The number of continents', 'The colour of the sky'], 'What do they study in the layers?'),
      tf('The geologic time scale is a device that scientists carry in the desert.', false, 'Is it a tool, or is it a way of dividing history?')
    ] },
  { id: 'J3', lesson: 2, concept: 'Units of the geologic time scale',
    explain: 'The units of the geologic time scale from largest to smallest are eons, eras, periods and epochs. Each eon is divided into several eras, each era into several periods, and each period into several epochs.',
    variants: [
      order('easy', 'Arrange the units of the geologic time scale from largest to smallest.', ['Eons', 'Eras', 'Periods', 'Epochs'], 'Start with the unit that is divided into all the others.'),
      F({ kind: 'units', at: 0 }, t(15, 'Which unit is missing from the largest box?', ['Eon', 'Century', 'Day', 'Month'], 'It is divided into several eras.'), 'Four boxes inside each other for the units of time; the largest one has a question mark'),
      F({ kind: 'units', at: 2 }, mc('easy', 'Which unit is missing from the drawing?', ['Period', 'Eon', 'Year', 'Century'], 'It is smaller than an era and is divided into epochs.'), 'Four boxes inside each other for the units of time; the third one has a question mark'),
      fill('easy', 'Each era is divided into several ___.', ['periods', 'eons', 'eras', 'centuries'], 'It is the next smaller unit.'),
      tf('An epoch is larger than a period.', false, 'Each period is divided into several epochs.')
    ] },
  { id: 'J4', lesson: 2, concept: 'Eras of the Phanerozoic Eon',
    explain: 'The Phanerozoic Eon is divided into three eras: the Paleozoic Era, then the Mesozoic Era, then the Cenozoic Era.',
    variants: [
      order('easy', 'Arrange the eras of the Phanerozoic Eon from oldest to youngest.', ['Paleozoic Era', 'Mesozoic Era', 'Cenozoic Era'], '"Meso" means middle.'),
      t(14, 'Into how many eras is the Phanerozoic Eon divided?', ['Three', 'Two', 'Five', 'Ten'], 'Count them: Paleozoic, then …'),
      mc('easy', 'Which of the following is NOT an era of the Phanerozoic Eon?', ['Glacial Era', 'Paleozoic Era', 'Mesozoic Era', 'Cenozoic Era'], 'The real names describe stages of life: ancient, middle and recent.')
    ] },
  { id: 'J5', lesson: 2, concept: 'The Red Sea and Uweinat mountains',
    explain: 'The Red Sea and Uweinat mountains formed from igneous rocks, such as granite, and metamorphic rocks. Deep within Earth, igneous rocks form through cooling of magma, while metamorphic rocks form under intense heat and pressure. These rocks are among the oldest rocks formed on Earth.',
    variants: [
      match('easy', 'Match each type of rock with the way it forms.', [['Igneous rocks', 'Cooling of magma'], ['Metamorphic rocks', 'Intense heat and pressure']], 'The word "igneous" comes from a word that means fire.'),
      t(14, 'Granite is an example of:', ['Igneous rocks', 'Sedimentary rocks', 'Metamorphic rocks'], 'It formed when magma cooled.'),
      mc('medium', 'The Red Sea mountains are made of granite and metamorphic rocks. What can we conclude?', ['Their rocks formed deep within Earth', 'Their rocks formed from desert sand', 'They were once a large coral reef', 'They fell to Earth from space'], 'Where are magma and intense pressure found?'),
      tf('The rocks of the Red Sea mountains are among the youngest rocks formed on Earth.', false, 'They are parts of the early crust.')
    ] },
  { id: 'J6', lesson: 2, concept: 'Basalt over limestone in Abu Rawash',
    explain: 'Basalt is an igneous rock that indicates past volcanic activity, whereas limestone is a sedimentary rock that usually forms on the floor of a marine environment. The basalt layer overlying limestone in Abu Rawash indicates that the area was once covered by sea water that later retreated, followed by volcanic eruptions.',
    variants: [
      mc('easy', 'What does the presence of basalt in an area indicate?', ['Past volcanic activity', 'An ancient humid forest', 'Very heavy rainfall', 'A layer of permafrost'], 'Basalt is an igneous rock.'),
      t(15, 'Where does limestone usually form?', ['On the floor of a sea', 'On mountain peaks', 'Inside volcanoes'], 'It is a sedimentary rock that may contain shells.'),
      order('medium', 'Arrange the events of the Abu Rawash area from oldest to youngest.', ['Sea water covered the area', 'Limestone formed', 'The sea water retreated', 'Volcanoes erupted and basalt formed'], 'The lower layer formed first.'),
      mc('medium', 'Look at the picture: black rock lies over light-coloured rock. If the black rock is basalt and the light one is limestone, which came first?', ['The sea', 'The volcano', 'Both at the same time'], 'Read from bottom to top.')
    ] },
  { id: 'J7', lesson: 2, concept: 'Marine fossils on mountain peaks',
    explain: 'Marine fossils form only on the floors of seas and oceans. Their presence on the high peaks of the Himalayan mountains indicates that the area was once a sea floor. When tectonic plates collided, this floor was uplifted to form mountain ranges, carrying the fossils with it.',
    variants: [
      mc('easy', 'What does the presence of marine fossils on the high peaks of the Himalayan mountains indicate?', ['The area was once a sea floor', 'Fish once lived on mountains', 'Humans carried the shells there', 'Earth\'s surface never changed'], 'Where do marine fossils form?'),
      mc('easy', 'What uplifted the ancient sea floor to form the Himalayan mountains?', ['Collision of tectonic plates', 'The impact of a meteorite', 'The blowing of strong winds', 'The melting of thick ice'], 'The parts of Earth\'s crust move.'),
      order('medium', 'Arrange what happened in the area of the Himalayas.', ['Organisms live in the sea', 'Fossils form on the sea floor', 'Tectonic plates collide', 'The floor is uplifted to form mountains'], 'Start with the organisms while they are alive.'),
      mc('medium', 'Marine fossils found in a present-day desert indicate that:', ['the region was once covered by water', 'destructive earthquakes occurred there', 'Earth\'s surface has not changed since it formed', 'the organisms moved to live in the desert'], 'Think of Wadi Al-Hitan.'),
      tf('Marine fossils can form on a mountain peak after it has been uplifted.', false, 'Where did these organisms live, and where were they buried?')
    ] },
  { id: 'J8', lesson: 2, concept: 'Evidence of extinction in rock layers',
    explain: 'The presence of a specific fossil type in a particular rock layer worldwide, followed by its complete disappearance from higher layers, indicates the extinction of those organisms.',
    variants: [
      F(ST(['#f3d58e', '', ''], ['#cdbb9a', '', ''], ['#d9705c', 'bone', 'X'], ['#8fb7ad', 'bone', '']), mc('easy', 'Bone fossils appear up to layer (X), then disappear from all higher layers worldwide. What can we conclude?', ['These organisms became extinct', 'These organisms appeared recently', 'These organisms increased in number', 'These organisms moved downwards'], 'There is no sign of them in later times.'), 'Four layers; bone fossils are only in the two lower layers'),
      match('medium', 'Match each piece of evidence with the event it shows.', [['Marine fossils on a mountain', 'A sea floor was uplifted'], ['Basalt over limestone', 'A sea, then a volcano'], ['Fossils that suddenly disappear worldwide', 'Mass extinction'], ['Granite and metamorphic rocks', 'Old rocks from deep within Earth']], 'Start with the evidence that has the word "marine".'),
      tf('If a type of fossil disappears from the higher layers worldwide, this indicates its extinction.', true, 'The higher layers are younger.')
    ] },
  { id: 'J9', lesson: 2, concept: 'Relative age of rocks',
    explain: 'The relative age of a rock determines whether the rock is older or younger than another rock, without determining its age in years. It is based on the law of superposition and index fossils.',
    variants: [
      term('Determining whether a rock is older or younger than another rock, without its age in years.', 'Relative age', ['Absolute age', 'Half-life', 'Fossil record'], 'It is like saying: my brother is older than me.'),
      multi('easy', 'What is the estimate of relative age based on?', ['The law of superposition', 'Index fossils'], ['Radioactive decay'], 'Leave out the one that gives a number of years.'),
      t(15, 'Which statement expresses a relative age?', ['This layer is older than that one', 'The rock is 50 million years old', 'The rock formed 1000 years ago'], 'Look for the statement that has no numbers.'),
      tf('Relative age gives the age of a rock in years.', false, 'Does it give us a number or an order?')
    ] },
  { id: 'J10', lesson: 2, concept: 'Law of superposition',
    explain: 'Law of superposition: in an undisturbed sequence of sedimentary rock layers, the oldest layers are at the bottom and the youngest are at the top.',
    variants: [
      mc('easy', 'What does the law of superposition state?', ['The oldest layers are at the bottom', 'The oldest layers are at the top', 'All the layers have the same age', 'The thickest layer is the oldest'], 'Which layer was deposited first?'),
      F(ST(['#e8a93c', 'bone', 'K'], ['#e7b7cf', '', ''], ['#b9673f', '', ''], ['#c99a7b', '', 'L'], ['#f0d9a8', 'amm', 'M'], ['#5f8f4d', '', ''], ['#f3cfa6', '', 'N']), order('easy', 'This rock sequence is undisturbed. Arrange the labeled layers from oldest to youngest.', ['N', 'M', 'L', 'K'], 'Start from the bottom of the drawing.'), 'Seven rock layers, four of them labeled with letters'),
      F(ST(['#e8a93c', 'bone', 'K'], ['#e7b7cf', '', ''], ['#b9673f', '', ''], ['#c99a7b', '', 'L'], ['#f0d9a8', 'amm', 'M'], ['#5f8f4d', '', ''], ['#f3cfa6', '', 'N']), mc('medium', 'Which layer is likely to contain fossils of more evolved organisms?', ['K', 'L', 'M', 'N'], 'More evolved organisms appeared in later times.'), 'Seven rock layers, four of them labeled with letters'),
      mc('medium', 'In an undisturbed rock sequence, a dinosaur fossil is found in a lower layer (X), and a mammal fossil in an overlying layer (Y). What can be concluded?', ['Rock layer X is older than rock layer Y', 'Rock layer Y is older than rock layer X', 'The two rock layers have the same age', 'Dinosaurs were heavier than mammals'], 'Which of the two layers is at the bottom?'),
      tf('The law of superposition applies to undisturbed sedimentary rock layers.', true, 'What if the layers were folded or turned over?')
    ] },
  { id: 'J11', lesson: 2, concept: 'Index fossils',
    explain: 'Index fossils are found in some sedimentary rock layers. They belonged to organisms that lived for a short period of time and were widely distributed geographically, before becoming extinct and not appearing in later geologic periods. Examples: trilobite fossils and ammonite fossils.',
    variants: [
      mc('easy', 'Which of the following is a characteristic of index fossils?', ['Wide geographic distribution and a short time range', 'Limited distribution in one region of the world only', 'Found in layers belonging to several geologic periods', 'Found in igneous and metamorphic rocks everywhere'], 'We need them in many places, but in one definite age only.'),
      multi('easy', 'Which of the following are examples of index fossils?', ['Trilobites', 'Ammonites'], ['Asian elephants', 'Bats'], 'Leave out the organisms that live today.'),
      mc('medium', 'Why can a fossil of an organism that lived for a very long time NOT be an index fossil?', ['It does not point to one definite time', 'It is always far too large to be moved', 'It can never become petrified in rock', 'It is found only in the sea water'], 'You will find it in many layers of different ages.'),
      t(15, 'In which type of rock are index fossils found?', ['Sedimentary', 'Igneous', 'Metamorphic'], 'It forms when clay and sand build up in layers.'),
      table('medium', 'Compare an index fossil with a transitional fossil.', ['Index', 'Transitional'], [['Shows the relative age of layers', 0], ['Has traits of two groups', 1], ['Such as trilobites', 0], ['Such as Archaeopteryx', 1]], 'One of them guides us to a time.')
    ] },
  { id: 'J12', lesson: 2, concept: 'Matching distant rock layers',
    explain: 'When the same index fossil is found in two distant rock layers, the two layers have the same relative age, even if the rocks above and below them are different. The layer containing the index fossil is used as a reference: the layer below it is older, and the layer above it is younger.',
    variants: [
      F({ kind: 'cliffs' }, mc('easy', 'Which organisms appeared first on Earth?', ['The organisms of fossil (Y)', 'The organisms of fossil (X)', 'They appeared at the same time'], 'Which of the two fossils is in a deeper layer?'), 'Two distant rock sequences with two index fossils, X and Y, and layers A, B, C and D'),
      F({ kind: 'cliffs' }, order('medium', 'Use the positions of index fossils (X) and (Y) to arrange the layers from oldest to youngest.', ['B', 'D', 'C', 'A'], 'Two layers that contain the same fossil have the same age.'), 'Two distant rock sequences with two index fossils, X and Y, and layers A, B, C and D'),
      mc('easy', 'The same index fossil was found in a layer in Fayoum and in a layer in Sinai. What can we conclude?', ['The two layers have the same relative age', 'The layer in Fayoum is the older of the two', 'The layer in Sinai is the older of the two', 'The two layers must be the same kind of rock'], 'The organism of an index fossil lived for a short time.'),
      tf('If the rocks above and below them are different, two layers can never have the same relative age.', false, 'What do we depend on: the kind of rock or the index fossil?'),
      t(16, 'Compared with the reference layer that contains an index fossil, the layer above it is:', ['younger', 'older', 'the same age'], 'Apply the law of superposition.')
    ] },
  { id: 'J13', lesson: 2, concept: 'Absolute age and radioactivity',
    explain: 'The absolute age is the actual age of rocks or fossils, and it is determined using radioactivity. Some minerals in rocks contain unstable radioactive elements, such as uranium-238 and carbon-14. Their nuclei emit radiation and transform into more stable elements.',
    variants: [
      mc('easy', 'Which of the following is an accurate method for determining the age of a rock sample in years?', ['Radioactive decay', 'Law of superposition', 'Index fossils', 'Comparative anatomy'], 'This method depends on unstable elements.'),
      multi('easy', 'Which of the following are radioactive elements used to determine absolute age?', ['Uranium-238', 'Carbon-14'], ['Silica', 'Amber'], 'There is a number beside the name of each one.'),
      mc('medium', 'What happens to the nuclei of radioactive elements when they emit radiation?', ['They transform into more stable elements', 'They increase in number inside the rock', 'They turn into very small living organisms', 'They change into a frozen layer of ice'], 'These nuclei are unstable at first.'),
      t(15, 'What do we call the actual age of a rock in years?', ['Absolute age', 'Relative age', 'Half-life'], 'It is the opposite of the age that depends on comparison.'),
      why('medium', 'Scientists use carbon-14 to determine the ages of some fossils.', ['Because it is a radioactive element', 'that decays at a constant rate,', 'so we measure what remains', 'and calculate the time that has passed'], ['because it never changes'], 'Think of a clock that runs steadily inside the fossil.')
    ] },
  { id: 'J14', lesson: 2, concept: 'Half-life',
    explain: 'The nuclei of each radioactive element decay gradually at a constant rate that is a characteristic of that element. The half-life is the time required for half the quantity of a radioactive element to decay.',
    variants: [
      term('The time required for half the quantity of a radioactive element to decay.', 'Half-life', ['Relative age', 'Absolute age', 'Eon'], 'Read the definition: how much of the quantity decays?'),
      F({ kind: 'decay', left: [16, 8] }, mc('easy', 'The orange squares represent the radioactive element. How many half-lives have passed between the two drawings?', ['One half-life', 'Two half-lives', 'Three half-lives', 'No time has passed'], 'Compare the number of orange squares before and after.'), 'Two grids of squares: 16 orange squares in the first and 8 in the second'),
      tf('Each radioactive element decays at a constant rate that is a characteristic of that element.', true, 'That is why it can be used like a clock.'),
      t(15, 'What does the rate of decay of a radioactive element depend on?', ['The type of element', 'The colour of the rock', 'The place of the rock'], 'Uranium has one rate, and carbon-14 has another.'),
      multi('medium', 'What do scientists measure in a rock to calculate the time that has passed since it formed?', ['The amount of radioactive element remaining', 'The quantity of its decay product'], ['The colour of the rock', 'The weight of the whole mountain'], 'We compare what is left with what was produced.')
    ] },
  { id: 'J15', lesson: 2, concept: 'Calculating with half-lives',
    explain: 'After each half-life, half of the quantity remains: 100%, then 50%, then 25%. If 50% remains, one half-life has passed.',
    variants: [
      mc('easy', 'A rock sample contains only 50% of the original quantity of a radioactive element. How many half-lives have passed?', ['One half-life', 'Two half-lives', 'Three half-lives', 'Four half-lives'], 'What is half of 100%?'),
      F({ kind: 'decay', left: [16, 4] }, mc('medium', 'The orange squares represent the radioactive element. How many half-lives have passed between the two drawings?', ['Two half-lives', 'One half-life', 'Three half-lives', 'Four half-lives'], 'Take half of 16, then half of the result, and count the steps.'), 'Two grids of squares: 16 orange squares in the first and 4 in the second'),
      mc('medium', 'A rock had 80 grams of a radioactive element. How much remains after one half-life?', ['40 grams', '80 grams', '20 grams', '160 grams'], 'Half of the quantity decays.'),
      mc('medium', 'The half-life of a radioactive element is 1000 years, and half of its quantity remains in a rock. How old is the rock?', ['1000 years', '500 years', '2000 years', '100 years'], 'How many half-lives must pass until half remains?'),
      fill('medium', 'After two half-lives, ___ of the original quantity of a radioactive element remains.', ['a quarter', 'a half', 'a third', 'all'], 'Halve the quantity twice.')
    ] },
  { id: 'J16', lesson: 2, concept: 'Comparing relative and absolute age',
    explain: 'Relative age shows the sequence of geologic events and which rock is older or younger, without years. It is based on the law of superposition and index fossils. Absolute age gives the actual age in years, using radioactivity. Using both methods gives a more accurate understanding of Earth\'s history.',
    variants: [
      table('medium', 'To which method does each description belong?', ['Relative age', 'Absolute age'], [['Gives the age in years', 1], ['Depends on the order of layers', 0], ['Depends on radioactivity', 1], ['Uses index fossils', 0]], 'Start with the description that needs numbers.'),
      mc('easy', 'What is the purpose of determining relative age?', ['Identifying the sequence of geologic events', 'Finding the exact number of years passed', 'Finding the density of the rock sample', 'Finding the original colour of the fossil'], 'We put the older and the younger in order.'),
      t(15, 'Which method answers the question: how many years old is this rock?', ['Absolute age', 'Relative age'], 'Which one gives a number?'),
      mc('medium', 'How does using both methods help?', ['We know the order of events and their ages in years', 'We know the colours of all the extinct organisms', 'We no longer need to study rocks and their layers', 'We can prevent earthquakes from happening again'], 'Add up what each method gives.')
    ] },
  { id: 'J17', lesson: 2, boss: true, concept: 'The Earth-dating challenge',
    explain: 'Read the layers from bottom to top, match distant layers by their index fossils, then use the half-life to find the years.',
    variants: [
      z(mc('hard', 'A rock has 25% of a radioactive element left. The half-life of this element is 3000 years. How old is the rock?', ['6000 years', '3000 years', '1500 years', '12000 years'], '100%, then 50%, then 25%: count the steps.')),
      z(F(ST(['#5a5f66', '', 'A'], ['#efe3c2', 'shell', 'B'], ['#c98f5e', 'leaf', 'C']), mc('hard', '(A) is basalt, (B) is limestone with shells, and (C) is a layer with plant leaves. What is the order of what happened in this area?', ['Land with plants, then a sea, then a volcano', 'A volcano, then a sea, then land with plants', 'A sea, then land with plants, then a volcano', 'Land with plants, then a volcano, then a sea'], 'Start from the lowest layer.'), 'Three layers: A is black, B is light with shells, C is brown with plant leaves')),
      z(mc('hard', 'Two rocks: 50% of a radioactive element remains in the first, and 25% of the same element remains in the second. Which rock is older?', ['The second, as more half-lives have passed', 'The first, as more of the element remains', 'The two rocks have exactly the same age', 'It is impossible to compare the two rocks'], 'As more time passes, what happens to the quantity that remains?')),
      z(mc('hard', 'An index fossil was found in a clay layer in one country and in a sand layer in another country. What is the correct conclusion?', ['The two layers have the same relative age', 'The clay layer is older than the sand layer', 'The sand layer is older than the clay layer', 'This fossil cannot be an index fossil'], 'Does the kind of rock matter here?')),
      z(multi('hard', 'There are ammonite fossils on a mountain peak. Which conclusions are correct?', ['The area was once a sea floor', 'Tectonic plate movement uplifted the old floor'], ['Ammonites lived on the mountain', 'This gives the age of the mountain in years'], 'Ammonites were marine organisms.'))
    ] },
  { id: 'J18', lesson: 2, bonus: true, concept: 'Enrichment: zircon crystals',
    explain: 'Zircon crystals found in some rocks in the Jack Hills of Australia are extremely hard and contain uranium, which decays over time into lead, so they act as an accurate geologic clock. Some of these crystals are about 4.4 billion years old, and Earth is about 4.6 billion years old.',
    variants: [
      mc('easy', 'Into what does the uranium in zircon crystals decay?', ['Lead', 'Gold', 'Iron', 'Silica'], 'It is a heavy grey metal.'),
      mc('medium', 'Why are zircon crystals described as a "geologic clock"?', ['They help determine age', 'They are round in shape', 'They make a ticking sound', 'They turn around themselves'], 'What do we use a clock for?'),
      mc('easy', 'About how old is Earth?', ['4.6 billion years', '4.6 million years', '4600 years', '46 billion years'], 'A little older than the oldest zircon crystals (4.4 billion years).')
    ] }
];

/* The same generated pictures as the Arabic file (science/assets/p3h_*.webp). The label never states the answer. */
const SCENE = {
  mammoth_ice: ['A huge animal with two tusks inside a clear block', 'p3h_mammoth_ice'], footprint: ['A three-toed shape sunk into rock', 'p3h_footprint'], mold: ['A spiral hollow in rock', 'p3h_mold'],
  logs: ['Cylinder-shaped pieces on desert sand', 'p3h_logs'], whale_bones: ['Large bones lying on the sand', 'p3h_whale_bones'], meteor: ['An ancient plain and a bright object in the sky', 'p3h_meteor'],
  volcano: ['A mountain with lava coming out of it', 'p3h_volcano'], jelly: ['A clear creature swimming in water', 'p3h_jelly'], amber: ['A clear golden block with an insect inside', 'p3h_amber'],
  bones: ['A skeleton in rock', 'p3h_bones'], clay: ['A shell beside a piece of clay', 'p3h_clay'], plaster: ['A hand pouring a white liquid into a hollow', 'p3h_plaster'],
  museum: ['A hall with rocks and a skeleton', 'p3h_museum'], layers: ['A cliff of many colours', 'p3h_layers'], deer: ['Two groups of deer on the two banks of a river', 'p3h_deer'],
  archaeo: ['A winged creature on a branch', 'p3h_archaeo'], theropod: ['A creature walking on two feet', 'p3h_theropod'], bat: ['A creature flying in the evening', 'p3h_bat'],
  butterfly: ['An insect on a flower', 'p3h_butterfly'], whale: ['A huge creature swimming', 'p3h_whale'], geologist: ['A man examining rock with a brush', 'p3h_geologist'],
  tools: ['Digging tools on the sand', 'p3h_tools'], granite: ['Rugged mountains beside the sea', 'p3h_granite'], basalt: ['Black rock over light-coloured rock', 'p3h_basalt'],
  himalaya: ['High peaks and a rock with shells', 'p3h_himalaya'], rocklab: ['A rock sample under a device in a laboratory', 'p3h_rocklab'], zircon: ['A small red crystal and tweezers', 'p3h_zircon'],
  trilobite: ['An oval fossil in rock', 'p3h_trilobite'], nature: ['Different animals in nature', 'p3h_nature'], carbon: ['A piece of wood and a bone on a laboratory tray', 'p3h_carbon'],
  tar: ['A sticky black pool with bones in it', 'p3h_tar'], tunnels: ['Winding lines on rock', 'p3h_tunnels'], pterosaur: ['A creature flying over the sea', 'p3h_pterosaur'],
  continents: ['Planet Earth from space', 'p3h_continents'], cast: ['A solid spiral shape on a cloth', 'p3h_cast']
};
const ADD = {
  I1: { 1: 'tools', 2: 'bones' }, I2: { 1: 'bones', 5: 'jelly' }, I3: { 3: 'tar', 5: 'mammoth_ice' }, I4: { 2: 'amber', 3: 'geologist' }, I5: { 1: 'footprint', 5: 'tunnels' }, I6: { 3: 'cast', 6: 'mold' }, I7: { 2: 'clay', 4: 'plaster' }, I8: { 5: 'logs', 2: 'logs' }, I9: { 2: 'museum' }, I10: { 6: 'layers' }, I11: { 2: 'geologist' }, I12: { 2: 'volcano', 4: 'meteor' }, I13: { 2: 'museum' }, I14: { 1: 'whale_bones', 3: 'whale_bones', 5: 'logs' }, I15: { 1: 'nature' }, I16: { 4: 'deer', 5: 'deer' }, I17: { 2: 'bones' }, I18: { 3: 'bat', 5: 'whale' }, I19: { 4: 'butterfly' }, I20: { 2: 'butterfly', 3: 'pterosaur' }, I21: { 4: 'museum', 5: 'theropod' }, I22: { 4: 'archaeo' }, I23: { 5: 'whale_bones', 3: 'deer' }, I24: { 1: 'museum' }, J1: { 3: 'layers', 4: 'geologist' }, J2: { 1: 'continents', 3: 'layers' }, J5: { 2: 'granite', 4: 'granite' }, J6: { 1: 'basalt', 4: 'basalt' }, J7: { 1: 'himalaya', 2: 'himalaya' }, J9: { 4: 'layers' }, J11: { 4: 'trilobite', 3: 'tools' }, J13: { 1: 'geologist', 5: 'carbon' }, J14: { 5: 'rocklab' }, J16: { 3: 'geologist' }, J18: { 1: 'zircon', 2: 'zircon' }
};
window.IDEAS.forEach(idea => Object.entries(ADD[idea.id] || {}).forEach(([n, k]) => {
  const v = idea.variants[n - 1];
  Object.assign(v, { fig: 'p3Photo', pic: { src: [SCENE[k][1]], label: SCENE[k][0] } });
}));
})();
