/* Math · Grade 6 · Unit 4 "Equations and Inequalities" · Languages track (English), first term 2026/2027
   Source: the English school book (Primary 6, Math Term 1), Unit 4 (book pages 58-66), sent by the owner on 30 Nov 2026, one concept 4.1 "Write and Solve Equations and Inequalities".
   Lessons: 1 Solving Algebraic Equations (p59-60) · 2 Exploring Inequalities (p61-63) · 3 Solving Inequalities (p64-66).
   Idea letters: R L1 · X L2 · Y L3 (A-J units 1-2, K-Q unit 3, S-W the English November bank mg6e). Boss ideas: R5, X5, Y6.
   NOTE: the Arabic November bank mg6b (Arabic file) also uses R; rename it before writing the Arabic file of this unit.
   The book prints no answers; every answer is worked out here (`num` carries `calc`):
   - Lesson 1: pan balance x = 3 (x against 1 1 1); 3x = 9 → 3; x + 8 = 17 → 9; 3 + x = 12 → 9; 6x = 18 → 3; the model 4 x-blocks against 16 ones → 4x = 16, x = 4; x + 5 = 11 → 6.
   - Lesson 2: speed limit 40 km/hr → 38, 30 and 40 are acceptable; "Starting at 150.99 LE" → 180.99, 290.99 and 150.99 can be paid; total weight stowed ≤ 47,000 kg;
     a vehicle crossing ≤ 24,500 kg. The height numbers on the roller-coaster sign cannot be read in the printed photo, so the height sign is NOT asked.
   - Lesson 3: x > −1 (open circle, −1 is not a solution), x ≤ −6 (closed circle, −6 is a solution); Comparison 1 (x > −2, x < −2): only E is true;
     Comparison 2 (x > −2, x ≥ −2): G and I are true; 2 is not on the graph of x ≤ −1; solutions of x < 9 from the list: −9, 0, 2.4, −0.9, 8.9, −6.
   Pictures: math/g6_art.js pan6 (the book's pan balance), ineq6 (an inequality on a number line), sign6 (the speed, sale and weight signs drawn again),
   m6Photo (generated pictures math/assets/m6_*.webp). Negative and decimal answers are asked as choices (the number pad takes positive numbers).
   Not asked: the open "Let's Chat" prompts, the hands-on and interactive activities, "explain in your own words", drawing a graph on a blank number line. */
