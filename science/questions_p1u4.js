/* Prep 1 Science (Languages) · Unit 4 The (Earth - Sun - Moon) System
   Written 12 Dec 2026 from the Languages book "Science, Prep 1, first term" (pages 79-93), checked page by page against it.
   It follows the Arabic file idea by idea (same ids, types and answers), so the two tracks stay in step.
   The facts used here are the same in both books: Table (1) of the planets, 24 hours, 23.5°, 365¼ days, the dates of the equinoxes and solstices,
   Table (2) of sunrise and sunset, the crops, 29.5 days, the days of the Moon phases, once or twice a year, 5°, Columbus 1504.
   Lessons: 1 The Earth and the Solar System (pp. 80-87) · 2 Lunar Eclipse (pp. 88-93).
   Ideas: S = lesson 1, O = lesson 2, W = bonus (integration with history: Columbus and the lunar eclipse, p. 92).
   Every phrasing has a hint that does not give the answer. Hard questions only in the Boss ideas (S12, O9).
   Review notes (answers derived from the book's text, tables or figures, not printed word for word): the same as the Arabic file:
   - Activity 1 (p. 82): order of the planets by diameter, rocky planets, active volcanoes (Venus and Earth), Mercury and Jupiter share hydrogen and helium,
     Saturn and Uranus differ by methane: all from Table (1), p. 81;
   - Activity 2 (p. 83): the sun rises in the sky until noon and goes down after it, higher in summer, lower in winter; the shadow is longest at sunrise
     and sunset and shortest at noon;
   - "Check your understanding" p. 84 (9 am, 12 noon, 6 pm shadows): from the book's rule;
   - Activity 4 (p. 86): day lengths found by subtracting sunrise from sunset in Table (2);
   - lesson 2, Activity 1 (p. 89): after the Waxing Gibbous comes the Full Moon, a complete disc, about half of the orbit (14 of 29.5 days);
   - the time between the Full Moon and the New Moon is about 15 days (from Figure (3));
   - making a shadow larger (p. 92 and evaluation question 4, p. 93): from Activity 2, p. 90.
   Not asked: the two drawing questions of the lesson 1 evaluation, the Moon on 3 June (needs exact figures), warm-up questions, issues for discussion,
   research activities, and the direction of the Moon's motion around the Earth. */
