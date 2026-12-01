/* Math · Grade 6 · Unit 7 "Measures of Central Tendency and Spread" · Languages track (English), first term 2026/2027
   Source: the English school book (Primary 6, Math Term 1), Unit 7 (book pages 98-111), sent by the owner on 30 Nov 2026, concept 7.1 "Exploring Measures of Central Tendency and Spread".
   Lessons: 1 Exploring the Balance of Data Sets (p99-101) · 2 Interpreting Mean (p102-104) · 3 Exploring Median, Mode, and Outliers (p105-108) · 4 Exploring The Range (p109-111).
   Idea ids: Z48-Z69 (Z goes on from units 5-6). Boss: Z53, Z59, Z65, Z69.
   Dot plots are drawn again in code (math/g6_art.js dot6) and the answers come from the drawn data where the print is hard to count:
   Student A 3:1 4:1 5:2 6:4 7:2 8:1 9:1, Student B 3:2 4:1 5:2 6:3 7:1 9:3, Student C 2:2 4:1 5:1 6:5 7:1 8:1 10:2 (all three balance at 6);
   spring highs 14 to 28 (range 14), summer highs 40 to 50 (range 10), points per game 11 to 28 (range 17), running club 15 to 40 (range 25), hiking club 10 to 60 (range 50).
   Worked answers (the book prints none; `num` carries `calc`):
   - Lesson 1: class sizes 22, 19, 27, 25, 29, 21, 25 → mean 168 ÷ 7 = 24, median 25.
   - Lesson 2: jersey numbers 4, 11, 16, 20 → 51 ÷ 4 = 12 3/4; cards 32, 34, 36, 38, 40 → 36; 39 and 51 → 45; pencils group 1 (3, 12, 6, 8, 2, 5) → 6 each;
     group 2 (3, 8, 2, 4, 0, 10) → 27 pencils for 6 students: 4.5, so not all pencils can be shared in whole pencils; group 3: 42 ÷ 6 = 7 (C);
     group 4 (9, 3, 12, 8, 8) → 40 ÷ 5 = 8; group 5 (9, 2, 10, 5, 9) → 35 ÷ 5 = 7.
   - Lesson 3: the book's example 0, 1, 7, 4, 18, 12, 0, 0, 9, 12, 11, 13, 17, 15 → mode 0, median 10, mean 119 ÷ 14 = 8 1/2; siblings outlier (9) makes the mean much higher (C);
     the median is better with an outlier; Asmaa: subtract the outlier from the sum 4,100 and divide by 53; outliers: low heights (140) → mean decreases,
     siblings (10) → mean increases; skewed plots → median, symmetric plot → either.
   - Lesson 4: range = greatest − least; points 28 − 11 = 17 (Omar 20 used the ends of the number line); practices box plot 6 − 0 = 6; Nour's quiz scores 20 − 15 = 5;
     a histogram does not show the exact least and greatest values; the running club's range gives the more accurate picture (the hiking club has a 60-year-old outlier).
   Not asked (book unclear or open): the median of 20 °C said for both the spring and the summer temperatures (the dot plots do not show it), Rami's range of 7,
   the giraffes vs exam scores comparison, the mean-or-median choice for plot D (two clusters), "Let's Chat", the hands-on activities. */
