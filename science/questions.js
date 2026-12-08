/* Grade 5 Science (Languages) · Chapter 1 Bones and Muscles
   23 core ideas from the school book, all four lessons (1-1 to 1-4) (Point!, Warm Up, Try, Exercise).
   Each idea has 2-3 phrasings ("variants"). Every game picks one phrasing per idea,
   so a student meets the same idea from a different angle each time.
   boss: true -> the idea is asked at the end in the Boss round.
   type: mc | tf | fill | order | match | tap ; style (mc only): odd | spot | story
   answer: mc/fill/tf -> option index (tf: 0 = True, 1 = False); order -> item indexes in order;
           match -> right index for each left item; tap -> target id
*/
window.CHAPTER = { id: 'g5-lang-ch1', title: 'Bones and Muscles', grade: 'Grade 5', track: 'Languages' };

window.IDEAS = [
  /* ---------- Muscles ---------- */
  { id: 'M1', lesson: 1, concept: 'Bones are hard, muscles are soft',
    explain: 'The body has hard, strong bones and soft muscles.',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Press your arm with a finger. How does it feel?', q: 'Muscles are soft parts inside our bodies.', answer: 0 },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'The hard part you can see in an X-ray.', q: 'The human body has hard, strong ___ and soft muscles.', options: ['bones', 'skin', 'hair'], answer: 0 },
      { type: 'match', mode: 'normal', level: 'medium', hint: 'What supports the body is hard; what stretches and moves is soft.', q: 'Match each part to how it feels.', left: ['Bones', 'Muscles'], right: ['Hard and strong', 'Soft'], answer: [0, 1] },
      { type: 'term', mode: 'normal', level: 'medium', hint: 'They contract and relax to move your body.', q: 'Soft parts inside our body that pull the bones to move it.', answer: 'Muscles' }
    ] },
  { id: 'M2', lesson: 1, concept: 'Muscles pull bones',
    explain: 'Muscles move the body by pulling the bones. They never push.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', hint: 'Imagine a rope. Can you push something with it?', q: 'How do muscles move our bones?', options: ['By pulling them', 'By pushing them', 'By making them soft', 'Bones move by themselves'], answer: 0 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Think about how a rope works: does it push or pull?', q: 'Muscles move the body by pushing the bones.', answer: 1 },
      { type: 'mc', style: 'spot', mode: 'normal', level: 'medium', hint: 'Look at what the muscle does, then correct the sentence.', q: '“Muscles push the bones to help us move.” Choose the right fix.', options: ['Muscles pull the bones to help us move', 'Muscles push the skin to help us move', 'Bones push the muscles to help us move'], answer: 0 }
    ] },
  { id: 'M3', lesson: 1, concept: 'Muscles contract and relax',
    explain: 'The body moves because muscles contract and relax. A contracting muscle pulls the bone.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'When a muscle pulls, it gets shorter.', q: 'Muscles pull bones and move the body by ___.', options: ['contracting', 'relaxing', 'expanding'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Moving needs muscles that change: they get short, then relax.', q: 'Why can the human body move?', options: ['Because muscles contract and relax', 'Because bones bend in the middle', 'Because bones contract like muscles', 'Because the skin pulls the bones'], answer: 0 },
      { type: 'order', fig: 'ch1Photo', p: 'c1bag', mode: 'normal', level: 'medium', hint: 'Start with what the muscle does, then the bone, then the arm.', q: 'Omar lifts his school bag. Put what happens in order.', items: ['The arm bends', 'The inner muscle contracts', 'The forearm bone is pulled up'], answer: [1, 2, 0] },
      { type: 'build', style: 'whatif', mode: 'normal', level: 'medium', hint: 'Muscles are what pull the bones to make them move.', q: 'What happens if all the muscles of the body stopped working?', parts: ['The body', 'will not be able', 'to move'], extra: ['will become soft', 'to grow'] }
    ] },
  { id: 'M4', lesson: 1, concept: 'A contracting muscle gets hard',
    explain: 'When a muscle contracts, it becomes short, thick and hard.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', hint: 'Put a hand on your upper arm and bend it. What do you feel?', q: 'When you bend your arm, what happens to the inner muscle (the biceps)?', options: ['It contracts and becomes thick and hard', 'It relaxes and becomes thin', 'It turns into bone', 'Nothing happens to it'], answer: 0 },
      { type: 'mc', style: 'odd', mode: 'normal', level: 'medium', hint: 'Find the word that is the opposite of the others.', q: 'Which word does NOT describe a contracting muscle?', options: ['Shorter', 'Harder', 'Pulling', 'Softer'], answer: 3 },
      { type: 'mc', style: 'story', mode: 'normal', level: 'medium', hint: 'A tight muscle feels like a firm ball.', q: 'Mona bends her arm strongly and touches her biceps with her other hand. How does it feel?', options: ['Hard', 'Soft', 'Hollow', 'Bendy like rubber'], answer: 0 },
      { type: 'build', style: 'why', mode: 'normal', level: 'hard', hint: 'Start with what happens to the muscle, then to the bone.', q: 'To lift a heavy load, the inner muscle of the upper arm contracts.', parts: ['Because it becomes', 'shorter and harder', 'and pulls the bone up'], extra: ['longer and softer', 'and pushes the bone up'] }
    ] },
  { id: 'M5', lesson: 1, concept: 'Bending the arm',
    explain: 'When you bend your arm, the inner muscle contracts and the outer muscle relaxes.',
    variants: [
      { type: 'tap', diagram: 'armBent', mode: 'timed', seconds: 20, level: 'easy', hint: 'The muscle is at the front of the upper arm.', q: 'Tap the muscle that becomes hard when you bend your arm.', answer: 'in' },
      { type: 'mc', fig: 'ch1Photo', p: 'c1bag', style: 'story', mode: 'normal', level: 'medium', hint: 'One muscle works while the other rests. Which one works when bending?', q: 'Omar bends his arm to lift his heavy school bag. What are his arm muscles doing?', options: ['Inner muscle contracts, outer muscle relaxes', 'Outer muscle contracts, inner muscle relaxes', 'Both muscles contract', 'Both muscles push the bone'], answer: 0 },
      { type: 'match', mode: 'normal', level: 'medium', hint: 'When one muscle does one thing, the other does the opposite.', q: 'You bend your arm. Match each muscle to what it does.', left: ['Inner muscle (biceps)', 'Outer muscle (triceps)'], right: ['Contracts', 'Relaxes'], answer: [0, 1] }
    ] },
  { id: 'M6', lesson: 1, concept: 'Stretching the arm',
    explain: 'When you stretch your arm, the outer muscle contracts and the inner muscle relaxes.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Straightening is the opposite of bending, so the two muscles swap jobs.', q: 'Which is correct when you stretch your arm?', options: ['The outer muscle contracts, and the inner muscle relaxes', 'The inner muscle contracts, and the outer muscle relaxes', 'Both muscles relax', 'Both muscles contract'], answer: 0 },
      { type: 'tap', diagram: 'armStraight', mode: 'normal', level: 'medium', hint: 'The muscle on the back side of the upper arm.', q: 'Omar straightens his arm to push a door open. Tap the muscle that is contracting.', answer: 'out' },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Does the back muscle relax while it is straightening the arm?', q: 'When you stretch your arm, the outer muscle relaxes.', answer: 1 }
    ] },
  { id: 'M7', lesson: 1, boss: true, concept: 'Two muscles work in turns',
    explain: 'Muscles can only pull. One muscle pulls to bend the arm, the other pulls to stretch it.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'A muscle only pulls. So how does the arm go back to where it was?', q: 'Why does the arm need two muscles to bend and stretch?', options: ['A muscle can only pull, so another muscle must pull the other way', 'One muscle rests while the other grows', 'One muscle pushes and the other pulls', 'Two muscles make the bone softer'], answer: 0 },
      { type: 'mc', style: 'story', mode: 'boss', level: 'hard', hint: 'The cup needs bending; the door needs straightening.', q: 'Mona bends her arm to bring a cup to her mouth. Then she pushes a heavy door open with a straight arm. Which muscle contracts in each step?', options: ['Inner muscle, then outer muscle', 'Outer muscle, then inner muscle', 'Inner muscle both times', 'Outer muscle both times'], answer: 0 },
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'Think about the two muscles when bending, then when straightening.', q: 'You bend and stretch your arm again and again. What are the two muscles doing?', options: ['Working in turns: when one contracts, the other relaxes', 'Both contracting at the same time', 'Both relaxing at the same time', 'Only the inner muscle is working'], answer: 0 },
      { type: 'fill', mode: 'boss', level: 'hard', hint: 'The word means taking turns.', q: 'Muscles work in ___, where one muscle contracts and the other one relaxes.', options: ['pairs', 'rows', 'circles'], answer: 0, explain: 'Muscles work in pairs. They take turns: when one muscle contracts, the other one relaxes.' }
    ] },

  /* ---------- 1-2 Structure of Bones ---------- */
  { id: 'B1', lesson: 2, concept: 'Bones support the body',
    explain: 'Bones are very hard. They support the body. Only the joints can bend.',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'What would happen to your body if bones were soft?', q: 'Bones are very hard and support the body.', answer: 0 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'A hard bone does not bend in the middle. Bending happens somewhere else.', q: 'Bones can bend anywhere in the middle.', answer: 1 },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'The word is the opposite of soft.', q: 'Bones are very ___ and support the body.', options: ['hard', 'soft', 'thin'], answer: 0 }
    ] },
  { id: 'B2', lesson: 2, concept: 'Bones protect organs',
    explain: 'Bones protect important organs like the brain and the heart.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', hint: 'Think of the most important organ in the head and in the chest.', q: 'What do bones protect?', options: ['Important organs like the brain and heart', 'Only the hair', 'Only the skin', 'Bones do not protect anything'], answer: 0 },
      { type: 'mc', style: 'story', mode: 'normal', level: 'medium', hint: 'What surrounds the brain like a helmet?', q: 'Youssef bumps his head on a door, but his brain is safe. What protected it?', options: ['The skull bones', 'The cartilage', 'The arm muscles', 'The ribs'], answer: 0 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Bones have two jobs: supporting the body and… what?', q: 'Bones support the body and also protect it.', answer: 0 }
    ] },
  { id: 'B3', lesson: 2, concept: 'Bones cannot move by themselves',
    explain: 'Bones cannot contract. Muscles contract and pull the bones.',
    variants: [
      { type: 'mc', style: 'odd', mode: 'normal', level: 'medium', hint: 'Find the sentence that describes muscles, not bones.', q: 'Which of these is NOT a role of bones?', options: ['Supports the body firmly', 'Protects important organs like the brain and heart', 'Can contract and move by itself, like muscles'], answer: 2 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Bones are hard. Can they contract by themselves?', q: 'Bones can contract and relax like muscles.', answer: 1 },
      { type: 'mc', style: 'spot', mode: 'normal', level: 'medium', hint: 'What moves the body: skin, bones or muscles?', q: '“Bones move the body by contracting.” Choose the right fix.', options: ['Muscles move the body by contracting and pulling the bones', 'Bones move the body by relaxing', 'The skin moves the body by contracting'], answer: 0 }
    ] },
  { id: 'B4', lesson: 2, concept: 'Joint',
    explain: 'A joint is the place where bones connect. The body bends at joints.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 10, level: 'easy', hint: 'Look for the place where two bones meet.', q: 'The place where two bones meet and allow movement is called a ___.', options: ['joint', 'muscle', 'rib'], answer: 0 },
      { type: 'tap', diagram: 'armJoints', mode: 'timed', seconds: 15, level: 'easy', hint: 'The arm bends in the middle. Where is that spot?', q: 'Tap the joint between the upper arm and the forearm.', answer: 'elbow' },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Where does your leg bend in the middle?', q: 'Which of these is a joint?', options: ['The knee', 'The skull', 'The ribs', 'The biceps'], answer: 0 },
      { type: 'term', mode: 'normal', level: 'medium', hint: 'A spot where two bones meet and bending can happen.', q: 'The place where two or more bones meet.', answer: 'Joint' },
      { type: 'build', style: 'whatif', mode: 'normal', level: 'medium', hint: 'Joints are the places where the body bends.', q: 'What happens if there were no joints in the human body?', parts: ['The body', 'will not be able', 'to bend or move'], extra: ['will become soft', 'to grow'] },
      { type: 'build', style: 'why', mode: 'normal', level: 'hard', hint: 'What if the skeleton were one single hard piece?', q: 'Humans have joints in different parts of the body, instead of the skeleton being one solid piece.', parts: ['Because joints', 'connect the bones', 'and let the body bend and move'], extra: ['protect the brain', 'and make the bones softer'], explain: 'Joints connect the bones to each other and let them move, so the body can bend.' }
    ] },
  { id: 'B5', lesson: 2, concept: 'Cartilage',
    explain: 'Joints have cartilage. It is a cushion so bones do not rub against each other and wear out.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'A soft cushion between the bones inside a joint.', q: 'Joints have ___, which acts as a cushion so bones do not rub against each other.', options: ['cartilage', 'muscle', 'skin'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'The smooth part that stops the bone ends from rubbing.', q: 'What do you call the part in joints that acts as a cushion?', options: ['Cartilage', 'Skull', 'Biceps', 'Rib'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'hard', hint: 'What happens when two hard pieces rub together for a long time?', q: 'What would happen if our joints had NO cartilage?', options: ['The bones would rub together and wear out', 'The bones would bend in the middle', 'The muscles would stop pulling', 'We would have more joints'], answer: 0 },
      { type: 'build', style: 'function', mode: 'normal', level: 'hard', hint: 'Think of a cushion: what does it do between two things?', q: 'What is the function of cartilage?', parts: ['It acts as a cushion', 'that reduces the rubbing (friction) between bones', 'and protects them from wearing out'], extra: ['that pulls the bones', 'and makes them bend in the middle'] },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'A word that means two surfaces rubbing together.', q: 'Cartilage acts as a cushion that reduces ___ between the ends of the bones.', options: ['friction (rubbing)', 'movement', 'growth'], answer: 0, explain: 'Cartilage reduces the rubbing (friction) of the bones against each other, so they do not wear out during movement.' }
    ] },
  { id: 'B6', lesson: 2, boss: true, concept: 'Joints move in different ways',
    explain: 'Where a joint is decides how it can move. The elbow bends one way. The shoulder can turn around.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'Pick the sentence saying each joint has its own way of moving.', q: 'Which statement correctly explains the movement of joints?', options: ['The direction and range of bending are decided by the location of the joint', 'All joints in the body can rotate in any direction', 'Joints cannot move at all', 'Only the elbow can move'], answer: 0 },
      { type: 'mc', style: 'story', mode: 'boss', level: 'hard', hint: 'Link the way of moving to where the joint is.', q: 'Ali’s elbow bends only one way, but his shoulder can turn in a circle. Why?', options: ['The place of the joint decides how it can move', 'The elbow has no cartilage', 'The shoulder has no bones', 'All joints really move the same way'], answer: 0 },
      { type: 'tap', diagram: 'armJoints', mode: 'boss', level: 'hard', hint: 'A door hinge moves in only one direction.', q: 'Tap the joint that can bend in ONLY one direction.', answer: 'elbow' },
      { type: 'table', mode: 'boss', level: 'hard', hint: 'Picture a door hinge and a turning ball: which is each joint like?', q: 'Compare between the shoulder joint and the elbow joint.', poc: 'Direction of movement', cols: ['Shoulder joint', 'Elbow joint'], items: ['Moves in different directions', 'Can turn around', 'Bends in one direction only'], answer: [0, 0, 1] }
    ] },
  { id: 'B7', lesson: 2, concept: 'Joints in our body',
    explain: 'Shoulders, elbows, wrists, fingers, the waist, knees and ankles all bend at joints.',
    variants: [
      { type: 'order', mode: 'normal', level: 'medium', hint: 'Start with the joint nearest the head.', q: 'Put these arm joints in order from top to bottom.', items: ['Wrist', 'Shoulder', 'Elbow'], answer: [1, 2, 0] },
      { type: 'mc', style: 'odd', mode: 'normal', level: 'medium', hint: 'Find the part that does not bend.', q: 'Which one is NOT a joint?', options: ['Elbow', 'Knee', 'Wrist', 'Skull'], answer: 3 },
      { type: 'match', mode: 'normal', level: 'medium', hint: 'The elbow is in the arm; the knee is in the leg.', q: 'Match each joint to where it is.', left: ['Elbow', 'Knee', 'Wrist'], right: ['In the middle of the arm', 'In the middle of the leg', 'Between the arm and the hand'], answer: [0, 1, 2] },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'Look for joints of the leg, not the arm.', q: 'Let’s bend our legs! Which joints do we use?', options: ['The waist, knees and ankles', 'The elbows and wrists', 'The skull and ribs', 'The shoulders and fingers'], answer: 0 }
    ] },

  /* ---------- 1-3 Whole Body Skeleton ---------- */
  { id: 'S1', lesson: 3, concept: 'The skeleton',
    explain: 'The skeleton is made of many bones that combine to make the shape of the whole body.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'The name for all the bones put together.', q: 'Many bones combine to make the shape of the whole body. This is called the ___.', options: ['skeleton', 'muscle', 'joint'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'It needs a structure with many bones, not one bone.', q: 'What is the skeleton?', options: ['Many bones connected together to make the shape of the body', 'One big bone in the back', 'All the muscles of the body', 'The skin that covers the body'], answer: 0 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'The body has a frame of bones that gives it its shape.', q: 'The skeleton gives the whole body its shape.', answer: 0 },
      { type: 'term', mode: 'normal', level: 'medium', hint: 'All the bones of the body joined together.', q: 'Many bones joined together that make the shape of the whole body.', answer: 'Skeleton' },
      { type: 'build', style: 'define', mode: 'normal', level: 'hard', hint: 'Start with “a structure”, then the bones, then the shape.', q: 'What is meant by the skeleton?', parts: ['Many bones', 'combine together', 'to make the shape of the whole body'], extra: ['Many muscles', 'to pull the bones'] }
    ] },
  { id: 'S2', lesson: 3, concept: 'About 206 bones',
    explain: 'The human body is made of about 206 connected bones.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 10, level: 'easy', hint: 'A number bigger than 100 and smaller than 300.', q: 'About how many bones make up the human skeleton?', options: ['26', '106', '206', '306'], answer: 2 },
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Think hundreds, not thousands.', q: 'The human body is made of about 206 connected bones.', answer: 0 },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'A number in the hundreds, not tens or thousands.', q: 'The human body is made of about ___ connected bones.', options: ['206', '16', '2006'], answer: 0 }
    ] },
  { id: 'S3', lesson: 3, concept: 'Skull',
    explain: 'The skull wraps and protects the soft brain like a helmet.',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'A helmet protects the head.', q: 'The skull protects the brain like a helmet.', answer: 0 },
      { type: 'tap', diagram: 'skeleton', mode: 'timed', seconds: 15, level: 'easy', hint: 'Tap what surrounds the brain.', q: 'Tap the part that protects the brain.', answer: 'skull' },
      { type: 'mc', style: 'story', mode: 'normal', level: 'medium', hint: 'What do you touch when you press on your head?', q: 'Touch your head. It feels hard everywhere. Why?', options: ['A strong bone, the skull, protects the brain', 'There are many muscles there', 'It is made of cartilage', 'The ribs are there'], answer: 0 },
      { type: 'build', style: 'whatif', mode: 'normal', level: 'medium', hint: 'A brain without protection is easily hurt.', q: 'What happens if there were no skull bones around the brain?', parts: ['The brain', 'will not be protected', 'from injuries'], extra: ['The heart', 'will not be able to bend'] }
    ] },
  { id: 'S4', lesson: 3, concept: 'Ribs',
    explain: 'The ribs protect the heart and lungs in a cage-like shape.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'Ribs protect two organs in the chest: the heart and…', q: 'The ribs protect the heart and the ___.', options: ['lungs', 'stomach', 'brain'], answer: 0 },
      { type: 'tap', diagram: 'skeleton', mode: 'timed', seconds: 15, level: 'easy', hint: 'Look in the chest area.', q: 'Tap the bones that protect the heart and lungs.', answer: 'ribs' },
      { type: 'mc', style: 'story', mode: 'normal', level: 'medium', hint: 'They are many thin bones on both sides of the chest.', q: 'Kareem takes a deep breath and touches his chest. What does he feel?', options: ['Many thin bones lined up sideways', 'One big flat bone', 'Bumpy bones lined up from top to bottom', 'No bones at all'], answer: 0 },
      { type: 'multi', mode: 'normal', level: 'medium', hint: 'Think chest, not belly and not head.', q: 'Which important organs do the ribs protect in a cage-like shape? Choose the two correct answers.', options: ['The brain', 'The heart', 'The lungs', 'The stomach'], answer: [1, 2] },
      { type: 'fix', mode: 'normal', level: 'medium', hint: 'Where do you put your hand to feel your ribs?', q: 'The ribs are located in the abdominal area.', wrong: 'abdominal', answer: 'chest', explain: 'The ribs are in the chest. They protect the heart and lungs in a cage-like shape.' }
    ] },
  { id: 'S5', lesson: 3, concept: 'Backbone supports the body',
    explain: 'The backbone is the pillar of the body. It supports the whole body.',
    variants: [
      { type: 'tap', diagram: 'skeleton', mode: 'timed', seconds: 15, level: 'easy', hint: 'The bones lined up in the middle of the back.', q: 'Tap the backbone.', answer: 'backbone' },
      { type: 'match', mode: 'normal', level: 'medium', hint: 'Match each part with what it protects or holds up.', q: 'Match each part to its job.', left: ['Skull', 'Ribs', 'Backbone'], right: ['Protects the brain', 'Protects the heart and lungs', 'Supports the whole body'], answer: [0, 1, 2] },
      { type: 'mc', style: 'odd', mode: 'normal', level: 'medium', hint: 'Find a job that does not belong to the ribs.', q: 'Which one does NOT describe the ribs?', options: ['Thin bones', 'A cage shape', 'In the chest', 'The pillar that supports the whole body'], answer: 3 },
      { type: 'mc', style: 'story', mode: 'normal', level: 'medium', hint: 'You can feel them in the middle of your back.', q: 'Laila touches the middle of her back. She feels bumpy bones lined up from top to bottom. What are they?', options: ['The backbone', 'The ribs', 'The skull', 'Cartilage'], answer: 0 },
      { type: 'tf', mode: 'normal', level: 'medium', hint: 'Which part protects the heart and lungs?', q: 'The backbone protects the heart and lungs.', answer: 1, explain: 'The ribs protect the heart and lungs. The backbone is the pillar that supports the whole body.' }
    ] },
  { id: 'S6', lesson: 3, boss: true, concept: 'The backbone bends',
    explain: 'The backbone is made of many small connected bones, so we can bend forward, backward, left and right.',
    variants: [
      { type: 'mc', style: 'spot', mode: 'boss', level: 'hard', hint: 'How could the back bend if it were one single bone?', q: '“The backbone is one big bone, so we cannot bend our back.” Choose the right fix.', options: ['The backbone is many small connected bones, so we can bend', 'The backbone is a muscle, so we can bend', 'The backbone is cartilage, so it is soft'], answer: 0 },
      { type: 'mc', style: 'story', mode: 'boss', level: 'hard', hint: 'What if the back could not bend?', q: 'Adam bends forward to tie his shoes, then bends to the left to see his friend. What if his backbone were ONE solid bone?', options: ['He could not bend his back', 'His brain would not be protected', 'His ribs would fall off', 'His muscles would push instead of pull'], answer: 0 },
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'The skull must protect; the back must bend.', q: 'Why does the skeleton have a hard skull AND a backbone made of many small bones?', options: ['To protect the brain and still let us bend', 'To make the body lighter', 'So muscles can push the bones', 'So the skull can bend'], answer: 0 }
    ] },

  /* ---------- 1-4 Animal Bodies ---------- */
  { id: 'A1', lesson: 4, concept: 'Animals have backbones and joints',
    explain: 'Many animals, like dogs, cats and rabbits, have a backbone like humans, and joints in their front and back legs (limbs).',
    variants: [
      { type: 'tf', mode: 'timed', seconds: 10, level: 'easy', hint: 'Touch a dog’s back. What do you feel under the skin?', q: 'Many animals, like dogs, have a backbone just like humans.', answer: 0 },
      { type: 'mc', fig: 'ch1Photo', p: 'c1dog', mode: 'normal', level: 'medium', hint: 'Can a dog bend its leg?', q: 'Which statement correctly explains the structure of a dog’s front legs?', options: ['It has joints (bending parts), just like humans', 'It is one connected hard bone that does not bend anywhere', 'It has muscles but no bones', 'It can bend only at the paw'], answer: 0 },
      { type: 'mc', fig: 'ch1Photo', p: 'c1dog', style: 'story', mode: 'normal', level: 'medium', hint: 'The human elbow is in the middle of the arm. Where is it in the dog?', q: 'Salma looks at her dog’s front leg and finds the part that matches a human “elbow”. Where is it?', options: ['Higher up the leg, away from the ground', 'Touching the ground', 'On the dog’s back', 'A dog has no such part'], answer: 0 }
    ] },
  { id: 'A2', lesson: 4, concept: 'Animals move with muscles and bones',
    explain: 'Animals like dogs and horses also move by their muscles contracting and pulling their bones, just like humans.',
    variants: [
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'What pulls the bones so the body moves?', q: 'Dogs and horses move by ___ contracting and pulling the bones, just like humans.', options: ['muscles', 'skin', 'hair'], answer: 0 },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', hint: 'Think: what pulls a horse’s bones?', q: 'A horse’s muscles contract and pull its ___ to move its body.', options: ['bones', 'hair', 'skin'], answer: 0 },
      { type: 'tf', mode: 'normal', level: 'medium', hint: 'Do the rules of movement change between people and animals?', q: 'Muscles move bones by completely different rules in humans and in animals.', answer: 1 }
    ] },
  { id: 'A3', lesson: 4, boss: true, concept: 'Bones fit how an animal lives',
    explain: 'Bone length and how the muscles are attached differ a little depending on how the animal lives, like running fast or flying. The way bones and muscles move the body is very similar to humans.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'A rabbit jumps and a bird flies. Are their bones exactly alike?', q: 'What does the difference in bone length and shape among animals depend on?', options: ['How the animal lives and moves (running, jumping, flying)', 'The colour of the animal’s body', 'How much water the animal drinks', 'Whether the animal has a backbone or not'], answer: 0 },
      { type: 'mc', fig: 'ch1Photo', p: 'c1rabbit', style: 'story', mode: 'boss', level: 'hard', hint: 'What helps a rabbit jump?', q: 'Omar holds a rabbit and sees that its back legs have very long bones. Why?', options: ['Long back-leg bones make it easy to jump', 'Long bones keep the rabbit warm', 'Long bones protect its heart and lungs', 'Long bones mean the rabbit has no joints'], answer: 0 },
      { type: 'mc', mode: 'boss', level: 'hard', hint: 'Choose the sentence linking bone shape to the way an animal moves.', q: 'Which statement correctly explains the body structure of animals?', options: ['Bone shapes differ because each animal is adapted to its own kind of movement', 'Animal muscles push bones, but human muscles pull them', 'Animals have no joints, so their legs do not bend', 'Every animal has exactly the same bones as a human'], answer: 0 },
      { type: 'build', style: 'why', mode: 'boss', level: 'hard', hint: 'Each animal needs bones that suit its way of life.', q: 'The shapes and lengths of bones differ from one animal to another.', parts: ['Because each animal', 'lives and moves', 'in a different way'], extra: ['has a different colour', 'drinks different water'] }
    ] },

  /* ---------- Bonus: Column "The Camel" (enrichment, not in the core 23) ----------
     bonus: true -> never part of the Quest's core questions or its stars; one bonus question comes after the Boss round */
  { id: 'C1', lesson: 4, bonus: true, concept: 'Camel knee pads',
    explain: 'When a camel sits, the joints that touch the ground are covered by thick skin called calluses. Soft cushioning tissue inside protects where the bones connect.',
    variants: [
      { type: 'mc', fig: 'ch1Photo', p: 'c1camel', mode: 'normal', level: 'medium', hint: 'What protects the joints from hard ground?', q: 'A camel sits down on the hard ground. What protects the joints that touch the ground?', options: ['Thick skin pads (calluses) with soft cushions inside', 'Its long hair', 'Its hump', 'Nothing protects them'], answer: 0 },
      { type: 'tf', mode: 'normal', level: 'easy', hint: 'Think about the skin at the camel’s joints when it kneels.', q: 'A camel has thick skin pads on the joints that touch the ground when it sits.', answer: 0 }
    ] },
  { id: 'C2', lesson: 4, bonus: true, concept: 'Camel toe bones',
    explain: 'The bones in a camel’s toes spread out wide when it steps, so the foot covers more ground and does not sink into soft sand.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'How do the camel’s toes spread on sand?', q: 'Why don’t a camel’s feet sink into the soft sand?', options: ['Its toe bones spread out wide, so its weight is spread over more sand', 'Its feet are very small', 'It walks very slowly', 'Its hump makes it lighter'], answer: 0 },
      { type: 'fill', mode: 'normal', level: 'medium', hint: 'Think about which part of the foot spreads out.', q: 'When a camel steps on the sand, the ___ in its toes spread out wide.', options: ['bones', 'hairs', 'nails'], answer: 0 }
    ] },
  { id: 'C3', lesson: 4, bonus: true, concept: 'The hump is fat',
    explain: 'The hump is not full of water. It is fat. The camel breaks down this fat to make energy for its muscles on long trips, and keeping the fat on its back lets heat escape from the rest of its body.',
    variants: [
      { type: 'tf', mode: 'normal', level: 'easy', hint: 'Does a camel really store water in its hump?', q: 'A camel’s hump is full of water.', answer: 1 },
      { type: 'mc', mode: 'normal', level: 'medium', hint: 'What does the body store to give it energy?', q: 'What is inside a camel’s hump?', options: ['Fat, which gives energy to its muscles', 'Water', 'Bones', 'Air'], answer: 0 },
      { type: 'mc', mode: 'normal', level: 'hard', hint: 'Think about the heat in the desert.', q: 'Why is it smart that a camel keeps its fat on its back only?', options: ['The rest of its body can let heat escape easily', 'Its back gets heavier, so it walks faster', 'The fat protects its brain', 'The fat makes its legs longer'], answer: 0 }
    ] },

  /* ---------- Exam extras from the outside guide (not in the school book's core) ----------
     bonus: true + guide: true -> never part of the Quest's core questions or its stars, but the Exam Hall asks them like any other idea */
  { id: 'X1', lesson: 2, bonus: true, guide: true, concept: 'Joints: one direction or many',
    explain: 'The knee and the elbow bend in one direction only. The shoulder and the hip can move in different directions. (Some guide books also count the ankle with the one-direction joints.)',
    variants: [
      { type: 'multi', mode: 'normal', level: 'hard', hint: 'Choose the joints that work like a door hinge.', q: 'Which of these joints bend in only one direction?', options: ['Knee', 'Elbow', 'Hip', 'Shoulder'], answer: [0, 1] },
      { type: 'table', mode: 'normal', level: 'hard', hint: 'Think: which joint moves like a door hinge, and which can turn around?', q: 'Sort these joints by how they move.', cols: ['One direction only', 'Different directions'], items: ['Knee', 'Elbow', 'Shoulder', 'Hip'], answer: [0, 0, 1, 1] },
      { type: 'tf', mode: 'normal', level: 'medium', hint: 'The hip joint is like the shoulder joint.', q: 'The hip joint, like the shoulder joint, can move in different directions.', answer: 0 }
    ] }
];