(function () {
const ph = (label, ...src) => ({ fig: 'p1Photo', pic: { src, label } });
window.CHAPTER = { id: 'p1-lang-u4', title: 'The (Earth - Sun - Moon) System', grade: 'Prep 1', track: 'Languages' };

window.IDEAS = [
  /* ---------- Lesson 1 · The Earth and the Solar System (pages 80-87) ---------- */
  { id: 'S1', lesson: 1, concept: 'Components of the solar system',
    explain: 'The solar system consists of a star, the Sun, around which 8 planets revolve in elliptical orbits at different distances from the Sun, so the planets do not collide with each other while moving. The planets are divided into the inner planets (Mercury, Venus, Earth and Mars) and the outer planets (Jupiter, Saturn, Uranus and Neptune).',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 12, level: 'easy', q: 'How many planets revolve around the Sun in the solar system?', options: ['8 planets', '9 planets', '7 planets', '10 planets'], answer: 0, hint: 'Four inner planets and four outer planets.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'The Sun is a star, and it is the center of the solar system.', answer: 0, hint: 'Read the first line of the lesson on the planets of the solar system.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'The planets revolve around the Sun in ___ orbits.', options: ['elliptical', 'square', 'straight'], answer: 0, hint: 'The shape of the orbit looks like an egg.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why do the planets of the solar system not collide with each other while moving?', options: ['Because they revolve in elliptical orbits at different distances from the Sun', 'Because they are all the same size', 'Because they do not move', 'Because they all revolve in one orbit'], answer: 0, hint: 'Think of the distance between each planet’s orbit and the Sun.' },
      { type: 'table', mode: 'normal', level: 'easy', q: 'Put each planet in its group.', cols: ['Inner planets', 'Outer planets'], items: ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Neptune'], answer: [0, 0, 0, 1, 1, 1], hint: 'The inner planets are the nearest to the Sun, and the Earth is one of them.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which of these planets is an outer planet?', options: ['Uranus', 'Mars', 'Mercury', 'Venus'], answer: 0, hint: 'The inner planets are Mercury, Venus, Earth and Mars.' }
    ] },
  { id: 'S2', lesson: 1, concept: 'Diameters of the planets',
    explain: 'From Table (1), the planets in ascending order of diameter: Mercury (4878 km), Mars (6787 km), Venus (12120 km), Earth (12756 km), Neptune (49660 km), Uranus (51118 km), Saturn (120536 km), Jupiter (142948 km). The smallest planet is Mercury and the largest is Jupiter; the outer planets are much bigger than the inner planets.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which planet of the solar system has the largest diameter?', options: ['Jupiter', 'Saturn', 'Earth', 'Neptune'], answer: 0, hint: 'Its diameter is about 142948 km.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which planet of the solar system has the smallest diameter?', options: ['Mercury', 'Mars', 'Venus', 'Uranus'], answer: 0, hint: 'Its diameter is about 4878 km, and it is the nearest planet to the Sun.' },
      { type: 'tf', mode: 'timed', seconds: 15, level: 'easy', q: 'The diameter of Saturn is larger than the diameter of Uranus.', answer: 0, hint: 'Saturn is 120536 km and Uranus is 51118 km.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Which of the two planets has the larger diameter: Earth or Venus?', options: ['Earth', 'Venus', 'Their diameters are exactly equal', 'They cannot be compared'], answer: 0, hint: 'Earth is 12756 km and Venus is 12120 km.' },
      { type: 'order', mode: 'normal', level: 'medium', q: 'Arrange the inner planets in ascending order of diameter (smallest to largest).', items: ['Earth', 'Mercury', 'Venus', 'Mars'], answer: [1, 3, 2, 0], hint: 'Mercury 4878, Mars 6787, Venus 12120, Earth 12756 kilometers.' },
      { type: 'order', mode: 'normal', level: 'medium', q: 'Arrange the outer planets in ascending order of diameter (smallest to largest).', items: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'], answer: [1, 3, 0, 2], hint: 'Neptune 49660, Uranus 51118, Saturn 120536, Jupiter 142948 kilometers.' }
    ] },
  { id: 'S3', lesson: 1, concept: 'Crusts of the planets and volcanic activity',
    explain: 'The inner planets are rocky planets with a crust: Mercury has a very thin crust full of craters caused by falling meteorites, Venus has a thick crust compared with Mercury’s, Earth’s crust is thicker than Venus’s, and Mars has a thick crust close to Earth’s and is known as the Red Planet. Jupiter and Uranus are gas planets with no crust (Uranus is made of gas and ice); Saturn is similar to Jupiter and Neptune is similar to Uranus. Venus and Earth have many active volcanoes; Mars shows signs of huge volcanoes but has no volcanic activity now; Mercury has no active volcanoes; the outer planets have no volcanoes.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which planet is known as the Red Planet?', options: ['Mars', 'Jupiter', 'Venus', 'Neptune'], answer: 0, hint: 'An inner planet whose thick crust is close to the thickness of Earth’s crust.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'A planet has a very thin crust full of craters caused by falling meteorites. Which is it?', options: ['Mercury', 'Earth', 'Mars', 'Saturn'], answer: 0, hint: 'The smallest planet and the nearest to the Sun.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which group of planets is described as rocky?', options: ['The inner planets', 'The outer planets', 'Jupiter and Saturn only', 'Uranus and Neptune only'], answer: 0, hint: 'The planets that have a solid crust in Table (1).' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Which planets have many active volcanoes? Choose all the correct answers.', options: ['Earth', 'Venus', 'Mars', 'Jupiter'], answer: [0, 1], hint: 'One planet in the choices shows only "signs" of volcanoes, and another is a gas planet with no volcanoes.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'Mars has many active volcanoes now.', answer: 1, hint: 'Table (1): it shows signs of huge volcanoes. Are they active now?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is special about the crust of Jupiter?', options: ['It is a gas planet with no crust, made of gases only', 'It has a thin crust full of craters', 'It has a thick crust like Earth', 'It has a crust of ice only'], answer: 0, hint: 'Jupiter is one of the outer planets.' },
      { type: 'table', mode: 'normal', level: 'medium', q: 'Classify the planets by volcanic activity.', cols: ['Has active volcanoes', 'Has no active volcanoes'], items: ['Venus', 'Earth', 'Mercury', 'Mars', 'Saturn', 'Neptune'], answer: [0, 0, 1, 1, 1, 1], hint: 'Only two planets in Table (1) have many active volcanoes, and both are inner planets.' }
    ] },
  { id: 'S4', lesson: 1, concept: 'Atmospheres of the planets',
    explain: 'From Table (1): Mercury has a very thin atmosphere of hydrogen and helium. Venus has a very dense atmosphere, mainly carbon dioxide. Earth’s atmosphere is mainly nitrogen and oxygen; it is the planet of life. Mars’s atmosphere is mainly carbon dioxide. Jupiter’s atmosphere is hydrogen and helium, and Saturn has the same atmosphere as Jupiter. Uranus has hydrogen and helium plus methane gas, which gives it a greenish blue colour, and Neptune has the same atmosphere as Uranus and is known as the blue planet.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which planet is known as the planet of life, with an atmosphere mainly of nitrogen and oxygen?', options: ['Earth', 'Mars', 'Venus', 'Saturn'], answer: 0, hint: 'The planet we live on.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which planet is known as the blue planet?', options: ['Neptune', 'Mars', 'Jupiter', 'Mercury'], answer: 0, hint: 'An outer planet with the same atmosphere as Uranus.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which gas gives Uranus its greenish blue colour?', options: ['Methane', 'Oxygen', 'Nitrogen', 'Carbon dioxide'], answer: 0, hint: 'A gas found in the atmosphere of Uranus in addition to hydrogen and helium.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is similar in the atmospheres of Mercury and Jupiter?', options: ['Both are made of hydrogen and helium', 'Both are made of carbon dioxide', 'Both are made of nitrogen and oxygen', 'Both contain methane'], answer: 0, hint: 'Look in the "atmosphere" column of Table (1) for the two gases they share.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is different in the atmospheres of Saturn and Uranus?', options: ['The atmosphere of Uranus contains methane in addition to hydrogen and helium', 'The atmosphere of Saturn contains oxygen', 'The atmosphere of Uranus is carbon dioxide only', 'There is no difference between them'], answer: 0, hint: 'Saturn has the same atmosphere as Jupiter. What is added in the atmosphere of Uranus?' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match each planet with the main part of its atmosphere.', left: ['Venus', 'Earth', 'Jupiter'], right: ['Carbon dioxide', 'Nitrogen and oxygen', 'Hydrogen and helium'], answer: [0, 1, 2], hint: 'Earth is the planet of life, Jupiter is a large gas planet, and Venus has a very dense atmosphere.' },
      { type: 'tf', mode: 'timed', seconds: 15, level: 'easy', q: 'The atmosphere of Mercury is very thin.', answer: 0, hint: 'Look at the first row of Table (1).' }
    ] },
  { id: 'S5', lesson: 1, concept: 'Rotation of the Earth around its axis',
    explain: 'The Earth makes a full rotation about every 24 hours around its imaginary axis, which runs from the North Pole to the South Pole through the center of the Earth. The rotation of the Earth around its axis in front of the Sun causes day and night to follow each other and the apparent motion of the Sun.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 12, level: 'easy', q: 'About how many hours does the Earth take to make a full rotation around its axis?', options: ['24 hours', '12 hours', '365 hours', '7 hours'], answer: 0, hint: 'The time of one whole day, with its night and its daytime.' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'An imaginary line from the North Pole to the South Pole through the center of the Earth, around which the Earth rotates.', answer: 'Earth’s axis', choices: ['The equator', 'Earth’s orbit', 'The atmosphere'], hint: 'The Earth turns around it once every day.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What results from the rotation of the Earth around its axis in front of the Sun?', options: ['Day and night follow each other', 'The seasons follow each other', 'Lunar eclipse', 'Volcanoes'], answer: 0, hint: 'The half of the Earth facing the Sun is lit, and the other half is dark.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'The Earth’s axis passes through the center of the Earth.', answer: 0, hint: 'The axis runs from the North Pole to the South Pole.' },
      { type: 'fill', mode: 'normal', level: 'medium', q: 'The rotation of the Earth around its axis causes day and night to follow each other and the ___ of the Sun.', options: ['apparent motion', 'total eclipse', 'phases'], answer: 0, hint: 'The Sun seems to move across the sky during the day.' }
    ] },
  { id: 'S6', lesson: 1, concept: 'The tilt of the Earth’s axis',
    explain: 'The Earth’s axis is tilted at an angle of 23.5° from the line perpendicular to the plane of its orbit around the Sun. The tilt of the axis makes the sun’s rays fall at different angles on different regions of the Earth’s surface (vertical rays and inclined rays), so the intensity of the light falling on each unit of area differs.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'By what angle is the Earth’s axis tilted from the line perpendicular to the plane of its orbit around the Sun?', options: ['23.5°', '5°', '45°', '90°'], answer: 0, hint: 'An angle bigger than 20 degrees and smaller than 25 degrees.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What does the tilt of the Earth’s axis lead to?', options: ['The sun’s rays fall at different angles on different regions of the Earth’s surface', 'The light is equally strong on all of the Earth’s surface', 'The Earth stops rotating around its axis', 'Craters form on the Earth’s surface'], answer: 0, hint: 'Look at Figure (2): vertical rays and inclined rays.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'The different angles of the sun’s rays make the intensity of the light falling on each unit of area different.', answer: 0, hint: 'Vertical rays gather on a small area; inclined rays spread over a bigger area.' },
      { type: 'fill', mode: 'normal', level: 'easy', q: 'The sun’s rays fall vertically on some regions of the Earth, and on other regions they are ___ rays.', options: ['inclined', 'circular', 'broken'], answer: 0, hint: 'Look at the two words written beside the rays in Figure (2).' }
    ] },
  { id: 'S7', lesson: 1, concept: 'The apparent motion of the Sun',
    explain: 'As the Earth rotates around its axis from west to east, the Sun seems, during the day and the year, to change its place in the sky from east to west; this is called the apparent motion of the Sun. The Sun seems to rise higher from sunrise until noon and to go lower from noon until sunset, and it rises higher in summer and less in winter. The sundial is an old sun clock used to tell the time from the length and direction of the shadow caused by the apparent motion of the Sun.',
    variants: [
      { type: 'term', mode: 'normal', level: 'easy', q: 'The change of the Sun’s place in the sky during the day and the year, as if it moved from east to west.', answer: 'Apparent motion', choices: ['Succession of seasons', 'Lunar eclipse', 'Phases of the Moon'], hint: 'The Sun does not really move around the Earth; it only "seems" to move.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'In which direction does the Sun seem to move across the sky during the day?', options: ['From east to west', 'From west to east', 'From north to south', 'From south to north'], answer: 0, hint: 'Where does the Sun rise, and where does it set?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'In which direction does the Earth rotate around its axis?', options: ['From west to east', 'From east to west', 'From north to south', 'From south to north'], answer: 0, hint: 'The apparent motion of the Sun is opposite to the direction of the Earth’s rotation.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'During which part of the day does the Sun seem to rise higher in the sky?', options: ['From sunrise until noon', 'From noon until sunset', 'From sunset until midnight', 'By the same amount all day'], answer: 0, hint: 'Look at Figure (3): the highest point of the Sun’s path is at noon.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'In which season does the Sun rise highest in the sky?', options: ['Summer', 'Winter', 'Autumn', 'Spring'], answer: 0, hint: 'Figure (3) shows two paths of the Sun; the higher path belongs to one of the two seasons.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'An old sun clock used to tell the time from the length and direction of a shadow. What is it called?', options: ['Sundial', 'Compass', 'Hourglass', 'Telescope'], answer: 0, hint: 'Look at the "Technological application" on page 84.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'The sundial depends on the length and direction of the shadow caused by the apparent motion of the Sun.', answer: 0, hint: 'The shadow changes its length and direction whenever the Sun’s place in the sky changes.' }
    ] },
  { id: 'S8', lesson: 1, concept: 'Length of a shadow during the day',
    explain: 'The length of the shadow of a stick fixed in the ground changes during the day: it is long at sunrise and at sunset, and it is shortest at noon, because the Sun is at its highest at noon. The higher the Sun seems in the sky, the shorter the shadow.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'When is the shadow of a stick fixed in the ground the shortest?', options: ['At noon', 'At sunrise', 'At sunset', 'Early in the morning'], answer: 0, hint: 'The shadow gets shorter as the Sun gets higher in the sky.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Why is the shadow shortest at noon?', options: ['Because the Sun is at its highest in the sky at noon', 'Because the Sun is at its farthest from the Earth', 'Because the Earth stops rotating', 'Because the sunlight is weakest'], answer: 0, hint: 'Read the conclusion at the bottom of page 83.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the relation between the apparent height of the Sun during the day and the length of shadows?', options: ['The higher the Sun, the shorter the shadow', 'The higher the Sun, the longer the shadow', 'There is no relation between them', 'The shadow has the same length all day'], answer: 0, hint: 'Compare the shadow at noon (the Sun at its highest point) with the shadow at sunrise.' },
      { type: 'tf', mode: 'timed', seconds: 15, level: 'easy', q: 'The shadow of a stick is long at sunrise.', answer: 0, hint: 'At sunrise the Sun is close to the horizon.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'A pole has a shadow at 10 am. At what time on the same day does it have a shadow of the same length in the opposite direction?', options: ['2 pm', '11 am', '9 am', '6 pm'], answer: 0, hint: '10 am is two hours before noon (12). Look for a time the same number of hours after noon.' }
    ] },
  { id: 'S9', lesson: 1, concept: 'The succession of the seasons',
    explain: 'The tilt of the Earth’s axis and the revolution of the Earth around the Sun every 365¼ days make the sun’s rays fall on the Earth at different angles, so the two halves of the Earth receive different amounts of sunlight during the year, and the four seasons follow each other. Dates of the seasons: spring (21 March - 20 June), summer (21 June - 22 September), autumn (23 September - 21 December), winter (22 December - 20 March). 21 March is the Vernal Equinox, 21 June the Summer Solstice, 23 September the Autumnal Equinox and 22 December the Winter Solstice. The succession of the seasons follows patterns that lead to changes in the weather, the temperature and the length of day and night.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'How many days does the Earth take to make a full revolution around the Sun?', options: ['365¼ days', '24 days', '29.5 days', '100 days'], answer: 0, hint: 'It is the length of a whole year.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What results from the tilt of the Earth’s axis and its revolution around the Sun?', options: ['The four seasons follow each other', 'Only day and night follow each other', 'Lunar eclipse', 'The Moon appears full'], answer: 0, hint: 'Something that repeats once every whole year.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'On what date does the Summer Solstice happen?', options: ['21 June', '21 March', '23 September', '22 December'], answer: 0, hint: 'The Summer Solstice comes right after spring ends.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which season begins after summer ends?', options: ['Autumn', 'Winter', 'Spring', 'Summer again'], answer: 0, hint: 'The order of the seasons: spring, then summer, then …, then winter.' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'Match each date with what happens on it.', left: ['21 March', '21 June', '23 September', '22 December'], right: ['Vernal Equinox', 'Summer Solstice', 'Autumnal Equinox', 'Winter Solstice'], answer: [0, 1, 2, 3], hint: 'The equinoxes are in March and September, the solstices in June and December. Summer comes in the middle of the year.' },
      { type: 'order', mode: 'normal', level: 'easy', q: 'Arrange the seasons as they follow each other, starting from 21 March.', items: ['Winter', 'Summer', 'Spring', 'Autumn'], answer: [2, 1, 3, 0], hint: '21 March is the Vernal Equinox.' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'The succession of the four seasons follows patterns that lead to changes in… Choose all the correct answers.', options: ['The weather', 'The temperature', 'The length of day and night', 'The number of planets in the solar system'], answer: [0, 1, 2], hint: 'Look at "Crosscutting concepts: Patterns" on page 85.' }
    ] },
  { id: 'S10', lesson: 1, concept: 'Direction of the Earth’s axis in the seasons',
    explain: 'From Activity 3: the northern end of the Earth’s axis is tilted toward the Sun in summer (21 June) and away from it in winter (22 December), by 23.5°. In spring and autumn, the northern end of the axis is tilted neither toward the Sun nor away from it.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which way is the northern end of the Earth’s axis tilted on 21 June?', options: ['Toward the Sun', 'Away from the Sun', 'Neither toward nor away from the Sun', 'Exactly perpendicular to the orbit'], answer: 0, hint: '21 June is the Summer Solstice.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which way is the northern end of the Earth’s axis tilted on 22 December?', options: ['Away from the Sun', 'Toward the Sun', 'Neither toward nor away from the Sun', 'Exactly perpendicular to the orbit'], answer: 0, hint: '22 December is the Winter Solstice.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'In spring and autumn, the northern end of the Earth’s axis is tilted neither toward the Sun nor away from it.', answer: 0, hint: 'Read the conclusion of Activity 3 on page 85.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'By how much is the northern end of the Earth’s axis tilted toward the Sun on 21 June?', options: ['23.5°', '0°', '5°', '90°'], answer: 0, hint: 'The same as the tilt of the Earth’s axis from the perpendicular line.' },
      { type: 'table', mode: 'normal', level: 'medium', q: 'Put each description under the right season.', cols: ['Summer', 'Winter'], items: ['The northern end of the axis is tilted toward the Sun', 'The northern end of the axis is tilted away from the Sun', 'The Sun rises higher in the sky', 'The Sun rises less high in the sky'], answer: [0, 1, 0, 1], hint: 'When the northern half of the Earth tilts toward the Sun, the Sun is higher in its sky.' }
    ] },
  { id: 'S11', lesson: 1, concept: 'Length of day and night in the seasons',
    explain: 'The different tilt of the Earth’s axis makes the hours of day and night differ in the seasons: in summer the day is longer than the night, in winter the day is shorter than the night, and in spring and autumn the day is about as long as the night. From Table (2), the hours of daylight are found by subtracting the time of sunrise from the time of sunset: on 13/7/2024 sunrise 6:03 and sunset 7:58 pm (19:58), so 13 hours 55 minutes; on 22/12/2024 sunrise 6:47 and sunset 5:00 pm (17:00), so 10 hours 13 minutes. The day can reach 13 hours 40 minutes in July.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'In which season is the day longer than the night?', options: ['Summer', 'Winter', 'Spring', 'Autumn'], answer: 0, hint: 'The season when the northern end of the Earth’s axis is tilted toward the Sun.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'In which season is the day shorter than the night?', options: ['Winter', 'Summer', 'Spring', 'Autumn'], answer: 0, hint: 'The season when the Sun sets very early.' },
      { type: 'tf', mode: 'timed', seconds: 15, level: 'easy', q: 'In spring and autumn the day is about as long as the night.', answer: 0, hint: 'The word "equinox" means equal night.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How do we find the number of daylight hours on a given day?', options: ['By subtracting the time of sunrise from the time of sunset', 'By adding the times of sunrise and sunset', 'By subtracting the time of sunset from 24 hours', 'By dividing 24 hours by 2'], answer: 0, hint: 'The day starts at sunrise and ends at sunset.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'On 22/12/2024 the Sun rose at 6:47 am and set at 5:00 pm (17:00). How many hours of daylight were there?', options: ['10 hours 13 minutes', '11 hours 47 minutes', '13 hours 55 minutes', 'Exactly 12 hours'], answer: 0, hint: 'From 6:47 to 7:00 is 13 minutes; then count the hours from 7:00 to 17:00.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'On 13/7/2024 there were 13 hours 55 minutes of daylight. How did the length of the day compare with the night on that day?', options: ['The day was longer than the night', 'The day was shorter than the night', 'The day was equal to the night', 'They cannot be compared'], answer: 0, hint: 'A whole day is 24 hours: if daylight is more than 12 hours, how much is left for the night?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'The day can reach 13 hours 40 minutes in the month of…', options: ['July', 'March', 'September', 'December'], answer: 0, hint: 'The day is longer than 12 hours in summer.' }
    ] },
  { id: 'S13', lesson: 1, concept: 'Seasons and farming',
    explain: 'Integration with agriculture: the seasons for planting and harvesting crops in Egypt differ with the seasons of the year; watermelon, cucumber and zucchini are summer crops, while orange, wheat and lettuce are winter crops. The tilt of the Earth’s axis as it revolves around the Sun causes the succession of the seasons, so the crops in Egypt differ from one season to another.',
    variants: [
      { type: 'table', mode: 'normal', level: 'easy', q: 'Classify the crops by their season in Egypt.', cols: ['Summer crops', 'Winter crops'], items: ['Watermelon', 'Cucumber', 'Zucchini', 'Orange', 'Wheat', 'Lettuce'], answer: [0, 0, 0, 1, 1, 1], hint: 'Look at "Integration with agriculture" on page 86: three summer crops and three winter crops.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which of these is a summer crop in Egypt?', options: ['Watermelon', 'Wheat', 'Orange', 'Lettuce'], answer: 0, hint: 'A big fruit we eat a lot in the heat.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Which of these is a winter crop in Egypt?', options: ['Wheat', 'Cucumber', 'Zucchini', 'Watermelon'], answer: 0, hint: 'A crop whose flour we use to make bread.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why do the crops in Egypt differ from one season to another?', options: ['Because the tilt of the Earth’s axis as it revolves around the Sun causes the succession of the seasons', 'Because the Earth rotates around its axis every 24 hours', 'Because the Moon revolves around the Earth', 'Because the Sun really moves from east to west'], answer: 0, hint: 'What causes the four seasons to follow each other?' }
    ] },
  { id: 'S12', boss: true, lesson: 1, concept: 'Earth and solar system challenge',
    explain: 'Questions that combine the table of the planets, shadow lengths, the seasons and the length of day and night.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', q: 'All of the following are correct EXCEPT…', options: ['There are volcanoes on the surfaces of Earth and Uranus', 'Venus is a rocky planet, while Neptune is a gas planet', 'The atmospheres of Venus and Mars are similar', 'The diameter of Saturn is larger than that of Uranus'], answer: 0, hint: 'Look at the "volcanic activity" column of Table (1) for the outer planets.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'All of the following describe spring EXCEPT…', options: ['Its shadows are longer than in winter', 'Its daylight hours are about equal to its night hours', 'The Sun rises less high than in summer', 'The Earth’s axis is not tilted toward the Sun'], answer: 0, hint: 'In winter the Sun is lower in the sky. What does that mean for the length of shadows?' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'A student watched the shadow of a stick fixed in the ground at 9 am, 12 noon and 6 pm. Which order describes the relative lengths of the shadows?', options: ['The 12 noon shadow is the shortest, and the 6 pm shadow is the longest', 'The 12 noon shadow is the longest, and the 9 am shadow is the shortest', 'The three shadows are equal in length', 'The 9 am shadow is the longest, and the 6 pm shadow is the shortest'], answer: 0, hint: 'The shadow is shortest at noon. Then compare: which of the other two times is nearer to sunrise or sunset?' },
      { type: 'build', style: 'why', mode: 'boss', level: 'hard', q: 'The four seasons follow each other.', parts: ['because of the tilt of the Earth’s axis and its revolution around the Sun', 'so the sun’s rays fall on the Earth’s surface at different angles'], extra: ['because the Earth rotates around its axis every 24 hours', 'so the Moon comes between the Sun and the Earth'], hint: 'Two causes together, then what happens to the angle of the sun’s rays?' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'On 21/3/2024 the Sun rose at 5:57 am and set at 6:07 pm (18:07). How many hours of daylight were there, and how did the day compare with the night?', options: ['12 hours 10 minutes; the day was about equal to the night', '12 hours 10 minutes; the day was much shorter than the night', '10 hours 13 minutes; the day was shorter than the night', '13 hours 55 minutes; the day was longer than the night'], answer: 0, hint: 'From 5:57 to 6:00 is three minutes, from 6:00 to 18:00 is twelve hours, then 7 more minutes.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'A gas planet with no crust; its atmosphere is hydrogen, helium and methane, and its diameter is about 51118 km. Which planet is it?', options: ['Uranus', 'Jupiter', 'Saturn', 'Mercury'], answer: 0, hint: 'Methane gives this planet a greenish blue colour, and it is not the blue planet.' }
    ] },

  /* ---------- Lesson 2 · Lunar Eclipse (pages 88-93) ---------- */
  { id: 'O1', lesson: 2, concept: 'The Moon',
    explain: 'The Moon is a dark (non-luminous) body that follows the Earth; it is the nearest space body to the Earth, and it shines because it reflects sunlight. It takes 29.5 days to revolve around the Earth, which is the same time it takes to rotate around its axis, so an observer on Earth always sees one side of the Moon.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Why does the Moon look bright in the sky?', options: ['Because it reflects sunlight', 'Because it is a star that makes its own light', 'Because it has active volcanoes', 'Because it is bigger than the Earth'], answer: 0, hint: 'The Moon is a dark body that makes no light.' },
      { type: 'tf', mode: 'timed', seconds: 12, level: 'easy', q: 'The Moon is the nearest space body to the Earth.', answer: 0, hint: 'The Moon follows the Earth and revolves around it.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'How many days does the Moon take to revolve around the Earth?', options: ['29.5 days', '365¼ days', 'Only 24 hours', '7 days'], answer: 0, hint: 'About one whole lunar month.' },
      { type: 'term', mode: 'normal', level: 'easy', q: 'A dark body that follows the Earth, and the nearest space body to it.', answer: 'The Moon', choices: ['The Sun', 'Mars', 'Mercury'], hint: 'We see it as a complete bright disc in the middle of the lunar month.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What results from the Moon taking the same time to rotate around its axis as to revolve around the Earth?', options: ['An observer on Earth always sees one side of the Moon', 'A lunar eclipse happens every month', 'The Moon is full all month', 'The Moon disappears completely'], answer: 0, hint: 'The Moon turns once around itself while it goes once around the Earth.' }
    ] },
  { id: 'O2', lesson: 2, concept: 'Phases of the Moon',
    explain: 'The Moon seems to change its shape during the lunar (Arabic) month, but it does not really change; what changes is how much of its lit part, which reflects the sunlight falling on it, we can see. The different stages the Moon passes through during its revolution around the Earth are called the phases of the Moon.',
    variants: [
      { type: 'term', mode: 'normal', level: 'easy', q: 'The different stages the Moon passes through during its revolution around the Earth.', answer: 'Phases of the Moon', choices: ['Lunar eclipse', 'Penumbra', 'Apparent motion'], hint: 'Among them are the crescent, the quarter and the full disc.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'The shape of the Moon really changes during the lunar month.', answer: 1, hint: 'Does the Moon itself change, or the part of its lit face that we see?' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What really changes during the phases of the Moon?', options: ['How much of the lit part of the Moon we can see', 'The real size of the Moon', 'The real shape of the Moon', 'The colour of the Moon'], answer: 0, hint: 'The half of the Moon facing the Sun is always lit, but we do not always see all of it.' },
      { type: 'fill', mode: 'timed', seconds: 15, level: 'easy', q: 'The shape of the Moon seems to change during the ___ month.', options: ['lunar (Arabic)', 'Gregorian only', 'solar'], answer: 0, hint: 'The month that starts when the crescent is seen.' }
    ] },
  { id: 'O3', lesson: 2, concept: 'Order of the Moon phases',
    explain: 'From Figure (3), the phases of the Moon in order: Waxing Crescent (start of the lunar month), First Quarter (after 7 days), Waxing Gibbous (day 11), Full Moon (after 14 days), Waning Gibbous (day 17), Last Quarter (after 21 days), Waning Crescent (after 26 days), then New Moon (end of the lunar month). After the Waxing Gibbous comes the Full Moon, when the Moon looks like a complete disc and has gone about half of its orbit around the Earth. The time between the Full Moon and the New Moon is about 15 days. When the Moon completes the second quarter of its orbit, it becomes a Full Moon.',
    variants: [
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'What is the phase of the Moon at the start of the lunar month?', options: ['Waxing Crescent', 'Full Moon', 'Last Quarter', 'Waning Gibbous'], answer: 0, hint: 'People watch for it to know the start of Ramadan.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which phase comes after the Waxing Gibbous?', options: ['Full Moon', 'First Quarter', 'New Moon', 'Waning Crescent'], answer: 0, hint: 'The Waxing Gibbous is on day 11, and the next phase comes after 14 days.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'How does the Moon look at the Full Moon phase?', options: ['A complete bright disc', 'A thin crescent', 'Half a disc', 'It cannot be seen at all'], answer: 0, hint: 'The middle of the lunar month.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'After how many days from the start of the lunar month is the Moon in its First Quarter?', options: ['7 days', '14 days', '21 days', '26 days'], answer: 0, hint: 'The First Quarter comes after about a quarter of the month.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the phase of the Moon at the end of the lunar month?', options: ['New Moon', 'Full Moon', 'Waxing Gibbous', 'First Quarter'], answer: 0, hint: 'A phase in which we cannot see the Moon.' },
      { type: 'order', mode: 'normal', level: 'medium', q: 'Arrange the phases of the Moon as they happen in the first half of the lunar month.', items: ['Full Moon', 'Waxing Crescent', 'Waxing Gibbous', 'First Quarter'], answer: [1, 3, 2, 0], hint: 'The crescent is at the start of the month, and the full disc after 14 days.' },
      { type: 'order', mode: 'normal', level: 'medium', q: 'Arrange the phases of the Moon as they happen in the second half of the lunar month.', items: ['Waning Crescent', 'Last Quarter', 'New Moon', 'Waning Gibbous'], answer: [3, 1, 0, 2], hint: 'The Waning Gibbous is on day 17, and the New Moon at the end of the month.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'When the Moon completes the second quarter of its orbit, it is at the phase of…', options: ['Full Moon', 'New Moon', 'Waxing Gibbous', 'First Quarter'], answer: 0, hint: 'The second quarter means half of the orbit.' }
    ] },
  { id: 'O4', lesson: 2, concept: 'The Full Moon and the position of the Moon',
    explain: 'When the Earth is between the Moon and the Sun in the middle of the lunar month, the Moon looks like a complete disc; it is said to be a Full Moon. Once or twice a year, the Full Moon is seen to shrink little by little until it disappears completely; then the Moon is said to be in eclipse.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Where is the Moon, compared with the Sun and the Earth, at the Full Moon?', options: ['The Earth is between the Moon and the Sun', 'The Moon is between the Sun and the Earth', 'The Sun is between the Earth and the Moon', 'The Moon is beside the Sun'], answer: 0, hint: 'To see the whole lit face, the Sun must be behind us.' },
      { type: 'tf', mode: 'timed', seconds: 15, level: 'easy', q: 'The Moon is full in the middle of the lunar month.', answer: 0, hint: 'The Full Moon comes after 14 days.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'How many times a year is the Full Moon seen to shrink little by little until it disappears completely?', options: ['Once or twice', 'Every month', 'Every week', 'Once every ten years'], answer: 0, hint: 'An eclipse does not happen often.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'What is the difference between the New Moon and the Full Moon?', options: ['The New Moon is at the end of the lunar month and we cannot see the Moon; the Full Moon is in the middle and we see a complete disc', 'The New Moon is a complete disc and the Full Moon cannot be seen', 'Both are at the start of the lunar month', 'There is no difference between them'], answer: 0, hint: 'One is in the middle of the month and the other at its end.' }
    ] },
  { id: 'O5', lesson: 2, concept: 'Shadow and penumbra',
    explain: 'From Activity 2: an opaque object (such as a ball) in the path of light rays makes a dark region called the shadow, surrounded by a region that receives part of the light, so it is partly lit; it is called the penumbra. The closer the ball is to the lamp, the bigger its shadow. Transparent objects let light pass through them, so they make no shadow; opaque objects do not let light pass through them, so they make a shadow.',
    variants: [
      { type: 'term', mode: 'normal', level: 'easy', q: 'A dark region that forms when an opaque object is in the path of light rays.', answer: 'Shadow', choices: ['Penumbra', 'Full Moon', 'New Moon'], hint: 'No light reaches it at all.' },
      { type: 'term', mode: 'normal', level: 'medium', q: 'A partly lit region around the shadow, which receives part of the light rays.', answer: 'Penumbra', choices: ['Shadow', 'Total eclipse', 'First Quarter'], hint: 'It is neither completely dark nor completely lit.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'What happens to the shadow of the ball as it gets closer to the lamp?', options: ['The shadow gets bigger', 'The shadow gets smaller', 'The shadow disappears', 'The shadow does not change'], answer: 0, hint: 'Try with your hand in front of a torch: the closer it is to the torch, the bigger its shadow on the wall.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'Why do transparent objects make no shadow?', options: ['Because they let light pass through them', 'Because they do not let light pass through them', 'Because they give off light', 'Because they are small'], answer: 0, hint: 'Like a sheet of glass.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'Opaque objects do not let light pass through them, so they make a shadow.', answer: 0, hint: 'Look at "Crosscutting concepts: Cause and effect" on page 91.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'A ball placed between a torch and a screen makes a shadow. Is the ball transparent or opaque?', options: ['Opaque, because it does not let light pass, so it makes a shadow', 'Transparent, because it lets light pass', 'Transparent, because it makes a shadow', 'We cannot tell'], answer: 0, hint: 'Which object makes a shadow: the transparent one or the opaque one?' },
      { type: 'multi', mode: 'normal', level: 'medium', q: 'Wooden cubes are placed between a pocket torch and a screen. How can the shadow be made bigger? Choose all the correct answers.', options: ['Moving the torch closer to the cubes', 'Moving the screen away from the cubes', 'Moving the torch away from the cubes', 'Moving the screen closer to the cubes'], answer: [0, 1], hint: 'Remember: the closer an object is to the light source, the bigger its shadow. And what happens to the shadow when we move the screen away?' }
    ] },
  { id: 'O6', lesson: 2, concept: 'Lunar eclipse',
    explain: 'If the lamp stands for the Sun, the ball for the Earth and the white board for the Full Moon, then when the Earth, while revolving around the Sun, comes on the line between the Sun and the Moon, it blocks the sunlight from the Moon totally or partly; this is called a lunar eclipse. So the main cause of a lunar eclipse is the Earth coming between the Sun and the Moon.',
    variants: [
      { type: 'term', mode: 'normal', level: 'easy', q: 'The Earth blocking the sunlight from the Moon, totally or partly, when it comes on the line between the Sun and the Moon.', answer: 'Lunar eclipse', choices: ['Phases of the Moon', 'Apparent motion', 'Succession of seasons'], hint: 'A phenomenon in which the full disc disappears little by little.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'The main cause of a lunar eclipse is…', options: ['the Earth coming between the Sun and the Moon', 'the Moon coming between the Sun and the Earth', 'the Moon revolving around the Earth', 'the Earth revolving around the Sun'], answer: 0, hint: 'Which body blocks the sunlight from the Moon?' },
      { type: 'match', mode: 'normal', level: 'medium', q: 'In the activity with the lamp, the ball and the white board, what does each part stand for?', left: ['The lamp', 'The ball', 'The white board'], right: ['The Sun', 'The Earth', 'The Full Moon'], answer: [0, 1, 2], hint: 'The light source is the Sun, and the body the shadow falls on is the Moon.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'In which phase is the Moon when an eclipse happens?', options: ['Full Moon', 'New Moon', 'Crescent', 'First Quarter'], answer: 0, hint: 'The Earth is between the Sun and the Moon in this phase.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'A lunar eclipse happens when the Moon comes between the Sun and the Earth.', answer: 1, hint: 'Which body blocks the sunlight from the Moon?' }
    ] },
  { id: 'O7', lesson: 2, concept: 'Total and partial eclipse',
    explain: 'From Figure (6): in a total eclipse the Moon looks like a dark disc because no sunlight reaches it; the Moon is in the Earth’s shadow. In a partial eclipse the Moon looks incomplete; it is in both the shadow and the penumbra. When the whole Moon is in the Earth’s penumbra, it looks like a dimly lit red disc, and this is not considered an eclipse.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How does the Moon look in a total eclipse?', options: ['Like a dark disc, because no sunlight reaches it', 'Incomplete', 'A thin crescent', 'A very bright full disc'], answer: 0, hint: '"Total" means all of the light is blocked from it.' },
      { type: 'mc', mode: 'normal', level: 'easy', q: 'How does the Moon look in a partial eclipse?', options: ['Incomplete', 'Like a completely dark disc', 'Like a dimly lit red disc', 'A complete full disc'], answer: 0, hint: '"Partial" means the light is blocked from only part of it.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Where is the Moon during a total eclipse?', options: ['In the Earth’s shadow', 'In both the shadow and the penumbra', 'Completely in the Earth’s penumbra', 'Outside the shadow and the penumbra'], answer: 0, hint: 'The region no light reaches.' },
      { type: 'mc', mode: 'normal', level: 'medium', q: 'A partial lunar eclipse happens when…', options: ['the Moon is in both the shadow and the penumbra', 'the whole Moon is in the Earth’s penumbra', 'the Moon is a crescent', 'the Moon is new'], answer: 0, hint: 'Part of the Moon is dark and another part gets some light.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'When the whole Moon is in the Earth’s penumbra, it looks like a dimly lit red disc, and this is not considered an eclipse.', answer: 0, hint: 'Read the line after the question "Where is the Moon?" on page 91.' },
      { type: 'table', mode: 'normal', level: 'medium', q: 'Put each description under the right kind of eclipse.', cols: ['Total eclipse', 'Partial eclipse'], items: ['The Moon looks like a dark disc', 'The Moon looks incomplete', 'The Moon is in the Earth’s shadow', 'The Moon is in both the shadow and the penumbra'], answer: [0, 1, 0, 1], hint: 'Total: no light reaches the Moon. Partial: light reaches part of it.' }
    ] },
  { id: 'O8', lesson: 2, concept: 'Why there is no eclipse at every Full Moon',
    explain: 'A lunar eclipse does not happen at every Full Moon, because the plane of the Moon’s orbit around the Earth is tilted by 5 degrees from the plane of the Earth’s orbit around the Sun, so the Moon is not always on the line between the Sun and the Earth at every Full Moon.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'medium', q: 'Why is the Moon not in eclipse every time it is full?', options: ['Because the plane of the Moon’s orbit around the Earth is tilted by 5 degrees from the plane of the Earth’s orbit around the Sun', 'Because the Moon rotates around its axis', 'Because the Moon is a dark body', 'Because the Earth rotates around its axis every 24 hours'], answer: 0, hint: 'The planes of the two orbits are not one plane.' },
      { type: 'mc', mode: 'timed', seconds: 15, level: 'easy', q: 'By how much is the plane of the Moon’s orbit tilted from the plane of the Earth’s orbit around the Sun?', options: ['5 degrees', '23.5 degrees', '90 degrees', '45 degrees'], answer: 0, hint: 'A small angle, less than 10 degrees.' },
      { type: 'tf', mode: 'normal', level: 'medium', q: 'The Moon is not necessarily in eclipse at every Full Moon.', answer: 0, hint: 'An eclipse is seen only once or twice a year.' }
    ] },
  { id: 'O9', boss: true, lesson: 2, concept: 'Lunar eclipse challenge',
    explain: 'Questions that combine the phases of the Moon, shadow and penumbra, and the kinds of eclipse.',
    variants: [
      { type: 'mc', mode: 'boss', level: 'hard', q: 'How long is the time between the Full Moon and the New Moon?', options: ['15 days', '11 days', '17 days', '29 days'], answer: 0, hint: 'The Full Moon is after 14 days, and the New Moon is at the end of the lunar month (about 29.5 days).' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'How much of its orbit around the Earth has the Moon gone when it reaches the Full Moon?', options: ['About half of its orbit', 'About a quarter of its orbit', 'About three quarters of its orbit', 'Its whole orbit'], answer: 0, hint: 'Compare 14 days with the whole orbit of 29.5 days.' },
      { type: 'build', style: 'why', mode: 'boss', level: 'hard', q: 'A lunar eclipse does not happen at every Full Moon.', parts: ['because the plane of the Moon’s orbit is tilted 5 degrees from the plane of the Earth’s orbit', 'so the Moon is not always on the line between the Sun and the Earth'], extra: ['because the Moon makes its own light', 'so the Moon comes between the Sun and the Earth'], hint: 'First the tilt of the orbit, then what it means for the place of the Moon.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: '3 wooden cubes are placed between a pocket torch and a screen. How can the shadow be made bigger without moving the cubes or the screen?', options: ['By moving the torch closer to the cubes', 'By moving the torch away from the cubes', 'By replacing the cubes with a sheet of glass', 'By switching off the torch'], answer: 0, hint: 'The only thing you may move is the light source.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'The Moon is seen completely in the Earth’s shadow. What is happening?', options: ['A total lunar eclipse', 'A partial lunar eclipse', 'No eclipse; the Moon looks like a dim red disc', 'The Moon is new'], answer: 0, hint: 'No sunlight at all reaches the shadow region.' },
      { type: 'mc', mode: 'boss', level: 'hard', q: 'Which phase is the Moon in when it completes the second quarter of its orbit, and where is the Earth then?', options: ['Full Moon; the Earth is between the Moon and the Sun', 'New Moon; the Earth is between the Moon and the Sun', 'Full Moon; the Moon is between the Earth and the Sun', 'First Quarter; the Sun is between the Earth and the Moon'], answer: 0, hint: 'The second quarter = half of the orbit = the middle of the month.' }
    ] },

  /* ---------- Bonus: integration with history ---------- */
  { id: 'W1', lesson: 2, bonus: true, concept: 'Columbus and the lunar eclipse',
    explain: 'On Christopher Columbus’s fourth voyage to the Americas in 1504, the native people of Jamaica refused to keep giving him food. He used his knowledge that a lunar eclipse was near and threatened the leaders that the anger of the gods would fall on them if they kept refusing. When the eclipse really happened, the leaders believed the lie about the gods’ anger and gave him what he asked for.',
    variants: [
      { type: 'mc', mode: 'normal', level: 'easy', q: 'Which phenomenon did Columbus use, knowing when it would happen, to trick the native people of Jamaica in 1504?', options: ['A lunar eclipse', 'The succession of the seasons', 'Volcanoes', 'Tides'], answer: 0, hint: 'Look at "Integration with history" on page 92.' },
      { type: 'tf', mode: 'normal', level: 'easy', q: 'The story of Columbus and the lunar eclipse is an example of using science to trick simple people.', answer: 0, hint: 'Was the eclipse real anger of the gods, or a scientific phenomenon whose time is known?' }
    ] }
];

