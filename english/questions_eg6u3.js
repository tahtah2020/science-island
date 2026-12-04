/* English · Grade 6 · Term 1 · Unit 3 "Community Builders" · ministry book "English Primary 6", first term 2026/2027 (book pages 36-53, with Review 1)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Jobs that Help the Community (pp 37-39) · 2 Let’s Help our Community + can / can’t / able to (pp 40-41)
            3 The Proud Rose + syllables and word stress (pp 42-45) · 4 A Biography of an Egyptian Hero (pp 46-47)
            5 Think and Create: Food Waste in Egypt + Quick Review (pp 48-49) · 6 Review 1 (pp 50-53, kept as its own lesson so the badge names the review pages)
   Idea letters (one per lesson, running on from Units 1-2): K, L, M, N, O, P.  Boss ideas: K5, L5, M7, N5, O4, P7.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the rule or the text, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · about a third timed (10-20 s, easy recall) · distractors = real slips · no "correct the underlined word".
   Pictures: generated (Workers AI, job g6e_u3 on branch images), english/assets/g6_*.webp; tap pictures work8, rose4, syl6; fig 'photo'.
     No picture of Dr. Mostafa El-Sayed (a real person): his lesson uses pictures of gold particles, a lab and a medal only.
   Review notes:
   - Listening is not asked from the audio (the book prints no listening text): p 38 ex 4-6 (Omar, Youssef and Salma) and p 40 ex 2 (Hady).
     Only facts the printed pages also give are asked: water resources engineers make sure people get clean water (p 39 ex 8), a paramedic helps people in an emergency (p 39 ex 9).
   - Open tasks are not asked: p 37 ex 1, p 39 ex 10, p 40 ex 1 and 3, p 42 ex 1, p 43 "Have you ever helped…", p 44 ex 8-2, p 47 ex 4 (write a biography), p 48 ex 2, p 52 ex 5-3, p 53 ex 7-8.
   - p 42 ex 2 numbering, read from the definitions: picture 1 (a bird) peck, 2 (a cactus) thorns, 3 (a rubbish bin) unpleasant, 4 (a flower) petals.
   - p 44 ex 6 item 5 "The cactus and the rose became friends": the story does not say it, the summary of ex 7 does ("they became good friends"): True.
   - p 44 ex 8-1 (the moral) is asked from the story’s last line: never judge anyone by how they look.
   - p 45 syllables and stress are read from the words: tailor, traffic = 2 syllables; mechanic, vehicle, architect, officer = 3.
     Stress: TAI-lor, me-CHAN-ic (both printed in the Tip), AR-chi-tect, OF-fi-cer, VE-hi-cle (first syllable; from the dictionary).
   - p 47 ex 3 order: B, D, A, C (the order of the text on p 46).
   - p 49 ex 2 and p 51 ex 4: can / can’t / able to as the sentences need them (item 6 of p 51: "are able to"). */
