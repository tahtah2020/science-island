/* Math · Grade 6 · Unit 6 "Data Distributions" · Languages track (English), first term 2026/2027
   Source: the English school book (Primary 6, Math Term 1), Unit 6 (book pages 80-96), sent by the owner on 30 Nov 2026, concept 6.1 "Applications on Collecting and Representing Data".
   Lessons: 1 Data and Statistical Questions (p81-84) · 2 Exploring the Histogram (p85-87) · 3 Representing Data Using Histograms (p88-89) ·
            4 Exploring Box Plot (p90-93) · 5 Applications on Data Representations (p94-96).
   Idea ids: Z22-Z47 (letter Z goes on from unit 5; every other letter of this grade's English files is taken). Boss: Z27, Z32, Z36, Z42, Z47.
   Graphs are drawn again in code (math/g6_art.js dot6, bars6, box6, table6) from the book's values; where a printed dot plot is hard to count, the drawn one is
   the source of the answers (time capsule siblings 0:4 1:6 2:4 3:2 4:1 10:1 = 18 students, like the other time-capsule data of 18 students; movies seen 0:4 1:6 2:5 3:2 5:1 9:1 = 19).
   Worked answers (the book prints none; `num` carries `calc`):
   - Lesson 1: plane yes 15, no 3 (18); record players 13 and 5; lunches 3, 6, 4, 2, 2, 1 (18); TV shows game 6, variety 4, sports 3, comedies 5.
     A statistical question "produces lots of different possible answers" (B). Numerical: letters in names, people in families, test scores, pets; categorical: colours, movies, eye colour, TV shows.
   - Lesson 2: dot plots: titles, data above a number line, every value a dot, the line labelled with units (A B D F true; C E G H false). Histograms: title and labels,
     data grouped into intervals, bars touch, no gaps or overlaps (A C D F true; B E false). Favorite cinema 8, 15, 4; hours watching 75, 100, 50, 125, 150, 25.
   - Lesson 3: arm spans of 29 students; intervals of 10 cm: 125-134 → 5, 135-144 → 8, 145-154 → 9, 155-164 → 6, 165-174 → 1; arm spans from 127 to 166 cm, so the oak (182.9 cm) is too big.
   - Lesson 4: math hours 0 1 2 2 3 4 4 5 6 7 7 8 8 9 → median 4.5; medians 3, 3, 2; Ayman's points 0 1 2 2 5 6 6 7 10 12 → median 5.5 (not 3.5);
     box example 0 0 1 4 7 9 11 12 12 13 15 17 18 → min 0, Q1 2.5, median 11, Q3 14, max 18; the five labels A min, B lower quartile, C median, D upper quartile, E max;
     "In Conclusion": B and D are true (E is left out: Q1 does separate the first and second quarters, so its intended answer is unclear).
   - Lesson 5: songs histogram 4, 6, 19, 8, 2, 1 = 40 students; it answers A, B, C, F (not D exactly 120, not E the greatest); exactly 150 → dot plot,
     median → box plot, 90-119 → histogram; a typical value → box plot (median); the minutes table: least 0, greatest 240.
   Not asked: writing your own questions or data, the Venn diagram, drawing graphs, the hands-on activities, "Let's Chat". */
