/* Math · Grade 6 · Unit 3 "Algebraic Expressions" · Languages track (English), first term 2026/2027
   Source: the English school book (Primary 6, Math Term 1), Unit 3 (book pages 34-57), sent by the owner on 30 Nov 2026, two concepts:
   3.1 "Use and Analyze Expressions" (lessons 1-3), 3.2 "Algebraic Expressions and Exponents" (lessons 4-7).
   Lessons: 1 Creating Mathematical Expressions (p35-38) · 2 Analyzing Mathematical Expressions (p39-42) · 3 Writing Algebraic Expressions (p43-46) ·
            4 Ordering of Operations and Exponents (p47-49) · 5 Evaluating Algebraic Expressions (p50-51) · 6 Applications on Algebraic Expressions (p52-54) ·
            7 Determining Equivalent Algebraic Expressions (p55-57).
   Idea letters: K L1 · L L2 · M L3 · N L4 · O L5 · P L6 · Q L7 (units 1-2 of this grade used A-J; the English November bank mg6e uses S-W).
   NOTE: the Arabic November bank mg6b (Arabic file) also uses K-R; ids are unique per language, so this is allowed, but when the Arabic file of this unit is written
   (same ids), rename the mg6b ids first.   Boss ideas: K6, L6, M6, N6, O5, P5, Q5.
   The book is an activity book with no printed answers, so the numbers and situations are the book's own (astronauts 0.05 m taller in space, 1/6 of the weight on the moon,
   8 hours of sleep, the arcade tokens 10x + 20x + 250, Mohamed's 4 boxes of c cookies, Fares's round trip at 15 km per liter, Aunt Farha's eggs, the T-shirts at 100 LE with a
   40 LE coupon, the three students' work on 8 + 2(6 − 2) ÷ 2³) and every number answer is computed (`num` carries `calc`, checked by tools/check_questions.js).
   Pictures: math/g6_art.js table6 (the book's tables drawn again), scale6 (the balance of lesson 7), m6Photo (pictures made by the site's image generator, math/assets/m6_*.webp).
   Every phrasing has a hint that names the first step, never the answer.
   Review notes:
   - Lesson 1: heights in space 1.70, 1.78, 1.85, 1.89 m; the moon weights 11 and 14 N (66 ÷ 6, 84 ÷ 6); Earth height from the space height = h − 0.05.
   - Lesson 2: the book's table rows are completed here: m + 3 + 2n + 2 → 4 terms, like terms 3 and 2; 16x + 2x → 2, 16x and 2x; 8z + 3z + 9 → 3, 8z and 3z; 7x + 7x + 1 + 2x → 4, 7x, 7x and 2x.
     Warda is right (x alone has the coefficient 1, as the book's own table shows for 17 + 5 + x).
   - Lesson 3: 5 + 2x = "the sum of 5 and the quantity 2 times x" (C) and "the sum of 2 times x and 5" (E). Addition: B, C and D. "Twelve less than three groups of y" = 3y − 12.
     Aunt Farha: option B (14x ÷ 2 eggs left). Hazem's written expression is unclear ("m added to 18" could be read first), so the clear one is asked instead.
   - Lesson 4: 36 − 19 + 4 ÷ 2 = 19; 8 + 2(6 − 2) ÷ 2³ = 9 (Menna); (15 − 9) + 3 × 4² ÷ 2 = 30.
   - Lesson 6: the book's "Example Expression" on page 52 has a slip (8 − 2² is written as 6²), so it is NOT used; 9 + (p² − 3) ÷ 2 for p = 5 is 20; 7 + 6(t² − 3) for t = 4 is 85, order B.
   - Lesson 7: 3(2x + 1) and 6x + 3 are equivalent; 3x + 6 and x + 3 + 2(x + 1) = 3x + 5 are not; 4x + 6 and 3(x + 2) are not; 2(x + 1) and 2x + x are equal only when x = 2.
   - Not asked: the open "Let's Chat" prompts, "write your own situation", the hands-on activities and the Whiteboard tables of words (the operation words are asked as choices).
   The Arabic file will be written from the Arabic book (same ids, phrasings and answers). */