(function () {
window.CHAPTER = { id: 'eg6u3', title: 'Community Builders' };
const ph = (src, label) => ({ src: [].concat(src), label: label || 'A picture for the question' });

window.IDEAS = [
  /* ---------- Lesson 1 · Jobs that Help the Community (pp 37-39) ---------- */
  { id: 'K1', lesson: 1, concept: 'Jobs: paramedic, architect, water resources engineer, mechanic, tailor, delivery person, street cleaner, traffic officer (p 37)',
    explain: 'A paramedic helps sick or injured people in an emergency. An architect designs buildings. A water resources engineer makes sure people get clean water. A mechanic fixes vehicles. A tailor makes clothes. A delivery person brings food or packages to places. A street cleaner keeps the streets clean. A traffic officer helps people cross the road safely.',
    variants: [
      { type: 'tap', diagram: 'work8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: mechanic.', answer: 'j6Mech', hint: 'Look for a car engine.' },
      { type: 'tap', diagram: 'work8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: tailor.', answer: 'j6Tailor', hint: 'Look for a tape measure and clothes.' },
      { type: 'tap', diagram: 'work8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: delivery person.', answer: 'j6Deliv', hint: 'Look for a motorbike with a box.' },
      { type: 'tap', diagram: 'work8', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: street cleaner.', answer: 'j6Clean', hint: 'Look for a broom in the street.' },
      { type: 'tap', diagram: 'work8', mode: 'normal', level: 'easy', q: 'Tap: architect.', answer: 'j6Arch', hint: 'Look for a white helmet and big rolled papers.' },
      { type: 'tap', diagram: 'work8', mode: 'normal', level: 'easy', q: 'Tap: paramedic.', answer: 'j6Para', hint: 'Look for an ambulance.' },
      { type: 'tap', diagram: 'work8', mode: 'normal', level: 'easy', q: 'Tap: traffic officer.', answer: 'j6Traffic', hint: 'Look for a yellow vest on a road.' },
      { type: 'tap', diagram: 'work8', mode: 'normal', level: 'medium', q: 'Tap: water resources engineer.', answer: 'j6Eng', hint: 'Look for big water pipes.' }
    ] },
  { id: 'K2', lesson: 1, concept: 'What each job does (p 39 ex 8, p 50 ex 1)',
    explain: 'A delivery person brings food or packages to places. Water resources engineers make sure people get clean water. Mechanics fix vehicles. The traffic officer helps people cross the road. A tailor makes clothes. An architect designs buildings. A paramedic helps sick or injured people.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Mechanics fix ___.', options: ['vehicles', 'computers', 'clothes'], answer: 0, hint: 'Cars, buses and bikes.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'The traffic officer helps people ___ the road.', options: ['cross', 'make', 'clean'], answer: 0, hint: 'They go from one side to the other.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_delivery', 'A man on a motorbike with a box'), mode: 'normal', level: 'easy', q: 'A ___ brings food or packages to places.', options: ['delivery person', 'street cleaner', 'tailor'], answer: 0, hint: 'Look at the box on the motorbike.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Water resources ___ make sure people get clean water.', options: ['engineers', 'doctors', 'tailors'], answer: 0, hint: 'Water resources ___ .' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the job to what it does.', left: ['traffic officer', 'tailor', 'architect', 'mechanic'], right: ['helps people cross the road safely', 'makes clothes', 'designs buildings', 'fixes cars'], answer: [0, 1, 2, 3], hint: 'Start with the tailor: clothes.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Who helps sick or injured people?', options: ['a paramedic', 'an architect', 'a mechanic'], answer: 0, hint: 'He comes in an ambulance.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why is the job of a paramedic important?', options: ['They help people in emergencies.', 'They clean the streets.', 'They fix clothes.'], answer: 0, hint: 'Read p 39 ex 9 sentence 3.' }
    ] },
  { id: 'K3', lesson: 1, concept: 'Words: community, research, vehicles, emergency, brave, control (p 37 ex 3)',
    explain: 'community: a group of people who live or work together in the same place. research: to look for information to learn more about something. vehicles: things that people use to travel, like cars, buses and bikes. emergency: a sudden situation that needs quick help. brave: not afraid to do difficult or scary things. control: make something happen or stop.',
    variants: [
      { type: 'term', mode: 'normal', level: 'easy', q: 'Things that people use to travel, like cars, buses and bikes.', answer: 'Vehicles', choices: ['Community', 'Emergency', 'Research'], hint: 'A bus is a kind of …' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'Not afraid to do difficult or scary things.', answer: 'Brave', choices: ['Proud', 'Weak', 'Tired'], hint: 'A firefighter must be …' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A sudden situation that needs quick help.', answer: 'Emergency', choices: ['Community', 'Research', 'Control'], hint: 'You call an ambulance in an …' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A group of people who live or work together in the same place.', answer: 'Community', choices: ['Vehicle', 'Emergency', 'Research'], hint: 'Your town or your neighbourhood.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'To look for information to learn more about something.', answer: 'Research', choices: ['Control', 'Community', 'Emergency'], hint: 'Adam is doing it for school.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the words to their meanings.', left: ['community', 'research', 'emergency', 'control'], right: ['a group of people who live or work together', 'to look for information to learn more', 'a sudden situation that needs quick help', 'make something happen or stop'], answer: [0, 1, 2, 3], hint: 'Start with emergency: quick help.' }
    ] },
  { id: 'K4', lesson: 1, concept: 'Complete from the box: cleaners, research, emergency, important, tailor (p 39 ex 9)',
    explain: 'The tailor fixed my old dress. Adam is doing research for school. Yesterday, I saw a paramedic helping people in an emergency. Street cleaners help keep the city beautiful. Every job is important and matters.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_tailor', 'A young man with a tape measure'), mode: 'timed', seconds: 15, level: 'easy', q: 'The ___ fixed my old dress.', options: ['tailor', 'cleaners', 'research'], answer: 0, hint: 'He makes and fixes clothes.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Street ___ help keep the city beautiful.', options: ['cleaners', 'tailor', 'emergency'], answer: 0, hint: 'They sweep the streets.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Adam is doing ___ for school.', options: ['research', 'emergency', 'tailor'], answer: 0, hint: 'He looks for information.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_paramedic', 'Two people in an ambulance'), mode: 'normal', level: 'medium', q: 'Yesterday, I saw a paramedic helping people in an ___.', options: ['emergency', 'important', 'research'], answer: 0, hint: 'After "an" + a word that starts with e.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Every job is ___ and matters.', options: ['important', 'emergency', 'cleaners'], answer: 0, hint: 'After "is" we need an adjective.' }
    ] },
  { id: 'K5', lesson: 1, boss: true, concept: 'Jobs that help the community: sentences',
    explain: 'Mechanics fix vehicles. A tailor makes clothes. Water resources engineers make sure people get clean water. Street cleaners help keep the city beautiful.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Water resources engineers', 'make sure', 'people get', 'clean water.'], extra: ['makes sure'], hint: 'Engineers = they → no -s.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['A delivery person', 'brings food', 'or packages', 'to places.'], extra: ['bring'], hint: 'A delivery person = he → verb + s.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Street cleaners', 'help keep', 'the city', 'beautiful.'], extra: ['helps'], hint: 'Cleaners = they.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Who does it?', poc: 'Job', cols: ['architect', 'mechanic', 'paramedic'], items: ['designs buildings', 'fixes cars', 'helps injured people', 'draws a new school building'], answer: [0, 1, 2, 0], hint: 'Buildings, cars, people.' }
    ] },

  /* ---------- Lesson 2 · Let’s Help our Community (pp 40-41) ---------- */
  { id: 'L1', lesson: 2, concept: 'Problems in the community and how to help (p 40)',
    explain: 'Rubbish and plastic bottles in a park are a problem: we can pick them up and put them in bags. To stop wasting water we can turn off the tap. We can walk or ride bikes instead of using cars. When we all help, things get better.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_litter', 'Plastic bottles on the grass'), mode: 'timed', seconds: 15, level: 'easy', q: 'What problem do you see in the picture?', options: ['There is rubbish on the grass.', 'The road is full of cars.', 'The water is very clean.'], answer: 0, hint: 'Look at the bottles.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_litter', 'Plastic bottles on the grass'), mode: 'normal', level: 'easy', q: 'What can we do to solve this problem?', options: ['Pick up the rubbish and put it in bags.', 'Throw more bottles.', 'Drive fast in the park.'], answer: 0, hint: 'Keep the park clean.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'When we all ___, things get better.', options: ['help', 'play', 'jump'], answer: 0, hint: 'Working together.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_bikes', 'Children going to school on foot and on bikes'), mode: 'normal', level: 'medium', q: 'We should walk or ___ bikes.', options: ['ride', 'fly', 'drive'], answer: 0, hint: 'You ___ a bike, you drive a car.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What can we do to stop wasting water?', options: ['Turn off the tap when we don’t need it.', 'Leave the tap open.', 'Wash the car every day.'], answer: 0, hint: 'Close it.' }
    ] },
  { id: 'L2', lesson: 2, concept: 'can / can’t + verb: ability in the present (p 41)',
    explain: 'We use "can / can’t" + the infinitive (the verb with no -s, no -ing, no to) to talk about ability in the present. I can bring some garbage bags. We can’t cross the road safely in the morning.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'I can ___ some garbage bags.', options: ['bring', 'brings', 'to bring'], answer: 0, hint: 'can + verb (no -s, no to).' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'She ___ walk to school.', options: ['can’t', 'isn’t can', 'doesn’t can'], answer: 0, hint: 'Is it possible for her? Choose the negative.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'A fish ___ walk, but it can swim.', options: ['can’t', 'can', 'is able'], answer: 0, hint: 'Does a fish have legs?' },
      { type: 'fill', fig: 'photo', pic: ph('g6_injured', 'A boy sitting with a bandage on his leg'), mode: 'normal', level: 'medium', q: 'Ali ___ run fast. He hurt his leg.', options: ['can’t', 'can', 'is able to'], answer: 0, hint: 'His leg hurts.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: '___ you speak French? Yes, I can.', options: ['Can', 'Are', 'Do'], answer: 0, hint: 'The short answer uses the same word as the question.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: '___ they do the research? Yes, they can.', options: ['Can', 'Can’t', 'Able'], answer: 0, hint: 'The short answer uses the same word as the question.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'I ___ go to the park today. I have a lot of work to do.', options: ['can’t', 'can', 'am able to'], answer: 0, hint: 'He has a lot of work.' }
    ] },
  { id: 'L3', lesson: 2, concept: 'am / is / are + able to + verb (p 41)',
    explain: 'We use the verb to be (am / is / are) + able to + the infinitive to show ability in the present. She is able to speak with the traffic officer. My sister is able to ride a bike. I am able to run fast.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'I am ___ run fast.', options: ['able to', 'can', 'able'], answer: 0, hint: 'Ability with the verb to be: am / is / are + ___ + verb.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'My sister is able to ___ a bike.', options: ['ride', 'rides', 'riding'], answer: 0, hint: 'able to + verb (no -s).' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'My brother is ___ fix my computer.', options: ['able to', 'can', 'able'], answer: 0, hint: 'is + ___ + verb.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Laila and Hana ___ able to finish their homework before dinner.', options: ['are', 'is', 'can'], answer: 0, hint: 'Laila and Hana = they. I → am; he / she / it → is; you / we / they → are.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We have a new car, so now we are ___ visit our family more often.', options: ['able to', 'can', 'able'], answer: 0, hint: 'Ability with the verb to be: am / is / are + ___ + verb.' }
    ] },
  { id: 'L4', lesson: 2, concept: 'Put the words in order: can and able to (p 41 ex 4)',
    explain: 'I can play football outside. She’s able to speak English very well. Can they clean the room today? They are able to sing beautifully.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'normal', level: 'medium', q: 'Put the words in order.', parts: ['I', 'can play', 'football', 'outside.'], extra: ['plays'], hint: 'I + can + verb.' },
      { type: 'build', style: 'sentence', mode: 'normal', level: 'medium', q: 'Put the words in order.', parts: ['They', 'are', 'able to', 'sing beautifully.'], extra: ['is'], hint: 'They + are + able to.' },
      { type: 'build', style: 'sentence', mode: 'normal', level: 'medium', q: 'Put the words in order.', parts: ['Can', 'they', 'clean the room', 'today?'], extra: ['Are'], hint: 'A question: Can comes first.' }
    ] },
  { id: 'L5', lesson: 2, boss: true, concept: 'can, can’t or able to? (p 49 ex 2, p 51 ex 4)',
    explain: 'can / can’t + verb. am / is / are + able to + verb. Questions: Can + subject + verb? Are + subject + able to + verb?',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['She’s', 'able to', 'speak English', 'very well.'], extra: ['can'], hint: 'She’s = She is → able to.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'Are you ___ lift this box? It’s very heavy!', options: ['able to', 'can', 'able'], answer: 0, hint: 'Ability with the verb to be: am / is / are + ___ + verb.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'My little brother ___ tie his shoes yet, but he’s learning.', options: ['can’t', 'can', 'is able to'], answer: 0, hint: '"yet … but he’s learning" = not now.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Which word completes the sentence?', poc: 'Sentence', cols: ['can', 'able to'], items: ['___ a delivery person ride motorcycles?', 'She is ___ answer all the questions.', 'They are ___ play the song perfectly now.', 'I ___ play football outside.'], answer: [0, 1, 1, 0], hint: 'After am / is / are → able to.' }
    ] },

  /* ---------- Lesson 3 · The Proud Rose + syllables (pp 42-45) ---------- */
  { id: 'M1', lesson: 3, concept: 'Words: thorns, petals, peck, unpleasant (p 42 ex 2)',
    explain: 'Thorns are the sharp points that grow on the stem or branch of a plant to protect it. Petals are the soft, colorful parts of a flower that surround its center. To peck is to hit or pick up something with a beak, like a bird does. Unpleasant is when something is not nice and makes you feel unhappy or uncomfortable.',
    variants: [
      { type: 'tap', diagram: 'rose4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: peck.', answer: 'r6Peck', hint: 'A bird uses its beak.' },
      { type: 'tap', diagram: 'rose4', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: petals.', answer: 'r6Petal', hint: 'The soft yellow parts of a flower.' },
      { type: 'tap', diagram: 'rose4', mode: 'normal', level: 'easy', q: 'Tap: thorns.', answer: 'r6Thorn', hint: 'Sharp points on a cactus.' },
      { type: 'tap', diagram: 'rose4', mode: 'normal', level: 'medium', q: 'Tap: unpleasant.', answer: 'r6Trash', hint: 'Something not nice to look at.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'The sharp points that grow on the stem or branch of a plant to protect it.', answer: 'Thorns', choices: ['Petals', 'Leaves', 'Roots'], hint: 'The cactus is covered in them.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'The soft, colorful parts of a flower that surround its center.', answer: 'Petals', choices: ['Thorns', 'Seeds', 'Stems'], hint: 'The rose had soft red ones.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'The cactus grows in the ___.', options: ['desert', 'sky', 'water'], answer: 0, hint: 'A dry, hot place.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'The thorns are very ___. I can’t touch them.', options: ['sharp', 'soft', 'nice'], answer: 0, hint: 'They can hurt you.' }
    ] },
  { id: 'M2', lesson: 3, concept: 'The Proud Rose: the beginning of the story (p 43)',
    explain: 'In a dry desert there lived a beautiful rose with soft red petals and a sweet smell. Every creature admired her beauty. She was very proud and believed she was the most special plant in the desert. Next to her grew an old, rough cactus covered in long, sharp thorns, with no flowers or bright colors. The rose thought he was unpleasant to look at and kept making fun of him, but the cactus never said anything mean back.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_rose_proud', 'A red rose and a cactus in the desert'), mode: 'timed', seconds: 15, level: 'easy', q: 'The rose was very ___ of how she looked.', options: ['proud', 'embarrassed', 'thirsty'], answer: 0, hint: 'Read the title of the story.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Where did the rose live?', options: ['in a dry desert far away', 'in a green garden', 'near the sea'], answer: 0, hint: 'Read the first sentence.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What was the cactus like? Choose all the correct answers.', options: ['old', 'rough', 'covered in long, sharp thorns', 'full of bright flowers'], answer: [0, 1, 2], hint: 'Read the second paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How did the rose feel about how the cactus looked?', options: ['She thought he was unpleasant to look at.', 'She thought he was beautiful.', 'She was afraid of him.'], answer: 0, hint: '"You’re so rough and …"' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'At the beginning, the rose liked the cactus.', answer: 1, hint: 'She made fun of him.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'The cactus said mean things back to the rose.', answer: 1, hint: '"Even though the cactus never said …"' }
    ] },
  { id: 'M3', lesson: 3, concept: 'The Proud Rose: the hot summer, the bird and the cactus (p 43)',
    explain: 'One very hot summer the desert grew even drier. The rose lost her color; her petals became dry and weak, and she was very thirsty. A small bird pecked at the cactus, drank some water from inside it and flew away happy and refreshed. The rose was surprised: she didn’t know the cactus had water inside. Feeling embarrassed, she said sorry and asked for some water. The kind cactus smiled and shared his water. The rose came back to life and never judged anyone by how they looked again.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_rose_dry', 'A drooping flower on dry cracked ground'), mode: 'normal', level: 'easy', q: 'What happened to the rose in the summer?', options: ['She lost her color and her petals became dry and weak.', 'She grew more red petals.', 'She grew sharp thorns.'], answer: 0, hint: 'The summer was very hot and dry.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What did the bird do to get water?', options: ['It pecked at the cactus and drank water from inside.', 'It flew to the river.', 'It drank from the rose.'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The bird drank some water from inside the rose.', answer: 1, hint: 'Inside the rose or the cactus?' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'The kind cactus shared his stored water with the rose.', answer: 0, hint: 'Read the end of the fourth paragraph.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'The rose didn’t say sorry to the cactus.', answer: 1, hint: '"I’m sorry for the way I treated you."' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What did the cactus do for the rose when she asked for help?', options: ['He smiled and shared his water with her.', 'He made fun of her.', 'He said no.'], answer: 0, hint: '"The kind cactus …"' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How did the rose feel when she spoke to the cactus?', options: ['embarrassed', 'proud', 'angry'], answer: 0, hint: 'She was sorry for what she did.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'The cactus and the rose became friends.', answer: 0, hint: 'Read the summary on p 44.' }
    ] },
  { id: 'M4', lesson: 3, concept: 'The summary of the story and its moral (p 44 ex 7-8)',
    explain: 'In a dry desert, there lived a rose with soft red petals. She was very proud and often made fun of the rough cactus covered in sharp thorns. One day, she saw a bird drink water from inside the cactus. Feeling sorry, she said sorry, and the kind cactus shared his water with her. A moral is the lesson or message we learn from a story. The moral here: never judge anyone by how they look.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'In a ___ desert, there lived a rose.', options: ['dry', 'soft', 'proud'], answer: 0, hint: 'A desert has no water.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'At the beginning of the story, she had ___ red petals.', options: ['soft', 'rough', 'sharp'], answer: 0, hint: 'Read the first line of the story: how did her petals feel?' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'She often made fun of the rough ___ covered in sharp thorns.', options: ['cactus', 'rose', 'water'], answer: 0, hint: 'Who has thorns?' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'Feeling sorry, she ___, and the kind cactus shared his water with her.', options: ['said sorry', 'proud', 'water'], answer: 0, hint: 'What do you say when you are wrong?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is a moral?', options: ['the lesson or message we learn from a story', 'the place where a story happens', 'the name of the main character'], answer: 0, hint: 'Read the Tip on p 42.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the moral of the story?', options: ['Never judge anyone by how they look.', 'Roses are better than cacti.', 'Birds need water.'], answer: 0, hint: 'Read the last line of the story.' }
    ] },
  { id: 'M5', lesson: 3, concept: 'Syllables: tailor, traffic (2); mechanic, vehicle, architect, officer (3) (p 45 ex 1-2)',
    explain: 'Clap for each syllable. Two syllables: tai-lor, traf-fic. Three syllables: me-chan-ic, ve-hi-cle, ar-chi-tect, of-fi-cer.',
    variants: [
      { type: 'tap', diagram: 'syl6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: vehicle.', answer: 's6Veh', hint: 'A car.' },
      { type: 'tap', diagram: 'syl6', mode: 'timed', seconds: 15, level: 'easy', q: 'Tap: traffic.', answer: 's6Traffic', hint: 'Lots of cars on a road.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How many syllables are in "tailor"?', options: ['two', 'one', 'three'], answer: 0, hint: 'tai-lor' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How many syllables are in "mechanic"?', options: ['three', 'two', 'one'], answer: 0, hint: 'me-chan-ic' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How many syllables are in "officer"?', options: ['three', 'two', 'four'], answer: 0, hint: 'Clap: of-fi-cer.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which word has two syllables?', options: ['traffic', 'architect', 'vehicle'], answer: 0, hint: 'Clap each word.' }
    ] },
  { id: 'M6', lesson: 3, concept: 'Word stress: first or second syllable? (p 45 ex 3 and Tip)',
    explain: 'Stress is the part of the word we say louder and stronger. In one-syllable words the whole word is stressed (NURSE). In two-syllable words, stress is usually on the first syllable (TAI-lor). In some three-syllable words, stress is on the second syllable (me-CHAN-ic). AR-chi-tect, OF-fi-cer and VE-hi-cle are stressed on the first syllable.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'What is stress in a word?', options: ['the part of the word we say louder and stronger', 'the last letter of the word', 'the number of letters'], answer: 0, hint: 'Read the Tip on p 45.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: '“The tailor made a beautiful dress.” Where is the stress in "tailor"?', options: ['on the first syllable', 'on the second syllable'], answer: 0, hint: 'TAI-lor' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“A mechanic fixed our family car yesterday.” Where is the stress in "mechanic"?', options: ['on the second syllable', 'on the first syllable'], answer: 0, hint: 'Read the Tip: me-CHAN-ic.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“The architect designed a new school building.” Where is the stress in "architect"?', options: ['on the first syllable', 'on the second syllable'], answer: 0, hint: 'Say it: AR-chi-tect.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: '“A traffic officer helped the children cross the street safely.” Where is the stress in "officer"?', options: ['on the first syllable', 'on the second syllable'], answer: 0, hint: 'Say it: OF-fi-cer.' }
    ] },
  { id: 'M7', lesson: 3, boss: true, concept: 'The Proud Rose and syllables',
    explain: 'The rose was proud, made fun of the cactus, became dry in the summer, said sorry and the cactus shared his water. Two syllables: tailor, traffic. Three: mechanic, vehicle, architect, officer.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Sort the words.', poc: 'Word', cols: ['two syllables', 'three syllables'], items: ['tailor', 'mechanic', 'traffic', 'vehicle', 'architect', 'officer'], answer: [0, 1, 0, 1, 1, 1], hint: 'Clap for each syllable.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'True or false?', poc: 'Sentence', cols: ['true', 'false'], items: ['The rose was proud of her beauty.', 'The cactus had bright flowers.', 'The bird pecked at the cactus.', 'The rose never said sorry.'], answer: [0, 1, 0, 1], hint: 'Read the story again.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['The kind cactus', 'smiled and shared', 'his water', 'with the rose.'], extra: ['shares'], hint: 'The story is in the past.' }
    ] },

  /* ---------- Lesson 4 · A Biography of an Egyptian Hero (pp 46-47) ---------- */
  { id: 'N1', lesson: 4, concept: 'Dr. Mostafa El-Sayed: early life (p 46)',
    explain: 'Dr. Mostafa El-Sayed is a brilliant Egyptian scientist. He was born in Egypt in 1933 and had a great love for learning from a young age. He studied at Ain Shams University in Cairo before going to the United States to continue his scientific research.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Where was Mostafa El-Sayed born?', options: ['in Egypt', 'in the United States', 'in London'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'When was he born?', options: ['in 1933', 'in 1993', 'in 1903'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_university', 'A big university building with trees'), mode: 'normal', level: 'easy', q: 'Where did he study in Egypt?', options: ['at Ain Shams University in Cairo', 'at a school in Aswan', 'in Damietta'], answer: 0, hint: 'Read the first paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where did he continue his scientific research?', options: ['in the United States', 'in Fayoum', 'in Sinai'], answer: 0, hint: '"before going to …"' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A word in the text that means "very clever".', answer: 'Brilliant', choices: ['Brave', 'Proud', 'Typical'], hint: '"a ___ Egyptian scientist"' }
    ] },
  { id: 'N2', lesson: 4, concept: 'Nanoscience, El-Sayed’s Rule and gold nanoparticles (p 46)',
    explain: 'Dr. El-Sayed became a global expert in chemistry and nanoscience. Nanoscience is the study of very tiny things, much smaller than a human hair. One of his most important discoveries is El-Sayed’s Rule. He found out how tiny gold particles ("gold nanoparticles") can be used to help doctors detect and treat some types of cancer.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'What did Dr. El-Sayed become an expert in? Choose all the correct answers.', options: ['chemistry', 'nanoscience', 'music'], answer: [0, 1], hint: '"a global expert in …"' },
      { type: 'mc', fig: 'photo', pic: ph('g6_microscope', 'A microscope in a laboratory'), mode: 'normal', level: 'easy', q: 'What is nanoscience?', options: ['the study of very tiny things', 'the study of big animals', 'the study of the stars'], answer: 0, hint: 'Much smaller than a human hair.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'One of his most important discoveries is called El-Sayed’s ___.', options: ['Rule', 'Medal', 'Hair'], answer: 0, hint: 'A scientific idea named after him.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How could El-Sayed help doctors detect and treat some types of cancer?', options: ['with tiny gold particles (gold nanoparticles)', 'with big gold medals', 'with water from the Nile'], answer: 0, hint: 'Read the third paragraph.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'Tiny particles of gold that can help doctors.', answer: 'Gold nanoparticles', choices: ['Gold medals', 'Gold coins', 'Gold rings'], hint: 'nano = very, very small.' }
    ] },
  { id: 'N3', lesson: 4, concept: 'Awards and pride (p 46)',
    explain: 'Because of his important discoveries, Dr. El-Sayed has received many major awards, including the U.S. National Medal of Science. He is a true hero of science and a source of pride for Egypt.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_medal', 'A gold medal on a ribbon'), mode: 'timed', seconds: 15, level: 'easy', q: 'Which award did he receive?', options: ['the U.S. National Medal of Science', 'the World Cup', 'a music prize'], answer: 0, hint: 'Read the last paragraph.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why is Egypt proud of Dr. El-Sayed?', options: ['because of his important discoveries in science', 'because he is a famous footballer', 'because he built the pyramids'], answer: 0, hint: '"a true hero of science"' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'Dr. El-Sayed has received many major awards.', answer: 0, hint: 'Read the last paragraph.' }
    ] },
  { id: 'N4', lesson: 4, concept: 'Writing a biography: tips and time order (p 47)',
    explain: 'Tips for writing a biography: start with key facts, tell about their early life, say what they did, use the correct time order, add fun facts, use clear and simple language, end with their impact. The order of the text: B Mostafa El-Sayed is a brilliant Egyptian scientist. D He studied in Egypt and then in the United States. A He became an expert in chemistry and nanoscience. C He found out tiny gold particles can help doctors fight cancer.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How do we start a biography?', options: ['with key facts', 'with their impact', 'with a question'], answer: 0, hint: 'Tip 1.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How do we end a biography?', options: ['with their impact', 'with their early life', 'with key facts'], answer: 0, hint: 'Tip 7.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Which are tips for writing a biography? Choose all the correct answers.', options: ['use the correct time order', 'add fun facts', 'use clear and simple language', 'use long, difficult words'], answer: [0, 1, 2], hint: 'Read the Tip on p 47.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which sentence comes first in the text?', options: ['Mostafa El-Sayed is a brilliant Egyptian scientist!', 'He became an expert in chemistry and nanoscience.', 'He found out tiny gold particles can help doctors fight cancer.'], answer: 0, hint: 'Key facts first.' }
    ] },
  { id: 'N5', lesson: 4, boss: true, concept: 'The biography in time order (p 47 ex 3)',
    explain: 'B → D → A → C: he is a brilliant scientist; he studied in Egypt and then in the United States; he became an expert in chemistry and nanoscience; he found out tiny gold particles can help doctors fight cancer.',
    variants: [
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the events in the order of the text.', parts: ['He is a brilliant scientist.', 'He studied in Egypt, then in the USA.', 'He became an expert in nanoscience.', 'He found gold particles fight cancer.'], extra: [], hint: 'Key facts, early life, what he did, his impact.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['He was born', 'in Egypt', 'in 1933.'], extra: ['born is'], hint: 'He was born + place + year.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'True or false?', poc: 'Sentence', cols: ['true', 'false'], items: ['He studied at Ain Shams University.', 'Nanoscience studies very big things.', 'Gold nanoparticles can help detect cancer.', 'He never received an award.'], answer: [0, 1, 0, 1], hint: 'Read p 46 again.' }
    ] },

  /* ---------- Lesson 5 · Food Waste in Egypt + Quick Review (pp 48-49) ---------- */
  { id: 'O1', lesson: 5, concept: 'Food Waste in Egypt: causes, effects, solutions (p 48)',
    explain: 'Causes: people make more food than they eat; restaurants throw away leftover food; no easy way to donate extra food; people don’t think about wasting food. Effects: good food is thrown away; many poor people don’t get food; wasting food wastes money and water; more garbage, which causes more pollution. Solutions: plan meals, shop smart, support food banks, feed animals leftovers, store food properly.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_waste', 'Food in a rubbish bin'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is the main heading of the poster?', options: ['Food Waste In Egypt', 'Causes', 'Plan meals'], answer: 0, hint: 'The big title at the top.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What are the causes of food waste? Choose all the correct answers.', options: ['People make more food than they eat.', 'Restaurants throw away leftover food.', 'No easy way to donate extra food.', 'People plan their meals.'], answer: [0, 1, 2], hint: 'Planning meals is a solution.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'What are the effects of food waste? Choose all the correct answers.', options: ['Good food is thrown away.', 'Many poor people don’t get food.', 'More garbage causes more pollution.', 'People shop smart.'], answer: [0, 1, 2], hint: 'Effects = what happens because of it.' },
      { type: 'multi', fig: 'photo', pic: ph('g6_foodbank', 'People putting food in boxes'), mode: 'normal', level: 'medium', q: 'What are the solutions? Choose all the correct answers.', options: ['Plan meals.', 'Support food banks.', 'Store food properly.', 'Throw leftovers away.'], answer: [0, 1, 2], hint: 'Solutions stop the problem.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What can we do with leftovers?', options: ['Feed animals leftovers.', 'Throw them in the street.', 'Cook more food.'], answer: 0, hint: 'Read the Solutions.' }
    ] },
  { id: 'O2', lesson: 5, concept: 'Quick Review: look and write the jobs (p 49 ex 1)',
    explain: 'paramedic, architect, water resources engineer, mechanic, tailor, delivery person, street cleaner, traffic officer.',
    variants: [
      { type: 'mc', fig: 'photo', pic: ph('g6_architect', 'A woman with a white helmet and rolled papers'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is her job?', options: ['architect', 'paramedic', 'tailor'], answer: 0, hint: 'She designs buildings.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_mechanic', 'Hands in a car engine'), mode: 'timed', seconds: 15, level: 'easy', q: 'What is his job?', options: ['mechanic', 'architect', 'traffic officer'], answer: 0, hint: 'He fixes cars.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_cleaner', 'A man with a broom in the street'), mode: 'normal', level: 'easy', q: 'What is his job?', options: ['street cleaner', 'delivery person', 'mechanic'], answer: 0, hint: 'He keeps the city beautiful.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_trafficoff', 'A man in a yellow vest on a road'), mode: 'normal', level: 'easy', q: 'What is his job?', options: ['traffic officer', 'street cleaner', 'tailor'], answer: 0, hint: 'He helps people cross the road.' },
      { type: 'mc', fig: 'photo', pic: ph('g6_wengineer', 'A worker by big water pipes'), mode: 'normal', level: 'medium', q: 'What is his job?', options: ['water resources engineer', 'paramedic', 'tailor'], answer: 0, hint: 'He checks the big pipes.' }
    ] },
  { id: 'O3', lesson: 5, concept: 'Quick Review: can, can’t or able to (p 49 ex 2)',
    explain: 'Can a delivery person ride motorcycles? My brother is able to fix my computer. Ali can’t run fast. He hurt his leg. She is able to answer all the questions of the test. My little brother can’t write yet, but he’s learning. Laila and Hana are able to finish their homework before dinner. Can you speak French? Yes, I can. I can’t go to the park today.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: '___ a delivery person ride motorcycles?', options: ['Can', 'Able', 'Is'], answer: 0, hint: 'A question about ability: which word comes before the subject?' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'She is ___ answer all the questions of the test.', options: ['able to', 'can', 'can’t'], answer: 0, hint: 'Ability with the verb to be: am / is / are + ___ + verb.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'My little brother ___ write yet, but he’s learning.', options: ['can’t', 'can', 'is able to'], answer: 0, hint: '"yet … but he’s learning".' }
    ] },
  { id: 'O4', lesson: 5, boss: true, concept: 'Quick Review: Dr. El-Sayed and food waste (p 49 ex 3)',
    explain: 'Mostafa El-Sayed, born in 1933, became an expert in chemistry and nanoscience. After studying in Cairo, he continued his research in the United States. He is known for El-Sayed’s Rule and his work with gold nanoparticles to help detect and treat cancer.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Where was Mostafa El-Sayed born and where did he continue his research?', options: ['born in Egypt; research in the United States', 'born in the United States; research in Egypt', 'born in Cairo; research in Aswan'], answer: 0, hint: 'He studied in Cairo first.' },
      { type: 'table', mode: 'boss', level: 'hard', q: 'Cause, effect or solution?', poc: 'Sentence', cols: ['cause', 'effect', 'solution'], items: ['People make more food than they eat.', 'Good food is thrown away.', 'Shop smart.', 'Many poor people don’t get food.', 'Store food properly.'], answer: [0, 1, 2, 1, 2], hint: 'Cause → effect → solution.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'How were gold nanoparticles used in his research?', options: ['to help detect and treat cancer', 'to make gold medals', 'to clean water'], answer: 0, hint: 'Read the Quick Review text.' }
    ] },

  /* ---------- Lesson 6 · Review 1 (pp 50-53) ---------- */
  { id: 'P1', lesson: 6, concept: 'Review 1: match the job (p 50 ex 1)',
    explain: '1 Helps people cross the road safely: traffic officer. 2 Makes clothes: tailor. 3 Designs buildings: architect. 4 Fixes cars: mechanic. 5 Helps sick or injured people: paramedic. 6 Works in a classroom: teacher.',
    variants: [
      { type: 'match', mode: 'normal', level: 'easy', q: 'Match the job to what it does.', left: ['tailor', 'paramedic', 'teacher'], right: ['makes clothes', 'helps sick or injured people', 'works in a classroom'], answer: [0, 1, 2], hint: 'Start with the teacher.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_teacher', 'A woman writing on a whiteboard'), mode: 'timed', seconds: 15, level: 'easy', q: 'A ___ works in a classroom.', options: ['teacher', 'mechanic', 'paramedic'], answer: 0, hint: 'Look at the board.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'An ___ designs buildings.', options: ['architect', 'officer', 'engineer'], answer: 0, hint: 'She draws a new school building.' }
    ] },
  { id: 'P2', lesson: 6, concept: 'Review 1: vehicle, community, uniform, emergency, bin, recycling (p 51 ex 2)',
    explain: 'Always throw rubbish in the bin. A community is a group of people who live together. Doctors and paramedics wear a uniform. We put bottles and paper in the recycling box. We call 123 in case of emergency. A bus is a kind of vehicle.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Always throw rubbish in the ___.', options: ['bin', 'uniform', 'vehicle'], answer: 0, hint: 'A box for rubbish.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'A bus is a kind of ___.', options: ['vehicle', 'community', 'uniform'], answer: 0, hint: 'Things people use to travel.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Doctors and paramedics wear a ___.', options: ['uniform', 'bin', 'recycling'], answer: 0, hint: 'Special clothes for work.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We call 123 in case of ___.', options: ['emergency', 'community', 'recycling'], answer: 0, hint: '123 = the ambulance.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_recycle', 'Children putting bottles and paper in boxes'), mode: 'normal', level: 'medium', q: 'We put bottles and paper in the ___ box.', options: ['recycling', 'emergency', 'vehicle'], answer: 0, hint: 'Old things are used again.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'A ___ is a group of people who live together.', options: ['community', 'vehicle', 'uniform'], answer: 0, hint: 'Your neighbourhood.' }
    ] },
  { id: 'P3', lesson: 6, concept: 'Review 1: present simple or present continuous (p 51 ex 3)',
    explain: 'Do you usually go out with your friends? The children are playing in the park today. We are not listening to the radio at the moment. He isn’t riding his bicycle this afternoon. Ali visits his grandparents every Saturday. Is the cat sleeping on the couch?',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'Do you usually ___ out with your friends?', options: ['go', 'goes'], answer: 0, hint: 'After Do: no -s.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'Ali ___ his grandparents every Saturday.', options: ['visits', 'visit'], answer: 0, hint: 'Ali = he; every Saturday = a habit.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'The children ___ in the park today.', options: ['are playing', 'play'], answer: 0, hint: 'today = now.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'We ___ to the radio at the moment.', options: ['are not listening', 'am not listening'], answer: 0, hint: 'I → am; he / she / it → is; you / we / they → are.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'He ___ his bicycle this afternoon.', options: ['isn’t riding', 'aren’t riding'], answer: 0, hint: 'He → is.' },
      { type: 'fill', fig: 'photo', pic: ph('g6_catcouch', 'A cat on a sofa'), mode: 'normal', level: 'medium', q: '___ the cat sleeping on the couch?', options: ['Is', 'Am'], answer: 0, hint: 'The cat = it. I → am; he / she / it → is; you / we / they → are.' }
    ] },
  { id: 'P4', lesson: 6, concept: 'Review 1: can, can’t or able to (p 51 ex 4)',
    explain: 'A fish can’t walk, but it can swim. She can’t swim, so she wears a life jacket in the pool. We have a new car, so now we are able to visit our family more often. Are you able to lift this box? My little brother can’t tie his shoes yet. They have practiced a lot, so they are able to play the song perfectly now.',
    variants: [
      { type: 'fill', fig: 'photo', pic: ph('g6_lifejacket', 'A girl in a life jacket in a pool'), mode: 'normal', level: 'easy', q: 'She ___ swim, so she wears a life jacket in the pool.', options: ['can’t', 'can', 'is able to'], answer: 0, hint: 'Why does she need a life jacket?' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'They have practiced a lot, so they are ___ play the song perfectly now.', options: ['able to', 'can', 'can’t'], answer: 0, hint: 'Ability with the verb to be: am / is / are + ___ + verb.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'A fish can’t walk, but it ___ swim.', options: ['can', 'can’t', 'able to'], answer: 0, hint: 'Fish live in water.' }
    ] },
  { id: 'P5', lesson: 6, concept: 'Review 1: Ali keeps the school clean (p 52 ex 5)',
    explain: 'Ali always helps his friends at school. He picks up rubbish in the playground and puts it in the bin. He tells his friends to recycle paper and bottles. Ali thinks everyone should keep the school clean.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What does Ali do in the playground?', options: ['He picks up rubbish and puts it in the bin.', 'He plays football all day.', 'He rides his bike.'], answer: 0, hint: 'Read the second sentence.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What does he tell his friends?', options: ['to recycle paper and bottles', 'to throw rubbish on the ground', 'to go home early'], answer: 0, hint: 'Read the third sentence.' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', q: 'Ali thinks everyone should keep the school clean.', answer: 0, hint: 'Read the last sentence.' }
    ] },
  { id: 'P6', lesson: 6, concept: 'Review 1: story elements and problems with solutions (pp 52-53)',
    explain: 'Characters: a small kitten named Whiskers and a big, noisy dog. Setting: one sunny morning, a cozy house next to a big, green park. Event: a big, noisy dog ran by, Whiskers got scared and ran into the park. Problem: Whiskers was all alone and didn’t know how to find his way back home. Problems and solutions: trash on the streets → a cleanup day and more bins; no safe place to play → a new community center or safe playground; people don’t know their neighbors → a "Meet Your Neighbors" day; a broken park → ask the city to fix and clean it.',
    variants: [
      { type: 'multi', mode: 'normal', level: 'easy', q: 'Who are the characters in this story? Choose all the correct answers.', options: ['Whiskers, a small kitten', 'a big, noisy dog', 'a traffic officer'], answer: [0, 1], hint: 'Who is in the story?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the setting of the story?', options: ['one sunny morning, a house next to a big, green park', 'one rainy night, a school', 'last Thursday, Wadi El Rayan'], answer: 0, hint: 'Where and when does it happen?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the problem in this story?', options: ['Whiskers was alone and didn’t know how to find his way home.', 'Whiskers loved to chase butterflies.', 'The park was big and green.'], answer: 0, hint: 'What is wrong at the end?' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match the problem to its solution.', left: ['trash and plastic on the streets', 'no safe place to play', 'people don’t know their neighbors', 'broken swings and dirty benches'], right: ['a cleanup day and more trash bins', 'a new community center or safe playground', 'a "Meet Your Neighbors" day', 'ask the city to fix and clean the park'], answer: [0, 1, 2, 3], hint: 'Start with the trash.' }
    ] },
  { id: 'P7', lesson: 6, boss: true, concept: 'Review 1: the whole unit',
    explain: 'Jobs, can / can’t / able to, the present simple and continuous, story elements.',
    variants: [
      { type: 'table', mode: 'boss', level: 'hard', q: 'Which word completes the sentence?', poc: 'Sentence', cols: ['can', 'can’t', 'able to'], items: ['A fish ___ walk.', 'A fish ___ swim.', 'Are you ___ lift this box?', 'My little brother ___ tie his shoes yet.'], answer: [1, 0, 2, 1], hint: 'Think: is it possible? After are → able to.' },
      { type: 'build', style: 'sentence', mode: 'boss', level: 'hard', q: 'Put the words in order.', parts: ['Ali', 'tells his friends', 'to recycle', 'paper and bottles.'], extra: ['tell'], hint: 'Ali = he → tells.' },
      { type: 'fill', mode: 'boss', level: 'hard', q: 'We have a new car, so now we ___ visit our family more often.', options: ['are able to', 'is able to', 'can’t'], answer: 0, hint: 'A new car helps. I → am; he / she / it → is; you / we / they → are.' }
    ] }
];
})();
