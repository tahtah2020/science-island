/* Human Growth and Reproduction · Grade 5 Science · English school book (first term 2026/2027, pages 64-71)
   Lessons: 1 Stages of Human Growth (64-65) · 2 Similarities between Parents and Children (66-67) · 3 Conditions for Healthy Growth (68-71)
   Idea letters (one per lesson): O = lesson 1 · Q = lesson 2 · U = lesson 3
   Rules: answers of mc/fill at index 0 (the page shuffles) · one Boss idea per lesson (every variant mode:'boss') · about a third timed
          distractors = real misconceptions · term/fix answers ≤ 18 letters · core and Boss only from the school book
   Review notes for the owner:
   - The book prints features only for infancy and childhood, so no question asks about the features of youth, adulthood or old age.
     The five stages are asked only as an ordered list. The pictures of the stages (lifeStages) are original drawings; the questions that tap them ask only about infancy and childhood.
   - Exercise 2(2) of lesson 3 (page 71): "the body gets (bigger), and the body becomes (stronger) and more complex" is taken from the Point text on page 65.
   - Not asked: the open activities (observe people, discuss, draw yourself, give advice, reflect on your life) and Exercise 5 (page 71, "what will happen if you only eat snacks…"), which has no printed answer.
   - Pages 66-67 print no more than: children inherit features from their father and mother; the photo and the family discussion are open. */
window.CHAPTER = { id: 'g5-lang-ch6', title: 'Human Growth and Reproduction', grade: 'Grade 5', track: 'Languages' };