(function () {
window.CHAPTER = { id: 'mg6u7', title: 'Measures of Central Tendency and Spread', grade: 'Grade 6', track: 'Languages' };

const LV = { e: 'easy', m: 'medium', h: 'hard' };
const mm = m => (m === 'b' ? { mode: 'boss' } : typeof m === 'number' ? { mode: 'timed', seconds: m } : { mode: 'normal' });
const V = (type, m, lv, q, rest, hint, ex) => Object.assign({ type }, mm(m), { level: LV[lv], q }, rest, hint ? { hint } : {}, ex || {});
const mc = (m, lv, q, options, hint, ex) => V('mc', m, lv, q, { options, answer: 0 }, hint, ex);
const fill = (m, lv, q, options, hint, ex) => V('fill', m, lv, q, { options, answer: 0 }, hint, ex);
const tf = (m, lv, q, yes, hint, ex) => V('tf', m, lv, q, { answer: yes ? 0 : 1 }, hint, ex);
const num = (m, lv, q, answer, calc, hint, ex) => V('num', m, lv, q, { answer: String(answer), calc }, hint, ex);
const ph = (img, label) => ({ fig: 'm6Photo', pic: { img, label } });
const tb = (head, rows, w) => ({ fig: 'table6', pic: { head, rows, w } });
const dp = (n, min, max, title, xl, lab) => ({ fig: 'dot6', pic: { n, min, max, title, xl, lab } });
const SA = dp({ 3: 1, 4: 1, 5: 2, 6: 4, 7: 2, 8: 1, 9: 1 }, 0, 15, "Student A's Graph");
const SB = dp({ 3: 2, 4: 1, 5: 2, 6: 3, 7: 1, 9: 3 }, 0, 15, "Student B's Graph");
const SC = dp({ 2: 2, 4: 1, 5: 1, 6: 5, 7: 1, 8: 1, 10: 2 }, 0, 15, "Student C's Graph");
const SIB = dp({ 0: 3, 1: 7, 2: 4, 3: 2, 4: 1, 5: 1, 9: 1 }, 0, 9, 'Number of Siblings of Primary 6 Students');
const HGT = dp({ 140: 2, 146: 3, 148: 2, 150: 4, 151: 1, 152: 3, 153: 1, 155: 1, 157: 3, 158: 3, 159: 1 }, 138, 160, 'Heights in Our Class', 'Height (cm)', 2);
const SIB2 = dp({ 0: 5, 1: 6, 2: 5, 3: 2, 4: 1, 10: 1 }, 0, 11, 'Number of Siblings per Student');
const SKR = dp({ 1: 6, 2: 5, 3: 4, 4: 2, 5: 1, 6: 2, 7: 1 }, 0, 10, 'Plot A');
const SKL = dp({ 3: 1, 4: 1, 5: 2, 6: 3, 7: 3, 8: 5, 9: 5 }, 0, 10, 'Plot B');
const SYM = dp({ 1: 1, 2: 2, 3: 4, 4: 6, 5: 4, 6: 2, 7: 1 }, 0, 8, 'Plot C');
const SPR = dp({ 14: 1, 15: 1, 17: 2, 20: 1, 22: 1, 23: 2, 24: 3, 26: 2, 28: 1 }, 0, 30, 'Daily High Temperature: Spring', 'Temperature (degrees Celsius)', 2);
const SUM = dp({ 40: 1, 41: 4, 42: 2, 43: 1, 46: 1, 48: 2, 49: 2, 50: 1 }, 30, 60, 'Daily High Temperature: Summer', 'Temperature (degrees Celsius)', 2);
const PTS = dp({ 11: 1, 14: 2, 18: 3, 21: 2, 22: 2, 24: 2, 25: 2, 28: 2 }, 10, 30, 'Points Scored per Game', 'Number of Points', 2);
const RUN = dp({ 15: 2, 17: 2, 18: 1, 20: 2, 22: 3, 25: 2, 27: 3, 28: 1, 30: 1, 33: 1, 34: 2, 35: 3, 37: 1, 40: 1 }, 10, 60, 'Running Club Members by Age', 'Age of Members', 5);
const HIK = dp({ 10: 2, 12: 1, 14: 1, 15: 3, 17: 2, 20: 3, 21: 4, 23: 1, 27: 1, 30: 2, 32: 1, 33: 1, 60: 1 }, 10, 60, 'Hiking Club Members by Age', 'Age of Members', 5);
const BOXP = { fig: 'box6', pic: { five: [0, 1.5, 3.5, 4.5, 6], min: 0, max: 7, step: 1, show: false } };
const G1 = tb(['Group 1', 'Pencils'], [['Student A', '3'], ['Student B', '12'], ['Student C', '6'], ['Student D', '8'], ['Student E', '2'], ['Student F', '5']], [130, 110]);
const G2 = tb(['Group 2', 'Pencils'], [['Student G', '3'], ['Student H', '8'], ['Student I', '2'], ['Student J', '4'], ['Student K', '0'], ['Student L', '10']], [130, 110]);
const G4 = tb(['Group 4', 'Pencils'], [['Student M', '9'], ['Student N', '3'], ['Student O', '12'], ['Student P', '8'], ['Student Q', '8']], [130, 110]);
const G5 = tb(['Group 5', 'Pencils'], [['Student R', '9'], ['Student S', '2'], ['Student T', '10'], ['Student U', '5'], ['Student V', '9']], [130, 110]);
const QUIZ = tb(['Quiz', 'Score'], [['1', '18'], ['2', '15'], ['3', '17'], ['4', '20'], ['5', '18'], ['6', '19'], ['7', '18'], ['8', '16']], [110, 110]);

window.IDEAS = [
  /* ---------- Lesson 1 · Exploring the Balance of Data Sets (pages 99-101) ---------- */
  { id: 'Z48', lesson: 1, concept: 'One number for a data set',
    explain: 'A single value such as the mean or the median can summarize a data set. Class sizes 22, 19, 27, 25, 29, 21, 25: mean 168 ÷ 7 = 24, median 25: both are close.',
    variants: [
      num('n', 'e', 'Class sizes: 22, 19, 27, 25, 29, 21, 25. What is the mean number of students in a class?', 24, '(22+19+27+25+29+21+25)/7', 'Add the 7 numbers, then divide by 7.'),
      num('n', 'e', 'Class sizes: 22, 19, 27, 25, 29, 21, 25. What is the median?', 25, '25', 'Order them: 19, 21, 22, …'),
      mc('n', 'm', 'Class sizes have mean 24 and median 25. What do you notice?', ['The mean and the median are close', 'The mean is much bigger', 'They are far apart', 'The median is always the mean'], 'Compare 24 and 25.'),
      fill(15, 'e', 'A single number that summarizes a data set is called a ___ of center.', ['measure', 'range', 'graph'], 'Mean and median are such numbers.')
    ] },
  { id: 'Z49', lesson: 1, concept: 'The balance point',
    explain: 'The mean is the balance point of the data on a dot plot: the data on each side balance, like a seesaw on a triangle.',
    variants: [
      mc('n', 'e', 'One way to find the mean is to find the…', ['balance point', 'tallest stack', 'smallest value', 'title'], 'Like a seesaw.'),
      mc('n', 'm', 'What does the balance point tell you about a data set?', ['The value that balances all the data: the mean', 'The largest value', 'How many data there are', 'The most common value'], 'The data on both sides balance.', ph('m6_seesaw', 'A plank balanced on a triangle')),
      tf(12, 'e', 'The balance point of a data set is its mean.', true, 'Think of the seesaw.')
    ] },
  { id: 'Z50', lesson: 1, concept: 'Symmetric dot plots',
    explain: 'Student A\'s graph is symmetric around 6, so its balance point is 6: the dots on the left mirror the dots on the right.',
    variants: [
      num('n', 'm', 'What is the balance point of Student A\'s graph?', 6, '(3+4+10+24+14+8+9)/12', 'The graph is symmetric: find its middle.', SA),
      mc('n', 'm', 'How could Student A find the balance point?', ['Find the middle of the symmetric graph', 'Pick the largest value', 'Count the dots only', 'Use the first value'], 'Both sides are mirror images.', SA),
      num('n', 'm', 'How many first names are in Student A\'s graph?', 12, '1+1+2+4+2+1+1', 'Count every dot.', SA)
    ] },
  { id: 'Z51', lesson: 1, concept: 'Balancing an uneven plot',
    explain: 'Student B\'s graph is not symmetric. Move the dots step by step toward the center (one in, one in from the other side) until they meet, or add the values and divide by how many there are: 72 ÷ 12 = 6.',
    variants: [
      num('n', 'm', 'What is the balance point (mean) of Student B\'s graph?', 6, '(6+4+10+18+7+27)/12', 'Add all the values and divide by 12.', SB),
      mc('n', 'm', 'How is Student B\'s graph different from Student A\'s and Student C\'s?', ['It is not symmetric', 'It has no dots', 'It starts at 10', 'It is a bar graph'], 'Do the two sides mirror each other?', SB),
      num('n', 'm', 'What is the balance point (mean) of Student C\'s graph?', 6, '(4+4+5+30+7+8+20)/13', 'It is symmetric around one value.', SC)
    ] },
  { id: 'Z52', lesson: 1, concept: 'Mean and median',
    explain: 'The mean is the balance point (add, then divide). The median is the middle value of the ordered data.',
    variants: [
      num(15, 'e', 'Find the mean of 2, 4, 6', 4, '(2+4+6)/3', 'Add, then divide by 3.'),
      num(15, 'e', 'Find the mean of 5, 7, 9, 11', 8, '(5+7+9+11)/4', 'Add, then divide by 4.'),
      tf(12, 'e', 'The mean and the median of a data set are always the same.', false, 'Class sizes: 24 and 25.')
    ] },
  { id: 'Z53', lesson: 1, boss: true, concept: 'Balance point problems',
    explain: 'The total of the data = mean × number of data.',
    variants: [
      num('b', 'h', 'The mean of 4 numbers is 10. Three of them are 8, 9 and 12. What is the fourth?', 11, '4*10-8-9-12', 'The total must be 4 × 10.'),
      num('b', 'h', 'Class sizes 22, 19, 27, 25, 29, 21, 25. A new class of 32 students opens. What is the new mean?', 25, '(168+32)/8', 'The old total is 168.'),
      mc('b', 'h', 'Which data set has a balance point of 5?', ['3, 5, 7', '3, 5, 8', '1, 5, 10', '5, 6, 7'], 'Add and divide by 3.')
    ] },

  /* ---------- Lesson 2 · Interpreting Mean (pages 102-104) ---------- */
  { id: 'Z54', lesson: 2, concept: 'Calculating the mean',
    explain: 'Mean = the sum of the values ÷ the number of values. Jersey numbers 4, 11, 16, 20: 51 ÷ 4 = 12 3/4.',
    variants: [
      mc('n', 'e', 'Jersey numbers 4, 11, 16 and 20. What is the mean?', ['12 3/4', '12', '13', '51'], '4 + 11 + 16 + 20 = 51, then ÷ 4.'),
      num('n', 'e', 'Five groups made 32, 34, 36, 38 and 40 greeting cards. What is the mean?', 36, '(32+34+36+38+40)/5', 'Add, then divide by 5.', ph('m6_cards', 'Handmade greeting cards on a table')),
      num(15, 'e', 'What is the mean of 39 and 51?', 45, '(39+51)/2', 'Halfway between them.'),
      mc('n', 'm', 'How did Saeed find the mean without a dot plot?', ['He added all the values and divided by the number of values', 'He chose the largest value', 'He subtracted the smallest from the largest', 'He counted the values'], 'The shortcut.')
    ] },
  { id: 'Z55', lesson: 2, concept: 'The mean as a fair share',
    explain: 'Group 1 brought 3, 12, 6, 8, 2 and 5 pencils: 36 pencils shared by 6 students → 6 each. That fair share is the mean.',
    variants: [
      num('n', 'e', 'Group 1 shares their pencils equally. How many pencils does each student get?', 6, '(3+12+6+8+2+5)/6', 'Add all the pencils, then share by 6.', G1),
      num('n', 'e', 'How many pencils did Group 1 bring altogether?', 36, '3+12+6+8+2+5', 'Add the column.', G1),
      fill(15, 'e', 'The mean can be thought of as a fair ___.', ['share', 'range', 'mode'], 'Everyone gets the same.')
    ] },
  { id: 'Z56', lesson: 2, concept: 'When the share is not whole',
    explain: 'Group 2 brought 27 pencils for 6 students: 27 ÷ 6 = 4.5, so they cannot share all the pencils in whole pencils; the mean is 4.5.',
    variants: [
      mc('n', 'm', 'Can Group 2 share all their pencils so every student gets the same whole number?', ['No: 27 ÷ 6 = 4.5', 'Yes: 5 each', 'Yes: 4 each', 'Yes: 6 each'], 'Add the pencils first.', G2),
      mc('n', 'm', 'What is the mean number of pencils in Group 2?', ['4.5', '4', '5', '27'], '27 ÷ 6.', G2),
      mc('n', 'e', 'Group 3 had 42 pencils for 6 students. How many should each student get?', ['7 pencils', '4 pencils', '6 pencils', '42 pencils'], '42 ÷ 6.', ph('m6_pencils', 'Sharpened pencils and a sharpener'))
    ] },
  { id: 'Z57', lesson: 2, concept: 'Two strategies',
    explain: 'Student M passed the pencils out one by one; Student P added them and divided by the number of students. Both give a fair share: (9 + 3 + 12 + 8 + 8) ÷ 5 = 8.',
    variants: [
      num('n', 'm', 'Group 4 brought 9, 3, 12, 8 and 8 pencils. What is the mean?', 8, '(9+3+12+8+8)/5', 'Add, then divide by 5.', G4),
      mc('n', 'm', 'Which numerical expression models Student P\'s method for Group 4?', ['(9 + 3 + 12 + 8 + 8) ÷ 5', '9 + 3 + 12 + 8 + 8 ÷ 5', '(9 + 3 + 12 + 8 + 8) × 5', '12 − 3'], 'Use brackets for the sum.', G4),
      tf('n', 'm', 'Student M\'s one-by-one method and Student P\'s add-and-divide method give each student the same fair share.', true, 'Both share all the pencils equally.'),
      num('n', 'm', 'Use Student P\'s method for Group 5 (9, 2, 10, 5, 9). What is the mean?', 7, '(9+2+10+5+9)/5', '35 pencils for 5 students.', G5)
    ] },
  { id: 'Z58', lesson: 2, concept: 'Using the mean',
    explain: 'Sum = mean × number of values; mean = sum ÷ number of values.',
    variants: [
      num('n', 'm', 'The mean of 6 numbers is 7. What is their sum?', 42, '6*7', 'Mean × how many.'),
      num('n', 'm', '5 friends have a mean of 8 marbles each. How many marbles do they have in all?', 40, '5*8', 'Mean × number of friends.'),
      num('n', 'm', 'Find the mean of 10, 0, 5 and 9.', 6, '(10+0+5+9)/4', 'Zero is a value too.')
    ] },
  { id: 'Z59', lesson: 2, boss: true, concept: 'Fair share problems',
    explain: 'Find the total, share it, and check that the shares add back to the total.',
    variants: [
      num('b', 'h', 'Groups 4 and 5 put all their pencils together (40 and 35) and share them among their 10 students. What is the mean?', 7.5, '(40+35)/10', 'Total ÷ 10.'),
      num('b', 'h', 'After one more student joins Group 5 with 7 pencils, what is the new mean? (Group 5: 9, 2, 10, 5, 9)', 7, '(35+7)/6', 'New total 42, now 6 students.'),
      num('b', 'h', 'The mean of 3 test scores is 80. Two scores are 75 and 90. What is the third?', 75, '3*80-75-90', 'Total = 240.')
    ] },

  /* ---------- Lesson 3 · Exploring Median, Mode, and Outliers (pages 105-108) ---------- */
  { id: 'Z60', lesson: 3, concept: 'Mode, median and mean',
    explain: 'For 0, 0, 0, 1, 4, 7, 9, 11, 12, 12, 13, 15, 17, 18: mode 0 (most common), median (9 + 11) ÷ 2 = 10, mean 119 ÷ 14 = 8 1/2.',
    variants: [
      num(15, 'e', 'What is the mode of 0, 0, 0, 1, 4, 7, 9, 11, 12, 12, 13, 15, 17, 18?', 0, '0', 'The value that appears most often.'),
      num('n', 'e', 'What is the median of 0, 0, 0, 1, 4, 7, 9, 11, 12, 12, 13, 15, 17, 18?', 10, '(9+11)/2', '14 values: halfway between the 7th and the 8th.'),
      mc('n', 'm', 'The 14 values add up to 119. What is the mean?', ['8 1/2', '10', '0', '119'], '119 ÷ 14.'),
      fill(15, 'e', 'The value that appears most often in a data set is the ___.', ['mode', 'median', 'mean'], 'Most common.')
    ] },
  { id: 'Z61', lesson: 3, concept: 'Outliers',
    explain: 'An outlier is a value far away from the rest of the data, like the student with 9 siblings when most have 0 to 2.',
    variants: [
      mc(15, 'e', 'Which value is the outlier?', ['9', '1', '0', '5'], 'The dot far from the others.', SIB),
      mc('n', 'm', 'How does the outlier affect the mean of the siblings data?', ['It makes the mean much higher', 'It has no effect on the mean', 'It makes the mean lower', 'It makes the mean higher, but only a tiny bit'], 'A big value pulls the balance point toward it.', SIB),
      mc('n', 'm', 'Does the outlier change the median much?', ['No: the middle value stays almost the same', 'Yes: the median becomes 9', 'Yes: the median doubles', 'The median disappears'], 'The middle of the ordered data hardly moves.', SIB),
      mc('n', 'm', 'Which measure of center is better for data with an outlier?', ['The median', 'The mean', 'The outlier', 'The range'], 'Which one is not pulled by the outlier?')
    ] },
  { id: 'Z62', lesson: 3, concept: 'Excluding an outlier',
    explain: 'Asmaa\'s test scores: sum 4,100 for 54 scores (mean 75.9). Without the outlier: subtract it from the sum and divide by 53.',
    variants: [
      mc('n', 'm', 'Asmaa\'s 54 test scores add up to 4,100. How can she find the mean WITHOUT the outlier?', ['Subtract the outlier from 4,100 and divide by 53', 'Divide 4,100 by 54 again', 'Add the outlier and divide by 55', 'Subtract 53 from 4,100'], 'One score fewer.'),
      num('n', 'm', 'The outlier score is 25. What is the new sum of the other 53 scores?', 4075, '4100-25', 'Take the outlier away.'),
      mc('n', 'm', 'Without the low outlier, the mean of the scores will be…', ['higher than 75.9', 'lower than 75.9', 'exactly 75.9', '0'], 'A very low score pulled the mean down.')
    ] },
  { id: 'Z63', lesson: 3, concept: 'How outliers change the mean',
    explain: 'A low outlier pulls the mean down (the 140 cm heights), a high outlier pulls it up (10 siblings).',
    variants: [
      mc('n', 'm', 'Including the 140 cm outliers in "Heights in Our Class" makes the mean…', ['decrease', 'increase', 'stay the same', 'become 140'], 'They are much lower than the rest.', HGT),
      mc('n', 'm', 'Including the 10-siblings outlier makes the mean…', ['increase', 'decrease', 'stay the same', 'become 10'], 'It is much higher than the rest.', SIB2),
      tf('n', 'm', 'An outlier always makes the mean higher.', false, 'What about a very low outlier?')
    ] },
  { id: 'Z64', lesson: 3, concept: 'Mean or median?',
    explain: 'If the data are spread evenly (symmetric), the mean and median are close: use either. If the data pile up on one side with a long tail, use the median.',
    variants: [
      mc('n', 'm', 'Which measure of center is better for Plot A?', ['Median', 'Mean', 'Either'], 'The data pile up on the left with a tail on the right.', SKR),
      mc('n', 'm', 'Which measure of center is better for Plot B?', ['Median', 'Mean', 'Either'], 'The tail is on the left.', SKL),
      mc('n', 'm', 'Which measure of center is better for Plot C?', ['Either', 'Median', 'Mean'], 'The plot is symmetric.', SYM)
    ] },
  { id: 'Z65', lesson: 3, boss: true, concept: 'Outliers and measures',
    explain: 'Find the mean with and without the outlier, and compare with the median.',
    variants: [
      num('b', 'h', 'Data: 2, 3, 3, 4, 28. What is the mean?', 8, '(2+3+3+4+28)/5', 'Add, then divide by 5.'),
      num('b', 'h', 'Data: 2, 3, 3, 4, 28. What is the mean WITHOUT the outlier 28?', 3, '(2+3+3+4)/4', 'Leave 28 out.'),
      num('b', 'h', 'Data: 2, 3, 3, 4, 28. What is the median?', 3, '3', 'The middle of five values.'),
      mc('b', 'h', 'For 2, 3, 3, 4, 28, which measure describes the typical value best?', ['The median (3)', 'The mean (8)', 'The outlier (28)', 'The largest value'], 'Most values are about 3.')
    ] },

  /* ---------- Lesson 4 · Exploring The Range (pages 109-111) ---------- */
  { id: 'Z66', lesson: 4, concept: 'Finding the range',
    explain: 'Range = greatest value − least value. Spring highs 14 to 28 → 14; summer highs 40 to 50 → 10.',
    variants: [
      num('n', 'e', 'What is the range of the spring temperatures?', 14, '28-14', 'Greatest − least.', SPR),
      num('n', 'e', 'What is the range of the summer temperatures?', 10, '50-40', 'Greatest − least.', SUM),
      mc(15, 'e', 'How is the range calculated?', ['Greatest value − least value', 'Sum ÷ number of values', 'The middle value', 'The most common value'], 'It measures the spread.'),
      mc('n', 'm', 'What does a larger range tell you?', ['The data are more spread out', 'The data are all the same', 'The mean is bigger', 'There are more data'], 'Range measures spread.'),
      num('n', 'e', 'Nour\'s quiz scores are in the table. What is the range?', 5, '20-15', 'Highest 20, lowest 15.', QUIZ)
    ] },
  { id: 'Z67', lesson: 4, concept: 'Range errors',
    explain: 'Omar\'s points go from 11 to 28: range 17. Omar said 20: he used the ends of the number line (10 and 30), not the data.',
    variants: [
      num('n', 'm', 'What is the correct range of Omar\'s points?', 17, '28-11', 'Use the first and the last dot, not the ends of the line.', PTS),
      mc('n', 'm', 'Omar said the range is 20. What was his mistake?', ['He used the ends of the number line (30 − 10)', 'He added the points', 'He used the median', 'He counted the dots'], 'Where are the first and last dots?', PTS),
      num('n', 'm', 'What is the range of the number of practices shown in Ali\'s box plot?', 6, '6-0', 'From the left end to the right end.', BOXP),
      mc('n', 'm', 'Can you find the exact range from a histogram?', ['No: it shows intervals, not the exact least and greatest values', 'Yes: always', 'Yes: it is the tallest bar', 'Only with a box'], 'Histograms group the values.')
    ] },
  { id: 'Z68', lesson: 4, concept: 'When the range can mislead',
    explain: 'Running club ages 15 to 40 → range 25. Hiking club ages 10 to 60 → range 50, but most members are 10 to 33: the 60-year-old outlier makes the range misleading.',
    variants: [
      num('n', 'm', 'What is the range of the running club ages?', 25, '40-15', 'Oldest − youngest.', RUN),
      num('n', 'm', 'What is the range of the hiking club ages?', 50, '60-10', 'Oldest − youngest.', HIK),
      mc('n', 'm', 'For which club does the range give a more accurate picture of most members\' ages?', ['The running club', 'The hiking club', 'Both the same', 'Neither'], 'Does one club have an outlier?'),
      mc('n', 'm', 'Why is the hiking club\'s range misleading?', ['One member aged 60 is an outlier', 'All members are 60', 'There are too few dots', 'The ages are not numbers'], 'Look at the dot far on the right.', HIK)
    ] },
  { id: 'Z69', lesson: 4, boss: true, concept: 'Center and spread together',
    explain: 'Two data sets can have the same center but different ranges: the measures of center do not give the complete picture.',
    variants: [
      mc('b', 'h', 'Set A: 5, 10, 15. Set B: 9, 10, 11. Which statement is true?', ['Same mean, but A has a larger range', 'Same range, different means', 'Both have range 10', 'B has a larger range'], 'Find both means and both ranges.'),
      num('b', 'h', 'The range of a data set is 12 and its least value is 7. What is its greatest value?', 19, '7+12', 'Greatest = least + range.'),
      mc('b', 'h', 'Two weeks of temperatures have the same median. Can you conclude the weather was the same?', ['No: the ranges can be different', 'Yes, always', 'Yes, if the median is 20', 'Only in summer'], 'Center is not spread.', ph('m6_thermo', 'An outdoor thermometer')),
      num('b', 'h', 'Omar scores 30 points in his next game. What is the new range of his points? (11 to 28 before)', 19, '30-11', 'The greatest value changes.', PTS)
    ] }
];
})();
