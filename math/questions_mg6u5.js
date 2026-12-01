/* Math · Grade 6 · Unit 5 "Dependent and Independent Variables" · Languages track (English), first term 2026/2027
   Source: the English school book (Primary 6, Math Term 1), Unit 5 (book pages 68-78), sent by the owner on 30 Nov 2026, one concept 5.1 "Explore Relationship between Two Variables".
   Lessons: 1 The Relationship Between Dependent and Independent Variables (p69-71) · 2 Applications on Dependent and Independent Variables (p72-73) ·
            3 Analyzing the Relationship Between Dependent and Independent Variables (p74-75) · 4 Graph Representation for Dependent and Independent Variables (p76-78).
   Idea ids: Z1-Z21 (Z only: every other letter of this grade's English files is taken: A-J units 1-2, K-Q unit 3, R X Y unit 4, S-W the November bank mg6e).
   Boss ideas: Z6, Z11, Z16, Z21.
   The amusement park of the book: rides Ferris Wheel 3 tickets, Rock N Roller 6, Scrambler 8, Swing 4, Viking 5; admission 5 tokens, a ride ticket 0.25 tokens;
   food stand: popcorn 2 tokens, kofta 3, water 1, falafel 2.50, hawawshi 3.50; games: Ring Toss 4 rings for 5.00 tokens, Balloon Pop 3 darts for 4.50,
   Basketball 2 balls for 5.00 (all also sold one by one).
   Worked answers (the book prints none; `num` carries `calc`):
   - Lesson 1: 8 rides on the Rock N Roller = 48 tickets; phrases: what you spend your tickets on ← the kinds of rides you like; what you order ← what is on the menu;
     (the joke pair is no longer asked, 1 Dec 2026); the tickets t depend on the rides r (r independent, t dependent).
   - Lesson 2: t = 6r: r rides, t total tickets, 6 tickets per ride; t = 5r is the Viking; 15 rides → 75 tickets; the student who says r depends on t is NOT correct.
     Popcorn for a friend (2 tokens) and f tokens of food for yourself: T = 2 + f.
   - Lesson 3: y = 3x: x input and independent, y output and dependent; "multiply by 2" y = 2x, x = 2.3 → 4.6; "add 6" y = x + 6, x = 1/4 → 6 1/4 (6.25);
     "multiply by 3 and add 4" → C. y = 3x + 4; table A y = x + 4; table B y = x ÷ 2 + 1 (12 → 7, 20 → 11, 8 → 5, 4 → 3).
   - Lesson 4: one ring 1.25 tokens (y = 1.25x), one dart 1.50 (y = 1.5x), one ball 2.50 (y = 2.5x); the independent variable on the x-axis (horizontal), the dependent on the y-axis;
     three fewer rides than your friend: x = your friend's rides, y = your rides, y = x − 3, x = 16 → y = 13.
   Pictures: math/g6_art.js table6 (price boards and x/y tables drawn again), graph6 (points on the coordinate plane), m6Photo (generated pictures math/assets/m6_*.webp).
   Not asked: "Let's Chat", the open "describe two relationships", "choose a game and make your own table", drawing a graph on the grid (asked as "which graph"),
   the hands-on activity, and "can you always find the rule from one input and output?" (open). */