(function () {
window.CHAPTER = { id: 'mg6u6', title: 'Data Distributions', grade: 'Grade 6', track: 'Languages' };

const LV = { e: 'easy', m: 'medium', h: 'hard' };
const mm = m => (m === 'b' ? { mode: 'boss' } : typeof m === 'number' ? { mode: 'timed', seconds: m } : { mode: 'normal' });
const V = (type, m, lv, q, rest, hint, ex) => Object.assign({ type }, mm(m), { level: LV[lv], q }, rest, hint ? { hint } : {}, ex || {});
const mc = (m, lv, q, options, hint, ex) => V('mc', m, lv, q, { options, answer: 0 }, hint, ex);
const fill = (m, lv, q, options, hint, ex) => V('fill', m, lv, q, { options, answer: 0 }, hint, ex);
const tf = (m, lv, q, yes, hint, ex) => V('tf', m, lv, q, { answer: yes ? 0 : 1 }, hint, ex);
const num = (m, lv, q, answer, calc, hint, ex) => V('num', m, lv, q, { answer: String(answer), calc }, hint, ex);
const multi = (m, lv, q, options, answer, hint, ex) => V('multi', m, lv, q, { options, answer }, hint, ex);
const table = (m, lv, q, cols, items, answer, hint, ex) => Object.assign(V('table', m, lv, q, { poc: 'Question', cols, items, answer }, hint), ex || {});
const match = (m, lv, q, left, right, answer, hint, ex) => Object.assign(V('match', m, lv, q, { left, right, answer }, hint), ex || {});
const ph = (img, label) => ({ fig: 'm6Photo', pic: { img, label } });
const tb = (head, rows, w) => ({ fig: 'table6', pic: { head, rows, w } });
const SIB = { fig: 'dot6', pic: { min: 0, max: 11, n: { 0: 4, 1: 6, 2: 4, 3: 2, 4: 1, 10: 1 }, title: 'Number of Siblings per Student', xl: 'Number of Siblings' } };
const MOV = { fig: 'dot6', pic: { min: 0, max: 10, n: { 0: 4, 1: 6, 2: 5, 3: 2, 5: 1, 9: 1 }, title: 'Movies Seen at the Theater Last Month', xl: 'Number of Movies' } };
const LUN = { fig: 'bars6', pic: { cats: ['0', '1', '2', '3', '4', '5'], vals: [3, 6, 4, 2, 2, 1], ymax: 8, step: 1, title: 'Lunches Bought per Week', xl: 'Number of Lunches Bought', yl: 'Number of Students' } };
const TVS = { fig: 'bars6', pic: { cats: ['Game', 'Variety', 'Sports', 'Comedies'], vals: [6, 4, 3, 5], ymax: 8, step: 1, title: 'Favorite TV Shows', xl: 'TV Shows', yl: 'Number of Students' } };
const CIN = { fig: 'bars6', pic: { cats: ['West', 'Central', 'East'], vals: [8, 15, 4], ymax: 25, step: 5, title: 'Favorite Cinema', xl: 'Cinema', yl: 'Number of Students' } };
const HRS = { fig: 'bars6', pic: { hist: true, cats: ['0-1', '2-3', '4-5', '6-7', '8-9', '10-11'], vals: [75, 100, 50, 125, 150, 25], ymax: 200, step: 50, title: 'Hours Spent Watching Movies This Month', xl: 'Hours', yl: 'Number of People' } };
const LEN = { fig: 'bars6', pic: { hist: true, cats: ['0-29', '30-59', '60-89', '90-119', '120-149', '150-179', '180-209'], vals: [2, 0, 2, 4, 10, 8, 1], ymax: 12, step: 2, title: 'Length of Movies', xl: 'Minutes', yl: 'Number of Movies' } };
const SONGS = { fig: 'bars6', pic: { hist: true, cats: ['0-29', '30-59', '60-89', '90-119', '120-149', '150-179', '180-209', '210-239'], vals: [0, 0, 4, 6, 19, 8, 2, 1], ymax: 20, step: 4, title: 'Histogram: Songs on Music Devices', xl: 'Number of Songs', yl: 'Number of Students' } };
const ARM = tb(['Span (cm)', 'Frequency', 'Span (cm)', 'Frequency'], [['127', '2', '147', '2'], ['132', '3', '149', '2'], ['135', '1', '152', '3'], ['138', '1', '153', '2'], ['141', '1', '157', '2'], ['142', '2', '158', '3'], ['143', '1', '160', '1'], ['144', '2', '166', '1']], [80, 75, 80, 75]);
const ARMH = { fig: 'bars6', pic: { hist: true, cats: ['125-134', '135-144', '145-154', '155-164', '165-174'], vals: [5, 8, 9, 6, 1], ymax: 10, step: 2, title: 'Arm Spans', xl: 'Arm Span (cm)', yl: 'Number of Students' } };
const BOX = (show, tags) => ({ fig: 'box6', pic: { five: [0, 2.5, 11, 14, 18], min: 0, max: 20, step: 2, show, tags } });
const BOX5 = { fig: 'box6', pic: { five: [3, 7, 8, 19, 28], min: 0, max: 28, step: 2, show: false, tags: ['A', 'B', 'C', 'D', 'E'], tagdx: [0, -12, 12, 0, 0] } };
const MINS = tb([], [['120','15','45','30','60','90','0','125','30','240'],['75','45','80','10','20','35','45','90','100','115'],['75','40','70','100','120','120','150','15','0','20'],['5','120','45','80','10','45','50','100','15','0'],['20','35','120','150','30','60','90','20','35','40']], Array(10).fill(33));
const SBOX = { fig: 'box6', pic: { five: [65, 118, 130, 148, 230], min: 50, max: 250, step: 20, show: false } };

window.IDEAS = [
  /* ---------- Lesson 1 · Data and Statistical Questions (pages 81-84) ---------- */
  { id: 'Z22', lesson: 1, concept: 'Reading the time capsule',
    explain: 'The time capsule holds data about a class of 18 students: siblings (dot plot), flying in a plane (15 yes, 3 no), lunches bought per week (bar graph), record players (13 have, 5 do not) and favorite TV shows.',
    variants: [
      num('n', 'e', 'How many students have exactly 1 sibling?', 6, '6', 'Count the dots above 1.', SIB),
      mc('n', 'e', 'What is the most common number of siblings?', ['1', '0', '2', '10'], 'The tallest column of dots.', SIB),
      num('n', 'e', 'The notebook says: "Did you ever fly in a plane? Yes: 15, No: 3". How many students answered?', 18, '15+3', 'Add yes and no.', ph('m6_capsule', 'An open time capsule')),
      num('n', 'e', 'How many students buy 1 lunch per week?', 6, '6', 'Read the height of the bar above 1.', LUN),
      mc('n', 'e', 'Which TV show is the favorite of the most students?', ['Game Shows', 'Comedies', 'Variety Shows', 'Sports'], 'The tallest bar.', TVS),
      num('n', 'm', 'How many students chose Comedies or Sports?', 8, '5+3', 'Add the two bars.', TVS)
    ] },
  { id: 'Z23', lesson: 1, concept: 'Statistical questions',
    explain: 'A statistical question produces lots of different possible answers (data that vary): "What are the students\' favorite colors?" A question with one answer is not statistical: "What is the name of your school?"',
    variants: [
      mc('n', 'e', 'Which description most completely defines a statistical question?', ['A question that produces lots of different possible answers', 'A question with exactly three possible answers', 'A question that produces a single non-numerical answer', 'A question that can be answered with "yes" or "no"'], 'Statistics needs data that vary.'),
      mc(15, 'e', 'Which is a statistical question?', ['What are the students\' favorite colors?', 'Asking one friend: "Do you like the color red?"', 'What is the name of your school?', 'How many students are in the class?'], 'Will different students give different answers?'),
      mc(15, 'e', 'Which is NOT a statistical question?', ['How many books did you read this past year?', 'How many books do the students in the class read per year?', 'How many emails do the students in the class write per week?', 'How many people do each of the students have in their families?'], 'Only one answer: yours.'),
      table('n', 'm', 'Sort the questions.', ['Statistical', 'Not statistical'], ['What are the students\' favorite colors?', 'Asking one friend: "Do you like the color red?"', 'How many emails do the students in the class write per week?', 'What is the name of your school?'], [0, 1, 0, 1], 'Many different answers, or one?'),
      tf(12, 'e', '"How many students are in the class?" is a statistical question.', false, 'It has one answer.')
    ] },
  { id: 'Z24', lesson: 1, concept: 'Numerical and categorical data',
    explain: 'Numerical data are numbers that are counted or measured (letters in names, pets, test scores). Categorical data are groups or names (colors, types of movies, eye color, TV shows).',
    variants: [
      table('n', 'm', 'Will each question give numerical or categorical data?', ['Numerical', 'Categorical'], ['How many letters do the students have in their first names?', 'What are the favorite colors of students in your class?', 'How many pets do the students in your class have?', 'What color eyes do students in your class have?', 'What are the scores on all of your math tests this marking period?', 'What TV shows do students in your class like?'], [0, 1, 0, 1, 0, 1], 'Is the answer a number or a name?'),
      mc(15, 'e', '"What types of movies do students in your class like best?" gives…', ['categorical data', 'numerical data', 'no data', 'one answer'], 'The answers are kinds of movies.'),
      mc(15, 'e', '"How many people do the students in the class have in their families?" gives…', ['numerical data', 'categorical data', 'no data', 'one answer'], 'The answers are numbers.'),
      mc('n', 'm', 'Which time capsule data are categorical?', ['Favorite TV shows', 'Number of siblings', 'Lunches bought per week', 'Number of pets'], 'Names of groups, not numbers.', TVS)
    ] },
  { id: 'Z25', lesson: 1, concept: 'How the question changes the data',
    explain: '"Do you have siblings?" gives yes or no. "How many siblings do you have?" gives numbers that vary: richer data.',
    variants: [
      mc('n', 'm', 'Which question gives richer data?', ['How many siblings do you have?', 'Do you have siblings?', 'Are you a student?', 'Is your name Diaa?'], 'Which one has many possible answers?'),
      mc('n', 'm', '"Do you have siblings?" gives which kind of answers?', ['Only yes or no', 'Many different numbers', 'Names of siblings', 'Colors'], 'Two possible answers.'),
      num('n', 'm', 'How many students have NO siblings?', 4, '4', 'Count the dots above 0.', SIB)
    ] },
  { id: 'Z26', lesson: 1, concept: 'Tally marks and totals',
    explain: 'Each group of tally marks is 5. "Students who have record players: HHT HHT III" = 13; "do not have: HHT" = 5.',
    variants: [
      num('n', 'e', 'The tally for "students who have record players" has two bundles of 5 marks and 3 single marks. How many students have record players?', 13, '5+5+3', 'Each bundle is 5.'),
      num('n', 'm', '13 students have record players and 5 do not. How many students answered?', 18, '13+5', 'Add both groups.'),
      num('n', 'm', 'How many students are shown in the lunches graph?', 18, '3+6+4+2+2+1', 'Add the heights of all the bars.', LUN)
    ] },
  { id: 'Z27', lesson: 1, boss: true, concept: 'Data from the time capsule',
    explain: 'Read each display carefully, then add or compare.',
    variants: [
      num('b', 'h', 'How many students buy 3 or more lunches per week?', 5, '2+2+1', 'Add the bars for 3, 4 and 5.', LUN),
      num('b', 'h', 'How many students have 2 or more siblings?', 8, '4+2+1+1', 'Count the dots from 2 to 10.', SIB),
      mc('b', 'h', 'Which value is far from the rest of the siblings data?', ['10', '4', '0', '1'], 'Look for a dot standing alone.', SIB),
      num('b', 'h', 'How many more students like Game Shows than Sports?', 3, '6-3', 'Subtract the bars.', TVS)
    ] },

  /* ---------- Lesson 2 · Exploring the Histogram (pages 85-87) ---------- */
  { id: 'Z28', lesson: 2, concept: 'Analyzing a dot plot',
    explain: 'Every person is one dot. Count all the dots to find how many people were surveyed: 4 + 6 + 5 + 2 + 1 + 1 = 19.',
    variants: [
      num('n', 'e', 'How many people were surveyed?', 19, '4+6+5+2+1+1', 'Count every dot.', MOV),
      mc('n', 'e', 'How many movies did most people see last month?', ['1', '0', '2', '9'], 'The tallest stack.', MOV),
      num('n', 'm', 'How many people saw 3 or more movies?', 4, '2+1+1', 'Count the dots from 3 up.', MOV),
      mc('n', 'm', 'Which statistical question could Amira have asked to make this dot plot?', ['How many movies did each person see at the theater last month?', 'What is the name of the cinema?', 'Do you like movies?', 'How many cinemas are in Cairo?'], 'It must give many different numbers.', ph('m6_cinema', 'Inside a movie theater'))
    ] },
  { id: 'Z29', lesson: 2, concept: 'Characteristics of dot plots',
    explain: 'Dot plots have titles, the data are above a number line, every piece of data is a dot, and the number line is labelled with the units. They do not need exactly 20 data, they need not start at 0, and you count the dots (not add their values) to find the number of observations.',
    variants: [
      multi('n', 'm', 'Choose ALL the characteristics common to all dot plots.', ['Dot plots should have titles.', 'Data are graphed above a number line.', 'Each piece of data is represented by a dot.', 'The number line is labelled with the units of the data.', 'They have exactly 20 pieces of data.', 'The number line should start at 0.'], [0, 1, 2, 3], 'Think of what every dot plot needs.'),
      tf(12, 'e', 'The number lines in dot plots should always start at 0.', false, 'A dot plot of heights may start at 120.'),
      tf('n', 'm', 'You find the number of observations by adding the numbers that the dots stand for.', false, 'Count the dots.'),
      tf(12, 'e', 'Each piece of data can be seen on a dot plot.', true, 'One dot each.')
    ] },
  { id: 'Z30', lesson: 2, concept: 'Bar graphs',
    explain: 'A bar graph shows categories (cinemas, actors) with separate bars and gaps between them.',
    variants: [
      num('n', 'e', 'How many students chose Central Cinema?', 15, '15', 'Read the top of the Central bar.', CIN),
      num('n', 'm', 'How many students were asked about their favorite cinema?', 27, '8+15+4', 'Add the three bars.', CIN),
      mc('n', 'e', 'Which cinema did the fewest students choose?', ['East', 'West', 'Central', 'All the same'], 'The shortest bar.', CIN),
      mc(15, 'e', 'The bars of a bar graph show…', ['categories, with gaps between the bars', 'intervals of numbers, touching', 'single dots', 'a box'], 'Cinema names are categories.')
    ] },
  { id: 'Z31', lesson: 2, concept: 'Histograms',
    explain: 'A histogram shows numerical data grouped into equal intervals (0-1, 2-3, …); the bars touch, with no gaps or overlaps in the values. It does not show single data points.',
    variants: [
      multi('n', 'm', 'Choose ALL the characteristics common to all histograms.', ['A title, and each axis labelled', 'Data grouped into intervals', 'The bars touch', 'No gaps or overlaps in the intervals', 'They show individual data points', 'The intervals can be different sizes'], [0, 1, 2, 3], 'What is special about the bars and the intervals?'),
      mc('n', 'e', 'Which interval has the most people?', ['8-9 hours', '6-7 hours', '2-3 hours', '10-11 hours'], 'The tallest bar.', HRS),
      num('n', 'm', 'How many people watched movies for 6 to 7 hours this month?', 125, '125', 'Read the 6-7 bar.', HRS),
      num('n', 'm', 'How many movies are from 120 to 149 minutes long?', 10, '10', 'Read the 120-149 bar.', LEN),
      mc('n', 'm', 'Why did Amira\'s class use a histogram for the hours spent watching movies?', ['The data are numbers that can be grouped into intervals', 'The data are names of movies', 'There are only three answers', 'Histograms have gaps between bars'], 'Hours are numerical data.'),
      tf(12, 'e', 'The bars of a histogram touch each other.', true, 'The intervals follow each other with no gaps.')
    ] },
  { id: 'Z32', lesson: 2, boss: true, concept: 'Comparing displays',
    explain: 'Bar graph: categories, gaps. Histogram: intervals of numbers, bars touching. Dot plot: every value shown.',
    variants: [
      num('b', 'h', 'How many observations does the "Length of Movies" histogram show?', 27, '2+0+2+4+10+8+1', 'Add all the bars.', LEN),
      num('b', 'h', 'How many people watched movies for 4 hours or more this month?', 350, '50+125+150+25', 'Add the bars from 4-5 up.', HRS),
      mc('b', 'h', 'Which is true for histograms but NOT for bar graphs?', ['The bars touch and show intervals of numbers', 'The bars have heights', 'There is a title', 'There are labels on the axes'], 'Look at the gaps.'),
      mc('b', 'h', 'Which interval has NO movies?', ['30-59', '0-29', '60-89', '180-209'], 'Look for an empty interval.', LEN)
    ] },

  /* ---------- Lesson 3 · Representing Data Using Histograms (pages 88-89) ---------- */
  { id: 'Z33', lesson: 3, concept: 'The arm span frequency table',
    explain: 'The frequency tells how many students have each arm span. Adding all the frequencies gives 29 students; the arm spans go from 127 cm to 166 cm.',
    variants: [
      num('n', 'e', 'How many students have an arm span of 152 cm?', 3, '3', 'Find 152 in the table.', ARM),
      num('n', 'm', 'How many students were measured?', 29, '2+3+1+1+1+2+1+2+2+2+3+2+2+3+1+1', 'Add all the frequencies.', ARM),
      num('n', 'm', 'What is the difference between the longest and the shortest arm span, in cm?', 39, '166-127', 'Longest − shortest.', ARM),
      mc(15, 'e', 'In a frequency table, the frequency is…', ['how many times a value appears', 'the biggest value', 'the size of the interval', 'the title'], 'How often.')
    ] },
  { id: 'Z34', lesson: 3, concept: 'Choosing intervals',
    explain: 'Choose equal intervals that cover all the data, e.g. 10 cm: 125-134, 135-144, 145-154, 155-164, 165-174.',
    variants: [
      num('n', 'm', 'Using intervals of 10 cm, how many students have an arm span from 135 to 144 cm?', 8, '1+1+1+2+1+2', 'Add 135, 138, 141, 142, 143 and 144.', ARM),
      num('n', 'm', 'Using intervals of 10 cm, how many students have an arm span from 145 to 154 cm?', 9, '2+2+3+2', 'Add 147, 149, 152 and 153.', ARM),
      mc('n', 'm', 'Which set of intervals makes sense for the arm spans (127 to 166 cm)?', ['125-134, 135-144, 145-154, 155-164, 165-174', '0-50, 51-100, 101-150', '127-130, 131-160, 161-166', '125-140, 130-150, 160-170'], 'Equal sizes, no gaps, no overlaps.'),
      mc('n', 'm', 'Which interval has the most students?', ['145-154', '135-144', '125-134', '155-164'], 'The tallest bar.', ARMH)
    ] },
  { id: 'Z35', lesson: 3, concept: 'Measuring trees',
    explain: 'The students\' arm spans go from 127 cm to 166 cm, so they can measure the maple (127 cm), the sassafras (137.2 cm) and the ash (148.6 cm), and the dogwood (91.4 cm) is smaller than every arm span; the oak (182.9 cm) is too big for any student.',
    variants: [
      mc('n', 'm', 'Tree circumferences: maple 127 cm, oak 182.9 cm, dogwood 91.4 cm, sassafras 137.2 cm, ash 148.6 cm. Which tree is too big for every student\'s arm span?', ['Oak', 'Maple', 'Ash', 'Sassafras'], 'The longest arm span is 166 cm.', ph('m6_tree', 'A tree trunk with a measuring tape')),
      tf('n', 'm', 'A student with a 152 cm arm span can reach around the ash tree (148.6 cm).', true, 'Compare 152 and 148.6.'),
      num('n', 'm', 'How many students have an arm span of 150 cm or more?', 12, '3+2+2+3+1+1', 'Add the frequencies from 152 up.', ARM)
    ] },
  { id: 'Z36', lesson: 3, boss: true, concept: 'Reading the histogram you made',
    explain: 'Each bar of the histogram is the total of the frequencies in its interval.',
    variants: [
      num('b', 'h', 'How many students have an arm span less than 145 cm?', 13, '5+8', 'Add the first two bars.', ARMH),
      num('b', 'h', 'How many students have an arm span from 155 to 174 cm?', 7, '6+1', 'Add the last two bars.', ARMH),
      mc('b', 'h', 'Which interval of the arm-span histogram includes the arm span 158 cm?', ['155-164', '145-154', '165-174', '150-159'], 'Find the interval whose numbers include 158.', ARMH),
      num('b', 'h', 'How many students are in the two tallest bars together?', 17, '8+9', 'Find the two tallest bars.', ARMH)
    ] },

  /* ---------- Lesson 4 · Exploring Box Plot (pages 90-93) ---------- */
  { id: 'Z37', lesson: 4, concept: 'The median',
    explain: 'Order the data from least to greatest; the middle value is the median. With an even number of data, the median is halfway between the two middle values.',
    variants: [
      num(15, 'e', 'Find the median of 1, 2, 3, 5, 7', 3, '3', 'The middle of five numbers.'),
      num(15, 'e', 'Find the median of 1, 2, 3, 3, 5, 7', 3, '(3+3)/2', 'Halfway between the two middle numbers.'),
      num(15, 'e', 'Find the median of 1, 2, 2, 3, 5, 7', 2.5, '(2+3)/2', 'Halfway between 2 and 3.'),
      fill(15, 'e', 'When data are ordered from least to greatest, the middle value is the ___.', ['median', 'range', 'maximum'], 'In the middle.'),
      num('n', 'm', 'Hours of independent math work: 7, 3, 8, 7, 9, 8, 2, 4, 5, 0, 2, 1, 6, 4. What is the median?', 4.5, '(4+5)/2', 'Order the 14 numbers first.')
    ] },
  { id: 'Z38', lesson: 4, concept: 'Is Ayman correct?',
    explain: 'Points: 1, 12, 6, 6, 5, 2, 0, 10, 7, 2 → ordered 0, 1, 2, 2, 5, 6, 6, 7, 10, 12 → median (5 + 6) ÷ 2 = 5.5. Ayman said 3.5: he did not order the data first.',
    variants: [
      tf('n', 'm', 'Each player\'s points: 1, 12, 6, 6, 5, 2, 0, 10, 7, 2. Ayman says the median is 3.5. Is he correct?', false, 'Order the data first.', ph('m6_hoop', 'A basketball court')),
      num('n', 'm', 'Each player\'s points: 1, 12, 6, 6, 5, 2, 0, 10, 7, 2. What is the median?', 5.5, '(5+6)/2', 'Ordered: 0, 1, 2, 2, 5, 6, …'),
      mc('n', 'm', 'What was Ayman\'s mistake?', ['He did not order the data from least to greatest', 'He added all the points', 'He used the largest value', 'He counted the players'], 'The median is the middle of ORDERED data.')
    ] },
  { id: 'Z39', lesson: 4, concept: 'Reading a box plot',
    explain: 'Box plot of 0, 1, 7, 4, 18, 12, 0, 9, 12, 11, 13, 17, 15: minimum 0, lower quartile 2.5, median 11, upper quartile 14, maximum 18.',
    variants: [
      num('n', 'e', 'What is the minimum?', 0, '0', 'The left end.', BOX(true)),
      num('n', 'e', 'What is the maximum?', 18, '18', 'The right end.', BOX(true)),
      num('n', 'e', 'What is the median?', 11, '11', 'The line inside the box.', BOX(true)),
      mc('n', 'm', 'Which feature of a box plot shows the median?', ['The line inside the box', 'The left end of the box', 'The whisker on the right', 'The length of the box'], 'It divides the box.', BOX(false)),
      mc('n', 'm', 'What does the box in the middle of a box plot represent?', ['The middle half of the data', 'All the data', 'Only the median', 'The smallest quarter of the data'], 'From Q1 to Q3.', BOX(false)),
      mc('n', 'm', 'What does each whisker represent?', ['A quarter of the data (from the minimum to Q1, or from Q3 to the maximum)', 'Half of the data', 'The median', 'The outliers only'], 'From an end of the box to an end of the data.', BOX(false))
    ] },
  { id: 'Z40', lesson: 4, concept: 'The 5-number summary',
    explain: 'Minimum, lower quartile (Q1), median, upper quartile (Q3), maximum.',
    variants: [
      match('n', 'm', 'Match each letter to its term.', ['A', 'B', 'C', 'D', 'E'], ['Minimum', 'Lower Quartile', 'Median', 'Upper Quartile', 'Maximum'], [0, 1, 2, 3, 4], 'From left to right.', BOX5),
      mc(15, 'e', 'What is point B?', ['Lower Quartile', 'Minimum', 'Median', 'Upper Quartile'], 'The left side of the box.', BOX5),
      mc(15, 'e', 'What is point D?', ['Upper Quartile', 'Maximum', 'Median', 'Lower Quartile'], 'The right side of the box.', BOX5),
      num('n', 'm', 'In the example 0, 0, 1, 4, 7, 9, 11, 12, 12, 13, 15, 17, 18, what is the lower quartile?', 2.5, '(1+4)/2', 'The median of the lower half: 0, 0, 1, 4, 7, 9.')
    ] },
  { id: 'Z41', lesson: 4, concept: 'What a box plot shows',
    explain: 'The box shows where half of the data is located. The upper quartile separates the lowest three quarters from the highest quarter. A box plot does not show how many data points there are.',
    variants: [
      multi('n', 'm', 'Choose ALL the true statements.', ['The box on a box plot shows where half of the data is located.', 'The upper quartile separates the lowest 3 quarters of the data from the highest quarter.', 'A box plot allows you to see how many data points you have.', 'The lower quartile shows where the lower half of the data is located.'], [0, 1], 'Each part of a box plot holds a quarter of the data.'),
      tf(12, 'e', 'A box plot shows how many data points there are.', false, 'You see only five numbers.'),
      num('n', 'm', 'Q1 = 2.5 and Q3 = 14. How long is the box?', 11.5, '14-2.5', 'Q3 − Q1.', BOX(true))
    ] },
  { id: 'Z42', lesson: 4, boss: true, concept: 'Building a 5-number summary',
    explain: 'Order the data, find the median, then the median of each half.',
    variants: [
      num('b', 'h', 'Data: 2, 4, 5, 7, 8, 10, 11. What is the median?', 7, '7', 'The 4th of 7 numbers.'),
      num('b', 'h', 'Data: 2, 4, 5, 7, 8, 10, 11. What is the upper quartile (the median of 8, 10, 11)?', 10, '10', 'The middle of the upper half.'),
      num('b', 'h', 'Data: 3, 9, 1, 6, 4, 8. What is the median?', 5, '(4+6)/2', 'Order: 1, 3, 4, 6, 8, 9.'),
      num('b', 'h', 'Hours of math work: 0, 1, 2, 2, 3, 4, 4, 5, 6, 7, 7, 8, 8, 9. What is the lower quartile (the median of 0, 1, 2, 2, 3, 4, 4)?', 2, '2', 'The 4th of 7 numbers.')
    ] },

  /* ---------- Lesson 5 · Applications on Data Representations (pages 94-96) ---------- */
  { id: 'Z43', lesson: 5, concept: 'Reading the songs histogram',
    explain: 'Songs on music devices: 60-89 → 4, 90-119 → 6, 120-149 → 19, 150-179 → 8, 180-209 → 2, 210-239 → 1: 40 students.',
    variants: [
      mc('n', 'e', 'What is the most common interval for the number of songs?', ['120-149', '150-179', '90-119', '60-89'], 'The tallest bar.', SONGS),
      num('n', 'm', 'How many students are represented in the data?', 40, '4+6+19+8+2+1', 'Add all the bars.', SONGS),
      num('n', 'm', 'How many students had 180 songs or more?', 3, '2+1', 'Add the bars from 180-209.', SONGS),
      num('n', 'm', 'How many students had from 90 to 179 songs?', 33, '6+19+8', 'Add three bars.', SONGS),
      mc('n', 'm', 'Which question CANNOT be answered with the histogram?', ['How many students had exactly 120 songs?', 'What is the most common interval?', 'How many students are in the data?', 'How many students had 180 songs or more?'], 'A histogram groups values.', ph('m6_music', 'A phone with headphones'))
    ] },
  { id: 'Z44', lesson: 5, concept: 'Choosing a graph',
    explain: 'Exact values → dot plot. The median → box plot. How many in an interval → histogram.',
    variants: [
      match('n', 'm', 'Match each question to the graph that answers it best.', ['How many students have exactly 150 songs?', 'What is the median number of songs?', 'How many students had from 90 to 119 songs?'], ['dot plot', 'box plot', 'histogram'], [0, 1, 2], 'Single values, five numbers, or intervals?'),
      mc(15, 'e', 'Which graph shows every individual data value?', ['Dot plot', 'Histogram', 'Box plot', 'None'], 'One dot each.'),
      mc(15, 'e', 'Which graph shows the median directly?', ['Box plot', 'Histogram', 'Dot plot', 'Bar graph'], 'The line inside the box.', SBOX),
      mc('n', 'm', 'Which graph is best for hundreds of observations?', ['Histogram', 'Dot plot', 'A list of numbers', 'A tally chart'], 'Too many dots to draw.'),
      mc('n', 'm', 'Which graph best shows clusters and gaps in the data?', ['Dot plot', 'Box plot', 'Bar graph of categories', 'A title'], 'You see every value and the empty places.')
    ] },
  { id: 'Z45', lesson: 5, concept: 'A typical value',
    explain: 'To find a typical number of minutes, use a box plot: its median is the typical value.',
    variants: [
      mc('n', 'm', 'You want a typical number of minutes that students spent listening to music. Which graph would you use?', ['Box plot (it shows the median)', 'Bar graph', 'A title only', 'A pie of colors'], 'The typical value is the middle.', ph('m6_music', 'A phone with headphones')),
      mc('n', 'e', 'Minutes students spent listening to music per week: what is the least value in the table?', ['0', '5', '10', '15'], 'Look for the smallest number in the table.', MINS),
      mc('n', 'e', 'Minutes students spent listening to music per week: what is the greatest value in the table?', ['240', '150', '125', '120'], 'Look for the biggest number in the table.', MINS)
    ] },
  { id: 'Z46', lesson: 5, concept: 'Box plot of the songs',
    explain: 'The songs box plot shows the minimum (65), the box (about 118 to 148) and the median (about 130), and a long whisker to the maximum (230).',
    variants: [
      mc('n', 'm', 'In the songs box plot, the right whisker is very long. What does it tell you?', ['A few students had many more songs than the rest', 'Most students had 230 songs', 'Nobody had more than 150 songs', 'The median is 230'], 'A whisker holds a quarter of the data.', SBOX),
      mc('n', 'm', 'Which can you read from the box plot but NOT from the histogram?', ['The median', 'The most common interval', 'How many students had 180 songs or more', 'How many students there are'], 'The line inside the box.', SBOX),
      tf('n', 'm', 'You can find the number of students from the box plot.', false, 'A box plot shows only five numbers.', SBOX)
    ] },
  { id: 'Z47', lesson: 5, boss: true, concept: 'Choosing and using displays',
    explain: 'Each display answers some questions and not others; choose the one that fits the question.',
    variants: [
      num('b', 'h', 'From the songs histogram: how many students had fewer than 120 songs?', 10, '4+6', 'Add the bars before 120-149.', SONGS),
      mc('b', 'h', 'Which question can ONLY the dot plot answer (not the histogram or the box plot)?', ['How many students had exactly 170 songs?', 'What is the median?', 'What is the most common interval?', 'What is the maximum?'], 'Exact values appear only as dots.'),
      mc('b', 'h', 'Which question could be answered using the histogram?', ['How many students had from 150 to 179 songs?', 'What was the greatest number of songs a student had?', 'How many students had exactly 120 songs?', 'What is the median number of songs?'], 'Histograms answer questions about intervals.', SONGS),
      num('b', 'h', 'What fraction of the 40 students had from 120 to 149 songs? Write it as a decimal.', 0.475, '19/40', '19 out of 40.', SONGS)
    ] }
];
})();