window.IDEAS = [
  /* ---------- Lesson 1 · Stages of Human Growth ---------- */
  { id: 'O1', lesson: 1, concept: 'Reproduction keeps life going',
    explain: 'Reproduction is one of the ways for life to continue and for the species to be preserved. Through reproduction, humans remain on Earth, and life continues across generations.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'Which process produces new individuals?', q: 'Through ___, humans remain on Earth and life continues across generations.', options: ['reproduction', 'germination', 'pollination'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Think about what happens to a kind of living thing if no new ones are born.', q: 'Why is reproduction important?', options: ['It lets life continue and the species be preserved', 'It makes the body grow bigger', 'It helps humans sleep', 'It makes people look alike'], answer: 0 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Think about how generations carry on.', q: 'Reproduction is one of the ways for life to continue.', answer: 0 }
    ] },
  { id: 'O2', lesson: 1, concept: 'What growth is',
    explain: 'Growth is a change that happens to living organisms like humans, animals, and plants. As time passes, their bodies become bigger, stronger, and more complex.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'What happens to the size of your body over time?', q: 'As time passes, the body of a living organism gets ___.', options: ['bigger', 'smaller', 'lighter'], answer: 0 },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'The body changes over time.', q: 'As time passes, the body becomes ___ and more complex.', options: ['stronger', 'weaker', 'simpler'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Do animals and plants grow too?', q: 'Which living things grow?', options: ['Humans, animals and plants', 'Only humans', 'Only animals', 'Only plants'], answer: 0 },
      { type: 'tf', mode: 'normal', level: 'medium', hint: 'Has your body changed since you were a baby?', q: 'The human body stays small and does not change.', answer: 1 }
    ] },
  { id: 'O3', lesson: 1, concept: 'The stages of human growth',
    explain: 'The human body continues to change through clearly defined stages: infancy, childhood, youth, adulthood and old age.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Think of the first and the last stages, then place the ones between.', q: 'Which is the correct order for the stages of human growth?', options: ['Infancy, childhood, youth, adulthood, old age', 'Childhood, youth, infancy, adulthood, old age', 'Infancy, youth, childhood, adulthood, old age'], answer: 0 },
      { type: 'order', mode: 'normal', level: 'medium', hint: 'Start with infancy and end with the last stage.', q: 'Put the stages of human growth in order.', items: ['Adulthood', 'Infancy', 'Old age', 'Youth', 'Childhood'], answer: [1, 4, 3, 0, 2] },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', hint: 'After childhood, a person grows older.', q: 'Which stage comes right after childhood?', options: ['Youth', 'Infancy', 'Old age', 'Adulthood'], answer: 0 },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'The last stage of life.', q: 'After childhood, human growth continues through youth, adulthood and old ___.', options: ['age', 'time', 'year'], answer: 0 }
    ] },
  { id: 'O4', lesson: 1, concept: 'Infancy',
    explain: 'Infancy starts at birth, after about 9 months inside the mother’s body. Infants are very small and completely depend on their mothers for food, care and protection.',
    variants: [
      { type: 'term', mode: 'normal', level: 'medium', hint: 'The stage right after birth.', q: 'The stage right after birth, when a baby completely depends on its mother’s milk and care.', answer: 'Infancy' },
      { type: 'mc', mode: 'normal', level: 'easy', hint: 'The number is close to nine.', q: 'About how long does a baby spend inside the mother’s body before birth?', options: ['About 9 months', 'About 9 weeks', 'About 9 days', 'About 9 years'], answer: 0 },
      { type: 'tap', diagram: 'lifeStages', mode: 'timed', seconds: 15, level: 'easy', hint: 'Think about who needs the mother’s milk and complete care.', q: 'Tap the stage when humans are very small and depend on their mothers for food, care and protection.', answer: 'infancy' },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'A mother gives a baby food, care and…', q: 'Infants depend on their mothers for food, care and ___.', options: ['protection', 'homework', 'exercise'], answer: 0 }
    ] },
  { id: 'O5', lesson: 1, concept: 'Childhood',
    explain: 'Childhood is the stage when humans start walking, talking, and going to school. Their bones and muscles get stronger.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'What does a child do when growing up a little?', q: 'Which is the correct feature of the childhood stage?', options: ['They start walking and talking, and go to school', 'They grow by only drinking mother’s milk', 'Their body is the smallest, and they cannot move by themselves'], answer: 0 },
      { type: 'tap', diagram: 'lifeStages', mode: 'normal', level: 'medium', hint: 'The stage of walking, talking and school.', q: 'Tap the stage when humans start walking, talking and going to school.', answer: 'childhood' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'Think of children running and playing.', q: 'In childhood, the bones and muscles get ___.', options: ['stronger', 'smaller', 'softer'], answer: 0 },
      { type: 'table', mode: 'normal', level: 'hard', hint: 'Each stage has two sentences. Start with what you know.', q: 'Sort the features.', cols: ['Infancy', 'Childhood'], items: ['Depends completely on mother’s milk and care', 'Starts going to school', 'Starts walking and talking', 'Starts at birth'], answer: [0, 1, 1, 0] }
    ] },
  { id: 'O6', lesson: 1, boss: true, concept: 'Growth stages together',
    explain: 'Humans grow through infancy, childhood, youth, adulthood and old age. Infancy is the first stage, and childhood is when humans start walking, talking and going to school.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'The first stage after birth.', q: 'Which stage comes first in the stages of human growth?', options: ['Infancy', 'Childhood', 'Youth', 'Adulthood'], answer: 0 },
      { type: 'match', mode: 'boss', level: 'hard', hint: 'A baby needs its mother completely.', q: 'Match each stage to its feature.', left: ['Infancy', 'Childhood'], right: ['Completely depends on the mother for food, care and protection', 'Starts walking, talking and going to school'], answer: [0, 1] },
      { type: 'fix', mode: 'boss', level: 'hard', hint: 'Where does a baby grow before birth?', q: 'Infancy starts after about 9 months inside the father’s body.', wrong: 'father’s', answer: 'mother’s', explain: 'Infancy starts at birth, after about 9 months inside the mother’s body.' }
    ] },

  /* ---------- Lesson 2 · Similarities between Parents and Children ---------- */
  { id: 'Q1', lesson: 2, concept: 'A life begins from a father and a mother',
    explain: 'Every human life begins from a father and a mother.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', hint: 'A person comes from two people.', q: 'Who does a human life begin from?', options: ['A father and a mother', 'Brothers and sisters', 'Teachers and friends'], answer: 0 },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'A father and… what?', q: 'Every human life begins from a father and a ___.', options: ['mother', 'teacher', 'doctor'], answer: 0 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Does life begin from two parents?', q: 'Every human life begins from a father and a mother.', answer: 0 }
    ] },
  { id: 'Q2', lesson: 2, concept: 'The role of parents',
    explain: 'Parents take good care of and protect their children until they grow up.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'What do parents do for their children?', q: 'What is the important role parents play for their children to pass on human life?', options: ['Take care of children until they grow up', 'Go far away before children grow up', 'Go to school and study instead of children'], answer: 0 },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'Do they leave their children?', q: 'Parents take care of and ___ their children until they grow up.', options: ['protect', 'ignore', 'leave'], answer: 0 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Do parents leave before the children grow up?', q: 'Parents leave before their children grow up.', answer: 1 }
    ] },
  { id: 'Q3', lesson: 2, concept: 'Children look like their parents',
    explain: 'Children look like their parents because they inherit features from their father and mother.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Think about eye colour and hair.', q: 'Why do children look like their parents?', options: ['Because they inherit features from their parents', 'Because they always live together', 'Because they eat the same things'], answer: 0 },
      { type: 'build', style: 'why', mode: 'normal', level: 'hard', hint: 'Children carry something from their parents.', q: 'Children look like their parents.', parts: ['Because they', 'inherit features', 'from their father and mother'], extra: ['Because they live', 'in the same house'] },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'Think about the meaning of the word “inherit”.', q: 'Children ___ features from their father and mother.', options: ['inherit', 'forget', 'buy'], answer: 0 },
      { type: 'tf', mode: 'normal', level: 'medium', hint: 'Is the house the reason for the likeness?', q: 'Children look like their parents only because they live in the same house.', answer: 1 }
    ] },
  { id: 'Q4', lesson: 2, boss: true, concept: 'Parents and children together',
    explain: 'Every human life begins from a father and a mother. Parents take care of their children until they grow up, and children inherit features from their parents.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'Choose what children take from their parents.', q: 'Which statement is correct?', options: ['Children inherit features from their father and mother', 'Children get their features from their teachers', 'Children get their features from what they eat'], answer: 0 },
      { type: 'match', mode: 'boss', level: 'hard', hint: 'Answer each question with what you learned.', q: 'Match each question to its answer.', left: ['Who does a human life begin from?', 'Why do children look like their parents?'], right: ['A father and a mother', 'They inherit features from them'], answer: [0, 1] },
      { type: 'fix', mode: 'boss', level: 'hard', hint: 'Who do children look like?', q: 'Children look like their friends because they inherit features from them.', wrong: 'friends', answer: 'parents', explain: 'Children look like their parents because they inherit features from their father and mother.' }
    ] },

  /* ---------- Lesson 3 · Conditions for Healthy Growth ---------- */
  { id: 'U1', lesson: 3, concept: 'The 3 conditions for healthy growth',
    explain: 'To grow strong and healthy, we need three conditions: a healthy diet, enough sleep and proper exercise.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'medium', hint: 'Food, sleep and one more thing.', q: 'What are the necessary conditions to grow strong and healthy? Choose all correct answers.', options: ['Eating a healthy diet', 'Watching TV all day', 'Staying up late at night', 'Getting enough sleep', 'Getting proper exercise'], answer: [0, 3, 4] },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'The third condition moves your body.', q: 'A healthy diet, enough sleep and proper ___ help us grow strong.', options: ['exercise', 'television', 'snacks'], answer: 0 },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', hint: 'A small number, more than one.', q: 'How many important conditions do we need for healthy growth?', options: ['Three', 'One', 'Five', 'Ten'], answer: 0 }
    ] },
  { id: 'U2', lesson: 3, concept: 'Healthy diet',
    explain: 'Get the nutrients your body needs by drinking milk and eating vegetables and fruits.',
    variants: [
      { type: 'tap', diagram: 'healthyHabits', mode: 'timed', seconds: 15, level: 'easy', hint: 'The picture with healthy food.', q: 'Tap the picture of drinking milk and eating vegetables and fruits.', answer: 'diet' },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'What does the body need from food?', q: 'With a healthy diet, we get the ___ our body needs.', options: ['nutrients', 'pollen', 'sunlight'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Milk, vegetables and fruit.', q: 'Which helps you get the nutrients your body needs?', options: ['Drinking milk and eating vegetables and fruits', 'Eating only snacks', 'Watching TV all day'], answer: 0 }
    ] },
  { id: 'U3', lesson: 3, concept: 'Enough sleep',
    explain: 'While you sleep, your brain rests and your body is built.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'What happens to the brain while we sleep?', q: 'What is the important role of getting sleep?', options: ['It allows the brain to rest and helps build the body', 'It makes the heart and muscles stronger', 'It fills up the stomach'], answer: 0 },
      { type: 'tap', diagram: 'healthyHabits', mode: 'timed', seconds: 15, level: 'easy', hint: 'The picture with a sleeping child.', q: 'Tap the picture of the condition when the brain rests and the body is built.', answer: 'sleep' },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'During sleep the body rests.', q: 'While you sleep, your brain ___ and your body is built.', options: ['rests', 'works harder', 'shrinks'], answer: 0 }
    ] },
  { id: 'U4', lesson: 3, concept: 'Proper exercise',
    explain: 'Moving your body makes your heart and muscles stronger.',
    variants: [
      { type: 'tap', diagram: 'healthyHabits', mode: 'timed', seconds: 15, level: 'easy', hint: 'The picture with moving bodies.', q: 'Tap the picture of moving the body to make the heart and muscles stronger.', answer: 'exercise' },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'Exercise strengthens something that pumps and something that moves.', q: 'Proper exercise makes your heart and ___ stronger.', options: ['muscles', 'hair', 'teeth'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'What happens when we move?', q: 'What does moving your body do?', options: ['Makes your heart and muscles stronger', 'Fills up your stomach', 'Lets your brain rest'], answer: 0 }
    ] },
  { id: 'U5', lesson: 3, boss: true, concept: 'Matching actions to the conditions',
    explain: 'Drinking milk and eating vegetables and fruits = healthy diet. Moving the body = proper exercise. Resting well at night = enough sleep.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', hint: 'Each action belongs to one condition.', q: 'Match each action to the correct condition for healthy growth.', cols: ['Healthy diet', 'Enough sleep', 'Proper exercise'], items: ['Drinking milk and eating vegetables and fruits', 'Moving the body to make the heart and muscles stronger', 'Resting well at night to rest the brain and build the body'], answer: [0, 2, 1] },
      { type: 'match', mode: 'boss', level: 'hard', hint: 'Link each condition to what it does.', q: 'Match each condition to what it does.', left: ['Healthy diet', 'Enough sleep', 'Proper exercise'], right: ['Gives your body nutrients', 'Rests the brain and builds the body', 'Makes the heart and muscles stronger'], answer: [0, 1, 2] },
      { type: 'multi', mode: 'boss', level: 'hard', hint: 'Choose what helps growth, not what harms it.', q: 'Which TWO of these are conditions for healthy growth?', options: ['Staying up late at night', 'Getting proper exercise', 'Eating only snacks', 'Getting enough sleep'], answer: [1, 3] }
    ] },
  /* ---------- November 2026 exam models (directorate models 1-10, sent by the owner 26 Nov 2026) ----------
     guide: true = asked in the official models; drawn by the November test and kept out of Daily 5. */
  { id: 'O30', lesson: 1, bonus: true, guide: true, concept: 'Growth and reproduction: the terms',
    explain: 'Growth is the change in a living organism’s size, shape and strength over time. Reproduction is the life process in which living things produce new individuals of the same kind, so the species continues. If all members of a species stop reproducing, the species disappears.',
    variants: [
      { type: 'term', mode: 'normal', level: 'easy', q: 'Changes in a living organism’s size, shape and strength over time.', answer: 'Growth', choices: ['Reproduction', 'Pollination', 'Inheritance'], hint: 'A baby becomes a child, then a young person ...' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A life process in which living organisms produce new individuals of the same species to ensure it continues.', answer: 'Reproduction', choices: ['Growth', 'Germination', 'Magnification'], hint: 'Through it, life continues across generations.' },
      { type: 'build', style: 'whatif', mode: 'normal', level: 'hard', q: 'What happens if all members of a species stop reproducing?', parts: ['The species', 'disappears', 'from the Earth'], extra: ['grows', 'stronger'], hint: 'Why is reproduction important?' }
    ] },
  { id: 'O31', lesson: 1, bonus: true, guide: true, concept: 'Features of the growth stages',
    explain: 'Infancy begins at birth after about 9 months inside the mother’s body. In childhood children walk, talk and go to school, and their bones and muscles become stronger. Adulthood is the stage of taking responsibility for a family and the community. The order is infancy, childhood, youth, adulthood, old age.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which human growth stage is associated with taking responsibility for a family and community?', options: ['Adulthood', 'Infancy', 'Early childhood', 'Before birth'], answer: 0, hint: 'Who looks after the family: a baby or a grown-up?' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'The human growth stage in which a child learns to walk and talk and goes to school.', answer: 'Childhood', choices: ['Infancy', 'Youth', 'Old age'], hint: 'It comes right after infancy.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'During childhood, human bones and muscles become stronger.', answer: 0, hint: 'Children run, play and grow.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'Old age comes before youth and adulthood in the human life cycle.', answer: 1, hint: 'Which stage is the last one?' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Infancy begins at ___ after about 9 months of development inside the mother’s body.', options: ['birth', 'school', 'youth'], answer: 0, hint: 'When does a baby come out into the world?' }
    ] },
  { id: 'Q30', lesson: 2, bonus: true, guide: true, concept: 'Inherited features and learned skills',
    explain: 'Inherited features pass from parents to their children, like natural eye colour, natural hair colour and skin colour. A skill we learn, like learning a new language, is acquired, not inherited.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Mention three examples of inherited features passed from parents to their children. Choose all correct answers.', options: ['Eye colour', 'Hair colour', 'Skin colour', 'Learning a new language', 'Riding a bike'], answer: [0, 1, 2], hint: 'Inherited = we are born with it, we do not learn it.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which of the following is an acquired (learned) skill rather than an inherited feature?', options: ['Learning a new language', 'Natural eye colour', 'Natural hair colour', 'Skin colour'], answer: 0, hint: 'Which one do we learn at school or at home?' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'Traits and characteristics passed from parents to their children.', answer: 'Inherited features', choices: ['Acquired skills', 'Nutrients', 'Pollinators'], hint: 'Children ... them from their father and mother.' }
    ] },
  { id: 'U30', lesson: 3, bonus: true, guide: true, concept: 'Why we need all three conditions',
    explain: 'Healthy growth needs all three conditions together: a healthy diet, enough sleep and proper exercise. Exercise makes the heart and muscles stronger. Sleep cannot replace food. A pupil who eats only snacks and sweets, stays up late and never exercises does not grow strong and healthy.',
    variants: [
      { type: 'build', style: 'why', mode: 'normal', level: 'medium', q: 'Why is practising regular physical exercise necessary for healthy human growth?', parts: ['Because it makes', 'the heart and muscles', 'stronger'], extra: ['Because it makes us', 'sleep less'], hint: 'What does moving your body do to your heart?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Discuss: could sleeping alone replace eating a healthy diet?', options: ['No, the body needs a healthy diet, enough sleep and exercise together', 'Yes, sleep gives the body all its nutrients', 'Yes, if we sleep for a very long time'], answer: 0, hint: 'Where do the nutrients come from: sleep or food?' },
      { type: 'build', style: 'whatif', mode: 'normal', level: 'hard', q: 'What happens if a pupil eats only snacks and sweets, stays up late, and never exercises?', parts: ['The pupil does not', 'grow strong', 'and healthy'], extra: ['grows faster', 'and stronger'], hint: 'Which of the three conditions does this pupil follow?' }
    ] }
];
