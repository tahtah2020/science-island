/* English · Grade 6 · Term 1 · Unit 6 "The Water Savers" · ministry book "English Primary 6", first term 2026/2027 (book pages 85-97)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   The book does not split the unit into lessons; the site uses the book's own sections:
     1 Water Words: vocabulary, definitions and characters (pp 86-87) · 2 The Water Savers: the story and ex 1-4 (pp 88-91)
     3 Retell the Story: order, summary, moral + Environmental Responsibility words of the glossary (p 92, p 107) · 4 Review 2 (pp 94-97)
   Idea letter: Z (Unit 5 lesson 5 uses Z1-Z5): lesson 1 Z11-Z14, lesson 2 Z21-Z26, lesson 3 Z31-Z35, lesson 4 Z41-Z45.  Boss ideas: Z14, Z26, Z35, Z45.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the rule or the text, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a third timed (10-20 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job g6e_u56 on branch images), english/assets/g6_*.webp; tap picture wat9; fig 'photo'.
     Story characters drawn the same way in every picture: Noor (curly hair, glasses, yellow T-shirt), Ahmed (red T-shirt), Farida (teal headband, green dress), Mr. Youssef (blue cap).
     A question about WHO said or did something never shows that character alone.
   Review notes:
   - p 91 ex 4-4 "Mr. Youssef helped the students fix a leaking sink": True (owner, 4 Dec 2026: Mr. Youssef fixed the sink, as the matching item says).
   - p 91 ex 4-5 "Noor said 'Water is life' when a classmate bullied her": True (the classmate spoke unkindly to the group; Noor answered).
   - p 92 ex 6: "document" is the extra word of the box.
   - p 92 ex 7, p 93 ex 8-9, p 96 ex 6-7, p 97 ex 8-9 are open tasks and are not asked. p 96 ex 5-2 (how can the teacher help?) has no printed answer.
   - p 95 ex 2-3 "We must / should protect historical places": both fit, so it is asked with "must / mustn’t" only.
   - p 94 ex 1 (match the word to its picture): the Nefertiti bust is not drawn (a real person); "statue" uses a statue of a pharaoh.
   - Glossary p 107 (Environmental Responsibility): pollution, waste, recycle, reuse, reduce, protect, conserve, natural resources are asked in lesson 3. */