/* Generated pictures (science/assets/p1s_*.webp, the same as the Arabic file) on questions they do not answer. The labels never state the answer. */
const SCENE = {
  solar: ['The Sun with small planets on their orbit lines', 'p1s_solar'],
  saturn: ['A pale golden planet with flat rings around it', 'p1s_saturn'],
  mars: ['A red rocky planet with big craters', 'p1s_mars'],
  jupiter: ['A huge planet with coloured bands and a big spot', 'p1s_jupiter'],
  uranus: ['A pale greenish blue planet', 'p1s_uranus'],
  mercury: ['A small grey planet full of craters', 'p1s_mercury'],
  earth: ['The globe in space', 'p1s_earth'],
  sundial: ['An old stone clock in a sunny garden with the shadow of a metal pointer', 'p1s_sundial'],
  stick: ['A wooden stick fixed in sand on a sunny day, with its shadow', 'p1s_stick'],
  tree: ['One tree drawn four times in different colours', 'p1s_tree4'],
  sunrise: ['The Sun close to the horizon over fields and palm trees', 'p1s_sunrise'],
  melon: ['Watermelons in a sunny field', 'p1s_c_watermelon'],
  fullmoon: ['A round moon in the night sky over palm trees', 'p1s_fullmoon'],
  scope: ['A telescope on a house roof on a starry night', 'p1s_telescope'],
  lamp: ['A lamp, a red ball and a white board in a dark room', 'p1s_lamp_ball'],
  torch: ['A torch shining on wooden cubes on a table', 'p1s_flashlight'],
  redmoon: ['The Moon in the night sky turned dark red', 'p1s_redmoon'],
  ship: ['An old sailing ship near an island shore at night', 'p1s_ship']
};
const ADD = {
  S1: { 4: 'solar' }, S2: { 3: 'saturn' }, S3: { 5: 'mars', 6: 'jupiter' }, S4: { 3: 'uranus', 4: 'mercury' },
  S5: { 1: 'earth' }, S6: { 1: 'earth' }, S7: { 1: 'sundial' }, S8: { 3: 'stick', 5: 'stick' }, S9: { 7: 'tree' },
  S11: { 5: 'sunrise' }, S13: { 4: 'melon' },
  O1: { 1: 'fullmoon', 5: 'scope' }, O5: { 3: 'lamp', 7: 'torch' }, O6: { 2: 'redmoon' }, O8: { 1: 'fullmoon' }, W1: { 1: 'ship' }
};
window.IDEAS.forEach(idea => Object.entries(ADD[idea.id] || {}).forEach(([n, k]) => {
  const v = idea.variants[n - 1];
  if (v && !v.fig && SCENE[k]) Object.assign(v, ph(...SCENE[k]));
}));
})();