(function () {
window.CHAPTER = { id: 'mg6u5', title: 'Dependent and Independent Variables', grade: 'Grade 6', track: 'Languages' };

const LV = { e: 'easy', m: 'medium', h: 'hard' };
const mm = m => (m === 'b' ? { mode: 'boss' } : typeof m === 'number' ? { mode: 'timed', seconds: m } : { mode: 'normal' });
const V = (type, m, lv, q, rest, hint, ex) => Object.assign({ type }, mm(m), { level: LV[lv], q }, rest, hint ? { hint } : {}, ex || {});
const mc = (m, lv, q, options, hint, ex) => V('mc', m, lv, q, { options, answer: 0 }, hint, ex);
const fill = (m, lv, q, options, hint, ex) => V('fill', m, lv, q, { options, answer: 0 }, hint, ex);
const tf = (m, lv, q, yes, hint, ex) => V('tf', m, lv, q, { answer: yes ? 0 : 1 }, hint, ex);
const num = (m, lv, q, answer, calc, hint, ex) => V('num', m, lv, q, { answer: String(answer), calc }, hint, ex);
const match = (m, lv, q, left, right, answer, hint) => V('match', m, lv, q, { left, right, answer }, hint);
const table = (m, lv, q, cols, items, answer, hint) => V('table', m, lv, q, { poc: 'Variable', cols, items, answer }, hint);
const ph = (img, label) => ({ fig: 'm6Photo', pic: { img, label } });
const tb = (head, rows, w) => ({ fig: 'table6', pic: { head, rows, w } });
const xy = (xs, ys) => tb([], [['x'].concat(xs), ['y'].concat(ys)], [46].concat(xs.map(() => Math.min(64, Math.floor(270 / xs.length)))));
const gr = (pts, xmax, ymax, ystep, line) => ({ fig: 'graph6', pic: { pts, xmax, ymax, ystep, line: line !== false } });
const RIDES = tb(['Ride', 'Number of Tickets'], [['Ferris Wheel', '3 Tickets'], ['Rock N Roller', '6 Tickets'], ['Scrambler', '8 Tickets'], ['Swing', '4 Tickets'], ['Viking', '5 Tickets']], [150, 150]);
const FOOD = tb(['Food', 'Tokens'], [['Popcorn', '2'], ['Kofta', '3'], ['Water', '1'], ['Falafel', '2.50'], ['Hawawshi', '3.50']], [150, 110]);
const GAMES = tb(['Ring Toss', 'Balloon Pop', 'Basketball'], [['4 Rings', '3 Darts', '2 Balls'], ['for 5.00 tokens', 'for 4.50 tokens', 'for 5.00 tokens']], [112, 112, 112]);

window.IDEAS = [
  /* ---------- Lesson 1 · The Relationship Between Dependent and Independent Variables (pages 69-71) ---------- */
  { id: 'Z1', lesson: 1, concept: 'The roller coaster tickets',
    explain: 'One ride on the Rock N Roller costs 6 tickets, so the tickets you need depend on how many times you ride: 8 rides × 6 = 48 tickets.',
    variants: [
      num('n', 'e', 'One ride on the Rock N Roller costs 6 tickets. How many tickets do you need to ride it 8 times?', 48, '6*8', '6 tickets each time.', ph('m6_coaster', 'A roller coaster with a big loop')),
      num(15, 'e', 'One ride on the Rock N Roller costs 6 tickets. How many tickets do you need for 3 rides?', 18, '6*3', '6 + 6 + 6.'),
      num('n', 'e', 'You have 30 tickets. How many times can you ride the Rock N Roller (6 tickets a ride)?', 5, '30/6', 'How many 6s make 30?'),
      mc('n', 'm', 'Which quantity depends on the other?', ['The tickets you need depend on the number of rides', 'The number of rides depends on the tickets', 'Neither depends on the other', 'Both stay the same'], 'You choose how many times to ride.')
    ] },
  { id: 'Z2', lesson: 1, concept: 'What depends on what?',
    explain: 'What you spend your tickets on depends on the kinds of rides you like. What you order depends on what is on the menu. The tickets you spend on a ride depend on how many times you ride it, and the money you pay at a food stand depends on how many sandwiches you buy.',
    variants: [
      mc('n', 'e', '___ depends on the kinds of rides you like.', ['What you spend your tickets on', 'What is on the menu', 'The price of popcorn', 'How many food stands there are'], 'Rides are paid with tickets.', ph('m6_tickets', 'A ticket booth at an amusement park')),
      mc('n', 'e', 'What you order at a food stand depends on ___.', ['what is on the menu', 'the kinds of rides you like', 'the height of the Ferris Wheel', 'what you spend your tickets on'], 'You can only order what they sell.', ph('m6_food', 'An amusement-park food stand')),
      tf(12, 'e', 'The number of tickets you spend on the Ferris Wheel depends on how many times you ride it.', true, 'Each ride costs tickets.'),
      mc('n', 'e', 'At the food stand, the money you pay depends on ___.', ['how many sandwiches you buy', 'how many rides you take', 'how many tickets your friend has', 'the name of the stand'], 'What do you pay for at a food stand?')
    ] },
  { id: 'Z3', lesson: 1, concept: 'Definitions',
    explain: 'An independent variable is not determined by any other value, so it can be given any value. The dependent variable changes depending on the value of the independent variable.',
    variants: [
      fill(15, 'e', 'A variable whose value is not determined by any other variable is called the ___ variable.', ['independent', 'dependent', 'equal'], 'It does not depend on anything.'),
      fill(15, 'e', 'The variable that changes depending on the value of the other variable is the ___ variable.', ['dependent', 'independent', 'constant'], 'It depends on the other one.'),
      mc(15, 'e', 'Which variable can be assigned any value?', ['The independent variable', 'The dependent variable', 'Neither', 'Both, always'], 'Nothing decides it.'),
      tf(12, 'e', 'The dependent variable changes when the independent variable changes.', true, 'Think of tickets and rides.')
    ] },
  { id: 'Z4', lesson: 1, concept: 'Tickets t and rides r',
    explain: 't = the number of tickets you need, r = the number of times you ride the roller coaster. r is the independent variable, t is the dependent variable.',
    variants: [
      mc('n', 'e', 't is the number of tickets you need and r is the number of rides on the roller coaster. Which is the independent variable?', ['r', 't', '6', 'Both'], 'Which one do you choose?'),
      mc('n', 'e', 't is the number of tickets you need and r is the number of rides on the roller coaster. Which is the dependent variable?', ['t', 'r', '6', 'Neither'], 'Which one changes because of the other?'),
      mc('n', 'm', 'The number of balloons b you buy depends on the money m you have. Which is the dependent variable?', ['b', 'm', 'Both', 'Neither'], 'b depends on m.'),
      mc('n', 'm', 'The number of rides n you can go on depends on how much time t you can spend at the amusement park. Which is the independent variable?', ['t', 'n', 'Both', 'Neither'], 'What decides the other?', ph('m6_ferris', 'A big Ferris wheel'))
    ] },
  { id: 'Z5', lesson: 1, concept: 'Admission and ride tickets',
    explain: 'Admission is 5 tokens; a ride ticket costs 0.25 tokens. The cost of tickets depends on how many tickets you buy: 4 tickets = 1 token.',
    variants: [
      num('n', 'm', 'A ride ticket costs 0.25 tokens. How many tokens are 8 tickets?', 2, '0.25*8', '4 tickets make 1 token.', ph('m6_tickets', 'A ticket booth')),
      num('n', 'm', 'A ride ticket costs 0.25 tokens. How many tokens do you need for the 6 tickets of one Rock N Roller ride?', 1.5, '0.25*6', '0.25 × 6.'),
      num('n', 'm', 'Admission is 5 tokens and a ride ticket costs 0.25 tokens. How many tokens do you spend in all if you enter and buy 12 tickets?', 8, '5+0.25*12', 'Admission + the tickets.')
    ] },
  { id: 'Z6', lesson: 1, boss: true, concept: 'Dependency in new situations',
    explain: 'Ask: which quantity do I choose freely? That is the independent variable. The other one is the dependent variable.',
    variants: [
      mc('b', 'h', 'The cost c of a taxi trip depends on the distance d. Which statement is true?', ['d is independent and c is dependent', 'c is independent and d is dependent', 'Both are independent', 'Both are dependent'], 'Does the distance decide the cost, or the opposite?'),
      mc('b', 'h', 'Which pair has the dependent variable FIRST?', ['the height of a plant, the days it has grown', 'the days of a trip, the money spent on hotels', 'the rides you take, the tickets you need', 'the hours you sleep, how rested you feel'], 'The dependent one depends on the other.'),
      num('b', 'h', 'You enter the park (5 tokens) and ride the Rock N Roller 4 times (6 tickets a ride, 0.25 tokens a ticket). How many tokens is that in all?', 11, '5+4*6*0.25', 'First the tickets: 4 × 6.'),
      mc('b', 'h', 'The number of pages p you read depends on the minutes m you read. Which is the independent variable?', ['m', 'p', 'Both', 'Neither'], 'You choose how long to read.')
    ] },

  /* ---------- Lesson 2 · Applications on Dependent and Independent Variables (pages 72-73) ---------- */
  { id: 'Z7', lesson: 2, concept: 'The parts of t = 6r',
    explain: 'In t = 6r: r is the number of times you ride, t is the total number of tickets, 6 is the number of tickets for one ride.',
    variants: [
      match('n', 'e', 'Match each part of t = 6r to what it means.', ['r', 't', '6'], ['Number of times you want to ride the roller coaster', 'Total number of tickets you need', 'Number of tickets to ride the roller coaster one time'], [0, 1, 2], 'The number is the cost of one ride.'),
      mc(15, 'e', 'In t = 6r, what does 6 stand for?', ['The tickets for one ride', 'The number of rides', 'The total tickets', 'The tokens'], 'The Rock N Roller price.'),
      mc(15, 'e', 'In t = 6r, which letter is the total number of tickets?', ['t', 'r', '6', 'None'], 't for tickets.'),
      num('n', 'e', 'Use t = 6r to find t when r = 7.', 42, '6*7', 'Put 7 in place of r.')
    ] },
  { id: 'Z8', lesson: 2, concept: 'Which ride is it?',
    explain: 'The number in front of r tells the tickets for one ride: t = 5r is the Viking, t = 3r the Ferris Wheel, t = 8r the Scrambler, t = 4r the Swing.',
    variants: [
      mc('n', 'e', 'A student wrote t = 5r for her ride. Which ride did she choose?', ['Viking', 'Swing', 'Ferris Wheel', 'Scrambler'], 'Find 5 tickets in the table.', RIDES),
      num('n', 'e', 'Use t = 5r to find how many tickets she needs to go on the Viking 15 times.', 75, '5*15', 'Put 15 in place of r.', ph('m6_viking', 'A pirate-ship swing ride')),
      mc('n', 'e', 'Which equation is for the Scrambler?', ['t = 8r', 't = 4r', 't = 6r', 't = r + 8'], 'How many tickets is one Scrambler ride?', RIDES),
      mc('n', 'e', 'Which equation is for the Swing?', ['t = 4r', 't = 5r', 't = 3r', 't = r + 4'], 'Look up the Swing in the table.', RIDES),
      mc('n', 'e', 'Which ride has the equation t = 3r?', ['Ferris Wheel', 'Rock N Roller', 'Viking', 'Swing'], '3 tickets a ride.', RIDES)
    ] },
  { id: 'Z9', lesson: 2, concept: 'Using the equation',
    explain: 'Choose a ride, write t = (tickets per ride) × r, then put the number of rides in place of r: the Ferris Wheel 12 times is t = 3 × 12 = 36.',
    variants: [
      num('n', 'm', 'How many tickets do you need to go on the Ferris Wheel 12 times? (t = 3r)', 36, '3*12', 'r = 12.', RIDES),
      num('n', 'm', 'How many tickets do you need to go on the Swing 12 times?', 48, '4*12', 'Write t = 4r first.', RIDES),
      num('n', 'm', 'How many tickets do you need to go on the Scrambler 12 times?', 96, '8*12', 'Write t = 8r first.', RIDES),
      num('n', 'm', 'You have 40 tickets. How many times can you go on the Viking (t = 5r)?', 8, '40/5', 'Which r makes 5r = 40?')
    ] },
  { id: 'Z10', lesson: 2, concept: 'Who depends on whom in t = 5r?',
    explain: 'In t = 5r the number of tickets t depends on the number of rides r. A student who says "r depends on t" is not correct.',
    variants: [
      tf('n', 'm', 'A student says that in t = 5r the value of r depends on the value of t. Is she correct?', false, 'Which one do you choose first?'),
      mc('n', 'm', 'In t = 5r, which statement is correct?', ['t depends on r', 'r depends on t', 'Neither depends on the other', '5 depends on r'], 'More rides → more tickets.'),
      mc('n', 'm', 'Popcorn costs 2 tokens. You buy one box for a friend and spend f tokens on food for yourself. Which equation gives the total tokens T?', ['T = 2 + f', 'T = 2f', 'T = f − 2', 'T = 2'], 'The popcorn is known; your food changes.', FOOD),
      mc('n', 'm', 'In T = 2 + f (popcorn for a friend and f tokens for yourself), what is known and does not change?', ['The 2 tokens of popcorn', 'f', 'T', 'Nothing'], 'You already chose the popcorn.', ph('m6_food', 'A food stand')),
      num('n', 'm', 'In T = 2 + f, you choose falafel for yourself (2.50 tokens). What is T?', 4.5, '2+2.5', 'f = 2.50.', FOOD)
    ] },
  { id: 'Z11', lesson: 2, boss: true, concept: 'Equations for rides and food',
    explain: 'Write the equation from the price, then substitute. Two different rides: add the two parts.',
    variants: [
      num('b', 'h', 'You ride the Ferris Wheel 4 times and the Viking 2 times. How many tickets do you need?', 22, '3*4+5*2', '3 × 4 for one ride, 5 × 2 for the other.', RIDES),
      num('b', 'h', 'Popcorn costs 2 tokens and kofta costs 3 tokens. You buy popcorn for a friend and kofta for yourself: T = 2 + f, where f is the price of your food. What is T?', 5, '2+3', 'Put f = 3 (the price of kofta).', FOOD),
      mc('b', 'h', 'Hawawshi costs 3.50 tokens. Which equation gives the cost c of h hawawshi?', ['c = 3.5h', 'h = 3.5c', 'c = h + 3.5', 'c = 3.5'], 'The price of one times the number.', FOOD),
      num('b', 'h', 'You have 50 tickets and ride the Scrambler 5 times. How many tickets are left?', 10, '50-8*5', '8 tickets a ride.', RIDES)
    ] },

  /* ---------- Lesson 3 · Analyzing the Relationship (pages 74-75) ---------- */
  { id: 'Z12', lesson: 3, concept: 'Input and output',
    explain: 'In y = 3x, x is the input number (independent variable) and y is the output number (dependent variable).',
    variants: [
      mc(15, 'e', 'In y = 3x, which variable represents the input number?', ['x', 'y', '3', 'None'], 'The number you put in.'),
      mc(15, 'e', 'In y = 3x, which variable represents the output number?', ['y', 'x', '3', 'None'], 'The result.'),
      mc(15, 'e', 'In y = 3x, which is the dependent variable?', ['y', 'x', '3', 'Both'], 'The output depends on the input.'),
      mc(15, 'e', 'In y = 3x, which is the independent variable?', ['x', 'y', '3', 'Both'], 'The input.'),
      num('n', 'm', 'In y = 3x, the input is x = 4. What is the output y?', 12, '3*4', 'Put 4 in place of x: 3 × 4.')
    ] },
  { id: 'Z13', lesson: 3, concept: 'From a rule to an equation',
    explain: '"Multiply by 2" → y = 2x; if x = 2.3, y = 4.6. "Add 6" → y = x + 6; if x = 1/4, y = 6 1/4.',
    variants: [
      mc('n', 'e', 'The rule is "Multiply by 2". Which equation is it?', ['y = 2x', 'y = x + 2', 'x = 2y', 'y = x ÷ 2'], 'The output is the input times 2.'),
      num('n', 'm', 'The rule is "Multiply by 2" (y = 2x). If x = 2.3, what is y?', 4.6, '2*2.3', '2 × 2.3.'),
      mc('n', 'e', 'The rule is "Add 6". Which equation is it?', ['y = x + 6', 'y = 6x', 'x = y + 6', 'y = x − 6'], 'Add 6 to the input.'),
      mc('n', 'm', 'The rule is "Add 6" (y = x + 6). If x is 1/4, what is y?', ['6 1/4', '6/4', '1 1/2', '24'], '1/4 + 6.'),
      mc('n', 'm', 'Use x and y, where x is the independent variable, to write the equation for "multiply by 3 and add 4".', ['y = 3x + 4', 'x = y + 3x + 4', 'x = 3y + 4', 'y = −3 + 4x'], 'y alone on one side; multiply x first.')
    ] },
  { id: 'Z14', lesson: 3, concept: 'The equation of a table',
    explain: 'Look at how y comes from x. Table A: 0 → 4, 4 → 8, 8 → 12: y = x + 4. Table B: 12 → 7, 20 → 11: y = x ÷ 2 + 1.',
    variants: [
      mc('n', 'm', 'Which equation fits the table?', ['y = x + 4', 'y = 4x', 'y = 2x', 'y = x − 4'], 'What do you add to 0 to get 4?', xy(['0', '4', '8', '12'], ['4', '8', '12', '16'])),
      mc('n', 'h', 'Which equation fits the table?', ['y = x ÷ 2 + 1', 'y = x − 5', 'y = x ÷ 2', 'y = 2x + 1'], 'Halve x, then check what is left: 12 → 6 → 7.', xy(['12', '20', '8', '4'], ['7', '11', '5', '3'])),
      num('n', 'm', 'The table follows y = x + 4. What is y when x = 20?', 24, '20+4', 'Add 4.', xy(['0', '4', '8', '20'], ['4', '8', '12', '?'])),
      num('n', 'm', 'The table follows y = 3x. What is y when x = 7?', 21, '3*7', 'Multiply by 3.', xy(['1', '2', '3', '7'], ['3', '6', '9', '?'])),
      num('n', 'm', 'The table follows y = 3x + 4. What is y when x = 5?', 19, '3*5+4', '3 × 5 first.', xy(['0', '1', '2', '5'], ['4', '7', '10', '?']))
    ] },
  { id: 'Z15', lesson: 3, concept: 'One pair is not enough',
    explain: 'One input and output can fit many rules: x = 2, y = 4 fits y = 2x AND y = x + 2 (and even y = x × x). More pairs show the right rule.',
    variants: [
      mc('n', 'm', 'x = 2 gives y = 4. Which of these rules could it be?', ['Both y = 2x and y = x + 2', 'Only y = 2x', 'Only y = x + 2', 'Neither'], 'Try 2 in each rule.'),
      mc('n', 'm', 'x = 2 gives y = 4 and x = 5 gives y = 10. Which rule is it?', ['y = 2x', 'y = x + 2', 'y = x + 5', 'y = 4x'], 'Test both pairs.'),
      tf('n', 'm', 'You can always find the correct rule from just one input and output number.', false, 'Think of x = 2, y = 4.')
    ] },
  { id: 'Z16', lesson: 3, boss: true, concept: 'Two operations',
    explain: 'Some rules have two operations: multiply, then add. Check every pair of the table.',
    variants: [
      mc('b', 'h', 'Which equation fits the table?', ['y = 2x + 1', 'y = x + 1', 'y = 3x', 'y = 2x'], 'Each step of 1 in x adds 2 to y.', xy(['1', '2', '3', '4'], ['3', '5', '7', '9'])),
      num('b', 'h', 'The rule is "multiply by 4 and subtract 3". What is y when x = 6?', 21, '4*6-3', 'y = 4x − 3.'),
      mc('b', 'h', 'Which rule fits the table?', ['multiply by 5 and add 2', 'add 7', 'multiply by 7', 'multiply by 2 and add 5'], 'Test x = 1 and x = 2.', xy(['1', '2', '3', '4'], ['7', '12', '17', '22'])),
      num('b', 'h', 'y = x ÷ 2 + 1. What is y when x = 30?', 16, '30/2+1', 'Halve 30, then add 1.')
    ] },

  /* ---------- Lesson 4 · Graph Representation (pages 76-78) ---------- */
  { id: 'Z17', lesson: 4, concept: 'The price of one',
    explain: 'Ring Toss: 4 rings for 5.00 tokens → 1.25 a ring. Balloon Pop: 3 darts for 4.50 → 1.50 a dart. Basketball: 2 balls for 5.00 → 2.50 a ball.',
    variants: [
      num('n', 'm', 'Ring Toss: 4 rings for 5.00 tokens. What does one ring cost, in tokens?', 1.25, '5/4', '5 ÷ 4.', GAMES),
      num('n', 'm', 'Balloon Pop: 3 darts for 4.50 tokens. What does one dart cost, in tokens?', 1.5, '4.5/3', '4.50 ÷ 3.', ph('m6_balloons', 'A balloon pop game')),
      num('n', 'm', 'Basketball: 2 balls for 5.00 tokens. What does one ball cost, in tokens?', 2.5, '5/2', '5 ÷ 2.', ph('m6_hoops', 'A basketball game booth')),
      mc('n', 'm', 'x is the number of darts and y is the total cost. Which equation fits the Balloon Pop?', ['y = 1.5x', 'y = 4.5x', 'y = 3x', 'x = 1.5y'], 'One dart costs 4.50 ÷ 3.', GAMES),
      mc('n', 'm', 'x is the number of rings and y is the total cost. Which equation fits the Ring Toss?', ['y = 1.25x', 'y = 5x', 'y = 4x', 'y = x + 5'], 'One ring costs 5 ÷ 4.', ph('m6_ringtoss', 'A ring toss game'))
    ] },
  { id: 'Z18', lesson: 4, concept: 'Tables of the games',
    explain: 'Basketball: y = 2.5x. 1 ball → 2.5, 2 → 5, 3 → 7.5, 4 → 10.',
    variants: [
      num('n', 'm', 'Basketball: y = 2.5x. What is y when x = 4?', 10, '2.5*4', '2.5 × 4.', xy(['1', '2', '3', '4'], ['2.5', '5', '7.5', '?'])),
      num('n', 'm', 'Ring Toss: y = 1.25x. What is y when x = 8?', 10, '1.25*8', '8 rings is two sets of 4.', xy(['4', '8', '12'], ['5', '?', '15'])),
      num('n', 'm', 'Balloon Pop: y = 1.5x. What is y when x = 6?', 9, '1.5*6', '6 darts is two sets of 3.', xy(['3', '6', '9'], ['4.5', '?', '13.5'])),
      mc('n', 'm', 'In y = 2.5x for the Basketball game, what does 2.5 mean?', ['The cost of one ball', 'The number of balls', 'The total cost', 'The number of hoops'], 'Tokens for each ball.')
    ] },
  { id: 'Z19', lesson: 4, concept: 'The axes of the graph',
    explain: 'Put the independent variable on the horizontal x-axis and the dependent variable on the vertical y-axis.',
    variants: [
      mc(15, 'e', 'On which axis do we put the independent variable?', ['The x-axis (horizontal)', 'The y-axis (vertical)', 'Either one', 'Neither'], 'The input goes along the bottom.'),
      mc(15, 'e', 'On which axis do we put the dependent variable?', ['The y-axis (vertical)', 'The x-axis (horizontal)', 'Either one', 'Neither'], 'The output goes up.'),
      tf('n', 'm', 'This graph shows y = 2.5x for the Basketball game (x balls, y tokens).', true, 'Check a point: 2 balls cost 5 tokens?', gr([[1, 2.5], [2, 5], [3, 7.5], [4, 10]], 5, 12.5, 2.5)),
      mc('n', 'm', 'The graph shows the cost of rings. What does one ring cost?', ['1.25 tokens', '4 tokens', '5 tokens', '2.50 tokens'], 'Read the point above x = 4 and share it.', gr([[4, 5], [8, 10]], 9, 12.5, 2.5))
    ] },
  { id: 'Z20', lesson: 4, concept: 'Three fewer rides',
    explain: 'You go on three fewer rides than your friend. If x = your friend\'s rides and y = your rides, then y = x − 3; when x = 16, y = 13.',
    variants: [
      mc('n', 'm', 'You go on three fewer rides than your friend. x = your friend\'s rides, y = your rides. Which equation fits?', ['y = x − 3', 'y = x + 3', 'y = 3x', 'x = y − 3'], 'You have fewer.', ph('m6_ferris', 'A Ferris wheel')),
      num('n', 'm', 'y = x − 3. Your friend has been on 16 rides (x = 16). How many rides have you been on?', 13, '16-3', '3 fewer.', xy(['5', '8', '10', '16'], ['2', '5', '7', '?'])),
      mc('n', 'm', 'In y = x − 3, which is the independent variable?', ['x, your friend\'s rides', 'y, your rides', '3', 'Both'], 'Your rides depend on your friend\'s.'),
      num('n', 'm', 'y = x − 3. You have been on 9 rides (y = 9). How many rides has your friend been on?', 12, '9+3', 'Your friend has 3 more.')
    ] },
  { id: 'Z21', lesson: 4, boss: true, concept: 'Tables, equations and graphs together',
    explain: 'A table, an equation and a graph can show the same relationship: read a pair from one and check it in the others.',
    variants: [
      mc('b', 'h', 'Which equation fits the graph?', ['y = x − 3', 'y = x + 3', 'y = 3x', 'y = x ÷ 3'], 'Read two points: (5, 2) and (8, 5).', gr([[4, 1], [5, 2], [6, 3], [8, 5]], 9, 6, 1)),
      mc('b', 'h', 'Which point is on the graph of y = 1.5x?', ['(4, 6)', '(6, 4)', '(3, 6)', '(2, 4)'], 'Multiply the x of each point by 1.5.'),
      num('b', 'h', 'With 20 tokens, how many balls can you buy at the Basketball game (y = 2.5x)?', 8, '20/2.5', 'Which x makes 2.5x = 20?', GAMES),
      mc('b', 'h', 'Which game is cheaper for 12 objects?', ['Ring Toss: 15 tokens', 'Balloon Pop: 18 tokens', 'Basketball: 30 tokens', 'All cost the same'], 'Find 1.25 × 12, 1.5 × 12 and 2.5 × 12.', GAMES)
    ] }
];
})();