(function () {
window.CHAPTER = { id: 'eg6u6', title: 'The Water Savers' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });

window.IDEAS = [
  /* ---------- Lesson 1 · Water Words (pp 86-87) ---------- */
  { id: 'Z11', lesson: 1, concept: 'Vocabulary: drip, overflow, puddle, leak, hallway, hose, tap, pipe, drop (p 86)',
    explain: 'drip, overflow, puddle, leak, hallway, hose, tap, pipe, drop.',
    variants: [
      { type: 'tap', diagram: 'wat9', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: drop.', answer: 'w6Drop', hint: 'One small round bit of water.' },
      { type: 'tap', diagram: 'wat9', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: hose.', answer: 'w6Hose', hint: 'A long green tube for the garden.' },
      { type: 'tap', diagram: 'wat9', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: tap.', answer: 'w6Tap', hint: 'You turn it on to get water outside.' },
      { type: 'tap', diagram: 'wat9', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: pipe.', answer: 'w6Pipe', hint: 'White tubes on a wall.' },
      { type: 'tap', diagram: 'wat9', mode: 'normal', level: 'easy', q: 'Tap: puddle.', answer: 'w6Pudd', hint: 'Water on the ground after rain.' },
      { type: 'tap', diagram: 'wat9', mode: 'normal', level: 'easy', q: 'Tap: hallway.', answer: 'w6Hall', hint: 'A long empty place with doors.' },
      { type: 'tap', diagram: 'wat9', mode: 'normal', level: 'medium', q: 'Tap: leak.', answer: 'w6Leak', hint: 'Water sprays out of a crack.' },
      { type: 'tap', diagram: 'wat9', mode: 'normal', level: 'medium', q: 'Tap: overflow.', answer: 'w6Over', hint: 'The glass is too full.' },
      { type: 'tap', diagram: 'wat9', mode: 'normal', level: 'medium', q: 'Tap: drip.', answer: 'w6Drip', hint: 'A drop falls from a tap.' }
    ] },
  { id: 'Z12', lesson: 1, concept: 'Definitions: dripping, precious, resources, leaky, overflow, puddles, cheerful, fix, spread, curious, snap (her fingers), mini-challenges (p 87)',
    explain: 'dripping: falling in small drops (like water from a tap). precious: very valuable; something we must protect. resources: natural things that we use, like water, air or energy. snap (her fingers): to make a quick sound with your fingers – a sign of having an idea. curious: wanting to know or learn more. leaky: letting water (or air) escape through a hole or crack. overflow: to go over the edge. puddles: small pools of water on the ground. cheerful: happy, positive, bright and friendly. fix: to repair something broken. spread: to move to more people or places. mini-challenges: small, fun competitions to see who can do something best.',
    variants: [
      { type: 'term', fig: 'photo', pic: ph('g6_drip', 'Water falls from a tap into a sink'), mode: 'timed', seconds: 15, level: 'easy', q: 'Falling in small drops (like water from a tap).', answer: 'Dripping', choices: ['Cheerful', 'Spread', 'Curious'], hint: 'drip + -ping.' },
      { type: 'term', fig: 'photo', pic: ph('g6_puddle', 'Water on a path in a field'), mode: 'timed', seconds: 15, level: 'easy', q: 'Small pools of water on the ground.', answer: 'Puddles', choices: ['Pipes', 'Drops', 'Hoses'], hint: 'You see them after rain.' },
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'To repair something broken.', answer: 'Fix', choices: ['Spread', 'Leak', 'Drip'], hint: 'Mr. Youssef does it to the sink.' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'Happy, positive, bright and friendly.', answer: 'Cheerful', choices: ['Curious', 'Precious', 'Leaky'], hint: 'Farida’s posters were bright and ___.' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'Wanting to know or learn more.', answer: 'Curious', choices: ['Cheerful', 'Precious', 'Careless'], hint: 'They walked with ___ eyes.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Very valuable; something we must protect.', answer: 'Precious', choices: ['Leaky', 'Cheerful', 'Curious'], hint: 'Water is too ___ to waste.' },
      { type: 'term', fig: 'photo', pic: ph('g6_leak', 'Water sprays from a pipe'), mode: 'normal', level: 'medium', q: 'Letting water (or air) escape through a hole or crack.', answer: 'Leaky', choices: ['Dripping', 'Precious', 'Overflow'], hint: 'leak + -y.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Natural things that we use, like water, air, or energy.', answer: 'Resources', choices: ['Puddles', 'Challenges', 'Pipes'], hint: 'We must take care of our ___.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'To move to more people or places (like news or ideas).', answer: 'Spread', choices: ['Fix', 'Overflow', 'Snap'], hint: 'Their message began to ___.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Small, fun competitions to see who can do something best.', answer: 'Mini-challenges', choices: ['Posters', 'Certificates', 'Resources'], hint: 'mini = small.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Farida snapped her fingers. What does it show?', options: ['She had an idea.', 'She was angry.', 'She was sleepy.'], answer: 0, hint: 'Read the meaning of "snap (her fingers)".' }
    ] },
  { id: 'Z13', lesson: 1, concept: 'Match the words with their meanings (p 91 ex 2); overflow (p 87)',
    explain: 'dripping: flowing in small drops. resources: things we use to live (e.g. water). leaky: having holes or cracks. overflow: to go over the edge (e.g. when a sink is too full).',
    variants: [
      { type: 'match', mode: 'normal', level: 'easy', q: 'Match the words with their meanings.', left: ['dripping', 'resources', 'leaky'], right: ['flowing in small drops', 'things we use to live (e.g. water)', 'having holes or cracks'], answer: [0, 1, 2], hint: 'leaky has holes.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_overflow', 'Water from a jug into a full glass'), mode: 'normal', level: 'easy', q: 'When a sink is too full, the water will ___.', options: ['overflow', 'drip', 'fix'], answer: 0, hint: 'It goes over the edge.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_hose', 'A hand with a green tube spraying water'), mode: 'normal', level: 'medium', q: 'Don’t leave the ___ on too long in the garden.', options: ['hose', 'hallway', 'puddle'], answer: 0, hint: 'A long tube for watering.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_pipe', 'White tubes on a wall'), mode: 'normal', level: 'medium', q: 'Water overflowed from a broken ___.', options: ['pipe', 'drop', 'puddle'], answer: 0, hint: 'Water moves inside it.' }
    ] },
  { id: 'Z14', lesson: 1, boss: true, concept: 'Water words (review)',
    explain: 'drip, leak, puddle, overflow, precious, resources, cheerful, curious, fix, spread.',
    variants: [
      { type: 'match', mode: 'boss', level: 'hard', q: 'Match the words with their meanings.', left: ['precious', 'curious', 'spread', 'cheerful'], right: ['very valuable', 'wanting to learn more', 'to move to more people or places', 'happy and friendly'], answer: [0, 1, 2, 3], hint: 'Water is precious.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['A tap', 'kept dripping', 'in the bathroom.'], extra: ['drips'], hint: 'kept + -ing.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Is it a thing or an action?', poc: 'Word', cols: ['a thing', 'an action'], items: ['pipe', 'fix', 'hose', 'spread', 'puddle', 'overflow'], answer: [0, 1, 0, 1, 0, 1], hint: 'An action is something you do.' }
    ] },

  /* ---------- Lesson 2 · The Water Savers (pp 88-91) ---------- */
  { id: 'Z21', lesson: 2, concept: 'The beginning: the dripping tap and the broken pipe (p 88)',
    explain: 'In a bright and busy school, three friends – Noor, Ahmed and Farida – were always looking for ways to help. A tap in the school bathroom kept dripping, even when no one used it. In the garden, water overflowed from a broken pipe and formed little puddles near the walkway.',
    variants: [
      { type: 'multi', mode: 'timed', seconds: 20, level: 'easy', q: 'Who are the three friends in the story? Choose all the correct answers.', options: ['Noor', 'Ahmed', 'Farida', 'Omar'], answer: [0, 1, 2], hint: 'Read the first sentence.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What did the friends notice in the school bathroom?', options: ['A tap kept dripping.', 'The light was off.', 'The door was broken.'], answer: 0, hint: 'Look at the sink.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What happened in the garden?', options: ['Water overflowed from a broken pipe and formed puddles.', 'The flowers died.', 'A tree fell down.'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The tap dripped only when someone used it.', answer: 1, hint: '"… even when no one used it."' },
      { type: 'mc', fig: 'photo', pic: ph('g6_ws_notice', 'Three children at a sink'), mode: 'normal', level: 'medium', q: 'Noor, Ahmed, and Farida were worried about the water because they …', options: ['wanted to save water', 'wanted to play in the puddles', 'disliked the school garden', 'wanted to skip class'], answer: 0, hint: '"We waste too much water."' }
    ] },
  { id: 'Z22', lesson: 2, concept: 'Who said this? (p 88-89, ex 1)',
    explain: '"We waste too much water." – Noor. "We need to take better care of our resources." – Ahmed. "Let’s do something about it! We can be Water Savers!" – Farida. "That’s a wonderful idea. Go for it – and let me know how I can help." – the teacher. "I’d love your help." – Mr. Youssef.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Who said: "We waste too much water."?', options: ['Noor', 'Ahmed', 'Farida', 'Mr. Youssef'], answer: 0, hint: 'She was shaking her head.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Who said: "We need to take better care of our resources."?', options: ['Ahmed', 'Noor', 'Farida', 'the teacher'], answer: 0, hint: 'The boy of the three friends.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Who said: "Let’s do something about it! We can be Water Savers!"?', options: ['Farida', 'Noor', 'Ahmed', 'Mr. Youssef'], answer: 0, hint: 'She snapped her fingers.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Who said: "That’s a wonderful idea. Go for it – and let me know how I can help."?', options: ['the teacher', 'Noor', 'Mr. Youssef', 'a classmate'], answer: 0, hint: 'They went to her office.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Who said: "I’d love your help."?', options: ['Mr. Youssef', 'the teacher', 'Ahmed', 'the head teacher'], answer: 0, hint: 'The school cleaner.' }
    ] },
  { id: 'Z23', lesson: 2, concept: 'The friends get to work: notebook, tablet, posters, Mr. Youssef (p 89, ex 3)',
    explain: 'Noor wrote down everything she noticed: leaky taps, students leaving water running while washing their hands, and hoses left on too long in the garden. Ahmed used his tablet to take photos of the problems for their presentations. Farida, the artist, used her colored markers and made bright, cheerful posters: "Turn off the tap while brushing!" and "Every drop counts. Fix leaks fast!" The school cleaner, Mr. Youssef, was surprised but pleased. He explained how a small drip could waste liters of water each day.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_ws_running', 'A boy at a sink looking away'), mode: 'normal', level: 'easy', q: 'What problem do you see in the picture?', options: ['The tap is left running.', 'The tap is broken.', 'There is no water.'], answer: 0, hint: 'Look at the water.' },
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What did Noor write down? Choose all the correct answers.', options: ['leaky taps', 'students leaving water running', 'hoses left on too long', 'broken windows'], answer: [0, 1, 2], hint: 'All the water problems.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Farida used ___ to make posters.', options: ['colored markers', 'tablets', 'notebooks', 'cameras'], answer: 0, hint: 'She is the artist.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What did Ahmed use to take photos of the problems?', options: ['his tablet', 'his notebook', 'colored markers'], answer: 0, hint: 'Read the second paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '"Every drop counts!" means …', options: ['Even small amounts of water matter.', 'Water is only for drinking.', 'Rain is coming soon.', 'Drops are fun to count.'], answer: 0, hint: 'Small things matter.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_ws_cleaner', 'A man in a blue cap fixing a pipe'), mode: 'normal', level: 'medium', q: 'What did Mr. Youssef explain?', options: ['A small drip could waste liters of water each day.', 'Water is not important.', 'Taps never leak.'], answer: 0, hint: 'Read about the leaking sink.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Mr. Youssef supported the students because ___ too.', options: ['he cared about saving water', 'he wanted a break', 'the teacher asked him', 'he liked their posters'], answer: 0, hint: '"I’d love your help."' }
    ] },
  { id: 'Z24', lesson: 2, concept: 'The bullying and Noor’s answer (p 89)',
    explain: 'One afternoon, a classmate said to them unkindly near the hallway: "Why do you care about water so much? It’s just a few drops." Noor looked him in the eye: "Because water is life. We all need it, and we all need to protect it." Her friends stood beside her, proud and quiet. They didn’t let the bullying stop them.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Where did the classmate speak to them unkindly?', options: ['near the hallway', 'in the garden', 'in the teacher’s office'], answer: 0, hint: 'Look at the picture.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_ws_bully', 'A boy laughing at three children in a hallway'), mode: 'timed', seconds: 15, level: 'easy', q: '"Because water is ___," Noor said firmly.', options: ['life', 'free', 'fun'], answer: 0, hint: 'We all need it to live.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The friends let the bullying stop them.', answer: 1, hint: 'They believed in what they were doing.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How did Noor’s friends feel when she answered?', options: ['proud', 'scared', 'angry'], answer: 0, hint: 'They stood beside her, ___ and quiet.' }
    ] },
  { id: 'Z25', lesson: 2, concept: 'The message spreads; the end of the story (p 90, ex 4)',
    explain: 'The school hung their posters in bathrooms, classrooms and near garden taps. Teachers took a few minutes each day to talk about how to save water. Some classes had mini-challenges to see who could save the most. The head teacher gave Noor, Ahmed and Farida certificates of achievement. From that day on, everyone at the school became a Water Saver.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_ws_posters', 'Coloured posters of water drops on a wall'), mode: 'normal', level: 'easy', q: 'Where did the school hang the posters?', options: ['in bathrooms, classrooms and near garden taps', 'only in the head teacher’s office', 'outside the school'], answer: 0, hint: 'Read the first paragraph on p 90.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What did the head teacher give the three friends?', options: ['certificates of achievement', 'new tablets', 'colored markers'], answer: 0, hint: 'Look at the picture.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Some classes had mini-challenges to save water.', answer: 0, hint: 'Read p 90.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The teacher did not support the students’ plan.', answer: 1, hint: '"That’s a wonderful idea."' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'Farida’s posters had messages like "Every drop counts."', answer: 0, hint: 'Read about the posters.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'The school skipped the students’ posters and didn’t use them.', answer: 1, hint: 'Where did the posters go?' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Mr. Youssef helped the students fix a leaking sink.', answer: 0, hint: 'Read what Mr. Youssef did in the bathroom.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Noor said "Water is life" when a classmate bullied her.', answer: 0, hint: 'Read about the classmate.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What did teachers do each day?', options: ['They took a few minutes to talk about saving water.', 'They turned off all the taps.', 'They gave tests about water.'], answer: 0, hint: 'Read p 90.' }
    ] },
  { id: 'Z26', lesson: 2, boss: true, concept: 'The Water Savers (who did what)',
    explain: 'Noor wrote notes; Ahmed took photos; Farida made posters; Mr. Youssef fixed the sink; the head teacher gave certificates.',
    variants: [
      { type: 'match', mode: 'boss', level: 'hard', q: 'Who did what?', left: ['Noor', 'Ahmed', 'Farida', 'Mr. Youssef'], right: ['wrote everything down in a notebook', 'took photos with his tablet', 'made bright, cheerful posters', 'fixed a leaking sink'], answer: [0, 1, 2, 3], hint: 'Ahmed had a tablet.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Every drop counts.', 'Fix', 'leaks fast!'], extra: ['Fixes'], hint: 'A poster message.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'True or false?', poc: 'Sentence', cols: ['true', 'false'], items: ['The tap dripped even when no one used it.', 'The teacher did not like the idea.', 'Everyone became a Water Saver.', 'Mr. Youssef was angry with the students.'], answer: [0, 1, 0, 1], hint: 'Read the story again.' }
    ] },

  /* ---------- Lesson 3 · Retell the Story (p 92, glossary p 107) ---------- */
  { id: 'Z31', lesson: 3, concept: 'Put the events in order (p 92 ex 5)',
    explain: '1 The friends see water leaking in the bathroom. 2 The teacher was excited about the project. 3 The students make posters and take photos. 4 Noor, Ahmed and Farida talk to Mr. Youssef, the cleaner. 5 A classmate bullies the Water Savers group. 6 The school starts water-saving challenges.',
    variants: [
      { type: 'order', mode: 'normal', level: 'medium', q: 'Put the events in order.', items: ['The friends see water leaking in the bathroom.', 'The teacher was excited about the project.', 'The students make posters and take photos.', 'They talk to Mr. Youssef, the cleaner.', 'A classmate bullies the group.', 'The school starts water-saving challenges.'], answer: [0, 1, 2, 3, 4, 5], hint: 'It starts in the bathroom and ends with challenges.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'What happened first?', options: ['The friends saw water leaking in the bathroom.', 'The school started water-saving challenges.', 'A classmate bullied the group.'], answer: 0, hint: 'The beginning of the story.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What happened after the friends talked to the teacher?', options: ['They made posters and took photos.', 'They got certificates.', 'They saw the dripping tap.'], answer: 0, hint: '"The next day, the three friends got to work."' }
    ] },
  { id: 'Z32', lesson: 3, concept: 'Complete the summary: wasted, precious, spread, teamwork (p 92 ex 6)',
    explain: 'In a school near Luxor, three friends notice water being wasted from leaky taps and broken pipes. Concerned about saving this precious resource, they start a project called "Water Savers". Despite some bullying, they go on. Their efforts spread, helping students and teachers to save water. The story shows how teamwork and small actions can make a big difference.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Three friends notice water being ___ from leaky taps and broken pipes.', options: ['wasted', 'precious', 'spread'], answer: 0, hint: 'Lost for nothing.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Concerned about saving this ___ resource, they start a project called "Water Savers."', options: ['precious', 'wasted', 'document'], answer: 0, hint: 'Very valuable.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Their efforts ___, helping students and teachers to save water.', options: ['spread', 'wasted', 'document'], answer: 0, hint: 'Moved to more people.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'The story shows how ___ and small actions can make a big difference.', options: ['teamwork', 'bullying', 'document'], answer: 0, hint: 'Working together.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where is the school in the summary?', options: ['near Luxor', 'near Aswan', 'in Alexandria'], answer: 0, hint: 'Read the first line of the summary.' }
    ] },
  { id: 'Z33', lesson: 3, concept: 'Main idea, moral and story elements of The Water Savers (pp 92, 96)',
    explain: 'The children’s idea: a project to help the school use water wisely. Did they achieve it? Yes – everyone at the school became a Water Saver. The moral: small actions matter; teamwork and small actions make a big difference. Characters: Noor, Ahmed, Farida, Mr. Youssef. Setting: a bright and busy school.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_ws_teacher', 'Three children talking to a woman at a desk'), mode: 'normal', level: 'easy', q: 'What was the children’s idea about?', options: ['a project to help their school use water wisely', 'a trip to the museum', 'a football match'], answer: 0, hint: '"We want to do a project to …"' },
      { type: 'mc', fig: 'photo', pic: ph('g6_ws_certificate', 'Three children holding framed papers'), mode: 'normal', level: 'easy', q: 'Did the children achieve their project?', options: ['Yes. Everyone at the school became a Water Saver.', 'No. Nobody listened to them.', 'No. The school closed.'], answer: 0, hint: 'Read the end of the story.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the moral of the story?', options: ['Small actions and teamwork can make a big difference.', 'Water is only for drinking.', 'Never talk to your teacher.'], answer: 0, hint: 'Read the last line of the story.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the setting of the story?', options: ['a bright and busy school', 'a farm near the Nile', 'a museum in Giza'], answer: 0, hint: 'Where does the story happen?' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Who are the characters of the story? Choose all the correct answers.', options: ['Noor', 'Mr. Youssef', 'Farida', 'Mariam Mahmoud'], answer: [0, 1, 2], hint: 'Look at p 87.' }
    ] },
  { id: 'Z34', lesson: 3, concept: 'Environmental responsibility words: pollution, waste, recycle, reuse, reduce, protect, conserve, natural resources (glossary p 107)',
    explain: 'pollution: dirty or harmful things in the air, water or land. waste: things that are not needed and are thrown away. recycle: to use things again instead of throwing them away. reuse: to use something more than once. reduce: to use less of something. protect: to keep something safe from harm. conserve: to save or use something carefully. natural resources: things found in nature like water, trees and sunlight.',
    variants: [
      { type: 'term', mode: 'timed', seconds: 15, level: 'easy', q: 'To use less of something.', answer: 'Reduce', choices: ['Reuse', 'Recycle', 'Waste'], hint: 'Less water, less paper.' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'To use something more than once.', answer: 'Reuse', choices: ['Reduce', 'Protect', 'Pollute'], hint: 're- = again.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'To save or use something carefully.', answer: 'Conserve', choices: ['Waste', 'Pollute', 'Spread'], hint: 'Water Savers do it.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Things found in nature like water, trees, and sunlight.', answer: 'Natural resources', choices: ['Pollution', 'Waste', 'Posters'], hint: 'Nature gives them to us.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_ws_teeth', 'A girl brushing her teeth, the tap off'), mode: 'normal', level: 'medium', q: 'Turn off the tap while brushing to ___ water.', options: ['conserve', 'waste', 'pollute'], answer: 0, hint: 'Save it.' }
    ] },
  { id: 'Z35', lesson: 3, boss: true, concept: 'Retelling The Water Savers',
    explain: 'Beginning: the friends see the dripping tap. Middle: they make posters, take photos, talk to Mr. Youssef; a classmate bullies them. End: the school starts challenges; they get certificates.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Beginning, middle or end?', poc: 'Event', cols: ['beginning', 'middle', 'end'], items: ['The friends see a dripping tap.', 'A classmate bullies the group.', 'The friends get certificates.'], answer: [0, 1, 2], hint: 'Problem → events → result.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Small actions', 'can make', 'a big difference.'], extra: ['makes'], hint: 'can + verb (no -s).' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Saving water or wasting water?', poc: 'Action', cols: ['saving water', 'wasting water'], items: ['fixing leaks fast', 'leaving the hose on', 'turning off the tap while brushing', 'leaving a tap dripping'], answer: [0, 1, 0, 1], hint: 'Water Savers fix and turn off.' }
    ] },

  /* ---------- Lesson 4 · Review 2 (pp 94-97) ---------- */
  { id: 'Z41', lesson: 4, concept: 'Match the word to its picture: souvenir, pyramid, cable car, statue, travel plan, museum (p 94)',
    explain: 'souvenir, pyramid, cable car, statue, travel plan, museum.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_pyramid', 'A very old stone building in the desert'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is this?', options: ['a pyramid', 'a museum', 'a statue'], answer: 0, hint: 'In Giza.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_cablecar', 'A red cabin hanging on cables'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is this?', options: ['a cable car', 'a travel plan', 'a souvenir'], answer: 0, hint: 'It goes from the mountain to the sea.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_statue', 'A huge stone figure of a pharaoh'), mode: 'normal', level: 'easy', q: 'What is this?', options: ['a statue', 'a pyramid', 'a cable car'], answer: 0, hint: 'Carved from stone.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_gem', 'A big modern building with a glass front'), mode: 'normal', level: 'easy', q: 'What is this?', options: ['a museum', 'a souvenir', 'a beach'], answer: 0, hint: 'The Grand Egyptian ___.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_travelplan', 'A woman with a big map in a street'), mode: 'normal', level: 'medium', q: 'What is she looking at?', options: ['a travel plan', 'a souvenir', 'a passport'], answer: 0, hint: 'Where to go and when.' }
    ] },
  { id: 'Z42', lesson: 4, concept: 'must / mustn’t / should / shouldn’t (p 95 ex 2)',
    explain: 'We mustn’t throw rubbish on the beach. You must drink plenty of water when you hike. We must protect historical places. You mustn’t touch statues in the museum.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_beachrubbish', 'A child putting a bottle in a bin on a beach'), mode: 'timed', seconds: 15, level: 'easy', q: 'We ___ throw rubbish on the beach.', options: ['mustn’t', 'should'], answer: 0, hint: 'It is not allowed.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_hikewater', 'A boy on a mountain path with a bottle'), mode: 'normal', level: 'easy', q: 'You ___ drink plenty of water when you hike.', options: ['must', 'shouldn’t'], answer: 0, hint: 'Your body needs water.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We ___ protect historical places.', options: ['must', 'mustn’t'], answer: 0, hint: 'It is very important.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_gemhall', 'Big stone statues on wide stairs'), mode: 'normal', level: 'medium', q: 'You ___ touch statues in the museum.', options: ['mustn’t', 'should'], answer: 0, hint: 'It is a museum rule.' }
    ] },
  { id: 'Z43', lesson: 4, concept: 'Past simple (p 95 ex 3)',
    explain: 'We visited Al Galala City last year. She saw the beautiful gardens. My friend didn’t go to the museum. I enjoyed the trip a lot.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_galala', 'A city high above blue water'), mode: 'timed', seconds: 15, level: 'easy', q: 'We ___ Al Galala City last year.', options: ['visited', 'visit', 'visits'], answer: 0, hint: 'last year = past.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'She ___ the beautiful gardens.', options: ['saw', 'seed', 'sees'], answer: 0, hint: 'see is irregular.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'My friend ___ to the museum.', options: ['didn’t go', 'didn’t went', 'not went'], answer: 0, hint: 'didn’t + infinitive.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'I ___ the trip a lot.', options: ['enjoyed', 'enjoied', 'enjoy'], answer: 0, hint: 'enjoy ends in a vowel + y: just add -ed.' }
    ] },
  { id: 'Z44', lesson: 4, concept: 'Complete with: Ancient, wrapped, decorate, mountains (p 95 ex 4)',
    explain: 'The Ancient Egyptians built pyramids thousands of years ago. My little sister wrapped her gift in shiny paper. Let’s decorate the classroom with balloons for the party! We went hiking in the mountains during our trip.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_pyramid', 'A very old stone building in the desert'), mode: 'timed', seconds: 15, level: 'easy', q: 'The ___ Egyptians built pyramids thousands of years ago.', options: ['Ancient', 'wrapped', 'mountains'], answer: 0, hint: 'Very old.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_wrapgift', 'A little girl with a gift box and shiny paper'), mode: 'normal', level: 'easy', q: 'My little sister ___ her gift in shiny paper.', options: ['wrapped', 'decorate', 'Ancient'], answer: 0, hint: 'She covered it with paper.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_decorate', 'Children with balloons in a classroom'), mode: 'normal', level: 'easy', q: 'Let’s ___ the classroom with balloons for the party!', options: ['decorate', 'wrapped', 'mountains'], answer: 0, hint: 'Make it look nice.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_hikewater', 'A boy on a mountain path with a bottle'), mode: 'normal', level: 'medium', q: 'We went hiking in the ___ during our trip.', options: ['mountains', 'decorate', 'wrapped'], answer: 0, hint: 'High land.' }
    ] },
  { id: 'Z45', lesson: 4, boss: true, concept: 'Review 2',
    explain: 'Units 4-6: modal verbs, past simple, travel words and The Water Savers.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'must or mustn’t?', poc: 'Sentence', cols: ['must', 'mustn’t'], items: ['We ___ protect historical places.', 'You ___ touch statues in the museum.', 'You ___ drink water when you hike.', 'We ___ throw rubbish on the beach.'], answer: [0, 1, 0, 1], hint: 'Rule to do or not allowed?' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['We', 'visited', 'Al Galala City', 'last year.'], extra: ['visit'], hint: 'last year = past.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['The children', 'wanted to help', 'their school', 'use water wisely.'], extra: ['wants'], hint: 'Past: -ed.' }
    ] }
];
})();