(function () {
window.CHAPTER = { id: 'mg6u4', title: 'Equations and Inequalities', grade: 'Grade 6', track: 'Languages' };

const LV = { e: 'easy', m: 'medium', h: 'hard' };
const mm = m => (m === 'b' ? { mode: 'boss' } : typeof m === 'number' ? { mode: 'timed', seconds: m } : { mode: 'normal' });
const V = (type, m, lv, q, rest, hint, ex) => Object.assign({ type }, mm(m), { level: LV[lv], q }, rest, hint ? { hint } : {}, ex || {});
const mc = (m, lv, q, options, hint, ex) => V('mc', m, lv, q, { options, answer: 0 }, hint, ex);
const fill = (m, lv, q, options, hint, ex) => V('fill', m, lv, q, { options, answer: 0 }, hint, ex);
const tf = (m, lv, q, yes, hint, ex) => V('tf', m, lv, q, { answer: yes ? 0 : 1 }, hint, ex);
const num = (m, lv, q, answer, calc, hint, ex) => V('num', m, lv, q, { answer: String(answer), calc }, hint, ex);
const multi = (m, lv, q, options, answer, hint, ex) => V('multi', m, lv, q, { options, answer }, hint, ex);
const table = (m, lv, q, cols, items, answer, hint) => V('table', m, lv, q, { poc: 'Value', cols, items, answer }, hint);
const order = (m, lv, q, items, answer, hint) => V('order', m, lv, q, { items, answer }, hint);
const pan = (lx, lo, rx, ro) => ({ fig: 'pan6', pic: { l: { x: lx, ones: lo }, r: { x: rx, ones: ro } } });
const line = (v, dir, closed, eq, min, max) => ({ fig: 'ineq6', pic: { min: min == null ? -8 : min, max: max == null ? 5 : max, v, dir, closed, dots: true, eq: eq || '' } });
const sign = pic => ({ fig: 'sign6', pic });
const ph = (img, label) => ({ fig: 'm6Photo', pic: { img, label } });

window.IDEAS = [
  /* ---------- Lesson 1 · Solving Algebraic Equations (pages 59-60) ---------- */
  { id: 'R1', lesson: 1, concept: 'The pan balance',
    explain: 'A balanced pan balance is like an equation: both sides have the same value. One x block balances three 1 blocks, so x = 3.',
    variants: [
      num('n', 'e', 'One x block balances three 1 blocks. What is x?', 3, '1+1+1', 'Count the 1 blocks on the other side.', pan(1, 0, 0, 3)),
      mc(15, 'e', 'When a pan balance is level, the two sides are…', ['equal', 'different', 'empty', 'heavier on the left'], 'Level means the same weight.', ph('m6_panbal', 'An old kitchen pan balance')),
      fill(15, 'e', 'A level pan balance is a model of an ___.', ['equation', 'inequality', 'expression'], 'It has an equal sign.'),
      mc('n', 'e', 'Which equation does this balance show? (one x block and five 1 blocks on the left, eleven 1 blocks on the right)', ['x + 5 = 11', 'x = 5 + 11', '5x = 11', 'x − 5 = 11'], 'Write the left side, then =, then the right side.', pan(1, 5, 0, 11))
    ] },
  { id: 'R2', lesson: 1, concept: 'Solving x + a = b',
    explain: 'To solve x + 8 = 17, take 8 blocks from BOTH sides (inverse operation of adding): x = 17 − 8 = 9.',
    variants: [
      num('n', 'e', 'Solve x + 8 = 17', 9, '17-8', 'Take 8 from both sides.', pan(1, 8, 0, 17)),
      num('n', 'e', 'Solve 3 + x = 12', 9, '12-3', 'Take 3 from both sides.'),
      num(15, 'e', 'Solve x + 5 = 11', 6, '11-5', 'Subtract 5 from both sides.'),
      mc('n', 'e', 'How do you use the balance to solve 3 + x = 12?', ['Take 3 ones off both sides', 'Add 3 ones to one side', 'Take 12 ones off the left side', 'Double both sides'], 'Keep the balance level: do the same to both sides.'),
      fill(15, 'e', 'Subtraction is the ___ operation of addition.', ['inverse', 'same', 'like'], 'It undoes addition.')
    ] },
  { id: 'R3', lesson: 1, concept: 'Solving ax = b',
    explain: 'To solve 3x = 9, share both sides into 3 equal groups (inverse operation of multiplying): x = 9 ÷ 3 = 3.',
    variants: [
      num('n', 'e', 'Solve 3x = 9', 3, '9/3', 'Share the 9 ones among the 3 x blocks.', pan(3, 0, 0, 9)),
      num('n', 'e', 'Solve 6x = 18', 3, '18/6', 'Divide both sides by 6.'),
      mc('n', 'm', 'What is the difference between modeling 3x = 9 and x + 8 = 17 on a pan balance?', ['3x = 9 has three x blocks; x + 8 = 17 has one x block and 8 ones', 'They are modeled the same way', '3x = 9 has 3 ones; x + 8 = 17 has 8 x blocks', 'Only x + 8 = 17 can be modeled'], 'Count the x blocks in each.'),
      fill(15, 'e', 'Division is the ___ operation of multiplication.', ['inverse', 'same', 'like'], 'It undoes multiplying.')
    ] },
  { id: 'R4', lesson: 1, concept: 'Write an equation from the model',
    explain: 'Four x blocks balance sixteen 1 blocks: 4x = 16, so x = 4. Check: 4 × 4 = 16.',
    variants: [
      mc('n', 'm', 'Which equation does this pan balance show?', ['4x = 16', 'x + 4 = 16', '16x = 4', 'x = 4 + 16'], 'Count the x blocks and the 1 blocks.', pan(4, 0, 0, 16)),
      num('n', 'm', 'Solve the equation of this pan balance (four x blocks and sixteen 1 blocks). x = ?', 4, '16/4', '4x = 16.', pan(4, 0, 0, 16)),
      mc('n', 'm', 'How do you know x = 4 is the right solution of 4x = 16?', ['4 × 4 = 16, so the balance stays level', 'Because 4 is small', 'Because 16 − 4 = 12', 'Because x is always 4'], 'Put the answer back in the equation.'),
      tf('n', 'm', 'x = 5 is a solution of 4x = 16.', false, 'Try it: 4 × 5 = ?')
    ] },
  { id: 'R5', lesson: 1, boss: true, concept: 'Solving equations',
    explain: 'Use the inverse operation on both sides, then check the answer in the equation.',
    variants: [
      num('b', 'h', 'Solve 2x + 3 = 15', 6, '(15-3)/2', 'First take 3 from both sides, then divide by 2.', pan(2, 3, 0, 15)),
      num('b', 'h', 'Solve 5x = 45', 9, '45/5', 'Divide both sides by 5.'),
      num('b', 'h', 'Solve x + 2.5 = 10', 7.5, '10-2.5', 'Subtract 2.5 from both sides.'),
      num('b', 'h', 'Solve 3x + 4 = 19', 5, '(19-4)/3', 'Take 4 from both sides first.')
    ] },

  /* ---------- Lesson 2 · Exploring Inequalities (pages 61-63) ---------- */
  { id: 'X1', lesson: 2, concept: 'The speed-limit sign',
    explain: 'A speed limit of 40 km/hr means you may drive at 40 km/hr or LESS: speed ≤ 40.',
    variants: [
      multi('n', 'e', 'The sign shows the speed limit of a road. Choose ALL the speeds that are acceptable.', ['38 km/hr', '30 km/hr', '40 km/hr', '50 km/hr', '43 km/hr', '49 km/hr'], [0, 1, 2], 'Not more than 40.', sign({ kind: 'speed', n: 40 })),
      tf(12, 'e', 'With a 40 km/hr speed limit, driving at 43 km/hr is acceptable.', false, 'Is 43 more than 40?', sign({ kind: 'speed', n: 40 })),
      mc('n', 'm', 'Which inequality shows the acceptable speeds s for a 40 km/hr limit?', ['s ≤ 40', 's ≥ 40', 's < 40', 's = 40'], '40 itself is allowed, and anything less.', ph('m6_road', 'A desert highway')),
      tf(12, 'e', 'With a 40 km/hr speed limit, driving at exactly 40 km/hr is acceptable.', true, 'The limit itself is allowed.')
    ] },
  { id: 'X2', lesson: 2, concept: 'The sale sign',
    explain: '"Starting at 150.99 LE" means the cheapest price is 150.99 LE: prices are 150.99 LE or MORE: p ≥ 150.99.',
    variants: [
      multi('n', 'm', 'The sign shows the sale prices on a rack. Choose ALL the prices you might pay.', ['180.99 LE', '290.99 LE', '150.99 LE', '140.99 LE', '150.49 LE', '120.99 LE'], [0, 1, 2], '"Starting at" is the lowest price.', sign({ kind: 'sale', price: '150.99' })),
      tf(12, 'e', 'An item from this rack could cost 140.99 LE.', false, 'Is 140.99 less than the starting price?', sign({ kind: 'sale', price: '150.99' })),
      mc('n', 'm', 'Which inequality shows the prices p on the "Starting at 150.99 LE" rack?', ['p ≥ 150.99', 'p ≤ 150.99', 'p < 150.99', 'p = 150.99'], 'The starting price and more.', ph('m6_rack', 'A rack of clothes in a shop')),
      tf(12, 'm', 'An item from this rack could cost 150.49 LE.', false, 'Compare 150.49 with 150.99.')
    ] },
  { id: 'X3', lesson: 2, concept: 'The weight sign',
    explain: 'The total weight of the vehicles stowed on the ramp must not exceed 47,000 kg: total ≤ 47,000. A vehicle crossing the ramp must not exceed 24,500 kg.',
    variants: [
      mc('n', 'm', '3 vehicles are stowed on the ramp at the same time. Which weights are possible?', ['15,000 kg, 16,000 kg and 14,000 kg', '20,000 kg, 18,000 kg and 12,000 kg', '24,000 kg, 24,000 kg and 1,000 kg', '30,000 kg, 10,000 kg and 9,000 kg'], 'Add the three weights: is the total 47,000 kg or less?', sign({ kind: 'weight' })),
      tf('n', 'm', 'A vehicle of 26,000 kg may cross the ramp.', false, 'Compare it with 24,500 kg.', sign({ kind: 'weight' })),
      mc(15, 'e', '"Shall not exceed 47,000 kg" means the total weight must be…', ['47,000 kg or less', 'more than 47,000 kg', 'exactly 47,000 kg', '47,000 kg or more'], 'Exceed = go over.', ph('m6_ramp', 'Lorries driving up a ramp onto a ferry')),
      tf('n', 'm', 'A vehicle of 24,500 kg may cross the ramp.', true, 'Not exceeding includes the limit itself.')
    ] },
  { id: 'X4', lesson: 2, concept: 'Inequalities and equations',
    explain: 'An equation has one value that makes it true (x + 5 = 11 → x = 6). A limit or restriction allows many values, so it is an inequality (speed ≤ 40). Symbols: < less than, > greater than, ≤ less than or equal to, ≥ greater than or equal to.',
    variants: [
      mc('n', 'm', 'Why are the road, sale and weight signs modeled by inequalities and not equations?', ['They allow many values, not just one', 'They have only one right value', 'They are always about money', 'The numbers on the signs are too big for an equation'], 'How many speeds are allowed?'),
      mc(15, 'e', 'Which symbol means "less than or equal to"?', ['≤', '≥', '<', '>'], 'The line under it means "or equal".'),
      mc(15, 'e', 'Which symbol means "greater than"?', ['>', '<', '≥', '='], 'The wide side faces the bigger number.'),
      mc(15, 'e', 'Which of these is an inequality?', ['x ≥ 7', 'x + 2 = 9', '3x', '4 + 5'], 'Look for <, >, ≤ or ≥.'),
      fill(15, 'e', 'A limit such as a speed limit is also called a ___.', ['restriction', 'solution', 'coefficient'], 'It limits what is allowed.')
    ] },
  { id: 'X5', lesson: 2, boss: true, concept: 'Writing inequalities for limits',
    explain: '"At most", "not more than", "shall not exceed" → ≤. "At least", "starting at" → ≥.',
    variants: [
      mc('b', 'h', 'A lift can carry at most 600 kg. Which inequality shows the weight w it can carry?', ['w ≤ 600', 'w ≥ 600', 'w < 600', 'w = 600'], '"At most" includes 600.'),
      mc('b', 'h', 'You must be at least 12 years old to join a club. Which inequality shows the age a?', ['a ≥ 12', 'a ≤ 12', 'a > 12', 'a = 12'], '"At least" includes 12.'),
      num('b', 'h', 'Two vehicles weighing 20,000 kg and 18,500 kg are stowed on the ramp (total limit 47,000 kg). What is the heaviest third vehicle that can join them, in kg?', 8500, '47000-20000-18500', 'Take both weights from 47,000.', sign({ kind: 'weight' })),
      mc('b', 'h', 'A speed limit is 60 km/hr. Which speeds are acceptable?', ['55 km/hr and 60 km/hr', '60 km/hr and 65 km/hr', '61 km/hr only', '65 km/hr and 70 km/hr'], 'Not more than 60.')
    ] },

  /* ---------- Lesson 3 · Solving Inequalities (pages 64-66) ---------- */
  { id: 'Y1', lesson: 3, concept: 'Reading an inequality on a number line',
    explain: 'x > −1: an open circle at −1 (−1 is not a solution) and a ray to the right. x ≤ −6: a closed circle at −6 (−6 is a solution) and a ray to the left.',
    variants: [
      mc('n', 'e', 'Which inequality does this number line show?', ['x > −1', 'x < −1', 'x ≥ −1', 'x ≤ −1'], 'Which way does the ray go? Is the circle filled?', line(-1, 1, false)),
      mc('n', 'e', 'Which inequality does this number line show?', ['x ≤ −6', 'x < −6', 'x ≥ −6', 'x > −6'], 'Filled circle = "or equal".', line(-6, -1, true)),
      tf('n', 'e', '−1 belongs to the solution set of x > −1.', false, 'Is −1 greater than −1?', line(-1, 1, false, 'x > −1')),
      tf('n', 'e', '−6 belongs to the solution set of x ≤ −6.', true, 'Less than OR EQUAL.', line(-6, -1, true, 'x ≤ −6')),
      mc(15, 'e', 'On a number line, a CLOSED (filled) circle means the number…', ['is a solution', 'is not a solution', 'is zero', 'is negative'], '≤ and ≥ include the number.')
    ] },
  { id: 'Y2', lesson: 3, concept: 'Solutions in the integers and in the rational numbers',
    explain: 'In the set of integers, x > −1 means 0, 1, 2, 3, … In the set of rational numbers, it means ALL numbers greater than −1, such as −0.5 and 2.7.',
    variants: [
      mc('n', 'm', 'Which integers are solutions of x > −1?', ['0, 1, 2, 3, …', '−1, 0, 1, 2, …', '−2, −3, −4, …', 'only 0'], '−1 is not included.', line(-1, 1, false, 'x > −1')),
      mc('n', 'm', 'Which integers are solutions of x ≤ −6?', ['−6, −7, −8, …', '−5, −6, −7, …', '−7, −8, −9, …', '−6, −5, −4, …'], '−6 is included; go left.', line(-6, -1, true, 'x ≤ −6')),
      tf('n', 'm', 'In the set of rational numbers, −0.5 is a solution of x > −1.', true, 'Is −0.5 to the right of −1?'),
      mc(15, 'e', 'How many solutions does x < 4 have?', ['Infinitely many', 'Only one', 'Four', 'None'], 'Every number less than 4.')
    ] },
  { id: 'Y3', lesson: 3, concept: 'Comparing graphs',
    explain: 'x > −2 and x < −2 have no points in common, and −2 belongs to neither. x > −2 and x ≥ −2 differ only at −2: it belongs to x ≥ −2 only. x > −2 includes all values to the RIGHT of −2.',
    variants: [
      mc('n', 'm', 'Which statement is true about the graphs of x > −2 and x < −2?', ['They have no points in common', '−2 belongs to the solution set of each of them', 'x > −2 includes all values to the left of −2', 'x < −2 includes all values to the right of −2'], 'Draw both in your head: right of −2 and left of −2.'),
      multi('n', 'm', 'Choose ALL the true statements about the graphs of x > −2 and x ≥ −2.', ['−2 belongs to the solution set of only one of them', 'x > −2 includes all values to the right of −2', '−2 belongs to the solution set of each of them', 'x ≥ −2 includes all values to the left of −2', 'They have no points in common'], [0, 1], 'Where is the circle open, and where is it closed?'),
      mc('n', 'm', 'How are the graphs of x < −2 and x ≤ −2 different?', ['Only the circle at −2: open for <, closed for ≤', 'They point in different directions', 'One starts at 2, the other at −2', 'They are not different at all'], 'Same direction; look at −2.'),
      mc('n', 'm', 'How are the graphs of x = −2 and x > −2 different?', ['x = −2 is one point; x > −2 is a ray to the right without −2', 'They are the same', 'Both are rays', 'x = −2 is a ray to the left'], 'An equation has one solution here.')
    ] },
  { id: 'Y4', lesson: 3, concept: 'Is it a solution?',
    explain: 'A solution of an inequality is a value that makes it true. For x < 9: −9, 0, 2.4, −0.9, 8.9 and −6 are solutions; 10, 9.1 and 15 are not.',
    variants: [
      multi('n', 'm', 'Choose ALL the values that are solutions of x < 9.', ['−9', '0', '2.4', '8.9', '9.1', '10', '15'], [0, 1, 2, 3], 'Less than 9 (9 itself is not).'),
      table('n', 'm', 'Sort the values for x < 9.', ['Solution', 'Not a solution'], ['−0.9', '9.1', '−6', '15', '8.9', '10'], [0, 1, 0, 1, 0, 1], 'Is the value less than 9?'),
      tf(12, 'e', '2 is on the graph of x ≤ −1.', false, 'Is 2 less than or equal to −1?'),
      tf(12, 'e', '8.9 is a solution of x < 9.', true, 'Compare 8.9 with 9.'),
      mc('n', 'm', 'Which value is NOT a solution of x ≥ −3?', ['−4', '−3', '0', '2.5'], 'Greater than or equal to −3.')
    ] },
  { id: 'Y5', lesson: 3, concept: 'Choosing the graph',
    explain: '< and >: open circle. ≤ and ≥: closed circle. Less: ray to the left. Greater: ray to the right.',
    variants: [
      mc('n', 'm', 'How is x < 4 shown on a number line?', ['An open circle at 4 and a ray to the left', 'A closed circle at 4 and a ray to the left', 'An open circle at 4 and a ray to the right', 'A closed circle at 4 and a ray to the right'], 'Less = left; < = open.'),
      mc('n', 'm', 'How is x ≥ 2 shown on a number line?', ['A closed circle at 2 and a ray to the right', 'An open circle at 2 and a ray to the right', 'A closed circle at 2 and a ray to the left', 'An open circle at 2 and a ray to the left'], 'Greater = right; ≥ = closed.'),
      mc('n', 'm', 'Which inequality does this number line show?', ['x ≥ 2', 'x > 2', 'x ≤ 2', 'x < 2'], 'Look at the circle and the direction.', line(2, 1, true, '', -4, 5)),
      mc('n', 'm', 'Which inequality does this number line show?', ['x < −3', 'x ≤ −3', 'x > −3', 'x ≥ −3'], 'Open circle, ray to the left.', line(-3, -1, false))
    ] },
  { id: 'Y6', lesson: 3, boss: true, concept: 'Inequalities from situations and graphs',
    explain: 'Turn the words into an inequality, then think of its graph and its solutions.',
    variants: [
      mc('b', 'h', 'The temperature stayed above −4 °C all night. Which inequality and graph fit?', ['t > −4, open circle at −4, ray to the right', 't ≥ −4, closed circle at −4, ray to the left', 't < −4, open circle at −4, ray to the left', 't ≤ −4, closed circle at −4, ray to the right'], '"Above" = greater than; −4 itself is not included.'),
      num('b', 'h', 'How many integers are solutions of both x > −3 and x ≤ 2?', 5, '2-(-3)', 'List them: −2, −1, …'),
      mc('b', 'h', 'Which value is a solution of x > −2 but NOT of x > 0?', ['−1', '1', '−2', '3'], 'Between −2 and 0.'),
      mc('b', 'h', 'Which number line shows every number that is at most 5?', ['A closed circle at 5 and a ray to the left', 'An open circle at 5 and a ray to the left', 'A closed circle at 5 and a ray to the right', 'An open circle at 5 and a ray to the right'], '"At most 5" means x ≤ 5.')
    ] }
];
})();
