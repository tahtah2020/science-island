/* English · Prep 3 · Term 1 · Unit 4 "Screen Time" · ministry book "English, Preparatory Schools, Year Three, Term 1" (Student's Book), 2026/2027 (book pages 59-71)
   One English book for both tracks (subject lang { lang: 'en', ar: 'en' }), so there is no _ar file.
   Lessons: 1 Screen Time (pp 60-61) · 2 Egypt's Smart Future: modal verbs and connectors (pp 62-63) · 3 Balancing Screen Time (p 64)
            4 Story Time: The School Garden Project, Chapter Four "Growing Success" (pp 65-66) · 5 Let's Talk (pp 67-68) · 6 Small Change: a blog post (p 69) + Assessment Corner (p 70);
            p 59 (learning outcomes) and p 71 (Self-Reflection) are not asked. Review 1 is not asked: it waits until every unit of the term is live.
   Idea letters (one per lesson): S, T, U, V, W, X (S starts at S5: S1-S4 are the Start Smart ideas of ep3u1).  Boss ideas: S11, T7, U6, V7, W7, X7.
   Easy first, difficulty rises slowly; hard only in the Boss idea. Every phrasing has a hint that points to the text or the rule, never the answer.
   Rules: answers of mc/fill at index 0 (the page shuffles) · distractors = real slips · no "correct the underlined word".
   Pictures: english/assets/p3t_*.webp (generated, job ep3u4 on branch images) and earlier pictures of Prep 1 and Prep 3; fig 'photo', tap grid 'time6'. Phones and machines have no face and no eyes.
   Review notes (the book prints no answer key):
   - Listening is not asked: p 62 ex 3 is QR audio with no printed text. The four words of ex 2 are asked, because the book prints the words and their meanings. "Young people are the future of Egypt" is asked only from p 70 ex 2, where the word box is printed.
   - Open tasks are not asked: p 60 ex 1, p 61 ex 3 question 3, p 62 ex 1 and ex 4, p 64 ex 1 and questions 5-6 as opinions, p 65 ex 1, p 66 ex 7 question 1, p 67 warm-up, p 69 Your task, p 70 ex 4.
   - p 63 ex 5 number 3 "You ___ use a strong password" and number 5 "We ___ help elderly people": "should" is used (outside books); "must" is also good English, so it is never a wrong option.
   - p 63 ex 5 number 4 "She ___ use her laptop at school": the outside books differ (can / can't), so the permission is written in the question and the other word is never a wrong option.
   - p 63 ex 6: "must" and "should" (or "mustn't" and "shouldn't") are both possible, so only the form is tested.
   - p 63 ex 7: Although / Even though / While are all possible in 1 and 2, so none of them is ever a wrong option for another.
   - p 66 ex 6 number 2 prints the option "a & b" (friendly and unfriendly), which is not a real choice: only "eco-friendly" is asked, without that option.
   - p 68 ex 5 number 1 "My mobile distracts me, ___ I can't control my time on it": and / so / because are all possible, so it is not asked.
   - The words scroll, side effects, shocked, realize, notifications and in control have no printed definition: their meanings come from the text. */