(function () {
window.CHAPTER = { id: 'mg6u3', title: 'Algebraic Expressions', grade: 'Grade 6', track: 'Languages' };

/* shorthand: m = 'n' (normal) | 'b' (boss) | seconds (timed); lv = e | m | h; every builder takes the hint last */
const LV = { e: 'easy', m: 'medium', h: 'hard' };
const mm = m => (m === 'b' ? { mode: 'boss' } : typeof m === 'number' ? { mode: 'timed', seconds: m } : { mode: 'normal' });
const V = (type, m, lv, q, rest, hint, ex) => Object.assign({ type }, mm(m), { level: LV[lv], q }, rest, hint ? { hint } : {}, ex || {});
const mc = (m, lv, q, options, hint, ex) => V('mc', m, lv, q, { options, answer: 0 }, hint, ex);
const fill = (m, lv, q, options, hint, ex) => V('fill', m, lv, q, { options, answer: 0 }, hint, ex);
const tf = (m, lv, q, yes, hint, ex) => V('tf', m, lv, q, { answer: yes ? 0 : 1 }, hint, ex);
const num = (m, lv, q, answer, calc, hint, ex) => V('num', m, lv, q, { answer: String(answer), calc }, hint, ex);
const multi = (m, lv, q, options, answer, hint, ex) => V('multi', m, lv, q, { options, answer }, hint, ex);
const table = (m, lv, q, cols, items, answer, hint) => V('table', m, lv, q, { poc: 'Expression', cols, items, answer }, hint);
const match = (m, lv, q, left, right, answer, hint) => V('match', m, lv, q, { left, right, answer }, hint);
const order = (m, lv, q, items, answer, hint) => V('order', m, lv, q, { items, answer }, hint);
const build = (m, lv, style, q, parts, extra, hint) => V('build', m, lv, q, { style, parts, extra }, hint);
const ph = (img, label) => ({ fig: 'm6Photo', pic: { img, label } });
const tb = (head, rows, w) => ({ fig: 'table6', pic: { head, rows, w } });
const sc = (l, r) => ({ fig: 'scale6', pic: { l, r, tilt: null } });
const SPACE = h => tb(['Height on Earth (m)', 'Height in Space (m)'], [[h, '?']], [150, 150]);
const MOON = w => tb(['Weight on Earth (N)', 'Weight on the Moon (N)'], [[w, '?']], [150, 160]);
const ARC = 'You have the same number x of 10-tokens and 20-tokens, and then you get 250 tickets worth 1 each: 10x + 20x + 250.';
const ARS = 'Arcade: 10x + 20x + 250 (x tokens of 10, x tokens of 20, 250 tickets of 1).';   // short form for the questions (1 Dec 2026: the long story was heavy to read)
const WORK = tb(['Omnia', 'Menna', 'Hadeel'], [['8 + 2(6 − 2) ÷ 2³', '8 + 2(6 − 2) ÷ 2³', '8 + 2(6 − 2) ÷ 2³'], ['10(6 − 2) ÷ 2³', '8 + 2(4) ÷ 2³', '8 + 2(4) ÷ 2³'], ['10(4) ÷ 2³', '8 + 8 ÷ 8', '8 + 8 ÷ 2³'], ['40 ÷ 2³ = 20³', '8 + 1', '8 + 4³ = 12³'], ['8,000', '9', '1,728']], [110, 110, 110]);

window.IDEAS = [
  /* ---------- Lesson 1 · Creating Mathematical Expressions (pages 35-38) ---------- */
  { id: 'K1', lesson: 1, concept: 'Heights of astronauts in space',
    explain: 'Astronauts are about 0.05 m taller in space than on Earth, so we ADD 0.05 to the height on Earth: 1.65 + 0.05 = 1.70 m.',
    variants: [
      num('n', 'e', 'An astronaut is 1.65 m tall on Earth. Astronauts are 0.05 m taller in space. How tall is she in space, in meters?', 1.7, '1.65+0.05', 'Taller means add 0.05.', SPACE('1.65')),
      num('n', 'e', 'An astronaut is 1.73 m tall on Earth. How tall is he in space (0.05 m taller), in meters?', 1.78, '1.73+0.05', 'Add 0.05 to 1.73.', SPACE('1.73')),
      num('n', 'e', 'An astronaut is 1.80 m tall on Earth. How tall is he in space (0.05 m taller), in meters?', 1.85, '1.80+0.05', 'Add 0.05 to 1.80.', SPACE('1.80')),
      num('n', 'e', 'An astronaut is 1.84 m tall on Earth. How tall is she in space (0.05 m taller), in meters?', 1.89, '1.84+0.05', 'Add the hundredths: 4 + 5.', SPACE('1.84')),
      mc(15, 'e', 'In the astronauts\' table, which value stays the SAME for every astronaut?', ['0.05 m (the change)', 'The height on Earth', 'The height in space', 'Nothing stays the same'], 'What do we add each time?', ph('m6_astro_space', 'An astronaut floating in a spaceship')),
      mc('n', 'm', 'In the astronauts\' table, which values VARY from one astronaut to another?', ['The heights on Earth and in space', 'Only the 0.05 m', 'Nothing varies', 'Only the number of astronauts'], 'Is every astronaut the same height?')
    ] },
  { id: 'K2', lesson: 1, concept: 'A variable in an expression',
    explain: 'A letter that stands for a number that can change is a variable. If the height in space is h meters, the height on Earth is h − 0.05.',
    variants: [
      mc('n', 'e', 'The height of an astronaut in space is h meters. Which expression gives the height on Earth?', ['h − 0.05', 'h + 0.05', '0.05 − h', '1.73 + h'], 'On Earth the astronaut is SHORTER than in space.'),
      mc(15, 'e', 'In the expression h − 0.05, the letter h is called a…', ['variable', 'constant', 'coefficient', 'product'], 'It stands for a value that can change.'),
      fill(15, 'e', 'A letter that stands for a number that can change is called a ___.', ['variable', 'constant', 'term'], 'Its value varies.'),
      mc('n', 'm', 'Why is h in h − 0.05 called a variable?', ['Because its value changes from one astronaut to another', 'Because it is always 0.05', 'Because it is a letter we never use', 'Because it is the answer'], 'Think: does every astronaut have the same height?'),
      build('n', 'm', 'sentence', 'Build the expression for the height on Earth when the height in space is h meters.', ['h', '−', '0.05'], ['+', '1.73'], 'Start with h, then take away the change.')
    ] },
  { id: 'K3', lesson: 1, concept: 'Weight on the moon',
    explain: 'An astronaut on the moon weighs 1/6 of the weight on Earth, so we divide by 6: 66 ÷ 6 = 11 N. For any weight w on Earth, the weight on the moon is w ÷ 6 (or 1/6 w).',
    variants: [
      num('n', 'e', 'An astronaut weighs 66 N on Earth. On the moon he weighs 1/6 of that. What is his weight on the moon, in newtons?', 11, '66/6', '1/6 of a number = the number ÷ 6.', MOON('66')),
      num('n', 'e', 'An astronaut weighs 84 N on Earth. On the moon she weighs 1/6 of that. What is her weight on the moon, in newtons?', 14, '84/6', 'Divide by 6.', MOON('84')),
      mc('n', 'm', 'w is the weight of an astronaut on Earth. Which expression gives the weight on the moon?', ['w ÷ 6', 'w × 6', 'w − 6', '6 − w'], 'On the moon the weight is 1/6 of the weight on Earth.', ph('m6_astro_moon', 'An astronaut standing on the moon')),
      mc(15, 'e', 'In the moon table, which value varies depending on the astronaut?', ['The weight on Earth', 'The 1/6', 'The number 6', 'The moon'], 'Different astronauts have different weights.'),
      mc('n', 'm', 'Which part of the relationship stays the same for every astronaut?', ['Dividing by 6 (taking 1/6)', 'The weight 66 N', 'The weight 84 N', 'Adding 6'], 'What do we do to every weight?')
    ] },
  { id: 'K4', lesson: 1, concept: 'Hours of sleep in space',
    explain: 'Astronauts sleep 8 hours each day. For d days the hours of sleep are 8 × d, written 8d.',
    variants: [
      mc('n', 'e', 'Astronauts sleep 8 hours each day in space. Which expression gives the hours of sleep in d days?', ['8d', 'd + 8', 'd ÷ 8', '8 − d'], 'Each day adds 8 more hours.', ph('m6_astro_sleep', 'An astronaut asleep in a sleeping bag on the wall')),
      num('n', 'e', 'Astronauts sleep 8 hours each day. How many hours do they sleep on a 5-day mission?', 40, '8*5', '8 hours, 5 times.'),
      num('n', 'm', 'Astronauts sleep 8 hours each day. How many hours do they sleep on a 12-day mission?', 96, '8*12', 'Use 8d with d = 12.'),
      mc(15, 'e', 'In 8d, what does d stand for?', ['The number of days', 'The hours of sleep each day', 'The total hours', 'The astronaut'], 'The unknown number in the situation.')
    ] },
  { id: 'K5', lesson: 1, concept: 'Algebraic and numeric expressions',
    explain: 'A numeric expression has only numbers and operations (9, 2 + 7.8, 3(6) + 2). An algebraic expression has at least one variable (2n, x − 36, r + s − t).',
    variants: [
      mc(15, 'e', 'Which of these is an ALGEBRAIC expression?', ['2n', '2 + 7.8', '48 − 1', '9'], 'Look for a letter.'),
      mc(15, 'e', 'Which of these is a NUMERIC expression?', ['3(6) + 2', 'x − 36', '3p + 4q', 'r + s − t'], 'Only numbers, no letters.'),
      table('n', 'm', 'Sort the expressions.', ['Algebraic', 'Numeric'], ['1/4 m − 2', '7(1.4 + 3.2)', '5x + 3x − 1', '48 − 1', 'r + s − t', '9'], [0, 1, 0, 1, 0, 1], 'Does it have a variable?'),
      mc('n', 'm', 'A student sorted the expressions: Group 1: 2n, 3p + 4q, x − 36. Group 2: 9, 2 + 7.8, 48 − 1. What criteria did she use?', ['Group 1 has variables, Group 2 has only numbers', 'Group 1 has addition, Group 2 has subtraction', 'Group 1 is bigger', 'Group 1 has one term'], 'What does every expression in Group 1 have?'),
      tf(12, 'e', '7(1.4 + 3.2) is an algebraic expression.', false, 'Is there a letter in it?'),
      fill('n', 'e', 'An expression with at least one variable is called an ___ expression.', ['algebraic', 'numeric', 'equal'], 'Algebra uses letters.')
    ] },
  { id: 'K6', lesson: 1, boss: true, concept: 'Writing an expression for a situation',
    explain: 'Find what changes (the variable) and what stays the same: taller by 0.05 → h + 0.05; 1/6 of the weight → w ÷ 6; 8 hours each day → 8d.',
    variants: [
      mc('b', 'h', 'h is an astronaut\'s height on EARTH. Which expression gives the height in SPACE?', ['h + 0.05', 'h − 0.05', '0.05h', 'h ÷ 0.05'], 'In space astronauts are taller.'),
      num('b', 'h', 'The height of an astronaut in space is 1.73 m. Use h − 0.05 to find the height on Earth, in meters.', 1.68, '1.73-0.05', 'Put 1.73 in place of h.'),
      num('b', 'h', 'Two astronauts weigh 66 N and 84 N on Earth. What is the sum of their weights on the moon, in newtons?', 25, '66/6+84/6', 'Find each weight on the moon (÷ 6), then add.'),
      mc('b', 'h', 'A mission lasts d days. The astronauts sleep 8 hours a day and work 10 hours a day. Which expression gives the hours of sleep AND work together?', ['8d + 10d', '8 + 10 + d', '8d + 10', '18 + d'], 'Sleep is 8d hours; work is 10d hours.')
    ] },

  /* ---------- Lesson 2 · Analyzing Mathematical Expressions (pages 39-42) ---------- */
  { id: 'L1', lesson: 2, concept: 'Expressions and equations',
    explain: 'An expression has no equal sign (4x + 7). An equation says two expressions are equal (4x + 7 = 15).',
    variants: [
      mc(15, 'e', 'Which of these is an EQUATION?', ['2x + 5 = 11', '2x + 5', '3m + 2n − 1', '1/2 x + 8'], 'An equation has an equal sign.'),
      mc(15, 'e', 'Which of these is an EXPRESSION?', ['a − 6b + c', 'x + 3 = 9', '5 = 2 + 3', 'y − 1 = 4'], 'No equal sign.'),
      tf(12, 'e', '4n + 2n + 2 is an equation.', false, 'Look for "=".'),
      fill('n', 'e', 'The difference between an expression and an equation is that an equation has an ___ sign.', ['equal', 'addition', 'minus'], 'It says two sides are the same.')
    ] },
  { id: 'L2', lesson: 2, concept: 'Terms and like terms',
    explain: 'Terms are the parts joined by + or −. Like terms have the same variable (4n and 2n), or are both numbers (8 and 2). x + 12 has 2 terms and no like terms.',
    variants: [
      num(15, 'e', 'How many terms are in m + 3 + 2n + 2?', 4, '1+1+1+1', 'Count the parts between the + signs.', tb(['Expression', 'Number of Terms', 'Like Terms'], [['4n + 2n + 2', '3', '4n, 2n'], ['m + 3 + 2n + 2', '?', '?']], [130, 110, 90])),
      mc('n', 'e', 'Which are the like terms in m + 3 + 2n + 2?', ['3 and 2', 'm and 2n', 'm and 3', 'None'], 'm and n are different variables.'),
      num(15, 'e', 'How many terms are in 16x + 2x?', 2, '1+1', 'Count the parts joined by +.'),
      mc('n', 'e', 'Which are the like terms in 8z + 3z + 9?', ['8z and 3z', '3z and 9', '8z and 9', 'None'], 'Same variable.'),
      num('n', 'm', 'How many terms are in 7x + 7x + 1 + 2x?', 4, '1+1+1+1', 'Count every part, even equal ones.'),
      mc('n', 'm', 'Which are the like terms in 7x + 7x + 1 + 2x?', ['7x, 7x and 2x', '7x and 1', 'Only 7x and 7x', 'None'], 'Every term with x.'),
      mc(15, 'e', 'How many like terms does x + 12 have?', ['None', '2', '1', '12'], 'x is a variable, 12 is a number.')
    ] },
  { id: 'L3', lesson: 2, concept: 'Constants and coefficients',
    explain: 'A constant is a term that is only a number (7 in 2a + 7 + 4a). A coefficient is the number multiplied by a variable (2 and 4). A variable alone, like x, has the coefficient 1.',
    variants: [
      mc(15, 'e', 'In 4x + 7x + 9, which term is the constant?', ['9', '4', '7', 'x'], 'The term with no variable.'),
      mc(15, 'e', 'In 4x + 7x + 9, what are the coefficients?', ['4 and 7', '9', '4, 7 and 9', 'x'], 'The numbers in front of x.'),
      mc('n', 'e', 'In 17 + 5 + x, what is the coefficient of x?', ['1', '0', '17', '5'], 'x means 1 × x.'),
      mc('n', 'm', 'In 0.2q + 0.6r + 0.8s, what are the constants?', ['None', '0.2, 0.6 and 0.8', 'q, r and s', '1'], 'Is there a term that is only a number?'),
      mc('n', 'm', 'What are the coefficients of 22 + 1/3 z + 2y?', ['1/3 and 2', '22', '22, 1/3 and 2', 'z and y'], 'Numbers multiplied by a variable.'),
      fill('n', 'e', 'In 4a, the number 4 is called the ___.', ['coefficient', 'constant', 'variable'], 'It multiplies the variable.'),
      mc('n', 'm', 'In 5 + 3x + x + 2, Warda says 3 and 1 are coefficients. Reda says there is only one coefficient, 3. Who is correct?', ['Warda', 'Reda', 'Both', 'Neither'], 'What number multiplies the x that stands alone?')
    ] },
  { id: 'L4', lesson: 2, concept: 'Terms that have no constant or no coefficient',
    explain: '4a has a coefficient (4) but no constant. 3 has a constant (3) but no coefficient.',
    variants: [
      mc(15, 'e', 'What is the constant in the expression 4a?', ['None', '4', 'a', '1'], 'Is there a term that is only a number?'),
      tf(12, 'e', 'The expression 3 is a constant: it has no variable.', true, 'Is there a letter in it?'),
      tf(12, 'e', 'In 2a + 7 + 4a, the constant is 7.', true, 'The number alone.'),
      tf(12, 'm', 'In 2a + 7 + 4a, the coefficients are 2, 7 and 4.', false, 'Is 7 multiplied by a variable?')
    ] },
  { id: 'L5', lesson: 2, concept: 'The parts of a real-world expression',
    explain: ARC + ' The terms are 10x, 20x and 250; the like terms 10x and 20x; the constant 250; the coefficients 10 and 20. 10x is the value of the 10-tokens, 20x of the 20-tokens, 250 of the tickets.',
    variants: [
      mc('n', 'm', ARS + ' What are the like terms?', ['10x and 20x', '20x and 250', '10x and 250', 'None'], 'Terms with the same variable.', ph('m6_arcade', 'Arcade tokens and paper tickets')),
      mc('n', 'm', ARS + ' What is the constant?', ['250', '10', '20', 'x'], 'The number without a variable.', ph('m6_arcade', 'Arcade tokens and paper tickets')),
      mc('n', 'm', ARS + ' What are the coefficients?', ['10 and 20', '250', '10, 20 and 250', 'x'], 'Numbers multiplied by x.'),
      mc('n', 'm', ARS + ' What does 20x mean?', ['The value of the 20-tokens', 'The number of tickets', 'The value of the tickets', 'The number of 10-tokens'], 'x tokens, each worth 20.'),
      mc('n', 'm', ARS + ' What does 250 mean?', ['The value of the 250 tickets', 'The number of tokens', 'The value of one token', 'The value of the 10-tokens'], '250 tickets, each worth 1.'),
      num('n', 'm', ARC + ' How many terms does the expression have?', 3, '1+1+1', 'Count the parts joined by +.')
    ] },
  { id: 'L6', lesson: 2, boss: true, concept: 'Analyzing an expression completely',
    explain: 'Find all four parts: terms, like terms, constants and coefficients. In 2a + 7 + 4a: terms 2a, 7, 4a; like terms 2a and 4a; constant 7; coefficients 2 and 4.',
    variants: [
      mc('b', 'h', 'For 5 + 3x + x + 2, which list is completely correct?', ['Terms: 4; like terms: 3x and x, 5 and 2; constants: 5, 2; coefficients: 3, 1', 'Terms: 4; like terms: 3x and x; constants: 5; coefficients: 3', 'Terms: 2; like terms: none; constants: 7; coefficients: 3', 'Terms: 4; like terms: 5 and 2; constants: 5, 2; coefficients: 3'], 'Do not forget the hidden coefficient of x.'),
      mc('b', 'h', 'In 6 + 3x + 3, which two terms are like terms?', ['6 and 3', '3x and 3', '6 and 3x', 'There are no like terms'], 'Which terms are both numbers?'),
      mc('b', 'h', 'Which expression has 3 terms, the constant 9 and the coefficients 8 and 3?', ['8z + 3z + 9', '8z + 3 + 9', '9z + 8z + 3', '8 + 3 + 9z'], 'Check each part one at a time.'),
      mc('b', 'h', 'You have the same number x of 5-tokens and 10-tokens and 100 tickets worth 1 each. Which expression models the total value?', ['5x + 10x + 100', '5 + 10 + 100x', '15 + 100x', '5x + 10 + 100'], 'Each kind of token: value × number of tokens.')
    ] },

  /* ---------- Lesson 3 · Writing Algebraic Expressions (pages 43-46) ---------- */
  { id: 'M1', lesson: 3, concept: 'Operation words',
    explain: 'Addition: sum, plus, increased by, more than. Subtraction: difference, minus, decreased by, less than. Multiplication: product, times, groups of. Division: quotient, divided by, shared equally.',
    variants: [
      match('n', 'e', 'Match each word to its operation.', ['increased by', 'difference', 'product', 'quotient'], ['Addition', 'Subtraction', 'Multiplication', 'Division'], [0, 1, 2, 3], 'Sum, difference, product, quotient.'),
      mc(15, 'e', 'Which word suggests SUBTRACTION?', ['decreased by', 'times', 'plus', 'quotient'], 'Decreased = made smaller by taking away.'),
      mc(15, 'e', 'Which word suggests MULTIPLICATION?', ['product', 'sum', 'difference', 'quotient'], 'The answer of a multiplication.'),
      mc(15, 'e', 'Which word suggests DIVISION?', ['shared equally', 'more than', 'total', 'minus'], 'Sharing equally.'),
      mc(15, 'e', 'Which word suggests ADDITION?', ['sum', 'quotient', 'less', 'product'], 'The answer of an addition.')
    ] },
  { id: 'M2', lesson: 3, concept: 'Algebraic expression → words (one operation)',
    explain: 'x + 2: a number plus 2, or 2 more than a number. x − 5: a number minus 5. 12/x: 12 divided by a number. 12x: 12 times a number. x × x: a number times itself.',
    variants: [
      mc('n', 'e', 'Which words describe x + 2?', ['a number increased by 2', 'a number decreased by 2', '2 times a number', 'a number divided by 2'], '"+" = increased by.'),
      mc('n', 'e', 'Which words describe x − 5?', ['5 less than a number', 'a number less than 5', '5 more than a number', '5 times a number'], 'less than switches the order: x − 5.'),
      mc('n', 'e', 'Which words describe 12x?', ['the product of 12 and a number', 'the sum of 12 and a number', '12 divided by a number', '12 less than a number'], 'A number next to a letter means multiply.'),
      mc('n', 'e', 'Which words describe 12 ÷ x?', ['the quotient of 12 and a number', 'the product of 12 and a number', 'a number minus 12', 'a number divided by 12'], '12 is divided BY the number.'),
      mc('n', 'm', 'Which words describe x × x?', ['a number multiplied by itself', 'a number added to itself', 'a number doubled', 'two numbers'], 'x × x.')
    ] },
  { id: 'M3', lesson: 3, concept: 'Two operations in words',
    explain: '5 + 2x is "the sum of 5 and the quantity 2 times x" or "the sum of 2 times x and 5". "The product of 7 and x" is 7x, not 5 + 2x.',
    variants: [
      multi('n', 'm', 'Choose ALL the written expressions for 5 + 2x.', ['the sum of 5 and the quantity 2 times x', 'the sum of 2 times x and 5', 'the product of 7 and x', 'the product of 2x and 5'], [0, 1], 'One sum: 5 added to 2 times x.'),
      tf('n', 'm', '"The product of 2x and 5" describes 5 + 2x.', false, 'Product means multiply.'),
      mc('n', 'm', '"Four times the sum of a number and seven" is…', ['4(x + 7)', '4x + 7', '4 + x + 7', 'x + 28'], 'Use brackets when a SUM is multiplied.'),
      mc('n', 'm', '"The sum of four times a number and seven" is…', ['4x + 7', '4(x + 7)', '4 + 7x', '11x'], 'First four times a number, then add seven.'),
      mc(15, 'e', '"A number less than ten" is…', ['10 − x', 'x − 10', '10x', 'x + 10'], '"Less than" switches the order.'),
      mc(15, 'e', '"A number less ten" is…', ['x − 10', '10 − x', '10 + x', 'x ÷ 10'], 'Start with the number, take away ten.')
    ] },
  { id: 'M4', lesson: 3, concept: 'Words and situations → algebraic expressions',
    explain: 'Assign a variable to the unknown number. "Ammar has 7 more tokens than Tamer" → t + 7. "Twelve less than three groups of y" → 3y − 12. 4 boxes of c cookies → c + c + c + c or 4c.',
    variants: [
      multi('n', 'm', 'Which can be written with ADDITION?', ['Ammar has 7 more tokens than Tamer.', 'A number increased by 3.5.', 'Baher put 12 more stickers in the sticker book.', 'Take 14 away from a number.', 'A student shared his orange equally with his 2 friends.'], [0, 1, 2], 'Look for "more" and "increased".', ph('m6_stickers', 'An open sticker book')),
      mc('n', 'm', 'Which expression is "twelve less than three groups of y"?', ['3y − 12', '12 − 3y', 'y − 3(12)', '12(3) − y'], 'Start with three groups of y, then take away 12.'),
      mc('n', 'e', 'Mohamed brought 4 boxes containing c cookies each. Ali writes c + c + c + c. Which other expression is also correct?', ['4c', 'c + 4', '4 + c + c', 'c ÷ 4'], 'Adding the same number 4 times is multiplying by 4.'),
      mc('n', 'e', '"Take 14 away from a number" is…', ['x − 14', '14 − x', 'x + 14', '14x'], 'Start with the number.'),
      mc('n', 'm', 'A student shared his orange equally with his 2 friends. Which expression gives each person\'s share of x orange pieces?', ['x ÷ 3', 'x ÷ 2', 'x − 2', '3x'], 'Count everyone who gets a share.'),
      mc('n', 'm', 'Which written expression matches m + 18 ÷ 3 without any confusion?', ['the sum of m and the quotient of 18 and 3', 'm added to 18, divided by 3', 'the quotient of m + 18 and 3', 'm times 18 divided by 3'], 'Only 18 is divided by 3, not m + 18.')
    ] },
  { id: 'M5', lesson: 3, concept: 'Division situations',
    explain: 'Fares drives d km to his grandma and back (2d km); his car goes 15 km per liter, so he needs 2d ÷ 15 liters. Aunt Farha gathers x eggs a day for 2 weeks (14x) and cooks half: 14x ÷ 2 are left.',
    variants: [
      mc('n', 'm', 'Fares drives to his grandma\'s house (d km) and back. His car goes 15 km per liter. Which expression gives the liters he needs?', ['2d ÷ 15', 'd ÷ 15', '15 ÷ 2d', '2d × 15'], 'A round trip is there AND back.', ph('m6_car', 'A small car on a road through farm fields')),
      mc('n', 'm', 'Aunt Farha gathers x eggs every day for two weeks, then cooks half of them. Which option helps to find the eggs left?', ['Multiply x by 14 and divide the product by 2.', 'Divide x by 2 and subtract it from 14.', 'Multiply x by 14 and subtract the quotient of x and 2.', 'Divide x by 1/2 and subtract it from 14 plus x.'], 'Two weeks = 14 days. Half = divide by 2.', ph('m6_hen', 'A hen on her nest with some eggs')),
      num('n', 'm', 'Fares\'s grandma lives 45 km away. His car goes 15 km per liter. How many liters does he need for the round trip?', 6, '2*45/15', 'Round trip = 2 × 45 km.'),
      num('n', 'm', 'Aunt Farha gathers 5 eggs every day for two weeks and cooks half of them. How many eggs are left?', 35, '5*14/2', '14 × 5, then half.')
    ] },
  { id: 'M6', lesson: 3, boss: true, concept: 'Choosing the right expression',
    explain: 'Read carefully: brackets for a sum or difference that is multiplied, "less than" switches the order, "groups of" is multiplication.',
    variants: [
      mc('b', 'h', '"Three times the difference of a number and 4" is…', ['3(x − 4)', '3x − 4', '3 − 4x', '4 − 3x'], 'A difference that is multiplied needs brackets.'),
      mc('b', 'h', '"Five less than twice a number" is…', ['2x − 5', '5 − 2x', '2(x − 5)', '5x − 2'], 'Twice a number first; less than switches the order.'),
      mc('b', 'h', 'Tamer has t tokens. Ammar has 7 more than Tamer. Which expression gives the tokens of both boys together?', ['t + t + 7', 't + 7', '7t', '2t − 7'], 'Tamer\'s tokens + Ammar\'s tokens.'),
      num('b', 'h', 'Fares\'s grandma lives 60 km away. His car goes 15 km per liter. How many liters does he need for TWO round trips?', 16, '2*2*60/15', 'One round trip = 2 × 60 km.')
    ] },

  /* ---------- Lesson 4 · Ordering of Operations and Exponents (pages 47-49) ---------- */
  { id: 'N1', lesson: 4, concept: 'Exponents',
    explain: 'In 9², 9 is the base and 2 is the exponent: 9² = 9 × 9 = 81. 2³ = 2 × 2 × 2 = 8. 10³ = 1,000.',
    variants: [
      mc(15, 'e', 'In 9², what is the base?', ['9', '2', '81', '18'], 'The big number that is multiplied.'),
      mc(15, 'e', 'In 9², what is the exponent?', ['2', '9', '81', '18'], 'The small raised number.'),
      num(15, 'e', 'What is the value of 9²?', 81, '9*9', '9 × 9.'),
      num(15, 'e', 'What is the value of 2³?', 8, '2*2*2', '2 × 2 × 2.'),
      num(15, 'e', 'What is the value of 10³?', 1000, '10*10*10', 'Three tens multiplied.'),
      mc('n', 'm', 'Which is the same as 2³?', ['2 × 2 × 2', '2 × 3', '3 × 3', '2 + 2 + 2'], 'The exponent tells how many times to multiply the base.')
    ] },
  { id: 'N2', lesson: 4, concept: 'The order of operations',
    explain: 'First Parentheses, then Exponents, then Multiply or Divide from left to right, last Add or Subtract from left to right.',
    variants: [
      order('n', 'e', 'Put the operations in order, from first to last.', ['Parentheses', 'Exponents', 'Multiply or divide from left to right', 'Add or subtract from left to right'], [0, 1, 2, 3], 'Brackets come first; adding comes last.'),
      mc(15, 'e', 'What do we do FIRST in the order of operations?', ['Parentheses', 'Exponents', 'Multiply', 'Add'], 'What is inside the brackets.'),
      mc(15, 'e', 'What comes right after parentheses?', ['Exponents', 'Add or subtract', 'Multiply or divide', 'Nothing'], 'Powers come next.'),
      num('n', 'e', 'Simplify 36 − 19 + 4 ÷ 2', 19, '36-19+4/2', 'Divide first: 4 ÷ 2.'),
      tf('n', 'm', 'In 36 − 19 + 4 ÷ 2 we start by subtracting 36 − 19.', false, 'Is there a division?')
    ] },
  { id: 'N3', lesson: 4, concept: 'Finding the mistake',
    explain: 'For 8 + 2(6 − 2) ÷ 2³: brackets 6 − 2 = 4, exponent 2³ = 8, then 2(4) = 8, 8 ÷ 8 = 1, last 8 + 1 = 9. Menna is right. Omnia added 8 + 2 first; Hadeel divided by 2 before the exponent.',
    variants: [
      mc('n', 'm', 'Three students simplified 8 + 2(6 − 2) ÷ 2³. Who is correct?', ['Menna (9)', 'Omnia (8,000)', 'Hadeel (1,728)', 'None of them'], 'Brackets, exponent, multiply and divide, then add.', WORK),
      mc('n', 'm', 'What was Omnia\'s first mistake?', ['She added 8 + 2 before multiplying', 'She found 6 − 2 first', 'She found 2³ = 8', 'She multiplied 2 by 4'], 'What is her first step?', WORK),
      mc('n', 'm', 'What was Hadeel\'s mistake?', ['She divided 8 by 2 before finding 2³', 'She found 6 − 2 first', 'She multiplied 2 by 4', 'She added at the end'], 'Exponents come before dividing.', WORK),
      num('n', 'm', 'Simplify 8 + 2(6 − 2) ÷ 2³', 9, '8+2*(6-2)/(2*2*2)', 'Brackets: 6 − 2. Exponent: 2³.')
    ] },
  { id: 'N4', lesson: 4, concept: 'Simplifying with exponents',
    explain: '(15 − 9) + 3 × 4² ÷ 2 = 6 + 3 × 16 ÷ 2 = 6 + 48 ÷ 2 = 6 + 24 = 30.',
    variants: [
      num('n', 'm', 'Simplify (15 − 9) + 3 × 4² ÷ 2', 30, '(15-9)+3*16/2', 'Brackets first, then 4².'),
      num('n', 'm', 'Simplify 5² − 3 × 4', 13, '25-3*4', '5² = 25, then multiply.'),
      num('n', 'm', 'Simplify 2 + 3²', 11, '2+9', 'Exponent before adding.'),
      num('n', 'm', 'Simplify (2 + 3)²', 25, '(2+3)*(2+3)', 'Brackets first.'),
      mc('n', 'm', 'In (15 − 9) + 3 × 4² ÷ 2, which step comes right after 15 − 9?', ['4² = 16', '3 × 4 = 12', '6 + 3 = 9', '16 ÷ 2 = 8'], 'After brackets come exponents.')
    ] },
  { id: 'N5', lesson: 4, concept: 'When does order matter?',
    explain: 'Sometimes order does not matter (honey and molasses or molasses and honey on the feteer), sometimes it does (sugar before or after baking). In maths, a different order can give a different answer.',
    variants: [
      tf(12, 'e', 'Asking for feteer with honey and molasses is the same as with molasses and honey.', true, 'Do you get the same things?', ph('m6_feteer', 'A feteer with a bowl of honey and a bowl of molasses')),
      tf(12, 'm', '2 + 3 × 4 and (2 + 3) × 4 have the same value.', false, 'Work out both: 14 and 20?'),
      mc('n', 'm', 'Why do we need an order of operations?', ['So everyone gets the same answer', 'To make numbers bigger', 'To avoid brackets', 'Because adding is hard'], 'Different orders, different answers.')
    ] },
  { id: 'N6', lesson: 4, boss: true, concept: 'Longer expressions',
    explain: 'Follow P, E, M/D, A/S carefully, one step at a time.',
    variants: [
      num('b', 'h', 'Simplify 3 × (10 − 4)² ÷ 9', 12, '3*(10-4)*(10-4)/9', 'Brackets, then square, then from left to right.'),
      num('b', 'h', 'Simplify 50 − 2³ × 5 + 6', 16, '50-8*5+6', '2³ = 8; multiply; then left to right.'),
      num('b', 'h', 'Simplify (12 + 8) ÷ 2² + 10²', 105, '(12+8)/4+100', 'Brackets, then both exponents.'),
      num('b', 'h', 'Simplify 4² ÷ 8 × 3 − 1', 5, '16/8*3-1', 'Divide and multiply from left to right.')
    ] },

  /* ---------- Lesson 5 · Evaluating Algebraic Expressions (pages 50-51) ---------- */
  { id: 'O1', lesson: 5, concept: 'Writing the T-shirt expression',
    explain: 'Each T-shirt is 100 LE and the coupon takes 40 LE off the whole purchase: for t T-shirts the cost is 100t − 40.',
    variants: [
      mc('n', 'e', 'Each T-shirt is 100 LE and you have a coupon for 40 LE off the whole purchase. Which expression gives the cost of t T-shirts?', ['100t − 40', '100 − 40t', '100t + 40', '(100 − 40)t'], 'The coupon is used once, for the whole purchase.', ph('m6_tshirts', 'A rack of colourful T-shirts')),
      mc(15, 'e', 'In 100t − 40, what does t stand for?', ['The number of T-shirts', 'The price of one T-shirt', 'The coupon', 'The total cost'], 'The amount that can change.'),
      mc(15, 'e', 'In 100t − 40, what does 40 stand for?', ['The coupon', 'The price of a T-shirt', 'The number of T-shirts', 'The total cost'], 'Money taken off.'),
      tf('n', 'm', 'The coupon is taken off every T-shirt.', false, 'Read again: off your ENTIRE purchase.')
    ] },
  { id: 'O2', lesson: 5, concept: 'Evaluating: substitute the value',
    explain: 'To evaluate, put the value in place of the variable, then use the order of operations: 4 T-shirts → 100 × 4 − 40 = 360 LE.',
    variants: [
      num('n', 'e', 'Use 100t − 40 to find the cost of 4 T-shirts, in LE.', 360, '100*4-40', 'Put 4 in place of t.', ph('m6_shop', 'A small clothes shop')),
      num('n', 'e', 'Use 100t − 40 to find the cost of 6 T-shirts, in LE.', 560, '100*6-40', 'Multiply first, then take away 40.'),
      num('n', 'e', 'Use 100t − 40 to find the cost of 7 T-shirts, in LE.', 660, '100*7-40', 't = 7.'),
      num('n', 'm', 'Use 100t − 40 to find the cost of 9 T-shirts, in LE.', 860, '100*9-40', 't = 9.'),
      fill('n', 'e', 'Putting a number in place of the variable and finding the value is called ___ the expression.', ['evaluating', 'sorting', 'writing'], 'Find the value.')
    ] },
  { id: 'O3', lesson: 5, concept: 'Evaluating with decimals',
    explain: '6 ÷ (8x − 3) when x = 0.5: 8 × 0.5 = 4, 4 − 3 = 1, 6 ÷ 1 = 6.',
    variants: [
      num('n', 'm', 'Evaluate 6 ÷ (8x − 3) when x = 0.5', 6, '6/(8*0.5-3)', 'Start inside the brackets: 8 × 0.5.'),
      num('n', 'm', 'Evaluate 4x + 1 when x = 0.5', 3, '4*0.5+1', '4 × 0.5 first.'),
      num('n', 'm', 'Evaluate 10 ÷ (2x + 1) when x = 2', 2, '10/(2*2+1)', 'Brackets first.'),
      order('n', 'm', 'Put the steps for 6 ÷ (8x − 3), x = 0.5, in order.', ['Replace x with 0.5', '8 × 0.5 = 4', '4 − 3 = 1', '6 ÷ 1 = 6'], [0, 1, 2, 3], 'Substitute first.')
    ] },
  { id: 'O4', lesson: 5, concept: 'The value changes with the variable',
    explain: 'When the variable changes, the value of the expression changes: 100t − 40 is 60 for 1 T-shirt and 160 for 2.',
    variants: [
      num('n', 'm', 'Using 100t − 40, how much MORE do 5 T-shirts cost than 4 T-shirts, in LE?', 100, '(100*5-40)-(100*4-40)', 'Find both costs, then subtract.'),
      mc('n', 'm', 'You have 500 LE. Using 100t − 40, how many T-shirts can you buy at most?', ['5', '4', '6', '3'], 'Try t = 5: is 100 × 5 − 40 ≤ 500?'),
      tf('n', 'm', 'For 2x + 3, the value when x = 4 is greater than the value when x = 3.', true, 'Evaluate both.')
    ] },
  { id: 'O5', lesson: 5, boss: true, concept: 'Evaluating harder expressions',
    explain: 'Substitute, then brackets, exponents, multiply/divide, add/subtract.',
    variants: [
      num('b', 'h', 'Evaluate 3(x + 4) − 2x when x = 5', 17, '3*(5+4)-2*5', 'Brackets: 5 + 4.'),
      num('b', 'h', 'Evaluate 12 ÷ (4y − 2) when y = 0.75', 12, '12/(4*0.75-2)', '4 × 0.75 = 3.'),
      num('b', 'h', 'Each scarf is 80 LE and a coupon takes 30 LE off the whole purchase. What do 5 scarves cost, in LE?', 370, '80*5-30', 'Write 80s − 30, then s = 5.'),
      num('b', 'h', 'Evaluate (a + b) × 2 when a = 1.5 and b = 2.5', 8, '(1.5+2.5)*2', 'Put both values in, add first.')
    ] },

  /* ---------- Lesson 6 · Applications on Algebraic Expressions (pages 52-54) ---------- */
  { id: 'P1', lesson: 6, concept: 'The steps with a variable and an exponent',
    explain: 'To evaluate 9 + (p² − 3) ÷ 2 for p = 5: substitute, simplify the exponent, subtract inside the brackets, divide, add.',
    variants: [
      order('n', 'm', 'Put the steps to evaluate 9 + (p² − 3) ÷ 2 for p = 5 in order.', ['Substitute the value of the variable', 'Simplify the exponent', 'Subtract', 'Divide', 'Add'], [0, 1, 2, 3, 4], 'Substitute first; add last.'),
      mc(15, 'e', 'When do you substitute the value of the variable?', ['First, before anything else', 'After the exponents', 'Last', 'After adding'], 'You need numbers before you can calculate.'),
      num('n', 'm', 'Evaluate 9 + (p² − 3) ÷ 2 for p = 5', 20, '9+(5*5-3)/2', '5² = 25.'),
      num('n', 'm', 'Evaluate 9 + (p² − 3) ÷ 2 for p = 3', 12, '9+(3*3-3)/2', '3² = 9.')
    ] },
  { id: 'P2', lesson: 6, concept: 'Choosing the order',
    explain: 'For 7 + 6(t² − 3), t = 4: simplify the exponent, subtract inside the brackets, multiply, add: 7 + 6(16 − 3) = 7 + 6 × 13 = 85.',
    variants: [
      mc('n', 'm', 'Which order would you use to evaluate 7 + 6(t² − 3) for t = 4?', ['simplify exponent, subtract, multiply, add', 'multiply, simplify exponent, subtract, add', 'add, multiply, simplify exponent, subtract', 'simplify exponent, add, subtract, multiply'], 'Inside the brackets first; the exponent is there.'),
      num('n', 'm', 'Evaluate 7 + 6(t² − 3) for t = 4', 85, '7+6*(4*4-3)', '4² = 16, then 16 − 3.'),
      tf('n', 'm', 'For 7 + 6(t² − 3) we can start with 7 + 6 = 13.', false, 'Adding comes last.'),
      num('n', 'm', 'Evaluate 7 + 6(t² − 3) for t = 2', 13, '7+6*(2*2-3)', '2² = 4.')
    ] },
  { id: 'P3', lesson: 6, concept: 'Exponents with variables',
    explain: 'x² means x × x. When x = 3, x² = 9; 2x² = 2 × 9 = 18 (square first, then multiply).',
    variants: [
      num(15, 'e', 'Evaluate x² when x = 6', 36, '6*6', 'x × x.'),
      num('n', 'm', 'Evaluate 2x² when x = 3', 18, '2*3*3', 'Square first, then multiply by 2.'),
      num('n', 'm', 'Evaluate a² + a when a = 4', 20, '4*4+4', '4² = 16.'),
      tf('n', 'm', 'When x = 3, 2x² = 36.', false, 'Is it (2 × 3)² or 2 × 3²?'),
      num('n', 'm', 'Evaluate (m − 1)² when m = 7', 36, '(7-1)*(7-1)', 'Brackets first.')
    ] },
  { id: 'P4', lesson: 6, concept: 'Stairs of steps',
    explain: 'Each step of the evaluation is one stair: write the expression again after every operation until one number is left.',
    variants: [
      mc('n', 'm', 'In 12 − 8 ÷ 4 + 2² × 3, what is the FIRST step by the order of operations?', ['Work out the exponent: 2² = 4', 'Work out 12 − 8 = 4', 'Work out 4 + 2 = 6', 'Work out 2 × 3 = 6'], 'Exponents before multiply and divide.', ph('m6_stairs', 'Wide stone stairs')),
      num('n', 'm', 'Simplify 12 − 8 ÷ 4 + 2² × 3', 22, '12-8/4+4*3', '2² = 4; then 8 ÷ 4 and 4 × 3.'),
      mc('n', 'm', 'A student wrote 8 − 2² = 6². What is wrong?', ['2² must be found first: 8 − 4 = 4', 'Nothing', '8 − 2 = 6 is right first', 'She should add'], 'Exponents come before subtracting.')
    ] },
  { id: 'P5', lesson: 6, boss: true, concept: 'Evaluating longer expressions',
    explain: 'Substitute, then brackets, exponents, multiply and divide, add and subtract.',
    variants: [
      num('b', 'h', 'Evaluate 3(k² + 1) − k for k = 4', 47, '3*(4*4+1)-4', 'k² = 16.'),
      num('b', 'h', 'Evaluate 20 − (n² − 1) ÷ 3 for n = 5', 12, '20-(5*5-1)/3', '5² − 1 = 24.'),
      num('b', 'h', 'Evaluate x² + y² for x = 3 and y = 4', 25, '3*3+4*4', 'Square each one, then add.'),
      num('b', 'h', 'Evaluate 2(a + b)² for a = 1 and b = 2', 18, '2*(1+2)*(1+2)', 'Brackets, square, then multiply.')
    ] },

  /* ---------- Lesson 7 · Determining Equivalent Algebraic Expressions (pages 55-57) ---------- */
  { id: 'Q1', lesson: 7, concept: 'Testing with values',
    explain: 'Evaluate both expressions for the same value of x. x + 2x and 2(x + 2): if x = 1, 3 and 6; if x = 2, 6 and 8: not equal.',
    variants: [
      num('n', 'e', 'Evaluate x + 2x when x = 1', 3, '1+2*1', '2x = 2 × 1.', sc('x + 2x', '2(x + 2)')),
      num('n', 'e', 'Evaluate 2(x + 2) when x = 1', 6, '2*(1+2)', 'Brackets first.', sc('x + 2x', '2(x + 2)')),
      tf('n', 'e', 'When x = 2, x + 2x and 2(x + 2) are equal.', false, 'Find both: 6 and …?'),
      fill(15, 'e', 'Two expressions that are equal for every value of the variable are called ___ expressions.', ['equivalent', 'numeric', 'like'], 'The scale stays level for every value.', ph('m6_scale', 'A balance scale with level pans'))
    ] },
  { id: 'Q2', lesson: 7, concept: '3(2x + 1) and 6x + 3',
    explain: '3(2x + 1) = 6x + 3. If x = 1: 9 and 9. If x = 2: 15 and 15. They are equal for every x, so they are equivalent.',
    variants: [
      num('n', 'e', 'Evaluate 3(2x + 1) when x = 1', 9, '3*(2*1+1)', 'Brackets: 2 × 1 + 1.', sc('3(2x + 1)', '6x + 3')),
      num('n', 'e', 'Evaluate 6x + 3 when x = 2', 15, '6*2+3', '6 × 2 first.', sc('3(2x + 1)', '6x + 3')),
      mc('n', 'm', 'Are 3(2x + 1) and 6x + 3 equivalent?', ['Yes, they are equal for every x', 'No, never', 'Only when x = 1', 'Only when x = 0'], 'Try two different values.', sc('3(2x + 1)', '6x + 3')),
      tf('n', 'm', '3(2x + 1) and 6x + 3 balance the scale for every value of x.', true, 'Multiply 3 by each term in the brackets.')
    ] },
  { id: 'Q3', lesson: 7, concept: 'Expressions that are not equivalent',
    explain: 'x + 3 + 2(x + 1) = 3x + 5, so it is 1 less than 3x + 6 for every x. 3(x + 2) = 3x + 6 is x less than 4x + 6. Not equivalent.',
    variants: [
      num('n', 'm', 'Evaluate 3x + 6 when x = 1', 9, '3*1+6', '3 × 1 + 6.', sc('3x + 6', 'x + 3 + 2(x + 1)')),
      num('n', 'm', 'Evaluate x + 3 + 2(x + 1) when x = 1', 8, '1+3+2*(1+1)', 'Brackets first.', sc('3x + 6', 'x + 3 + 2(x + 1)')),
      mc('n', 'm', 'Are 3x + 6 and x + 3 + 2(x + 1) equivalent?', ['No: they are never equal', 'Yes: always equal', 'Only when x = 1', 'Only when x = 2'], 'Compare the values for x = 1 and x = 2.', sc('3x + 6', 'x + 3 + 2(x + 1)')),
      num('n', 'm', 'Evaluate 4x + 6 when x = 2', 14, '4*2+6', '4 × 2 + 6.', sc('4x + 6', '3(x + 2)')),
      num('n', 'm', 'Evaluate 3(x + 2) when x = 2', 12, '3*(2+2)', 'Brackets first.', sc('4x + 6', '3(x + 2)')),
      tf('n', 'm', '4x + 6 and 3(x + 2) are equivalent.', false, 'Try x = 1: 10 and 9?', sc('4x + 6', '3(x + 2)'))
    ] },
  { id: 'Q4', lesson: 7, concept: 'Equal sometimes, not always',
    explain: '2(x + 1) and 2x + x are equal when x = 2 (6 and 6) but not when x = 1 (4 and 3). Equal for one value is not enough: equivalent expressions are equal for EVERY value.',
    variants: [
      mc('n', 'm', 'For which value of x are 2(x + 1) and 2x + x equal?', ['x = 2', 'x = 1', 'x = 3', 'x = 5'], 'Try each value in both.', sc('2(x + 1)', '2x + x')),
      mc('n', 'm', 'Are 2(x + 1) and 2x + x equivalent?', ['No: they are equal only when x = 2', 'Yes: they are equal when x = 2', 'Yes: always', 'No: they are never equal'], 'Equivalent means equal for EVERY x.', sc('2(x + 1)', '2x + x')),
      tf('n', 'm', 'If two expressions are equal for one value of x, they must be equivalent.', false, 'Think of 2(x + 1) and 2x + x.')
    ] },
  { id: 'Q5', lesson: 7, boss: true, concept: 'Finding equivalent expressions',
    explain: 'Use the distributive property to rewrite: a(b + c) = ab + ac. Then compare.',
    variants: [
      mc('b', 'h', 'Which expression is equivalent to 4(x + 3)?', ['4x + 12', '4x + 3', 'x + 12', '7x'], 'Multiply 4 by each term.', sc('4(x + 3)', '?')),
      mc('b', 'h', 'Which expression is equivalent to x + 3 + 2(x + 1)?', ['3x + 5', '3x + 6', '3x + 4', '2x + 5'], '2(x + 1) = 2x + 2; then add the like terms.'),
      mc('b', 'h', 'Which pair is equivalent?', ['5(x + 2) and 5x + 10', '5(x + 2) and 5x + 2', '2x + x and 2(x + 1)', '4x + 6 and 3(x + 2)'], 'Rewrite the brackets, then compare.'),
      num('b', 'h', 'For which value of x are 4x + 6 and 3(x + 2) equal?', 0, '6-6', '4x + 6 = 3x + 6 when the x terms match.')
    ] }
];
})();