(function () {
window.CHAPTER = { id: 'ep3u4', title: 'Screen Time' };
/* name -> [file, screen-reader label (never the answer)] */
const PIX = {
  eyes: ['p3t_tired_eyes', 'A boy at a desk in front of a laptop in the evening'], bed: ['p3t_phone_bed', 'A boy in bed at night with a phone'], sofa: ['p3t_game_sofa', 'A boy on a sofa in front of a television'],
  movie: ['p3t_movie', 'A family on a sofa in front of a television'], mono: ['p3t_monorail', 'A train on a high track'], city: ['p3t_smart_city', 'Tall glass buildings and green parks'], red: ['p3t_red_light', 'A boy on the pavement beside a traffic light'],
  old: ['p3t_help_old_man', 'A boy and an old man with a bag in a street'], rain: ['p3t_rain_walk', 'Two boys in a street in the rain'], hw: ['p3t_tired_hw', 'A boy at a desk with a notebook'], pizza: ['p3t_pizza_pasta', 'Two boys at a table with two plates'],
  shock: ['p3t_shocked_phone', 'A boy on his bed looking at a phone'], drawer: ['p3t_phone_drawer', 'A hand, a phone and an open drawer'], read: ['p3t_read_bed', 'A boy in bed under a lamp'], bells: ['p3t_bell_phone', 'A phone with small bubbles beside a notebook'],
  leader: ['p3t_leader', 'Girls talking in a school garden'], lunch: ['p3t_garden_lunch', 'Three girls at a table in a garden'], cook: ['p3t_cafeteria', 'A cook with vegetables in a kitchen'], soil: ['p3t_fertilizer', 'Two hands, a bucket and a small plant'],
  visit: ['p3t_visitors', 'Boys at the gate of a garden'], weak: ['p3t_weak_plant', 'Two girls beside a plant'], mum: ['p3t_mother_son', 'A mother and her son on a sofa'], pals: ['p3t_two_friends', 'Two boys talking in a school yard'],
  timer: ['p3t_timer', 'A round object between a game controller and a book'], sw: ['p3t_light_switch', 'A hand at a switch on a wall'], jacket: ['p3t_jacket', 'A boy with a brown jacket and an open box'], solar: ['p3t_solar', 'A house with panels on its roof'],
  hall: ['p3t_museum_hall', 'Visitors in a big hall with a stone statue'], photo: ['p3t_photo_ask', 'Two boys in a school yard, one with a phone'], eraser: ['p3t_eraser', 'Two boys at their desks'], screens: ['p3t_screens', 'Three devices on a desk'], run: ['p3t_run_park', 'A boy in a park'],
  lib: ['p3c_quiet_lib', 'A room with bookshelves and a table'], pass: ['p3a_safe_laptop', 'A laptop with a padlock'], bench: ['p3c_bench_talk', 'Two boys on a bench'],
  meal: ['p3c_family_table', 'A family at a table'], laptop: ['p3a_nader_email', 'A boy with a laptop at a desk'], plan: ['p3i_tasks', 'A sheet with a list and a pen'], write: ['p3i_write', 'A boy writing at a desk'], ball: ['p3i_park_ball', 'Children with a ball in a park'],
  garden: ['p3a_proud_garden', 'Four girls in front of a garden'], gate: ['p3i_new_school', 'Boys walking through a school gate'], lesson: ['p3i_lesson', 'A teacher and students in a classroom'], tv: ['p1l_distracted', 'A boy with an open book and a television']
};
const pic = f => ({ fig: 'photo', pic: { src: [PIX[f][0]], label: PIX[f][1] } });
const T = { mode: 'timed', seconds: 15 }, T12 = { mode: 'timed', seconds: 12 };
const plus = (a, b) => Object.assign({}, a, b);
const mc = (level, q, right, wrong, hint, o) => Object.assign({ type: 'mc', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const fill = (level, q, right, wrong, hint, o) => Object.assign({ type: 'fill', mode: 'normal', level, q, options: [right].concat(wrong), answer: 0, hint }, o);
const tf = (level, q, truth, hint, o) => Object.assign({ type: 'tf', mode: 'normal', level, q: 'True or false? ' + q, answer: truth ? 0 : 1, hint }, o);
const term = (level, q, answer, choices, hint, o) => Object.assign({ type: 'term', mode: 'normal', level, q, answer, choices, hint }, o);
const tap = (q, answer, hint) => ({ type: 'tap', diagram: 'time6', mode: 'timed', seconds: 15, level: 'easy', q, answer, hint });
const match = (left, right, hint, q) => ({ type: 'match', mode: 'normal', level: 'medium', q: q || 'Match the words to their meanings.', left, right, answer: left.map((_, i) => i), hint });
const build = (level, parts, extra, hint, o) => Object.assign({ type: 'build', style: 'sentence', mode: 'normal', level, q: 'Put the words in order.', parts, extra, hint }, o);
const multi = (q, options, answer, hint) => ({ type: 'multi', mode: 'boss', level: 'hard', q, options, answer, hint });
const table = (q, cols, items, answer, hint) => ({ type: 'table', mode: 'boss', level: 'hard', q, poc: 'Sentence', cols, items, answer, hint });
/* the right sequence is written first to last; the page gets it mixed */
const order = (mode, level, q, seq, hint) => ({ type: 'order', mode, level, q, items: [seq[1], seq[3], seq[0], seq[2]], answer: [2, 0, 3, 1], hint });
const boss = o => Object.assign({}, o, { mode: 'boss', level: 'hard' });
const IDEAS = [];

/* ---------- Lesson 1 · Screen Time (pp 60-61) ---------- */
IDEAS.push(
  { id: 'S5', lesson: 1, concept: 'Words: physical, entertainment, expert (p 61 ex 4)',
    explain: 'physical: related to the body. entertainment: fun activities like games or watching TV. expert: a person who knows a lot about something.',
    variants: [
      term('easy', 'Fun activities like games or watching TV.', 'entertainment', ['homework', 'health', 'rest'], 'You do them in your free time to enjoy yourself.', plus(pic('sofa'), T)),
      term('easy', 'A person who knows a lot about something.', 'expert', ['beginner', 'visitor', 'teenager'], 'You ask this person for advice.', T),
      term('easy', 'Related to the body.', 'physical', ['mental', 'social', 'useful'], 'Running and jumping are activities of this kind.', plus(pic('run'), T)),
      fill('medium', 'Dr. Hany has studied sleep for twenty years. He is an ___.', 'expert', ['activity', 'entertainment'], 'He knows a lot about sleep.'),
      fill('medium', 'Football is a ___ activity: it makes your body strong.', 'physical', ['mental', 'digital'], 'Look at the word “body” in the sentence.', pic('ball'))
    ] },
  { id: 'S6', lesson: 1, concept: 'Words: balance, useful, screen time (p 61 ex 4)',
    explain: 'balance: to keep things equal or in the right amount. useful: helpful for learning or work. screen time: the time spent looking at a screen.',
    variants: [
      term('easy', 'Helpful for learning or work.', 'useful', ['harmful', 'boring', 'tired'], 'Doing schoolwork on a laptop is like this.', plus(pic('laptop'), T)),
      term('easy', 'The time spent looking at a screen.', 'screen time', ['bedtime', 'free time', 'lunch time'], 'Think of phones, tablets, and TVs.', plus(pic('screens'), T)),
      term('medium', 'To keep things equal or in the right amount.', 'balance', ['scroll', 'waste', 'avoid'], 'Think of two sides that are not too heavy and not too light.'),
      fill('medium', 'You should ___ screen use with physical activity and rest.', 'balance', ['waste', 'scroll'], 'Not too much of one thing, and not too little of the other.'),
      match(['physical', 'expert', 'useful', 'balance'], ['related to the body', 'a person who knows a lot', 'helpful for learning or work', 'to keep things in the right amount'], 'Only one of the words is a person, and only one is a verb here.')
    ] },
  { id: 'S7', lesson: 1, concept: 'Words from the text: scroll, mentally, side effects (p 60 ex 2)',
    explain: 'Teenagers scroll through social media: they move up and down the pages on a screen. Too much screen time can affect your health physically (the body) and mentally (the mind). Side effects are bad things that happen as well, such as tired eyes and headaches.',
    variants: [
      mc('easy', 'Teenagers ___ through social media.', 'scroll', ['limit', 'sleep', 'build'], 'Their finger moves up and down on the screen.', T),
      mc('easy', 'Which part of you does the word “mentally” point to?', 'the mind', ['the hands', 'the skin', 'the feet'], 'It is about thoughts and feelings.', T),
      mc('medium', 'Tired eyes, headaches, and trouble sleeping are ___ of too much screen time.', 'side effects', ['physical activities', 'short breaks', 'new skills'], 'They are bad results that you don’t want.', pic('eyes')),
      mc('medium', 'What is the opposite of “mentally” in the text?', 'physically', ['helpfully', 'finally', 'daily'], 'One is about the mind; the other is about the body.'),
      fill('medium', 'I ___ through the pages on my phone to find a recipe.', 'scrolled', ['balanced', 'avoided'], 'I moved the pages up and down.')
    ] },
  { id: 'S8', lesson: 1, concept: 'Reading: not all screen time is the same (p 60 ex 2)',
    explain: 'Screens include phones, computers, tablets, and TVs. Some screen time is useful, like doing schoolwork or learning a new skill online. Other screen time, such as watching videos or playing games for hours, may not be helpful.',
    variants: [
      tf('easy', 'All screen time is the same.', false, 'Read the first sentence of the second paragraph.', T),
      mc('easy', 'What do students use laptops for in the text?', 'homework', ['shopping', 'cooking', 'traveling'], 'Read the sentence that begins “Students use laptops”.', plus(pic('laptop'), T)),
      mc('easy', 'What do families do on the weekend in the text?', 'watch movies', ['write emails', 'build robots', 'plant trees'], 'Look at what they are doing together.', pic('movie')),
      mc('medium', 'Which screen time is useful?', 'learning a new skill online', ['playing games for five hours', 'watching videos all night', 'scrolling during a meal'], 'Remember the definition of “useful” in the book.'),
      mc('medium', 'Which screen time may not be helpful?', 'playing games for hours', ['doing your schoolwork', 'learning a skill online', 'reading a lesson again'], 'Look at how long it takes and what you learn from it.', pic('sofa'))
    ] },
  { id: 'S9', lesson: 1, concept: 'Reading: the limit and the side effects (p 60 ex 2, p 61 ex 3 question 2 and ex 5)',
    explain: 'Experts say young people should not spend more than two hours a day on entertainment screen time. Too much screen time causes tired eyes, headaches, and trouble sleeping. It can make it harder to focus and may make you stressed.',
    variants: [
      mc('easy', 'What is the most entertainment screen time for young people a day, according to experts?', 'two hours', ['four hours', 'six hours', 'ten hours'], 'Read the sentence that begins with “Experts say”.', T),
      tf('easy', 'Too much screen time can cause trouble sleeping.', true, 'Read the last sentence before “Moreover”.', plus(pic('bed'), T)),
      mc('medium', 'Why is it important to limit screen time?', 'because too much of it affects our health', ['because screens are always too expensive', 'because schoolwork is never done online', 'because experts don’t like technology'], 'What happens to the eyes, the head, and sleep?', pic('eyes')),
      mc('medium', 'Too much screen time makes it harder to ___.', 'focus', ['scroll', 'eat', 'watch TV'], 'Read the sentence that begins with “Moreover”.'),
      mc('medium', 'Hana played games for five hours today. What would experts say?', 'It is too much.', ['It is the right amount.', 'It is too little.', 'It is good for her eyes.'], 'Compare five hours with the number in the text.')
    ] },
  { id: 'S10', lesson: 1, concept: 'Reading: healthy activities and the main idea (p 60 ex 2, p 61 ex 3 question 1 and ex 5)',
    explain: 'Balance screen use with physical activity, face-to-face time with friends, and rest. Take short breaks, and do other activities away from screens. The main idea: screen time can be useful, but we need to balance it.',
    variants: [
      tap('Tap the picture of face-to-face time with a friend.', 'tmTalk', 'The two people look at each other, not at a screen.'),
      tap('Tap the picture of a physical activity.', 'tmBall', 'The children move and run.'),
      mc('easy', 'What should you take to avoid the side effects?', 'short breaks', ['longer videos', 'more games', 'a new phone'], 'You stop for some minutes and rest.', T),
      mc('medium', 'What is the main idea of the text?', 'Screens can be useful, but we should balance our screen time.', ['Students should never use laptops or tablets for their homework.', 'Families should watch more movies together on the weekend.', 'Playing games for hours is the best way to learn new skills.'], 'Choose the sentence that covers all the paragraphs.'),
      mc('medium', 'Which activity helps you balance your screen use?', 'meeting friends in the park', ['changing from a phone to a tablet', 'watching TV after a computer game', 'scrolling in bed before you sleep'], 'Three of the activities still need a screen.')
    ] },
  { id: 'S11', lesson: 1, boss: true, concept: 'Screen Time (Boss)',
    explain: 'Some screen time is useful and some may not be helpful. Limit entertainment to two hours a day, take short breaks, and do other activities away from screens.',
    variants: [
      multi('Which are side effects of too much screen time? Choose all the correct answers.', ['tired eyes', 'headaches', 'trouble sleeping', 'better focus'], [0, 1, 2], 'One of them is a good thing.'),
      table('Is it useful screen time or entertainment?', ['useful', 'entertainment'], ['doing schoolwork on a laptop', 'watching a funny movie', 'learning a new skill online', 'playing a video game'], [0, 1, 0, 1], 'The definition of the second word in the book is “fun activities like games or watching TV”.'),
      boss(mc('hard', 'Omar studies online for one hour, then he plays video games for four hours. What is the best advice?', 'Play less, and go out with your friends.', ['Stop studying online, and play more.', 'Change the game, and keep the same hours.', 'Study during the game to save time.'], 'Which part of his day is over the limit of the experts?', pic('sofa'))),
      boss(build('hard', ['It’s important', 'to balance', 'screen use', 'with physical activity.'], ['balancing'], 'After “It’s important” we use “to” and the infinitive.')),
      boss(mc('hard', 'Which sentence is true according to the text?', 'Screen time can affect both the body and the mind.', ['Only young children get tired eyes from screens.', 'Two hours is the limit for homework on a laptop.', 'Screens are never helpful for learning new things.'], 'Think of the words “physically and mentally”.'))
    ] }
);

/* ---------- Lesson 2 · Egypt's Smart Future (pp 62-63) ---------- */
IDEAS.push(
  { id: 'T1', lesson: 2, concept: 'Words: smart, focused, modern, distraction (p 62 ex 2)',
    explain: 'smart: uses technology. focused: not easily distracted. modern: something new and advanced. distraction: something that takes attention away.',
    variants: [
      term('easy', 'Something that takes attention away.', 'distraction', ['habit', 'future', 'project'], 'A loud TV can be one when you study.', plus(pic('tv'), T)),
      term('easy', 'Not easily distracted.', 'focused', ['stressed', 'shocked', 'modern'], 'A student who thinks only about the lesson is like this.', T),
      term('medium', 'Something new and advanced.', 'modern', ['ancient', 'tired', 'focused'], 'It is the opposite of “old”.', pic('mono')),
      fill('medium', 'A ___ city uses technology to make life easier.', 'smart', ['noisy', 'tired'], 'We also use this word before “phone”.', pic('city')),
      match(['smart', 'focused', 'modern', 'distraction'], ['uses technology', 'not easily distracted', 'new and advanced', 'takes attention away'], 'Only one of the words is a noun. Start with it.')
    ] },
  { id: 'T2', lesson: 2, concept: 'Modal verbs: meaning (p 63 Tip 1)',
    explain: 'must: obligation. can / can’t: permission. mustn’t: prohibition. should / shouldn’t: advice.',
    variants: [
      mc('easy', 'We use “must” for ___.', 'obligation', ['permission', 'advice', 'prohibition'], 'Look at the example: “You must follow safety rules.”', T),
      mc('easy', 'We use “should” for ___.', 'advice', ['obligation', 'prohibition', 'permission'], 'A friend or a doctor says it to help you.', T),
      mc('medium', '“You mustn’t lie about your identity online.” What does this sentence show?', 'prohibition', ['advice', 'permission', 'ability'], 'Is it OK to do it, or is it not allowed at all?'),
      mc('medium', '“You can change your settings.” What does this sentence show?', 'permission', ['prohibition', 'obligation', 'advice'], 'You are free to do it if you want.'),
      match(['must', 'can', 'mustn’t', 'should'], ['obligation', 'permission', 'prohibition', 'advice'], 'Think of a rule, a free choice, a “no” sign, and a friend’s idea.', 'Match the modal verbs to their use.')
    ] },
  { id: 'T3', lesson: 2, concept: 'Complete with modal verbs (p 63 ex 5)',
    explain: 'You mustn’t make noise in the library. You mustn’t cross the road when the light is red. You should use a strong password. She can use her laptop at school. We should help elderly people.',
    variants: [
      mc('easy', 'You ___ make noise in the library.', 'mustn’t', ['must', 'should', 'can'], 'People there need a quiet place to read.', plus(pic('lib'), T)),
      mc('easy', 'You ___ cross the road when the light is red.', 'mustn’t', ['should', 'must', 'can'], 'It is very dangerous, so it is not allowed.', plus(pic('red'), T)),
      mc('easy', 'You ___ use a strong password.', 'should', ['shouldn’t', 'mustn’t', 'can’t'], 'It keeps your information safe, so it is a good idea.', pic('pass')),
      mc('medium', 'The school allows laptops, so she ___ use her laptop at school.', 'can', ['mustn’t', 'shouldn’t', 'cans'], 'The word “allows” shows permission. Modal verbs never take “-s”.'),
      mc('medium', 'We ___ help elderly people.', 'should', ['shouldn’t', 'mustn’t', 'should to'], 'It is good and kind to do it. After a modal verb there is no “to”.', pic('old'))
    ] },
  { id: 'T4', lesson: 2, concept: 'Write sentences with modal verbs: the form (p 63 ex 6)',
    explain: 'After a modal verb use the infinitive without “to”: Users must read the privacy policy. You mustn’t post photos without asking. Students must be quiet in the class. You can’t go before 5:00 p.m.',
    variants: [
      build('easy', ['Users', 'must', 'read', 'the privacy policy.'], ['reading'], 'Start with the people; the modal verb comes before the main verb.', T),
      mc('easy', 'Students must ___ quiet in the class.', 'be', ['are', 'being', 'to be'], 'After a modal verb use the infinitive without “to”.', plus(pic('lesson'), T)),
      build('medium', ['You', 'mustn’t post', 'photos', 'without asking.'], ['mustn’t posting'], 'First the subject, then the modal verb and the main verb.', pic('photo')),
      mc('medium', 'you / go / before / 5:00 p.m. (It isn’t allowed.)', 'You can’t go before 5:00 p.m.', ['You can’t to go before 5:00 p.m.', 'You can’t going before 5:00 p.m.', 'You don’t can go before 5:00 p.m.'], 'Check two things: how the modal verb becomes negative, and the verb after it.'),
      mc('medium', 'Which sentence is correct?', 'She should limit her screen time.', ['She shoulds limit her screen time.', 'She should to limit her screen time.', 'She should limits her screen time.'], 'Modal verbs don’t change with “she”, and the next verb is an infinitive.')
    ] },
  { id: 'T5', lesson: 2, concept: 'Connectors: contrast and balance (p 63 Tip 2)',
    explain: 'While / Although / Even though: contrast. On one hand … On the other hand …: balance between two sides. Although he is rich, he isn’t happy.',
    variants: [
      mc('easy', 'We use “although” and “even though” for ___.', 'contrast', ['reason', 'time', 'place'], 'Look at the example: he is rich, but he isn’t happy.', T),
      mc('easy', 'On one hand, studying online is easy. On the ___ hand, it can be hard to focus at home.', 'other', ['second', 'another', 'left'], 'The phrase shows the second side of the idea.', plus(pic('laptop'), T)),
      mc('medium', '___ he is rich, he isn’t happy.', 'Although', ['Because', 'So', 'But'], 'The two ideas are surprising together. The connector starts the sentence.'),
      mc('medium', 'On one hand, social media helps students know a lot of things. On the other hand, ___.', 'it can waste time', ['it helps them learn', 'it gives them information', 'it is very useful'], 'After this phrase we need the opposite side.'),
      mc('medium', 'Which sentence is correct?', 'Although he is rich, he isn’t happy.', ['Although he is rich, but he isn’t happy.', 'Although he is rich, so he isn’t happy.', 'He is rich, although but he isn’t happy.'], 'One connector is enough to join two sentences.')
    ] },
  { id: 'T6', lesson: 2, concept: 'Use connectors in sentences (p 63 ex 7-8)',
    explain: 'Although it was raining, we went outside. Although it is useful, it sometimes has lots of disadvantages. On one hand, technology helps us. On the other hand, it causes distractions. Even though he was tired, he finished his homework. I like pizza while my brother likes pasta.',
    variants: [
      mc('easy', '___ it was raining, we went outside.', 'Although', ['Because', 'So', 'On one hand'], 'People usually stay at home in the rain, so the result is surprising.', plus(pic('rain'), T)),
      mc('easy', '___, technology helps us. On the other hand, it causes distractions.', 'On one hand', ['Even though', 'Because', 'While'], 'Look at the phrase at the beginning of the second sentence.', T),
      mc('medium', '___ it is useful, it sometimes has lots of disadvantages.', 'Even though', ['Because', 'So', 'On the other hand'], 'There is one good point and one bad point in the same sentence.'),
      build('medium', ['Even though', 'he was tired,', 'he finished', 'his homework.'], ['but he finished'], 'Begin with the connector. Don’t use two connectors.', pic('hw')),
      build('medium', ['I like pizza', 'while', 'my brother', 'likes pasta.'], ['like pasta.'], 'The connector joins two different tastes. Check the verb after “my brother”.', pic('pizza'))
    ] },
  { id: 'T7', lesson: 2, boss: true, concept: 'Modal verbs and connectors (Boss)',
    explain: 'Modal verb + infinitive without “to”. mustn’t = not allowed; shouldn’t = not a good idea. Use one connector to join two ideas.',
    variants: [
      table('Is the sentence correct or wrong?', ['correct', 'wrong'], ['You should limit your screen time.', 'She can uses her laptop.', 'Users must read the policy.', 'You mustn’t to lie online.'], [0, 1, 0, 1], 'Look only at the word after the modal verb.'),
      multi('Which connectors show contrast? Choose all the correct answers.', ['although', 'even though', 'while', 'because'], [0, 1, 2], 'One of them gives a reason.'),
      boss(mc('hard', 'It isn’t allowed to take photos here. (mustn’t)', 'You mustn’t take photos here.', ['You mustn’t to take photos here.', 'You mustn’t taking photos here.', 'You don’t mustn’t take photos here.'], 'Subject + modal verb + infinitive without “to”.')),
      boss(mc('hard', '___ phones are useful, students ___ use them during an exam.', 'Although … mustn’t', ['Because … must', 'So … mustn’t', 'Because … should'], 'First join two opposite ideas; then think of the exam rules.')),
      boss(build('hard', ['Although', 'it is useful,', 'it sometimes has', 'lots of disadvantages.'], ['but it has'], 'The good point comes first, and there is only one connector.'))
    ] }
);

/* ---------- Lesson 3 · Balancing Screen Time (p 64) ---------- */
IDEAS.push(
  { id: 'U1', lesson: 3, concept: 'Words in bold: shocked, realize, notifications (p 64 ex 2)',
    explain: 'shocked: very surprised, usually by something bad. realize: to understand or notice something. notifications: messages or sounds that tell you something new has arrived on your phone.',
    variants: [
      term('easy', 'Very surprised by something bad.', 'shocked', ['relaxed', 'proud', 'bored'], 'The writer felt like this about the six hours.', plus(pic('shock'), T)),
      term('easy', 'Messages that tell you something new has arrived on your phone.', 'notifications', ['activities', 'journals', 'hours'], 'They make a sound and take your attention away.', plus(pic('bells'), T)),
      term('medium', 'To understand or notice something that you didn’t know before.', 'realize', ['improve', 'reduce', 'turn off'], 'The writer didn’t do this about picking up the phone.'),
      fill('medium', 'I was ___ when I saw that I had used my phone for six hours!', 'shocked', ['shocking', 'shock'], 'The adjective for a person’s feeling ends in “-ed”.'),
      fill('medium', 'I didn’t ___ that it was so late. I didn’t look at the clock.', 'realize', ['balance', 'improve'], 'It means that I didn’t notice.')
    ] },
  { id: 'U2', lesson: 3, concept: 'Reading: the screen time report (p 64 ex 2, question 1)',
    explain: 'Last weekend, the writer checked the screen time report and was shocked: almost six hours on the phone each day! The writer didn’t realize how often he/she picked it up, and wants to make a change.',
    variants: [
      mc('easy', 'What did the writer check last weekend?', 'the screen time report', ['the weather report', 'the exam results', 'the football scores'], 'Read the first sentence of the text.', T),
      mc('easy', 'How long did the writer use the phone each day?', 'almost six hours', ['one hour', 'two hours', 'almost ten hours'], 'The number is in bold in the text.', T),
      mc('medium', 'Last weekend, the writer was surprised because he/she ___.', 'used the phone for six hours a day', ['lost the phone at school', 'watched a movie for six hours', 'had no internet connection'], 'Read the sentence with “I was shocked”.', pic('shock')),
      tf('medium', 'The writer knew how often he/she picked up the phone.', false, 'Read the sentence with “I didn’t”.'),
      mc('medium', 'What does the writer want to do after reading the report?', 'make a change', ['buy a new phone', 'stop going to school', 'watch more videos'], 'Read the last sentence of the first paragraph.')
    ] },
  { id: 'U3', lesson: 3, concept: 'Reading: the new plan (p 64 ex 2, questions 2-3)',
    explain: 'The plan: use the phone for only one hour after school, turn off social media notifications, keep the phone away when studying, read a book or write in a journal before bedtime, spend more time outside, and meet friends in person.',
    variants: [
      mc('easy', 'How long will the writer use the phone after school?', 'only one hour', ['three hours', 'six hours', 'all evening'], 'Read the second sentence of the plan.', T),
      mc('easy', 'In the evening, the writer plans to ___.', 'read a book', ['play games online', 'call friends', 'watch TV'], 'Look for the words “Before bedtime” in the plan.', T),
      mc('medium', 'To focus better while studying, the writer decided to ___.', 'turn off social media notifications', ['listen to music before bedtime', 'keep the phone nearby', 'text friends during breaks'], 'What makes sounds and takes attention away?', pic('bells')),
      mc('medium', 'Where will the phone be when the writer studies?', 'away from the writer', ['in the writer’s hand', 'under the open book', 'next to the pencil'], 'Look at the hand and the desk in the picture.', pic('drawer')),
      mc('medium', '“I plan to meet my friends in person” means that the writer will ___.', 'see them face to face', ['send them messages', 'call them by video', 'follow them online'], 'There is no screen between them.', pic('bench'))
    ] },
  { id: 'U4', lesson: 3, concept: 'Reading: what the writer hopes (p 64 ex 2, question 5)',
    explain: 'The writer hopes the plan helps him/her sleep better, feel less stressed, and have more time for fun activities. It won’t be easy, but the writer wants to feel more in control of the time, little by little.',
    variants: [
      tf('easy', 'The writer thinks that the plan will be easy.', false, 'Read the sentence that begins “I know it”.', T),
      mc('easy', 'The writer hopes to feel less ___.', 'stressed', ['relaxed', 'happy', 'healthy'], 'We want less of a bad feeling.', T),
      mc('medium', 'Why does the writer want to change phone habits?', 'to sleep better and control his/her time', ['to use social media for longer', 'to get more notifications every day', 'to finish the battery more slowly'], 'Read the last paragraph.'),
      mc('medium', '“I want to feel more in control of my time” means that the writer wants to ___.', 'decide how to use it', ['forget about it', 'have less of it', 'give it to others'], 'The writer, not the phone, will be the boss.'),
      mc('medium', '“Little by little, I believe I can improve.” How will the change happen?', 'slowly, step by step', ['suddenly, in one day', 'only with a new phone', 'without any plan'], 'Think of climbing the stairs.')
    ] },
  { id: 'U5', lesson: 3, concept: 'Opposites and word use (p 64 question 4)',
    explain: 'stressed is the opposite of relaxed. turn off is the opposite of turn on. keep away is the opposite of keep nearby.',
    variants: [
      mc('easy', 'The word “stressed” is the opposite of “___”.', 'relaxed', ['worried', 'angry', 'nervous'], 'Three of the words are bad feelings.', T),
      mc('easy', 'What is the opposite of “turn off”?', 'turn on', ['turn left', 'turn around', 'turn over'], 'You do it to the lights when it is dark.', T12),
      fill('medium', 'I ___ off the notifications when I study.', 'turn', ['keep', 'pick'], 'We use the same verb for the lights.'),
      fill('medium', 'She writes in her ___ every night about her day.', 'journal', ['report', 'notification'], 'It is a book for your thoughts.', pic('write')),
      mc('medium', 'Which word means nearly the same as “worried”?', 'stressed', ['relaxed', 'calm', 'proud'], 'The writer wants to feel less of it.')
    ] },
  { id: 'U6', lesson: 3, boss: true, concept: 'Balancing Screen Time (Boss)',
    explain: 'A problem (six hours a day), a plan (one hour, no notifications, a book before bedtime), and a hope (better sleep, less stress, more control).',
    variants: [
      order('boss', 'hard', 'Put the ideas of the text in order.', ['The writer checks the report.', 'The writer feels shocked.', 'The writer makes a new plan.', 'The writer hopes to sleep better.'], 'First a discovery, then a feeling, then a plan, then a hope.'),
      multi('What is in the writer’s plan? Choose all the correct answers.', ['turn off notifications', 'read a book before bedtime', 'spend more time outside', 'keep the phone near the book'], [0, 1, 2], 'One of them makes studying harder.'),
      boss(mc('hard', 'Which title fits the text best?', 'My plan to use my phone less', ['How to buy a cheap phone', 'The best games on my phone', 'Why I never use a phone'], 'The writer will still use the phone, but in a different way.', pic('plan'))),
      table('Before the plan or in the new plan?', ['before', 'new plan'], ['six hours on the phone each day', 'one hour on the phone after school', 'picking up the phone all the time', 'meeting friends in person'], [0, 1, 0, 1], 'The report shows the old habits.'),
      boss(build('hard', ['I will turn off', 'notifications', 'and keep my phone away', 'when I study.'], ['when I will study.'], 'After “when” use the present simple for the future.'))
    ] }
);

/* ---------- Lesson 4 · Story Time: The School Garden Project, Chapter Four "Growing Success" (pp 65-66) ---------- */
IDEAS.push(
  { id: 'V1', lesson: 4, concept: 'Words: leader, blame, eco-friendly, global responsibility, natural fertilizers (p 66 ex 3)',
    explain: 'leader: a person who guides or is in charge of a group. eco-friendly: not harmful to nature. global responsibility: caring for the Earth and future generations. blame: to say that someone is responsible for a mistake. natural fertilizers: materials used to help plants grow.',
    variants: [
      term('easy', 'A person who guides or is in charge of a group.', 'leader', ['visitor', 'classmate', 'gardener'], 'Zeina learned something new about being one.', plus(pic('leader'), T)),
      term('easy', 'Not harmful to nature.', 'eco-friendly', ['expensive', 'chemical', 'modern'], 'Its first part is the same as in “ecology”.', T),
      term('medium', 'To say that someone is responsible for a mistake.', 'blame', ['thank', 'guide', 'visit'], 'Zeina didn’t do this when some plants didn’t grow well.'),
      term('medium', 'Materials used to help plants grow.', 'natural fertilizers', ['harmful chemicals', 'colorful flowers', 'garden tools'], 'We mix them with the soil.', pic('soil')),
      match(['leader', 'eco-friendly', 'global responsibility', 'blame'], ['a person in charge of a group', 'not harmful to nature', 'caring for the Earth and future generations', 'to say someone made a mistake'], 'Find the person first, then the verb.')
    ] },
  { id: 'V2', lesson: 4, concept: 'Choose the correct word (p 66 ex 4)',
    explain: 'The students used eco-friendly methods. They were no longer just classmates; they were a team. Zeina learned something new about being a leader. Leadership means being responsible for both successes and mistakes.',
    variants: [
      mc('easy', 'The students used ___ methods, only natural fertilizers.', 'eco-friendly', ['chemical', 'harmful', 'hard'], 'They wanted to protect the soil.', plus(pic('soil'), T)),
      mc('easy', 'The students were no longer just classmates; they were ___.', 'a team', ['teachers', 'a game', 'tourists'], 'They had a shared purpose.', plus(pic('garden'), T)),
      mc('medium', 'Zeina learned something new about being a ___.', 'leader', ['gardener', 'visitor', 'student'], 'Read the first sentence of the second paragraph.'),
      mc('medium', 'Leadership means being ___ for both successes and mistakes.', 'responsible', ['runner', 'athlete', 'famous'], 'You need an adjective that goes with “for”.'),
      fill('medium', 'A good leader takes ___ for the mistakes of the team.', 'responsibility', ['responsible', 'responsibly'], 'After the verb “takes” use a noun.')
    ] },
  { id: 'V3', lesson: 4, concept: 'The story: the garden after three months (p 65, p 66 ex 5 question 1)',
    explain: 'After three months of hard work, the garden looked amazing. Students started eating lunch outside, surrounded by fresh tomatoes, lettuce, and colorful flowers. The cafeteria began using some of the garden vegetables, which made everyone feel proud.',
    variants: [
      mc('easy', 'How long did the students work before the garden looked amazing?', 'three months', ['three days', 'two weeks', 'three years'], 'Read the first sentence of the chapter.', T),
      mc('easy', 'Where did students start eating lunch?', 'outside, in the garden', ['at home with their families', 'in the classroom', 'in a restaurant'], 'Look at what is around the table.', plus(pic('lunch'), T)),
      mc('medium', 'What did the cafeteria begin to do?', 'use some of the garden vegetables', ['sell all of the garden flowers', 'close early during lunch time', 'throw the old tomatoes away'], 'What is the cook doing?', pic('cook')),
      mc('medium', 'How did everyone feel about the food from the garden?', 'proud', ['stressed', 'shocked', 'angry'], 'Read the end of the first paragraph.'),
      mc('medium', 'Which of these grew in the garden?', 'tomatoes and lettuce', ['rice and wheat', 'dates and bananas', 'potatoes and corn'], 'You can make a fresh salad with them.')
    ] },
  { id: 'V4', lesson: 4, concept: 'The story: Zeina the leader (p 65, p 66 ex 5 question 2 and ex 7 questions 2-3)',
    explain: 'Being a leader didn’t mean always having the answers. It meant being responsible for both the successes and the mistakes. When some plants didn’t grow well, Zeina didn’t blame anyone; she worked with the team to find solutions.',
    variants: [
      tf('easy', 'A leader always has all the answers.', false, 'Read the sentence that begins “It didn’t mean”.', T),
      mc('easy', 'What did Zeina do when some plants didn’t grow well?', 'She worked with the team.', ['She blamed Amal.', 'She left the project.', 'She closed the garden.'], 'Look for the word “Instead” in the second paragraph.', plus(pic('weak'), T)),
      mc('medium', 'What did Zeina learn about being a leader?', 'to be responsible for successes and mistakes', ['to give orders and never help the others', 'to have the right answer to every question', 'to do all the hard work without a team'], 'The text names two things: a good one and a bad one.', pic('leader')),
      mc('medium', 'Why do you think Zeina didn’t blame anyone?', 'She wanted to solve the problem, not to hurt others.', ['She didn’t see that the plants were weak.', 'She was afraid of the teachers at school.', 'She didn’t care about the garden any more.'], 'What did she look for with the team?'),
      mc('medium', 'Why is it important to accept mistakes when you lead a group?', 'because we can learn from them and find solutions', ['because mistakes make the work finish faster', 'because a leader never makes any mistakes', 'because the group will do all the work alone'], 'Think of what Zeina’s team did after the plants didn’t grow well.')
    ] },
  { id: 'V5', lesson: 4, concept: 'The story: the environment and the visitors (p 65, p 66 ex 5 questions 3-5)',
    explain: 'The students used no harmful chemicals, only natural fertilizers. This helped the soil and reduced trash. Students from other classes started visiting the garden: some asked how they could help, and others just wanted to enjoy it.',
    variants: [
      tf('easy', 'The students used harmful chemicals in the garden.', false, 'Read what comes after “eco-friendly methods”.', T),
      mc('easy', 'Who started visiting the garden?', 'students from other classes', ['tourists from other countries', 'farmers from a village', 'cooks from a restaurant'], 'Look at the clothes of the visitors.', plus(pic('visit'), T)),
      mc('medium', 'How did the students help the environment?', 'They used only natural fertilizers.', ['They used strong chemicals.', 'They cut down the old trees.', 'They burned the school trash.'], 'What did they put in the soil?'),
      mc('medium', 'Why did they use eco-friendly methods?', 'to help the soil and reduce trash', ['to finish the project in a day', 'to win a lot of money', 'to make the plants look bigger'], 'Read the sentence that begins “This also helped”.', pic('soil')),
      mc('medium', 'How did the garden affect students who weren’t on the team?', 'They visited it, and some asked how to help.', ['They stopped coming to school in the morning.', 'They made a much bigger garden at home.', 'They were angry and closed its gate.'], 'Read the paragraph about students from other classes.', pic('visit'))
    ] },
  { id: 'V6', lesson: 4, concept: 'Words in new sentences (p 66 ex 6)',
    explain: 'The Egyptians are proud of their glorious past. Using solar energy is eco-friendly. Sama faces problems and finds solutions.',
    variants: [
      mc('easy', 'The Egyptians are ___ of their glorious past.', 'proud', ['natural', 'eco-friendly', 'fertile'], 'It is a good feeling, and “of” comes after it.', plus(pic('hall'), T)),
      mc('easy', 'Using solar energy is ___.', 'eco-friendly', ['unfriendly', 'harmful', 'chemical'], 'It doesn’t make the air dirty.', plus(pic('solar'), T)),
      mc('medium', 'Sama faces problems and ___ solutions.', 'finds', ['solves', 'resolves', 'takes'], 'We solve a problem, but what do we do with a solution?'),
      fill('medium', 'Don’t ___ your brother. It was an accident.', 'blame', ['guide', 'enjoy'], 'It wasn’t his mistake.'),
      fill('medium', 'We put natural ___ in the soil, and the plants grew well.', 'fertilizers', ['fertile', 'chemicals'], 'You need a noun for something natural that feeds the plants.')
    ] },
  { id: 'V7', lesson: 4, boss: true, concept: 'The School Garden Project, Chapter Four (Boss)',
    explain: 'The garden changed the school and the students: they were no longer just classmates, but a team with a shared purpose.',
    variants: [
      multi('What changed at school because of the garden? Choose all the correct answers.', ['Students ate lunch outside.', 'The cafeteria used garden vegetables.', 'Students became a team.', 'Students used more chemicals.'], [0, 1, 2], 'One of them is harmful to nature.'),
      table('Is this what a good leader does?', ['yes', 'no'], ['works with the team', 'blames others for mistakes', 'is responsible for mistakes, too', 'thinks he or she knows everything'], [0, 1, 0, 1], 'Think of Zeina and the plants.'),
      boss(mc('hard', '“The garden had changed the students.” What does this sentence mean?', 'They learned to work together for one purpose.', ['They moved to another school with a garden.', 'They wanted to be farmers and stop studying.', 'They looked different because of the sun.'], 'Read the last two sentences of the chapter.', pic('garden'))),
      boss(build('hard', ['The garden vegetables', 'made', 'everyone', 'feel proud.'], ['to feel proud.'], 'After “make” + person use the infinitive without “to”.')),
      boss(mc('hard', 'Your team loses a match. Which sentence would a leader like Zeina say?', '“Let’s find out what went wrong and practice together.”', ['“We lost because our goalkeeper is always very bad.”', '“I played well, so this isn’t my problem at all.”', '“Let’s stop playing because we will lose again.”'], 'She doesn’t blame anyone, and she looks for solutions.'))
    ] }
);

/* ---------- Lesson 5 · Let's Talk (pp 67-68) ---------- */
IDEAS.push(
  { id: 'W1', lesson: 5, concept: 'Dialog: how the son feels and what the mother thinks (p 67 ex 1-2, questions 1-2)',
    explain: 'The son feels that screens help him stay focused when he studies. The mother says that experts think screens can also be a big distraction if you’re not careful.',
    variants: [
      mc('easy', 'What are the mother and her son talking about?', 'screen time', ['a school trip', 'the weather', 'a new house'], 'Read the title of the dialog.', plus(pic('mum'), T)),
      mc('easy', 'How does the son feel about using screens for studying?', 'They help him stay focused.', ['They make him angry.', 'They are too expensive.', 'They are very boring.'], 'Read his first sentence after “But mom”.', T),
      mc('medium', 'What problem can screens cause, according to the mother?', 'They can be a big distraction.', ['They can break very easily.', 'They can stop you from eating.', 'They can make the house noisy.'], 'Read what she says about the experts.', pic('bells')),
      mc('medium', 'What does the mother want her son to find?', 'a balance between screens and other activities', ['a new tablet with a bigger screen', 'a friend who studies without any screens', 'a school that doesn’t use technology'], 'Read the first line of the dialog.'),
      fill('medium', 'Screens can distract you if you’re not ___.', 'careful', ['care', 'carefully'], 'After “you’re not” use an adjective.')
    ] },
  { id: 'W2', lesson: 5, concept: 'Dialog: ways to make screen time more useful (p 67 ex 2 question 3)',
    explain: 'Set specific times for studying and breaks. Avoid screens during meals or before bedtime. Turn off notifications. Balance screen time with outdoor activities and reading.',
    variants: [
      tap('Tap what the son should turn off because it might distract him.', 'tmBell', 'It makes small bubbles and sounds on the phone.'),
      tap('Tap the activity from the mother’s advice that needs a book.', 'tmRead', 'She says “outdoor activities and …”.'),
      mc('easy', 'When must the son avoid screens?', 'during meals and before bedtime', ['during the lessons and on Fridays', 'after breakfast and at noon', 'in the summer and in the winter'], 'Read the sentence with “you must avoid”.', plus(pic('meal'), T)),
      mc('medium', 'What could the son set?', 'specific times for studying and breaks', ['a new password for his mother’s phone', 'a big table for a birthday party', 'an alarm for his games at midnight'], 'Read the sentence that begins “You could set”.', pic('timer')),
      mc('medium', 'What will happen if the son follows the advice?', 'He will feel better and get more done.', ['He will feel tired and distracted.', 'He will stop using screens forever.', 'He will have no entertainment time.'], 'Read his sentence that begins with “If I follow this”.')
    ] },
  { id: 'W3', lesson: 5, concept: 'Conversation Tip: but, so, also, because (p 67)',
    explain: 'Connectors make your ideas clear and connected. because: reason. but: a different idea. so: result. also: one more idea.',
    variants: [
      mc('easy', 'I like screens ___ they help me learn.', 'because', ['but', 'so', 'although'], 'The second part tells you the reason.', T),
      mc('easy', 'Screens can be fun, ___ they can also be distracting.', 'but', ['because', 'so', 'or'], 'One good point, then one bad point.', T),
      mc('medium', 'Why do we use connectors in a conversation?', 'to make our ideas clear and connected', ['to speak in a louder voice', 'to finish the conversation quickly', 'to ask only “yes” or “no” questions'], 'They help the other person follow you.'),
      mc('medium', 'I should turn off notifications ___ they might distract me.', 'because', ['but', 'so', 'although'], 'Why should he turn them off?', pic('bells')),
      match(['because', 'so', 'but', 'also'], ['gives a reason', 'gives a result', 'shows a different idea', 'adds one more idea'], 'Try each word in a sentence about screens.', 'Match the connectors to their use.')
    ] },
  { id: 'W4', lesson: 5, concept: 'Role-play: Nader and Gamal (p 68 ex 3)',
    explain: 'Gamal says that his games help him stay focused. Nader says that he could set a timer for game time and study time, and must avoid screens before bedtime to get good sleep. Gamal decides to turn off the annoying notifications.',
    variants: [
      mc('easy', 'What could Gamal set for game time and study time?', 'a timer', ['a table', 'a password', 'a record'], 'It tells you when the time is over.', plus(pic('timer'), T)),
      mc('easy', 'Why must Gamal avoid screens before bedtime?', 'to get good sleep', ['to save money', 'to win the game', 'to wake his brother'], 'What do you do after bedtime?', plus(pic('bed'), T)),
      mc('medium', 'What does Gamal say about his games?', 'They help him stay focused.', ['They are bad for his eyes.', 'They are his brother’s games.', 'They are too difficult for him.'], 'Read his first sentence.', pic('pals')),
      mc('medium', 'What will Gamal do with the notifications?', 'turn them off', ['read them all', 'send more of them', 'make them louder'], 'He thinks that they are annoying.'),
      mc('medium', 'According to Nader, what happens if you find the right balance?', 'You have more fun and still get your work done.', ['You have no time for games or friends at all.', 'You play all day and forget your homework.', 'You finish your homework, but you never have fun.'], 'Read the last line of the role-play. There are two good results.')
    ] },
  { id: 'W5', lesson: 5, concept: 'Prepositions: turn off, pick up, keep away (p 68 ex 4)',
    explain: 'Turn the lights off when you don’t need them. I bought a good jacket; I picked it up from a famous website. Joury keeps her phone away when she is studying.',
    variants: [
      mc('easy', 'Turn the lights ___ when you don’t need them.', 'off', ['on', 'up', 'away'], 'We want to save electricity.', plus(pic('sw'), T)),
      mc('easy', 'Joury keeps her phone ___ when she is studying.', 'away', ['on', 'up', 'to'], 'She doesn’t want the phone near her.', plus(pic('drawer'), T)),
      mc('medium', 'I bought a good jacket. I picked it ___ from a famous website.', 'up', ['off', 'away', 'on'], 'The same phrase means “to take something with your hand”.', pic('jacket')),
      fill('medium', 'It is dark here. Please turn the lights ___.', 'on', ['off', 'away'], 'You need light in the room.', T12),
      fill('medium', 'I didn’t realize how often I picked my phone ___.', 'up', ['off', 'away'], 'Remember the words of the writer in Lesson 3.')
    ] },
  { id: 'W6', lesson: 5, concept: 'Connectors in gaps (p 68 ex 5) and the Real Talk Tip (p 68)',
    explain: 'My eyes started to hurt, so I have to spend less time on screens. You are always tired because you don’t get enough sleep. Words like should, could, and must help you give advice; “should” and “could” sound friendly.',
    variants: [
      mc('easy', 'You are always tired ___ you don’t get enough sleep.', 'because', ['so', 'but', 'although'], 'The second part answers the question “why?”.', plus(pic('hw'), T)),
      mc('easy', 'My eyes started to hurt, ___ I have to spend less time on screens.', 'so', ['because', 'but', 'although'], 'The second part is the result.', plus(pic('eyes'), T)),
      mc('medium', 'Which sentence is friendly advice?', 'You should take breaks from the screen.', ['Stop looking at that screen now!', 'You are always on your phone.', 'Why do you waste all your time?'], 'Look for a modal verb.'),
      mc('medium', 'Your friend can’t sleep well. Which advice is best?', 'You could read a book before bedtime.', ['You could play one more game in bed.', 'You should keep your phone on your pillow.', 'You mustn’t go to bed before midnight.'], 'Which activity is quiet and has no screen?', pic('bed')),
      build('medium', ['You are always tired', 'because', 'you don’t get', 'enough sleep.'], ['so'], 'First the problem, then the reason.')
    ] },
  { id: 'W7', lesson: 5, boss: true, concept: 'Let’s Talk (Boss)',
    explain: 'Good advice uses modal verbs (should, could, must) and connectors (because, so, but, also).',
    variants: [
      multi('What does the mother advise her son to do? Choose all the correct answers.', ['set times for studying and breaks', 'avoid screens during meals', 'balance screens with reading', 'study with the notifications on'], [0, 1, 2], 'One of them would distract him.'),
      table('Reason or result?', ['reason', 'result'], ['… because they help me learn.', '… so I turned it off.', '… because I was tired.', '… so I feel better now.'], [0, 1, 0, 1], 'Look at the connector at the beginning of each part.'),
      boss(mc('hard', 'You ___ turn off your phone during meals ___ your family wants to talk to you.', 'should … because', ['shouldn’t … because', 'should … but', 'mustn’t … so'], 'First choose the good advice; then choose the word for the reason.', pic('meal'))),
      boss(build('hard', ['You could', 'set a timer', 'for game time', 'and study time.'], ['setting a timer'], 'After “could” use the infinitive without “to”.')),
      boss(mc('hard', 'Both the mother and Nader say that ___.', 'screens can be a distraction', ['games are always harmful', 'screens must be used only at night', 'studying with a tablet is not allowed'], 'Compare the second line of the mother with the first line of Nader.', pic('pals')))
    ] }
);

/* ---------- Lesson 6 · Small Change (p 69) + Assessment Corner (p 70) ---------- */
IDEAS.push(
  { id: 'X1', lesson: 6, concept: 'Target language and vocabulary (p 69)',
    explain: 'You should try harder to achieve your goals. You must focus on your dream to be successful. You can use technological tools wisely. Target vocabulary: screen time, develop, smart, waste, scrolling, reduce, plan, change, control, useful.',
    variants: [
      mc('easy', 'You should ___ harder to achieve your goals.', 'try', ['trying', 'to try', 'tries'], 'After “should” use the infinitive without “to”.', T),
      mc('easy', 'Don’t ___ your time. Do something useful!', 'waste', ['develop', 'plan', 'control'], 'It means to use something badly.', plus(pic('sofa'), T)),
      mc('medium', 'I want to ___ my screen time from six hours to two hours.', 'reduce', ['develop', 'increase', 'waste'], 'Compare the two numbers.', pic('screens')),
      mc('medium', 'You must focus ___ your dream to be successful.', 'on', ['in', 'at', 'off'], 'The verb “focus” always has the same preposition.', T12),
      mc('medium', 'You can use technological tools ___.', 'wisely', ['wise', 'wisdom', 'more wise'], 'You need an adverb to describe the verb “use”.')
    ] },
  { id: 'X2', lesson: 6, concept: 'Complete the blog post (p 69 Writing)',
    explain: 'the Grand Egyptian Museum · I spend a lot of time online · My new goal is to reduce my screen time · feel more connected to my country · a better citizen of Egypt.',
    variants: [
      mc('easy', 'I recently learned about the Grand ___ Museum.', 'Egyptian', ['online', 'citizen', 'connected'], 'It is the name of a museum in Giza.', plus(pic('hall'), T)),
      mc('easy', 'I spend a lot of time ___, but I rarely use it to learn about Egypt’s culture.', 'online', ['citizen', 'goal', 'Egyptian'], 'The writer uses the internet.', T),
      mc('medium', 'My new ___ is to reduce my screen time.', 'goal', ['citizen', 'online', 'connected'], 'It is something that you want to achieve.'),
      mc('medium', 'Learning about our past can help me feel more ___ to my country.', 'connected', ['online', 'goal', 'citizen'], 'You need an adjective that goes with “to”.'),
      mc('medium', 'This habit can prepare me to be a better ___ of Egypt.', 'citizen', ['goal', 'connected', 'online'], 'It is a person who belongs to a country.')
    ] },
  { id: 'X3', lesson: 6, concept: 'Understand the blog post (p 69 Writing)',
    explain: 'The writer wants to reduce screen time and use some of it to explore Egyptian history and museums. If young people know their history, they can help protect it.',
    variants: [
      mc('easy', 'What made the writer think about history?', 'the Grand Egyptian Museum', ['a new computer game', 'an old football match', 'a big school garden'], 'Read the first sentence of the blog post.', plus(pic('hall'), T)),
      tf('easy', 'The writer often uses the internet to learn about Egypt’s culture.', false, 'Look at the word “rarely”.', T),
      mc('medium', 'What will the writer use some screen time for?', 'exploring Egyptian history and museums', ['playing games about space', 'buying clothes for the weekend', 'watching football matches'], 'Read the sentence about the new goal.'),
      mc('medium', 'What can young people do if they know their history?', 'help protect it', ['change the past', 'forget it soon', 'sell it to others'], 'Read the sentence that begins with “If young people”.'),
      mc('medium', '“I rarely use it” means that the writer ___.', 'almost never uses it', ['always uses it', 'uses it every day', 'uses it very well'], 'Think of a number near 5%, not near 100%.')
    ] },
  { id: 'X4', lesson: 6, concept: 'Hints: how to write a blog post (p 69)',
    explain: 'Start with a title that gets people interested. Give details about the topic. Use images related to the topic. End with a call to action.',
    variants: [
      mc('easy', 'What do you write first in a blog post?', 'an interesting title', ['a call to action', 'the last detail', 'your home address'], 'It is at the top of the page.', plus(pic('laptop'), T)),
      mc('easy', 'Which images should you use?', 'images related to the topic', ['images of your friends only', 'any funny images', 'images with no meaning'], 'If you write about museums, what will you show?', T),
      mc('medium', 'Which sentence is a call to action?', 'Turn off your phone tonight and read a book!', ['I have a phone and a tablet.', 'Last weekend, I was shocked.', 'Screen time is the time spent on screens.'], 'It asks the readers to do something.'),
      mc('medium', 'Which title is the best for a blog post about screen time habits?', 'Take Back Your Time from Your Phone!', ['This Is My Blog Post', 'Some Words about Things', 'The Best Pizza Place in Town'], 'It must be about the topic, and it must make people want to read.'),
      order('normal', 'medium', 'Put the parts of the blog post in order.', ['My Small Change', 'I spend too much time on my phone.', 'So, I will read a book every night.', 'Start your small change today!'], 'Title, problem, solution, call to action.')
    ] },
  { id: 'X5', lesson: 6, concept: 'Assessment Corner: vocabulary (p 70 ex 1-2)',
    explain: 'balance: to keep things in the right amount. modern: advanced. distraction: something that takes attention away. smart: using or doing wisely. useful: helpful. Too much screen time can affect sleep and mood. Staying focused during class helps us learn more. Good habits make our minds and bodies healthy. Young people are the future of Egypt.',
    variants: [
      mc('easy', 'Too much ___ time can affect sleep and mood.', 'screen', ['focused', 'future', 'healthy'], 'It is the title of the unit.', plus(pic('bed'), T)),
      mc('easy', 'Staying ___ during class helps us learn more.', 'focused', ['screen', 'future', 'healthy'], 'You listen to the teacher and nothing takes your attention away.', plus(pic('lesson'), T)),
      mc('medium', 'Good habits make our minds and bodies ___.', 'healthy', ['screen', 'future', 'focused'], 'It is the opposite of “sick”.', pic('run')),
      mc('medium', 'Young people are the ___ of Egypt.', 'future', ['healthy', 'screen', 'focused'], 'You need a noun: the time that will come.'),
      match(['balance', 'modern', 'distraction', 'useful'], ['to keep things in the right amount', 'advanced', 'something that takes attention away', 'helpful'], 'Two of the words are adjectives with short meanings.')
    ] },
  { id: 'X6', lesson: 6, concept: 'Assessment Corner: language (p 70 ex 3)',
    explain: 'Of course, you can use it (permission). Students must come to school on time (obligation). You shouldn’t make noise (modal verb + infinitive).',
    variants: [
      mc('easy', 'A: Excuse me. I want to use your eraser. B: Of course, you ___ use it.', 'can', ['can’t', 'mustn’t', 'shouldn’t'], '“Of course” means “yes”.', plus(pic('eraser'), T)),
      mc('easy', 'Students ___ come to school on time.', 'must', ['mustn’t', 'can’t', 'shouldn’t'], 'It is a school rule.', plus(pic('gate'), T)),
      mc('medium', 'You shouldn’t ___ noise.', 'make', ['making', 'made', 'to make'], 'The modal verb is negative, but the next verb has the same form as always.'),
      mc('medium', 'You ___ use your phone during an exam. It isn’t allowed.', 'mustn’t', ['must', 'should', 'can'], 'The second sentence shows prohibition.'),
      fill('medium', 'She must ___ her homework before the game.', 'finish', ['finishes', 'finishing'], 'Don’t add anything to the verb, even with “she”.')
    ] },
  { id: 'X7', lesson: 6, boss: true, concept: 'Small Change (Boss)',
    explain: 'A good blog post has an interesting title, details, images, and a call to action. Use modal verbs, connectors, and the words of the unit.',
    variants: [
      table('Is it a good habit or a bad habit?', ['good', 'bad'], ['taking short breaks', 'scrolling in bed at midnight', 'turning off notifications', 'using a phone during meals'], [0, 1, 0, 1], 'Think of sleep, focus, and family time.'),
      multi('What makes a good blog post? Choose all the correct answers.', ['an interesting title', 'details about the topic', 'a call to action', 'images about another topic'], [0, 1, 2], 'One of them doesn’t help the reader.'),
      boss(mc('hard', 'My goal is to ___ my screen time ___ I want to sleep better.', 'reduce … because', ['reduce … but', 'waste … because', 'develop … although'], 'First choose the verb for “make less”; then choose the word for the reason.', pic('read'))),
      boss(build('hard', ['If young people', 'know their history,', 'they can', 'help protect it.'], ['they can to'], 'The condition comes first, then the modal verb and its infinitive.')),
      boss(mc('hard', 'Which sentence is the best ending for a post about screen time habits?', 'Make one small change today, and share it with us!', ['My phone is black, and my tablet is white.', 'Museums are big buildings with old statues.', 'This post is about screen time habits.'], 'The last hint in the book says: end with something for the readers to do.'))
    ] }
);

window.IDEAS = IDEAS;
})();
